import 'dart:math';

import 'package:flutter/material.dart';

import '../model.dart';

final roseTopic = Topic(
  id: 'rose',
  title: 'Spirograph',
  group: Group.drawing,
  icon: Icons.filter_vintage_outlined,
  blurb:
      'A CustomPainter, a sine and a loop. Small changes make very different flowers.',
  docs: Uri.parse(
    'https://api.flutter.dev/flutter/rendering/CustomPainter-class.html',
  ),
  controls: const [
    Range('n', 'Petals', 7, min: 1, max: 19),
    Range('d', 'Divisor', 4, min: 1, max: 12),
    Range('stroke', 'strokeWidth', 2, min: 0.5, max: 10, step: 0.5),
    Range('hole', 'Centre', 0, min: 0, max: 0.8, step: 0.1),
    Swatch('from', 'From', initial: '6750A4'),
    Swatch('to', 'To', initial: 'E8710A'),
    Toggle('spin', 'Spin', initial: true),
  ],
  examples: const [
    Example('Seven over four', {}),
    Example('Daisy', {
      'n': 6.0,
      'd': 1.0,
      'stroke': 6.0,
      'from': 'F2B705',
      'to': 'C2185B',
    }),
    Example('Lace', {
      'n': 19.0,
      'd': 11.0,
      'stroke': 0.5,
      'from': '137A34',
      'to': '0B57D0',
    }),
    Example('Gear', {
      'n': 12.0,
      'd': 1.0,
      'hole': 0.6,
      'stroke': 4.0,
      'from': '00838F',
      'to': '0B57D0',
    }),
    Example('Knot', {'n': 5.0, 'd': 3.0, 'hole': 0.3, 'stroke': 8.0}),
  ],
  preview: (v) => _RoseDemo(v),
  code: (v) => Snippet.classes(
    '''
class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example>
    with SingleTickerProviderStateMixin {
  late final controller = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 24),
  )${v.b('spin') ? '..repeat()' : ''};

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return RotationTransition(
      turns: controller,
      child: CustomPaint(size: const Size.square(300), painter: RosePainter()),
    );
  }
}

class RosePainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    const n = ${v.d('n')}, d = ${v.d('d')}, hole = ${v.d('hole')};
    final center = size.center(Offset.zero);
    final radius = size.shortestSide / 2 - ${v.d('stroke')};

    final path = Path();
    for (var degree = 0; degree <= 360 * d * 2; degree++) {
      final angle = degree * pi / 180;
      final r = radius * (hole + (1 - hole) * sin(n / d * angle).abs());
      final point = center + Offset.fromDirection(angle, r);
      degree == 0
          ? path.moveTo(point.dx, point.dy)
          : path.lineTo(point.dx, point.dy);
    }

    canvas.drawPath(
      path,
      Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = ${v.d('stroke')}
        ..strokeJoin = StrokeJoin.round
        ..shader = const SweepGradient(
          colors: [
            Color(0xFF${v.s('from')}),
            Color(0xFF${v.s('to')}),
            Color(0xFF${v.s('from')}),
          ],
        ).createShader(Offset.zero & size),
    );
  }

  @override
  bool shouldRepaint(RosePainter oldDelegate) => false;
}''',
    imports: const ['dart:math'],
  ),
);

class _RoseDemo extends StatefulWidget {
  const _RoseDemo(this.v);

  final Values v;

  @override
  State<_RoseDemo> createState() => _RoseDemoState();
}

class _RoseDemoState extends State<_RoseDemo>
    with SingleTickerProviderStateMixin {
  late final _controller = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 24),
  );

  @override
  void initState() {
    super.initState();
    if (widget.v.b('spin')) _controller.repeat();
  }

  @override
  void didUpdateWidget(_RoseDemo old) {
    super.didUpdateWidget(old);
    if (old.v.b('spin') == widget.v.b('spin')) return;
    widget.v.b('spin') ? _controller.repeat() : _controller.reset();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return RotationTransition(
      turns: _controller,
      child: CustomPaint(
        size: const Size.square(300),
        painter: _RosePainter(widget.v),
      ),
    );
  }
}

class _RosePainter extends CustomPainter {
  _RosePainter(this.v);

  final Values v;

  @override
  void paint(Canvas canvas, Size size) {
    final n = v.i('n'), d = v.i('d'), hole = v.n('hole');
    final center = size.center(Offset.zero);
    final radius = size.shortestSide / 2 - v.n('stroke');

    final path = Path();
    for (var degree = 0; degree <= 360 * d * 2; degree++) {
      final angle = degree * pi / 180;
      final r = radius * (hole + (1 - hole) * sin(n / d * angle).abs());
      final point = center + Offset.fromDirection(angle, r);
      degree == 0
          ? path.moveTo(point.dx, point.dy)
          : path.lineTo(point.dx, point.dy);
    }

    canvas.drawPath(
      path,
      Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = v.n('stroke')
        ..strokeJoin = StrokeJoin.round
        ..shader = SweepGradient(
          colors: [v.color('from'), v.color('to'), v.color('from')],
        ).createShader(Offset.zero & size),
    );
  }

  @override
  bool shouldRepaint(_RosePainter old) => old.v != v;
}

final gradientTopic = Topic(
  id: 'gradient',
  title: 'Gradient & blend',
  group: Group.drawing,
  icon: Icons.gradient,
  blurb:
      'A ShaderMask paints any widget with a gradient, here a big line of text.',
  docs: Uri.parse(
    'https://api.flutter.dev/flutter/widgets/ShaderMask-class.html',
  ),
  controls: const [
    Choice('kind', 'Gradient', [
      'LinearGradient',
      'RadialGradient',
      'SweepGradient',
    ]),
    Swatch('from', 'From', initial: '0B57D0'),
    Swatch('to', 'To', initial: 'C2185B'),
    Range('stop', 'Where it turns', 0.5, min: 0.1, max: 0.9, step: 0.1),
    Choice('text', 'Text', ['Flutter', 'Hello', 'Play', '60 fps']),
    Range('size', 'fontSize', 72, min: 32, max: 80, step: 4),
  ],
  examples: const [
    Example('Headline', {}),
    Example('Sunset', {'from': 'F2B705', 'to': 'B3261E', 'text': 'Hello'}),
    Example('Spotlight', {
      'kind': 'RadialGradient',
      'from': 'F2B705',
      'to': '6750A4',
      'text': 'Play',
    }),
    Example('Colour wheel', {
      'kind': 'SweepGradient',
      'from': '00838F',
      'to': 'E8710A',
      'text': '60 fps',
    }),
  ],
  preview: (v) {
    final colors = [v.color('from'), v.color('to')];
    final stops = [0.0, v.n('stop')];
    return ShaderMask(
      blendMode: BlendMode.srcIn,
      shaderCallback: switch (v.s('kind')) {
        'LinearGradient' => LinearGradient(
          colors: colors,
          stops: stops,
        ).createShader,
        'RadialGradient' => RadialGradient(
          colors: colors,
          stops: stops,
        ).createShader,
        _ => SweepGradient(colors: colors, stops: stops).createShader,
      },
      child: Text(
        v.s('text'),
        style: TextStyle(fontSize: v.n('size'), fontWeight: FontWeight.w900),
      ),
    );
  },
  code: (v) => Snippet.widget(
    lines([
      'ShaderMask(',
      '  blendMode: BlendMode.srcIn,',
      '  shaderCallback: const ${v.s('kind')}(',
      '    colors: [Color(0xFF${v.s('from')}), Color(0xFF${v.s('to')})],',
      '    stops: [0, ${v.d('stop')}],',
      '  ).createShader,',
      '  child: const Text(',
      "    '${v.s('text')}',",
      '    style: TextStyle(fontSize: ${v.d('size')}, fontWeight: FontWeight.w900),',
      '  ),',
      ')',
    ]),
  ),
);
