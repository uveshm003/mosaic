import 'package:flutter/material.dart';

/// The site's colours: green and coral on near-black.
abstract final class DemoColors {
  static const background = Color(0xFF0C0F0D);
  static const surface = Color(0xFF121613);
  static const line = Color(0xFF232A25);
  static const accent = Color(0xFF3DDC68);
  static const coral = Color(0xFFFF8A65);
  static const muted = Color(0xFF8A958D);
}

ThemeData demoTheme() {
  final scheme =
      ColorScheme.fromSeed(
        seedColor: DemoColors.accent,
        brightness: Brightness.dark,
      ).copyWith(
        primary: DemoColors.accent,
        secondary: DemoColors.coral,
        surface: DemoColors.background,
        surfaceContainer: DemoColors.surface,
        surfaceContainerHigh: DemoColors.surface,
        outlineVariant: DemoColors.line,
      );
  return ThemeData(
    // Bundled in this package, like the site's body font.
    fontFamily: 'packages/demo_kit/Inter',
    colorScheme: scheme,
    scaffoldBackgroundColor: DemoColors.background,
    cardTheme: const CardThemeData(
      color: DemoColors.surface,
      elevation: 0,
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.all(Radius.circular(16)),
        side: BorderSide(color: DemoColors.line),
      ),
    ),
    dividerTheme: const DividerThemeData(color: DemoColors.line),
  );
}
