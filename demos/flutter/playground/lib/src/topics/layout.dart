import 'package:flutter/material.dart';

import '../model.dart';

const mainAxis = {
  'start': MainAxisAlignment.start,
  'center': MainAxisAlignment.center,
  'end': MainAxisAlignment.end,
  'spaceBetween': MainAxisAlignment.spaceBetween,
  'spaceAround': MainAxisAlignment.spaceAround,
  'spaceEvenly': MainAxisAlignment.spaceEvenly,
};

const crossAxis = {
  'start': CrossAxisAlignment.start,
  'center': CrossAxisAlignment.center,
  'end': CrossAxisAlignment.end,
  'stretch': CrossAxisAlignment.stretch,
};

const wrapAlignment = {
  'start': WrapAlignment.start,
  'center': WrapAlignment.center,
  'end': WrapAlignment.end,
  'spaceBetween': WrapAlignment.spaceBetween,
  'spaceEvenly': WrapAlignment.spaceEvenly,
};

const corners = {
  'topLeft': Alignment.topLeft,
  'topRight': Alignment.topRight,
  'center': Alignment.center,
  'bottomLeft': Alignment.bottomLeft,
  'bottomRight': Alignment.bottomRight,
};

const _boxSizes = [36.0, 48.0, 32.0, 44.0, 36.0];

class Box extends StatelessWidget {
  const Box(this.size, {super.key});

  final double size;

  @override
  Widget build(BuildContext context) {
    return SizedBox.square(
      dimension: size,
      child: DecoratedBox(
        decoration: BoxDecoration(
          color: Theme.of(context).colorScheme.primary,
          borderRadius: BorderRadius.circular(8),
        ),
      ),
    );
  }
}

const _boxClass = '''
/// A square, unless its parent stretches it.
class Box extends StatelessWidget {
  const Box(this.size, {super.key});

  final double size;

  @override
  Widget build(BuildContext context) {
    return SizedBox.square(
      dimension: size,
      child: DecoratedBox(
        decoration: BoxDecoration(
          color: Theme.of(context).colorScheme.primary,
          borderRadius: BorderRadius.circular(8),
        ),
      ),
    );
  }
}''';

final flexTopic = Topic(
  id: 'flex',
  title: 'Row & Column',
  group: Group.layout,
  icon: Icons.view_week_outlined,
  blurb:
      'Place children along a line. The main axis runs along it, the cross axis across it.',
  docs: Uri.parse('https://api.flutter.dev/flutter/widgets/Flex-class.html'),
  controls: const [
    Choice('axis', 'Widget', ['Row', 'Column']),
    Choice('main', 'mainAxisAlignment', [
      'start',
      'center',
      'end',
      'spaceBetween',
      'spaceAround',
      'spaceEvenly',
    ], start: 1),
    Choice('cross', 'crossAxisAlignment', [
      'start',
      'center',
      'end',
      'stretch',
    ], start: 1),
    Range('gap', 'spacing', 12, min: 0, max: 24, step: 2),
    Range('count', 'Children', 4, min: 2, max: 5),
    Toggle('expand', 'Expand the first child'),
  ],
  examples: const [
    Example('Centred row', {}),
    Example('Toolbar', {'main': 'spaceBetween', 'count': 3.0, 'gap': 0.0}),
    Example('Bottom actions', {'main': 'end', 'cross': 'end', 'count': 2.0}),
    Example('Form', {
      'axis': 'Column',
      'main': 'start',
      'cross': 'stretch',
      'gap': 16.0,
    }),
    Example('Fill the space', {'expand': true, 'gap': 8.0, 'count': 3.0}),
    Example('Even columns', {
      'axis': 'Column',
      'main': 'spaceEvenly',
      'count': 5.0,
      'gap': 0.0,
    }),
  ],
  preview: (v) {
    final sizes = _boxSizes.take(v.i('count'));
    return Container(
      height: 340,
      margin: const EdgeInsets.all(16),
      padding: const EdgeInsets.all(8),
      decoration: BoxDecoration(border: Border.all(color: Colors.grey)),
      child: Flex(
        direction: v.s('axis') == 'Row' ? Axis.horizontal : Axis.vertical,
        mainAxisAlignment: mainAxis[v.s('main')]!,
        crossAxisAlignment: crossAxis[v.s('cross')]!,
        spacing: v.n('gap'),
        children: [
          for (final (i, size) in sizes.indexed)
            i == 0 && v.b('expand') ? Expanded(child: Box(size)) : Box(size),
        ],
      ),
    );
  },
  code: (v) {
    final sizes = _boxSizes.take(v.i('count'));
    return Snippet.widget(
      lines([
        'Container(',
        '  height: 340,',
        '  margin: const EdgeInsets.all(16),',
        '  padding: const EdgeInsets.all(8),',
        '  decoration: BoxDecoration(border: Border.all(color: Colors.grey)),',
        '  child: ${v.s('axis')}(',
        '    mainAxisAlignment: MainAxisAlignment.${v.s('main')},',
        '    crossAxisAlignment: CrossAxisAlignment.${v.s('cross')},',
        '    spacing: ${v.d('gap')},',
        '    children: const [',
        for (final (i, size) in sizes.indexed)
          i == 0 && v.b('expand')
              ? '      Expanded(child: Box(${number(size)})),'
              : '      Box(${number(size)}),',
        '    ],',
        '  ),',
        ')',
      ]),
      helpers: _boxClass,
    );
  },
);

const _tags = [
  'Flutter',
  'Dart',
  'Riverpod',
  'BLoC',
  'Kotlin',
  'Compose',
  'Animations',
  'Offline',
  'BLE',
  'Testing',
  'CI',
  'Maps',
];

final wrapTopic = Topic(
  id: 'wrap',
  title: 'Wrap',
  group: Group.layout,
  icon: Icons.wrap_text,
  blurb:
      'A row that starts a new line when it runs out of room. Drag the edge of the preview to see it reflow.',
  docs: Uri.parse('https://api.flutter.dev/flutter/widgets/Wrap-class.html'),
  controls: const [
    Range('spacing', 'spacing', 8, min: 0, max: 24, step: 2),
    Range('run', 'runSpacing', 8, min: 0, max: 24, step: 2),
    Choice('align', 'alignment', [
      'start',
      'center',
      'end',
      'spaceBetween',
      'spaceEvenly',
    ]),
    Range('count', 'Chips', 9, min: 3, max: 12),
  ],
  examples: const [
    Example('Tags', {}),
    Example('Centred', {'align': 'center', 'count': 12.0}),
    Example('Tight', {'spacing': 4.0, 'run': 0.0, 'count': 12.0}),
    Example('Justified', {'align': 'spaceBetween', 'run': 14.0}),
  ],
  preview: (v) => Padding(
    padding: const EdgeInsets.all(20),
    child: Wrap(
      spacing: v.n('spacing'),
      runSpacing: v.n('run'),
      alignment: wrapAlignment[v.s('align')]!,
      children: [
        for (final tag in _tags.take(v.i('count'))) Chip(label: Text(tag)),
      ],
    ),
  ),
  code: (v) => Snippet.widget(
    lines([
      'Padding(',
      '  padding: const EdgeInsets.all(20),',
      '  child: Wrap(',
      '    spacing: ${v.d('spacing')},',
      '    runSpacing: ${v.d('run')},',
      '    alignment: WrapAlignment.${v.s('align')},',
      '    children: const [',
      for (final tag in _tags.take(v.i('count')))
        "      Chip(label: Text('$tag')),",
      '    ],',
      '  ),',
      ')',
    ]),
  ),
);

final stackTopic = Topic(
  id: 'stack',
  title: 'Stack',
  group: Group.layout,
  icon: Icons.layers_outlined,
  blurb: 'Put widgets on top of each other: badges, captions, overlays.',
  docs: Uri.parse('https://api.flutter.dev/flutter/widgets/Stack-class.html'),
  controls: const [
    Range('size', 'Avatar size', 128, min: 64, max: 220, step: 4),
    Range('radius', 'Avatar radius', 64, min: 0, max: 110, step: 2),
    Choice('align', 'Badge alignment', [
      'topLeft',
      'topRight',
      'center',
      'bottomLeft',
      'bottomRight',
    ], start: 1),
    Range('badge', 'Badge size', 36, min: 12, max: 64, step: 2),
    Range('shift', 'Badge offset', 0, min: -20, max: 20, step: 2),
    Choice('text', 'Badge text', ['none', '3', '99+', 'New']),
  ],
  examples: const [
    Example('Unread count', {'text': '3'}),
    Example('Online dot', {
      'align': 'bottomRight',
      'badge': 28.0,
      'shift': -4.0,
    }),
    Example('Corner ribbon', {
      'size': 180.0,
      'radius': 20.0,
      'align': 'topLeft',
      'text': 'New',
      'badge': 52.0,
      'shift': 12.0,
    }),
    Example('Play button', {
      'size': 200.0,
      'radius': 16.0,
      'align': 'center',
      'badge': 64.0,
    }),
  ],
  preview: (v) => Builder(
    builder: (context) {
      final scheme = Theme.of(context).colorScheme;
      return Stack(
        clipBehavior: Clip.none,
        alignment: corners[v.s('align')]!,
        children: [
          Container(
            width: v.n('size'),
            height: v.n('size'),
            decoration: BoxDecoration(
              color: scheme.primaryContainer,
              borderRadius: BorderRadius.circular(v.n('radius')),
            ),
            child: Icon(
              Icons.person,
              size: v.n('size') / 2,
              color: scheme.onPrimaryContainer,
            ),
          ),
          Transform.translate(
            offset: Offset(v.n('shift'), v.n('shift')),
            child: Container(
              width: v.n('badge'),
              height: v.n('badge'),
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: scheme.error,
                shape: BoxShape.circle,
                border: Border.all(color: scheme.surface, width: 3),
              ),
              child: v.s('text') == 'none'
                  ? null
                  : FittedBox(
                      child: Text(
                        v.s('text'),
                        style: TextStyle(color: scheme.onError),
                      ),
                    ),
            ),
          ),
        ],
      );
    },
  ),
  code: (v) => Snippet.classes(
    lines([
      'class Example extends StatelessWidget {',
      '  const Example({super.key});',
      '',
      '  @override',
      '  Widget build(BuildContext context) {',
      '    final scheme = Theme.of(context).colorScheme;',
      '    return Stack(',
      '      clipBehavior: Clip.none,',
      '      alignment: Alignment.${v.s('align')},',
      '      children: [',
      '        Container(',
      '          width: ${v.d('size')},',
      '          height: ${v.d('size')},',
      '          decoration: BoxDecoration(',
      '            color: scheme.primaryContainer,',
      '            borderRadius: BorderRadius.circular(${v.d('radius')}),',
      '          ),',
      '          child: Icon(',
      '            Icons.person,',
      '            size: ${number(v.n('size') / 2)},',
      '            color: scheme.onPrimaryContainer,',
      '          ),',
      '        ),',
      '        Transform.translate(',
      '          offset: const Offset(${v.d('shift')}, ${v.d('shift')}),',
      '          child: Container(',
      '            width: ${v.d('badge')},',
      '            height: ${v.d('badge')},',
      '            alignment: Alignment.center,',
      '            decoration: BoxDecoration(',
      '              color: scheme.error,',
      '              shape: BoxShape.circle,',
      '              border: Border.all(color: scheme.surface, width: 3),',
      '            ),',
      if (v.s('text') != 'none') ...[
        '            child: FittedBox(',
        '              child: Text(',
        "                '${v.s('text')}',",
        '                style: TextStyle(color: scheme.onError),',
        '              ),',
        '            ),',
      ],
      '          ),',
      '        ),',
      '      ],',
      '    );',
      '  }',
      '}',
    ]),
  ),
);

final gridTopic = Topic(
  id: 'grid',
  title: 'Responsive grid',
  group: Group.layout,
  icon: Icons.grid_view_outlined,
  blurb:
      'Say how wide a tile may get and the grid works out the columns. Drag the edge of the preview to add or remove one.',
  docs: Uri.parse(
    'https://api.flutter.dev/flutter/rendering/SliverGridDelegateWithMaxCrossAxisExtent-class.html',
  ),
  controls: const [
    Range('extent', 'maxCrossAxisExtent', 140, min: 60, max: 320, step: 10),
    Range('gap', 'Spacing', 12, min: 0, max: 32, step: 2),
    Range('ratio', 'childAspectRatio', 1, min: 0.5, max: 2.5, step: 0.1),
    Range('radius', 'Corner radius', 12, min: 0, max: 40, step: 2),
  ],
  examples: const [
    Example('Photo grid', {'extent': 120.0, 'gap': 2.0, 'radius': 0.0}),
    Example('Products', {'extent': 180.0, 'ratio': 0.7, 'gap': 16.0}),
    Example('Wide cards', {'extent': 320.0, 'ratio': 2.2}),
    Example('App icons', {'extent': 80.0, 'gap': 18.0, 'radius': 18.0}),
  ],
  preview: (v) => Builder(
    builder: (context) => GridView.builder(
      padding: const EdgeInsets.all(16),
      gridDelegate: SliverGridDelegateWithMaxCrossAxisExtent(
        maxCrossAxisExtent: v.n('extent'),
        mainAxisSpacing: v.n('gap'),
        crossAxisSpacing: v.n('gap'),
        childAspectRatio: v.n('ratio'),
      ),
      itemCount: 24,
      itemBuilder: (context, index) => DecoratedBox(
        decoration: BoxDecoration(
          color: Colors.primaries[index % 18],
          borderRadius: BorderRadius.circular(v.n('radius')),
        ),
      ),
    ),
  ),
  code: (v) => Snippet.widget(
    lines([
      'GridView.builder(',
      '  padding: const EdgeInsets.all(16),',
      '  gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(',
      '    maxCrossAxisExtent: ${v.d('extent')},',
      '    mainAxisSpacing: ${v.d('gap')},',
      '    crossAxisSpacing: ${v.d('gap')},',
      '    childAspectRatio: ${v.d('ratio')},',
      '  ),',
      '  itemCount: 24,',
      '  itemBuilder: (context, index) => DecoratedBox(',
      '    decoration: BoxDecoration(',
      '      color: Colors.primaries[index % 18],',
      '      borderRadius: BorderRadius.circular(${v.d('radius')}),',
      '    ),',
      '  ),',
      ')',
    ]),
  ),
);

final sliverTopic = Topic(
  id: 'appbar',
  title: 'Collapsing app bar',
  group: Group.layout,
  icon: Icons.unfold_less,
  blurb: 'A header that shrinks as the list scrolls.',
  hint: 'Scroll the list',
  docs: Uri.parse(
    'https://api.flutter.dev/flutter/material/SliverAppBar-class.html',
  ),
  controls: const [
    Range('height', 'expandedHeight', 200, min: 80, max: 320, step: 10),
    Toggle('pinned', 'pinned', initial: true),
    Toggle('floating', 'floating'),
    Toggle('centre', 'centerTitle'),
  ],
  examples: const [
    Example('Stays on top', {}),
    Example('Scrolls away', {'pinned': false}),
    Example('Comes back early', {'pinned': false, 'floating': true}),
    Example('Tall and centred', {'height': 300.0, 'centre': true}),
  ],
  preview: (v) => Builder(
    builder: (context) => CustomScrollView(
      slivers: [
        SliverAppBar(
          expandedHeight: v.n('height'),
          pinned: v.b('pinned'),
          floating: v.b('floating'),
          backgroundColor: Theme.of(context).colorScheme.primaryContainer,
          flexibleSpace: FlexibleSpaceBar(
            title: const Text('Trips'),
            centerTitle: v.b('centre'),
          ),
        ),
        SliverList.builder(
          itemCount: 30,
          itemBuilder: (context, index) => ListTile(
            leading: const Icon(Icons.place_outlined),
            title: Text('Stop ${index + 1}'),
          ),
        ),
      ],
    ),
  ),
  code: (v) => Snippet.widget(
    lines([
      'CustomScrollView(',
      '  slivers: [',
      '    SliverAppBar(',
      '      expandedHeight: ${v.d('height')},',
      '      pinned: ${v.b('pinned')},',
      '      floating: ${v.b('floating')},',
      '      backgroundColor: Theme.of(context).colorScheme.primaryContainer,',
      '      flexibleSpace: const FlexibleSpaceBar(',
      "        title: Text('Trips'),",
      '        centerTitle: ${v.b('centre')},',
      '      ),',
      '    ),',
      '    SliverList.builder(',
      '      itemCount: 30,',
      '      itemBuilder: (context, index) => ListTile(',
      '        leading: const Icon(Icons.place_outlined),',
      r"        title: Text('Stop ${index + 1}'),",
      '      ),',
      '    ),',
      '  ],',
      ')',
    ]),
  ),
);
