import 'dart:async';
import 'dart:js_interop';
import 'dart:js_interop_unsafe';

import 'package:flutter/services.dart';
import 'package:web/web.dart' as web;

/// Talks to the Lab page with postMessage, on the same origin only. The other half is
/// apps/flutter/src/components/PlaygroundFrame.tsx.
class Host {
  Host({required this.onOpen, required this.onTheme}) {
    _messages = web.EventStreamProviders.messageEvent
        .forTarget(web.window)
        .listen(_receive);
  }

  /// The page asks for a topic, as in a link.
  final void Function(String place) onOpen;
  final void Function({required bool dark}) onTheme;
  late final StreamSubscription<web.MessageEvent> _messages;

  static final _query = Uri.base.queryParameters;

  bool get embedded => web.window.parent != web.window;

  bool? get dark => switch (_query['theme']) {
    'dark' => true,
    'light' => false,
    _ => null,
  };

  String? get place => _query['open'];

  void _receive(web.MessageEvent event) {
    if (event.origin != web.window.location.origin) return;
    final data = event.data;
    if (!data.isA<JSObject>()) return;
    final message = data as JSObject;
    String? field(String name) {
      final value = message.getProperty<JSAny?>(name.toJS);
      return value.isA<JSString>() ? (value as JSString).toDart : null;
    }

    switch (field('type')) {
      case 'open':
        onOpen(field('place') ?? '');
      case 'theme':
        onTheme(dark: field('theme') == 'dark');
    }
  }

  void _send(Map<String, String?> message) {
    if (!embedded) return;
    web.window.parent?.postMessage(
      {'from': 'playground', ...message}.jsify(),
      web.window.location.origin.toJS,
    );
  }

  /// The first frame is on screen.
  void started() => _send({'type': 'ready'});

  /// The visitor opened a topic or changed a value; null is the overview.
  void moved(String? place) => _send({'type': 'place', 'place': place ?? ''});

  /// A link to [place]: on the page around the playground, or on its own.
  String linkTo(String place) {
    if (embedded) {
      final page = web.window.parent!.location.href.split('#').first;
      return '$page#$place';
    }
    return Uri.base
        .replace(queryParameters: {'open': place})
        .removeFragment()
        .toString();
  }

  /// Opens [code] in the page's editor, or copies it for DartPad when there is no page.
  void edit(String code) {
    if (embedded) return _send({'type': 'edit', 'code': code});
    unawaited(Clipboard.setData(ClipboardData(text: code)));
    open(Uri.parse('https://dartpad.dev'));
  }

  void open(Uri url) =>
      web.window.open(url.toString(), '_blank', 'noopener,noreferrer');

  void dispose() => unawaited(_messages.cancel());
}
