package com.lexiquest.triviapuzzle.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.dp

@Composable
fun PrivacyDialog(onDismiss: () -> Unit) {
    AlertDialog(
        onDismissRequest = onDismiss,
        title = {
            Text(
                text = "Privacy Policy & App Info",
                style = MaterialTheme.typography.titleLarge
            )
        },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Text(
                    text = "LexiQuest runs 100% offline on your device. It requests zero sensitive permissions, includes no third-party ad SDKs, and sends no telemetry or personal data to external servers.",
                    style = MaterialTheme.typography.bodyMedium
                )
                Text(
                    text = "Game progress (high scores, streaks, and daily puzzle completion) is stored locally in Android SharedPreferences and backed up solely via your device's standard Android Auto Backup settings.",
                    style = MaterialTheme.typography.bodyMedium
                )
                Text(
                    text = "Version 1.0.0 · Target SDK 35",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        },
        confirmButton = {
            TextButton(onClick = onDismiss) {
                Text("Close")
            }
        }
    )
}
