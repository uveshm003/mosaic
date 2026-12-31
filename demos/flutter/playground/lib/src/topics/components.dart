import 'package:flutter/material.dart';

import '../model.dart';

final buttonTopic = Topic(
  id: 'button',
  title: 'Button',
  group: Group.components,
  icon: Icons.smart_button_outlined,
  blurb: 'Five kinds of Material button and the style they share.',
  docs: Uri.parse(
    'https://api.flutter.dev/flutter/material/FilledButton-class.html',
  ),
  controls: const [
    Choice('kind', 'Kind', [
      'FilledButton',
      'FilledButton.tonal',
      'ElevatedButton',
      'OutlinedButton',
      'TextButton',
    ]),
    Choice('label', 'Label', ['Continue', 'Add to cart', 'Delete', 'Pay ₹499']),
    Range('radius', 'Corner radius', 28, min: 0, max: 40, step: 2),
    Range('x', 'Horizontal padding', 28, min: 8, max: 64, step: 4),
    Range('y', 'Vertical padding', 16, min: 4, max: 32, step: 2),
    Range('size', 'fontSize', 16, min: 11, max: 28),
    Swatch('color', 'Colour'),
    Toggle('icon', 'Icon'),
    Toggle('enabled', 'Enabled', initial: true),
  ],
  examples: const [
    Example('Pill', {}),
    Example('Checkout', {
      'label': 'Pay ₹499',
      'radius': 12.0,
      'x': 64.0,
      'y': 20.0,
      'size': 18.0,
      'color': '0B57D0',
    }),
    Example('Quiet', {'kind': 'TextButton', 'x': 12.0, 'y': 8.0, 'size': 14.0}),
    Example('Destructive', {
      'kind': 'OutlinedButton',
      'label': 'Delete',
      'color': 'B3261E',
      'radius': 8.0,
      'icon': true,
    }),
    Example('Raised', {
      'kind': 'ElevatedButton',
      'label': 'Add to cart',
      'color': 'E8710A',
      'icon': true,
    }),
    Example('Not ready yet', {'enabled': false}),
  ],
  preview: (v) {
    final kind = v.s('kind');
    final filled = kind == 'FilledButton' || kind == 'ElevatedButton';
    final style = ButtonStyle(
      backgroundColor: v.b('enabled')
          ? switch (kind) {
              _ when filled => WidgetStatePropertyAll(v.color('color')),
              'FilledButton.tonal' => WidgetStatePropertyAll(
                v.color('color').withValues(alpha: 0.15),
              ),
              _ => null,
            }
          : null,
      foregroundColor: v.b('enabled')
          ? WidgetStatePropertyAll(filled ? Colors.white : v.color('color'))
          : null,
      iconColor: v.b('enabled')
          ? WidgetStatePropertyAll(filled ? Colors.white : v.color('color'))
          : null,
      padding: WidgetStatePropertyAll(
        EdgeInsets.symmetric(horizontal: v.n('x'), vertical: v.n('y')),
      ),
      textStyle: WidgetStatePropertyAll(TextStyle(fontSize: v.n('size'))),
      shape: WidgetStatePropertyAll(
        RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(v.n('radius')),
        ),
      ),
    );
    final onPressed = v.b('enabled') ? () {} : null;
    final label = Text(v.s('label'));
    final icon = v.b('icon') ? Icon(_iconFor(v.s('label')).$2) : null;
    return switch (kind) {
      'FilledButton' => FilledButton.icon(
        onPressed: onPressed,
        style: style,
        icon: icon,
        label: label,
      ),
      'FilledButton.tonal' => FilledButton.tonalIcon(
        onPressed: onPressed,
        style: style,
        icon: icon,
        label: label,
      ),
      'ElevatedButton' => ElevatedButton.icon(
        onPressed: onPressed,
        style: style,
        icon: icon,
        label: label,
      ),
      'OutlinedButton' => OutlinedButton.icon(
        onPressed: onPressed,
        style: style,
        icon: icon,
        label: label,
      ),
      _ => TextButton.icon(
        onPressed: onPressed,
        style: style,
        icon: icon,
        label: label,
      ),
    };
  },
  code: (v) {
    final kind = v.s('kind');
    final tonal = kind == 'FilledButton.tonal';
    final filled = kind == 'FilledButton' || kind == 'ElevatedButton';
    final color = 'const Color(0xFF${v.s('color')})';
    final base = tonal ? 'FilledButton' : kind;
    final name = switch ((tonal, v.b('icon'))) {
      (true, true) => 'FilledButton.tonalIcon',
      (true, false) => 'FilledButton.tonal',
      (false, true) => '$kind.icon',
      (false, false) => kind,
    };
    return Snippet.widget(
      lines([
        '$name(',
        '  onPressed: ${v.b('enabled') ? '() {}' : 'null'},',
        '  style: $base.styleFrom(',
        if (v.b('enabled')) ...[
          if (filled) '    backgroundColor: $color,',
          if (tonal) '    backgroundColor: $color.withValues(alpha: 0.15),',
          '    foregroundColor: ${filled ? 'Colors.white' : color},',
        ],
        '    padding: const EdgeInsets.symmetric(',
        '      horizontal: ${v.d('x')},',
        '      vertical: ${v.d('y')},',
        '    ),',
        '    textStyle: const TextStyle(fontSize: ${v.d('size')}),',
        '    shape: RoundedRectangleBorder(',
        '      borderRadius: BorderRadius.circular(${v.d('radius')}),',
        '    ),',
        '  ),',
        if (v.b('icon')) ...[
          '  icon: const Icon(Icons.${_iconFor(v.s('label')).$1}),',
          "  label: const Text('${v.s('label')}'),",
        ] else
          "  child: const Text('${v.s('label')}'),",
        ')',
      ]),
    );
  },
);

(String, IconData) _iconFor(String label) => switch (label) {
  'Add to cart' => ('add_shopping_cart', Icons.add_shopping_cart),
  'Delete' => ('delete_outline', Icons.delete_outline),
  'Continue' => ('arrow_forward', Icons.arrow_forward),
  _ => ('lock_outline', Icons.lock_outline),
};

final cardTopic = Topic(
  id: 'card',
  title: 'Card styling',
  group: Group.components,
  icon: Icons.crop_square,
  blurb:
      'One Container and its BoxDecoration: corners, shadow, border and gradient.',
  docs: Uri.parse(
    'https://api.flutter.dev/flutter/painting/BoxDecoration-class.html',
  ),
  controls: const [
    Range('radius', 'Corner radius', 20, min: 0, max: 48, step: 2),
    Range('padding', 'Padding', 20, min: 8, max: 40, step: 2),
    Range('blur', 'Shadow blur', 24, min: 0, max: 60, step: 2),
    Range('drop', 'Shadow offset', 8, min: 0, max: 30, step: 2),
    Range('shade', 'Shadow opacity', 0.2, min: 0, max: 0.8, step: 0.05),
    Range('border', 'Border width', 0, min: 0, max: 6, step: 0.5),
    Swatch('color', 'Colour'),
    Toggle('gradient', 'Gradient'),
  ],
  examples: const [
    Example('Soft', {}),
    Example('Outlined', {
      'blur': 0.0,
      'drop': 0.0,
      'shade': 0.0,
      'border': 1.0,
    }),
    Example('Boarding pass', {
      'gradient': true,
      'color': '6750A4',
      'radius': 28.0,
    }),
    Example('Neo-brutalist', {
      'radius': 0.0,
      'blur': 0.0,
      'drop': 8.0,
      'shade': 0.8,
      'border': 3.0,
      'color': 'E8710A',
    }),
    Example('Glow', {
      'gradient': true,
      'color': 'C2185B',
      'blur': 50.0,
      'drop': 0.0,
      'shade': 0.7,
    }),
  ],
  preview: (v) => Builder(
    builder: (context) {
      final scheme = Theme.of(context).colorScheme;
      final color = v.color('color');
      final onCard = v.b('gradient') ? Colors.white : scheme.onSurface;
      return Container(
        width: 280,
        padding: EdgeInsets.all(v.n('padding')),
        decoration: BoxDecoration(
          color: scheme.surface,
          gradient: v.b('gradient')
              ? LinearGradient(
                  colors: [color, Color.lerp(color, Colors.black, 0.5)!],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                )
              : null,
          borderRadius: BorderRadius.circular(v.n('radius')),
          border: v.n('border') == 0
              ? null
              : Border.all(color: color, width: v.n('border')),
          boxShadow: [
            BoxShadow(
              color: color.withValues(alpha: v.n('shade')),
              blurRadius: v.n('blur'),
              offset: Offset(0, v.n('drop')),
            ),
          ],
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          spacing: 6,
          children: [
            Text(
              'Ahmedabad to Mumbai',
              style: TextStyle(
                color: onCard,
                fontSize: 18,
                fontWeight: FontWeight.w600,
              ),
            ),
            Text('Today, 18:45. Seat 12A.', style: TextStyle(color: onCard)),
          ],
        ),
      );
    },
  ),
  code: (v) {
    final gradient = v.b('gradient');
    final onCard = gradient ? 'Colors.white' : 'scheme.onSurface';
    return Snippet.classes(
      lines([
        'class Example extends StatelessWidget {',
        '  const Example({super.key});',
        '',
        '  @override',
        '  Widget build(BuildContext context) {',
        '    final scheme = Theme.of(context).colorScheme;',
        '    const color = Color(0xFF${v.s('color')});',
        '    return Container(',
        '      width: 280,',
        '      padding: const EdgeInsets.all(${v.d('padding')}),',
        '      decoration: BoxDecoration(',
        '        color: scheme.surface,',
        if (gradient) ...[
          '        gradient: LinearGradient(',
          '          colors: [color, Color.lerp(color, Colors.black, 0.5)!],',
          '          begin: Alignment.topLeft,',
          '          end: Alignment.bottomRight,',
          '        ),',
        ],
        '        borderRadius: BorderRadius.circular(${v.d('radius')}),',
        if (v.n('border') > 0)
          '        border: Border.all(color: color, width: ${v.d('border')}),',
        '        boxShadow: [',
        '          BoxShadow(',
        '            color: color.withValues(alpha: ${v.d('shade')}),',
        '            blurRadius: ${v.d('blur')},',
        '            offset: const Offset(0, ${v.d('drop')}),',
        '          ),',
        '        ],',
        '      ),',
        '      child: Column(',
        '        mainAxisSize: MainAxisSize.min,',
        '        crossAxisAlignment: CrossAxisAlignment.start,',
        '        spacing: 6,',
        '        children: [',
        '          Text(',
        "            'Ahmedabad to Mumbai',",
        '            style: TextStyle(',
        '              color: $onCard,',
        '              fontSize: 18,',
        '              fontWeight: FontWeight.w600,',
        '            ),',
        '          ),',
        '          Text(',
        "            'Today, 18:45. Seat 12A.',",
        '            style: TextStyle(color: $onCard),',
        '          ),',
        '        ],',
        '      ),',
        '    );',
        '  }',
        '}',
      ]),
    );
  },
);

final fieldTopic = Topic(
  id: 'field',
  title: 'Text field',
  group: Group.components,
  icon: Icons.text_fields,
  blurb: 'Labels, hints, errors and borders all come from one InputDecoration.',
  hint: 'Type in the field',
  docs: Uri.parse(
    'https://api.flutter.dev/flutter/material/InputDecoration-class.html',
  ),
  controls: const [
    Choice('border', 'Border', ['OutlineInputBorder', 'UnderlineInputBorder']),
    Range('radius', 'Corner radius', 12, min: 0, max: 32, step: 2),
    Choice('label', 'Label', ['Email', 'Password', 'Search', 'Phone']),
    Choice('message', 'Message', ['none', 'helper', 'error']),
    Toggle('filled', 'Filled'),
    Toggle('icon', 'Icon', initial: true),
    Toggle('hide', 'obscureText'),
  ],
  examples: const [
    Example('Email', {}),
    Example('Search bar', {'label': 'Search', 'radius': 32.0, 'filled': true}),
    Example('Password', {
      'label': 'Password',
      'hide': true,
      'message': 'helper',
    }),
    Example('Something is wrong', {'message': 'error'}),
    Example('Underlined', {
      'border': 'UnderlineInputBorder',
      'icon': false,
      'label': 'Phone',
    }),
  ],
  preview: (v) {
    final radius = BorderRadius.circular(v.n('radius'));
    final label = v.s('label');
    return Padding(
      padding: const EdgeInsets.all(24),
      child: TextField(
        obscureText: v.b('hide'),
        decoration: InputDecoration(
          labelText: label,
          filled: v.b('filled'),
          prefixIcon: v.b('icon') ? Icon(_fields[label]!.$2) : null,
          helperText: v.s('message') == 'helper' ? _fields[label]!.$3 : null,
          errorText: v.s('message') == 'error' ? _fields[label]!.$4 : null,
          border: v.s('border') == 'OutlineInputBorder'
              ? OutlineInputBorder(borderRadius: radius)
              : UnderlineInputBorder(borderRadius: radius),
        ),
      ),
    );
  },
  code: (v) {
    final (icon, _, helper, error) = _fields[v.s('label')]!;
    return Snippet.widget(
      lines([
        'Padding(',
        '  padding: const EdgeInsets.all(24),',
        '  child: TextField(',
        if (v.b('hide')) '    obscureText: true,',
        '    decoration: InputDecoration(',
        "      labelText: '${v.s('label')}',",
        if (v.b('filled')) '      filled: true,',
        if (v.b('icon')) '      prefixIcon: const Icon(Icons.$icon),',
        if (v.s('message') == 'helper') "      helperText: '$helper',",
        if (v.s('message') == 'error') "      errorText: '$error',",
        '      border: ${v.s('border')}(',
        '        borderRadius: BorderRadius.circular(${v.d('radius')}),',
        '      ),',
        '    ),',
        '  ),',
        ')',
      ]),
    );
  },
);

const _fields = {
  'Email': (
    'mail_outline',
    Icons.mail_outline,
    'We only use it to sign in',
    'Enter a full email address',
  ),
  'Password': (
    'lock_outline',
    Icons.lock_outline,
    'At least 12 characters',
    'That password is too short',
  ),
  'Search': ('search', Icons.search, 'Try a place or a name', 'Nothing found'),
  'Phone': (
    'phone_outlined',
    Icons.phone_outlined,
    'With the country code',
    'Enter 10 digits',
  ),
};
