// King SDK 1.3 — Unity (C#). Needs KingGame.jslib in Assets/Plugins/WebGL/.
// Build: File > Build Settings > WebGL. In the editor every call is a safe no-op.
//
//   KingGame.Score(points);
//   KingGame.GameOver(points);
//   KingGame.Save(JsonUtility.ToJson(progress), ok => Debug.Log(ok));
//   KingGame.Load(json => progress = JsonUtility.FromJson<Progress>(json));
//   KingGame.GetLeaderboard(10, rows => { foreach (var r in rows) Debug.Log(r.name + " " + r.score); });
//   KingGame.Unlock("first-win", "First win!");
//   KingGame.OnPause += () => Time.timeScale = 0;   KingGame.OnResume += () => Time.timeScale = 1;
//   KingGame.OnMute += muted => AudioListener.volume = muted ? 0 : 1;
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using UnityEngine;

public static class KingGame
{
    [Serializable] public class Player { public string name; public bool signedIn; }
    [Serializable] public class Row { public int rank; public string name; public long score; public bool you; }
    [Serializable] public class Achievement { public string key; public string title; public string at; }
    [Serializable] class State { public string version; public bool connected; public Player player; public bool paused; public bool muted; public string locale; public string gameId; }
    [Serializable] class Ev { public string type; public bool muted; }
    [Serializable] class SaveResult { public bool ok; public string error; }
    [Serializable] class TextResult { public string text; }
    [Serializable] class Rows { public Row[] rows; }
    [Serializable] class UnlockResult { public bool isNew; }
    [Serializable] class AchList { public Achievement[] list; }
    [Serializable] class SavePayload { public string data; }
    [Serializable] class LimitPayload { public int limit; }
    [Serializable] class UnlockPayload { public string key; public string title; }

    public static event Action OnPause;
    public static event Action OnResume;
    public static event Action<bool> OnMute;
    public static event Action<Player> OnPlayer;

#if UNITY_WEBGL && !UNITY_EDITOR
    [DllImport("__Internal")] static extern void KG_Init();
    [DllImport("__Internal")] static extern int KG_Call(string method, string args);
    [DllImport("__Internal")] static extern string KG_Request(string type, string payload);
    [DllImport("__Internal")] static extern string KG_Poll(string id);
    [DllImport("__Internal")] static extern string KG_NextEvent();
    [DllImport("__Internal")] static extern string KG_State();
#else
    static void KG_Init() { }
    static int KG_Call(string m, string a) { return 0; }
    static string KG_Request(string t, string p) { return ""; }
    static string KG_Poll(string id) { return ""; }
    static string KG_NextEvent() { return ""; }
    static string KG_State() { return ""; }
#endif

    // ---- one-way calls ----
    public static void Score(long points) { Call("score", points.ToString()); }
    public static void GameOver(long points) { Call("gameOver", points.ToString()); }
    public static void Toast(string text) { Call("toast", Quote(text)); }
    public static void Exit() { Call("exit", ""); }
    public static void Haptic(int ms = 12) { Call("haptic", ms.ToString()); }
    public static void RequestFullscreen() { Call("requestFullscreen", ""); }

    // ---- state ----
    public static Player CurrentPlayer { get { var s = ReadState(); return s != null ? s.player : null; } }
    public static bool IsMuted { get { var s = ReadState(); return s != null && s.muted; } }
    public static bool IsConnected { get { var s = ReadState(); return s != null && s.connected; } }

    // ---- requests with answers ----
    public static void Save(string json, Action<bool> done = null)
    {
        Ask("save", JsonUtility.ToJson(new SavePayload { data = json }), r => { if (done != null) done(r != null && JsonUtility.FromJson<SaveResult>(r).ok); });
    }
    public static void Load(Action<string> done)
    {
        Ask("loadText", "", r => done(r == null ? "" : JsonUtility.FromJson<TextResult>(r).text ?? ""));
    }
    public static void GetLeaderboard(int limit, Action<Row[]> done)
    {
        Ask("leaderboard", JsonUtility.ToJson(new LimitPayload { limit = limit }), r => done(r == null ? new Row[0] : (JsonUtility.FromJson<Rows>(r).rows ?? new Row[0])));
    }
    public static void Unlock(string key, string title, Action<bool> done = null)
    {
        Ask("unlock", JsonUtility.ToJson(new UnlockPayload { key = key, title = title }), r => { if (done != null) done(r != null && JsonUtility.FromJson<UnlockResult>(r).isNew); });
    }
    public static void GetAchievements(Action<Achievement[]> done)
    {
        Ask("achievements", "", r => done(r == null ? new Achievement[0] : (JsonUtility.FromJson<AchList>(r).list ?? new Achievement[0])));
    }

    // ---- plumbing ----
    static void Call(string method, string args) { Runner.Ensure(); KG_Call(method, args); }
    static string Quote(string s) { return "\"" + (s ?? "").Replace("\\", "\\\\").Replace("\"", "\\\"").Replace("\n", "\\n") + "\""; }
    static State ReadState() { var s = KG_State(); return string.IsNullOrEmpty(s) ? null : JsonUtility.FromJson<State>(s); }

    static void Ask(string type, string payload, Action<string> done)
    {
        Runner.Ensure();
        var id = KG_Request(type, payload);
        if (string.IsNullOrEmpty(id)) { done(null); return; }   // not inside King Game (or the editor)
        Runner.Pending[id] = new KeyValuePair<float, Action<string>>(Time.realtimeSinceStartup + 10f, done);
    }

    class Runner : MonoBehaviour
    {
        public static readonly Dictionary<string, KeyValuePair<float, Action<string>>> Pending = new Dictionary<string, KeyValuePair<float, Action<string>>>();
        static Runner instance;
        static readonly List<string> scratch = new List<string>();

        public static void Ensure()
        {
            if (instance != null) return;
            KG_Init();
            var go = new GameObject("KingGameRunner");
            DontDestroyOnLoad(go);
            go.hideFlags = HideFlags.HideAndDontSave;
            instance = go.AddComponent<Runner>();
        }

        void Update()
        {
            scratch.Clear();
            scratch.AddRange(Pending.Keys);
            foreach (var id in scratch)
            {
                var r = KG_Poll(id);
                var entry = Pending[id];
                if (!string.IsNullOrEmpty(r)) { Pending.Remove(id); entry.Value(r); }
                else if (Time.realtimeSinceStartup > entry.Key) { Pending.Remove(id); entry.Value(null); }
            }
            for (var i = 0; i < 10; i++)
            {
                var e = KG_NextEvent();
                if (string.IsNullOrEmpty(e)) break;
                var ev = JsonUtility.FromJson<Ev>(e);
                switch (ev.type)
                {
                    case "pause": if (OnPause != null) OnPause(); break;
                    case "resume": if (OnResume != null) OnResume(); break;
                    case "mute": if (OnMute != null) OnMute(ev.muted); break;
                    case "player": case "connect": if (OnPlayer != null) OnPlayer(CurrentPlayer); break;
                }
            }
        }
    }

    [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
    static void Boot() { Runner.Ensure(); }
}
