import 'package:flutter/material.dart';
import 'package:flutter/scheduler.dart' show timeDilation;
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:playground/src/app.dart';
import 'package:playground/src/code_view.dart';
import 'package:playground/src/topics/all.dart';

void main() {
  // Previews keep moving, so pump for a while instead of waiting for them to settle.
  Future<void> wait(WidgetTester tester) async {
    for (var i = 0; i < 4; i++) {
      await tester.pump(const Duration(milliseconds: 150));
    }
  }

  Future<void> start(WidgetTester tester, Size size) async {
    tester.view.physicalSize = size;
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(const PlaygroundApp());
    await wait(tester);
  }

  String code(WidgetTester tester) =>
      tester.widget<CodeView>(find.byType(CodeView)).code;

  Future<void> open(WidgetTester tester, String title) async {
    await tester.scrollUntilVisible(
      find.text(title),
      200,
      scrollable: find.byType(Scrollable).first,
    );
    await tester.ensureVisible(find.text(title));
    await wait(tester);
    await tester.tap(find.text(title));
    await wait(tester);
  }

  const sizes = {
    'desktop': Size(1180, 740),
    'tablet': Size(800, 700),
    'phone': Size(350, 640),
  };

  for (final MapEntry(key: name, value: size) in sizes.entries) {
    testWidgets('every topic and example opens on a $name', (tester) async {
      await start(tester, size);
      for (final topic in topics) {
        await open(tester, topic.title);
        for (final example in topic.examples) {
          final chip = find.widgetWithText(ChoiceChip, example.name).first;
          await tester.ensureVisible(chip);
          await tester.tap(chip);
          await wait(tester);
          expect(tester.widget<ChoiceChip>(chip).selected, isTrue);
          expect(tester.takeException(), isNull, reason: example.name);
        }
        await tester.tap(find.byTooltip('All topics'));
        await wait(tester);
      }
    });
  }

  testWidgets('an option changes the code', (tester) async {
    await start(tester, sizes['desktop']!);
    await open(tester, 'Button');
    expect(code(tester), startsWith('FilledButton('));
    await tester.tap(find.widgetWithText(ChoiceChip, 'OutlinedButton'));
    await wait(tester);
    expect(code(tester), startsWith('OutlinedButton('));

    await tester.tap(find.widgetWithText(ChoiceChip, 'Whole app'));
    await wait(tester);
    expect(code(tester), contains('void main() => runApp('));

    await tester.tap(find.byTooltip('Start over'));
    await wait(tester);
    expect(code(tester), contains('return FilledButton('));
  });

  testWidgets('the link carries the options', (tester) async {
    String? copied;
    tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(
      SystemChannels.platform,
      (call) async {
        if (call.method == 'Clipboard.setData') {
          copied = (call.arguments as Map)['text'] as String;
        }
        return null;
      },
    );
    await start(tester, sizes['desktop']!);
    await open(tester, 'Button');
    await tester.tap(find.widgetWithText(ChoiceChip, 'TextButton'));
    await wait(tester);
    await tester.tap(find.byTooltip('Copy a link to this'));
    await wait(tester);
    expect(copied, endsWith('#button?kind=TextButton'));
  });

  testWidgets('sliders are announced with their name and value', (
    tester,
  ) async {
    final semantics = tester.ensureSemantics();
    await start(tester, sizes['desktop']!);
    await open(tester, 'Spring');
    expect(
      tester.getSemantics(find.byKey(const Key('option-stiffness'))),
      isSemantics(label: 'stiffness', value: '180', isSlider: true),
    );
    semantics.dispose();
  });

  testWidgets('dragging the edge resizes the preview', (tester) async {
    await start(tester, sizes['desktop']!);
    await open(tester, 'Responsive grid');
    final before = tester.getSize(find.byType(GridView)).width;
    await tester.drag(find.byKey(const Key('resize')), const Offset(60, 0));
    await wait(tester);
    expect(tester.getSize(find.byType(GridView)).width, greaterThan(before));
  });

  testWidgets('slow motion ends with the topic', (tester) async {
    await start(tester, sizes['desktop']!);
    await open(tester, 'Curves');
    await tester.tap(find.byTooltip('Slow motion'));
    await tester.pump();
    expect(timeDilation, 5);
    expect(find.byTooltip('Normal speed'), findsOneWidget);
    await tester.tap(find.text('Button').first);
    await tester.pump();
    expect(timeDilation, 1);
  });

  testWidgets('the spring brings the card home', (tester) async {
    await start(tester, sizes['desktop']!);
    await open(tester, 'Spring');
    final card = find.byIcon(Icons.open_with).last;
    final home = tester.getCenter(card);
    await tester.fling(card, const Offset(60, 40), 600);
    await tester.pump(const Duration(milliseconds: 40));
    expect(tester.getCenter(card), isNot(home));
    await tester.pump(const Duration(seconds: 1));
    await tester.pump(const Duration(seconds: 5));
    expect((tester.getCenter(card) - home).distance, lessThan(1));
  });

  testWidgets('with select, only the changed row rebuilds', (tester) async {
    await start(tester, const Size(1180, 1400));
    await open(tester, 'State with Riverpod');
    await tester.tap(find.byTooltip('Add Enamel mug'));
    await wait(tester);
    expect(find.text('built ×2'), findsOneWidget);

    await tester.tap(find.text('Rebuild every row'));
    await wait(tester);
    await tester.tap(find.byTooltip('Add Enamel mug'));
    await wait(tester);
    expect(find.text('built ×2'), findsNWidgets(4));
  });
}
