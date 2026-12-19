/* King SDK 1.3 — C / C++ with Emscripten (raylib, SDL, sokol, Godot-less C++ engines…).
 * #include "king_game.h" and build with emcc (any recent version). Add the SDK to your
 * shell HTML: <script src="https://kinggame.dpdns.org/sdk/king-sdk.js"></script>
 * Strings returned by kg_request / kg_poll / kg_next_event / kg_state must be free()d.
 *
 *   kg_score(points);  kg_game_over(points);
 *   char *id = kg_request("save", "{\"data\":{\"best\":120}}");
 *   ... every frame: char *r = kg_poll(id); if (r[0]) { / * JSON answer * / } free(r);
 *   char *e = kg_next_event();  // "" or {"type":"pause"} …  free(e);
 */
#ifndef KING_GAME_H
#define KING_GAME_H
#include <stdio.h>
#include <stdlib.h>
#include <emscripten.h>

EM_JS(int, kg_call, (const char *method, const char *args_json), {
  var k = window.KingGame;
  return k && k.call && k.call(UTF8ToString(method), UTF8ToString(args_json)) ? 1 : 0;
});
EM_JS(char *, kg_request, (const char *type, const char *payload_json), {
  var k = window.KingGame;
  return stringToNewUTF8(k && k.request ? k.request(UTF8ToString(type), UTF8ToString(payload_json)) : '');
});
EM_JS(char *, kg_poll, (const char *id), {
  var k = window.KingGame;
  return stringToNewUTF8(k && k.poll ? k.poll(UTF8ToString(id)) : '');
});
EM_JS(char *, kg_next_event, (void), {
  var k = window.KingGame;
  return stringToNewUTF8(k && k.nextEvent ? k.nextEvent() : '');
});
EM_JS(char *, kg_state, (void), {
  var k = window.KingGame;
  return stringToNewUTF8(k && k.state ? k.state() : '');
});

static inline void kg_score(long long points) { char b[32]; snprintf(b, sizeof b, "%lld", points); kg_call("score", b); }
static inline void kg_game_over(long long points) { char b[32]; snprintf(b, sizeof b, "%lld", points); kg_call("gameOver", b); }
static inline void kg_exit(void) { kg_call("exit", ""); }

#endif
