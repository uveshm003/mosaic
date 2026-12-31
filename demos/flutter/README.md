# Flutter demos

Flutter web apps embedded in the Flutter portfolio's Lab, each loaded only when the visitor opens it.

- `demo_kit/`: the shared theme (the site's colours, bundled Inter and JetBrains Mono), the adaptive shell and layout helpers.
- `playground/`: the Lab's playground. Each topic in `lib/src/topics` has its options, examples, a preview and the Dart for it. `demos:check` compiles the code of every example and compares its picture with the preview, so the two can't drift apart.
- One folder per demo. Its `web/flutter_bootstrap.js` points the engine and its default font at the shared copies in `../engine/` from the demo's base href (`/demos/engine/` on the Flutter site), so the demos make no requests to Google.

```sh
pnpm demos:check   # pub get, analyze and test every package
pnpm demos:build   # build every demo into apps/flutter/public/demos/<slug>/ (git-ignored)
node demos/flutter/build.mjs rebase <dir> /flutter/demos   # a copy served under another prefix
```

To add a topic to the playground: write a `Topic` in `lib/src/topics` and list it in `all.dart`. The tests cover it from there.

To add a demo: create it here with `demo_kit` as a path dependency, copy `web/index.html` and `web/flutter_bootstrap.js` from `dashboard`, add it to `apps/flutter/src/lib/lab.ts`, and save a 1024×768 screenshot as `apps/flutter/public/posters/<slug>.webp`.

The Flutter version is pinned in `.github/workflows/ci.yml` and `deploy.yml`. If an upgrade changes the engine's default font, the build names the file to add to `engine-fonts/`.
