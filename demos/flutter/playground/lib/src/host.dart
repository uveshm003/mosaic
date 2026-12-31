/// The page around the playground: the Lab embeds it, but it also runs on its own.
library;

export 'host_stub.dart' if (dart.library.js_interop) 'host_web.dart';
