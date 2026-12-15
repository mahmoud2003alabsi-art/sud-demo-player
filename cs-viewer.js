/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Fr = "attached", il = "detached";
const he = "srgb", ii = "srgb-linear", hs = "linear", ee = "srgb";
const Or = "300 es";
class ai {
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    const n = this._listeners;
    n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e);
  }
  hasEventListener(t, e) {
    if (this._listeners === void 0) return !1;
    const n = this._listeners;
    return n[t] !== void 0 && n[t].indexOf(e) !== -1;
  }
  removeEventListener(t, e) {
    if (this._listeners === void 0) return;
    const i = this._listeners[t];
    if (i !== void 0) {
      const r = i.indexOf(e);
      r !== -1 && i.splice(r, 1);
    }
  }
  dispatchEvent(t) {
    if (this._listeners === void 0) return;
    const n = this._listeners[t.type];
    if (n !== void 0) {
      t.target = this;
      const i = n.slice(0);
      for (let r = 0, a = i.length; r < a; r++)
        i[r].call(this, t);
      t.target = null;
    }
  }
}
const Se = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
let Br = 1234567;
const Si = Math.PI / 180, wi = 180 / Math.PI;
function Ze() {
  const s = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Se[s & 255] + Se[s >> 8 & 255] + Se[s >> 16 & 255] + Se[s >> 24 & 255] + "-" + Se[t & 255] + Se[t >> 8 & 255] + "-" + Se[t >> 16 & 15 | 64] + Se[t >> 24 & 255] + "-" + Se[e & 63 | 128] + Se[e >> 8 & 255] + "-" + Se[e >> 16 & 255] + Se[e >> 24 & 255] + Se[n & 255] + Se[n >> 8 & 255] + Se[n >> 16 & 255] + Se[n >> 24 & 255]).toLowerCase();
}
function Ot(s, t, e) {
  return Math.max(t, Math.min(e, s));
}
function pr(s, t) {
  return (s % t + t) % t;
}
function sl(s, t, e, n, i) {
  return n + (s - t) * (i - n) / (e - t);
}
function rl(s, t, e) {
  return s !== t ? (e - s) / (t - s) : 0;
}
function Mi(s, t, e) {
  return (1 - e) * s + e * t;
}
function al(s, t, e, n) {
  return Mi(s, t, 1 - Math.exp(-e * n));
}
function ol(s, t = 1) {
  return t - Math.abs(pr(s, t * 2) - t);
}
function ll(s, t, e) {
  return s <= t ? 0 : s >= e ? 1 : (s = (s - t) / (e - t), s * s * (3 - 2 * s));
}
function cl(s, t, e) {
  return s <= t ? 0 : s >= e ? 1 : (s = (s - t) / (e - t), s * s * s * (s * (s * 6 - 15) + 10));
}
function hl(s, t) {
  return s + Math.floor(Math.random() * (t - s + 1));
}
function ul(s, t) {
  return s + Math.random() * (t - s);
}
function dl(s) {
  return s * (0.5 - Math.random());
}
function fl(s) {
  s !== void 0 && (Br = s);
  let t = Br += 1831565813;
  return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function pl(s) {
  return s * Si;
}
function ml(s) {
  return s * wi;
}
function gl(s) {
  return (s & s - 1) === 0 && s !== 0;
}
function _l(s) {
  return Math.pow(2, Math.ceil(Math.log(s) / Math.LN2));
}
function vl(s) {
  return Math.pow(2, Math.floor(Math.log(s) / Math.LN2));
}
function xl(s, t, e, n, i) {
  const r = Math.cos, a = Math.sin, o = r(e / 2), l = a(e / 2), c = r((t + n) / 2), h = a((t + n) / 2), u = r((t - n) / 2), d = a((t - n) / 2), f = r((n - t) / 2), g = a((n - t) / 2);
  switch (i) {
    case "XYX":
      s.set(o * h, l * u, l * d, o * c);
      break;
    case "YZY":
      s.set(l * d, o * h, l * u, o * c);
      break;
    case "ZXZ":
      s.set(l * u, l * d, o * h, o * c);
      break;
    case "XZX":
      s.set(o * h, l * g, l * f, o * c);
      break;
    case "YXY":
      s.set(l * f, o * h, l * g, o * c);
      break;
    case "ZYZ":
      s.set(l * g, l * f, o * h, o * c);
      break;
    default:
      console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + i);
  }
}
function We(s, t) {
  switch (t.constructor) {
    case Float32Array:
      return s;
    case Uint32Array:
      return s / 4294967295;
    case Uint16Array:
      return s / 65535;
    case Uint8Array:
      return s / 255;
    case Int32Array:
      return Math.max(s / 2147483647, -1);
    case Int16Array:
      return Math.max(s / 32767, -1);
    case Int8Array:
      return Math.max(s / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function te(s, t) {
  switch (t.constructor) {
    case Float32Array:
      return s;
    case Uint32Array:
      return Math.round(s * 4294967295);
    case Uint16Array:
      return Math.round(s * 65535);
    case Uint8Array:
      return Math.round(s * 255);
    case Int32Array:
      return Math.round(s * 2147483647);
    case Int16Array:
      return Math.round(s * 32767);
    case Int8Array:
      return Math.round(s * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
const ce = {
  DEG2RAD: Si,
  RAD2DEG: wi,
  generateUUID: Ze,
  clamp: Ot,
  euclideanModulo: pr,
  mapLinear: sl,
  inverseLerp: rl,
  lerp: Mi,
  damp: al,
  pingpong: ol,
  smoothstep: ll,
  smootherstep: cl,
  randInt: hl,
  randFloat: ul,
  randFloatSpread: dl,
  seededRandom: fl,
  degToRad: pl,
  radToDeg: ml,
  isPowerOfTwo: gl,
  ceilPowerOfTwo: _l,
  floorPowerOfTwo: vl,
  setQuaternionFromProperEuler: xl,
  normalize: te,
  denormalize: We
};
class pt {
  constructor(t = 0, e = 0) {
    pt.prototype.isVector2 = !0, this.x = t, this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, i = t.elements;
    return this.x = i[0] * e + i[3] * n + i[6], this.y = i[1] * e + i[4] * n + i[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, e) {
    return this.x = Ot(this.x, t.x, e.x), this.y = Ot(this.y, t.y, e.y), this;
  }
  clampScalar(t, e) {
    return this.x = Ot(this.x, t, e), this.y = Ot(this.y, t, e), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Ot(n, t, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(Ot(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y;
    return e * e + n * n;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this;
  }
  rotateAround(t, e) {
    const n = Math.cos(e), i = Math.sin(e), r = this.x - t.x, a = this.y - t.y;
    return this.x = r * n - a * i + t.x, this.y = r * i + a * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class Ut {
  constructor(t, e, n, i, r, a, o, l, c) {
    Ut.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, i, r, a, o, l, c);
  }
  set(t, e, n, i, r, a, o, l, c) {
    const h = this.elements;
    return h[0] = t, h[1] = i, h[2] = o, h[3] = e, h[4] = r, h[5] = l, h[6] = n, h[7] = a, h[8] = c, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[4],
      e[8],
      e[1],
      e[5],
      e[9],
      e[2],
      e[6],
      e[10]
    ), this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, i = e.elements, r = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], h = n[4], u = n[7], d = n[2], f = n[5], g = n[8], _ = i[0], m = i[3], p = i[6], E = i[1], y = i[4], x = i[7], w = i[2], T = i[5], R = i[8];
    return r[0] = a * _ + o * E + l * w, r[3] = a * m + o * y + l * T, r[6] = a * p + o * x + l * R, r[1] = c * _ + h * E + u * w, r[4] = c * m + h * y + u * T, r[7] = c * p + h * x + u * R, r[2] = d * _ + f * E + g * w, r[5] = d * m + f * y + g * T, r[8] = d * p + f * x + g * R, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8];
    return e * a * h - e * o * c - n * r * h + n * o * l + i * r * c - i * a * l;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = h * a - o * c, d = o * l - h * r, f = c * r - a * l, g = e * u + n * d + i * f;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const _ = 1 / g;
    return t[0] = u * _, t[1] = (i * c - h * n) * _, t[2] = (o * n - i * a) * _, t[3] = d * _, t[4] = (h * e - i * l) * _, t[5] = (i * r - o * e) * _, t[6] = f * _, t[7] = (n * l - c * e) * _, t[8] = (a * e - n * r) * _, this;
  }
  transpose() {
    let t;
    const e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    const e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  setUvTransform(t, e, n, i, r, a, o) {
    const l = Math.cos(r), c = Math.sin(r);
    return this.set(
      n * l,
      n * c,
      -n * (l * a + c * o) + a + t,
      -i * c,
      i * l,
      -i * (-c * a + l * o) + o + e,
      0,
      0,
      1
    ), this;
  }
  //
  scale(t, e) {
    return this.premultiply(vs.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(vs.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(vs.makeTranslation(t, e)), this;
  }
  // for 2D Transforms
  makeTranslation(t, e) {
    return t.isVector2 ? this.set(
      1,
      0,
      t.x,
      0,
      1,
      t.y,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      t,
      0,
      1,
      e,
      0,
      0,
      1
    ), this;
  }
  makeRotation(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      -n,
      0,
      n,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(t, e) {
    return this.set(
      t,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  //
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let i = 0; i < 9; i++)
      if (e[i] !== n[i]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 9; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const vs = /* @__PURE__ */ new Ut();
function fo(s) {
  for (let t = s.length - 1; t >= 0; --t)
    if (s[t] >= 65535) return !0;
  return !1;
}
function us(s) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", s);
}
function yl() {
  const s = us("canvas");
  return s.style.display = "block", s;
}
const kr = {};
function ti(s) {
  s in kr || (kr[s] = !0, console.warn(s));
}
function Sl(s, t, e) {
  return new Promise(function(n, i) {
    function r() {
      switch (s.clientWaitSync(t, s.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case s.WAIT_FAILED:
          i();
          break;
        case s.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
function Ml(s) {
  const t = s.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function El(s) {
  const t = s.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const zr = /* @__PURE__ */ new Ut().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), Gr = /* @__PURE__ */ new Ut().set(
  3.2409699,
  -1.5373832,
  -0.4986108,
  -0.9692436,
  1.8759675,
  0.0415551,
  0.0556301,
  -0.203977,
  1.0569715
);
function bl() {
  const s = {
    enabled: !0,
    workingColorSpace: ii,
    /**
     * Implementations of supported color spaces.
     *
     * Required:
     *	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
     *	- whitePoint: reference white [ x y ]
     *	- transfer: transfer function (pre-defined)
     *	- toXYZ: Matrix3 RGB to XYZ transform
     *	- fromXYZ: Matrix3 XYZ to RGB transform
     *	- luminanceCoefficients: RGB luminance coefficients
     *
     * Optional:
     *  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace }
     *  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
     *
     * Reference:
     * - https://www.russellcottrell.com/photo/matrixCalculator.htm
     */
    spaces: {},
    convert: function(i, r, a) {
      return this.enabled === !1 || r === a || !r || !a || (this.spaces[r].transfer === ee && (i.r = on(i.r), i.g = on(i.g), i.b = on(i.b)), this.spaces[r].primaries !== this.spaces[a].primaries && (i.applyMatrix3(this.spaces[r].toXYZ), i.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === ee && (i.r = ni(i.r), i.g = ni(i.g), i.b = ni(i.b))), i;
    },
    fromWorkingColorSpace: function(i, r) {
      return this.convert(i, this.workingColorSpace, r);
    },
    toWorkingColorSpace: function(i, r) {
      return this.convert(i, r, this.workingColorSpace);
    },
    getPrimaries: function(i) {
      return this.spaces[i].primaries;
    },
    getTransfer: function(i) {
      return i === "" ? hs : this.spaces[i].transfer;
    },
    getLuminanceCoefficients: function(i, r = this.workingColorSpace) {
      return i.fromArray(this.spaces[r].luminanceCoefficients);
    },
    define: function(i) {
      Object.assign(this.spaces, i);
    },
    // Internal APIs
    _getMatrix: function(i, r, a) {
      return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ);
    },
    _getDrawingBufferColorSpace: function(i) {
      return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace;
    },
    _getUnpackColorSpace: function(i = this.workingColorSpace) {
      return this.spaces[i].workingColorSpaceConfig.unpackColorSpace;
    }
  }, t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], e = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return s.define({
    [ii]: {
      primaries: t,
      whitePoint: n,
      transfer: hs,
      toXYZ: zr,
      fromXYZ: Gr,
      luminanceCoefficients: e,
      workingColorSpaceConfig: { unpackColorSpace: he },
      outputColorSpaceConfig: { drawingBufferColorSpace: he }
    },
    [he]: {
      primaries: t,
      whitePoint: n,
      transfer: ee,
      toXYZ: zr,
      fromXYZ: Gr,
      luminanceCoefficients: e,
      outputColorSpaceConfig: { drawingBufferColorSpace: he }
    }
  }), s;
}
const Yt = /* @__PURE__ */ bl();
function on(s) {
  return s < 0.04045 ? s * 0.0773993808 : Math.pow(s * 0.9478672986 + 0.0521327014, 2.4);
}
function ni(s) {
  return s < 31308e-7 ? s * 12.92 : 1.055 * Math.pow(s, 0.41666) - 0.055;
}
let Nn;
class Tl {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      Nn === void 0 && (Nn = us("canvas")), Nn.width = t.width, Nn.height = t.height;
      const n = Nn.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = Nn;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = us("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const i = n.getImageData(0, 0, t.width, t.height), r = i.data;
      for (let a = 0; a < r.length; a++)
        r[a] = on(r[a] / 255) * 255;
      return n.putImageData(i, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(on(e[n] / 255) * 255) : e[n] = on(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let wl = 0;
class po {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: wl++ }), this.uuid = Ze(), this.data = t, this.dataReady = !0, this.version = 0;
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0)
      return t.images[this.uuid];
    const n = {
      uuid: this.uuid,
      url: ""
    }, i = this.data;
    if (i !== null) {
      let r;
      if (Array.isArray(i)) {
        r = [];
        for (let a = 0, o = i.length; a < o; a++)
          i[a].isDataTexture ? r.push(xs(i[a].image)) : r.push(xs(i[a]));
      } else
        r = xs(i);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function xs(s) {
  return typeof HTMLImageElement < "u" && s instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && s instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && s instanceof ImageBitmap ? Tl.getDataURL(s) : s.data ? {
    data: Array.from(s.data),
    width: s.width,
    height: s.height,
    type: s.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let Al = 0;
class Ee extends ai {
  constructor(t = Ee.DEFAULT_IMAGE, e = Ee.DEFAULT_MAPPING, n = 1001, i = 1001, r = 1006, a = 1008, o = 1023, l = 1009, c = Ee.DEFAULT_ANISOTROPY, h = "") {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Al++ }), this.uuid = Ze(), this.name = "", this.source = new po(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = i, this.magFilter = r, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new pt(0, 0), this.repeat = new pt(1, 1), this.center = new pt(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Ut(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
  }
  get image() {
    return this.source.data;
  }
  set image(t = null) {
    this.source.data = t;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.renderTarget = t.renderTarget, this.isRenderTargetTexture = t.isRenderTargetTexture, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0)
      return t.textures[this.uuid];
    const n = {
      metadata: {
        version: 4.6,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(t).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(t) {
    if (this.mapping !== 300) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1)
      switch (this.wrapS) {
        case 1e3:
          t.x = t.x - Math.floor(t.x);
          break;
        case 1001:
          t.x = t.x < 0 ? 0 : 1;
          break;
        case 1002:
          Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
          break;
      }
    if (t.y < 0 || t.y > 1)
      switch (this.wrapT) {
        case 1e3:
          t.y = t.y - Math.floor(t.y);
          break;
        case 1001:
          t.y = t.y < 0 ? 0 : 1;
          break;
        case 1002:
          Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
          break;
      }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  set needsUpdate(t) {
    t === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  set needsPMREMUpdate(t) {
    t === !0 && this.pmremVersion++;
  }
}
Ee.DEFAULT_IMAGE = null;
Ee.DEFAULT_MAPPING = 300;
Ee.DEFAULT_ANISOTROPY = 1;
class $t {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    $t.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = i;
  }
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  set(t, e, n, i) {
    return this.x = t, this.y = e, this.z = n, this.w = i, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setW(t) {
    return this.w = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, i = this.z, r = this.w, a = t.elements;
    return this.x = a[0] * e + a[4] * n + a[8] * i + a[12] * r, this.y = a[1] * e + a[5] * n + a[9] * i + a[13] * r, this.z = a[2] * e + a[6] * n + a[10] * i + a[14] * r, this.w = a[3] * e + a[7] * n + a[11] * i + a[15] * r, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    const e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this;
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, n, i, r;
    const l = t.elements, c = l[0], h = l[4], u = l[8], d = l[1], f = l[5], g = l[9], _ = l[2], m = l[6], p = l[10];
    if (Math.abs(h - d) < 0.01 && Math.abs(u - _) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(h + d) < 0.1 && Math.abs(u + _) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(c + f + p - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const y = (c + 1) / 2, x = (f + 1) / 2, w = (p + 1) / 2, T = (h + d) / 4, R = (u + _) / 4, P = (g + m) / 4;
      return y > x && y > w ? y < 0.01 ? (n = 0, i = 0.707106781, r = 0.707106781) : (n = Math.sqrt(y), i = T / n, r = R / n) : x > w ? x < 0.01 ? (n = 0.707106781, i = 0, r = 0.707106781) : (i = Math.sqrt(x), n = T / i, r = P / i) : w < 0.01 ? (n = 0.707106781, i = 0.707106781, r = 0) : (r = Math.sqrt(w), n = R / r, i = P / r), this.set(n, i, r, e), this;
    }
    let E = Math.sqrt((m - g) * (m - g) + (u - _) * (u - _) + (d - h) * (d - h));
    return Math.abs(E) < 1e-3 && (E = 1), this.x = (m - g) / E, this.y = (u - _) / E, this.z = (d - h) / E, this.w = Math.acos((c + f + p - 1) / 2), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  clamp(t, e) {
    return this.x = Ot(this.x, t.x, e.x), this.y = Ot(this.y, t.y, e.y), this.z = Ot(this.z, t.z, e.z), this.w = Ot(this.w, t.w, e.w), this;
  }
  clampScalar(t, e) {
    return this.x = Ot(this.x, t, e), this.y = Ot(this.y, t, e), this.z = Ot(this.z, t, e), this.w = Ot(this.w, t, e), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Ot(n, t, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this.w = t.w + (e.w - t.w) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class Rl extends ai {
  constructor(t = 1, e = 1, n = {}) {
    super(), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = 1, this.scissor = new $t(0, 0, t, e), this.scissorTest = !1, this.viewport = new $t(0, 0, t, e);
    const i = { width: t, height: e, depth: 1 };
    n = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: 1006,
      depthBuffer: !0,
      stencilBuffer: !1,
      resolveDepthBuffer: !0,
      resolveStencilBuffer: !0,
      depthTexture: null,
      samples: 0,
      count: 1
    }, n);
    const r = new Ee(i, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
    r.flipY = !1, r.generateMipmaps = n.generateMipmaps, r.internalFormat = n.internalFormat, this.textures = [];
    const a = n.count;
    for (let o = 0; o < a; o++)
      this.textures[o] = r.clone(), this.textures[o].isRenderTargetTexture = !0, this.textures[o].renderTarget = this;
    this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples;
  }
  get texture() {
    return this.textures[0];
  }
  set texture(t) {
    this.textures[0] = t;
  }
  set depthTexture(t) {
    this._depthTexture !== null && (this._depthTexture.renderTarget = null), t !== null && (t.renderTarget = this), this._depthTexture = t;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(t, e, n = 1) {
    if (this.width !== t || this.height !== e || this.depth !== n) {
      this.width = t, this.height = e, this.depth = n;
      for (let i = 0, r = this.textures.length; i < r; i++)
        this.textures[i].image.width = t, this.textures[i].image.height = e, this.textures[i].image.depth = n;
      this.dispose();
    }
    this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
    for (let n = 0, i = t.textures.length; n < i; n++)
      this.textures[n] = t.textures[n].clone(), this.textures[n].isRenderTargetTexture = !0, this.textures[n].renderTarget = this;
    const e = Object.assign({}, t.texture.image);
    return this.texture.source = new po(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class In extends Rl {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class mo extends Ee {
  constructor(t = null, e = 1, n = 1, i = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: t, width: e, height: n, depth: i }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class Cl extends Ee {
  constructor(t = null, e = 1, n = 1, i = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: i }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Re {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = i;
  }
  static slerpFlat(t, e, n, i, r, a, o) {
    let l = n[i + 0], c = n[i + 1], h = n[i + 2], u = n[i + 3];
    const d = r[a + 0], f = r[a + 1], g = r[a + 2], _ = r[a + 3];
    if (o === 0) {
      t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (o === 1) {
      t[e + 0] = d, t[e + 1] = f, t[e + 2] = g, t[e + 3] = _;
      return;
    }
    if (u !== _ || l !== d || c !== f || h !== g) {
      let m = 1 - o;
      const p = l * d + c * f + h * g + u * _, E = p >= 0 ? 1 : -1, y = 1 - p * p;
      if (y > Number.EPSILON) {
        const w = Math.sqrt(y), T = Math.atan2(w, p * E);
        m = Math.sin(m * T) / w, o = Math.sin(o * T) / w;
      }
      const x = o * E;
      if (l = l * m + d * x, c = c * m + f * x, h = h * m + g * x, u = u * m + _ * x, m === 1 - o) {
        const w = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        l *= w, c *= w, h *= w, u *= w;
      }
    }
    t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, i, r, a) {
    const o = n[i], l = n[i + 1], c = n[i + 2], h = n[i + 3], u = r[a], d = r[a + 1], f = r[a + 2], g = r[a + 3];
    return t[e] = o * g + h * u + l * f - c * d, t[e + 1] = l * g + h * d + c * u - o * f, t[e + 2] = c * g + h * f + o * d - l * u, t[e + 3] = h * g - o * u - l * d - c * f, t;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  set(t, e, n, i) {
    return this._x = t, this._y = e, this._z = n, this._w = i, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e = !0) {
    const n = t._x, i = t._y, r = t._z, a = t._order, o = Math.cos, l = Math.sin, c = o(n / 2), h = o(i / 2), u = o(r / 2), d = l(n / 2), f = l(i / 2), g = l(r / 2);
    switch (a) {
      case "XYZ":
        this._x = d * h * u + c * f * g, this._y = c * f * u - d * h * g, this._z = c * h * g + d * f * u, this._w = c * h * u - d * f * g;
        break;
      case "YXZ":
        this._x = d * h * u + c * f * g, this._y = c * f * u - d * h * g, this._z = c * h * g - d * f * u, this._w = c * h * u + d * f * g;
        break;
      case "ZXY":
        this._x = d * h * u - c * f * g, this._y = c * f * u + d * h * g, this._z = c * h * g + d * f * u, this._w = c * h * u - d * f * g;
        break;
      case "ZYX":
        this._x = d * h * u - c * f * g, this._y = c * f * u + d * h * g, this._z = c * h * g - d * f * u, this._w = c * h * u + d * f * g;
        break;
      case "YZX":
        this._x = d * h * u + c * f * g, this._y = c * f * u + d * h * g, this._z = c * h * g - d * f * u, this._w = c * h * u - d * f * g;
        break;
      case "XZY":
        this._x = d * h * u - c * f * g, this._y = c * f * u - d * h * g, this._z = c * h * g + d * f * u, this._w = c * h * u + d * f * g;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return e === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    const n = e / 2, i = Math.sin(n);
    return this._x = t.x * i, this._y = t.y * i, this._z = t.z * i, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    const e = t.elements, n = e[0], i = e[4], r = e[8], a = e[1], o = e[5], l = e[9], c = e[2], h = e[6], u = e[10], d = n + o + u;
    if (d > 0) {
      const f = 0.5 / Math.sqrt(d + 1);
      this._w = 0.25 / f, this._x = (h - l) * f, this._y = (r - c) * f, this._z = (a - i) * f;
    } else if (n > o && n > u) {
      const f = 2 * Math.sqrt(1 + n - o - u);
      this._w = (h - l) / f, this._x = 0.25 * f, this._y = (i + a) / f, this._z = (r + c) / f;
    } else if (o > u) {
      const f = 2 * Math.sqrt(1 + o - n - u);
      this._w = (r - c) / f, this._x = (i + a) / f, this._y = 0.25 * f, this._z = (l + h) / f;
    } else {
      const f = 2 * Math.sqrt(1 + u - n - o);
      this._w = (a - i) / f, this._x = (r + c) / f, this._y = (l + h) / f, this._z = 0.25 * f;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(Ot(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    const n = this.angleTo(t);
    if (n === 0) return this;
    const i = Math.min(1, e / n);
    return this.slerp(t, i), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, e) {
    const n = t._x, i = t._y, r = t._z, a = t._w, o = e._x, l = e._y, c = e._z, h = e._w;
    return this._x = n * h + a * o + i * c - r * l, this._y = i * h + a * l + r * o - n * c, this._z = r * h + a * c + n * l - i * o, this._w = a * h - n * o - i * l - r * c, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const n = this._x, i = this._y, r = this._z, a = this._w;
    let o = a * t._w + n * t._x + i * t._y + r * t._z;
    if (o < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, o = -o) : this.copy(t), o >= 1)
      return this._w = a, this._x = n, this._y = i, this._z = r, this;
    const l = 1 - o * o;
    if (l <= Number.EPSILON) {
      const f = 1 - e;
      return this._w = f * a + e * this._w, this._x = f * n + e * this._x, this._y = f * i + e * this._y, this._z = f * r + e * this._z, this.normalize(), this;
    }
    const c = Math.sqrt(l), h = Math.atan2(c, o), u = Math.sin((1 - e) * h) / c, d = Math.sin(e * h) / c;
    return this._w = a * u + this._w * d, this._x = n * u + this._x * d, this._y = i * u + this._y * d, this._z = r * u + this._z * d, this._onChangeCallback(), this;
  }
  slerpQuaternions(t, e, n) {
    return this.copy(t).slerp(e, n);
  }
  random() {
    const t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), n = Math.random(), i = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(
      i * Math.sin(t),
      i * Math.cos(t),
      r * Math.sin(e),
      r * Math.cos(e)
    );
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class C {
  constructor(t = 0, e = 0, n = 0) {
    C.prototype.isVector3 = !0, this.x = t, this.y = e, this.z = n;
  }
  set(t, e, n) {
    return n === void 0 && (n = this.z), this.x = t, this.y = e, this.z = n, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  applyEuler(t) {
    return this.applyQuaternion(Vr.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(Vr.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, i = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6] * i, this.y = r[1] * e + r[4] * n + r[7] * i, this.z = r[2] * e + r[5] * n + r[8] * i, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, i = this.z, r = t.elements, a = 1 / (r[3] * e + r[7] * n + r[11] * i + r[15]);
    return this.x = (r[0] * e + r[4] * n + r[8] * i + r[12]) * a, this.y = (r[1] * e + r[5] * n + r[9] * i + r[13]) * a, this.z = (r[2] * e + r[6] * n + r[10] * i + r[14]) * a, this;
  }
  applyQuaternion(t) {
    const e = this.x, n = this.y, i = this.z, r = t.x, a = t.y, o = t.z, l = t.w, c = 2 * (a * i - o * n), h = 2 * (o * e - r * i), u = 2 * (r * n - a * e);
    return this.x = e + l * c + a * u - o * h, this.y = n + l * h + o * c - r * u, this.z = i + l * u + r * h - a * c, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    const e = this.x, n = this.y, i = this.z, r = t.elements;
    return this.x = r[0] * e + r[4] * n + r[8] * i, this.y = r[1] * e + r[5] * n + r[9] * i, this.z = r[2] * e + r[6] * n + r[10] * i, this.normalize();
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  clamp(t, e) {
    return this.x = Ot(this.x, t.x, e.x), this.y = Ot(this.y, t.y, e.y), this.z = Ot(this.z, t.z, e.z), this;
  }
  clampScalar(t, e) {
    return this.x = Ot(this.x, t, e), this.y = Ot(this.y, t, e), this.z = Ot(this.z, t, e), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Ot(n, t, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  // TODO lengthSquared?
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this;
  }
  cross(t) {
    return this.crossVectors(this, t);
  }
  crossVectors(t, e) {
    const n = t.x, i = t.y, r = t.z, a = e.x, o = e.y, l = e.z;
    return this.x = i * l - r * o, this.y = r * a - n * l, this.z = n * o - i * a, this;
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return ys.copy(this).projectOnVector(t), this.sub(ys);
  }
  reflect(t) {
    return this.sub(ys.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(Ot(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y, i = this.z - t.z;
    return e * e + n * n + i * i;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, n) {
    const i = Math.sin(e) * t;
    return this.x = i * Math.sin(n), this.y = Math.cos(e) * t, this.z = i * Math.cos(n), this;
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, e, n) {
    return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  setFromMatrixScale(t) {
    const e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), i = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = n, this.z = i, this;
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, n = Math.sqrt(1 - e * e);
    return this.x = n * Math.cos(t), this.y = e, this.z = n * Math.sin(t), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const ys = /* @__PURE__ */ new C(), Vr = /* @__PURE__ */ new Re();
class Dn {
  constructor(t = new C(1 / 0, 1 / 0, 1 / 0), e = new C(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(Ge.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(Ge.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = Ge.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
  }
  setFromObject(t, e = !1) {
    return this.makeEmpty(), this.expandByObject(t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  expandByObject(t, e = !1) {
    t.updateWorldMatrix(!1, !1);
    const n = t.geometry;
    if (n !== void 0) {
      const r = n.getAttribute("position");
      if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0)
        for (let a = 0, o = r.count; a < o; a++)
          t.isMesh === !0 ? t.getVertexPosition(a, Ge) : Ge.fromBufferAttribute(r, a), Ge.applyMatrix4(t.matrixWorld), this.expandByPoint(Ge);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), Ui.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), Ui.copy(n.boundingBox)), Ui.applyMatrix4(t.matrixWorld), this.union(Ui);
    }
    const i = t.children;
    for (let r = 0, a = i.length; r < a; r++)
      this.expandByObject(i[r], e);
    return this;
  }
  containsPoint(t) {
    return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  getParameter(t, e) {
    return e.set(
      (t.x - this.min.x) / (this.max.x - this.min.x),
      (t.y - this.min.y) / (this.max.y - this.min.y),
      (t.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  intersectsBox(t) {
    return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
  }
  intersectsSphere(t) {
    return this.clampPoint(t.center, Ge), Ge.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(ui), Ni.subVectors(this.max, ui), Fn.subVectors(t.a, ui), On.subVectors(t.b, ui), Bn.subVectors(t.c, ui), cn.subVectors(On, Fn), hn.subVectors(Bn, On), Sn.subVectors(Fn, Bn);
    let e = [
      0,
      -cn.z,
      cn.y,
      0,
      -hn.z,
      hn.y,
      0,
      -Sn.z,
      Sn.y,
      cn.z,
      0,
      -cn.x,
      hn.z,
      0,
      -hn.x,
      Sn.z,
      0,
      -Sn.x,
      -cn.y,
      cn.x,
      0,
      -hn.y,
      hn.x,
      0,
      -Sn.y,
      Sn.x,
      0
    ];
    return !Ss(e, Fn, On, Bn, Ni) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Ss(e, Fn, On, Bn, Ni)) ? !1 : (Fi.crossVectors(cn, hn), e = [Fi.x, Fi.y, Fi.z], Ss(e, Fn, On, Bn, Ni));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, Ge).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(Ge).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (Qe[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), Qe[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), Qe[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), Qe[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), Qe[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), Qe[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), Qe[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), Qe[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(Qe), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const Qe = [
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C()
], Ge = /* @__PURE__ */ new C(), Ui = /* @__PURE__ */ new Dn(), Fn = /* @__PURE__ */ new C(), On = /* @__PURE__ */ new C(), Bn = /* @__PURE__ */ new C(), cn = /* @__PURE__ */ new C(), hn = /* @__PURE__ */ new C(), Sn = /* @__PURE__ */ new C(), ui = /* @__PURE__ */ new C(), Ni = /* @__PURE__ */ new C(), Fi = /* @__PURE__ */ new C(), Mn = /* @__PURE__ */ new C();
function Ss(s, t, e, n, i) {
  for (let r = 0, a = s.length - 3; r <= a; r += 3) {
    Mn.fromArray(s, r);
    const o = i.x * Math.abs(Mn.x) + i.y * Math.abs(Mn.y) + i.z * Math.abs(Mn.z), l = t.dot(Mn), c = e.dot(Mn), h = n.dot(Mn);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o)
      return !1;
  }
  return !0;
}
const Pl = /* @__PURE__ */ new Dn(), di = /* @__PURE__ */ new C(), Ms = /* @__PURE__ */ new C();
class Ci {
  constructor(t = new C(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : Pl.setFromPoints(t).getCenter(n);
    let i = 0;
    for (let r = 0, a = t.length; r < a; r++)
      i = Math.max(i, n.distanceToSquared(t[r]));
    return this.radius = Math.sqrt(i), this;
  }
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    const e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, e) {
    const n = this.center.distanceToSquared(t);
    return e.copy(t), n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  translate(t) {
    return this.center.add(t), this;
  }
  expandByPoint(t) {
    if (this.isEmpty())
      return this.center.copy(t), this.radius = 0, this;
    di.subVectors(t, this.center);
    const e = di.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), i = (n - this.radius) * 0.5;
      this.center.addScaledVector(di, i / n), this.radius += i;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (Ms.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(di.copy(t.center).add(Ms)), this.expandByPoint(di.copy(t.center).sub(Ms))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const tn = /* @__PURE__ */ new C(), Es = /* @__PURE__ */ new C(), Oi = /* @__PURE__ */ new C(), un = /* @__PURE__ */ new C(), bs = /* @__PURE__ */ new C(), Bi = /* @__PURE__ */ new C(), Ts = /* @__PURE__ */ new C();
class mr {
  constructor(t = new C(), e = new C(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  recast(t) {
    return this.origin.copy(this.at(t, tn)), this;
  }
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    const n = e.dot(this.direction);
    return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  distanceSqToPoint(t) {
    const e = tn.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (tn.copy(this.origin).addScaledVector(this.direction, e), tn.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, i) {
    Es.copy(t).add(e).multiplyScalar(0.5), Oi.copy(e).sub(t).normalize(), un.copy(this.origin).sub(Es);
    const r = t.distanceTo(e) * 0.5, a = -this.direction.dot(Oi), o = un.dot(this.direction), l = -un.dot(Oi), c = un.lengthSq(), h = Math.abs(1 - a * a);
    let u, d, f, g;
    if (h > 0)
      if (u = a * l - o, d = a * o - l, g = r * h, u >= 0)
        if (d >= -g)
          if (d <= g) {
            const _ = 1 / h;
            u *= _, d *= _, f = u * (u + a * d + 2 * o) + d * (a * u + d + 2 * l) + c;
          } else
            d = r, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * l) + c;
        else
          d = -r, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * l) + c;
      else
        d <= -g ? (u = Math.max(0, -(-a * r + o)), d = u > 0 ? -r : Math.min(Math.max(-r, -l), r), f = -u * u + d * (d + 2 * l) + c) : d <= g ? (u = 0, d = Math.min(Math.max(-r, -l), r), f = d * (d + 2 * l) + c) : (u = Math.max(0, -(a * r + o)), d = u > 0 ? r : Math.min(Math.max(-r, -l), r), f = -u * u + d * (d + 2 * l) + c);
    else
      d = a > 0 ? -r : r, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), i && i.copy(Es).addScaledVector(Oi, d), f;
  }
  intersectSphere(t, e) {
    tn.subVectors(t.center, this.origin);
    const n = tn.dot(this.direction), i = tn.dot(tn) - n * n, r = t.radius * t.radius;
    if (i > r) return null;
    const a = Math.sqrt(r - i), o = n - a, l = n + a;
    return l < 0 ? null : o < 0 ? this.at(l, e) : this.at(o, e);
  }
  intersectsSphere(t) {
    return this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  distanceToPlane(t) {
    const e = t.normal.dot(this.direction);
    if (e === 0)
      return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    const n = -(this.origin.dot(t.normal) + t.constant) / e;
    return n >= 0 ? n : null;
  }
  intersectPlane(t, e) {
    const n = this.distanceToPlane(t);
    return n === null ? null : this.at(n, e);
  }
  intersectsPlane(t) {
    const e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  intersectBox(t, e) {
    let n, i, r, a, o, l;
    const c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin;
    return c >= 0 ? (n = (t.min.x - d.x) * c, i = (t.max.x - d.x) * c) : (n = (t.max.x - d.x) * c, i = (t.min.x - d.x) * c), h >= 0 ? (r = (t.min.y - d.y) * h, a = (t.max.y - d.y) * h) : (r = (t.max.y - d.y) * h, a = (t.min.y - d.y) * h), n > a || r > i || ((r > n || isNaN(n)) && (n = r), (a < i || isNaN(i)) && (i = a), u >= 0 ? (o = (t.min.z - d.z) * u, l = (t.max.z - d.z) * u) : (o = (t.max.z - d.z) * u, l = (t.min.z - d.z) * u), n > l || o > i) || ((o > n || n !== n) && (n = o), (l < i || i !== i) && (i = l), i < 0) ? null : this.at(n >= 0 ? n : i, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, tn) !== null;
  }
  intersectTriangle(t, e, n, i, r) {
    bs.subVectors(e, t), Bi.subVectors(n, t), Ts.crossVectors(bs, Bi);
    let a = this.direction.dot(Ts), o;
    if (a > 0) {
      if (i) return null;
      o = 1;
    } else if (a < 0)
      o = -1, a = -a;
    else
      return null;
    un.subVectors(this.origin, t);
    const l = o * this.direction.dot(Bi.crossVectors(un, Bi));
    if (l < 0)
      return null;
    const c = o * this.direction.dot(bs.cross(un));
    if (c < 0 || l + c > a)
      return null;
    const h = -o * un.dot(Ts);
    return h < 0 ? null : this.at(h / a, r);
  }
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class Gt {
  constructor(t, e, n, i, r, a, o, l, c, h, u, d, f, g, _, m) {
    Gt.prototype.isMatrix4 = !0, this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, i, r, a, o, l, c, h, u, d, f, g, _, m);
  }
  set(t, e, n, i, r, a, o, l, c, h, u, d, f, g, _, m) {
    const p = this.elements;
    return p[0] = t, p[4] = e, p[8] = n, p[12] = i, p[1] = r, p[5] = a, p[9] = o, p[13] = l, p[2] = c, p[6] = h, p[10] = u, p[14] = d, p[3] = f, p[7] = g, p[11] = _, p[15] = m, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  clone() {
    return new Gt().fromArray(this.elements);
  }
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9], e[10] = n[10], e[11] = n[11], e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this;
  }
  copyPosition(t) {
    const e = this.elements, n = t.elements;
    return e[12] = n[12], e[13] = n[13], e[14] = n[14], this;
  }
  setFromMatrix3(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[3],
      e[6],
      0,
      e[1],
      e[4],
      e[7],
      0,
      e[2],
      e[5],
      e[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(t, e, n) {
    return this.set(
      t.x,
      e.x,
      n.x,
      0,
      t.y,
      e.y,
      n.y,
      0,
      t.z,
      e.z,
      n.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractRotation(t) {
    const e = this.elements, n = t.elements, i = 1 / kn.setFromMatrixColumn(t, 0).length(), r = 1 / kn.setFromMatrixColumn(t, 1).length(), a = 1 / kn.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * i, e[1] = n[1] * i, e[2] = n[2] * i, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * a, e[9] = n[9] * a, e[10] = n[10] * a, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, i = t.y, r = t.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(i), c = Math.sin(i), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      const d = a * h, f = a * u, g = o * h, _ = o * u;
      e[0] = l * h, e[4] = -l * u, e[8] = c, e[1] = f + g * c, e[5] = d - _ * c, e[9] = -o * l, e[2] = _ - d * c, e[6] = g + f * c, e[10] = a * l;
    } else if (t.order === "YXZ") {
      const d = l * h, f = l * u, g = c * h, _ = c * u;
      e[0] = d + _ * o, e[4] = g * o - f, e[8] = a * c, e[1] = a * u, e[5] = a * h, e[9] = -o, e[2] = f * o - g, e[6] = _ + d * o, e[10] = a * l;
    } else if (t.order === "ZXY") {
      const d = l * h, f = l * u, g = c * h, _ = c * u;
      e[0] = d - _ * o, e[4] = -a * u, e[8] = g + f * o, e[1] = f + g * o, e[5] = a * h, e[9] = _ - d * o, e[2] = -a * c, e[6] = o, e[10] = a * l;
    } else if (t.order === "ZYX") {
      const d = a * h, f = a * u, g = o * h, _ = o * u;
      e[0] = l * h, e[4] = g * c - f, e[8] = d * c + _, e[1] = l * u, e[5] = _ * c + d, e[9] = f * c - g, e[2] = -c, e[6] = o * l, e[10] = a * l;
    } else if (t.order === "YZX") {
      const d = a * l, f = a * c, g = o * l, _ = o * c;
      e[0] = l * h, e[4] = _ - d * u, e[8] = g * u + f, e[1] = u, e[5] = a * h, e[9] = -o * h, e[2] = -c * h, e[6] = f * u + g, e[10] = d - _ * u;
    } else if (t.order === "XZY") {
      const d = a * l, f = a * c, g = o * l, _ = o * c;
      e[0] = l * h, e[4] = -u, e[8] = c * h, e[1] = d * u + _, e[5] = a * h, e[9] = f * u - g, e[2] = g * u - f, e[6] = o * h, e[10] = _ * u + d;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(Ll, t, Il);
  }
  lookAt(t, e, n) {
    const i = this.elements;
    return De.subVectors(t, e), De.lengthSq() === 0 && (De.z = 1), De.normalize(), dn.crossVectors(n, De), dn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? De.x += 1e-4 : De.z += 1e-4, De.normalize(), dn.crossVectors(n, De)), dn.normalize(), ki.crossVectors(De, dn), i[0] = dn.x, i[4] = ki.x, i[8] = De.x, i[1] = dn.y, i[5] = ki.y, i[9] = De.y, i[2] = dn.z, i[6] = ki.z, i[10] = De.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, i = e.elements, r = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], h = n[1], u = n[5], d = n[9], f = n[13], g = n[2], _ = n[6], m = n[10], p = n[14], E = n[3], y = n[7], x = n[11], w = n[15], T = i[0], R = i[4], P = i[8], b = i[12], S = i[1], L = i[5], O = i[9], I = i[13], z = i[2], W = i[6], G = i[10], Y = i[14], B = i[3], et = i[7], Z = i[11], ft = i[15];
    return r[0] = a * T + o * S + l * z + c * B, r[4] = a * R + o * L + l * W + c * et, r[8] = a * P + o * O + l * G + c * Z, r[12] = a * b + o * I + l * Y + c * ft, r[1] = h * T + u * S + d * z + f * B, r[5] = h * R + u * L + d * W + f * et, r[9] = h * P + u * O + d * G + f * Z, r[13] = h * b + u * I + d * Y + f * ft, r[2] = g * T + _ * S + m * z + p * B, r[6] = g * R + _ * L + m * W + p * et, r[10] = g * P + _ * O + m * G + p * Z, r[14] = g * b + _ * I + m * Y + p * ft, r[3] = E * T + y * S + x * z + w * B, r[7] = E * R + y * L + x * W + w * et, r[11] = E * P + y * O + x * G + w * Z, r[15] = E * b + y * I + x * Y + w * ft, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], i = t[8], r = t[12], a = t[1], o = t[5], l = t[9], c = t[13], h = t[2], u = t[6], d = t[10], f = t[14], g = t[3], _ = t[7], m = t[11], p = t[15];
    return g * (+r * l * u - i * c * u - r * o * d + n * c * d + i * o * f - n * l * f) + _ * (+e * l * f - e * c * d + r * a * d - i * a * f + i * c * h - r * l * h) + m * (+e * c * u - e * o * f - r * a * u + n * a * f + r * o * h - n * c * h) + p * (-i * o * h - e * l * u + e * o * d + i * a * u - n * a * d + n * l * h);
  }
  transpose() {
    const t = this.elements;
    let e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(t, e, n) {
    const i = this.elements;
    return t.isVector3 ? (i[12] = t.x, i[13] = t.y, i[14] = t.z) : (i[12] = t, i[13] = e, i[14] = n), this;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = t[9], d = t[10], f = t[11], g = t[12], _ = t[13], m = t[14], p = t[15], E = u * m * c - _ * d * c + _ * l * f - o * m * f - u * l * p + o * d * p, y = g * d * c - h * m * c - g * l * f + a * m * f + h * l * p - a * d * p, x = h * _ * c - g * u * c + g * o * f - a * _ * f - h * o * p + a * u * p, w = g * u * l - h * _ * l - g * o * d + a * _ * d + h * o * m - a * u * m, T = e * E + n * y + i * x + r * w;
    if (T === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const R = 1 / T;
    return t[0] = E * R, t[1] = (_ * d * r - u * m * r - _ * i * f + n * m * f + u * i * p - n * d * p) * R, t[2] = (o * m * r - _ * l * r + _ * i * c - n * m * c - o * i * p + n * l * p) * R, t[3] = (u * l * r - o * d * r - u * i * c + n * d * c + o * i * f - n * l * f) * R, t[4] = y * R, t[5] = (h * m * r - g * d * r + g * i * f - e * m * f - h * i * p + e * d * p) * R, t[6] = (g * l * r - a * m * r - g * i * c + e * m * c + a * i * p - e * l * p) * R, t[7] = (a * d * r - h * l * r + h * i * c - e * d * c - a * i * f + e * l * f) * R, t[8] = x * R, t[9] = (g * u * r - h * _ * r - g * n * f + e * _ * f + h * n * p - e * u * p) * R, t[10] = (a * _ * r - g * o * r + g * n * c - e * _ * c - a * n * p + e * o * p) * R, t[11] = (h * o * r - a * u * r - h * n * c + e * u * c + a * n * f - e * o * f) * R, t[12] = w * R, t[13] = (h * _ * i - g * u * i + g * n * d - e * _ * d - h * n * m + e * u * m) * R, t[14] = (g * o * i - a * _ * i - g * n * l + e * _ * l + a * n * m - e * o * m) * R, t[15] = (a * u * i - h * o * i + h * n * l - e * u * l - a * n * d + e * o * d) * R, this;
  }
  scale(t) {
    const e = this.elements, n = t.x, i = t.y, r = t.z;
    return e[0] *= n, e[4] *= i, e[8] *= r, e[1] *= n, e[5] *= i, e[9] *= r, e[2] *= n, e[6] *= i, e[10] *= r, e[3] *= n, e[7] *= i, e[11] *= r, this;
  }
  getMaxScaleOnAxis() {
    const t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], i = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, n, i));
  }
  makeTranslation(t, e, n) {
    return t.isVector3 ? this.set(
      1,
      0,
      0,
      t.x,
      0,
      1,
      0,
      t.y,
      0,
      0,
      1,
      t.z,
      0,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      0,
      t,
      0,
      1,
      0,
      e,
      0,
      0,
      1,
      n,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationX(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationY(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      0,
      n,
      0,
      0,
      1,
      0,
      0,
      -n,
      0,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationZ(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationAxis(t, e) {
    const n = Math.cos(e), i = Math.sin(e), r = 1 - n, a = t.x, o = t.y, l = t.z, c = r * a, h = r * o;
    return this.set(
      c * a + n,
      c * o - i * l,
      c * l + i * o,
      0,
      c * o + i * l,
      h * o + n,
      h * l - i * a,
      0,
      c * l - i * o,
      h * l + i * a,
      r * l * l + n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(t, e, n) {
    return this.set(
      t,
      0,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      0,
      n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeShear(t, e, n, i, r, a) {
    return this.set(
      1,
      n,
      r,
      0,
      t,
      1,
      a,
      0,
      e,
      i,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  compose(t, e, n) {
    const i = this.elements, r = e._x, a = e._y, o = e._z, l = e._w, c = r + r, h = a + a, u = o + o, d = r * c, f = r * h, g = r * u, _ = a * h, m = a * u, p = o * u, E = l * c, y = l * h, x = l * u, w = n.x, T = n.y, R = n.z;
    return i[0] = (1 - (_ + p)) * w, i[1] = (f + x) * w, i[2] = (g - y) * w, i[3] = 0, i[4] = (f - x) * T, i[5] = (1 - (d + p)) * T, i[6] = (m + E) * T, i[7] = 0, i[8] = (g + y) * R, i[9] = (m - E) * R, i[10] = (1 - (d + _)) * R, i[11] = 0, i[12] = t.x, i[13] = t.y, i[14] = t.z, i[15] = 1, this;
  }
  decompose(t, e, n) {
    const i = this.elements;
    let r = kn.set(i[0], i[1], i[2]).length();
    const a = kn.set(i[4], i[5], i[6]).length(), o = kn.set(i[8], i[9], i[10]).length();
    this.determinant() < 0 && (r = -r), t.x = i[12], t.y = i[13], t.z = i[14], Ve.copy(this);
    const c = 1 / r, h = 1 / a, u = 1 / o;
    return Ve.elements[0] *= c, Ve.elements[1] *= c, Ve.elements[2] *= c, Ve.elements[4] *= h, Ve.elements[5] *= h, Ve.elements[6] *= h, Ve.elements[8] *= u, Ve.elements[9] *= u, Ve.elements[10] *= u, e.setFromRotationMatrix(Ve), n.x = r, n.y = a, n.z = o, this;
  }
  makePerspective(t, e, n, i, r, a, o = 2e3) {
    const l = this.elements, c = 2 * r / (e - t), h = 2 * r / (n - i), u = (e + t) / (e - t), d = (n + i) / (n - i);
    let f, g;
    if (o === 2e3)
      f = -(a + r) / (a - r), g = -2 * a * r / (a - r);
    else if (o === 2001)
      f = -a / (a - r), g = -a * r / (a - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return l[0] = c, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = h, l[9] = d, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = f, l[14] = g, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, n, i, r, a, o = 2e3) {
    const l = this.elements, c = 1 / (e - t), h = 1 / (n - i), u = 1 / (a - r), d = (e + t) * c, f = (n + i) * h;
    let g, _;
    if (o === 2e3)
      g = (a + r) * u, _ = -2 * u;
    else if (o === 2001)
      g = r * u, _ = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -d, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -f, l[2] = 0, l[6] = 0, l[10] = _, l[14] = -g, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let i = 0; i < 16; i++)
      if (e[i] !== n[i]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 16; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t[e + 9] = n[9], t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], t[e + 15] = n[15], t;
  }
}
const kn = /* @__PURE__ */ new C(), Ve = /* @__PURE__ */ new Gt(), Ll = /* @__PURE__ */ new C(0, 0, 0), Il = /* @__PURE__ */ new C(1, 1, 1), dn = /* @__PURE__ */ new C(), ki = /* @__PURE__ */ new C(), De = /* @__PURE__ */ new C(), Hr = /* @__PURE__ */ new Gt(), Wr = /* @__PURE__ */ new Re();
class qe {
  constructor(t = 0, e = 0, n = 0, i = qe.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = t, this._y = e, this._z = n, this._order = i;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  set(t, e, n, i = this._order) {
    return this._x = t, this._y = e, this._z = n, this._order = i, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, e = this._order, n = !0) {
    const i = t.elements, r = i[0], a = i[4], o = i[8], l = i[1], c = i[5], h = i[9], u = i[2], d = i[6], f = i[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(Ot(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, f), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(d, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Ot(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Ot(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Ot(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-a, c));
        break;
      case "YZX":
        this._z = Math.asin(Ot(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(o, f));
        break;
      case "XZY":
        this._z = Math.asin(-Ot(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h, f), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return Hr.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Hr, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return Wr.setFromEuler(this), this.setFromQuaternion(Wr, t);
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
qe.DEFAULT_ORDER = "XYZ";
class gr {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
}
let Dl = 0;
const Xr = /* @__PURE__ */ new C(), zn = /* @__PURE__ */ new Re(), en = /* @__PURE__ */ new Gt(), zi = /* @__PURE__ */ new C(), fi = /* @__PURE__ */ new C(), Ul = /* @__PURE__ */ new C(), Nl = /* @__PURE__ */ new Re(), qr = /* @__PURE__ */ new C(1, 0, 0), Yr = /* @__PURE__ */ new C(0, 1, 0), $r = /* @__PURE__ */ new C(0, 0, 1), Kr = { type: "added" }, Fl = { type: "removed" }, Gn = { type: "childadded", child: null }, ws = { type: "childremoved", child: null };
class _e extends ai {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: Dl++ }), this.uuid = Ze(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = _e.DEFAULT_UP.clone();
    const t = new C(), e = new qe(), n = new Re(), i = new C(1, 1, 1);
    function r() {
      n.setFromEuler(e, !1);
    }
    function a() {
      e.setFromQuaternion(n, void 0, !1);
    }
    e._onChange(r), n._onChange(a), Object.defineProperties(this, {
      position: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: n
      },
      scale: {
        configurable: !0,
        enumerable: !0,
        value: i
      },
      modelViewMatrix: {
        value: new Gt()
      },
      normalMatrix: {
        value: new Ut()
      }
    }), this.matrix = new Gt(), this.matrixWorld = new Gt(), this.matrixAutoUpdate = _e.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = _e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new gr(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, !0);
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  rotateOnAxis(t, e) {
    return zn.setFromAxisAngle(t, e), this.quaternion.multiply(zn), this;
  }
  rotateOnWorldAxis(t, e) {
    return zn.setFromAxisAngle(t, e), this.quaternion.premultiply(zn), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(qr, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(Yr, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis($r, t);
  }
  translateOnAxis(t, e) {
    return Xr.copy(t).applyQuaternion(this.quaternion), this.position.add(Xr.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(qr, t);
  }
  translateY(t) {
    return this.translateOnAxis(Yr, t);
  }
  translateZ(t) {
    return this.translateOnAxis($r, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(en.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? zi.copy(t) : zi.set(t, e, n);
    const i = this.parent;
    this.updateWorldMatrix(!0, !1), fi.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? en.lookAt(fi, zi, this.up) : en.lookAt(zi, fi, this.up), this.quaternion.setFromRotationMatrix(en), i && (en.extractRotation(i.matrixWorld), zn.setFromRotationMatrix(en), this.quaternion.premultiply(zn.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(Kr), Gn.child = t, this.dispatchEvent(Gn), Gn.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(Fl), ws.child = t, this.dispatchEvent(ws), ws.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), en.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), en.multiply(t.parent.matrixWorld)), t.applyMatrix4(en), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(Kr), Gn.child = t, this.dispatchEvent(Gn), Gn.child = null, this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let n = 0, i = this.children.length; n < i; n++) {
      const a = this.children[n].getObjectByProperty(t, e);
      if (a !== void 0)
        return a;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    const i = this.children;
    for (let r = 0, a = i.length; r < a; r++)
      i[r].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(fi, t, Ul), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(fi, Nl, t), t;
  }
  getWorldDirection(t) {
    this.updateWorldMatrix(!0, !1);
    const e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {
  }
  traverse(t) {
    t(this);
    const e = this.children;
    for (let n = 0, i = e.length; n < i; n++)
      e[n].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === !1) return;
    t(this);
    const e = this.children;
    for (let n = 0, i = e.length; n < i; n++)
      e[n].traverseVisible(t);
  }
  traverseAncestors(t) {
    const e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0);
    const e = this.children;
    for (let n = 0, i = e.length; n < i; n++)
      e[n].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, e) {
    const n = this.parent;
    if (t === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), e === !0) {
      const i = this.children;
      for (let r = 0, a = i.length; r < a; r++)
        i[r].updateWorldMatrix(!1, !0);
    }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string", n = {};
    e && (t = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, n.metadata = {
      version: 4.6,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const i = {};
    i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.castShadow === !0 && (i.castShadow = !0), this.receiveShadow === !0 && (i.receiveShadow = !0), this.visible === !1 && (i.visible = !1), this.frustumCulled === !1 && (i.frustumCulled = !1), this.renderOrder !== 0 && (i.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), i.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (i.matrixAutoUpdate = !1), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (i.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i.type = "BatchedMesh", i.perObjectFrustumCulled = this.perObjectFrustumCulled, i.sortObjects = this.sortObjects, i.drawRanges = this._drawRanges, i.reservedRanges = this._reservedRanges, i.visibility = this._visibility, i.active = this._active, i.bounds = this._bounds.map((o) => ({
      boxInitialized: o.boxInitialized,
      boxMin: o.box.min.toArray(),
      boxMax: o.box.max.toArray(),
      sphereInitialized: o.sphereInitialized,
      sphereRadius: o.sphere.radius,
      sphereCenter: o.sphere.center.toArray()
    })), i.maxInstanceCount = this._maxInstanceCount, i.maxVertexCount = this._maxVertexCount, i.maxIndexCount = this._maxIndexCount, i.geometryInitialized = this._geometryInitialized, i.geometryCount = this._geometryCount, i.matricesTexture = this._matricesTexture.toJSON(t), this._colorsTexture !== null && (i.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (i.boundingSphere = {
      center: i.boundingSphere.center.toArray(),
      radius: i.boundingSphere.radius
    }), this.boundingBox !== null && (i.boundingBox = {
      min: i.boundingBox.min.toArray(),
      max: i.boundingBox.max.toArray()
    }));
    function r(o, l) {
      return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(t)), l.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (i.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      i.geometry = r(t.geometries, this.geometry);
      const o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        const l = o.shapes;
        if (Array.isArray(l))
          for (let c = 0, h = l.length; c < h; c++) {
            const u = l[c];
            r(t.shapes, u);
          }
        else
          r(t.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const o = [];
        for (let l = 0, c = this.material.length; l < c; l++)
          o.push(r(t.materials, this.material[l]));
        i.material = o;
      } else
        i.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      i.children = [];
      for (let o = 0; o < this.children.length; o++)
        i.children.push(this.children[o].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      i.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        const l = this.animations[o];
        i.animations.push(r(t.animations, l));
      }
    }
    if (e) {
      const o = a(t.geometries), l = a(t.materials), c = a(t.textures), h = a(t.images), u = a(t.shapes), d = a(t.skeletons), f = a(t.animations), g = a(t.nodes);
      o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), d.length > 0 && (n.skeletons = d), f.length > 0 && (n.animations = f), g.length > 0 && (n.nodes = g);
    }
    return n.object = i, n;
    function a(o) {
      const l = [];
      for (const c in o) {
        const h = o[c];
        delete h.metadata, l.push(h);
      }
      return l;
    }
  }
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  copy(t, e = !0) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === !0)
      for (let n = 0; n < t.children.length; n++) {
        const i = t.children[n];
        this.add(i.clone());
      }
    return this;
  }
}
_e.DEFAULT_UP = /* @__PURE__ */ new C(0, 1, 0);
_e.DEFAULT_MATRIX_AUTO_UPDATE = !0;
_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const He = /* @__PURE__ */ new C(), nn = /* @__PURE__ */ new C(), As = /* @__PURE__ */ new C(), sn = /* @__PURE__ */ new C(), Vn = /* @__PURE__ */ new C(), Hn = /* @__PURE__ */ new C(), Zr = /* @__PURE__ */ new C(), Rs = /* @__PURE__ */ new C(), Cs = /* @__PURE__ */ new C(), Ps = /* @__PURE__ */ new C(), Ls = /* @__PURE__ */ new $t(), Is = /* @__PURE__ */ new $t(), Ds = /* @__PURE__ */ new $t();
class Ne {
  constructor(t = new C(), e = new C(), n = new C()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, i) {
    i.subVectors(n, e), He.subVectors(t, e), i.cross(He);
    const r = i.lengthSq();
    return r > 0 ? i.multiplyScalar(1 / Math.sqrt(r)) : i.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(t, e, n, i, r) {
    He.subVectors(i, e), nn.subVectors(n, e), As.subVectors(t, e);
    const a = He.dot(He), o = He.dot(nn), l = He.dot(As), c = nn.dot(nn), h = nn.dot(As), u = a * c - o * o;
    if (u === 0)
      return r.set(0, 0, 0), null;
    const d = 1 / u, f = (c * l - o * h) * d, g = (a * h - o * l) * d;
    return r.set(1 - f - g, g, f);
  }
  static containsPoint(t, e, n, i) {
    return this.getBarycoord(t, e, n, i, sn) === null ? !1 : sn.x >= 0 && sn.y >= 0 && sn.x + sn.y <= 1;
  }
  static getInterpolation(t, e, n, i, r, a, o, l) {
    return this.getBarycoord(t, e, n, i, sn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, sn.x), l.addScaledVector(a, sn.y), l.addScaledVector(o, sn.z), l);
  }
  static getInterpolatedAttribute(t, e, n, i, r, a) {
    return Ls.setScalar(0), Is.setScalar(0), Ds.setScalar(0), Ls.fromBufferAttribute(t, e), Is.fromBufferAttribute(t, n), Ds.fromBufferAttribute(t, i), a.setScalar(0), a.addScaledVector(Ls, r.x), a.addScaledVector(Is, r.y), a.addScaledVector(Ds, r.z), a;
  }
  static isFrontFacing(t, e, n, i) {
    return He.subVectors(n, e), nn.subVectors(t, e), He.cross(nn).dot(i) < 0;
  }
  set(t, e, n) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
  }
  setFromPointsAndIndices(t, e, n, i) {
    return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[i]), this;
  }
  setFromAttributeAndIndices(t, e, n, i) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, i), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  getArea() {
    return He.subVectors(this.c, this.b), nn.subVectors(this.a, this.b), He.cross(nn).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return Ne.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return Ne.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, i, r) {
    return Ne.getInterpolation(t, this.a, this.b, this.c, e, n, i, r);
  }
  containsPoint(t) {
    return Ne.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return Ne.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a, i = this.b, r = this.c;
    let a, o;
    Vn.subVectors(i, n), Hn.subVectors(r, n), Rs.subVectors(t, n);
    const l = Vn.dot(Rs), c = Hn.dot(Rs);
    if (l <= 0 && c <= 0)
      return e.copy(n);
    Cs.subVectors(t, i);
    const h = Vn.dot(Cs), u = Hn.dot(Cs);
    if (h >= 0 && u <= h)
      return e.copy(i);
    const d = l * u - h * c;
    if (d <= 0 && l >= 0 && h <= 0)
      return a = l / (l - h), e.copy(n).addScaledVector(Vn, a);
    Ps.subVectors(t, r);
    const f = Vn.dot(Ps), g = Hn.dot(Ps);
    if (g >= 0 && f <= g)
      return e.copy(r);
    const _ = f * c - l * g;
    if (_ <= 0 && c >= 0 && g <= 0)
      return o = c / (c - g), e.copy(n).addScaledVector(Hn, o);
    const m = h * g - f * u;
    if (m <= 0 && u - h >= 0 && f - g >= 0)
      return Zr.subVectors(r, i), o = (u - h) / (u - h + (f - g)), e.copy(i).addScaledVector(Zr, o);
    const p = 1 / (m + _ + d);
    return a = _ * p, o = d * p, e.copy(n).addScaledVector(Vn, a).addScaledVector(Hn, o);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const go = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, fn = { h: 0, s: 0, l: 0 }, Gi = { h: 0, s: 0, l: 0 };
function Us(s, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? s + (t - s) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? s + (t - s) * 6 * (2 / 3 - e) : s;
}
class Vt {
  constructor(t, e, n) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n);
  }
  set(t, e, n) {
    if (e === void 0 && n === void 0) {
      const i = t;
      i && i.isColor ? this.copy(i) : typeof i == "number" ? this.setHex(i) : typeof i == "string" && this.setStyle(i);
    } else
      this.setRGB(t, e, n);
    return this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t, e = he) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, Yt.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, i = Yt.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, Yt.toWorkingColorSpace(this, i), this;
  }
  setHSL(t, e, n, i = Yt.workingColorSpace) {
    if (t = pr(t, 1), e = Ot(e, 0, 1), n = Ot(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e, a = 2 * n - r;
      this.r = Us(a, r, t + 1 / 3), this.g = Us(a, r, t), this.b = Us(a, r, t - 1 / 3);
    }
    return Yt.toWorkingColorSpace(this, i), this;
  }
  setStyle(t, e = he) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let i;
    if (i = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r;
      const a = i[1], o = i[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(r[4]), this.setRGB(
              Math.min(255, parseInt(r[1], 10)) / 255,
              Math.min(255, parseInt(r[2], 10)) / 255,
              Math.min(255, parseInt(r[3], 10)) / 255,
              e
            );
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(r[4]), this.setRGB(
              Math.min(100, parseInt(r[1], 10)) / 100,
              Math.min(100, parseInt(r[2], 10)) / 100,
              Math.min(100, parseInt(r[3], 10)) / 100,
              e
            );
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(r[4]), this.setHSL(
              parseFloat(r[1]) / 360,
              parseFloat(r[2]) / 100,
              parseFloat(r[3]) / 100,
              e
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + t);
      }
    } else if (i = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      const r = i[1], a = r.length;
      if (a === 3)
        return this.setRGB(
          parseInt(r.charAt(0), 16) / 15,
          parseInt(r.charAt(1), 16) / 15,
          parseInt(r.charAt(2), 16) / 15,
          e
        );
      if (a === 6)
        return this.setHex(parseInt(r, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0)
      return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = he) {
    const n = go[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = on(t.r), this.g = on(t.g), this.b = on(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = ni(t.r), this.g = ni(t.g), this.b = ni(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = he) {
    return Yt.fromWorkingColorSpace(Me.copy(this), t), Math.round(Ot(Me.r * 255, 0, 255)) * 65536 + Math.round(Ot(Me.g * 255, 0, 255)) * 256 + Math.round(Ot(Me.b * 255, 0, 255));
  }
  getHexString(t = he) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = Yt.workingColorSpace) {
    Yt.fromWorkingColorSpace(Me.copy(this), e);
    const n = Me.r, i = Me.g, r = Me.b, a = Math.max(n, i, r), o = Math.min(n, i, r);
    let l, c;
    const h = (o + a) / 2;
    if (o === a)
      l = 0, c = 0;
    else {
      const u = a - o;
      switch (c = h <= 0.5 ? u / (a + o) : u / (2 - a - o), a) {
        case n:
          l = (i - r) / u + (i < r ? 6 : 0);
          break;
        case i:
          l = (r - n) / u + 2;
          break;
        case r:
          l = (n - i) / u + 4;
          break;
      }
      l /= 6;
    }
    return t.h = l, t.s = c, t.l = h, t;
  }
  getRGB(t, e = Yt.workingColorSpace) {
    return Yt.fromWorkingColorSpace(Me.copy(this), e), t.r = Me.r, t.g = Me.g, t.b = Me.b, t;
  }
  getStyle(t = he) {
    Yt.fromWorkingColorSpace(Me.copy(this), t);
    const e = Me.r, n = Me.g, i = Me.b;
    return t !== he ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(i * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(fn), this.setHSL(fn.h + t, fn.s + e, fn.l + n);
  }
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  lerpColors(t, e, n) {
    return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, this;
  }
  lerpHSL(t, e) {
    this.getHSL(fn), t.getHSL(Gi);
    const n = Mi(fn.h, Gi.h, e), i = Mi(fn.s, Gi.s, e), r = Mi(fn.l, Gi.l, e);
    return this.setHSL(n, i, r), this;
  }
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  applyMatrix3(t) {
    const e = this.r, n = this.g, i = this.b, r = t.elements;
    return this.r = r[0] * e + r[3] * n + r[6] * i, this.g = r[1] * e + r[4] * n + r[7] * i, this.b = r[2] * e + r[5] * n + r[8] * i, this;
  }
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const Me = /* @__PURE__ */ new Vt();
Vt.NAMES = go;
let Ol = 0;
class oi extends ai {
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: Ol++ }), this.uuid = Ze(), this.name = "", this.type = "Material", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Vt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
  }
  // onBeforeRender and onBeforeCompile only supported in WebGLRenderer
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(t) {
    if (t !== void 0)
      for (const e in t) {
        const n = t[e];
        if (n === void 0) {
          console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
          continue;
        }
        const i = this[e];
        if (i === void 0) {
          console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
          continue;
        }
        i && i.isColor ? i.set(n) : i && i.isVector3 && n && n.isVector3 ? i.copy(n) : this[e] = n;
      }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    e && (t = {
      textures: {},
      images: {}
    });
    const n = {
      metadata: {
        version: 4.6,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(t).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(t).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(t).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(t).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(t).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== 1 && (n.blending = this.blending), this.side !== 0 && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), this.blendSrc !== 204 && (n.blendSrc = this.blendSrc), this.blendDst !== 205 && (n.blendDst = this.blendDst), this.blendEquation !== 100 && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== 3 && (n.depthFunc = this.depthFunc), this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== 519 && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== 7680 && (n.stencilFail = this.stencilFail), this.stencilZFail !== 7680 && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== 7680 && (n.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.wireframe === !0 && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function i(r) {
      const a = [];
      for (const o in r) {
        const l = r[o];
        delete l.metadata, a.push(l);
      }
      return a;
    }
    if (e) {
      const r = i(t.textures), a = i(t.images);
      r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a);
    }
    return n;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
    const e = t.clippingPlanes;
    let n = null;
    if (e !== null) {
      const i = e.length;
      n = new Array(i);
      for (let r = 0; r !== i; ++r)
        n[r] = e[r].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  onBuild() {
    console.warn("Material: onBuild() has been removed.");
  }
}
class Pi extends oi {
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new Vt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new qe(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const le = /* @__PURE__ */ new C(), Vi = /* @__PURE__ */ new pt();
class Xe {
  constructor(t, e, n = !1) {
    if (Array.isArray(t))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = n, this.usage = 35044, this.updateRanges = [], this.gpuType = 1015, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this;
  }
  copyAt(t, e, n) {
    t *= this.itemSize, n *= e.itemSize;
    for (let i = 0, r = this.itemSize; i < r; i++)
      this.array[t + i] = e.array[n + i];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2)
      for (let e = 0, n = this.count; e < n; e++)
        Vi.fromBufferAttribute(this, e), Vi.applyMatrix3(t), this.setXY(e, Vi.x, Vi.y);
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        le.fromBufferAttribute(this, e), le.applyMatrix3(t), this.setXYZ(e, le.x, le.y, le.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      le.fromBufferAttribute(this, e), le.applyMatrix4(t), this.setXYZ(e, le.x, le.y, le.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      le.fromBufferAttribute(this, e), le.applyNormalMatrix(t), this.setXYZ(e, le.x, le.y, le.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      le.fromBufferAttribute(this, e), le.transformDirection(t), this.setXYZ(e, le.x, le.y, le.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = We(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = te(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = We(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = te(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = We(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = te(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = We(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = te(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = We(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = te(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = te(e, this.array), n = te(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t *= this.itemSize, this.normalized && (e = te(e, this.array), n = te(n, this.array), i = te(i, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, r) {
    return t *= this.itemSize, this.normalized && (e = te(e, this.array), n = te(n, this.array), i = te(i, this.array), r = te(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this.array[t + 3] = r, this;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const t = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (t.name = this.name), this.usage !== 35044 && (t.usage = this.usage), t;
  }
}
class _r extends Xe {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class _o extends Xe {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class xe extends Xe {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let Bl = 0;
const Be = /* @__PURE__ */ new Gt(), Ns = /* @__PURE__ */ new _e(), Wn = /* @__PURE__ */ new C(), Ue = /* @__PURE__ */ new Dn(), pi = /* @__PURE__ */ new Dn(), me = /* @__PURE__ */ new C();
class Ye extends ai {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Bl++ }), this.uuid = Ze(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (fo(t) ? _o : _r)(t, 1) : this.index = t, this;
  }
  setIndirect(t) {
    return this.indirect = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(t) {
    return this.attributes[t];
  }
  setAttribute(t, e) {
    return this.attributes[t] = e, this;
  }
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  addGroup(t, e, n = 0) {
    this.groups.push({
      start: t,
      count: e,
      materialIndex: n
    });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(t, e) {
    this.drawRange.start = t, this.drawRange.count = e;
  }
  applyMatrix4(t) {
    const e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = !0);
    const n = this.attributes.normal;
    if (n !== void 0) {
      const r = new Ut().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = !0;
    }
    const i = this.attributes.tangent;
    return i !== void 0 && (i.transformDirection(t), i.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return Be.makeRotationFromQuaternion(t), this.applyMatrix4(Be), this;
  }
  rotateX(t) {
    return Be.makeRotationX(t), this.applyMatrix4(Be), this;
  }
  rotateY(t) {
    return Be.makeRotationY(t), this.applyMatrix4(Be), this;
  }
  rotateZ(t) {
    return Be.makeRotationZ(t), this.applyMatrix4(Be), this;
  }
  translate(t, e, n) {
    return Be.makeTranslation(t, e, n), this.applyMatrix4(Be), this;
  }
  scale(t, e, n) {
    return Be.makeScale(t, e, n), this.applyMatrix4(Be), this;
  }
  lookAt(t) {
    return Ns.lookAt(t), Ns.updateMatrix(), this.applyMatrix4(Ns.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Wn).negate(), this.translate(Wn.x, Wn.y, Wn.z), this;
  }
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const n = [];
      for (let i = 0, r = t.length; i < r; i++) {
        const a = t[i];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new xe(n, 3));
    } else {
      const n = Math.min(t.length, e.count);
      for (let i = 0; i < n; i++) {
        const r = t[i];
        e.setXYZ(i, r.x, r.y, r.z || 0);
      }
      t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Dn());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new C(-1 / 0, -1 / 0, -1 / 0),
        new C(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e)
        for (let n = 0, i = e.length; n < i; n++) {
          const r = e[n];
          Ue.setFromBufferAttribute(r), this.morphTargetsRelative ? (me.addVectors(this.boundingBox.min, Ue.min), this.boundingBox.expandByPoint(me), me.addVectors(this.boundingBox.max, Ue.max), this.boundingBox.expandByPoint(me)) : (this.boundingBox.expandByPoint(Ue.min), this.boundingBox.expandByPoint(Ue.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Ci());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new C(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if (Ue.setFromBufferAttribute(t), e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r];
          pi.setFromBufferAttribute(o), this.morphTargetsRelative ? (me.addVectors(Ue.min, pi.min), Ue.expandByPoint(me), me.addVectors(Ue.max, pi.max), Ue.expandByPoint(me)) : (Ue.expandByPoint(pi.min), Ue.expandByPoint(pi.max));
        }
      Ue.getCenter(n);
      let i = 0;
      for (let r = 0, a = t.count; r < a; r++)
        me.fromBufferAttribute(t, r), i = Math.max(i, n.distanceToSquared(me));
      if (e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r], l = this.morphTargetsRelative;
          for (let c = 0, h = o.count; c < h; c++)
            me.fromBufferAttribute(o, c), l && (Wn.fromBufferAttribute(t, c), me.add(Wn)), i = Math.max(i, n.distanceToSquared(me));
        }
      this.boundingSphere.radius = Math.sqrt(i), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = e.position, i = e.normal, r = e.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new Xe(new Float32Array(4 * n.count), 4));
    const a = this.getAttribute("tangent"), o = [], l = [];
    for (let P = 0; P < n.count; P++)
      o[P] = new C(), l[P] = new C();
    const c = new C(), h = new C(), u = new C(), d = new pt(), f = new pt(), g = new pt(), _ = new C(), m = new C();
    function p(P, b, S) {
      c.fromBufferAttribute(n, P), h.fromBufferAttribute(n, b), u.fromBufferAttribute(n, S), d.fromBufferAttribute(r, P), f.fromBufferAttribute(r, b), g.fromBufferAttribute(r, S), h.sub(c), u.sub(c), f.sub(d), g.sub(d);
      const L = 1 / (f.x * g.y - g.x * f.y);
      isFinite(L) && (_.copy(h).multiplyScalar(g.y).addScaledVector(u, -f.y).multiplyScalar(L), m.copy(u).multiplyScalar(f.x).addScaledVector(h, -g.x).multiplyScalar(L), o[P].add(_), o[b].add(_), o[S].add(_), l[P].add(m), l[b].add(m), l[S].add(m));
    }
    let E = this.groups;
    E.length === 0 && (E = [{
      start: 0,
      count: t.count
    }]);
    for (let P = 0, b = E.length; P < b; ++P) {
      const S = E[P], L = S.start, O = S.count;
      for (let I = L, z = L + O; I < z; I += 3)
        p(
          t.getX(I + 0),
          t.getX(I + 1),
          t.getX(I + 2)
        );
    }
    const y = new C(), x = new C(), w = new C(), T = new C();
    function R(P) {
      w.fromBufferAttribute(i, P), T.copy(w);
      const b = o[P];
      y.copy(b), y.sub(w.multiplyScalar(w.dot(b))).normalize(), x.crossVectors(T, b);
      const L = x.dot(l[P]) < 0 ? -1 : 1;
      a.setXYZW(P, y.x, y.y, y.z, L);
    }
    for (let P = 0, b = E.length; P < b; ++P) {
      const S = E[P], L = S.start, O = S.count;
      for (let I = L, z = L + O; I < z; I += 3)
        R(t.getX(I + 0)), R(t.getX(I + 1)), R(t.getX(I + 2));
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new Xe(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let d = 0, f = n.count; d < f; d++)
          n.setXYZ(d, 0, 0, 0);
      const i = new C(), r = new C(), a = new C(), o = new C(), l = new C(), c = new C(), h = new C(), u = new C();
      if (t)
        for (let d = 0, f = t.count; d < f; d += 3) {
          const g = t.getX(d + 0), _ = t.getX(d + 1), m = t.getX(d + 2);
          i.fromBufferAttribute(e, g), r.fromBufferAttribute(e, _), a.fromBufferAttribute(e, m), h.subVectors(a, r), u.subVectors(i, r), h.cross(u), o.fromBufferAttribute(n, g), l.fromBufferAttribute(n, _), c.fromBufferAttribute(n, m), o.add(h), l.add(h), c.add(h), n.setXYZ(g, o.x, o.y, o.z), n.setXYZ(_, l.x, l.y, l.z), n.setXYZ(m, c.x, c.y, c.z);
        }
      else
        for (let d = 0, f = e.count; d < f; d += 3)
          i.fromBufferAttribute(e, d + 0), r.fromBufferAttribute(e, d + 1), a.fromBufferAttribute(e, d + 2), h.subVectors(a, r), u.subVectors(i, r), h.cross(u), n.setXYZ(d + 0, h.x, h.y, h.z), n.setXYZ(d + 1, h.x, h.y, h.z), n.setXYZ(d + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++)
      me.fromBufferAttribute(t, e), me.normalize(), t.setXYZ(e, me.x, me.y, me.z);
  }
  toNonIndexed() {
    function t(o, l) {
      const c = o.array, h = o.itemSize, u = o.normalized, d = new c.constructor(l.length * h);
      let f = 0, g = 0;
      for (let _ = 0, m = l.length; _ < m; _++) {
        o.isInterleavedBufferAttribute ? f = l[_] * o.data.stride + o.offset : f = l[_] * h;
        for (let p = 0; p < h; p++)
          d[g++] = c[f++];
      }
      return new Xe(d, h, u);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new Ye(), n = this.index.array, i = this.attributes;
    for (const o in i) {
      const l = i[o], c = t(l, n);
      e.setAttribute(o, c);
    }
    const r = this.morphAttributes;
    for (const o in r) {
      const l = [], c = r[o];
      for (let h = 0, u = c.length; h < u; h++) {
        const d = c[h], f = t(d, n);
        l.push(f);
      }
      e.morphAttributes[o] = l;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    const a = this.groups;
    for (let o = 0, l = a.length; o < l; o++) {
      const c = a[o];
      e.addGroup(c.start, c.count, c.materialIndex);
    }
    return e;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) {
      const l = this.parameters;
      for (const c in l)
        l[c] !== void 0 && (t[c] = l[c]);
      return t;
    }
    t.data = { attributes: {} };
    const e = this.index;
    e !== null && (t.data.index = {
      type: e.array.constructor.name,
      array: Array.prototype.slice.call(e.array)
    });
    const n = this.attributes;
    for (const l in n) {
      const c = n[l];
      t.data.attributes[l] = c.toJSON(t.data);
    }
    const i = {};
    let r = !1;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l], h = [];
      for (let u = 0, d = c.length; u < d; u++) {
        const f = c[u];
        h.push(f.toJSON(t.data));
      }
      h.length > 0 && (i[l] = h, r = !0);
    }
    r && (t.data.morphAttributes = i, t.data.morphTargetsRelative = this.morphTargetsRelative);
    const a = this.groups;
    a.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(a)));
    const o = this.boundingSphere;
    return o !== null && (t.data.boundingSphere = {
      center: o.center.toArray(),
      radius: o.radius
    }), t;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const e = {};
    this.name = t.name;
    const n = t.index;
    n !== null && this.setIndex(n.clone(e));
    const i = t.attributes;
    for (const c in i) {
      const h = i[c];
      this.setAttribute(c, h.clone(e));
    }
    const r = t.morphAttributes;
    for (const c in r) {
      const h = [], u = r[c];
      for (let d = 0, f = u.length; d < f; d++)
        h.push(u[d].clone(e));
      this.morphAttributes[c] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    const a = t.groups;
    for (let c = 0, h = a.length; c < h; c++) {
      const u = a[c];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    const o = t.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    const l = t.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const Jr = /* @__PURE__ */ new Gt(), En = /* @__PURE__ */ new mr(), Hi = /* @__PURE__ */ new Ci(), jr = /* @__PURE__ */ new C(), Wi = /* @__PURE__ */ new C(), Xi = /* @__PURE__ */ new C(), qi = /* @__PURE__ */ new C(), Fs = /* @__PURE__ */ new C(), Yi = /* @__PURE__ */ new C(), Qr = /* @__PURE__ */ new C(), $i = /* @__PURE__ */ new C();
class ge extends _e {
  constructor(t = new Ye(), e = new Pi()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const i = e[n[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = i.length; r < a; r++) {
          const o = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    const n = this.geometry, i = n.attributes.position, r = n.morphAttributes.position, a = n.morphTargetsRelative;
    e.fromBufferAttribute(i, t);
    const o = this.morphTargetInfluences;
    if (r && o) {
      Yi.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        const h = o[l], u = r[l];
        h !== 0 && (Fs.fromBufferAttribute(u, t), a ? Yi.addScaledVector(Fs, h) : Yi.addScaledVector(Fs.sub(e), h));
      }
      e.add(Yi);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.material, r = this.matrixWorld;
    i !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Hi.copy(n.boundingSphere), Hi.applyMatrix4(r), En.copy(t.ray).recast(t.near), !(Hi.containsPoint(En.origin) === !1 && (En.intersectSphere(Hi, jr) === null || En.origin.distanceToSquared(jr) > (t.far - t.near) ** 2)) && (Jr.copy(r).invert(), En.copy(t.ray).applyMatrix4(Jr), !(n.boundingBox !== null && En.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, En)));
  }
  _computeIntersections(t, e, n) {
    let i;
    const r = this.geometry, a = this.material, o = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, d = r.groups, f = r.drawRange;
    if (o !== null)
      if (Array.isArray(a))
        for (let g = 0, _ = d.length; g < _; g++) {
          const m = d[g], p = a[m.materialIndex], E = Math.max(m.start, f.start), y = Math.min(o.count, Math.min(m.start + m.count, f.start + f.count));
          for (let x = E, w = y; x < w; x += 3) {
            const T = o.getX(x), R = o.getX(x + 1), P = o.getX(x + 2);
            i = Ki(this, p, t, n, c, h, u, T, R, P), i && (i.faceIndex = Math.floor(x / 3), i.face.materialIndex = m.materialIndex, e.push(i));
          }
        }
      else {
        const g = Math.max(0, f.start), _ = Math.min(o.count, f.start + f.count);
        for (let m = g, p = _; m < p; m += 3) {
          const E = o.getX(m), y = o.getX(m + 1), x = o.getX(m + 2);
          i = Ki(this, a, t, n, c, h, u, E, y, x), i && (i.faceIndex = Math.floor(m / 3), e.push(i));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(a))
        for (let g = 0, _ = d.length; g < _; g++) {
          const m = d[g], p = a[m.materialIndex], E = Math.max(m.start, f.start), y = Math.min(l.count, Math.min(m.start + m.count, f.start + f.count));
          for (let x = E, w = y; x < w; x += 3) {
            const T = x, R = x + 1, P = x + 2;
            i = Ki(this, p, t, n, c, h, u, T, R, P), i && (i.faceIndex = Math.floor(x / 3), i.face.materialIndex = m.materialIndex, e.push(i));
          }
        }
      else {
        const g = Math.max(0, f.start), _ = Math.min(l.count, f.start + f.count);
        for (let m = g, p = _; m < p; m += 3) {
          const E = m, y = m + 1, x = m + 2;
          i = Ki(this, a, t, n, c, h, u, E, y, x), i && (i.faceIndex = Math.floor(m / 3), e.push(i));
        }
      }
  }
}
function kl(s, t, e, n, i, r, a, o) {
  let l;
  if (t.side === 1 ? l = n.intersectTriangle(a, r, i, !0, o) : l = n.intersectTriangle(i, r, a, t.side === 0, o), l === null) return null;
  $i.copy(o), $i.applyMatrix4(s.matrixWorld);
  const c = e.ray.origin.distanceTo($i);
  return c < e.near || c > e.far ? null : {
    distance: c,
    point: $i.clone(),
    object: s
  };
}
function Ki(s, t, e, n, i, r, a, o, l, c) {
  s.getVertexPosition(o, Wi), s.getVertexPosition(l, Xi), s.getVertexPosition(c, qi);
  const h = kl(s, t, e, n, Wi, Xi, qi, Qr);
  if (h) {
    const u = new C();
    Ne.getBarycoord(Qr, Wi, Xi, qi, u), i && (h.uv = Ne.getInterpolatedAttribute(i, o, l, c, u, new pt())), r && (h.uv1 = Ne.getInterpolatedAttribute(r, o, l, c, u, new pt())), a && (h.normal = Ne.getInterpolatedAttribute(a, o, l, c, u, new C()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const d = {
      a: o,
      b: l,
      c,
      normal: new C(),
      materialIndex: 0
    };
    Ne.getNormal(Wi, Xi, qi, d.normal), h.face = d, h.barycoord = u;
  }
  return h;
}
class li extends Ye {
  constructor(t = 1, e = 1, n = 1, i = 1, r = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: t,
      height: e,
      depth: n,
      widthSegments: i,
      heightSegments: r,
      depthSegments: a
    };
    const o = this;
    i = Math.floor(i), r = Math.floor(r), a = Math.floor(a);
    const l = [], c = [], h = [], u = [];
    let d = 0, f = 0;
    g("z", "y", "x", -1, -1, n, e, t, a, r, 0), g("z", "y", "x", 1, -1, n, e, -t, a, r, 1), g("x", "z", "y", 1, 1, t, n, e, i, a, 2), g("x", "z", "y", 1, -1, t, n, -e, i, a, 3), g("x", "y", "z", 1, -1, t, e, n, i, r, 4), g("x", "y", "z", -1, -1, t, e, -n, i, r, 5), this.setIndex(l), this.setAttribute("position", new xe(c, 3)), this.setAttribute("normal", new xe(h, 3)), this.setAttribute("uv", new xe(u, 2));
    function g(_, m, p, E, y, x, w, T, R, P, b) {
      const S = x / R, L = w / P, O = x / 2, I = w / 2, z = T / 2, W = R + 1, G = P + 1;
      let Y = 0, B = 0;
      const et = new C();
      for (let Z = 0; Z < G; Z++) {
        const ft = Z * L - I;
        for (let At = 0; At < W; At++) {
          const Ht = At * S - O;
          et[_] = Ht * E, et[m] = ft * y, et[p] = z, c.push(et.x, et.y, et.z), et[_] = 0, et[m] = 0, et[p] = T > 0 ? 1 : -1, h.push(et.x, et.y, et.z), u.push(At / R), u.push(1 - Z / P), Y += 1;
        }
      }
      for (let Z = 0; Z < P; Z++)
        for (let ft = 0; ft < R; ft++) {
          const At = d + ft + W * Z, Ht = d + ft + W * (Z + 1), q = d + (ft + 1) + W * (Z + 1), nt = d + (ft + 1) + W * Z;
          l.push(At, Ht, nt), l.push(Ht, q, nt), B += 6;
        }
      o.addGroup(f, B, b), f += B, d += Y;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new li(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function si(s) {
  const t = {};
  for (const e in s) {
    t[e] = {};
    for (const n in s[e]) {
      const i = s[e][n];
      i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion) ? i.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[e][n] = null) : t[e][n] = i.clone() : Array.isArray(i) ? t[e][n] = i.slice() : t[e][n] = i;
    }
  }
  return t;
}
function Ae(s) {
  const t = {};
  for (let e = 0; e < s.length; e++) {
    const n = si(s[e]);
    for (const i in n)
      t[i] = n[i];
  }
  return t;
}
function zl(s) {
  const t = [];
  for (let e = 0; e < s.length; e++)
    t.push(s[e].clone());
  return t;
}
function vo(s) {
  const t = s.getRenderTarget();
  return t === null ? s.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : Yt.workingColorSpace;
}
const Gl = { clone: si, merge: Ae };
var Vl = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Hl = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class ln extends oi {
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Vl, this.fragmentShader = Hl, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
      clipCullDistance: !1,
      // set to use vertex shader clipping
      multiDraw: !1
      // set to use vertex shader multi_draw / enable gl_DrawID
    }, this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv1: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, t !== void 0 && this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = si(t.uniforms), this.uniformsGroups = zl(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (const i in this.uniforms) {
      const a = this.uniforms[i].value;
      a && a.isTexture ? e.uniforms[i] = {
        type: "t",
        value: a.toJSON(t).uuid
      } : a && a.isColor ? e.uniforms[i] = {
        type: "c",
        value: a.getHex()
      } : a && a.isVector2 ? e.uniforms[i] = {
        type: "v2",
        value: a.toArray()
      } : a && a.isVector3 ? e.uniforms[i] = {
        type: "v3",
        value: a.toArray()
      } : a && a.isVector4 ? e.uniforms[i] = {
        type: "v4",
        value: a.toArray()
      } : a && a.isMatrix3 ? e.uniforms[i] = {
        type: "m3",
        value: a.toArray()
      } : a && a.isMatrix4 ? e.uniforms[i] = {
        type: "m4",
        value: a.toArray()
      } : e.uniforms[i] = {
        value: a
      };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    const n = {};
    for (const i in this.extensions)
      this.extensions[i] === !0 && (n[i] = !0);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
}
class xo extends _e {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new Gt(), this.projectionMatrix = new Gt(), this.projectionMatrixInverse = new Gt(), this.coordinateSystem = 2e3;
  }
  copy(t, e) {
    return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this;
  }
  getWorldDirection(t) {
    return super.getWorldDirection(t).negate();
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(t, e) {
    super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const pn = /* @__PURE__ */ new C(), ta = /* @__PURE__ */ new pt(), ea = /* @__PURE__ */ new pt();
class Pe extends xo {
  constructor(t = 50, e = 1, n = 0.1, i = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = i, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
  }
  /**
   * Sets the FOV by focal length in respect to the current .filmGauge.
   *
   * The default film gauge is 35, so that the focal length can be specified for
   * a 35mm (full frame) camera.
   *
   * @param {number} focalLength - Values for focal length and film gauge must have the same unit.
   */
  setFocalLength(t) {
    const e = 0.5 * this.getFilmHeight() / t;
    this.fov = wi * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   *
   * @returns {number}
   */
  getFocalLength() {
    const t = Math.tan(Si * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return wi * 2 * Math.atan(
      Math.tan(Si * 0.5 * this.fov) / this.zoom
    );
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  /**
   * Computes the 2D bounds of the camera's viewable rectangle at a given distance along the viewing direction.
   * Sets minTarget and maxTarget to the coordinates of the lower-left and upper-right corners of the view rectangle.
   *
   * @param {number} distance
   * @param {Vector2} minTarget
   * @param {Vector2} maxTarget
   */
  getViewBounds(t, e, n) {
    pn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(pn.x, pn.y).multiplyScalar(-t / pn.z), pn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(pn.x, pn.y).multiplyScalar(-t / pn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   *
   * @param {number} distance
   * @param {Vector2} target - Vector2 target used to store result where x is width and y is height.
   * @returns {Vector2}
   */
  getViewSize(t, e) {
    return this.getViewBounds(t, ta, ea), e.subVectors(ea, ta);
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * For example, if you have 3x2 monitors and each monitor is 1920x1080 and
   * the monitors are in grid like this
   *
   *   +---+---+---+
   *   | A | B | C |
   *   +---+---+---+
   *   | D | E | F |
   *   +---+---+---+
   *
   * then for each monitor you would call it like this
   *
   *   const w = 1920;
   *   const h = 1080;
   *   const fullWidth = w * 3;
   *   const fullHeight = h * 2;
   *
   *   --A--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 0, w, h );
   *   --B--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 0, w, h );
   *   --C--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 0, w, h );
   *   --D--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 1, w, h );
   *   --E--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 1, w, h );
   *   --F--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 1, w, h );
   *
   *   Note there is no reason monitors have to be the same size or in a grid.
   *
   * @param {number} fullWidth
   * @param {number} fullHeight
   * @param {number} x
   * @param {number} y
   * @param {number} width
   * @param {number} height
   */
  setViewOffset(t, e, n, i, r, a) {
    this.aspect = t / e, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = this.near;
    let e = t * Math.tan(Si * 0.5 * this.fov) / this.zoom, n = 2 * e, i = this.aspect * n, r = -0.5 * i;
    const a = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = a.fullWidth, c = a.fullHeight;
      r += a.offsetX * i / l, e -= a.offsetY * n / c, i *= a.width / l, n *= a.height / c;
    }
    const o = this.filmOffset;
    o !== 0 && (r += t * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + i, e, e - n, t, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}
const Xn = -90, qn = 1;
class Wl extends _e {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const i = new Pe(Xn, qn, t, e);
    i.layers = this.layers, this.add(i);
    const r = new Pe(Xn, qn, t, e);
    r.layers = this.layers, this.add(r);
    const a = new Pe(Xn, qn, t, e);
    a.layers = this.layers, this.add(a);
    const o = new Pe(Xn, qn, t, e);
    o.layers = this.layers, this.add(o);
    const l = new Pe(Xn, qn, t, e);
    l.layers = this.layers, this.add(l);
    const c = new Pe(Xn, qn, t, e);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    const t = this.coordinateSystem, e = this.children.concat(), [n, i, r, a, o, l] = e;
    for (const c of e) this.remove(c);
    if (t === 2e3)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), i.up.set(0, 1, 0), i.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (t === 2001)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), i.up.set(0, -1, 0), i.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (const c of e)
      this.add(c), c.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: i } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    const [r, a, o, l, c, h] = this.children, u = t.getRenderTarget(), d = t.getActiveCubeFace(), f = t.getActiveMipmapLevel(), g = t.xr.enabled;
    t.xr.enabled = !1;
    const _ = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, i), t.render(e, r), t.setRenderTarget(n, 1, i), t.render(e, a), t.setRenderTarget(n, 2, i), t.render(e, o), t.setRenderTarget(n, 3, i), t.render(e, l), t.setRenderTarget(n, 4, i), t.render(e, c), n.texture.generateMipmaps = _, t.setRenderTarget(n, 5, i), t.render(e, h), t.setRenderTarget(u, d, f), t.xr.enabled = g, n.texture.needsPMREMUpdate = !0;
  }
}
class yo extends Ee {
  constructor(t, e, n, i, r, a, o, l, c, h) {
    t = t !== void 0 ? t : [], e = e !== void 0 ? e : 301, super(t, e, n, i, r, a, o, l, c, h), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}
class Xl extends In {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, i = [n, n, n, n, n, n];
    this.texture = new yo(i, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : 1006;
  }
  fromEquirectangularTexture(t, e) {
    this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter;
    const n = {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: (
        /* glsl */
        `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      )
    }, i = new li(5, 5, 5), r = new ln({
      name: "CubemapFromEquirect",
      uniforms: si(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: 1,
      blending: 0
    });
    r.uniforms.tEquirect.value = e;
    const a = new ge(i, r), o = e.minFilter;
    return e.minFilter === 1008 && (e.minFilter = 1006), new Wl(1, 10, this).update(t, a), e.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(t, e, n, i) {
    const r = t.getRenderTarget();
    for (let a = 0; a < 6; a++)
      t.setRenderTarget(this, a), t.clear(e, n, i);
    t.setRenderTarget(r);
  }
}
class vr {
  constructor(t, e = 1, n = 1e3) {
    this.isFog = !0, this.name = "", this.color = new Vt(t), this.near = e, this.far = n;
  }
  clone() {
    return new vr(this.color, this.near, this.far);
  }
  toJSON() {
    return {
      type: "Fog",
      name: this.name,
      color: this.color.getHex(),
      near: this.near,
      far: this.far
    };
  }
}
class So extends _e {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new qe(), this.environmentIntensity = 1, this.environmentRotation = new qe(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}
class ql {
  constructor(t, e) {
    this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = 35044, this.updateRanges = [], this.version = 0, this.uuid = Ze();
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.array = new t.array.constructor(t.array), this.count = t.count, this.stride = t.stride, this.usage = t.usage, this;
  }
  copyAt(t, e, n) {
    t *= this.stride, n *= e.stride;
    for (let i = 0, r = this.stride; i < r; i++)
      this.array[t + i] = e.array[n + i];
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  clone(t) {
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Ze()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Ze()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride
    };
  }
}
const we = /* @__PURE__ */ new C();
class ds {
  constructor(t, e, n, i = !1) {
    this.isInterleavedBufferAttribute = !0, this.name = "", this.data = t, this.itemSize = e, this.offset = n, this.normalized = i;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(t) {
    this.data.needsUpdate = t;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.data.count; e < n; e++)
      we.fromBufferAttribute(this, e), we.applyMatrix4(t), this.setXYZ(e, we.x, we.y, we.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      we.fromBufferAttribute(this, e), we.applyNormalMatrix(t), this.setXYZ(e, we.x, we.y, we.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      we.fromBufferAttribute(this, e), we.transformDirection(t), this.setXYZ(e, we.x, we.y, we.z);
    return this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.data.stride + this.offset + e];
    return this.normalized && (n = We(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = te(n, this.array)), this.data.array[t * this.data.stride + this.offset + e] = n, this;
  }
  setX(t, e) {
    return this.normalized && (e = te(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = te(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = te(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = te(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    let e = this.data.array[t * this.data.stride + this.offset];
    return this.normalized && (e = We(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = We(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = We(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = We(e, this.array)), e;
  }
  setXY(t, e, n) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = te(e, this.array), n = te(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = te(e, this.array), n = te(n, this.array), i = te(i, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = te(e, this.array), n = te(n, this.array), i = te(i, this.array), r = te(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this.data.array[t + 3] = r, this;
  }
  clone(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const i = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++)
          e.push(this.data.array[i + r]);
      }
      return new Xe(new this.array.constructor(e), this.itemSize, this.normalized);
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new ds(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const i = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++)
          e.push(this.data.array[i + r]);
      }
      return {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: e,
        normalized: this.normalized
      };
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)), {
        isInterleavedBufferAttribute: !0,
        itemSize: this.itemSize,
        data: this.data.uuid,
        offset: this.offset,
        normalized: this.normalized
      };
  }
}
class Li extends oi {
  constructor(t) {
    super(), this.isSpriteMaterial = !0, this.type = "SpriteMaterial", this.color = new Vt(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
let Yn;
const mi = /* @__PURE__ */ new C(), $n = /* @__PURE__ */ new C(), Kn = /* @__PURE__ */ new C(), Zn = /* @__PURE__ */ new pt(), gi = /* @__PURE__ */ new pt(), Mo = /* @__PURE__ */ new Gt(), Zi = /* @__PURE__ */ new C(), _i = /* @__PURE__ */ new C(), Ji = /* @__PURE__ */ new C(), na = /* @__PURE__ */ new pt(), Os = /* @__PURE__ */ new pt(), ia = /* @__PURE__ */ new pt();
class ps extends _e {
  constructor(t = new Li()) {
    if (super(), this.isSprite = !0, this.type = "Sprite", Yn === void 0) {
      Yn = new Ye();
      const e = new Float32Array([
        -0.5,
        -0.5,
        0,
        0,
        0,
        0.5,
        -0.5,
        0,
        1,
        0,
        0.5,
        0.5,
        0,
        1,
        1,
        -0.5,
        0.5,
        0,
        0,
        1
      ]), n = new ql(e, 5);
      Yn.setIndex([0, 1, 2, 0, 2, 3]), Yn.setAttribute("position", new ds(n, 3, 0, !1)), Yn.setAttribute("uv", new ds(n, 2, 3, !1));
    }
    this.geometry = Yn, this.material = t, this.center = new pt(0.5, 0.5);
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), $n.setFromMatrixScale(this.matrixWorld), Mo.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), Kn.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && $n.multiplyScalar(-Kn.z);
    const n = this.material.rotation;
    let i, r;
    n !== 0 && (r = Math.cos(n), i = Math.sin(n));
    const a = this.center;
    ji(Zi.set(-0.5, -0.5, 0), Kn, a, $n, i, r), ji(_i.set(0.5, -0.5, 0), Kn, a, $n, i, r), ji(Ji.set(0.5, 0.5, 0), Kn, a, $n, i, r), na.set(0, 0), Os.set(1, 0), ia.set(1, 1);
    let o = t.ray.intersectTriangle(Zi, _i, Ji, !1, mi);
    if (o === null && (ji(_i.set(-0.5, 0.5, 0), Kn, a, $n, i, r), Os.set(0, 1), o = t.ray.intersectTriangle(Zi, Ji, _i, !1, mi), o === null))
      return;
    const l = t.ray.origin.distanceTo(mi);
    l < t.near || l > t.far || e.push({
      distance: l,
      point: mi.clone(),
      uv: Ne.getInterpolation(mi, Zi, _i, Ji, na, Os, ia, new pt()),
      face: null,
      object: this
    });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
}
function ji(s, t, e, n, i, r) {
  Zn.subVectors(s, e).addScalar(0.5).multiply(n), i !== void 0 ? (gi.x = r * Zn.x - i * Zn.y, gi.y = i * Zn.x + r * Zn.y) : gi.copy(Zn), s.copy(t), s.x += gi.x, s.y += gi.y, s.applyMatrix4(Mo);
}
const sa = /* @__PURE__ */ new C(), ra = /* @__PURE__ */ new $t(), aa = /* @__PURE__ */ new $t(), Yl = /* @__PURE__ */ new C(), oa = /* @__PURE__ */ new Gt(), Qi = /* @__PURE__ */ new C(), Bs = /* @__PURE__ */ new Ci(), la = /* @__PURE__ */ new Gt(), ks = /* @__PURE__ */ new mr();
class $l extends ge {
  constructor(t, e) {
    super(t, e), this.isSkinnedMesh = !0, this.type = "SkinnedMesh", this.bindMode = Fr, this.bindMatrix = new Gt(), this.bindMatrixInverse = new Gt(), this.boundingBox = null, this.boundingSphere = null;
  }
  computeBoundingBox() {
    const t = this.geometry;
    this.boundingBox === null && (this.boundingBox = new Dn()), this.boundingBox.makeEmpty();
    const e = t.getAttribute("position");
    for (let n = 0; n < e.count; n++)
      this.getVertexPosition(n, Qi), this.boundingBox.expandByPoint(Qi);
  }
  computeBoundingSphere() {
    const t = this.geometry;
    this.boundingSphere === null && (this.boundingSphere = new Ci()), this.boundingSphere.makeEmpty();
    const e = t.getAttribute("position");
    for (let n = 0; n < e.count; n++)
      this.getVertexPosition(n, Qi), this.boundingSphere.expandByPoint(Qi);
  }
  copy(t, e) {
    return super.copy(t, e), this.bindMode = t.bindMode, this.bindMatrix.copy(t.bindMatrix), this.bindMatrixInverse.copy(t.bindMatrixInverse), this.skeleton = t.skeleton, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
  }
  raycast(t, e) {
    const n = this.material, i = this.matrixWorld;
    n !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Bs.copy(this.boundingSphere), Bs.applyMatrix4(i), t.ray.intersectsSphere(Bs) !== !1 && (la.copy(i).invert(), ks.copy(t.ray).applyMatrix4(la), !(this.boundingBox !== null && ks.intersectsBox(this.boundingBox) === !1) && this._computeIntersections(t, e, ks)));
  }
  getVertexPosition(t, e) {
    return super.getVertexPosition(t, e), this.applyBoneTransform(t, e), e;
  }
  bind(t, e) {
    this.skeleton = t, e === void 0 && (this.updateMatrixWorld(!0), this.skeleton.calculateInverses(), e = this.matrixWorld), this.bindMatrix.copy(e), this.bindMatrixInverse.copy(e).invert();
  }
  pose() {
    this.skeleton.pose();
  }
  normalizeSkinWeights() {
    const t = new $t(), e = this.geometry.attributes.skinWeight;
    for (let n = 0, i = e.count; n < i; n++) {
      t.fromBufferAttribute(e, n);
      const r = 1 / t.manhattanLength();
      r !== 1 / 0 ? t.multiplyScalar(r) : t.set(1, 0, 0, 0), e.setXYZW(n, t.x, t.y, t.z, t.w);
    }
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.bindMode === Fr ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === il ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode);
  }
  applyBoneTransform(t, e) {
    const n = this.skeleton, i = this.geometry;
    ra.fromBufferAttribute(i.attributes.skinIndex, t), aa.fromBufferAttribute(i.attributes.skinWeight, t), sa.copy(e).applyMatrix4(this.bindMatrix), e.set(0, 0, 0);
    for (let r = 0; r < 4; r++) {
      const a = aa.getComponent(r);
      if (a !== 0) {
        const o = ra.getComponent(r);
        oa.multiplyMatrices(n.bones[o].matrixWorld, n.boneInverses[o]), e.addScaledVector(Yl.copy(sa).applyMatrix4(oa), a);
      }
    }
    return e.applyMatrix4(this.bindMatrixInverse);
  }
}
class Eo extends _e {
  constructor() {
    super(), this.isBone = !0, this.type = "Bone";
  }
}
class Ai extends Ee {
  constructor(t = null, e = 1, n = 1, i, r, a, o, l, c = 1003, h = 1003, u, d) {
    super(null, a, o, l, c, h, i, r, u, d), this.isDataTexture = !0, this.image = { data: t, width: e, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
const ca = /* @__PURE__ */ new Gt(), Kl = /* @__PURE__ */ new Gt();
class xr {
  constructor(t = [], e = []) {
    this.uuid = Ze(), this.bones = t.slice(0), this.boneInverses = e, this.boneMatrices = null, this.boneTexture = null, this.init();
  }
  init() {
    const t = this.bones, e = this.boneInverses;
    if (this.boneMatrices = new Float32Array(t.length * 16), e.length === 0)
      this.calculateInverses();
    else if (t.length !== e.length) {
      console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."), this.boneInverses = [];
      for (let n = 0, i = this.bones.length; n < i; n++)
        this.boneInverses.push(new Gt());
    }
  }
  calculateInverses() {
    this.boneInverses.length = 0;
    for (let t = 0, e = this.bones.length; t < e; t++) {
      const n = new Gt();
      this.bones[t] && n.copy(this.bones[t].matrixWorld).invert(), this.boneInverses.push(n);
    }
  }
  pose() {
    for (let t = 0, e = this.bones.length; t < e; t++) {
      const n = this.bones[t];
      n && n.matrixWorld.copy(this.boneInverses[t]).invert();
    }
    for (let t = 0, e = this.bones.length; t < e; t++) {
      const n = this.bones[t];
      n && (n.parent && n.parent.isBone ? (n.matrix.copy(n.parent.matrixWorld).invert(), n.matrix.multiply(n.matrixWorld)) : n.matrix.copy(n.matrixWorld), n.matrix.decompose(n.position, n.quaternion, n.scale));
    }
  }
  update() {
    const t = this.bones, e = this.boneInverses, n = this.boneMatrices, i = this.boneTexture;
    for (let r = 0, a = t.length; r < a; r++) {
      const o = t[r] ? t[r].matrixWorld : Kl;
      ca.multiplyMatrices(o, e[r]), ca.toArray(n, r * 16);
    }
    i !== null && (i.needsUpdate = !0);
  }
  clone() {
    return new xr(this.bones, this.boneInverses);
  }
  computeBoneTexture() {
    let t = Math.sqrt(this.bones.length * 4);
    t = Math.ceil(t / 4) * 4, t = Math.max(t, 4);
    const e = new Float32Array(t * t * 4);
    e.set(this.boneMatrices);
    const n = new Ai(e, t, t, 1023, 1015);
    return n.needsUpdate = !0, this.boneMatrices = e, this.boneTexture = n, this;
  }
  getBoneByName(t) {
    for (let e = 0, n = this.bones.length; e < n; e++) {
      const i = this.bones[e];
      if (i.name === t)
        return i;
    }
  }
  dispose() {
    this.boneTexture !== null && (this.boneTexture.dispose(), this.boneTexture = null);
  }
  fromJSON(t, e) {
    this.uuid = t.uuid;
    for (let n = 0, i = t.bones.length; n < i; n++) {
      const r = t.bones[n];
      let a = e[r];
      a === void 0 && (console.warn("THREE.Skeleton: No bone found with UUID:", r), a = new Eo()), this.bones.push(a), this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]));
    }
    return this.init(), this;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "Skeleton",
        generator: "Skeleton.toJSON"
      },
      bones: [],
      boneInverses: []
    };
    t.uuid = this.uuid;
    const e = this.bones, n = this.boneInverses;
    for (let i = 0, r = e.length; i < r; i++) {
      const a = e[i];
      t.bones.push(a.uuid);
      const o = n[i];
      t.boneInverses.push(o.toArray());
    }
    return t;
  }
}
const zs = /* @__PURE__ */ new C(), Zl = /* @__PURE__ */ new C(), Jl = /* @__PURE__ */ new Ut();
class An {
  constructor(t = new C(1, 0, 0), e = 0) {
    this.isPlane = !0, this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, n, i) {
    return this.normal.set(t, e, n), this.constant = i, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, n) {
    const i = zs.subVectors(n, e).cross(Zl.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(i, t), this;
  }
  copy(t) {
    return this.normal.copy(t.normal), this.constant = t.constant, this;
  }
  normalize() {
    const t = 1 / this.normal.length();
    return this.normal.multiplyScalar(t), this.constant *= t, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  projectPoint(t, e) {
    return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
  }
  intersectLine(t, e) {
    const n = t.delta(zs), i = this.normal.dot(n);
    if (i === 0)
      return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    const r = -(t.start.dot(this.normal) + this.constant) / i;
    return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r);
  }
  intersectsLine(t) {
    const e = this.distanceToPoint(t.start), n = this.distanceToPoint(t.end);
    return e < 0 && n > 0 || n < 0 && e > 0;
  }
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  coplanarPoint(t) {
    return t.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(t, e) {
    const n = e || Jl.getNormalMatrix(t), i = this.coplanarPoint(zs).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -i.dot(r), this;
  }
  translate(t) {
    return this.constant -= t.dot(this.normal), this;
  }
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const bn = /* @__PURE__ */ new Ci(), ts = /* @__PURE__ */ new C();
class yr {
  constructor(t = new An(), e = new An(), n = new An(), i = new An(), r = new An(), a = new An()) {
    this.planes = [t, e, n, i, r, a];
  }
  set(t, e, n, i, r, a) {
    const o = this.planes;
    return o[0].copy(t), o[1].copy(e), o[2].copy(n), o[3].copy(i), o[4].copy(r), o[5].copy(a), this;
  }
  copy(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = 2e3) {
    const n = this.planes, i = t.elements, r = i[0], a = i[1], o = i[2], l = i[3], c = i[4], h = i[5], u = i[6], d = i[7], f = i[8], g = i[9], _ = i[10], m = i[11], p = i[12], E = i[13], y = i[14], x = i[15];
    if (n[0].setComponents(l - r, d - c, m - f, x - p).normalize(), n[1].setComponents(l + r, d + c, m + f, x + p).normalize(), n[2].setComponents(l + a, d + h, m + g, x + E).normalize(), n[3].setComponents(l - a, d - h, m - g, x - E).normalize(), n[4].setComponents(l - o, d - u, m - _, x - y).normalize(), e === 2e3)
      n[5].setComponents(l + o, d + u, m + _, x + y).normalize();
    else if (e === 2001)
      n[5].setComponents(o, u, _, y).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), bn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), bn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(bn);
  }
  intersectsSprite(t) {
    return bn.center.set(0, 0, 0), bn.radius = 0.7071067811865476, bn.applyMatrix4(t.matrixWorld), this.intersectsSphere(bn);
  }
  intersectsSphere(t) {
    const e = this.planes, n = t.center, i = -t.radius;
    for (let r = 0; r < 6; r++)
      if (e[r].distanceToPoint(n) < i)
        return !1;
    return !0;
  }
  intersectsBox(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++) {
      const i = e[n];
      if (ts.x = i.normal.x > 0 ? t.max.x : t.min.x, ts.y = i.normal.y > 0 ? t.max.y : t.min.y, ts.z = i.normal.z > 0 ? t.max.z : t.min.z, i.distanceToPoint(ts) < 0)
        return !1;
    }
    return !0;
  }
  containsPoint(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      if (e[n].distanceToPoint(t) < 0)
        return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class Le extends _e {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
class Sr extends Ee {
  constructor(t, e, n, i, r, a, o, l, c) {
    super(t, e, n, i, r, a, o, l, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}
class bo extends Ee {
  constructor(t, e, n, i, r, a, o, l, c, h = 1026) {
    if (h !== 1026 && h !== 1027)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    n === void 0 && h === 1026 && (n = 1014), n === void 0 && h === 1027 && (n = 1020), super(null, i, r, a, o, l, h, n, c), this.isDepthTexture = !0, this.image = { width: t, height: e }, this.magFilter = o !== void 0 ? o : 1003, this.minFilter = l !== void 0 ? l : 1003, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}
class Je {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200;
  }
  // Virtual base class method to overwrite and implement in subclasses
  //	- t [0 .. 1]
  getPoint() {
    return console.warn("THREE.Curve: .getPoint() not implemented."), null;
  }
  // Get point at relative position in curve according to arc length
  // - u [0 .. 1]
  getPointAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getPoint(n, e);
  }
  // Get sequence of points using getPoint( t )
  getPoints(t = 5) {
    const e = [];
    for (let n = 0; n <= t; n++)
      e.push(this.getPoint(n / t));
    return e;
  }
  // Get sequence of points using getPointAt( u )
  getSpacedPoints(t = 5) {
    const e = [];
    for (let n = 0; n <= t; n++)
      e.push(this.getPointAt(n / t));
    return e;
  }
  // Get total curve arc length
  getLength() {
    const t = this.getLengths();
    return t[t.length - 1];
  }
  // Get list of cumulative segment lengths
  getLengths(t = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate)
      return this.cacheArcLengths;
    this.needsUpdate = !1;
    const e = [];
    let n, i = this.getPoint(0), r = 0;
    e.push(0);
    for (let a = 1; a <= t; a++)
      n = this.getPoint(a / t), r += n.distanceTo(i), e.push(r), i = n;
    return this.cacheArcLengths = e, e;
  }
  updateArcLengths() {
    this.needsUpdate = !0, this.getLengths();
  }
  // Given u ( 0 .. 1 ), get a t to find p. This gives you points which are equidistant
  getUtoTmapping(t, e) {
    const n = this.getLengths();
    let i = 0;
    const r = n.length;
    let a;
    e ? a = e : a = t * n[r - 1];
    let o = 0, l = r - 1, c;
    for (; o <= l; )
      if (i = Math.floor(o + (l - o) / 2), c = n[i] - a, c < 0)
        o = i + 1;
      else if (c > 0)
        l = i - 1;
      else {
        l = i;
        break;
      }
    if (i = l, n[i] === a)
      return i / (r - 1);
    const h = n[i], d = n[i + 1] - h, f = (a - h) / d;
    return (i + f) / (r - 1);
  }
  // Returns a unit vector tangent at t
  // In case any sub curve does not implement its tangent derivation,
  // 2 points a small delta apart will be used to find its gradient
  // which seems to give a reasonable approximation
  getTangent(t, e) {
    let i = t - 1e-4, r = t + 1e-4;
    i < 0 && (i = 0), r > 1 && (r = 1);
    const a = this.getPoint(i), o = this.getPoint(r), l = e || (a.isVector2 ? new pt() : new C());
    return l.copy(o).sub(a).normalize(), l;
  }
  getTangentAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    const n = new C(), i = [], r = [], a = [], o = new C(), l = new Gt();
    for (let f = 0; f <= t; f++) {
      const g = f / t;
      i[f] = this.getTangentAt(g, new C());
    }
    r[0] = new C(), a[0] = new C();
    let c = Number.MAX_VALUE;
    const h = Math.abs(i[0].x), u = Math.abs(i[0].y), d = Math.abs(i[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), o.crossVectors(i[0], n).normalize(), r[0].crossVectors(i[0], o), a[0].crossVectors(i[0], r[0]);
    for (let f = 1; f <= t; f++) {
      if (r[f] = r[f - 1].clone(), a[f] = a[f - 1].clone(), o.crossVectors(i[f - 1], i[f]), o.length() > Number.EPSILON) {
        o.normalize();
        const g = Math.acos(Ot(i[f - 1].dot(i[f]), -1, 1));
        r[f].applyMatrix4(l.makeRotationAxis(o, g));
      }
      a[f].crossVectors(i[f], r[f]);
    }
    if (e === !0) {
      let f = Math.acos(Ot(r[0].dot(r[t]), -1, 1));
      f /= t, i[0].dot(o.crossVectors(r[0], r[t])) > 0 && (f = -f);
      for (let g = 1; g <= t; g++)
        r[g].applyMatrix4(l.makeRotationAxis(i[g], f * g)), a[g].crossVectors(i[g], r[g]);
    }
    return {
      tangents: i,
      normals: r,
      binormals: a
    };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "Curve",
        generator: "Curve.toJSON"
      }
    };
    return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t;
  }
  fromJSON(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
}
class Mr extends Je {
  constructor(t = 0, e = 0, n = 1, i = 1, r = 0, a = Math.PI * 2, o = !1, l = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = i, this.aStartAngle = r, this.aEndAngle = a, this.aClockwise = o, this.aRotation = l;
  }
  getPoint(t, e = new pt()) {
    const n = e, i = Math.PI * 2;
    let r = this.aEndAngle - this.aStartAngle;
    const a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += i;
    for (; r > i; ) r -= i;
    r < Number.EPSILON && (a ? r = 0 : r = i), this.aClockwise === !0 && !a && (r === i ? r = -i : r = r - i);
    const o = this.aStartAngle + t * r;
    let l = this.aX + this.xRadius * Math.cos(o), c = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      const h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), d = l - this.aX, f = c - this.aY;
      l = d * h - f * u + this.aX, c = d * u + f * h + this.aY;
    }
    return n.set(l, c);
  }
  copy(t) {
    return super.copy(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.aX = this.aX, t.aY = this.aY, t.xRadius = this.xRadius, t.yRadius = this.yRadius, t.aStartAngle = this.aStartAngle, t.aEndAngle = this.aEndAngle, t.aClockwise = this.aClockwise, t.aRotation = this.aRotation, t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
}
class jl extends Mr {
  constructor(t, e, n, i, r, a) {
    super(t, e, n, n, i, r, a), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function Er() {
  let s = 0, t = 0, e = 0, n = 0;
  function i(r, a, o, l) {
    s = r, t = o, e = -3 * r + 3 * a - 2 * o - l, n = 2 * r - 2 * a + o + l;
  }
  return {
    initCatmullRom: function(r, a, o, l, c) {
      i(a, o, c * (o - r), c * (l - a));
    },
    initNonuniformCatmullRom: function(r, a, o, l, c, h, u) {
      let d = (a - r) / c - (o - r) / (c + h) + (o - a) / h, f = (o - a) / h - (l - a) / (h + u) + (l - o) / u;
      d *= h, f *= h, i(a, o, d, f);
    },
    calc: function(r) {
      const a = r * r, o = a * r;
      return s + t * r + e * a + n * o;
    }
  };
}
const es = /* @__PURE__ */ new C(), Gs = /* @__PURE__ */ new Er(), Vs = /* @__PURE__ */ new Er(), Hs = /* @__PURE__ */ new Er();
class Ql extends Je {
  constructor(t = [], e = !1, n = "centripetal", i = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = i;
  }
  getPoint(t, e = new C()) {
    const n = e, i = this.points, r = i.length, a = (r - (this.closed ? 0 : 1)) * t;
    let o = Math.floor(a), l = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : l === 0 && o === r - 1 && (o = r - 2, l = 1);
    let c, h;
    this.closed || o > 0 ? c = i[(o - 1) % r] : (es.subVectors(i[0], i[1]).add(i[0]), c = es);
    const u = i[o % r], d = i[(o + 1) % r];
    if (this.closed || o + 2 < r ? h = i[(o + 2) % r] : (es.subVectors(i[r - 1], i[r - 2]).add(i[r - 1]), h = es), this.curveType === "centripetal" || this.curveType === "chordal") {
      const f = this.curveType === "chordal" ? 0.5 : 0.25;
      let g = Math.pow(c.distanceToSquared(u), f), _ = Math.pow(u.distanceToSquared(d), f), m = Math.pow(d.distanceToSquared(h), f);
      _ < 1e-4 && (_ = 1), g < 1e-4 && (g = _), m < 1e-4 && (m = _), Gs.initNonuniformCatmullRom(c.x, u.x, d.x, h.x, g, _, m), Vs.initNonuniformCatmullRom(c.y, u.y, d.y, h.y, g, _, m), Hs.initNonuniformCatmullRom(c.z, u.z, d.z, h.z, g, _, m);
    } else this.curveType === "catmullrom" && (Gs.initCatmullRom(c.x, u.x, d.x, h.x, this.tension), Vs.initCatmullRom(c.y, u.y, d.y, h.y, this.tension), Hs.initCatmullRom(c.z, u.z, d.z, h.z, this.tension));
    return n.set(
      Gs.calc(l),
      Vs.calc(l),
      Hs.calc(l)
    ), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const i = t.points[e];
      this.points.push(i.clone());
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const i = this.points[e];
      t.points.push(i.toArray());
    }
    return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const i = t.points[e];
      this.points.push(new C().fromArray(i));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
}
function ha(s, t, e, n, i) {
  const r = (n - t) * 0.5, a = (i - e) * 0.5, o = s * s, l = s * o;
  return (2 * e - 2 * n + r + a) * l + (-3 * e + 3 * n - 2 * r - a) * o + r * s + e;
}
function tc(s, t) {
  const e = 1 - s;
  return e * e * t;
}
function ec(s, t) {
  return 2 * (1 - s) * s * t;
}
function nc(s, t) {
  return s * s * t;
}
function Ei(s, t, e, n) {
  return tc(s, t) + ec(s, e) + nc(s, n);
}
function ic(s, t) {
  const e = 1 - s;
  return e * e * e * t;
}
function sc(s, t) {
  const e = 1 - s;
  return 3 * e * e * s * t;
}
function rc(s, t) {
  return 3 * (1 - s) * s * s * t;
}
function ac(s, t) {
  return s * s * s * t;
}
function bi(s, t, e, n, i) {
  return ic(s, t) + sc(s, e) + rc(s, n) + ac(s, i);
}
class To extends Je {
  constructor(t = new pt(), e = new pt(), n = new pt(), i = new pt()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new pt()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      bi(t, i.x, r.x, a.x, o.x),
      bi(t, i.y, r.y, a.y, o.y)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}
class oc extends Je {
  constructor(t = new C(), e = new C(), n = new C(), i = new C()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new C()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      bi(t, i.x, r.x, a.x, o.x),
      bi(t, i.y, r.y, a.y, o.y),
      bi(t, i.z, r.z, a.z, o.z)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}
class wo extends Je {
  constructor(t = new pt(), e = new pt()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new pt()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new pt()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class lc extends Je {
  constructor(t = new C(), e = new C()) {
    super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new C()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new C()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class Ao extends Je {
  constructor(t = new pt(), e = new pt(), n = new pt()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new pt()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2;
    return n.set(
      Ei(t, i.x, r.x, a.x),
      Ei(t, i.y, r.y, a.y)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class cc extends Je {
  constructor(t = new C(), e = new C(), n = new C()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new C()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2;
    return n.set(
      Ei(t, i.x, r.x, a.x),
      Ei(t, i.y, r.y, a.y),
      Ei(t, i.z, r.z, a.z)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class Ro extends Je {
  constructor(t = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new pt()) {
    const n = e, i = this.points, r = (i.length - 1) * t, a = Math.floor(r), o = r - a, l = i[a === 0 ? a : a - 1], c = i[a], h = i[a > i.length - 2 ? i.length - 1 : a + 1], u = i[a > i.length - 3 ? i.length - 1 : a + 2];
    return n.set(
      ha(o, l.x, c.x, h.x, u.x),
      ha(o, l.y, c.y, h.y, u.y)
    ), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const i = t.points[e];
      this.points.push(i.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const i = this.points[e];
      t.points.push(i.toArray());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const i = t.points[e];
      this.points.push(new pt().fromArray(i));
    }
    return this;
  }
}
var ua = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: jl,
  CatmullRomCurve3: Ql,
  CubicBezierCurve: To,
  CubicBezierCurve3: oc,
  EllipseCurve: Mr,
  LineCurve: wo,
  LineCurve3: lc,
  QuadraticBezierCurve: Ao,
  QuadraticBezierCurve3: cc,
  SplineCurve: Ro
});
class hc extends Je {
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = !1;
  }
  add(t) {
    this.curves.push(t);
  }
  closePath() {
    const t = this.curves[0].getPoint(0), e = this.curves[this.curves.length - 1].getPoint(1);
    if (!t.equals(e)) {
      const n = t.isVector2 === !0 ? "LineCurve" : "LineCurve3";
      this.curves.push(new ua[n](e, t));
    }
    return this;
  }
  // To get accurate point with reference to
  // entire path distance at time t,
  // following has to be done:
  // 1. Length of each sub path have to be known
  // 2. Locate and identify type of curve
  // 3. Get t for the curve
  // 4. Return curve.getPointAt(t')
  getPoint(t, e) {
    const n = t * this.getLength(), i = this.getCurveLengths();
    let r = 0;
    for (; r < i.length; ) {
      if (i[r] >= n) {
        const a = i[r] - n, o = this.curves[r], l = o.getLength(), c = l === 0 ? 0 : 1 - a / l;
        return o.getPointAt(c, e);
      }
      r++;
    }
    return null;
  }
  // We cannot use the default THREE.Curve getPoint() with getLength() because in
  // THREE.Curve, getLength() depends on getPoint() but in THREE.CurvePath
  // getPoint() depends on getLength
  getLength() {
    const t = this.getCurveLengths();
    return t[t.length - 1];
  }
  // cacheLengths must be recalculated.
  updateArcLengths() {
    this.needsUpdate = !0, this.cacheLengths = null, this.getCurveLengths();
  }
  // Compute lengths and cache them
  // We cannot overwrite getLengths() because UtoT mapping uses it.
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length)
      return this.cacheLengths;
    const t = [];
    let e = 0;
    for (let n = 0, i = this.curves.length; n < i; n++)
      e += this.curves[n].getLength(), t.push(e);
    return this.cacheLengths = t, t;
  }
  getSpacedPoints(t = 40) {
    const e = [];
    for (let n = 0; n <= t; n++)
      e.push(this.getPoint(n / t));
    return this.autoClose && e.push(e[0]), e;
  }
  getPoints(t = 12) {
    const e = [];
    let n;
    for (let i = 0, r = this.curves; i < r.length; i++) {
      const a = r[i], o = a.isEllipseCurve ? t * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? t * a.points.length : t, l = a.getPoints(o);
      for (let c = 0; c < l.length; c++) {
        const h = l[c];
        n && n.equals(h) || (e.push(h), n = h);
      }
    }
    return this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]), e;
  }
  copy(t) {
    super.copy(t), this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      const i = t.curves[e];
      this.curves.push(i.clone());
    }
    return this.autoClose = t.autoClose, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.autoClose = this.autoClose, t.curves = [];
    for (let e = 0, n = this.curves.length; e < n; e++) {
      const i = this.curves[e];
      t.curves.push(i.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      const i = t.curves[e];
      this.curves.push(new ua[i.type]().fromJSON(i));
    }
    return this;
  }
}
class uc extends hc {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new pt(), t && this.setFromPoints(t);
  }
  setFromPoints(t) {
    this.moveTo(t[0].x, t[0].y);
    for (let e = 1, n = t.length; e < n; e++)
      this.lineTo(t[e].x, t[e].y);
    return this;
  }
  moveTo(t, e) {
    return this.currentPoint.set(t, e), this;
  }
  lineTo(t, e) {
    const n = new wo(this.currentPoint.clone(), new pt(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, i) {
    const r = new Ao(
      this.currentPoint.clone(),
      new pt(t, e),
      new pt(n, i)
    );
    return this.curves.push(r), this.currentPoint.set(n, i), this;
  }
  bezierCurveTo(t, e, n, i, r, a) {
    const o = new To(
      this.currentPoint.clone(),
      new pt(t, e),
      new pt(n, i),
      new pt(r, a)
    );
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), n = new Ro(e);
    return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
  }
  arc(t, e, n, i, r, a) {
    const o = this.currentPoint.x, l = this.currentPoint.y;
    return this.absarc(
      t + o,
      e + l,
      n,
      i,
      r,
      a
    ), this;
  }
  absarc(t, e, n, i, r, a) {
    return this.absellipse(t, e, n, n, i, r, a), this;
  }
  ellipse(t, e, n, i, r, a, o, l) {
    const c = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(t + c, e + h, n, i, r, a, o, l), this;
  }
  absellipse(t, e, n, i, r, a, o, l) {
    const c = new Mr(t, e, n, i, r, a, o, l);
    if (this.curves.length > 0) {
      const u = c.getPoint(0);
      u.equals(this.currentPoint) || this.lineTo(u.x, u.y);
    }
    this.curves.push(c);
    const h = c.getPoint(1);
    return this.currentPoint.copy(h), this;
  }
  copy(t) {
    return super.copy(t), this.currentPoint.copy(t.currentPoint), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.currentPoint = this.currentPoint.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this;
  }
}
class br extends Ye {
  constructor(t = [new pt(0, -0.5), new pt(0.5, 0), new pt(0, 0.5)], e = 12, n = 0, i = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = {
      points: t,
      segments: e,
      phiStart: n,
      phiLength: i
    }, e = Math.floor(e), i = Ot(i, 0, Math.PI * 2);
    const r = [], a = [], o = [], l = [], c = [], h = 1 / e, u = new C(), d = new pt(), f = new C(), g = new C(), _ = new C();
    let m = 0, p = 0;
    for (let E = 0; E <= t.length - 1; E++)
      switch (E) {
        case 0:
          m = t[E + 1].x - t[E].x, p = t[E + 1].y - t[E].y, f.x = p * 1, f.y = -m, f.z = p * 0, _.copy(f), f.normalize(), l.push(f.x, f.y, f.z);
          break;
        case t.length - 1:
          l.push(_.x, _.y, _.z);
          break;
        default:
          m = t[E + 1].x - t[E].x, p = t[E + 1].y - t[E].y, f.x = p * 1, f.y = -m, f.z = p * 0, g.copy(f), f.x += _.x, f.y += _.y, f.z += _.z, f.normalize(), l.push(f.x, f.y, f.z), _.copy(g);
      }
    for (let E = 0; E <= e; E++) {
      const y = n + E * h * i, x = Math.sin(y), w = Math.cos(y);
      for (let T = 0; T <= t.length - 1; T++) {
        u.x = t[T].x * x, u.y = t[T].y, u.z = t[T].x * w, a.push(u.x, u.y, u.z), d.x = E / e, d.y = T / (t.length - 1), o.push(d.x, d.y);
        const R = l[3 * T + 0] * x, P = l[3 * T + 1], b = l[3 * T + 0] * w;
        c.push(R, P, b);
      }
    }
    for (let E = 0; E < e; E++)
      for (let y = 0; y < t.length - 1; y++) {
        const x = y + E * t.length, w = x, T = x + t.length, R = x + t.length + 1, P = x + 1;
        r.push(w, T, P), r.push(R, P, T);
      }
    this.setIndex(r), this.setAttribute("position", new xe(a, 3)), this.setAttribute("uv", new xe(o, 2)), this.setAttribute("normal", new xe(c, 3));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new br(t.points, t.segments, t.phiStart, t.phiLength);
  }
}
class Tr extends br {
  constructor(t = 1, e = 1, n = 4, i = 8) {
    const r = new uc();
    r.absarc(0, -e / 2, t, Math.PI * 1.5, 0), r.absarc(0, e / 2, t, 0, Math.PI * 0.5), super(r.getPoints(n), i), this.type = "CapsuleGeometry", this.parameters = {
      radius: t,
      length: e,
      capSegments: n,
      radialSegments: i
    };
  }
  static fromJSON(t) {
    return new Tr(t.radius, t.length, t.capSegments, t.radialSegments);
  }
}
class ri extends Ye {
  constructor(t = 1, e = 1, n = 1, i = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: i
    };
    const r = t / 2, a = e / 2, o = Math.floor(n), l = Math.floor(i), c = o + 1, h = l + 1, u = t / o, d = e / l, f = [], g = [], _ = [], m = [];
    for (let p = 0; p < h; p++) {
      const E = p * d - a;
      for (let y = 0; y < c; y++) {
        const x = y * u - r;
        g.push(x, -E, 0), _.push(0, 0, 1), m.push(y / o), m.push(1 - p / l);
      }
    }
    for (let p = 0; p < l; p++)
      for (let E = 0; E < o; E++) {
        const y = E + c * p, x = E + c * (p + 1), w = E + 1 + c * (p + 1), T = E + 1 + c * p;
        f.push(y, x, T), f.push(x, w, T);
      }
    this.setIndex(f), this.setAttribute("position", new xe(g, 3)), this.setAttribute("normal", new xe(_, 3)), this.setAttribute("uv", new xe(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new ri(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
class Co extends oi {
  constructor(t) {
    super(), this.isMeshLambertMaterial = !0, this.type = "MeshLambertMaterial", this.color = new Vt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Vt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new pt(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new qe(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
class dc extends oi {
  constructor(t) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = 3200, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
  }
}
class fc extends oi {
  constructor(t) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
  }
}
class wr extends _e {
  constructor(t, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new Vt(t), this.intensity = e;
  }
  dispose() {
  }
  copy(t, e) {
    return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay), this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (e.object.target = this.target.uuid), e;
  }
}
const Ws = /* @__PURE__ */ new Gt(), da = /* @__PURE__ */ new C(), fa = /* @__PURE__ */ new C();
class Po {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new pt(512, 512), this.map = null, this.mapPass = null, this.matrix = new Gt(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new yr(), this._frameExtents = new pt(1, 1), this._viewportCount = 1, this._viewports = [
      new $t(0, 0, 1, 1)
    ];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(t) {
    const e = this.camera, n = this.matrix;
    da.setFromMatrixPosition(t.matrixWorld), e.position.copy(da), fa.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(fa), e.updateMatrixWorld(), Ws.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Ws), n.set(
      0.5,
      0,
      0,
      0.5,
      0,
      0.5,
      0,
      0.5,
      0,
      0,
      0.5,
      0.5,
      0,
      0,
      0,
      1
    ), n.multiply(Ws);
  }
  getViewport(t) {
    return this._viewports[t];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(t) {
    return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.mapSize.copy(t.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const t = {};
    return this.intensity !== 1 && (t.intensity = this.intensity), this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(!1).object, delete t.camera.matrix, t;
  }
}
const pa = /* @__PURE__ */ new Gt(), vi = /* @__PURE__ */ new C(), Xs = /* @__PURE__ */ new C();
class pc extends Po {
  constructor() {
    super(new Pe(90, 1, 0.5, 500)), this.isPointLightShadow = !0, this._frameExtents = new pt(4, 2), this._viewportCount = 6, this._viewports = [
      // These viewports map a cube-map onto a 2D texture with the
      // following orientation:
      //
      //  xzXZ
      //   y Y
      //
      // X - Positive x direction
      // x - Negative x direction
      // Y - Positive y direction
      // y - Negative y direction
      // Z - Positive z direction
      // z - Negative z direction
      // positive X
      new $t(2, 1, 1, 1),
      // negative X
      new $t(0, 1, 1, 1),
      // positive Z
      new $t(3, 1, 1, 1),
      // negative Z
      new $t(1, 1, 1, 1),
      // positive Y
      new $t(3, 0, 1, 1),
      // negative Y
      new $t(1, 0, 1, 1)
    ], this._cubeDirections = [
      new C(1, 0, 0),
      new C(-1, 0, 0),
      new C(0, 0, 1),
      new C(0, 0, -1),
      new C(0, 1, 0),
      new C(0, -1, 0)
    ], this._cubeUps = [
      new C(0, 1, 0),
      new C(0, 1, 0),
      new C(0, 1, 0),
      new C(0, 1, 0),
      new C(0, 0, 1),
      new C(0, 0, -1)
    ];
  }
  updateMatrices(t, e = 0) {
    const n = this.camera, i = this.matrix, r = t.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), vi.setFromMatrixPosition(t.matrixWorld), n.position.copy(vi), Xs.copy(n.position), Xs.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(Xs), n.updateMatrixWorld(), i.makeTranslation(-vi.x, -vi.y, -vi.z), pa.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(pa);
  }
}
class ur extends wr {
  constructor(t, e, n = 0, i = 2) {
    super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = i, this.shadow = new pc();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(t) {
    this.intensity = t / (4 * Math.PI);
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t, e) {
    return super.copy(t, e), this.distance = t.distance, this.decay = t.decay, this.shadow = t.shadow.clone(), this;
  }
}
class Lo extends xo {
  constructor(t = -1, e = 1, n = 1, i = -1, r = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = i, this.near = r, this.far = a, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, i, r, a) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, i = (this.top + this.bottom) / 2;
    let r = n - t, a = n + t, o = i + e, l = i - e;
    if (this.view !== null && this.view.enabled) {
      const c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += c * this.view.offsetX, a = r + c * this.view.width, o -= h * this.view.offsetY, l = o - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, a, o, l, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}
class mc extends Po {
  constructor() {
    super(new Lo(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class Io extends wr {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(_e.DEFAULT_UP), this.updateMatrix(), this.target = new _e(), this.shadow = new mc();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class Do extends wr {
  constructor(t, e) {
    super(t, e), this.isAmbientLight = !0, this.type = "AmbientLight";
  }
}
class gc extends Pe {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}
const ma = /* @__PURE__ */ new Gt();
class _c {
  constructor(t, e, n = 0, i = 1 / 0) {
    this.ray = new mr(t, e), this.near = n, this.far = i, this.camera = null, this.layers = new gr(), this.params = {
      Mesh: {},
      Line: { threshold: 1 },
      LOD: {},
      Points: { threshold: 1 },
      Sprite: {}
    };
  }
  set(t, e) {
    this.ray.set(t, e);
  }
  setFromCamera(t, e) {
    e.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(t.x, t.y, 0.5).unproject(e).sub(this.ray.origin).normalize(), this.camera = e) : e.isOrthographicCamera ? (this.ray.origin.set(t.x, t.y, (e.near + e.far) / (e.near - e.far)).unproject(e), this.ray.direction.set(0, 0, -1).transformDirection(e.matrixWorld), this.camera = e) : console.error("THREE.Raycaster: Unsupported camera type: " + e.type);
  }
  setFromXRController(t) {
    return ma.identity().extractRotation(t.matrixWorld), this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(ma), this;
  }
  intersectObject(t, e = !0, n = []) {
    return dr(t, this, n, e), n.sort(ga), n;
  }
  intersectObjects(t, e = !0, n = []) {
    for (let i = 0, r = t.length; i < r; i++)
      dr(t[i], this, n, e);
    return n.sort(ga), n;
  }
}
function ga(s, t) {
  return s.distance - t.distance;
}
function dr(s, t, e, n) {
  let i = !0;
  if (s.layers.test(t.layers) && s.raycast(t, e) === !1 && (i = !1), i === !0 && n === !0) {
    const r = s.children;
    for (let a = 0, o = r.length; a < o; a++)
      dr(r[a], t, e, !0);
  }
}
function _a(s, t, e, n) {
  const i = vc(n);
  switch (e) {
    // https://registry.khronos.org/OpenGL-Refpages/es3.0/html/glTexImage2D.xhtml
    case 1021:
      return s * t;
    case 1024:
      return s * t;
    case 1025:
      return s * t * 2;
    case 1028:
      return s * t / i.components * i.byteLength;
    case 1029:
      return s * t / i.components * i.byteLength;
    case 1030:
      return s * t * 2 / i.components * i.byteLength;
    case 1031:
      return s * t * 2 / i.components * i.byteLength;
    case 1022:
      return s * t * 3 / i.components * i.byteLength;
    case 1023:
      return s * t * 4 / i.components * i.byteLength;
    case 1033:
      return s * t * 4 / i.components * i.byteLength;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_s3tc_srgb/
    case 33776:
    case 33777:
      return Math.floor((s + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case 33778:
    case 33779:
      return Math.floor((s + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_pvrtc/
    case 35841:
    case 35843:
      return Math.max(s, 16) * Math.max(t, 8) / 4;
    case 35840:
    case 35842:
      return Math.max(s, 8) * Math.max(t, 8) / 2;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_etc/
    case 36196:
    case 37492:
      return Math.floor((s + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case 37496:
      return Math.floor((s + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_astc/
    case 37808:
      return Math.floor((s + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case 37809:
      return Math.floor((s + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case 37810:
      return Math.floor((s + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case 37811:
      return Math.floor((s + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case 37812:
      return Math.floor((s + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case 37813:
      return Math.floor((s + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case 37814:
      return Math.floor((s + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case 37815:
      return Math.floor((s + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case 37816:
      return Math.floor((s + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case 37817:
      return Math.floor((s + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case 37818:
      return Math.floor((s + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case 37819:
      return Math.floor((s + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case 37820:
      return Math.floor((s + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case 37821:
      return Math.floor((s + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_bptc/
    case 36492:
    case 36494:
    case 36495:
      return Math.ceil(s / 4) * Math.ceil(t / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_rgtc/
    case 36283:
    case 36284:
      return Math.ceil(s / 4) * Math.ceil(t / 4) * 8;
    case 36285:
    case 36286:
      return Math.ceil(s / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(
    `Unable to determine texture byte length for ${e} format.`
  );
}
function vc(s) {
  switch (s) {
    case 1009:
    case 1010:
      return { byteLength: 1, components: 1 };
    case 1012:
    case 1011:
    case 1016:
      return { byteLength: 2, components: 1 };
    case 1017:
    case 1018:
      return { byteLength: 2, components: 4 };
    case 1014:
    case 1013:
    case 1015:
      return { byteLength: 4, components: 1 };
    case 35902:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${s}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: "172"
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "172");
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
function Uo() {
  let s = null, t = !1, e = null, n = null;
  function i(r, a) {
    e(r, a), n = s.requestAnimationFrame(i);
  }
  return {
    start: function() {
      t !== !0 && e !== null && (n = s.requestAnimationFrame(i), t = !0);
    },
    stop: function() {
      s.cancelAnimationFrame(n), t = !1;
    },
    setAnimationLoop: function(r) {
      e = r;
    },
    setContext: function(r) {
      s = r;
    }
  };
}
function xc(s) {
  const t = /* @__PURE__ */ new WeakMap();
  function e(o, l) {
    const c = o.array, h = o.usage, u = c.byteLength, d = s.createBuffer();
    s.bindBuffer(l, d), s.bufferData(l, c, h), o.onUploadCallback();
    let f;
    if (c instanceof Float32Array)
      f = s.FLOAT;
    else if (c instanceof Uint16Array)
      o.isFloat16BufferAttribute ? f = s.HALF_FLOAT : f = s.UNSIGNED_SHORT;
    else if (c instanceof Int16Array)
      f = s.SHORT;
    else if (c instanceof Uint32Array)
      f = s.UNSIGNED_INT;
    else if (c instanceof Int32Array)
      f = s.INT;
    else if (c instanceof Int8Array)
      f = s.BYTE;
    else if (c instanceof Uint8Array)
      f = s.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray)
      f = s.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return {
      buffer: d,
      type: f,
      bytesPerElement: c.BYTES_PER_ELEMENT,
      version: o.version,
      size: u
    };
  }
  function n(o, l, c) {
    const h = l.array, u = l.updateRanges;
    if (s.bindBuffer(c, o), u.length === 0)
      s.bufferSubData(c, 0, h);
    else {
      u.sort((f, g) => f.start - g.start);
      let d = 0;
      for (let f = 1; f < u.length; f++) {
        const g = u[d], _ = u[f];
        _.start <= g.start + g.count + 1 ? g.count = Math.max(
          g.count,
          _.start + _.count - g.start
        ) : (++d, u[d] = _);
      }
      u.length = d + 1;
      for (let f = 0, g = u.length; f < g; f++) {
        const _ = u[f];
        s.bufferSubData(
          c,
          _.start * h.BYTES_PER_ELEMENT,
          h,
          _.start,
          _.count
        );
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function i(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), t.get(o);
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    const l = t.get(o);
    l && (s.deleteBuffer(l.buffer), t.delete(o));
  }
  function a(o, l) {
    if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
      const h = t.get(o);
      (!h || h.version < o.version) && t.set(o, {
        buffer: o.buffer,
        type: o.type,
        bytesPerElement: o.elementSize,
        version: o.version
      });
      return;
    }
    const c = t.get(o);
    if (c === void 0)
      t.set(o, e(o, l));
    else if (c.version < o.version) {
      if (c.size !== o.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(c.buffer, o, l), c.version = o.version;
    }
  }
  return {
    get: i,
    remove: r,
    update: a
  };
}
var yc = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Sc = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, Mc = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Ec = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, bc = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Tc = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, wc = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, Ac = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Rc = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, Cc = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Pc = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Lc = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Ic = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, Dc = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Uc = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, Nc = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, Fc = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Oc = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Bc = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, kc = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, zc = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Gc = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, Vc = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, Hc = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, Wc = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, Xc = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, qc = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Yc = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, $c = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Kc = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Zc = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Jc = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, jc = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, Qc = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, th = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, eh = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, nh = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, ih = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, sh = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, rh = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, ah = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, oh = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, lh = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, ch = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, hh = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, uh = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, dh = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, fh = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, ph = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, mh = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, gh = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, _h = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, vh = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, xh = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, yh = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, Sh = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Mh = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Eh = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, bh = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Th = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, wh = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Ah = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Rh = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, Ch = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Ph = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Lh = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Ih = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Dh = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Uh = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Nh = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, Fh = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Oh = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, Bh = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, kh = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, zh = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Gh = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, Vh = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, Hh = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Wh = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Xh = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, qh = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Yh = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, $h = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, Kh = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Zh = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Jh = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, jh = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Qh = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, tu = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, eu = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, nu = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, iu = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, su = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, ru = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, au = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, ou = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, lu = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, cu = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, hu = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, uu = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, du = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, fu = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, pu = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, mu = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, gu = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, _u = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, vu = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const xu = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, yu = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Su = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Mu = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Eu = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, bu = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Tu = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, wu = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, Au = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, Ru = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, Cu = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Pu = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Lu = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Iu = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Du = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, Uu = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Nu = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Fu = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Ou = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Bu = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, ku = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, zu = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, Gu = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Vu = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Hu = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, Wu = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Xu = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, qu = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Yu = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, $u = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Ku = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Zu = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Ju = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, ju = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Ft = {
  alphahash_fragment: yc,
  alphahash_pars_fragment: Sc,
  alphamap_fragment: Mc,
  alphamap_pars_fragment: Ec,
  alphatest_fragment: bc,
  alphatest_pars_fragment: Tc,
  aomap_fragment: wc,
  aomap_pars_fragment: Ac,
  batching_pars_vertex: Rc,
  batching_vertex: Cc,
  begin_vertex: Pc,
  beginnormal_vertex: Lc,
  bsdfs: Ic,
  iridescence_fragment: Dc,
  bumpmap_pars_fragment: Uc,
  clipping_planes_fragment: Nc,
  clipping_planes_pars_fragment: Fc,
  clipping_planes_pars_vertex: Oc,
  clipping_planes_vertex: Bc,
  color_fragment: kc,
  color_pars_fragment: zc,
  color_pars_vertex: Gc,
  color_vertex: Vc,
  common: Hc,
  cube_uv_reflection_fragment: Wc,
  defaultnormal_vertex: Xc,
  displacementmap_pars_vertex: qc,
  displacementmap_vertex: Yc,
  emissivemap_fragment: $c,
  emissivemap_pars_fragment: Kc,
  colorspace_fragment: Zc,
  colorspace_pars_fragment: Jc,
  envmap_fragment: jc,
  envmap_common_pars_fragment: Qc,
  envmap_pars_fragment: th,
  envmap_pars_vertex: eh,
  envmap_physical_pars_fragment: dh,
  envmap_vertex: nh,
  fog_vertex: ih,
  fog_pars_vertex: sh,
  fog_fragment: rh,
  fog_pars_fragment: ah,
  gradientmap_pars_fragment: oh,
  lightmap_pars_fragment: lh,
  lights_lambert_fragment: ch,
  lights_lambert_pars_fragment: hh,
  lights_pars_begin: uh,
  lights_toon_fragment: fh,
  lights_toon_pars_fragment: ph,
  lights_phong_fragment: mh,
  lights_phong_pars_fragment: gh,
  lights_physical_fragment: _h,
  lights_physical_pars_fragment: vh,
  lights_fragment_begin: xh,
  lights_fragment_maps: yh,
  lights_fragment_end: Sh,
  logdepthbuf_fragment: Mh,
  logdepthbuf_pars_fragment: Eh,
  logdepthbuf_pars_vertex: bh,
  logdepthbuf_vertex: Th,
  map_fragment: wh,
  map_pars_fragment: Ah,
  map_particle_fragment: Rh,
  map_particle_pars_fragment: Ch,
  metalnessmap_fragment: Ph,
  metalnessmap_pars_fragment: Lh,
  morphinstance_vertex: Ih,
  morphcolor_vertex: Dh,
  morphnormal_vertex: Uh,
  morphtarget_pars_vertex: Nh,
  morphtarget_vertex: Fh,
  normal_fragment_begin: Oh,
  normal_fragment_maps: Bh,
  normal_pars_fragment: kh,
  normal_pars_vertex: zh,
  normal_vertex: Gh,
  normalmap_pars_fragment: Vh,
  clearcoat_normal_fragment_begin: Hh,
  clearcoat_normal_fragment_maps: Wh,
  clearcoat_pars_fragment: Xh,
  iridescence_pars_fragment: qh,
  opaque_fragment: Yh,
  packing: $h,
  premultiplied_alpha_fragment: Kh,
  project_vertex: Zh,
  dithering_fragment: Jh,
  dithering_pars_fragment: jh,
  roughnessmap_fragment: Qh,
  roughnessmap_pars_fragment: tu,
  shadowmap_pars_fragment: eu,
  shadowmap_pars_vertex: nu,
  shadowmap_vertex: iu,
  shadowmask_pars_fragment: su,
  skinbase_vertex: ru,
  skinning_pars_vertex: au,
  skinning_vertex: ou,
  skinnormal_vertex: lu,
  specularmap_fragment: cu,
  specularmap_pars_fragment: hu,
  tonemapping_fragment: uu,
  tonemapping_pars_fragment: du,
  transmission_fragment: fu,
  transmission_pars_fragment: pu,
  uv_pars_fragment: mu,
  uv_pars_vertex: gu,
  uv_vertex: _u,
  worldpos_vertex: vu,
  background_vert: xu,
  background_frag: yu,
  backgroundCube_vert: Su,
  backgroundCube_frag: Mu,
  cube_vert: Eu,
  cube_frag: bu,
  depth_vert: Tu,
  depth_frag: wu,
  distanceRGBA_vert: Au,
  distanceRGBA_frag: Ru,
  equirect_vert: Cu,
  equirect_frag: Pu,
  linedashed_vert: Lu,
  linedashed_frag: Iu,
  meshbasic_vert: Du,
  meshbasic_frag: Uu,
  meshlambert_vert: Nu,
  meshlambert_frag: Fu,
  meshmatcap_vert: Ou,
  meshmatcap_frag: Bu,
  meshnormal_vert: ku,
  meshnormal_frag: zu,
  meshphong_vert: Gu,
  meshphong_frag: Vu,
  meshphysical_vert: Hu,
  meshphysical_frag: Wu,
  meshtoon_vert: Xu,
  meshtoon_frag: qu,
  points_vert: Yu,
  points_frag: $u,
  shadow_vert: Ku,
  shadow_frag: Zu,
  sprite_vert: Ju,
  sprite_frag: ju
}, at = {
  common: {
    diffuse: { value: /* @__PURE__ */ new Vt(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Ut() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Ut() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new Ut() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new Ut() },
    flipEnvMap: { value: -1 },
    reflectivity: { value: 1 },
    // basic, lambert, phong
    ior: { value: 1.5 },
    // physical
    refractionRatio: { value: 0.98 }
    // basic, lambert, phong
  },
  aomap: {
    aoMap: { value: null },
    aoMapIntensity: { value: 1 },
    aoMapTransform: { value: /* @__PURE__ */ new Ut() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new Ut() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new Ut() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new Ut() },
    normalScale: { value: /* @__PURE__ */ new pt(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new Ut() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new Ut() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new Ut() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new Ut() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new Vt(16777215) }
  },
  lights: {
    ambientLightColor: { value: [] },
    lightProbe: { value: [] },
    directionalLights: { value: [], properties: {
      direction: {},
      color: {}
    } },
    directionalLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    directionalShadowMap: { value: [] },
    directionalShadowMatrix: { value: [] },
    spotLights: { value: [], properties: {
      color: {},
      position: {},
      direction: {},
      distance: {},
      coneCos: {},
      penumbraCos: {},
      decay: {}
    } },
    spotLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    spotLightMap: { value: [] },
    spotShadowMap: { value: [] },
    spotLightMatrix: { value: [] },
    pointLights: { value: [], properties: {
      color: {},
      position: {},
      decay: {},
      distance: {}
    } },
    pointLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {},
      shadowCameraNear: {},
      shadowCameraFar: {}
    } },
    pointShadowMap: { value: [] },
    pointShadowMatrix: { value: [] },
    hemisphereLights: { value: [], properties: {
      direction: {},
      skyColor: {},
      groundColor: {}
    } },
    // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
    rectAreaLights: { value: [], properties: {
      color: {},
      position: {},
      width: {},
      height: {}
    } },
    ltc_1: { value: null },
    ltc_2: { value: null }
  },
  points: {
    diffuse: { value: /* @__PURE__ */ new Vt(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Ut() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new Ut() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new Vt(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new pt(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Ut() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Ut() },
    alphaTest: { value: 0 }
  }
}, $e = {
  basic: {
    uniforms: /* @__PURE__ */ Ae([
      at.common,
      at.specularmap,
      at.envmap,
      at.aomap,
      at.lightmap,
      at.fog
    ]),
    vertexShader: Ft.meshbasic_vert,
    fragmentShader: Ft.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ Ae([
      at.common,
      at.specularmap,
      at.envmap,
      at.aomap,
      at.lightmap,
      at.emissivemap,
      at.bumpmap,
      at.normalmap,
      at.displacementmap,
      at.fog,
      at.lights,
      {
        emissive: { value: /* @__PURE__ */ new Vt(0) }
      }
    ]),
    vertexShader: Ft.meshlambert_vert,
    fragmentShader: Ft.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ Ae([
      at.common,
      at.specularmap,
      at.envmap,
      at.aomap,
      at.lightmap,
      at.emissivemap,
      at.bumpmap,
      at.normalmap,
      at.displacementmap,
      at.fog,
      at.lights,
      {
        emissive: { value: /* @__PURE__ */ new Vt(0) },
        specular: { value: /* @__PURE__ */ new Vt(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: Ft.meshphong_vert,
    fragmentShader: Ft.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ Ae([
      at.common,
      at.envmap,
      at.aomap,
      at.lightmap,
      at.emissivemap,
      at.bumpmap,
      at.normalmap,
      at.displacementmap,
      at.roughnessmap,
      at.metalnessmap,
      at.fog,
      at.lights,
      {
        emissive: { value: /* @__PURE__ */ new Vt(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Ft.meshphysical_vert,
    fragmentShader: Ft.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ Ae([
      at.common,
      at.aomap,
      at.lightmap,
      at.emissivemap,
      at.bumpmap,
      at.normalmap,
      at.displacementmap,
      at.gradientmap,
      at.fog,
      at.lights,
      {
        emissive: { value: /* @__PURE__ */ new Vt(0) }
      }
    ]),
    vertexShader: Ft.meshtoon_vert,
    fragmentShader: Ft.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ Ae([
      at.common,
      at.bumpmap,
      at.normalmap,
      at.displacementmap,
      at.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: Ft.meshmatcap_vert,
    fragmentShader: Ft.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ Ae([
      at.points,
      at.fog
    ]),
    vertexShader: Ft.points_vert,
    fragmentShader: Ft.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ Ae([
      at.common,
      at.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: Ft.linedashed_vert,
    fragmentShader: Ft.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ Ae([
      at.common,
      at.displacementmap
    ]),
    vertexShader: Ft.depth_vert,
    fragmentShader: Ft.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ Ae([
      at.common,
      at.bumpmap,
      at.normalmap,
      at.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Ft.meshnormal_vert,
    fragmentShader: Ft.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ Ae([
      at.sprite,
      at.fog
    ]),
    vertexShader: Ft.sprite_vert,
    fragmentShader: Ft.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new Ut() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: Ft.background_vert,
    fragmentShader: Ft.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new Ut() }
    },
    vertexShader: Ft.backgroundCube_vert,
    fragmentShader: Ft.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: Ft.cube_vert,
    fragmentShader: Ft.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: Ft.equirect_vert,
    fragmentShader: Ft.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ Ae([
      at.common,
      at.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new C() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: Ft.distanceRGBA_vert,
    fragmentShader: Ft.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ Ae([
      at.lights,
      at.fog,
      {
        color: { value: /* @__PURE__ */ new Vt(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Ft.shadow_vert,
    fragmentShader: Ft.shadow_frag
  }
};
$e.physical = {
  uniforms: /* @__PURE__ */ Ae([
    $e.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new Ut() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Ut() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new pt(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Ut() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new Ut() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Ut() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new Vt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new Ut() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Ut() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new Ut() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new pt() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new Ut() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new Vt(0) },
      specularColor: { value: /* @__PURE__ */ new Vt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new Ut() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new Ut() },
      anisotropyVector: { value: /* @__PURE__ */ new pt() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new Ut() }
    }
  ]),
  vertexShader: Ft.meshphysical_vert,
  fragmentShader: Ft.meshphysical_frag
};
const ns = { r: 0, b: 0, g: 0 }, Tn = /* @__PURE__ */ new qe(), Qu = /* @__PURE__ */ new Gt();
function td(s, t, e, n, i, r, a) {
  const o = new Vt(0);
  let l = r === !0 ? 0 : 1, c, h, u = null, d = 0, f = null;
  function g(y) {
    let x = y.isScene === !0 ? y.background : null;
    return x && x.isTexture && (x = (y.backgroundBlurriness > 0 ? e : t).get(x)), x;
  }
  function _(y) {
    let x = !1;
    const w = g(y);
    w === null ? p(o, l) : w && w.isColor && (p(w, 1), x = !0);
    const T = s.xr.getEnvironmentBlendMode();
    T === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : T === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (s.autoClear || x) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), s.clear(s.autoClearColor, s.autoClearDepth, s.autoClearStencil));
  }
  function m(y, x) {
    const w = g(x);
    w && (w.isCubeTexture || w.mapping === 306) ? (h === void 0 && (h = new ge(
      new li(1, 1, 1),
      new ln({
        name: "BackgroundCubeMaterial",
        uniforms: si($e.backgroundCube.uniforms),
        vertexShader: $e.backgroundCube.vertexShader,
        fragmentShader: $e.backgroundCube.fragmentShader,
        side: 1,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(T, R, P) {
      this.matrixWorld.copyPosition(P.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), i.update(h)), Tn.copy(x.backgroundRotation), Tn.x *= -1, Tn.y *= -1, Tn.z *= -1, w.isCubeTexture && w.isRenderTargetTexture === !1 && (Tn.y *= -1, Tn.z *= -1), h.material.uniforms.envMap.value = w, h.material.uniforms.flipEnvMap.value = w.isCubeTexture && w.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = x.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = x.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qu.makeRotationFromEuler(Tn)), h.material.toneMapped = Yt.getTransfer(w.colorSpace) !== ee, (u !== w || d !== w.version || f !== s.toneMapping) && (h.material.needsUpdate = !0, u = w, d = w.version, f = s.toneMapping), h.layers.enableAll(), y.unshift(h, h.geometry, h.material, 0, 0, null)) : w && w.isTexture && (c === void 0 && (c = new ge(
      new ri(2, 2),
      new ln({
        name: "BackgroundMaterial",
        uniforms: si($e.background.uniforms),
        vertexShader: $e.background.vertexShader,
        fragmentShader: $e.background.fragmentShader,
        side: 0,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), i.update(c)), c.material.uniforms.t2D.value = w, c.material.uniforms.backgroundIntensity.value = x.backgroundIntensity, c.material.toneMapped = Yt.getTransfer(w.colorSpace) !== ee, w.matrixAutoUpdate === !0 && w.updateMatrix(), c.material.uniforms.uvTransform.value.copy(w.matrix), (u !== w || d !== w.version || f !== s.toneMapping) && (c.material.needsUpdate = !0, u = w, d = w.version, f = s.toneMapping), c.layers.enableAll(), y.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function p(y, x) {
    y.getRGB(ns, vo(s)), n.buffers.color.setClear(ns.r, ns.g, ns.b, x, a);
  }
  function E() {
    h !== void 0 && (h.geometry.dispose(), h.material.dispose()), c !== void 0 && (c.geometry.dispose(), c.material.dispose());
  }
  return {
    getClearColor: function() {
      return o;
    },
    setClearColor: function(y, x = 1) {
      o.set(y), l = x, p(o, l);
    },
    getClearAlpha: function() {
      return l;
    },
    setClearAlpha: function(y) {
      l = y, p(o, l);
    },
    render: _,
    addToRenderList: m,
    dispose: E
  };
}
function ed(s, t) {
  const e = s.getParameter(s.MAX_VERTEX_ATTRIBS), n = {}, i = d(null);
  let r = i, a = !1;
  function o(S, L, O, I, z) {
    let W = !1;
    const G = u(I, O, L);
    r !== G && (r = G, c(r.object)), W = f(S, I, O, z), W && g(S, I, O, z), z !== null && t.update(z, s.ELEMENT_ARRAY_BUFFER), (W || a) && (a = !1, x(S, L, O, I), z !== null && s.bindBuffer(s.ELEMENT_ARRAY_BUFFER, t.get(z).buffer));
  }
  function l() {
    return s.createVertexArray();
  }
  function c(S) {
    return s.bindVertexArray(S);
  }
  function h(S) {
    return s.deleteVertexArray(S);
  }
  function u(S, L, O) {
    const I = O.wireframe === !0;
    let z = n[S.id];
    z === void 0 && (z = {}, n[S.id] = z);
    let W = z[L.id];
    W === void 0 && (W = {}, z[L.id] = W);
    let G = W[I];
    return G === void 0 && (G = d(l()), W[I] = G), G;
  }
  function d(S) {
    const L = [], O = [], I = [];
    for (let z = 0; z < e; z++)
      L[z] = 0, O[z] = 0, I[z] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: L,
      enabledAttributes: O,
      attributeDivisors: I,
      object: S,
      attributes: {},
      index: null
    };
  }
  function f(S, L, O, I) {
    const z = r.attributes, W = L.attributes;
    let G = 0;
    const Y = O.getAttributes();
    for (const B in Y)
      if (Y[B].location >= 0) {
        const Z = z[B];
        let ft = W[B];
        if (ft === void 0 && (B === "instanceMatrix" && S.instanceMatrix && (ft = S.instanceMatrix), B === "instanceColor" && S.instanceColor && (ft = S.instanceColor)), Z === void 0 || Z.attribute !== ft || ft && Z.data !== ft.data) return !0;
        G++;
      }
    return r.attributesNum !== G || r.index !== I;
  }
  function g(S, L, O, I) {
    const z = {}, W = L.attributes;
    let G = 0;
    const Y = O.getAttributes();
    for (const B in Y)
      if (Y[B].location >= 0) {
        let Z = W[B];
        Z === void 0 && (B === "instanceMatrix" && S.instanceMatrix && (Z = S.instanceMatrix), B === "instanceColor" && S.instanceColor && (Z = S.instanceColor));
        const ft = {};
        ft.attribute = Z, Z && Z.data && (ft.data = Z.data), z[B] = ft, G++;
      }
    r.attributes = z, r.attributesNum = G, r.index = I;
  }
  function _() {
    const S = r.newAttributes;
    for (let L = 0, O = S.length; L < O; L++)
      S[L] = 0;
  }
  function m(S) {
    p(S, 0);
  }
  function p(S, L) {
    const O = r.newAttributes, I = r.enabledAttributes, z = r.attributeDivisors;
    O[S] = 1, I[S] === 0 && (s.enableVertexAttribArray(S), I[S] = 1), z[S] !== L && (s.vertexAttribDivisor(S, L), z[S] = L);
  }
  function E() {
    const S = r.newAttributes, L = r.enabledAttributes;
    for (let O = 0, I = L.length; O < I; O++)
      L[O] !== S[O] && (s.disableVertexAttribArray(O), L[O] = 0);
  }
  function y(S, L, O, I, z, W, G) {
    G === !0 ? s.vertexAttribIPointer(S, L, O, z, W) : s.vertexAttribPointer(S, L, O, I, z, W);
  }
  function x(S, L, O, I) {
    _();
    const z = I.attributes, W = O.getAttributes(), G = L.defaultAttributeValues;
    for (const Y in W) {
      const B = W[Y];
      if (B.location >= 0) {
        let et = z[Y];
        if (et === void 0 && (Y === "instanceMatrix" && S.instanceMatrix && (et = S.instanceMatrix), Y === "instanceColor" && S.instanceColor && (et = S.instanceColor)), et !== void 0) {
          const Z = et.normalized, ft = et.itemSize, At = t.get(et);
          if (At === void 0) continue;
          const Ht = At.buffer, q = At.type, nt = At.bytesPerElement, mt = q === s.INT || q === s.UNSIGNED_INT || et.gpuType === 1013;
          if (et.isInterleavedBufferAttribute) {
            const it = et.data, St = it.stride, bt = et.offset;
            if (it.isInstancedInterleavedBuffer) {
              for (let Pt = 0; Pt < B.locationSize; Pt++)
                p(B.location + Pt, it.meshPerAttribute);
              S.isInstancedMesh !== !0 && I._maxInstanceCount === void 0 && (I._maxInstanceCount = it.meshPerAttribute * it.count);
            } else
              for (let Pt = 0; Pt < B.locationSize; Pt++)
                m(B.location + Pt);
            s.bindBuffer(s.ARRAY_BUFFER, Ht);
            for (let Pt = 0; Pt < B.locationSize; Pt++)
              y(
                B.location + Pt,
                ft / B.locationSize,
                q,
                Z,
                St * nt,
                (bt + ft / B.locationSize * Pt) * nt,
                mt
              );
          } else {
            if (et.isInstancedBufferAttribute) {
              for (let it = 0; it < B.locationSize; it++)
                p(B.location + it, et.meshPerAttribute);
              S.isInstancedMesh !== !0 && I._maxInstanceCount === void 0 && (I._maxInstanceCount = et.meshPerAttribute * et.count);
            } else
              for (let it = 0; it < B.locationSize; it++)
                m(B.location + it);
            s.bindBuffer(s.ARRAY_BUFFER, Ht);
            for (let it = 0; it < B.locationSize; it++)
              y(
                B.location + it,
                ft / B.locationSize,
                q,
                Z,
                ft * nt,
                ft / B.locationSize * it * nt,
                mt
              );
          }
        } else if (G !== void 0) {
          const Z = G[Y];
          if (Z !== void 0)
            switch (Z.length) {
              case 2:
                s.vertexAttrib2fv(B.location, Z);
                break;
              case 3:
                s.vertexAttrib3fv(B.location, Z);
                break;
              case 4:
                s.vertexAttrib4fv(B.location, Z);
                break;
              default:
                s.vertexAttrib1fv(B.location, Z);
            }
        }
      }
    }
    E();
  }
  function w() {
    P();
    for (const S in n) {
      const L = n[S];
      for (const O in L) {
        const I = L[O];
        for (const z in I)
          h(I[z].object), delete I[z];
        delete L[O];
      }
      delete n[S];
    }
  }
  function T(S) {
    if (n[S.id] === void 0) return;
    const L = n[S.id];
    for (const O in L) {
      const I = L[O];
      for (const z in I)
        h(I[z].object), delete I[z];
      delete L[O];
    }
    delete n[S.id];
  }
  function R(S) {
    for (const L in n) {
      const O = n[L];
      if (O[S.id] === void 0) continue;
      const I = O[S.id];
      for (const z in I)
        h(I[z].object), delete I[z];
      delete O[S.id];
    }
  }
  function P() {
    b(), a = !0, r !== i && (r = i, c(r.object));
  }
  function b() {
    i.geometry = null, i.program = null, i.wireframe = !1;
  }
  return {
    setup: o,
    reset: P,
    resetDefaultState: b,
    dispose: w,
    releaseStatesOfGeometry: T,
    releaseStatesOfProgram: R,
    initAttributes: _,
    enableAttribute: m,
    disableUnusedAttributes: E
  };
}
function nd(s, t, e) {
  let n;
  function i(c) {
    n = c;
  }
  function r(c, h) {
    s.drawArrays(n, c, h), e.update(h, n, 1);
  }
  function a(c, h, u) {
    u !== 0 && (s.drawArraysInstanced(n, c, h, u), e.update(h, n, u));
  }
  function o(c, h, u) {
    if (u === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, u);
    let f = 0;
    for (let g = 0; g < u; g++)
      f += h[g];
    e.update(f, n, 1);
  }
  function l(c, h, u, d) {
    if (u === 0) return;
    const f = t.get("WEBGL_multi_draw");
    if (f === null)
      for (let g = 0; g < c.length; g++)
        a(c[g], h[g], d[g]);
    else {
      f.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, d, 0, u);
      let g = 0;
      for (let _ = 0; _ < u; _++)
        g += h[_] * d[_];
      e.update(g, n, 1);
    }
  }
  this.setMode = i, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = l;
}
function id(s, t, e, n) {
  let i;
  function r() {
    if (i !== void 0) return i;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const R = t.get("EXT_texture_filter_anisotropic");
      i = s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      i = 0;
    return i;
  }
  function a(R) {
    return !(R !== 1023 && n.convert(R) !== s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(R) {
    const P = R === 1016 && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(R !== 1009 && n.convert(R) !== s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    R !== 1015 && !P);
  }
  function l(R) {
    if (R === "highp") {
      if (s.getShaderPrecisionFormat(s.VERTEX_SHADER, s.HIGH_FLOAT).precision > 0 && s.getShaderPrecisionFormat(s.FRAGMENT_SHADER, s.HIGH_FLOAT).precision > 0)
        return "highp";
      R = "mediump";
    }
    return R === "mediump" && s.getShaderPrecisionFormat(s.VERTEX_SHADER, s.MEDIUM_FLOAT).precision > 0 && s.getShaderPrecisionFormat(s.FRAGMENT_SHADER, s.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = e.precision !== void 0 ? e.precision : "highp";
  const h = l(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  const u = e.logarithmicDepthBuffer === !0, d = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), f = s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS), g = s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS), _ = s.getParameter(s.MAX_TEXTURE_SIZE), m = s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE), p = s.getParameter(s.MAX_VERTEX_ATTRIBS), E = s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS), y = s.getParameter(s.MAX_VARYING_VECTORS), x = s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS), w = g > 0, T = s.getParameter(s.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: r,
    getMaxPrecision: l,
    textureFormatReadable: a,
    textureTypeReadable: o,
    precision: c,
    logarithmicDepthBuffer: u,
    reverseDepthBuffer: d,
    maxTextures: f,
    maxVertexTextures: g,
    maxTextureSize: _,
    maxCubemapSize: m,
    maxAttributes: p,
    maxVertexUniforms: E,
    maxVaryings: y,
    maxFragmentUniforms: x,
    vertexTextures: w,
    maxSamples: T
  };
}
function sd(s) {
  const t = this;
  let e = null, n = 0, i = !1, r = !1;
  const a = new An(), o = new Ut(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, d) {
    const f = u.length !== 0 || d || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || i;
    return i = d, n = u.length, f;
  }, this.beginShadows = function() {
    r = !0, h(null);
  }, this.endShadows = function() {
    r = !1;
  }, this.setGlobalState = function(u, d) {
    e = h(u, d, 0);
  }, this.setState = function(u, d, f) {
    const g = u.clippingPlanes, _ = u.clipIntersection, m = u.clipShadows, p = s.get(u);
    if (!i || g === null || g.length === 0 || r && !m)
      r ? h(null) : c();
    else {
      const E = r ? 0 : n, y = E * 4;
      let x = p.clippingState || null;
      l.value = x, x = h(g, d, y, f);
      for (let w = 0; w !== y; ++w)
        x[w] = e[w];
      p.clippingState = x, this.numIntersection = _ ? this.numPlanes : 0, this.numPlanes += E;
    }
  };
  function c() {
    l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, d, f, g) {
    const _ = u !== null ? u.length : 0;
    let m = null;
    if (_ !== 0) {
      if (m = l.value, g !== !0 || m === null) {
        const p = f + _ * 4, E = d.matrixWorldInverse;
        o.getNormalMatrix(E), (m === null || m.length < p) && (m = new Float32Array(p));
        for (let y = 0, x = f; y !== _; ++y, x += 4)
          a.copy(u[y]).applyMatrix4(E, o), a.normal.toArray(m, x), m[x + 3] = a.constant;
      }
      l.value = m, l.needsUpdate = !0;
    }
    return t.numPlanes = _, t.numIntersection = 0, m;
  }
}
function rd(s) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(a, o) {
    return o === 303 ? a.mapping = 301 : o === 304 && (a.mapping = 302), a;
  }
  function n(a) {
    if (a && a.isTexture) {
      const o = a.mapping;
      if (o === 303 || o === 304)
        if (t.has(a)) {
          const l = t.get(a).texture;
          return e(l, a.mapping);
        } else {
          const l = a.image;
          if (l && l.height > 0) {
            const c = new Xl(l.height);
            return c.fromEquirectangularTexture(s, a), t.set(a, c), a.addEventListener("dispose", i), e(c.texture, a.mapping);
          } else
            return null;
        }
    }
    return a;
  }
  function i(a) {
    const o = a.target;
    o.removeEventListener("dispose", i);
    const l = t.get(o);
    l !== void 0 && (t.delete(o), l.dispose());
  }
  function r() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: r
  };
}
const ei = 4, va = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], Cn = 20, qs = /* @__PURE__ */ new Lo(), xa = /* @__PURE__ */ new Vt();
let Ys = null, $s = 0, Ks = 0, Zs = !1;
const Rn = (1 + Math.sqrt(5)) / 2, Jn = 1 / Rn, ya = [
  /* @__PURE__ */ new C(-Rn, Jn, 0),
  /* @__PURE__ */ new C(Rn, Jn, 0),
  /* @__PURE__ */ new C(-Jn, 0, Rn),
  /* @__PURE__ */ new C(Jn, 0, Rn),
  /* @__PURE__ */ new C(0, Rn, -Jn),
  /* @__PURE__ */ new C(0, Rn, Jn),
  /* @__PURE__ */ new C(-1, 1, -1),
  /* @__PURE__ */ new C(1, 1, -1),
  /* @__PURE__ */ new C(-1, 1, 1),
  /* @__PURE__ */ new C(1, 1, 1)
];
class Sa {
  constructor(t) {
    this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  /**
   * Generates a PMREM from a supplied Scene, which can be faster than using an
   * image if networking bandwidth is low. Optional sigma specifies a blur radius
   * in radians to be applied to the scene before PMREM generation. Optional near
   * and far planes ensure the scene is rendered in its entirety (the cubeCamera
   * is placed at the origin).
   *
   * @param {Scene} scene
   * @param {number} sigma
   * @param {number} near
   * @param {number} far
   * @return {WebGLRenderTarget}
   */
  fromScene(t, e = 0, n = 0.1, i = 100) {
    Ys = this._renderer.getRenderTarget(), $s = this._renderer.getActiveCubeFace(), Ks = this._renderer.getActiveMipmapLevel(), Zs = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
    const r = this._allocateTargets();
    return r.depthBuffer = !0, this._sceneToCubeUV(t, n, i, r), e > 0 && this._blur(r, 0, 0, e), this._applyPMREM(r), this._cleanup(r), r;
  }
  /**
   * Generates a PMREM from an equirectangular texture, which can be either LDR
   * or HDR. The ideal input image size is 1k (1024 x 512),
   * as this matches best with the 256 x 256 cubemap output.
   * The smallest supported equirectangular image size is 64 x 32.
   *
   * @param {Texture} equirectangular
   * @param {WebGLRenderTarget} [renderTarget=null] - Optional render target.
   * @return {WebGLRenderTarget}
   */
  fromEquirectangular(t, e = null) {
    return this._fromTexture(t, e);
  }
  /**
   * Generates a PMREM from an cubemap texture, which can be either LDR
   * or HDR. The ideal input cube size is 256 x 256,
   * as this matches best with the 256 x 256 cubemap output.
   * The smallest supported cube size is 16 x 16.
   *
   * @param {Texture} cubemap
   * @param {null} [renderTarget=null] - Optional render target.
   * @return {WebGLRenderTarget}
   */
  fromCubemap(t, e = null) {
    return this._fromTexture(t, e);
  }
  /**
   * Pre-compiles the cubemap shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = ba(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Ea(), this._compileMaterial(this._equirectMaterial));
  }
  /**
   * Disposes of the PMREMGenerator's internal memory. Note that PMREMGenerator is a static class,
   * so you should not need more than one PMREMGenerator object. If you do, calling dispose() on
   * one of them will cause any others to also become unusable.
   */
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  // private interface
  _setSize(t) {
    this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let t = 0; t < this._lodPlanes.length; t++)
      this._lodPlanes[t].dispose();
  }
  _cleanup(t) {
    this._renderer.setRenderTarget(Ys, $s, Ks), this._renderer.xr.enabled = Zs, t.scissorTest = !1, is(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === 301 || t.mapping === 302 ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), Ys = this._renderer.getRenderTarget(), $s = this._renderer.getActiveCubeFace(), Ks = this._renderer.getActiveMipmapLevel(), Zs = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
    const n = e || this._allocateTargets();
    return this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    const t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, n = {
      magFilter: 1006,
      minFilter: 1006,
      generateMipmaps: !1,
      type: 1016,
      format: 1023,
      colorSpace: ii,
      depthBuffer: !1
    }, i = Ma(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Ma(t, e, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = ad(r)), this._blurMaterial = od(r, t, e);
    }
    return i;
  }
  _compileMaterial(t) {
    const e = new ge(this._lodPlanes[0], t);
    this._renderer.compile(e, qs);
  }
  _sceneToCubeUV(t, e, n, i) {
    const o = new Pe(90, 1, e, n), l = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, d = h.toneMapping;
    h.getClearColor(xa), h.toneMapping = 0, h.autoClear = !1;
    const f = new Pi({
      name: "PMREM.Background",
      side: 1,
      depthWrite: !1,
      depthTest: !1
    }), g = new ge(new li(), f);
    let _ = !1;
    const m = t.background;
    m ? m.isColor && (f.color.copy(m), t.background = null, _ = !0) : (f.color.copy(xa), _ = !0);
    for (let p = 0; p < 6; p++) {
      const E = p % 3;
      E === 0 ? (o.up.set(0, l[p], 0), o.lookAt(c[p], 0, 0)) : E === 1 ? (o.up.set(0, 0, l[p]), o.lookAt(0, c[p], 0)) : (o.up.set(0, l[p], 0), o.lookAt(0, 0, c[p]));
      const y = this._cubeSize;
      is(i, E * y, p > 2 ? y : 0, y, y), h.setRenderTarget(i), _ && h.render(g, o), h.render(t, o);
    }
    g.geometry.dispose(), g.material.dispose(), h.toneMapping = d, h.autoClear = u, t.background = m;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, i = t.mapping === 301 || t.mapping === 302;
    i ? (this._cubemapMaterial === null && (this._cubemapMaterial = ba()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Ea());
    const r = i ? this._cubemapMaterial : this._equirectMaterial, a = new ge(this._lodPlanes[0], r), o = r.uniforms;
    o.envMap.value = t;
    const l = this._cubeSize;
    is(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(a, qs);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    const i = this._lodPlanes.length;
    for (let r = 1; r < i; r++) {
      const a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = ya[(i - r - 1) % ya.length];
      this._blur(t, r - 1, r, a, o);
    }
    e.autoClear = n;
  }
  /**
   * This is a two-pass Gaussian blur for a cubemap. Normally this is done
   * vertically and horizontally, but this breaks down on a cube. Here we apply
   * the blur latitudinally (around the poles), and then longitudinally (towards
   * the poles) to approximate the orthogonally-separable blur. It is least
   * accurate at the poles, but still does a decent job.
   *
   * @param {WebGLRenderTarget} cubeUVRenderTarget
   * @param {number} lodIn
   * @param {number} lodOut
   * @param {number} sigma
   * @param {Vector3} [poleAxis]
   */
  _blur(t, e, n, i, r) {
    const a = this._pingPongRenderTarget;
    this._halfBlur(
      t,
      a,
      e,
      n,
      i,
      "latitudinal",
      r
    ), this._halfBlur(
      a,
      t,
      n,
      n,
      i,
      "longitudinal",
      r
    );
  }
  _halfBlur(t, e, n, i, r, a, o) {
    const l = this._renderer, c = this._blurMaterial;
    a !== "latitudinal" && a !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const h = 3, u = new ge(this._lodPlanes[i], c), d = c.uniforms, f = this._sizeLods[n] - 1, g = isFinite(r) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * Cn - 1), _ = r / g, m = isFinite(r) ? 1 + Math.floor(h * _) : Cn;
    m > Cn && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cn}`);
    const p = [];
    let E = 0;
    for (let R = 0; R < Cn; ++R) {
      const P = R / _, b = Math.exp(-P * P / 2);
      p.push(b), R === 0 ? E += b : R < m && (E += 2 * b);
    }
    for (let R = 0; R < p.length; R++)
      p[R] = p[R] / E;
    d.envMap.value = t.texture, d.samples.value = m, d.weights.value = p, d.latitudinal.value = a === "latitudinal", o && (d.poleAxis.value = o);
    const { _lodMax: y } = this;
    d.dTheta.value = g, d.mipInt.value = y - n;
    const x = this._sizeLods[i], w = 3 * x * (i > y - ei ? i - y + ei : 0), T = 4 * (this._cubeSize - x);
    is(e, w, T, 3 * x, 2 * x), l.setRenderTarget(e), l.render(u, qs);
  }
}
function ad(s) {
  const t = [], e = [], n = [];
  let i = s;
  const r = s - ei + 1 + va.length;
  for (let a = 0; a < r; a++) {
    const o = Math.pow(2, i);
    e.push(o);
    let l = 1 / o;
    a > s - ei ? l = va[a - s + ei - 1] : a === 0 && (l = 0), n.push(l);
    const c = 1 / (o - 2), h = -c, u = 1 + c, d = [h, h, u, h, u, u, h, h, u, u, h, u], f = 6, g = 6, _ = 3, m = 2, p = 1, E = new Float32Array(_ * g * f), y = new Float32Array(m * g * f), x = new Float32Array(p * g * f);
    for (let T = 0; T < f; T++) {
      const R = T % 3 * 2 / 3 - 1, P = T > 2 ? 0 : -1, b = [
        R,
        P,
        0,
        R + 2 / 3,
        P,
        0,
        R + 2 / 3,
        P + 1,
        0,
        R,
        P,
        0,
        R + 2 / 3,
        P + 1,
        0,
        R,
        P + 1,
        0
      ];
      E.set(b, _ * g * T), y.set(d, m * g * T);
      const S = [T, T, T, T, T, T];
      x.set(S, p * g * T);
    }
    const w = new Ye();
    w.setAttribute("position", new Xe(E, _)), w.setAttribute("uv", new Xe(y, m)), w.setAttribute("faceIndex", new Xe(x, p)), t.push(w), i > ei && i--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function Ma(s, t, e) {
  const n = new In(s, t, e);
  return n.texture.mapping = 306, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function is(s, t, e, n, i) {
  s.viewport.set(t, e, n, i), s.scissor.set(t, e, n, i);
}
function od(s, t, e) {
  const n = new Float32Array(Cn), i = new C(0, 1, 0);
  return new ln({
    name: "SphericalGaussianBlur",
    defines: {
      n: Cn,
      CUBEUV_TEXEL_WIDTH: 1 / t,
      CUBEUV_TEXEL_HEIGHT: 1 / e,
      CUBEUV_MAX_MIP: `${s}.0`
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: i }
    },
    vertexShader: Ar(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`
    ),
    blending: 0,
    depthTest: !1,
    depthWrite: !1
  });
}
function Ea() {
  return new ln({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: Ar(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`
    ),
    blending: 0,
    depthTest: !1,
    depthWrite: !1
  });
}
function ba() {
  return new ln({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: Ar(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`
    ),
    blending: 0,
    depthTest: !1,
    depthWrite: !1
  });
}
function Ar() {
  return (
    /* glsl */
    `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`
  );
}
function ld(s) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(o) {
    if (o && o.isTexture) {
      const l = o.mapping, c = l === 303 || l === 304, h = l === 301 || l === 302;
      if (c || h) {
        let u = t.get(o);
        const d = u !== void 0 ? u.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== d)
          return e === null && (e = new Sa(s)), u = c ? e.fromEquirectangular(o, u) : e.fromCubemap(o, u), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), u.texture;
        if (u !== void 0)
          return u.texture;
        {
          const f = o.image;
          return c && f && f.height > 0 || h && f && i(f) ? (e === null && (e = new Sa(s)), u = c ? e.fromEquirectangular(o) : e.fromCubemap(o), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), o.addEventListener("dispose", r), u.texture) : null;
        }
      }
    }
    return o;
  }
  function i(o) {
    let l = 0;
    const c = 6;
    for (let h = 0; h < c; h++)
      o[h] !== void 0 && l++;
    return l === c;
  }
  function r(o) {
    const l = o.target;
    l.removeEventListener("dispose", r);
    const c = t.get(l);
    c !== void 0 && (t.delete(l), c.dispose());
  }
  function a() {
    t = /* @__PURE__ */ new WeakMap(), e !== null && (e.dispose(), e = null);
  }
  return {
    get: n,
    dispose: a
  };
}
function cd(s) {
  const t = {};
  function e(n) {
    if (t[n] !== void 0)
      return t[n];
    let i;
    switch (n) {
      case "WEBGL_depth_texture":
        i = s.getExtension("WEBGL_depth_texture") || s.getExtension("MOZ_WEBGL_depth_texture") || s.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        i = s.getExtension("EXT_texture_filter_anisotropic") || s.getExtension("MOZ_EXT_texture_filter_anisotropic") || s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        i = s.getExtension("WEBGL_compressed_texture_s3tc") || s.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        i = s.getExtension("WEBGL_compressed_texture_pvrtc") || s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        i = s.getExtension(n);
    }
    return t[n] = i, i;
  }
  return {
    has: function(n) {
      return e(n) !== null;
    },
    init: function() {
      e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"), e("WEBGL_render_shared_exponent");
    },
    get: function(n) {
      const i = e(n);
      return i === null && ti("THREE.WebGLRenderer: " + n + " extension not supported."), i;
    }
  };
}
function hd(s, t, e, n) {
  const i = {}, r = /* @__PURE__ */ new WeakMap();
  function a(u) {
    const d = u.target;
    d.index !== null && t.remove(d.index);
    for (const g in d.attributes)
      t.remove(d.attributes[g]);
    d.removeEventListener("dispose", a), delete i[d.id];
    const f = r.get(d);
    f && (t.remove(f), r.delete(d)), n.releaseStatesOfGeometry(d), d.isInstancedBufferGeometry === !0 && delete d._maxInstanceCount, e.memory.geometries--;
  }
  function o(u, d) {
    return i[d.id] === !0 || (d.addEventListener("dispose", a), i[d.id] = !0, e.memory.geometries++), d;
  }
  function l(u) {
    const d = u.attributes;
    for (const f in d)
      t.update(d[f], s.ARRAY_BUFFER);
  }
  function c(u) {
    const d = [], f = u.index, g = u.attributes.position;
    let _ = 0;
    if (f !== null) {
      const E = f.array;
      _ = f.version;
      for (let y = 0, x = E.length; y < x; y += 3) {
        const w = E[y + 0], T = E[y + 1], R = E[y + 2];
        d.push(w, T, T, R, R, w);
      }
    } else if (g !== void 0) {
      const E = g.array;
      _ = g.version;
      for (let y = 0, x = E.length / 3 - 1; y < x; y += 3) {
        const w = y + 0, T = y + 1, R = y + 2;
        d.push(w, T, T, R, R, w);
      }
    } else
      return;
    const m = new (fo(d) ? _o : _r)(d, 1);
    m.version = _;
    const p = r.get(u);
    p && t.remove(p), r.set(u, m);
  }
  function h(u) {
    const d = r.get(u);
    if (d) {
      const f = u.index;
      f !== null && d.version < f.version && c(u);
    } else
      c(u);
    return r.get(u);
  }
  return {
    get: o,
    update: l,
    getWireframeAttribute: h
  };
}
function ud(s, t, e) {
  let n;
  function i(d) {
    n = d;
  }
  let r, a;
  function o(d) {
    r = d.type, a = d.bytesPerElement;
  }
  function l(d, f) {
    s.drawElements(n, f, r, d * a), e.update(f, n, 1);
  }
  function c(d, f, g) {
    g !== 0 && (s.drawElementsInstanced(n, f, r, d * a, g), e.update(f, n, g));
  }
  function h(d, f, g) {
    if (g === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, f, 0, r, d, 0, g);
    let m = 0;
    for (let p = 0; p < g; p++)
      m += f[p];
    e.update(m, n, 1);
  }
  function u(d, f, g, _) {
    if (g === 0) return;
    const m = t.get("WEBGL_multi_draw");
    if (m === null)
      for (let p = 0; p < d.length; p++)
        c(d[p] / a, f[p], _[p]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, f, 0, r, d, 0, _, 0, g);
      let p = 0;
      for (let E = 0; E < g; E++)
        p += f[E] * _[E];
      e.update(p, n, 1);
    }
  }
  this.setMode = i, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function dd(s) {
  const t = {
    geometries: 0,
    textures: 0
  }, e = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  function n(r, a, o) {
    switch (e.calls++, a) {
      case s.TRIANGLES:
        e.triangles += o * (r / 3);
        break;
      case s.LINES:
        e.lines += o * (r / 2);
        break;
      case s.LINE_STRIP:
        e.lines += o * (r - 1);
        break;
      case s.LINE_LOOP:
        e.lines += o * r;
        break;
      case s.POINTS:
        e.points += o * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function i() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return {
    memory: t,
    render: e,
    programs: null,
    autoReset: !0,
    reset: i,
    update: n
  };
}
function fd(s, t, e) {
  const n = /* @__PURE__ */ new WeakMap(), i = new $t();
  function r(a, o, l) {
    const c = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = h !== void 0 ? h.length : 0;
    let d = n.get(o);
    if (d === void 0 || d.count !== u) {
      let b = function() {
        R.dispose(), n.delete(o), o.removeEventListener("dispose", b);
      };
      d !== void 0 && d.texture.dispose();
      const f = o.morphAttributes.position !== void 0, g = o.morphAttributes.normal !== void 0, _ = o.morphAttributes.color !== void 0, m = o.morphAttributes.position || [], p = o.morphAttributes.normal || [], E = o.morphAttributes.color || [];
      let y = 0;
      f === !0 && (y = 1), g === !0 && (y = 2), _ === !0 && (y = 3);
      let x = o.attributes.position.count * y, w = 1;
      x > t.maxTextureSize && (w = Math.ceil(x / t.maxTextureSize), x = t.maxTextureSize);
      const T = new Float32Array(x * w * 4 * u), R = new mo(T, x, w, u);
      R.type = 1015, R.needsUpdate = !0;
      const P = y * 4;
      for (let S = 0; S < u; S++) {
        const L = m[S], O = p[S], I = E[S], z = x * w * 4 * S;
        for (let W = 0; W < L.count; W++) {
          const G = W * P;
          f === !0 && (i.fromBufferAttribute(L, W), T[z + G + 0] = i.x, T[z + G + 1] = i.y, T[z + G + 2] = i.z, T[z + G + 3] = 0), g === !0 && (i.fromBufferAttribute(O, W), T[z + G + 4] = i.x, T[z + G + 5] = i.y, T[z + G + 6] = i.z, T[z + G + 7] = 0), _ === !0 && (i.fromBufferAttribute(I, W), T[z + G + 8] = i.x, T[z + G + 9] = i.y, T[z + G + 10] = i.z, T[z + G + 11] = I.itemSize === 4 ? i.w : 1);
        }
      }
      d = {
        count: u,
        texture: R,
        size: new pt(x, w)
      }, n.set(o, d), o.addEventListener("dispose", b);
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null)
      l.getUniforms().setValue(s, "morphTexture", a.morphTexture, e);
    else {
      let f = 0;
      for (let _ = 0; _ < c.length; _++)
        f += c[_];
      const g = o.morphTargetsRelative ? 1 : 1 - f;
      l.getUniforms().setValue(s, "morphTargetBaseInfluence", g), l.getUniforms().setValue(s, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(s, "morphTargetsTexture", d.texture, e), l.getUniforms().setValue(s, "morphTargetsTextureSize", d.size);
  }
  return {
    update: r
  };
}
function pd(s, t, e, n) {
  let i = /* @__PURE__ */ new WeakMap();
  function r(l) {
    const c = n.render.frame, h = l.geometry, u = t.get(l, h);
    if (i.get(u) !== c && (t.update(u), i.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", o) === !1 && l.addEventListener("dispose", o), i.get(l) !== c && (e.update(l.instanceMatrix, s.ARRAY_BUFFER), l.instanceColor !== null && e.update(l.instanceColor, s.ARRAY_BUFFER), i.set(l, c))), l.isSkinnedMesh) {
      const d = l.skeleton;
      i.get(d) !== c && (d.update(), i.set(d, c));
    }
    return u;
  }
  function a() {
    i = /* @__PURE__ */ new WeakMap();
  }
  function o(l) {
    const c = l.target;
    c.removeEventListener("dispose", o), e.remove(c.instanceMatrix), c.instanceColor !== null && e.remove(c.instanceColor);
  }
  return {
    update: r,
    dispose: a
  };
}
const No = /* @__PURE__ */ new Ee(), Ta = /* @__PURE__ */ new bo(1, 1), Fo = /* @__PURE__ */ new mo(), Oo = /* @__PURE__ */ new Cl(), Bo = /* @__PURE__ */ new yo(), wa = [], Aa = [], Ra = new Float32Array(16), Ca = new Float32Array(9), Pa = new Float32Array(4);
function ci(s, t, e) {
  const n = s[0];
  if (n <= 0 || n > 0) return s;
  const i = t * e;
  let r = wa[i];
  if (r === void 0 && (r = new Float32Array(i), wa[i] = r), t !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== t; ++a)
      o += e, s[a].toArray(r, o);
  }
  return r;
}
function fe(s, t) {
  if (s.length !== t.length) return !1;
  for (let e = 0, n = s.length; e < n; e++)
    if (s[e] !== t[e]) return !1;
  return !0;
}
function pe(s, t) {
  for (let e = 0, n = t.length; e < n; e++)
    s[e] = t[e];
}
function ms(s, t) {
  let e = Aa[t];
  e === void 0 && (e = new Int32Array(t), Aa[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = s.allocateTextureUnit();
  return e;
}
function md(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1f(this.addr, t), e[0] = t);
}
function gd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (fe(e, t)) return;
    s.uniform2fv(this.addr, t), pe(e, t);
  }
}
function _d(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (s.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (fe(e, t)) return;
    s.uniform3fv(this.addr, t), pe(e, t);
  }
}
function vd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (fe(e, t)) return;
    s.uniform4fv(this.addr, t), pe(e, t);
  }
}
function xd(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (fe(e, t)) return;
    s.uniformMatrix2fv(this.addr, !1, t), pe(e, t);
  } else {
    if (fe(e, n)) return;
    Pa.set(n), s.uniformMatrix2fv(this.addr, !1, Pa), pe(e, n);
  }
}
function yd(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (fe(e, t)) return;
    s.uniformMatrix3fv(this.addr, !1, t), pe(e, t);
  } else {
    if (fe(e, n)) return;
    Ca.set(n), s.uniformMatrix3fv(this.addr, !1, Ca), pe(e, n);
  }
}
function Sd(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (fe(e, t)) return;
    s.uniformMatrix4fv(this.addr, !1, t), pe(e, t);
  } else {
    if (fe(e, n)) return;
    Ra.set(n), s.uniformMatrix4fv(this.addr, !1, Ra), pe(e, n);
  }
}
function Md(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1i(this.addr, t), e[0] = t);
}
function Ed(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (fe(e, t)) return;
    s.uniform2iv(this.addr, t), pe(e, t);
  }
}
function bd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (fe(e, t)) return;
    s.uniform3iv(this.addr, t), pe(e, t);
  }
}
function Td(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (fe(e, t)) return;
    s.uniform4iv(this.addr, t), pe(e, t);
  }
}
function wd(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1ui(this.addr, t), e[0] = t);
}
function Ad(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (fe(e, t)) return;
    s.uniform2uiv(this.addr, t), pe(e, t);
  }
}
function Rd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (fe(e, t)) return;
    s.uniform3uiv(this.addr, t), pe(e, t);
  }
}
function Cd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (fe(e, t)) return;
    s.uniform4uiv(this.addr, t), pe(e, t);
  }
}
function Pd(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i);
  let r;
  this.type === s.SAMPLER_2D_SHADOW ? (Ta.compareFunction = 515, r = Ta) : r = No, e.setTexture2D(t || r, i);
}
function Ld(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTexture3D(t || Oo, i);
}
function Id(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTextureCube(t || Bo, i);
}
function Dd(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTexture2DArray(t || Fo, i);
}
function Ud(s) {
  switch (s) {
    case 5126:
      return md;
    // FLOAT
    case 35664:
      return gd;
    // _VEC2
    case 35665:
      return _d;
    // _VEC3
    case 35666:
      return vd;
    // _VEC4
    case 35674:
      return xd;
    // _MAT2
    case 35675:
      return yd;
    // _MAT3
    case 35676:
      return Sd;
    // _MAT4
    case 5124:
    case 35670:
      return Md;
    // INT, BOOL
    case 35667:
    case 35671:
      return Ed;
    // _VEC2
    case 35668:
    case 35672:
      return bd;
    // _VEC3
    case 35669:
    case 35673:
      return Td;
    // _VEC4
    case 5125:
      return wd;
    // UINT
    case 36294:
      return Ad;
    // _VEC2
    case 36295:
      return Rd;
    // _VEC3
    case 36296:
      return Cd;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return Pd;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Ld;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Id;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Dd;
  }
}
function Nd(s, t) {
  s.uniform1fv(this.addr, t);
}
function Fd(s, t) {
  const e = ci(t, this.size, 2);
  s.uniform2fv(this.addr, e);
}
function Od(s, t) {
  const e = ci(t, this.size, 3);
  s.uniform3fv(this.addr, e);
}
function Bd(s, t) {
  const e = ci(t, this.size, 4);
  s.uniform4fv(this.addr, e);
}
function kd(s, t) {
  const e = ci(t, this.size, 4);
  s.uniformMatrix2fv(this.addr, !1, e);
}
function zd(s, t) {
  const e = ci(t, this.size, 9);
  s.uniformMatrix3fv(this.addr, !1, e);
}
function Gd(s, t) {
  const e = ci(t, this.size, 16);
  s.uniformMatrix4fv(this.addr, !1, e);
}
function Vd(s, t) {
  s.uniform1iv(this.addr, t);
}
function Hd(s, t) {
  s.uniform2iv(this.addr, t);
}
function Wd(s, t) {
  s.uniform3iv(this.addr, t);
}
function Xd(s, t) {
  s.uniform4iv(this.addr, t);
}
function qd(s, t) {
  s.uniform1uiv(this.addr, t);
}
function Yd(s, t) {
  s.uniform2uiv(this.addr, t);
}
function $d(s, t) {
  s.uniform3uiv(this.addr, t);
}
function Kd(s, t) {
  s.uniform4uiv(this.addr, t);
}
function Zd(s, t, e) {
  const n = this.cache, i = t.length, r = ms(e, i);
  fe(n, r) || (s.uniform1iv(this.addr, r), pe(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture2D(t[a] || No, r[a]);
}
function Jd(s, t, e) {
  const n = this.cache, i = t.length, r = ms(e, i);
  fe(n, r) || (s.uniform1iv(this.addr, r), pe(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture3D(t[a] || Oo, r[a]);
}
function jd(s, t, e) {
  const n = this.cache, i = t.length, r = ms(e, i);
  fe(n, r) || (s.uniform1iv(this.addr, r), pe(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTextureCube(t[a] || Bo, r[a]);
}
function Qd(s, t, e) {
  const n = this.cache, i = t.length, r = ms(e, i);
  fe(n, r) || (s.uniform1iv(this.addr, r), pe(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture2DArray(t[a] || Fo, r[a]);
}
function tf(s) {
  switch (s) {
    case 5126:
      return Nd;
    // FLOAT
    case 35664:
      return Fd;
    // _VEC2
    case 35665:
      return Od;
    // _VEC3
    case 35666:
      return Bd;
    // _VEC4
    case 35674:
      return kd;
    // _MAT2
    case 35675:
      return zd;
    // _MAT3
    case 35676:
      return Gd;
    // _MAT4
    case 5124:
    case 35670:
      return Vd;
    // INT, BOOL
    case 35667:
    case 35671:
      return Hd;
    // _VEC2
    case 35668:
    case 35672:
      return Wd;
    // _VEC3
    case 35669:
    case 35673:
      return Xd;
    // _VEC4
    case 5125:
      return qd;
    // UINT
    case 36294:
      return Yd;
    // _VEC2
    case 36295:
      return $d;
    // _VEC3
    case 36296:
      return Kd;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return Zd;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Jd;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return jd;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Qd;
  }
}
class ef {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = Ud(e.type);
  }
}
class nf {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = tf(e.type);
  }
}
class sf {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    const i = this.seq;
    for (let r = 0, a = i.length; r !== a; ++r) {
      const o = i[r];
      o.setValue(t, e[o.id], n);
    }
  }
}
const Js = /(\w+)(\])?(\[|\.)?/g;
function La(s, t) {
  s.seq.push(t), s.map[t.id] = t;
}
function rf(s, t, e) {
  const n = s.name, i = n.length;
  for (Js.lastIndex = 0; ; ) {
    const r = Js.exec(n), a = Js.lastIndex;
    let o = r[1];
    const l = r[2] === "]", c = r[3];
    if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === i) {
      La(e, c === void 0 ? new ef(o, s, t) : new nf(o, s, t));
      break;
    } else {
      let u = e.map[o];
      u === void 0 && (u = new sf(o), La(e, u)), e = u;
    }
  }
}
class os {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; ++i) {
      const r = t.getActiveUniform(e, i), a = t.getUniformLocation(e, r.name);
      rf(r, a, this);
    }
  }
  setValue(t, e, n, i) {
    const r = this.map[e];
    r !== void 0 && r.setValue(t, n, i);
  }
  setOptional(t, e, n) {
    const i = e[n];
    i !== void 0 && this.setValue(t, n, i);
  }
  static upload(t, e, n, i) {
    for (let r = 0, a = e.length; r !== a; ++r) {
      const o = e[r], l = n[o.id];
      l.needsUpdate !== !1 && o.setValue(t, l.value, i);
    }
  }
  static seqWithValue(t, e) {
    const n = [];
    for (let i = 0, r = t.length; i !== r; ++i) {
      const a = t[i];
      a.id in e && n.push(a);
    }
    return n;
  }
}
function Ia(s, t, e) {
  const n = s.createShader(t);
  return s.shaderSource(n, e), s.compileShader(n), n;
}
const af = 37297;
let of = 0;
function lf(s, t) {
  const e = s.split(`
`), n = [], i = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let a = i; a < r; a++) {
    const o = a + 1;
    n.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
  }
  return n.join(`
`);
}
const Da = /* @__PURE__ */ new Ut();
function cf(s) {
  Yt._getMatrix(Da, Yt.workingColorSpace, s);
  const t = `mat3( ${Da.elements.map((e) => e.toFixed(4))} )`;
  switch (Yt.getTransfer(s)) {
    case hs:
      return [t, "LinearTransferOETF"];
    case ee:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", s), [t, "LinearTransferOETF"];
  }
}
function Ua(s, t, e) {
  const n = s.getShaderParameter(t, s.COMPILE_STATUS), i = s.getShaderInfoLog(t).trim();
  if (n && i === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(i);
  if (r) {
    const a = parseInt(r[1]);
    return e.toUpperCase() + `

` + i + `

` + lf(s.getShaderSource(t), a);
  } else
    return i;
}
function hf(s, t) {
  const e = cf(t);
  return [
    `vec4 ${s}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function uf(s, t) {
  let e;
  switch (t) {
    case 1:
      e = "Linear";
      break;
    case 2:
      e = "Reinhard";
      break;
    case 3:
      e = "Cineon";
      break;
    case 4:
      e = "ACESFilmic";
      break;
    case 6:
      e = "AgX";
      break;
    case 7:
      e = "Neutral";
      break;
    case 5:
      e = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear";
  }
  return "vec3 " + s + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
const ss = /* @__PURE__ */ new C();
function df() {
  Yt.getLuminanceCoefficients(ss);
  const s = ss.x.toFixed(4), t = ss.y.toFixed(4), e = ss.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function ff(s) {
  return [
    s.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    s.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(yi).join(`
`);
}
function pf(s) {
  const t = [];
  for (const e in s) {
    const n = s[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function mf(s, t) {
  const e = {}, n = s.getProgramParameter(t, s.ACTIVE_ATTRIBUTES);
  for (let i = 0; i < n; i++) {
    const r = s.getActiveAttrib(t, i), a = r.name;
    let o = 1;
    r.type === s.FLOAT_MAT2 && (o = 2), r.type === s.FLOAT_MAT3 && (o = 3), r.type === s.FLOAT_MAT4 && (o = 4), e[a] = {
      type: r.type,
      location: s.getAttribLocation(t, a),
      locationSize: o
    };
  }
  return e;
}
function yi(s) {
  return s !== "";
}
function Na(s, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return s.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function Fa(s, t) {
  return s.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const gf = /^[ \t]*#include +<([\w\d./]+)>/gm;
function fr(s) {
  return s.replace(gf, vf);
}
const _f = /* @__PURE__ */ new Map();
function vf(s, t) {
  let e = Ft[t];
  if (e === void 0) {
    const n = _f.get(t);
    if (n !== void 0)
      e = Ft[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return fr(e);
}
const xf = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Oa(s) {
  return s.replace(xf, yf);
}
function yf(s, t, e, n) {
  let i = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    i += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return i;
}
function Ba(s) {
  let t = `precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;
  return s.precision === "highp" ? t += `
#define HIGH_PRECISION` : s.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : s.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function Sf(s) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return s.shadowMapType === 1 ? t = "SHADOWMAP_TYPE_PCF" : s.shadowMapType === 2 ? t = "SHADOWMAP_TYPE_PCF_SOFT" : s.shadowMapType === 3 && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function Mf(s) {
  let t = "ENVMAP_TYPE_CUBE";
  if (s.envMap)
    switch (s.envMapMode) {
      case 301:
      case 302:
        t = "ENVMAP_TYPE_CUBE";
        break;
      case 306:
        t = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return t;
}
function Ef(s) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (s.envMap)
    switch (s.envMapMode) {
      case 302:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function bf(s) {
  let t = "ENVMAP_BLENDING_NONE";
  if (s.envMap)
    switch (s.combine) {
      case 0:
        t = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case 1:
        t = "ENVMAP_BLENDING_MIX";
        break;
      case 2:
        t = "ENVMAP_BLENDING_ADD";
        break;
    }
  return t;
}
function Tf(s) {
  const t = s.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function wf(s, t, e, n) {
  const i = s.getContext(), r = e.defines;
  let a = e.vertexShader, o = e.fragmentShader;
  const l = Sf(e), c = Mf(e), h = Ef(e), u = bf(e), d = Tf(e), f = ff(e), g = pf(r), _ = i.createProgram();
  let m, p, E = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (m = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g
  ].filter(yi).join(`
`), m.length > 0 && (m += `
`), p = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g
  ].filter(yi).join(`
`), p.length > 0 && (p += `
`)) : (m = [
    Ba(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g,
    e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
    e.batching ? "#define USE_BATCHING" : "",
    e.batchingColor ? "#define USE_BATCHING_COLOR" : "",
    e.instancing ? "#define USE_INSTANCING" : "",
    e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
    e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.map ? "#define USE_MAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + h : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.anisotropy ? "#define USE_ANISOTROPY" : "",
    e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.alphaHash ? "#define USE_ALPHAHASH" : "",
    e.transmission ? "#define USE_TRANSMISSION" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    //
    e.mapUv ? "#define MAP_UV " + e.mapUv : "",
    e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
    e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "",
    e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "",
    e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
    e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "",
    e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "",
    e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "",
    e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "",
    e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
    e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "",
    e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
    e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "",
    e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "",
    e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "",
    e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "",
    e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "",
    e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "",
    e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "",
    e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "",
    e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "",
    e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "",
    e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "",
    //
    e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
    e.vertexColors ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUv1s ? "#define USE_UV1" : "",
    e.vertexUv2s ? "#define USE_UV2" : "",
    e.vertexUv3s ? "#define USE_UV3" : "",
    e.pointsUvs ? "#define USE_POINTS_UV" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.skinning ? "#define USE_SKINNING" : "",
    e.morphTargets ? "#define USE_MORPHTARGETS" : "",
    e.morphNormals && e.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
    e.morphColors ? "#define USE_MORPHCOLORS" : "",
    e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "",
    e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + l : "",
    e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
    e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 modelMatrix;",
    "uniform mat4 modelViewMatrix;",
    "uniform mat4 projectionMatrix;",
    "uniform mat4 viewMatrix;",
    "uniform mat3 normalMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#ifdef USE_INSTANCING",
    "	attribute mat4 instanceMatrix;",
    "#endif",
    "#ifdef USE_INSTANCING_COLOR",
    "	attribute vec3 instanceColor;",
    "#endif",
    "#ifdef USE_INSTANCING_MORPH",
    "	uniform sampler2D morphTexture;",
    "#endif",
    "attribute vec3 position;",
    "attribute vec3 normal;",
    "attribute vec2 uv;",
    "#ifdef USE_UV1",
    "	attribute vec2 uv1;",
    "#endif",
    "#ifdef USE_UV2",
    "	attribute vec2 uv2;",
    "#endif",
    "#ifdef USE_UV3",
    "	attribute vec2 uv3;",
    "#endif",
    "#ifdef USE_TANGENT",
    "	attribute vec4 tangent;",
    "#endif",
    "#if defined( USE_COLOR_ALPHA )",
    "	attribute vec4 color;",
    "#elif defined( USE_COLOR )",
    "	attribute vec3 color;",
    "#endif",
    "#ifdef USE_SKINNING",
    "	attribute vec4 skinIndex;",
    "	attribute vec4 skinWeight;",
    "#endif",
    `
`
  ].filter(yi).join(`
`), p = [
    Ba(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g,
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
    e.map ? "#define USE_MAP" : "",
    e.matcap ? "#define USE_MATCAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + c : "",
    e.envMap ? "#define " + h : "",
    e.envMap ? "#define " + u : "",
    d ? "#define CUBEUV_TEXEL_WIDTH " + d.texelWidth : "",
    d ? "#define CUBEUV_TEXEL_HEIGHT " + d.texelHeight : "",
    d ? "#define CUBEUV_MAX_MIP " + d.maxMip + ".0" : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.anisotropy ? "#define USE_ANISOTROPY" : "",
    e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    e.clearcoat ? "#define USE_CLEARCOAT" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.dispersion ? "#define USE_DISPERSION" : "",
    e.iridescence ? "#define USE_IRIDESCENCE" : "",
    e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.alphaTest ? "#define USE_ALPHATEST" : "",
    e.alphaHash ? "#define USE_ALPHAHASH" : "",
    e.sheen ? "#define USE_SHEEN" : "",
    e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    e.transmission ? "#define USE_TRANSMISSION" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
    e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUv1s ? "#define USE_UV1" : "",
    e.vertexUv2s ? "#define USE_UV2" : "",
    e.vertexUv3s ? "#define USE_UV3" : "",
    e.pointsUvs ? "#define USE_POINTS_UV" : "",
    e.gradientMap ? "#define USE_GRADIENTMAP" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + l : "",
    e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
    e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
    e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    e.toneMapping !== 0 ? "#define TONE_MAPPING" : "",
    e.toneMapping !== 0 ? Ft.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== 0 ? uf("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    Ft.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    hf("linearToOutputTexel", e.outputColorSpace),
    df(),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(yi).join(`
`)), a = fr(a), a = Na(a, e), a = Fa(a, e), o = fr(o), o = Na(o, e), o = Fa(o, e), a = Oa(a), o = Oa(o), e.isRawShaderMaterial !== !0 && (E = `#version 300 es
`, m = [
    f,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + m, p = [
    "#define varying in",
    e.glslVersion === Or ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === Or ? "" : "#define gl_FragColor pc_fragColor",
    "#define gl_FragDepthEXT gl_FragDepth",
    "#define texture2D texture",
    "#define textureCube texture",
    "#define texture2DProj textureProj",
    "#define texture2DLodEXT textureLod",
    "#define texture2DProjLodEXT textureProjLod",
    "#define textureCubeLodEXT textureLod",
    "#define texture2DGradEXT textureGrad",
    "#define texture2DProjGradEXT textureProjGrad",
    "#define textureCubeGradEXT textureGrad"
  ].join(`
`) + `
` + p);
  const y = E + m + a, x = E + p + o, w = Ia(i, i.VERTEX_SHADER, y), T = Ia(i, i.FRAGMENT_SHADER, x);
  i.attachShader(_, w), i.attachShader(_, T), e.index0AttributeName !== void 0 ? i.bindAttribLocation(_, 0, e.index0AttributeName) : e.morphTargets === !0 && i.bindAttribLocation(_, 0, "position"), i.linkProgram(_);
  function R(L) {
    if (s.debug.checkShaderErrors) {
      const O = i.getProgramInfoLog(_).trim(), I = i.getShaderInfoLog(w).trim(), z = i.getShaderInfoLog(T).trim();
      let W = !0, G = !0;
      if (i.getProgramParameter(_, i.LINK_STATUS) === !1)
        if (W = !1, typeof s.debug.onShaderError == "function")
          s.debug.onShaderError(i, _, w, T);
        else {
          const Y = Ua(i, w, "vertex"), B = Ua(i, T, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(_, i.VALIDATE_STATUS) + `

Material Name: ` + L.name + `
Material Type: ` + L.type + `

Program Info Log: ` + O + `
` + Y + `
` + B
          );
        }
      else O !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", O) : (I === "" || z === "") && (G = !1);
      G && (L.diagnostics = {
        runnable: W,
        programLog: O,
        vertexShader: {
          log: I,
          prefix: m
        },
        fragmentShader: {
          log: z,
          prefix: p
        }
      });
    }
    i.deleteShader(w), i.deleteShader(T), P = new os(i, _), b = mf(i, _);
  }
  let P;
  this.getUniforms = function() {
    return P === void 0 && R(this), P;
  };
  let b;
  this.getAttributes = function() {
    return b === void 0 && R(this), b;
  };
  let S = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return S === !1 && (S = i.getProgramParameter(_, af)), S;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), i.deleteProgram(_), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = of++, this.cacheKey = t, this.usedTimes = 1, this.program = _, this.vertexShader = w, this.fragmentShader = T, this;
}
let Af = 0;
class Rf {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    const e = t.vertexShader, n = t.fragmentShader, i = this._getShaderStage(e), r = this._getShaderStage(n), a = this._getShaderCacheForMaterial(t);
    return a.has(i) === !1 && (a.add(i), i.usedTimes++), a.has(r) === !1 && (a.add(r), r.usedTimes++), this;
  }
  remove(t) {
    const e = this.materialCache.get(t);
    for (const n of e)
      n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(t), this;
  }
  getVertexShaderID(t) {
    return this._getShaderStage(t.vertexShader).id;
  }
  getFragmentShaderID(t) {
    return this._getShaderStage(t.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(t) {
    const e = this.materialCache;
    let n = e.get(t);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), e.set(t, n)), n;
  }
  _getShaderStage(t) {
    const e = this.shaderCache;
    let n = e.get(t);
    return n === void 0 && (n = new Cf(t), e.set(t, n)), n;
  }
}
class Cf {
  constructor(t) {
    this.id = Af++, this.code = t, this.usedTimes = 0;
  }
}
function Pf(s, t, e, n, i, r, a) {
  const o = new gr(), l = new Rf(), c = /* @__PURE__ */ new Set(), h = [], u = i.logarithmicDepthBuffer, d = i.vertexTextures;
  let f = i.precision;
  const g = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite"
  };
  function _(b) {
    return c.add(b), b === 0 ? "uv" : `uv${b}`;
  }
  function m(b, S, L, O, I) {
    const z = O.fog, W = I.geometry, G = b.isMeshStandardMaterial ? O.environment : null, Y = (b.isMeshStandardMaterial ? e : t).get(b.envMap || G), B = Y && Y.mapping === 306 ? Y.image.height : null, et = g[b.type];
    b.precision !== null && (f = i.getMaxPrecision(b.precision), f !== b.precision && console.warn("THREE.WebGLProgram.getParameters:", b.precision, "not supported, using", f, "instead."));
    const Z = W.morphAttributes.position || W.morphAttributes.normal || W.morphAttributes.color, ft = Z !== void 0 ? Z.length : 0;
    let At = 0;
    W.morphAttributes.position !== void 0 && (At = 1), W.morphAttributes.normal !== void 0 && (At = 2), W.morphAttributes.color !== void 0 && (At = 3);
    let Ht, q, nt, mt;
    if (et) {
      const Qt = $e[et];
      Ht = Qt.vertexShader, q = Qt.fragmentShader;
    } else
      Ht = b.vertexShader, q = b.fragmentShader, l.update(b), nt = l.getVertexShaderID(b), mt = l.getFragmentShaderID(b);
    const it = s.getRenderTarget(), St = s.state.buffers.depth.getReversed(), bt = I.isInstancedMesh === !0, Pt = I.isBatchedMesh === !0, Kt = !!b.map, It = !!b.matcap, ne = !!Y, D = !!b.aoMap, be = !!b.lightMap, zt = !!b.bumpMap, Bt = !!b.normalMap, Mt = !!b.displacementMap, jt = !!b.emissiveMap, yt = !!b.metalnessMap, A = !!b.roughnessMap, v = b.anisotropy > 0, k = b.clearcoat > 0, K = b.dispersion > 0, j = b.iridescence > 0, $ = b.sheen > 0, xt = b.transmission > 0, st = v && !!b.anisotropyMap, ut = k && !!b.clearcoatMap, kt = k && !!b.clearcoatNormalMap, tt = k && !!b.clearcoatRoughnessMap, dt = j && !!b.iridescenceMap, Et = j && !!b.iridescenceThicknessMap, Rt = $ && !!b.sheenColorMap, _t = $ && !!b.sheenRoughnessMap, Wt = !!b.specularMap, Nt = !!b.specularColorMap, ie = !!b.specularIntensityMap, U = xt && !!b.transmissionMap, ot = xt && !!b.thicknessMap, X = !!b.gradientMap, J = !!b.alphaMap, ht = b.alphaTest > 0, ct = !!b.alphaHash, Dt = !!b.extensions;
    let re = 0;
    b.toneMapped && (it === null || it.isXRRenderTarget === !0) && (re = s.toneMapping);
    const ye = {
      shaderID: et,
      shaderType: b.type,
      shaderName: b.name,
      vertexShader: Ht,
      fragmentShader: q,
      defines: b.defines,
      customVertexShaderID: nt,
      customFragmentShaderID: mt,
      isRawShaderMaterial: b.isRawShaderMaterial === !0,
      glslVersion: b.glslVersion,
      precision: f,
      batching: Pt,
      batchingColor: Pt && I._colorsTexture !== null,
      instancing: bt,
      instancingColor: bt && I.instanceColor !== null,
      instancingMorph: bt && I.morphTexture !== null,
      supportsVertexTextures: d,
      outputColorSpace: it === null ? s.outputColorSpace : it.isXRRenderTarget === !0 ? it.texture.colorSpace : ii,
      alphaToCoverage: !!b.alphaToCoverage,
      map: Kt,
      matcap: It,
      envMap: ne,
      envMapMode: ne && Y.mapping,
      envMapCubeUVHeight: B,
      aoMap: D,
      lightMap: be,
      bumpMap: zt,
      normalMap: Bt,
      displacementMap: d && Mt,
      emissiveMap: jt,
      normalMapObjectSpace: Bt && b.normalMapType === 1,
      normalMapTangentSpace: Bt && b.normalMapType === 0,
      metalnessMap: yt,
      roughnessMap: A,
      anisotropy: v,
      anisotropyMap: st,
      clearcoat: k,
      clearcoatMap: ut,
      clearcoatNormalMap: kt,
      clearcoatRoughnessMap: tt,
      dispersion: K,
      iridescence: j,
      iridescenceMap: dt,
      iridescenceThicknessMap: Et,
      sheen: $,
      sheenColorMap: Rt,
      sheenRoughnessMap: _t,
      specularMap: Wt,
      specularColorMap: Nt,
      specularIntensityMap: ie,
      transmission: xt,
      transmissionMap: U,
      thicknessMap: ot,
      gradientMap: X,
      opaque: b.transparent === !1 && b.blending === 1 && b.alphaToCoverage === !1,
      alphaMap: J,
      alphaTest: ht,
      alphaHash: ct,
      combine: b.combine,
      //
      mapUv: Kt && _(b.map.channel),
      aoMapUv: D && _(b.aoMap.channel),
      lightMapUv: be && _(b.lightMap.channel),
      bumpMapUv: zt && _(b.bumpMap.channel),
      normalMapUv: Bt && _(b.normalMap.channel),
      displacementMapUv: Mt && _(b.displacementMap.channel),
      emissiveMapUv: jt && _(b.emissiveMap.channel),
      metalnessMapUv: yt && _(b.metalnessMap.channel),
      roughnessMapUv: A && _(b.roughnessMap.channel),
      anisotropyMapUv: st && _(b.anisotropyMap.channel),
      clearcoatMapUv: ut && _(b.clearcoatMap.channel),
      clearcoatNormalMapUv: kt && _(b.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: tt && _(b.clearcoatRoughnessMap.channel),
      iridescenceMapUv: dt && _(b.iridescenceMap.channel),
      iridescenceThicknessMapUv: Et && _(b.iridescenceThicknessMap.channel),
      sheenColorMapUv: Rt && _(b.sheenColorMap.channel),
      sheenRoughnessMapUv: _t && _(b.sheenRoughnessMap.channel),
      specularMapUv: Wt && _(b.specularMap.channel),
      specularColorMapUv: Nt && _(b.specularColorMap.channel),
      specularIntensityMapUv: ie && _(b.specularIntensityMap.channel),
      transmissionMapUv: U && _(b.transmissionMap.channel),
      thicknessMapUv: ot && _(b.thicknessMap.channel),
      alphaMapUv: J && _(b.alphaMap.channel),
      //
      vertexTangents: !!W.attributes.tangent && (Bt || v),
      vertexColors: b.vertexColors,
      vertexAlphas: b.vertexColors === !0 && !!W.attributes.color && W.attributes.color.itemSize === 4,
      pointsUvs: I.isPoints === !0 && !!W.attributes.uv && (Kt || J),
      fog: !!z,
      useFog: b.fog === !0,
      fogExp2: !!z && z.isFogExp2,
      flatShading: b.flatShading === !0,
      sizeAttenuation: b.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: St,
      skinning: I.isSkinnedMesh === !0,
      morphTargets: W.morphAttributes.position !== void 0,
      morphNormals: W.morphAttributes.normal !== void 0,
      morphColors: W.morphAttributes.color !== void 0,
      morphTargetsCount: ft,
      morphTextureStride: At,
      numDirLights: S.directional.length,
      numPointLights: S.point.length,
      numSpotLights: S.spot.length,
      numSpotLightMaps: S.spotLightMap.length,
      numRectAreaLights: S.rectArea.length,
      numHemiLights: S.hemi.length,
      numDirLightShadows: S.directionalShadowMap.length,
      numPointLightShadows: S.pointShadowMap.length,
      numSpotLightShadows: S.spotShadowMap.length,
      numSpotLightShadowsWithMaps: S.numSpotLightShadowsWithMaps,
      numLightProbes: S.numLightProbes,
      numClippingPlanes: a.numPlanes,
      numClipIntersection: a.numIntersection,
      dithering: b.dithering,
      shadowMapEnabled: s.shadowMap.enabled && L.length > 0,
      shadowMapType: s.shadowMap.type,
      toneMapping: re,
      decodeVideoTexture: Kt && b.map.isVideoTexture === !0 && Yt.getTransfer(b.map.colorSpace) === ee,
      decodeVideoTextureEmissive: jt && b.emissiveMap.isVideoTexture === !0 && Yt.getTransfer(b.emissiveMap.colorSpace) === ee,
      premultipliedAlpha: b.premultipliedAlpha,
      doubleSided: b.side === 2,
      flipSided: b.side === 1,
      useDepthPacking: b.depthPacking >= 0,
      depthPacking: b.depthPacking || 0,
      index0AttributeName: b.index0AttributeName,
      extensionClipCullDistance: Dt && b.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (Dt && b.extensions.multiDraw === !0 || Pt) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: b.customProgramCacheKey()
    };
    return ye.vertexUv1s = c.has(1), ye.vertexUv2s = c.has(2), ye.vertexUv3s = c.has(3), c.clear(), ye;
  }
  function p(b) {
    const S = [];
    if (b.shaderID ? S.push(b.shaderID) : (S.push(b.customVertexShaderID), S.push(b.customFragmentShaderID)), b.defines !== void 0)
      for (const L in b.defines)
        S.push(L), S.push(b.defines[L]);
    return b.isRawShaderMaterial === !1 && (E(S, b), y(S, b), S.push(s.outputColorSpace)), S.push(b.customProgramCacheKey), S.join();
  }
  function E(b, S) {
    b.push(S.precision), b.push(S.outputColorSpace), b.push(S.envMapMode), b.push(S.envMapCubeUVHeight), b.push(S.mapUv), b.push(S.alphaMapUv), b.push(S.lightMapUv), b.push(S.aoMapUv), b.push(S.bumpMapUv), b.push(S.normalMapUv), b.push(S.displacementMapUv), b.push(S.emissiveMapUv), b.push(S.metalnessMapUv), b.push(S.roughnessMapUv), b.push(S.anisotropyMapUv), b.push(S.clearcoatMapUv), b.push(S.clearcoatNormalMapUv), b.push(S.clearcoatRoughnessMapUv), b.push(S.iridescenceMapUv), b.push(S.iridescenceThicknessMapUv), b.push(S.sheenColorMapUv), b.push(S.sheenRoughnessMapUv), b.push(S.specularMapUv), b.push(S.specularColorMapUv), b.push(S.specularIntensityMapUv), b.push(S.transmissionMapUv), b.push(S.thicknessMapUv), b.push(S.combine), b.push(S.fogExp2), b.push(S.sizeAttenuation), b.push(S.morphTargetsCount), b.push(S.morphAttributeCount), b.push(S.numDirLights), b.push(S.numPointLights), b.push(S.numSpotLights), b.push(S.numSpotLightMaps), b.push(S.numHemiLights), b.push(S.numRectAreaLights), b.push(S.numDirLightShadows), b.push(S.numPointLightShadows), b.push(S.numSpotLightShadows), b.push(S.numSpotLightShadowsWithMaps), b.push(S.numLightProbes), b.push(S.shadowMapType), b.push(S.toneMapping), b.push(S.numClippingPlanes), b.push(S.numClipIntersection), b.push(S.depthPacking);
  }
  function y(b, S) {
    o.disableAll(), S.supportsVertexTextures && o.enable(0), S.instancing && o.enable(1), S.instancingColor && o.enable(2), S.instancingMorph && o.enable(3), S.matcap && o.enable(4), S.envMap && o.enable(5), S.normalMapObjectSpace && o.enable(6), S.normalMapTangentSpace && o.enable(7), S.clearcoat && o.enable(8), S.iridescence && o.enable(9), S.alphaTest && o.enable(10), S.vertexColors && o.enable(11), S.vertexAlphas && o.enable(12), S.vertexUv1s && o.enable(13), S.vertexUv2s && o.enable(14), S.vertexUv3s && o.enable(15), S.vertexTangents && o.enable(16), S.anisotropy && o.enable(17), S.alphaHash && o.enable(18), S.batching && o.enable(19), S.dispersion && o.enable(20), S.batchingColor && o.enable(21), b.push(o.mask), o.disableAll(), S.fog && o.enable(0), S.useFog && o.enable(1), S.flatShading && o.enable(2), S.logarithmicDepthBuffer && o.enable(3), S.reverseDepthBuffer && o.enable(4), S.skinning && o.enable(5), S.morphTargets && o.enable(6), S.morphNormals && o.enable(7), S.morphColors && o.enable(8), S.premultipliedAlpha && o.enable(9), S.shadowMapEnabled && o.enable(10), S.doubleSided && o.enable(11), S.flipSided && o.enable(12), S.useDepthPacking && o.enable(13), S.dithering && o.enable(14), S.transmission && o.enable(15), S.sheen && o.enable(16), S.opaque && o.enable(17), S.pointsUvs && o.enable(18), S.decodeVideoTexture && o.enable(19), S.decodeVideoTextureEmissive && o.enable(20), S.alphaToCoverage && o.enable(21), b.push(o.mask);
  }
  function x(b) {
    const S = g[b.type];
    let L;
    if (S) {
      const O = $e[S];
      L = Gl.clone(O.uniforms);
    } else
      L = b.uniforms;
    return L;
  }
  function w(b, S) {
    let L;
    for (let O = 0, I = h.length; O < I; O++) {
      const z = h[O];
      if (z.cacheKey === S) {
        L = z, ++L.usedTimes;
        break;
      }
    }
    return L === void 0 && (L = new wf(s, S, b, r), h.push(L)), L;
  }
  function T(b) {
    if (--b.usedTimes === 0) {
      const S = h.indexOf(b);
      h[S] = h[h.length - 1], h.pop(), b.destroy();
    }
  }
  function R(b) {
    l.remove(b);
  }
  function P() {
    l.dispose();
  }
  return {
    getParameters: m,
    getProgramCacheKey: p,
    getUniforms: x,
    acquireProgram: w,
    releaseProgram: T,
    releaseShaderCache: R,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: h,
    dispose: P
  };
}
function Lf() {
  let s = /* @__PURE__ */ new WeakMap();
  function t(a) {
    return s.has(a);
  }
  function e(a) {
    let o = s.get(a);
    return o === void 0 && (o = {}, s.set(a, o)), o;
  }
  function n(a) {
    s.delete(a);
  }
  function i(a, o, l) {
    s.get(a)[o] = l;
  }
  function r() {
    s = /* @__PURE__ */ new WeakMap();
  }
  return {
    has: t,
    get: e,
    remove: n,
    update: i,
    dispose: r
  };
}
function If(s, t) {
  return s.groupOrder !== t.groupOrder ? s.groupOrder - t.groupOrder : s.renderOrder !== t.renderOrder ? s.renderOrder - t.renderOrder : s.material.id !== t.material.id ? s.material.id - t.material.id : s.z !== t.z ? s.z - t.z : s.id - t.id;
}
function ka(s, t) {
  return s.groupOrder !== t.groupOrder ? s.groupOrder - t.groupOrder : s.renderOrder !== t.renderOrder ? s.renderOrder - t.renderOrder : s.z !== t.z ? t.z - s.z : s.id - t.id;
}
function za() {
  const s = [];
  let t = 0;
  const e = [], n = [], i = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, i.length = 0;
  }
  function a(u, d, f, g, _, m) {
    let p = s[t];
    return p === void 0 ? (p = {
      id: u.id,
      object: u,
      geometry: d,
      material: f,
      groupOrder: g,
      renderOrder: u.renderOrder,
      z: _,
      group: m
    }, s[t] = p) : (p.id = u.id, p.object = u, p.geometry = d, p.material = f, p.groupOrder = g, p.renderOrder = u.renderOrder, p.z = _, p.group = m), t++, p;
  }
  function o(u, d, f, g, _, m) {
    const p = a(u, d, f, g, _, m);
    f.transmission > 0 ? n.push(p) : f.transparent === !0 ? i.push(p) : e.push(p);
  }
  function l(u, d, f, g, _, m) {
    const p = a(u, d, f, g, _, m);
    f.transmission > 0 ? n.unshift(p) : f.transparent === !0 ? i.unshift(p) : e.unshift(p);
  }
  function c(u, d) {
    e.length > 1 && e.sort(u || If), n.length > 1 && n.sort(d || ka), i.length > 1 && i.sort(d || ka);
  }
  function h() {
    for (let u = t, d = s.length; u < d; u++) {
      const f = s[u];
      if (f.id === null) break;
      f.id = null, f.object = null, f.geometry = null, f.material = null, f.group = null;
    }
  }
  return {
    opaque: e,
    transmissive: n,
    transparent: i,
    init: r,
    push: o,
    unshift: l,
    finish: h,
    sort: c
  };
}
function Df() {
  let s = /* @__PURE__ */ new WeakMap();
  function t(n, i) {
    const r = s.get(n);
    let a;
    return r === void 0 ? (a = new za(), s.set(n, [a])) : i >= r.length ? (a = new za(), r.push(a)) : a = r[i], a;
  }
  function e() {
    s = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function Uf() {
  const s = {};
  return {
    get: function(t) {
      if (s[t.id] !== void 0)
        return s[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            direction: new C(),
            color: new Vt()
          };
          break;
        case "SpotLight":
          e = {
            position: new C(),
            direction: new C(),
            color: new Vt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new C(),
            color: new Vt(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new C(),
            skyColor: new Vt(),
            groundColor: new Vt()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new Vt(),
            position: new C(),
            halfWidth: new C(),
            halfHeight: new C()
          };
          break;
      }
      return s[t.id] = e, e;
    }
  };
}
function Nf() {
  const s = {};
  return {
    get: function(t) {
      if (s[t.id] !== void 0)
        return s[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new pt()
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new pt()
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new pt(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return s[t.id] = e, e;
    }
  };
}
let Ff = 0;
function Of(s, t) {
  return (t.castShadow ? 2 : 0) - (s.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (s.map ? 1 : 0);
}
function Bf(s) {
  const t = new Uf(), e = Nf(), n = {
    version: 0,
    hash: {
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1,
      numSpotMaps: -1,
      numLightProbes: -1
    },
    ambient: [0, 0, 0],
    probe: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotLightMap: [],
    spotShadow: [],
    spotShadowMap: [],
    spotLightMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: [],
    numSpotLightShadowsWithMaps: 0,
    numLightProbes: 0
  };
  for (let c = 0; c < 9; c++) n.probe.push(new C());
  const i = new C(), r = new Gt(), a = new Gt();
  function o(c) {
    let h = 0, u = 0, d = 0;
    for (let b = 0; b < 9; b++) n.probe[b].set(0, 0, 0);
    let f = 0, g = 0, _ = 0, m = 0, p = 0, E = 0, y = 0, x = 0, w = 0, T = 0, R = 0;
    c.sort(Of);
    for (let b = 0, S = c.length; b < S; b++) {
      const L = c[b], O = L.color, I = L.intensity, z = L.distance, W = L.shadow && L.shadow.map ? L.shadow.map.texture : null;
      if (L.isAmbientLight)
        h += O.r * I, u += O.g * I, d += O.b * I;
      else if (L.isLightProbe) {
        for (let G = 0; G < 9; G++)
          n.probe[G].addScaledVector(L.sh.coefficients[G], I);
        R++;
      } else if (L.isDirectionalLight) {
        const G = t.get(L);
        if (G.color.copy(L.color).multiplyScalar(L.intensity), L.castShadow) {
          const Y = L.shadow, B = e.get(L);
          B.shadowIntensity = Y.intensity, B.shadowBias = Y.bias, B.shadowNormalBias = Y.normalBias, B.shadowRadius = Y.radius, B.shadowMapSize = Y.mapSize, n.directionalShadow[f] = B, n.directionalShadowMap[f] = W, n.directionalShadowMatrix[f] = L.shadow.matrix, E++;
        }
        n.directional[f] = G, f++;
      } else if (L.isSpotLight) {
        const G = t.get(L);
        G.position.setFromMatrixPosition(L.matrixWorld), G.color.copy(O).multiplyScalar(I), G.distance = z, G.coneCos = Math.cos(L.angle), G.penumbraCos = Math.cos(L.angle * (1 - L.penumbra)), G.decay = L.decay, n.spot[_] = G;
        const Y = L.shadow;
        if (L.map && (n.spotLightMap[w] = L.map, w++, Y.updateMatrices(L), L.castShadow && T++), n.spotLightMatrix[_] = Y.matrix, L.castShadow) {
          const B = e.get(L);
          B.shadowIntensity = Y.intensity, B.shadowBias = Y.bias, B.shadowNormalBias = Y.normalBias, B.shadowRadius = Y.radius, B.shadowMapSize = Y.mapSize, n.spotShadow[_] = B, n.spotShadowMap[_] = W, x++;
        }
        _++;
      } else if (L.isRectAreaLight) {
        const G = t.get(L);
        G.color.copy(O).multiplyScalar(I), G.halfWidth.set(L.width * 0.5, 0, 0), G.halfHeight.set(0, L.height * 0.5, 0), n.rectArea[m] = G, m++;
      } else if (L.isPointLight) {
        const G = t.get(L);
        if (G.color.copy(L.color).multiplyScalar(L.intensity), G.distance = L.distance, G.decay = L.decay, L.castShadow) {
          const Y = L.shadow, B = e.get(L);
          B.shadowIntensity = Y.intensity, B.shadowBias = Y.bias, B.shadowNormalBias = Y.normalBias, B.shadowRadius = Y.radius, B.shadowMapSize = Y.mapSize, B.shadowCameraNear = Y.camera.near, B.shadowCameraFar = Y.camera.far, n.pointShadow[g] = B, n.pointShadowMap[g] = W, n.pointShadowMatrix[g] = L.shadow.matrix, y++;
        }
        n.point[g] = G, g++;
      } else if (L.isHemisphereLight) {
        const G = t.get(L);
        G.skyColor.copy(L.color).multiplyScalar(I), G.groundColor.copy(L.groundColor).multiplyScalar(I), n.hemi[p] = G, p++;
      }
    }
    m > 0 && (s.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = at.LTC_FLOAT_1, n.rectAreaLTC2 = at.LTC_FLOAT_2) : (n.rectAreaLTC1 = at.LTC_HALF_1, n.rectAreaLTC2 = at.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = d;
    const P = n.hash;
    (P.directionalLength !== f || P.pointLength !== g || P.spotLength !== _ || P.rectAreaLength !== m || P.hemiLength !== p || P.numDirectionalShadows !== E || P.numPointShadows !== y || P.numSpotShadows !== x || P.numSpotMaps !== w || P.numLightProbes !== R) && (n.directional.length = f, n.spot.length = _, n.rectArea.length = m, n.point.length = g, n.hemi.length = p, n.directionalShadow.length = E, n.directionalShadowMap.length = E, n.pointShadow.length = y, n.pointShadowMap.length = y, n.spotShadow.length = x, n.spotShadowMap.length = x, n.directionalShadowMatrix.length = E, n.pointShadowMatrix.length = y, n.spotLightMatrix.length = x + w - T, n.spotLightMap.length = w, n.numSpotLightShadowsWithMaps = T, n.numLightProbes = R, P.directionalLength = f, P.pointLength = g, P.spotLength = _, P.rectAreaLength = m, P.hemiLength = p, P.numDirectionalShadows = E, P.numPointShadows = y, P.numSpotShadows = x, P.numSpotMaps = w, P.numLightProbes = R, n.version = Ff++);
  }
  function l(c, h) {
    let u = 0, d = 0, f = 0, g = 0, _ = 0;
    const m = h.matrixWorldInverse;
    for (let p = 0, E = c.length; p < E; p++) {
      const y = c[p];
      if (y.isDirectionalLight) {
        const x = n.directional[u];
        x.direction.setFromMatrixPosition(y.matrixWorld), i.setFromMatrixPosition(y.target.matrixWorld), x.direction.sub(i), x.direction.transformDirection(m), u++;
      } else if (y.isSpotLight) {
        const x = n.spot[f];
        x.position.setFromMatrixPosition(y.matrixWorld), x.position.applyMatrix4(m), x.direction.setFromMatrixPosition(y.matrixWorld), i.setFromMatrixPosition(y.target.matrixWorld), x.direction.sub(i), x.direction.transformDirection(m), f++;
      } else if (y.isRectAreaLight) {
        const x = n.rectArea[g];
        x.position.setFromMatrixPosition(y.matrixWorld), x.position.applyMatrix4(m), a.identity(), r.copy(y.matrixWorld), r.premultiply(m), a.extractRotation(r), x.halfWidth.set(y.width * 0.5, 0, 0), x.halfHeight.set(0, y.height * 0.5, 0), x.halfWidth.applyMatrix4(a), x.halfHeight.applyMatrix4(a), g++;
      } else if (y.isPointLight) {
        const x = n.point[d];
        x.position.setFromMatrixPosition(y.matrixWorld), x.position.applyMatrix4(m), d++;
      } else if (y.isHemisphereLight) {
        const x = n.hemi[_];
        x.direction.setFromMatrixPosition(y.matrixWorld), x.direction.transformDirection(m), _++;
      }
    }
  }
  return {
    setup: o,
    setupView: l,
    state: n
  };
}
function Ga(s) {
  const t = new Bf(s), e = [], n = [];
  function i(h) {
    c.camera = h, e.length = 0, n.length = 0;
  }
  function r(h) {
    e.push(h);
  }
  function a(h) {
    n.push(h);
  }
  function o() {
    t.setup(e);
  }
  function l(h) {
    t.setupView(e, h);
  }
  const c = {
    lightsArray: e,
    shadowsArray: n,
    camera: null,
    lights: t,
    transmissionRenderTarget: {}
  };
  return {
    init: i,
    state: c,
    setupLights: o,
    setupLightsView: l,
    pushLight: r,
    pushShadow: a
  };
}
function kf(s) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(i, r = 0) {
    const a = t.get(i);
    let o;
    return a === void 0 ? (o = new Ga(s), t.set(i, [o])) : r >= a.length ? (o = new Ga(s), a.push(o)) : o = a[r], o;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
const zf = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Gf = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function Vf(s, t, e) {
  let n = new yr();
  const i = new pt(), r = new pt(), a = new $t(), o = new dc({ depthPacking: 3201 }), l = new fc(), c = {}, h = e.maxTextureSize, u = { 0: 1, 1: 0, 2: 2 }, d = new ln({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new pt() },
      radius: { value: 4 }
    },
    vertexShader: zf,
    fragmentShader: Gf
  }), f = d.clone();
  f.defines.HORIZONTAL_PASS = 1;
  const g = new Ye();
  g.setAttribute(
    "position",
    new Xe(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const _ = new ge(g, d), m = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
  let p = this.type;
  this.render = function(T, R, P) {
    if (m.enabled === !1 || m.autoUpdate === !1 && m.needsUpdate === !1 || T.length === 0) return;
    const b = s.getRenderTarget(), S = s.getActiveCubeFace(), L = s.getActiveMipmapLevel(), O = s.state;
    O.setBlending(0), O.buffers.color.setClear(1, 1, 1, 1), O.buffers.depth.setTest(!0), O.setScissorTest(!1);
    const I = p !== 3 && this.type === 3, z = p === 3 && this.type !== 3;
    for (let W = 0, G = T.length; W < G; W++) {
      const Y = T[W], B = Y.shadow;
      if (B === void 0) {
        console.warn("THREE.WebGLShadowMap:", Y, "has no shadow.");
        continue;
      }
      if (B.autoUpdate === !1 && B.needsUpdate === !1) continue;
      i.copy(B.mapSize);
      const et = B.getFrameExtents();
      if (i.multiply(et), r.copy(B.mapSize), (i.x > h || i.y > h) && (i.x > h && (r.x = Math.floor(h / et.x), i.x = r.x * et.x, B.mapSize.x = r.x), i.y > h && (r.y = Math.floor(h / et.y), i.y = r.y * et.y, B.mapSize.y = r.y)), B.map === null || I === !0 || z === !0) {
        const ft = this.type !== 3 ? { minFilter: 1003, magFilter: 1003 } : {};
        B.map !== null && B.map.dispose(), B.map = new In(i.x, i.y, ft), B.map.texture.name = Y.name + ".shadowMap", B.camera.updateProjectionMatrix();
      }
      s.setRenderTarget(B.map), s.clear();
      const Z = B.getViewportCount();
      for (let ft = 0; ft < Z; ft++) {
        const At = B.getViewport(ft);
        a.set(
          r.x * At.x,
          r.y * At.y,
          r.x * At.z,
          r.y * At.w
        ), O.viewport(a), B.updateMatrices(Y, ft), n = B.getFrustum(), x(R, P, B.camera, Y, this.type);
      }
      B.isPointLightShadow !== !0 && this.type === 3 && E(B, P), B.needsUpdate = !1;
    }
    p = this.type, m.needsUpdate = !1, s.setRenderTarget(b, S, L);
  };
  function E(T, R) {
    const P = t.update(_);
    d.defines.VSM_SAMPLES !== T.blurSamples && (d.defines.VSM_SAMPLES = T.blurSamples, f.defines.VSM_SAMPLES = T.blurSamples, d.needsUpdate = !0, f.needsUpdate = !0), T.mapPass === null && (T.mapPass = new In(i.x, i.y)), d.uniforms.shadow_pass.value = T.map.texture, d.uniforms.resolution.value = T.mapSize, d.uniforms.radius.value = T.radius, s.setRenderTarget(T.mapPass), s.clear(), s.renderBufferDirect(R, null, P, d, _, null), f.uniforms.shadow_pass.value = T.mapPass.texture, f.uniforms.resolution.value = T.mapSize, f.uniforms.radius.value = T.radius, s.setRenderTarget(T.map), s.clear(), s.renderBufferDirect(R, null, P, f, _, null);
  }
  function y(T, R, P, b) {
    let S = null;
    const L = P.isPointLight === !0 ? T.customDistanceMaterial : T.customDepthMaterial;
    if (L !== void 0)
      S = L;
    else if (S = P.isPointLight === !0 ? l : o, s.localClippingEnabled && R.clipShadows === !0 && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0 || R.displacementMap && R.displacementScale !== 0 || R.alphaMap && R.alphaTest > 0 || R.map && R.alphaTest > 0) {
      const O = S.uuid, I = R.uuid;
      let z = c[O];
      z === void 0 && (z = {}, c[O] = z);
      let W = z[I];
      W === void 0 && (W = S.clone(), z[I] = W, R.addEventListener("dispose", w)), S = W;
    }
    if (S.visible = R.visible, S.wireframe = R.wireframe, b === 3 ? S.side = R.shadowSide !== null ? R.shadowSide : R.side : S.side = R.shadowSide !== null ? R.shadowSide : u[R.side], S.alphaMap = R.alphaMap, S.alphaTest = R.alphaTest, S.map = R.map, S.clipShadows = R.clipShadows, S.clippingPlanes = R.clippingPlanes, S.clipIntersection = R.clipIntersection, S.displacementMap = R.displacementMap, S.displacementScale = R.displacementScale, S.displacementBias = R.displacementBias, S.wireframeLinewidth = R.wireframeLinewidth, S.linewidth = R.linewidth, P.isPointLight === !0 && S.isMeshDistanceMaterial === !0) {
      const O = s.properties.get(S);
      O.light = P;
    }
    return S;
  }
  function x(T, R, P, b, S) {
    if (T.visible === !1) return;
    if (T.layers.test(R.layers) && (T.isMesh || T.isLine || T.isPoints) && (T.castShadow || T.receiveShadow && S === 3) && (!T.frustumCulled || n.intersectsObject(T))) {
      T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse, T.matrixWorld);
      const I = t.update(T), z = T.material;
      if (Array.isArray(z)) {
        const W = I.groups;
        for (let G = 0, Y = W.length; G < Y; G++) {
          const B = W[G], et = z[B.materialIndex];
          if (et && et.visible) {
            const Z = y(T, et, b, S);
            T.onBeforeShadow(s, T, R, P, I, Z, B), s.renderBufferDirect(P, null, I, Z, T, B), T.onAfterShadow(s, T, R, P, I, Z, B);
          }
        }
      } else if (z.visible) {
        const W = y(T, z, b, S);
        T.onBeforeShadow(s, T, R, P, I, W, null), s.renderBufferDirect(P, null, I, W, T, null), T.onAfterShadow(s, T, R, P, I, W, null);
      }
    }
    const O = T.children;
    for (let I = 0, z = O.length; I < z; I++)
      x(O[I], R, P, b, S);
  }
  function w(T) {
    T.target.removeEventListener("dispose", w);
    for (const P in c) {
      const b = c[P], S = T.target.uuid;
      S in b && (b[S].dispose(), delete b[S]);
    }
  }
}
const Hf = {
  0: 1,
  2: 6,
  4: 7,
  3: 5,
  1: 0,
  6: 2,
  7: 4,
  5: 3
};
function Wf(s, t) {
  function e() {
    let U = !1;
    const ot = new $t();
    let X = null;
    const J = new $t(0, 0, 0, 0);
    return {
      setMask: function(ht) {
        X !== ht && !U && (s.colorMask(ht, ht, ht, ht), X = ht);
      },
      setLocked: function(ht) {
        U = ht;
      },
      setClear: function(ht, ct, Dt, re, ye) {
        ye === !0 && (ht *= re, ct *= re, Dt *= re), ot.set(ht, ct, Dt, re), J.equals(ot) === !1 && (s.clearColor(ht, ct, Dt, re), J.copy(ot));
      },
      reset: function() {
        U = !1, X = null, J.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let U = !1, ot = !1, X = null, J = null, ht = null;
    return {
      setReversed: function(ct) {
        if (ot !== ct) {
          const Dt = t.get("EXT_clip_control");
          ot ? Dt.clipControlEXT(Dt.LOWER_LEFT_EXT, Dt.ZERO_TO_ONE_EXT) : Dt.clipControlEXT(Dt.LOWER_LEFT_EXT, Dt.NEGATIVE_ONE_TO_ONE_EXT);
          const re = ht;
          ht = null, this.setClear(re);
        }
        ot = ct;
      },
      getReversed: function() {
        return ot;
      },
      setTest: function(ct) {
        ct ? it(s.DEPTH_TEST) : St(s.DEPTH_TEST);
      },
      setMask: function(ct) {
        X !== ct && !U && (s.depthMask(ct), X = ct);
      },
      setFunc: function(ct) {
        if (ot && (ct = Hf[ct]), J !== ct) {
          switch (ct) {
            case 0:
              s.depthFunc(s.NEVER);
              break;
            case 1:
              s.depthFunc(s.ALWAYS);
              break;
            case 2:
              s.depthFunc(s.LESS);
              break;
            case 3:
              s.depthFunc(s.LEQUAL);
              break;
            case 4:
              s.depthFunc(s.EQUAL);
              break;
            case 5:
              s.depthFunc(s.GEQUAL);
              break;
            case 6:
              s.depthFunc(s.GREATER);
              break;
            case 7:
              s.depthFunc(s.NOTEQUAL);
              break;
            default:
              s.depthFunc(s.LEQUAL);
          }
          J = ct;
        }
      },
      setLocked: function(ct) {
        U = ct;
      },
      setClear: function(ct) {
        ht !== ct && (ot && (ct = 1 - ct), s.clearDepth(ct), ht = ct);
      },
      reset: function() {
        U = !1, X = null, J = null, ht = null, ot = !1;
      }
    };
  }
  function i() {
    let U = !1, ot = null, X = null, J = null, ht = null, ct = null, Dt = null, re = null, ye = null;
    return {
      setTest: function(Qt) {
        U || (Qt ? it(s.STENCIL_TEST) : St(s.STENCIL_TEST));
      },
      setMask: function(Qt) {
        ot !== Qt && !U && (s.stencilMask(Qt), ot = Qt);
      },
      setFunc: function(Qt, ke, je) {
        (X !== Qt || J !== ke || ht !== je) && (s.stencilFunc(Qt, ke, je), X = Qt, J = ke, ht = je);
      },
      setOp: function(Qt, ke, je) {
        (ct !== Qt || Dt !== ke || re !== je) && (s.stencilOp(Qt, ke, je), ct = Qt, Dt = ke, re = je);
      },
      setLocked: function(Qt) {
        U = Qt;
      },
      setClear: function(Qt) {
        ye !== Qt && (s.clearStencil(Qt), ye = Qt);
      },
      reset: function() {
        U = !1, ot = null, X = null, J = null, ht = null, ct = null, Dt = null, re = null, ye = null;
      }
    };
  }
  const r = new e(), a = new n(), o = new i(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let h = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), f = [], g = null, _ = !1, m = null, p = null, E = null, y = null, x = null, w = null, T = null, R = new Vt(0, 0, 0), P = 0, b = !1, S = null, L = null, O = null, I = null, z = null;
  const W = s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let G = !1, Y = 0;
  const B = s.getParameter(s.VERSION);
  B.indexOf("WebGL") !== -1 ? (Y = parseFloat(/^WebGL (\d)/.exec(B)[1]), G = Y >= 1) : B.indexOf("OpenGL ES") !== -1 && (Y = parseFloat(/^OpenGL ES (\d)/.exec(B)[1]), G = Y >= 2);
  let et = null, Z = {};
  const ft = s.getParameter(s.SCISSOR_BOX), At = s.getParameter(s.VIEWPORT), Ht = new $t().fromArray(ft), q = new $t().fromArray(At);
  function nt(U, ot, X, J) {
    const ht = new Uint8Array(4), ct = s.createTexture();
    s.bindTexture(U, ct), s.texParameteri(U, s.TEXTURE_MIN_FILTER, s.NEAREST), s.texParameteri(U, s.TEXTURE_MAG_FILTER, s.NEAREST);
    for (let Dt = 0; Dt < X; Dt++)
      U === s.TEXTURE_3D || U === s.TEXTURE_2D_ARRAY ? s.texImage3D(ot, 0, s.RGBA, 1, 1, J, 0, s.RGBA, s.UNSIGNED_BYTE, ht) : s.texImage2D(ot + Dt, 0, s.RGBA, 1, 1, 0, s.RGBA, s.UNSIGNED_BYTE, ht);
    return ct;
  }
  const mt = {};
  mt[s.TEXTURE_2D] = nt(s.TEXTURE_2D, s.TEXTURE_2D, 1), mt[s.TEXTURE_CUBE_MAP] = nt(s.TEXTURE_CUBE_MAP, s.TEXTURE_CUBE_MAP_POSITIVE_X, 6), mt[s.TEXTURE_2D_ARRAY] = nt(s.TEXTURE_2D_ARRAY, s.TEXTURE_2D_ARRAY, 1, 1), mt[s.TEXTURE_3D] = nt(s.TEXTURE_3D, s.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), it(s.DEPTH_TEST), a.setFunc(3), zt(!1), Bt(1), it(s.CULL_FACE), D(0);
  function it(U) {
    h[U] !== !0 && (s.enable(U), h[U] = !0);
  }
  function St(U) {
    h[U] !== !1 && (s.disable(U), h[U] = !1);
  }
  function bt(U, ot) {
    return u[U] !== ot ? (s.bindFramebuffer(U, ot), u[U] = ot, U === s.DRAW_FRAMEBUFFER && (u[s.FRAMEBUFFER] = ot), U === s.FRAMEBUFFER && (u[s.DRAW_FRAMEBUFFER] = ot), !0) : !1;
  }
  function Pt(U, ot) {
    let X = f, J = !1;
    if (U) {
      X = d.get(ot), X === void 0 && (X = [], d.set(ot, X));
      const ht = U.textures;
      if (X.length !== ht.length || X[0] !== s.COLOR_ATTACHMENT0) {
        for (let ct = 0, Dt = ht.length; ct < Dt; ct++)
          X[ct] = s.COLOR_ATTACHMENT0 + ct;
        X.length = ht.length, J = !0;
      }
    } else
      X[0] !== s.BACK && (X[0] = s.BACK, J = !0);
    J && s.drawBuffers(X);
  }
  function Kt(U) {
    return g !== U ? (s.useProgram(U), g = U, !0) : !1;
  }
  const It = {
    100: s.FUNC_ADD,
    101: s.FUNC_SUBTRACT,
    102: s.FUNC_REVERSE_SUBTRACT
  };
  It[103] = s.MIN, It[104] = s.MAX;
  const ne = {
    200: s.ZERO,
    201: s.ONE,
    202: s.SRC_COLOR,
    204: s.SRC_ALPHA,
    210: s.SRC_ALPHA_SATURATE,
    208: s.DST_COLOR,
    206: s.DST_ALPHA,
    203: s.ONE_MINUS_SRC_COLOR,
    205: s.ONE_MINUS_SRC_ALPHA,
    209: s.ONE_MINUS_DST_COLOR,
    207: s.ONE_MINUS_DST_ALPHA,
    211: s.CONSTANT_COLOR,
    212: s.ONE_MINUS_CONSTANT_COLOR,
    213: s.CONSTANT_ALPHA,
    214: s.ONE_MINUS_CONSTANT_ALPHA
  };
  function D(U, ot, X, J, ht, ct, Dt, re, ye, Qt) {
    if (U === 0) {
      _ === !0 && (St(s.BLEND), _ = !1);
      return;
    }
    if (_ === !1 && (it(s.BLEND), _ = !0), U !== 5) {
      if (U !== m || Qt !== b) {
        if ((p !== 100 || x !== 100) && (s.blendEquation(s.FUNC_ADD), p = 100, x = 100), Qt)
          switch (U) {
            case 1:
              s.blendFuncSeparate(s.ONE, s.ONE_MINUS_SRC_ALPHA, s.ONE, s.ONE_MINUS_SRC_ALPHA);
              break;
            case 2:
              s.blendFunc(s.ONE, s.ONE);
              break;
            case 3:
              s.blendFuncSeparate(s.ZERO, s.ONE_MINUS_SRC_COLOR, s.ZERO, s.ONE);
              break;
            case 4:
              s.blendFuncSeparate(s.ZERO, s.SRC_COLOR, s.ZERO, s.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", U);
              break;
          }
        else
          switch (U) {
            case 1:
              s.blendFuncSeparate(s.SRC_ALPHA, s.ONE_MINUS_SRC_ALPHA, s.ONE, s.ONE_MINUS_SRC_ALPHA);
              break;
            case 2:
              s.blendFunc(s.SRC_ALPHA, s.ONE);
              break;
            case 3:
              s.blendFuncSeparate(s.ZERO, s.ONE_MINUS_SRC_COLOR, s.ZERO, s.ONE);
              break;
            case 4:
              s.blendFunc(s.ZERO, s.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", U);
              break;
          }
        E = null, y = null, w = null, T = null, R.set(0, 0, 0), P = 0, m = U, b = Qt;
      }
      return;
    }
    ht = ht || ot, ct = ct || X, Dt = Dt || J, (ot !== p || ht !== x) && (s.blendEquationSeparate(It[ot], It[ht]), p = ot, x = ht), (X !== E || J !== y || ct !== w || Dt !== T) && (s.blendFuncSeparate(ne[X], ne[J], ne[ct], ne[Dt]), E = X, y = J, w = ct, T = Dt), (re.equals(R) === !1 || ye !== P) && (s.blendColor(re.r, re.g, re.b, ye), R.copy(re), P = ye), m = U, b = !1;
  }
  function be(U, ot) {
    U.side === 2 ? St(s.CULL_FACE) : it(s.CULL_FACE);
    let X = U.side === 1;
    ot && (X = !X), zt(X), U.blending === 1 && U.transparent === !1 ? D(0) : D(U.blending, U.blendEquation, U.blendSrc, U.blendDst, U.blendEquationAlpha, U.blendSrcAlpha, U.blendDstAlpha, U.blendColor, U.blendAlpha, U.premultipliedAlpha), a.setFunc(U.depthFunc), a.setTest(U.depthTest), a.setMask(U.depthWrite), r.setMask(U.colorWrite);
    const J = U.stencilWrite;
    o.setTest(J), J && (o.setMask(U.stencilWriteMask), o.setFunc(U.stencilFunc, U.stencilRef, U.stencilFuncMask), o.setOp(U.stencilFail, U.stencilZFail, U.stencilZPass)), jt(U.polygonOffset, U.polygonOffsetFactor, U.polygonOffsetUnits), U.alphaToCoverage === !0 ? it(s.SAMPLE_ALPHA_TO_COVERAGE) : St(s.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function zt(U) {
    S !== U && (U ? s.frontFace(s.CW) : s.frontFace(s.CCW), S = U);
  }
  function Bt(U) {
    U !== 0 ? (it(s.CULL_FACE), U !== L && (U === 1 ? s.cullFace(s.BACK) : U === 2 ? s.cullFace(s.FRONT) : s.cullFace(s.FRONT_AND_BACK))) : St(s.CULL_FACE), L = U;
  }
  function Mt(U) {
    U !== O && (G && s.lineWidth(U), O = U);
  }
  function jt(U, ot, X) {
    U ? (it(s.POLYGON_OFFSET_FILL), (I !== ot || z !== X) && (s.polygonOffset(ot, X), I = ot, z = X)) : St(s.POLYGON_OFFSET_FILL);
  }
  function yt(U) {
    U ? it(s.SCISSOR_TEST) : St(s.SCISSOR_TEST);
  }
  function A(U) {
    U === void 0 && (U = s.TEXTURE0 + W - 1), et !== U && (s.activeTexture(U), et = U);
  }
  function v(U, ot, X) {
    X === void 0 && (et === null ? X = s.TEXTURE0 + W - 1 : X = et);
    let J = Z[X];
    J === void 0 && (J = { type: void 0, texture: void 0 }, Z[X] = J), (J.type !== U || J.texture !== ot) && (et !== X && (s.activeTexture(X), et = X), s.bindTexture(U, ot || mt[U]), J.type = U, J.texture = ot);
  }
  function k() {
    const U = Z[et];
    U !== void 0 && U.type !== void 0 && (s.bindTexture(U.type, null), U.type = void 0, U.texture = void 0);
  }
  function K() {
    try {
      s.compressedTexImage2D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function j() {
    try {
      s.compressedTexImage3D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function $() {
    try {
      s.texSubImage2D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function xt() {
    try {
      s.texSubImage3D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function st() {
    try {
      s.compressedTexSubImage2D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function ut() {
    try {
      s.compressedTexSubImage3D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function kt() {
    try {
      s.texStorage2D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function tt() {
    try {
      s.texStorage3D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function dt() {
    try {
      s.texImage2D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function Et() {
    try {
      s.texImage3D.apply(s, arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function Rt(U) {
    Ht.equals(U) === !1 && (s.scissor(U.x, U.y, U.z, U.w), Ht.copy(U));
  }
  function _t(U) {
    q.equals(U) === !1 && (s.viewport(U.x, U.y, U.z, U.w), q.copy(U));
  }
  function Wt(U, ot) {
    let X = c.get(ot);
    X === void 0 && (X = /* @__PURE__ */ new WeakMap(), c.set(ot, X));
    let J = X.get(U);
    J === void 0 && (J = s.getUniformBlockIndex(ot, U.name), X.set(U, J));
  }
  function Nt(U, ot) {
    const J = c.get(ot).get(U);
    l.get(ot) !== J && (s.uniformBlockBinding(ot, J, U.__bindingPointIndex), l.set(ot, J));
  }
  function ie() {
    s.disable(s.BLEND), s.disable(s.CULL_FACE), s.disable(s.DEPTH_TEST), s.disable(s.POLYGON_OFFSET_FILL), s.disable(s.SCISSOR_TEST), s.disable(s.STENCIL_TEST), s.disable(s.SAMPLE_ALPHA_TO_COVERAGE), s.blendEquation(s.FUNC_ADD), s.blendFunc(s.ONE, s.ZERO), s.blendFuncSeparate(s.ONE, s.ZERO, s.ONE, s.ZERO), s.blendColor(0, 0, 0, 0), s.colorMask(!0, !0, !0, !0), s.clearColor(0, 0, 0, 0), s.depthMask(!0), s.depthFunc(s.LESS), a.setReversed(!1), s.clearDepth(1), s.stencilMask(4294967295), s.stencilFunc(s.ALWAYS, 0, 4294967295), s.stencilOp(s.KEEP, s.KEEP, s.KEEP), s.clearStencil(0), s.cullFace(s.BACK), s.frontFace(s.CCW), s.polygonOffset(0, 0), s.activeTexture(s.TEXTURE0), s.bindFramebuffer(s.FRAMEBUFFER, null), s.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), s.bindFramebuffer(s.READ_FRAMEBUFFER, null), s.useProgram(null), s.lineWidth(1), s.scissor(0, 0, s.canvas.width, s.canvas.height), s.viewport(0, 0, s.canvas.width, s.canvas.height), h = {}, et = null, Z = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), f = [], g = null, _ = !1, m = null, p = null, E = null, y = null, x = null, w = null, T = null, R = new Vt(0, 0, 0), P = 0, b = !1, S = null, L = null, O = null, I = null, z = null, Ht.set(0, 0, s.canvas.width, s.canvas.height), q.set(0, 0, s.canvas.width, s.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return {
    buffers: {
      color: r,
      depth: a,
      stencil: o
    },
    enable: it,
    disable: St,
    bindFramebuffer: bt,
    drawBuffers: Pt,
    useProgram: Kt,
    setBlending: D,
    setMaterial: be,
    setFlipSided: zt,
    setCullFace: Bt,
    setLineWidth: Mt,
    setPolygonOffset: jt,
    setScissorTest: yt,
    activeTexture: A,
    bindTexture: v,
    unbindTexture: k,
    compressedTexImage2D: K,
    compressedTexImage3D: j,
    texImage2D: dt,
    texImage3D: Et,
    updateUBOMapping: Wt,
    uniformBlockBinding: Nt,
    texStorage2D: kt,
    texStorage3D: tt,
    texSubImage2D: $,
    texSubImage3D: xt,
    compressedTexSubImage2D: st,
    compressedTexSubImage3D: ut,
    scissor: Rt,
    viewport: _t,
    reset: ie
  };
}
function Xf(s, t, e, n, i, r, a) {
  const o = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new pt(), h = /* @__PURE__ */ new WeakMap();
  let u;
  const d = /* @__PURE__ */ new WeakMap();
  let f = !1;
  try {
    f = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(A, v) {
    return f ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(A, v)
    ) : us("canvas");
  }
  function _(A, v, k) {
    let K = 1;
    const j = yt(A);
    if ((j.width > k || j.height > k) && (K = k / Math.max(j.width, j.height)), K < 1)
      if (typeof HTMLImageElement < "u" && A instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && A instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && A instanceof ImageBitmap || typeof VideoFrame < "u" && A instanceof VideoFrame) {
        const $ = Math.floor(K * j.width), xt = Math.floor(K * j.height);
        u === void 0 && (u = g($, xt));
        const st = v ? g($, xt) : u;
        return st.width = $, st.height = xt, st.getContext("2d").drawImage(A, 0, 0, $, xt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + j.width + "x" + j.height + ") to (" + $ + "x" + xt + ")."), st;
      } else
        return "data" in A && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + j.width + "x" + j.height + ")."), A;
    return A;
  }
  function m(A) {
    return A.generateMipmaps;
  }
  function p(A) {
    s.generateMipmap(A);
  }
  function E(A) {
    return A.isWebGLCubeRenderTarget ? s.TEXTURE_CUBE_MAP : A.isWebGL3DRenderTarget ? s.TEXTURE_3D : A.isWebGLArrayRenderTarget || A.isCompressedArrayTexture ? s.TEXTURE_2D_ARRAY : s.TEXTURE_2D;
  }
  function y(A, v, k, K, j = !1) {
    if (A !== null) {
      if (s[A] !== void 0) return s[A];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + A + "'");
    }
    let $ = v;
    if (v === s.RED && (k === s.FLOAT && ($ = s.R32F), k === s.HALF_FLOAT && ($ = s.R16F), k === s.UNSIGNED_BYTE && ($ = s.R8)), v === s.RED_INTEGER && (k === s.UNSIGNED_BYTE && ($ = s.R8UI), k === s.UNSIGNED_SHORT && ($ = s.R16UI), k === s.UNSIGNED_INT && ($ = s.R32UI), k === s.BYTE && ($ = s.R8I), k === s.SHORT && ($ = s.R16I), k === s.INT && ($ = s.R32I)), v === s.RG && (k === s.FLOAT && ($ = s.RG32F), k === s.HALF_FLOAT && ($ = s.RG16F), k === s.UNSIGNED_BYTE && ($ = s.RG8)), v === s.RG_INTEGER && (k === s.UNSIGNED_BYTE && ($ = s.RG8UI), k === s.UNSIGNED_SHORT && ($ = s.RG16UI), k === s.UNSIGNED_INT && ($ = s.RG32UI), k === s.BYTE && ($ = s.RG8I), k === s.SHORT && ($ = s.RG16I), k === s.INT && ($ = s.RG32I)), v === s.RGB_INTEGER && (k === s.UNSIGNED_BYTE && ($ = s.RGB8UI), k === s.UNSIGNED_SHORT && ($ = s.RGB16UI), k === s.UNSIGNED_INT && ($ = s.RGB32UI), k === s.BYTE && ($ = s.RGB8I), k === s.SHORT && ($ = s.RGB16I), k === s.INT && ($ = s.RGB32I)), v === s.RGBA_INTEGER && (k === s.UNSIGNED_BYTE && ($ = s.RGBA8UI), k === s.UNSIGNED_SHORT && ($ = s.RGBA16UI), k === s.UNSIGNED_INT && ($ = s.RGBA32UI), k === s.BYTE && ($ = s.RGBA8I), k === s.SHORT && ($ = s.RGBA16I), k === s.INT && ($ = s.RGBA32I)), v === s.RGB && k === s.UNSIGNED_INT_5_9_9_9_REV && ($ = s.RGB9_E5), v === s.RGBA) {
      const xt = j ? hs : Yt.getTransfer(K);
      k === s.FLOAT && ($ = s.RGBA32F), k === s.HALF_FLOAT && ($ = s.RGBA16F), k === s.UNSIGNED_BYTE && ($ = xt === ee ? s.SRGB8_ALPHA8 : s.RGBA8), k === s.UNSIGNED_SHORT_4_4_4_4 && ($ = s.RGBA4), k === s.UNSIGNED_SHORT_5_5_5_1 && ($ = s.RGB5_A1);
    }
    return ($ === s.R16F || $ === s.R32F || $ === s.RG16F || $ === s.RG32F || $ === s.RGBA16F || $ === s.RGBA32F) && t.get("EXT_color_buffer_float"), $;
  }
  function x(A, v) {
    let k;
    return A ? v === null || v === 1014 || v === 1020 ? k = s.DEPTH24_STENCIL8 : v === 1015 ? k = s.DEPTH32F_STENCIL8 : v === 1012 && (k = s.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : v === null || v === 1014 || v === 1020 ? k = s.DEPTH_COMPONENT24 : v === 1015 ? k = s.DEPTH_COMPONENT32F : v === 1012 && (k = s.DEPTH_COMPONENT16), k;
  }
  function w(A, v) {
    return m(A) === !0 || A.isFramebufferTexture && A.minFilter !== 1003 && A.minFilter !== 1006 ? Math.log2(Math.max(v.width, v.height)) + 1 : A.mipmaps !== void 0 && A.mipmaps.length > 0 ? A.mipmaps.length : A.isCompressedTexture && Array.isArray(A.image) ? v.mipmaps.length : 1;
  }
  function T(A) {
    const v = A.target;
    v.removeEventListener("dispose", T), P(v), v.isVideoTexture && h.delete(v);
  }
  function R(A) {
    const v = A.target;
    v.removeEventListener("dispose", R), S(v);
  }
  function P(A) {
    const v = n.get(A);
    if (v.__webglInit === void 0) return;
    const k = A.source, K = d.get(k);
    if (K) {
      const j = K[v.__cacheKey];
      j.usedTimes--, j.usedTimes === 0 && b(A), Object.keys(K).length === 0 && d.delete(k);
    }
    n.remove(A);
  }
  function b(A) {
    const v = n.get(A);
    s.deleteTexture(v.__webglTexture);
    const k = A.source, K = d.get(k);
    delete K[v.__cacheKey], a.memory.textures--;
  }
  function S(A) {
    const v = n.get(A);
    if (A.depthTexture && (A.depthTexture.dispose(), n.remove(A.depthTexture)), A.isWebGLCubeRenderTarget)
      for (let K = 0; K < 6; K++) {
        if (Array.isArray(v.__webglFramebuffer[K]))
          for (let j = 0; j < v.__webglFramebuffer[K].length; j++) s.deleteFramebuffer(v.__webglFramebuffer[K][j]);
        else
          s.deleteFramebuffer(v.__webglFramebuffer[K]);
        v.__webglDepthbuffer && s.deleteRenderbuffer(v.__webglDepthbuffer[K]);
      }
    else {
      if (Array.isArray(v.__webglFramebuffer))
        for (let K = 0; K < v.__webglFramebuffer.length; K++) s.deleteFramebuffer(v.__webglFramebuffer[K]);
      else
        s.deleteFramebuffer(v.__webglFramebuffer);
      if (v.__webglDepthbuffer && s.deleteRenderbuffer(v.__webglDepthbuffer), v.__webglMultisampledFramebuffer && s.deleteFramebuffer(v.__webglMultisampledFramebuffer), v.__webglColorRenderbuffer)
        for (let K = 0; K < v.__webglColorRenderbuffer.length; K++)
          v.__webglColorRenderbuffer[K] && s.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);
      v.__webglDepthRenderbuffer && s.deleteRenderbuffer(v.__webglDepthRenderbuffer);
    }
    const k = A.textures;
    for (let K = 0, j = k.length; K < j; K++) {
      const $ = n.get(k[K]);
      $.__webglTexture && (s.deleteTexture($.__webglTexture), a.memory.textures--), n.remove(k[K]);
    }
    n.remove(A);
  }
  let L = 0;
  function O() {
    L = 0;
  }
  function I() {
    const A = L;
    return A >= i.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + A + " texture units while this GPU supports only " + i.maxTextures), L += 1, A;
  }
  function z(A) {
    const v = [];
    return v.push(A.wrapS), v.push(A.wrapT), v.push(A.wrapR || 0), v.push(A.magFilter), v.push(A.minFilter), v.push(A.anisotropy), v.push(A.internalFormat), v.push(A.format), v.push(A.type), v.push(A.generateMipmaps), v.push(A.premultiplyAlpha), v.push(A.flipY), v.push(A.unpackAlignment), v.push(A.colorSpace), v.join();
  }
  function W(A, v) {
    const k = n.get(A);
    if (A.isVideoTexture && Mt(A), A.isRenderTargetTexture === !1 && A.version > 0 && k.__version !== A.version) {
      const K = A.image;
      if (K === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (K.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        q(k, A, v);
        return;
      }
    }
    e.bindTexture(s.TEXTURE_2D, k.__webglTexture, s.TEXTURE0 + v);
  }
  function G(A, v) {
    const k = n.get(A);
    if (A.version > 0 && k.__version !== A.version) {
      q(k, A, v);
      return;
    }
    e.bindTexture(s.TEXTURE_2D_ARRAY, k.__webglTexture, s.TEXTURE0 + v);
  }
  function Y(A, v) {
    const k = n.get(A);
    if (A.version > 0 && k.__version !== A.version) {
      q(k, A, v);
      return;
    }
    e.bindTexture(s.TEXTURE_3D, k.__webglTexture, s.TEXTURE0 + v);
  }
  function B(A, v) {
    const k = n.get(A);
    if (A.version > 0 && k.__version !== A.version) {
      nt(k, A, v);
      return;
    }
    e.bindTexture(s.TEXTURE_CUBE_MAP, k.__webglTexture, s.TEXTURE0 + v);
  }
  const et = {
    1e3: s.REPEAT,
    1001: s.CLAMP_TO_EDGE,
    1002: s.MIRRORED_REPEAT
  }, Z = {
    1003: s.NEAREST,
    1004: s.NEAREST_MIPMAP_NEAREST,
    1005: s.NEAREST_MIPMAP_LINEAR,
    1006: s.LINEAR,
    1007: s.LINEAR_MIPMAP_NEAREST,
    1008: s.LINEAR_MIPMAP_LINEAR
  }, ft = {
    512: s.NEVER,
    519: s.ALWAYS,
    513: s.LESS,
    515: s.LEQUAL,
    514: s.EQUAL,
    518: s.GEQUAL,
    516: s.GREATER,
    517: s.NOTEQUAL
  };
  function At(A, v) {
    if (v.type === 1015 && t.has("OES_texture_float_linear") === !1 && (v.magFilter === 1006 || v.magFilter === 1007 || v.magFilter === 1005 || v.magFilter === 1008 || v.minFilter === 1006 || v.minFilter === 1007 || v.minFilter === 1005 || v.minFilter === 1008) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), s.texParameteri(A, s.TEXTURE_WRAP_S, et[v.wrapS]), s.texParameteri(A, s.TEXTURE_WRAP_T, et[v.wrapT]), (A === s.TEXTURE_3D || A === s.TEXTURE_2D_ARRAY) && s.texParameteri(A, s.TEXTURE_WRAP_R, et[v.wrapR]), s.texParameteri(A, s.TEXTURE_MAG_FILTER, Z[v.magFilter]), s.texParameteri(A, s.TEXTURE_MIN_FILTER, Z[v.minFilter]), v.compareFunction && (s.texParameteri(A, s.TEXTURE_COMPARE_MODE, s.COMPARE_REF_TO_TEXTURE), s.texParameteri(A, s.TEXTURE_COMPARE_FUNC, ft[v.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (v.magFilter === 1003 || v.minFilter !== 1005 && v.minFilter !== 1008 || v.type === 1015 && t.has("OES_texture_float_linear") === !1) return;
      if (v.anisotropy > 1 || n.get(v).__currentAnisotropy) {
        const k = t.get("EXT_texture_filter_anisotropic");
        s.texParameterf(A, k.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(v.anisotropy, i.getMaxAnisotropy())), n.get(v).__currentAnisotropy = v.anisotropy;
      }
    }
  }
  function Ht(A, v) {
    let k = !1;
    A.__webglInit === void 0 && (A.__webglInit = !0, v.addEventListener("dispose", T));
    const K = v.source;
    let j = d.get(K);
    j === void 0 && (j = {}, d.set(K, j));
    const $ = z(v);
    if ($ !== A.__cacheKey) {
      j[$] === void 0 && (j[$] = {
        texture: s.createTexture(),
        usedTimes: 0
      }, a.memory.textures++, k = !0), j[$].usedTimes++;
      const xt = j[A.__cacheKey];
      xt !== void 0 && (j[A.__cacheKey].usedTimes--, xt.usedTimes === 0 && b(v)), A.__cacheKey = $, A.__webglTexture = j[$].texture;
    }
    return k;
  }
  function q(A, v, k) {
    let K = s.TEXTURE_2D;
    (v.isDataArrayTexture || v.isCompressedArrayTexture) && (K = s.TEXTURE_2D_ARRAY), v.isData3DTexture && (K = s.TEXTURE_3D);
    const j = Ht(A, v), $ = v.source;
    e.bindTexture(K, A.__webglTexture, s.TEXTURE0 + k);
    const xt = n.get($);
    if ($.version !== xt.__version || j === !0) {
      e.activeTexture(s.TEXTURE0 + k);
      const st = Yt.getPrimaries(Yt.workingColorSpace), ut = v.colorSpace === "" ? null : Yt.getPrimaries(v.colorSpace), kt = v.colorSpace === "" || st === ut ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, v.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, v.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, kt);
      let tt = _(v.image, !1, i.maxTextureSize);
      tt = jt(v, tt);
      const dt = r.convert(v.format, v.colorSpace), Et = r.convert(v.type);
      let Rt = y(v.internalFormat, dt, Et, v.colorSpace, v.isVideoTexture);
      At(K, v);
      let _t;
      const Wt = v.mipmaps, Nt = v.isVideoTexture !== !0, ie = xt.__version === void 0 || j === !0, U = $.dataReady, ot = w(v, tt);
      if (v.isDepthTexture)
        Rt = x(v.format === 1027, v.type), ie && (Nt ? e.texStorage2D(s.TEXTURE_2D, 1, Rt, tt.width, tt.height) : e.texImage2D(s.TEXTURE_2D, 0, Rt, tt.width, tt.height, 0, dt, Et, null));
      else if (v.isDataTexture)
        if (Wt.length > 0) {
          Nt && ie && e.texStorage2D(s.TEXTURE_2D, ot, Rt, Wt[0].width, Wt[0].height);
          for (let X = 0, J = Wt.length; X < J; X++)
            _t = Wt[X], Nt ? U && e.texSubImage2D(s.TEXTURE_2D, X, 0, 0, _t.width, _t.height, dt, Et, _t.data) : e.texImage2D(s.TEXTURE_2D, X, Rt, _t.width, _t.height, 0, dt, Et, _t.data);
          v.generateMipmaps = !1;
        } else
          Nt ? (ie && e.texStorage2D(s.TEXTURE_2D, ot, Rt, tt.width, tt.height), U && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, tt.width, tt.height, dt, Et, tt.data)) : e.texImage2D(s.TEXTURE_2D, 0, Rt, tt.width, tt.height, 0, dt, Et, tt.data);
      else if (v.isCompressedTexture)
        if (v.isCompressedArrayTexture) {
          Nt && ie && e.texStorage3D(s.TEXTURE_2D_ARRAY, ot, Rt, Wt[0].width, Wt[0].height, tt.depth);
          for (let X = 0, J = Wt.length; X < J; X++)
            if (_t = Wt[X], v.format !== 1023)
              if (dt !== null)
                if (Nt) {
                  if (U)
                    if (v.layerUpdates.size > 0) {
                      const ht = _a(_t.width, _t.height, v.format, v.type);
                      for (const ct of v.layerUpdates) {
                        const Dt = _t.data.subarray(
                          ct * ht / _t.data.BYTES_PER_ELEMENT,
                          (ct + 1) * ht / _t.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, X, 0, 0, ct, _t.width, _t.height, 1, dt, Dt);
                      }
                      v.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, X, 0, 0, 0, _t.width, _t.height, tt.depth, dt, _t.data);
                } else
                  e.compressedTexImage3D(s.TEXTURE_2D_ARRAY, X, Rt, _t.width, _t.height, tt.depth, 0, _t.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              Nt ? U && e.texSubImage3D(s.TEXTURE_2D_ARRAY, X, 0, 0, 0, _t.width, _t.height, tt.depth, dt, Et, _t.data) : e.texImage3D(s.TEXTURE_2D_ARRAY, X, Rt, _t.width, _t.height, tt.depth, 0, dt, Et, _t.data);
        } else {
          Nt && ie && e.texStorage2D(s.TEXTURE_2D, ot, Rt, Wt[0].width, Wt[0].height);
          for (let X = 0, J = Wt.length; X < J; X++)
            _t = Wt[X], v.format !== 1023 ? dt !== null ? Nt ? U && e.compressedTexSubImage2D(s.TEXTURE_2D, X, 0, 0, _t.width, _t.height, dt, _t.data) : e.compressedTexImage2D(s.TEXTURE_2D, X, Rt, _t.width, _t.height, 0, _t.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : Nt ? U && e.texSubImage2D(s.TEXTURE_2D, X, 0, 0, _t.width, _t.height, dt, Et, _t.data) : e.texImage2D(s.TEXTURE_2D, X, Rt, _t.width, _t.height, 0, dt, Et, _t.data);
        }
      else if (v.isDataArrayTexture)
        if (Nt) {
          if (ie && e.texStorage3D(s.TEXTURE_2D_ARRAY, ot, Rt, tt.width, tt.height, tt.depth), U)
            if (v.layerUpdates.size > 0) {
              const X = _a(tt.width, tt.height, v.format, v.type);
              for (const J of v.layerUpdates) {
                const ht = tt.data.subarray(
                  J * X / tt.data.BYTES_PER_ELEMENT,
                  (J + 1) * X / tt.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, J, tt.width, tt.height, 1, dt, Et, ht);
              }
              v.clearLayerUpdates();
            } else
              e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, 0, tt.width, tt.height, tt.depth, dt, Et, tt.data);
        } else
          e.texImage3D(s.TEXTURE_2D_ARRAY, 0, Rt, tt.width, tt.height, tt.depth, 0, dt, Et, tt.data);
      else if (v.isData3DTexture)
        Nt ? (ie && e.texStorage3D(s.TEXTURE_3D, ot, Rt, tt.width, tt.height, tt.depth), U && e.texSubImage3D(s.TEXTURE_3D, 0, 0, 0, 0, tt.width, tt.height, tt.depth, dt, Et, tt.data)) : e.texImage3D(s.TEXTURE_3D, 0, Rt, tt.width, tt.height, tt.depth, 0, dt, Et, tt.data);
      else if (v.isFramebufferTexture) {
        if (ie)
          if (Nt)
            e.texStorage2D(s.TEXTURE_2D, ot, Rt, tt.width, tt.height);
          else {
            let X = tt.width, J = tt.height;
            for (let ht = 0; ht < ot; ht++)
              e.texImage2D(s.TEXTURE_2D, ht, Rt, X, J, 0, dt, Et, null), X >>= 1, J >>= 1;
          }
      } else if (Wt.length > 0) {
        if (Nt && ie) {
          const X = yt(Wt[0]);
          e.texStorage2D(s.TEXTURE_2D, ot, Rt, X.width, X.height);
        }
        for (let X = 0, J = Wt.length; X < J; X++)
          _t = Wt[X], Nt ? U && e.texSubImage2D(s.TEXTURE_2D, X, 0, 0, dt, Et, _t) : e.texImage2D(s.TEXTURE_2D, X, Rt, dt, Et, _t);
        v.generateMipmaps = !1;
      } else if (Nt) {
        if (ie) {
          const X = yt(tt);
          e.texStorage2D(s.TEXTURE_2D, ot, Rt, X.width, X.height);
        }
        U && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, dt, Et, tt);
      } else
        e.texImage2D(s.TEXTURE_2D, 0, Rt, dt, Et, tt);
      m(v) && p(K), xt.__version = $.version, v.onUpdate && v.onUpdate(v);
    }
    A.__version = v.version;
  }
  function nt(A, v, k) {
    if (v.image.length !== 6) return;
    const K = Ht(A, v), j = v.source;
    e.bindTexture(s.TEXTURE_CUBE_MAP, A.__webglTexture, s.TEXTURE0 + k);
    const $ = n.get(j);
    if (j.version !== $.__version || K === !0) {
      e.activeTexture(s.TEXTURE0 + k);
      const xt = Yt.getPrimaries(Yt.workingColorSpace), st = v.colorSpace === "" ? null : Yt.getPrimaries(v.colorSpace), ut = v.colorSpace === "" || xt === st ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, v.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, v.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, ut);
      const kt = v.isCompressedTexture || v.image[0].isCompressedTexture, tt = v.image[0] && v.image[0].isDataTexture, dt = [];
      for (let J = 0; J < 6; J++)
        !kt && !tt ? dt[J] = _(v.image[J], !0, i.maxCubemapSize) : dt[J] = tt ? v.image[J].image : v.image[J], dt[J] = jt(v, dt[J]);
      const Et = dt[0], Rt = r.convert(v.format, v.colorSpace), _t = r.convert(v.type), Wt = y(v.internalFormat, Rt, _t, v.colorSpace), Nt = v.isVideoTexture !== !0, ie = $.__version === void 0 || K === !0, U = j.dataReady;
      let ot = w(v, Et);
      At(s.TEXTURE_CUBE_MAP, v);
      let X;
      if (kt) {
        Nt && ie && e.texStorage2D(s.TEXTURE_CUBE_MAP, ot, Wt, Et.width, Et.height);
        for (let J = 0; J < 6; J++) {
          X = dt[J].mipmaps;
          for (let ht = 0; ht < X.length; ht++) {
            const ct = X[ht];
            v.format !== 1023 ? Rt !== null ? Nt ? U && e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, ht, 0, 0, ct.width, ct.height, Rt, ct.data) : e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, ht, Wt, ct.width, ct.height, 0, ct.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Nt ? U && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, ht, 0, 0, ct.width, ct.height, Rt, _t, ct.data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, ht, Wt, ct.width, ct.height, 0, Rt, _t, ct.data);
          }
        }
      } else {
        if (X = v.mipmaps, Nt && ie) {
          X.length > 0 && ot++;
          const J = yt(dt[0]);
          e.texStorage2D(s.TEXTURE_CUBE_MAP, ot, Wt, J.width, J.height);
        }
        for (let J = 0; J < 6; J++)
          if (tt) {
            Nt ? U && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, 0, 0, 0, dt[J].width, dt[J].height, Rt, _t, dt[J].data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, 0, Wt, dt[J].width, dt[J].height, 0, Rt, _t, dt[J].data);
            for (let ht = 0; ht < X.length; ht++) {
              const Dt = X[ht].image[J].image;
              Nt ? U && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, ht + 1, 0, 0, Dt.width, Dt.height, Rt, _t, Dt.data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, ht + 1, Wt, Dt.width, Dt.height, 0, Rt, _t, Dt.data);
            }
          } else {
            Nt ? U && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, 0, 0, 0, Rt, _t, dt[J]) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, 0, Wt, Rt, _t, dt[J]);
            for (let ht = 0; ht < X.length; ht++) {
              const ct = X[ht];
              Nt ? U && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, ht + 1, 0, 0, Rt, _t, ct.image[J]) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + J, ht + 1, Wt, Rt, _t, ct.image[J]);
            }
          }
      }
      m(v) && p(s.TEXTURE_CUBE_MAP), $.__version = j.version, v.onUpdate && v.onUpdate(v);
    }
    A.__version = v.version;
  }
  function mt(A, v, k, K, j, $) {
    const xt = r.convert(k.format, k.colorSpace), st = r.convert(k.type), ut = y(k.internalFormat, xt, st, k.colorSpace), kt = n.get(v), tt = n.get(k);
    if (tt.__renderTarget = v, !kt.__hasExternalTextures) {
      const dt = Math.max(1, v.width >> $), Et = Math.max(1, v.height >> $);
      j === s.TEXTURE_3D || j === s.TEXTURE_2D_ARRAY ? e.texImage3D(j, $, ut, dt, Et, v.depth, 0, xt, st, null) : e.texImage2D(j, $, ut, dt, Et, 0, xt, st, null);
    }
    e.bindFramebuffer(s.FRAMEBUFFER, A), Bt(v) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, K, j, tt.__webglTexture, 0, zt(v)) : (j === s.TEXTURE_2D || j >= s.TEXTURE_CUBE_MAP_POSITIVE_X && j <= s.TEXTURE_CUBE_MAP_NEGATIVE_Z) && s.framebufferTexture2D(s.FRAMEBUFFER, K, j, tt.__webglTexture, $), e.bindFramebuffer(s.FRAMEBUFFER, null);
  }
  function it(A, v, k) {
    if (s.bindRenderbuffer(s.RENDERBUFFER, A), v.depthBuffer) {
      const K = v.depthTexture, j = K && K.isDepthTexture ? K.type : null, $ = x(v.stencilBuffer, j), xt = v.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, st = zt(v);
      Bt(v) ? o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, st, $, v.width, v.height) : k ? s.renderbufferStorageMultisample(s.RENDERBUFFER, st, $, v.width, v.height) : s.renderbufferStorage(s.RENDERBUFFER, $, v.width, v.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, xt, s.RENDERBUFFER, A);
    } else {
      const K = v.textures;
      for (let j = 0; j < K.length; j++) {
        const $ = K[j], xt = r.convert($.format, $.colorSpace), st = r.convert($.type), ut = y($.internalFormat, xt, st, $.colorSpace), kt = zt(v);
        k && Bt(v) === !1 ? s.renderbufferStorageMultisample(s.RENDERBUFFER, kt, ut, v.width, v.height) : Bt(v) ? o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, kt, ut, v.width, v.height) : s.renderbufferStorage(s.RENDERBUFFER, ut, v.width, v.height);
      }
    }
    s.bindRenderbuffer(s.RENDERBUFFER, null);
  }
  function St(A, v) {
    if (v && v.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(s.FRAMEBUFFER, A), !(v.depthTexture && v.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const K = n.get(v.depthTexture);
    K.__renderTarget = v, (!K.__webglTexture || v.depthTexture.image.width !== v.width || v.depthTexture.image.height !== v.height) && (v.depthTexture.image.width = v.width, v.depthTexture.image.height = v.height, v.depthTexture.needsUpdate = !0), W(v.depthTexture, 0);
    const j = K.__webglTexture, $ = zt(v);
    if (v.depthTexture.format === 1026)
      Bt(v) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, j, 0, $) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, j, 0);
    else if (v.depthTexture.format === 1027)
      Bt(v) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, j, 0, $) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, j, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function bt(A) {
    const v = n.get(A), k = A.isWebGLCubeRenderTarget === !0;
    if (v.__boundDepthTexture !== A.depthTexture) {
      const K = A.depthTexture;
      if (v.__depthDisposeCallback && v.__depthDisposeCallback(), K) {
        const j = () => {
          delete v.__boundDepthTexture, delete v.__depthDisposeCallback, K.removeEventListener("dispose", j);
        };
        K.addEventListener("dispose", j), v.__depthDisposeCallback = j;
      }
      v.__boundDepthTexture = K;
    }
    if (A.depthTexture && !v.__autoAllocateDepthBuffer) {
      if (k) throw new Error("target.depthTexture not supported in Cube render targets");
      St(v.__webglFramebuffer, A);
    } else if (k) {
      v.__webglDepthbuffer = [];
      for (let K = 0; K < 6; K++)
        if (e.bindFramebuffer(s.FRAMEBUFFER, v.__webglFramebuffer[K]), v.__webglDepthbuffer[K] === void 0)
          v.__webglDepthbuffer[K] = s.createRenderbuffer(), it(v.__webglDepthbuffer[K], A, !1);
        else {
          const j = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, $ = v.__webglDepthbuffer[K];
          s.bindRenderbuffer(s.RENDERBUFFER, $), s.framebufferRenderbuffer(s.FRAMEBUFFER, j, s.RENDERBUFFER, $);
        }
    } else if (e.bindFramebuffer(s.FRAMEBUFFER, v.__webglFramebuffer), v.__webglDepthbuffer === void 0)
      v.__webglDepthbuffer = s.createRenderbuffer(), it(v.__webglDepthbuffer, A, !1);
    else {
      const K = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, j = v.__webglDepthbuffer;
      s.bindRenderbuffer(s.RENDERBUFFER, j), s.framebufferRenderbuffer(s.FRAMEBUFFER, K, s.RENDERBUFFER, j);
    }
    e.bindFramebuffer(s.FRAMEBUFFER, null);
  }
  function Pt(A, v, k) {
    const K = n.get(A);
    v !== void 0 && mt(K.__webglFramebuffer, A, A.texture, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, 0), k !== void 0 && bt(A);
  }
  function Kt(A) {
    const v = A.texture, k = n.get(A), K = n.get(v);
    A.addEventListener("dispose", R);
    const j = A.textures, $ = A.isWebGLCubeRenderTarget === !0, xt = j.length > 1;
    if (xt || (K.__webglTexture === void 0 && (K.__webglTexture = s.createTexture()), K.__version = v.version, a.memory.textures++), $) {
      k.__webglFramebuffer = [];
      for (let st = 0; st < 6; st++)
        if (v.mipmaps && v.mipmaps.length > 0) {
          k.__webglFramebuffer[st] = [];
          for (let ut = 0; ut < v.mipmaps.length; ut++)
            k.__webglFramebuffer[st][ut] = s.createFramebuffer();
        } else
          k.__webglFramebuffer[st] = s.createFramebuffer();
    } else {
      if (v.mipmaps && v.mipmaps.length > 0) {
        k.__webglFramebuffer = [];
        for (let st = 0; st < v.mipmaps.length; st++)
          k.__webglFramebuffer[st] = s.createFramebuffer();
      } else
        k.__webglFramebuffer = s.createFramebuffer();
      if (xt)
        for (let st = 0, ut = j.length; st < ut; st++) {
          const kt = n.get(j[st]);
          kt.__webglTexture === void 0 && (kt.__webglTexture = s.createTexture(), a.memory.textures++);
        }
      if (A.samples > 0 && Bt(A) === !1) {
        k.__webglMultisampledFramebuffer = s.createFramebuffer(), k.__webglColorRenderbuffer = [], e.bindFramebuffer(s.FRAMEBUFFER, k.__webglMultisampledFramebuffer);
        for (let st = 0; st < j.length; st++) {
          const ut = j[st];
          k.__webglColorRenderbuffer[st] = s.createRenderbuffer(), s.bindRenderbuffer(s.RENDERBUFFER, k.__webglColorRenderbuffer[st]);
          const kt = r.convert(ut.format, ut.colorSpace), tt = r.convert(ut.type), dt = y(ut.internalFormat, kt, tt, ut.colorSpace, A.isXRRenderTarget === !0), Et = zt(A);
          s.renderbufferStorageMultisample(s.RENDERBUFFER, Et, dt, A.width, A.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + st, s.RENDERBUFFER, k.__webglColorRenderbuffer[st]);
        }
        s.bindRenderbuffer(s.RENDERBUFFER, null), A.depthBuffer && (k.__webglDepthRenderbuffer = s.createRenderbuffer(), it(k.__webglDepthRenderbuffer, A, !0)), e.bindFramebuffer(s.FRAMEBUFFER, null);
      }
    }
    if ($) {
      e.bindTexture(s.TEXTURE_CUBE_MAP, K.__webglTexture), At(s.TEXTURE_CUBE_MAP, v);
      for (let st = 0; st < 6; st++)
        if (v.mipmaps && v.mipmaps.length > 0)
          for (let ut = 0; ut < v.mipmaps.length; ut++)
            mt(k.__webglFramebuffer[st][ut], A, v, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + st, ut);
        else
          mt(k.__webglFramebuffer[st], A, v, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + st, 0);
      m(v) && p(s.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (xt) {
      for (let st = 0, ut = j.length; st < ut; st++) {
        const kt = j[st], tt = n.get(kt);
        e.bindTexture(s.TEXTURE_2D, tt.__webglTexture), At(s.TEXTURE_2D, kt), mt(k.__webglFramebuffer, A, kt, s.COLOR_ATTACHMENT0 + st, s.TEXTURE_2D, 0), m(kt) && p(s.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let st = s.TEXTURE_2D;
      if ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) && (st = A.isWebGL3DRenderTarget ? s.TEXTURE_3D : s.TEXTURE_2D_ARRAY), e.bindTexture(st, K.__webglTexture), At(st, v), v.mipmaps && v.mipmaps.length > 0)
        for (let ut = 0; ut < v.mipmaps.length; ut++)
          mt(k.__webglFramebuffer[ut], A, v, s.COLOR_ATTACHMENT0, st, ut);
      else
        mt(k.__webglFramebuffer, A, v, s.COLOR_ATTACHMENT0, st, 0);
      m(v) && p(st), e.unbindTexture();
    }
    A.depthBuffer && bt(A);
  }
  function It(A) {
    const v = A.textures;
    for (let k = 0, K = v.length; k < K; k++) {
      const j = v[k];
      if (m(j)) {
        const $ = E(A), xt = n.get(j).__webglTexture;
        e.bindTexture($, xt), p($), e.unbindTexture();
      }
    }
  }
  const ne = [], D = [];
  function be(A) {
    if (A.samples > 0) {
      if (Bt(A) === !1) {
        const v = A.textures, k = A.width, K = A.height;
        let j = s.COLOR_BUFFER_BIT;
        const $ = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, xt = n.get(A), st = v.length > 1;
        if (st)
          for (let ut = 0; ut < v.length; ut++)
            e.bindFramebuffer(s.FRAMEBUFFER, xt.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + ut, s.RENDERBUFFER, null), e.bindFramebuffer(s.FRAMEBUFFER, xt.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + ut, s.TEXTURE_2D, null, 0);
        e.bindFramebuffer(s.READ_FRAMEBUFFER, xt.__webglMultisampledFramebuffer), e.bindFramebuffer(s.DRAW_FRAMEBUFFER, xt.__webglFramebuffer);
        for (let ut = 0; ut < v.length; ut++) {
          if (A.resolveDepthBuffer && (A.depthBuffer && (j |= s.DEPTH_BUFFER_BIT), A.stencilBuffer && A.resolveStencilBuffer && (j |= s.STENCIL_BUFFER_BIT)), st) {
            s.framebufferRenderbuffer(s.READ_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.RENDERBUFFER, xt.__webglColorRenderbuffer[ut]);
            const kt = n.get(v[ut]).__webglTexture;
            s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, kt, 0);
          }
          s.blitFramebuffer(0, 0, k, K, 0, 0, k, K, j, s.NEAREST), l === !0 && (ne.length = 0, D.length = 0, ne.push(s.COLOR_ATTACHMENT0 + ut), A.depthBuffer && A.resolveDepthBuffer === !1 && (ne.push($), D.push($), s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, D)), s.invalidateFramebuffer(s.READ_FRAMEBUFFER, ne));
        }
        if (e.bindFramebuffer(s.READ_FRAMEBUFFER, null), e.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), st)
          for (let ut = 0; ut < v.length; ut++) {
            e.bindFramebuffer(s.FRAMEBUFFER, xt.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + ut, s.RENDERBUFFER, xt.__webglColorRenderbuffer[ut]);
            const kt = n.get(v[ut]).__webglTexture;
            e.bindFramebuffer(s.FRAMEBUFFER, xt.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + ut, s.TEXTURE_2D, kt, 0);
          }
        e.bindFramebuffer(s.DRAW_FRAMEBUFFER, xt.__webglMultisampledFramebuffer);
      } else if (A.depthBuffer && A.resolveDepthBuffer === !1 && l) {
        const v = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT;
        s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, [v]);
      }
    }
  }
  function zt(A) {
    return Math.min(i.maxSamples, A.samples);
  }
  function Bt(A) {
    const v = n.get(A);
    return A.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && v.__useRenderToTexture !== !1;
  }
  function Mt(A) {
    const v = a.render.frame;
    h.get(A) !== v && (h.set(A, v), A.update());
  }
  function jt(A, v) {
    const k = A.colorSpace, K = A.format, j = A.type;
    return A.isCompressedTexture === !0 || A.isVideoTexture === !0 || k !== ii && k !== "" && (Yt.getTransfer(k) === ee ? (K !== 1023 || j !== 1009) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", k)), v;
  }
  function yt(A) {
    return typeof HTMLImageElement < "u" && A instanceof HTMLImageElement ? (c.width = A.naturalWidth || A.width, c.height = A.naturalHeight || A.height) : typeof VideoFrame < "u" && A instanceof VideoFrame ? (c.width = A.displayWidth, c.height = A.displayHeight) : (c.width = A.width, c.height = A.height), c;
  }
  this.allocateTextureUnit = I, this.resetTextureUnits = O, this.setTexture2D = W, this.setTexture2DArray = G, this.setTexture3D = Y, this.setTextureCube = B, this.rebindTextures = Pt, this.setupRenderTarget = Kt, this.updateRenderTargetMipmap = It, this.updateMultisampleRenderTarget = be, this.setupDepthRenderbuffer = bt, this.setupFrameBufferTexture = mt, this.useMultisampledRTT = Bt;
}
function qf(s, t) {
  function e(n, i = "") {
    let r;
    const a = Yt.getTransfer(i);
    if (n === 1009) return s.UNSIGNED_BYTE;
    if (n === 1017) return s.UNSIGNED_SHORT_4_4_4_4;
    if (n === 1018) return s.UNSIGNED_SHORT_5_5_5_1;
    if (n === 35902) return s.UNSIGNED_INT_5_9_9_9_REV;
    if (n === 1010) return s.BYTE;
    if (n === 1011) return s.SHORT;
    if (n === 1012) return s.UNSIGNED_SHORT;
    if (n === 1013) return s.INT;
    if (n === 1014) return s.UNSIGNED_INT;
    if (n === 1015) return s.FLOAT;
    if (n === 1016) return s.HALF_FLOAT;
    if (n === 1021) return s.ALPHA;
    if (n === 1022) return s.RGB;
    if (n === 1023) return s.RGBA;
    if (n === 1024) return s.LUMINANCE;
    if (n === 1025) return s.LUMINANCE_ALPHA;
    if (n === 1026) return s.DEPTH_COMPONENT;
    if (n === 1027) return s.DEPTH_STENCIL;
    if (n === 1028) return s.RED;
    if (n === 1029) return s.RED_INTEGER;
    if (n === 1030) return s.RG;
    if (n === 1031) return s.RG_INTEGER;
    if (n === 1033) return s.RGBA_INTEGER;
    if (n === 33776 || n === 33777 || n === 33778 || n === 33779)
      if (a === ee)
        if (r = t.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
          if (n === 33776) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === 33777) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === 33778) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === 33779) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (r = t.get("WEBGL_compressed_texture_s3tc"), r !== null) {
        if (n === 33776) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === 33777) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === 33778) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === 33779) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (n === 35840 || n === 35841 || n === 35842 || n === 35843)
      if (r = t.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
        if (n === 35840) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === 35841) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === 35842) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === 35843) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (n === 36196 || n === 37492 || n === 37496)
      if (r = t.get("WEBGL_compressed_texture_etc"), r !== null) {
        if (n === 36196 || n === 37492) return a === ee ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === 37496) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (n === 37808 || n === 37809 || n === 37810 || n === 37811 || n === 37812 || n === 37813 || n === 37814 || n === 37815 || n === 37816 || n === 37817 || n === 37818 || n === 37819 || n === 37820 || n === 37821)
      if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (n === 37808) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === 37809) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === 37810) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === 37811) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === 37812) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === 37813) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === 37814) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === 37815) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === 37816) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === 37817) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === 37818) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === 37819) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === 37820) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === 37821) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === 36492 || n === 36494 || n === 36495)
      if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
        if (n === 36492) return a === ee ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === 36494) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === 36495) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (n === 36283 || n === 36284 || n === 36285 || n === 36286)
      if (r = t.get("EXT_texture_compression_rgtc"), r !== null) {
        if (n === 36492) return r.COMPRESSED_RED_RGTC1_EXT;
        if (n === 36284) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === 36285) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === 36286) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return n === 1020 ? s.UNSIGNED_INT_24_8 : s[n] !== void 0 ? s[n] : null;
  }
  return { convert: e };
}
const Yf = { type: "move" };
class js {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new Le(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Le(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new C(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new C()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new Le(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new C(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new C()), this._grip;
  }
  dispatchEvent(t) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this;
  }
  connect(t) {
    if (t && t.hand) {
      const e = this._hand;
      if (e)
        for (const n of t.hand.values())
          this._getHandJoint(e, n);
    }
    return this.dispatchEvent({ type: "connected", data: t }), this;
  }
  disconnect(t) {
    return this.dispatchEvent({ type: "disconnected", data: t }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  update(t, e, n) {
    let i = null, r = null, a = null;
    const o = this._targetRay, l = this._grip, c = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (c && t.hand) {
        a = !0;
        for (const _ of t.hand.values()) {
          const m = e.getJointPose(_, n), p = this._getHandJoint(c, _);
          m !== null && (p.matrix.fromArray(m.transform.matrix), p.matrix.decompose(p.position, p.rotation, p.scale), p.matrixWorldNeedsUpdate = !0, p.jointRadius = m.radius), p.visible = m !== null;
        }
        const h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], d = h.position.distanceTo(u.position), f = 0.02, g = 5e-3;
        c.inputState.pinching && d > f + g ? (c.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !c.inputState.pinching && d <= f - g && (c.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        l !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = !1, r.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = !1));
      o !== null && (i = e.getPose(t.targetRaySpace, n), i === null && r !== null && (i = r), i !== null && (o.matrix.fromArray(i.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, i.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(i.linearVelocity)) : o.hasLinearVelocity = !1, i.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(i.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(Yf)));
    }
    return o !== null && (o.visible = i !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = a !== null), this;
  }
  // private method
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const n = new Le();
      n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}
const $f = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Kf = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class Zf {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, n) {
    if (this.texture === null) {
      const i = new Ee(), r = t.properties.get(i);
      r.__webglTexture = e.texture, (e.depthNear !== n.depthNear || e.depthFar !== n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = i;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport, n = new ln({
        vertexShader: $f,
        fragmentShader: Kf,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: e.z },
          depthHeight: { value: e.w }
        }
      });
      this.mesh = new ge(new ri(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}
class Jf extends ai {
  constructor(t, e) {
    super();
    const n = this;
    let i = null, r = 1, a = null, o = "local-floor", l = 1, c = null, h = null, u = null, d = null, f = null, g = null;
    const _ = new Zf(), m = e.getContextAttributes();
    let p = null, E = null;
    const y = [], x = [], w = new pt();
    let T = null;
    const R = new Pe();
    R.viewport = new $t();
    const P = new Pe();
    P.viewport = new $t();
    const b = [R, P], S = new gc();
    let L = null, O = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(q) {
      let nt = y[q];
      return nt === void 0 && (nt = new js(), y[q] = nt), nt.getTargetRaySpace();
    }, this.getControllerGrip = function(q) {
      let nt = y[q];
      return nt === void 0 && (nt = new js(), y[q] = nt), nt.getGripSpace();
    }, this.getHand = function(q) {
      let nt = y[q];
      return nt === void 0 && (nt = new js(), y[q] = nt), nt.getHandSpace();
    };
    function I(q) {
      const nt = x.indexOf(q.inputSource);
      if (nt === -1)
        return;
      const mt = y[nt];
      mt !== void 0 && (mt.update(q.inputSource, q.frame, c || a), mt.dispatchEvent({ type: q.type, data: q.inputSource }));
    }
    function z() {
      i.removeEventListener("select", I), i.removeEventListener("selectstart", I), i.removeEventListener("selectend", I), i.removeEventListener("squeeze", I), i.removeEventListener("squeezestart", I), i.removeEventListener("squeezeend", I), i.removeEventListener("end", z), i.removeEventListener("inputsourceschange", W);
      for (let q = 0; q < y.length; q++) {
        const nt = x[q];
        nt !== null && (x[q] = null, y[q].disconnect(nt));
      }
      L = null, O = null, _.reset(), t.setRenderTarget(p), f = null, d = null, u = null, i = null, E = null, Ht.stop(), n.isPresenting = !1, t.setPixelRatio(T), t.setSize(w.width, w.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(q) {
      r = q, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(q) {
      o = q, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || a;
    }, this.setReferenceSpace = function(q) {
      c = q;
    }, this.getBaseLayer = function() {
      return d !== null ? d : f;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return i;
    }, this.setSession = async function(q) {
      if (i = q, i !== null) {
        if (p = t.getRenderTarget(), i.addEventListener("select", I), i.addEventListener("selectstart", I), i.addEventListener("selectend", I), i.addEventListener("squeeze", I), i.addEventListener("squeezestart", I), i.addEventListener("squeezeend", I), i.addEventListener("end", z), i.addEventListener("inputsourceschange", W), m.xrCompatible !== !0 && await e.makeXRCompatible(), T = t.getPixelRatio(), t.getSize(w), i.enabledFeatures !== void 0 && i.enabledFeatures.includes("layers")) {
          let mt = null, it = null, St = null;
          m.depth && (St = m.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, mt = m.stencil ? 1027 : 1026, it = m.stencil ? 1020 : 1014);
          const bt = {
            colorFormat: e.RGBA8,
            depthFormat: St,
            scaleFactor: r
          };
          u = new XRWebGLBinding(i, e), d = u.createProjectionLayer(bt), i.updateRenderState({ layers: [d] }), t.setPixelRatio(1), t.setSize(d.textureWidth, d.textureHeight, !1), E = new In(
            d.textureWidth,
            d.textureHeight,
            {
              format: 1023,
              type: 1009,
              depthTexture: new bo(d.textureWidth, d.textureHeight, it, void 0, void 0, void 0, void 0, void 0, void 0, mt),
              stencilBuffer: m.stencil,
              colorSpace: t.outputColorSpace,
              samples: m.antialias ? 4 : 0,
              resolveDepthBuffer: d.ignoreDepthValues === !1
            }
          );
        } else {
          const mt = {
            antialias: m.antialias,
            alpha: !0,
            depth: m.depth,
            stencil: m.stencil,
            framebufferScaleFactor: r
          };
          f = new XRWebGLLayer(i, e, mt), i.updateRenderState({ baseLayer: f }), t.setPixelRatio(1), t.setSize(f.framebufferWidth, f.framebufferHeight, !1), E = new In(
            f.framebufferWidth,
            f.framebufferHeight,
            {
              format: 1023,
              type: 1009,
              colorSpace: t.outputColorSpace,
              stencilBuffer: m.stencil
            }
          );
        }
        E.isXRRenderTarget = !0, this.setFoveation(l), c = null, a = await i.requestReferenceSpace(o), Ht.setContext(i), Ht.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (i !== null)
        return i.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return _.getDepthTexture();
    };
    function W(q) {
      for (let nt = 0; nt < q.removed.length; nt++) {
        const mt = q.removed[nt], it = x.indexOf(mt);
        it >= 0 && (x[it] = null, y[it].disconnect(mt));
      }
      for (let nt = 0; nt < q.added.length; nt++) {
        const mt = q.added[nt];
        let it = x.indexOf(mt);
        if (it === -1) {
          for (let bt = 0; bt < y.length; bt++)
            if (bt >= x.length) {
              x.push(mt), it = bt;
              break;
            } else if (x[bt] === null) {
              x[bt] = mt, it = bt;
              break;
            }
          if (it === -1) break;
        }
        const St = y[it];
        St && St.connect(mt);
      }
    }
    const G = new C(), Y = new C();
    function B(q, nt, mt) {
      G.setFromMatrixPosition(nt.matrixWorld), Y.setFromMatrixPosition(mt.matrixWorld);
      const it = G.distanceTo(Y), St = nt.projectionMatrix.elements, bt = mt.projectionMatrix.elements, Pt = St[14] / (St[10] - 1), Kt = St[14] / (St[10] + 1), It = (St[9] + 1) / St[5], ne = (St[9] - 1) / St[5], D = (St[8] - 1) / St[0], be = (bt[8] + 1) / bt[0], zt = Pt * D, Bt = Pt * be, Mt = it / (-D + be), jt = Mt * -D;
      if (nt.matrixWorld.decompose(q.position, q.quaternion, q.scale), q.translateX(jt), q.translateZ(Mt), q.matrixWorld.compose(q.position, q.quaternion, q.scale), q.matrixWorldInverse.copy(q.matrixWorld).invert(), St[10] === -1)
        q.projectionMatrix.copy(nt.projectionMatrix), q.projectionMatrixInverse.copy(nt.projectionMatrixInverse);
      else {
        const yt = Pt + Mt, A = Kt + Mt, v = zt - jt, k = Bt + (it - jt), K = It * Kt / A * yt, j = ne * Kt / A * yt;
        q.projectionMatrix.makePerspective(v, k, K, j, yt, A), q.projectionMatrixInverse.copy(q.projectionMatrix).invert();
      }
    }
    function et(q, nt) {
      nt === null ? q.matrixWorld.copy(q.matrix) : q.matrixWorld.multiplyMatrices(nt.matrixWorld, q.matrix), q.matrixWorldInverse.copy(q.matrixWorld).invert();
    }
    this.updateCamera = function(q) {
      if (i === null) return;
      let nt = q.near, mt = q.far;
      _.texture !== null && (_.depthNear > 0 && (nt = _.depthNear), _.depthFar > 0 && (mt = _.depthFar)), S.near = P.near = R.near = nt, S.far = P.far = R.far = mt, (L !== S.near || O !== S.far) && (i.updateRenderState({
        depthNear: S.near,
        depthFar: S.far
      }), L = S.near, O = S.far), R.layers.mask = q.layers.mask | 2, P.layers.mask = q.layers.mask | 4, S.layers.mask = R.layers.mask | P.layers.mask;
      const it = q.parent, St = S.cameras;
      et(S, it);
      for (let bt = 0; bt < St.length; bt++)
        et(St[bt], it);
      St.length === 2 ? B(S, R, P) : S.projectionMatrix.copy(R.projectionMatrix), Z(q, S, it);
    };
    function Z(q, nt, mt) {
      mt === null ? q.matrix.copy(nt.matrixWorld) : (q.matrix.copy(mt.matrixWorld), q.matrix.invert(), q.matrix.multiply(nt.matrixWorld)), q.matrix.decompose(q.position, q.quaternion, q.scale), q.updateMatrixWorld(!0), q.projectionMatrix.copy(nt.projectionMatrix), q.projectionMatrixInverse.copy(nt.projectionMatrixInverse), q.isPerspectiveCamera && (q.fov = wi * 2 * Math.atan(1 / q.projectionMatrix.elements[5]), q.zoom = 1);
    }
    this.getCamera = function() {
      return S;
    }, this.getFoveation = function() {
      if (!(d === null && f === null))
        return l;
    }, this.setFoveation = function(q) {
      l = q, d !== null && (d.fixedFoveation = q), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = q);
    }, this.hasDepthSensing = function() {
      return _.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return _.getMesh(S);
    };
    let ft = null;
    function At(q, nt) {
      if (h = nt.getViewerPose(c || a), g = nt, h !== null) {
        const mt = h.views;
        f !== null && (t.setRenderTargetFramebuffer(E, f.framebuffer), t.setRenderTarget(E));
        let it = !1;
        mt.length !== S.cameras.length && (S.cameras.length = 0, it = !0);
        for (let bt = 0; bt < mt.length; bt++) {
          const Pt = mt[bt];
          let Kt = null;
          if (f !== null)
            Kt = f.getViewport(Pt);
          else {
            const ne = u.getViewSubImage(d, Pt);
            Kt = ne.viewport, bt === 0 && (t.setRenderTargetTextures(
              E,
              ne.colorTexture,
              d.ignoreDepthValues ? void 0 : ne.depthStencilTexture
            ), t.setRenderTarget(E));
          }
          let It = b[bt];
          It === void 0 && (It = new Pe(), It.layers.enable(bt), It.viewport = new $t(), b[bt] = It), It.matrix.fromArray(Pt.transform.matrix), It.matrix.decompose(It.position, It.quaternion, It.scale), It.projectionMatrix.fromArray(Pt.projectionMatrix), It.projectionMatrixInverse.copy(It.projectionMatrix).invert(), It.viewport.set(Kt.x, Kt.y, Kt.width, Kt.height), bt === 0 && (S.matrix.copy(It.matrix), S.matrix.decompose(S.position, S.quaternion, S.scale)), it === !0 && S.cameras.push(It);
        }
        const St = i.enabledFeatures;
        if (St && St.includes("depth-sensing")) {
          const bt = u.getDepthInformation(mt[0]);
          bt && bt.isValid && bt.texture && _.init(t, bt, i.renderState);
        }
      }
      for (let mt = 0; mt < y.length; mt++) {
        const it = x[mt], St = y[mt];
        it !== null && St !== void 0 && St.update(it, nt, c || a);
      }
      ft && ft(q, nt), nt.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: nt }), g = null;
    }
    const Ht = new Uo();
    Ht.setAnimationLoop(At), this.setAnimationLoop = function(q) {
      ft = q;
    }, this.dispose = function() {
    };
  }
}
const wn = /* @__PURE__ */ new qe(), jf = /* @__PURE__ */ new Gt();
function Qf(s, t) {
  function e(m, p) {
    m.matrixAutoUpdate === !0 && m.updateMatrix(), p.value.copy(m.matrix);
  }
  function n(m, p) {
    p.color.getRGB(m.fogColor.value, vo(s)), p.isFog ? (m.fogNear.value = p.near, m.fogFar.value = p.far) : p.isFogExp2 && (m.fogDensity.value = p.density);
  }
  function i(m, p, E, y, x) {
    p.isMeshBasicMaterial || p.isMeshLambertMaterial ? r(m, p) : p.isMeshToonMaterial ? (r(m, p), u(m, p)) : p.isMeshPhongMaterial ? (r(m, p), h(m, p)) : p.isMeshStandardMaterial ? (r(m, p), d(m, p), p.isMeshPhysicalMaterial && f(m, p, x)) : p.isMeshMatcapMaterial ? (r(m, p), g(m, p)) : p.isMeshDepthMaterial ? r(m, p) : p.isMeshDistanceMaterial ? (r(m, p), _(m, p)) : p.isMeshNormalMaterial ? r(m, p) : p.isLineBasicMaterial ? (a(m, p), p.isLineDashedMaterial && o(m, p)) : p.isPointsMaterial ? l(m, p, E, y) : p.isSpriteMaterial ? c(m, p) : p.isShadowMaterial ? (m.color.value.copy(p.color), m.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = !1);
  }
  function r(m, p) {
    m.opacity.value = p.opacity, p.color && m.diffuse.value.copy(p.color), p.emissive && m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity), p.map && (m.map.value = p.map, e(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, e(p.alphaMap, m.alphaMapTransform)), p.bumpMap && (m.bumpMap.value = p.bumpMap, e(p.bumpMap, m.bumpMapTransform), m.bumpScale.value = p.bumpScale, p.side === 1 && (m.bumpScale.value *= -1)), p.normalMap && (m.normalMap.value = p.normalMap, e(p.normalMap, m.normalMapTransform), m.normalScale.value.copy(p.normalScale), p.side === 1 && m.normalScale.value.negate()), p.displacementMap && (m.displacementMap.value = p.displacementMap, e(p.displacementMap, m.displacementMapTransform), m.displacementScale.value = p.displacementScale, m.displacementBias.value = p.displacementBias), p.emissiveMap && (m.emissiveMap.value = p.emissiveMap, e(p.emissiveMap, m.emissiveMapTransform)), p.specularMap && (m.specularMap.value = p.specularMap, e(p.specularMap, m.specularMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
    const E = t.get(p), y = E.envMap, x = E.envMapRotation;
    y && (m.envMap.value = y, wn.copy(x), wn.x *= -1, wn.y *= -1, wn.z *= -1, y.isCubeTexture && y.isRenderTargetTexture === !1 && (wn.y *= -1, wn.z *= -1), m.envMapRotation.value.setFromMatrix4(jf.makeRotationFromEuler(wn)), m.flipEnvMap.value = y.isCubeTexture && y.isRenderTargetTexture === !1 ? -1 : 1, m.reflectivity.value = p.reflectivity, m.ior.value = p.ior, m.refractionRatio.value = p.refractionRatio), p.lightMap && (m.lightMap.value = p.lightMap, m.lightMapIntensity.value = p.lightMapIntensity, e(p.lightMap, m.lightMapTransform)), p.aoMap && (m.aoMap.value = p.aoMap, m.aoMapIntensity.value = p.aoMapIntensity, e(p.aoMap, m.aoMapTransform));
  }
  function a(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, p.map && (m.map.value = p.map, e(p.map, m.mapTransform));
  }
  function o(m, p) {
    m.dashSize.value = p.dashSize, m.totalSize.value = p.dashSize + p.gapSize, m.scale.value = p.scale;
  }
  function l(m, p, E, y) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.size.value = p.size * E, m.scale.value = y * 0.5, p.map && (m.map.value = p.map, e(p.map, m.uvTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, e(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function c(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.rotation.value = p.rotation, p.map && (m.map.value = p.map, e(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, e(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function h(m, p) {
    m.specular.value.copy(p.specular), m.shininess.value = Math.max(p.shininess, 1e-4);
  }
  function u(m, p) {
    p.gradientMap && (m.gradientMap.value = p.gradientMap);
  }
  function d(m, p) {
    m.metalness.value = p.metalness, p.metalnessMap && (m.metalnessMap.value = p.metalnessMap, e(p.metalnessMap, m.metalnessMapTransform)), m.roughness.value = p.roughness, p.roughnessMap && (m.roughnessMap.value = p.roughnessMap, e(p.roughnessMap, m.roughnessMapTransform)), p.envMap && (m.envMapIntensity.value = p.envMapIntensity);
  }
  function f(m, p, E) {
    m.ior.value = p.ior, p.sheen > 0 && (m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), m.sheenRoughness.value = p.sheenRoughness, p.sheenColorMap && (m.sheenColorMap.value = p.sheenColorMap, e(p.sheenColorMap, m.sheenColorMapTransform)), p.sheenRoughnessMap && (m.sheenRoughnessMap.value = p.sheenRoughnessMap, e(p.sheenRoughnessMap, m.sheenRoughnessMapTransform))), p.clearcoat > 0 && (m.clearcoat.value = p.clearcoat, m.clearcoatRoughness.value = p.clearcoatRoughness, p.clearcoatMap && (m.clearcoatMap.value = p.clearcoatMap, e(p.clearcoatMap, m.clearcoatMapTransform)), p.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap, e(p.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (m.clearcoatNormalMap.value = p.clearcoatNormalMap, e(p.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), p.side === 1 && m.clearcoatNormalScale.value.negate())), p.dispersion > 0 && (m.dispersion.value = p.dispersion), p.iridescence > 0 && (m.iridescence.value = p.iridescence, m.iridescenceIOR.value = p.iridescenceIOR, m.iridescenceThicknessMinimum.value = p.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = p.iridescenceThicknessRange[1], p.iridescenceMap && (m.iridescenceMap.value = p.iridescenceMap, e(p.iridescenceMap, m.iridescenceMapTransform)), p.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = p.iridescenceThicknessMap, e(p.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), p.transmission > 0 && (m.transmission.value = p.transmission, m.transmissionSamplerMap.value = E.texture, m.transmissionSamplerSize.value.set(E.width, E.height), p.transmissionMap && (m.transmissionMap.value = p.transmissionMap, e(p.transmissionMap, m.transmissionMapTransform)), m.thickness.value = p.thickness, p.thicknessMap && (m.thicknessMap.value = p.thicknessMap, e(p.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = p.attenuationDistance, m.attenuationColor.value.copy(p.attenuationColor)), p.anisotropy > 0 && (m.anisotropyVector.value.set(p.anisotropy * Math.cos(p.anisotropyRotation), p.anisotropy * Math.sin(p.anisotropyRotation)), p.anisotropyMap && (m.anisotropyMap.value = p.anisotropyMap, e(p.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = p.specularIntensity, m.specularColor.value.copy(p.specularColor), p.specularColorMap && (m.specularColorMap.value = p.specularColorMap, e(p.specularColorMap, m.specularColorMapTransform)), p.specularIntensityMap && (m.specularIntensityMap.value = p.specularIntensityMap, e(p.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function g(m, p) {
    p.matcap && (m.matcap.value = p.matcap);
  }
  function _(m, p) {
    const E = t.get(p).light;
    m.referencePosition.value.setFromMatrixPosition(E.matrixWorld), m.nearDistance.value = E.shadow.camera.near, m.farDistance.value = E.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: i
  };
}
function tp(s, t, e, n) {
  let i = {}, r = {}, a = [];
  const o = s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(E, y) {
    const x = y.program;
    n.uniformBlockBinding(E, x);
  }
  function c(E, y) {
    let x = i[E.id];
    x === void 0 && (g(E), x = h(E), i[E.id] = x, E.addEventListener("dispose", m));
    const w = y.program;
    n.updateUBOMapping(E, w);
    const T = t.render.frame;
    r[E.id] !== T && (d(E), r[E.id] = T);
  }
  function h(E) {
    const y = u();
    E.__bindingPointIndex = y;
    const x = s.createBuffer(), w = E.__size, T = E.usage;
    return s.bindBuffer(s.UNIFORM_BUFFER, x), s.bufferData(s.UNIFORM_BUFFER, w, T), s.bindBuffer(s.UNIFORM_BUFFER, null), s.bindBufferBase(s.UNIFORM_BUFFER, y, x), x;
  }
  function u() {
    for (let E = 0; E < o; E++)
      if (a.indexOf(E) === -1)
        return a.push(E), E;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function d(E) {
    const y = i[E.id], x = E.uniforms, w = E.__cache;
    s.bindBuffer(s.UNIFORM_BUFFER, y);
    for (let T = 0, R = x.length; T < R; T++) {
      const P = Array.isArray(x[T]) ? x[T] : [x[T]];
      for (let b = 0, S = P.length; b < S; b++) {
        const L = P[b];
        if (f(L, T, b, w) === !0) {
          const O = L.__offset, I = Array.isArray(L.value) ? L.value : [L.value];
          let z = 0;
          for (let W = 0; W < I.length; W++) {
            const G = I[W], Y = _(G);
            typeof G == "number" || typeof G == "boolean" ? (L.__data[0] = G, s.bufferSubData(s.UNIFORM_BUFFER, O + z, L.__data)) : G.isMatrix3 ? (L.__data[0] = G.elements[0], L.__data[1] = G.elements[1], L.__data[2] = G.elements[2], L.__data[3] = 0, L.__data[4] = G.elements[3], L.__data[5] = G.elements[4], L.__data[6] = G.elements[5], L.__data[7] = 0, L.__data[8] = G.elements[6], L.__data[9] = G.elements[7], L.__data[10] = G.elements[8], L.__data[11] = 0) : (G.toArray(L.__data, z), z += Y.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          s.bufferSubData(s.UNIFORM_BUFFER, O, L.__data);
        }
      }
    }
    s.bindBuffer(s.UNIFORM_BUFFER, null);
  }
  function f(E, y, x, w) {
    const T = E.value, R = y + "_" + x;
    if (w[R] === void 0)
      return typeof T == "number" || typeof T == "boolean" ? w[R] = T : w[R] = T.clone(), !0;
    {
      const P = w[R];
      if (typeof T == "number" || typeof T == "boolean") {
        if (P !== T)
          return w[R] = T, !0;
      } else if (P.equals(T) === !1)
        return P.copy(T), !0;
    }
    return !1;
  }
  function g(E) {
    const y = E.uniforms;
    let x = 0;
    const w = 16;
    for (let R = 0, P = y.length; R < P; R++) {
      const b = Array.isArray(y[R]) ? y[R] : [y[R]];
      for (let S = 0, L = b.length; S < L; S++) {
        const O = b[S], I = Array.isArray(O.value) ? O.value : [O.value];
        for (let z = 0, W = I.length; z < W; z++) {
          const G = I[z], Y = _(G), B = x % w, et = B % Y.boundary, Z = B + et;
          x += et, Z !== 0 && w - Z < Y.storage && (x += w - Z), O.__data = new Float32Array(Y.storage / Float32Array.BYTES_PER_ELEMENT), O.__offset = x, x += Y.storage;
        }
      }
    }
    const T = x % w;
    return T > 0 && (x += w - T), E.__size = x, E.__cache = {}, this;
  }
  function _(E) {
    const y = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof E == "number" || typeof E == "boolean" ? (y.boundary = 4, y.storage = 4) : E.isVector2 ? (y.boundary = 8, y.storage = 8) : E.isVector3 || E.isColor ? (y.boundary = 16, y.storage = 12) : E.isVector4 ? (y.boundary = 16, y.storage = 16) : E.isMatrix3 ? (y.boundary = 48, y.storage = 48) : E.isMatrix4 ? (y.boundary = 64, y.storage = 64) : E.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", E), y;
  }
  function m(E) {
    const y = E.target;
    y.removeEventListener("dispose", m);
    const x = a.indexOf(y.__bindingPointIndex);
    a.splice(x, 1), s.deleteBuffer(i[y.id]), delete i[y.id], delete r[y.id];
  }
  function p() {
    for (const E in i)
      s.deleteBuffer(i[E]);
    a = [], i = {}, r = {};
  }
  return {
    bind: l,
    update: c,
    dispose: p
  };
}
class ep {
  constructor(t = {}) {
    const {
      canvas: e = yl(),
      context: n = null,
      depth: i = !0,
      stencil: r = !1,
      alpha: a = !1,
      antialias: o = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: c = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: u = !1,
      reverseDepthBuffer: d = !1
    } = t;
    this.isWebGLRenderer = !0;
    let f;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      f = n.getContextAttributes().alpha;
    } else
      f = a;
    const g = new Uint32Array(4), _ = new Int32Array(4);
    let m = null, p = null;
    const E = [], y = [];
    this.domElement = e, this.debug = {
      /**
       * Enables error checking and reporting when shader programs are being compiled
       * @type {boolean}
       */
      checkShaderErrors: !0,
      /**
       * Callback for custom error reporting.
       * @type {?Function}
       */
      onShaderError: null
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = he, this.toneMapping = 0, this.toneMappingExposure = 1;
    const x = this;
    let w = !1, T = 0, R = 0, P = null, b = -1, S = null;
    const L = new $t(), O = new $t();
    let I = null;
    const z = new Vt(0);
    let W = 0, G = e.width, Y = e.height, B = 1, et = null, Z = null;
    const ft = new $t(0, 0, G, Y), At = new $t(0, 0, G, Y);
    let Ht = !1;
    const q = new yr();
    let nt = !1, mt = !1;
    this.transmissionResolutionScale = 1;
    const it = new Gt(), St = new Gt(), bt = new C(), Pt = new $t(), Kt = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let It = !1;
    function ne() {
      return P === null ? B : 1;
    }
    let D = n;
    function be(M, N) {
      return e.getContext(M, N);
    }
    try {
      const M = {
        alpha: !0,
        depth: i,
        stencil: r,
        antialias: o,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: h,
        failIfMajorPerformanceCaveat: u
      };
      if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r172"), e.addEventListener("webglcontextlost", J, !1), e.addEventListener("webglcontextrestored", ht, !1), e.addEventListener("webglcontextcreationerror", ct, !1), D === null) {
        const N = "webgl2";
        if (D = be(N, M), D === null)
          throw be(N) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (M) {
      throw console.error("THREE.WebGLRenderer: " + M.message), M;
    }
    let zt, Bt, Mt, jt, yt, A, v, k, K, j, $, xt, st, ut, kt, tt, dt, Et, Rt, _t, Wt, Nt, ie, U;
    function ot() {
      zt = new cd(D), zt.init(), Nt = new qf(D, zt), Bt = new id(D, zt, t, Nt), Mt = new Wf(D, zt), Bt.reverseDepthBuffer && d && Mt.buffers.depth.setReversed(!0), jt = new dd(D), yt = new Lf(), A = new Xf(D, zt, Mt, yt, Bt, Nt, jt), v = new rd(x), k = new ld(x), K = new xc(D), ie = new ed(D, K), j = new hd(D, K, jt, ie), $ = new pd(D, j, K, jt), Rt = new fd(D, Bt, A), tt = new sd(yt), xt = new Pf(x, v, k, zt, Bt, ie, tt), st = new Qf(x, yt), ut = new Df(), kt = new kf(zt), Et = new td(x, v, k, Mt, $, f, l), dt = new Vf(x, $, Bt), U = new tp(D, jt, Bt, Mt), _t = new nd(D, zt, jt), Wt = new ud(D, zt, jt), jt.programs = xt.programs, x.capabilities = Bt, x.extensions = zt, x.properties = yt, x.renderLists = ut, x.shadowMap = dt, x.state = Mt, x.info = jt;
    }
    ot();
    const X = new Jf(x, D);
    this.xr = X, this.getContext = function() {
      return D;
    }, this.getContextAttributes = function() {
      return D.getContextAttributes();
    }, this.forceContextLoss = function() {
      const M = zt.get("WEBGL_lose_context");
      M && M.loseContext();
    }, this.forceContextRestore = function() {
      const M = zt.get("WEBGL_lose_context");
      M && M.restoreContext();
    }, this.getPixelRatio = function() {
      return B;
    }, this.setPixelRatio = function(M) {
      M !== void 0 && (B = M, this.setSize(G, Y, !1));
    }, this.getSize = function(M) {
      return M.set(G, Y);
    }, this.setSize = function(M, N, V = !0) {
      if (X.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      G = M, Y = N, e.width = Math.floor(M * B), e.height = Math.floor(N * B), V === !0 && (e.style.width = M + "px", e.style.height = N + "px"), this.setViewport(0, 0, M, N);
    }, this.getDrawingBufferSize = function(M) {
      return M.set(G * B, Y * B).floor();
    }, this.setDrawingBufferSize = function(M, N, V) {
      G = M, Y = N, B = V, e.width = Math.floor(M * V), e.height = Math.floor(N * V), this.setViewport(0, 0, M, N);
    }, this.getCurrentViewport = function(M) {
      return M.copy(L);
    }, this.getViewport = function(M) {
      return M.copy(ft);
    }, this.setViewport = function(M, N, V, H) {
      M.isVector4 ? ft.set(M.x, M.y, M.z, M.w) : ft.set(M, N, V, H), Mt.viewport(L.copy(ft).multiplyScalar(B).round());
    }, this.getScissor = function(M) {
      return M.copy(At);
    }, this.setScissor = function(M, N, V, H) {
      M.isVector4 ? At.set(M.x, M.y, M.z, M.w) : At.set(M, N, V, H), Mt.scissor(O.copy(At).multiplyScalar(B).round());
    }, this.getScissorTest = function() {
      return Ht;
    }, this.setScissorTest = function(M) {
      Mt.setScissorTest(Ht = M);
    }, this.setOpaqueSort = function(M) {
      et = M;
    }, this.setTransparentSort = function(M) {
      Z = M;
    }, this.getClearColor = function(M) {
      return M.copy(Et.getClearColor());
    }, this.setClearColor = function() {
      Et.setClearColor.apply(Et, arguments);
    }, this.getClearAlpha = function() {
      return Et.getClearAlpha();
    }, this.setClearAlpha = function() {
      Et.setClearAlpha.apply(Et, arguments);
    }, this.clear = function(M = !0, N = !0, V = !0) {
      let H = 0;
      if (M) {
        let F = !1;
        if (P !== null) {
          const Q = P.texture.format;
          F = Q === 1033 || Q === 1031 || Q === 1029;
        }
        if (F) {
          const Q = P.texture.type, lt = Q === 1009 || Q === 1014 || Q === 1012 || Q === 1020 || Q === 1017 || Q === 1018, gt = Et.getClearColor(), vt = Et.getClearAlpha(), Ct = gt.r, Lt = gt.g, Tt = gt.b;
          lt ? (g[0] = Ct, g[1] = Lt, g[2] = Tt, g[3] = vt, D.clearBufferuiv(D.COLOR, 0, g)) : (_[0] = Ct, _[1] = Lt, _[2] = Tt, _[3] = vt, D.clearBufferiv(D.COLOR, 0, _));
        } else
          H |= D.COLOR_BUFFER_BIT;
      }
      N && (H |= D.DEPTH_BUFFER_BIT), V && (H |= D.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), D.clear(H);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", J, !1), e.removeEventListener("webglcontextrestored", ht, !1), e.removeEventListener("webglcontextcreationerror", ct, !1), Et.dispose(), ut.dispose(), kt.dispose(), yt.dispose(), v.dispose(), k.dispose(), $.dispose(), ie.dispose(), U.dispose(), xt.dispose(), X.dispose(), X.removeEventListener("sessionstart", Cr), X.removeEventListener("sessionend", Pr), xn.stop();
    };
    function J(M) {
      M.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), w = !0;
    }
    function ht() {
      console.log("THREE.WebGLRenderer: Context Restored."), w = !1;
      const M = jt.autoReset, N = dt.enabled, V = dt.autoUpdate, H = dt.needsUpdate, F = dt.type;
      ot(), jt.autoReset = M, dt.enabled = N, dt.autoUpdate = V, dt.needsUpdate = H, dt.type = F;
    }
    function ct(M) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", M.statusMessage);
    }
    function Dt(M) {
      const N = M.target;
      N.removeEventListener("dispose", Dt), re(N);
    }
    function re(M) {
      ye(M), yt.remove(M);
    }
    function ye(M) {
      const N = yt.get(M).programs;
      N !== void 0 && (N.forEach(function(V) {
        xt.releaseProgram(V);
      }), M.isShaderMaterial && xt.releaseShaderCache(M));
    }
    this.renderBufferDirect = function(M, N, V, H, F, Q) {
      N === null && (N = Kt);
      const lt = F.isMesh && F.matrixWorld.determinant() < 0, gt = Jo(M, N, V, H, F);
      Mt.setMaterial(H, lt);
      let vt = V.index, Ct = 1;
      if (H.wireframe === !0) {
        if (vt = j.getWireframeAttribute(V), vt === void 0) return;
        Ct = 2;
      }
      const Lt = V.drawRange, Tt = V.attributes.position;
      let Xt = Lt.start * Ct, Zt = (Lt.start + Lt.count) * Ct;
      Q !== null && (Xt = Math.max(Xt, Q.start * Ct), Zt = Math.min(Zt, (Q.start + Q.count) * Ct)), vt !== null ? (Xt = Math.max(Xt, 0), Zt = Math.min(Zt, vt.count)) : Tt != null && (Xt = Math.max(Xt, 0), Zt = Math.min(Zt, Tt.count));
      const oe = Zt - Xt;
      if (oe < 0 || oe === 1 / 0) return;
      ie.setup(F, H, gt, V, vt);
      let ae, qt = _t;
      if (vt !== null && (ae = K.get(vt), qt = Wt, qt.setIndex(ae)), F.isMesh)
        H.wireframe === !0 ? (Mt.setLineWidth(H.wireframeLinewidth * ne()), qt.setMode(D.LINES)) : qt.setMode(D.TRIANGLES);
      else if (F.isLine) {
        let wt = H.linewidth;
        wt === void 0 && (wt = 1), Mt.setLineWidth(wt * ne()), F.isLineSegments ? qt.setMode(D.LINES) : F.isLineLoop ? qt.setMode(D.LINE_LOOP) : qt.setMode(D.LINE_STRIP);
      } else F.isPoints ? qt.setMode(D.POINTS) : F.isSprite && qt.setMode(D.TRIANGLES);
      if (F.isBatchedMesh)
        if (F._multiDrawInstances !== null)
          qt.renderMultiDrawInstances(F._multiDrawStarts, F._multiDrawCounts, F._multiDrawCount, F._multiDrawInstances);
        else if (zt.get("WEBGL_multi_draw"))
          qt.renderMultiDraw(F._multiDrawStarts, F._multiDrawCounts, F._multiDrawCount);
        else {
          const wt = F._multiDrawStarts, ve = F._multiDrawCounts, Jt = F._multiDrawCount, ze = vt ? K.get(vt).bytesPerElement : 1, Un = yt.get(H).currentProgram.getUniforms();
          for (let Ie = 0; Ie < Jt; Ie++)
            Un.setValue(D, "_gl_DrawID", Ie), qt.render(wt[Ie] / ze, ve[Ie]);
        }
      else if (F.isInstancedMesh)
        qt.renderInstances(Xt, oe, F.count);
      else if (V.isInstancedBufferGeometry) {
        const wt = V._maxInstanceCount !== void 0 ? V._maxInstanceCount : 1 / 0, ve = Math.min(V.instanceCount, wt);
        qt.renderInstances(Xt, oe, ve);
      } else
        qt.render(Xt, oe);
    };
    function Qt(M, N, V) {
      M.transparent === !0 && M.side === 2 && M.forceSinglePass === !1 ? (M.side = 1, M.needsUpdate = !0, Di(M, N, V), M.side = 0, M.needsUpdate = !0, Di(M, N, V), M.side = 2) : Di(M, N, V);
    }
    this.compile = function(M, N, V = null) {
      V === null && (V = M), p = kt.get(V), p.init(N), y.push(p), V.traverseVisible(function(F) {
        F.isLight && F.layers.test(N.layers) && (p.pushLight(F), F.castShadow && p.pushShadow(F));
      }), M !== V && M.traverseVisible(function(F) {
        F.isLight && F.layers.test(N.layers) && (p.pushLight(F), F.castShadow && p.pushShadow(F));
      }), p.setupLights();
      const H = /* @__PURE__ */ new Set();
      return M.traverse(function(F) {
        if (!(F.isMesh || F.isPoints || F.isLine || F.isSprite))
          return;
        const Q = F.material;
        if (Q)
          if (Array.isArray(Q))
            for (let lt = 0; lt < Q.length; lt++) {
              const gt = Q[lt];
              Qt(gt, V, F), H.add(gt);
            }
          else
            Qt(Q, V, F), H.add(Q);
      }), y.pop(), p = null, H;
    }, this.compileAsync = function(M, N, V = null) {
      const H = this.compile(M, N, V);
      return new Promise((F) => {
        function Q() {
          if (H.forEach(function(lt) {
            yt.get(lt).currentProgram.isReady() && H.delete(lt);
          }), H.size === 0) {
            F(M);
            return;
          }
          setTimeout(Q, 10);
        }
        zt.get("KHR_parallel_shader_compile") !== null ? Q() : setTimeout(Q, 10);
      });
    };
    let ke = null;
    function je(M) {
      ke && ke(M);
    }
    function Cr() {
      xn.stop();
    }
    function Pr() {
      xn.start();
    }
    const xn = new Uo();
    xn.setAnimationLoop(je), typeof self < "u" && xn.setContext(self), this.setAnimationLoop = function(M) {
      ke = M, X.setAnimationLoop(M), M === null ? xn.stop() : xn.start();
    }, X.addEventListener("sessionstart", Cr), X.addEventListener("sessionend", Pr), this.render = function(M, N) {
      if (N !== void 0 && N.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (w === !0) return;
      if (M.matrixWorldAutoUpdate === !0 && M.updateMatrixWorld(), N.parent === null && N.matrixWorldAutoUpdate === !0 && N.updateMatrixWorld(), X.enabled === !0 && X.isPresenting === !0 && (X.cameraAutoUpdate === !0 && X.updateCamera(N), N = X.getCamera()), M.isScene === !0 && M.onBeforeRender(x, M, N, P), p = kt.get(M, y.length), p.init(N), y.push(p), St.multiplyMatrices(N.projectionMatrix, N.matrixWorldInverse), q.setFromProjectionMatrix(St), mt = this.localClippingEnabled, nt = tt.init(this.clippingPlanes, mt), m = ut.get(M, E.length), m.init(), E.push(m), X.enabled === !0 && X.isPresenting === !0) {
        const Q = x.xr.getDepthSensingMesh();
        Q !== null && gs(Q, N, -1 / 0, x.sortObjects);
      }
      gs(M, N, 0, x.sortObjects), m.finish(), x.sortObjects === !0 && m.sort(et, Z), It = X.enabled === !1 || X.isPresenting === !1 || X.hasDepthSensing() === !1, It && Et.addToRenderList(m, M), this.info.render.frame++, nt === !0 && tt.beginShadows();
      const V = p.state.shadowsArray;
      dt.render(V, M, N), nt === !0 && tt.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const H = m.opaque, F = m.transmissive;
      if (p.setupLights(), N.isArrayCamera) {
        const Q = N.cameras;
        if (F.length > 0)
          for (let lt = 0, gt = Q.length; lt < gt; lt++) {
            const vt = Q[lt];
            Ir(H, F, M, vt);
          }
        It && Et.render(M);
        for (let lt = 0, gt = Q.length; lt < gt; lt++) {
          const vt = Q[lt];
          Lr(m, M, vt, vt.viewport);
        }
      } else
        F.length > 0 && Ir(H, F, M, N), It && Et.render(M), Lr(m, M, N);
      P !== null && R === 0 && (A.updateMultisampleRenderTarget(P), A.updateRenderTargetMipmap(P)), M.isScene === !0 && M.onAfterRender(x, M, N), ie.resetDefaultState(), b = -1, S = null, y.pop(), y.length > 0 ? (p = y[y.length - 1], nt === !0 && tt.setGlobalState(x.clippingPlanes, p.state.camera)) : p = null, E.pop(), E.length > 0 ? m = E[E.length - 1] : m = null;
    };
    function gs(M, N, V, H) {
      if (M.visible === !1) return;
      if (M.layers.test(N.layers)) {
        if (M.isGroup)
          V = M.renderOrder;
        else if (M.isLOD)
          M.autoUpdate === !0 && M.update(N);
        else if (M.isLight)
          p.pushLight(M), M.castShadow && p.pushShadow(M);
        else if (M.isSprite) {
          if (!M.frustumCulled || q.intersectsSprite(M)) {
            H && Pt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(St);
            const lt = $.update(M), gt = M.material;
            gt.visible && m.push(M, lt, gt, V, Pt.z, null);
          }
        } else if ((M.isMesh || M.isLine || M.isPoints) && (!M.frustumCulled || q.intersectsObject(M))) {
          const lt = $.update(M), gt = M.material;
          if (H && (M.boundingSphere !== void 0 ? (M.boundingSphere === null && M.computeBoundingSphere(), Pt.copy(M.boundingSphere.center)) : (lt.boundingSphere === null && lt.computeBoundingSphere(), Pt.copy(lt.boundingSphere.center)), Pt.applyMatrix4(M.matrixWorld).applyMatrix4(St)), Array.isArray(gt)) {
            const vt = lt.groups;
            for (let Ct = 0, Lt = vt.length; Ct < Lt; Ct++) {
              const Tt = vt[Ct], Xt = gt[Tt.materialIndex];
              Xt && Xt.visible && m.push(M, lt, Xt, V, Pt.z, Tt);
            }
          } else gt.visible && m.push(M, lt, gt, V, Pt.z, null);
        }
      }
      const Q = M.children;
      for (let lt = 0, gt = Q.length; lt < gt; lt++)
        gs(Q[lt], N, V, H);
    }
    function Lr(M, N, V, H) {
      const F = M.opaque, Q = M.transmissive, lt = M.transparent;
      p.setupLightsView(V), nt === !0 && tt.setGlobalState(x.clippingPlanes, V), H && Mt.viewport(L.copy(H)), F.length > 0 && Ii(F, N, V), Q.length > 0 && Ii(Q, N, V), lt.length > 0 && Ii(lt, N, V), Mt.buffers.depth.setTest(!0), Mt.buffers.depth.setMask(!0), Mt.buffers.color.setMask(!0), Mt.setPolygonOffset(!1);
    }
    function Ir(M, N, V, H) {
      if ((V.isScene === !0 ? V.overrideMaterial : null) !== null)
        return;
      p.state.transmissionRenderTarget[H.id] === void 0 && (p.state.transmissionRenderTarget[H.id] = new In(1, 1, {
        generateMipmaps: !0,
        type: zt.has("EXT_color_buffer_half_float") || zt.has("EXT_color_buffer_float") ? 1016 : 1009,
        minFilter: 1008,
        samples: 4,
        stencilBuffer: r,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: Yt.workingColorSpace
      }));
      const Q = p.state.transmissionRenderTarget[H.id], lt = H.viewport || L;
      Q.setSize(lt.z * x.transmissionResolutionScale, lt.w * x.transmissionResolutionScale);
      const gt = x.getRenderTarget();
      x.setRenderTarget(Q), x.getClearColor(z), W = x.getClearAlpha(), W < 1 && x.setClearColor(16777215, 0.5), x.clear(), It && Et.render(V);
      const vt = x.toneMapping;
      x.toneMapping = 0;
      const Ct = H.viewport;
      if (H.viewport !== void 0 && (H.viewport = void 0), p.setupLightsView(H), nt === !0 && tt.setGlobalState(x.clippingPlanes, H), Ii(M, V, H), A.updateMultisampleRenderTarget(Q), A.updateRenderTargetMipmap(Q), zt.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Lt = !1;
        for (let Tt = 0, Xt = N.length; Tt < Xt; Tt++) {
          const Zt = N[Tt], oe = Zt.object, ae = Zt.geometry, qt = Zt.material, wt = Zt.group;
          if (qt.side === 2 && oe.layers.test(H.layers)) {
            const ve = qt.side;
            qt.side = 1, qt.needsUpdate = !0, Dr(oe, V, H, ae, qt, wt), qt.side = ve, qt.needsUpdate = !0, Lt = !0;
          }
        }
        Lt === !0 && (A.updateMultisampleRenderTarget(Q), A.updateRenderTargetMipmap(Q));
      }
      x.setRenderTarget(gt), x.setClearColor(z, W), Ct !== void 0 && (H.viewport = Ct), x.toneMapping = vt;
    }
    function Ii(M, N, V) {
      const H = N.isScene === !0 ? N.overrideMaterial : null;
      for (let F = 0, Q = M.length; F < Q; F++) {
        const lt = M[F], gt = lt.object, vt = lt.geometry, Ct = H === null ? lt.material : H, Lt = lt.group;
        gt.layers.test(V.layers) && Dr(gt, N, V, vt, Ct, Lt);
      }
    }
    function Dr(M, N, V, H, F, Q) {
      M.onBeforeRender(x, N, V, H, F, Q), M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse, M.matrixWorld), M.normalMatrix.getNormalMatrix(M.modelViewMatrix), F.onBeforeRender(x, N, V, H, M, Q), F.transparent === !0 && F.side === 2 && F.forceSinglePass === !1 ? (F.side = 1, F.needsUpdate = !0, x.renderBufferDirect(V, N, H, F, M, Q), F.side = 0, F.needsUpdate = !0, x.renderBufferDirect(V, N, H, F, M, Q), F.side = 2) : x.renderBufferDirect(V, N, H, F, M, Q), M.onAfterRender(x, N, V, H, F, Q);
    }
    function Di(M, N, V) {
      N.isScene !== !0 && (N = Kt);
      const H = yt.get(M), F = p.state.lights, Q = p.state.shadowsArray, lt = F.state.version, gt = xt.getParameters(M, F.state, Q, N, V), vt = xt.getProgramCacheKey(gt);
      let Ct = H.programs;
      H.environment = M.isMeshStandardMaterial ? N.environment : null, H.fog = N.fog, H.envMap = (M.isMeshStandardMaterial ? k : v).get(M.envMap || H.environment), H.envMapRotation = H.environment !== null && M.envMap === null ? N.environmentRotation : M.envMapRotation, Ct === void 0 && (M.addEventListener("dispose", Dt), Ct = /* @__PURE__ */ new Map(), H.programs = Ct);
      let Lt = Ct.get(vt);
      if (Lt !== void 0) {
        if (H.currentProgram === Lt && H.lightsStateVersion === lt)
          return Nr(M, gt), Lt;
      } else
        gt.uniforms = xt.getUniforms(M), M.onBeforeCompile(gt, x), Lt = xt.acquireProgram(gt, vt), Ct.set(vt, Lt), H.uniforms = gt.uniforms;
      const Tt = H.uniforms;
      return (!M.isShaderMaterial && !M.isRawShaderMaterial || M.clipping === !0) && (Tt.clippingPlanes = tt.uniform), Nr(M, gt), H.needsLights = Qo(M), H.lightsStateVersion = lt, H.needsLights && (Tt.ambientLightColor.value = F.state.ambient, Tt.lightProbe.value = F.state.probe, Tt.directionalLights.value = F.state.directional, Tt.directionalLightShadows.value = F.state.directionalShadow, Tt.spotLights.value = F.state.spot, Tt.spotLightShadows.value = F.state.spotShadow, Tt.rectAreaLights.value = F.state.rectArea, Tt.ltc_1.value = F.state.rectAreaLTC1, Tt.ltc_2.value = F.state.rectAreaLTC2, Tt.pointLights.value = F.state.point, Tt.pointLightShadows.value = F.state.pointShadow, Tt.hemisphereLights.value = F.state.hemi, Tt.directionalShadowMap.value = F.state.directionalShadowMap, Tt.directionalShadowMatrix.value = F.state.directionalShadowMatrix, Tt.spotShadowMap.value = F.state.spotShadowMap, Tt.spotLightMatrix.value = F.state.spotLightMatrix, Tt.spotLightMap.value = F.state.spotLightMap, Tt.pointShadowMap.value = F.state.pointShadowMap, Tt.pointShadowMatrix.value = F.state.pointShadowMatrix), H.currentProgram = Lt, H.uniformsList = null, Lt;
    }
    function Ur(M) {
      if (M.uniformsList === null) {
        const N = M.currentProgram.getUniforms();
        M.uniformsList = os.seqWithValue(N.seq, M.uniforms);
      }
      return M.uniformsList;
    }
    function Nr(M, N) {
      const V = yt.get(M);
      V.outputColorSpace = N.outputColorSpace, V.batching = N.batching, V.batchingColor = N.batchingColor, V.instancing = N.instancing, V.instancingColor = N.instancingColor, V.instancingMorph = N.instancingMorph, V.skinning = N.skinning, V.morphTargets = N.morphTargets, V.morphNormals = N.morphNormals, V.morphColors = N.morphColors, V.morphTargetsCount = N.morphTargetsCount, V.numClippingPlanes = N.numClippingPlanes, V.numIntersection = N.numClipIntersection, V.vertexAlphas = N.vertexAlphas, V.vertexTangents = N.vertexTangents, V.toneMapping = N.toneMapping;
    }
    function Jo(M, N, V, H, F) {
      N.isScene !== !0 && (N = Kt), A.resetTextureUnits();
      const Q = N.fog, lt = H.isMeshStandardMaterial ? N.environment : null, gt = P === null ? x.outputColorSpace : P.isXRRenderTarget === !0 ? P.texture.colorSpace : ii, vt = (H.isMeshStandardMaterial ? k : v).get(H.envMap || lt), Ct = H.vertexColors === !0 && !!V.attributes.color && V.attributes.color.itemSize === 4, Lt = !!V.attributes.tangent && (!!H.normalMap || H.anisotropy > 0), Tt = !!V.morphAttributes.position, Xt = !!V.morphAttributes.normal, Zt = !!V.morphAttributes.color;
      let oe = 0;
      H.toneMapped && (P === null || P.isXRRenderTarget === !0) && (oe = x.toneMapping);
      const ae = V.morphAttributes.position || V.morphAttributes.normal || V.morphAttributes.color, qt = ae !== void 0 ? ae.length : 0, wt = yt.get(H), ve = p.state.lights;
      if (nt === !0 && (mt === !0 || M !== S)) {
        const Te = M === S && H.id === b;
        tt.setState(H, M, Te);
      }
      let Jt = !1;
      H.version === wt.__version ? (wt.needsLights && wt.lightsStateVersion !== ve.state.version || wt.outputColorSpace !== gt || F.isBatchedMesh && wt.batching === !1 || !F.isBatchedMesh && wt.batching === !0 || F.isBatchedMesh && wt.batchingColor === !0 && F.colorTexture === null || F.isBatchedMesh && wt.batchingColor === !1 && F.colorTexture !== null || F.isInstancedMesh && wt.instancing === !1 || !F.isInstancedMesh && wt.instancing === !0 || F.isSkinnedMesh && wt.skinning === !1 || !F.isSkinnedMesh && wt.skinning === !0 || F.isInstancedMesh && wt.instancingColor === !0 && F.instanceColor === null || F.isInstancedMesh && wt.instancingColor === !1 && F.instanceColor !== null || F.isInstancedMesh && wt.instancingMorph === !0 && F.morphTexture === null || F.isInstancedMesh && wt.instancingMorph === !1 && F.morphTexture !== null || wt.envMap !== vt || H.fog === !0 && wt.fog !== Q || wt.numClippingPlanes !== void 0 && (wt.numClippingPlanes !== tt.numPlanes || wt.numIntersection !== tt.numIntersection) || wt.vertexAlphas !== Ct || wt.vertexTangents !== Lt || wt.morphTargets !== Tt || wt.morphNormals !== Xt || wt.morphColors !== Zt || wt.toneMapping !== oe || wt.morphTargetsCount !== qt) && (Jt = !0) : (Jt = !0, wt.__version = H.version);
      let ze = wt.currentProgram;
      Jt === !0 && (ze = Di(H, N, F));
      let Un = !1, Ie = !1, hi = !1;
      const se = ze.getUniforms(), Fe = wt.uniforms;
      if (Mt.useProgram(ze.program) && (Un = !0, Ie = !0, hi = !0), H.id !== b && (b = H.id, Ie = !0), Un || S !== M) {
        Mt.buffers.depth.getReversed() ? (it.copy(M.projectionMatrix), Ml(it), El(it), se.setValue(D, "projectionMatrix", it)) : se.setValue(D, "projectionMatrix", M.projectionMatrix), se.setValue(D, "viewMatrix", M.matrixWorldInverse);
        const Ce = se.map.cameraPosition;
        Ce !== void 0 && Ce.setValue(D, bt.setFromMatrixPosition(M.matrixWorld)), Bt.logarithmicDepthBuffer && se.setValue(
          D,
          "logDepthBufFC",
          2 / (Math.log(M.far + 1) / Math.LN2)
        ), (H.isMeshPhongMaterial || H.isMeshToonMaterial || H.isMeshLambertMaterial || H.isMeshBasicMaterial || H.isMeshStandardMaterial || H.isShaderMaterial) && se.setValue(D, "isOrthographic", M.isOrthographicCamera === !0), S !== M && (S = M, Ie = !0, hi = !0);
      }
      if (F.isSkinnedMesh) {
        se.setOptional(D, F, "bindMatrix"), se.setOptional(D, F, "bindMatrixInverse");
        const Te = F.skeleton;
        Te && (Te.boneTexture === null && Te.computeBoneTexture(), se.setValue(D, "boneTexture", Te.boneTexture, A));
      }
      F.isBatchedMesh && (se.setOptional(D, F, "batchingTexture"), se.setValue(D, "batchingTexture", F._matricesTexture, A), se.setOptional(D, F, "batchingIdTexture"), se.setValue(D, "batchingIdTexture", F._indirectTexture, A), se.setOptional(D, F, "batchingColorTexture"), F._colorsTexture !== null && se.setValue(D, "batchingColorTexture", F._colorsTexture, A));
      const Oe = V.morphAttributes;
      if ((Oe.position !== void 0 || Oe.normal !== void 0 || Oe.color !== void 0) && Rt.update(F, V, ze), (Ie || wt.receiveShadow !== F.receiveShadow) && (wt.receiveShadow = F.receiveShadow, se.setValue(D, "receiveShadow", F.receiveShadow)), H.isMeshGouraudMaterial && H.envMap !== null && (Fe.envMap.value = vt, Fe.flipEnvMap.value = vt.isCubeTexture && vt.isRenderTargetTexture === !1 ? -1 : 1), H.isMeshStandardMaterial && H.envMap === null && N.environment !== null && (Fe.envMapIntensity.value = N.environmentIntensity), Ie && (se.setValue(D, "toneMappingExposure", x.toneMappingExposure), wt.needsLights && jo(Fe, hi), Q && H.fog === !0 && st.refreshFogUniforms(Fe, Q), st.refreshMaterialUniforms(Fe, H, B, Y, p.state.transmissionRenderTarget[M.id]), os.upload(D, Ur(wt), Fe, A)), H.isShaderMaterial && H.uniformsNeedUpdate === !0 && (os.upload(D, Ur(wt), Fe, A), H.uniformsNeedUpdate = !1), H.isSpriteMaterial && se.setValue(D, "center", F.center), se.setValue(D, "modelViewMatrix", F.modelViewMatrix), se.setValue(D, "normalMatrix", F.normalMatrix), se.setValue(D, "modelMatrix", F.matrixWorld), H.isShaderMaterial || H.isRawShaderMaterial) {
        const Te = H.uniformsGroups;
        for (let Ce = 0, _s = Te.length; Ce < _s; Ce++) {
          const yn = Te[Ce];
          U.update(yn, ze), U.bind(yn, ze);
        }
      }
      return ze;
    }
    function jo(M, N) {
      M.ambientLightColor.needsUpdate = N, M.lightProbe.needsUpdate = N, M.directionalLights.needsUpdate = N, M.directionalLightShadows.needsUpdate = N, M.pointLights.needsUpdate = N, M.pointLightShadows.needsUpdate = N, M.spotLights.needsUpdate = N, M.spotLightShadows.needsUpdate = N, M.rectAreaLights.needsUpdate = N, M.hemisphereLights.needsUpdate = N;
    }
    function Qo(M) {
      return M.isMeshLambertMaterial || M.isMeshToonMaterial || M.isMeshPhongMaterial || M.isMeshStandardMaterial || M.isShadowMaterial || M.isShaderMaterial && M.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return T;
    }, this.getActiveMipmapLevel = function() {
      return R;
    }, this.getRenderTarget = function() {
      return P;
    }, this.setRenderTargetTextures = function(M, N, V) {
      yt.get(M.texture).__webglTexture = N, yt.get(M.depthTexture).__webglTexture = V;
      const H = yt.get(M);
      H.__hasExternalTextures = !0, H.__autoAllocateDepthBuffer = V === void 0, H.__autoAllocateDepthBuffer || zt.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), H.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(M, N) {
      const V = yt.get(M);
      V.__webglFramebuffer = N, V.__useDefaultFramebuffer = N === void 0;
    };
    const tl = D.createFramebuffer();
    this.setRenderTarget = function(M, N = 0, V = 0) {
      P = M, T = N, R = V;
      let H = !0, F = null, Q = !1, lt = !1;
      if (M) {
        const vt = yt.get(M);
        if (vt.__useDefaultFramebuffer !== void 0)
          Mt.bindFramebuffer(D.FRAMEBUFFER, null), H = !1;
        else if (vt.__webglFramebuffer === void 0)
          A.setupRenderTarget(M);
        else if (vt.__hasExternalTextures)
          A.rebindTextures(M, yt.get(M.texture).__webglTexture, yt.get(M.depthTexture).__webglTexture);
        else if (M.depthBuffer) {
          const Tt = M.depthTexture;
          if (vt.__boundDepthTexture !== Tt) {
            if (Tt !== null && yt.has(Tt) && (M.width !== Tt.image.width || M.height !== Tt.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            A.setupDepthRenderbuffer(M);
          }
        }
        const Ct = M.texture;
        (Ct.isData3DTexture || Ct.isDataArrayTexture || Ct.isCompressedArrayTexture) && (lt = !0);
        const Lt = yt.get(M).__webglFramebuffer;
        M.isWebGLCubeRenderTarget ? (Array.isArray(Lt[N]) ? F = Lt[N][V] : F = Lt[N], Q = !0) : M.samples > 0 && A.useMultisampledRTT(M) === !1 ? F = yt.get(M).__webglMultisampledFramebuffer : Array.isArray(Lt) ? F = Lt[V] : F = Lt, L.copy(M.viewport), O.copy(M.scissor), I = M.scissorTest;
      } else
        L.copy(ft).multiplyScalar(B).floor(), O.copy(At).multiplyScalar(B).floor(), I = Ht;
      if (V !== 0 && (F = tl), Mt.bindFramebuffer(D.FRAMEBUFFER, F) && H && Mt.drawBuffers(M, F), Mt.viewport(L), Mt.scissor(O), Mt.setScissorTest(I), Q) {
        const vt = yt.get(M.texture);
        D.framebufferTexture2D(D.FRAMEBUFFER, D.COLOR_ATTACHMENT0, D.TEXTURE_CUBE_MAP_POSITIVE_X + N, vt.__webglTexture, V);
      } else if (lt) {
        const vt = yt.get(M.texture), Ct = N;
        D.framebufferTextureLayer(D.FRAMEBUFFER, D.COLOR_ATTACHMENT0, vt.__webglTexture, V, Ct);
      } else if (M !== null && V !== 0) {
        const vt = yt.get(M.texture);
        D.framebufferTexture2D(D.FRAMEBUFFER, D.COLOR_ATTACHMENT0, D.TEXTURE_2D, vt.__webglTexture, V);
      }
      b = -1;
    }, this.readRenderTargetPixels = function(M, N, V, H, F, Q, lt) {
      if (!(M && M.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let gt = yt.get(M).__webglFramebuffer;
      if (M.isWebGLCubeRenderTarget && lt !== void 0 && (gt = gt[lt]), gt) {
        Mt.bindFramebuffer(D.FRAMEBUFFER, gt);
        try {
          const vt = M.texture, Ct = vt.format, Lt = vt.type;
          if (!Bt.textureFormatReadable(Ct)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!Bt.textureTypeReadable(Lt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          N >= 0 && N <= M.width - H && V >= 0 && V <= M.height - F && D.readPixels(N, V, H, F, Nt.convert(Ct), Nt.convert(Lt), Q);
        } finally {
          const vt = P !== null ? yt.get(P).__webglFramebuffer : null;
          Mt.bindFramebuffer(D.FRAMEBUFFER, vt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(M, N, V, H, F, Q, lt) {
      if (!(M && M.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let gt = yt.get(M).__webglFramebuffer;
      if (M.isWebGLCubeRenderTarget && lt !== void 0 && (gt = gt[lt]), gt) {
        const vt = M.texture, Ct = vt.format, Lt = vt.type;
        if (!Bt.textureFormatReadable(Ct))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!Bt.textureTypeReadable(Lt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (N >= 0 && N <= M.width - H && V >= 0 && V <= M.height - F) {
          Mt.bindFramebuffer(D.FRAMEBUFFER, gt);
          const Tt = D.createBuffer();
          D.bindBuffer(D.PIXEL_PACK_BUFFER, Tt), D.bufferData(D.PIXEL_PACK_BUFFER, Q.byteLength, D.STREAM_READ), D.readPixels(N, V, H, F, Nt.convert(Ct), Nt.convert(Lt), 0);
          const Xt = P !== null ? yt.get(P).__webglFramebuffer : null;
          Mt.bindFramebuffer(D.FRAMEBUFFER, Xt);
          const Zt = D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return D.flush(), await Sl(D, Zt, 4), D.bindBuffer(D.PIXEL_PACK_BUFFER, Tt), D.getBufferSubData(D.PIXEL_PACK_BUFFER, 0, Q), D.deleteBuffer(Tt), D.deleteSync(Zt), Q;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(M, N = null, V = 0) {
      M.isTexture !== !0 && (ti("WebGLRenderer: copyFramebufferToTexture function signature has changed."), N = arguments[0] || null, M = arguments[1]);
      const H = Math.pow(2, -V), F = Math.floor(M.image.width * H), Q = Math.floor(M.image.height * H), lt = N !== null ? N.x : 0, gt = N !== null ? N.y : 0;
      A.setTexture2D(M, 0), D.copyTexSubImage2D(D.TEXTURE_2D, V, 0, 0, lt, gt, F, Q), Mt.unbindTexture();
    };
    const el = D.createFramebuffer(), nl = D.createFramebuffer();
    this.copyTextureToTexture = function(M, N, V = null, H = null, F = 0, Q = null) {
      M.isTexture !== !0 && (ti("WebGLRenderer: copyTextureToTexture function signature has changed."), H = arguments[0] || null, M = arguments[1], N = arguments[2], Q = arguments[3] || 0, V = null), Q === null && (F !== 0 ? (ti("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), Q = F, F = 0) : Q = 0);
      let lt, gt, vt, Ct, Lt, Tt, Xt, Zt, oe;
      const ae = M.isCompressedTexture ? M.mipmaps[Q] : M.image;
      if (V !== null)
        lt = V.max.x - V.min.x, gt = V.max.y - V.min.y, vt = V.isBox3 ? V.max.z - V.min.z : 1, Ct = V.min.x, Lt = V.min.y, Tt = V.isBox3 ? V.min.z : 0;
      else {
        const Oe = Math.pow(2, -F);
        lt = Math.floor(ae.width * Oe), gt = Math.floor(ae.height * Oe), M.isDataArrayTexture ? vt = ae.depth : M.isData3DTexture ? vt = Math.floor(ae.depth * Oe) : vt = 1, Ct = 0, Lt = 0, Tt = 0;
      }
      H !== null ? (Xt = H.x, Zt = H.y, oe = H.z) : (Xt = 0, Zt = 0, oe = 0);
      const qt = Nt.convert(N.format), wt = Nt.convert(N.type);
      let ve;
      N.isData3DTexture ? (A.setTexture3D(N, 0), ve = D.TEXTURE_3D) : N.isDataArrayTexture || N.isCompressedArrayTexture ? (A.setTexture2DArray(N, 0), ve = D.TEXTURE_2D_ARRAY) : (A.setTexture2D(N, 0), ve = D.TEXTURE_2D), D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL, N.flipY), D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL, N.premultiplyAlpha), D.pixelStorei(D.UNPACK_ALIGNMENT, N.unpackAlignment);
      const Jt = D.getParameter(D.UNPACK_ROW_LENGTH), ze = D.getParameter(D.UNPACK_IMAGE_HEIGHT), Un = D.getParameter(D.UNPACK_SKIP_PIXELS), Ie = D.getParameter(D.UNPACK_SKIP_ROWS), hi = D.getParameter(D.UNPACK_SKIP_IMAGES);
      D.pixelStorei(D.UNPACK_ROW_LENGTH, ae.width), D.pixelStorei(D.UNPACK_IMAGE_HEIGHT, ae.height), D.pixelStorei(D.UNPACK_SKIP_PIXELS, Ct), D.pixelStorei(D.UNPACK_SKIP_ROWS, Lt), D.pixelStorei(D.UNPACK_SKIP_IMAGES, Tt);
      const se = M.isDataArrayTexture || M.isData3DTexture, Fe = N.isDataArrayTexture || N.isData3DTexture;
      if (M.isDepthTexture) {
        const Oe = yt.get(M), Te = yt.get(N), Ce = yt.get(Oe.__renderTarget), _s = yt.get(Te.__renderTarget);
        Mt.bindFramebuffer(D.READ_FRAMEBUFFER, Ce.__webglFramebuffer), Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER, _s.__webglFramebuffer);
        for (let yn = 0; yn < vt; yn++)
          se && (D.framebufferTextureLayer(D.READ_FRAMEBUFFER, D.COLOR_ATTACHMENT0, yt.get(M).__webglTexture, F, Tt + yn), D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER, D.COLOR_ATTACHMENT0, yt.get(N).__webglTexture, Q, oe + yn)), D.blitFramebuffer(Ct, Lt, lt, gt, Xt, Zt, lt, gt, D.DEPTH_BUFFER_BIT, D.NEAREST);
        Mt.bindFramebuffer(D.READ_FRAMEBUFFER, null), Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER, null);
      } else if (F !== 0 || M.isRenderTargetTexture || yt.has(M)) {
        const Oe = yt.get(M), Te = yt.get(N);
        Mt.bindFramebuffer(D.READ_FRAMEBUFFER, el), Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER, nl);
        for (let Ce = 0; Ce < vt; Ce++)
          se ? D.framebufferTextureLayer(D.READ_FRAMEBUFFER, D.COLOR_ATTACHMENT0, Oe.__webglTexture, F, Tt + Ce) : D.framebufferTexture2D(D.READ_FRAMEBUFFER, D.COLOR_ATTACHMENT0, D.TEXTURE_2D, Oe.__webglTexture, F), Fe ? D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER, D.COLOR_ATTACHMENT0, Te.__webglTexture, Q, oe + Ce) : D.framebufferTexture2D(D.DRAW_FRAMEBUFFER, D.COLOR_ATTACHMENT0, D.TEXTURE_2D, Te.__webglTexture, Q), F !== 0 ? D.blitFramebuffer(Ct, Lt, lt, gt, Xt, Zt, lt, gt, D.COLOR_BUFFER_BIT, D.NEAREST) : Fe ? D.copyTexSubImage3D(ve, Q, Xt, Zt, oe + Ce, Ct, Lt, lt, gt) : D.copyTexSubImage2D(ve, Q, Xt, Zt, Ct, Lt, lt, gt);
        Mt.bindFramebuffer(D.READ_FRAMEBUFFER, null), Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER, null);
      } else
        Fe ? M.isDataTexture || M.isData3DTexture ? D.texSubImage3D(ve, Q, Xt, Zt, oe, lt, gt, vt, qt, wt, ae.data) : N.isCompressedArrayTexture ? D.compressedTexSubImage3D(ve, Q, Xt, Zt, oe, lt, gt, vt, qt, ae.data) : D.texSubImage3D(ve, Q, Xt, Zt, oe, lt, gt, vt, qt, wt, ae) : M.isDataTexture ? D.texSubImage2D(D.TEXTURE_2D, Q, Xt, Zt, lt, gt, qt, wt, ae.data) : M.isCompressedTexture ? D.compressedTexSubImage2D(D.TEXTURE_2D, Q, Xt, Zt, ae.width, ae.height, qt, ae.data) : D.texSubImage2D(D.TEXTURE_2D, Q, Xt, Zt, lt, gt, qt, wt, ae);
      D.pixelStorei(D.UNPACK_ROW_LENGTH, Jt), D.pixelStorei(D.UNPACK_IMAGE_HEIGHT, ze), D.pixelStorei(D.UNPACK_SKIP_PIXELS, Un), D.pixelStorei(D.UNPACK_SKIP_ROWS, Ie), D.pixelStorei(D.UNPACK_SKIP_IMAGES, hi), Q === 0 && N.generateMipmaps && D.generateMipmap(ve), Mt.unbindTexture();
    }, this.copyTextureToTexture3D = function(M, N, V = null, H = null, F = 0) {
      return M.isTexture !== !0 && (ti("WebGLRenderer: copyTextureToTexture3D function signature has changed."), V = arguments[0] || null, H = arguments[1] || null, M = arguments[2], N = arguments[3], F = arguments[4] || 0), ti('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(M, N, V, H, F);
    }, this.initRenderTarget = function(M) {
      yt.get(M).__webglFramebuffer === void 0 && A.setupRenderTarget(M);
    }, this.initTexture = function(M) {
      M.isCubeTexture ? A.setTextureCube(M, 0) : M.isData3DTexture ? A.setTexture3D(M, 0) : M.isDataArrayTexture || M.isCompressedArrayTexture ? A.setTexture2DArray(M, 0) : A.setTexture2D(M, 0), Mt.unbindTexture();
    }, this.resetState = function() {
      T = 0, R = 0, P = null, Mt.reset(), ie.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return 2e3;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    const e = this.getContext();
    e.drawingBufferColorspace = Yt._getDrawingBufferColorSpace(t), e.unpackColorSpace = Yt._getUnpackColorSpace();
  }
}
const ko = '(function(){"use strict";const we=new TextDecoder("utf-8",{fatal:!0});function ee(e,s,t){const o=e.subarray(s,t);try{return we.decode(o)}catch{let i="";for(let r=0;r<o.length;r++)i+=String.fromCharCode(o[r]);return i}}class U{bytes;view;offset;constructor(s,t=0){this.bytes=s,this.view=new DataView(s.buffer,s.byteOffset,s.byteLength),this.offset=t}get length(){return this.bytes.length}get remaining(){return this.bytes.length-this.offset}get eof(){return this.offset>=this.bytes.length}seek(s){return this.offset=s,this}skip(s){return this.offset+=s,this}u8(){return this.view.getUint8(this.offset++)}i8(){return this.view.getInt8(this.offset++)}u16(){const s=this.view.getUint16(this.offset,!0);return this.offset+=2,s}i16(){const s=this.view.getInt16(this.offset,!0);return this.offset+=2,s}u32(){const s=this.view.getUint32(this.offset,!0);return this.offset+=4,s}i32(){const s=this.view.getInt32(this.offset,!0);return this.offset+=4,s}f32(){const s=this.view.getFloat32(this.offset,!0);return this.offset+=4,s}vec3(){return[this.f32(),this.f32(),this.f32()]}str(){const s=this.offset;for(;this.offset<this.bytes.length&&this.bytes[this.offset]!==0;)this.offset++;const t=this.offset;return this.offset<this.bytes.length&&this.offset++,ee(this.bytes,s,t)}strFixed(s){const t=this.offset;let o=t;for(let i=0;i<s&&this.bytes[t+i]!==0;i++)o=t+i+1;return this.offset=t+s,ee(this.bytes,t,o)}slice(s){const t=this.bytes.subarray(this.offset,this.offset+s);return this.offset+=s,t}}const N={NetMsgStart:0,NetMsg:1,DemoStart:2,ConsoleCommand:3,ClientData:4,NextSection:5,Event:6,WeaponAnim:7,Sound:8,DemoBuffer:9},X=464;function ve(e){const s=new U(e),t=s.strFixed(8);if(t!=="HLDEMO")throw new Error("Not a GoldSrc demo");const o={magic:t,demoProtocol:s.i32(),netProtocol:s.i32(),mapName:s.strFixed(260),gameDir:s.strFixed(260),mapCrc:s.i32(),directoryOffset:s.i32()};if(o.demoProtocol!==5)throw new Error(`Unsupported demo protocol ${o.demoProtocol} (only 5 is supported)`);return o}function Ae(e,s){const t=new U(e,s.directoryOffset),o=t.i32();if(o<0||o>1024)throw new Error(`Demo directory is corrupt (claims ${o} entries)`);const i=[];for(let r=0;r<o;r++)i.push({type:t.i32(),description:t.strFixed(64),flags:t.i32(),cdTrack:t.i32(),trackTime:t.f32(),frameCount:t.i32(),offset:t.i32(),length:t.i32()});return i}function ke(e,s){e.seek(s);const t=e.u8(),o=e.f32(),i=e.i32();return{type:t,time:o,frame:i,bodyOffset:e.offset}}function be(e,s){const t=s.bodyOffset;switch(s.type){case N.NetMsgStart:case N.NetMsg:{const o=e.seek(t+X).i32();return t+X+4+o}case N.DemoStart:return t;case N.ConsoleCommand:return t+64;case N.ClientData:return t+32;case N.NextSection:return-1;case N.Event:return t+84;case N.WeaponAnim:return t+8;case N.Sound:{const o=e.seek(t+4).i32();return t+8+o+16}case N.DemoBuffer:{const o=e.seek(t).i32();return t+4+o}default:throw new Error(`Unknown demo frame type ${s.type} at offset ${s.bodyOffset-9}`)}}function Re(e,s){const t=s.bodyOffset+X,o=e.seek(t).i32();return e.slice(o)}const k={FLOAT:4,INTEGER:8,ANGLE:16,STRING:128,SIGNED:1<<31},Oe=[{name:"flags",bits:32,divisor:1,flags:k.INTEGER},{name:"name",bits:8,divisor:1,flags:k.STRING},{name:"offset",bits:16,divisor:1,flags:k.INTEGER},{name:"size",bits:8,divisor:1,flags:k.INTEGER},{name:"bits",bits:8,divisor:1,flags:k.INTEGER},{name:"divisor",bits:32,divisor:4e3,flags:k.FLOAT},{name:"preMultiplier",bits:32,divisor:4e3,flags:k.FLOAT}];function _e(){return{delta_description_t:Oe.slice()}}function O(e,s){const t={},o=e.read(3),i=[];for(let r=0;r<o;r++)i.push(e.read(8));for(let r=0;r<o;r++)for(let u=0;u<8;u++){const h=r*8+u;if(h>=s.length)return t;if((i[r]&1<<u)===0)continue;const S=s[h];t[S.name]=Ce(e,S)}return t}function Ce(e,s){const{flags:t,bits:o,divisor:i}=s;if(t&k.STRING)return e.readString();if(t&k.ANGLE)return e.read(o)*(360/(1<<o));if(t&k.SIGNED){const r=e.read(1),u=e.read(o-1);return(r?-u:u)/i}return e.read(o)/i}function De(e,s,t,o){const i=[];for(let r=0;r<o;r++){const u=O(e,s.delta_description_t);i.push({name:String(u.name??""),bits:Number(u.bits??0),divisor:Number(u.divisor)||1,flags:Number(u.flags??0)})}return s[t]=i,i}class b{bytes;index;constructor(s,t=0){this.bytes=s,this.index=t*8}get bitsLeft(){return this.bytes.length*8-this.index}read(s){if(s===0)return 0;if(s>this.bitsLeft)throw new RangeError(`BitReader overrun: wanted ${s} bits, ${this.bitsLeft} left`);let t=0,o=0,i=this.index;for(;o<s;){const r=i&7,u=Math.min(s-o,8-r),h=this.bytes[i>>3]>>r&(1<<u)-1;t|=h<<o,i+=u,o+=u}return this.index=i,t>>>0}readSigned(s){const t=this.read(s);return s!==32&&t&1<<s-1?t|-1^(1<<s)-1:t|0}peek(s){const t=this.index,o=this.read(s);return this.index=t,o}skip(s){this.index+=s}readString(){let s="";for(;!(this.bitsLeft<8);){const t=this.read(8);if(t===0)break;s+=String.fromCharCode(t)}return s}readCoord(){const s=this.read(1),t=this.read(1);if(!s&&!t)return 0;const o=this.read(1),i=s?this.read(12):0,r=t?this.read(3):0,u=i+r/32;return o?-u:u}byteAlignedEnd(){return Math.ceil(this.index/8)}}const f={BAD:0,NOP:1,DISCONNECT:2,EVENT:3,VERSION:4,SETVIEW:5,SOUND:6,TIME:7,PRINT:8,STUFFTEXT:9,SETANGLE:10,SERVERINFO:11,LIGHTSTYLE:12,UPDATEUSERINFO:13,DELTADESCRIPTION:14,CLIENTDATA:15,STOPSOUND:16,PINGS:17,PARTICLE:18,DAMAGE:19,SPAWNSTATIC:20,EVENT_RELIABLE:21,SPAWNBASELINE:22,TEMPENTITY:23,SETPAUSE:24,SIGNONNUM:25,CENTERPRINT:26,KILLEDMONSTER:27,FOUNDSECRET:28,SPAWNSTATICSOUND:29,INTERMISSION:30,FINALE:31,CDTRACK:32,RESTORE:33,CUTSCENE:34,WEAPONANIM:35,DECALNAME:36,ROOMTYPE:37,ADDANGLE:38,NEWUSERMSG:39,PACKETENTITIES:40,DELTAPACKETENTITIES:41,CHOKE:42,RESOURCELIST:43,NEWMOVEVARS:44,RESOURCEREQUEST:45,CUSTOMIZATION:46,CROSSHAIRANGLE:47,SOUNDFADE:48,FILETXFERFAILED:49,HLTV:50,DIRECTOR:51,VOICEINIT:52,VOICEDATA:53,SENDEXTRAINFO:54,TIMESCALE:55,RESOURCELOCATION:56,SENDCVARVALUE:57,SENDCVARVALUE2:58},Me=0,Pe=2,Le=5,xe=1,Ue=2,Fe=4,Ge=8,Ve=16,Be=32;function He(e,s,t){const o=new U(e);for(;o.remaining>0;){const i=o.offset,r=o.u8();r>f.SENDCVARVALUE2?We(o,r,s,t):ze(o,r,s,t),t.onMessage?.(r,i,o.offset)}}function We(e,s,t,o){const i=t.userMessages.get(s),r=i&&i.size>-1?i.size:e.u8(),u=e.slice(r);i&&o.onUserMessage?.(i,u)}function ze(e,s,t,o){switch(s){case f.BAD:throw new Error("svc_bad encountered — network stream is desynchronised");case f.NOP:return;case f.DISCONNECT:e.str();return;case f.EVENT:Ke(e,t,o);return;case f.VERSION:e.u32();return;case f.SETVIEW:e.i16();return;case f.SOUND:Xe(e,o);return;case f.TIME:{const i=e.f32();o.onTime?.(i);return}case f.PRINT:{const i=e.str();o.onPrint?.(i);return}case f.STUFFTEXT:e.str();return;case f.SETANGLE:e.skip(6);return;case f.SERVERINFO:Ye(e,t,o);return;case f.LIGHTSTYLE:e.u8(),e.str();return;case f.UPDATEUSERINFO:{const i=e.u8();e.u32();const r=e.str();e.skip(16),o.onUserInfo?.(i+1,r);return}case f.DELTADESCRIPTION:{const i=e.str(),r=e.u16(),u=new b(e.bytes,e.offset);De(u,t.deltas,i,r),e.seek(u.byteAlignedEnd());return}case f.CLIENTDATA:t.hltv||qe(e,t);return;case f.STOPSOUND:e.skip(2);return;case f.PINGS:Ze(e);return;case f.PARTICLE:e.skip(11);return;case f.DAMAGE:return;case f.SPAWNSTATIC:Qe(e);return;case f.EVENT_RELIABLE:$e(e,t);return;case f.SPAWNBASELINE:Je(e,t,o);return;case f.TEMPENTITY:ot(e,o);return;case f.SETPAUSE:e.skip(1);return;case f.SIGNONNUM:e.skip(1);return;case f.CENTERPRINT:e.str();return;case f.KILLEDMONSTER:case f.FOUNDSECRET:case f.INTERMISSION:return;case f.SPAWNSTATICSOUND:e.skip(14);return;case f.FINALE:case f.CUTSCENE:e.str();return;case f.CDTRACK:e.skip(2);return;case f.RESTORE:{e.str();const i=e.u8();for(let r=0;r<i;r++)e.str();return}case f.WEAPONANIM:e.skip(2);return;case f.DECALNAME:e.u8(),e.str();return;case f.ROOMTYPE:e.skip(2);return;case f.ADDANGLE:e.skip(2);return;case f.NEWUSERMSG:{const i={index:e.u8(),size:e.i8(),name:e.strFixed(16)};t.userMessages.set(i.index,i);return}case f.PACKETENTITIES:{const i=se(e,t,!1);o.onPacketEntities?.(i,!1);return}case f.DELTAPACKETENTITIES:{const i=se(e,t,!0);o.onPacketEntities?.(i,!0);return}case f.CHOKE:return;case f.RESOURCELIST:je(e,o);return;case f.NEWMOVEVARS:e.skip(97),e.str();return;case f.RESOURCEREQUEST:e.skip(8);return;case f.CUSTOMIZATION:{e.skip(2),e.str(),e.skip(6),e.u8()&4&&e.skip(16);return}case f.CROSSHAIRANGLE:e.skip(2);return;case f.SOUNDFADE:e.skip(4);return;case f.FILETXFERFAILED:e.str();return;case f.HLTV:t.hltv=!0,o.onHltv?.(),e.skip(1);return;case f.DIRECTOR:{const i=e.u8(),r=e.slice(i);o.onDirector?.(r);return}case f.VOICEINIT:e.str(),e.skip(1);return;case f.VOICEDATA:{e.u8();const i=e.u16();e.skip(i);return}case f.SENDEXTRAINFO:e.str(),e.skip(1);return;case f.TIMESCALE:e.skip(4);return;case f.RESOURCELOCATION:e.str();return;case f.SENDCVARVALUE:e.str();return;case f.SENDCVARVALUE2:e.skip(4),e.str();return;default:throw new Error(`Unhandled svc message ${s}`)}}function Ye(e,s,t){e.i32(),e.i32(),e.i32(),e.skip(16);const o=e.u8(),i=e.u8();e.u8(),e.str();const r=e.str(),u=e.str();e.str(),e.skip(1),s.maxPlayers=o,t.onServerInfo?.({maxPlayers:o,mapFileName:u,hostName:r,playerIndex:i})}function Xe(e,s){const t=new b(e.bytes,e.offset),o=t.read(9),i=o&xe?t.read(8)/255:1;o&Ue&&t.skip(8),t.skip(3);const r=t.read(11),u=t.read(o&Fe?16:8),h=[t.read(1),t.read(1),t.read(1)],S=h.map(_=>_?t.readCoord():0),w=h.some(Boolean)?[S[0],S[1],S[2]]:null,y=o&Ge?t.read(8):100;e.seek(t.byteAlignedEnd()),o&Be||s.onSound?.({index:u,sentence:(o&Ve)!==0,entity:r,origin:w,volume:i,pitch:y})}function Ke(e,s,t){const o=new b(e.bytes,e.offset),i=o.read(5);for(let r=0;r<i;r++){const u=o.read(10);let h=null,S=-1;o.read(1)&&(S=o.read(11),o.read(1)&&(h=O(o,s.deltas.event_t)));const w=o.read(1)?o.read(16)/100:0,y=F=>typeof h?.[F]=="number"?h[F]:0,_=h!==null&&("origin[0]"in h||"origin[1]"in h||"origin[2]"in h);t.onEvent?.({index:u,entity:y("entindex"),packetIndex:S,origin:_?[y("origin[0]"),y("origin[1]"),y("origin[2]")]:null,delay:w,fparam1:y("fparam1"),fparam2:y("fparam2"),iparam1:y("iparam1"),bparam2:y("bparam2")})}e.seek(o.byteAlignedEnd())}function $e(e,s){const t=new b(e.bytes,e.offset);t.skip(10),O(t,s.deltas.event_t),t.read(1)&&t.skip(16),e.seek(t.byteAlignedEnd())}function qe(e,s){const t=new b(e.bytes,e.offset);for(t.read(1)&&t.skip(8),O(t,s.deltas.clientdata_t);t.read(1);)t.skip(6),O(t,s.deltas.weapon_data_t);e.seek(t.byteAlignedEnd())}function Ze(e){const s=new b(e.bytes,e.offset);for(;s.read(1);)s.skip(24);e.seek(s.byteAlignedEnd())}function Qe(e){e.skip(7),e.skip(9),e.i8()&&e.skip(5)}function je(e,s){const t=new b(e.bytes,e.offset),o=t.read(12);for(let i=0;i<o;i++){const r=t.read(4),u=t.readString(),h=t.read(12);t.skip(24),t.read(3)&4&&t.skip(128),t.read(1)&&t.skip(256),s.onResource?.(r,h,u)}if(t.read(1))for(;t.read(1);)t.skip(t.read(1)?5:10);e.seek(t.byteAlignedEnd())}function te(e,s,t){return s>0&&s<=e.maxPlayers?"entity_state_player_t":t?"custom_entity_state_t":"entity_state_t"}function Je(e,s,t){const o=new b(e.bytes,e.offset),i=[];for(;;){const h=o.read(11);if(h===2047)break;const w=o.read(2)&1?te(s,h,!1):"custom_entity_state_t";i.push({entityIndex:h,removed:!1,values:O(o,s.deltas[w])})}if(o.read(5)!==31)throw new Error("Corrupt svc_spawnbaseline footer");const u=o.read(6);for(let h=0;h<u;h++)O(o,s.deltas.entity_state_t);e.seek(o.byteAlignedEnd()),t.onBaseline?.(i)}function se(e,s,t){const o=new b(e.bytes,e.offset);o.skip(16),t&&o.skip(8);const i=[];let r=0;for(;;){if(o.bitsLeft<16||o.peek(16)===0){o.skip(16);break}let u=!1;if(t?(u=o.read(1)!==0,o.read(1)?r=o.read(11):r+=o.read(6)):o.read(1)?r++:o.read(1)?r=o.read(11):r+=o.read(6),u){i.push({entityIndex:r,removed:!0,values:{}});continue}const h=o.read(1)!==0;!t&&o.read(1)&&o.skip(6);const S=te(s,r,h);i.push({entityIndex:r,removed:!1,values:O(o,s.deltas[S])})}return e.seek(o.byteAlignedEnd()),i}const P={0:24,1:20,2:6,3:11,4:6,5:10,6:12,7:17,8:16,9:6,10:6,11:6,12:8,14:9,15:19,17:10,18:16,19:24,20:24,21:24,22:10,23:11,24:16,25:19,27:12,28:16,30:17,31:17,99:2,100:10,101:14,102:12,103:14,104:9,105:5,106:17,107:13,108:24,109:9,110:17,111:7,112:10,113:19,114:19,115:12,116:7,117:7,118:9,119:16,120:18,121:5,122:10,123:9,124:7,125:1,126:18,127:15},et=13,tt=29;function st(e){return[e.i16()/8,e.i16()/8,e.i16()/8]}const ne=9,oe=3,ae=5,ie=17,nt=23;function ot(e,s){const t=e.u8();if(t===et){e.skip(8),e.i16()&&e.skip(2);return}if(t===tt){e.skip(5);const i=e.i8();e.skip(8),e.skip(6),i&&e.skip(2),e.str();return}if(t===oe||t===ae||t===ie||t===nt||t===ne){const i=st(e);if(t===ne){s.onTempEntity?.({teType:t,origin:i,spriteIndex:0,scale:0,framerate:0,flags:0,brightness:0}),e.skip(P[t]-6);return}const r=e.u16(),u=e.u8();if(t===oe){const S=e.u8(),w=e.u8();s.onTempEntity?.({teType:t,origin:i,spriteIndex:r,scale:u,framerate:S,flags:w,brightness:0}),e.skip(P[t]-11);return}if(t===ae){const S=e.u8();s.onTempEntity?.({teType:t,origin:i,spriteIndex:r,scale:u,framerate:S,flags:0,brightness:0}),e.skip(P[t]-10);return}if(t===ie){const S=e.u8();s.onTempEntity?.({teType:t,origin:i,spriteIndex:r,scale:u,framerate:0,flags:0,brightness:S}),e.skip(P[t]-10);return}const h=e.u8();s.onTempEntity?.({teType:t,origin:i,spriteIndex:r,scale:u,framerate:h,flags:0,brightness:0}),e.skip(P[t]-10);return}const o=P[t];if(o===void 0)throw new Error(`Unknown temp entity type ${t}`);e.skip(o)}const at={ak47:["ak47-1.wav","ak47-2.wav"],aug:["aug-1.wav"],awp:["awp1.wav"],deagle:["deagle-1.wav","deagle-2.wav"],elite_left:["elite_fire.wav"],elite_right:["elite_fire.wav"],famas:["famas-1.wav","famas-2.wav"],fiveseven:["fiveseven-1.wav"],g3sg1:["g3sg1-1.wav"],galil:["galil-1.wav","galil-2.wav"],glock18:["glock18-1.wav","glock18-2.wav"],m249:["m249-1.wav","m249-2.wav"],m3:["m3-1.wav"],m4a1:["m4a1_unsil-1.wav","m4a1_unsil-2.wav"],mac10:["mac10-1.wav"],mp5n:["mp5-1.wav","mp5-2.wav"],p228:["p228-1.wav"],p90:["p90-1.wav"],scout:["scout_fire-1.wav"],sg550:["sg550-1.wav"],sg552:["sg552-1.wav","sg552-2.wav"],tmp:["tmp-1.wav","tmp-2.wav"],ump45:["ump45-1.wav"],usp:["usp1.wav"],xm1014:["xm1014-1.wav"]},it=new Set(["createsmoke"]);function rt(e,s){const t=e.replace(/^events\\//,"").replace(/\\.sc$/,"");if(it.has(t))return null;const o=at[t];return o?`weapons/${o[o.length===1?0:Math.abs(Math.trunc(s))%o.length]}`:null}class re{stride;times;data;count=0;constructor(s,t=256){this.stride=s,this.times=new Float32Array(t),this.data=new Float32Array(t*s)}push(s,t){this.count===this.times.length&&this.grow(),this.times[this.count]=s,this.data.set(t,this.count*this.stride),this.count++}grow(){const s=new Float32Array(this.times.length*2);s.set(this.times),this.times=s;const t=new Float32Array(this.data.length*2);t.set(this.data),this.data=t}compact(){this.times=this.times.slice(0,this.count),this.data=this.data.slice(0,this.count*this.stride)}indexAt(s){let t=0,o=this.count-1,i=-1;for(;t<=o;){const r=t+o>>1;this.times[r]<=s?(i=r,t=r+1):o=r-1}return i}valueAt(s,t){return this.data[s*this.stride+t]}}function ce(e){return e.compact(),{stride:e.stride,count:e.count,times:e.times,data:e.data}}const K=11,ct=0,ut=1,ft=2,lt=3,dt=4,mt=5,pt=6,ht=7,Et=8,gt=9,Tt=10,St=new Set(["models/w_hegrenade.mdl","models/w_flashbang.mdl","models/w_smokegrenade.mdl","models/w_c4.mdl"]),ue=6,yt=0,It=1,Nt=2,wt=3,vt=4,At=5,D=0,fe=1,le=2,E=(e,s=0)=>typeof e=="number"?e:s;function kt(e){return-3*(e>180?e-360:e)}function bt(e){const s={},t=e.split("\\\\");for(let o=t[0]===""?1:0;o+1<t.length;o+=2)s[t[o]]=t[o+1];return s}const de={TERRORIST:fe,CT:le},Rt={"#Game_Commencing":"Game commencing","#Game_will_restart_in":"Restarting","#Round_Draw":"Round draw","#Terrorists_Win":"Terrorists win","#CTs_Win":"Counter-Terrorists win","#Target_Bombed":"Target bombed","#Bomb_Defused":"Bomb defused","#All_Hostages_Rescued":"Hostages rescued","#Hostages_Not_Rescued":"Hostages not rescued","#Target_Saved":"Target saved","#Terrorists_Escaped":"Terrorists escaped","#CTs_PreventEscape":"Escape prevented","#VIP_Assassinated":"VIP assassinated","#VIP_Escaped":"VIP escaped"};function Ot(e,s){const t=ve(e),o=Ae(e,t),i={hltv:!1,deltas:_e(),userMessages:new Map,maxPlayers:32},r=new Map,u=new Map,h=new Map,S=[],w=[],y=new Map,_=new Map,F=new Map,me=[],M=new Float32Array(ue),G=new Map,H=[],R=new Map,pe=new Map,he=new Map,V=new Map,L=new Map,B=new Map,q=new Map,Ee=(a,d)=>{if(B.get(a)===d)return;B.set(a,d);let n=q.get(a);n||q.set(a,n=[]),n.push({time:m,team:d})},ge=[],Te=[],Se=[],W=[],g={localSlot:null,isHltv:!1,health:[],armor:[],money:[],weapon:[],ammo:[],teamScore:[],scoreboard:[],roundTime:[],barTime:[],corpses:[],corpseEntities:[],playerStatus:[],solidEvents:[],bombEvents:[],weapons:new Map,spectating:[],screenFades:[],specHealth:[],fov:[]};let ye="",m=0,Z=0;const v=new Float32Array(K),Ie=a=>L.get(a)?.name??`Player ${a}`,Ne=(a,d)=>{if(!d){const n=new Set(a.filter(c=>!c.removed).map(c=>c.entityIndex));for(const[c,l]of R)n.has(c)||(l.end=m,R.delete(c));G.clear()}for(const n of a){if(n.removed){const p=R.get(n.entityIndex);p&&(p.end=m,R.delete(n.entityIndex)),G.delete(n.entityIndex);continue}const c=n.values.solid;n.entityIndex>0&&n.entityIndex<=i.maxPlayers&&typeof c=="number"&&pe.get(n.entityIndex)!==c&&(pe.set(n.entityIndex,c),g.solidEvents.push({t:m,slot:n.entityIndex,solid:c}));let l=G.get(n.entityIndex);l||(l={values:{},lastSeen:m,hasOrigin:!1},G.set(n.entityIndex,l));for(const[p,T]of Object.entries(n.values))typeof T=="number"&&(l.values[p]=T,(p==="origin[0]"||p==="origin[1]")&&(l.hasOrigin=!0));l.lastSeen=m,l.hasOrigin&&_t(n.entityIndex,l)}H.length=0;for(const n of G.keys())H.push(n);H.sort((n,c)=>n-c)},_t=(a,d)=>{const n=d.values;if(a>0&&a<=i.maxPlayers){let c=V.get(a);c||(c=new re(K,4096),V.set(a,c)),v[ct]=E(n["origin[0]"]),v[ut]=E(n["origin[1]"]),v[ft]=E(n["origin[2]"]),v[lt]=kt(E(n["angles[0]"])),v[dt]=E(n["angles[1]"]),v[mt]=E(n.sequence),v[pt]=E(n.gaitsequence),v[ht]=E(n.frame),v[Et]=E(n["blending[0]"]),v[gt]=E(n.weaponmodel),v[Tt]=E(n.modelindex),c.push(m,v.subarray(0,K))}else{const c=E(n.modelindex),l=c>0?r.get(c):void 0,p=Math.round(E(n.owner)),T=!!l&&/^models\\/player\\/.+\\.mdl$/i.test(l)&&p>0&&p<=i.maxPlayers,A=R.get(a);if(A&&(!T||A.owner!==p||A.model!==l)&&(A.end=m,R.delete(a)),T&&!R.has(a)){const I={start:m,end:null,entityIndex:a,owner:p,model:l,pos:[E(n["origin[0]"]),E(n["origin[1]"]),E(n["origin[2]"])],yaw:E(n["angles[1]"]),sequence:E(n.sequence),frame:E(n.frame),poses:[]};R.set(a,I),g.corpseEntities.push(I)}const x=R.get(a);if(x&&T){const I={t:m,pos:[E(n["origin[0]"]),E(n["origin[1]"]),E(n["origin[2]"])],yaw:E(n["angles[1]"]),sequence:E(n.sequence),frame:E(n.frame)},C=x.poses[x.poses.length-1];(!C||C.yaw!==I.yaw||C.sequence!==I.sequence||C.frame!==I.frame||C.pos.some((Mt,Pt)=>Mt!==I.pos[Pt]))&&x.poses.push(I)}if(!l||!St.has(l))return;const z=F.get(a);if(z!==void 0&&m-z>1.5){const I=y.get(a),C=_.get(a);I&&C&&I.count>0&&(I.compact(),me.push({entityIndex:a,modelPath:C,track:I})),y.delete(a),_.delete(a)}_.set(a,l);let Y=y.get(a);Y||(Y=new re(ue,256),y.set(a,Y)),M[yt]=E(n["origin[0]"]),M[It]=E(n["origin[1]"]),M[Nt]=E(n["origin[2]"]),M[wt]=E(n["angles[0]"]),M[vt]=E(n["angles[1]"]),M[At]=E(n["angles[2]"]),Y.push(m,M),F.set(a,m)}},Ct={onServerInfo:a=>{ye=a.hostName,g.localSlot=a.playerIndex+1},onHltv:()=>{g.isHltv=!0,g.localSlot=null,g.health=[],g.armor=[],g.money=[],g.weapon=[],g.ammo=[],g.barTime=[]},onResource:(a,d,n)=>{a===Pe?r.set(d,n):a===Me?u.set(d,n):a===Le&&h.set(d,n)},onSound:a=>{if(a.sentence)return;const d=u.get(a.index);d&&S.push({time:m,path:d,entity:a.entity,origin:a.origin,volume:a.volume,pitch:a.pitch/100})},onEvent:a=>{const d=h.get(a.index);if(d==="events/createsmoke.sc"&&a.origin){w.push({time:m+a.delay,kind:"smokepuff",origin:a.origin,sprite:null,scale:1,framerate:25,flags:0,brightness:0,first:a.bparam2===0,driftX:a.fparam1,driftY:a.fparam2,driftSpeed:a.iparam1/100});return}const n=d?rt(d,m*1e3+a.packetIndex):null;if(!n)return;const c=a.entity||H[a.packetIndex]||0;c>0&&ge.push({time:m+a.delay,entity:c}),S.push({time:m+a.delay,path:n,entity:c,origin:a.origin,volume:1,pitch:1})},onTempEntity:a=>{const d=a.spriteIndex>0?r.get(a.spriteIndex)??null:null,n=a.teType===3?"explosion":a.teType===5?"smoke":a.teType===17?"sprite":a.teType===23?"glow":"sparks";w.push({time:m,kind:n,origin:a.origin,sprite:d,scale:a.scale/10,framerate:a.teType===3||a.teType===5?a.framerate:15,flags:a.flags,brightness:a.brightness,first:!1,driftX:0,driftY:0,driftSpeed:0})},onUserInfo:(a,d)=>{if(!d){L.delete(a);return}const n=bt(d);L.set(a,{name:n.name??`Player ${a}`,steamId:n["*sid"]??"",model:n.model??"terror",hltv:n["*hltv"]==="1"})},onBaseline:a=>Ne(a,!1),onPacketEntities:(a,d)=>Ne(a,d),onUserMessage:(a,d)=>{const n=new U(d);try{switch(a.name){case"TeamInfo":{const c=n.u8();Ee(c,de[n.str()]??D);return}case"DeathMsg":{const c=n.u8(),l=n.u8(),p=n.u8()!==0,T=n.str();Te.push({time:m,attacker:c===0?"World":Ie(c),victim:Ie(l),attackerSlot:c,victimSlot:l,weapon:T,headshot:p,attackerTeam:B.get(c)??D,victimTeam:B.get(l)??D});return}case"SayText":{n.u8();const c=[];for(;n.remaining>0;){const T=n.str().replace(/[\\x00-\\x1f]/g,"").trim();T&&c.push(T)}const l=c.filter(T=>!T.startsWith("#")),p=(l.length?l:c).join(": ");p&&Se.push({time:m,text:p});return}case"TextMsg":{n.u8();const c=n.str(),l=Rt[c],p=W[W.length-1];l&&!(p?.label===l&&m-p.time<5)&&W.push({time:m,label:l});return}case"ScoreAttrib":{const c=n.u8(),l=n.u8();c>0&&c<=i.maxPlayers&&he.get(c)!==l&&(he.set(c,l),g.playerStatus.push({t:m,slot:c,flags:l}));return}case"ScoreInfo":{const c=n.u8(),l=n.i16(),p=n.i16();n.i16();const T=n.i16(),A=T===fe||T===le?T:D;A!==D&&Ee(c,A),g.scoreboard.push({t:m,slot:c,frags:l,deaths:p,team:A});return}case"Health":{g.health.push({t:m,v:n.u8()});return}case"Battery":{g.armor.push({t:m,v:Math.max(0,Math.min(999,n.i16()))});return}case"Money":{g.money.push({t:m,v:Math.max(0,n.i32())});return}case"CurWeapon":{const c=n.u8(),l=n.u8(),p=n.i8();g.weapon.push({t:m,id:c===0?0:l,clip:Math.max(0,p)});return}case"AmmoX":{const c=n.u8();g.ammo.push({t:m,type:c,amount:n.u8()});return}case"WeaponList":{const c=n.str(),l=n.i8(),p=n.u8();n.i8(),n.u8(),n.u8(),n.u8();const T=n.u8();g.weapons.set(T,{name:c,primaryAmmo:l,maxPrimary:p});return}case"TeamScore":{const c=n.str(),l=n.i16(),p=de[c];p!==void 0&&p!==D&&g.teamScore.push({t:m,team:p,score:l});return}case"RoundTime":{g.roundTime.push({t:m,v:Math.max(0,n.i16())});return}case"Spectator":{const c=n.u8(),l=n.u8();c>=0&&g.spectating.push({t:m,slot:c,mode:l});return}case"ScreenFade":{const c=n.u16()/4096,l=n.u16()/4096,p=n.u16(),T=n.u8(),A=n.u8(),x=n.u8(),z=n.u8();g.screenFades.push({t:m,duration:c,hold:l,flags:p,red:T,green:A,blue:x,alpha:z});return}case"SpecHealth":{g.specHealth.push({t:m,v:n.u8()});return}case"ClCorpse":{const c=n.str(),l=[n.i32()/128,n.i32()/128,n.i32()/128];n.i16();const p=n.i16()/8;n.i16(),n.i32();const T=n.u8();n.u8(),n.u8();const A=n.u8();g.corpses.push({t:m,slot:A,model:c,pos:l,yaw:p,sequence:T});return}case"BombDrop":{const c=[n.i16()/8,n.i16()/8,n.i16()/8],l=n.u8()===1;g.bombEvents.push({t:m,kind:l?"planted":"dropped",pos:c});return}case"BombPickup":{g.bombEvents.push({t:m,kind:"pickup",pos:null});return}case"BarTime":{const c=n.i16();g.barTime.push({t:m,secs:Math.max(0,c),pct:0});return}case"BarTime2":{const c=n.i16(),l=n.i16();g.barTime.push({t:m,secs:Math.max(0,c),pct:Math.max(0,Math.min(100,l))});return}case"SetFOV":{const c=n.remaining>=2?n.i16():n.u8();g.fov.push({t:m,fov:c});return}default:return}}catch{}}},Q=new U(e),Dt=o.find(a=>a.type===1)??o[o.length-1];for(const a of o){let d=a.offset;const n=a.offset+a.length,c=a===Dt;let l=0;for(;d<n;){const p=ke(Q,d);c&&(m=p.time,p.time>Z&&(Z=p.time)),(p.type===N.NetMsg||p.type===N.NetMsgStart)&&He(Re(Q,p),i,Ct),c&&s&&++l>=4096&&(l=0,s({fraction:(d-a.offset)/a.length,stage:"Decoding demo"}));const T=be(Q,p);if(T<0)break;d=T}}const j=[...me];for(const[a,d]of y){d.compact();const n=_.get(a);!n||d.count===0||j.push({entityIndex:a,modelPath:n,track:d})}j.sort((a,d)=>a.track.times[0]-d.track.times[0]),w.sort((a,d)=>a.time-d.time);const J=[];if(globalThis.__DEMO_DEBUG){const a=[...V.keys()].filter(d=>!L.has(d));console.log("[demo] playerTracks:",V.size,"identities:",L.size,"missing identity slots:",JSON.stringify(a))}for(const[a,d]of V){const n=L.get(a);!n||n.hltv||d.count===0||(d.compact(),J.push({slot:a,name:n.name,steamId:n.steamId,model:n.model,team:B.get(a)??D,teamChanges:q.get(a)??[],isHltvProxy:!1,track:d}))}return J.sort((a,d)=>a.slot-d.slot),s?.({fraction:1,stage:"Ready"}),{mapName:t.mapName,hostName:ye,duration:Z,players:J,models:r,kills:Te,chat:Se,rounds:W,sounds:S.sort((a,d)=>a.time-d.time),muzzles:ge.sort((a,d)=>a.time-d.time),entities:j,effects:w,hud:g}}self.onmessage=e=>{try{let s=0;const t=Ot(new Uint8Array(e.data.bytes),u=>{const h=performance.now();h-s<80&&u.fraction<1||(s=h,$({type:"progress",fraction:u.fraction,stage:u.stage}))}),o=t.players.map(u=>({slot:u.slot,name:u.name,steamId:u.steamId,model:u.model,team:u.team,teamChanges:u.teamChanges,track:ce(u.track)})),i=t.entities.map(u=>({entityIndex:u.entityIndex,modelPath:u.modelPath,track:ce(u.track)})),r=[];for(const u of o)r.push(u.track.times.buffer,u.track.data.buffer);for(const u of i)r.push(u.track.times.buffer,u.track.data.buffer);$({type:"done",mapName:t.mapName,hostName:t.hostName,duration:t.duration,players:o,models:[...t.models],kills:t.kills,chat:t.chat,rounds:t.rounds,sounds:t.sounds,muzzles:t.muzzles,entities:i,effects:t.effects,hud:{...t.hud,weapons:[...t.hud.weapons]}},r)}catch(s){$({type:"error",message:s instanceof Error?s.message:String(s)})}};function $(e,s=[]){self.postMessage(e,s)}})();\n', Va = typeof self < "u" && self.Blob && new Blob([ko], { type: "text/javascript;charset=utf-8" });
function np(s) {
  let t;
  try {
    if (t = Va && (self.URL || self.webkitURL).createObjectURL(Va), !t) throw "";
    const e = new Worker(t, {
      name: s?.name
    });
    return e.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(t);
    }), e;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent(ko),
      {
        name: s?.name
      }
    );
  } finally {
    t && (self.URL || self.webkitURL).revokeObjectURL(t);
  }
}
class zo {
  stride;
  times;
  data;
  count = 0;
  constructor(t, e = 256) {
    this.stride = t, this.times = new Float32Array(e), this.data = new Float32Array(e * t);
  }
  push(t, e) {
    this.count === this.times.length && this.grow(), this.times[this.count] = t, this.data.set(e, this.count * this.stride), this.count++;
  }
  grow() {
    const t = new Float32Array(this.times.length * 2);
    t.set(this.times), this.times = t;
    const e = new Float32Array(this.data.length * 2);
    e.set(this.data), this.data = e;
  }
  /** Trims the backing arrays to exactly `count` samples. */
  compact() {
    this.times = this.times.slice(0, this.count), this.data = this.data.slice(0, this.count * this.stride);
  }
  /** Index of the last sample at or before `time`, or -1 if `time` precedes the track. */
  indexAt(t) {
    let e = 0, n = this.count - 1, i = -1;
    for (; e <= n; ) {
      const r = e + n >> 1;
      this.times[r] <= t ? (i = r, e = r + 1) : n = r - 1;
    }
    return i;
  }
  valueAt(t, e) {
    return this.data[t * this.stride + e];
  }
}
function Ha(s) {
  const t = new zo(s.stride, 1);
  return t.times = s.times, t.data = s.data, t.count = s.count, t;
}
const ip = new TextDecoder("utf-8", { fatal: !0 });
function Wa(s, t, e) {
  const n = s.subarray(t, e);
  try {
    return ip.decode(n);
  } catch {
    let i = "";
    for (let r = 0; r < n.length; r++) i += String.fromCharCode(n[r]);
    return i;
  }
}
class de {
  bytes;
  view;
  offset;
  constructor(t, e = 0) {
    this.bytes = t, this.view = new DataView(t.buffer, t.byteOffset, t.byteLength), this.offset = e;
  }
  get length() {
    return this.bytes.length;
  }
  get remaining() {
    return this.bytes.length - this.offset;
  }
  get eof() {
    return this.offset >= this.bytes.length;
  }
  seek(t) {
    return this.offset = t, this;
  }
  skip(t) {
    return this.offset += t, this;
  }
  u8() {
    return this.view.getUint8(this.offset++);
  }
  i8() {
    return this.view.getInt8(this.offset++);
  }
  u16() {
    const t = this.view.getUint16(this.offset, !0);
    return this.offset += 2, t;
  }
  i16() {
    const t = this.view.getInt16(this.offset, !0);
    return this.offset += 2, t;
  }
  u32() {
    const t = this.view.getUint32(this.offset, !0);
    return this.offset += 4, t;
  }
  i32() {
    const t = this.view.getInt32(this.offset, !0);
    return this.offset += 4, t;
  }
  f32() {
    const t = this.view.getFloat32(this.offset, !0);
    return this.offset += 4, t;
  }
  vec3() {
    return [this.f32(), this.f32(), this.f32()];
  }
  /** NUL-terminated string, decoded as UTF-8 with a Latin-1 fallback. */
  str() {
    const t = this.offset;
    for (; this.offset < this.bytes.length && this.bytes[this.offset] !== 0; ) this.offset++;
    const e = this.offset;
    return this.offset < this.bytes.length && this.offset++, Wa(this.bytes, t, e);
  }
  /** Fixed-width, NUL-padded string field of exactly `size` bytes. */
  strFixed(t) {
    const e = this.offset;
    let n = e;
    for (let i = 0; i < t && this.bytes[e + i] !== 0; i++)
      n = e + i + 1;
    return this.offset = e + t, Wa(this.bytes, e, n);
  }
  slice(t) {
    const e = this.bytes.subarray(this.offset, this.offset + t);
    return this.offset += t, e;
  }
}
const Qs = 11, Pn = 0, Ln = 1, Ti = 2, tr = 3, er = 4, nr = 5, sp = 6, rs = 7, rp = 9, ap = 10, Rr = 6, Go = 0, Vo = 1, op = 2, lp = 3, cp = 4, hp = 5, ls = 0, an = 1, _n = 2;
function Ho(s, t) {
  const e = s.teamChanges;
  let n = ls;
  for (let i = 0; i < e.length && e[i].time <= t; i++) n = e[i].team;
  return n;
}
function ue(s, t) {
  if (s.length === 0) return null;
  let e = 0, n = s.length - 1, i = -1;
  for (; e <= n; ) {
    const r = e + n >>> 1;
    s[r].t <= t ? (i = r, e = r + 1) : n = r - 1;
  }
  return i >= 0 ? s[i] : null;
}
function up(s, t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of s.scoreboard) {
    if (n.t > t) break;
    e.set(n.slot, n);
  }
  return e;
}
class dp {
  size;
  pixels;
  shelfY = 0;
  shelfHeight = 0;
  cursorX = 0;
  /** Padding around each block so bilinear filtering cannot sample a neighbour. */
  padding = 1;
  constructor(t = 2048) {
    this.size = t, this.pixels = new Uint8Array(t * t * 4);
  }
  /**
   * Reserves a `width` x `height` block. Returns its top-left corner, or null
   * when the atlas is full.
   */
  allocate(t, e) {
    const n = t + this.padding * 2, i = e + this.padding * 2;
    if (n > this.size || (this.cursorX + n > this.size && (this.shelfY += this.shelfHeight, this.shelfHeight = 0, this.cursorX = 0), this.shelfY + i > this.size)) return null;
    const r = this.cursorX + this.padding, a = this.shelfY + this.padding;
    return this.cursorX += n, i > this.shelfHeight && (this.shelfHeight = i), { x: r, y: a };
  }
  /**
   * Writes a block of RGB light samples, and bleeds the border outwards into
   * the padding so filtering at the edges stays clean.
   */
  write(t, e, n, i, r, a) {
    for (let o = -1; o <= i; o++) {
      const l = Math.min(Math.max(o, 0), i - 1);
      for (let c = -1; c <= n; c++) {
        const h = Math.min(Math.max(c, 0), n - 1), u = a + (l * n + h) * 3, d = ((e + o) * this.size + (t + c)) * 4;
        d < 0 || d + 3 >= this.pixels.length || (this.pixels[d] = r[u] ?? 255, this.pixels[d + 1] = r[u + 1] ?? 255, this.pixels[d + 2] = r[u + 2] ?? 255, this.pixels[d + 3] = 255);
      }
    }
  }
  /** Fills a block with flat white, for faces the compiler left unlit. */
  writeWhite(t, e, n, i) {
    for (let r = -1; r <= i; r++)
      for (let a = -1; a <= n; a++) {
        const o = ((e + r) * this.size + (t + a)) * 4;
        o < 0 || o + 3 >= this.pixels.length || (this.pixels[o] = 255, this.pixels[o + 1] = 255, this.pixels[o + 2] = 255, this.pixels[o + 3] = 255);
      }
  }
}
function fp(s, t, e) {
  return [s, e, -t];
}
function xi(s, t, e) {
  return [s, -e, t];
}
function vn(s, t, e, n = new C()) {
  return n.set(s, e, -t);
}
function Xa(s, t, e = new C()) {
  const n = ce.degToRad(s), i = ce.degToRad(t), r = Math.cos(n);
  return vn(
    Math.cos(i) * r,
    Math.sin(i) * r,
    -Math.sin(n),
    e
  ).normalize();
}
const qa = 28, jn = 16, pp = /* @__PURE__ */ new Set([
  "aaatrigger",
  "clip",
  "clipbevel",
  "origin",
  "skip",
  "hint",
  "null",
  "bevel",
  "nodraw",
  "trigger",
  "contentwater",
  "contentempty",
  "black_hidden"
]), mp = (s) => s.toLowerCase().startsWith("sky"), gp = 215, _p = 0.45, vp = 1.15, ir = (s) => Math.min(Math.max(s / gp, _p), vp), xp = (
  /* glsl */
  `
  attribute vec2 lightmapUv;
  varying vec2 vUv;
  varying vec2 vLightmapUv;
  void main() {
    vUv = uv;
    vLightmapUv = lightmapUv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
), yp = (
  /* glsl */
  `
  uniform sampler2D diffuseMap;
  uniform sampler2D lightmap;
  uniform float overbright;
  uniform float brightness;
  uniform bool masked;
  varying vec2 vUv;
  varying vec2 vLightmapUv;
  void main() {
    vec4 albedo = texture2D(diffuseMap, vUv);
    if (masked && albedo.a < 0.5) discard;
    // A small ambient floor so fully black lightmap shadows stay readable
    // instead of going pitch black (the baked darks in most CS maps), and a
    // gamma lift roughly where the engine's own screen gamma lands — straight
    // albedo * lightmap reads much darker than the game does.
    vec3 light = texture2D(lightmap, vLightmapUv).rgb * overbright + 0.14;
    vec3 lit = albedo.rgb * light * brightness;
    gl_FragColor = vec4(pow(max(lit, vec3(0.0)), vec3(0.74)), 1.0);
  }
`
);
function Sp(s) {
  const t = new dp(2048), e = new Ai(t.pixels, t.size, t.size, 1023);
  e.minFilter = 1006, e.magFilter = 1006, e.generateMipmaps = !1, e.colorSpace = he;
  const n = /* @__PURE__ */ new Map(), i = [], r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const m of s.entities) {
    const p = m.model;
    if (!p || !p.startsWith("*")) continue;
    const E = Number.parseInt(p.slice(1), 10);
    if (!Number.isFinite(E)) continue;
    const y = m.origin?.split(/\s+/).map(Number);
    y && y.length === 3 && y.every(Number.isFinite) && a.set(E, y);
  }
  let o = 0;
  for (let m = 0; m < s.models.length; m++) {
    const p = s.models[m], E = a.get(m) ?? [0, 0, 0];
    for (let y = 0; y < p.faceCount; y++) {
      const x = s.faces[p.firstFace + y];
      if (!x) continue;
      const w = s.texInfo[x.texInfo];
      if (!w) continue;
      const T = s.textures[w.textureIndex];
      if (!T) continue;
      const R = T.name.toLowerCase();
      if (pp.has(R) || mp(R) || !T.pixels || T.width === 0) continue;
      const P = [];
      for (let Z = 0; Z < x.edgeCount; Z++) {
        const ft = s.surfEdges[x.firstEdge + Z], At = Math.abs(ft) * 2, q = (ft >= 0 ? s.edges[At] : s.edges[At + 1]) * 3;
        P.push([
          s.vertices[q] + E[0],
          s.vertices[q + 1] + E[1],
          s.vertices[q + 2] + E[2]
        ]);
      }
      if (P.length < 3) continue;
      const b = [], S = [];
      for (const Z of P)
        b.push(Z[0] * w.s[0] + Z[1] * w.s[1] + Z[2] * w.s[2] + w.sShift), S.push(Z[0] * w.t[0] + Z[1] * w.t[1] + Z[2] * w.t[2] + w.tShift);
      const L = Math.floor(Math.min(...b) / jn), O = Math.ceil(Math.max(...b) / jn), I = Math.floor(Math.min(...S) / jn), z = Math.ceil(Math.max(...S) / jn), W = O - L + 1, G = z - I + 1;
      let Y = null;
      W > 0 && G > 0 && W <= 64 && G <= 64 && (Y = t.allocate(W, G)), Y ? x.lightmapOffset >= 0 && x.styles[0] !== 255 && x.lightmapOffset + W * G * 3 <= s.lighting.length ? t.write(Y.x, Y.y, W, G, s.lighting, x.lightmapOffset) : t.writeWhite(Y.x, Y.y, W, G) : o++;
      let B = r.get(w.textureIndex);
      B || (B = { positions: [], uvs: [], lightmapUvs: [], indices: [] }, r.set(w.textureIndex, B));
      const et = B.positions.length / 3;
      for (let Z = 0; Z < P.length; Z++) {
        const [ft, At, Ht] = fp(P[Z][0], P[Z][1], P[Z][2]);
        if (B.positions.push(ft, At, Ht), B.uvs.push(b[Z] / T.width, S[Z] / T.height), Y) {
          const q = b[Z] / jn - L + 0.5, nt = S[Z] / jn - I + 0.5;
          B.lightmapUvs.push((Y.x + q) / t.size, (Y.y + nt) / t.size);
        } else
          B.lightmapUvs.push(0.5 / t.size, 0.5 / t.size);
      }
      for (let Z = 1; Z < P.length - 1; Z++)
        B.indices.push(et, et + Z, et + Z + 1);
    }
  }
  e.needsUpdate = !0;
  const l = new Le();
  l.name = "map";
  const c = new Dn();
  for (const [m, p] of r) {
    if (p.indices.length === 0) continue;
    const E = s.textures[m];
    let y = n.get(m);
    y || (y = new Ai(E.pixels, E.width, E.height, 1023), y.wrapS = 1e3, y.wrapT = 1e3, y.minFilter = 1008, y.magFilter = 1006, y.generateMipmaps = !0, y.anisotropy = 4, y.colorSpace = he, y.needsUpdate = !0, n.set(m, y));
    const x = new Ye();
    x.setAttribute("position", new xe(p.positions, 3)), x.setAttribute("uv", new xe(p.uvs, 2)), x.setAttribute("lightmapUv", new xe(p.lightmapUvs, 2)), x.setIndex(p.indices), x.computeBoundingSphere(), x.computeBoundingBox(), x.boundingBox && c.union(x.boundingBox);
    const w = new ln({
      uniforms: {
        diffuseMap: { value: y },
        lightmap: { value: e },
        overbright: { value: 2.35 },
        brightness: { value: 1 },
        masked: { value: E.name.startsWith("{") }
      },
      vertexShader: xp,
      fragmentShader: yp,
      // Quake winds a front face clockwise; OpenGL calls that a back face.
      // Measured on de_inferno, 9342 of 9347 faces are wound opposite their
      // outward normal, so single-sided rendering makes it a coin-flip whether
      // a surface you are looking at survives culling — and any that loses is
      // a hole in the map. Drawing both sides costs some overdraw on a mesh of
      // barely 13k triangles and guarantees the map matches the game.
      side: 2
    });
    i.push(w);
    const T = new ge(x, w);
    T.name = E.name, T.frustumCulled = !0, l.add(T);
  }
  o > 0 && console.warn(`${o} faces exceeded the lightmap atlas and fell back to flat lighting`);
  const h = new _c();
  h.far = 512;
  const u = new C(0, -1, 0), d = new C(), f = new C(), g = new Ne();
  return {
    root: l,
    bounds: c,
    sampleLight: (m, p) => {
      d.copy(m).y += 24, h.set(d, u);
      const E = h.intersectObject(l, !0)[0];
      if (!E || !E.face || !(E.object instanceof ge)) return null;
      const y = E.object.geometry.getAttribute("lightmapUv"), x = E.object.geometry.getAttribute("position");
      if (!y || !x) return null;
      const { a: w, b: T, c: R } = E.face;
      if (g.set(
        new C().fromBufferAttribute(x, w),
        new C().fromBufferAttribute(x, T),
        new C().fromBufferAttribute(x, R)
      ), !g.getBarycoord(E.object.worldToLocal(E.point.clone()), f)) return null;
      const P = y.getX(w) * f.x + y.getX(T) * f.y + y.getX(R) * f.z, b = y.getY(w) * f.x + y.getY(T) * f.y + y.getY(R) * f.z, S = Math.min(Math.max(Math.round(P * t.size), 0), t.size - 1), O = (Math.min(Math.max(Math.round(b * t.size), 0), t.size - 1) * t.size + S) * 4;
      return p.setRGB(
        ir(t.pixels[O]),
        ir(t.pixels[O + 1]),
        ir(t.pixels[O + 2])
      ), p;
    },
    setBrightness(m) {
      for (const p of i) p.uniforms.brightness.value = m;
    },
    dispose() {
      l.traverse((m) => {
        m instanceof ge && m.geometry.dispose();
      });
      for (const m of i) m.dispose();
      for (const m of n.values()) m.dispose();
      e.dispose();
    }
  };
}
const Mp = "{";
function Ep(s, t) {
  const e = new de(s, t), n = e.strFixed(16), i = e.u32(), r = e.u32(), a = [e.u32(), e.u32(), e.u32(), e.u32()];
  if (a[0] === 0 || i === 0 || r === 0)
    return { name: n, width: i, height: r, pixels: null };
  const o = t + a[0], l = i * r * 85 >> 6, c = t + a[0] + l + 2, h = n.startsWith(Mp), u = new Uint8Array(i * r * 4);
  for (let d = 0; d < i * r; d++) {
    const f = s[o + d], g = c + f * 3, _ = d * 4;
    if (h && f === 255) {
      u[_] = 0, u[_ + 1] = 0, u[_ + 2] = 0, u[_ + 3] = 0;
      continue;
    }
    u[_] = s[g], u[_ + 1] = s[g + 1], u[_ + 2] = s[g + 2], u[_ + 3] = 255;
  }
  return { name: n, width: i, height: r, pixels: u };
}
const bp = 0, Tp = 2, wp = 3, Ap = 6, Rp = 7, Cp = 8, Pp = 12, Lp = 13, Ip = 14, Dp = 15;
function Up(s) {
  const t = new de(s), e = t.i32();
  if (e !== 30)
    throw new Error(`Unsupported BSP version ${e} (expected 30, GoldSrc)`);
  const n = [];
  for (let y = 0; y < Dp; y++)
    n.push({ offset: t.i32(), length: t.i32() });
  const i = (y) => {
    const { offset: x, length: w } = n[y];
    return s.subarray(x, x + w);
  }, r = i(wp), a = new Float32Array(r.length / 4);
  new Uint8Array(a.buffer).set(r);
  const o = i(Pp), l = new Uint16Array(o.length / 2);
  new Uint8Array(l.buffer).set(o);
  const c = i(Lp), h = new Int32Array(c.length / 4);
  new Uint8Array(h.buffer).set(c);
  const u = [], d = new de(i(Rp));
  for (; d.remaining >= 20; ) {
    d.skip(4);
    const y = d.i32(), x = d.u16(), w = d.u16(), T = [
      d.u8(),
      d.u8(),
      d.u8(),
      d.u8()
    ];
    u.push({ firstEdge: y, edgeCount: x, texInfo: w, styles: T, lightmapOffset: d.i32() });
  }
  const f = [], g = new de(i(Ap));
  for (; g.remaining >= 40; ) {
    const y = g.vec3(), x = g.f32(), w = g.vec3(), T = g.f32();
    f.push({
      s: y,
      sShift: x,
      t: w,
      tShift: T,
      textureIndex: g.u32(),
      flags: g.u32()
    });
  }
  const _ = [], m = new de(i(Ip));
  for (; m.remaining >= 64; ) {
    m.skip(24);
    const y = m.vec3();
    m.skip(16), m.skip(4), _.push({ origin: y, firstFace: m.i32(), faceCount: m.i32() });
  }
  const p = i(Tp), E = [];
  if (p.length >= 4) {
    const y = new de(p), x = y.u32();
    for (let w = 0; w < x; w++) {
      const T = y.i32();
      E.push(
        T < 0 ? { name: "", width: 0, height: 0, pixels: null } : Ep(p, T)
      );
    }
  }
  return {
    vertices: a,
    edges: l,
    surfEdges: h,
    faces: u,
    texInfo: f,
    textures: E,
    models: _,
    lighting: i(Cp),
    entities: Np(i(bp))
  };
}
function Np(s) {
  let t = "";
  for (let i = 0; i < s.length; i++) {
    const r = s[i];
    if (r === 0) break;
    t += String.fromCharCode(r);
  }
  const e = [], n = /"([^"]*)"\s*"([^"]*)"/g;
  for (const i of t.split("}")) {
    const r = i.indexOf("{");
    if (r < 0) continue;
    const a = {};
    n.lastIndex = 0;
    let o;
    for (; (o = n.exec(i.slice(r))) !== null; )
      a[o[1]] = o[2];
    Object.keys(a).length && e.push(a);
  }
  return e;
}
const Fp = 1, Op = 9, Bp = 14, sr = -2, Ya = 0.03125;
function kp(s, t = 3) {
  const e = new de(s, 4), n = [];
  for (let y = 0; y < 15; y++) n.push({ offset: e.i32(), length: e.i32() });
  const i = n[Fp], r = n[Op], a = n[Bp];
  if (!i.length || !r.length || !a.length) return null;
  const o = Math.floor(i.length / 20), l = new Float32Array(o * 3), c = new Float32Array(o), h = new Uint8Array(o), u = new de(s, i.offset);
  for (let y = 0; y < o; y++)
    l[y * 3] = u.f32(), l[y * 3 + 1] = u.f32(), l[y * 3 + 2] = u.f32(), c[y] = u.f32(), h[y] = u.i32();
  const d = Math.floor(r.length / 8), f = new Int32Array(d), g = new Int32Array(d * 2), _ = new de(s, r.offset);
  for (let y = 0; y < d; y++)
    f[y] = _.i32(), g[y * 2] = _.i16(), g[y * 2 + 1] = _.i16();
  const m = new de(s, a.offset);
  m.skip(36);
  const p = [m.i32(), m.i32(), m.i32(), m.i32()], E = p[t] ?? p[1];
  return E < 0 || E >= d ? null : { planeNormals: l, planeDistances: c, planeTypes: h, children: g, planeNumbers: f, rootNode: E };
}
function $a(s, t, e, n, i) {
  let r = t;
  for (; r >= 0; ) {
    const a = s.planeNumbers[r], o = s.planeTypes[a], l = o < 3 ? (o === 0 ? e : o === 1 ? n : i) - s.planeDistances[a] : s.planeNormals[a * 3] * e + s.planeNormals[a * 3 + 1] * n + s.planeNormals[a * 3 + 2] * i - s.planeDistances[a];
    r = s.children[r * 2 + (l < 0 ? 1 : 0)];
  }
  return r;
}
function Ka(s, t, e) {
  const n = { fraction: 1, startSolid: !1 }, i = (r, a, o, l, c) => {
    if (r < 0)
      return r === sr && (n.startSolid = !0), !0;
    const h = s.planeNumbers[r], u = s.planeTypes[h], d = s.planeDistances[h];
    let f, g;
    if (u < 3)
      f = l[u] - d, g = c[u] - d;
    else {
      const R = s.planeNormals[h * 3], P = s.planeNormals[h * 3 + 1], b = s.planeNormals[h * 3 + 2];
      f = R * l[0] + P * l[1] + b * l[2] - d, g = R * c[0] + P * c[1] + b * c[2] - d;
    }
    if (f >= 0 && g >= 0) return i(s.children[r * 2], a, o, l, c);
    if (f < 0 && g < 0) return i(s.children[r * 2 + 1], a, o, l, c);
    const _ = f - g;
    let m = _ === 0 ? 0 : (f < 0 ? f + Ya : f - Ya) / _;
    m = Math.min(Math.max(m, 0), 1);
    const p = a + (o - a) * m, E = [
      l[0] + m * (c[0] - l[0]),
      l[1] + m * (c[1] - l[1]),
      l[2] + m * (c[2] - l[2])
    ], y = f < 0 ? 1 : 0;
    if (!i(s.children[r * 2 + y], a, p, l, E)) return !1;
    if ($a(s, s.children[r * 2 + (y ^ 1)], E[0], E[1], E[2]) !== sr)
      return i(s.children[r * 2 + (y ^ 1)], p, o, E, c);
    let x = m, w = p;
    const T = [E[0], E[1], E[2]];
    for (; $a(s, s.rootNode, T[0], T[1], T[2]) === sr; ) {
      if (x -= 0.1, x < 0)
        return n.fraction = w, !1;
      w = a + (o - a) * x;
      for (let R = 0; R < 3; R++) T[R] = l[R] + x * (c[R] - l[R]);
    }
    return n.fraction = w, !1;
  };
  return i(s.rootNode, 0, 1, t, e), n;
}
const Za = 2, zp = 10;
function Gp(s) {
  const t = new DataView(s.buffer, s.byteOffset, s.byteLength), e = s[0], n = s[2], i = t.getUint16(12, !0), r = t.getUint16(14, !0), a = s[16], o = s[17];
  if (n !== Za && n !== zp)
    throw new Error(`Unsupported TGA image type ${n}`);
  if (a !== 24 && a !== 32)
    throw new Error(`Unsupported TGA depth ${a}`);
  const l = a / 8, c = new Uint8Array(i * r * 4), h = (o & 32) === 0;
  let u = 18 + e, d = 0;
  const f = i * r, g = (_, m, p, E, y) => {
    const x = _ % i, w = Math.floor(_ / i), R = ((h ? r - 1 - w : w) * i + x) * 4;
    c[R] = E, c[R + 1] = p, c[R + 2] = m, c[R + 3] = y;
  };
  if (n === Za) {
    for (; d < f; )
      g(d, s[u], s[u + 1], s[u + 2], l === 4 ? s[u + 3] : 255), u += l, d++;
    return { width: i, height: r, pixels: c };
  }
  for (; d < f && u < s.length; ) {
    const _ = s[u++], m = (_ & 127) + 1;
    if (_ & 128) {
      const p = s[u], E = s[u + 1], y = s[u + 2], x = l === 4 ? s[u + 3] : 255;
      u += l;
      for (let w = 0; w < m && d < f; w++) g(d++, p, E, y, x);
    } else
      for (let p = 0; p < m && d < f; p++)
        g(d++, s[u], s[u + 1], s[u + 2], l === 4 ? s[u + 3] : 255), u += l;
  }
  return { width: i, height: r, pixels: c };
}
function Vp(s, t, e) {
  return new Ai(Hp(s, t, e), t, e, 1023);
}
function Hp(s, t, e) {
  const n = t * 4, i = new Uint8Array(s.length);
  for (let r = 0; r < e; r++)
    i.set(s.subarray(r * n, r * n + n), (e - 1 - r) * n);
  return i;
}
const Qn = {
  "+x": "ft",
  "-x": "bk",
  "+y": "lf",
  "-y": "rt",
  "+z": "up",
  "-z": "dn"
}, Wp = [
  Qn["+x"],
  Qn["-x"],
  Qn["+z"],
  Qn["-z"],
  Qn["-y"],
  Qn["+y"]
], rr = 8e3;
async function Xp(s, t) {
  const e = {};
  return await Promise.all(
    ["rt", "lf", "ft", "bk", "up", "dn"].map(async (n) => {
      for (const i of ["tga", "bmp"])
        try {
          const r = await fetch(`${s}/env/${t}${n}.${i}`);
          if (!r.ok) continue;
          e[n] = new Uint8Array(await r.arrayBuffer());
          return;
        } catch {
        }
    })
  ), Object.keys(e).length === 6 ? e : null;
}
function qp(s) {
  const t = [], e = [];
  for (const i of Wp) {
    const r = s[i];
    if (!r) return null;
    let a;
    try {
      a = Gp(r);
    } catch {
      return null;
    }
    const o = Vp(a.pixels, a.width, a.height);
    o.colorSpace = he, o.minFilter = 1006, o.magFilter = 1006, o.wrapS = 1001, o.wrapT = 1001, o.needsUpdate = !0, e.push(o), t.push(
      new Pi({
        map: o,
        side: 1,
        depthWrite: !1,
        fog: !1
      })
    );
  }
  const n = new ge(new li(rr, rr, rr), t);
  return n.name = "skybox", n.renderOrder = -1, n.frustumCulled = !1, {
    mesh: n,
    dispose() {
      n.geometry.dispose();
      for (const i of t) i.dispose();
      for (const i of e) i.dispose();
    }
  };
}
const Yp = 12, $p = 16, Kp = -0.6, Zp = 0.6;
function Jp(s, t, e) {
  let n = t - s;
  for (; n > Math.PI; ) n -= Math.PI * 2;
  for (; n < -Math.PI; ) n += Math.PI * 2;
  return s + n * e;
}
class jp {
  camera;
  mode = "eye";
  /** Chase distance in world units. GoldSrc `chase_back` defaults to 100. */
  distance = 100;
  /** Extra world-up on the chase camera. GoldSrc `chase_up` is 16. */
  shoulderHeight = 8;
  /** Extra orbit applied on top of the player's own yaw, in radians. */
  orbitYaw = 0;
  /** Extra pitch on top of the player's aim. Zero matches the engine. */
  orbitPitch = 0;
  /** Smoothing factor for chase motion; 1 disables smoothing. */
  smoothing = 0.28;
  /**
   * First-person follow time constant in seconds. Smaller = snappier.
   * ~80 ms eases tick-sampled motion without feeling drunk.
   */
  eyeTau = 0.08;
  /** Free-camera state. */
  freePosition = new C();
  freeYaw = 0;
  freePitch = 0;
  freeSpeed = 600;
  /** Keeps the chase camera out of walls; set by the viewer once a map loads. */
  lineOfSight = null;
  smoothedTarget = new C();
  desired = new C();
  pivot = new C();
  smoothedYaw = 0;
  smoothedPitch = 0;
  initialised = !1;
  hasFramed = !1;
  /** Whether the rig has ever framed a player, and so has a pose worth keeping. */
  get framed() {
    return this.hasFramed;
  }
  constructor(t) {
    this.camera = new Pe(75, t, 4, 12e3);
  }
  resize(t) {
    this.camera.aspect = t, this.camera.updateProjectionMatrix();
  }
  /**
   * Drops the smoothing history so the next update snaps to its subject.
   * Used when the camera changes player: interpolating across the map would
   * fly the view through every wall in between.
   */
  reframe() {
    this.initialised = !1;
  }
  /** Places the free camera where the chase camera currently is. */
  detach() {
    this.freePosition.copy(this.camera.position);
    const t = new C();
    this.camera.getWorldDirection(t), this.freeYaw = Math.atan2(-t.x, -t.z), this.freePitch = Math.asin(ce.clamp(t.y, -1, 1));
  }
  /** Moves the free camera along its own axes. `delta` is in seconds. */
  moveFree(t, e, n, i, r) {
    const a = this.freeSpeed * i * (r ? 3 : 1), o = Math.sin(this.freeYaw), l = Math.cos(this.freeYaw), c = Math.cos(this.freePitch);
    this.freePosition.x += (-o * c * t + l * e) * a, this.freePosition.z += (-l * c * t - o * e) * a, this.freePosition.y += (Math.sin(this.freePitch) * t + n) * a;
  }
  lookFree(t, e) {
    this.freeYaw -= t, this.freePitch = ce.clamp(this.freePitch - e, -Math.PI / 2 + 0.01, Math.PI / 2 - 0.01);
  }
  orbit(t, e) {
    this.orbitYaw -= t, this.orbitPitch = ce.clamp(this.orbitPitch - e, Kp, Zp);
  }
  zoom(t) {
    this.distance = ce.clamp(this.distance * (1 + t), 30, 900);
  }
  update(t, e = !1, n = 1 / 60) {
    if (this.mode === "free") {
      this.camera.position.copy(this.freePosition), this.camera.rotation.set(0, 0, 0, "YXZ"), this.camera.rotateY(this.freeYaw), this.camera.rotateX(this.freePitch);
      return;
    }
    if (!t) {
      if (this.hasFramed) return;
      this.camera.position.copy(this.freePosition), this.camera.rotation.set(0, 0, 0, "YXZ"), this.camera.rotateY(this.freeYaw), this.camera.rotateX(this.freePitch);
      return;
    }
    if (this.hasFramed = !0, this.mode === "eye") {
      this.pivot.copy(t.position), this.pivot.y += qa;
      const l = ce.degToRad(t.yaw) - Math.PI / 2, c = ce.degToRad(-t.pitch), h = this.initialised && this.smoothedTarget.distanceTo(this.pivot) > 180;
      if (!this.initialised || e || h)
        this.smoothedTarget.copy(this.pivot), this.smoothedYaw = l, this.smoothedPitch = c, this.initialised = !0;
      else {
        const u = 1 - Math.exp(-Math.max(n, 0) / this.eyeTau);
        this.smoothedTarget.lerp(this.pivot, u), this.smoothedYaw = Jp(this.smoothedYaw, l, u), this.smoothedPitch += (c - this.smoothedPitch) * u;
      }
      this.camera.position.copy(this.smoothedTarget), this.camera.rotation.set(0, 0, 0, "YXZ"), this.camera.rotateY(this.smoothedYaw), this.camera.rotateX(this.smoothedPitch);
      return;
    }
    !this.initialised || e ? (this.smoothedTarget.copy(t.position), this.initialised = !0) : this.smoothedTarget.lerp(t.position, this.smoothing);
    const i = ce.degToRad(t.yaw) - Math.PI / 2 + this.orbitYaw, r = ce.degToRad(-t.pitch) + this.orbitPitch - 0.12, a = Math.sin(i), o = Math.cos(i);
    if (this.pivot.copy(this.smoothedTarget), this.pivot.y += qa + this.shoulderHeight, this.desired.set(
      this.pivot.x + a * this.distance,
      this.pivot.y,
      this.pivot.z + o * this.distance
    ), this.lineOfSight) {
      this.pivot.x = this.smoothedTarget.x, this.pivot.z = this.smoothedTarget.z;
      const l = this.lineOfSight(this.pivot, this.desired);
      if (l < 1) {
        const c = this.desired.x - this.pivot.x, h = this.desired.z - this.pivot.z, u = Math.hypot(c, h), d = Math.max(u * l - Yp, $p), f = u > 0 ? Math.min(d / u, 1) : 0;
        this.desired.x = this.pivot.x + c * f, this.desired.z = this.pivot.z + h * f;
      }
    }
    this.camera.position.copy(this.desired), this.camera.rotation.set(0, 0, 0, "YXZ"), this.camera.rotateY(i), this.camera.rotateX(r);
  }
}
const Qp = {
  1: 0,
  // X
  2: 1,
  // Y
  4: 2,
  // Z
  8: 3,
  // XR
  16: 4,
  // YR
  32: 5
  // ZR
}, tm = 32, Wo = 64;
function em(s) {
  const t = new de(s), e = t.strFixed(4);
  if (e !== "IDST")
    throw new Error(`Not a studio model (magic "${e}")`);
  const n = t.i32();
  if (n !== 10)
    throw new Error(`Unsupported studio model version ${n} (expected 10)`);
  const i = t.strFixed(64);
  t.skip(4), t.skip(60), t.skip(4);
  const r = t.i32(), a = t.i32(), o = t.i32(), l = t.i32();
  t.skip(8);
  const c = t.i32(), h = t.i32();
  t.skip(8);
  const u = t.i32(), d = t.i32();
  t.skip(4);
  const f = t.i32(), g = t.i32(), _ = t.i32(), m = t.i32(), p = t.i32(), E = new DataView(s.buffer, s.byteOffset, s.byteLength), y = E.getInt32(212, !0), x = E.getInt32(216, !0), w = [];
  if (y >= 0 && y <= 32 && x >= 0 && x + y * 88 <= s.length)
    for (let O = 0; O < y; O++) {
      const I = x + O * 88, z = E.getInt32(I + 36, !0), W = [E.getFloat32(I + 40, !0), E.getFloat32(I + 44, !0), E.getFloat32(I + 48, !0)];
      z >= 0 && z < r && W.every(Number.isFinite) && w.push({ bone: z, origin: W });
    }
  const T = [];
  for (let O = 0; O < o; O++) {
    const I = new de(s, l + O * 24), z = I.i32(), W = I.i32(), G = I.f32(), Y = I.f32();
    I.skip(4);
    const B = I.i32();
    T.push({ bone: z, type: W, start: G, end: Y, index: B });
  }
  const R = [];
  for (let O = 0; O < r; O++) {
    const I = new de(s, a + O * 112), z = I.strFixed(32), W = I.i32();
    I.skip(4), I.skip(24);
    const G = [I.f32(), I.f32(), I.f32(), I.f32(), I.f32(), I.f32()], Y = [I.f32(), I.f32(), I.f32(), I.f32(), I.f32(), I.f32()];
    R.push({ name: z, parent: W, value: G, scale: Y });
  }
  const P = [];
  for (let O = 0; O < c; O++) {
    const I = new de(s, h + O * 176), z = I.strFixed(32), W = I.f32(), G = I.i32();
    I.skip(8), I.skip(8);
    const Y = I.i32();
    I.skip(8), I.skip(8);
    const B = I.vec3();
    I.skip(8), I.skip(24);
    const et = I.i32(), Z = I.i32();
    I.skip(8);
    const ft = I.f32();
    I.skip(4);
    const At = I.f32();
    P.push({
      label: z,
      fps: W,
      flags: G,
      frameCount: Y,
      animOffset: Z,
      blendCount: et,
      blendStart: ft,
      blendEnd: At,
      linearMovement: B
    });
  }
  const b = [];
  for (let O = 0; O < m; O++) {
    const I = new de(s, p + O * 76), z = I.strFixed(64), W = I.i32(), G = I.i32(), Y = I.i32(), B = [];
    for (let et = 0; et < W; et++) {
      const Z = new de(s, Y + et * 112), ft = Z.strFixed(64);
      Z.skip(4), Z.skip(4);
      const At = Z.i32(), Ht = Z.i32(), q = Z.i32(), nt = Z.i32(), mt = Z.i32(), it = Z.i32(), St = Z.i32(), bt = Z.i32(), Pt = [];
      for (let Kt = 0; Kt < At; Kt++) {
        const It = new de(s, Ht + Kt * 20);
        It.skip(4);
        const ne = It.i32(), D = It.i32();
        Pt.push({ triangleCommandOffset: ne, skinRef: D });
      }
      B.push({
        name: ft,
        vertexCount: q,
        vertexOffset: mt,
        vertexBoneOffset: nt,
        normalCount: it,
        normalOffset: bt,
        normalBoneOffset: St,
        meshes: Pt
      });
    }
    b.push({ name: z, base: G, models: B });
  }
  const S = [];
  for (let O = 0; O < u; O++) {
    const I = new de(s, d + O * 80), z = I.strFixed(64), W = I.i32(), G = I.i32(), Y = I.i32(), B = I.i32();
    S.push({
      name: z,
      flags: W,
      width: G,
      height: Y,
      pixels: nm(s, B, G, Y, (W & Wo) !== 0)
    });
  }
  const L = [];
  for (let O = 0; O < g; O++) {
    const I = [], z = new de(s, _ + O * f * 2);
    for (let W = 0; W < f; W++) I.push(z.u16());
    L.push(I);
  }
  return L.length === 0 && L.push(S.map((O, I) => I)), { name: i, bones: R, attachments: w, sequences: P, bodyParts: b, boneControllers: T, textures: S, skinFamilies: L, bytes: s };
}
function nm(s, t, e, n, i) {
  const r = new Uint8Array(e * n * 4), a = t + e * n;
  for (let o = 0; o < e * n; o++) {
    const l = s[t + o], c = a + l * 3, h = o * 4;
    if (i && l === 255) {
      r[h] = r[h + 1] = r[h + 2] = r[h + 3] = 0;
      continue;
    }
    r[h] = s[c], r[h + 1] = s[c + 1], r[h + 2] = s[c + 2], r[h + 3] = 255;
  }
  return r;
}
function Ja(s, t, e, n, i) {
  const r = new DataView(s.buffer, s.byteOffset, s.byteLength), a = t + e * 12, o = r.getUint16(a + n * 2, !0);
  if (o === 0) return null;
  let l = a + o, c = i;
  for (let h = 0; h < 1e3; h++) {
    const u = s[l], d = s[l + 1];
    if (d === 0) return null;
    if (d > c) {
      const f = Math.min(c, u - 1);
      return r.getInt16(l + 2 + f * 2, !0);
    }
    c -= d, l += 2 + u * 2;
  }
  return null;
}
const Xo = "ZYX", im = new qe(0, 0, 0, Xo), sm = (s, t, e, n) => n.setFromEuler(im.set(s, t, e, Xo));
function rm(s) {
  const t = em(s), e = new DataView(t.bytes.buffer, t.bytes.byteOffset, t.bytes.byteLength), n = [], i = [], r = [], a = [], o = [], l = [];
  let c = 0;
  const h = t.skinFamilies[0];
  for (const g of t.bodyParts) {
    const _ = g.models[0];
    if (_)
      for (const m of _.meshes) {
        const p = h[m.skinRef] ?? 0, E = t.textures[p], y = E?.width || 1, x = E?.height || 1, w = c;
        let T = m.triangleCommandOffset;
        for (; ; ) {
          const R = e.getInt16(T, !0);
          if (T += 2, R === 0) break;
          const P = R < 0, b = Math.abs(R), S = [];
          for (let O = 0; O < b; O++)
            S.push({
              position: e.getUint16(T, !0),
              normal: e.getUint16(T + 2, !0),
              s: e.getInt16(T + 4, !0),
              t: e.getInt16(T + 6, !0)
            }), T += 8;
          const L = (O, I, z) => {
            for (const W of [O, z, I]) {
              const G = S[W], Y = _.vertexOffset + G.position * 12, B = _.normalOffset + G.normal * 12;
              n.push(
                e.getFloat32(Y, !0),
                e.getFloat32(Y + 4, !0),
                e.getFloat32(Y + 8, !0)
              ), i.push(
                e.getFloat32(B, !0),
                e.getFloat32(B + 4, !0),
                e.getFloat32(B + 8, !0)
              ), r.push(G.s / y, G.t / x);
              const et = t.bytes[_.vertexBoneOffset + G.position];
              a.push(et, 0, 0, 0), o.push(1, 0, 0, 0), c++;
            }
          };
          for (let O = 0; O + 2 < b; O++)
            P ? L(0, O + 1, O + 2) : O % 2 === 0 ? L(O, O + 1, O + 2) : L(O + 1, O, O + 2);
        }
        c > w && l.push({ start: w, count: c - w, textureIndex: p });
      }
  }
  const u = new Ye();
  u.setAttribute("position", new xe(n, 3)), u.setAttribute("normal", new xe(i, 3)), u.setAttribute("uv", new xe(r, 2)), u.setAttribute("skinIndex", new _r(a, 4)), u.setAttribute("skinWeight", new xe(o, 4));
  const d = /* @__PURE__ */ new Map(), f = [];
  for (const g of l) {
    let _ = d.get(g.textureIndex);
    _ === void 0 && (_ = f.length, d.set(g.textureIndex, _), f.push(am(t, g.textureIndex))), u.addGroup(g.start, g.count, _);
  }
  return u.computeBoundingSphere(), {
    mdl: t,
    geometry: u,
    materials: f,
    boneNames: t.bones.map((g, _) => `${g.name || "bone"}_${_}`),
    boneParents: t.bones.map((g) => g.parent)
  };
}
function am(s, t) {
  const e = s.textures[t];
  if (!e) return new Pi({ color: 8947848 });
  const n = new Ai(e.pixels, e.width, e.height, 1023);
  n.wrapS = 1e3, n.wrapT = 1e3, n.minFilter = 1008, n.magFilter = 1006, n.generateMipmaps = !0, n.anisotropy = 4, n.colorSpace = he, n.needsUpdate = !0;
  const i = (e.flags & tm) !== 0;
  return new Co({
    map: n,
    transparent: i,
    blending: i ? 2 : 1,
    alphaTest: (e.flags & Wo) !== 0 ? 0.5 : 0,
    // Both sides, always. Reversing the winding above fixes the bulk of these
    // models, but roughly 30% of a player's triangles still disagree with
    // their own smoothed normals — straps, fingers and other thin geometry —
    // and any of those that culls is a hole in the figure.
    side: 2
  });
}
const om = "Bip01 Spine", ja = [];
class Ri {
  root;
  mesh;
  /**
   * Bones by their raw studio name, so a weapon can ride the player's arm.
   * Deliberately not keyed on `data.boneNames`, which suffixes the index to
   * keep three.js names unique — those indices differ between a 53-bone player
   * and a 13-bone weapon, and matching on them works only by coincidence.
   */
  boneByName = /* @__PURE__ */ new Map();
  bones;
  materials;
  data;
  /** True for bones the upper-body sequence drives. */
  isTorso;
  position = new C();
  quaternion = new Re();
  /** Sequence metadata, so callers can map engine frame numbers onto clips. */
  get sequenceInfo() {
    return this.data.mdl.sequences;
  }
  /** Position of a studio attachment in world/scene space after the current pose. */
  attachmentPosition(t, e) {
    const n = this.data.mdl.attachments[t], i = n && this.bones[n.bone];
    return i ? (this.root.updateWorldMatrix(!0, !0), e.set(...n.origin), i.localToWorld(e), !0) : !1;
  }
  constructor(t) {
    this.data = t;
    const { mdl: e } = t;
    this.bones = e.bones.map(() => new Eo()), e.bones.forEach((r, a) => {
      this.bones[a].name = t.boneNames[a], r.name && this.boneByName.set(r.name, this.bones[a]), r.parent >= 0 && this.bones[r.parent].add(this.bones[a]);
    }), this.isTorso = e.bones.map(() => !1), e.bones.forEach((r, a) => {
      r.name === om ? this.isTorso[a] = !0 : r.parent >= 0 && this.isTorso[r.parent] && (this.isTorso[a] = !0);
    }), this.materials = t.materials.map((r) => r.clone()), this.mesh = new $l(t.geometry, this.materials), this.mesh.frustumCulled = !1;
    const n = this.bones.filter((r, a) => e.bones[a].parent < 0);
    this.root = new Le();
    for (const r of n) this.root.add(r);
    this.root.add(this.mesh), this.applyPose(0, 0, 0, 0);
    const i = this.bones.map(() => new Gt());
    this.mesh.bind(new xr(this.bones, i), new Gt());
  }
  /**
   * Poses the skeleton.
   *
   * @param sequence      upper-body sequence index (aiming, shooting, reloading)
   * @param frame         frame within that sequence
   * @param gaitSequence  lower-body sequence index (idle, walk, run)
   * @param gaitFrame     frame within the gait sequence
   * @param blend         0..1 along the sequence's blend axis; for a player's
   *                      aim sequences this is where they are looking, from
   *                      fully down to fully up
   */
  applyPose(t, e, n, i, r = 0.5, a = ja) {
    const { mdl: o } = this.data, l = o.sequences[t] ?? o.sequences[0], c = o.sequences[n] ?? l;
    for (let h = 0; h < o.bones.length; h++) {
      const u = !this.isTorso[h] && c !== void 0 && n > 0, d = u ? c : l, f = u ? i : e;
      this.poseBone(h, d, f, u ? 0.5 : r, a);
    }
  }
  /**
   * Poses this model by borrowing `host`'s skeleton wherever the bone names
   * agree, which is how GoldSrc draws a weapon in a player's hands.
   *
   * A `p_*.mdl` carries no animation worth the name — one two-frame `idle` —
   * because it is not animated independently. Its bones are a copy of the
   * player's arm chain (`Bip01` → `Pelvis` → `Spine…` → `R Hand`) under the
   * same names, and the engine renders it with the player's bone transforms so
   * the gun tracks the hand through every reload and stumble. Bones the player
   * does not have — a muzzle `flash` locator, say — keep the weapon's own pose.
   *
   * Local transforms are copied rather than world matrices: the shared chain
   * has the same parents in the same order, so the world result is identical
   * and there is nothing to decompose.
   */
  followSkeleton(t) {
    const { mdl: e } = this.data, n = e.sequences[0];
    for (let i = 0; i < e.bones.length; i++) {
      const r = t.boneByName.get(e.bones[i].name);
      r ? (this.bones[i].position.copy(r.position), this.bones[i].quaternion.copy(r.quaternion)) : this.poseBone(i, n, 0, 0.5, ja);
    }
  }
  poseBone(t, e, n, i, r) {
    const a = this.data.mdl.bones[t], o = this.bones[t], l = this.data.mdl.bytes, c = this.data.mdl.bones.length, h = e ? e.frameCount - 1 : 0, u = Math.min(Math.max(Math.floor(n), 0), h), d = Math.min(u + 1, h), f = Math.min(Math.max(n - u, 0), 1), g = e ? Math.max(e.blendCount, 1) : 1, _ = Math.min(Math.max(i, 0), 1) * (g - 1), m = Math.floor(_), p = Math.min(m + 1, g - 1), E = _ - m, y = (w, T) => {
      const R = Ja(l, w, t, T, u);
      if (R === null) return null;
      if (d === u) return R;
      const P = Ja(l, w, t, T, d) ?? R;
      return R + (P - R) * f;
    }, x = [0, 0, 0, 0, 0, 0];
    for (let w = 0; w < 6; w++) {
      let T = a.value[w];
      if (e && e.frameCount > 0) {
        const R = e.animOffset + m * c * 12, P = y(R, w);
        if (P !== null) {
          let b = P;
          if (p !== m) {
            const S = e.animOffset + p * c * 12, L = y(S, w) ?? P;
            b = P + (L - P) * E;
          }
          T += b * a.scale[w];
        }
      }
      x[w] = T;
    }
    for (const w of this.data.mdl.boneControllers) {
      if (w.bone !== t) continue;
      const T = Qp[w.type];
      if (T === void 0) continue;
      const R = r[w.index];
      if (R === void 0) continue;
      const P = w.start + (w.end - w.start) * Math.min(Math.max(R, 0), 1);
      x[T] += T >= 3 ? ce.degToRad(P) : P;
    }
    this.position.set(x[0], x[1], x[2]), sm(x[3], x[4], x[5], this.quaternion), o.position.copy(this.position), o.quaternion.copy(this.quaternion);
  }
  /** Sets the light this model sits in; GoldSrc lights studio models by point. */
  setLight(t) {
    for (const e of this.materials) {
      const n = e;
      n.color && n.color.copy(t);
    }
  }
  dispose() {
    this.mesh.skeleton?.dispose();
    for (const t of this.materials) t.dispose();
  }
}
const ar = 0.6, cs = /* @__PURE__ */ new Set(["death1", "death2", "death3", "head", "gutshot", "back", "forward", "left", "right", "crouch_die"]), Ke = {
  [an]: 15099964,
  [_n]: 5216982,
  0: 11184810
}, qo = new Re().setFromAxisAngle(new C(1, 0, 0), -Math.PI / 2), Yo = new C(0, 0, 1), fs = new Re(), lm = /* @__PURE__ */ new Set(["terror", "leet", "arctic", "guerilla"]), cm = 82, hm = 0.022, um = 9000, Qa = 12, dm = 8;
function rn(s, t, e, n = !1) {
  const i = s.track, r = i.indexAt(t);
  if (e.present = !1, e.stale = !1, e.sampleTime = -1, r < 0 || i.count === 0) return e;
  const a = i.times[r];
  if (t - a > ar && !n) return e;
  e.stale = t - a > ar;
  const o = r * Qs;
  let l = !e.stale && r + 1 < i.count;
  if (l) {
    const E = i.times[r + 1] - a, y = (r + 1) * Qs, x = i.data[y + Pn] - i.data[o + Pn], w = i.data[y + Ln] - i.data[o + Ln], T = i.data[y + Ti] - i.data[o + Ti];
    (E <= 0 || E > ar || Math.hypot(x, w, T) > 48 + 1e3 * E) && (l = !1);
  }
  const h = (l ? i.times[r + 1] : a) - a, u = l && h > 1e-6 ? Math.min((t - a) / h, 1) : 0, d = (r + 1) * Qs, f = (E) => {
    const y = i.data[o + E];
    return l ? y + (i.data[d + E] - y) * u : y;
  }, g = f(Pn), _ = f(Ln), m = f(Ti);
  if (vn(g, _, m, e.position), e.pitch = or(
    i.data[o + tr],
    l ? i.data[d + tr] : i.data[o + tr],
    u,
    360
  ), e.yaw = or(
    i.data[o + er],
    l ? i.data[d + er] : i.data[o + er],
    u,
    360
  ), l && h > 1e-6) {
    const E = i.data[d + Pn] - i.data[o + Pn], y = i.data[d + Ln] - i.data[o + Ln];
    e.speed = Math.hypot(E, y) / h, e.moveYaw = e.speed > 1e-3 ? ce.radToDeg(Math.atan2(y, E)) : e.yaw;
  } else
    e.speed = 0, e.moveYaw = e.yaw;
  e.sequence = i.data[o + nr];
  const p = !l || i.data[d + nr] === i.data[o + nr];
  return e.frame = p ? or(i.data[o + rs], l ? i.data[d + rs] : i.data[o + rs], u, 256) : i.data[o + rs], e.gaitSequence = i.data[o + sp], e.modelIndex = i.data[o + ap], e.weaponModelIndex = i.data[o + rp], e.sampleTime = a, e.present = !0, e;
}
function to(s, t) {
  return (t - s + 540) % 360 - 180;
}
function or(s, t, e, n) {
  const i = n / 2, r = (t - s + i + n) % n - i;
  return s + r * e;
}
function gn() {
  return {
    present: !1,
    stale: !1,
    sampleTime: -1,
    position: new C(),
    pitch: 0,
    yaw: 0,
    speed: 0,
    moveYaw: 0,
    sequence: 0,
    frame: 0,
    gaitSequence: 0,
    modelIndex: 0,
    weaponModelIndex: 0
  };
}
class $o {
  cache = /* @__PURE__ */ new Map();
  baseUrl;
  constructor(t) {
    this.baseUrl = t;
  }
  load(t) {
    let e = this.cache.get(t);
    return e || (e = fetch(`${this.baseUrl}/${t}`).then((n) => n.ok ? n.arrayBuffer() : Promise.reject(new Error(String(n.status)))).then((n) => rm(new Uint8Array(n))).catch((n) => (console.warn(`Could not load model ${t}:`, n.message), null)), this.cache.set(t, e)), e;
  }
}
class fm {
  constructor(t, e) {
    this.corpse = t, this.root.add(this.body), this.root.visible = !1, e.load(t.model).then((n) => {
      !n || this.disposed || (this.instance = new Ri(n), this.body.add(this.instance.root), this.lastPoseIndex >= 0 && this.applyPose(this.lastPoseIndex));
    });
  }
  root = new Le();
  body = new Le();
  instance = null;
  disposed = !1;
  lastPoseIndex = -1;
  applyPose(t) {
    const e = this.corpse.poses[t];
    if (!e || (vn(...e.pos, this.root.position), fs.setFromAxisAngle(Yo, ce.degToRad(e.yaw)), this.body.quaternion.copy(qo).multiply(fs), !this.instance || !this.instance.sequenceInfo.length)) return;
    const n = Math.max(0, Math.min(Math.round(e.sequence), this.instance.sequenceInfo.length - 1)), i = this.instance.sequenceInfo[n]?.frameCount ?? 1;
    this.instance.applyPose(n, e.frame / 255 * Math.max(0, i - 1), 0, 0, 0.5);
  }
  update(t) {
    if (this.root.visible = t >= this.corpse.start && (this.corpse.end === null || t < this.corpse.end), !this.root.visible) return;
    const e = this.corpse.poses;
    let n = 0, i = e.length - 1, r = -1;
    for (; n <= i; ) {
      const a = n + i >>> 1;
      e[a].t <= t ? (r = a, n = a + 1) : i = a - 1;
    }
    r !== this.lastPoseIndex && r >= 0 && (this.lastPoseIndex = r, this.applyPose(r));
  }
  dispose() {
    this.disposed = !0, this.instance?.dispose(), this.instance = null;
  }
}
class pm {
  /** Positioned, never rotated — so the name tag stays overhead. */
  root = new Le();
  /** Carries the Quake-to-scene rotation and the player's yaw. */
  body = new Le();
  instance = null;
  currentModelPath = "";
  weapon = null;
  currentWeaponPath = "";
  label;
  /** Canvas size of the tag, in pixels, for the constant-size maths. */
  labelPixels;
  /** Accumulated walk-cycle phase, advanced by the ground the player covers. */
  gaitPhase = 0;
  /** Direction the body faces, which lags the view while moving. */
  gaitYaw = 0;
  /** Bone-controller dials, slots 0..3 being the torso twist. */
  controllers = [0.5, 0.5, 0.5, 0.5];
  fallback;
  player;
  library;
  replay;
  /** Deaths for this slot, in time order (safe across seek and repeated deaths). */
  deaths;
  /** True while this actor is drawn as a body on the ground (markers hook). */
  lying = !1;
  deathHeadshot = !1;
  /** Round-end markers, ascending — corpses are deleted when the round restarts. */
  roundEnds;
  /** Generic death clip used when the track never recorded the fall. */
  genericDeathSequence = null;
  constructor(t, e, n) {
    this.player = t, this.library = e, this.replay = n, this.roundEnds = n.rounds.map((i) => i.time), this.deaths = n.kills.filter((i) => i.victimSlot != null ? i.victimSlot === t.slot : i.victim === t.name).map((i) => ({ time: i.time, headshot: i.headshot })), this.root.add(this.body), this.label = mm(t.name, Ke[t.team] ?? Ke[0]), this.labelPixels = { width: this.label.scale.x, height: this.label.scale.y }, this.label.position.set(0, cm, 0), this.root.add(this.label), this.fallback = new ge(
      new Tr(14, 34, 4, 8),
      new Co({ color: Ke[t.team] ?? Ke[0] })
    ), this.root.add(this.fallback), this.root.visible = !1;
  }
  /**
   * The model named in the player's connect-time userinfo.
   *
   * Used when the entity's `modelindex` has not arrived yet, which happens for
   * anyone still unassigned at the start of a round. Without it they spend
   * that time as a coloured capsule.
   */
  userinfoModel() {
    const t = this.player.model;
    return t ? `models/player/${t}/${t}.mdl` : null;
  }
  /** Team at `time`, preferring the model actually worn in that frame. */
  teamAtTime(t, e) {
    const n = this.replay.models.get(e);
    if (n) {
      const i = n.split("/").slice(-2, -1)[0];
      if (i) return lm.has(i) ? an : _n;
    }
    return Ho(this.player, t);
  }
  /** Latest relevant death, or null after recorded evidence of respawn/revive. */
  deathAt(t) {
    let e = null;
    for (const c of this.deaths) {
      if (c.time > t) break;
      e = c;
    }
    for (const c of this.replay.hud.corpses ?? []) {
      if (c.t > t) break;
      c.slot === this.player.slot && (!e || c.t > e.time) && (e = { time: c.t, headshot: !1 });
    }
    let n = null;
    for (const c of this.replay.hud.playerStatus ?? []) {
      if (c.t > t) break;
      c.slot === this.player.slot && (n = c);
    }
    if (n && n.flags & 1 && (!e || n.t > e.time) && (e = { time: n.t, headshot: !1 }), !e || n && n.t >= e.time && !(n.flags & 1) || (this.replay.hud.solidEvents ?? []).some((c) => c.slot === this.player.slot && c.t > e.time && c.t <= t && c.solid === 3)) return null;
    const r = this.roundEnds.find((c) => c > e.time && c <= t);
    if (r !== void 0 && t >= r + 3 && !(n && n.t >= e.time && n.flags & 1)) return null;
    const a = this.player.track, o = a.indexAt(e.time), l = a.indexAt(t);
    if (o >= 0 && l >= 0 && a.times[l] > e.time + 1) {
      const c = a.valueAt(l, Pn) - a.valueAt(o, Pn), h = a.valueAt(l, Ln) - a.valueAt(o, Ln), u = a.valueAt(l, Ti) - a.valueAt(o, Ti);
      if (Math.hypot(c, h, u) > 64) return null;
    }
    return e;
  }
  update(t, e, n) {
    const i = this.deathAt(n), r = [...this.deaths].reverse().find((d) => d.time <= n), a = r && this.roundEnds.find((d) => d > r.time && d <= n - 3), o = (this.replay.hud.playerStatus ?? []).filter((d) => d.slot === this.player.slot && d.t <= n).at(-1);
    if (!i && r && o && !(o.flags & 1) && o.t > r.time && t.sampleTime < o.t) {
      this.lying = !1, this.root.visible = !1;
      return;
    }
    if (!i && a !== void 0 && a !== null && t.sampleTime <= a) {
      this.lying = !1, this.root.visible = !1;
      return;
    }
    const l = this.isDeathPose(t);
    if (this.lying = !!i || l, i) {
      const d = rn(this.player, i.time, gn(), !0);
      d.present && Object.assign(t, d);
      const f = (this.replay.hud.corpses ?? []).filter((g) => g.slot === this.player.slot && g.t >= i.time && g.t <= n).at(-1);
      this.deathHeadshot = i.headshot, this.genericDeathSequence = null, f ? (vn(...f.pos, t.position), t.yaw = f.yaw, t.sequence = f.sequence, t.present = !0) : this.isDeathPose(t) || (t.sequence = this.genericDeath()), t.frame = 255, t.speed = 0, t.weaponModelIndex = 0;
    } else l && (t.frame = 255, t.speed = 0, t.weaponModelIndex = 0);
    if (this.root.visible = t.present, !t.present) return;
    this.root.position.copy(t.position);
    const c = this.updateGaitYaw(t, e);
    fs.setFromAxisAngle(Yo, ce.degToRad(c)), this.body.quaternion.copy(qo).multiply(fs), this.ensureModel(t.modelIndex);
    const h = this.instance;
    if (!h) return;
    const u = this.studioFrames(h, t);
    this.advanceGait(h, u.gaitSequence, t.speed, e), h.applyPose(
      u.sequence,
      u.frame,
      u.gaitSequence,
      u.gaitFrame,
      u.blend,
      this.controllers
    ), this.ensureWeapon(t.weaponModelIndex), this.weapon?.followSkeleton(h);
  }
  /**
   * Sequence index of a generic death clip for this model, preferring a
   * headshot clip when the kill event says so. Hard-coded indices match the
   * CS 1.6 player models, which all share one layout.
   */
  genericDeath() {
    if (this.genericDeathSequence === null) {
      const t = this.instance?.sequenceInfo ?? [], e = (i) => t.findIndex((r) => r.label === i);
      let n = this.deathHeadshot ? e("head") : -1;
      n < 0 && (n = e("death1")), n < 0 && (n = this.deathHeadshot ? 104 : 101), this.genericDeathSequence = n;
    }
    return this.genericDeathSequence;
  }
  /** True when the pose is sitting inside a death animation. */
  isDeathPose(t) {
    const e = this.sequenceLabel(t);
    return e !== null && cs.has(e.toLowerCase());
  }
  /** Sequence label of the clip the actor is playing, when its model is known. */
  sequenceLabel(t) {
    const e = this.instance;
    if (!e) return null;
    const n = e.sequenceInfo;
    if (n.length === 0) return null;
    const i = Math.max(0, Math.min(Math.round(t.sequence), n.length - 1));
    return n[i]?.label ?? null;
  }
  /**
   * Puts the currently-held weapon in the player's hands. The demo's
   * `weaponmodel` field indexes the precache table and points at a `p_*.mdl`,
   * the third-person model — `w_*.mdl` is the one lying on the ground.
   */
  ensureWeapon(t) {
    const e = this.replay.models.get(t);
    if (!e || !e.includes("/p_")) {
      this.weapon && (this.body.remove(this.weapon.root), this.weapon.dispose(), this.weapon = null), this.currentWeaponPath = "";
      return;
    }
    e !== this.currentWeaponPath && (this.currentWeaponPath = e, this.library.load(e).then((n) => {
      !n || this.currentWeaponPath !== e || (this.weapon && (this.body.remove(this.weapon.root), this.weapon.dispose()), this.weapon = new Ri(n), this.body.add(this.weapon.root));
    }));
  }
  /**
   * Tracks which way the body faces, the way the engine's `StudioProcessGait`
   * does: standing still it snaps to where the player is looking, and once
   * they move it eases round to the direction they are travelling.
   *
   * Also fills the torso controllers with the difference between the two, so
   * models that carry Half-Life's spine dials twist to keep facing the aim.
   */
  updateGaitYaw(t, e) {
    const n = t.speed < Qa ? t.yaw : t.moveYaw, i = to(this.gaitYaw, n);
    this.gaitYaw += i * Math.min(e * dm, 1);
    let r = to(this.gaitYaw, t.yaw);
    r > 120 ? (this.gaitYaw += 180, r -= 180) : r < -120 && (this.gaitYaw -= 180, r += 180);
    const a = Math.min(Math.max(r / 4 + 30, 0), 60) / 60;
    return this.controllers[0] = a, this.controllers[1] = a, this.controllers[2] = a, this.controllers[3] = a, this.gaitYaw;
  }
  /**
   * Advances the walk cycle by the ground actually covered.
   *
   * A gait sequence records how far it carries the model in `linearMovement`,
   * so dividing the distance travelled by it steps the animation exactly in
   * time with the player — walking, running and standing still each read as
   * themselves, and the feet stop sliding over the floor.
   */
  advanceGait(t, e, n, i) {
    const r = t.sequenceInfo[e];
    if (!r || r.frameCount < 2) {
      this.gaitPhase = 0;
      return;
    }
    const a = r.linearMovement?.[0] ?? 0;
    a > 1 ? this.gaitPhase += n * i / a * r.frameCount : n > Qa && (this.gaitPhase += i * r.fps);
  }
  studioFrames(t, e) {
    const n = t.sequenceInfo, i = Math.max(0, Math.min(Math.round(e.sequence), n.length - 1)), r = Math.max(0, Math.min(Math.round(e.gaitSequence), n.length - 1)), a = n[i]?.frameCount ?? 1, o = e.frame / 256 * Math.max(a - 1, 0), l = n[r]?.frameCount ?? 1, c = l > 1 ? (this.gaitPhase % l + l) % l : 0, h = n[i], u = h ? h.blendEnd - h.blendStart : 0, d = u > 0.1 ? Math.min(Math.max((e.pitch - h.blendStart) / u, 0), 1) : 0.5;
    return { sequence: i, frame: o, gaitSequence: r, gaitFrame: c, blend: d };
  }
  ensureModel(t) {
    const e = this.replay.models.get(t) ?? this.userinfoModel();
    !e || e === this.currentModelPath || (this.currentModelPath = e, this.library.load(e).then((n) => {
      !n || this.currentModelPath !== e || (this.instance && (this.body.remove(this.instance.root), this.instance.dispose()), this.instance = new Ri(n), this.body.add(this.instance.root), this.fallback.visible = !1);
    }));
  }
  /**
   * Shows the tag, holding it at a fixed size on screen.
   *
   * A sprite is measured in world units, so its apparent size falls off with
   * distance like everything else. Scaling by the height the view spans at the
   * player's distance cancels that out exactly.
   */
  updateLabel(t, e) {
    const n = t.position.distanceTo(this.root.position);
    if (!e || n > um) {
      this.label.visible = !1;
      return;
    }
    this.label.visible = !0;
    const i = 2 * n * Math.tan(ce.degToRad(t.fov / 2)), r = hm * i / this.labelPixels.height;
    this.label.scale.set(this.labelPixels.width * r, this.labelPixels.height * r, 1);
  }
  /** Tints the model by the light where the player is standing. */
  setLight(t) {
    this.instance?.setLight(t), this.weapon?.setLight(t), this.fallback.material.color.copy(t).multiplyScalar(0.9);
  }
  dispose() {
    this.instance?.dispose(), this.weapon?.dispose(), this.fallback.geometry.dispose(), this.fallback.material.dispose(), this.label.material.map?.dispose(), this.label.material.dispose();
  }
}
function mm(s, t) {
  const n = '600 56px system-ui, -apple-system, "Segoe UI", sans-serif', i = document.createElement("canvas").getContext("2d");
  i.font = n;
  const r = Math.ceil(i.measureText(s).width) + 56, a = 88, o = document.createElement("canvas");
  o.width = r, o.height = a;
  const l = o.getContext("2d");
  l.font = n, l.textBaseline = "middle";
  const c = 24;
  l.fillStyle = "rgba(8, 11, 16, 0.62)", l.beginPath(), l.roundRect(0, 0, r, a, c), l.fill(), l.fillStyle = `#${t.toString(16).padStart(6, "0")}`, l.fillText(s, 28, a / 2);
  const h = new Sr(o);
  h.colorSpace = he, h.minFilter = 1008, h.generateMipmaps = !0, h.anisotropy = 4;
  const u = new ps(new Li({ map: h, transparent: !0 }));
  return u.scale.set(1e-3, 1e-3, 1), u.renderOrder = 10, u;
}
const gm = 180, _m = 4e3, lr = 0.05, vm = 12, xm = 1;
class ym {
  context;
  disposed = !1;
  master;
  /** Mix-bus tap for MediaRecorder — speakers still get `destination`. */
  captureDest;
  baseUrl;
  /** Decoded samples, and `null` for ones the server named but we cannot serve. */
  buffers = /* @__PURE__ */ new Map();
  pending = /* @__PURE__ */ new Set();
  cues = [];
  /** Index of the next cue to consider; playback is a walk over `cues`. */
  cursor = 0;
  lastTime = 0;
  /** Last emission of each `sample|entity` pair, to collapse retriggers. */
  lastPlayed = /* @__PURE__ */ new Map();
  /** Start of the window the voice cap is counting over, and its tally. */
  voiceWindowAt = 0;
  voices = 0;
  scratch = new C();
  constructor(t) {
    this.baseUrl = t.baseUrl, this.context = new AudioContext(), this.master = this.context.createGain(), this.master.gain.value = t.volume, this.master.connect(this.context.destination);
    let e = null;
    try {
      e = this.context.createMediaStreamDestination(), this.master.connect(e);
    } catch {
      e = null;
    }
    this.captureDest = e;
  }
  /** Audio tracks mixed for recording, or `null` if the browser cannot tap Web Audio. */
  get captureStream() {
    return this.captureDest?.stream ?? null;
  }
  get volume() {
    return this.master.gain.value;
  }
  setVolume(t) {
    this.master.gain.value = Math.max(0, Math.min(t, 1));
  }
  /**
   * Browsers start an `AudioContext` suspended until a gesture, so this has to
   * be called from a real click — the widget's play button.
   */
  resume() {
    !this.disposed && this.context.state === "suspended" && this.context.resume().catch(() => {
    });
  }
  suspend() {
    !this.disposed && this.context.state === "running" && this.context.suspend().catch(() => {
    });
  }
  setReplay(t, e) {
    this.cues = t, this.seek(e);
  }
  /** Re-points the cursor after a jump, without playing the skipped cues. */
  seek(t) {
    this.lastTime = t, this.lastPlayed.clear();
    let e = 0, n = this.cues.length;
    for (; e < n; ) {
      const i = e + n >> 1;
      this.cues[i].time < t ? e = i + 1 : n = i;
    }
    this.cursor = e;
  }
  /**
   * Plays everything between the previous frame and `time`.
   *
   * `positionOf` resolves an entity to where it is right now, since cues
   * attached to a player carry no coordinates of their own.
   */
  update(t, e, n) {
    if (this.context.state !== "running") {
      this.lastTime = t;
      return;
    }
    if (t < this.lastTime || t - this.lastTime > xm) {
      this.seek(t);
      return;
    }
    for (this.updateListener(e); this.cursor < this.cues.length && this.cues[this.cursor].time <= t; ) {
      const i = this.cues[this.cursor++], r = `${i.path}|${i.entity}`, a = this.lastPlayed.get(r);
      a !== void 0 && i.time - a < lr || (this.lastPlayed.set(r, i.time), i.time - this.voiceWindowAt >= lr && (this.voiceWindowAt = i.time, this.voices = 0), !(++this.voices > vm) && this.play(i, n));
    }
    if (this.lastPlayed.size > 512)
      for (const [i, r] of this.lastPlayed)
        t - r > lr && this.lastPlayed.delete(i);
    this.lastTime = t;
  }
  updateListener(t) {
    const e = this.context.listener;
    t.getWorldPosition(this.scratch);
    const { x: n, y: i, z: r } = this.scratch, a = t.getWorldDirection(new C()), o = new C(0, 1, 0).applyQuaternion(t.quaternion);
    e.positionX ? (e.positionX.value = n, e.positionY.value = i, e.positionZ.value = r, e.forwardX.value = a.x, e.forwardY.value = a.y, e.forwardZ.value = a.z, e.upX.value = o.x, e.upY.value = o.y, e.upZ.value = o.z) : (e.setPosition(n, i, r), e.setOrientation(a.x, a.y, a.z, o.x, o.y, o.z));
  }
  play(t, e) {
    const n = this.buffers.get(t.path);
    if (n === void 0) {
      this.load(t.path);
      return;
    }
    if (n === null) return;
    const i = t.origin ? vn(t.origin[0], t.origin[1], t.origin[2], new C()) : e(t.entity), r = this.context.createBufferSource();
    r.buffer = n, r.playbackRate.value = t.pitch;
    const a = this.context.createGain();
    if (a.gain.value = t.volume, i) {
      const o = this.context.createPanner();
      o.panningModel = "equalpower", o.distanceModel = "inverse", o.refDistance = gm, o.maxDistance = _m, o.positionX ? (o.positionX.value = i.x, o.positionY.value = i.y, o.positionZ.value = i.z) : o.setPosition(i.x, i.y, i.z), r.connect(a).connect(o).connect(this.master);
    } else
      r.connect(a).connect(this.master);
    r.start();
  }
  async load(t) {
    if (!this.pending.has(t)) {
      this.pending.add(t);
      try {
        const e = await fetch(`${this.baseUrl}/sound/${t}`);
        if (!e.ok) throw new Error(String(e.status));
        this.buffers.set(t, await this.context.decodeAudioData(await e.arrayBuffer()));
      } catch {
        this.buffers.set(t, null);
      } finally {
        this.pending.delete(t);
      }
    }
  }
  dispose() {
    this.disposed || (this.disposed = !0, this.context.state !== "closed" && this.context.close().catch(() => {
    }));
  }
}
const Sm = 1347634249;
function Mm(s) {
  const t = new DataView(s.buffer, s.byteOffset, s.byteLength);
  if (s.length < 44 || t.getUint32(0, !0) !== Sm)
    throw new Error("Not a GoldSrc sprite (bad magic)");
  const e = t.getInt32(4, !0);
  if (e !== 2) throw new Error(`Unsupported sprite version ${e}`);
  const n = t.getInt32(12, !0), i = t.getInt32(28, !0);
  let r = 40;
  const a = t.getUint16(r, !0);
  r += 2;
  const o = new Uint8Array(a * 3);
  o.set(s.subarray(r, r + a * 3)), r += a * 3;
  const l = [];
  for (let u = 0; u < i; u++) {
    const d = t.getInt32(r, !0);
    if (r += 4, d === 1) {
      const g = t.getInt32(r, !0);
      r += 4;
      const _ = [];
      for (let m = 0; m < g; m++)
        _.push(t.getFloat32(r, !0)), r += 4;
      for (let m = 0; m < g; m++) {
        const p = eo(t, s, r);
        r = p.next, l.push({ width: p.width, height: p.height, pixels: p.pixels, intervals: _ });
      }
      continue;
    }
    const f = eo(t, s, r);
    r = f.next, l.push({ width: f.width, height: f.height, pixels: f.pixels, intervals: null });
  }
  const c = l.map((u) => ({
    width: u.width,
    height: u.height,
    texture: Em(u, o, n)
  })), h = l.every((u) => u.intervals !== null) ? l.map((u) => u.intervals[0] || 0.1) : null;
  return { frames: c, texFormat: n, intervals: h };
}
function eo(s, t, e) {
  const n = s.getInt32(e + 8, !0), i = s.getInt32(e + 12, !0), r = t.subarray(e + 16, e + 16 + n * i);
  return { width: n, height: i, pixels: r, next: e + 16 + n * i };
}
function Em(s, t, e) {
  const n = document.createElement("canvas");
  n.width = Math.max(1, s.width), n.height = Math.max(1, s.height);
  const i = n.getContext("2d"), r = i.createImageData(n.width, n.height), a = r.data;
  for (let l = 0; l < s.width * s.height; l++) {
    const c = s.pixels[l], h = t[c * 3], u = t[c * 3 + 1], d = t[c * 3 + 2];
    let f = 255;
    (e === 1 || e === 2 || e === 3) && (f = Math.max(h, u, d), e === 3 && (f = f > 110 ? 255 : 0)), a[l * 4] = h, a[l * 4 + 1] = u, a[l * 4 + 2] = d, a[l * 4 + 3] = f;
  }
  i.putImageData(r, 0, 0);
  const o = new Sr(n);
  return o.colorSpace = he, o.minFilter = 1006, o.magFilter = 1006, o.generateMipmaps = !1, o;
}
const no = /* @__PURE__ */ new Map();
function mn(s, t) {
  const e = `${s}/${t}`;
  let n = no.get(e);
  return n || (n = fetch(`${s}/${t}`).then((i) => i.ok ? i.arrayBuffer() : Promise.reject(new Error(String(i.status)))).then((i) => Mm(new Uint8Array(i))).catch((i) => (console.warn(`Could not load sprite ${t}:`, i instanceof Error ? i.message : i), null)), no.set(e, n)), n;
}
const bm = 0.6, Tm = new Re().setFromAxisAngle(new C(1, 0, 0), -Math.PI / 2), wm = new C(0, 0, 1), Am = new C(0, 1, 0), Rm = new C(1, 0, 0), io = new Re(), so = new Re(), ro = new Re(), ao = new Re(), Cm = 1, Pm = 2;
function Ko() {
  const t = document.createElement("canvas");
  t.width = 64, t.height = 64;
  const e = t.getContext("2d"), n = 64 / 2;
  e.clearRect(0, 0, 64, 64);
  const i = e.createRadialGradient(n, n, 1, n, n, 15);
  i.addColorStop(0, "rgba(255, 255, 255, 1)"), i.addColorStop(0.35, "rgba(255, 226, 130, 0.95)"), i.addColorStop(1, "rgba(255, 180, 60, 0)"), e.fillStyle = i, e.fillRect(0, 0, 64, 64), e.strokeStyle = "rgba(255, 244, 190, 0.9)", e.lineCap = "round", e.shadowColor = "rgba(255, 220, 120, 0.9)", e.shadowBlur = 6;
  for (const [a, o, l] of [[1, 0.28, 26], [-1, 0.28, 26], [0.28, 1, 26], [0.28, -1, 26]])
    e.lineWidth = 4.5, e.beginPath(), e.moveTo(n - a * l, n - o * l), e.lineTo(n + a * l, n + o * l), e.stroke();
  const r = new Sr(t);
  return r.colorSpace = he, r;
}
class Lm {
  scene;
  texture;
  actives = [];
  constructor(t) {
    this.scene = t, this.texture = Ko();
  }
  spawn(t, e, n = 1) {
    const i = new Li({
      map: this.texture,
      blending: 2,
      depthWrite: !1,
      depthTest: !1,
      transparent: !0,
      opacity: 1
    }), r = new ps(i);
    r.position.copy(t), r.renderOrder = 20;
    const a = 15 * n;
    r.scale.set(a, a, 1), this.scene.add(r);
    const o = new ur(16761707, 55, 150, 2);
    o.position.copy(t), this.scene.add(o), this.actives.push({ sprite: r, light: o, start: e, life: 0.09, baseScale: a });
  }
  update(t) {
    for (let e = this.actives.length - 1; e >= 0; e--) {
      const n = this.actives[e], i = Math.max(0, t - n.start);
      if (i >= n.life) {
        this.scene.remove(n.sprite), n.sprite.material.dispose(), n.light && this.scene.remove(n.light), this.actives.splice(e, 1);
        continue;
      }
      const r = 1 - i / n.life;
      n.sprite.material.opacity = r;
      const a = 1 + i * 6;
      n.sprite.scale.set(n.baseScale * a, n.baseScale * a, 1), n.light && (n.light.intensity = 55 * r);
    }
  }
  seek() {
    for (const t of this.actives)
      this.scene.remove(t.sprite), t.sprite.material.dispose(), t.light && this.scene.remove(t.light);
    this.actives.length = 0;
  }
  dispose() {
    this.seek(), this.texture.dispose();
  }
}
class Im {
  scene;
  baseUrl;
  effects;
  pointer = 0;
  actives = [];
  actors = [];
  plantedBomb = null;
  bombEvents;
  /** Flashbang detonations, in time order — read by the whiteout pass. */
  flashes = [];
  flashEstimates = /* @__PURE__ */ new Map();
  /** Round boundaries; mass entity unload around them must not read as a flash. */
  roundTimes = [];
  /** Live smoke clouds, so the first `createsmoke` of a cloud scatters the gas burst. */
  cloudSeeds = [];
  lastTime = -1;
  scratch = new C();
  muzzles;
  muzzlePointer = 0;
  muzzleFlashes;
  getShooterPose;
  forward = new C();
  constructor(t, e, n, i, r) {
    this.scene = t, this.baseUrl = n, this.effects = i.effects, this.roundTimes = i.rounds.map((o) => o.time), this.bombEvents = i.hud.bombEvents ?? [];
    const a = this.bombEvents.filter((o) => o.kind === "planted" && o.pos);
    if (a.length) {
      const o = new zo(Rr);
      for (const l of a) {
        const [c, h, u] = l.pos;
        o.push(l.t, [c, h, u - 18, 0, 0, 0]);
      }
      this.plantedBomb = new oo({ entityIndex: -1, modelPath: "models/w_c4.mdl", track: o }, e), t.add(this.plantedBomb.root);
    }
    for (const o of i.sounds)
      /^weapons\/flashbang-[12]\.wav$/i.test(o.path) && o.origin && this.flashes.push({ time: o.time, position: vn(...o.origin) });
    this.muzzles = i.muzzles ?? [], this.muzzleFlashes = new Lm(t), this.getShooterPose = r ?? null;
    for (const o of i.entities) {
      const l = new oo(o, e);
      this.actors.push(l), this.scene.add(l.root);
    }
  }
  /**
   * Points the spawn cursor at `time`, dropping anything from before it.
   *
   * Seeking backwards fires the effects again as playback crosses them;
   * seeking forwards does not replay what was skipped — the world simply
   * catches up at the new position.
   */
  seek(t) {
    if (!(this.lastTime >= 0 && Math.abs(t - this.lastTime) <= 1)) {
      this.lastTime = t;
      for (const e of this.actives) this.removeEffect(e);
      this.actives = [], this.pointer = this.effects.findIndex((e) => e.time >= t), this.pointer < 0 && (this.pointer = this.effects.length), this.muzzlePointer = this.muzzles.findIndex((e) => e.time >= t), this.muzzlePointer < 0 && (this.muzzlePointer = this.muzzles.length), this.muzzleFlashes.seek(), this.cloudSeeds.length = 0;
    }
  }
  update(t, e) {
    for (this.lastTime >= 0 && Math.abs(t - this.lastTime) > 1 && this.seek(t), this.lastTime = t; this.pointer < this.effects.length && this.effects[this.pointer].time <= t; )
      this.spawn(this.effects[this.pointer]), this.pointer++;
    if (this.getShooterPose)
      for (; this.muzzlePointer < this.muzzles.length && this.muzzles[this.muzzlePointer].time <= t; ) {
        const i = this.muzzles[this.muzzlePointer];
        this.muzzlePointer++;
        const r = this.getShooterPose(i.entity, t);
        r && (Xa(0, r.yaw, this.forward), this.scratch.copy(r.position).addScaledVector(this.forward, 21), this.scratch.y += 15, this.muzzleFlashes.spawn(this.scratch, t, 1));
      }
    else
      this.muzzlePointer = this.muzzles.length;
    this.muzzleFlashes.update(t);
    for (let i = this.actives.length - 1; i >= 0; i--) {
      const r = this.actives[i], a = Math.max(0, t - r.start);
      if (a >= r.life) {
        this.removeEffect(r), this.actives.splice(i, 1);
        continue;
      }
      r.velocity.y += r.kind === "spark" ? -240 * e : 0, r.position.addScaledVector(r.velocity, e), r.position.y += r.rise * e, r.object.position.copy(r.position);
      const o = r.sprite.frames.length;
      let l = Math.floor(a * r.framesPerSecond);
      r.loop ? l = (l % o + o) % o : l = Math.min(Math.max(l, 0), o - 1);
      const c = r.sprite.frames[l];
      c && (r.object.material.map = c.texture);
      const h = a > r.fadeFrom ? Math.max(0, 1 - (a - r.fadeFrom) / (r.life - r.fadeFrom)) : 1;
      if (r.object.material.opacity = r.opacity * h, r.kind === "glow" && (r.object.material.opacity = r.opacity * (0.55 + 0.45 * Math.sin(a * 9))), r.light) {
        const u = r.kind === "flash" ? 0.45 : 0.65, d = r.kind === "flash" ? 160 : 150;
        r.light.intensity = Math.max(0, d * (1 - a / u));
      }
    }
    const n = this.roundTimes.some((i) => Math.abs(t - i) <= 1.5);
    for (const i of this.actors)
      if (i.update(t, e) && !n && i.modelPath.includes("w_flashbang")) {
        const a = i.lastPosition.clone();
        this.flashes.some((o) => Math.abs(o.time - t) < 1 && o.position.distanceTo(a) < 128) && this.spawnFlash(a, t);
      }
    if (this.plantedBomb) {
      let i = null;
      for (const o of this.bombEvents) {
        if (o.t > t) break;
        i = o;
      }
      const r = i && this.roundTimes.some((o) => o > i.t && o <= t), a = this.actors.some((o) => o.modelPath.includes("w_c4") && o.root.visible);
      i?.kind === "planted" && !r && !a ? this.plantedBomb.update(t, e, !0) : this.plantedBomb.root.visible = !1;
    }
  }
  /** Approximation when no applicable recorded ScreenFade is available.
   * Samples the player's position and view at detonation, never after moving.
   * The blast durations follow ReGameDLL RadiusFlash; server plugins can differ.
   */
  blindAt(t, e, n, i) {
    if (t === null) return 0;
    let r = -1 / 0, a = -1 / 0, o = 0, l = 0;
    for (const c of this.flashes) {
      if (c.time > e) break;
      if (e - c.time > 30) continue;
      const h = `${t}:${c.time}:${c.position.x}:${c.position.y}:${c.position.z}`;
      let u = this.flashEstimates.get(h);
      if (u === void 0) {
        const _ = n(c.time);
        if (u = null, _) {
          const m = _.position.clone().add(new C(0, 28, 0)), p = m.distanceTo(c.position);
          if (p < 1500 && i(c.position, m)) {
            const E = c.position.clone().sub(m), y = Xa(_.pitch, _.yaw, new C()).dot(E) >= 0, x = 4 * (1 - p / 1500);
            u = y ? { hold: x / 1.5, fade: x * 3, alpha: 1 } : { hold: x / 3.5, fade: x * 1.75, alpha: 200 / 255 };
          }
        }
        this.flashEstimates.set(h, u);
      }
      if (!u) continue;
      const d = Math.max(0, r - c.time), f = c.time < a, g = u.hold + (u.alpha === 1 ? d : 0);
      o = f ? Math.max(o, u.fade) : u.fade, l = f ? Math.max(l, u.alpha) : u.alpha, r = c.time + g, a = r + o;
    }
    return e >= a || o <= 0 ? 0 : l * Math.min(1, (a - e) / o);
  }
  spawn(t) {
    switch (t.kind) {
      case "explosion":
        return this.spawnExplosion(t);
      case "smoke":
        return this.spawnSmoke(t);
      case "sprite":
        return this.spawnSprite(t);
      case "glow":
        return this.spawnGlow(t);
      case "sparks":
        return this.spawnSparks(t);
      case "smokepuff":
        return this.spawnSmokePuff(t);
    }
  }
  positionOf(t) {
    const [e, n, i] = t.origin;
    return vn(e, n, i, new C());
  }
  add(t) {
    this.actives.push(t), this.scene.add(t.object), t.light && this.scene.add(t.light);
  }
  makeSprite(t, e, n, i, r, a) {
    const o = t.frames[0], l = new Li({
      map: o.texture,
      color: i,
      transparent: !0,
      opacity: r,
      blending: a ? 2 : 1,
      depthWrite: !1,
      depthTest: !0
    }), c = new ps(l);
    return c.scale.set(o.width * n, o.height * n, 1), c.position.copy(e), c;
  }
  removeEffect(t) {
    this.scene.remove(t.object), t.object.material.dispose(), t.light && this.scene.remove(t.light);
  }
  spawnExplosion(t) {
    const e = t.sprite ?? "sprites/fexplo.spr";
    mn(this.baseUrl, e).then((n) => {
      if (!n || this.seekedAway(t.time)) return;
      const i = t.framerate > 0 ? t.framerate : 30, a = (t.flags & Cm) === 0 && n.texFormat !== 2, o = this.positionOf(t), l = n.frames.length, c = this.makeSprite(n, o, t.scale, 16777215, 1, a), h = (t.flags & Pm) !== 0 ? null : new ur(16752725, 150, 620, 1.7);
      h && (h.position.copy(o).y += 24), this.add({
        kind: "explosion",
        position: o,
        velocity: new C(0, 0, 0),
        start: t.time,
        life: l / i + 0.15,
        sprite: n,
        scale: t.scale,
        framesPerSecond: i,
        loop: !1,
        opacity: 1,
        fadeFrom: l / i,
        tint: 16777215,
        additive: a,
        rise: 8,
        spin: 0,
        object: c,
        light: h,
        flash: !1
      });
    });
  }
  spawnSmoke(t) {
    const e = t.sprite ?? "sprites/steam1.spr";
    mn(this.baseUrl, e).then((n) => {
      if (!n) return;
      const i = t.framerate > 0 ? t.framerate : 6, a = n.frames.length / i, o = this.positionOf(t), l = this.makeSprite(n, o, t.scale, 14211288, 0.95, !1);
      this.add({
        kind: "smoke",
        position: o,
        velocity: new C(0, 0, 0),
        start: t.time,
        life: a + 0.9,
        sprite: n,
        scale: t.scale,
        framesPerSecond: i,
        loop: !0,
        opacity: 0.95,
        fadeFrom: a,
        tint: 14211288,
        additive: !1,
        rise: 30,
        spin: 0,
        object: l,
        light: null,
        flash: !1
      });
    });
  }
  spawnSprite(t) {
    const e = t.sprite ?? "sprites/fexplo.spr";
    mn(this.baseUrl, e).then((n) => {
      if (!n) return;
      const i = 15, r = n.frames.length, a = this.positionOf(t), o = t.brightness > 0 ? t.brightness / 255 : 1, l = this.makeSprite(n, a, t.scale, 16777215, o, !0);
      this.add({
        kind: "sprite",
        position: a,
        velocity: new C(0, 0, 0),
        start: t.time,
        life: r / i + 0.1,
        sprite: n,
        scale: t.scale,
        framesPerSecond: i,
        loop: !1,
        opacity: o,
        fadeFrom: r / i,
        tint: 16777215,
        additive: !0,
        rise: 0,
        spin: 0,
        object: l,
        light: null,
        flash: !1
      });
    });
  }
  spawnGlow(t) {
    const e = t.sprite ?? "sprites/ledglow.spr";
    mn(this.baseUrl, e).then((n) => {
      if (!n) return;
      const i = this.positionOf(t), r = Math.max(t.scale, 0.35), a = this.makeSprite(n, i, r, 16767392, 0.95, !0);
      this.add({
        kind: "glow",
        position: i,
        velocity: new C(0, 0, 0),
        start: t.time,
        life: 1.6,
        sprite: n,
        scale: r,
        framesPerSecond: 2,
        loop: !0,
        opacity: 0.95,
        fadeFrom: 1.2,
        tint: 16767392,
        additive: !0,
        rise: 0,
        spin: 0,
        object: a,
        light: null,
        flash: !1
      });
    });
  }
  spawnSparks(t) {
    const e = this.positionOf(t);
    mn(this.baseUrl, "sprites/spark1.spr").then((n) => {
      if (n) {
        const i = this.makeSprite(n, e.clone(), 0.55, 16777215, 1, !0);
        this.add({
          kind: "sparks",
          position: e.clone(),
          velocity: new C(0, 0, 0),
          start: t.time,
          life: 0.22,
          sprite: n,
          scale: 0.55,
          framesPerSecond: 18,
          loop: !1,
          opacity: 1,
          fadeFrom: 0.1,
          tint: 16777215,
          additive: !0,
          rise: 0,
          spin: 0,
          object: i,
          light: null,
          flash: !1
        });
        for (let r = 0; r < 8; r++) {
          const a = Math.random() * Math.PI * 2, o = Math.random() * 0.9 + 0.35, l = 60 + Math.random() * 120, c = new C(Math.cos(a) * l, o * l * 0.75, Math.sin(a) * l), h = this.makeSprite(n, e.clone(), 0.16 + Math.random() * 0.1, 16769200, 1, !0);
          this.add({
            kind: "spark",
            position: e.clone(),
            velocity: c,
            start: t.time,
            life: 0.4 + Math.random() * 0.35,
            sprite: n,
            scale: 0.2,
            framesPerSecond: 10,
            loop: !1,
            opacity: 1,
            fadeFrom: 0.25,
            tint: 16769200,
            additive: !0,
            rise: 0,
            spin: 0,
            object: h,
            light: null,
            flash: !1
          });
        }
      }
    });
  }
  spawnSmokePuff(t) {
    const e = this.positionOf(t);
    let n = this.cloudSeeds.find((a) => a.position.distanceToSquared(e) < 22500);
    n ? (n.lastSeen = t.time, n.position.copy(e)) : (n = { position: e.clone(), lastSeen: t.time }, this.cloudSeeds.push(n), this.spawnGasBurst(e, t.time));
    for (let a = this.cloudSeeds.length - 1; a >= 0; a--)
      t.time - this.cloudSeeds[a].lastSeen > 25 && this.cloudSeeds.splice(a, 1);
    const i = ["sprites/black_smoke1.spr", "sprites/black_smoke2.spr", "sprites/black_smoke3.spr", "sprites/black_smoke4.spr"], r = i[Math.floor(Math.random() * i.length)];
    mn(this.baseUrl, r).then((a) => {
      if (!a || this.seekedAway(t.time)) return;
      const o = ce.clamp(t.driftSpeed * 1.6, 1.4, 4.6), l = e.clone();
      l.y += 30;
      const c = new C(t.driftX, 0, -t.driftY), h = this.makeSprite(a, l, o, 16777215, 0.55, !1);
      this.add({
        kind: "smokepuff",
        position: l,
        velocity: c,
        start: t.time,
        life: 19,
        sprite: a,
        scale: o,
        framesPerSecond: 8,
        loop: !0,
        opacity: 0.55,
        fadeFrom: 15.5,
        tint: 16777215,
        additive: !1,
        rise: 2.4,
        spin: 0,
        object: h,
        light: null,
        flash: !1
      });
    });
  }
  /** The detonation: 20 gas clouds scattered at the pop point, rising gently. */
  spawnGasBurst(t, e) {
    mn(this.baseUrl, "sprites/gas_puff_01.spr").then((n) => {
      if (n && !this.seekedAway(e))
        for (let i = 0; i < 20; i++) {
          const r = i === 0 ? 0 : 100, a = t.x + (Math.random() - 0.5) * 2 * r, o = t.z + (Math.random() - 0.5) * 2 * r, l = new C(a, t.y + 30, o), c = 205 + Math.floor(Math.random() * 25), h = 2.6 + Math.random() * 0.9, u = this.makeSprite(n, l, h, new Vt(c, c, c).getHex(), 0.8, !1);
          this.add({
            kind: "smokepuff",
            position: l,
            velocity: new C((Math.random() - 0.5) * 8, 0, (Math.random() - 0.5) * 8),
            start: e,
            life: 29,
            sprite: n,
            scale: h,
            framesPerSecond: 2.2,
            loop: !0,
            opacity: 0.8,
            fadeFrom: 15,
            tint: c,
            additive: !1,
            rise: 1.2,
            spin: 0,
            object: u,
            light: null,
            flash: !1
          });
        }
    });
  }
  spawnFlash(t, e) {
    mn(this.baseUrl, "sprites/ledglow.spr").then((n) => {
      if (!n || this.seekedAway(e)) return;
      const i = 4.2, r = this.makeSprite(n, t.clone(), i, 16777215, 1, !0);
      this.add({
        kind: "flash",
        position: t.clone(),
        velocity: new C(0, 0, 0),
        start: e,
        life: 0.45,
        sprite: n,
        scale: i,
        framesPerSecond: 12,
        loop: !1,
        opacity: 1,
        fadeFrom: 0.08,
        tint: 16777215,
        additive: !0,
        rise: 0,
        spin: 0,
        object: r,
        light: new ur(16777215, 160, 900, 1.6),
        flash: !0
      });
    });
  }
  /** True when the player has scrubbed away and an in-flight asset should not spawn. */
  seekedAway(t) {
    return this.lastTime >= 0 && Math.abs(this.lastTime - t) > 1;
  }
  dispose() {
    for (const t of this.actives) this.removeEffect(t);
    this.actives = [], this.muzzleFlashes.dispose();
    for (const t of this.actors)
      this.scene.remove(t.root), t.dispose();
    this.actors.length = 0, this.plantedBomb && (this.scene.remove(this.plantedBomb.root), this.plantedBomb.dispose(), this.plantedBomb = null);
  }
}
class oo {
  constructor(t, e) {
    this.entity = t, this.library = e, this.modelPath = t.modelPath, this.root.add(this.body), this.root.visible = !1, this.ensureModel();
  }
  root = new Le();
  body = new Le();
  instance = null;
  modelPathLoaded = "";
  modelPath;
  /** Position in scene space as of the last update. */
  lastPosition = new C();
  wasPresent = !1;
  vanished = !1;
  ensureModel() {
    this.modelPathLoaded !== this.modelPath && (this.modelPathLoaded = this.modelPath, this.library.load(this.modelPath).then((t) => {
      !t || this.modelPathLoaded !== this.modelPath || (this.instance && (this.body.remove(this.instance.root), this.instance.dispose()), this.instance = new Ri(t), this.body.add(this.instance.root));
    }));
  }
  /**
   * Advances the actor to `time`. Returns true on the frame the entity
   * vanishes after having been visible — the caller decides what that means
   * (a flashbang's detonation is one such vanish).
   */
  update(t, e, n = !1) {
    const i = this.entity.track, r = i.indexAt(t), a = r >= 0 ? i.times[r] : -1 / 0;
    if (!(r >= 0 && (n || t - a <= bm))) {
      this.root.visible = !1;
      const _ = this.wasPresent;
      return this.wasPresent = !1, this.vanished = this.vanished || _, _;
    }
    this.wasPresent = !0, this.root.visible = !0;
    const l = r * Rr, c = i.data[l + Go], h = i.data[l + Vo], u = i.data[l + op];
    vn(c, h, u, this.root.position), this.lastPosition.copy(this.root.position);
    const d = ce.degToRad(i.data[l + lp]), f = ce.degToRad(i.data[l + cp]), g = ce.degToRad(i.data[l + hp]);
    return io.setFromAxisAngle(wm, f), so.setFromAxisAngle(Am, d), ro.setFromAxisAngle(Rm, g), ao.copy(io).multiply(so).multiply(ro), this.body.quaternion.copy(Tm).multiply(ao), !1;
  }
  /** Single-fire check: true exactly once per vanish. */
  consumeVanished() {
    const t = this.vanished;
    return this.vanished = !1, t;
  }
  dispose() {
    this.instance?.dispose();
  }
}
const Dm = new Re().setFromAxisAngle(new C(1, 0, 0), -Math.PI / 2), Um = new Re().setFromAxisAngle(new C(0, 1, 0), Math.PI / 2), Nm = 60, Fm = 1.6, Om = 1.05, Bm = 0.042, km = 8;
class zm {
  scene = new So();
  camera = new Pe(Nm, 1, 1, 500);
  holder = new Le();
  library;
  instance = null;
  currentPath = "";
  pendingPath = "";
  bobPhase = 0;
  bobAmp = 0;
  animTime = 0;
  crosshair;
  crosshairArms = [];
  muzzle;
  constructor(t) {
    this.library = new $o(t), this.scene.add(new Do(16777215, 1.05));
    const e = new Io(16777215, 0.9);
    e.position.set(0.5, 1.2, 0.7), this.scene.add(e), this.holder.quaternion.copy(Um).multiply(Dm), this.scene.add(this.holder), this.crosshair = new Le();
    const n = new Pi({ color: 65345, transparent: !0, depthTest: !1, depthWrite: !1 }), i = new ge(new ri(0.12, 0.12), n);
    i.renderOrder = 999, this.crosshair.add(i);
    for (let r = 0; r < 4; r++) {
      const a = new ge(new ri(r < 2 ? 0.3 : 0.075, r < 2 ? 0.075 : 0.3), n);
      a.renderOrder = 999, this.crosshairArms.push(a), this.crosshair.add(a);
    }
    this.crosshair.position.set(0, 0, -30), this.setCrosshairSpread(0), this.scene.add(this.crosshair), this.muzzle = new ps(new Li({ map: Ko(), blending: 2, transparent: !0, depthWrite: !1, depthTest: !0 })), this.muzzle.scale.set(8, 8, 1), this.muzzle.visible = !1, this.scene.add(this.muzzle);
  }
  /** Currently visible weapon model path (`models/v_ak47.mdl`) or null. */
  get path() {
    return this.currentPath;
  }
  /**
   * Point the viewmodel at whatever third-person path the player is holding
   * (`models/p_ak47.mdl`); `null` clears it. The view twin swaps `/p_` for
   * `/v_`, which is every CS 1.6 viewmodel's name.
   */
  setWeapon(t) {
    const e = t && t.includes("/p_") ? t.replace("/p_", "/v_") : null;
    if (!e) {
      this.currentPath = "", this.pendingPath = "", this.disposeInstance();
      return;
    }
    e === this.currentPath || e === this.pendingPath || (this.pendingPath = e, this.library.load(e).then((n) => {
      this.pendingPath === e && (this.pendingPath = "", n && (this.disposeInstance(), this.currentPath = e, this.animTime = 0, this.instance = new Ri(n), this.instance.applyPose(0, 0, 0, 0, 0.5), this.holder.add(this.instance.root)));
    }));
  }
  disposeInstance() {
    this.instance && (this.holder.remove(this.instance.root), this.instance.dispose(), this.instance = null);
  }
  /** Advances the walk bob; `speed` is the followed player's horizontal speed. */
  update(t, e, n = null) {
    const i = Math.min(Math.max(e, 0) / 250, 1);
    if (this.bobAmp += (i - this.bobAmp) * Math.min(1, t * km), this.bobPhase += t * e * Bm, this.holder.position.set(
      Math.sin(this.bobPhase) * Fm * this.bobAmp,
      Math.abs(Math.cos(this.bobPhase)) * Om * this.bobAmp,
      0
    ), !this.instance) return;
    const a = n !== null && /\/v_c4\.mdl$/i.test(this.currentPath) ? this.instance.sequenceInfo.findIndex((d) => /pressbutton/i.test(d.label)) : -1, o = a >= 0 ? a : 0, l = this.instance.sequenceInfo[o], c = l?.fps || 15, h = Math.max(l?.frameCount ?? 1, 1);
    this.animTime += t;
    const u = a >= 0 ? Math.max(0, Math.min(1, n)) * (h - 1) : this.animTime * c % h;
    this.instance.applyPose(o, u, 0, 0, 0.5);
  }
  /** `spread` is a visual estimate driven by recorded shots, not bullet accuracy. */
  setCrosshairSpread(t) {
    const e = 0.34 + Math.min(Math.max(t, 0), 1) * 0.42;
    this.crosshairArms[0].position.set(e, 0, 0), this.crosshairArms[1].position.set(-e, 0, 0), this.crosshairArms[2].position.set(0, e, 0), this.crosshairArms[3].position.set(0, -e, 0);
  }
  /** Draw a recent shot at attachment 0 of the actual v_ model, never screen centre. */
  setMuzzle(t) {
    this.muzzle.visible = !!(t && this.instance && this.instance.attachmentPosition(0, this.muzzle.position));
  }
  /** Draws after the main pass: no clear, depth reset, crosshair on top. */
  renderAfter(t, e) {
    this.camera.aspect = e, this.camera.updateProjectionMatrix();
    const n = t.autoClear;
    t.autoClear = !1, t.clearDepth(), t.render(this.scene, this.camera), t.autoClear = n;
  }
  dispose() {
    this.disposeInstance(), this.muzzle.material.map?.dispose(), this.muzzle.material.dispose();
    for (const e of this.crosshair.children) e instanceof ge && e.geometry.dispose();
    this.crosshair.children[0].material.dispose();
  }
}
function Gm(s) {
  if (!s) return !0;
  const t = s.toLowerCase();
  return t.includes("sky") || t.includes("water") || t.includes("lava") || t.includes("slime") || t.includes("null") || t.includes("hint") || t.includes("skip") || t.includes("trigger");
}
function Vm(s, t) {
  let e = 0, n = 0, i = 0;
  for (let r = 0; r < t.length; r++) {
    const a = t[r] * 3, o = t[(r + 1) % t.length] * 3, l = s[a], c = s[a + 1], h = s[a + 2], u = s[o], d = s[o + 1], f = s[o + 2];
    e += (c - d) * (h + f), n += (h - f) * (l + u), i += (l - u) * (c + d);
  }
  return [e, n, i];
}
function Hm(s) {
  const t = s.vertices, e = [];
  for (const n of s.faces) {
    const i = [];
    for (let d = 0; d < n.edgeCount; d++) {
      const f = s.surfEdges[n.firstEdge + d], g = Math.abs(f), _ = s.edges[g * 2], m = s.edges[g * 2 + 1];
      i.push(f >= 0 ? _ : m);
    }
    if (i.length < 3) continue;
    const r = s.texInfo[n.texInfo], a = r ? s.textures[r.textureIndex] : void 0;
    if (Gm(a?.name)) continue;
    const [o, l, c] = Vm(t, i), h = Math.hypot(o, l, c);
    if (h < 1e-6 || Math.abs(c) / h < 0.42) continue;
    const u = new Float32Array(i.length * 2);
    for (let d = 0; d < i.length; d++)
      u[d * 2] = t[i[d] * 3], u[d * 2 + 1] = t[i[d] * 3 + 1];
    e.push({ xy: u });
  }
  return e;
}
function Wm(s, t = 512) {
  const e = Hm(s);
  if (e.length === 0) return null;
  let n = 1 / 0, i = -1 / 0, r = 1 / 0, a = -1 / 0;
  for (const m of e)
    for (let p = 0; p < m.xy.length; p += 2) {
      const E = m.xy[p], y = m.xy[p + 1];
      E < n && (n = E), E > i && (i = E), y < r && (r = y), y > a && (a = y);
    }
  if (!Number.isFinite(n) || i - n < 64 || a - r < 64)
    for (let m = 0; m < s.vertices.length; m += 3) {
      const p = s.vertices[m], E = s.vertices[m + 1];
      p < n && (n = p), p > i && (i = p), E < r && (r = E), E > a && (a = E);
    }
  const o = i - n, l = a - r, h = (t - 18 * 2) / Math.max(o, l), u = (t - o * h) / 2, d = (t - l * h) / 2, f = (m, p) => [
    u + (m - n) * h,
    t - (d + (p - r) * h)
  ], g = document.createElement("canvas");
  g.width = t, g.height = t;
  const _ = g.getContext("2d");
  if (!_) return null;
  _.clearRect(0, 0, t, t);
  for (const m of e) {
    _.beginPath();
    for (let p = 0; p < m.xy.length; p += 2) {
      const [E, y] = f(m.xy[p], m.xy[p + 1]);
      p === 0 ? _.moveTo(E, y) : _.lineTo(E, y);
    }
    _.closePath(), _.fillStyle = "rgba(28, 66, 41, 0.96)", _.fill(), _.strokeStyle = "rgba(126, 240, 168, 0.16)", _.lineWidth = 1, _.stroke();
  }
  return { canvas: g, toCanvas: f, bounds: { minX: n, maxX: i, minY: r, maxY: a } };
}
const Xm = 1500;
class qm {
  scene = new So();
  rig;
  /** FOV of the recorded POV (SetFOV); 90 when it is not zoomed. */
  povFov = 90;
  /** True while the recorded POV is scoped into a sniper scope (eye mode only). */
  scoped = !1;
  renderer;
  library;
  actors = /* @__PURE__ */ new Map();
  pose = gn();
  map = null;
  sky = null;
  hull = null;
  radarFloor = null;
  replay = null;
  effects = null;
  corpseActors = [];
  audio;
  viewmodel;
  /** Slot of the player the camera follows, or null for a free look. */
  followSlot = null;
  /**
   * Optional resolver for the spectator GUI: while set, the camera trails
   * whatever the recording player was watching (POV spectate demos), rather
   * than the recorder's own empty ghost. Returning null falls back to
   * `followSlot`. When the resolver is set, no automatic substitution happens —
   * the game shows you who you watch, dead or alive.
   */
  spectatorTarget = null;
  spectateSticky = null;
  /**
   * The spectator GUI's watched slot, when it names a player that actually
   * exists in this demo. The stream also carries slots with no entity behind
   * them (HLTV proxy itself, departed players); chasing one parks the camera
   * in the sky. Invalid stretches hold the last real target for a short grace
   * window, then hand the camera back — a sticky slot that never expires pins
   * the camera to a player who may no longer exist in the world, which is
   * exactly the stranded-in-the-air bug this was meant to fix.
   */
  spectatorResolved(t) {
    const e = this.spectatorTarget?.(t) ?? null;
    if (e !== null && this.actors.has(e))
      return this.spectateSticky = { slot: e, at: Date.now() }, e;
    const n = this.spectateSticky;
    return n && Date.now() - n.at <= Xm ? n.slot : null;
  }
  /** Forget the sticky spectate target (called on hard seeks and manual follows). */
  resetSpectatorStick() {
    this.spectateSticky = null;
  }
  /** Slot the camera actually follows at `time` (spectateCam-aware). */
  followedSlot(t) {
    return this.spectatorResolved(t) ?? this.followSlot;
  }
  showNameTags = !0;
  /** Last lighting value set; re-applied when a map finishes loading. */
  brightnessLevel = 1;
  /** Last slot the chase rig followed; a change hard-cuts instead of drifting. */
  lastRigSlot = null;
  /** Called when the viewer picks a different player on its own. */
  onFollowChange = null;
  /** Called once per rendered frame, after the 3D pass. The ESP overlay uses it. */
  onFrame = null;
  /**
   * How strongly the followed player is blinded by nearby flashbangs, 0..1.
   * Sampled at the end of every render; the whiteout overlay reads this.
   */
  flashIntensity = 0;
  /** Round-robin position for per-player relighting. */
  relightCursor = 0;
  lightScratch = new Vt();
  shooterScratch = gn();
  lastFrameAt = performance.now();
  running = !1;
  options;
  constructor(t) {
    this.options = t, this.renderer = new ep({
      canvas: t.canvas,
      antialias: !0,
      powerPreference: "high-performance",
      // Firefox/Safari have no ImageCapture; canvas.toBlob/captureStream read
      // this buffer. Without it the snapshot is a black rectangle.
      preserveDrawingBuffer: !0
    }), this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)), this.renderer.outputColorSpace = he, this.scene.background = new Vt(724499), this.scene.fog = new vr(724499, 3e3, 9e3), this.scene.add(new Do(16777215, 0.95));
    const e = new Io(16777215, 0.75);
    e.position.set(0.4, 1, 0.25), this.scene.add(e), this.library = new $o(t.assetBaseUrl), this.audio = new ym({ baseUrl: t.assetBaseUrl, volume: t.volume }), this.viewmodel = new zm(t.assetBaseUrl), this.rig = new jp(this.aspect), this.resize();
  }
  get aspect() {
    const { clientWidth: t, clientHeight: e } = this.options.canvas;
    return e > 0 ? t / e : 1;
  }
  resize() {
    const t = this.options.canvas, e = t.clientWidth, n = t.clientHeight;
    e === 0 || n === 0 || (this.renderer.setSize(e, n, !1), this.rig.resize(e / n));
  }
  async loadMap(t) {
    const e = await fetch(`${this.options.assetBaseUrl}/maps/${t}.bsp`);
    if (!e.ok)
      throw new Error(
        `Map "${t}" is not in public/assets/maps. Run: npm run assets -- --map ${t}`
      );
    const n = new Uint8Array(await e.arrayBuffer()), i = Up(n);
    this.map?.dispose(), this.map = Sp(i), this.map.setBrightness(this.brightnessLevel ?? 1), this.scene.add(this.map.root), this.radarFloor = Wm(i, 512), this.sky?.dispose(), this.sky = null;
    const r = i.entities.find((o) => o.skyname)?.skyname;
    if (r) {
      const o = await Xp(this.options.assetBaseUrl, r);
      o ? (this.sky = qp(o), this.sky ? this.scene.add(this.sky.mesh) : console.warn(`Skybox "${r}" could not be decoded`)) : console.warn(`Skybox "${r}" is not in the extracted assets; run npm run assets`);
    }
    this.hull = kp(n), this.rig.lineOfSight = this.hull ? (o, l) => {
      const c = xi(o.x, o.y, o.z), h = xi(l.x, l.y, l.z), u = Ka(this.hull, c, h);
      return u.startSolid ? 1 : u.fraction;
    } : null;
    const a = this.map.bounds.getCenter(new C());
    this.rig.freePosition.copy(a).add(new C(0, 400, 0));
  }
  setReplay(t) {
    for (const e of this.corpseActors)
      this.scene.remove(e.root), e.dispose();
    this.corpseActors = [];
    for (const e of this.actors.values())
      this.scene.remove(e.root), e.dispose();
    this.actors.clear(), this.effects?.dispose(), this.effects = null, this.replay = t;
    for (const e of t.hud.corpseEntities ?? []) {
      const n = new fm(e, this.library);
      this.corpseActors.push(n), this.scene.add(n.root);
    }
    for (const e of t.players) {
      const n = new pm(e, this.library, t);
      this.actors.set(e.slot, n), this.scene.add(n.root);
    }
    for (const e of this.actors.values()) e.updateLabel(this.rig.camera, this.showNameTags);
    this.followSlot ??= t.players[0]?.slot ?? null, this.audio.setReplay(t.sounds, 0), this.effects = new Im(
      this.scene,
      this.library,
      this.options.assetBaseUrl,
      t,
      (e, n) => {
        if (this.rig.mode === "eye" && e === this.followSlot) return null;
        const i = this.actors.get(e);
        if (!i) return null;
        const r = rn(i.player, n, this.shooterScratch);
        return r.present ? { position: i.root.position, yaw: r.yaw } : null;
      }
    );
  }
  /**
   * Warms the model cache for every player skin the demo references, in the
   * background, so a body never spends its first seconds on screen as the
   * capsule fallback. Fire-and-forget; shares the same pending fetches the
   * actors use.
   */
  preloadModels(t) {
    for (const e of t) this.library.load(e);
  }
  /** Points the camera at a player, cutting rather than sweeping to them. */
  setFollow(t) {
    t !== this.followSlot && (this.followSlot = t, this.rig.reframe());
  }
  setMode(t) {
    t === "free" && this.rig.mode !== "free" && this.rig.detach(), this.rig.mode = t;
  }
  setBrightness(t) {
    this.brightnessLevel = t, this.map?.setBrightness(t);
  }
  /**
   * Relights one player per frame, round-robin.
   *
   * Each sample is a raycast against the whole map, so doing all fourteen every
   * frame would cost more than drawing them. Spread out, a full team refreshes
   * several times a second — far quicker than anyone crosses a shadow.
   */
  relightOnePlayer(t) {
    if (!this.map || t.length === 0) return;
    this.relightCursor = (this.relightCursor + 1) % t.length;
    const e = this.actors.get(t[this.relightCursor]);
    if (!e) return;
    const n = this.map.sampleLight(e.root.position, this.lightScratch);
    n && e.setLight(n);
  }
  /**
   * Chooses who to watch when the followed player is gone. Staying on their
   * team keeps the thread of the round; failing that, anyone still alive.
   */
  /**
   * Slots still alive at `time`: present, not in a death clip, and not
   * named as a victim since the current round started. Spectator next/prev
   * walks this list.
   */
  isDead(t, e) {
    const n = this.actors.get(t);
    if (!n) return !1;
    if (n.deathAt(e)) return !0;
    const i = (this.replay?.hud.playerStatus ?? []).filter((a) => a.slot === t && a.t <= e).at(-1);
    if (i && !(i.flags & 1)) return !1;
    const r = rn(n.player, e, gn(), !0);
    return r.present && cs.has((n.sequenceLabel(r) ?? "").toLowerCase());
  }
  aliveSlots(t) {
    if (!this.replay) return [];
    const e = [];
    for (const [n, i] of this.actors) {
      if (i.deathAt(t)) continue;
      const r = rn(i.player, t, gn());
      if (!r.present) continue;
      const a = (i.sequenceLabel(r) ?? "").toLowerCase();
      cs.has(a) || e.push(n);
    }
    return e;
  }
  /** Players present in the world at `time`, for the scoreboard. */
  presentPlayers(t) {
    if (!this.replay) return [];
    const e = [];
    for (const n of this.actors.values()) {
      const i = rn(n.player, t, gn());
      !i.present || this.isDead(n.player.slot, t) || e.push({ player: n.player, team: n.teamAtTime(t, i.modelIndex) });
    }
    return e;
  }
  /** The baked radar floor plan, or null if the map could not be drawn. */
  get radarImage() {
    return this.radarFloor;
  }
  /**
   * Player dots for the radar at `time`, in Quake coordinates. Dead players
   * leave the radar, and the followed player is flagged so the UI can ring
   * them — the way the game's own radar highlights no one but you can tell
   * who is behind the camera.
   */
  radarPoints(t) {
    if (!this.replay) return [];
    const e = [], n = gn(), i = this.spectatorResolved(t) ?? this.followSlot;
    for (const r of this.actors.values()) {
      const a = rn(r.player, t, n);
      if (!a.present) continue;
      const o = xi(r.root.position.x, r.root.position.y, r.root.position.z);
      e.push({
        slot: r.player.slot,
        x: o[0],
        y: o[1],
        team: r.teamAtTime(t, a.modelIndex),
        followed: r.player.slot === i
      });
    }
    return e;
  }
  /** Position of the (dropped or planted) C4 at `time`, Quake coordinates, or null. */
  radarBomb(t) {
    if (!this.replay) return null;
    const e = this.replay.hud.bombEvents ?? [];
    if (e.length) {
      const n = ue(e, t);
      return !n || n.kind === "pickup" || !n.pos || this.replay.rounds.some((i) => i.time > n.t && i.time <= t) ? null : [n.pos[0], n.pos[1]];
    }
    for (const n of this.replay.entities) {
      if (!n.modelPath.includes("w_c4")) continue;
      const i = n.track.data, r = n.track.times;
      let a = 0, o = r.length - 1, l = -1;
      for (; a <= o; ) {
        const h = a + o >>> 1;
        r[h] <= t ? (l = h, a = h + 1) : o = h - 1;
      }
      if (l < 0) continue;
      const c = l * Rr;
      return [i[c + Go], i[c + Vo]];
    }
    return null;
  }
  /** Draws one frame at replay time `time`. */
  render(t) {
    const e = performance.now(), n = Math.min((e - this.lastFrameAt) / 1e3, 0.1);
    this.lastFrameAt = e;
    const i = this.spectatorResolved(t);
    i !== null && i !== this.followSlot && (this.followSlot = i);
    const r = i ?? this.followSlot, a = this.replay?.hud?.fov?.length ? ue(this.replay.hud.fov, t) : null, o = a && a.fov >= 5 && a.fov < 85 ? a.fov : 90;
    this.povFov = o, this.scoped = o < 85 && this.rig.mode === "eye";
    const l = this.scoped ? 75 * (o / 90) : 75;
    this.rig.camera.fov !== l && (this.rig.camera.fov = l, this.rig.camera.updateProjectionMatrix());
    let c = null, h = null, u = 0;
    const d = [];
    for (const [w, T] of this.actors) {
      const R = rn(T.player, t, this.pose, !0);
      T.update(R, n, t);
      const P = T.deathAt(t);
      P && (this.replay?.hud.corpseEntities ?? []).some((b) => b.owner === w && b.start >= P.time - 0.1 && b.start <= t) && (T.root.visible = !1), T.updateLabel(this.rig.camera, this.showNameTags && w !== r && !R.stale && !T.lying), R.present && !R.stale && d.push(w), w === r && R.present && (c = {
        position: R.position.clone(),
        pitch: R.pitch,
        yaw: R.yaw
      }, h = this.replay?.models.get(R.weaponModelIndex) ?? null, u = R.speed);
    }
    this.relightOnePlayer(d);
    for (const w of this.corpseActors) w.update(t);
    this.effects?.update(t, n);
    const f = this.replay?.hud, g = f && ue(f.screenFades ?? [], t), _ = g && f && ue(f.spectating, g.t), m = f && ue(f.spectating, t), p = _?.slot ?? f?.localSlot, E = !!g && p === r && (!m || m.t <= g.t);
    if (E && g && g.red === 255 && g.green === 255 && g.blue === 255 && g.alpha > 0) {
      const w = t - g.t;
      this.flashIntensity = w < g.hold ? g.alpha / 255 : g.duration > 0 ? g.alpha / 255 * Math.max(0, 1 - (w - g.hold) / g.duration) : 0;
    } else E && g && g.alpha === 0 && !this.effects?.flashes.some((w) => w.time > g.t && w.time <= t && t - w.time < 15) ? this.flashIntensity = 0 : this.flashIntensity = this.effects ? this.effects.blindAt(r, t, (w) => {
      const T = r === null ? null : this.actors.get(r);
      if (!T || T.deathAt(w)) return null;
      const R = rn(T.player, w, this.shooterScratch);
      return R.present ? { position: R.position.clone(), yaw: R.yaw, pitch: R.pitch } : null;
    }, (w, T) => {
      if (!this.hull) return !0;
      const R = xi(w.x, w.y + 20, w.z), P = xi(T.x, T.y, T.z), b = Ka(this.hull, R, P);
      return !b.startSolid && b.fraction >= 0.999;
    }) : 0;
    const y = r !== null ? this.actors.get(r) : void 0;
    y && (y.root.visible = this.rig.mode !== "eye"), r !== this.lastRigSlot && (this.rig.reframe(), this.lastRigSlot = r), this.rig.update(c, !1, n), this.sky && this.sky.mesh.position.copy(this.rig.camera.position);
    const x = this.rig.mode !== "eye" || this.rig.framed;
    if (x ? this.renderer.render(this.scene, this.rig.camera) : this.renderer.clear(), x && this.rig.mode === "eye" && !this.scoped) {
      this.viewmodel.setWeapon(c ? h : null);
      const w = this.replay?.hud, T = w && !w.isHltv && w.localSlot === r ? ue(w.barTime, t) : null, R = T && T.secs > 0 && t - T.t < T.secs * (1 - T.pct / 100) ? T.pct / 100 + (t - T.t) / T.secs : null;
      this.viewmodel.update(n, u, R);
      const P = this.replay?.muzzles ?? [];
      let b = 0, S = P.length - 1, L = -1;
      for (; b <= S; ) {
        const z = b + S >>> 1;
        P[z].time <= t ? (L = z, b = z + 1) : S = z - 1;
      }
      let O = !1, I = 0;
      for (let z = L; z >= 0 && t - P[z].time <= 1.2; z--) {
        if (P[z].entity !== r) continue;
        const W = t - P[z].time;
        W <= 0.06 && (O = !0), I += Math.exp(-W / 0.25) * 0.35;
      }
      this.viewmodel.setCrosshairSpread(Math.min(1, I + Math.min(1, u / 250) * 0.22)), this.viewmodel.setMuzzle(O), this.viewmodel.renderAfter(this.renderer, this.aspect);
    }
    this.audio.update(t, this.rig.camera, (w) => {
      const T = this.actors.get(w);
      return T && T.root.visible ? T.root.position : null;
    }), this.onFrame?.(t);
  }
  /**
   * Players to draw ESP boxes for right now: everyone present except the
   * followed player (you do not box yourself), with where they are.
   */
  espTargets(t) {
    if (!this.replay) return [];
    const e = [], i = this.spectatorResolved(t) ?? this.followSlot;
    for (const [r, a] of this.actors) {
      if (r === i || a.deathAt(t)) continue;
      const o = rn(a.player, t, gn());
      if (!o.present) continue;
      const l = (a.sequenceLabel(o) ?? "").toLowerCase();
      if (cs.has(l)) continue;
      const c = l.startsWith("crouch"), h = a.root.position.clone(), u = h.clone();
      u.y += 36, h.y -= c ? 18 : 36, e.push({
        slot: r,
        name: a.player.name,
        team: a.teamAtTime(t, o.modelIndex),
        position: h,
        head: u,
        distance: this.rig.camera.position.distanceTo(h)
      });
    }
    return e;
  }
  /**
   * Bodies still lying in the world: players whose kill event this round
   * names them dead (their corpse has not been cleared by a round restart).
   * The HUD draws a skull and their name above each — no brackets, by
   * request; this is the only concession the wallhack gets for a body.
   */
  corpseTargets(t) {
    if (!this.replay) return [];
    const e = [], i = this.spectatorResolved(t) ?? this.followSlot;
    for (const [r, a] of this.actors) {
      if (r === i || !a.lying || !a.root.visible) continue;
      const o = a.root.position.clone();
      e.push({
        slot: r,
        name: a.player.name,
        position: o,
        distance: this.rig.camera.position.distanceTo(o)
      });
    }
    return e;
  }
  start(t) {
    if (this.running) return;
    this.running = !0;
    const e = () => {
      if (!this.running) return;
      // v113: a throwing frame must never kill the loop — playback survives
      // renderer/WebGL/HUD hiccups (the "demo freezes suddenly" class of
      // bugs). The error is logged at most once per 5s instead of spamming.
      try {
        this.render(t());
      } catch (n) {
        const r = performance.now();
        (!this._lastFrameErr || r - this._lastFrameErr > 5e3) && (this._lastFrameErr = r, console.warn("[cs-viewer] frame error suppressed:", (n && n.message) || n));
      }
      requestAnimationFrame(e);
    };
    requestAnimationFrame(e);
  }
  stop() {
    this.running = !1;
  }
  dispose() {
    this.stop(), this.map?.dispose(), this.sky?.dispose(), this.effects?.dispose(), this.effects = null;
    for (const t of this.corpseActors)
      this.scene.remove(t.root), t.dispose();
    this.corpseActors = [];
    for (const t of this.actors.values()) t.dispose();
    this.audio.dispose(), this.viewmodel.dispose(), this.renderer.dispose();
  }
}
const Ym = (
  /* css */
  `
:host {
  --csv-bg: #0b0e13;
  --csv-panel: rgba(18, 22, 30, 0.92);
  --csv-border: rgba(255, 255, 255, 0.1);
  --csv-text: #e8ecf2;
  --csv-muted: #96a0b0;
  --csv-accent: #f0a63c;
  --csv-team-t: #e6683c;
  --csv-team-ct: #4f9ad6;

  display: block;
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 240px;
  overflow: hidden;
  background: var(--csv-bg);
  color: var(--csv-text);
  font: 14px/1.5 system-ui, -apple-system, "Segoe UI", sans-serif;
  contain: layout paint;
}

*, *::before, *::after { box-sizing: border-box; }

canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  touch-action: none;
}

[hidden] { display: none !important; }

/* --- overlays --- */

.overlay {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 16px;
  background: rgba(6, 8, 12, 0.82);
  backdrop-filter: blur(6px);
  z-index: 40;
}

.panel {
  width: min(420px, 100%);
  padding: 24px 26px;
  border: 1px solid var(--csv-border);
  border-radius: 14px;
  background: var(--csv-panel);
  text-align: center;
}

.panel h2 { margin: 0 0 14px; font-size: 17px; font-weight: 600; }
.hint { margin: 12px 0 0; color: var(--csv-muted); font-size: 12.5px; }
.error-text {
  margin: 0 0 4px;
  color: #ff9b8a;
  font-size: 13px;
  text-align: left;
  white-space: pre-wrap;
  word-break: break-word;
}

.progress { height: 6px; border-radius: 3px; background: rgba(255, 255, 255, 0.1); overflow: hidden; }
.progress > div { height: 100%; width: 0; background: var(--csv-accent); transition: width 0.15s ease-out; }

/* --- sidebar --- */

.sidebar {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 190px;
  max-height: calc(100% - 96px);
  padding: 10px;
  font-size: 11px;
  border: 1px solid var(--csv-border);
  border-radius: 12px;
  background: var(--csv-panel);
  overflow-y: auto;
  z-index: 20;
}

.match-map { font-weight: 600; font-size: 12.5px; }
.match-server { color: var(--csv-muted); font-size: 10.5px; margin-bottom: 8px; }

.section-title {
  margin: 10px 0 4px;
  font-size: 9.5px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--csv-muted);
}

.team-group { margin-bottom: 8px; }
.team-label { font-size: 9.5px; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 2px; }
.team-label.t { color: var(--csv-team-t); }
.team-label.ct { color: var(--csv-team-ct); }

.roster-row {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  padding: 2px 5px;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--csv-text);
  font: inherit;
  font-size: 11px;
  text-align: left;
  cursor: pointer;
}
.roster-row:hover { background: rgba(255, 255, 255, 0.07); }
.roster-row.active { background: rgba(240, 166, 60, 0.18); box-shadow: inset 2px 0 0 var(--csv-accent); }
.roster-row .dot { width: 6px; height: 6px; border-radius: 50%; flex: none; }
.roster-row .name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.kill-row { font-size: 10px; padding: 1px 0; color: var(--csv-muted); }
.kill-row .who { color: var(--csv-text); }
.kill-row .hs { color: var(--csv-accent); }

/* --- ESP overlay + flashbang whiteout --- */

.esp {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 12;
  pointer-events: none;
}

.whiteout {
  position: absolute;
  inset: 0;
  background: #ffffff;
  opacity: 0;
  z-index: 38;
  pointer-events: none;
}

.esp-toggle { width: auto; padding: 0 9px; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; }
.light-toggle { width: auto; padding: 0 10px; font-size: 14px; line-height: 1; }
.light-toggle[data-mode="bright"] { color: #ffd76a; }
.light-toggle[data-mode="dark"] { color: #9fb4ff; }
.icon-button.active {
  background: var(--csv-accent);
  border-color: transparent;
  color: #20140a;
}

/* --- hud --- */

.hud {
  position: absolute;
  top: 14px;
  left: 0;
  right: 0;
  display: grid;
  place-items: center;
  pointer-events: none;
  z-index: 15;
}

.banner {
  padding: 5px 15px;
  border-radius: 999px;
  background: rgba(10, 13, 18, 0.75);
  border: 1px solid var(--csv-border);
  font-size: 13px;
  opacity: 0;
  transition: opacity 0.3s;
}
.banner.show { opacity: 1; }

/* --- game HUD: spectator bars + alive-POV vitals --- */

.specbar {
  position: absolute;
  left: 0;
  right: 0;
  height: 52px;
  z-index: 24;
  display: flex;
  align-items: center;
  padding: 0 20px;
  direction: ltr;
  background: rgba(0, 0, 0, 0.77);
  pointer-events: none;
  user-select: none;
  font-family: Verdana, "Segoe UI", Tahoma, sans-serif;
}
.specbar-top { top: 0; justify-content: flex-end; gap: 16px; }
.specbar-bottom { bottom: 0; justify-content: center; gap: 14px; }
.spec-scores { display: flex; flex-direction: column; justify-content: center; gap: 1px; }
.spec-line { font-size: 12px; font-weight: 700; letter-spacing: 0.03em; color: #ffb000; text-shadow: 0 1px 2px rgba(0,0,0,0.9); font-variant-numeric: tabular-nums; }
.spec-divider { width: 1px; height: 62%; background: rgba(255, 176, 0, 0.25); }
.spec-right { display: flex; flex-direction: column; justify-content: center; gap: 1px; min-width: 84px; align-items: flex-end; }
.spec-side { color: #ffb000; font-weight: 700; text-shadow: 0 1px 2px rgba(0,0,0,0.9); font-variant-numeric: tabular-nums; }
.spec-side.timer { font-size: 16px; letter-spacing: 0.06em; }
.spec-side.timer.low { color: #ff5a4e; }
.spec-name { font-size: 16.5px; font-weight: 700; letter-spacing: 0.02em; text-shadow: 0 1px 3px rgba(0,0,0,0.95); }
.spec-name.t { color: #ff8b53; }
.spec-name.ct { color: #6fb7ff; }
.spec-name.u { color: #d9d9d9; }

/* --- followed-player health chip (v112) ---
   One glance at the followed player's health. Fresh values are bright,
   ≤8s-old HLTV-attributed values are dimmed with "≈", and "—" means the
   demo file genuinely has no health for this player (never invented). */
.follow-hp {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: 70px;
  z-index: 26;
  direction: ltr;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 13px;
  border-radius: 9px;
  background: rgba(0, 0, 0, 0.66);
  border: 1px solid rgba(255, 176, 0, 0.28);
  pointer-events: auto;
  user-select: none;
  font-family: Verdana, "Segoe UI", Tahoma, sans-serif;
  font-variant-numeric: tabular-nums;
}
.follow-hp[hidden] { display: none; }
.follow-hp .fh-name {
  max-width: 190px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: rgba(226, 232, 240, 0.88);
  text-shadow: 0 1px 2px rgba(0,0,0,0.9);
}
.follow-hp .fh-num {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 24px;
  font-weight: 700;
  line-height: 1;
  color: #4ade80;
  text-shadow: 0 1px 3px rgba(0,0,0,0.95);
}
.follow-hp .fh-num svg { filter: drop-shadow(0 1px 2px rgba(0,0,0,0.8)); }
.follow-hp.mid .fh-num { color: #ffb000; }
.follow-hp.low .fh-num { color: #ff5a4e; }
.follow-hp.na .fh-num { color: rgba(203, 213, 225, 0.6); font-size: 19px; }
.follow-hp.na .fh-num svg { opacity: 0.35; }
.follow-hp.stale .fh-num { opacity: 0.62; }
.follow-hp.stale::after {
  content: "\\2248";
  font-size: 13px;
  font-weight: 700;
  color: rgba(255, 176, 0, 0.85);
}
:host(.spec-gui) .follow-hp { bottom: 118px; }

@container (max-width: 720px) { .follow-hp { bottom: 66px; } .follow-hp .fh-name { max-width: 118px; } }
@media (max-width: 720px) { .follow-hp { bottom: 66px; } .follow-hp .fh-name { max-width: 118px; } }
:host(.spec-gui) .follow-hp { bottom: 124px; }
@media (max-width: 720px) { :host(.spec-gui) .follow-hp { bottom: 116px; } }

.hud { top: 62px; }

/* While the spectator GUI is up, nothing player-related may sit outside it —
   the screen is the game's spectate screen and nothing else. */
:host(.spec-gui) .sidebar,
:host(.spec-gui) .radar { display: none !important; }
:host(.spec-gui) .controls { bottom: 60px; }

/* Stance control kept in the DOM for the widget's ui handle, never shown:
   the camera is locked to first person. */
.spec-stance { display: none !important; }

.spec-cycle {
  pointer-events: auto;
  min-width: 36px;
  height: 30px;
  padding: 0 10px;
  border: 1px solid rgba(255, 176, 0, 0.55);
  border-radius: 3px;
  background: rgba(8, 8, 8, 0.6);
  color: #ffb000;
  font: 700 18px Verdana, "Segoe UI", Tahoma, sans-serif;
  line-height: 1;
  cursor: pointer;
  user-select: none;
}
.spec-cycle:hover { background: rgba(255, 176, 0, 0.16); }
.spec-cycle:focus-visible { outline: 2px solid #ffd24d; outline-offset: 2px; }

.vitals {
  position: absolute;
  left: 14px;
  bottom: 64px;
  z-index: 15;
  direction: ltr;
  display: flex;
  flex-direction: column;
  gap: 5px;
  pointer-events: none;
  user-select: none;
}
.vital-row { display: flex; align-items: center; gap: 8px; }
.vital-icon { width: 22px; height: 22px; display: grid; place-items: center; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.8)); }
.vital-bar {
  width: 138px;
  height: 11px;
  border-radius: 3px;
  background: rgba(6, 8, 12, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.14);
  overflow: hidden;
}
.vital-fill { height: 100%; width: 100%; transition: width 0.15s linear; }
.vital-fill.hp { background: linear-gradient(#8aff9e, #2faf4e); }
.vital-fill.hp.low { background: linear-gradient(#ff8a7a, #d42a1e); }
.vital-fill.armor { background: linear-gradient(#8ec6ff, #2f6fd0); }
.vital-num {
  min-width: 40px;
  font-family: Impact, Haettenschweiler, "Arial Black", sans-serif;
  font-size: 24px;
  letter-spacing: 0.04em;
  font-variant-numeric: tabular-nums;
  text-shadow: 0 2px 3px rgba(0, 0, 0, 0.85);
}
.vital-num.hp { color: #8aff9e; }
.vital-num.armor { color: #8ec6ff; }
.money {
  margin-left: 30px;
  font-family: Impact, Haettenschweiler, "Arial Black", sans-serif;
  font-size: 17px;
  letter-spacing: 0.08em;
  color: #ffd64f;
  text-shadow: 0 2px 3px rgba(0, 0, 0, 0.85);
  font-variant-numeric: tabular-nums;
}

.weapon-box {
  position: absolute;
  right: 14px;
  bottom: 64px;
  z-index: 15;
  direction: ltr;
  text-align: right;
  pointer-events: none;
  user-select: none;
}
.weapon-name {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ffb54a;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
  margin-bottom: 1px;
}
.ammo-line {
  font-family: Impact, Haettenschweiler, "Arial Black", sans-serif;
  color: #f5f7fa;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.9);
  font-variant-numeric: tabular-nums;
  line-height: 1;
}
.ammo-clip { font-size: 44px; letter-spacing: 0.04em; }
.ammo-sep { font-size: 24px; color: rgba(255, 255, 255, 0.4); margin: 0 6px; }
.ammo-reserve { font-size: 22px; color: rgba(245, 247, 250, 0.75); }

.bomb-bar {
  position: absolute;
  top: 37%;
  left: 50%;
  transform: translateX(-50%);
  width: 240px;
  z-index: 15;
  direction: ltr;
  text-align: center;
  pointer-events: none;
  user-select: none;
}
.bomb-track {
  height: 12px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(6, 8, 12, 0.75);
  overflow: hidden;
}
.bomb-fill { height: 100%; background: linear-gradient(#ffb03a, #ff4d2e); width: 0; }
.bomb-time {
  margin-top: 3px;
  font-family: Impact, Haettenschweiler, "Arial Black", sans-serif;
  font-size: 18px;
  color: #ffd64f;
  text-shadow: 0 2px 3px rgba(0, 0, 0, 0.9);
  font-variant-numeric: tabular-nums;
}

/* Tab scoreboard */
.tab-board {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgba(4, 6, 10, 0.55);
  z-index: 30;
  direction: ltr;
  pointer-events: none;
  user-select: none;
}
.tab-inner {
  width: min(600px, 94%);
  padding: 12px 16px 14px;
  border: 1px solid var(--csv-border);
  border-radius: 12px;
  background: rgba(10, 13, 19, 0.92);
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(4px);
  pointer-events: auto;
}
.tab-title {
  text-align: center;
  color: var(--csv-muted);
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 10px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tab-cols { display: flex; gap: 14px; }
.tab-team { flex: 1; min-width: 0; }
.tab-team-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 3px 8px;
  border-radius: 6px;
  font-family: Impact, Haettenschweiler, "Arial Black", sans-serif;
  letter-spacing: 0.08em;
  font-size: 14px;
  color: #0d0f13;
}
.tab-team.t .tab-team-head { background: #e6683c; }
.tab-team.ct .tab-team-head { background: #4f9ad6; }
.tab-team-score { font-size: 19px; }
.tab-col-head,
.tab-row {
  display: grid;
  grid-template-columns: 1fr 44px 48px;
  gap: 4px;
  padding: 2px 8px;
}
.tab-col-head {
  color: var(--csv-muted);
  font-size: 9px;
  letter-spacing: 0.14em;
  border-bottom: 1px solid var(--csv-border);
  margin: 4px 0 2px;
}
.tab-row { font-size: 11.5px; border-radius: 4px; cursor: pointer; }
.tab-row:nth-child(odd) { background: rgba(255, 255, 255, 0.03); }
.tab-row:hover { background: rgba(255, 255, 255, 0.08); }
.tab-row.followed { background: rgba(240, 166, 60, 0.18); box-shadow: inset 2px 0 0 var(--csv-accent); }
.tab-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tab-stat { text-align: right; font-variant-numeric: tabular-nums; color: #cdd5df; }
.tab-col-head .tab-stat { color: inherit; }

.tab-toggle { width: auto; padding: 0 8px; font-size: 11px; font-weight: 800; letter-spacing: 0.08em; }

.radar-toggle { width: auto; padding: 0 8px; font-size: 10px; font-weight: 800; letter-spacing: 0.08em; }

/* Top-left radar chip, like the game's radar position. */
.radar {
  position: absolute;
  top: 14px;
  left: 12px;
  width: 176px;
  z-index: 24;
  border: 1px solid rgba(126, 240, 168, 0.28);
  border-radius: 12px;
  background: rgba(5, 10, 7, 0.88);
  box-shadow: 0 4px 22px rgba(0, 0, 0, 0.55);
  overflow: hidden;
  pointer-events: none;
  user-select: none;
}
.radar-canvas { position: relative; inset: auto; display: block; width: 100%; height: auto; aspect-ratio: 1 / 1; }
.radar-map {
  padding: 4px 6px 5px;
  text-align: center;
  font-size: 9.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(126, 240, 168, 0.85);
  border-top: 1px solid rgba(126, 240, 168, 0.14);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
@container (max-width: 720px) { .radar { width: 128px; } }
@media (max-width: 720px) { .radar { width: 128px; } }

@container (max-width: 720px) {
  .vitals, .weapon-box { bottom: 58px; }
  .vital-bar { width: 96px; }
  .vital-num { font-size: 20px; min-width: 32px; }
  .ammo-clip { font-size: 34px; }
  .ammo-reserve { font-size: 17px; }
  .tab-inner { padding: 8px 10px 10px; }
  .tab-cols { gap: 8px; }
  .tab-col-head, .tab-row { grid-template-columns: 1fr 32px 38px; padding-left: 5px; padding-right: 5px; }
}

@media (max-width: 720px) {
  .vitals, .weapon-box { bottom: 58px; }
  .vital-bar { width: 96px; }
  .vital-num { font-size: 20px; min-width: 32px; }
  .ammo-clip { font-size: 34px; }
  .ammo-reserve { font-size: 17px; }
  .tab-inner { padding: 8px 10px 10px; }
  .tab-cols { gap: 8px; }
  .tab-col-head, .tab-row { grid-template-columns: 1fr 32px 38px; padding-left: 5px; padding-right: 5px; }
}

/* --- transport --- */

.controls {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border: 1px solid var(--csv-border);
  border-radius: 12px;
  background: var(--csv-panel);
  z-index: 25;
}

.icon-button {
  width: 32px;
  height: 32px;
  flex: none;
  border: 1px solid var(--csv-border);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
  color: var(--csv-text);
  font-size: 13px;
  cursor: pointer;
}
.icon-button:hover { background: rgba(255, 255, 255, 0.11); }

.time { font-variant-numeric: tabular-nums; color: var(--csv-muted); font-size: 12.5px; flex: none; }

.scrubber { flex: 1; min-width: 60px; accent-color: var(--csv-accent); }
.brightness { width: 72px; accent-color: var(--csv-accent); }
.light-panel { position:absolute; right:12px; bottom:calc(100% + 8px); width:min(220px, calc(100% - 24px)); box-sizing:border-box; padding:12px; border:1px solid var(--csv-border); border-radius:10px; background:#111824; color:#fff; box-shadow:0 8px 24px #000a; direction:rtl; }
.light-panel[hidden] { display:none; }
.light-panel label { display:flex; justify-content:space-between; gap:10px; font-size:13px; font-weight:700; }
.light-panel .brightness { display:block; width:100%; height:28px; margin:7px 0 0; cursor:pointer; touch-action:pan-x; }

.control { display: flex; align-items: center; gap: 5px; flex: none; font-size: 12px; color: var(--csv-muted); }

.control select,
.control input[type="range"] {
  background: rgba(255, 255, 255, 0.06);
  color: var(--csv-text);
  border: 1px solid var(--csv-border);
  border-radius: 6px;
  padding: 3px 5px;
  font: inherit;
  max-width: 120px;
  accent-color: var(--csv-accent);
}

/* Narrow embeds drop the sidebar and the secondary controls rather than
   letting the transport bar wrap into a wall of widgets. */
@container (max-width: 720px) {
  .sidebar { display: none; }
  .control.optional { display: none; }
}

@media (max-width: 720px) {
  .sidebar { display: none; }
  .control.optional { display: none; }
}
`
), lo = "تعذّر تحميل الديمو — التحميل انقطع. حاول مرة أخرى.", as = "تعذّر قراءة الديمو — الملف تالف أو ليس ديمو CS 1.6 صالحًا.", $m = {
  assets: "/assets",
  autoplay: !0,
  mode: "eye",
  startTime: 0,
  speed: 1,
  brightness: 1.1,
  volume: 0.7,
  esp: !0,
  radar: !0,
  spectateCam: !0,
  controls: !0,
  roster: !0,
  nameTags: !0,
  keyboard: !0
};
/** Lighting presets cycled by the ☀ button (and the L key). */
const GO_LIGHT_PRESETS = [
  { v: 1.1, ar: "عادي", key: "normal" },
  { v: 2.1, ar: "ساطع", key: "bright" },
  { v: 0.55, ar: "داكن", key: "dark" }
];
class Zo {
  element;
  shadow;
  options;
  viewer;
  listeners = /* @__PURE__ */ new Map();
  ui;
  replay = null;
  tabHeld = !1;
  tabLatched = !1;
  lastHudSync = -1;
  playing = !1;
  time = 0;
  rate = 1;
  lastTick = performance.now();
  lastSidebarSync = -1;
  destroyed = !1;
  held = /* @__PURE__ */ new Set();
  /** TeamScore split by side, precomputed on load. */
  hudSeries = null;
  lastFreeTick = performance.now();
  /** True while the recording was a spectator cam: the whole screen is the game's spectate GUI. */
  specGui = !1;
  /** Volume to come back to when unmuting. */
  mutedFrom = 0.7;
  resizeObserver = null;
  constructor(t, e = {}) {
    this.element = t, this.options = { ...$m, ...e }, this.rate = this.options.speed, this.shadow = t.shadowRoot ?? t.attachShadow({ mode: "open" }), this.shadow.replaceChildren();
    const n = document.createElement("style");
    n.textContent = Ym, this.shadow.append(n), this.ui = this.buildDom(), this.viewer = new qm({
      canvas: this.ui.canvas,
      assetBaseUrl: this.options.assets,
      volume: this.options.volume
    }), this.viewer.showNameTags = this.options.nameTags, this.options.mode = "eye", this.viewer.setMode("eye"), this.viewer.onFollowChange = (i) => {
      this.ui.follow.value = String(i), this.renderRoster(), this.emit("followchange", i);
    }, this.viewer.onFrame = () => this.renderEspFrame(), this.bindInput(), this.observeSize(), e.demo !== void 0 && this.load(e.demo).catch(() => {
      if (this.ui.error.hidden) {
        const i = "تعذّر تشغيل الديمو. تحقق من اتصالك وتوفّر الخريطة ثم أعد المحاولة.";
        this.showError(i), this.emit("error", new Error(i));
      }
    });
  }
  // --- public API ---------------------------------------------------------
  /** Loads a demo, replacing whatever is playing. Resolves once it is ready. */
  async load(t) {
    const e = await this.fetchDemo(t);
    this.showError(null), this.setProgress(0, "Decoding demo");
    const n = await this.decode(e);
    this.replay = {
      mapName: n.mapName,
      hostName: n.hostName,
      duration: n.duration,
      players: n.players.map((o) => ({
        ...o,
        isHltvProxy: !1,
        track: Ha(o.track)
      })),
      entities: (n.entities ?? []).map((o) => ({
        ...o,
        track: Ha(o.track)
      })),
      effects: n.effects ?? [],
      models: new Map(n.models),
      kills: n.kills,
      chat: n.chat,
      rounds: n.rounds,
      sounds: n.sounds,
      muzzles: n.muzzles ?? [],
      hud: {
        ...n.hud ?? {
          localSlot: null,
          isHltv: !0,
          health: [],
          armor: [],
          money: [],
          weapon: [],
          ammo: [],
          teamScore: [],
          scoreboard: [],
          roundTime: [],
          barTime: [],
          corpses: [],
          corpseEntities: [],
          playerStatus: [],
          solidEvents: [],
          bombEvents: [],
          weapons: [],
          spectating: [],
          screenFades: [],
          specHealth: []
        },
        weapons: new Map(n.hud?.weapons ?? [])
      }
    }, this.setProgress(0.75, `Loading ${this.replay.mapName}`), await this.viewer.loadMap(this.replay.mapName), this.setProgress(0.95, "Preparing players");
    const i = this.options.follow ?? this.replay.hud.localSlot ?? void 0;
    i !== void 0 && (this.viewer.followSlot = i), this.viewer.setReplay(this.replay);
    const r = /* @__PURE__ */ new Set();
    for (const o of this.replay.models.values())
      o.startsWith("models/player/") && r.add(o);
    this.viewer.preloadModels(r), this.applySpectatorCam(), this.viewer.setBrightness(this.options.brightness), this.hudSeries = {
      teamT: this.replay.hud.teamScore.filter((o) => o.team === an),
      teamCT: this.replay.hud.teamScore.filter((o) => o.team === _n)
    }, this.ui.matchMap.textContent = `${this.replay.mapName} · ${this.replay.players.length} players`, this.ui.matchServer.textContent = this.replay.hostName, this.ui.duration.textContent = uo(this.replay.duration), this.fillFollowSelect(), this.ui.loading.hidden = !0, this.ui.sidebar.hidden = !this.options.roster, this.ui.controls.hidden = !this.options.controls, this.ui.esp.classList.toggle("active", this.options.esp), this.ui.esp.setAttribute("aria-pressed", String(this.options.esp)), this.time = Math.min(Math.max(this.options.startTime, 0), this.replay.duration), this.lastTick = performance.now(), this.syncTransport(!0), this.viewer.start(() => this.tick()), this.options.autoplay ? this.play() : this.pause();
    const a = this.summary();
    return this.emit("ready", a), a;
  }
  /**
   * Snapshot of the current 3D frame as a PNG. Uses `canvas.toBlob` /
   * `toDataURL` so Firefox and Safari (no `ImageCapture`) still get a picture
   * instead of a black rectangle. Requires `preserveDrawingBuffer`.
   */
  capturePng() {
    this.viewer.render(this.time);
    const t = this.ui.canvas;
    return new Promise((e, n) => {
      if (typeof t.toBlob == "function") {
        t.toBlob((i) => i ? e(i) : n(new Error("empty snapshot")), "image/png");
        return;
      }
      try {
        const i = t.toDataURL("image/png"), r = i.indexOf(","), a = atob(r >= 0 ? i.slice(r + 1) : ""), o = new Uint8Array(a.length);
        for (let l = 0; l < a.length; l++) o[l] = a.charCodeAt(l);
        e(new Blob([o], { type: "image/png" }));
      } catch (i) {
        n(i instanceof Error ? i : new Error("snapshot failed"));
      }
    });
  }
  /** Web Audio mix for MediaRecorder — taps `createMediaStreamDestination()`, not `destination.stream`. */
  audioCaptureStream() {
    return this.viewer.audio.resume(), this.viewer.audio.captureStream;
  }
  play() {
    !this.replay || this.playing || (this.playing = !0, this.lastTick = performance.now(), this.ui.play.textContent = "❚❚", this.viewer.audio.resume(), this.emit("play", void 0));
  }
  pause() {
    this.playing && (this.playing = !1, this.ui.play.textContent = "▶", this.viewer.audio.suspend(), this.emit("pause", void 0));
  }
  toggle() {
    this.playing ? this.pause() : this.play();
  }
  seek(t) {
    this.replay && (this.time = Math.min(Math.max(t, 0), this.replay.duration), this.viewer.resetSpectatorStick(), this.viewer.rig.reframe(), this.syncTransport(!0));
  }
  setSpeed(t) {
    this.rate = t, this.ui.speed.value = String(t);
  }
  setMode(t) {
    this.options.mode = "eye", this.viewer.setMode("eye"), this.ui.mode.value = "eye";
  }
  setBrightness(t) {
    this.options.brightness = t, this.viewer.setBrightness(t), this.ui.brightness.value = String(t), this.ui.lightValue.textContent = `${Math.round(t * 100)}%`, this.ui.brightness.setAttribute("aria-valuetext", `${Math.round(t * 100)}%`), this.syncLightButton();
  }
  /** Cycles عادي ← ساطع ← داكن and applies it to the map lighting. */
  cycleLight() {
    const t = GO_LIGHT_PRESETS.findIndex((e) => Math.abs(e.v - (this.options.brightness ?? 1.1)) < 0.05);
    this.setBrightness(GO_LIGHT_PRESETS[(t + 1) % GO_LIGHT_PRESETS.length].v);
  }
  /** Keeps the ☀ button's tooltip and tint in sync with the active preset. */
  syncLightButton() {
    if (!this.ui.lightBtn) return;
    if (this.ui.lightValue) this.ui.lightValue.textContent = `${Math.round((this.options.brightness ?? 1.1) * 100)}%`;
    const t = GO_LIGHT_PRESETS.find((e) => Math.abs(e.v - (this.options.brightness ?? 1.1)) < 0.05);
    t ? (this.ui.lightBtn.dataset.mode = t.key, this.ui.lightBtn.title = `الإضاءة: ${t.ar} — انقر لضبط السطوع (L للتبديل)`) : (this.ui.lightBtn.dataset.mode = "custom", this.ui.lightBtn.title = `الإضاءة: ${Math.round((this.options.brightness ?? 1.1) * 100)}% (L)`);
  }
  /** Turns the ESP overlay on or off. */
  setEsp(t) {
    this.options.esp = t, this.ui.esp.classList.toggle("active", t), this.ui.esp.setAttribute("aria-pressed", String(t)), t || this.clearEsp();
  }
  /** Sound volume, 0 to 1. */
  setVolume(t) {
    this.viewer.audio.setVolume(t), this.ui.volume.value = String(t), this.ui.mute.textContent = t > 0 ? "🔊" : "🔇";
  }
  follow(t) {
    this.viewer.spectatorTarget = null, this.viewer.resetSpectatorStick(), this.viewer.setFollow(t), this.ui.follow.value = String(t), this.renderRoster(), this.emit("followchange", t);
  }
  /** Point the camera at the player the recording spectator was watching. */
  applySpectatorCam() {
    const t = this.replay?.hud;
    if (!t || !this.options.spectateCam || t.spectating.length === 0) {
      this.viewer.spectatorTarget = null;
      return;
    }
    const e = new Set((this.replay?.players ?? []).map((i) => i.slot)), n = t.spectating.find((i) => e.has(i.slot));
    n && this.viewer.followSlot !== n.slot && this.viewer.setFollow(n.slot), this.viewer.spectatorTarget = (i) => {
      const r = ue(t.spectating, i);
      return r && e.has(r.slot) ? r.slot : null;
    };
  }
  players() {
    return this.summary().players;
  }
  get currentTime() {
    return this.time;
  }
  get duration() {
    return this.replay?.duration ?? 0;
  }
  get isPlaying() {
    return this.playing;
  }
  on(t, e) {
    let n = this.listeners.get(t);
    return n || this.listeners.set(t, n = /* @__PURE__ */ new Set()), n.add(e), () => n.delete(e);
  }
  destroy() {
    this.destroyed || (this.destroyed = !0, this.pause(), this.viewer.dispose(), this.resizeObserver?.disconnect(), window.removeEventListener("keydown", this.onKeyDown), window.removeEventListener("keyup", this.onKeyUp), this.listeners.clear(), this.shadow.replaceChildren());
  }
  // --- internals ----------------------------------------------------------
  summary() {
    const t = this.replay;
    return t ? {
      mapName: t.mapName,
      hostName: t.hostName,
      duration: t.duration,
      players: t.players.map((e) => ({ slot: e.slot, name: e.name, team: e.team })),
      kills: t.kills.length,
      rounds: t.rounds.length
    } : { mapName: "", hostName: "", duration: 0, players: [], kills: 0, rounds: 0 };
  }
  failLoad(t) {
    const e = new Error(t);
    throw this.showError(t), this.emit("error", e), e;
  }
  async fetchDemo(t) {
    if (typeof t == "string") return this.fetchDemoUrl(t);
    let e;
    t instanceof Blob ? e = await t.arrayBuffer() : t instanceof Uint8Array ? e = t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength) : e = t;
    try {
      this.assertDemoBytes(e, e.byteLength);
    } catch {
      this.failLoad(as);
    }
    return e;
  }
  async fetchDemoUrl(t) {
    let n = null;
    for (let i = 0; i < 3; i++)
      try {
        return this.setProgress(0, i === 0 ? "Downloading demo" : `Retrying download (${i + 1}/3)`), await this.readDemoBody(t);
      } catch (r) {
        n = r instanceof Error ? r : new Error(String(r)), /not-a-demo/i.test(n.message) && this.failLoad(as), i < 2 && await new Promise((a) => setTimeout(a, 500 * (i + 1)));
      }
    this.failLoad(lo);
  }
  /**
   * Streams the demo with a 15s stall watchdog. `reader.cancel()` resolves the
   * next `read()` as `{ done: true }` with no error — without a `stalled` flag
   * that looks like a successful short file and skips the retry.
   */
  async readDemoBody(t) {
    const e = await fetch(t, { cache: "no-store" });
    if (!e.ok) throw new Error(`HTTP ${e.status}`);
    const n = Number(e.headers.get("content-length")) || 0, i = e.body?.getReader();
    if (!i) {
      const h = await e.arrayBuffer();
      return this.assertDemoBytes(h, n), h;
    }
    const r = [];
    let a = 0, o = !1;
    for (; ; ) {
      const h = new Promise((g) => {
        setTimeout(() => g("stall"), 15e3);
      }), u = await Promise.race([i.read(), h]);
      if (u === "stall") {
        o = !0, await i.cancel();
        break;
      }
      const { done: d, value: f } = u;
      if (d) break;
      f && f.byteLength && (r.push(f), a += f.byteLength, n > 0 && this.setProgress(Math.min(a / n, 1) * 0.15, "Downloading demo"));
    }
    if (o || n > 0 && a < n)
      throw new Error(`interrupted (${a} of ${n || "?"} bytes)`);
    const l = new Uint8Array(a);
    let c = 0;
    for (const h of r)
      l.set(h, c), c += h.byteLength;
    return this.assertDemoBytes(l.buffer, n), l.buffer;
  }
  assertDemoBytes(t, e) {
    if (t.byteLength < 64) throw new Error("interrupted (file too small)");
    if (e > 0 && t.byteLength < e * 0.98)
      throw new Error(`interrupted (${t.byteLength} of ${e} bytes)`);
    if (new TextDecoder("latin1").decode(new Uint8Array(t, 0, 6)) !== "HLDEMO") throw new Error("not-a-demo");
  }
  decode(t) {
    const e = new np();
    return new Promise((n, i) => {
      e.onmessage = (r) => {
        const a = r.data;
        a.type === "progress" ? (this.setProgress(a.fraction * 0.7, a.stage), this.emit("progress", { fraction: a.fraction * 0.7, stage: a.stage })) : a.type === "done" ? n(a) : i(new Error(a.message));
      }, e.onerror = (r) => i(new Error(r.message || "Demo worker failed")), e.postMessage({ bytes: t }, [t]);
    }).catch(() => {
      this.failLoad(as);
    }).finally(() => e.terminate());
  }
  tick() {
    const t = performance.now(), e = (t - this.lastTick) / 1e3;
    return this.lastTick = t, this.playing && this.replay && (this.time += e * this.rate, this.time >= this.replay.duration && (this.time = this.replay.duration, this.pause()), this.syncTransport(!1)), this.stepFreeCamera(t), this.time;
  }
  stepFreeCamera(t) {
    const e = Math.min((t - this.lastFreeTick) / 1e3, 0.1);
    if (this.lastFreeTick = t, this.viewer.rig.mode !== "free") return;
    const n = (this.held.has("KeyW") ? 1 : 0) - (this.held.has("KeyS") ? 1 : 0), i = (this.held.has("KeyD") ? 1 : 0) - (this.held.has("KeyA") ? 1 : 0), r = (this.held.has("KeyE") ? 1 : 0) - (this.held.has("KeyQ") ? 1 : 0);
    (n || i || r) && this.viewer.rig.moveFree(n, i, r, e, this.held.has("ShiftLeft") || this.held.has("ShiftRight"));
  }
  /**
   * Draws the ESP overlay for the frame that was just rendered: a box per
   * visible player (through walls, because it never consults depth), name and
   * distance on top, team colours. Also drives the flashbang whiteout.
   */
  /** The classic CS scope: black outside the lens, crosshair inside. */
  drawScope(t, e, n) {
    const i = e / 2, r = n / 2, a = Math.min(e, n) * 0.46;
    t.fillStyle = "#05080c", t.beginPath(), t.rect(0, 0, e, n), t.arc(i, r, a, 0, Math.PI * 2), t.fill("evenodd"), t.lineWidth = a * 0.085, t.strokeStyle = "#0d1014", t.beginPath(), t.arc(i, r, a - a * 0.0425, 0, Math.PI * 2), t.stroke(), t.lineWidth = Math.max(1.5, a * 0.018), t.strokeStyle = "rgba(255, 255, 255, 0.14)", t.beginPath(), t.arc(i, r, a * 0.955, 0, Math.PI * 2), t.stroke();
    const o = Math.max(1.2, e * 22e-4);
    t.strokeStyle = "rgba(6, 8, 10, 0.95)", t.lineWidth = o, t.beginPath(), t.moveTo(i - a, r), t.lineTo(i + a, r), t.moveTo(i, r - a), t.lineTo(i, r + a), t.stroke(), t.fillStyle = "rgba(6, 8, 10, 0.95)", t.beginPath(), t.arc(i, r, o * 1.7, 0, Math.PI * 2), t.fill();
  }
  renderEspFrame() {
    const t = this.ui.espCanvas, e = t.getContext("2d"), n = this.viewer.flashIntensity;
    if (this.ui.whiteout.style.opacity = n > 0.01 ? n.toFixed(3) : "0", !e) return;
    const i = Math.min(window.devicePixelRatio || 1, 2), r = this.element.clientWidth, a = this.element.clientHeight;
    if (r === 0 || a === 0) return;
    if ((t.width !== Math.round(r * i) || t.height !== Math.round(a * i)) && (t.width = Math.round(r * i), t.height = Math.round(a * i)), e.setTransform(i, 0, 0, i, 0, 0), e.clearRect(0, 0, r, a), this.viewer.scoped) {
      this.drawScope(e, r, a);
      return;
    }
    if (!this.options.esp || !this.replay) return;
    const o = this.viewer.rig.camera;
    o.updateMatrixWorld();
    const l = new C(), c = this.viewer.espTargets(this.time);
    e.font = '11px system-ui, -apple-system, "Segoe UI", sans-serif', e.textAlign = "center";
    const h = [];
    for (const f of c) {
      l.copy(f.head).project(o);
      const g = l.z > 1, _ = (l.x + 1) / 2 * r, m = (1 - l.y) / 2 * a;
      l.copy(f.position).project(o);
      const p = l.z > 1, E = (l.x + 1) / 2 * r, y = (1 - l.y) / 2 * a;
      if (p && g) continue;
      let x = _, w = m, T = y;
      p ? (x = _, T = a + 40) : g && (x = E, w = -40, T = y);
      // ESP must stay legible at long range: larger minimum box and a thicker
      // stroke whenever the projected box is small.
      const R = Math.max(34, T - w), P = ce.clamp(R * 0.46, 20, 150), b = x - P / 2, S = `#${(Ke[f.team] ?? Ke[0]).toString(16).padStart(6, "0")}`;
      e.strokeStyle = S, e.lineWidth = T - w < 44 ? 2.6 : 1.8, e.globalAlpha = 0.95, e.strokeRect(b, w, P, R);
      const L = Math.min(7, P * 0.3);
      e.lineWidth = 2.4, e.beginPath();
      for (const [I, z, W, G] of [
        [b, w, 1, 1],
        [b + P, w, -1, 1],
        [b, w + R, 1, -1],
        [b + P, w + R, -1, -1]
      ])
        e.moveTo(I, z + G * L), e.lineTo(I, z), e.lineTo(I + W * L, z);
      e.stroke();
      const O = Math.round(f.distance * 0.0254);
      h.push({ cx: x, y: Math.max(12, w) - 2, label: `${f.name} · ${O}m`, color: S });
    }
    h.sort((f, g) => f.y - g.y);
    const u = [], d = 3;
    for (const f of h) {
      const _ = e.measureText(f.label).width / 2 + d;
      let m = f.y;
      for (let p = 0; p < 6; p++) {
        const E = { x0: f.cx - _, y0: m - 13, x1: f.cx + _, y1: m + 1 };
        if (!u.some((x) => x.x0 < E.x1 && x.x1 > E.x0 && x.y0 < E.y1 && x.y1 > E.y0)) {
          u.push(E);
          break;
        }
        m -= 15;
      }
      e.globalAlpha = 1, e.fillStyle = "rgba(8, 10, 14, 0.72)", e.fillRect(f.cx - _, m - 12, _ * 2, 14), e.fillStyle = f.color, e.fillText(f.label, f.cx, m - 1);
    }
    e.globalAlpha = 1;
  }
  clearEsp() {
    const t = this.ui.espCanvas.getContext("2d");
    t && t.clearRect(0, 0, this.ui.espCanvas.width, this.ui.espCanvas.height);
  }
  syncTransport(t) {
    if (this.replay && (this.ui.time.textContent = uo(this.time), this.ui.scrubber.value = String(Math.round(this.time / this.replay.duration * 1e3)), this.emit("timeupdate", this.time), (t || Math.abs(this.time - this.lastHudSync) > 0.1) && (this.lastHudSync = this.time, this.renderHud(), this.renderRadar()), t || Math.abs(this.time - this.lastSidebarSync) > 0.4)) {
      this.lastSidebarSync = this.time, this.renderRoster();
      for (const e of this.ui.follow.options) e.hidden = this.viewer.isDead(Number(e.value), this.time);
      this.renderFeed(), this.renderBanner(), this.renderTabBoard();
    }
  }
  renderRoster() {
    if (!(!this.replay || !this.options.roster))
      try {
        this.renderRosterBody();
      } catch (t) {
        console.warn("roster render failed", t);
      }
  }
  renderRosterBody() {
    if (!this.replay) return;
    const t = this.viewer.presentPlayers(this.time), e = /* @__PURE__ */ new Map([
      [an, []],
      [_n, []],
      [0, []]
    ]);
    for (const n of t) (e.get(n.team) ?? e.get(0)).push(n);
    this.ui.roster.replaceChildren();
    for (const [n, i, r] of [
      [an, "Terrorists", "t"],
      [_n, "Counter-Terrorists", "ct"],
      [0, "Unassigned", ""]
    ]) {
      const a = e.get(n);
      if (!a?.length) continue;
      const o = rt("div", "team-group"), l = rt("div", `team-label ${r}`);
      l.textContent = `${i} (${a.length})`, o.append(l);
      for (const { player: c } of a) {
        const h = rt("button", "roster-row" + (c.slot === this.viewer.followedSlot(this.time) ? " active" : ""));
        h.type = "button";
        const u = rt("span", "dot");
        u.style.background = `#${(Ke[n] ?? Ke[0]).toString(16).padStart(6, "0")}`;
        const d = rt("span", "name");
        d.textContent = c.name, h.append(u, d), o.append(h);
      }
      this.ui.roster.append(o);
    }
  }
  renderFeed() {
    if (!this.replay || !this.options.roster) return;
    const t = this.replay.kills.filter((e) => e.time <= this.time && e.time > this.time - 12).slice(-6);
    this.ui.feedTitle.hidden = t.length === 0, this.ui.feed.replaceChildren();
    for (const e of t) {
      const n = rt("div", "kill-row"), i = rt("span", "who");
      i.textContent = e.attacker;
      const r = rt("span", "who");
      if (r.textContent = e.victim, n.append(i, ` ${e.weapon} → `, r), e.headshot) {
        const a = rt("span", "hs");
        a.textContent = " HS", n.append(a);
      }
      this.ui.feed.append(n);
    }
  }
  renderBanner() {
    if (!this.replay) return;
    const t = [...this.replay.rounds].reverse().find((e) => e.time <= this.time && e.time > this.time - 6);
    this.ui.banner.textContent = t?.label ?? "", this.ui.banner.classList.toggle("show", !!t);
  }
  /**
   * Draws the game-style HUD for replay time `this.time`.
   *
   * The POV half (health/armour/weapon/ammo/money) only means anything for
   * the recording player, so it shows only while the camera follows that
   * slot; the score bug and the round clock are the spectator's view and
   * always draw. Series are timestamped, so scrubbing works exactly like
   * playback.
   */
  /**
   * Resolves the spectator-recorded SpecHealth that belongs to followed slot
   * `slot` at replay time `e` (v111 semantics kept byte-for-byte: only the
   * target the spectator was actually recording when the message arrived).
   * Returns { valid, value }.
   */
  _specHpAt(n, e, slot) {
    const m = ue(n.specHealth, e), recorded = ue(n.spectating, e);
    // A health message is normally sent only when the value changes. Keep
    // it until the recorded target changes or a later round timer arrives,
    // rather than discarding an unchanged value after ten seconds.
    const targetAtHealth = m !== null ? ue(n.spectating, m.t) : null;
    const round = ue(n.roundTime, e);
    let valid = m !== null && recorded !== null && recorded.slot === slot && targetAtHealth !== null && targetAtHealth.slot === slot && (!round || round.t <= m.t);
    if (valid) for (let q = n.spectating.length - 1; q >= 0; q--) {
      const change = n.spectating[q];
      if (change.t > e) continue;
      if (change.t <= m.t) break;
      if (change.slot !== slot) { valid = false; break; }
    }
    return { valid, value: valid ? m.v : null };
  }
  /**
   * Most recent SpecHealth attributed to `slot` within `maxAge` seconds of
   * replay time `e`. The HLTV director revisits players, leaving a short
   * tail of still-trustworthy values; anything older is refused rather
   * than showing stale health as if it were current. Null when none.
   */
  _specHpRecent(n, e, slot, maxAge = 8) {
    for (let q = n.specHealth.length - 1; q >= 0; q--) {
      const m = n.specHealth[q];
      if (m.t > e) continue;
      if (e - m.t > maxAge) return null;
      const rec = ue(n.spectating, m.t);
      if (rec && rec.slot === slot) return { v: m.v, age: e - m.t };
    }
    return null;
  }
  renderHud() {
    const t = this.replay;
    if (!t) return;
    const e = this.time, n = t.hud, i = this.viewer.followedSlot(e);
    i !== null && document.activeElement !== this.ui.follow && this.ui.follow.value !== String(i) && (this.ui.follow.value = String(i));
    const r = ue(n.spectating, e), a = r !== null && e - r.t < 4, o = n.localSlot !== null && i === n.localSlot && !a && n.health.length > 0;
    if (this.ui.vitals.hidden = !o, o) {
      const u = cr(ue(n.health, e)?.v ?? 100), d = cr(ue(n.armor, e)?.v ?? 0);
      this.ui.hpNum.textContent = String(u), this.ui.hpFill.style.width = `${u}%`, this.ui.hpFill.classList.toggle("low", u <= 20), this.ui.armorNum.textContent = String(d), this.ui.armorFill.style.width = `${Math.min(d, 100)}%`, n.money.length > 0 ? (this.ui.money.textContent = Qm(ue(n.money, e)?.v ?? 0), this.ui.money.hidden = !1) : this.ui.money.hidden = !0;
    }
    if (o) {
      const u = ue(n.weapon, e);
      if (u && u.id > 0) {
        const d = n.weapons.get(u.id);
        this.ui.weaponName.textContent = jm(u.id, d?.name), this.ui.ammoClip.textContent = String(u.clip);
        const f = d?.primaryAmmo, g = f !== void 0 && f >= 0 ? ig(n.ammo, e, f) : null;
        g !== null ? (this.ui.ammoReserve.textContent = String(g), this.ui.ammoReserve.hidden = !1, this.ui.ammoSep.hidden = !1) : (this.ui.ammoReserve.hidden = !0, this.ui.ammoSep.hidden = !0), this.ui.weaponBox.hidden = !1;
      } else
        this.ui.weaponBox.hidden = !0;
    } else
      this.ui.weaponBox.hidden = !0;
    const l = !!(this.replay && this.options.spectateCam && n.spectating.length > 0);
    this.specGui = l, this.element.classList.contains("spec-gui") !== l && this.element.classList.toggle("spec-gui", l), this.ui.sidebar.hidden = l || !this.options.roster, this.viewer.showNameTags = this.options.nameTags && !l;
    const c = l && !o && i !== null;
    if (this.ui.specTop.hidden = !c, this.ui.specBottom.hidden = !c, c) {
      const u = this.hudSeries ? ue(this.hudSeries.teamT, e)?.score ?? 0 : 0, d = this.hudSeries ? ue(this.hudSeries.teamCT, e)?.score ?? 0 : 0;
      this.ui.specT.textContent = `Terrorists : ${u}`, this.ui.specCT.textContent = `Counter-Terrorists : ${d}`;
      const f = ue(n.roundTime, e);
      if (f) {
        const m = Math.max(0, f.v - (e - f.t));
        this.ui.specTimer.textContent = ng(m), this.ui.specTimer.classList.toggle("low", m <= 10);
      } else
        this.ui.specTimer.textContent = "–:––", this.ui.specTimer.classList.remove("low");
      const g = i, _ = t.players.find((m) => m.slot === g);
      if (_ && !this.viewer.isDead(_.slot, e)) {
        // SpecHealth belongs to the player actually recorded by spectator,
        // not necessarily the one chosen manually in this viewer. Never carry
        // a previous target's health over a spectator switch (v112 helper).
        const sp = this._specHpAt(n, e, g);
        if (sp.valid) this._lastSpecHp = { slot: g, v: sp.value };
        // v111: keep the last known health for the same target instead of (—)
        const E = sp.valid ? ` (${cr(sp.value)})` : this._lastSpecHp && this._lastSpecHp.slot === g ? ` (${cr(this._lastSpecHp.v)})` : " (—)";
        this.ui.specName.textContent = `${_.name}${E}`, this.ui.specName.className = `spec-name ${eg(Ho(_, e))}`;
      } else
        this.ui.specName.textContent = _ ? `${_.name} (0)` : "", this.ui.specName.className = "spec-name";
    }
    // Followed-player health chip (v112): always visible while a player is
    // followed and the recorder's big vitals box is not. Real data only —
    // fresh SpecHealth, a ≤8s HLTV-attributed tail (dimmed "≈"), or "—"
    // with an explanatory tooltip when the demo carries no health for
    // this player.
    {
      const fh = this.ui.followHp;
      if (i === null || o) fh.hidden = !0;
      else {
        const pl = t.players.find((m) => m.slot === i);
        if (!pl) fh.hidden = !0;
        else {
          fh.hidden = !1;
          this.ui.followHpName.textContent = pl.name;
          const num = this.ui.followHpVal;
          fh.classList.remove("mid", "low", "na", "stale");
          if (this.viewer.isDead(i, e)) {
            num.textContent = "0";
            fh.title = `${pl.name} — dead`;
          } else {
            const sp = this._specHpAt(n, e, i);
            if (sp.valid) {
              this._lastSpecHp = { slot: i, v: sp.value };
              const hv = cr(sp.value);
              num.textContent = String(hv);
              hv <= 20 ? fh.classList.add("low") : hv <= 49 && fh.classList.add("mid");
              fh.title = `${pl.name} — health ${hv}`;
            } else {
              const rec = this._specHpRecent(n, e, i);
              if (rec) {
                const hv = cr(rec.v);
                num.textContent = String(hv);
                fh.classList.add("stale");
                hv <= 20 ? fh.classList.add("low") : hv <= 49 && fh.classList.add("mid");
                fh.title = `${pl.name} — last known health ${hv} (${Math.max(1, Math.round(rec.age))}s ago)`;
              } else {
                num.textContent = "\u2014";
                fh.classList.add("na");
                fh.title = `${pl.name} — this demo does not record this player's health (only the recorded / spectated player carries health data)`;
              }
            }
          }
        }
      }
    }
    const h = ue(n.barTime, e);
    if (!n.isHltv && !a && n.localSlot === i && h && h.secs > 0 && e - h.t < h.secs * (1 - h.pct / 100)) {
      this.ui.bombBar.hidden = !1;
      const u = Math.max(0, e - h.t), d = Math.max(0, h.secs * (1 - h.pct / 100) - u), f = Math.min(100, h.pct + u / h.secs * 100);
      this.ui.bombFill.style.width = `${f}%`, this.ui.bombTime.textContent = d.toFixed(1);
    } else
      this.ui.bombBar.hidden = !0;
  }
  /**
   * Redraws the radar from the baked floor plan plus this frame's dots.
   * Cheap (one 512² blit + a dozen arcs), but still only on the HUD throttle.
   */
  renderRadar() {
    const t = this.viewer.radarImage, e = this.ui.radarCanvas;
    if (this.specGui || !this.replay || !this.options.radar || !t) {
      this.ui.radar.hidden = !0, this.ui.radarBtn.classList.toggle("active", this.options.radar);
      return;
    }
    const n = e.getContext("2d");
    if (!n) return;
    this.ui.radar.hidden = !1, this.ui.radarMap.textContent = this.replay.mapName;
    const i = e.width;
    n.clearRect(0, 0, i, i), n.drawImage(t.canvas, 0, 0, i, i);
    for (const a of this.viewer.radarPoints(this.time)) {
      const [o, l] = t.toCanvas(a.x, a.y), c = `#${(Ke[a.team] ?? Ke[0]).toString(16).padStart(6, "0")}`;
      n.beginPath(), n.arc(o, l, a.followed ? 11 : 8.4, 0, Math.PI * 2), n.fillStyle = a.followed ? "#ffffff" : c, n.fill(), n.lineWidth = 2.2, n.strokeStyle = a.followed ? c : "rgba(0, 0, 0, 0.85)", n.stroke();
    }
    const r = this.viewer.radarBomb(this.time);
    if (r) {
      const [a, o] = t.toCanvas(r[0], r[1]), l = this.time * 2 % 2 < 1.25, c = 8;
      n.save(), n.translate(a, o), n.rotate(Math.PI / 4), n.fillStyle = l ? "#ff3b30" : "rgba(255, 59, 48, 0.35)", n.fillRect(-c / 2, -c / 2, c, c), n.restore();
    }
  }
  /** The Tab scoreboard: frags/deaths per player, both teams, current scores. */
  renderTabBoard() {
    const t = this.ui.tabBoard;
    if (!(this.tabHeld || this.tabLatched) || !this.replay) {
      t.hidden = !0;
      return;
    }
    const n = this.replay, i = up(n.hud, this.time), r = {
      [an]: [],
      [_n]: [],
      [ls]: []
    };
    for (const c of n.players) {
      if (this.viewer.isDead(c.slot, this.time)) continue;
      const h = i.get(c.slot), u = h?.team ?? (h === void 0 ? ls : h.team), d = {
        slot: c.slot,
        name: c.name,
        frags: h?.frags ?? 0,
        deaths: h?.deaths ?? 0,
        followed: c.slot === this.viewer.followedSlot(this.time)
      };
      (r[u] ?? r[ls]).push(d);
    }
    for (const c of Object.keys(r)) r[Number(c)].sort((h, u) => u.frags - h.frags || h.deaths - u.deaths);
    const a = this.hudSeries ? ue(this.hudSeries.teamT, this.time)?.score ?? 0 : 0, o = this.hudSeries ? ue(this.hudSeries.teamCT, this.time)?.score ?? 0 : 0, l = (c, h, u) => {
      const f = r[c].map((g) => `<div class="${"tab-row" + (g.followed ? " followed" : "")}" data-slot="${g.slot}"><span class="tab-name">${hr(g.name)}</span><span class="tab-stat">${g.frags}</span><span class="tab-stat">${g.deaths}</span></div>`).join("");
      return `<div class="tab-team ${c === an ? "t" : "ct"}"><div class="tab-team-head"><span>${h}</span><span class="tab-team-score">${u}</span></div><div class="tab-col-head"><span class="tab-name">PLAYER</span><span class="tab-stat">KILLS</span><span class="tab-stat">DEATHS</span></div>${f}</div>`;
    };
    t.innerHTML = `<div class="tab-inner"><div class="tab-title">${hr(n.mapName)} · ${hr(n.hostName)}</div><div class="tab-cols">${l(an, "TERRORISTS", a)}${l(_n, "COUNTER-TERRORISTS", o)}</div></div>`, t.hidden = !1;
  }
  fillFollowSelect() {
    if (!this.replay) return;
    this.ui.follow.replaceChildren();
    for (const e of this.replay.players) {
      const n = document.createElement("option");
      n.value = String(e.slot), n.textContent = e.name, this.ui.follow.append(n);
    }
    const t = this.viewer.followedSlot(this.time);
    t !== null && (this.ui.follow.value = String(t));
  }
  setProgress(t, e) {
    this.ui.loading.hidden = !1, this.ui.loadingBar.style.width = `${Math.round(t * 100)}%`, this.ui.loadingStage.textContent = e;
  }
  showError(t) {
    if (t === null) {
      this.ui.error.hidden = !0;
      return;
    }
    this.ui.loading.hidden = !0, this.ui.errorText.textContent = t === as || t === lo ? t : "تعذّر تشغيل الديمو. تحقق من اتصالك وتوفّر الخريطة ثم أعد المحاولة.", this.ui.error.hidden = !1;
  }
  emit(t, e) {
    for (const n of this.listeners.get(t) ?? []) n(e);
  }
  observeSize() {
    this.resizeObserver = new ResizeObserver(() => this.viewer.resize()), this.resizeObserver.observe(this.element);
  }
  onKeyDown = (t) => {
    if (!this.options.keyboard || !this.replay) return;
    const e = t.composedPath()[0];
    if (!(e instanceof HTMLElement && (e.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName))) && !(!this.element.matches(":hover") && !this.element.matches(":focus-within")))
      switch (this.held.add(t.code), t.code) {
        case "Space":
          t.preventDefault(), this.toggle();
          break;
        case "ArrowLeft":
          this.seek(this.time - 5);
          break;
        case "ArrowRight":
          this.seek(this.time + 5);
          break;
        case "Comma":
        case "BracketLeft":
          this.cyclePlayer(-1);
          break;
        case "Period":
        case "BracketRight":
          this.cyclePlayer(1);
          break;
        case "KeyX":
          this.setEsp(!this.options.esp);
          break;
        case "KeyL":
          this.cycleLight();
          break;
        case "Tab":
          t.preventDefault(), this.tabHeld || (this.tabHeld = !0, this.renderTabBoard());
          break;
      }
  };
  onKeyUp = (t) => {
    this.held.delete(t.code), t.code === "Tab" && (this.tabHeld = !1, this.renderTabBoard());
  };
  cyclePlayer(t) {
    const e = this.viewer.aliveSlots(this.time);
    if (e.length === 0) return;
    const n = this.viewer.followedSlot(this.time), i = n === null ? -1 : e.indexOf(n);
    if (i < 0) {
      this.follow(e[t > 0 ? 0 : e.length - 1]);
      return;
    }
    e.length < 2 || this.follow(e[(i + t + e.length) % e.length]);
  }
  bindInput() {
    const t = this.ui.canvas;
    t.tabIndex = 0, t.setAttribute("aria-label", "Demo viewer");
    let e = !1, n = 0, i = 0, r = 0;
    const a = () => this.viewer.audio.resume();
    this.shadow.addEventListener("pointerdown", a), this.shadow.addEventListener("keydown", a), t.addEventListener("pointerdown", (l) => {
      t.focus({ preventScroll: !0 }), e = !1, n = l.clientX, i = l.clientY, r = l.button, t.setPointerCapture(l.pointerId);
    });
    const o = (l) => {
      t.hasPointerCapture(l.pointerId) && t.releasePointerCapture(l.pointerId);
      const c = l.clientX - n, h = l.clientY - i, u = !e && c * c + h * h < 100;
      if (e = !1, !!u) {
        if (l.pointerType === "touch") {
          const d = t.getBoundingClientRect().left + t.clientWidth / 2;
          this.cyclePlayer(l.clientX >= d ? 1 : -1);
          return;
        }
        r === 2 ? this.cyclePlayer(-1) : r === 0 && this.cyclePlayer(1);
      }
    };
    t.addEventListener("pointerup", o), t.addEventListener("pointercancel", () => {
      e = !1;
    }), t.addEventListener("pointermove", (l) => {
      t.hasPointerCapture(l.pointerId) && (Math.abs(l.clientX - n) > 10 || Math.abs(l.clientY - i) > 10) && (e = !0);
    }), t.addEventListener("contextmenu", (l) => l.preventDefault()), t.addEventListener(
      "wheel",
      (l) => {
        l.preventDefault(), this.viewer.rig.zoom(l.deltaY * 12e-4);
      },
      { passive: !1 }
    ), this.ui.play.addEventListener("click", () => this.toggle()), this.ui.esp.addEventListener("click", () => this.setEsp(!this.options.esp)), this.ui.lightBtn.addEventListener("pointerdown", () => { this._lpT = setTimeout(() => { this._lpT = -1; const p = this.ui.lightPanel; p.hidden = !p.hidden; this.ui.lightBtn.setAttribute("aria-expanded", String(!p.hidden)); if (!p.hidden) this.ui.brightness.focus(); }, 450); }), this.ui.lightBtn.addEventListener("pointerup", () => { if (this._lpT === -1) { this._lpT = null; return; } clearTimeout(this._lpT); this._lpT = null; this.cycleLight(); }), this.ui.lightBtn.addEventListener("pointerleave", () => { clearTimeout(this._lpT); this._lpT = null; }), this.ui.lightBtn.addEventListener("pointercancel", () => { clearTimeout(this._lpT); this._lpT = null; }), this.ui.lightBtn.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this.cycleLight(); } }), this.ui.radarBtn.addEventListener("click", () => {
      this.options.radar = !this.options.radar, this.ui.radarBtn.classList.toggle("active", this.options.radar), this.ui.radarBtn.setAttribute("aria-pressed", String(this.options.radar)), this.renderRadar();
    }), this.ui.tabBtn.addEventListener("click", () => {
      this.tabLatched = !this.tabLatched, this.ui.tabBtn.classList.toggle("active", this.tabLatched), this.ui.tabBtn.setAttribute("aria-pressed", String(this.tabLatched)), this.renderTabBoard();
    }), this.ui.tabBoard.addEventListener("click", (l) => {
      const c = l.target?.closest?.("[data-slot]");
      if (!c) return;
      const h = Number(c.getAttribute("data-slot"));
      Number.isFinite(h) && this.follow(h);
    }), this.ui.specPrev.addEventListener("click", () => this.cyclePlayer(-1)), this.ui.specNext.addEventListener("click", () => this.cyclePlayer(1)), this.ui.scrubber.addEventListener("input", () => {
      this.replay && this.seek(Number(this.ui.scrubber.value) / 1e3 * this.replay.duration);
    }), this.ui.speed.addEventListener("change", () => this.setSpeed(Number(this.ui.speed.value))), this.ui.brightness.addEventListener(
      "input",
      () => this.setBrightness(Number(this.ui.brightness.value))
    ), this.ui.volume.addEventListener("input", () => this.setVolume(Number(this.ui.volume.value))), this.ui.mute.addEventListener("click", () => {
      this.viewer.audio.volume > 0 ? (this.mutedFrom = this.viewer.audio.volume, this.setVolume(0)) : this.setVolume(this.mutedFrom);
    }), this.ui.mode.addEventListener("change", () => this.setMode(this.ui.mode.value)), this.ui.follow.addEventListener("change", () => this.follow(Number(this.ui.follow.value))), window.addEventListener("keydown", this.onKeyDown), window.addEventListener("keyup", this.onKeyUp);
  }
  buildDom() {
    const t = document.createElement("canvas"), e = rt("canvas", "esp"), n = rt("div", "whiteout");
    n.hidden = !1;
    const i = rt("div"), r = rt("div", "progress");
    r.append(i);
    const a = rt("h2");
    a.textContent = "Loading";
    const o = rt("div", "panel");
    o.append(a, r);
    const l = rt("div", "overlay");
    l.hidden = !0, l.append(o);
    const c = rt("p", "error-text"), h = rt("h2");
    h.textContent = "تعذّر تشغيل الديمو";
    const u = rt("div", "panel");
    u.append(h, c);
    const d = rt("div", "overlay");
    d.hidden = !0, d.append(u);
    const f = rt("div", "match-map");
    f.textContent = "—";
    const g = rt("div", "match-server"), _ = rt("div"), m = rt("div", "section-title");
    m.textContent = "Recent kills", m.hidden = !0;
    const p = rt("div"), E = rt("aside", "sidebar");
    E.hidden = !0, E.append(f, g, _, m, p);
    const y = rt("div", "banner"), x = rt("div", "hud");
    x.append(y);
    const w = rt("button", "icon-button");
    w.type = "button", w.textContent = "▶", w.title = "Play / pause", w.setAttribute("aria-label", "Play / pause");
    const T = rt("button", "icon-button esp-toggle");
    T.type = "button", T.textContent = "ESP", T.title = "Toggle ESP overlay (X)", T.setAttribute("aria-label", "Toggle ESP overlay"), T.setAttribute("aria-pressed", "true");
    const R = rt("button", "icon-button tab-toggle");
    R.type = "button", R.textContent = "TAB", R.title = "Scoreboard (hold Tab)", R.setAttribute("aria-label", "Scoreboard"), R.setAttribute("aria-pressed", "false");
    const P = rt("button", "icon-button radar-toggle active");
    P.type = "button", P.textContent = "RADAR", P.title = "Toggle the radar", P.setAttribute("aria-label", "Toggle radar"), P.setAttribute("aria-pressed", "true");
    const b = rt("span", "time");
    b.textContent = "0:00";
    const S = rt("span", "time");
    S.textContent = "0:00";
    const L = rt("input", "scrubber");
    L.type = "range", L.min = "0", L.max = "1000", L.value = "0", L.setAttribute("aria-label", "Seek");
    const O = ho(["0.25", "0.5", "1", "2", "4", "8"], String(this.options.speed), (Et) => `${Et}×`), I = ho(
      ["third-person", "eye", "free"],
      this.options.mode,
      (Et) => Et === "third-person" ? "Third person" : Et === "eye" ? "Player eyes" : "Free camera"
    ), z = document.createElement("select"), W = rt("input", "brightness");
    W.type = "range", W.min = "0.5", W.max = "3", W.step = "0.1", W.value = String(this.options.brightness), W.title = "Brightness", W.setAttribute("aria-label", "Brightness");
    const G = rt("button", "icon-button");
    G.type = "button", G.textContent = this.options.volume > 0 ? "🔊" : "🔇", G.title = "Mute / unmute", G.setAttribute("aria-label", "Mute / unmute");
    const Y = rt("input", "brightness");
    Y.type = "range", Y.min = "0", Y.max = "1", Y.step = "0.05", Y.value = String(this.options.volume), Y.title = "Volume", Y.setAttribute("aria-label", "Volume");
    const lightBtn = rt("button", "icon-button light-toggle");
    lightBtn.type = "button", lightBtn.textContent = "☀", lightBtn.title = "ضبط السطوع", lightBtn.setAttribute("aria-label", "ضبط السطوع"), lightBtn.setAttribute("aria-expanded", "false");
    const lightPanel = rt("div", "light-panel"), lightLabel = document.createElement("label"), lightValue = document.createElement("span");
    lightPanel.hidden = !0; lightPanel.id = "brightness-panel"; lightBtn.setAttribute("aria-controls", lightPanel.id);
    W.id = "brightness-slider"; W.setAttribute("aria-label", "السطوع"); lightLabel.htmlFor = W.id;
    lightLabel.append(document.createTextNode("السطوع"), lightValue); lightPanel.append(lightLabel, W);
    lightPanel.addEventListener("keydown", (event) => { if (event.key === "Escape") { event.stopPropagation(); lightPanel.hidden = !0; lightBtn.setAttribute("aria-expanded", "false"); lightBtn.focus(); } });
    const B = rt("footer", "controls");
    B.hidden = !0, B.append(
      w,
      b,
      L,
      S,
      G,
      lightBtn,
      tg("Speed", O),
      lightPanel
    );
    const et = rt("div", "spec-line ct");
    et.textContent = "Counter-Terrorists : 0";
    const Z = rt("div", "spec-line t");
    Z.textContent = "Terrorists : 0";
    const ft = rt("div", "spec-side timer");
    ft.textContent = "–:––";
    const At = rt("div", "spec-divider"), Ht = rt("div", "spec-scores");
    Ht.append(et, Z);
    const q = rt("div", "spec-right");
    q.append(ft);
    const nt = rt("div", "specbar specbar-top");
    nt.append(Ht, At, q);
    const mt = rt("div", "spec-name");
    mt.textContent = "";
    const it = rt("button", "spec-stance");
    it.type = "button", it.hidden = !0;
    const St = rt("button", "spec-cycle");
    St.type = "button", St.textContent = "‹", St.title = "Previous player", St.setAttribute("aria-label", "Previous player");
    const bt = rt("button", "spec-cycle");
    bt.type = "button", bt.textContent = "›", bt.title = "Next player", bt.setAttribute("aria-label", "Next player");
    const Pt = rt("div", "specbar specbar-bottom");
    Pt.append(St, mt, bt);
    const fhChip = rt("div", "follow-hp");
    fhChip.hidden = !0;
    const fhName = rt("span", "fh-name");
    fhName.textContent = "";
    const fhNum = rt("span", "fh-num");
    fhNum.innerHTML = Km;
    const fhVal = rt("span", "fh-val");
    fhVal.textContent = "\u2014";
    fhNum.append(fhVal);
    fhChip.append(fhName, fhNum);
    const Kt = rt("div", "vital-fill hp"), It = rt("span", "vital-num hp");
    It.textContent = "100";
    const ne = rt("div", "vital-fill armor"), D = rt("span", "vital-num armor");
    D.textContent = "100";
    const be = rt("div", "vital-bar");
    be.append(Kt);
    const zt = rt("div", "vital-bar");
    zt.append(ne);
    const Bt = rt("div", "money");
    Bt.textContent = "$ 800";
    const Mt = rt("div", "vitals");
    Mt.append(
      co(Km, be, It),
      co(Zm, zt, D),
      Bt
    );
    const jt = rt("div", "weapon-name");
    jt.textContent = "";
    const yt = rt("span", "ammo-clip");
    yt.textContent = "0";
    const A = rt("span", "ammo-sep");
    A.textContent = "/";
    const v = rt("span", "ammo-reserve");
    v.textContent = "0";
    const k = rt("div", "ammo-line");
    k.append(yt, A, v);
    const K = rt("div", "weapon-box");
    K.append(jt, k);
    const j = rt("div", "bomb-fill"), $ = rt("div", "bomb-time"), xt = rt("div", "bomb-track");
    xt.append(j);
    const st = rt("div", "bomb-bar");
    st.append(xt, $), st.hidden = !0;
    const ut = rt("div", "tab-board");
    ut.hidden = !0;
    const kt = rt("canvas", "radar-canvas");
    kt.width = 512, kt.height = 512;
    const tt = rt("div", "radar-map");
    tt.textContent = "";
    const dt = rt("div", "radar");
    return dt.append(kt, tt), dt.hidden = !0, this.shadow.append(
      t,
      e,
      n,
      E,
      x,
      nt,
      Pt,
      fhChip,
      Mt,
      K,
      st,
      ut,
      dt,
      B,
      l,
      d
    ), {
      canvas: t,
      espCanvas: e,
      whiteout: n,
      loading: l,
      loadingBar: i,
      loadingStage: a,
      error: d,
      errorText: c,
      sidebar: E,
      matchMap: f,
      matchServer: g,
      roster: _,
      feedTitle: m,
      feed: p,
      banner: y,
      specTop: nt,
      specCT: et,
      specT: Z,
      specStance: it,
      specPrev: St,
      specNext: bt,
      specTimer: ft,
      specBottom: Pt,
      specName: mt,
      followHp: fhChip,
      followHpName: fhName,
      followHpVal: fhVal,
      vitals: Mt,
      hpFill: Kt,
      hpNum: It,
      armorFill: ne,
      armorNum: D,
      money: Bt,
      weaponBox: K,
      weaponName: jt,
      ammoClip: yt,
      ammoSep: A,
      ammoReserve: v,
      bombBar: st,
      bombFill: j,
      bombTime: $,
      tabBoard: ut,
      controls: B,
      play: w,
      esp: T,
      tabBtn: R,
      radarBtn: P,
      radar: dt,
      radarCanvas: kt,
      radarMap: tt,
      time: b,
      duration: S,
      scrubber: L,
      speed: O,
      brightness: W,
      mute: G,
      lightBtn, lightPanel, lightValue,
      volume: Y,
      mode: I,
      follow: z
    };
  }
}
const Km = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#e23b3b" d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" stroke="#ffb3ab" stroke-width="1" stroke-linejoin="round"/></svg>', Zm = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#3f7fd4" d="M12 2l8 3.4v6.2c0 5-3.4 9.4-8 10.4-4.6-1-8-5.4-8-10.4V5.4z" stroke="#a8ccff" stroke-width="1" stroke-linejoin="round"/></svg>', Jm = {
  1: "P228",
  2: "Glock-18",
  3: "Scout",
  4: "HE Grenade",
  5: "XM1014",
  6: "C4",
  7: "Mac-10",
  8: "AUG",
  9: "Smoke",
  10: "Dual Elites",
  11: "Five-SeveN",
  12: "UMP-45",
  13: "SG-550",
  14: "Galil",
  15: "FAMAS",
  16: "USP",
  17: "AWP",
  18: "MP5 Navy",
  19: "M249",
  20: "M3",
  21: "M4A1",
  22: "TMP",
  23: "G3SG1",
  24: "Flashbang",
  25: "Desert Eagle",
  26: "SG-552",
  27: "AK-47",
  28: "Knife",
  29: "P90"
};
function jm(s, t) {
  if (t) {
    const e = t.replace(/^weapon_/, "").replace(/_/g, " ").trim();
    if (e) return e.toUpperCase();
  }
  return Jm[s] ?? `Weapon ${s}`;
}
function co(s, t, e) {
  const n = rt("div", "vital-row"), i = rt("span", "vital-icon");
  return i.innerHTML = s, n.append(i, t, e), n;
}
function Qm(s) {
  return `$ ${s.toLocaleString("en-US")}`;
}
function rt(s, t = "") {
  const e = document.createElement(s);
  return t && (e.className = t), e;
}
function ho(s, t, e) {
  const n = document.createElement("select");
  for (const i of s) {
    const r = document.createElement("option");
    r.value = i, r.textContent = e(i), i === t && (r.selected = !0), n.append(r);
  }
  return n;
}
function tg(s, t, e) {
  const n = rt("label", "control optional");
  return n.append(s, t), n;
}
function eg(s) {
  return s === an ? "t" : s === _n ? "ct" : "u";
}
function cr(s) {
  return Math.max(0, Math.min(255, Math.round(s)));
}
function ng(s) {
  const t = Math.max(0, Math.floor(s));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
function ig(s, t, e) {
  for (let n = s.length - 1; n >= 0; n--) {
    const i = s[n];
    if (!(i.t > t) && i.type === e)
      return i.amount;
  }
  return null;
}
function hr(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function uo(s) {
  const t = Math.max(0, Math.floor(s));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
function sg(s, t = {}) {
  const e = typeof s == "string" ? document.querySelector(s) : s;
  if (!e)
    throw new Error(`createCsViewer: no element matches ${JSON.stringify(s)}`);
  return new Zo(e, t);
}
function rg(s = document) {
  const t = [];
  for (const e of s.querySelectorAll("[data-cs-viewer]")) {
    if (e.shadowRoot) continue;
    const n = e.dataset;
    t.push(
      new Zo(e, {
        demo: n.demo,
        assets: n.assets,
        autoplay: n.autoplay !== "false",
        mode: n.mode,
        follow: n.follow ? Number(n.follow) : void 0,
        startTime: n.startTime ? Number(n.startTime) : void 0,
        speed: n.speed ? Number(n.speed) : void 0,
        brightness: n.brightness ? Number(n.brightness) : void 0,
        controls: n.controls !== "false",
        roster: n.roster !== "false",
        nameTags: n.nameTags !== "false",
        keyboard: n.keyboard !== "false"
      })
    );
  }
  return t;
}
export {
  Zo as CsViewer,
  rg as autoMount,
  sg as createCsViewer
};
