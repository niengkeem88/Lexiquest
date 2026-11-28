package com.lexiquest.triviapuzzle

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.lifecycle.viewmodel.compose.viewModel
import com.lexiquest.triviapuzzle.model.AppScreen
import com.lexiquest.triviapuzzle.ui.TriviaViewModel
import com.lexiquest.triviapuzzle.ui.screens.GameScreen
import com.lexiquest.triviapuzzle.ui.screens.HomeScreen
import com.lexiquest.triviapuzzle.ui.screens.PrivacyDialog
import com.lexiquest.triviapuzzle.ui.screens.SummaryScreen
import com.lexiquest.triviapuzzle.ui.theme.LexiQuestTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            LexiQuestTheme {
                LexiQuestApp()
            }
        }
    }
}

@Composable
fun LexiQuestApp(viewModel: TriviaViewModel = viewModel()) {
    val uiState by viewModel.uiState.collectAsState()

    when (uiState.screen) {
        AppScreen.HOME -> HomeScreen(
            uiState = uiState,
            onSelectCategory = viewModel::selectCategory,
            onStartGame = viewModel::startGame,
            onToggleHaptics = viewModel::toggleHaptics,
            onOpenPrivacy = { viewModel.setPrivacyDialogVisible(true) }
        )

        AppScreen.PLAYING -> GameScreen(
            uiState = uiState,
            onTapBankTile = viewModel::tapBankTile,
            onTapAnswerSlot = viewModel::tapAnswerSlot,
            onClearSlots = viewModel::clearUnlockedSlots,
            onUseRevealHint = viewModel::useRevealLetterHint,
            onUseEliminateHint = viewModel::useEliminateDecoysHint,
            onSkip = viewModel::skipCurrentPuzzle,
            onNextPuzzle = viewModel::advanceToNextPuzzle,
            onExitHome = viewModel::returnHome
        )

        AppScreen.SUMMARY -> SummaryScreen(
            uiState = uiState,
            onPlayAgain = { viewModel.startGame(uiState.mode) },
            onReturnHome = viewModel::returnHome
        )
    }

    if (uiState.showPrivacyDialog) {
        PrivacyDialog(onDismiss = { viewModel.setPrivacyDialogVisible(false) })
    }
}
