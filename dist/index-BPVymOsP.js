import B from "load-bmfont";
import * as r from "three";
function k(h) {
  return h && h.__esModule && Object.prototype.hasOwnProperty.call(h, "default") ? h.default : h;
}
var S, b;
function D() {
  if (b) return S;
  b = 1;
  var h = Object.getOwnPropertySymbols, s = Object.prototype.hasOwnProperty, t = Object.prototype.propertyIsEnumerable;
  function e(n) {
    if (n == null)
      throw new TypeError("Object.assign cannot be called with null or undefined");
    return Object(n);
  }
  function a() {
    try {
      if (!Object.assign)
        return !1;
      var n = new String("abc");
      if (n[5] = "de", Object.getOwnPropertyNames(n)[0] === "5")
        return !1;
      for (var o = {}, p = 0; p < 10; p++)
        o["_" + String.fromCharCode(p)] = p;
      var c = Object.getOwnPropertyNames(o).map(function(l) {
        return o[l];
      });
      if (c.join("") !== "0123456789")
        return !1;
      var u = {};
      return "abcdefghijklmnopqrst".split("").forEach(function(l) {
        u[l] = l;
      }), Object.keys(Object.assign({}, u)).join("") === "abcdefghijklmnopqrst";
    } catch {
      return !1;
    }
  }
  return S = a() ? Object.assign : function(n, o) {
    for (var p, c = e(n), u, l = 1; l < arguments.length; l++) {
      p = Object(arguments[l]);
      for (var y in p)
        s.call(p, y) && (c[y] = p[y]);
      if (h) {
        u = h(p);
        for (var v = 0; v < u.length; v++)
          t.call(p, u[v]) && (c[u[v]] = p[u[v]]);
      }
    }
    return c;
  }, S;
}
var _, T;
function O() {
  if (T) return _;
  T = 1;
  var h = D();
  return _ = function(t) {
    t = t || {};
    var e = typeof t.opacity == "number" ? t.opacity : 1, a = typeof t.alphaTest == "number" ? t.alphaTest : 1e-4, n = t.precision || "highp", o = t.color, p = t.map, c = typeof t.negate == "boolean" ? t.negate : !0;
    return delete t.map, delete t.color, delete t.precision, delete t.opacity, delete t.negate, h({
      uniforms: {
        opacity: { type: "f", value: e },
        map: { type: "t", value: p || new THREE.Texture() },
        color: { type: "c", value: new THREE.Color(o) }
      },
      vertexShader: [
        "attribute vec2 uv;",
        "attribute vec4 position;",
        "uniform mat4 projectionMatrix;",
        "uniform mat4 modelViewMatrix;",
        "varying vec2 vUv;",
        "void main() {",
        "vUv = uv;",
        "gl_Position = projectionMatrix * modelViewMatrix * position;",
        "}"
      ].join(`
`),
      fragmentShader: [
        "#ifdef GL_OES_standard_derivatives",
        "#extension GL_OES_standard_derivatives : enable",
        "#endif",
        "precision " + n + " float;",
        "uniform float opacity;",
        "uniform vec3 color;",
        "uniform sampler2D map;",
        "varying vec2 vUv;",
        "float median(float r, float g, float b) {",
        "  return max(min(r, g), min(max(r, g), b));",
        "}",
        "void main() {",
        "  vec3 sample = " + (c ? "1.0 - " : "") + "texture2D(map, vUv).rgb;",
        "  float sigDist = median(sample.r, sample.g, sample.b) - 0.5;",
        "  float alpha = clamp(sigDist/fwidth(sigDist) + 0.5, 0.0, 1.0);",
        "  gl_FragColor = vec4(color.xyz, alpha * opacity);",
        a === 0 ? "" : "  if (gl_FragColor.a < " + a + ") discard;",
        "}"
      ].join(`
`)
    }, t);
  }, _;
}
var U = O();
const A = /* @__PURE__ */ k(U), M = (h) => h.replace(/^\s*#version\s+300\s+es\s*\r?\n/, "");
class i {
  options;
  fnt;
  png;
  GLSLversion;
  text;
  color;
  background;
  transform;
  axisHelper;
  time;
  uniforms;
  materialOptions;
  vShader;
  fShader;
  renderTargets;
  material;
  glyphs;
  useMap;
  useAlphaMap;
  alphaSpace;
  alphaIntensity;
  useBumpMap;
  bumpSpace;
  bumpIntensity;
  useDisplacementMap;
  displacementSpace;
  displacementIntensity;
  useEmissiveMap;
  emissiveColor;
  emissiveBackground;
  useSpecularMap;
  specularColorIntensity;
  specularBackgroundIntensity;
  useMetalnessMap;
  metalnessSpace;
  metalnessIntensity;
  useRoughnessMap;
  roughnessSpace;
  roughnessIntensity;
  constructor(s) {
    this.options = s || {}, this.fnt = this.options.fnt ? this.options.fnt : (function() {
      throw new Error(
        "fnt is not defined in options. It must be a url to a .fnt file."
      );
    })(), this.png = this.options.png ? this.options.png : (function() {
      throw new Error(
        "png is not defined in options. It must be a url to a .png file."
      );
    })(), this.GLSLversion = this.options.GLSLversion || "#version 300 es", this.text = this.options.text ? this.options.text : "TYPE", this.color = this.options.color || 0, this.background = this.options.background || 16777215, this.transform = {
      scale: new r.Vector2(1, 1),
      translate: new r.Vector3(0, 0, 0),
      rotate: new r.Vector3(0, 0, 0),
      ...this.options.transform
    }, this.axisHelper = this.options.axisHelper !== void 0 ? this.options.axisHelper : !1, this.time = 0, this.uniforms = {
      ...this.uniforms,
      uTime: new r.Uniform(this.time),
      uRepeat: new r.Uniform(
        this.options.uniforms && this.options.uniforms.uRepeat ? this.options.uniforms.uRepeat : new r.Vector2(1, 1)
      ),
      uTimeXY: new r.Uniform(
        this.options.uniforms && this.options.uniforms.uTimeXY ? this.options.uniforms.uTimeXY : new r.Vector2(1, 0)
      )
    }, this.materialOptions = {
      side: r.FrontSide,
      ...this.options.materialOptions
    };
    let t = [];
    Object.defineProperty(this, "renderTargets", {
      get() {
        return t;
      },
      set(e) {
        if (e.length !== 3)
          throw new Error(
            "The renderTarget array must contain [renderTarget, scene, camera]"
          );
        const a = [...t];
        a.push({
          rt: e[0],
          rtScene: e[1],
          rtCamera: e[2]
        }), t = a;
      }
    }), this.vShader = this.options.MyVertexShader || `#version 300 es
            in vec2 uv;
            in vec4 position;
            uniform mat4 projectionMatrix;
            uniform mat4 modelViewMatrix;
            out vec2 vUv;
            void main() {
                vUv = uv;
                gl_Position = projectionMatrix * modelViewMatrix * position;
            }
        `, this.fShader = this.options.MyFragmentShader || `#version 300 es
            #ifdef GL_OES_standard_derivatives
            #extension GL_OES_standard_derivatives : enable
            #endif
            precision highp float;
            uniform float opacity;
            uniform vec3 color;
            uniform sampler2D map;
            in vec2 vUv;
            out vec4 myOutputColor;
            float median(float r, float g, float b) {
                return max(min(r, g), min(max(r, g), b));
            }
            void main() {
                vec3 s = texture(map, vUv).rgb;
                float sigDist = median(s.r, s.g, s.b) - 0.5;
                float alpha = clamp(sigDist/fwidth(sigDist) + 0.5, 0.0, 1.0);
                myOutputColor = vec4(color.xyz, alpha * opacity);
                if (myOutputColor.a < 0.0001) discard;
            }
        `;
  }
  update(s) {
    this.time = s, this.material && (this.material.uniforms && (this.material.uniforms.uTime.value = this.time), this.material.userData.uniforms && (this.material.userData.uniforms.uTime.value = this.time));
  }
  getGlyphs() {
    return new Promise((s, t) => {
      B(this.fnt, (e, a) => {
        this.glyphs = a, s(this.glyphs);
      });
    });
  }
  getTexture() {
    return new Promise((s, t) => {
      new r.TextureLoader().load(this.png, (a) => {
        s(a);
      });
    });
  }
  async getTextGeometry(s) {
    const t = await this.getGlyphs();
    return new Promise((e, a) => {
      Object.assign(globalThis, { THREE: r }), import("./index-BGg2U6l2.js").then((n) => n.i).then(({ default: n }) => {
        const o = n({
          font: t,
          text: s || this.text
        });
        e(o);
      }).catch(a);
    });
  }
  async getTextMaterial(s) {
    const t = await this.getTexture();
    return new Promise((e, a) => {
      Object.assign(globalThis, { THREE: r });
      const n = new r.RawShaderMaterial(
        A({
          map: t,
          side: r.DoubleSide,
          transparent: !0,
          negate: !1,
          color: s || this.color
        })
      );
      this.GLSLversion === "#version 300 es" && (n.glslVersion = r.GLSL3, n.onBeforeCompile = (o) => {
        o.vertexShader = M(this.vShader), o.fragmentShader = M(this.fShader);
      }), e(n);
    });
  }
  async getMesh(s, t, e = {}) {
    const a = s || this.text, n = t || this.color, o = {
      scale: this.transform.scale,
      translate: this.transform.translate,
      rotate: this.transform.rotate,
      ...e
    }, p = await this.getTextGeometry(a), c = await this.getTextMaterial(n), u = new r.Mesh(p, c);
    u.scale.set(o.scale.x, o.scale.y, 1), u.rotation.set(
      Math.PI + o.rotate.x,
      0 + o.rotate.y,
      Math.PI * 2 + o.rotate.z
    );
    const l = new r.Box3();
    return l.setFromObject(u), u.position.x = -l.max.x / 2 - l.min.x / 2 + o.translate.x, u.position.y = -l.max.y / 2 - l.min.y / 2 + o.translate.y, u.position.z = o.translate.z, u;
  }
  async getRenderTarget(s = {}) {
    const t = s.text || this.text, e = s.color || this.color, a = s.transform || this.transform, n = s.background || this.background, o = s.axisHelper || this.axisHelper, p = new r.WebGLRenderTarget(
      window.innerWidth,
      window.innerHeight
    ), c = new r.PerspectiveCamera(45, 1, 0.1, 3e3);
    c.position.z = s.zoom || 200;
    const u = new r.Scene();
    u.background = new r.Color(n), o && u.add(new r.AxisHelper(100));
    const l = await this.getMesh(t, e, a);
    return u.add(l), [p, u, c];
  }
  async createMaterial(s = {}) {
    const [t, e, a] = await this.getRenderTarget({
      text: this.text,
      color: this.color,
      background: this.background,
      transform: this.transform,
      axisHelper: this.axisHelper
    }), n = new r.ShaderMaterial({
      vertexShader: M(this.vShader),
      fragmentShader: M(this.fShader),
      ...this.GLSLversion === "#version 300 es" ? { glslVersion: r.GLSL3 } : {},
      uniforms: {
        ...this.uniforms,
        uTexture: new r.Uniform(t.texture)
      },
      ...this.materialOptions
    });
    return n.userData.uniforms = this.uniforms, n.onBeforeCompile = (o, p) => {
      this.rtRender(p, t, e, a);
    }, n;
  }
  async getMaterial(s = {}) {
    return this.material = await this.createMaterial(s), this.material;
  }
  rtRender(s, t, e, a) {
    s.setRenderTarget(t), s.render(e, a), s.setRenderTarget(null);
  }
  /// Utils
  static mergeUniforms(...s) {
    return Object.assign({}, ...s);
  }
  static getIntensityColor(s, t = "rgb") {
    let e = Math.round(
      r.MathUtils.mapLinear(s, 0, 1, 0, 255)
    ).toString(16);
    const a = ~t.indexOf("r") ? e : "00", n = ~t.indexOf("g") ? e : "00", o = ~t.indexOf("b") ? e : "00";
    return `#${a + n + o}`;
  }
  static addHexColor(s, t) {
    s[0] === "#" && (s = s.substring(1)), t[0] === "#" && (t = t.substring(1));
    for (var e = (parseInt(s, 16) + parseInt(t, 16)).toString(16); e.length < 6; )
      e = "0" + e;
    return `#${e}`;
  }
}
const d = {
  map_fragment: `
        #ifdef USE_MAP
            vec2 dynamicMapUv = fract( vMapUv * uRepeat + vec2( uTime ) * uTimeXY );
            vec4 sampledDiffuseColor = texture2D( map, dynamicMapUv );
            #ifdef DECODE_VIDEO_TEXTURE
                sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
            #endif
            diffuseColor *= sampledDiffuseColor;
        #endif
    `,
  alphamap_fragment: `
        #ifdef USE_ALPHAMAP
            vec2 dynamicAlphaMapUv = fract( vAlphaMapUv * uRepeat + vec2( uTime ) * uTimeXY );
            diffuseColor.a *= texture2D( alphaMap, dynamicAlphaMapUv ).g;
        #endif
    `,
  emissivemap_fragment: `
        #ifdef USE_EMISSIVEMAP
            vec2 dynamicEmissiveMapUv = fract( vEmissiveMapUv * uRepeat + vec2( uTime ) * uTimeXY );
            vec4 emissiveColor = texture2D( emissiveMap, dynamicEmissiveMapUv );
            #ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
                emissiveColor = sRGBTransferEOTF( emissiveColor );
            #endif
            totalEmissiveRadiance *= emissiveColor.rgb;
        #endif
    `,
  specularmap_fragment: `
        float specularStrength;
        #ifdef USE_SPECULARMAP
            vec2 dynamicSpecularMapUv = fract( vSpecularMapUv * uRepeat + vec2( uTime ) * uTimeXY );
            vec4 texelSpecular = texture2D( specularMap, dynamicSpecularMapUv );
            specularStrength = texelSpecular.r;
        #else
            specularStrength = 1.0;
        #endif
    `,
  bumpmap_pars_fragment: `
        #ifdef USE_BUMPMAP
            uniform sampler2D bumpMap;
            uniform float bumpScale;
            // Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
            // http://api.unrealengine.com/attachments/Engine/Rendering/LightingAndShadows/BumpMappingWithoutTangentSpace/mm_sfgrad_bump.pdf
            // Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)
            
            vec2 dHdxy_fwd() {
                vec2 dynamicBumpMapUv = fract( vBumpMapUv * uRepeat + vec2( uTime ) * uTimeXY );
                vec2 dSTdx = dFdx( dynamicBumpMapUv );
                vec2 dSTdy = dFdy( dynamicBumpMapUv );
                float Hll = bumpScale * texture2D( bumpMap, dynamicBumpMapUv ).x;
                float dBx = bumpScale * texture2D( bumpMap, dynamicBumpMapUv + dSTdx ).x - Hll;
                float dBy = bumpScale * texture2D( bumpMap, dynamicBumpMapUv + dSTdy ).x - Hll;
                return vec2( dBx, dBy );
            }
            vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy ) {
                // Workaround for Adreno 3XX dFd*( vec3 ) bug. See #9988
                vec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );
                vec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );
                vec3 vN = surf_norm;		// normalized
                vec3 R1 = cross( vSigmaY, vN );
                vec3 R2 = cross( vN, vSigmaX );
                float fDet = dot( vSigmaX, R1 );
                fDet *= ( float( gl_FrontFacing ) * 2.0 - 1.0 );
                vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
                return normalize( abs( fDet ) * surf_norm - vGrad );
            }
        #endif
    `,
  displacementmap_vertex: `
        #ifdef USE_DISPLACEMENTMAP
            vec2 dynamicDisplacementMapUv = fract( vDisplacementMapUv * uRepeat + vec2( uTime ) * uTimeXY );
            transformed += normalize( objectNormal ) * ( texture2D( displacementMap, dynamicDisplacementMapUv ).x * displacementScale + displacementBias );
        #endif
    `,
  metalnessmap_fragment: `
        float metalnessFactor = metalness;
            #ifdef USE_METALNESSMAP
            vec2 dynamicMetalnessMapUv = fract( vMetalnessMapUv * uRepeat + vec2( uTime ) * uTimeXY );
            vec4 texelMetalness = texture2D( metalnessMap, dynamicMetalnessMapUv );
            // reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
            metalnessFactor = texelMetalness.b;
        #endif
    `,
  roughnessmap_fragment: `
        float roughnessFactor = roughness;
        #ifdef USE_ROUGHNESSMAP
            vec2 dynamicRoughnessMapUv = fract( vRoughnessMapUv * uRepeat + vec2( uTime ) * uTimeXY );
            vec4 texelRoughness = texture2D( roughnessMap, dynamicRoughnessMapUv );
            // reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
            roughnessFactor = texelRoughness.g;
        #endif
    `
}, L = {
  my_uv: `
        uniform float uTime;
        uniform vec2 uRepeat;
        uniform vec2 uTimeXY;
    `
};
function j(h) {
  const s = L.my_uv;
  let t = h.vertexShader.replace(
    "#include <common>",
    `#include <common>
${s}`
  ), e = h.fragmentShader.replace(
    "#include <common>",
    `#include <common>
${s}`
  );
  return e.includes(s) || (e = e.replace(
    "#include <uv_pars_fragment>",
    `#include <uv_pars_fragment>
${s}`
  )), { vertexShader: t, fragmentShader: e };
}
function g(h, s, t) {
  return h.replace(`#include <${s}>`, t);
}
function f(h) {
  let { vertexShader: s, fragmentShader: t } = j(h);
  return t = g(t, "map_fragment", d.map_fragment), t = g(t, "alphamap_fragment", d.alphamap_fragment), t = g(t, "emissivemap_fragment", d.emissivemap_fragment), t = g(t, "specularmap_fragment", d.specularmap_fragment), t = g(t, "bumpmap_pars_fragment", d.bumpmap_pars_fragment), t = g(t, "roughnessmap_fragment", d.roughnessmap_fragment), t = g(t, "metalnessmap_fragment", d.metalnessmap_fragment), s = g(s, "displacementmap_vertex", d.displacementmap_vertex), { vertexShader: s, fragmentShader: t };
}
const C = f(r.ShaderLib.basic), I = f(r.ShaderLib.lambert), x = f(r.ShaderLib.phong), R = f(r.ShaderLib.standard), w = f(r.ShaderLib.toon), E = f(r.ShaderLib.normal), m = {
  meshbasic_vert: C.vertexShader,
  meshbasic_frag: C.fragmentShader,
  meshlambert_vert: I.vertexShader,
  meshlambert_frag: I.fragmentShader,
  meshphong_vert: x.vertexShader,
  meshphong_frag: x.fragmentShader,
  meshstandard_vert: R.vertexShader,
  meshstandard_frag: R.fragmentShader,
  meshtoon_vert: w.vertexShader,
  meshtoon_frag: w.fragmentShader,
  normal_vert: E.vertexShader,
  normal_frag: E.fragmentShader
};
class V extends i {
  constructor(s) {
    super(s), this.uniforms = {
      ...this.uniforms
    }, this.materialOptions = {
      alphaTest: 1,
      // 1.0 for completly transparent background, if we want opacity backgrond accordingly with alphaColor property (grayscale) we can lower the alphaTest value. ISSUE: value lower than 1.0 causes some faces are still not transparent
      ...this.options.materialOptions
    }, this.useMap = this.options.useMap !== void 0 ? this.options.useMap : !0, this.useAlphaMap = this.options.useAlphaMap !== void 0 ? this.options.useAlphaMap : !1, this.alphaSpace = this.options.alphaSpace !== void 0 ? this.options.alphaSpace === "outer" || this.options.alphaSpace === "inner" ? this.options.alphaSpace === "outer" ? "outer" : "inner" : (function() {
      throw new Error('Valid values for alphaSpace are: "outer" for text holes the surface, either "inner" for text with transparent background.');
    })() : "outer", this.alphaIntensity = this.options.alphaIntensity !== void 0 ? this.options.alphaIntensity : 0;
  }
  async createMaterial(s = {}) {
    const t = new r.MeshBasicMaterial({
      ...this.materialOptions,
      ...s
    });
    if (this.useMap) {
      const e = await this.getMap_RT(), [a] = e;
      t.map = a.texture, this.renderTargets = e;
    }
    if (this.useAlphaMap) {
      const e = await this.getAlphaMap_RT(), [a] = e;
      t.alphaMap = a.texture, t.transparent = !0, this.renderTargets = e;
    }
    return t.userData.uniforms = this.uniforms, t.onBeforeCompile = (e, a) => {
      const { userData: { uniforms: n } } = t;
      e.uniforms = i.mergeUniforms(e.uniforms, n), e.vertexShader = m.meshbasic_vert, e.fragmentShader = m.meshbasic_frag, this.renderTargets.map(({ rt: o, rtScene: p, rtCamera: c }) => {
        this.rtRender(a, o, p, c);
      });
    }, t;
  }
  async getMap_RT() {
    const [s, t, e] = await this.getRenderTarget();
    return [s, t, e];
  }
  async getAlphaMap_RT() {
    const [s, t, e] = await this.getRenderTarget({
      color: this.alphaSpace === "outer" ? i.getIntensityColor(1) : i.getIntensityColor(this.alphaIntensity),
      background: this.alphaSpace === "outer" ? i.getIntensityColor(this.alphaIntensity) : i.getIntensityColor(1)
    });
    return [s, t, e];
  }
}
class H extends i {
  constructor(s) {
    super(s), this.uniforms = {
      ...this.uniforms
    }, this.materialOptions = {
      alphaTest: 1,
      // 1.0 for completly transparent background, if we want opacity backgrond accordingly with alphaColor property (grayscale) we can lower the alphaTest value. ISSUE: value lower than 1.0 causes some faces are still not transparent
      ...this.options.materialOptions
    }, this.useMap = this.options.useMap !== void 0 ? this.options.useMap : !0, this.useAlphaMap = this.options.useAlphaMap !== void 0 ? this.options.useAlphaMap : !1, this.alphaSpace = this.options.alphaSpace !== void 0 ? this.options.alphaSpace === "outer" || this.options.alphaSpace === "inner" ? this.options.alphaSpace : (function() {
      throw new Error('Valid values for alphaSpace are: "outer" for text holes the surface, either "inner" for text with transparent background.');
    })() : "outer", this.alphaIntensity = this.options.alphaIntensity !== void 0 ? this.options.alphaIntensity : 0, this.useEmissiveMap = this.options.useEmissiveMap !== void 0 ? this.options.useEmissiveMap : !1, this.emissiveColor = this.options.emissiveColor ? this.options.emissiveColor : this.useEmissiveMap ? this.color : new r.Color(0), this.emissiveBackground = this.options.emissiveBackground ? this.options.emissiveBackground : this.useEmissiveMap ? this.background : new r.Color(0), this.useSpecularMap = this.options.useSpecularMap !== void 0 ? this.options.useSpecularMap : !1, this.specularColorIntensity = this.options.specularColorIntensity !== void 0 ? this.options.specularColorIntensity : 0, this.specularBackgroundIntensity = this.options.specularBackgroundIntensity !== void 0 ? this.options.specularBackgroundIntensity : 1;
  }
  async createMaterial(s = {}) {
    const t = new r.MeshLambertMaterial({
      ...this.materialOptions,
      ...s
    });
    if (this.useMap) {
      const e = await this.getMap_RT(), [a] = e;
      t.map = a.texture, this.renderTargets = e;
    }
    if (this.useAlphaMap) {
      const e = await this.getAlphaMap_RT(), [a] = e;
      t.alphaMap = a.texture, t.transparent = !0, this.renderTargets = e;
    }
    if (this.useEmissiveMap) {
      const e = await this.getEmissiveMap_RT(), [a] = e;
      t.emissiveMap = a.texture, this.renderTargets = e;
    }
    if (this.useSpecularMap) {
      const e = await this.getSpecularMap_RT(), [a] = e;
      t.specularMap = a.texture, this.renderTargets = e;
    }
    return t.userData.uniforms = this.uniforms, t.onBeforeCompile = (e, a) => {
      const { userData: { uniforms: n } } = t;
      e.uniforms = i.mergeUniforms(e.uniforms, n), e.vertexShader = m.meshlambert_vert, e.fragmentShader = m.meshlambert_frag, this.renderTargets.map(({ rt: o, rtScene: p, rtCamera: c }) => {
        this.rtRender(a, o, p, c);
      });
    }, t;
  }
  async getMap_RT() {
    const [s, t, e] = await this.getRenderTarget();
    return [s, t, e];
  }
  async getAlphaMap_RT() {
    const [s, t, e] = await this.getRenderTarget({
      color: this.alphaSpace === "outer" ? i.getIntensityColor(1) : i.getIntensityColor(this.alphaIntensity),
      background: this.alphaSpace === "outer" ? i.getIntensityColor(this.alphaIntensity) : i.getIntensityColor(1)
    });
    return [s, t, e];
  }
  async getEmissiveMap_RT() {
    const s = this.emissiveColor, t = this.emissiveBackground, [e, a, n] = await this.getRenderTarget({
      color: s,
      background: t
    });
    return [e, a, n];
  }
  async getSpecularMap_RT() {
    const [s, t, e] = await this.getRenderTarget({
      color: i.getIntensityColor(this.specularColorIntensity),
      background: i.getIntensityColor(this.specularBackgroundIntensity)
    });
    return [s, t, e];
  }
}
class F extends i {
  constructor(s) {
    super(s), this.uniforms = {
      ...this.uniforms
    }, this.materialOptions = {
      alphaTest: 1,
      // 1.0 for completly transparent background, if we want opacity backgrond accordingly with alphaColor property (grayscale) we can lower the alphaTest value. ISSUE: value lower than 1.0 causes some faces are still not transparent
      ...this.options.materialOptions
    }, this.useMap = this.options.useMap !== void 0 ? this.options.useMap : !0, this.useAlphaMap = this.options.useAlphaMap !== void 0 ? this.options.useAlphaMap : !1, this.alphaSpace = this.options.alphaSpace !== void 0 ? this.options.alphaSpace === "outer" || this.options.alphaSpace === "inner" ? this.options.alphaSpace : (function() {
      throw new Error('Valid values for alphaSpace are: "outer" for text holes the surface, either "inner" for text with transparent background.');
    })() : "outer", this.alphaIntensity = this.options.alphaIntensity !== void 0 ? this.options.alphaIntensity : 0, this.useBumpMap = this.options.useBumpMap !== void 0 ? this.options.useBumpMap : !1, this.bumpSpace = this.options.bumpSpace !== void 0 ? this.options.bumpSpace === "outer" || this.options.bumpSpace === "inner" ? this.options.bumpSpace : (function() {
      throw new Error('Valid values for bumpSpace are: "outer" to alter the background perceived depth, either "inner" to alter the perceived depth of text.');
    })() : "inner", this.bumpIntensity = this.options.bumpIntensity !== void 0 && this.useBumpMap ? this.options.bumpIntensity : 1, this.useDisplacementMap = this.options.useDisplacementMap !== void 0 ? this.options.useDisplacementMap : !1, this.displacementSpace = this.options.displacementSpace !== void 0 ? this.options.displacementSpace === "outer" || this.options.displacementSpace === "inner" ? this.options.displacementSpace : (function() {
      throw new Error('Valid values for bumpSpace are: "outer" to alter the background perceived depth, either "inner" to alter the perceived depth of text.');
    })() : "inner", this.displacementIntensity = this.options.displacementIntensity !== void 0 && this.useDisplacementMap ? this.options.displacementIntensity : 1, this.useEmissiveMap = this.options.useEmissiveMap !== void 0 ? this.options.useEmissiveMap : !1, this.emissiveColor = this.options.emissiveColor ? this.options.emissiveColor : this.useEmissiveMap ? this.color : new r.Color(0), this.emissiveBackground = this.options.emissiveBackground ? this.options.emissiveBackground : this.useEmissiveMap ? this.background : new r.Color(0), this.useSpecularMap = this.options.useSpecularMap !== void 0 ? this.options.useSpecularMap : !1, this.specularColorIntensity = this.options.specularColorIntensity !== void 0 ? this.options.specularColorIntensity : 0, this.specularBackgroundIntensity = this.options.specularBackgroundIntensity !== void 0 ? this.options.specularBackgroundIntensity : 1;
  }
  async createMaterial(s = {}) {
    const t = new r.MeshPhongMaterial({
      ...this.materialOptions,
      ...s
    });
    if (this.useMap) {
      const e = await this.getMap_RT(), [a] = e;
      t.map = a.texture, this.renderTargets = e;
    }
    if (this.useAlphaMap) {
      const e = await this.getAlphaMap_RT(), [a] = e;
      t.alphaMap = a.texture, t.transparent = !0, this.renderTargets = e;
    }
    if (this.useBumpMap) {
      const e = await this.getBumpMap_RT(), [a] = e;
      t.bumpMap = a.texture, this.renderTargets = e;
    }
    if (this.useDisplacementMap) {
      const e = await this.getDisplacementMap_RT(), [a] = e;
      t.displacementMap = a.texture, this.renderTargets = e;
    }
    if (this.useEmissiveMap) {
      const e = await this.getEmissiveMap_RT(), [a] = e;
      t.emissiveMap = a.texture, this.renderTargets = e;
    }
    if (this.useSpecularMap) {
      const e = await this.getSpecularMap_RT(), [a] = e;
      t.specularMap = a.texture, this.renderTargets = e;
    }
    return t.userData.uniforms = this.uniforms, t.onBeforeCompile = (e, a) => {
      const { userData: { uniforms: n } } = t;
      e.uniforms = i.mergeUniforms(e.uniforms, n), e.fragmentShader = m.meshphong_frag, e.vertexShader = m.meshphong_vert, this.renderTargets.map(({ rt: o, rtScene: p, rtCamera: c }) => {
        this.rtRender(a, o, p, c);
      });
    }, t;
  }
  async getMap_RT() {
    const [s, t, e] = await this.getRenderTarget();
    return [s, t, e];
  }
  async getAlphaMap_RT() {
    const [s, t, e] = await this.getRenderTarget({
      color: this.alphaSpace === "outer" ? i.getIntensityColor(1) : i.getIntensityColor(this.alphaIntensity),
      background: this.alphaSpace === "outer" ? i.getIntensityColor(this.alphaIntensity) : i.getIntensityColor(1)
    });
    return [s, t, e];
  }
  async getBumpMap_RT() {
    const s = this.bumpSpace === "outer" ? i.getIntensityColor(0) : i.getIntensityColor(this.bumpIntensity), t = this.bumpSpace === "outer" ? i.getIntensityColor(this.bumpIntensity) : i.getIntensityColor(0), [e, a, n] = await this.getRenderTarget({
      color: s,
      background: t
    });
    return [e, a, n];
  }
  async getDisplacementMap_RT() {
    const s = this.displacementSpace === "outer" ? i.getIntensityColor(0) : i.getIntensityColor(this.displacementIntensity), t = this.displacementSpace === "outer" ? i.getIntensityColor(this.displacementIntensity) : i.getIntensityColor(0), [e, a, n] = await this.getRenderTarget({
      color: s,
      background: t
    });
    return [e, a, n];
  }
  async getEmissiveMap_RT() {
    const s = this.emissiveColor, t = this.emissiveBackground, [e, a, n] = await this.getRenderTarget({
      color: s,
      background: t
    });
    return [e, a, n];
  }
  async getSpecularMap_RT() {
    const [s, t, e] = await this.getRenderTarget({
      color: i.getIntensityColor(this.specularColorIntensity),
      background: i.getIntensityColor(this.specularBackgroundIntensity)
    });
    return [s, t, e];
  }
}
class G extends i {
  constructor(s) {
    super(s), this.uniforms = {
      ...this.uniforms
    }, this.materialOptions = {
      ...this.options.materialOptions
    }, this.useBumpMap = this.options.useBumpMap !== void 0 ? this.options.useBumpMap : !1, this.bumpSpace = this.options.bumpSpace !== void 0 ? this.options.bumpSpace === "outer" || this.options.bumpSpace === "inner" ? this.options.bumpSpace : (function() {
      throw new Error('Valid values for bumpSpace are: "outer" to alter the background perceived depth, either "inner" to alter the perceived depth of text.');
    })() : "inner", this.bumpIntensity = this.options.bumpIntensity !== void 0 && this.useBumpMap ? this.options.bumpIntensity : 1, this.useDisplacementMap = this.options.useDisplacementMap !== void 0 ? this.options.useDisplacementMap : !1, this.displacementSpace = this.options.displacementSpace !== void 0 ? this.options.displacementSpace === "outer" || this.options.displacementSpace === "inner" ? this.options.displacementSpace : (function() {
      throw new Error('Valid values for bumpSpace are: "outer" to alter the background perceived depth, either "inner" to alter the perceived depth of text.');
    })() : "inner", this.displacementIntensity = this.options.displacementIntensity !== void 0 && this.useDisplacementMap ? this.options.displacementIntensity : 1;
  }
  async createMaterial(s = {}) {
    const t = new r.MeshNormalMaterial({
      ...this.materialOptions,
      ...s
    });
    if (this.useBumpMap) {
      const e = await this.getBumpMap_RT(), [a] = e;
      t.bumpMap = a.texture, this.renderTargets = e;
    }
    if (this.useDisplacementMap) {
      const e = await this.getDisplacementMap_RT(), [a] = e;
      t.displacementMap = a.texture, this.renderTargets = e;
    }
    return t.userData.uniforms = this.uniforms, t.onBeforeCompile = (e, a) => {
      const { userData: { uniforms: n } } = t;
      e.uniforms = i.mergeUniforms(e.uniforms, n), e.fragmentShader = m.normal_frag, e.vertexShader = m.normal_vert, this.renderTargets.map(({ rt: o, rtScene: p, rtCamera: c }) => {
        this.rtRender(a, o, p, c);
      });
    }, t;
  }
  async getBumpMap_RT() {
    const s = this.bumpSpace === "outer" ? i.getIntensityColor(0) : i.getIntensityColor(this.bumpIntensity), t = this.bumpSpace === "outer" ? i.getIntensityColor(this.bumpIntensity) : i.getIntensityColor(0), [e, a, n] = await this.getRenderTarget({
      color: s,
      background: t
    });
    return [e, a, n];
  }
  async getDisplacementMap_RT() {
    const s = this.displacementSpace === "outer" ? i.getIntensityColor(0) : i.getIntensityColor(this.displacementIntensity), t = this.displacementSpace === "outer" ? i.getIntensityColor(this.displacementIntensity) : i.getIntensityColor(0), [e, a, n] = await this.getRenderTarget({
      color: s,
      background: t
    });
    return [e, a, n];
  }
}
class X extends i {
  constructor(s) {
    super(s), this.uniforms = {
      ...this.uniforms
    }, this.materialOptions = {
      alphaTest: 1,
      // 1.0 for completly transparent background, if we want opacity backgrond accordingly with alphaColor property (grayscale) we can lower the alphaTest value. ISSUE: value lower than 1.0 causes some faces are still not transparent
      ...this.options.materialOptions
    }, this.useMap = this.options.useMap !== void 0 ? this.options.useMap : !0, this.useAlphaMap = this.options.useAlphaMap !== void 0 ? this.options.useAlphaMap : !1, this.alphaSpace = this.options.alphaSpace !== void 0 ? this.options.alphaSpace === "outer" || this.options.alphaSpace === "inner" ? this.options.alphaSpace : (function() {
      throw new Error('Valid values for alphaSpace are: "outer" for text holes the surface, either "inner" for text with transparent background.');
    })() : "outer", this.alphaIntensity = this.options.alphaIntensity !== void 0 ? this.options.alphaIntensity : 0, this.useMetalnessMap = this.options.useMetalnessMap !== void 0 ? this.options.useMetalnessMap : !1, this.metalnessSpace = this.options.metalnessSpace !== void 0 ? this.options.metalnessSpace === "outer" || this.options.metalnessSpace === "inner" ? this.options.metalnessSpace : (function() {
      throw new Error('Valid values for metalnessSpace are: "outer" to alter the background metalness, either "inner" to alter the metalness of the text.');
    })() : "inner", this.metalnessIntensity = this.options.metalnessIntensity !== void 0 && this.useMetalnessMap ? this.options.metalnessIntensity : 0, this.useRoughnessMap = this.options.useRoughnessMap !== void 0 ? this.options.useRoughnessMap : !1, this.roughnessSpace = this.options.roughnessSpace !== void 0 ? this.options.roughnessSpace === "outer" || this.options.roughnessSpace === "inner" ? this.options.roughnessSpace : (function() {
      throw new Error('Valid values for roughnessSpace are: "outer" to alter the background roughness, either "inner" to alter the roughness of the text.');
    })() : "inner", this.roughnessIntensity = this.options.roughnessIntensity !== void 0 && this.useRoughnessMap ? this.options.roughnessIntensity : 0, this.useBumpMap = this.options.useBumpMap !== void 0 ? this.options.useBumpMap : !1, this.bumpSpace = this.options.bumpSpace !== void 0 ? this.options.bumpSpace === "outer" || this.options.bumpSpace === "inner" ? this.options.bumpSpace : (function() {
      throw new Error('Valid values for bumpSpace are: "outer" to alter the background perceived depth, either "inner" to alter the perceived depth of text.');
    })() : "inner", this.bumpIntensity = this.options.bumpIntensity !== void 0 && this.useBumpMap ? this.options.bumpIntensity : 1, this.useDisplacementMap = this.options.useDisplacementMap !== void 0 ? this.options.useDisplacementMap : !1, this.displacementSpace = this.options.displacementSpace !== void 0 ? this.options.displacementSpace === "outer" || this.options.displacementSpace === "inner" ? this.options.displacementSpace : (function() {
      throw new Error('Valid values for bumpSpace are: "outer" to alter the background perceived depth, either "inner" to alter the perceived depth of text.');
    })() : "inner", this.displacementIntensity = this.options.displacementIntensity !== void 0 && this.useDisplacementMap ? this.options.displacementIntensity : 1, this.useEmissiveMap = this.options.useEmissiveMap !== void 0 ? this.options.useEmissiveMap : !1, this.emissiveColor = this.options.emissiveColor ? this.options.emissiveColor : this.useEmissiveMap ? this.color : new r.Color(0), this.emissiveBackground = this.options.emissiveBackground ? this.options.emissiveBackground : this.useEmissiveMap ? this.background : new r.Color(0);
  }
  async createMaterial(s = {}) {
    const t = new r.MeshStandardMaterial({
      ...this.materialOptions,
      ...s
    });
    if (this.useMap) {
      const e = await this.getMap_RT(), [a] = e;
      t.map = a.texture, this.renderTargets = e;
    }
    if (this.useAlphaMap) {
      const e = await this.getAlphaMap_RT(), [a] = e;
      t.alphaMap = a.texture, t.transparent = !0, this.renderTargets = e;
    }
    if (this.useMetalnessMap || this.useRoughnessMap) {
      const e = await this.getMetalnessRoughnessMap_RT(), [a] = e;
      this.useMetalnessMap && (t.metalnessMap = a.texture), this.useRoughnessMap && (t.roughnessMap = a.texture), this.renderTargets = e;
    }
    if (this.useBumpMap) {
      const e = await this.getBumpMap_RT(), [a] = e;
      t.bumpMap = a.texture, this.renderTargets = e;
    }
    if (this.useDisplacementMap) {
      const e = await this.getDisplacementMap_RT(), [a] = e;
      t.displacementMap = a.texture, this.renderTargets = e;
    }
    if (this.useEmissiveMap) {
      const e = await this.getEmissiveMap_RT(), [a] = e;
      t.emissiveMap = a.texture, this.renderTargets = e;
    }
    return t.userData.uniforms = this.uniforms, t.onBeforeCompile = (e, a) => {
      const { userData: { uniforms: n } } = t;
      e.uniforms = i.mergeUniforms(e.uniforms, n), e.fragmentShader = m.meshstandard_frag, e.vertexShader = m.meshstandard_vert, this.renderTargets.map(({ rt: o, rtScene: p, rtCamera: c }) => {
        this.rtRender(a, o, p, c);
      });
    }, t;
  }
  async getMap_RT() {
    const [s, t, e] = await this.getRenderTarget();
    return [s, t, e];
  }
  async getAlphaMap_RT() {
    const [s, t, e] = await this.getRenderTarget({
      color: this.alphaSpace === "outer" ? i.getIntensityColor(1) : i.getIntensityColor(this.alphaIntensity),
      background: this.alphaSpace === "outer" ? i.getIntensityColor(this.alphaIntensity) : i.getIntensityColor(1)
    });
    return [s, t, e];
  }
  async getMetalnessRoughnessMap_RT() {
    const s = this.metalnessSpace === "outer" ? i.getIntensityColor(0) : i.getIntensityColor(this.metalnessIntensity, "b"), t = this.metalnessSpace === "outer" ? i.getIntensityColor(this.metalnessIntensity, "b") : i.getIntensityColor(0), e = this.roughnessSpace === "outer" ? i.getIntensityColor(0) : i.getIntensityColor(this.roughnessIntensity, "g"), a = this.roughnessSpace === "outer" ? i.getIntensityColor(this.roughnessIntensity, "g") : i.getIntensityColor(0), [n, o, p] = await this.getRenderTarget({
      color: i.addHexColor(s, e),
      background: i.addHexColor(t, a)
    });
    return [n, o, p];
  }
  async getBumpMap_RT() {
    const s = this.bumpSpace === "outer" ? i.getIntensityColor(0) : i.getIntensityColor(this.bumpIntensity), t = this.bumpSpace === "outer" ? i.getIntensityColor(this.bumpIntensity) : i.getIntensityColor(0), [e, a, n] = await this.getRenderTarget({
      color: s,
      background: t
    });
    return [e, a, n];
  }
  async getDisplacementMap_RT() {
    const s = this.displacementSpace === "outer" ? i.getIntensityColor(0) : i.getIntensityColor(this.displacementIntensity), t = this.displacementSpace === "outer" ? i.getIntensityColor(this.displacementIntensity) : i.getIntensityColor(0), [e, a, n] = await this.getRenderTarget({
      color: s,
      background: t
    });
    return [e, a, n];
  }
  async getEmissiveMap_RT() {
    const s = this.emissiveColor, t = this.emissiveBackground, [e, a, n] = await this.getRenderTarget({
      color: s,
      background: t
    });
    return [e, a, n];
  }
}
class Y extends i {
  constructor(s) {
    super(s), this.uniforms = {
      ...this.uniforms
    }, this.materialOptions = {
      alphaTest: 1,
      // 1.0 for completly transparent background, if we want opacity backgrond accordingly with alphaColor property (grayscale) we can lower the alphaTest value. ISSUE: value lower than 1.0 causes some faces are still not transparent
      ...this.options.materialOptions
    }, this.useMap = this.options.useMap !== void 0 ? this.options.useMap : !0, this.useAlphaMap = this.options.useAlphaMap !== void 0 ? this.options.useAlphaMap : !1, this.alphaSpace = this.options.alphaSpace !== void 0 ? this.options.alphaSpace === "outer" || this.options.alphaSpace === "inner" ? this.options.alphaSpace : (function() {
      throw new Error('Valid values for alphaSpace are: "outer" for text holes the surface, either "inner" for text with transparent background.');
    })() : "outer", this.alphaIntensity = this.options.alphaIntensity !== void 0 ? this.options.alphaIntensity : 0, this.useBumpMap = this.options.useBumpMap !== void 0 ? this.options.useBumpMap : !1, this.bumpSpace = this.options.bumpSpace !== void 0 ? this.options.bumpSpace === "outer" || this.options.bumpSpace === "inner" ? this.options.bumpSpace : (function() {
      throw new Error('Valid values for bumpSpace are: "outer" to alter the background perceived depth, either "inner" to alter the perceived depth of text.');
    })() : "inner", this.bumpIntensity = this.options.bumpIntensity !== void 0 && this.useBumpMap ? this.options.bumpIntensity : 1, this.useDisplacementMap = this.options.useDisplacementMap !== void 0 ? this.options.useDisplacementMap : !1, this.displacementSpace = this.options.displacementSpace !== void 0 ? this.options.displacementSpace === "outer" || this.options.displacementSpace === "inner" ? this.options.displacementSpace : (function() {
      throw new Error('Valid values for bumpSpace are: "outer" to alter the background perceived depth, either "inner" to alter the perceived depth of text.');
    })() : "inner", this.displacementIntensity = this.options.displacementIntensity !== void 0 && this.useDisplacementMap ? this.options.displacementIntensity : 1, this.useEmissiveMap = this.options.useEmissiveMap !== void 0 ? this.options.useEmissiveMap : !1, this.emissiveColor = this.options.emissiveColor ? this.options.emissiveColor : this.useEmissiveMap ? this.color : new r.Color(0), this.emissiveBackground = this.options.emissiveBackground ? this.options.emissiveBackground : this.useEmissiveMap ? this.background : new r.Color(0);
  }
  async createMaterial(s = {}) {
    const t = new r.MeshToonMaterial({
      ...this.materialOptions,
      ...s
    });
    if (this.useMap) {
      const e = await this.getMap_RT(), [a] = e;
      t.map = a.texture, this.renderTargets = e;
    }
    if (this.useAlphaMap) {
      const e = await this.getAlphaMap_RT(), [a] = e;
      t.alphaMap = a.texture, t.transparent = !0, this.renderTargets = e;
    }
    if (this.useBumpMap) {
      const e = await this.getBumpMap_RT(), [a] = e;
      t.bumpMap = a.texture, this.renderTargets = e;
    }
    if (this.useDisplacementMap) {
      const e = await this.getDisplacementMap_RT(), [a] = e;
      t.displacementMap = a.texture, this.renderTargets = e;
    }
    if (this.useEmissiveMap) {
      const e = await this.getEmissiveMap_RT(), [a] = e;
      t.emissiveMap = a.texture, this.renderTargets = e;
    }
    if (this.useSpecularMap) {
      const e = await this.getSpecularMap_RT(), [a] = e;
      t.specularMap = a.texture, this.renderTargets = e;
    }
    return t.userData.uniforms = this.uniforms, t.onBeforeCompile = (e, a) => {
      const { userData: { uniforms: n } } = t;
      e.uniforms = i.mergeUniforms(e.uniforms, n), e.fragmentShader = m.meshtoon_frag, e.vertexShader = m.meshtoon_vert, this.renderTargets.map(({ rt: o, rtScene: p, rtCamera: c }) => {
        this.rtRender(a, o, p, c);
      });
    }, t;
  }
  async getMap_RT() {
    const [s, t, e] = await this.getRenderTarget();
    return [s, t, e];
  }
  async getAlphaMap_RT() {
    const [s, t, e] = await this.getRenderTarget({
      color: this.alphaSpace === "outer" ? i.getIntensityColor(1) : i.getIntensityColor(this.alphaIntensity),
      background: this.alphaSpace === "outer" ? i.getIntensityColor(this.alphaIntensity) : i.getIntensityColor(1)
    });
    return [s, t, e];
  }
  async getBumpMap_RT() {
    const s = this.bumpSpace === "outer" ? i.getIntensityColor(0) : i.getIntensityColor(this.bumpIntensity), t = this.bumpSpace === "outer" ? i.getIntensityColor(this.bumpIntensity) : i.getIntensityColor(0), [e, a, n] = await this.getRenderTarget({
      color: s,
      background: t
    });
    return [e, a, n];
  }
  async getDisplacementMap_RT() {
    const s = this.displacementSpace === "outer" ? i.getIntensityColor(0) : i.getIntensityColor(this.displacementIntensity), t = this.displacementSpace === "outer" ? i.getIntensityColor(this.displacementIntensity) : i.getIntensityColor(0), [e, a, n] = await this.getRenderTarget({
      color: s,
      background: t
    });
    return [e, a, n];
  }
  async getEmissiveMap_RT() {
    const s = this.emissiveColor, t = this.emissiveBackground, [e, a, n] = await this.getRenderTarget({
      color: s,
      background: t
    });
    return [e, a, n];
  }
  async getSpecularMap_RT() {
    const [s, t, e] = await this.getRenderTarget({
      color: i.getIntensityColor(this.specularColorIntensity),
      background: i.getIntensityColor(this.specularBackgroundIntensity)
    });
    return [s, t, e];
  }
}
export {
  V as B,
  H as L,
  G as N,
  F as P,
  X as S,
  Y as T,
  i as a,
  k as g
};
//# sourceMappingURL=index-BPVymOsP.js.map
