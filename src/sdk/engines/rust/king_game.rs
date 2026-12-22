//! King SDK 1.3 — Rust (wasm-bindgen: Bevy, macroquad via wasm-bindgen, plain web-sys…).
//! Cargo.toml: wasm-bindgen = "0.2". Add the SDK to your index.html:
//! <script src="https://kinggame.dpdns.org/sdk/king-sdk.js"></script>
//!
//!   king_game::score(120);
//!   let id = king_game::request("save", r#"{"data":{"best":120}}"#);
//!   // each frame: let answer = king_game::poll(&id); if !answer.is_empty() { /* JSON */ }
//!   while let Some(ev) = king_game::next_event() { /* {"type":"pause"} … */ }
//! Outside King Game (or before the SDK loads) every call is a safe no-op.
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
extern "C" {
    #[wasm_bindgen(catch, js_namespace = KingGame, js_name = call)]
    fn kg_call(method: &str, args_json: &str) -> Result<bool, JsValue>;
    #[wasm_bindgen(catch, js_namespace = KingGame, js_name = request)]
    fn kg_request(kind: &str, payload_json: &str) -> Result<String, JsValue>;
    #[wasm_bindgen(catch, js_namespace = KingGame, js_name = poll)]
    fn kg_poll(id: &str) -> Result<String, JsValue>;
    #[wasm_bindgen(catch, js_namespace = KingGame, js_name = nextEvent)]
    fn kg_next_event() -> Result<String, JsValue>;
    #[wasm_bindgen(catch, js_namespace = KingGame, js_name = state)]
    fn kg_state() -> Result<String, JsValue>;
}

pub fn call(method: &str, args_json: &str) -> bool { kg_call(method, args_json).unwrap_or(false) }
pub fn score(points: i64) { call("score", &points.to_string()); }
pub fn game_over(points: i64) { call("gameOver", &points.to_string()); }
pub fn toast(text: &str) { call("toast", &format!("{:?}", text)); }
pub fn exit() { call("exit", ""); }
/// "save" | "load" | "loadText" | "leaderboard" | "unlock" | "achievements" → request id ("" off-platform)
pub fn request(kind: &str, payload_json: &str) -> String { kg_request(kind, payload_json).unwrap_or_default() }
/// "" while waiting, then the JSON answer (once)
pub fn poll(id: &str) -> String { kg_poll(id).unwrap_or_default() }
pub fn next_event() -> Option<String> { kg_next_event().ok().filter(|s| !s.is_empty()) }
pub fn state() -> String { kg_state().unwrap_or_default() }
