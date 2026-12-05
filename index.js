(function (exports) {
  const { registerCommand } = vendetta.commands;
  const { findByProps } = vendetta.metro;
  let unregister;

  exports.onLoad = () => {
    unregister = registerCommand({
      name: "probe",
      displayName: "probe",
      description: "List recording and capture tools in Discord",
      displayDescription: "List recording and capture tools in Discord",
      applicationId: "-1",
      inputType: 1,
      type: 1,
      options: [],
      execute: () => {
        try {
          const RN = vendetta.metro.common.ReactNative;
          const nm = RN.NativeModules || {};
          const keys = Object.keys(nm).filter(k => /record|capture|screen|shot|camera|media|photo|video/i.test(k));
          const found = [];
          for (const k of keys) {
            let fns = [];
            try {
              fns = Object.keys(nm[k] || {}).filter(f => /record|capture|screen|shot|save|start|stop/i.test(f));
            } catch (_) {}
            found.push(k + (fns.length ? ": " + fns.join(", ") : ""));
          }
          const vs = findByProps("captureScreen") ? "captureScreen: موجود" : "captureScreen: مو موجود";
          return { content: vs + "\n" + (found.join("\n") || "ما لقيت أدوات مشابهة") };
        } catch (e) {
          return { content: "خطأ: " + e.message };
        }
      },
    });
  };

  exports.onUnload = () => unregister && unregister();
  return exports;
})({});
