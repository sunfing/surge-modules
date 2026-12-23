/**
 * PowerBee Token Capture for Surge iOS
 * 在打开蜂电「电表管理」微信小程序时自动捕获最新 Token，
 * 仅在 Token 变化时弹出通知，点击通知即可复制 `/settoken <token>` 到剪贴板。
 */

(() => {
  try {
    if (typeof $request === "undefined" || !$request || !$request.headers) {
      return $done({});
    }

    const headers = $request.headers;
    let token = "";
    let uid = "";

    for (const key of Object.keys(headers)) {
      const lower = key.toLowerCase();
      if (lower === "token") {
        token = String(headers[key] || "").trim();
      } else if (lower === "uid") {
        uid = String(headers[key] || "").trim();
      }
    }

    if (!token) {
      return $done({});
    }

    const STORE_TOKEN_KEY = "powerbee_last_token";
    const STORE_UID_KEY = "powerbee_last_uid";
    const lastToken = ($persistentStore.read(STORE_TOKEN_KEY) || "").trim();

    if (token !== lastToken) {
      $persistentStore.write(token, STORE_TOKEN_KEY);
      if (uid) {
        $persistentStore.write(uid, STORE_UID_KEY);
      }

      const tail = token.length > 6 ? token.slice(-6) : token;
      const command = `/settoken ${token}`;

      $notification.post(
        "⚡ 蜂电 Token 已更新",
        "点击通知复制 /settoken 指令",
        `已捕获新 Token（尾号 ...${tail}），粘贴发送到 Telegram Bot 即可热更新。`,
        {
          action: "clipboard",
          text: command,
        }
      );
      console.log(`[PowerBee] Captured new token (tail=${tail})`);
    }
  } catch (err) {
    console.log(`[PowerBee] Capture error: ${err}`);
  }

  $done({});
})();
