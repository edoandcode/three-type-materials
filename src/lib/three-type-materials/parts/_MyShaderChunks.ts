export const MyShaderChunks = {
    map_fragment: 
    `
        #ifdef USE_MAP
            vec2 dynamicMapUv = fract( vMapUv * uRepeat + vec2( uTime ) * uTimeXY );
            vec4 sampledDiffuseColor = texture2D( map, dynamicMapUv );
            #ifdef DECODE_VIDEO_TEXTURE
                sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
            #endif
            diffuseColor *= sampledDiffuseColor;
        #endif
    `,
    alphamap_fragment: 
    `
        #ifdef USE_ALPHAMAP
            vec2 dynamicAlphaMapUv = fract( vAlphaMapUv * uRepeat + vec2( uTime ) * uTimeXY );
            diffuseColor.a *= texture2D( alphaMap, dynamicAlphaMapUv ).g;
        #endif
    `,
    emissivemap_fragment: 
    `
        #ifdef USE_EMISSIVEMAP
            vec2 dynamicEmissiveMapUv = fract( vEmissiveMapUv * uRepeat + vec2( uTime ) * uTimeXY );
            vec4 emissiveColor = texture2D( emissiveMap, dynamicEmissiveMapUv );
            #ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
                emissiveColor = sRGBTransferEOTF( emissiveColor );
            #endif
            totalEmissiveRadiance *= emissiveColor.rgb;
        #endif
    `,
    specularmap_fragment: 
    `
        float specularStrength;
        #ifdef USE_SPECULARMAP
            vec2 dynamicSpecularMapUv = fract( vSpecularMapUv * uRepeat + vec2( uTime ) * uTimeXY );
            vec4 texelSpecular = texture2D( specularMap, dynamicSpecularMapUv );
            specularStrength = texelSpecular.r;
        #else
            specularStrength = 1.0;
        #endif
    `,
    bumpmap_pars_fragment: 
    `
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
    displacementmap_vertex: 
    `
        #ifdef USE_DISPLACEMENTMAP
            vec2 dynamicDisplacementMapUv = fract( vDisplacementMapUv * uRepeat + vec2( uTime ) * uTimeXY );
            transformed += normalize( objectNormal ) * ( texture2D( displacementMap, dynamicDisplacementMapUv ).x * displacementScale + displacementBias );
        #endif
    `,
    metalnessmap_fragment:
    `
        float metalnessFactor = metalness;
            #ifdef USE_METALNESSMAP
            vec2 dynamicMetalnessMapUv = fract( vMetalnessMapUv * uRepeat + vec2( uTime ) * uTimeXY );
            vec4 texelMetalness = texture2D( metalnessMap, dynamicMetalnessMapUv );
            // reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
            metalnessFactor = texelMetalness.b;
        #endif
    `,
    roughnessmap_fragment:
    `
        float roughnessFactor = roughness;
        #ifdef USE_ROUGHNESSMAP
            vec2 dynamicRoughnessMapUv = fract( vRoughnessMapUv * uRepeat + vec2( uTime ) * uTimeXY );
            vec4 texelRoughness = texture2D( roughnessMap, dynamicRoughnessMapUv );
            // reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
            roughnessFactor = texelRoughness.g;
        #endif
    `
};
