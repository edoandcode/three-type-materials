# three-type-materials

Create typography textures and apply them to Three.js materials. The package includes TypeScript declarations and is configured for the private GitHub Packages registry.

![Three.js typography materials](https://raw.githubusercontent.com/edoandcode/three-type-materials/main/src/demo/assets/images/typeMat.jpg)

## Install

Authenticate with GitHub Packages and configure the `@edoandcode` scope to use `https://npm.pkg.github.com`, then install the package and its Three.js peer dependency:

```sh
npm install @edoandcode/three-type-materials three
```

## Usage

Provide URLs for a BMFont `.fnt` file and its texture `.png` file, then await `getMaterial()`:

```ts
import * as THREE from 'three';
import { BasicType } from '@edoandcode/three-type-materials';

const type = new BasicType({
  fnt: '/fonts/Montserrat-black.fnt',
  png: '/fonts/Montserrat-black.png',
  text: 'HELLO',
  color: 0xffffff,
});

const material = await type.getMaterial();
const mesh = new THREE.Mesh(new THREE.BoxGeometry(10, 10, 10), material);
scene.add(mesh);
```

Available classes: `BasicType`, `LambertType`, `PhongType`, `NormalType`, `StandardType`, and `ToonType`. They share the `TypeOptions` configuration; material-specific options are passed to `getMaterial()` using the corresponding Three.js material parameters. Call `update(time)` to update animated uniforms.

## Development

```sh
npm install
npm run dev       # start the browser demo
npm run build     # build ESM, CommonJS, and TypeScript declarations
npm test          # run TypeScript checks
```

The build output is written to `dist/`. The demo imports the library source directly from `src/lib/`.

## License

MIT
