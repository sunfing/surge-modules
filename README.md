# surge-modules

个人自用 Surge iOS 模块与脚本合集（零硬编码个人凭证）。

## 模块列表

### 1. PowerBee Token Capture（蜂电 Token 自动捕获）

在打开蜂电「电表管理」微信小程序时，仅对 `im.zg118.com` 进行 MITM 并捕获最新 `token`。当 `token` 发生变化时弹出 iOS 通知，点击通知即可自动复制 `/settoken <token>` 到剪贴板，粘贴发送给 Telegram Bot 完成热更新。

- **模块订阅链接**：
  ```text
  https://raw.githubusercontent.com/sunfing/surge-modules/main/modules/powerbee-token.sgmodule
  ```
- **前置要求**：
  1. Surge 已开启 **MitM** 且 CA 证书已在系统「证书信任设置」中信任。
  2. Surge 已开启 **脚本** 开关。
- **隐私说明**：仅将捕获到的 `token` 保存在本机 Surge `$persistentStore` 中用于去重，不上传任何第三方服务器。
