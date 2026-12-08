declare module 'load-bmfont' {
  const loadFont: (url: string, callback: (error: Error | null, font: unknown) => void) => void;
  export default loadFont;
}
declare module 'three-bmfont-text' {
  const createGeometry: (options: { font: unknown; text: string }) => import('three').BufferGeometry;
  export default createGeometry;
}
declare module 'three-bmfont-text/shaders/msdf.js' {
  const shader: (options: Record<string, unknown>) => Record<string, unknown>;
  export default shader;
}
