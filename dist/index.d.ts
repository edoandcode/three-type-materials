import * as THREE from 'three';

export declare class BasicType extends Type {
    constructor(options: TypeOptions);
    createMaterial(materialOptions?: Record<string, unknown>): Promise<THREE.MeshBasicMaterial>;
    getMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getAlphaMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
}

export declare class LambertType extends Type {
    constructor(options: TypeOptions);
    createMaterial(materialOptions?: Record<string, unknown>): Promise<THREE.MeshLambertMaterial>;
    getMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getAlphaMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getEmissiveMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getSpecularMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
}

export declare class NormalType extends Type {
    constructor(options: TypeOptions);
    createMaterial(materialOptions?: Record<string, unknown>): Promise<THREE.MeshNormalMaterial>;
    getBumpMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getDisplacementMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
}

export declare class PhongType extends Type {
    constructor(options: TypeOptions);
    createMaterial(materialOptions?: Record<string, unknown>): Promise<THREE.MeshPhongMaterial>;
    getMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getAlphaMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getBumpMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getDisplacementMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getEmissiveMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getSpecularMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
}

export declare class StandardType extends Type {
    constructor(options: TypeOptions);
    createMaterial(materialOptions?: Record<string, unknown>): Promise<THREE.MeshStandardMaterial>;
    getMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getAlphaMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getMetalnessRoughnessMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getBumpMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getDisplacementMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getEmissiveMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
}

export declare class ToonType extends Type {
    constructor(options: TypeOptions);
    createMaterial(materialOptions?: Record<string, unknown>): Promise<THREE.MeshToonMaterial>;
    getMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getAlphaMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getBumpMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getDisplacementMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getEmissiveMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    getSpecularMap_RT(): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
}

export declare class Type {
    options: TypeOptions;
    fnt: string;
    png: string;
    GLSLversion: string;
    text: string;
    color: THREE.Color | string | number;
    background: THREE.Color | string | number;
    transform: Required<TypeTransform>;
    axisHelper: boolean;
    time: number;
    uniforms: Record<string, THREE.IUniform>;
    materialOptions: Record<string, unknown>;
    vShader: string;
    fShader: string;
    renderTargets: any;
    material?: THREE.Material & {
        uniforms?: Record<string, THREE.IUniform>;
    };
    glyphs?: unknown;
    useMap: boolean;
    useAlphaMap: boolean;
    alphaSpace: "inner" | "outer";
    alphaIntensity: number;
    useBumpMap: boolean;
    bumpSpace: "inner" | "outer";
    bumpIntensity: number;
    useDisplacementMap: boolean;
    displacementSpace: "inner" | "outer";
    displacementIntensity: number;
    useEmissiveMap: boolean;
    emissiveColor: THREE.Color | string | number;
    emissiveBackground: THREE.Color | string | number;
    useSpecularMap: boolean;
    specularColorIntensity: number;
    specularBackgroundIntensity: number;
    useMetalnessMap: boolean;
    metalnessSpace: "inner" | "outer";
    metalnessIntensity: number;
    useRoughnessMap: boolean;
    roughnessSpace: "inner" | "outer";
    roughnessIntensity: number;
    constructor(options: TypeOptions);
    update(time: number): void;
    getGlyphs(): Promise<unknown>;
    getTexture(): Promise<THREE.Texture>;
    getTextGeometry(text?: string): Promise<THREE.BufferGeometry>;
    getTextMaterial(color?: THREE.Color | string | number): Promise<THREE.Material>;
    getMesh(text?: string, color?: THREE.Color | string | number, transform?: TypeTransform): Promise<THREE.Mesh>;
    getRenderTarget(options?: Partial<TypeOptions>): Promise<[THREE.WebGLRenderTarget, THREE.Scene, THREE.PerspectiveCamera]>;
    createMaterial(_materialOptions?: Record<string, unknown>): Promise<THREE.Material>;
    getMaterial(materialOptions?: Record<string, unknown>): Promise<THREE.Material>;
    rtRender(renderer: THREE.WebGLRenderer, rt: THREE.WebGLRenderTarget, rtScene: THREE.Scene, rtCamera: THREE.Camera): void;
    static mergeUniforms(...uniforms: Array<Record<string, THREE.IUniform>>): Record<string, THREE.IUniform>;
    static getIntensityColor(intensity: number, channels?: string): string;
    static addHexColor(c1: string, c2: string): string;
}

export declare interface TypeOptions {
    fnt: string;
    png: string;
    GLSLversion?: string;
    text?: string;
    color?: THREE.Color | string | number;
    background?: THREE.Color | string | number;
    transform?: TypeTransform;
    axisHelper?: boolean;
    uniforms?: Record<string, THREE.IUniform>;
    materialOptions?: Record<string, unknown>;
    MyVertexShader?: string;
    MyFragmentShader?: string;
    zoom?: number;
    useMap?: boolean;
    useAlphaMap?: boolean;
    alphaSpace?: "inner" | "outer";
    alphaIntensity?: number;
    useBumpMap?: boolean;
    bumpSpace?: "inner" | "outer";
    bumpIntensity?: number;
    useDisplacementMap?: boolean;
    displacementSpace?: "inner" | "outer";
    displacementIntensity?: number;
    useEmissiveMap?: boolean;
    emissiveColor?: THREE.Color | string | number;
    emissiveBackground?: THREE.Color | string | number;
    useSpecularMap?: boolean;
    specularColorIntensity?: number;
    specularBackgroundIntensity?: number;
    useMetalnessMap?: boolean;
    metalnessSpace?: "inner" | "outer";
    metalnessIntensity?: number;
    useRoughnessMap?: boolean;
    roughnessSpace?: "inner" | "outer";
    roughnessIntensity?: number;
}

export declare interface TypeTransform {
    scale?: THREE.Vector2;
    translate?: THREE.Vector3;
    rotate?: THREE.Vector3;
}

export { }
