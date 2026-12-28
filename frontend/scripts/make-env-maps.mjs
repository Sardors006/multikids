// 3D sahnalar yorug‘lik xaritasini oldindan hisoblaydi → public/env/*.bin (StageReady.tsx o‘qiydi). Brauzerda hisoblash sahifani 1 soniyagacha qotirardi.
// Lampalar o‘zgarsa (KidScene / MascotScene dagi Lightformer lar), shu yerda ham o‘zgartirib qayta ishga tushiring. playwright-core va Chrome kerak:
//   node scripts/make-env-maps.mjs node_modules public/env 64
import { chromium } from "playwright-core"; import fs from "node:fs"; import path from "node:path"; import zlib from "node:zlib";
const [, , nm, out, SIZE = "64"] = process.argv; fs.mkdirSync(out, { recursive: true });
const kid = (a, b) => [[2.4, [-2, 5, 4], [7, 4, 1], "#fff"], [1.2, [5, 1, 2], [3, 6, 1], "#fff0e0"], [1, [-5, 0, -2], [3, 6, 1], a]];
const ENV = { "kid-girl": kid("#ffdcec"), "kid-boy": kid("#d6e8ff"), studio: [[2.4, [0, 5, 4], [8, 4, 1], "#fff"], [1.1, [-5, 2, 2], [3, 6, 1], "#cdebd6"], [1.3, [5, 1, -3], [3, 6, 1], "#fde7d0"]] };
const b = await chromium.launch({ channel: "chrome", args: ["--enable-gpu", "--ignore-gpu-blocklist"] }); const p = await b.newPage(); p.on("pageerror", (e) => console.log("PE", e.message)); p.on("console", (m) => console.log("C", m.text().slice(0, 200)));
await p.route("http://bake.test/**", (r) => { const u = new URL(r.request().url()).pathname; u === "/" ? r.fulfill({ contentType: "text/html", body: "<canvas></canvas>" }) : r.fulfill({ contentType: "text/javascript", body: fs.readFileSync(path.join(nm, "three/build", path.basename(u))) }); }); await p.goto("http://bake.test/");
for (const [name, forms] of Object.entries(ENV)) {
  const res = await p.evaluate(async ([forms, size]) => { const T = await import("http://bake.test/three.module.js"); const gl = new T.WebGLRenderer(); const s = new T.Scene();
    for (const [i, pos, sc, col] of forms) { const m = new T.Mesh(new T.PlaneGeometry(), new T.MeshBasicMaterial({ toneMapped: false, side: T.DoubleSide })); m.material.color.set(col).multiplyScalar(i); m.position.set(...pos); m.scale.set(...sc); m.lookAt(0, 0, 0); s.add(m); }
    const f = new T.WebGLCubeRenderTarget(size, { type: T.HalfFloatType }); new T.CubeCamera(0.1, 1000, f).update(gl, s); const rt = new T.PMREMGenerator(gl).fromCubemap(f.texture); const { width: w, height: h } = rt; const px = new Uint16Array(w * h * 4); gl.readRenderTargetPixels(rt, 0, 0, w, h, px); const o = new Uint32Array(w * h); const F = T.DataUtils.fromHalfFloat;
    for (let i = 0; i < o.length; i++) { const c = [0, 1, 2].map((k) => Math.min(65408, Math.max(0, F(px[i * 4 + k]) || 0))); const mx = Math.max(...c); let e = Math.max(-16, Math.floor(Math.log2(mx || 1e-9))) + 16; let d = 2 ** (e - 24); if (Math.floor(mx / d + 0.5) === 512) { e++; d *= 2; } const q = c.map((v) => Math.floor(v / d + 0.5)); o[i] = ((e << 27) | (q[2] << 18) | (q[1] << 9) | q[0]) >>> 0; }
    gl.dispose(); return { w, h, d: [...o] }; }, [forms, +SIZE]);
  const buf = Buffer.from(new Uint32Array(res.d).buffer), gz = zlib.gzipSync(buf, { level: 9 }); fs.writeFileSync(path.join(out, name + ".bin"), gz); console.log(name, res.w, res.h, "xom", buf.length, "siqilgan", gz.length);
} await b.close();
