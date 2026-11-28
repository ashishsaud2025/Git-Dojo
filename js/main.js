/**
 * js/main.js
 * Start-up, in this order: load the first drill, wrap draw()/sel() so the chrome
 * refreshes, paint the chrome, load the icon font, then attach the dialog behaviour.
 * Keep it last.
 */

load(1);
{
  const _s = sel;
  sel = function() {
    _s();
    chrome();
  };
  const _d = draw;
  draw = function() {
    _d();
    chrome();
  };
}
chrome();
try {
  document.fonts.load('16px "Material Symbols Outlined"', "terminal").then((f) => {
    if (f && f.length) document.documentElement.classList.add("icf");
  }).catch(() => {
  });
} catch (e) {
}
initDialogs();
