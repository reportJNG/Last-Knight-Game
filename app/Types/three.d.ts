/* eslint-disable @typescript-eslint/no-explicit-any */
// three ships no types and @types/three is not installed
declare module "three" {
  export class Scene {
    constructor(...args: any[]);
    [key: string]: any;
  }
  export class OrthographicCamera {
    constructor(...args: any[]);
    [key: string]: any;
  }
  export class WebGLRenderer {
    constructor(...args: any[]);
    [key: string]: any;
  }
  export class PlaneGeometry {
    constructor(...args: any[]);
    [key: string]: any;
  }
  export class ShaderMaterial {
    constructor(...args: any[]);
    [key: string]: any;
  }
  export class Mesh {
    constructor(...args: any[]);
    [key: string]: any;
  }
  export class Vector2 {
    constructor(...args: any[]);
    [key: string]: any;
  }
  export class Vector3 {
    constructor(...args: any[]);
    [key: string]: any;
  }
  export class Color {
    constructor(...args: any[]);
    [key: string]: any;
  }
}
