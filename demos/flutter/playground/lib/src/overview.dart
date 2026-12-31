import 'package:flutter/material.dart';

import 'model.dart';
import 'stage.dart';
import 'theme.dart';

/// Every topic, each with its preview running small.
class Overview extends StatefulWidget {
  const Overview({
    super.key,
    required this.topics,
    required this.dark,
    required this.onOpen,
  });

  final List<Topic> topics;
  final bool dark;
  final ValueChanged<Topic> onOpen;

  @override
  State<Overview> createState() => _OverviewState();
}

class _OverviewState extends State<Overview> {
  Group? _group;

  @override
  Widget build(BuildContext context) {
    final shown = [
      for (final t in widget.topics)
        if (_group == null || t.group == _group) t,
    ];
    return CustomScrollView(
      slivers: [
        SliverPadding(
          padding: const EdgeInsets.fromLTRB(16, 16, 16, 12),
          sliver: SliverToBoxAdapter(
            child: Wrap(
              spacing: 6,
              runSpacing: 6,
              children: [
                for (final group in [null, ...Group.values])
                  ChoiceChip(
                    label: Text(group?.label ?? 'All'),
                    selected: group == _group,
                    onSelected: (_) => setState(() => _group = group),
                  ),
              ],
            ),
          ),
        ),
        SliverPadding(
          padding: const EdgeInsets.fromLTRB(16, 0, 16, 24),
          sliver: SliverGrid.builder(
            gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(
              maxCrossAxisExtent: 300,
              mainAxisExtent: 260,
              mainAxisSpacing: 12,
              crossAxisSpacing: 12,
            ),
            itemCount: shown.length,
            itemBuilder: (context, i) => _Card(
              key: ValueKey(shown[i].id),
              topic: shown[i],
              dark: widget.dark,
              onOpen: () => widget.onOpen(shown[i]),
            ),
          ),
        ),
      ],
    );
  }
}

class _Card extends StatelessWidget {
  const _Card({
    super.key,
    required this.topic,
    required this.dark,
    required this.onOpen,
  });

  final Topic topic;
  final bool dark;
  final VoidCallback onOpen;

  /// The previews are laid out for a phone, then shrunk to the card.
  static const _screen = Size(400, 400);

  @override
  Widget build(BuildContext context) {
    final colors = SiteColors.of(context);
    return Material(
      color: colors.background,
      clipBehavior: Clip.antiAlias,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(10),
        side: BorderSide(color: colors.line),
      ),
      child: Semantics(
        button: true,
        label: '${topic.title}, ${topic.examples.length} examples',
        excludeSemantics: true,
        onTap: onOpen,
        child: InkWell(
          onTap: onOpen,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Expanded(
                child: ClipRect(
                  child: ExcludeFocus(
                    child: IgnorePointer(
                      child: FittedBox(
                        fit: BoxFit.cover,
                        child: SizedBox.fromSize(
                          size: _screen,
                          child: MediaQuery(
                            data: MediaQuery.of(
                              context,
                            ).copyWith(size: _screen),
                            child: Preview(
                              topic: topic,
                              values: topic.defaults,
                              dark: dark,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              Divider(color: colors.line),
              Padding(
                padding: const EdgeInsets.fromLTRB(14, 10, 14, 12),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      topic.title,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontWeight: FontWeight.w600),
                    ),
                    Text(
                      '${topic.examples.length} examples',
                      style: TextStyle(fontSize: 12.5, color: colors.muted),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
