import 'dart:io';
import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:playground/src/model.dart';
import 'package:playground/src/topics/all.dart';

/// Writes the program of every example, and of a few random settings, to generated/, with a
/// test that runs each one beside its preview. build.mjs then analyzes and runs them, so the
/// code people copy always compiles and looks like what they saw.
void main() {
  test('write the generated programs', () {
    final folder = Directory('generated');
    if (folder.existsSync()) folder.deleteSync(recursive: true);
    Directory('generated/programs').createSync(recursive: true);

    final random = Random(7);
    final imports = StringBuffer();
    final cases = StringBuffer();
    var count = 0;
    for (final topic in topics) {
      final settings = {
        for (final e in topic.examples) e.name: topic.valuesOf(e),
        for (var i = 1; i <= 4; i++) 'random $i': topic.random(random),
      };
      for (final MapEntry(key: name, value: values) in settings.entries) {
        final dark = count.isOdd;
        final id = 'p${count++}';
        File(
          'generated/programs/$id.dart',
        ).writeAsStringSync(topic.source(values, dark: dark, whole: true));
        imports.writeln("import 'programs/$id.dart' as $id;");
        cases.writeln(
          "  check('${topic.id}: $name', '${Place(topic, values).encode()}', "
          'dark: $dark, program: const $id.${topic.ownApp ? 'Example' : 'MyApp'}());',
        );
      }
    }
    File('generated/programs_test.dart').writeAsStringSync('''
import '../tool/compare.dart';
$imports
void main() {
$cases}
''');
  });
}
