import 'dart:math';

import 'package:flutter/material.dart';
import 'package:flutter/physics.dart';

import '../model.dart';

const curves = <String, Curve>{
  'linear': Curves.linear,
  'easeInOut': Curves.easeInOut,
  'easeOutCubic': Curves.easeOutCubic,
  'fastOutSlowIn': Curves.fastOutSlowIn,
  'easeInOutCubicEmphasized': Curves.easeInOutCubicEmphasized,
  'easeOutBack': Curves.easeOutBack,
  'elasticOut': Curves.elasticOut,
  'bounceOut': Curves.bounceOut,
};

final curvesTopic = Topic(
  id: 'curves',
  title: 'Curves',
  group: Group.motion,
  icon: Icons.show_chart,
  blurb:
      'The same movement with another curve feels like another app. The line is the curve, the box follows it.',
  docs: Uri.parse(
    'https://api.flutter.dev/flutter/animation/Curves-class.html',
  ),
  controls: [
    Choice('curve', 'Curve', curves.keys.toList(), start: 4),
    const Choice('move', 'What changes', ['slide', 'scale', 'rotate']),
    const Range(
      'ms',
      'Duration',
      1200,
      min: 200,
      max: 3000,
      step: 100,
      unit: 'ms',
    ),
  ],
  examples: const [
    Example('Material', {}),
    Example('Overshoot', {'curve': 'easeOutBack', 'ms': 800.0}),
    Example('Rubber band', {
      'curve': 'elasticOut',
      'move': 'scale',
      'ms': 1600.0,
    }),
    Example('Dropped ball', {'curve': 'bounceOut', 'ms': 1400.0}),
    Example('Robot', {'curve': 'linear', 'move': 'rotate'}),
  ],
  preview: (v) => _CurveDemo(
    curve: curves[v.s('curve')]!,
    move: v.s('move'),
    ms: v.i('ms'),
  ),
  code: (v) => Snippet.classes(
    lines([
      'class Example extends StatefulWidget {',
      '  const Example({super.key});',
      '',
      '  @override',
      '  State<Example> createState() => _ExampleState();',
      '}',
      '',
      'class _ExampleState extends State<Example>',
      '    with SingleTickerProviderStateMixin {',
      '  late final controller = AnimationController(',
      '    vsync: this,',
      '    duration: const Duration(milliseconds: ${v.d('ms')}),',
      '  )..repeat(reverse: true);',
      '',
      '  late final animation = CurvedAnimation(',
      '    parent: controller,',
      '    curve: Curves.${v.s('curve')},',
      '  );',
      '',
      '  @override',
      '  void dispose() {',
      '    animation.dispose();',
      '    controller.dispose();',
      '    super.dispose();',
      '  }',
      '',
      '  @override',
      '  Widget build(BuildContext context) {',
      '    final box = Container(',
      '      width: 72,',
      '      height: 72,',
      '      decoration: BoxDecoration(',
      '        color: Theme.of(context).colorScheme.primary,',
      '        borderRadius: BorderRadius.circular(16),',
      '      ),',
      '    );',
      ...switch (v.s('move')) {
        'slide' => [
          '    return SlideTransition(',
          '      position: Tween(',
          '        begin: const Offset(-1.2, 0),',
          '        end: const Offset(1.2, 0),',
          '      ).animate(animation),',
          '      child: box,',
          '    );',
        ],
        'scale' => [
          '    return ScaleTransition(',
          '      scale: Tween(begin: 0.4, end: 1.4).animate(animation),',
          '      child: box,',
          '    );',
        ],
        _ => [
          '    return RotationTransition(',
          '      turns: Tween(begin: 0.0, end: 0.5).animate(animation),',
          '      child: box,',
          '    );',
        ],
      },
      '  }',
      '}',
    ]),
  ),
  note: 'The code has the moving box, without the graph.',
);

class _CurveDemo extends StatefulWidget {
  const _CurveDemo({required this.curve, required this.move, required this.ms});

  final Curve curve;
  final String move;
  final int ms;

  @override
  State<_CurveDemo> createState() => _CurveDemoState();
}

class _CurveDemoState extends State<_CurveDemo>
    with SingleTickerProviderStateMixin {
  late final _controller = AnimationController(
    vsync: this,
    duration: Duration(milliseconds: widget.ms),
  )..repeat(reverse: true);

  @override
  void didUpdateWidget(_CurveDemo old) {
    super.didUpdateWidget(old);
    if (old.ms == widget.ms) return;
    _controller
      ..duration = Duration(milliseconds: widget.ms)
      ..repeat(reverse: true);
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    final box = Container(
      width: 72,
      height: 72,
      decoration: BoxDecoration(
        color: scheme.primary,
        borderRadius: BorderRadius.circular(16),
      ),
    );
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) {
        final value = widget.curve.transform(_controller.value);
        return Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            SizedBox(
              width: 260,
              height: 150,
              child: CustomPaint(
                painter: CurvePainter(
                  curve: widget.curve,
                  progress: _controller.value,
                  line: scheme.primary,
                  guide: scheme.outlineVariant,
                  dot: scheme.error,
                ),
              ),
            ),
            SizedBox(
              height: 150,
              child: Center(
                child: switch (widget.move) {
                  'slide' => FractionalTranslation(
                    translation: Offset(-1.2 + 2.4 * value, 0),
                    child: box,
                  ),
                  'scale' => Transform.scale(scale: 0.4 + value, child: box),
                  _ => Transform.rotate(angle: value * pi, child: box),
                },
              ),
            ),
          ],
        );
      },
    );
  }
}

/// Plots a curve over time, with a dot at the current progress.
class CurvePainter extends CustomPainter {
  CurvePainter({
    required this.curve,
    required this.progress,
    required this.line,
    required this.guide,
    required this.dot,
  });

  final Curve curve;
  final double progress;
  final Color line;
  final Color guide;
  final Color dot;

  @override
  void paint(Canvas canvas, Size size) {
    // Room above and below: elastic and back curves go past 0 and 1.
    const pad = 0.2;
    double y(double v) => size.height * (1 - (v + pad) / (1 + 2 * pad));
    Offset at(double t) => Offset(t * size.width, y(curve.transform(t)));

    final guides = Paint()..color = guide;
    for (final v in [0.0, 1.0]) {
      canvas.drawLine(Offset(0, y(v)), Offset(size.width, y(v)), guides);
    }
    final path = Path()..moveTo(at(0).dx, at(0).dy);
    for (var i = 1; i <= 120; i++) {
      path.lineTo(at(i / 120).dx, at(i / 120).dy);
    }
    canvas
      ..drawPath(
        path,
        Paint()
          ..color = line
          ..style = PaintingStyle.stroke
          ..strokeWidth = 2.5,
      )
      ..drawCircle(at(progress), 6, Paint()..color = dot);
  }

  @override
  bool shouldRepaint(CurvePainter old) =>
      old.curve != curve || old.progress != progress || old.line != line;
}

final implicitTopic = Topic(
  id: 'implicit',
  title: 'Implicit animation',
  group: Group.motion,
  icon: Icons.touch_app_outlined,
  blurb:
      'No controller. Set new values in setState and AnimatedContainer moves to them.',
  hint: 'Tap the box',
  docs: Uri.parse(
    'https://api.flutter.dev/flutter/widgets/AnimatedContainer-class.html',
  ),
  controls: [
    Choice('curve', 'Curve', curves.keys.toList(), start: 4),
    const Range(
      'ms',
      'Duration',
      500,
      min: 100,
      max: 2000,
      step: 100,
      unit: 'ms',
    ),
    const Range('size', 'Open size', 240, min: 120, max: 300, step: 10),
    const Range('radius', 'Closed radius', 48, min: 0, max: 48, step: 2),
    const Range('turn', 'Turn', 0, min: 0, max: 1, step: 0.25),
    const Swatch('color', 'Open colour', initial: 'E8710A'),
  ],
  examples: const [
    Example('Grow', {}),
    Example('Springy', {'curve': 'elasticOut', 'ms': 1200.0}),
    Example('Flip open', {'turn': 0.5, 'radius': 8.0, 'color': '6750A4'}),
    Example('Snap', {'curve': 'easeOutBack', 'ms': 300.0, 'size': 160.0}),
  ],
  preview: (v) => _ImplicitDemo(v),
  code: (v) => Snippet.classes(
    lines([
      'class Example extends StatefulWidget {',
      '  const Example({super.key});',
      '',
      '  @override',
      '  State<Example> createState() => _ExampleState();',
      '}',
      '',
      'class _ExampleState extends State<Example> {',
      '  bool open = false;',
      '',
      '  @override',
      '  Widget build(BuildContext context) {',
      '    const duration = Duration(milliseconds: ${v.d('ms')});',
      '    const curve = Curves.${v.s('curve')};',
      '    return GestureDetector(',
      '      onTap: () => setState(() => open = !open),',
      '      child: AnimatedRotation(',
      '        turns: open ? ${v.d('turn')} : 0,',
      '        duration: duration,',
      '        curve: curve,',
      '        child: AnimatedContainer(',
      '          duration: duration,',
      '          curve: curve,',
      '          width: open ? ${v.d('size')} : 96,',
      '          height: open ? ${v.d('size')} : 96,',
      '          decoration: BoxDecoration(',
      '            color: open',
      '                ? const Color(0xFF${v.s('color')})',
      '                : Theme.of(context).colorScheme.primary,',
      '            borderRadius: BorderRadius.circular(open ? 24 : ${v.d('radius')}),',
      '          ),',
      '        ),',
      '      ),',
      '    );',
      '  }',
      '}',
    ]),
  ),
);

class _ImplicitDemo extends StatefulWidget {
  const _ImplicitDemo(this.v);

  final Values v;

  @override
  State<_ImplicitDemo> createState() => _ImplicitDemoState();
}

class _ImplicitDemoState extends State<_ImplicitDemo> {
  bool open = false;

  @override
  Widget build(BuildContext context) {
    final v = widget.v;
    final duration = Duration(milliseconds: v.i('ms'));
    final curve = curves[v.s('curve')]!;
    return GestureDetector(
      onTap: () => setState(() => open = !open),
      child: AnimatedRotation(
        turns: open ? v.n('turn') : 0,
        duration: duration,
        curve: curve,
        child: AnimatedContainer(
          duration: duration,
          // Curves that go past 1 would ask for a negative radius or blur on the way back.
          curve: curve,
          width: open ? v.n('size') : 96,
          height: open ? v.n('size') : 96,
          decoration: BoxDecoration(
            color: open
                ? v.color('color')
                : Theme.of(context).colorScheme.primary,
            borderRadius: BorderRadius.circular(open ? 24 : v.n('radius')),
          ),
        ),
      ),
    );
  }
}

const _rows = [
  ('Site visit, Harbour Road', Icons.place_outlined),
  ('Meter photos', Icons.photo_camera_outlined),
  ('Safety checklist', Icons.checklist),
  ('Signature from client', Icons.draw_outlined),
  ('Parts order', Icons.local_shipping_outlined),
  ('Weekly report', Icons.description_outlined),
];

const _rowIcons = [
  'place_outlined',
  'photo_camera_outlined',
  'checklist',
  'draw_outlined',
  'local_shipping_outlined',
  'description_outlined',
];

final staggerTopic = Topic(
  id: 'stagger',
  title: 'Staggered list',
  group: Group.motion,
  icon: Icons.view_list_outlined,
  blurb:
      'One AnimationController for the whole list. Each row takes its own slice of the time.',
  docs: Uri.parse(
    'https://api.flutter.dev/flutter/animation/Interval-class.html',
  ),
  replay: true,
  controls: const [
    Range('ms', 'Duration', 1400, min: 400, max: 4000, step: 200, unit: 'ms'),
    Range('overlap', 'Overlap', 0.5, min: 0, max: 0.9, step: 0.1),
    Range('x', 'From the side', 0, min: -120, max: 120, step: 20),
    Range('y', 'From below', 24, min: -60, max: 60, step: 12),
  ],
  examples: const [
    Example('Rise', {}),
    Example('One by one', {'overlap': 0.0, 'ms': 2400.0}),
    Example('Slide in', {'x': 120.0, 'y': 0.0, 'overlap': 0.7}),
    Example('All at once', {'overlap': 0.9, 'ms': 600.0}),
  ],
  preview: (v) => _StaggerDemo(v),
  code: (v) => Snippet.classes(
    lines([
      'class Example extends StatefulWidget {',
      '  const Example({super.key});',
      '',
      '  @override',
      '  State<Example> createState() => _ExampleState();',
      '}',
      '',
      'class _ExampleState extends State<Example>',
      '    with SingleTickerProviderStateMixin {',
      '  static const rows = [',
      for (final (i, row) in _rows.indexed)
        "    ('${row.$1}', Icons.${_rowIcons[i]}),",
      '  ];',
      '',
      '  /// How much of a row is still moving when the next one starts.',
      '  static const overlap = ${v.d('overlap')};',
      '',
      '  late final controller = AnimationController(',
      '    vsync: this,',
      '    duration: const Duration(milliseconds: ${v.d('ms')}),',
      '  )..forward();',
      '',
      '  @override',
      '  void dispose() {',
      '    controller.dispose();',
      '    super.dispose();',
      '  }',
      '',
      '  Interval slice(int row) {',
      '    final length = 1 / ((rows.length - 1) * (1 - overlap) + 1);',
      '    final start = row * length * (1 - overlap);',
      '    return Interval(',
      '      start,',
      '      (start + length).clamp(0, 1),',
      '      curve: Curves.easeOutCubic,',
      '    );',
      '  }',
      '',
      '  @override',
      '  Widget build(BuildContext context) {',
      '    return Column(',
      '      mainAxisAlignment: MainAxisAlignment.center,',
      '      children: [',
      '        for (final (i, (title, icon)) in rows.indexed)',
      '          AnimatedBuilder(',
      '            animation: controller,',
      '            builder: (context, child) {',
      '              final t = slice(i).transform(controller.value);',
      '              return Opacity(',
      '                opacity: t,',
      '                child: Transform.translate(',
      '                  offset: const Offset(${v.d('x')}, ${v.d('y')}) * (1 - t),',
      '                  child: child,',
      '                ),',
      '              );',
      '            },',
      '            child: ListTile(leading: Icon(icon), title: Text(title)),',
      '          ),',
      '      ],',
      '    );',
      '  }',
      '}',
    ]),
  ),
);

class _StaggerDemo extends StatefulWidget {
  const _StaggerDemo(this.v);

  final Values v;

  @override
  State<_StaggerDemo> createState() => _StaggerDemoState();
}

class _StaggerDemoState extends State<_StaggerDemo>
    with SingleTickerProviderStateMixin {
  late final _controller = AnimationController(
    vsync: this,
    duration: Duration(milliseconds: widget.v.i('ms')),
  )..forward();

  @override
  void didUpdateWidget(_StaggerDemo old) {
    super.didUpdateWidget(old);
    if (old.v == widget.v) return;
    _controller
      ..duration = Duration(milliseconds: widget.v.i('ms'))
      ..forward(from: 0);
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  Interval _slice(int row) {
    final overlap = widget.v.n('overlap');
    final length = 1 / ((_rows.length - 1) * (1 - overlap) + 1);
    final start = row * length * (1 - overlap);
    return Interval(
      start,
      (start + length).clamp(0, 1),
      curve: Curves.easeOutCubic,
    );
  }

  @override
  Widget build(BuildContext context) {
    final from = Offset(widget.v.n('x'), widget.v.n('y'));
    return Column(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        for (final (i, (title, icon)) in _rows.indexed)
          AnimatedBuilder(
            animation: _controller,
            builder: (context, child) {
              final t = _slice(i).transform(_controller.value);
              return Opacity(
                opacity: t,
                child: Transform.translate(
                  offset: from * (1 - t),
                  child: child,
                ),
              );
            },
            child: ListTile(leading: Icon(icon), title: Text(title)),
          ),
      ],
    );
  }
}

final springTopic = Topic(
  id: 'spring',
  title: 'Spring',
  group: Group.motion,
  icon: Icons.open_with,
  blurb:
      'Real physics instead of a duration. Throw the card: it keeps your speed and comes home.',
  hint: 'Drag the card and let go',
  docs: Uri.parse(
    'https://api.flutter.dev/flutter/physics/SpringDescription-class.html',
  ),
  controls: const [
    Range('mass', 'mass', 1, min: 0.5, max: 5, step: 0.5),
    Range('stiffness', 'stiffness', 180, min: 20, max: 800, step: 20),
    Range('damping', 'damping', 12, min: 1, max: 60),
  ],
  examples: const [
    Example('Lively', {}),
    Example('Jelly', {'stiffness': 300.0, 'damping': 5.0}),
    Example('Snappy', {'stiffness': 700.0, 'damping': 40.0}),
    Example('Heavy', {'mass': 5.0, 'stiffness': 100.0, 'damping': 20.0}),
    Example('Under water', {'stiffness': 40.0, 'damping': 30.0}),
  ],
  preview: (v) => _SpringDemo(v),
  code: (v) => Snippet.classes(
    '''
class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example>
    with SingleTickerProviderStateMixin {
  static const spring = SpringDescription(
    mass: ${v.d('mass')},
    stiffness: ${v.d('stiffness')},
    damping: ${v.d('damping')},
  );

  late final controller = AnimationController.unbounded(vsync: this);
  Offset position = Offset.zero;

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  /// Back to the middle, starting at the speed of the finger.
  void release(DragEndDetails details) {
    final from = position;
    if (from == Offset.zero) return;
    final speed = details.velocity.pixelsPerSecond;
    final towardsHome =
        -(speed.dx * from.dx + speed.dy * from.dy) / from.distanceSquared;
    void move() => position = from * (1 - controller.value);
    controller
      ..value = 0
      ..addListener(move)
      ..animateWith(
        SpringSimulation(spring, 0, 1, towardsHome),
      ).whenCompleteOrCancel(() => controller.removeListener(move));
  }

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return AnimatedBuilder(
      animation: controller,
      builder: (context, child) =>
          Transform.translate(offset: position, child: child),
      child: GestureDetector(
        onPanStart: (_) => controller.stop(),
        onPanUpdate: (details) => setState(() => position += details.delta),
        onPanEnd: release,
        child: Container(
          width: 140,
          height: 180,
          decoration: BoxDecoration(
            color: scheme.primary,
            borderRadius: BorderRadius.circular(20),
          ),
          child: Icon(Icons.open_with, color: scheme.onPrimary, size: 40),
        ),
      ),
    );
  }
}''',
    imports: const ['package:flutter/physics.dart'],
  ),
);

class _SpringDemo extends StatefulWidget {
  const _SpringDemo(this.v);

  final Values v;

  @override
  State<_SpringDemo> createState() => _SpringDemoState();
}

class _SpringDemoState extends State<_SpringDemo>
    with SingleTickerProviderStateMixin {
  late final controller = AnimationController.unbounded(vsync: this);
  Offset position = Offset.zero;

  SpringDescription get spring => SpringDescription(
    mass: widget.v.n('mass'),
    stiffness: widget.v.n('stiffness'),
    damping: widget.v.n('damping'),
  );

  @override
  void didUpdateWidget(_SpringDemo old) {
    super.didUpdateWidget(old);
    if (old.v == widget.v) return;
    // Show the new spring at once, without waiting for a drag.
    controller.stop();
    position = const Offset(0, -120);
    release(DragEndDetails());
  }

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  void release(DragEndDetails details) {
    final from = position;
    if (from == Offset.zero) return;
    final speed = details.velocity.pixelsPerSecond;
    final towardsHome =
        -(speed.dx * from.dx + speed.dy * from.dy) / from.distanceSquared;
    void move() => position = from * (1 - controller.value);
    controller
      ..value = 0
      ..addListener(move)
      ..animateWith(
        SpringSimulation(spring, 0, 1, towardsHome),
      ).whenCompleteOrCancel(() => controller.removeListener(move));
  }

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return AnimatedBuilder(
      animation: controller,
      builder: (context, child) =>
          Transform.translate(offset: position, child: child),
      child: GestureDetector(
        onPanStart: (_) => controller.stop(),
        onPanUpdate: (details) => setState(() => position += details.delta),
        onPanEnd: release,
        child: Container(
          width: 140,
          height: 180,
          decoration: BoxDecoration(
            color: scheme.primary,
            borderRadius: BorderRadius.circular(20),
          ),
          child: Icon(Icons.open_with, color: scheme.onPrimary, size: 40),
        ),
      ),
    );
  }
}

const _places = [
  ('Beach', Icons.beach_access, Colors.orange),
  ('Mountains', Icons.landscape, Colors.teal),
  ('City', Icons.location_city, Colors.indigo),
  ('Forest', Icons.forest, Colors.green),
];

final transitionTopic = Topic(
  id: 'transition',
  title: 'Page transition & Hero',
  group: Group.motion,
  icon: Icons.auto_awesome_motion_outlined,
  blurb:
      'The icon flies to the next screen with a Hero while the page arrives the way you pick.',
  hint: 'Tap a tile',
  docs: Uri.parse(
    'https://api.flutter.dev/flutter/widgets/PageRouteBuilder-class.html',
  ),
  ownApp: true,
  controls: [
    const Choice('kind', 'Page arrives with', [
      'fade',
      'slide up',
      'slide in',
      'scale',
    ]),
    const Range(
      'ms',
      'Duration',
      450,
      min: 150,
      max: 2000,
      step: 50,
      unit: 'ms',
    ),
    Choice('curve', 'Curve', curves.keys.take(5).toList(), start: 4),
  ],
  examples: const [
    Example('Fade', {}),
    Example('Bottom sheet', {'kind': 'slide up'}),
    Example('iOS style', {'kind': 'slide in', 'curve': 'fastOutSlowIn'}),
    Example('Slow zoom', {'kind': 'scale', 'ms': 1200.0}),
  ],
  preview: (v) => _TransitionDemo(v),
  code: (v) => Snippet.classes('''
class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorSchemeSeed: const Color(0xFF137A34),
        brightness: Brightness.light,
      ),
      home: const PlacesPage(),
    );
  }
}

const places = [
  ('Beach', Icons.beach_access, Colors.orange),
  ('Mountains', Icons.landscape, Colors.teal),
  ('City', Icons.location_city, Colors.indigo),
  ('Forest', Icons.forest, Colors.green),
];

Route<void> placeRoute(int index) {
  return PageRouteBuilder(
    transitionDuration: const Duration(milliseconds: ${v.d('ms')}),
    reverseTransitionDuration: const Duration(milliseconds: ${v.d('ms')}),
    pageBuilder: (context, _, _) => PlacePage(index),
    transitionsBuilder: (context, animation, _, child) {
      final curved = animation.drive(
        CurveTween(curve: Curves.${v.s('curve')}),
      );
      return ${indent(_transitionCode(v.s('kind')), 6)};
    },
  );
}

class PlacesPage extends StatelessWidget {
  const PlacesPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: GridView.count(
        crossAxisCount: 2,
        padding: const EdgeInsets.all(16),
        mainAxisSpacing: 12,
        crossAxisSpacing: 12,
        children: [
          for (final (i, (name, icon, color)) in places.indexed)
            Card.outlined(
              clipBehavior: Clip.antiAlias,
              child: InkWell(
                onTap: () => Navigator.of(context).push(placeRoute(i)),
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  spacing: 8,
                  children: [
                    Hero(tag: name, child: Icon(icon, size: 48, color: color)),
                    Text(name),
                  ],
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class PlacePage extends StatelessWidget {
  const PlacePage(this.index, {super.key});

  final int index;

  @override
  Widget build(BuildContext context) {
    final (name, icon, color) = places[index];
    return Scaffold(
      appBar: AppBar(title: Text(name)),
      body: Center(
        child: Hero(tag: name, child: Icon(icon, size: 160, color: color)),
      ),
    );
  }
}'''),
);

String _transitionCode(String kind) => switch (kind) {
  'fade' => 'FadeTransition(opacity: curved, child: child)',
  'slide up' =>
    'SlideTransition(\n'
        '  position: curved.drive(\n'
        '    Tween(begin: const Offset(0, 1), end: Offset.zero),\n'
        '  ),\n'
        '  child: child,\n'
        ')',
  'slide in' =>
    'SlideTransition(\n'
        '  position: curved.drive(\n'
        '    Tween(begin: const Offset(1, 0), end: Offset.zero),\n'
        '  ),\n'
        '  child: child,\n'
        ')',
  _ =>
    'FadeTransition(\n'
        '  opacity: curved,\n'
        '  child: ScaleTransition(\n'
        '    scale: curved.drive(Tween(begin: 0.8, end: 1)),\n'
        '    child: child,\n'
        '  ),\n'
        ')',
};

class _TransitionDemo extends StatefulWidget {
  const _TransitionDemo(this.v);

  final Values v;

  @override
  State<_TransitionDemo> createState() => _TransitionDemoState();
}

class _TransitionDemoState extends State<_TransitionDemo> {
  final _navigator = GlobalKey<NavigatorState>();
  final _heroes = MaterialApp.createMaterialHeroController();

  @override
  void dispose() {
    _heroes.dispose();
    super.dispose();
  }

  Route<void> _route(int index) {
    final v = widget.v;
    final time = Duration(milliseconds: v.i('ms'));
    return PageRouteBuilder(
      transitionDuration: time,
      reverseTransitionDuration: time,
      pageBuilder: (context, _, _) => _PlacePage(index),
      transitionsBuilder: (context, animation, _, child) {
        final curved = animation.drive(
          CurveTween(curve: curves[v.s('curve')]!),
        );
        return switch (v.s('kind')) {
          'fade' => FadeTransition(opacity: curved, child: child),
          'slide up' => SlideTransition(
            position: curved.drive(
              Tween(begin: const Offset(0, 1), end: Offset.zero),
            ),
            child: child,
          ),
          'slide in' => SlideTransition(
            position: curved.drive(
              Tween(begin: const Offset(1, 0), end: Offset.zero),
            ),
            child: child,
          ),
          _ => FadeTransition(
            opacity: curved,
            child: ScaleTransition(
              scale: curved.drive(Tween(begin: 0.8, end: 1)),
              child: child,
            ),
          ),
        };
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    // Its own navigator, so its pages open inside the preview.
    return HeroControllerScope(
      controller: _heroes,
      child: Navigator(
        key: _navigator,
        onGenerateRoute: (_) => MaterialPageRoute(
          builder: (context) => Scaffold(
            body: GridView.count(
              crossAxisCount: 2,
              padding: const EdgeInsets.all(16),
              mainAxisSpacing: 12,
              crossAxisSpacing: 12,
              children: [
                for (final (i, (name, icon, color)) in _places.indexed)
                  Card.outlined(
                    clipBehavior: Clip.antiAlias,
                    child: InkWell(
                      onTap: () => _navigator.currentState!.push(_route(i)),
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        spacing: 8,
                        children: [
                          Hero(
                            tag: name,
                            child: Icon(icon, size: 48, color: color),
                          ),
                          Text(name),
                        ],
                      ),
                    ),
                  ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _PlacePage extends StatelessWidget {
  const _PlacePage(this.index);

  final int index;

  @override
  Widget build(BuildContext context) {
    final (name, icon, color) = _places[index];
    return Scaffold(
      appBar: AppBar(title: Text(name)),
      body: Center(
        child: Hero(
          tag: name,
          child: Icon(icon, size: 160, color: color),
        ),
      ),
    );
  }
}
