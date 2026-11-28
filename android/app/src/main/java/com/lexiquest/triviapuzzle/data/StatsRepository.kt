package com.lexiquest.triviapuzzle.data

import android.content.Context
import android.content.SharedPreferences
import com.lexiquest.triviapuzzle.model.PlayerStats

class StatsRepository(context: Context) {

    private val prefs: SharedPreferences =
        context.getSharedPreferences("lexiquest_stats", Context.MODE_PRIVATE)

    fun loadStats(): PlayerStats {
        return PlayerStats(
            highScore = prefs.getInt(KEY_HIGH_SCORE, 0),
            bestStreak = prefs.getInt(KEY_BEST_STREAK, 0),
            totalSolved = prefs.getInt(KEY_TOTAL_SOLVED, 0),
            gamesPlayed = prefs.getInt(KEY_GAMES_PLAYED, 0),
            lastDailyDate = prefs.getString(KEY_LAST_DAILY_DATE, "") ?: "",
            dailySolvedCount = prefs.getInt(KEY_DAILY_COUNT, 0),
            hapticsEnabled = prefs.getBoolean(KEY_HAPTICS, true)
        )
    }

    fun saveStats(stats: PlayerStats) {
        prefs.edit()
            .putInt(KEY_HIGH_SCORE, stats.highScore)
            .putInt(KEY_BEST_STREAK, stats.bestStreak)
            .putInt(KEY_TOTAL_SOLVED, stats.totalSolved)
            .putInt(KEY_GAMES_PLAYED, stats.gamesPlayed)
            .putString(KEY_LAST_DAILY_DATE, stats.lastDailyDate)
            .putInt(KEY_DAILY_COUNT, stats.dailySolvedCount)
            .putBoolean(KEY_HAPTICS, stats.hapticsEnabled)
            .apply()
    }

    private companion object {
        const val KEY_HIGH_SCORE = "high_score"
        const val KEY_BEST_STREAK = "best_streak"
        const val KEY_TOTAL_SOLVED = "total_solved"
        const val KEY_GAMES_PLAYED = "games_played"
        const val KEY_LAST_DAILY_DATE = "last_daily_date"
        const val KEY_DAILY_COUNT = "daily_solved_count"
        const val KEY_HAPTICS = "haptics_enabled"
    }
}
