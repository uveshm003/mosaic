import 'dart:ui' as ui;

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:playground/src/model.dart';
import 'package:playground/src/stage.dart';
import 'package:playground/src/topics/all.dart';

/// Runs [program], the code generated for [link], and the preview of the same settings,
/// and expects the same picture from both.
void check(
  String name,
  String link, {
  required bool dark,
  required Widget program,
}) {
  testWidgets(name, (tester) async {
    tester.view.physicalSize = const Size(360, 680);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final place = Place.decode(link, topics)!;

    Future<Uint8List> picture(Widget widget) async {
      final boundary = GlobalKey();
      await tester.pumpWidget(
        KeyedSubtree(
          key: UniqueKey(),
          child: RepaintBoundary(key: boundary, child: widget),
        ),
      );
      // Part of the way through an animation, so its curve and duration count too.
      await tester.pump(const Duration(milliseconds: 170));
      final render =
          boundary.currentContext!.findRenderObject()! as RenderRepaintBoundary;
      final bytes = await tester.runAsync(() async {
        final image = await render.toImage();
        final data = await image.toByteData(format: ui.ImageByteFormat.rawRgba);
        image.dispose();
        return data!.buffer.asUint8List();
      });
      return bytes!;
    }

    final fromCode = await picture(program);
    final fromPreview = await picture(
      MaterialApp(
        debugShowCheckedModeBanner: false,
        home: Preview(topic: place.topic, values: place.values, dark: dark),
      ),
    );
    // A note says where the two differ on purpose.
    if (place.topic.note != null) return;
    expect(listEquals(fromCode, fromPreview), isTrue, reason: link);
  });
}
