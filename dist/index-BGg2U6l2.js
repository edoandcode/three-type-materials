import { g as yr } from "./index-BPVymOsP.js";
function br(c, e) {
  for (var r = 0; r < e.length; r++) {
    const t = e[r];
    if (typeof t != "string" && !Array.isArray(t)) {
      for (const h in t)
        if (h !== "default" && !(h in c)) {
          const u = Object.getOwnPropertyDescriptor(t, h);
          u && Object.defineProperty(c, h, u.get ? u : {
            enumerable: !0,
            get: () => t[h]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(c, Symbol.toStringTag, { value: "Module" }));
}
var Y = { exports: {} }, tr;
function wr() {
  return tr || (tr = 1, (function(c) {
    var e = /\n/, r = `
`, t = /\s/;
    c.exports = function(l, s) {
      var i = c.exports.lines(l, s);
      return i.map(function(p) {
        return l.substring(p.start, p.end);
      }).join(`
`);
    }, c.exports.lines = function(s, i) {
      if (i = i || {}, i.width === 0 && i.mode !== "nowrap")
        return [];
      s = s || "";
      var p = typeof i.width == "number" ? i.width : Number.MAX_VALUE, b = Math.max(0, i.start || 0), A = typeof i.end == "number" ? i.end : s.length, _ = i.mode, d = i.measure || v;
      return _ === "pre" ? o(d, s, b, A, p) : n(d, s, b, A, p, _);
    };
    function h(l, s, i, p) {
      var b = l.indexOf(s, i);
      return b === -1 || b > p ? p : b;
    }
    function u(l) {
      return t.test(l);
    }
    function o(l, s, i, p, b) {
      for (var A = [], _ = i, d = i; d < p && d < s.length; d++) {
        var B = s.charAt(d), w = e.test(B);
        if (w || d === p - 1) {
          var y = w ? d : d + 1, T = l(s, _, y, b);
          A.push(T), _ = d + 1;
        }
      }
      return A;
    }
    function n(l, s, i, p, b, A) {
      var _ = [], d = b;
      for (A === "nowrap" && (d = Number.MAX_VALUE); i < p && i < s.length; ) {
        for (var B = h(s, r, i, p); i < B && u(s.charAt(i)); )
          i++;
        var w = l(s, i, B, d), y = i + (w.end - w.start), T = y + r.length;
        if (y < B) {
          for (; y > i && !u(s.charAt(y)); )
            y--;
          if (y === i)
            T > i + r.length && T--, y = T;
          else
            for (T = y; y > i && u(s.charAt(y - r.length)); )
              y--;
        }
        if (y >= i) {
          var a = l(s, i, y, d);
          _.push(a);
        }
        i = T;
      }
      return _;
    }
    function v(l, s, i, p) {
      var b = Math.min(p, i - s);
      return {
        start: s,
        end: s + b
      };
    }
  })(Y)), Y.exports;
}
var V, nr;
function Ar() {
  if (nr) return V;
  nr = 1, V = e;
  var c = Object.prototype.hasOwnProperty;
  function e() {
    for (var r = {}, t = 0; t < arguments.length; t++) {
      var h = arguments[t];
      for (var u in h)
        c.call(h, u) && (r[u] = h[u]);
    }
    return r;
  }
  return V;
}
var Q, ar;
function _r() {
  return ar || (ar = 1, Q = function(e, r) {
    return typeof e == "number" ? e : typeof r == "number" ? r : 0;
  }), Q;
}
var K, ir;
function xr() {
  if (ir) return K;
  ir = 1;
  var c = wr(), e = Ar(), r = _r(), t = ["x", "e", "a", "o", "n", "s", "r", "c", "u", "m", "v", "w", "z"], h = ["m", "w"], u = ["H", "I", "N", "E", "F", "K", "L", "T", "U", "V", "W", "X", "Y", "Z"], o = 9, n = 32, v = 0, l = 1, s = 2;
  K = function(f) {
    return new i(f);
  };
  function i(a) {
    this.glyphs = [], this._measure = this.computeMetrics.bind(this), this.update(a);
  }
  i.prototype.update = function(a) {
    if (a = e({
      measure: this._measure
    }, a), this._opt = a, this._opt.tabSize = r(this._opt.tabSize, 4), !a.font)
      throw new Error("must provide a valid bitmap font");
    var f = this.glyphs, g = a.text || "", m = a.font;
    this._setupSpaceGlyphs(m);
    var S = c.lines(g, a), E = a.width || 0;
    f.length = 0;
    var I = S.reduce(function(N, U) {
      return Math.max(N, U.width, E);
    }, 0), q = 0, H = 0, x = r(a.lineHeight, m.common.lineHeight), G = m.common.base, R = x - G, P = a.letterSpacing || 0, k = x * S.length - R, M = y(this._opt.align);
    H -= k, this._width = I, this._height = k, this._descender = x - G, this._baseline = G, this._xHeight = _(m), this._capHeight = B(m), this._lineHeight = x, this._ascender = x - R - this._xHeight;
    var C = this;
    S.forEach(function(N, U) {
      for (var dr = N.start, mr = N.end, er = N.width, D, L = dr; L < mr; L++) {
        var gr = g.charCodeAt(L), W = C.getGlyph(m, gr);
        if (W) {
          D && (q += w(m, D.id, W.id));
          var X = q;
          M === l ? X += (I - er) / 2 : M === s && (X += I - er), f.push({
            position: [X, H],
            data: W,
            index: L,
            line: U
          }), q += W.xadvance + P, D = W;
        }
      }
      H += x, q = 0;
    }), this._linesTotal = S.length;
  }, i.prototype._setupSpaceGlyphs = function(a) {
    if (this._fallbackSpaceGlyph = null, this._fallbackTabGlyph = null, !(!a.chars || a.chars.length === 0)) {
      var f = A(a, n) || d(a) || a.chars[0], g = this._opt.tabSize * f.xadvance;
      this._fallbackSpaceGlyph = f, this._fallbackTabGlyph = e(f, {
        x: 0,
        y: 0,
        xadvance: g,
        id: o,
        xoffset: 0,
        yoffset: 0,
        width: 0,
        height: 0
      });
    }
  }, i.prototype.getGlyph = function(a, f) {
    var g = A(a, f);
    return g || (f === o ? this._fallbackTabGlyph : f === n ? this._fallbackSpaceGlyph : null);
  }, i.prototype.computeMetrics = function(a, f, g, m) {
    var S = this._opt.letterSpacing || 0, E = this._opt.font, I = 0, q = 0, H = 0, x, G;
    if (!E.chars || E.chars.length === 0)
      return {
        start: f,
        end: f,
        width: 0
      };
    g = Math.min(a.length, g);
    for (var R = f; R < g; R++) {
      var P = a.charCodeAt(R), x = this.getGlyph(E, P);
      if (x) {
        x.xoffset;
        var k = G ? w(E, G.id, x.id) : 0;
        I += k;
        var M = I + x.xadvance + S, C = I + x.width;
        if (C >= m || M >= m)
          break;
        I = M, q = C, G = x;
      }
      H++;
    }
    return G && (q += G.xoffset), {
      start: f,
      end: f + H,
      width: q
    };
  }, [
    "width",
    "height",
    "descender",
    "ascender",
    "xHeight",
    "baseline",
    "capHeight",
    "lineHeight"
  ].forEach(p);
  function p(a) {
    Object.defineProperty(i.prototype, a, {
      get: b(a),
      configurable: !0
    });
  }
  function b(a) {
    return new Function([
      "return function " + a + "() {",
      "  return this._" + a,
      "}"
    ].join(`
`))();
  }
  function A(a, f) {
    if (!a.chars || a.chars.length === 0)
      return null;
    var g = T(a.chars, f);
    return g >= 0 ? a.chars[g] : null;
  }
  function _(a) {
    for (var f = 0; f < t.length; f++) {
      var g = t[f].charCodeAt(0), m = T(a.chars, g);
      if (m >= 0)
        return a.chars[m].height;
    }
    return 0;
  }
  function d(a) {
    for (var f = 0; f < h.length; f++) {
      var g = h[f].charCodeAt(0), m = T(a.chars, g);
      if (m >= 0)
        return a.chars[m];
    }
    return 0;
  }
  function B(a) {
    for (var f = 0; f < u.length; f++) {
      var g = u[f].charCodeAt(0), m = T(a.chars, g);
      if (m >= 0)
        return a.chars[m].height;
    }
    return 0;
  }
  function w(a, f, g) {
    if (!a.kernings || a.kernings.length === 0)
      return 0;
    for (var m = a.kernings, S = 0; S < m.length; S++) {
      var E = m[S];
      if (E.first === f && E.second === g)
        return E.amount;
    }
    return 0;
  }
  function y(a) {
    return a === "center" ? l : a === "right" ? s : v;
  }
  function T(a, f, g) {
    g = g || 0;
    for (var m = g; m < a.length; m++)
      if (a[m].id === f)
        return m;
    return -1;
  }
  return K;
}
var z = { exports: {} }, ur;
function Br() {
  return ur || (ur = 1, typeof Object.create == "function" ? z.exports = function(e, r) {
    r && (e.super_ = r, e.prototype = Object.create(r.prototype, {
      constructor: {
        value: e,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }
    }));
  } : z.exports = function(e, r) {
    if (r) {
      e.super_ = r;
      var t = function() {
      };
      t.prototype = r.prototype, e.prototype = new t(), e.prototype.constructor = e;
    }
  }), z.exports;
}
var j, sr;
function Tr() {
  return sr || (sr = 1, j = function(c) {
    switch (c) {
      case "int8":
        return Int8Array;
      case "int16":
        return Int16Array;
      case "int32":
        return Int32Array;
      case "uint8":
        return Uint8Array;
      case "uint16":
        return Uint16Array;
      case "uint32":
        return Uint32Array;
      case "float32":
        return Float32Array;
      case "float64":
        return Float64Array;
      case "array":
        return Array;
      case "uint8_clamped":
        return Uint8ClampedArray;
    }
  }), j;
}
var Z, or;
function Sr() {
  if (or) return Z;
  or = 1;
  var c = Object.prototype.toString;
  Z = e;
  function e(r) {
    return r.BYTES_PER_ELEMENT && c.call(r.buffer) === "[object ArrayBuffer]" || Array.isArray(r);
  }
  return Z;
}
var $, fr;
function Er() {
  if (fr) return $;
  fr = 1, $ = function(r) {
    return r != null && (c(r) || e(r) || !!r._isBuffer);
  };
  function c(r) {
    return !!r.constructor && typeof r.constructor.isBuffer == "function" && r.constructor.isBuffer(r);
  }
  function e(r) {
    return typeof r.readFloatLE == "function" && typeof r.slice == "function" && c(r.slice(0, 0));
  }
  return $;
}
var J, hr;
function Gr() {
  if (hr) return J;
  hr = 1;
  var c = Tr(), e = Sr(), r = Er(), t = [0, 2, 3], h = [2, 1, 3];
  return J = function(o, n) {
    (!o || !(e(o) || r(o))) && (n = o || {}, o = null), typeof n == "number" ? n = { count: n } : n = n || {};
    for (var v = typeof n.type == "string" ? n.type : "uint16", l = typeof n.count == "number" ? n.count : 1, s = n.start || 0, i = n.clockwise !== !1 ? t : h, p = i[0], b = i[1], A = i[2], _ = l * 6, d = o || new (c(v))(_), B = 0, w = 0; B < _; B += 6, w += 4) {
      var y = B + s;
      d[y + 0] = w + 0, d[y + 1] = w + 1, d[y + 2] = w + 2, d[y + 3] = w + p, d[y + 4] = w + b, d[y + 5] = w + A;
    }
    return d;
  }, J;
}
var O = {}, cr;
function Ir() {
  return cr || (cr = 1, O.pages = function(e) {
    var r = new Float32Array(e.length * 4 * 1), t = 0;
    return e.forEach(function(h) {
      var u = h.data.page || 0;
      r[t++] = u, r[t++] = u, r[t++] = u, r[t++] = u;
    }), r;
  }, O.uvs = function(e, r, t, h) {
    var u = new Float32Array(e.length * 4 * 2), o = 0;
    return e.forEach(function(n) {
      var v = n.data, l = v.x + v.width, s = v.y + v.height, i = v.x / r, p = v.y / t, b = l / r, A = s / t;
      h && (p = (t - v.y) / t, A = (t - s) / t), u[o++] = i, u[o++] = p, u[o++] = i, u[o++] = A, u[o++] = b, u[o++] = A, u[o++] = b, u[o++] = p;
    }), u;
  }, O.positions = function(e) {
    var r = new Float32Array(e.length * 4 * 2), t = 0;
    return e.forEach(function(h) {
      var u = h.data, o = h.position[0] + u.xoffset, n = h.position[1] + u.yoffset, v = u.width, l = u.height;
      r[t++] = o, r[t++] = n, r[t++] = o, r[t++] = n + l, r[t++] = o + v, r[t++] = n + l, r[t++] = o + v, r[t++] = n;
    }), r;
  }), O;
}
var F = {}, vr;
function qr() {
  if (vr) return F;
  vr = 1;
  var c = 2, e = { min: [0, 0], max: [0, 0] };
  function r(t) {
    var h = t.length / c;
    e.min[0] = t[0], e.min[1] = t[1], e.max[0] = t[0], e.max[1] = t[1];
    for (var u = 0; u < h; u++) {
      var o = t[u * c + 0], n = t[u * c + 1];
      e.min[0] = Math.min(o, e.min[0]), e.min[1] = Math.min(n, e.min[1]), e.max[0] = Math.max(o, e.max[0]), e.max[1] = Math.max(n, e.max[1]);
    }
  }
  return F.computeBox = function(t, h) {
    r(t), h.min.set(e.min[0], e.min[1], 0), h.max.set(e.max[0], e.max[1], 0);
  }, F.computeSphere = function(t, h) {
    r(t);
    var u = e.min[0], o = e.min[1], n = e.max[0], v = e.max[1], l = n - u, s = v - o, i = Math.sqrt(l * l + s * s);
    h.center.set(u + l / 2, o + s / 2, 0), h.radius = i / 2;
  }, F;
}
var rr, lr;
function Hr() {
  if (lr) return rr;
  lr = 1;
  var c = xr(), e = Br(), r = Gr(), t = Ir(), h = qr(), u = THREE.BufferGeometry;
  rr = function(v) {
    return new o(v);
  };
  function o(n) {
    var v = Reflect.construct(u, [], o);
    return typeof n == "string" && (n = { text: n }), v._opt = Object.assign({}, n), n && v.update(n), v;
  }
  return e(o, u), o.prototype.update = function(n) {
    if (typeof n == "string" && (n = { text: n }), n = Object.assign({}, this._opt, n), !n.font)
      throw new TypeError("must specify a { font } in options");
    this.layout = c(n);
    var v = n.flipY !== !1, l = n.font, s = l.common.scaleW, i = l.common.scaleH, p = this.layout.glyphs.filter(function(B) {
      var w = B.data;
      return w.width * w.height > 0;
    });
    this.visibleGlyphs = p;
    var b = t.positions(p), A = t.uvs(p, s, i, v), _ = r([], {
      clockwise: !0,
      type: "uint16",
      count: p.length
    });
    if (this.setIndex(_), this.setAttribute("position", new THREE.BufferAttribute(b, 2)), this.setAttribute("uv", new THREE.BufferAttribute(A, 2)), !n.multipage && "page" in this.attributes)
      this.removeAttribute("page");
    else if (n.multipage) {
      var d = t.pages(p);
      this.setAttribute("page", new THREE.BufferAttribute(d, 1));
    }
  }, o.prototype.computeBoundingSphere = function() {
    this.boundingSphere === null && (this.boundingSphere = new THREE.Sphere());
    var n = this.attributes.position.array, v = this.attributes.position.itemSize;
    if (!n || !v || n.length < 2) {
      this.boundingSphere.radius = 0, this.boundingSphere.center.set(0, 0, 0);
      return;
    }
    h.computeSphere(n, this.boundingSphere), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.');
  }, o.prototype.computeBoundingBox = function() {
    this.boundingBox === null && (this.boundingBox = new THREE.Box3());
    var n = this.boundingBox, v = this.attributes.position.array, l = this.attributes.position.itemSize;
    if (!v || !l || v.length < 2) {
      n.makeEmpty();
      return;
    }
    h.computeBox(v, n);
  }, rr;
}
var pr = Hr();
const Rr = /* @__PURE__ */ yr(pr), Nr = /* @__PURE__ */ br({
  __proto__: null,
  default: Rr
}, [pr]);
export {
  Nr as i
};
//# sourceMappingURL=index-BGg2U6l2.js.map
