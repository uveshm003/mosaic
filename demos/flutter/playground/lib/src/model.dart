import 'dart:math';

import 'package:flutter/widgets.dart';

/// One thing the visitor can change about a topic.
sealed class Control {
  const Control(this.id, this.label);

  /// Its name in links and in [Values].
  final String id;
  final String label;

  Object get initial;

  /// [text] from a link as a value, or null if it isn't one this control allows.
  Object? parse(String text);

  Object random(Random random);
}

class Choice extends Control {
  const Choice(super.id, super.label, this.options, {this.start = 0});

  /// Written as they appear in Dart, so they can go straight into the code.
  final List<String> options;
  final int start;

  @override
  String get initial => options[start];

  @override
  String? parse(String text) => options.contains(text) ? text : null;

  @override
  String random(Random random) => options[random.nextInt(options.length)];
}

class Range extends Control {
  const Range(
    super.id,
    super.label,
    this.initial, {
    required this.min,
    required this.max,
    this.step = 1,
    this.unit = '',
  });

  @override
  final double initial;
  final double min;
  final double max;
  final double step;
  final String unit;

  int get divisions => ((max - min) / step).round();

  /// The nearest value on the slider, without floating point dust.
  double snap(double value) {
    final steps = ((value.clamp(min, max) - min) / step).round();
    return double.parse((min + steps * step).toStringAsFixed(3));
  }

  @override
  double? parse(String text) {
    final value = double.tryParse(text);
    return value == null || !value.isFinite ? null : snap(value);
  }

  @override
  double random(Random random) =>
      snap(min + random.nextInt(divisions + 1) * step);
}

class Toggle extends Control {
  const Toggle(super.id, super.label, {this.initial = false});

  @override
  final bool initial;

  @override
  bool? parse(String text) => switch (text) {
    'true' => true,
    'false' => false,
    _ => null,
  };

  @override
  bool random(Random random) => random.nextBool();
}

/// A colour from a short, named list, kept as its six hex digits.
class Swatch extends Control {
  const Swatch(super.id, super.label, {this.initial = '137A34'});

  @override
  final String initial;

  static const colors = {
    '137A34': 'Green',
    '0B57D0': 'Blue',
    '6750A4': 'Purple',
    'B3261E': 'Red',
    'E8710A': 'Orange',
    'F2B705': 'Yellow',
    '00838F': 'Teal',
    'C2185B': 'Pink',
  };

  @override
  String? parse(String text) => colors.containsKey(text) ? text : null;

  @override
  String random(Random random) =>
      colors.keys.elementAt(random.nextInt(colors.length));
}

/// The current value of every control of one topic.
class Values {
  Values(this._values);

  final Map<String, Object> _values;

  double n(String id) => _values[id]! as double;
  int i(String id) => n(id).round();
  String s(String id) => _values[id]! as String;
  bool b(String id) => _values[id]! as bool;
  Color color(String id) => Color(int.parse('FF${s(id)}', radix: 16));

  /// A number as it's written in Dart: 12, not 12.0.
  String d(String id) => number(n(id));

  Object operator [](String id) => _values[id]!;

  Values change(String id, Object value) => Values({..._values, id: value});

  @override
  bool operator ==(Object other) =>
      other is Values &&
      _values.length == other._values.length &&
      _values.entries.every((e) => other._values[e.key] == e.value);

  @override
  int get hashCode => Object.hashAllUnordered(
    _values.entries.map((e) => Object.hash(e.key, e.value)),
  );
}

String number(double value) =>
    value == value.roundToDouble() ? '${value.round()}' : '$value';

/// A ready-made set of values. Anything not named keeps its default.
class Example {
  const Example(this.name, this.values);

  final String name;
  final Map<String, Object> values;
}

/// The Dart for a topic's current values.
class Snippet {
  /// One widget. [helpers] are the classes it uses.
  const Snippet.widget(this.shown, {this.helpers = ''})
    : _isWidget = true,
      imports = const [];

  /// Whole classes, with an `Example` widget among them.
  const Snippet.classes(this.shown, {this.imports = const []})
    : _isWidget = false,
      helpers = '';

  final String shown;
  final String helpers;
  final List<String> imports;
  final bool _isWidget;

  /// A complete main.dart that runs as it is, here or in DartPad.
  String program({required bool dark, bool ownApp = false}) {
    final body = _isWidget
        ? 'class Example extends StatelessWidget {\n'
              '  const Example({super.key});\n'
              '\n'
              '  @override\n'
              '  Widget build(BuildContext context) {\n'
              '    return ${indent(shown, 4)};\n'
              '  }\n'
              '}\n'
              '${helpers.isEmpty ? '' : '\n$helpers\n'}'
        : '$shown\n';
    final lines = {
      for (final i in imports.where((i) => i.startsWith('dart:'))) i,
      'package:flutter/material.dart',
      for (final i in imports.where((i) => !i.startsWith('dart:'))) i,
    };
    final dartImports = lines.where((i) => i.startsWith('dart:'));
    final header = [
      for (final i in dartImports) "import '$i';",
      if (dartImports.isNotEmpty) '',
      for (final i in lines.where((i) => !i.startsWith('dart:')))
        "import '$i';",
    ].join('\n');
    if (ownApp) {
      return '$header\n\nvoid main() => runApp(const Example());\n\n$body';
    }
    return '$header\n'
        '\n'
        'void main() => runApp(const MyApp());\n'
        '\n'
        'class MyApp extends StatelessWidget {\n'
        '  const MyApp({super.key});\n'
        '\n'
        '  @override\n'
        '  Widget build(BuildContext context) {\n'
        '    return MaterialApp(\n'
        '      debugShowCheckedModeBanner: false,\n'
        '      theme: ThemeData(\n'
        '        colorSchemeSeed: const Color(0xFF137A34),\n'
        '        brightness: Brightness.${dark ? 'dark' : 'light'},\n'
        '      ),\n'
        '      home: const Scaffold(body: Center(child: Example())),\n'
        '    );\n'
        '  }\n'
        '}\n'
        '\n'
        '$body';
  }
}

/// Every line but the first moved right by [spaces].
String indent(String code, int spaces) => code
    .split('\n')
    .indexed
    .map((l) => l.$1 == 0 || l.$2.isEmpty ? l.$2 : '${' ' * spaces}${l.$2}')
    .join('\n');

/// Lines of code, leaving out the null ones.
String lines(List<String?> code) => code.nonNulls.join('\n');

enum Group {
  layout('Layout'),
  components('Components'),
  theme('Theme'),
  motion('Motion'),
  drawing('Drawing'),
  state('State');

  const Group(this.label);

  final String label;
}

class Topic {
  const Topic({
    required this.id,
    required this.title,
    required this.group,
    required this.icon,
    required this.blurb,
    required this.controls,
    required this.examples,
    required this.preview,
    required this.code,
    required this.docs,
    this.note,
    this.hint,
    this.ownApp = false,
    this.ownTheme = false,
    this.replay = false,
  });

  final String id;
  final String title;
  final Group group;
  final IconData icon;
  final String blurb;
  final List<Control> controls;
  final List<Example> examples;
  final Widget Function(Values v) preview;
  final Snippet Function(Values v) code;

  /// The class to read about, on api.flutter.dev or pub.dev.
  final Uri docs;

  /// Where the preview and the code differ, if they do.
  final String? note;

  /// What to do in the preview, such as "Drag the card".
  final String? hint;

  /// The example is a whole app with its own MaterialApp.
  final bool ownApp;

  /// Light or dark is one of the options, so it doesn't follow the page.
  final bool ownTheme;

  /// The preview plays once, so it needs a button to play it again.
  final bool replay;

  Values get defaults => Values({for (final c in controls) c.id: c.initial});

  Values valuesOf(Example example) => Values({
    for (final c in controls) c.id: example.values[c.id] ?? c.initial,
  });

  Values random(Random random) =>
      Values({for (final c in controls) c.id: c.random(random)});

  /// The code to show: the widget, or the whole app around it.
  String source(Values v, {required bool dark, required bool whole}) {
    final snippet = code(v);
    final text = whole
        ? snippet.program(dark: dark, ownApp: ownApp)
        : snippet.shown;
    return ownApp && !ownTheme && dark
        ? text.replaceAll('Brightness.light', 'Brightness.dark')
        : text;
  }
}

/// An open topic with its values, as written in a link: `button?kind=text&radius=8`.
class Place {
  const Place(this.topic, this.values);

  final Topic topic;
  final Values values;

  /// Only what differs from the defaults, so links stay short.
  String encode() {
    final changed = {
      for (final c in topic.controls)
        if (values[c.id] != c.initial)
          c.id: switch (values[c.id]) {
            final double n => number(n),
            final other => '$other',
          },
    };
    return changed.isEmpty
        ? topic.id
        : '${topic.id}?${Uri(queryParameters: changed).query}';
  }

  /// Null for a topic that doesn't exist. A value that isn't allowed falls back to its default.
  static Place? decode(String text, List<Topic> topics) {
    final Uri uri;
    final Map<String, String> query;
    try {
      uri = Uri.parse(text);
      query = uri.queryParameters;
    } on FormatException {
      return null;
    }
    final topic = topics.where((t) => t.id == uri.path).firstOrNull;
    if (topic == null) return null;
    return Place(
      topic,
      Values({
        for (final c in topic.controls)
          c.id:
              (query[c.id] == null ? null : c.parse(query[c.id]!)) ?? c.initial,
      }),
    );
  }
}
