import 'dart:math';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'activity.dart';
import 'shop.dart';

/// Where each provider sits: its level from the top (sources first, then what
/// derives from them) and its slot across that level, from 0 to 1.
const _layout = <String, (int, double)>{
  'cart': (0, 0),
  'discount': (0, 0.5),
  'currency': (0, 1),
  'itemCount': (1, 0),
  'subtotal': (1, 0.5),
  'total': (2, 0.5),
  'totalLabel': (3, 1),
};

/// The graph runs from top to bottom, for a phone.
const graphHeight = 300.0;
const _nodeHeight = 48.0;
const _nodeGap = 8.0;

/// The providers as a live graph: a node flashes each time its provider recomputes.
class ProviderGraph extends ConsumerWidget {
  const ProviderGraph({super.key, required this.activity});

  final Activity activity;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final values = <String, String>{
      'cart': '${ref.watch(cartProvider).length} lines',
      'discount': '${ref.watch(discountProvider)}%',
      'currency': ref.watch(currencyProvider).name.toUpperCase(),
      'itemCount': '${ref.watch(itemCountProvider)}',
      'subtotal': '€${ref.watch(subtotalProvider).toStringAsFixed(2)}',
      'total': '€${ref.watch(totalProvider).toStringAsFixed(2)}',
      'totalLabel': ref.watch(totalLabelProvider),
    };
    return LayoutBuilder(
      builder: (context, box) {
        // Three to a row, so they never overlap however narrow it gets.
        final node = Size(
          min(120, (box.maxWidth - 2 * _nodeGap) / 3),
          _nodeHeight,
        );
        Offset at(String name) {
          final (level, slot) = _layout[name]!;
          return Offset(
            slot * (box.maxWidth - node.width),
            level / 3 * (graphHeight - node.height),
          );
        }

        return ListenableBuilder(
          listenable: activity,
          builder: (context, _) => Stack(
            children: [
              Positioned.fill(
                child: CustomPaint(
                  painter: _EdgePainter(
                    {for (final name in _layout.keys) name: at(name)},
                    node: node,
                    color: Theme.of(context).colorScheme.outline,
                  ),
                ),
              ),
              for (final name in _layout.keys)
                Positioned(
                  left: at(name).dx,
                  top: at(name).dy,
                  child: _Node(
                    // A new key on each update restarts the flash.
                    key: ValueKey('$name-${activity.lastUpdate[name]}'),
                    size: node,
                    name: name,
                    value: values[name]!,
                    updates: activity.updates[name] ?? 0,
                    flash: activity.lastUpdate[name] != null,
                    source: providerGraph[name]!.isEmpty,
                  ),
                ),
            ],
          ),
        );
      },
    );
  }
}

class _Node extends StatelessWidget {
  const _Node({
    super.key,
    required this.size,
    required this.name,
    required this.value,
    required this.updates,
    required this.flash,
    required this.source,
  });

  final Size size;
  final String name;
  final String value;
  final int updates;
  final bool flash;
  final bool source;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    final accent = source ? scheme.tertiary : scheme.primary;
    return TweenAnimationBuilder<double>(
      tween: Tween(begin: flash ? 1 : 0, end: 0),
      duration: const Duration(milliseconds: 900),
      curve: Curves.easeOut,
      builder: (context, glow, child) => Container(
        width: size.width,
        height: size.height,
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
        decoration: BoxDecoration(
          color: Color.lerp(
            scheme.surface,
            accent.withValues(alpha: 0.35),
            glow,
          ),
          borderRadius: BorderRadius.circular(10),
          border: Border.all(
            color: Color.lerp(
              scheme.outlineVariant,
              accent,
              0.35 + glow * 0.65,
            )!,
          ),
        ),
        child: child,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Row(
            children: [
              Expanded(
                child: Text(
                  name,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(fontSize: 11, color: accent),
                ),
              ),
              Text(
                '×$updates',
                style: TextStyle(fontSize: 10, color: scheme.onSurfaceVariant),
              ),
            ],
          ),
          Text(
            value,
            overflow: TextOverflow.ellipsis,
            style: const TextStyle(
              fontFamily: 'JetBrainsMono',
              package: 'demo_kit',
              fontSize: 12,
            ),
          ),
        ],
      ),
    );
  }
}

class _EdgePainter extends CustomPainter {
  _EdgePainter(this.positions, {required this.node, required this.color});

  final Map<String, Offset> positions;
  final Size node;
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..strokeWidth = 1.5
      ..style = PaintingStyle.stroke;
    for (final MapEntry(key: to, value: froms) in providerGraph.entries) {
      for (final from in froms) {
        // Out of the bottom of the source, into the top of the target.
        final a = positions[from]! + Offset(node.width / 2, node.height);
        final b = positions[to]! + Offset(node.width / 2, 0);
        final mid = (a.dy + b.dy) / 2;
        canvas
          ..drawPath(
            Path()
              ..moveTo(a.dx, a.dy)
              ..cubicTo(a.dx, mid, b.dx, mid, b.dx, b.dy),
            paint,
          )
          ..drawPath(
            Path()
              ..moveTo(b.dx - 4, b.dy - 7)
              ..lineTo(b.dx, b.dy)
              ..lineTo(b.dx + 4, b.dy - 7),
            paint,
          );
      }
    }
  }

  @override
  bool shouldRepaint(_EdgePainter old) =>
      old.positions != positions || old.node != node || old.color != color;
}
