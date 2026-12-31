import 'package:flutter/material.dart';

import 'theme.dart';

final _tokens = RegExp(
  r'''(?<comment>//[^\n]*)'''
  r"""|(?<string>r?'[^'\n]*')"""
  r'''|(?<number>\b(?:0x[0-9A-Fa-f]+|\d+(?:\.\d+)?)\b)'''
  r'''|(?<keyword>\b(?:abstract|bool|class|const|double|enum|extends|false|final|for|if|import|in|int|late|null|override|return|static|super|this|true|var|void|with)\b)'''
  r'''|(?<type>\b[A-Z]\w*)''',
);

/// One line of Dart, coloured.
List<TextSpan> highlight(String line, SiteColors colors) {
  final spans = <TextSpan>[];
  var end = 0;
  for (final m in _tokens.allMatches(line)) {
    if (m.start > end) spans.add(TextSpan(text: line.substring(end, m.start)));
    final color = m.namedGroup('comment') != null
        ? colors.muted
        : m.namedGroup('keyword') != null
        ? colors.accent
        : m.namedGroup('type') != null
        ? colors.className
        : colors.string;
    spans.add(
      TextSpan(
        text: m[0],
        style: TextStyle(color: color),
      ),
    );
    end = m.end;
  }
  if (end < line.length) spans.add(TextSpan(text: line.substring(end)));
  return spans;
}

/// The lines of [now] that weren't in [before] at the same place, counting from
/// whichever end still matches.
Set<int> changedLines(List<String> before, List<String> now) {
  if (before.length == now.length) {
    return {
      for (var i = 0; i < now.length; i++)
        if (before[i] != now[i]) i,
    };
  }
  final shorter = before.length < now.length ? before.length : now.length;
  var top = 0;
  while (top < shorter && before[top] == now[top]) {
    top++;
  }
  var bottom = 0;
  while (bottom < shorter - top &&
      before[before.length - 1 - bottom] == now[now.length - 1 - bottom]) {
    bottom++;
  }
  return {for (var i = top; i < now.length - bottom; i++) i};
}

/// The generated Dart. Lines that just changed light up for a moment.
class CodeView extends StatefulWidget {
  const CodeView(this.code, {super.key});

  final String code;

  @override
  State<CodeView> createState() => _CodeViewState();
}

class _CodeViewState extends State<CodeView>
    with SingleTickerProviderStateMixin {
  late final _glow = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 1400),
    value: 1,
  );
  var _changed = <int>{};

  @override
  void didUpdateWidget(CodeView old) {
    super.didUpdateWidget(old);
    if (old.code == widget.code) return;
    final now = widget.code.split('\n');
    _changed = changedLines(old.code.split('\n'), now);
    // Mostly different code is another topic, not a change to point at.
    if (_changed.length > now.length / 2) _changed = {};
    _glow.forward(from: 0);
  }

  @override
  void dispose() {
    _glow.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final colors = SiteColors.of(context);
    final lines = widget.code.split('\n');
    return SelectionArea(
      child: LayoutBuilder(
        builder: (context, box) => SingleChildScrollView(
          padding: const EdgeInsets.symmetric(vertical: 12),
          child: SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: ConstrainedBox(
              constraints: BoxConstraints(minWidth: box.maxWidth),
              child: IntrinsicWidth(
                child: AnimatedBuilder(
                  animation: _glow,
                  builder: (context, _) => Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      for (final (i, line) in lines.indexed)
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 16),
                          color: _changed.contains(i)
                              ? colors.accent.withValues(
                                  alpha: 0.28 * (1 - _glow.value),
                                )
                              : null,
                          child: Text.rich(
                            // The line break keeps copied text in lines.
                            TextSpan(children: highlight(line, colors)),
                            style: mono.copyWith(color: colors.text),
                            softWrap: false,
                          ),
                        ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
