// King SDK 1.3 — Unity WebGL plugin. Put this file in Assets/Plugins/WebGL/
// (with KingGame.cs anywhere under Assets/). Loads the SDK by itself if the
// page template does not include it.
var KingGameLib = {
  $KG: {
    str: function (s) {
      s = s === undefined || s === null ? '' : String(s);
      var n = lengthBytesUTF8(s) + 1;
      var buf = _malloc(n);
      stringToUTF8(s, buf, n);
      return buf;
    },
    api: function () {
      if (!window.KingGame && !window.__kgLoading) {
        window.__kgLoading = true;
        var el = document.createElement('script');
        el.src = 'https://kinggame.dpdns.org/sdk/king-sdk.js';
        document.head.appendChild(el);
      }
      return window.KingGame && window.KingGame.request ? window.KingGame : null;
    }
  },
  KG_Init: function () { KG.api(); },
  KG_Call: function (method, args) {
    var k = KG.api();
    return k && k.call(UTF8ToString(method), UTF8ToString(args)) ? 1 : 0;
  },
  KG_Request: function (type, payload) {
    var k = KG.api();
    return KG.str(k ? k.request(UTF8ToString(type), UTF8ToString(payload)) : '');
  },
  KG_Poll: function (id) {
    var k = KG.api();
    return KG.str(k ? k.poll(UTF8ToString(id)) : '');
  },
  KG_NextEvent: function () {
    var k = KG.api();
    return KG.str(k ? k.nextEvent() : '');
  },
  KG_State: function () {
    var k = KG.api();
    return KG.str(k ? k.state() : '');
  }
};
autoAddDeps(KingGameLib, '$KG');
mergeInto(LibraryManager.library, KingGameLib);
