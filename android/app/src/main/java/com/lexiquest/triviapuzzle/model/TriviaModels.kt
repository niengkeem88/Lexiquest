package com.lexiquest.triviapuzzle.model

enum class TriviaCategory(val displayName: String) {
    ALL("All Topics"),
    SCIENCE("Science & Nature"),
    GEOGRAPHY("World Geography"),
    HISTORY("History & Culture"),
    TECH("Tech & Logic"),
    ARTS("Arts & Literature")
}

enum class GameMode(val displayName: String, val subtitle: String) {
    CLASSIC("Classic 10", "Solve 10 trivia puzzles at your own pace"),
    SURVIVAL("Survival", "3 hearts — keep your streak alive"),
    DAILY("Daily Puzzle", "One curated challenge every day")
}

data class TriviaPuzzle(
    val id: String,
    val category: TriviaCategory,
    val clue: String,
    val answer: String,
    val fact: String,
    val difficulty: Int = 1 // 1 = Easy, 2 = Medium, 3 = Hard
)

data class LetterTile(
    val id: Int,
    val letter: Char,
    val isEliminated: Boolean = false
)

data class AnswerSlot(
    val index: Int,
    val tile: LetterTile? = null,
    val isLockedHint: Boolean = false
)

enum class AppScreen {
    HOME,
    PLAYING,
    SUMMARY
}

enum class RoundFeedback {
    NONE,
    CORRECT,
    INCORRECT
}

data class PlayerStats(
    val highScore: Int = 0,
    val bestStreak: Int = 0,
    val totalSolved: Int = 0,
    val gamesPlayed: Int = 0,
    val lastDailyDate: String = "",
    val dailySolvedCount: Int = 0,
    val hapticsEnabled: Boolean = true
)

data class GameUiState(
    val screen: AppScreen = AppScreen.HOME,
    val mode: GameMode = GameMode.CLASSIC,
    val selectedCategory: TriviaCategory = TriviaCategory.ALL,
    val deck: List<TriviaPuzzle> = emptyList(),
    val currentIndex: Int = 0,
    val bankTiles: List<LetterTile> = emptyList(),
    val answerSlots: List<AnswerSlot> = emptyList(),
    val score: Int = 0,
    val streak: Int = 0,
    val bestRunStreak: Int = 0,
    val hearts: Int = 3,
    val hintsRemaining: Int = 3,
    val solvedCount: Int = 0,
    val feedback: RoundFeedback = RoundFeedback.NONE,
    val isRoundComplete: Boolean = false,
    val stats: PlayerStats = PlayerStats(),
    val showPrivacyDialog: Boolean = false
) {
    val currentPuzzle: TriviaPuzzle?
        get() = deck.getOrNull(currentIndex)
}
