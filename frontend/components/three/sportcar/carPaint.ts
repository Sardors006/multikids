import * as THREE from "three";

// Mashina kuzovi uchun bitta MeshPhysicalMaterial + shader ilgagi (onBeforeCompile).
// Model bitta birlashgan mesh — qismlari (oyna, g‘ildirak) alohida emas, shuning uchun hududlarni lokal koordinata
// (vLocalPos) va normal (vLocalNormal) bo‘yicha aniqlaymiz:
//  • uPaint 0 → 1: oddiy mat oq (#eef0f2, roughness 0.82, metalness 0) → asl teksturalar + lak qatlami
//  • uGlass 0 → 1: kabina oynalari (yon, old, orqa) qoraytirilgan yaltiroq shishaga aylanadi
//  • uStripeOn: asl teksturadagi qoramtir sport chiziqlarni tanlangan rangga bo‘yaydi
//  • uCutWing: modelning o‘z orqa qanotini yashiradi (8-bosqichda o‘rniga GT qanot qo‘yiladi)

export type CarPaintUniforms = {
  uPaint: { value: number };
  uGlass: { value: number };
  uStripeOn: { value: number };
  uStripeColor: { value: THREE.Color };
  uFrontZ: { value: number };
  uCutWing: { value: number };
  uBaseColor: { value: THREE.Color };
  uGlassColor: { value: THREE.Color };
  uHideWheels: { value: number };
};

export function createCarPaint(orig: THREE.MeshStandardMaterial) {
  const uniforms: CarPaintUniforms = {
    uPaint: { value: 0 },
    uGlass: { value: 0 },
    uStripeOn: { value: 0 },
    uStripeColor: { value: new THREE.Color("#2563eb") },
    uFrontZ: { value: 1 },
    uCutWing: { value: 1 },
    uBaseColor: { value: new THREE.Color("#eef0f2") },
    uGlassColor: { value: new THREE.Color("#0b1220") },
    uHideWheels: { value: 0 },
  };

  const material = new THREE.MeshPhysicalMaterial({
    map: orig.map,
    normalMap: orig.normalMap,
    roughnessMap: orig.roughnessMap,
    metalnessMap: orig.metalnessMap,
    // Faktorlar 1 — shunda shader ichida teksturaning asl qiymatlari olinadi
    roughness: 1,
    metalness: 1,
    // Lak qatlami shader ichida uPaint/uGlass bilan boshqariladi (define yoqilishi uchun > 0)
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    envMapIntensity: 0.95,
  });
  material.normalScale.set(0, 0);
  material.userData.uniforms = uniforms;

  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace("void main() {", "varying vec3 vLocalPos;\nvarying vec3 vLocalNormal;\nvoid main() {")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\n\tvLocalPos = position;\n\tvLocalNormal = normal;");

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "void main() {",
        /* glsl */ `
uniform float uPaint;
uniform float uGlass;
uniform float uStripeOn;
uniform vec3 uStripeColor;
uniform float uFrontZ;
uniform float uCutWing;
uniform vec3 uBaseColor;
uniform vec3 uGlassColor;
uniform float uHideWheels;
varying vec3 vLocalPos;

// Purkagich effekti: p 0→1 bo‘lganda chegara oldindan (z=+0.6) orqaga (z=−0.65) yuradi
float carSweepEdge(float p) { return 0.6 - p * 1.25; }
float carSweep(float p, float zf) { float e = carSweepEdge(p); return smoothstep(e - 0.025, e + 0.025, zf); }
float carSweepBand(float p, float zf) { float on = step(0.002, p) * step(p, 0.998); float x = (zf - carSweepEdge(p)) / 0.018; return on * exp(-x * x); }
float carHash(vec3 p) { return fract(sin(dot(floor(p * 420.0), vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
varying vec3 vLocalNormal;

// Kabina oynalari: kapot (y≈0.195) dan yuqorida, kabina oralig‘ida, tomning tekis yuzasidan tashqari.
float carGlassMask() {
  float zf = vLocalPos.z * uFrontZ;
  float ny = normalize(vLocalNormal).y;
  // Tashqi oyna ramkalari: kapotdan yuqorida, kabina oralig‘ida, tomning tekis yuzasidan tashqari
  float outer = smoothstep(0.196, 0.207, vLocalPos.y);
  outer *= smoothstep(-0.272, -0.245, zf) * (1.0 - smoothstep(0.02, 0.05, zf));
  outer *= 1.0 - smoothstep(0.8, 0.9, abs(ny));
  // Modelda oyna o‘rnida teshik bor — salon ichini qoraytiramiz, tashqaridan qora shisha bo‘lib ko‘rinadi
  float inner = (1.0 - smoothstep(0.17, 0.178, abs(vLocalPos.x)))
    * smoothstep(0.115, 0.13, vLocalPos.y)
    * (1.0 - smoothstep(0.258, 0.264, vLocalPos.y))
    * smoothstep(-0.25, -0.235, zf) * (1.0 - smoothstep(0.045, 0.06, zf));
  // Tom — qora kontrast panel (butun tom bir tekis, chetlari yumshoq)
  float roof = smoothstep(0.236, 0.244, vLocalPos.y) * smoothstep(0.5, 0.7, ny)
    * smoothstep(-0.25, -0.232, zf) * (1.0 - smoothstep(-0.03, -0.012, zf))
    * (1.0 - smoothstep(0.165, 0.18, abs(vLocalPos.x)));
  return max(max(outer, inner), roof);
}
void main() {`,
      )
      .replace(
        "#include <clipping_planes_fragment>",
        /* glsl */ `#include <clipping_planes_fragment>
  {
    float zf = vLocalPos.z * uFrontZ;
    float wingTop = abs(vLocalPos.x) > 0.185 ? 0.203 : 0.217;
    // Asl qanot zarrachalarga sochilib yo‘qoladi (uCutWing 0→1), qaytganda zarrachalardan yig‘iladi
    if (zf < -0.372 && vLocalPos.y > wingTop && carHash(vLocalPos) < uCutWing) discard;
    // Asl g‘ildiraklar yashiriladi — o‘rniga kod bilan yasalgan, yechib-taqiladigan g‘ildiraklar
    if (uHideWheels > 0.5 && abs(vLocalPos.x) > 0.14 && length(vec2(vLocalPos.y - 0.075, abs(zf) - 0.275)) < 0.079) discard;
  }`,
      )
      .replace(
        "#include <map_fragment>",
        /* glsl */ `#include <map_fragment>
  vec3 carTex = diffuseColor.rgb;
  float carLum = dot(carTex, vec3(0.299, 0.587, 0.114));
  // Asl teksturadagi qoramtir sport chiziqlar: boshida kuzov rangiga bo‘yaladi (oddiy mashina),
  // tuningda (uStripeOn) old tomondan orqaga ko‘k rangga purkaladi
  float carStripe = (1.0 - smoothstep(0.16, 0.3, carLum))
    // Burun qismida chiziq pastroq va qiyaroq tushadi (panjara y < 0.1 tegilmaydi)
    * (vLocalPos.z * uFrontZ > 0.35 ? smoothstep(0.102, 0.112, vLocalPos.y) * smoothstep(0.25, 0.45, normalize(vLocalNormal).y)
                                     : smoothstep(0.155, 0.17, vLocalPos.y) * smoothstep(0.5, 0.7, normalize(vLocalNormal).y))
    * (1.0 - smoothstep(0.1, 0.12, abs(vLocalPos.x)));
  float carZf = vLocalPos.z * uFrontZ;
  float carStripeBand = carStripe * carSweepBand(uStripeOn, carZf);
  vec3 carBodyWhite = vec3(0.78, 0.79, 0.81);
  carTex = mix(carTex, mix(carBodyWhite, uStripeColor * 0.85, carSweep(uStripeOn, carZf)), carStripe);
  float carGM = carGlassMask();
  float carG = carGM * carSweep(uGlass, carZf);
  float carGlassBand = carGM * carSweepBand(uGlass, carZf);
  float carWingBand = 0.0;
  {
    float wingTop = abs(vLocalPos.x) > 0.185 ? 0.203 : 0.217;
    float h = carHash(vLocalPos);
    float inWing = step(carZf, -0.372) * step(wingTop, vLocalPos.y);
    carWingBand = inWing * step(0.002, uCutWing) * step(uCutWing, 0.998) * step(h, uCutWing + 0.09);
  }
  diffuseColor.rgb = mix(mix(uBaseColor, carTex, uPaint), uGlassColor, carG);`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        "#include <emissivemap_fragment>\n  totalEmissiveRadiance += vec3(0.55, 0.85, 1.6) * carGlassBand * 2.5 + uStripeColor * carStripeBand * 3.0 + vec3(1.6, 0.9, 0.35) * carWingBand * 2.0;",
      )
      .replace(
        "#include <roughnessmap_fragment>",
        "#include <roughnessmap_fragment>\n  roughnessFactor = mix(mix(0.82, max(roughnessFactor, 0.22), uPaint), 0.18, carG);",
      )
      .replace(
        "#include <metalnessmap_fragment>",
        "#include <metalnessmap_fragment>\n  metalnessFactor = mix(mix(0.0, metalnessFactor * 0.35, uPaint), 0.25, carG);",
      )
      .replace(
        "#include <lights_physical_fragment>",
        "#include <lights_physical_fragment>\n  #ifdef USE_CLEARCOAT\n  material.clearcoat *= max(uPaint, carG * 0.55);\n  #endif",
      );
  };
  material.customProgramCacheKey = () => "multikids-car-paint-v8";
  return { material, uniforms };
}
