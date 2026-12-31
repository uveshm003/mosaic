import 'package:flutter/material.dart';

import 'model.dart';
import 'theme.dart';

/// The ready-made settings of a topic. The one that matches what's on screen is marked.
class Examples extends StatelessWidget {
  const Examples({
    super.key,
    required this.topic,
    required this.values,
    required this.onPicked,
  });

  final Topic topic;
  final Values values;
  final ValueChanged<Values> onPicked;

  @override
  Widget build(BuildContext context) {
    return Wrap(
      spacing: 6,
      runSpacing: 6,
      children: [
        for (final example in topic.examples)
          ChoiceChip(
            label: Text(example.name),
            selected: topic.valuesOf(example) == values,
            onSelected: (_) => onPicked(topic.valuesOf(example)),
          ),
      ],
    );
  }
}

/// A field for every control of a topic.
class Options extends StatelessWidget {
  const Options({
    super.key,
    required this.topic,
    required this.values,
    required this.onChanged,
  });

  final Topic topic;
  final Values values;
  final ValueChanged<Values> onChanged;

  @override
  Widget build(BuildContext context) {
    void set(Control control, Object value) =>
        onChanged(values.change(control.id, value));
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 14,
      children: [
        for (final control in topic.controls)
          switch (control) {
            Range() => _RangeField(
              control,
              values.n(control.id),
              (v) => set(control, v),
            ),
            Choice() => _ChoiceField(
              control,
              values.s(control.id),
              (v) => set(control, v),
            ),
            Toggle() => _ToggleField(
              control,
              values.b(control.id),
              (v) => set(control, v),
            ),
            Swatch() => _SwatchField(
              control,
              values.s(control.id),
              (v) => set(control, v),
            ),
          },
      ],
    );
  }
}

class _Label extends StatelessWidget {
  const _Label(this.text, {this.value});

  final String text;
  final String? value;

  @override
  Widget build(BuildContext context) {
    final colors = SiteColors.of(context);
    return Row(
      children: [
        Expanded(
          child: Text(
            text,
            style: TextStyle(fontSize: 13, color: colors.muted),
          ),
        ),
        if (value != null)
          Text(value!, style: mono.copyWith(color: colors.text)),
      ],
    );
  }
}

class _RangeField extends StatelessWidget {
  const _RangeField(this.control, this.value, this.onChanged);

  final Range control;
  final double value;
  final ValueChanged<double> onChanged;

  @override
  Widget build(BuildContext context) {
    final written = '${number(value)}${control.unit}';
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        ExcludeSemantics(child: _Label(control.label, value: written)),
        // One node, so the slider is announced with its name.
        MergeSemantics(
          child: Semantics(
            label: control.label,
            child: Slider(
              key: Key('option-${control.id}'),
              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 10),
              value: value,
              min: control.min,
              max: control.max,
              divisions: control.divisions,
              semanticFormatterCallback: (v) =>
                  '${number(control.snap(v))}${control.unit}',
              onChanged: (v) => onChanged(control.snap(v)),
            ),
          ),
        ),
      ],
    );
  }
}

class _ChoiceField extends StatelessWidget {
  const _ChoiceField(this.control, this.value, this.onChanged);

  final Choice control;
  final String value;
  final ValueChanged<String> onChanged;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      spacing: 6,
      children: [
        _Label(control.label),
        Wrap(
          spacing: 6,
          runSpacing: 6,
          children: [
            for (final option in control.options)
              ChoiceChip(
                label: Text(option),
                selected: option == value,
                onSelected: (_) => onChanged(option),
              ),
          ],
        ),
      ],
    );
  }
}

class _ToggleField extends StatelessWidget {
  const _ToggleField(this.control, this.value, this.onChanged);

  final Toggle control;
  final bool value;
  final ValueChanged<bool> onChanged;

  @override
  Widget build(BuildContext context) {
    return MergeSemantics(
      child: Row(
        children: [
          Expanded(child: _Label(control.label)),
          SizedBox(
            height: 32,
            child: FittedBox(
              child: Switch(
                key: Key('option-${control.id}'),
                value: value,
                onChanged: onChanged,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _SwatchField extends StatelessWidget {
  const _SwatchField(this.control, this.value, this.onChanged);

  final Swatch control;
  final String value;
  final ValueChanged<String> onChanged;

  @override
  Widget build(BuildContext context) {
    final colors = SiteColors.of(context);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      spacing: 6,
      children: [
        _Label(control.label, value: Swatch.colors[value]),
        Wrap(
          spacing: 4,
          runSpacing: 4,
          children: [
            for (final MapEntry(key: hex, value: name) in Swatch.colors.entries)
              Semantics(
                button: true,
                selected: hex == value,
                label: '${control.label}: $name',
                child: InkResponse(
                  radius: 18,
                  onTap: () => onChanged(hex),
                  child: Container(
                    width: 30,
                    height: 30,
                    padding: const EdgeInsets.all(3),
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      border: Border.all(
                        width: 2,
                        color: hex == value ? colors.text : Colors.transparent,
                      ),
                    ),
                    child: DecoratedBox(
                      decoration: BoxDecoration(
                        color: Color(int.parse('FF$hex', radix: 16)),
                        shape: BoxShape.circle,
                      ),
                    ),
                  ),
                ),
              ),
          ],
        ),
      ],
    );
  }
}
