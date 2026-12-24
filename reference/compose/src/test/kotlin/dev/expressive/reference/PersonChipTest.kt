package dev.expressive.reference

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.InputChip
import androidx.compose.material3.InputChipDefaults
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.LocalMinimumInteractiveComponentSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import app.cash.paparazzi.DeviceConfig
import app.cash.paparazzi.Paparazzi
import com.android.ide.common.rendering.api.SessionParams.RenderingMode
import com.android.resources.Density
import org.junit.Rule
import org.junit.Test

/**
 * Must render the same scene as the showcase route `/reference/person-chip`: a row of enabled chips and a row of
 * disabled ones, each unselected, selected, and selected with a trailing icon.
 */
class PersonChipTest {
  @get:Rule
  val paparazzi = Paparazzi(
    deviceConfig = DeviceConfig.PIXEL_5.copy(density = Density.MEDIUM),
    renderingMode = RenderingMode.SHRINK,
  )

  @Test
  fun states() {
    paparazzi.snapshot(name = "person-chip") {
      MaterialTheme {
        CompositionLocalProvider(LocalMinimumInteractiveComponentSize provides Dp.Unspecified) {
          Column(
            Modifier.background(MaterialTheme.colorScheme.surface).padding(12.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp),
          ) {
            for (enabled in listOf(true, false)) {
              Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Chip(selected = false, enabled = enabled)
                Chip(selected = true, enabled = enabled)
                Chip(selected = true, enabled = enabled, icon = true)
              }
            }
          }
        }
      }
    }
  }
}

/** Shape, spacing and padding are the ones 1.6 gives a chip with an avatar; this version still defaults to others. */
@Composable
private fun Chip(selected: Boolean, enabled: Boolean, icon: Boolean = false) {
  InputChip(
    selected = selected,
    onClick = {},
    label = { Box(Modifier.size(48.dp, 20.dp).background(LocalContentColor.current)) },
    enabled = enabled,
    avatar = { Box(Modifier.size(24.dp).background(MaterialTheme.colorScheme.primary)) },
    trailingIcon = if (icon) ({ Box(Modifier.size(18.dp).background(LocalContentColor.current, CircleShape)) }) else null,
    shape = CircleShape,
    horizontalArrangement = InputChipDefaults.horizontalArrangement(4.dp),
    contentPadding = PaddingValues(start = 4.dp, end = 8.dp),
  )
}
