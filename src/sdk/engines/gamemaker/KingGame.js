// King SDK 1.3 — GameMaker (HTML5 export). Create an Extension, add this file,
// and add each function below with the same name (arguments and return: string,
// except KG_call which returns a real). Then use the scripts in KingGame.gml.
function kg__api() {
  if (!window.KingGame && !window.__kgLoading) {
    window.__kgLoading = true;
    var s = document.createElement('script');
    s.src = 'https://kinggame.dpdns.org/sdk/king-sdk.js';
    document.head.appendChild(s);
  }
  return window.KingGame && window.KingGame.request ? window.KingGame : null;
}
function KG_init() { kg__api(); return 1; }
function KG_call(method, argsJson) { var k = kg__api(); return k && k.call(String(method), String(argsJson || '')) ? 1 : 0; }
function KG_request(type, payloadJson) { var k = kg__api(); return k ? k.request(String(type), String(payloadJson || '')) : ''; }
function KG_poll(id) { var k = kg__api(); return k ? k.poll(String(id)) : ''; }
function KG_next_event() { var k = kg__api(); return k ? k.nextEvent() : ''; }
function KG_state() { var k = kg__api(); return k ? k.state() : ''; }
