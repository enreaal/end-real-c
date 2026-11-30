const crypto = require('node:crypto');
module.exports = (req,res) => {
res.setHeader('Cache-Control','private, no-store'); res.setHeader('X-Robots-Tag','noindex, nofollow, noarchive'); res.setHeader('Referrer-Policy','no-referrer');
const key=process.env.PACK_KEY; const supplied=String(req.query.key||'');
if(!key || supplied.length!==key.length || !crypto.timingSafeEqual(Buffer.from(supplied),Buffer.from(key))) return res.status(404).end('Not Found');
const art=process.env.PACK_ART; if(!art) return res.status(503).end('Unavailable');
res.setHeader('Content-Type','image/jpeg'); return res.end(Buffer.from(art,'base64'));
};