/**
 * Cloud Functions — 구해줘 홍여사 (CareService)
 * region: asia-northeast3 (서울)
 */
const { onRequest } = require("firebase-functions/v2/https");
const { sendAlimtalk } = require("./alimtalk");

/**
 * 알림톡 테스트 발송 (HTTP)
 * POST body: { tplKey, phone, recvname?, vars?, button? }
 * 예: curl -X POST <url> -H "Content-Type: application/json" \
 *       -d '{"tplKey":"welcome","phone":"01062149756","vars":{"이름":"행렬"}}'
 */
exports.sendTestAlimtalk = onRequest(
  { region: "asia-northeast3", cors: true },
  async (req, res) => {
    if (req.method !== "POST") {
      res.status(405).json({ error: "POST only" });
      return;
    }
    const { tplKey, phone, recvname, vars, button } = req.body || {};
    if (!tplKey || !phone) {
      res.status(400).json({ error: "tplKey, phone 필수" });
      return;
    }
    try {
      const result = await sendAlimtalk(tplKey, phone, recvname || "테스트", vars || {}, { button });
      res.json({ ok: true, result });
    } catch (err) {
      console.error("sendTestAlimtalk error:", err.message);
      res.status(500).json({ ok: false, error: err.message });
    }
  }
);
