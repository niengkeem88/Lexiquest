package com.lexiquest.triviapuzzle

import com.lexiquest.triviapuzzle.data.PuzzleBank
import com.lexiquest.triviapuzzle.ui.TriviaViewModel
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import kotlin.random.Random

class PuzzleBankTest {

    @Test
    fun allPuzzlesHaveValidUppercaseAlphaAnswers() {
        assertTrue(PuzzleBank.allPuzzles.size >= 40)
        val ids = PuzzleBank.allPuzzles.map { it.id }.toSet()
        assertEquals(PuzzleBank.allPuzzles.size, ids.size)

        PuzzleBank.allPuzzles.forEach { puzzle ->
            assertTrue("Clue blank for ${puzzle.id}", puzzle.clue.isNotBlank())
            assertTrue("Fact blank for ${puzzle.id}", puzzle.fact.isNotBlank())
            assertTrue(
                "Answer length out of bounds for ${puzzle.id}: ${puzzle.answer}",
                puzzle.answer.length in 4..9
            )
            assertTrue(
                "Answer must be uppercase A-Z for ${puzzle.id}: ${puzzle.answer}",
                puzzle.answer.all { it in 'A'..'Z' }
            )
        }
    }

    @Test
    fun generatedBoardContainsAllAnswerLetters() {
        val puzzle = PuzzleBank.allPuzzles.first()
        val (tiles, slots) = TriviaViewModel.buildBoardForPuzzle(puzzle, Random(42))

        assertEquals(puzzle.answer.length, slots.size)
        assertTrue(tiles.size > puzzle.answer.length)

        val tileCounts = tiles.groupingBy { it.letter }.eachCount()
        val answerCounts = puzzle.answer.groupingBy { it }.eachCount()
        answerCounts.forEach { (ch, count) ->
            assertTrue((tileCounts[ch] ?: 0) >= count)
        }
    }
}
