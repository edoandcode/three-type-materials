import * as THREE_2 from 'three';

export declare class BasicType extends Type {
    constructor(options: TypeOptions);
    createMaterial(materialOptions?: Record<string, unknown>): Promise<THREE_2.MeshBasicMaterial>;
    getMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getAlphaMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
}

export declare class LambertType extends Type {
    constructor(options: TypeOptions);
    createMaterial(materialOptions?: Record<string, unknown>): Promise<THREE_2.MeshLambertMaterial>;
    getMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getAlphaMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getEmissiveMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getSpecularMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
}

export declare class NormalType extends Type {
    constructor(options: TypeOptions);
    createMaterial(materialOptions?: Record<string, unknown>): Promise<THREE_2.MeshNormalMaterial>;
    getBumpMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getDisplacementMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
}

export declare class PhongType extends Type {
    constructor(options: TypeOptions);
    createMaterial(materialOptions?: Record<string, unknown>): Promise<THREE_2.MeshPhongMaterial>;
    getMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getAlphaMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getBumpMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getDisplacementMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getEmissiveMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getSpecularMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
}

export declare class StandardType extends Type {
    constructor(options: TypeOptions);
    createMaterial(materialOptions?: Record<string, unknown>): Promise<THREE_2.MeshStandardMaterial>;
    getMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getAlphaMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getMetalnessRoughnessMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getBumpMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getDisplacementMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getEmissiveMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
}

export declare class ToonType extends Type {
    constructor(options: TypeOptions);
    createMaterial(materialOptions?: Record<string, unknown>): Promise<THREE_2.MeshToonMaterial>;
    getMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getAlphaMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getBumpMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getDisplacementMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getEmissiveMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    getSpecularMap_RT(): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
}

export declare class Type {
    options: TypeOptions;
    fnt: string;
    png: string;
    GLSLversion: string;
    text: string;
    color: THREE_2.Color | string | number;
    background: THREE_2.Color | string | number;
    transform: Required<TypeTransform>;
    axisHelper: boolean;
    time: number;
    uniforms: Record<string, THREE_2.IUniform>;
    materialOptions: Record<string, unknown>;
    vShader: string;
    fShader: string;
    renderTargets: any;
    material?: THREE_2.Material & {
        uniforms?: Record<string, THREE_2.IUniform>;
    };
    glyphs?: unknown;
    useMap: boolean;
    useAlphaMap: boolean;
    alphaSpace: 'inner' | 'outer';
    alphaIntensity: number;
    useBumpMap: boolean;
    bumpSpace: 'inner' | 'outer';
    bumpIntensity: number;
    useDisplacementMap: boolean;
    displacementSpace: 'inner' | 'outer';
    displacementIntensity: number;
    useEmissiveMap: boolean;
    emissiveColor: THREE_2.Color | string | number;
    emissiveBackground: THREE_2.Color | string | number;
    useSpecularMap: boolean;
    specularColorIntensity: number;
    specularBackgroundIntensity: number;
    useMetalnessMap: boolean;
    metalnessSpace: 'inner' | 'outer';
    metalnessIntensity: number;
    useRoughnessMap: boolean;
    roughnessSpace: 'inner' | 'outer';
    roughnessIntensity: number;
    constructor(options: TypeOptions);
    update(time: number): void;
    getGlyphs(): Promise<unknown>;
    getTexture(): Promise<THREE_2.Texture>;
    getTextGeometry(text?: string): Promise<THREE_2.BufferGeometry>;
    getTextMaterial(color?: THREE_2.Color | string | number): Promise<THREE_2.Material>;
    getMesh(text?: string, color?: THREE_2.Color | string | number, transform?: TypeTransform): Promise<THREE_2.Mesh>;
    getRenderTarget(options?: Partial<TypeOptions>): Promise<[THREE_2.WebGLRenderTarget, THREE_2.Scene, THREE_2.PerspectiveCamera]>;
    createMaterial(_materialOptions?: Record<string, unknown>): Promise<THREE_2.Material>;
    getMaterial(materialOptions?: Record<string, unknown>): Promise<THREE_2.Material>;
    rtRender(renderer: THREE_2.WebGLRenderer, rt: THREE_2.WebGLRenderTarget, rtScene: THREE_2.Scene, rtCamera: THREE_2.Camera): void;
    static mergeUniforms(...uniforms: Array<Record<string, THREE_2.IUniform>>): Record<string, THREE_2.IUniform>;
    static getIntensityColor(intensity: number, channels?: string): string;
    static addHexColor(c1: string, c2: string): string;
}

export declare interface TypeOptions {
    fnt: string;
    png: string;
    GLSLversion?: string;
    text?: string;
    color?: THREE_2.Color | string | number;
    background?: THREE_2.Color | string | number;
    transform?: TypeTransform;
    axisHelper?: boolean;
    uniforms?: Record<string, THREE_2.IUniform>;
    materialOptions?: Record<string, unknown>;
    MyVertexShader?: string;
    MyFragmentShader?: string;
    zoom?: number;
    useMap?: boolean;
    useAlphaMap?: boolean;
    alphaSpace?: 'inner' | 'outer';
    alphaIntensity?: number;
    useBumpMap?: boolean;
    bumpSpace?: 'inner' | 'outer';
    bumpIntensity?: number;
    useDisplacementMap?: boolean;
    displacementSpace?: 'inner' | 'outer';
    displacementIntensity?: number;
    useEmissiveMap?: boolean;
    emissiveColor?: THREE_2.Color | string | number;
    emissiveBackground?: THREE_2.Color | string | number;
    useSpecularMap?: boolean;
    specularColorIntensity?: number;
    specularBackgroundIntensity?: number;
    useMetalnessMap?: boolean;
    metalnessSpace?: 'inner' | 'outer';
    metalnessIntensity?: number;
    useRoughnessMap?: boolean;
    roughnessSpace?: 'inner' | 'outer';
    roughnessIntensity?: number;
}

export declare interface TypeTransform {
    scale?: THREE_2.Vector2;
    translate?: THREE_2.Vector3;
    rotate?: THREE_2.Vector3;
}

export { }
