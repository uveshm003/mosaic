import 'dart:async';
import 'dart:math';

import 'package:flutter/material.dart';
import 'package:flutter/scheduler.dart' show timeDilation;
import 'package:flutter/services.dart';

import 'code_view.dart';
import 'host.dart';
import 'model.dart';
import 'options.dart';
import 'overview.dart';
import 'stage.dart';
import 'theme.dart';
import 'topics/all.dart';

class PlaygroundApp extends StatefulWidget {
  const PlaygroundApp({super.key});

  @override
  State<PlaygroundApp> createState() => _PlaygroundAppState();
}

class _PlaygroundAppState extends State<PlaygroundApp> {
  late final Host _host;
  bool? _dark;

  /// Null shows the overview.
  Place? _place;

  @override
  void initState() {
    super.initState();
    _host = Host(
      onOpen: (place) => setState(() => _place = Place.decode(place, topics)),
      onTheme: ({required dark}) => setState(() => _dark = dark),
    );
    _dark = _host.dark;
    _place = Place.decode(_host.place ?? '', topics);
    WidgetsBinding.instance.addPostFrameCallback((_) => _host.started());
  }

  @override
  void dispose() {
    _host.dispose();
    super.dispose();
  }

  void _go(Place? place) {
    setState(() => _place = place);
    _host.moved(place?.encode());
  }

  @override
  Widget build(BuildContext context) {
    final dark =
        _dark ?? MediaQuery.platformBrightnessOf(context) == Brightness.dark;
    final place = _place;
    return MaterialApp(
      title: 'Flutter playground',
      debugShowCheckedModeBanner: false,
      theme: siteTheme(dark: dark),
      home: Scaffold(
        body: place == null
            ? Overview(
                topics: topics,
                dark: dark,
                onOpen: (topic) => _go(Place(topic, topic.defaults)),
              )
            : Workbench(place: place, dark: dark, host: _host, onGo: _go),
      ),
    );
  }
}

/// One topic: its preview, examples, options and code.
class Workbench extends StatefulWidget {
  const Workbench({
    super.key,
    required this.place,
    required this.dark,
    required this.host,
    required this.onGo,
  });

  final Place place;
  final bool dark;
  final Host host;
  final ValueChanged<Place?> onGo;

  /// From here on, options sit beside the preview instead of under it.
  static const wideFrom = 760.0;

  /// From here on, the list of topics fits too.
  static const listFrom = 1000.0;

  @override
  State<Workbench> createState() => _WorkbenchState();
}

class _WorkbenchState extends State<Workbench> {
  final _random = Random();
  var _run = 0;
  var _slow = false;
  var _whole = false;

  Topic get topic => widget.place.topic;
  Values get values => widget.place.values;

  @override
  void didUpdateWidget(Workbench old) {
    super.didUpdateWidget(old);
    if (old.place.topic != topic && _slow) _setSlow(false);
  }

  @override
  void dispose() {
    timeDilation = 1;
    super.dispose();
  }

  void _setSlow(bool slow) {
    _slow = slow;
    timeDilation = slow ? 5 : 1;
  }

  void _set(Values values) => widget.onGo(Place(topic, values));

  void _say(String message) => ScaffoldMessenger.of(context)
    ..hideCurrentSnackBar()
    ..showSnackBar(
      SnackBar(
        content: Text(message),
        behavior: SnackBarBehavior.floating,
        width: 320,
        duration: const Duration(seconds: 2),
      ),
    );

  Future<void> _copy(String text, String message) async {
    await Clipboard.setData(ClipboardData(text: text));
    if (mounted) _say(message);
  }

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, box) {
        final wide = box.maxWidth >= Workbench.wideFrom;
        final list = box.maxWidth >= Workbench.listFrom;
        final stage = Stage(
          topic: topic,
          values: values,
          dark: widget.dark,
          run: _run,
        );
        final body = wide
            ? Row(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  if (list) ...[
                    SizedBox(width: 208, child: _topicList()),
                    const VerticalDivider(),
                  ],
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        Expanded(flex: 3, child: stage),
                        const Divider(),
                        Expanded(flex: 2, child: _code()),
                      ],
                    ),
                  ),
                  const VerticalDivider(),
                  SizedBox(width: 300, child: _side()),
                ],
              )
            : DefaultTabController(
                length: 2,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    Expanded(flex: 5, child: stage),
                    const Divider(),
                    const TabBar(
                      tabs: [
                        Tab(height: 40, text: 'Options'),
                        Tab(height: 40, text: 'Code'),
                      ],
                    ),
                    Expanded(
                      flex: 5,
                      child: TabBarView(
                        // Sliders and wide code need the sideways drags.
                        physics: const NeverScrollableScrollPhysics(),
                        children: [_side(), _code()],
                      ),
                    ),
                  ],
                ),
              );
        return Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            _bar(list: list, roomy: wide),
            const Divider(),
            Expanded(child: body),
          ],
        );
      },
    );
  }

  Widget _bar({required bool list, required bool roomy}) {
    final colors = SiteColors.of(context);
    final actions = <(String, IconData, VoidCallback)>[
      if (topic.group == Group.motion)
        (
          _slow ? 'Normal speed' : 'Slow motion',
          _slow ? Icons.speed : Icons.slow_motion_video,
          () => setState(() => _setSlow(!_slow)),
        ),
      ('Surprise me', Icons.casino_outlined, () => _set(topic.random(_random))),
      (
        'Start over',
        Icons.restart_alt,
        () {
          setState(() => _run++);
          _set(topic.defaults);
        },
      ),
      (
        'Copy a link to this',
        Icons.link,
        () => _copy(
          widget.host.linkTo(widget.place.encode()),
          'Link copied. It opens with these options.',
        ),
      ),
    ];
    return SizedBox(
      height: 48,
      child: Row(
        children: [
          const SizedBox(width: 4),
          IconButton(
            tooltip: 'All topics',
            onPressed: () => widget.onGo(null),
            icon: const Icon(Icons.grid_view_outlined, size: 20),
          ),
          const SizedBox(width: 4),
          Expanded(
            child: Row(
              children: [
                if (list)
                  Text(
                    topic.title,
                    style: const TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w600,
                    ),
                  )
                else
                  Flexible(child: _topicMenu()),
                if (roomy && topic.hint != null) ...[
                  const SizedBox(width: 14),
                  Icon(Icons.ads_click, size: 15, color: colors.accent),
                  const SizedBox(width: 5),
                  Flexible(
                    child: Text(
                      topic.hint!,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(fontSize: 13, color: colors.muted),
                    ),
                  ),
                ],
              ],
            ),
          ),
          if (topic.replay)
            IconButton(
              tooltip: 'Play again',
              onPressed: () => setState(() => _run++),
              icon: const Icon(Icons.replay, size: 20),
            ),
          if (roomy)
            for (final (label, icon, run) in actions)
              IconButton(
                tooltip: label,
                onPressed: run,
                icon: Icon(icon, size: 20),
              )
          else
            MenuAnchor(
              menuChildren: [
                for (final (label, icon, run) in actions)
                  MenuItemButton(
                    leadingIcon: Icon(icon, size: 18),
                    onPressed: run,
                    child: Text(label),
                  ),
              ],
              builder: (context, menu, _) => IconButton(
                tooltip: 'More',
                onPressed: () => menu.isOpen ? menu.close() : menu.open(),
                icon: const Icon(Icons.more_vert, size: 20),
              ),
            ),
          const SizedBox(width: 4),
        ],
      ),
    );
  }

  Widget _topicMenu() {
    return MenuAnchor(
      menuChildren: [
        for (final group in Group.values) ...[
          Padding(
            padding: const EdgeInsets.fromLTRB(12, 10, 12, 4),
            child: _groupName(group),
          ),
          for (final t in topics.where((t) => t.group == group))
            MenuItemButton(
              leadingIcon: Icon(t.icon, size: 18),
              onPressed: () => widget.onGo(Place(t, t.defaults)),
              child: Text(t.title),
            ),
        ],
      ],
      builder: (context, menu, _) => TextButton(
        style: TextButton.styleFrom(
          foregroundColor: SiteColors.of(context).text,
          padding: const EdgeInsets.symmetric(horizontal: 8),
        ),
        onPressed: () => menu.isOpen ? menu.close() : menu.open(),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Flexible(
              child: Text(
                topic.title,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ),
            const Icon(Icons.arrow_drop_down),
          ],
        ),
      ),
    );
  }

  Widget _groupName(Group group) => Text(
    group.label,
    style: TextStyle(fontSize: 12, color: SiteColors.of(context).muted),
  );

  Widget _topicList() {
    final colors = SiteColors.of(context);
    return ListView(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 8),
      children: [
        for (final group in Group.values) ...[
          Padding(
            padding: const EdgeInsets.fromLTRB(8, 10, 8, 4),
            child: _groupName(group),
          ),
          for (final t in topics.where((t) => t.group == group))
            ListTile(
              dense: true,
              minTileHeight: 34,
              horizontalTitleGap: 10,
              contentPadding: const EdgeInsets.symmetric(horizontal: 8),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(7),
              ),
              selected: t == topic,
              selectedColor: colors.accent,
              selectedTileColor: colors.accentSoft,
              leading: Icon(t.icon, size: 18),
              title: Text(t.title, style: const TextStyle(fontSize: 13.5)),
              onTap: () => widget.onGo(Place(t, t.defaults)),
            ),
        ],
      ],
    );
  }

  Widget _side() {
    final colors = SiteColors.of(context);
    return ListView(
      key: PageStorageKey('options-${topic.id}'),
      padding: const EdgeInsets.all(16),
      children: [
        Text(
          topic.blurb,
          style: TextStyle(fontSize: 13.5, height: 1.45, color: colors.muted),
        ),
        const SizedBox(height: 16),
        const _Heading('Examples'),
        Examples(topic: topic, values: values, onPicked: _set),
        const SizedBox(height: 20),
        const _Heading('Options'),
        Options(topic: topic, values: values, onChanged: _set),
        const SizedBox(height: 12),
        Align(
          alignment: AlignmentDirectional.centerStart,
          child: TextButton.icon(
            onPressed: () => widget.host.open(topic.docs),
            icon: const Icon(Icons.open_in_new, size: 16),
            label: const Text('Read the docs'),
          ),
        ),
      ],
    );
  }

  Widget _code() {
    final colors = SiteColors.of(context);
    String source({required bool whole}) =>
        topic.source(values, dark: widget.dark, whole: whole);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(12, 6, 8, 6),
          child: Wrap(
            alignment: WrapAlignment.spaceBetween,
            crossAxisAlignment: WrapCrossAlignment.center,
            runSpacing: 4,
            children: [
              Row(
                mainAxisSize: MainAxisSize.min,
                spacing: 6,
                children: [
                  for (final whole in [false, true])
                    ChoiceChip(
                      label: Text(whole ? 'Whole app' : 'Widget'),
                      selected: _whole == whole,
                      onSelected: (_) => setState(() => _whole = whole),
                    ),
                ],
              ),
              Row(
                mainAxisSize: MainAxisSize.min,
                spacing: 6,
                children: [
                  IconButton(
                    tooltip: 'Copy the code',
                    onPressed: () =>
                        _copy(source(whole: _whole), 'Code copied.'),
                    icon: const Icon(Icons.copy, size: 18),
                  ),
                  FilledButton.icon(
                    onPressed: () => widget.host.edit(source(whole: true)),
                    icon: const Icon(Icons.edit_outlined, size: 16),
                    label: const Text('Edit & run'),
                  ),
                ],
              ),
            ],
          ),
        ),
        if (topic.note != null)
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 0, 16, 6),
            child: Text(
              topic.note!,
              style: TextStyle(fontSize: 12.5, color: colors.muted),
            ),
          ),
        const Divider(),
        Expanded(
          child: ColoredBox(
            color: colors.panel,
            child: CodeView(source(whole: _whole)),
          ),
        ),
      ],
    );
  }
}

class _Heading extends StatelessWidget {
  const _Heading(this.text);

  final String text;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.only(bottom: 8),
    child: Semantics(
      header: true,
      child: Text(
        text,
        style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600),
      ),
    ),
  );
}
