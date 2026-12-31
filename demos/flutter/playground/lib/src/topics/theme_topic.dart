import 'package:flutter/material.dart';

import '../model.dart';

const _variants = {
  'tonalSpot': DynamicSchemeVariant.tonalSpot,
  'vibrant': DynamicSchemeVariant.vibrant,
  'expressive': DynamicSchemeVariant.expressive,
  'fidelity': DynamicSchemeVariant.fidelity,
  'monochrome': DynamicSchemeVariant.monochrome,
};

final themeTopic = Topic(
  id: 'theme',
  title: 'App theme',
  group: Group.theme,
  icon: Icons.palette_outlined,
  blurb:
      "Flutter's starter app, with one seed colour behind every shade in it.",
  hint: 'Press the button',
  docs: Uri.parse(
    'https://api.flutter.dev/flutter/material/ColorScheme/ColorScheme.fromSeed.html',
  ),
  ownApp: true,
  ownTheme: true,
  controls: const [
    Swatch('seed', 'seedColor', initial: '6750A4'),
    Choice('variant', 'dynamicSchemeVariant', [
      'tonalSpot',
      'vibrant',
      'expressive',
      'fidelity',
      'monochrome',
    ]),
    Toggle('dark', 'Dark'),
    Range('contrast', 'contrastLevel', 0, min: -1, max: 1, step: 0.25),
    Range('radius', 'Button radius', 16, min: 0, max: 28, step: 2),
  ],
  examples: const [
    Example('flutter create', {}),
    Example('Forest', {
      'seed': '137A34',
      'variant': 'fidelity',
      'radius': 28.0,
    }),
    Example('Night', {'seed': '0B57D0', 'dark': true}),
    Example('Candy', {
      'seed': 'C2185B',
      'variant': 'expressive',
      'radius': 28.0,
    }),
    Example('Ink', {'variant': 'monochrome', 'radius': 0.0}),
    Example('High contrast', {'seed': '00838F', 'dark': true, 'contrast': 1.0}),
  ],
  preview: (v) => Theme(
    data: ThemeData(
      colorScheme: ColorScheme.fromSeed(
        seedColor: v.color('seed'),
        brightness: v.b('dark') ? Brightness.dark : Brightness.light,
        dynamicSchemeVariant: _variants[v.s('variant')]!,
        contrastLevel: v.n('contrast'),
      ),
      floatingActionButtonTheme: FloatingActionButtonThemeData(
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(v.n('radius')),
        ),
      ),
    ),
    child: const _CounterPage(),
  ),
  code: (v) => Snippet.classes(
    lines([
      'class Example extends StatelessWidget {',
      '  const Example({super.key});',
      '',
      '  @override',
      '  Widget build(BuildContext context) {',
      '    return MaterialApp(',
      '      debugShowCheckedModeBanner: false,',
      '      theme: ThemeData(',
      '        colorScheme: ColorScheme.fromSeed(',
      '          seedColor: const Color(0xFF${v.s('seed')}),',
      '          brightness: Brightness.${v.b('dark') ? 'dark' : 'light'},',
      '          dynamicSchemeVariant: DynamicSchemeVariant.${v.s('variant')},',
      '          contrastLevel: ${v.d('contrast')},',
      '        ),',
      '        floatingActionButtonTheme: FloatingActionButtonThemeData(',
      '          shape: RoundedRectangleBorder(',
      '            borderRadius: BorderRadius.circular(${v.d('radius')}),',
      '          ),',
      '        ),',
      '      ),',
      '      home: const CounterPage(),',
      '    );',
      '  }',
      '}',
      '',
      _counterPage,
    ]),
  ),
);

const _counterPage = r'''
class CounterPage extends StatefulWidget {
  const CounterPage({super.key});

  @override
  State<CounterPage> createState() => _CounterPageState();
}

class _CounterPageState extends State<CounterPage> {
  int _counter = 0;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      appBar: AppBar(
        backgroundColor: theme.colorScheme.inversePrimary,
        title: const Text('Counter'),
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Text('You have pushed the button this many times:'),
            Text('$_counter', style: theme.textTheme.headlineMedium),
            const SizedBox(height: 24),
            const Card(
              child: Padding(
                padding: EdgeInsets.all(16),
                child: Text('A card in the same scheme'),
              ),
            ),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () => setState(() => _counter++),
        tooltip: 'Increment',
        child: const Icon(Icons.add),
      ),
    );
  }
}''';

class _CounterPage extends StatefulWidget {
  const _CounterPage();

  @override
  State<_CounterPage> createState() => _CounterPageState();
}

class _CounterPageState extends State<_CounterPage> {
  int _counter = 0;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      appBar: AppBar(
        backgroundColor: theme.colorScheme.inversePrimary,
        title: const Text('Counter'),
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Text('You have pushed the button this many times:'),
            Text('$_counter', style: theme.textTheme.headlineMedium),
            const SizedBox(height: 24),
            const Card(
              child: Padding(
                padding: EdgeInsets.all(16),
                child: Text('A card in the same scheme'),
              ),
            ),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton(
        // The overview shows this page beside others; heroes would clash.
        heroTag: null,
        onPressed: () => setState(() => _counter++),
        tooltip: 'Increment',
        child: const Icon(Icons.add),
      ),
    );
  }
}
