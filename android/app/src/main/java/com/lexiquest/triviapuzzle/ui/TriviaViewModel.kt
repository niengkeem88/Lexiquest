package com.lexiquest.triviapuzzle.ui

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import com.lexiquest.triviapuzzle.data.PuzzleBank
import com.lexiquest.triviapuzzle.data.StatsRepository
import com.lexiquest.triviapuzzle.model.AnswerSlot
import com.lexiquest.triviapuzzle.model.AppScreen
import com.lexiquest.triviapuzzle.model.GameMode
import com.lexiquest.triviapuzzle.model.GameUiState
import com.lexiquest.triviapuzzle.model.LetterTile
import com.lexiquest.triviapuzzle.model.RoundFeedback
import com.lexiquest.triviapuzzle.model.TriviaCategory
import com.lexiquest.triviapuzzle.model.TriviaPuzzle
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlin.random.Random

class TriviaViewModel(application: Application) : AndroidViewModel(application) {

    private val statsRepo = StatsRepository(application)

    private val _uiState = MutableStateFlow(
        GameUiState(stats = statsRepo.loadStats())
    )
    val uiState: StateFlow<GameUiState> = _uiState.asStateFlow()

    fun selectCategory(category: TriviaCategory) {
        _uiState.update { it.copy(selectedCategory = category) }
    }

    fun toggleHaptics() {
        _uiState.update { state ->
            val updated = state.stats.copy(hapticsEnabled = !state.stats.hapticsEnabled)
            statsRepo.saveStats(updated)
            state.copy(stats = updated)
        }
    }

    fun setPrivacyDialogVisible(visible: Boolean) {
        _uiState.update { it.copy(showPrivacyDialog = visible) }
    }

    fun startGame(mode: GameMode) {
        val category = _uiState.value.selectedCategory
        val deck = when (mode) {
            GameMode.CLASSIC -> PuzzleBank.getDeck(category, limit = 10)
            GameMode.SURVIVAL -> PuzzleBank.getDeck(category)
            GameMode.DAILY -> listOf(PuzzleBank.getDailyPuzzle())
        }
        val firstPuzzle = deck.firstOrNull() ?: return
        val (tiles, slots) = buildBoardForPuzzle(firstPuzzle)

        _uiState.update { state ->
            state.copy(
                screen = AppScreen.PLAYING,
                mode = mode,
                deck = deck,
                currentIndex = 0,
                bankTiles = tiles,
                answerSlots = slots,
                score = 0,
                streak = 0,
                bestRunStreak = 0,
                hearts = 3,
                hintsRemaining = if (mode == GameMode.DAILY) 2 else 3,
                solvedCount = 0,
                feedback = RoundFeedback.NONE,
                isRoundComplete = false
            )
        }
    }

    fun tapBankTile(tileId: Int) {
        val state = _uiState.value
        if (state.isRoundComplete) return

        val tile = state.bankTiles.find { it.id == tileId } ?: return
        if (tile.isEliminated) return
        // Ignore if already placed in an answer slot
        if (state.answerSlots.any { it.tile?.id == tileId }) return

        val firstEmptyIndex = state.answerSlots.indexOfFirst { it.tile == null }
        if (firstEmptyIndex == -1) return

        val updatedSlots = state.answerSlots.toMutableList()
        updatedSlots[firstEmptyIndex] = updatedSlots[firstEmptyIndex].copy(tile = tile)

        _uiState.update {
            it.copy(
                answerSlots = updatedSlots,
                feedback = RoundFeedback.NONE
            )
        }

        // Auto-evaluate once all slots are filled
        if (updatedSlots.all { it.tile != null }) {
            evaluateCurrentAnswer()
        }
    }

    fun tapAnswerSlot(slotIndex: Int) {
        val state = _uiState.value
        if (state.isRoundComplete) return
        val slot = state.answerSlots.getOrNull(slotIndex) ?: return
        if (slot.isLockedHint || slot.tile == null) return

        val updatedSlots = state.answerSlots.toMutableList()
        updatedSlots[slotIndex] = slot.copy(tile = null)

        _uiState.update {
            it.copy(
                answerSlots = updatedSlots,
                feedback = RoundFeedback.NONE
            )
        }
    }

    fun clearUnlockedSlots() {
        val state = _uiState.value
        if (state.isRoundComplete) return
        _uiState.update { current ->
            current.copy(
                answerSlots = current.answerSlots.map { slot ->
                    if (slot.isLockedHint) slot else slot.copy(tile = null)
                },
                feedback = RoundFeedback.NONE
            )
        }
    }

    fun useRevealLetterHint() {
        val state = _uiState.value
        val puzzle = state.currentPuzzle ?: return
        if (state.isRoundComplete || state.hintsRemaining <= 0) return

        val targetIndex = state.answerSlots.indexOfFirst { slot ->
            !slot.isLockedHint && slot.tile?.letter != puzzle.answer[slot.index]
        }
        if (targetIndex == -1) return

        val targetChar = puzzle.answer[targetIndex]
        val usedTileIds = state.answerSlots.mapNotNull { it.tile?.id }.toSet()
        val matchingBankTile = state.bankTiles.firstOrNull {
            !it.isEliminated && it.letter == targetChar && it.id !in usedTileIds
        } ?: state.bankTiles.firstOrNull {
            !it.isEliminated && it.letter == targetChar
        } ?: return

        val updatedSlots = state.answerSlots.map { slot ->
            if (slot.tile?.id == matchingBankTile.id && !slot.isLockedHint) {
                slot.copy(tile = null)
            } else {
                slot
            }
        }.toMutableList()

        updatedSlots[targetIndex] = AnswerSlot(
            index = targetIndex,
            tile = matchingBankTile,
            isLockedHint = true
        )

        _uiState.update {
            it.copy(
                answerSlots = updatedSlots,
                hintsRemaining = it.hintsRemaining - 1,
                feedback = RoundFeedback.NONE
            )
        }

        if (updatedSlots.all { it.tile != null }) {
            evaluateCurrentAnswer()
        }
    }

    fun useEliminateDecoysHint() {
        val state = _uiState.value
        val puzzle = state.currentPuzzle ?: return
        if (state.isRoundComplete || state.hintsRemaining <= 0) return

        // Count how many of each letter the real answer needs
        val neededCounts = puzzle.answer.groupingBy { it }.eachCount().toMutableMap()
        val keepIds = mutableSetOf<Int>()

        for (tile in state.bankTiles) {
            val needed = neededCounts[tile.letter] ?: 0
            if (needed > 0) {
                keepIds.add(tile.id)
                neededCounts[tile.letter] = needed - 1
            }
        }

        val decoyTiles = state.bankTiles.filter { it.id !in keepIds && !it.isEliminated }
        if (decoyTiles.isEmpty()) return

        val eliminateIds = decoyTiles.shuffled().take(2).map { it.id }.toSet()
        val updatedBank = state.bankTiles.map { tile ->
            if (tile.id in eliminateIds) tile.copy(isEliminated = true) else tile
        }
        val updatedSlots = state.answerSlots.map { slot ->
            if (slot.tile?.id in eliminateIds) slot.copy(tile = null) else slot
        }

        _uiState.update {
            it.copy(
                bankTiles = updatedBank,
                answerSlots = updatedSlots,
                hintsRemaining = it.hintsRemaining - 1,
                feedback = RoundFeedback.NONE
            )
        }
    }

    fun skipCurrentPuzzle() {
        val state = _uiState.value
        if (state.isRoundComplete) return

        val nextHearts = if (state.mode == GameMode.SURVIVAL) state.hearts - 1 else state.hearts
        if (state.mode == GameMode.SURVIVAL && nextHearts <= 0) {
            finishRun(heartsLeft = 0)
            return
        }

        _uiState.update {
            it.copy(
                streak = 0,
                hearts = nextHearts,
                feedback = RoundFeedback.INCORRECT,
                isRoundComplete = true
            )
        }
    }

    fun advanceToNextPuzzle() {
        val state = _uiState.value
        val nextIndex = state.currentIndex + 1

        if (state.mode == GameMode.SURVIVAL && state.hearts <= 0) {
            finishRun(heartsLeft = 0)
            return
        }

        if (nextIndex >= state.deck.size) {
            finishRun(heartsLeft = state.hearts)
            return
        }

        val nextPuzzle = state.deck[nextIndex]
        val (tiles, slots) = buildBoardForPuzzle(nextPuzzle)

        _uiState.update {
            it.copy(
                currentIndex = nextIndex,
                bankTiles = tiles,
                answerSlots = slots,
                feedback = RoundFeedback.NONE,
                isRoundComplete = false
            )
        }
    }

    fun returnHome() {
        _uiState.update {
            it.copy(
                screen = AppScreen.HOME,
                feedback = RoundFeedback.NONE,
                isRoundComplete = false
            )
        }
    }

    private fun evaluateCurrentAnswer() {
        val state = _uiState.value
        val puzzle = state.currentPuzzle ?: return
        val guess = state.answerSlots.joinToString("") { it.tile?.letter?.toString() ?: "" }

        if (guess == puzzle.answer) {
            val newStreak = state.streak + 1
            val earnedPoints = 100 + (puzzle.difficulty * 25) + ((newStreak - 1) * 20)
            val newScore = state.score + earnedPoints
            val newBestRunStreak = maxOf(state.bestRunStreak, newStreak)
            val newSolved = state.solvedCount + 1

            val today = PuzzleBank.todayKey()
            val prevStats = state.stats
            val isDailySolvedToday = state.mode == GameMode.DAILY && prevStats.lastDailyDate != today
            val updatedStats = prevStats.copy(
                highScore = maxOf(prevStats.highScore, newScore),
                bestStreak = maxOf(prevStats.bestStreak, newStreak),
                totalSolved = prevStats.totalSolved + 1,
                lastDailyDate = if (state.mode == GameMode.DAILY) today else prevStats.lastDailyDate,
                dailySolvedCount = if (isDailySolvedToday) prevStats.dailySolvedCount + 1 else prevStats.dailySolvedCount
            )
            statsRepo.saveStats(updatedStats)

            _uiState.update {
                it.copy(
                    score = newScore,
                    streak = newStreak,
                    bestRunStreak = newBestRunStreak,
                    solvedCount = newSolved,
                    feedback = RoundFeedback.CORRECT,
                    isRoundComplete = true,
                    stats = updatedStats
                )
            }
        } else {
            val nextHearts = if (state.mode == GameMode.SURVIVAL) state.hearts - 1 else state.hearts
            _uiState.update {
                it.copy(
                    streak = 0,
                    hearts = nextHearts,
                    feedback = RoundFeedback.INCORRECT,
                    isRoundComplete = (state.mode == GameMode.SURVIVAL && nextHearts <= 0)
                )
            }
        }
    }

    private fun finishRun(heartsLeft: Int) {
        _uiState.update { state ->
            val updatedStats = state.stats.copy(
                gamesPlayed = state.stats.gamesPlayed + 1,
                highScore = maxOf(state.stats.highScore, state.score),
                bestStreak = maxOf(state.stats.bestStreak, state.bestRunStreak)
            )
            statsRepo.saveStats(updatedStats)
            state.copy(
                screen = AppScreen.SUMMARY,
                hearts = heartsLeft,
                stats = updatedStats
            )
        }
    }

    companion object {
        fun buildBoardForPuzzle(
            puzzle: TriviaPuzzle,
            random: Random = Random.Default
        ): Pair<List<LetterTile>, List<AnswerSlot>> {
            val answerChars = puzzle.answer.toList()
            val decoyCount = when {
                answerChars.size <= 5 -> 4
                answerChars.size <= 7 -> 4
                else -> 3
            }
            val alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
            val decoys = List(decoyCount) { alphabet[random.nextInt(alphabet.length)] }
            val combined = (answerChars + decoys).shuffled(random)
            val tiles = combined.mapIndexed { idx, ch -> LetterTile(id = idx, letter = ch) }
            val slots = answerChars.indices.map { idx -> AnswerSlot(index = idx) }
            return tiles to slots
        }
    }
}
