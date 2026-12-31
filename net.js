// يربط الغرف عن طريق Firebase Realtime Database، بنفس الدوال اللي تستعملها اللعبة.
// rooms/<الكود>/<اللاعب> = حالة اللاعب. اللاعب يتمسح بروحه لو انقطع. المضيف يتعلّم "off" بس،
// لأنه عادة يطلع لثواني باش يبعت الكود في الواتساب ويرجع.
(() => {
  const url = window.LIBYA_DB || "";
  if (!url || !window.firebase) return;
  const AWAY = 5 * 60 * 1000; // المضيف الغايب أكثر من هذا يعتبر خرج
  let db, offset = 0;
  const open = () => {
    if (!db) {
      db = firebase.initializeApp({ databaseURL: url }).database();
      db.ref(".info/serverTimeOffset").on("value", s => { offset = s.val() || 0; });
    }
    return db;
  };
  const within = (promise, ms) => Promise.race([promise, new Promise((_, no) => setTimeout(() => no({ code: "upstream_error" }), ms))]);

  async function join(name) {
    const code = name.replace(/\D/g, ""), room = open().ref("rooms/" + code), me = room.push(), live = db.ref(".info/connected");
    let mine = null, others = [], left = false, online = false, seen;
    const peerHandlers = new Set(), lineHandlers = new Set();
    const self = () => ({ peer: me.key, kind: "viewer", isMe: true, sameTab: true, presence: { ...mine } });
    const peers = () => [self(), ...others.filter(p => !p.presence.off || Date.now() + offset - p.presence.off < AWAY)];
    const tell = () => setTimeout(() => !left && peerHandlers.forEach(h => h({ peers: peers() })), 0);
    const push = () => me.set(mine);

    const onRoom = snap => {
      others = Object.entries(snap.val() || {}).filter(([k, v]) => k !== me.key && v && typeof v === "object")
        .map(([k, v]) => ({ peer: k, kind: "viewer", isMe: false, sameTab: false, presence: v }));
      seen?.(); tell();
    };
    const onLine = snap => {
      online = snap.val() === true;
      if (online && mine) push().then(guard).catch(() => {}); // بعد كل رجوع للاتصال نعاودوا ننشروا حالتنا
      lineHandlers.forEach(h => h(online));
    };
    const guard = () => mine.host ? me.onDisconnect().update({ off: firebase.database.ServerValue.TIMESTAMP }) : me.onDisconnect().remove();

    const first = new Promise(ok => { seen = ok; });
    live.on("value", onLine);
    room.on("value", onRoom, () => {});
    const stop = () => { left = true; live.off("value", onLine); room.off("value", onRoom); peerHandlers.clear(); lineHandlers.clear(); };
    try { await within(first, 12000); } catch (e) { stop(); throw e; }

    return {
      name, peers,
      connected: () => online,
      async presence(patch) {
        if (left) throw { code: "invalid_argument" };
        const fresh = !mine;
        mine = { ...mine, ...patch };
        for (const k in mine) if (mine[k] === null) delete mine[k];
        tell();
        await within(push(), 10000);
        if (fresh) await within(guard(), 10000); // بعد الكتابة، لأن قواعد الحماية ترفضه على لاعب مش موجود
      },
      onPeers(h) { peerHandlers.add(h); tell(); return () => peerHandlers.delete(h); },
      onConnection(h) { lineHandlers.add(h); setTimeout(() => lineHandlers.has(h) && h(online), 0); return () => lineHandlers.delete(h); },
      async leave() { if (left) return; stop(); await me.onDisconnect().cancel(); await me.remove(); }
    };
  }
  window.libyaRoom = { join };
})();
