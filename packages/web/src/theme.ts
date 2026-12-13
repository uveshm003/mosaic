/**
 * Runs in <head> before the page paints, so a saved or system dark theme never flashes light.
 * A saved choice wins; without one the page follows the visitor's setting.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}})()`
