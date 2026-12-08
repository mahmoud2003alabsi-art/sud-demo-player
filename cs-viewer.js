/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Cr = "attached", $o = "detached";
const oe = "srgb", ti = "srgb-linear", is = "linear", te = "srgb";
const Pr = "300 es";
class ni {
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
let Lr = 1234567;
const gi = Math.PI / 180, Si = 180 / Math.PI;
function Ze() {
  const s = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Se[s & 255] + Se[s >> 8 & 255] + Se[s >> 16 & 255] + Se[s >> 24 & 255] + "-" + Se[t & 255] + Se[t >> 8 & 255] + "-" + Se[t >> 16 & 15 | 64] + Se[t >> 24 & 255] + "-" + Se[e & 63 | 128] + Se[e >> 8 & 255] + "-" + Se[e >> 16 & 255] + Se[e >> 24 & 255] + Se[n & 255] + Se[n >> 8 & 255] + Se[n >> 16 & 255] + Se[n >> 24 & 255]).toLowerCase();
}
function Ft(s, t, e) {
  return Math.max(t, Math.min(e, s));
}
function lr(s, t) {
  return (s % t + t) % t;
}
function Ko(s, t, e, n, i) {
  return n + (s - t) * (i - n) / (e - t);
}
function Zo(s, t, e) {
  return s !== t ? (e - s) / (t - s) : 0;
}
function _i(s, t, e) {
  return (1 - e) * s + e * t;
}
function Jo(s, t, e, n) {
  return _i(s, t, 1 - Math.exp(-e * n));
}
function jo(s, t = 1) {
  return t - Math.abs(lr(s, t * 2) - t);
}
function Qo(s, t, e) {
  return s <= t ? 0 : s >= e ? 1 : (s = (s - t) / (e - t), s * s * (3 - 2 * s));
}
function tl(s, t, e) {
  return s <= t ? 0 : s >= e ? 1 : (s = (s - t) / (e - t), s * s * s * (s * (s * 6 - 15) + 10));
}
function el(s, t) {
  return s + Math.floor(Math.random() * (t - s + 1));
}
function nl(s, t) {
  return s + Math.random() * (t - s);
}
function il(s) {
  return s * (0.5 - Math.random());
}
function sl(s) {
  s !== void 0 && (Lr = s);
  let t = Lr += 1831565813;
  return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function rl(s) {
  return s * gi;
}
function al(s) {
  return s * Si;
}
function ol(s) {
  return (s & s - 1) === 0 && s !== 0;
}
function ll(s) {
  return Math.pow(2, Math.ceil(Math.log(s) / Math.LN2));
}
function cl(s) {
  return Math.pow(2, Math.floor(Math.log(s) / Math.LN2));
}
function hl(s, t, e, n, i) {
  const r = Math.cos, a = Math.sin, o = r(e / 2), l = a(e / 2), c = r((t + n) / 2), h = a((t + n) / 2), u = r((t - n) / 2), d = a((t - n) / 2), p = r((n - t) / 2), g = a((n - t) / 2);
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
      s.set(o * h, l * g, l * p, o * c);
      break;
    case "YXY":
      s.set(l * p, o * h, l * g, o * c);
      break;
    case "ZYZ":
      s.set(l * g, l * p, o * h, o * c);
      break;
    default:
      console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + i);
  }
}
function He(s, t) {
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
function Qt(s, t) {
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
const pe = {
  DEG2RAD: gi,
  RAD2DEG: Si,
  generateUUID: Ze,
  clamp: Ft,
  euclideanModulo: lr,
  mapLinear: Ko,
  inverseLerp: Zo,
  lerp: _i,
  damp: Jo,
  pingpong: jo,
  smoothstep: Qo,
  smootherstep: tl,
  randInt: el,
  randFloat: nl,
  randFloatSpread: il,
  seededRandom: sl,
  degToRad: rl,
  radToDeg: al,
  isPowerOfTwo: ol,
  ceilPowerOfTwo: ll,
  floorPowerOfTwo: cl,
  setQuaternionFromProperEuler: hl,
  normalize: Qt,
  denormalize: He
};
class ft {
  constructor(t = 0, e = 0) {
    ft.prototype.isVector2 = !0, this.x = t, this.y = e;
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
    return this.x = Ft(this.x, t.x, e.x), this.y = Ft(this.y, t.y, e.y), this;
  }
  clampScalar(t, e) {
    return this.x = Ft(this.x, t, e), this.y = Ft(this.y, t, e), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Ft(n, t, e));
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
    return Math.acos(Ft(n, -1, 1));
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
class Dt {
  constructor(t, e, n, i, r, a, o, l, c) {
    Dt.prototype.isMatrix3 = !0, this.elements = [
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
    const n = t.elements, i = e.elements, r = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], h = n[4], u = n[7], d = n[2], p = n[5], g = n[8], _ = i[0], m = i[3], f = i[6], b = i[1], M = i[4], y = i[7], A = i[2], w = i[5], R = i[8];
    return r[0] = a * _ + o * b + l * A, r[3] = a * m + o * M + l * w, r[6] = a * f + o * y + l * R, r[1] = c * _ + h * b + u * A, r[4] = c * m + h * M + u * w, r[7] = c * f + h * y + u * R, r[2] = d * _ + p * b + g * A, r[5] = d * m + p * M + g * w, r[8] = d * f + p * y + g * R, this;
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
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = h * a - o * c, d = o * l - h * r, p = c * r - a * l, g = e * u + n * d + i * p;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const _ = 1 / g;
    return t[0] = u * _, t[1] = (i * c - h * n) * _, t[2] = (o * n - i * a) * _, t[3] = d * _, t[4] = (h * e - i * l) * _, t[5] = (i * r - o * e) * _, t[6] = p * _, t[7] = (n * l - c * e) * _, t[8] = (a * e - n * r) * _, this;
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
    return this.premultiply(ds.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(ds.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(ds.makeTranslation(t, e)), this;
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
const ds = /* @__PURE__ */ new Dt();
function ro(s) {
  for (let t = s.length - 1; t >= 0; --t)
    if (s[t] >= 65535) return !0;
  return !1;
}
function ss(s) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", s);
}
function ul() {
  const s = ss("canvas");
  return s.style.display = "block", s;
}
const Ir = {};
function Jn(s) {
  s in Ir || (Ir[s] = !0, console.warn(s));
}
function dl(s, t, e) {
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
function fl(s) {
  const t = s.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function pl(s) {
  const t = s.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const Dr = /* @__PURE__ */ new Dt().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), Ur = /* @__PURE__ */ new Dt().set(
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
function ml() {
  const s = {
    enabled: !0,
    workingColorSpace: ti,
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
      return this.enabled === !1 || r === a || !r || !a || (this.spaces[r].transfer === te && (i.r = an(i.r), i.g = an(i.g), i.b = an(i.b)), this.spaces[r].primaries !== this.spaces[a].primaries && (i.applyMatrix3(this.spaces[r].toXYZ), i.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === te && (i.r = Qn(i.r), i.g = Qn(i.g), i.b = Qn(i.b))), i;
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
      return i === "" ? is : this.spaces[i].transfer;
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
    [ti]: {
      primaries: t,
      whitePoint: n,
      transfer: is,
      toXYZ: Dr,
      fromXYZ: Ur,
      luminanceCoefficients: e,
      workingColorSpaceConfig: { unpackColorSpace: oe },
      outputColorSpaceConfig: { drawingBufferColorSpace: oe }
    },
    [oe]: {
      primaries: t,
      whitePoint: n,
      transfer: te,
      toXYZ: Dr,
      fromXYZ: Ur,
      luminanceCoefficients: e,
      outputColorSpaceConfig: { drawingBufferColorSpace: oe }
    }
  }), s;
}
const Yt = /* @__PURE__ */ ml();
function an(s) {
  return s < 0.04045 ? s * 0.0773993808 : Math.pow(s * 0.9478672986 + 0.0521327014, 2.4);
}
function Qn(s) {
  return s < 31308e-7 ? s * 12.92 : 1.055 * Math.pow(s, 0.41666) - 0.055;
}
let Ln;
class gl {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      Ln === void 0 && (Ln = ss("canvas")), Ln.width = t.width, Ln.height = t.height;
      const n = Ln.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = Ln;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = ss("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const i = n.getImageData(0, 0, t.width, t.height), r = i.data;
      for (let a = 0; a < r.length; a++)
        r[a] = an(r[a] / 255) * 255;
      return n.putImageData(i, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(an(e[n] / 255) * 255) : e[n] = an(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let _l = 0;
class ao {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: _l++ }), this.uuid = Ze(), this.data = t, this.dataReady = !0, this.version = 0;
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
          i[a].isDataTexture ? r.push(fs(i[a].image)) : r.push(fs(i[a]));
      } else
        r = fs(i);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function fs(s) {
  return typeof HTMLImageElement < "u" && s instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && s instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && s instanceof ImageBitmap ? gl.getDataURL(s) : s.data ? {
    data: Array.from(s.data),
    width: s.width,
    height: s.height,
    type: s.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let vl = 0;
class Ee extends ni {
  constructor(t = Ee.DEFAULT_IMAGE, e = Ee.DEFAULT_MAPPING, n = 1001, i = 1001, r = 1006, a = 1008, o = 1023, l = 1009, c = Ee.DEFAULT_ANISOTROPY, h = "") {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: vl++ }), this.uuid = Ze(), this.name = "", this.source = new ao(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = i, this.magFilter = r, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new ft(0, 0), this.repeat = new ft(1, 1), this.center = new ft(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Dt(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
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
    const l = t.elements, c = l[0], h = l[4], u = l[8], d = l[1], p = l[5], g = l[9], _ = l[2], m = l[6], f = l[10];
    if (Math.abs(h - d) < 0.01 && Math.abs(u - _) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(h + d) < 0.1 && Math.abs(u + _) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(c + p + f - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const M = (c + 1) / 2, y = (p + 1) / 2, A = (f + 1) / 2, w = (h + d) / 4, R = (u + _) / 4, P = (g + m) / 4;
      return M > y && M > A ? M < 0.01 ? (n = 0, i = 0.707106781, r = 0.707106781) : (n = Math.sqrt(M), i = w / n, r = R / n) : y > A ? y < 0.01 ? (n = 0.707106781, i = 0, r = 0.707106781) : (i = Math.sqrt(y), n = w / i, r = P / i) : A < 0.01 ? (n = 0.707106781, i = 0.707106781, r = 0) : (r = Math.sqrt(A), n = R / r, i = P / r), this.set(n, i, r, e), this;
    }
    let b = Math.sqrt((m - g) * (m - g) + (u - _) * (u - _) + (d - h) * (d - h));
    return Math.abs(b) < 1e-3 && (b = 1), this.x = (m - g) / b, this.y = (u - _) / b, this.z = (d - h) / b, this.w = Math.acos((c + p + f - 1) / 2), this;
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
    return this.x = Ft(this.x, t.x, e.x), this.y = Ft(this.y, t.y, e.y), this.z = Ft(this.z, t.z, e.z), this.w = Ft(this.w, t.w, e.w), this;
  }
  clampScalar(t, e) {
    return this.x = Ft(this.x, t, e), this.y = Ft(this.y, t, e), this.z = Ft(this.z, t, e), this.w = Ft(this.w, t, e), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Ft(n, t, e));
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
class xl extends ni {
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
    return this.texture.source = new ao(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Rn extends xl {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class oo extends Ee {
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
class Sl extends Ee {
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
    const d = r[a + 0], p = r[a + 1], g = r[a + 2], _ = r[a + 3];
    if (o === 0) {
      t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (o === 1) {
      t[e + 0] = d, t[e + 1] = p, t[e + 2] = g, t[e + 3] = _;
      return;
    }
    if (u !== _ || l !== d || c !== p || h !== g) {
      let m = 1 - o;
      const f = l * d + c * p + h * g + u * _, b = f >= 0 ? 1 : -1, M = 1 - f * f;
      if (M > Number.EPSILON) {
        const A = Math.sqrt(M), w = Math.atan2(A, f * b);
        m = Math.sin(m * w) / A, o = Math.sin(o * w) / A;
      }
      const y = o * b;
      if (l = l * m + d * y, c = c * m + p * y, h = h * m + g * y, u = u * m + _ * y, m === 1 - o) {
        const A = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        l *= A, c *= A, h *= A, u *= A;
      }
    }
    t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, i, r, a) {
    const o = n[i], l = n[i + 1], c = n[i + 2], h = n[i + 3], u = r[a], d = r[a + 1], p = r[a + 2], g = r[a + 3];
    return t[e] = o * g + h * u + l * p - c * d, t[e + 1] = l * g + h * d + c * u - o * p, t[e + 2] = c * g + h * p + o * d - l * u, t[e + 3] = h * g - o * u - l * d - c * p, t;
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
    const n = t._x, i = t._y, r = t._z, a = t._order, o = Math.cos, l = Math.sin, c = o(n / 2), h = o(i / 2), u = o(r / 2), d = l(n / 2), p = l(i / 2), g = l(r / 2);
    switch (a) {
      case "XYZ":
        this._x = d * h * u + c * p * g, this._y = c * p * u - d * h * g, this._z = c * h * g + d * p * u, this._w = c * h * u - d * p * g;
        break;
      case "YXZ":
        this._x = d * h * u + c * p * g, this._y = c * p * u - d * h * g, this._z = c * h * g - d * p * u, this._w = c * h * u + d * p * g;
        break;
      case "ZXY":
        this._x = d * h * u - c * p * g, this._y = c * p * u + d * h * g, this._z = c * h * g + d * p * u, this._w = c * h * u - d * p * g;
        break;
      case "ZYX":
        this._x = d * h * u - c * p * g, this._y = c * p * u + d * h * g, this._z = c * h * g - d * p * u, this._w = c * h * u + d * p * g;
        break;
      case "YZX":
        this._x = d * h * u + c * p * g, this._y = c * p * u + d * h * g, this._z = c * h * g - d * p * u, this._w = c * h * u - d * p * g;
        break;
      case "XZY":
        this._x = d * h * u - c * p * g, this._y = c * p * u - d * h * g, this._z = c * h * g + d * p * u, this._w = c * h * u + d * p * g;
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
      const p = 0.5 / Math.sqrt(d + 1);
      this._w = 0.25 / p, this._x = (h - l) * p, this._y = (r - c) * p, this._z = (a - i) * p;
    } else if (n > o && n > u) {
      const p = 2 * Math.sqrt(1 + n - o - u);
      this._w = (h - l) / p, this._x = 0.25 * p, this._y = (i + a) / p, this._z = (r + c) / p;
    } else if (o > u) {
      const p = 2 * Math.sqrt(1 + o - n - u);
      this._w = (r - c) / p, this._x = (i + a) / p, this._y = 0.25 * p, this._z = (l + h) / p;
    } else {
      const p = 2 * Math.sqrt(1 + u - n - o);
      this._w = (a - i) / p, this._x = (r + c) / p, this._y = (l + h) / p, this._z = 0.25 * p;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(Ft(this.dot(t), -1, 1)));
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
      const p = 1 - e;
      return this._w = p * a + e * this._w, this._x = p * n + e * this._x, this._y = p * i + e * this._y, this._z = p * r + e * this._z, this.normalize(), this;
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
    return this.applyQuaternion(Nr.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(Nr.setFromAxisAngle(t, e));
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
    return this.x = Ft(this.x, t.x, e.x), this.y = Ft(this.y, t.y, e.y), this.z = Ft(this.z, t.z, e.z), this;
  }
  clampScalar(t, e) {
    return this.x = Ft(this.x, t, e), this.y = Ft(this.y, t, e), this.z = Ft(this.z, t, e), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Ft(n, t, e));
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
    return ps.copy(this).projectOnVector(t), this.sub(ps);
  }
  reflect(t) {
    return this.sub(ps.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(Ft(n, -1, 1));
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
const ps = /* @__PURE__ */ new C(), Nr = /* @__PURE__ */ new Re();
class Cn {
  constructor(t = new C(1 / 0, 1 / 0, 1 / 0), e = new C(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(ze.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(ze.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = ze.copy(e).multiplyScalar(0.5);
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
          t.isMesh === !0 ? t.getVertexPosition(a, ze) : ze.fromBufferAttribute(r, a), ze.applyMatrix4(t.matrixWorld), this.expandByPoint(ze);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), Ri.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), Ri.copy(n.boundingBox)), Ri.applyMatrix4(t.matrixWorld), this.union(Ri);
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
    return this.clampPoint(t.center, ze), ze.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(oi), Ci.subVectors(this.max, oi), In.subVectors(t.a, oi), Dn.subVectors(t.b, oi), Un.subVectors(t.c, oi), ln.subVectors(Dn, In), cn.subVectors(Un, Dn), vn.subVectors(In, Un);
    let e = [
      0,
      -ln.z,
      ln.y,
      0,
      -cn.z,
      cn.y,
      0,
      -vn.z,
      vn.y,
      ln.z,
      0,
      -ln.x,
      cn.z,
      0,
      -cn.x,
      vn.z,
      0,
      -vn.x,
      -ln.y,
      ln.x,
      0,
      -cn.y,
      cn.x,
      0,
      -vn.y,
      vn.x,
      0
    ];
    return !ms(e, In, Dn, Un, Ci) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !ms(e, In, Dn, Un, Ci)) ? !1 : (Pi.crossVectors(ln, cn), e = [Pi.x, Pi.y, Pi.z], ms(e, In, Dn, Un, Ci));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, ze).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(ze).length() * 0.5), t;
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
], ze = /* @__PURE__ */ new C(), Ri = /* @__PURE__ */ new Cn(), In = /* @__PURE__ */ new C(), Dn = /* @__PURE__ */ new C(), Un = /* @__PURE__ */ new C(), ln = /* @__PURE__ */ new C(), cn = /* @__PURE__ */ new C(), vn = /* @__PURE__ */ new C(), oi = /* @__PURE__ */ new C(), Ci = /* @__PURE__ */ new C(), Pi = /* @__PURE__ */ new C(), xn = /* @__PURE__ */ new C();
function ms(s, t, e, n, i) {
  for (let r = 0, a = s.length - 3; r <= a; r += 3) {
    xn.fromArray(s, r);
    const o = i.x * Math.abs(xn.x) + i.y * Math.abs(xn.y) + i.z * Math.abs(xn.z), l = t.dot(xn), c = e.dot(xn), h = n.dot(xn);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o)
      return !1;
  }
  return !0;
}
const yl = /* @__PURE__ */ new Cn(), li = /* @__PURE__ */ new C(), gs = /* @__PURE__ */ new C();
class Mi {
  constructor(t = new C(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : yl.setFromPoints(t).getCenter(n);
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
    li.subVectors(t, this.center);
    const e = li.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), i = (n - this.radius) * 0.5;
      this.center.addScaledVector(li, i / n), this.radius += i;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (gs.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(li.copy(t.center).add(gs)), this.expandByPoint(li.copy(t.center).sub(gs))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const tn = /* @__PURE__ */ new C(), _s = /* @__PURE__ */ new C(), Li = /* @__PURE__ */ new C(), hn = /* @__PURE__ */ new C(), vs = /* @__PURE__ */ new C(), Ii = /* @__PURE__ */ new C(), xs = /* @__PURE__ */ new C();
class cr {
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
    _s.copy(t).add(e).multiplyScalar(0.5), Li.copy(e).sub(t).normalize(), hn.copy(this.origin).sub(_s);
    const r = t.distanceTo(e) * 0.5, a = -this.direction.dot(Li), o = hn.dot(this.direction), l = -hn.dot(Li), c = hn.lengthSq(), h = Math.abs(1 - a * a);
    let u, d, p, g;
    if (h > 0)
      if (u = a * l - o, d = a * o - l, g = r * h, u >= 0)
        if (d >= -g)
          if (d <= g) {
            const _ = 1 / h;
            u *= _, d *= _, p = u * (u + a * d + 2 * o) + d * (a * u + d + 2 * l) + c;
          } else
            d = r, u = Math.max(0, -(a * d + o)), p = -u * u + d * (d + 2 * l) + c;
        else
          d = -r, u = Math.max(0, -(a * d + o)), p = -u * u + d * (d + 2 * l) + c;
      else
        d <= -g ? (u = Math.max(0, -(-a * r + o)), d = u > 0 ? -r : Math.min(Math.max(-r, -l), r), p = -u * u + d * (d + 2 * l) + c) : d <= g ? (u = 0, d = Math.min(Math.max(-r, -l), r), p = d * (d + 2 * l) + c) : (u = Math.max(0, -(a * r + o)), d = u > 0 ? r : Math.min(Math.max(-r, -l), r), p = -u * u + d * (d + 2 * l) + c);
    else
      d = a > 0 ? -r : r, u = Math.max(0, -(a * d + o)), p = -u * u + d * (d + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), i && i.copy(_s).addScaledVector(Li, d), p;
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
    vs.subVectors(e, t), Ii.subVectors(n, t), xs.crossVectors(vs, Ii);
    let a = this.direction.dot(xs), o;
    if (a > 0) {
      if (i) return null;
      o = 1;
    } else if (a < 0)
      o = -1, a = -a;
    else
      return null;
    hn.subVectors(this.origin, t);
    const l = o * this.direction.dot(Ii.crossVectors(hn, Ii));
    if (l < 0)
      return null;
    const c = o * this.direction.dot(vs.cross(hn));
    if (c < 0 || l + c > a)
      return null;
    const h = -o * hn.dot(xs);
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
  constructor(t, e, n, i, r, a, o, l, c, h, u, d, p, g, _, m) {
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
    ], t !== void 0 && this.set(t, e, n, i, r, a, o, l, c, h, u, d, p, g, _, m);
  }
  set(t, e, n, i, r, a, o, l, c, h, u, d, p, g, _, m) {
    const f = this.elements;
    return f[0] = t, f[4] = e, f[8] = n, f[12] = i, f[1] = r, f[5] = a, f[9] = o, f[13] = l, f[2] = c, f[6] = h, f[10] = u, f[14] = d, f[3] = p, f[7] = g, f[11] = _, f[15] = m, this;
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
    const e = this.elements, n = t.elements, i = 1 / Nn.setFromMatrixColumn(t, 0).length(), r = 1 / Nn.setFromMatrixColumn(t, 1).length(), a = 1 / Nn.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * i, e[1] = n[1] * i, e[2] = n[2] * i, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * a, e[9] = n[9] * a, e[10] = n[10] * a, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, i = t.y, r = t.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(i), c = Math.sin(i), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      const d = a * h, p = a * u, g = o * h, _ = o * u;
      e[0] = l * h, e[4] = -l * u, e[8] = c, e[1] = p + g * c, e[5] = d - _ * c, e[9] = -o * l, e[2] = _ - d * c, e[6] = g + p * c, e[10] = a * l;
    } else if (t.order === "YXZ") {
      const d = l * h, p = l * u, g = c * h, _ = c * u;
      e[0] = d + _ * o, e[4] = g * o - p, e[8] = a * c, e[1] = a * u, e[5] = a * h, e[9] = -o, e[2] = p * o - g, e[6] = _ + d * o, e[10] = a * l;
    } else if (t.order === "ZXY") {
      const d = l * h, p = l * u, g = c * h, _ = c * u;
      e[0] = d - _ * o, e[4] = -a * u, e[8] = g + p * o, e[1] = p + g * o, e[5] = a * h, e[9] = _ - d * o, e[2] = -a * c, e[6] = o, e[10] = a * l;
    } else if (t.order === "ZYX") {
      const d = a * h, p = a * u, g = o * h, _ = o * u;
      e[0] = l * h, e[4] = g * c - p, e[8] = d * c + _, e[1] = l * u, e[5] = _ * c + d, e[9] = p * c - g, e[2] = -c, e[6] = o * l, e[10] = a * l;
    } else if (t.order === "YZX") {
      const d = a * l, p = a * c, g = o * l, _ = o * c;
      e[0] = l * h, e[4] = _ - d * u, e[8] = g * u + p, e[1] = u, e[5] = a * h, e[9] = -o * h, e[2] = -c * h, e[6] = p * u + g, e[10] = d - _ * u;
    } else if (t.order === "XZY") {
      const d = a * l, p = a * c, g = o * l, _ = o * c;
      e[0] = l * h, e[4] = -u, e[8] = c * h, e[1] = d * u + _, e[5] = a * h, e[9] = p * u - g, e[2] = g * u - p, e[6] = o * h, e[10] = _ * u + d;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(Ml, t, El);
  }
  lookAt(t, e, n) {
    const i = this.elements;
    return Ie.subVectors(t, e), Ie.lengthSq() === 0 && (Ie.z = 1), Ie.normalize(), un.crossVectors(n, Ie), un.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Ie.x += 1e-4 : Ie.z += 1e-4, Ie.normalize(), un.crossVectors(n, Ie)), un.normalize(), Di.crossVectors(Ie, un), i[0] = un.x, i[4] = Di.x, i[8] = Ie.x, i[1] = un.y, i[5] = Di.y, i[9] = Ie.y, i[2] = un.z, i[6] = Di.z, i[10] = Ie.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, i = e.elements, r = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], h = n[1], u = n[5], d = n[9], p = n[13], g = n[2], _ = n[6], m = n[10], f = n[14], b = n[3], M = n[7], y = n[11], A = n[15], w = i[0], R = i[4], P = i[8], v = i[12], S = i[1], L = i[5], B = i[9], F = i[13], H = i[2], q = i[6], k = i[10], $ = i[14], z = i[3], nt = i[7], j = i[11], mt = i[15];
    return r[0] = a * w + o * S + l * H + c * z, r[4] = a * R + o * L + l * q + c * nt, r[8] = a * P + o * B + l * k + c * j, r[12] = a * v + o * F + l * $ + c * mt, r[1] = h * w + u * S + d * H + p * z, r[5] = h * R + u * L + d * q + p * nt, r[9] = h * P + u * B + d * k + p * j, r[13] = h * v + u * F + d * $ + p * mt, r[2] = g * w + _ * S + m * H + f * z, r[6] = g * R + _ * L + m * q + f * nt, r[10] = g * P + _ * B + m * k + f * j, r[14] = g * v + _ * F + m * $ + f * mt, r[3] = b * w + M * S + y * H + A * z, r[7] = b * R + M * L + y * q + A * nt, r[11] = b * P + M * B + y * k + A * j, r[15] = b * v + M * F + y * $ + A * mt, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], i = t[8], r = t[12], a = t[1], o = t[5], l = t[9], c = t[13], h = t[2], u = t[6], d = t[10], p = t[14], g = t[3], _ = t[7], m = t[11], f = t[15];
    return g * (+r * l * u - i * c * u - r * o * d + n * c * d + i * o * p - n * l * p) + _ * (+e * l * p - e * c * d + r * a * d - i * a * p + i * c * h - r * l * h) + m * (+e * c * u - e * o * p - r * a * u + n * a * p + r * o * h - n * c * h) + f * (-i * o * h - e * l * u + e * o * d + i * a * u - n * a * d + n * l * h);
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
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = t[9], d = t[10], p = t[11], g = t[12], _ = t[13], m = t[14], f = t[15], b = u * m * c - _ * d * c + _ * l * p - o * m * p - u * l * f + o * d * f, M = g * d * c - h * m * c - g * l * p + a * m * p + h * l * f - a * d * f, y = h * _ * c - g * u * c + g * o * p - a * _ * p - h * o * f + a * u * f, A = g * u * l - h * _ * l - g * o * d + a * _ * d + h * o * m - a * u * m, w = e * b + n * M + i * y + r * A;
    if (w === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const R = 1 / w;
    return t[0] = b * R, t[1] = (_ * d * r - u * m * r - _ * i * p + n * m * p + u * i * f - n * d * f) * R, t[2] = (o * m * r - _ * l * r + _ * i * c - n * m * c - o * i * f + n * l * f) * R, t[3] = (u * l * r - o * d * r - u * i * c + n * d * c + o * i * p - n * l * p) * R, t[4] = M * R, t[5] = (h * m * r - g * d * r + g * i * p - e * m * p - h * i * f + e * d * f) * R, t[6] = (g * l * r - a * m * r - g * i * c + e * m * c + a * i * f - e * l * f) * R, t[7] = (a * d * r - h * l * r + h * i * c - e * d * c - a * i * p + e * l * p) * R, t[8] = y * R, t[9] = (g * u * r - h * _ * r - g * n * p + e * _ * p + h * n * f - e * u * f) * R, t[10] = (a * _ * r - g * o * r + g * n * c - e * _ * c - a * n * f + e * o * f) * R, t[11] = (h * o * r - a * u * r - h * n * c + e * u * c + a * n * p - e * o * p) * R, t[12] = A * R, t[13] = (h * _ * i - g * u * i + g * n * d - e * _ * d - h * n * m + e * u * m) * R, t[14] = (g * o * i - a * _ * i - g * n * l + e * _ * l + a * n * m - e * o * m) * R, t[15] = (a * u * i - h * o * i + h * n * l - e * u * l - a * n * d + e * o * d) * R, this;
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
    const i = this.elements, r = e._x, a = e._y, o = e._z, l = e._w, c = r + r, h = a + a, u = o + o, d = r * c, p = r * h, g = r * u, _ = a * h, m = a * u, f = o * u, b = l * c, M = l * h, y = l * u, A = n.x, w = n.y, R = n.z;
    return i[0] = (1 - (_ + f)) * A, i[1] = (p + y) * A, i[2] = (g - M) * A, i[3] = 0, i[4] = (p - y) * w, i[5] = (1 - (d + f)) * w, i[6] = (m + b) * w, i[7] = 0, i[8] = (g + M) * R, i[9] = (m - b) * R, i[10] = (1 - (d + _)) * R, i[11] = 0, i[12] = t.x, i[13] = t.y, i[14] = t.z, i[15] = 1, this;
  }
  decompose(t, e, n) {
    const i = this.elements;
    let r = Nn.set(i[0], i[1], i[2]).length();
    const a = Nn.set(i[4], i[5], i[6]).length(), o = Nn.set(i[8], i[9], i[10]).length();
    this.determinant() < 0 && (r = -r), t.x = i[12], t.y = i[13], t.z = i[14], Ge.copy(this);
    const c = 1 / r, h = 1 / a, u = 1 / o;
    return Ge.elements[0] *= c, Ge.elements[1] *= c, Ge.elements[2] *= c, Ge.elements[4] *= h, Ge.elements[5] *= h, Ge.elements[6] *= h, Ge.elements[8] *= u, Ge.elements[9] *= u, Ge.elements[10] *= u, e.setFromRotationMatrix(Ge), n.x = r, n.y = a, n.z = o, this;
  }
  makePerspective(t, e, n, i, r, a, o = 2e3) {
    const l = this.elements, c = 2 * r / (e - t), h = 2 * r / (n - i), u = (e + t) / (e - t), d = (n + i) / (n - i);
    let p, g;
    if (o === 2e3)
      p = -(a + r) / (a - r), g = -2 * a * r / (a - r);
    else if (o === 2001)
      p = -a / (a - r), g = -a * r / (a - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return l[0] = c, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = h, l[9] = d, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = p, l[14] = g, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, n, i, r, a, o = 2e3) {
    const l = this.elements, c = 1 / (e - t), h = 1 / (n - i), u = 1 / (a - r), d = (e + t) * c, p = (n + i) * h;
    let g, _;
    if (o === 2e3)
      g = (a + r) * u, _ = -2 * u;
    else if (o === 2001)
      g = r * u, _ = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -d, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -p, l[2] = 0, l[6] = 0, l[10] = _, l[14] = -g, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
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
const Nn = /* @__PURE__ */ new C(), Ge = /* @__PURE__ */ new Gt(), Ml = /* @__PURE__ */ new C(0, 0, 0), El = /* @__PURE__ */ new C(1, 1, 1), un = /* @__PURE__ */ new C(), Di = /* @__PURE__ */ new C(), Ie = /* @__PURE__ */ new C(), Fr = /* @__PURE__ */ new Gt(), Or = /* @__PURE__ */ new Re();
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
    const i = t.elements, r = i[0], a = i[4], o = i[8], l = i[1], c = i[5], h = i[9], u = i[2], d = i[6], p = i[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(Ft(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, p), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(d, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Ft(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, p), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Ft(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-u, p), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Ft(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(d, p), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-a, c));
        break;
      case "YZX":
        this._z = Math.asin(Ft(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(o, p));
        break;
      case "XZY":
        this._z = Math.asin(-Ft(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h, p), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return Fr.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Fr, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return Or.setFromEuler(this), this.setFromQuaternion(Or, t);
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
class hr {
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
let bl = 0;
const Br = /* @__PURE__ */ new C(), Fn = /* @__PURE__ */ new Re(), en = /* @__PURE__ */ new Gt(), Ui = /* @__PURE__ */ new C(), ci = /* @__PURE__ */ new C(), Tl = /* @__PURE__ */ new C(), wl = /* @__PURE__ */ new Re(), kr = /* @__PURE__ */ new C(1, 0, 0), zr = /* @__PURE__ */ new C(0, 1, 0), Gr = /* @__PURE__ */ new C(0, 0, 1), Vr = { type: "added" }, Al = { type: "removed" }, On = { type: "childadded", child: null }, Ss = { type: "childremoved", child: null };
class me extends ni {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: bl++ }), this.uuid = Ze(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = me.DEFAULT_UP.clone();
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
        value: new Dt()
      }
    }), this.matrix = new Gt(), this.matrixWorld = new Gt(), this.matrixAutoUpdate = me.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new hr(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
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
    return Fn.setFromAxisAngle(t, e), this.quaternion.multiply(Fn), this;
  }
  rotateOnWorldAxis(t, e) {
    return Fn.setFromAxisAngle(t, e), this.quaternion.premultiply(Fn), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(kr, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(zr, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(Gr, t);
  }
  translateOnAxis(t, e) {
    return Br.copy(t).applyQuaternion(this.quaternion), this.position.add(Br.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(kr, t);
  }
  translateY(t) {
    return this.translateOnAxis(zr, t);
  }
  translateZ(t) {
    return this.translateOnAxis(Gr, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(en.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? Ui.copy(t) : Ui.set(t, e, n);
    const i = this.parent;
    this.updateWorldMatrix(!0, !1), ci.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? en.lookAt(ci, Ui, this.up) : en.lookAt(Ui, ci, this.up), this.quaternion.setFromRotationMatrix(en), i && (en.extractRotation(i.matrixWorld), Fn.setFromRotationMatrix(en), this.quaternion.premultiply(Fn.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(Vr), On.child = t, this.dispatchEvent(On), On.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(Al), Ss.child = t, this.dispatchEvent(Ss), Ss.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), en.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), en.multiply(t.parent.matrixWorld)), t.applyMatrix4(en), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(Vr), On.child = t, this.dispatchEvent(On), On.child = null, this;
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
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ci, t, Tl), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ci, wl, t), t;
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
      const o = a(t.geometries), l = a(t.materials), c = a(t.textures), h = a(t.images), u = a(t.shapes), d = a(t.skeletons), p = a(t.animations), g = a(t.nodes);
      o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), d.length > 0 && (n.skeletons = d), p.length > 0 && (n.animations = p), g.length > 0 && (n.nodes = g);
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
me.DEFAULT_UP = /* @__PURE__ */ new C(0, 1, 0);
me.DEFAULT_MATRIX_AUTO_UPDATE = !0;
me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const Ve = /* @__PURE__ */ new C(), nn = /* @__PURE__ */ new C(), ys = /* @__PURE__ */ new C(), sn = /* @__PURE__ */ new C(), Bn = /* @__PURE__ */ new C(), kn = /* @__PURE__ */ new C(), Hr = /* @__PURE__ */ new C(), Ms = /* @__PURE__ */ new C(), Es = /* @__PURE__ */ new C(), bs = /* @__PURE__ */ new C(), Ts = /* @__PURE__ */ new $t(), ws = /* @__PURE__ */ new $t(), As = /* @__PURE__ */ new $t();
class Ue {
  constructor(t = new C(), e = new C(), n = new C()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, i) {
    i.subVectors(n, e), Ve.subVectors(t, e), i.cross(Ve);
    const r = i.lengthSq();
    return r > 0 ? i.multiplyScalar(1 / Math.sqrt(r)) : i.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(t, e, n, i, r) {
    Ve.subVectors(i, e), nn.subVectors(n, e), ys.subVectors(t, e);
    const a = Ve.dot(Ve), o = Ve.dot(nn), l = Ve.dot(ys), c = nn.dot(nn), h = nn.dot(ys), u = a * c - o * o;
    if (u === 0)
      return r.set(0, 0, 0), null;
    const d = 1 / u, p = (c * l - o * h) * d, g = (a * h - o * l) * d;
    return r.set(1 - p - g, g, p);
  }
  static containsPoint(t, e, n, i) {
    return this.getBarycoord(t, e, n, i, sn) === null ? !1 : sn.x >= 0 && sn.y >= 0 && sn.x + sn.y <= 1;
  }
  static getInterpolation(t, e, n, i, r, a, o, l) {
    return this.getBarycoord(t, e, n, i, sn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, sn.x), l.addScaledVector(a, sn.y), l.addScaledVector(o, sn.z), l);
  }
  static getInterpolatedAttribute(t, e, n, i, r, a) {
    return Ts.setScalar(0), ws.setScalar(0), As.setScalar(0), Ts.fromBufferAttribute(t, e), ws.fromBufferAttribute(t, n), As.fromBufferAttribute(t, i), a.setScalar(0), a.addScaledVector(Ts, r.x), a.addScaledVector(ws, r.y), a.addScaledVector(As, r.z), a;
  }
  static isFrontFacing(t, e, n, i) {
    return Ve.subVectors(n, e), nn.subVectors(t, e), Ve.cross(nn).dot(i) < 0;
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
    return Ve.subVectors(this.c, this.b), nn.subVectors(this.a, this.b), Ve.cross(nn).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return Ue.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return Ue.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, i, r) {
    return Ue.getInterpolation(t, this.a, this.b, this.c, e, n, i, r);
  }
  containsPoint(t) {
    return Ue.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return Ue.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a, i = this.b, r = this.c;
    let a, o;
    Bn.subVectors(i, n), kn.subVectors(r, n), Ms.subVectors(t, n);
    const l = Bn.dot(Ms), c = kn.dot(Ms);
    if (l <= 0 && c <= 0)
      return e.copy(n);
    Es.subVectors(t, i);
    const h = Bn.dot(Es), u = kn.dot(Es);
    if (h >= 0 && u <= h)
      return e.copy(i);
    const d = l * u - h * c;
    if (d <= 0 && l >= 0 && h <= 0)
      return a = l / (l - h), e.copy(n).addScaledVector(Bn, a);
    bs.subVectors(t, r);
    const p = Bn.dot(bs), g = kn.dot(bs);
    if (g >= 0 && p <= g)
      return e.copy(r);
    const _ = p * c - l * g;
    if (_ <= 0 && c >= 0 && g <= 0)
      return o = c / (c - g), e.copy(n).addScaledVector(kn, o);
    const m = h * g - p * u;
    if (m <= 0 && u - h >= 0 && p - g >= 0)
      return Hr.subVectors(r, i), o = (u - h) / (u - h + (p - g)), e.copy(i).addScaledVector(Hr, o);
    const f = 1 / (m + _ + d);
    return a = _ * f, o = d * f, e.copy(n).addScaledVector(Bn, a).addScaledVector(kn, o);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const lo = {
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
}, dn = { h: 0, s: 0, l: 0 }, Ni = { h: 0, s: 0, l: 0 };
function Rs(s, t, e) {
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
  setHex(t, e = oe) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, Yt.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, i = Yt.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, Yt.toWorkingColorSpace(this, i), this;
  }
  setHSL(t, e, n, i = Yt.workingColorSpace) {
    if (t = lr(t, 1), e = Ft(e, 0, 1), n = Ft(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e, a = 2 * n - r;
      this.r = Rs(a, r, t + 1 / 3), this.g = Rs(a, r, t), this.b = Rs(a, r, t - 1 / 3);
    }
    return Yt.toWorkingColorSpace(this, i), this;
  }
  setStyle(t, e = oe) {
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
  setColorName(t, e = oe) {
    const n = lo[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = an(t.r), this.g = an(t.g), this.b = an(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = Qn(t.r), this.g = Qn(t.g), this.b = Qn(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = oe) {
    return Yt.fromWorkingColorSpace(ye.copy(this), t), Math.round(Ft(ye.r * 255, 0, 255)) * 65536 + Math.round(Ft(ye.g * 255, 0, 255)) * 256 + Math.round(Ft(ye.b * 255, 0, 255));
  }
  getHexString(t = oe) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = Yt.workingColorSpace) {
    Yt.fromWorkingColorSpace(ye.copy(this), e);
    const n = ye.r, i = ye.g, r = ye.b, a = Math.max(n, i, r), o = Math.min(n, i, r);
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
    return Yt.fromWorkingColorSpace(ye.copy(this), e), t.r = ye.r, t.g = ye.g, t.b = ye.b, t;
  }
  getStyle(t = oe) {
    Yt.fromWorkingColorSpace(ye.copy(this), t);
    const e = ye.r, n = ye.g, i = ye.b;
    return t !== oe ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(i * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(dn), this.setHSL(dn.h + t, dn.s + e, dn.l + n);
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
    this.getHSL(dn), t.getHSL(Ni);
    const n = _i(dn.h, Ni.h, e), i = _i(dn.s, Ni.s, e), r = _i(dn.l, Ni.l, e);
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
const ye = /* @__PURE__ */ new Vt();
Vt.NAMES = lo;
let Rl = 0;
class ii extends ni {
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: Rl++ }), this.uuid = Ze(), this.name = "", this.type = "Material", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Vt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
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
class Ei extends ii {
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new Vt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new qe(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const ce = /* @__PURE__ */ new C(), Fi = /* @__PURE__ */ new ft();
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
        Fi.fromBufferAttribute(this, e), Fi.applyMatrix3(t), this.setXY(e, Fi.x, Fi.y);
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        ce.fromBufferAttribute(this, e), ce.applyMatrix3(t), this.setXYZ(e, ce.x, ce.y, ce.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      ce.fromBufferAttribute(this, e), ce.applyMatrix4(t), this.setXYZ(e, ce.x, ce.y, ce.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      ce.fromBufferAttribute(this, e), ce.applyNormalMatrix(t), this.setXYZ(e, ce.x, ce.y, ce.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      ce.fromBufferAttribute(this, e), ce.transformDirection(t), this.setXYZ(e, ce.x, ce.y, ce.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = He(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = Qt(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = He(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = Qt(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = He(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = Qt(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = He(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = Qt(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = He(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = Qt(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = Qt(e, this.array), n = Qt(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t *= this.itemSize, this.normalized && (e = Qt(e, this.array), n = Qt(n, this.array), i = Qt(i, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, r) {
    return t *= this.itemSize, this.normalized && (e = Qt(e, this.array), n = Qt(n, this.array), i = Qt(i, this.array), r = Qt(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this.array[t + 3] = r, this;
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
class ur extends Xe {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class co extends Xe {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class _e extends Xe {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let Cl = 0;
const Oe = /* @__PURE__ */ new Gt(), Cs = /* @__PURE__ */ new me(), zn = /* @__PURE__ */ new C(), De = /* @__PURE__ */ new Cn(), hi = /* @__PURE__ */ new Cn(), fe = /* @__PURE__ */ new C();
class Ye extends ni {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Cl++ }), this.uuid = Ze(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (ro(t) ? co : ur)(t, 1) : this.index = t, this;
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
      const r = new Dt().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = !0;
    }
    const i = this.attributes.tangent;
    return i !== void 0 && (i.transformDirection(t), i.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return Oe.makeRotationFromQuaternion(t), this.applyMatrix4(Oe), this;
  }
  rotateX(t) {
    return Oe.makeRotationX(t), this.applyMatrix4(Oe), this;
  }
  rotateY(t) {
    return Oe.makeRotationY(t), this.applyMatrix4(Oe), this;
  }
  rotateZ(t) {
    return Oe.makeRotationZ(t), this.applyMatrix4(Oe), this;
  }
  translate(t, e, n) {
    return Oe.makeTranslation(t, e, n), this.applyMatrix4(Oe), this;
  }
  scale(t, e, n) {
    return Oe.makeScale(t, e, n), this.applyMatrix4(Oe), this;
  }
  lookAt(t) {
    return Cs.lookAt(t), Cs.updateMatrix(), this.applyMatrix4(Cs.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(zn).negate(), this.translate(zn.x, zn.y, zn.z), this;
  }
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const n = [];
      for (let i = 0, r = t.length; i < r; i++) {
        const a = t[i];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new _e(n, 3));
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
    this.boundingBox === null && (this.boundingBox = new Cn());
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
          De.setFromBufferAttribute(r), this.morphTargetsRelative ? (fe.addVectors(this.boundingBox.min, De.min), this.boundingBox.expandByPoint(fe), fe.addVectors(this.boundingBox.max, De.max), this.boundingBox.expandByPoint(fe)) : (this.boundingBox.expandByPoint(De.min), this.boundingBox.expandByPoint(De.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Mi());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new C(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if (De.setFromBufferAttribute(t), e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r];
          hi.setFromBufferAttribute(o), this.morphTargetsRelative ? (fe.addVectors(De.min, hi.min), De.expandByPoint(fe), fe.addVectors(De.max, hi.max), De.expandByPoint(fe)) : (De.expandByPoint(hi.min), De.expandByPoint(hi.max));
        }
      De.getCenter(n);
      let i = 0;
      for (let r = 0, a = t.count; r < a; r++)
        fe.fromBufferAttribute(t, r), i = Math.max(i, n.distanceToSquared(fe));
      if (e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r], l = this.morphTargetsRelative;
          for (let c = 0, h = o.count; c < h; c++)
            fe.fromBufferAttribute(o, c), l && (zn.fromBufferAttribute(t, c), fe.add(zn)), i = Math.max(i, n.distanceToSquared(fe));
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
    const c = new C(), h = new C(), u = new C(), d = new ft(), p = new ft(), g = new ft(), _ = new C(), m = new C();
    function f(P, v, S) {
      c.fromBufferAttribute(n, P), h.fromBufferAttribute(n, v), u.fromBufferAttribute(n, S), d.fromBufferAttribute(r, P), p.fromBufferAttribute(r, v), g.fromBufferAttribute(r, S), h.sub(c), u.sub(c), p.sub(d), g.sub(d);
      const L = 1 / (p.x * g.y - g.x * p.y);
      isFinite(L) && (_.copy(h).multiplyScalar(g.y).addScaledVector(u, -p.y).multiplyScalar(L), m.copy(u).multiplyScalar(p.x).addScaledVector(h, -g.x).multiplyScalar(L), o[P].add(_), o[v].add(_), o[S].add(_), l[P].add(m), l[v].add(m), l[S].add(m));
    }
    let b = this.groups;
    b.length === 0 && (b = [{
      start: 0,
      count: t.count
    }]);
    for (let P = 0, v = b.length; P < v; ++P) {
      const S = b[P], L = S.start, B = S.count;
      for (let F = L, H = L + B; F < H; F += 3)
        f(
          t.getX(F + 0),
          t.getX(F + 1),
          t.getX(F + 2)
        );
    }
    const M = new C(), y = new C(), A = new C(), w = new C();
    function R(P) {
      A.fromBufferAttribute(i, P), w.copy(A);
      const v = o[P];
      M.copy(v), M.sub(A.multiplyScalar(A.dot(v))).normalize(), y.crossVectors(w, v);
      const L = y.dot(l[P]) < 0 ? -1 : 1;
      a.setXYZW(P, M.x, M.y, M.z, L);
    }
    for (let P = 0, v = b.length; P < v; ++P) {
      const S = b[P], L = S.start, B = S.count;
      for (let F = L, H = L + B; F < H; F += 3)
        R(t.getX(F + 0)), R(t.getX(F + 1)), R(t.getX(F + 2));
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new Xe(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let d = 0, p = n.count; d < p; d++)
          n.setXYZ(d, 0, 0, 0);
      const i = new C(), r = new C(), a = new C(), o = new C(), l = new C(), c = new C(), h = new C(), u = new C();
      if (t)
        for (let d = 0, p = t.count; d < p; d += 3) {
          const g = t.getX(d + 0), _ = t.getX(d + 1), m = t.getX(d + 2);
          i.fromBufferAttribute(e, g), r.fromBufferAttribute(e, _), a.fromBufferAttribute(e, m), h.subVectors(a, r), u.subVectors(i, r), h.cross(u), o.fromBufferAttribute(n, g), l.fromBufferAttribute(n, _), c.fromBufferAttribute(n, m), o.add(h), l.add(h), c.add(h), n.setXYZ(g, o.x, o.y, o.z), n.setXYZ(_, l.x, l.y, l.z), n.setXYZ(m, c.x, c.y, c.z);
        }
      else
        for (let d = 0, p = e.count; d < p; d += 3)
          i.fromBufferAttribute(e, d + 0), r.fromBufferAttribute(e, d + 1), a.fromBufferAttribute(e, d + 2), h.subVectors(a, r), u.subVectors(i, r), h.cross(u), n.setXYZ(d + 0, h.x, h.y, h.z), n.setXYZ(d + 1, h.x, h.y, h.z), n.setXYZ(d + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++)
      fe.fromBufferAttribute(t, e), fe.normalize(), t.setXYZ(e, fe.x, fe.y, fe.z);
  }
  toNonIndexed() {
    function t(o, l) {
      const c = o.array, h = o.itemSize, u = o.normalized, d = new c.constructor(l.length * h);
      let p = 0, g = 0;
      for (let _ = 0, m = l.length; _ < m; _++) {
        o.isInterleavedBufferAttribute ? p = l[_] * o.data.stride + o.offset : p = l[_] * h;
        for (let f = 0; f < h; f++)
          d[g++] = c[p++];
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
        const d = c[h], p = t(d, n);
        l.push(p);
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
        const p = c[u];
        h.push(p.toJSON(t.data));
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
      for (let d = 0, p = u.length; d < p; d++)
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
const Wr = /* @__PURE__ */ new Gt(), Sn = /* @__PURE__ */ new cr(), Oi = /* @__PURE__ */ new Mi(), Xr = /* @__PURE__ */ new C(), Bi = /* @__PURE__ */ new C(), ki = /* @__PURE__ */ new C(), zi = /* @__PURE__ */ new C(), Ps = /* @__PURE__ */ new C(), Gi = /* @__PURE__ */ new C(), qr = /* @__PURE__ */ new C(), Vi = /* @__PURE__ */ new C();
class Me extends me {
  constructor(t = new Ye(), e = new Ei()) {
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
      Gi.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        const h = o[l], u = r[l];
        h !== 0 && (Ps.fromBufferAttribute(u, t), a ? Gi.addScaledVector(Ps, h) : Gi.addScaledVector(Ps.sub(e), h));
      }
      e.add(Gi);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.material, r = this.matrixWorld;
    i !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Oi.copy(n.boundingSphere), Oi.applyMatrix4(r), Sn.copy(t.ray).recast(t.near), !(Oi.containsPoint(Sn.origin) === !1 && (Sn.intersectSphere(Oi, Xr) === null || Sn.origin.distanceToSquared(Xr) > (t.far - t.near) ** 2)) && (Wr.copy(r).invert(), Sn.copy(t.ray).applyMatrix4(Wr), !(n.boundingBox !== null && Sn.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, Sn)));
  }
  _computeIntersections(t, e, n) {
    let i;
    const r = this.geometry, a = this.material, o = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, d = r.groups, p = r.drawRange;
    if (o !== null)
      if (Array.isArray(a))
        for (let g = 0, _ = d.length; g < _; g++) {
          const m = d[g], f = a[m.materialIndex], b = Math.max(m.start, p.start), M = Math.min(o.count, Math.min(m.start + m.count, p.start + p.count));
          for (let y = b, A = M; y < A; y += 3) {
            const w = o.getX(y), R = o.getX(y + 1), P = o.getX(y + 2);
            i = Hi(this, f, t, n, c, h, u, w, R, P), i && (i.faceIndex = Math.floor(y / 3), i.face.materialIndex = m.materialIndex, e.push(i));
          }
        }
      else {
        const g = Math.max(0, p.start), _ = Math.min(o.count, p.start + p.count);
        for (let m = g, f = _; m < f; m += 3) {
          const b = o.getX(m), M = o.getX(m + 1), y = o.getX(m + 2);
          i = Hi(this, a, t, n, c, h, u, b, M, y), i && (i.faceIndex = Math.floor(m / 3), e.push(i));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(a))
        for (let g = 0, _ = d.length; g < _; g++) {
          const m = d[g], f = a[m.materialIndex], b = Math.max(m.start, p.start), M = Math.min(l.count, Math.min(m.start + m.count, p.start + p.count));
          for (let y = b, A = M; y < A; y += 3) {
            const w = y, R = y + 1, P = y + 2;
            i = Hi(this, f, t, n, c, h, u, w, R, P), i && (i.faceIndex = Math.floor(y / 3), i.face.materialIndex = m.materialIndex, e.push(i));
          }
        }
      else {
        const g = Math.max(0, p.start), _ = Math.min(l.count, p.start + p.count);
        for (let m = g, f = _; m < f; m += 3) {
          const b = m, M = m + 1, y = m + 2;
          i = Hi(this, a, t, n, c, h, u, b, M, y), i && (i.faceIndex = Math.floor(m / 3), e.push(i));
        }
      }
  }
}
function Pl(s, t, e, n, i, r, a, o) {
  let l;
  if (t.side === 1 ? l = n.intersectTriangle(a, r, i, !0, o) : l = n.intersectTriangle(i, r, a, t.side === 0, o), l === null) return null;
  Vi.copy(o), Vi.applyMatrix4(s.matrixWorld);
  const c = e.ray.origin.distanceTo(Vi);
  return c < e.near || c > e.far ? null : {
    distance: c,
    point: Vi.clone(),
    object: s
  };
}
function Hi(s, t, e, n, i, r, a, o, l, c) {
  s.getVertexPosition(o, Bi), s.getVertexPosition(l, ki), s.getVertexPosition(c, zi);
  const h = Pl(s, t, e, n, Bi, ki, zi, qr);
  if (h) {
    const u = new C();
    Ue.getBarycoord(qr, Bi, ki, zi, u), i && (h.uv = Ue.getInterpolatedAttribute(i, o, l, c, u, new ft())), r && (h.uv1 = Ue.getInterpolatedAttribute(r, o, l, c, u, new ft())), a && (h.normal = Ue.getInterpolatedAttribute(a, o, l, c, u, new C()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const d = {
      a: o,
      b: l,
      c,
      normal: new C(),
      materialIndex: 0
    };
    Ue.getNormal(Bi, ki, zi, d.normal), h.face = d, h.barycoord = u;
  }
  return h;
}
class si extends Ye {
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
    let d = 0, p = 0;
    g("z", "y", "x", -1, -1, n, e, t, a, r, 0), g("z", "y", "x", 1, -1, n, e, -t, a, r, 1), g("x", "z", "y", 1, 1, t, n, e, i, a, 2), g("x", "z", "y", 1, -1, t, n, -e, i, a, 3), g("x", "y", "z", 1, -1, t, e, n, i, r, 4), g("x", "y", "z", -1, -1, t, e, -n, i, r, 5), this.setIndex(l), this.setAttribute("position", new _e(c, 3)), this.setAttribute("normal", new _e(h, 3)), this.setAttribute("uv", new _e(u, 2));
    function g(_, m, f, b, M, y, A, w, R, P, v) {
      const S = y / R, L = A / P, B = y / 2, F = A / 2, H = w / 2, q = R + 1, k = P + 1;
      let $ = 0, z = 0;
      const nt = new C();
      for (let j = 0; j < k; j++) {
        const mt = j * L - F;
        for (let At = 0; At < q; At++) {
          const Ht = At * S - B;
          nt[_] = Ht * b, nt[m] = mt * M, nt[f] = H, c.push(nt.x, nt.y, nt.z), nt[_] = 0, nt[m] = 0, nt[f] = w > 0 ? 1 : -1, h.push(nt.x, nt.y, nt.z), u.push(At / R), u.push(1 - j / P), $ += 1;
        }
      }
      for (let j = 0; j < P; j++)
        for (let mt = 0; mt < R; mt++) {
          const At = d + mt + q * j, Ht = d + mt + q * (j + 1), X = d + (mt + 1) + q * (j + 1), et = d + (mt + 1) + q * j;
          l.push(At, Ht, et), l.push(Ht, X, et), z += 6;
        }
      o.addGroup(p, z, v), p += z, d += $;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new si(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function ei(s) {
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
    const n = ei(s[e]);
    for (const i in n)
      t[i] = n[i];
  }
  return t;
}
function Ll(s) {
  const t = [];
  for (let e = 0; e < s.length; e++)
    t.push(s[e].clone());
  return t;
}
function ho(s) {
  const t = s.getRenderTarget();
  return t === null ? s.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : Yt.workingColorSpace;
}
const Il = { clone: ei, merge: Ae };
var Dl = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Ul = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class on extends ii {
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Dl, this.fragmentShader = Ul, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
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
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = ei(t.uniforms), this.uniformsGroups = Ll(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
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
class uo extends me {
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
const fn = /* @__PURE__ */ new C(), Yr = /* @__PURE__ */ new ft(), $r = /* @__PURE__ */ new ft();
class Pe extends uo {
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
    this.fov = Si * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   *
   * @returns {number}
   */
  getFocalLength() {
    const t = Math.tan(gi * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return Si * 2 * Math.atan(
      Math.tan(gi * 0.5 * this.fov) / this.zoom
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
    fn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(fn.x, fn.y).multiplyScalar(-t / fn.z), fn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(fn.x, fn.y).multiplyScalar(-t / fn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   *
   * @param {number} distance
   * @param {Vector2} target - Vector2 target used to store result where x is width and y is height.
   * @returns {Vector2}
   */
  getViewSize(t, e) {
    return this.getViewBounds(t, Yr, $r), e.subVectors($r, Yr);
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
    let e = t * Math.tan(gi * 0.5 * this.fov) / this.zoom, n = 2 * e, i = this.aspect * n, r = -0.5 * i;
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
const Gn = -90, Vn = 1;
class Nl extends me {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const i = new Pe(Gn, Vn, t, e);
    i.layers = this.layers, this.add(i);
    const r = new Pe(Gn, Vn, t, e);
    r.layers = this.layers, this.add(r);
    const a = new Pe(Gn, Vn, t, e);
    a.layers = this.layers, this.add(a);
    const o = new Pe(Gn, Vn, t, e);
    o.layers = this.layers, this.add(o);
    const l = new Pe(Gn, Vn, t, e);
    l.layers = this.layers, this.add(l);
    const c = new Pe(Gn, Vn, t, e);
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
    const [r, a, o, l, c, h] = this.children, u = t.getRenderTarget(), d = t.getActiveCubeFace(), p = t.getActiveMipmapLevel(), g = t.xr.enabled;
    t.xr.enabled = !1;
    const _ = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, i), t.render(e, r), t.setRenderTarget(n, 1, i), t.render(e, a), t.setRenderTarget(n, 2, i), t.render(e, o), t.setRenderTarget(n, 3, i), t.render(e, l), t.setRenderTarget(n, 4, i), t.render(e, c), n.texture.generateMipmaps = _, t.setRenderTarget(n, 5, i), t.render(e, h), t.setRenderTarget(u, d, p), t.xr.enabled = g, n.texture.needsPMREMUpdate = !0;
  }
}
class fo extends Ee {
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
class Fl extends Rn {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, i = [n, n, n, n, n, n];
    this.texture = new fo(i, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : 1006;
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
    }, i = new si(5, 5, 5), r = new on({
      name: "CubemapFromEquirect",
      uniforms: ei(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: 1,
      blending: 0
    });
    r.uniforms.tEquirect.value = e;
    const a = new Me(i, r), o = e.minFilter;
    return e.minFilter === 1008 && (e.minFilter = 1006), new Nl(1, 10, this).update(t, a), e.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(t, e, n, i) {
    const r = t.getRenderTarget();
    for (let a = 0; a < 6; a++)
      t.setRenderTarget(this, a), t.clear(e, n, i);
    t.setRenderTarget(r);
  }
}
class dr {
  constructor(t, e = 1, n = 1e3) {
    this.isFog = !0, this.name = "", this.color = new Vt(t), this.near = e, this.far = n;
  }
  clone() {
    return new dr(this.color, this.near, this.far);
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
class po extends me {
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
class Ol {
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
const Te = /* @__PURE__ */ new C();
class rs {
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
      Te.fromBufferAttribute(this, e), Te.applyMatrix4(t), this.setXYZ(e, Te.x, Te.y, Te.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Te.fromBufferAttribute(this, e), Te.applyNormalMatrix(t), this.setXYZ(e, Te.x, Te.y, Te.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Te.fromBufferAttribute(this, e), Te.transformDirection(t), this.setXYZ(e, Te.x, Te.y, Te.z);
    return this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.data.stride + this.offset + e];
    return this.normalized && (n = He(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = Qt(n, this.array)), this.data.array[t * this.data.stride + this.offset + e] = n, this;
  }
  setX(t, e) {
    return this.normalized && (e = Qt(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = Qt(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = Qt(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = Qt(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    let e = this.data.array[t * this.data.stride + this.offset];
    return this.normalized && (e = He(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = He(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = He(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = He(e, this.array)), e;
  }
  setXY(t, e, n) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = Qt(e, this.array), n = Qt(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = Qt(e, this.array), n = Qt(n, this.array), i = Qt(i, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = Qt(e, this.array), n = Qt(n, this.array), i = Qt(i, this.array), r = Qt(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this.data.array[t + 3] = r, this;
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
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new rs(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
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
class os extends ii {
  constructor(t) {
    super(), this.isSpriteMaterial = !0, this.type = "SpriteMaterial", this.color = new Vt(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
let Hn;
const ui = /* @__PURE__ */ new C(), Wn = /* @__PURE__ */ new C(), Xn = /* @__PURE__ */ new C(), qn = /* @__PURE__ */ new ft(), di = /* @__PURE__ */ new ft(), mo = /* @__PURE__ */ new Gt(), Wi = /* @__PURE__ */ new C(), fi = /* @__PURE__ */ new C(), Xi = /* @__PURE__ */ new C(), Kr = /* @__PURE__ */ new ft(), Ls = /* @__PURE__ */ new ft(), Zr = /* @__PURE__ */ new ft();
class fr extends me {
  constructor(t = new os()) {
    if (super(), this.isSprite = !0, this.type = "Sprite", Hn === void 0) {
      Hn = new Ye();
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
      ]), n = new Ol(e, 5);
      Hn.setIndex([0, 1, 2, 0, 2, 3]), Hn.setAttribute("position", new rs(n, 3, 0, !1)), Hn.setAttribute("uv", new rs(n, 2, 3, !1));
    }
    this.geometry = Hn, this.material = t, this.center = new ft(0.5, 0.5);
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), Wn.setFromMatrixScale(this.matrixWorld), mo.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), Xn.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && Wn.multiplyScalar(-Xn.z);
    const n = this.material.rotation;
    let i, r;
    n !== 0 && (r = Math.cos(n), i = Math.sin(n));
    const a = this.center;
    qi(Wi.set(-0.5, -0.5, 0), Xn, a, Wn, i, r), qi(fi.set(0.5, -0.5, 0), Xn, a, Wn, i, r), qi(Xi.set(0.5, 0.5, 0), Xn, a, Wn, i, r), Kr.set(0, 0), Ls.set(1, 0), Zr.set(1, 1);
    let o = t.ray.intersectTriangle(Wi, fi, Xi, !1, ui);
    if (o === null && (qi(fi.set(-0.5, 0.5, 0), Xn, a, Wn, i, r), Ls.set(0, 1), o = t.ray.intersectTriangle(Wi, Xi, fi, !1, ui), o === null))
      return;
    const l = t.ray.origin.distanceTo(ui);
    l < t.near || l > t.far || e.push({
      distance: l,
      point: ui.clone(),
      uv: Ue.getInterpolation(ui, Wi, fi, Xi, Kr, Ls, Zr, new ft()),
      face: null,
      object: this
    });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
}
function qi(s, t, e, n, i, r) {
  qn.subVectors(s, e).addScalar(0.5).multiply(n), i !== void 0 ? (di.x = r * qn.x - i * qn.y, di.y = i * qn.x + r * qn.y) : di.copy(qn), s.copy(t), s.x += di.x, s.y += di.y, s.applyMatrix4(mo);
}
const Jr = /* @__PURE__ */ new C(), jr = /* @__PURE__ */ new $t(), Qr = /* @__PURE__ */ new $t(), Bl = /* @__PURE__ */ new C(), ta = /* @__PURE__ */ new Gt(), Yi = /* @__PURE__ */ new C(), Is = /* @__PURE__ */ new Mi(), ea = /* @__PURE__ */ new Gt(), Ds = /* @__PURE__ */ new cr();
class kl extends Me {
  constructor(t, e) {
    super(t, e), this.isSkinnedMesh = !0, this.type = "SkinnedMesh", this.bindMode = Cr, this.bindMatrix = new Gt(), this.bindMatrixInverse = new Gt(), this.boundingBox = null, this.boundingSphere = null;
  }
  computeBoundingBox() {
    const t = this.geometry;
    this.boundingBox === null && (this.boundingBox = new Cn()), this.boundingBox.makeEmpty();
    const e = t.getAttribute("position");
    for (let n = 0; n < e.count; n++)
      this.getVertexPosition(n, Yi), this.boundingBox.expandByPoint(Yi);
  }
  computeBoundingSphere() {
    const t = this.geometry;
    this.boundingSphere === null && (this.boundingSphere = new Mi()), this.boundingSphere.makeEmpty();
    const e = t.getAttribute("position");
    for (let n = 0; n < e.count; n++)
      this.getVertexPosition(n, Yi), this.boundingSphere.expandByPoint(Yi);
  }
  copy(t, e) {
    return super.copy(t, e), this.bindMode = t.bindMode, this.bindMatrix.copy(t.bindMatrix), this.bindMatrixInverse.copy(t.bindMatrixInverse), this.skeleton = t.skeleton, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
  }
  raycast(t, e) {
    const n = this.material, i = this.matrixWorld;
    n !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Is.copy(this.boundingSphere), Is.applyMatrix4(i), t.ray.intersectsSphere(Is) !== !1 && (ea.copy(i).invert(), Ds.copy(t.ray).applyMatrix4(ea), !(this.boundingBox !== null && Ds.intersectsBox(this.boundingBox) === !1) && this._computeIntersections(t, e, Ds)));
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
    super.updateMatrixWorld(t), this.bindMode === Cr ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === $o ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode);
  }
  applyBoneTransform(t, e) {
    const n = this.skeleton, i = this.geometry;
    jr.fromBufferAttribute(i.attributes.skinIndex, t), Qr.fromBufferAttribute(i.attributes.skinWeight, t), Jr.copy(e).applyMatrix4(this.bindMatrix), e.set(0, 0, 0);
    for (let r = 0; r < 4; r++) {
      const a = Qr.getComponent(r);
      if (a !== 0) {
        const o = jr.getComponent(r);
        ta.multiplyMatrices(n.bones[o].matrixWorld, n.boneInverses[o]), e.addScaledVector(Bl.copy(Jr).applyMatrix4(ta), a);
      }
    }
    return e.applyMatrix4(this.bindMatrixInverse);
  }
}
class go extends me {
  constructor() {
    super(), this.isBone = !0, this.type = "Bone";
  }
}
class yi extends Ee {
  constructor(t = null, e = 1, n = 1, i, r, a, o, l, c = 1003, h = 1003, u, d) {
    super(null, a, o, l, c, h, i, r, u, d), this.isDataTexture = !0, this.image = { data: t, width: e, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
const na = /* @__PURE__ */ new Gt(), zl = /* @__PURE__ */ new Gt();
class pr {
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
      const o = t[r] ? t[r].matrixWorld : zl;
      na.multiplyMatrices(o, e[r]), na.toArray(n, r * 16);
    }
    i !== null && (i.needsUpdate = !0);
  }
  clone() {
    return new pr(this.bones, this.boneInverses);
  }
  computeBoneTexture() {
    let t = Math.sqrt(this.bones.length * 4);
    t = Math.ceil(t / 4) * 4, t = Math.max(t, 4);
    const e = new Float32Array(t * t * 4);
    e.set(this.boneMatrices);
    const n = new yi(e, t, t, 1023, 1015);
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
      a === void 0 && (console.warn("THREE.Skeleton: No bone found with UUID:", r), a = new go()), this.bones.push(a), this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]));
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
const Us = /* @__PURE__ */ new C(), Gl = /* @__PURE__ */ new C(), Vl = /* @__PURE__ */ new Dt();
class Tn {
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
    const i = Us.subVectors(n, e).cross(Gl.subVectors(t, e)).normalize();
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
    const n = t.delta(Us), i = this.normal.dot(n);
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
    const n = e || Vl.getNormalMatrix(t), i = this.coplanarPoint(Us).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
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
const yn = /* @__PURE__ */ new Mi(), $i = /* @__PURE__ */ new C();
class mr {
  constructor(t = new Tn(), e = new Tn(), n = new Tn(), i = new Tn(), r = new Tn(), a = new Tn()) {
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
    const n = this.planes, i = t.elements, r = i[0], a = i[1], o = i[2], l = i[3], c = i[4], h = i[5], u = i[6], d = i[7], p = i[8], g = i[9], _ = i[10], m = i[11], f = i[12], b = i[13], M = i[14], y = i[15];
    if (n[0].setComponents(l - r, d - c, m - p, y - f).normalize(), n[1].setComponents(l + r, d + c, m + p, y + f).normalize(), n[2].setComponents(l + a, d + h, m + g, y + b).normalize(), n[3].setComponents(l - a, d - h, m - g, y - b).normalize(), n[4].setComponents(l - o, d - u, m - _, y - M).normalize(), e === 2e3)
      n[5].setComponents(l + o, d + u, m + _, y + M).normalize();
    else if (e === 2001)
      n[5].setComponents(o, u, _, M).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), yn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), yn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(yn);
  }
  intersectsSprite(t) {
    return yn.center.set(0, 0, 0), yn.radius = 0.7071067811865476, yn.applyMatrix4(t.matrixWorld), this.intersectsSphere(yn);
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
      if ($i.x = i.normal.x > 0 ? t.max.x : t.min.x, $i.y = i.normal.y > 0 ? t.max.y : t.min.y, $i.z = i.normal.z > 0 ? t.max.z : t.min.z, i.distanceToPoint($i) < 0)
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
class We extends me {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
class ls extends Ee {
  constructor(t, e, n, i, r, a, o, l, c) {
    super(t, e, n, i, r, a, o, l, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}
class _o extends Ee {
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
    const h = n[i], d = n[i + 1] - h, p = (a - h) / d;
    return (i + p) / (r - 1);
  }
  // Returns a unit vector tangent at t
  // In case any sub curve does not implement its tangent derivation,
  // 2 points a small delta apart will be used to find its gradient
  // which seems to give a reasonable approximation
  getTangent(t, e) {
    let i = t - 1e-4, r = t + 1e-4;
    i < 0 && (i = 0), r > 1 && (r = 1);
    const a = this.getPoint(i), o = this.getPoint(r), l = e || (a.isVector2 ? new ft() : new C());
    return l.copy(o).sub(a).normalize(), l;
  }
  getTangentAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    const n = new C(), i = [], r = [], a = [], o = new C(), l = new Gt();
    for (let p = 0; p <= t; p++) {
      const g = p / t;
      i[p] = this.getTangentAt(g, new C());
    }
    r[0] = new C(), a[0] = new C();
    let c = Number.MAX_VALUE;
    const h = Math.abs(i[0].x), u = Math.abs(i[0].y), d = Math.abs(i[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), o.crossVectors(i[0], n).normalize(), r[0].crossVectors(i[0], o), a[0].crossVectors(i[0], r[0]);
    for (let p = 1; p <= t; p++) {
      if (r[p] = r[p - 1].clone(), a[p] = a[p - 1].clone(), o.crossVectors(i[p - 1], i[p]), o.length() > Number.EPSILON) {
        o.normalize();
        const g = Math.acos(Ft(i[p - 1].dot(i[p]), -1, 1));
        r[p].applyMatrix4(l.makeRotationAxis(o, g));
      }
      a[p].crossVectors(i[p], r[p]);
    }
    if (e === !0) {
      let p = Math.acos(Ft(r[0].dot(r[t]), -1, 1));
      p /= t, i[0].dot(o.crossVectors(r[0], r[t])) > 0 && (p = -p);
      for (let g = 1; g <= t; g++)
        r[g].applyMatrix4(l.makeRotationAxis(i[g], p * g)), a[g].crossVectors(i[g], r[g]);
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
class gr extends Je {
  constructor(t = 0, e = 0, n = 1, i = 1, r = 0, a = Math.PI * 2, o = !1, l = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = i, this.aStartAngle = r, this.aEndAngle = a, this.aClockwise = o, this.aRotation = l;
  }
  getPoint(t, e = new ft()) {
    const n = e, i = Math.PI * 2;
    let r = this.aEndAngle - this.aStartAngle;
    const a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += i;
    for (; r > i; ) r -= i;
    r < Number.EPSILON && (a ? r = 0 : r = i), this.aClockwise === !0 && !a && (r === i ? r = -i : r = r - i);
    const o = this.aStartAngle + t * r;
    let l = this.aX + this.xRadius * Math.cos(o), c = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      const h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), d = l - this.aX, p = c - this.aY;
      l = d * h - p * u + this.aX, c = d * u + p * h + this.aY;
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
class Hl extends gr {
  constructor(t, e, n, i, r, a) {
    super(t, e, n, n, i, r, a), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function _r() {
  let s = 0, t = 0, e = 0, n = 0;
  function i(r, a, o, l) {
    s = r, t = o, e = -3 * r + 3 * a - 2 * o - l, n = 2 * r - 2 * a + o + l;
  }
  return {
    initCatmullRom: function(r, a, o, l, c) {
      i(a, o, c * (o - r), c * (l - a));
    },
    initNonuniformCatmullRom: function(r, a, o, l, c, h, u) {
      let d = (a - r) / c - (o - r) / (c + h) + (o - a) / h, p = (o - a) / h - (l - a) / (h + u) + (l - o) / u;
      d *= h, p *= h, i(a, o, d, p);
    },
    calc: function(r) {
      const a = r * r, o = a * r;
      return s + t * r + e * a + n * o;
    }
  };
}
const Ki = /* @__PURE__ */ new C(), Ns = /* @__PURE__ */ new _r(), Fs = /* @__PURE__ */ new _r(), Os = /* @__PURE__ */ new _r();
class Wl extends Je {
  constructor(t = [], e = !1, n = "centripetal", i = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = i;
  }
  getPoint(t, e = new C()) {
    const n = e, i = this.points, r = i.length, a = (r - (this.closed ? 0 : 1)) * t;
    let o = Math.floor(a), l = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : l === 0 && o === r - 1 && (o = r - 2, l = 1);
    let c, h;
    this.closed || o > 0 ? c = i[(o - 1) % r] : (Ki.subVectors(i[0], i[1]).add(i[0]), c = Ki);
    const u = i[o % r], d = i[(o + 1) % r];
    if (this.closed || o + 2 < r ? h = i[(o + 2) % r] : (Ki.subVectors(i[r - 1], i[r - 2]).add(i[r - 1]), h = Ki), this.curveType === "centripetal" || this.curveType === "chordal") {
      const p = this.curveType === "chordal" ? 0.5 : 0.25;
      let g = Math.pow(c.distanceToSquared(u), p), _ = Math.pow(u.distanceToSquared(d), p), m = Math.pow(d.distanceToSquared(h), p);
      _ < 1e-4 && (_ = 1), g < 1e-4 && (g = _), m < 1e-4 && (m = _), Ns.initNonuniformCatmullRom(c.x, u.x, d.x, h.x, g, _, m), Fs.initNonuniformCatmullRom(c.y, u.y, d.y, h.y, g, _, m), Os.initNonuniformCatmullRom(c.z, u.z, d.z, h.z, g, _, m);
    } else this.curveType === "catmullrom" && (Ns.initCatmullRom(c.x, u.x, d.x, h.x, this.tension), Fs.initCatmullRom(c.y, u.y, d.y, h.y, this.tension), Os.initCatmullRom(c.z, u.z, d.z, h.z, this.tension));
    return n.set(
      Ns.calc(l),
      Fs.calc(l),
      Os.calc(l)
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
function ia(s, t, e, n, i) {
  const r = (n - t) * 0.5, a = (i - e) * 0.5, o = s * s, l = s * o;
  return (2 * e - 2 * n + r + a) * l + (-3 * e + 3 * n - 2 * r - a) * o + r * s + e;
}
function Xl(s, t) {
  const e = 1 - s;
  return e * e * t;
}
function ql(s, t) {
  return 2 * (1 - s) * s * t;
}
function Yl(s, t) {
  return s * s * t;
}
function vi(s, t, e, n) {
  return Xl(s, t) + ql(s, e) + Yl(s, n);
}
function $l(s, t) {
  const e = 1 - s;
  return e * e * e * t;
}
function Kl(s, t) {
  const e = 1 - s;
  return 3 * e * e * s * t;
}
function Zl(s, t) {
  return 3 * (1 - s) * s * s * t;
}
function Jl(s, t) {
  return s * s * s * t;
}
function xi(s, t, e, n, i) {
  return $l(s, t) + Kl(s, e) + Zl(s, n) + Jl(s, i);
}
class vo extends Je {
  constructor(t = new ft(), e = new ft(), n = new ft(), i = new ft()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new ft()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      xi(t, i.x, r.x, a.x, o.x),
      xi(t, i.y, r.y, a.y, o.y)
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
class jl extends Je {
  constructor(t = new C(), e = new C(), n = new C(), i = new C()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new C()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      xi(t, i.x, r.x, a.x, o.x),
      xi(t, i.y, r.y, a.y, o.y),
      xi(t, i.z, r.z, a.z, o.z)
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
class xo extends Je {
  constructor(t = new ft(), e = new ft()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new ft()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new ft()) {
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
class Ql extends Je {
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
class So extends Je {
  constructor(t = new ft(), e = new ft(), n = new ft()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new ft()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2;
    return n.set(
      vi(t, i.x, r.x, a.x),
      vi(t, i.y, r.y, a.y)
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
class tc extends Je {
  constructor(t = new C(), e = new C(), n = new C()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new C()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2;
    return n.set(
      vi(t, i.x, r.x, a.x),
      vi(t, i.y, r.y, a.y),
      vi(t, i.z, r.z, a.z)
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
class yo extends Je {
  constructor(t = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new ft()) {
    const n = e, i = this.points, r = (i.length - 1) * t, a = Math.floor(r), o = r - a, l = i[a === 0 ? a : a - 1], c = i[a], h = i[a > i.length - 2 ? i.length - 1 : a + 1], u = i[a > i.length - 3 ? i.length - 1 : a + 2];
    return n.set(
      ia(o, l.x, c.x, h.x, u.x),
      ia(o, l.y, c.y, h.y, u.y)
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
      this.points.push(new ft().fromArray(i));
    }
    return this;
  }
}
var sa = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: Hl,
  CatmullRomCurve3: Wl,
  CubicBezierCurve: vo,
  CubicBezierCurve3: jl,
  EllipseCurve: gr,
  LineCurve: xo,
  LineCurve3: Ql,
  QuadraticBezierCurve: So,
  QuadraticBezierCurve3: tc,
  SplineCurve: yo
});
class ec extends Je {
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
      this.curves.push(new sa[n](e, t));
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
      this.curves.push(new sa[i.type]().fromJSON(i));
    }
    return this;
  }
}
class nc extends ec {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new ft(), t && this.setFromPoints(t);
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
    const n = new xo(this.currentPoint.clone(), new ft(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, i) {
    const r = new So(
      this.currentPoint.clone(),
      new ft(t, e),
      new ft(n, i)
    );
    return this.curves.push(r), this.currentPoint.set(n, i), this;
  }
  bezierCurveTo(t, e, n, i, r, a) {
    const o = new vo(
      this.currentPoint.clone(),
      new ft(t, e),
      new ft(n, i),
      new ft(r, a)
    );
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), n = new yo(e);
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
    const c = new gr(t, e, n, i, r, a, o, l);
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
class vr extends Ye {
  constructor(t = [new ft(0, -0.5), new ft(0.5, 0), new ft(0, 0.5)], e = 12, n = 0, i = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = {
      points: t,
      segments: e,
      phiStart: n,
      phiLength: i
    }, e = Math.floor(e), i = Ft(i, 0, Math.PI * 2);
    const r = [], a = [], o = [], l = [], c = [], h = 1 / e, u = new C(), d = new ft(), p = new C(), g = new C(), _ = new C();
    let m = 0, f = 0;
    for (let b = 0; b <= t.length - 1; b++)
      switch (b) {
        case 0:
          m = t[b + 1].x - t[b].x, f = t[b + 1].y - t[b].y, p.x = f * 1, p.y = -m, p.z = f * 0, _.copy(p), p.normalize(), l.push(p.x, p.y, p.z);
          break;
        case t.length - 1:
          l.push(_.x, _.y, _.z);
          break;
        default:
          m = t[b + 1].x - t[b].x, f = t[b + 1].y - t[b].y, p.x = f * 1, p.y = -m, p.z = f * 0, g.copy(p), p.x += _.x, p.y += _.y, p.z += _.z, p.normalize(), l.push(p.x, p.y, p.z), _.copy(g);
      }
    for (let b = 0; b <= e; b++) {
      const M = n + b * h * i, y = Math.sin(M), A = Math.cos(M);
      for (let w = 0; w <= t.length - 1; w++) {
        u.x = t[w].x * y, u.y = t[w].y, u.z = t[w].x * A, a.push(u.x, u.y, u.z), d.x = b / e, d.y = w / (t.length - 1), o.push(d.x, d.y);
        const R = l[3 * w + 0] * y, P = l[3 * w + 1], v = l[3 * w + 0] * A;
        c.push(R, P, v);
      }
    }
    for (let b = 0; b < e; b++)
      for (let M = 0; M < t.length - 1; M++) {
        const y = M + b * t.length, A = y, w = y + t.length, R = y + t.length + 1, P = y + 1;
        r.push(A, w, P), r.push(R, P, w);
      }
    this.setIndex(r), this.setAttribute("position", new _e(a, 3)), this.setAttribute("uv", new _e(o, 2)), this.setAttribute("normal", new _e(c, 3));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new vr(t.points, t.segments, t.phiStart, t.phiLength);
  }
}
class xr extends vr {
  constructor(t = 1, e = 1, n = 4, i = 8) {
    const r = new nc();
    r.absarc(0, -e / 2, t, Math.PI * 1.5, 0), r.absarc(0, e / 2, t, 0, Math.PI * 0.5), super(r.getPoints(n), i), this.type = "CapsuleGeometry", this.parameters = {
      radius: t,
      length: e,
      capSegments: n,
      radialSegments: i
    };
  }
  static fromJSON(t) {
    return new xr(t.radius, t.length, t.capSegments, t.radialSegments);
  }
}
class bi extends Ye {
  constructor(t = 1, e = 1, n = 1, i = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: i
    };
    const r = t / 2, a = e / 2, o = Math.floor(n), l = Math.floor(i), c = o + 1, h = l + 1, u = t / o, d = e / l, p = [], g = [], _ = [], m = [];
    for (let f = 0; f < h; f++) {
      const b = f * d - a;
      for (let M = 0; M < c; M++) {
        const y = M * u - r;
        g.push(y, -b, 0), _.push(0, 0, 1), m.push(M / o), m.push(1 - f / l);
      }
    }
    for (let f = 0; f < l; f++)
      for (let b = 0; b < o; b++) {
        const M = b + c * f, y = b + c * (f + 1), A = b + 1 + c * (f + 1), w = b + 1 + c * f;
        p.push(M, y, w), p.push(y, A, w);
      }
    this.setIndex(p), this.setAttribute("position", new _e(g, 3)), this.setAttribute("normal", new _e(_, 3)), this.setAttribute("uv", new _e(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new bi(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
class Mo extends ii {
  constructor(t) {
    super(), this.isMeshLambertMaterial = !0, this.type = "MeshLambertMaterial", this.color = new Vt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Vt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new ft(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new qe(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
class ic extends ii {
  constructor(t) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = 3200, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
  }
}
class sc extends ii {
  constructor(t) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
  }
}
class Sr extends me {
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
const Bs = /* @__PURE__ */ new Gt(), ra = /* @__PURE__ */ new C(), aa = /* @__PURE__ */ new C();
class Eo {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new ft(512, 512), this.map = null, this.mapPass = null, this.matrix = new Gt(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new mr(), this._frameExtents = new ft(1, 1), this._viewportCount = 1, this._viewports = [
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
    ra.setFromMatrixPosition(t.matrixWorld), e.position.copy(ra), aa.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(aa), e.updateMatrixWorld(), Bs.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Bs), n.set(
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
    ), n.multiply(Bs);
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
const oa = /* @__PURE__ */ new Gt(), pi = /* @__PURE__ */ new C(), ks = /* @__PURE__ */ new C();
class rc extends Eo {
  constructor() {
    super(new Pe(90, 1, 0.5, 500)), this.isPointLightShadow = !0, this._frameExtents = new ft(4, 2), this._viewportCount = 6, this._viewports = [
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
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), pi.setFromMatrixPosition(t.matrixWorld), n.position.copy(pi), ks.copy(n.position), ks.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(ks), n.updateMatrixWorld(), i.makeTranslation(-pi.x, -pi.y, -pi.z), oa.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(oa);
  }
}
class rr extends Sr {
  constructor(t, e, n = 0, i = 2) {
    super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = i, this.shadow = new rc();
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
class bo extends uo {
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
class ac extends Eo {
  constructor() {
    super(new bo(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class To extends Sr {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(me.DEFAULT_UP), this.updateMatrix(), this.target = new me(), this.shadow = new ac();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class wo extends Sr {
  constructor(t, e) {
    super(t, e), this.isAmbientLight = !0, this.type = "AmbientLight";
  }
}
class oc extends Pe {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}
const la = /* @__PURE__ */ new Gt();
class lc {
  constructor(t, e, n = 0, i = 1 / 0) {
    this.ray = new cr(t, e), this.near = n, this.far = i, this.camera = null, this.layers = new hr(), this.params = {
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
    return la.identity().extractRotation(t.matrixWorld), this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(la), this;
  }
  intersectObject(t, e = !0, n = []) {
    return ar(t, this, n, e), n.sort(ca), n;
  }
  intersectObjects(t, e = !0, n = []) {
    for (let i = 0, r = t.length; i < r; i++)
      ar(t[i], this, n, e);
    return n.sort(ca), n;
  }
}
function ca(s, t) {
  return s.distance - t.distance;
}
function ar(s, t, e, n) {
  let i = !0;
  if (s.layers.test(t.layers) && s.raycast(t, e) === !1 && (i = !1), i === !0 && n === !0) {
    const r = s.children;
    for (let a = 0, o = r.length; a < o; a++)
      ar(r[a], t, e, !0);
  }
}
function ha(s, t, e, n) {
  const i = cc(n);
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
function cc(s) {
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
function Ao() {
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
function hc(s) {
  const t = /* @__PURE__ */ new WeakMap();
  function e(o, l) {
    const c = o.array, h = o.usage, u = c.byteLength, d = s.createBuffer();
    s.bindBuffer(l, d), s.bufferData(l, c, h), o.onUploadCallback();
    let p;
    if (c instanceof Float32Array)
      p = s.FLOAT;
    else if (c instanceof Uint16Array)
      o.isFloat16BufferAttribute ? p = s.HALF_FLOAT : p = s.UNSIGNED_SHORT;
    else if (c instanceof Int16Array)
      p = s.SHORT;
    else if (c instanceof Uint32Array)
      p = s.UNSIGNED_INT;
    else if (c instanceof Int32Array)
      p = s.INT;
    else if (c instanceof Int8Array)
      p = s.BYTE;
    else if (c instanceof Uint8Array)
      p = s.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray)
      p = s.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return {
      buffer: d,
      type: p,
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
      u.sort((p, g) => p.start - g.start);
      let d = 0;
      for (let p = 1; p < u.length; p++) {
        const g = u[d], _ = u[p];
        _.start <= g.start + g.count + 1 ? g.count = Math.max(
          g.count,
          _.start + _.count - g.start
        ) : (++d, u[d] = _);
      }
      u.length = d + 1;
      for (let p = 0, g = u.length; p < g; p++) {
        const _ = u[p];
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
var uc = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, dc = `#ifdef USE_ALPHAHASH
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
#endif`, fc = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, pc = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, mc = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, gc = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, _c = `#ifdef USE_AOMAP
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
#endif`, vc = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, xc = `#ifdef USE_BATCHING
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
#endif`, Sc = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, yc = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Mc = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Ec = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, bc = `#ifdef USE_IRIDESCENCE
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
#endif`, Tc = `#ifdef USE_BUMPMAP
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
#endif`, wc = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, Ac = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Rc = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Cc = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Pc = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Lc = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Ic = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, Dc = `#if defined( USE_COLOR_ALPHA )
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
#endif`, Uc = `#define PI 3.141592653589793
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
} // validated`, Nc = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, Fc = `vec3 transformedNormal = objectNormal;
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
#endif`, Oc = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Bc = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, kc = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, zc = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Gc = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Vc = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Hc = `#ifdef USE_ENVMAP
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
#endif`, Wc = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Xc = `#ifdef USE_ENVMAP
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
#endif`, qc = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Yc = `#ifdef USE_ENVMAP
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
#endif`, $c = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Kc = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, Zc = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Jc = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, jc = `#ifdef USE_GRADIENTMAP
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
}`, Qc = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, th = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, eh = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, nh = `uniform bool receiveShadow;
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
#endif`, ih = `#ifdef USE_ENVMAP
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
#endif`, sh = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, rh = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, ah = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, oh = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, lh = `PhysicalMaterial material;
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
#endif`, ch = `struct PhysicalMaterial {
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
}`, hh = `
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
#endif`, uh = `#if defined( RE_IndirectDiffuse )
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
#endif`, dh = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, fh = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, ph = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, mh = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, gh = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, _h = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, vh = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, xh = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, Sh = `#if defined( USE_POINTS_UV )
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
#endif`, yh = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Mh = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Eh = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, bh = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Th = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, wh = `#ifdef USE_MORPHTARGETS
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
#endif`, Ah = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Rh = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, Ch = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, Ph = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Lh = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Ih = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, Dh = `#ifdef USE_NORMALMAP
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
#endif`, Uh = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Nh = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Fh = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Oh = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Bh = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, kh = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, zh = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Gh = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Vh = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Hh = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Wh = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Xh = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, qh = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Yh = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, $h = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, Kh = `float getShadowMask() {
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
}`, Zh = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Jh = `#ifdef USE_SKINNING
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
#endif`, jh = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Qh = `#ifdef USE_SKINNING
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
#endif`, tu = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, eu = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, nu = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, iu = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, su = `#ifdef USE_TRANSMISSION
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
#endif`, ru = `#ifdef USE_TRANSMISSION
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
#endif`, au = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, ou = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, lu = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, cu = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const hu = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, uu = `uniform sampler2D t2D;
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
}`, du = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, fu = `#ifdef ENVMAP_TYPE_CUBE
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
}`, pu = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, mu = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, gu = `#include <common>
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
}`, _u = `#if DEPTH_PACKING == 3200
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
}`, vu = `#define DISTANCE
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
}`, xu = `#define DISTANCE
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
}`, Su = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, yu = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Mu = `uniform float scale;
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
}`, Eu = `uniform vec3 diffuse;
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
}`, bu = `#include <common>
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
}`, Tu = `uniform vec3 diffuse;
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
}`, wu = `#define LAMBERT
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
}`, Au = `#define LAMBERT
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
}`, Ru = `#define MATCAP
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
}`, Cu = `#define MATCAP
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
}`, Pu = `#define NORMAL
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
}`, Lu = `#define NORMAL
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
}`, Iu = `#define PHONG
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
}`, Du = `#define PHONG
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
}`, Uu = `#define STANDARD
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
}`, Nu = `#define STANDARD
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
}`, Fu = `#define TOON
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
}`, Ou = `#define TOON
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
}`, Bu = `uniform float size;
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
}`, ku = `uniform vec3 diffuse;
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
}`, zu = `#include <common>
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
}`, Gu = `uniform vec3 color;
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
}`, Vu = `uniform float rotation;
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
}`, Hu = `uniform vec3 diffuse;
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
}`, Nt = {
  alphahash_fragment: uc,
  alphahash_pars_fragment: dc,
  alphamap_fragment: fc,
  alphamap_pars_fragment: pc,
  alphatest_fragment: mc,
  alphatest_pars_fragment: gc,
  aomap_fragment: _c,
  aomap_pars_fragment: vc,
  batching_pars_vertex: xc,
  batching_vertex: Sc,
  begin_vertex: yc,
  beginnormal_vertex: Mc,
  bsdfs: Ec,
  iridescence_fragment: bc,
  bumpmap_pars_fragment: Tc,
  clipping_planes_fragment: wc,
  clipping_planes_pars_fragment: Ac,
  clipping_planes_pars_vertex: Rc,
  clipping_planes_vertex: Cc,
  color_fragment: Pc,
  color_pars_fragment: Lc,
  color_pars_vertex: Ic,
  color_vertex: Dc,
  common: Uc,
  cube_uv_reflection_fragment: Nc,
  defaultnormal_vertex: Fc,
  displacementmap_pars_vertex: Oc,
  displacementmap_vertex: Bc,
  emissivemap_fragment: kc,
  emissivemap_pars_fragment: zc,
  colorspace_fragment: Gc,
  colorspace_pars_fragment: Vc,
  envmap_fragment: Hc,
  envmap_common_pars_fragment: Wc,
  envmap_pars_fragment: Xc,
  envmap_pars_vertex: qc,
  envmap_physical_pars_fragment: ih,
  envmap_vertex: Yc,
  fog_vertex: $c,
  fog_pars_vertex: Kc,
  fog_fragment: Zc,
  fog_pars_fragment: Jc,
  gradientmap_pars_fragment: jc,
  lightmap_pars_fragment: Qc,
  lights_lambert_fragment: th,
  lights_lambert_pars_fragment: eh,
  lights_pars_begin: nh,
  lights_toon_fragment: sh,
  lights_toon_pars_fragment: rh,
  lights_phong_fragment: ah,
  lights_phong_pars_fragment: oh,
  lights_physical_fragment: lh,
  lights_physical_pars_fragment: ch,
  lights_fragment_begin: hh,
  lights_fragment_maps: uh,
  lights_fragment_end: dh,
  logdepthbuf_fragment: fh,
  logdepthbuf_pars_fragment: ph,
  logdepthbuf_pars_vertex: mh,
  logdepthbuf_vertex: gh,
  map_fragment: _h,
  map_pars_fragment: vh,
  map_particle_fragment: xh,
  map_particle_pars_fragment: Sh,
  metalnessmap_fragment: yh,
  metalnessmap_pars_fragment: Mh,
  morphinstance_vertex: Eh,
  morphcolor_vertex: bh,
  morphnormal_vertex: Th,
  morphtarget_pars_vertex: wh,
  morphtarget_vertex: Ah,
  normal_fragment_begin: Rh,
  normal_fragment_maps: Ch,
  normal_pars_fragment: Ph,
  normal_pars_vertex: Lh,
  normal_vertex: Ih,
  normalmap_pars_fragment: Dh,
  clearcoat_normal_fragment_begin: Uh,
  clearcoat_normal_fragment_maps: Nh,
  clearcoat_pars_fragment: Fh,
  iridescence_pars_fragment: Oh,
  opaque_fragment: Bh,
  packing: kh,
  premultiplied_alpha_fragment: zh,
  project_vertex: Gh,
  dithering_fragment: Vh,
  dithering_pars_fragment: Hh,
  roughnessmap_fragment: Wh,
  roughnessmap_pars_fragment: Xh,
  shadowmap_pars_fragment: qh,
  shadowmap_pars_vertex: Yh,
  shadowmap_vertex: $h,
  shadowmask_pars_fragment: Kh,
  skinbase_vertex: Zh,
  skinning_pars_vertex: Jh,
  skinning_vertex: jh,
  skinnormal_vertex: Qh,
  specularmap_fragment: tu,
  specularmap_pars_fragment: eu,
  tonemapping_fragment: nu,
  tonemapping_pars_fragment: iu,
  transmission_fragment: su,
  transmission_pars_fragment: ru,
  uv_pars_fragment: au,
  uv_pars_vertex: ou,
  uv_vertex: lu,
  worldpos_vertex: cu,
  background_vert: hu,
  background_frag: uu,
  backgroundCube_vert: du,
  backgroundCube_frag: fu,
  cube_vert: pu,
  cube_frag: mu,
  depth_vert: gu,
  depth_frag: _u,
  distanceRGBA_vert: vu,
  distanceRGBA_frag: xu,
  equirect_vert: Su,
  equirect_frag: yu,
  linedashed_vert: Mu,
  linedashed_frag: Eu,
  meshbasic_vert: bu,
  meshbasic_frag: Tu,
  meshlambert_vert: wu,
  meshlambert_frag: Au,
  meshmatcap_vert: Ru,
  meshmatcap_frag: Cu,
  meshnormal_vert: Pu,
  meshnormal_frag: Lu,
  meshphong_vert: Iu,
  meshphong_frag: Du,
  meshphysical_vert: Uu,
  meshphysical_frag: Nu,
  meshtoon_vert: Fu,
  meshtoon_frag: Ou,
  points_vert: Bu,
  points_frag: ku,
  shadow_vert: zu,
  shadow_frag: Gu,
  sprite_vert: Vu,
  sprite_frag: Hu
}, rt = {
  common: {
    diffuse: { value: /* @__PURE__ */ new Vt(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Dt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Dt() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new Dt() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new Dt() },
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
    aoMapTransform: { value: /* @__PURE__ */ new Dt() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new Dt() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new Dt() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new Dt() },
    normalScale: { value: /* @__PURE__ */ new ft(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new Dt() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new Dt() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new Dt() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new Dt() }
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
    alphaMapTransform: { value: /* @__PURE__ */ new Dt() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new Dt() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new Vt(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new ft(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Dt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Dt() },
    alphaTest: { value: 0 }
  }
}, $e = {
  basic: {
    uniforms: /* @__PURE__ */ Ae([
      rt.common,
      rt.specularmap,
      rt.envmap,
      rt.aomap,
      rt.lightmap,
      rt.fog
    ]),
    vertexShader: Nt.meshbasic_vert,
    fragmentShader: Nt.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ Ae([
      rt.common,
      rt.specularmap,
      rt.envmap,
      rt.aomap,
      rt.lightmap,
      rt.emissivemap,
      rt.bumpmap,
      rt.normalmap,
      rt.displacementmap,
      rt.fog,
      rt.lights,
      {
        emissive: { value: /* @__PURE__ */ new Vt(0) }
      }
    ]),
    vertexShader: Nt.meshlambert_vert,
    fragmentShader: Nt.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ Ae([
      rt.common,
      rt.specularmap,
      rt.envmap,
      rt.aomap,
      rt.lightmap,
      rt.emissivemap,
      rt.bumpmap,
      rt.normalmap,
      rt.displacementmap,
      rt.fog,
      rt.lights,
      {
        emissive: { value: /* @__PURE__ */ new Vt(0) },
        specular: { value: /* @__PURE__ */ new Vt(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: Nt.meshphong_vert,
    fragmentShader: Nt.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ Ae([
      rt.common,
      rt.envmap,
      rt.aomap,
      rt.lightmap,
      rt.emissivemap,
      rt.bumpmap,
      rt.normalmap,
      rt.displacementmap,
      rt.roughnessmap,
      rt.metalnessmap,
      rt.fog,
      rt.lights,
      {
        emissive: { value: /* @__PURE__ */ new Vt(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Nt.meshphysical_vert,
    fragmentShader: Nt.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ Ae([
      rt.common,
      rt.aomap,
      rt.lightmap,
      rt.emissivemap,
      rt.bumpmap,
      rt.normalmap,
      rt.displacementmap,
      rt.gradientmap,
      rt.fog,
      rt.lights,
      {
        emissive: { value: /* @__PURE__ */ new Vt(0) }
      }
    ]),
    vertexShader: Nt.meshtoon_vert,
    fragmentShader: Nt.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ Ae([
      rt.common,
      rt.bumpmap,
      rt.normalmap,
      rt.displacementmap,
      rt.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: Nt.meshmatcap_vert,
    fragmentShader: Nt.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ Ae([
      rt.points,
      rt.fog
    ]),
    vertexShader: Nt.points_vert,
    fragmentShader: Nt.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ Ae([
      rt.common,
      rt.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: Nt.linedashed_vert,
    fragmentShader: Nt.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ Ae([
      rt.common,
      rt.displacementmap
    ]),
    vertexShader: Nt.depth_vert,
    fragmentShader: Nt.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ Ae([
      rt.common,
      rt.bumpmap,
      rt.normalmap,
      rt.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Nt.meshnormal_vert,
    fragmentShader: Nt.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ Ae([
      rt.sprite,
      rt.fog
    ]),
    vertexShader: Nt.sprite_vert,
    fragmentShader: Nt.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new Dt() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: Nt.background_vert,
    fragmentShader: Nt.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new Dt() }
    },
    vertexShader: Nt.backgroundCube_vert,
    fragmentShader: Nt.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: Nt.cube_vert,
    fragmentShader: Nt.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: Nt.equirect_vert,
    fragmentShader: Nt.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ Ae([
      rt.common,
      rt.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new C() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: Nt.distanceRGBA_vert,
    fragmentShader: Nt.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ Ae([
      rt.lights,
      rt.fog,
      {
        color: { value: /* @__PURE__ */ new Vt(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Nt.shadow_vert,
    fragmentShader: Nt.shadow_frag
  }
};
$e.physical = {
  uniforms: /* @__PURE__ */ Ae([
    $e.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new Dt() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Dt() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new ft(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Dt() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new Dt() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Dt() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new Vt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new Dt() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Dt() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new Dt() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new ft() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new Dt() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new Vt(0) },
      specularColor: { value: /* @__PURE__ */ new Vt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new Dt() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new Dt() },
      anisotropyVector: { value: /* @__PURE__ */ new ft() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new Dt() }
    }
  ]),
  vertexShader: Nt.meshphysical_vert,
  fragmentShader: Nt.meshphysical_frag
};
const Zi = { r: 0, b: 0, g: 0 }, Mn = /* @__PURE__ */ new qe(), Wu = /* @__PURE__ */ new Gt();
function Xu(s, t, e, n, i, r, a) {
  const o = new Vt(0);
  let l = r === !0 ? 0 : 1, c, h, u = null, d = 0, p = null;
  function g(M) {
    let y = M.isScene === !0 ? M.background : null;
    return y && y.isTexture && (y = (M.backgroundBlurriness > 0 ? e : t).get(y)), y;
  }
  function _(M) {
    let y = !1;
    const A = g(M);
    A === null ? f(o, l) : A && A.isColor && (f(A, 1), y = !0);
    const w = s.xr.getEnvironmentBlendMode();
    w === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : w === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (s.autoClear || y) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), s.clear(s.autoClearColor, s.autoClearDepth, s.autoClearStencil));
  }
  function m(M, y) {
    const A = g(y);
    A && (A.isCubeTexture || A.mapping === 306) ? (h === void 0 && (h = new Me(
      new si(1, 1, 1),
      new on({
        name: "BackgroundCubeMaterial",
        uniforms: ei($e.backgroundCube.uniforms),
        vertexShader: $e.backgroundCube.vertexShader,
        fragmentShader: $e.backgroundCube.fragmentShader,
        side: 1,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(w, R, P) {
      this.matrixWorld.copyPosition(P.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), i.update(h)), Mn.copy(y.backgroundRotation), Mn.x *= -1, Mn.y *= -1, Mn.z *= -1, A.isCubeTexture && A.isRenderTargetTexture === !1 && (Mn.y *= -1, Mn.z *= -1), h.material.uniforms.envMap.value = A, h.material.uniforms.flipEnvMap.value = A.isCubeTexture && A.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = y.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wu.makeRotationFromEuler(Mn)), h.material.toneMapped = Yt.getTransfer(A.colorSpace) !== te, (u !== A || d !== A.version || p !== s.toneMapping) && (h.material.needsUpdate = !0, u = A, d = A.version, p = s.toneMapping), h.layers.enableAll(), M.unshift(h, h.geometry, h.material, 0, 0, null)) : A && A.isTexture && (c === void 0 && (c = new Me(
      new bi(2, 2),
      new on({
        name: "BackgroundMaterial",
        uniforms: ei($e.background.uniforms),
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
    }), i.update(c)), c.material.uniforms.t2D.value = A, c.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, c.material.toneMapped = Yt.getTransfer(A.colorSpace) !== te, A.matrixAutoUpdate === !0 && A.updateMatrix(), c.material.uniforms.uvTransform.value.copy(A.matrix), (u !== A || d !== A.version || p !== s.toneMapping) && (c.material.needsUpdate = !0, u = A, d = A.version, p = s.toneMapping), c.layers.enableAll(), M.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function f(M, y) {
    M.getRGB(Zi, ho(s)), n.buffers.color.setClear(Zi.r, Zi.g, Zi.b, y, a);
  }
  function b() {
    h !== void 0 && (h.geometry.dispose(), h.material.dispose()), c !== void 0 && (c.geometry.dispose(), c.material.dispose());
  }
  return {
    getClearColor: function() {
      return o;
    },
    setClearColor: function(M, y = 1) {
      o.set(M), l = y, f(o, l);
    },
    getClearAlpha: function() {
      return l;
    },
    setClearAlpha: function(M) {
      l = M, f(o, l);
    },
    render: _,
    addToRenderList: m,
    dispose: b
  };
}
function qu(s, t) {
  const e = s.getParameter(s.MAX_VERTEX_ATTRIBS), n = {}, i = d(null);
  let r = i, a = !1;
  function o(S, L, B, F, H) {
    let q = !1;
    const k = u(F, B, L);
    r !== k && (r = k, c(r.object)), q = p(S, F, B, H), q && g(S, F, B, H), H !== null && t.update(H, s.ELEMENT_ARRAY_BUFFER), (q || a) && (a = !1, y(S, L, B, F), H !== null && s.bindBuffer(s.ELEMENT_ARRAY_BUFFER, t.get(H).buffer));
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
  function u(S, L, B) {
    const F = B.wireframe === !0;
    let H = n[S.id];
    H === void 0 && (H = {}, n[S.id] = H);
    let q = H[L.id];
    q === void 0 && (q = {}, H[L.id] = q);
    let k = q[F];
    return k === void 0 && (k = d(l()), q[F] = k), k;
  }
  function d(S) {
    const L = [], B = [], F = [];
    for (let H = 0; H < e; H++)
      L[H] = 0, B[H] = 0, F[H] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: L,
      enabledAttributes: B,
      attributeDivisors: F,
      object: S,
      attributes: {},
      index: null
    };
  }
  function p(S, L, B, F) {
    const H = r.attributes, q = L.attributes;
    let k = 0;
    const $ = B.getAttributes();
    for (const z in $)
      if ($[z].location >= 0) {
        const j = H[z];
        let mt = q[z];
        if (mt === void 0 && (z === "instanceMatrix" && S.instanceMatrix && (mt = S.instanceMatrix), z === "instanceColor" && S.instanceColor && (mt = S.instanceColor)), j === void 0 || j.attribute !== mt || mt && j.data !== mt.data) return !0;
        k++;
      }
    return r.attributesNum !== k || r.index !== F;
  }
  function g(S, L, B, F) {
    const H = {}, q = L.attributes;
    let k = 0;
    const $ = B.getAttributes();
    for (const z in $)
      if ($[z].location >= 0) {
        let j = q[z];
        j === void 0 && (z === "instanceMatrix" && S.instanceMatrix && (j = S.instanceMatrix), z === "instanceColor" && S.instanceColor && (j = S.instanceColor));
        const mt = {};
        mt.attribute = j, j && j.data && (mt.data = j.data), H[z] = mt, k++;
      }
    r.attributes = H, r.attributesNum = k, r.index = F;
  }
  function _() {
    const S = r.newAttributes;
    for (let L = 0, B = S.length; L < B; L++)
      S[L] = 0;
  }
  function m(S) {
    f(S, 0);
  }
  function f(S, L) {
    const B = r.newAttributes, F = r.enabledAttributes, H = r.attributeDivisors;
    B[S] = 1, F[S] === 0 && (s.enableVertexAttribArray(S), F[S] = 1), H[S] !== L && (s.vertexAttribDivisor(S, L), H[S] = L);
  }
  function b() {
    const S = r.newAttributes, L = r.enabledAttributes;
    for (let B = 0, F = L.length; B < F; B++)
      L[B] !== S[B] && (s.disableVertexAttribArray(B), L[B] = 0);
  }
  function M(S, L, B, F, H, q, k) {
    k === !0 ? s.vertexAttribIPointer(S, L, B, H, q) : s.vertexAttribPointer(S, L, B, F, H, q);
  }
  function y(S, L, B, F) {
    _();
    const H = F.attributes, q = B.getAttributes(), k = L.defaultAttributeValues;
    for (const $ in q) {
      const z = q[$];
      if (z.location >= 0) {
        let nt = H[$];
        if (nt === void 0 && ($ === "instanceMatrix" && S.instanceMatrix && (nt = S.instanceMatrix), $ === "instanceColor" && S.instanceColor && (nt = S.instanceColor)), nt !== void 0) {
          const j = nt.normalized, mt = nt.itemSize, At = t.get(nt);
          if (At === void 0) continue;
          const Ht = At.buffer, X = At.type, et = At.bytesPerElement, dt = X === s.INT || X === s.UNSIGNED_INT || nt.gpuType === 1013;
          if (nt.isInterleavedBufferAttribute) {
            const it = nt.data, Mt = it.stride, Tt = nt.offset;
            if (it.isInstancedInterleavedBuffer) {
              for (let Lt = 0; Lt < z.locationSize; Lt++)
                f(z.location + Lt, it.meshPerAttribute);
              S.isInstancedMesh !== !0 && F._maxInstanceCount === void 0 && (F._maxInstanceCount = it.meshPerAttribute * it.count);
            } else
              for (let Lt = 0; Lt < z.locationSize; Lt++)
                m(z.location + Lt);
            s.bindBuffer(s.ARRAY_BUFFER, Ht);
            for (let Lt = 0; Lt < z.locationSize; Lt++)
              M(
                z.location + Lt,
                mt / z.locationSize,
                X,
                j,
                Mt * et,
                (Tt + mt / z.locationSize * Lt) * et,
                dt
              );
          } else {
            if (nt.isInstancedBufferAttribute) {
              for (let it = 0; it < z.locationSize; it++)
                f(z.location + it, nt.meshPerAttribute);
              S.isInstancedMesh !== !0 && F._maxInstanceCount === void 0 && (F._maxInstanceCount = nt.meshPerAttribute * nt.count);
            } else
              for (let it = 0; it < z.locationSize; it++)
                m(z.location + it);
            s.bindBuffer(s.ARRAY_BUFFER, Ht);
            for (let it = 0; it < z.locationSize; it++)
              M(
                z.location + it,
                mt / z.locationSize,
                X,
                j,
                mt * et,
                mt / z.locationSize * it * et,
                dt
              );
          }
        } else if (k !== void 0) {
          const j = k[$];
          if (j !== void 0)
            switch (j.length) {
              case 2:
                s.vertexAttrib2fv(z.location, j);
                break;
              case 3:
                s.vertexAttrib3fv(z.location, j);
                break;
              case 4:
                s.vertexAttrib4fv(z.location, j);
                break;
              default:
                s.vertexAttrib1fv(z.location, j);
            }
        }
      }
    }
    b();
  }
  function A() {
    P();
    for (const S in n) {
      const L = n[S];
      for (const B in L) {
        const F = L[B];
        for (const H in F)
          h(F[H].object), delete F[H];
        delete L[B];
      }
      delete n[S];
    }
  }
  function w(S) {
    if (n[S.id] === void 0) return;
    const L = n[S.id];
    for (const B in L) {
      const F = L[B];
      for (const H in F)
        h(F[H].object), delete F[H];
      delete L[B];
    }
    delete n[S.id];
  }
  function R(S) {
    for (const L in n) {
      const B = n[L];
      if (B[S.id] === void 0) continue;
      const F = B[S.id];
      for (const H in F)
        h(F[H].object), delete F[H];
      delete B[S.id];
    }
  }
  function P() {
    v(), a = !0, r !== i && (r = i, c(r.object));
  }
  function v() {
    i.geometry = null, i.program = null, i.wireframe = !1;
  }
  return {
    setup: o,
    reset: P,
    resetDefaultState: v,
    dispose: A,
    releaseStatesOfGeometry: w,
    releaseStatesOfProgram: R,
    initAttributes: _,
    enableAttribute: m,
    disableUnusedAttributes: b
  };
}
function Yu(s, t, e) {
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
    let p = 0;
    for (let g = 0; g < u; g++)
      p += h[g];
    e.update(p, n, 1);
  }
  function l(c, h, u, d) {
    if (u === 0) return;
    const p = t.get("WEBGL_multi_draw");
    if (p === null)
      for (let g = 0; g < c.length; g++)
        a(c[g], h[g], d[g]);
    else {
      p.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, d, 0, u);
      let g = 0;
      for (let _ = 0; _ < u; _++)
        g += h[_] * d[_];
      e.update(g, n, 1);
    }
  }
  this.setMode = i, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = l;
}
function $u(s, t, e, n) {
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
  const u = e.logarithmicDepthBuffer === !0, d = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), p = s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS), g = s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS), _ = s.getParameter(s.MAX_TEXTURE_SIZE), m = s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE), f = s.getParameter(s.MAX_VERTEX_ATTRIBS), b = s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS), M = s.getParameter(s.MAX_VARYING_VECTORS), y = s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS), A = g > 0, w = s.getParameter(s.MAX_SAMPLES);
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
    maxTextures: p,
    maxVertexTextures: g,
    maxTextureSize: _,
    maxCubemapSize: m,
    maxAttributes: f,
    maxVertexUniforms: b,
    maxVaryings: M,
    maxFragmentUniforms: y,
    vertexTextures: A,
    maxSamples: w
  };
}
function Ku(s) {
  const t = this;
  let e = null, n = 0, i = !1, r = !1;
  const a = new Tn(), o = new Dt(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, d) {
    const p = u.length !== 0 || d || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || i;
    return i = d, n = u.length, p;
  }, this.beginShadows = function() {
    r = !0, h(null);
  }, this.endShadows = function() {
    r = !1;
  }, this.setGlobalState = function(u, d) {
    e = h(u, d, 0);
  }, this.setState = function(u, d, p) {
    const g = u.clippingPlanes, _ = u.clipIntersection, m = u.clipShadows, f = s.get(u);
    if (!i || g === null || g.length === 0 || r && !m)
      r ? h(null) : c();
    else {
      const b = r ? 0 : n, M = b * 4;
      let y = f.clippingState || null;
      l.value = y, y = h(g, d, M, p);
      for (let A = 0; A !== M; ++A)
        y[A] = e[A];
      f.clippingState = y, this.numIntersection = _ ? this.numPlanes : 0, this.numPlanes += b;
    }
  };
  function c() {
    l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, d, p, g) {
    const _ = u !== null ? u.length : 0;
    let m = null;
    if (_ !== 0) {
      if (m = l.value, g !== !0 || m === null) {
        const f = p + _ * 4, b = d.matrixWorldInverse;
        o.getNormalMatrix(b), (m === null || m.length < f) && (m = new Float32Array(f));
        for (let M = 0, y = p; M !== _; ++M, y += 4)
          a.copy(u[M]).applyMatrix4(b, o), a.normal.toArray(m, y), m[y + 3] = a.constant;
      }
      l.value = m, l.needsUpdate = !0;
    }
    return t.numPlanes = _, t.numIntersection = 0, m;
  }
}
function Zu(s) {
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
            const c = new Fl(l.height);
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
const jn = 4, ua = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], An = 20, zs = /* @__PURE__ */ new bo(), da = /* @__PURE__ */ new Vt();
let Gs = null, Vs = 0, Hs = 0, Ws = !1;
const wn = (1 + Math.sqrt(5)) / 2, Yn = 1 / wn, fa = [
  /* @__PURE__ */ new C(-wn, Yn, 0),
  /* @__PURE__ */ new C(wn, Yn, 0),
  /* @__PURE__ */ new C(-Yn, 0, wn),
  /* @__PURE__ */ new C(Yn, 0, wn),
  /* @__PURE__ */ new C(0, wn, -Yn),
  /* @__PURE__ */ new C(0, wn, Yn),
  /* @__PURE__ */ new C(-1, 1, -1),
  /* @__PURE__ */ new C(1, 1, -1),
  /* @__PURE__ */ new C(-1, 1, 1),
  /* @__PURE__ */ new C(1, 1, 1)
];
class pa {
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
    Gs = this._renderer.getRenderTarget(), Vs = this._renderer.getActiveCubeFace(), Hs = this._renderer.getActiveMipmapLevel(), Ws = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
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
    this._cubemapMaterial === null && (this._cubemapMaterial = _a(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = ga(), this._compileMaterial(this._equirectMaterial));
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
    this._renderer.setRenderTarget(Gs, Vs, Hs), this._renderer.xr.enabled = Ws, t.scissorTest = !1, Ji(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === 301 || t.mapping === 302 ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), Gs = this._renderer.getRenderTarget(), Vs = this._renderer.getActiveCubeFace(), Hs = this._renderer.getActiveMipmapLevel(), Ws = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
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
      colorSpace: ti,
      depthBuffer: !1
    }, i = ma(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = ma(t, e, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = Ju(r)), this._blurMaterial = ju(r, t, e);
    }
    return i;
  }
  _compileMaterial(t) {
    const e = new Me(this._lodPlanes[0], t);
    this._renderer.compile(e, zs);
  }
  _sceneToCubeUV(t, e, n, i) {
    const o = new Pe(90, 1, e, n), l = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, d = h.toneMapping;
    h.getClearColor(da), h.toneMapping = 0, h.autoClear = !1;
    const p = new Ei({
      name: "PMREM.Background",
      side: 1,
      depthWrite: !1,
      depthTest: !1
    }), g = new Me(new si(), p);
    let _ = !1;
    const m = t.background;
    m ? m.isColor && (p.color.copy(m), t.background = null, _ = !0) : (p.color.copy(da), _ = !0);
    for (let f = 0; f < 6; f++) {
      const b = f % 3;
      b === 0 ? (o.up.set(0, l[f], 0), o.lookAt(c[f], 0, 0)) : b === 1 ? (o.up.set(0, 0, l[f]), o.lookAt(0, c[f], 0)) : (o.up.set(0, l[f], 0), o.lookAt(0, 0, c[f]));
      const M = this._cubeSize;
      Ji(i, b * M, f > 2 ? M : 0, M, M), h.setRenderTarget(i), _ && h.render(g, o), h.render(t, o);
    }
    g.geometry.dispose(), g.material.dispose(), h.toneMapping = d, h.autoClear = u, t.background = m;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, i = t.mapping === 301 || t.mapping === 302;
    i ? (this._cubemapMaterial === null && (this._cubemapMaterial = _a()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = ga());
    const r = i ? this._cubemapMaterial : this._equirectMaterial, a = new Me(this._lodPlanes[0], r), o = r.uniforms;
    o.envMap.value = t;
    const l = this._cubeSize;
    Ji(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(a, zs);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    const i = this._lodPlanes.length;
    for (let r = 1; r < i; r++) {
      const a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = fa[(i - r - 1) % fa.length];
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
    const h = 3, u = new Me(this._lodPlanes[i], c), d = c.uniforms, p = this._sizeLods[n] - 1, g = isFinite(r) ? Math.PI / (2 * p) : 2 * Math.PI / (2 * An - 1), _ = r / g, m = isFinite(r) ? 1 + Math.floor(h * _) : An;
    m > An && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${An}`);
    const f = [];
    let b = 0;
    for (let R = 0; R < An; ++R) {
      const P = R / _, v = Math.exp(-P * P / 2);
      f.push(v), R === 0 ? b += v : R < m && (b += 2 * v);
    }
    for (let R = 0; R < f.length; R++)
      f[R] = f[R] / b;
    d.envMap.value = t.texture, d.samples.value = m, d.weights.value = f, d.latitudinal.value = a === "latitudinal", o && (d.poleAxis.value = o);
    const { _lodMax: M } = this;
    d.dTheta.value = g, d.mipInt.value = M - n;
    const y = this._sizeLods[i], A = 3 * y * (i > M - jn ? i - M + jn : 0), w = 4 * (this._cubeSize - y);
    Ji(e, A, w, 3 * y, 2 * y), l.setRenderTarget(e), l.render(u, zs);
  }
}
function Ju(s) {
  const t = [], e = [], n = [];
  let i = s;
  const r = s - jn + 1 + ua.length;
  for (let a = 0; a < r; a++) {
    const o = Math.pow(2, i);
    e.push(o);
    let l = 1 / o;
    a > s - jn ? l = ua[a - s + jn - 1] : a === 0 && (l = 0), n.push(l);
    const c = 1 / (o - 2), h = -c, u = 1 + c, d = [h, h, u, h, u, u, h, h, u, u, h, u], p = 6, g = 6, _ = 3, m = 2, f = 1, b = new Float32Array(_ * g * p), M = new Float32Array(m * g * p), y = new Float32Array(f * g * p);
    for (let w = 0; w < p; w++) {
      const R = w % 3 * 2 / 3 - 1, P = w > 2 ? 0 : -1, v = [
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
      b.set(v, _ * g * w), M.set(d, m * g * w);
      const S = [w, w, w, w, w, w];
      y.set(S, f * g * w);
    }
    const A = new Ye();
    A.setAttribute("position", new Xe(b, _)), A.setAttribute("uv", new Xe(M, m)), A.setAttribute("faceIndex", new Xe(y, f)), t.push(A), i > jn && i--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function ma(s, t, e) {
  const n = new Rn(s, t, e);
  return n.texture.mapping = 306, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function Ji(s, t, e, n, i) {
  s.viewport.set(t, e, n, i), s.scissor.set(t, e, n, i);
}
function ju(s, t, e) {
  const n = new Float32Array(An), i = new C(0, 1, 0);
  return new on({
    name: "SphericalGaussianBlur",
    defines: {
      n: An,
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
    vertexShader: yr(),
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
function ga() {
  return new on({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: yr(),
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
function _a() {
  return new on({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: yr(),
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
function yr() {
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
function Qu(s) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(o) {
    if (o && o.isTexture) {
      const l = o.mapping, c = l === 303 || l === 304, h = l === 301 || l === 302;
      if (c || h) {
        let u = t.get(o);
        const d = u !== void 0 ? u.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== d)
          return e === null && (e = new pa(s)), u = c ? e.fromEquirectangular(o, u) : e.fromCubemap(o, u), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), u.texture;
        if (u !== void 0)
          return u.texture;
        {
          const p = o.image;
          return c && p && p.height > 0 || h && p && i(p) ? (e === null && (e = new pa(s)), u = c ? e.fromEquirectangular(o) : e.fromCubemap(o), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), o.addEventListener("dispose", r), u.texture) : null;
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
function td(s) {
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
      return i === null && Jn("THREE.WebGLRenderer: " + n + " extension not supported."), i;
    }
  };
}
function ed(s, t, e, n) {
  const i = {}, r = /* @__PURE__ */ new WeakMap();
  function a(u) {
    const d = u.target;
    d.index !== null && t.remove(d.index);
    for (const g in d.attributes)
      t.remove(d.attributes[g]);
    d.removeEventListener("dispose", a), delete i[d.id];
    const p = r.get(d);
    p && (t.remove(p), r.delete(d)), n.releaseStatesOfGeometry(d), d.isInstancedBufferGeometry === !0 && delete d._maxInstanceCount, e.memory.geometries--;
  }
  function o(u, d) {
    return i[d.id] === !0 || (d.addEventListener("dispose", a), i[d.id] = !0, e.memory.geometries++), d;
  }
  function l(u) {
    const d = u.attributes;
    for (const p in d)
      t.update(d[p], s.ARRAY_BUFFER);
  }
  function c(u) {
    const d = [], p = u.index, g = u.attributes.position;
    let _ = 0;
    if (p !== null) {
      const b = p.array;
      _ = p.version;
      for (let M = 0, y = b.length; M < y; M += 3) {
        const A = b[M + 0], w = b[M + 1], R = b[M + 2];
        d.push(A, w, w, R, R, A);
      }
    } else if (g !== void 0) {
      const b = g.array;
      _ = g.version;
      for (let M = 0, y = b.length / 3 - 1; M < y; M += 3) {
        const A = M + 0, w = M + 1, R = M + 2;
        d.push(A, w, w, R, R, A);
      }
    } else
      return;
    const m = new (ro(d) ? co : ur)(d, 1);
    m.version = _;
    const f = r.get(u);
    f && t.remove(f), r.set(u, m);
  }
  function h(u) {
    const d = r.get(u);
    if (d) {
      const p = u.index;
      p !== null && d.version < p.version && c(u);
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
function nd(s, t, e) {
  let n;
  function i(d) {
    n = d;
  }
  let r, a;
  function o(d) {
    r = d.type, a = d.bytesPerElement;
  }
  function l(d, p) {
    s.drawElements(n, p, r, d * a), e.update(p, n, 1);
  }
  function c(d, p, g) {
    g !== 0 && (s.drawElementsInstanced(n, p, r, d * a, g), e.update(p, n, g));
  }
  function h(d, p, g) {
    if (g === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, p, 0, r, d, 0, g);
    let m = 0;
    for (let f = 0; f < g; f++)
      m += p[f];
    e.update(m, n, 1);
  }
  function u(d, p, g, _) {
    if (g === 0) return;
    const m = t.get("WEBGL_multi_draw");
    if (m === null)
      for (let f = 0; f < d.length; f++)
        c(d[f] / a, p[f], _[f]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, p, 0, r, d, 0, _, 0, g);
      let f = 0;
      for (let b = 0; b < g; b++)
        f += p[b] * _[b];
      e.update(f, n, 1);
    }
  }
  this.setMode = i, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function id(s) {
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
function sd(s, t, e) {
  const n = /* @__PURE__ */ new WeakMap(), i = new $t();
  function r(a, o, l) {
    const c = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = h !== void 0 ? h.length : 0;
    let d = n.get(o);
    if (d === void 0 || d.count !== u) {
      let v = function() {
        R.dispose(), n.delete(o), o.removeEventListener("dispose", v);
      };
      d !== void 0 && d.texture.dispose();
      const p = o.morphAttributes.position !== void 0, g = o.morphAttributes.normal !== void 0, _ = o.morphAttributes.color !== void 0, m = o.morphAttributes.position || [], f = o.morphAttributes.normal || [], b = o.morphAttributes.color || [];
      let M = 0;
      p === !0 && (M = 1), g === !0 && (M = 2), _ === !0 && (M = 3);
      let y = o.attributes.position.count * M, A = 1;
      y > t.maxTextureSize && (A = Math.ceil(y / t.maxTextureSize), y = t.maxTextureSize);
      const w = new Float32Array(y * A * 4 * u), R = new oo(w, y, A, u);
      R.type = 1015, R.needsUpdate = !0;
      const P = M * 4;
      for (let S = 0; S < u; S++) {
        const L = m[S], B = f[S], F = b[S], H = y * A * 4 * S;
        for (let q = 0; q < L.count; q++) {
          const k = q * P;
          p === !0 && (i.fromBufferAttribute(L, q), w[H + k + 0] = i.x, w[H + k + 1] = i.y, w[H + k + 2] = i.z, w[H + k + 3] = 0), g === !0 && (i.fromBufferAttribute(B, q), w[H + k + 4] = i.x, w[H + k + 5] = i.y, w[H + k + 6] = i.z, w[H + k + 7] = 0), _ === !0 && (i.fromBufferAttribute(F, q), w[H + k + 8] = i.x, w[H + k + 9] = i.y, w[H + k + 10] = i.z, w[H + k + 11] = F.itemSize === 4 ? i.w : 1);
        }
      }
      d = {
        count: u,
        texture: R,
        size: new ft(y, A)
      }, n.set(o, d), o.addEventListener("dispose", v);
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null)
      l.getUniforms().setValue(s, "morphTexture", a.morphTexture, e);
    else {
      let p = 0;
      for (let _ = 0; _ < c.length; _++)
        p += c[_];
      const g = o.morphTargetsRelative ? 1 : 1 - p;
      l.getUniforms().setValue(s, "morphTargetBaseInfluence", g), l.getUniforms().setValue(s, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(s, "morphTargetsTexture", d.texture, e), l.getUniforms().setValue(s, "morphTargetsTextureSize", d.size);
  }
  return {
    update: r
  };
}
function rd(s, t, e, n) {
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
const Ro = /* @__PURE__ */ new Ee(), va = /* @__PURE__ */ new _o(1, 1), Co = /* @__PURE__ */ new oo(), Po = /* @__PURE__ */ new Sl(), Lo = /* @__PURE__ */ new fo(), xa = [], Sa = [], ya = new Float32Array(16), Ma = new Float32Array(9), Ea = new Float32Array(4);
function ri(s, t, e) {
  const n = s[0];
  if (n <= 0 || n > 0) return s;
  const i = t * e;
  let r = xa[i];
  if (r === void 0 && (r = new Float32Array(i), xa[i] = r), t !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== t; ++a)
      o += e, s[a].toArray(r, o);
  }
  return r;
}
function ue(s, t) {
  if (s.length !== t.length) return !1;
  for (let e = 0, n = s.length; e < n; e++)
    if (s[e] !== t[e]) return !1;
  return !0;
}
function de(s, t) {
  for (let e = 0, n = t.length; e < n; e++)
    s[e] = t[e];
}
function cs(s, t) {
  let e = Sa[t];
  e === void 0 && (e = new Int32Array(t), Sa[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = s.allocateTextureUnit();
  return e;
}
function ad(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1f(this.addr, t), e[0] = t);
}
function od(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ue(e, t)) return;
    s.uniform2fv(this.addr, t), de(e, t);
  }
}
function ld(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (s.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (ue(e, t)) return;
    s.uniform3fv(this.addr, t), de(e, t);
  }
}
function cd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ue(e, t)) return;
    s.uniform4fv(this.addr, t), de(e, t);
  }
}
function hd(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ue(e, t)) return;
    s.uniformMatrix2fv(this.addr, !1, t), de(e, t);
  } else {
    if (ue(e, n)) return;
    Ea.set(n), s.uniformMatrix2fv(this.addr, !1, Ea), de(e, n);
  }
}
function ud(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ue(e, t)) return;
    s.uniformMatrix3fv(this.addr, !1, t), de(e, t);
  } else {
    if (ue(e, n)) return;
    Ma.set(n), s.uniformMatrix3fv(this.addr, !1, Ma), de(e, n);
  }
}
function dd(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ue(e, t)) return;
    s.uniformMatrix4fv(this.addr, !1, t), de(e, t);
  } else {
    if (ue(e, n)) return;
    ya.set(n), s.uniformMatrix4fv(this.addr, !1, ya), de(e, n);
  }
}
function fd(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1i(this.addr, t), e[0] = t);
}
function pd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ue(e, t)) return;
    s.uniform2iv(this.addr, t), de(e, t);
  }
}
function md(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (ue(e, t)) return;
    s.uniform3iv(this.addr, t), de(e, t);
  }
}
function gd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ue(e, t)) return;
    s.uniform4iv(this.addr, t), de(e, t);
  }
}
function _d(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1ui(this.addr, t), e[0] = t);
}
function vd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ue(e, t)) return;
    s.uniform2uiv(this.addr, t), de(e, t);
  }
}
function xd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (ue(e, t)) return;
    s.uniform3uiv(this.addr, t), de(e, t);
  }
}
function Sd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ue(e, t)) return;
    s.uniform4uiv(this.addr, t), de(e, t);
  }
}
function yd(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i);
  let r;
  this.type === s.SAMPLER_2D_SHADOW ? (va.compareFunction = 515, r = va) : r = Ro, e.setTexture2D(t || r, i);
}
function Md(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTexture3D(t || Po, i);
}
function Ed(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTextureCube(t || Lo, i);
}
function bd(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTexture2DArray(t || Co, i);
}
function Td(s) {
  switch (s) {
    case 5126:
      return ad;
    // FLOAT
    case 35664:
      return od;
    // _VEC2
    case 35665:
      return ld;
    // _VEC3
    case 35666:
      return cd;
    // _VEC4
    case 35674:
      return hd;
    // _MAT2
    case 35675:
      return ud;
    // _MAT3
    case 35676:
      return dd;
    // _MAT4
    case 5124:
    case 35670:
      return fd;
    // INT, BOOL
    case 35667:
    case 35671:
      return pd;
    // _VEC2
    case 35668:
    case 35672:
      return md;
    // _VEC3
    case 35669:
    case 35673:
      return gd;
    // _VEC4
    case 5125:
      return _d;
    // UINT
    case 36294:
      return vd;
    // _VEC2
    case 36295:
      return xd;
    // _VEC3
    case 36296:
      return Sd;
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
      return yd;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Md;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Ed;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return bd;
  }
}
function wd(s, t) {
  s.uniform1fv(this.addr, t);
}
function Ad(s, t) {
  const e = ri(t, this.size, 2);
  s.uniform2fv(this.addr, e);
}
function Rd(s, t) {
  const e = ri(t, this.size, 3);
  s.uniform3fv(this.addr, e);
}
function Cd(s, t) {
  const e = ri(t, this.size, 4);
  s.uniform4fv(this.addr, e);
}
function Pd(s, t) {
  const e = ri(t, this.size, 4);
  s.uniformMatrix2fv(this.addr, !1, e);
}
function Ld(s, t) {
  const e = ri(t, this.size, 9);
  s.uniformMatrix3fv(this.addr, !1, e);
}
function Id(s, t) {
  const e = ri(t, this.size, 16);
  s.uniformMatrix4fv(this.addr, !1, e);
}
function Dd(s, t) {
  s.uniform1iv(this.addr, t);
}
function Ud(s, t) {
  s.uniform2iv(this.addr, t);
}
function Nd(s, t) {
  s.uniform3iv(this.addr, t);
}
function Fd(s, t) {
  s.uniform4iv(this.addr, t);
}
function Od(s, t) {
  s.uniform1uiv(this.addr, t);
}
function Bd(s, t) {
  s.uniform2uiv(this.addr, t);
}
function kd(s, t) {
  s.uniform3uiv(this.addr, t);
}
function zd(s, t) {
  s.uniform4uiv(this.addr, t);
}
function Gd(s, t, e) {
  const n = this.cache, i = t.length, r = cs(e, i);
  ue(n, r) || (s.uniform1iv(this.addr, r), de(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture2D(t[a] || Ro, r[a]);
}
function Vd(s, t, e) {
  const n = this.cache, i = t.length, r = cs(e, i);
  ue(n, r) || (s.uniform1iv(this.addr, r), de(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture3D(t[a] || Po, r[a]);
}
function Hd(s, t, e) {
  const n = this.cache, i = t.length, r = cs(e, i);
  ue(n, r) || (s.uniform1iv(this.addr, r), de(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTextureCube(t[a] || Lo, r[a]);
}
function Wd(s, t, e) {
  const n = this.cache, i = t.length, r = cs(e, i);
  ue(n, r) || (s.uniform1iv(this.addr, r), de(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture2DArray(t[a] || Co, r[a]);
}
function Xd(s) {
  switch (s) {
    case 5126:
      return wd;
    // FLOAT
    case 35664:
      return Ad;
    // _VEC2
    case 35665:
      return Rd;
    // _VEC3
    case 35666:
      return Cd;
    // _VEC4
    case 35674:
      return Pd;
    // _MAT2
    case 35675:
      return Ld;
    // _MAT3
    case 35676:
      return Id;
    // _MAT4
    case 5124:
    case 35670:
      return Dd;
    // INT, BOOL
    case 35667:
    case 35671:
      return Ud;
    // _VEC2
    case 35668:
    case 35672:
      return Nd;
    // _VEC3
    case 35669:
    case 35673:
      return Fd;
    // _VEC4
    case 5125:
      return Od;
    // UINT
    case 36294:
      return Bd;
    // _VEC2
    case 36295:
      return kd;
    // _VEC3
    case 36296:
      return zd;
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
      return Gd;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Vd;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Hd;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Wd;
  }
}
class qd {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = Td(e.type);
  }
}
class Yd {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = Xd(e.type);
  }
}
class $d {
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
const Xs = /(\w+)(\])?(\[|\.)?/g;
function ba(s, t) {
  s.seq.push(t), s.map[t.id] = t;
}
function Kd(s, t, e) {
  const n = s.name, i = n.length;
  for (Xs.lastIndex = 0; ; ) {
    const r = Xs.exec(n), a = Xs.lastIndex;
    let o = r[1];
    const l = r[2] === "]", c = r[3];
    if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === i) {
      ba(e, c === void 0 ? new qd(o, s, t) : new Yd(o, s, t));
      break;
    } else {
      let u = e.map[o];
      u === void 0 && (u = new $d(o), ba(e, u)), e = u;
    }
  }
}
class ts {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; ++i) {
      const r = t.getActiveUniform(e, i), a = t.getUniformLocation(e, r.name);
      Kd(r, a, this);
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
function Ta(s, t, e) {
  const n = s.createShader(t);
  return s.shaderSource(n, e), s.compileShader(n), n;
}
const Zd = 37297;
let Jd = 0;
function jd(s, t) {
  const e = s.split(`
`), n = [], i = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let a = i; a < r; a++) {
    const o = a + 1;
    n.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
  }
  return n.join(`
`);
}
const wa = /* @__PURE__ */ new Dt();
function Qd(s) {
  Yt._getMatrix(wa, Yt.workingColorSpace, s);
  const t = `mat3( ${wa.elements.map((e) => e.toFixed(4))} )`;
  switch (Yt.getTransfer(s)) {
    case is:
      return [t, "LinearTransferOETF"];
    case te:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", s), [t, "LinearTransferOETF"];
  }
}
function Aa(s, t, e) {
  const n = s.getShaderParameter(t, s.COMPILE_STATUS), i = s.getShaderInfoLog(t).trim();
  if (n && i === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(i);
  if (r) {
    const a = parseInt(r[1]);
    return e.toUpperCase() + `

` + i + `

` + jd(s.getShaderSource(t), a);
  } else
    return i;
}
function tf(s, t) {
  const e = Qd(t);
  return [
    `vec4 ${s}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function ef(s, t) {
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
const ji = /* @__PURE__ */ new C();
function nf() {
  Yt.getLuminanceCoefficients(ji);
  const s = ji.x.toFixed(4), t = ji.y.toFixed(4), e = ji.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function sf(s) {
  return [
    s.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    s.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(mi).join(`
`);
}
function rf(s) {
  const t = [];
  for (const e in s) {
    const n = s[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function af(s, t) {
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
function mi(s) {
  return s !== "";
}
function Ra(s, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return s.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function Ca(s, t) {
  return s.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const of = /^[ \t]*#include +<([\w\d./]+)>/gm;
function or(s) {
  return s.replace(of, cf);
}
const lf = /* @__PURE__ */ new Map();
function cf(s, t) {
  let e = Nt[t];
  if (e === void 0) {
    const n = lf.get(t);
    if (n !== void 0)
      e = Nt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return or(e);
}
const hf = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Pa(s) {
  return s.replace(hf, uf);
}
function uf(s, t, e, n) {
  let i = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    i += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return i;
}
function La(s) {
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
function df(s) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return s.shadowMapType === 1 ? t = "SHADOWMAP_TYPE_PCF" : s.shadowMapType === 2 ? t = "SHADOWMAP_TYPE_PCF_SOFT" : s.shadowMapType === 3 && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function ff(s) {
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
function pf(s) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (s.envMap)
    switch (s.envMapMode) {
      case 302:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function mf(s) {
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
function gf(s) {
  const t = s.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function _f(s, t, e, n) {
  const i = s.getContext(), r = e.defines;
  let a = e.vertexShader, o = e.fragmentShader;
  const l = df(e), c = ff(e), h = pf(e), u = mf(e), d = gf(e), p = sf(e), g = rf(r), _ = i.createProgram();
  let m, f, b = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (m = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g
  ].filter(mi).join(`
`), m.length > 0 && (m += `
`), f = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g
  ].filter(mi).join(`
`), f.length > 0 && (f += `
`)) : (m = [
    La(e),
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
  ].filter(mi).join(`
`), f = [
    La(e),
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
    e.toneMapping !== 0 ? Nt.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== 0 ? ef("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    Nt.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    tf("linearToOutputTexel", e.outputColorSpace),
    nf(),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(mi).join(`
`)), a = or(a), a = Ra(a, e), a = Ca(a, e), o = or(o), o = Ra(o, e), o = Ca(o, e), a = Pa(a), o = Pa(o), e.isRawShaderMaterial !== !0 && (b = `#version 300 es
`, m = [
    p,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + m, f = [
    "#define varying in",
    e.glslVersion === Pr ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === Pr ? "" : "#define gl_FragColor pc_fragColor",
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
` + f);
  const M = b + m + a, y = b + f + o, A = Ta(i, i.VERTEX_SHADER, M), w = Ta(i, i.FRAGMENT_SHADER, y);
  i.attachShader(_, A), i.attachShader(_, w), e.index0AttributeName !== void 0 ? i.bindAttribLocation(_, 0, e.index0AttributeName) : e.morphTargets === !0 && i.bindAttribLocation(_, 0, "position"), i.linkProgram(_);
  function R(L) {
    if (s.debug.checkShaderErrors) {
      const B = i.getProgramInfoLog(_).trim(), F = i.getShaderInfoLog(A).trim(), H = i.getShaderInfoLog(w).trim();
      let q = !0, k = !0;
      if (i.getProgramParameter(_, i.LINK_STATUS) === !1)
        if (q = !1, typeof s.debug.onShaderError == "function")
          s.debug.onShaderError(i, _, A, w);
        else {
          const $ = Aa(i, A, "vertex"), z = Aa(i, w, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(_, i.VALIDATE_STATUS) + `

Material Name: ` + L.name + `
Material Type: ` + L.type + `

Program Info Log: ` + B + `
` + $ + `
` + z
          );
        }
      else B !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", B) : (F === "" || H === "") && (k = !1);
      k && (L.diagnostics = {
        runnable: q,
        programLog: B,
        vertexShader: {
          log: F,
          prefix: m
        },
        fragmentShader: {
          log: H,
          prefix: f
        }
      });
    }
    i.deleteShader(A), i.deleteShader(w), P = new ts(i, _), v = af(i, _);
  }
  let P;
  this.getUniforms = function() {
    return P === void 0 && R(this), P;
  };
  let v;
  this.getAttributes = function() {
    return v === void 0 && R(this), v;
  };
  let S = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return S === !1 && (S = i.getProgramParameter(_, Zd)), S;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), i.deleteProgram(_), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = Jd++, this.cacheKey = t, this.usedTimes = 1, this.program = _, this.vertexShader = A, this.fragmentShader = w, this;
}
let vf = 0;
class xf {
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
    return n === void 0 && (n = new Sf(t), e.set(t, n)), n;
  }
}
class Sf {
  constructor(t) {
    this.id = vf++, this.code = t, this.usedTimes = 0;
  }
}
function yf(s, t, e, n, i, r, a) {
  const o = new hr(), l = new xf(), c = /* @__PURE__ */ new Set(), h = [], u = i.logarithmicDepthBuffer, d = i.vertexTextures;
  let p = i.precision;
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
  function _(v) {
    return c.add(v), v === 0 ? "uv" : `uv${v}`;
  }
  function m(v, S, L, B, F) {
    const H = B.fog, q = F.geometry, k = v.isMeshStandardMaterial ? B.environment : null, $ = (v.isMeshStandardMaterial ? e : t).get(v.envMap || k), z = $ && $.mapping === 306 ? $.image.height : null, nt = g[v.type];
    v.precision !== null && (p = i.getMaxPrecision(v.precision), p !== v.precision && console.warn("THREE.WebGLProgram.getParameters:", v.precision, "not supported, using", p, "instead."));
    const j = q.morphAttributes.position || q.morphAttributes.normal || q.morphAttributes.color, mt = j !== void 0 ? j.length : 0;
    let At = 0;
    q.morphAttributes.position !== void 0 && (At = 1), q.morphAttributes.normal !== void 0 && (At = 2), q.morphAttributes.color !== void 0 && (At = 3);
    let Ht, X, et, dt;
    if (nt) {
      const jt = $e[nt];
      Ht = jt.vertexShader, X = jt.fragmentShader;
    } else
      Ht = v.vertexShader, X = v.fragmentShader, l.update(v), et = l.getVertexShaderID(v), dt = l.getFragmentShaderID(v);
    const it = s.getRenderTarget(), Mt = s.state.buffers.depth.getReversed(), Tt = F.isInstancedMesh === !0, Lt = F.isBatchedMesh === !0, ee = !!v.map, zt = !!v.matcap, ie = !!$, I = !!v.aoMap, ve = !!v.lightMap, Ot = !!v.bumpMap, Bt = !!v.normalMap, yt = !!v.displacementMap, Jt = !!v.emissiveMap, St = !!v.metalnessMap, T = !!v.roughnessMap, x = v.anisotropy > 0, O = v.clearcoat > 0, K = v.dispersion > 0, J = v.iridescence > 0, Y = v.sheen > 0, xt = v.transmission > 0, st = x && !!v.anisotropyMap, ut = O && !!v.clearcoatMap, kt = O && !!v.clearcoatNormalMap, Q = O && !!v.clearcoatRoughnessMap, gt = J && !!v.iridescenceMap, wt = J && !!v.iridescenceThicknessMap, Rt = Y && !!v.sheenColorMap, _t = Y && !!v.sheenRoughnessMap, Wt = !!v.specularMap, Ut = !!v.specularColorMap, ne = !!v.specularIntensityMap, D = xt && !!v.transmissionMap, ot = xt && !!v.thicknessMap, W = !!v.gradientMap, Z = !!v.alphaMap, ht = v.alphaTest > 0, ct = !!v.alphaHash, It = !!v.extensions;
    let re = 0;
    v.toneMapped && (it === null || it.isXRRenderTarget === !0) && (re = s.toneMapping);
    const xe = {
      shaderID: nt,
      shaderType: v.type,
      shaderName: v.name,
      vertexShader: Ht,
      fragmentShader: X,
      defines: v.defines,
      customVertexShaderID: et,
      customFragmentShaderID: dt,
      isRawShaderMaterial: v.isRawShaderMaterial === !0,
      glslVersion: v.glslVersion,
      precision: p,
      batching: Lt,
      batchingColor: Lt && F._colorsTexture !== null,
      instancing: Tt,
      instancingColor: Tt && F.instanceColor !== null,
      instancingMorph: Tt && F.morphTexture !== null,
      supportsVertexTextures: d,
      outputColorSpace: it === null ? s.outputColorSpace : it.isXRRenderTarget === !0 ? it.texture.colorSpace : ti,
      alphaToCoverage: !!v.alphaToCoverage,
      map: ee,
      matcap: zt,
      envMap: ie,
      envMapMode: ie && $.mapping,
      envMapCubeUVHeight: z,
      aoMap: I,
      lightMap: ve,
      bumpMap: Ot,
      normalMap: Bt,
      displacementMap: d && yt,
      emissiveMap: Jt,
      normalMapObjectSpace: Bt && v.normalMapType === 1,
      normalMapTangentSpace: Bt && v.normalMapType === 0,
      metalnessMap: St,
      roughnessMap: T,
      anisotropy: x,
      anisotropyMap: st,
      clearcoat: O,
      clearcoatMap: ut,
      clearcoatNormalMap: kt,
      clearcoatRoughnessMap: Q,
      dispersion: K,
      iridescence: J,
      iridescenceMap: gt,
      iridescenceThicknessMap: wt,
      sheen: Y,
      sheenColorMap: Rt,
      sheenRoughnessMap: _t,
      specularMap: Wt,
      specularColorMap: Ut,
      specularIntensityMap: ne,
      transmission: xt,
      transmissionMap: D,
      thicknessMap: ot,
      gradientMap: W,
      opaque: v.transparent === !1 && v.blending === 1 && v.alphaToCoverage === !1,
      alphaMap: Z,
      alphaTest: ht,
      alphaHash: ct,
      combine: v.combine,
      //
      mapUv: ee && _(v.map.channel),
      aoMapUv: I && _(v.aoMap.channel),
      lightMapUv: ve && _(v.lightMap.channel),
      bumpMapUv: Ot && _(v.bumpMap.channel),
      normalMapUv: Bt && _(v.normalMap.channel),
      displacementMapUv: yt && _(v.displacementMap.channel),
      emissiveMapUv: Jt && _(v.emissiveMap.channel),
      metalnessMapUv: St && _(v.metalnessMap.channel),
      roughnessMapUv: T && _(v.roughnessMap.channel),
      anisotropyMapUv: st && _(v.anisotropyMap.channel),
      clearcoatMapUv: ut && _(v.clearcoatMap.channel),
      clearcoatNormalMapUv: kt && _(v.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: Q && _(v.clearcoatRoughnessMap.channel),
      iridescenceMapUv: gt && _(v.iridescenceMap.channel),
      iridescenceThicknessMapUv: wt && _(v.iridescenceThicknessMap.channel),
      sheenColorMapUv: Rt && _(v.sheenColorMap.channel),
      sheenRoughnessMapUv: _t && _(v.sheenRoughnessMap.channel),
      specularMapUv: Wt && _(v.specularMap.channel),
      specularColorMapUv: Ut && _(v.specularColorMap.channel),
      specularIntensityMapUv: ne && _(v.specularIntensityMap.channel),
      transmissionMapUv: D && _(v.transmissionMap.channel),
      thicknessMapUv: ot && _(v.thicknessMap.channel),
      alphaMapUv: Z && _(v.alphaMap.channel),
      //
      vertexTangents: !!q.attributes.tangent && (Bt || x),
      vertexColors: v.vertexColors,
      vertexAlphas: v.vertexColors === !0 && !!q.attributes.color && q.attributes.color.itemSize === 4,
      pointsUvs: F.isPoints === !0 && !!q.attributes.uv && (ee || Z),
      fog: !!H,
      useFog: v.fog === !0,
      fogExp2: !!H && H.isFogExp2,
      flatShading: v.flatShading === !0,
      sizeAttenuation: v.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: Mt,
      skinning: F.isSkinnedMesh === !0,
      morphTargets: q.morphAttributes.position !== void 0,
      morphNormals: q.morphAttributes.normal !== void 0,
      morphColors: q.morphAttributes.color !== void 0,
      morphTargetsCount: mt,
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
      dithering: v.dithering,
      shadowMapEnabled: s.shadowMap.enabled && L.length > 0,
      shadowMapType: s.shadowMap.type,
      toneMapping: re,
      decodeVideoTexture: ee && v.map.isVideoTexture === !0 && Yt.getTransfer(v.map.colorSpace) === te,
      decodeVideoTextureEmissive: Jt && v.emissiveMap.isVideoTexture === !0 && Yt.getTransfer(v.emissiveMap.colorSpace) === te,
      premultipliedAlpha: v.premultipliedAlpha,
      doubleSided: v.side === 2,
      flipSided: v.side === 1,
      useDepthPacking: v.depthPacking >= 0,
      depthPacking: v.depthPacking || 0,
      index0AttributeName: v.index0AttributeName,
      extensionClipCullDistance: It && v.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (It && v.extensions.multiDraw === !0 || Lt) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: v.customProgramCacheKey()
    };
    return xe.vertexUv1s = c.has(1), xe.vertexUv2s = c.has(2), xe.vertexUv3s = c.has(3), c.clear(), xe;
  }
  function f(v) {
    const S = [];
    if (v.shaderID ? S.push(v.shaderID) : (S.push(v.customVertexShaderID), S.push(v.customFragmentShaderID)), v.defines !== void 0)
      for (const L in v.defines)
        S.push(L), S.push(v.defines[L]);
    return v.isRawShaderMaterial === !1 && (b(S, v), M(S, v), S.push(s.outputColorSpace)), S.push(v.customProgramCacheKey), S.join();
  }
  function b(v, S) {
    v.push(S.precision), v.push(S.outputColorSpace), v.push(S.envMapMode), v.push(S.envMapCubeUVHeight), v.push(S.mapUv), v.push(S.alphaMapUv), v.push(S.lightMapUv), v.push(S.aoMapUv), v.push(S.bumpMapUv), v.push(S.normalMapUv), v.push(S.displacementMapUv), v.push(S.emissiveMapUv), v.push(S.metalnessMapUv), v.push(S.roughnessMapUv), v.push(S.anisotropyMapUv), v.push(S.clearcoatMapUv), v.push(S.clearcoatNormalMapUv), v.push(S.clearcoatRoughnessMapUv), v.push(S.iridescenceMapUv), v.push(S.iridescenceThicknessMapUv), v.push(S.sheenColorMapUv), v.push(S.sheenRoughnessMapUv), v.push(S.specularMapUv), v.push(S.specularColorMapUv), v.push(S.specularIntensityMapUv), v.push(S.transmissionMapUv), v.push(S.thicknessMapUv), v.push(S.combine), v.push(S.fogExp2), v.push(S.sizeAttenuation), v.push(S.morphTargetsCount), v.push(S.morphAttributeCount), v.push(S.numDirLights), v.push(S.numPointLights), v.push(S.numSpotLights), v.push(S.numSpotLightMaps), v.push(S.numHemiLights), v.push(S.numRectAreaLights), v.push(S.numDirLightShadows), v.push(S.numPointLightShadows), v.push(S.numSpotLightShadows), v.push(S.numSpotLightShadowsWithMaps), v.push(S.numLightProbes), v.push(S.shadowMapType), v.push(S.toneMapping), v.push(S.numClippingPlanes), v.push(S.numClipIntersection), v.push(S.depthPacking);
  }
  function M(v, S) {
    o.disableAll(), S.supportsVertexTextures && o.enable(0), S.instancing && o.enable(1), S.instancingColor && o.enable(2), S.instancingMorph && o.enable(3), S.matcap && o.enable(4), S.envMap && o.enable(5), S.normalMapObjectSpace && o.enable(6), S.normalMapTangentSpace && o.enable(7), S.clearcoat && o.enable(8), S.iridescence && o.enable(9), S.alphaTest && o.enable(10), S.vertexColors && o.enable(11), S.vertexAlphas && o.enable(12), S.vertexUv1s && o.enable(13), S.vertexUv2s && o.enable(14), S.vertexUv3s && o.enable(15), S.vertexTangents && o.enable(16), S.anisotropy && o.enable(17), S.alphaHash && o.enable(18), S.batching && o.enable(19), S.dispersion && o.enable(20), S.batchingColor && o.enable(21), v.push(o.mask), o.disableAll(), S.fog && o.enable(0), S.useFog && o.enable(1), S.flatShading && o.enable(2), S.logarithmicDepthBuffer && o.enable(3), S.reverseDepthBuffer && o.enable(4), S.skinning && o.enable(5), S.morphTargets && o.enable(6), S.morphNormals && o.enable(7), S.morphColors && o.enable(8), S.premultipliedAlpha && o.enable(9), S.shadowMapEnabled && o.enable(10), S.doubleSided && o.enable(11), S.flipSided && o.enable(12), S.useDepthPacking && o.enable(13), S.dithering && o.enable(14), S.transmission && o.enable(15), S.sheen && o.enable(16), S.opaque && o.enable(17), S.pointsUvs && o.enable(18), S.decodeVideoTexture && o.enable(19), S.decodeVideoTextureEmissive && o.enable(20), S.alphaToCoverage && o.enable(21), v.push(o.mask);
  }
  function y(v) {
    const S = g[v.type];
    let L;
    if (S) {
      const B = $e[S];
      L = Il.clone(B.uniforms);
    } else
      L = v.uniforms;
    return L;
  }
  function A(v, S) {
    let L;
    for (let B = 0, F = h.length; B < F; B++) {
      const H = h[B];
      if (H.cacheKey === S) {
        L = H, ++L.usedTimes;
        break;
      }
    }
    return L === void 0 && (L = new _f(s, S, v, r), h.push(L)), L;
  }
  function w(v) {
    if (--v.usedTimes === 0) {
      const S = h.indexOf(v);
      h[S] = h[h.length - 1], h.pop(), v.destroy();
    }
  }
  function R(v) {
    l.remove(v);
  }
  function P() {
    l.dispose();
  }
  return {
    getParameters: m,
    getProgramCacheKey: f,
    getUniforms: y,
    acquireProgram: A,
    releaseProgram: w,
    releaseShaderCache: R,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: h,
    dispose: P
  };
}
function Mf() {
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
function Ef(s, t) {
  return s.groupOrder !== t.groupOrder ? s.groupOrder - t.groupOrder : s.renderOrder !== t.renderOrder ? s.renderOrder - t.renderOrder : s.material.id !== t.material.id ? s.material.id - t.material.id : s.z !== t.z ? s.z - t.z : s.id - t.id;
}
function Ia(s, t) {
  return s.groupOrder !== t.groupOrder ? s.groupOrder - t.groupOrder : s.renderOrder !== t.renderOrder ? s.renderOrder - t.renderOrder : s.z !== t.z ? t.z - s.z : s.id - t.id;
}
function Da() {
  const s = [];
  let t = 0;
  const e = [], n = [], i = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, i.length = 0;
  }
  function a(u, d, p, g, _, m) {
    let f = s[t];
    return f === void 0 ? (f = {
      id: u.id,
      object: u,
      geometry: d,
      material: p,
      groupOrder: g,
      renderOrder: u.renderOrder,
      z: _,
      group: m
    }, s[t] = f) : (f.id = u.id, f.object = u, f.geometry = d, f.material = p, f.groupOrder = g, f.renderOrder = u.renderOrder, f.z = _, f.group = m), t++, f;
  }
  function o(u, d, p, g, _, m) {
    const f = a(u, d, p, g, _, m);
    p.transmission > 0 ? n.push(f) : p.transparent === !0 ? i.push(f) : e.push(f);
  }
  function l(u, d, p, g, _, m) {
    const f = a(u, d, p, g, _, m);
    p.transmission > 0 ? n.unshift(f) : p.transparent === !0 ? i.unshift(f) : e.unshift(f);
  }
  function c(u, d) {
    e.length > 1 && e.sort(u || Ef), n.length > 1 && n.sort(d || Ia), i.length > 1 && i.sort(d || Ia);
  }
  function h() {
    for (let u = t, d = s.length; u < d; u++) {
      const p = s[u];
      if (p.id === null) break;
      p.id = null, p.object = null, p.geometry = null, p.material = null, p.group = null;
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
function bf() {
  let s = /* @__PURE__ */ new WeakMap();
  function t(n, i) {
    const r = s.get(n);
    let a;
    return r === void 0 ? (a = new Da(), s.set(n, [a])) : i >= r.length ? (a = new Da(), r.push(a)) : a = r[i], a;
  }
  function e() {
    s = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function Tf() {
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
function wf() {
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
            shadowMapSize: new ft()
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ft()
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ft(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return s[t.id] = e, e;
    }
  };
}
let Af = 0;
function Rf(s, t) {
  return (t.castShadow ? 2 : 0) - (s.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (s.map ? 1 : 0);
}
function Cf(s) {
  const t = new Tf(), e = wf(), n = {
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
    for (let v = 0; v < 9; v++) n.probe[v].set(0, 0, 0);
    let p = 0, g = 0, _ = 0, m = 0, f = 0, b = 0, M = 0, y = 0, A = 0, w = 0, R = 0;
    c.sort(Rf);
    for (let v = 0, S = c.length; v < S; v++) {
      const L = c[v], B = L.color, F = L.intensity, H = L.distance, q = L.shadow && L.shadow.map ? L.shadow.map.texture : null;
      if (L.isAmbientLight)
        h += B.r * F, u += B.g * F, d += B.b * F;
      else if (L.isLightProbe) {
        for (let k = 0; k < 9; k++)
          n.probe[k].addScaledVector(L.sh.coefficients[k], F);
        R++;
      } else if (L.isDirectionalLight) {
        const k = t.get(L);
        if (k.color.copy(L.color).multiplyScalar(L.intensity), L.castShadow) {
          const $ = L.shadow, z = e.get(L);
          z.shadowIntensity = $.intensity, z.shadowBias = $.bias, z.shadowNormalBias = $.normalBias, z.shadowRadius = $.radius, z.shadowMapSize = $.mapSize, n.directionalShadow[p] = z, n.directionalShadowMap[p] = q, n.directionalShadowMatrix[p] = L.shadow.matrix, b++;
        }
        n.directional[p] = k, p++;
      } else if (L.isSpotLight) {
        const k = t.get(L);
        k.position.setFromMatrixPosition(L.matrixWorld), k.color.copy(B).multiplyScalar(F), k.distance = H, k.coneCos = Math.cos(L.angle), k.penumbraCos = Math.cos(L.angle * (1 - L.penumbra)), k.decay = L.decay, n.spot[_] = k;
        const $ = L.shadow;
        if (L.map && (n.spotLightMap[A] = L.map, A++, $.updateMatrices(L), L.castShadow && w++), n.spotLightMatrix[_] = $.matrix, L.castShadow) {
          const z = e.get(L);
          z.shadowIntensity = $.intensity, z.shadowBias = $.bias, z.shadowNormalBias = $.normalBias, z.shadowRadius = $.radius, z.shadowMapSize = $.mapSize, n.spotShadow[_] = z, n.spotShadowMap[_] = q, y++;
        }
        _++;
      } else if (L.isRectAreaLight) {
        const k = t.get(L);
        k.color.copy(B).multiplyScalar(F), k.halfWidth.set(L.width * 0.5, 0, 0), k.halfHeight.set(0, L.height * 0.5, 0), n.rectArea[m] = k, m++;
      } else if (L.isPointLight) {
        const k = t.get(L);
        if (k.color.copy(L.color).multiplyScalar(L.intensity), k.distance = L.distance, k.decay = L.decay, L.castShadow) {
          const $ = L.shadow, z = e.get(L);
          z.shadowIntensity = $.intensity, z.shadowBias = $.bias, z.shadowNormalBias = $.normalBias, z.shadowRadius = $.radius, z.shadowMapSize = $.mapSize, z.shadowCameraNear = $.camera.near, z.shadowCameraFar = $.camera.far, n.pointShadow[g] = z, n.pointShadowMap[g] = q, n.pointShadowMatrix[g] = L.shadow.matrix, M++;
        }
        n.point[g] = k, g++;
      } else if (L.isHemisphereLight) {
        const k = t.get(L);
        k.skyColor.copy(L.color).multiplyScalar(F), k.groundColor.copy(L.groundColor).multiplyScalar(F), n.hemi[f] = k, f++;
      }
    }
    m > 0 && (s.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = rt.LTC_FLOAT_1, n.rectAreaLTC2 = rt.LTC_FLOAT_2) : (n.rectAreaLTC1 = rt.LTC_HALF_1, n.rectAreaLTC2 = rt.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = d;
    const P = n.hash;
    (P.directionalLength !== p || P.pointLength !== g || P.spotLength !== _ || P.rectAreaLength !== m || P.hemiLength !== f || P.numDirectionalShadows !== b || P.numPointShadows !== M || P.numSpotShadows !== y || P.numSpotMaps !== A || P.numLightProbes !== R) && (n.directional.length = p, n.spot.length = _, n.rectArea.length = m, n.point.length = g, n.hemi.length = f, n.directionalShadow.length = b, n.directionalShadowMap.length = b, n.pointShadow.length = M, n.pointShadowMap.length = M, n.spotShadow.length = y, n.spotShadowMap.length = y, n.directionalShadowMatrix.length = b, n.pointShadowMatrix.length = M, n.spotLightMatrix.length = y + A - w, n.spotLightMap.length = A, n.numSpotLightShadowsWithMaps = w, n.numLightProbes = R, P.directionalLength = p, P.pointLength = g, P.spotLength = _, P.rectAreaLength = m, P.hemiLength = f, P.numDirectionalShadows = b, P.numPointShadows = M, P.numSpotShadows = y, P.numSpotMaps = A, P.numLightProbes = R, n.version = Af++);
  }
  function l(c, h) {
    let u = 0, d = 0, p = 0, g = 0, _ = 0;
    const m = h.matrixWorldInverse;
    for (let f = 0, b = c.length; f < b; f++) {
      const M = c[f];
      if (M.isDirectionalLight) {
        const y = n.directional[u];
        y.direction.setFromMatrixPosition(M.matrixWorld), i.setFromMatrixPosition(M.target.matrixWorld), y.direction.sub(i), y.direction.transformDirection(m), u++;
      } else if (M.isSpotLight) {
        const y = n.spot[p];
        y.position.setFromMatrixPosition(M.matrixWorld), y.position.applyMatrix4(m), y.direction.setFromMatrixPosition(M.matrixWorld), i.setFromMatrixPosition(M.target.matrixWorld), y.direction.sub(i), y.direction.transformDirection(m), p++;
      } else if (M.isRectAreaLight) {
        const y = n.rectArea[g];
        y.position.setFromMatrixPosition(M.matrixWorld), y.position.applyMatrix4(m), a.identity(), r.copy(M.matrixWorld), r.premultiply(m), a.extractRotation(r), y.halfWidth.set(M.width * 0.5, 0, 0), y.halfHeight.set(0, M.height * 0.5, 0), y.halfWidth.applyMatrix4(a), y.halfHeight.applyMatrix4(a), g++;
      } else if (M.isPointLight) {
        const y = n.point[d];
        y.position.setFromMatrixPosition(M.matrixWorld), y.position.applyMatrix4(m), d++;
      } else if (M.isHemisphereLight) {
        const y = n.hemi[_];
        y.direction.setFromMatrixPosition(M.matrixWorld), y.direction.transformDirection(m), _++;
      }
    }
  }
  return {
    setup: o,
    setupView: l,
    state: n
  };
}
function Ua(s) {
  const t = new Cf(s), e = [], n = [];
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
function Pf(s) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(i, r = 0) {
    const a = t.get(i);
    let o;
    return a === void 0 ? (o = new Ua(s), t.set(i, [o])) : r >= a.length ? (o = new Ua(s), a.push(o)) : o = a[r], o;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
const Lf = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, If = `uniform sampler2D shadow_pass;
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
function Df(s, t, e) {
  let n = new mr();
  const i = new ft(), r = new ft(), a = new $t(), o = new ic({ depthPacking: 3201 }), l = new sc(), c = {}, h = e.maxTextureSize, u = { 0: 1, 1: 0, 2: 2 }, d = new on({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new ft() },
      radius: { value: 4 }
    },
    vertexShader: Lf,
    fragmentShader: If
  }), p = d.clone();
  p.defines.HORIZONTAL_PASS = 1;
  const g = new Ye();
  g.setAttribute(
    "position",
    new Xe(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const _ = new Me(g, d), m = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
  let f = this.type;
  this.render = function(w, R, P) {
    if (m.enabled === !1 || m.autoUpdate === !1 && m.needsUpdate === !1 || w.length === 0) return;
    const v = s.getRenderTarget(), S = s.getActiveCubeFace(), L = s.getActiveMipmapLevel(), B = s.state;
    B.setBlending(0), B.buffers.color.setClear(1, 1, 1, 1), B.buffers.depth.setTest(!0), B.setScissorTest(!1);
    const F = f !== 3 && this.type === 3, H = f === 3 && this.type !== 3;
    for (let q = 0, k = w.length; q < k; q++) {
      const $ = w[q], z = $.shadow;
      if (z === void 0) {
        console.warn("THREE.WebGLShadowMap:", $, "has no shadow.");
        continue;
      }
      if (z.autoUpdate === !1 && z.needsUpdate === !1) continue;
      i.copy(z.mapSize);
      const nt = z.getFrameExtents();
      if (i.multiply(nt), r.copy(z.mapSize), (i.x > h || i.y > h) && (i.x > h && (r.x = Math.floor(h / nt.x), i.x = r.x * nt.x, z.mapSize.x = r.x), i.y > h && (r.y = Math.floor(h / nt.y), i.y = r.y * nt.y, z.mapSize.y = r.y)), z.map === null || F === !0 || H === !0) {
        const mt = this.type !== 3 ? { minFilter: 1003, magFilter: 1003 } : {};
        z.map !== null && z.map.dispose(), z.map = new Rn(i.x, i.y, mt), z.map.texture.name = $.name + ".shadowMap", z.camera.updateProjectionMatrix();
      }
      s.setRenderTarget(z.map), s.clear();
      const j = z.getViewportCount();
      for (let mt = 0; mt < j; mt++) {
        const At = z.getViewport(mt);
        a.set(
          r.x * At.x,
          r.y * At.y,
          r.x * At.z,
          r.y * At.w
        ), B.viewport(a), z.updateMatrices($, mt), n = z.getFrustum(), y(R, P, z.camera, $, this.type);
      }
      z.isPointLightShadow !== !0 && this.type === 3 && b(z, P), z.needsUpdate = !1;
    }
    f = this.type, m.needsUpdate = !1, s.setRenderTarget(v, S, L);
  };
  function b(w, R) {
    const P = t.update(_);
    d.defines.VSM_SAMPLES !== w.blurSamples && (d.defines.VSM_SAMPLES = w.blurSamples, p.defines.VSM_SAMPLES = w.blurSamples, d.needsUpdate = !0, p.needsUpdate = !0), w.mapPass === null && (w.mapPass = new Rn(i.x, i.y)), d.uniforms.shadow_pass.value = w.map.texture, d.uniforms.resolution.value = w.mapSize, d.uniforms.radius.value = w.radius, s.setRenderTarget(w.mapPass), s.clear(), s.renderBufferDirect(R, null, P, d, _, null), p.uniforms.shadow_pass.value = w.mapPass.texture, p.uniforms.resolution.value = w.mapSize, p.uniforms.radius.value = w.radius, s.setRenderTarget(w.map), s.clear(), s.renderBufferDirect(R, null, P, p, _, null);
  }
  function M(w, R, P, v) {
    let S = null;
    const L = P.isPointLight === !0 ? w.customDistanceMaterial : w.customDepthMaterial;
    if (L !== void 0)
      S = L;
    else if (S = P.isPointLight === !0 ? l : o, s.localClippingEnabled && R.clipShadows === !0 && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0 || R.displacementMap && R.displacementScale !== 0 || R.alphaMap && R.alphaTest > 0 || R.map && R.alphaTest > 0) {
      const B = S.uuid, F = R.uuid;
      let H = c[B];
      H === void 0 && (H = {}, c[B] = H);
      let q = H[F];
      q === void 0 && (q = S.clone(), H[F] = q, R.addEventListener("dispose", A)), S = q;
    }
    if (S.visible = R.visible, S.wireframe = R.wireframe, v === 3 ? S.side = R.shadowSide !== null ? R.shadowSide : R.side : S.side = R.shadowSide !== null ? R.shadowSide : u[R.side], S.alphaMap = R.alphaMap, S.alphaTest = R.alphaTest, S.map = R.map, S.clipShadows = R.clipShadows, S.clippingPlanes = R.clippingPlanes, S.clipIntersection = R.clipIntersection, S.displacementMap = R.displacementMap, S.displacementScale = R.displacementScale, S.displacementBias = R.displacementBias, S.wireframeLinewidth = R.wireframeLinewidth, S.linewidth = R.linewidth, P.isPointLight === !0 && S.isMeshDistanceMaterial === !0) {
      const B = s.properties.get(S);
      B.light = P;
    }
    return S;
  }
  function y(w, R, P, v, S) {
    if (w.visible === !1) return;
    if (w.layers.test(R.layers) && (w.isMesh || w.isLine || w.isPoints) && (w.castShadow || w.receiveShadow && S === 3) && (!w.frustumCulled || n.intersectsObject(w))) {
      w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse, w.matrixWorld);
      const F = t.update(w), H = w.material;
      if (Array.isArray(H)) {
        const q = F.groups;
        for (let k = 0, $ = q.length; k < $; k++) {
          const z = q[k], nt = H[z.materialIndex];
          if (nt && nt.visible) {
            const j = M(w, nt, v, S);
            w.onBeforeShadow(s, w, R, P, F, j, z), s.renderBufferDirect(P, null, F, j, w, z), w.onAfterShadow(s, w, R, P, F, j, z);
          }
        }
      } else if (H.visible) {
        const q = M(w, H, v, S);
        w.onBeforeShadow(s, w, R, P, F, q, null), s.renderBufferDirect(P, null, F, q, w, null), w.onAfterShadow(s, w, R, P, F, q, null);
      }
    }
    const B = w.children;
    for (let F = 0, H = B.length; F < H; F++)
      y(B[F], R, P, v, S);
  }
  function A(w) {
    w.target.removeEventListener("dispose", A);
    for (const P in c) {
      const v = c[P], S = w.target.uuid;
      S in v && (v[S].dispose(), delete v[S]);
    }
  }
}
const Uf = {
  0: 1,
  2: 6,
  4: 7,
  3: 5,
  1: 0,
  6: 2,
  7: 4,
  5: 3
};
function Nf(s, t) {
  function e() {
    let D = !1;
    const ot = new $t();
    let W = null;
    const Z = new $t(0, 0, 0, 0);
    return {
      setMask: function(ht) {
        W !== ht && !D && (s.colorMask(ht, ht, ht, ht), W = ht);
      },
      setLocked: function(ht) {
        D = ht;
      },
      setClear: function(ht, ct, It, re, xe) {
        xe === !0 && (ht *= re, ct *= re, It *= re), ot.set(ht, ct, It, re), Z.equals(ot) === !1 && (s.clearColor(ht, ct, It, re), Z.copy(ot));
      },
      reset: function() {
        D = !1, W = null, Z.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let D = !1, ot = !1, W = null, Z = null, ht = null;
    return {
      setReversed: function(ct) {
        if (ot !== ct) {
          const It = t.get("EXT_clip_control");
          ot ? It.clipControlEXT(It.LOWER_LEFT_EXT, It.ZERO_TO_ONE_EXT) : It.clipControlEXT(It.LOWER_LEFT_EXT, It.NEGATIVE_ONE_TO_ONE_EXT);
          const re = ht;
          ht = null, this.setClear(re);
        }
        ot = ct;
      },
      getReversed: function() {
        return ot;
      },
      setTest: function(ct) {
        ct ? it(s.DEPTH_TEST) : Mt(s.DEPTH_TEST);
      },
      setMask: function(ct) {
        W !== ct && !D && (s.depthMask(ct), W = ct);
      },
      setFunc: function(ct) {
        if (ot && (ct = Uf[ct]), Z !== ct) {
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
          Z = ct;
        }
      },
      setLocked: function(ct) {
        D = ct;
      },
      setClear: function(ct) {
        ht !== ct && (ot && (ct = 1 - ct), s.clearDepth(ct), ht = ct);
      },
      reset: function() {
        D = !1, W = null, Z = null, ht = null, ot = !1;
      }
    };
  }
  function i() {
    let D = !1, ot = null, W = null, Z = null, ht = null, ct = null, It = null, re = null, xe = null;
    return {
      setTest: function(jt) {
        D || (jt ? it(s.STENCIL_TEST) : Mt(s.STENCIL_TEST));
      },
      setMask: function(jt) {
        ot !== jt && !D && (s.stencilMask(jt), ot = jt);
      },
      setFunc: function(jt, Be, je) {
        (W !== jt || Z !== Be || ht !== je) && (s.stencilFunc(jt, Be, je), W = jt, Z = Be, ht = je);
      },
      setOp: function(jt, Be, je) {
        (ct !== jt || It !== Be || re !== je) && (s.stencilOp(jt, Be, je), ct = jt, It = Be, re = je);
      },
      setLocked: function(jt) {
        D = jt;
      },
      setClear: function(jt) {
        xe !== jt && (s.clearStencil(jt), xe = jt);
      },
      reset: function() {
        D = !1, ot = null, W = null, Z = null, ht = null, ct = null, It = null, re = null, xe = null;
      }
    };
  }
  const r = new e(), a = new n(), o = new i(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let h = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), p = [], g = null, _ = !1, m = null, f = null, b = null, M = null, y = null, A = null, w = null, R = new Vt(0, 0, 0), P = 0, v = !1, S = null, L = null, B = null, F = null, H = null;
  const q = s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let k = !1, $ = 0;
  const z = s.getParameter(s.VERSION);
  z.indexOf("WebGL") !== -1 ? ($ = parseFloat(/^WebGL (\d)/.exec(z)[1]), k = $ >= 1) : z.indexOf("OpenGL ES") !== -1 && ($ = parseFloat(/^OpenGL ES (\d)/.exec(z)[1]), k = $ >= 2);
  let nt = null, j = {};
  const mt = s.getParameter(s.SCISSOR_BOX), At = s.getParameter(s.VIEWPORT), Ht = new $t().fromArray(mt), X = new $t().fromArray(At);
  function et(D, ot, W, Z) {
    const ht = new Uint8Array(4), ct = s.createTexture();
    s.bindTexture(D, ct), s.texParameteri(D, s.TEXTURE_MIN_FILTER, s.NEAREST), s.texParameteri(D, s.TEXTURE_MAG_FILTER, s.NEAREST);
    for (let It = 0; It < W; It++)
      D === s.TEXTURE_3D || D === s.TEXTURE_2D_ARRAY ? s.texImage3D(ot, 0, s.RGBA, 1, 1, Z, 0, s.RGBA, s.UNSIGNED_BYTE, ht) : s.texImage2D(ot + It, 0, s.RGBA, 1, 1, 0, s.RGBA, s.UNSIGNED_BYTE, ht);
    return ct;
  }
  const dt = {};
  dt[s.TEXTURE_2D] = et(s.TEXTURE_2D, s.TEXTURE_2D, 1), dt[s.TEXTURE_CUBE_MAP] = et(s.TEXTURE_CUBE_MAP, s.TEXTURE_CUBE_MAP_POSITIVE_X, 6), dt[s.TEXTURE_2D_ARRAY] = et(s.TEXTURE_2D_ARRAY, s.TEXTURE_2D_ARRAY, 1, 1), dt[s.TEXTURE_3D] = et(s.TEXTURE_3D, s.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), it(s.DEPTH_TEST), a.setFunc(3), Ot(!1), Bt(1), it(s.CULL_FACE), I(0);
  function it(D) {
    h[D] !== !0 && (s.enable(D), h[D] = !0);
  }
  function Mt(D) {
    h[D] !== !1 && (s.disable(D), h[D] = !1);
  }
  function Tt(D, ot) {
    return u[D] !== ot ? (s.bindFramebuffer(D, ot), u[D] = ot, D === s.DRAW_FRAMEBUFFER && (u[s.FRAMEBUFFER] = ot), D === s.FRAMEBUFFER && (u[s.DRAW_FRAMEBUFFER] = ot), !0) : !1;
  }
  function Lt(D, ot) {
    let W = p, Z = !1;
    if (D) {
      W = d.get(ot), W === void 0 && (W = [], d.set(ot, W));
      const ht = D.textures;
      if (W.length !== ht.length || W[0] !== s.COLOR_ATTACHMENT0) {
        for (let ct = 0, It = ht.length; ct < It; ct++)
          W[ct] = s.COLOR_ATTACHMENT0 + ct;
        W.length = ht.length, Z = !0;
      }
    } else
      W[0] !== s.BACK && (W[0] = s.BACK, Z = !0);
    Z && s.drawBuffers(W);
  }
  function ee(D) {
    return g !== D ? (s.useProgram(D), g = D, !0) : !1;
  }
  const zt = {
    100: s.FUNC_ADD,
    101: s.FUNC_SUBTRACT,
    102: s.FUNC_REVERSE_SUBTRACT
  };
  zt[103] = s.MIN, zt[104] = s.MAX;
  const ie = {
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
  function I(D, ot, W, Z, ht, ct, It, re, xe, jt) {
    if (D === 0) {
      _ === !0 && (Mt(s.BLEND), _ = !1);
      return;
    }
    if (_ === !1 && (it(s.BLEND), _ = !0), D !== 5) {
      if (D !== m || jt !== v) {
        if ((f !== 100 || y !== 100) && (s.blendEquation(s.FUNC_ADD), f = 100, y = 100), jt)
          switch (D) {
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
              console.error("THREE.WebGLState: Invalid blending: ", D);
              break;
          }
        else
          switch (D) {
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
              console.error("THREE.WebGLState: Invalid blending: ", D);
              break;
          }
        b = null, M = null, A = null, w = null, R.set(0, 0, 0), P = 0, m = D, v = jt;
      }
      return;
    }
    ht = ht || ot, ct = ct || W, It = It || Z, (ot !== f || ht !== y) && (s.blendEquationSeparate(zt[ot], zt[ht]), f = ot, y = ht), (W !== b || Z !== M || ct !== A || It !== w) && (s.blendFuncSeparate(ie[W], ie[Z], ie[ct], ie[It]), b = W, M = Z, A = ct, w = It), (re.equals(R) === !1 || xe !== P) && (s.blendColor(re.r, re.g, re.b, xe), R.copy(re), P = xe), m = D, v = !1;
  }
  function ve(D, ot) {
    D.side === 2 ? Mt(s.CULL_FACE) : it(s.CULL_FACE);
    let W = D.side === 1;
    ot && (W = !W), Ot(W), D.blending === 1 && D.transparent === !1 ? I(0) : I(D.blending, D.blendEquation, D.blendSrc, D.blendDst, D.blendEquationAlpha, D.blendSrcAlpha, D.blendDstAlpha, D.blendColor, D.blendAlpha, D.premultipliedAlpha), a.setFunc(D.depthFunc), a.setTest(D.depthTest), a.setMask(D.depthWrite), r.setMask(D.colorWrite);
    const Z = D.stencilWrite;
    o.setTest(Z), Z && (o.setMask(D.stencilWriteMask), o.setFunc(D.stencilFunc, D.stencilRef, D.stencilFuncMask), o.setOp(D.stencilFail, D.stencilZFail, D.stencilZPass)), Jt(D.polygonOffset, D.polygonOffsetFactor, D.polygonOffsetUnits), D.alphaToCoverage === !0 ? it(s.SAMPLE_ALPHA_TO_COVERAGE) : Mt(s.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function Ot(D) {
    S !== D && (D ? s.frontFace(s.CW) : s.frontFace(s.CCW), S = D);
  }
  function Bt(D) {
    D !== 0 ? (it(s.CULL_FACE), D !== L && (D === 1 ? s.cullFace(s.BACK) : D === 2 ? s.cullFace(s.FRONT) : s.cullFace(s.FRONT_AND_BACK))) : Mt(s.CULL_FACE), L = D;
  }
  function yt(D) {
    D !== B && (k && s.lineWidth(D), B = D);
  }
  function Jt(D, ot, W) {
    D ? (it(s.POLYGON_OFFSET_FILL), (F !== ot || H !== W) && (s.polygonOffset(ot, W), F = ot, H = W)) : Mt(s.POLYGON_OFFSET_FILL);
  }
  function St(D) {
    D ? it(s.SCISSOR_TEST) : Mt(s.SCISSOR_TEST);
  }
  function T(D) {
    D === void 0 && (D = s.TEXTURE0 + q - 1), nt !== D && (s.activeTexture(D), nt = D);
  }
  function x(D, ot, W) {
    W === void 0 && (nt === null ? W = s.TEXTURE0 + q - 1 : W = nt);
    let Z = j[W];
    Z === void 0 && (Z = { type: void 0, texture: void 0 }, j[W] = Z), (Z.type !== D || Z.texture !== ot) && (nt !== W && (s.activeTexture(W), nt = W), s.bindTexture(D, ot || dt[D]), Z.type = D, Z.texture = ot);
  }
  function O() {
    const D = j[nt];
    D !== void 0 && D.type !== void 0 && (s.bindTexture(D.type, null), D.type = void 0, D.texture = void 0);
  }
  function K() {
    try {
      s.compressedTexImage2D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function J() {
    try {
      s.compressedTexImage3D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Y() {
    try {
      s.texSubImage2D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function xt() {
    try {
      s.texSubImage3D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function st() {
    try {
      s.compressedTexSubImage2D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function ut() {
    try {
      s.compressedTexSubImage3D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function kt() {
    try {
      s.texStorage2D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Q() {
    try {
      s.texStorage3D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function gt() {
    try {
      s.texImage2D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function wt() {
    try {
      s.texImage3D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Rt(D) {
    Ht.equals(D) === !1 && (s.scissor(D.x, D.y, D.z, D.w), Ht.copy(D));
  }
  function _t(D) {
    X.equals(D) === !1 && (s.viewport(D.x, D.y, D.z, D.w), X.copy(D));
  }
  function Wt(D, ot) {
    let W = c.get(ot);
    W === void 0 && (W = /* @__PURE__ */ new WeakMap(), c.set(ot, W));
    let Z = W.get(D);
    Z === void 0 && (Z = s.getUniformBlockIndex(ot, D.name), W.set(D, Z));
  }
  function Ut(D, ot) {
    const Z = c.get(ot).get(D);
    l.get(ot) !== Z && (s.uniformBlockBinding(ot, Z, D.__bindingPointIndex), l.set(ot, Z));
  }
  function ne() {
    s.disable(s.BLEND), s.disable(s.CULL_FACE), s.disable(s.DEPTH_TEST), s.disable(s.POLYGON_OFFSET_FILL), s.disable(s.SCISSOR_TEST), s.disable(s.STENCIL_TEST), s.disable(s.SAMPLE_ALPHA_TO_COVERAGE), s.blendEquation(s.FUNC_ADD), s.blendFunc(s.ONE, s.ZERO), s.blendFuncSeparate(s.ONE, s.ZERO, s.ONE, s.ZERO), s.blendColor(0, 0, 0, 0), s.colorMask(!0, !0, !0, !0), s.clearColor(0, 0, 0, 0), s.depthMask(!0), s.depthFunc(s.LESS), a.setReversed(!1), s.clearDepth(1), s.stencilMask(4294967295), s.stencilFunc(s.ALWAYS, 0, 4294967295), s.stencilOp(s.KEEP, s.KEEP, s.KEEP), s.clearStencil(0), s.cullFace(s.BACK), s.frontFace(s.CCW), s.polygonOffset(0, 0), s.activeTexture(s.TEXTURE0), s.bindFramebuffer(s.FRAMEBUFFER, null), s.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), s.bindFramebuffer(s.READ_FRAMEBUFFER, null), s.useProgram(null), s.lineWidth(1), s.scissor(0, 0, s.canvas.width, s.canvas.height), s.viewport(0, 0, s.canvas.width, s.canvas.height), h = {}, nt = null, j = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), p = [], g = null, _ = !1, m = null, f = null, b = null, M = null, y = null, A = null, w = null, R = new Vt(0, 0, 0), P = 0, v = !1, S = null, L = null, B = null, F = null, H = null, Ht.set(0, 0, s.canvas.width, s.canvas.height), X.set(0, 0, s.canvas.width, s.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return {
    buffers: {
      color: r,
      depth: a,
      stencil: o
    },
    enable: it,
    disable: Mt,
    bindFramebuffer: Tt,
    drawBuffers: Lt,
    useProgram: ee,
    setBlending: I,
    setMaterial: ve,
    setFlipSided: Ot,
    setCullFace: Bt,
    setLineWidth: yt,
    setPolygonOffset: Jt,
    setScissorTest: St,
    activeTexture: T,
    bindTexture: x,
    unbindTexture: O,
    compressedTexImage2D: K,
    compressedTexImage3D: J,
    texImage2D: gt,
    texImage3D: wt,
    updateUBOMapping: Wt,
    uniformBlockBinding: Ut,
    texStorage2D: kt,
    texStorage3D: Q,
    texSubImage2D: Y,
    texSubImage3D: xt,
    compressedTexSubImage2D: st,
    compressedTexSubImage3D: ut,
    scissor: Rt,
    viewport: _t,
    reset: ne
  };
}
function Ff(s, t, e, n, i, r, a) {
  const o = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new ft(), h = /* @__PURE__ */ new WeakMap();
  let u;
  const d = /* @__PURE__ */ new WeakMap();
  let p = !1;
  try {
    p = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(T, x) {
    return p ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(T, x)
    ) : ss("canvas");
  }
  function _(T, x, O) {
    let K = 1;
    const J = St(T);
    if ((J.width > O || J.height > O) && (K = O / Math.max(J.width, J.height)), K < 1)
      if (typeof HTMLImageElement < "u" && T instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && T instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && T instanceof ImageBitmap || typeof VideoFrame < "u" && T instanceof VideoFrame) {
        const Y = Math.floor(K * J.width), xt = Math.floor(K * J.height);
        u === void 0 && (u = g(Y, xt));
        const st = x ? g(Y, xt) : u;
        return st.width = Y, st.height = xt, st.getContext("2d").drawImage(T, 0, 0, Y, xt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + J.width + "x" + J.height + ") to (" + Y + "x" + xt + ")."), st;
      } else
        return "data" in T && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + J.width + "x" + J.height + ")."), T;
    return T;
  }
  function m(T) {
    return T.generateMipmaps;
  }
  function f(T) {
    s.generateMipmap(T);
  }
  function b(T) {
    return T.isWebGLCubeRenderTarget ? s.TEXTURE_CUBE_MAP : T.isWebGL3DRenderTarget ? s.TEXTURE_3D : T.isWebGLArrayRenderTarget || T.isCompressedArrayTexture ? s.TEXTURE_2D_ARRAY : s.TEXTURE_2D;
  }
  function M(T, x, O, K, J = !1) {
    if (T !== null) {
      if (s[T] !== void 0) return s[T];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + T + "'");
    }
    let Y = x;
    if (x === s.RED && (O === s.FLOAT && (Y = s.R32F), O === s.HALF_FLOAT && (Y = s.R16F), O === s.UNSIGNED_BYTE && (Y = s.R8)), x === s.RED_INTEGER && (O === s.UNSIGNED_BYTE && (Y = s.R8UI), O === s.UNSIGNED_SHORT && (Y = s.R16UI), O === s.UNSIGNED_INT && (Y = s.R32UI), O === s.BYTE && (Y = s.R8I), O === s.SHORT && (Y = s.R16I), O === s.INT && (Y = s.R32I)), x === s.RG && (O === s.FLOAT && (Y = s.RG32F), O === s.HALF_FLOAT && (Y = s.RG16F), O === s.UNSIGNED_BYTE && (Y = s.RG8)), x === s.RG_INTEGER && (O === s.UNSIGNED_BYTE && (Y = s.RG8UI), O === s.UNSIGNED_SHORT && (Y = s.RG16UI), O === s.UNSIGNED_INT && (Y = s.RG32UI), O === s.BYTE && (Y = s.RG8I), O === s.SHORT && (Y = s.RG16I), O === s.INT && (Y = s.RG32I)), x === s.RGB_INTEGER && (O === s.UNSIGNED_BYTE && (Y = s.RGB8UI), O === s.UNSIGNED_SHORT && (Y = s.RGB16UI), O === s.UNSIGNED_INT && (Y = s.RGB32UI), O === s.BYTE && (Y = s.RGB8I), O === s.SHORT && (Y = s.RGB16I), O === s.INT && (Y = s.RGB32I)), x === s.RGBA_INTEGER && (O === s.UNSIGNED_BYTE && (Y = s.RGBA8UI), O === s.UNSIGNED_SHORT && (Y = s.RGBA16UI), O === s.UNSIGNED_INT && (Y = s.RGBA32UI), O === s.BYTE && (Y = s.RGBA8I), O === s.SHORT && (Y = s.RGBA16I), O === s.INT && (Y = s.RGBA32I)), x === s.RGB && O === s.UNSIGNED_INT_5_9_9_9_REV && (Y = s.RGB9_E5), x === s.RGBA) {
      const xt = J ? is : Yt.getTransfer(K);
      O === s.FLOAT && (Y = s.RGBA32F), O === s.HALF_FLOAT && (Y = s.RGBA16F), O === s.UNSIGNED_BYTE && (Y = xt === te ? s.SRGB8_ALPHA8 : s.RGBA8), O === s.UNSIGNED_SHORT_4_4_4_4 && (Y = s.RGBA4), O === s.UNSIGNED_SHORT_5_5_5_1 && (Y = s.RGB5_A1);
    }
    return (Y === s.R16F || Y === s.R32F || Y === s.RG16F || Y === s.RG32F || Y === s.RGBA16F || Y === s.RGBA32F) && t.get("EXT_color_buffer_float"), Y;
  }
  function y(T, x) {
    let O;
    return T ? x === null || x === 1014 || x === 1020 ? O = s.DEPTH24_STENCIL8 : x === 1015 ? O = s.DEPTH32F_STENCIL8 : x === 1012 && (O = s.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : x === null || x === 1014 || x === 1020 ? O = s.DEPTH_COMPONENT24 : x === 1015 ? O = s.DEPTH_COMPONENT32F : x === 1012 && (O = s.DEPTH_COMPONENT16), O;
  }
  function A(T, x) {
    return m(T) === !0 || T.isFramebufferTexture && T.minFilter !== 1003 && T.minFilter !== 1006 ? Math.log2(Math.max(x.width, x.height)) + 1 : T.mipmaps !== void 0 && T.mipmaps.length > 0 ? T.mipmaps.length : T.isCompressedTexture && Array.isArray(T.image) ? x.mipmaps.length : 1;
  }
  function w(T) {
    const x = T.target;
    x.removeEventListener("dispose", w), P(x), x.isVideoTexture && h.delete(x);
  }
  function R(T) {
    const x = T.target;
    x.removeEventListener("dispose", R), S(x);
  }
  function P(T) {
    const x = n.get(T);
    if (x.__webglInit === void 0) return;
    const O = T.source, K = d.get(O);
    if (K) {
      const J = K[x.__cacheKey];
      J.usedTimes--, J.usedTimes === 0 && v(T), Object.keys(K).length === 0 && d.delete(O);
    }
    n.remove(T);
  }
  function v(T) {
    const x = n.get(T);
    s.deleteTexture(x.__webglTexture);
    const O = T.source, K = d.get(O);
    delete K[x.__cacheKey], a.memory.textures--;
  }
  function S(T) {
    const x = n.get(T);
    if (T.depthTexture && (T.depthTexture.dispose(), n.remove(T.depthTexture)), T.isWebGLCubeRenderTarget)
      for (let K = 0; K < 6; K++) {
        if (Array.isArray(x.__webglFramebuffer[K]))
          for (let J = 0; J < x.__webglFramebuffer[K].length; J++) s.deleteFramebuffer(x.__webglFramebuffer[K][J]);
        else
          s.deleteFramebuffer(x.__webglFramebuffer[K]);
        x.__webglDepthbuffer && s.deleteRenderbuffer(x.__webglDepthbuffer[K]);
      }
    else {
      if (Array.isArray(x.__webglFramebuffer))
        for (let K = 0; K < x.__webglFramebuffer.length; K++) s.deleteFramebuffer(x.__webglFramebuffer[K]);
      else
        s.deleteFramebuffer(x.__webglFramebuffer);
      if (x.__webglDepthbuffer && s.deleteRenderbuffer(x.__webglDepthbuffer), x.__webglMultisampledFramebuffer && s.deleteFramebuffer(x.__webglMultisampledFramebuffer), x.__webglColorRenderbuffer)
        for (let K = 0; K < x.__webglColorRenderbuffer.length; K++)
          x.__webglColorRenderbuffer[K] && s.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);
      x.__webglDepthRenderbuffer && s.deleteRenderbuffer(x.__webglDepthRenderbuffer);
    }
    const O = T.textures;
    for (let K = 0, J = O.length; K < J; K++) {
      const Y = n.get(O[K]);
      Y.__webglTexture && (s.deleteTexture(Y.__webglTexture), a.memory.textures--), n.remove(O[K]);
    }
    n.remove(T);
  }
  let L = 0;
  function B() {
    L = 0;
  }
  function F() {
    const T = L;
    return T >= i.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + T + " texture units while this GPU supports only " + i.maxTextures), L += 1, T;
  }
  function H(T) {
    const x = [];
    return x.push(T.wrapS), x.push(T.wrapT), x.push(T.wrapR || 0), x.push(T.magFilter), x.push(T.minFilter), x.push(T.anisotropy), x.push(T.internalFormat), x.push(T.format), x.push(T.type), x.push(T.generateMipmaps), x.push(T.premultiplyAlpha), x.push(T.flipY), x.push(T.unpackAlignment), x.push(T.colorSpace), x.join();
  }
  function q(T, x) {
    const O = n.get(T);
    if (T.isVideoTexture && yt(T), T.isRenderTargetTexture === !1 && T.version > 0 && O.__version !== T.version) {
      const K = T.image;
      if (K === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (K.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        X(O, T, x);
        return;
      }
    }
    e.bindTexture(s.TEXTURE_2D, O.__webglTexture, s.TEXTURE0 + x);
  }
  function k(T, x) {
    const O = n.get(T);
    if (T.version > 0 && O.__version !== T.version) {
      X(O, T, x);
      return;
    }
    e.bindTexture(s.TEXTURE_2D_ARRAY, O.__webglTexture, s.TEXTURE0 + x);
  }
  function $(T, x) {
    const O = n.get(T);
    if (T.version > 0 && O.__version !== T.version) {
      X(O, T, x);
      return;
    }
    e.bindTexture(s.TEXTURE_3D, O.__webglTexture, s.TEXTURE0 + x);
  }
  function z(T, x) {
    const O = n.get(T);
    if (T.version > 0 && O.__version !== T.version) {
      et(O, T, x);
      return;
    }
    e.bindTexture(s.TEXTURE_CUBE_MAP, O.__webglTexture, s.TEXTURE0 + x);
  }
  const nt = {
    1e3: s.REPEAT,
    1001: s.CLAMP_TO_EDGE,
    1002: s.MIRRORED_REPEAT
  }, j = {
    1003: s.NEAREST,
    1004: s.NEAREST_MIPMAP_NEAREST,
    1005: s.NEAREST_MIPMAP_LINEAR,
    1006: s.LINEAR,
    1007: s.LINEAR_MIPMAP_NEAREST,
    1008: s.LINEAR_MIPMAP_LINEAR
  }, mt = {
    512: s.NEVER,
    519: s.ALWAYS,
    513: s.LESS,
    515: s.LEQUAL,
    514: s.EQUAL,
    518: s.GEQUAL,
    516: s.GREATER,
    517: s.NOTEQUAL
  };
  function At(T, x) {
    if (x.type === 1015 && t.has("OES_texture_float_linear") === !1 && (x.magFilter === 1006 || x.magFilter === 1007 || x.magFilter === 1005 || x.magFilter === 1008 || x.minFilter === 1006 || x.minFilter === 1007 || x.minFilter === 1005 || x.minFilter === 1008) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), s.texParameteri(T, s.TEXTURE_WRAP_S, nt[x.wrapS]), s.texParameteri(T, s.TEXTURE_WRAP_T, nt[x.wrapT]), (T === s.TEXTURE_3D || T === s.TEXTURE_2D_ARRAY) && s.texParameteri(T, s.TEXTURE_WRAP_R, nt[x.wrapR]), s.texParameteri(T, s.TEXTURE_MAG_FILTER, j[x.magFilter]), s.texParameteri(T, s.TEXTURE_MIN_FILTER, j[x.minFilter]), x.compareFunction && (s.texParameteri(T, s.TEXTURE_COMPARE_MODE, s.COMPARE_REF_TO_TEXTURE), s.texParameteri(T, s.TEXTURE_COMPARE_FUNC, mt[x.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (x.magFilter === 1003 || x.minFilter !== 1005 && x.minFilter !== 1008 || x.type === 1015 && t.has("OES_texture_float_linear") === !1) return;
      if (x.anisotropy > 1 || n.get(x).__currentAnisotropy) {
        const O = t.get("EXT_texture_filter_anisotropic");
        s.texParameterf(T, O.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(x.anisotropy, i.getMaxAnisotropy())), n.get(x).__currentAnisotropy = x.anisotropy;
      }
    }
  }
  function Ht(T, x) {
    let O = !1;
    T.__webglInit === void 0 && (T.__webglInit = !0, x.addEventListener("dispose", w));
    const K = x.source;
    let J = d.get(K);
    J === void 0 && (J = {}, d.set(K, J));
    const Y = H(x);
    if (Y !== T.__cacheKey) {
      J[Y] === void 0 && (J[Y] = {
        texture: s.createTexture(),
        usedTimes: 0
      }, a.memory.textures++, O = !0), J[Y].usedTimes++;
      const xt = J[T.__cacheKey];
      xt !== void 0 && (J[T.__cacheKey].usedTimes--, xt.usedTimes === 0 && v(x)), T.__cacheKey = Y, T.__webglTexture = J[Y].texture;
    }
    return O;
  }
  function X(T, x, O) {
    let K = s.TEXTURE_2D;
    (x.isDataArrayTexture || x.isCompressedArrayTexture) && (K = s.TEXTURE_2D_ARRAY), x.isData3DTexture && (K = s.TEXTURE_3D);
    const J = Ht(T, x), Y = x.source;
    e.bindTexture(K, T.__webglTexture, s.TEXTURE0 + O);
    const xt = n.get(Y);
    if (Y.version !== xt.__version || J === !0) {
      e.activeTexture(s.TEXTURE0 + O);
      const st = Yt.getPrimaries(Yt.workingColorSpace), ut = x.colorSpace === "" ? null : Yt.getPrimaries(x.colorSpace), kt = x.colorSpace === "" || st === ut ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, x.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, x.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, kt);
      let Q = _(x.image, !1, i.maxTextureSize);
      Q = Jt(x, Q);
      const gt = r.convert(x.format, x.colorSpace), wt = r.convert(x.type);
      let Rt = M(x.internalFormat, gt, wt, x.colorSpace, x.isVideoTexture);
      At(K, x);
      let _t;
      const Wt = x.mipmaps, Ut = x.isVideoTexture !== !0, ne = xt.__version === void 0 || J === !0, D = Y.dataReady, ot = A(x, Q);
      if (x.isDepthTexture)
        Rt = y(x.format === 1027, x.type), ne && (Ut ? e.texStorage2D(s.TEXTURE_2D, 1, Rt, Q.width, Q.height) : e.texImage2D(s.TEXTURE_2D, 0, Rt, Q.width, Q.height, 0, gt, wt, null));
      else if (x.isDataTexture)
        if (Wt.length > 0) {
          Ut && ne && e.texStorage2D(s.TEXTURE_2D, ot, Rt, Wt[0].width, Wt[0].height);
          for (let W = 0, Z = Wt.length; W < Z; W++)
            _t = Wt[W], Ut ? D && e.texSubImage2D(s.TEXTURE_2D, W, 0, 0, _t.width, _t.height, gt, wt, _t.data) : e.texImage2D(s.TEXTURE_2D, W, Rt, _t.width, _t.height, 0, gt, wt, _t.data);
          x.generateMipmaps = !1;
        } else
          Ut ? (ne && e.texStorage2D(s.TEXTURE_2D, ot, Rt, Q.width, Q.height), D && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, Q.width, Q.height, gt, wt, Q.data)) : e.texImage2D(s.TEXTURE_2D, 0, Rt, Q.width, Q.height, 0, gt, wt, Q.data);
      else if (x.isCompressedTexture)
        if (x.isCompressedArrayTexture) {
          Ut && ne && e.texStorage3D(s.TEXTURE_2D_ARRAY, ot, Rt, Wt[0].width, Wt[0].height, Q.depth);
          for (let W = 0, Z = Wt.length; W < Z; W++)
            if (_t = Wt[W], x.format !== 1023)
              if (gt !== null)
                if (Ut) {
                  if (D)
                    if (x.layerUpdates.size > 0) {
                      const ht = ha(_t.width, _t.height, x.format, x.type);
                      for (const ct of x.layerUpdates) {
                        const It = _t.data.subarray(
                          ct * ht / _t.data.BYTES_PER_ELEMENT,
                          (ct + 1) * ht / _t.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, W, 0, 0, ct, _t.width, _t.height, 1, gt, It);
                      }
                      x.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, W, 0, 0, 0, _t.width, _t.height, Q.depth, gt, _t.data);
                } else
                  e.compressedTexImage3D(s.TEXTURE_2D_ARRAY, W, Rt, _t.width, _t.height, Q.depth, 0, _t.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              Ut ? D && e.texSubImage3D(s.TEXTURE_2D_ARRAY, W, 0, 0, 0, _t.width, _t.height, Q.depth, gt, wt, _t.data) : e.texImage3D(s.TEXTURE_2D_ARRAY, W, Rt, _t.width, _t.height, Q.depth, 0, gt, wt, _t.data);
        } else {
          Ut && ne && e.texStorage2D(s.TEXTURE_2D, ot, Rt, Wt[0].width, Wt[0].height);
          for (let W = 0, Z = Wt.length; W < Z; W++)
            _t = Wt[W], x.format !== 1023 ? gt !== null ? Ut ? D && e.compressedTexSubImage2D(s.TEXTURE_2D, W, 0, 0, _t.width, _t.height, gt, _t.data) : e.compressedTexImage2D(s.TEXTURE_2D, W, Rt, _t.width, _t.height, 0, _t.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : Ut ? D && e.texSubImage2D(s.TEXTURE_2D, W, 0, 0, _t.width, _t.height, gt, wt, _t.data) : e.texImage2D(s.TEXTURE_2D, W, Rt, _t.width, _t.height, 0, gt, wt, _t.data);
        }
      else if (x.isDataArrayTexture)
        if (Ut) {
          if (ne && e.texStorage3D(s.TEXTURE_2D_ARRAY, ot, Rt, Q.width, Q.height, Q.depth), D)
            if (x.layerUpdates.size > 0) {
              const W = ha(Q.width, Q.height, x.format, x.type);
              for (const Z of x.layerUpdates) {
                const ht = Q.data.subarray(
                  Z * W / Q.data.BYTES_PER_ELEMENT,
                  (Z + 1) * W / Q.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, Z, Q.width, Q.height, 1, gt, wt, ht);
              }
              x.clearLayerUpdates();
            } else
              e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, 0, Q.width, Q.height, Q.depth, gt, wt, Q.data);
        } else
          e.texImage3D(s.TEXTURE_2D_ARRAY, 0, Rt, Q.width, Q.height, Q.depth, 0, gt, wt, Q.data);
      else if (x.isData3DTexture)
        Ut ? (ne && e.texStorage3D(s.TEXTURE_3D, ot, Rt, Q.width, Q.height, Q.depth), D && e.texSubImage3D(s.TEXTURE_3D, 0, 0, 0, 0, Q.width, Q.height, Q.depth, gt, wt, Q.data)) : e.texImage3D(s.TEXTURE_3D, 0, Rt, Q.width, Q.height, Q.depth, 0, gt, wt, Q.data);
      else if (x.isFramebufferTexture) {
        if (ne)
          if (Ut)
            e.texStorage2D(s.TEXTURE_2D, ot, Rt, Q.width, Q.height);
          else {
            let W = Q.width, Z = Q.height;
            for (let ht = 0; ht < ot; ht++)
              e.texImage2D(s.TEXTURE_2D, ht, Rt, W, Z, 0, gt, wt, null), W >>= 1, Z >>= 1;
          }
      } else if (Wt.length > 0) {
        if (Ut && ne) {
          const W = St(Wt[0]);
          e.texStorage2D(s.TEXTURE_2D, ot, Rt, W.width, W.height);
        }
        for (let W = 0, Z = Wt.length; W < Z; W++)
          _t = Wt[W], Ut ? D && e.texSubImage2D(s.TEXTURE_2D, W, 0, 0, gt, wt, _t) : e.texImage2D(s.TEXTURE_2D, W, Rt, gt, wt, _t);
        x.generateMipmaps = !1;
      } else if (Ut) {
        if (ne) {
          const W = St(Q);
          e.texStorage2D(s.TEXTURE_2D, ot, Rt, W.width, W.height);
        }
        D && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, gt, wt, Q);
      } else
        e.texImage2D(s.TEXTURE_2D, 0, Rt, gt, wt, Q);
      m(x) && f(K), xt.__version = Y.version, x.onUpdate && x.onUpdate(x);
    }
    T.__version = x.version;
  }
  function et(T, x, O) {
    if (x.image.length !== 6) return;
    const K = Ht(T, x), J = x.source;
    e.bindTexture(s.TEXTURE_CUBE_MAP, T.__webglTexture, s.TEXTURE0 + O);
    const Y = n.get(J);
    if (J.version !== Y.__version || K === !0) {
      e.activeTexture(s.TEXTURE0 + O);
      const xt = Yt.getPrimaries(Yt.workingColorSpace), st = x.colorSpace === "" ? null : Yt.getPrimaries(x.colorSpace), ut = x.colorSpace === "" || xt === st ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, x.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, x.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, ut);
      const kt = x.isCompressedTexture || x.image[0].isCompressedTexture, Q = x.image[0] && x.image[0].isDataTexture, gt = [];
      for (let Z = 0; Z < 6; Z++)
        !kt && !Q ? gt[Z] = _(x.image[Z], !0, i.maxCubemapSize) : gt[Z] = Q ? x.image[Z].image : x.image[Z], gt[Z] = Jt(x, gt[Z]);
      const wt = gt[0], Rt = r.convert(x.format, x.colorSpace), _t = r.convert(x.type), Wt = M(x.internalFormat, Rt, _t, x.colorSpace), Ut = x.isVideoTexture !== !0, ne = Y.__version === void 0 || K === !0, D = J.dataReady;
      let ot = A(x, wt);
      At(s.TEXTURE_CUBE_MAP, x);
      let W;
      if (kt) {
        Ut && ne && e.texStorage2D(s.TEXTURE_CUBE_MAP, ot, Wt, wt.width, wt.height);
        for (let Z = 0; Z < 6; Z++) {
          W = gt[Z].mipmaps;
          for (let ht = 0; ht < W.length; ht++) {
            const ct = W[ht];
            x.format !== 1023 ? Rt !== null ? Ut ? D && e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ht, 0, 0, ct.width, ct.height, Rt, ct.data) : e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ht, Wt, ct.width, ct.height, 0, ct.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Ut ? D && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ht, 0, 0, ct.width, ct.height, Rt, _t, ct.data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ht, Wt, ct.width, ct.height, 0, Rt, _t, ct.data);
          }
        }
      } else {
        if (W = x.mipmaps, Ut && ne) {
          W.length > 0 && ot++;
          const Z = St(gt[0]);
          e.texStorage2D(s.TEXTURE_CUBE_MAP, ot, Wt, Z.width, Z.height);
        }
        for (let Z = 0; Z < 6; Z++)
          if (Q) {
            Ut ? D && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Z, 0, 0, 0, gt[Z].width, gt[Z].height, Rt, _t, gt[Z].data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Z, 0, Wt, gt[Z].width, gt[Z].height, 0, Rt, _t, gt[Z].data);
            for (let ht = 0; ht < W.length; ht++) {
              const It = W[ht].image[Z].image;
              Ut ? D && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ht + 1, 0, 0, It.width, It.height, Rt, _t, It.data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ht + 1, Wt, It.width, It.height, 0, Rt, _t, It.data);
            }
          } else {
            Ut ? D && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Z, 0, 0, 0, Rt, _t, gt[Z]) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Z, 0, Wt, Rt, _t, gt[Z]);
            for (let ht = 0; ht < W.length; ht++) {
              const ct = W[ht];
              Ut ? D && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ht + 1, 0, 0, Rt, _t, ct.image[Z]) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ht + 1, Wt, Rt, _t, ct.image[Z]);
            }
          }
      }
      m(x) && f(s.TEXTURE_CUBE_MAP), Y.__version = J.version, x.onUpdate && x.onUpdate(x);
    }
    T.__version = x.version;
  }
  function dt(T, x, O, K, J, Y) {
    const xt = r.convert(O.format, O.colorSpace), st = r.convert(O.type), ut = M(O.internalFormat, xt, st, O.colorSpace), kt = n.get(x), Q = n.get(O);
    if (Q.__renderTarget = x, !kt.__hasExternalTextures) {
      const gt = Math.max(1, x.width >> Y), wt = Math.max(1, x.height >> Y);
      J === s.TEXTURE_3D || J === s.TEXTURE_2D_ARRAY ? e.texImage3D(J, Y, ut, gt, wt, x.depth, 0, xt, st, null) : e.texImage2D(J, Y, ut, gt, wt, 0, xt, st, null);
    }
    e.bindFramebuffer(s.FRAMEBUFFER, T), Bt(x) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, K, J, Q.__webglTexture, 0, Ot(x)) : (J === s.TEXTURE_2D || J >= s.TEXTURE_CUBE_MAP_POSITIVE_X && J <= s.TEXTURE_CUBE_MAP_NEGATIVE_Z) && s.framebufferTexture2D(s.FRAMEBUFFER, K, J, Q.__webglTexture, Y), e.bindFramebuffer(s.FRAMEBUFFER, null);
  }
  function it(T, x, O) {
    if (s.bindRenderbuffer(s.RENDERBUFFER, T), x.depthBuffer) {
      const K = x.depthTexture, J = K && K.isDepthTexture ? K.type : null, Y = y(x.stencilBuffer, J), xt = x.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, st = Ot(x);
      Bt(x) ? o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, st, Y, x.width, x.height) : O ? s.renderbufferStorageMultisample(s.RENDERBUFFER, st, Y, x.width, x.height) : s.renderbufferStorage(s.RENDERBUFFER, Y, x.width, x.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, xt, s.RENDERBUFFER, T);
    } else {
      const K = x.textures;
      for (let J = 0; J < K.length; J++) {
        const Y = K[J], xt = r.convert(Y.format, Y.colorSpace), st = r.convert(Y.type), ut = M(Y.internalFormat, xt, st, Y.colorSpace), kt = Ot(x);
        O && Bt(x) === !1 ? s.renderbufferStorageMultisample(s.RENDERBUFFER, kt, ut, x.width, x.height) : Bt(x) ? o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, kt, ut, x.width, x.height) : s.renderbufferStorage(s.RENDERBUFFER, ut, x.width, x.height);
      }
    }
    s.bindRenderbuffer(s.RENDERBUFFER, null);
  }
  function Mt(T, x) {
    if (x && x.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(s.FRAMEBUFFER, T), !(x.depthTexture && x.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const K = n.get(x.depthTexture);
    K.__renderTarget = x, (!K.__webglTexture || x.depthTexture.image.width !== x.width || x.depthTexture.image.height !== x.height) && (x.depthTexture.image.width = x.width, x.depthTexture.image.height = x.height, x.depthTexture.needsUpdate = !0), q(x.depthTexture, 0);
    const J = K.__webglTexture, Y = Ot(x);
    if (x.depthTexture.format === 1026)
      Bt(x) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, J, 0, Y) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, J, 0);
    else if (x.depthTexture.format === 1027)
      Bt(x) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, J, 0, Y) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, J, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function Tt(T) {
    const x = n.get(T), O = T.isWebGLCubeRenderTarget === !0;
    if (x.__boundDepthTexture !== T.depthTexture) {
      const K = T.depthTexture;
      if (x.__depthDisposeCallback && x.__depthDisposeCallback(), K) {
        const J = () => {
          delete x.__boundDepthTexture, delete x.__depthDisposeCallback, K.removeEventListener("dispose", J);
        };
        K.addEventListener("dispose", J), x.__depthDisposeCallback = J;
      }
      x.__boundDepthTexture = K;
    }
    if (T.depthTexture && !x.__autoAllocateDepthBuffer) {
      if (O) throw new Error("target.depthTexture not supported in Cube render targets");
      Mt(x.__webglFramebuffer, T);
    } else if (O) {
      x.__webglDepthbuffer = [];
      for (let K = 0; K < 6; K++)
        if (e.bindFramebuffer(s.FRAMEBUFFER, x.__webglFramebuffer[K]), x.__webglDepthbuffer[K] === void 0)
          x.__webglDepthbuffer[K] = s.createRenderbuffer(), it(x.__webglDepthbuffer[K], T, !1);
        else {
          const J = T.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, Y = x.__webglDepthbuffer[K];
          s.bindRenderbuffer(s.RENDERBUFFER, Y), s.framebufferRenderbuffer(s.FRAMEBUFFER, J, s.RENDERBUFFER, Y);
        }
    } else if (e.bindFramebuffer(s.FRAMEBUFFER, x.__webglFramebuffer), x.__webglDepthbuffer === void 0)
      x.__webglDepthbuffer = s.createRenderbuffer(), it(x.__webglDepthbuffer, T, !1);
    else {
      const K = T.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, J = x.__webglDepthbuffer;
      s.bindRenderbuffer(s.RENDERBUFFER, J), s.framebufferRenderbuffer(s.FRAMEBUFFER, K, s.RENDERBUFFER, J);
    }
    e.bindFramebuffer(s.FRAMEBUFFER, null);
  }
  function Lt(T, x, O) {
    const K = n.get(T);
    x !== void 0 && dt(K.__webglFramebuffer, T, T.texture, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, 0), O !== void 0 && Tt(T);
  }
  function ee(T) {
    const x = T.texture, O = n.get(T), K = n.get(x);
    T.addEventListener("dispose", R);
    const J = T.textures, Y = T.isWebGLCubeRenderTarget === !0, xt = J.length > 1;
    if (xt || (K.__webglTexture === void 0 && (K.__webglTexture = s.createTexture()), K.__version = x.version, a.memory.textures++), Y) {
      O.__webglFramebuffer = [];
      for (let st = 0; st < 6; st++)
        if (x.mipmaps && x.mipmaps.length > 0) {
          O.__webglFramebuffer[st] = [];
          for (let ut = 0; ut < x.mipmaps.length; ut++)
            O.__webglFramebuffer[st][ut] = s.createFramebuffer();
        } else
          O.__webglFramebuffer[st] = s.createFramebuffer();
    } else {
      if (x.mipmaps && x.mipmaps.length > 0) {
        O.__webglFramebuffer = [];
        for (let st = 0; st < x.mipmaps.length; st++)
          O.__webglFramebuffer[st] = s.createFramebuffer();
      } else
        O.__webglFramebuffer = s.createFramebuffer();
      if (xt)
        for (let st = 0, ut = J.length; st < ut; st++) {
          const kt = n.get(J[st]);
          kt.__webglTexture === void 0 && (kt.__webglTexture = s.createTexture(), a.memory.textures++);
        }
      if (T.samples > 0 && Bt(T) === !1) {
        O.__webglMultisampledFramebuffer = s.createFramebuffer(), O.__webglColorRenderbuffer = [], e.bindFramebuffer(s.FRAMEBUFFER, O.__webglMultisampledFramebuffer);
        for (let st = 0; st < J.length; st++) {
          const ut = J[st];
          O.__webglColorRenderbuffer[st] = s.createRenderbuffer(), s.bindRenderbuffer(s.RENDERBUFFER, O.__webglColorRenderbuffer[st]);
          const kt = r.convert(ut.format, ut.colorSpace), Q = r.convert(ut.type), gt = M(ut.internalFormat, kt, Q, ut.colorSpace, T.isXRRenderTarget === !0), wt = Ot(T);
          s.renderbufferStorageMultisample(s.RENDERBUFFER, wt, gt, T.width, T.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + st, s.RENDERBUFFER, O.__webglColorRenderbuffer[st]);
        }
        s.bindRenderbuffer(s.RENDERBUFFER, null), T.depthBuffer && (O.__webglDepthRenderbuffer = s.createRenderbuffer(), it(O.__webglDepthRenderbuffer, T, !0)), e.bindFramebuffer(s.FRAMEBUFFER, null);
      }
    }
    if (Y) {
      e.bindTexture(s.TEXTURE_CUBE_MAP, K.__webglTexture), At(s.TEXTURE_CUBE_MAP, x);
      for (let st = 0; st < 6; st++)
        if (x.mipmaps && x.mipmaps.length > 0)
          for (let ut = 0; ut < x.mipmaps.length; ut++)
            dt(O.__webglFramebuffer[st][ut], T, x, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + st, ut);
        else
          dt(O.__webglFramebuffer[st], T, x, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + st, 0);
      m(x) && f(s.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (xt) {
      for (let st = 0, ut = J.length; st < ut; st++) {
        const kt = J[st], Q = n.get(kt);
        e.bindTexture(s.TEXTURE_2D, Q.__webglTexture), At(s.TEXTURE_2D, kt), dt(O.__webglFramebuffer, T, kt, s.COLOR_ATTACHMENT0 + st, s.TEXTURE_2D, 0), m(kt) && f(s.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let st = s.TEXTURE_2D;
      if ((T.isWebGL3DRenderTarget || T.isWebGLArrayRenderTarget) && (st = T.isWebGL3DRenderTarget ? s.TEXTURE_3D : s.TEXTURE_2D_ARRAY), e.bindTexture(st, K.__webglTexture), At(st, x), x.mipmaps && x.mipmaps.length > 0)
        for (let ut = 0; ut < x.mipmaps.length; ut++)
          dt(O.__webglFramebuffer[ut], T, x, s.COLOR_ATTACHMENT0, st, ut);
      else
        dt(O.__webglFramebuffer, T, x, s.COLOR_ATTACHMENT0, st, 0);
      m(x) && f(st), e.unbindTexture();
    }
    T.depthBuffer && Tt(T);
  }
  function zt(T) {
    const x = T.textures;
    for (let O = 0, K = x.length; O < K; O++) {
      const J = x[O];
      if (m(J)) {
        const Y = b(T), xt = n.get(J).__webglTexture;
        e.bindTexture(Y, xt), f(Y), e.unbindTexture();
      }
    }
  }
  const ie = [], I = [];
  function ve(T) {
    if (T.samples > 0) {
      if (Bt(T) === !1) {
        const x = T.textures, O = T.width, K = T.height;
        let J = s.COLOR_BUFFER_BIT;
        const Y = T.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, xt = n.get(T), st = x.length > 1;
        if (st)
          for (let ut = 0; ut < x.length; ut++)
            e.bindFramebuffer(s.FRAMEBUFFER, xt.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + ut, s.RENDERBUFFER, null), e.bindFramebuffer(s.FRAMEBUFFER, xt.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + ut, s.TEXTURE_2D, null, 0);
        e.bindFramebuffer(s.READ_FRAMEBUFFER, xt.__webglMultisampledFramebuffer), e.bindFramebuffer(s.DRAW_FRAMEBUFFER, xt.__webglFramebuffer);
        for (let ut = 0; ut < x.length; ut++) {
          if (T.resolveDepthBuffer && (T.depthBuffer && (J |= s.DEPTH_BUFFER_BIT), T.stencilBuffer && T.resolveStencilBuffer && (J |= s.STENCIL_BUFFER_BIT)), st) {
            s.framebufferRenderbuffer(s.READ_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.RENDERBUFFER, xt.__webglColorRenderbuffer[ut]);
            const kt = n.get(x[ut]).__webglTexture;
            s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, kt, 0);
          }
          s.blitFramebuffer(0, 0, O, K, 0, 0, O, K, J, s.NEAREST), l === !0 && (ie.length = 0, I.length = 0, ie.push(s.COLOR_ATTACHMENT0 + ut), T.depthBuffer && T.resolveDepthBuffer === !1 && (ie.push(Y), I.push(Y), s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, I)), s.invalidateFramebuffer(s.READ_FRAMEBUFFER, ie));
        }
        if (e.bindFramebuffer(s.READ_FRAMEBUFFER, null), e.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), st)
          for (let ut = 0; ut < x.length; ut++) {
            e.bindFramebuffer(s.FRAMEBUFFER, xt.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + ut, s.RENDERBUFFER, xt.__webglColorRenderbuffer[ut]);
            const kt = n.get(x[ut]).__webglTexture;
            e.bindFramebuffer(s.FRAMEBUFFER, xt.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + ut, s.TEXTURE_2D, kt, 0);
          }
        e.bindFramebuffer(s.DRAW_FRAMEBUFFER, xt.__webglMultisampledFramebuffer);
      } else if (T.depthBuffer && T.resolveDepthBuffer === !1 && l) {
        const x = T.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT;
        s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, [x]);
      }
    }
  }
  function Ot(T) {
    return Math.min(i.maxSamples, T.samples);
  }
  function Bt(T) {
    const x = n.get(T);
    return T.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && x.__useRenderToTexture !== !1;
  }
  function yt(T) {
    const x = a.render.frame;
    h.get(T) !== x && (h.set(T, x), T.update());
  }
  function Jt(T, x) {
    const O = T.colorSpace, K = T.format, J = T.type;
    return T.isCompressedTexture === !0 || T.isVideoTexture === !0 || O !== ti && O !== "" && (Yt.getTransfer(O) === te ? (K !== 1023 || J !== 1009) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", O)), x;
  }
  function St(T) {
    return typeof HTMLImageElement < "u" && T instanceof HTMLImageElement ? (c.width = T.naturalWidth || T.width, c.height = T.naturalHeight || T.height) : typeof VideoFrame < "u" && T instanceof VideoFrame ? (c.width = T.displayWidth, c.height = T.displayHeight) : (c.width = T.width, c.height = T.height), c;
  }
  this.allocateTextureUnit = F, this.resetTextureUnits = B, this.setTexture2D = q, this.setTexture2DArray = k, this.setTexture3D = $, this.setTextureCube = z, this.rebindTextures = Lt, this.setupRenderTarget = ee, this.updateRenderTargetMipmap = zt, this.updateMultisampleRenderTarget = ve, this.setupDepthRenderbuffer = Tt, this.setupFrameBufferTexture = dt, this.useMultisampledRTT = Bt;
}
function Of(s, t) {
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
      if (a === te)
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
        if (n === 36196 || n === 37492) return a === te ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === 37496) return a === te ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (n === 37808 || n === 37809 || n === 37810 || n === 37811 || n === 37812 || n === 37813 || n === 37814 || n === 37815 || n === 37816 || n === 37817 || n === 37818 || n === 37819 || n === 37820 || n === 37821)
      if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (n === 37808) return a === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === 37809) return a === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === 37810) return a === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === 37811) return a === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === 37812) return a === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === 37813) return a === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === 37814) return a === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === 37815) return a === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === 37816) return a === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === 37817) return a === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === 37818) return a === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === 37819) return a === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === 37820) return a === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === 37821) return a === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === 36492 || n === 36494 || n === 36495)
      if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
        if (n === 36492) return a === te ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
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
const Bf = { type: "move" };
class qs {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new We(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new We(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new C(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new C()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new We(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new C(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new C()), this._grip;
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
          const m = e.getJointPose(_, n), f = this._getHandJoint(c, _);
          m !== null && (f.matrix.fromArray(m.transform.matrix), f.matrix.decompose(f.position, f.rotation, f.scale), f.matrixWorldNeedsUpdate = !0, f.jointRadius = m.radius), f.visible = m !== null;
        }
        const h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], d = h.position.distanceTo(u.position), p = 0.02, g = 5e-3;
        c.inputState.pinching && d > p + g ? (c.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !c.inputState.pinching && d <= p - g && (c.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        l !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = !1, r.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = !1));
      o !== null && (i = e.getPose(t.targetRaySpace, n), i === null && r !== null && (i = r), i !== null && (o.matrix.fromArray(i.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, i.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(i.linearVelocity)) : o.hasLinearVelocity = !1, i.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(i.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(Bf)));
    }
    return o !== null && (o.visible = i !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = a !== null), this;
  }
  // private method
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const n = new We();
      n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}
const kf = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, zf = `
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
class Gf {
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
      const e = t.cameras[0].viewport, n = new on({
        vertexShader: kf,
        fragmentShader: zf,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: e.z },
          depthHeight: { value: e.w }
        }
      });
      this.mesh = new Me(new bi(20, 20), n);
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
class Vf extends ni {
  constructor(t, e) {
    super();
    const n = this;
    let i = null, r = 1, a = null, o = "local-floor", l = 1, c = null, h = null, u = null, d = null, p = null, g = null;
    const _ = new Gf(), m = e.getContextAttributes();
    let f = null, b = null;
    const M = [], y = [], A = new ft();
    let w = null;
    const R = new Pe();
    R.viewport = new $t();
    const P = new Pe();
    P.viewport = new $t();
    const v = [R, P], S = new oc();
    let L = null, B = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(X) {
      let et = M[X];
      return et === void 0 && (et = new qs(), M[X] = et), et.getTargetRaySpace();
    }, this.getControllerGrip = function(X) {
      let et = M[X];
      return et === void 0 && (et = new qs(), M[X] = et), et.getGripSpace();
    }, this.getHand = function(X) {
      let et = M[X];
      return et === void 0 && (et = new qs(), M[X] = et), et.getHandSpace();
    };
    function F(X) {
      const et = y.indexOf(X.inputSource);
      if (et === -1)
        return;
      const dt = M[et];
      dt !== void 0 && (dt.update(X.inputSource, X.frame, c || a), dt.dispatchEvent({ type: X.type, data: X.inputSource }));
    }
    function H() {
      i.removeEventListener("select", F), i.removeEventListener("selectstart", F), i.removeEventListener("selectend", F), i.removeEventListener("squeeze", F), i.removeEventListener("squeezestart", F), i.removeEventListener("squeezeend", F), i.removeEventListener("end", H), i.removeEventListener("inputsourceschange", q);
      for (let X = 0; X < M.length; X++) {
        const et = y[X];
        et !== null && (y[X] = null, M[X].disconnect(et));
      }
      L = null, B = null, _.reset(), t.setRenderTarget(f), p = null, d = null, u = null, i = null, b = null, Ht.stop(), n.isPresenting = !1, t.setPixelRatio(w), t.setSize(A.width, A.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(X) {
      r = X, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(X) {
      o = X, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || a;
    }, this.setReferenceSpace = function(X) {
      c = X;
    }, this.getBaseLayer = function() {
      return d !== null ? d : p;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return i;
    }, this.setSession = async function(X) {
      if (i = X, i !== null) {
        if (f = t.getRenderTarget(), i.addEventListener("select", F), i.addEventListener("selectstart", F), i.addEventListener("selectend", F), i.addEventListener("squeeze", F), i.addEventListener("squeezestart", F), i.addEventListener("squeezeend", F), i.addEventListener("end", H), i.addEventListener("inputsourceschange", q), m.xrCompatible !== !0 && await e.makeXRCompatible(), w = t.getPixelRatio(), t.getSize(A), i.enabledFeatures !== void 0 && i.enabledFeatures.includes("layers")) {
          let dt = null, it = null, Mt = null;
          m.depth && (Mt = m.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, dt = m.stencil ? 1027 : 1026, it = m.stencil ? 1020 : 1014);
          const Tt = {
            colorFormat: e.RGBA8,
            depthFormat: Mt,
            scaleFactor: r
          };
          u = new XRWebGLBinding(i, e), d = u.createProjectionLayer(Tt), i.updateRenderState({ layers: [d] }), t.setPixelRatio(1), t.setSize(d.textureWidth, d.textureHeight, !1), b = new Rn(
            d.textureWidth,
            d.textureHeight,
            {
              format: 1023,
              type: 1009,
              depthTexture: new _o(d.textureWidth, d.textureHeight, it, void 0, void 0, void 0, void 0, void 0, void 0, dt),
              stencilBuffer: m.stencil,
              colorSpace: t.outputColorSpace,
              samples: m.antialias ? 4 : 0,
              resolveDepthBuffer: d.ignoreDepthValues === !1
            }
          );
        } else {
          const dt = {
            antialias: m.antialias,
            alpha: !0,
            depth: m.depth,
            stencil: m.stencil,
            framebufferScaleFactor: r
          };
          p = new XRWebGLLayer(i, e, dt), i.updateRenderState({ baseLayer: p }), t.setPixelRatio(1), t.setSize(p.framebufferWidth, p.framebufferHeight, !1), b = new Rn(
            p.framebufferWidth,
            p.framebufferHeight,
            {
              format: 1023,
              type: 1009,
              colorSpace: t.outputColorSpace,
              stencilBuffer: m.stencil
            }
          );
        }
        b.isXRRenderTarget = !0, this.setFoveation(l), c = null, a = await i.requestReferenceSpace(o), Ht.setContext(i), Ht.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (i !== null)
        return i.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return _.getDepthTexture();
    };
    function q(X) {
      for (let et = 0; et < X.removed.length; et++) {
        const dt = X.removed[et], it = y.indexOf(dt);
        it >= 0 && (y[it] = null, M[it].disconnect(dt));
      }
      for (let et = 0; et < X.added.length; et++) {
        const dt = X.added[et];
        let it = y.indexOf(dt);
        if (it === -1) {
          for (let Tt = 0; Tt < M.length; Tt++)
            if (Tt >= y.length) {
              y.push(dt), it = Tt;
              break;
            } else if (y[Tt] === null) {
              y[Tt] = dt, it = Tt;
              break;
            }
          if (it === -1) break;
        }
        const Mt = M[it];
        Mt && Mt.connect(dt);
      }
    }
    const k = new C(), $ = new C();
    function z(X, et, dt) {
      k.setFromMatrixPosition(et.matrixWorld), $.setFromMatrixPosition(dt.matrixWorld);
      const it = k.distanceTo($), Mt = et.projectionMatrix.elements, Tt = dt.projectionMatrix.elements, Lt = Mt[14] / (Mt[10] - 1), ee = Mt[14] / (Mt[10] + 1), zt = (Mt[9] + 1) / Mt[5], ie = (Mt[9] - 1) / Mt[5], I = (Mt[8] - 1) / Mt[0], ve = (Tt[8] + 1) / Tt[0], Ot = Lt * I, Bt = Lt * ve, yt = it / (-I + ve), Jt = yt * -I;
      if (et.matrixWorld.decompose(X.position, X.quaternion, X.scale), X.translateX(Jt), X.translateZ(yt), X.matrixWorld.compose(X.position, X.quaternion, X.scale), X.matrixWorldInverse.copy(X.matrixWorld).invert(), Mt[10] === -1)
        X.projectionMatrix.copy(et.projectionMatrix), X.projectionMatrixInverse.copy(et.projectionMatrixInverse);
      else {
        const St = Lt + yt, T = ee + yt, x = Ot - Jt, O = Bt + (it - Jt), K = zt * ee / T * St, J = ie * ee / T * St;
        X.projectionMatrix.makePerspective(x, O, K, J, St, T), X.projectionMatrixInverse.copy(X.projectionMatrix).invert();
      }
    }
    function nt(X, et) {
      et === null ? X.matrixWorld.copy(X.matrix) : X.matrixWorld.multiplyMatrices(et.matrixWorld, X.matrix), X.matrixWorldInverse.copy(X.matrixWorld).invert();
    }
    this.updateCamera = function(X) {
      if (i === null) return;
      let et = X.near, dt = X.far;
      _.texture !== null && (_.depthNear > 0 && (et = _.depthNear), _.depthFar > 0 && (dt = _.depthFar)), S.near = P.near = R.near = et, S.far = P.far = R.far = dt, (L !== S.near || B !== S.far) && (i.updateRenderState({
        depthNear: S.near,
        depthFar: S.far
      }), L = S.near, B = S.far), R.layers.mask = X.layers.mask | 2, P.layers.mask = X.layers.mask | 4, S.layers.mask = R.layers.mask | P.layers.mask;
      const it = X.parent, Mt = S.cameras;
      nt(S, it);
      for (let Tt = 0; Tt < Mt.length; Tt++)
        nt(Mt[Tt], it);
      Mt.length === 2 ? z(S, R, P) : S.projectionMatrix.copy(R.projectionMatrix), j(X, S, it);
    };
    function j(X, et, dt) {
      dt === null ? X.matrix.copy(et.matrixWorld) : (X.matrix.copy(dt.matrixWorld), X.matrix.invert(), X.matrix.multiply(et.matrixWorld)), X.matrix.decompose(X.position, X.quaternion, X.scale), X.updateMatrixWorld(!0), X.projectionMatrix.copy(et.projectionMatrix), X.projectionMatrixInverse.copy(et.projectionMatrixInverse), X.isPerspectiveCamera && (X.fov = Si * 2 * Math.atan(1 / X.projectionMatrix.elements[5]), X.zoom = 1);
    }
    this.getCamera = function() {
      return S;
    }, this.getFoveation = function() {
      if (!(d === null && p === null))
        return l;
    }, this.setFoveation = function(X) {
      l = X, d !== null && (d.fixedFoveation = X), p !== null && p.fixedFoveation !== void 0 && (p.fixedFoveation = X);
    }, this.hasDepthSensing = function() {
      return _.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return _.getMesh(S);
    };
    let mt = null;
    function At(X, et) {
      if (h = et.getViewerPose(c || a), g = et, h !== null) {
        const dt = h.views;
        p !== null && (t.setRenderTargetFramebuffer(b, p.framebuffer), t.setRenderTarget(b));
        let it = !1;
        dt.length !== S.cameras.length && (S.cameras.length = 0, it = !0);
        for (let Tt = 0; Tt < dt.length; Tt++) {
          const Lt = dt[Tt];
          let ee = null;
          if (p !== null)
            ee = p.getViewport(Lt);
          else {
            const ie = u.getViewSubImage(d, Lt);
            ee = ie.viewport, Tt === 0 && (t.setRenderTargetTextures(
              b,
              ie.colorTexture,
              d.ignoreDepthValues ? void 0 : ie.depthStencilTexture
            ), t.setRenderTarget(b));
          }
          let zt = v[Tt];
          zt === void 0 && (zt = new Pe(), zt.layers.enable(Tt), zt.viewport = new $t(), v[Tt] = zt), zt.matrix.fromArray(Lt.transform.matrix), zt.matrix.decompose(zt.position, zt.quaternion, zt.scale), zt.projectionMatrix.fromArray(Lt.projectionMatrix), zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(), zt.viewport.set(ee.x, ee.y, ee.width, ee.height), Tt === 0 && (S.matrix.copy(zt.matrix), S.matrix.decompose(S.position, S.quaternion, S.scale)), it === !0 && S.cameras.push(zt);
        }
        const Mt = i.enabledFeatures;
        if (Mt && Mt.includes("depth-sensing")) {
          const Tt = u.getDepthInformation(dt[0]);
          Tt && Tt.isValid && Tt.texture && _.init(t, Tt, i.renderState);
        }
      }
      for (let dt = 0; dt < M.length; dt++) {
        const it = y[dt], Mt = M[dt];
        it !== null && Mt !== void 0 && Mt.update(it, et, c || a);
      }
      mt && mt(X, et), et.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: et }), g = null;
    }
    const Ht = new Ao();
    Ht.setAnimationLoop(At), this.setAnimationLoop = function(X) {
      mt = X;
    }, this.dispose = function() {
    };
  }
}
const En = /* @__PURE__ */ new qe(), Hf = /* @__PURE__ */ new Gt();
function Wf(s, t) {
  function e(m, f) {
    m.matrixAutoUpdate === !0 && m.updateMatrix(), f.value.copy(m.matrix);
  }
  function n(m, f) {
    f.color.getRGB(m.fogColor.value, ho(s)), f.isFog ? (m.fogNear.value = f.near, m.fogFar.value = f.far) : f.isFogExp2 && (m.fogDensity.value = f.density);
  }
  function i(m, f, b, M, y) {
    f.isMeshBasicMaterial || f.isMeshLambertMaterial ? r(m, f) : f.isMeshToonMaterial ? (r(m, f), u(m, f)) : f.isMeshPhongMaterial ? (r(m, f), h(m, f)) : f.isMeshStandardMaterial ? (r(m, f), d(m, f), f.isMeshPhysicalMaterial && p(m, f, y)) : f.isMeshMatcapMaterial ? (r(m, f), g(m, f)) : f.isMeshDepthMaterial ? r(m, f) : f.isMeshDistanceMaterial ? (r(m, f), _(m, f)) : f.isMeshNormalMaterial ? r(m, f) : f.isLineBasicMaterial ? (a(m, f), f.isLineDashedMaterial && o(m, f)) : f.isPointsMaterial ? l(m, f, b, M) : f.isSpriteMaterial ? c(m, f) : f.isShadowMaterial ? (m.color.value.copy(f.color), m.opacity.value = f.opacity) : f.isShaderMaterial && (f.uniformsNeedUpdate = !1);
  }
  function r(m, f) {
    m.opacity.value = f.opacity, f.color && m.diffuse.value.copy(f.color), f.emissive && m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity), f.map && (m.map.value = f.map, e(f.map, m.mapTransform)), f.alphaMap && (m.alphaMap.value = f.alphaMap, e(f.alphaMap, m.alphaMapTransform)), f.bumpMap && (m.bumpMap.value = f.bumpMap, e(f.bumpMap, m.bumpMapTransform), m.bumpScale.value = f.bumpScale, f.side === 1 && (m.bumpScale.value *= -1)), f.normalMap && (m.normalMap.value = f.normalMap, e(f.normalMap, m.normalMapTransform), m.normalScale.value.copy(f.normalScale), f.side === 1 && m.normalScale.value.negate()), f.displacementMap && (m.displacementMap.value = f.displacementMap, e(f.displacementMap, m.displacementMapTransform), m.displacementScale.value = f.displacementScale, m.displacementBias.value = f.displacementBias), f.emissiveMap && (m.emissiveMap.value = f.emissiveMap, e(f.emissiveMap, m.emissiveMapTransform)), f.specularMap && (m.specularMap.value = f.specularMap, e(f.specularMap, m.specularMapTransform)), f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest);
    const b = t.get(f), M = b.envMap, y = b.envMapRotation;
    M && (m.envMap.value = M, En.copy(y), En.x *= -1, En.y *= -1, En.z *= -1, M.isCubeTexture && M.isRenderTargetTexture === !1 && (En.y *= -1, En.z *= -1), m.envMapRotation.value.setFromMatrix4(Hf.makeRotationFromEuler(En)), m.flipEnvMap.value = M.isCubeTexture && M.isRenderTargetTexture === !1 ? -1 : 1, m.reflectivity.value = f.reflectivity, m.ior.value = f.ior, m.refractionRatio.value = f.refractionRatio), f.lightMap && (m.lightMap.value = f.lightMap, m.lightMapIntensity.value = f.lightMapIntensity, e(f.lightMap, m.lightMapTransform)), f.aoMap && (m.aoMap.value = f.aoMap, m.aoMapIntensity.value = f.aoMapIntensity, e(f.aoMap, m.aoMapTransform));
  }
  function a(m, f) {
    m.diffuse.value.copy(f.color), m.opacity.value = f.opacity, f.map && (m.map.value = f.map, e(f.map, m.mapTransform));
  }
  function o(m, f) {
    m.dashSize.value = f.dashSize, m.totalSize.value = f.dashSize + f.gapSize, m.scale.value = f.scale;
  }
  function l(m, f, b, M) {
    m.diffuse.value.copy(f.color), m.opacity.value = f.opacity, m.size.value = f.size * b, m.scale.value = M * 0.5, f.map && (m.map.value = f.map, e(f.map, m.uvTransform)), f.alphaMap && (m.alphaMap.value = f.alphaMap, e(f.alphaMap, m.alphaMapTransform)), f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest);
  }
  function c(m, f) {
    m.diffuse.value.copy(f.color), m.opacity.value = f.opacity, m.rotation.value = f.rotation, f.map && (m.map.value = f.map, e(f.map, m.mapTransform)), f.alphaMap && (m.alphaMap.value = f.alphaMap, e(f.alphaMap, m.alphaMapTransform)), f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest);
  }
  function h(m, f) {
    m.specular.value.copy(f.specular), m.shininess.value = Math.max(f.shininess, 1e-4);
  }
  function u(m, f) {
    f.gradientMap && (m.gradientMap.value = f.gradientMap);
  }
  function d(m, f) {
    m.metalness.value = f.metalness, f.metalnessMap && (m.metalnessMap.value = f.metalnessMap, e(f.metalnessMap, m.metalnessMapTransform)), m.roughness.value = f.roughness, f.roughnessMap && (m.roughnessMap.value = f.roughnessMap, e(f.roughnessMap, m.roughnessMapTransform)), f.envMap && (m.envMapIntensity.value = f.envMapIntensity);
  }
  function p(m, f, b) {
    m.ior.value = f.ior, f.sheen > 0 && (m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen), m.sheenRoughness.value = f.sheenRoughness, f.sheenColorMap && (m.sheenColorMap.value = f.sheenColorMap, e(f.sheenColorMap, m.sheenColorMapTransform)), f.sheenRoughnessMap && (m.sheenRoughnessMap.value = f.sheenRoughnessMap, e(f.sheenRoughnessMap, m.sheenRoughnessMapTransform))), f.clearcoat > 0 && (m.clearcoat.value = f.clearcoat, m.clearcoatRoughness.value = f.clearcoatRoughness, f.clearcoatMap && (m.clearcoatMap.value = f.clearcoatMap, e(f.clearcoatMap, m.clearcoatMapTransform)), f.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = f.clearcoatRoughnessMap, e(f.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), f.clearcoatNormalMap && (m.clearcoatNormalMap.value = f.clearcoatNormalMap, e(f.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale), f.side === 1 && m.clearcoatNormalScale.value.negate())), f.dispersion > 0 && (m.dispersion.value = f.dispersion), f.iridescence > 0 && (m.iridescence.value = f.iridescence, m.iridescenceIOR.value = f.iridescenceIOR, m.iridescenceThicknessMinimum.value = f.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = f.iridescenceThicknessRange[1], f.iridescenceMap && (m.iridescenceMap.value = f.iridescenceMap, e(f.iridescenceMap, m.iridescenceMapTransform)), f.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = f.iridescenceThicknessMap, e(f.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), f.transmission > 0 && (m.transmission.value = f.transmission, m.transmissionSamplerMap.value = b.texture, m.transmissionSamplerSize.value.set(b.width, b.height), f.transmissionMap && (m.transmissionMap.value = f.transmissionMap, e(f.transmissionMap, m.transmissionMapTransform)), m.thickness.value = f.thickness, f.thicknessMap && (m.thicknessMap.value = f.thicknessMap, e(f.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = f.attenuationDistance, m.attenuationColor.value.copy(f.attenuationColor)), f.anisotropy > 0 && (m.anisotropyVector.value.set(f.anisotropy * Math.cos(f.anisotropyRotation), f.anisotropy * Math.sin(f.anisotropyRotation)), f.anisotropyMap && (m.anisotropyMap.value = f.anisotropyMap, e(f.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = f.specularIntensity, m.specularColor.value.copy(f.specularColor), f.specularColorMap && (m.specularColorMap.value = f.specularColorMap, e(f.specularColorMap, m.specularColorMapTransform)), f.specularIntensityMap && (m.specularIntensityMap.value = f.specularIntensityMap, e(f.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function g(m, f) {
    f.matcap && (m.matcap.value = f.matcap);
  }
  function _(m, f) {
    const b = t.get(f).light;
    m.referencePosition.value.setFromMatrixPosition(b.matrixWorld), m.nearDistance.value = b.shadow.camera.near, m.farDistance.value = b.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: i
  };
}
function Xf(s, t, e, n) {
  let i = {}, r = {}, a = [];
  const o = s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(b, M) {
    const y = M.program;
    n.uniformBlockBinding(b, y);
  }
  function c(b, M) {
    let y = i[b.id];
    y === void 0 && (g(b), y = h(b), i[b.id] = y, b.addEventListener("dispose", m));
    const A = M.program;
    n.updateUBOMapping(b, A);
    const w = t.render.frame;
    r[b.id] !== w && (d(b), r[b.id] = w);
  }
  function h(b) {
    const M = u();
    b.__bindingPointIndex = M;
    const y = s.createBuffer(), A = b.__size, w = b.usage;
    return s.bindBuffer(s.UNIFORM_BUFFER, y), s.bufferData(s.UNIFORM_BUFFER, A, w), s.bindBuffer(s.UNIFORM_BUFFER, null), s.bindBufferBase(s.UNIFORM_BUFFER, M, y), y;
  }
  function u() {
    for (let b = 0; b < o; b++)
      if (a.indexOf(b) === -1)
        return a.push(b), b;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function d(b) {
    const M = i[b.id], y = b.uniforms, A = b.__cache;
    s.bindBuffer(s.UNIFORM_BUFFER, M);
    for (let w = 0, R = y.length; w < R; w++) {
      const P = Array.isArray(y[w]) ? y[w] : [y[w]];
      for (let v = 0, S = P.length; v < S; v++) {
        const L = P[v];
        if (p(L, w, v, A) === !0) {
          const B = L.__offset, F = Array.isArray(L.value) ? L.value : [L.value];
          let H = 0;
          for (let q = 0; q < F.length; q++) {
            const k = F[q], $ = _(k);
            typeof k == "number" || typeof k == "boolean" ? (L.__data[0] = k, s.bufferSubData(s.UNIFORM_BUFFER, B + H, L.__data)) : k.isMatrix3 ? (L.__data[0] = k.elements[0], L.__data[1] = k.elements[1], L.__data[2] = k.elements[2], L.__data[3] = 0, L.__data[4] = k.elements[3], L.__data[5] = k.elements[4], L.__data[6] = k.elements[5], L.__data[7] = 0, L.__data[8] = k.elements[6], L.__data[9] = k.elements[7], L.__data[10] = k.elements[8], L.__data[11] = 0) : (k.toArray(L.__data, H), H += $.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          s.bufferSubData(s.UNIFORM_BUFFER, B, L.__data);
        }
      }
    }
    s.bindBuffer(s.UNIFORM_BUFFER, null);
  }
  function p(b, M, y, A) {
    const w = b.value, R = M + "_" + y;
    if (A[R] === void 0)
      return typeof w == "number" || typeof w == "boolean" ? A[R] = w : A[R] = w.clone(), !0;
    {
      const P = A[R];
      if (typeof w == "number" || typeof w == "boolean") {
        if (P !== w)
          return A[R] = w, !0;
      } else if (P.equals(w) === !1)
        return P.copy(w), !0;
    }
    return !1;
  }
  function g(b) {
    const M = b.uniforms;
    let y = 0;
    const A = 16;
    for (let R = 0, P = M.length; R < P; R++) {
      const v = Array.isArray(M[R]) ? M[R] : [M[R]];
      for (let S = 0, L = v.length; S < L; S++) {
        const B = v[S], F = Array.isArray(B.value) ? B.value : [B.value];
        for (let H = 0, q = F.length; H < q; H++) {
          const k = F[H], $ = _(k), z = y % A, nt = z % $.boundary, j = z + nt;
          y += nt, j !== 0 && A - j < $.storage && (y += A - j), B.__data = new Float32Array($.storage / Float32Array.BYTES_PER_ELEMENT), B.__offset = y, y += $.storage;
        }
      }
    }
    const w = y % A;
    return w > 0 && (y += A - w), b.__size = y, b.__cache = {}, this;
  }
  function _(b) {
    const M = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof b == "number" || typeof b == "boolean" ? (M.boundary = 4, M.storage = 4) : b.isVector2 ? (M.boundary = 8, M.storage = 8) : b.isVector3 || b.isColor ? (M.boundary = 16, M.storage = 12) : b.isVector4 ? (M.boundary = 16, M.storage = 16) : b.isMatrix3 ? (M.boundary = 48, M.storage = 48) : b.isMatrix4 ? (M.boundary = 64, M.storage = 64) : b.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", b), M;
  }
  function m(b) {
    const M = b.target;
    M.removeEventListener("dispose", m);
    const y = a.indexOf(M.__bindingPointIndex);
    a.splice(y, 1), s.deleteBuffer(i[M.id]), delete i[M.id], delete r[M.id];
  }
  function f() {
    for (const b in i)
      s.deleteBuffer(i[b]);
    a = [], i = {}, r = {};
  }
  return {
    bind: l,
    update: c,
    dispose: f
  };
}
class qf {
  constructor(t = {}) {
    const {
      canvas: e = ul(),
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
    let p;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      p = n.getContextAttributes().alpha;
    } else
      p = a;
    const g = new Uint32Array(4), _ = new Int32Array(4);
    let m = null, f = null;
    const b = [], M = [];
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
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = oe, this.toneMapping = 0, this.toneMappingExposure = 1;
    const y = this;
    let A = !1, w = 0, R = 0, P = null, v = -1, S = null;
    const L = new $t(), B = new $t();
    let F = null;
    const H = new Vt(0);
    let q = 0, k = e.width, $ = e.height, z = 1, nt = null, j = null;
    const mt = new $t(0, 0, k, $), At = new $t(0, 0, k, $);
    let Ht = !1;
    const X = new mr();
    let et = !1, dt = !1;
    this.transmissionResolutionScale = 1;
    const it = new Gt(), Mt = new Gt(), Tt = new C(), Lt = new $t(), ee = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let zt = !1;
    function ie() {
      return P === null ? z : 1;
    }
    let I = n;
    function ve(E, U) {
      return e.getContext(E, U);
    }
    try {
      const E = {
        alpha: !0,
        depth: i,
        stencil: r,
        antialias: o,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: h,
        failIfMajorPerformanceCaveat: u
      };
      if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r172"), e.addEventListener("webglcontextlost", Z, !1), e.addEventListener("webglcontextrestored", ht, !1), e.addEventListener("webglcontextcreationerror", ct, !1), I === null) {
        const U = "webgl2";
        if (I = ve(U, E), I === null)
          throw ve(U) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (E) {
      throw console.error("THREE.WebGLRenderer: " + E.message), E;
    }
    let Ot, Bt, yt, Jt, St, T, x, O, K, J, Y, xt, st, ut, kt, Q, gt, wt, Rt, _t, Wt, Ut, ne, D;
    function ot() {
      Ot = new td(I), Ot.init(), Ut = new Of(I, Ot), Bt = new $u(I, Ot, t, Ut), yt = new Nf(I, Ot), Bt.reverseDepthBuffer && d && yt.buffers.depth.setReversed(!0), Jt = new id(I), St = new Mf(), T = new Ff(I, Ot, yt, St, Bt, Ut, Jt), x = new Zu(y), O = new Qu(y), K = new hc(I), ne = new qu(I, K), J = new ed(I, K, Jt, ne), Y = new rd(I, J, K, Jt), Rt = new sd(I, Bt, T), Q = new Ku(St), xt = new yf(y, x, O, Ot, Bt, ne, Q), st = new Wf(y, St), ut = new bf(), kt = new Pf(Ot), wt = new Xu(y, x, O, yt, Y, p, l), gt = new Df(y, Y, Bt), D = new Xf(I, Jt, Bt, yt), _t = new Yu(I, Ot, Jt), Wt = new nd(I, Ot, Jt), Jt.programs = xt.programs, y.capabilities = Bt, y.extensions = Ot, y.properties = St, y.renderLists = ut, y.shadowMap = gt, y.state = yt, y.info = Jt;
    }
    ot();
    const W = new Vf(y, I);
    this.xr = W, this.getContext = function() {
      return I;
    }, this.getContextAttributes = function() {
      return I.getContextAttributes();
    }, this.forceContextLoss = function() {
      const E = Ot.get("WEBGL_lose_context");
      E && E.loseContext();
    }, this.forceContextRestore = function() {
      const E = Ot.get("WEBGL_lose_context");
      E && E.restoreContext();
    }, this.getPixelRatio = function() {
      return z;
    }, this.setPixelRatio = function(E) {
      E !== void 0 && (z = E, this.setSize(k, $, !1));
    }, this.getSize = function(E) {
      return E.set(k, $);
    }, this.setSize = function(E, U, G = !0) {
      if (W.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      k = E, $ = U, e.width = Math.floor(E * z), e.height = Math.floor(U * z), G === !0 && (e.style.width = E + "px", e.style.height = U + "px"), this.setViewport(0, 0, E, U);
    }, this.getDrawingBufferSize = function(E) {
      return E.set(k * z, $ * z).floor();
    }, this.setDrawingBufferSize = function(E, U, G) {
      k = E, $ = U, z = G, e.width = Math.floor(E * G), e.height = Math.floor(U * G), this.setViewport(0, 0, E, U);
    }, this.getCurrentViewport = function(E) {
      return E.copy(L);
    }, this.getViewport = function(E) {
      return E.copy(mt);
    }, this.setViewport = function(E, U, G, V) {
      E.isVector4 ? mt.set(E.x, E.y, E.z, E.w) : mt.set(E, U, G, V), yt.viewport(L.copy(mt).multiplyScalar(z).round());
    }, this.getScissor = function(E) {
      return E.copy(At);
    }, this.setScissor = function(E, U, G, V) {
      E.isVector4 ? At.set(E.x, E.y, E.z, E.w) : At.set(E, U, G, V), yt.scissor(B.copy(At).multiplyScalar(z).round());
    }, this.getScissorTest = function() {
      return Ht;
    }, this.setScissorTest = function(E) {
      yt.setScissorTest(Ht = E);
    }, this.setOpaqueSort = function(E) {
      nt = E;
    }, this.setTransparentSort = function(E) {
      j = E;
    }, this.getClearColor = function(E) {
      return E.copy(wt.getClearColor());
    }, this.setClearColor = function() {
      wt.setClearColor.apply(wt, arguments);
    }, this.getClearAlpha = function() {
      return wt.getClearAlpha();
    }, this.setClearAlpha = function() {
      wt.setClearAlpha.apply(wt, arguments);
    }, this.clear = function(E = !0, U = !0, G = !0) {
      let V = 0;
      if (E) {
        let N = !1;
        if (P !== null) {
          const tt = P.texture.format;
          N = tt === 1033 || tt === 1031 || tt === 1029;
        }
        if (N) {
          const tt = P.texture.type, lt = tt === 1009 || tt === 1014 || tt === 1012 || tt === 1020 || tt === 1017 || tt === 1018, pt = wt.getClearColor(), vt = wt.getClearAlpha(), Ct = pt.r, Pt = pt.g, Et = pt.b;
          lt ? (g[0] = Ct, g[1] = Pt, g[2] = Et, g[3] = vt, I.clearBufferuiv(I.COLOR, 0, g)) : (_[0] = Ct, _[1] = Pt, _[2] = Et, _[3] = vt, I.clearBufferiv(I.COLOR, 0, _));
        } else
          V |= I.COLOR_BUFFER_BIT;
      }
      U && (V |= I.DEPTH_BUFFER_BIT), G && (V |= I.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), I.clear(V);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", Z, !1), e.removeEventListener("webglcontextrestored", ht, !1), e.removeEventListener("webglcontextcreationerror", ct, !1), wt.dispose(), ut.dispose(), kt.dispose(), St.dispose(), x.dispose(), O.dispose(), Y.dispose(), ne.dispose(), D.dispose(), xt.dispose(), W.dispose(), W.removeEventListener("sessionstart", Mr), W.removeEventListener("sessionend", Er), gn.stop();
    };
    function Z(E) {
      E.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), A = !0;
    }
    function ht() {
      console.log("THREE.WebGLRenderer: Context Restored."), A = !1;
      const E = Jt.autoReset, U = gt.enabled, G = gt.autoUpdate, V = gt.needsUpdate, N = gt.type;
      ot(), Jt.autoReset = E, gt.enabled = U, gt.autoUpdate = G, gt.needsUpdate = V, gt.type = N;
    }
    function ct(E) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", E.statusMessage);
    }
    function It(E) {
      const U = E.target;
      U.removeEventListener("dispose", It), re(U);
    }
    function re(E) {
      xe(E), St.remove(E);
    }
    function xe(E) {
      const U = St.get(E).programs;
      U !== void 0 && (U.forEach(function(G) {
        xt.releaseProgram(G);
      }), E.isShaderMaterial && xt.releaseShaderCache(E));
    }
    this.renderBufferDirect = function(E, U, G, V, N, tt) {
      U === null && (U = ee);
      const lt = N.isMesh && N.matrixWorld.determinant() < 0, pt = Vo(E, U, G, V, N);
      yt.setMaterial(V, lt);
      let vt = G.index, Ct = 1;
      if (V.wireframe === !0) {
        if (vt = J.getWireframeAttribute(G), vt === void 0) return;
        Ct = 2;
      }
      const Pt = G.drawRange, Et = G.attributes.position;
      let Xt = Pt.start * Ct, Kt = (Pt.start + Pt.count) * Ct;
      tt !== null && (Xt = Math.max(Xt, tt.start * Ct), Kt = Math.min(Kt, (tt.start + tt.count) * Ct)), vt !== null ? (Xt = Math.max(Xt, 0), Kt = Math.min(Kt, vt.count)) : Et != null && (Xt = Math.max(Xt, 0), Kt = Math.min(Kt, Et.count));
      const le = Kt - Xt;
      if (le < 0 || le === 1 / 0) return;
      ne.setup(N, V, pt, G, vt);
      let ae, qt = _t;
      if (vt !== null && (ae = K.get(vt), qt = Wt, qt.setIndex(ae)), N.isMesh)
        V.wireframe === !0 ? (yt.setLineWidth(V.wireframeLinewidth * ie()), qt.setMode(I.LINES)) : qt.setMode(I.TRIANGLES);
      else if (N.isLine) {
        let bt = V.linewidth;
        bt === void 0 && (bt = 1), yt.setLineWidth(bt * ie()), N.isLineSegments ? qt.setMode(I.LINES) : N.isLineLoop ? qt.setMode(I.LINE_LOOP) : qt.setMode(I.LINE_STRIP);
      } else N.isPoints ? qt.setMode(I.POINTS) : N.isSprite && qt.setMode(I.TRIANGLES);
      if (N.isBatchedMesh)
        if (N._multiDrawInstances !== null)
          qt.renderMultiDrawInstances(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount, N._multiDrawInstances);
        else if (Ot.get("WEBGL_multi_draw"))
          qt.renderMultiDraw(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount);
        else {
          const bt = N._multiDrawStarts, ge = N._multiDrawCounts, Zt = N._multiDrawCount, ke = vt ? K.get(vt).bytesPerElement : 1, Pn = St.get(V).currentProgram.getUniforms();
          for (let Le = 0; Le < Zt; Le++)
            Pn.setValue(I, "_gl_DrawID", Le), qt.render(bt[Le] / ke, ge[Le]);
        }
      else if (N.isInstancedMesh)
        qt.renderInstances(Xt, le, N.count);
      else if (G.isInstancedBufferGeometry) {
        const bt = G._maxInstanceCount !== void 0 ? G._maxInstanceCount : 1 / 0, ge = Math.min(G.instanceCount, bt);
        qt.renderInstances(Xt, le, ge);
      } else
        qt.render(Xt, le);
    };
    function jt(E, U, G) {
      E.transparent === !0 && E.side === 2 && E.forceSinglePass === !1 ? (E.side = 1, E.needsUpdate = !0, Ai(E, U, G), E.side = 0, E.needsUpdate = !0, Ai(E, U, G), E.side = 2) : Ai(E, U, G);
    }
    this.compile = function(E, U, G = null) {
      G === null && (G = E), f = kt.get(G), f.init(U), M.push(f), G.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (f.pushLight(N), N.castShadow && f.pushShadow(N));
      }), E !== G && E.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (f.pushLight(N), N.castShadow && f.pushShadow(N));
      }), f.setupLights();
      const V = /* @__PURE__ */ new Set();
      return E.traverse(function(N) {
        if (!(N.isMesh || N.isPoints || N.isLine || N.isSprite))
          return;
        const tt = N.material;
        if (tt)
          if (Array.isArray(tt))
            for (let lt = 0; lt < tt.length; lt++) {
              const pt = tt[lt];
              jt(pt, G, N), V.add(pt);
            }
          else
            jt(tt, G, N), V.add(tt);
      }), M.pop(), f = null, V;
    }, this.compileAsync = function(E, U, G = null) {
      const V = this.compile(E, U, G);
      return new Promise((N) => {
        function tt() {
          if (V.forEach(function(lt) {
            St.get(lt).currentProgram.isReady() && V.delete(lt);
          }), V.size === 0) {
            N(E);
            return;
          }
          setTimeout(tt, 10);
        }
        Ot.get("KHR_parallel_shader_compile") !== null ? tt() : setTimeout(tt, 10);
      });
    };
    let Be = null;
    function je(E) {
      Be && Be(E);
    }
    function Mr() {
      gn.stop();
    }
    function Er() {
      gn.start();
    }
    const gn = new Ao();
    gn.setAnimationLoop(je), typeof self < "u" && gn.setContext(self), this.setAnimationLoop = function(E) {
      Be = E, W.setAnimationLoop(E), E === null ? gn.stop() : gn.start();
    }, W.addEventListener("sessionstart", Mr), W.addEventListener("sessionend", Er), this.render = function(E, U) {
      if (U !== void 0 && U.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (A === !0) return;
      if (E.matrixWorldAutoUpdate === !0 && E.updateMatrixWorld(), U.parent === null && U.matrixWorldAutoUpdate === !0 && U.updateMatrixWorld(), W.enabled === !0 && W.isPresenting === !0 && (W.cameraAutoUpdate === !0 && W.updateCamera(U), U = W.getCamera()), E.isScene === !0 && E.onBeforeRender(y, E, U, P), f = kt.get(E, M.length), f.init(U), M.push(f), Mt.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), X.setFromProjectionMatrix(Mt), dt = this.localClippingEnabled, et = Q.init(this.clippingPlanes, dt), m = ut.get(E, b.length), m.init(), b.push(m), W.enabled === !0 && W.isPresenting === !0) {
        const tt = y.xr.getDepthSensingMesh();
        tt !== null && hs(tt, U, -1 / 0, y.sortObjects);
      }
      hs(E, U, 0, y.sortObjects), m.finish(), y.sortObjects === !0 && m.sort(nt, j), zt = W.enabled === !1 || W.isPresenting === !1 || W.hasDepthSensing() === !1, zt && wt.addToRenderList(m, E), this.info.render.frame++, et === !0 && Q.beginShadows();
      const G = f.state.shadowsArray;
      gt.render(G, E, U), et === !0 && Q.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const V = m.opaque, N = m.transmissive;
      if (f.setupLights(), U.isArrayCamera) {
        const tt = U.cameras;
        if (N.length > 0)
          for (let lt = 0, pt = tt.length; lt < pt; lt++) {
            const vt = tt[lt];
            Tr(V, N, E, vt);
          }
        zt && wt.render(E);
        for (let lt = 0, pt = tt.length; lt < pt; lt++) {
          const vt = tt[lt];
          br(m, E, vt, vt.viewport);
        }
      } else
        N.length > 0 && Tr(V, N, E, U), zt && wt.render(E), br(m, E, U);
      P !== null && R === 0 && (T.updateMultisampleRenderTarget(P), T.updateRenderTargetMipmap(P)), E.isScene === !0 && E.onAfterRender(y, E, U), ne.resetDefaultState(), v = -1, S = null, M.pop(), M.length > 0 ? (f = M[M.length - 1], et === !0 && Q.setGlobalState(y.clippingPlanes, f.state.camera)) : f = null, b.pop(), b.length > 0 ? m = b[b.length - 1] : m = null;
    };
    function hs(E, U, G, V) {
      if (E.visible === !1) return;
      if (E.layers.test(U.layers)) {
        if (E.isGroup)
          G = E.renderOrder;
        else if (E.isLOD)
          E.autoUpdate === !0 && E.update(U);
        else if (E.isLight)
          f.pushLight(E), E.castShadow && f.pushShadow(E);
        else if (E.isSprite) {
          if (!E.frustumCulled || X.intersectsSprite(E)) {
            V && Lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);
            const lt = Y.update(E), pt = E.material;
            pt.visible && m.push(E, lt, pt, G, Lt.z, null);
          }
        } else if ((E.isMesh || E.isLine || E.isPoints) && (!E.frustumCulled || X.intersectsObject(E))) {
          const lt = Y.update(E), pt = E.material;
          if (V && (E.boundingSphere !== void 0 ? (E.boundingSphere === null && E.computeBoundingSphere(), Lt.copy(E.boundingSphere.center)) : (lt.boundingSphere === null && lt.computeBoundingSphere(), Lt.copy(lt.boundingSphere.center)), Lt.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)), Array.isArray(pt)) {
            const vt = lt.groups;
            for (let Ct = 0, Pt = vt.length; Ct < Pt; Ct++) {
              const Et = vt[Ct], Xt = pt[Et.materialIndex];
              Xt && Xt.visible && m.push(E, lt, Xt, G, Lt.z, Et);
            }
          } else pt.visible && m.push(E, lt, pt, G, Lt.z, null);
        }
      }
      const tt = E.children;
      for (let lt = 0, pt = tt.length; lt < pt; lt++)
        hs(tt[lt], U, G, V);
    }
    function br(E, U, G, V) {
      const N = E.opaque, tt = E.transmissive, lt = E.transparent;
      f.setupLightsView(G), et === !0 && Q.setGlobalState(y.clippingPlanes, G), V && yt.viewport(L.copy(V)), N.length > 0 && wi(N, U, G), tt.length > 0 && wi(tt, U, G), lt.length > 0 && wi(lt, U, G), yt.buffers.depth.setTest(!0), yt.buffers.depth.setMask(!0), yt.buffers.color.setMask(!0), yt.setPolygonOffset(!1);
    }
    function Tr(E, U, G, V) {
      if ((G.isScene === !0 ? G.overrideMaterial : null) !== null)
        return;
      f.state.transmissionRenderTarget[V.id] === void 0 && (f.state.transmissionRenderTarget[V.id] = new Rn(1, 1, {
        generateMipmaps: !0,
        type: Ot.has("EXT_color_buffer_half_float") || Ot.has("EXT_color_buffer_float") ? 1016 : 1009,
        minFilter: 1008,
        samples: 4,
        stencilBuffer: r,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: Yt.workingColorSpace
      }));
      const tt = f.state.transmissionRenderTarget[V.id], lt = V.viewport || L;
      tt.setSize(lt.z * y.transmissionResolutionScale, lt.w * y.transmissionResolutionScale);
      const pt = y.getRenderTarget();
      y.setRenderTarget(tt), y.getClearColor(H), q = y.getClearAlpha(), q < 1 && y.setClearColor(16777215, 0.5), y.clear(), zt && wt.render(G);
      const vt = y.toneMapping;
      y.toneMapping = 0;
      const Ct = V.viewport;
      if (V.viewport !== void 0 && (V.viewport = void 0), f.setupLightsView(V), et === !0 && Q.setGlobalState(y.clippingPlanes, V), wi(E, G, V), T.updateMultisampleRenderTarget(tt), T.updateRenderTargetMipmap(tt), Ot.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Pt = !1;
        for (let Et = 0, Xt = U.length; Et < Xt; Et++) {
          const Kt = U[Et], le = Kt.object, ae = Kt.geometry, qt = Kt.material, bt = Kt.group;
          if (qt.side === 2 && le.layers.test(V.layers)) {
            const ge = qt.side;
            qt.side = 1, qt.needsUpdate = !0, wr(le, G, V, ae, qt, bt), qt.side = ge, qt.needsUpdate = !0, Pt = !0;
          }
        }
        Pt === !0 && (T.updateMultisampleRenderTarget(tt), T.updateRenderTargetMipmap(tt));
      }
      y.setRenderTarget(pt), y.setClearColor(H, q), Ct !== void 0 && (V.viewport = Ct), y.toneMapping = vt;
    }
    function wi(E, U, G) {
      const V = U.isScene === !0 ? U.overrideMaterial : null;
      for (let N = 0, tt = E.length; N < tt; N++) {
        const lt = E[N], pt = lt.object, vt = lt.geometry, Ct = V === null ? lt.material : V, Pt = lt.group;
        pt.layers.test(G.layers) && wr(pt, U, G, vt, Ct, Pt);
      }
    }
    function wr(E, U, G, V, N, tt) {
      E.onBeforeRender(y, U, G, V, N, tt), E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse, E.matrixWorld), E.normalMatrix.getNormalMatrix(E.modelViewMatrix), N.onBeforeRender(y, U, G, V, E, tt), N.transparent === !0 && N.side === 2 && N.forceSinglePass === !1 ? (N.side = 1, N.needsUpdate = !0, y.renderBufferDirect(G, U, V, N, E, tt), N.side = 0, N.needsUpdate = !0, y.renderBufferDirect(G, U, V, N, E, tt), N.side = 2) : y.renderBufferDirect(G, U, V, N, E, tt), E.onAfterRender(y, U, G, V, N, tt);
    }
    function Ai(E, U, G) {
      U.isScene !== !0 && (U = ee);
      const V = St.get(E), N = f.state.lights, tt = f.state.shadowsArray, lt = N.state.version, pt = xt.getParameters(E, N.state, tt, U, G), vt = xt.getProgramCacheKey(pt);
      let Ct = V.programs;
      V.environment = E.isMeshStandardMaterial ? U.environment : null, V.fog = U.fog, V.envMap = (E.isMeshStandardMaterial ? O : x).get(E.envMap || V.environment), V.envMapRotation = V.environment !== null && E.envMap === null ? U.environmentRotation : E.envMapRotation, Ct === void 0 && (E.addEventListener("dispose", It), Ct = /* @__PURE__ */ new Map(), V.programs = Ct);
      let Pt = Ct.get(vt);
      if (Pt !== void 0) {
        if (V.currentProgram === Pt && V.lightsStateVersion === lt)
          return Rr(E, pt), Pt;
      } else
        pt.uniforms = xt.getUniforms(E), E.onBeforeCompile(pt, y), Pt = xt.acquireProgram(pt, vt), Ct.set(vt, Pt), V.uniforms = pt.uniforms;
      const Et = V.uniforms;
      return (!E.isShaderMaterial && !E.isRawShaderMaterial || E.clipping === !0) && (Et.clippingPlanes = Q.uniform), Rr(E, pt), V.needsLights = Wo(E), V.lightsStateVersion = lt, V.needsLights && (Et.ambientLightColor.value = N.state.ambient, Et.lightProbe.value = N.state.probe, Et.directionalLights.value = N.state.directional, Et.directionalLightShadows.value = N.state.directionalShadow, Et.spotLights.value = N.state.spot, Et.spotLightShadows.value = N.state.spotShadow, Et.rectAreaLights.value = N.state.rectArea, Et.ltc_1.value = N.state.rectAreaLTC1, Et.ltc_2.value = N.state.rectAreaLTC2, Et.pointLights.value = N.state.point, Et.pointLightShadows.value = N.state.pointShadow, Et.hemisphereLights.value = N.state.hemi, Et.directionalShadowMap.value = N.state.directionalShadowMap, Et.directionalShadowMatrix.value = N.state.directionalShadowMatrix, Et.spotShadowMap.value = N.state.spotShadowMap, Et.spotLightMatrix.value = N.state.spotLightMatrix, Et.spotLightMap.value = N.state.spotLightMap, Et.pointShadowMap.value = N.state.pointShadowMap, Et.pointShadowMatrix.value = N.state.pointShadowMatrix), V.currentProgram = Pt, V.uniformsList = null, Pt;
    }
    function Ar(E) {
      if (E.uniformsList === null) {
        const U = E.currentProgram.getUniforms();
        E.uniformsList = ts.seqWithValue(U.seq, E.uniforms);
      }
      return E.uniformsList;
    }
    function Rr(E, U) {
      const G = St.get(E);
      G.outputColorSpace = U.outputColorSpace, G.batching = U.batching, G.batchingColor = U.batchingColor, G.instancing = U.instancing, G.instancingColor = U.instancingColor, G.instancingMorph = U.instancingMorph, G.skinning = U.skinning, G.morphTargets = U.morphTargets, G.morphNormals = U.morphNormals, G.morphColors = U.morphColors, G.morphTargetsCount = U.morphTargetsCount, G.numClippingPlanes = U.numClippingPlanes, G.numIntersection = U.numClipIntersection, G.vertexAlphas = U.vertexAlphas, G.vertexTangents = U.vertexTangents, G.toneMapping = U.toneMapping;
    }
    function Vo(E, U, G, V, N) {
      U.isScene !== !0 && (U = ee), T.resetTextureUnits();
      const tt = U.fog, lt = V.isMeshStandardMaterial ? U.environment : null, pt = P === null ? y.outputColorSpace : P.isXRRenderTarget === !0 ? P.texture.colorSpace : ti, vt = (V.isMeshStandardMaterial ? O : x).get(V.envMap || lt), Ct = V.vertexColors === !0 && !!G.attributes.color && G.attributes.color.itemSize === 4, Pt = !!G.attributes.tangent && (!!V.normalMap || V.anisotropy > 0), Et = !!G.morphAttributes.position, Xt = !!G.morphAttributes.normal, Kt = !!G.morphAttributes.color;
      let le = 0;
      V.toneMapped && (P === null || P.isXRRenderTarget === !0) && (le = y.toneMapping);
      const ae = G.morphAttributes.position || G.morphAttributes.normal || G.morphAttributes.color, qt = ae !== void 0 ? ae.length : 0, bt = St.get(V), ge = f.state.lights;
      if (et === !0 && (dt === !0 || E !== S)) {
        const be = E === S && V.id === v;
        Q.setState(V, E, be);
      }
      let Zt = !1;
      V.version === bt.__version ? (bt.needsLights && bt.lightsStateVersion !== ge.state.version || bt.outputColorSpace !== pt || N.isBatchedMesh && bt.batching === !1 || !N.isBatchedMesh && bt.batching === !0 || N.isBatchedMesh && bt.batchingColor === !0 && N.colorTexture === null || N.isBatchedMesh && bt.batchingColor === !1 && N.colorTexture !== null || N.isInstancedMesh && bt.instancing === !1 || !N.isInstancedMesh && bt.instancing === !0 || N.isSkinnedMesh && bt.skinning === !1 || !N.isSkinnedMesh && bt.skinning === !0 || N.isInstancedMesh && bt.instancingColor === !0 && N.instanceColor === null || N.isInstancedMesh && bt.instancingColor === !1 && N.instanceColor !== null || N.isInstancedMesh && bt.instancingMorph === !0 && N.morphTexture === null || N.isInstancedMesh && bt.instancingMorph === !1 && N.morphTexture !== null || bt.envMap !== vt || V.fog === !0 && bt.fog !== tt || bt.numClippingPlanes !== void 0 && (bt.numClippingPlanes !== Q.numPlanes || bt.numIntersection !== Q.numIntersection) || bt.vertexAlphas !== Ct || bt.vertexTangents !== Pt || bt.morphTargets !== Et || bt.morphNormals !== Xt || bt.morphColors !== Kt || bt.toneMapping !== le || bt.morphTargetsCount !== qt) && (Zt = !0) : (Zt = !0, bt.__version = V.version);
      let ke = bt.currentProgram;
      Zt === !0 && (ke = Ai(V, U, N));
      let Pn = !1, Le = !1, ai = !1;
      const se = ke.getUniforms(), Ne = bt.uniforms;
      if (yt.useProgram(ke.program) && (Pn = !0, Le = !0, ai = !0), V.id !== v && (v = V.id, Le = !0), Pn || S !== E) {
        yt.buffers.depth.getReversed() ? (it.copy(E.projectionMatrix), fl(it), pl(it), se.setValue(I, "projectionMatrix", it)) : se.setValue(I, "projectionMatrix", E.projectionMatrix), se.setValue(I, "viewMatrix", E.matrixWorldInverse);
        const Ce = se.map.cameraPosition;
        Ce !== void 0 && Ce.setValue(I, Tt.setFromMatrixPosition(E.matrixWorld)), Bt.logarithmicDepthBuffer && se.setValue(
          I,
          "logDepthBufFC",
          2 / (Math.log(E.far + 1) / Math.LN2)
        ), (V.isMeshPhongMaterial || V.isMeshToonMaterial || V.isMeshLambertMaterial || V.isMeshBasicMaterial || V.isMeshStandardMaterial || V.isShaderMaterial) && se.setValue(I, "isOrthographic", E.isOrthographicCamera === !0), S !== E && (S = E, Le = !0, ai = !0);
      }
      if (N.isSkinnedMesh) {
        se.setOptional(I, N, "bindMatrix"), se.setOptional(I, N, "bindMatrixInverse");
        const be = N.skeleton;
        be && (be.boneTexture === null && be.computeBoneTexture(), se.setValue(I, "boneTexture", be.boneTexture, T));
      }
      N.isBatchedMesh && (se.setOptional(I, N, "batchingTexture"), se.setValue(I, "batchingTexture", N._matricesTexture, T), se.setOptional(I, N, "batchingIdTexture"), se.setValue(I, "batchingIdTexture", N._indirectTexture, T), se.setOptional(I, N, "batchingColorTexture"), N._colorsTexture !== null && se.setValue(I, "batchingColorTexture", N._colorsTexture, T));
      const Fe = G.morphAttributes;
      if ((Fe.position !== void 0 || Fe.normal !== void 0 || Fe.color !== void 0) && Rt.update(N, G, ke), (Le || bt.receiveShadow !== N.receiveShadow) && (bt.receiveShadow = N.receiveShadow, se.setValue(I, "receiveShadow", N.receiveShadow)), V.isMeshGouraudMaterial && V.envMap !== null && (Ne.envMap.value = vt, Ne.flipEnvMap.value = vt.isCubeTexture && vt.isRenderTargetTexture === !1 ? -1 : 1), V.isMeshStandardMaterial && V.envMap === null && U.environment !== null && (Ne.envMapIntensity.value = U.environmentIntensity), Le && (se.setValue(I, "toneMappingExposure", y.toneMappingExposure), bt.needsLights && Ho(Ne, ai), tt && V.fog === !0 && st.refreshFogUniforms(Ne, tt), st.refreshMaterialUniforms(Ne, V, z, $, f.state.transmissionRenderTarget[E.id]), ts.upload(I, Ar(bt), Ne, T)), V.isShaderMaterial && V.uniformsNeedUpdate === !0 && (ts.upload(I, Ar(bt), Ne, T), V.uniformsNeedUpdate = !1), V.isSpriteMaterial && se.setValue(I, "center", N.center), se.setValue(I, "modelViewMatrix", N.modelViewMatrix), se.setValue(I, "normalMatrix", N.normalMatrix), se.setValue(I, "modelMatrix", N.matrixWorld), V.isShaderMaterial || V.isRawShaderMaterial) {
        const be = V.uniformsGroups;
        for (let Ce = 0, us = be.length; Ce < us; Ce++) {
          const _n = be[Ce];
          D.update(_n, ke), D.bind(_n, ke);
        }
      }
      return ke;
    }
    function Ho(E, U) {
      E.ambientLightColor.needsUpdate = U, E.lightProbe.needsUpdate = U, E.directionalLights.needsUpdate = U, E.directionalLightShadows.needsUpdate = U, E.pointLights.needsUpdate = U, E.pointLightShadows.needsUpdate = U, E.spotLights.needsUpdate = U, E.spotLightShadows.needsUpdate = U, E.rectAreaLights.needsUpdate = U, E.hemisphereLights.needsUpdate = U;
    }
    function Wo(E) {
      return E.isMeshLambertMaterial || E.isMeshToonMaterial || E.isMeshPhongMaterial || E.isMeshStandardMaterial || E.isShadowMaterial || E.isShaderMaterial && E.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return w;
    }, this.getActiveMipmapLevel = function() {
      return R;
    }, this.getRenderTarget = function() {
      return P;
    }, this.setRenderTargetTextures = function(E, U, G) {
      St.get(E.texture).__webglTexture = U, St.get(E.depthTexture).__webglTexture = G;
      const V = St.get(E);
      V.__hasExternalTextures = !0, V.__autoAllocateDepthBuffer = G === void 0, V.__autoAllocateDepthBuffer || Ot.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), V.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(E, U) {
      const G = St.get(E);
      G.__webglFramebuffer = U, G.__useDefaultFramebuffer = U === void 0;
    };
    const Xo = I.createFramebuffer();
    this.setRenderTarget = function(E, U = 0, G = 0) {
      P = E, w = U, R = G;
      let V = !0, N = null, tt = !1, lt = !1;
      if (E) {
        const vt = St.get(E);
        if (vt.__useDefaultFramebuffer !== void 0)
          yt.bindFramebuffer(I.FRAMEBUFFER, null), V = !1;
        else if (vt.__webglFramebuffer === void 0)
          T.setupRenderTarget(E);
        else if (vt.__hasExternalTextures)
          T.rebindTextures(E, St.get(E.texture).__webglTexture, St.get(E.depthTexture).__webglTexture);
        else if (E.depthBuffer) {
          const Et = E.depthTexture;
          if (vt.__boundDepthTexture !== Et) {
            if (Et !== null && St.has(Et) && (E.width !== Et.image.width || E.height !== Et.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            T.setupDepthRenderbuffer(E);
          }
        }
        const Ct = E.texture;
        (Ct.isData3DTexture || Ct.isDataArrayTexture || Ct.isCompressedArrayTexture) && (lt = !0);
        const Pt = St.get(E).__webglFramebuffer;
        E.isWebGLCubeRenderTarget ? (Array.isArray(Pt[U]) ? N = Pt[U][G] : N = Pt[U], tt = !0) : E.samples > 0 && T.useMultisampledRTT(E) === !1 ? N = St.get(E).__webglMultisampledFramebuffer : Array.isArray(Pt) ? N = Pt[G] : N = Pt, L.copy(E.viewport), B.copy(E.scissor), F = E.scissorTest;
      } else
        L.copy(mt).multiplyScalar(z).floor(), B.copy(At).multiplyScalar(z).floor(), F = Ht;
      if (G !== 0 && (N = Xo), yt.bindFramebuffer(I.FRAMEBUFFER, N) && V && yt.drawBuffers(E, N), yt.viewport(L), yt.scissor(B), yt.setScissorTest(F), tt) {
        const vt = St.get(E.texture);
        I.framebufferTexture2D(I.FRAMEBUFFER, I.COLOR_ATTACHMENT0, I.TEXTURE_CUBE_MAP_POSITIVE_X + U, vt.__webglTexture, G);
      } else if (lt) {
        const vt = St.get(E.texture), Ct = U;
        I.framebufferTextureLayer(I.FRAMEBUFFER, I.COLOR_ATTACHMENT0, vt.__webglTexture, G, Ct);
      } else if (E !== null && G !== 0) {
        const vt = St.get(E.texture);
        I.framebufferTexture2D(I.FRAMEBUFFER, I.COLOR_ATTACHMENT0, I.TEXTURE_2D, vt.__webglTexture, G);
      }
      v = -1;
    }, this.readRenderTargetPixels = function(E, U, G, V, N, tt, lt) {
      if (!(E && E.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let pt = St.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && lt !== void 0 && (pt = pt[lt]), pt) {
        yt.bindFramebuffer(I.FRAMEBUFFER, pt);
        try {
          const vt = E.texture, Ct = vt.format, Pt = vt.type;
          if (!Bt.textureFormatReadable(Ct)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!Bt.textureTypeReadable(Pt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          U >= 0 && U <= E.width - V && G >= 0 && G <= E.height - N && I.readPixels(U, G, V, N, Ut.convert(Ct), Ut.convert(Pt), tt);
        } finally {
          const vt = P !== null ? St.get(P).__webglFramebuffer : null;
          yt.bindFramebuffer(I.FRAMEBUFFER, vt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(E, U, G, V, N, tt, lt) {
      if (!(E && E.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let pt = St.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && lt !== void 0 && (pt = pt[lt]), pt) {
        const vt = E.texture, Ct = vt.format, Pt = vt.type;
        if (!Bt.textureFormatReadable(Ct))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!Bt.textureTypeReadable(Pt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (U >= 0 && U <= E.width - V && G >= 0 && G <= E.height - N) {
          yt.bindFramebuffer(I.FRAMEBUFFER, pt);
          const Et = I.createBuffer();
          I.bindBuffer(I.PIXEL_PACK_BUFFER, Et), I.bufferData(I.PIXEL_PACK_BUFFER, tt.byteLength, I.STREAM_READ), I.readPixels(U, G, V, N, Ut.convert(Ct), Ut.convert(Pt), 0);
          const Xt = P !== null ? St.get(P).__webglFramebuffer : null;
          yt.bindFramebuffer(I.FRAMEBUFFER, Xt);
          const Kt = I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return I.flush(), await dl(I, Kt, 4), I.bindBuffer(I.PIXEL_PACK_BUFFER, Et), I.getBufferSubData(I.PIXEL_PACK_BUFFER, 0, tt), I.deleteBuffer(Et), I.deleteSync(Kt), tt;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(E, U = null, G = 0) {
      E.isTexture !== !0 && (Jn("WebGLRenderer: copyFramebufferToTexture function signature has changed."), U = arguments[0] || null, E = arguments[1]);
      const V = Math.pow(2, -G), N = Math.floor(E.image.width * V), tt = Math.floor(E.image.height * V), lt = U !== null ? U.x : 0, pt = U !== null ? U.y : 0;
      T.setTexture2D(E, 0), I.copyTexSubImage2D(I.TEXTURE_2D, G, 0, 0, lt, pt, N, tt), yt.unbindTexture();
    };
    const qo = I.createFramebuffer(), Yo = I.createFramebuffer();
    this.copyTextureToTexture = function(E, U, G = null, V = null, N = 0, tt = null) {
      E.isTexture !== !0 && (Jn("WebGLRenderer: copyTextureToTexture function signature has changed."), V = arguments[0] || null, E = arguments[1], U = arguments[2], tt = arguments[3] || 0, G = null), tt === null && (N !== 0 ? (Jn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), tt = N, N = 0) : tt = 0);
      let lt, pt, vt, Ct, Pt, Et, Xt, Kt, le;
      const ae = E.isCompressedTexture ? E.mipmaps[tt] : E.image;
      if (G !== null)
        lt = G.max.x - G.min.x, pt = G.max.y - G.min.y, vt = G.isBox3 ? G.max.z - G.min.z : 1, Ct = G.min.x, Pt = G.min.y, Et = G.isBox3 ? G.min.z : 0;
      else {
        const Fe = Math.pow(2, -N);
        lt = Math.floor(ae.width * Fe), pt = Math.floor(ae.height * Fe), E.isDataArrayTexture ? vt = ae.depth : E.isData3DTexture ? vt = Math.floor(ae.depth * Fe) : vt = 1, Ct = 0, Pt = 0, Et = 0;
      }
      V !== null ? (Xt = V.x, Kt = V.y, le = V.z) : (Xt = 0, Kt = 0, le = 0);
      const qt = Ut.convert(U.format), bt = Ut.convert(U.type);
      let ge;
      U.isData3DTexture ? (T.setTexture3D(U, 0), ge = I.TEXTURE_3D) : U.isDataArrayTexture || U.isCompressedArrayTexture ? (T.setTexture2DArray(U, 0), ge = I.TEXTURE_2D_ARRAY) : (T.setTexture2D(U, 0), ge = I.TEXTURE_2D), I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL, U.flipY), I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha), I.pixelStorei(I.UNPACK_ALIGNMENT, U.unpackAlignment);
      const Zt = I.getParameter(I.UNPACK_ROW_LENGTH), ke = I.getParameter(I.UNPACK_IMAGE_HEIGHT), Pn = I.getParameter(I.UNPACK_SKIP_PIXELS), Le = I.getParameter(I.UNPACK_SKIP_ROWS), ai = I.getParameter(I.UNPACK_SKIP_IMAGES);
      I.pixelStorei(I.UNPACK_ROW_LENGTH, ae.width), I.pixelStorei(I.UNPACK_IMAGE_HEIGHT, ae.height), I.pixelStorei(I.UNPACK_SKIP_PIXELS, Ct), I.pixelStorei(I.UNPACK_SKIP_ROWS, Pt), I.pixelStorei(I.UNPACK_SKIP_IMAGES, Et);
      const se = E.isDataArrayTexture || E.isData3DTexture, Ne = U.isDataArrayTexture || U.isData3DTexture;
      if (E.isDepthTexture) {
        const Fe = St.get(E), be = St.get(U), Ce = St.get(Fe.__renderTarget), us = St.get(be.__renderTarget);
        yt.bindFramebuffer(I.READ_FRAMEBUFFER, Ce.__webglFramebuffer), yt.bindFramebuffer(I.DRAW_FRAMEBUFFER, us.__webglFramebuffer);
        for (let _n = 0; _n < vt; _n++)
          se && (I.framebufferTextureLayer(I.READ_FRAMEBUFFER, I.COLOR_ATTACHMENT0, St.get(E).__webglTexture, N, Et + _n), I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER, I.COLOR_ATTACHMENT0, St.get(U).__webglTexture, tt, le + _n)), I.blitFramebuffer(Ct, Pt, lt, pt, Xt, Kt, lt, pt, I.DEPTH_BUFFER_BIT, I.NEAREST);
        yt.bindFramebuffer(I.READ_FRAMEBUFFER, null), yt.bindFramebuffer(I.DRAW_FRAMEBUFFER, null);
      } else if (N !== 0 || E.isRenderTargetTexture || St.has(E)) {
        const Fe = St.get(E), be = St.get(U);
        yt.bindFramebuffer(I.READ_FRAMEBUFFER, qo), yt.bindFramebuffer(I.DRAW_FRAMEBUFFER, Yo);
        for (let Ce = 0; Ce < vt; Ce++)
          se ? I.framebufferTextureLayer(I.READ_FRAMEBUFFER, I.COLOR_ATTACHMENT0, Fe.__webglTexture, N, Et + Ce) : I.framebufferTexture2D(I.READ_FRAMEBUFFER, I.COLOR_ATTACHMENT0, I.TEXTURE_2D, Fe.__webglTexture, N), Ne ? I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER, I.COLOR_ATTACHMENT0, be.__webglTexture, tt, le + Ce) : I.framebufferTexture2D(I.DRAW_FRAMEBUFFER, I.COLOR_ATTACHMENT0, I.TEXTURE_2D, be.__webglTexture, tt), N !== 0 ? I.blitFramebuffer(Ct, Pt, lt, pt, Xt, Kt, lt, pt, I.COLOR_BUFFER_BIT, I.NEAREST) : Ne ? I.copyTexSubImage3D(ge, tt, Xt, Kt, le + Ce, Ct, Pt, lt, pt) : I.copyTexSubImage2D(ge, tt, Xt, Kt, Ct, Pt, lt, pt);
        yt.bindFramebuffer(I.READ_FRAMEBUFFER, null), yt.bindFramebuffer(I.DRAW_FRAMEBUFFER, null);
      } else
        Ne ? E.isDataTexture || E.isData3DTexture ? I.texSubImage3D(ge, tt, Xt, Kt, le, lt, pt, vt, qt, bt, ae.data) : U.isCompressedArrayTexture ? I.compressedTexSubImage3D(ge, tt, Xt, Kt, le, lt, pt, vt, qt, ae.data) : I.texSubImage3D(ge, tt, Xt, Kt, le, lt, pt, vt, qt, bt, ae) : E.isDataTexture ? I.texSubImage2D(I.TEXTURE_2D, tt, Xt, Kt, lt, pt, qt, bt, ae.data) : E.isCompressedTexture ? I.compressedTexSubImage2D(I.TEXTURE_2D, tt, Xt, Kt, ae.width, ae.height, qt, ae.data) : I.texSubImage2D(I.TEXTURE_2D, tt, Xt, Kt, lt, pt, qt, bt, ae);
      I.pixelStorei(I.UNPACK_ROW_LENGTH, Zt), I.pixelStorei(I.UNPACK_IMAGE_HEIGHT, ke), I.pixelStorei(I.UNPACK_SKIP_PIXELS, Pn), I.pixelStorei(I.UNPACK_SKIP_ROWS, Le), I.pixelStorei(I.UNPACK_SKIP_IMAGES, ai), tt === 0 && U.generateMipmaps && I.generateMipmap(ge), yt.unbindTexture();
    }, this.copyTextureToTexture3D = function(E, U, G = null, V = null, N = 0) {
      return E.isTexture !== !0 && (Jn("WebGLRenderer: copyTextureToTexture3D function signature has changed."), G = arguments[0] || null, V = arguments[1] || null, E = arguments[2], U = arguments[3], N = arguments[4] || 0), Jn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(E, U, G, V, N);
    }, this.initRenderTarget = function(E) {
      St.get(E).__webglFramebuffer === void 0 && T.setupRenderTarget(E);
    }, this.initTexture = function(E) {
      E.isCubeTexture ? T.setTextureCube(E, 0) : E.isData3DTexture ? T.setTexture3D(E, 0) : E.isDataArrayTexture || E.isCompressedArrayTexture ? T.setTexture2DArray(E, 0) : T.setTexture2D(E, 0), yt.unbindTexture();
    }, this.resetState = function() {
      w = 0, R = 0, P = null, yt.reset(), ne.reset();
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
const Io = '(function(){"use strict";const he=new TextDecoder("utf-8",{fatal:!0});function $(e,s,t){const n=e.subarray(s,t);try{return he.decode(n)}catch{let i="";for(let r=0;r<n.length;r++)i+=String.fromCharCode(n[r]);return i}}class D{bytes;view;offset;constructor(s,t=0){this.bytes=s,this.view=new DataView(s.buffer,s.byteOffset,s.byteLength),this.offset=t}get length(){return this.bytes.length}get remaining(){return this.bytes.length-this.offset}get eof(){return this.offset>=this.bytes.length}seek(s){return this.offset=s,this}skip(s){return this.offset+=s,this}u8(){return this.view.getUint8(this.offset++)}i8(){return this.view.getInt8(this.offset++)}u16(){const s=this.view.getUint16(this.offset,!0);return this.offset+=2,s}i16(){const s=this.view.getInt16(this.offset,!0);return this.offset+=2,s}u32(){const s=this.view.getUint32(this.offset,!0);return this.offset+=4,s}i32(){const s=this.view.getInt32(this.offset,!0);return this.offset+=4,s}f32(){const s=this.view.getFloat32(this.offset,!0);return this.offset+=4,s}vec3(){return[this.f32(),this.f32(),this.f32()]}str(){const s=this.offset;for(;this.offset<this.bytes.length&&this.bytes[this.offset]!==0;)this.offset++;const t=this.offset;return this.offset<this.bytes.length&&this.offset++,$(this.bytes,s,t)}strFixed(s){const t=this.offset;let n=t;for(let i=0;i<s&&this.bytes[t+i]!==0;i++)n=t+i+1;return this.offset=t+s,$(this.bytes,t,n)}slice(s){const t=this.bytes.subarray(this.offset,this.offset+s);return this.offset+=s,t}}const y={NetMsgStart:0,NetMsg:1,DemoStart:2,ConsoleCommand:3,ClientData:4,NextSection:5,Event:6,WeaponAnim:7,Sound:8,DemoBuffer:9},G=464;function ge(e){const s=new D(e),t=s.strFixed(8);if(t!=="HLDEMO")throw new Error(`Not a GoldSrc demo: magic is "${t}", expected "HLDEMO"`);const n={magic:t,demoProtocol:s.i32(),netProtocol:s.i32(),mapName:s.strFixed(260),gameDir:s.strFixed(260),mapCrc:s.i32(),directoryOffset:s.i32()};if(n.demoProtocol!==5)throw new Error(`Unsupported demo protocol ${n.demoProtocol} (only 5 is supported)`);return n}function Te(e,s){const t=new D(e,s.directoryOffset),n=t.i32();if(n<0||n>1024)throw new Error(`Demo directory is corrupt (claims ${n} entries)`);const i=[];for(let r=0;r<n;r++)i.push({type:t.i32(),description:t.strFixed(64),flags:t.i32(),cdTrack:t.i32(),trackTime:t.f32(),frameCount:t.i32(),offset:t.i32(),length:t.i32()});return i}function Se(e,s){e.seek(s);const t=e.u8(),n=e.f32(),i=e.i32();return{type:t,time:n,frame:i,bodyOffset:e.offset}}function Ne(e,s){const t=s.bodyOffset;switch(s.type){case y.NetMsgStart:case y.NetMsg:{const n=e.seek(t+G).i32();return t+G+4+n}case y.DemoStart:return t;case y.ConsoleCommand:return t+64;case y.ClientData:return t+32;case y.NextSection:return-1;case y.Event:return t+84;case y.WeaponAnim:return t+8;case y.Sound:{const n=e.seek(t+4).i32();return t+8+n+16}case y.DemoBuffer:{const n=e.seek(t).i32();return t+4+n}default:throw new Error(`Unknown demo frame type ${s.type} at offset ${s.bodyOffset-9}`)}}function ye(e,s){const t=s.bodyOffset+G,n=e.seek(t).i32();return e.slice(n)}const v={FLOAT:4,INTEGER:8,ANGLE:16,STRING:128,SIGNED:1<<31},Ie=[{name:"flags",bits:32,divisor:1,flags:v.INTEGER},{name:"name",bits:8,divisor:1,flags:v.STRING},{name:"offset",bits:16,divisor:1,flags:v.INTEGER},{name:"size",bits:8,divisor:1,flags:v.INTEGER},{name:"bits",bits:8,divisor:1,flags:v.INTEGER},{name:"divisor",bits:32,divisor:4e3,flags:v.FLOAT},{name:"preMultiplier",bits:32,divisor:4e3,flags:v.FLOAT}];function we(){return{delta_description_t:Ie.slice()}}function k(e,s){const t={},n=e.read(3),i=[];for(let r=0;r<n;r++)i.push(e.read(8));for(let r=0;r<n;r++)for(let c=0;c<8;c++){const l=r*8+c;if(l>=s.length)return t;if((i[r]&1<<c)===0)continue;const h=s[l];t[h.name]=ve(e,h)}return t}function ve(e,s){const{flags:t,bits:n,divisor:i}=s;if(t&v.STRING)return e.readString();if(t&v.ANGLE)return e.read(n)*(360/(1<<n));if(t&v.SIGNED){const r=e.read(1),c=e.read(n-1);return(r?-c:c)/i}return e.read(n)/i}function Ae(e,s,t,n){const i=[];for(let r=0;r<n;r++){const c=k(e,s.delta_description_t);i.push({name:String(c.name??""),bits:Number(c.bits??0),divisor:Number(c.divisor)||1,flags:Number(c.flags??0)})}return s[t]=i,i}class A{bytes;index;constructor(s,t=0){this.bytes=s,this.index=t*8}get bitsLeft(){return this.bytes.length*8-this.index}read(s){if(s===0)return 0;if(s>this.bitsLeft)throw new RangeError(`BitReader overrun: wanted ${s} bits, ${this.bitsLeft} left`);let t=0,n=0,i=this.index;for(;n<s;){const r=i&7,c=Math.min(s-n,8-r),l=this.bytes[i>>3]>>r&(1<<c)-1;t|=l<<n,i+=c,n+=c}return this.index=i,t>>>0}readSigned(s){const t=this.read(s);return s!==32&&t&1<<s-1?t|-1^(1<<s)-1:t|0}peek(s){const t=this.index,n=this.read(s);return this.index=t,n}skip(s){this.index+=s}readString(){let s="";for(;!(this.bitsLeft<8);){const t=this.read(8);if(t===0)break;s+=String.fromCharCode(t)}return s}readCoord(){const s=this.read(1),t=this.read(1);if(!s&&!t)return 0;const n=this.read(1),i=s?this.read(12):0,r=t?this.read(3):0,c=i+r/32;return n?-c:c}byteAlignedEnd(){return Math.ceil(this.index/8)}}const f={BAD:0,NOP:1,DISCONNECT:2,EVENT:3,VERSION:4,SETVIEW:5,SOUND:6,TIME:7,PRINT:8,STUFFTEXT:9,SETANGLE:10,SERVERINFO:11,LIGHTSTYLE:12,UPDATEUSERINFO:13,DELTADESCRIPTION:14,CLIENTDATA:15,STOPSOUND:16,PINGS:17,PARTICLE:18,DAMAGE:19,SPAWNSTATIC:20,EVENT_RELIABLE:21,SPAWNBASELINE:22,TEMPENTITY:23,SETPAUSE:24,SIGNONNUM:25,CENTERPRINT:26,KILLEDMONSTER:27,FOUNDSECRET:28,SPAWNSTATICSOUND:29,INTERMISSION:30,FINALE:31,CDTRACK:32,RESTORE:33,CUTSCENE:34,WEAPONANIM:35,DECALNAME:36,ROOMTYPE:37,ADDANGLE:38,NEWUSERMSG:39,PACKETENTITIES:40,DELTAPACKETENTITIES:41,CHOKE:42,RESOURCELIST:43,NEWMOVEVARS:44,RESOURCEREQUEST:45,CUSTOMIZATION:46,CROSSHAIRANGLE:47,SOUNDFADE:48,FILETXFERFAILED:49,HLTV:50,DIRECTOR:51,VOICEINIT:52,VOICEDATA:53,SENDEXTRAINFO:54,TIMESCALE:55,RESOURCELOCATION:56,SENDCVARVALUE:57,SENDCVARVALUE2:58},ke=0,Re=2,Oe=5,be=1,_e=2,Ce=4,De=8,Me=16,Pe=32;function Le(e,s,t){const n=new D(e);for(;n.remaining>0;){const i=n.offset,r=n.u8();r>f.SENDCVARVALUE2?Ue(n,r,s,t):xe(n,r,s,t),t.onMessage?.(r,i,n.offset)}}function Ue(e,s,t,n){const i=t.userMessages.get(s),r=i&&i.size>-1?i.size:e.u8(),c=e.slice(r);i&&n.onUserMessage?.(i,c)}function xe(e,s,t,n){switch(s){case f.BAD:throw new Error("svc_bad encountered — network stream is desynchronised");case f.NOP:return;case f.DISCONNECT:e.str();return;case f.EVENT:Ve(e,t,n);return;case f.VERSION:e.u32();return;case f.SETVIEW:e.i16();return;case f.SOUND:Ge(e,n);return;case f.TIME:{const i=e.f32();n.onTime?.(i);return}case f.PRINT:{const i=e.str();n.onPrint?.(i);return}case f.STUFFTEXT:e.str();return;case f.SETANGLE:e.skip(6);return;case f.SERVERINFO:Fe(e,t,n);return;case f.LIGHTSTYLE:e.u8(),e.str();return;case f.UPDATEUSERINFO:{const i=e.u8();e.u32();const r=e.str();e.skip(16),n.onUserInfo?.(i,r);return}case f.DELTADESCRIPTION:{const i=e.str(),r=e.u16(),c=new A(e.bytes,e.offset);Ae(c,t.deltas,i,r),e.seek(c.byteAlignedEnd());return}case f.CLIENTDATA:t.hltv||We(e,t);return;case f.STOPSOUND:e.skip(2);return;case f.PINGS:Be(e);return;case f.PARTICLE:e.skip(11);return;case f.DAMAGE:return;case f.SPAWNSTATIC:Ye(e);return;case f.EVENT_RELIABLE:He(e,t);return;case f.SPAWNBASELINE:Xe(e,t,n);return;case f.TEMPENTITY:je(e,n);return;case f.SETPAUSE:e.skip(1);return;case f.SIGNONNUM:e.skip(1);return;case f.CENTERPRINT:e.str();return;case f.KILLEDMONSTER:case f.FOUNDSECRET:case f.INTERMISSION:return;case f.SPAWNSTATICSOUND:e.skip(14);return;case f.FINALE:case f.CUTSCENE:e.str();return;case f.CDTRACK:e.skip(2);return;case f.RESTORE:{e.str();const i=e.u8();for(let r=0;r<i;r++)e.str();return}case f.WEAPONANIM:e.skip(2);return;case f.DECALNAME:e.u8(),e.str();return;case f.ROOMTYPE:e.skip(2);return;case f.ADDANGLE:e.skip(2);return;case f.NEWUSERMSG:{const i={index:e.u8(),size:e.i8(),name:e.strFixed(16)};t.userMessages.set(i.index,i);return}case f.PACKETENTITIES:{const i=Q(e,t,!1);n.onPacketEntities?.(i,!1);return}case f.DELTAPACKETENTITIES:{const i=Q(e,t,!0);n.onPacketEntities?.(i,!0);return}case f.CHOKE:return;case f.RESOURCELIST:ze(e,n);return;case f.NEWMOVEVARS:e.skip(97),e.str();return;case f.RESOURCEREQUEST:e.skip(8);return;case f.CUSTOMIZATION:{e.skip(2),e.str(),e.skip(6),e.u8()&4&&e.skip(16);return}case f.CROSSHAIRANGLE:e.skip(2);return;case f.SOUNDFADE:e.skip(4);return;case f.FILETXFERFAILED:e.str();return;case f.HLTV:t.hltv=!0,n.onHltv?.(),e.skip(1);return;case f.DIRECTOR:{const i=e.u8(),r=e.slice(i);n.onDirector?.(r);return}case f.VOICEINIT:e.str(),e.skip(1);return;case f.VOICEDATA:{e.u8();const i=e.u16();e.skip(i);return}case f.SENDEXTRAINFO:e.str(),e.skip(1);return;case f.TIMESCALE:e.skip(4);return;case f.RESOURCELOCATION:e.str();return;case f.SENDCVARVALUE:e.str();return;case f.SENDCVARVALUE2:e.skip(4),e.str();return;default:throw new Error(`Unhandled svc message ${s}`)}}function Fe(e,s,t){e.i32(),e.i32(),e.i32(),e.skip(16);const n=e.u8(),i=e.u8();e.u8(),e.str();const r=e.str(),c=e.str();e.str(),e.skip(1),s.maxPlayers=n,t.onServerInfo?.({maxPlayers:n,mapFileName:c,hostName:r,playerIndex:i})}function Ge(e,s){const t=new A(e.bytes,e.offset),n=t.read(9),i=n&be?t.read(8)/255:1;n&_e&&t.skip(8),t.skip(3);const r=t.read(11),c=t.read(n&Ce?16:8),l=[t.read(1),t.read(1),t.read(1)],h=l.map(R=>R?t.readCoord():0),I=l.some(Boolean)?[h[0],h[1],h[2]]:null,N=n&De?t.read(8):100;e.seek(t.byteAlignedEnd()),n&Pe||s.onSound?.({index:c,sentence:(n&Me)!==0,entity:r,origin:I,volume:i,pitch:N})}function Ve(e,s,t){const n=new A(e.bytes,e.offset),i=n.read(5);for(let r=0;r<i;r++){const c=n.read(10);let l=null,h=-1;n.read(1)&&(h=n.read(11),n.read(1)&&(l=k(n,s.deltas.event_t)));const I=n.read(1)?n.read(16)/100:0,N=M=>typeof l?.[M]=="number"?l[M]:0,R=l!==null&&("origin[0]"in l||"origin[1]"in l||"origin[2]"in l);t.onEvent?.({index:c,entity:N("entindex"),packetIndex:h,origin:R?[N("origin[0]"),N("origin[1]"),N("origin[2]")]:null,delay:I,fparam1:N("fparam1"),fparam2:N("fparam2"),iparam1:N("iparam1"),bparam2:N("bparam2")})}e.seek(n.byteAlignedEnd())}function He(e,s){const t=new A(e.bytes,e.offset);t.skip(10),k(t,s.deltas.event_t),t.read(1)&&t.skip(16),e.seek(t.byteAlignedEnd())}function We(e,s){const t=new A(e.bytes,e.offset);for(t.read(1)&&t.skip(8),k(t,s.deltas.clientdata_t);t.read(1);)t.skip(6),k(t,s.deltas.weapon_data_t);e.seek(t.byteAlignedEnd())}function Be(e){const s=new A(e.bytes,e.offset);for(;s.read(1);)s.skip(24);e.seek(s.byteAlignedEnd())}function Ye(e){e.skip(7),e.skip(9),e.i8()&&e.skip(5)}function ze(e,s){const t=new A(e.bytes,e.offset),n=t.read(12);for(let i=0;i<n;i++){const r=t.read(4),c=t.readString(),l=t.read(12);t.skip(24),t.read(3)&4&&t.skip(128),t.read(1)&&t.skip(256),s.onResource?.(r,l,c)}if(t.read(1))for(;t.read(1);)t.skip(t.read(1)?5:10);e.seek(t.byteAlignedEnd())}function Z(e,s,t){return s>0&&s<=e.maxPlayers?"entity_state_player_t":t?"custom_entity_state_t":"entity_state_t"}function Xe(e,s,t){const n=new A(e.bytes,e.offset),i=[];for(;;){const l=n.read(11);if(l===2047)break;const I=n.read(2)&1?Z(s,l,!1):"custom_entity_state_t";i.push({entityIndex:l,removed:!1,values:k(n,s.deltas[I])})}if(n.read(5)!==31)throw new Error("Corrupt svc_spawnbaseline footer");const c=n.read(6);for(let l=0;l<c;l++)k(n,s.deltas.entity_state_t);e.seek(n.byteAlignedEnd()),t.onBaseline?.(i)}function Q(e,s,t){const n=new A(e.bytes,e.offset);n.skip(16),t&&n.skip(8);const i=[];let r=0;for(;;){if(n.bitsLeft<16||n.peek(16)===0){n.skip(16);break}let c=!1;if(t?(c=n.read(1)!==0,n.read(1)?r=n.read(11):r+=n.read(6)):n.read(1)?r++:n.read(1)?r=n.read(11):r+=n.read(6),c){i.push({entityIndex:r,removed:!0,values:{}});continue}const l=n.read(1)!==0;!t&&n.read(1)&&n.skip(6);const h=Z(s,r,l);i.push({entityIndex:r,removed:!1,values:k(n,s.deltas[h])})}return e.seek(n.byteAlignedEnd()),i}const C={0:24,1:20,2:6,3:11,4:6,5:10,6:12,7:17,8:16,9:6,10:6,11:6,12:8,14:9,15:19,17:10,18:16,19:24,20:24,21:24,22:10,23:11,24:16,25:19,27:12,28:16,30:17,31:17,99:2,100:10,101:14,102:12,103:14,104:9,105:5,106:17,107:13,108:24,109:9,110:17,111:7,112:10,113:19,114:19,115:12,116:7,117:7,118:9,119:16,120:18,121:5,122:10,123:9,124:7,125:1,126:18,127:15},Ke=13,$e=29;function Ze(e){return[e.i16()/8,e.i16()/8,e.i16()/8]}const j=9,q=3,J=5,ee=17,Qe=23;function je(e,s){const t=e.u8();if(t===Ke){e.skip(8),e.i16()&&e.skip(2);return}if(t===$e){e.skip(5);const i=e.i8();e.skip(8),e.skip(6),i&&e.skip(2),e.str();return}if(t===q||t===J||t===ee||t===Qe||t===j){const i=Ze(e);if(t===j){s.onTempEntity?.({teType:t,origin:i,spriteIndex:0,scale:0,framerate:0,flags:0,brightness:0}),e.skip(C[t]-6);return}const r=e.u16(),c=e.u8();if(t===q){const h=e.u8(),I=e.u8();s.onTempEntity?.({teType:t,origin:i,spriteIndex:r,scale:c,framerate:h,flags:I,brightness:0}),e.skip(C[t]-11);return}if(t===J){const h=e.u8();s.onTempEntity?.({teType:t,origin:i,spriteIndex:r,scale:c,framerate:h,flags:0,brightness:0}),e.skip(C[t]-10);return}if(t===ee){const h=e.u8();s.onTempEntity?.({teType:t,origin:i,spriteIndex:r,scale:c,framerate:0,flags:0,brightness:h}),e.skip(C[t]-10);return}const l=e.u8();s.onTempEntity?.({teType:t,origin:i,spriteIndex:r,scale:c,framerate:l,flags:0,brightness:0}),e.skip(C[t]-10);return}const n=C[t];if(n===void 0)throw new Error(`Unknown temp entity type ${t}`);e.skip(n)}const qe={ak47:["ak47-1.wav","ak47-2.wav"],aug:["aug-1.wav"],awp:["awp1.wav"],deagle:["deagle-1.wav","deagle-2.wav"],elite_left:["elite_fire.wav"],elite_right:["elite_fire.wav"],famas:["famas-1.wav","famas-2.wav"],fiveseven:["fiveseven-1.wav"],g3sg1:["g3sg1-1.wav"],galil:["galil-1.wav","galil-2.wav"],glock18:["glock18-1.wav","glock18-2.wav"],m249:["m249-1.wav","m249-2.wav"],m3:["m3-1.wav"],m4a1:["m4a1_unsil-1.wav","m4a1_unsil-2.wav"],mac10:["mac10-1.wav"],mp5n:["mp5-1.wav","mp5-2.wav"],p228:["p228-1.wav"],p90:["p90-1.wav"],scout:["scout_fire-1.wav"],sg550:["sg550-1.wav"],sg552:["sg552-1.wav","sg552-2.wav"],tmp:["tmp-1.wav","tmp-2.wav"],ump45:["ump45-1.wav"],usp:["usp1.wav"],xm1014:["xm1014-1.wav"]},Je=new Set(["createsmoke"]);function et(e,s){const t=e.replace(/^events\\//,"").replace(/\\.sc$/,"");if(Je.has(t))return null;const n=qe[t];return n?`weapons/${n[n.length===1?0:Math.abs(Math.trunc(s))%n.length]}`:null}class te{stride;times;data;count=0;constructor(s,t=256){this.stride=s,this.times=new Float32Array(t),this.data=new Float32Array(t*s)}push(s,t){this.count===this.times.length&&this.grow(),this.times[this.count]=s,this.data.set(t,this.count*this.stride),this.count++}grow(){const s=new Float32Array(this.times.length*2);s.set(this.times),this.times=s;const t=new Float32Array(this.data.length*2);t.set(this.data),this.data=t}compact(){this.times=this.times.slice(0,this.count),this.data=this.data.slice(0,this.count*this.stride)}indexAt(s){let t=0,n=this.count-1,i=-1;for(;t<=n;){const r=t+n>>1;this.times[r]<=s?(i=r,t=r+1):n=r-1}return i}valueAt(s,t){return this.data[s*this.stride+t]}}function se(e){return e.compact(),{stride:e.stride,count:e.count,times:e.times,data:e.data}}const V=11,tt=0,st=1,nt=2,at=3,ot=4,it=5,rt=6,ct=7,ft=8,ut=9,dt=10,lt=new Set(["models/w_hegrenade.mdl","models/w_flashbang.mdl","models/w_smokegrenade.mdl","models/w_c4.mdl"]),ne=6,mt=0,pt=1,Et=2,ht=3,gt=4,Tt=5,b=0,ae=1,oe=2,S=(e,s=0)=>typeof e=="number"?e:s;function St(e){return-3*(e>180?e-360:e)}function Nt(e){const s={},t=e.split("\\\\");for(let n=t[0]===""?1:0;n+1<t.length;n+=2)s[t[n]]=t[n+1];return s}const ie={TERRORIST:ae,CT:oe},yt={"#Game_Commencing":"Game commencing","#Game_will_restart_in":"Restarting","#Round_Draw":"Round draw","#Terrorists_Win":"Terrorists win","#CTs_Win":"Counter-Terrorists win","#Target_Bombed":"Target bombed","#Bomb_Defused":"Bomb defused","#All_Hostages_Rescued":"Hostages rescued","#Hostages_Not_Rescued":"Hostages not rescued","#Target_Saved":"Target saved","#Terrorists_Escaped":"Terrorists escaped","#CTs_PreventEscape":"Escape prevented","#VIP_Assassinated":"VIP assassinated","#VIP_Escaped":"VIP escaped"};function It(e,s){const t=ge(e),n=Te(e,t),i={hltv:!1,deltas:we(),userMessages:new Map,maxPlayers:32},r=new Map,c=new Map,l=new Map,h=[],I=[],N=new Map,R=new Map,M=new Map,re=[],_=new Float32Array(ne),P=new Map,U=[],W=new Map,x=new Map,L=new Map,B=new Map,ce=(a,d)=>{if(L.get(a)===d)return;L.set(a,d);let o=B.get(a);o||B.set(a,o=[]),o.push({time:E,team:d})},fe=[],ue=[],de=[],F=[],g={localSlot:null,isHltv:!1,health:[],armor:[],money:[],weapon:[],ammo:[],teamScore:[],scoreboard:[],roundTime:[],barTime:[],weapons:new Map,spectating:[],specHealth:[],fov:[]};let le="",E=0,Y=0;const w=new Float32Array(V),me=a=>x.get(a)?.name??`Player ${a}`,pe=(a,d)=>{d||P.clear();for(const o of a){if(o.removed){P.delete(o.entityIndex);continue}let u=P.get(o.entityIndex);u||(u={values:{},lastSeen:E,hasOrigin:!1},P.set(o.entityIndex,u));for(const[m,p]of Object.entries(o.values))typeof p=="number"&&(u.values[m]=p,(m==="origin[0]"||m==="origin[1]")&&(u.hasOrigin=!0));u.lastSeen=E,u.hasOrigin&&wt(o.entityIndex,u)}U.length=0;for(const o of P.keys())U.push(o);U.sort((o,u)=>o-u)},wt=(a,d)=>{const o=d.values;if(a>0&&a<=i.maxPlayers){let u=W.get(a);u||(u=new te(V,4096),W.set(a,u)),w[tt]=S(o["origin[0]"]),w[st]=S(o["origin[1]"]),w[nt]=S(o["origin[2]"]),w[at]=St(S(o["angles[0]"])),w[ot]=S(o["angles[1]"]),w[it]=S(o.sequence),w[rt]=S(o.gaitsequence),w[ct]=S(o.frame),w[ft]=S(o["blending[0]"]),w[ut]=S(o.weaponmodel),w[dt]=S(o.modelindex),u.push(E,w.subarray(0,V))}else{const u=S(o.modelindex),m=u>0?r.get(u):void 0;if(!m||!lt.has(m))return;const p=M.get(a);if(p!==void 0&&E-p>1.5){const O=N.get(a),Ee=R.get(a);O&&Ee&&O.count>0&&(O.compact(),re.push({entityIndex:a,modelPath:Ee,track:O})),N.delete(a),R.delete(a)}R.set(a,m);let T=N.get(a);T||(T=new te(ne,256),N.set(a,T)),_[mt]=S(o["origin[0]"]),_[pt]=S(o["origin[1]"]),_[Et]=S(o["origin[2]"]),_[ht]=S(o["angles[0]"]),_[gt]=S(o["angles[1]"]),_[Tt]=S(o["angles[2]"]),T.push(E,_),M.set(a,E)}},vt={onServerInfo:a=>{le=a.hostName,g.localSlot=a.playerIndex+1},onHltv:()=>{g.isHltv=!0,g.localSlot=null,g.health=[],g.armor=[],g.money=[],g.weapon=[],g.ammo=[],g.barTime=[]},onResource:(a,d,o)=>{a===Re?r.set(d,o):a===ke?c.set(d,o):a===Oe&&l.set(d,o)},onSound:a=>{if(a.sentence)return;const d=c.get(a.index);d&&h.push({time:E,path:d,entity:a.entity,origin:a.origin,volume:a.volume,pitch:a.pitch/100})},onEvent:a=>{const d=l.get(a.index);if(d==="events/createsmoke.sc"&&a.origin){I.push({time:E+a.delay,kind:"smokepuff",origin:a.origin,sprite:null,scale:1,framerate:25,flags:0,brightness:0,first:a.bparam2===0,driftX:a.fparam1,driftY:a.fparam2,driftSpeed:a.iparam1/100});return}const o=d?et(d,E*1e3+a.packetIndex):null;if(!o)return;const u=a.entity||U[a.packetIndex]||0;u>0&&fe.push({time:E+a.delay,entity:u}),h.push({time:E+a.delay,path:o,entity:u,origin:a.origin,volume:1,pitch:1})},onTempEntity:a=>{const d=a.spriteIndex>0?r.get(a.spriteIndex)??null:null,o=a.teType===3?"explosion":a.teType===5?"smoke":a.teType===17?"sprite":a.teType===23?"glow":"sparks";I.push({time:E,kind:o,origin:a.origin,sprite:d,scale:a.scale/10,framerate:a.teType===3||a.teType===5?a.framerate:15,flags:a.flags,brightness:a.brightness,first:!1,driftX:0,driftY:0,driftSpeed:0})},onUserInfo:(a,d)=>{if(!d){x.delete(a);return}const o=Nt(d);x.set(a,{name:o.name??`Player ${a}`,steamId:o["*sid"]??"",model:o.model??"terror",hltv:o["*hltv"]==="1"})},onBaseline:a=>pe(a,!1),onPacketEntities:(a,d)=>pe(a,d),onUserMessage:(a,d)=>{const o=new D(d);try{switch(a.name){case"TeamInfo":{const u=o.u8();ce(u,ie[o.str()]??b);return}case"DeathMsg":{const u=o.u8(),m=o.u8(),p=o.u8()!==0,T=o.str();ue.push({time:E,attacker:u===0?"World":me(u),victim:me(m),weapon:T,headshot:p,attackerTeam:L.get(u)??b,victimTeam:L.get(m)??b});return}case"SayText":{o.u8();const u=[];for(;o.remaining>0;){const T=o.str().replace(/[\\x00-\\x1f]/g,"").trim();T&&u.push(T)}const m=u.filter(T=>!T.startsWith("#")),p=(m.length?m:u).join(": ");p&&de.push({time:E,text:p});return}case"TextMsg":{o.u8();const u=o.str(),m=yt[u],p=F[F.length-1];m&&!(p?.label===m&&E-p.time<5)&&F.push({time:E,label:m});return}case"ScoreInfo":{const u=o.u8(),m=o.i16(),p=o.i16();o.i16();const T=o.i16(),O=T===ae||T===oe?T:b;O!==b&&ce(u,O),g.scoreboard.push({t:E,slot:u,frags:m,deaths:p,team:O});return}case"Health":{g.health.push({t:E,v:o.u8()});return}case"Battery":{g.armor.push({t:E,v:Math.max(0,Math.min(999,o.i16()))});return}case"Money":{g.money.push({t:E,v:Math.max(0,o.i32())});return}case"CurWeapon":{const u=o.u8(),m=o.u8(),p=o.i8();g.weapon.push({t:E,id:u===0?0:m,clip:Math.max(0,p)});return}case"AmmoX":{const u=o.u8();g.ammo.push({t:E,type:u,amount:o.u8()});return}case"WeaponList":{const u=o.str(),m=o.i8(),p=o.u8();o.i8(),o.u8(),o.u8(),o.u8();const T=o.u8();g.weapons.set(T,{name:u,primaryAmmo:m,maxPrimary:p});return}case"TeamScore":{const u=o.str(),m=o.i16(),p=ie[u];p!==void 0&&p!==b&&g.teamScore.push({t:E,team:p,score:m});return}case"RoundTime":{g.roundTime.push({t:E,v:Math.max(0,o.i16())});return}case"Spectator":{const u=o.u8(),m=o.u8();u>=0&&g.spectating.push({t:E,slot:u,mode:m});return}case"SpecHealth":{g.specHealth.push({t:E,v:o.u8()});return}case"BarTime2":{const u=o.i16(),m=o.i16();g.barTime.push({t:E,secs:Math.max(0,u),pct:Math.max(0,Math.min(100,m))});return}case"SetFOV":{const u=o.remaining>=2?o.i16():o.u8();g.fov.push({t:E,fov:u});return}default:return}}catch{}}},z=new D(e),At=n.find(a=>a.type===1)??n[n.length-1];for(const a of n){let d=a.offset;const o=a.offset+a.length,u=a===At;let m=0;for(;d<o;){const p=Se(z,d);u&&(E=p.time,p.time>Y&&(Y=p.time)),(p.type===y.NetMsg||p.type===y.NetMsgStart)&&Le(ye(z,p),i,vt),u&&s&&++m>=4096&&(m=0,s({fraction:(d-a.offset)/a.length,stage:"Decoding demo"}));const T=Ne(z,p);if(T<0)break;d=T}}const X=[...re];for(const[a,d]of N){d.compact();const o=R.get(a);!o||d.count===0||X.push({entityIndex:a,modelPath:o,track:d})}X.sort((a,d)=>a.track.times[0]-d.track.times[0]),I.sort((a,d)=>a.time-d.time);const K=[];for(const[a,d]of W){const o=x.get(a);!o||o.hltv||d.count===0||(d.compact(),K.push({slot:a,name:o.name,steamId:o.steamId,model:o.model,team:L.get(a)??b,teamChanges:B.get(a)??[],isHltvProxy:!1,track:d}))}return K.sort((a,d)=>a.slot-d.slot),s?.({fraction:1,stage:"Ready"}),{mapName:t.mapName,hostName:le,duration:Y,players:K,models:r,kills:ue,chat:de,rounds:F,sounds:h.sort((a,d)=>a.time-d.time),muzzles:fe.sort((a,d)=>a.time-d.time),entities:X,effects:I,hud:g}}self.onmessage=e=>{try{let s=0;const t=It(new Uint8Array(e.data.bytes),c=>{const l=performance.now();l-s<80&&c.fraction<1||(s=l,H({type:"progress",fraction:c.fraction,stage:c.stage}))}),n=t.players.map(c=>({slot:c.slot,name:c.name,steamId:c.steamId,model:c.model,team:c.team,teamChanges:c.teamChanges,track:se(c.track)})),i=t.entities.map(c=>({entityIndex:c.entityIndex,modelPath:c.modelPath,track:se(c.track)})),r=[];for(const c of n)r.push(c.track.times.buffer,c.track.data.buffer);for(const c of i)r.push(c.track.times.buffer,c.track.data.buffer);H({type:"done",mapName:t.mapName,hostName:t.hostName,duration:t.duration,players:n,models:[...t.models],kills:t.kills,chat:t.chat,rounds:t.rounds,sounds:t.sounds,muzzles:t.muzzles,entities:i,effects:t.effects,hud:{...t.hud,weapons:[...t.hud.weapons]}},r)}catch(s){H({type:"error",message:s instanceof Error?s.message:String(s)})}};function H(e,s=[]){self.postMessage(e,s)}})();\n', Na = typeof self < "u" && self.Blob && new Blob([Io], { type: "text/javascript;charset=utf-8" });
function Yf(s) {
  let t;
  try {
    if (t = Na && (self.URL || self.webkitURL).createObjectURL(Na), !t) throw "";
    const e = new Worker(t, {
      name: s?.name
    });
    return e.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(t);
    }), e;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent(Io),
      {
        name: s?.name
      }
    );
  } finally {
    t && (self.URL || self.webkitURL).revokeObjectURL(t);
  }
}
class $f {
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
function Fa(s) {
  const t = new $f(s.stride, 1);
  return t.times = s.times, t.data = s.data, t.count = s.count, t;
}
const Kf = new TextDecoder("utf-8", { fatal: !0 });
function Oa(s, t, e) {
  const n = s.subarray(t, e);
  try {
    return Kf.decode(n);
  } catch {
    let i = "";
    for (let r = 0; r < n.length; r++) i += String.fromCharCode(n[r]);
    return i;
  }
}
class he {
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
    return this.offset < this.bytes.length && this.offset++, Oa(this.bytes, t, e);
  }
  /** Fixed-width, NUL-padded string field of exactly `size` bytes. */
  strFixed(t) {
    const e = this.offset;
    let n = e;
    for (let i = 0; i < t && this.bytes[e + i] !== 0; i++)
      n = e + i + 1;
    return this.offset = e + t, Oa(this.bytes, e, n);
  }
  slice(t) {
    const e = this.bytes.subarray(this.offset, this.offset + t);
    return this.offset += t, e;
  }
}
const Ba = 11, Ys = 0, $s = 1, Zf = 2, Ks = 3, Zs = 4, Js = 5, Jf = 6, Qi = 7, jf = 9, Qf = 10, Do = 6, Uo = 0, No = 1, tp = 2, ep = 3, np = 4, ip = 5, es = 0, rn = 1, mn = 2;
function Fo(s, t) {
  const e = s.teamChanges;
  let n = es;
  for (let i = 0; i < e.length && e[i].time <= t; i++) n = e[i].team;
  return n;
}
function we(s, t) {
  if (s.length === 0) return null;
  let e = 0, n = s.length - 1, i = -1;
  for (; e <= n; ) {
    const r = e + n >>> 1;
    s[r].t <= t ? (i = r, e = r + 1) : n = r - 1;
  }
  return i >= 0 ? s[i] : null;
}
function sp(s, t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of s.scoreboard) {
    if (n.t > t) break;
    e.set(n.slot, n);
  }
  return e;
}
class rp {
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
function ap(s, t, e) {
  return [s, e, -t];
}
function ns(s, t, e) {
  return [s, -e, t];
}
function Ti(s, t, e, n = new C()) {
  return n.set(s, e, -t);
}
function op(s, t, e = new C()) {
  const n = pe.degToRad(s), i = pe.degToRad(t), r = Math.cos(n);
  return Ti(
    Math.cos(i) * r,
    Math.sin(i) * r,
    -Math.sin(n),
    e
  ).normalize();
}
const lp = 28, $n = 16, cp = /* @__PURE__ */ new Set([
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
]), hp = (s) => s.toLowerCase().startsWith("sky"), up = 215, dp = 0.45, fp = 1.15, js = (s) => Math.min(Math.max(s / up, dp), fp), pp = (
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
), mp = (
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
function gp(s) {
  const t = new rp(2048), e = new yi(t.pixels, t.size, t.size, 1023);
  e.minFilter = 1006, e.magFilter = 1006, e.generateMipmaps = !1, e.colorSpace = oe;
  const n = /* @__PURE__ */ new Map(), i = [], r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const m of s.entities) {
    const f = m.model;
    if (!f || !f.startsWith("*")) continue;
    const b = Number.parseInt(f.slice(1), 10);
    if (!Number.isFinite(b)) continue;
    const M = m.origin?.split(/\s+/).map(Number);
    M && M.length === 3 && M.every(Number.isFinite) && a.set(b, M);
  }
  let o = 0;
  for (let m = 0; m < s.models.length; m++) {
    const f = s.models[m], b = a.get(m) ?? [0, 0, 0];
    for (let M = 0; M < f.faceCount; M++) {
      const y = s.faces[f.firstFace + M];
      if (!y) continue;
      const A = s.texInfo[y.texInfo];
      if (!A) continue;
      const w = s.textures[A.textureIndex];
      if (!w) continue;
      const R = w.name.toLowerCase();
      if (cp.has(R) || hp(R) || !w.pixels || w.width === 0) continue;
      const P = [];
      for (let j = 0; j < y.edgeCount; j++) {
        const mt = s.surfEdges[y.firstEdge + j], At = Math.abs(mt) * 2, X = (mt >= 0 ? s.edges[At] : s.edges[At + 1]) * 3;
        P.push([
          s.vertices[X] + b[0],
          s.vertices[X + 1] + b[1],
          s.vertices[X + 2] + b[2]
        ]);
      }
      if (P.length < 3) continue;
      const v = [], S = [];
      for (const j of P)
        v.push(j[0] * A.s[0] + j[1] * A.s[1] + j[2] * A.s[2] + A.sShift), S.push(j[0] * A.t[0] + j[1] * A.t[1] + j[2] * A.t[2] + A.tShift);
      const L = Math.floor(Math.min(...v) / $n), B = Math.ceil(Math.max(...v) / $n), F = Math.floor(Math.min(...S) / $n), H = Math.ceil(Math.max(...S) / $n), q = B - L + 1, k = H - F + 1;
      let $ = null;
      q > 0 && k > 0 && q <= 64 && k <= 64 && ($ = t.allocate(q, k)), $ ? y.lightmapOffset >= 0 && y.styles[0] !== 255 && y.lightmapOffset + q * k * 3 <= s.lighting.length ? t.write($.x, $.y, q, k, s.lighting, y.lightmapOffset) : t.writeWhite($.x, $.y, q, k) : o++;
      let z = r.get(A.textureIndex);
      z || (z = { positions: [], uvs: [], lightmapUvs: [], indices: [] }, r.set(A.textureIndex, z));
      const nt = z.positions.length / 3;
      for (let j = 0; j < P.length; j++) {
        const [mt, At, Ht] = ap(P[j][0], P[j][1], P[j][2]);
        if (z.positions.push(mt, At, Ht), z.uvs.push(v[j] / w.width, S[j] / w.height), $) {
          const X = v[j] / $n - L + 0.5, et = S[j] / $n - F + 0.5;
          z.lightmapUvs.push(($.x + X) / t.size, ($.y + et) / t.size);
        } else
          z.lightmapUvs.push(0.5 / t.size, 0.5 / t.size);
      }
      for (let j = 1; j < P.length - 1; j++)
        z.indices.push(nt, nt + j, nt + j + 1);
    }
  }
  e.needsUpdate = !0;
  const l = new We();
  l.name = "map";
  const c = new Cn();
  for (const [m, f] of r) {
    if (f.indices.length === 0) continue;
    const b = s.textures[m];
    let M = n.get(m);
    M || (M = new yi(b.pixels, b.width, b.height, 1023), M.wrapS = 1e3, M.wrapT = 1e3, M.minFilter = 1008, M.magFilter = 1006, M.generateMipmaps = !0, M.anisotropy = 4, M.colorSpace = oe, M.needsUpdate = !0, n.set(m, M));
    const y = new Ye();
    y.setAttribute("position", new _e(f.positions, 3)), y.setAttribute("uv", new _e(f.uvs, 2)), y.setAttribute("lightmapUv", new _e(f.lightmapUvs, 2)), y.setIndex(f.indices), y.computeBoundingSphere(), y.computeBoundingBox(), y.boundingBox && c.union(y.boundingBox);
    const A = new on({
      uniforms: {
        diffuseMap: { value: M },
        lightmap: { value: e },
        overbright: { value: 2.35 },
        brightness: { value: 1 },
        masked: { value: b.name.startsWith("{") }
      },
      vertexShader: pp,
      fragmentShader: mp,
      // Quake winds a front face clockwise; OpenGL calls that a back face.
      // Measured on de_inferno, 9342 of 9347 faces are wound opposite their
      // outward normal, so single-sided rendering makes it a coin-flip whether
      // a surface you are looking at survives culling — and any that loses is
      // a hole in the map. Drawing both sides costs some overdraw on a mesh of
      // barely 13k triangles and guarantees the map matches the game.
      side: 2
    });
    i.push(A);
    const w = new Me(y, A);
    w.name = b.name, w.frustumCulled = !0, l.add(w);
  }
  o > 0 && console.warn(`${o} faces exceeded the lightmap atlas and fell back to flat lighting`);
  const h = new lc();
  h.far = 512;
  const u = new C(0, -1, 0), d = new C(), p = new C(), g = new Ue();
  return {
    root: l,
    bounds: c,
    sampleLight: (m, f) => {
      d.copy(m).y += 24, h.set(d, u);
      const b = h.intersectObject(l, !0)[0];
      if (!b || !b.face || !(b.object instanceof Me)) return null;
      const M = b.object.geometry.getAttribute("lightmapUv"), y = b.object.geometry.getAttribute("position");
      if (!M || !y) return null;
      const { a: A, b: w, c: R } = b.face;
      if (g.set(
        new C().fromBufferAttribute(y, A),
        new C().fromBufferAttribute(y, w),
        new C().fromBufferAttribute(y, R)
      ), !g.getBarycoord(b.object.worldToLocal(b.point.clone()), p)) return null;
      const P = M.getX(A) * p.x + M.getX(w) * p.y + M.getX(R) * p.z, v = M.getY(A) * p.x + M.getY(w) * p.y + M.getY(R) * p.z, S = Math.min(Math.max(Math.round(P * t.size), 0), t.size - 1), B = (Math.min(Math.max(Math.round(v * t.size), 0), t.size - 1) * t.size + S) * 4;
      return f.setRGB(
        js(t.pixels[B]),
        js(t.pixels[B + 1]),
        js(t.pixels[B + 2])
      ), f;
    },
    setBrightness(m) {
      for (const f of i) f.uniforms.brightness.value = m;
    },
    dispose() {
      l.traverse((m) => {
        m instanceof Me && m.geometry.dispose();
      });
      for (const m of i) m.dispose();
      for (const m of n.values()) m.dispose();
      e.dispose();
    }
  };
}
const _p = "{";
function vp(s, t) {
  const e = new he(s, t), n = e.strFixed(16), i = e.u32(), r = e.u32(), a = [e.u32(), e.u32(), e.u32(), e.u32()];
  if (a[0] === 0 || i === 0 || r === 0)
    return { name: n, width: i, height: r, pixels: null };
  const o = t + a[0], l = i * r * 85 >> 6, c = t + a[0] + l + 2, h = n.startsWith(_p), u = new Uint8Array(i * r * 4);
  for (let d = 0; d < i * r; d++) {
    const p = s[o + d], g = c + p * 3, _ = d * 4;
    if (h && p === 255) {
      u[_] = 0, u[_ + 1] = 0, u[_ + 2] = 0, u[_ + 3] = 0;
      continue;
    }
    u[_] = s[g], u[_ + 1] = s[g + 1], u[_ + 2] = s[g + 2], u[_ + 3] = 255;
  }
  return { name: n, width: i, height: r, pixels: u };
}
const xp = 0, Sp = 2, yp = 3, Mp = 6, Ep = 7, bp = 8, Tp = 12, wp = 13, Ap = 14, Rp = 15;
function Cp(s) {
  const t = new he(s), e = t.i32();
  if (e !== 30)
    throw new Error(`Unsupported BSP version ${e} (expected 30, GoldSrc)`);
  const n = [];
  for (let M = 0; M < Rp; M++)
    n.push({ offset: t.i32(), length: t.i32() });
  const i = (M) => {
    const { offset: y, length: A } = n[M];
    return s.subarray(y, y + A);
  }, r = i(yp), a = new Float32Array(r.length / 4);
  new Uint8Array(a.buffer).set(r);
  const o = i(Tp), l = new Uint16Array(o.length / 2);
  new Uint8Array(l.buffer).set(o);
  const c = i(wp), h = new Int32Array(c.length / 4);
  new Uint8Array(h.buffer).set(c);
  const u = [], d = new he(i(Ep));
  for (; d.remaining >= 20; ) {
    d.skip(4);
    const M = d.i32(), y = d.u16(), A = d.u16(), w = [
      d.u8(),
      d.u8(),
      d.u8(),
      d.u8()
    ];
    u.push({ firstEdge: M, edgeCount: y, texInfo: A, styles: w, lightmapOffset: d.i32() });
  }
  const p = [], g = new he(i(Mp));
  for (; g.remaining >= 40; ) {
    const M = g.vec3(), y = g.f32(), A = g.vec3(), w = g.f32();
    p.push({
      s: M,
      sShift: y,
      t: A,
      tShift: w,
      textureIndex: g.u32(),
      flags: g.u32()
    });
  }
  const _ = [], m = new he(i(Ap));
  for (; m.remaining >= 64; ) {
    m.skip(24);
    const M = m.vec3();
    m.skip(16), m.skip(4), _.push({ origin: M, firstFace: m.i32(), faceCount: m.i32() });
  }
  const f = i(Sp), b = [];
  if (f.length >= 4) {
    const M = new he(f), y = M.u32();
    for (let A = 0; A < y; A++) {
      const w = M.i32();
      b.push(
        w < 0 ? { name: "", width: 0, height: 0, pixels: null } : vp(f, w)
      );
    }
  }
  return {
    vertices: a,
    edges: l,
    surfEdges: h,
    faces: u,
    texInfo: p,
    textures: b,
    models: _,
    lighting: i(bp),
    entities: Pp(i(xp))
  };
}
function Pp(s) {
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
const Lp = 1, Ip = 9, Dp = 14, Qs = -2, ka = 0.03125;
function Up(s, t = 3) {
  const e = new he(s, 4), n = [];
  for (let M = 0; M < 15; M++) n.push({ offset: e.i32(), length: e.i32() });
  const i = n[Lp], r = n[Ip], a = n[Dp];
  if (!i.length || !r.length || !a.length) return null;
  const o = Math.floor(i.length / 20), l = new Float32Array(o * 3), c = new Float32Array(o), h = new Uint8Array(o), u = new he(s, i.offset);
  for (let M = 0; M < o; M++)
    l[M * 3] = u.f32(), l[M * 3 + 1] = u.f32(), l[M * 3 + 2] = u.f32(), c[M] = u.f32(), h[M] = u.i32();
  const d = Math.floor(r.length / 8), p = new Int32Array(d), g = new Int32Array(d * 2), _ = new he(s, r.offset);
  for (let M = 0; M < d; M++)
    p[M] = _.i32(), g[M * 2] = _.i16(), g[M * 2 + 1] = _.i16();
  const m = new he(s, a.offset);
  m.skip(36);
  const f = [m.i32(), m.i32(), m.i32(), m.i32()], b = f[t] ?? f[1];
  return b < 0 || b >= d ? null : { planeNormals: l, planeDistances: c, planeTypes: h, children: g, planeNumbers: p, rootNode: b };
}
function za(s, t, e, n, i) {
  let r = t;
  for (; r >= 0; ) {
    const a = s.planeNumbers[r], o = s.planeTypes[a], l = o < 3 ? (o === 0 ? e : o === 1 ? n : i) - s.planeDistances[a] : s.planeNormals[a * 3] * e + s.planeNormals[a * 3 + 1] * n + s.planeNormals[a * 3 + 2] * i - s.planeDistances[a];
    r = s.children[r * 2 + (l < 0 ? 1 : 0)];
  }
  return r;
}
function Np(s, t, e) {
  const n = { fraction: 1, startSolid: !1 }, i = (r, a, o, l, c) => {
    if (r < 0)
      return r === Qs && (n.startSolid = !0), !0;
    const h = s.planeNumbers[r], u = s.planeTypes[h], d = s.planeDistances[h];
    let p, g;
    if (u < 3)
      p = l[u] - d, g = c[u] - d;
    else {
      const R = s.planeNormals[h * 3], P = s.planeNormals[h * 3 + 1], v = s.planeNormals[h * 3 + 2];
      p = R * l[0] + P * l[1] + v * l[2] - d, g = R * c[0] + P * c[1] + v * c[2] - d;
    }
    if (p >= 0 && g >= 0) return i(s.children[r * 2], a, o, l, c);
    if (p < 0 && g < 0) return i(s.children[r * 2 + 1], a, o, l, c);
    const _ = p - g;
    let m = _ === 0 ? 0 : (p < 0 ? p + ka : p - ka) / _;
    m = Math.min(Math.max(m, 0), 1);
    const f = a + (o - a) * m, b = [
      l[0] + m * (c[0] - l[0]),
      l[1] + m * (c[1] - l[1]),
      l[2] + m * (c[2] - l[2])
    ], M = p < 0 ? 1 : 0;
    if (!i(s.children[r * 2 + M], a, f, l, b)) return !1;
    if (za(s, s.children[r * 2 + (M ^ 1)], b[0], b[1], b[2]) !== Qs)
      return i(s.children[r * 2 + (M ^ 1)], f, o, b, c);
    let y = m, A = f;
    const w = [b[0], b[1], b[2]];
    for (; za(s, s.rootNode, w[0], w[1], w[2]) === Qs; ) {
      if (y -= 0.1, y < 0)
        return n.fraction = A, !1;
      A = a + (o - a) * y;
      for (let R = 0; R < 3; R++) w[R] = l[R] + y * (c[R] - l[R]);
    }
    return n.fraction = A, !1;
  };
  return i(s.rootNode, 0, 1, t, e), n;
}
const Ga = 2, Fp = 10;
function Op(s) {
  const t = new DataView(s.buffer, s.byteOffset, s.byteLength), e = s[0], n = s[2], i = t.getUint16(12, !0), r = t.getUint16(14, !0), a = s[16], o = s[17];
  if (n !== Ga && n !== Fp)
    throw new Error(`Unsupported TGA image type ${n}`);
  if (a !== 24 && a !== 32)
    throw new Error(`Unsupported TGA depth ${a}`);
  const l = a / 8, c = new Uint8Array(i * r * 4), h = (o & 32) === 0;
  let u = 18 + e, d = 0;
  const p = i * r, g = (_, m, f, b, M) => {
    const y = _ % i, A = Math.floor(_ / i), R = ((h ? r - 1 - A : A) * i + y) * 4;
    c[R] = b, c[R + 1] = f, c[R + 2] = m, c[R + 3] = M;
  };
  if (n === Ga) {
    for (; d < p; )
      g(d, s[u], s[u + 1], s[u + 2], l === 4 ? s[u + 3] : 255), u += l, d++;
    return { width: i, height: r, pixels: c };
  }
  for (; d < p && u < s.length; ) {
    const _ = s[u++], m = (_ & 127) + 1;
    if (_ & 128) {
      const f = s[u], b = s[u + 1], M = s[u + 2], y = l === 4 ? s[u + 3] : 255;
      u += l;
      for (let A = 0; A < m && d < p; A++) g(d++, f, b, M, y);
    } else
      for (let f = 0; f < m && d < p; f++)
        g(d++, s[u], s[u + 1], s[u + 2], l === 4 ? s[u + 3] : 255), u += l;
  }
  return { width: i, height: r, pixels: c };
}
function Bp(s, t, e) {
  return new yi(kp(s, t, e), t, e, 1023);
}
function kp(s, t, e) {
  const n = t * 4, i = new Uint8Array(s.length);
  for (let r = 0; r < e; r++)
    i.set(s.subarray(r * n, r * n + n), (e - 1 - r) * n);
  return i;
}
const Kn = {
  "+x": "ft",
  "-x": "bk",
  "+y": "lf",
  "-y": "rt",
  "+z": "up",
  "-z": "dn"
}, zp = [
  Kn["+x"],
  Kn["-x"],
  Kn["+z"],
  Kn["-z"],
  Kn["-y"],
  Kn["+y"]
], tr = 8e3;
async function Gp(s, t) {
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
function Vp(s) {
  const t = [], e = [];
  for (const i of zp) {
    const r = s[i];
    if (!r) return null;
    let a;
    try {
      a = Op(r);
    } catch {
      return null;
    }
    const o = Bp(a.pixels, a.width, a.height);
    o.colorSpace = oe, o.minFilter = 1006, o.magFilter = 1006, o.wrapS = 1001, o.wrapT = 1001, o.needsUpdate = !0, e.push(o), t.push(
      new Ei({
        map: o,
        side: 1,
        depthWrite: !1,
        fog: !1
      })
    );
  }
  const n = new Me(new si(tr, tr, tr), t);
  return n.name = "skybox", n.renderOrder = -1, n.frustumCulled = !1, {
    mesh: n,
    dispose() {
      n.geometry.dispose();
      for (const i of t) i.dispose();
      for (const i of e) i.dispose();
    }
  };
}
const Hp = 12, Wp = 28, Xp = -0.5, qp = 1;
class Yp {
  camera;
  mode = "third-person";
  /** Chase distance in world units. */
  distance = 110;
  /** Height above the player's origin that the chase camera looks at. */
  shoulderHeight = 50;
  /** Extra orbit applied on top of the player's own yaw, in radians. */
  orbitYaw = 0;
  orbitPitch = 0.28;
  /** Smoothing factor for chase motion; 1 disables smoothing. */
  smoothing = 0.18;
  /** Free-camera state. */
  freePosition = new C();
  freeYaw = 0;
  freePitch = 0;
  freeSpeed = 600;
  /** Keeps the chase camera out of walls; set by the viewer once a map loads. */
  lineOfSight = null;
  smoothedTarget = new C();
  desired = new C();
  lookAt = new C();
  pivot = new C();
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
    this.camera.getWorldDirection(t), this.freeYaw = Math.atan2(-t.x, -t.z), this.freePitch = Math.asin(pe.clamp(t.y, -1, 1));
  }
  /** Moves the free camera along its own axes. `delta` is in seconds. */
  moveFree(t, e, n, i, r) {
    const a = this.freeSpeed * i * (r ? 3 : 1), o = Math.sin(this.freeYaw), l = Math.cos(this.freeYaw), c = Math.cos(this.freePitch);
    this.freePosition.x += (-o * c * t + l * e) * a, this.freePosition.z += (-l * c * t - o * e) * a, this.freePosition.y += (Math.sin(this.freePitch) * t + n) * a;
  }
  lookFree(t, e) {
    this.freeYaw -= t, this.freePitch = pe.clamp(this.freePitch - e, -Math.PI / 2 + 0.01, Math.PI / 2 - 0.01);
  }
  orbit(t, e) {
    this.orbitYaw -= t, this.orbitPitch = pe.clamp(this.orbitPitch - e, Xp, qp);
  }
  zoom(t) {
    this.distance = pe.clamp(this.distance * (1 + t), 30, 900);
  }
  update(t, e = !1) {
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
      this.camera.position.copy(t.position), this.camera.position.y += lp, this.camera.rotation.set(0, 0, 0, "YXZ"), this.camera.rotateY(pe.degToRad(t.yaw) - Math.PI / 2), this.camera.rotateX(pe.degToRad(-t.pitch));
      return;
    }
    !this.initialised || e ? (this.smoothedTarget.copy(t.position), this.initialised = !0) : this.smoothedTarget.lerp(t.position, this.smoothing);
    const n = pe.degToRad(t.yaw) - Math.PI / 2 + this.orbitYaw, i = Math.cos(this.orbitPitch) * this.distance;
    if (this.desired.set(
      this.smoothedTarget.x + Math.sin(n) * i,
      this.smoothedTarget.y + this.shoulderHeight + Math.sin(this.orbitPitch) * this.distance,
      this.smoothedTarget.z + Math.cos(n) * i
    ), this.pivot.copy(this.smoothedTarget), this.pivot.y += this.shoulderHeight * 0.6, this.lineOfSight) {
      const r = this.lineOfSight(this.smoothedTarget, this.desired);
      if (r < 1) {
        const a = this.smoothedTarget.distanceTo(this.desired), o = Math.max(a * r - Hp, Wp);
        this.desired.lerpVectors(this.smoothedTarget, this.desired, Math.min(o / a, 1));
      }
    }
    this.camera.position.copy(this.desired), this.lookAt.copy(this.pivot), this.camera.lookAt(this.lookAt);
  }
}
const $p = {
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
}, Kp = 32, Oo = 64;
function Zp(s) {
  const t = new he(s), e = t.strFixed(4);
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
  const p = t.i32(), g = t.i32(), _ = t.i32(), m = t.i32(), f = t.i32(), b = [];
  for (let P = 0; P < o; P++) {
    const v = new he(s, l + P * 24), S = v.i32(), L = v.i32(), B = v.f32(), F = v.f32();
    v.skip(4);
    const H = v.i32();
    b.push({ bone: S, type: L, start: B, end: F, index: H });
  }
  const M = [];
  for (let P = 0; P < r; P++) {
    const v = new he(s, a + P * 112), S = v.strFixed(32), L = v.i32();
    v.skip(4), v.skip(24);
    const B = [v.f32(), v.f32(), v.f32(), v.f32(), v.f32(), v.f32()], F = [v.f32(), v.f32(), v.f32(), v.f32(), v.f32(), v.f32()];
    M.push({ name: S, parent: L, value: B, scale: F });
  }
  const y = [];
  for (let P = 0; P < c; P++) {
    const v = new he(s, h + P * 176), S = v.strFixed(32), L = v.f32(), B = v.i32();
    v.skip(8), v.skip(8);
    const F = v.i32();
    v.skip(8), v.skip(8);
    const H = v.vec3();
    v.skip(8), v.skip(24);
    const q = v.i32(), k = v.i32();
    v.skip(8);
    const $ = v.f32();
    v.skip(4);
    const z = v.f32();
    y.push({
      label: S,
      fps: L,
      flags: B,
      frameCount: F,
      animOffset: k,
      blendCount: q,
      blendStart: $,
      blendEnd: z,
      linearMovement: H
    });
  }
  const A = [];
  for (let P = 0; P < m; P++) {
    const v = new he(s, f + P * 76), S = v.strFixed(64), L = v.i32(), B = v.i32(), F = v.i32(), H = [];
    for (let q = 0; q < L; q++) {
      const k = new he(s, F + q * 112), $ = k.strFixed(64);
      k.skip(4), k.skip(4);
      const z = k.i32(), nt = k.i32(), j = k.i32(), mt = k.i32(), At = k.i32(), Ht = k.i32(), X = k.i32(), et = k.i32(), dt = [];
      for (let it = 0; it < z; it++) {
        const Mt = new he(s, nt + it * 20);
        Mt.skip(4);
        const Tt = Mt.i32(), Lt = Mt.i32();
        dt.push({ triangleCommandOffset: Tt, skinRef: Lt });
      }
      H.push({
        name: $,
        vertexCount: j,
        vertexOffset: At,
        vertexBoneOffset: mt,
        normalCount: Ht,
        normalOffset: et,
        normalBoneOffset: X,
        meshes: dt
      });
    }
    A.push({ name: S, base: B, models: H });
  }
  const w = [];
  for (let P = 0; P < u; P++) {
    const v = new he(s, d + P * 80), S = v.strFixed(64), L = v.i32(), B = v.i32(), F = v.i32(), H = v.i32();
    w.push({
      name: S,
      flags: L,
      width: B,
      height: F,
      pixels: Jp(s, H, B, F, (L & Oo) !== 0)
    });
  }
  const R = [];
  for (let P = 0; P < g; P++) {
    const v = [], S = new he(s, _ + P * p * 2);
    for (let L = 0; L < p; L++) v.push(S.u16());
    R.push(v);
  }
  return R.length === 0 && R.push(w.map((P, v) => v)), { name: i, bones: M, sequences: y, bodyParts: A, boneControllers: b, textures: w, skinFamilies: R, bytes: s };
}
function Jp(s, t, e, n, i) {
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
function Va(s, t, e, n, i) {
  const r = new DataView(s.buffer, s.byteOffset, s.byteLength), a = t + e * 12, o = r.getUint16(a + n * 2, !0);
  if (o === 0) return null;
  let l = a + o, c = i;
  for (let h = 0; h < 1e3; h++) {
    const u = s[l], d = s[l + 1];
    if (d === 0) return null;
    if (d > c) {
      const p = Math.min(c, u - 1);
      return r.getInt16(l + 2 + p * 2, !0);
    }
    c -= d, l += 2 + u * 2;
  }
  return null;
}
const Bo = "ZYX", jp = new qe(0, 0, 0, Bo), Qp = (s, t, e, n) => n.setFromEuler(jp.set(s, t, e, Bo));
function tm(s) {
  const t = Zp(s), e = new DataView(t.bytes.buffer, t.bytes.byteOffset, t.bytes.byteLength), n = [], i = [], r = [], a = [], o = [], l = [];
  let c = 0;
  const h = t.skinFamilies[0];
  for (const g of t.bodyParts) {
    const _ = g.models[0];
    if (_)
      for (const m of _.meshes) {
        const f = h[m.skinRef] ?? 0, b = t.textures[f], M = b?.width || 1, y = b?.height || 1, A = c;
        let w = m.triangleCommandOffset;
        for (; ; ) {
          const R = e.getInt16(w, !0);
          if (w += 2, R === 0) break;
          const P = R < 0, v = Math.abs(R), S = [];
          for (let B = 0; B < v; B++)
            S.push({
              position: e.getUint16(w, !0),
              normal: e.getUint16(w + 2, !0),
              s: e.getInt16(w + 4, !0),
              t: e.getInt16(w + 6, !0)
            }), w += 8;
          const L = (B, F, H) => {
            for (const q of [B, H, F]) {
              const k = S[q], $ = _.vertexOffset + k.position * 12, z = _.normalOffset + k.normal * 12;
              n.push(
                e.getFloat32($, !0),
                e.getFloat32($ + 4, !0),
                e.getFloat32($ + 8, !0)
              ), i.push(
                e.getFloat32(z, !0),
                e.getFloat32(z + 4, !0),
                e.getFloat32(z + 8, !0)
              ), r.push(k.s / M, k.t / y);
              const nt = t.bytes[_.vertexBoneOffset + k.position];
              a.push(nt, 0, 0, 0), o.push(1, 0, 0, 0), c++;
            }
          };
          for (let B = 0; B + 2 < v; B++)
            P ? L(0, B + 1, B + 2) : B % 2 === 0 ? L(B, B + 1, B + 2) : L(B + 1, B, B + 2);
        }
        c > A && l.push({ start: A, count: c - A, textureIndex: f });
      }
  }
  const u = new Ye();
  u.setAttribute("position", new _e(n, 3)), u.setAttribute("normal", new _e(i, 3)), u.setAttribute("uv", new _e(r, 2)), u.setAttribute("skinIndex", new ur(a, 4)), u.setAttribute("skinWeight", new _e(o, 4));
  const d = /* @__PURE__ */ new Map(), p = [];
  for (const g of l) {
    let _ = d.get(g.textureIndex);
    _ === void 0 && (_ = p.length, d.set(g.textureIndex, _), p.push(em(t, g.textureIndex))), u.addGroup(g.start, g.count, _);
  }
  return u.computeBoundingSphere(), {
    mdl: t,
    geometry: u,
    materials: p,
    boneNames: t.bones.map((g, _) => `${g.name || "bone"}_${_}`),
    boneParents: t.bones.map((g) => g.parent)
  };
}
function em(s, t) {
  const e = s.textures[t];
  if (!e) return new Ei({ color: 8947848 });
  const n = new yi(e.pixels, e.width, e.height, 1023);
  n.wrapS = 1e3, n.wrapT = 1e3, n.minFilter = 1008, n.magFilter = 1006, n.generateMipmaps = !0, n.anisotropy = 4, n.colorSpace = oe, n.needsUpdate = !0;
  const i = (e.flags & Kp) !== 0;
  return new Mo({
    map: n,
    transparent: i,
    blending: i ? 2 : 1,
    alphaTest: (e.flags & Oo) !== 0 ? 0.5 : 0,
    // Both sides, always. Reversing the winding above fixes the bulk of these
    // models, but roughly 30% of a player's triangles still disagree with
    // their own smoothed normals — straps, fingers and other thin geometry —
    // and any of those that culls is a hole in the figure.
    side: 2
  });
}
const nm = "Bip01 Spine", Ha = [];
class as {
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
  constructor(t) {
    this.data = t;
    const { mdl: e } = t;
    this.bones = e.bones.map(() => new go()), e.bones.forEach((r, a) => {
      this.bones[a].name = t.boneNames[a], r.name && this.boneByName.set(r.name, this.bones[a]), r.parent >= 0 && this.bones[r.parent].add(this.bones[a]);
    }), this.isTorso = e.bones.map(() => !1), e.bones.forEach((r, a) => {
      r.name === nm ? this.isTorso[a] = !0 : r.parent >= 0 && this.isTorso[r.parent] && (this.isTorso[a] = !0);
    }), this.materials = t.materials.map((r) => r.clone()), this.mesh = new kl(t.geometry, this.materials), this.mesh.frustumCulled = !1;
    const n = this.bones.filter((r, a) => e.bones[a].parent < 0);
    this.root = new We();
    for (const r of n) this.root.add(r);
    this.root.add(this.mesh), this.applyPose(0, 0, 0, 0);
    const i = this.bones.map(() => new Gt());
    this.mesh.bind(new pr(this.bones, i), new Gt());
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
  applyPose(t, e, n, i, r = 0.5, a = Ha) {
    const { mdl: o } = this.data, l = o.sequences[t] ?? o.sequences[0], c = o.sequences[n] ?? l;
    for (let h = 0; h < o.bones.length; h++) {
      const u = !this.isTorso[h] && c !== void 0 && n > 0, d = u ? c : l, p = u ? i : e;
      this.poseBone(h, d, p, u ? 0.5 : r, a);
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
      r ? (this.bones[i].position.copy(r.position), this.bones[i].quaternion.copy(r.quaternion)) : this.poseBone(i, n, 0, 0.5, Ha);
    }
  }
  poseBone(t, e, n, i, r) {
    const a = this.data.mdl.bones[t], o = this.bones[t], l = this.data.mdl.bytes, c = this.data.mdl.bones.length, h = e ? e.frameCount - 1 : 0, u = Math.min(Math.max(Math.floor(n), 0), h), d = Math.min(u + 1, h), p = Math.min(Math.max(n - u, 0), 1), g = e ? Math.max(e.blendCount, 1) : 1, _ = Math.min(Math.max(i, 0), 1) * (g - 1), m = Math.floor(_), f = Math.min(m + 1, g - 1), b = _ - m, M = (A, w) => {
      const R = Va(l, A, t, w, u);
      if (R === null) return null;
      if (d === u) return R;
      const P = Va(l, A, t, w, d) ?? R;
      return R + (P - R) * p;
    }, y = [0, 0, 0, 0, 0, 0];
    for (let A = 0; A < 6; A++) {
      let w = a.value[A];
      if (e && e.frameCount > 0) {
        const R = e.animOffset + m * c * 12, P = M(R, A);
        if (P !== null) {
          let v = P;
          if (f !== m) {
            const S = e.animOffset + f * c * 12, L = M(S, A) ?? P;
            v = P + (L - P) * b;
          }
          w += v * a.scale[A];
        }
      }
      y[A] = w;
    }
    for (const A of this.data.mdl.boneControllers) {
      if (A.bone !== t) continue;
      const w = $p[A.type];
      if (w === void 0) continue;
      const R = r[A.index];
      if (R === void 0) continue;
      const P = A.start + (A.end - A.start) * Math.min(Math.max(R, 0), 1);
      y[w] += w >= 3 ? pe.degToRad(P) : P;
    }
    this.position.set(y[0], y[1], y[2]), Qp(y[3], y[4], y[5], this.quaternion), o.position.copy(this.position), o.quaternion.copy(this.quaternion);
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
const Wa = 0.6, ko = /* @__PURE__ */ new Set(["death1", "death2", "death3", "head", "gutshot", "back", "forward", "left", "right", "crouch_die"]), Ke = {
  [rn]: 15099964,
  [mn]: 5216982,
  0: 11184810
}, im = new Re().setFromAxisAngle(new C(1, 0, 0), -Math.PI / 2), sm = new C(0, 0, 1), Xa = new Re(), rm = /* @__PURE__ */ new Set(["terror", "leet", "arctic", "guerilla"]), am = 82, om = 0.022, lm = 2600, qa = 12, cm = 8;
function bn(s, t, e, n = !1) {
  const i = s.track, r = i.indexAt(t);
  if (e.present = !1, e.stale = !1, e.sampleTime = -1, r < 0 || i.count === 0) return e;
  const a = i.times[r];
  if (t - a > Wa && !n) return e;
  e.stale = t - a > Wa;
  const o = r * Ba, l = !e.stale && r + 1 < i.count, h = (l ? i.times[r + 1] : a) - a, u = l && h > 1e-6 ? Math.min((t - a) / h, 1) : 0, d = (r + 1) * Ba, p = (b) => {
    const M = i.data[o + b];
    return l ? M + (i.data[d + b] - M) * u : M;
  }, g = p(Ys), _ = p($s), m = p(Zf);
  if (Ti(g, _, m, e.position), e.pitch = er(
    i.data[o + Ks],
    l ? i.data[d + Ks] : i.data[o + Ks],
    u,
    360
  ), e.yaw = er(
    i.data[o + Zs],
    l ? i.data[d + Zs] : i.data[o + Zs],
    u,
    360
  ), l && h > 1e-6) {
    const b = i.data[d + Ys] - i.data[o + Ys], M = i.data[d + $s] - i.data[o + $s];
    e.speed = Math.hypot(b, M) / h, e.moveYaw = e.speed > 1e-3 ? pe.radToDeg(Math.atan2(M, b)) : e.yaw;
  } else
    e.speed = 0, e.moveYaw = e.yaw;
  e.sequence = i.data[o + Js];
  const f = !l || i.data[d + Js] === i.data[o + Js];
  return e.frame = f ? er(i.data[o + Qi], l ? i.data[d + Qi] : i.data[o + Qi], u, 256) : i.data[o + Qi], e.gaitSequence = i.data[o + Jf], e.modelIndex = i.data[o + Qf], e.weaponModelIndex = i.data[o + jf], e.sampleTime = a, e.present = !0, e;
}
function Ya(s, t) {
  return (t - s + 540) % 360 - 180;
}
function er(s, t, e, n) {
  const i = n / 2, r = (t - s + i + n) % n - i;
  return s + r * e;
}
function Zn() {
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
class zo {
  cache = /* @__PURE__ */ new Map();
  baseUrl;
  constructor(t) {
    this.baseUrl = t;
  }
  load(t) {
    let e = this.cache.get(t);
    return e || (e = fetch(`${this.baseUrl}/${t}`).then((n) => n.ok ? n.arrayBuffer() : Promise.reject(new Error(String(n.status)))).then((n) => tm(new Uint8Array(n))).catch((n) => (console.warn(`Could not load model ${t}:`, n.message), null)), this.cache.set(t, e)), e;
  }
}
class hm {
  /** Positioned, never rotated — so the name tag stays overhead. */
  root = new We();
  /** Carries the Quake-to-scene rotation and the player's yaw. */
  body = new We();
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
  /** Time of this player's last death in the recording, or null if never killed. */
  /** Last kill-event time naming this player dead, or null. Public: the ESP needs it too. */
  deathTime = null;
  /** True while this actor is drawn as a body on the ground (markers hook). */
  lying = !1;
  deathHeadshot = !1;
  /** Round-end markers, ascending — corpses are deleted when the round restarts. */
  roundEnds;
  /** Generic death clip used when the track never recorded the fall. */
  genericDeathSequence = null;
  constructor(t, e, n) {
    this.player = t, this.library = e, this.replay = n, this.roundEnds = n.rounds.map((i) => i.time);
    for (const i of n.kills)
      i.victim === t.name && (this.deathTime === null || i.time > this.deathTime) && (this.deathTime = i.time, this.deathHeadshot = i.headshot);
    this.root.add(this.body), this.label = um(t.name, Ke[t.team] ?? Ke[0]), this.labelPixels = { width: this.label.scale.x, height: this.label.scale.y }, this.label.position.set(0, am, 0), this.root.add(this.label), this.fallback = new Me(
      new xr(14, 34, 4, 8),
      new Mo({ color: Ke[t.team] ?? Ke[0] })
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
      if (i) return rm.has(i) ? rn : mn;
    }
    return Fo(this.player, t);
  }
  update(t, e, n) {
    if (t.stale) {
      const o = this.isDeathPose(t), l = this.deathTime !== null && this.deathTime <= n, c = o || l, h = this.roundEnds.some((u) => u > t.sampleTime && u <= n);
      if (c && h) {
        this.lying = !1, this.root.visible = !1;
        return;
      }
      if (this.lying = c, this.root.visible = t.present, !t.present) {
        this.lying = !1;
        return;
      }
      o ? t.frame = 255 : l && (t.sequence = this.genericDeath(), t.frame = 255), t.speed = 0;
    } else if (this.lying = !1, this.root.visible = t.present, !t.present) return;
    this.root.position.copy(t.position);
    const i = this.updateGaitYaw(t, e);
    Xa.setFromAxisAngle(sm, pe.degToRad(i)), this.body.quaternion.copy(im).multiply(Xa), this.ensureModel(t.modelIndex);
    const r = this.instance;
    if (!r) return;
    const a = this.studioFrames(r, t);
    this.advanceGait(r, a.gaitSequence, t.speed, e), r.applyPose(
      a.sequence,
      a.frame,
      a.gaitSequence,
      a.gaitFrame,
      a.blend,
      this.controllers
    ), this.ensureWeapon(t.weaponModelIndex), this.weapon?.followSkeleton(r);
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
    return e !== null && ko.has(e.toLowerCase());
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
      !n || this.currentWeaponPath !== e || (this.weapon && (this.body.remove(this.weapon.root), this.weapon.dispose()), this.weapon = new as(n), this.body.add(this.weapon.root));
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
    if (t.speed < qa)
      this.gaitYaw = t.yaw;
    else {
      const r = Ya(this.gaitYaw, t.moveYaw);
      this.gaitYaw += r * Math.min(e * cm, 1);
    }
    let n = Ya(this.gaitYaw, t.yaw);
    n > 120 ? (this.gaitYaw += 180, n -= 180) : n < -120 && (this.gaitYaw -= 180, n += 180);
    const i = Math.min(Math.max(n / 4 + 30, 0), 60) / 60;
    return this.controllers[0] = i, this.controllers[1] = i, this.controllers[2] = i, this.controllers[3] = i, this.gaitYaw;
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
    a > 1 ? this.gaitPhase += n * i / a * r.frameCount : n > qa && (this.gaitPhase += i * r.fps);
  }
  studioFrames(t, e) {
    const n = t.sequenceInfo, i = Math.max(0, Math.min(Math.round(e.sequence), n.length - 1)), r = Math.max(0, Math.min(Math.round(e.gaitSequence), n.length - 1)), a = n[i]?.frameCount ?? 1, o = e.frame / 256 * Math.max(a - 1, 0), l = n[r]?.frameCount ?? 1, c = l > 1 ? (this.gaitPhase % l + l) % l : 0, h = n[i], u = h ? h.blendEnd - h.blendStart : 0, d = u > 0.1 ? Math.min(Math.max((e.pitch - h.blendStart) / u, 0), 1) : 0.5;
    return { sequence: i, frame: o, gaitSequence: r, gaitFrame: c, blend: d };
  }
  ensureModel(t) {
    const e = this.replay.models.get(t) ?? this.userinfoModel();
    !e || e === this.currentModelPath || (this.currentModelPath = e, this.library.load(e).then((n) => {
      !n || this.currentModelPath !== e || (this.instance && (this.body.remove(this.instance.root), this.instance.dispose()), this.instance = new as(n), this.body.add(this.instance.root), this.fallback.visible = !1);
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
    if (!e || n > lm) {
      this.label.visible = !1;
      return;
    }
    this.label.visible = !0;
    const i = 2 * n * Math.tan(pe.degToRad(t.fov / 2)), r = om * i / this.labelPixels.height;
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
function um(s, t) {
  const n = '600 56px system-ui, -apple-system, "Segoe UI", sans-serif', i = document.createElement("canvas").getContext("2d");
  i.font = n;
  const r = Math.ceil(i.measureText(s).width) + 56, a = 88, o = document.createElement("canvas");
  o.width = r, o.height = a;
  const l = o.getContext("2d");
  l.font = n, l.textBaseline = "middle";
  const c = 24;
  l.fillStyle = "rgba(8, 11, 16, 0.62)", l.beginPath(), l.roundRect(0, 0, r, a, c), l.fill(), l.fillStyle = `#${t.toString(16).padStart(6, "0")}`, l.fillText(s, 28, a / 2);
  const h = new ls(o);
  h.colorSpace = oe, h.minFilter = 1008, h.generateMipmaps = !0, h.anisotropy = 4;
  const u = new fr(new os({ map: h, transparent: !0 }));
  return u.scale.set(1e-3, 1e-3, 1), u.renderOrder = 10, u;
}
const dm = 180, fm = 4e3, nr = 0.05, pm = 12, mm = 1;
class gm {
  context;
  master;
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
    this.context.state === "suspended" && this.context.resume();
  }
  suspend() {
    this.context.state === "running" && this.context.suspend();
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
    if (t < this.lastTime || t - this.lastTime > mm) {
      this.seek(t);
      return;
    }
    for (this.updateListener(e); this.cursor < this.cues.length && this.cues[this.cursor].time <= t; ) {
      const i = this.cues[this.cursor++], r = `${i.path}|${i.entity}`, a = this.lastPlayed.get(r);
      a !== void 0 && i.time - a < nr || (this.lastPlayed.set(r, i.time), i.time - this.voiceWindowAt >= nr && (this.voiceWindowAt = i.time, this.voices = 0), !(++this.voices > pm) && this.play(i, n));
    }
    if (this.lastPlayed.size > 512)
      for (const [i, r] of this.lastPlayed)
        t - r > nr && this.lastPlayed.delete(i);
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
    const i = t.origin ? Ti(t.origin[0], t.origin[1], t.origin[2], new C()) : e(t.entity), r = this.context.createBufferSource();
    r.buffer = n, r.playbackRate.value = t.pitch;
    const a = this.context.createGain();
    if (a.gain.value = t.volume, i) {
      const o = this.context.createPanner();
      o.panningModel = "equalpower", o.distanceModel = "inverse", o.refDistance = dm, o.maxDistance = fm, o.positionX ? (o.positionX.value = i.x, o.positionY.value = i.y, o.positionZ.value = i.z) : o.setPosition(i.x, i.y, i.z), r.connect(a).connect(o).connect(this.master);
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
    this.context.close();
  }
}
const _m = new Re().setFromAxisAngle(new C(1, 0, 0), -Math.PI / 2), vm = new Re().setFromAxisAngle(new C(0, 1, 0), Math.PI / 2), xm = 60, Sm = 2.6, ym = 1.6, Mm = 0.055;
function Em() {
  const t = document.createElement("canvas");
  t.width = 96, t.height = 96;
  const e = t.getContext("2d"), n = 96 / 2;
  e.clearRect(0, 0, 96, 96), e.strokeStyle = "#00ff41", e.fillStyle = "#00ff41", e.shadowColor = "rgba(0,0,0,0.9)", e.shadowBlur = 2, e.beginPath(), e.arc(n, n, 3.6, 0, Math.PI * 2), e.fill(), e.lineWidth = 3.8;
  const i = 9, r = 22;
  for (const [o, l] of [[1, 0], [-1, 0], [0, 1], [0, -1]])
    e.beginPath(), e.moveTo(n + o * i, n + l * i), e.lineTo(n + o * r, n + l * r), e.stroke();
  const a = new ls(t);
  return a.colorSpace = oe, a.minFilter = 1006, a.magFilter = 1006, a;
}
class bm {
  scene = new po();
  camera = new Pe(xm, 1, 1, 500);
  holder = new We();
  library;
  instance = null;
  currentPath = "";
  bobPhase = 0;
  crosshair;
  constructor(t) {
    this.library = new zo(t), this.scene.add(new wo(16777215, 1.05));
    const e = new To(16777215, 0.9);
    e.position.set(0.5, 1.2, 0.7), this.scene.add(e), this.holder.quaternion.copy(vm).multiply(_m), this.scene.add(this.holder);
    const n = Em();
    this.crosshair = new Me(
      new bi(2.1, 2.1),
      new Ei({ map: n, transparent: !0, depthTest: !1, depthWrite: !1 })
    ), this.crosshair.position.set(0, 0, -30), this.crosshair.renderOrder = 999, this.scene.add(this.crosshair);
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
    if (e !== this.currentPath) {
      if (this.currentPath = e ?? "", !e) {
        this.disposeInstance();
        return;
      }
      this.library.load(e).then((n) => {
        this.currentPath === e && (this.disposeInstance(), n && (this.instance = new as(n), this.instance.applyPose(0, 0, 0, 0, 0.5), this.holder.add(this.instance.root)));
      });
    }
  }
  disposeInstance() {
    this.instance && (this.holder.remove(this.instance.root), this.instance.dispose(), this.instance = null);
  }
  /** Advances the walk bob; `speed` is the followed player's horizontal speed. */
  update(t, e) {
    this.bobPhase += t * e * Mm;
    const n = Math.min(e / 240, 1);
    this.holder.position.set(
      Math.sin(this.bobPhase) * Sm * n,
      Math.abs(Math.cos(this.bobPhase)) * ym * n,
      0
    );
  }
  /** Draws after the main pass: no clear, depth reset, crosshair on top. */
  renderAfter(t, e) {
    this.camera.aspect = e, this.camera.updateProjectionMatrix();
    const n = t.autoClear;
    t.autoClear = !1, t.clearDepth(), t.render(this.scene, this.camera), t.autoClear = n;
  }
  dispose() {
    this.disposeInstance(), this.crosshair.geometry.dispose();
    const t = this.crosshair.material;
    t.map?.dispose(), t.dispose();
  }
}
const Tm = 1347634249;
function wm(s) {
  const t = new DataView(s.buffer, s.byteOffset, s.byteLength);
  if (s.length < 44 || t.getUint32(0, !0) !== Tm)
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
        const f = $a(t, s, r);
        r = f.next, l.push({ width: f.width, height: f.height, pixels: f.pixels, intervals: _ });
      }
      continue;
    }
    const p = $a(t, s, r);
    r = p.next, l.push({ width: p.width, height: p.height, pixels: p.pixels, intervals: null });
  }
  const c = l.map((u) => ({
    width: u.width,
    height: u.height,
    texture: Am(u, o, n)
  })), h = l.every((u) => u.intervals !== null) ? l.map((u) => u.intervals[0] || 0.1) : null;
  return { frames: c, texFormat: n, intervals: h };
}
function $a(s, t, e) {
  const n = s.getInt32(e + 8, !0), i = s.getInt32(e + 12, !0), r = t.subarray(e + 16, e + 16 + n * i);
  return { width: n, height: i, pixels: r, next: e + 16 + n * i };
}
function Am(s, t, e) {
  const n = document.createElement("canvas");
  n.width = Math.max(1, s.width), n.height = Math.max(1, s.height);
  const i = n.getContext("2d"), r = i.createImageData(n.width, n.height), a = r.data;
  for (let l = 0; l < s.width * s.height; l++) {
    const c = s.pixels[l], h = t[c * 3], u = t[c * 3 + 1], d = t[c * 3 + 2];
    let p = 255;
    (e === 1 || e === 2 || e === 3) && (p = Math.max(h, u, d), e === 3 && (p = p > 110 ? 255 : 0)), a[l * 4] = h, a[l * 4 + 1] = u, a[l * 4 + 2] = d, a[l * 4 + 3] = p;
  }
  i.putImageData(r, 0, 0);
  const o = new ls(n);
  return o.colorSpace = oe, o.minFilter = 1006, o.magFilter = 1006, o.generateMipmaps = !1, o;
}
const Ka = /* @__PURE__ */ new Map();
function pn(s, t) {
  const e = `${s}/${t}`;
  let n = Ka.get(e);
  return n || (n = fetch(`${s}/${t}`).then((i) => i.ok ? i.arrayBuffer() : Promise.reject(new Error(String(i.status)))).then((i) => wm(new Uint8Array(i))).catch((i) => (console.warn(`Could not load sprite ${t}:`, i instanceof Error ? i.message : i), null)), Ka.set(e, n)), n;
}
const Rm = 0.6, Cm = new Re().setFromAxisAngle(new C(1, 0, 0), -Math.PI / 2), Pm = new C(0, 0, 1), Lm = new C(0, 1, 0), Im = new C(1, 0, 0), Za = new Re(), Ja = new Re(), ja = new Re(), Qa = new Re(), Dm = 1, Um = 2;
function Nm() {
  const t = document.createElement("canvas");
  t.width = 64, t.height = 64;
  const e = t.getContext("2d"), n = 64 / 2;
  e.clearRect(0, 0, 64, 64);
  const i = e.createRadialGradient(n, n, 1, n, n, 15);
  i.addColorStop(0, "rgba(255, 255, 255, 1)"), i.addColorStop(0.35, "rgba(255, 226, 130, 0.95)"), i.addColorStop(1, "rgba(255, 180, 60, 0)"), e.fillStyle = i, e.fillRect(0, 0, 64, 64), e.strokeStyle = "rgba(255, 244, 190, 0.9)", e.lineCap = "round", e.shadowColor = "rgba(255, 220, 120, 0.9)", e.shadowBlur = 6;
  for (const [a, o, l] of [[1, 0.28, 26], [-1, 0.28, 26], [0.28, 1, 26], [0.28, -1, 26]])
    e.lineWidth = 4.5, e.beginPath(), e.moveTo(n - a * l, n - o * l), e.lineTo(n + a * l, n + o * l), e.stroke();
  const r = new ls(t);
  return r.colorSpace = oe, r;
}
class Fm {
  scene;
  texture;
  actives = [];
  constructor(t) {
    this.scene = t, this.texture = Nm();
  }
  spawn(t, e, n = 1) {
    const i = new os({
      map: this.texture,
      blending: 2,
      depthWrite: !1,
      depthTest: !1,
      transparent: !0,
      opacity: 1
    }), r = new fr(i);
    r.position.copy(t), r.renderOrder = 20;
    const a = 15 * n;
    r.scale.set(a, a, 1), this.scene.add(r);
    const o = new rr(16761707, 55, 150, 2);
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
class Om {
  scene;
  baseUrl;
  effects;
  pointer = 0;
  actives = [];
  actors = [];
  /** Flashbang detonations, in time order — read by the whiteout pass. */
  flashes = [];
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
    this.scene = t, this.baseUrl = n, this.effects = i.effects, this.roundTimes = i.rounds.map((a) => a.time), this.muzzles = i.muzzles ?? [], this.muzzleFlashes = new Fm(t), this.getShooterPose = r ?? null;
    for (const a of i.entities) {
      const o = new Bm(a, e);
      this.actors.push(o), this.scene.add(o.root);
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
      this.actives = [], this.pointer = this.effects.findIndex((e) => e.time >= t), this.pointer < 0 && (this.pointer = this.effects.length), this.muzzlePointer = this.muzzles.findIndex((e) => e.time >= t), this.muzzlePointer < 0 && (this.muzzlePointer = this.muzzles.length), this.muzzleFlashes.seek(), this.cloudSeeds.length = 0, this.flashes.length = 0;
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
        r && (op(0, r.yaw, this.forward), this.scratch.copy(r.position).addScaledVector(this.forward, 21), this.scratch.y += 15, this.muzzleFlashes.spawn(this.scratch, t, 1));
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
        this.flashes.push({ time: t, position: a }), this.spawnFlash(a, t);
      }
  }
  /**
   * How whiteout-blind `position` makes the followed viewer at `time`,
   * 0..1. Distance and facing falloff mirror the engine's `RadiusFlash`:
   * point-blank always whites out, across the map nothing does.
   */
  blindAt(t, e, n) {
    let i = 0;
    for (const r of this.flashes) {
      const a = n - r.time;
      if (a < 0 || a > 1.6) continue;
      let o = 1;
      if (t) {
        const c = t.distanceTo(r.position);
        if (c <= 150) o = 1;
        else {
          if (c >= 700) continue;
          o = 1 - (c - 150) / 550 * 0.88;
        }
        if (e !== null) {
          const h = this.scratch.copy(r.position).sub(t), u = ns(h.x, h.y, h.z), d = (Math.cos(e * Math.PI / 180) * u[0] + Math.sin(e * Math.PI / 180) * u[1]) / Math.max(1e-6, Math.hypot(u[0], u[1]));
          o *= d > 0.5 ? 1 : d > 0 ? 0.75 : d > -0.5 ? 0.45 : 0.2;
        }
      } else
        o = 0.18;
      const l = Math.pow(Math.max(0, 1 - a / 1.6), 1.4);
      i = Math.max(i, o * l);
    }
    return Math.min(0.93, i);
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
    return Ti(e, n, i, new C());
  }
  add(t) {
    this.actives.push(t), this.scene.add(t.object), t.light && this.scene.add(t.light);
  }
  makeSprite(t, e, n, i, r, a) {
    const o = t.frames[0], l = new os({
      map: o.texture,
      color: i,
      transparent: !0,
      opacity: r,
      blending: a ? 2 : 1,
      depthWrite: !1,
      depthTest: !0
    }), c = new fr(l);
    return c.scale.set(o.width * n, o.height * n, 1), c.position.copy(e), c;
  }
  removeEffect(t) {
    this.scene.remove(t.object), t.object.material.dispose(), t.light && this.scene.remove(t.light);
  }
  spawnExplosion(t) {
    const e = t.sprite ?? "sprites/fexplo.spr";
    pn(this.baseUrl, e).then((n) => {
      if (!n || this.seekedAway(t.time)) return;
      const i = t.framerate > 0 ? t.framerate : 30, a = (t.flags & Dm) === 0 && n.texFormat !== 2, o = this.positionOf(t), l = n.frames.length, c = this.makeSprite(n, o, t.scale, 16777215, 1, a), h = (t.flags & Um) !== 0 ? null : new rr(16752725, 150, 620, 1.7);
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
    pn(this.baseUrl, e).then((n) => {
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
    pn(this.baseUrl, e).then((n) => {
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
    pn(this.baseUrl, e).then((n) => {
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
    pn(this.baseUrl, "sprites/spark1.spr").then((n) => {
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
    pn(this.baseUrl, r).then((a) => {
      if (!a || this.seekedAway(t.time)) return;
      const o = pe.clamp(t.driftSpeed * 1.6, 1.4, 4.6), l = e.clone();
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
    pn(this.baseUrl, "sprites/gas_puff_01.spr").then((n) => {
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
    pn(this.baseUrl, "sprites/ledglow.spr").then((n) => {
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
        light: new rr(16777215, 160, 900, 1.6),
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
    this.actors.length = 0;
  }
}
class Bm {
  constructor(t, e) {
    this.entity = t, this.library = e, this.modelPath = t.modelPath, this.root.add(this.body), this.root.visible = !1, this.ensureModel();
  }
  root = new We();
  body = new We();
  instance = null;
  modelPathLoaded = "";
  modelPath;
  /** Position in scene space as of the last update. */
  lastPosition = new C();
  wasPresent = !1;
  vanished = !1;
  ensureModel() {
    this.modelPathLoaded !== this.modelPath && (this.modelPathLoaded = this.modelPath, this.library.load(this.modelPath).then((t) => {
      !t || this.modelPathLoaded !== this.modelPath || (this.instance && (this.body.remove(this.instance.root), this.instance.dispose()), this.instance = new as(t), this.body.add(this.instance.root));
    }));
  }
  /**
   * Advances the actor to `time`. Returns true on the frame the entity
   * vanishes after having been visible — the caller decides what that means
   * (a flashbang's detonation is one such vanish).
   */
  update(t, e) {
    const n = this.entity.track, i = n.indexAt(t), r = i >= 0 ? n.times[i] : -1 / 0;
    if (!(i >= 0 && t - r <= Rm)) {
      this.root.visible = !1;
      const g = this.wasPresent;
      return this.wasPresent = !1, this.vanished = this.vanished || g, g;
    }
    this.wasPresent = !0, this.root.visible = !0;
    const o = i * Do, l = n.data[o + Uo], c = n.data[o + No], h = n.data[o + tp];
    Ti(l, c, h, this.root.position), this.lastPosition.copy(this.root.position);
    const u = pe.degToRad(n.data[o + ep]), d = pe.degToRad(n.data[o + np]), p = pe.degToRad(n.data[o + ip]);
    return Za.setFromAxisAngle(Pm, d), Ja.setFromAxisAngle(Lm, u), ja.setFromAxisAngle(Im, p), Qa.copy(Za).multiply(Ja).multiply(ja), this.body.quaternion.copy(Cm).multiply(Qa), !1;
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
function km(s) {
  if (!s) return !0;
  const t = s.toLowerCase();
  return t.includes("sky") || t.includes("water") || t.includes("lava") || t.includes("slime") || t.includes("null") || t.includes("hint") || t.includes("skip") || t.includes("trigger");
}
function zm(s, t) {
  let e = 0, n = 0, i = 0;
  for (let r = 0; r < t.length; r++) {
    const a = t[r] * 3, o = t[(r + 1) % t.length] * 3, l = s[a], c = s[a + 1], h = s[a + 2], u = s[o], d = s[o + 1], p = s[o + 2];
    e += (c - d) * (h + p), n += (h - p) * (l + u), i += (l - u) * (c + d);
  }
  return [e, n, i];
}
function Gm(s) {
  const t = s.vertices, e = [];
  for (const n of s.faces) {
    const i = [];
    for (let d = 0; d < n.edgeCount; d++) {
      const p = s.surfEdges[n.firstEdge + d], g = Math.abs(p), _ = s.edges[g * 2], m = s.edges[g * 2 + 1];
      i.push(p >= 0 ? _ : m);
    }
    if (i.length < 3) continue;
    const r = s.texInfo[n.texInfo], a = r ? s.textures[r.textureIndex] : void 0;
    if (km(a?.name)) continue;
    const [o, l, c] = zm(t, i), h = Math.hypot(o, l, c);
    if (h < 1e-6 || Math.abs(c) / h < 0.42) continue;
    const u = new Float32Array(i.length * 2);
    for (let d = 0; d < i.length; d++)
      u[d * 2] = t[i[d] * 3], u[d * 2 + 1] = t[i[d] * 3 + 1];
    e.push({ xy: u });
  }
  return e;
}
function Vm(s, t = 512) {
  const e = Gm(s);
  if (e.length === 0) return null;
  let n = 1 / 0, i = -1 / 0, r = 1 / 0, a = -1 / 0;
  for (const m of e)
    for (let f = 0; f < m.xy.length; f += 2) {
      const b = m.xy[f], M = m.xy[f + 1];
      b < n && (n = b), b > i && (i = b), M < r && (r = M), M > a && (a = M);
    }
  if (!Number.isFinite(n) || i - n < 64 || a - r < 64)
    for (let m = 0; m < s.vertices.length; m += 3) {
      const f = s.vertices[m], b = s.vertices[m + 1];
      f < n && (n = f), f > i && (i = f), b < r && (r = b), b > a && (a = b);
    }
  const o = i - n, l = a - r, h = (t - 18 * 2) / Math.max(o, l), u = (t - o * h) / 2, d = (t - l * h) / 2, p = (m, f) => [
    u + (m - n) * h,
    t - (d + (f - r) * h)
  ], g = document.createElement("canvas");
  g.width = t, g.height = t;
  const _ = g.getContext("2d");
  if (!_) return null;
  _.clearRect(0, 0, t, t);
  for (const m of e) {
    _.beginPath();
    for (let f = 0; f < m.xy.length; f += 2) {
      const [b, M] = p(m.xy[f], m.xy[f + 1]);
      f === 0 ? _.moveTo(b, M) : _.lineTo(b, M);
    }
    _.closePath(), _.fillStyle = "rgba(28, 66, 41, 0.96)", _.fill(), _.strokeStyle = "rgba(126, 240, 168, 0.16)", _.lineWidth = 1, _.stroke();
  }
  return { canvas: g, toCanvas: p, bounds: { minX: n, maxX: i, minY: r, maxY: a } };
}
const Hm = 1500, Wm = 1500;
class Xm {
  scene = new po();
  rig;
  /** FOV of the recorded POV (SetFOV); 90 when it is not zoomed. */
  povFov = 90;
  /** True while the recorded POV is scoped into a sniper scope (eye mode only). */
  scoped = !1;
  renderer;
  library;
  actors = /* @__PURE__ */ new Map();
  pose = Zn();
  map = null;
  sky = null;
  hull = null;
  radarFloor = null;
  replay = null;
  effects = null;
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
    return n && Date.now() - n.at <= Wm ? n.slot : null;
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
  /** Called when the viewer picks a different player on its own. */
  onFollowChange = null;
  /** Called once per rendered frame, after the 3D pass. The ESP overlay uses it. */
  onFrame = null;
  /**
   * How strongly the followed player is blinded by nearby flashbangs, 0..1.
   * Sampled at the end of every render; the whiteout overlay reads this.
   */
  flashIntensity = 0;
  /** Replay time at which the followed player went missing, if they have. */
  followAbsentSince = null;
  /** Round-robin position for per-player relighting. */
  relightCursor = 0;
  lightScratch = new Vt();
  shooterScratch = Zn();
  lastFrameAt = performance.now();
  running = !1;
  options;
  constructor(t) {
    this.options = t, this.renderer = new qf({
      canvas: t.canvas,
      antialias: !0,
      powerPreference: "high-performance"
    }), this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)), this.renderer.outputColorSpace = oe, this.scene.background = new Vt(724499), this.scene.fog = new dr(724499, 3e3, 9e3), this.scene.add(new wo(16777215, 0.95));
    const e = new To(16777215, 0.75);
    e.position.set(0.4, 1, 0.25), this.scene.add(e), this.library = new zo(t.assetBaseUrl), this.audio = new gm({ baseUrl: t.assetBaseUrl, volume: t.volume }), this.viewmodel = new bm(t.assetBaseUrl), this.rig = new Yp(this.aspect), this.resize();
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
    const n = new Uint8Array(await e.arrayBuffer()), i = Cp(n);
    this.map?.dispose(), this.map = gp(i), this.scene.add(this.map.root), this.radarFloor = Vm(i, 512), this.sky?.dispose(), this.sky = null;
    const r = i.entities.find((o) => o.skyname)?.skyname;
    if (r) {
      const o = await Gp(this.options.assetBaseUrl, r);
      o ? (this.sky = Vp(o), this.sky ? this.scene.add(this.sky.mesh) : console.warn(`Skybox "${r}" could not be decoded`)) : console.warn(`Skybox "${r}" is not in the extracted assets; run npm run assets`);
    }
    this.hull = Up(n), this.rig.lineOfSight = this.hull ? (o, l) => {
      const c = ns(o.x, o.y, o.z), h = ns(l.x, l.y, l.z), u = Np(this.hull, c, h);
      return u.startSolid ? 1 : u.fraction;
    } : null;
    const a = this.map.bounds.getCenter(new C());
    this.rig.freePosition.copy(a).add(new C(0, 400, 0));
  }
  setReplay(t) {
    for (const e of this.actors.values())
      this.scene.remove(e.root), e.dispose();
    this.actors.clear(), this.effects?.dispose(), this.effects = null, this.replay = t;
    for (const e of t.players) {
      const n = new hm(e, this.library, t);
      this.actors.set(e.slot, n), this.scene.add(n.root);
    }
    for (const e of this.actors.values()) e.updateLabel(this.rig.camera, this.showNameTags);
    this.followSlot ??= t.players[0]?.slot ?? null, this.audio.setReplay(t.sounds, 0), this.effects = new Om(
      this.scene,
      this.library,
      this.options.assetBaseUrl,
      t,
      (e, n) => {
        const i = this.actors.get(e);
        if (!i) return null;
        const r = bn(i.player, n, this.shooterScratch);
        return r.present ? { position: i.root.position, yaw: r.yaw } : null;
      }
    );
  }
  /** Points the camera at a player, cutting rather than sweeping to them. */
  setFollow(t) {
    t !== this.followSlot && (this.followSlot = t, this.followAbsentSince = null, this.rig.reframe());
  }
  setMode(t) {
    t === "free" && this.rig.mode !== "free" && this.rig.detach(), this.rig.mode = t;
  }
  setBrightness(t) {
    this.map?.setBrightness(t);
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
  pickSubstitute(t, e) {
    if (t.length === 0) return null;
    const n = this.followSlot !== null ? this.actors.get(this.followSlot) : void 0, i = n ? n.teamAtTime(e, -1) : 0;
    let r = null;
    const a = Zn();
    for (const o of t) {
      const l = this.actors.get(o);
      if (!l) continue;
      r ??= o;
      const c = bn(l.player, e, a);
      if (l.teamAtTime(e, c.modelIndex) === i) return o;
    }
    return r;
  }
  /** Players present in the world at `time`, for the scoreboard. */
  presentPlayers(t) {
    if (!this.replay) return [];
    const e = [];
    for (const n of this.actors.values()) {
      const i = bn(n.player, t, Zn());
      i.present && e.push({ player: n.player, team: n.teamAtTime(t, i.modelIndex) });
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
    const e = [], n = Zn(), i = this.spectatorResolved(t) ?? this.followSlot;
    for (const r of this.actors.values()) {
      const a = bn(r.player, t, n);
      if (!a.present) continue;
      const o = ns(r.root.position.x, r.root.position.y, r.root.position.z);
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
    for (const e of this.replay.entities) {
      if (!e.modelPath.includes("w_c4")) continue;
      const n = e.track.data, i = e.track.times;
      let r = 0, a = i.length - 1, o = -1;
      for (; r <= a; ) {
        const c = r + a >>> 1;
        i[c] <= t ? (o = c, r = c + 1) : a = c - 1;
      }
      if (o < 0) continue;
      const l = o * Do;
      return [n[l + Uo], n[l + No]];
    }
    return null;
  }
  /** Draws one frame at replay time `time`. */
  render(t) {
    const e = performance.now(), n = Math.min((e - this.lastFrameAt) / 1e3, 0.1);
    this.lastFrameAt = e;
    const i = this.spectatorResolved(t), r = i ?? this.followSlot, a = this.replay?.hud?.fov?.length ? we(this.replay.hud.fov, t) : null, o = a && a.fov >= 5 && a.fov < 85 ? a.fov : 90;
    this.povFov = o, this.scoped = o < 85 && this.rig.mode === "eye";
    const l = this.scoped ? 75 * (o / 90) : 75;
    this.rig.camera.fov !== l && (this.rig.camera.fov = l, this.rig.camera.updateProjectionMatrix());
    let c = null, h = null, u = 0;
    const d = [];
    for (const [g, _] of this.actors) {
      const m = bn(_.player, t, this.pose, !0);
      _.update(m, n, t), _.updateLabel(this.rig.camera, this.showNameTags && g !== r && !m.stale), m.present && !m.stale && d.push(g), g === r && m.present && !m.stale && (c = {
        position: m.position.clone(),
        pitch: m.pitch,
        yaw: m.yaw
      }, h = this.replay?.models.get(m.weaponModelIndex) ?? null, u = m.speed);
    }
    if (i === null && c)
      this.followAbsentSince = null;
    else if (i === null && this.followSlot !== null && d.length > 0 && (this.followAbsentSince ??= Date.now(), Date.now() - this.followAbsentSince > Hm || !this.rig.framed)) {
      const _ = this.pickSubstitute(d, t), m = _ === null ? void 0 : this.actors.get(_);
      if (m && _ !== null && _ !== this.followSlot) {
        this.followSlot = _, this.followAbsentSince = null;
        const f = bn(m.player, t, this.pose);
        c = { position: f.position.clone(), pitch: f.pitch, yaw: f.yaw }, this.rig.reframe(), this.onFollowChange?.(_);
      }
    }
    this.relightOnePlayer(d), this.effects?.update(t, n), this.flashIntensity = this.effects ? this.effects.blindAt(c ? c.position : null, c ? c.yaw : null, t) : 0;
    const p = r !== null ? this.actors.get(r) : void 0;
    p && (p.root.visible = this.rig.mode !== "eye"), this.rig.update(c), this.sky && this.sky.mesh.position.copy(this.rig.camera.position), this.renderer.render(this.scene, this.rig.camera), this.rig.mode === "eye" && !this.scoped && (this.viewmodel.setWeapon(c ? h : null), this.viewmodel.update(n, u), this.viewmodel.renderAfter(this.renderer, this.aspect)), this.audio.update(t, this.rig.camera, (g) => {
      const _ = this.actors.get(g);
      return _ && _.root.visible ? _.root.position : null;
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
      if (r === i) continue;
      const o = bn(a.player, t, Zn());
      if (!o.present) continue;
      const l = (a.sequenceLabel(o) ?? "").toLowerCase();
      if (ko.has(l)) continue;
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
      this.running && (this.render(t()), requestAnimationFrame(e));
    };
    requestAnimationFrame(e);
  }
  stop() {
    this.running = !1;
  }
  dispose() {
    this.stop(), this.map?.dispose(), this.sky?.dispose(), this.effects?.dispose(), this.effects = null;
    for (const t of this.actors.values()) t.dispose();
    this.audio.dispose(), this.viewmodel.dispose(), this.renderer.dispose();
  }
}
const qm = (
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
.specbar-bottom { bottom: 0; justify-content: center; }
.spec-scores { display: flex; flex-direction: column; justify-content: center; gap: 1px; }
.spec-line { font-size: 12px; font-weight: 700; letter-spacing: 0.03em; color: #ffb000; text-shadow: 0 1px 2px rgba(0,0,0,0.9); font-variant-numeric: tabular-nums; }
.spec-divider { width: 1px; height: 62%; background: rgba(255, 176, 0, 0.25); }
.spec-right { display: flex; flex-direction: column; justify-content: center; gap: 1px; min-width: 84px; align-items: flex-end; }
.spec-side { color: #ffb000; font-weight: 700; text-shadow: 0 1px 2px rgba(0,0,0,0.9); font-variant-numeric: tabular-nums; }
.spec-side.money { font-size: 12px; letter-spacing: 0.06em; }
.spec-side.timer { font-size: 16px; letter-spacing: 0.06em; }
.spec-side.timer.low { color: #ff5a4e; }
.spec-name { font-size: 16.5px; font-weight: 700; letter-spacing: 0.02em; text-shadow: 0 1px 3px rgba(0,0,0,0.95); }
.spec-name.t { color: #ff8b53; }
.spec-name.ct { color: #6fb7ff; }
.spec-name.u { color: #d9d9d9; }

.hud { top: 62px; }

/* While the spectator GUI is up, the chrome gets out of its way. */
:host(.spec-gui) .sidebar { top: 62px; }
:host(.spec-gui) .controls { bottom: 60px; }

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
.tab-row { font-size: 11.5px; border-radius: 4px; }
.tab-row:nth-child(odd) { background: rgba(255, 255, 255, 0.03); }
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
:host(.spec-gui) .radar { top: 64px; }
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
), Ym = {
  assets: "/assets",
  autoplay: !0,
  mode: "third-person",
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
class Go {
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
  /** Volume to come back to when unmuting. */
  mutedFrom = 0.7;
  resizeObserver = null;
  constructor(t, e = {}) {
    this.element = t, this.options = { ...Ym, ...e }, this.rate = this.options.speed, this.shadow = t.shadowRoot ?? t.attachShadow({ mode: "open" }), this.shadow.replaceChildren();
    const n = document.createElement("style");
    n.textContent = qm, this.shadow.append(n), this.ui = this.buildDom(), this.viewer = new Xm({
      canvas: this.ui.canvas,
      assetBaseUrl: this.options.assets,
      volume: this.options.volume
    }), this.viewer.showNameTags = this.options.nameTags, this.viewer.setMode(this.options.mode), this.viewer.onFollowChange = (i) => {
      this.ui.follow.value = String(i), this.renderRoster(), this.emit("followchange", i);
    }, this.viewer.onFrame = () => this.renderEspFrame(), this.bindInput(), this.observeSize(), e.demo !== void 0 && this.load(e.demo).catch(() => {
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
      players: n.players.map((a) => ({
        ...a,
        isHltvProxy: !1,
        track: Fa(a.track)
      })),
      entities: (n.entities ?? []).map((a) => ({
        ...a,
        track: Fa(a.track)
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
          weapons: [],
          spectating: [],
          specHealth: []
        },
        weapons: new Map(n.hud?.weapons ?? [])
      }
    }, this.setProgress(0.75, `Loading ${this.replay.mapName}`), await this.viewer.loadMap(this.replay.mapName), this.setProgress(0.95, "Preparing players");
    const i = this.options.follow ?? this.replay.hud.localSlot ?? void 0;
    i !== void 0 && (this.viewer.followSlot = i), this.viewer.setReplay(this.replay), this.applySpectatorCam(), this.viewer.setBrightness(this.options.brightness), this.hudSeries = {
      teamT: this.replay.hud.teamScore.filter((a) => a.team === rn),
      teamCT: this.replay.hud.teamScore.filter((a) => a.team === mn)
    }, this.ui.matchMap.textContent = `${this.replay.mapName} · ${this.replay.players.length} players`, this.ui.matchServer.textContent = this.replay.hostName, this.ui.duration.textContent = so(this.replay.duration), this.fillFollowSelect(), this.ui.loading.hidden = !0, this.ui.sidebar.hidden = !this.options.roster, this.ui.controls.hidden = !this.options.controls, this.ui.esp.classList.toggle("active", this.options.esp), this.ui.esp.setAttribute("aria-pressed", String(this.options.esp)), this.time = Math.min(Math.max(this.options.startTime, 0), this.replay.duration), this.lastTick = performance.now(), this.syncTransport(!0), this.viewer.start(() => this.tick()), this.options.autoplay ? this.play() : this.pause();
    const r = this.summary();
    return this.emit("ready", r), r;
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
    this.viewer.setMode(t), this.ui.mode.value = t;
  }
  setBrightness(t) {
    this.viewer.setBrightness(t), this.ui.brightness.value = String(t);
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
    const e = new Set((this.replay?.players ?? []).map((n) => n.slot));
    this.viewer.spectatorTarget = (n) => {
      const i = we(t.spectating, n);
      return i && e.has(i.slot) ? i.slot : null;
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
  async fetchDemo(t) {
    if (typeof t == "string") {
      this.setProgress(0, "Downloading demo");
      const e = await fetch(t);
      if (!e.ok) {
        const n = new Error(`Could not download ${t} (HTTP ${e.status})`);
        throw this.showError(n.message), this.emit("error", n), n;
      }
      return e.arrayBuffer();
    }
    return t instanceof Blob ? t.arrayBuffer() : t instanceof Uint8Array ? t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength) : t;
  }
  decode(t) {
    const e = new Yf();
    return new Promise((n, i) => {
      e.onmessage = (r) => {
        const a = r.data;
        a.type === "progress" ? (this.setProgress(a.fraction * 0.7, a.stage), this.emit("progress", { fraction: a.fraction * 0.7, stage: a.stage })) : a.type === "done" ? n(a) : i(new Error(a.message));
      }, e.onerror = (r) => i(new Error(r.message || "Demo worker failed")), e.postMessage({ bytes: t }, [t]);
    }).catch((n) => {
      throw this.showError(n.message), this.emit("error", n), n;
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
    for (const p of c) {
      l.copy(p.head).project(o);
      const g = l.z > 1, _ = (l.x + 1) / 2 * r, m = (l.y + 1) / 2 * a;
      l.copy(p.position).project(o);
      const f = l.z > 1, b = (l.x + 1) / 2 * r, M = (l.y + 1) / 2 * a;
      if (f && g) continue;
      let y = _, A = m, w = M;
      f ? (y = _, w = a + 40) : g && (y = b, A = -40, w = M);
      const R = Math.max(18, w - A), P = pe.clamp(R * 0.46, 12, 120), v = y - P / 2, S = `#${(Ke[p.team] ?? Ke[0]).toString(16).padStart(6, "0")}`;
      e.strokeStyle = S, e.lineWidth = 1.6, e.globalAlpha = 0.95, e.strokeRect(v, A, P, R);
      const L = Math.min(7, P * 0.3);
      e.lineWidth = 2.4, e.beginPath();
      for (const [F, H, q, k] of [
        [v, A, 1, 1],
        [v + P, A, -1, 1],
        [v, A + R, 1, -1],
        [v + P, A + R, -1, -1]
      ])
        e.moveTo(F, H + k * L), e.lineTo(F, H), e.lineTo(F + q * L, H);
      e.stroke();
      const B = Math.round(p.distance * 0.0254);
      h.push({ cx: y, y: Math.max(12, A) - 2, label: `${p.name} · ${B}m`, color: S });
    }
    h.sort((p, g) => p.y - g.y);
    const u = [], d = 3;
    for (const p of h) {
      const _ = e.measureText(p.label).width / 2 + d;
      let m = p.y;
      for (let f = 0; f < 6; f++) {
        const b = { x0: p.cx - _, y0: m - 13, x1: p.cx + _, y1: m + 1 };
        if (!u.some((y) => y.x0 < b.x1 && y.x1 > b.x0 && y.y0 < b.y1 && y.y1 > b.y0)) {
          u.push(b);
          break;
        }
        m -= 15;
      }
      e.globalAlpha = 1, e.fillStyle = "rgba(8, 10, 14, 0.72)", e.fillRect(p.cx - _, m - 12, _ * 2, 14), e.fillStyle = p.color, e.fillText(p.label, p.cx, m - 1);
    }
    e.font = '10px system-ui, -apple-system, "Segoe UI", sans-serif', e.textAlign = "center";
    for (const p of this.viewer.corpseTargets(this.time)) {
      if (l.copy(p.position), l.y += 14, l.project(o), l.z > 1) continue;
      const g = (l.x + 1) / 2 * r, _ = (l.y + 1) / 2 * a, m = Math.round(p.distance * 0.0254), f = `☠ ${p.name} · ${m}m`, b = e.measureText(f).width + 8;
      e.globalAlpha = 0.85, e.fillStyle = "rgba(8, 10, 14, 0.72)", e.fillRect(g - b / 2, _ - 11, b, 13), e.fillStyle = "#a8b0bd", e.fillText(f, g, _ - 1);
    }
    e.globalAlpha = 1;
  }
  clearEsp() {
    const t = this.ui.espCanvas.getContext("2d");
    t && t.clearRect(0, 0, this.ui.espCanvas.width, this.ui.espCanvas.height);
  }
  syncTransport(t) {
    this.replay && (this.ui.time.textContent = so(this.time), this.ui.scrubber.value = String(Math.round(this.time / this.replay.duration * 1e3)), this.emit("timeupdate", this.time), (t || Math.abs(this.time - this.lastHudSync) > 0.1) && (this.lastHudSync = this.time, this.renderHud(), this.renderRadar()), (t || Math.abs(this.time - this.lastSidebarSync) > 0.4) && (this.lastSidebarSync = this.time, this.renderRoster(), this.renderFeed(), this.renderBanner(), this.renderTabBoard()));
  }
  renderRoster() {
    if (!this.replay || !this.options.roster) return;
    const t = this.viewer.presentPlayers(this.time), e = /* @__PURE__ */ new Map([
      [rn, []],
      [mn, []],
      [0, []]
    ]);
    for (const n of t) (e.get(n.team) ?? e.get(0)).push(n);
    this.ui.roster.replaceChildren();
    for (const [n, i, r] of [
      [rn, "Terrorists", "t"],
      [mn, "Counter-Terrorists", "ct"],
      [0, "Unassigned", ""]
    ]) {
      const a = e.get(n);
      if (!a?.length) continue;
      const o = at("div", "team-group"), l = at("div", `team-label ${r}`);
      l.textContent = `${i} (${a.length})`, o.append(l);
      for (const { player: c } of a) {
        const h = at("button", "roster-row" + (c.slot === this.viewer.followedSlot(this.time) ? " active" : ""));
        h.type = "button";
        const u = at("span", "dot");
        u.style.background = `#${(Ke[n] ?? Ke[0]).toString(16).padStart(6, "0")}`;
        const d = at("span", "name");
        d.textContent = c.name, h.append(u, d), h.addEventListener("click", () => this.follow(c.slot)), o.append(h);
      }
      this.ui.roster.append(o);
    }
  }
  renderFeed() {
    if (!this.replay || !this.options.roster) return;
    const t = this.replay.kills.filter((e) => e.time <= this.time && e.time > this.time - 12).slice(-6);
    this.ui.feedTitle.hidden = t.length === 0, this.ui.feed.replaceChildren();
    for (const e of t) {
      const n = at("div", "kill-row"), i = at("span", "who");
      i.textContent = e.attacker;
      const r = at("span", "who");
      if (r.textContent = e.victim, n.append(i, ` ${e.weapon} → `, r), e.headshot) {
        const a = at("span", "hs");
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
  renderHud() {
    const t = this.replay;
    if (!t) return;
    const e = this.time, n = t.hud, i = this.viewer.followedSlot(e);
    i !== null && document.activeElement !== this.ui.follow && this.ui.follow.value !== String(i) && (this.ui.follow.value = String(i));
    const r = we(n.spectating, e), a = r !== null && e - r.t < 4, o = n.localSlot !== null && i === n.localSlot && !a && n.health.length > 0;
    if (this.ui.vitals.hidden = !o, o) {
      const h = ir(we(n.health, e)?.v ?? 100), u = ir(we(n.armor, e)?.v ?? 0);
      this.ui.hpNum.textContent = String(h), this.ui.hpFill.style.width = `${h}%`, this.ui.hpFill.classList.toggle("low", h <= 20), this.ui.armorNum.textContent = String(u), this.ui.armorFill.style.width = `${Math.min(u, 100)}%`, n.money.length > 0 ? (this.ui.money.textContent = eo(we(n.money, e)?.v ?? 0), this.ui.money.hidden = !1) : this.ui.money.hidden = !0;
    }
    if (o) {
      const h = we(n.weapon, e);
      if (h && h.id > 0) {
        const u = n.weapons.get(h.id);
        this.ui.weaponName.textContent = Jm(h.id, u?.name), this.ui.ammoClip.textContent = String(h.clip);
        const d = u?.primaryAmmo, p = d !== void 0 && d >= 0 ? tg(n.ammo, e, d) : null;
        p !== null ? (this.ui.ammoReserve.textContent = String(p), this.ui.ammoReserve.hidden = !1, this.ui.ammoSep.hidden = !1) : (this.ui.ammoReserve.hidden = !0, this.ui.ammoSep.hidden = !0), this.ui.weaponBox.hidden = !1;
      } else
        this.ui.weaponBox.hidden = !0;
    } else
      this.ui.weaponBox.hidden = !0;
    const l = !o && i !== null;
    if (this.element.classList.contains("spec-gui") !== l && this.element.classList.toggle("spec-gui", l), this.ui.specTop.hidden = !l, this.ui.specBottom.hidden = !l, l) {
      const h = this.hudSeries ? we(this.hudSeries.teamT, e)?.score ?? 0 : 0, u = this.hudSeries ? we(this.hudSeries.teamCT, e)?.score ?? 0 : 0;
      this.ui.specT.textContent = `Terrorists : ${h}`, this.ui.specCT.textContent = `Counter-Terrorists : ${u}`, n.money.length > 0 ? (this.ui.specMoney.textContent = eo(we(n.money, e)?.v ?? 0), this.ui.specMoney.hidden = !1) : this.ui.specMoney.hidden = !0;
      const d = we(n.roundTime, e);
      if (d) {
        const _ = Math.max(0, d.v - (e - d.t));
        this.ui.specTimer.textContent = Qm(_), this.ui.specTimer.classList.toggle("low", _ <= 10);
      } else
        this.ui.specTimer.textContent = "–:––", this.ui.specTimer.classList.remove("low");
      const p = r?.slot ?? i, g = t.players.find((_) => _.slot === p);
      if (g) {
        const _ = we(n.specHealth, e), f = _ !== null && e - _.t < 10 ? ` (${ir(_.v)})` : "";
        this.ui.specName.textContent = `${g.name}${f}`, this.ui.specName.className = `spec-name ${jm(Fo(g, e))}`;
      } else
        this.ui.specName.textContent = "", this.ui.specName.className = "spec-name";
    }
    const c = we(n.barTime, e);
    c && e - c.t <= Math.max(c.secs, 2) + 1 && c.secs > 0 ? (this.ui.bombBar.hidden = !1, this.ui.bombFill.style.width = `${c.pct}%`, this.ui.bombTime.textContent = Math.max(0, c.secs - (e - c.t)).toFixed(1)) : this.ui.bombBar.hidden = !0;
  }
  /**
   * Redraws the radar from the baked floor plan plus this frame's dots.
   * Cheap (one 512² blit + a dozen arcs), but still only on the HUD throttle.
   */
  renderRadar() {
    const t = this.viewer.radarImage, e = this.ui.radarCanvas;
    if (!this.replay || !this.options.radar || !t) {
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
    const n = this.replay, i = sp(n.hud, this.time), r = {
      [rn]: [],
      [mn]: [],
      [es]: []
    };
    for (const c of n.players) {
      const h = i.get(c.slot), u = h?.team ?? (h === void 0 ? es : h.team), d = {
        name: c.name,
        frags: h?.frags ?? 0,
        deaths: h?.deaths ?? 0,
        followed: c.slot === this.viewer.followedSlot(this.time)
      };
      (r[u] ?? r[es]).push(d);
    }
    for (const c of Object.keys(r)) r[Number(c)].sort((h, u) => u.frags - h.frags || h.deaths - u.deaths);
    const a = this.hudSeries ? we(this.hudSeries.teamT, this.time)?.score ?? 0 : 0, o = this.hudSeries ? we(this.hudSeries.teamCT, this.time)?.score ?? 0 : 0, l = (c, h, u) => {
      const p = r[c].map((g) => `<div class="${"tab-row" + (g.followed ? " followed" : "")}"><span class="tab-name">${sr(g.name)}</span><span class="tab-stat">${g.frags}</span><span class="tab-stat">${g.deaths}</span></div>`).join("");
      return `<div class="tab-team ${c === rn ? "t" : "ct"}"><div class="tab-team-head"><span>${h}</span><span class="tab-team-score">${u}</span></div><div class="tab-col-head"><span class="tab-name">PLAYER</span><span class="tab-stat">KILLS</span><span class="tab-stat">DEATHS</span></div>${p}</div>`;
    };
    t.innerHTML = `<div class="tab-inner"><div class="tab-title">${sr(n.mapName)} · ${sr(n.hostName)}</div><div class="tab-cols">${l(rn, "TERRORISTS", a)}${l(mn, "COUNTER-TERRORISTS", o)}</div></div>`, t.hidden = !1;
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
    this.ui.loading.hidden = !0, this.ui.errorText.textContent = t, this.ui.error.hidden = !1;
  }
  emit(t, e) {
    for (const n of this.listeners.get(t) ?? []) n(e);
  }
  observeSize() {
    this.resizeObserver = new ResizeObserver(() => this.viewer.resize()), this.resizeObserver.observe(this.element);
  }
  onKeyDown = (t) => {
    if (!(!this.options.keyboard || !this.replay) && this.element.matches(":hover"))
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
          this.cyclePlayer(-1);
          break;
        case "Period":
          this.cyclePlayer(1);
          break;
        case "Digit1":
          this.setMode("third-person");
          break;
        case "Digit2":
          this.setMode("eye");
          break;
        case "Digit3":
          this.setMode("free");
          break;
        case "KeyX":
          this.setEsp(!this.options.esp);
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
    if (!this.replay?.players.length) return;
    const e = this.replay.players.map((i) => i.slot), n = e.indexOf(this.viewer.followedSlot(this.time) ?? e[0]);
    this.follow(e[(n + t + e.length) % e.length]);
  }
  bindInput() {
    const t = this.ui.canvas;
    let e = !1;
    const n = () => this.viewer.audio.resume();
    this.shadow.addEventListener("pointerdown", n), this.shadow.addEventListener("keydown", n), t.addEventListener("pointerdown", (r) => {
      e = !0, t.setPointerCapture(r.pointerId);
    });
    const i = (r) => {
      e = !1, t.hasPointerCapture(r.pointerId) && t.releasePointerCapture(r.pointerId);
    };
    t.addEventListener("pointerup", i), t.addEventListener("pointercancel", i), t.addEventListener("pointermove", (r) => {
      if (!e) return;
      const a = r.movementX * 5e-3, o = r.movementY * 5e-3;
      this.viewer.rig.mode === "free" ? this.viewer.rig.lookFree(a, o) : this.viewer.rig.orbit(a, o);
    }), t.addEventListener(
      "wheel",
      (r) => {
        r.preventDefault(), this.viewer.rig.zoom(r.deltaY * 12e-4);
      },
      { passive: !1 }
    ), this.ui.play.addEventListener("click", () => this.toggle()), this.ui.esp.addEventListener("click", () => this.setEsp(!this.options.esp)), this.ui.radarBtn.addEventListener("click", () => {
      this.options.radar = !this.options.radar, this.ui.radarBtn.classList.toggle("active", this.options.radar), this.ui.radarBtn.setAttribute("aria-pressed", String(this.options.radar)), this.renderRadar();
    }), this.ui.tabBtn.addEventListener("click", () => {
      this.tabLatched = !this.tabLatched, this.ui.tabBtn.classList.toggle("active", this.tabLatched), this.ui.tabBtn.setAttribute("aria-pressed", String(this.tabLatched)), this.renderTabBoard();
    }), this.ui.scrubber.addEventListener("input", () => {
      this.replay && this.seek(Number(this.ui.scrubber.value) / 1e3 * this.replay.duration);
    }), this.ui.speed.addEventListener("change", () => this.setSpeed(Number(this.ui.speed.value))), this.ui.brightness.addEventListener(
      "input",
      () => this.viewer.setBrightness(Number(this.ui.brightness.value))
    ), this.ui.volume.addEventListener("input", () => this.setVolume(Number(this.ui.volume.value))), this.ui.mute.addEventListener("click", () => {
      this.viewer.audio.volume > 0 ? (this.mutedFrom = this.viewer.audio.volume, this.setVolume(0)) : this.setVolume(this.mutedFrom);
    }), this.ui.mode.addEventListener("change", () => this.setMode(this.ui.mode.value)), this.ui.follow.addEventListener("change", () => this.follow(Number(this.ui.follow.value))), window.addEventListener("keydown", this.onKeyDown), window.addEventListener("keyup", this.onKeyUp);
  }
  buildDom() {
    const t = document.createElement("canvas"), e = at("canvas", "esp"), n = at("div", "whiteout");
    n.hidden = !1;
    const i = at("div"), r = at("div", "progress");
    r.append(i);
    const a = at("h2");
    a.textContent = "Loading";
    const o = at("div", "panel");
    o.append(a, r);
    const l = at("div", "overlay");
    l.hidden = !0, l.append(o);
    const c = at("p", "error-text"), h = at("h2");
    h.textContent = "Could not play this demo";
    const u = at("div", "panel");
    u.append(h, c);
    const d = at("div", "overlay");
    d.hidden = !0, d.append(u);
    const p = at("div", "match-map");
    p.textContent = "—";
    const g = at("div", "match-server"), _ = at("div"), m = at("div", "section-title");
    m.textContent = "Recent kills", m.hidden = !0;
    const f = at("div"), b = at("aside", "sidebar");
    b.hidden = !0, b.append(p, g, _, m, f);
    const M = at("div", "banner"), y = at("div", "hud");
    y.append(M);
    const A = at("button", "icon-button");
    A.type = "button", A.textContent = "▶", A.title = "Play / pause";
    const w = at("button", "icon-button esp-toggle");
    w.type = "button", w.textContent = "ESP", w.title = "Toggle ESP overlay (X)", w.setAttribute("aria-pressed", "true");
    const R = at("button", "icon-button tab-toggle");
    R.type = "button", R.textContent = "TAB", R.title = "Scoreboard (hold Tab)", R.setAttribute("aria-pressed", "false");
    const P = at("button", "icon-button radar-toggle active");
    P.type = "button", P.textContent = "RADAR", P.title = "Toggle the radar", P.setAttribute("aria-pressed", "true");
    const v = at("span", "time");
    v.textContent = "0:00";
    const S = at("span", "time");
    S.textContent = "0:00";
    const L = at("input", "scrubber");
    L.type = "range", L.min = "0", L.max = "1000", L.value = "0";
    const B = no(["0.25", "0.5", "1", "2", "4", "8"], String(this.options.speed), (Q) => `${Q}×`), F = no(
      ["third-person", "eye", "free"],
      this.options.mode,
      (Q) => Q === "third-person" ? "Third person" : Q === "eye" ? "Player eyes" : "Free camera"
    ), H = document.createElement("select"), q = at("input", "brightness");
    q.type = "range", q.min = "0.5", q.max = "3", q.step = "0.1", q.value = String(this.options.brightness), q.title = "Brightness";
    const k = at("button", "icon-button");
    k.type = "button", k.textContent = this.options.volume > 0 ? "🔊" : "🔇", k.title = "Mute / unmute";
    const $ = at("input", "brightness");
    $.type = "range", $.min = "0", $.max = "1", $.step = "0.05", $.value = String(this.options.volume), $.title = "Volume";
    const z = at("footer", "controls");
    z.hidden = !0, z.append(
      A,
      v,
      L,
      S,
      k,
      io("Speed", B),
      io("Follow", H)
    );
    const nt = at("div", "spec-line ct");
    nt.textContent = "Counter-Terrorists : 0";
    const j = at("div", "spec-line t");
    j.textContent = "Terrorists : 0";
    const mt = at("div", "spec-side money");
    mt.textContent = "";
    const At = at("div", "spec-side timer");
    At.textContent = "–:––";
    const Ht = at("div", "spec-divider"), X = at("div", "spec-scores");
    X.append(nt, j);
    const et = at("div", "spec-right");
    et.append(mt, At);
    const dt = at("div", "specbar specbar-top");
    dt.append(X, Ht, et);
    const it = at("div", "spec-name");
    it.textContent = "";
    const Mt = at("div", "specbar specbar-bottom");
    Mt.append(it);
    const Tt = at("div", "vital-fill hp"), Lt = at("span", "vital-num hp");
    Lt.textContent = "100";
    const ee = at("div", "vital-fill armor"), zt = at("span", "vital-num armor");
    zt.textContent = "100";
    const ie = at("div", "vital-bar");
    ie.append(Tt);
    const I = at("div", "vital-bar");
    I.append(ee);
    const ve = at("div", "money");
    ve.textContent = "$ 800";
    const Ot = at("div", "vitals");
    Ot.append(
      to($m, ie, Lt),
      to(Km, I, zt),
      ve
    );
    const Bt = at("div", "weapon-name");
    Bt.textContent = "";
    const yt = at("span", "ammo-clip");
    yt.textContent = "0";
    const Jt = at("span", "ammo-sep");
    Jt.textContent = "/";
    const St = at("span", "ammo-reserve");
    St.textContent = "0";
    const T = at("div", "ammo-line");
    T.append(yt, Jt, St);
    const x = at("div", "weapon-box");
    x.append(Bt, T);
    const O = at("div", "bomb-fill"), K = at("div", "bomb-time"), J = at("div", "bomb-track");
    J.append(O);
    const Y = at("div", "bomb-bar");
    Y.append(J, K), Y.hidden = !0;
    const xt = at("div", "tab-board");
    xt.hidden = !0;
    const st = at("canvas", "radar-canvas");
    st.width = 512, st.height = 512;
    const ut = at("div", "radar-map");
    ut.textContent = "";
    const kt = at("div", "radar");
    return kt.append(st, ut), kt.hidden = !0, this.shadow.append(
      t,
      e,
      n,
      b,
      y,
      dt,
      Mt,
      Ot,
      x,
      Y,
      xt,
      kt,
      z,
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
      sidebar: b,
      matchMap: p,
      matchServer: g,
      roster: _,
      feedTitle: m,
      feed: f,
      banner: M,
      specTop: dt,
      specCT: nt,
      specT: j,
      specMoney: mt,
      specTimer: At,
      specBottom: Mt,
      specName: it,
      vitals: Ot,
      hpFill: Tt,
      hpNum: Lt,
      armorFill: ee,
      armorNum: zt,
      money: ve,
      weaponBox: x,
      weaponName: Bt,
      ammoClip: yt,
      ammoSep: Jt,
      ammoReserve: St,
      bombBar: Y,
      bombFill: O,
      bombTime: K,
      tabBoard: xt,
      controls: z,
      play: A,
      esp: w,
      tabBtn: R,
      radarBtn: P,
      radar: kt,
      radarCanvas: st,
      radarMap: ut,
      time: v,
      duration: S,
      scrubber: L,
      speed: B,
      brightness: q,
      mute: k,
      volume: $,
      mode: F,
      follow: H
    };
  }
}
const $m = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#e23b3b" d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" stroke="#ffb3ab" stroke-width="1" stroke-linejoin="round"/></svg>', Km = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#3f7fd4" d="M12 2l8 3.4v6.2c0 5-3.4 9.4-8 10.4-4.6-1-8-5.4-8-10.4V5.4z" stroke="#a8ccff" stroke-width="1" stroke-linejoin="round"/></svg>', Zm = {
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
function Jm(s, t) {
  if (t) {
    const e = t.replace(/^weapon_/, "").replace(/_/g, " ").trim();
    if (e) return e.toUpperCase();
  }
  return Zm[s] ?? `Weapon ${s}`;
}
function to(s, t, e) {
  const n = at("div", "vital-row"), i = at("span", "vital-icon");
  return i.innerHTML = s, n.append(i, t, e), n;
}
function eo(s) {
  return `$ ${s.toLocaleString("en-US")}`;
}
function at(s, t = "") {
  const e = document.createElement(s);
  return t && (e.className = t), e;
}
function no(s, t, e) {
  const n = document.createElement("select");
  for (const i of s) {
    const r = document.createElement("option");
    r.value = i, r.textContent = e(i), i === t && (r.selected = !0), n.append(r);
  }
  return n;
}
function io(s, t, e) {
  const n = at("label", "control optional");
  return n.append(s, t), n;
}
function jm(s) {
  return s === rn ? "t" : s === mn ? "ct" : "u";
}
function ir(s) {
  return Math.max(0, Math.min(255, Math.round(s)));
}
function Qm(s) {
  const t = Math.max(0, Math.floor(s));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
function tg(s, t, e) {
  for (let n = s.length - 1; n >= 0; n--) {
    const i = s[n];
    if (!(i.t > t) && i.type === e)
      return i.amount;
  }
  return null;
}
function sr(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function so(s) {
  const t = Math.max(0, Math.floor(s));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
function eg(s, t = {}) {
  const e = typeof s == "string" ? document.querySelector(s) : s;
  if (!e)
    throw new Error(`createCsViewer: no element matches ${JSON.stringify(s)}`);
  return new Go(e, t);
}
function ng(s = document) {
  const t = [];
  for (const e of s.querySelectorAll("[data-cs-viewer]")) {
    if (e.shadowRoot) continue;
    const n = e.dataset;
    t.push(
      new Go(e, {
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
  Go as CsViewer,
  ng as autoMount,
  eg as createCsViewer
};
