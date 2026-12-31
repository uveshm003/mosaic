{{flutter_js}}
{{flutter_build_config}}

// Every demo shares one copy of the engine and its default font, served next to the demos:
// ../engine/ from the demo's base href, so the demos work under any prefix. A full URL, since
// Flutter reads a bare path as an asset and puts assets/ in front of it.
const engine = new URL('../engine/', document.baseURI).href
_flutter.loader.load({
  config: {
    canvasKitBaseUrl: engine,
    fontFallbackBaseUrl: `${engine}fonts/`,
  },
})
