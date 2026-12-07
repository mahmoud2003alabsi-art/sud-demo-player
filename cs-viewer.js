/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Tr = "attached", No = "detached";
const ce = "srgb", Kn = "srgb-linear", ji = "linear", Qt = "srgb";
const br = "300 es";
class Jn {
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
    const s = this._listeners[t];
    if (s !== void 0) {
      const r = s.indexOf(e);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(t) {
    if (this._listeners === void 0) return;
    const n = this._listeners[t.type];
    if (n !== void 0) {
      t.target = this;
      const s = n.slice(0);
      for (let r = 0, a = s.length; r < a; r++)
        s[r].call(this, t);
      t.target = null;
    }
  }
}
const ve = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
let wr = 1234567;
const di = Math.PI / 180, gi = 180 / Math.PI;
function $e() {
  const i = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (ve[i & 255] + ve[i >> 8 & 255] + ve[i >> 16 & 255] + ve[i >> 24 & 255] + "-" + ve[t & 255] + ve[t >> 8 & 255] + "-" + ve[t >> 16 & 15 | 64] + ve[t >> 24 & 255] + "-" + ve[e & 63 | 128] + ve[e >> 8 & 255] + "-" + ve[e >> 16 & 255] + ve[e >> 24 & 255] + ve[n & 255] + ve[n >> 8 & 255] + ve[n >> 16 & 255] + ve[n >> 24 & 255]).toLowerCase();
}
function Nt(i, t, e) {
  return Math.max(t, Math.min(e, i));
}
function nr(i, t) {
  return (i % t + t) % t;
}
function Fo(i, t, e, n, s) {
  return n + (i - t) * (s - n) / (e - t);
}
function Oo(i, t, e) {
  return i !== t ? (e - i) / (t - i) : 0;
}
function fi(i, t, e) {
  return (1 - e) * i + e * t;
}
function Bo(i, t, e, n) {
  return fi(i, t, 1 - Math.exp(-e * n));
}
function ko(i, t = 1) {
  return t - Math.abs(nr(i, t * 2) - t);
}
function zo(i, t, e) {
  return i <= t ? 0 : i >= e ? 1 : (i = (i - t) / (e - t), i * i * (3 - 2 * i));
}
function Go(i, t, e) {
  return i <= t ? 0 : i >= e ? 1 : (i = (i - t) / (e - t), i * i * i * (i * (i * 6 - 15) + 10));
}
function Vo(i, t) {
  return i + Math.floor(Math.random() * (t - i + 1));
}
function Ho(i, t) {
  return i + Math.random() * (t - i);
}
function Wo(i) {
  return i * (0.5 - Math.random());
}
function Xo(i) {
  i !== void 0 && (wr = i);
  let t = wr += 1831565813;
  return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function qo(i) {
  return i * di;
}
function Yo(i) {
  return i * gi;
}
function $o(i) {
  return (i & i - 1) === 0 && i !== 0;
}
function Ko(i) {
  return Math.pow(2, Math.ceil(Math.log(i) / Math.LN2));
}
function Zo(i) {
  return Math.pow(2, Math.floor(Math.log(i) / Math.LN2));
}
function Jo(i, t, e, n, s) {
  const r = Math.cos, a = Math.sin, o = r(e / 2), l = a(e / 2), c = r((t + n) / 2), h = a((t + n) / 2), u = r((t - n) / 2), f = a((t - n) / 2), p = r((n - t) / 2), g = a((n - t) / 2);
  switch (s) {
    case "XYX":
      i.set(o * h, l * u, l * f, o * c);
      break;
    case "YZY":
      i.set(l * f, o * h, l * u, o * c);
      break;
    case "ZXZ":
      i.set(l * u, l * f, o * h, o * c);
      break;
    case "XZX":
      i.set(o * h, l * g, l * p, o * c);
      break;
    case "YXY":
      i.set(l * p, o * h, l * g, o * c);
      break;
    case "ZYZ":
      i.set(l * g, l * p, o * h, o * c);
      break;
    default:
      console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + s);
  }
}
function Ve(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function jt(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
const Se = {
  DEG2RAD: di,
  RAD2DEG: gi,
  generateUUID: $e,
  clamp: Nt,
  euclideanModulo: nr,
  mapLinear: Fo,
  inverseLerp: Oo,
  lerp: fi,
  damp: Bo,
  pingpong: ko,
  smoothstep: zo,
  smootherstep: Go,
  randInt: Vo,
  randFloat: Ho,
  randFloatSpread: Wo,
  seededRandom: Xo,
  degToRad: qo,
  radToDeg: Yo,
  isPowerOfTwo: $o,
  ceilPowerOfTwo: Ko,
  floorPowerOfTwo: Zo,
  setQuaternionFromProperEuler: Jo,
  normalize: jt,
  denormalize: Ve
};
class ht {
  constructor(t = 0, e = 0) {
    ht.prototype.isVector2 = !0, this.x = t, this.y = e;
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
    const e = this.x, n = this.y, s = t.elements;
    return this.x = s[0] * e + s[3] * n + s[6], this.y = s[1] * e + s[4] * n + s[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, e) {
    return this.x = Nt(this.x, t.x, e.x), this.y = Nt(this.y, t.y, e.y), this;
  }
  clampScalar(t, e) {
    return this.x = Nt(this.x, t, e), this.y = Nt(this.y, t, e), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Nt(n, t, e));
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
    return Math.acos(Nt(n, -1, 1));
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
    const n = Math.cos(e), s = Math.sin(e), r = this.x - t.x, a = this.y - t.y;
    return this.x = r * n - a * s + t.x, this.y = r * s + a * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class Lt {
  constructor(t, e, n, s, r, a, o, l, c) {
    Lt.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, s, r, a, o, l, c);
  }
  set(t, e, n, s, r, a, o, l, c) {
    const h = this.elements;
    return h[0] = t, h[1] = s, h[2] = o, h[3] = e, h[4] = r, h[5] = l, h[6] = n, h[7] = a, h[8] = c, this;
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
    const n = t.elements, s = e.elements, r = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], h = n[4], u = n[7], f = n[2], p = n[5], g = n[8], v = s[0], m = s[3], d = s[6], T = s[1], E = s[4], y = s[7], A = s[2], b = s[5], R = s[8];
    return r[0] = a * v + o * T + l * A, r[3] = a * m + o * E + l * b, r[6] = a * d + o * y + l * R, r[1] = c * v + h * T + u * A, r[4] = c * m + h * E + u * b, r[7] = c * d + h * y + u * R, r[2] = f * v + p * T + g * A, r[5] = f * m + p * E + g * b, r[8] = f * d + p * y + g * R, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8];
    return e * a * h - e * o * c - n * r * h + n * o * l + s * r * c - s * a * l;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = h * a - o * c, f = o * l - h * r, p = c * r - a * l, g = e * u + n * f + s * p;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const v = 1 / g;
    return t[0] = u * v, t[1] = (s * c - h * n) * v, t[2] = (o * n - s * a) * v, t[3] = f * v, t[4] = (h * e - s * l) * v, t[5] = (s * r - o * e) * v, t[6] = p * v, t[7] = (n * l - c * e) * v, t[8] = (a * e - n * r) * v, this;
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
  setUvTransform(t, e, n, s, r, a, o) {
    const l = Math.cos(r), c = Math.sin(r);
    return this.set(
      n * l,
      n * c,
      -n * (l * a + c * o) + a + t,
      -s * c,
      s * l,
      -s * (-c * a + l * o) + o + e,
      0,
      0,
      1
    ), this;
  }
  //
  scale(t, e) {
    return this.premultiply(ls.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(ls.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(ls.makeTranslation(t, e)), this;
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
    for (let s = 0; s < 9; s++)
      if (e[s] !== n[s]) return !1;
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
const ls = /* @__PURE__ */ new Lt();
function Za(i) {
  for (let t = i.length - 1; t >= 0; --t)
    if (i[t] >= 65535) return !0;
  return !1;
}
function Qi(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function jo() {
  const i = Qi("canvas");
  return i.style.display = "block", i;
}
const Ar = {};
function qn(i) {
  i in Ar || (Ar[i] = !0, console.warn(i));
}
function Qo(i, t, e) {
  return new Promise(function(n, s) {
    function r() {
      switch (i.clientWaitSync(t, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          s();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
function tl(i) {
  const t = i.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function el(i) {
  const t = i.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const Rr = /* @__PURE__ */ new Lt().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), Cr = /* @__PURE__ */ new Lt().set(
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
function nl() {
  const i = {
    enabled: !0,
    workingColorSpace: Kn,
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
    convert: function(s, r, a) {
      return this.enabled === !1 || r === a || !r || !a || (this.spaces[r].transfer === Qt && (s.r = nn(s.r), s.g = nn(s.g), s.b = nn(s.b)), this.spaces[r].primaries !== this.spaces[a].primaries && (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === Qt && (s.r = $n(s.r), s.g = $n(s.g), s.b = $n(s.b))), s;
    },
    fromWorkingColorSpace: function(s, r) {
      return this.convert(s, this.workingColorSpace, r);
    },
    toWorkingColorSpace: function(s, r) {
      return this.convert(s, r, this.workingColorSpace);
    },
    getPrimaries: function(s) {
      return this.spaces[s].primaries;
    },
    getTransfer: function(s) {
      return s === "" ? ji : this.spaces[s].transfer;
    },
    getLuminanceCoefficients: function(s, r = this.workingColorSpace) {
      return s.fromArray(this.spaces[r].luminanceCoefficients);
    },
    define: function(s) {
      Object.assign(this.spaces, s);
    },
    // Internal APIs
    _getMatrix: function(s, r, a) {
      return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ);
    },
    _getDrawingBufferColorSpace: function(s) {
      return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
    },
    _getUnpackColorSpace: function(s = this.workingColorSpace) {
      return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
    }
  }, t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], e = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return i.define({
    [Kn]: {
      primaries: t,
      whitePoint: n,
      transfer: ji,
      toXYZ: Rr,
      fromXYZ: Cr,
      luminanceCoefficients: e,
      workingColorSpaceConfig: { unpackColorSpace: ce },
      outputColorSpaceConfig: { drawingBufferColorSpace: ce }
    },
    [ce]: {
      primaries: t,
      whitePoint: n,
      transfer: Qt,
      toXYZ: Rr,
      fromXYZ: Cr,
      luminanceCoefficients: e,
      outputColorSpaceConfig: { drawingBufferColorSpace: ce }
    }
  }), i;
}
const Yt = /* @__PURE__ */ nl();
function nn(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function $n(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
let An;
class il {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      An === void 0 && (An = Qi("canvas")), An.width = t.width, An.height = t.height;
      const n = An.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = An;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = Qi("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const s = n.getImageData(0, 0, t.width, t.height), r = s.data;
      for (let a = 0; a < r.length; a++)
        r[a] = nn(r[a] / 255) * 255;
      return n.putImageData(s, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(nn(e[n] / 255) * 255) : e[n] = nn(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let sl = 0;
class Ja {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: sl++ }), this.uuid = $e(), this.data = t, this.dataReady = !0, this.version = 0;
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
    }, s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let a = 0, o = s.length; a < o; a++)
          s[a].isDataTexture ? r.push(cs(s[a].image)) : r.push(cs(s[a]));
      } else
        r = cs(s);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function cs(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? il.getDataURL(i) : i.data ? {
    data: Array.from(i.data),
    width: i.width,
    height: i.height,
    type: i.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let rl = 0;
class ye extends Jn {
  constructor(t = ye.DEFAULT_IMAGE, e = ye.DEFAULT_MAPPING, n = 1001, s = 1001, r = 1006, a = 1008, o = 1023, l = 1009, c = ye.DEFAULT_ANISOTROPY, h = "") {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: rl++ }), this.uuid = $e(), this.name = "", this.source = new Ja(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new ht(0, 0), this.repeat = new ht(1, 1), this.center = new ht(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Lt(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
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
ye.DEFAULT_IMAGE = null;
ye.DEFAULT_MAPPING = 300;
ye.DEFAULT_ANISOTROPY = 1;
class $t {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    $t.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = s;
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
  set(t, e, n, s) {
    return this.x = t, this.y = e, this.z = n, this.w = s, this;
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
    const e = this.x, n = this.y, s = this.z, r = this.w, a = t.elements;
    return this.x = a[0] * e + a[4] * n + a[8] * s + a[12] * r, this.y = a[1] * e + a[5] * n + a[9] * s + a[13] * r, this.z = a[2] * e + a[6] * n + a[10] * s + a[14] * r, this.w = a[3] * e + a[7] * n + a[11] * s + a[15] * r, this;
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
    let e, n, s, r;
    const l = t.elements, c = l[0], h = l[4], u = l[8], f = l[1], p = l[5], g = l[9], v = l[2], m = l[6], d = l[10];
    if (Math.abs(h - f) < 0.01 && Math.abs(u - v) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(h + f) < 0.1 && Math.abs(u + v) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(c + p + d - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const E = (c + 1) / 2, y = (p + 1) / 2, A = (d + 1) / 2, b = (h + f) / 4, R = (u + v) / 4, P = (g + m) / 4;
      return E > y && E > A ? E < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(E), s = b / n, r = R / n) : y > A ? y < 0.01 ? (n = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(y), n = b / s, r = P / s) : A < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(A), n = R / r, s = P / r), this.set(n, s, r, e), this;
    }
    let T = Math.sqrt((m - g) * (m - g) + (u - v) * (u - v) + (f - h) * (f - h));
    return Math.abs(T) < 1e-3 && (T = 1), this.x = (m - g) / T, this.y = (u - v) / T, this.z = (f - h) / T, this.w = Math.acos((c + p + d - 1) / 2), this;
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
    return this.x = Nt(this.x, t.x, e.x), this.y = Nt(this.y, t.y, e.y), this.z = Nt(this.z, t.z, e.z), this.w = Nt(this.w, t.w, e.w), this;
  }
  clampScalar(t, e) {
    return this.x = Nt(this.x, t, e), this.y = Nt(this.y, t, e), this.z = Nt(this.z, t, e), this.w = Nt(this.w, t, e), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Nt(n, t, e));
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
class al extends Jn {
  constructor(t = 1, e = 1, n = {}) {
    super(), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = 1, this.scissor = new $t(0, 0, t, e), this.scissorTest = !1, this.viewport = new $t(0, 0, t, e);
    const s = { width: t, height: e, depth: 1 };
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
    const r = new ye(s, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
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
      for (let s = 0, r = this.textures.length; s < r; s++)
        this.textures[s].image.width = t, this.textures[s].image.height = e, this.textures[s].image.depth = n;
      this.dispose();
    }
    this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
    for (let n = 0, s = t.textures.length; n < s; n++)
      this.textures[n] = t.textures[n].clone(), this.textures[n].isRenderTargetTexture = !0, this.textures[n].renderTarget = this;
    const e = Object.assign({}, t.texture.image);
    return this.texture.source = new Ja(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Tn extends al {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class ja extends ye {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class ol extends ye {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class we {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = s;
  }
  static slerpFlat(t, e, n, s, r, a, o) {
    let l = n[s + 0], c = n[s + 1], h = n[s + 2], u = n[s + 3];
    const f = r[a + 0], p = r[a + 1], g = r[a + 2], v = r[a + 3];
    if (o === 0) {
      t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (o === 1) {
      t[e + 0] = f, t[e + 1] = p, t[e + 2] = g, t[e + 3] = v;
      return;
    }
    if (u !== v || l !== f || c !== p || h !== g) {
      let m = 1 - o;
      const d = l * f + c * p + h * g + u * v, T = d >= 0 ? 1 : -1, E = 1 - d * d;
      if (E > Number.EPSILON) {
        const A = Math.sqrt(E), b = Math.atan2(A, d * T);
        m = Math.sin(m * b) / A, o = Math.sin(o * b) / A;
      }
      const y = o * T;
      if (l = l * m + f * y, c = c * m + p * y, h = h * m + g * y, u = u * m + v * y, m === 1 - o) {
        const A = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        l *= A, c *= A, h *= A, u *= A;
      }
    }
    t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, s, r, a) {
    const o = n[s], l = n[s + 1], c = n[s + 2], h = n[s + 3], u = r[a], f = r[a + 1], p = r[a + 2], g = r[a + 3];
    return t[e] = o * g + h * u + l * p - c * f, t[e + 1] = l * g + h * f + c * u - o * p, t[e + 2] = c * g + h * p + o * f - l * u, t[e + 3] = h * g - o * u - l * f - c * p, t;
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
  set(t, e, n, s) {
    return this._x = t, this._y = e, this._z = n, this._w = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e = !0) {
    const n = t._x, s = t._y, r = t._z, a = t._order, o = Math.cos, l = Math.sin, c = o(n / 2), h = o(s / 2), u = o(r / 2), f = l(n / 2), p = l(s / 2), g = l(r / 2);
    switch (a) {
      case "XYZ":
        this._x = f * h * u + c * p * g, this._y = c * p * u - f * h * g, this._z = c * h * g + f * p * u, this._w = c * h * u - f * p * g;
        break;
      case "YXZ":
        this._x = f * h * u + c * p * g, this._y = c * p * u - f * h * g, this._z = c * h * g - f * p * u, this._w = c * h * u + f * p * g;
        break;
      case "ZXY":
        this._x = f * h * u - c * p * g, this._y = c * p * u + f * h * g, this._z = c * h * g + f * p * u, this._w = c * h * u - f * p * g;
        break;
      case "ZYX":
        this._x = f * h * u - c * p * g, this._y = c * p * u + f * h * g, this._z = c * h * g - f * p * u, this._w = c * h * u + f * p * g;
        break;
      case "YZX":
        this._x = f * h * u + c * p * g, this._y = c * p * u + f * h * g, this._z = c * h * g - f * p * u, this._w = c * h * u - f * p * g;
        break;
      case "XZY":
        this._x = f * h * u - c * p * g, this._y = c * p * u - f * h * g, this._z = c * h * g + f * p * u, this._w = c * h * u + f * p * g;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return e === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    const n = e / 2, s = Math.sin(n);
    return this._x = t.x * s, this._y = t.y * s, this._z = t.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    const e = t.elements, n = e[0], s = e[4], r = e[8], a = e[1], o = e[5], l = e[9], c = e[2], h = e[6], u = e[10], f = n + o + u;
    if (f > 0) {
      const p = 0.5 / Math.sqrt(f + 1);
      this._w = 0.25 / p, this._x = (h - l) * p, this._y = (r - c) * p, this._z = (a - s) * p;
    } else if (n > o && n > u) {
      const p = 2 * Math.sqrt(1 + n - o - u);
      this._w = (h - l) / p, this._x = 0.25 * p, this._y = (s + a) / p, this._z = (r + c) / p;
    } else if (o > u) {
      const p = 2 * Math.sqrt(1 + o - n - u);
      this._w = (r - c) / p, this._x = (s + a) / p, this._y = 0.25 * p, this._z = (l + h) / p;
    } else {
      const p = 2 * Math.sqrt(1 + u - n - o);
      this._w = (a - s) / p, this._x = (r + c) / p, this._y = (l + h) / p, this._z = 0.25 * p;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(Nt(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    const n = this.angleTo(t);
    if (n === 0) return this;
    const s = Math.min(1, e / n);
    return this.slerp(t, s), this;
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
    const n = t._x, s = t._y, r = t._z, a = t._w, o = e._x, l = e._y, c = e._z, h = e._w;
    return this._x = n * h + a * o + s * c - r * l, this._y = s * h + a * l + r * o - n * c, this._z = r * h + a * c + n * l - s * o, this._w = a * h - n * o - s * l - r * c, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const n = this._x, s = this._y, r = this._z, a = this._w;
    let o = a * t._w + n * t._x + s * t._y + r * t._z;
    if (o < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, o = -o) : this.copy(t), o >= 1)
      return this._w = a, this._x = n, this._y = s, this._z = r, this;
    const l = 1 - o * o;
    if (l <= Number.EPSILON) {
      const p = 1 - e;
      return this._w = p * a + e * this._w, this._x = p * n + e * this._x, this._y = p * s + e * this._y, this._z = p * r + e * this._z, this.normalize(), this;
    }
    const c = Math.sqrt(l), h = Math.atan2(c, o), u = Math.sin((1 - e) * h) / c, f = Math.sin(e * h) / c;
    return this._w = a * u + this._w * f, this._x = n * u + this._x * f, this._y = s * u + this._y * f, this._z = r * u + this._z * f, this._onChangeCallback(), this;
  }
  slerpQuaternions(t, e, n) {
    return this.copy(t).slerp(e, n);
  }
  random() {
    const t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), n = Math.random(), s = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(
      s * Math.sin(t),
      s * Math.cos(t),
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
    return this.applyQuaternion(Pr.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(Pr.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6] * s, this.y = r[1] * e + r[4] * n + r[7] * s, this.z = r[2] * e + r[5] * n + r[8] * s, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements, a = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
    return this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * a, this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * a, this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * a, this;
  }
  applyQuaternion(t) {
    const e = this.x, n = this.y, s = this.z, r = t.x, a = t.y, o = t.z, l = t.w, c = 2 * (a * s - o * n), h = 2 * (o * e - r * s), u = 2 * (r * n - a * e);
    return this.x = e + l * c + a * u - o * h, this.y = n + l * h + o * c - r * u, this.z = s + l * u + r * h - a * c, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[4] * n + r[8] * s, this.y = r[1] * e + r[5] * n + r[9] * s, this.z = r[2] * e + r[6] * n + r[10] * s, this.normalize();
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
    return this.x = Nt(this.x, t.x, e.x), this.y = Nt(this.y, t.y, e.y), this.z = Nt(this.z, t.z, e.z), this;
  }
  clampScalar(t, e) {
    return this.x = Nt(this.x, t, e), this.y = Nt(this.y, t, e), this.z = Nt(this.z, t, e), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Nt(n, t, e));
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
    const n = t.x, s = t.y, r = t.z, a = e.x, o = e.y, l = e.z;
    return this.x = s * l - r * o, this.y = r * a - n * l, this.z = n * o - s * a, this;
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return hs.copy(this).projectOnVector(t), this.sub(hs);
  }
  reflect(t) {
    return this.sub(hs.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(Nt(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y, s = this.z - t.z;
    return e * e + n * n + s * s;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, n) {
    const s = Math.sin(e) * t;
    return this.x = s * Math.sin(n), this.y = Math.cos(e) * t, this.z = s * Math.cos(n), this;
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
    const e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), s = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = n, this.z = s, this;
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
const hs = /* @__PURE__ */ new C(), Pr = /* @__PURE__ */ new we();
class bn {
  constructor(t = new C(1 / 0, 1 / 0, 1 / 0), e = new C(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(ke.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(ke.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = ke.copy(e).multiplyScalar(0.5);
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
          t.isMesh === !0 ? t.getVertexPosition(a, ke) : ke.fromBufferAttribute(r, a), ke.applyMatrix4(t.matrixWorld), this.expandByPoint(ke);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), Ei.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), Ei.copy(n.boundingBox)), Ei.applyMatrix4(t.matrixWorld), this.union(Ei);
    }
    const s = t.children;
    for (let r = 0, a = s.length; r < a; r++)
      this.expandByObject(s[r], e);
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
    return this.clampPoint(t.center, ke), ke.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(ni), Ti.subVectors(this.max, ni), Rn.subVectors(t.a, ni), Cn.subVectors(t.b, ni), Pn.subVectors(t.c, ni), rn.subVectors(Cn, Rn), an.subVectors(Pn, Cn), mn.subVectors(Rn, Pn);
    let e = [
      0,
      -rn.z,
      rn.y,
      0,
      -an.z,
      an.y,
      0,
      -mn.z,
      mn.y,
      rn.z,
      0,
      -rn.x,
      an.z,
      0,
      -an.x,
      mn.z,
      0,
      -mn.x,
      -rn.y,
      rn.x,
      0,
      -an.y,
      an.x,
      0,
      -mn.y,
      mn.x,
      0
    ];
    return !us(e, Rn, Cn, Pn, Ti) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !us(e, Rn, Cn, Pn, Ti)) ? !1 : (bi.crossVectors(rn, an), e = [bi.x, bi.y, bi.z], us(e, Rn, Cn, Pn, Ti));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, ke).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(ke).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (Je[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), Je[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), Je[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), Je[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), Je[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), Je[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), Je[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), Je[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(Je), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const Je = [
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C(),
  /* @__PURE__ */ new C()
], ke = /* @__PURE__ */ new C(), Ei = /* @__PURE__ */ new bn(), Rn = /* @__PURE__ */ new C(), Cn = /* @__PURE__ */ new C(), Pn = /* @__PURE__ */ new C(), rn = /* @__PURE__ */ new C(), an = /* @__PURE__ */ new C(), mn = /* @__PURE__ */ new C(), ni = /* @__PURE__ */ new C(), Ti = /* @__PURE__ */ new C(), bi = /* @__PURE__ */ new C(), gn = /* @__PURE__ */ new C();
function us(i, t, e, n, s) {
  for (let r = 0, a = i.length - 3; r <= a; r += 3) {
    gn.fromArray(i, r);
    const o = s.x * Math.abs(gn.x) + s.y * Math.abs(gn.y) + s.z * Math.abs(gn.z), l = t.dot(gn), c = e.dot(gn), h = n.dot(gn);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o)
      return !1;
  }
  return !0;
}
const ll = /* @__PURE__ */ new bn(), ii = /* @__PURE__ */ new C(), ds = /* @__PURE__ */ new C();
class vi {
  constructor(t = new C(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : ll.setFromPoints(t).getCenter(n);
    let s = 0;
    for (let r = 0, a = t.length; r < a; r++)
      s = Math.max(s, n.distanceToSquared(t[r]));
    return this.radius = Math.sqrt(s), this;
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
    ii.subVectors(t, this.center);
    const e = ii.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), s = (n - this.radius) * 0.5;
      this.center.addScaledVector(ii, s / n), this.radius += s;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (ds.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(ii.copy(t.center).add(ds)), this.expandByPoint(ii.copy(t.center).sub(ds))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const je = /* @__PURE__ */ new C(), fs = /* @__PURE__ */ new C(), wi = /* @__PURE__ */ new C(), on = /* @__PURE__ */ new C(), ps = /* @__PURE__ */ new C(), Ai = /* @__PURE__ */ new C(), ms = /* @__PURE__ */ new C();
class ir {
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
    return this.origin.copy(this.at(t, je)), this;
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
    const e = je.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (je.copy(this.origin).addScaledVector(this.direction, e), je.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, s) {
    fs.copy(t).add(e).multiplyScalar(0.5), wi.copy(e).sub(t).normalize(), on.copy(this.origin).sub(fs);
    const r = t.distanceTo(e) * 0.5, a = -this.direction.dot(wi), o = on.dot(this.direction), l = -on.dot(wi), c = on.lengthSq(), h = Math.abs(1 - a * a);
    let u, f, p, g;
    if (h > 0)
      if (u = a * l - o, f = a * o - l, g = r * h, u >= 0)
        if (f >= -g)
          if (f <= g) {
            const v = 1 / h;
            u *= v, f *= v, p = u * (u + a * f + 2 * o) + f * (a * u + f + 2 * l) + c;
          } else
            f = r, u = Math.max(0, -(a * f + o)), p = -u * u + f * (f + 2 * l) + c;
        else
          f = -r, u = Math.max(0, -(a * f + o)), p = -u * u + f * (f + 2 * l) + c;
      else
        f <= -g ? (u = Math.max(0, -(-a * r + o)), f = u > 0 ? -r : Math.min(Math.max(-r, -l), r), p = -u * u + f * (f + 2 * l) + c) : f <= g ? (u = 0, f = Math.min(Math.max(-r, -l), r), p = f * (f + 2 * l) + c) : (u = Math.max(0, -(a * r + o)), f = u > 0 ? r : Math.min(Math.max(-r, -l), r), p = -u * u + f * (f + 2 * l) + c);
    else
      f = a > 0 ? -r : r, u = Math.max(0, -(a * f + o)), p = -u * u + f * (f + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), s && s.copy(fs).addScaledVector(wi, f), p;
  }
  intersectSphere(t, e) {
    je.subVectors(t.center, this.origin);
    const n = je.dot(this.direction), s = je.dot(je) - n * n, r = t.radius * t.radius;
    if (s > r) return null;
    const a = Math.sqrt(r - s), o = n - a, l = n + a;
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
    let n, s, r, a, o, l;
    const c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, f = this.origin;
    return c >= 0 ? (n = (t.min.x - f.x) * c, s = (t.max.x - f.x) * c) : (n = (t.max.x - f.x) * c, s = (t.min.x - f.x) * c), h >= 0 ? (r = (t.min.y - f.y) * h, a = (t.max.y - f.y) * h) : (r = (t.max.y - f.y) * h, a = (t.min.y - f.y) * h), n > a || r > s || ((r > n || isNaN(n)) && (n = r), (a < s || isNaN(s)) && (s = a), u >= 0 ? (o = (t.min.z - f.z) * u, l = (t.max.z - f.z) * u) : (o = (t.max.z - f.z) * u, l = (t.min.z - f.z) * u), n > l || o > s) || ((o > n || n !== n) && (n = o), (l < s || s !== s) && (s = l), s < 0) ? null : this.at(n >= 0 ? n : s, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, je) !== null;
  }
  intersectTriangle(t, e, n, s, r) {
    ps.subVectors(e, t), Ai.subVectors(n, t), ms.crossVectors(ps, Ai);
    let a = this.direction.dot(ms), o;
    if (a > 0) {
      if (s) return null;
      o = 1;
    } else if (a < 0)
      o = -1, a = -a;
    else
      return null;
    on.subVectors(this.origin, t);
    const l = o * this.direction.dot(Ai.crossVectors(on, Ai));
    if (l < 0)
      return null;
    const c = o * this.direction.dot(ps.cross(on));
    if (c < 0 || l + c > a)
      return null;
    const h = -o * on.dot(ms);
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
class Ot {
  constructor(t, e, n, s, r, a, o, l, c, h, u, f, p, g, v, m) {
    Ot.prototype.isMatrix4 = !0, this.elements = [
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
    ], t !== void 0 && this.set(t, e, n, s, r, a, o, l, c, h, u, f, p, g, v, m);
  }
  set(t, e, n, s, r, a, o, l, c, h, u, f, p, g, v, m) {
    const d = this.elements;
    return d[0] = t, d[4] = e, d[8] = n, d[12] = s, d[1] = r, d[5] = a, d[9] = o, d[13] = l, d[2] = c, d[6] = h, d[10] = u, d[14] = f, d[3] = p, d[7] = g, d[11] = v, d[15] = m, this;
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
    return new Ot().fromArray(this.elements);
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
    const e = this.elements, n = t.elements, s = 1 / Ln.setFromMatrixColumn(t, 0).length(), r = 1 / Ln.setFromMatrixColumn(t, 1).length(), a = 1 / Ln.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * s, e[1] = n[1] * s, e[2] = n[2] * s, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * a, e[9] = n[9] * a, e[10] = n[10] * a, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, s = t.y, r = t.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(s), c = Math.sin(s), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      const f = a * h, p = a * u, g = o * h, v = o * u;
      e[0] = l * h, e[4] = -l * u, e[8] = c, e[1] = p + g * c, e[5] = f - v * c, e[9] = -o * l, e[2] = v - f * c, e[6] = g + p * c, e[10] = a * l;
    } else if (t.order === "YXZ") {
      const f = l * h, p = l * u, g = c * h, v = c * u;
      e[0] = f + v * o, e[4] = g * o - p, e[8] = a * c, e[1] = a * u, e[5] = a * h, e[9] = -o, e[2] = p * o - g, e[6] = v + f * o, e[10] = a * l;
    } else if (t.order === "ZXY") {
      const f = l * h, p = l * u, g = c * h, v = c * u;
      e[0] = f - v * o, e[4] = -a * u, e[8] = g + p * o, e[1] = p + g * o, e[5] = a * h, e[9] = v - f * o, e[2] = -a * c, e[6] = o, e[10] = a * l;
    } else if (t.order === "ZYX") {
      const f = a * h, p = a * u, g = o * h, v = o * u;
      e[0] = l * h, e[4] = g * c - p, e[8] = f * c + v, e[1] = l * u, e[5] = v * c + f, e[9] = p * c - g, e[2] = -c, e[6] = o * l, e[10] = a * l;
    } else if (t.order === "YZX") {
      const f = a * l, p = a * c, g = o * l, v = o * c;
      e[0] = l * h, e[4] = v - f * u, e[8] = g * u + p, e[1] = u, e[5] = a * h, e[9] = -o * h, e[2] = -c * h, e[6] = p * u + g, e[10] = f - v * u;
    } else if (t.order === "XZY") {
      const f = a * l, p = a * c, g = o * l, v = o * c;
      e[0] = l * h, e[4] = -u, e[8] = c * h, e[1] = f * u + v, e[5] = a * h, e[9] = p * u - g, e[2] = g * u - p, e[6] = o * h, e[10] = v * u + f;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(cl, t, hl);
  }
  lookAt(t, e, n) {
    const s = this.elements;
    return Pe.subVectors(t, e), Pe.lengthSq() === 0 && (Pe.z = 1), Pe.normalize(), ln.crossVectors(n, Pe), ln.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Pe.x += 1e-4 : Pe.z += 1e-4, Pe.normalize(), ln.crossVectors(n, Pe)), ln.normalize(), Ri.crossVectors(Pe, ln), s[0] = ln.x, s[4] = Ri.x, s[8] = Pe.x, s[1] = ln.y, s[5] = Ri.y, s[9] = Pe.y, s[2] = ln.z, s[6] = Ri.z, s[10] = Pe.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, s = e.elements, r = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], h = n[1], u = n[5], f = n[9], p = n[13], g = n[2], v = n[6], m = n[10], d = n[14], T = n[3], E = n[7], y = n[11], A = n[15], b = s[0], R = s[4], P = s[8], _ = s[12], S = s[1], L = s[5], O = s[9], F = s[13], H = s[2], X = s[6], k = s[10], $ = s[14], G = s[3], nt = s[7], j = s[11], _t = s[15];
    return r[0] = a * b + o * S + l * H + c * G, r[4] = a * R + o * L + l * X + c * nt, r[8] = a * P + o * O + l * k + c * j, r[12] = a * _ + o * F + l * $ + c * _t, r[1] = h * b + u * S + f * H + p * G, r[5] = h * R + u * L + f * X + p * nt, r[9] = h * P + u * O + f * k + p * j, r[13] = h * _ + u * F + f * $ + p * _t, r[2] = g * b + v * S + m * H + d * G, r[6] = g * R + v * L + m * X + d * nt, r[10] = g * P + v * O + m * k + d * j, r[14] = g * _ + v * F + m * $ + d * _t, r[3] = T * b + E * S + y * H + A * G, r[7] = T * R + E * L + y * X + A * nt, r[11] = T * P + E * O + y * k + A * j, r[15] = T * _ + E * F + y * $ + A * _t, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], s = t[8], r = t[12], a = t[1], o = t[5], l = t[9], c = t[13], h = t[2], u = t[6], f = t[10], p = t[14], g = t[3], v = t[7], m = t[11], d = t[15];
    return g * (+r * l * u - s * c * u - r * o * f + n * c * f + s * o * p - n * l * p) + v * (+e * l * p - e * c * f + r * a * f - s * a * p + s * c * h - r * l * h) + m * (+e * c * u - e * o * p - r * a * u + n * a * p + r * o * h - n * c * h) + d * (-s * o * h - e * l * u + e * o * f + s * a * u - n * a * f + n * l * h);
  }
  transpose() {
    const t = this.elements;
    let e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(t, e, n) {
    const s = this.elements;
    return t.isVector3 ? (s[12] = t.x, s[13] = t.y, s[14] = t.z) : (s[12] = t, s[13] = e, s[14] = n), this;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = t[9], f = t[10], p = t[11], g = t[12], v = t[13], m = t[14], d = t[15], T = u * m * c - v * f * c + v * l * p - o * m * p - u * l * d + o * f * d, E = g * f * c - h * m * c - g * l * p + a * m * p + h * l * d - a * f * d, y = h * v * c - g * u * c + g * o * p - a * v * p - h * o * d + a * u * d, A = g * u * l - h * v * l - g * o * f + a * v * f + h * o * m - a * u * m, b = e * T + n * E + s * y + r * A;
    if (b === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const R = 1 / b;
    return t[0] = T * R, t[1] = (v * f * r - u * m * r - v * s * p + n * m * p + u * s * d - n * f * d) * R, t[2] = (o * m * r - v * l * r + v * s * c - n * m * c - o * s * d + n * l * d) * R, t[3] = (u * l * r - o * f * r - u * s * c + n * f * c + o * s * p - n * l * p) * R, t[4] = E * R, t[5] = (h * m * r - g * f * r + g * s * p - e * m * p - h * s * d + e * f * d) * R, t[6] = (g * l * r - a * m * r - g * s * c + e * m * c + a * s * d - e * l * d) * R, t[7] = (a * f * r - h * l * r + h * s * c - e * f * c - a * s * p + e * l * p) * R, t[8] = y * R, t[9] = (g * u * r - h * v * r - g * n * p + e * v * p + h * n * d - e * u * d) * R, t[10] = (a * v * r - g * o * r + g * n * c - e * v * c - a * n * d + e * o * d) * R, t[11] = (h * o * r - a * u * r - h * n * c + e * u * c + a * n * p - e * o * p) * R, t[12] = A * R, t[13] = (h * v * s - g * u * s + g * n * f - e * v * f - h * n * m + e * u * m) * R, t[14] = (g * o * s - a * v * s - g * n * l + e * v * l + a * n * m - e * o * m) * R, t[15] = (a * u * s - h * o * s + h * n * l - e * u * l - a * n * f + e * o * f) * R, this;
  }
  scale(t) {
    const e = this.elements, n = t.x, s = t.y, r = t.z;
    return e[0] *= n, e[4] *= s, e[8] *= r, e[1] *= n, e[5] *= s, e[9] *= r, e[2] *= n, e[6] *= s, e[10] *= r, e[3] *= n, e[7] *= s, e[11] *= r, this;
  }
  getMaxScaleOnAxis() {
    const t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, n, s));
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
    const n = Math.cos(e), s = Math.sin(e), r = 1 - n, a = t.x, o = t.y, l = t.z, c = r * a, h = r * o;
    return this.set(
      c * a + n,
      c * o - s * l,
      c * l + s * o,
      0,
      c * o + s * l,
      h * o + n,
      h * l - s * a,
      0,
      c * l - s * o,
      h * l + s * a,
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
  makeShear(t, e, n, s, r, a) {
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
      s,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  compose(t, e, n) {
    const s = this.elements, r = e._x, a = e._y, o = e._z, l = e._w, c = r + r, h = a + a, u = o + o, f = r * c, p = r * h, g = r * u, v = a * h, m = a * u, d = o * u, T = l * c, E = l * h, y = l * u, A = n.x, b = n.y, R = n.z;
    return s[0] = (1 - (v + d)) * A, s[1] = (p + y) * A, s[2] = (g - E) * A, s[3] = 0, s[4] = (p - y) * b, s[5] = (1 - (f + d)) * b, s[6] = (m + T) * b, s[7] = 0, s[8] = (g + E) * R, s[9] = (m - T) * R, s[10] = (1 - (f + v)) * R, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this;
  }
  decompose(t, e, n) {
    const s = this.elements;
    let r = Ln.set(s[0], s[1], s[2]).length();
    const a = Ln.set(s[4], s[5], s[6]).length(), o = Ln.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (r = -r), t.x = s[12], t.y = s[13], t.z = s[14], ze.copy(this);
    const c = 1 / r, h = 1 / a, u = 1 / o;
    return ze.elements[0] *= c, ze.elements[1] *= c, ze.elements[2] *= c, ze.elements[4] *= h, ze.elements[5] *= h, ze.elements[6] *= h, ze.elements[8] *= u, ze.elements[9] *= u, ze.elements[10] *= u, e.setFromRotationMatrix(ze), n.x = r, n.y = a, n.z = o, this;
  }
  makePerspective(t, e, n, s, r, a, o = 2e3) {
    const l = this.elements, c = 2 * r / (e - t), h = 2 * r / (n - s), u = (e + t) / (e - t), f = (n + s) / (n - s);
    let p, g;
    if (o === 2e3)
      p = -(a + r) / (a - r), g = -2 * a * r / (a - r);
    else if (o === 2001)
      p = -a / (a - r), g = -a * r / (a - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return l[0] = c, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = h, l[9] = f, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = p, l[14] = g, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, n, s, r, a, o = 2e3) {
    const l = this.elements, c = 1 / (e - t), h = 1 / (n - s), u = 1 / (a - r), f = (e + t) * c, p = (n + s) * h;
    let g, v;
    if (o === 2e3)
      g = (a + r) * u, v = -2 * u;
    else if (o === 2001)
      g = r * u, v = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -f, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -p, l[2] = 0, l[6] = 0, l[10] = v, l[14] = -g, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let s = 0; s < 16; s++)
      if (e[s] !== n[s]) return !1;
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
const Ln = /* @__PURE__ */ new C(), ze = /* @__PURE__ */ new Ot(), cl = /* @__PURE__ */ new C(0, 0, 0), hl = /* @__PURE__ */ new C(1, 1, 1), ln = /* @__PURE__ */ new C(), Ri = /* @__PURE__ */ new C(), Pe = /* @__PURE__ */ new C(), Lr = /* @__PURE__ */ new Ot(), Ir = /* @__PURE__ */ new we();
class Xe {
  constructor(t = 0, e = 0, n = 0, s = Xe.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = t, this._y = e, this._z = n, this._order = s;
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
  set(t, e, n, s = this._order) {
    return this._x = t, this._y = e, this._z = n, this._order = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, e = this._order, n = !0) {
    const s = t.elements, r = s[0], a = s[4], o = s[8], l = s[1], c = s[5], h = s[9], u = s[2], f = s[6], p = s[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(Nt(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, p), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(f, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Nt(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, p), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Nt(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._y = Math.atan2(-u, p), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Nt(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(f, p), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-a, c));
        break;
      case "YZX":
        this._z = Math.asin(Nt(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(o, p));
        break;
      case "XZY":
        this._z = Math.asin(-Nt(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(f, c), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h, p), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return Lr.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Lr, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return Ir.setFromEuler(this), this.setFromQuaternion(Ir, t);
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
Xe.DEFAULT_ORDER = "XYZ";
class sr {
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
let ul = 0;
const Dr = /* @__PURE__ */ new C(), In = /* @__PURE__ */ new we(), Qe = /* @__PURE__ */ new Ot(), Ci = /* @__PURE__ */ new C(), si = /* @__PURE__ */ new C(), dl = /* @__PURE__ */ new C(), fl = /* @__PURE__ */ new we(), Ur = /* @__PURE__ */ new C(1, 0, 0), Nr = /* @__PURE__ */ new C(0, 1, 0), Fr = /* @__PURE__ */ new C(0, 0, 1), Or = { type: "added" }, pl = { type: "removed" }, Dn = { type: "childadded", child: null }, gs = { type: "childremoved", child: null };
class pe extends Jn {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: ul++ }), this.uuid = $e(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = pe.DEFAULT_UP.clone();
    const t = new C(), e = new Xe(), n = new we(), s = new C(1, 1, 1);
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
        value: s
      },
      modelViewMatrix: {
        value: new Ot()
      },
      normalMatrix: {
        value: new Lt()
      }
    }), this.matrix = new Ot(), this.matrixWorld = new Ot(), this.matrixAutoUpdate = pe.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new sr(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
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
    return In.setFromAxisAngle(t, e), this.quaternion.multiply(In), this;
  }
  rotateOnWorldAxis(t, e) {
    return In.setFromAxisAngle(t, e), this.quaternion.premultiply(In), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(Ur, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(Nr, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(Fr, t);
  }
  translateOnAxis(t, e) {
    return Dr.copy(t).applyQuaternion(this.quaternion), this.position.add(Dr.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(Ur, t);
  }
  translateY(t) {
    return this.translateOnAxis(Nr, t);
  }
  translateZ(t) {
    return this.translateOnAxis(Fr, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(Qe.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? Ci.copy(t) : Ci.set(t, e, n);
    const s = this.parent;
    this.updateWorldMatrix(!0, !1), si.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Qe.lookAt(si, Ci, this.up) : Qe.lookAt(Ci, si, this.up), this.quaternion.setFromRotationMatrix(Qe), s && (Qe.extractRotation(s.matrixWorld), In.setFromRotationMatrix(Qe), this.quaternion.premultiply(In.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(Or), Dn.child = t, this.dispatchEvent(Dn), Dn.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(pl), gs.child = t, this.dispatchEvent(gs), gs.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), Qe.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), Qe.multiply(t.parent.matrixWorld)), t.applyMatrix4(Qe), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(Or), Dn.child = t, this.dispatchEvent(Dn), Dn.child = null, this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let n = 0, s = this.children.length; n < s; n++) {
      const a = this.children[n].getObjectByProperty(t, e);
      if (a !== void 0)
        return a;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    const s = this.children;
    for (let r = 0, a = s.length; r < a; r++)
      s[r].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(si, t, dl), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(si, fl, t), t;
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
    for (let n = 0, s = e.length; n < s; n++)
      e[n].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === !1) return;
    t(this);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++)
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
    for (let n = 0, s = e.length; n < s; n++)
      e[n].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, e) {
    const n = this.parent;
    if (t === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), e === !0) {
      const s = this.children;
      for (let r = 0, a = s.length; r < a; r++)
        s[r].updateWorldMatrix(!1, !0);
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
    const s = {};
    s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.castShadow === !0 && (s.castShadow = !0), this.receiveShadow === !0 && (s.receiveShadow = !0), this.visible === !1 && (s.visible = !1), this.frustumCulled === !1 && (s.frustumCulled = !1), this.renderOrder !== 0 && (s.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.visibility = this._visibility, s.active = this._active, s.bounds = this._bounds.map((o) => ({
      boxInitialized: o.boxInitialized,
      boxMin: o.box.min.toArray(),
      boxMax: o.box.max.toArray(),
      sphereInitialized: o.sphereInitialized,
      sphereRadius: o.sphere.radius,
      sphereCenter: o.sphere.center.toArray()
    })), s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.geometryCount = this._geometryCount, s.matricesTexture = this._matricesTexture.toJSON(t), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (s.boundingSphere = {
      center: s.boundingSphere.center.toArray(),
      radius: s.boundingSphere.radius
    }), this.boundingBox !== null && (s.boundingBox = {
      min: s.boundingBox.min.toArray(),
      max: s.boundingBox.max.toArray()
    }));
    function r(o, l) {
      return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(t)), l.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (s.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(t.geometries, this.geometry);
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
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const o = [];
        for (let l = 0, c = this.material.length; l < c; l++)
          o.push(r(t.materials, this.material[l]));
        s.material = o;
      } else
        s.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let o = 0; o < this.children.length; o++)
        s.children.push(this.children[o].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        const l = this.animations[o];
        s.animations.push(r(t.animations, l));
      }
    }
    if (e) {
      const o = a(t.geometries), l = a(t.materials), c = a(t.textures), h = a(t.images), u = a(t.shapes), f = a(t.skeletons), p = a(t.animations), g = a(t.nodes);
      o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), f.length > 0 && (n.skeletons = f), p.length > 0 && (n.animations = p), g.length > 0 && (n.nodes = g);
    }
    return n.object = s, n;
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
        const s = t.children[n];
        this.add(s.clone());
      }
    return this;
  }
}
pe.DEFAULT_UP = /* @__PURE__ */ new C(0, 1, 0);
pe.DEFAULT_MATRIX_AUTO_UPDATE = !0;
pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const Ge = /* @__PURE__ */ new C(), tn = /* @__PURE__ */ new C(), _s = /* @__PURE__ */ new C(), en = /* @__PURE__ */ new C(), Un = /* @__PURE__ */ new C(), Nn = /* @__PURE__ */ new C(), Br = /* @__PURE__ */ new C(), vs = /* @__PURE__ */ new C(), xs = /* @__PURE__ */ new C(), Ss = /* @__PURE__ */ new C(), Ms = /* @__PURE__ */ new $t(), ys = /* @__PURE__ */ new $t(), Es = /* @__PURE__ */ new $t();
class Ie {
  constructor(t = new C(), e = new C(), n = new C()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, s) {
    s.subVectors(n, e), Ge.subVectors(t, e), s.cross(Ge);
    const r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(t, e, n, s, r) {
    Ge.subVectors(s, e), tn.subVectors(n, e), _s.subVectors(t, e);
    const a = Ge.dot(Ge), o = Ge.dot(tn), l = Ge.dot(_s), c = tn.dot(tn), h = tn.dot(_s), u = a * c - o * o;
    if (u === 0)
      return r.set(0, 0, 0), null;
    const f = 1 / u, p = (c * l - o * h) * f, g = (a * h - o * l) * f;
    return r.set(1 - p - g, g, p);
  }
  static containsPoint(t, e, n, s) {
    return this.getBarycoord(t, e, n, s, en) === null ? !1 : en.x >= 0 && en.y >= 0 && en.x + en.y <= 1;
  }
  static getInterpolation(t, e, n, s, r, a, o, l) {
    return this.getBarycoord(t, e, n, s, en) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, en.x), l.addScaledVector(a, en.y), l.addScaledVector(o, en.z), l);
  }
  static getInterpolatedAttribute(t, e, n, s, r, a) {
    return Ms.setScalar(0), ys.setScalar(0), Es.setScalar(0), Ms.fromBufferAttribute(t, e), ys.fromBufferAttribute(t, n), Es.fromBufferAttribute(t, s), a.setScalar(0), a.addScaledVector(Ms, r.x), a.addScaledVector(ys, r.y), a.addScaledVector(Es, r.z), a;
  }
  static isFrontFacing(t, e, n, s) {
    return Ge.subVectors(n, e), tn.subVectors(t, e), Ge.cross(tn).dot(s) < 0;
  }
  set(t, e, n) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
  }
  setFromPointsAndIndices(t, e, n, s) {
    return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this;
  }
  setFromAttributeAndIndices(t, e, n, s) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, s), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  getArea() {
    return Ge.subVectors(this.c, this.b), tn.subVectors(this.a, this.b), Ge.cross(tn).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return Ie.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return Ie.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, s, r) {
    return Ie.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
  }
  containsPoint(t) {
    return Ie.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return Ie.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a, s = this.b, r = this.c;
    let a, o;
    Un.subVectors(s, n), Nn.subVectors(r, n), vs.subVectors(t, n);
    const l = Un.dot(vs), c = Nn.dot(vs);
    if (l <= 0 && c <= 0)
      return e.copy(n);
    xs.subVectors(t, s);
    const h = Un.dot(xs), u = Nn.dot(xs);
    if (h >= 0 && u <= h)
      return e.copy(s);
    const f = l * u - h * c;
    if (f <= 0 && l >= 0 && h <= 0)
      return a = l / (l - h), e.copy(n).addScaledVector(Un, a);
    Ss.subVectors(t, r);
    const p = Un.dot(Ss), g = Nn.dot(Ss);
    if (g >= 0 && p <= g)
      return e.copy(r);
    const v = p * c - l * g;
    if (v <= 0 && c >= 0 && g <= 0)
      return o = c / (c - g), e.copy(n).addScaledVector(Nn, o);
    const m = h * g - p * u;
    if (m <= 0 && u - h >= 0 && p - g >= 0)
      return Br.subVectors(r, s), o = (u - h) / (u - h + (p - g)), e.copy(s).addScaledVector(Br, o);
    const d = 1 / (m + v + f);
    return a = v * d, o = f * d, e.copy(n).addScaledVector(Un, a).addScaledVector(Nn, o);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const Qa = {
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
}, cn = { h: 0, s: 0, l: 0 }, Pi = { h: 0, s: 0, l: 0 };
function Ts(i, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? i + (t - i) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i + (t - i) * 6 * (2 / 3 - e) : i;
}
class Bt {
  constructor(t, e, n) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n);
  }
  set(t, e, n) {
    if (e === void 0 && n === void 0) {
      const s = t;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else
      this.setRGB(t, e, n);
    return this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t, e = ce) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, Yt.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, s = Yt.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, Yt.toWorkingColorSpace(this, s), this;
  }
  setHSL(t, e, n, s = Yt.workingColorSpace) {
    if (t = nr(t, 1), e = Nt(e, 0, 1), n = Nt(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e, a = 2 * n - r;
      this.r = Ts(a, r, t + 1 / 3), this.g = Ts(a, r, t), this.b = Ts(a, r, t - 1 / 3);
    }
    return Yt.toWorkingColorSpace(this, s), this;
  }
  setStyle(t, e = ce) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r;
      const a = s[1], o = s[2];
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
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      const r = s[1], a = r.length;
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
  setColorName(t, e = ce) {
    const n = Qa[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = nn(t.r), this.g = nn(t.g), this.b = nn(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = $n(t.r), this.g = $n(t.g), this.b = $n(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = ce) {
    return Yt.fromWorkingColorSpace(xe.copy(this), t), Math.round(Nt(xe.r * 255, 0, 255)) * 65536 + Math.round(Nt(xe.g * 255, 0, 255)) * 256 + Math.round(Nt(xe.b * 255, 0, 255));
  }
  getHexString(t = ce) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = Yt.workingColorSpace) {
    Yt.fromWorkingColorSpace(xe.copy(this), e);
    const n = xe.r, s = xe.g, r = xe.b, a = Math.max(n, s, r), o = Math.min(n, s, r);
    let l, c;
    const h = (o + a) / 2;
    if (o === a)
      l = 0, c = 0;
    else {
      const u = a - o;
      switch (c = h <= 0.5 ? u / (a + o) : u / (2 - a - o), a) {
        case n:
          l = (s - r) / u + (s < r ? 6 : 0);
          break;
        case s:
          l = (r - n) / u + 2;
          break;
        case r:
          l = (n - s) / u + 4;
          break;
      }
      l /= 6;
    }
    return t.h = l, t.s = c, t.l = h, t;
  }
  getRGB(t, e = Yt.workingColorSpace) {
    return Yt.fromWorkingColorSpace(xe.copy(this), e), t.r = xe.r, t.g = xe.g, t.b = xe.b, t;
  }
  getStyle(t = ce) {
    Yt.fromWorkingColorSpace(xe.copy(this), t);
    const e = xe.r, n = xe.g, s = xe.b;
    return t !== ce ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(cn), this.setHSL(cn.h + t, cn.s + e, cn.l + n);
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
    this.getHSL(cn), t.getHSL(Pi);
    const n = fi(cn.h, Pi.h, e), s = fi(cn.s, Pi.s, e), r = fi(cn.l, Pi.l, e);
    return this.setHSL(n, s, r), this;
  }
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  applyMatrix3(t) {
    const e = this.r, n = this.g, s = this.b, r = t.elements;
    return this.r = r[0] * e + r[3] * n + r[6] * s, this.g = r[1] * e + r[4] * n + r[7] * s, this.b = r[2] * e + r[5] * n + r[8] * s, this;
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
const xe = /* @__PURE__ */ new Bt();
Bt.NAMES = Qa;
let ml = 0;
class jn extends Jn {
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: ml++ }), this.uuid = $e(), this.name = "", this.type = "Material", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Bt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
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
        const s = this[e];
        if (s === void 0) {
          console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
          continue;
        }
        s && s.isColor ? s.set(n) : s && s.isVector3 && n && n.isVector3 ? s.copy(n) : this[e] = n;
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
    function s(r) {
      const a = [];
      for (const o in r) {
        const l = r[o];
        delete l.metadata, a.push(l);
      }
      return a;
    }
    if (e) {
      const r = s(t.textures), a = s(t.images);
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
      const s = e.length;
      n = new Array(s);
      for (let r = 0; r !== s; ++r)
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
class xi extends jn {
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new Bt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Xe(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const le = /* @__PURE__ */ new C(), Li = /* @__PURE__ */ new ht();
class We {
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
    for (let s = 0, r = this.itemSize; s < r; s++)
      this.array[t + s] = e.array[n + s];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2)
      for (let e = 0, n = this.count; e < n; e++)
        Li.fromBufferAttribute(this, e), Li.applyMatrix3(t), this.setXY(e, Li.x, Li.y);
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
    return this.normalized && (n = Ve(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = jt(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = Ve(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = jt(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = Ve(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = jt(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = Ve(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = jt(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = Ve(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = jt(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = jt(e, this.array), n = jt(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, s) {
    return t *= this.itemSize, this.normalized && (e = jt(e, this.array), n = jt(n, this.array), s = jt(s, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t *= this.itemSize, this.normalized && (e = jt(e, this.array), n = jt(n, this.array), s = jt(s, this.array), r = jt(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this.array[t + 3] = r, this;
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
class rr extends We {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class to extends We {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class ge extends We {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let gl = 0;
const Fe = /* @__PURE__ */ new Ot(), bs = /* @__PURE__ */ new pe(), Fn = /* @__PURE__ */ new C(), Le = /* @__PURE__ */ new bn(), ri = /* @__PURE__ */ new bn(), fe = /* @__PURE__ */ new C();
class qe extends Jn {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: gl++ }), this.uuid = $e(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (Za(t) ? to : rr)(t, 1) : this.index = t, this;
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
      const r = new Lt().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = !0;
    }
    const s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(t), s.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return Fe.makeRotationFromQuaternion(t), this.applyMatrix4(Fe), this;
  }
  rotateX(t) {
    return Fe.makeRotationX(t), this.applyMatrix4(Fe), this;
  }
  rotateY(t) {
    return Fe.makeRotationY(t), this.applyMatrix4(Fe), this;
  }
  rotateZ(t) {
    return Fe.makeRotationZ(t), this.applyMatrix4(Fe), this;
  }
  translate(t, e, n) {
    return Fe.makeTranslation(t, e, n), this.applyMatrix4(Fe), this;
  }
  scale(t, e, n) {
    return Fe.makeScale(t, e, n), this.applyMatrix4(Fe), this;
  }
  lookAt(t) {
    return bs.lookAt(t), bs.updateMatrix(), this.applyMatrix4(bs.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Fn).negate(), this.translate(Fn.x, Fn.y, Fn.z), this;
  }
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const n = [];
      for (let s = 0, r = t.length; s < r; s++) {
        const a = t[s];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new ge(n, 3));
    } else {
      const n = Math.min(t.length, e.count);
      for (let s = 0; s < n; s++) {
        const r = t[s];
        e.setXYZ(s, r.x, r.y, r.z || 0);
      }
      t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new bn());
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
        for (let n = 0, s = e.length; n < s; n++) {
          const r = e[n];
          Le.setFromBufferAttribute(r), this.morphTargetsRelative ? (fe.addVectors(this.boundingBox.min, Le.min), this.boundingBox.expandByPoint(fe), fe.addVectors(this.boundingBox.max, Le.max), this.boundingBox.expandByPoint(fe)) : (this.boundingBox.expandByPoint(Le.min), this.boundingBox.expandByPoint(Le.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new vi());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new C(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if (Le.setFromBufferAttribute(t), e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r];
          ri.setFromBufferAttribute(o), this.morphTargetsRelative ? (fe.addVectors(Le.min, ri.min), Le.expandByPoint(fe), fe.addVectors(Le.max, ri.max), Le.expandByPoint(fe)) : (Le.expandByPoint(ri.min), Le.expandByPoint(ri.max));
        }
      Le.getCenter(n);
      let s = 0;
      for (let r = 0, a = t.count; r < a; r++)
        fe.fromBufferAttribute(t, r), s = Math.max(s, n.distanceToSquared(fe));
      if (e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r], l = this.morphTargetsRelative;
          for (let c = 0, h = o.count; c < h; c++)
            fe.fromBufferAttribute(o, c), l && (Fn.fromBufferAttribute(t, c), fe.add(Fn)), s = Math.max(s, n.distanceToSquared(fe));
        }
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = e.position, s = e.normal, r = e.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new We(new Float32Array(4 * n.count), 4));
    const a = this.getAttribute("tangent"), o = [], l = [];
    for (let P = 0; P < n.count; P++)
      o[P] = new C(), l[P] = new C();
    const c = new C(), h = new C(), u = new C(), f = new ht(), p = new ht(), g = new ht(), v = new C(), m = new C();
    function d(P, _, S) {
      c.fromBufferAttribute(n, P), h.fromBufferAttribute(n, _), u.fromBufferAttribute(n, S), f.fromBufferAttribute(r, P), p.fromBufferAttribute(r, _), g.fromBufferAttribute(r, S), h.sub(c), u.sub(c), p.sub(f), g.sub(f);
      const L = 1 / (p.x * g.y - g.x * p.y);
      isFinite(L) && (v.copy(h).multiplyScalar(g.y).addScaledVector(u, -p.y).multiplyScalar(L), m.copy(u).multiplyScalar(p.x).addScaledVector(h, -g.x).multiplyScalar(L), o[P].add(v), o[_].add(v), o[S].add(v), l[P].add(m), l[_].add(m), l[S].add(m));
    }
    let T = this.groups;
    T.length === 0 && (T = [{
      start: 0,
      count: t.count
    }]);
    for (let P = 0, _ = T.length; P < _; ++P) {
      const S = T[P], L = S.start, O = S.count;
      for (let F = L, H = L + O; F < H; F += 3)
        d(
          t.getX(F + 0),
          t.getX(F + 1),
          t.getX(F + 2)
        );
    }
    const E = new C(), y = new C(), A = new C(), b = new C();
    function R(P) {
      A.fromBufferAttribute(s, P), b.copy(A);
      const _ = o[P];
      E.copy(_), E.sub(A.multiplyScalar(A.dot(_))).normalize(), y.crossVectors(b, _);
      const L = y.dot(l[P]) < 0 ? -1 : 1;
      a.setXYZW(P, E.x, E.y, E.z, L);
    }
    for (let P = 0, _ = T.length; P < _; ++P) {
      const S = T[P], L = S.start, O = S.count;
      for (let F = L, H = L + O; F < H; F += 3)
        R(t.getX(F + 0)), R(t.getX(F + 1)), R(t.getX(F + 2));
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new We(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let f = 0, p = n.count; f < p; f++)
          n.setXYZ(f, 0, 0, 0);
      const s = new C(), r = new C(), a = new C(), o = new C(), l = new C(), c = new C(), h = new C(), u = new C();
      if (t)
        for (let f = 0, p = t.count; f < p; f += 3) {
          const g = t.getX(f + 0), v = t.getX(f + 1), m = t.getX(f + 2);
          s.fromBufferAttribute(e, g), r.fromBufferAttribute(e, v), a.fromBufferAttribute(e, m), h.subVectors(a, r), u.subVectors(s, r), h.cross(u), o.fromBufferAttribute(n, g), l.fromBufferAttribute(n, v), c.fromBufferAttribute(n, m), o.add(h), l.add(h), c.add(h), n.setXYZ(g, o.x, o.y, o.z), n.setXYZ(v, l.x, l.y, l.z), n.setXYZ(m, c.x, c.y, c.z);
        }
      else
        for (let f = 0, p = e.count; f < p; f += 3)
          s.fromBufferAttribute(e, f + 0), r.fromBufferAttribute(e, f + 1), a.fromBufferAttribute(e, f + 2), h.subVectors(a, r), u.subVectors(s, r), h.cross(u), n.setXYZ(f + 0, h.x, h.y, h.z), n.setXYZ(f + 1, h.x, h.y, h.z), n.setXYZ(f + 2, h.x, h.y, h.z);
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
      const c = o.array, h = o.itemSize, u = o.normalized, f = new c.constructor(l.length * h);
      let p = 0, g = 0;
      for (let v = 0, m = l.length; v < m; v++) {
        o.isInterleavedBufferAttribute ? p = l[v] * o.data.stride + o.offset : p = l[v] * h;
        for (let d = 0; d < h; d++)
          f[g++] = c[p++];
      }
      return new We(f, h, u);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new qe(), n = this.index.array, s = this.attributes;
    for (const o in s) {
      const l = s[o], c = t(l, n);
      e.setAttribute(o, c);
    }
    const r = this.morphAttributes;
    for (const o in r) {
      const l = [], c = r[o];
      for (let h = 0, u = c.length; h < u; h++) {
        const f = c[h], p = t(f, n);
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
    const s = {};
    let r = !1;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l], h = [];
      for (let u = 0, f = c.length; u < f; u++) {
        const p = c[u];
        h.push(p.toJSON(t.data));
      }
      h.length > 0 && (s[l] = h, r = !0);
    }
    r && (t.data.morphAttributes = s, t.data.morphTargetsRelative = this.morphTargetsRelative);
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
    const s = t.attributes;
    for (const c in s) {
      const h = s[c];
      this.setAttribute(c, h.clone(e));
    }
    const r = t.morphAttributes;
    for (const c in r) {
      const h = [], u = r[c];
      for (let f = 0, p = u.length; f < p; f++)
        h.push(u[f].clone(e));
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
const kr = /* @__PURE__ */ new Ot(), _n = /* @__PURE__ */ new ir(), Ii = /* @__PURE__ */ new vi(), zr = /* @__PURE__ */ new C(), Di = /* @__PURE__ */ new C(), Ui = /* @__PURE__ */ new C(), Ni = /* @__PURE__ */ new C(), ws = /* @__PURE__ */ new C(), Fi = /* @__PURE__ */ new C(), Gr = /* @__PURE__ */ new C(), Oi = /* @__PURE__ */ new C();
class Me extends pe {
  constructor(t = new qe(), e = new xi()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          const o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    const n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, a = n.morphTargetsRelative;
    e.fromBufferAttribute(s, t);
    const o = this.morphTargetInfluences;
    if (r && o) {
      Fi.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        const h = o[l], u = r[l];
        h !== 0 && (ws.fromBufferAttribute(u, t), a ? Fi.addScaledVector(ws, h) : Fi.addScaledVector(ws.sub(e), h));
      }
      e.add(Fi);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Ii.copy(n.boundingSphere), Ii.applyMatrix4(r), _n.copy(t.ray).recast(t.near), !(Ii.containsPoint(_n.origin) === !1 && (_n.intersectSphere(Ii, zr) === null || _n.origin.distanceToSquared(zr) > (t.far - t.near) ** 2)) && (kr.copy(r).invert(), _n.copy(t.ray).applyMatrix4(kr), !(n.boundingBox !== null && _n.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, _n)));
  }
  _computeIntersections(t, e, n) {
    let s;
    const r = this.geometry, a = this.material, o = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, f = r.groups, p = r.drawRange;
    if (o !== null)
      if (Array.isArray(a))
        for (let g = 0, v = f.length; g < v; g++) {
          const m = f[g], d = a[m.materialIndex], T = Math.max(m.start, p.start), E = Math.min(o.count, Math.min(m.start + m.count, p.start + p.count));
          for (let y = T, A = E; y < A; y += 3) {
            const b = o.getX(y), R = o.getX(y + 1), P = o.getX(y + 2);
            s = Bi(this, d, t, n, c, h, u, b, R, P), s && (s.faceIndex = Math.floor(y / 3), s.face.materialIndex = m.materialIndex, e.push(s));
          }
        }
      else {
        const g = Math.max(0, p.start), v = Math.min(o.count, p.start + p.count);
        for (let m = g, d = v; m < d; m += 3) {
          const T = o.getX(m), E = o.getX(m + 1), y = o.getX(m + 2);
          s = Bi(this, a, t, n, c, h, u, T, E, y), s && (s.faceIndex = Math.floor(m / 3), e.push(s));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(a))
        for (let g = 0, v = f.length; g < v; g++) {
          const m = f[g], d = a[m.materialIndex], T = Math.max(m.start, p.start), E = Math.min(l.count, Math.min(m.start + m.count, p.start + p.count));
          for (let y = T, A = E; y < A; y += 3) {
            const b = y, R = y + 1, P = y + 2;
            s = Bi(this, d, t, n, c, h, u, b, R, P), s && (s.faceIndex = Math.floor(y / 3), s.face.materialIndex = m.materialIndex, e.push(s));
          }
        }
      else {
        const g = Math.max(0, p.start), v = Math.min(l.count, p.start + p.count);
        for (let m = g, d = v; m < d; m += 3) {
          const T = m, E = m + 1, y = m + 2;
          s = Bi(this, a, t, n, c, h, u, T, E, y), s && (s.faceIndex = Math.floor(m / 3), e.push(s));
        }
      }
  }
}
function _l(i, t, e, n, s, r, a, o) {
  let l;
  if (t.side === 1 ? l = n.intersectTriangle(a, r, s, !0, o) : l = n.intersectTriangle(s, r, a, t.side === 0, o), l === null) return null;
  Oi.copy(o), Oi.applyMatrix4(i.matrixWorld);
  const c = e.ray.origin.distanceTo(Oi);
  return c < e.near || c > e.far ? null : {
    distance: c,
    point: Oi.clone(),
    object: i
  };
}
function Bi(i, t, e, n, s, r, a, o, l, c) {
  i.getVertexPosition(o, Di), i.getVertexPosition(l, Ui), i.getVertexPosition(c, Ni);
  const h = _l(i, t, e, n, Di, Ui, Ni, Gr);
  if (h) {
    const u = new C();
    Ie.getBarycoord(Gr, Di, Ui, Ni, u), s && (h.uv = Ie.getInterpolatedAttribute(s, o, l, c, u, new ht())), r && (h.uv1 = Ie.getInterpolatedAttribute(r, o, l, c, u, new ht())), a && (h.normal = Ie.getInterpolatedAttribute(a, o, l, c, u, new C()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const f = {
      a: o,
      b: l,
      c,
      normal: new C(),
      materialIndex: 0
    };
    Ie.getNormal(Di, Ui, Ni, f.normal), h.face = f, h.barycoord = u;
  }
  return h;
}
class Qn extends qe {
  constructor(t = 1, e = 1, n = 1, s = 1, r = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: t,
      height: e,
      depth: n,
      widthSegments: s,
      heightSegments: r,
      depthSegments: a
    };
    const o = this;
    s = Math.floor(s), r = Math.floor(r), a = Math.floor(a);
    const l = [], c = [], h = [], u = [];
    let f = 0, p = 0;
    g("z", "y", "x", -1, -1, n, e, t, a, r, 0), g("z", "y", "x", 1, -1, n, e, -t, a, r, 1), g("x", "z", "y", 1, 1, t, n, e, s, a, 2), g("x", "z", "y", 1, -1, t, n, -e, s, a, 3), g("x", "y", "z", 1, -1, t, e, n, s, r, 4), g("x", "y", "z", -1, -1, t, e, -n, s, r, 5), this.setIndex(l), this.setAttribute("position", new ge(c, 3)), this.setAttribute("normal", new ge(h, 3)), this.setAttribute("uv", new ge(u, 2));
    function g(v, m, d, T, E, y, A, b, R, P, _) {
      const S = y / R, L = A / P, O = y / 2, F = A / 2, H = b / 2, X = R + 1, k = P + 1;
      let $ = 0, G = 0;
      const nt = new C();
      for (let j = 0; j < k; j++) {
        const _t = j * L - F;
        for (let Rt = 0; Rt < X; Rt++) {
          const Xt = Rt * S - O;
          nt[v] = Xt * T, nt[m] = _t * E, nt[d] = H, c.push(nt.x, nt.y, nt.z), nt[v] = 0, nt[m] = 0, nt[d] = b > 0 ? 1 : -1, h.push(nt.x, nt.y, nt.z), u.push(Rt / R), u.push(1 - j / P), $ += 1;
        }
      }
      for (let j = 0; j < P; j++)
        for (let _t = 0; _t < R; _t++) {
          const Rt = f + _t + X * j, Xt = f + _t + X * (j + 1), q = f + (_t + 1) + X * (j + 1), et = f + (_t + 1) + X * j;
          l.push(Rt, Xt, et), l.push(Xt, q, et), G += 6;
        }
      o.addGroup(p, G, _), p += G, f += $;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Qn(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function Zn(i) {
  const t = {};
  for (const e in i) {
    t[e] = {};
    for (const n in i[e]) {
      const s = i[e][n];
      s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion) ? s.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[e][n] = null) : t[e][n] = s.clone() : Array.isArray(s) ? t[e][n] = s.slice() : t[e][n] = s;
    }
  }
  return t;
}
function be(i) {
  const t = {};
  for (let e = 0; e < i.length; e++) {
    const n = Zn(i[e]);
    for (const s in n)
      t[s] = n[s];
  }
  return t;
}
function vl(i) {
  const t = [];
  for (let e = 0; e < i.length; e++)
    t.push(i[e].clone());
  return t;
}
function eo(i) {
  const t = i.getRenderTarget();
  return t === null ? i.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : Yt.workingColorSpace;
}
const xl = { clone: Zn, merge: be };
var Sl = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Ml = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class sn extends jn {
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Sl, this.fragmentShader = Ml, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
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
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = Zn(t.uniforms), this.uniformsGroups = vl(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (const s in this.uniforms) {
      const a = this.uniforms[s].value;
      a && a.isTexture ? e.uniforms[s] = {
        type: "t",
        value: a.toJSON(t).uuid
      } : a && a.isColor ? e.uniforms[s] = {
        type: "c",
        value: a.getHex()
      } : a && a.isVector2 ? e.uniforms[s] = {
        type: "v2",
        value: a.toArray()
      } : a && a.isVector3 ? e.uniforms[s] = {
        type: "v3",
        value: a.toArray()
      } : a && a.isVector4 ? e.uniforms[s] = {
        type: "v4",
        value: a.toArray()
      } : a && a.isMatrix3 ? e.uniforms[s] = {
        type: "m3",
        value: a.toArray()
      } : a && a.isMatrix4 ? e.uniforms[s] = {
        type: "m4",
        value: a.toArray()
      } : e.uniforms[s] = {
        value: a
      };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    const n = {};
    for (const s in this.extensions)
      this.extensions[s] === !0 && (n[s] = !0);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
}
class no extends pe {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new Ot(), this.projectionMatrix = new Ot(), this.projectionMatrixInverse = new Ot(), this.coordinateSystem = 2e3;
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
const hn = /* @__PURE__ */ new C(), Vr = /* @__PURE__ */ new ht(), Hr = /* @__PURE__ */ new ht();
class Re extends no {
  constructor(t = 50, e = 1, n = 0.1, s = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = s, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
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
    this.fov = gi * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   *
   * @returns {number}
   */
  getFocalLength() {
    const t = Math.tan(di * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return gi * 2 * Math.atan(
      Math.tan(di * 0.5 * this.fov) / this.zoom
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
    hn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(hn.x, hn.y).multiplyScalar(-t / hn.z), hn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(hn.x, hn.y).multiplyScalar(-t / hn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   *
   * @param {number} distance
   * @param {Vector2} target - Vector2 target used to store result where x is width and y is height.
   * @returns {Vector2}
   */
  getViewSize(t, e) {
    return this.getViewBounds(t, Vr, Hr), e.subVectors(Hr, Vr);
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
  setViewOffset(t, e, n, s, r, a) {
    this.aspect = t / e, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = this.near;
    let e = t * Math.tan(di * 0.5 * this.fov) / this.zoom, n = 2 * e, s = this.aspect * n, r = -0.5 * s;
    const a = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = a.fullWidth, c = a.fullHeight;
      r += a.offsetX * s / l, e -= a.offsetY * n / c, s *= a.width / l, n *= a.height / c;
    }
    const o = this.filmOffset;
    o !== 0 && (r += t * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, e, e - n, t, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}
const On = -90, Bn = 1;
class yl extends pe {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const s = new Re(On, Bn, t, e);
    s.layers = this.layers, this.add(s);
    const r = new Re(On, Bn, t, e);
    r.layers = this.layers, this.add(r);
    const a = new Re(On, Bn, t, e);
    a.layers = this.layers, this.add(a);
    const o = new Re(On, Bn, t, e);
    o.layers = this.layers, this.add(o);
    const l = new Re(On, Bn, t, e);
    l.layers = this.layers, this.add(l);
    const c = new Re(On, Bn, t, e);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    const t = this.coordinateSystem, e = this.children.concat(), [n, s, r, a, o, l] = e;
    for (const c of e) this.remove(c);
    if (t === 2e3)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (t === 2001)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (const c of e)
      this.add(c), c.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: s } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    const [r, a, o, l, c, h] = this.children, u = t.getRenderTarget(), f = t.getActiveCubeFace(), p = t.getActiveMipmapLevel(), g = t.xr.enabled;
    t.xr.enabled = !1;
    const v = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, s), t.render(e, r), t.setRenderTarget(n, 1, s), t.render(e, a), t.setRenderTarget(n, 2, s), t.render(e, o), t.setRenderTarget(n, 3, s), t.render(e, l), t.setRenderTarget(n, 4, s), t.render(e, c), n.texture.generateMipmaps = v, t.setRenderTarget(n, 5, s), t.render(e, h), t.setRenderTarget(u, f, p), t.xr.enabled = g, n.texture.needsPMREMUpdate = !0;
  }
}
class io extends ye {
  constructor(t, e, n, s, r, a, o, l, c, h) {
    t = t !== void 0 ? t : [], e = e !== void 0 ? e : 301, super(t, e, n, s, r, a, o, l, c, h), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}
class El extends Tn {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, s = [n, n, n, n, n, n];
    this.texture = new io(s, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : 1006;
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
    }, s = new Qn(5, 5, 5), r = new sn({
      name: "CubemapFromEquirect",
      uniforms: Zn(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: 1,
      blending: 0
    });
    r.uniforms.tEquirect.value = e;
    const a = new Me(s, r), o = e.minFilter;
    return e.minFilter === 1008 && (e.minFilter = 1006), new yl(1, 10, this).update(t, a), e.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(t, e, n, s) {
    const r = t.getRenderTarget();
    for (let a = 0; a < 6; a++)
      t.setRenderTarget(this, a), t.clear(e, n, s);
    t.setRenderTarget(r);
  }
}
class ar {
  constructor(t, e = 1, n = 1e3) {
    this.isFog = !0, this.name = "", this.color = new Bt(t), this.near = e, this.far = n;
  }
  clone() {
    return new ar(this.color, this.near, this.far);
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
class so extends pe {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Xe(), this.environmentIntensity = 1, this.environmentRotation = new Xe(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}
class Tl {
  constructor(t, e) {
    this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = 35044, this.updateRanges = [], this.version = 0, this.uuid = $e();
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
    for (let s = 0, r = this.stride; s < r; s++)
      this.array[t + s] = e.array[n + s];
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  clone(t) {
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = $e()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = $e()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride
    };
  }
}
const Te = /* @__PURE__ */ new C();
class ts {
  constructor(t, e, n, s = !1) {
    this.isInterleavedBufferAttribute = !0, this.name = "", this.data = t, this.itemSize = e, this.offset = n, this.normalized = s;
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
    return this.normalized && (n = Ve(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = jt(n, this.array)), this.data.array[t * this.data.stride + this.offset + e] = n, this;
  }
  setX(t, e) {
    return this.normalized && (e = jt(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = jt(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = jt(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = jt(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    let e = this.data.array[t * this.data.stride + this.offset];
    return this.normalized && (e = Ve(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = Ve(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = Ve(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = Ve(e, this.array)), e;
  }
  setXY(t, e, n) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = jt(e, this.array), n = jt(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, s) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = jt(e, this.array), n = jt(n, this.array), s = jt(s, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = jt(e, this.array), n = jt(n, this.array), s = jt(s, this.array), r = jt(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = s, this.data.array[t + 3] = r, this;
  }
  clone(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++)
          e.push(this.data.array[s + r]);
      }
      return new We(new this.array.constructor(e), this.itemSize, this.normalized);
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new ts(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++)
          e.push(this.data.array[s + r]);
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
class or extends jn {
  constructor(t) {
    super(), this.isSpriteMaterial = !0, this.type = "SpriteMaterial", this.color = new Bt(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
let kn;
const ai = /* @__PURE__ */ new C(), zn = /* @__PURE__ */ new C(), Gn = /* @__PURE__ */ new C(), Vn = /* @__PURE__ */ new ht(), oi = /* @__PURE__ */ new ht(), ro = /* @__PURE__ */ new Ot(), ki = /* @__PURE__ */ new C(), li = /* @__PURE__ */ new C(), zi = /* @__PURE__ */ new C(), Wr = /* @__PURE__ */ new ht(), As = /* @__PURE__ */ new ht(), Xr = /* @__PURE__ */ new ht();
class ao extends pe {
  constructor(t = new or()) {
    if (super(), this.isSprite = !0, this.type = "Sprite", kn === void 0) {
      kn = new qe();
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
      ]), n = new Tl(e, 5);
      kn.setIndex([0, 1, 2, 0, 2, 3]), kn.setAttribute("position", new ts(n, 3, 0, !1)), kn.setAttribute("uv", new ts(n, 2, 3, !1));
    }
    this.geometry = kn, this.material = t, this.center = new ht(0.5, 0.5);
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), zn.setFromMatrixScale(this.matrixWorld), ro.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), Gn.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && zn.multiplyScalar(-Gn.z);
    const n = this.material.rotation;
    let s, r;
    n !== 0 && (r = Math.cos(n), s = Math.sin(n));
    const a = this.center;
    Gi(ki.set(-0.5, -0.5, 0), Gn, a, zn, s, r), Gi(li.set(0.5, -0.5, 0), Gn, a, zn, s, r), Gi(zi.set(0.5, 0.5, 0), Gn, a, zn, s, r), Wr.set(0, 0), As.set(1, 0), Xr.set(1, 1);
    let o = t.ray.intersectTriangle(ki, li, zi, !1, ai);
    if (o === null && (Gi(li.set(-0.5, 0.5, 0), Gn, a, zn, s, r), As.set(0, 1), o = t.ray.intersectTriangle(ki, zi, li, !1, ai), o === null))
      return;
    const l = t.ray.origin.distanceTo(ai);
    l < t.near || l > t.far || e.push({
      distance: l,
      point: ai.clone(),
      uv: Ie.getInterpolation(ai, ki, li, zi, Wr, As, Xr, new ht()),
      face: null,
      object: this
    });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
}
function Gi(i, t, e, n, s, r) {
  Vn.subVectors(i, e).addScalar(0.5).multiply(n), s !== void 0 ? (oi.x = r * Vn.x - s * Vn.y, oi.y = s * Vn.x + r * Vn.y) : oi.copy(Vn), i.copy(t), i.x += oi.x, i.y += oi.y, i.applyMatrix4(ro);
}
const qr = /* @__PURE__ */ new C(), Yr = /* @__PURE__ */ new $t(), $r = /* @__PURE__ */ new $t(), bl = /* @__PURE__ */ new C(), Kr = /* @__PURE__ */ new Ot(), Vi = /* @__PURE__ */ new C(), Rs = /* @__PURE__ */ new vi(), Zr = /* @__PURE__ */ new Ot(), Cs = /* @__PURE__ */ new ir();
class wl extends Me {
  constructor(t, e) {
    super(t, e), this.isSkinnedMesh = !0, this.type = "SkinnedMesh", this.bindMode = Tr, this.bindMatrix = new Ot(), this.bindMatrixInverse = new Ot(), this.boundingBox = null, this.boundingSphere = null;
  }
  computeBoundingBox() {
    const t = this.geometry;
    this.boundingBox === null && (this.boundingBox = new bn()), this.boundingBox.makeEmpty();
    const e = t.getAttribute("position");
    for (let n = 0; n < e.count; n++)
      this.getVertexPosition(n, Vi), this.boundingBox.expandByPoint(Vi);
  }
  computeBoundingSphere() {
    const t = this.geometry;
    this.boundingSphere === null && (this.boundingSphere = new vi()), this.boundingSphere.makeEmpty();
    const e = t.getAttribute("position");
    for (let n = 0; n < e.count; n++)
      this.getVertexPosition(n, Vi), this.boundingSphere.expandByPoint(Vi);
  }
  copy(t, e) {
    return super.copy(t, e), this.bindMode = t.bindMode, this.bindMatrix.copy(t.bindMatrix), this.bindMatrixInverse.copy(t.bindMatrixInverse), this.skeleton = t.skeleton, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
  }
  raycast(t, e) {
    const n = this.material, s = this.matrixWorld;
    n !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Rs.copy(this.boundingSphere), Rs.applyMatrix4(s), t.ray.intersectsSphere(Rs) !== !1 && (Zr.copy(s).invert(), Cs.copy(t.ray).applyMatrix4(Zr), !(this.boundingBox !== null && Cs.intersectsBox(this.boundingBox) === !1) && this._computeIntersections(t, e, Cs)));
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
    for (let n = 0, s = e.count; n < s; n++) {
      t.fromBufferAttribute(e, n);
      const r = 1 / t.manhattanLength();
      r !== 1 / 0 ? t.multiplyScalar(r) : t.set(1, 0, 0, 0), e.setXYZW(n, t.x, t.y, t.z, t.w);
    }
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.bindMode === Tr ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === No ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode);
  }
  applyBoneTransform(t, e) {
    const n = this.skeleton, s = this.geometry;
    Yr.fromBufferAttribute(s.attributes.skinIndex, t), $r.fromBufferAttribute(s.attributes.skinWeight, t), qr.copy(e).applyMatrix4(this.bindMatrix), e.set(0, 0, 0);
    for (let r = 0; r < 4; r++) {
      const a = $r.getComponent(r);
      if (a !== 0) {
        const o = Yr.getComponent(r);
        Kr.multiplyMatrices(n.bones[o].matrixWorld, n.boneInverses[o]), e.addScaledVector(bl.copy(qr).applyMatrix4(Kr), a);
      }
    }
    return e.applyMatrix4(this.bindMatrixInverse);
  }
}
class oo extends pe {
  constructor() {
    super(), this.isBone = !0, this.type = "Bone";
  }
}
class _i extends ye {
  constructor(t = null, e = 1, n = 1, s, r, a, o, l, c = 1003, h = 1003, u, f) {
    super(null, a, o, l, c, h, s, r, u, f), this.isDataTexture = !0, this.image = { data: t, width: e, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
const Jr = /* @__PURE__ */ new Ot(), Al = /* @__PURE__ */ new Ot();
class lr {
  constructor(t = [], e = []) {
    this.uuid = $e(), this.bones = t.slice(0), this.boneInverses = e, this.boneMatrices = null, this.boneTexture = null, this.init();
  }
  init() {
    const t = this.bones, e = this.boneInverses;
    if (this.boneMatrices = new Float32Array(t.length * 16), e.length === 0)
      this.calculateInverses();
    else if (t.length !== e.length) {
      console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."), this.boneInverses = [];
      for (let n = 0, s = this.bones.length; n < s; n++)
        this.boneInverses.push(new Ot());
    }
  }
  calculateInverses() {
    this.boneInverses.length = 0;
    for (let t = 0, e = this.bones.length; t < e; t++) {
      const n = new Ot();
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
    const t = this.bones, e = this.boneInverses, n = this.boneMatrices, s = this.boneTexture;
    for (let r = 0, a = t.length; r < a; r++) {
      const o = t[r] ? t[r].matrixWorld : Al;
      Jr.multiplyMatrices(o, e[r]), Jr.toArray(n, r * 16);
    }
    s !== null && (s.needsUpdate = !0);
  }
  clone() {
    return new lr(this.bones, this.boneInverses);
  }
  computeBoneTexture() {
    let t = Math.sqrt(this.bones.length * 4);
    t = Math.ceil(t / 4) * 4, t = Math.max(t, 4);
    const e = new Float32Array(t * t * 4);
    e.set(this.boneMatrices);
    const n = new _i(e, t, t, 1023, 1015);
    return n.needsUpdate = !0, this.boneMatrices = e, this.boneTexture = n, this;
  }
  getBoneByName(t) {
    for (let e = 0, n = this.bones.length; e < n; e++) {
      const s = this.bones[e];
      if (s.name === t)
        return s;
    }
  }
  dispose() {
    this.boneTexture !== null && (this.boneTexture.dispose(), this.boneTexture = null);
  }
  fromJSON(t, e) {
    this.uuid = t.uuid;
    for (let n = 0, s = t.bones.length; n < s; n++) {
      const r = t.bones[n];
      let a = e[r];
      a === void 0 && (console.warn("THREE.Skeleton: No bone found with UUID:", r), a = new oo()), this.bones.push(a), this.boneInverses.push(new Ot().fromArray(t.boneInverses[n]));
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
    for (let s = 0, r = e.length; s < r; s++) {
      const a = e[s];
      t.bones.push(a.uuid);
      const o = n[s];
      t.boneInverses.push(o.toArray());
    }
    return t;
  }
}
const Ps = /* @__PURE__ */ new C(), Rl = /* @__PURE__ */ new C(), Cl = /* @__PURE__ */ new Lt();
class Mn {
  constructor(t = new C(1, 0, 0), e = 0) {
    this.isPlane = !0, this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, n, s) {
    return this.normal.set(t, e, n), this.constant = s, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, n) {
    const s = Ps.subVectors(n, e).cross(Rl.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(s, t), this;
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
    const n = t.delta(Ps), s = this.normal.dot(n);
    if (s === 0)
      return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    const r = -(t.start.dot(this.normal) + this.constant) / s;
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
    const n = e || Cl.getNormalMatrix(t), s = this.coplanarPoint(Ps).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -s.dot(r), this;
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
const vn = /* @__PURE__ */ new vi(), Hi = /* @__PURE__ */ new C();
class cr {
  constructor(t = new Mn(), e = new Mn(), n = new Mn(), s = new Mn(), r = new Mn(), a = new Mn()) {
    this.planes = [t, e, n, s, r, a];
  }
  set(t, e, n, s, r, a) {
    const o = this.planes;
    return o[0].copy(t), o[1].copy(e), o[2].copy(n), o[3].copy(s), o[4].copy(r), o[5].copy(a), this;
  }
  copy(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = 2e3) {
    const n = this.planes, s = t.elements, r = s[0], a = s[1], o = s[2], l = s[3], c = s[4], h = s[5], u = s[6], f = s[7], p = s[8], g = s[9], v = s[10], m = s[11], d = s[12], T = s[13], E = s[14], y = s[15];
    if (n[0].setComponents(l - r, f - c, m - p, y - d).normalize(), n[1].setComponents(l + r, f + c, m + p, y + d).normalize(), n[2].setComponents(l + a, f + h, m + g, y + T).normalize(), n[3].setComponents(l - a, f - h, m - g, y - T).normalize(), n[4].setComponents(l - o, f - u, m - v, y - E).normalize(), e === 2e3)
      n[5].setComponents(l + o, f + u, m + v, y + E).normalize();
    else if (e === 2001)
      n[5].setComponents(o, u, v, E).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), vn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), vn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(vn);
  }
  intersectsSprite(t) {
    return vn.center.set(0, 0, 0), vn.radius = 0.7071067811865476, vn.applyMatrix4(t.matrixWorld), this.intersectsSphere(vn);
  }
  intersectsSphere(t) {
    const e = this.planes, n = t.center, s = -t.radius;
    for (let r = 0; r < 6; r++)
      if (e[r].distanceToPoint(n) < s)
        return !1;
    return !0;
  }
  intersectsBox(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++) {
      const s = e[n];
      if (Hi.x = s.normal.x > 0 ? t.max.x : t.min.x, Hi.y = s.normal.y > 0 ? t.max.y : t.min.y, Hi.z = s.normal.z > 0 ? t.max.z : t.min.z, s.distanceToPoint(Hi) < 0)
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
class He extends pe {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
class hr extends ye {
  constructor(t, e, n, s, r, a, o, l, c) {
    super(t, e, n, s, r, a, o, l, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}
class lo extends ye {
  constructor(t, e, n, s, r, a, o, l, c, h = 1026) {
    if (h !== 1026 && h !== 1027)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    n === void 0 && h === 1026 && (n = 1014), n === void 0 && h === 1027 && (n = 1020), super(null, s, r, a, o, l, h, n, c), this.isDepthTexture = !0, this.image = { width: t, height: e }, this.magFilter = o !== void 0 ? o : 1003, this.minFilter = l !== void 0 ? l : 1003, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}
class Ke {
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
    let n, s = this.getPoint(0), r = 0;
    e.push(0);
    for (let a = 1; a <= t; a++)
      n = this.getPoint(a / t), r += n.distanceTo(s), e.push(r), s = n;
    return this.cacheArcLengths = e, e;
  }
  updateArcLengths() {
    this.needsUpdate = !0, this.getLengths();
  }
  // Given u ( 0 .. 1 ), get a t to find p. This gives you points which are equidistant
  getUtoTmapping(t, e) {
    const n = this.getLengths();
    let s = 0;
    const r = n.length;
    let a;
    e ? a = e : a = t * n[r - 1];
    let o = 0, l = r - 1, c;
    for (; o <= l; )
      if (s = Math.floor(o + (l - o) / 2), c = n[s] - a, c < 0)
        o = s + 1;
      else if (c > 0)
        l = s - 1;
      else {
        l = s;
        break;
      }
    if (s = l, n[s] === a)
      return s / (r - 1);
    const h = n[s], f = n[s + 1] - h, p = (a - h) / f;
    return (s + p) / (r - 1);
  }
  // Returns a unit vector tangent at t
  // In case any sub curve does not implement its tangent derivation,
  // 2 points a small delta apart will be used to find its gradient
  // which seems to give a reasonable approximation
  getTangent(t, e) {
    let s = t - 1e-4, r = t + 1e-4;
    s < 0 && (s = 0), r > 1 && (r = 1);
    const a = this.getPoint(s), o = this.getPoint(r), l = e || (a.isVector2 ? new ht() : new C());
    return l.copy(o).sub(a).normalize(), l;
  }
  getTangentAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    const n = new C(), s = [], r = [], a = [], o = new C(), l = new Ot();
    for (let p = 0; p <= t; p++) {
      const g = p / t;
      s[p] = this.getTangentAt(g, new C());
    }
    r[0] = new C(), a[0] = new C();
    let c = Number.MAX_VALUE;
    const h = Math.abs(s[0].x), u = Math.abs(s[0].y), f = Math.abs(s[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), f <= c && n.set(0, 0, 1), o.crossVectors(s[0], n).normalize(), r[0].crossVectors(s[0], o), a[0].crossVectors(s[0], r[0]);
    for (let p = 1; p <= t; p++) {
      if (r[p] = r[p - 1].clone(), a[p] = a[p - 1].clone(), o.crossVectors(s[p - 1], s[p]), o.length() > Number.EPSILON) {
        o.normalize();
        const g = Math.acos(Nt(s[p - 1].dot(s[p]), -1, 1));
        r[p].applyMatrix4(l.makeRotationAxis(o, g));
      }
      a[p].crossVectors(s[p], r[p]);
    }
    if (e === !0) {
      let p = Math.acos(Nt(r[0].dot(r[t]), -1, 1));
      p /= t, s[0].dot(o.crossVectors(r[0], r[t])) > 0 && (p = -p);
      for (let g = 1; g <= t; g++)
        r[g].applyMatrix4(l.makeRotationAxis(s[g], p * g)), a[g].crossVectors(s[g], r[g]);
    }
    return {
      tangents: s,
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
class ur extends Ke {
  constructor(t = 0, e = 0, n = 1, s = 1, r = 0, a = Math.PI * 2, o = !1, l = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = s, this.aStartAngle = r, this.aEndAngle = a, this.aClockwise = o, this.aRotation = l;
  }
  getPoint(t, e = new ht()) {
    const n = e, s = Math.PI * 2;
    let r = this.aEndAngle - this.aStartAngle;
    const a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += s;
    for (; r > s; ) r -= s;
    r < Number.EPSILON && (a ? r = 0 : r = s), this.aClockwise === !0 && !a && (r === s ? r = -s : r = r - s);
    const o = this.aStartAngle + t * r;
    let l = this.aX + this.xRadius * Math.cos(o), c = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      const h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), f = l - this.aX, p = c - this.aY;
      l = f * h - p * u + this.aX, c = f * u + p * h + this.aY;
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
class Pl extends ur {
  constructor(t, e, n, s, r, a) {
    super(t, e, n, n, s, r, a), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function dr() {
  let i = 0, t = 0, e = 0, n = 0;
  function s(r, a, o, l) {
    i = r, t = o, e = -3 * r + 3 * a - 2 * o - l, n = 2 * r - 2 * a + o + l;
  }
  return {
    initCatmullRom: function(r, a, o, l, c) {
      s(a, o, c * (o - r), c * (l - a));
    },
    initNonuniformCatmullRom: function(r, a, o, l, c, h, u) {
      let f = (a - r) / c - (o - r) / (c + h) + (o - a) / h, p = (o - a) / h - (l - a) / (h + u) + (l - o) / u;
      f *= h, p *= h, s(a, o, f, p);
    },
    calc: function(r) {
      const a = r * r, o = a * r;
      return i + t * r + e * a + n * o;
    }
  };
}
const Wi = /* @__PURE__ */ new C(), Ls = /* @__PURE__ */ new dr(), Is = /* @__PURE__ */ new dr(), Ds = /* @__PURE__ */ new dr();
class Ll extends Ke {
  constructor(t = [], e = !1, n = "centripetal", s = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = s;
  }
  getPoint(t, e = new C()) {
    const n = e, s = this.points, r = s.length, a = (r - (this.closed ? 0 : 1)) * t;
    let o = Math.floor(a), l = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : l === 0 && o === r - 1 && (o = r - 2, l = 1);
    let c, h;
    this.closed || o > 0 ? c = s[(o - 1) % r] : (Wi.subVectors(s[0], s[1]).add(s[0]), c = Wi);
    const u = s[o % r], f = s[(o + 1) % r];
    if (this.closed || o + 2 < r ? h = s[(o + 2) % r] : (Wi.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), h = Wi), this.curveType === "centripetal" || this.curveType === "chordal") {
      const p = this.curveType === "chordal" ? 0.5 : 0.25;
      let g = Math.pow(c.distanceToSquared(u), p), v = Math.pow(u.distanceToSquared(f), p), m = Math.pow(f.distanceToSquared(h), p);
      v < 1e-4 && (v = 1), g < 1e-4 && (g = v), m < 1e-4 && (m = v), Ls.initNonuniformCatmullRom(c.x, u.x, f.x, h.x, g, v, m), Is.initNonuniformCatmullRom(c.y, u.y, f.y, h.y, g, v, m), Ds.initNonuniformCatmullRom(c.z, u.z, f.z, h.z, g, v, m);
    } else this.curveType === "catmullrom" && (Ls.initCatmullRom(c.x, u.x, f.x, h.x, this.tension), Is.initCatmullRom(c.y, u.y, f.y, h.y, this.tension), Ds.initCatmullRom(c.z, u.z, f.z, h.z, this.tension));
    return n.set(
      Ls.calc(l),
      Is.calc(l),
      Ds.calc(l)
    ), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(s.clone());
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const s = this.points[e];
      t.points.push(s.toArray());
    }
    return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(new C().fromArray(s));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
}
function jr(i, t, e, n, s) {
  const r = (n - t) * 0.5, a = (s - e) * 0.5, o = i * i, l = i * o;
  return (2 * e - 2 * n + r + a) * l + (-3 * e + 3 * n - 2 * r - a) * o + r * i + e;
}
function Il(i, t) {
  const e = 1 - i;
  return e * e * t;
}
function Dl(i, t) {
  return 2 * (1 - i) * i * t;
}
function Ul(i, t) {
  return i * i * t;
}
function pi(i, t, e, n) {
  return Il(i, t) + Dl(i, e) + Ul(i, n);
}
function Nl(i, t) {
  const e = 1 - i;
  return e * e * e * t;
}
function Fl(i, t) {
  const e = 1 - i;
  return 3 * e * e * i * t;
}
function Ol(i, t) {
  return 3 * (1 - i) * i * i * t;
}
function Bl(i, t) {
  return i * i * i * t;
}
function mi(i, t, e, n, s) {
  return Nl(i, t) + Fl(i, e) + Ol(i, n) + Bl(i, s);
}
class co extends Ke {
  constructor(t = new ht(), e = new ht(), n = new ht(), s = new ht()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new ht()) {
    const n = e, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      mi(t, s.x, r.x, a.x, o.x),
      mi(t, s.y, r.y, a.y, o.y)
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
class kl extends Ke {
  constructor(t = new C(), e = new C(), n = new C(), s = new C()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new C()) {
    const n = e, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      mi(t, s.x, r.x, a.x, o.x),
      mi(t, s.y, r.y, a.y, o.y),
      mi(t, s.z, r.z, a.z, o.z)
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
class ho extends Ke {
  constructor(t = new ht(), e = new ht()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new ht()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new ht()) {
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
class zl extends Ke {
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
class uo extends Ke {
  constructor(t = new ht(), e = new ht(), n = new ht()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new ht()) {
    const n = e, s = this.v0, r = this.v1, a = this.v2;
    return n.set(
      pi(t, s.x, r.x, a.x),
      pi(t, s.y, r.y, a.y)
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
class Gl extends Ke {
  constructor(t = new C(), e = new C(), n = new C()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new C()) {
    const n = e, s = this.v0, r = this.v1, a = this.v2;
    return n.set(
      pi(t, s.x, r.x, a.x),
      pi(t, s.y, r.y, a.y),
      pi(t, s.z, r.z, a.z)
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
class fo extends Ke {
  constructor(t = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new ht()) {
    const n = e, s = this.points, r = (s.length - 1) * t, a = Math.floor(r), o = r - a, l = s[a === 0 ? a : a - 1], c = s[a], h = s[a > s.length - 2 ? s.length - 1 : a + 1], u = s[a > s.length - 3 ? s.length - 1 : a + 2];
    return n.set(
      jr(o, l.x, c.x, h.x, u.x),
      jr(o, l.y, c.y, h.y, u.y)
    ), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(s.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const s = this.points[e];
      t.points.push(s.toArray());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(new ht().fromArray(s));
    }
    return this;
  }
}
var Qr = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: Pl,
  CatmullRomCurve3: Ll,
  CubicBezierCurve: co,
  CubicBezierCurve3: kl,
  EllipseCurve: ur,
  LineCurve: ho,
  LineCurve3: zl,
  QuadraticBezierCurve: uo,
  QuadraticBezierCurve3: Gl,
  SplineCurve: fo
});
class Vl extends Ke {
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
      this.curves.push(new Qr[n](e, t));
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
    const n = t * this.getLength(), s = this.getCurveLengths();
    let r = 0;
    for (; r < s.length; ) {
      if (s[r] >= n) {
        const a = s[r] - n, o = this.curves[r], l = o.getLength(), c = l === 0 ? 0 : 1 - a / l;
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
    for (let n = 0, s = this.curves.length; n < s; n++)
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
    for (let s = 0, r = this.curves; s < r.length; s++) {
      const a = r[s], o = a.isEllipseCurve ? t * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? t * a.points.length : t, l = a.getPoints(o);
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
      const s = t.curves[e];
      this.curves.push(s.clone());
    }
    return this.autoClose = t.autoClose, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.autoClose = this.autoClose, t.curves = [];
    for (let e = 0, n = this.curves.length; e < n; e++) {
      const s = this.curves[e];
      t.curves.push(s.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      const s = t.curves[e];
      this.curves.push(new Qr[s.type]().fromJSON(s));
    }
    return this;
  }
}
class Hl extends Vl {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new ht(), t && this.setFromPoints(t);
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
    const n = new ho(this.currentPoint.clone(), new ht(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, s) {
    const r = new uo(
      this.currentPoint.clone(),
      new ht(t, e),
      new ht(n, s)
    );
    return this.curves.push(r), this.currentPoint.set(n, s), this;
  }
  bezierCurveTo(t, e, n, s, r, a) {
    const o = new co(
      this.currentPoint.clone(),
      new ht(t, e),
      new ht(n, s),
      new ht(r, a)
    );
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), n = new fo(e);
    return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
  }
  arc(t, e, n, s, r, a) {
    const o = this.currentPoint.x, l = this.currentPoint.y;
    return this.absarc(
      t + o,
      e + l,
      n,
      s,
      r,
      a
    ), this;
  }
  absarc(t, e, n, s, r, a) {
    return this.absellipse(t, e, n, n, s, r, a), this;
  }
  ellipse(t, e, n, s, r, a, o, l) {
    const c = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(t + c, e + h, n, s, r, a, o, l), this;
  }
  absellipse(t, e, n, s, r, a, o, l) {
    const c = new ur(t, e, n, s, r, a, o, l);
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
class fr extends qe {
  constructor(t = [new ht(0, -0.5), new ht(0.5, 0), new ht(0, 0.5)], e = 12, n = 0, s = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = {
      points: t,
      segments: e,
      phiStart: n,
      phiLength: s
    }, e = Math.floor(e), s = Nt(s, 0, Math.PI * 2);
    const r = [], a = [], o = [], l = [], c = [], h = 1 / e, u = new C(), f = new ht(), p = new C(), g = new C(), v = new C();
    let m = 0, d = 0;
    for (let T = 0; T <= t.length - 1; T++)
      switch (T) {
        case 0:
          m = t[T + 1].x - t[T].x, d = t[T + 1].y - t[T].y, p.x = d * 1, p.y = -m, p.z = d * 0, v.copy(p), p.normalize(), l.push(p.x, p.y, p.z);
          break;
        case t.length - 1:
          l.push(v.x, v.y, v.z);
          break;
        default:
          m = t[T + 1].x - t[T].x, d = t[T + 1].y - t[T].y, p.x = d * 1, p.y = -m, p.z = d * 0, g.copy(p), p.x += v.x, p.y += v.y, p.z += v.z, p.normalize(), l.push(p.x, p.y, p.z), v.copy(g);
      }
    for (let T = 0; T <= e; T++) {
      const E = n + T * h * s, y = Math.sin(E), A = Math.cos(E);
      for (let b = 0; b <= t.length - 1; b++) {
        u.x = t[b].x * y, u.y = t[b].y, u.z = t[b].x * A, a.push(u.x, u.y, u.z), f.x = T / e, f.y = b / (t.length - 1), o.push(f.x, f.y);
        const R = l[3 * b + 0] * y, P = l[3 * b + 1], _ = l[3 * b + 0] * A;
        c.push(R, P, _);
      }
    }
    for (let T = 0; T < e; T++)
      for (let E = 0; E < t.length - 1; E++) {
        const y = E + T * t.length, A = y, b = y + t.length, R = y + t.length + 1, P = y + 1;
        r.push(A, b, P), r.push(R, P, b);
      }
    this.setIndex(r), this.setAttribute("position", new ge(a, 3)), this.setAttribute("uv", new ge(o, 2)), this.setAttribute("normal", new ge(c, 3));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new fr(t.points, t.segments, t.phiStart, t.phiLength);
  }
}
class pr extends fr {
  constructor(t = 1, e = 1, n = 4, s = 8) {
    const r = new Hl();
    r.absarc(0, -e / 2, t, Math.PI * 1.5, 0), r.absarc(0, e / 2, t, 0, Math.PI * 0.5), super(r.getPoints(n), s), this.type = "CapsuleGeometry", this.parameters = {
      radius: t,
      length: e,
      capSegments: n,
      radialSegments: s
    };
  }
  static fromJSON(t) {
    return new pr(t.radius, t.length, t.capSegments, t.radialSegments);
  }
}
class Si extends qe {
  constructor(t = 1, e = 1, n = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: s
    };
    const r = t / 2, a = e / 2, o = Math.floor(n), l = Math.floor(s), c = o + 1, h = l + 1, u = t / o, f = e / l, p = [], g = [], v = [], m = [];
    for (let d = 0; d < h; d++) {
      const T = d * f - a;
      for (let E = 0; E < c; E++) {
        const y = E * u - r;
        g.push(y, -T, 0), v.push(0, 0, 1), m.push(E / o), m.push(1 - d / l);
      }
    }
    for (let d = 0; d < l; d++)
      for (let T = 0; T < o; T++) {
        const E = T + c * d, y = T + c * (d + 1), A = T + 1 + c * (d + 1), b = T + 1 + c * d;
        p.push(E, y, b), p.push(y, A, b);
      }
    this.setIndex(p), this.setAttribute("position", new ge(g, 3)), this.setAttribute("normal", new ge(v, 3)), this.setAttribute("uv", new ge(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Si(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
class po extends jn {
  constructor(t) {
    super(), this.isMeshLambertMaterial = !0, this.type = "MeshLambertMaterial", this.color = new Bt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Bt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new ht(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Xe(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
class Wl extends jn {
  constructor(t) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = 3200, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
  }
}
class Xl extends jn {
  constructor(t) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
  }
}
class mr extends pe {
  constructor(t, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new Bt(t), this.intensity = e;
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
const Us = /* @__PURE__ */ new Ot(), ta = /* @__PURE__ */ new C(), ea = /* @__PURE__ */ new C();
class mo {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new ht(512, 512), this.map = null, this.mapPass = null, this.matrix = new Ot(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new cr(), this._frameExtents = new ht(1, 1), this._viewportCount = 1, this._viewports = [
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
    ta.setFromMatrixPosition(t.matrixWorld), e.position.copy(ta), ea.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(ea), e.updateMatrixWorld(), Us.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Us), n.set(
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
    ), n.multiply(Us);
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
const na = /* @__PURE__ */ new Ot(), ci = /* @__PURE__ */ new C(), Ns = /* @__PURE__ */ new C();
class ql extends mo {
  constructor() {
    super(new Re(90, 1, 0.5, 500)), this.isPointLightShadow = !0, this._frameExtents = new ht(4, 2), this._viewportCount = 6, this._viewports = [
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
    const n = this.camera, s = this.matrix, r = t.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), ci.setFromMatrixPosition(t.matrixWorld), n.position.copy(ci), Ns.copy(n.position), Ns.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(Ns), n.updateMatrixWorld(), s.makeTranslation(-ci.x, -ci.y, -ci.z), na.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(na);
  }
}
class ia extends mr {
  constructor(t, e, n = 0, s = 2) {
    super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = s, this.shadow = new ql();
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
class go extends no {
  constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = s, this.near = r, this.far = a, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, s, r, a) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2;
    let r = n - t, a = n + t, o = s + e, l = s - e;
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
class Yl extends mo {
  constructor() {
    super(new go(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class _o extends mr {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(pe.DEFAULT_UP), this.updateMatrix(), this.target = new pe(), this.shadow = new Yl();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class vo extends mr {
  constructor(t, e) {
    super(t, e), this.isAmbientLight = !0, this.type = "AmbientLight";
  }
}
class $l extends Re {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}
const sa = /* @__PURE__ */ new Ot();
class Kl {
  constructor(t, e, n = 0, s = 1 / 0) {
    this.ray = new ir(t, e), this.near = n, this.far = s, this.camera = null, this.layers = new sr(), this.params = {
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
    return sa.identity().extractRotation(t.matrixWorld), this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(sa), this;
  }
  intersectObject(t, e = !0, n = []) {
    return Qs(t, this, n, e), n.sort(ra), n;
  }
  intersectObjects(t, e = !0, n = []) {
    for (let s = 0, r = t.length; s < r; s++)
      Qs(t[s], this, n, e);
    return n.sort(ra), n;
  }
}
function ra(i, t) {
  return i.distance - t.distance;
}
function Qs(i, t, e, n) {
  let s = !0;
  if (i.layers.test(t.layers) && i.raycast(t, e) === !1 && (s = !1), s === !0 && n === !0) {
    const r = i.children;
    for (let a = 0, o = r.length; a < o; a++)
      Qs(r[a], t, e, !0);
  }
}
function aa(i, t, e, n) {
  const s = Zl(n);
  switch (e) {
    // https://registry.khronos.org/OpenGL-Refpages/es3.0/html/glTexImage2D.xhtml
    case 1021:
      return i * t;
    case 1024:
      return i * t;
    case 1025:
      return i * t * 2;
    case 1028:
      return i * t / s.components * s.byteLength;
    case 1029:
      return i * t / s.components * s.byteLength;
    case 1030:
      return i * t * 2 / s.components * s.byteLength;
    case 1031:
      return i * t * 2 / s.components * s.byteLength;
    case 1022:
      return i * t * 3 / s.components * s.byteLength;
    case 1023:
      return i * t * 4 / s.components * s.byteLength;
    case 1033:
      return i * t * 4 / s.components * s.byteLength;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_s3tc_srgb/
    case 33776:
    case 33777:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case 33778:
    case 33779:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_pvrtc/
    case 35841:
    case 35843:
      return Math.max(i, 16) * Math.max(t, 8) / 4;
    case 35840:
    case 35842:
      return Math.max(i, 8) * Math.max(t, 8) / 2;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_etc/
    case 36196:
    case 37492:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case 37496:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_astc/
    case 37808:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case 37809:
      return Math.floor((i + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case 37810:
      return Math.floor((i + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case 37811:
      return Math.floor((i + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case 37812:
      return Math.floor((i + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case 37813:
      return Math.floor((i + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case 37814:
      return Math.floor((i + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case 37815:
      return Math.floor((i + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case 37816:
      return Math.floor((i + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case 37817:
      return Math.floor((i + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case 37818:
      return Math.floor((i + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case 37819:
      return Math.floor((i + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case 37820:
      return Math.floor((i + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case 37821:
      return Math.floor((i + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_bptc/
    case 36492:
    case 36494:
    case 36495:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_rgtc/
    case 36283:
    case 36284:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 8;
    case 36285:
    case 36286:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(
    `Unable to determine texture byte length for ${e} format.`
  );
}
function Zl(i) {
  switch (i) {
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
  throw new Error(`Unknown texture type ${i}.`);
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
function xo() {
  let i = null, t = !1, e = null, n = null;
  function s(r, a) {
    e(r, a), n = i.requestAnimationFrame(s);
  }
  return {
    start: function() {
      t !== !0 && e !== null && (n = i.requestAnimationFrame(s), t = !0);
    },
    stop: function() {
      i.cancelAnimationFrame(n), t = !1;
    },
    setAnimationLoop: function(r) {
      e = r;
    },
    setContext: function(r) {
      i = r;
    }
  };
}
function Jl(i) {
  const t = /* @__PURE__ */ new WeakMap();
  function e(o, l) {
    const c = o.array, h = o.usage, u = c.byteLength, f = i.createBuffer();
    i.bindBuffer(l, f), i.bufferData(l, c, h), o.onUploadCallback();
    let p;
    if (c instanceof Float32Array)
      p = i.FLOAT;
    else if (c instanceof Uint16Array)
      o.isFloat16BufferAttribute ? p = i.HALF_FLOAT : p = i.UNSIGNED_SHORT;
    else if (c instanceof Int16Array)
      p = i.SHORT;
    else if (c instanceof Uint32Array)
      p = i.UNSIGNED_INT;
    else if (c instanceof Int32Array)
      p = i.INT;
    else if (c instanceof Int8Array)
      p = i.BYTE;
    else if (c instanceof Uint8Array)
      p = i.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray)
      p = i.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return {
      buffer: f,
      type: p,
      bytesPerElement: c.BYTES_PER_ELEMENT,
      version: o.version,
      size: u
    };
  }
  function n(o, l, c) {
    const h = l.array, u = l.updateRanges;
    if (i.bindBuffer(c, o), u.length === 0)
      i.bufferSubData(c, 0, h);
    else {
      u.sort((p, g) => p.start - g.start);
      let f = 0;
      for (let p = 1; p < u.length; p++) {
        const g = u[f], v = u[p];
        v.start <= g.start + g.count + 1 ? g.count = Math.max(
          g.count,
          v.start + v.count - g.start
        ) : (++f, u[f] = v);
      }
      u.length = f + 1;
      for (let p = 0, g = u.length; p < g; p++) {
        const v = u[p];
        i.bufferSubData(
          c,
          v.start * h.BYTES_PER_ELEMENT,
          h,
          v.start,
          v.count
        );
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function s(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), t.get(o);
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    const l = t.get(o);
    l && (i.deleteBuffer(l.buffer), t.delete(o));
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
    get: s,
    remove: r,
    update: a
  };
}
var jl = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Ql = `#ifdef USE_ALPHAHASH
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
#endif`, tc = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, ec = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, nc = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, ic = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, sc = `#ifdef USE_AOMAP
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
#endif`, rc = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, ac = `#ifdef USE_BATCHING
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
#endif`, oc = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, lc = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, cc = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, hc = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, uc = `#ifdef USE_IRIDESCENCE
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
#endif`, dc = `#ifdef USE_BUMPMAP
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
#endif`, fc = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, pc = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, mc = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, gc = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, _c = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, vc = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, xc = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, Sc = `#if defined( USE_COLOR_ALPHA )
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
#endif`, Mc = `#define PI 3.141592653589793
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
} // validated`, yc = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, Ec = `vec3 transformedNormal = objectNormal;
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
#endif`, Tc = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, bc = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, wc = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Ac = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Rc = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Cc = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Pc = `#ifdef USE_ENVMAP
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
#endif`, Lc = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Ic = `#ifdef USE_ENVMAP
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
#endif`, Dc = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Uc = `#ifdef USE_ENVMAP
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
#endif`, Nc = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Fc = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, Oc = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Bc = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, kc = `#ifdef USE_GRADIENTMAP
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
}`, zc = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Gc = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Vc = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Hc = `uniform bool receiveShadow;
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
#endif`, Wc = `#ifdef USE_ENVMAP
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
#endif`, Xc = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, qc = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, Yc = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, $c = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Kc = `PhysicalMaterial material;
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
#endif`, Zc = `struct PhysicalMaterial {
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
}`, Jc = `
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
#endif`, jc = `#if defined( RE_IndirectDiffuse )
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
#endif`, Qc = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, th = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, eh = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, nh = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, ih = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, sh = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, rh = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, ah = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, oh = `#if defined( USE_POINTS_UV )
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
#endif`, lh = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, ch = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, hh = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, uh = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, dh = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, fh = `#ifdef USE_MORPHTARGETS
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
#endif`, ph = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, mh = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, gh = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, _h = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, vh = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, xh = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, Sh = `#ifdef USE_NORMALMAP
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
#endif`, Mh = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, yh = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Eh = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Th = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, bh = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, wh = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, Ah = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Rh = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Ch = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Ph = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Lh = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Ih = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Dh = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Uh = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Nh = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, Fh = `float getShadowMask() {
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
}`, Oh = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Bh = `#ifdef USE_SKINNING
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
#endif`, kh = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, zh = `#ifdef USE_SKINNING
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
#endif`, Gh = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Vh = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Hh = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Wh = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, Xh = `#ifdef USE_TRANSMISSION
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
#endif`, qh = `#ifdef USE_TRANSMISSION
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
#endif`, Yh = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, $h = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Kh = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Zh = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Jh = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, jh = `uniform sampler2D t2D;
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
}`, Qh = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, tu = `#ifdef ENVMAP_TYPE_CUBE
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
}`, eu = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, nu = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, iu = `#include <common>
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
}`, su = `#if DEPTH_PACKING == 3200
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
}`, ru = `#define DISTANCE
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
}`, au = `#define DISTANCE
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
}`, ou = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, lu = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, cu = `uniform float scale;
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
}`, hu = `uniform vec3 diffuse;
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
}`, uu = `#include <common>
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
}`, du = `uniform vec3 diffuse;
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
}`, fu = `#define LAMBERT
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
}`, pu = `#define LAMBERT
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
}`, mu = `#define MATCAP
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
}`, gu = `#define MATCAP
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
}`, _u = `#define NORMAL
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
}`, vu = `#define NORMAL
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
}`, xu = `#define PHONG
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
}`, Su = `#define PHONG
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
}`, Mu = `#define STANDARD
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
}`, yu = `#define STANDARD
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
}`, Eu = `#define TOON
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
}`, Tu = `#define TOON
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
}`, bu = `uniform float size;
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
}`, wu = `uniform vec3 diffuse;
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
}`, Au = `#include <common>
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
}`, Ru = `uniform vec3 color;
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
}`, Cu = `uniform float rotation;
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
}`, Pu = `uniform vec3 diffuse;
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
}`, Dt = {
  alphahash_fragment: jl,
  alphahash_pars_fragment: Ql,
  alphamap_fragment: tc,
  alphamap_pars_fragment: ec,
  alphatest_fragment: nc,
  alphatest_pars_fragment: ic,
  aomap_fragment: sc,
  aomap_pars_fragment: rc,
  batching_pars_vertex: ac,
  batching_vertex: oc,
  begin_vertex: lc,
  beginnormal_vertex: cc,
  bsdfs: hc,
  iridescence_fragment: uc,
  bumpmap_pars_fragment: dc,
  clipping_planes_fragment: fc,
  clipping_planes_pars_fragment: pc,
  clipping_planes_pars_vertex: mc,
  clipping_planes_vertex: gc,
  color_fragment: _c,
  color_pars_fragment: vc,
  color_pars_vertex: xc,
  color_vertex: Sc,
  common: Mc,
  cube_uv_reflection_fragment: yc,
  defaultnormal_vertex: Ec,
  displacementmap_pars_vertex: Tc,
  displacementmap_vertex: bc,
  emissivemap_fragment: wc,
  emissivemap_pars_fragment: Ac,
  colorspace_fragment: Rc,
  colorspace_pars_fragment: Cc,
  envmap_fragment: Pc,
  envmap_common_pars_fragment: Lc,
  envmap_pars_fragment: Ic,
  envmap_pars_vertex: Dc,
  envmap_physical_pars_fragment: Wc,
  envmap_vertex: Uc,
  fog_vertex: Nc,
  fog_pars_vertex: Fc,
  fog_fragment: Oc,
  fog_pars_fragment: Bc,
  gradientmap_pars_fragment: kc,
  lightmap_pars_fragment: zc,
  lights_lambert_fragment: Gc,
  lights_lambert_pars_fragment: Vc,
  lights_pars_begin: Hc,
  lights_toon_fragment: Xc,
  lights_toon_pars_fragment: qc,
  lights_phong_fragment: Yc,
  lights_phong_pars_fragment: $c,
  lights_physical_fragment: Kc,
  lights_physical_pars_fragment: Zc,
  lights_fragment_begin: Jc,
  lights_fragment_maps: jc,
  lights_fragment_end: Qc,
  logdepthbuf_fragment: th,
  logdepthbuf_pars_fragment: eh,
  logdepthbuf_pars_vertex: nh,
  logdepthbuf_vertex: ih,
  map_fragment: sh,
  map_pars_fragment: rh,
  map_particle_fragment: ah,
  map_particle_pars_fragment: oh,
  metalnessmap_fragment: lh,
  metalnessmap_pars_fragment: ch,
  morphinstance_vertex: hh,
  morphcolor_vertex: uh,
  morphnormal_vertex: dh,
  morphtarget_pars_vertex: fh,
  morphtarget_vertex: ph,
  normal_fragment_begin: mh,
  normal_fragment_maps: gh,
  normal_pars_fragment: _h,
  normal_pars_vertex: vh,
  normal_vertex: xh,
  normalmap_pars_fragment: Sh,
  clearcoat_normal_fragment_begin: Mh,
  clearcoat_normal_fragment_maps: yh,
  clearcoat_pars_fragment: Eh,
  iridescence_pars_fragment: Th,
  opaque_fragment: bh,
  packing: wh,
  premultiplied_alpha_fragment: Ah,
  project_vertex: Rh,
  dithering_fragment: Ch,
  dithering_pars_fragment: Ph,
  roughnessmap_fragment: Lh,
  roughnessmap_pars_fragment: Ih,
  shadowmap_pars_fragment: Dh,
  shadowmap_pars_vertex: Uh,
  shadowmap_vertex: Nh,
  shadowmask_pars_fragment: Fh,
  skinbase_vertex: Oh,
  skinning_pars_vertex: Bh,
  skinning_vertex: kh,
  skinnormal_vertex: zh,
  specularmap_fragment: Gh,
  specularmap_pars_fragment: Vh,
  tonemapping_fragment: Hh,
  tonemapping_pars_fragment: Wh,
  transmission_fragment: Xh,
  transmission_pars_fragment: qh,
  uv_pars_fragment: Yh,
  uv_pars_vertex: $h,
  uv_vertex: Kh,
  worldpos_vertex: Zh,
  background_vert: Jh,
  background_frag: jh,
  backgroundCube_vert: Qh,
  backgroundCube_frag: tu,
  cube_vert: eu,
  cube_frag: nu,
  depth_vert: iu,
  depth_frag: su,
  distanceRGBA_vert: ru,
  distanceRGBA_frag: au,
  equirect_vert: ou,
  equirect_frag: lu,
  linedashed_vert: cu,
  linedashed_frag: hu,
  meshbasic_vert: uu,
  meshbasic_frag: du,
  meshlambert_vert: fu,
  meshlambert_frag: pu,
  meshmatcap_vert: mu,
  meshmatcap_frag: gu,
  meshnormal_vert: _u,
  meshnormal_frag: vu,
  meshphong_vert: xu,
  meshphong_frag: Su,
  meshphysical_vert: Mu,
  meshphysical_frag: yu,
  meshtoon_vert: Eu,
  meshtoon_frag: Tu,
  points_vert: bu,
  points_frag: wu,
  shadow_vert: Au,
  shadow_frag: Ru,
  sprite_vert: Cu,
  sprite_frag: Pu
}, st = {
  common: {
    diffuse: { value: /* @__PURE__ */ new Bt(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Lt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Lt() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new Lt() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new Lt() },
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
    aoMapTransform: { value: /* @__PURE__ */ new Lt() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new Lt() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new Lt() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new Lt() },
    normalScale: { value: /* @__PURE__ */ new ht(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new Lt() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new Lt() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new Lt() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new Lt() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new Bt(16777215) }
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
    diffuse: { value: /* @__PURE__ */ new Bt(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Lt() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new Lt() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new Bt(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new ht(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Lt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Lt() },
    alphaTest: { value: 0 }
  }
}, Ye = {
  basic: {
    uniforms: /* @__PURE__ */ be([
      st.common,
      st.specularmap,
      st.envmap,
      st.aomap,
      st.lightmap,
      st.fog
    ]),
    vertexShader: Dt.meshbasic_vert,
    fragmentShader: Dt.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ be([
      st.common,
      st.specularmap,
      st.envmap,
      st.aomap,
      st.lightmap,
      st.emissivemap,
      st.bumpmap,
      st.normalmap,
      st.displacementmap,
      st.fog,
      st.lights,
      {
        emissive: { value: /* @__PURE__ */ new Bt(0) }
      }
    ]),
    vertexShader: Dt.meshlambert_vert,
    fragmentShader: Dt.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ be([
      st.common,
      st.specularmap,
      st.envmap,
      st.aomap,
      st.lightmap,
      st.emissivemap,
      st.bumpmap,
      st.normalmap,
      st.displacementmap,
      st.fog,
      st.lights,
      {
        emissive: { value: /* @__PURE__ */ new Bt(0) },
        specular: { value: /* @__PURE__ */ new Bt(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: Dt.meshphong_vert,
    fragmentShader: Dt.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ be([
      st.common,
      st.envmap,
      st.aomap,
      st.lightmap,
      st.emissivemap,
      st.bumpmap,
      st.normalmap,
      st.displacementmap,
      st.roughnessmap,
      st.metalnessmap,
      st.fog,
      st.lights,
      {
        emissive: { value: /* @__PURE__ */ new Bt(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Dt.meshphysical_vert,
    fragmentShader: Dt.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ be([
      st.common,
      st.aomap,
      st.lightmap,
      st.emissivemap,
      st.bumpmap,
      st.normalmap,
      st.displacementmap,
      st.gradientmap,
      st.fog,
      st.lights,
      {
        emissive: { value: /* @__PURE__ */ new Bt(0) }
      }
    ]),
    vertexShader: Dt.meshtoon_vert,
    fragmentShader: Dt.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ be([
      st.common,
      st.bumpmap,
      st.normalmap,
      st.displacementmap,
      st.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: Dt.meshmatcap_vert,
    fragmentShader: Dt.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ be([
      st.points,
      st.fog
    ]),
    vertexShader: Dt.points_vert,
    fragmentShader: Dt.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ be([
      st.common,
      st.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: Dt.linedashed_vert,
    fragmentShader: Dt.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ be([
      st.common,
      st.displacementmap
    ]),
    vertexShader: Dt.depth_vert,
    fragmentShader: Dt.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ be([
      st.common,
      st.bumpmap,
      st.normalmap,
      st.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Dt.meshnormal_vert,
    fragmentShader: Dt.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ be([
      st.sprite,
      st.fog
    ]),
    vertexShader: Dt.sprite_vert,
    fragmentShader: Dt.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new Lt() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: Dt.background_vert,
    fragmentShader: Dt.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new Lt() }
    },
    vertexShader: Dt.backgroundCube_vert,
    fragmentShader: Dt.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: Dt.cube_vert,
    fragmentShader: Dt.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: Dt.equirect_vert,
    fragmentShader: Dt.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ be([
      st.common,
      st.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new C() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: Dt.distanceRGBA_vert,
    fragmentShader: Dt.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ be([
      st.lights,
      st.fog,
      {
        color: { value: /* @__PURE__ */ new Bt(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Dt.shadow_vert,
    fragmentShader: Dt.shadow_frag
  }
};
Ye.physical = {
  uniforms: /* @__PURE__ */ be([
    Ye.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new Lt() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Lt() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new ht(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Lt() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new Lt() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Lt() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new Bt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new Lt() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Lt() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new Lt() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new ht() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new Lt() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new Bt(0) },
      specularColor: { value: /* @__PURE__ */ new Bt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new Lt() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new Lt() },
      anisotropyVector: { value: /* @__PURE__ */ new ht() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new Lt() }
    }
  ]),
  vertexShader: Dt.meshphysical_vert,
  fragmentShader: Dt.meshphysical_frag
};
const Xi = { r: 0, b: 0, g: 0 }, xn = /* @__PURE__ */ new Xe(), Lu = /* @__PURE__ */ new Ot();
function Iu(i, t, e, n, s, r, a) {
  const o = new Bt(0);
  let l = r === !0 ? 0 : 1, c, h, u = null, f = 0, p = null;
  function g(E) {
    let y = E.isScene === !0 ? E.background : null;
    return y && y.isTexture && (y = (E.backgroundBlurriness > 0 ? e : t).get(y)), y;
  }
  function v(E) {
    let y = !1;
    const A = g(E);
    A === null ? d(o, l) : A && A.isColor && (d(A, 1), y = !0);
    const b = i.xr.getEnvironmentBlendMode();
    b === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : b === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (i.autoClear || y) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function m(E, y) {
    const A = g(y);
    A && (A.isCubeTexture || A.mapping === 306) ? (h === void 0 && (h = new Me(
      new Qn(1, 1, 1),
      new sn({
        name: "BackgroundCubeMaterial",
        uniforms: Zn(Ye.backgroundCube.uniforms),
        vertexShader: Ye.backgroundCube.vertexShader,
        fragmentShader: Ye.backgroundCube.fragmentShader,
        side: 1,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(b, R, P) {
      this.matrixWorld.copyPosition(P.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), s.update(h)), xn.copy(y.backgroundRotation), xn.x *= -1, xn.y *= -1, xn.z *= -1, A.isCubeTexture && A.isRenderTargetTexture === !1 && (xn.y *= -1, xn.z *= -1), h.material.uniforms.envMap.value = A, h.material.uniforms.flipEnvMap.value = A.isCubeTexture && A.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = y.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lu.makeRotationFromEuler(xn)), h.material.toneMapped = Yt.getTransfer(A.colorSpace) !== Qt, (u !== A || f !== A.version || p !== i.toneMapping) && (h.material.needsUpdate = !0, u = A, f = A.version, p = i.toneMapping), h.layers.enableAll(), E.unshift(h, h.geometry, h.material, 0, 0, null)) : A && A.isTexture && (c === void 0 && (c = new Me(
      new Si(2, 2),
      new sn({
        name: "BackgroundMaterial",
        uniforms: Zn(Ye.background.uniforms),
        vertexShader: Ye.background.vertexShader,
        fragmentShader: Ye.background.fragmentShader,
        side: 0,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), s.update(c)), c.material.uniforms.t2D.value = A, c.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, c.material.toneMapped = Yt.getTransfer(A.colorSpace) !== Qt, A.matrixAutoUpdate === !0 && A.updateMatrix(), c.material.uniforms.uvTransform.value.copy(A.matrix), (u !== A || f !== A.version || p !== i.toneMapping) && (c.material.needsUpdate = !0, u = A, f = A.version, p = i.toneMapping), c.layers.enableAll(), E.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function d(E, y) {
    E.getRGB(Xi, eo(i)), n.buffers.color.setClear(Xi.r, Xi.g, Xi.b, y, a);
  }
  function T() {
    h !== void 0 && (h.geometry.dispose(), h.material.dispose()), c !== void 0 && (c.geometry.dispose(), c.material.dispose());
  }
  return {
    getClearColor: function() {
      return o;
    },
    setClearColor: function(E, y = 1) {
      o.set(E), l = y, d(o, l);
    },
    getClearAlpha: function() {
      return l;
    },
    setClearAlpha: function(E) {
      l = E, d(o, l);
    },
    render: v,
    addToRenderList: m,
    dispose: T
  };
}
function Du(i, t) {
  const e = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, s = f(null);
  let r = s, a = !1;
  function o(S, L, O, F, H) {
    let X = !1;
    const k = u(F, O, L);
    r !== k && (r = k, c(r.object)), X = p(S, F, O, H), X && g(S, F, O, H), H !== null && t.update(H, i.ELEMENT_ARRAY_BUFFER), (X || a) && (a = !1, y(S, L, O, F), H !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(H).buffer));
  }
  function l() {
    return i.createVertexArray();
  }
  function c(S) {
    return i.bindVertexArray(S);
  }
  function h(S) {
    return i.deleteVertexArray(S);
  }
  function u(S, L, O) {
    const F = O.wireframe === !0;
    let H = n[S.id];
    H === void 0 && (H = {}, n[S.id] = H);
    let X = H[L.id];
    X === void 0 && (X = {}, H[L.id] = X);
    let k = X[F];
    return k === void 0 && (k = f(l()), X[F] = k), k;
  }
  function f(S) {
    const L = [], O = [], F = [];
    for (let H = 0; H < e; H++)
      L[H] = 0, O[H] = 0, F[H] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: L,
      enabledAttributes: O,
      attributeDivisors: F,
      object: S,
      attributes: {},
      index: null
    };
  }
  function p(S, L, O, F) {
    const H = r.attributes, X = L.attributes;
    let k = 0;
    const $ = O.getAttributes();
    for (const G in $)
      if ($[G].location >= 0) {
        const j = H[G];
        let _t = X[G];
        if (_t === void 0 && (G === "instanceMatrix" && S.instanceMatrix && (_t = S.instanceMatrix), G === "instanceColor" && S.instanceColor && (_t = S.instanceColor)), j === void 0 || j.attribute !== _t || _t && j.data !== _t.data) return !0;
        k++;
      }
    return r.attributesNum !== k || r.index !== F;
  }
  function g(S, L, O, F) {
    const H = {}, X = L.attributes;
    let k = 0;
    const $ = O.getAttributes();
    for (const G in $)
      if ($[G].location >= 0) {
        let j = X[G];
        j === void 0 && (G === "instanceMatrix" && S.instanceMatrix && (j = S.instanceMatrix), G === "instanceColor" && S.instanceColor && (j = S.instanceColor));
        const _t = {};
        _t.attribute = j, j && j.data && (_t.data = j.data), H[G] = _t, k++;
      }
    r.attributes = H, r.attributesNum = k, r.index = F;
  }
  function v() {
    const S = r.newAttributes;
    for (let L = 0, O = S.length; L < O; L++)
      S[L] = 0;
  }
  function m(S) {
    d(S, 0);
  }
  function d(S, L) {
    const O = r.newAttributes, F = r.enabledAttributes, H = r.attributeDivisors;
    O[S] = 1, F[S] === 0 && (i.enableVertexAttribArray(S), F[S] = 1), H[S] !== L && (i.vertexAttribDivisor(S, L), H[S] = L);
  }
  function T() {
    const S = r.newAttributes, L = r.enabledAttributes;
    for (let O = 0, F = L.length; O < F; O++)
      L[O] !== S[O] && (i.disableVertexAttribArray(O), L[O] = 0);
  }
  function E(S, L, O, F, H, X, k) {
    k === !0 ? i.vertexAttribIPointer(S, L, O, H, X) : i.vertexAttribPointer(S, L, O, F, H, X);
  }
  function y(S, L, O, F) {
    v();
    const H = F.attributes, X = O.getAttributes(), k = L.defaultAttributeValues;
    for (const $ in X) {
      const G = X[$];
      if (G.location >= 0) {
        let nt = H[$];
        if (nt === void 0 && ($ === "instanceMatrix" && S.instanceMatrix && (nt = S.instanceMatrix), $ === "instanceColor" && S.instanceColor && (nt = S.instanceColor)), nt !== void 0) {
          const j = nt.normalized, _t = nt.itemSize, Rt = t.get(nt);
          if (Rt === void 0) continue;
          const Xt = Rt.buffer, q = Rt.type, et = Rt.bytesPerElement, gt = q === i.INT || q === i.UNSIGNED_INT || nt.gpuType === 1013;
          if (nt.isInterleavedBufferAttribute) {
            const it = nt.data, Mt = it.stride, bt = nt.offset;
            if (it.isInstancedInterleavedBuffer) {
              for (let Ut = 0; Ut < G.locationSize; Ut++)
                d(G.location + Ut, it.meshPerAttribute);
              S.isInstancedMesh !== !0 && F._maxInstanceCount === void 0 && (F._maxInstanceCount = it.meshPerAttribute * it.count);
            } else
              for (let Ut = 0; Ut < G.locationSize; Ut++)
                m(G.location + Ut);
            i.bindBuffer(i.ARRAY_BUFFER, Xt);
            for (let Ut = 0; Ut < G.locationSize; Ut++)
              E(
                G.location + Ut,
                _t / G.locationSize,
                q,
                j,
                Mt * et,
                (bt + _t / G.locationSize * Ut) * et,
                gt
              );
          } else {
            if (nt.isInstancedBufferAttribute) {
              for (let it = 0; it < G.locationSize; it++)
                d(G.location + it, nt.meshPerAttribute);
              S.isInstancedMesh !== !0 && F._maxInstanceCount === void 0 && (F._maxInstanceCount = nt.meshPerAttribute * nt.count);
            } else
              for (let it = 0; it < G.locationSize; it++)
                m(G.location + it);
            i.bindBuffer(i.ARRAY_BUFFER, Xt);
            for (let it = 0; it < G.locationSize; it++)
              E(
                G.location + it,
                _t / G.locationSize,
                q,
                j,
                _t * et,
                _t / G.locationSize * it * et,
                gt
              );
          }
        } else if (k !== void 0) {
          const j = k[$];
          if (j !== void 0)
            switch (j.length) {
              case 2:
                i.vertexAttrib2fv(G.location, j);
                break;
              case 3:
                i.vertexAttrib3fv(G.location, j);
                break;
              case 4:
                i.vertexAttrib4fv(G.location, j);
                break;
              default:
                i.vertexAttrib1fv(G.location, j);
            }
        }
      }
    }
    T();
  }
  function A() {
    P();
    for (const S in n) {
      const L = n[S];
      for (const O in L) {
        const F = L[O];
        for (const H in F)
          h(F[H].object), delete F[H];
        delete L[O];
      }
      delete n[S];
    }
  }
  function b(S) {
    if (n[S.id] === void 0) return;
    const L = n[S.id];
    for (const O in L) {
      const F = L[O];
      for (const H in F)
        h(F[H].object), delete F[H];
      delete L[O];
    }
    delete n[S.id];
  }
  function R(S) {
    for (const L in n) {
      const O = n[L];
      if (O[S.id] === void 0) continue;
      const F = O[S.id];
      for (const H in F)
        h(F[H].object), delete F[H];
      delete O[S.id];
    }
  }
  function P() {
    _(), a = !0, r !== s && (r = s, c(r.object));
  }
  function _() {
    s.geometry = null, s.program = null, s.wireframe = !1;
  }
  return {
    setup: o,
    reset: P,
    resetDefaultState: _,
    dispose: A,
    releaseStatesOfGeometry: b,
    releaseStatesOfProgram: R,
    initAttributes: v,
    enableAttribute: m,
    disableUnusedAttributes: T
  };
}
function Uu(i, t, e) {
  let n;
  function s(c) {
    n = c;
  }
  function r(c, h) {
    i.drawArrays(n, c, h), e.update(h, n, 1);
  }
  function a(c, h, u) {
    u !== 0 && (i.drawArraysInstanced(n, c, h, u), e.update(h, n, u));
  }
  function o(c, h, u) {
    if (u === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, u);
    let p = 0;
    for (let g = 0; g < u; g++)
      p += h[g];
    e.update(p, n, 1);
  }
  function l(c, h, u, f) {
    if (u === 0) return;
    const p = t.get("WEBGL_multi_draw");
    if (p === null)
      for (let g = 0; g < c.length; g++)
        a(c[g], h[g], f[g]);
    else {
      p.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, f, 0, u);
      let g = 0;
      for (let v = 0; v < u; v++)
        g += h[v] * f[v];
      e.update(g, n, 1);
    }
  }
  this.setMode = s, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = l;
}
function Nu(i, t, e, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const R = t.get("EXT_texture_filter_anisotropic");
      s = i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      s = 0;
    return s;
  }
  function a(R) {
    return !(R !== 1023 && n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(R) {
    const P = R === 1016 && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(R !== 1009 && n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    R !== 1015 && !P);
  }
  function l(R) {
    if (R === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0)
        return "highp";
      R = "mediump";
    }
    return R === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = e.precision !== void 0 ? e.precision : "highp";
  const h = l(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  const u = e.logarithmicDepthBuffer === !0, f = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), p = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), g = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), v = i.getParameter(i.MAX_TEXTURE_SIZE), m = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), d = i.getParameter(i.MAX_VERTEX_ATTRIBS), T = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), E = i.getParameter(i.MAX_VARYING_VECTORS), y = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), A = g > 0, b = i.getParameter(i.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: r,
    getMaxPrecision: l,
    textureFormatReadable: a,
    textureTypeReadable: o,
    precision: c,
    logarithmicDepthBuffer: u,
    reverseDepthBuffer: f,
    maxTextures: p,
    maxVertexTextures: g,
    maxTextureSize: v,
    maxCubemapSize: m,
    maxAttributes: d,
    maxVertexUniforms: T,
    maxVaryings: E,
    maxFragmentUniforms: y,
    vertexTextures: A,
    maxSamples: b
  };
}
function Fu(i) {
  const t = this;
  let e = null, n = 0, s = !1, r = !1;
  const a = new Mn(), o = new Lt(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, f) {
    const p = u.length !== 0 || f || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || s;
    return s = f, n = u.length, p;
  }, this.beginShadows = function() {
    r = !0, h(null);
  }, this.endShadows = function() {
    r = !1;
  }, this.setGlobalState = function(u, f) {
    e = h(u, f, 0);
  }, this.setState = function(u, f, p) {
    const g = u.clippingPlanes, v = u.clipIntersection, m = u.clipShadows, d = i.get(u);
    if (!s || g === null || g.length === 0 || r && !m)
      r ? h(null) : c();
    else {
      const T = r ? 0 : n, E = T * 4;
      let y = d.clippingState || null;
      l.value = y, y = h(g, f, E, p);
      for (let A = 0; A !== E; ++A)
        y[A] = e[A];
      d.clippingState = y, this.numIntersection = v ? this.numPlanes : 0, this.numPlanes += T;
    }
  };
  function c() {
    l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, f, p, g) {
    const v = u !== null ? u.length : 0;
    let m = null;
    if (v !== 0) {
      if (m = l.value, g !== !0 || m === null) {
        const d = p + v * 4, T = f.matrixWorldInverse;
        o.getNormalMatrix(T), (m === null || m.length < d) && (m = new Float32Array(d));
        for (let E = 0, y = p; E !== v; ++E, y += 4)
          a.copy(u[E]).applyMatrix4(T, o), a.normal.toArray(m, y), m[y + 3] = a.constant;
      }
      l.value = m, l.needsUpdate = !0;
    }
    return t.numPlanes = v, t.numIntersection = 0, m;
  }
}
function Ou(i) {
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
            const c = new El(l.height);
            return c.fromEquirectangularTexture(i, a), t.set(a, c), a.addEventListener("dispose", s), e(c.texture, a.mapping);
          } else
            return null;
        }
    }
    return a;
  }
  function s(a) {
    const o = a.target;
    o.removeEventListener("dispose", s);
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
const Yn = 4, oa = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], En = 20, Fs = /* @__PURE__ */ new go(), la = /* @__PURE__ */ new Bt();
let Os = null, Bs = 0, ks = 0, zs = !1;
const yn = (1 + Math.sqrt(5)) / 2, Hn = 1 / yn, ca = [
  /* @__PURE__ */ new C(-yn, Hn, 0),
  /* @__PURE__ */ new C(yn, Hn, 0),
  /* @__PURE__ */ new C(-Hn, 0, yn),
  /* @__PURE__ */ new C(Hn, 0, yn),
  /* @__PURE__ */ new C(0, yn, -Hn),
  /* @__PURE__ */ new C(0, yn, Hn),
  /* @__PURE__ */ new C(-1, 1, -1),
  /* @__PURE__ */ new C(1, 1, -1),
  /* @__PURE__ */ new C(-1, 1, 1),
  /* @__PURE__ */ new C(1, 1, 1)
];
class ha {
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
  fromScene(t, e = 0, n = 0.1, s = 100) {
    Os = this._renderer.getRenderTarget(), Bs = this._renderer.getActiveCubeFace(), ks = this._renderer.getActiveMipmapLevel(), zs = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
    const r = this._allocateTargets();
    return r.depthBuffer = !0, this._sceneToCubeUV(t, n, s, r), e > 0 && this._blur(r, 0, 0, e), this._applyPMREM(r), this._cleanup(r), r;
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
    this._cubemapMaterial === null && (this._cubemapMaterial = fa(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = da(), this._compileMaterial(this._equirectMaterial));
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
    this._renderer.setRenderTarget(Os, Bs, ks), this._renderer.xr.enabled = zs, t.scissorTest = !1, qi(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === 301 || t.mapping === 302 ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), Os = this._renderer.getRenderTarget(), Bs = this._renderer.getActiveCubeFace(), ks = this._renderer.getActiveMipmapLevel(), zs = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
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
      colorSpace: Kn,
      depthBuffer: !1
    }, s = ua(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = ua(t, e, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = Bu(r)), this._blurMaterial = ku(r, t, e);
    }
    return s;
  }
  _compileMaterial(t) {
    const e = new Me(this._lodPlanes[0], t);
    this._renderer.compile(e, Fs);
  }
  _sceneToCubeUV(t, e, n, s) {
    const o = new Re(90, 1, e, n), l = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, f = h.toneMapping;
    h.getClearColor(la), h.toneMapping = 0, h.autoClear = !1;
    const p = new xi({
      name: "PMREM.Background",
      side: 1,
      depthWrite: !1,
      depthTest: !1
    }), g = new Me(new Qn(), p);
    let v = !1;
    const m = t.background;
    m ? m.isColor && (p.color.copy(m), t.background = null, v = !0) : (p.color.copy(la), v = !0);
    for (let d = 0; d < 6; d++) {
      const T = d % 3;
      T === 0 ? (o.up.set(0, l[d], 0), o.lookAt(c[d], 0, 0)) : T === 1 ? (o.up.set(0, 0, l[d]), o.lookAt(0, c[d], 0)) : (o.up.set(0, l[d], 0), o.lookAt(0, 0, c[d]));
      const E = this._cubeSize;
      qi(s, T * E, d > 2 ? E : 0, E, E), h.setRenderTarget(s), v && h.render(g, o), h.render(t, o);
    }
    g.geometry.dispose(), g.material.dispose(), h.toneMapping = f, h.autoClear = u, t.background = m;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, s = t.mapping === 301 || t.mapping === 302;
    s ? (this._cubemapMaterial === null && (this._cubemapMaterial = fa()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = da());
    const r = s ? this._cubemapMaterial : this._equirectMaterial, a = new Me(this._lodPlanes[0], r), o = r.uniforms;
    o.envMap.value = t;
    const l = this._cubeSize;
    qi(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(a, Fs);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    const s = this._lodPlanes.length;
    for (let r = 1; r < s; r++) {
      const a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = ca[(s - r - 1) % ca.length];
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
  _blur(t, e, n, s, r) {
    const a = this._pingPongRenderTarget;
    this._halfBlur(
      t,
      a,
      e,
      n,
      s,
      "latitudinal",
      r
    ), this._halfBlur(
      a,
      t,
      n,
      n,
      s,
      "longitudinal",
      r
    );
  }
  _halfBlur(t, e, n, s, r, a, o) {
    const l = this._renderer, c = this._blurMaterial;
    a !== "latitudinal" && a !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const h = 3, u = new Me(this._lodPlanes[s], c), f = c.uniforms, p = this._sizeLods[n] - 1, g = isFinite(r) ? Math.PI / (2 * p) : 2 * Math.PI / (2 * En - 1), v = r / g, m = isFinite(r) ? 1 + Math.floor(h * v) : En;
    m > En && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${En}`);
    const d = [];
    let T = 0;
    for (let R = 0; R < En; ++R) {
      const P = R / v, _ = Math.exp(-P * P / 2);
      d.push(_), R === 0 ? T += _ : R < m && (T += 2 * _);
    }
    for (let R = 0; R < d.length; R++)
      d[R] = d[R] / T;
    f.envMap.value = t.texture, f.samples.value = m, f.weights.value = d, f.latitudinal.value = a === "latitudinal", o && (f.poleAxis.value = o);
    const { _lodMax: E } = this;
    f.dTheta.value = g, f.mipInt.value = E - n;
    const y = this._sizeLods[s], A = 3 * y * (s > E - Yn ? s - E + Yn : 0), b = 4 * (this._cubeSize - y);
    qi(e, A, b, 3 * y, 2 * y), l.setRenderTarget(e), l.render(u, Fs);
  }
}
function Bu(i) {
  const t = [], e = [], n = [];
  let s = i;
  const r = i - Yn + 1 + oa.length;
  for (let a = 0; a < r; a++) {
    const o = Math.pow(2, s);
    e.push(o);
    let l = 1 / o;
    a > i - Yn ? l = oa[a - i + Yn - 1] : a === 0 && (l = 0), n.push(l);
    const c = 1 / (o - 2), h = -c, u = 1 + c, f = [h, h, u, h, u, u, h, h, u, u, h, u], p = 6, g = 6, v = 3, m = 2, d = 1, T = new Float32Array(v * g * p), E = new Float32Array(m * g * p), y = new Float32Array(d * g * p);
    for (let b = 0; b < p; b++) {
      const R = b % 3 * 2 / 3 - 1, P = b > 2 ? 0 : -1, _ = [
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
      T.set(_, v * g * b), E.set(f, m * g * b);
      const S = [b, b, b, b, b, b];
      y.set(S, d * g * b);
    }
    const A = new qe();
    A.setAttribute("position", new We(T, v)), A.setAttribute("uv", new We(E, m)), A.setAttribute("faceIndex", new We(y, d)), t.push(A), s > Yn && s--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function ua(i, t, e) {
  const n = new Tn(i, t, e);
  return n.texture.mapping = 306, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function qi(i, t, e, n, s) {
  i.viewport.set(t, e, n, s), i.scissor.set(t, e, n, s);
}
function ku(i, t, e) {
  const n = new Float32Array(En), s = new C(0, 1, 0);
  return new sn({
    name: "SphericalGaussianBlur",
    defines: {
      n: En,
      CUBEUV_TEXEL_WIDTH: 1 / t,
      CUBEUV_TEXEL_HEIGHT: 1 / e,
      CUBEUV_MAX_MIP: `${i}.0`
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: s }
    },
    vertexShader: gr(),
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
function da() {
  return new sn({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: gr(),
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
function fa() {
  return new sn({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: gr(),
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
function gr() {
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
function zu(i) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(o) {
    if (o && o.isTexture) {
      const l = o.mapping, c = l === 303 || l === 304, h = l === 301 || l === 302;
      if (c || h) {
        let u = t.get(o);
        const f = u !== void 0 ? u.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== f)
          return e === null && (e = new ha(i)), u = c ? e.fromEquirectangular(o, u) : e.fromCubemap(o, u), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), u.texture;
        if (u !== void 0)
          return u.texture;
        {
          const p = o.image;
          return c && p && p.height > 0 || h && p && s(p) ? (e === null && (e = new ha(i)), u = c ? e.fromEquirectangular(o) : e.fromCubemap(o), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), o.addEventListener("dispose", r), u.texture) : null;
        }
      }
    }
    return o;
  }
  function s(o) {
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
function Gu(i) {
  const t = {};
  function e(n) {
    if (t[n] !== void 0)
      return t[n];
    let s;
    switch (n) {
      case "WEBGL_depth_texture":
        s = i.getExtension("WEBGL_depth_texture") || i.getExtension("MOZ_WEBGL_depth_texture") || i.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s = i.getExtension("EXT_texture_filter_anisotropic") || i.getExtension("MOZ_EXT_texture_filter_anisotropic") || i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s = i.getExtension("WEBGL_compressed_texture_s3tc") || i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s = i.getExtension("WEBGL_compressed_texture_pvrtc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = i.getExtension(n);
    }
    return t[n] = s, s;
  }
  return {
    has: function(n) {
      return e(n) !== null;
    },
    init: function() {
      e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"), e("WEBGL_render_shared_exponent");
    },
    get: function(n) {
      const s = e(n);
      return s === null && qn("THREE.WebGLRenderer: " + n + " extension not supported."), s;
    }
  };
}
function Vu(i, t, e, n) {
  const s = {}, r = /* @__PURE__ */ new WeakMap();
  function a(u) {
    const f = u.target;
    f.index !== null && t.remove(f.index);
    for (const g in f.attributes)
      t.remove(f.attributes[g]);
    f.removeEventListener("dispose", a), delete s[f.id];
    const p = r.get(f);
    p && (t.remove(p), r.delete(f)), n.releaseStatesOfGeometry(f), f.isInstancedBufferGeometry === !0 && delete f._maxInstanceCount, e.memory.geometries--;
  }
  function o(u, f) {
    return s[f.id] === !0 || (f.addEventListener("dispose", a), s[f.id] = !0, e.memory.geometries++), f;
  }
  function l(u) {
    const f = u.attributes;
    for (const p in f)
      t.update(f[p], i.ARRAY_BUFFER);
  }
  function c(u) {
    const f = [], p = u.index, g = u.attributes.position;
    let v = 0;
    if (p !== null) {
      const T = p.array;
      v = p.version;
      for (let E = 0, y = T.length; E < y; E += 3) {
        const A = T[E + 0], b = T[E + 1], R = T[E + 2];
        f.push(A, b, b, R, R, A);
      }
    } else if (g !== void 0) {
      const T = g.array;
      v = g.version;
      for (let E = 0, y = T.length / 3 - 1; E < y; E += 3) {
        const A = E + 0, b = E + 1, R = E + 2;
        f.push(A, b, b, R, R, A);
      }
    } else
      return;
    const m = new (Za(f) ? to : rr)(f, 1);
    m.version = v;
    const d = r.get(u);
    d && t.remove(d), r.set(u, m);
  }
  function h(u) {
    const f = r.get(u);
    if (f) {
      const p = u.index;
      p !== null && f.version < p.version && c(u);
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
function Hu(i, t, e) {
  let n;
  function s(f) {
    n = f;
  }
  let r, a;
  function o(f) {
    r = f.type, a = f.bytesPerElement;
  }
  function l(f, p) {
    i.drawElements(n, p, r, f * a), e.update(p, n, 1);
  }
  function c(f, p, g) {
    g !== 0 && (i.drawElementsInstanced(n, p, r, f * a, g), e.update(p, n, g));
  }
  function h(f, p, g) {
    if (g === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, p, 0, r, f, 0, g);
    let m = 0;
    for (let d = 0; d < g; d++)
      m += p[d];
    e.update(m, n, 1);
  }
  function u(f, p, g, v) {
    if (g === 0) return;
    const m = t.get("WEBGL_multi_draw");
    if (m === null)
      for (let d = 0; d < f.length; d++)
        c(f[d] / a, p[d], v[d]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, p, 0, r, f, 0, v, 0, g);
      let d = 0;
      for (let T = 0; T < g; T++)
        d += p[T] * v[T];
      e.update(d, n, 1);
    }
  }
  this.setMode = s, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function Wu(i) {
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
      case i.TRIANGLES:
        e.triangles += o * (r / 3);
        break;
      case i.LINES:
        e.lines += o * (r / 2);
        break;
      case i.LINE_STRIP:
        e.lines += o * (r - 1);
        break;
      case i.LINE_LOOP:
        e.lines += o * r;
        break;
      case i.POINTS:
        e.points += o * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function s() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return {
    memory: t,
    render: e,
    programs: null,
    autoReset: !0,
    reset: s,
    update: n
  };
}
function Xu(i, t, e) {
  const n = /* @__PURE__ */ new WeakMap(), s = new $t();
  function r(a, o, l) {
    const c = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = h !== void 0 ? h.length : 0;
    let f = n.get(o);
    if (f === void 0 || f.count !== u) {
      let _ = function() {
        R.dispose(), n.delete(o), o.removeEventListener("dispose", _);
      };
      f !== void 0 && f.texture.dispose();
      const p = o.morphAttributes.position !== void 0, g = o.morphAttributes.normal !== void 0, v = o.morphAttributes.color !== void 0, m = o.morphAttributes.position || [], d = o.morphAttributes.normal || [], T = o.morphAttributes.color || [];
      let E = 0;
      p === !0 && (E = 1), g === !0 && (E = 2), v === !0 && (E = 3);
      let y = o.attributes.position.count * E, A = 1;
      y > t.maxTextureSize && (A = Math.ceil(y / t.maxTextureSize), y = t.maxTextureSize);
      const b = new Float32Array(y * A * 4 * u), R = new ja(b, y, A, u);
      R.type = 1015, R.needsUpdate = !0;
      const P = E * 4;
      for (let S = 0; S < u; S++) {
        const L = m[S], O = d[S], F = T[S], H = y * A * 4 * S;
        for (let X = 0; X < L.count; X++) {
          const k = X * P;
          p === !0 && (s.fromBufferAttribute(L, X), b[H + k + 0] = s.x, b[H + k + 1] = s.y, b[H + k + 2] = s.z, b[H + k + 3] = 0), g === !0 && (s.fromBufferAttribute(O, X), b[H + k + 4] = s.x, b[H + k + 5] = s.y, b[H + k + 6] = s.z, b[H + k + 7] = 0), v === !0 && (s.fromBufferAttribute(F, X), b[H + k + 8] = s.x, b[H + k + 9] = s.y, b[H + k + 10] = s.z, b[H + k + 11] = F.itemSize === 4 ? s.w : 1);
        }
      }
      f = {
        count: u,
        texture: R,
        size: new ht(y, A)
      }, n.set(o, f), o.addEventListener("dispose", _);
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null)
      l.getUniforms().setValue(i, "morphTexture", a.morphTexture, e);
    else {
      let p = 0;
      for (let v = 0; v < c.length; v++)
        p += c[v];
      const g = o.morphTargetsRelative ? 1 : 1 - p;
      l.getUniforms().setValue(i, "morphTargetBaseInfluence", g), l.getUniforms().setValue(i, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(i, "morphTargetsTexture", f.texture, e), l.getUniforms().setValue(i, "morphTargetsTextureSize", f.size);
  }
  return {
    update: r
  };
}
function qu(i, t, e, n) {
  let s = /* @__PURE__ */ new WeakMap();
  function r(l) {
    const c = n.render.frame, h = l.geometry, u = t.get(l, h);
    if (s.get(u) !== c && (t.update(u), s.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", o) === !1 && l.addEventListener("dispose", o), s.get(l) !== c && (e.update(l.instanceMatrix, i.ARRAY_BUFFER), l.instanceColor !== null && e.update(l.instanceColor, i.ARRAY_BUFFER), s.set(l, c))), l.isSkinnedMesh) {
      const f = l.skeleton;
      s.get(f) !== c && (f.update(), s.set(f, c));
    }
    return u;
  }
  function a() {
    s = /* @__PURE__ */ new WeakMap();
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
const So = /* @__PURE__ */ new ye(), pa = /* @__PURE__ */ new lo(1, 1), Mo = /* @__PURE__ */ new ja(), yo = /* @__PURE__ */ new ol(), Eo = /* @__PURE__ */ new io(), ma = [], ga = [], _a = new Float32Array(16), va = new Float32Array(9), xa = new Float32Array(4);
function ti(i, t, e) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const s = t * e;
  let r = ma[s];
  if (r === void 0 && (r = new Float32Array(s), ma[s] = r), t !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== t; ++a)
      o += e, i[a].toArray(r, o);
  }
  return r;
}
function ue(i, t) {
  if (i.length !== t.length) return !1;
  for (let e = 0, n = i.length; e < n; e++)
    if (i[e] !== t[e]) return !1;
  return !0;
}
function de(i, t) {
  for (let e = 0, n = t.length; e < n; e++)
    i[e] = t[e];
}
function ss(i, t) {
  let e = ga[t];
  e === void 0 && (e = new Int32Array(t), ga[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = i.allocateTextureUnit();
  return e;
}
function Yu(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1f(this.addr, t), e[0] = t);
}
function $u(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ue(e, t)) return;
    i.uniform2fv(this.addr, t), de(e, t);
  }
}
function Ku(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (i.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (ue(e, t)) return;
    i.uniform3fv(this.addr, t), de(e, t);
  }
}
function Zu(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ue(e, t)) return;
    i.uniform4fv(this.addr, t), de(e, t);
  }
}
function Ju(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ue(e, t)) return;
    i.uniformMatrix2fv(this.addr, !1, t), de(e, t);
  } else {
    if (ue(e, n)) return;
    xa.set(n), i.uniformMatrix2fv(this.addr, !1, xa), de(e, n);
  }
}
function ju(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ue(e, t)) return;
    i.uniformMatrix3fv(this.addr, !1, t), de(e, t);
  } else {
    if (ue(e, n)) return;
    va.set(n), i.uniformMatrix3fv(this.addr, !1, va), de(e, n);
  }
}
function Qu(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ue(e, t)) return;
    i.uniformMatrix4fv(this.addr, !1, t), de(e, t);
  } else {
    if (ue(e, n)) return;
    _a.set(n), i.uniformMatrix4fv(this.addr, !1, _a), de(e, n);
  }
}
function td(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1i(this.addr, t), e[0] = t);
}
function ed(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ue(e, t)) return;
    i.uniform2iv(this.addr, t), de(e, t);
  }
}
function nd(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (ue(e, t)) return;
    i.uniform3iv(this.addr, t), de(e, t);
  }
}
function id(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ue(e, t)) return;
    i.uniform4iv(this.addr, t), de(e, t);
  }
}
function sd(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1ui(this.addr, t), e[0] = t);
}
function rd(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ue(e, t)) return;
    i.uniform2uiv(this.addr, t), de(e, t);
  }
}
function ad(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (ue(e, t)) return;
    i.uniform3uiv(this.addr, t), de(e, t);
  }
}
function od(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ue(e, t)) return;
    i.uniform4uiv(this.addr, t), de(e, t);
  }
}
function ld(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s);
  let r;
  this.type === i.SAMPLER_2D_SHADOW ? (pa.compareFunction = 515, r = pa) : r = So, e.setTexture2D(t || r, s);
}
function cd(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture3D(t || yo, s);
}
function hd(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTextureCube(t || Eo, s);
}
function ud(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture2DArray(t || Mo, s);
}
function dd(i) {
  switch (i) {
    case 5126:
      return Yu;
    // FLOAT
    case 35664:
      return $u;
    // _VEC2
    case 35665:
      return Ku;
    // _VEC3
    case 35666:
      return Zu;
    // _VEC4
    case 35674:
      return Ju;
    // _MAT2
    case 35675:
      return ju;
    // _MAT3
    case 35676:
      return Qu;
    // _MAT4
    case 5124:
    case 35670:
      return td;
    // INT, BOOL
    case 35667:
    case 35671:
      return ed;
    // _VEC2
    case 35668:
    case 35672:
      return nd;
    // _VEC3
    case 35669:
    case 35673:
      return id;
    // _VEC4
    case 5125:
      return sd;
    // UINT
    case 36294:
      return rd;
    // _VEC2
    case 36295:
      return ad;
    // _VEC3
    case 36296:
      return od;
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
      return ld;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return cd;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return hd;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return ud;
  }
}
function fd(i, t) {
  i.uniform1fv(this.addr, t);
}
function pd(i, t) {
  const e = ti(t, this.size, 2);
  i.uniform2fv(this.addr, e);
}
function md(i, t) {
  const e = ti(t, this.size, 3);
  i.uniform3fv(this.addr, e);
}
function gd(i, t) {
  const e = ti(t, this.size, 4);
  i.uniform4fv(this.addr, e);
}
function _d(i, t) {
  const e = ti(t, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, e);
}
function vd(i, t) {
  const e = ti(t, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, e);
}
function xd(i, t) {
  const e = ti(t, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, e);
}
function Sd(i, t) {
  i.uniform1iv(this.addr, t);
}
function Md(i, t) {
  i.uniform2iv(this.addr, t);
}
function yd(i, t) {
  i.uniform3iv(this.addr, t);
}
function Ed(i, t) {
  i.uniform4iv(this.addr, t);
}
function Td(i, t) {
  i.uniform1uiv(this.addr, t);
}
function bd(i, t) {
  i.uniform2uiv(this.addr, t);
}
function wd(i, t) {
  i.uniform3uiv(this.addr, t);
}
function Ad(i, t) {
  i.uniform4uiv(this.addr, t);
}
function Rd(i, t, e) {
  const n = this.cache, s = t.length, r = ss(e, s);
  ue(n, r) || (i.uniform1iv(this.addr, r), de(n, r));
  for (let a = 0; a !== s; ++a)
    e.setTexture2D(t[a] || So, r[a]);
}
function Cd(i, t, e) {
  const n = this.cache, s = t.length, r = ss(e, s);
  ue(n, r) || (i.uniform1iv(this.addr, r), de(n, r));
  for (let a = 0; a !== s; ++a)
    e.setTexture3D(t[a] || yo, r[a]);
}
function Pd(i, t, e) {
  const n = this.cache, s = t.length, r = ss(e, s);
  ue(n, r) || (i.uniform1iv(this.addr, r), de(n, r));
  for (let a = 0; a !== s; ++a)
    e.setTextureCube(t[a] || Eo, r[a]);
}
function Ld(i, t, e) {
  const n = this.cache, s = t.length, r = ss(e, s);
  ue(n, r) || (i.uniform1iv(this.addr, r), de(n, r));
  for (let a = 0; a !== s; ++a)
    e.setTexture2DArray(t[a] || Mo, r[a]);
}
function Id(i) {
  switch (i) {
    case 5126:
      return fd;
    // FLOAT
    case 35664:
      return pd;
    // _VEC2
    case 35665:
      return md;
    // _VEC3
    case 35666:
      return gd;
    // _VEC4
    case 35674:
      return _d;
    // _MAT2
    case 35675:
      return vd;
    // _MAT3
    case 35676:
      return xd;
    // _MAT4
    case 5124:
    case 35670:
      return Sd;
    // INT, BOOL
    case 35667:
    case 35671:
      return Md;
    // _VEC2
    case 35668:
    case 35672:
      return yd;
    // _VEC3
    case 35669:
    case 35673:
      return Ed;
    // _VEC4
    case 5125:
      return Td;
    // UINT
    case 36294:
      return bd;
    // _VEC2
    case 36295:
      return wd;
    // _VEC3
    case 36296:
      return Ad;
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
      return Rd;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Cd;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Pd;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Ld;
  }
}
class Dd {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = dd(e.type);
  }
}
class Ud {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = Id(e.type);
  }
}
class Nd {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    const s = this.seq;
    for (let r = 0, a = s.length; r !== a; ++r) {
      const o = s[r];
      o.setValue(t, e[o.id], n);
    }
  }
}
const Gs = /(\w+)(\])?(\[|\.)?/g;
function Sa(i, t) {
  i.seq.push(t), i.map[t.id] = t;
}
function Fd(i, t, e) {
  const n = i.name, s = n.length;
  for (Gs.lastIndex = 0; ; ) {
    const r = Gs.exec(n), a = Gs.lastIndex;
    let o = r[1];
    const l = r[2] === "]", c = r[3];
    if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === s) {
      Sa(e, c === void 0 ? new Dd(o, i, t) : new Ud(o, i, t));
      break;
    } else {
      let u = e.map[o];
      u === void 0 && (u = new Nd(o), Sa(e, u)), e = u;
    }
  }
}
class Ji {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      const r = t.getActiveUniform(e, s), a = t.getUniformLocation(e, r.name);
      Fd(r, a, this);
    }
  }
  setValue(t, e, n, s) {
    const r = this.map[e];
    r !== void 0 && r.setValue(t, n, s);
  }
  setOptional(t, e, n) {
    const s = e[n];
    s !== void 0 && this.setValue(t, n, s);
  }
  static upload(t, e, n, s) {
    for (let r = 0, a = e.length; r !== a; ++r) {
      const o = e[r], l = n[o.id];
      l.needsUpdate !== !1 && o.setValue(t, l.value, s);
    }
  }
  static seqWithValue(t, e) {
    const n = [];
    for (let s = 0, r = t.length; s !== r; ++s) {
      const a = t[s];
      a.id in e && n.push(a);
    }
    return n;
  }
}
function Ma(i, t, e) {
  const n = i.createShader(t);
  return i.shaderSource(n, e), i.compileShader(n), n;
}
const Od = 37297;
let Bd = 0;
function kd(i, t) {
  const e = i.split(`
`), n = [], s = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let a = s; a < r; a++) {
    const o = a + 1;
    n.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
  }
  return n.join(`
`);
}
const ya = /* @__PURE__ */ new Lt();
function zd(i) {
  Yt._getMatrix(ya, Yt.workingColorSpace, i);
  const t = `mat3( ${ya.elements.map((e) => e.toFixed(4))} )`;
  switch (Yt.getTransfer(i)) {
    case ji:
      return [t, "LinearTransferOETF"];
    case Qt:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i), [t, "LinearTransferOETF"];
  }
}
function Ea(i, t, e) {
  const n = i.getShaderParameter(t, i.COMPILE_STATUS), s = i.getShaderInfoLog(t).trim();
  if (n && s === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(s);
  if (r) {
    const a = parseInt(r[1]);
    return e.toUpperCase() + `

` + s + `

` + kd(i.getShaderSource(t), a);
  } else
    return s;
}
function Gd(i, t) {
  const e = zd(t);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function Vd(i, t) {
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
  return "vec3 " + i + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
const Yi = /* @__PURE__ */ new C();
function Hd() {
  Yt.getLuminanceCoefficients(Yi);
  const i = Yi.x.toFixed(4), t = Yi.y.toFixed(4), e = Yi.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function Wd(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(ui).join(`
`);
}
function Xd(i) {
  const t = [];
  for (const e in i) {
    const n = i[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function qd(i, t) {
  const e = {}, n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    const r = i.getActiveAttrib(t, s), a = r.name;
    let o = 1;
    r.type === i.FLOAT_MAT2 && (o = 2), r.type === i.FLOAT_MAT3 && (o = 3), r.type === i.FLOAT_MAT4 && (o = 4), e[a] = {
      type: r.type,
      location: i.getAttribLocation(t, a),
      locationSize: o
    };
  }
  return e;
}
function ui(i) {
  return i !== "";
}
function Ta(i, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function ba(i, t) {
  return i.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const Yd = /^[ \t]*#include +<([\w\d./]+)>/gm;
function tr(i) {
  return i.replace(Yd, Kd);
}
const $d = /* @__PURE__ */ new Map();
function Kd(i, t) {
  let e = Dt[t];
  if (e === void 0) {
    const n = $d.get(t);
    if (n !== void 0)
      e = Dt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return tr(e);
}
const Zd = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function wa(i) {
  return i.replace(Zd, Jd);
}
function Jd(i, t, e, n) {
  let s = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function Aa(i) {
  let t = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return i.precision === "highp" ? t += `
#define HIGH_PRECISION` : i.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function jd(i) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return i.shadowMapType === 1 ? t = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === 2 ? t = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === 3 && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function Qd(i) {
  let t = "ENVMAP_TYPE_CUBE";
  if (i.envMap)
    switch (i.envMapMode) {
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
function tf(i) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (i.envMap)
    switch (i.envMapMode) {
      case 302:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function ef(i) {
  let t = "ENVMAP_BLENDING_NONE";
  if (i.envMap)
    switch (i.combine) {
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
function nf(i) {
  const t = i.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function sf(i, t, e, n) {
  const s = i.getContext(), r = e.defines;
  let a = e.vertexShader, o = e.fragmentShader;
  const l = jd(e), c = Qd(e), h = tf(e), u = ef(e), f = nf(e), p = Wd(e), g = Xd(r), v = s.createProgram();
  let m, d, T = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (m = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g
  ].filter(ui).join(`
`), m.length > 0 && (m += `
`), d = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g
  ].filter(ui).join(`
`), d.length > 0 && (d += `
`)) : (m = [
    Aa(e),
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
  ].filter(ui).join(`
`), d = [
    Aa(e),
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
    f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "",
    f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "",
    f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "",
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
    e.toneMapping !== 0 ? Dt.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== 0 ? Vd("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    Dt.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    Gd("linearToOutputTexel", e.outputColorSpace),
    Hd(),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(ui).join(`
`)), a = tr(a), a = Ta(a, e), a = ba(a, e), o = tr(o), o = Ta(o, e), o = ba(o, e), a = wa(a), o = wa(o), e.isRawShaderMaterial !== !0 && (T = `#version 300 es
`, m = [
    p,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + m, d = [
    "#define varying in",
    e.glslVersion === br ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === br ? "" : "#define gl_FragColor pc_fragColor",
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
` + d);
  const E = T + m + a, y = T + d + o, A = Ma(s, s.VERTEX_SHADER, E), b = Ma(s, s.FRAGMENT_SHADER, y);
  s.attachShader(v, A), s.attachShader(v, b), e.index0AttributeName !== void 0 ? s.bindAttribLocation(v, 0, e.index0AttributeName) : e.morphTargets === !0 && s.bindAttribLocation(v, 0, "position"), s.linkProgram(v);
  function R(L) {
    if (i.debug.checkShaderErrors) {
      const O = s.getProgramInfoLog(v).trim(), F = s.getShaderInfoLog(A).trim(), H = s.getShaderInfoLog(b).trim();
      let X = !0, k = !0;
      if (s.getProgramParameter(v, s.LINK_STATUS) === !1)
        if (X = !1, typeof i.debug.onShaderError == "function")
          i.debug.onShaderError(s, v, A, b);
        else {
          const $ = Ea(s, A, "vertex"), G = Ea(s, b, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(v, s.VALIDATE_STATUS) + `

Material Name: ` + L.name + `
Material Type: ` + L.type + `

Program Info Log: ` + O + `
` + $ + `
` + G
          );
        }
      else O !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", O) : (F === "" || H === "") && (k = !1);
      k && (L.diagnostics = {
        runnable: X,
        programLog: O,
        vertexShader: {
          log: F,
          prefix: m
        },
        fragmentShader: {
          log: H,
          prefix: d
        }
      });
    }
    s.deleteShader(A), s.deleteShader(b), P = new Ji(s, v), _ = qd(s, v);
  }
  let P;
  this.getUniforms = function() {
    return P === void 0 && R(this), P;
  };
  let _;
  this.getAttributes = function() {
    return _ === void 0 && R(this), _;
  };
  let S = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return S === !1 && (S = s.getProgramParameter(v, Od)), S;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), s.deleteProgram(v), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = Bd++, this.cacheKey = t, this.usedTimes = 1, this.program = v, this.vertexShader = A, this.fragmentShader = b, this;
}
let rf = 0;
class af {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    const e = t.vertexShader, n = t.fragmentShader, s = this._getShaderStage(e), r = this._getShaderStage(n), a = this._getShaderCacheForMaterial(t);
    return a.has(s) === !1 && (a.add(s), s.usedTimes++), a.has(r) === !1 && (a.add(r), r.usedTimes++), this;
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
    return n === void 0 && (n = new of(t), e.set(t, n)), n;
  }
}
class of {
  constructor(t) {
    this.id = rf++, this.code = t, this.usedTimes = 0;
  }
}
function lf(i, t, e, n, s, r, a) {
  const o = new sr(), l = new af(), c = /* @__PURE__ */ new Set(), h = [], u = s.logarithmicDepthBuffer, f = s.vertexTextures;
  let p = s.precision;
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
  function v(_) {
    return c.add(_), _ === 0 ? "uv" : `uv${_}`;
  }
  function m(_, S, L, O, F) {
    const H = O.fog, X = F.geometry, k = _.isMeshStandardMaterial ? O.environment : null, $ = (_.isMeshStandardMaterial ? e : t).get(_.envMap || k), G = $ && $.mapping === 306 ? $.image.height : null, nt = g[_.type];
    _.precision !== null && (p = s.getMaxPrecision(_.precision), p !== _.precision && console.warn("THREE.WebGLProgram.getParameters:", _.precision, "not supported, using", p, "instead."));
    const j = X.morphAttributes.position || X.morphAttributes.normal || X.morphAttributes.color, _t = j !== void 0 ? j.length : 0;
    let Rt = 0;
    X.morphAttributes.position !== void 0 && (Rt = 1), X.morphAttributes.normal !== void 0 && (Rt = 2), X.morphAttributes.color !== void 0 && (Rt = 3);
    let Xt, q, et, gt;
    if (nt) {
      const Jt = Ye[nt];
      Xt = Jt.vertexShader, q = Jt.fragmentShader;
    } else
      Xt = _.vertexShader, q = _.fragmentShader, l.update(_), et = l.getVertexShaderID(_), gt = l.getFragmentShaderID(_);
    const it = i.getRenderTarget(), Mt = i.state.buffers.depth.getReversed(), bt = F.isInstancedMesh === !0, Ut = F.isBatchedMesh === !0, ie = !!_.map, Vt = !!_.matcap, ae = !!$, I = !!_.aoMap, De = !!_.lightMap, kt = !!_.bumpMap, zt = !!_.normalMap, St = !!_.displacementMap, ee = !!_.emissiveMap, xt = !!_.metalnessMap, w = !!_.roughnessMap, x = _.anisotropy > 0, B = _.clearcoat > 0, K = _.dispersion > 0, J = _.iridescence > 0, Y = _.sheen > 0, vt = _.transmission > 0, ot = x && !!_.anisotropyMap, dt = B && !!_.clearcoatMap, Ht = B && !!_.clearcoatNormalMap, tt = B && !!_.clearcoatRoughnessMap, ft = J && !!_.iridescenceMap, Tt = J && !!_.iridescenceThicknessMap, wt = Y && !!_.sheenColorMap, pt = Y && !!_.sheenRoughnessMap, Gt = !!_.specularMap, It = !!_.specularColorMap, te = !!_.specularIntensityMap, D = vt && !!_.transmissionMap, rt = vt && !!_.thicknessMap, W = !!_.gradientMap, Z = !!_.alphaMap, ct = _.alphaTest > 0, lt = !!_.alphaHash, Pt = !!_.extensions;
    let se = 0;
    _.toneMapped && (it === null || it.isXRRenderTarget === !0) && (se = i.toneMapping);
    const _e = {
      shaderID: nt,
      shaderType: _.type,
      shaderName: _.name,
      vertexShader: Xt,
      fragmentShader: q,
      defines: _.defines,
      customVertexShaderID: et,
      customFragmentShaderID: gt,
      isRawShaderMaterial: _.isRawShaderMaterial === !0,
      glslVersion: _.glslVersion,
      precision: p,
      batching: Ut,
      batchingColor: Ut && F._colorsTexture !== null,
      instancing: bt,
      instancingColor: bt && F.instanceColor !== null,
      instancingMorph: bt && F.morphTexture !== null,
      supportsVertexTextures: f,
      outputColorSpace: it === null ? i.outputColorSpace : it.isXRRenderTarget === !0 ? it.texture.colorSpace : Kn,
      alphaToCoverage: !!_.alphaToCoverage,
      map: ie,
      matcap: Vt,
      envMap: ae,
      envMapMode: ae && $.mapping,
      envMapCubeUVHeight: G,
      aoMap: I,
      lightMap: De,
      bumpMap: kt,
      normalMap: zt,
      displacementMap: f && St,
      emissiveMap: ee,
      normalMapObjectSpace: zt && _.normalMapType === 1,
      normalMapTangentSpace: zt && _.normalMapType === 0,
      metalnessMap: xt,
      roughnessMap: w,
      anisotropy: x,
      anisotropyMap: ot,
      clearcoat: B,
      clearcoatMap: dt,
      clearcoatNormalMap: Ht,
      clearcoatRoughnessMap: tt,
      dispersion: K,
      iridescence: J,
      iridescenceMap: ft,
      iridescenceThicknessMap: Tt,
      sheen: Y,
      sheenColorMap: wt,
      sheenRoughnessMap: pt,
      specularMap: Gt,
      specularColorMap: It,
      specularIntensityMap: te,
      transmission: vt,
      transmissionMap: D,
      thicknessMap: rt,
      gradientMap: W,
      opaque: _.transparent === !1 && _.blending === 1 && _.alphaToCoverage === !1,
      alphaMap: Z,
      alphaTest: ct,
      alphaHash: lt,
      combine: _.combine,
      //
      mapUv: ie && v(_.map.channel),
      aoMapUv: I && v(_.aoMap.channel),
      lightMapUv: De && v(_.lightMap.channel),
      bumpMapUv: kt && v(_.bumpMap.channel),
      normalMapUv: zt && v(_.normalMap.channel),
      displacementMapUv: St && v(_.displacementMap.channel),
      emissiveMapUv: ee && v(_.emissiveMap.channel),
      metalnessMapUv: xt && v(_.metalnessMap.channel),
      roughnessMapUv: w && v(_.roughnessMap.channel),
      anisotropyMapUv: ot && v(_.anisotropyMap.channel),
      clearcoatMapUv: dt && v(_.clearcoatMap.channel),
      clearcoatNormalMapUv: Ht && v(_.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: tt && v(_.clearcoatRoughnessMap.channel),
      iridescenceMapUv: ft && v(_.iridescenceMap.channel),
      iridescenceThicknessMapUv: Tt && v(_.iridescenceThicknessMap.channel),
      sheenColorMapUv: wt && v(_.sheenColorMap.channel),
      sheenRoughnessMapUv: pt && v(_.sheenRoughnessMap.channel),
      specularMapUv: Gt && v(_.specularMap.channel),
      specularColorMapUv: It && v(_.specularColorMap.channel),
      specularIntensityMapUv: te && v(_.specularIntensityMap.channel),
      transmissionMapUv: D && v(_.transmissionMap.channel),
      thicknessMapUv: rt && v(_.thicknessMap.channel),
      alphaMapUv: Z && v(_.alphaMap.channel),
      //
      vertexTangents: !!X.attributes.tangent && (zt || x),
      vertexColors: _.vertexColors,
      vertexAlphas: _.vertexColors === !0 && !!X.attributes.color && X.attributes.color.itemSize === 4,
      pointsUvs: F.isPoints === !0 && !!X.attributes.uv && (ie || Z),
      fog: !!H,
      useFog: _.fog === !0,
      fogExp2: !!H && H.isFogExp2,
      flatShading: _.flatShading === !0,
      sizeAttenuation: _.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: Mt,
      skinning: F.isSkinnedMesh === !0,
      morphTargets: X.morphAttributes.position !== void 0,
      morphNormals: X.morphAttributes.normal !== void 0,
      morphColors: X.morphAttributes.color !== void 0,
      morphTargetsCount: _t,
      morphTextureStride: Rt,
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
      dithering: _.dithering,
      shadowMapEnabled: i.shadowMap.enabled && L.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: se,
      decodeVideoTexture: ie && _.map.isVideoTexture === !0 && Yt.getTransfer(_.map.colorSpace) === Qt,
      decodeVideoTextureEmissive: ee && _.emissiveMap.isVideoTexture === !0 && Yt.getTransfer(_.emissiveMap.colorSpace) === Qt,
      premultipliedAlpha: _.premultipliedAlpha,
      doubleSided: _.side === 2,
      flipSided: _.side === 1,
      useDepthPacking: _.depthPacking >= 0,
      depthPacking: _.depthPacking || 0,
      index0AttributeName: _.index0AttributeName,
      extensionClipCullDistance: Pt && _.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (Pt && _.extensions.multiDraw === !0 || Ut) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: _.customProgramCacheKey()
    };
    return _e.vertexUv1s = c.has(1), _e.vertexUv2s = c.has(2), _e.vertexUv3s = c.has(3), c.clear(), _e;
  }
  function d(_) {
    const S = [];
    if (_.shaderID ? S.push(_.shaderID) : (S.push(_.customVertexShaderID), S.push(_.customFragmentShaderID)), _.defines !== void 0)
      for (const L in _.defines)
        S.push(L), S.push(_.defines[L]);
    return _.isRawShaderMaterial === !1 && (T(S, _), E(S, _), S.push(i.outputColorSpace)), S.push(_.customProgramCacheKey), S.join();
  }
  function T(_, S) {
    _.push(S.precision), _.push(S.outputColorSpace), _.push(S.envMapMode), _.push(S.envMapCubeUVHeight), _.push(S.mapUv), _.push(S.alphaMapUv), _.push(S.lightMapUv), _.push(S.aoMapUv), _.push(S.bumpMapUv), _.push(S.normalMapUv), _.push(S.displacementMapUv), _.push(S.emissiveMapUv), _.push(S.metalnessMapUv), _.push(S.roughnessMapUv), _.push(S.anisotropyMapUv), _.push(S.clearcoatMapUv), _.push(S.clearcoatNormalMapUv), _.push(S.clearcoatRoughnessMapUv), _.push(S.iridescenceMapUv), _.push(S.iridescenceThicknessMapUv), _.push(S.sheenColorMapUv), _.push(S.sheenRoughnessMapUv), _.push(S.specularMapUv), _.push(S.specularColorMapUv), _.push(S.specularIntensityMapUv), _.push(S.transmissionMapUv), _.push(S.thicknessMapUv), _.push(S.combine), _.push(S.fogExp2), _.push(S.sizeAttenuation), _.push(S.morphTargetsCount), _.push(S.morphAttributeCount), _.push(S.numDirLights), _.push(S.numPointLights), _.push(S.numSpotLights), _.push(S.numSpotLightMaps), _.push(S.numHemiLights), _.push(S.numRectAreaLights), _.push(S.numDirLightShadows), _.push(S.numPointLightShadows), _.push(S.numSpotLightShadows), _.push(S.numSpotLightShadowsWithMaps), _.push(S.numLightProbes), _.push(S.shadowMapType), _.push(S.toneMapping), _.push(S.numClippingPlanes), _.push(S.numClipIntersection), _.push(S.depthPacking);
  }
  function E(_, S) {
    o.disableAll(), S.supportsVertexTextures && o.enable(0), S.instancing && o.enable(1), S.instancingColor && o.enable(2), S.instancingMorph && o.enable(3), S.matcap && o.enable(4), S.envMap && o.enable(5), S.normalMapObjectSpace && o.enable(6), S.normalMapTangentSpace && o.enable(7), S.clearcoat && o.enable(8), S.iridescence && o.enable(9), S.alphaTest && o.enable(10), S.vertexColors && o.enable(11), S.vertexAlphas && o.enable(12), S.vertexUv1s && o.enable(13), S.vertexUv2s && o.enable(14), S.vertexUv3s && o.enable(15), S.vertexTangents && o.enable(16), S.anisotropy && o.enable(17), S.alphaHash && o.enable(18), S.batching && o.enable(19), S.dispersion && o.enable(20), S.batchingColor && o.enable(21), _.push(o.mask), o.disableAll(), S.fog && o.enable(0), S.useFog && o.enable(1), S.flatShading && o.enable(2), S.logarithmicDepthBuffer && o.enable(3), S.reverseDepthBuffer && o.enable(4), S.skinning && o.enable(5), S.morphTargets && o.enable(6), S.morphNormals && o.enable(7), S.morphColors && o.enable(8), S.premultipliedAlpha && o.enable(9), S.shadowMapEnabled && o.enable(10), S.doubleSided && o.enable(11), S.flipSided && o.enable(12), S.useDepthPacking && o.enable(13), S.dithering && o.enable(14), S.transmission && o.enable(15), S.sheen && o.enable(16), S.opaque && o.enable(17), S.pointsUvs && o.enable(18), S.decodeVideoTexture && o.enable(19), S.decodeVideoTextureEmissive && o.enable(20), S.alphaToCoverage && o.enable(21), _.push(o.mask);
  }
  function y(_) {
    const S = g[_.type];
    let L;
    if (S) {
      const O = Ye[S];
      L = xl.clone(O.uniforms);
    } else
      L = _.uniforms;
    return L;
  }
  function A(_, S) {
    let L;
    for (let O = 0, F = h.length; O < F; O++) {
      const H = h[O];
      if (H.cacheKey === S) {
        L = H, ++L.usedTimes;
        break;
      }
    }
    return L === void 0 && (L = new sf(i, S, _, r), h.push(L)), L;
  }
  function b(_) {
    if (--_.usedTimes === 0) {
      const S = h.indexOf(_);
      h[S] = h[h.length - 1], h.pop(), _.destroy();
    }
  }
  function R(_) {
    l.remove(_);
  }
  function P() {
    l.dispose();
  }
  return {
    getParameters: m,
    getProgramCacheKey: d,
    getUniforms: y,
    acquireProgram: A,
    releaseProgram: b,
    releaseShaderCache: R,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: h,
    dispose: P
  };
}
function cf() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(a) {
    return i.has(a);
  }
  function e(a) {
    let o = i.get(a);
    return o === void 0 && (o = {}, i.set(a, o)), o;
  }
  function n(a) {
    i.delete(a);
  }
  function s(a, o, l) {
    i.get(a)[o] = l;
  }
  function r() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    has: t,
    get: e,
    remove: n,
    update: s,
    dispose: r
  };
}
function hf(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.material.id !== t.material.id ? i.material.id - t.material.id : i.z !== t.z ? i.z - t.z : i.id - t.id;
}
function Ra(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.z !== t.z ? t.z - i.z : i.id - t.id;
}
function Ca() {
  const i = [];
  let t = 0;
  const e = [], n = [], s = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, s.length = 0;
  }
  function a(u, f, p, g, v, m) {
    let d = i[t];
    return d === void 0 ? (d = {
      id: u.id,
      object: u,
      geometry: f,
      material: p,
      groupOrder: g,
      renderOrder: u.renderOrder,
      z: v,
      group: m
    }, i[t] = d) : (d.id = u.id, d.object = u, d.geometry = f, d.material = p, d.groupOrder = g, d.renderOrder = u.renderOrder, d.z = v, d.group = m), t++, d;
  }
  function o(u, f, p, g, v, m) {
    const d = a(u, f, p, g, v, m);
    p.transmission > 0 ? n.push(d) : p.transparent === !0 ? s.push(d) : e.push(d);
  }
  function l(u, f, p, g, v, m) {
    const d = a(u, f, p, g, v, m);
    p.transmission > 0 ? n.unshift(d) : p.transparent === !0 ? s.unshift(d) : e.unshift(d);
  }
  function c(u, f) {
    e.length > 1 && e.sort(u || hf), n.length > 1 && n.sort(f || Ra), s.length > 1 && s.sort(f || Ra);
  }
  function h() {
    for (let u = t, f = i.length; u < f; u++) {
      const p = i[u];
      if (p.id === null) break;
      p.id = null, p.object = null, p.geometry = null, p.material = null, p.group = null;
    }
  }
  return {
    opaque: e,
    transmissive: n,
    transparent: s,
    init: r,
    push: o,
    unshift: l,
    finish: h,
    sort: c
  };
}
function uf() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(n, s) {
    const r = i.get(n);
    let a;
    return r === void 0 ? (a = new Ca(), i.set(n, [a])) : s >= r.length ? (a = new Ca(), r.push(a)) : a = r[s], a;
  }
  function e() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function df() {
  const i = {};
  return {
    get: function(t) {
      if (i[t.id] !== void 0)
        return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            direction: new C(),
            color: new Bt()
          };
          break;
        case "SpotLight":
          e = {
            position: new C(),
            direction: new C(),
            color: new Bt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new C(),
            color: new Bt(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new C(),
            skyColor: new Bt(),
            groundColor: new Bt()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new Bt(),
            position: new C(),
            halfWidth: new C(),
            halfHeight: new C()
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
function ff() {
  const i = {};
  return {
    get: function(t) {
      if (i[t.id] !== void 0)
        return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ht()
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ht()
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ht(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
let pf = 0;
function mf(i, t) {
  return (t.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i.map ? 1 : 0);
}
function gf(i) {
  const t = new df(), e = ff(), n = {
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
  const s = new C(), r = new Ot(), a = new Ot();
  function o(c) {
    let h = 0, u = 0, f = 0;
    for (let _ = 0; _ < 9; _++) n.probe[_].set(0, 0, 0);
    let p = 0, g = 0, v = 0, m = 0, d = 0, T = 0, E = 0, y = 0, A = 0, b = 0, R = 0;
    c.sort(mf);
    for (let _ = 0, S = c.length; _ < S; _++) {
      const L = c[_], O = L.color, F = L.intensity, H = L.distance, X = L.shadow && L.shadow.map ? L.shadow.map.texture : null;
      if (L.isAmbientLight)
        h += O.r * F, u += O.g * F, f += O.b * F;
      else if (L.isLightProbe) {
        for (let k = 0; k < 9; k++)
          n.probe[k].addScaledVector(L.sh.coefficients[k], F);
        R++;
      } else if (L.isDirectionalLight) {
        const k = t.get(L);
        if (k.color.copy(L.color).multiplyScalar(L.intensity), L.castShadow) {
          const $ = L.shadow, G = e.get(L);
          G.shadowIntensity = $.intensity, G.shadowBias = $.bias, G.shadowNormalBias = $.normalBias, G.shadowRadius = $.radius, G.shadowMapSize = $.mapSize, n.directionalShadow[p] = G, n.directionalShadowMap[p] = X, n.directionalShadowMatrix[p] = L.shadow.matrix, T++;
        }
        n.directional[p] = k, p++;
      } else if (L.isSpotLight) {
        const k = t.get(L);
        k.position.setFromMatrixPosition(L.matrixWorld), k.color.copy(O).multiplyScalar(F), k.distance = H, k.coneCos = Math.cos(L.angle), k.penumbraCos = Math.cos(L.angle * (1 - L.penumbra)), k.decay = L.decay, n.spot[v] = k;
        const $ = L.shadow;
        if (L.map && (n.spotLightMap[A] = L.map, A++, $.updateMatrices(L), L.castShadow && b++), n.spotLightMatrix[v] = $.matrix, L.castShadow) {
          const G = e.get(L);
          G.shadowIntensity = $.intensity, G.shadowBias = $.bias, G.shadowNormalBias = $.normalBias, G.shadowRadius = $.radius, G.shadowMapSize = $.mapSize, n.spotShadow[v] = G, n.spotShadowMap[v] = X, y++;
        }
        v++;
      } else if (L.isRectAreaLight) {
        const k = t.get(L);
        k.color.copy(O).multiplyScalar(F), k.halfWidth.set(L.width * 0.5, 0, 0), k.halfHeight.set(0, L.height * 0.5, 0), n.rectArea[m] = k, m++;
      } else if (L.isPointLight) {
        const k = t.get(L);
        if (k.color.copy(L.color).multiplyScalar(L.intensity), k.distance = L.distance, k.decay = L.decay, L.castShadow) {
          const $ = L.shadow, G = e.get(L);
          G.shadowIntensity = $.intensity, G.shadowBias = $.bias, G.shadowNormalBias = $.normalBias, G.shadowRadius = $.radius, G.shadowMapSize = $.mapSize, G.shadowCameraNear = $.camera.near, G.shadowCameraFar = $.camera.far, n.pointShadow[g] = G, n.pointShadowMap[g] = X, n.pointShadowMatrix[g] = L.shadow.matrix, E++;
        }
        n.point[g] = k, g++;
      } else if (L.isHemisphereLight) {
        const k = t.get(L);
        k.skyColor.copy(L.color).multiplyScalar(F), k.groundColor.copy(L.groundColor).multiplyScalar(F), n.hemi[d] = k, d++;
      }
    }
    m > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = st.LTC_FLOAT_1, n.rectAreaLTC2 = st.LTC_FLOAT_2) : (n.rectAreaLTC1 = st.LTC_HALF_1, n.rectAreaLTC2 = st.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = f;
    const P = n.hash;
    (P.directionalLength !== p || P.pointLength !== g || P.spotLength !== v || P.rectAreaLength !== m || P.hemiLength !== d || P.numDirectionalShadows !== T || P.numPointShadows !== E || P.numSpotShadows !== y || P.numSpotMaps !== A || P.numLightProbes !== R) && (n.directional.length = p, n.spot.length = v, n.rectArea.length = m, n.point.length = g, n.hemi.length = d, n.directionalShadow.length = T, n.directionalShadowMap.length = T, n.pointShadow.length = E, n.pointShadowMap.length = E, n.spotShadow.length = y, n.spotShadowMap.length = y, n.directionalShadowMatrix.length = T, n.pointShadowMatrix.length = E, n.spotLightMatrix.length = y + A - b, n.spotLightMap.length = A, n.numSpotLightShadowsWithMaps = b, n.numLightProbes = R, P.directionalLength = p, P.pointLength = g, P.spotLength = v, P.rectAreaLength = m, P.hemiLength = d, P.numDirectionalShadows = T, P.numPointShadows = E, P.numSpotShadows = y, P.numSpotMaps = A, P.numLightProbes = R, n.version = pf++);
  }
  function l(c, h) {
    let u = 0, f = 0, p = 0, g = 0, v = 0;
    const m = h.matrixWorldInverse;
    for (let d = 0, T = c.length; d < T; d++) {
      const E = c[d];
      if (E.isDirectionalLight) {
        const y = n.directional[u];
        y.direction.setFromMatrixPosition(E.matrixWorld), s.setFromMatrixPosition(E.target.matrixWorld), y.direction.sub(s), y.direction.transformDirection(m), u++;
      } else if (E.isSpotLight) {
        const y = n.spot[p];
        y.position.setFromMatrixPosition(E.matrixWorld), y.position.applyMatrix4(m), y.direction.setFromMatrixPosition(E.matrixWorld), s.setFromMatrixPosition(E.target.matrixWorld), y.direction.sub(s), y.direction.transformDirection(m), p++;
      } else if (E.isRectAreaLight) {
        const y = n.rectArea[g];
        y.position.setFromMatrixPosition(E.matrixWorld), y.position.applyMatrix4(m), a.identity(), r.copy(E.matrixWorld), r.premultiply(m), a.extractRotation(r), y.halfWidth.set(E.width * 0.5, 0, 0), y.halfHeight.set(0, E.height * 0.5, 0), y.halfWidth.applyMatrix4(a), y.halfHeight.applyMatrix4(a), g++;
      } else if (E.isPointLight) {
        const y = n.point[f];
        y.position.setFromMatrixPosition(E.matrixWorld), y.position.applyMatrix4(m), f++;
      } else if (E.isHemisphereLight) {
        const y = n.hemi[v];
        y.direction.setFromMatrixPosition(E.matrixWorld), y.direction.transformDirection(m), v++;
      }
    }
  }
  return {
    setup: o,
    setupView: l,
    state: n
  };
}
function Pa(i) {
  const t = new gf(i), e = [], n = [];
  function s(h) {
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
    init: s,
    state: c,
    setupLights: o,
    setupLightsView: l,
    pushLight: r,
    pushShadow: a
  };
}
function _f(i) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(s, r = 0) {
    const a = t.get(s);
    let o;
    return a === void 0 ? (o = new Pa(i), t.set(s, [o])) : r >= a.length ? (o = new Pa(i), a.push(o)) : o = a[r], o;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
const vf = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, xf = `uniform sampler2D shadow_pass;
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
function Sf(i, t, e) {
  let n = new cr();
  const s = new ht(), r = new ht(), a = new $t(), o = new Wl({ depthPacking: 3201 }), l = new Xl(), c = {}, h = e.maxTextureSize, u = { 0: 1, 1: 0, 2: 2 }, f = new sn({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new ht() },
      radius: { value: 4 }
    },
    vertexShader: vf,
    fragmentShader: xf
  }), p = f.clone();
  p.defines.HORIZONTAL_PASS = 1;
  const g = new qe();
  g.setAttribute(
    "position",
    new We(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const v = new Me(g, f), m = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
  let d = this.type;
  this.render = function(b, R, P) {
    if (m.enabled === !1 || m.autoUpdate === !1 && m.needsUpdate === !1 || b.length === 0) return;
    const _ = i.getRenderTarget(), S = i.getActiveCubeFace(), L = i.getActiveMipmapLevel(), O = i.state;
    O.setBlending(0), O.buffers.color.setClear(1, 1, 1, 1), O.buffers.depth.setTest(!0), O.setScissorTest(!1);
    const F = d !== 3 && this.type === 3, H = d === 3 && this.type !== 3;
    for (let X = 0, k = b.length; X < k; X++) {
      const $ = b[X], G = $.shadow;
      if (G === void 0) {
        console.warn("THREE.WebGLShadowMap:", $, "has no shadow.");
        continue;
      }
      if (G.autoUpdate === !1 && G.needsUpdate === !1) continue;
      s.copy(G.mapSize);
      const nt = G.getFrameExtents();
      if (s.multiply(nt), r.copy(G.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / nt.x), s.x = r.x * nt.x, G.mapSize.x = r.x), s.y > h && (r.y = Math.floor(h / nt.y), s.y = r.y * nt.y, G.mapSize.y = r.y)), G.map === null || F === !0 || H === !0) {
        const _t = this.type !== 3 ? { minFilter: 1003, magFilter: 1003 } : {};
        G.map !== null && G.map.dispose(), G.map = new Tn(s.x, s.y, _t), G.map.texture.name = $.name + ".shadowMap", G.camera.updateProjectionMatrix();
      }
      i.setRenderTarget(G.map), i.clear();
      const j = G.getViewportCount();
      for (let _t = 0; _t < j; _t++) {
        const Rt = G.getViewport(_t);
        a.set(
          r.x * Rt.x,
          r.y * Rt.y,
          r.x * Rt.z,
          r.y * Rt.w
        ), O.viewport(a), G.updateMatrices($, _t), n = G.getFrustum(), y(R, P, G.camera, $, this.type);
      }
      G.isPointLightShadow !== !0 && this.type === 3 && T(G, P), G.needsUpdate = !1;
    }
    d = this.type, m.needsUpdate = !1, i.setRenderTarget(_, S, L);
  };
  function T(b, R) {
    const P = t.update(v);
    f.defines.VSM_SAMPLES !== b.blurSamples && (f.defines.VSM_SAMPLES = b.blurSamples, p.defines.VSM_SAMPLES = b.blurSamples, f.needsUpdate = !0, p.needsUpdate = !0), b.mapPass === null && (b.mapPass = new Tn(s.x, s.y)), f.uniforms.shadow_pass.value = b.map.texture, f.uniforms.resolution.value = b.mapSize, f.uniforms.radius.value = b.radius, i.setRenderTarget(b.mapPass), i.clear(), i.renderBufferDirect(R, null, P, f, v, null), p.uniforms.shadow_pass.value = b.mapPass.texture, p.uniforms.resolution.value = b.mapSize, p.uniforms.radius.value = b.radius, i.setRenderTarget(b.map), i.clear(), i.renderBufferDirect(R, null, P, p, v, null);
  }
  function E(b, R, P, _) {
    let S = null;
    const L = P.isPointLight === !0 ? b.customDistanceMaterial : b.customDepthMaterial;
    if (L !== void 0)
      S = L;
    else if (S = P.isPointLight === !0 ? l : o, i.localClippingEnabled && R.clipShadows === !0 && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0 || R.displacementMap && R.displacementScale !== 0 || R.alphaMap && R.alphaTest > 0 || R.map && R.alphaTest > 0) {
      const O = S.uuid, F = R.uuid;
      let H = c[O];
      H === void 0 && (H = {}, c[O] = H);
      let X = H[F];
      X === void 0 && (X = S.clone(), H[F] = X, R.addEventListener("dispose", A)), S = X;
    }
    if (S.visible = R.visible, S.wireframe = R.wireframe, _ === 3 ? S.side = R.shadowSide !== null ? R.shadowSide : R.side : S.side = R.shadowSide !== null ? R.shadowSide : u[R.side], S.alphaMap = R.alphaMap, S.alphaTest = R.alphaTest, S.map = R.map, S.clipShadows = R.clipShadows, S.clippingPlanes = R.clippingPlanes, S.clipIntersection = R.clipIntersection, S.displacementMap = R.displacementMap, S.displacementScale = R.displacementScale, S.displacementBias = R.displacementBias, S.wireframeLinewidth = R.wireframeLinewidth, S.linewidth = R.linewidth, P.isPointLight === !0 && S.isMeshDistanceMaterial === !0) {
      const O = i.properties.get(S);
      O.light = P;
    }
    return S;
  }
  function y(b, R, P, _, S) {
    if (b.visible === !1) return;
    if (b.layers.test(R.layers) && (b.isMesh || b.isLine || b.isPoints) && (b.castShadow || b.receiveShadow && S === 3) && (!b.frustumCulled || n.intersectsObject(b))) {
      b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse, b.matrixWorld);
      const F = t.update(b), H = b.material;
      if (Array.isArray(H)) {
        const X = F.groups;
        for (let k = 0, $ = X.length; k < $; k++) {
          const G = X[k], nt = H[G.materialIndex];
          if (nt && nt.visible) {
            const j = E(b, nt, _, S);
            b.onBeforeShadow(i, b, R, P, F, j, G), i.renderBufferDirect(P, null, F, j, b, G), b.onAfterShadow(i, b, R, P, F, j, G);
          }
        }
      } else if (H.visible) {
        const X = E(b, H, _, S);
        b.onBeforeShadow(i, b, R, P, F, X, null), i.renderBufferDirect(P, null, F, X, b, null), b.onAfterShadow(i, b, R, P, F, X, null);
      }
    }
    const O = b.children;
    for (let F = 0, H = O.length; F < H; F++)
      y(O[F], R, P, _, S);
  }
  function A(b) {
    b.target.removeEventListener("dispose", A);
    for (const P in c) {
      const _ = c[P], S = b.target.uuid;
      S in _ && (_[S].dispose(), delete _[S]);
    }
  }
}
const Mf = {
  0: 1,
  2: 6,
  4: 7,
  3: 5,
  1: 0,
  6: 2,
  7: 4,
  5: 3
};
function yf(i, t) {
  function e() {
    let D = !1;
    const rt = new $t();
    let W = null;
    const Z = new $t(0, 0, 0, 0);
    return {
      setMask: function(ct) {
        W !== ct && !D && (i.colorMask(ct, ct, ct, ct), W = ct);
      },
      setLocked: function(ct) {
        D = ct;
      },
      setClear: function(ct, lt, Pt, se, _e) {
        _e === !0 && (ct *= se, lt *= se, Pt *= se), rt.set(ct, lt, Pt, se), Z.equals(rt) === !1 && (i.clearColor(ct, lt, Pt, se), Z.copy(rt));
      },
      reset: function() {
        D = !1, W = null, Z.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let D = !1, rt = !1, W = null, Z = null, ct = null;
    return {
      setReversed: function(lt) {
        if (rt !== lt) {
          const Pt = t.get("EXT_clip_control");
          rt ? Pt.clipControlEXT(Pt.LOWER_LEFT_EXT, Pt.ZERO_TO_ONE_EXT) : Pt.clipControlEXT(Pt.LOWER_LEFT_EXT, Pt.NEGATIVE_ONE_TO_ONE_EXT);
          const se = ct;
          ct = null, this.setClear(se);
        }
        rt = lt;
      },
      getReversed: function() {
        return rt;
      },
      setTest: function(lt) {
        lt ? it(i.DEPTH_TEST) : Mt(i.DEPTH_TEST);
      },
      setMask: function(lt) {
        W !== lt && !D && (i.depthMask(lt), W = lt);
      },
      setFunc: function(lt) {
        if (rt && (lt = Mf[lt]), Z !== lt) {
          switch (lt) {
            case 0:
              i.depthFunc(i.NEVER);
              break;
            case 1:
              i.depthFunc(i.ALWAYS);
              break;
            case 2:
              i.depthFunc(i.LESS);
              break;
            case 3:
              i.depthFunc(i.LEQUAL);
              break;
            case 4:
              i.depthFunc(i.EQUAL);
              break;
            case 5:
              i.depthFunc(i.GEQUAL);
              break;
            case 6:
              i.depthFunc(i.GREATER);
              break;
            case 7:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          Z = lt;
        }
      },
      setLocked: function(lt) {
        D = lt;
      },
      setClear: function(lt) {
        ct !== lt && (rt && (lt = 1 - lt), i.clearDepth(lt), ct = lt);
      },
      reset: function() {
        D = !1, W = null, Z = null, ct = null, rt = !1;
      }
    };
  }
  function s() {
    let D = !1, rt = null, W = null, Z = null, ct = null, lt = null, Pt = null, se = null, _e = null;
    return {
      setTest: function(Jt) {
        D || (Jt ? it(i.STENCIL_TEST) : Mt(i.STENCIL_TEST));
      },
      setMask: function(Jt) {
        rt !== Jt && !D && (i.stencilMask(Jt), rt = Jt);
      },
      setFunc: function(Jt, Oe, Ze) {
        (W !== Jt || Z !== Oe || ct !== Ze) && (i.stencilFunc(Jt, Oe, Ze), W = Jt, Z = Oe, ct = Ze);
      },
      setOp: function(Jt, Oe, Ze) {
        (lt !== Jt || Pt !== Oe || se !== Ze) && (i.stencilOp(Jt, Oe, Ze), lt = Jt, Pt = Oe, se = Ze);
      },
      setLocked: function(Jt) {
        D = Jt;
      },
      setClear: function(Jt) {
        _e !== Jt && (i.clearStencil(Jt), _e = Jt);
      },
      reset: function() {
        D = !1, rt = null, W = null, Z = null, ct = null, lt = null, Pt = null, se = null, _e = null;
      }
    };
  }
  const r = new e(), a = new n(), o = new s(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let h = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), p = [], g = null, v = !1, m = null, d = null, T = null, E = null, y = null, A = null, b = null, R = new Bt(0, 0, 0), P = 0, _ = !1, S = null, L = null, O = null, F = null, H = null;
  const X = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let k = !1, $ = 0;
  const G = i.getParameter(i.VERSION);
  G.indexOf("WebGL") !== -1 ? ($ = parseFloat(/^WebGL (\d)/.exec(G)[1]), k = $ >= 1) : G.indexOf("OpenGL ES") !== -1 && ($ = parseFloat(/^OpenGL ES (\d)/.exec(G)[1]), k = $ >= 2);
  let nt = null, j = {};
  const _t = i.getParameter(i.SCISSOR_BOX), Rt = i.getParameter(i.VIEWPORT), Xt = new $t().fromArray(_t), q = new $t().fromArray(Rt);
  function et(D, rt, W, Z) {
    const ct = new Uint8Array(4), lt = i.createTexture();
    i.bindTexture(D, lt), i.texParameteri(D, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(D, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let Pt = 0; Pt < W; Pt++)
      D === i.TEXTURE_3D || D === i.TEXTURE_2D_ARRAY ? i.texImage3D(rt, 0, i.RGBA, 1, 1, Z, 0, i.RGBA, i.UNSIGNED_BYTE, ct) : i.texImage2D(rt + Pt, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, ct);
    return lt;
  }
  const gt = {};
  gt[i.TEXTURE_2D] = et(i.TEXTURE_2D, i.TEXTURE_2D, 1), gt[i.TEXTURE_CUBE_MAP] = et(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), gt[i.TEXTURE_2D_ARRAY] = et(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), gt[i.TEXTURE_3D] = et(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), it(i.DEPTH_TEST), a.setFunc(3), kt(!1), zt(1), it(i.CULL_FACE), I(0);
  function it(D) {
    h[D] !== !0 && (i.enable(D), h[D] = !0);
  }
  function Mt(D) {
    h[D] !== !1 && (i.disable(D), h[D] = !1);
  }
  function bt(D, rt) {
    return u[D] !== rt ? (i.bindFramebuffer(D, rt), u[D] = rt, D === i.DRAW_FRAMEBUFFER && (u[i.FRAMEBUFFER] = rt), D === i.FRAMEBUFFER && (u[i.DRAW_FRAMEBUFFER] = rt), !0) : !1;
  }
  function Ut(D, rt) {
    let W = p, Z = !1;
    if (D) {
      W = f.get(rt), W === void 0 && (W = [], f.set(rt, W));
      const ct = D.textures;
      if (W.length !== ct.length || W[0] !== i.COLOR_ATTACHMENT0) {
        for (let lt = 0, Pt = ct.length; lt < Pt; lt++)
          W[lt] = i.COLOR_ATTACHMENT0 + lt;
        W.length = ct.length, Z = !0;
      }
    } else
      W[0] !== i.BACK && (W[0] = i.BACK, Z = !0);
    Z && i.drawBuffers(W);
  }
  function ie(D) {
    return g !== D ? (i.useProgram(D), g = D, !0) : !1;
  }
  const Vt = {
    100: i.FUNC_ADD,
    101: i.FUNC_SUBTRACT,
    102: i.FUNC_REVERSE_SUBTRACT
  };
  Vt[103] = i.MIN, Vt[104] = i.MAX;
  const ae = {
    200: i.ZERO,
    201: i.ONE,
    202: i.SRC_COLOR,
    204: i.SRC_ALPHA,
    210: i.SRC_ALPHA_SATURATE,
    208: i.DST_COLOR,
    206: i.DST_ALPHA,
    203: i.ONE_MINUS_SRC_COLOR,
    205: i.ONE_MINUS_SRC_ALPHA,
    209: i.ONE_MINUS_DST_COLOR,
    207: i.ONE_MINUS_DST_ALPHA,
    211: i.CONSTANT_COLOR,
    212: i.ONE_MINUS_CONSTANT_COLOR,
    213: i.CONSTANT_ALPHA,
    214: i.ONE_MINUS_CONSTANT_ALPHA
  };
  function I(D, rt, W, Z, ct, lt, Pt, se, _e, Jt) {
    if (D === 0) {
      v === !0 && (Mt(i.BLEND), v = !1);
      return;
    }
    if (v === !1 && (it(i.BLEND), v = !0), D !== 5) {
      if (D !== m || Jt !== _) {
        if ((d !== 100 || y !== 100) && (i.blendEquation(i.FUNC_ADD), d = 100, y = 100), Jt)
          switch (D) {
            case 1:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case 2:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case 3:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case 4:
              i.blendFuncSeparate(i.ZERO, i.SRC_COLOR, i.ZERO, i.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", D);
              break;
          }
        else
          switch (D) {
            case 1:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case 2:
              i.blendFunc(i.SRC_ALPHA, i.ONE);
              break;
            case 3:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case 4:
              i.blendFunc(i.ZERO, i.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", D);
              break;
          }
        T = null, E = null, A = null, b = null, R.set(0, 0, 0), P = 0, m = D, _ = Jt;
      }
      return;
    }
    ct = ct || rt, lt = lt || W, Pt = Pt || Z, (rt !== d || ct !== y) && (i.blendEquationSeparate(Vt[rt], Vt[ct]), d = rt, y = ct), (W !== T || Z !== E || lt !== A || Pt !== b) && (i.blendFuncSeparate(ae[W], ae[Z], ae[lt], ae[Pt]), T = W, E = Z, A = lt, b = Pt), (se.equals(R) === !1 || _e !== P) && (i.blendColor(se.r, se.g, se.b, _e), R.copy(se), P = _e), m = D, _ = !1;
  }
  function De(D, rt) {
    D.side === 2 ? Mt(i.CULL_FACE) : it(i.CULL_FACE);
    let W = D.side === 1;
    rt && (W = !W), kt(W), D.blending === 1 && D.transparent === !1 ? I(0) : I(D.blending, D.blendEquation, D.blendSrc, D.blendDst, D.blendEquationAlpha, D.blendSrcAlpha, D.blendDstAlpha, D.blendColor, D.blendAlpha, D.premultipliedAlpha), a.setFunc(D.depthFunc), a.setTest(D.depthTest), a.setMask(D.depthWrite), r.setMask(D.colorWrite);
    const Z = D.stencilWrite;
    o.setTest(Z), Z && (o.setMask(D.stencilWriteMask), o.setFunc(D.stencilFunc, D.stencilRef, D.stencilFuncMask), o.setOp(D.stencilFail, D.stencilZFail, D.stencilZPass)), ee(D.polygonOffset, D.polygonOffsetFactor, D.polygonOffsetUnits), D.alphaToCoverage === !0 ? it(i.SAMPLE_ALPHA_TO_COVERAGE) : Mt(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function kt(D) {
    S !== D && (D ? i.frontFace(i.CW) : i.frontFace(i.CCW), S = D);
  }
  function zt(D) {
    D !== 0 ? (it(i.CULL_FACE), D !== L && (D === 1 ? i.cullFace(i.BACK) : D === 2 ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : Mt(i.CULL_FACE), L = D;
  }
  function St(D) {
    D !== O && (k && i.lineWidth(D), O = D);
  }
  function ee(D, rt, W) {
    D ? (it(i.POLYGON_OFFSET_FILL), (F !== rt || H !== W) && (i.polygonOffset(rt, W), F = rt, H = W)) : Mt(i.POLYGON_OFFSET_FILL);
  }
  function xt(D) {
    D ? it(i.SCISSOR_TEST) : Mt(i.SCISSOR_TEST);
  }
  function w(D) {
    D === void 0 && (D = i.TEXTURE0 + X - 1), nt !== D && (i.activeTexture(D), nt = D);
  }
  function x(D, rt, W) {
    W === void 0 && (nt === null ? W = i.TEXTURE0 + X - 1 : W = nt);
    let Z = j[W];
    Z === void 0 && (Z = { type: void 0, texture: void 0 }, j[W] = Z), (Z.type !== D || Z.texture !== rt) && (nt !== W && (i.activeTexture(W), nt = W), i.bindTexture(D, rt || gt[D]), Z.type = D, Z.texture = rt);
  }
  function B() {
    const D = j[nt];
    D !== void 0 && D.type !== void 0 && (i.bindTexture(D.type, null), D.type = void 0, D.texture = void 0);
  }
  function K() {
    try {
      i.compressedTexImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function J() {
    try {
      i.compressedTexImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Y() {
    try {
      i.texSubImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function vt() {
    try {
      i.texSubImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function ot() {
    try {
      i.compressedTexSubImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function dt() {
    try {
      i.compressedTexSubImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Ht() {
    try {
      i.texStorage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function tt() {
    try {
      i.texStorage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function ft() {
    try {
      i.texImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Tt() {
    try {
      i.texImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function wt(D) {
    Xt.equals(D) === !1 && (i.scissor(D.x, D.y, D.z, D.w), Xt.copy(D));
  }
  function pt(D) {
    q.equals(D) === !1 && (i.viewport(D.x, D.y, D.z, D.w), q.copy(D));
  }
  function Gt(D, rt) {
    let W = c.get(rt);
    W === void 0 && (W = /* @__PURE__ */ new WeakMap(), c.set(rt, W));
    let Z = W.get(D);
    Z === void 0 && (Z = i.getUniformBlockIndex(rt, D.name), W.set(D, Z));
  }
  function It(D, rt) {
    const Z = c.get(rt).get(D);
    l.get(rt) !== Z && (i.uniformBlockBinding(rt, Z, D.__bindingPointIndex), l.set(rt, Z));
  }
  function te() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), a.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), h = {}, nt = null, j = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), p = [], g = null, v = !1, m = null, d = null, T = null, E = null, y = null, A = null, b = null, R = new Bt(0, 0, 0), P = 0, _ = !1, S = null, L = null, O = null, F = null, H = null, Xt.set(0, 0, i.canvas.width, i.canvas.height), q.set(0, 0, i.canvas.width, i.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return {
    buffers: {
      color: r,
      depth: a,
      stencil: o
    },
    enable: it,
    disable: Mt,
    bindFramebuffer: bt,
    drawBuffers: Ut,
    useProgram: ie,
    setBlending: I,
    setMaterial: De,
    setFlipSided: kt,
    setCullFace: zt,
    setLineWidth: St,
    setPolygonOffset: ee,
    setScissorTest: xt,
    activeTexture: w,
    bindTexture: x,
    unbindTexture: B,
    compressedTexImage2D: K,
    compressedTexImage3D: J,
    texImage2D: ft,
    texImage3D: Tt,
    updateUBOMapping: Gt,
    uniformBlockBinding: It,
    texStorage2D: Ht,
    texStorage3D: tt,
    texSubImage2D: Y,
    texSubImage3D: vt,
    compressedTexSubImage2D: ot,
    compressedTexSubImage3D: dt,
    scissor: wt,
    viewport: pt,
    reset: te
  };
}
function Ef(i, t, e, n, s, r, a) {
  const o = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new ht(), h = /* @__PURE__ */ new WeakMap();
  let u;
  const f = /* @__PURE__ */ new WeakMap();
  let p = !1;
  try {
    p = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(w, x) {
    return p ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(w, x)
    ) : Qi("canvas");
  }
  function v(w, x, B) {
    let K = 1;
    const J = xt(w);
    if ((J.width > B || J.height > B) && (K = B / Math.max(J.width, J.height)), K < 1)
      if (typeof HTMLImageElement < "u" && w instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && w instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && w instanceof ImageBitmap || typeof VideoFrame < "u" && w instanceof VideoFrame) {
        const Y = Math.floor(K * J.width), vt = Math.floor(K * J.height);
        u === void 0 && (u = g(Y, vt));
        const ot = x ? g(Y, vt) : u;
        return ot.width = Y, ot.height = vt, ot.getContext("2d").drawImage(w, 0, 0, Y, vt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + J.width + "x" + J.height + ") to (" + Y + "x" + vt + ")."), ot;
      } else
        return "data" in w && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + J.width + "x" + J.height + ")."), w;
    return w;
  }
  function m(w) {
    return w.generateMipmaps;
  }
  function d(w) {
    i.generateMipmap(w);
  }
  function T(w) {
    return w.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : w.isWebGL3DRenderTarget ? i.TEXTURE_3D : w.isWebGLArrayRenderTarget || w.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function E(w, x, B, K, J = !1) {
    if (w !== null) {
      if (i[w] !== void 0) return i[w];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + w + "'");
    }
    let Y = x;
    if (x === i.RED && (B === i.FLOAT && (Y = i.R32F), B === i.HALF_FLOAT && (Y = i.R16F), B === i.UNSIGNED_BYTE && (Y = i.R8)), x === i.RED_INTEGER && (B === i.UNSIGNED_BYTE && (Y = i.R8UI), B === i.UNSIGNED_SHORT && (Y = i.R16UI), B === i.UNSIGNED_INT && (Y = i.R32UI), B === i.BYTE && (Y = i.R8I), B === i.SHORT && (Y = i.R16I), B === i.INT && (Y = i.R32I)), x === i.RG && (B === i.FLOAT && (Y = i.RG32F), B === i.HALF_FLOAT && (Y = i.RG16F), B === i.UNSIGNED_BYTE && (Y = i.RG8)), x === i.RG_INTEGER && (B === i.UNSIGNED_BYTE && (Y = i.RG8UI), B === i.UNSIGNED_SHORT && (Y = i.RG16UI), B === i.UNSIGNED_INT && (Y = i.RG32UI), B === i.BYTE && (Y = i.RG8I), B === i.SHORT && (Y = i.RG16I), B === i.INT && (Y = i.RG32I)), x === i.RGB_INTEGER && (B === i.UNSIGNED_BYTE && (Y = i.RGB8UI), B === i.UNSIGNED_SHORT && (Y = i.RGB16UI), B === i.UNSIGNED_INT && (Y = i.RGB32UI), B === i.BYTE && (Y = i.RGB8I), B === i.SHORT && (Y = i.RGB16I), B === i.INT && (Y = i.RGB32I)), x === i.RGBA_INTEGER && (B === i.UNSIGNED_BYTE && (Y = i.RGBA8UI), B === i.UNSIGNED_SHORT && (Y = i.RGBA16UI), B === i.UNSIGNED_INT && (Y = i.RGBA32UI), B === i.BYTE && (Y = i.RGBA8I), B === i.SHORT && (Y = i.RGBA16I), B === i.INT && (Y = i.RGBA32I)), x === i.RGB && B === i.UNSIGNED_INT_5_9_9_9_REV && (Y = i.RGB9_E5), x === i.RGBA) {
      const vt = J ? ji : Yt.getTransfer(K);
      B === i.FLOAT && (Y = i.RGBA32F), B === i.HALF_FLOAT && (Y = i.RGBA16F), B === i.UNSIGNED_BYTE && (Y = vt === Qt ? i.SRGB8_ALPHA8 : i.RGBA8), B === i.UNSIGNED_SHORT_4_4_4_4 && (Y = i.RGBA4), B === i.UNSIGNED_SHORT_5_5_5_1 && (Y = i.RGB5_A1);
    }
    return (Y === i.R16F || Y === i.R32F || Y === i.RG16F || Y === i.RG32F || Y === i.RGBA16F || Y === i.RGBA32F) && t.get("EXT_color_buffer_float"), Y;
  }
  function y(w, x) {
    let B;
    return w ? x === null || x === 1014 || x === 1020 ? B = i.DEPTH24_STENCIL8 : x === 1015 ? B = i.DEPTH32F_STENCIL8 : x === 1012 && (B = i.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : x === null || x === 1014 || x === 1020 ? B = i.DEPTH_COMPONENT24 : x === 1015 ? B = i.DEPTH_COMPONENT32F : x === 1012 && (B = i.DEPTH_COMPONENT16), B;
  }
  function A(w, x) {
    return m(w) === !0 || w.isFramebufferTexture && w.minFilter !== 1003 && w.minFilter !== 1006 ? Math.log2(Math.max(x.width, x.height)) + 1 : w.mipmaps !== void 0 && w.mipmaps.length > 0 ? w.mipmaps.length : w.isCompressedTexture && Array.isArray(w.image) ? x.mipmaps.length : 1;
  }
  function b(w) {
    const x = w.target;
    x.removeEventListener("dispose", b), P(x), x.isVideoTexture && h.delete(x);
  }
  function R(w) {
    const x = w.target;
    x.removeEventListener("dispose", R), S(x);
  }
  function P(w) {
    const x = n.get(w);
    if (x.__webglInit === void 0) return;
    const B = w.source, K = f.get(B);
    if (K) {
      const J = K[x.__cacheKey];
      J.usedTimes--, J.usedTimes === 0 && _(w), Object.keys(K).length === 0 && f.delete(B);
    }
    n.remove(w);
  }
  function _(w) {
    const x = n.get(w);
    i.deleteTexture(x.__webglTexture);
    const B = w.source, K = f.get(B);
    delete K[x.__cacheKey], a.memory.textures--;
  }
  function S(w) {
    const x = n.get(w);
    if (w.depthTexture && (w.depthTexture.dispose(), n.remove(w.depthTexture)), w.isWebGLCubeRenderTarget)
      for (let K = 0; K < 6; K++) {
        if (Array.isArray(x.__webglFramebuffer[K]))
          for (let J = 0; J < x.__webglFramebuffer[K].length; J++) i.deleteFramebuffer(x.__webglFramebuffer[K][J]);
        else
          i.deleteFramebuffer(x.__webglFramebuffer[K]);
        x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer[K]);
      }
    else {
      if (Array.isArray(x.__webglFramebuffer))
        for (let K = 0; K < x.__webglFramebuffer.length; K++) i.deleteFramebuffer(x.__webglFramebuffer[K]);
      else
        i.deleteFramebuffer(x.__webglFramebuffer);
      if (x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer), x.__webglMultisampledFramebuffer && i.deleteFramebuffer(x.__webglMultisampledFramebuffer), x.__webglColorRenderbuffer)
        for (let K = 0; K < x.__webglColorRenderbuffer.length; K++)
          x.__webglColorRenderbuffer[K] && i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);
      x.__webglDepthRenderbuffer && i.deleteRenderbuffer(x.__webglDepthRenderbuffer);
    }
    const B = w.textures;
    for (let K = 0, J = B.length; K < J; K++) {
      const Y = n.get(B[K]);
      Y.__webglTexture && (i.deleteTexture(Y.__webglTexture), a.memory.textures--), n.remove(B[K]);
    }
    n.remove(w);
  }
  let L = 0;
  function O() {
    L = 0;
  }
  function F() {
    const w = L;
    return w >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + w + " texture units while this GPU supports only " + s.maxTextures), L += 1, w;
  }
  function H(w) {
    const x = [];
    return x.push(w.wrapS), x.push(w.wrapT), x.push(w.wrapR || 0), x.push(w.magFilter), x.push(w.minFilter), x.push(w.anisotropy), x.push(w.internalFormat), x.push(w.format), x.push(w.type), x.push(w.generateMipmaps), x.push(w.premultiplyAlpha), x.push(w.flipY), x.push(w.unpackAlignment), x.push(w.colorSpace), x.join();
  }
  function X(w, x) {
    const B = n.get(w);
    if (w.isVideoTexture && St(w), w.isRenderTargetTexture === !1 && w.version > 0 && B.__version !== w.version) {
      const K = w.image;
      if (K === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (K.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        q(B, w, x);
        return;
      }
    }
    e.bindTexture(i.TEXTURE_2D, B.__webglTexture, i.TEXTURE0 + x);
  }
  function k(w, x) {
    const B = n.get(w);
    if (w.version > 0 && B.__version !== w.version) {
      q(B, w, x);
      return;
    }
    e.bindTexture(i.TEXTURE_2D_ARRAY, B.__webglTexture, i.TEXTURE0 + x);
  }
  function $(w, x) {
    const B = n.get(w);
    if (w.version > 0 && B.__version !== w.version) {
      q(B, w, x);
      return;
    }
    e.bindTexture(i.TEXTURE_3D, B.__webglTexture, i.TEXTURE0 + x);
  }
  function G(w, x) {
    const B = n.get(w);
    if (w.version > 0 && B.__version !== w.version) {
      et(B, w, x);
      return;
    }
    e.bindTexture(i.TEXTURE_CUBE_MAP, B.__webglTexture, i.TEXTURE0 + x);
  }
  const nt = {
    1e3: i.REPEAT,
    1001: i.CLAMP_TO_EDGE,
    1002: i.MIRRORED_REPEAT
  }, j = {
    1003: i.NEAREST,
    1004: i.NEAREST_MIPMAP_NEAREST,
    1005: i.NEAREST_MIPMAP_LINEAR,
    1006: i.LINEAR,
    1007: i.LINEAR_MIPMAP_NEAREST,
    1008: i.LINEAR_MIPMAP_LINEAR
  }, _t = {
    512: i.NEVER,
    519: i.ALWAYS,
    513: i.LESS,
    515: i.LEQUAL,
    514: i.EQUAL,
    518: i.GEQUAL,
    516: i.GREATER,
    517: i.NOTEQUAL
  };
  function Rt(w, x) {
    if (x.type === 1015 && t.has("OES_texture_float_linear") === !1 && (x.magFilter === 1006 || x.magFilter === 1007 || x.magFilter === 1005 || x.magFilter === 1008 || x.minFilter === 1006 || x.minFilter === 1007 || x.minFilter === 1005 || x.minFilter === 1008) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(w, i.TEXTURE_WRAP_S, nt[x.wrapS]), i.texParameteri(w, i.TEXTURE_WRAP_T, nt[x.wrapT]), (w === i.TEXTURE_3D || w === i.TEXTURE_2D_ARRAY) && i.texParameteri(w, i.TEXTURE_WRAP_R, nt[x.wrapR]), i.texParameteri(w, i.TEXTURE_MAG_FILTER, j[x.magFilter]), i.texParameteri(w, i.TEXTURE_MIN_FILTER, j[x.minFilter]), x.compareFunction && (i.texParameteri(w, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(w, i.TEXTURE_COMPARE_FUNC, _t[x.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (x.magFilter === 1003 || x.minFilter !== 1005 && x.minFilter !== 1008 || x.type === 1015 && t.has("OES_texture_float_linear") === !1) return;
      if (x.anisotropy > 1 || n.get(x).__currentAnisotropy) {
        const B = t.get("EXT_texture_filter_anisotropic");
        i.texParameterf(w, B.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(x.anisotropy, s.getMaxAnisotropy())), n.get(x).__currentAnisotropy = x.anisotropy;
      }
    }
  }
  function Xt(w, x) {
    let B = !1;
    w.__webglInit === void 0 && (w.__webglInit = !0, x.addEventListener("dispose", b));
    const K = x.source;
    let J = f.get(K);
    J === void 0 && (J = {}, f.set(K, J));
    const Y = H(x);
    if (Y !== w.__cacheKey) {
      J[Y] === void 0 && (J[Y] = {
        texture: i.createTexture(),
        usedTimes: 0
      }, a.memory.textures++, B = !0), J[Y].usedTimes++;
      const vt = J[w.__cacheKey];
      vt !== void 0 && (J[w.__cacheKey].usedTimes--, vt.usedTimes === 0 && _(x)), w.__cacheKey = Y, w.__webglTexture = J[Y].texture;
    }
    return B;
  }
  function q(w, x, B) {
    let K = i.TEXTURE_2D;
    (x.isDataArrayTexture || x.isCompressedArrayTexture) && (K = i.TEXTURE_2D_ARRAY), x.isData3DTexture && (K = i.TEXTURE_3D);
    const J = Xt(w, x), Y = x.source;
    e.bindTexture(K, w.__webglTexture, i.TEXTURE0 + B);
    const vt = n.get(Y);
    if (Y.version !== vt.__version || J === !0) {
      e.activeTexture(i.TEXTURE0 + B);
      const ot = Yt.getPrimaries(Yt.workingColorSpace), dt = x.colorSpace === "" ? null : Yt.getPrimaries(x.colorSpace), Ht = x.colorSpace === "" || ot === dt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ht);
      let tt = v(x.image, !1, s.maxTextureSize);
      tt = ee(x, tt);
      const ft = r.convert(x.format, x.colorSpace), Tt = r.convert(x.type);
      let wt = E(x.internalFormat, ft, Tt, x.colorSpace, x.isVideoTexture);
      Rt(K, x);
      let pt;
      const Gt = x.mipmaps, It = x.isVideoTexture !== !0, te = vt.__version === void 0 || J === !0, D = Y.dataReady, rt = A(x, tt);
      if (x.isDepthTexture)
        wt = y(x.format === 1027, x.type), te && (It ? e.texStorage2D(i.TEXTURE_2D, 1, wt, tt.width, tt.height) : e.texImage2D(i.TEXTURE_2D, 0, wt, tt.width, tt.height, 0, ft, Tt, null));
      else if (x.isDataTexture)
        if (Gt.length > 0) {
          It && te && e.texStorage2D(i.TEXTURE_2D, rt, wt, Gt[0].width, Gt[0].height);
          for (let W = 0, Z = Gt.length; W < Z; W++)
            pt = Gt[W], It ? D && e.texSubImage2D(i.TEXTURE_2D, W, 0, 0, pt.width, pt.height, ft, Tt, pt.data) : e.texImage2D(i.TEXTURE_2D, W, wt, pt.width, pt.height, 0, ft, Tt, pt.data);
          x.generateMipmaps = !1;
        } else
          It ? (te && e.texStorage2D(i.TEXTURE_2D, rt, wt, tt.width, tt.height), D && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, tt.width, tt.height, ft, Tt, tt.data)) : e.texImage2D(i.TEXTURE_2D, 0, wt, tt.width, tt.height, 0, ft, Tt, tt.data);
      else if (x.isCompressedTexture)
        if (x.isCompressedArrayTexture) {
          It && te && e.texStorage3D(i.TEXTURE_2D_ARRAY, rt, wt, Gt[0].width, Gt[0].height, tt.depth);
          for (let W = 0, Z = Gt.length; W < Z; W++)
            if (pt = Gt[W], x.format !== 1023)
              if (ft !== null)
                if (It) {
                  if (D)
                    if (x.layerUpdates.size > 0) {
                      const ct = aa(pt.width, pt.height, x.format, x.type);
                      for (const lt of x.layerUpdates) {
                        const Pt = pt.data.subarray(
                          lt * ct / pt.data.BYTES_PER_ELEMENT,
                          (lt + 1) * ct / pt.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, W, 0, 0, lt, pt.width, pt.height, 1, ft, Pt);
                      }
                      x.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, W, 0, 0, 0, pt.width, pt.height, tt.depth, ft, pt.data);
                } else
                  e.compressedTexImage3D(i.TEXTURE_2D_ARRAY, W, wt, pt.width, pt.height, tt.depth, 0, pt.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              It ? D && e.texSubImage3D(i.TEXTURE_2D_ARRAY, W, 0, 0, 0, pt.width, pt.height, tt.depth, ft, Tt, pt.data) : e.texImage3D(i.TEXTURE_2D_ARRAY, W, wt, pt.width, pt.height, tt.depth, 0, ft, Tt, pt.data);
        } else {
          It && te && e.texStorage2D(i.TEXTURE_2D, rt, wt, Gt[0].width, Gt[0].height);
          for (let W = 0, Z = Gt.length; W < Z; W++)
            pt = Gt[W], x.format !== 1023 ? ft !== null ? It ? D && e.compressedTexSubImage2D(i.TEXTURE_2D, W, 0, 0, pt.width, pt.height, ft, pt.data) : e.compressedTexImage2D(i.TEXTURE_2D, W, wt, pt.width, pt.height, 0, pt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : It ? D && e.texSubImage2D(i.TEXTURE_2D, W, 0, 0, pt.width, pt.height, ft, Tt, pt.data) : e.texImage2D(i.TEXTURE_2D, W, wt, pt.width, pt.height, 0, ft, Tt, pt.data);
        }
      else if (x.isDataArrayTexture)
        if (It) {
          if (te && e.texStorage3D(i.TEXTURE_2D_ARRAY, rt, wt, tt.width, tt.height, tt.depth), D)
            if (x.layerUpdates.size > 0) {
              const W = aa(tt.width, tt.height, x.format, x.type);
              for (const Z of x.layerUpdates) {
                const ct = tt.data.subarray(
                  Z * W / tt.data.BYTES_PER_ELEMENT,
                  (Z + 1) * W / tt.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, Z, tt.width, tt.height, 1, ft, Tt, ct);
              }
              x.clearLayerUpdates();
            } else
              e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, tt.width, tt.height, tt.depth, ft, Tt, tt.data);
        } else
          e.texImage3D(i.TEXTURE_2D_ARRAY, 0, wt, tt.width, tt.height, tt.depth, 0, ft, Tt, tt.data);
      else if (x.isData3DTexture)
        It ? (te && e.texStorage3D(i.TEXTURE_3D, rt, wt, tt.width, tt.height, tt.depth), D && e.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, tt.width, tt.height, tt.depth, ft, Tt, tt.data)) : e.texImage3D(i.TEXTURE_3D, 0, wt, tt.width, tt.height, tt.depth, 0, ft, Tt, tt.data);
      else if (x.isFramebufferTexture) {
        if (te)
          if (It)
            e.texStorage2D(i.TEXTURE_2D, rt, wt, tt.width, tt.height);
          else {
            let W = tt.width, Z = tt.height;
            for (let ct = 0; ct < rt; ct++)
              e.texImage2D(i.TEXTURE_2D, ct, wt, W, Z, 0, ft, Tt, null), W >>= 1, Z >>= 1;
          }
      } else if (Gt.length > 0) {
        if (It && te) {
          const W = xt(Gt[0]);
          e.texStorage2D(i.TEXTURE_2D, rt, wt, W.width, W.height);
        }
        for (let W = 0, Z = Gt.length; W < Z; W++)
          pt = Gt[W], It ? D && e.texSubImage2D(i.TEXTURE_2D, W, 0, 0, ft, Tt, pt) : e.texImage2D(i.TEXTURE_2D, W, wt, ft, Tt, pt);
        x.generateMipmaps = !1;
      } else if (It) {
        if (te) {
          const W = xt(tt);
          e.texStorage2D(i.TEXTURE_2D, rt, wt, W.width, W.height);
        }
        D && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, ft, Tt, tt);
      } else
        e.texImage2D(i.TEXTURE_2D, 0, wt, ft, Tt, tt);
      m(x) && d(K), vt.__version = Y.version, x.onUpdate && x.onUpdate(x);
    }
    w.__version = x.version;
  }
  function et(w, x, B) {
    if (x.image.length !== 6) return;
    const K = Xt(w, x), J = x.source;
    e.bindTexture(i.TEXTURE_CUBE_MAP, w.__webglTexture, i.TEXTURE0 + B);
    const Y = n.get(J);
    if (J.version !== Y.__version || K === !0) {
      e.activeTexture(i.TEXTURE0 + B);
      const vt = Yt.getPrimaries(Yt.workingColorSpace), ot = x.colorSpace === "" ? null : Yt.getPrimaries(x.colorSpace), dt = x.colorSpace === "" || vt === ot ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, dt);
      const Ht = x.isCompressedTexture || x.image[0].isCompressedTexture, tt = x.image[0] && x.image[0].isDataTexture, ft = [];
      for (let Z = 0; Z < 6; Z++)
        !Ht && !tt ? ft[Z] = v(x.image[Z], !0, s.maxCubemapSize) : ft[Z] = tt ? x.image[Z].image : x.image[Z], ft[Z] = ee(x, ft[Z]);
      const Tt = ft[0], wt = r.convert(x.format, x.colorSpace), pt = r.convert(x.type), Gt = E(x.internalFormat, wt, pt, x.colorSpace), It = x.isVideoTexture !== !0, te = Y.__version === void 0 || K === !0, D = J.dataReady;
      let rt = A(x, Tt);
      Rt(i.TEXTURE_CUBE_MAP, x);
      let W;
      if (Ht) {
        It && te && e.texStorage2D(i.TEXTURE_CUBE_MAP, rt, Gt, Tt.width, Tt.height);
        for (let Z = 0; Z < 6; Z++) {
          W = ft[Z].mipmaps;
          for (let ct = 0; ct < W.length; ct++) {
            const lt = W[ct];
            x.format !== 1023 ? wt !== null ? It ? D && e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ct, 0, 0, lt.width, lt.height, wt, lt.data) : e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ct, Gt, lt.width, lt.height, 0, lt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : It ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ct, 0, 0, lt.width, lt.height, wt, pt, lt.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ct, Gt, lt.width, lt.height, 0, wt, pt, lt.data);
          }
        }
      } else {
        if (W = x.mipmaps, It && te) {
          W.length > 0 && rt++;
          const Z = xt(ft[0]);
          e.texStorage2D(i.TEXTURE_CUBE_MAP, rt, Gt, Z.width, Z.height);
        }
        for (let Z = 0; Z < 6; Z++)
          if (tt) {
            It ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, 0, 0, 0, ft[Z].width, ft[Z].height, wt, pt, ft[Z].data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, 0, Gt, ft[Z].width, ft[Z].height, 0, wt, pt, ft[Z].data);
            for (let ct = 0; ct < W.length; ct++) {
              const Pt = W[ct].image[Z].image;
              It ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ct + 1, 0, 0, Pt.width, Pt.height, wt, pt, Pt.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ct + 1, Gt, Pt.width, Pt.height, 0, wt, pt, Pt.data);
            }
          } else {
            It ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, 0, 0, 0, wt, pt, ft[Z]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, 0, Gt, wt, pt, ft[Z]);
            for (let ct = 0; ct < W.length; ct++) {
              const lt = W[ct];
              It ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ct + 1, 0, 0, wt, pt, lt.image[Z]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, ct + 1, Gt, wt, pt, lt.image[Z]);
            }
          }
      }
      m(x) && d(i.TEXTURE_CUBE_MAP), Y.__version = J.version, x.onUpdate && x.onUpdate(x);
    }
    w.__version = x.version;
  }
  function gt(w, x, B, K, J, Y) {
    const vt = r.convert(B.format, B.colorSpace), ot = r.convert(B.type), dt = E(B.internalFormat, vt, ot, B.colorSpace), Ht = n.get(x), tt = n.get(B);
    if (tt.__renderTarget = x, !Ht.__hasExternalTextures) {
      const ft = Math.max(1, x.width >> Y), Tt = Math.max(1, x.height >> Y);
      J === i.TEXTURE_3D || J === i.TEXTURE_2D_ARRAY ? e.texImage3D(J, Y, dt, ft, Tt, x.depth, 0, vt, ot, null) : e.texImage2D(J, Y, dt, ft, Tt, 0, vt, ot, null);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, w), zt(x) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, K, J, tt.__webglTexture, 0, kt(x)) : (J === i.TEXTURE_2D || J >= i.TEXTURE_CUBE_MAP_POSITIVE_X && J <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, K, J, tt.__webglTexture, Y), e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function it(w, x, B) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, w), x.depthBuffer) {
      const K = x.depthTexture, J = K && K.isDepthTexture ? K.type : null, Y = y(x.stencilBuffer, J), vt = x.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, ot = kt(x);
      zt(x) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ot, Y, x.width, x.height) : B ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ot, Y, x.width, x.height) : i.renderbufferStorage(i.RENDERBUFFER, Y, x.width, x.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, vt, i.RENDERBUFFER, w);
    } else {
      const K = x.textures;
      for (let J = 0; J < K.length; J++) {
        const Y = K[J], vt = r.convert(Y.format, Y.colorSpace), ot = r.convert(Y.type), dt = E(Y.internalFormat, vt, ot, Y.colorSpace), Ht = kt(x);
        B && zt(x) === !1 ? i.renderbufferStorageMultisample(i.RENDERBUFFER, Ht, dt, x.width, x.height) : zt(x) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, Ht, dt, x.width, x.height) : i.renderbufferStorage(i.RENDERBUFFER, dt, x.width, x.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function Mt(w, x) {
    if (x && x.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(i.FRAMEBUFFER, w), !(x.depthTexture && x.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const K = n.get(x.depthTexture);
    K.__renderTarget = x, (!K.__webglTexture || x.depthTexture.image.width !== x.width || x.depthTexture.image.height !== x.height) && (x.depthTexture.image.width = x.width, x.depthTexture.image.height = x.height, x.depthTexture.needsUpdate = !0), X(x.depthTexture, 0);
    const J = K.__webglTexture, Y = kt(x);
    if (x.depthTexture.format === 1026)
      zt(x) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, J, 0, Y) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, J, 0);
    else if (x.depthTexture.format === 1027)
      zt(x) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, J, 0, Y) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, J, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function bt(w) {
    const x = n.get(w), B = w.isWebGLCubeRenderTarget === !0;
    if (x.__boundDepthTexture !== w.depthTexture) {
      const K = w.depthTexture;
      if (x.__depthDisposeCallback && x.__depthDisposeCallback(), K) {
        const J = () => {
          delete x.__boundDepthTexture, delete x.__depthDisposeCallback, K.removeEventListener("dispose", J);
        };
        K.addEventListener("dispose", J), x.__depthDisposeCallback = J;
      }
      x.__boundDepthTexture = K;
    }
    if (w.depthTexture && !x.__autoAllocateDepthBuffer) {
      if (B) throw new Error("target.depthTexture not supported in Cube render targets");
      Mt(x.__webglFramebuffer, w);
    } else if (B) {
      x.__webglDepthbuffer = [];
      for (let K = 0; K < 6; K++)
        if (e.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer[K]), x.__webglDepthbuffer[K] === void 0)
          x.__webglDepthbuffer[K] = i.createRenderbuffer(), it(x.__webglDepthbuffer[K], w, !1);
        else {
          const J = w.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Y = x.__webglDepthbuffer[K];
          i.bindRenderbuffer(i.RENDERBUFFER, Y), i.framebufferRenderbuffer(i.FRAMEBUFFER, J, i.RENDERBUFFER, Y);
        }
    } else if (e.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer), x.__webglDepthbuffer === void 0)
      x.__webglDepthbuffer = i.createRenderbuffer(), it(x.__webglDepthbuffer, w, !1);
    else {
      const K = w.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, J = x.__webglDepthbuffer;
      i.bindRenderbuffer(i.RENDERBUFFER, J), i.framebufferRenderbuffer(i.FRAMEBUFFER, K, i.RENDERBUFFER, J);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Ut(w, x, B) {
    const K = n.get(w);
    x !== void 0 && gt(K.__webglFramebuffer, w, w.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), B !== void 0 && bt(w);
  }
  function ie(w) {
    const x = w.texture, B = n.get(w), K = n.get(x);
    w.addEventListener("dispose", R);
    const J = w.textures, Y = w.isWebGLCubeRenderTarget === !0, vt = J.length > 1;
    if (vt || (K.__webglTexture === void 0 && (K.__webglTexture = i.createTexture()), K.__version = x.version, a.memory.textures++), Y) {
      B.__webglFramebuffer = [];
      for (let ot = 0; ot < 6; ot++)
        if (x.mipmaps && x.mipmaps.length > 0) {
          B.__webglFramebuffer[ot] = [];
          for (let dt = 0; dt < x.mipmaps.length; dt++)
            B.__webglFramebuffer[ot][dt] = i.createFramebuffer();
        } else
          B.__webglFramebuffer[ot] = i.createFramebuffer();
    } else {
      if (x.mipmaps && x.mipmaps.length > 0) {
        B.__webglFramebuffer = [];
        for (let ot = 0; ot < x.mipmaps.length; ot++)
          B.__webglFramebuffer[ot] = i.createFramebuffer();
      } else
        B.__webglFramebuffer = i.createFramebuffer();
      if (vt)
        for (let ot = 0, dt = J.length; ot < dt; ot++) {
          const Ht = n.get(J[ot]);
          Ht.__webglTexture === void 0 && (Ht.__webglTexture = i.createTexture(), a.memory.textures++);
        }
      if (w.samples > 0 && zt(w) === !1) {
        B.__webglMultisampledFramebuffer = i.createFramebuffer(), B.__webglColorRenderbuffer = [], e.bindFramebuffer(i.FRAMEBUFFER, B.__webglMultisampledFramebuffer);
        for (let ot = 0; ot < J.length; ot++) {
          const dt = J[ot];
          B.__webglColorRenderbuffer[ot] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, B.__webglColorRenderbuffer[ot]);
          const Ht = r.convert(dt.format, dt.colorSpace), tt = r.convert(dt.type), ft = E(dt.internalFormat, Ht, tt, dt.colorSpace, w.isXRRenderTarget === !0), Tt = kt(w);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, Tt, ft, w.width, w.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ot, i.RENDERBUFFER, B.__webglColorRenderbuffer[ot]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), w.depthBuffer && (B.__webglDepthRenderbuffer = i.createRenderbuffer(), it(B.__webglDepthRenderbuffer, w, !0)), e.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (Y) {
      e.bindTexture(i.TEXTURE_CUBE_MAP, K.__webglTexture), Rt(i.TEXTURE_CUBE_MAP, x);
      for (let ot = 0; ot < 6; ot++)
        if (x.mipmaps && x.mipmaps.length > 0)
          for (let dt = 0; dt < x.mipmaps.length; dt++)
            gt(B.__webglFramebuffer[ot][dt], w, x, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + ot, dt);
        else
          gt(B.__webglFramebuffer[ot], w, x, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + ot, 0);
      m(x) && d(i.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (vt) {
      for (let ot = 0, dt = J.length; ot < dt; ot++) {
        const Ht = J[ot], tt = n.get(Ht);
        e.bindTexture(i.TEXTURE_2D, tt.__webglTexture), Rt(i.TEXTURE_2D, Ht), gt(B.__webglFramebuffer, w, Ht, i.COLOR_ATTACHMENT0 + ot, i.TEXTURE_2D, 0), m(Ht) && d(i.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let ot = i.TEXTURE_2D;
      if ((w.isWebGL3DRenderTarget || w.isWebGLArrayRenderTarget) && (ot = w.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), e.bindTexture(ot, K.__webglTexture), Rt(ot, x), x.mipmaps && x.mipmaps.length > 0)
        for (let dt = 0; dt < x.mipmaps.length; dt++)
          gt(B.__webglFramebuffer[dt], w, x, i.COLOR_ATTACHMENT0, ot, dt);
      else
        gt(B.__webglFramebuffer, w, x, i.COLOR_ATTACHMENT0, ot, 0);
      m(x) && d(ot), e.unbindTexture();
    }
    w.depthBuffer && bt(w);
  }
  function Vt(w) {
    const x = w.textures;
    for (let B = 0, K = x.length; B < K; B++) {
      const J = x[B];
      if (m(J)) {
        const Y = T(w), vt = n.get(J).__webglTexture;
        e.bindTexture(Y, vt), d(Y), e.unbindTexture();
      }
    }
  }
  const ae = [], I = [];
  function De(w) {
    if (w.samples > 0) {
      if (zt(w) === !1) {
        const x = w.textures, B = w.width, K = w.height;
        let J = i.COLOR_BUFFER_BIT;
        const Y = w.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, vt = n.get(w), ot = x.length > 1;
        if (ot)
          for (let dt = 0; dt < x.length; dt++)
            e.bindFramebuffer(i.FRAMEBUFFER, vt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + dt, i.RENDERBUFFER, null), e.bindFramebuffer(i.FRAMEBUFFER, vt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + dt, i.TEXTURE_2D, null, 0);
        e.bindFramebuffer(i.READ_FRAMEBUFFER, vt.__webglMultisampledFramebuffer), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, vt.__webglFramebuffer);
        for (let dt = 0; dt < x.length; dt++) {
          if (w.resolveDepthBuffer && (w.depthBuffer && (J |= i.DEPTH_BUFFER_BIT), w.stencilBuffer && w.resolveStencilBuffer && (J |= i.STENCIL_BUFFER_BIT)), ot) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, vt.__webglColorRenderbuffer[dt]);
            const Ht = n.get(x[dt]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, Ht, 0);
          }
          i.blitFramebuffer(0, 0, B, K, 0, 0, B, K, J, i.NEAREST), l === !0 && (ae.length = 0, I.length = 0, ae.push(i.COLOR_ATTACHMENT0 + dt), w.depthBuffer && w.resolveDepthBuffer === !1 && (ae.push(Y), I.push(Y), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, I)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, ae));
        }
        if (e.bindFramebuffer(i.READ_FRAMEBUFFER, null), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), ot)
          for (let dt = 0; dt < x.length; dt++) {
            e.bindFramebuffer(i.FRAMEBUFFER, vt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + dt, i.RENDERBUFFER, vt.__webglColorRenderbuffer[dt]);
            const Ht = n.get(x[dt]).__webglTexture;
            e.bindFramebuffer(i.FRAMEBUFFER, vt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + dt, i.TEXTURE_2D, Ht, 0);
          }
        e.bindFramebuffer(i.DRAW_FRAMEBUFFER, vt.__webglMultisampledFramebuffer);
      } else if (w.depthBuffer && w.resolveDepthBuffer === !1 && l) {
        const x = w.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [x]);
      }
    }
  }
  function kt(w) {
    return Math.min(s.maxSamples, w.samples);
  }
  function zt(w) {
    const x = n.get(w);
    return w.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && x.__useRenderToTexture !== !1;
  }
  function St(w) {
    const x = a.render.frame;
    h.get(w) !== x && (h.set(w, x), w.update());
  }
  function ee(w, x) {
    const B = w.colorSpace, K = w.format, J = w.type;
    return w.isCompressedTexture === !0 || w.isVideoTexture === !0 || B !== Kn && B !== "" && (Yt.getTransfer(B) === Qt ? (K !== 1023 || J !== 1009) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", B)), x;
  }
  function xt(w) {
    return typeof HTMLImageElement < "u" && w instanceof HTMLImageElement ? (c.width = w.naturalWidth || w.width, c.height = w.naturalHeight || w.height) : typeof VideoFrame < "u" && w instanceof VideoFrame ? (c.width = w.displayWidth, c.height = w.displayHeight) : (c.width = w.width, c.height = w.height), c;
  }
  this.allocateTextureUnit = F, this.resetTextureUnits = O, this.setTexture2D = X, this.setTexture2DArray = k, this.setTexture3D = $, this.setTextureCube = G, this.rebindTextures = Ut, this.setupRenderTarget = ie, this.updateRenderTargetMipmap = Vt, this.updateMultisampleRenderTarget = De, this.setupDepthRenderbuffer = bt, this.setupFrameBufferTexture = gt, this.useMultisampledRTT = zt;
}
function Tf(i, t) {
  function e(n, s = "") {
    let r;
    const a = Yt.getTransfer(s);
    if (n === 1009) return i.UNSIGNED_BYTE;
    if (n === 1017) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === 1018) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === 35902) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === 1010) return i.BYTE;
    if (n === 1011) return i.SHORT;
    if (n === 1012) return i.UNSIGNED_SHORT;
    if (n === 1013) return i.INT;
    if (n === 1014) return i.UNSIGNED_INT;
    if (n === 1015) return i.FLOAT;
    if (n === 1016) return i.HALF_FLOAT;
    if (n === 1021) return i.ALPHA;
    if (n === 1022) return i.RGB;
    if (n === 1023) return i.RGBA;
    if (n === 1024) return i.LUMINANCE;
    if (n === 1025) return i.LUMINANCE_ALPHA;
    if (n === 1026) return i.DEPTH_COMPONENT;
    if (n === 1027) return i.DEPTH_STENCIL;
    if (n === 1028) return i.RED;
    if (n === 1029) return i.RED_INTEGER;
    if (n === 1030) return i.RG;
    if (n === 1031) return i.RG_INTEGER;
    if (n === 1033) return i.RGBA_INTEGER;
    if (n === 33776 || n === 33777 || n === 33778 || n === 33779)
      if (a === Qt)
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
        if (n === 36196 || n === 37492) return a === Qt ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === 37496) return a === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (n === 37808 || n === 37809 || n === 37810 || n === 37811 || n === 37812 || n === 37813 || n === 37814 || n === 37815 || n === 37816 || n === 37817 || n === 37818 || n === 37819 || n === 37820 || n === 37821)
      if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (n === 37808) return a === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === 37809) return a === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === 37810) return a === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === 37811) return a === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === 37812) return a === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === 37813) return a === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === 37814) return a === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === 37815) return a === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === 37816) return a === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === 37817) return a === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === 37818) return a === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === 37819) return a === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === 37820) return a === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === 37821) return a === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === 36492 || n === 36494 || n === 36495)
      if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
        if (n === 36492) return a === Qt ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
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
    return n === 1020 ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: e };
}
const bf = { type: "move" };
class Vs {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new He(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new He(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new C(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new C()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new He(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new C(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new C()), this._grip;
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
    let s = null, r = null, a = null;
    const o = this._targetRay, l = this._grip, c = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (c && t.hand) {
        a = !0;
        for (const v of t.hand.values()) {
          const m = e.getJointPose(v, n), d = this._getHandJoint(c, v);
          m !== null && (d.matrix.fromArray(m.transform.matrix), d.matrix.decompose(d.position, d.rotation, d.scale), d.matrixWorldNeedsUpdate = !0, d.jointRadius = m.radius), d.visible = m !== null;
        }
        const h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], f = h.position.distanceTo(u.position), p = 0.02, g = 5e-3;
        c.inputState.pinching && f > p + g ? (c.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !c.inputState.pinching && f <= p - g && (c.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        l !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = !1, r.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = !1));
      o !== null && (s = e.getPose(t.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (o.matrix.fromArray(s.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(s.linearVelocity)) : o.hasLinearVelocity = !1, s.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(s.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(bf)));
    }
    return o !== null && (o.visible = s !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = a !== null), this;
  }
  // private method
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const n = new He();
      n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}
const wf = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Af = `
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
class Rf {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, n) {
    if (this.texture === null) {
      const s = new ye(), r = t.properties.get(s);
      r.__webglTexture = e.texture, (e.depthNear !== n.depthNear || e.depthFar !== n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = s;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport, n = new sn({
        vertexShader: wf,
        fragmentShader: Af,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: e.z },
          depthHeight: { value: e.w }
        }
      });
      this.mesh = new Me(new Si(20, 20), n);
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
class Cf extends Jn {
  constructor(t, e) {
    super();
    const n = this;
    let s = null, r = 1, a = null, o = "local-floor", l = 1, c = null, h = null, u = null, f = null, p = null, g = null;
    const v = new Rf(), m = e.getContextAttributes();
    let d = null, T = null;
    const E = [], y = [], A = new ht();
    let b = null;
    const R = new Re();
    R.viewport = new $t();
    const P = new Re();
    P.viewport = new $t();
    const _ = [R, P], S = new $l();
    let L = null, O = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(q) {
      let et = E[q];
      return et === void 0 && (et = new Vs(), E[q] = et), et.getTargetRaySpace();
    }, this.getControllerGrip = function(q) {
      let et = E[q];
      return et === void 0 && (et = new Vs(), E[q] = et), et.getGripSpace();
    }, this.getHand = function(q) {
      let et = E[q];
      return et === void 0 && (et = new Vs(), E[q] = et), et.getHandSpace();
    };
    function F(q) {
      const et = y.indexOf(q.inputSource);
      if (et === -1)
        return;
      const gt = E[et];
      gt !== void 0 && (gt.update(q.inputSource, q.frame, c || a), gt.dispatchEvent({ type: q.type, data: q.inputSource }));
    }
    function H() {
      s.removeEventListener("select", F), s.removeEventListener("selectstart", F), s.removeEventListener("selectend", F), s.removeEventListener("squeeze", F), s.removeEventListener("squeezestart", F), s.removeEventListener("squeezeend", F), s.removeEventListener("end", H), s.removeEventListener("inputsourceschange", X);
      for (let q = 0; q < E.length; q++) {
        const et = y[q];
        et !== null && (y[q] = null, E[q].disconnect(et));
      }
      L = null, O = null, v.reset(), t.setRenderTarget(d), p = null, f = null, u = null, s = null, T = null, Xt.stop(), n.isPresenting = !1, t.setPixelRatio(b), t.setSize(A.width, A.height, !1), n.dispatchEvent({ type: "sessionend" });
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
      return f !== null ? f : p;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(q) {
      if (s = q, s !== null) {
        if (d = t.getRenderTarget(), s.addEventListener("select", F), s.addEventListener("selectstart", F), s.addEventListener("selectend", F), s.addEventListener("squeeze", F), s.addEventListener("squeezestart", F), s.addEventListener("squeezeend", F), s.addEventListener("end", H), s.addEventListener("inputsourceschange", X), m.xrCompatible !== !0 && await e.makeXRCompatible(), b = t.getPixelRatio(), t.getSize(A), s.enabledFeatures !== void 0 && s.enabledFeatures.includes("layers")) {
          let gt = null, it = null, Mt = null;
          m.depth && (Mt = m.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, gt = m.stencil ? 1027 : 1026, it = m.stencil ? 1020 : 1014);
          const bt = {
            colorFormat: e.RGBA8,
            depthFormat: Mt,
            scaleFactor: r
          };
          u = new XRWebGLBinding(s, e), f = u.createProjectionLayer(bt), s.updateRenderState({ layers: [f] }), t.setPixelRatio(1), t.setSize(f.textureWidth, f.textureHeight, !1), T = new Tn(
            f.textureWidth,
            f.textureHeight,
            {
              format: 1023,
              type: 1009,
              depthTexture: new lo(f.textureWidth, f.textureHeight, it, void 0, void 0, void 0, void 0, void 0, void 0, gt),
              stencilBuffer: m.stencil,
              colorSpace: t.outputColorSpace,
              samples: m.antialias ? 4 : 0,
              resolveDepthBuffer: f.ignoreDepthValues === !1
            }
          );
        } else {
          const gt = {
            antialias: m.antialias,
            alpha: !0,
            depth: m.depth,
            stencil: m.stencil,
            framebufferScaleFactor: r
          };
          p = new XRWebGLLayer(s, e, gt), s.updateRenderState({ baseLayer: p }), t.setPixelRatio(1), t.setSize(p.framebufferWidth, p.framebufferHeight, !1), T = new Tn(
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
        T.isXRRenderTarget = !0, this.setFoveation(l), c = null, a = await s.requestReferenceSpace(o), Xt.setContext(s), Xt.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null)
        return s.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return v.getDepthTexture();
    };
    function X(q) {
      for (let et = 0; et < q.removed.length; et++) {
        const gt = q.removed[et], it = y.indexOf(gt);
        it >= 0 && (y[it] = null, E[it].disconnect(gt));
      }
      for (let et = 0; et < q.added.length; et++) {
        const gt = q.added[et];
        let it = y.indexOf(gt);
        if (it === -1) {
          for (let bt = 0; bt < E.length; bt++)
            if (bt >= y.length) {
              y.push(gt), it = bt;
              break;
            } else if (y[bt] === null) {
              y[bt] = gt, it = bt;
              break;
            }
          if (it === -1) break;
        }
        const Mt = E[it];
        Mt && Mt.connect(gt);
      }
    }
    const k = new C(), $ = new C();
    function G(q, et, gt) {
      k.setFromMatrixPosition(et.matrixWorld), $.setFromMatrixPosition(gt.matrixWorld);
      const it = k.distanceTo($), Mt = et.projectionMatrix.elements, bt = gt.projectionMatrix.elements, Ut = Mt[14] / (Mt[10] - 1), ie = Mt[14] / (Mt[10] + 1), Vt = (Mt[9] + 1) / Mt[5], ae = (Mt[9] - 1) / Mt[5], I = (Mt[8] - 1) / Mt[0], De = (bt[8] + 1) / bt[0], kt = Ut * I, zt = Ut * De, St = it / (-I + De), ee = St * -I;
      if (et.matrixWorld.decompose(q.position, q.quaternion, q.scale), q.translateX(ee), q.translateZ(St), q.matrixWorld.compose(q.position, q.quaternion, q.scale), q.matrixWorldInverse.copy(q.matrixWorld).invert(), Mt[10] === -1)
        q.projectionMatrix.copy(et.projectionMatrix), q.projectionMatrixInverse.copy(et.projectionMatrixInverse);
      else {
        const xt = Ut + St, w = ie + St, x = kt - ee, B = zt + (it - ee), K = Vt * ie / w * xt, J = ae * ie / w * xt;
        q.projectionMatrix.makePerspective(x, B, K, J, xt, w), q.projectionMatrixInverse.copy(q.projectionMatrix).invert();
      }
    }
    function nt(q, et) {
      et === null ? q.matrixWorld.copy(q.matrix) : q.matrixWorld.multiplyMatrices(et.matrixWorld, q.matrix), q.matrixWorldInverse.copy(q.matrixWorld).invert();
    }
    this.updateCamera = function(q) {
      if (s === null) return;
      let et = q.near, gt = q.far;
      v.texture !== null && (v.depthNear > 0 && (et = v.depthNear), v.depthFar > 0 && (gt = v.depthFar)), S.near = P.near = R.near = et, S.far = P.far = R.far = gt, (L !== S.near || O !== S.far) && (s.updateRenderState({
        depthNear: S.near,
        depthFar: S.far
      }), L = S.near, O = S.far), R.layers.mask = q.layers.mask | 2, P.layers.mask = q.layers.mask | 4, S.layers.mask = R.layers.mask | P.layers.mask;
      const it = q.parent, Mt = S.cameras;
      nt(S, it);
      for (let bt = 0; bt < Mt.length; bt++)
        nt(Mt[bt], it);
      Mt.length === 2 ? G(S, R, P) : S.projectionMatrix.copy(R.projectionMatrix), j(q, S, it);
    };
    function j(q, et, gt) {
      gt === null ? q.matrix.copy(et.matrixWorld) : (q.matrix.copy(gt.matrixWorld), q.matrix.invert(), q.matrix.multiply(et.matrixWorld)), q.matrix.decompose(q.position, q.quaternion, q.scale), q.updateMatrixWorld(!0), q.projectionMatrix.copy(et.projectionMatrix), q.projectionMatrixInverse.copy(et.projectionMatrixInverse), q.isPerspectiveCamera && (q.fov = gi * 2 * Math.atan(1 / q.projectionMatrix.elements[5]), q.zoom = 1);
    }
    this.getCamera = function() {
      return S;
    }, this.getFoveation = function() {
      if (!(f === null && p === null))
        return l;
    }, this.setFoveation = function(q) {
      l = q, f !== null && (f.fixedFoveation = q), p !== null && p.fixedFoveation !== void 0 && (p.fixedFoveation = q);
    }, this.hasDepthSensing = function() {
      return v.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return v.getMesh(S);
    };
    let _t = null;
    function Rt(q, et) {
      if (h = et.getViewerPose(c || a), g = et, h !== null) {
        const gt = h.views;
        p !== null && (t.setRenderTargetFramebuffer(T, p.framebuffer), t.setRenderTarget(T));
        let it = !1;
        gt.length !== S.cameras.length && (S.cameras.length = 0, it = !0);
        for (let bt = 0; bt < gt.length; bt++) {
          const Ut = gt[bt];
          let ie = null;
          if (p !== null)
            ie = p.getViewport(Ut);
          else {
            const ae = u.getViewSubImage(f, Ut);
            ie = ae.viewport, bt === 0 && (t.setRenderTargetTextures(
              T,
              ae.colorTexture,
              f.ignoreDepthValues ? void 0 : ae.depthStencilTexture
            ), t.setRenderTarget(T));
          }
          let Vt = _[bt];
          Vt === void 0 && (Vt = new Re(), Vt.layers.enable(bt), Vt.viewport = new $t(), _[bt] = Vt), Vt.matrix.fromArray(Ut.transform.matrix), Vt.matrix.decompose(Vt.position, Vt.quaternion, Vt.scale), Vt.projectionMatrix.fromArray(Ut.projectionMatrix), Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(), Vt.viewport.set(ie.x, ie.y, ie.width, ie.height), bt === 0 && (S.matrix.copy(Vt.matrix), S.matrix.decompose(S.position, S.quaternion, S.scale)), it === !0 && S.cameras.push(Vt);
        }
        const Mt = s.enabledFeatures;
        if (Mt && Mt.includes("depth-sensing")) {
          const bt = u.getDepthInformation(gt[0]);
          bt && bt.isValid && bt.texture && v.init(t, bt, s.renderState);
        }
      }
      for (let gt = 0; gt < E.length; gt++) {
        const it = y[gt], Mt = E[gt];
        it !== null && Mt !== void 0 && Mt.update(it, et, c || a);
      }
      _t && _t(q, et), et.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: et }), g = null;
    }
    const Xt = new xo();
    Xt.setAnimationLoop(Rt), this.setAnimationLoop = function(q) {
      _t = q;
    }, this.dispose = function() {
    };
  }
}
const Sn = /* @__PURE__ */ new Xe(), Pf = /* @__PURE__ */ new Ot();
function Lf(i, t) {
  function e(m, d) {
    m.matrixAutoUpdate === !0 && m.updateMatrix(), d.value.copy(m.matrix);
  }
  function n(m, d) {
    d.color.getRGB(m.fogColor.value, eo(i)), d.isFog ? (m.fogNear.value = d.near, m.fogFar.value = d.far) : d.isFogExp2 && (m.fogDensity.value = d.density);
  }
  function s(m, d, T, E, y) {
    d.isMeshBasicMaterial || d.isMeshLambertMaterial ? r(m, d) : d.isMeshToonMaterial ? (r(m, d), u(m, d)) : d.isMeshPhongMaterial ? (r(m, d), h(m, d)) : d.isMeshStandardMaterial ? (r(m, d), f(m, d), d.isMeshPhysicalMaterial && p(m, d, y)) : d.isMeshMatcapMaterial ? (r(m, d), g(m, d)) : d.isMeshDepthMaterial ? r(m, d) : d.isMeshDistanceMaterial ? (r(m, d), v(m, d)) : d.isMeshNormalMaterial ? r(m, d) : d.isLineBasicMaterial ? (a(m, d), d.isLineDashedMaterial && o(m, d)) : d.isPointsMaterial ? l(m, d, T, E) : d.isSpriteMaterial ? c(m, d) : d.isShadowMaterial ? (m.color.value.copy(d.color), m.opacity.value = d.opacity) : d.isShaderMaterial && (d.uniformsNeedUpdate = !1);
  }
  function r(m, d) {
    m.opacity.value = d.opacity, d.color && m.diffuse.value.copy(d.color), d.emissive && m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity), d.map && (m.map.value = d.map, e(d.map, m.mapTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.bumpMap && (m.bumpMap.value = d.bumpMap, e(d.bumpMap, m.bumpMapTransform), m.bumpScale.value = d.bumpScale, d.side === 1 && (m.bumpScale.value *= -1)), d.normalMap && (m.normalMap.value = d.normalMap, e(d.normalMap, m.normalMapTransform), m.normalScale.value.copy(d.normalScale), d.side === 1 && m.normalScale.value.negate()), d.displacementMap && (m.displacementMap.value = d.displacementMap, e(d.displacementMap, m.displacementMapTransform), m.displacementScale.value = d.displacementScale, m.displacementBias.value = d.displacementBias), d.emissiveMap && (m.emissiveMap.value = d.emissiveMap, e(d.emissiveMap, m.emissiveMapTransform)), d.specularMap && (m.specularMap.value = d.specularMap, e(d.specularMap, m.specularMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
    const T = t.get(d), E = T.envMap, y = T.envMapRotation;
    E && (m.envMap.value = E, Sn.copy(y), Sn.x *= -1, Sn.y *= -1, Sn.z *= -1, E.isCubeTexture && E.isRenderTargetTexture === !1 && (Sn.y *= -1, Sn.z *= -1), m.envMapRotation.value.setFromMatrix4(Pf.makeRotationFromEuler(Sn)), m.flipEnvMap.value = E.isCubeTexture && E.isRenderTargetTexture === !1 ? -1 : 1, m.reflectivity.value = d.reflectivity, m.ior.value = d.ior, m.refractionRatio.value = d.refractionRatio), d.lightMap && (m.lightMap.value = d.lightMap, m.lightMapIntensity.value = d.lightMapIntensity, e(d.lightMap, m.lightMapTransform)), d.aoMap && (m.aoMap.value = d.aoMap, m.aoMapIntensity.value = d.aoMapIntensity, e(d.aoMap, m.aoMapTransform));
  }
  function a(m, d) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, d.map && (m.map.value = d.map, e(d.map, m.mapTransform));
  }
  function o(m, d) {
    m.dashSize.value = d.dashSize, m.totalSize.value = d.dashSize + d.gapSize, m.scale.value = d.scale;
  }
  function l(m, d, T, E) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.size.value = d.size * T, m.scale.value = E * 0.5, d.map && (m.map.value = d.map, e(d.map, m.uvTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
  }
  function c(m, d) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.rotation.value = d.rotation, d.map && (m.map.value = d.map, e(d.map, m.mapTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
  }
  function h(m, d) {
    m.specular.value.copy(d.specular), m.shininess.value = Math.max(d.shininess, 1e-4);
  }
  function u(m, d) {
    d.gradientMap && (m.gradientMap.value = d.gradientMap);
  }
  function f(m, d) {
    m.metalness.value = d.metalness, d.metalnessMap && (m.metalnessMap.value = d.metalnessMap, e(d.metalnessMap, m.metalnessMapTransform)), m.roughness.value = d.roughness, d.roughnessMap && (m.roughnessMap.value = d.roughnessMap, e(d.roughnessMap, m.roughnessMapTransform)), d.envMap && (m.envMapIntensity.value = d.envMapIntensity);
  }
  function p(m, d, T) {
    m.ior.value = d.ior, d.sheen > 0 && (m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen), m.sheenRoughness.value = d.sheenRoughness, d.sheenColorMap && (m.sheenColorMap.value = d.sheenColorMap, e(d.sheenColorMap, m.sheenColorMapTransform)), d.sheenRoughnessMap && (m.sheenRoughnessMap.value = d.sheenRoughnessMap, e(d.sheenRoughnessMap, m.sheenRoughnessMapTransform))), d.clearcoat > 0 && (m.clearcoat.value = d.clearcoat, m.clearcoatRoughness.value = d.clearcoatRoughness, d.clearcoatMap && (m.clearcoatMap.value = d.clearcoatMap, e(d.clearcoatMap, m.clearcoatMapTransform)), d.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = d.clearcoatRoughnessMap, e(d.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), d.clearcoatNormalMap && (m.clearcoatNormalMap.value = d.clearcoatNormalMap, e(d.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale), d.side === 1 && m.clearcoatNormalScale.value.negate())), d.dispersion > 0 && (m.dispersion.value = d.dispersion), d.iridescence > 0 && (m.iridescence.value = d.iridescence, m.iridescenceIOR.value = d.iridescenceIOR, m.iridescenceThicknessMinimum.value = d.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = d.iridescenceThicknessRange[1], d.iridescenceMap && (m.iridescenceMap.value = d.iridescenceMap, e(d.iridescenceMap, m.iridescenceMapTransform)), d.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = d.iridescenceThicknessMap, e(d.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), d.transmission > 0 && (m.transmission.value = d.transmission, m.transmissionSamplerMap.value = T.texture, m.transmissionSamplerSize.value.set(T.width, T.height), d.transmissionMap && (m.transmissionMap.value = d.transmissionMap, e(d.transmissionMap, m.transmissionMapTransform)), m.thickness.value = d.thickness, d.thicknessMap && (m.thicknessMap.value = d.thicknessMap, e(d.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = d.attenuationDistance, m.attenuationColor.value.copy(d.attenuationColor)), d.anisotropy > 0 && (m.anisotropyVector.value.set(d.anisotropy * Math.cos(d.anisotropyRotation), d.anisotropy * Math.sin(d.anisotropyRotation)), d.anisotropyMap && (m.anisotropyMap.value = d.anisotropyMap, e(d.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = d.specularIntensity, m.specularColor.value.copy(d.specularColor), d.specularColorMap && (m.specularColorMap.value = d.specularColorMap, e(d.specularColorMap, m.specularColorMapTransform)), d.specularIntensityMap && (m.specularIntensityMap.value = d.specularIntensityMap, e(d.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function g(m, d) {
    d.matcap && (m.matcap.value = d.matcap);
  }
  function v(m, d) {
    const T = t.get(d).light;
    m.referencePosition.value.setFromMatrixPosition(T.matrixWorld), m.nearDistance.value = T.shadow.camera.near, m.farDistance.value = T.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: s
  };
}
function If(i, t, e, n) {
  let s = {}, r = {}, a = [];
  const o = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(T, E) {
    const y = E.program;
    n.uniformBlockBinding(T, y);
  }
  function c(T, E) {
    let y = s[T.id];
    y === void 0 && (g(T), y = h(T), s[T.id] = y, T.addEventListener("dispose", m));
    const A = E.program;
    n.updateUBOMapping(T, A);
    const b = t.render.frame;
    r[T.id] !== b && (f(T), r[T.id] = b);
  }
  function h(T) {
    const E = u();
    T.__bindingPointIndex = E;
    const y = i.createBuffer(), A = T.__size, b = T.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, y), i.bufferData(i.UNIFORM_BUFFER, A, b), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, E, y), y;
  }
  function u() {
    for (let T = 0; T < o; T++)
      if (a.indexOf(T) === -1)
        return a.push(T), T;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function f(T) {
    const E = s[T.id], y = T.uniforms, A = T.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, E);
    for (let b = 0, R = y.length; b < R; b++) {
      const P = Array.isArray(y[b]) ? y[b] : [y[b]];
      for (let _ = 0, S = P.length; _ < S; _++) {
        const L = P[_];
        if (p(L, b, _, A) === !0) {
          const O = L.__offset, F = Array.isArray(L.value) ? L.value : [L.value];
          let H = 0;
          for (let X = 0; X < F.length; X++) {
            const k = F[X], $ = v(k);
            typeof k == "number" || typeof k == "boolean" ? (L.__data[0] = k, i.bufferSubData(i.UNIFORM_BUFFER, O + H, L.__data)) : k.isMatrix3 ? (L.__data[0] = k.elements[0], L.__data[1] = k.elements[1], L.__data[2] = k.elements[2], L.__data[3] = 0, L.__data[4] = k.elements[3], L.__data[5] = k.elements[4], L.__data[6] = k.elements[5], L.__data[7] = 0, L.__data[8] = k.elements[6], L.__data[9] = k.elements[7], L.__data[10] = k.elements[8], L.__data[11] = 0) : (k.toArray(L.__data, H), H += $.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i.bufferSubData(i.UNIFORM_BUFFER, O, L.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function p(T, E, y, A) {
    const b = T.value, R = E + "_" + y;
    if (A[R] === void 0)
      return typeof b == "number" || typeof b == "boolean" ? A[R] = b : A[R] = b.clone(), !0;
    {
      const P = A[R];
      if (typeof b == "number" || typeof b == "boolean") {
        if (P !== b)
          return A[R] = b, !0;
      } else if (P.equals(b) === !1)
        return P.copy(b), !0;
    }
    return !1;
  }
  function g(T) {
    const E = T.uniforms;
    let y = 0;
    const A = 16;
    for (let R = 0, P = E.length; R < P; R++) {
      const _ = Array.isArray(E[R]) ? E[R] : [E[R]];
      for (let S = 0, L = _.length; S < L; S++) {
        const O = _[S], F = Array.isArray(O.value) ? O.value : [O.value];
        for (let H = 0, X = F.length; H < X; H++) {
          const k = F[H], $ = v(k), G = y % A, nt = G % $.boundary, j = G + nt;
          y += nt, j !== 0 && A - j < $.storage && (y += A - j), O.__data = new Float32Array($.storage / Float32Array.BYTES_PER_ELEMENT), O.__offset = y, y += $.storage;
        }
      }
    }
    const b = y % A;
    return b > 0 && (y += A - b), T.__size = y, T.__cache = {}, this;
  }
  function v(T) {
    const E = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof T == "number" || typeof T == "boolean" ? (E.boundary = 4, E.storage = 4) : T.isVector2 ? (E.boundary = 8, E.storage = 8) : T.isVector3 || T.isColor ? (E.boundary = 16, E.storage = 12) : T.isVector4 ? (E.boundary = 16, E.storage = 16) : T.isMatrix3 ? (E.boundary = 48, E.storage = 48) : T.isMatrix4 ? (E.boundary = 64, E.storage = 64) : T.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", T), E;
  }
  function m(T) {
    const E = T.target;
    E.removeEventListener("dispose", m);
    const y = a.indexOf(E.__bindingPointIndex);
    a.splice(y, 1), i.deleteBuffer(s[E.id]), delete s[E.id], delete r[E.id];
  }
  function d() {
    for (const T in s)
      i.deleteBuffer(s[T]);
    a = [], s = {}, r = {};
  }
  return {
    bind: l,
    update: c,
    dispose: d
  };
}
class Df {
  constructor(t = {}) {
    const {
      canvas: e = jo(),
      context: n = null,
      depth: s = !0,
      stencil: r = !1,
      alpha: a = !1,
      antialias: o = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: c = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: u = !1,
      reverseDepthBuffer: f = !1
    } = t;
    this.isWebGLRenderer = !0;
    let p;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      p = n.getContextAttributes().alpha;
    } else
      p = a;
    const g = new Uint32Array(4), v = new Int32Array(4);
    let m = null, d = null;
    const T = [], E = [];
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
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = ce, this.toneMapping = 0, this.toneMappingExposure = 1;
    const y = this;
    let A = !1, b = 0, R = 0, P = null, _ = -1, S = null;
    const L = new $t(), O = new $t();
    let F = null;
    const H = new Bt(0);
    let X = 0, k = e.width, $ = e.height, G = 1, nt = null, j = null;
    const _t = new $t(0, 0, k, $), Rt = new $t(0, 0, k, $);
    let Xt = !1;
    const q = new cr();
    let et = !1, gt = !1;
    this.transmissionResolutionScale = 1;
    const it = new Ot(), Mt = new Ot(), bt = new C(), Ut = new $t(), ie = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let Vt = !1;
    function ae() {
      return P === null ? G : 1;
    }
    let I = n;
    function De(M, U) {
      return e.getContext(M, U);
    }
    try {
      const M = {
        alpha: !0,
        depth: s,
        stencil: r,
        antialias: o,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: h,
        failIfMajorPerformanceCaveat: u
      };
      if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r172"), e.addEventListener("webglcontextlost", Z, !1), e.addEventListener("webglcontextrestored", ct, !1), e.addEventListener("webglcontextcreationerror", lt, !1), I === null) {
        const U = "webgl2";
        if (I = De(U, M), I === null)
          throw De(U) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (M) {
      throw console.error("THREE.WebGLRenderer: " + M.message), M;
    }
    let kt, zt, St, ee, xt, w, x, B, K, J, Y, vt, ot, dt, Ht, tt, ft, Tt, wt, pt, Gt, It, te, D;
    function rt() {
      kt = new Gu(I), kt.init(), It = new Tf(I, kt), zt = new Nu(I, kt, t, It), St = new yf(I, kt), zt.reverseDepthBuffer && f && St.buffers.depth.setReversed(!0), ee = new Wu(I), xt = new cf(), w = new Ef(I, kt, St, xt, zt, It, ee), x = new Ou(y), B = new zu(y), K = new Jl(I), te = new Du(I, K), J = new Vu(I, K, ee, te), Y = new qu(I, J, K, ee), wt = new Xu(I, zt, w), tt = new Fu(xt), vt = new lf(y, x, B, kt, zt, te, tt), ot = new Lf(y, xt), dt = new uf(), Ht = new _f(kt), Tt = new Iu(y, x, B, St, Y, p, l), ft = new Sf(y, Y, zt), D = new If(I, ee, zt, St), pt = new Uu(I, kt, ee), Gt = new Hu(I, kt, ee), ee.programs = vt.programs, y.capabilities = zt, y.extensions = kt, y.properties = xt, y.renderLists = dt, y.shadowMap = ft, y.state = St, y.info = ee;
    }
    rt();
    const W = new Cf(y, I);
    this.xr = W, this.getContext = function() {
      return I;
    }, this.getContextAttributes = function() {
      return I.getContextAttributes();
    }, this.forceContextLoss = function() {
      const M = kt.get("WEBGL_lose_context");
      M && M.loseContext();
    }, this.forceContextRestore = function() {
      const M = kt.get("WEBGL_lose_context");
      M && M.restoreContext();
    }, this.getPixelRatio = function() {
      return G;
    }, this.setPixelRatio = function(M) {
      M !== void 0 && (G = M, this.setSize(k, $, !1));
    }, this.getSize = function(M) {
      return M.set(k, $);
    }, this.setSize = function(M, U, z = !0) {
      if (W.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      k = M, $ = U, e.width = Math.floor(M * G), e.height = Math.floor(U * G), z === !0 && (e.style.width = M + "px", e.style.height = U + "px"), this.setViewport(0, 0, M, U);
    }, this.getDrawingBufferSize = function(M) {
      return M.set(k * G, $ * G).floor();
    }, this.setDrawingBufferSize = function(M, U, z) {
      k = M, $ = U, G = z, e.width = Math.floor(M * z), e.height = Math.floor(U * z), this.setViewport(0, 0, M, U);
    }, this.getCurrentViewport = function(M) {
      return M.copy(L);
    }, this.getViewport = function(M) {
      return M.copy(_t);
    }, this.setViewport = function(M, U, z, V) {
      M.isVector4 ? _t.set(M.x, M.y, M.z, M.w) : _t.set(M, U, z, V), St.viewport(L.copy(_t).multiplyScalar(G).round());
    }, this.getScissor = function(M) {
      return M.copy(Rt);
    }, this.setScissor = function(M, U, z, V) {
      M.isVector4 ? Rt.set(M.x, M.y, M.z, M.w) : Rt.set(M, U, z, V), St.scissor(O.copy(Rt).multiplyScalar(G).round());
    }, this.getScissorTest = function() {
      return Xt;
    }, this.setScissorTest = function(M) {
      St.setScissorTest(Xt = M);
    }, this.setOpaqueSort = function(M) {
      nt = M;
    }, this.setTransparentSort = function(M) {
      j = M;
    }, this.getClearColor = function(M) {
      return M.copy(Tt.getClearColor());
    }, this.setClearColor = function() {
      Tt.setClearColor.apply(Tt, arguments);
    }, this.getClearAlpha = function() {
      return Tt.getClearAlpha();
    }, this.setClearAlpha = function() {
      Tt.setClearAlpha.apply(Tt, arguments);
    }, this.clear = function(M = !0, U = !0, z = !0) {
      let V = 0;
      if (M) {
        let N = !1;
        if (P !== null) {
          const Q = P.texture.format;
          N = Q === 1033 || Q === 1031 || Q === 1029;
        }
        if (N) {
          const Q = P.texture.type, at = Q === 1009 || Q === 1014 || Q === 1012 || Q === 1020 || Q === 1017 || Q === 1018, ut = Tt.getClearColor(), mt = Tt.getClearAlpha(), At = ut.r, Ct = ut.g, yt = ut.b;
          at ? (g[0] = At, g[1] = Ct, g[2] = yt, g[3] = mt, I.clearBufferuiv(I.COLOR, 0, g)) : (v[0] = At, v[1] = Ct, v[2] = yt, v[3] = mt, I.clearBufferiv(I.COLOR, 0, v));
        } else
          V |= I.COLOR_BUFFER_BIT;
      }
      U && (V |= I.DEPTH_BUFFER_BIT), z && (V |= I.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), I.clear(V);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", Z, !1), e.removeEventListener("webglcontextrestored", ct, !1), e.removeEventListener("webglcontextcreationerror", lt, !1), Tt.dispose(), dt.dispose(), Ht.dispose(), xt.dispose(), x.dispose(), B.dispose(), Y.dispose(), te.dispose(), D.dispose(), vt.dispose(), W.dispose(), W.removeEventListener("sessionstart", _r), W.removeEventListener("sessionend", vr), fn.stop();
    };
    function Z(M) {
      M.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), A = !0;
    }
    function ct() {
      console.log("THREE.WebGLRenderer: Context Restored."), A = !1;
      const M = ee.autoReset, U = ft.enabled, z = ft.autoUpdate, V = ft.needsUpdate, N = ft.type;
      rt(), ee.autoReset = M, ft.enabled = U, ft.autoUpdate = z, ft.needsUpdate = V, ft.type = N;
    }
    function lt(M) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", M.statusMessage);
    }
    function Pt(M) {
      const U = M.target;
      U.removeEventListener("dispose", Pt), se(U);
    }
    function se(M) {
      _e(M), xt.remove(M);
    }
    function _e(M) {
      const U = xt.get(M).programs;
      U !== void 0 && (U.forEach(function(z) {
        vt.releaseProgram(z);
      }), M.isShaderMaterial && vt.releaseShaderCache(M));
    }
    this.renderBufferDirect = function(M, U, z, V, N, Q) {
      U === null && (U = ie);
      const at = N.isMesh && N.matrixWorld.determinant() < 0, ut = Co(M, U, z, V, N);
      St.setMaterial(V, at);
      let mt = z.index, At = 1;
      if (V.wireframe === !0) {
        if (mt = J.getWireframeAttribute(z), mt === void 0) return;
        At = 2;
      }
      const Ct = z.drawRange, yt = z.attributes.position;
      let Wt = Ct.start * At, Kt = (Ct.start + Ct.count) * At;
      Q !== null && (Wt = Math.max(Wt, Q.start * At), Kt = Math.min(Kt, (Q.start + Q.count) * At)), mt !== null ? (Wt = Math.max(Wt, 0), Kt = Math.min(Kt, mt.count)) : yt != null && (Wt = Math.max(Wt, 0), Kt = Math.min(Kt, yt.count));
      const oe = Kt - Wt;
      if (oe < 0 || oe === 1 / 0) return;
      te.setup(N, V, ut, z, mt);
      let re, qt = pt;
      if (mt !== null && (re = K.get(mt), qt = Gt, qt.setIndex(re)), N.isMesh)
        V.wireframe === !0 ? (St.setLineWidth(V.wireframeLinewidth * ae()), qt.setMode(I.LINES)) : qt.setMode(I.TRIANGLES);
      else if (N.isLine) {
        let Et = V.linewidth;
        Et === void 0 && (Et = 1), St.setLineWidth(Et * ae()), N.isLineSegments ? qt.setMode(I.LINES) : N.isLineLoop ? qt.setMode(I.LINE_LOOP) : qt.setMode(I.LINE_STRIP);
      } else N.isPoints ? qt.setMode(I.POINTS) : N.isSprite && qt.setMode(I.TRIANGLES);
      if (N.isBatchedMesh)
        if (N._multiDrawInstances !== null)
          qt.renderMultiDrawInstances(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount, N._multiDrawInstances);
        else if (kt.get("WEBGL_multi_draw"))
          qt.renderMultiDraw(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount);
        else {
          const Et = N._multiDrawStarts, me = N._multiDrawCounts, Zt = N._multiDrawCount, Be = mt ? K.get(mt).bytesPerElement : 1, wn = xt.get(V).currentProgram.getUniforms();
          for (let Ce = 0; Ce < Zt; Ce++)
            wn.setValue(I, "_gl_DrawID", Ce), qt.render(Et[Ce] / Be, me[Ce]);
        }
      else if (N.isInstancedMesh)
        qt.renderInstances(Wt, oe, N.count);
      else if (z.isInstancedBufferGeometry) {
        const Et = z._maxInstanceCount !== void 0 ? z._maxInstanceCount : 1 / 0, me = Math.min(z.instanceCount, Et);
        qt.renderInstances(Wt, oe, me);
      } else
        qt.render(Wt, oe);
    };
    function Jt(M, U, z) {
      M.transparent === !0 && M.side === 2 && M.forceSinglePass === !1 ? (M.side = 1, M.needsUpdate = !0, yi(M, U, z), M.side = 0, M.needsUpdate = !0, yi(M, U, z), M.side = 2) : yi(M, U, z);
    }
    this.compile = function(M, U, z = null) {
      z === null && (z = M), d = Ht.get(z), d.init(U), E.push(d), z.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (d.pushLight(N), N.castShadow && d.pushShadow(N));
      }), M !== z && M.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (d.pushLight(N), N.castShadow && d.pushShadow(N));
      }), d.setupLights();
      const V = /* @__PURE__ */ new Set();
      return M.traverse(function(N) {
        if (!(N.isMesh || N.isPoints || N.isLine || N.isSprite))
          return;
        const Q = N.material;
        if (Q)
          if (Array.isArray(Q))
            for (let at = 0; at < Q.length; at++) {
              const ut = Q[at];
              Jt(ut, z, N), V.add(ut);
            }
          else
            Jt(Q, z, N), V.add(Q);
      }), E.pop(), d = null, V;
    }, this.compileAsync = function(M, U, z = null) {
      const V = this.compile(M, U, z);
      return new Promise((N) => {
        function Q() {
          if (V.forEach(function(at) {
            xt.get(at).currentProgram.isReady() && V.delete(at);
          }), V.size === 0) {
            N(M);
            return;
          }
          setTimeout(Q, 10);
        }
        kt.get("KHR_parallel_shader_compile") !== null ? Q() : setTimeout(Q, 10);
      });
    };
    let Oe = null;
    function Ze(M) {
      Oe && Oe(M);
    }
    function _r() {
      fn.stop();
    }
    function vr() {
      fn.start();
    }
    const fn = new xo();
    fn.setAnimationLoop(Ze), typeof self < "u" && fn.setContext(self), this.setAnimationLoop = function(M) {
      Oe = M, W.setAnimationLoop(M), M === null ? fn.stop() : fn.start();
    }, W.addEventListener("sessionstart", _r), W.addEventListener("sessionend", vr), this.render = function(M, U) {
      if (U !== void 0 && U.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (A === !0) return;
      if (M.matrixWorldAutoUpdate === !0 && M.updateMatrixWorld(), U.parent === null && U.matrixWorldAutoUpdate === !0 && U.updateMatrixWorld(), W.enabled === !0 && W.isPresenting === !0 && (W.cameraAutoUpdate === !0 && W.updateCamera(U), U = W.getCamera()), M.isScene === !0 && M.onBeforeRender(y, M, U, P), d = Ht.get(M, E.length), d.init(U), E.push(d), Mt.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), q.setFromProjectionMatrix(Mt), gt = this.localClippingEnabled, et = tt.init(this.clippingPlanes, gt), m = dt.get(M, T.length), m.init(), T.push(m), W.enabled === !0 && W.isPresenting === !0) {
        const Q = y.xr.getDepthSensingMesh();
        Q !== null && as(Q, U, -1 / 0, y.sortObjects);
      }
      as(M, U, 0, y.sortObjects), m.finish(), y.sortObjects === !0 && m.sort(nt, j), Vt = W.enabled === !1 || W.isPresenting === !1 || W.hasDepthSensing() === !1, Vt && Tt.addToRenderList(m, M), this.info.render.frame++, et === !0 && tt.beginShadows();
      const z = d.state.shadowsArray;
      ft.render(z, M, U), et === !0 && tt.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const V = m.opaque, N = m.transmissive;
      if (d.setupLights(), U.isArrayCamera) {
        const Q = U.cameras;
        if (N.length > 0)
          for (let at = 0, ut = Q.length; at < ut; at++) {
            const mt = Q[at];
            Sr(V, N, M, mt);
          }
        Vt && Tt.render(M);
        for (let at = 0, ut = Q.length; at < ut; at++) {
          const mt = Q[at];
          xr(m, M, mt, mt.viewport);
        }
      } else
        N.length > 0 && Sr(V, N, M, U), Vt && Tt.render(M), xr(m, M, U);
      P !== null && R === 0 && (w.updateMultisampleRenderTarget(P), w.updateRenderTargetMipmap(P)), M.isScene === !0 && M.onAfterRender(y, M, U), te.resetDefaultState(), _ = -1, S = null, E.pop(), E.length > 0 ? (d = E[E.length - 1], et === !0 && tt.setGlobalState(y.clippingPlanes, d.state.camera)) : d = null, T.pop(), T.length > 0 ? m = T[T.length - 1] : m = null;
    };
    function as(M, U, z, V) {
      if (M.visible === !1) return;
      if (M.layers.test(U.layers)) {
        if (M.isGroup)
          z = M.renderOrder;
        else if (M.isLOD)
          M.autoUpdate === !0 && M.update(U);
        else if (M.isLight)
          d.pushLight(M), M.castShadow && d.pushShadow(M);
        else if (M.isSprite) {
          if (!M.frustumCulled || q.intersectsSprite(M)) {
            V && Ut.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Mt);
            const at = Y.update(M), ut = M.material;
            ut.visible && m.push(M, at, ut, z, Ut.z, null);
          }
        } else if ((M.isMesh || M.isLine || M.isPoints) && (!M.frustumCulled || q.intersectsObject(M))) {
          const at = Y.update(M), ut = M.material;
          if (V && (M.boundingSphere !== void 0 ? (M.boundingSphere === null && M.computeBoundingSphere(), Ut.copy(M.boundingSphere.center)) : (at.boundingSphere === null && at.computeBoundingSphere(), Ut.copy(at.boundingSphere.center)), Ut.applyMatrix4(M.matrixWorld).applyMatrix4(Mt)), Array.isArray(ut)) {
            const mt = at.groups;
            for (let At = 0, Ct = mt.length; At < Ct; At++) {
              const yt = mt[At], Wt = ut[yt.materialIndex];
              Wt && Wt.visible && m.push(M, at, Wt, z, Ut.z, yt);
            }
          } else ut.visible && m.push(M, at, ut, z, Ut.z, null);
        }
      }
      const Q = M.children;
      for (let at = 0, ut = Q.length; at < ut; at++)
        as(Q[at], U, z, V);
    }
    function xr(M, U, z, V) {
      const N = M.opaque, Q = M.transmissive, at = M.transparent;
      d.setupLightsView(z), et === !0 && tt.setGlobalState(y.clippingPlanes, z), V && St.viewport(L.copy(V)), N.length > 0 && Mi(N, U, z), Q.length > 0 && Mi(Q, U, z), at.length > 0 && Mi(at, U, z), St.buffers.depth.setTest(!0), St.buffers.depth.setMask(!0), St.buffers.color.setMask(!0), St.setPolygonOffset(!1);
    }
    function Sr(M, U, z, V) {
      if ((z.isScene === !0 ? z.overrideMaterial : null) !== null)
        return;
      d.state.transmissionRenderTarget[V.id] === void 0 && (d.state.transmissionRenderTarget[V.id] = new Tn(1, 1, {
        generateMipmaps: !0,
        type: kt.has("EXT_color_buffer_half_float") || kt.has("EXT_color_buffer_float") ? 1016 : 1009,
        minFilter: 1008,
        samples: 4,
        stencilBuffer: r,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: Yt.workingColorSpace
      }));
      const Q = d.state.transmissionRenderTarget[V.id], at = V.viewport || L;
      Q.setSize(at.z * y.transmissionResolutionScale, at.w * y.transmissionResolutionScale);
      const ut = y.getRenderTarget();
      y.setRenderTarget(Q), y.getClearColor(H), X = y.getClearAlpha(), X < 1 && y.setClearColor(16777215, 0.5), y.clear(), Vt && Tt.render(z);
      const mt = y.toneMapping;
      y.toneMapping = 0;
      const At = V.viewport;
      if (V.viewport !== void 0 && (V.viewport = void 0), d.setupLightsView(V), et === !0 && tt.setGlobalState(y.clippingPlanes, V), Mi(M, z, V), w.updateMultisampleRenderTarget(Q), w.updateRenderTargetMipmap(Q), kt.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Ct = !1;
        for (let yt = 0, Wt = U.length; yt < Wt; yt++) {
          const Kt = U[yt], oe = Kt.object, re = Kt.geometry, qt = Kt.material, Et = Kt.group;
          if (qt.side === 2 && oe.layers.test(V.layers)) {
            const me = qt.side;
            qt.side = 1, qt.needsUpdate = !0, Mr(oe, z, V, re, qt, Et), qt.side = me, qt.needsUpdate = !0, Ct = !0;
          }
        }
        Ct === !0 && (w.updateMultisampleRenderTarget(Q), w.updateRenderTargetMipmap(Q));
      }
      y.setRenderTarget(ut), y.setClearColor(H, X), At !== void 0 && (V.viewport = At), y.toneMapping = mt;
    }
    function Mi(M, U, z) {
      const V = U.isScene === !0 ? U.overrideMaterial : null;
      for (let N = 0, Q = M.length; N < Q; N++) {
        const at = M[N], ut = at.object, mt = at.geometry, At = V === null ? at.material : V, Ct = at.group;
        ut.layers.test(z.layers) && Mr(ut, U, z, mt, At, Ct);
      }
    }
    function Mr(M, U, z, V, N, Q) {
      M.onBeforeRender(y, U, z, V, N, Q), M.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse, M.matrixWorld), M.normalMatrix.getNormalMatrix(M.modelViewMatrix), N.onBeforeRender(y, U, z, V, M, Q), N.transparent === !0 && N.side === 2 && N.forceSinglePass === !1 ? (N.side = 1, N.needsUpdate = !0, y.renderBufferDirect(z, U, V, N, M, Q), N.side = 0, N.needsUpdate = !0, y.renderBufferDirect(z, U, V, N, M, Q), N.side = 2) : y.renderBufferDirect(z, U, V, N, M, Q), M.onAfterRender(y, U, z, V, N, Q);
    }
    function yi(M, U, z) {
      U.isScene !== !0 && (U = ie);
      const V = xt.get(M), N = d.state.lights, Q = d.state.shadowsArray, at = N.state.version, ut = vt.getParameters(M, N.state, Q, U, z), mt = vt.getProgramCacheKey(ut);
      let At = V.programs;
      V.environment = M.isMeshStandardMaterial ? U.environment : null, V.fog = U.fog, V.envMap = (M.isMeshStandardMaterial ? B : x).get(M.envMap || V.environment), V.envMapRotation = V.environment !== null && M.envMap === null ? U.environmentRotation : M.envMapRotation, At === void 0 && (M.addEventListener("dispose", Pt), At = /* @__PURE__ */ new Map(), V.programs = At);
      let Ct = At.get(mt);
      if (Ct !== void 0) {
        if (V.currentProgram === Ct && V.lightsStateVersion === at)
          return Er(M, ut), Ct;
      } else
        ut.uniforms = vt.getUniforms(M), M.onBeforeCompile(ut, y), Ct = vt.acquireProgram(ut, mt), At.set(mt, Ct), V.uniforms = ut.uniforms;
      const yt = V.uniforms;
      return (!M.isShaderMaterial && !M.isRawShaderMaterial || M.clipping === !0) && (yt.clippingPlanes = tt.uniform), Er(M, ut), V.needsLights = Lo(M), V.lightsStateVersion = at, V.needsLights && (yt.ambientLightColor.value = N.state.ambient, yt.lightProbe.value = N.state.probe, yt.directionalLights.value = N.state.directional, yt.directionalLightShadows.value = N.state.directionalShadow, yt.spotLights.value = N.state.spot, yt.spotLightShadows.value = N.state.spotShadow, yt.rectAreaLights.value = N.state.rectArea, yt.ltc_1.value = N.state.rectAreaLTC1, yt.ltc_2.value = N.state.rectAreaLTC2, yt.pointLights.value = N.state.point, yt.pointLightShadows.value = N.state.pointShadow, yt.hemisphereLights.value = N.state.hemi, yt.directionalShadowMap.value = N.state.directionalShadowMap, yt.directionalShadowMatrix.value = N.state.directionalShadowMatrix, yt.spotShadowMap.value = N.state.spotShadowMap, yt.spotLightMatrix.value = N.state.spotLightMatrix, yt.spotLightMap.value = N.state.spotLightMap, yt.pointShadowMap.value = N.state.pointShadowMap, yt.pointShadowMatrix.value = N.state.pointShadowMatrix), V.currentProgram = Ct, V.uniformsList = null, Ct;
    }
    function yr(M) {
      if (M.uniformsList === null) {
        const U = M.currentProgram.getUniforms();
        M.uniformsList = Ji.seqWithValue(U.seq, M.uniforms);
      }
      return M.uniformsList;
    }
    function Er(M, U) {
      const z = xt.get(M);
      z.outputColorSpace = U.outputColorSpace, z.batching = U.batching, z.batchingColor = U.batchingColor, z.instancing = U.instancing, z.instancingColor = U.instancingColor, z.instancingMorph = U.instancingMorph, z.skinning = U.skinning, z.morphTargets = U.morphTargets, z.morphNormals = U.morphNormals, z.morphColors = U.morphColors, z.morphTargetsCount = U.morphTargetsCount, z.numClippingPlanes = U.numClippingPlanes, z.numIntersection = U.numClipIntersection, z.vertexAlphas = U.vertexAlphas, z.vertexTangents = U.vertexTangents, z.toneMapping = U.toneMapping;
    }
    function Co(M, U, z, V, N) {
      U.isScene !== !0 && (U = ie), w.resetTextureUnits();
      const Q = U.fog, at = V.isMeshStandardMaterial ? U.environment : null, ut = P === null ? y.outputColorSpace : P.isXRRenderTarget === !0 ? P.texture.colorSpace : Kn, mt = (V.isMeshStandardMaterial ? B : x).get(V.envMap || at), At = V.vertexColors === !0 && !!z.attributes.color && z.attributes.color.itemSize === 4, Ct = !!z.attributes.tangent && (!!V.normalMap || V.anisotropy > 0), yt = !!z.morphAttributes.position, Wt = !!z.morphAttributes.normal, Kt = !!z.morphAttributes.color;
      let oe = 0;
      V.toneMapped && (P === null || P.isXRRenderTarget === !0) && (oe = y.toneMapping);
      const re = z.morphAttributes.position || z.morphAttributes.normal || z.morphAttributes.color, qt = re !== void 0 ? re.length : 0, Et = xt.get(V), me = d.state.lights;
      if (et === !0 && (gt === !0 || M !== S)) {
        const Ee = M === S && V.id === _;
        tt.setState(V, M, Ee);
      }
      let Zt = !1;
      V.version === Et.__version ? (Et.needsLights && Et.lightsStateVersion !== me.state.version || Et.outputColorSpace !== ut || N.isBatchedMesh && Et.batching === !1 || !N.isBatchedMesh && Et.batching === !0 || N.isBatchedMesh && Et.batchingColor === !0 && N.colorTexture === null || N.isBatchedMesh && Et.batchingColor === !1 && N.colorTexture !== null || N.isInstancedMesh && Et.instancing === !1 || !N.isInstancedMesh && Et.instancing === !0 || N.isSkinnedMesh && Et.skinning === !1 || !N.isSkinnedMesh && Et.skinning === !0 || N.isInstancedMesh && Et.instancingColor === !0 && N.instanceColor === null || N.isInstancedMesh && Et.instancingColor === !1 && N.instanceColor !== null || N.isInstancedMesh && Et.instancingMorph === !0 && N.morphTexture === null || N.isInstancedMesh && Et.instancingMorph === !1 && N.morphTexture !== null || Et.envMap !== mt || V.fog === !0 && Et.fog !== Q || Et.numClippingPlanes !== void 0 && (Et.numClippingPlanes !== tt.numPlanes || Et.numIntersection !== tt.numIntersection) || Et.vertexAlphas !== At || Et.vertexTangents !== Ct || Et.morphTargets !== yt || Et.morphNormals !== Wt || Et.morphColors !== Kt || Et.toneMapping !== oe || Et.morphTargetsCount !== qt) && (Zt = !0) : (Zt = !0, Et.__version = V.version);
      let Be = Et.currentProgram;
      Zt === !0 && (Be = yi(V, U, N));
      let wn = !1, Ce = !1, ei = !1;
      const ne = Be.getUniforms(), Ue = Et.uniforms;
      if (St.useProgram(Be.program) && (wn = !0, Ce = !0, ei = !0), V.id !== _ && (_ = V.id, Ce = !0), wn || S !== M) {
        St.buffers.depth.getReversed() ? (it.copy(M.projectionMatrix), tl(it), el(it), ne.setValue(I, "projectionMatrix", it)) : ne.setValue(I, "projectionMatrix", M.projectionMatrix), ne.setValue(I, "viewMatrix", M.matrixWorldInverse);
        const Ae = ne.map.cameraPosition;
        Ae !== void 0 && Ae.setValue(I, bt.setFromMatrixPosition(M.matrixWorld)), zt.logarithmicDepthBuffer && ne.setValue(
          I,
          "logDepthBufFC",
          2 / (Math.log(M.far + 1) / Math.LN2)
        ), (V.isMeshPhongMaterial || V.isMeshToonMaterial || V.isMeshLambertMaterial || V.isMeshBasicMaterial || V.isMeshStandardMaterial || V.isShaderMaterial) && ne.setValue(I, "isOrthographic", M.isOrthographicCamera === !0), S !== M && (S = M, Ce = !0, ei = !0);
      }
      if (N.isSkinnedMesh) {
        ne.setOptional(I, N, "bindMatrix"), ne.setOptional(I, N, "bindMatrixInverse");
        const Ee = N.skeleton;
        Ee && (Ee.boneTexture === null && Ee.computeBoneTexture(), ne.setValue(I, "boneTexture", Ee.boneTexture, w));
      }
      N.isBatchedMesh && (ne.setOptional(I, N, "batchingTexture"), ne.setValue(I, "batchingTexture", N._matricesTexture, w), ne.setOptional(I, N, "batchingIdTexture"), ne.setValue(I, "batchingIdTexture", N._indirectTexture, w), ne.setOptional(I, N, "batchingColorTexture"), N._colorsTexture !== null && ne.setValue(I, "batchingColorTexture", N._colorsTexture, w));
      const Ne = z.morphAttributes;
      if ((Ne.position !== void 0 || Ne.normal !== void 0 || Ne.color !== void 0) && wt.update(N, z, Be), (Ce || Et.receiveShadow !== N.receiveShadow) && (Et.receiveShadow = N.receiveShadow, ne.setValue(I, "receiveShadow", N.receiveShadow)), V.isMeshGouraudMaterial && V.envMap !== null && (Ue.envMap.value = mt, Ue.flipEnvMap.value = mt.isCubeTexture && mt.isRenderTargetTexture === !1 ? -1 : 1), V.isMeshStandardMaterial && V.envMap === null && U.environment !== null && (Ue.envMapIntensity.value = U.environmentIntensity), Ce && (ne.setValue(I, "toneMappingExposure", y.toneMappingExposure), Et.needsLights && Po(Ue, ei), Q && V.fog === !0 && ot.refreshFogUniforms(Ue, Q), ot.refreshMaterialUniforms(Ue, V, G, $, d.state.transmissionRenderTarget[M.id]), Ji.upload(I, yr(Et), Ue, w)), V.isShaderMaterial && V.uniformsNeedUpdate === !0 && (Ji.upload(I, yr(Et), Ue, w), V.uniformsNeedUpdate = !1), V.isSpriteMaterial && ne.setValue(I, "center", N.center), ne.setValue(I, "modelViewMatrix", N.modelViewMatrix), ne.setValue(I, "normalMatrix", N.normalMatrix), ne.setValue(I, "modelMatrix", N.matrixWorld), V.isShaderMaterial || V.isRawShaderMaterial) {
        const Ee = V.uniformsGroups;
        for (let Ae = 0, os = Ee.length; Ae < os; Ae++) {
          const pn = Ee[Ae];
          D.update(pn, Be), D.bind(pn, Be);
        }
      }
      return Be;
    }
    function Po(M, U) {
      M.ambientLightColor.needsUpdate = U, M.lightProbe.needsUpdate = U, M.directionalLights.needsUpdate = U, M.directionalLightShadows.needsUpdate = U, M.pointLights.needsUpdate = U, M.pointLightShadows.needsUpdate = U, M.spotLights.needsUpdate = U, M.spotLightShadows.needsUpdate = U, M.rectAreaLights.needsUpdate = U, M.hemisphereLights.needsUpdate = U;
    }
    function Lo(M) {
      return M.isMeshLambertMaterial || M.isMeshToonMaterial || M.isMeshPhongMaterial || M.isMeshStandardMaterial || M.isShadowMaterial || M.isShaderMaterial && M.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return b;
    }, this.getActiveMipmapLevel = function() {
      return R;
    }, this.getRenderTarget = function() {
      return P;
    }, this.setRenderTargetTextures = function(M, U, z) {
      xt.get(M.texture).__webglTexture = U, xt.get(M.depthTexture).__webglTexture = z;
      const V = xt.get(M);
      V.__hasExternalTextures = !0, V.__autoAllocateDepthBuffer = z === void 0, V.__autoAllocateDepthBuffer || kt.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), V.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(M, U) {
      const z = xt.get(M);
      z.__webglFramebuffer = U, z.__useDefaultFramebuffer = U === void 0;
    };
    const Io = I.createFramebuffer();
    this.setRenderTarget = function(M, U = 0, z = 0) {
      P = M, b = U, R = z;
      let V = !0, N = null, Q = !1, at = !1;
      if (M) {
        const mt = xt.get(M);
        if (mt.__useDefaultFramebuffer !== void 0)
          St.bindFramebuffer(I.FRAMEBUFFER, null), V = !1;
        else if (mt.__webglFramebuffer === void 0)
          w.setupRenderTarget(M);
        else if (mt.__hasExternalTextures)
          w.rebindTextures(M, xt.get(M.texture).__webglTexture, xt.get(M.depthTexture).__webglTexture);
        else if (M.depthBuffer) {
          const yt = M.depthTexture;
          if (mt.__boundDepthTexture !== yt) {
            if (yt !== null && xt.has(yt) && (M.width !== yt.image.width || M.height !== yt.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            w.setupDepthRenderbuffer(M);
          }
        }
        const At = M.texture;
        (At.isData3DTexture || At.isDataArrayTexture || At.isCompressedArrayTexture) && (at = !0);
        const Ct = xt.get(M).__webglFramebuffer;
        M.isWebGLCubeRenderTarget ? (Array.isArray(Ct[U]) ? N = Ct[U][z] : N = Ct[U], Q = !0) : M.samples > 0 && w.useMultisampledRTT(M) === !1 ? N = xt.get(M).__webglMultisampledFramebuffer : Array.isArray(Ct) ? N = Ct[z] : N = Ct, L.copy(M.viewport), O.copy(M.scissor), F = M.scissorTest;
      } else
        L.copy(_t).multiplyScalar(G).floor(), O.copy(Rt).multiplyScalar(G).floor(), F = Xt;
      if (z !== 0 && (N = Io), St.bindFramebuffer(I.FRAMEBUFFER, N) && V && St.drawBuffers(M, N), St.viewport(L), St.scissor(O), St.setScissorTest(F), Q) {
        const mt = xt.get(M.texture);
        I.framebufferTexture2D(I.FRAMEBUFFER, I.COLOR_ATTACHMENT0, I.TEXTURE_CUBE_MAP_POSITIVE_X + U, mt.__webglTexture, z);
      } else if (at) {
        const mt = xt.get(M.texture), At = U;
        I.framebufferTextureLayer(I.FRAMEBUFFER, I.COLOR_ATTACHMENT0, mt.__webglTexture, z, At);
      } else if (M !== null && z !== 0) {
        const mt = xt.get(M.texture);
        I.framebufferTexture2D(I.FRAMEBUFFER, I.COLOR_ATTACHMENT0, I.TEXTURE_2D, mt.__webglTexture, z);
      }
      _ = -1;
    }, this.readRenderTargetPixels = function(M, U, z, V, N, Q, at) {
      if (!(M && M.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let ut = xt.get(M).__webglFramebuffer;
      if (M.isWebGLCubeRenderTarget && at !== void 0 && (ut = ut[at]), ut) {
        St.bindFramebuffer(I.FRAMEBUFFER, ut);
        try {
          const mt = M.texture, At = mt.format, Ct = mt.type;
          if (!zt.textureFormatReadable(At)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!zt.textureTypeReadable(Ct)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          U >= 0 && U <= M.width - V && z >= 0 && z <= M.height - N && I.readPixels(U, z, V, N, It.convert(At), It.convert(Ct), Q);
        } finally {
          const mt = P !== null ? xt.get(P).__webglFramebuffer : null;
          St.bindFramebuffer(I.FRAMEBUFFER, mt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(M, U, z, V, N, Q, at) {
      if (!(M && M.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let ut = xt.get(M).__webglFramebuffer;
      if (M.isWebGLCubeRenderTarget && at !== void 0 && (ut = ut[at]), ut) {
        const mt = M.texture, At = mt.format, Ct = mt.type;
        if (!zt.textureFormatReadable(At))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!zt.textureTypeReadable(Ct))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (U >= 0 && U <= M.width - V && z >= 0 && z <= M.height - N) {
          St.bindFramebuffer(I.FRAMEBUFFER, ut);
          const yt = I.createBuffer();
          I.bindBuffer(I.PIXEL_PACK_BUFFER, yt), I.bufferData(I.PIXEL_PACK_BUFFER, Q.byteLength, I.STREAM_READ), I.readPixels(U, z, V, N, It.convert(At), It.convert(Ct), 0);
          const Wt = P !== null ? xt.get(P).__webglFramebuffer : null;
          St.bindFramebuffer(I.FRAMEBUFFER, Wt);
          const Kt = I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return I.flush(), await Qo(I, Kt, 4), I.bindBuffer(I.PIXEL_PACK_BUFFER, yt), I.getBufferSubData(I.PIXEL_PACK_BUFFER, 0, Q), I.deleteBuffer(yt), I.deleteSync(Kt), Q;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(M, U = null, z = 0) {
      M.isTexture !== !0 && (qn("WebGLRenderer: copyFramebufferToTexture function signature has changed."), U = arguments[0] || null, M = arguments[1]);
      const V = Math.pow(2, -z), N = Math.floor(M.image.width * V), Q = Math.floor(M.image.height * V), at = U !== null ? U.x : 0, ut = U !== null ? U.y : 0;
      w.setTexture2D(M, 0), I.copyTexSubImage2D(I.TEXTURE_2D, z, 0, 0, at, ut, N, Q), St.unbindTexture();
    };
    const Do = I.createFramebuffer(), Uo = I.createFramebuffer();
    this.copyTextureToTexture = function(M, U, z = null, V = null, N = 0, Q = null) {
      M.isTexture !== !0 && (qn("WebGLRenderer: copyTextureToTexture function signature has changed."), V = arguments[0] || null, M = arguments[1], U = arguments[2], Q = arguments[3] || 0, z = null), Q === null && (N !== 0 ? (qn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), Q = N, N = 0) : Q = 0);
      let at, ut, mt, At, Ct, yt, Wt, Kt, oe;
      const re = M.isCompressedTexture ? M.mipmaps[Q] : M.image;
      if (z !== null)
        at = z.max.x - z.min.x, ut = z.max.y - z.min.y, mt = z.isBox3 ? z.max.z - z.min.z : 1, At = z.min.x, Ct = z.min.y, yt = z.isBox3 ? z.min.z : 0;
      else {
        const Ne = Math.pow(2, -N);
        at = Math.floor(re.width * Ne), ut = Math.floor(re.height * Ne), M.isDataArrayTexture ? mt = re.depth : M.isData3DTexture ? mt = Math.floor(re.depth * Ne) : mt = 1, At = 0, Ct = 0, yt = 0;
      }
      V !== null ? (Wt = V.x, Kt = V.y, oe = V.z) : (Wt = 0, Kt = 0, oe = 0);
      const qt = It.convert(U.format), Et = It.convert(U.type);
      let me;
      U.isData3DTexture ? (w.setTexture3D(U, 0), me = I.TEXTURE_3D) : U.isDataArrayTexture || U.isCompressedArrayTexture ? (w.setTexture2DArray(U, 0), me = I.TEXTURE_2D_ARRAY) : (w.setTexture2D(U, 0), me = I.TEXTURE_2D), I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL, U.flipY), I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha), I.pixelStorei(I.UNPACK_ALIGNMENT, U.unpackAlignment);
      const Zt = I.getParameter(I.UNPACK_ROW_LENGTH), Be = I.getParameter(I.UNPACK_IMAGE_HEIGHT), wn = I.getParameter(I.UNPACK_SKIP_PIXELS), Ce = I.getParameter(I.UNPACK_SKIP_ROWS), ei = I.getParameter(I.UNPACK_SKIP_IMAGES);
      I.pixelStorei(I.UNPACK_ROW_LENGTH, re.width), I.pixelStorei(I.UNPACK_IMAGE_HEIGHT, re.height), I.pixelStorei(I.UNPACK_SKIP_PIXELS, At), I.pixelStorei(I.UNPACK_SKIP_ROWS, Ct), I.pixelStorei(I.UNPACK_SKIP_IMAGES, yt);
      const ne = M.isDataArrayTexture || M.isData3DTexture, Ue = U.isDataArrayTexture || U.isData3DTexture;
      if (M.isDepthTexture) {
        const Ne = xt.get(M), Ee = xt.get(U), Ae = xt.get(Ne.__renderTarget), os = xt.get(Ee.__renderTarget);
        St.bindFramebuffer(I.READ_FRAMEBUFFER, Ae.__webglFramebuffer), St.bindFramebuffer(I.DRAW_FRAMEBUFFER, os.__webglFramebuffer);
        for (let pn = 0; pn < mt; pn++)
          ne && (I.framebufferTextureLayer(I.READ_FRAMEBUFFER, I.COLOR_ATTACHMENT0, xt.get(M).__webglTexture, N, yt + pn), I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER, I.COLOR_ATTACHMENT0, xt.get(U).__webglTexture, Q, oe + pn)), I.blitFramebuffer(At, Ct, at, ut, Wt, Kt, at, ut, I.DEPTH_BUFFER_BIT, I.NEAREST);
        St.bindFramebuffer(I.READ_FRAMEBUFFER, null), St.bindFramebuffer(I.DRAW_FRAMEBUFFER, null);
      } else if (N !== 0 || M.isRenderTargetTexture || xt.has(M)) {
        const Ne = xt.get(M), Ee = xt.get(U);
        St.bindFramebuffer(I.READ_FRAMEBUFFER, Do), St.bindFramebuffer(I.DRAW_FRAMEBUFFER, Uo);
        for (let Ae = 0; Ae < mt; Ae++)
          ne ? I.framebufferTextureLayer(I.READ_FRAMEBUFFER, I.COLOR_ATTACHMENT0, Ne.__webglTexture, N, yt + Ae) : I.framebufferTexture2D(I.READ_FRAMEBUFFER, I.COLOR_ATTACHMENT0, I.TEXTURE_2D, Ne.__webglTexture, N), Ue ? I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER, I.COLOR_ATTACHMENT0, Ee.__webglTexture, Q, oe + Ae) : I.framebufferTexture2D(I.DRAW_FRAMEBUFFER, I.COLOR_ATTACHMENT0, I.TEXTURE_2D, Ee.__webglTexture, Q), N !== 0 ? I.blitFramebuffer(At, Ct, at, ut, Wt, Kt, at, ut, I.COLOR_BUFFER_BIT, I.NEAREST) : Ue ? I.copyTexSubImage3D(me, Q, Wt, Kt, oe + Ae, At, Ct, at, ut) : I.copyTexSubImage2D(me, Q, Wt, Kt, At, Ct, at, ut);
        St.bindFramebuffer(I.READ_FRAMEBUFFER, null), St.bindFramebuffer(I.DRAW_FRAMEBUFFER, null);
      } else
        Ue ? M.isDataTexture || M.isData3DTexture ? I.texSubImage3D(me, Q, Wt, Kt, oe, at, ut, mt, qt, Et, re.data) : U.isCompressedArrayTexture ? I.compressedTexSubImage3D(me, Q, Wt, Kt, oe, at, ut, mt, qt, re.data) : I.texSubImage3D(me, Q, Wt, Kt, oe, at, ut, mt, qt, Et, re) : M.isDataTexture ? I.texSubImage2D(I.TEXTURE_2D, Q, Wt, Kt, at, ut, qt, Et, re.data) : M.isCompressedTexture ? I.compressedTexSubImage2D(I.TEXTURE_2D, Q, Wt, Kt, re.width, re.height, qt, re.data) : I.texSubImage2D(I.TEXTURE_2D, Q, Wt, Kt, at, ut, qt, Et, re);
      I.pixelStorei(I.UNPACK_ROW_LENGTH, Zt), I.pixelStorei(I.UNPACK_IMAGE_HEIGHT, Be), I.pixelStorei(I.UNPACK_SKIP_PIXELS, wn), I.pixelStorei(I.UNPACK_SKIP_ROWS, Ce), I.pixelStorei(I.UNPACK_SKIP_IMAGES, ei), Q === 0 && U.generateMipmaps && I.generateMipmap(me), St.unbindTexture();
    }, this.copyTextureToTexture3D = function(M, U, z = null, V = null, N = 0) {
      return M.isTexture !== !0 && (qn("WebGLRenderer: copyTextureToTexture3D function signature has changed."), z = arguments[0] || null, V = arguments[1] || null, M = arguments[2], U = arguments[3], N = arguments[4] || 0), qn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(M, U, z, V, N);
    }, this.initRenderTarget = function(M) {
      xt.get(M).__webglFramebuffer === void 0 && w.setupRenderTarget(M);
    }, this.initTexture = function(M) {
      M.isCubeTexture ? w.setTextureCube(M, 0) : M.isData3DTexture ? w.setTexture3D(M, 0) : M.isDataArrayTexture || M.isCompressedArrayTexture ? w.setTexture2DArray(M, 0) : w.setTexture2D(M, 0), St.unbindTexture();
    }, this.resetState = function() {
      b = 0, R = 0, P = null, St.reset(), te.reset();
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
const To = '(function(){"use strict";class _{bytes;view;offset;constructor(s,t=0){this.bytes=s,this.view=new DataView(s.buffer,s.byteOffset,s.byteLength),this.offset=t}get length(){return this.bytes.length}get remaining(){return this.bytes.length-this.offset}get eof(){return this.offset>=this.bytes.length}seek(s){return this.offset=s,this}skip(s){return this.offset+=s,this}u8(){return this.view.getUint8(this.offset++)}i8(){return this.view.getInt8(this.offset++)}u16(){const s=this.view.getUint16(this.offset,!0);return this.offset+=2,s}i16(){const s=this.view.getInt16(this.offset,!0);return this.offset+=2,s}u32(){const s=this.view.getUint32(this.offset,!0);return this.offset+=4,s}i32(){const s=this.view.getInt32(this.offset,!0);return this.offset+=4,s}f32(){const s=this.view.getFloat32(this.offset,!0);return this.offset+=4,s}vec3(){return[this.f32(),this.f32(),this.f32()]}str(){let s="";for(;this.offset<this.bytes.length;){const t=this.bytes[this.offset++];if(t===0)break;s+=String.fromCharCode(t)}return s}strFixed(s){const t=this.offset;let n="";for(let o=0;o<s;o++){const a=this.bytes[t+o];if(a===0)break;n+=String.fromCharCode(a)}return this.offset=t+s,n}slice(s){const t=this.bytes.subarray(this.offset,this.offset+s);return this.offset+=s,t}}const N={NetMsgStart:0,NetMsg:1,DemoStart:2,ConsoleCommand:3,ClientData:4,NextSection:5,Event:6,WeaponAnim:7,Sound:8,DemoBuffer:9},F=464;function le(e){const s=new _(e),t=s.strFixed(8);if(t!=="HLDEMO")throw new Error(`Not a GoldSrc demo: magic is "${t}", expected "HLDEMO"`);const n={magic:t,demoProtocol:s.i32(),netProtocol:s.i32(),mapName:s.strFixed(260),gameDir:s.strFixed(260),mapCrc:s.i32(),directoryOffset:s.i32()};if(n.demoProtocol!==5)throw new Error(`Unsupported demo protocol ${n.demoProtocol} (only 5 is supported)`);return n}function Ee(e,s){const t=new _(e,s.directoryOffset),n=t.i32();if(n<0||n>1024)throw new Error(`Demo directory is corrupt (claims ${n} entries)`);const o=[];for(let a=0;a<n;a++)o.push({type:t.i32(),description:t.strFixed(64),flags:t.i32(),cdTrack:t.i32(),trackTime:t.f32(),frameCount:t.i32(),offset:t.i32(),length:t.i32()});return o}function me(e,s){e.seek(s);const t=e.u8(),n=e.f32(),o=e.i32();return{type:t,time:n,frame:o,bodyOffset:e.offset}}function pe(e,s){const t=s.bodyOffset;switch(s.type){case N.NetMsgStart:case N.NetMsg:{const n=e.seek(t+F).i32();return t+F+4+n}case N.DemoStart:return t;case N.ConsoleCommand:return t+64;case N.ClientData:return t+32;case N.NextSection:return-1;case N.Event:return t+84;case N.WeaponAnim:return t+8;case N.Sound:{const n=e.seek(t+4).i32();return t+8+n+16}case N.DemoBuffer:{const n=e.seek(t).i32();return t+4+n}default:throw new Error(`Unknown demo frame type ${s.type} at offset ${s.bodyOffset-9}`)}}function he(e,s){const t=s.bodyOffset+F,n=e.seek(t).i32();return e.slice(n)}const w={FLOAT:4,INTEGER:8,ANGLE:16,STRING:128,SIGNED:1<<31},ge=[{name:"flags",bits:32,divisor:1,flags:w.INTEGER},{name:"name",bits:8,divisor:1,flags:w.STRING},{name:"offset",bits:16,divisor:1,flags:w.INTEGER},{name:"size",bits:8,divisor:1,flags:w.INTEGER},{name:"bits",bits:8,divisor:1,flags:w.INTEGER},{name:"divisor",bits:32,divisor:4e3,flags:w.FLOAT},{name:"preMultiplier",bits:32,divisor:4e3,flags:w.FLOAT}];function Te(){return{delta_description_t:ge.slice()}}function v(e,s){const t={},n=e.read(3),o=[];for(let a=0;a<n;a++)o.push(e.read(8));for(let a=0;a<n;a++)for(let c=0;c<8;c++){const l=a*8+c;if(l>=s.length)return t;if((o[a]&1<<c)===0)continue;const m=s[l];t[m.name]=Se(e,m)}return t}function Se(e,s){const{flags:t,bits:n,divisor:o}=s;if(t&w.STRING)return e.readString();if(t&w.ANGLE)return e.read(n)*(360/(1<<n));if(t&w.SIGNED){const a=e.read(1),c=e.read(n-1);return(a?-c:c)/o}return e.read(n)/o}function Ne(e,s,t,n){const o=[];for(let a=0;a<n;a++){const c=v(e,s.delta_description_t);o.push({name:String(c.name??""),bits:Number(c.bits??0),divisor:Number(c.divisor)||1,flags:Number(c.flags??0)})}return s[t]=o,o}class A{bytes;index;constructor(s,t=0){this.bytes=s,this.index=t*8}get bitsLeft(){return this.bytes.length*8-this.index}read(s){if(s===0)return 0;if(s>this.bitsLeft)throw new RangeError(`BitReader overrun: wanted ${s} bits, ${this.bitsLeft} left`);let t=0,n=0,o=this.index;for(;n<s;){const a=o&7,c=Math.min(s-n,8-a),l=this.bytes[o>>3]>>a&(1<<c)-1;t|=l<<n,o+=c,n+=c}return this.index=o,t>>>0}readSigned(s){const t=this.read(s);return s!==32&&t&1<<s-1?t|-1^(1<<s)-1:t|0}peek(s){const t=this.index,n=this.read(s);return this.index=t,n}skip(s){this.index+=s}readString(){let s="";for(;!(this.bitsLeft<8);){const t=this.read(8);if(t===0)break;s+=String.fromCharCode(t)}return s}readCoord(){const s=this.read(1),t=this.read(1);if(!s&&!t)return 0;const n=this.read(1),o=s?this.read(12):0,a=t?this.read(3):0,c=o+a/32;return n?-c:c}byteAlignedEnd(){return Math.ceil(this.index/8)}}const f={BAD:0,NOP:1,DISCONNECT:2,EVENT:3,VERSION:4,SETVIEW:5,SOUND:6,TIME:7,PRINT:8,STUFFTEXT:9,SETANGLE:10,SERVERINFO:11,LIGHTSTYLE:12,UPDATEUSERINFO:13,DELTADESCRIPTION:14,CLIENTDATA:15,STOPSOUND:16,PINGS:17,PARTICLE:18,DAMAGE:19,SPAWNSTATIC:20,EVENT_RELIABLE:21,SPAWNBASELINE:22,TEMPENTITY:23,SETPAUSE:24,SIGNONNUM:25,CENTERPRINT:26,KILLEDMONSTER:27,FOUNDSECRET:28,SPAWNSTATICSOUND:29,INTERMISSION:30,FINALE:31,CDTRACK:32,RESTORE:33,CUTSCENE:34,WEAPONANIM:35,DECALNAME:36,ROOMTYPE:37,ADDANGLE:38,NEWUSERMSG:39,PACKETENTITIES:40,DELTAPACKETENTITIES:41,CHOKE:42,RESOURCELIST:43,NEWMOVEVARS:44,RESOURCEREQUEST:45,CUSTOMIZATION:46,CROSSHAIRANGLE:47,SOUNDFADE:48,FILETXFERFAILED:49,HLTV:50,DIRECTOR:51,VOICEINIT:52,VOICEDATA:53,SENDEXTRAINFO:54,TIMESCALE:55,RESOURCELOCATION:56,SENDCVARVALUE:57,SENDCVARVALUE2:58},Ie=0,ye=2,we=5,Ae=1,ve=2,ke=4,Re=8,Oe=16,_e=32;function Ce(e,s,t){const n=new _(e);for(;n.remaining>0;){const o=n.offset,a=n.u8();a>f.SENDCVARVALUE2?be(n,a,s,t):De(n,a,s,t),t.onMessage?.(a,o,n.offset)}}function be(e,s,t,n){const o=t.userMessages.get(s),a=o&&o.size>-1?o.size:e.u8(),c=e.slice(a);o&&n.onUserMessage?.(o,c)}function De(e,s,t,n){switch(s){case f.BAD:throw new Error("svc_bad encountered — network stream is desynchronised");case f.NOP:return;case f.DISCONNECT:e.str();return;case f.EVENT:Le(e,t,n);return;case f.VERSION:e.u32();return;case f.SETVIEW:e.i16();return;case f.SOUND:Me(e,n);return;case f.TIME:{const o=e.f32();n.onTime?.(o);return}case f.PRINT:{const o=e.str();n.onPrint?.(o);return}case f.STUFFTEXT:e.str();return;case f.SETANGLE:e.skip(6);return;case f.SERVERINFO:Pe(e,t,n);return;case f.LIGHTSTYLE:e.u8(),e.str();return;case f.UPDATEUSERINFO:{const o=e.u8();e.u32();const a=e.str();e.skip(16),n.onUserInfo?.(o,a);return}case f.DELTADESCRIPTION:{const o=e.str(),a=e.u16(),c=new A(e.bytes,e.offset);Ne(c,t.deltas,o,a),e.seek(c.byteAlignedEnd());return}case f.CLIENTDATA:t.hltv||xe(e,t);return;case f.STOPSOUND:e.skip(2);return;case f.PINGS:Fe(e);return;case f.PARTICLE:e.skip(11);return;case f.DAMAGE:return;case f.SPAWNSTATIC:Ge(e);return;case f.EVENT_RELIABLE:Ue(e,t);return;case f.SPAWNBASELINE:We(e,t,n);return;case f.TEMPENTITY:Xe(e,n);return;case f.SETPAUSE:e.skip(1);return;case f.SIGNONNUM:e.skip(1);return;case f.CENTERPRINT:e.str();return;case f.KILLEDMONSTER:case f.FOUNDSECRET:case f.INTERMISSION:return;case f.SPAWNSTATICSOUND:e.skip(14);return;case f.FINALE:case f.CUTSCENE:e.str();return;case f.CDTRACK:e.skip(2);return;case f.RESTORE:{e.str();const o=e.u8();for(let a=0;a<o;a++)e.str();return}case f.WEAPONANIM:e.skip(2);return;case f.DECALNAME:e.u8(),e.str();return;case f.ROOMTYPE:e.skip(2);return;case f.ADDANGLE:e.skip(2);return;case f.NEWUSERMSG:{const o={index:e.u8(),size:e.i8(),name:e.strFixed(16)};t.userMessages.set(o.index,o);return}case f.PACKETENTITIES:{const o=z(e,t,!1);n.onPacketEntities?.(o,!1);return}case f.DELTAPACKETENTITIES:{const o=z(e,t,!0);n.onPacketEntities?.(o,!0);return}case f.CHOKE:return;case f.RESOURCELIST:Ve(e,n);return;case f.NEWMOVEVARS:e.skip(97),e.str();return;case f.RESOURCEREQUEST:e.skip(8);return;case f.CUSTOMIZATION:{e.skip(2),e.str(),e.skip(6),e.u8()&4&&e.skip(16);return}case f.CROSSHAIRANGLE:e.skip(2);return;case f.SOUNDFADE:e.skip(4);return;case f.FILETXFERFAILED:e.str();return;case f.HLTV:t.hltv=!0,e.skip(1);return;case f.DIRECTOR:{const o=e.u8(),a=e.slice(o);n.onDirector?.(a);return}case f.VOICEINIT:e.str(),e.skip(1);return;case f.VOICEDATA:{e.u8();const o=e.u16();e.skip(o);return}case f.SENDEXTRAINFO:e.str(),e.skip(1);return;case f.TIMESCALE:e.skip(4);return;case f.RESOURCELOCATION:e.str();return;case f.SENDCVARVALUE:e.str();return;case f.SENDCVARVALUE2:e.skip(4),e.str();return;default:throw new Error(`Unhandled svc message ${s}`)}}function Pe(e,s,t){e.i32(),e.i32(),e.i32(),e.skip(16);const n=e.u8();e.u8(),e.u8(),e.str();const o=e.str(),a=e.str();e.str(),e.skip(1),s.maxPlayers=n,t.onServerInfo?.({maxPlayers:n,mapFileName:a,hostName:o})}function Me(e,s){const t=new A(e.bytes,e.offset),n=t.read(9),o=n&Ae?t.read(8)/255:1;n&ve&&t.skip(8),t.skip(3);const a=t.read(11),c=t.read(n&ke?16:8),l=[t.read(1),t.read(1),t.read(1)],m=l.map(k=>k?t.readCoord():0),I=l.some(Boolean)?[m[0],m[1],m[2]]:null,T=n&Re?t.read(8):100;e.seek(t.byteAlignedEnd()),n&_e||s.onSound?.({index:c,sentence:(n&Oe)!==0,entity:a,origin:I,volume:o,pitch:T})}function Le(e,s,t){const n=new A(e.bytes,e.offset),o=n.read(5);for(let a=0;a<o;a++){const c=n.read(10);let l=null,m=-1;n.read(1)&&(m=n.read(11),n.read(1)&&(l=v(n,s.deltas.event_t)));const I=n.read(1)?n.read(16)/100:0,T=C=>typeof l?.[C]=="number"?l[C]:0,k=l!==null&&("origin[0]"in l||"origin[1]"in l||"origin[2]"in l);t.onEvent?.({index:c,entity:T("entindex"),packetIndex:m,origin:k?[T("origin[0]"),T("origin[1]"),T("origin[2]")]:null,delay:I,fparam1:T("fparam1"),fparam2:T("fparam2"),iparam1:T("iparam1"),bparam2:T("bparam2")})}e.seek(n.byteAlignedEnd())}function Ue(e,s){const t=new A(e.bytes,e.offset);t.skip(10),v(t,s.deltas.event_t),t.read(1)&&t.skip(16),e.seek(t.byteAlignedEnd())}function xe(e,s){const t=new A(e.bytes,e.offset);for(t.read(1)&&t.skip(8),v(t,s.deltas.clientdata_t);t.read(1);)t.skip(6),v(t,s.deltas.weapon_data_t);e.seek(t.byteAlignedEnd())}function Fe(e){const s=new A(e.bytes,e.offset);for(;s.read(1);)s.skip(24);e.seek(s.byteAlignedEnd())}function Ge(e){e.skip(7),e.skip(9),e.i8()&&e.skip(5)}function Ve(e,s){const t=new A(e.bytes,e.offset),n=t.read(12);for(let o=0;o<n;o++){const a=t.read(4),c=t.readString(),l=t.read(12);t.skip(24),t.read(3)&4&&t.skip(128),t.read(1)&&t.skip(256),s.onResource?.(a,l,c)}if(t.read(1))for(;t.read(1);)t.skip(t.read(1)?5:10);e.seek(t.byteAlignedEnd())}function $(e,s,t){return s>0&&s<=e.maxPlayers?"entity_state_player_t":t?"custom_entity_state_t":"entity_state_t"}function We(e,s,t){const n=new A(e.bytes,e.offset),o=[];for(;;){const l=n.read(11);if(l===2047)break;const I=n.read(2)&1?$(s,l,!1):"custom_entity_state_t";o.push({entityIndex:l,removed:!1,values:v(n,s.deltas[I])})}if(n.read(5)!==31)throw new Error("Corrupt svc_spawnbaseline footer");const c=n.read(6);for(let l=0;l<c;l++)v(n,s.deltas.entity_state_t);e.seek(n.byteAlignedEnd()),t.onBaseline?.(o)}function z(e,s,t){const n=new A(e.bytes,e.offset);n.skip(16),t&&n.skip(8);const o=[];let a=0;for(;;){if(n.bitsLeft<16||n.peek(16)===0){n.skip(16);break}let c=!1;if(t?(c=n.read(1)!==0,n.read(1)?a=n.read(11):a+=n.read(6)):n.read(1)?a++:n.read(1)?a=n.read(11):a+=n.read(6),c){o.push({entityIndex:a,removed:!0,values:{}});continue}const l=n.read(1)!==0;!t&&n.read(1)&&n.skip(6);const m=$(s,a,l);o.push({entityIndex:a,removed:!1,values:v(n,s.deltas[m])})}return e.seek(n.byteAlignedEnd()),o}const O={0:24,1:20,2:6,3:11,4:6,5:10,6:12,7:17,8:16,9:6,10:6,11:6,12:8,14:9,15:19,17:10,18:16,19:24,20:24,21:24,22:10,23:11,24:16,25:19,27:12,28:16,30:17,31:17,99:2,100:10,101:14,102:12,103:14,104:9,105:5,106:17,107:13,108:24,109:9,110:17,111:7,112:10,113:19,114:19,115:12,116:7,117:7,118:9,119:16,120:18,121:5,122:10,123:9,124:7,125:1,126:18,127:15},Be=13,He=29;function Ye(e){return[e.i16()/8,e.i16()/8,e.i16()/8]}const Z=9,Q=3,j=5,q=17,Ke=23;function Xe(e,s){const t=e.u8();if(t===Be){e.skip(8),e.i16()&&e.skip(2);return}if(t===He){e.skip(5);const o=e.i8();e.skip(8),e.skip(6),o&&e.skip(2),e.str();return}if(t===Q||t===j||t===q||t===Ke||t===Z){const o=Ye(e);if(t===Z){s.onTempEntity?.({teType:t,origin:o,spriteIndex:0,scale:0,framerate:0,flags:0,brightness:0}),e.skip(O[t]-6);return}const a=e.u16(),c=e.u8();if(t===Q){const m=e.u8(),I=e.u8();s.onTempEntity?.({teType:t,origin:o,spriteIndex:a,scale:c,framerate:m,flags:I,brightness:0}),e.skip(O[t]-11);return}if(t===j){const m=e.u8();s.onTempEntity?.({teType:t,origin:o,spriteIndex:a,scale:c,framerate:m,flags:0,brightness:0}),e.skip(O[t]-10);return}if(t===q){const m=e.u8();s.onTempEntity?.({teType:t,origin:o,spriteIndex:a,scale:c,framerate:0,flags:0,brightness:m}),e.skip(O[t]-10);return}const l=e.u8();s.onTempEntity?.({teType:t,origin:o,spriteIndex:a,scale:c,framerate:l,flags:0,brightness:0}),e.skip(O[t]-10);return}const n=O[t];if(n===void 0)throw new Error(`Unknown temp entity type ${t}`);e.skip(n)}const $e={ak47:["ak47-1.wav","ak47-2.wav"],aug:["aug-1.wav"],awp:["awp1.wav"],deagle:["deagle-1.wav","deagle-2.wav"],elite_left:["elite_fire.wav"],elite_right:["elite_fire.wav"],famas:["famas-1.wav","famas-2.wav"],fiveseven:["fiveseven-1.wav"],g3sg1:["g3sg1-1.wav"],galil:["galil-1.wav","galil-2.wav"],glock18:["glock18-1.wav","glock18-2.wav"],m249:["m249-1.wav","m249-2.wav"],m3:["m3-1.wav"],m4a1:["m4a1_unsil-1.wav","m4a1_unsil-2.wav"],mac10:["mac10-1.wav"],mp5n:["mp5-1.wav","mp5-2.wav"],p228:["p228-1.wav"],p90:["p90-1.wav"],scout:["scout_fire-1.wav"],sg550:["sg550-1.wav"],sg552:["sg552-1.wav","sg552-2.wav"],tmp:["tmp-1.wav","tmp-2.wav"],ump45:["ump45-1.wav"],usp:["usp1.wav"],xm1014:["xm1014-1.wav"]},ze=new Set(["createsmoke"]);function Ze(e,s){const t=e.replace(/^events\\//,"").replace(/\\.sc$/,"");if(ze.has(t))return null;const n=$e[t];return n?`weapons/${n[n.length===1?0:Math.abs(Math.trunc(s))%n.length]}`:null}class J{stride;times;data;count=0;constructor(s,t=256){this.stride=s,this.times=new Float32Array(t),this.data=new Float32Array(t*s)}push(s,t){this.count===this.times.length&&this.grow(),this.times[this.count]=s,this.data.set(t,this.count*this.stride),this.count++}grow(){const s=new Float32Array(this.times.length*2);s.set(this.times),this.times=s;const t=new Float32Array(this.data.length*2);t.set(this.data),this.data=t}compact(){this.times=this.times.slice(0,this.count),this.data=this.data.slice(0,this.count*this.stride)}indexAt(s){let t=0,n=this.count-1,o=-1;for(;t<=n;){const a=t+n>>1;this.times[a]<=s?(o=a,t=a+1):n=a-1}return o}valueAt(s,t){return this.data[s*this.stride+t]}}function ee(e){return e.compact(),{stride:e.stride,count:e.count,times:e.times,data:e.data}}const G=11,Qe=0,je=1,qe=2,Je=3,et=4,tt=5,st=6,nt=7,it=8,ot=9,at=10,rt=new Set(["models/w_hegrenade.mdl","models/w_flashbang.mdl","models/w_smokegrenade.mdl","models/w_c4.mdl"]),te=6,ct=0,ft=1,dt=2,ut=3,lt=4,Et=5,P=0,se=1,ne=2,h=(e,s=0)=>typeof e=="number"?e:s;function mt(e){return-3*(e>180?e-360:e)}function pt(e){const s={},t=e.split("\\\\");for(let n=t[0]===""?1:0;n+1<t.length;n+=2)s[t[n]]=t[n+1];return s}const ht={TERRORIST:se,CT:ne},gt={"#Game_Commencing":"Game commencing","#Game_will_restart_in":"Restarting","#Round_Draw":"Round draw","#Terrorists_Win":"Terrorists win","#CTs_Win":"Counter-Terrorists win","#Target_Bombed":"Target bombed","#Bomb_Defused":"Bomb defused","#All_Hostages_Rescued":"Hostages rescued","#Hostages_Not_Rescued":"Hostages not rescued","#Target_Saved":"Target saved","#Terrorists_Escaped":"Terrorists escaped","#CTs_PreventEscape":"Escape prevented","#VIP_Assassinated":"VIP assassinated","#VIP_Escaped":"VIP escaped"};function Tt(e,s){const t=le(e),n=Ee(e,t),o={hltv:!1,deltas:Te(),userMessages:new Map,maxPlayers:32},a=new Map,c=new Map,l=new Map,m=[],I=[],T=new Map,k=new Map,C=new Map,ie=[],R=new Float32Array(te),b=new Map,M=[],W=new Map,L=new Map,D=new Map,B=new Map,oe=(i,d)=>{if(D.get(i)===d)return;D.set(i,d);let r=B.get(i);r||B.set(i,r=[]),r.push({time:g,team:d})},ae=[],re=[],U=[];let ce="",g=0,H=0;const y=new Float32Array(G),fe=i=>L.get(i)?.name??`Player ${i}`,de=(i,d)=>{d||b.clear();for(const r of i){if(r.removed){b.delete(r.entityIndex);continue}let u=b.get(r.entityIndex);u||(u={values:{},lastSeen:g,hasOrigin:!1},b.set(r.entityIndex,u));for(const[E,p]of Object.entries(r.values))typeof p=="number"&&(u.values[E]=p,(E==="origin[0]"||E==="origin[1]")&&(u.hasOrigin=!0));u.lastSeen=g,u.hasOrigin&&St(r.entityIndex,u)}M.length=0;for(const r of b.keys())M.push(r);M.sort((r,u)=>r-u)},St=(i,d)=>{const r=d.values;if(i>0&&i<=o.maxPlayers){let u=W.get(i);u||(u=new J(G,4096),W.set(i,u)),y[Qe]=h(r["origin[0]"]),y[je]=h(r["origin[1]"]),y[qe]=h(r["origin[2]"]),y[Je]=mt(h(r["angles[0]"])),y[et]=h(r["angles[1]"]),y[tt]=h(r.sequence),y[st]=h(r.gaitsequence),y[nt]=h(r.frame),y[it]=h(r["blending[0]"]),y[ot]=h(r.weaponmodel),y[at]=h(r.modelindex),u.push(g,y.subarray(0,G))}else{const u=h(r.modelindex),E=u>0?a.get(u):void 0;if(!E||!rt.has(E))return;const p=C.get(i);if(p!==void 0&&g-p>1.5){const x=T.get(i),ue=k.get(i);x&&ue&&x.count>0&&(x.compact(),ie.push({entityIndex:i,modelPath:ue,track:x})),T.delete(i),k.delete(i)}k.set(i,E);let S=T.get(i);S||(S=new J(te,256),T.set(i,S)),R[ct]=h(r["origin[0]"]),R[ft]=h(r["origin[1]"]),R[dt]=h(r["origin[2]"]),R[ut]=h(r["angles[0]"]),R[lt]=h(r["angles[1]"]),R[Et]=h(r["angles[2]"]),S.push(g,R),C.set(i,g)}},Nt={onServerInfo:i=>{ce=i.hostName},onResource:(i,d,r)=>{i===ye?a.set(d,r):i===Ie?c.set(d,r):i===we&&l.set(d,r)},onSound:i=>{if(i.sentence)return;const d=c.get(i.index);d&&m.push({time:g,path:d,entity:i.entity,origin:i.origin,volume:i.volume,pitch:i.pitch/100})},onEvent:i=>{const d=l.get(i.index);if(d==="events/createsmoke.sc"&&i.origin){I.push({time:g+i.delay,kind:"smokepuff",origin:i.origin,sprite:null,scale:1,framerate:25,flags:0,brightness:0,first:i.bparam2===0,driftX:i.fparam1,driftY:i.fparam2,driftSpeed:i.iparam1/100});return}const r=d?Ze(d,g*1e3+i.packetIndex):null;r&&m.push({time:g+i.delay,path:r,entity:i.entity||M[i.packetIndex]||0,origin:i.origin,volume:1,pitch:1})},onTempEntity:i=>{const d=i.spriteIndex>0?a.get(i.spriteIndex)??null:null,r=i.teType===3?"explosion":i.teType===5?"smoke":i.teType===17?"sprite":i.teType===23?"glow":"sparks";I.push({time:g,kind:r,origin:i.origin,sprite:d,scale:i.scale/10,framerate:i.teType===3||i.teType===5?i.framerate:15,flags:i.flags,brightness:i.brightness,first:!1,driftX:0,driftY:0,driftSpeed:0})},onUserInfo:(i,d)=>{if(!d){L.delete(i);return}const r=pt(d);L.set(i,{name:r.name??`Player ${i}`,steamId:r["*sid"]??"",model:r.model??"terror",hltv:r["*hltv"]==="1"})},onBaseline:i=>de(i,!1),onPacketEntities:(i,d)=>de(i,d),onUserMessage:(i,d)=>{const r=new _(d);try{switch(i.name){case"TeamInfo":{const u=r.u8();oe(u,ht[r.str()]??P);return}case"DeathMsg":{const u=r.u8(),E=r.u8(),p=r.u8()!==0,S=r.str();ae.push({time:g,attacker:u===0?"World":fe(u),victim:fe(E),weapon:S,headshot:p,attackerTeam:D.get(u)??P,victimTeam:D.get(E)??P});return}case"SayText":{r.u8();const u=[];for(;r.remaining>0;){const S=r.str().replace(/[\\x00-\\x1f]/g,"").trim();S&&u.push(S)}const E=u.filter(S=>!S.startsWith("#")),p=(E.length?E:u).join(": ");p&&re.push({time:g,text:p});return}case"TextMsg":{r.u8();const u=r.str(),E=gt[u],p=U[U.length-1];E&&!(p?.label===E&&g-p.time<5)&&U.push({time:g,label:E});return}case"ScoreInfo":{const u=r.u8();r.i16(),r.i16(),r.i16();const E=r.i16();(E===se||E===ne)&&oe(u,E);return}default:return}}catch{}}},Y=new _(e),It=n.find(i=>i.type===1)??n[n.length-1];for(const i of n){let d=i.offset;const r=i.offset+i.length,u=i===It;let E=0;for(;d<r;){const p=me(Y,d);u&&(g=p.time,p.time>H&&(H=p.time)),(p.type===N.NetMsg||p.type===N.NetMsgStart)&&Ce(he(Y,p),o,Nt),u&&s&&++E>=4096&&(E=0,s({fraction:(d-i.offset)/i.length,stage:"Decoding demo"}));const S=pe(Y,p);if(S<0)break;d=S}}const K=[...ie];for(const[i,d]of T){d.compact();const r=k.get(i);!r||d.count===0||K.push({entityIndex:i,modelPath:r,track:d})}K.sort((i,d)=>i.track.times[0]-d.track.times[0]),I.sort((i,d)=>i.time-d.time);const X=[];for(const[i,d]of W){const r=L.get(i);!r||r.hltv||d.count===0||(d.compact(),X.push({slot:i,name:r.name,steamId:r.steamId,model:r.model,team:D.get(i)??P,teamChanges:B.get(i)??[],isHltvProxy:!1,track:d}))}return X.sort((i,d)=>i.slot-d.slot),s?.({fraction:1,stage:"Ready"}),{mapName:t.mapName,hostName:ce,duration:H,players:X,models:a,kills:ae,chat:re,rounds:U,sounds:m.sort((i,d)=>i.time-d.time),entities:K,effects:I}}self.onmessage=e=>{try{let s=0;const t=Tt(new Uint8Array(e.data.bytes),c=>{const l=performance.now();l-s<80&&c.fraction<1||(s=l,V({type:"progress",fraction:c.fraction,stage:c.stage}))}),n=t.players.map(c=>({slot:c.slot,name:c.name,steamId:c.steamId,model:c.model,team:c.team,teamChanges:c.teamChanges,track:ee(c.track)})),o=t.entities.map(c=>({entityIndex:c.entityIndex,modelPath:c.modelPath,track:ee(c.track)})),a=[];for(const c of n)a.push(c.track.times.buffer,c.track.data.buffer);for(const c of o)a.push(c.track.times.buffer,c.track.data.buffer);V({type:"done",mapName:t.mapName,hostName:t.hostName,duration:t.duration,players:n,models:[...t.models],kills:t.kills,chat:t.chat,rounds:t.rounds,sounds:t.sounds,entities:o,effects:t.effects},a)}catch(s){V({type:"error",message:s instanceof Error?s.message:String(s)})}};function V(e,s=[]){self.postMessage(e,s)}})();\n', La = typeof self < "u" && self.Blob && new Blob([To], { type: "text/javascript;charset=utf-8" });
function Uf(i) {
  let t;
  try {
    if (t = La && (self.URL || self.webkitURL).createObjectURL(La), !t) throw "";
    const e = new Worker(t, {
      name: i?.name
    });
    return e.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(t);
    }), e;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent(To),
      {
        name: i?.name
      }
    );
  } finally {
    t && (self.URL || self.webkitURL).revokeObjectURL(t);
  }
}
class Nf {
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
    let e = 0, n = this.count - 1, s = -1;
    for (; e <= n; ) {
      const r = e + n >> 1;
      this.times[r] <= t ? (s = r, e = r + 1) : n = r - 1;
    }
    return s;
  }
  valueAt(t, e) {
    return this.data[t * this.stride + e];
  }
}
function Ia(i) {
  const t = new Nf(i.stride, 1);
  return t.times = i.times, t.data = i.data, t.count = i.count, t;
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
  /** NUL-terminated string. */
  str() {
    let t = "";
    for (; this.offset < this.bytes.length; ) {
      const e = this.bytes[this.offset++];
      if (e === 0) break;
      t += String.fromCharCode(e);
    }
    return t;
  }
  /** Fixed-width, NUL-padded string field of exactly `size` bytes. */
  strFixed(t) {
    const e = this.offset;
    let n = "";
    for (let s = 0; s < t; s++) {
      const r = this.bytes[e + s];
      if (r === 0) break;
      n += String.fromCharCode(r);
    }
    return this.offset = e + t, n;
  }
  slice(t) {
    const e = this.bytes.subarray(this.offset, this.offset + t);
    return this.offset += t, e;
  }
}
const Da = 11, Hs = 0, Ws = 1, Ff = 2, Xs = 3, qs = 4, Ys = 5, Of = 6, $i = 7, Bf = 9, kf = 10, zf = 6, Gf = 0, Vf = 1, Hf = 2, Wf = 3, Xf = 4, qf = 5, Yf = 0, es = 1, ns = 2;
function $f(i, t) {
  const e = i.teamChanges;
  let n = Yf;
  for (let s = 0; s < e.length && e[s].time <= t; s++) n = e[s].team;
  return n;
}
class Kf {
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
    const n = t + this.padding * 2, s = e + this.padding * 2;
    if (n > this.size || (this.cursorX + n > this.size && (this.shelfY += this.shelfHeight, this.shelfHeight = 0, this.cursorX = 0), this.shelfY + s > this.size)) return null;
    const r = this.cursorX + this.padding, a = this.shelfY + this.padding;
    return this.cursorX += n, s > this.shelfHeight && (this.shelfHeight = s), { x: r, y: a };
  }
  /**
   * Writes a block of RGB light samples, and bleeds the border outwards into
   * the padding so filtering at the edges stays clean.
   */
  write(t, e, n, s, r, a) {
    for (let o = -1; o <= s; o++) {
      const l = Math.min(Math.max(o, 0), s - 1);
      for (let c = -1; c <= n; c++) {
        const h = Math.min(Math.max(c, 0), n - 1), u = a + (l * n + h) * 3, f = ((e + o) * this.size + (t + c)) * 4;
        f < 0 || f + 3 >= this.pixels.length || (this.pixels[f] = r[u] ?? 255, this.pixels[f + 1] = r[u + 1] ?? 255, this.pixels[f + 2] = r[u + 2] ?? 255, this.pixels[f + 3] = 255);
      }
    }
  }
  /** Fills a block with flat white, for faces the compiler left unlit. */
  writeWhite(t, e, n, s) {
    for (let r = -1; r <= s; r++)
      for (let a = -1; a <= n; a++) {
        const o = ((e + r) * this.size + (t + a)) * 4;
        o < 0 || o + 3 >= this.pixels.length || (this.pixels[o] = 255, this.pixels[o + 1] = 255, this.pixels[o + 2] = 255, this.pixels[o + 3] = 255);
      }
  }
}
function Zf(i, t, e) {
  return [i, e, -t];
}
function er(i, t, e) {
  return [i, -e, t];
}
function rs(i, t, e, n = new C()) {
  return n.set(i, e, -t);
}
const Jf = 28, Wn = 16, jf = /* @__PURE__ */ new Set([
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
]), Qf = (i) => i.toLowerCase().startsWith("sky"), tp = 215, ep = 0.45, np = 1.15, $s = (i) => Math.min(Math.max(i / tp, ep), np), ip = (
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
), sp = (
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
    // instead of going pitch black (the baked darks in most CS maps).
    vec3 light = texture2D(lightmap, vLightmapUv).rgb * overbright + 0.11;
    gl_FragColor = vec4(albedo.rgb * light * brightness, 1.0);
  }
`
);
function rp(i) {
  const t = new Kf(2048), e = new _i(t.pixels, t.size, t.size, 1023);
  e.minFilter = 1006, e.magFilter = 1006, e.generateMipmaps = !1, e.colorSpace = ce;
  const n = /* @__PURE__ */ new Map(), s = [], r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const m of i.entities) {
    const d = m.model;
    if (!d || !d.startsWith("*")) continue;
    const T = Number.parseInt(d.slice(1), 10);
    if (!Number.isFinite(T)) continue;
    const E = m.origin?.split(/\s+/).map(Number);
    E && E.length === 3 && E.every(Number.isFinite) && a.set(T, E);
  }
  let o = 0;
  for (let m = 0; m < i.models.length; m++) {
    const d = i.models[m], T = a.get(m) ?? [0, 0, 0];
    for (let E = 0; E < d.faceCount; E++) {
      const y = i.faces[d.firstFace + E];
      if (!y) continue;
      const A = i.texInfo[y.texInfo];
      if (!A) continue;
      const b = i.textures[A.textureIndex];
      if (!b) continue;
      const R = b.name.toLowerCase();
      if (jf.has(R) || Qf(R) || !b.pixels || b.width === 0) continue;
      const P = [];
      for (let j = 0; j < y.edgeCount; j++) {
        const _t = i.surfEdges[y.firstEdge + j], Rt = Math.abs(_t) * 2, q = (_t >= 0 ? i.edges[Rt] : i.edges[Rt + 1]) * 3;
        P.push([
          i.vertices[q] + T[0],
          i.vertices[q + 1] + T[1],
          i.vertices[q + 2] + T[2]
        ]);
      }
      if (P.length < 3) continue;
      const _ = [], S = [];
      for (const j of P)
        _.push(j[0] * A.s[0] + j[1] * A.s[1] + j[2] * A.s[2] + A.sShift), S.push(j[0] * A.t[0] + j[1] * A.t[1] + j[2] * A.t[2] + A.tShift);
      const L = Math.floor(Math.min(..._) / Wn), O = Math.ceil(Math.max(..._) / Wn), F = Math.floor(Math.min(...S) / Wn), H = Math.ceil(Math.max(...S) / Wn), X = O - L + 1, k = H - F + 1;
      let $ = null;
      X > 0 && k > 0 && X <= 64 && k <= 64 && ($ = t.allocate(X, k)), $ ? y.lightmapOffset >= 0 && y.styles[0] !== 255 && y.lightmapOffset + X * k * 3 <= i.lighting.length ? t.write($.x, $.y, X, k, i.lighting, y.lightmapOffset) : t.writeWhite($.x, $.y, X, k) : o++;
      let G = r.get(A.textureIndex);
      G || (G = { positions: [], uvs: [], lightmapUvs: [], indices: [] }, r.set(A.textureIndex, G));
      const nt = G.positions.length / 3;
      for (let j = 0; j < P.length; j++) {
        const [_t, Rt, Xt] = Zf(P[j][0], P[j][1], P[j][2]);
        if (G.positions.push(_t, Rt, Xt), G.uvs.push(_[j] / b.width, S[j] / b.height), $) {
          const q = _[j] / Wn - L + 0.5, et = S[j] / Wn - F + 0.5;
          G.lightmapUvs.push(($.x + q) / t.size, ($.y + et) / t.size);
        } else
          G.lightmapUvs.push(0.5 / t.size, 0.5 / t.size);
      }
      for (let j = 1; j < P.length - 1; j++)
        G.indices.push(nt, nt + j, nt + j + 1);
    }
  }
  e.needsUpdate = !0;
  const l = new He();
  l.name = "map";
  const c = new bn();
  for (const [m, d] of r) {
    if (d.indices.length === 0) continue;
    const T = i.textures[m];
    let E = n.get(m);
    E || (E = new _i(T.pixels, T.width, T.height, 1023), E.wrapS = 1e3, E.wrapT = 1e3, E.minFilter = 1008, E.magFilter = 1006, E.generateMipmaps = !0, E.anisotropy = 4, E.colorSpace = ce, E.needsUpdate = !0, n.set(m, E));
    const y = new qe();
    y.setAttribute("position", new ge(d.positions, 3)), y.setAttribute("uv", new ge(d.uvs, 2)), y.setAttribute("lightmapUv", new ge(d.lightmapUvs, 2)), y.setIndex(d.indices), y.computeBoundingSphere(), y.computeBoundingBox(), y.boundingBox && c.union(y.boundingBox);
    const A = new sn({
      uniforms: {
        diffuseMap: { value: E },
        lightmap: { value: e },
        overbright: { value: 2.35 },
        brightness: { value: 1 },
        masked: { value: T.name.startsWith("{") }
      },
      vertexShader: ip,
      fragmentShader: sp,
      // Quake winds a front face clockwise; OpenGL calls that a back face.
      // Measured on de_inferno, 9342 of 9347 faces are wound opposite their
      // outward normal, so single-sided rendering makes it a coin-flip whether
      // a surface you are looking at survives culling — and any that loses is
      // a hole in the map. Drawing both sides costs some overdraw on a mesh of
      // barely 13k triangles and guarantees the map matches the game.
      side: 2
    });
    s.push(A);
    const b = new Me(y, A);
    b.name = T.name, b.frustumCulled = !0, l.add(b);
  }
  o > 0 && console.warn(`${o} faces exceeded the lightmap atlas and fell back to flat lighting`);
  const h = new Kl();
  h.far = 512;
  const u = new C(0, -1, 0), f = new C(), p = new C(), g = new Ie();
  return {
    root: l,
    bounds: c,
    sampleLight: (m, d) => {
      f.copy(m).y += 24, h.set(f, u);
      const T = h.intersectObject(l, !0)[0];
      if (!T || !T.face || !(T.object instanceof Me)) return null;
      const E = T.object.geometry.getAttribute("lightmapUv"), y = T.object.geometry.getAttribute("position");
      if (!E || !y) return null;
      const { a: A, b, c: R } = T.face;
      if (g.set(
        new C().fromBufferAttribute(y, A),
        new C().fromBufferAttribute(y, b),
        new C().fromBufferAttribute(y, R)
      ), !g.getBarycoord(T.object.worldToLocal(T.point.clone()), p)) return null;
      const P = E.getX(A) * p.x + E.getX(b) * p.y + E.getX(R) * p.z, _ = E.getY(A) * p.x + E.getY(b) * p.y + E.getY(R) * p.z, S = Math.min(Math.max(Math.round(P * t.size), 0), t.size - 1), O = (Math.min(Math.max(Math.round(_ * t.size), 0), t.size - 1) * t.size + S) * 4;
      return d.setRGB(
        $s(t.pixels[O]),
        $s(t.pixels[O + 1]),
        $s(t.pixels[O + 2])
      ), d;
    },
    setBrightness(m) {
      for (const d of s) d.uniforms.brightness.value = m;
    },
    dispose() {
      l.traverse((m) => {
        m instanceof Me && m.geometry.dispose();
      });
      for (const m of s) m.dispose();
      for (const m of n.values()) m.dispose();
      e.dispose();
    }
  };
}
const ap = "{";
function op(i, t) {
  const e = new he(i, t), n = e.strFixed(16), s = e.u32(), r = e.u32(), a = [e.u32(), e.u32(), e.u32(), e.u32()];
  if (a[0] === 0 || s === 0 || r === 0)
    return { name: n, width: s, height: r, pixels: null };
  const o = t + a[0], l = s * r * 85 >> 6, c = t + a[0] + l + 2, h = n.startsWith(ap), u = new Uint8Array(s * r * 4);
  for (let f = 0; f < s * r; f++) {
    const p = i[o + f], g = c + p * 3, v = f * 4;
    if (h && p === 255) {
      u[v] = 0, u[v + 1] = 0, u[v + 2] = 0, u[v + 3] = 0;
      continue;
    }
    u[v] = i[g], u[v + 1] = i[g + 1], u[v + 2] = i[g + 2], u[v + 3] = 255;
  }
  return { name: n, width: s, height: r, pixels: u };
}
const lp = 0, cp = 2, hp = 3, up = 6, dp = 7, fp = 8, pp = 12, mp = 13, gp = 14, _p = 15;
function vp(i) {
  const t = new he(i), e = t.i32();
  if (e !== 30)
    throw new Error(`Unsupported BSP version ${e} (expected 30, GoldSrc)`);
  const n = [];
  for (let E = 0; E < _p; E++)
    n.push({ offset: t.i32(), length: t.i32() });
  const s = (E) => {
    const { offset: y, length: A } = n[E];
    return i.subarray(y, y + A);
  }, r = s(hp), a = new Float32Array(r.length / 4);
  new Uint8Array(a.buffer).set(r);
  const o = s(pp), l = new Uint16Array(o.length / 2);
  new Uint8Array(l.buffer).set(o);
  const c = s(mp), h = new Int32Array(c.length / 4);
  new Uint8Array(h.buffer).set(c);
  const u = [], f = new he(s(dp));
  for (; f.remaining >= 20; ) {
    f.skip(4);
    const E = f.i32(), y = f.u16(), A = f.u16(), b = [
      f.u8(),
      f.u8(),
      f.u8(),
      f.u8()
    ];
    u.push({ firstEdge: E, edgeCount: y, texInfo: A, styles: b, lightmapOffset: f.i32() });
  }
  const p = [], g = new he(s(up));
  for (; g.remaining >= 40; ) {
    const E = g.vec3(), y = g.f32(), A = g.vec3(), b = g.f32();
    p.push({
      s: E,
      sShift: y,
      t: A,
      tShift: b,
      textureIndex: g.u32(),
      flags: g.u32()
    });
  }
  const v = [], m = new he(s(gp));
  for (; m.remaining >= 64; ) {
    m.skip(24);
    const E = m.vec3();
    m.skip(16), m.skip(4), v.push({ origin: E, firstFace: m.i32(), faceCount: m.i32() });
  }
  const d = s(cp), T = [];
  if (d.length >= 4) {
    const E = new he(d), y = E.u32();
    for (let A = 0; A < y; A++) {
      const b = E.i32();
      T.push(
        b < 0 ? { name: "", width: 0, height: 0, pixels: null } : op(d, b)
      );
    }
  }
  return {
    vertices: a,
    edges: l,
    surfEdges: h,
    faces: u,
    texInfo: p,
    textures: T,
    models: v,
    lighting: s(fp),
    entities: xp(s(lp))
  };
}
function xp(i) {
  let t = "";
  for (let s = 0; s < i.length; s++) {
    const r = i[s];
    if (r === 0) break;
    t += String.fromCharCode(r);
  }
  const e = [], n = /"([^"]*)"\s*"([^"]*)"/g;
  for (const s of t.split("}")) {
    const r = s.indexOf("{");
    if (r < 0) continue;
    const a = {};
    n.lastIndex = 0;
    let o;
    for (; (o = n.exec(s.slice(r))) !== null; )
      a[o[1]] = o[2];
    Object.keys(a).length && e.push(a);
  }
  return e;
}
const Sp = 1, Mp = 9, yp = 14, Ks = -2, Ua = 0.03125;
function Ep(i, t = 3) {
  const e = new he(i, 4), n = [];
  for (let E = 0; E < 15; E++) n.push({ offset: e.i32(), length: e.i32() });
  const s = n[Sp], r = n[Mp], a = n[yp];
  if (!s.length || !r.length || !a.length) return null;
  const o = Math.floor(s.length / 20), l = new Float32Array(o * 3), c = new Float32Array(o), h = new Uint8Array(o), u = new he(i, s.offset);
  for (let E = 0; E < o; E++)
    l[E * 3] = u.f32(), l[E * 3 + 1] = u.f32(), l[E * 3 + 2] = u.f32(), c[E] = u.f32(), h[E] = u.i32();
  const f = Math.floor(r.length / 8), p = new Int32Array(f), g = new Int32Array(f * 2), v = new he(i, r.offset);
  for (let E = 0; E < f; E++)
    p[E] = v.i32(), g[E * 2] = v.i16(), g[E * 2 + 1] = v.i16();
  const m = new he(i, a.offset);
  m.skip(36);
  const d = [m.i32(), m.i32(), m.i32(), m.i32()], T = d[t] ?? d[1];
  return T < 0 || T >= f ? null : { planeNormals: l, planeDistances: c, planeTypes: h, children: g, planeNumbers: p, rootNode: T };
}
function Na(i, t, e, n, s) {
  let r = t;
  for (; r >= 0; ) {
    const a = i.planeNumbers[r], o = i.planeTypes[a], l = o < 3 ? (o === 0 ? e : o === 1 ? n : s) - i.planeDistances[a] : i.planeNormals[a * 3] * e + i.planeNormals[a * 3 + 1] * n + i.planeNormals[a * 3 + 2] * s - i.planeDistances[a];
    r = i.children[r * 2 + (l < 0 ? 1 : 0)];
  }
  return r;
}
function Tp(i, t, e) {
  const n = { fraction: 1, startSolid: !1 }, s = (r, a, o, l, c) => {
    if (r < 0)
      return r === Ks && (n.startSolid = !0), !0;
    const h = i.planeNumbers[r], u = i.planeTypes[h], f = i.planeDistances[h];
    let p, g;
    if (u < 3)
      p = l[u] - f, g = c[u] - f;
    else {
      const R = i.planeNormals[h * 3], P = i.planeNormals[h * 3 + 1], _ = i.planeNormals[h * 3 + 2];
      p = R * l[0] + P * l[1] + _ * l[2] - f, g = R * c[0] + P * c[1] + _ * c[2] - f;
    }
    if (p >= 0 && g >= 0) return s(i.children[r * 2], a, o, l, c);
    if (p < 0 && g < 0) return s(i.children[r * 2 + 1], a, o, l, c);
    const v = p - g;
    let m = v === 0 ? 0 : (p < 0 ? p + Ua : p - Ua) / v;
    m = Math.min(Math.max(m, 0), 1);
    const d = a + (o - a) * m, T = [
      l[0] + m * (c[0] - l[0]),
      l[1] + m * (c[1] - l[1]),
      l[2] + m * (c[2] - l[2])
    ], E = p < 0 ? 1 : 0;
    if (!s(i.children[r * 2 + E], a, d, l, T)) return !1;
    if (Na(i, i.children[r * 2 + (E ^ 1)], T[0], T[1], T[2]) !== Ks)
      return s(i.children[r * 2 + (E ^ 1)], d, o, T, c);
    let y = m, A = d;
    const b = [T[0], T[1], T[2]];
    for (; Na(i, i.rootNode, b[0], b[1], b[2]) === Ks; ) {
      if (y -= 0.1, y < 0)
        return n.fraction = A, !1;
      A = a + (o - a) * y;
      for (let R = 0; R < 3; R++) b[R] = l[R] + y * (c[R] - l[R]);
    }
    return n.fraction = A, !1;
  };
  return s(i.rootNode, 0, 1, t, e), n;
}
const Fa = 2, bp = 10;
function wp(i) {
  const t = new DataView(i.buffer, i.byteOffset, i.byteLength), e = i[0], n = i[2], s = t.getUint16(12, !0), r = t.getUint16(14, !0), a = i[16], o = i[17];
  if (n !== Fa && n !== bp)
    throw new Error(`Unsupported TGA image type ${n}`);
  if (a !== 24 && a !== 32)
    throw new Error(`Unsupported TGA depth ${a}`);
  const l = a / 8, c = new Uint8Array(s * r * 4), h = (o & 32) === 0;
  let u = 18 + e, f = 0;
  const p = s * r, g = (v, m, d, T, E) => {
    const y = v % s, A = Math.floor(v / s), R = ((h ? r - 1 - A : A) * s + y) * 4;
    c[R] = T, c[R + 1] = d, c[R + 2] = m, c[R + 3] = E;
  };
  if (n === Fa) {
    for (; f < p; )
      g(f, i[u], i[u + 1], i[u + 2], l === 4 ? i[u + 3] : 255), u += l, f++;
    return { width: s, height: r, pixels: c };
  }
  for (; f < p && u < i.length; ) {
    const v = i[u++], m = (v & 127) + 1;
    if (v & 128) {
      const d = i[u], T = i[u + 1], E = i[u + 2], y = l === 4 ? i[u + 3] : 255;
      u += l;
      for (let A = 0; A < m && f < p; A++) g(f++, d, T, E, y);
    } else
      for (let d = 0; d < m && f < p; d++)
        g(f++, i[u], i[u + 1], i[u + 2], l === 4 ? i[u + 3] : 255), u += l;
  }
  return { width: s, height: r, pixels: c };
}
function Ap(i, t, e) {
  return new _i(Rp(i, t, e), t, e, 1023);
}
function Rp(i, t, e) {
  const n = t * 4, s = new Uint8Array(i.length);
  for (let r = 0; r < e; r++)
    s.set(i.subarray(r * n, r * n + n), (e - 1 - r) * n);
  return s;
}
const Xn = {
  "+x": "ft",
  "-x": "bk",
  "+y": "lf",
  "-y": "rt",
  "+z": "up",
  "-z": "dn"
}, Cp = [
  Xn["+x"],
  Xn["-x"],
  Xn["+z"],
  Xn["-z"],
  Xn["-y"],
  Xn["+y"]
], Zs = 8e3;
async function Pp(i, t) {
  const e = {};
  return await Promise.all(
    ["rt", "lf", "ft", "bk", "up", "dn"].map(async (n) => {
      for (const s of ["tga", "bmp"])
        try {
          const r = await fetch(`${i}/env/${t}${n}.${s}`);
          if (!r.ok) continue;
          e[n] = new Uint8Array(await r.arrayBuffer());
          return;
        } catch {
        }
    })
  ), Object.keys(e).length === 6 ? e : null;
}
function Lp(i) {
  const t = [], e = [];
  for (const s of Cp) {
    const r = i[s];
    if (!r) return null;
    let a;
    try {
      a = wp(r);
    } catch {
      return null;
    }
    const o = Ap(a.pixels, a.width, a.height);
    o.colorSpace = ce, o.minFilter = 1006, o.magFilter = 1006, o.wrapS = 1001, o.wrapT = 1001, o.needsUpdate = !0, e.push(o), t.push(
      new xi({
        map: o,
        side: 1,
        depthWrite: !1,
        fog: !1
      })
    );
  }
  const n = new Me(new Qn(Zs, Zs, Zs), t);
  return n.name = "skybox", n.renderOrder = -1, n.frustumCulled = !1, {
    mesh: n,
    dispose() {
      n.geometry.dispose();
      for (const s of t) s.dispose();
      for (const s of e) s.dispose();
    }
  };
}
const Ip = 12, Dp = 28, Up = -0.5, Np = 1;
class Fp {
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
    this.camera = new Re(75, t, 4, 12e3);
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
    this.camera.getWorldDirection(t), this.freeYaw = Math.atan2(-t.x, -t.z), this.freePitch = Math.asin(Se.clamp(t.y, -1, 1));
  }
  /** Moves the free camera along its own axes. `delta` is in seconds. */
  moveFree(t, e, n, s, r) {
    const a = this.freeSpeed * s * (r ? 3 : 1), o = Math.sin(this.freeYaw), l = Math.cos(this.freeYaw), c = Math.cos(this.freePitch);
    this.freePosition.x += (-o * c * t + l * e) * a, this.freePosition.z += (-l * c * t - o * e) * a, this.freePosition.y += (Math.sin(this.freePitch) * t + n) * a;
  }
  lookFree(t, e) {
    this.freeYaw -= t, this.freePitch = Se.clamp(this.freePitch - e, -Math.PI / 2 + 0.01, Math.PI / 2 - 0.01);
  }
  orbit(t, e) {
    this.orbitYaw -= t, this.orbitPitch = Se.clamp(this.orbitPitch - e, Up, Np);
  }
  zoom(t) {
    this.distance = Se.clamp(this.distance * (1 + t), 30, 900);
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
      this.camera.position.copy(t.position), this.camera.position.y += Jf, this.camera.rotation.set(0, 0, 0, "YXZ"), this.camera.rotateY(Se.degToRad(t.yaw) - Math.PI / 2), this.camera.rotateX(Se.degToRad(-t.pitch));
      return;
    }
    !this.initialised || e ? (this.smoothedTarget.copy(t.position), this.initialised = !0) : this.smoothedTarget.lerp(t.position, this.smoothing);
    const n = Se.degToRad(t.yaw) - Math.PI / 2 + this.orbitYaw, s = Math.cos(this.orbitPitch) * this.distance;
    if (this.desired.set(
      this.smoothedTarget.x + Math.sin(n) * s,
      this.smoothedTarget.y + this.shoulderHeight + Math.sin(this.orbitPitch) * this.distance,
      this.smoothedTarget.z + Math.cos(n) * s
    ), this.pivot.copy(this.smoothedTarget), this.pivot.y += this.shoulderHeight * 0.6, this.lineOfSight) {
      const r = this.lineOfSight(this.smoothedTarget, this.desired);
      if (r < 1) {
        const a = this.smoothedTarget.distanceTo(this.desired), o = Math.max(a * r - Ip, Dp);
        this.desired.lerpVectors(this.smoothedTarget, this.desired, Math.min(o / a, 1));
      }
    }
    this.camera.position.copy(this.desired), this.lookAt.copy(this.pivot), this.camera.lookAt(this.lookAt);
  }
}
const Op = {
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
}, Bp = 32, bo = 64;
function kp(i) {
  const t = new he(i), e = t.strFixed(4);
  if (e !== "IDST")
    throw new Error(`Not a studio model (magic "${e}")`);
  const n = t.i32();
  if (n !== 10)
    throw new Error(`Unsupported studio model version ${n} (expected 10)`);
  const s = t.strFixed(64);
  t.skip(4), t.skip(60), t.skip(4);
  const r = t.i32(), a = t.i32(), o = t.i32(), l = t.i32();
  t.skip(8);
  const c = t.i32(), h = t.i32();
  t.skip(8);
  const u = t.i32(), f = t.i32();
  t.skip(4);
  const p = t.i32(), g = t.i32(), v = t.i32(), m = t.i32(), d = t.i32(), T = [];
  for (let P = 0; P < o; P++) {
    const _ = new he(i, l + P * 24), S = _.i32(), L = _.i32(), O = _.f32(), F = _.f32();
    _.skip(4);
    const H = _.i32();
    T.push({ bone: S, type: L, start: O, end: F, index: H });
  }
  const E = [];
  for (let P = 0; P < r; P++) {
    const _ = new he(i, a + P * 112), S = _.strFixed(32), L = _.i32();
    _.skip(4), _.skip(24);
    const O = [_.f32(), _.f32(), _.f32(), _.f32(), _.f32(), _.f32()], F = [_.f32(), _.f32(), _.f32(), _.f32(), _.f32(), _.f32()];
    E.push({ name: S, parent: L, value: O, scale: F });
  }
  const y = [];
  for (let P = 0; P < c; P++) {
    const _ = new he(i, h + P * 176), S = _.strFixed(32), L = _.f32(), O = _.i32();
    _.skip(8), _.skip(8);
    const F = _.i32();
    _.skip(8), _.skip(8);
    const H = _.vec3();
    _.skip(8), _.skip(24);
    const X = _.i32(), k = _.i32();
    _.skip(8);
    const $ = _.f32();
    _.skip(4);
    const G = _.f32();
    y.push({
      label: S,
      fps: L,
      flags: O,
      frameCount: F,
      animOffset: k,
      blendCount: X,
      blendStart: $,
      blendEnd: G,
      linearMovement: H
    });
  }
  const A = [];
  for (let P = 0; P < m; P++) {
    const _ = new he(i, d + P * 76), S = _.strFixed(64), L = _.i32(), O = _.i32(), F = _.i32(), H = [];
    for (let X = 0; X < L; X++) {
      const k = new he(i, F + X * 112), $ = k.strFixed(64);
      k.skip(4), k.skip(4);
      const G = k.i32(), nt = k.i32(), j = k.i32(), _t = k.i32(), Rt = k.i32(), Xt = k.i32(), q = k.i32(), et = k.i32(), gt = [];
      for (let it = 0; it < G; it++) {
        const Mt = new he(i, nt + it * 20);
        Mt.skip(4);
        const bt = Mt.i32(), Ut = Mt.i32();
        gt.push({ triangleCommandOffset: bt, skinRef: Ut });
      }
      H.push({
        name: $,
        vertexCount: j,
        vertexOffset: Rt,
        vertexBoneOffset: _t,
        normalCount: Xt,
        normalOffset: et,
        normalBoneOffset: q,
        meshes: gt
      });
    }
    A.push({ name: S, base: O, models: H });
  }
  const b = [];
  for (let P = 0; P < u; P++) {
    const _ = new he(i, f + P * 80), S = _.strFixed(64), L = _.i32(), O = _.i32(), F = _.i32(), H = _.i32();
    b.push({
      name: S,
      flags: L,
      width: O,
      height: F,
      pixels: zp(i, H, O, F, (L & bo) !== 0)
    });
  }
  const R = [];
  for (let P = 0; P < g; P++) {
    const _ = [], S = new he(i, v + P * p * 2);
    for (let L = 0; L < p; L++) _.push(S.u16());
    R.push(_);
  }
  return R.length === 0 && R.push(b.map((P, _) => _)), { name: s, bones: E, sequences: y, bodyParts: A, boneControllers: T, textures: b, skinFamilies: R, bytes: i };
}
function zp(i, t, e, n, s) {
  const r = new Uint8Array(e * n * 4), a = t + e * n;
  for (let o = 0; o < e * n; o++) {
    const l = i[t + o], c = a + l * 3, h = o * 4;
    if (s && l === 255) {
      r[h] = r[h + 1] = r[h + 2] = r[h + 3] = 0;
      continue;
    }
    r[h] = i[c], r[h + 1] = i[c + 1], r[h + 2] = i[c + 2], r[h + 3] = 255;
  }
  return r;
}
function Oa(i, t, e, n, s) {
  const r = new DataView(i.buffer, i.byteOffset, i.byteLength), a = t + e * 12, o = r.getUint16(a + n * 2, !0);
  if (o === 0) return null;
  let l = a + o, c = s;
  for (let h = 0; h < 1e3; h++) {
    const u = i[l], f = i[l + 1];
    if (f === 0) return null;
    if (f > c) {
      const p = Math.min(c, u - 1);
      return r.getInt16(l + 2 + p * 2, !0);
    }
    c -= f, l += 2 + u * 2;
  }
  return null;
}
const wo = "ZYX", Gp = new Xe(0, 0, 0, wo), Vp = (i, t, e, n) => n.setFromEuler(Gp.set(i, t, e, wo));
function Hp(i) {
  const t = kp(i), e = new DataView(t.bytes.buffer, t.bytes.byteOffset, t.bytes.byteLength), n = [], s = [], r = [], a = [], o = [], l = [];
  let c = 0;
  const h = t.skinFamilies[0];
  for (const g of t.bodyParts) {
    const v = g.models[0];
    if (v)
      for (const m of v.meshes) {
        const d = h[m.skinRef] ?? 0, T = t.textures[d], E = T?.width || 1, y = T?.height || 1, A = c;
        let b = m.triangleCommandOffset;
        for (; ; ) {
          const R = e.getInt16(b, !0);
          if (b += 2, R === 0) break;
          const P = R < 0, _ = Math.abs(R), S = [];
          for (let O = 0; O < _; O++)
            S.push({
              position: e.getUint16(b, !0),
              normal: e.getUint16(b + 2, !0),
              s: e.getInt16(b + 4, !0),
              t: e.getInt16(b + 6, !0)
            }), b += 8;
          const L = (O, F, H) => {
            for (const X of [O, H, F]) {
              const k = S[X], $ = v.vertexOffset + k.position * 12, G = v.normalOffset + k.normal * 12;
              n.push(
                e.getFloat32($, !0),
                e.getFloat32($ + 4, !0),
                e.getFloat32($ + 8, !0)
              ), s.push(
                e.getFloat32(G, !0),
                e.getFloat32(G + 4, !0),
                e.getFloat32(G + 8, !0)
              ), r.push(k.s / E, k.t / y);
              const nt = t.bytes[v.vertexBoneOffset + k.position];
              a.push(nt, 0, 0, 0), o.push(1, 0, 0, 0), c++;
            }
          };
          for (let O = 0; O + 2 < _; O++)
            P ? L(0, O + 1, O + 2) : O % 2 === 0 ? L(O, O + 1, O + 2) : L(O + 1, O, O + 2);
        }
        c > A && l.push({ start: A, count: c - A, textureIndex: d });
      }
  }
  const u = new qe();
  u.setAttribute("position", new ge(n, 3)), u.setAttribute("normal", new ge(s, 3)), u.setAttribute("uv", new ge(r, 2)), u.setAttribute("skinIndex", new rr(a, 4)), u.setAttribute("skinWeight", new ge(o, 4));
  const f = /* @__PURE__ */ new Map(), p = [];
  for (const g of l) {
    let v = f.get(g.textureIndex);
    v === void 0 && (v = p.length, f.set(g.textureIndex, v), p.push(Wp(t, g.textureIndex))), u.addGroup(g.start, g.count, v);
  }
  return u.computeBoundingSphere(), {
    mdl: t,
    geometry: u,
    materials: p,
    boneNames: t.bones.map((g, v) => `${g.name || "bone"}_${v}`),
    boneParents: t.bones.map((g) => g.parent)
  };
}
function Wp(i, t) {
  const e = i.textures[t];
  if (!e) return new xi({ color: 8947848 });
  const n = new _i(e.pixels, e.width, e.height, 1023);
  n.wrapS = 1e3, n.wrapT = 1e3, n.minFilter = 1008, n.magFilter = 1006, n.generateMipmaps = !0, n.anisotropy = 4, n.colorSpace = ce, n.needsUpdate = !0;
  const s = (e.flags & Bp) !== 0;
  return new po({
    map: n,
    transparent: s,
    blending: s ? 2 : 1,
    alphaTest: (e.flags & bo) !== 0 ? 0.5 : 0,
    // Both sides, always. Reversing the winding above fixes the bulk of these
    // models, but roughly 30% of a player's triangles still disagree with
    // their own smoothed normals — straps, fingers and other thin geometry —
    // and any of those that culls is a hole in the figure.
    side: 2
  });
}
const Xp = "Bip01 Spine", Ba = [];
class is {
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
  quaternion = new we();
  /** Sequence metadata, so callers can map engine frame numbers onto clips. */
  get sequenceInfo() {
    return this.data.mdl.sequences;
  }
  constructor(t) {
    this.data = t;
    const { mdl: e } = t;
    this.bones = e.bones.map(() => new oo()), e.bones.forEach((r, a) => {
      this.bones[a].name = t.boneNames[a], r.name && this.boneByName.set(r.name, this.bones[a]), r.parent >= 0 && this.bones[r.parent].add(this.bones[a]);
    }), this.isTorso = e.bones.map(() => !1), e.bones.forEach((r, a) => {
      r.name === Xp ? this.isTorso[a] = !0 : r.parent >= 0 && this.isTorso[r.parent] && (this.isTorso[a] = !0);
    }), this.materials = t.materials.map((r) => r.clone()), this.mesh = new wl(t.geometry, this.materials), this.mesh.frustumCulled = !1;
    const n = this.bones.filter((r, a) => e.bones[a].parent < 0);
    this.root = new He();
    for (const r of n) this.root.add(r);
    this.root.add(this.mesh), this.applyPose(0, 0, 0, 0);
    const s = this.bones.map(() => new Ot());
    this.mesh.bind(new lr(this.bones, s), new Ot());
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
  applyPose(t, e, n, s, r = 0.5, a = Ba) {
    const { mdl: o } = this.data, l = o.sequences[t] ?? o.sequences[0], c = o.sequences[n] ?? l;
    for (let h = 0; h < o.bones.length; h++) {
      const u = !this.isTorso[h] && c !== void 0 && n > 0, f = u ? c : l, p = u ? s : e;
      this.poseBone(h, f, p, u ? 0.5 : r, a);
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
    for (let s = 0; s < e.bones.length; s++) {
      const r = t.boneByName.get(e.bones[s].name);
      r ? (this.bones[s].position.copy(r.position), this.bones[s].quaternion.copy(r.quaternion)) : this.poseBone(s, n, 0, 0.5, Ba);
    }
  }
  poseBone(t, e, n, s, r) {
    const a = this.data.mdl.bones[t], o = this.bones[t], l = this.data.mdl.bytes, c = this.data.mdl.bones.length, h = e ? e.frameCount - 1 : 0, u = Math.min(Math.max(Math.floor(n), 0), h), f = Math.min(u + 1, h), p = Math.min(Math.max(n - u, 0), 1), g = e ? Math.max(e.blendCount, 1) : 1, v = Math.min(Math.max(s, 0), 1) * (g - 1), m = Math.floor(v), d = Math.min(m + 1, g - 1), T = v - m, E = (A, b) => {
      const R = Oa(l, A, t, b, u);
      if (R === null) return null;
      if (f === u) return R;
      const P = Oa(l, A, t, b, f) ?? R;
      return R + (P - R) * p;
    }, y = [0, 0, 0, 0, 0, 0];
    for (let A = 0; A < 6; A++) {
      let b = a.value[A];
      if (e && e.frameCount > 0) {
        const R = e.animOffset + m * c * 12, P = E(R, A);
        if (P !== null) {
          let _ = P;
          if (d !== m) {
            const S = e.animOffset + d * c * 12, L = E(S, A) ?? P;
            _ = P + (L - P) * T;
          }
          b += _ * a.scale[A];
        }
      }
      y[A] = b;
    }
    for (const A of this.data.mdl.boneControllers) {
      if (A.bone !== t) continue;
      const b = Op[A.type];
      if (b === void 0) continue;
      const R = r[A.index];
      if (R === void 0) continue;
      const P = A.start + (A.end - A.start) * Math.min(Math.max(R, 0), 1);
      y[b] += b >= 3 ? Se.degToRad(P) : P;
    }
    this.position.set(y[0], y[1], y[2]), Vp(y[3], y[4], y[5], this.quaternion), o.position.copy(this.position), o.quaternion.copy(this.quaternion);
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
const qp = 0.6, dn = {
  [es]: 15099964,
  [ns]: 5216982,
  0: 11184810
}, Yp = new we().setFromAxisAngle(new C(1, 0, 0), -Math.PI / 2), $p = new C(0, 0, 1), ka = new we(), Kp = /* @__PURE__ */ new Set(["terror", "leet", "arctic", "guerilla"]), Zp = 82, Jp = 0.022, jp = 2600, za = 12, Qp = 8;
function hi(i, t, e) {
  const n = i.track, s = n.indexAt(t);
  if (e.present = !1, s < 0 || n.count === 0) return e;
  const r = n.times[s];
  if (t - r > qp) return e;
  const a = s * Da, o = s + 1 < n.count, c = (o ? n.times[s + 1] : r) - r, h = o && c > 1e-6 ? Math.min((t - r) / c, 1) : 0, u = (s + 1) * Da, f = (d) => {
    const T = n.data[a + d];
    return o ? T + (n.data[u + d] - T) * h : T;
  }, p = f(Hs), g = f(Ws), v = f(Ff);
  if (rs(p, g, v, e.position), e.pitch = Js(
    n.data[a + Xs],
    o ? n.data[u + Xs] : n.data[a + Xs],
    h,
    360
  ), e.yaw = Js(
    n.data[a + qs],
    o ? n.data[u + qs] : n.data[a + qs],
    h,
    360
  ), o && c > 1e-6) {
    const d = n.data[u + Hs] - n.data[a + Hs], T = n.data[u + Ws] - n.data[a + Ws];
    e.speed = Math.hypot(d, T) / c, e.moveYaw = e.speed > 1e-3 ? Se.radToDeg(Math.atan2(T, d)) : e.yaw;
  } else
    e.speed = 0, e.moveYaw = e.yaw;
  e.sequence = n.data[a + Ys];
  const m = !o || n.data[u + Ys] === n.data[a + Ys];
  return e.frame = m ? Js(n.data[a + $i], o ? n.data[u + $i] : n.data[a + $i], h, 256) : n.data[a + $i], e.gaitSequence = n.data[a + Of], e.modelIndex = n.data[a + kf], e.weaponModelIndex = n.data[a + Bf], e.present = !0, e;
}
function Ga(i, t) {
  return (t - i + 540) % 360 - 180;
}
function Js(i, t, e, n) {
  const s = n / 2, r = (t - i + s + n) % n - s;
  return i + r * e;
}
function Ki() {
  return {
    present: !1,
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
class Ao {
  cache = /* @__PURE__ */ new Map();
  baseUrl;
  constructor(t) {
    this.baseUrl = t;
  }
  load(t) {
    let e = this.cache.get(t);
    return e || (e = fetch(`${this.baseUrl}/${t}`).then((n) => n.ok ? n.arrayBuffer() : Promise.reject(new Error(String(n.status)))).then((n) => Hp(new Uint8Array(n))).catch((n) => (console.warn(`Could not load model ${t}:`, n.message), null)), this.cache.set(t, e)), e;
  }
}
class tm {
  /** Positioned, never rotated — so the name tag stays overhead. */
  root = new He();
  /** Carries the Quake-to-scene rotation and the player's yaw. */
  body = new He();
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
  constructor(t, e, n) {
    this.player = t, this.library = e, this.replay = n, this.root.add(this.body), this.label = em(t.name, dn[t.team] ?? dn[0]), this.labelPixels = { width: this.label.scale.x, height: this.label.scale.y }, this.label.position.set(0, Zp, 0), this.root.add(this.label), this.fallback = new Me(
      new pr(14, 34, 4, 8),
      new po({ color: dn[t.team] ?? dn[0] })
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
      const s = n.split("/").slice(-2, -1)[0];
      if (s) return Kp.has(s) ? es : ns;
    }
    return $f(this.player, t);
  }
  update(t, e) {
    if (this.root.visible = t.present, !t.present) return;
    this.root.position.copy(t.position);
    const n = this.updateGaitYaw(t, e);
    ka.setFromAxisAngle($p, Se.degToRad(n)), this.body.quaternion.copy(Yp).multiply(ka), this.ensureModel(t.modelIndex);
    const s = this.instance;
    if (!s) return;
    const r = this.studioFrames(s, t);
    this.advanceGait(s, r.gaitSequence, t.speed, e), s.applyPose(
      r.sequence,
      r.frame,
      r.gaitSequence,
      r.gaitFrame,
      r.blend,
      this.controllers
    ), this.ensureWeapon(t.weaponModelIndex), this.weapon?.followSkeleton(s);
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
      !n || this.currentWeaponPath !== e || (this.weapon && (this.body.remove(this.weapon.root), this.weapon.dispose()), this.weapon = new is(n), this.body.add(this.weapon.root));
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
    if (t.speed < za)
      this.gaitYaw = t.yaw;
    else {
      const r = Ga(this.gaitYaw, t.moveYaw);
      this.gaitYaw += r * Math.min(e * Qp, 1);
    }
    let n = Ga(this.gaitYaw, t.yaw);
    n > 120 ? (this.gaitYaw += 180, n -= 180) : n < -120 && (this.gaitYaw -= 180, n += 180);
    const s = Math.min(Math.max(n / 4 + 30, 0), 60) / 60;
    return this.controllers[0] = s, this.controllers[1] = s, this.controllers[2] = s, this.controllers[3] = s, this.gaitYaw;
  }
  /**
   * Advances the walk cycle by the ground actually covered.
   *
   * A gait sequence records how far it carries the model in `linearMovement`,
   * so dividing the distance travelled by it steps the animation exactly in
   * time with the player — walking, running and standing still each read as
   * themselves, and the feet stop sliding over the floor.
   */
  advanceGait(t, e, n, s) {
    const r = t.sequenceInfo[e];
    if (!r || r.frameCount < 2) {
      this.gaitPhase = 0;
      return;
    }
    const a = r.linearMovement?.[0] ?? 0;
    a > 1 ? this.gaitPhase += n * s / a * r.frameCount : n > za && (this.gaitPhase += s * r.fps);
  }
  studioFrames(t, e) {
    const n = t.sequenceInfo, s = Math.max(0, Math.min(Math.round(e.sequence), n.length - 1)), r = Math.max(0, Math.min(Math.round(e.gaitSequence), n.length - 1)), a = n[s]?.frameCount ?? 1, o = e.frame / 256 * Math.max(a - 1, 0), l = n[r]?.frameCount ?? 1, c = l > 1 ? (this.gaitPhase % l + l) % l : 0, h = n[s], u = h ? h.blendEnd - h.blendStart : 0, f = u > 0.1 ? Math.min(Math.max((e.pitch - h.blendStart) / u, 0), 1) : 0.5;
    return { sequence: s, frame: o, gaitSequence: r, gaitFrame: c, blend: f };
  }
  ensureModel(t) {
    const e = this.replay.models.get(t) ?? this.userinfoModel();
    !e || e === this.currentModelPath || (this.currentModelPath = e, this.library.load(e).then((n) => {
      !n || this.currentModelPath !== e || (this.instance && (this.body.remove(this.instance.root), this.instance.dispose()), this.instance = new is(n), this.body.add(this.instance.root), this.fallback.visible = !1);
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
    if (!e || n > jp) {
      this.label.visible = !1;
      return;
    }
    this.label.visible = !0;
    const s = 2 * n * Math.tan(Se.degToRad(t.fov / 2)), r = Jp * s / this.labelPixels.height;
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
function em(i, t) {
  const n = '600 56px system-ui, -apple-system, "Segoe UI", sans-serif', s = document.createElement("canvas").getContext("2d");
  s.font = n;
  const r = Math.ceil(s.measureText(i).width) + 56, a = 88, o = document.createElement("canvas");
  o.width = r, o.height = a;
  const l = o.getContext("2d");
  l.font = n, l.textBaseline = "middle";
  const c = 24;
  l.fillStyle = "rgba(8, 11, 16, 0.62)", l.beginPath(), l.roundRect(0, 0, r, a, c), l.fill(), l.fillStyle = `#${t.toString(16).padStart(6, "0")}`, l.fillText(i, 28, a / 2);
  const h = new hr(o);
  h.colorSpace = ce, h.minFilter = 1008, h.generateMipmaps = !0, h.anisotropy = 4;
  const u = new ao(new or({ map: h, transparent: !0 }));
  return u.scale.set(r, a, 1), u.renderOrder = 10, u;
}
const nm = 180, im = 4e3, js = 0.05, sm = 12, rm = 1;
class am {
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
      const s = e + n >> 1;
      this.cues[s].time < t ? e = s + 1 : n = s;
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
    if (t < this.lastTime || t - this.lastTime > rm) {
      this.seek(t);
      return;
    }
    for (this.updateListener(e); this.cursor < this.cues.length && this.cues[this.cursor].time <= t; ) {
      const s = this.cues[this.cursor++], r = `${s.path}|${s.entity}`, a = this.lastPlayed.get(r);
      a !== void 0 && s.time - a < js || (this.lastPlayed.set(r, s.time), s.time - this.voiceWindowAt >= js && (this.voiceWindowAt = s.time, this.voices = 0), !(++this.voices > sm) && this.play(s, n));
    }
    if (this.lastPlayed.size > 512)
      for (const [s, r] of this.lastPlayed)
        t - r > js && this.lastPlayed.delete(s);
    this.lastTime = t;
  }
  updateListener(t) {
    const e = this.context.listener;
    t.getWorldPosition(this.scratch);
    const { x: n, y: s, z: r } = this.scratch, a = t.getWorldDirection(new C()), o = new C(0, 1, 0).applyQuaternion(t.quaternion);
    e.positionX ? (e.positionX.value = n, e.positionY.value = s, e.positionZ.value = r, e.forwardX.value = a.x, e.forwardY.value = a.y, e.forwardZ.value = a.z, e.upX.value = o.x, e.upY.value = o.y, e.upZ.value = o.z) : (e.setPosition(n, s, r), e.setOrientation(a.x, a.y, a.z, o.x, o.y, o.z));
  }
  play(t, e) {
    const n = this.buffers.get(t.path);
    if (n === void 0) {
      this.load(t.path);
      return;
    }
    if (n === null) return;
    const s = t.origin ? rs(t.origin[0], t.origin[1], t.origin[2], new C()) : e(t.entity), r = this.context.createBufferSource();
    r.buffer = n, r.playbackRate.value = t.pitch;
    const a = this.context.createGain();
    if (a.gain.value = t.volume, s) {
      const o = this.context.createPanner();
      o.panningModel = "equalpower", o.distanceModel = "inverse", o.refDistance = nm, o.maxDistance = im, o.positionX ? (o.positionX.value = s.x, o.positionY.value = s.y, o.positionZ.value = s.z) : o.setPosition(s.x, s.y, s.z), r.connect(a).connect(o).connect(this.master);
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
const om = new we().setFromAxisAngle(new C(1, 0, 0), -Math.PI / 2), lm = new we().setFromAxisAngle(new C(0, 1, 0), Math.PI / 2), cm = 60, hm = 2.6, um = 1.6, dm = 0.055;
function fm() {
  const t = document.createElement("canvas");
  t.width = 96, t.height = 96;
  const e = t.getContext("2d"), n = 96 / 2;
  e.clearRect(0, 0, 96, 96), e.strokeStyle = "#00ff41", e.fillStyle = "#00ff41", e.shadowColor = "rgba(0,0,0,0.9)", e.shadowBlur = 2, e.beginPath(), e.arc(n, n, 3.6, 0, Math.PI * 2), e.fill(), e.lineWidth = 3.8;
  const s = 9, r = 22;
  for (const [o, l] of [[1, 0], [-1, 0], [0, 1], [0, -1]])
    e.beginPath(), e.moveTo(n + o * s, n + l * s), e.lineTo(n + o * r, n + l * r), e.stroke();
  const a = new hr(t);
  return a.colorSpace = ce, a.minFilter = 1006, a.magFilter = 1006, a;
}
class pm {
  scene = new so();
  camera = new Re(cm, 1, 1, 500);
  holder = new He();
  library;
  instance = null;
  currentPath = "";
  bobPhase = 0;
  crosshair;
  constructor(t) {
    this.library = new Ao(t), this.scene.add(new vo(16777215, 1.05));
    const e = new _o(16777215, 0.9);
    e.position.set(0.5, 1.2, 0.7), this.scene.add(e), this.holder.quaternion.copy(lm).multiply(om), this.scene.add(this.holder);
    const n = fm();
    this.crosshair = new Me(
      new Si(2.1, 2.1),
      new xi({ map: n, transparent: !0, depthTest: !1, depthWrite: !1 })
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
        this.currentPath === e && (this.disposeInstance(), n && (this.instance = new is(n), this.instance.applyPose(0, 0, 0, 0, 0.5), this.holder.add(this.instance.root)));
      });
    }
  }
  disposeInstance() {
    this.instance && (this.holder.remove(this.instance.root), this.instance.dispose(), this.instance = null);
  }
  /** Advances the walk bob; `speed` is the followed player's horizontal speed. */
  update(t, e) {
    this.bobPhase += t * e * dm;
    const n = Math.min(e / 240, 1);
    this.holder.position.set(
      Math.sin(this.bobPhase) * hm * n,
      Math.abs(Math.cos(this.bobPhase)) * um * n,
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
const mm = 1347634249;
function gm(i) {
  const t = new DataView(i.buffer, i.byteOffset, i.byteLength);
  if (i.length < 44 || t.getUint32(0, !0) !== mm)
    throw new Error("Not a GoldSrc sprite (bad magic)");
  const e = t.getInt32(4, !0);
  if (e !== 2) throw new Error(`Unsupported sprite version ${e}`);
  const n = t.getInt32(12, !0), s = t.getInt32(28, !0);
  let r = 40;
  const a = t.getUint16(r, !0);
  r += 2;
  const o = new Uint8Array(a * 3);
  o.set(i.subarray(r, r + a * 3)), r += a * 3;
  const l = [];
  for (let u = 0; u < s; u++) {
    const f = t.getInt32(r, !0);
    if (r += 4, f === 1) {
      const g = t.getInt32(r, !0);
      r += 4;
      const v = [];
      for (let m = 0; m < g; m++)
        v.push(t.getFloat32(r, !0)), r += 4;
      for (let m = 0; m < g; m++) {
        const d = Va(t, i, r);
        r = d.next, l.push({ width: d.width, height: d.height, pixels: d.pixels, intervals: v });
      }
      continue;
    }
    const p = Va(t, i, r);
    r = p.next, l.push({ width: p.width, height: p.height, pixels: p.pixels, intervals: null });
  }
  const c = l.map((u) => ({
    width: u.width,
    height: u.height,
    texture: _m(u, o, n)
  })), h = l.every((u) => u.intervals !== null) ? l.map((u) => u.intervals[0] || 0.1) : null;
  return { frames: c, texFormat: n, intervals: h };
}
function Va(i, t, e) {
  const n = i.getInt32(e + 8, !0), s = i.getInt32(e + 12, !0), r = t.subarray(e + 16, e + 16 + n * s);
  return { width: n, height: s, pixels: r, next: e + 16 + n * s };
}
function _m(i, t, e) {
  const n = document.createElement("canvas");
  n.width = Math.max(1, i.width), n.height = Math.max(1, i.height);
  const s = n.getContext("2d"), r = s.createImageData(n.width, n.height), a = r.data;
  for (let l = 0; l < i.width * i.height; l++) {
    const c = i.pixels[l], h = t[c * 3], u = t[c * 3 + 1], f = t[c * 3 + 2];
    let p = 255;
    (e === 1 || e === 2 || e === 3) && (p = Math.max(h, u, f), e === 3 && (p = p > 110 ? 255 : 0)), a[l * 4] = h, a[l * 4 + 1] = u, a[l * 4 + 2] = f, a[l * 4 + 3] = p;
  }
  s.putImageData(r, 0, 0);
  const o = new hr(n);
  return o.colorSpace = ce, o.minFilter = 1006, o.magFilter = 1006, o.generateMipmaps = !1, o;
}
const Ha = /* @__PURE__ */ new Map();
function un(i, t) {
  const e = `${i}/${t}`;
  let n = Ha.get(e);
  return n || (n = fetch(`${i}/${t}`).then((s) => s.ok ? s.arrayBuffer() : Promise.reject(new Error(String(s.status)))).then((s) => gm(new Uint8Array(s))).catch((s) => (console.warn(`Could not load sprite ${t}:`, s instanceof Error ? s.message : s), null)), Ha.set(e, n)), n;
}
const vm = 0.6, xm = new we().setFromAxisAngle(new C(1, 0, 0), -Math.PI / 2), Sm = new C(0, 0, 1), Mm = new C(0, 1, 0), ym = new C(1, 0, 0), Wa = new we(), Xa = new we(), qa = new we(), Ya = new we(), Em = 1, Tm = 2;
class bm {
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
  constructor(t, e, n, s) {
    this.scene = t, this.baseUrl = n, this.effects = s.effects, this.roundTimes = s.rounds.map((r) => r.time);
    for (const r of s.entities) {
      const a = new wm(r, e);
      this.actors.push(a), this.scene.add(a.root);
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
      this.actives = [], this.pointer = this.effects.findIndex((e) => e.time >= t), this.pointer < 0 && (this.pointer = this.effects.length), this.cloudSeeds.length = 0, this.flashes.length = 0;
    }
  }
  update(t, e) {
    for (this.lastTime >= 0 && Math.abs(t - this.lastTime) > 1 && this.seek(t), this.lastTime = t; this.pointer < this.effects.length && this.effects[this.pointer].time <= t; )
      this.spawn(this.effects[this.pointer]), this.pointer++;
    for (let s = this.actives.length - 1; s >= 0; s--) {
      const r = this.actives[s], a = t - r.start;
      if (a >= r.life) {
        this.removeEffect(r), this.actives.splice(s, 1);
        continue;
      }
      r.velocity.y += r.kind === "spark" ? -240 * e : 0, r.position.addScaledVector(r.velocity, e), r.position.y += r.rise * e, r.object.position.copy(r.position);
      const o = r.sprite.frames.length;
      let l = Math.floor(a * r.framesPerSecond);
      r.loop ? l = l % o : l = Math.min(l, o - 1), r.object.material.map = r.sprite.frames[l].texture;
      const c = a > r.fadeFrom ? Math.max(0, 1 - (a - r.fadeFrom) / (r.life - r.fadeFrom)) : 1;
      if (r.object.material.opacity = r.opacity * c, r.kind === "glow" && (r.object.material.opacity = r.opacity * (0.55 + 0.45 * Math.sin(a * 9))), r.light) {
        const h = r.kind === "flash" ? 0.45 : 0.65, u = r.kind === "flash" ? 160 : 150;
        r.light.intensity = Math.max(0, u * (1 - a / h));
      }
    }
    const n = this.roundTimes.some((s) => Math.abs(t - s) <= 1.5);
    for (const s of this.actors)
      if (s.update(t, e) && !n && s.modelPath.includes("w_flashbang")) {
        const a = s.lastPosition.clone();
        this.flashes.push({ time: t, position: a }), this.spawnFlash(a, t);
      }
  }
  /**
   * How whiteout-blind `position` makes the followed viewer at `time`,
   * 0..1. Distance and facing falloff mirror the engine's `RadiusFlash`:
   * point-blank always whites out, across the map nothing does.
   */
  blindAt(t, e, n) {
    let s = 0;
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
          const h = this.scratch.copy(r.position).sub(t), u = er(h.x, h.y, h.z), f = (Math.cos(e * Math.PI / 180) * u[0] + Math.sin(e * Math.PI / 180) * u[1]) / Math.max(1e-6, Math.hypot(u[0], u[1]));
          o *= f > 0.5 ? 1 : f > 0 ? 0.75 : f > -0.5 ? 0.45 : 0.2;
        }
      } else
        o = 0.18;
      const l = Math.pow(Math.max(0, 1 - a / 1.6), 1.4);
      s = Math.max(s, o * l);
    }
    return Math.min(0.93, s);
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
    const [e, n, s] = t.origin;
    return rs(e, n, s, new C());
  }
  add(t) {
    this.actives.push(t), this.scene.add(t.object), t.light && this.scene.add(t.light);
  }
  makeSprite(t, e, n, s, r, a) {
    const o = t.frames[0], l = new or({
      map: o.texture,
      color: s,
      transparent: !0,
      opacity: r,
      blending: a ? 2 : 1,
      depthWrite: !1,
      depthTest: !0
    }), c = new ao(l);
    return c.scale.set(o.width * n, o.height * n, 1), c.position.copy(e), c;
  }
  removeEffect(t) {
    this.scene.remove(t.object), t.object.material.dispose(), t.light && this.scene.remove(t.light);
  }
  spawnExplosion(t) {
    const e = t.sprite ?? "sprites/fexplo.spr";
    un(this.baseUrl, e).then((n) => {
      if (!n || this.seekedAway(t.time)) return;
      const s = t.framerate > 0 ? t.framerate : 30, a = (t.flags & Em) === 0 && n.texFormat !== 2, o = this.positionOf(t), l = n.frames.length, c = this.makeSprite(n, o, t.scale, 16777215, 1, a), h = (t.flags & Tm) !== 0 ? null : new ia(16752725, 150, 620, 1.7);
      h && (h.position.copy(o).y += 24), this.add({
        kind: "explosion",
        position: o,
        velocity: new C(0, 0, 0),
        start: t.time,
        life: l / s + 0.15,
        sprite: n,
        scale: t.scale,
        framesPerSecond: s,
        loop: !1,
        opacity: 1,
        fadeFrom: l / s,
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
    un(this.baseUrl, e).then((n) => {
      if (!n) return;
      const s = t.framerate > 0 ? t.framerate : 6, a = n.frames.length / s, o = this.positionOf(t), l = this.makeSprite(n, o, t.scale, 14211288, 0.95, !1);
      this.add({
        kind: "smoke",
        position: o,
        velocity: new C(0, 0, 0),
        start: t.time,
        life: a + 0.9,
        sprite: n,
        scale: t.scale,
        framesPerSecond: s,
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
    un(this.baseUrl, e).then((n) => {
      if (!n) return;
      const s = 15, r = n.frames.length, a = this.positionOf(t), o = t.brightness > 0 ? t.brightness / 255 : 1, l = this.makeSprite(n, a, t.scale, 16777215, o, !0);
      this.add({
        kind: "sprite",
        position: a,
        velocity: new C(0, 0, 0),
        start: t.time,
        life: r / s + 0.1,
        sprite: n,
        scale: t.scale,
        framesPerSecond: s,
        loop: !1,
        opacity: o,
        fadeFrom: r / s,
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
    un(this.baseUrl, e).then((n) => {
      if (!n) return;
      const s = this.positionOf(t), r = Math.max(t.scale, 0.35), a = this.makeSprite(n, s, r, 16767392, 0.95, !0);
      this.add({
        kind: "glow",
        position: s,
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
    un(this.baseUrl, "sprites/spark1.spr").then((n) => {
      if (n) {
        const s = this.makeSprite(n, e.clone(), 0.55, 16777215, 1, !0);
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
          object: s,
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
    const s = ["sprites/black_smoke1.spr", "sprites/black_smoke2.spr", "sprites/black_smoke3.spr", "sprites/black_smoke4.spr"], r = s[Math.floor(Math.random() * s.length)];
    un(this.baseUrl, r).then((a) => {
      if (!a || this.seekedAway(t.time)) return;
      const o = Se.clamp(t.driftSpeed * 1.6, 1.4, 4.6), l = e.clone();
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
    un(this.baseUrl, "sprites/gas_puff_01.spr").then((n) => {
      if (n && !this.seekedAway(e))
        for (let s = 0; s < 20; s++) {
          const r = s === 0 ? 0 : 100, a = t.x + (Math.random() - 0.5) * 2 * r, o = t.z + (Math.random() - 0.5) * 2 * r, l = new C(a, t.y + 30, o), c = 205 + Math.floor(Math.random() * 25), h = 2.6 + Math.random() * 0.9, u = this.makeSprite(n, l, h, new Bt(c, c, c).getHex(), 0.8, !1);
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
    un(this.baseUrl, "sprites/ledglow.spr").then((n) => {
      if (!n || this.seekedAway(e)) return;
      const s = 4.2, r = this.makeSprite(n, t.clone(), s, 16777215, 1, !0);
      this.add({
        kind: "flash",
        position: t.clone(),
        velocity: new C(0, 0, 0),
        start: e,
        life: 0.45,
        sprite: n,
        scale: s,
        framesPerSecond: 12,
        loop: !1,
        opacity: 1,
        fadeFrom: 0.08,
        tint: 16777215,
        additive: !0,
        rise: 0,
        spin: 0,
        object: r,
        light: new ia(16777215, 160, 900, 1.6),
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
    this.actives = [];
    for (const t of this.actors)
      this.scene.remove(t.root), t.dispose();
    this.actors.length = 0;
  }
}
class wm {
  constructor(t, e) {
    this.entity = t, this.library = e, this.modelPath = t.modelPath, this.root.add(this.body), this.root.visible = !1, this.ensureModel();
  }
  root = new He();
  body = new He();
  instance = null;
  modelPathLoaded = "";
  modelPath;
  /** Position in scene space as of the last update. */
  lastPosition = new C();
  wasPresent = !1;
  vanished = !1;
  ensureModel() {
    this.modelPathLoaded !== this.modelPath && (this.modelPathLoaded = this.modelPath, this.library.load(this.modelPath).then((t) => {
      !t || this.modelPathLoaded !== this.modelPath || (this.instance && (this.body.remove(this.instance.root), this.instance.dispose()), this.instance = new is(t), this.body.add(this.instance.root));
    }));
  }
  /**
   * Advances the actor to `time`. Returns true on the frame the entity
   * vanishes after having been visible — the caller decides what that means
   * (a flashbang's detonation is one such vanish).
   */
  update(t, e) {
    const n = this.entity.track, s = n.indexAt(t), r = s >= 0 ? n.times[s] : -1 / 0;
    if (!(s >= 0 && t - r <= vm)) {
      this.root.visible = !1;
      const g = this.wasPresent;
      return this.wasPresent = !1, this.vanished = this.vanished || g, g;
    }
    this.wasPresent = !0, this.root.visible = !0;
    const o = s * zf, l = n.data[o + Gf], c = n.data[o + Vf], h = n.data[o + Hf];
    rs(l, c, h, this.root.position), this.lastPosition.copy(this.root.position);
    const u = Se.degToRad(n.data[o + Wf]), f = Se.degToRad(n.data[o + Xf]), p = Se.degToRad(n.data[o + qf]);
    return Wa.setFromAxisAngle(Sm, f), Xa.setFromAxisAngle(Mm, u), qa.setFromAxisAngle(ym, p), Ya.copy(Wa).multiply(Xa).multiply(qa), this.body.quaternion.copy(xm).multiply(Ya), !1;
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
const Am = 1.5;
class Rm {
  scene = new so();
  rig;
  renderer;
  library;
  actors = /* @__PURE__ */ new Map();
  pose = Ki();
  map = null;
  sky = null;
  hull = null;
  replay = null;
  effects = null;
  audio;
  viewmodel;
  /** Slot of the player the camera follows, or null for a free look. */
  followSlot = null;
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
  lightScratch = new Bt();
  lastFrameAt = performance.now();
  running = !1;
  options;
  constructor(t) {
    this.options = t, this.renderer = new Df({
      canvas: t.canvas,
      antialias: !0,
      powerPreference: "high-performance"
    }), this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)), this.renderer.outputColorSpace = ce, this.scene.background = new Bt(724499), this.scene.fog = new ar(724499, 3e3, 9e3), this.scene.add(new vo(16777215, 0.95));
    const e = new _o(16777215, 0.75);
    e.position.set(0.4, 1, 0.25), this.scene.add(e), this.library = new Ao(t.assetBaseUrl), this.audio = new am({ baseUrl: t.assetBaseUrl, volume: t.volume }), this.viewmodel = new pm(t.assetBaseUrl), this.rig = new Fp(this.aspect), this.resize();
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
    const n = new Uint8Array(await e.arrayBuffer()), s = vp(n);
    this.map?.dispose(), this.map = rp(s), this.scene.add(this.map.root), this.sky?.dispose(), this.sky = null;
    const r = s.entities.find((o) => o.skyname)?.skyname;
    if (r) {
      const o = await Pp(this.options.assetBaseUrl, r);
      o ? (this.sky = Lp(o), this.sky ? this.scene.add(this.sky.mesh) : console.warn(`Skybox "${r}" could not be decoded`)) : console.warn(`Skybox "${r}" is not in the extracted assets; run npm run assets`);
    }
    this.hull = Ep(n), this.rig.lineOfSight = this.hull ? (o, l) => {
      const c = er(o.x, o.y, o.z), h = er(l.x, l.y, l.z), u = Tp(this.hull, c, h);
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
      const n = new tm(e, this.library, t);
      this.actors.set(e.slot, n), this.scene.add(n.root);
    }
    this.followSlot ??= t.players[0]?.slot ?? null, this.audio.setReplay(t.sounds, 0), this.effects = new bm(this.scene, this.library, this.options.assetBaseUrl, t);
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
    const n = this.followSlot !== null ? this.actors.get(this.followSlot) : void 0, s = n ? n.teamAtTime(e, -1) : 0;
    let r = null;
    const a = Ki();
    for (const o of t) {
      const l = this.actors.get(o);
      if (!l) continue;
      r ??= o;
      const c = hi(l.player, e, a);
      if (l.teamAtTime(e, c.modelIndex) === s) return o;
    }
    return r;
  }
  /** Players present in the world at `time`, for the scoreboard. */
  presentPlayers(t) {
    if (!this.replay) return [];
    const e = [];
    for (const n of this.actors.values()) {
      const s = hi(n.player, t, Ki());
      s.present && e.push({ player: n.player, team: n.teamAtTime(t, s.modelIndex) });
    }
    return e;
  }
  /** Draws one frame at replay time `time`. */
  render(t) {
    const e = performance.now(), n = Math.min((e - this.lastFrameAt) / 1e3, 0.1);
    this.lastFrameAt = e;
    let s = null, r = null, a = 0;
    const o = [];
    for (const [c, h] of this.actors) {
      const u = hi(h.player, t, this.pose);
      h.update(u, n), h.updateLabel(this.rig.camera, this.showNameTags && c !== this.followSlot), u.present && o.push(c), c === this.followSlot && u.present && (s = {
        position: u.position.clone(),
        pitch: u.pitch,
        yaw: u.yaw
      }, r = this.replay?.models.get(u.weaponModelIndex) ?? null, a = u.speed);
    }
    if (s)
      this.followAbsentSince = null;
    else if (this.followSlot !== null && o.length > 0 && (this.followAbsentSince ??= t, Math.abs(t - this.followAbsentSince) > Am || !this.rig.framed)) {
      const h = this.pickSubstitute(o, t), u = h === null ? void 0 : this.actors.get(h);
      if (u && h !== null && h !== this.followSlot) {
        this.followSlot = h, this.followAbsentSince = null;
        const f = hi(u.player, t, this.pose);
        s = { position: f.position.clone(), pitch: f.pitch, yaw: f.yaw }, this.rig.reframe(), this.onFollowChange?.(h);
      }
    }
    this.relightOnePlayer(o), this.effects?.update(t, n), this.flashIntensity = this.effects ? this.effects.blindAt(s ? s.position : null, s ? s.yaw : null, t) : 0;
    const l = this.followSlot !== null ? this.actors.get(this.followSlot) : void 0;
    l && (l.root.visible = l.root.visible && this.rig.mode !== "eye"), this.rig.update(s), this.sky && this.sky.mesh.position.copy(this.rig.camera.position), this.renderer.render(this.scene, this.rig.camera), this.rig.mode === "eye" && (this.viewmodel.setWeapon(s ? r : null), this.viewmodel.update(n, a), this.viewmodel.renderAfter(this.renderer, this.aspect)), this.audio.update(t, this.rig.camera, (c) => {
      const h = this.actors.get(c);
      return h && h.root.visible ? h.root.position : null;
    }), this.onFrame?.(t);
  }
  /**
   * Players to draw ESP boxes for right now: everyone present except the
   * followed player (you do not box yourself), with where they are.
   */
  espTargets(t) {
    if (!this.replay) return [];
    const e = [];
    for (const [n, s] of this.actors) {
      if (n === this.followSlot) continue;
      const r = hi(s.player, t, Ki());
      if (!r.present) continue;
      const a = s.root.position.clone(), o = a.clone();
      o.y += 36, a.y -= 36, e.push({
        slot: n,
        name: s.player.name,
        team: s.teamAtTime(t, r.modelIndex),
        position: a,
        head: o,
        distance: this.rig.camera.position.distanceTo(a)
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
const Cm = (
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
  width: 232px;
  max-height: calc(100% - 96px);
  padding: 12px;
  border: 1px solid var(--csv-border);
  border-radius: 12px;
  background: var(--csv-panel);
  overflow-y: auto;
  z-index: 20;
}

.match-map { font-weight: 600; font-size: 14px; }
.match-server { color: var(--csv-muted); font-size: 12px; margin-bottom: 10px; }

.section-title {
  margin: 12px 0 5px;
  font-size: 10.5px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--csv-muted);
}

.team-group { margin-bottom: 8px; }
.team-label { font-size: 10.5px; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 3px; }
.team-label.t { color: var(--csv-team-t); }
.team-label.ct { color: var(--csv-team-ct); }

.roster-row {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 3px 6px;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--csv-text);
  font: inherit;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
}
.roster-row:hover { background: rgba(255, 255, 255, 0.07); }
.roster-row.active { background: rgba(240, 166, 60, 0.18); box-shadow: inset 2px 0 0 var(--csv-accent); }
.roster-row .dot { width: 7px; height: 7px; border-radius: 50%; flex: none; }
.roster-row .name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.kill-row { font-size: 12px; padding: 1px 0; color: var(--csv-muted); }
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
), Pm = {
  assets: "/assets",
  autoplay: !0,
  mode: "third-person",
  startTime: 0,
  speed: 1,
  brightness: 1.1,
  volume: 0.7,
  esp: !0,
  controls: !0,
  roster: !0,
  nameTags: !0,
  keyboard: !0
};
class Ro {
  element;
  shadow;
  options;
  viewer;
  listeners = /* @__PURE__ */ new Map();
  ui;
  replay = null;
  playing = !1;
  time = 0;
  rate = 1;
  lastTick = performance.now();
  lastSidebarSync = -1;
  destroyed = !1;
  held = /* @__PURE__ */ new Set();
  lastFreeTick = performance.now();
  /** Volume to come back to when unmuting. */
  mutedFrom = 0.7;
  resizeObserver = null;
  constructor(t, e = {}) {
    this.element = t, this.options = { ...Pm, ...e }, this.rate = this.options.speed, this.shadow = t.shadowRoot ?? t.attachShadow({ mode: "open" }), this.shadow.replaceChildren();
    const n = document.createElement("style");
    n.textContent = Cm, this.shadow.append(n), this.ui = this.buildDom(), this.viewer = new Rm({
      canvas: this.ui.canvas,
      assetBaseUrl: this.options.assets,
      volume: this.options.volume
    }), this.viewer.showNameTags = this.options.nameTags, this.viewer.setMode(this.options.mode), this.viewer.onFollowChange = (s) => {
      this.ui.follow.value = String(s), this.renderRoster(), this.emit("followchange", s);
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
      players: n.players.map((r) => ({
        ...r,
        isHltvProxy: !1,
        track: Ia(r.track)
      })),
      entities: (n.entities ?? []).map((r) => ({
        ...r,
        track: Ia(r.track)
      })),
      effects: n.effects ?? [],
      models: new Map(n.models),
      kills: n.kills,
      chat: n.chat,
      rounds: n.rounds,
      sounds: n.sounds
    }, this.setProgress(0.75, `Loading ${this.replay.mapName}`), await this.viewer.loadMap(this.replay.mapName), this.setProgress(0.95, "Preparing players"), this.options.follow !== void 0 && (this.viewer.followSlot = this.options.follow), this.viewer.setReplay(this.replay), this.viewer.setBrightness(this.options.brightness), this.ui.matchMap.textContent = `${this.replay.mapName} · ${this.replay.players.length} players`, this.ui.matchServer.textContent = this.replay.hostName, this.ui.duration.textContent = Ka(this.replay.duration), this.fillFollowSelect(), this.ui.loading.hidden = !0, this.ui.sidebar.hidden = !this.options.roster, this.ui.controls.hidden = !this.options.controls, this.ui.esp.classList.toggle("active", this.options.esp), this.ui.esp.setAttribute("aria-pressed", String(this.options.esp)), this.time = Math.min(Math.max(this.options.startTime, 0), this.replay.duration), this.lastTick = performance.now(), this.syncTransport(!0), this.viewer.start(() => this.tick()), this.options.autoplay ? this.play() : this.pause();
    const s = this.summary();
    return this.emit("ready", s), s;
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
    this.replay && (this.time = Math.min(Math.max(t, 0), this.replay.duration), this.viewer.rig.reframe(), this.syncTransport(!0));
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
    this.viewer.setFollow(t), this.ui.follow.value = String(t), this.renderRoster(), this.emit("followchange", t);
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
    const e = new Uf();
    return new Promise((n, s) => {
      e.onmessage = (r) => {
        const a = r.data;
        a.type === "progress" ? (this.setProgress(a.fraction * 0.7, a.stage), this.emit("progress", { fraction: a.fraction * 0.7, stage: a.stage })) : a.type === "done" ? n(a) : s(new Error(a.message));
      }, e.onerror = (r) => s(new Error(r.message || "Demo worker failed")), e.postMessage({ bytes: t }, [t]);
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
    const n = (this.held.has("KeyW") ? 1 : 0) - (this.held.has("KeyS") ? 1 : 0), s = (this.held.has("KeyD") ? 1 : 0) - (this.held.has("KeyA") ? 1 : 0), r = (this.held.has("KeyE") ? 1 : 0) - (this.held.has("KeyQ") ? 1 : 0);
    (n || s || r) && this.viewer.rig.moveFree(n, s, r, e, this.held.has("ShiftLeft") || this.held.has("ShiftRight"));
  }
  /**
   * Draws the ESP overlay for the frame that was just rendered: a box per
   * visible player (through walls, because it never consults depth), name and
   * distance on top, team colours. Also drives the flashbang whiteout.
   */
  renderEspFrame() {
    const t = this.ui.espCanvas, e = t.getContext("2d"), n = this.viewer.flashIntensity;
    if (this.ui.whiteout.style.opacity = n > 0.01 ? n.toFixed(3) : "0", !e) return;
    const s = Math.min(window.devicePixelRatio || 1, 2), r = this.element.clientWidth, a = this.element.clientHeight;
    if (r === 0 || a === 0 || ((t.width !== Math.round(r * s) || t.height !== Math.round(a * s)) && (t.width = Math.round(r * s), t.height = Math.round(a * s)), e.setTransform(s, 0, 0, s, 0, 0), e.clearRect(0, 0, r, a), !this.options.esp || !this.replay)) return;
    const o = this.viewer.rig.camera;
    o.updateMatrixWorld();
    const l = new C(), c = this.viewer.espTargets(this.time);
    e.font = '11px system-ui, -apple-system, "Segoe UI", sans-serif', e.textAlign = "center";
    for (const h of c) {
      l.copy(h.head).project(o);
      const u = l.z > 1, f = (l.x + 1) / 2 * r, p = (l.y + 1) / 2 * a;
      l.copy(h.position).project(o);
      const g = l.z > 1, v = (l.x + 1) / 2 * r, m = (l.y + 1) / 2 * a;
      if (g && u) continue;
      let d = f, T = p, E = m;
      g ? (d = f, E = a + 40) : u && (d = v, T = -40, E = m);
      const y = Math.max(18, E - T), A = Se.clamp(y * 0.46, 12, 120), b = d - A / 2, R = `#${(dn[h.team] ?? dn[0]).toString(16).padStart(6, "0")}`;
      e.strokeStyle = R, e.lineWidth = 1.6, e.globalAlpha = 0.95, e.strokeRect(b, T, A, y);
      const P = Math.min(7, A * 0.3);
      e.lineWidth = 2.4, e.beginPath();
      for (const [H, X, k, $] of [
        [b, T, 1, 1],
        [b + A, T, -1, 1],
        [b, T + y, 1, -1],
        [b + A, T + y, -1, -1]
      ])
        e.moveTo(H, X + $ * P), e.lineTo(H, X), e.lineTo(H + k * P, X);
      e.stroke();
      const _ = Math.round(h.distance * 0.0254), S = `${h.name} · ${_}m`;
      e.globalAlpha = 1;
      const L = e.measureText(S), O = 3, F = Math.max(12, T) - 2;
      e.fillStyle = "rgba(8, 10, 14, 0.72)", e.fillRect(d - L.width / 2 - O, F - 12, L.width + O * 2, 14), e.fillStyle = R, e.fillText(S, d, F - 1);
    }
    e.globalAlpha = 1;
  }
  clearEsp() {
    const t = this.ui.espCanvas.getContext("2d");
    t && t.clearRect(0, 0, this.ui.espCanvas.width, this.ui.espCanvas.height);
  }
  syncTransport(t) {
    this.replay && (this.ui.time.textContent = Ka(this.time), this.ui.scrubber.value = String(Math.round(this.time / this.replay.duration * 1e3)), this.emit("timeupdate", this.time), (t || Math.abs(this.time - this.lastSidebarSync) > 0.4) && (this.lastSidebarSync = this.time, this.renderRoster(), this.renderFeed(), this.renderBanner()));
  }
  renderRoster() {
    if (!this.replay || !this.options.roster) return;
    const t = this.viewer.presentPlayers(this.time), e = /* @__PURE__ */ new Map([
      [es, []],
      [ns, []],
      [0, []]
    ]);
    for (const n of t) (e.get(n.team) ?? e.get(0)).push(n);
    this.ui.roster.replaceChildren();
    for (const [n, s, r] of [
      [es, "Terrorists", "t"],
      [ns, "Counter-Terrorists", "ct"],
      [0, "Unassigned", ""]
    ]) {
      const a = e.get(n);
      if (!a?.length) continue;
      const o = Ft("div", "team-group"), l = Ft("div", `team-label ${r}`);
      l.textContent = `${s} (${a.length})`, o.append(l);
      for (const { player: c } of a) {
        const h = Ft("button", "roster-row" + (c.slot === this.viewer.followSlot ? " active" : ""));
        h.type = "button";
        const u = Ft("span", "dot");
        u.style.background = `#${(dn[n] ?? dn[0]).toString(16).padStart(6, "0")}`;
        const f = Ft("span", "name");
        f.textContent = c.name, h.append(u, f), h.addEventListener("click", () => this.follow(c.slot)), o.append(h);
      }
      this.ui.roster.append(o);
    }
  }
  renderFeed() {
    if (!this.replay || !this.options.roster) return;
    const t = this.replay.kills.filter((e) => e.time <= this.time && e.time > this.time - 12).slice(-6);
    this.ui.feedTitle.hidden = t.length === 0, this.ui.feed.replaceChildren();
    for (const e of t) {
      const n = Ft("div", "kill-row"), s = Ft("span", "who");
      s.textContent = e.attacker;
      const r = Ft("span", "who");
      if (r.textContent = e.victim, n.append(s, ` ${e.weapon} → `, r), e.headshot) {
        const a = Ft("span", "hs");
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
  fillFollowSelect() {
    if (this.replay) {
      this.ui.follow.replaceChildren();
      for (const t of this.replay.players) {
        const e = document.createElement("option");
        e.value = String(t.slot), e.textContent = t.name, this.ui.follow.append(e);
      }
      this.viewer.followSlot !== null && (this.ui.follow.value = String(this.viewer.followSlot));
    }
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
      }
  };
  onKeyUp = (t) => {
    this.held.delete(t.code);
  };
  cyclePlayer(t) {
    if (!this.replay?.players.length) return;
    const e = this.replay.players.map((s) => s.slot), n = e.indexOf(this.viewer.followSlot ?? e[0]);
    this.follow(e[(n + t + e.length) % e.length]);
  }
  bindInput() {
    const t = this.ui.canvas;
    let e = !1;
    const n = () => this.viewer.audio.resume();
    this.shadow.addEventListener("pointerdown", n), this.shadow.addEventListener("keydown", n), t.addEventListener("pointerdown", (r) => {
      e = !0, t.setPointerCapture(r.pointerId);
    });
    const s = (r) => {
      e = !1, t.hasPointerCapture(r.pointerId) && t.releasePointerCapture(r.pointerId);
    };
    t.addEventListener("pointerup", s), t.addEventListener("pointercancel", s), t.addEventListener("pointermove", (r) => {
      if (!e) return;
      const a = r.movementX * 5e-3, o = r.movementY * 5e-3;
      this.viewer.rig.mode === "free" ? this.viewer.rig.lookFree(a, o) : this.viewer.rig.orbit(a, o);
    }), t.addEventListener(
      "wheel",
      (r) => {
        r.preventDefault(), this.viewer.rig.zoom(r.deltaY * 12e-4);
      },
      { passive: !1 }
    ), this.ui.play.addEventListener("click", () => this.toggle()), this.ui.esp.addEventListener("click", () => this.setEsp(!this.options.esp)), this.ui.scrubber.addEventListener("input", () => {
      this.replay && this.seek(Number(this.ui.scrubber.value) / 1e3 * this.replay.duration);
    }), this.ui.speed.addEventListener("change", () => this.setSpeed(Number(this.ui.speed.value))), this.ui.brightness.addEventListener(
      "input",
      () => this.viewer.setBrightness(Number(this.ui.brightness.value))
    ), this.ui.volume.addEventListener("input", () => this.setVolume(Number(this.ui.volume.value))), this.ui.mute.addEventListener("click", () => {
      this.viewer.audio.volume > 0 ? (this.mutedFrom = this.viewer.audio.volume, this.setVolume(0)) : this.setVolume(this.mutedFrom);
    }), this.ui.mode.addEventListener("change", () => this.setMode(this.ui.mode.value)), this.ui.follow.addEventListener("change", () => this.follow(Number(this.ui.follow.value))), window.addEventListener("keydown", this.onKeyDown), window.addEventListener("keyup", this.onKeyUp);
  }
  buildDom() {
    const t = document.createElement("canvas"), e = Ft("canvas", "esp"), n = Ft("div", "whiteout");
    n.hidden = !1;
    const s = Ft("div"), r = Ft("div", "progress");
    r.append(s);
    const a = Ft("h2");
    a.textContent = "Loading";
    const o = Ft("div", "panel");
    o.append(a, r);
    const l = Ft("div", "overlay");
    l.hidden = !0, l.append(o);
    const c = Ft("p", "error-text"), h = Ft("h2");
    h.textContent = "Could not play this demo";
    const u = Ft("div", "panel");
    u.append(h, c);
    const f = Ft("div", "overlay");
    f.hidden = !0, f.append(u);
    const p = Ft("div", "match-map");
    p.textContent = "—";
    const g = Ft("div", "match-server"), v = Ft("div"), m = Ft("div", "section-title");
    m.textContent = "Recent kills", m.hidden = !0;
    const d = Ft("div"), T = Ft("aside", "sidebar");
    T.hidden = !0, T.append(p, g, v, m, d);
    const E = Ft("div", "banner"), y = Ft("div", "hud");
    y.append(E);
    const A = Ft("button", "icon-button");
    A.type = "button", A.textContent = "▶", A.title = "Play / pause";
    const b = Ft("button", "icon-button esp-toggle");
    b.type = "button", b.textContent = "ESP", b.title = "Toggle ESP overlay (X)", b.setAttribute("aria-pressed", "true");
    const R = Ft("span", "time");
    R.textContent = "0:00";
    const P = Ft("span", "time");
    P.textContent = "0:00";
    const _ = Ft("input", "scrubber");
    _.type = "range", _.min = "0", _.max = "1000", _.value = "0";
    const S = $a(["0.25", "0.5", "1", "2", "4", "8"], String(this.options.speed), ($) => `${$}×`), L = $a(
      ["third-person", "eye", "free"],
      this.options.mode,
      ($) => $ === "third-person" ? "Third person" : $ === "eye" ? "Player eyes" : "Free camera"
    ), O = document.createElement("select"), F = Ft("input", "brightness");
    F.type = "range", F.min = "0.5", F.max = "3", F.step = "0.1", F.value = String(this.options.brightness), F.title = "Brightness";
    const H = Ft("button", "icon-button");
    H.type = "button", H.textContent = this.options.volume > 0 ? "🔊" : "🔇", H.title = "Mute / unmute";
    const X = Ft("input", "brightness");
    X.type = "range", X.min = "0", X.max = "1", X.step = "0.05", X.value = String(this.options.volume), X.title = "Volume";
    const k = Ft("footer", "controls");
    return k.hidden = !0, k.append(
      A,
      b,
      R,
      _,
      P,
      H,
      X,
      Zi("Speed", S, !0),
      Zi("Light", F, !0),
      Zi("View", L, !1),
      Zi("Follow", O, !0)
    ), this.shadow.append(t, e, n, T, y, k, l, f), {
      canvas: t,
      espCanvas: e,
      whiteout: n,
      loading: l,
      loadingBar: s,
      loadingStage: a,
      error: f,
      errorText: c,
      sidebar: T,
      matchMap: p,
      matchServer: g,
      roster: v,
      feedTitle: m,
      feed: d,
      banner: E,
      controls: k,
      play: A,
      esp: b,
      time: R,
      duration: P,
      scrubber: _,
      speed: S,
      brightness: F,
      mute: H,
      volume: X,
      mode: L,
      follow: O
    };
  }
}
function Ft(i, t = "") {
  const e = document.createElement(i);
  return t && (e.className = t), e;
}
function $a(i, t, e) {
  const n = document.createElement("select");
  for (const s of i) {
    const r = document.createElement("option");
    r.value = s, r.textContent = e(s), s === t && (r.selected = !0), n.append(r);
  }
  return n;
}
function Zi(i, t, e) {
  const n = Ft("label", "control" + (e ? " optional" : ""));
  return n.append(i, t), n;
}
function Ka(i) {
  const t = Math.max(0, Math.floor(i));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
function Lm(i, t = {}) {
  const e = typeof i == "string" ? document.querySelector(i) : i;
  if (!e)
    throw new Error(`createCsViewer: no element matches ${JSON.stringify(i)}`);
  return new Ro(e, t);
}
function Im(i = document) {
  const t = [];
  for (const e of i.querySelectorAll("[data-cs-viewer]")) {
    if (e.shadowRoot) continue;
    const n = e.dataset;
    t.push(
      new Ro(e, {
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
  Ro as CsViewer,
  Im as autoMount,
  Lm as createCsViewer
};
