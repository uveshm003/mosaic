import 'package:flutter/services.dart';

/// Outside a browser, as in tests: nothing around the playground to talk to.
class Host {
  Host({required this.onOpen, required this.onTheme});

  final void Function(String place) onOpen;
  final void Function({required bool dark}) onTheme;

  bool get embedded => false;
  bool? get dark => null;
  String? get place => null;

  void started() {}
  void moved(String? place) {}
  String linkTo(String place) => 'https://example.com/lab#$place';
  void edit(String code) => Clipboard.setData(ClipboardData(text: code));
  void open(Uri url) {}
  void dispose() {}
}
