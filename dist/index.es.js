import * as r from "three";
import f from "load-bmfont";
import _ from "three-bmfont-text/shaders/msdf.js";
class a {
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
  constructor(i) {
    this.options = i || {}, this.fnt = this.options.fnt ? this.options.fnt : (function() {
      throw new Error("fnt is not defined in options. It must be a url to a .fnt file.");
    })(), this.png = this.options.png ? this.options.png : (function() {
      throw new Error("png is not defined in options. It must be a url to a .png file.");
    })(), this.GLSLversion = this.options.GLSLversion || "#version 300 es", this.text = this.options.text ? this.options.text : "TYPE", this.color = this.options.color || 0, this.background = this.options.background || 16777215, this.transform = {
      scale: new r.Vector2(1, 1),
      translate: new r.Vector3(0, 0, 0),
      rotate: new r.Vector3(0, 0, 0),
      ...this.options.transform
    }, this.axisHelper = this.options.axisHelper !== void 0 ? this.options.axisHelper : !1, this.time = 0, this.uniforms = {
      ...this.uniforms,
      uTime: new r.Uniform(this.time),
      uRepeat: new r.Uniform(this.options.uniforms && this.options.uniforms.uRepeat ? this.options.uniforms.uRepeat : new r.Vector2(1, 1)),
      uTimeXY: new r.Uniform(this.options.uniforms && this.options.uniforms.uTimeXY ? this.options.uniforms.uTimeXY : new r.Vector2(1, 0))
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
          throw new Error("The renderTarget array must contain [renderTarget, scene, camera]");
        const n = [...t];
        n.push({
          rt: e[0],
          rtScene: e[1],
          rtCamera: e[2]
        }), t = n;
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
  update(i) {
    this.time = i, this.material && (this.material.uniforms && (this.material.uniforms.uTime.value = this.time), this.material.userData.uniforms && (this.material.userData.uniforms.uTime.value = this.time));
  }
  getGlyphs() {
    return new Promise((i, t) => {
      f(this.fnt, (e, n) => {
        this.glyphs = n, i(this.glyphs);
      });
    });
  }
  getTexture() {
    return new Promise((i, t) => {
      new r.TextureLoader().load(this.png, (n) => {
        i(n);
      });
    });
  }
  async getTextGeometry(i) {
    const t = await this.getGlyphs();
    return new Promise((e, n) => {
      Object.assign(globalThis, { THREE: r }), import("three-bmfont-text").then(({ default: s }) => {
        const o = s({
          font: t,
          text: i || this.text
        });
        e(o);
      }).catch(n);
    });
  }
  async getTextMaterial(i) {
    const t = await this.getTexture();
    return new Promise((e, n) => {
      const s = new r.RawShaderMaterial(
        _({
          map: t,
          side: r.DoubleSide,
          transparent: !0,
          negate: !1,
          color: i || this.color
        })
      );
      this.GLSLversion === "#version 300 es" && (s.onBeforeCompile = (o, l) => {
        o.vertexShader = this.vShader, o.fragmentShader = this.fShader;
      }), e(s);
    });
  }
  async getMesh(i, t, e = {}) {
    const n = i || this.text, s = t || this.color, o = {
      scale: this.transform.scale,
      translate: this.transform.translate,
      rotate: this.transform.rotate,
      ...e
    }, l = await this.getTextGeometry(n), c = await this.getTextMaterial(s), u = new r.Mesh(
      l,
      c
    );
    u.scale.set(o.scale.x, o.scale.y, 1), u.rotation.set(Math.PI + o.rotate.x, 0 + o.rotate.y, Math.PI * 2 + o.rotate.z);
    const h = new r.Box3();
    return h.setFromObject(u), u.position.x = -h.max.x / 2 - h.min.x / 2 + o.translate.x, u.position.y = -h.max.y / 2 - h.min.y / 2 + o.translate.y, u.position.z = o.translate.z, u;
  }
  async getRenderTarget(i = {}) {
    const t = i.text || this.text, e = i.color || this.color, n = i.transform || this.transform, s = i.background || this.background, o = i.axisHelper || this.axisHelper, l = new r.WebGLRenderTarget(window.innerWidth, window.innerHeight), c = new r.PerspectiveCamera(45, 1, 0.1, 3e3);
    c.position.z = i.zoom || 200;
    const u = new r.Scene();
    u.background = new r.Color(s), o && u.add(new r.AxisHelper(100));
    const h = await this.getMesh(t, e, n);
    return u.add(h), [l, u, c];
  }
  async createMaterial(i = {}) {
    const [t, e, n] = await this.getRenderTarget({
      text: this.text,
      color: this.color,
      background: this.background,
      transform: this.transform,
      axisHelper: this.axisHelper
    }), s = new r.ShaderMaterial({
      vertexShader: this.vShader,
      fragmentShader: this.fShader,
      uniforms: {
        ...this.uniforms,
        uTexture: new r.Uniform(t.texture)
      },
      ...this.materialOptions
    });
    return s.userData.uniforms = this.uniforms, s.onBeforeCompile = (o, l) => {
      this.rtRender(l, t, e, n);
    }, s;
  }
  async getMaterial(i = {}) {
    return this.material = await this.createMaterial(i), this.material;
  }
  rtRender(i, t, e, n) {
    i.setRenderTarget(t), i.render(e, n), i.setRenderTarget(null);
  }
  /// Utils
  static mergeUniforms(...i) {
    return Object.assign({}, ...i);
  }
  static getIntensityColor(i, t = "rgb") {
    let e = Math.round(r.MathUtils.mapLinear(i, 0, 1, 0, 255)).toString(16);
    const n = ~t.indexOf("r") ? e : "00", s = ~t.indexOf("g") ? e : "00", o = ~t.indexOf("b") ? e : "00";
    return `#${n + s + o}`;
  }
  static addHexColor(i, t) {
    i[0] === "#" && (i = i.substring(1)), t[0] === "#" && (t = t.substring(1));
    for (var e = (parseInt(i, 16) + parseInt(t, 16)).toString(16); e.length < 6; )
      e = "0" + e;
    return `#${e}`;
  }
}
const p = {
  dynamic_uv: `
        vec2 repeat = uRepeat;
        vec2 dynamic_uv = fract(vUv * repeat + vec2(uTime) * uTimeXY );
    `,
  map_fragment: `
        #ifdef USE_MAP
            vec4 texelColor = texture2D( map, dynamic_uv );
            texelColor = mapTexelToLinear( texelColor );
            texelColor.a *= opacity;
            diffuseColor = texelColor;
        #endif
    `,
  alphamap_fragment: `
        #ifdef USE_ALPHAMAP
            diffuseColor.a *= texture2D( alphaMap, dynamic_uv ).g;   
        #endif
    `,
  emissivemap_fragment: `
        #ifdef USE_EMISSIVEMAP
            vec4 emissiveColor = texture2D( emissiveMap, dynamic_uv );
            emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
            totalEmissiveRadiance *= emissiveColor.rgb;
        #endif
    `,
  specularmap_fragment: `
        float specularStrength;
        #ifdef USE_SPECULARMAP
            vec4 texelSpecular = texture2D( specularMap, dynamic_uv );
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
                vec2 repeat = uRepeat;
                vec2 dynamic_uv = fract(vUv * repeat + vec2(uTime) * uTimeXY );
                vec2 dSTdx = dFdx( dynamic_uv );
                vec2 dSTdy = dFdy( dynamic_uv );
                float Hll = bumpScale * texture2D( bumpMap, dynamic_uv ).x;
                float dBx = bumpScale * texture2D( bumpMap, dynamic_uv + dSTdx ).x - Hll;
                float dBy = bumpScale * texture2D( bumpMap, dynamic_uv + dSTdy ).x - Hll;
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
            vec2 repeat = uRepeat;
            vec2 dynamic_uv = fract(vUv * repeat + vec2(uTime) * uTimeXY );
            transformed += normalize( objectNormal ) * ( texture2D( displacementMap, dynamic_uv).x * displacementScale + displacementBias );
        #endif
    `,
  metalnessmap_fragment: `
        float metalnessFactor = metalness;
            #ifdef USE_METALNESSMAP
            vec4 texelMetalness = texture2D( metalnessMap, dynamic_uv );
            // reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
            metalnessFactor = texelMetalness.b;
        #endif
    `,
  roughnessmap_fragment: `
        float roughnessFactor = roughness;
        #ifdef USE_ROUGHNESSMAP
            vec4 texelRoughness = texture2D( roughnessMap, dynamic_uv );
            // reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
            roughnessFactor = texelRoughness.g;
        #endif
    `
}, m = {
  my_uv: `
        uniform float uTime;
        uniform vec2 uRepeat;
        uniform vec2 uTimeXY;
    `
}, d = {
  meshbasic_frag: `
        uniform vec3 diffuse;
        uniform float opacity;
        #ifndef FLAT_SHADED
            varying vec3 vNormal;
        #endif
        #include <common>
        ${m.my_uv}
        #include <dithering_pars_fragment>
        #include <color_pars_fragment>
        #include <uv_pars_fragment>
        #include <uv2_pars_fragment>
        #include <map_pars_fragment>
        #include <alphamap_pars_fragment>
        #include <aomap_pars_fragment>
        #include <lightmap_pars_fragment>
        #include <envmap_common_pars_fragment>
        #include <envmap_pars_fragment>
        #include <cube_uv_reflection_fragment>
        #include <fog_pars_fragment>
        #include <specularmap_pars_fragment>
        #include <logdepthbuf_pars_fragment>
        #include <clipping_planes_pars_fragment>
        void main() {
            ${p.dynamic_uv}
            #include <clipping_planes_fragment>
            vec4 diffuseColor = vec4( diffuse, opacity );
            #include <logdepthbuf_fragment>
            //#include <map_fragment> 
            ${p.map_fragment}
            #include <color_fragment>
            //#include <my_alphamap_fragment>
            ${p.alphamap_fragment}
            #include <alphatest_fragment>
            #include <specularmap_fragment>
            ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
            // accumulation (baked indirect lighting only)
            #ifdef USE_LIGHTMAP
            
                vec4 lightMapTexel= texture2D( lightMap, vUv2 );
                reflectedLight.indirectDiffuse += lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
            #else
                reflectedLight.indirectDiffuse += vec3( 1.0 );
            #endif
            // modulation
            #include <aomap_fragment>
            reflectedLight.indirectDiffuse *= diffuseColor.rgb;
            vec3 outgoingLight = reflectedLight.indirectDiffuse;
            #include <envmap_fragment>
            gl_FragColor = vec4( outgoingLight, diffuseColor.a );
            #include <tonemapping_fragment>
            #include <encodings_fragment>
            #include <fog_fragment>
            #include <premultiplied_alpha_fragment>
            #include <dithering_fragment>
        }
    `,
  meshlambert_frag: `
        uniform vec3 diffuse;
        uniform vec3 emissive;
        uniform float opacity;
        varying vec3 vLightFront;
        varying vec3 vIndirectFront;
        #ifdef DOUBLE_SIDED
            varying vec3 vLightBack;
            varying vec3 vIndirectBack;
        #endif
        #include <common>
        ${m.my_uv}
        #include <packing>
        #include <dithering_pars_fragment>
        #include <color_pars_fragment>
        #include <uv_pars_fragment>
        #include <uv2_pars_fragment>
        #include <map_pars_fragment>
        #include <alphamap_pars_fragment>
        #include <aomap_pars_fragment>
        #include <lightmap_pars_fragment>
        #include <emissivemap_pars_fragment>
        #include <envmap_common_pars_fragment>
        #include <envmap_pars_fragment>
        #include <cube_uv_reflection_fragment>
        #include <bsdfs>
        #include <lights_pars_begin>
        #include <fog_pars_fragment>
        #include <shadowmap_pars_fragment>
        #include <shadowmask_pars_fragment>
        #include <specularmap_pars_fragment>
        #include <logdepthbuf_pars_fragment>
        #include <clipping_planes_pars_fragment>
        void main() {
            ${p.dynamic_uv}
            #include <clipping_planes_fragment>
            vec4 diffuseColor = vec4( diffuse, opacity );
            ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
            vec3 totalEmissiveRadiance = emissive;
            #include <logdepthbuf_fragment>
            //#include <map_fragment>
            ${p.map_fragment}
            #include <color_fragment>
            //#include <alphamap_fragment>
            ${p.alphamap_fragment}
            #include <alphatest_fragment>
            #include <specularmap_fragment>
            #include <emissivemap_fragment>
            // accumulation
            #ifdef DOUBLE_SIDED
                reflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;
            #else
                reflectedLight.indirectDiffuse += vIndirectFront;
            #endif
            #include <lightmap_fragment>
            reflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );
            #ifdef DOUBLE_SIDED
                reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;
            #else
                reflectedLight.directDiffuse = vLightFront;
            #endif
            reflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();
            // modulation
            #include <aomap_fragment>
            vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
            #include <envmap_fragment>
            gl_FragColor = vec4( outgoingLight, diffuseColor.a );
            #include <tonemapping_fragment>
            #include <encodings_fragment>
            #include <fog_fragment>
            #include <premultiplied_alpha_fragment>
            #include <dithering_fragment>
        }
    `,
  meshphong_frag: `
        #define PHONG
        uniform vec3 diffuse;
        uniform vec3 emissive;
        uniform vec3 specular;
        uniform float shininess;
        uniform float opacity;
        #include <common>
        ${m.my_uv}
        #include <packing>
        #include <dithering_pars_fragment>
        #include <color_pars_fragment>
        #include <uv_pars_fragment>
        #include <uv2_pars_fragment>
        #include <map_pars_fragment>
        #include <alphamap_pars_fragment>
        #include <aomap_pars_fragment>
        #include <lightmap_pars_fragment>
        #include <emissivemap_pars_fragment>
        #include <envmap_common_pars_fragment>
        #include <envmap_pars_fragment>
        #include <cube_uv_reflection_fragment>
        #include <fog_pars_fragment>
        #include <bsdfs>
        #include <lights_pars_begin>
        #include <lights_phong_pars_fragment>
        #include <shadowmap_pars_fragment>
        //#include <bumpmap_pars_fragment>
        ${p.bumpmap_pars_fragment}
        #include <normalmap_pars_fragment>
        #include <specularmap_pars_fragment>
        #include <logdepthbuf_pars_fragment>
        #include <clipping_planes_pars_fragment>
        void main() {
            ${p.dynamic_uv}
            #include <clipping_planes_fragment>
            vec4 diffuseColor = vec4( diffuse, opacity );
            ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
            vec3 totalEmissiveRadiance = emissive;
            #include <logdepthbuf_fragment>
            //#include <map_fragment>
            ${p.map_fragment}
            #include <color_fragment>
            //#include <alphamap_fragment>
            ${p.alphamap_fragment}
            #include <alphatest_fragment>
            //#include <specularmap_fragment>
            ${p.specularmap_fragment}
            #include <normal_fragment_begin>
            #include <normal_fragment_maps>
            //#include <emissivemap_fragment>
            ${p.emissivemap_fragment}
            // accumulation
            #include <lights_phong_fragment>
            #include <lights_fragment_begin>
            #include <lights_fragment_maps>
            #include <lights_fragment_end>
            // modulation
            #include <aomap_fragment>
            vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
            #include <envmap_fragment>
            gl_FragColor = vec4( outgoingLight, diffuseColor.a );
            #include <tonemapping_fragment>
            #include <encodings_fragment>
            #include <fog_fragment>
            #include <premultiplied_alpha_fragment>
            #include <dithering_fragment>
        }
    `,
  meshphong_vert: `
        #define PHONG
        varying vec3 vViewPosition;
        #ifndef FLAT_SHADED
            varying vec3 vNormal;
        #endif
        #include <common>
        ${m.my_uv}
        #include <uv_pars_vertex>
        #include <uv2_pars_vertex>
        #include <displacementmap_pars_vertex>
        #include <envmap_pars_vertex>
        #include <color_pars_vertex>
        #include <fog_pars_vertex>
        #include <morphtarget_pars_vertex>
        #include <skinning_pars_vertex>
        #include <shadowmap_pars_vertex>
        #include <logdepthbuf_pars_vertex>
        #include <clipping_planes_pars_vertex>
        void main() {
            #include <uv_vertex>
            #include <uv2_vertex>
            #include <color_vertex>
            #include <beginnormal_vertex>
            #include <morphnormal_vertex>
            #include <skinbase_vertex>
            #include <skinnormal_vertex>
            #include <defaultnormal_vertex>
        #ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED
            vNormal = normalize( transformedNormal );
        #endif
            #include <begin_vertex>
            #include <morphtarget_vertex>
            #include <skinning_vertex>
            //#include <displacementmap_vertex>
            ${p.displacementmap_vertex}
            #include <project_vertex>
            #include <logdepthbuf_vertex>
            #include <clipping_planes_vertex>
            vViewPosition = - mvPosition.xyz;
            #include <worldpos_vertex>
            #include <envmap_vertex>
            #include <shadowmap_vertex>
            #include <fog_vertex>
        }
    `,
  meshstandard_frag: `
        #define STANDARD
        #ifdef PHYSICAL
            #define REFLECTIVITY
            #define CLEARCOAT
            #define TRANSMISSION
        #endif
        uniform vec3 diffuse;
        uniform vec3 emissive;
        uniform float roughness;
        uniform float metalness;
        uniform float opacity;
        #ifdef TRANSMISSION
            uniform float transmission;
        #endif
        #ifdef REFLECTIVITY
            uniform float reflectivity;
        #endif
        #ifdef CLEARCOAT
            uniform float clearcoat;
            uniform float clearcoatRoughness;
        #endif
        #ifdef USE_SHEEN
            uniform vec3 sheen;
        #endif
        varying vec3 vViewPosition;
        #ifndef FLAT_SHADED
            varying vec3 vNormal;
            #ifdef USE_TANGENT
                varying vec3 vTangent;
                varying vec3 vBitangent;
            #endif
        #endif
        #include <common>
        ${m.my_uv}
        #include <packing>
        #include <dithering_pars_fragment>
        #include <color_pars_fragment>
        #include <uv_pars_fragment>
        #include <uv2_pars_fragment>
        #include <map_pars_fragment>
        #include <alphamap_pars_fragment>
        #include <aomap_pars_fragment>
        #include <lightmap_pars_fragment>
        #include <emissivemap_pars_fragment>
        #include <transmissionmap_pars_fragment>
        #include <bsdfs>
        #include <cube_uv_reflection_fragment>
        #include <envmap_common_pars_fragment>
        #include <envmap_physical_pars_fragment>
        #include <fog_pars_fragment>
        #include <lights_pars_begin>
        #include <lights_physical_pars_fragment>
        #include <shadowmap_pars_fragment>
        //#include <bumpmap_pars_fragment>
        ${p.bumpmap_pars_fragment}
        #include <normalmap_pars_fragment>
        #include <clearcoat_pars_fragment>
        #include <roughnessmap_pars_fragment>
        #include <metalnessmap_pars_fragment>
        #include <logdepthbuf_pars_fragment>
        #include <clipping_planes_pars_fragment>
        void main() {
            ${p.dynamic_uv}
            #include <clipping_planes_fragment>
            vec4 diffuseColor = vec4( diffuse, opacity );
            ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
            vec3 totalEmissiveRadiance = emissive;
            #ifdef TRANSMISSION
                float totalTransmission = transmission;
            #endif
            #include <logdepthbuf_fragment>
            //#include <map_fragment>
            ${p.map_fragment}
            #include <color_fragment>
            //#include <alphamap_fragment>
            ${p.alphamap_fragment}
            #include <alphatest_fragment>
            //#include <roughnessmap_fragment>
            ${p.roughnessmap_fragment}
            //#include <metalnessmap_fragment>
            ${p.metalnessmap_fragment}
            #include <normal_fragment_begin>
            #include <normal_fragment_maps>
            #include <clearcoat_normal_fragment_begin>
            #include <clearcoat_normal_fragment_maps>
            //#include <emissivemap_fragment>
            ${p.emissivemap_fragment}
            #include <transmissionmap_fragment>
            // accumulation
            #include <lights_physical_fragment>
            #include <lights_fragment_begin>
            #include <lights_fragment_maps>
            #include <lights_fragment_end>
            // modulation
            #include <aomap_fragment>
            vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
            // this is a stub for the transmission model
            #ifdef TRANSMISSION
                diffuseColor.a *= mix( saturate( 1. - totalTransmission + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) ), 1.0, metalness );
            #endif
            gl_FragColor = vec4( outgoingLight, diffuseColor.a );
            #include <tonemapping_fragment>
            #include <encodings_fragment>
            #include <fog_fragment>
            #include <premultiplied_alpha_fragment>
            #include <dithering_fragment>
        }
    `,
  meshstandard_vert: `
        #define STANDARD
        varying vec3 vViewPosition;
        #ifndef FLAT_SHADED
            varying vec3 vNormal;
            #ifdef USE_TANGENT
                varying vec3 vTangent;
                varying vec3 vBitangent;
            #endif
        #endif
        #include <common>
        ${m.my_uv}
        #include <uv_pars_vertex>
        #include <uv2_pars_vertex>
        #include <displacementmap_pars_vertex>
        #include <color_pars_vertex>
        #include <fog_pars_vertex>
        #include <morphtarget_pars_vertex>
        #include <skinning_pars_vertex>
        #include <shadowmap_pars_vertex>
        #include <logdepthbuf_pars_vertex>
        #include <clipping_planes_pars_vertex>
        void main() {
            #include <uv_vertex>
            #include <uv2_vertex>
            #include <color_vertex>
            #include <beginnormal_vertex>
            #include <morphnormal_vertex>
            #include <skinbase_vertex>
            #include <skinnormal_vertex>
            #include <defaultnormal_vertex>
        #ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED
            vNormal = normalize( transformedNormal );
            #ifdef USE_TANGENT
                vTangent = normalize( transformedTangent );
                vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
            #endif
        #endif
            #include <begin_vertex>
            #include <morphtarget_vertex>
            #include <skinning_vertex>
            //#include <displacementmap_vertex>
            ${p.displacementmap_vertex}
            #include <project_vertex>
            #include <logdepthbuf_vertex>
            #include <clipping_planes_vertex>
            vViewPosition = - mvPosition.xyz;
            #include <worldpos_vertex>
            #include <shadowmap_vertex>
            #include <fog_vertex>
        }
    `,
  meshtoon_frag: `
        #define TOON
        uniform vec3 diffuse;
        uniform vec3 emissive;
        uniform float opacity;
        #include <common>
        ${m.my_uv}
        #include <packing>
        #include <dithering_pars_fragment>
        #include <color_pars_fragment>
        #include <uv_pars_fragment>
        #include <uv2_pars_fragment>
        #include <map_pars_fragment>
        #include <alphamap_pars_fragment>
        #include <aomap_pars_fragment>
        #include <lightmap_pars_fragment>
        #include <emissivemap_pars_fragment>
        #include <gradientmap_pars_fragment>
        #include <fog_pars_fragment>
        #include <bsdfs>
        #include <lights_pars_begin>
        #include <lights_toon_pars_fragment>
        #include <shadowmap_pars_fragment>
        //#include <bumpmap_pars_fragment>
        ${p.bumpmap_pars_fragment}
        #include <normalmap_pars_fragment>
        #include <logdepthbuf_pars_fragment>
        #include <clipping_planes_pars_fragment>
        void main() {
            ${p.dynamic_uv}
            #include <clipping_planes_fragment>
            vec4 diffuseColor = vec4( diffuse, opacity );
            ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
            vec3 totalEmissiveRadiance = emissive;
            #include <logdepthbuf_fragment>
            //#include <map_fragment>
            ${p.map_fragment}
            #include <color_fragment>
            //#include <alphamap_fragment>
            ${p.alphamap_fragment}
            #include <alphatest_fragment>
            #include <normal_fragment_begin>
            #include <normal_fragment_maps>
            //#include <emissivemap_fragment>
            ${p.emissivemap_fragment}
            // accumulation
            #include <lights_toon_fragment>
            #include <lights_fragment_begin>
            #include <lights_fragment_maps>
            #include <lights_fragment_end>
            // modulation
            #include <aomap_fragment>
            vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
            gl_FragColor = vec4( outgoingLight, diffuseColor.a );
            #include <tonemapping_fragment>
            #include <encodings_fragment>
            #include <fog_fragment>
            #include <premultiplied_alpha_fragment>
            #include <dithering_fragment>
        }
    `,
  meshtoon_vert: `
        #define TOON
        varying vec3 vViewPosition;
        #ifndef FLAT_SHADED
            varying vec3 vNormal;
        #endif
        #include <common>
        ${m.my_uv}
        #include <uv_pars_vertex>
        #include <uv2_pars_vertex>
        #include <displacementmap_pars_vertex>
        #include <color_pars_vertex>
        #include <fog_pars_vertex>
        #include <morphtarget_pars_vertex>
        #include <skinning_pars_vertex>
        #include <shadowmap_pars_vertex>
        #include <logdepthbuf_pars_vertex>
        #include <clipping_planes_pars_vertex>
        void main() {
            #include <uv_vertex>
            #include <uv2_vertex>
            #include <color_vertex>
            #include <beginnormal_vertex>
            #include <morphnormal_vertex>
            #include <skinbase_vertex>
            #include <skinnormal_vertex>
            #include <defaultnormal_vertex>
        #ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED
            vNormal = normalize( transformedNormal );
        #endif
            #include <begin_vertex>
            #include <morphtarget_vertex>
            #include <skinning_vertex>
            //#include <displacementmap_vertex>
            ${p.displacementmap_vertex}
            #include <project_vertex>
            #include <logdepthbuf_vertex>
            #include <clipping_planes_vertex>
            vViewPosition = - mvPosition.xyz;
            #include <worldpos_vertex>
            #include <shadowmap_vertex>
            #include <fog_vertex>
        }
    `,
  normal_frag: `
        #define NORMAL
        uniform float opacity;
        ${m.my_uv}
        #if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
            varying vec3 vViewPosition;
        #endif
        #ifndef FLAT_SHADED
            varying vec3 vNormal;
            #ifdef USE_TANGENT
                varying vec3 vTangent;
                varying vec3 vBitangent;
            #endif
        #endif
        #include <packing>
        #include <uv_pars_fragment>
        //#include <bumpmap_pars_fragment>
        ${p.bumpmap_pars_fragment}
        #include <normalmap_pars_fragment>
        #include <logdepthbuf_pars_fragment>
        #include <clipping_planes_pars_fragment>
        void main() {
            ${p.dynamic_uv}
            #include <clipping_planes_fragment>
            #include <logdepthbuf_fragment>
            #include <normal_fragment_begin>
            #include <normal_fragment_maps>
            gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
        }
    `,
  normal_vert: `
        #define NORMAL
        #if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
            varying vec3 vViewPosition;
        #endif
        #ifndef FLAT_SHADED
            varying vec3 vNormal;
            #ifdef USE_TANGENT
                varying vec3 vTangent;
                varying vec3 vBitangent;
            #endif
        #endif
        #include <common>
        ${m.my_uv}
        #include <uv_pars_vertex>
        #include <displacementmap_pars_vertex>
        #include <morphtarget_pars_vertex>
        #include <skinning_pars_vertex>
        #include <logdepthbuf_pars_vertex>
        #include <clipping_planes_pars_vertex>
        void main() {
            #include <uv_vertex>
            #include <beginnormal_vertex>
            #include <morphnormal_vertex>
            #include <skinbase_vertex>
            #include <skinnormal_vertex>
            #include <defaultnormal_vertex>
        #ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED
            vNormal = normalize( transformedNormal );
            #ifdef USE_TANGENT
                vTangent = normalize( transformedTangent );
                vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
            #endif
        #endif
            #include <begin_vertex>
            #include <morphtarget_vertex>
            #include <skinning_vertex>
            //#include <displacementmap_vertex>
            ${p.displacementmap_vertex}
            #include <project_vertex>
            #include <logdepthbuf_vertex>
            #include <clipping_planes_vertex>
        #if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
            vViewPosition = - mvPosition.xyz;
        #endif
        }
    `
};
class M extends a {
  constructor(i) {
    super(i), this.uniforms = {
      ...this.uniforms
    }, this.materialOptions = {
      alphaTest: 1,
      // 1.0 for completly transparent background, if we want opacity backgrond accordingly with alphaColor property (grayscale) we can lower the alphaTest value. ISSUE: value lower than 1.0 causes some faces are still not transparent
      ...this.options.materialOptions
    }, this.useMap = this.options.useMap !== void 0 ? this.options.useMap : !0, this.useAlphaMap = this.options.useAlphaMap !== void 0 ? this.options.useAlphaMap : !1, this.alphaSpace = this.options.alphaSpace !== void 0 ? this.options.alphaSpace === "outer" || this.options.alphaSpace === "inner" ? this.options.alphaSpace === "outer" ? "outer" : "inner" : (function() {
      throw new Error('Valid values for alphaSpace are: "outer" for text holes the surface, either "inner" for text with transparent background.');
    })() : "outer", this.alphaIntensity = this.options.alphaIntensity !== void 0 ? this.options.alphaIntensity : 0;
  }
  async createMaterial(i = {}) {
    const t = new r.MeshBasicMaterial({
      ...this.materialOptions,
      ...i
    });
    if (this.useMap) {
      const e = await this.getMap_RT(), [n] = e;
      t.map = n.texture, this.renderTargets = e;
    }
    if (this.useAlphaMap) {
      const e = await this.getAlphaMap_RT(), [n] = e;
      t.alphaMap = n.texture, t.transparent = !0, this.renderTargets = e;
    }
    return t.userData.uniforms = this.uniforms, t.onBeforeCompile = (e, n) => {
      const { userData: { uniforms: s } } = t;
      e.uniforms = a.mergeUniforms(e.uniforms, s), e.fragmentShader = d.meshbasic_frag, this.renderTargets.map(({ rt: o, rtScene: l, rtCamera: c }) => {
        this.rtRender(n, o, l, c);
      });
    }, t;
  }
  async getMap_RT() {
    const [i, t, e] = await this.getRenderTarget();
    return [i, t, e];
  }
  async getAlphaMap_RT() {
    const [i, t, e] = await this.getRenderTarget({
      color: this.alphaSpace === "outer" ? a.getIntensityColor(1) : a.getIntensityColor(this.alphaIntensity),
      background: this.alphaSpace === "outer" ? a.getIntensityColor(this.alphaIntensity) : a.getIntensityColor(1)
    });
    return [i, t, e];
  }
}
class S extends a {
  constructor(i) {
    super(i), this.uniforms = {
      ...this.uniforms
    }, this.materialOptions = {
      alphaTest: 1,
      // 1.0 for completly transparent background, if we want opacity backgrond accordingly with alphaColor property (grayscale) we can lower the alphaTest value. ISSUE: value lower than 1.0 causes some faces are still not transparent
      ...this.options.materialOptions
    }, this.useMap = this.options.useMap !== void 0 ? this.options.useMap : !0, this.useAlphaMap = this.options.useAlphaMap !== void 0 ? this.options.useAlphaMap : !1, this.alphaSpace = this.options.alphaSpace !== void 0 ? this.options.alphaSpace === "outer" || this.options.alphaSpace === "inner" ? this.options.alphaSpace : (function() {
      throw new Error('Valid values for alphaSpace are: "outer" for text holes the surface, either "inner" for text with transparent background.');
    })() : "outer", this.alphaIntensity = this.options.alphaIntensity !== void 0 ? this.options.alphaIntensity : 0, this.useEmissiveMap = this.options.useEmissiveMap !== void 0 ? this.options.useEmissiveMap : !1, this.emissiveColor = this.options.emissiveColor ? this.options.emissiveColor : this.useEmissiveMap ? this.color : new r.Color(0), this.emissiveBackground = this.options.emissiveBackground ? this.options.emissiveBackground : this.useEmissiveMap ? this.background : new r.Color(0), this.useSpecularMap = this.options.useSpecularMap !== void 0 ? this.options.useSpecularMap : !1, this.specularColorIntensity = this.options.specularColorIntensity !== void 0 ? this.options.specularColorIntensity : 0, this.specularBackgroundIntensity = this.options.specularBackgroundIntensity !== void 0 ? this.options.specularBackgroundIntensity : 1;
  }
  async createMaterial(i = {}) {
    const t = new r.MeshLambertMaterial({
      ...this.materialOptions,
      ...i
    });
    if (this.useMap) {
      const e = await this.getMap_RT(), [n] = e;
      t.map = n.texture, this.renderTargets = e;
    }
    if (this.useAlphaMap) {
      const e = await this.getAlphaMap_RT(), [n] = e;
      t.alphaMap = n.texture, t.transparent = !0, this.renderTargets = e;
    }
    if (this.useEmissiveMap) {
      const e = await this.getEmissiveMap_RT(), [n] = e;
      t.emissiveMap = n.texture, this.renderTargets = e;
    }
    if (this.useSpecularMap) {
      const e = await this.getSpecularMap_RT(), [n] = e;
      t.specularMap = n.texture, this.renderTargets = e;
    }
    return t.userData.uniforms = this.uniforms, t.onBeforeCompile = (e, n) => {
      const { userData: { uniforms: s } } = t;
      e.uniforms = a.mergeUniforms(e.uniforms, s), e.fragmentShader = d.meshlambert_frag, this.renderTargets.map(({ rt: o, rtScene: l, rtCamera: c }) => {
        this.rtRender(n, o, l, c);
      });
    }, t;
  }
  async getMap_RT() {
    const [i, t, e] = await this.getRenderTarget();
    return [i, t, e];
  }
  async getAlphaMap_RT() {
    const [i, t, e] = await this.getRenderTarget({
      color: this.alphaSpace === "outer" ? a.getIntensityColor(1) : a.getIntensityColor(this.alphaIntensity),
      background: this.alphaSpace === "outer" ? a.getIntensityColor(this.alphaIntensity) : a.getIntensityColor(1)
    });
    return [i, t, e];
  }
  async getEmissiveMap_RT() {
    const i = this.emissiveColor, t = this.emissiveBackground, [e, n, s] = await this.getRenderTarget({
      color: i,
      background: t
    });
    return [e, n, s];
  }
  async getSpecularMap_RT() {
    const [i, t, e] = await this.getRenderTarget({
      color: a.getIntensityColor(this.specularColorIntensity),
      background: a.getIntensityColor(this.specularBackgroundIntensity)
    });
    return [i, t, e];
  }
}
class x extends a {
  constructor(i) {
    super(i), this.uniforms = {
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
  async createMaterial(i = {}) {
    const t = new r.MeshPhongMaterial({
      ...this.materialOptions,
      ...i
    });
    if (this.useMap) {
      const e = await this.getMap_RT(), [n] = e;
      t.map = n.texture, this.renderTargets = e;
    }
    if (this.useAlphaMap) {
      const e = await this.getAlphaMap_RT(), [n] = e;
      t.alphaMap = n.texture, t.transparent = !0, this.renderTargets = e;
    }
    if (this.useBumpMap) {
      const e = await this.getBumpMap_RT(), [n] = e;
      t.bumpMap = n.texture, this.renderTargets = e;
    }
    if (this.useDisplacementMap) {
      const e = await this.getDisplacementMap_RT(), [n] = e;
      t.displacementMap = n.texture, this.renderTargets = e;
    }
    if (this.useEmissiveMap) {
      const e = await this.getEmissiveMap_RT(), [n] = e;
      t.emissiveMap = n.texture, this.renderTargets = e;
    }
    if (this.useSpecularMap) {
      const e = await this.getSpecularMap_RT(), [n] = e;
      t.specularMap = n.texture, this.renderTargets = e;
    }
    return t.userData.uniforms = this.uniforms, t.onBeforeCompile = (e, n) => {
      const { userData: { uniforms: s } } = t;
      e.uniforms = a.mergeUniforms(e.uniforms, s), e.fragmentShader = d.meshphong_frag, e.vertexShader = d.meshphong_vert, this.renderTargets.map(({ rt: o, rtScene: l, rtCamera: c }) => {
        this.rtRender(n, o, l, c);
      });
    }, t;
  }
  async getMap_RT() {
    const [i, t, e] = await this.getRenderTarget();
    return [i, t, e];
  }
  async getAlphaMap_RT() {
    const [i, t, e] = await this.getRenderTarget({
      color: this.alphaSpace === "outer" ? a.getIntensityColor(1) : a.getIntensityColor(this.alphaIntensity),
      background: this.alphaSpace === "outer" ? a.getIntensityColor(this.alphaIntensity) : a.getIntensityColor(1)
    });
    return [i, t, e];
  }
  async getBumpMap_RT() {
    const i = this.bumpSpace === "outer" ? a.getIntensityColor(0) : a.getIntensityColor(this.bumpIntensity), t = this.bumpSpace === "outer" ? a.getIntensityColor(this.bumpIntensity) : a.getIntensityColor(0), [e, n, s] = await this.getRenderTarget({
      color: i,
      background: t
    });
    return [e, n, s];
  }
  async getDisplacementMap_RT() {
    const i = this.displacementSpace === "outer" ? a.getIntensityColor(0) : a.getIntensityColor(this.displacementIntensity), t = this.displacementSpace === "outer" ? a.getIntensityColor(this.displacementIntensity) : a.getIntensityColor(0), [e, n, s] = await this.getRenderTarget({
      color: i,
      background: t
    });
    return [e, n, s];
  }
  async getEmissiveMap_RT() {
    const i = this.emissiveColor, t = this.emissiveBackground, [e, n, s] = await this.getRenderTarget({
      color: i,
      background: t
    });
    return [e, n, s];
  }
  async getSpecularMap_RT() {
    const [i, t, e] = await this.getRenderTarget({
      color: a.getIntensityColor(this.specularColorIntensity),
      background: a.getIntensityColor(this.specularBackgroundIntensity)
    });
    return [i, t, e];
  }
}
class T extends a {
  constructor(i) {
    super(i), this.uniforms = {
      ...this.uniforms
    }, this.materialOptions = {
      ...this.options.materialOptions
    }, this.useBumpMap = this.options.useBumpMap !== void 0 ? this.options.useBumpMap : !1, this.bumpSpace = this.options.bumpSpace !== void 0 ? this.options.bumpSpace === "outer" || this.options.bumpSpace === "inner" ? this.options.bumpSpace : (function() {
      throw new Error('Valid values for bumpSpace are: "outer" to alter the background perceived depth, either "inner" to alter the perceived depth of text.');
    })() : "inner", this.bumpIntensity = this.options.bumpIntensity !== void 0 && this.useBumpMap ? this.options.bumpIntensity : 1, this.useDisplacementMap = this.options.useDisplacementMap !== void 0 ? this.options.useDisplacementMap : !1, this.displacementSpace = this.options.displacementSpace !== void 0 ? this.options.displacementSpace === "outer" || this.options.displacementSpace === "inner" ? this.options.displacementSpace : (function() {
      throw new Error('Valid values for bumpSpace are: "outer" to alter the background perceived depth, either "inner" to alter the perceived depth of text.');
    })() : "inner", this.displacementIntensity = this.options.displacementIntensity !== void 0 && this.useDisplacementMap ? this.options.displacementIntensity : 1;
  }
  async createMaterial(i = {}) {
    const t = new r.MeshNormalMaterial({
      ...this.materialOptions,
      ...i
    });
    if (this.useBumpMap) {
      const e = await this.getBumpMap_RT(), [n] = e;
      t.bumpMap = n.texture, this.renderTargets = e;
    }
    if (this.useDisplacementMap) {
      const e = await this.getDisplacementMap_RT(), [n] = e;
      t.displacementMap = n.texture, this.renderTargets = e;
    }
    return t.userData.uniforms = this.uniforms, t.onBeforeCompile = (e, n) => {
      const { userData: { uniforms: s } } = t;
      e.uniforms = a.mergeUniforms(e.uniforms, s), e.fragmentShader = d.normal_frag, e.vertexShader = d.normal_vert, this.renderTargets.map(({ rt: o, rtScene: l, rtCamera: c }) => {
        this.rtRender(n, o, l, c);
      });
    }, t;
  }
  async getBumpMap_RT() {
    const i = this.bumpSpace === "outer" ? a.getIntensityColor(0) : a.getIntensityColor(this.bumpIntensity), t = this.bumpSpace === "outer" ? a.getIntensityColor(this.bumpIntensity) : a.getIntensityColor(0), [e, n, s] = await this.getRenderTarget({
      color: i,
      background: t
    });
    return [e, n, s];
  }
  async getDisplacementMap_RT() {
    const i = this.displacementSpace === "outer" ? a.getIntensityColor(0) : a.getIntensityColor(this.displacementIntensity), t = this.displacementSpace === "outer" ? a.getIntensityColor(this.displacementIntensity) : a.getIntensityColor(0), [e, n, s] = await this.getRenderTarget({
      color: i,
      background: t
    });
    return [e, n, s];
  }
}
class b extends a {
  constructor(i) {
    super(i), this.uniforms = {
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
  async createMaterial(i = {}) {
    const t = new r.MeshStandardMaterial({
      ...this.materialOptions,
      ...i
    });
    if (this.useMap) {
      const e = await this.getMap_RT(), [n] = e;
      t.map = n.texture, this.renderTargets = e;
    }
    if (this.useAlphaMap) {
      const e = await this.getAlphaMap_RT(), [n] = e;
      t.alphaMap = n.texture, t.transparent = !0, this.renderTargets = e;
    }
    if (this.useMetalnessMap || this.useRoughnessMap) {
      const e = await this.getMetalnessRoughnessMap_RT(), [n] = e;
      this.useMetalnessMap && (t.metalnessMap = n.texture), this.useRoughnessMap && (t.roughnessMap = n.texture), this.renderTargets = e;
    }
    if (this.useBumpMap) {
      const e = await this.getBumpMap_RT(), [n] = e;
      t.bumpMap = n.texture, this.renderTargets = e;
    }
    if (this.useDisplacementMap) {
      const e = await this.getDisplacementMap_RT(), [n] = e;
      t.displacementMap = n.texture, this.renderTargets = e;
    }
    if (this.useEmissiveMap) {
      const e = await this.getEmissiveMap_RT(), [n] = e;
      t.emissiveMap = n.texture, this.renderTargets = e;
    }
    return t.userData.uniforms = this.uniforms, t.onBeforeCompile = (e, n) => {
      const { userData: { uniforms: s } } = t;
      e.uniforms = a.mergeUniforms(e.uniforms, s), e.fragmentShader = d.meshstandard_frag, e.vertexShader = d.meshstandard_vert, this.renderTargets.map(({ rt: o, rtScene: l, rtCamera: c }) => {
        this.rtRender(n, o, l, c);
      });
    }, t;
  }
  async getMap_RT() {
    const [i, t, e] = await this.getRenderTarget();
    return [i, t, e];
  }
  async getAlphaMap_RT() {
    const [i, t, e] = await this.getRenderTarget({
      color: this.alphaSpace === "outer" ? a.getIntensityColor(1) : a.getIntensityColor(this.alphaIntensity),
      background: this.alphaSpace === "outer" ? a.getIntensityColor(this.alphaIntensity) : a.getIntensityColor(1)
    });
    return [i, t, e];
  }
  async getMetalnessRoughnessMap_RT() {
    const i = this.metalnessSpace === "outer" ? a.getIntensityColor(0) : a.getIntensityColor(this.metalnessIntensity, "b"), t = this.metalnessSpace === "outer" ? a.getIntensityColor(this.metalnessIntensity, "b") : a.getIntensityColor(0), e = this.roughnessSpace === "outer" ? a.getIntensityColor(0) : a.getIntensityColor(this.roughnessIntensity, "g"), n = this.roughnessSpace === "outer" ? a.getIntensityColor(this.roughnessIntensity, "g") : a.getIntensityColor(0), [s, o, l] = await this.getRenderTarget({
      color: a.addHexColor(i, e),
      background: a.addHexColor(t, n)
    });
    return [s, o, l];
  }
  async getBumpMap_RT() {
    const i = this.bumpSpace === "outer" ? a.getIntensityColor(0) : a.getIntensityColor(this.bumpIntensity), t = this.bumpSpace === "outer" ? a.getIntensityColor(this.bumpIntensity) : a.getIntensityColor(0), [e, n, s] = await this.getRenderTarget({
      color: i,
      background: t
    });
    return [e, n, s];
  }
  async getDisplacementMap_RT() {
    const i = this.displacementSpace === "outer" ? a.getIntensityColor(0) : a.getIntensityColor(this.displacementIntensity), t = this.displacementSpace === "outer" ? a.getIntensityColor(this.displacementIntensity) : a.getIntensityColor(0), [e, n, s] = await this.getRenderTarget({
      color: i,
      background: t
    });
    return [e, n, s];
  }
  async getEmissiveMap_RT() {
    const i = this.emissiveColor, t = this.emissiveBackground, [e, n, s] = await this.getRenderTarget({
      color: i,
      background: t
    });
    return [e, n, s];
  }
}
class C extends a {
  constructor(i) {
    super(i), this.uniforms = {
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
  async createMaterial(i = {}) {
    const t = new r.MeshToonMaterial({
      ...this.materialOptions,
      ...i
    });
    if (this.useMap) {
      const e = await this.getMap_RT(), [n] = e;
      t.map = n.texture, this.renderTargets = e;
    }
    if (this.useAlphaMap) {
      const e = await this.getAlphaMap_RT(), [n] = e;
      t.alphaMap = n.texture, t.transparent = !0, this.renderTargets = e;
    }
    if (this.useBumpMap) {
      const e = await this.getBumpMap_RT(), [n] = e;
      t.bumpMap = n.texture, this.renderTargets = e;
    }
    if (this.useDisplacementMap) {
      const e = await this.getDisplacementMap_RT(), [n] = e;
      t.displacementMap = n.texture, this.renderTargets = e;
    }
    if (this.useEmissiveMap) {
      const e = await this.getEmissiveMap_RT(), [n] = e;
      t.emissiveMap = n.texture, this.renderTargets = e;
    }
    if (this.useSpecularMap) {
      const e = await this.getSpecularMap_RT(), [n] = e;
      t.specularMap = n.texture, this.renderTargets = e;
    }
    return t.userData.uniforms = this.uniforms, t.onBeforeCompile = (e, n) => {
      const { userData: { uniforms: s } } = t;
      e.uniforms = a.mergeUniforms(e.uniforms, s), e.fragmentShader = d.meshtoon_frag, e.vertexShader = d.meshtoon_vert, this.renderTargets.map(({ rt: o, rtScene: l, rtCamera: c }) => {
        this.rtRender(n, o, l, c);
      });
    }, t;
  }
  async getMap_RT() {
    const [i, t, e] = await this.getRenderTarget();
    return [i, t, e];
  }
  async getAlphaMap_RT() {
    const [i, t, e] = await this.getRenderTarget({
      color: this.alphaSpace === "outer" ? a.getIntensityColor(1) : a.getIntensityColor(this.alphaIntensity),
      background: this.alphaSpace === "outer" ? a.getIntensityColor(this.alphaIntensity) : a.getIntensityColor(1)
    });
    return [i, t, e];
  }
  async getBumpMap_RT() {
    const i = this.bumpSpace === "outer" ? a.getIntensityColor(0) : a.getIntensityColor(this.bumpIntensity), t = this.bumpSpace === "outer" ? a.getIntensityColor(this.bumpIntensity) : a.getIntensityColor(0), [e, n, s] = await this.getRenderTarget({
      color: i,
      background: t
    });
    return [e, n, s];
  }
  async getDisplacementMap_RT() {
    const i = this.displacementSpace === "outer" ? a.getIntensityColor(0) : a.getIntensityColor(this.displacementIntensity), t = this.displacementSpace === "outer" ? a.getIntensityColor(this.displacementIntensity) : a.getIntensityColor(0), [e, n, s] = await this.getRenderTarget({
      color: i,
      background: t
    });
    return [e, n, s];
  }
  async getEmissiveMap_RT() {
    const i = this.emissiveColor, t = this.emissiveBackground, [e, n, s] = await this.getRenderTarget({
      color: i,
      background: t
    });
    return [e, n, s];
  }
  async getSpecularMap_RT() {
    const [i, t, e] = await this.getRenderTarget({
      color: a.getIntensityColor(this.specularColorIntensity),
      background: a.getIntensityColor(this.specularBackgroundIntensity)
    });
    return [i, t, e];
  }
}
export {
  M as BasicType,
  S as LambertType,
  T as NormalType,
  x as PhongType,
  b as StandardType,
  C as ToonType,
  a as Type
};
//# sourceMappingURL=index.es.js.map
