var Deepslate = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // flat/entry.ts
  var entry_exports = {};
  __export(entry_exports, {
    BlockDefinition: () => BlockDefinition,
    BlockModel: () => BlockModel,
    BlockState: () => BlockState,
    Color: () => Color,
    Cull: () => Cull,
    Direction: () => Direction,
    Identifier: () => Identifier,
    Json: () => Json,
    Mesh: () => Mesh,
    Quad: () => Quad,
    TextureAtlas: () => TextureAtlas,
    Vector: () => Vector
  });

  // node_modules/gl-matrix/esm/common.js
  var common_exports = {};
  __export(common_exports, {
    ANGLE_ORDER: () => ANGLE_ORDER,
    ARRAY_TYPE: () => ARRAY_TYPE,
    EPSILON: () => EPSILON,
    RANDOM: () => RANDOM,
    equals: () => equals,
    round: () => round,
    setMatrixArrayType: () => setMatrixArrayType,
    toDegree: () => toDegree,
    toRadian: () => toRadian
  });
  var EPSILON = 1e-6;
  var ARRAY_TYPE = typeof Float32Array !== "undefined" ? Float32Array : Array;
  var RANDOM = Math.random;
  var ANGLE_ORDER = "zyx";
  function round(a) {
    if (a >= 0) return Math.round(a);
    return a % 0.5 === 0 ? Math.floor(a) : Math.round(a);
  }
  function setMatrixArrayType(type) {
    ARRAY_TYPE = type;
  }
  var degree = Math.PI / 180;
  var radian = 180 / Math.PI;
  function toRadian(a) {
    return a * degree;
  }
  function toDegree(a) {
    return a * radian;
  }
  function equals(a, b) {
    var tolerance = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : EPSILON;
    return Math.abs(a - b) <= tolerance * Math.max(1, Math.abs(a), Math.abs(b));
  }

  // node_modules/gl-matrix/esm/mat4.js
  var mat4_exports = {};
  __export(mat4_exports, {
    add: () => add,
    adjoint: () => adjoint,
    clone: () => clone,
    copy: () => copy,
    create: () => create,
    decompose: () => decompose,
    determinant: () => determinant,
    equals: () => equals2,
    exactEquals: () => exactEquals,
    frob: () => frob,
    fromQuat: () => fromQuat,
    fromQuat2: () => fromQuat2,
    fromRotation: () => fromRotation,
    fromRotationTranslation: () => fromRotationTranslation,
    fromRotationTranslationScale: () => fromRotationTranslationScale,
    fromRotationTranslationScaleOrigin: () => fromRotationTranslationScaleOrigin,
    fromScaling: () => fromScaling,
    fromTranslation: () => fromTranslation,
    fromValues: () => fromValues,
    fromXRotation: () => fromXRotation,
    fromYRotation: () => fromYRotation,
    fromZRotation: () => fromZRotation,
    frustum: () => frustum,
    getRotation: () => getRotation,
    getScaling: () => getScaling,
    getTranslation: () => getTranslation,
    identity: () => identity,
    invert: () => invert,
    lookAt: () => lookAt,
    mul: () => mul,
    multiply: () => multiply,
    multiplyScalar: () => multiplyScalar,
    multiplyScalarAndAdd: () => multiplyScalarAndAdd,
    ortho: () => ortho,
    orthoNO: () => orthoNO,
    orthoZO: () => orthoZO,
    perspective: () => perspective,
    perspectiveFromFieldOfView: () => perspectiveFromFieldOfView,
    perspectiveNO: () => perspectiveNO,
    perspectiveZO: () => perspectiveZO,
    rotate: () => rotate,
    rotateX: () => rotateX,
    rotateY: () => rotateY,
    rotateZ: () => rotateZ,
    scale: () => scale,
    set: () => set,
    str: () => str,
    sub: () => sub,
    subtract: () => subtract,
    targetTo: () => targetTo,
    translate: () => translate,
    transpose: () => transpose
  });
  function create() {
    var out = new ARRAY_TYPE(16);
    if (ARRAY_TYPE != Float32Array) {
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = 0;
      out[6] = 0;
      out[7] = 0;
      out[8] = 0;
      out[9] = 0;
      out[11] = 0;
      out[12] = 0;
      out[13] = 0;
      out[14] = 0;
    }
    out[0] = 1;
    out[5] = 1;
    out[10] = 1;
    out[15] = 1;
    return out;
  }
  function clone(a) {
    var out = new ARRAY_TYPE(16);
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    out[4] = a[4];
    out[5] = a[5];
    out[6] = a[6];
    out[7] = a[7];
    out[8] = a[8];
    out[9] = a[9];
    out[10] = a[10];
    out[11] = a[11];
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
    return out;
  }
  function copy(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    out[4] = a[4];
    out[5] = a[5];
    out[6] = a[6];
    out[7] = a[7];
    out[8] = a[8];
    out[9] = a[9];
    out[10] = a[10];
    out[11] = a[11];
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
    return out;
  }
  function fromValues(m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
    var out = new ARRAY_TYPE(16);
    out[0] = m00;
    out[1] = m01;
    out[2] = m02;
    out[3] = m03;
    out[4] = m10;
    out[5] = m11;
    out[6] = m12;
    out[7] = m13;
    out[8] = m20;
    out[9] = m21;
    out[10] = m22;
    out[11] = m23;
    out[12] = m30;
    out[13] = m31;
    out[14] = m32;
    out[15] = m33;
    return out;
  }
  function set(out, m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
    out[0] = m00;
    out[1] = m01;
    out[2] = m02;
    out[3] = m03;
    out[4] = m10;
    out[5] = m11;
    out[6] = m12;
    out[7] = m13;
    out[8] = m20;
    out[9] = m21;
    out[10] = m22;
    out[11] = m23;
    out[12] = m30;
    out[13] = m31;
    out[14] = m32;
    out[15] = m33;
    return out;
  }
  function identity(out) {
    out[0] = 1;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = 1;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = 1;
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
  }
  function transpose(out, a) {
    if (out === a) {
      var a01 = a[1], a02 = a[2], a03 = a[3];
      var a12 = a[6], a13 = a[7];
      var a23 = a[11];
      out[1] = a[4];
      out[2] = a[8];
      out[3] = a[12];
      out[4] = a01;
      out[6] = a[9];
      out[7] = a[13];
      out[8] = a02;
      out[9] = a12;
      out[11] = a[14];
      out[12] = a03;
      out[13] = a13;
      out[14] = a23;
    } else {
      out[0] = a[0];
      out[1] = a[4];
      out[2] = a[8];
      out[3] = a[12];
      out[4] = a[1];
      out[5] = a[5];
      out[6] = a[9];
      out[7] = a[13];
      out[8] = a[2];
      out[9] = a[6];
      out[10] = a[10];
      out[11] = a[14];
      out[12] = a[3];
      out[13] = a[7];
      out[14] = a[11];
      out[15] = a[15];
    }
    return out;
  }
  function invert(out, a) {
    var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    var b00 = a00 * a11 - a01 * a10;
    var b01 = a00 * a12 - a02 * a10;
    var b02 = a00 * a13 - a03 * a10;
    var b03 = a01 * a12 - a02 * a11;
    var b04 = a01 * a13 - a03 * a11;
    var b05 = a02 * a13 - a03 * a12;
    var b06 = a20 * a31 - a21 * a30;
    var b07 = a20 * a32 - a22 * a30;
    var b08 = a20 * a33 - a23 * a30;
    var b09 = a21 * a32 - a22 * a31;
    var b10 = a21 * a33 - a23 * a31;
    var b11 = a22 * a33 - a23 * a32;
    var det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (!det) {
      return null;
    }
    det = 1 / det;
    out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
    out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
    out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
    out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
    out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
    out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
    out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
    out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
    out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
    out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
    out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
    out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
    out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
    out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
    out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
    out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
    return out;
  }
  function adjoint(out, a) {
    var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    var b00 = a00 * a11 - a01 * a10;
    var b01 = a00 * a12 - a02 * a10;
    var b02 = a00 * a13 - a03 * a10;
    var b03 = a01 * a12 - a02 * a11;
    var b04 = a01 * a13 - a03 * a11;
    var b05 = a02 * a13 - a03 * a12;
    var b06 = a20 * a31 - a21 * a30;
    var b07 = a20 * a32 - a22 * a30;
    var b08 = a20 * a33 - a23 * a30;
    var b09 = a21 * a32 - a22 * a31;
    var b10 = a21 * a33 - a23 * a31;
    var b11 = a22 * a33 - a23 * a32;
    out[0] = a11 * b11 - a12 * b10 + a13 * b09;
    out[1] = a02 * b10 - a01 * b11 - a03 * b09;
    out[2] = a31 * b05 - a32 * b04 + a33 * b03;
    out[3] = a22 * b04 - a21 * b05 - a23 * b03;
    out[4] = a12 * b08 - a10 * b11 - a13 * b07;
    out[5] = a00 * b11 - a02 * b08 + a03 * b07;
    out[6] = a32 * b02 - a30 * b05 - a33 * b01;
    out[7] = a20 * b05 - a22 * b02 + a23 * b01;
    out[8] = a10 * b10 - a11 * b08 + a13 * b06;
    out[9] = a01 * b08 - a00 * b10 - a03 * b06;
    out[10] = a30 * b04 - a31 * b02 + a33 * b00;
    out[11] = a21 * b02 - a20 * b04 - a23 * b00;
    out[12] = a11 * b07 - a10 * b09 - a12 * b06;
    out[13] = a00 * b09 - a01 * b07 + a02 * b06;
    out[14] = a31 * b01 - a30 * b03 - a32 * b00;
    out[15] = a20 * b03 - a21 * b01 + a22 * b00;
    return out;
  }
  function determinant(a) {
    var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    var b0 = a00 * a11 - a01 * a10;
    var b1 = a00 * a12 - a02 * a10;
    var b2 = a01 * a12 - a02 * a11;
    var b3 = a20 * a31 - a21 * a30;
    var b4 = a20 * a32 - a22 * a30;
    var b5 = a21 * a32 - a22 * a31;
    var b6 = a00 * b5 - a01 * b4 + a02 * b3;
    var b7 = a10 * b5 - a11 * b4 + a12 * b3;
    var b8 = a20 * b2 - a21 * b1 + a22 * b0;
    var b9 = a30 * b2 - a31 * b1 + a32 * b0;
    return a13 * b6 - a03 * b7 + a33 * b8 - a23 * b9;
  }
  function multiply(out, a, b) {
    var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    var b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
    out[0] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[1] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[2] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[3] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    b0 = b[4];
    b1 = b[5];
    b2 = b[6];
    b3 = b[7];
    out[4] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[5] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[6] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[7] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    b0 = b[8];
    b1 = b[9];
    b2 = b[10];
    b3 = b[11];
    out[8] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[9] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[10] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[11] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    b0 = b[12];
    b1 = b[13];
    b2 = b[14];
    b3 = b[15];
    out[12] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[13] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[14] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[15] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    return out;
  }
  function translate(out, a, v) {
    var x = v[0], y = v[1], z = v[2];
    var a00, a01, a02, a03;
    var a10, a11, a12, a13;
    var a20, a21, a22, a23;
    if (a === out) {
      out[12] = a[0] * x + a[4] * y + a[8] * z + a[12];
      out[13] = a[1] * x + a[5] * y + a[9] * z + a[13];
      out[14] = a[2] * x + a[6] * y + a[10] * z + a[14];
      out[15] = a[3] * x + a[7] * y + a[11] * z + a[15];
    } else {
      a00 = a[0];
      a01 = a[1];
      a02 = a[2];
      a03 = a[3];
      a10 = a[4];
      a11 = a[5];
      a12 = a[6];
      a13 = a[7];
      a20 = a[8];
      a21 = a[9];
      a22 = a[10];
      a23 = a[11];
      out[0] = a00;
      out[1] = a01;
      out[2] = a02;
      out[3] = a03;
      out[4] = a10;
      out[5] = a11;
      out[6] = a12;
      out[7] = a13;
      out[8] = a20;
      out[9] = a21;
      out[10] = a22;
      out[11] = a23;
      out[12] = a00 * x + a10 * y + a20 * z + a[12];
      out[13] = a01 * x + a11 * y + a21 * z + a[13];
      out[14] = a02 * x + a12 * y + a22 * z + a[14];
      out[15] = a03 * x + a13 * y + a23 * z + a[15];
    }
    return out;
  }
  function scale(out, a, v) {
    var x = v[0], y = v[1], z = v[2];
    out[0] = a[0] * x;
    out[1] = a[1] * x;
    out[2] = a[2] * x;
    out[3] = a[3] * x;
    out[4] = a[4] * y;
    out[5] = a[5] * y;
    out[6] = a[6] * y;
    out[7] = a[7] * y;
    out[8] = a[8] * z;
    out[9] = a[9] * z;
    out[10] = a[10] * z;
    out[11] = a[11] * z;
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
    return out;
  }
  function rotate(out, a, rad, axis) {
    var x = axis[0], y = axis[1], z = axis[2];
    var len2 = Math.sqrt(x * x + y * y + z * z);
    var s, c, t;
    var a00, a01, a02, a03;
    var a10, a11, a12, a13;
    var a20, a21, a22, a23;
    var b00, b01, b02;
    var b10, b11, b12;
    var b20, b21, b22;
    if (len2 < EPSILON) {
      return null;
    }
    len2 = 1 / len2;
    x *= len2;
    y *= len2;
    z *= len2;
    s = Math.sin(rad);
    c = Math.cos(rad);
    t = 1 - c;
    a00 = a[0];
    a01 = a[1];
    a02 = a[2];
    a03 = a[3];
    a10 = a[4];
    a11 = a[5];
    a12 = a[6];
    a13 = a[7];
    a20 = a[8];
    a21 = a[9];
    a22 = a[10];
    a23 = a[11];
    b00 = x * x * t + c;
    b01 = y * x * t + z * s;
    b02 = z * x * t - y * s;
    b10 = x * y * t - z * s;
    b11 = y * y * t + c;
    b12 = z * y * t + x * s;
    b20 = x * z * t + y * s;
    b21 = y * z * t - x * s;
    b22 = z * z * t + c;
    out[0] = a00 * b00 + a10 * b01 + a20 * b02;
    out[1] = a01 * b00 + a11 * b01 + a21 * b02;
    out[2] = a02 * b00 + a12 * b01 + a22 * b02;
    out[3] = a03 * b00 + a13 * b01 + a23 * b02;
    out[4] = a00 * b10 + a10 * b11 + a20 * b12;
    out[5] = a01 * b10 + a11 * b11 + a21 * b12;
    out[6] = a02 * b10 + a12 * b11 + a22 * b12;
    out[7] = a03 * b10 + a13 * b11 + a23 * b12;
    out[8] = a00 * b20 + a10 * b21 + a20 * b22;
    out[9] = a01 * b20 + a11 * b21 + a21 * b22;
    out[10] = a02 * b20 + a12 * b21 + a22 * b22;
    out[11] = a03 * b20 + a13 * b21 + a23 * b22;
    if (a !== out) {
      out[12] = a[12];
      out[13] = a[13];
      out[14] = a[14];
      out[15] = a[15];
    }
    return out;
  }
  function rotateX(out, a, rad) {
    var s = Math.sin(rad);
    var c = Math.cos(rad);
    var a10 = a[4];
    var a11 = a[5];
    var a12 = a[6];
    var a13 = a[7];
    var a20 = a[8];
    var a21 = a[9];
    var a22 = a[10];
    var a23 = a[11];
    if (a !== out) {
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      out[3] = a[3];
      out[12] = a[12];
      out[13] = a[13];
      out[14] = a[14];
      out[15] = a[15];
    }
    out[4] = a10 * c + a20 * s;
    out[5] = a11 * c + a21 * s;
    out[6] = a12 * c + a22 * s;
    out[7] = a13 * c + a23 * s;
    out[8] = a20 * c - a10 * s;
    out[9] = a21 * c - a11 * s;
    out[10] = a22 * c - a12 * s;
    out[11] = a23 * c - a13 * s;
    return out;
  }
  function rotateY(out, a, rad) {
    var s = Math.sin(rad);
    var c = Math.cos(rad);
    var a00 = a[0];
    var a01 = a[1];
    var a02 = a[2];
    var a03 = a[3];
    var a20 = a[8];
    var a21 = a[9];
    var a22 = a[10];
    var a23 = a[11];
    if (a !== out) {
      out[4] = a[4];
      out[5] = a[5];
      out[6] = a[6];
      out[7] = a[7];
      out[12] = a[12];
      out[13] = a[13];
      out[14] = a[14];
      out[15] = a[15];
    }
    out[0] = a00 * c - a20 * s;
    out[1] = a01 * c - a21 * s;
    out[2] = a02 * c - a22 * s;
    out[3] = a03 * c - a23 * s;
    out[8] = a00 * s + a20 * c;
    out[9] = a01 * s + a21 * c;
    out[10] = a02 * s + a22 * c;
    out[11] = a03 * s + a23 * c;
    return out;
  }
  function rotateZ(out, a, rad) {
    var s = Math.sin(rad);
    var c = Math.cos(rad);
    var a00 = a[0];
    var a01 = a[1];
    var a02 = a[2];
    var a03 = a[3];
    var a10 = a[4];
    var a11 = a[5];
    var a12 = a[6];
    var a13 = a[7];
    if (a !== out) {
      out[8] = a[8];
      out[9] = a[9];
      out[10] = a[10];
      out[11] = a[11];
      out[12] = a[12];
      out[13] = a[13];
      out[14] = a[14];
      out[15] = a[15];
    }
    out[0] = a00 * c + a10 * s;
    out[1] = a01 * c + a11 * s;
    out[2] = a02 * c + a12 * s;
    out[3] = a03 * c + a13 * s;
    out[4] = a10 * c - a00 * s;
    out[5] = a11 * c - a01 * s;
    out[6] = a12 * c - a02 * s;
    out[7] = a13 * c - a03 * s;
    return out;
  }
  function fromTranslation(out, v) {
    out[0] = 1;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = 1;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = 1;
    out[11] = 0;
    out[12] = v[0];
    out[13] = v[1];
    out[14] = v[2];
    out[15] = 1;
    return out;
  }
  function fromScaling(out, v) {
    out[0] = v[0];
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = v[1];
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = v[2];
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
  }
  function fromRotation(out, rad, axis) {
    var x = axis[0], y = axis[1], z = axis[2];
    var len2 = Math.sqrt(x * x + y * y + z * z);
    var s, c, t;
    if (len2 < EPSILON) {
      return null;
    }
    len2 = 1 / len2;
    x *= len2;
    y *= len2;
    z *= len2;
    s = Math.sin(rad);
    c = Math.cos(rad);
    t = 1 - c;
    out[0] = x * x * t + c;
    out[1] = y * x * t + z * s;
    out[2] = z * x * t - y * s;
    out[3] = 0;
    out[4] = x * y * t - z * s;
    out[5] = y * y * t + c;
    out[6] = z * y * t + x * s;
    out[7] = 0;
    out[8] = x * z * t + y * s;
    out[9] = y * z * t - x * s;
    out[10] = z * z * t + c;
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
  }
  function fromXRotation(out, rad) {
    var s = Math.sin(rad);
    var c = Math.cos(rad);
    out[0] = 1;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = c;
    out[6] = s;
    out[7] = 0;
    out[8] = 0;
    out[9] = -s;
    out[10] = c;
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
  }
  function fromYRotation(out, rad) {
    var s = Math.sin(rad);
    var c = Math.cos(rad);
    out[0] = c;
    out[1] = 0;
    out[2] = -s;
    out[3] = 0;
    out[4] = 0;
    out[5] = 1;
    out[6] = 0;
    out[7] = 0;
    out[8] = s;
    out[9] = 0;
    out[10] = c;
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
  }
  function fromZRotation(out, rad) {
    var s = Math.sin(rad);
    var c = Math.cos(rad);
    out[0] = c;
    out[1] = s;
    out[2] = 0;
    out[3] = 0;
    out[4] = -s;
    out[5] = c;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = 1;
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
  }
  function fromRotationTranslation(out, q, v) {
    var x = q[0], y = q[1], z = q[2], w = q[3];
    var x2 = x + x;
    var y2 = y + y;
    var z2 = z + z;
    var xx = x * x2;
    var xy = x * y2;
    var xz = x * z2;
    var yy = y * y2;
    var yz = y * z2;
    var zz = z * z2;
    var wx = w * x2;
    var wy = w * y2;
    var wz = w * z2;
    out[0] = 1 - (yy + zz);
    out[1] = xy + wz;
    out[2] = xz - wy;
    out[3] = 0;
    out[4] = xy - wz;
    out[5] = 1 - (xx + zz);
    out[6] = yz + wx;
    out[7] = 0;
    out[8] = xz + wy;
    out[9] = yz - wx;
    out[10] = 1 - (xx + yy);
    out[11] = 0;
    out[12] = v[0];
    out[13] = v[1];
    out[14] = v[2];
    out[15] = 1;
    return out;
  }
  function fromQuat2(out, a) {
    var translation = new ARRAY_TYPE(3);
    var bx = -a[0], by = -a[1], bz = -a[2], bw = a[3], ax = a[4], ay = a[5], az = a[6], aw = a[7];
    var magnitude = bx * bx + by * by + bz * bz + bw * bw;
    if (magnitude > 0) {
      translation[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2 / magnitude;
      translation[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2 / magnitude;
      translation[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2 / magnitude;
    } else {
      translation[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2;
      translation[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2;
      translation[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2;
    }
    fromRotationTranslation(out, a, translation);
    return out;
  }
  function getTranslation(out, mat) {
    out[0] = mat[12];
    out[1] = mat[13];
    out[2] = mat[14];
    return out;
  }
  function getScaling(out, mat) {
    var m11 = mat[0];
    var m12 = mat[1];
    var m13 = mat[2];
    var m21 = mat[4];
    var m22 = mat[5];
    var m23 = mat[6];
    var m31 = mat[8];
    var m32 = mat[9];
    var m33 = mat[10];
    out[0] = Math.sqrt(m11 * m11 + m12 * m12 + m13 * m13);
    out[1] = Math.sqrt(m21 * m21 + m22 * m22 + m23 * m23);
    out[2] = Math.sqrt(m31 * m31 + m32 * m32 + m33 * m33);
    return out;
  }
  function getRotation(out, mat) {
    var scaling = new ARRAY_TYPE(3);
    getScaling(scaling, mat);
    var is1 = 1 / scaling[0];
    var is2 = 1 / scaling[1];
    var is3 = 1 / scaling[2];
    var sm11 = mat[0] * is1;
    var sm12 = mat[1] * is2;
    var sm13 = mat[2] * is3;
    var sm21 = mat[4] * is1;
    var sm22 = mat[5] * is2;
    var sm23 = mat[6] * is3;
    var sm31 = mat[8] * is1;
    var sm32 = mat[9] * is2;
    var sm33 = mat[10] * is3;
    var trace = sm11 + sm22 + sm33;
    var S = 0;
    if (trace > 0) {
      S = Math.sqrt(trace + 1) * 2;
      out[3] = 0.25 * S;
      out[0] = (sm23 - sm32) / S;
      out[1] = (sm31 - sm13) / S;
      out[2] = (sm12 - sm21) / S;
    } else if (sm11 > sm22 && sm11 > sm33) {
      S = Math.sqrt(1 + sm11 - sm22 - sm33) * 2;
      out[3] = (sm23 - sm32) / S;
      out[0] = 0.25 * S;
      out[1] = (sm12 + sm21) / S;
      out[2] = (sm31 + sm13) / S;
    } else if (sm22 > sm33) {
      S = Math.sqrt(1 + sm22 - sm11 - sm33) * 2;
      out[3] = (sm31 - sm13) / S;
      out[0] = (sm12 + sm21) / S;
      out[1] = 0.25 * S;
      out[2] = (sm23 + sm32) / S;
    } else {
      S = Math.sqrt(1 + sm33 - sm11 - sm22) * 2;
      out[3] = (sm12 - sm21) / S;
      out[0] = (sm31 + sm13) / S;
      out[1] = (sm23 + sm32) / S;
      out[2] = 0.25 * S;
    }
    return out;
  }
  function decompose(out_r, out_t, out_s, mat) {
    out_t[0] = mat[12];
    out_t[1] = mat[13];
    out_t[2] = mat[14];
    var m11 = mat[0];
    var m12 = mat[1];
    var m13 = mat[2];
    var m21 = mat[4];
    var m22 = mat[5];
    var m23 = mat[6];
    var m31 = mat[8];
    var m32 = mat[9];
    var m33 = mat[10];
    out_s[0] = Math.sqrt(m11 * m11 + m12 * m12 + m13 * m13);
    out_s[1] = Math.sqrt(m21 * m21 + m22 * m22 + m23 * m23);
    out_s[2] = Math.sqrt(m31 * m31 + m32 * m32 + m33 * m33);
    var is1 = 1 / out_s[0];
    var is2 = 1 / out_s[1];
    var is3 = 1 / out_s[2];
    var sm11 = m11 * is1;
    var sm12 = m12 * is2;
    var sm13 = m13 * is3;
    var sm21 = m21 * is1;
    var sm22 = m22 * is2;
    var sm23 = m23 * is3;
    var sm31 = m31 * is1;
    var sm32 = m32 * is2;
    var sm33 = m33 * is3;
    var trace = sm11 + sm22 + sm33;
    var S = 0;
    if (trace > 0) {
      S = Math.sqrt(trace + 1) * 2;
      out_r[3] = 0.25 * S;
      out_r[0] = (sm23 - sm32) / S;
      out_r[1] = (sm31 - sm13) / S;
      out_r[2] = (sm12 - sm21) / S;
    } else if (sm11 > sm22 && sm11 > sm33) {
      S = Math.sqrt(1 + sm11 - sm22 - sm33) * 2;
      out_r[3] = (sm23 - sm32) / S;
      out_r[0] = 0.25 * S;
      out_r[1] = (sm12 + sm21) / S;
      out_r[2] = (sm31 + sm13) / S;
    } else if (sm22 > sm33) {
      S = Math.sqrt(1 + sm22 - sm11 - sm33) * 2;
      out_r[3] = (sm31 - sm13) / S;
      out_r[0] = (sm12 + sm21) / S;
      out_r[1] = 0.25 * S;
      out_r[2] = (sm23 + sm32) / S;
    } else {
      S = Math.sqrt(1 + sm33 - sm11 - sm22) * 2;
      out_r[3] = (sm12 - sm21) / S;
      out_r[0] = (sm31 + sm13) / S;
      out_r[1] = (sm23 + sm32) / S;
      out_r[2] = 0.25 * S;
    }
    return out_r;
  }
  function fromRotationTranslationScale(out, q, v, s) {
    var x = q[0], y = q[1], z = q[2], w = q[3];
    var x2 = x + x;
    var y2 = y + y;
    var z2 = z + z;
    var xx = x * x2;
    var xy = x * y2;
    var xz = x * z2;
    var yy = y * y2;
    var yz = y * z2;
    var zz = z * z2;
    var wx = w * x2;
    var wy = w * y2;
    var wz = w * z2;
    var sx = s[0];
    var sy = s[1];
    var sz = s[2];
    out[0] = (1 - (yy + zz)) * sx;
    out[1] = (xy + wz) * sx;
    out[2] = (xz - wy) * sx;
    out[3] = 0;
    out[4] = (xy - wz) * sy;
    out[5] = (1 - (xx + zz)) * sy;
    out[6] = (yz + wx) * sy;
    out[7] = 0;
    out[8] = (xz + wy) * sz;
    out[9] = (yz - wx) * sz;
    out[10] = (1 - (xx + yy)) * sz;
    out[11] = 0;
    out[12] = v[0];
    out[13] = v[1];
    out[14] = v[2];
    out[15] = 1;
    return out;
  }
  function fromRotationTranslationScaleOrigin(out, q, v, s, o) {
    var x = q[0], y = q[1], z = q[2], w = q[3];
    var x2 = x + x;
    var y2 = y + y;
    var z2 = z + z;
    var xx = x * x2;
    var xy = x * y2;
    var xz = x * z2;
    var yy = y * y2;
    var yz = y * z2;
    var zz = z * z2;
    var wx = w * x2;
    var wy = w * y2;
    var wz = w * z2;
    var sx = s[0];
    var sy = s[1];
    var sz = s[2];
    var ox = o[0];
    var oy = o[1];
    var oz = o[2];
    var out0 = (1 - (yy + zz)) * sx;
    var out1 = (xy + wz) * sx;
    var out2 = (xz - wy) * sx;
    var out4 = (xy - wz) * sy;
    var out5 = (1 - (xx + zz)) * sy;
    var out6 = (yz + wx) * sy;
    var out8 = (xz + wy) * sz;
    var out9 = (yz - wx) * sz;
    var out10 = (1 - (xx + yy)) * sz;
    out[0] = out0;
    out[1] = out1;
    out[2] = out2;
    out[3] = 0;
    out[4] = out4;
    out[5] = out5;
    out[6] = out6;
    out[7] = 0;
    out[8] = out8;
    out[9] = out9;
    out[10] = out10;
    out[11] = 0;
    out[12] = v[0] + ox - (out0 * ox + out4 * oy + out8 * oz);
    out[13] = v[1] + oy - (out1 * ox + out5 * oy + out9 * oz);
    out[14] = v[2] + oz - (out2 * ox + out6 * oy + out10 * oz);
    out[15] = 1;
    return out;
  }
  function fromQuat(out, q) {
    var x = q[0], y = q[1], z = q[2], w = q[3];
    var x2 = x + x;
    var y2 = y + y;
    var z2 = z + z;
    var xx = x * x2;
    var yx = y * x2;
    var yy = y * y2;
    var zx = z * x2;
    var zy = z * y2;
    var zz = z * z2;
    var wx = w * x2;
    var wy = w * y2;
    var wz = w * z2;
    out[0] = 1 - yy - zz;
    out[1] = yx + wz;
    out[2] = zx - wy;
    out[3] = 0;
    out[4] = yx - wz;
    out[5] = 1 - xx - zz;
    out[6] = zy + wx;
    out[7] = 0;
    out[8] = zx + wy;
    out[9] = zy - wx;
    out[10] = 1 - xx - yy;
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
  }
  function frustum(out, left, right, bottom, top, near, far) {
    var rl = 1 / (right - left);
    var tb = 1 / (top - bottom);
    var nf = 1 / (near - far);
    out[0] = near * 2 * rl;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = near * 2 * tb;
    out[6] = 0;
    out[7] = 0;
    out[8] = (right + left) * rl;
    out[9] = (top + bottom) * tb;
    out[10] = (far + near) * nf;
    out[11] = -1;
    out[12] = 0;
    out[13] = 0;
    out[14] = far * near * 2 * nf;
    out[15] = 0;
    return out;
  }
  function perspectiveNO(out, fovy, aspect, near, far) {
    var f = 1 / Math.tan(fovy / 2);
    out[0] = f / aspect;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = f;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[11] = -1;
    out[12] = 0;
    out[13] = 0;
    out[15] = 0;
    if (far != null && far !== Infinity) {
      var nf = 1 / (near - far);
      out[10] = (far + near) * nf;
      out[14] = 2 * far * near * nf;
    } else {
      out[10] = -1;
      out[14] = -2 * near;
    }
    return out;
  }
  var perspective = perspectiveNO;
  function perspectiveZO(out, fovy, aspect, near, far) {
    var f = 1 / Math.tan(fovy / 2);
    out[0] = f / aspect;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = f;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[11] = -1;
    out[12] = 0;
    out[13] = 0;
    out[15] = 0;
    if (far != null && far !== Infinity) {
      var nf = 1 / (near - far);
      out[10] = far * nf;
      out[14] = far * near * nf;
    } else {
      out[10] = -1;
      out[14] = -near;
    }
    return out;
  }
  function perspectiveFromFieldOfView(out, fov, near, far) {
    var upTan = Math.tan(fov.upDegrees * Math.PI / 180);
    var downTan = Math.tan(fov.downDegrees * Math.PI / 180);
    var leftTan = Math.tan(fov.leftDegrees * Math.PI / 180);
    var rightTan = Math.tan(fov.rightDegrees * Math.PI / 180);
    var xScale = 2 / (leftTan + rightTan);
    var yScale = 2 / (upTan + downTan);
    out[0] = xScale;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = yScale;
    out[6] = 0;
    out[7] = 0;
    out[8] = -((leftTan - rightTan) * xScale * 0.5);
    out[9] = (upTan - downTan) * yScale * 0.5;
    out[10] = far / (near - far);
    out[11] = -1;
    out[12] = 0;
    out[13] = 0;
    out[14] = far * near / (near - far);
    out[15] = 0;
    return out;
  }
  function orthoNO(out, left, right, bottom, top, near, far) {
    var lr = 1 / (left - right);
    var bt = 1 / (bottom - top);
    var nf = 1 / (near - far);
    out[0] = -2 * lr;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = -2 * bt;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = 2 * nf;
    out[11] = 0;
    out[12] = (left + right) * lr;
    out[13] = (top + bottom) * bt;
    out[14] = (far + near) * nf;
    out[15] = 1;
    return out;
  }
  var ortho = orthoNO;
  function orthoZO(out, left, right, bottom, top, near, far) {
    var lr = 1 / (left - right);
    var bt = 1 / (bottom - top);
    var nf = 1 / (near - far);
    out[0] = -2 * lr;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = -2 * bt;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = nf;
    out[11] = 0;
    out[12] = (left + right) * lr;
    out[13] = (top + bottom) * bt;
    out[14] = near * nf;
    out[15] = 1;
    return out;
  }
  function lookAt(out, eye, center, up) {
    var x0, x1, x2, y0, y1, y2, z0, z1, z2, len2;
    var eyex = eye[0];
    var eyey = eye[1];
    var eyez = eye[2];
    var upx = up[0];
    var upy = up[1];
    var upz = up[2];
    var centerx = center[0];
    var centery = center[1];
    var centerz = center[2];
    if (Math.abs(eyex - centerx) < EPSILON && Math.abs(eyey - centery) < EPSILON && Math.abs(eyez - centerz) < EPSILON) {
      return identity(out);
    }
    z0 = eyex - centerx;
    z1 = eyey - centery;
    z2 = eyez - centerz;
    len2 = 1 / Math.sqrt(z0 * z0 + z1 * z1 + z2 * z2);
    z0 *= len2;
    z1 *= len2;
    z2 *= len2;
    x0 = upy * z2 - upz * z1;
    x1 = upz * z0 - upx * z2;
    x2 = upx * z1 - upy * z0;
    len2 = Math.sqrt(x0 * x0 + x1 * x1 + x2 * x2);
    if (!len2) {
      x0 = 0;
      x1 = 0;
      x2 = 0;
    } else {
      len2 = 1 / len2;
      x0 *= len2;
      x1 *= len2;
      x2 *= len2;
    }
    y0 = z1 * x2 - z2 * x1;
    y1 = z2 * x0 - z0 * x2;
    y2 = z0 * x1 - z1 * x0;
    len2 = Math.sqrt(y0 * y0 + y1 * y1 + y2 * y2);
    if (!len2) {
      y0 = 0;
      y1 = 0;
      y2 = 0;
    } else {
      len2 = 1 / len2;
      y0 *= len2;
      y1 *= len2;
      y2 *= len2;
    }
    out[0] = x0;
    out[1] = y0;
    out[2] = z0;
    out[3] = 0;
    out[4] = x1;
    out[5] = y1;
    out[6] = z1;
    out[7] = 0;
    out[8] = x2;
    out[9] = y2;
    out[10] = z2;
    out[11] = 0;
    out[12] = -(x0 * eyex + x1 * eyey + x2 * eyez);
    out[13] = -(y0 * eyex + y1 * eyey + y2 * eyez);
    out[14] = -(z0 * eyex + z1 * eyey + z2 * eyez);
    out[15] = 1;
    return out;
  }
  function targetTo(out, eye, target, up) {
    var eyex = eye[0], eyey = eye[1], eyez = eye[2], upx = up[0], upy = up[1], upz = up[2];
    var z0 = eyex - target[0], z1 = eyey - target[1], z2 = eyez - target[2];
    var len2 = z0 * z0 + z1 * z1 + z2 * z2;
    if (len2 > 0) {
      len2 = 1 / Math.sqrt(len2);
      z0 *= len2;
      z1 *= len2;
      z2 *= len2;
    }
    var x0 = upy * z2 - upz * z1, x1 = upz * z0 - upx * z2, x2 = upx * z1 - upy * z0;
    len2 = x0 * x0 + x1 * x1 + x2 * x2;
    if (len2 > 0) {
      len2 = 1 / Math.sqrt(len2);
      x0 *= len2;
      x1 *= len2;
      x2 *= len2;
    }
    out[0] = x0;
    out[1] = x1;
    out[2] = x2;
    out[3] = 0;
    out[4] = z1 * x2 - z2 * x1;
    out[5] = z2 * x0 - z0 * x2;
    out[6] = z0 * x1 - z1 * x0;
    out[7] = 0;
    out[8] = z0;
    out[9] = z1;
    out[10] = z2;
    out[11] = 0;
    out[12] = eyex;
    out[13] = eyey;
    out[14] = eyez;
    out[15] = 1;
    return out;
  }
  function str(a) {
    return "mat4(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ", " + a[4] + ", " + a[5] + ", " + a[6] + ", " + a[7] + ", " + a[8] + ", " + a[9] + ", " + a[10] + ", " + a[11] + ", " + a[12] + ", " + a[13] + ", " + a[14] + ", " + a[15] + ")";
  }
  function frob(a) {
    return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3] + a[4] * a[4] + a[5] * a[5] + a[6] * a[6] + a[7] * a[7] + a[8] * a[8] + a[9] * a[9] + a[10] * a[10] + a[11] * a[11] + a[12] * a[12] + a[13] * a[13] + a[14] * a[14] + a[15] * a[15]);
  }
  function add(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    out[2] = a[2] + b[2];
    out[3] = a[3] + b[3];
    out[4] = a[4] + b[4];
    out[5] = a[5] + b[5];
    out[6] = a[6] + b[6];
    out[7] = a[7] + b[7];
    out[8] = a[8] + b[8];
    out[9] = a[9] + b[9];
    out[10] = a[10] + b[10];
    out[11] = a[11] + b[11];
    out[12] = a[12] + b[12];
    out[13] = a[13] + b[13];
    out[14] = a[14] + b[14];
    out[15] = a[15] + b[15];
    return out;
  }
  function subtract(out, a, b) {
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    out[2] = a[2] - b[2];
    out[3] = a[3] - b[3];
    out[4] = a[4] - b[4];
    out[5] = a[5] - b[5];
    out[6] = a[6] - b[6];
    out[7] = a[7] - b[7];
    out[8] = a[8] - b[8];
    out[9] = a[9] - b[9];
    out[10] = a[10] - b[10];
    out[11] = a[11] - b[11];
    out[12] = a[12] - b[12];
    out[13] = a[13] - b[13];
    out[14] = a[14] - b[14];
    out[15] = a[15] - b[15];
    return out;
  }
  function multiplyScalar(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    out[2] = a[2] * b;
    out[3] = a[3] * b;
    out[4] = a[4] * b;
    out[5] = a[5] * b;
    out[6] = a[6] * b;
    out[7] = a[7] * b;
    out[8] = a[8] * b;
    out[9] = a[9] * b;
    out[10] = a[10] * b;
    out[11] = a[11] * b;
    out[12] = a[12] * b;
    out[13] = a[13] * b;
    out[14] = a[14] * b;
    out[15] = a[15] * b;
    return out;
  }
  function multiplyScalarAndAdd(out, a, b, scale3) {
    out[0] = a[0] + b[0] * scale3;
    out[1] = a[1] + b[1] * scale3;
    out[2] = a[2] + b[2] * scale3;
    out[3] = a[3] + b[3] * scale3;
    out[4] = a[4] + b[4] * scale3;
    out[5] = a[5] + b[5] * scale3;
    out[6] = a[6] + b[6] * scale3;
    out[7] = a[7] + b[7] * scale3;
    out[8] = a[8] + b[8] * scale3;
    out[9] = a[9] + b[9] * scale3;
    out[10] = a[10] + b[10] * scale3;
    out[11] = a[11] + b[11] * scale3;
    out[12] = a[12] + b[12] * scale3;
    out[13] = a[13] + b[13] * scale3;
    out[14] = a[14] + b[14] * scale3;
    out[15] = a[15] + b[15] * scale3;
    return out;
  }
  function exactEquals(a, b) {
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3] && a[4] === b[4] && a[5] === b[5] && a[6] === b[6] && a[7] === b[7] && a[8] === b[8] && a[9] === b[9] && a[10] === b[10] && a[11] === b[11] && a[12] === b[12] && a[13] === b[13] && a[14] === b[14] && a[15] === b[15];
  }
  function equals2(a, b) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
    var a4 = a[4], a5 = a[5], a6 = a[6], a7 = a[7];
    var a8 = a[8], a9 = a[9], a10 = a[10], a11 = a[11];
    var a12 = a[12], a13 = a[13], a14 = a[14], a15 = a[15];
    var b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
    var b4 = b[4], b5 = b[5], b6 = b[6], b7 = b[7];
    var b8 = b[8], b9 = b[9], b10 = b[10], b11 = b[11];
    var b12 = b[12], b13 = b[13], b14 = b[14], b15 = b[15];
    return Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= EPSILON * Math.max(1, Math.abs(a2), Math.abs(b2)) && Math.abs(a3 - b3) <= EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5)) && Math.abs(a6 - b6) <= EPSILON * Math.max(1, Math.abs(a6), Math.abs(b6)) && Math.abs(a7 - b7) <= EPSILON * Math.max(1, Math.abs(a7), Math.abs(b7)) && Math.abs(a8 - b8) <= EPSILON * Math.max(1, Math.abs(a8), Math.abs(b8)) && Math.abs(a9 - b9) <= EPSILON * Math.max(1, Math.abs(a9), Math.abs(b9)) && Math.abs(a10 - b10) <= EPSILON * Math.max(1, Math.abs(a10), Math.abs(b10)) && Math.abs(a11 - b11) <= EPSILON * Math.max(1, Math.abs(a11), Math.abs(b11)) && Math.abs(a12 - b12) <= EPSILON * Math.max(1, Math.abs(a12), Math.abs(b12)) && Math.abs(a13 - b13) <= EPSILON * Math.max(1, Math.abs(a13), Math.abs(b13)) && Math.abs(a14 - b14) <= EPSILON * Math.max(1, Math.abs(a14), Math.abs(b14)) && Math.abs(a15 - b15) <= EPSILON * Math.max(1, Math.abs(a15), Math.abs(b15));
  }
  var mul = multiply;
  var sub = subtract;

  // node_modules/gl-matrix/esm/vec3.js
  var vec3_exports = {};
  __export(vec3_exports, {
    add: () => add2,
    angle: () => angle,
    bezier: () => bezier,
    ceil: () => ceil,
    clone: () => clone2,
    copy: () => copy2,
    create: () => create2,
    cross: () => cross,
    dist: () => dist,
    distance: () => distance,
    div: () => div,
    divide: () => divide,
    dot: () => dot,
    equals: () => equals3,
    exactEquals: () => exactEquals2,
    floor: () => floor,
    forEach: () => forEach,
    fromValues: () => fromValues2,
    hermite: () => hermite,
    inverse: () => inverse,
    len: () => len,
    length: () => length,
    lerp: () => lerp,
    max: () => max,
    min: () => min,
    mul: () => mul2,
    multiply: () => multiply2,
    negate: () => negate,
    normalize: () => normalize,
    random: () => random,
    rotateX: () => rotateX2,
    rotateY: () => rotateY2,
    rotateZ: () => rotateZ2,
    round: () => round2,
    scale: () => scale2,
    scaleAndAdd: () => scaleAndAdd,
    set: () => set2,
    slerp: () => slerp,
    sqrDist: () => sqrDist,
    sqrLen: () => sqrLen,
    squaredDistance: () => squaredDistance,
    squaredLength: () => squaredLength,
    str: () => str2,
    sub: () => sub2,
    subtract: () => subtract2,
    transformMat3: () => transformMat3,
    transformMat4: () => transformMat4,
    transformQuat: () => transformQuat,
    zero: () => zero
  });
  function create2() {
    var out = new ARRAY_TYPE(3);
    if (ARRAY_TYPE != Float32Array) {
      out[0] = 0;
      out[1] = 0;
      out[2] = 0;
    }
    return out;
  }
  function clone2(a) {
    var out = new ARRAY_TYPE(3);
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    return out;
  }
  function length(a) {
    var x = a[0];
    var y = a[1];
    var z = a[2];
    return Math.sqrt(x * x + y * y + z * z);
  }
  function fromValues2(x, y, z) {
    var out = new ARRAY_TYPE(3);
    out[0] = x;
    out[1] = y;
    out[2] = z;
    return out;
  }
  function copy2(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    return out;
  }
  function set2(out, x, y, z) {
    out[0] = x;
    out[1] = y;
    out[2] = z;
    return out;
  }
  function add2(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    out[2] = a[2] + b[2];
    return out;
  }
  function subtract2(out, a, b) {
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    out[2] = a[2] - b[2];
    return out;
  }
  function multiply2(out, a, b) {
    out[0] = a[0] * b[0];
    out[1] = a[1] * b[1];
    out[2] = a[2] * b[2];
    return out;
  }
  function divide(out, a, b) {
    out[0] = a[0] / b[0];
    out[1] = a[1] / b[1];
    out[2] = a[2] / b[2];
    return out;
  }
  function ceil(out, a) {
    out[0] = Math.ceil(a[0]);
    out[1] = Math.ceil(a[1]);
    out[2] = Math.ceil(a[2]);
    return out;
  }
  function floor(out, a) {
    out[0] = Math.floor(a[0]);
    out[1] = Math.floor(a[1]);
    out[2] = Math.floor(a[2]);
    return out;
  }
  function min(out, a, b) {
    out[0] = Math.min(a[0], b[0]);
    out[1] = Math.min(a[1], b[1]);
    out[2] = Math.min(a[2], b[2]);
    return out;
  }
  function max(out, a, b) {
    out[0] = Math.max(a[0], b[0]);
    out[1] = Math.max(a[1], b[1]);
    out[2] = Math.max(a[2], b[2]);
    return out;
  }
  function round2(out, a) {
    out[0] = round(a[0]);
    out[1] = round(a[1]);
    out[2] = round(a[2]);
    return out;
  }
  function scale2(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    out[2] = a[2] * b;
    return out;
  }
  function scaleAndAdd(out, a, b, scale3) {
    out[0] = a[0] + b[0] * scale3;
    out[1] = a[1] + b[1] * scale3;
    out[2] = a[2] + b[2] * scale3;
    return out;
  }
  function distance(a, b) {
    var x = b[0] - a[0];
    var y = b[1] - a[1];
    var z = b[2] - a[2];
    return Math.sqrt(x * x + y * y + z * z);
  }
  function squaredDistance(a, b) {
    var x = b[0] - a[0];
    var y = b[1] - a[1];
    var z = b[2] - a[2];
    return x * x + y * y + z * z;
  }
  function squaredLength(a) {
    var x = a[0];
    var y = a[1];
    var z = a[2];
    return x * x + y * y + z * z;
  }
  function negate(out, a) {
    out[0] = -a[0];
    out[1] = -a[1];
    out[2] = -a[2];
    return out;
  }
  function inverse(out, a) {
    out[0] = 1 / a[0];
    out[1] = 1 / a[1];
    out[2] = 1 / a[2];
    return out;
  }
  function normalize(out, a) {
    var x = a[0];
    var y = a[1];
    var z = a[2];
    var len2 = x * x + y * y + z * z;
    if (len2 > 0) {
      len2 = 1 / Math.sqrt(len2);
    }
    out[0] = a[0] * len2;
    out[1] = a[1] * len2;
    out[2] = a[2] * len2;
    return out;
  }
  function dot(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }
  function cross(out, a, b) {
    var ax = a[0], ay = a[1], az = a[2];
    var bx = b[0], by = b[1], bz = b[2];
    out[0] = ay * bz - az * by;
    out[1] = az * bx - ax * bz;
    out[2] = ax * by - ay * bx;
    return out;
  }
  function lerp(out, a, b, t) {
    var ax = a[0];
    var ay = a[1];
    var az = a[2];
    out[0] = ax + t * (b[0] - ax);
    out[1] = ay + t * (b[1] - ay);
    out[2] = az + t * (b[2] - az);
    return out;
  }
  function slerp(out, a, b, t) {
    var angle2 = Math.acos(Math.min(Math.max(dot(a, b), -1), 1));
    var sinTotal = Math.sin(angle2);
    var ratioA = Math.sin((1 - t) * angle2) / sinTotal;
    var ratioB = Math.sin(t * angle2) / sinTotal;
    out[0] = ratioA * a[0] + ratioB * b[0];
    out[1] = ratioA * a[1] + ratioB * b[1];
    out[2] = ratioA * a[2] + ratioB * b[2];
    return out;
  }
  function hermite(out, a, b, c, d, t) {
    var factorTimes2 = t * t;
    var factor1 = factorTimes2 * (2 * t - 3) + 1;
    var factor2 = factorTimes2 * (t - 2) + t;
    var factor3 = factorTimes2 * (t - 1);
    var factor4 = factorTimes2 * (3 - 2 * t);
    out[0] = a[0] * factor1 + b[0] * factor2 + c[0] * factor3 + d[0] * factor4;
    out[1] = a[1] * factor1 + b[1] * factor2 + c[1] * factor3 + d[1] * factor4;
    out[2] = a[2] * factor1 + b[2] * factor2 + c[2] * factor3 + d[2] * factor4;
    return out;
  }
  function bezier(out, a, b, c, d, t) {
    var inverseFactor = 1 - t;
    var inverseFactorTimesTwo = inverseFactor * inverseFactor;
    var factorTimes2 = t * t;
    var factor1 = inverseFactorTimesTwo * inverseFactor;
    var factor2 = 3 * t * inverseFactorTimesTwo;
    var factor3 = 3 * factorTimes2 * inverseFactor;
    var factor4 = factorTimes2 * t;
    out[0] = a[0] * factor1 + b[0] * factor2 + c[0] * factor3 + d[0] * factor4;
    out[1] = a[1] * factor1 + b[1] * factor2 + c[1] * factor3 + d[1] * factor4;
    out[2] = a[2] * factor1 + b[2] * factor2 + c[2] * factor3 + d[2] * factor4;
    return out;
  }
  function random(out, scale3) {
    scale3 = scale3 === void 0 ? 1 : scale3;
    var r = RANDOM() * 2 * Math.PI;
    var z = RANDOM() * 2 - 1;
    var zScale = Math.sqrt(1 - z * z) * scale3;
    out[0] = Math.cos(r) * zScale;
    out[1] = Math.sin(r) * zScale;
    out[2] = z * scale3;
    return out;
  }
  function transformMat4(out, a, m) {
    var x = a[0], y = a[1], z = a[2];
    var w = m[3] * x + m[7] * y + m[11] * z + m[15];
    w = w || 1;
    out[0] = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
    out[1] = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
    out[2] = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w;
    return out;
  }
  function transformMat3(out, a, m) {
    var x = a[0], y = a[1], z = a[2];
    out[0] = x * m[0] + y * m[3] + z * m[6];
    out[1] = x * m[1] + y * m[4] + z * m[7];
    out[2] = x * m[2] + y * m[5] + z * m[8];
    return out;
  }
  function transformQuat(out, a, q) {
    var qx = q[0], qy = q[1], qz = q[2], qw = q[3];
    var vx = a[0], vy = a[1], vz = a[2];
    var tx = qy * vz - qz * vy;
    var ty = qz * vx - qx * vz;
    var tz = qx * vy - qy * vx;
    tx = tx + tx;
    ty = ty + ty;
    tz = tz + tz;
    out[0] = vx + qw * tx + qy * tz - qz * ty;
    out[1] = vy + qw * ty + qz * tx - qx * tz;
    out[2] = vz + qw * tz + qx * ty - qy * tx;
    return out;
  }
  function rotateX2(out, a, b, rad) {
    var p = [], r = [];
    p[0] = a[0] - b[0];
    p[1] = a[1] - b[1];
    p[2] = a[2] - b[2];
    r[0] = p[0];
    r[1] = p[1] * Math.cos(rad) - p[2] * Math.sin(rad);
    r[2] = p[1] * Math.sin(rad) + p[2] * Math.cos(rad);
    out[0] = r[0] + b[0];
    out[1] = r[1] + b[1];
    out[2] = r[2] + b[2];
    return out;
  }
  function rotateY2(out, a, b, rad) {
    var p = [], r = [];
    p[0] = a[0] - b[0];
    p[1] = a[1] - b[1];
    p[2] = a[2] - b[2];
    r[0] = p[2] * Math.sin(rad) + p[0] * Math.cos(rad);
    r[1] = p[1];
    r[2] = p[2] * Math.cos(rad) - p[0] * Math.sin(rad);
    out[0] = r[0] + b[0];
    out[1] = r[1] + b[1];
    out[2] = r[2] + b[2];
    return out;
  }
  function rotateZ2(out, a, b, rad) {
    var p = [], r = [];
    p[0] = a[0] - b[0];
    p[1] = a[1] - b[1];
    p[2] = a[2] - b[2];
    r[0] = p[0] * Math.cos(rad) - p[1] * Math.sin(rad);
    r[1] = p[0] * Math.sin(rad) + p[1] * Math.cos(rad);
    r[2] = p[2];
    out[0] = r[0] + b[0];
    out[1] = r[1] + b[1];
    out[2] = r[2] + b[2];
    return out;
  }
  function angle(a, b) {
    var ax = a[0], ay = a[1], az = a[2], bx = b[0], by = b[1], bz = b[2], mag = Math.sqrt((ax * ax + ay * ay + az * az) * (bx * bx + by * by + bz * bz)), cosine = mag && dot(a, b) / mag;
    return Math.acos(Math.min(Math.max(cosine, -1), 1));
  }
  function zero(out) {
    out[0] = 0;
    out[1] = 0;
    out[2] = 0;
    return out;
  }
  function str2(a) {
    return "vec3(" + a[0] + ", " + a[1] + ", " + a[2] + ")";
  }
  function exactEquals2(a, b) {
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
  }
  function equals3(a, b) {
    var a0 = a[0], a1 = a[1], a2 = a[2];
    var b0 = b[0], b1 = b[1], b2 = b[2];
    return Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= EPSILON * Math.max(1, Math.abs(a2), Math.abs(b2));
  }
  var sub2 = subtract2;
  var mul2 = multiply2;
  var div = divide;
  var dist = distance;
  var sqrDist = squaredDistance;
  var len = length;
  var sqrLen = squaredLength;
  var forEach = (function() {
    var vec = create2();
    return function(a, stride, offset, count, fn, arg) {
      var i, l;
      if (!stride) {
        stride = 3;
      }
      if (!offset) {
        offset = 0;
      }
      if (count) {
        l = Math.min(count * stride + offset, a.length);
      } else {
        l = a.length;
      }
      for (i = offset; i < l; i += stride) {
        vec[0] = a[i];
        vec[1] = a[i + 1];
        vec[2] = a[i + 2];
        fn(vec, vec, arg);
        a[i] = vec[0];
        a[i + 1] = vec[1];
        a[i + 2] = vec[2];
      }
      return a;
    };
  })();

  // flat/Identifier.ts
  var Identifier = class _Identifier {
    constructor(namespace, path) {
      this.namespace = namespace;
      this.path = path;
    }
    namespace;
    path;
    static DEFAULT_NAMESPACE = "minecraft";
    static SEPARATOR = ":";
    is(other) {
      return this.equals(_Identifier.parse(other));
    }
    equals(other) {
      if (this === other) {
        return true;
      }
      if (!(other instanceof _Identifier)) {
        return false;
      }
      return this.namespace === other.namespace && this.path === other.path;
    }
    toString() {
      return this.namespace + _Identifier.SEPARATOR + this.path;
    }
    withPrefix(prefix) {
      return new _Identifier(this.namespace, prefix + this.path);
    }
    static create(path) {
      return new _Identifier(this.DEFAULT_NAMESPACE, path);
    }
    static parse(id) {
      const sep = id.indexOf(this.SEPARATOR);
      if (sep >= 0) {
        const namespace = sep >= 1 ? id.substring(0, sep) : this.DEFAULT_NAMESPACE;
        const path = id.substring(sep + 1);
        return new _Identifier(namespace, path);
      }
      return new _Identifier(this.DEFAULT_NAMESPACE, id);
    }
  };

  // flat/Vector.ts
  var Vector = class _Vector {
    constructor(x, y, z) {
      this.x = x;
      this.y = y;
      this.z = z;
    }
    x;
    y;
    z;
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    lengthSquared() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    distance(other) {
      return this.sub(other).length();
    }
    distanceSquared(other) {
      return this.sub(other).lengthSquared();
    }
    abs() {
      return new _Vector(Math.abs(this.x), Math.abs(this.y), Math.abs(this.z));
    }
    add(other) {
      return new _Vector(this.x + other.x, this.y + other.y, this.z + other.z);
    }
    sub(other) {
      return new _Vector(this.x - other.x, this.y - other.y, this.z - other.z);
    }
    mul(other) {
      return new _Vector(this.x * other.x, this.y * other.y, this.z * other.z);
    }
    div(other) {
      return new _Vector(this.x / other.x, this.y / other.y, this.z / other.z);
    }
    scale(n) {
      return new _Vector(this.x * n, this.y * n, this.z * n);
    }
    dot(other) {
      return this.x * other.x + this.y * other.y + this.z * other.z;
    }
    cross(other) {
      const x = this.y * other.z - this.z * other.y;
      const y = this.z * other.x - this.x * other.z;
      const z = this.x * other.y - this.y * other.x;
      return new _Vector(x, y, z);
    }
    normalize() {
      if (this.x == 0 && this.y == 0 && this.z == 0) {
        return this;
      }
      const r = 1 / this.length();
      return new _Vector(this.x * r, this.y * r, this.z * r);
    }
    components() {
      return [this.x, this.y, this.z];
    }
    toString() {
      return `[${this.x} ${this.y} ${this.z}]`;
    }
  };

  // flat/Vertex.ts
  var Vertex = class _Vertex {
    constructor(pos, color, texture, textureLimit, normal, blockPos) {
      this.pos = pos;
      this.color = color;
      this.texture = texture;
      this.textureLimit = textureLimit;
      this.normal = normal;
      this.blockPos = blockPos;
    }
    pos;
    color;
    texture;
    textureLimit;
    normal;
    blockPos;
    static VEC = vec3_exports.create();
    transform(transformation) {
      _Vertex.VEC[0] = this.pos.x;
      _Vertex.VEC[1] = this.pos.y;
      _Vertex.VEC[2] = this.pos.z;
      vec3_exports.transformMat4(_Vertex.VEC, _Vertex.VEC, transformation);
      this.pos = new Vector(_Vertex.VEC[0], _Vertex.VEC[1], _Vertex.VEC[2]);
      return this;
    }
    static fromPos(pos) {
      return new _Vertex(pos, [0, 0, 0], [0, 0], [0, 0, 0, 0], void 0, void 0);
    }
  };

  // flat/Line.ts
  var Line = class _Line {
    constructor(v1, v2) {
      this.v1 = v1;
      this.v2 = v2;
    }
    v1;
    v2;
    vertices() {
      return [this.v1, this.v2];
    }
    forEach(fn) {
      fn(this.v1);
      fn(this.v2);
      return this;
    }
    transform(transformation) {
      this.forEach((v) => v.transform(transformation));
      return this;
    }
    setColor(color) {
      this.forEach((v) => v.color = color);
      return this;
    }
    toString() {
      return `Line(${this.v1.pos.toString()}, ${this.v2.pos.toString()})`;
    }
    static fromPoints(p1, p2) {
      return new _Line(Vertex.fromPos(p1), Vertex.fromPos(p2));
    }
  };

  // flat/Mesh.ts
  var Mesh = class {
    constructor(quads = [], lines = []) {
      this.quads = quads;
      this.lines = lines;
    }
    quads;
    lines;
    posBuffer;
    colorBuffer;
    textureBuffer;
    textureLimitBuffer;
    normalBuffer;
    blockPosBuffer;
    indexBuffer;
    linePosBuffer;
    lineColorBuffer;
    clear() {
      this.quads = [];
      this.lines = [];
      return this;
    }
    isEmpty() {
      return this.quads.length === 0 && this.lines.length === 0;
    }
    quadVertices() {
      return this.quads.length * 4;
    }
    quadIndices() {
      return this.quads.length * 6;
    }
    lineVertices() {
      return this.lines.length * 2;
    }
    merge(other) {
      this.quads = this.quads.concat(other.quads);
      this.lines = this.lines.concat(other.lines);
      return this;
    }
    addLine(x1, y1, z1, x2, y2, z2, color) {
      const line = new Line(
        Vertex.fromPos(new Vector(x1, y1, z1)),
        Vertex.fromPos(new Vector(x2, y2, z2))
      ).setColor(color);
      this.lines.push(line);
      return this;
    }
    addLineCube(x1, y1, z1, x2, y2, z2, color) {
      this.addLine(x1, y1, z1, x1, y1, z2, color);
      this.addLine(x2, y1, z1, x2, y1, z2, color);
      this.addLine(x1, y1, z1, x2, y1, z1, color);
      this.addLine(x1, y1, z2, x2, y1, z2, color);
      this.addLine(x1, y1, z1, x1, y2, z1, color);
      this.addLine(x2, y1, z1, x2, y2, z1, color);
      this.addLine(x1, y1, z2, x1, y2, z2, color);
      this.addLine(x2, y1, z2, x2, y2, z2, color);
      this.addLine(x1, y2, z1, x1, y2, z2, color);
      this.addLine(x2, y2, z1, x2, y2, z2, color);
      this.addLine(x1, y2, z1, x2, y2, z1, color);
      this.addLine(x1, y2, z2, x2, y2, z2, color);
      return this;
    }
    transform(transformation) {
      for (const quad of this.quads) {
        quad.transform(transformation);
      }
      return this;
    }
    computeNormals() {
      for (const quad of this.quads) {
        const normal = quad.normal();
        quad.forEach((v) => v.normal = normal);
      }
    }
    rebuild(gl, options) {
      const rebuildBuffer = (buffer, type, data) => {
        if (!buffer) {
          buffer = gl.createBuffer() ?? void 0;
        }
        if (!buffer) {
          throw new Error("Cannot create new buffer");
        }
        gl.bindBuffer(type, buffer);
        gl.bufferData(type, data, gl.DYNAMIC_DRAW);
        return buffer;
      };
      const rebuildBufferV = (array, buffer, mapper) => {
        if (array.length === 0) {
          if (buffer) gl.deleteBuffer(buffer);
          return void 0;
        }
        const data = array.flatMap((e) => e.vertices().flatMap((v) => {
          const data2 = mapper(v);
          if (!data2) throw new Error("Missing vertex component");
          return data2;
        }));
        return rebuildBuffer(buffer, gl.ARRAY_BUFFER, new Float32Array(data));
      };
      if (options.pos) {
        this.posBuffer = rebuildBufferV(this.quads, this.posBuffer, (v) => v.pos.components());
        this.linePosBuffer = rebuildBufferV(this.lines, this.linePosBuffer, (v) => v.pos.components());
      }
      if (options.color) {
        this.colorBuffer = rebuildBufferV(this.quads, this.colorBuffer, (v) => v.color);
        this.lineColorBuffer = rebuildBufferV(this.lines, this.lineColorBuffer, (v) => v.color);
      }
      if (options.texture) {
        this.textureBuffer = rebuildBufferV(this.quads, this.textureBuffer, (v) => v.texture);
        this.textureLimitBuffer = rebuildBufferV(this.quads, this.textureLimitBuffer, (v) => v.textureLimit);
      }
      if (options.normal) {
        this.normalBuffer = rebuildBufferV(this.quads, this.normalBuffer, (v) => v.normal?.components());
      }
      if (options.blockPos) {
        this.blockPosBuffer = rebuildBufferV(this.quads, this.blockPosBuffer, (v) => v.blockPos?.components());
      }
      if (this.quads.length === 0) {
        if (this.indexBuffer) gl.deleteBuffer(this.indexBuffer);
        this.indexBuffer = void 0;
      } else {
        this.indexBuffer = rebuildBuffer(this.indexBuffer, gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(this.quads.flatMap((_, i) => [4 * i, 4 * i + 1, 4 * i + 2, i * 4, 4 * i + 2, 4 * i + 3], true)));
      }
      return this;
    }
  };

  // flat/Quad.ts
  var Quad = class _Quad {
    constructor(v1, v2, v3, v4) {
      this.v1 = v1;
      this.v2 = v2;
      this.v3 = v3;
      this.v4 = v4;
    }
    v1;
    v2;
    v3;
    v4;
    vertices() {
      return [this.v1, this.v2, this.v3, this.v4];
    }
    forEach(fn) {
      fn(this.v1);
      fn(this.v2);
      fn(this.v3);
      fn(this.v4);
      return this;
    }
    transform(transformation) {
      this.forEach((v) => v.transform(transformation));
      return this;
    }
    normal() {
      const e1 = this.v2.pos.sub(this.v1.pos);
      const e2 = this.v3.pos.sub(this.v1.pos);
      return e1.cross(e2).normalize();
    }
    reverse() {
      [this.v1, this.v2, this.v3, this.v4] = [this.v4, this.v3, this.v2, this.v1];
      return this;
    }
    setColor(color) {
      this.forEach((v) => v.color = color);
      return this;
    }
    setTexture(texture, textureLimit) {
      this.v1.textureLimit = textureLimit;
      this.v2.textureLimit = textureLimit;
      this.v3.textureLimit = textureLimit;
      this.v4.textureLimit = textureLimit;
      this.v1.texture = [texture[0], texture[1]];
      this.v2.texture = [texture[2], texture[3]];
      this.v3.texture = [texture[4], texture[5]];
      this.v4.texture = [texture[6], texture[7]];
      return this;
    }
    toString() {
      return `Quad(${this.v1.pos.toString()}, ${this.v2.pos.toString()}, ${this.v3.pos.toString()}, ${this.v4.pos.toString()})`;
    }
    static fromPoints(p1, p2, p3, p4) {
      return new _Quad(Vertex.fromPos(p1), Vertex.fromPos(p2), Vertex.fromPos(p3), Vertex.fromPos(p4));
    }
  };

  // flat/BlockModel.ts
  var faceRotations = {
    0: [0, 3, 2, 3, 2, 1, 0, 1],
    90: [2, 3, 2, 1, 0, 1, 0, 3],
    180: [2, 1, 0, 1, 0, 3, 2, 3],
    270: [0, 1, 0, 3, 2, 3, 2, 1]
  };
  var rotationAxis = {
    x: [1, 0, 0],
    y: [0, 1, 0],
    z: [0, 0, 1]
  };
  var SQRT2 = 1.41421356237;
  var rescaleAxis = {
    x: [1, SQRT2, SQRT2],
    y: [SQRT2, 1, SQRT2],
    z: [SQRT2, SQRT2, 1]
  };
  var BlockModel = class _BlockModel {
    constructor(parent, textures, elements, display, guiLight) {
      this.parent = parent;
      this.textures = textures;
      this.elements = elements;
      this.display = display;
      this.guiLight = guiLight;
    }
    parent;
    textures;
    elements;
    display;
    guiLight;
    static BUILTIN_GENERATED = Identifier.create("builtin/generated");
    static GENERATED_LAYERS = ["layer0", "layer1", "layer2", "layer3", "layer4"];
    generationMarker = false;
    getDisplayTransform(display) {
      const transform = this.display?.[display];
      const t = mat4_exports.create();
      mat4_exports.translate(t, t, [8, 8, 8]);
      if (transform?.translation) {
        mat4_exports.translate(t, t, transform.translation);
      }
      if (transform?.rotation) {
        mat4_exports.rotateX(t, t, transform.rotation[0] * Math.PI / 180);
        mat4_exports.rotateY(t, t, transform.rotation[1] * Math.PI / 180);
        mat4_exports.rotateZ(t, t, -transform.rotation[2] * Math.PI / 180);
      }
      if (transform?.scale) {
        mat4_exports.scale(t, t, transform.scale);
      }
      mat4_exports.translate(t, t, [-8, -8, -8]);
      return t;
    }
    getMesh(atlas, cull, tint) {
      const mesh = new Mesh();
      const getTint = (index) => {
        if (tint === void 0) return [1, 1, 1];
        if (index === void 0 || index < 0) return [1, 1, 1];
        if (typeof tint === "function") return tint(index);
        return tint;
      };
      for (const e of this.elements ?? []) {
        mesh.merge(this.getElementMesh(e, atlas, cull, getTint));
      }
      return mesh;
    }
    getElementMesh(e, atlas, cull, getTint) {
      const mesh = new Mesh();
      const [x0, y0, z0] = e.from;
      const [x1, y1, z1] = e.to;
      const addFace = (face, uv, pos) => {
        const quad = Quad.fromPoints(
          new Vector(pos[0], pos[1], pos[2]),
          new Vector(pos[3], pos[4], pos[5]),
          new Vector(pos[6], pos[7], pos[8]),
          new Vector(pos[9], pos[10], pos[11])
        );
        const tint = getTint(face.tintindex);
        quad.setColor(tint);
        const [u0, v0, u1, v1] = atlas.getTextureUV(this.getTexture(face.texture));
        const du = (u1 - u0) / 16;
        const dv = (v1 - v0) / 16;
        uv[0] = (face.uv?.[0] ?? uv[0]) * du;
        uv[1] = (face.uv?.[1] ?? uv[1]) * dv;
        uv[2] = (face.uv?.[2] ?? uv[2]) * du;
        uv[3] = (face.uv?.[3] ?? uv[3]) * dv;
        const r = faceRotations[face.rotation ?? 0];
        quad.setTexture([
          u0 + uv[r[0]],
          v0 + uv[r[1]],
          u0 + uv[r[2]],
          v0 + uv[r[3]],
          u0 + uv[r[4]],
          v0 + uv[r[5]],
          u0 + uv[r[6]],
          v0 + uv[r[7]]
        ], [u0 + Math.min(uv[0], uv[2]), v0 + Math.min(uv[1], uv[3]), u0 + Math.max(uv[0], uv[2]), v0 + Math.max(uv[1], uv[3])]);
        mesh.quads.push(quad);
      };
      if (e.faces?.up?.texture && (!e.faces.up.cullface || !cull[e.faces.up.cullface])) {
        addFace(
          e.faces.up,
          [x0, 16 - z1, x1, 16 - z0],
          [x0, y1, z1, x1, y1, z1, x1, y1, z0, x0, y1, z0]
        );
      }
      if (e.faces?.down?.texture && (!e.faces.down.cullface || !cull[e.faces.down.cullface])) {
        addFace(
          e.faces.down,
          [16 - z1, 16 - x1, 16 - z0, 16 - x0],
          [x0, y0, z0, x1, y0, z0, x1, y0, z1, x0, y0, z1]
        );
      }
      if (e.faces?.south?.texture && (!e.faces.south.cullface || !cull[e.faces.south.cullface])) {
        addFace(
          e.faces.south,
          [x0, 16 - y1, x1, 16 - y0],
          [x0, y0, z1, x1, y0, z1, x1, y1, z1, x0, y1, z1]
        );
      }
      if (e.faces?.north?.texture && (!e.faces.north.cullface || !cull[e.faces.north.cullface])) {
        addFace(
          e.faces.north,
          [16 - x1, 16 - y1, 16 - x0, 16 - y0],
          [x1, y0, z0, x0, y0, z0, x0, y1, z0, x1, y1, z0]
        );
      }
      if (e.faces?.east?.texture && (!e.faces.east.cullface || !cull[e.faces.east.cullface])) {
        addFace(
          e.faces.east,
          [16 - z1, 16 - y1, 16 - z0, 16 - y0],
          [x1, y0, z1, x1, y0, z0, x1, y1, z0, x1, y1, z1]
        );
      }
      if (e.faces?.west?.texture && (!e.faces.west.cullface || !cull[e.faces.west.cullface])) {
        addFace(
          e.faces.west,
          [z0, 16 - y1, z1, 16 - y0],
          [x0, y0, z0, x0, y0, z1, x0, y1, z1, x0, y1, z0]
        );
      }
      const t = mat4_exports.create();
      if (e.rotation) {
        const origin = vec3_exports.fromValues(...e.rotation.origin);
        mat4_exports.translate(t, t, origin);
        mat4_exports.rotate(t, t, common_exports.toRadian(e.rotation.angle), rotationAxis[e.rotation.axis]);
        if (e.rotation.rescale) {
          mat4_exports.scale(t, t, rescaleAxis[e.rotation.axis]);
        }
        vec3_exports.negate(origin, origin);
        mat4_exports.translate(t, t, origin);
      }
      return mesh.transform(t);
    }
    getTexture(textureRef) {
      textureRef = textureRef.startsWith("#") ? textureRef.slice(1) : textureRef;
      textureRef = this.textures?.[textureRef] ?? "";
      while (textureRef.startsWith("#")) {
        textureRef = this.textures?.[textureRef.slice(1)] ?? "";
      }
      return Identifier.parse(textureRef);
    }
    flatten(accessor) {
      if (!this.parent) {
        return;
      }
      if (this.parent.equals(_BlockModel.BUILTIN_GENERATED)) {
        this.generationMarker = true;
        return;
      }
      const parent = this.getParent(accessor);
      if (!parent) {
        console.warn(`parent ${this.parent} does not exist!`);
        this.parent = void 0;
        return;
      }
      parent.flatten(accessor);
      if (!this.elements) {
        this.elements = parent.elements;
      }
      if (!this.textures) {
        this.textures = {};
      }
      Object.keys(parent.textures ?? {}).forEach((t) => {
        if (!this.textures[t]) {
          this.textures[t] = parent.textures[t];
        }
      });
      if (!this.display) {
        this.display = {};
      }
      Object.keys(parent.display ?? {}).forEach((k) => {
        const l = k;
        if (!this.display[l]) {
          this.display[l] = parent.display[l];
        } else {
          Object.keys(parent.display[l] ?? {}).forEach((m) => {
            const n = m;
            if (!this.display[l][n]) {
              this.display[l][n] = parent.display[l][n];
            }
          });
        }
      });
      if (!this.guiLight) {
        this.guiLight = parent.guiLight;
      }
      if (parent.generationMarker) {
        this.generationMarker = true;
      }
      if (this.generationMarker && (this.elements?.length ?? 0) === 0) {
        for (let i = 0; i < _BlockModel.GENERATED_LAYERS.length; i += 1) {
          const layer = _BlockModel.GENERATED_LAYERS[i];
          if (!Object.hasOwn(this.textures, layer)) {
            break;
          }
          if (!this.elements) {
            this.elements = [];
          }
          this.elements.push({
            from: [0, 0, 0],
            to: [16, 16, 0],
            faces: { south: { texture: `#${layer}`, tintindex: i } }
          });
        }
      }
      this.parent = void 0;
    }
    getParent(accessor) {
      if (!this.parent) return null;
      return accessor.getBlockModel(this.parent);
    }
    static fromJson(data) {
      const parent = data.parent === void 0 ? void 0 : Identifier.parse(data.parent);
      return new _BlockModel(parent, data.textures, data.elements, data.display);
    }
  };

  // flat/BlockColors.ts
  var BlockColors = {};

  // flat/Cull.ts
  var Cull;
  ((Cull2) => {
    function rotate2(cull, x, y) {
      let { up, down, north, east, south, west } = cull;
      switch (y) {
        case 90:
          [north, east, south, west] = [east, south, west, north];
          break;
        case 180:
          [north, east, south, west] = [south, west, north, east];
          break;
        case 270:
          [north, east, south, west] = [west, north, east, south];
      }
      switch (x) {
        case 90:
          [up, north, down, south] = [north, down, south, up];
          break;
        case 180:
          [up, north, down, south] = [down, south, up, north];
          break;
        case 270:
          [up, north, down, south] = [south, up, north, down];
      }
      return { up, down, north, east, south, west };
    }
    Cull2.rotate = rotate2;
    function none() {
      return /* @__PURE__ */ Object.create(null);
    }
    Cull2.none = none;
  })(Cull || (Cull = {}));

  // flat/BlockDefinition.ts
  var BlockDefinition = class _BlockDefinition {
    constructor(variants, multipart) {
      this.variants = variants;
      this.multipart = multipart;
    }
    variants;
    multipart;
    getModelVariants(props) {
      if (this.variants) {
        const matches = Object.keys(this.variants).filter((v) => this.matchesVariant(v, props));
        if (matches.length === 0) return [];
        const variant = this.variants[matches[0]];
        return [Array.isArray(variant) ? variant[0] : variant];
      } else if (this.multipart) {
        const matches = this.multipart.filter((p) => p.when ? this.matchesCase(p.when, props) : true);
        return matches.map((p) => Array.isArray(p.apply) ? p.apply[0] : p.apply);
      }
      return [];
    }
    getMesh(name, props, atlas, blockModelProvider, cull) {
      const variants = this.getModelVariants(props);
      const mesh = new Mesh();
      for (const variant of variants) {
        const newCull = Cull.rotate(cull, variant.x ?? 0, variant.y ?? 0);
        const blockModel = blockModelProvider.getBlockModel(Identifier.parse(variant.model));
        if (!blockModel) {
          throw new Error(`Cannot find block model ${variant.model}`);
        }
        const tint = name ? BlockColors[name.path]?.(props) : void 0;
        const variantMesh = blockModel.getMesh(atlas, newCull, tint);
        if (variant.x || variant.y) {
          const t2 = mat4_exports.create();
          mat4_exports.translate(t2, t2, [8, 8, 8]);
          mat4_exports.rotateY(t2, t2, -common_exports.toRadian(variant.y ?? 0));
          mat4_exports.rotateX(t2, t2, -common_exports.toRadian(variant.x ?? 0));
          mat4_exports.translate(t2, t2, [-8, -8, -8]);
          variantMesh.transform(t2);
        }
        mesh.merge(variantMesh);
      }
      const t = mat4_exports.create();
      mat4_exports.scale(t, t, [0.0625, 0.0625, 0.0625]);
      return mesh.transform(t);
    }
    matchesVariant(variant, props) {
      return variant.split(",").every((p) => {
        const [k, v] = p.split("=");
        return props[k] === v;
      });
    }
    matchesCase(condition, props) {
      if (Array.isArray(condition.OR)) {
        return condition.OR.some((c) => this.matchesCase(c, props));
      } else if (Array.isArray(condition.AND)) {
        return condition.AND.every((c) => this.matchesCase(c, props));
      }
      if (Array.isArray(condition.AND)) {
        return condition.AND.every((c) => this.matchesCase(c, props));
      }
      const states = condition;
      return Object.keys(states).every((k) => {
        const values = states[k].split("|");
        return values.includes(props[k]);
      });
    }
    static fromJson(data) {
      return new _BlockDefinition(data.variants, data.multipart);
    }
  };

  // flat/Json.ts
  var Json;
  ((Json2) => {
    function readNumber(obj) {
      return typeof obj === "number" ? obj : void 0;
    }
    Json2.readNumber = readNumber;
    function readInt(obj) {
      return typeof obj === "number" ? Math.floor(obj) : void 0;
    }
    Json2.readInt = readInt;
    function readString(obj) {
      return typeof obj === "string" ? obj : void 0;
    }
    Json2.readString = readString;
    function readBoolean(obj) {
      return typeof obj === "boolean" ? obj : void 0;
    }
    Json2.readBoolean = readBoolean;
    function readObject(obj) {
      return typeof obj === "object" && obj !== null && !Array.isArray(obj) ? obj : void 0;
    }
    Json2.readObject = readObject;
    function readArray(obj, parser) {
      if (!Array.isArray(obj)) return void 0;
      if (!parser) return obj;
      return obj.map((el) => parser(el));
    }
    Json2.readArray = readArray;
    function readPair(obj, parser) {
      if (!Array.isArray(obj)) return void 0;
      return [0, 1].map(((i) => parser(obj[i])));
    }
    Json2.readPair = readPair;
    function readMap(obj, parser) {
      const root = readObject(obj) ?? {};
      return Object.fromEntries(Object.entries(root).map(([k, v]) => [k, parser(v)]));
    }
    Json2.readMap = readMap;
    function compose(obj, parser, mapper) {
      const result = parser(obj);
      return result ? mapper(result) : void 0;
    }
    Json2.compose = compose;
    function readEnum(obj, values) {
      if (typeof obj !== "string") return values[0];
      if (values.includes(obj)) return obj;
      return values[0];
    }
    Json2.readEnum = readEnum;
  })(Json || (Json = {}));

  // flat/BlockState.ts
  var BlockState = class _BlockState {
    constructor(name, properties = {}) {
      this.properties = properties;
      this.name = typeof name === "string" ? Identifier.parse(name) : name;
    }
    properties;
    static AIR = new _BlockState(Identifier.create("air"));
    static STONE = new _BlockState(Identifier.create("stone"));
    static WATER = new _BlockState(Identifier.create("water"), { level: "0" });
    static LAVA = new _BlockState(Identifier.create("lava"), { level: "0" });
    name;
    getName() {
      return this.name;
    }
    getProperties() {
      return this.properties;
    }
    getProperty(key) {
      return this.properties[key];
    }
    isFluid() {
      return this.is(_BlockState.WATER) || this.is(_BlockState.LAVA);
    }
    isWaterlogged() {
      return this.is(_BlockState.WATER) || this.is(_BlockState.LAVA) || this.is("bubble_column") || this.is("kelp") || this.is("kelp_plant") || this.is("seagrass") || this.is("tall_seagrass") || this.properties["waterlogged"] === "true";
    }
    equals(other) {
      if (!this.name.equals(other.name)) {
        return false;
      }
      if (Object.keys(this.properties).length !== Object.keys(other.properties).length) {
        return false;
      }
      return Object.keys(this.properties).every((p) => {
        return other.properties[p] === this.properties[p];
      });
    }
    is(other) {
      if (typeof other === "string") {
        return this.name.equals(Identifier.parse(other));
      }
      if (other instanceof Identifier) {
        return this.name.equals(other);
      }
      return this.name.equals(other.name);
    }
    toString() {
      if (Object.keys(this.properties).length === 0) {
        return this.name.toString();
      }
      return `${this.name.toString()}[${Object.entries(this.properties).map(([k, v]) => k + "=" + v).join(",")}]`;
    }
    static parse(str3) {
      const stateStart = str3.indexOf("[");
      if (stateStart === -1) {
        return new _BlockState(str3);
      } else {
        const blockId = str3.substring(0, stateStart);
        const states = str3.substring(stateStart + 1, str3.length - 1).split(",");
        const properties = Object.fromEntries(states.map((e) => e.split("=")));
        return new _BlockState(blockId, properties);
      }
    }
    static fromNbt(nbt) {
      const name = Identifier.parse(nbt.getString("Name"));
      const properties = nbt.getCompound("Properties").map((key, value) => [key, value.getAsString()]);
      return new _BlockState(name, properties);
    }
    static fromJson(obj) {
      const root = Json.readObject(obj) ?? {};
      const name = Identifier.parse(Json.readString(root.Name) ?? _BlockState.STONE.name.toString());
      const properties = Json.readMap(root.Properties, (p) => Json.readString(p) ?? "");
      return new _BlockState(name, properties);
    }
  };

  // flat/Util.ts
  function isPowerOfTwo(n) {
    return n !== 0 && (n & n - 1) === 0;
  }
  function upperPowerOfTwo(n) {
    let p = 1;
    while (p < n) p <<= 1;
    return p;
  }

  // flat/TextureAtlas.ts
  var TextureAtlas = class _TextureAtlas {
    constructor(img, idMap) {
      this.img = img;
      this.idMap = idMap;
      if (!isPowerOfTwo(img.width) || !isPowerOfTwo(img.height)) {
        throw new Error(`Expected texture atlas dimensions to be powers of two, got ${img.width}x${img.height}.`);
      }
      this.part = 16 / img.width;
    }
    img;
    idMap;
    part;
    getTextureAtlas() {
      return this.img;
    }
    getTextureUV(id) {
      return this.idMap[id.toString()] ?? [0, 0, this.part, this.part];
    }
    getPixelSize() {
      return this.part / 16;
    }
    static async fromBlobs(textures) {
      const initialWidth = Math.sqrt(Object.keys(textures).length + 1);
      const width = upperPowerOfTwo(initialWidth);
      const pixelWidth = width * 16;
      const part = 1 / width;
      const canvas = document.createElement("canvas");
      canvas.width = pixelWidth;
      canvas.height = pixelWidth;
      const ctx = canvas.getContext("2d");
      this.drawInvalidTexture(ctx);
      const idMap = {};
      let index = 1;
      await Promise.all(Object.keys(textures).map(async (id) => {
        const u = index % width;
        const v = Math.floor(index / width);
        index += 1;
        idMap[id] = [part * u, part * v, part * u + part, part * v + part];
        const img = await createImageBitmap(textures[id]);
        ctx.drawImage(img, 0, 0, 16, 16, 16 * u, 16 * v, 16, 16);
      }));
      return new _TextureAtlas(ctx.getImageData(0, 0, pixelWidth, pixelWidth), idMap);
    }
    static empty() {
      const canvas = document.createElement("canvas");
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext("2d");
      _TextureAtlas.drawInvalidTexture(ctx);
      return new _TextureAtlas(ctx.getImageData(0, 0, 16, 16), {});
    }
    static drawInvalidTexture(ctx) {
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, 16, 16);
      ctx.fillStyle = "magenta";
      ctx.fillRect(0, 0, 8, 8);
      ctx.fillRect(8, 8, 8, 8);
    }
  };

  // flat/Direction.ts
  var Direction = /* @__PURE__ */ ((Direction2) => {
    Direction2["UP"] = "up";
    Direction2["DOWN"] = "down";
    Direction2["NORTH"] = "north";
    Direction2["EAST"] = "east";
    Direction2["SOUTH"] = "south";
    Direction2["WEST"] = "west";
    return Direction2;
  })(Direction || {});
  var directionNormals = {
    ["up" /* UP */]: [0, 1, 0],
    ["down" /* DOWN */]: [0, -1, 0],
    ["north" /* NORTH */]: [0, 0, -1],
    ["east" /* EAST */]: [1, 0, 0],
    ["south" /* SOUTH */]: [0, 0, 1],
    ["west" /* WEST */]: [-1, 0, 0]
  };
  ((Direction2) => {
    Direction2.ALL = ["up" /* UP */, "down" /* DOWN */, "north" /* NORTH */, "east" /* EAST */, "south" /* SOUTH */, "west" /* WEST */];
    function normal(dir) {
      return directionNormals[dir];
    }
    Direction2.normal = normal;
  })(Direction || (Direction = {}));

  // flat/Color.ts
  var Color;
  ((Color2) => {
    function fromJson(obj) {
      const packed = Json.readNumber(obj);
      if (packed) return intToRgb(packed);
      const array = Json.readArray(obj, (o) => Json.readNumber(o) ?? 0);
      if (array === void 0 || array.length !== 3) return void 0;
      return array;
    }
    Color2.fromJson = fromJson;
    function fromNbt(nbt) {
      if (nbt.isNumber()) return intToRgb(nbt.getAsNumber());
      if (!nbt.isListOrArray()) return void 0;
      const values = nbt.getItems();
      if (values.length < 3) return void 0;
      return values.map((i) => i.getAsNumber());
    }
    Color2.fromNbt = fromNbt;
    function intToRgb(n) {
      const r = n >> 16 & 255;
      const g = n >> 8 & 255;
      const b = n & 255;
      return [r / 255, g / 255, b / 255];
    }
    Color2.intToRgb = intToRgb;
  })(Color || (Color = {}));
  return __toCommonJS(entry_exports);
})();
