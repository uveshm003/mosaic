import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:playground/src/code_view.dart';
import 'package:playground/src/model.dart';
import 'package:playground/src/topics/all.dart';

void main() {
  test('topics and controls have unique ids', () {
    expect(topics.map((t) => t.id).toSet(), hasLength(topics.length));
    for (final t in topics) {
      expect(t.controls.map((c) => c.id).toSet(), hasLength(t.controls.length));
    }
  });

  test('every example uses values its controls allow', () {
    for (final t in topics) {
      final controls = {for (final c in t.controls) c.id: c};
      for (final e in t.examples) {
        for (final MapEntry(:key, :value) in e.values.entries) {
          expect(controls, contains(key), reason: '${t.id}: ${e.name}');
          expect(
            controls[key]!.parse('$value'),
            value,
            reason: '${t.id}: ${e.name}: $key',
          );
        }
      }
    }
  });

  test('a link brings back the same settings', () {
    final random = Random(1);
    for (final t in topics) {
      expect(Place(t, t.defaults).encode(), t.id);
      for (var i = 0; i < 20; i++) {
        final place = Place(t, t.random(random));
        final back = Place.decode(place.encode(), topics)!;
        expect(back.topic, t);
        expect(back.values, place.values, reason: place.encode());
      }
    }
  });

  test('a link with nonsense in it falls back to the defaults', () {
    final place = Place.decode(
      'button?radius=1e999&x=abc&kind=Nope&color=zzz&hello=1',
      topics,
    )!;
    expect(place.values, place.topic.defaults);
    expect(Place.decode('button?radius=9999', topics)!.values.n('radius'), 40);
    expect(Place.decode('nothing', topics), isNull);
    expect(Place.decode('', topics), isNull);
    expect(Place.decode('%', topics), isNull);
  });

  test('changed lines are found when lines change, appear or go', () {
    expect(changedLines(['a', 'b', 'c'], ['a', 'x', 'c']), {1});
    expect(changedLines(['a', 'c'], ['a', 'b', 'c']), {1});
    expect(changedLines(['a', 'b', 'c'], ['a', 'c']), isEmpty);
    expect(changedLines(['a'], ['a']), isEmpty);
  });
}
