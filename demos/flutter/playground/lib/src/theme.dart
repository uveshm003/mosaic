import 'package:flutter/material.dart';

/// The site's colours (packages/web/src/styles.css, `.one-page`), so the playground reads as
/// part of the page it's embedded in.
class SiteColors extends ThemeExtension<SiteColors> {
  const SiteColors({
    required this.background,
    required this.panel,
    required this.line,
    required this.text,
    required this.muted,
    required this.accent,
    required this.accentSoft,
    required this.string,
    required this.className,
  });

  final Color background;
  final Color panel;
  final Color line;
  final Color text;
  final Color muted;
  final Color accent;
  final Color accentSoft;

  /// In code: strings and numbers, and class names.
  final Color string;
  final Color className;

  static const light = SiteColors(
    background: Color(0xFFFBFCFA),
    panel: Color(0xFFF2F5F1),
    line: Color(0xFFDCE2DC),
    text: Color(0xFF131A15),
    muted: Color(0xFF5F6B62),
    accent: Color(0xFF137A34),
    accentSoft: Color(0xFFE6F5EA),
    string: Color(0xFF9A4A00),
    className: Color(0xFF0B57D0),
  );

  static const dark = SiteColors(
    background: Color(0xFF0C0F0D),
    panel: Color(0xFF121613),
    line: Color(0xFF232A25),
    text: Color(0xFFEEF2EE),
    muted: Color(0xFF8A958D),
    accent: Color(0xFF3DDC68),
    accentSoft: Color(0xFF12281A),
    string: Color(0xFFF0B27A),
    className: Color(0xFF8AB4F8),
  );

  static SiteColors of(BuildContext context) =>
      Theme.of(context).extension<SiteColors>()!;

  @override
  SiteColors copyWith() => this;

  @override
  SiteColors lerp(SiteColors? other, double t) =>
      t < 0.5 || other == null ? this : other;
}

/// The playground's own frame: lists, options and code.
ThemeData siteTheme({required bool dark}) {
  final c = dark ? SiteColors.dark : SiteColors.light;
  final scheme =
      ColorScheme.fromSeed(
        seedColor: c.accent,
        brightness: dark ? Brightness.dark : Brightness.light,
      ).copyWith(
        primary: c.accent,
        onPrimary: dark ? const Color(0xFF06210E) : Colors.white,
        secondaryContainer: c.accentSoft,
        onSecondaryContainer: c.accent,
        surface: c.background,
        onSurface: c.text,
        onSurfaceVariant: c.muted,
        outline: c.line,
        outlineVariant: c.line,
        surfaceContainerHighest: c.line,
      );
  return ThemeData(
    fontFamily: 'packages/demo_kit/Inter',
    // Inter is spaced for small text already.
    textTheme: const TextTheme(
      bodyLarge: TextStyle(letterSpacing: 0),
      bodyMedium: TextStyle(letterSpacing: 0),
      labelLarge: TextStyle(letterSpacing: 0),
      titleSmall: TextStyle(letterSpacing: 0),
    ),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(7)),
        padding: const EdgeInsets.symmetric(horizontal: 14),
      ),
    ),
    colorScheme: scheme,
    scaffoldBackgroundColor: c.background,
    extensions: [c],
    dividerTheme: DividerThemeData(color: c.line, space: 1, thickness: 1),
    visualDensity: VisualDensity.compact,
    chipTheme: ChipThemeData(
      backgroundColor: c.background,
      selectedColor: c.accentSoft,
      side: WidgetStateBorderSide.resolveWith(
        (states) => BorderSide(
          color: states.contains(WidgetState.selected) ? c.accent : c.line,
        ),
      ),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(7)),
      showCheckmark: false,
      labelStyle: TextStyle(
        fontFamily: 'packages/demo_kit/Inter',
        fontSize: 13,
        letterSpacing: 0,
        color: c.text,
      ),
      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 4),
    ),
    sliderTheme: const SliderThemeData(
      trackHeight: 3,
      thumbShape: RoundSliderThumbShape(enabledThumbRadius: 7),
      overlayShape: RoundSliderOverlayShape(overlayRadius: 16),
      tickMarkShape: RoundSliderTickMarkShape(tickMarkRadius: 0),
    ),
  );
}

/// What the previews use, and what the generated code sets up.
ThemeData previewTheme({required bool dark}) => ThemeData(
  colorSchemeSeed: const Color(0xFF137A34),
  brightness: dark ? Brightness.dark : Brightness.light,
);

const mono = TextStyle(
  fontFamily: 'JetBrainsMono',
  package: 'demo_kit',
  fontSize: 12.5,
  height: 1.55,
);
