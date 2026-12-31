import 'dart:math';

import 'package:flutter/material.dart';

import 'model.dart';
import 'theme.dart';

/// A topic's preview set up the way its generated program is, so they look the same.
class Preview extends StatelessWidget {
  const Preview({
    super.key,
    required this.topic,
    required this.values,
    required this.dark,
  });

  final Topic topic;
  final Values values;
  final bool dark;

  @override
  Widget build(BuildContext context) {
    final child = topic.preview(values);
    return Theme(
      data: previewTheme(dark: dark),
      child: topic.ownApp ? child : Scaffold(body: Center(child: child)),
    );
  }
}

/// The preview in a frame whose width can be dragged, to see layouts adapt.
class Stage extends StatefulWidget {
  const Stage({
    super.key,
    required this.topic,
    required this.values,
    required this.dark,
    required this.run,
  });

  final Topic topic;
  final Values values;
  final bool dark;

  /// Changes to start the preview from the beginning.
  final int run;

  static const minWidth = 280.0;
  static const phoneWidth = 360.0;

  /// Every preview fits in this height. With less room, the preview is drawn smaller.
  static const minHeight = 440.0;

  @override
  State<Stage> createState() => _StageState();
}

class _StageState extends State<Stage> {
  static const _handle = 22.0;

  var _width = Stage.phoneWidth;

  @override
  Widget build(BuildContext context) {
    final colors = SiteColors.of(context);
    return ColoredBox(
      color: colors.panel,
      child: Padding(
        padding: const EdgeInsets.fromLTRB(_handle, 12, 0, 12),
        child: LayoutBuilder(
          builder: (context, box) {
            final most = (box.maxWidth - _handle).clamp(0.0, 1200.0);
            final least = most < Stage.minWidth ? most : Stage.minWidth;
            final width = _width.clamp(least, most);
            void resize(double by) =>
                setState(() => _width = (width + by).clamp(least, most));
            final height = box.maxHeight.clamp(0.0, 680.0);
            final scale = min(1.0, height / Stage.minHeight);
            final screen = Size(width, height) / max(scale, 0.01);
            return Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Container(
                  width: width,
                  height: height,
                  clipBehavior: Clip.antiAlias,
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(16),
                  ),
                  foregroundDecoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: colors.line),
                  ),
                  child: FittedBox(
                    child: SizedBox.fromSize(
                      size: screen,
                      child: MediaQuery(
                        // The preview is its own small screen.
                        data: MediaQuery.of(context).copyWith(
                          size: screen,
                          padding: EdgeInsets.zero,
                          viewInsets: EdgeInsets.zero,
                        ),
                        child: Preview(
                          key: ValueKey((widget.topic.id, widget.run)),
                          topic: widget.topic,
                          values: widget.values,
                          dark: widget.dark,
                        ),
                      ),
                    ),
                  ),
                ),
                Semantics(
                  label: 'Preview width',
                  value: '${width.round()} pixels',
                  increasedValue: '${(width + 20).round()} pixels',
                  decreasedValue: '${(width - 20).round()} pixels',
                  onIncrease: () => resize(20),
                  onDecrease: () => resize(-20),
                  child: MouseRegion(
                    cursor: SystemMouseCursors.resizeColumn,
                    child: GestureDetector(
                      key: const Key('resize'),
                      behavior: HitTestBehavior.opaque,
                      // The frame is centred, so its edge moves at half the speed of its width.
                      onHorizontalDragUpdate: (d) => resize(d.delta.dx * 2),
                      onDoubleTap: () =>
                          setState(() => _width = Stage.phoneWidth),
                      child: SizedBox(
                        width: _handle,
                        height: height,
                        child: Center(
                          child: Container(
                            width: 4,
                            height: 40,
                            decoration: BoxDecoration(
                              color: colors.muted,
                              borderRadius: BorderRadius.circular(2),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ],
            );
          },
        ),
      ),
    );
  }
}
