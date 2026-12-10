import * as THREE from 'three';
import { MyShaderChunks } from './_MyShaderChunks';
import { MyUniformsLib } from './_MyUniformsLib';

type ShaderPair = {
    vertexShader: string;
    fragmentShader: string;
};

function addDynamicUniforms(shader: ShaderPair): ShaderPair {
    const uniforms = MyUniformsLib.my_uv;

    let vertexShader = shader.vertexShader.replace(
        '#include <common>',
        `#include <common>\n${uniforms}`
    );
    let fragmentShader = shader.fragmentShader.replace(
        '#include <common>',
        `#include <common>\n${uniforms}`
    );

    // MeshNormalMaterial's fragment shader has no <common> include.
    if (!fragmentShader.includes(uniforms)) {
        fragmentShader = fragmentShader.replace(
            '#include <uv_pars_fragment>',
            `#include <uv_pars_fragment>\n${uniforms}`
        );
    }

    return { vertexShader, fragmentShader };
}

function replaceChunk(source: string, chunk: string, replacement: string): string {
    return source.replace(`#include <${chunk}>`, replacement);
}

function createShader(shader: ShaderPair): ShaderPair {
    let { vertexShader, fragmentShader } = addDynamicUniforms(shader);

    fragmentShader = replaceChunk(fragmentShader, 'map_fragment', MyShaderChunks.map_fragment);
    fragmentShader = replaceChunk(fragmentShader, 'alphamap_fragment', MyShaderChunks.alphamap_fragment);
    fragmentShader = replaceChunk(fragmentShader, 'emissivemap_fragment', MyShaderChunks.emissivemap_fragment);
    fragmentShader = replaceChunk(fragmentShader, 'specularmap_fragment', MyShaderChunks.specularmap_fragment);
    fragmentShader = replaceChunk(fragmentShader, 'bumpmap_pars_fragment', MyShaderChunks.bumpmap_pars_fragment);
    fragmentShader = replaceChunk(fragmentShader, 'roughnessmap_fragment', MyShaderChunks.roughnessmap_fragment);
    fragmentShader = replaceChunk(fragmentShader, 'metalnessmap_fragment', MyShaderChunks.metalnessmap_fragment);
    vertexShader = replaceChunk(vertexShader, 'displacementmap_vertex', MyShaderChunks.displacementmap_vertex);

    return { vertexShader, fragmentShader };
}

const basic = createShader(THREE.ShaderLib.basic);
const lambert = createShader(THREE.ShaderLib.lambert);
const phong = createShader(THREE.ShaderLib.phong);
const standard = createShader(THREE.ShaderLib.standard);
const toon = createShader(THREE.ShaderLib.toon);
const normal = createShader(THREE.ShaderLib.normal);

export const MyShaderLib = {
    meshbasic_vert: basic.vertexShader,
    meshbasic_frag: basic.fragmentShader,
    meshlambert_vert: lambert.vertexShader,
    meshlambert_frag: lambert.fragmentShader,
    meshphong_vert: phong.vertexShader,
    meshphong_frag: phong.fragmentShader,
    meshstandard_vert: standard.vertexShader,
    meshstandard_frag: standard.fragmentShader,
    meshtoon_vert: toon.vertexShader,
    meshtoon_frag: toon.fragmentShader,
    normal_vert: normal.vertexShader,
    normal_frag: normal.fragmentShader,
};
