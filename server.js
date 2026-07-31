const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = Number(process.env.PORT || 8082);
const ordersDir = path.join(root, "data");
const ordersFile = path.join(ordersDir, "orders.jsonl");
const mime = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".svg": "image/svg+xml", ".webmanifest": "application/manifest+json"
};

function json(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 1_000_000) reject(new Error("Sorğu çox böyükdür."));
    });
    req.on("end", () => { try { resolve(JSON.parse(body || "{}")); } catch { reject(new Error("Yanlış məlumat formatı.")); } });
    req.on("error", reject);
  });
}

function validPhone(phone) {
  return /^[+\d][\d\s()-]{7,19}$/.test(String(phone || ""));
}

async function notifySeller(order) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return false;
  const itemLines = order.items.map((item, index) => `${index + 1}. ${item.name}\n${item.qty} ədəd × ${item.price} ₼`).join("\n");
  const text = `🛍 YENİ SİFARİŞ — ${order.id}\n\nMüştəri: ${order.customer.name}\nTelefon: ${order.customer.phone}\nÜnvan: ${order.customer.address}\nÇatdırılma: ${order.delivery === "urgent" ? "Təcili (+10 ₼)" : "Gün ərzində"}\nÖdəniş: ${order.payment === "card" ? "Onlayn kart" : "Çatdırılma zamanı"}\n\n${itemLines}${order.discount ? `\n\nSet endirimi: −${order.discount} ₼` : ""}\n\nCəmi: ${order.total} ₼${order.customer.note ? `\nQeyd: ${order.customer.note}` : ""}`;
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text })
    });
    return response.ok;
  } catch (error) {
    console.error("Satıcı bildirişi göndərilmədi:", error.message);
    return false;
  }
}

async function createOrder(req, res) {
  try {
    const input = await readBody(req);
    const customer = input.customer || {};
    const items = Array.isArray(input.items) ? input.items : [];
    if (!customer.name?.trim() || !validPhone(customer.phone) || !customer.address?.trim() || !items.length) {
      return json(res, 400, { message: "Ad, düzgün telefon nömrəsi, ünvan və səbət məlumatları vacibdir." });
    }
    const payment = input.payment === "card" ? "card" : "cash";
    const delivery = input.delivery === "urgent" ? "urgent" : "standard";
    const discountRate = Number(input.discountRate) === 0.05 ? 0.05 : 0;
    if (payment === "card" && !process.env.PAYMENT_URL) {
      return json(res, 503, { message: "Onlayn kart ödənişi bank inteqrasiyası tamamlandıqdan sonra aktiv olacaq. Hələlik çatdırılma zamanı ödənişi seçin." });
    }
    const cleanItems = items.map(item => ({
      id: Number(item.id), name: String(item.name || "").slice(0, 180),
      price: Math.max(0, Number(item.price) || 0), qty: Math.max(1, Math.min(99, Number(item.qty) || 1))
    }));
    const order = {
      id: `BB-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(), payment, delivery, discountRate,
      customer: {
        name: customer.name.trim().slice(0, 100), phone: customer.phone.trim().slice(0, 30),
        address: customer.address.trim().slice(0, 500), note: String(customer.note || "").trim().slice(0, 500)
      },
      items: cleanItems,
      subtotal: cleanItems.reduce((sum, item) => sum + item.price * item.qty, 0),
      deliveryFee: delivery === "urgent" ? 10 : 0,
      status: "new"
    };
    order.discount = order.subtotal * order.discountRate;
    order.total = order.subtotal - order.discount + order.deliveryFee;
    fs.mkdirSync(ordersDir, { recursive: true });
    fs.appendFileSync(ordersFile, `${JSON.stringify(order)}\n`, { mode: 0o600 });
    const notificationSent = await notifySeller(order);
    const paymentUrl = payment === "card"
      ? `${process.env.PAYMENT_URL}${process.env.PAYMENT_URL.includes("?") ? "&" : "?"}order=${encodeURIComponent(order.id)}&amount=${encodeURIComponent(order.total)}`
      : null;
    return json(res, 201, { orderId: order.id, total: order.total, paymentUrl, notificationSent });
  } catch (error) {
    return json(res, 400, { message: error.message || "Sifariş qəbul edilmədi." });
  }
}

http.createServer((req, res) => {
  const requestPath = decodeURIComponent(req.url.split("?")[0]);
  if (req.method === "POST" && requestPath === "/api/orders") return createOrder(req, res);
  if (requestPath.startsWith("/data/") || requestPath === "/data") {
    res.writeHead(403); return res.end("Forbidden");
  }
  const safePath = requestPath === "/" ? "index.html" : requestPath.replace(/^\/+/, "");
  const filePath = path.join(root, safePath);
  if (!filePath.startsWith(root)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(filePath, (error, data) => {
    if (error) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": mime[path.extname(filePath)] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(data);
  });
}).listen(port, () => console.log(`Beauty Shop Platform: http://localhost:${port}`));
