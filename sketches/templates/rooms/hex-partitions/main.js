'use strict';
var $p;
var $fileLevelThis = this;
function $Char(c) {
  this.c = c;
}
$p = $Char.prototype;
$p.toString = (function() {
  return String.fromCharCode(this.c);
});
function $Long(lo, hi) {
  this.l = lo;
  this.h = hi;
}
$p = $Long.prototype;
$p.toString = (function() {
  return $s_RTLong__toString__I__I__T(this.l, this.h);
});
function $noIsInstance(arg0) {
  throw new TypeError("Cannot call isInstance() on a Class representing a JS trait/object");
}
function $objectClone(arg0) {
  return Object.create(Object.getPrototypeOf(arg0), Object.getOwnPropertyDescriptors(arg0));
}
function $objectOrArrayClone(arg0) {
  return (arg0.$classData.Z ? arg0.bw() : $objectClone(arg0));
}
function $objectClassName(arg0) {
  switch ((typeof arg0)) {
    case "string": {
      return "java.lang.String";
    }
    case "number": {
      if ($isInt(arg0)) {
        if ((((arg0 << 24) >> 24) === arg0)) {
          return "java.lang.Byte";
        } else if ((((arg0 << 16) >> 16) === arg0)) {
          return "java.lang.Short";
        } else {
          return "java.lang.Integer";
        }
      } else if ($isFloat(arg0)) {
        return "java.lang.Float";
      } else {
        return "java.lang.Double";
      }
    }
    case "boolean": {
      return "java.lang.Boolean";
    }
    case "undefined": {
      return "java.lang.Void";
    }
    default: {
      if ((arg0 instanceof $Long)) {
        return "java.lang.Long";
      } else if ((arg0 instanceof $Char)) {
        return "java.lang.Character";
      } else if ((!(!(arg0 && arg0.$classData)))) {
        return arg0.$classData.N;
      } else {
        return null.nU();
      }
    }
  }
}
function $dp_equals__O__Z(instance, x0) {
  switch ((typeof instance)) {
    case "string": {
      return $f_T__equals__O__Z(instance, x0);
    }
    case "number": {
      return $f_jl_Double__equals__O__Z(instance, x0);
    }
    case "boolean": {
      return $f_jl_Boolean__equals__O__Z(instance, x0);
    }
    case "undefined": {
      return $f_jl_Void__equals__O__Z(instance, x0);
    }
    default: {
      if (((!(!(instance && instance.$classData))) || (instance === null))) {
        return instance.H(x0);
      } else if ((instance instanceof $Long)) {
        return $f_jl_Long__equals__O__Z(instance.l, instance.h, x0);
      } else if ((instance instanceof $Char)) {
        return $f_jl_Character__equals__O__Z(instance.c, x0);
      } else {
        return $c_O.prototype.H.call(instance, x0);
      }
    }
  }
}
function $dp_hashCode__I(instance) {
  switch ((typeof instance)) {
    case "string": {
      return $f_T__hashCode__I(instance);
    }
    case "number": {
      return $f_jl_Double__hashCode__I(instance);
    }
    case "boolean": {
      return $f_jl_Boolean__hashCode__I(instance);
    }
    case "undefined": {
      return $f_jl_Void__hashCode__I(instance);
    }
    default: {
      if (((!(!(instance && instance.$classData))) || (instance === null))) {
        return instance.S();
      } else if ((instance instanceof $Long)) {
        return $f_jl_Long__hashCode__I(instance.l, instance.h);
      } else if ((instance instanceof $Char)) {
        return $f_jl_Character__hashCode__I(instance.c);
      } else {
        return $c_O.prototype.S.call(instance);
      }
    }
  }
}
function $dp_indexOf__I__I(instance, x0) {
  if (((typeof instance) === "string")) {
    return $f_T__indexOf__I__I(instance, x0);
  } else {
    return instance.nV(x0);
  }
}
function $dp_toString__T(instance) {
  return ((instance === (void 0)) ? "undefined" : instance.toString());
}
function $checkIntDivisor(arg0) {
  if ((arg0 === 0)) {
    throw new $c_jl_ArithmeticException("/ by zero");
  } else {
    return arg0;
  }
}
function $doubleToInt(arg0) {
  return ((arg0 > 2147483647) ? 2147483647 : ((arg0 < (-2147483648)) ? (-2147483648) : (arg0 | 0)));
}
function $cToS(arg0) {
  return String.fromCharCode(arg0);
}
var $fpBitsDataView = new DataView(new ArrayBuffer(8));
function $floatToBits(arg0) {
  var dataView = $fpBitsDataView;
  dataView.setFloat32(0, arg0, true);
  return dataView.getInt32(0, true);
}
function $floatFromBits(arg0) {
  var dataView = $fpBitsDataView;
  dataView.setInt32(0, arg0, true);
  return dataView.getFloat32(0, true);
}
function $doubleToBits(arg0) {
  var dataView = $fpBitsDataView;
  return $s_RTLong__fromDoubleBits__D__O__J(arg0, dataView);
}
function $doubleFromBits(arg0) {
  var dataView = $fpBitsDataView;
  return $s_RTLong__bitsToDouble__I__I__O__D(arg0.l, arg0.h, dataView);
}
function $resolveSuperRef(arg0, arg1) {
  var getPrototypeOf = Object.getPrototyeOf;
  var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
  var superProto = arg0.prototype;
  while ((superProto !== null)) {
    var desc = getOwnPropertyDescriptor(superProto, arg1);
    if ((desc !== (void 0))) {
      return desc;
    }
    superProto = getPrototypeOf(superProto);
  }
}
function $superGet(arg0, arg1, arg2) {
  var desc = $resolveSuperRef(arg0, arg2);
  if ((desc !== (void 0))) {
    var getter = desc.get;
    return ((getter !== (void 0)) ? getter.call(arg1) : getter.value);
  }
}
function $superSet(arg0, arg1, arg2, arg3) {
  var desc = $resolveSuperRef(arg0, arg2);
  if ((desc !== (void 0))) {
    var setter = desc.set;
    if ((setter !== (void 0))) {
      setter.call(arg1, arg3);
      return (void 0);
    }
  }
  throw new TypeError((("super has no setter '" + arg2) + "'."));
}
function $arraycopyGeneric(arg0, arg1, arg2, arg3, arg4) {
  if (((arg0 !== arg2) || (((arg3 - arg1) >>> 0) > (arg4 >>> 0)))) {
    for (var i = 0; (i < arg4); i = ((i + 1) | 0)) {
      arg2[((arg3 + i) | 0)] = arg0[((arg1 + i) | 0)];
    }
  } else {
    for (var i = ((arg4 - 1) | 0); (i >= 0); i = ((i - 1) | 0)) {
      arg2[((arg3 + i) | 0)] = arg0[((arg1 + i) | 0)];
    }
  }
}
var $lastIDHash = 0;
var $idHashCodeMap = new WeakMap();
function $systemIdentityHashCode(obj) {
  switch ((typeof obj)) {
    case "string": {
      return $f_T__hashCode__I(obj);
    }
    case "number": {
      return $f_jl_Double__hashCode__I(obj);
    }
    case "bigint": {
      var biHash = 0;
      if ((obj < BigInt(0))) {
        obj = (~obj);
      }
      while ((obj !== BigInt(0))) {
        biHash = (biHash ^ Number(BigInt.asIntN(32, obj)));
        obj = (obj >> BigInt(32));
      }
      return biHash;
    }
    case "boolean": {
      return (obj ? 1231 : 1237);
    }
    case "undefined": {
      return 0;
    }
    case "symbol": {
      var description = obj.description;
      return ((description === (void 0)) ? 0 : $f_T__hashCode__I(description));
    }
    default: {
      if ((obj === null)) {
        return 0;
      } else {
        var hash = $idHashCodeMap.get(obj);
        if ((hash === (void 0))) {
          hash = (($lastIDHash + 1) | 0);
          $lastIDHash = hash;
          $idHashCodeMap.set(obj, hash);
        }
        return hash;
      }
    }
  }
}
function $isByte(arg0) {
  return ((((typeof arg0) === "number") && (((arg0 << 24) >> 24) === arg0)) && ((1 / arg0) !== (1 / (-0))));
}
function $isShort(arg0) {
  return ((((typeof arg0) === "number") && (((arg0 << 16) >> 16) === arg0)) && ((1 / arg0) !== (1 / (-0))));
}
function $isInt(arg0) {
  return ((((typeof arg0) === "number") && ((arg0 | 0) === arg0)) && ((1 / arg0) !== (1 / (-0))));
}
function $isFloat(arg0) {
  return (((typeof arg0) === "number") && ((arg0 !== arg0) || (Math.fround(arg0) === arg0)));
}
function $bC(arg0) {
  return new $Char(arg0);
}
var $bC0 = $bC(0);
function $bL(arg0, arg1) {
  return new $Long(arg0, arg1);
}
var $bL0 = $bL(0, 0);
function $uC(arg0) {
  return ((arg0 === null) ? 0 : arg0.c);
}
function $uJ(arg0) {
  return ((arg0 === null) ? $bL0 : arg0);
}
/** @constructor */
function $c_O() {
}
$p = $c_O.prototype;
$p.constructor = $c_O;
/** @constructor */
function $h_O() {
}
$h_O.prototype = $p;
$p.S = (function() {
  return $systemIdentityHashCode(this);
});
$p.H = (function(that) {
  return (this === that);
});
$p.v = (function() {
  var i = this.S();
  return (($objectClassName(this) + "@") + (i >>> 0.0).toString(16));
});
$p.toString = (function() {
  return this.v();
});
function $ac_O(arg) {
  if (((typeof arg) === "number")) {
    this.m = new Array(arg);
    for (var i = 0; (i < arg); (i++)) {
      this.m[i] = null;
    }
  } else {
    this.m = arg;
  }
}
$p = $ac_O.prototype = new $h_O();
$p.constructor = $ac_O;
$p.bQ = (function(srcPos, dest, destPos, length) {
  $arraycopyGeneric(this.m, srcPos, dest.m, destPos, length);
});
$p.bw = (function() {
  return new $ac_O(this.m.slice());
});
function $ah_O() {
}
$ah_O.prototype = $p;
function $ac_Z(arg) {
  if (((typeof arg) === "number")) {
    this.m = new Array(arg);
    for (var i = 0; (i < arg); (i++)) {
      this.m[i] = false;
    }
  } else {
    this.m = arg;
  }
}
$p = $ac_Z.prototype = new $h_O();
$p.constructor = $ac_Z;
$p.bQ = (function(srcPos, dest, destPos, length) {
  $arraycopyGeneric(this.m, srcPos, dest.m, destPos, length);
});
$p.bw = (function() {
  return new $ac_Z(this.m.slice());
});
function $ac_C(arg) {
  if (((typeof arg) === "number")) {
    this.m = new Uint16Array(arg);
  } else {
    this.m = arg;
  }
}
$p = $ac_C.prototype = new $h_O();
$p.constructor = $ac_C;
$p.bQ = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.bw = (function() {
  return new $ac_C(this.m.slice());
});
function $ac_B(arg) {
  if (((typeof arg) === "number")) {
    this.m = new Int8Array(arg);
  } else {
    this.m = arg;
  }
}
$p = $ac_B.prototype = new $h_O();
$p.constructor = $ac_B;
$p.bQ = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.bw = (function() {
  return new $ac_B(this.m.slice());
});
function $ac_S(arg) {
  if (((typeof arg) === "number")) {
    this.m = new Int16Array(arg);
  } else {
    this.m = arg;
  }
}
$p = $ac_S.prototype = new $h_O();
$p.constructor = $ac_S;
$p.bQ = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.bw = (function() {
  return new $ac_S(this.m.slice());
});
function $ac_I(arg) {
  if (((typeof arg) === "number")) {
    this.m = new Int32Array(arg);
  } else {
    this.m = arg;
  }
}
$p = $ac_I.prototype = new $h_O();
$p.constructor = $ac_I;
$p.bQ = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.bw = (function() {
  return new $ac_I(this.m.slice());
});
function $ac_J(arg) {
  if (((typeof arg) === "number")) {
    arg = (arg << 1);
    this.m = new Int32Array(arg);
  } else {
    this.m = arg;
  }
}
$p = $ac_J.prototype = new $h_O();
$p.constructor = $ac_J;
$p.bQ = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray((srcPos << 1), (((srcPos + length) | 0) << 1)), (destPos << 1));
});
$p.bw = (function() {
  return new $ac_J(this.m.slice());
});
function $ac_F(arg) {
  if (((typeof arg) === "number")) {
    this.m = new Float32Array(arg);
  } else {
    this.m = arg;
  }
}
$p = $ac_F.prototype = new $h_O();
$p.constructor = $ac_F;
$p.bQ = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.bw = (function() {
  return new $ac_F(this.m.slice());
});
function $ac_D(arg) {
  if (((typeof arg) === "number")) {
    this.m = new Float64Array(arg);
  } else {
    this.m = arg;
  }
}
$p = $ac_D.prototype = new $h_O();
$p.constructor = $ac_D;
$p.bQ = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.bw = (function() {
  return new $ac_D(this.m.slice());
});
function $TypeData() {
  this.C = (void 0);
  this.n = null;
  this.O = null;
  this.B = null;
  this.D = 0;
  this.z = null;
  this.E = "";
  this.L = (void 0);
  this.A = (void 0);
  this.F = (void 0);
  this.w = (void 0);
  this.J = false;
  this.N = "";
  this.X = false;
  this.Y = false;
  this.Z = false;
  this.I = (void 0);
}
$p = $TypeData.prototype;
$p.p = (function(zero, arrayEncodedName, displayName, arrayClass, typedArrayClass) {
  this.n = ({});
  this.z = zero;
  this.E = arrayEncodedName;
  var self = this;
  this.F = ((that) => (that === self));
  this.N = displayName;
  this.X = true;
  this.I = ((obj) => false);
  if ((arrayClass !== (void 0))) {
    this.A = new $TypeData().y(this, arrayClass, typedArrayClass, (arrayEncodedName === "J"));
  }
  return this;
});
$p.i = (function(kindOrCtor, fullName, ancestors, isInstance) {
  var internalName = Object.getOwnPropertyNames(ancestors)[0];
  this.n = ancestors;
  this.E = (("L" + fullName) + ";");
  this.F = ((that) => (!(!that.n[internalName])));
  this.J = (kindOrCtor === 2);
  this.N = fullName;
  this.Y = (kindOrCtor === 1);
  this.I = (isInstance || ((obj) => (!(!((obj && obj.$classData) && obj.$classData.n[internalName])))));
  if (((typeof kindOrCtor) !== "number")) {
    kindOrCtor.prototype.$classData = this;
  }
  return this;
});
$p.y = (function(componentData, arrayClass, typedArrayClass, isLongArray, isAssignableFromFun) {
  arrayClass.prototype.$classData = this;
  var name = ("[" + componentData.E);
  this.C = arrayClass;
  this.n = ({
    A: 1,
    a: 1
  });
  this.O = componentData;
  this.B = componentData;
  this.D = 1;
  this.E = name;
  this.N = name;
  this.Z = true;
  var self = this;
  this.F = (isAssignableFromFun || ((that) => (self === that)));
  this.w = (isLongArray ? ((array) => {
    var len = (array.length | 0);
    var result = new arrayClass(len);
    var u = result.m;
    for (var i = 0; (i < len); i = ((i + 1) | 0)) {
      var srcElem = array[i];
      u[(i << 1)] = srcElem.l;
      u[(((i << 1) + 1) | 0)] = srcElem.h;
    }
    return result;
  }) : (typedArrayClass ? ((array) => new arrayClass(new typedArrayClass(array))) : ((array) => new arrayClass(array))));
  this.I = ((obj) => (obj instanceof arrayClass));
  return this;
});
$p.a = (function(componentData) {
  function ArrayClass(arg) {
    if (((typeof arg) === "number")) {
      this.m = new Array(arg);
      for (var i = 0; (i < arg); (i++)) {
        this.m[i] = null;
      }
    } else {
      this.m = arg;
    }
  }
  var $p = ArrayClass.prototype = new $ah_O();
  $p.constructor = ArrayClass;
  $p.bQ = (function(srcPos, dest, destPos, length) {
    $arraycopyGeneric(this.m, srcPos, dest.m, destPos, length);
  });
  $p.bw = (function() {
    return new ArrayClass(this.m.slice());
  });
  $p.$classData = this;
  var arrayBase = (componentData.B || componentData);
  var arrayDepth = (componentData.D + 1);
  var name = ("[" + componentData.E);
  this.C = ArrayClass;
  this.n = ({
    A: 1,
    a: 1
  });
  this.O = componentData;
  this.B = arrayBase;
  this.D = arrayDepth;
  this.E = name;
  this.N = name;
  this.Z = true;
  var isAssignableFromFun = ((that) => {
    var thatDepth = that.D;
    return ((thatDepth === arrayDepth) ? arrayBase.F(that.B) : ((thatDepth > arrayDepth) && (arrayBase === $d_O)));
  });
  this.F = isAssignableFromFun;
  this.w = ((array) => new ArrayClass(array));
  var self = this;
  this.I = ((obj) => {
    var data = (obj && obj.$classData);
    return ((!(!data)) && ((data === self) || isAssignableFromFun(data)));
  });
  return this;
});
$p.r = (function() {
  if ((!this.A)) {
    this.A = new $TypeData().a(this);
  }
  return this.A;
});
function $isArrayOf_O(obj, depth) {
  var data = (obj && obj.$classData);
  if ((!data)) {
    return false;
  } else {
    var arrayDepth = data.D;
    return ((arrayDepth === depth) ? (!data.B.X) : (arrayDepth > depth));
  }
}
function $isArrayOf_Z(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_Z))));
}
function $isArrayOf_C(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_C))));
}
function $isArrayOf_B(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_B))));
}
function $isArrayOf_S(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_S))));
}
function $isArrayOf_I(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_I))));
}
function $isArrayOf_J(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_J))));
}
function $isArrayOf_F(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_F))));
}
function $isArrayOf_D(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_D))));
}
var $d_O = new $TypeData();
$d_O.n = ({});
$d_O.E = "Ljava.lang.Object;";
$d_O.F = ((that) => (!that.X));
$d_O.N = "java.lang.Object";
$d_O.I = ((obj) => (obj !== null));
$d_O.A = new $TypeData().y($d_O, $ac_O, (void 0), false, ((that) => {
  var thatDepth = that.D;
  return ((thatDepth === 1) ? (!that.B.X) : (thatDepth > 1));
}));
$c_O.prototype.$classData = $d_O;
var $d_V = new $TypeData().p((void 0), "V", "void", (void 0), (void 0));
var $d_Z = new $TypeData().p(false, "Z", "boolean", $ac_Z, (void 0));
var $d_C = new $TypeData().p(0, "C", "char", $ac_C, Uint16Array);
var $d_B = new $TypeData().p(0, "B", "byte", $ac_B, Int8Array);
var $d_S = new $TypeData().p(0, "S", "short", $ac_S, Int16Array);
var $d_I = new $TypeData().p(0, "I", "int", $ac_I, Int32Array);
var $d_J = new $TypeData().p($bL0, "J", "long", $ac_J, Int32Array);
var $d_F = new $TypeData().p(0.0, "F", "float", $ac_F, Float32Array);
var $d_D = new $TypeData().p(0.0, "D", "double", $ac_D, Float64Array);
var $typedArraysAreBigEndian = (new Int8Array(new Int32Array([1]).buffer)[0] === 0);
function $constArrayBuffer_B(len, encoded) {
  var buf = new ArrayBuffer(len);
  var view = new DataView(buf);
  var regularChunksEnd = ((encoded.length - 4) | 0);
  var i = 0;
  var j = 0;
  var chunk = 0;
  while (true) {
    chunk = (((encoded.charCodeAt(i) | (encoded.charCodeAt(((i + 1) | 0)) << 8)) | (encoded.charCodeAt(((i + 2) | 0)) << 16)) | (encoded.charCodeAt(((i + 3) | 0)) << 24));
    chunk = ((((chunk - 808464432) | 0) - ((chunk & 1616928864) >>> 3)) | 0);
    chunk = (((chunk & 1056980736) >>> 2) | (chunk & 4128831));
    chunk = (((chunk & 268369920) >>> 4) | (chunk & 4095));
    if ((i === regularChunksEnd)) {
      break;
    }
    view.setUint32(j, chunk, true);
    i = ((i + 4) | 0);
    j = ((j + 3) | 0);
  }
  var trailing = ((len - j) | 0);
  view.setUint8(j, chunk);
  if ((trailing !== 1)) {
    view.setUint8(((j + 1) | 0), (chunk >>> 8));
    if ((trailing === 3)) {
      view.setUint8(((j + 2) | 0), (chunk >>> 16));
    }
  }
  return buf;
}
function $constArrayBuffer_S(len, encoded) {
  var buf = $constArrayBuffer_B((len << 1), encoded);
  if ($typedArraysAreBigEndian) {
    var view = new DataView(buf);
    var i = 0;
    while ((i !== len)) {
      view.putInt16(i, view.getInt16(i, true), false);
      i = ((i + 2) | 0);
    }
  }
  return buf;
}
function $constArrayBuffer_I(len, encoded) {
  var buf = $constArrayBuffer_B((len << 2), encoded);
  if ($typedArraysAreBigEndian) {
    var view = new DataView(buf);
    var i = 0;
    while ((i !== len)) {
      view.putInt32(i, view.getInt32(i, true), false);
      i = ((i + 4) | 0);
    }
  }
  return buf;
}
function $constArrayBuffer_J(len, encoded) {
  return $constArrayBuffer_I((len << 1), encoded);
}
function $constTypedArrayU_I(len, encoded, prevMask) {
  var buf = new Int32Array(len);
  var inLen = (encoded.length | 0);
  var prev = 0;
  var i = 0;
  var j = 0;
  var v = 0;
  while ((i !== inLen)) {
    var c = encoded.charCodeAt(i);
    if ((c < 80)) {
      v = ((v | (c - 48)) << 5);
    } else {
      v = (v | (c - 93));
      prev = (((prev & prevMask) + v) | 0);
      buf[j] = prev;
      j = ((j + 1) | 0);
      v = 0;
    }
    i = ((i + 1) | 0);
  }
  return buf;
}
function $constTypedArrayS_I(len, encoded, prevMask) {
  var buf = new Int32Array(len);
  var inLen = (encoded.length | 0);
  var prev = 0;
  var i = 0;
  var j = 0;
  var v = 0;
  var first = true;
  while ((i !== inLen)) {
    var c = encoded.charCodeAt(i);
    if ((c < 80)) {
      if (first) {
        v = (((c - 48) << 27) >> 22);
        first = false;
      } else {
        v = ((v | (c - 48)) << 5);
      }
    } else {
      if (first) {
        v = (((c - 93) << 27) >> 27);
      } else {
        v = (v | (c - 93));
        first = true;
      }
      prev = (((prev & prevMask) + v) | 0);
      buf[j] = prev;
      j = ((j + 1) | 0);
    }
    i = ((i + 1) | 0);
  }
  return buf;
}
function $constArrRaw_B(len, encoded) {
  return new $ac_B(new Int8Array($constArrayBuffer_B(len, encoded)));
}
function $constArrRaw_S(len, encoded) {
  return new $ac_S(new Int16Array($constArrayBuffer_S(len, encoded)));
}
function $constArrRaw_C(len, encoded) {
  return new $ac_C(new Uint16Array($constArrayBuffer_S(len, encoded)));
}
function $constArrRaw_I(len, encoded) {
  return new $ac_I(new Int32Array($constArrayBuffer_I(len, encoded)));
}
function $constArrRaw_J(len, encoded) {
  return new $ac_J(new Int32Array($constArrayBuffer_J(len, encoded)));
}
function $constArrUVals_I(len, encoded) {
  return new $ac_I($constTypedArrayU_I(len, encoded, 0));
}
function $constArrUDiffs_I(len, encoded) {
  return new $ac_I($constTypedArrayU_I(len, encoded, (-1)));
}
function $constArrSVals_I(len, encoded) {
  return new $ac_I($constTypedArrayS_I(len, encoded, 0));
}
function $constArrSDiffs_I(len, encoded) {
  return new $ac_I($constTypedArrayS_I(len, encoded, (-1)));
}
function $constArrUVals_J(len, encoded) {
  return new $ac_J($constTypedArrayU_I((len << 1), encoded, 0));
}
function $constArrUDiffs_J(len, encoded) {
  return new $ac_J($constTypedArrayU_I((len << 1), encoded, (-1)));
}
function $constArrSVals_J(len, encoded) {
  return new $ac_J($constTypedArrayS_I((len << 1), encoded, 0));
}
function $constArrSDiffs_J(len, encoded) {
  return new $ac_J($constTypedArrayS_I((len << 1), encoded, (-1)));
}
function $p_jl_System$SystemProperties$__loadSystemProperties__O($thiz) {
  var result = ({});
  result["java.version"] = "1.8";
  result["java.vm.specification.version"] = "1.8";
  result["java.vm.specification.vendor"] = "Oracle Corporation";
  result["java.vm.specification.name"] = "Java Virtual Machine Specification";
  result["java.vm.name"] = "Scala.js";
  result["java.vm.version"] = "1.22.0";
  result["java.specification.version"] = "1.8";
  result["java.specification.vendor"] = "Oracle Corporation";
  result["java.specification.name"] = "Java Platform API Specification";
  result["file.separator"] = "/";
  result["path.separator"] = ":";
  result["line.separator"] = "\n";
  return result;
}
/** @constructor */
function $c_jl_System$SystemProperties$() {
  this.fq = null;
  this.h8 = null;
  $n_jl_System$SystemProperties$ = this;
  this.fq = $p_jl_System$SystemProperties$__loadSystemProperties__O(this);
  this.h8 = null;
}
$p = $c_jl_System$SystemProperties$.prototype = new $h_O();
$p.constructor = $c_jl_System$SystemProperties$;
/** @constructor */
function $h_jl_System$SystemProperties$() {
}
$h_jl_System$SystemProperties$.prototype = $p;
$p.kv = (function(key, default$1) {
  if ((this.fq !== null)) {
    var dict = this.fq;
    return ((!(!$m_jl_Utils$Cache$().ha.call(dict, key))) ? dict[key] : default$1);
  } else {
    return this.h8.kv(key, default$1);
  }
});
var $d_jl_System$SystemProperties$ = new $TypeData().i($c_jl_System$SystemProperties$, "java.lang.System$SystemProperties$", ({
  at: 1
}));
var $n_jl_System$SystemProperties$;
function $m_jl_System$SystemProperties$() {
  if ((!$n_jl_System$SystemProperties$)) {
    $n_jl_System$SystemProperties$ = new $c_jl_System$SystemProperties$();
  }
  return $n_jl_System$SystemProperties$;
}
/** @constructor */
function $c_jl_Utils$Cache$() {
  this.ha = null;
  $n_jl_Utils$Cache$ = this;
  this.ha = Object.prototype.hasOwnProperty;
}
$p = $c_jl_Utils$Cache$.prototype = new $h_O();
$p.constructor = $c_jl_Utils$Cache$;
/** @constructor */
function $h_jl_Utils$Cache$() {
}
$h_jl_Utils$Cache$.prototype = $p;
var $d_jl_Utils$Cache$ = new $TypeData().i($c_jl_Utils$Cache$, "java.lang.Utils$Cache$", ({
  av: 1
}));
var $n_jl_Utils$Cache$;
function $m_jl_Utils$Cache$() {
  if ((!$n_jl_Utils$Cache$)) {
    $n_jl_Utils$Cache$ = new $c_jl_Utils$Cache$();
  }
  return $n_jl_Utils$Cache$;
}
function $f_jl_Void__equals__O__Z($thiz, that) {
  return ($thiz === that);
}
function $f_jl_Void__hashCode__I($thiz) {
  return 0;
}
function $f_jl_Void__toString__T($thiz) {
  return "undefined";
}
var $d_jl_Void = new $TypeData().i(0, "java.lang.Void", ({
  aw: 1
}), ((x) => (x === (void 0))));
/** @constructor */
function $c_ju_Arrays$() {
}
$p = $c_ju_Arrays$.prototype = new $h_O();
$p.constructor = $c_ju_Arrays$;
/** @constructor */
function $h_ju_Arrays$() {
}
$h_ju_Arrays$.prototype = $p;
$p.ls = (function(a, key) {
  var startIndex = 0;
  var endIndex = a.m.length;
  while (true) {
    if ((startIndex === endIndex)) {
      return (~startIndex);
    } else {
      var mid = ((((startIndex + endIndex) | 0) >>> 1) | 0);
      var elem = a.m[mid];
      var cmp = ((key === elem) ? 0 : ((key < elem) ? (-1) : 1));
      if ((cmp < 0)) {
        endIndex = mid;
        continue;
      }
      if ((cmp !== 0)) {
        startIndex = ((1 + mid) | 0);
        continue;
      }
      return mid;
    }
  }
});
var $d_ju_Arrays$ = new $TypeData().i($c_ju_Arrays$, "java.util.Arrays$", ({
  ax: 1
}));
var $n_ju_Arrays$;
function $m_ju_Arrays$() {
  if ((!$n_ju_Arrays$)) {
    $n_ju_Arrays$ = new $c_ju_Arrays$();
  }
  return $n_ju_Arrays$;
}
function $s_RTLong__remainderUnsigned__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().ne(alo, ahi, blo, bhi);
}
function $s_RTLong__remainder__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().nd(alo, ahi, blo, bhi);
}
function $s_RTLong__divideUnsigned__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().lX(alo, ahi, blo, bhi);
}
function $s_RTLong__divide__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().lW(alo, ahi, blo, bhi);
}
function $s_RTLong__fromDoubleBits__D__O__J(value, fpBitsDataView) {
  fpBitsDataView.setFloat64(0, value, true);
  var lo = (fpBitsDataView.getInt32(0, true) | 0);
  var hi = (fpBitsDataView.getInt32(4, true) | 0);
  return $bL(lo, hi);
}
function $s_RTLong__fromDouble__D__J(value) {
  return $m_RTLong$().ks(value);
}
function $s_RTLong__fromUnsignedInt__I__J(value) {
  return $bL(value, 0);
}
function $s_RTLong__fromInt__I__J(value) {
  var hi = (value >> 31);
  return $bL(value, hi);
}
function $s_RTLong__clz__I__I__I(lo, hi) {
  return ((hi !== 0) ? Math.clz32(hi) : ((32 + Math.clz32(lo)) | 0));
}
function $s_RTLong__toFloat__I__I__F(lo, hi) {
  return Math.fround(((4.294967296E9 * hi) + ((((((-2097152) & (hi ^ (hi >> 10))) === 0) || ((65535 & lo) === 0)) ? lo : (32768 | ((-32768) & lo))) >>> 0.0)));
}
function $s_RTLong__toDouble__I__I__D(lo, hi) {
  return ((4.294967296E9 * hi) + (lo >>> 0.0));
}
function $s_RTLong__toInt__I__I__I(lo, hi) {
  return lo;
}
function $s_RTLong__toString__I__I__T(lo, hi) {
  return $m_RTLong$().kS(lo, hi);
}
function $s_RTLong__bitsToDouble__I__I__O__D(lo, hi, fpBitsDataView) {
  fpBitsDataView.setInt32(0, lo, true);
  fpBitsDataView.setInt32(4, hi, true);
  return (+fpBitsDataView.getFloat64(0, true));
}
function $s_RTLong__mul__I__I__I__I__J(alo, ahi, blo, bhi) {
  var a0 = (65535 & alo);
  var a1 = ((alo >>> 16) | 0);
  var b0 = (65535 & blo);
  var b1 = ((blo >>> 16) | 0);
  var a0b0 = Math.imul(a0, b0);
  var a1b0 = Math.imul(a1, b0);
  var a0b1 = Math.imul(a0, b1);
  var lo = ((a0b0 + (((a1b0 + a0b1) | 0) << 16)) | 0);
  var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
  var hi = ((((((((Math.imul(alo, bhi) + Math.imul(ahi, blo)) | 0) + Math.imul(a1, b1)) | 0) + ((c1part >>> 16) | 0)) | 0) + (((((65535 & c1part) + a1b0) | 0) >>> 16) | 0)) | 0);
  return $bL(lo, hi);
}
function $s_RTLong__sub__I__I__I__I__J(alo, ahi, blo, bhi) {
  var lo = ((alo - blo) | 0);
  var hi = ((((ahi - bhi) | 0) - (((lo >>> 0) > (alo >>> 0)) | 0)) | 0);
  return $bL(lo, hi);
}
function $s_RTLong__add__I__I__I__I__J(alo, ahi, blo, bhi) {
  var lo = ((alo + blo) | 0);
  var hi = ((((ahi + bhi) | 0) + (((lo >>> 0) < (alo >>> 0)) | 0)) | 0);
  return $bL(lo, hi);
}
function $s_RTLong__sar__I__I__I__J(lo, hi, n) {
  var lo$1 = (((32 & n) === 0) ? (((lo >>> n) | 0) | ((hi << 1) << (~n))) : (hi >> n));
  var hi$1 = (((32 & n) === 0) ? (hi >> n) : (hi >> 31));
  return $bL(lo$1, hi$1);
}
function $s_RTLong__shr__I__I__I__J(lo, hi, n) {
  var lo$1 = (((32 & n) === 0) ? (((lo >>> n) | 0) | ((hi << 1) << (~n))) : ((hi >>> n) | 0));
  var hi$1 = (((32 & n) === 0) ? ((hi >>> n) | 0) : 0);
  return $bL(lo$1, hi$1);
}
function $s_RTLong__shl__I__I__I__J(lo, hi, n) {
  var lo$1 = (((32 & n) === 0) ? (lo << n) : 0);
  var hi$1 = (((32 & n) === 0) ? (((((lo >>> 1) | 0) >>> (~n)) | 0) | (hi << n)) : (lo << n));
  return $bL(lo$1, hi$1);
}
function $s_RTLong__xor__I__I__I__I__J(alo, ahi, blo, bhi) {
  var lo = (alo ^ blo);
  var hi = (ahi ^ bhi);
  return $bL(lo, hi);
}
function $s_RTLong__and__I__I__I__I__J(alo, ahi, blo, bhi) {
  var lo = (alo & blo);
  var hi = (ahi & bhi);
  return $bL(lo, hi);
}
function $s_RTLong__or__I__I__I__I__J(alo, ahi, blo, bhi) {
  var lo = (alo | blo);
  var hi = (ahi | bhi);
  return $bL(lo, hi);
}
function $s_RTLong__geu__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) >= (blo >>> 0)) : ((ahi >>> 0) > (bhi >>> 0)));
}
function $s_RTLong__gtu__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) > (blo >>> 0)) : ((ahi >>> 0) > (bhi >>> 0)));
}
function $s_RTLong__leu__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) <= (blo >>> 0)) : ((ahi >>> 0) < (bhi >>> 0)));
}
function $s_RTLong__ltu__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) < (blo >>> 0)) : ((ahi >>> 0) < (bhi >>> 0)));
}
function $s_RTLong__ge__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) >= (blo >>> 0)) : (ahi > bhi));
}
function $s_RTLong__gt__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) > (blo >>> 0)) : (ahi > bhi));
}
function $s_RTLong__le__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) <= (blo >>> 0)) : (ahi < bhi));
}
function $s_RTLong__lt__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) < (blo >>> 0)) : (ahi < bhi));
}
function $s_RTLong__notEquals__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return (((alo ^ blo) | (ahi ^ bhi)) !== 0);
}
function $s_RTLong__equals__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return (((alo ^ blo) | (ahi ^ bhi)) === 0);
}
/** @constructor */
function $c_RTLong$() {
}
$p = $c_RTLong$.prototype = new $h_O();
$p.constructor = $c_RTLong$;
/** @constructor */
function $h_RTLong$() {
}
$h_RTLong$.prototype = $p;
$p.kS = (function(lo, hi) {
  if ((hi === (lo >> 31))) {
    return ("" + lo);
  } else if ((((-2097152) & (hi ^ (hi >> 10))) === 0)) {
    return ("" + ((4.294967296E9 * hi) + (lo >>> 0.0)));
  } else {
    var sign = (hi >> 31);
    var xlo = (lo ^ sign);
    var rlo = ((xlo - sign) | 0);
    var rhi = (((hi ^ sign) + (((rlo >>> 0) < (xlo >>> 0)) | 0)) | 0);
    var aHat = ((4.294967296E9 * (rhi >>> 0.0)) + (rlo >>> 0.0));
    var qHat = (+Math.floor((1.0000000000000265E-9 * aHat)));
    var rHat = ((rlo - Math.imul(1000000000, (qHat | 0.0))) | 0);
    if ((rHat < 0)) {
      qHat = (qHat - 1.0);
      rHat = ((1000000000 + rHat) | 0);
    }
    var this$7 = rHat;
    var remStr = ("" + this$7);
    var $x_1 = qHat;
    var start = remStr.length;
    var s = ((("" + $x_1) + "000000000".substring(start)) + remStr);
    return ((hi < 0) ? ("-" + s) : s);
  }
});
$p.ks = (function(value) {
  if ((value < (-9.223372036854776E18))) {
    return $bL(0, (-2147483648));
  } else if ((value >= 9.223372036854776E18)) {
    return $bL((-1), 2147483647);
  } else {
    var rawLo = (value | 0.0);
    var rawHi = ((2.3283064365386963E-10 * value) | 0.0);
    var hi = (((value < 0.0) && (rawLo !== 0)) ? ((rawHi - 1) | 0) : rawHi);
    return $bL(rawLo, hi);
  }
});
$p.lW = (function(alo, ahi, blo, bhi) {
  var sign = (ahi >> 31);
  var xlo = (alo ^ sign);
  var rlo = ((xlo - sign) | 0);
  var rhi = (((ahi ^ sign) + (((rlo >>> 0) < (xlo >>> 0)) | 0)) | 0);
  var sign$1 = (bhi >> 31);
  var xlo$1 = (blo ^ sign$1);
  var rlo$1 = ((xlo$1 - sign$1) | 0);
  var rhi$1 = (((bhi ^ sign$1) + (((rlo$1 >>> 0) < (xlo$1 >>> 0)) | 0)) | 0);
  if (((rhi$1 | ((-2097152) & rlo$1)) === 0)) {
    var quotHi = (((rhi >>> 0) / ($checkIntDivisor(rlo$1) >>> 0)) | 0);
    var k = ((rhi - Math.imul(rlo$1, quotHi)) | 0);
    var quotLo = ((((4.294967296E9 * k) + (rlo >>> 0.0)) / rlo$1) | 0.0);
    var absR_$_lo = quotLo;
    var absR_$_hi = quotHi;
  } else {
    var aHat = ((4.294967296E9 * (rhi >>> 0.0)) + (rlo >>> 0.0));
    var bHat = ((4.294967296E9 * (rhi$1 >>> 0.0)) + (rlo$1 >>> 0.0));
    var x$1 = ((aHat / bHat) + 0.00390625);
    var lo = (x$1 | 0.0);
    var hi = ((2.3283064365386963E-10 * x$1) | 0.0);
    var a0 = (65535 & rlo$1);
    var a1 = ((rlo$1 >>> 16) | 0);
    var b0 = (65535 & lo);
    var b1 = ((lo >>> 16) | 0);
    var a0b0 = Math.imul(a0, b0);
    var a1b0 = Math.imul(a1, b0);
    var a0b1 = Math.imul(a0, b1);
    var lo$1 = ((a0b0 + (((a1b0 + a0b1) | 0) << 16)) | 0);
    var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
    if ((((((rhi - ((((((((Math.imul(rlo$1, hi) + Math.imul(rhi$1, lo)) | 0) + Math.imul(a1, b1)) | 0) + ((c1part >>> 16) | 0)) | 0) + (((((65535 & c1part) + a1b0) | 0) >>> 16) | 0)) | 0)) | 0) - (((((rlo - lo$1) | 0) >>> 0) > (rlo >>> 0)) | 0)) | 0) < 0)) {
      var lo$3 = ((lo - 1) | 0);
      var hi$3 = ((((hi - 1) | 0) + ((lo$3 !== (-1)) | 0)) | 0);
      var absR_$_lo = lo$3;
      var absR_$_hi = hi$3;
    } else {
      var absR_$_lo = lo;
      var absR_$_hi = hi;
    }
  }
  if (((ahi ^ bhi) >= 0)) {
    return $bL(absR_$_lo, absR_$_hi);
  } else {
    var lo$4 = ((-absR_$_lo) | 0);
    var hi$4 = ((((-absR_$_hi) | 0) - ((lo$4 !== 0) | 0)) | 0);
    return $bL(lo$4, hi$4);
  }
});
$p.lX = (function(alo, ahi, blo, bhi) {
  if (((bhi | ((-2097152) & blo)) === 0)) {
    var quotHi = (((ahi >>> 0) / ($checkIntDivisor(blo) >>> 0)) | 0);
    var k = ((ahi - Math.imul(blo, quotHi)) | 0);
    var quotLo = ((((4.294967296E9 * k) + (alo >>> 0.0)) / blo) | 0.0);
    return $bL(quotLo, quotHi);
  } else if ((bhi >= 0)) {
    var aHat = ((4.294967296E9 * (ahi >>> 0.0)) + (alo >>> 0.0));
    var bHat = ((4.294967296E9 * (bhi >>> 0.0)) + (blo >>> 0.0));
    var x$1 = ((aHat / bHat) + 0.00390625);
    var lo = (x$1 | 0.0);
    var hi = ((2.3283064365386963E-10 * x$1) | 0.0);
    var a0 = (65535 & blo);
    var a1 = ((blo >>> 16) | 0);
    var b0 = (65535 & lo);
    var b1 = ((lo >>> 16) | 0);
    var a0b0 = Math.imul(a0, b0);
    var a1b0 = Math.imul(a1, b0);
    var a0b1 = Math.imul(a0, b1);
    var lo$1 = ((a0b0 + (((a1b0 + a0b1) | 0) << 16)) | 0);
    var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
    if ((((((ahi - ((((((((Math.imul(blo, hi) + Math.imul(bhi, lo)) | 0) + Math.imul(a1, b1)) | 0) + ((c1part >>> 16) | 0)) | 0) + (((((65535 & c1part) + a1b0) | 0) >>> 16) | 0)) | 0)) | 0) - (((((alo - lo$1) | 0) >>> 0) > (alo >>> 0)) | 0)) | 0) < 0)) {
      var lo$3 = ((lo - 1) | 0);
      var hi$3 = ((((hi - 1) | 0) + ((lo$3 !== (-1)) | 0)) | 0);
      return $bL(lo$3, hi$3);
    } else {
      return $bL(lo, hi);
    }
  } else if (((ahi === bhi) ? ((alo >>> 0) < (blo >>> 0)) : ((ahi >>> 0) < (bhi >>> 0)))) {
    return $bL(0, 0);
  } else {
    return $bL(1, 0);
  }
});
$p.nd = (function(alo, ahi, blo, bhi) {
  var sign = (ahi >> 31);
  var xlo = (alo ^ sign);
  var rlo = ((xlo - sign) | 0);
  var rhi = (((ahi ^ sign) + (((rlo >>> 0) < (xlo >>> 0)) | 0)) | 0);
  var sign$1 = (bhi >> 31);
  var xlo$1 = (blo ^ sign$1);
  var rlo$1 = ((xlo$1 - sign$1) | 0);
  var rhi$1 = (((bhi ^ sign$1) + (((rlo$1 >>> 0) < (xlo$1 >>> 0)) | 0)) | 0);
  if (((rhi$1 | ((-2097152) & rlo$1)) === 0)) {
    var k$2 = (((rhi >>> 0) % ($checkIntDivisor(rlo$1) >>> 0)) | 0);
    var quotLo$2 = ((((4.294967296E9 * k$2) + (rlo >>> 0.0)) / rlo$1) | 0.0);
    var remLo = ((rlo - Math.imul(rlo$1, quotLo$2)) | 0);
    var absR_$_lo = remLo;
    var absR_$_hi = 0;
  } else {
    var aHat = ((4.294967296E9 * (rhi >>> 0.0)) + (rlo >>> 0.0));
    var bHat = ((4.294967296E9 * (rhi$1 >>> 0.0)) + (rlo$1 >>> 0.0));
    var x$1 = ((aHat / bHat) + 0.00390625);
    var lo = (x$1 | 0.0);
    var hi = ((2.3283064365386963E-10 * x$1) | 0.0);
    var a0 = (65535 & rlo$1);
    var a1 = ((rlo$1 >>> 16) | 0);
    var b0 = (65535 & lo);
    var b1 = ((lo >>> 16) | 0);
    var a0b0 = Math.imul(a0, b0);
    var a1b0 = Math.imul(a1, b0);
    var a0b1 = Math.imul(a0, b1);
    var lo$1 = ((a0b0 + (((a1b0 + a0b1) | 0) << 16)) | 0);
    var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
    var hi$1 = ((((((((Math.imul(rlo$1, hi) + Math.imul(rhi$1, lo)) | 0) + Math.imul(a1, b1)) | 0) + ((c1part >>> 16) | 0)) | 0) + (((((65535 & c1part) + a1b0) | 0) >>> 16) | 0)) | 0);
    var lo$2 = ((rlo - lo$1) | 0);
    var hi$2 = ((((rhi - hi$1) | 0) - (((lo$2 >>> 0) > (rlo >>> 0)) | 0)) | 0);
    if ((hi$2 < 0)) {
      var lo$3 = ((lo$2 + rlo$1) | 0);
      var hi$3 = ((((hi$2 + rhi$1) | 0) + (((lo$3 >>> 0) < (lo$2 >>> 0)) | 0)) | 0);
      var absR_$_lo = lo$3;
      var absR_$_hi = hi$3;
    } else {
      var absR_$_lo = lo$2;
      var absR_$_hi = hi$2;
    }
  }
  if ((ahi < 0)) {
    var lo$4 = ((-absR_$_lo) | 0);
    var hi$4 = ((((-absR_$_hi) | 0) - ((lo$4 !== 0) | 0)) | 0);
    return $bL(lo$4, hi$4);
  } else {
    return $bL(absR_$_lo, absR_$_hi);
  }
});
$p.ne = (function(alo, ahi, blo, bhi) {
  if (((bhi | ((-2097152) & blo)) === 0)) {
    var k$2 = (((ahi >>> 0) % ($checkIntDivisor(blo) >>> 0)) | 0);
    var quotLo$2 = ((((4.294967296E9 * k$2) + (alo >>> 0.0)) / blo) | 0.0);
    var remLo = ((alo - Math.imul(blo, quotLo$2)) | 0);
    return $bL(remLo, 0);
  } else if ((bhi >= 0)) {
    var aHat = ((4.294967296E9 * (ahi >>> 0.0)) + (alo >>> 0.0));
    var bHat = ((4.294967296E9 * (bhi >>> 0.0)) + (blo >>> 0.0));
    var x$1 = ((aHat / bHat) + 0.00390625);
    var lo = (x$1 | 0.0);
    var hi = ((2.3283064365386963E-10 * x$1) | 0.0);
    var a0 = (65535 & blo);
    var a1 = ((blo >>> 16) | 0);
    var b0 = (65535 & lo);
    var b1 = ((lo >>> 16) | 0);
    var a0b0 = Math.imul(a0, b0);
    var a1b0 = Math.imul(a1, b0);
    var a0b1 = Math.imul(a0, b1);
    var lo$1 = ((a0b0 + (((a1b0 + a0b1) | 0) << 16)) | 0);
    var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
    var hi$1 = ((((((((Math.imul(blo, hi) + Math.imul(bhi, lo)) | 0) + Math.imul(a1, b1)) | 0) + ((c1part >>> 16) | 0)) | 0) + (((((65535 & c1part) + a1b0) | 0) >>> 16) | 0)) | 0);
    var lo$2 = ((alo - lo$1) | 0);
    var hi$2 = ((((ahi - hi$1) | 0) - (((lo$2 >>> 0) > (alo >>> 0)) | 0)) | 0);
    if ((hi$2 < 0)) {
      var lo$3 = ((lo$2 + blo) | 0);
      var hi$3 = ((((hi$2 + bhi) | 0) + (((lo$3 >>> 0) < (lo$2 >>> 0)) | 0)) | 0);
      return $bL(lo$3, hi$3);
    } else {
      return $bL(lo$2, hi$2);
    }
  } else if (((ahi === bhi) ? ((alo >>> 0) < (blo >>> 0)) : ((ahi >>> 0) < (bhi >>> 0)))) {
    return $bL(alo, ahi);
  } else {
    var lo$4 = ((alo - blo) | 0);
    var hi$4 = ((((ahi - bhi) | 0) - (((lo$4 >>> 0) > (alo >>> 0)) | 0)) | 0);
    return $bL(lo$4, hi$4);
  }
});
var $d_RTLong$ = new $TypeData().i($c_RTLong$, "org.scalajs.linker.runtime.RuntimeLong$", ({
  az: 1
}));
var $n_RTLong$;
function $m_RTLong$() {
  if ((!$n_RTLong$)) {
    $n_RTLong$ = new $c_RTLong$();
  }
  return $n_RTLong$;
}
function $f_sc_IterableOnceOps__foreach__F1__V($thiz, f) {
  var it = $thiz.as();
  while (it.I()) {
    f.e(it.B());
  }
}
function $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, start, sep, end) {
  return (($thiz.b1() === 0) ? (("" + start) + end) : $thiz.gE($ct_scm_StringBuilder__(new $c_scm_StringBuilder()), start, sep, end).b3.a2);
}
function $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder($thiz, b, start, sep, end) {
  var jsb = b.b3;
  if ((start.length !== 0)) {
    jsb.a2 = (("" + jsb.a2) + start);
  }
  var it = $thiz.as();
  if (it.I()) {
    var obj = it.B();
    jsb.a2 = (("" + jsb.a2) + obj);
    while (it.I()) {
      if ((sep.length !== 0)) {
        jsb.a2 = (("" + jsb.a2) + sep);
      }
      var obj$1 = it.B();
      jsb.a2 = (("" + jsb.a2) + obj$1);
    }
  }
  if ((end.length !== 0)) {
    jsb.a2 = (("" + jsb.a2) + end);
  }
  return b;
}
/** @constructor */
function $c_sc_Iterator$ConcatIteratorCell(head, tail) {
  this.hg = null;
  this.dj = null;
  this.hg = head;
  this.dj = tail;
}
$p = $c_sc_Iterator$ConcatIteratorCell.prototype = new $h_O();
$p.constructor = $c_sc_Iterator$ConcatIteratorCell;
/** @constructor */
function $h_sc_Iterator$ConcatIteratorCell() {
}
$h_sc_Iterator$ConcatIteratorCell.prototype = $p;
$p.mn = (function() {
  return this.hg.e9().as();
});
var $d_sc_Iterator$ConcatIteratorCell = new $TypeData().i($c_sc_Iterator$ConcatIteratorCell, "scala.collection.Iterator$ConcatIteratorCell", ({
  aS: 1
}));
/** @constructor */
function $c_sc_StringOps$() {
  this.hh = null;
  $n_sc_StringOps$ = this;
  this.hh = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$1$2) => this.hh));
}
$p = $c_sc_StringOps$.prototype = new $h_O();
$p.constructor = $c_sc_StringOps$;
/** @constructor */
function $h_sc_StringOps$() {
}
$h_sc_StringOps$.prototype = $p;
var $d_sc_StringOps$ = new $TypeData().i($c_sc_StringOps$, "scala.collection.StringOps$", ({
  aY: 1
}));
var $n_sc_StringOps$;
function $m_sc_StringOps$() {
  if ((!$n_sc_StringOps$)) {
    $n_sc_StringOps$ = new $c_sc_StringOps$();
  }
  return $n_sc_StringOps$;
}
/** @constructor */
function $c_sci_IndexedSeqDefaults$() {
  this.hi = 0;
  $n_sci_IndexedSeqDefaults$ = this;
  try {
    $m_sc_StringOps$();
    var $x_1 = $m_jl_Integer$().mw($m_jl_System$SystemProperties$().kv("scala.collection.immutable.IndexedSeq.defaultApplyPreferredMaxLength", "64"), 10, 214748364);
  } catch (e) {
    if (false) {
      var $x_1 = 64;
    } else {
      var $x_1;
      throw e;
    }
  }
  this.hi = $x_1;
}
$p = $c_sci_IndexedSeqDefaults$.prototype = new $h_O();
$p.constructor = $c_sci_IndexedSeqDefaults$;
/** @constructor */
function $h_sci_IndexedSeqDefaults$() {
}
$h_sci_IndexedSeqDefaults$.prototype = $p;
var $d_sci_IndexedSeqDefaults$ = new $TypeData().i($c_sci_IndexedSeqDefaults$, "scala.collection.immutable.IndexedSeqDefaults$", ({
  b2: 1
}));
var $n_sci_IndexedSeqDefaults$;
function $m_sci_IndexedSeqDefaults$() {
  if ((!$n_sci_IndexedSeqDefaults$)) {
    $n_sci_IndexedSeqDefaults$ = new $c_sci_IndexedSeqDefaults$();
  }
  return $n_sci_IndexedSeqDefaults$;
}
/** @constructor */
function $c_sr_BoxesRunTime$() {
}
$p = $c_sr_BoxesRunTime$.prototype = new $h_O();
$p.constructor = $c_sr_BoxesRunTime$;
/** @constructor */
function $h_sr_BoxesRunTime$() {
}
$h_sr_BoxesRunTime$.prototype = $p;
$p.Q = (function(x, y) {
  return ((x === y) || ($is_jl_Number(x) ? this.m3(x, y) : ((x instanceof $Char) ? this.m2(x, y) : ((x === null) ? (y === null) : $dp_equals__O__Z(x, y)))));
});
$p.m3 = (function(xn, y) {
  if ($is_jl_Number(y)) {
    return this.fa(xn, y);
  } else if ((y instanceof $Char)) {
    if (((typeof xn) === "number")) {
      return ((+xn) === y.c);
    } else if ((xn instanceof $Long)) {
      var $x_1 = $uJ(xn);
      var x3_$_lo = $x_1.l;
      var x3_$_hi = $x_1.h;
      var value = y.c;
      var hi = (value >> 31);
      return (((x3_$_lo ^ value) | (x3_$_hi ^ hi)) === 0);
    } else {
      return ((xn === null) ? (y === null) : $dp_equals__O__Z(xn, y));
    }
  } else {
    return ((xn === null) ? (y === null) : $dp_equals__O__Z(xn, y));
  }
});
$p.fa = (function(xn, yn) {
  if (((typeof xn) === "number")) {
    var x2 = (+xn);
    if (((typeof yn) === "number")) {
      return (x2 === (+yn));
    } else if ((yn instanceof $Long)) {
      var $x_1 = $uJ(yn);
      var x3_$_lo = $x_1.l;
      var x3_$_hi = $x_1.h;
      return (x2 === ((4.294967296E9 * x3_$_hi) + (x3_$_lo >>> 0.0)));
    } else {
      return (false && yn.H(x2));
    }
  } else if ((xn instanceof $Long)) {
    var $x_2 = $uJ(xn);
    var x3$2_$_lo = $x_2.l;
    var x3$2_$_hi = $x_2.h;
    if ((yn instanceof $Long)) {
      var $x_3 = $uJ(yn);
      var x2$3_$_lo = $x_3.l;
      var x2$3_$_hi = $x_3.h;
      return (((x3$2_$_lo ^ x2$3_$_lo) | (x3$2_$_hi ^ x2$3_$_hi)) === 0);
    } else if (((typeof yn) === "number")) {
      var x3$3 = (+yn);
      return (((4.294967296E9 * x3$2_$_hi) + (x3$2_$_lo >>> 0.0)) === x3$3);
    } else {
      return (false && yn.H($bL(x3$2_$_lo, x3$2_$_hi)));
    }
  } else {
    return ((xn === null) ? (yn === null) : $dp_equals__O__Z(xn, yn));
  }
});
$p.m2 = (function(xc, y) {
  if ((y instanceof $Char)) {
    return (xc.c === y.c);
  } else if ($is_jl_Number(y)) {
    if (((typeof y) === "number")) {
      return ((+y) === xc.c);
    } else if ((y instanceof $Long)) {
      var $x_1 = $uJ(y);
      var x3_$_lo = $x_1.l;
      var x3_$_hi = $x_1.h;
      var value = xc.c;
      var hi = (value >> 31);
      return (((x3_$_lo ^ value) | (x3_$_hi ^ hi)) === 0);
    } else {
      return ((y === null) ? (xc === null) : $dp_equals__O__Z(y, xc));
    }
  } else {
    return ((xc === null) && (y === null));
  }
});
var $d_sr_BoxesRunTime$ = new $TypeData().i($c_sr_BoxesRunTime$, "scala.runtime.BoxesRunTime$", ({
  by: 1
}));
var $n_sr_BoxesRunTime$;
function $m_sr_BoxesRunTime$() {
  if ((!$n_sr_BoxesRunTime$)) {
    $n_sr_BoxesRunTime$ = new $c_sr_BoxesRunTime$();
  }
  return $n_sr_BoxesRunTime$;
}
/** @constructor */
function $c_sr_Scala3RunTime$() {
}
$p = $c_sr_Scala3RunTime$.prototype = new $h_O();
$p.constructor = $c_sr_Scala3RunTime$;
/** @constructor */
function $h_sr_Scala3RunTime$() {
}
$h_sr_Scala3RunTime$.prototype = $p;
$p.fg = (function() {
  throw $ct_jl_NullPointerException__T__(new $c_jl_NullPointerException(), "tried to cast away nullability, but value is null");
});
var $d_sr_Scala3RunTime$ = new $TypeData().i($c_sr_Scala3RunTime$, "scala.runtime.Scala3RunTime$", ({
  bA: 1
}));
var $n_sr_Scala3RunTime$;
function $m_sr_Scala3RunTime$() {
  if ((!$n_sr_Scala3RunTime$)) {
    $n_sr_Scala3RunTime$ = new $c_sr_Scala3RunTime$();
  }
  return $n_sr_Scala3RunTime$;
}
/** @constructor */
function $c_sr_ScalaRunTime$() {
}
$p = $c_sr_ScalaRunTime$.prototype = new $h_O();
$p.constructor = $c_sr_ScalaRunTime$;
/** @constructor */
function $h_sr_ScalaRunTime$() {
}
$h_sr_ScalaRunTime$.prototype = $p;
$p.cc = (function(x) {
  return $f_sc_IterableOnceOps__mkString__T__T__T__T(x.at(), (x.af() + "("), ",", ")");
});
var $d_sr_ScalaRunTime$ = new $TypeData().i($c_sr_ScalaRunTime$, "scala.runtime.ScalaRunTime$", ({
  bB: 1
}));
var $n_sr_ScalaRunTime$;
function $m_sr_ScalaRunTime$() {
  if ((!$n_sr_ScalaRunTime$)) {
    $n_sr_ScalaRunTime$ = new $c_sr_ScalaRunTime$();
  }
  return $n_sr_ScalaRunTime$;
}
/** @constructor */
function $c_sr_Statics$() {
}
$p = $c_sr_Statics$.prototype = new $h_O();
$p.constructor = $c_sr_Statics$;
/** @constructor */
function $h_sr_Statics$() {
}
$h_sr_Statics$.prototype = $p;
$p.i = (function(hash, data) {
  var h = this.ff(hash, data);
  var i = h;
  h = ((i << 13) | ((i >>> 19) | 0));
  return ((Math.imul(5, h) - 430675100) | 0);
});
$p.ff = (function(hash, data) {
  var k = data;
  k = Math.imul((-862048943), k);
  var i = k;
  k = ((i << 15) | ((i >>> 17) | 0));
  k = Math.imul(461845907, k);
  return (hash ^ k);
});
$p.a0 = (function(hash, length) {
  return this.lq((hash ^ length));
});
$p.lq = (function(h0) {
  var h = h0;
  h = (h ^ ((h >>> 16) | 0));
  h = Math.imul((-2048144789), h);
  h = (h ^ ((h >>> 13) | 0));
  h = Math.imul((-1028477387), h);
  h = (h ^ ((h >>> 16) | 0));
  return h;
});
$p.mB = (function(lv_$_lo, lv_$_hi) {
  return ((lv_$_hi === (lv_$_lo >> 31)) ? lv_$_lo : (lv_$_lo ^ lv_$_hi));
});
$p.ad = (function(dv) {
  var iv = $doubleToInt(dv);
  if ((iv === dv)) {
    return iv;
  } else {
    var $x_1 = $m_RTLong$().ks(dv);
    var lv_$_lo = $x_1.l;
    var lv_$_hi = $x_1.h;
    if ((((4.294967296E9 * lv_$_hi) + (lv_$_lo >>> 0.0)) === dv)) {
      return (lv_$_lo ^ lv_$_hi);
    } else {
      var valueInt = (dv | 0);
      if (((valueInt === dv) && ((1.0 / dv) !== (-Infinity)))) {
        return valueInt;
      } else if ((dv !== dv)) {
        return 2146959360;
      } else {
        var fpBitsDataView = $fpBitsDataView;
        fpBitsDataView.setFloat64(0, dv, true);
        return ((fpBitsDataView.getInt32(0, true) | 0) ^ (fpBitsDataView.getInt32(4, true) | 0));
      }
    }
  }
});
$p.u = (function(x) {
  if ((x === null)) {
    return 0;
  } else if (((typeof x) === "number")) {
    return this.ad((+x));
  } else if ((x instanceof $Long)) {
    var $x_1 = $uJ(x);
    return this.mB($x_1.l, $x_1.h);
  } else {
    return $dp_hashCode__I(x);
  }
});
$p.mu = (function(n) {
  throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
});
var $d_sr_Statics$ = new $TypeData().i($c_sr_Statics$, "scala.runtime.Statics$", ({
  bD: 1
}));
var $n_sr_Statics$;
function $m_sr_Statics$() {
  if ((!$n_sr_Statics$)) {
    $n_sr_Statics$ = new $c_sr_Statics$();
  }
  return $n_sr_Statics$;
}
/** @constructor */
function $c_sjs_js_ArrayOps$() {
}
$p = $c_sjs_js_ArrayOps$.prototype = new $h_O();
$p.constructor = $c_sjs_js_ArrayOps$;
/** @constructor */
function $h_sjs_js_ArrayOps$() {
}
$h_sjs_js_ArrayOps$.prototype = $p;
$p.gQ = (function(this$, elem, from) {
  var len = (this$.length | 0);
  var i = from;
  while ((i < len)) {
    if ($m_sr_BoxesRunTime$().Q(elem, this$[i])) {
      return i;
    }
    i = ((1 + i) | 0);
  }
  return (-1);
});
var $d_sjs_js_ArrayOps$ = new $TypeData().i($c_sjs_js_ArrayOps$, "scala.scalajs.js.ArrayOps$", ({
  bF: 1
}));
var $n_sjs_js_ArrayOps$;
function $m_sjs_js_ArrayOps$() {
  if ((!$n_sjs_js_ArrayOps$)) {
    $n_sjs_js_ArrayOps$ = new $c_sjs_js_ArrayOps$();
  }
  return $n_sjs_js_ArrayOps$;
}
/** @constructor */
function $c_s_util_hashing_MurmurHash3() {
}
$p = $c_s_util_hashing_MurmurHash3.prototype = new $h_O();
$p.constructor = $c_s_util_hashing_MurmurHash3;
/** @constructor */
function $h_s_util_hashing_MurmurHash3() {
}
$h_s_util_hashing_MurmurHash3.prototype = $p;
$p.i = (function(hash, data) {
  var h = this.ff(hash, data);
  var i = h;
  h = ((i << 13) | ((i >>> 19) | 0));
  return ((Math.imul(5, h) - 430675100) | 0);
});
$p.ff = (function(hash, data) {
  var k = data;
  k = Math.imul((-862048943), k);
  var i = k;
  k = ((i << 15) | ((i >>> 17) | 0));
  k = Math.imul(461845907, k);
  return (hash ^ k);
});
$p.a0 = (function(hash, length) {
  return this.fj((hash ^ length));
});
$p.fj = (function(hash) {
  var h = hash;
  h = (h ^ ((h >>> 16) | 0));
  h = Math.imul((-2048144789), h);
  h = (h ^ ((h >>> 13) | 0));
  h = Math.imul((-1028477387), h);
  h = (h ^ ((h >>> 16) | 0));
  return h;
});
$p.ee = (function(x, seed, ignorePrefix) {
  var arr = x.ae();
  if ((arr === 0)) {
    return ((!ignorePrefix) ? $f_T__hashCode__I(x.af()) : seed);
  } else {
    var h = seed;
    if ((!ignorePrefix)) {
      h = this.i(h, $f_T__hashCode__I(x.af()));
    }
    var i = 0;
    while ((i < arr)) {
      h = this.i(h, $m_sr_Statics$().u(x.a7(i)));
      i = ((1 + i) | 0);
    }
    return this.a0(h, arr);
  }
});
$p.nM = (function(xs, seed) {
  var a = 0;
  var b = 0;
  var n = 0;
  var c = 1;
  var iterator = xs.as();
  while (iterator.I()) {
    var x = iterator.B();
    var h = $m_sr_Statics$().u(x);
    a = ((a + h) | 0);
    b = (b ^ h);
    c = Math.imul(c, (1 | h));
    n = ((1 + n) | 0);
  }
  var h$2 = seed;
  h$2 = this.i(h$2, a);
  h$2 = this.i(h$2, b);
  h$2 = this.ff(h$2, c);
  return this.a0(h$2, n);
});
$p.mU = (function(xs, seed) {
  var it = xs.as();
  var h = seed;
  if ((!it.I())) {
    return this.a0(h, 0);
  }
  var x0 = it.B();
  if ((!it.I())) {
    return this.a0(this.i(h, $m_sr_Statics$().u(x0)), 1);
  }
  var x1 = it.B();
  var initial = $m_sr_Statics$().u(x0);
  h = this.i(h, initial);
  var h0 = h;
  var prev = $m_sr_Statics$().u(x1);
  var rangeDiff = ((prev - initial) | 0);
  var i = 2;
  while (it.I()) {
    h = this.i(h, prev);
    var hash = $m_sr_Statics$().u(it.B());
    if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
      h = this.i(h, hash);
      i = ((1 + i) | 0);
      while (it.I()) {
        h = this.i(h, $m_sr_Statics$().u(it.B()));
        i = ((1 + i) | 0);
      }
      return this.a0(h, i);
    }
    prev = hash;
    i = ((1 + i) | 0);
  }
  return this.fj(this.i(this.i(h0, rangeDiff), prev));
});
$p.n8 = (function(start, step, last, seed) {
  return this.fj(this.i(this.i(this.i(seed, start), step), last));
});
$p.mp = (function(a, seed) {
  var h = seed;
  var l = a.J();
  switch (l) {
    case 0: {
      return this.a0(h, 0);
      break;
    }
    case 1: {
      return this.a0(this.i(h, $m_sr_Statics$().u(a.ar(0))), 1);
      break;
    }
    default: {
      var initial = $m_sr_Statics$().u(a.ar(0));
      h = this.i(h, initial);
      var h0 = h;
      var prev = $m_sr_Statics$().u(a.ar(1));
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.i(h, prev);
        var hash = $m_sr_Statics$().u(a.ar(i));
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.i(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.i(h, $m_sr_Statics$().u(a.ar(i)));
            i = ((1 + i) | 0);
          }
          return this.a0(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.fj(this.i(this.i(h0, rangeDiff), prev));
    }
  }
});
$p.mA = (function(xs, seed) {
  var n = 0;
  var h = seed;
  var rangeState = 0;
  var rangeDiff = 0;
  var prev = 0;
  var initial = 0;
  var elems = xs;
  while ((!elems.a1())) {
    elems.fc();
  }
  return ((rangeState === 2) ? this.n8(initial, rangeDiff, prev, seed) : this.a0(h, n));
});
function $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form($thiz, p$3, faces) {
  var mesh$proxy1 = $m_Ltrivalibs_graphics_geometry_Mesh$().k9(faces, null, 0, new $c_Ltrivalibs_graphics_geometry_Pos3d$$anon$2(0));
  var evidence$1$proxy1 = new $c_Ltrivalibs_graphics_geometry_Pos3d$$anon$2(0);
  mesh$proxy1.m0();
  var faces$1 = mesh$proxy1.c1;
  var known = mesh$proxy1.dz;
  var vertexCount = $m_Ltrivalibs_graphics_geometry_buffers$package$().kh(faces$1);
  var data = new Float32Array((vertexCount << 3));
  var vi = 0;
  var fi = 0;
  while ((fi < (faces$1.length | 0))) {
    var face = faces$1[fi];
    var stored = ((known === null) ? null : known[fi].eA);
    var normal = ((stored === null) ? $m_Ltrivalibs_graphics_geometry_mesh$package$().ko(face, evidence$1$proxy1) : stored);
    var si = 0;
    while ((si < (face.length | 0))) {
      var arg1$2 = face[si];
      var arg4$2 = (vi << 3);
      var v = $f_s_Product2__productElement__I__O(arg1$2, 0);
      data[arg4$2] = v.j;
      data[((1 + arg4$2) | 0)] = v.n;
      data[((2 + arg4$2) | 0)] = v.l;
      var off$proxy1 = ((3 + arg4$2) | 0);
      var v$1 = $f_s_Product2__productElement__I__O(arg1$2, 1);
      data[off$proxy1] = v$1.d;
      data[((1 + off$proxy1) | 0)] = v$1.b;
      data[((5 + arg4$2) | 0)] = normal.j;
      data[((6 + arg4$2) | 0)] = normal.n;
      data[((7 + arg4$2) | 0)] = normal.l;
      vi = ((1 + vi) | 0);
      si = ((1 + si) | 0);
    }
    fi = ((1 + fi) | 0);
  }
  return p$3.kr(new $c_Ltrivalibs_graphics_geometry_BufferedGeometry(new $c_Ltrivalibs_graphics_buffers_VertexArray(data, vertexCount), $m_Ltrivalibs_graphics_geometry_buffers$package$().kn(faces$1, vertexCount)), (void 0), (void 0), (void 0), (void 0), (void 0), new $c_Ltrivalibs_graphics_shader_SchemaFields().c("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0).c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0).c("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0));
}
function $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__texSize$1__D__D__T2($thiz, w, h) {
  return $ct_T2__O__O__(new $c_T2(), $doubleToInt((w * $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().el)), $doubleToInt((h * $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().el)));
}
function $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__insideFamily$1__Ltrivalibs_graphics_math_gpu_Expr__Lsketchlib_utils_room_BeamFamily__Ltrivalibs_graphics_math_gpu_Expr($thiz, wp$1, f) {
  var o = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().am(wp$1), (-f.a3.b)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().cB(wp$1), f.a3.d));
  var d = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cv($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aC($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().gM($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().k6($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bu($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aC(o, f.b6), f.ay), 0.5)), 0.5)), f.ay);
  var e$proxy6 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().b2(d, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e((0.5 * f.bY)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(((0.5 * f.bY) + $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().dm)));
  var L$proxy9 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return L$proxy9.T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " - ") + e$proxy6.a) + ")"));
}
function $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__nearFamily$1__Ltrivalibs_graphics_math_gpu_Expr__Lsketchlib_utils_room_BeamFamily__Ltrivalibs_graphics_math_gpu_Expr($thiz, wp$2, f) {
  var o = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().am(wp$2), (-f.a3.b)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().cB(wp$2), f.a3.d));
  var d = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cv($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aC($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().gM($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().k6($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bu($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aC(o, f.b6), f.ay), 0.5)), 0.5)), f.ay);
  var e$proxy8 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().b2(d, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().fv));
  var L$proxy13 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return L$proxy13.T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " - ") + e$proxy8.a) + ")"));
}
function $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__wallAmbience$1__Lsketchlib_utils_bake_TextureBaker__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_painter_Form__Lsketchlib_utils_room_Wall__I__I__Ltrivalibs_graphics_painter_Panel($thiz, wallBaker$1, p$4, wallForm, wall, w, h) {
  var Painter_this = wallBaker$1.bW;
  var value$proxy15 = new $c_Ltrivalibs_graphics_math_cpu_Mat4(1.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0);
  var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(Painter_this.f, 16);
  var a = b.p;
  a[0] = value$proxy15.b9;
  a[1] = value$proxy15.ba;
  a[2] = value$proxy15.bb;
  a[3] = value$proxy15.bc;
  a[4] = value$proxy15.bd;
  a[5] = value$proxy15.be;
  a[6] = value$proxy15.bf;
  a[7] = value$proxy15.bg;
  a[8] = value$proxy15.bh;
  a[9] = value$proxy15.bi;
  a[10] = value$proxy15.bj;
  a[11] = value$proxy15.bk;
  a[12] = value$proxy15.bl;
  a[13] = value$proxy15.bm;
  a[14] = value$proxy15.bn;
  a[15] = value$proxy15.bo;
  b.r();
  var Painter_this$2 = wallBaker$1.bW;
  var shade$proxy1 = wallBaker$1.fz;
  var Bindable_this = $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape(Painter_this$2, wallForm, shade$proxy1, "none", (void 0));
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_BindPair("model", b).o);
  var panel = wallBaker$1.bW.by(w, h, (void 0), (void 0), (void 0), (void 0), true, "rgba8unorm", (void 0), Bindable_this, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  var e1$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("topY", wall.a4);
  var e2$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("topFade", ((wall.a4 < $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bE) ? (+$m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().dn.aG) : (+$m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().dn.aF)));
  var \u03b4scrutinee186 = (+e1$proxy2.o);
  var existing = (((Bindable_this.cZ.length | 0) > 1) ? Bindable_this.cZ[1] : null);
  var device$proxy1 = Bindable_this.gi.f;
  if ((existing !== null)) {
    var a$1 = existing.p;
    a$1[0] = \u03b4scrutinee186;
    existing.r();
    var $x_1 = existing;
  } else {
    var b$2 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(device$proxy1, 1);
    var a$2 = b$2.p;
    a$2[0] = \u03b4scrutinee186;
    b$2.r();
    var $x_1 = b$2;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 1, $x_1);
  var \u03b4scrutinee199 = (+e2$proxy1.o);
  var existing$2 = (((Bindable_this.cZ.length | 0) > 2) ? Bindable_this.cZ[2] : null);
  var device$proxy2 = Bindable_this.gi.f;
  if ((existing$2 !== null)) {
    var a$3 = existing$2.p;
    a$3[0] = \u03b4scrutinee199;
    existing$2.r();
    var $x_2 = existing$2;
  } else {
    var b$3 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(device$proxy2, 1);
    var a$4 = b$3.p;
    a$4[0] = \u03b4scrutinee199;
    b$3.r();
    var $x_2 = b$3;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 2, $x_2);
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(p$4, panel);
  return panel;
}
function $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__wallTex$1__Lsketchlib_utils_room_Hanging__Lsketchlib_utils_bake_TextureBaker__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_painter_Form__Lsketchlib_utils_room_Wall__sjs_js_Array__Ltrivalibs_graphics_painter_Panel($thiz, hanging$1, wallBaker$2, p$5, wallForm, wall, pieces) {
  var x10 = $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__texSize$1__D__D__T2($thiz, wall.a5, wall.a4);
  (x10.M() | 0);
  (x10.O() | 0);
  var \u03b48$ = x10;
  var w$2 = (\u03b48$.M() | 0);
  var h$2 = (\u03b48$.O() | 0);
  return hanging$1.lG($p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__wallAmbience$1__Lsketchlib_utils_bake_TextureBaker__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_painter_Form__Lsketchlib_utils_room_Wall__I__I__Ltrivalibs_graphics_painter_Panel($thiz, wallBaker$2, p$5, wallForm, wall, w$2, h$2), w$2, h$2, pieces);
}
function $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__flatPanel$1__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_painter_Panel($thiz, p$6, flatShade$1, c) {
  var Bindable_this = p$6.bx(flatShade$1, (void 0), (void 0), (void 0));
  var e1$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("color", c);
  var \u03b4scrutinee214 = e1$proxy3.o;
  var existing = (((Bindable_this.a6.length | 0) > 0) ? Bindable_this.a6[0] : null);
  var device$proxy3 = Bindable_this.c7.f;
  if ((existing !== null)) {
    var a = existing.p;
    a[0] = \u03b4scrutinee214.j;
    a[1] = \u03b4scrutinee214.n;
    a[2] = \u03b4scrutinee214.l;
    existing.r();
    var $x_1 = existing;
  } else {
    var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(device$proxy3, 4);
    var a$1 = b.p;
    a$1[0] = \u03b4scrutinee214.j;
    a$1[1] = \u03b4scrutinee214.n;
    a$1[2] = \u03b4scrutinee214.l;
    b.r();
    var $x_1 = b;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, $x_1);
  var panel = p$6.by(8, 8, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), Bindable_this, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(p$6, panel);
  return panel;
}
function $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__curate$1__sjs_js_Array__Lsketchlib_utils_room_Hanging__Lsketchlib_utils_room_Wall__I__sjs_js_Array($thiz, pieceImages$2, hanging$3, wall, wallIndex) {
  var out = [];
  var end = ($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().er.length | 0);
  var isEmpty = (end <= 0);
  var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
  if ((!isEmpty)) {
    var i = 0;
    while (true) {
      var x0 = i;
      var at = (wall.a5 * (+$m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().er[x0]));
      if (((at + (0.5 * $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().fx)) <= wall.a5)) {
        var pick = ((((Math.imul(wallIndex, ($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().er.length | 0)) + x0) | 0) % $checkIntDivisor((pieceImages$2.length | 0))) | 0);
        out.push(hanging$3.ml(wall, new $c_Lsketchlib_utils_room_PaintingSpec($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().fx, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hJ, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hI, pieceImages$2[pick], 3.0), at, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hG, (+$m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hK[pick])));
      }
      if ((i === scala$collection$immutable$Range$$lastElement)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  return out;
}
function $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__raiseWall$1__sjs_js_Array__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_GPUSampler__sjs_js_Array__Lsketchlib_utils_room_Hanging__Lsketchlib_utils_bake_TextureBaker__Lsketchlib_utils_room_Wall__I__V($thiz, aboveGround$1, p$7, texturedShade$1, sampler$1, pieceImages$3, hanging$4, wallBaker$3, wall, index) {
  var wallForm = $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form($thiz, p$7, [$m_Lsketchlib_utils_room_Walls$package$().n7(wall)]);
  var pieces = $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__curate$1__sjs_js_Array__Lsketchlib_utils_room_Hanging__Lsketchlib_utils_room_Wall__I__sjs_js_Array($thiz, pieceImages$3, hanging$4, wall, index);
  var Bindable_this = $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape(p$7, wallForm, texturedShade$1, "none", (void 0));
  var e1$proxy6 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler$1);
  var e2$proxy4 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__wallTex$1__Lsketchlib_utils_room_Hanging__Lsketchlib_utils_bake_TextureBaker__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_painter_Form__Lsketchlib_utils_room_Wall__sjs_js_Array__Ltrivalibs_graphics_painter_Panel($thiz, hanging$4, wallBaker$3, p$7, wallForm, wall, pieces));
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 1, e1$proxy6.o);
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e2$proxy4.o, 0, (-1), false));
  aboveGround$1.push(Bindable_this);
  var len = (pieces.length | 0);
  var i = 0;
  while ((i < len)) {
    var x0 = pieces[i];
    (aboveGround$1.push(x0.cK) | 0);
    i = ((1 + i) | 0);
  }
}
/** @constructor */
function $c_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$() {
  this.hy = 0.0;
  this.bD = 0.0;
  this.dp = 0.0;
  this.eo = 0.0;
  this.fu = 0.0;
  this.dm = 0.0;
  this.fv = 0.0;
  this.hz = 0.0;
  this.es = 0.0;
  this.hL = 0.0;
  this.fw = 0.0;
  this.hE = 0.0;
  this.hF = null;
  this.fy = 0.0;
  this.en = 0.0;
  this.em = 0.0;
  this.bE = 0.0;
  this.hQ = 0.0;
  this.hw = 0.0;
  this.eq = 0.0;
  this.ep = 0.0;
  this.el = 0.0;
  this.dn = null;
  this.ht = 0.0;
  this.hx = null;
  this.cD = null;
  this.et = null;
  this.hR = null;
  this.hu = null;
  this.hv = 0.0;
  this.hs = 0.0;
  this.hO = 0.0;
  this.hP = 0.0;
  this.hN = 0.0;
  this.hM = 0.0;
  this.hA = null;
  this.hC = 0.0;
  this.hD = 0.0;
  this.hB = 0.0;
  this.fx = 0.0;
  this.hJ = 0.0;
  this.hI = 0.0;
  this.hG = 0.0;
  this.er = null;
  this.hH = null;
  this.hK = null;
  $n_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$ = this;
  this.hy = 0.55;
  this.bD = 0.1;
  this.dp = 0.32;
  this.eo = 5.5;
  this.fu = 6.0E-4;
  this.dm = 0.02;
  this.fv = 0.28;
  this.hz = 0.5;
  this.es = 5.5;
  this.hL = ($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().eo * (+Math.sqrt(3.0)));
  this.fw = 2.5;
  this.hE = 0.25;
  this.hF = [new $c_T3(new $c_Ltrivalibs_graphics_math_cpu_Vec2((-1.9), (-1.6)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.0, 0.0), 3.6), new $c_T3(new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.9, 1.6), new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.0, 0.0), 3.6)];
  this.fy = 0.5;
  this.en = 1.7;
  this.em = $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().es;
  this.bE = ($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().em - $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().dp);
  this.hQ = 0.6;
  this.hw = 1.0;
  this.eq = ($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().em + $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hw);
  this.ep = (1.05 * ((($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().eq - $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bE) * ($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hL - $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().fy)) / ($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bE - $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().en)));
  this.el = 64.0;
  this.dn = new $c_T4(0.08, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.08), 0.08, 0.03);
  this.ht = 0.08;
  this.hx = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.8, 0.78, 0.75);
  this.cD = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.87, 0.87, 0.86);
  this.et = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.97, 0.97, 0.96);
  this.hR = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.88, 0.88, 0.87);
  this.hu = new $c_Ltrivalibs_graphics_math_cpu_Vec3(1.0, 0.99, 0.97);
  this.hv = 0.7;
  this.hs = 128.0;
  this.hO = 0.1;
  this.hP = 0.44;
  this.hN = 0.25;
  this.hM = 2.7;
  this.hA = new $c_Ltrivalibs_graphics_math_cpu_Vec3(2.0, 1.9, 1.7);
  this.hC = 5.0;
  this.hD = 3.7;
  this.hB = 0.52;
  this.fx = 1.0;
  this.hJ = 1.3;
  this.hI = 0.08;
  this.hG = 1.55;
  this.er = [0.3333333333333333, 0.6666666666666666];
  this.hH = [new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.4, 0.0, 0.0), new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.95, 0.45, 0.95), new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 0.0, 0.4), new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.45, 0.95, 0.95), new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 0.4, 0.0), new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.95, 0.95, 0.45), new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.03, 0.03, 0.03), new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.97, 0.97, 0.97)];
  this.hK = [0.85, 0.5, 0.85, 0.55, 0.85, 0.5, 1.0, 0.4];
}
$p = $c_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$.prototype = new $h_O();
$p.constructor = $c_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$;
/** @constructor */
function $h_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$() {
}
$h_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$.prototype = $p;
$p.mx = (function() {
  return (1.0 - ($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().cD.j / $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().et.j));
});
$p.kw = (function(dist, wp) {
  return $m_Lsketchlib_shaders_room_Grime$package$().mk(dist, $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().fb($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().f4(wp, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), 0.9), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "3")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().au(2.0), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().au(0.5), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().au(41.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().kp($m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().fb($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().f4(wp, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), 2.07), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "3")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().au(2.0), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().au(0.5), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().au(9.0))), 0.06, 0.91, 0.03, 0.3);
});
$p.gU = (function(wp, normal, edge) {
  var scaledWp = $m_Ltrivalibs_graphics_math_gpu_vec3$().aZ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().am(wp), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().U(wp), 0.2)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().U(wp), 0.3), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().cB(wp), 0.8), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().U(wp), 0.2)));
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().gS($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.74), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().kp($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bu($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L($m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().fb($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().f4(scaledWp, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), 0.1), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "3")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().au(3.6), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().au(0.12), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().au(120.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().fb($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().f4($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().lN(scaledWp, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), normal), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), 0.15), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "3")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().au(2.1), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().au(0.25), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().au(70.0)), 0.3), edge)), 1.3)));
});
$p.nk = (function(canvas) {
  $m_Ltrivalibs_graphics_painter_Painter$().mq(canvas, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((p$7) => {
    var sampler = $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler(p$7);
    var cam = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().lg(0.9, 1.0, 0.1, 100.0, 0.0, 0.0, new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().en, 0.0));
    $m_Ltrivalibs_dev_devPreserve$().lp(cam, "camera");
    var hexPoints = [];
    var i = 0;
    while (true) {
      var x0 = i;
      var a = (6.283185307179586 * (x0 / 6.0));
      (hexPoints.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2(($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().eo * (+Math.cos(a))), ($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().eo * (+Math.sin(a))))) | 0);
      if ((i === 5)) {
        break;
      }
      i = ((1 + i) | 0);
    }
    var hexagon = new $c_Lsketchlib_utils_room_Ring(hexPoints, 1.0, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().es);
    var array = $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hF;
    var len = (array.length | 0);
    var res = new Array(len);
    var i$1 = 0;
    while ((i$1 < len)) {
      var $x_1 = i$1;
      var x0$1 = array[i$1];
      res[$x_1] = $m_Lsketchlib_utils_room_Ring$().na(x0$1.av, x0$1.bA, (+x0$1.bR), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hE, (-1.0), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().fw);
      i$1 = ((1 + i$1) | 0);
    }
    var arr$proxy1 = [hexagon];
    var footprint = new $c_Lsketchlib_utils_room_Footprint(arr$proxy1.concat(res));
    var floorBnd = $m_Lsketchlib_utils_room_Boundary$().ka(footprint.bH);
    var ceilBnd = $m_Lsketchlib_utils_room_Plan$package$().lE(footprint, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().es);
    var bb = $m_Lsketchlib_utils_room_Plan$package$().lx(footprint);
    var bbW = ((+bb.aF) - (+bb.aE));
    var bbD = ((+bb.aG) - (+bb.bB));
    var floorForm = $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$7, [$m_Lsketchlib_utils_room_Surfaces$package$().kG(bb, 0.0, false, 0.0)]);
    var lightForm = $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$7, [$m_Lsketchlib_utils_room_Surfaces$package$().kG(bb, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().eq, true, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().ep)]);
    var walls = $m_Lsketchlib_utils_room_Walls$package$().kY($m_Lsketchlib_utils_room_Boundary$().kb(hexagon), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bE);
    var partitionWalls = [];
    var len$1 = (res.length | 0);
    var i$2 = 0;
    while ((i$2 < len$1)) {
      var x0$2 = res[i$2];
      var array$1 = $m_Lsketchlib_utils_room_Walls$package$().kY($m_Lsketchlib_utils_room_Boundary$().kb(x0$2), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().fw);
      var len$2 = (array$1.length | 0);
      var i$3 = 0;
      while ((i$3 < len$2)) {
        var x0$3 = array$1[i$3];
        (partitionWalls.push(x0$3) | 0);
        i$3 = ((1 + i$3) | 0);
      }
      i$2 = ((1 + i$2) | 0);
    }
    var families = [];
    var i$4 = 0;
    while (true) {
      var x0$4 = i$4;
      var a$1 = (0.5 * (6.283185307179586 * (x0$4 / 3.0)));
      (families.push(new $c_Lsketchlib_utils_room_BeamFamily(new $c_Ltrivalibs_graphics_math_cpu_Vec2((+Math.cos(a$1)), (+Math.sin(a$1))), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hy, 0.0, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bD)) | 0);
      if ((i$4 === 2)) {
        break;
      }
      i$4 = ((1 + i$4) | 0);
    }
    var beams = [];
    var end = (families.length | 0);
    var isEmpty = (end <= 0);
    var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
    if ((!isEmpty)) {
      var i$5 = 0;
      while (true) {
        var x0$5 = i$5;
        var bs = $m_Lsketchlib_utils_room_Raster$package$().m6(families[x0$5], ceilBnd, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().dp, ($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bE - (x0$5 * $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().fu)));
        var j = 0;
        while ((j < (bs.length | 0))) {
          beams.push(bs[j]);
          j = ((1 + j) | 0);
        }
        if ((i$5 === scala$collection$immutable$Range$$lastElement)) {
          break;
        }
        i$5 = ((1 + i$5) | 0);
      }
    }
    var array$2 = $m_Lsketchlib_utils_room_Raster$package$().mZ(ceilBnd, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bD, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().dp, ($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bE - ((families.length | 0) * $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().fu)));
    var len$3 = (array$2.length | 0);
    var i$6 = 0;
    while ((i$6 < len$3)) {
      var x0$6 = array$2[i$6];
      (beams.push(x0$6) | 0);
      i$6 = ((1 + i$6) | 0);
    }
    var atlas = new $c_Lsketchlib_utils_room_BeamAtlas(beams, ceilBnd);
    var beamForm = $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$7, atlas.ia);
    var x1 = $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__texSize$1__D__D__T2(this, bbW, bbD);
    (x1.M() | 0);
    (x1.O() | 0);
    var \u03b42$ = x1;
    var rfw$2 = (\u03b42$.M() | 0);
    var rfh$2 = (\u03b42$.O() | 0);
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var transform$proxy1 = (void 0);
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var format$proxy1 = (void 0);
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var mips$proxy1 = true;
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var clearColor$proxy1 = (void 0);
    var $x_3 = $m_Lsketchlib_utils_bake_Bake$package$();
    var program = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    $p_Lsketchlib_utils_bake_TextureBaker$__buildVert__Ltrivalibs_graphics_shader_dsl_Program__V($m_Lsketchlib_utils_bake_TextureBaker$(), program);
    var ctx = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg;
    try {
      var AssignTarget_this = ctx.W.C("color");
      var x0$7 = ctx.G.g("worldPos");
      var x1$1 = ctx.G.g("normal");
      ctx.G.g("uv");
      var value$proxy1 = $m_Ltrivalibs_graphics_math_gpu_vec4$().P($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().aD($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().aD($m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().eh($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hx), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().gU(x0$7, x1$1, $m_Lsketchlib_utils_room_Fields$package$().km(x0$7, x1$1, floorBnd, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().em), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().dn))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().kw($m_Lsketchlib_utils_room_Fields$package$().gK($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().fm(x0$7), floorBnd), x0$7)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$8 = (((("  " + AssignTarget_this.w) + " = ") + value$proxy1.a) + ";");
      var array$3 = [x0$8];
      var out = [];
      var i$7 = 0;
      while ((i$7 < (array$3.length | 0))) {
        var idx = i$7;
        var p = array$3[idx];
        if ((p.length > 0)) {
          out.push(p);
        }
        i$7 = ((1 + i$7) | 0);
      }
      var $x_2 = out.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev;
    }
    program.a9 = $x_2;
    var array$4 = reg.F;
    var len$4 = (array$4.length | 0);
    var i$8 = 0;
    while ((i$8 < len$4)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$4[i$8]);
      i$8 = ((1 + i$8) | 0);
    }
    var b = program.aA;
    var b$1 = program.a9;
    var helperFns$proxy1 = program.Y();
    var f$proxy6 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy7 = f$proxy6.c("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy8 = f$proxy7.c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy9 = f$proxy8.c("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().cb;
    var f$proxy10 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy11 = f$proxy10.c("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy12 = f$proxy11.c("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy13 = f$proxy12.c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
    var f$proxy14 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy14.c("model", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    var floorTex = $x_3.gF(new $c_Lsketchlib_utils_bake_TextureBaker(p$7, $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$7, f$proxy9, vertBuiltinIn, f$proxy13, fragOut, f$proxy14, new $c_Ltrivalibs_graphics_shader_SchemaFields(), b, b$1, helperFns$proxy1)), floorForm, rfw$2, rfh$2, transform$proxy1, format$proxy1, mips$proxy1, clearColor$proxy1);
    var x4 = $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__texSize$1__D__D__T2(this, (bbW + (2.0 * $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().ep)), (bbD + (2.0 * $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().ep)));
    (x4.M() | 0);
    (x4.O() | 0);
    var \u03b44$ = x4;
    var lw$2 = (\u03b44$.M() | 0);
    var lh$2 = (\u03b44$.O() | 0);
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var transform$proxy2 = (void 0);
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var mips$proxy2 = true;
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var clearColor$proxy2 = (void 0);
    var $x_5 = $m_Lsketchlib_utils_bake_Bake$package$();
    var program$2 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    $p_Lsketchlib_utils_bake_TextureBaker$__buildVert__Ltrivalibs_graphics_shader_dsl_Program__V($m_Lsketchlib_utils_bake_TextureBaker$(), program$2);
    var ctx$1 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$1 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$1 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$1;
    try {
      var x0$10 = ctx$1.G.g("worldPos");
      ctx$1.G.g("normal");
      ctx$1.G.g("uv");
      var x3 = ctx$1.W.C("color");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var wave = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("wave");
      var d$proxy2 = (0.5 * $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hB);
      var e$proxy2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().kN($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bu($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().am(x0$10), 6.283185307179586), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hC)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().kN($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bu($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().cB(x0$10), 6.283185307179586), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hD)));
      var L$proxy1 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var e$proxy3 = L$proxy1.T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(d$proxy2)) + " * ") + e$proxy2.a) + ")"));
      var L$proxy3 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$11 = wave.X(L$proxy3.T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " + ") + e$proxy3.a) + ")")));
      var value$proxy3 = $m_Ltrivalibs_graphics_math_gpu_vec4$().P($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().aD($m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().eh($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hA), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), wave), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$3 = (((("  " + x3.w) + " = ") + value$proxy3.a) + ";");
      var array$5 = [x0$11, x1$3];
      var out$1 = [];
      var i$9 = 0;
      while ((i$9 < (array$5.length | 0))) {
        var idx$1 = i$9;
        var p$1 = array$5[idx$1];
        if ((p$1.length > 0)) {
          out$1.push(p$1);
        }
        i$9 = ((1 + i$9) | 0);
      }
      var $x_4 = out$1.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$1;
    }
    program$2.a9 = $x_4;
    var array$6 = reg$1.F;
    var len$5 = (array$6.length | 0);
    var i$10 = 0;
    while ((i$10 < len$5)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$2, array$6[i$10]);
      i$10 = ((1 + i$10) | 0);
    }
    var b$2 = program$2.aA;
    var b$3 = program$2.a9;
    var helperFns$proxy2 = program$2.Y();
    var f$proxy15 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy16 = f$proxy15.c("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy17 = f$proxy16.c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy18 = f$proxy17.c("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cb;
    var f$proxy19 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy20 = f$proxy19.c("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy21 = f$proxy20.c("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy22 = f$proxy21.c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
    var f$proxy23 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy23.c("model", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    var lightTex = $x_5.gF(new $c_Lsketchlib_utils_bake_TextureBaker(p$7, $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$7, f$proxy18, vertBuiltinIn$1, f$proxy22, fragOut$1, f$proxy23, new $c_Ltrivalibs_graphics_shader_SchemaFields(), b$2, b$3, helperFns$proxy2)), lightForm, lw$2, lh$2, transform$proxy2, "rgba16float", mips$proxy2, clearColor$proxy2);
    var x7 = atlas.nG($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().el, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hs);
    (x7.M() | 0);
    (x7.O() | 0);
    var \u03b46$ = x7;
    var baw$2 = (\u03b46$.M() | 0);
    var bah$2 = (\u03b46$.O() | 0);
    var clearColor$1 = $m_Ltrivalibs_graphics_math_cpu_Vec4$().kU().e(new $c_T4($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().cD.j, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().cD.n, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().cD.l, 1.0));
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var transform$1 = (void 0);
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var format$1 = (void 0);
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var mips$1 = true;
    var $x_14 = $m_Lsketchlib_utils_bake_Bake$package$();
    var program$3 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    $p_Lsketchlib_utils_bake_TextureBaker$__buildVert__Ltrivalibs_graphics_shader_dsl_Program__V($m_Lsketchlib_utils_bake_TextureBaker$(), program$3);
    var ctx$2 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$2;
    try {
      var AssignTarget_this$1 = ctx$2.W.C("color");
      var x0$13 = ctx$2.G.g("worldPos");
      var x1$4 = ctx$2.G.g("normal");
      var x2$2 = ctx$2.G.g("uv");
      var dEdge = atlas.lO(x2$2);
      var dFromSoffitCenter = atlas.ny(x2$2);
      var e$proxy4 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().b2(dFromSoffitCenter, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(((0.5 * $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bD) - $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().dm)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(((0.5 * $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bD) + $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().dm)));
      var L$proxy5 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var soffitness = L$proxy5.T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " - ") + e$proxy4.a) + ")"));
      var e$proxy5 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().b2(dFromSoffitCenter, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e((0.5 * $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bD)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(((0.5 * $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bD) + $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().dm)));
      var L$proxy7 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var nearSoffit = L$proxy7.T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " - ") + e$proxy5.a) + ")"));
      var overlap = $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__insideFamily$1__Ltrivalibs_graphics_math_gpu_Expr__Lsketchlib_utils_room_BeamFamily__Ltrivalibs_graphics_math_gpu_Expr(this, x0$13, families[0]);
      var fi = 1;
      while ((fi < (families.length | 0))) {
        overlap = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L(overlap, $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__insideFamily$1__Ltrivalibs_graphics_math_gpu_Expr__Lsketchlib_utils_room_BeamFamily__Ltrivalibs_graphics_math_gpu_Expr(this, x0$13, families[fi]));
        fi = ((1 + fi) | 0);
      }
      var crossing = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().f8($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aC(overlap, 1.0));
      var e$proxy7 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().b2($m_Lsketchlib_utils_room_Fields$package$().gK($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().fm(x0$13), ceilBnd), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bD));
      var L$proxy11 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var atWall = L$proxy11.T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " - ") + e$proxy7.a) + ")"));
      var enclosure = $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__nearFamily$1__Ltrivalibs_graphics_math_gpu_Expr__Lsketchlib_utils_room_BeamFamily__Ltrivalibs_graphics_math_gpu_Expr(this, x0$13, families[0]);
      var ji = 1;
      while ((ji < (families.length | 0))) {
        enclosure = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L(enclosure, $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__nearFamily$1__Ltrivalibs_graphics_math_gpu_Expr__Lsketchlib_utils_room_BeamFamily__Ltrivalibs_graphics_math_gpu_Expr(this, x0$13, families[ji]));
        ji = ((1 + ji) | 0);
      }
      var p$proxy4 = ((0.5 * $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bD) / $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().fv);
      var t = ((p$proxy4 < 0.0) ? 0.0 : ((p$proxy4 > 1.0) ? 1.0 : p$proxy4));
      var ownFamilyBase = (1.0 - ((t * t) * (3.0 - (2.0 * t))));
      var junction = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().lF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aC(enclosure, ownFamilyBase), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(2.0));
      var s = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L(soffitness, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bN(nearSoffit, soffitness), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().kB(crossing, atWall)));
      var sideLift = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().f8($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bu($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aC($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().U(x0$13), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bE), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().dp));
      var sideTint = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().gR($m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().eh($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().et), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hu, sideLift);
      var tint = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().gR(sideTint, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().cD, s);
      var $x_9 = $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$();
      var $x_8 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
      var $x_7 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
      var L$proxy15 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var ambience = $x_9.gU(x0$13, x1$4, $x_8.b2($x_7.aq(dEdge, L$proxy15.T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " - ") + s.a) + ")"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().ht)));
      var $x_11 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
      var $x_10 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
      var L$proxy17 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var lit = $x_11.L(ambience, $x_10.aq(L$proxy17.T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " - ") + ambience.a) + ")")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q(sideLift, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hv)));
      var maxEnclosure = (((families.length | 0) - 1) | 0);
      var $x_13 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
      var $x_12 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bu(junction, maxEnclosure), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hz), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().mx());
      var L$proxy19 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var e$proxy9 = $x_13.aq($x_12, L$proxy19.T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " - ") + s.a) + ")")));
      var L$proxy21 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var junctionDim = L$proxy21.T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " - ") + e$proxy9.a) + ")"));
      var value$proxy5 = $m_Ltrivalibs_graphics_math_gpu_vec4$().P($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().aD($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().aD(tint, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), lit), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), junctionDim), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$14 = (((("  " + AssignTarget_this$1.w) + " = ") + value$proxy5.a) + ";");
      var array$7 = [x0$14];
      var out$2 = [];
      var i$11 = 0;
      while ((i$11 < (array$7.length | 0))) {
        var idx$2 = i$11;
        var p$2 = array$7[idx$2];
        if ((p$2.length > 0)) {
          out$2.push(p$2);
        }
        i$11 = ((1 + i$11) | 0);
      }
      var $x_6 = out$2.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$2;
    }
    program$3.a9 = $x_6;
    var array$8 = reg$2.F;
    var len$6 = (array$8.length | 0);
    var i$12 = 0;
    while ((i$12 < len$6)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$3, array$8[i$12]);
      i$12 = ((1 + i$12) | 0);
    }
    var b$4 = program$3.aA;
    var b$5 = program$3.a9;
    var helperFns$proxy3 = program$3.Y();
    var f$proxy24 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy25 = f$proxy24.c("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy26 = f$proxy25.c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy27 = f$proxy26.c("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cb;
    var f$proxy28 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy29 = f$proxy28.c("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy30 = f$proxy29.c("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy31 = f$proxy30.c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
    var f$proxy32 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy32.c("model", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    var beamTex = $x_14.gF(new $c_Lsketchlib_utils_bake_TextureBaker(p$7, $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$7, f$proxy27, vertBuiltinIn$2, f$proxy31, fragOut$2, f$proxy32, new $c_Ltrivalibs_graphics_shader_SchemaFields(), b$4, b$5, helperFns$proxy3)), beamForm, baw$2, bah$2, transform$1, format$1, mips$1, clearColor$1);
    var program$4 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    $p_Lsketchlib_utils_bake_TextureBaker$__buildVert__Ltrivalibs_graphics_shader_dsl_Program__V($m_Lsketchlib_utils_bake_TextureBaker$(), program$4);
    var ctx$3 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$3 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$3 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$3;
    try {
      var wp = ctx$3.G.g("worldPos");
      var normal = ctx$3.G.g("normal");
      var topY = ctx$3.t.g("topY");
      var AssignTarget_this$2 = ctx$3.W.C("color");
      var $x_23 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
      var $x_22 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_21 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_20 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_19 = $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().eh($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().et);
      var $x_18 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_17 = $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hR;
      var $x_16 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
      var e$proxy10 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().U(wp);
      var L$proxy23 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var value$proxy7 = $x_23.P($x_22.aD($x_21.aD($x_20.gR($x_19, $x_18, $x_17, $x_16.b2(L$proxy23.T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().bE)) + " - ") + e$proxy10.a) + ")")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hQ), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.0))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().gU(wp, normal, $m_Lsketchlib_utils_room_Fields$package$().km(wp, normal, floorBnd, topY, $m_Lsketchlib_utils_room_Fields$package$().nR($m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().dn, ctx$3.t.g("topFade"))))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().kw($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().U(wp), wp)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$16 = (((("  " + AssignTarget_this$2.w) + " = ") + value$proxy7.a) + ";");
      var array$9 = [x0$16];
      var out$3 = [];
      var i$13 = 0;
      while ((i$13 < (array$9.length | 0))) {
        var idx$3 = i$13;
        var p$3 = array$9[idx$3];
        if ((p$3.length > 0)) {
          out$3.push(p$3);
        }
        i$13 = ((1 + i$13) | 0);
      }
      var $x_15 = out$3.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$3;
    }
    program$4.a9 = $x_15;
    var array$10 = reg$3.F;
    var len$7 = (array$10.length | 0);
    var i$14 = 0;
    while ((i$14 < len$7)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$4, array$10[i$14]);
      i$14 = ((1 + i$14) | 0);
    }
    var b$6 = program$4.aA;
    var b$7 = program$4.a9;
    var helperFns$proxy4 = program$4.Y();
    var f$proxy33 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy34 = f$proxy33.c("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy35 = f$proxy34.c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy36 = f$proxy35.c("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cb;
    var f$proxy37 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy38 = f$proxy37.c("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy39 = f$proxy38.c("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy40 = f$proxy39.c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
    var f$proxy41 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy41.c("model", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    f$proxy41.c("topY", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
    f$proxy41.c("topFade", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
    var wallBaker = new $c_Lsketchlib_utils_bake_TextureBaker(p$7, $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$7, f$proxy36, vertBuiltinIn$3, f$proxy40, fragOut$3, f$proxy41, new $c_Ltrivalibs_graphics_shader_SchemaFields(), b$6, b$7, helperFns$proxy4));
    var program$5 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$4 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$4 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$4 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$4;
    try {
      var AssignTarget_this$3 = ctx$4.aW.C("uv");
      var value$proxy9 = ctx$4.bs.g("uv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$18 = (((("  " + AssignTarget_this$3.w) + " = ") + value$proxy9.a) + ";");
      var AssignTarget_this$2$1 = ctx$4.aW.dZ;
      var value$proxy11 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().df(ctx$4.dY.g("vp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cx(), $m_Ltrivalibs_graphics_math_gpu_vec4$().P(ctx$4.bs.g("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$());
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$5 = (((("  " + AssignTarget_this$2$1.w) + " = ") + value$proxy11.a) + ";");
      var array$11 = [x0$18, x1$5];
      var out$4 = [];
      var i$15 = 0;
      while ((i$15 < (array$11.length | 0))) {
        var idx$4 = i$15;
        var p$4 = array$11[idx$4];
        if ((p$4.length > 0)) {
          out$4.push(p$4);
        }
        i$15 = ((1 + i$15) | 0);
      }
      var $x_24 = out$4.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$4;
    }
    program$5.aA = $x_24;
    var array$12 = reg$4.F;
    var len$8 = (array$12.length | 0);
    var i$16 = 0;
    while ((i$16 < len$8)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$5, array$12[i$16]);
      i$16 = ((1 + i$16) | 0);
    }
    var ctx$2$1 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2$1 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2$1 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$2$1;
    try {
      var AssignTarget_this$4 = ctx$2$1.W.C("color");
      var tex = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex");
      var uv = ctx$2$1.G.g("uv");
      var sampler$1 = ctx$2$1.t.g("samp");
      var value$proxy13 = $m_Ltrivalibs_graphics_math_gpu_expr$package$().aZ(tex, uv, sampler$1);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var $x_25 = (((("  " + AssignTarget_this$4.w) + " = ") + value$proxy13.a) + ";");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$2$1;
    }
    program$5.a9 = $x_25;
    var array$13 = reg$2$1.F;
    var len$9 = (array$13.length | 0);
    var i$17 = 0;
    while ((i$17 < len$9)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$5, array$13[i$17]);
      i$17 = ((1 + i$17) | 0);
    }
    var b$8 = program$5.aA;
    var b$9 = program$5.a9;
    var helperFns$proxy5 = program$5.Y();
    var f$proxy42 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy43 = f$proxy42.c("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy44 = f$proxy43.c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy45 = f$proxy44.c("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$4 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cb;
    var f$proxy46 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy47 = f$proxy46.c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut$4 = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
    var f$proxy48 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy48.c("vp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    f$proxy48.c("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    var f$proxy49 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy49.c("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    var texturedShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$7, f$proxy45, vertBuiltinIn$4, f$proxy47, fragOut$4, f$proxy48, f$proxy49, b$8, b$9, helperFns$proxy5);
    var hanging = new $c_Lsketchlib_utils_room_Hanging(p$7, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hO, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hP, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hN, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hM);
    var program$6 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
    var ctx$5 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$5 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$5 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$5;
    try {
      var AssignTarget_this$5 = ctx$5.W.C("color");
      var value$proxy17 = $m_Ltrivalibs_graphics_math_gpu_vec4$().P(ctx$5.t.g("color"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var $x_26 = (((("  " + AssignTarget_this$5.w) + " = ") + value$proxy17.a) + ";");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$5;
    }
    program$6.K = $x_26;
    var array$14 = reg$5.F;
    var len$10 = (array$14.length | 0);
    var i$18 = 0;
    while ((i$18 < len$10)) {
      $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$6, array$14[i$18]);
      i$18 = ((1 + i$18) | 0);
    }
    var b$10 = program$6.K;
    var helperFns$proxy6 = program$6.Y();
    var attribs = $m_Ltrivalibs_graphics_shader_SchemaFields$().az;
    var vertBuiltinIn$5 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aV;
    var varyings = $m_Ltrivalibs_graphics_shader_SchemaFields$().aU;
    var fragOut$5 = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
    var f$proxy50 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy50.c("color", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 2);
    var flatShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$7, attribs, vertBuiltinIn$5, varyings, fragOut$5, f$proxy50, new $c_Ltrivalibs_graphics_shader_SchemaFields(), "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$10, helperFns$proxy6);
    var array$15 = $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().hH;
    var len$11 = (array$15.length | 0);
    var res$1 = new Array(len$11);
    var i$19 = 0;
    while ((i$19 < len$11)) {
      res$1[i$19] = $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__flatPanel$1__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_painter_Panel(this, p$7, flatShade, array$15[i$19]);
      i$19 = ((1 + i$19) | 0);
    }
    var Bindable_this = $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape(p$7, lightForm, texturedShade, "none", (void 0));
    var e1$proxy4 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    var e2$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", lightTex);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 1, e1$proxy4.o);
    $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e2$proxy2.o, 0, (-1), false));
    var Bindable_this$12 = $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape(p$7, beamForm, texturedShade, "none", (void 0));
    var e1$proxy5 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    var e2$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", beamTex);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$12, 1, e1$proxy5.o);
    $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$12, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e2$proxy3.o, 0, (-1), false));
    var aboveGround = [Bindable_this, Bindable_this$12];
    var end$1 = (walls.length | 0);
    var isEmpty$1 = (end$1 <= 0);
    var scala$collection$immutable$Range$$lastElement$1 = ((end$1 - 1) | 0);
    if ((!isEmpty$1)) {
      var i$20 = 0;
      while (true) {
        var x0$23 = i$20;
        $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__raiseWall$1__sjs_js_Array__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_GPUSampler__sjs_js_Array__Lsketchlib_utils_room_Hanging__Lsketchlib_utils_bake_TextureBaker__Lsketchlib_utils_room_Wall__I__V(this, aboveGround, p$7, texturedShade, sampler, res$1, hanging, wallBaker, walls[x0$23], x0$23);
        if ((i$20 === scala$collection$immutable$Range$$lastElement$1)) {
          break;
        }
        i$20 = ((1 + i$20) | 0);
      }
    }
    var end$2 = (partitionWalls.length | 0);
    var isEmpty$2 = (end$2 <= 0);
    var scala$collection$immutable$Range$$lastElement$2 = ((end$2 - 1) | 0);
    if ((!isEmpty$2)) {
      var i$21 = 0;
      while (true) {
        var x0$24 = i$21;
        $p_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$__raiseWall$1__sjs_js_Array__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_GPUSampler__sjs_js_Array__Lsketchlib_utils_room_Hanging__Lsketchlib_utils_bake_TextureBaker__Lsketchlib_utils_room_Wall__I__V(this, aboveGround, p$7, texturedShade, sampler, res$1, hanging, wallBaker, partitionWalls[x0$24], (((walls.length | 0) + x0$24) | 0));
        if ((i$21 === scala$collection$immutable$Range$$lastElement$2)) {
          break;
        }
        i$21 = ((1 + i$21) | 0);
      }
    }
    var wallColor = new $c_Ltrivalibs_graphics_math_cpu_Vec4(0.9, 0.9, 0.9, 0.0);
    var mirror = $m_Lsketchlib_utils_mirror_GaussianMirrorReflection$().lo(p$7, cam, aboveGround, "vp", $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().eq, $m_Ltrivalibs_graphics_geometry_Plane$().ii, 5.0, 3.0, 0.0, 0.6, 0.5, 3.0, wallColor);
    var canvasRes = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(p$7.f, 2);
    var program$7 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$6 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$6 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$6 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$6;
    try {
      var AssignTarget_this$6 = ctx$6.aW.C("uv");
      var value$proxy20 = ctx$6.bs.g("uv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$25 = (((("  " + AssignTarget_this$6.w) + " = ") + value$proxy20.a) + ";");
      var AssignTarget_this$2$2 = ctx$6.aW.dZ;
      var value$proxy22 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().df(ctx$6.dY.g("vp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cx(), $m_Ltrivalibs_graphics_math_gpu_vec4$().P(ctx$6.bs.g("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$());
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$6 = (((("  " + AssignTarget_this$2$2.w) + " = ") + value$proxy22.a) + ";");
      var array$16 = [x0$25, x1$6];
      var out$5 = [];
      var i$22 = 0;
      while ((i$22 < (array$16.length | 0))) {
        var idx$5 = i$22;
        var p$5 = array$16[idx$5];
        if ((p$5.length > 0)) {
          out$5.push(p$5);
        }
        i$22 = ((1 + i$22) | 0);
      }
      var $x_27 = out$5.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$6;
    }
    program$7.aA = $x_27;
    var array$17 = reg$6.F;
    var len$12 = (array$17.length | 0);
    var i$23 = 0;
    while ((i$23 < len$12)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$7, array$17[i$23]);
      i$23 = ((1 + i$23) | 0);
    }
    var ctx$2$2 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2$2 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2$2 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$2$2;
    try {
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var base = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("base");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var refl = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("refl");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var mix = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("mix");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var falloff = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("falloff");
      var $x_29 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$();
      var tex$1 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex");
      var uv$1 = ctx$2$2.G.g("uv");
      var sampler$2 = ctx$2$2.t.g("samp");
      var x0$27 = base.X($x_29.cA($m_Ltrivalibs_graphics_math_gpu_expr$package$().aZ(tex$1, uv$1, sampler$2)));
      var tex$2 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "reflTex");
      var uv$2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().lV($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().de(ctx$2$2.d4), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), ctx$2$2.t.g("res"));
      var sampler$3 = ctx$2$2.t.g("samp");
      var x1$7 = refl.X($m_Ltrivalibs_graphics_math_gpu_expr$package$().aZ(tex$2, uv$2, sampler$3));
      var e$proxy11 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().fo(refl), 0.4);
      var L$proxy25 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2$3 = falloff.X(L$proxy25.T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " - ") + e$proxy11.a) + ")")));
      var x3$1 = mix.X($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q(falloff, 0.25));
      var AssignTarget_this$7 = ctx$2$2.W.C("color");
      var $x_33 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
      var $x_32 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_31 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_30 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
      var L$proxy27 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var value$proxy24 = $x_33.P($x_32.k8($x_31.aD(base, $x_30, L$proxy27.T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " - ") + mix.a) + ")"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().aD($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cA(refl), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), mix)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x4$1 = (((("  " + AssignTarget_this$7.w) + " = ") + value$proxy24.a) + ";");
      var array$18 = [x0$27, x1$7, x2$3, x3$1, x4$1];
      var out$6 = [];
      var i$24 = 0;
      while ((i$24 < (array$18.length | 0))) {
        var idx$6 = i$24;
        var p$6 = array$18[idx$6];
        if ((p$6.length > 0)) {
          out$6.push(p$6);
        }
        i$24 = ((1 + i$24) | 0);
      }
      var $x_28 = out$6.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$2$2;
    }
    program$7.a9 = $x_28;
    var array$19 = reg$2$2.F;
    var len$13 = (array$19.length | 0);
    var i$25 = 0;
    while ((i$25 < len$13)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$7, array$19[i$25]);
      i$25 = ((1 + i$25) | 0);
    }
    var b$11 = program$7.aA;
    var b$12 = program$7.a9;
    var helperFns$proxy7 = program$7.Y();
    var f$proxy51 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy52 = f$proxy51.c("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy53 = f$proxy52.c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy54 = f$proxy53.c("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$6 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cb;
    var f$proxy55 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy56 = f$proxy55.c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut$6 = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
    var f$proxy57 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy57.c("vp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    f$proxy57.c("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    f$proxy57.c("res", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 2);
    var f$proxy58 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy58.c("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    f$proxy58.c("reflTex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    var floorShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$7, f$proxy54, vertBuiltinIn$6, f$proxy56, fragOut$6, f$proxy57, f$proxy58, b$11, b$12, helperFns$proxy7);
    var Bindable_this$23 = $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape(p$7, floorForm, floorShade, "front", (void 0));
    var e1$proxy7 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    var e2$proxy5 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", floorTex);
    var e3$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("reflTex", mirror.i1);
    var e4$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("res", canvasRes);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$23, 1, e1$proxy7.o);
    $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$23, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e2$proxy5.o, 0, (-1), false));
    $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$23, 1, new $c_Ltrivalibs_graphics_painter_PanelBinding(e3$proxy1.o, 0, (-1), false));
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$23, 2, e4$proxy1.o);
    var sceneVp = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(p$7.f, 16);
    var clearColor$3 = $m_Ltrivalibs_graphics_math_cpu_Vec4$().kU().e(new $c_T4(0.5, 0.6, 0.7, 1.0));
    var shapes$2 = aboveGround.concat([Bindable_this$23]);
    var Panel_this = p$7.by((void 0), (void 0), clearColor$3, true, true, (void 0), (void 0), "rgba16float", (void 0), (void 0), shapes$2, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
    var e1$proxy8 = new $c_Ltrivalibs_graphics_painter_BindPair("vp", sceneVp);
    var \u03b4scrutinee345 = e1$proxy8.o;
    Panel_this.kM("vp", \u03b4scrutinee345);
    var bloom = $m_Lsketchlib_utils_bloom_Bloom$().ln(p$7, Panel_this, 0.0035, 1.0, 3.0, 5, 0.9, 1.5);
    var input = $m_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$().mt(p$7.lD(), true, 400.0, 5.0, true, (void 0), 90.0, 50.0);
    var controller = new $c_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController(cam, input, 2.5, 1.0);
    p$7.mS(new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((v1$2, v2$2) => {
      var w = (+v1$2);
      var h = (+v2$2);
      var aspect$2 = (w / h);
      var fov$1 = cam.bL;
      var near$1 = cam.d2;
      var far$1 = cam.d1;
      var rotH$2 = cam.ap;
      var rotV$2 = cam.bM;
      var pos$2 = cam.N;
      cam.gW(fov$1, aspect$2, near$1, far$1, rotH$2, rotV$2, pos$2);
      var x$2 = 0.0;
      var y$3 = 0.0;
      x$2 = w;
      y$3 = h;
      var a$2 = canvasRes.p;
      a$2[0] = x$2;
      a$2[1] = y$3;
      canvasRes.r();
      mirror.ni(w, h);
    })));
    $m_Ltrivalibs_utils_animation_animate$package$().lf(((p$14) => ((arg1$2) => {
      var tpf = (+arg1$2);
      input.cz(tpf);
      controller.cz(tpf);
      cam.N = $m_Lsketchlib_utils_room_Confine$package$().lJ(floorBnd, cam.N, $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().fy, ($m_Ltrivalibs_dev_dev$package$().kk() ? cam.N.n : $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().en));
      var vp = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), cam.eY, $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$(), cam.kX());
      var a$3 = sceneVp.p;
      a$3[0] = vp.b9;
      a$3[1] = vp.ba;
      a$3[2] = vp.bb;
      a$3[3] = vp.bc;
      a$3[4] = vp.bd;
      a$3[5] = vp.be;
      a$3[6] = vp.bf;
      a$3[7] = vp.bg;
      a$3[8] = vp.bh;
      a$3[9] = vp.bi;
      a$3[10] = vp.bj;
      a$3[11] = vp.bk;
      a$3[12] = vp.bl;
      a$3[13] = vp.bm;
      a$3[14] = vp.bn;
      a$3[15] = vp.bo;
      sceneVp.r();
      mirror.mV(vp);
      $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(p$14, Panel_this);
      bloom.mW();
      p$14.nu(bloom.hV);
    }))(p$7));
  })));
});
var $d_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$ = new $TypeData().i($c_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$, "sketches.templates.rooms.hexpartitions.HexPartitions$package$", ({
  bL: 1
}));
var $n_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$;
function $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$() {
  if ((!$n_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$)) {
    $n_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$ = new $c_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$();
  }
  return $n_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$;
}
/** @constructor */
function $c_Lsketchlib_shaders_room_Grime$package$() {
}
$p = $c_Lsketchlib_shaders_room_Grime$package$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_shaders_room_Grime$package$;
/** @constructor */
function $h_Lsketchlib_shaders_room_Grime$package$() {
}
$h_Lsketchlib_shaders_room_Grime$package$.prototype = $p;
$p.mj = (function(patch, darken, patchiness) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().gS($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(darken), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q(patch, patchiness));
});
$p.mk = (function(dist, creep, patch, width, darken, creepAmount, patchiness) {
  var buildup = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().m5($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bu($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().h7($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().kB($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L(dist, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q(creep, creepAmount)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.0))), (width / 3.0)));
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().gS($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0), $m_Lsketchlib_shaders_room_Grime$package$().mj(patch, darken, patchiness), buildup);
});
var $d_Lsketchlib_shaders_room_Grime$package$ = new $TypeData().i($c_Lsketchlib_shaders_room_Grime$package$, "sketchlib.shaders.room.Grime$package$", ({
  bM: 1
}));
var $n_Lsketchlib_shaders_room_Grime$package$;
function $m_Lsketchlib_shaders_room_Grime$package$() {
  if ((!$n_Lsketchlib_shaders_room_Grime$package$)) {
    $n_Lsketchlib_shaders_room_Grime$package$ = new $c_Lsketchlib_shaders_room_Grime$package$();
  }
  return $n_Lsketchlib_shaders_room_Grime$package$;
}
/** @constructor */
function $c_Lsketchlib_utils_bake_Bake$package$() {
}
$p = $c_Lsketchlib_utils_bake_Bake$package$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_bake_Bake$package$;
/** @constructor */
function $h_Lsketchlib_utils_bake_Bake$package$() {
}
$h_Lsketchlib_utils_bake_Bake$package$.prototype = $p;
$p.gF = (function(baker, form, width, height, transform, format, mips, clearColor) {
  var Painter_this = baker.bW;
  var value$proxy8 = ((transform === (void 0)) ? new $c_Ltrivalibs_graphics_math_cpu_Mat4(1.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0) : transform);
  var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(Painter_this.f, 16);
  var a = b.p;
  a[0] = value$proxy8.b9;
  a[1] = value$proxy8.ba;
  a[2] = value$proxy8.bb;
  a[3] = value$proxy8.bc;
  a[4] = value$proxy8.bd;
  a[5] = value$proxy8.be;
  a[6] = value$proxy8.bf;
  a[7] = value$proxy8.bg;
  a[8] = value$proxy8.bh;
  a[9] = value$proxy8.bi;
  a[10] = value$proxy8.bj;
  a[11] = value$proxy8.bk;
  a[12] = value$proxy8.bl;
  a[13] = value$proxy8.bm;
  a[14] = value$proxy8.bn;
  a[15] = value$proxy8.bo;
  b.r();
  var Painter_this$2 = baker.bW;
  var shade$proxy1 = baker.fz;
  var Bindable_this = $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape(Painter_this$2, form, shade$proxy1, "none", (void 0));
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_BindPair("model", b).o);
  var format$1 = ((format === (void 0)) ? "rgba8unorm" : format);
  var panel = baker.bW.by(width, height, clearColor, (void 0), (void 0), (void 0), mips, format$1, (void 0), Bindable_this, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(baker.bW, panel);
  return panel;
});
var $d_Lsketchlib_utils_bake_Bake$package$ = new $TypeData().i($c_Lsketchlib_utils_bake_Bake$package$, "sketchlib.utils.bake.Bake$package$", ({
  bN: 1
}));
var $n_Lsketchlib_utils_bake_Bake$package$;
function $m_Lsketchlib_utils_bake_Bake$package$() {
  if ((!$n_Lsketchlib_utils_bake_Bake$package$)) {
    $n_Lsketchlib_utils_bake_Bake$package$ = new $c_Lsketchlib_utils_bake_Bake$package$();
  }
  return $n_Lsketchlib_utils_bake_Bake$package$;
}
/** @constructor */
function $c_Lsketchlib_utils_bake_TextureBaker(painter, shade) {
  this.bW = null;
  this.fz = null;
  this.bW = painter;
  this.fz = shade;
}
$p = $c_Lsketchlib_utils_bake_TextureBaker.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_bake_TextureBaker;
/** @constructor */
function $h_Lsketchlib_utils_bake_TextureBaker() {
}
$h_Lsketchlib_utils_bake_TextureBaker.prototype = $p;
var $d_Lsketchlib_utils_bake_TextureBaker = new $TypeData().i($c_Lsketchlib_utils_bake_TextureBaker, "sketchlib.utils.bake.TextureBaker", ({
  bO: 1
}));
function $p_Lsketchlib_utils_bake_TextureBaker$__buildVert__Ltrivalibs_graphics_shader_dsl_Program__V($thiz, program) {
  var ctx = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg;
  try {
    var uv = ctx.bs.g("uv");
    var AssignTarget_this = ctx.aW.C("worldPos");
    var value$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cA($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().df($thiz.fA, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cx(), $m_Ltrivalibs_graphics_math_gpu_vec4$().P(ctx.bs.g("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$()));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x0 = (((("  " + AssignTarget_this.w) + " = ") + value$proxy1.a) + ";");
    var AssignTarget_this$2 = ctx.aW.C("normal");
    var value$proxy3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().mR($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cA($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().df($thiz.fA, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cx(), $m_Ltrivalibs_graphics_math_gpu_vec4$().P(ctx.bs.g("normal"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$())), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$());
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x1 = (((("  " + AssignTarget_this$2.w) + " = ") + value$proxy3.a) + ";");
    var AssignTarget_this$3 = ctx.aW.C("uv");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x2 = (((("  " + AssignTarget_this$3.w) + " = ") + uv.a) + ";");
    var AssignTarget_this$4 = ctx.aW.dZ;
    var $x_5 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
    var $x_4 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$();
    var $x_3 = $m_Ltrivalibs_graphics_math_gpu_vec2$();
    var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().am(uv);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var e$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(uv);
    var value$proxy6 = $x_5.aZ($x_4.ma($x_3.P($x_2, $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R().T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " - ") + e$proxy1.a) + ")"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$()), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x3 = (((("  " + AssignTarget_this$4.w) + " = ") + value$proxy6.a) + ";");
    var array = [x0, x1, x2, x3];
    var out = [];
    var i = 0;
    while ((i < (array.length | 0))) {
      var idx = i;
      var p = array[idx];
      if ((p.length > 0)) {
        out.push(p);
      }
      i = ((1 + i) | 0);
    }
    var $x_1 = out.join("\n");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev;
  }
  program.aA = $x_1;
  var array$1 = reg.F;
  var len = (array$1.length | 0);
  var i$1 = 0;
  while ((i$1 < len)) {
    $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
    i$1 = ((1 + i$1) | 0);
  }
}
/** @constructor */
function $c_Lsketchlib_utils_bake_TextureBaker$() {
  this.fA = null;
  $n_Lsketchlib_utils_bake_TextureBaker$ = this;
  this.fA = ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "model"));
}
$p = $c_Lsketchlib_utils_bake_TextureBaker$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_bake_TextureBaker$;
/** @constructor */
function $h_Lsketchlib_utils_bake_TextureBaker$() {
}
$h_Lsketchlib_utils_bake_TextureBaker$.prototype = $p;
var $d_Lsketchlib_utils_bake_TextureBaker$ = new $TypeData().i($c_Lsketchlib_utils_bake_TextureBaker$, "sketchlib.utils.bake.TextureBaker$", ({
  bP: 1
}));
var $n_Lsketchlib_utils_bake_TextureBaker$;
function $m_Lsketchlib_utils_bake_TextureBaker$() {
  if ((!$n_Lsketchlib_utils_bake_TextureBaker$)) {
    $n_Lsketchlib_utils_bake_TextureBaker$ = new $c_Lsketchlib_utils_bake_TextureBaker$();
  }
  return $n_Lsketchlib_utils_bake_TextureBaker$;
}
/** @constructor */
function $c_Lsketchlib_utils_bloom_Bloom$() {
}
$p = $c_Lsketchlib_utils_bloom_Bloom$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_bloom_Bloom$;
/** @constructor */
function $h_Lsketchlib_utils_bloom_Bloom$() {
}
$h_Lsketchlib_utils_bloom_Bloom$.prototype = $p;
$p.ln = (function(p, scene, intensity, threshold, blurRadius, mipLevels, toneKnee, toneWhite) {
  if ((mipLevels < 2)) {
    var message$proxy1 = (("bloom mipLevels must be >= 2 (got " + mipLevels) + ")");
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy1)).x;
  }
  var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(p.f, 1);
  var a = b.p;
  a[0] = blurRadius;
  b.r();
  var b$2 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(p.f, 1);
  var a$1 = b$2.p;
  a$1[0] = intensity;
  b$2.r();
  var sampler = $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler(p);
  var program = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg;
  try {
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var color = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("color");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var brightness = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("brightness");
    var x0 = color.X($m_Ltrivalibs_graphics_math_gpu_expr$package$().fe($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "scene"), $m_Ltrivalibs_graphics_math_gpu_ivec2$().cd($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().de(ctx.d4))));
    var x1 = brightness.X($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().am(color), 0.2126), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().U(color), 0.7152)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cB(color), 0.0722)));
    var AssignTarget_this = ctx.W.C("color");
    var value$proxy1 = $m_Ltrivalibs_graphics_math_gpu_expr$package$().no($m_Ltrivalibs_graphics_math_gpu_vec4$().lm($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0)), color, $m_Ltrivalibs_graphics_math_gpu_expr$package$().mb(brightness, ctx.t.g("threshold")));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x2 = (((("  " + AssignTarget_this.w) + " = ") + value$proxy1.a) + ";");
    var array = [x0, x1, x2];
    var out = [];
    var i = 0;
    while ((i < (array.length | 0))) {
      var idx = i;
      var p$1 = array[idx];
      if ((p$1.length > 0)) {
        out.push(p$1);
      }
      i = ((1 + i) | 0);
    }
    var $x_1 = out.join("\n");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev;
  }
  program.K = $x_1;
  var array$1 = reg.F;
  var len = (array$1.length | 0);
  var i$1 = 0;
  while ((i$1 < len)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
    i$1 = ((1 + i$1) | 0);
  }
  var b$1 = program.K;
  var helperFns$proxy1 = program.Y();
  var attribs = $m_Ltrivalibs_graphics_shader_SchemaFields$().az;
  var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().aV;
  var varyings = $m_Ltrivalibs_graphics_shader_SchemaFields$().aU;
  var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
  var f$proxy1 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy1.c("threshold", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  var f$proxy2 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy2.c("scene", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  var thresholdShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p, attribs, vertBuiltinIn, varyings, fragOut, f$proxy1, f$proxy2, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$1, helperFns$proxy1);
  var program$2 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx$1 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg$1 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev$1 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$1;
  try {
    var AssignTarget_this$1 = ctx$1.W.C("color");
    var value$proxy3 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$().ly($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex"), ctx$1.t.g("samp"), ctx$1.G.g("uv"), ctx$1.t.g("blurRadius"), null);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var $x_2 = (((("  " + AssignTarget_this$1.w) + " = ") + value$proxy3.a) + ";");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$1;
  }
  program$2.K = $x_2;
  var array$2 = reg$1.F;
  var len$1 = (array$2.length | 0);
  var i$2 = 0;
  while ((i$2 < len$1)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$2, array$2[i$2]);
    i$2 = ((1 + i$2) | 0);
  }
  var b$3 = program$2.K;
  var helperFns$proxy2 = program$2.Y();
  var attribs$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().az;
  var vertBuiltinIn$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aV;
  var varyings$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aU;
  var fragOut$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
  var f$proxy3 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy3.c("blurRadius", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.c("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
  var f$proxy4 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy4.c("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  var downsampleShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p, attribs$1, vertBuiltinIn$1, varyings$1, fragOut$1, f$proxy3, f$proxy4, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$3, helperFns$proxy2);
  var program$3 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx$2 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg$2 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev$2 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$2;
  try {
    var AssignTarget_this$2 = ctx$2.W.C("color");
    var value$proxy5 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$().nD($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex"), ctx$2.t.g("samp"), ctx$2.G.g("uv"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q(ctx$2.t.g("blurRadius"), 0.5), null);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var $x_3 = (((("  " + AssignTarget_this$2.w) + " = ") + value$proxy5.a) + ";");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$2;
  }
  program$3.K = $x_3;
  var array$3 = reg$2.F;
  var len$2 = (array$3.length | 0);
  var i$3 = 0;
  while ((i$3 < len$2)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$3, array$3[i$3]);
    i$3 = ((1 + i$3) | 0);
  }
  var b$4 = program$3.K;
  var helperFns$proxy3 = program$3.Y();
  var attribs$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().az;
  var vertBuiltinIn$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aV;
  var varyings$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aU;
  var fragOut$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
  var f$proxy5 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy5.c("blurRadius", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy5.c("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
  var f$proxy6 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy6.c("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  var upsampleShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p, attribs$2, vertBuiltinIn$2, varyings$2, fragOut$2, f$proxy5, f$proxy6, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$4, helperFns$proxy3);
  var layers = [];
  var Bindable_this = p.bx(thresholdShade, (void 0), (void 0), (void 0));
  var e1$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("scene", scene);
  var e2$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("threshold", threshold);
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e1$proxy1.o, 0, (-1), false));
  var \u03b4scrutinee48 = (+e2$proxy1.o);
  var existing = (((Bindable_this.a6.length | 0) > 0) ? Bindable_this.a6[0] : null);
  var device$proxy1 = Bindable_this.c7.f;
  if ((existing !== null)) {
    var a$2 = existing.p;
    a$2[0] = \u03b4scrutinee48;
    existing.r();
    var $x_4 = existing;
  } else {
    var b$3$1 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(device$proxy1, 1);
    var a$3 = b$3$1.p;
    a$3[0] = \u03b4scrutinee48;
    b$3$1.r();
    var $x_4 = b$3$1;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, $x_4);
  layers.push(Bindable_this);
  var di = 0;
  while ((di < ((mipLevels - 1) | 0))) {
    var mipSource$1 = di;
    var mipTarget$1 = ((1 + di) | 0);
    var Bindable_this$11 = p.bx(downsampleShade, (void 0), mipSource$1, mipTarget$1);
    var e1$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("blurRadius", b);
    var e2$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$11, 0, e1$proxy2.o);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$11, 1, e2$proxy2.o);
    layers.push(Bindable_this$11);
    di = ((1 + di) | 0);
  }
  var ui = ((mipLevels - 2) | 0);
  while ((ui >= 0)) {
    var Bindable_this$19 = p.bx(upsampleShade, $m_Ltrivalibs_graphics_painter_BlendState$().iv, ((1 + ui) | 0), ui);
    var e1$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("blurRadius", b);
    var e2$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$19, 0, e1$proxy3.o);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$19, 1, e2$proxy3.o);
    layers.push(Bindable_this$19);
    ui = ((ui - 1) | 0);
  }
  var bloomP = p.by((void 0), (void 0), (void 0), (void 0), (void 0), mipLevels, (void 0), "rgba16float", (void 0), (void 0), (void 0), (void 0), layers, (void 0), (void 0), (void 0), (void 0), (void 0));
  var toneOn = (toneWhite > toneKnee);
  var toneLift = (toneOn ? (1.0 - toneKnee) : 0.0);
  var toneFalloff = (toneOn ? ((-1.0) / (toneWhite - toneKnee)) : (-1.0));
  var program$4 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx$3 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg$3 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev$3 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$3;
  try {
    var coord = $m_Ltrivalibs_graphics_math_gpu_ivec2$().cd($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().de(ctx$3.d4));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var c = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("c");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var low = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("low");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var over = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("over");
    var x0$4 = c.X($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cA($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$().le($m_Ltrivalibs_graphics_math_gpu_expr$package$().fe($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "scene"), coord), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$().mL($m_Ltrivalibs_graphics_math_gpu_expr$package$().fe($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "bloom"), coord), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), ctx$3.t.g("intensity")))));
    var x1$1 = low.X($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().mG(c, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_vec3$().cd(ctx$3.t.g("knee"))));
    var x2$1 = over.X($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().kO(c, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), low));
    var AssignTarget_this$3 = ctx$3.W.C("color");
    var value$proxy7 = $m_Ltrivalibs_graphics_math_gpu_vec4$().P($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().k8(low, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().aD($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().kO($m_Ltrivalibs_graphics_math_gpu_vec3$().lh(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().m4($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().aD(over, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), ctx$3.t.g("falloff")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$())), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), ctx$3.t.g("lift"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x3 = (((("  " + AssignTarget_this$3.w) + " = ") + value$proxy7.a) + ";");
    var array$4 = [x0$4, x1$1, x2$1, x3];
    var out$1 = [];
    var i$4 = 0;
    while ((i$4 < (array$4.length | 0))) {
      var idx$1 = i$4;
      var p$2 = array$4[idx$1];
      if ((p$2.length > 0)) {
        out$1.push(p$2);
      }
      i$4 = ((1 + i$4) | 0);
    }
    var $x_5 = out$1.join("\n");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$3;
  }
  program$4.K = $x_5;
  var array$5 = reg$3.F;
  var len$3 = (array$5.length | 0);
  var i$5 = 0;
  while ((i$5 < len$3)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$4, array$5[i$5]);
    i$5 = ((1 + i$5) | 0);
  }
  var b$5 = program$4.K;
  var helperFns$proxy4 = program$4.Y();
  var attribs$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().az;
  var vertBuiltinIn$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aV;
  var varyings$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aU;
  var fragOut$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
  var f$proxy7 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy7.c("intensity", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy7.c("knee", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy7.c("lift", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy7.c("falloff", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  var f$proxy8 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy8.c("scene", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  f$proxy8.c("bloom", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  var compositeShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p, attribs$3, vertBuiltinIn$3, varyings$3, fragOut$3, f$proxy7, f$proxy8, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$5, helperFns$proxy4);
  var Bindable_this$27 = p.bx(compositeShade, (void 0), (void 0), (void 0));
  var e1$proxy4 = new $c_Ltrivalibs_graphics_painter_BindPair("scene", scene);
  var e2$proxy4 = new $c_Ltrivalibs_graphics_painter_BindPair("bloom", bloomP);
  var e3$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("intensity", b$2);
  var e4$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("knee", toneKnee);
  var e5$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("lift", toneLift);
  var e6$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("falloff", toneFalloff);
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$27, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e1$proxy4.o, 0, (-1), false));
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$27, 1, new $c_Ltrivalibs_graphics_painter_PanelBinding(e2$proxy4.o, 0, (-1), false));
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$27, 0, e3$proxy1.o);
  var \u03b4scrutinee149 = (+e4$proxy1.o);
  var existing$2 = (((Bindable_this$27.a6.length | 0) > 1) ? Bindable_this$27.a6[1] : null);
  var device$proxy2 = Bindable_this$27.c7.f;
  if ((existing$2 !== null)) {
    var a$4 = existing$2.p;
    a$4[0] = \u03b4scrutinee149;
    existing$2.r();
    var $x_6 = existing$2;
  } else {
    var b$4$1 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(device$proxy2, 1);
    var a$5 = b$4$1.p;
    a$5[0] = \u03b4scrutinee149;
    b$4$1.r();
    var $x_6 = b$4$1;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$27, 1, $x_6);
  var \u03b4scrutinee162 = (+e5$proxy1.o);
  var existing$3 = (((Bindable_this$27.a6.length | 0) > 2) ? Bindable_this$27.a6[2] : null);
  var device$proxy3 = Bindable_this$27.c7.f;
  if ((existing$3 !== null)) {
    var a$6 = existing$3.p;
    a$6[0] = \u03b4scrutinee162;
    existing$3.r();
    var $x_7 = existing$3;
  } else {
    var b$5$1 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(device$proxy3, 1);
    var a$7 = b$5$1.p;
    a$7[0] = \u03b4scrutinee162;
    b$5$1.r();
    var $x_7 = b$5$1;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$27, 2, $x_7);
  var \u03b4scrutinee177 = (+e6$proxy1.o);
  var existing$4 = (((Bindable_this$27.a6.length | 0) > 3) ? Bindable_this$27.a6[3] : null);
  var device$proxy4 = Bindable_this$27.c7.f;
  if ((existing$4 !== null)) {
    var a$8 = existing$4.p;
    a$8[0] = \u03b4scrutinee177;
    existing$4.r();
    var $x_8 = existing$4;
  } else {
    var b$6 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(device$proxy4, 1);
    var a$9 = b$6.p;
    a$9[0] = \u03b4scrutinee177;
    b$6.r();
    var $x_8 = b$6;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$27, 3, $x_8);
  return new $c_Lsketchlib_utils_bloom_Bloom$$anon$1(bloomP, p.by((void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), Bindable_this$27, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0)), p, b, b$2);
});
var $d_Lsketchlib_utils_bloom_Bloom$ = new $TypeData().i($c_Lsketchlib_utils_bloom_Bloom$, "sketchlib.utils.bloom.Bloom$", ({
  bR: 1
}));
var $n_Lsketchlib_utils_bloom_Bloom$;
function $m_Lsketchlib_utils_bloom_Bloom$() {
  if ((!$n_Lsketchlib_utils_bloom_Bloom$)) {
    $n_Lsketchlib_utils_bloom_Bloom$ = new $c_Lsketchlib_utils_bloom_Bloom$();
  }
  return $n_Lsketchlib_utils_bloom_Bloom$;
}
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurShade$1__Ltrivalibs_graphics_painter_Painter__Z__Ltrivalibs_graphics_painter_Shade($thiz, p$1, vertical) {
  var program = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg;
  try {
    var uv = ctx.G.g("uv");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var a = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("a");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var dist = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("dist");
    var x0 = a.X($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().fo($m_Ltrivalibs_graphics_math_gpu_expr$package$().kK($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex"), uv, ctx.t.g("samp"))));
    var x1 = dist.X($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aq(a, ctx.t.g("blurStrength")), ctx.t.g("visHeight")), ctx.t.g("passScale")), ctx.t.g("strengthOffset")));
    var AssignTarget_this = ctx.W.C("color");
    var tex$proxy1 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex");
    var s$proxy1 = ctx.t.g("samp");
    var res$proxy1 = ctx.t.g("res");
    var dir$proxy1 = (vertical ? $m_Ltrivalibs_graphics_math_gpu_vec2$().P($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aq(dist, ctx.t.g("ratioVertical"))) : $m_Ltrivalibs_graphics_math_gpu_vec2$().P(dist, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.0)));
    var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy1 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$().mh();
    var s$proxy2 = WgslFn$_this.f7(fn$proxy1, tex$proxy1, s$proxy1, uv, res$proxy1, dir$proxy1);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var value$proxy5 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy2);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x2 = (((("  " + AssignTarget_this.w) + " = ") + value$proxy5.a) + ";");
    var array = [x0, x1, x2];
    var out = [];
    var i = 0;
    while ((i < (array.length | 0))) {
      var idx = i;
      var p = array[idx];
      if ((p.length > 0)) {
        out.push(p);
      }
      i = ((1 + i) | 0);
    }
    var $x_1 = out.join("\n");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev;
  }
  program.K = $x_1;
  var array$1 = reg.F;
  var len = (array$1.length | 0);
  var i$1 = 0;
  while ((i$1 < len)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
    i$1 = ((1 + i$1) | 0);
  }
  var b = program.K;
  var helperFns$proxy2 = program.Y();
  var attribs = $m_Ltrivalibs_graphics_shader_SchemaFields$().az;
  var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().aV;
  var varyings = $m_Ltrivalibs_graphics_shader_SchemaFields$().aU;
  var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
  var f$proxy3 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy3.c("blurStrength", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.c("ratioVertical", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.c("strengthOffset", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.c("passScale", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.c("res", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 2);
  f$proxy3.c("visHeight", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.c("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
  var f$proxy4 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy4.c("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  return $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$1, attribs, vertBuiltinIn, varyings, fragOut, f$proxy3, f$proxy4, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b, helperFns$proxy2);
}
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurLayer$1__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_painter_GPUSampler__Ltrivalibs_graphics_painter_Shade__D__Ltrivalibs_graphics_painter_Layer($thiz, p$2, uBlurStrength$1, uRatioVertical$1, uStrengthOffset$1, uRes$1, uVisHeight$1, sampler$1, shade, passScale) {
  var Bindable_this = p$2.bx(shade, (void 0), (void 0), (void 0));
  var e1$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("blurStrength", uBlurStrength$1);
  var e2$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("ratioVertical", uRatioVertical$1);
  var e3$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("strengthOffset", uStrengthOffset$1);
  var e4$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("passScale", passScale);
  var e5$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("res", uRes$1);
  var e6$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("visHeight", uVisHeight$1);
  var e7$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler$1);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, e1$proxy2.o);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 1, e2$proxy2.o);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 2, e3$proxy2.o);
  var \u03b4scrutinee105 = (+e4$proxy1.o);
  var existing = (((Bindable_this.a6.length | 0) > 3) ? Bindable_this.a6[3] : null);
  var device$proxy1 = Bindable_this.c7.f;
  if ((existing !== null)) {
    var a = existing.p;
    a[0] = \u03b4scrutinee105;
    existing.r();
    var $x_1 = existing;
  } else {
    var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(device$proxy1, 1);
    var a$1 = b.p;
    a$1[0] = \u03b4scrutinee105;
    b.r();
    var $x_1 = b;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 3, $x_1);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 4, e5$proxy1.o);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 5, e6$proxy1.o);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 6, e7$proxy1.o);
  return Bindable_this;
}
/** @constructor */
function $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$() {
}
$p = $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$;
/** @constructor */
function $h_Lsketchlib_utils_mirror_GaussianMirrorReflection$() {
}
$h_Lsketchlib_utils_mirror_GaussianMirrorReflection$.prototype = $p;
$p.lo = (function(p, camera, shapes, vpName, alphaScale, mirror, blurStrength, blurRatioVertical, strengthOffset, scaleFactor, resolutionScale, overscan, clearColor) {
  if (((scaleFactor <= 0.0) || (scaleFactor >= 1.0))) {
    var message$proxy1 = (("GaussianMirrorReflection scaleFactor must be in (0, 1) " + ("(got " + scaleFactor)) + ")");
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy1)).x;
  }
  if ((resolutionScale <= 0.0)) {
    var message$proxy2 = (("GaussianMirrorReflection resolutionScale must be > 0 " + ("(got " + resolutionScale)) + ")");
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy2)).x;
  }
  if ((overscan < 0.0)) {
    var message$proxy3 = (("GaussianMirrorReflection overscan must be >= 0 (got " + overscan) + ")");
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy3)).x;
  }
  var p$proxy1 = (1.0 / (1.0 - (scaleFactor * scaleFactor)));
  var cascadeGain = (+Math.sqrt(p$proxy1));
  var sigmaPerDir = (1.64 * cascadeGain);
  var strengthScale = (0.01 / sigmaPerDir);
  var reflMat = mirror.nb();
  var pn = mirror.dB;
  var pd = mirror.dA;
  var uVp = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(p.f, 16);
  var uInvVp = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(p.f, 16);
  var value$proxy1 = (blurStrength * strengthScale);
  var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(p.f, 1);
  var a = b.p;
  a[0] = value$proxy1;
  b.r();
  var b$2 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(p.f, 1);
  var a$1 = b$2.p;
  a$1[0] = blurRatioVertical;
  b$2.r();
  var b$3 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(p.f, 1);
  var a$2 = b$3.p;
  a$2[0] = strengthOffset;
  b$3.r();
  var uRes = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(p.f, 2);
  var b$4 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(p.f, 1);
  var a$3 = b$4.p;
  a$3[0] = 0.0;
  b$4.r();
  var x = 0.0;
  var y = 0.0;
  var z = 0.0;
  var w = 0.0;
  x = 1.0;
  y = 1.0;
  z = 0.0;
  w = 0.0;
  var b$5 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(p.f, 4);
  var a$4 = b$5.p;
  a$4[0] = x;
  a$4[1] = y;
  a$4[2] = z;
  a$4[3] = w;
  b$5.r();
  var sampler = $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler(p);
  var mirrorPanel = p.by((void 0), (void 0), clearColor, true, true, (void 0), (void 0), "rgba16float", (void 0), (void 0), shapes, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  mirrorPanel.kM(vpName, uVp);
  var program = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg;
  try {
    var uv = ctx.G.g("uv");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var d = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("d");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var ndc = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("ndc");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var worldH = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("worldH");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var worldPos = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("worldPos");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var t = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("t");
    var x0 = d.X($m_Ltrivalibs_graphics_math_gpu_expr$package$().lS($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "depth"), $m_Ltrivalibs_graphics_math_gpu_ivec2$().cd($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().de(ctx.d4))));
    var $x_3 = $m_Ltrivalibs_graphics_math_gpu_vec3$();
    var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aC($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().am(uv), 2.0), 1.0);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var e$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(uv), 2.0);
    var x1 = ndc.X($x_3.aZ($x_2, $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R().T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " - ") + e$proxy1.a) + ")")), d));
    var x2 = worldH.X($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().df(ctx.t.g("invVp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cx(), $m_Ltrivalibs_graphics_math_gpu_vec4$().P(ndc, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$()));
    var x3 = worldPos.X($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().lU($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cA(worldH), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().fo(worldH)));
    var x4 = t.X($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().f8($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bu($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aC($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().gI($m_Ltrivalibs_graphics_math_gpu_vec3$().aZ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(pn.j), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(pn.n), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(pn.l)), worldPos), pd), alphaScale)));
    var AssignTarget_this = ctx.W.C("color");
    var value$proxy3 = $m_Ltrivalibs_graphics_math_gpu_vec4$().P($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cA($m_Ltrivalibs_graphics_math_gpu_expr$package$().fe($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "col"), $m_Ltrivalibs_graphics_math_gpu_ivec2$().cd($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().de(ctx.d4)))), t);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x5 = (((("  " + AssignTarget_this.w) + " = ") + value$proxy3.a) + ";");
    var array = [x0, x1, x2, x3, x4, x5];
    var out = [];
    var i = 0;
    while ((i < (array.length | 0))) {
      var idx = i;
      var p$1 = array[idx];
      if ((p$1.length > 0)) {
        out.push(p$1);
      }
      i = ((1 + i) | 0);
    }
    var $x_1 = out.join("\n");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev;
  }
  program.K = $x_1;
  var array$1 = reg.F;
  var len = (array$1.length | 0);
  var i$1 = 0;
  while ((i$1 < len)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
    i$1 = ((1 + i$1) | 0);
  }
  var b$1 = program.K;
  var helperFns$proxy1 = program.Y();
  var attribs = $m_Ltrivalibs_graphics_shader_SchemaFields$().az;
  var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().aV;
  var varyings = $m_Ltrivalibs_graphics_shader_SchemaFields$().aU;
  var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
  var f$proxy1 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy1.c("invVp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 2);
  var f$proxy2 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy2.c("col", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  f$proxy2.c("depth", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$()), 2);
  var bakeShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p, attribs, vertBuiltinIn, varyings, fragOut, f$proxy1, f$proxy2, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$1, helperFns$proxy1);
  var blurShadeH = $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurShade$1__Ltrivalibs_graphics_painter_Painter__Z__Ltrivalibs_graphics_painter_Shade(this, p, false);
  var blurShadeV = $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurShade$1__Ltrivalibs_graphics_painter_Painter__Z__Ltrivalibs_graphics_painter_Shade(this, p, true);
  var Bindable_this = p.bx(bakeShade, (void 0), (void 0), (void 0));
  var e1$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("col", mirrorPanel);
  var e2$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("depth", new $c_Ltrivalibs_graphics_painter_PanelBinding(mirrorPanel, 0, (-1), true));
  var e3$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("invVp", uInvVp);
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e1$proxy1.o, 0, (-1), false));
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this, 1, e2$proxy1.o);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, e3$proxy1.o);
  var pairCache = [];
  var cachedScale = new $c_sr_DoubleRef(1.0);
  var blurPanel = p.by((void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), "rgba16float", (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  var program$2 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx$1 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg$1 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev$1 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$1;
  try {
    var AssignTarget_this$1 = ctx$1.W.C("color");
    var value$proxy8 = $m_Ltrivalibs_graphics_math_gpu_expr$package$().kK($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().ld($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().mM(ctx$1.G.g("uv"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().de(ctx$1.t.g("crop"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().nT(ctx$1.t.g("crop"))), ctx$1.t.g("samp"));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var $x_4 = (((("  " + AssignTarget_this$1.w) + " = ") + value$proxy8.a) + ";");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$1;
  }
  program$2.K = $x_4;
  var array$2 = reg$1.F;
  var len$1 = (array$2.length | 0);
  var i$2 = 0;
  while ((i$2 < len$1)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$2, array$2[i$2]);
    i$2 = ((1 + i$2) | 0);
  }
  var b$6 = program$2.K;
  var helperFns$proxy3 = program$2.Y();
  var attribs$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().az;
  var vertBuiltinIn$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aV;
  var varyings$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aU;
  var fragOut$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
  var f$proxy5 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy5.c("crop", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 2);
  f$proxy5.c("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
  var f$proxy6 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy6.c("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  var cropShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p, attribs$1, vertBuiltinIn$1, varyings$1, fragOut$1, f$proxy5, f$proxy6, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$6, helperFns$proxy3);
  if ((overscan > 0.0)) {
    var Bindable_this$16 = p.bx(cropShade, (void 0), (void 0), (void 0));
    var e1$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", blurPanel);
    var e2$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("crop", b$5);
    var e3$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$16, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e1$proxy3.o, 0, (-1), false));
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$16, 0, e2$proxy3.o);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$16, 1, e3$proxy3.o);
    var layers$3 = [Bindable_this$16];
    var $x_5 = p.by((void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), "rgba16float", (void 0), (void 0), (void 0), (void 0), layers$3, (void 0), (void 0), (void 0), (void 0), (void 0));
  } else {
    var $x_5 = null;
  }
  return new $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1(mirrorPanel, $x_5, blurPanel, camera, blurStrength, blurRatioVertical, Bindable_this, pairCache, overscan, uRes, b$4, b$5, resolutionScale, b, strengthScale, b$2, b$3, reflMat, uVp, uInvVp, p, scaleFactor, blurShadeH, cachedScale, blurShadeV, sampler);
});
$p.nx = (function(strengthScale$1, scaleFactor$1, subResHeight, strength, ratio) {
  var pairs = 1;
  var reach = (((strength * strengthScale$1) * subResHeight) * (+Math.max(ratio, 1.0)));
  while ((reach > 1.0)) {
    reach = (reach * scaleFactor$1);
    pairs = ((1 + pairs) | 0);
  }
  return pairs;
});
$p.nw = (function(pairCache$1, blurShadeH$1, cachedScale$1, blurShadeV$1, scaleFactor$2, p$3, uBlurStrength$2, uRatioVertical$2, uStrengthOffset$2, uRes$2, uVisHeight$2, sampler$2, n) {
  while (((pairCache$1.length | 0) < (n << 1))) {
    pairCache$1.push($p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurLayer$1__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_painter_GPUSampler__Ltrivalibs_graphics_painter_Shade__D__Ltrivalibs_graphics_painter_Layer(this, p$3, uBlurStrength$2, uRatioVertical$2, uStrengthOffset$2, uRes$2, uVisHeight$2, sampler$2, blurShadeH$1, cachedScale$1.cC));
    pairCache$1.push($p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurLayer$1__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_painter_GPUSampler__Ltrivalibs_graphics_painter_Shade__D__Ltrivalibs_graphics_painter_Layer(this, p$3, uBlurStrength$2, uRatioVertical$2, uStrengthOffset$2, uRes$2, uVisHeight$2, sampler$2, blurShadeV$1, cachedScale$1.cC));
    cachedScale$1.cC = (cachedScale$1.cC * scaleFactor$2);
  }
});
var $d_Lsketchlib_utils_mirror_GaussianMirrorReflection$ = new $TypeData().i($c_Lsketchlib_utils_mirror_GaussianMirrorReflection$, "sketchlib.utils.mirror.GaussianMirrorReflection$", ({
  bU: 1
}));
var $n_Lsketchlib_utils_mirror_GaussianMirrorReflection$;
function $m_Lsketchlib_utils_mirror_GaussianMirrorReflection$() {
  if ((!$n_Lsketchlib_utils_mirror_GaussianMirrorReflection$)) {
    $n_Lsketchlib_utils_mirror_GaussianMirrorReflection$ = new $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$();
  }
  return $n_Lsketchlib_utils_mirror_GaussianMirrorReflection$;
}
function $p_Lsketchlib_utils_room_BeamAtlas__band$1__D__D__D__D__T2($thiz, rowV0$1, rowH$1, fromWorld, thickWorld) {
  return $ct_T2__O__O__(new $c_T2(), (rowV0$1 + (rowH$1 * (fromWorld / $thiz.cE))), (rowV0$1 + (rowH$1 * ((fromWorld + thickWorld) / $thiz.cE))));
}
function $p_Lsketchlib_utils_room_BeamAtlas__face$1__D__Ltrivalibs_graphics_math_cpu_Vec3__D__D__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3__T2__sjs_js_Array($thiz, u1$1, dir$2, w, h, n, center, vb) {
  return $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().me(w, h, n, dir$2, center, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.5, 0.5), new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((pos$2, uv$2) => $ct_T2__O__O__(new $c_T2(), pos$2, new $c_Ltrivalibs_graphics_math_cpu_Vec2((uv$2.d * u1$1), ((+vb.M()) + (uv$2.b * ((+vb.O()) - (+vb.M())))))))));
}
/** @constructor */
function $c_Lsketchlib_utils_room_BeamAtlas(beams, clip) {
  this.du = 0;
  this.cF = 0.0;
  this.bG = 0.0;
  this.cE = 0.0;
  this.fJ = 0.0;
  this.ia = null;
  this.du = (beams.length | 0);
  this.cF = beams[0].aI;
  this.bG = beams[0].bF;
  this.cE = (this.cF + (2.0 * this.bG));
  var m = 0.0;
  var i = 0;
  while ((i < (beams.length | 0))) {
    var v = beams[i].b5;
    var other = beams[i].b4;
    var x = (v.d - other.d);
    var y = (v.b - other.b);
    var x$1 = 0.0;
    var y$1 = 0.0;
    x$1 = x;
    y$1 = y;
    var p$proxy1 = ((x$1 * x$1) + (y$1 * y$1));
    var l = (+Math.sqrt(p$proxy1));
    if ((l > m)) {
      m = l;
    }
    i = ((1 + i) | 0);
  }
  this.fJ = m;
  var out = [];
  var i$2 = 0;
  while ((i$2 < (beams.length | 0))) {
    var b = beams[i$2];
    var dx = (b.b5.d - b.b4.d);
    var dz = (b.b5.b - b.b4.b);
    var p$proxy1$1 = ((dx * dx) + (dz * dz));
    var len = (+Math.sqrt(p$proxy1$1));
    var dir = new $c_Ltrivalibs_graphics_math_cpu_Vec3((dx / len), 0.0, (dz / len));
    var perp = new $c_Ltrivalibs_graphics_math_cpu_Vec3((-dir.l), 0.0, dir.j);
    var cx = (0.5 * (b.b4.d + b.b5.d));
    var cz = (0.5 * (b.b4.b + b.b5.b));
    var u1 = (len / this.fJ);
    var rowV0 = (i$2 / this.du);
    var rowH = (1.0 / this.du);
    var midY = (b.cg + (0.5 * b.bF));
    var x$6 = (cx + (0.5 * (perp.j * b.aI)));
    var y$2 = (cz + (0.5 * (perp.l * b.aI)));
    var x$7 = 0.0;
    var y$3 = 0.0;
    x$7 = x$6;
    y$3 = y$2;
    var x$8 = (x$7 + (0.01 * perp.j));
    var y$4 = (y$3 + (0.01 * perp.l));
    var x$9 = 0.0;
    var y$5 = 0.0;
    x$9 = x$8;
    y$5 = y$4;
    var edges = clip.ah;
    var inside = false;
    var i$1 = 0;
    while ((i$1 < (edges.length | 0))) {
      var a = edges[i$1].s;
      var b$1 = edges[i$1].A;
      if (((a.b > y$5) !== (b$1.b > y$5))) {
        var t = ((y$5 - a.b) / (b$1.b - a.b));
        if ((x$9 < (a.d + (t * (b$1.d - a.d))))) {
          inside = (!inside);
        }
      }
      i$1 = ((1 + i$1) | 0);
    }
    if (inside) {
      out.push($p_Lsketchlib_utils_room_BeamAtlas__face$1__D__Ltrivalibs_graphics_math_cpu_Vec3__D__D__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3__T2__sjs_js_Array(this, u1, dir, len, b.bF, perp, new $c_Ltrivalibs_graphics_math_cpu_Vec3(x$7, midY, y$3), $p_Lsketchlib_utils_room_BeamAtlas__band$1__D__D__D__D__T2(this, rowV0, rowH, 0.0, this.bG)));
    }
    var $x_1 = b.aI;
    var x$11 = 0.0;
    var y$6 = 0.0;
    var z$3 = 0.0;
    x$11 = 0.0;
    y$6 = 1.0;
    z$3 = 0.0;
    out.push($p_Lsketchlib_utils_room_BeamAtlas__face$1__D__Ltrivalibs_graphics_math_cpu_Vec3__D__D__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3__T2__sjs_js_Array(this, u1, dir, len, $x_1, new $c_Ltrivalibs_graphics_math_cpu_Vec3((-x$11), (-y$6), (-z$3)), new $c_Ltrivalibs_graphics_math_cpu_Vec3(cx, b.cg, cz), $p_Lsketchlib_utils_room_BeamAtlas__band$1__D__D__D__D__T2(this, rowV0, rowH, this.bG, this.cF)));
    var x$13 = (cx - (0.5 * (perp.j * b.aI)));
    var y$9 = (cz - (0.5 * (perp.l * b.aI)));
    var x$14 = 0.0;
    var y$10 = 0.0;
    x$14 = x$13;
    y$10 = y$9;
    var x$15 = (-perp.j);
    var y$11 = (-perp.n);
    var z$5 = (-perp.l);
    var x$16 = 0.0;
    var y$12 = 0.0;
    var z$6 = 0.0;
    x$16 = x$15;
    y$12 = y$11;
    z$6 = z$5;
    var x$17 = (x$14 + (0.01 * x$16));
    var y$13 = (y$10 + (0.01 * z$6));
    var x$18 = 0.0;
    var y$14 = 0.0;
    x$18 = x$17;
    y$14 = y$13;
    var edges$1 = clip.ah;
    var inside$1 = false;
    var i$3 = 0;
    while ((i$3 < (edges$1.length | 0))) {
      var a$1 = edges$1[i$3].s;
      var b$2 = edges$1[i$3].A;
      if (((a$1.b > y$14) !== (b$2.b > y$14))) {
        var t$1 = ((y$14 - a$1.b) / (b$2.b - a$1.b));
        if ((x$18 < (a$1.d + (t$1 * (b$2.d - a$1.d))))) {
          inside$1 = (!inside$1);
        }
      }
      i$3 = ((1 + i$3) | 0);
    }
    if ((!(!inside$1))) {
      out.push($p_Lsketchlib_utils_room_BeamAtlas__face$1__D__Ltrivalibs_graphics_math_cpu_Vec3__D__D__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3__T2__sjs_js_Array(this, u1, dir, len, b.bF, new $c_Ltrivalibs_graphics_math_cpu_Vec3((-perp.j), (-perp.n), (-perp.l)), new $c_Ltrivalibs_graphics_math_cpu_Vec3(x$14, midY, y$10), $p_Lsketchlib_utils_room_BeamAtlas__band$1__D__D__D__D__T2(this, rowV0, rowH, (this.bG + this.cF), this.bG)));
    }
    i$2 = ((1 + i$2) | 0);
  }
  this.ia = out;
}
$p = $c_Lsketchlib_utils_room_BeamAtlas.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_BeamAtlas;
/** @constructor */
function $h_Lsketchlib_utils_room_BeamAtlas() {
}
$h_Lsketchlib_utils_room_BeamAtlas.prototype = $p;
$p.nG = (function(alongScale, crossScale) {
  var p$proxy2 = (this.cE * crossScale);
  var p$proxy3 = (+Math.round(p$proxy2));
  var rowTexels = $doubleToInt((+Math.max(p$proxy3, 1.0)));
  return $ct_T2__O__O__(new $c_T2(), $doubleToInt((this.fJ * alongScale)), Math.imul(this.du, rowTexels));
});
$p.k7 = (function(uv) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().gM($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(uv), this.du)), this.cE);
});
$p.lO = (function(uv) {
  var a = this.k7(uv);
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cf($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cf($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cf(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cv($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aC(a, this.bG))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cv($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aC(a, (this.bG + this.cF)))), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R().T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(this.cE)) + " - ") + a.a) + ")"))));
});
$p.ny = (function(uv) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cv($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aC(this.k7(uv), (this.bG + (0.5 * this.cF))));
});
var $d_Lsketchlib_utils_room_BeamAtlas = new $TypeData().i($c_Lsketchlib_utils_room_BeamAtlas, "sketchlib.utils.room.BeamAtlas", ({
  bW: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Boundary(edges) {
  this.ah = null;
  this.ah = edges;
}
$p = $c_Lsketchlib_utils_room_Boundary.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Boundary;
/** @constructor */
function $h_Lsketchlib_utils_room_Boundary() {
}
$h_Lsketchlib_utils_room_Boundary.prototype = $p;
var $d_Lsketchlib_utils_room_Boundary = new $TypeData().i($c_Lsketchlib_utils_room_Boundary, "sketchlib.utils.room.Boundary", ({
  bX: 1
}));
function $p_Lsketchlib_utils_room_Boundary$__ringEdges__Lsketchlib_utils_room_Ring__sjs_js_Array($thiz, r) {
  var n = (r.aL.length | 0);
  var s = (r.cM * (($thiz.nv(r.aL) < 0.0) ? (-1.0) : 1.0));
  var out = [];
  var i = 0;
  while ((i < n)) {
    var a = r.aL[i];
    var b = r.aL[((((1 + i) | 0) === n) ? 0 : ((1 + i) | 0))];
    var prev = r.aL[((i === 0) ? ((n - 1) | 0) : ((i - 1) | 0))];
    var dx = (b.d - a.d);
    var dz = (b.b - a.b);
    var p$proxy2 = ((dx * dx) + (dz * dz));
    var len = (+Math.sqrt(p$proxy2));
    var nx = (((-dz) / len) * s);
    var nz = ((dx / len) * s);
    var arris = (((nx * (a.d - prev.d)) + (nz * (a.b - prev.b))) > 0.0);
    out.push(new $c_Lsketchlib_utils_room_Edge(a, b, new $c_Ltrivalibs_graphics_math_cpu_Vec2(nx, nz), arris));
    i = ((1 + i) | 0);
  }
  return out;
}
/** @constructor */
function $c_Lsketchlib_utils_room_Boundary$() {
}
$p = $c_Lsketchlib_utils_room_Boundary$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Boundary$;
/** @constructor */
function $h_Lsketchlib_utils_room_Boundary$() {
}
$h_Lsketchlib_utils_room_Boundary$.prototype = $p;
$p.kb = (function(r) {
  return new $c_Lsketchlib_utils_room_Boundary($p_Lsketchlib_utils_room_Boundary$__ringEdges__Lsketchlib_utils_room_Ring__sjs_js_Array(this, r));
});
$p.ka = (function(rings) {
  var out = [];
  var i = 0;
  while ((i < (rings.length | 0))) {
    var es = $p_Lsketchlib_utils_room_Boundary$__ringEdges__Lsketchlib_utils_room_Ring__sjs_js_Array(this, rings[i]);
    var j = 0;
    while ((j < (es.length | 0))) {
      out.push(es[j]);
      j = ((1 + j) | 0);
    }
    i = ((1 + i) | 0);
  }
  return new $c_Lsketchlib_utils_room_Boundary(out);
});
$p.nv = (function(ps) {
  var n = (ps.length | 0);
  var acc = 0.0;
  var i = 0;
  while ((i < n)) {
    var a = ps[i];
    var b = ps[((((1 + i) | 0) === n) ? 0 : ((1 + i) | 0))];
    acc = (acc + ((a.d * b.b) - (b.d * a.b)));
    i = ((1 + i) | 0);
  }
  return acc;
});
var $d_Lsketchlib_utils_room_Boundary$ = new $TypeData().i($c_Lsketchlib_utils_room_Boundary$, "sketchlib.utils.room.Boundary$", ({
  bY: 1
}));
var $n_Lsketchlib_utils_room_Boundary$;
function $m_Lsketchlib_utils_room_Boundary$() {
  if ((!$n_Lsketchlib_utils_room_Boundary$)) {
    $n_Lsketchlib_utils_room_Boundary$ = new $c_Lsketchlib_utils_room_Boundary$();
  }
  return $n_Lsketchlib_utils_room_Boundary$;
}
/** @constructor */
function $c_Lsketchlib_utils_room_Confine$package$() {
}
$p = $c_Lsketchlib_utils_room_Confine$package$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Confine$package$;
/** @constructor */
function $h_Lsketchlib_utils_room_Confine$package$() {
}
$h_Lsketchlib_utils_room_Confine$package$.prototype = $p;
$p.mN = (function(bnd, pxz) {
  var edges = bnd.ah;
  var bestD = Infinity;
  var qx = 0.0;
  var qz = 0.0;
  var nx = 0.0;
  var nz = 0.0;
  var i = 0;
  while ((i < (edges.length | 0))) {
    var e = edges[i];
    var ex = (e.A.d - e.s.d);
    var ez = (e.A.b - e.s.b);
    var t = ((((pxz.d - e.s.d) * ex) + ((pxz.b - e.s.b) * ez)) / ((ex * ex) + (ez * ez)));
    if ((t < 0.0)) {
      t = 0.0;
    } else if ((t > 1.0)) {
      t = 1.0;
    }
    var cx = (e.s.d + (ex * t));
    var cz = (e.s.b + (ez * t));
    var dx = (pxz.d - cx);
    var dz = (pxz.b - cz);
    var p$proxy1 = ((dx * dx) + (dz * dz));
    var d = (+Math.sqrt(p$proxy1));
    if ((d < bestD)) {
      bestD = d;
      qx = cx;
      qz = cz;
      nx = e.aJ.d;
      nz = e.aJ.b;
    }
    i = ((1 + i) | 0);
  }
  return new $c_T3(new $c_Ltrivalibs_graphics_math_cpu_Vec2(qx, qz), bestD, new $c_Ltrivalibs_graphics_math_cpu_Vec2(nx, nz));
});
$p.lK = (function(bnd, pxz) {
  var edges = bnd.ah;
  var inside = false;
  var i = 0;
  while ((i < (edges.length | 0))) {
    var a = edges[i].s;
    var b = edges[i].A;
    if (((a.b > pxz.b) !== (b.b > pxz.b))) {
      var t = ((pxz.b - a.b) / (b.b - a.b));
      if ((pxz.d < (a.d + (t * (b.d - a.d))))) {
        inside = (!inside);
      }
    }
    i = ((1 + i) | 0);
  }
  return inside;
});
$p.kg = (function(bnd, pxz, margin) {
  var nb = $m_Lsketchlib_utils_room_Confine$package$().mN(bnd, pxz);
  if (((!$m_Lsketchlib_utils_room_Confine$package$().lK(bnd, pxz)) || ((+nb.bA) < 1.0E-9))) {
    return new $c_Ltrivalibs_graphics_math_cpu_Vec2((nb.av.d + (nb.bR.d * margin)), (nb.av.b + (nb.bR.b * margin)));
  } else if (((+nb.bA) < margin)) {
    var s = (margin / (+nb.bA));
    return new $c_Ltrivalibs_graphics_math_cpu_Vec2((nb.av.d + ((pxz.d - nb.av.d) * s)), (nb.av.b + ((pxz.b - nb.av.b) * s)));
  } else {
    return pxz;
  }
});
$p.lJ = (function(bnd, pos, margin, eyeY) {
  var once = $m_Lsketchlib_utils_room_Confine$package$().kg(bnd, new $c_Ltrivalibs_graphics_math_cpu_Vec2(pos.j, pos.l), margin);
  var twice = $m_Lsketchlib_utils_room_Confine$package$().kg(bnd, once, margin);
  return new $c_Ltrivalibs_graphics_math_cpu_Vec3(twice.d, eyeY, twice.b);
});
var $d_Lsketchlib_utils_room_Confine$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Confine$package$, "sketchlib.utils.room.Confine$package$", ({
  bZ: 1
}));
var $n_Lsketchlib_utils_room_Confine$package$;
function $m_Lsketchlib_utils_room_Confine$package$() {
  if ((!$n_Lsketchlib_utils_room_Confine$package$)) {
    $n_Lsketchlib_utils_room_Confine$package$ = new $c_Lsketchlib_utils_room_Confine$package$();
  }
  return $n_Lsketchlib_utils_room_Confine$package$;
}
function $p_Lsketchlib_utils_room_Fields$package$__segDist$1__Ltrivalibs_graphics_math_gpu_Expr__Lsketchlib_utils_room_Edge__Ltrivalibs_graphics_math_gpu_Expr($thiz, pxz$1, e) {
  var ex = (e.A.d - e.s.d);
  var ez = (e.A.b - e.s.b);
  var eLenSq = ((ex * ex) + (ez * ez));
  var x = 0.0;
  var y = 0.0;
  x = ex;
  y = ez;
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  var ev = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("vec2<f32>(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(x)) + ", ") + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(y)) + ")"));
  var w = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().h1(pxz$1, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().kQ(e.s));
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().kA($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().h1(w, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().mK(ev, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().f8($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bu($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().gI(w, ev), eLenSq)))));
}
function $p_Lsketchlib_utils_room_Fields$package$__vFrac$1__Ltrivalibs_graphics_math_gpu_Expr__D__D__Lsketchlib_utils_room_Edge__Ltrivalibs_graphics_math_gpu_Expr($thiz, pxz$3, arris$1, corner$1, e) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().kA($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().h1(pxz$3, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().kQ(e.s))), (1.0 / (e.cG ? arris$1 : corner$1)));
}
/** @constructor */
function $c_Lsketchlib_utils_room_Fields$package$() {
}
$p = $c_Lsketchlib_utils_room_Fields$package$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Fields$package$;
/** @constructor */
function $h_Lsketchlib_utils_room_Fields$package$() {
}
$h_Lsketchlib_utils_room_Fields$package$.prototype = $p;
$p.gK = (function(pxz, bnd) {
  var edges = bnd.ah;
  var acc = $p_Lsketchlib_utils_room_Fields$package$__segDist$1__Ltrivalibs_graphics_math_gpu_Expr__Lsketchlib_utils_room_Edge__Ltrivalibs_graphics_math_gpu_Expr(this, pxz, edges[0]);
  var i = 1;
  while ((i < (edges.length | 0))) {
    acc = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cf(acc, $p_Lsketchlib_utils_room_Fields$package$__segDist$1__Ltrivalibs_graphics_math_gpu_Expr__Lsketchlib_utils_room_Edge__Ltrivalibs_graphics_math_gpu_Expr(this, pxz, edges[i]));
    i = ((1 + i) | 0);
  }
  return acc;
});
$p.nR = (function(f, top) {
  return new $c_T4((+f.aE), top, (+f.aF), (+f.aG));
});
$p.lL = (function(pxz, bnd, corner, arris) {
  var edges = bnd.ah;
  var acc = $p_Lsketchlib_utils_room_Fields$package$__vFrac$1__Ltrivalibs_graphics_math_gpu_Expr__D__D__Lsketchlib_utils_room_Edge__Ltrivalibs_graphics_math_gpu_Expr(this, pxz, arris, corner, edges[0]);
  var i = 1;
  while ((i < (edges.length | 0))) {
    acc = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cf(acc, $p_Lsketchlib_utils_room_Fields$package$__vFrac$1__Ltrivalibs_graphics_math_gpu_Expr__D__D__Lsketchlib_utils_room_Edge__Ltrivalibs_graphics_math_gpu_Expr(this, pxz, arris, corner, edges[i]));
    i = ((1 + i) | 0);
  }
  return acc;
});
$p.km = (function(wp, normal, bnd, topY, fades) {
  var isHoriz = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cv($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().U(normal));
  var plan = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Lsketchlib_utils_room_Fields$package$().gK($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().fm(wp), bnd), (1.0 / (+fades.aE))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q(($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R().T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " - ") + isHoriz.a) + ")"))), 1000.0));
  var vert = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cf($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().U(wp), (1.0 / (+fades.aE))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().k5($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bN(topY, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().U(wp)), fades.bB)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q(isHoriz, 1000.0));
  var corner = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L($m_Lsketchlib_utils_room_Fields$package$().lL($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().fm(wp), bnd, (+fades.aF), (+fades.aG)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q(isHoriz, 1000.0));
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().b2($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cf($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cf(plan, vert), corner), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0));
});
var $d_Lsketchlib_utils_room_Fields$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Fields$package$, "sketchlib.utils.room.Fields$package$", ({
  c0: 1
}));
var $n_Lsketchlib_utils_room_Fields$package$;
function $m_Lsketchlib_utils_room_Fields$package$() {
  if ((!$n_Lsketchlib_utils_room_Fields$package$)) {
    $n_Lsketchlib_utils_room_Fields$package$ = new $c_Lsketchlib_utils_room_Fields$package$();
  }
  return $n_Lsketchlib_utils_room_Fields$package$;
}
/** @constructor */
function $c_Lsketchlib_utils_room_Hanging(p, fadeWorld, strength, dropMul, botFadeMul) {
  this.aK = null;
  this.fK = 0.0;
  this.fL = 0.0;
  this.ic = null;
  this.ib = null;
  this.id = null;
  this.aK = p;
  this.fK = fadeWorld;
  this.fL = strength;
  var program = new $c_Ltrivalibs_graphics_shader_dsl_Program();
  var ctx = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg;
  try {
    var AssignTarget_this = ctx.aW.C("uv");
    var value$proxy1 = ctx.bs.g("uv");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x0 = (((("  " + AssignTarget_this.w) + " = ") + value$proxy1.a) + ";");
    var AssignTarget_this$2 = ctx.aW.dZ;
    var value$proxy3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().df($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().mD(ctx.dY.g("vp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cx(), ctx.dY.g("model")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cx(), $m_Ltrivalibs_graphics_math_gpu_vec4$().P(ctx.bs.g("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$());
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x1 = (((("  " + AssignTarget_this$2.w) + " = ") + value$proxy3.a) + ";");
    var array = [x0, x1];
    var out = [];
    var i = 0;
    while ((i < (array.length | 0))) {
      var idx = i;
      var p$1 = array[idx];
      if ((p$1.length > 0)) {
        out.push(p$1);
      }
      i = ((1 + i) | 0);
    }
    var $x_1 = out.join("\n");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev;
  }
  program.aA = $x_1;
  var array$1 = reg.F;
  var len = (array$1.length | 0);
  var i$1 = 0;
  while ((i$1 < len)) {
    $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
    i$1 = ((1 + i$1) | 0);
  }
  var ctx$2 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg$2 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev$2 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$2;
  try {
    var AssignTarget_this$1 = ctx$2.W.C("color");
    var value$proxy5 = $m_Ltrivalibs_graphics_math_gpu_expr$package$().aZ($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "img"), ctx$2.G.g("uv"), ctx$2.t.g("samp"));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var $x_2 = (((("  " + AssignTarget_this$1.w) + " = ") + value$proxy5.a) + ";");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$2;
  }
  program.a9 = $x_2;
  var array$2 = reg$2.F;
  var len$1 = (array$2.length | 0);
  var i$2 = 0;
  while ((i$2 < len$1)) {
    $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$2[i$2]);
    i$2 = ((1 + i$2) | 0);
  }
  var b = program.aA;
  var b$1 = program.a9;
  var helperFns$proxy1 = program.Y();
  var f$proxy1 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  var f$proxy2 = f$proxy1.c("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
  var f$proxy3 = f$proxy2.c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
  var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().cb;
  var f$proxy4 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  var f$proxy5 = f$proxy4.c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
  var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
  var f$proxy6 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy6.c("vp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
  f$proxy6.c("model", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
  f$proxy6.c("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
  var f$proxy7 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy7.c("img", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  this.ic = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p, f$proxy3, vertBuiltinIn, f$proxy5, fragOut, f$proxy6, f$proxy7, b, b$1, helperFns$proxy1);
  var program$2 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx$1 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg$1 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev$1 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$1;
  try {
    var AssignTarget_this$3 = ctx$1.W.C("color");
    var value$proxy7 = $m_Ltrivalibs_graphics_math_gpu_expr$package$().aZ($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex"), ctx$1.G.g("uv"), ctx$1.t.g("samp"));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var $x_3 = (((("  " + AssignTarget_this$3.w) + " = ") + value$proxy7.a) + ";");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$1;
  }
  program$2.K = $x_3;
  var array$3 = reg$1.F;
  var len$2 = (array$3.length | 0);
  var i$3 = 0;
  while ((i$3 < len$2)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$2, array$3[i$3]);
    i$3 = ((1 + i$3) | 0);
  }
  var b$2 = program$2.K;
  var helperFns$proxy2 = program$2.Y();
  var attribs = $m_Ltrivalibs_graphics_shader_SchemaFields$().az;
  var vertBuiltinIn$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aV;
  var varyings = $m_Ltrivalibs_graphics_shader_SchemaFields$().aU;
  var fragOut$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
  var f$proxy8 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy8.c("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
  var f$proxy9 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy9.c("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  this.ib = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p, attribs, vertBuiltinIn$1, varyings, fragOut$1, f$proxy8, f$proxy9, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$2, helperFns$proxy2);
  var program$3 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx$3 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg$3 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev$3 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$3;
  try {
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var sm = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("sm");
    var x0$4 = sm.X($m_Lsketchlib_utils_room_Hanging$package$().nt(ctx$3.G.g("uv"), ctx$3.t.g("rect"), ctx$3.t.g("fade"), dropMul, botFadeMul));
    var AssignTarget_this$4 = ctx$3.W.C("color");
    var $x_6 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
    var $x_5 = $m_Ltrivalibs_graphics_math_gpu_vec3$();
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var e$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aq(ctx$3.t.g("strength"), sm);
    var value$proxy9 = $x_6.P($x_5.cd($m_Ltrivalibs_graphics_math_gpu_LeftScalar$().R().T((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(1.0)) + " - ") + e$proxy1.a) + ")"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(1.0));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x1$1 = (((("  " + AssignTarget_this$4.w) + " = ") + value$proxy9.a) + ";");
    var array$4 = [x0$4, x1$1];
    var out$1 = [];
    var i$4 = 0;
    while ((i$4 < (array$4.length | 0))) {
      var idx$1 = i$4;
      var p$2 = array$4[idx$1];
      if ((p$2.length > 0)) {
        out$1.push(p$2);
      }
      i$4 = ((1 + i$4) | 0);
    }
    var $x_4 = out$1.join("\n");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$3;
  }
  program$3.K = $x_4;
  var array$5 = reg$3.F;
  var len$3 = (array$5.length | 0);
  var i$5 = 0;
  while ((i$5 < len$3)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$3, array$5[i$5]);
    i$5 = ((1 + i$5) | 0);
  }
  var b$3 = program$3.K;
  var helperFns$proxy3 = program$3.Y();
  var attribs$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().az;
  var vertBuiltinIn$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aV;
  var varyings$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aU;
  var fragOut$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().V;
  var f$proxy10 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy10.c("rect", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 2);
  f$proxy10.c("fade", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 2);
  f$proxy10.c("strength", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  this.id = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p, attribs$1, vertBuiltinIn$2, varyings$1, fragOut$2, f$proxy10, new $c_Ltrivalibs_graphics_shader_SchemaFields(), "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$3, helperFns$proxy3);
}
$p = $c_Lsketchlib_utils_room_Hanging.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Hanging;
/** @constructor */
function $h_Lsketchlib_utils_room_Hanging() {
}
$h_Lsketchlib_utils_room_Hanging.prototype = $p;
$p.ml = (function(w, spec, centerFromLeft, centerHeight, shadowDim) {
  var v$1 = $m_Lsketchlib_utils_room_Walls$package$().n0(w, centerFromLeft, centerHeight);
  var v = w.b8;
  var scalar = ((0.5 * spec.bI) + 0.02);
  var x = (v.j * scalar);
  var y = (v.n * scalar);
  var z = (v.l * scalar);
  var x$1 = 0.0;
  var y$1 = 0.0;
  var z$1 = 0.0;
  x$1 = x;
  y$1 = y;
  z$1 = z;
  var pos = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$1.j + x$1), (v$1.n + y$1), (v$1.l + z$1));
  var Painter_this = this.aK;
  var r = $m_Ltrivalibs_graphics_math_cpu_Quat$().kt($m_Lsketchlib_utils_room_Walls$package$().nl(w));
  var x$5 = 0.0;
  var y$3 = 0.0;
  var z$3 = 0.0;
  x$5 = 1.0;
  y$3 = 1.0;
  z$3 = 1.0;
  var x$6 = r.aN;
  var y$4 = r.aO;
  var z$4 = r.aP;
  var w$1 = r.aM;
  var x2 = (x$6 + x$6);
  var y2 = (y$4 + y$4);
  var z2 = (z$4 + z$4);
  var xx = (x$6 * x2);
  var xy = (x$6 * y2);
  var xz = (x$6 * z2);
  var yy = (y$4 * y2);
  var yz = (y$4 * z2);
  var zz = (z$4 * z2);
  var wx = (w$1 * x2);
  var wy = (w$1 * y2);
  var wz = (w$1 * z2);
  var value$proxy11 = new $c_Ltrivalibs_graphics_math_cpu_Mat4(((1.0 - (yy + zz)) * x$5), ((xy + wz) * x$5), ((xz - wy) * x$5), 0.0, ((xy - wz) * y$3), ((1.0 - (xx + zz)) * y$3), ((yz + wx) * y$3), 0.0, ((xz + wy) * z$3), ((yz - wx) * z$3), ((1.0 - (xx + yy)) * z$3), 0.0, pos.j, pos.n, pos.l, 1.0);
  var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(Painter_this.f, 16);
  var a = b.p;
  a[0] = value$proxy11.b9;
  a[1] = value$proxy11.ba;
  a[2] = value$proxy11.bb;
  a[3] = value$proxy11.bc;
  a[4] = value$proxy11.bd;
  a[5] = value$proxy11.be;
  a[6] = value$proxy11.bf;
  a[7] = value$proxy11.bg;
  a[8] = value$proxy11.bh;
  a[9] = value$proxy11.bi;
  a[10] = value$proxy11.bj;
  a[11] = value$proxy11.bk;
  a[12] = value$proxy11.bl;
  a[13] = value$proxy11.bm;
  a[14] = value$proxy11.bn;
  a[15] = value$proxy11.bo;
  b.r();
  var Painter_this$2 = this.aK;
  var form$proxy1 = $m_Lsketchlib_utils_room_Hanging$package$().mc(spec, this.aK);
  var Bindable_this = $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape(Painter_this$2, form$proxy1, this.ic, "none", (void 0));
  var e1$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("model", b);
  var e2$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler(this.aK));
  var e3$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("img", spec.cL);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 1, e1$proxy1.o);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 2, e2$proxy1.o);
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e3$proxy1.o, 0, (-1), false));
  var baseRect = new $c_Ltrivalibs_graphics_math_cpu_Vec4((centerFromLeft / w.a5), (1.0 - (centerHeight / w.a4)), ((0.5 * spec.c0) / w.a5), ((0.5 * spec.bZ) / w.a4));
  var Painter_this$3 = this.aK;
  var b$2 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(Painter_this$3.f, 4);
  var a$1 = b$2.p;
  a$1[0] = baseRect.dD;
  a$1[1] = baseRect.dE;
  a$1[2] = baseRect.dF;
  a$1[3] = baseRect.dC;
  b$2.r();
  return new $c_Lsketchlib_utils_room_Painting(w, Bindable_this, b, b$2, new $c_Ltrivalibs_graphics_math_cpu_Vec2((this.fK / w.a5), (this.fK / w.a4)), (this.fL * ((shadowDim < 0.0) ? 0.0 : ((shadowDim > 1.0) ? 1.0 : shadowDim))), pos, baseRect);
});
$p.lG = (function(base, width, height, pieces) {
  if (((pieces.length | 0) === 0)) {
    return base;
  } else {
    var Bindable_this = this.aK.bx(this.ib, (void 0), (void 0), (void 0));
    var e1$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler(this.aK));
    var e2$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", base);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, e1$proxy2.o);
    $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e2$proxy2.o, 0, (-1), false));
    var Bindable_this$10 = this.aK.bx(this.id, $m_Ltrivalibs_graphics_painter_BlendState$().iw, (void 0), (void 0));
    var e1$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("strength", this.fL);
    var \u03b4scrutinee101 = (+e1$proxy3.o);
    var existing = (((Bindable_this$10.a6.length | 0) > 2) ? Bindable_this$10.a6[2] : null);
    var device$proxy1 = Bindable_this$10.c7.f;
    if ((existing !== null)) {
      var a = existing.p;
      a[0] = \u03b4scrutinee101;
      existing.r();
      var $x_1 = existing;
    } else {
      var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(device$proxy1, 1);
      var a$1 = b.p;
      a$1[0] = \u03b4scrutinee101;
      b.r();
      var $x_1 = b;
    }
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$10, 2, $x_1);
    var i = 0;
    while ((i < (pieces.length | 0))) {
      var piece = pieces[i];
      var InstanceList_this = Bindable_this$10.dK;
      var e1$proxy4 = new $c_Ltrivalibs_graphics_painter_BindPair("rect", piece.cI);
      var e2$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("fade", piece.cH);
      var e3$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("strength", piece.cJ);
      var i$2 = InstanceList_this.la();
      var Bindable_this$17 = InstanceList_this.c6[i$2];
      $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$17, 0, e1$proxy4.o);
      var \u03b4scrutinee117 = e2$proxy3.o;
      var existing$2 = (((Bindable_this$17.c5.length | 0) > 1) ? Bindable_this$17.c5[1] : null);
      var device$proxy2 = Bindable_this$17.g5.f;
      if ((existing$2 !== null)) {
        var a$2 = existing$2.p;
        a$2[0] = \u03b4scrutinee117.d;
        a$2[1] = \u03b4scrutinee117.b;
        existing$2.r();
        var $x_2 = existing$2;
      } else {
        var b$2 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(device$proxy2, 2);
        var a$3 = b$2.p;
        a$3[0] = \u03b4scrutinee117.d;
        a$3[1] = \u03b4scrutinee117.b;
        b$2.r();
        var $x_2 = b$2;
      }
      $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$17, 1, $x_2);
      var \u03b4scrutinee127 = (+e3$proxy2.o);
      var existing$3 = (((Bindable_this$17.c5.length | 0) > 2) ? Bindable_this$17.c5[2] : null);
      var device$proxy3 = Bindable_this$17.g5.f;
      if ((existing$3 !== null)) {
        var a$4 = existing$3.p;
        a$4[0] = \u03b4scrutinee127;
        existing$3.r();
        var $x_3 = existing$3;
      } else {
        var b$3 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().z(device$proxy3, 1);
        var a$5 = b$3.p;
        a$5[0] = \u03b4scrutinee127;
        b$3.r();
        var $x_3 = b$3;
      }
      $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$17, 2, $x_3);
      i = ((1 + i) | 0);
    }
    var layers$1 = [Bindable_this, Bindable_this$10];
    var panel = this.aK.by(width, height, (void 0), (void 0), (void 0), (void 0), true, (void 0), (void 0), (void 0), (void 0), (void 0), layers$1, (void 0), (void 0), (void 0), (void 0), (void 0));
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(this.aK, panel);
    return panel;
  }
});
var $d_Lsketchlib_utils_room_Hanging = new $TypeData().i($c_Lsketchlib_utils_room_Hanging, "sketchlib.utils.room.Hanging", ({
  c1: 1
}));
function $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2($thiz, x, y, z, u, w) {
  return $ct_T2__O__O__(new $c_T2(), new $c_Ltrivalibs_graphics_math_cpu_Vec3(x, y, z), new $c_Ltrivalibs_graphics_math_cpu_Vec2(u, w));
}
/** @constructor */
function $c_Lsketchlib_utils_room_Hanging$package$() {
}
$p = $c_Lsketchlib_utils_room_Hanging$package$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Hanging$package$;
/** @constructor */
function $h_Lsketchlib_utils_room_Hanging$package$() {
}
$h_Lsketchlib_utils_room_Hanging$package$.prototype = $p;
$p.nt = (function(uv, rect, fade, dropMul, botFadeMul) {
  var hx = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cB(rect);
  var hy = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().fo(rect);
  var dx = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bN($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().am(uv), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().am(rect));
  var dy = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bN($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bN($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(uv), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().U(rect)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(fade), dropMul));
  var hMask = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().b2($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cv(dx), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L(hx, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().am(fade), 0.5)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bN(hx, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().am(fade), 0.5)));
  var upperFade = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().am(fade);
  var lowerFade = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(fade), botFadeMul);
  var upper = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().b2(dy, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bN($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().h7(hy), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q(upperFade, 0.5)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().h7(hy), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q(upperFade, 0.5)));
  var lower = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().b2(dy, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().L(hy, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q(lowerFade, 0.5)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bN(hy, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().q(lowerFade, 0.5)));
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aq(hMask, upper), lower);
});
$p.mc = (function(spec, p) {
  var hw = (0.5 * spec.c0);
  var hh = (0.5 * spec.bZ);
  var hd = (0.5 * spec.bI);
  var p$proxy1 = (spec.bI / (spec.ch * spec.c0));
  var mu = ((p$proxy1 < 0.0) ? 0.0 : ((p$proxy1 > 0.45) ? 0.45 : p$proxy1));
  var p$proxy2 = (spec.bI / (spec.ch * spec.bZ));
  var mv = ((p$proxy2 < 0.0) ? 0.0 : ((p$proxy2 > 0.45) ? 0.45 : p$proxy2));
  var mesh$proxy1 = $m_Ltrivalibs_graphics_geometry_Mesh$().k9([$m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bv($p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, (-hw), hh, hd, mu, mv), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, (-hw), (-hh), hd, mu, (1.0 - mv)), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, hw, (-hh), hd, (1.0 - mu), (1.0 - mv)), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, hw, hh, hd, (1.0 - mu), mv)), $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bv($p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, hw, hh, hd, (1.0 - mu), mv), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, hw, (-hh), hd, (1.0 - mu), (1.0 - mv)), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, hw, (-hh), (-hd), 1.0, (1.0 - mv)), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, hw, hh, (-hd), 1.0, mv)), $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bv($p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, (-hw), hh, hd, mu, mv), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, (-hw), (-hh), hd, mu, (1.0 - mv)), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, (-hw), (-hh), (-hd), 0.0, (1.0 - mv)), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, (-hw), hh, (-hd), 0.0, mv)), $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bv($p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, (-hw), hh, hd, mu, mv), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, hw, hh, hd, (1.0 - mu), mv), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, hw, hh, (-hd), (1.0 - mu), 0.0), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, (-hw), hh, (-hd), mu, 0.0)), $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bv($p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, (-hw), (-hh), hd, mu, (1.0 - mv)), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, hw, (-hh), hd, (1.0 - mu), (1.0 - mv)), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, hw, (-hh), (-hd), (1.0 - mu), 1.0), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, (-hw), (-hh), (-hd), mu, 1.0)), $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bv($p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, (-hw), hh, (-hd), 0.0, 0.0), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, (-hw), (-hh), (-hd), 0.0, 1.0), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, hw, (-hh), (-hd), 1.0, 1.0), $p_Lsketchlib_utils_room_Hanging$package$__v$1__D__D__D__D__D__T2(this, hw, hh, (-hd), 1.0, 0.0))], null, 0, new $c_Ltrivalibs_graphics_geometry_Pos3d$$anon$2(0));
  var faces = mesh$proxy1.c1;
  var vertexCount = $m_Ltrivalibs_graphics_geometry_buffers$package$().kh(faces);
  var data = new Float32Array(Math.imul(5, vertexCount));
  var vi = 0;
  var fi = 0;
  while ((fi < (faces.length | 0))) {
    var p$1 = faces[fi];
    var si = 0;
    while ((si < (p$1.length | 0))) {
      var arg1$2 = p$1[si];
      var arg3$2 = Math.imul(5, vi);
      var v = $f_s_Product2__productElement__I__O(arg1$2, 0);
      data[arg3$2] = v.j;
      data[((1 + arg3$2) | 0)] = v.n;
      data[((2 + arg3$2) | 0)] = v.l;
      var off$proxy1 = ((3 + arg3$2) | 0);
      var v$1 = $f_s_Product2__productElement__I__O(arg1$2, 1);
      data[off$proxy1] = v$1.d;
      data[((1 + off$proxy1) | 0)] = v$1.b;
      vi = ((1 + vi) | 0);
      si = ((1 + si) | 0);
    }
    fi = ((1 + fi) | 0);
  }
  return p.kr(new $c_Ltrivalibs_graphics_geometry_BufferedGeometry(new $c_Ltrivalibs_graphics_buffers_VertexArray(data, vertexCount), $m_Ltrivalibs_graphics_geometry_buffers$package$().kn(faces, vertexCount)), (void 0), (void 0), (void 0), (void 0), (void 0), new $c_Ltrivalibs_graphics_shader_SchemaFields().c("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0).c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0));
});
var $d_Lsketchlib_utils_room_Hanging$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Hanging$package$, "sketchlib.utils.room.Hanging$package$", ({
  c2: 1
}));
var $n_Lsketchlib_utils_room_Hanging$package$;
function $m_Lsketchlib_utils_room_Hanging$package$() {
  if ((!$n_Lsketchlib_utils_room_Hanging$package$)) {
    $n_Lsketchlib_utils_room_Hanging$package$ = new $c_Lsketchlib_utils_room_Hanging$package$();
  }
  return $n_Lsketchlib_utils_room_Hanging$package$;
}
/** @constructor */
function $c_Lsketchlib_utils_room_Plan$package$() {
}
$p = $c_Lsketchlib_utils_room_Plan$package$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Plan$package$;
/** @constructor */
function $h_Lsketchlib_utils_room_Plan$package$() {
}
$h_Lsketchlib_utils_room_Plan$package$.prototype = $p;
$p.lE = (function(fp, roomHeight) {
  var rs = [];
  var i = 0;
  while ((i < (fp.bH.length | 0))) {
    var r = fp.bH[i];
    if ((r.cN >= roomHeight)) {
      rs.push(r);
    }
    i = ((1 + i) | 0);
  }
  return $m_Lsketchlib_utils_room_Boundary$().ka(rs);
});
$p.lx = (function(fp) {
  var minX = Infinity;
  var minZ = Infinity;
  var maxX = (-Infinity);
  var maxZ = (-Infinity);
  var i = 0;
  while ((i < (fp.bH.length | 0))) {
    var ps = fp.bH[i].aL;
    var j = 0;
    while ((j < (ps.length | 0))) {
      var p = ps[j];
      if ((p.d < minX)) {
        minX = p.d;
      }
      if ((p.d > maxX)) {
        maxX = p.d;
      }
      if ((p.b < minZ)) {
        minZ = p.b;
      }
      if ((p.b > maxZ)) {
        maxZ = p.b;
      }
      j = ((1 + j) | 0);
    }
    i = ((1 + i) | 0);
  }
  return new $c_T4(minX, minZ, maxX, maxZ);
});
var $d_Lsketchlib_utils_room_Plan$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Plan$package$, "sketchlib.utils.room.Plan$package$", ({
  c3: 1
}));
var $n_Lsketchlib_utils_room_Plan$package$;
function $m_Lsketchlib_utils_room_Plan$package$() {
  if ((!$n_Lsketchlib_utils_room_Plan$package$)) {
    $n_Lsketchlib_utils_room_Plan$package$ = new $c_Lsketchlib_utils_room_Plan$package$();
  }
  return $n_Lsketchlib_utils_room_Plan$package$;
}
/** @constructor */
function $c_Lsketchlib_utils_room_Raster$package$() {
}
$p = $c_Lsketchlib_utils_room_Raster$package$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Raster$package$;
/** @constructor */
function $h_Lsketchlib_utils_room_Raster$package$() {
}
$h_Lsketchlib_utils_room_Raster$package$.prototype = $p;
$p.m6 = (function(f, bnd, height, soffitY) {
  var edges = bnd.ah;
  var nx = (-f.a3.b);
  var nz = f.a3.d;
  var minO = Infinity;
  var maxO = (-Infinity);
  var i = 0;
  while ((i < (edges.length | 0))) {
    var o = ((edges[i].s.d * nx) + (edges[i].s.b * nz));
    if ((o < minO)) {
      minO = o;
    }
    if ((o > maxO)) {
      maxO = o;
    }
    i = ((1 + i) | 0);
  }
  var out = [];
  var p$proxy4 = ((minO - f.b6) / f.ay);
  var k = (+Math.ceil(p$proxy4));
  var p$proxy5 = ((maxO - f.b6) / f.ay);
  var kMax = (+Math.floor(p$proxy5));
  while ((k <= kMax)) {
    var off = (f.b6 + (k * f.ay));
    var x = (nx * off);
    var y = (nz * off);
    var x$1 = 0.0;
    var y$1 = 0.0;
    x$1 = x;
    y$1 = y;
    var dir = f.a3;
    _return: {
      var edges$1 = bnd.ah;
      var ts = [];
      var i$1 = 0;
      while ((i$1 < (edges$1.length | 0))) {
        var e = edges$1[i$1];
        var ex = (e.A.d - e.s.d);
        var ez = (e.A.b - e.s.b);
        var det = ((ex * dir.b) - (ez * dir.d));
        if (((+Math.abs(det)) > 1.0E-12)) {
          var rx = (e.s.d - x$1);
          var rz = (e.s.b - y$1);
          var s = (((dir.d * rz) - (dir.b * rx)) / det);
          if (((s >= 0.0) && (s <= 1.0))) {
            ts.push((((ex * rz) - (ez * rx)) / det));
          }
        }
        i$1 = ((1 + i$1) | 0);
      }
      var out$1 = [];
      if (((ts.length | 0) < 2)) {
        var spans = out$1;
        break _return;
      }
      var m = 1;
      while ((m < (ts.length | 0))) {
        var v = (+ts[m]);
        var q = ((m - 1) | 0);
        while (((q >= 0) && ((+ts[q]) > v))) {
          ts[((1 + q) | 0)] = ts[q];
          q = ((q - 1) | 0);
        }
        ts[((1 + q) | 0)] = v;
        m = ((1 + m) | 0);
      }
      var j = 0;
      while ((j < (((ts.length | 0) - 1) | 0))) {
        var t0 = (+ts[j]);
        var t1 = (+ts[((1 + j) | 0)]);
        var mid = (0.5 * (t0 + t1));
        if (((t1 - t0) > 1.0E-9)) {
          var x$2 = (x$1 + (dir.d * mid));
          var y$2 = (y$1 + (dir.b * mid));
          var x$3 = 0.0;
          var y$3 = 0.0;
          x$3 = x$2;
          y$3 = y$2;
          var edges$2 = bnd.ah;
          var inside = false;
          var i$2 = 0;
          while ((i$2 < (edges$2.length | 0))) {
            var a = edges$2[i$2].s;
            var b = edges$2[i$2].A;
            if (((a.b > y$3) !== (b.b > y$3))) {
              var t = ((y$3 - a.b) / (b.b - a.b));
              if ((x$3 < (a.d + (t * (b.d - a.d))))) {
                inside = (!inside);
              }
            }
            i$2 = ((1 + i$2) | 0);
          }
          var $x_1 = inside;
        } else {
          var $x_1 = false;
        }
        if ($x_1) {
          out$1.push(new $c_T2$mcDD$sp(t0, t1));
        }
        j = ((1 + j) | 0);
      }
      var spans = out$1;
    }
    var s$1 = 0;
    while ((s$1 < (spans.length | 0))) {
      var sp = spans[s$1];
      out.push(new $c_Lsketchlib_utils_room_Beam(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$1 + (f.a3.d * (+sp.M()))), (y$1 + (f.a3.b * (+sp.M())))), new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$1 + (f.a3.d * (+sp.O()))), (y$1 + (f.a3.b * (+sp.O())))), f.bY, height, soffitY));
      s$1 = ((1 + s$1) | 0);
    }
    k = (k + 1.0);
  }
  return out;
});
$p.mZ = (function(bnd, width, height, soffitY) {
  var edges = bnd.ah;
  var out = [];
  var i = 0;
  while ((i < (edges.length | 0))) {
    var e = edges[i];
    var dx = (e.A.d - e.s.d);
    var dz = (e.A.b - e.s.b);
    var p$proxy6 = ((dx * dx) + (dz * dz));
    var len = (+Math.sqrt(p$proxy6));
    var x = (dx / len);
    var y = (dz / len);
    var x$1 = 0.0;
    var y$1 = 0.0;
    x$1 = x;
    y$1 = y;
    var x$2 = ((0.5 * (e.s.d + e.A.d)) + (0.5 * (e.aJ.d * width)));
    var y$2 = ((0.5 * (e.s.b + e.A.b)) + (0.5 * (e.aJ.b * width)));
    var x$3 = 0.0;
    var y$3 = 0.0;
    x$3 = x$2;
    y$3 = y$2;
    _return: {
      var edges$1 = bnd.ah;
      var ts = [];
      var i$1 = 0;
      while ((i$1 < (edges$1.length | 0))) {
        var e$1 = edges$1[i$1];
        var ex = (e$1.A.d - e$1.s.d);
        var ez = (e$1.A.b - e$1.s.b);
        var det = ((ex * y$1) - (ez * x$1));
        if (((+Math.abs(det)) > 1.0E-12)) {
          var rx = (e$1.s.d - x$3);
          var rz = (e$1.s.b - y$3);
          var s = (((x$1 * rz) - (y$1 * rx)) / det);
          if (((s >= 0.0) && (s <= 1.0))) {
            ts.push((((ex * rz) - (ez * rx)) / det));
          }
        }
        i$1 = ((1 + i$1) | 0);
      }
      var out$1 = [];
      if (((ts.length | 0) < 2)) {
        var spans = out$1;
        break _return;
      }
      var m = 1;
      while ((m < (ts.length | 0))) {
        var v = (+ts[m]);
        var q = ((m - 1) | 0);
        while (((q >= 0) && ((+ts[q]) > v))) {
          ts[((1 + q) | 0)] = ts[q];
          q = ((q - 1) | 0);
        }
        ts[((1 + q) | 0)] = v;
        m = ((1 + m) | 0);
      }
      var j = 0;
      while ((j < (((ts.length | 0) - 1) | 0))) {
        var t0 = (+ts[j]);
        var t1 = (+ts[((1 + j) | 0)]);
        var mid = (0.5 * (t0 + t1));
        if (((t1 - t0) > 1.0E-9)) {
          var x$4 = (x$3 + (x$1 * mid));
          var y$4 = (y$3 + (y$1 * mid));
          var x$5 = 0.0;
          var y$5 = 0.0;
          x$5 = x$4;
          y$5 = y$4;
          var edges$2 = bnd.ah;
          var inside = false;
          var i$2 = 0;
          while ((i$2 < (edges$2.length | 0))) {
            var a = edges$2[i$2].s;
            var b = edges$2[i$2].A;
            if (((a.b > y$5) !== (b.b > y$5))) {
              var t = ((y$5 - a.b) / (b.b - a.b));
              if ((x$5 < (a.d + (t * (b.d - a.d))))) {
                inside = (!inside);
              }
            }
            i$2 = ((1 + i$2) | 0);
          }
          var $x_1 = inside;
        } else {
          var $x_1 = false;
        }
        if ($x_1) {
          out$1.push(new $c_T2$mcDD$sp(t0, t1));
        }
        j = ((1 + j) | 0);
      }
      var spans = out$1;
    }
    var s$1 = 0;
    while ((s$1 < (spans.length | 0))) {
      var sp = spans[s$1];
      out.push(new $c_Lsketchlib_utils_room_Beam(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$3 + (x$1 * (+sp.M()))), (y$3 + (y$1 * (+sp.M())))), new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$3 + (x$1 * (+sp.O()))), (y$3 + (y$1 * (+sp.O())))), width, height, soffitY));
      s$1 = ((1 + s$1) | 0);
    }
    i = ((1 + i) | 0);
  }
  return out;
});
var $d_Lsketchlib_utils_room_Raster$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Raster$package$, "sketchlib.utils.room.Raster$package$", ({
  c4: 1
}));
var $n_Lsketchlib_utils_room_Raster$package$;
function $m_Lsketchlib_utils_room_Raster$package$() {
  if ((!$n_Lsketchlib_utils_room_Raster$package$)) {
    $n_Lsketchlib_utils_room_Raster$package$ = new $c_Lsketchlib_utils_room_Raster$package$();
  }
  return $n_Lsketchlib_utils_room_Raster$package$;
}
function $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2($thiz, y$1, x0$1, w$1, z1$1, d$1, x, z) {
  return $ct_T2__O__O__(new $c_T2(), new $c_Ltrivalibs_graphics_math_cpu_Vec3(x, y$1, z), new $c_Ltrivalibs_graphics_math_cpu_Vec2(((x - x0$1) / w$1), ((z1$1 - z) / d$1)));
}
/** @constructor */
function $c_Lsketchlib_utils_room_Surfaces$package$() {
}
$p = $c_Lsketchlib_utils_room_Surfaces$package$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Surfaces$package$;
/** @constructor */
function $h_Lsketchlib_utils_room_Surfaces$package$() {
}
$h_Lsketchlib_utils_room_Surfaces$package$.prototype = $p;
$p.kG = (function(bounds, y, faceUp, margin) {
  var x0 = ((+bounds.aE) - margin);
  var x1 = ((+bounds.aF) + margin);
  var z0 = ((+bounds.bB) - margin);
  var z1 = ((+bounds.aG) + margin);
  var w = (x1 - x0);
  var d = (z1 - z0);
  return (faceUp ? $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bv($p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x0, z0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x0, z1), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x1, z1), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x1, z0)) : $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bv($p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x0, z1), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x0, z0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x1, z0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x1, z1)));
});
var $d_Lsketchlib_utils_room_Surfaces$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Surfaces$package$, "sketchlib.utils.room.Surfaces$package$", ({
  c6: 1
}));
var $n_Lsketchlib_utils_room_Surfaces$package$;
function $m_Lsketchlib_utils_room_Surfaces$package$() {
  if ((!$n_Lsketchlib_utils_room_Surfaces$package$)) {
    $n_Lsketchlib_utils_room_Surfaces$package$ = new $c_Lsketchlib_utils_room_Surfaces$package$();
  }
  return $n_Lsketchlib_utils_room_Surfaces$package$;
}
/** @constructor */
function $c_Lsketchlib_utils_room_Walls$package$() {
}
$p = $c_Lsketchlib_utils_room_Walls$package$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Walls$package$;
/** @constructor */
function $h_Lsketchlib_utils_room_Walls$package$() {
}
$h_Lsketchlib_utils_room_Walls$package$.prototype = $p;
$p.nl = (function(w) {
  var p$proxy1 = w.b8.j;
  var other$proxy1 = w.b8.l;
  return (+Math.atan2(p$proxy1, other$proxy1));
});
$p.n7 = (function(w) {
  var x = 0.0;
  var y = 0.0;
  var z = 0.0;
  x = 0.0;
  y = 1.0;
  z = 0.0;
  var other = w.b8;
  var x$1 = ((y * other.l) - (z * other.n));
  var y$1 = ((z * other.j) - (x * other.l));
  var z$1 = ((x * other.n) - (y * other.j));
  var x$3 = 0.0;
  var y$2 = 0.0;
  var z$2 = 0.0;
  x$3 = x$1;
  y$2 = y$1;
  z$2 = z$1;
  var $x_4 = $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$();
  var v = w.b7;
  var scalar = (0.5 * (-w.a5));
  var x$4 = (x$3 * scalar);
  var y$3 = (y$2 * scalar);
  var z$3 = (z$2 * scalar);
  var x$5 = 0.0;
  var y$4 = 0.0;
  var z$4 = 0.0;
  x$5 = x$4;
  y$4 = y$3;
  z$4 = z$3;
  var x$6 = (v.j + x$5);
  var y$5 = (v.n + y$4);
  var z$5 = (v.l + z$4);
  var x$7 = 0.0;
  var y$6 = 0.0;
  var z$6 = 0.0;
  x$7 = x$6;
  y$6 = y$5;
  z$6 = z$5;
  var x$8 = 0.0;
  var y$7 = 0.0;
  var z$7 = 0.0;
  x$8 = 0.0;
  y$7 = 1.0;
  z$7 = 0.0;
  var scalar$1 = (0.5 * w.a4);
  var x$9 = (x$8 * scalar$1);
  var y$8 = (y$7 * scalar$1);
  var z$8 = (z$7 * scalar$1);
  var x$10 = 0.0;
  var y$9 = 0.0;
  var z$9 = 0.0;
  x$10 = x$9;
  y$9 = y$8;
  z$9 = z$8;
  var $x_3 = $ct_T2__O__O__(new $c_T2(), new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$7 + x$10), (y$6 + y$9), (z$6 + z$9)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0));
  var v$1 = w.b7;
  var scalar$2 = (0.5 * (-w.a5));
  var x$12 = (x$3 * scalar$2);
  var y$11 = (y$2 * scalar$2);
  var z$11 = (z$2 * scalar$2);
  var x$13 = 0.0;
  var y$12 = 0.0;
  var z$12 = 0.0;
  x$13 = x$12;
  y$12 = y$11;
  z$12 = z$11;
  var x$14 = (v$1.j + x$13);
  var y$13 = (v$1.n + y$12);
  var z$13 = (v$1.l + z$12);
  var x$15 = 0.0;
  var y$14 = 0.0;
  var z$14 = 0.0;
  x$15 = x$14;
  y$14 = y$13;
  z$14 = z$13;
  var x$16 = 0.0;
  var y$15 = 0.0;
  var z$15 = 0.0;
  x$16 = 0.0;
  y$15 = 1.0;
  z$15 = 0.0;
  var scalar$3 = (0.5 * (-w.a4));
  var x$17 = (x$16 * scalar$3);
  var y$16 = (y$15 * scalar$3);
  var z$16 = (z$15 * scalar$3);
  var x$18 = 0.0;
  var y$17 = 0.0;
  var z$17 = 0.0;
  x$18 = x$17;
  y$17 = y$16;
  z$17 = z$16;
  var $x_2 = $ct_T2__O__O__(new $c_T2(), new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$15 + x$18), (y$14 + y$17), (z$14 + z$17)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 1.0));
  var v$2 = w.b7;
  var scalar$4 = (0.5 * w.a5);
  var x$20 = (x$3 * scalar$4);
  var y$19 = (y$2 * scalar$4);
  var z$19 = (z$2 * scalar$4);
  var x$21 = 0.0;
  var y$20 = 0.0;
  var z$20 = 0.0;
  x$21 = x$20;
  y$20 = y$19;
  z$20 = z$19;
  var x$22 = (v$2.j + x$21);
  var y$21 = (v$2.n + y$20);
  var z$21 = (v$2.l + z$20);
  var x$23 = 0.0;
  var y$22 = 0.0;
  var z$22 = 0.0;
  x$23 = x$22;
  y$22 = y$21;
  z$22 = z$21;
  var x$24 = 0.0;
  var y$23 = 0.0;
  var z$23 = 0.0;
  x$24 = 0.0;
  y$23 = 1.0;
  z$23 = 0.0;
  var scalar$5 = (0.5 * (-w.a4));
  var x$25 = (x$24 * scalar$5);
  var y$24 = (y$23 * scalar$5);
  var z$24 = (z$23 * scalar$5);
  var x$26 = 0.0;
  var y$25 = 0.0;
  var z$25 = 0.0;
  x$26 = x$25;
  y$25 = y$24;
  z$25 = z$24;
  var $x_1 = $ct_T2__O__O__(new $c_T2(), new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$23 + x$26), (y$22 + y$25), (z$22 + z$25)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.0, 1.0));
  var v$3 = w.b7;
  var scalar$6 = (0.5 * w.a5);
  var x$28 = (x$3 * scalar$6);
  var y$27 = (y$2 * scalar$6);
  var z$27 = (z$2 * scalar$6);
  var x$29 = 0.0;
  var y$28 = 0.0;
  var z$28 = 0.0;
  x$29 = x$28;
  y$28 = y$27;
  z$28 = z$27;
  var x$30 = (v$3.j + x$29);
  var y$29 = (v$3.n + y$28);
  var z$29 = (v$3.l + z$28);
  var x$31 = 0.0;
  var y$30 = 0.0;
  var z$30 = 0.0;
  x$31 = x$30;
  y$30 = y$29;
  z$30 = z$29;
  var x$32 = 0.0;
  var y$31 = 0.0;
  var z$31 = 0.0;
  x$32 = 0.0;
  y$31 = 1.0;
  z$31 = 0.0;
  var scalar$7 = (0.5 * w.a4);
  var x$33 = (x$32 * scalar$7);
  var y$32 = (y$31 * scalar$7);
  var z$32 = (z$31 * scalar$7);
  var x$34 = 0.0;
  var y$33 = 0.0;
  var z$33 = 0.0;
  x$34 = x$33;
  y$33 = y$32;
  z$33 = z$32;
  return $x_4.bv($x_3, $x_2, $x_1, $ct_T2__O__O__(new $c_T2(), new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$31 + x$34), (y$30 + y$33), (z$30 + z$33)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.0, 0.0)));
});
$p.n0 = (function(w, fromLeft, height) {
  var x = 0.0;
  var y = 0.0;
  var z = 0.0;
  x = 0.0;
  y = 1.0;
  z = 0.0;
  var other = w.b8;
  var x$1 = ((y * other.l) - (z * other.n));
  var y$1 = ((z * other.j) - (x * other.l));
  var z$1 = ((x * other.n) - (y * other.j));
  var x$3 = 0.0;
  var y$2 = 0.0;
  var z$2 = 0.0;
  x$3 = x$1;
  y$2 = y$1;
  z$2 = z$1;
  var v = w.b7;
  var scalar = (fromLeft - (0.5 * w.a5));
  var x$4 = (x$3 * scalar);
  var y$3 = (y$2 * scalar);
  var z$3 = (z$2 * scalar);
  var x$5 = 0.0;
  var y$4 = 0.0;
  var z$4 = 0.0;
  x$5 = x$4;
  y$4 = y$3;
  z$4 = z$3;
  var x$6 = (v.j + x$5);
  var y$5 = (v.n + y$4);
  var z$5 = (v.l + z$4);
  var x$7 = 0.0;
  var y$6 = 0.0;
  var z$6 = 0.0;
  x$7 = x$6;
  y$6 = y$5;
  z$6 = z$5;
  var x$8 = 0.0;
  var y$7 = 0.0;
  var z$7 = 0.0;
  x$8 = 0.0;
  y$7 = 1.0;
  z$7 = 0.0;
  var scalar$1 = (height - (0.5 * w.a4));
  var x$9 = (x$8 * scalar$1);
  var y$8 = (y$7 * scalar$1);
  var z$8 = (z$7 * scalar$1);
  var x$10 = 0.0;
  var y$9 = 0.0;
  var z$9 = 0.0;
  x$10 = x$9;
  y$9 = y$8;
  z$9 = z$8;
  return new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$7 + x$10), (y$6 + y$9), (z$6 + z$9));
});
$p.kY = (function(bnd, topY) {
  var edges = bnd.ah;
  var out = [];
  var i = 0;
  while ((i < (edges.length | 0))) {
    var e = edges[i];
    var dx = (e.A.d - e.s.d);
    var dz = (e.A.b - e.s.b);
    var $x_1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((0.5 * (e.s.d + e.A.d)), (0.5 * topY), (0.5 * (e.s.b + e.A.b)));
    var p$proxy2 = ((dx * dx) + (dz * dz));
    out.push(new $c_Lsketchlib_utils_room_Wall($x_1, (+Math.sqrt(p$proxy2)), topY, new $c_Ltrivalibs_graphics_math_cpu_Vec3(e.aJ.d, 0.0, e.aJ.b)));
    i = ((1 + i) | 0);
  }
  return out;
});
var $d_Lsketchlib_utils_room_Walls$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Walls$package$, "sketchlib.utils.room.Walls$package$", ({
  c7: 1
}));
var $n_Lsketchlib_utils_room_Walls$package$;
function $m_Lsketchlib_utils_room_Walls$package$() {
  if ((!$n_Lsketchlib_utils_room_Walls$package$)) {
    $n_Lsketchlib_utils_room_Walls$package$ = new $c_Lsketchlib_utils_room_Walls$package$();
  }
  return $n_Lsketchlib_utils_room_Walls$package$;
}
/** @constructor */
function $c_Ltrivalibs_dev_DevHandle(resetFn) {
}
$p = $c_Ltrivalibs_dev_DevHandle.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_dev_DevHandle;
/** @constructor */
function $h_Ltrivalibs_dev_DevHandle() {
}
$h_Ltrivalibs_dev_DevHandle.prototype = $p;
var $d_Ltrivalibs_dev_DevHandle = new $TypeData().i($c_Ltrivalibs_dev_DevHandle, "trivalibs.dev.DevHandle", ({
  c8: 1
}));
/** @constructor */
function $c_Ltrivalibs_dev_dev$package$() {
  this.cO = null;
  this.fM = false;
  $n_Ltrivalibs_dev_dev$package$ = this;
  this.cO = [];
  this.fM = false;
}
$p = $c_Ltrivalibs_dev_dev$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_dev_dev$package$;
/** @constructor */
function $h_Ltrivalibs_dev_dev$package$() {
}
$h_Ltrivalibs_dev_dev$package$.prototype = $p;
$p.kk = (function() {
  return (import.meta.hot !== (void 0));
});
$p.mF = (function() {
  var u = import.meta.url;
  var end = (u.indexOf("?") | 0);
  if ((end < 0)) {
    end = (u.indexOf("#") | 0);
  }
  if ((end >= 0)) {
    var endIndex = end;
    return u.substring(0, endIndex);
  } else {
    return u;
  }
});
$p.nA = (function(label) {
  return ((("trivalibs:dev:" + $m_Ltrivalibs_dev_dev$package$().mF()) + ":") + label);
});
$p.gZ = (function() {
  return window.sessionStorage;
});
$p.n9 = (function(key) {
  var raw = $m_Ltrivalibs_dev_dev$package$().gZ().getItem(key);
  if ((raw === null)) {
    return null;
  } else {
    try {
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }
});
$p.nS = (function(key, json) {
  $m_Ltrivalibs_dev_dev$package$().gZ().setItem(key, JSON.stringify(json));
});
$p.nf = (function(key) {
  $m_Ltrivalibs_dev_dev$package$().gZ().removeItem(key);
});
$p.m1 = (function() {
  if ((!$m_Ltrivalibs_dev_dev$package$().fM)) {
    $m_Ltrivalibs_dev_dev$package$().fM = true;
    window.addEventListener("pagehide", ((_$1$2) => {
      var i = 0;
      while ((i < ($m_Ltrivalibs_dev_dev$package$().cO.length | 0))) {
        $m_Ltrivalibs_dev_dev$package$().cO[i].e9();
        i = ((1 + i) | 0);
      }
    }));
  }
});
$p.nc = (function(flush) {
  $m_Ltrivalibs_dev_dev$package$().m1();
  $m_Ltrivalibs_dev_dev$package$().cO.push(flush);
  return new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => {
    var idx = $m_sjs_js_ArrayOps$().gQ($m_Ltrivalibs_dev_dev$package$().cO, flush, 0);
    if ((idx >= 0)) {
      $m_Ltrivalibs_dev_dev$package$().cO.splice(idx, 1);
    }
  }));
});
var $d_Ltrivalibs_dev_dev$package$ = new $TypeData().i($c_Ltrivalibs_dev_dev$package$, "trivalibs.dev.dev$package$", ({
  c9: 1
}));
var $n_Ltrivalibs_dev_dev$package$;
function $m_Ltrivalibs_dev_dev$package$() {
  if ((!$n_Ltrivalibs_dev_dev$package$)) {
    $n_Ltrivalibs_dev_dev$package$ = new $c_Ltrivalibs_dev_dev$package$();
  }
  return $n_Ltrivalibs_dev_dev$package$;
}
function $p_Ltrivalibs_dev_devPreserve$__encodeCam__Ltrivalibs_graphics_scene_PerspectiveCamera__sjs_js_Any($thiz, cam) {
  return [cam.N.j, cam.N.n, cam.N.l, cam.ap, cam.bM];
}
function $p_Ltrivalibs_dev_devPreserve$__applyCam__Ltrivalibs_graphics_scene_PerspectiveCamera__sjs_js_Any__V($thiz, cam, json) {
  if ((!(!Array.isArray(json)))) {
    if (((json.length | 0) >= 5)) {
      var pos$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((+json[0]), (+json[1]), (+json[2]));
      var rotH$1 = (+json[3]);
      var rotV$1 = (+json[4]);
      var fov$1 = cam.bL;
      var aspect$1 = cam.cr;
      var near$1 = cam.d2;
      var far$1 = cam.d1;
      cam.gW(fov$1, aspect$1, near$1, far$1, rotH$1, rotV$1, pos$1);
    }
  }
}
/** @constructor */
function $c_Ltrivalibs_dev_devPreserve$() {
}
$p = $c_Ltrivalibs_dev_devPreserve$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_dev_devPreserve$;
/** @constructor */
function $h_Ltrivalibs_dev_devPreserve$() {
}
$h_Ltrivalibs_dev_devPreserve$.prototype = $p;
$p.lp = (function(cam, label) {
  if ((!$m_Ltrivalibs_dev_dev$package$().kk())) {
    return new $c_Ltrivalibs_dev_DevHandle(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => (void 0))));
  } else {
    var sk = $m_Ltrivalibs_dev_dev$package$().nA(label);
    var initPos = cam.N;
    var initRotH = cam.ap;
    var initRotV = cam.bM;
    var stored = $m_Ltrivalibs_dev_dev$package$().n9(sk);
    if ((stored !== null)) {
      $p_Ltrivalibs_dev_devPreserve$__applyCam__Ltrivalibs_graphics_scene_PerspectiveCamera__sjs_js_Any__V(this, cam, stored);
    }
    return new $c_Ltrivalibs_dev_DevHandle(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c(((unregister) => (() => {
      unregister.e9();
      $m_Ltrivalibs_dev_dev$package$().nf(sk);
      var fov$proxy1 = cam.bL;
      var aspect$proxy1 = cam.cr;
      var near$proxy1 = cam.d2;
      var far$proxy1 = cam.d1;
      cam.gW(fov$proxy1, aspect$proxy1, near$proxy1, far$proxy1, initRotH, initRotV, initPos);
    }))($m_Ltrivalibs_dev_dev$package$().nc(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => {
      $m_Ltrivalibs_dev_dev$package$().nS(sk, $p_Ltrivalibs_dev_devPreserve$__encodeCam__Ltrivalibs_graphics_scene_PerspectiveCamera__sjs_js_Any(this, cam));
    }))))));
  }
});
var $d_Ltrivalibs_dev_devPreserve$ = new $TypeData().i($c_Ltrivalibs_dev_devPreserve$, "trivalibs.dev.devPreserve$", ({
  ca: 1
}));
var $n_Ltrivalibs_dev_devPreserve$;
function $m_Ltrivalibs_dev_devPreserve$() {
  if ((!$n_Ltrivalibs_dev_devPreserve$)) {
    $n_Ltrivalibs_dev_devPreserve$ = new $c_Ltrivalibs_dev_devPreserve$();
  }
  return $n_Ltrivalibs_dev_devPreserve$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_buffers_BufferBinding(data, device) {
  this.p = null;
  this.ie = null;
  this.fN = null;
  this.p = data;
  this.ie = device;
  var value = (data.byteLength | 0);
  var $x_1 = device.createBuffer(({
    "size": value,
    "usage": 72
  }));
  this.fN = $x_1;
}
$p = $c_Ltrivalibs_graphics_buffers_BufferBinding.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_buffers_BufferBinding;
/** @constructor */
function $h_Ltrivalibs_graphics_buffers_BufferBinding() {
}
$h_Ltrivalibs_graphics_buffers_BufferBinding.prototype = $p;
$p.r = (function() {
  this.ie.queue.writeBuffer(this.fN, 0.0, this.p.buffer);
});
function $isArrayOf_Ltrivalibs_graphics_buffers_BufferBinding(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a9)));
}
var $d_Ltrivalibs_graphics_buffers_BufferBinding = new $TypeData().i($c_Ltrivalibs_graphics_buffers_BufferBinding, "trivalibs.graphics.buffers.BufferBinding", ({
  a9: 1
}));
function $p_Ltrivalibs_graphics_buffers_BufferBinding$__allocate__I__Ltrivalibs_graphics_buffers_F32Array($thiz, floats) {
  var $x_1 = Float32Array;
  var num = ((3 + ((floats > 1) ? floats : 1)) | 0);
  return new $x_1(((((num + (((num >> 1) >>> 30) | 0)) | 0) >> 2) << 2));
}
/** @constructor */
function $c_Ltrivalibs_graphics_buffers_BufferBinding$() {
}
$p = $c_Ltrivalibs_graphics_buffers_BufferBinding$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_buffers_BufferBinding$;
/** @constructor */
function $h_Ltrivalibs_graphics_buffers_BufferBinding$() {
}
$h_Ltrivalibs_graphics_buffers_BufferBinding$.prototype = $p;
$p.z = (function(device, floats) {
  return new $c_Ltrivalibs_graphics_buffers_BufferBinding($p_Ltrivalibs_graphics_buffers_BufferBinding$__allocate__I__Ltrivalibs_graphics_buffers_F32Array(this, floats), device);
});
var $d_Ltrivalibs_graphics_buffers_BufferBinding$ = new $TypeData().i($c_Ltrivalibs_graphics_buffers_BufferBinding$, "trivalibs.graphics.buffers.BufferBinding$", ({
  cb: 1
}));
var $n_Ltrivalibs_graphics_buffers_BufferBinding$;
function $m_Ltrivalibs_graphics_buffers_BufferBinding$() {
  if ((!$n_Ltrivalibs_graphics_buffers_BufferBinding$)) {
    $n_Ltrivalibs_graphics_buffers_BufferBinding$ = new $c_Ltrivalibs_graphics_buffers_BufferBinding$();
  }
  return $n_Ltrivalibs_graphics_buffers_BufferBinding$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_buffers_VertexArray(data, length) {
  this.ig = null;
  this.ih = 0;
  this.ig = data;
  this.ih = length;
}
$p = $c_Ltrivalibs_graphics_buffers_VertexArray.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_buffers_VertexArray;
/** @constructor */
function $h_Ltrivalibs_graphics_buffers_VertexArray() {
}
$h_Ltrivalibs_graphics_buffers_VertexArray.prototype = $p;
var $d_Ltrivalibs_graphics_buffers_VertexArray = new $TypeData().i($c_Ltrivalibs_graphics_buffers_VertexArray, "trivalibs.graphics.buffers.VertexArray", ({
  cc: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_BufferedGeometry(vertices, indices) {
  this.fO = null;
  this.ez = null;
  this.fO = vertices;
  this.ez = indices;
}
$p = $c_Ltrivalibs_graphics_geometry_BufferedGeometry.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_BufferedGeometry;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_BufferedGeometry() {
}
$h_Ltrivalibs_graphics_geometry_BufferedGeometry.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_BufferedGeometry = new $TypeData().i($c_Ltrivalibs_graphics_geometry_BufferedGeometry, "trivalibs.graphics.geometry.BufferedGeometry", ({
  cd: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_FaceData(normal, section) {
  this.eA = null;
  this.l1 = 0;
  this.eA = normal;
  this.l1 = section;
}
$p = $c_Ltrivalibs_graphics_geometry_FaceData.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_FaceData;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_FaceData() {
}
$h_Ltrivalibs_graphics_geometry_FaceData.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_FaceData = new $TypeData().i($c_Ltrivalibs_graphics_geometry_FaceData, "trivalibs.graphics.geometry.FaceData", ({
  ce: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_Mesh(evidence$1) {
  this.eB = null;
  this.c1 = null;
  this.dz = null;
  this.eD = null;
  this.eC = null;
  this.eB = evidence$1;
  this.c1 = [];
  this.dz = [];
  this.eD = [];
  this.eC = ({});
}
$p = $c_Ltrivalibs_graphics_geometry_Mesh.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_Mesh;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_Mesh() {
}
$h_Ltrivalibs_graphics_geometry_Mesh.prototype = $p;
$p.lb = (function(face, normal, section) {
  var faceIdx = (this.c1.length | 0);
  this.c1.push(face);
  this.dz.push(new $c_Ltrivalibs_graphics_geometry_FaceData(normal, section));
  var n = (face.length | 0);
  var slot = 0;
  while ((slot < n)) {
    var v = face[slot];
    var key = $m_Ltrivalibs_graphics_geometry_package$package$().n5(this.eB.bP(v));
    if ((!(!(!(!this.eC.hasOwnProperty(key)))))) {
      this.eD[(this.eC[key] | 0)].ik.push(new $c_Ltrivalibs_graphics_geometry_PositionFaceRef(faceIdx, slot));
    } else {
      var idx = (this.eD.length | 0);
      this.eC[key] = idx;
      this.eD.push(new $c_Ltrivalibs_graphics_geometry_VertexPosition(this.eB.bP(v), [new $c_Ltrivalibs_graphics_geometry_PositionFaceRef(faceIdx, slot)]));
    }
    slot = ((1 + slot) | 0);
  }
});
$p.m0 = (function() {
  var hasQuads = false;
  var i = 0;
  while ((i < (this.c1.length | 0))) {
    if ((this.dz[i].eA === null)) {
      if (((this.c1[i].length | 0) === 4)) {
        hasQuads = true;
      }
      this.dz[i].eA = $m_Ltrivalibs_graphics_geometry_mesh$package$().ko(this.c1[i], this.eB);
    }
    i = ((1 + i) | 0);
  }
  return hasQuads;
});
var $d_Ltrivalibs_graphics_geometry_Mesh = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Mesh, "trivalibs.graphics.geometry.Mesh", ({
  cf: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_Mesh$() {
}
$p = $c_Ltrivalibs_graphics_geometry_Mesh$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_Mesh$;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_Mesh$() {
}
$h_Ltrivalibs_graphics_geometry_Mesh$.prototype = $p;
$p.k9 = (function(faces, normal, section, evidence$1) {
  var m = new $c_Ltrivalibs_graphics_geometry_Mesh(evidence$1);
  $m_Ltrivalibs_graphics_geometry_mesh$package$().lc(m, faces, normal, section, evidence$1);
  return m;
});
var $d_Ltrivalibs_graphics_geometry_Mesh$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Mesh$, "trivalibs.graphics.geometry.Mesh$", ({
  cg: 1
}));
var $n_Ltrivalibs_graphics_geometry_Mesh$;
function $m_Ltrivalibs_graphics_geometry_Mesh$() {
  if ((!$n_Ltrivalibs_graphics_geometry_Mesh$)) {
    $n_Ltrivalibs_graphics_geometry_Mesh$ = new $c_Ltrivalibs_graphics_geometry_Mesh$();
  }
  return $n_Ltrivalibs_graphics_geometry_Mesh$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_Plane(normal, d) {
  this.dB = null;
  this.dA = 0.0;
  this.dB = normal;
  this.dA = d;
}
$p = $c_Ltrivalibs_graphics_geometry_Plane.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_Plane;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_Plane() {
}
$h_Ltrivalibs_graphics_geometry_Plane.prototype = $p;
$p.nb = (function() {
  var a = this.dB.j;
  var b = this.dB.n;
  var c = this.dB.l;
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4((1.0 - ((2.0 * a) * a)), (((-2.0) * a) * b), (((-2.0) * a) * c), 0.0, (((-2.0) * a) * b), (1.0 - ((2.0 * b) * b)), (((-2.0) * b) * c), 0.0, (((-2.0) * a) * c), (((-2.0) * b) * c), (1.0 - ((2.0 * c) * c)), 0.0, ((2.0 * a) * this.dA), ((2.0 * b) * this.dA), ((2.0 * c) * this.dA), 1.0);
});
var $d_Ltrivalibs_graphics_geometry_Plane = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Plane, "trivalibs.graphics.geometry.Plane", ({
  ch: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_Plane$() {
  this.ii = null;
  $n_Ltrivalibs_graphics_geometry_Plane$ = this;
  this.ii = new $c_Ltrivalibs_graphics_geometry_Plane(new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0), 0.0);
}
$p = $c_Ltrivalibs_graphics_geometry_Plane$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_Plane$;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_Plane$() {
}
$h_Ltrivalibs_graphics_geometry_Plane$.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_Plane$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Plane$, "trivalibs.graphics.geometry.Plane$", ({
  ci: 1
}));
var $n_Ltrivalibs_graphics_geometry_Plane$;
function $m_Ltrivalibs_graphics_geometry_Plane$() {
  if ((!$n_Ltrivalibs_graphics_geometry_Plane$)) {
    $n_Ltrivalibs_graphics_geometry_Plane$ = new $c_Ltrivalibs_graphics_geometry_Plane$();
  }
  return $n_Ltrivalibs_graphics_geometry_Plane$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_PositionFaceRef(faceIndex, vertexSlot) {
  this.l2 = 0;
  this.l3 = 0;
  this.l2 = faceIndex;
  this.l3 = vertexSlot;
}
$p = $c_Ltrivalibs_graphics_geometry_PositionFaceRef.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_PositionFaceRef;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_PositionFaceRef() {
}
$h_Ltrivalibs_graphics_geometry_PositionFaceRef.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_PositionFaceRef = new $TypeData().i($c_Ltrivalibs_graphics_geometry_PositionFaceRef, "trivalibs.graphics.geometry.PositionFaceRef", ({
  cl: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_VertexPosition(position, faces) {
  this.l4 = null;
  this.ik = null;
  this.l4 = position;
  this.ik = faces;
}
$p = $c_Ltrivalibs_graphics_geometry_VertexPosition.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_VertexPosition;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_VertexPosition() {
}
$h_Ltrivalibs_graphics_geometry_VertexPosition.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_VertexPosition = new $TypeData().i($c_Ltrivalibs_graphics_geometry_VertexPosition, "trivalibs.graphics.geometry.VertexPosition", ({
  cm: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_buffers$package$() {
}
$p = $c_Ltrivalibs_graphics_geometry_buffers$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_buffers$package$;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_buffers$package$() {
}
$h_Ltrivalibs_graphics_geometry_buffers$package$.prototype = $p;
$p.kh = (function(faces) {
  var count = 0;
  var fi = 0;
  while ((fi < (faces.length | 0))) {
    count = ((count + (faces[fi].length | 0)) | 0);
    fi = ((1 + fi) | 0);
  }
  return count;
});
$p.kn = (function(faces, vertexCount) {
  var hasQuads = false;
  var fi = 0;
  while ((fi < (faces.length | 0))) {
    if (((faces[fi].length | 0) === 4)) {
      hasQuads = true;
    }
    fi = ((1 + fi) | 0);
  }
  if ((!hasQuads)) {
    return null;
  } else {
    var idxBuf = [];
    var base = 0;
    fi = 0;
    while ((fi < (faces.length | 0))) {
      var n = (faces[fi].length | 0);
      if ((n === 3)) {
        idxBuf.push(base, ((1 + base) | 0), ((2 + base) | 0));
      } else {
        idxBuf.push(base, ((1 + base) | 0), ((2 + base) | 0));
        idxBuf.push(base, ((2 + base) | 0), ((3 + base) | 0));
      }
      base = ((base + n) | 0);
      fi = ((1 + fi) | 0);
    }
    return $m_Ltrivalibs_graphics_geometry_buffers$package$().mC(idxBuf, vertexCount);
  }
});
$p.mC = (function(idxBuf, vertexCount) {
  if (((idxBuf.length | 0) === 0)) {
    return null;
  } else if ((vertexCount <= 65535)) {
    var ua = new Uint16Array((idxBuf.length | 0));
    var i = 0;
    while ((i < (idxBuf.length | 0))) {
      ua[i] = idxBuf[i];
      i = ((1 + i) | 0);
    }
    return ua;
  } else {
    var ua$2 = new Uint32Array((idxBuf.length | 0));
    var i$2 = 0;
    while ((i$2 < (idxBuf.length | 0))) {
      ua$2[i$2] = (idxBuf[i$2] | 0);
      i$2 = ((1 + i$2) | 0);
    }
    return ua$2;
  }
});
var $d_Ltrivalibs_graphics_geometry_buffers$package$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_buffers$package$, "trivalibs.graphics.geometry.buffers$package$", ({
  cn: 1
}));
var $n_Ltrivalibs_graphics_geometry_buffers$package$;
function $m_Ltrivalibs_graphics_geometry_buffers$package$() {
  if ((!$n_Ltrivalibs_graphics_geometry_buffers$package$)) {
    $n_Ltrivalibs_graphics_geometry_buffers$package$ = new $c_Ltrivalibs_graphics_geometry_buffers$package$();
  }
  return $n_Ltrivalibs_graphics_geometry_buffers$package$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_mesh$package$() {
}
$p = $c_Ltrivalibs_graphics_geometry_mesh$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_mesh$package$;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_mesh$package$() {
}
$h_Ltrivalibs_graphics_geometry_mesh$package$.prototype = $p;
$p.ko = (function(face, evidence$1) {
  return (((face.length | 0) === 3) ? $m_Ltrivalibs_graphics_geometry_polygon$package$Triangle$().gT(face, evidence$1) : $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().gT(face, evidence$1));
});
$p.lc = (function(m, faces, normal, section, evidence$1) {
  var i = 0;
  while ((i < (faces.length | 0))) {
    m.lb(faces[i], normal, section);
    i = ((1 + i) | 0);
  }
});
var $d_Ltrivalibs_graphics_geometry_mesh$package$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_mesh$package$, "trivalibs.graphics.geometry.mesh$package$", ({
  co: 1
}));
var $n_Ltrivalibs_graphics_geometry_mesh$package$;
function $m_Ltrivalibs_graphics_geometry_mesh$package$() {
  if ((!$n_Ltrivalibs_graphics_geometry_mesh$package$)) {
    $n_Ltrivalibs_graphics_geometry_mesh$package$ = new $c_Ltrivalibs_graphics_geometry_mesh$package$();
  }
  return $n_Ltrivalibs_graphics_geometry_mesh$package$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_package$package$() {
}
$p = $c_Ltrivalibs_graphics_geometry_package$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_package$package$;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_package$package$() {
}
$h_Ltrivalibs_graphics_geometry_package$package$.prototype = $p;
$p.n5 = (function(v) {
  return (((($doubleToInt((10000.0 * v.j)) + ",") + $doubleToInt((10000.0 * v.n))) + ",") + $doubleToInt((10000.0 * v.l)));
});
var $d_Ltrivalibs_graphics_geometry_package$package$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_package$package$, "trivalibs.graphics.geometry.package$package$", ({
  cp: 1
}));
var $n_Ltrivalibs_graphics_geometry_package$package$;
function $m_Ltrivalibs_graphics_geometry_package$package$() {
  if ((!$n_Ltrivalibs_graphics_geometry_package$package$)) {
    $n_Ltrivalibs_graphics_geometry_package$package$ = new $c_Ltrivalibs_graphics_geometry_package$package$();
  }
  return $n_Ltrivalibs_graphics_geometry_package$package$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_polygon$package$Quad$() {
}
$p = $c_Ltrivalibs_graphics_geometry_polygon$package$Quad$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_polygon$package$Quad$;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_polygon$package$Quad$() {
}
$h_Ltrivalibs_graphics_geometry_polygon$package$Quad$.prototype = $p;
$p.bv = (function(tl, bl, br, tr) {
  return [tl, bl, br, tr];
});
$p.me = (function(width, height, normal, tangent, pivot, uvAtPivot, f) {
  var p$proxy1 = (((normal.j * normal.j) + (normal.n * normal.n)) + (normal.l * normal.l));
  var scalar = (+Math.sqrt(p$proxy1));
  var x = (normal.j / scalar);
  var y = (normal.n / scalar);
  var z = (normal.l / scalar);
  var x$1 = 0.0;
  var y$1 = 0.0;
  var z$1 = 0.0;
  x$1 = x;
  y$1 = y;
  z$1 = z;
  var scalar$1 = (((x$1 * tangent.j) + (y$1 * tangent.n)) + (z$1 * tangent.l));
  var x$3 = (x$1 * scalar$1);
  var y$2 = (y$1 * scalar$1);
  var z$2 = (z$1 * scalar$1);
  var x$4 = 0.0;
  var y$3 = 0.0;
  var z$3 = 0.0;
  x$4 = x$3;
  y$3 = y$2;
  z$3 = z$2;
  var x$5 = (tangent.j - x$4);
  var y$4 = (tangent.n - y$3);
  var z$4 = (tangent.l - z$3);
  var x$6 = 0.0;
  var y$5 = 0.0;
  var z$5 = 0.0;
  x$6 = x$5;
  y$5 = y$4;
  z$5 = z$4;
  var p$proxy1$1 = (((x$6 * x$6) + (y$5 * y$5)) + (z$5 * z$5));
  var scalar$2 = (+Math.sqrt(p$proxy1$1));
  var x$7 = (x$6 / scalar$2);
  var y$6 = (y$5 / scalar$2);
  var z$6 = (z$5 / scalar$2);
  var x$8 = 0.0;
  var y$7 = 0.0;
  var z$7 = 0.0;
  x$8 = x$7;
  y$7 = y$6;
  z$7 = z$6;
  var x$9 = (x$8 * width);
  var y$8 = (y$7 * width);
  var z$8 = (z$7 * width);
  var x$10 = 0.0;
  var y$9 = 0.0;
  var z$9 = 0.0;
  x$10 = x$9;
  y$9 = y$8;
  z$9 = z$8;
  var x$11 = ((y$1 * z$7) - (z$1 * y$7));
  var y$10 = ((z$1 * x$8) - (x$1 * z$7));
  var z$10 = ((x$1 * y$7) - (y$1 * x$8));
  var x$12 = 0.0;
  var y$11 = 0.0;
  var z$11 = 0.0;
  x$12 = x$11;
  y$11 = y$10;
  z$11 = z$10;
  var x$13 = (-x$12);
  var y$12 = (-y$11);
  var z$12 = (-z$11);
  var x$14 = 0.0;
  var y$13 = 0.0;
  var z$13 = 0.0;
  x$14 = x$13;
  y$13 = y$12;
  z$13 = z$12;
  var x$15 = (x$14 * height);
  var y$14 = (y$13 * height);
  var z$14 = (z$13 * height);
  var x$16 = 0.0;
  var y$15 = 0.0;
  var z$15 = 0.0;
  x$16 = x$15;
  y$15 = y$14;
  z$15 = z$14;
  var scalar$3 = uvAtPivot.d;
  var x$17 = (x$10 * scalar$3);
  var y$16 = (y$9 * scalar$3);
  var z$16 = (z$9 * scalar$3);
  var x$18 = 0.0;
  var y$17 = 0.0;
  var z$17 = 0.0;
  x$18 = x$17;
  y$17 = y$16;
  z$17 = z$16;
  var x$19 = (pivot.j - x$18);
  var y$18 = (pivot.n - y$17);
  var z$18 = (pivot.l - z$17);
  var x$20 = 0.0;
  var y$19 = 0.0;
  var z$19 = 0.0;
  x$20 = x$19;
  y$19 = y$18;
  z$19 = z$18;
  var scalar$4 = uvAtPivot.b;
  var x$21 = (x$16 * scalar$4);
  var y$20 = (y$15 * scalar$4);
  var z$20 = (z$15 * scalar$4);
  var x$22 = 0.0;
  var y$21 = 0.0;
  var z$21 = 0.0;
  x$22 = x$21;
  y$21 = y$20;
  z$21 = z$20;
  var tlPos = new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$20 - x$22), (y$19 - y$21), (z$19 - z$21));
  var trPos = new $c_Ltrivalibs_graphics_math_cpu_Vec3((tlPos.j + x$10), (tlPos.n + y$9), (tlPos.l + z$9));
  var blPos = new $c_Ltrivalibs_graphics_math_cpu_Vec3((tlPos.j + x$16), (tlPos.n + y$15), (tlPos.l + z$15));
  var brPos = new $c_Ltrivalibs_graphics_math_cpu_Vec3((blPos.j + x$10), (blPos.n + y$9), (blPos.l + z$9));
  return $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bv(f.da(tlPos, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0)), f.da(blPos, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 1.0)), f.da(brPos, new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.0, 1.0)), f.da(trPos, new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.0, 0.0)));
});
$p.nH = (function(q) {
  return q[0];
});
$p.lv = (function(q) {
  return q[1];
});
$p.lB = (function(q) {
  return q[2];
});
$p.nJ = (function(q) {
  return q[3];
});
$p.gT = (function(q, evidence$1) {
  var a = evidence$1.bP(this.nH(q));
  var b = evidence$1.bP(this.lv(q));
  var c = evidence$1.bP(this.lB(q));
  var d = evidence$1.bP(this.nJ(q));
  var x = (c.j - a.j);
  var y = (c.n - a.n);
  var z = (c.l - a.l);
  var x$1 = 0.0;
  var y$1 = 0.0;
  var z$1 = 0.0;
  x$1 = x;
  y$1 = y;
  z$1 = z;
  var x$2 = (d.j - b.j);
  var y$2 = (d.n - b.n);
  var z$2 = (d.l - b.l);
  var x$3 = 0.0;
  var y$3 = 0.0;
  var z$3 = 0.0;
  x$3 = x$2;
  y$3 = y$2;
  z$3 = z$2;
  var x$4 = ((y$1 * z$3) - (z$1 * y$3));
  var y$4 = ((z$1 * x$3) - (x$1 * z$3));
  var z$4 = ((x$1 * y$3) - (y$1 * x$3));
  var x$5 = 0.0;
  var y$5 = 0.0;
  var z$5 = 0.0;
  x$5 = x$4;
  y$5 = y$4;
  z$5 = z$4;
  var p$proxy1 = (((x$5 * x$5) + (y$5 * y$5)) + (z$5 * z$5));
  var scalar = (+Math.sqrt(p$proxy1));
  return new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$5 / scalar), (y$5 / scalar), (z$5 / scalar));
});
var $d_Ltrivalibs_graphics_geometry_polygon$package$Quad$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_polygon$package$Quad$, "trivalibs.graphics.geometry.polygon$package$Quad$", ({
  cq: 1
}));
var $n_Ltrivalibs_graphics_geometry_polygon$package$Quad$;
function $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$() {
  if ((!$n_Ltrivalibs_graphics_geometry_polygon$package$Quad$)) {
    $n_Ltrivalibs_graphics_geometry_polygon$package$Quad$ = new $c_Ltrivalibs_graphics_geometry_polygon$package$Quad$();
  }
  return $n_Ltrivalibs_graphics_geometry_polygon$package$Quad$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_polygon$package$Triangle$() {
}
$p = $c_Ltrivalibs_graphics_geometry_polygon$package$Triangle$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_polygon$package$Triangle$;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_polygon$package$Triangle$() {
}
$h_Ltrivalibs_graphics_geometry_polygon$package$Triangle$.prototype = $p;
$p.l9 = (function(tri) {
  return tri[0];
});
$p.lr = (function(tri) {
  return tri[1];
});
$p.lC = (function(tri) {
  return tri[2];
});
$p.gT = (function(tri, evidence$1) {
  var pa = evidence$1.bP(this.l9(tri));
  var pb = evidence$1.bP(this.lr(tri));
  var pc = evidence$1.bP(this.lC(tri));
  var x = (pb.j - pa.j);
  var y = (pb.n - pa.n);
  var z = (pb.l - pa.l);
  var x$1 = 0.0;
  var y$1 = 0.0;
  var z$1 = 0.0;
  x$1 = x;
  y$1 = y;
  z$1 = z;
  var x$2 = (pc.j - pa.j);
  var y$2 = (pc.n - pa.n);
  var z$2 = (pc.l - pa.l);
  var x$3 = 0.0;
  var y$3 = 0.0;
  var z$3 = 0.0;
  x$3 = x$2;
  y$3 = y$2;
  z$3 = z$2;
  var x$4 = ((y$1 * z$3) - (z$1 * y$3));
  var y$4 = ((z$1 * x$3) - (x$1 * z$3));
  var z$4 = ((x$1 * y$3) - (y$1 * x$3));
  var x$5 = 0.0;
  var y$5 = 0.0;
  var z$5 = 0.0;
  x$5 = x$4;
  y$5 = y$4;
  z$5 = z$4;
  var p$proxy1 = (((x$5 * x$5) + (y$5 * y$5)) + (z$5 * z$5));
  var scalar = (+Math.sqrt(p$proxy1));
  return new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$5 / scalar), (y$5 / scalar), (z$5 / scalar));
});
var $d_Ltrivalibs_graphics_geometry_polygon$package$Triangle$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_polygon$package$Triangle$, "trivalibs.graphics.geometry.polygon$package$Triangle$", ({
  cr: 1
}));
var $n_Ltrivalibs_graphics_geometry_polygon$package$Triangle$;
function $m_Ltrivalibs_graphics_geometry_polygon$package$Triangle$() {
  if ((!$n_Ltrivalibs_graphics_geometry_polygon$package$Triangle$)) {
    $n_Ltrivalibs_graphics_geometry_polygon$package$Triangle$ = new $c_Ltrivalibs_graphics_geometry_polygon$package$Triangle$();
  }
  return $n_Ltrivalibs_graphics_geometry_polygon$package$Triangle$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_lib_args$package$() {
}
$p = $c_Ltrivalibs_graphics_lib_args$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_lib_args$package$;
/** @constructor */
function $h_Ltrivalibs_graphics_lib_args$package$() {
}
$h_Ltrivalibs_graphics_lib_args$package$.prototype = $p;
$p.kR = (function(x) {
  if ($isInt(x)) {
    var i = (x | 0);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), ("" + i));
  } else {
    return x;
  }
});
var $d_Ltrivalibs_graphics_lib_args$package$ = new $TypeData().i($c_Ltrivalibs_graphics_lib_args$package$, "trivalibs.graphics.lib.args$package$", ({
  cs: 1
}));
var $n_Ltrivalibs_graphics_lib_args$package$;
function $m_Ltrivalibs_graphics_lib_args$package$() {
  if ((!$n_Ltrivalibs_graphics_lib_args$package$)) {
    $n_Ltrivalibs_graphics_lib_args$package$ = new $c_Ltrivalibs_graphics_lib_args$package$();
  }
  return $n_Ltrivalibs_graphics_lib_args$package$;
}
function $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__perspective__D__D__D__D__O($thiz, fovY, aspect, near, far) {
  var p$proxy1 = (0.5 * fovY);
  var f = (1.0 / (+Math.tan(p$proxy1)));
  var infinite = (far === Infinity);
  var rInv = (1.0 / (near - far));
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4((f / aspect), 0.0, 0.0, 0.0, 0.0, f, 0.0, 0.0, 0.0, 0.0, (infinite ? (-1.0) : (far * rInv)), (-1.0), 0.0, 0.0, (infinite ? (-near) : ((near * far) * rInv)), 0.0);
}
function $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($thiz, m, x$2, other) {
  var a00 = m.b9;
  var a01 = m.ba;
  var a02 = m.bb;
  var a03 = m.bc;
  var a10 = m.bd;
  var a11 = m.be;
  var a12 = m.bf;
  var a13 = m.bg;
  var a20 = m.bh;
  var a21 = m.bi;
  var a22 = m.bj;
  var a23 = m.bk;
  var a30 = m.bl;
  var a31 = m.bm;
  var a32 = m.bn;
  var a33 = m.bo;
  var b00 = other.b9;
  var b01 = other.ba;
  var b02 = other.bb;
  var b03 = other.bc;
  var b10 = other.bd;
  var b11 = other.be;
  var b12 = other.bf;
  var b13 = other.bg;
  var b20 = other.bh;
  var b21 = other.bi;
  var b22 = other.bj;
  var b23 = other.bk;
  var b30 = other.bl;
  var b31 = other.bm;
  var b32 = other.bn;
  var b33 = other.bo;
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4(((((a00 * b00) + (a10 * b01)) + (a20 * b02)) + (a30 * b03)), ((((a01 * b00) + (a11 * b01)) + (a21 * b02)) + (a31 * b03)), ((((a02 * b00) + (a12 * b01)) + (a22 * b02)) + (a32 * b03)), ((((a03 * b00) + (a13 * b01)) + (a23 * b02)) + (a33 * b03)), ((((a00 * b10) + (a10 * b11)) + (a20 * b12)) + (a30 * b13)), ((((a01 * b10) + (a11 * b11)) + (a21 * b12)) + (a31 * b13)), ((((a02 * b10) + (a12 * b11)) + (a22 * b12)) + (a32 * b13)), ((((a03 * b10) + (a13 * b11)) + (a23 * b12)) + (a33 * b13)), ((((a00 * b20) + (a10 * b21)) + (a20 * b22)) + (a30 * b23)), ((((a01 * b20) + (a11 * b21)) + (a21 * b22)) + (a31 * b23)), ((((a02 * b20) + (a12 * b21)) + (a22 * b22)) + (a32 * b23)), ((((a03 * b20) + (a13 * b21)) + (a23 * b22)) + (a33 * b23)), ((((a00 * b30) + (a10 * b31)) + (a20 * b32)) + (a30 * b33)), ((((a01 * b30) + (a11 * b31)) + (a21 * b32)) + (a31 * b33)), ((((a02 * b30) + (a12 * b31)) + (a22 * b32)) + (a32 * b33)), ((((a03 * b30) + (a13 * b31)) + (a23 * b32)) + (a33 * b33)));
}
function $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__inverse__O__Ltrivalibs_graphics_math_Mat4Base__O($thiz, m, x$2) {
  var a00 = m.b9;
  var a01 = m.ba;
  var a02 = m.bb;
  var a03 = m.bc;
  var a10 = m.bd;
  var a11 = m.be;
  var a12 = m.bf;
  var a13 = m.bg;
  var a20 = m.bh;
  var a21 = m.bi;
  var a22 = m.bj;
  var a23 = m.bk;
  var a30 = m.bl;
  var a31 = m.bm;
  var a32 = m.bn;
  var a33 = m.bo;
  var b00 = ((a00 * a11) - (a01 * a10));
  var b01 = ((a00 * a12) - (a02 * a10));
  var b02 = ((a00 * a13) - (a03 * a10));
  var b03 = ((a01 * a12) - (a02 * a11));
  var b04 = ((a01 * a13) - (a03 * a11));
  var b05 = ((a02 * a13) - (a03 * a12));
  var b06 = ((a20 * a31) - (a21 * a30));
  var b07 = ((a20 * a32) - (a22 * a30));
  var b08 = ((a20 * a33) - (a23 * a30));
  var b09 = ((a21 * a32) - (a22 * a31));
  var b10 = ((a21 * a33) - (a23 * a31));
  var b11 = ((a22 * a33) - (a23 * a32));
  var det = ((((((b00 * b11) - (b01 * b10)) + (b02 * b09)) + (b03 * b08)) - (b04 * b07)) + (b05 * b06));
  var invDet = (1.0 / det);
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4(((((a11 * b11) - (a12 * b10)) + (a13 * b09)) * invDet), (((((-a01) * b11) + (a02 * b10)) - (a03 * b09)) * invDet), ((((a31 * b05) - (a32 * b04)) + (a33 * b03)) * invDet), (((((-a21) * b05) + (a22 * b04)) - (a23 * b03)) * invDet), (((((-a10) * b11) + (a12 * b08)) - (a13 * b07)) * invDet), ((((a00 * b11) - (a02 * b08)) + (a03 * b07)) * invDet), (((((-a30) * b05) + (a32 * b02)) - (a33 * b01)) * invDet), ((((a20 * b05) - (a22 * b02)) + (a23 * b01)) * invDet), ((((a10 * b10) - (a11 * b08)) + (a13 * b06)) * invDet), (((((-a00) * b10) + (a01 * b08)) - (a03 * b06)) * invDet), ((((a30 * b04) - (a31 * b02)) + (a33 * b00)) * invDet), (((((-a20) * b04) + (a21 * b02)) - (a23 * b00)) * invDet), (((((-a10) * b09) + (a11 * b07)) - (a12 * b06)) * invDet), ((((a00 * b09) - (a01 * b07)) + (a02 * b06)) * invDet), (((((-a30) * b03) + (a31 * b01)) - (a32 * b00)) * invDet), ((((a20 * b03) - (a21 * b01)) + (a22 * b00)) * invDet));
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Mat4(m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
  this.b9 = 0.0;
  this.ba = 0.0;
  this.bb = 0.0;
  this.bc = 0.0;
  this.bd = 0.0;
  this.be = 0.0;
  this.bf = 0.0;
  this.bg = 0.0;
  this.bh = 0.0;
  this.bi = 0.0;
  this.bj = 0.0;
  this.bk = 0.0;
  this.bl = 0.0;
  this.bm = 0.0;
  this.bn = 0.0;
  this.bo = 0.0;
  this.b9 = m00;
  this.ba = m01;
  this.bb = m02;
  this.bc = m03;
  this.bd = m10;
  this.be = m11;
  this.bf = m12;
  this.bg = m13;
  this.bh = m20;
  this.bi = m21;
  this.bj = m22;
  this.bk = m23;
  this.bl = m30;
  this.bm = m31;
  this.bn = m32;
  this.bo = m33;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Mat4.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Mat4;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Mat4() {
}
$h_Ltrivalibs_graphics_math_cpu_Mat4.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Mat4 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Mat4, "trivalibs.graphics.math.cpu.Mat4", ({
  cF: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Quat(x, y, z, w) {
  this.aN = 0.0;
  this.aO = 0.0;
  this.aP = 0.0;
  this.aM = 0.0;
  this.aN = x;
  this.aO = y;
  this.aP = z;
  this.aM = w;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Quat.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Quat;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Quat() {
}
$h_Ltrivalibs_graphics_math_cpu_Quat.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Quat = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Quat, "trivalibs.graphics.math.cpu.Quat", ({
  cI: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Quat$() {
}
$p = $c_Ltrivalibs_graphics_math_cpu_Quat$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Quat$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Quat$() {
}
$h_Ltrivalibs_graphics_math_cpu_Quat$.prototype = $p;
$p.mf = (function(angle) {
  var h = (0.5 * angle);
  return new $c_Ltrivalibs_graphics_math_cpu_Quat((+Math.sin(h)), 0.0, 0.0, (+Math.cos(h)));
});
$p.kt = (function(angle) {
  var h = (0.5 * angle);
  return new $c_Ltrivalibs_graphics_math_cpu_Quat(0.0, (+Math.sin(h)), 0.0, (+Math.cos(h)));
});
var $d_Ltrivalibs_graphics_math_cpu_Quat$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Quat$, "trivalibs.graphics.math.cpu.Quat$", ({
  cJ: 1
}));
var $n_Ltrivalibs_graphics_math_cpu_Quat$;
function $m_Ltrivalibs_graphics_math_cpu_Quat$() {
  if ((!$n_Ltrivalibs_graphics_math_cpu_Quat$)) {
    $n_Ltrivalibs_graphics_math_cpu_Quat$ = new $c_Ltrivalibs_graphics_math_cpu_Quat$();
  }
  return $n_Ltrivalibs_graphics_math_cpu_Quat$;
}
function $f_Ltrivalibs_graphics_math_cpu_QuatImmutableOps__quatMul__O__Ltrivalibs_graphics_math_Vec4Base__O__O($thiz, q, x$2, p) {
  return new $c_Ltrivalibs_graphics_math_cpu_Quat(((((q.aM * p.aN) + (q.aN * p.aM)) + (q.aO * p.aP)) - (q.aP * p.aO)), ((((q.aM * p.aO) - (q.aN * p.aP)) + (q.aO * p.aM)) + (q.aP * p.aN)), ((((q.aM * p.aP) + (q.aN * p.aO)) - (q.aO * p.aN)) + (q.aP * p.aM)), ((((q.aM * p.aM) - (q.aN * p.aN)) - (q.aO * p.aO)) - (q.aP * p.aP)));
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec2(x, y) {
  this.d = 0.0;
  this.b = 0.0;
  this.d = x;
  this.b = y;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec2.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec2;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec2() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec2.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec2 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec2, "trivalibs.graphics.math.cpu.Vec2", ({
  cN: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec3(x, y, z) {
  this.j = 0.0;
  this.n = 0.0;
  this.l = 0.0;
  this.j = x;
  this.n = y;
  this.l = z;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec3.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec3;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec3() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec3.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec3 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec3, "trivalibs.graphics.math.cpu.Vec3", ({
  cO: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec4(x, y, z, w) {
  this.dD = 0.0;
  this.dE = 0.0;
  this.dF = 0.0;
  this.dC = 0.0;
  this.dD = x;
  this.dE = y;
  this.dF = z;
  this.dC = w;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec4.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec4;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec4() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec4.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec4 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4, "trivalibs.graphics.math.cpu.Vec4", ({
  cP: 1
}));
function $ct_Ltrivalibs_graphics_math_gpu_Expr__T__($thiz, wgsl) {
  $thiz.a = wgsl;
  return $thiz;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_Expr() {
  this.a = null;
}
$p = $c_Ltrivalibs_graphics_math_gpu_Expr.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_Expr;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_Expr() {
}
$h_Ltrivalibs_graphics_math_gpu_Expr.prototype = $p;
$p.v = (function() {
  return this.a;
});
var $d_Ltrivalibs_graphics_math_gpu_Expr = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_Expr, "trivalibs.graphics.math.gpu.Expr", ({
  ac: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_LeftScalar$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_LeftScalar$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_LeftScalar$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_LeftScalar$() {
}
$h_Ltrivalibs_graphics_math_gpu_LeftScalar$.prototype = $p;
$p.R = (function() {
  return new $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$10$2) => {
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), _$10$2);
  })));
});
var $d_Ltrivalibs_graphics_math_gpu_LeftScalar$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_LeftScalar$, "trivalibs.graphics.math.gpu.LeftScalar$", ({
  cT: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_LeftScalar$;
function $m_Ltrivalibs_graphics_math_gpu_LeftScalar$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_LeftScalar$)) {
    $n_Ltrivalibs_graphics_math_gpu_LeftScalar$ = new $c_Ltrivalibs_graphics_math_gpu_LeftScalar$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_LeftScalar$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$() {
}
$h_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$.prototype = $p;
$p.au = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(v));
});
$p.kQ = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("vec2<f32>(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(v.d)) + ", ") + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(v.b)) + ")"));
});
$p.eh = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("vec3<f32>(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(v.j)) + ", ") + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(v.n)) + ", ") + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().y(v.l)) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$, "trivalibs.graphics.math.gpu.cpu_interop$package$", ({
  cW: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$;
function $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$)) {
    $n_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$ = new $c_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_expr$package$() {
  $n_Ltrivalibs_graphics_math_gpu_expr$package$ = this;
}
$p = $c_Ltrivalibs_graphics_math_gpu_expr$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_expr$package$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_expr$package$() {
}
$h_Ltrivalibs_graphics_math_gpu_expr$package$.prototype = $p;
$p.kK = (function(tex, uv, sampler) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("textureSample(" + tex.a) + ", ") + sampler.a) + ", ") + uv.a) + ")"));
});
$p.aZ = (function(tex, uv, sampler) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("textureSample(" + tex.a) + ", ") + sampler.a) + ", ") + uv.a) + ")"));
});
$p.fe = (function(tex, coord) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("textureLoad(" + tex.a) + ", ") + coord.a) + ", 0)"));
});
$p.lS = (function(tex, coord) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("textureLoad(" + tex.a) + ", ") + coord.a) + ", 0)"));
});
$p.no = (function(onFalse, onTrue, cond) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("select(" + onFalse.a) + ", ") + onTrue.a) + ", ") + cond.a) + ")"));
});
$p.mb = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.a) + " > ") + b.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_expr$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_expr$package$, "trivalibs.graphics.math.gpu.expr$package$", ({
  cX: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_expr$package$;
function $m_Ltrivalibs_graphics_math_gpu_expr$package$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_expr$package$)) {
    $n_Ltrivalibs_graphics_math_gpu_expr$package$ = new $c_Ltrivalibs_graphics_math_gpu_expr$package$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_expr$package$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$() {
  this.iq = null;
  this.ir = false;
  this.is = null;
  this.it = false;
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$.prototype = $p;
$p.y = (function(v) {
  var s = ("" + v);
  return (((($f_T__indexOf__I__I(s, 46) >= 0) || ($f_T__indexOf__I__I(s, 69) >= 0)) || ($f_T__indexOf__I__I(s, 101) >= 0)) ? s : (s + ".0"));
});
$p.k = (function() {
  if ((!this.ir)) {
    this.iq = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1();
    this.ir = true;
  }
  return this.iq;
});
$p.cx = (function() {
  if ((!this.it)) {
    this.is = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$6();
    this.it = true;
  }
  return this.is;
});
$p.fm = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".xz"));
});
$p.de = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".xy"));
});
$p.nT = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".zw"));
});
$p.cA = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".xyz"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$, "trivalibs.graphics.math.gpu.float_expr$package$", ({
  cY: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$;
function $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$)) {
    $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_ivec2$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_ivec2$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_ivec2$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_ivec2$() {
}
$h_Ltrivalibs_graphics_math_gpu_ivec2$.prototype = $p;
$p.cd = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("vec2<i32>(" + v.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_ivec2$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_ivec2$, "trivalibs.graphics.math.gpu.ivec2$", ({
  da: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_ivec2$;
function $m_Ltrivalibs_graphics_math_gpu_ivec2$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_ivec2$)) {
    $n_Ltrivalibs_graphics_math_gpu_ivec2$ = new $c_Ltrivalibs_graphics_math_gpu_ivec2$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_ivec2$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_vec2$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_vec2$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_vec2$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_vec2$() {
}
$h_Ltrivalibs_graphics_math_gpu_vec2$.prototype = $p;
$p.P = (function(x, y) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("vec2<f32>(" + x.a) + ", ") + y.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_vec2$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_vec2$, "trivalibs.graphics.math.gpu.vec2$", ({
  db: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_vec2$;
function $m_Ltrivalibs_graphics_math_gpu_vec2$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_vec2$)) {
    $n_Ltrivalibs_graphics_math_gpu_vec2$ = new $c_Ltrivalibs_graphics_math_gpu_vec2$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_vec2$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_vec3$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_vec3$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_vec3$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_vec3$() {
}
$h_Ltrivalibs_graphics_math_gpu_vec3$.prototype = $p;
$p.aZ = (function(x, y, z) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("vec3<f32>(" + x.a) + ", ") + y.a) + ", ") + z.a) + ")"));
});
$p.cd = (function(scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("vec3<f32>(" + scalar.a) + ")"));
});
$p.lh = (function(scalar) {
  return this.cd($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(scalar));
});
var $d_Ltrivalibs_graphics_math_gpu_vec3$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_vec3$, "trivalibs.graphics.math.gpu.vec3$", ({
  dc: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_vec3$;
function $m_Ltrivalibs_graphics_math_gpu_vec3$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_vec3$)) {
    $n_Ltrivalibs_graphics_math_gpu_vec3$ = new $c_Ltrivalibs_graphics_math_gpu_vec3$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_vec3$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_vec4$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_vec4$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_vec4$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_vec4$() {
}
$h_Ltrivalibs_graphics_math_gpu_vec4$.prototype = $p;
$p.lm = (function(x, y, z, w) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((((("vec4<f32>(" + x.a) + ", ") + y.a) + ", ") + z.a) + ", ") + w.a) + ")"));
});
$p.P = (function(xyz, w) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("vec4<f32>(" + xyz.a) + ", ") + w.a) + ")"));
});
$p.aZ = (function(xy, z, w) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("vec4<f32>(" + xy.a) + ", ") + z.a) + ", ") + w.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_vec4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_vec4$, "trivalibs.graphics.math.gpu.vec4$", ({
  dd: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_vec4$;
function $m_Ltrivalibs_graphics_math_gpu_vec4$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_vec4$)) {
    $n_Ltrivalibs_graphics_math_gpu_vec4$ = new $c_Ltrivalibs_graphics_math_gpu_vec4$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_vec4$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_BindCache(runtimePanel) {
  this.iu = null;
  this.fT = null;
  this.fW = 0;
  this.fU = 0;
  this.fV = 0;
  this.fP = null;
  this.fS = 0;
  this.fQ = 0;
  this.fR = 0;
  this.cP = null;
  this.dG = null;
  this.eE = null;
  this.iu = runtimePanel;
  this.fT = null;
  this.fW = (-1);
  this.fU = (-1);
  this.fV = (-1);
  this.fP = null;
  this.fS = (-1);
  this.fQ = (-1);
  this.fR = (-1);
  this.cP = [];
  this.dG = [];
  this.eE = null;
}
$p = $c_Ltrivalibs_graphics_painter_BindCache.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_BindCache;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_BindCache() {
}
$h_Ltrivalibs_graphics_painter_BindCache.prototype = $p;
var $d_Ltrivalibs_graphics_painter_BindCache = new $TypeData().i($c_Ltrivalibs_graphics_painter_BindCache, "trivalibs.graphics.painter.BindCache", ({
  de: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_BindPair(name, value) {
  this.o = null;
  this.o = value;
}
$p = $c_Ltrivalibs_graphics_painter_BindPair.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_BindPair;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_BindPair() {
}
$h_Ltrivalibs_graphics_painter_BindPair.prototype = $p;
var $d_Ltrivalibs_graphics_painter_BindPair = new $TypeData().i($c_Ltrivalibs_graphics_painter_BindPair, "trivalibs.graphics.painter.BindPair", ({
  df: 1
}));
function $f_Ltrivalibs_graphics_painter_Bindable__$init$__V($thiz) {
  $thiz.ea(0);
  $thiz.f6(null);
  $thiz.fi(null);
}
function $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V($thiz, idx, value) {
  while ((($thiz.cw().length | 0) <= idx)) {
    $thiz.cw().push(null);
  }
  if ((!($thiz.cw()[idx] === value))) {
    $thiz.cw()[idx] = value;
    $thiz.ea(((1 + $thiz.db()) | 0));
  }
}
function $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V($thiz, idx, pb) {
  while ((($thiz.cy().length | 0) <= idx)) {
    $thiz.cy().push(null);
  }
  var old = $thiz.cy()[idx];
  if ((old === null)) {
    var $x_1 = true;
  } else {
    var x = old.bq;
    var x$2 = pb.bq;
    var $x_1 = (!((x === null) ? (x$2 === null) : (x === x$2)));
  }
  if (((($x_1 || (old.cp !== pb.cp)) || (old.cq !== pb.cq)) || (old.cY !== pb.cY))) {
    $thiz.cy()[idx] = pb;
    $thiz.ea(((1 + $thiz.db()) | 0));
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_BlendState$() {
  this.iv = null;
  this.iw = null;
  $n_Ltrivalibs_graphics_painter_BlendState$ = this;
  new ($a_Ltrivalibs_graphics_painter_BlendState())(new ($a_Ltrivalibs_graphics_painter_BlendFn())("src-alpha", "one-minus-src-alpha"), new ($a_Ltrivalibs_graphics_painter_BlendFn())("one", "one-minus-src-alpha"));
  this.iv = new ($a_Ltrivalibs_graphics_painter_BlendState())(new ($a_Ltrivalibs_graphics_painter_BlendFn())("src-alpha", "one"), new ($a_Ltrivalibs_graphics_painter_BlendFn())("one", "one"));
  this.iw = new ($a_Ltrivalibs_graphics_painter_BlendState())(new ($a_Ltrivalibs_graphics_painter_BlendFn())("dst", "zero"), new ($a_Ltrivalibs_graphics_painter_BlendFn())("dst-alpha", "zero"));
}
$p = $c_Ltrivalibs_graphics_painter_BlendState$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_BlendState$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_BlendState$() {
}
$h_Ltrivalibs_graphics_painter_BlendState$.prototype = $p;
var $d_Ltrivalibs_graphics_painter_BlendState$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_BlendState$, "trivalibs.graphics.painter.BlendState$", ({
  dg: 1
}));
var $n_Ltrivalibs_graphics_painter_BlendState$;
function $m_Ltrivalibs_graphics_painter_BlendState$() {
  if ((!$n_Ltrivalibs_graphics_painter_BlendState$)) {
    $n_Ltrivalibs_graphics_painter_BlendState$ = new $c_Ltrivalibs_graphics_painter_BlendState$();
  }
  return $n_Ltrivalibs_graphics_painter_BlendState$;
}
function $p_Ltrivalibs_graphics_painter_CanvasSurface$__preferredFormat__T($thiz) {
  var gpu = $m_Ltrivalibs_graphics_painter_WebGPU$().ku();
  return ((gpu === (void 0)) ? "bgra8unorm" : gpu.getPreferredCanvasFormat());
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_CanvasSurface$() {
}
$p = $c_Ltrivalibs_graphics_painter_CanvasSurface$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_CanvasSurface$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_CanvasSurface$() {
}
$h_Ltrivalibs_graphics_painter_CanvasSurface$.prototype = $p;
$p.ll = (function(canvas, format) {
  return new $c_Ltrivalibs_graphics_painter_CanvasSurface(canvas, ((format === (void 0)) ? $p_Ltrivalibs_graphics_painter_CanvasSurface$__preferredFormat__T(this) : format));
});
var $d_Ltrivalibs_graphics_painter_CanvasSurface$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_CanvasSurface$, "trivalibs.graphics.painter.CanvasSurface$", ({
  dh: 1
}));
var $n_Ltrivalibs_graphics_painter_CanvasSurface$;
function $m_Ltrivalibs_graphics_painter_CanvasSurface$() {
  if ((!$n_Ltrivalibs_graphics_painter_CanvasSurface$)) {
    $n_Ltrivalibs_graphics_painter_CanvasSurface$ = new $c_Ltrivalibs_graphics_painter_CanvasSurface$();
  }
  return $n_Ltrivalibs_graphics_painter_CanvasSurface$;
}
function $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V($thiz) {
  var format = null;
  var i = 0;
  while ((i < $thiz.ci)) {
    var b = $thiz.cj[i];
    if (((format === null) && (b.c3 > 0))) {
      format = b.ck;
    }
    i = ((1 + i) | 0);
  }
  $thiz.g1 = format;
}
function $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V($thiz, index, verts, indices, widenTo32) {
  while ((($thiz.cj.length | 0) <= index)) {
    $thiz.cj.push(new $c_Ltrivalibs_graphics_painter_FormBuffers());
  }
  var b = $thiz.cj[index];
  $p_Ltrivalibs_graphics_painter_Form__uploadVertices__Ltrivalibs_graphics_painter_FormBuffers__Ltrivalibs_graphics_buffers_VertexArray__V($thiz, b, verts);
  if ((indices !== null)) {
    $p_Ltrivalibs_graphics_painter_Form__uploadIndices__Ltrivalibs_graphics_painter_FormBuffers__sjs_js_typedarray_TypedArray__Z__V($thiz, b, indices, widenTo32);
  } else {
    b.c3 = 0;
    b.dI = 0;
  }
}
function $p_Ltrivalibs_graphics_painter_Form__uploadVertices__Ltrivalibs_graphics_painter_FormBuffers__Ltrivalibs_graphics_buffers_VertexArray__V($thiz, b, verts) {
  var data = verts.ig.buffer;
  var size = (data.byteLength | 0);
  var p = ((-4) & ((3 + size) | 0));
  var padded = ((p < 4) ? 4 : p);
  if (((b.c4 === null) || (b.g4 < padded))) {
    if ((b.c4 !== null)) {
      b.c4.destroy();
    }
    b.c4 = $thiz.dH.f.createBuffer(({
      "size": padded,
      "usage": 40
    }));
    b.g4 = padded;
  }
  $thiz.dH.aj.writeBuffer(b.c4, 0.0, $p_Ltrivalibs_graphics_painter_Form__alignedData__sjs_js_typedarray_ArrayBuffer__sjs_js_typedarray_ArrayBuffer($thiz, data));
  b.eG = size;
  b.cQ = verts.ih;
}
function $p_Ltrivalibs_graphics_painter_Form__uploadIndices__Ltrivalibs_graphics_painter_FormBuffers__sjs_js_typedarray_TypedArray__Z__V($thiz, b, raw, widenTo32) {
  var count = 0;
  if (((!(!(raw instanceof Uint16Array))) && widenTo32)) {
    var u32 = new Uint32Array((raw.length | 0));
    var i = 0;
    while ((i < (raw.length | 0))) {
      u32[i] = (raw[i] | 0);
      i = ((1 + i) | 0);
    }
    count = (u32.length | 0);
    b.ck = "uint32";
    var data = u32.buffer;
  } else if ((!(!(raw instanceof Uint16Array)))) {
    count = (raw.length | 0);
    b.ck = "uint16";
    var data = raw.buffer;
  } else {
    count = (raw.length | 0);
    b.ck = "uint32";
    var data = raw.buffer;
  }
  var size = (data.byteLength | 0);
  var p = ((-4) & ((3 + size) | 0));
  var padded = ((p < 4) ? 4 : p);
  if (((b.c2 === null) || (b.g3 < padded))) {
    if ((b.c2 !== null)) {
      b.c2.destroy();
    }
    b.c2 = $thiz.dH.f.createBuffer(({
      "size": padded,
      "usage": 24
    }));
    b.g3 = padded;
  }
  $thiz.dH.aj.writeBuffer(b.c2, 0.0, $p_Ltrivalibs_graphics_painter_Form__alignedData__sjs_js_typedarray_ArrayBuffer__sjs_js_typedarray_ArrayBuffer($thiz, data));
  b.dI = size;
  b.c3 = count;
}
function $p_Ltrivalibs_graphics_painter_Form__alignedData__sjs_js_typedarray_ArrayBuffer__sjs_js_typedarray_ArrayBuffer($thiz, data) {
  var size = (data.byteLength | 0);
  if (((3 & size) === 0)) {
    return data;
  } else {
    var $x_1 = ArrayBuffer;
    var p = ((-4) & ((3 + size) | 0));
    var out = new $x_1(((p < 4) ? 4 : p));
    new Uint8Array(out).set(new Uint8Array(data));
    return out;
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Form(painter, layout) {
  this.dH = null;
  this.ix = null;
  this.cj = null;
  this.ci = 0;
  this.g2 = null;
  this.g0 = null;
  this.g1 = null;
  this.dH = painter;
  this.ix = layout;
  this.cj = [];
  this.ci = 0;
  this.g2 = "triangle-list";
  this.g0 = "ccw";
  this.g1 = null;
}
$p = $c_Ltrivalibs_graphics_painter_Form.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Form;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Form() {
}
$h_Ltrivalibs_graphics_painter_Form.prototype = $p;
$p.np = (function(geometry, vertices, geometries, verticesAll, topology, frontFace) {
  if ((topology !== (void 0))) {
    this.g2 = topology;
  }
  if ((frontFace !== (void 0))) {
    this.g0 = frontFace;
  }
  if ((geometry !== (void 0))) {
    $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, 0, geometry.fO, geometry.ez, false);
    this.ci = 1;
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((vertices !== (void 0))) {
    $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, 0, vertices, null, false);
    this.ci = 1;
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((geometries !== (void 0))) {
    var use32 = false;
    var i = 0;
    while ((i < (geometries.length | 0))) {
      var idx = geometries[i].ez;
      if (((idx !== null) && (!(!(idx instanceof Uint32Array))))) {
        use32 = true;
      }
      i = ((1 + i) | 0);
    }
    i = 0;
    while ((i < (geometries.length | 0))) {
      var geo = geometries[i];
      $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, i, geo.fO, geo.ez, use32);
      i = ((1 + i) | 0);
    }
    this.ci = (geometries.length | 0);
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((verticesAll !== (void 0))) {
    var i$1 = 0;
    while ((i$1 < (verticesAll.length | 0))) {
      $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, i$1, verticesAll[i$1], null, false);
      i$1 = ((1 + i$1) | 0);
    }
    this.ci = (verticesAll.length | 0);
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Form = new $TypeData().i($c_Ltrivalibs_graphics_painter_Form, "trivalibs.graphics.painter.Form", ({
  di: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_FormBuffers() {
  this.c4 = null;
  this.g4 = 0;
  this.eG = 0;
  this.cQ = 0;
  this.c2 = null;
  this.g3 = 0;
  this.dI = 0;
  this.c3 = 0;
  this.ck = null;
  this.c4 = null;
  this.g4 = 0;
  this.eG = 0;
  this.cQ = 0;
  this.c2 = null;
  this.g3 = 0;
  this.dI = 0;
  this.c3 = 0;
  this.ck = "uint16";
}
$p = $c_Ltrivalibs_graphics_painter_FormBuffers.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_FormBuffers;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_FormBuffers() {
}
$h_Ltrivalibs_graphics_painter_FormBuffers.prototype = $p;
var $d_Ltrivalibs_graphics_painter_FormBuffers = new $TypeData().i($c_Ltrivalibs_graphics_painter_FormBuffers, "trivalibs.graphics.painter.FormBuffers", ({
  dj: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter) {
  this.iD = null;
  this.iC = null;
  this.c6 = null;
  this.iD = shade;
  this.iC = painter;
  this.c6 = [];
}
$p = $c_Ltrivalibs_graphics_painter_InstanceList.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_InstanceList;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_InstanceList() {
}
$h_Ltrivalibs_graphics_painter_InstanceList.prototype = $p;
$p.J = (function() {
  return (this.c6.length | 0);
});
$p.la = (function() {
  var inst = new $c_Ltrivalibs_graphics_painter_Instance(this.iD, this.iC);
  this.c6.push(inst);
  return (((this.c6.length | 0) - 1) | 0);
});
var $d_Ltrivalibs_graphics_painter_InstanceList = new $TypeData().i($c_Ltrivalibs_graphics_painter_InstanceList, "trivalibs.graphics.painter.InstanceList", ({
  dl: 1
}));
function $p_Ltrivalibs_graphics_painter_Painter__fireResize__D__D__V($thiz, w, h) {
  var k = 0;
  while ((k < ($thiz.eL.length | 0))) {
    $thiz.eL[k].da(w, h);
    k = ((1 + k) | 0);
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade($thiz, attribs, vertBuiltinIn, varyings, fragOut, uniforms, panels, vertWgsl, fragWgsl, helperFns) {
  var id = $thiz.cl;
  $thiz.cl = ((1 + $thiz.cl) | 0);
  var groups = (((uniforms.E.length | 0) === 0) ? [] : [uniforms]);
  var baseWgsl = $m_Ltrivalibs_graphics_shader_schemaGen$().ns(attribs, vertBuiltinIn, varyings, $m_Ltrivalibs_graphics_shader_SchemaFields$().jm, $m_Ltrivalibs_graphics_shader_SchemaFields$().jk, fragOut, groups, helperFns, vertWgsl, fragWgsl);
  var panelDecls = $m_Ltrivalibs_graphics_shader_schemaGen$().mY(panels);
  var wgsl = ((panelDecls === "") ? baseWgsl : ((baseWgsl + "\n\n") + panelDecls));
  if ($thiz.iZ) {
    console.log(wgsl);
  }
  var module = $thiz.f.createShaderModule(({
    "code": wgsl
  }));
  var panelBgl = $m_Ltrivalibs_graphics_shader_schemaGen$().mX($thiz.f, panels);
  var valueBgl = (((uniforms.E.length | 0) === 0) ? null : $m_Ltrivalibs_graphics_shader_schemaGen$().lu($thiz.f, groups)[0]);
  var bgls = ((valueBgl === null) ? $p_Ltrivalibs_graphics_painter_Painter__uniformlessLayouts__Ltrivalibs_graphics_painter_GPUBindGroupLayout__sjs_js_Array($thiz, panelBgl) : ((panelBgl !== null) ? [valueBgl, panelBgl] : [valueBgl]));
  return new $c_Ltrivalibs_graphics_painter_Shade(id, module, attribs, valueBgl, panelBgl, $m_Ltrivalibs_graphics_shader_layouts$().lM($thiz.f, bgls), $m_Ltrivalibs_graphics_shader_schemaGen$().ky(uniforms), $m_Ltrivalibs_graphics_shader_schemaGen$().ky(panels));
}
function $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape($thiz, form, shade, cullMode, blendState) {
  return new $c_Ltrivalibs_graphics_painter_Shape($thiz, form, shade).nr(cullMode, blendState);
}
function $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V($thiz, panel) {
  if (panel.eQ) {
    throw new $c_sjs_js_JavaScriptException(Error("Painter.paint: the panel is frozen")).x;
  }
  panel.gL($doubleToInt($thiz.kZ()), $doubleToInt($thiz.kx()));
  if (panel.gY()) {
    return (void 0);
  }
  $thiz.kJ(panel);
}
function $p_Ltrivalibs_graphics_painter_Painter__renderShapeOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Shape__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_Panel__V($thiz, pass, shape, depthTest, multisample, formats, panel) {
  var fmts = ((formats !== null) ? formats : $thiz.gb);
  var blendState$1 = shape.gf;
  var topology$1 = shape.d0.g2;
  var cullMode$1 = shape.gg;
  var frontFace$1 = shape.d0.g0;
  var indexFormat$1 = shape.d0.g1;
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_VertexLayout__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, shape.gj, blendState$1, fmts, depthTest, multisample, topology$1, cullMode$1, frontFace$1, indexFormat$1, false, shape.d0.ix);
  pass.setPipeline(pipeline);
  var form = shape.d0;
  var bufferCount = form.ci;
  var instanceCount = shape.gh.J();
  var runtimePanel = $p_Ltrivalibs_graphics_painter_Painter__runtimePanelOf__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Panel($thiz, panel);
  if ((instanceCount === 0)) {
    $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, shape, null, runtimePanel, null);
    var b = 0;
    while ((b < bufferCount)) {
      var buf = form.cj[b];
      if ((buf.cQ > 0)) {
        pass.setVertexBuffer(0, buf.c4, 0.0, buf.eG);
        if ((buf.c3 > 0)) {
          pass.setIndexBuffer(buf.c2, buf.ck, 0.0, buf.dI);
          pass.drawIndexed(buf.c3);
        } else {
          pass.draw(buf.cQ);
        }
      }
      b = ((1 + b) | 0);
    }
  } else {
    var i = 0;
    while ((i < instanceCount)) {
      $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, shape, shape.gh.c6[i], runtimePanel, null);
      var b$2 = 0;
      while ((b$2 < bufferCount)) {
        var buf$2 = form.cj[b$2];
        if ((buf$2.cQ > 0)) {
          pass.setVertexBuffer(0, buf$2.c4, 0.0, buf$2.eG);
          if ((buf$2.c3 > 0)) {
            pass.setIndexBuffer(buf$2.c2, buf$2.ck, 0.0, buf$2.dI);
            pass.drawIndexed(buf$2.c3);
          } else {
            pass.draw(buf$2.cQ);
          }
        }
        b$2 = ((1 + b$2) | 0);
      }
      i = ((1 + i) | 0);
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__renderLayerOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Layer__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_Panel__V($thiz, pass, layer, depthTest, multisample, formats, srcView, panel) {
  var fmts = ((formats !== null) ? formats : $thiz.gb);
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_VertexLayout__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, layer.dM, layer.g6, fmts, depthTest, multisample, "triangle-list", "none", "ccw", null, false, null);
  pass.setPipeline(pipeline);
  var instanceCount = layer.dK.J();
  var runtimePanel = $p_Ltrivalibs_graphics_painter_Painter__runtimePanelOf__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Panel($thiz, panel);
  if ((instanceCount === 0)) {
    $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, layer, null, runtimePanel, srcView);
    pass.draw(3);
  } else {
    var i = 0;
    while ((i < instanceCount)) {
      $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, layer, layer.dK.c6[i], runtimePanel, srcView);
      pass.draw(3);
      i = ((1 + i) | 0);
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__runtimePanelOf__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Panel($thiz, panel) {
  return (((panel !== null) && (panel.dT > 0)) ? panel : null);
}
function $p_Ltrivalibs_graphics_painter_Painter__resolveValueSlot__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__O($thiz, shade, i, bindings, inst, runtime) {
  var fromInst = (((inst !== null) && (i < (inst.c5.length | 0))) ? inst.c5[i] : null);
  if ((fromInst !== null)) {
    return fromInst;
  } else {
    var own = ((i < (bindings.length | 0)) ? bindings[i] : null);
    if ((own !== null)) {
      return own;
    } else {
      if ((runtime !== null)) {
        var key$proxy5 = shade.eX[i];
        var $x_1 = (!(!(!(!runtime.hasOwnProperty(key$proxy5)))));
      } else {
        var $x_1 = false;
      }
      if ($x_1) {
        var key$proxy6 = shade.eX[i];
        return runtime[key$proxy6];
      } else {
        return null;
      }
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__boundPanelSlot__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_PanelBinding($thiz, k, panelBindings, inst) {
  var fromInst = (((inst !== null) && (k < (inst.dJ.length | 0))) ? inst.dJ[k] : null);
  return ((fromInst !== null) ? fromInst : ((k < (panelBindings.length | 0)) ? panelBindings[k] : null));
}
function $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, pb) {
  return (pb.cY ? pb.bq.lR() : ((pb.cq < 0) ? pb.bq.D[pb.cp].gl : pb.bq.D[pb.cp].ak[pb.cq]));
}
function $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, x, inst, runtimePanel, srcView) {
  var shade = x.gX();
  var owner = ((inst !== null) ? inst : x);
  var c = $p_Ltrivalibs_graphics_painter_Painter__bindCacheOf__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_BindCache($thiz, owner, runtimePanel);
  var ownVersion = owner.db();
  var parentVersion = ((inst !== null) ? x.db() : 0);
  var runtime = ((runtimePanel !== null) ? runtimePanel.eT : null);
  var runtimeVersion = ((runtimePanel !== null) ? runtimePanel.dT : 0);
  if ((((c.fW !== ownVersion) || (c.fU !== parentVersion)) || (c.fV !== runtimeVersion))) {
    c.fT = $p_Ltrivalibs_graphics_painter_Painter__buildValueBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.cw(), inst, runtime);
    c.fW = ownVersion;
    c.fU = parentVersion;
    c.fV = runtimeVersion;
  }
  var vg = c.fT;
  if ((vg !== null)) {
    pass.setBindGroup(0, vg);
  } else if ((shade.dW !== null)) {
    pass.setBindGroup(0, $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroup__Ltrivalibs_graphics_painter_GPUBindGroup($thiz));
  }
  if (((((c.fS !== ownVersion) || (c.fQ !== parentVersion)) || (c.fR !== runtimeVersion)) || (!$p_Ltrivalibs_graphics_painter_Painter__panelViewsCurrent__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUTextureView__Z($thiz, c, srcView)))) {
    c.fP = $p_Ltrivalibs_graphics_painter_Painter__buildPanelBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.cy(), inst, runtime, srcView, c);
    c.fS = ownVersion;
    c.fQ = parentVersion;
    c.fR = runtimeVersion;
  }
  var pg = c.fP;
  if ((pg !== null)) {
    pass.setBindGroup(1, pg);
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__bindCacheOf__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_BindCache($thiz, owner, runtimePanel) {
  if ((runtimePanel === null)) {
    if ((owner.f5() === null)) {
      owner.f6(new $c_Ltrivalibs_graphics_painter_BindCache(null));
    }
    return owner.f5();
  } else {
    if ((owner.fh() === null)) {
      owner.fi([]);
    }
    var x$proxy13 = owner.fh();
    var found = null;
    var i = 0;
    while (((found === null) && (i < (x$proxy13.length | 0)))) {
      if ((x$proxy13[i].iu === runtimePanel)) {
        found = x$proxy13[i];
      }
      i = ((1 + i) | 0);
    }
    if ((found !== null)) {
      return found;
    } else {
      var c = new $c_Ltrivalibs_graphics_painter_BindCache(runtimePanel);
      x$proxy13.push(c);
      return c;
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__panelViewsCurrent__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUTextureView__Z($thiz, c, srcView) {
  var builtSrc = c.eE;
  var current = ((builtSrc === null) || (builtSrc === srcView));
  var k = 0;
  while ((current && (k < (c.cP.length | 0)))) {
    var p = c.cP[k];
    if (((p !== null) && (p.dO !== (c.dG[k] | 0)))) {
      current = false;
    }
    k = ((1 + k) | 0);
  }
  return current;
}
function $p_Ltrivalibs_graphics_painter_Painter__buildValueBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, bindings, inst, runtime) {
  if ((shade.ge === null)) {
    return null;
  } else {
    var names = shade.eX;
    var entries = [];
    var i = 0;
    while ((i < (names.length | 0))) {
      var b = $p_Ltrivalibs_graphics_painter_Painter__resolveValueSlot__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__O($thiz, shade, i, bindings, inst, runtime);
      if ((b === null)) {
        var message$proxy2 = $p_Ltrivalibs_graphics_painter_Painter__missingBindingMessage__T__T($thiz, names[i]);
        throw new $c_sjs_js_JavaScriptException(Error(message$proxy2)).x;
      }
      entries.push($p_Ltrivalibs_graphics_painter_Painter__bindingEntry__I__O__sjs_js_Dynamic($thiz, i, b));
      i = ((1 + i) | 0);
    }
    var $x_1 = $thiz.f;
    var _2 = shade.ge;
    return $x_1.createBindGroup(({
      "layout": _2,
      "entries": entries
    }));
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__buildPanelBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, panelBindings, inst, runtime, srcView, cache) {
  if ((shade.dW === null)) {
    return null;
  } else {
    var names = shade.gd;
    cache.cP.length = (names.length | 0);
    cache.dG.length = (names.length | 0);
    cache.eE = null;
    var entries = [];
    var k = 0;
    while ((k < (names.length | 0))) {
      var sampled = null;
      var view = null;
      var pb = $p_Ltrivalibs_graphics_painter_Painter__boundPanelSlot__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_PanelBinding($thiz, k, panelBindings, inst);
      if ((pb !== null)) {
        sampled = pb.bq;
        view = $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, pb);
      } else {
        if ((runtime !== null)) {
          var key$proxy7 = names[k];
          var $x_1 = (!(!(!(!runtime.hasOwnProperty(key$proxy7)))));
        } else {
          var $x_1 = false;
        }
        if ($x_1) {
          var key$proxy8 = names[k];
          var value = runtime[key$proxy8];
          if ((value instanceof $c_Ltrivalibs_graphics_painter_PanelBinding)) {
            sampled = value.bq;
            view = $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, value);
          } else {
            sampled = value;
            view = value.D[0].gl;
          }
        } else if ((k === 0)) {
          view = srcView;
        }
      }
      if ((view === null)) {
        var message$proxy3 = $p_Ltrivalibs_graphics_painter_Painter__missingBindingMessage__T__T($thiz, names[k]);
        throw new $c_sjs_js_JavaScriptException(Error(message$proxy3)).x;
      }
      if ((sampled !== null)) {
        cache.cP[k] = sampled;
        cache.dG[k] = sampled.dO;
      } else {
        cache.cP[k] = null;
        cache.dG[k] = 0;
        cache.eE = view;
      }
      var value$1 = k;
      var _2 = view;
      entries.push(({
        "binding": value$1,
        "resource": _2
      }));
      k = ((1 + k) | 0);
    }
    var $x_2 = $thiz.f;
    var _2$1 = shade.dW;
    return $x_2.createBindGroup(({
      "layout": _2$1,
      "entries": entries
    }));
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__missingBindingMessage__T__T($thiz, name) {
  return (("Painter: '" + name) + "' is not bound. Bind it on the shape or layer, its instance, or the panel.");
}
function $p_Ltrivalibs_graphics_painter_Painter__bindingEntry__I__O__sjs_js_Dynamic($thiz, i, b) {
  if ((b instanceof $c_Ltrivalibs_graphics_buffers_BufferBinding)) {
    var _2 = b.fN;
    var _2$1 = ({
      "buffer": _2
    });
    return ({
      "binding": i,
      "resource": _2$1
    });
  } else {
    return ({
      "binding": i,
      "resource": b
    });
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__blendKeyStr__Ltrivalibs_graphics_painter_BlendState__T($thiz, bs) {
  if ((bs === null)) {
    return "n";
  } else {
    var c = bs.color;
    var a = bs.alpha;
    return ((((((((((c.srcFactor + ".") + c.dstFactor) + ".") + c.operation) + "|") + a.srcFactor) + ".") + a.dstFactor) + ".") + a.operation);
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_VertexLayout__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, shade, blendState, formats, depthTest, multisample, topology, cullMode, frontFace, indexFormat, depthAlways, vertexLayout) {
  var stripIndexFormat = (((indexFormat !== null) && ((topology === "triangle-strip") || (topology === "line-strip"))) ? indexFormat : null);
  var stripKey = ((stripIndexFormat === null) ? "" : ((stripIndexFormat === "uint32") ? "4" : "2"));
  var depthKey = ((!depthTest) ? "n" : (depthAlways ? "a" : "l"));
  var layoutId = ((vertexLayout === null) ? (-1) : vertexLayout.je);
  var key = (((((((((((((((((shade.j7 + "|") + layoutId) + "|") + $p_Ltrivalibs_graphics_painter_Painter__blendKeyStr__Ltrivalibs_graphics_painter_BlendState__T($thiz, blendState)) + "|") + formats.join(",")) + "|") + depthKey) + "|") + multisample) + "|") + topology) + "|") + cullMode) + "|") + frontFace) + stripKey);
  var cached = $thiz.ga[key];
  if ((cached !== (void 0))) {
    return cached;
  } else {
    var targets = [];
    var ti = 0;
    while ((ti < (formats.length | 0))) {
      if ((blendState === null)) {
        var f$proxy8 = formats[ti];
        var target = ({
          "format": f$proxy8
        });
      } else {
        var f$proxy9 = formats[ti];
        var target = ({
          "format": f$proxy9,
          "blend": blendState
        });
      }
      targets.push(target);
      ti = ((1 + ti) | 0);
    }
    if ((vertexLayout !== null)) {
      var _2 = shade.eW;
      var _2$1 = [$m_Ltrivalibs_graphics_shader_schemaGen$().nO(shade.j6, vertexLayout.jd)];
      var vertexDescriptor = ({
        "module": _2,
        "entryPoint": "vs_main",
        "buffers": _2$1
      });
    } else {
      var _2$2 = shade.eW;
      var vertexDescriptor = ({
        "module": _2$2,
        "entryPoint": "vs_main"
      });
    }
    var _2$3 = shade.j8;
    var _2$4 = shade.eW;
    var _2$5 = ({
      "module": _2$4,
      "entryPoint": "fs_main",
      "targets": targets
    });
    var _2$6 = ({
      "topology": topology,
      "cullMode": cullMode,
      "frontFace": frontFace
    });
    var desc = ({
      "layout": _2$3,
      "vertex": vertexDescriptor,
      "fragment": _2$5,
      "primitive": _2$6
    });
    if ((stripIndexFormat !== null)) {
      desc.primitive.stripIndexFormat = stripIndexFormat;
    }
    if (depthTest) {
      var value = (!depthAlways);
      var _2$7 = (depthAlways ? "always" : "less");
      desc.depthStencil = ({
        "format": "depth24plus",
        "depthWriteEnabled": value,
        "depthCompare": _2$7
      });
    }
    if (multisample) {
      desc.multisample = ({
        "count": 4
      });
    }
    var p = $thiz.f.createRenderPipeline(desc);
    $thiz.ga[key] = p;
    return p;
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.j3)) {
    $thiz.j2 = $thiz.nm("linear", "linear", "linear", "clamp-to-edge", (void 0), (void 0), 1);
    $thiz.j3 = true;
  }
  return $thiz.j2;
}
function $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.iW)) {
    var $x_2 = $thiz.f;
    var _2 = [];
    var $x_1 = $x_2.createBindGroupLayout(({
      "entries": _2
    }));
    $thiz.iV = $x_1;
    $thiz.iW = true;
  }
  return $thiz.iV;
}
function $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroup__Ltrivalibs_graphics_painter_GPUBindGroup($thiz) {
  if ((!$thiz.iX)) {
    var $x_2 = $thiz.f;
    var _2 = $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
    var _2$1 = [];
    var $x_1 = $x_2.createBindGroup(({
      "layout": _2,
      "entries": _2$1
    }));
    $thiz.iU = $x_1;
    $thiz.iX = true;
  }
  return $thiz.iU;
}
function $p_Ltrivalibs_graphics_painter_Painter__uniformlessLayouts__Ltrivalibs_graphics_painter_GPUBindGroupLayout__sjs_js_Array($thiz, panelBgl) {
  return ((panelBgl !== null) ? [$p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz), panelBgl] : []);
}
function $p_Ltrivalibs_graphics_painter_Painter__blitSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.iP)) {
    $thiz.iO = $thiz.f.createSampler(({
      "magFilter": "nearest",
      "minFilter": "nearest"
    }));
    $thiz.iP = true;
  }
  return $thiz.iO;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.iJ)) {
    var $x_2 = $thiz.f;
    var _2 = ({});
    var _2$1 = ({});
    var _2$2 = [({
      "binding": 0,
      "visibility": 2,
      "texture": _2
    }), ({
      "binding": 1,
      "visibility": 2,
      "sampler": _2$1
    })];
    var $x_1 = $x_2.createBindGroupLayout(({
      "entries": _2$2
    }));
    $thiz.iI = $x_1;
    $thiz.iJ = true;
  }
  return $thiz.iI;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitModule__Ltrivalibs_graphics_painter_GPUShaderModule($thiz) {
  if ((!$thiz.iL)) {
    $thiz.iK = $thiz.f.createShaderModule(({
      "code": "\nstruct VsOut {\n  @builtin(position) pos: vec4f,\n  @location(0) uv: vec2f,\n}\n\n@vertex\nfn vs_main(@builtin(vertex_index) vi: u32) -> VsOut {\n  let x = f32((vi << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(vi & 2u) * 2.0 - 1.0;\n  var out: VsOut;\n  out.pos = vec4f(x, y, 0.0, 1.0);\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  return out;\n}\n\n@group(0) @binding(0) var blit_texture: texture_2d<f32>;\n@group(0) @binding(1) var blit_sampler: sampler;\n\n@fragment\nfn fs_main(in: VsOut) -> @location(0) vec4f {\n  return textureSample(blit_texture, blit_sampler, in.uv);\n}\n"
    }));
    $thiz.iL = true;
  }
  return $thiz.iK;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitPipelineLayout__Ltrivalibs_graphics_painter_GPUPipelineLayout($thiz) {
  if ((!$thiz.iN)) {
    var $x_2 = $thiz.f;
    var _2 = [$p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz)];
    var $x_1 = $x_2.createPipelineLayout(({
      "bindGroupLayouts": _2
    }));
    $thiz.iM = $x_1;
    $thiz.iN = true;
  }
  return $thiz.iM;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, format) {
  var cached = $thiz.g7[format];
  if ((cached !== (void 0))) {
    return cached;
  } else {
    var $x_1 = $thiz.f;
    var _2 = $p_Ltrivalibs_graphics_painter_Painter__blitPipelineLayout__Ltrivalibs_graphics_painter_GPUPipelineLayout($thiz);
    var _2$1 = $p_Ltrivalibs_graphics_painter_Painter__blitModule__Ltrivalibs_graphics_painter_GPUShaderModule($thiz);
    var _2$2 = ({
      "module": _2$1,
      "entryPoint": "vs_main"
    });
    var _2$3 = $p_Ltrivalibs_graphics_painter_Painter__blitModule__Ltrivalibs_graphics_painter_GPUShaderModule($thiz);
    var _2$4 = [({
      "format": format
    })];
    var _2$5 = ({
      "module": _2$3,
      "entryPoint": "fs_main",
      "targets": _2$4
    });
    var _2$6 = ({
      "topology": "triangle-list"
    });
    var p = $x_1.createRenderPipeline(({
      "layout": _2,
      "vertex": _2$2,
      "fragment": _2$5,
      "primitive": _2$6
    }));
    $thiz.g7[format] = p;
    return p;
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__sourceShade__Ltrivalibs_graphics_painter_Shade($thiz) {
  if ((!$thiz.j5)) {
    var id = $thiz.cl;
    $thiz.cl = ((1 + $thiz.cl) | 0);
    $thiz.j4 = new $c_Ltrivalibs_graphics_painter_Shade(id, $p_Ltrivalibs_graphics_painter_Painter__blitModule__Ltrivalibs_graphics_painter_GPUShaderModule($thiz), $m_Ltrivalibs_graphics_shader_SchemaFields$().az, null, null, $p_Ltrivalibs_graphics_painter_Painter__blitPipelineLayout__Ltrivalibs_graphics_painter_GPUPipelineLayout($thiz), ({}), ({}));
    $thiz.j5 = true;
  }
  return $thiz.j4;
}
function $p_Ltrivalibs_graphics_painter_Painter__drawSource__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Panel__Z__sjs_js_Array__V($thiz, pass, panel, multisample, formats) {
  var group = panel.eV;
  if ((group === null)) {
    if (((panel.co === "rgba32float") && (!(!(!$thiz.f.features.has("float32-filterable")))))) {
      throw new $c_sjs_js_JavaScriptException(Error("Panel: drawing an rgba32float source needs the device feature 'float32-filterable'. Pass requiredFeatures = Arr(\"float32-filterable\") to Painter.init, use rgba16float, or keep the panel on the direct path (source size and format, no shapes or layers).")).x;
    }
    var $x_1 = $thiz.f;
    var _2 = $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
    var x$proxy14 = panel.dV;
    var _2$1 = $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz);
    var _2$2 = [({
      "binding": 0,
      "resource": x$proxy14
    }), ({
      "binding": 1,
      "resource": _2$1
    })];
    group = $x_1.createBindGroup(({
      "layout": _2,
      "entries": _2$2
    }));
    panel.eV = group;
  }
  pass.setPipeline($p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_VertexLayout__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, $p_Ltrivalibs_graphics_painter_Painter__sourceShade__Ltrivalibs_graphics_painter_Shade($thiz), panel.eU, formats, panel.c9, multisample, "triangle-list", "none", "ccw", null, true, null));
  pass.setBindGroup(0, group);
  pass.draw(3);
}
function $p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.iR)) {
    var $x_2 = $thiz.f;
    var _2 = ({
      "sampleType": "depth",
      "multisampled": true
    });
    var _2$1 = [({
      "binding": 0,
      "visibility": 2,
      "texture": _2
    })];
    var $x_1 = $x_2.createBindGroupLayout(({
      "entries": _2$1
    }));
    $thiz.iQ = $x_1;
    $thiz.iR = true;
  }
  return $thiz.iQ;
}
function $p_Ltrivalibs_graphics_painter_Painter__depthResolvePipeline__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz) {
  if ((!$thiz.iT)) {
    var module = $thiz.f.createShaderModule(({
      "code": "\n@group(0) @binding(0) var ms_depth: texture_depth_multisampled_2d;\n\n@vertex\nfn vs_main(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4f {\n  let x = f32((vi << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(vi & 2u) * 2.0 - 1.0;\n  return vec4f(x, y, 0.0, 1.0);\n}\n\n@fragment\nfn fs_main(@builtin(position) pos: vec4f) -> @builtin(frag_depth) f32 {\n  return textureLoad(ms_depth, vec2i(pos.xy), 0);\n}\n"
    }));
    var $x_1 = $thiz.f;
    var _2 = [$p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz)];
    var pl = $x_1.createPipelineLayout(({
      "bindGroupLayouts": _2
    }));
    var $x_3 = $thiz.f;
    var _2$1 = ({
      "module": module,
      "entryPoint": "vs_main"
    });
    var _2$2 = [];
    var _2$3 = ({
      "module": module,
      "entryPoint": "fs_main",
      "targets": _2$2
    });
    var _2$4 = ({
      "topology": "triangle-list"
    });
    var _2$5 = ({
      "format": "depth24plus",
      "depthWriteEnabled": true,
      "depthCompare": "always"
    });
    var $x_2 = $x_3.createRenderPipeline(({
      "layout": pl,
      "vertex": _2$1,
      "fragment": _2$3,
      "primitive": _2$4,
      "depthStencil": _2$5
    }));
    $thiz.iS = $x_2;
    $thiz.iT = true;
  }
  return $thiz.iS;
}
function $p_Ltrivalibs_graphics_painter_Painter__resolvePanelDepth__Ltrivalibs_graphics_painter_Panel__V($thiz, panel) {
  var encoder = $thiz.f.createCommandEncoder();
  var _2 = [];
  var _2$1 = panel.nj();
  var _2$2 = ({
    "view": _2$1,
    "depthLoadOp": "clear",
    "depthStoreOp": "store",
    "depthClearValue": 1.0
  });
  var pass = encoder.beginRenderPass(({
    "colorAttachments": _2,
    "depthStencilAttachment": _2$2
  }));
  var $x_1 = $thiz.f;
  var _2$3 = $p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
  var _2$4 = panel.ki();
  var _2$5 = [({
    "binding": 0,
    "resource": _2$4
  })];
  var bindGroup = $x_1.createBindGroup(({
    "layout": _2$3,
    "entries": _2$5
  }));
  pass.setPipeline($p_Ltrivalibs_graphics_painter_Painter__depthResolvePipeline__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz));
  pass.setBindGroup(0, bindGroup);
  pass.draw(3);
  pass.end();
  $thiz.aj.submit([encoder.finish()]);
}
function $p_Ltrivalibs_graphics_painter_Painter__mipBlitSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.j1)) {
    $thiz.j0 = $thiz.f.createSampler(({
      "magFilter": "linear",
      "minFilter": "linear"
    }));
    $thiz.j1 = true;
  }
  return $thiz.j0;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Painter(device, surface, adapter, gpu) {
  this.f = null;
  this.c8 = null;
  this.iH = null;
  this.iY = null;
  this.aj = null;
  this.eK = null;
  this.iZ = false;
  this.cl = 0;
  this.eJ = 0;
  this.eL = null;
  this.g9 = 0;
  this.g8 = 0;
  this.ga = null;
  this.gc = null;
  this.gb = null;
  this.g7 = null;
  this.j2 = null;
  this.j3 = false;
  this.iV = null;
  this.iW = false;
  this.iU = null;
  this.iX = false;
  this.iO = null;
  this.iP = false;
  this.iI = null;
  this.iJ = false;
  this.iK = null;
  this.iL = false;
  this.iM = null;
  this.iN = false;
  this.j4 = null;
  this.j5 = false;
  this.iQ = null;
  this.iR = false;
  this.iS = null;
  this.iT = false;
  this.j0 = null;
  this.j1 = false;
  this.f = device;
  this.c8 = surface;
  this.iH = adapter;
  this.iY = gpu;
  this.aj = device.queue;
  if ((adapter !== null)) {
    adapter.info;
  }
  this.eK = surface.fY;
  this.iZ = false;
  this.cl = 0;
  this.eJ = 0;
  this.eL = [];
  this.g9 = 0;
  this.g8 = 0;
  this.ga = ({});
  this.gc = ({});
  this.gb = [this.eK];
  this.g7 = ({});
}
$p = $c_Ltrivalibs_graphics_painter_Painter.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Painter;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Painter() {
}
$h_Ltrivalibs_graphics_painter_Painter.prototype = $p;
$p.lD = (function() {
  var x1 = this.c8;
  if ((x1 instanceof $c_Ltrivalibs_graphics_painter_CanvasSurface)) {
    return x1.ai;
  }
  throw new $c_sjs_js_JavaScriptException(Error("Painter.canvas: this painter has no canvas")).x;
});
$p.ms = (function() {
  this.c8.lI(this);
  this.c8.mT(((arg1$2, arg2$2) => {
    $p_Ltrivalibs_graphics_painter_Painter__fireResize__D__D__V(this, (arg1$2 | 0), (arg2$2 | 0));
  }));
});
$p.kZ = (function() {
  return ((this.g9 > 0) ? this.g9 : this.c8.nQ());
});
$p.kx = (function() {
  return ((this.g8 > 0) ? this.g8 : this.c8.mo());
});
$p.mS = (function(cb) {
  this.eL.push(cb);
  cb.da(this.kZ(), this.kx());
});
$p.nm = (function(magFilter, minFilter, mipmapFilter, addressMode, addressModeU, addressModeV, maxAnisotropy) {
  var $x_1 = this.f;
  var a$proxy1 = ((addressModeU === (void 0)) ? addressMode : addressModeU);
  var a$proxy2 = ((addressModeV === (void 0)) ? addressMode : addressModeV);
  return $x_1.createSampler(({
    "magFilter": magFilter,
    "minFilter": minFilter,
    "mipmapFilter": mipmapFilter,
    "addressModeU": a$proxy1,
    "addressModeV": a$proxy2,
    "maxAnisotropy": maxAnisotropy
  }));
});
$p.kr = (function(geometry, vertices, geometries, verticesAll, topology, frontFace, vertex) {
  return new $c_Ltrivalibs_graphics_painter_Form(this, this.nP(vertex)).np(geometry, vertices, geometries, verticesAll, topology, frontFace);
});
$p.nP = (function(fields) {
  var key = "";
  var i = 0;
  while ((i < (fields.E.length | 0))) {
    var format = fields.br[i].dg();
    key = ((key + ((fields.E[i] + ":") + format)) + ",");
    i = ((1 + i) | 0);
  }
  var key$proxy3 = key;
  var cached = this.gc[key$proxy3];
  if ((cached !== (void 0))) {
    return cached;
  } else {
    var layout = new $c_Ltrivalibs_graphics_painter_VertexLayout(this.eJ, fields);
    this.eJ = ((1 + this.eJ) | 0);
    var key$proxy4 = key;
    this.gc[key$proxy4] = layout;
    return layout;
  }
});
$p.bx = (function(shade, blendState, mipSource, mipTarget) {
  return new $c_Ltrivalibs_graphics_painter_Layer(this, shade).nq(blendState, mipSource, mipTarget);
});
$p.by = (function(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha) {
  return new $c_Ltrivalibs_graphics_painter_Panel(this).ef(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha);
});
$p.nu = (function(panel) {
  var encoder = this.f.createCommandEncoder();
  this.lw(encoder, panel, this.c8.lP(), this.eK);
  this.c8.n6(encoder);
});
$p.kJ = (function(panel) {
  var msaa = panel.cm;
  var encoder = this.f.createCommandEncoder();
  var panelFormats = panel.dc();
  var colorAttachments = [];
  var t = 0;
  while ((t < panel.nC())) {
    if ((panel.eM !== null)) {
      var x$proxy4 = panel.eM;
      if (msaa) {
        var _2 = panel.kE(t);
        var TextureViewBundle_this = panel.D[t];
        var _2$1 = TextureViewBundle_this.ak[0];
        var value = x$proxy4.dD;
        var value$1 = x$proxy4.dE;
        var value$2 = x$proxy4.dF;
        var value$3 = x$proxy4.dC;
        var _2$2 = ({
          "r": value,
          "g": value$1,
          "b": value$2,
          "a": value$3
        });
        var attachment = ({
          "view": _2,
          "resolveTarget": _2$1,
          "loadOp": "clear",
          "storeOp": "discard",
          "clearValue": _2$2
        });
      } else {
        var TextureViewBundle_this$2 = panel.D[t];
        var _2$3 = TextureViewBundle_this$2.ak[0];
        var value$4 = x$proxy4.dD;
        var value$5 = x$proxy4.dE;
        var value$6 = x$proxy4.dF;
        var value$7 = x$proxy4.dC;
        var _2$4 = ({
          "r": value$4,
          "g": value$5,
          "b": value$6,
          "a": value$7
        });
        var attachment = ({
          "view": _2$3,
          "loadOp": "clear",
          "storeOp": "store",
          "clearValue": _2$4
        });
      }
    } else if (msaa) {
      var _2$5 = panel.kE(t);
      var TextureViewBundle_this$3 = panel.D[t];
      var _2$6 = TextureViewBundle_this$3.ak[0];
      var attachment = ({
        "view": _2$5,
        "resolveTarget": _2$6,
        "loadOp": "load",
        "storeOp": "store"
      });
    } else {
      var TextureViewBundle_this$4 = panel.D[t];
      var _2$7 = TextureViewBundle_this$4.ak[0];
      var attachment = ({
        "view": _2$7,
        "loadOp": "load",
        "storeOp": "store"
      });
    }
    colorAttachments.push(attachment);
    t = ((1 + t) | 0);
  }
  var passDesc = ({
    "colorAttachments": colorAttachments
  });
  if (panel.c9) {
    var _2$8 = panel.ki();
    passDesc.depthStencilAttachment = ({
      "view": _2$8,
      "depthLoadOp": "clear",
      "depthStoreOp": "store",
      "depthClearValue": 1.0
    });
  }
  var shapePass = encoder.beginRenderPass(passDesc);
  if (panel.lY()) {
    $p_Ltrivalibs_graphics_painter_Painter__drawSource__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Panel__Z__sjs_js_Array__V(this, shapePass, panel, msaa, panelFormats);
  }
  var i = 0;
  while ((i < (panel.dU.length | 0))) {
    $p_Ltrivalibs_graphics_painter_Painter__renderShapeOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Shape__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_Panel__V(this, shapePass, panel.dU[i], panel.c9, msaa, panelFormats, panel);
    i = ((1 + i) | 0);
  }
  shapePass.end();
  this.aj.submit([encoder.finish()]);
  if (panel.eN) {
    $p_Ltrivalibs_graphics_painter_Painter__resolvePanelDepth__Ltrivalibs_graphics_painter_Panel__V(this, panel);
  }
  var curEncoder = null;
  var curPass = null;
  var j = 0;
  while ((j < (panel.bJ.length | 0))) {
    var layer = panel.bJ[j];
    var needsPingPong = layer.n4(panel);
    if ((layer.dL >= 0)) {
      if ((curPass !== null)) {
        curPass.end();
        this.aj.submit([curEncoder.finish()]);
        curPass = null;
      }
      var mipDstView = panel.D[0].ak[layer.dL];
      var mipSrcView = ((layer.eH >= 0) ? panel.D[0].ak[layer.eH] : panel.h3());
      var enc = this.f.createCommandEncoder();
      var _2$9 = [({
        "view": mipDstView,
        "loadOp": "load",
        "storeOp": "store"
      })];
      var mipPass = enc.beginRenderPass(({
        "colorAttachments": _2$9
      }));
      $p_Ltrivalibs_graphics_painter_Painter__renderLayerOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Layer__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_Panel__V(this, mipPass, layer, false, false, panelFormats, mipSrcView, panel);
      mipPass.end();
      this.aj.submit([enc.finish()]);
    } else if (needsPingPong) {
      if ((curPass !== null)) {
        curPass.end();
        this.aj.submit([curEncoder.finish()]);
        curPass = null;
      }
      var enc$2 = this.f.createCommandEncoder();
      var _2$10 = panel.n3();
      var _2$11 = ({
        "r": 0,
        "g": 0,
        "b": 0,
        "a": 0
      });
      var _2$12 = [({
        "view": _2$10,
        "loadOp": "clear",
        "storeOp": "store",
        "clearValue": _2$11
      })];
      var ppPass = enc$2.beginRenderPass(({
        "colorAttachments": _2$12
      }));
      $p_Ltrivalibs_graphics_painter_Painter__renderLayerOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Layer__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_Panel__V(this, ppPass, layer, false, false, panelFormats, panel.h3(), panel);
      ppPass.end();
      this.aj.submit([enc$2.finish()]);
      panel.nB();
    } else {
      if ((curPass === null)) {
        curEncoder = this.f.createCommandEncoder();
        var $x_1 = curEncoder;
        var _2$13 = panel.h3();
        var _2$14 = [({
          "view": _2$13,
          "loadOp": "load",
          "storeOp": "store"
        })];
        curPass = $x_1.beginRenderPass(({
          "colorAttachments": _2$14
        }));
      }
      $p_Ltrivalibs_graphics_painter_Painter__renderLayerOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Layer__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_Panel__V(this, curPass, layer, false, false, panelFormats, null, panel);
    }
    j = ((1 + j) | 0);
  }
  if ((curPass !== null)) {
    curPass.end();
    this.aj.submit([curEncoder.finish()]);
  }
  var hasMipTargetLayers = false;
  var mi = 0;
  while ((mi < (panel.bJ.length | 0))) {
    if ((panel.bJ[mi].dL >= 0)) {
      hasMipTargetLayers = true;
    }
    mi = ((1 + mi) | 0);
  }
  if (((panel.ec() > 1) && (!hasMipTargetLayers))) {
    this.gN(panel);
  }
});
$p.lw = (function(encoder, panel, dst, dstFormat) {
  var _2 = dst.createView();
  var _2$1 = ({
    "r": 0,
    "g": 0,
    "b": 0,
    "a": 0
  });
  var _2$2 = [({
    "view": _2,
    "loadOp": "clear",
    "storeOp": "store",
    "clearValue": _2$1
  })];
  var pass = encoder.beginRenderPass(({
    "colorAttachments": _2$2
  }));
  var bundle = panel.D[0];
  var group = bundle.gk;
  if ((group === null)) {
    var $x_1 = this.f;
    var _2$3 = $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout(this);
    var _2$4 = bundle.ak[0];
    var _2$5 = $p_Ltrivalibs_graphics_painter_Painter__blitSampler__Ltrivalibs_graphics_painter_GPUSampler(this);
    var _2$6 = [({
      "binding": 0,
      "resource": _2$4
    }), ({
      "binding": 1,
      "resource": _2$5
    })];
    group = $x_1.createBindGroup(({
      "layout": _2$3,
      "entries": _2$6
    }));
    bundle.gk = group;
  }
  pass.setPipeline($p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline(this, dstFormat));
  pass.setBindGroup(0, group);
  pass.draw(3);
  pass.end();
});
$p.gN = (function(panel) {
  var mipCount = panel.ec();
  if ((mipCount <= 1)) {
    return (void 0);
  }
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline(this, panel.dc()[0]);
  var i = 1;
  while ((i < mipCount)) {
    var srcView = panel.D[0].ak[((i - 1) | 0)];
    var dstView = panel.D[0].ak[i];
    var encoder = this.f.createCommandEncoder();
    var _2 = ({
      "r": 0,
      "g": 0,
      "b": 0,
      "a": 0
    });
    var _2$1 = [({
      "view": dstView,
      "loadOp": "clear",
      "storeOp": "store",
      "clearValue": _2
    })];
    var pass = encoder.beginRenderPass(({
      "colorAttachments": _2$1
    }));
    var $x_1 = this.f;
    var _2$2 = $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout(this);
    var _2$3 = $p_Ltrivalibs_graphics_painter_Painter__mipBlitSampler__Ltrivalibs_graphics_painter_GPUSampler(this);
    var _2$4 = [({
      "binding": 0,
      "resource": srcView
    }), ({
      "binding": 1,
      "resource": _2$3
    })];
    var bindGroup = $x_1.createBindGroup(({
      "layout": _2$2,
      "entries": _2$4
    }));
    pass.setPipeline(pipeline);
    pass.setBindGroup(0, bindGroup);
    pass.draw(3);
    pass.end();
    this.aj.submit([encoder.finish()]);
    i = ((1 + i) | 0);
  }
});
Object.defineProperty($p, "gpu", ({
  "get": (function() {
    return this.iY;
  }),
  "configurable": true
}));
Object.defineProperty($p, "adapter", ({
  "get": (function() {
    return this.iH;
  }),
  "configurable": true
}));
var $d_Ltrivalibs_graphics_painter_Painter = new $TypeData().i($c_Ltrivalibs_graphics_painter_Painter, "trivalibs.graphics.painter.Painter", ({
  dn: 1
}));
function $p_Ltrivalibs_graphics_painter_Painter$__createPainter__Ltrivalibs_graphics_painter_GPUDevice__Ltrivalibs_graphics_painter_Surface__Ltrivalibs_graphics_painter_GPUAdapter__Ltrivalibs_graphics_painter_GPU__Ltrivalibs_graphics_painter_Painter($thiz, device, surface, adapter, gpu) {
  var painter = new $c_Ltrivalibs_graphics_painter_Painter(device, surface, adapter, gpu);
  painter.ms();
  return painter;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Painter$() {
}
$p = $c_Ltrivalibs_graphics_painter_Painter$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Painter$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Painter$() {
}
$h_Ltrivalibs_graphics_painter_Painter$.prototype = $p;
$p.mr = (function(canvas) {
  var maybeGpu = $m_Ltrivalibs_graphics_painter_WebGPU$().ku();
  if ((maybeGpu === (void 0))) {
    return Promise.reject(Error("WebGPU is not supported"));
  } else {
    var surface = $m_Ltrivalibs_graphics_painter_CanvasSurface$().ll(canvas, maybeGpu.getPreferredCanvasFormat());
    var promise$proxy2 = $m_Ltrivalibs_graphics_painter_WebGPU$().ng(maybeGpu, (void 0), false, (void 0), false);
    var f$proxy16 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((adapter$2) => {
      var promise$proxy1 = $m_Ltrivalibs_graphics_painter_WebGPU$().nh(adapter$2, (void 0), (void 0));
      var f$proxy15 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((device$2) => $p_Ltrivalibs_graphics_painter_Painter$__createPainter__Ltrivalibs_graphics_painter_GPUDevice__Ltrivalibs_graphics_painter_Surface__Ltrivalibs_graphics_painter_GPUAdapter__Ltrivalibs_graphics_painter_GPU__Ltrivalibs_graphics_painter_Painter(this, device$2, surface, adapter$2, maybeGpu)));
      return promise$proxy1.then($m_sjs_js_Any$().dd(f$proxy15));
    }));
    return promise$proxy2.then($m_sjs_js_Any$().dd(f$proxy16));
  }
});
$p.mq = (function(canvas, setup) {
  var promise$proxy3 = this.mr(canvas);
  return promise$proxy3.then($m_sjs_js_Any$().dd(setup));
});
var $d_Ltrivalibs_graphics_painter_Painter$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_Painter$, "trivalibs.graphics.painter.Painter$", ({
  dp: 1
}));
var $n_Ltrivalibs_graphics_painter_Painter$;
function $m_Ltrivalibs_graphics_painter_Painter$() {
  if ((!$n_Ltrivalibs_graphics_painter_Painter$)) {
    $n_Ltrivalibs_graphics_painter_Painter$ = new $c_Ltrivalibs_graphics_painter_Painter$();
  }
  return $n_Ltrivalibs_graphics_painter_Painter$;
}
function $p_Ltrivalibs_graphics_painter_Panel__sameRuntimeValue__O__O__Z($thiz, a, b) {
  return ((a === b) || (((a instanceof $c_Ltrivalibs_graphics_painter_PanelBinding) && (b instanceof $c_Ltrivalibs_graphics_painter_PanelBinding)) && ((((a.bq === b.bq) && (a.cp === b.cp)) && (a.cq === b.cq)) && (a.cY === b.cY))));
}
function $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V($thiz) {
  $thiz.fn();
  if (($thiz.ca !== null)) {
    $thiz.ca.destroy();
  }
  if (($thiz.dS !== null)) {
    $thiz.dS.destroy();
  }
  var depthUsage = ($thiz.cT ? 20 : 16);
  var $x_1 = $thiz.a8.f;
  var value = $thiz.cS;
  var value$1 = $thiz.cR;
  var _2 = ({
    "width": value,
    "height": value$1
  });
  var _2$1 = ($thiz.cm ? 4 : 1);
  var depthTex = $x_1.createTexture(({
    "size": _2,
    "format": "depth24plus",
    "usage": depthUsage,
    "sampleCount": _2$1
  }));
  $thiz.ca = depthTex;
  $thiz.dP = depthTex.createView();
  if (($thiz.cT && $thiz.cm)) {
    var $x_2 = $thiz.a8.f;
    var value$2 = $thiz.cS;
    var value$3 = $thiz.cR;
    var _2$2 = ({
      "width": value$2,
      "height": value$3
    });
    var resTex = $x_2.createTexture(({
      "size": _2$2,
      "format": "depth24plus",
      "usage": 20,
      "sampleCount": 1
    }));
    $thiz.dS = resTex;
    $thiz.cV = resTex.createView();
    $thiz.eN = true;
  } else {
    $thiz.dS = null;
    $thiz.cV = null;
    $thiz.eN = false;
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz) {
  var i = 0;
  while ((i < ($thiz.bJ.length | 0))) {
    if ($thiz.bJ[i].kC()) {
      return true;
    }
    i = ((1 + i) | 0);
  }
  return false;
}
function $p_Ltrivalibs_graphics_painter_Panel__buildViews__Ltrivalibs_graphics_painter_GPUTexture__I__Ltrivalibs_graphics_painter_TextureViewBundle($thiz, tex, mipCount) {
  var perMip = [];
  var m = 0;
  while ((m < mipCount)) {
    var value = m;
    var $x_1 = tex.createView(({
      "baseMipLevel": value,
      "mipLevelCount": 1
    }));
    perMip.push($x_1);
    m = ((1 + m) | 0);
  }
  return new $c_Ltrivalibs_graphics_painter_TextureViewBundle(perMip, tex.createView());
}
function $p_Ltrivalibs_graphics_painter_Panel__allocationKey__T($thiz) {
  return ((((((((((($thiz.aQ.length | 0) > 0) ? $thiz.aQ.join(",") : ($thiz.aR ? $thiz.cn : "preferred")) + "|") + $thiz.cm) + "|") + $thiz.c9) + "|") + $thiz.cU) + "|") + $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz));
}
function $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz) {
  return ($thiz.aR ? 23 : 20);
}
function $p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z($thiz, w, h) {
  return ((((w !== $thiz.cS) || (h !== $thiz.cR)) || $thiz.dR) || (($thiz.dN & $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz)) !== $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz)));
}
function $p_Ltrivalibs_graphics_painter_Panel__reallocate__I__I__V($thiz, w, h) {
  var d = 0;
  while ((d < ($thiz.ao.length | 0))) {
    $thiz.ao[d].destroy();
    d = ((1 + d) | 0);
  }
  d = 0;
  while ((d < ($thiz.dQ.length | 0))) {
    $thiz.dQ[d].destroy();
    d = ((1 + d) | 0);
  }
  if (((!$thiz.c9) && ($thiz.ca !== null))) {
    $thiz.ca.destroy();
    $thiz.ca = null;
    $thiz.dP = null;
  }
  $thiz.cS = w;
  $thiz.cR = h;
  $thiz.dN = $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz);
  $thiz.dR = false;
  var mipCount = $thiz.ec();
  var fmts = $thiz.dc();
  var hasPong = $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz);
  $thiz.ao = [];
  $thiz.D = [];
  $thiz.dQ = [];
  $thiz.eR = [];
  var i = 0;
  while ((i < (fmts.length | 0))) {
    var fmt = fmts[i];
    var $x_1 = $thiz.a8.f;
    var _2 = ({
      "width": w,
      "height": h
    });
    var value = $thiz.dN;
    var tex = $x_1.createTexture(({
      "size": _2,
      "format": fmt,
      "usage": value,
      "mipLevelCount": mipCount
    }));
    $thiz.ao.push(tex);
    $thiz.D.push($p_Ltrivalibs_graphics_painter_Panel__buildViews__Ltrivalibs_graphics_painter_GPUTexture__I__Ltrivalibs_graphics_painter_TextureViewBundle($thiz, tex, mipCount));
    if ($thiz.cm) {
      var $x_2 = $thiz.a8.f;
      var _2$1 = ({
        "width": w,
        "height": h
      });
      var msaaTex = $x_2.createTexture(({
        "size": _2$1,
        "format": fmt,
        "sampleCount": 4,
        "usage": 16
      }));
      $thiz.dQ.push(msaaTex);
      $thiz.eR.push(msaaTex.createView());
    }
    i = ((1 + i) | 0);
  }
  if (hasPong) {
    var $x_3 = $thiz.a8.f;
    var _2$2 = ({
      "width": w,
      "height": h
    });
    var f$proxy6 = fmts[0];
    var value$1 = $thiz.dN;
    var pongTex = $x_3.createTexture(({
      "size": _2$2,
      "format": f$proxy6,
      "usage": value$1,
      "mipLevelCount": mipCount
    }));
    $thiz.ao.push(pongTex);
    $thiz.D.push($p_Ltrivalibs_graphics_painter_Panel__buildViews__Ltrivalibs_graphics_painter_GPUTexture__I__Ltrivalibs_graphics_painter_TextureViewBundle($thiz, pongTex, mipCount));
  }
  if ($thiz.c9) {
    $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V($thiz);
  }
  $thiz.fn();
}
function $p_Ltrivalibs_graphics_painter_Panel__noteSource__sjs_js_Object__V($thiz, source) {
  $thiz.aR = true;
  if ($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().kz(source)) {
    $m_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$().nN(source, "Panel.set(source)");
    $thiz.aT = (source.width | 0);
    $thiz.aS = (source.height | 0);
    $thiz.cn = source.format;
    $thiz.co = $thiz.cn;
  } else {
    $thiz.aT = $p_Ltrivalibs_graphics_painter_sources$package$TextureSource$__size__sjs_js_Object__T__T__T__T__I($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$(), source, "videoWidth", "naturalWidth", "displayWidth", "width");
    $thiz.aS = $p_Ltrivalibs_graphics_painter_sources$package$TextureSource$__size__sjs_js_Object__T__T__T__T__I($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$(), source, "videoHeight", "naturalHeight", "displayHeight", "height");
    if ((($thiz.aT <= 0) || ($thiz.aS <= 0))) {
      throw new $c_sjs_js_JavaScriptException(Error("Panel.set(source): the image has no size yet \u2014 an <img> still loading, or a <video> before its first frame")).x;
    }
    $thiz.cn = "rgba8unorm";
    $thiz.co = $thiz.dc()[0];
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__uploadSource__sjs_js_Object__V($thiz, source) {
  if ($thiz.f9()) {
    $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
    $thiz.bK = false;
    $thiz.gL(0, 0);
    $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().kV($thiz.a8.aj, source, $thiz.ao[0], $thiz.aT, $thiz.aS, $thiz.eO, $thiz.eS);
    $thiz.bK = true;
    if (($thiz.ec() > 1)) {
      $thiz.a8.gN($thiz);
    }
  } else {
    $thiz.bK = false;
    var current = $thiz.bp;
    if (((((current === null) || ((current.width | 0) !== $thiz.aT)) || ((current.height | 0) !== $thiz.aS)) || (current.format !== $thiz.co))) {
      $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
      var $x_1 = $thiz.a8.f;
      var value = $thiz.aT;
      var value$1 = $thiz.aS;
      var _2 = ({
        "width": value,
        "height": value$1
      });
      var f$proxy9 = $thiz.co;
      var tex = $x_1.createTexture(({
        "size": _2,
        "format": f$proxy9,
        "usage": 23
      }));
      $thiz.bp = tex;
      $thiz.dV = tex.createView();
    }
    $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().kV($thiz.a8.aj, source, $thiz.bp, $thiz.aT, $thiz.aS, $thiz.eO, $thiz.eS);
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__releaseSource__V($thiz) {
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.bK = false;
}
function $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz) {
  if (($thiz.bp !== null)) {
    $thiz.bp.destroy();
  }
  $thiz.bp = null;
  $thiz.dV = null;
  $thiz.eV = null;
}
function $p_Ltrivalibs_graphics_painter_Panel__adoptSlot0AsSource__V($thiz) {
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.bp = $thiz.ao.shift();
  var TextureViewBundle_this = $thiz.D.shift();
  $thiz.dV = TextureViewBundle_this.ak[0];
  $thiz.bK = false;
  $thiz.dR = true;
  $thiz.fn();
}
function $p_Ltrivalibs_graphics_painter_Panel__restoreSourceToSlot0__V($thiz) {
  var encoder = $thiz.a8.f.createCommandEncoder();
  var x$proxy11 = $thiz.bp;
  var _2 = $thiz.ao[0];
  var value = $thiz.aT;
  var value$1 = $thiz.aS;
  encoder.copyTextureToTexture(({
    "texture": x$proxy11
  }), ({
    "texture": _2
  }), ({
    "width": value,
    "height": value$1
  }));
  $thiz.a8.aj.submit([encoder.finish()]);
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.bK = true;
  if (($thiz.ec() > 1)) {
    $thiz.a8.gN($thiz);
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy1$1__O__O($thiz, format$1) {
  return ((format$1 === (void 0)) ? (void 0) : [format$1]);
}
function $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy2$1__O__O($thiz, shape$1) {
  return ((shape$1 === (void 0)) ? (void 0) : [shape$1]);
}
function $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy3$1__O__O($thiz, layer$1) {
  return ((layer$1 === (void 0)) ? (void 0) : [layer$1]);
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Panel(painter) {
  this.a8 = null;
  this.cX = 0;
  this.cW = 0;
  this.eM = null;
  this.c9 = false;
  this.cm = false;
  this.cU = 0;
  this.aQ = null;
  this.dU = null;
  this.bJ = null;
  this.eU = null;
  this.eP = false;
  this.eO = false;
  this.eS = false;
  this.eT = null;
  this.dT = 0;
  this.dO = 0;
  this.ao = null;
  this.D = null;
  this.ca = null;
  this.dP = null;
  this.cT = false;
  this.dS = null;
  this.cV = null;
  this.eN = false;
  this.dQ = null;
  this.eR = null;
  this.cS = 0;
  this.cR = 0;
  this.dN = 0;
  this.dR = false;
  this.eQ = false;
  this.aR = false;
  this.aT = 0;
  this.aS = 0;
  this.cn = null;
  this.co = null;
  this.bK = false;
  this.bp = null;
  this.dV = null;
  this.eV = null;
  this.a8 = painter;
  this.cX = 0;
  this.cW = 0;
  this.eM = null;
  this.c9 = false;
  this.cm = false;
  this.cU = 1;
  this.aQ = [];
  this.dU = [];
  this.bJ = [];
  this.eU = null;
  this.eP = false;
  this.eO = false;
  this.eS = false;
  this.eT = ({});
  this.dT = 0;
  this.dO = 0;
  this.ao = [];
  this.D = [];
  this.ca = null;
  this.dP = null;
  this.cT = false;
  this.dS = null;
  this.cV = null;
  this.eN = false;
  this.dQ = [];
  this.eR = [];
  this.cS = 0;
  this.cR = 0;
  this.dN = 0;
  this.dR = false;
  this.eQ = false;
  this.aR = false;
  this.aT = 0;
  this.aS = 0;
  this.cn = "rgba8unorm";
  this.co = "rgba8unorm";
  this.bK = false;
  this.bp = null;
  this.dV = null;
  this.eV = null;
}
$p = $c_Ltrivalibs_graphics_painter_Panel.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Panel;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Panel() {
}
$h_Ltrivalibs_graphics_painter_Panel.prototype = $p;
$p.ec = (function() {
  if ((this.cU === 0)) {
    var p$proxy1 = this.cS;
    var other$proxy1 = this.cR;
    var maxDim = ((p$proxy1 > other$proxy1) ? p$proxy1 : other$proxy1);
    if ((maxDim <= 0)) {
      return 1;
    } else {
      var p$proxy2 = maxDim;
      return ((1 + $doubleToInt(((+Math.log(p$proxy2)) / (+Math.log(2.0))))) | 0);
    }
  } else {
    return this.cU;
  }
});
$p.dc = (function() {
  return (((this.aQ.length | 0) > 0) ? this.aQ : (this.aR ? [this.cn] : [this.a8.eK]));
});
$p.gY = (function() {
  return ((((this.aR && ((this.dU.length | 0) === 0)) && ((this.bJ.length | 0) === 0)) && (this.eU === null)) && (!this.eP));
});
$p.f9 = (function() {
  return ((((this.gY() && ((this.cX === 0) || (this.cX === this.aT))) && ((this.cW === 0) || (this.cW === this.aS))) && ((this.aQ.length | 0) <= 1)) && (this.dc()[0] === this.co));
});
$p.lY = (function() {
  return (this.aR && (!this.f9()));
});
$p.nC = (function() {
  return (this.dc().length | 0);
});
$p.h3 = (function() {
  var TextureViewBundle_this = this.D[0];
  return TextureViewBundle_this.ak[0];
});
$p.n3 = (function() {
  var TextureViewBundle_this = this.D[1];
  return TextureViewBundle_this.ak[0];
});
$p.ki = (function() {
  return this.dP;
});
$p.nj = (function() {
  return this.cV;
});
$p.kE = (function(index) {
  return this.eR[index];
});
$p.nB = (function() {
  var t = this.ao[0];
  this.ao[0] = this.ao[1];
  this.ao[1] = t;
  var sv = this.D[0];
  this.D[0] = this.D[1];
  this.D[1] = sv;
  this.fn();
});
$p.fn = (function() {
  this.dO = ((1 + this.dO) | 0);
});
$p.kM = (function(name, value) {
  var bindings = this.eT;
  if (((!(!(!(!(!bindings.hasOwnProperty(name)))))) || (!$p_Ltrivalibs_graphics_painter_Panel__sameRuntimeValue__O__O__Z(this, bindings[name], value)))) {
    bindings[name] = value;
    this.dT = ((1 + this.dT) | 0);
  }
});
$p.lR = (function() {
  if ((this.eQ && (!this.cT))) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel: a frozen panel keeps its depth only if it was sampled before freeze(). Bind binding(depth = true) before freezing.")).x;
  }
  if (((!this.cT) && (this.ca !== null))) {
    this.cT = true;
    $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V(this);
  }
  return ((this.cV !== null) ? this.cV : this.dP);
});
$p.ef = (function(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha) {
  if (this.eQ) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel.set: the panel is frozen")).x;
  }
  var allocationBefore = $p_Ltrivalibs_graphics_painter_Panel__allocationKey__T(this);
  if ((width !== (void 0))) {
    var v = (width | 0);
    this.cX = v;
  }
  if ((height !== (void 0))) {
    var v$1 = (height | 0);
    this.cW = v$1;
  }
  if ((clearColor !== (void 0))) {
    this.eM = ((clearColor === null) ? null : new $c_Ltrivalibs_graphics_math_cpu_Vec4(clearColor.dD, clearColor.dE, clearColor.dF, clearColor.dC));
  }
  if ((depthTest !== (void 0))) {
    var v$2 = (!(!depthTest));
    this.c9 = v$2;
  }
  if ((multisample !== (void 0))) {
    var v$3 = (!(!multisample));
    this.cm = v$3;
  }
  if ((mips !== (void 0))) {
    if ((!(!mips))) {
      this.cU = 0;
    }
  }
  if ((mipLevels !== (void 0))) {
    var v$5 = (mipLevels | 0);
    if ((v$5 > 0)) {
      this.cU = v$5;
    }
  }
  var x$1 = ((formats === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy1$1__O__O(this, format) : formats);
  if ((x$1 !== (void 0))) {
    this.aQ = x$1;
  }
  var x$2 = ((shapes === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy2$1__O__O(this, shape) : shapes);
  if ((x$2 !== (void 0))) {
    this.dU = x$2;
  }
  var x$3 = ((layers === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy3$1__O__O(this, layer) : layers);
  if ((x$3 !== (void 0))) {
    this.bJ = x$3;
  }
  if ((sourceBlend !== (void 0))) {
    this.eU = sourceBlend;
  }
  if ((followSurface !== (void 0))) {
    var v$6 = (!(!followSurface));
    this.eP = v$6;
  }
  if ((flipY !== (void 0))) {
    var v$7 = (!(!flipY));
    this.eO = v$7;
  }
  if ((premultipliedAlpha !== (void 0))) {
    var v$8 = (!(!premultipliedAlpha));
    this.eS = v$8;
  }
  if ((source !== (void 0))) {
    if ((source === null)) {
      if ((this.aR && ((this.aQ.length | 0) === 0))) {
        this.aQ = [this.cn];
      }
      this.aR = false;
    } else {
      $p_Ltrivalibs_graphics_painter_Panel__noteSource__sjs_js_Object__V(this, source);
    }
  }
  if ((((this.aQ.length | 0) > 1) && $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z(this))) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel: MRT (multiple formats) cannot host auto-pong layers. Chain a single-format panel for post-processing instead.")).x;
  }
  if ((((this.aQ.length | 0) > 1) && this.aR)) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel: MRT (multiple formats) cannot have a source. Bind the source panel as a texture of the MRT shapes instead.")).x;
  }
  if (($p_Ltrivalibs_graphics_painter_Panel__allocationKey__T(this) !== allocationBefore)) {
    this.dR = true;
  }
  if ((source !== (void 0))) {
    if ((source === null)) {
      $p_Ltrivalibs_graphics_painter_Panel__releaseSource__V(this);
    } else {
      $p_Ltrivalibs_graphics_painter_Panel__uploadSource__sjs_js_Object__V(this, source);
    }
  }
  if (this.gY()) {
    this.gL(0, 0);
    if ((!this.f9())) {
      this.a8.kJ(this);
    }
  }
  return this;
});
$p.gL = (function(surfaceW, surfaceH) {
  var useSource = (this.aR && (!this.eP));
  var w = ((this.cX > 0) ? this.cX : (useSource ? this.aT : surfaceW));
  var h = ((this.cW > 0) ? this.cW : (useSource ? this.aS : surfaceH));
  var direct = this.f9();
  if ((this.bK && ((!direct) || $p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z(this, w, h)))) {
    $p_Ltrivalibs_graphics_painter_Panel__adoptSlot0AsSource__V(this);
  }
  if ($p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z(this, w, h)) {
    $p_Ltrivalibs_graphics_painter_Panel__reallocate__I__I__V(this, w, h);
  }
  if (((direct && (!this.bK)) && (this.bp !== null))) {
    $p_Ltrivalibs_graphics_painter_Panel__restoreSourceToSlot0__V(this);
  }
});
var $d_Ltrivalibs_graphics_painter_Panel = new $TypeData().i($c_Ltrivalibs_graphics_painter_Panel, "trivalibs.graphics.painter.Panel", ({
  dq: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_PanelBinding(panel, index, mipLevel, depth) {
  this.bq = null;
  this.cp = 0;
  this.cq = 0;
  this.cY = false;
  this.bq = panel;
  this.cp = index;
  this.cq = mipLevel;
  this.cY = depth;
}
$p = $c_Ltrivalibs_graphics_painter_PanelBinding.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_PanelBinding;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_PanelBinding() {
}
$h_Ltrivalibs_graphics_painter_PanelBinding.prototype = $p;
function $isArrayOf_Ltrivalibs_graphics_painter_PanelBinding(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ae)));
}
var $d_Ltrivalibs_graphics_painter_PanelBinding = new $TypeData().i($c_Ltrivalibs_graphics_painter_PanelBinding, "trivalibs.graphics.painter.PanelBinding", ({
  ae: 1
}));
function $p_Ltrivalibs_graphics_painter_Shade__slotNames__sjs_js_Dictionary__sjs_js_Array($thiz, indices) {
  var keys = Object.keys(indices);
  var names = [];
  var i = 0;
  while ((i < (keys.length | 0))) {
    var key$proxy1 = keys[i];
    var idx = (indices[key$proxy1] | 0);
    while (((names.length | 0) <= idx)) {
      names.push("");
    }
    names[idx] = keys[i];
    i = ((1 + i) | 0);
  }
  return names;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Shade(id, shaderModule, attribs, valueBindGroupLayout, panelBindGroupLayout, pipelineLayout, uniformIndices, panelIndices) {
  this.j7 = 0;
  this.eW = null;
  this.j6 = null;
  this.ge = null;
  this.dW = null;
  this.j8 = null;
  this.eX = null;
  this.gd = null;
  this.j7 = id;
  this.eW = shaderModule;
  this.j6 = attribs;
  this.ge = valueBindGroupLayout;
  this.dW = panelBindGroupLayout;
  this.j8 = pipelineLayout;
  this.eX = $p_Ltrivalibs_graphics_painter_Shade__slotNames__sjs_js_Dictionary__sjs_js_Array(this, uniformIndices);
  this.gd = $p_Ltrivalibs_graphics_painter_Shade__slotNames__sjs_js_Dictionary__sjs_js_Array(this, panelIndices);
}
$p = $c_Ltrivalibs_graphics_painter_Shade.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Shade;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Shade() {
}
$h_Ltrivalibs_graphics_painter_Shade.prototype = $p;
var $d_Ltrivalibs_graphics_painter_Shade = new $TypeData().i($c_Ltrivalibs_graphics_painter_Shade, "trivalibs.graphics.painter.Shade", ({
  dr: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_TextureViewBundle(perMip, sampling) {
  this.ak = null;
  this.gl = null;
  this.gk = null;
  this.ak = perMip;
  this.gl = sampling;
  this.gk = null;
}
$p = $c_Ltrivalibs_graphics_painter_TextureViewBundle.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_TextureViewBundle;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_TextureViewBundle() {
}
$h_Ltrivalibs_graphics_painter_TextureViewBundle.prototype = $p;
var $d_Ltrivalibs_graphics_painter_TextureViewBundle = new $TypeData().i($c_Ltrivalibs_graphics_painter_TextureViewBundle, "trivalibs.graphics.painter.TextureViewBundle", ({
  du: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_VertexLayout(id, fields) {
  this.je = 0;
  this.jd = null;
  this.je = id;
  this.jd = fields;
}
$p = $c_Ltrivalibs_graphics_painter_VertexLayout.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_VertexLayout;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_VertexLayout() {
}
$h_Ltrivalibs_graphics_painter_VertexLayout.prototype = $p;
var $d_Ltrivalibs_graphics_painter_VertexLayout = new $TypeData().i($c_Ltrivalibs_graphics_painter_VertexLayout, "trivalibs.graphics.painter.VertexLayout", ({
  dv: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_WebGPU$() {
}
$p = $c_Ltrivalibs_graphics_painter_WebGPU$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_WebGPU$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_WebGPU$() {
}
$h_Ltrivalibs_graphics_painter_WebGPU$.prototype = $p;
$p.ku = (function() {
  return (((typeof navigator) === "undefined") ? (void 0) : navigator.gpu);
});
$p.mi = (function(canvas) {
  return canvas.getContext("webgpu");
});
$p.ng = (function(gpu, powerPreference, forceFallbackAdapter, requireAdapter, logAdapter) {
  var options = ({});
  if ((powerPreference !== (void 0))) {
    options.powerPreference = powerPreference;
  }
  if (forceFallbackAdapter) {
    options.forceFallbackAdapter = true;
  }
  var promise$proxy1 = gpu.requestAdapter(options);
  var promise$proxy2 = promise$proxy1.then(((value$2) => {
    if ((value$2 === null)) {
      throw new $c_sjs_js_JavaScriptException(Error("Failed to get WebGPU adapter")).x;
    } else {
      return value$2;
    }
  }));
  var f$proxy1 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((adapter$2) => {
    if (logAdapter) {
      var s = ("WebGPU adapter: " + this.kj(adapter$2.info));
      console.log(s);
    }
    if ((requireAdapter !== (void 0))) {
      if ((!(!(!requireAdapter(adapter$2.info))))) {
        var message$proxy1 = ("WebGPU adapter rejected by requireAdapter: " + this.kj(adapter$2.info));
        throw new $c_sjs_js_JavaScriptException(Error(message$proxy1)).x;
      }
    }
    return adapter$2;
  }));
  return promise$proxy2.then($m_sjs_js_Any$().dd(f$proxy1));
});
$p.nh = (function(adapter, requiredFeatures, requiredLimits) {
  var descriptor = ({});
  if ((requiredFeatures !== (void 0))) {
    descriptor.requiredFeatures = requiredFeatures;
  }
  if ((requiredLimits !== (void 0))) {
    descriptor.requiredLimits = requiredLimits;
  }
  return adapter.requestDevice(descriptor);
});
$p.kj = (function(info) {
  return ((info === (void 0)) ? "(no adapter info)" : ((((((info.vendor + " / ") + info.architecture) + " / ") + info.device) + " / ") + info.description));
});
var $d_Ltrivalibs_graphics_painter_WebGPU$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_WebGPU$, "trivalibs.graphics.painter.WebGPU$", ({
  dw: 1
}));
var $n_Ltrivalibs_graphics_painter_WebGPU$;
function $m_Ltrivalibs_graphics_painter_WebGPU$() {
  if ((!$n_Ltrivalibs_graphics_painter_WebGPU$)) {
    $n_Ltrivalibs_graphics_painter_WebGPU$ = new $c_Ltrivalibs_graphics_painter_WebGPU$();
  }
  return $n_Ltrivalibs_graphics_painter_WebGPU$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_pixels$package$PixelData$() {
}
$p = $c_Ltrivalibs_graphics_painter_pixels$package$PixelData$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_pixels$package$PixelData$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_pixels$package$PixelData$() {
}
$h_Ltrivalibs_graphics_painter_pixels$package$PixelData$.prototype = $p;
$p.mz = (function(data) {
  return (data.length | 0);
});
$p.mE = (function(format, data) {
  return ((format === "rgba8unorm") ? (!(!(data instanceof Uint8Array))) : ((format === "rgba32float") ? (!(!(data instanceof Float32Array))) : (((typeof Float16Array) !== "undefined") && (!(!(data instanceof Float16Array))))));
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelData$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelData$, "trivalibs.graphics.painter.pixels$package$PixelData$", ({
  dx: 1
}));
var $n_Ltrivalibs_graphics_painter_pixels$package$PixelData$;
function $m_Ltrivalibs_graphics_painter_pixels$package$PixelData$() {
  if ((!$n_Ltrivalibs_graphics_painter_pixels$package$PixelData$)) {
    $n_Ltrivalibs_graphics_painter_pixels$package$PixelData$ = new $c_Ltrivalibs_graphics_painter_pixels$package$PixelData$();
  }
  return $n_Ltrivalibs_graphics_painter_pixels$package$PixelData$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$() {
  this.l7 = null;
  this.l5 = null;
  this.l6 = null;
  this.l7 = "rgba8unorm";
  this.l5 = "rgba16float";
  this.l6 = "rgba32float";
}
$p = $c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$() {
}
$h_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$.prototype = $p;
$p.kd = (function(f) {
  return ((f === "rgba8unorm") ? 4 : ((f === "rgba16float") ? 8 : ((f === "rgba32float") ? 16 : 0)));
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$, "trivalibs.graphics.painter.pixels$package$PixelFormat$", ({
  dy: 1
}));
var $n_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$;
function $m_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$() {
  if ((!$n_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$)) {
    $n_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$ = new $c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$();
  }
  return $n_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$() {
}
$p = $c_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$() {
}
$h_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$.prototype = $p;
$p.nN = (function(target, where) {
  var width = (target.width | 0);
  var height = (target.height | 0);
  var format = target.format;
  if (($m_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$().kd(format) === 0)) {
    var message$proxy3 = (((where + ": unsupported pixel target format '") + format) + "'; use rgba8unorm, rgba16float or rgba32float");
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy3)).x;
  }
  if ((!((width > 0) && (height > 0)))) {
    var message$proxy4 = ((((where + ": invalid pixel target size ") + width) + "\u00d7") + height);
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy4)).x;
  }
  if ((!(!("frames" in target)))) {
    var arg = target.frames;
    if ((!(!(!Array.isArray(arg))))) {
      var message$proxy5 = (where + ": PixelFrames.frames must be an array");
      throw new $c_sjs_js_JavaScriptException(Error(message$proxy5)).x;
    }
  } else {
    var data = target.data;
    if (((data === (void 0)) || (!$m_Ltrivalibs_graphics_painter_pixels$package$PixelData$().mE(format, data)))) {
      var message$proxy6 = (((where + ": PixelImage.data must be the array type of '") + format) + "' (Uint8Array / Float16Array / Float32Array)");
      throw new $c_sjs_js_JavaScriptException(Error(message$proxy6)).x;
    }
    var length = $m_Ltrivalibs_graphics_painter_pixels$package$PixelData$().mz(data);
    if ((length !== (Math.imul(width, height) << 2))) {
      var message$proxy7 = ((((where + ": PixelImage.data length ") + length) + " is not width \u00b7 height \u00b7 4 = ") + (Math.imul(width, height) << 2));
      throw new $c_sjs_js_JavaScriptException(Error(message$proxy7)).x;
    }
  }
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$, "trivalibs.graphics.painter.pixels$package$PixelTarget$", ({
  dz: 1
}));
var $n_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$;
function $m_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$() {
  if ((!$n_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$)) {
    $n_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$ = new $c_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$();
  }
  return $n_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$;
}
function $p_Ltrivalibs_graphics_painter_sources$package$TextureSource$__size__sjs_js_Object__T__T__T__T__I($thiz, source, a, b, c, d) {
  var value = ((!(source[a] === (void 0))) ? source[a] : ((!(source[b] === (void 0))) ? source[b] : ((!(source[c] === (void 0))) ? source[c] : source[d])));
  return ((value === (void 0)) ? 0 : (value | 0));
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_sources$package$TextureSource$() {
}
$p = $c_Ltrivalibs_graphics_painter_sources$package$TextureSource$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_sources$package$TextureSource$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_sources$package$TextureSource$() {
}
$h_Ltrivalibs_graphics_painter_sources$package$TextureSource$.prototype = $p;
$p.kz = (function(source) {
  return ((!(!("data" in source))) && (!(!("format" in source))));
});
$p.kV = (function(queue, source, texture, width, height, flipY, premultipliedAlpha) {
  if (this.kz(source)) {
    var data = source.data;
    var $x_1 = data.buffer;
    var value = (data.byteOffset | 0);
    var value$1 = Math.imul(width, $m_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$().kd(source.format));
    queue.writeTexture(({
      "texture": texture
    }), $x_1, ({
      "offset": value,
      "bytesPerRow": value$1,
      "rowsPerImage": height
    }), ({
      "width": width,
      "height": height
    }));
  } else {
    queue.copyExternalImageToTexture(({
      "source": source,
      "flipY": flipY
    }), ({
      "texture": texture,
      "premultipliedAlpha": premultipliedAlpha
    }), ({
      "width": width,
      "height": height
    }));
  }
});
var $d_Ltrivalibs_graphics_painter_sources$package$TextureSource$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_sources$package$TextureSource$, "trivalibs.graphics.painter.sources$package$TextureSource$", ({
  dA: 1
}));
var $n_Ltrivalibs_graphics_painter_sources$package$TextureSource$;
function $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$() {
  if ((!$n_Ltrivalibs_graphics_painter_sources$package$TextureSource$)) {
    $n_Ltrivalibs_graphics_painter_sources$package$TextureSource$ = new $c_Ltrivalibs_graphics_painter_sources$package$TextureSource$();
  }
  return $n_Ltrivalibs_graphics_painter_sources$package$TextureSource$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController(cam, in$1, sensitivity, speed) {
  this.jf = null;
  this.Z = null;
  this.gm = 0.0;
  this.jg = 0.0;
  this.jf = cam;
  this.Z = in$1;
  this.gm = sensitivity;
  this.jg = speed;
}
$p = $c_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController;
/** @constructor */
function $h_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController() {
}
$h_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController.prototype = $p;
$p.cz = (function(tpf) {
  var dist = ((this.jg * tpf) / 1000.0);
  var forward = 0.0;
  if (((this.Z.aa.b0("KeyW") || this.Z.aa.b0("ArrowUp")) || (this.Z.gx.cu && (this.Z.aa.kH() === 1)))) {
    forward = (forward + dist);
  }
  if ((((this.Z.aa.b0("KeyS") || this.Z.aa.b0("ArrowDown")) || this.Z.aa.mv(2)) || (this.Z.aa.kH() >= 2))) {
    forward = (forward - dist);
  }
  var left = 0.0;
  if ((this.Z.aa.b0("KeyA") || this.Z.aa.b0("ArrowLeft"))) {
    left = (left + dist);
  }
  if ((this.Z.aa.b0("KeyD") || this.Z.aa.b0("ArrowRight"))) {
    left = (left - dist);
  }
  var up = 0.0;
  if (this.Z.aa.b0("Space")) {
    up = (up + dist);
  }
  if ((this.Z.aa.b0("ShiftLeft") || this.Z.aa.b0("ShiftRight"))) {
    up = (up - dist);
  }
  var drag = this.Z.gw.lQ();
  var deltaH = (((+drag.M()) * this.gm) / 1000.0);
  var deltaV = (((+drag.O()) * this.gm) / 1000.0);
  this.jf.mJ(forward, left, up, deltaH, deltaV);
});
var $d_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController = new $TypeData().i($c_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController, "trivalibs.graphics.scene.BasicFirstPersonCameraController", ({
  dB: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_scene_PerspectiveCamera(fov, aspect, near, far, rotH, rotV, pos, proj) {
  this.bL = 0.0;
  this.cr = 0.0;
  this.d2 = 0.0;
  this.d1 = 0.0;
  this.ap = 0.0;
  this.bM = 0.0;
  this.N = null;
  this.eY = null;
  this.bL = fov;
  this.cr = aspect;
  this.d2 = near;
  this.d1 = far;
  this.ap = rotH;
  this.bM = rotV;
  this.N = pos;
  this.eY = proj;
}
$p = $c_Ltrivalibs_graphics_scene_PerspectiveCamera.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_scene_PerspectiveCamera;
/** @constructor */
function $h_Ltrivalibs_graphics_scene_PerspectiveCamera() {
}
$h_Ltrivalibs_graphics_scene_PerspectiveCamera.prototype = $p;
$p.gW = (function(fov, aspect, near, far, rotH, rotV, pos) {
  var needsProj = ((((fov !== this.bL) || (aspect !== this.cr)) || (near !== this.d2)) || (far !== this.d1));
  this.bL = fov;
  this.cr = aspect;
  this.d2 = near;
  this.d1 = far;
  if ((rotH !== this.ap)) {
    this.ap = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().h6(rotH);
  }
  if ((rotV !== this.bM)) {
    this.bM = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().h4(rotV);
  }
  this.N = pos;
  if (needsProj) {
    this.eY = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__perspective__D__D__D__D__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().h5(this.bL, this.cr), aspect, near, far);
  }
});
$p.mJ = (function(forward, left, up, deltaH, deltaV) {
  if ((deltaH !== 0.0)) {
    this.ap = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().h6((this.ap + deltaH));
  }
  if ((deltaV !== 0.0)) {
    this.bM = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().h4((this.bM + deltaV));
  }
  if ((up !== 0.0)) {
    this.N = new $c_Ltrivalibs_graphics_math_cpu_Vec3(this.N.j, (this.N.n + up), this.N.l);
  }
  if ((forward !== 0.0)) {
    var v = this.N;
    var p$proxy1 = this.ap;
    var x$1 = (-(+Math.sin(p$proxy1)));
    var p$proxy2 = this.ap;
    var z$1 = (-(+Math.cos(p$proxy2)));
    var x$2 = 0.0;
    var y$1 = 0.0;
    var z$2 = 0.0;
    x$2 = x$1;
    y$1 = 0.0;
    z$2 = z$1;
    var x$3 = (x$2 * forward);
    var y$2 = (y$1 * forward);
    var z$3 = (z$2 * forward);
    var x$4 = 0.0;
    var y$3 = 0.0;
    var z$4 = 0.0;
    x$4 = x$3;
    y$3 = y$2;
    z$4 = z$3;
    this.N = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v.j + x$4), (v.n + y$3), (v.l + z$4));
  }
  if ((left !== 0.0)) {
    var v$1 = this.N;
    var p$proxy3 = this.ap;
    var x$6 = (-(+Math.cos(p$proxy3)));
    var p$proxy4 = this.ap;
    var z$6 = (+Math.sin(p$proxy4));
    var x$7 = 0.0;
    var y$5 = 0.0;
    var z$7 = 0.0;
    x$7 = x$6;
    y$5 = 0.0;
    z$7 = z$6;
    var x$8 = (x$7 * left);
    var y$6 = (y$5 * left);
    var z$8 = (z$7 * left);
    var x$9 = 0.0;
    var y$7 = 0.0;
    var z$9 = 0.0;
    x$9 = x$8;
    y$7 = y$6;
    z$9 = z$8;
    this.N = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$1.j + x$9), (v$1.n + y$7), (v$1.l + z$9));
  }
});
$p.nK = (function() {
  return new $c_Ltrivalibs_graphics_scene_Transform(this.N, $f_Ltrivalibs_graphics_math_cpu_QuatImmutableOps__quatMul__O__Ltrivalibs_graphics_math_Vec4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$(), $m_Ltrivalibs_graphics_math_cpu_Quat$().kt(this.ap), $m_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$(), $m_Ltrivalibs_graphics_math_cpu_Quat$().mf(this.bM)), new $c_Ltrivalibs_graphics_math_cpu_Vec3(1.0, 1.0, 1.0));
});
$p.kX = (function() {
  var $x_1 = $m_Ltrivalibs_graphics_math_cpu_Mat4$();
  var t = this.nK();
  return $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__inverse__O__Ltrivalibs_graphics_math_Mat4Base__O($x_1, $m_Ltrivalibs_graphics_math_cpu_Mat4$().mg(t.jj, t.jh, t.ji), $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$());
});
var $d_Ltrivalibs_graphics_scene_PerspectiveCamera = new $TypeData().i($c_Ltrivalibs_graphics_scene_PerspectiveCamera, "trivalibs.graphics.scene.PerspectiveCamera", ({
  dC: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_scene_PerspectiveCamera$() {
}
$p = $c_Ltrivalibs_graphics_scene_PerspectiveCamera$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_scene_PerspectiveCamera$;
/** @constructor */
function $h_Ltrivalibs_graphics_scene_PerspectiveCamera$() {
}
$h_Ltrivalibs_graphics_scene_PerspectiveCamera$.prototype = $p;
$p.h6 = (function(a) {
  var r = (a % 6.283185307179586);
  return ((r < 0.0) ? (r + 6.283185307179586) : r);
});
$p.h4 = (function(a) {
  return ((a < (-1.5707963267948966)) ? (-1.5707963267948966) : ((a > 1.5707963267948966) ? 1.5707963267948966 : a));
});
$p.h5 = (function(fov, aspect) {
  var p$proxy5 = (0.5 * fov);
  var p$proxy6 = ((+Math.tan(p$proxy5)) / (+Math.min(aspect, 1.0)));
  return (2.0 * (+Math.atan(p$proxy6)));
});
$p.lg = (function(fov, aspect, near, far, rotH, rotV, pos) {
  var proj = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__perspective__D__D__D__D__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), this.h5(fov, aspect), aspect, near, far);
  return new $c_Ltrivalibs_graphics_scene_PerspectiveCamera(fov, aspect, near, far, this.h6(rotH), this.h4(rotV), pos, proj);
});
var $d_Ltrivalibs_graphics_scene_PerspectiveCamera$ = new $TypeData().i($c_Ltrivalibs_graphics_scene_PerspectiveCamera$, "trivalibs.graphics.scene.PerspectiveCamera$", ({
  dD: 1
}));
var $n_Ltrivalibs_graphics_scene_PerspectiveCamera$;
function $m_Ltrivalibs_graphics_scene_PerspectiveCamera$() {
  if ((!$n_Ltrivalibs_graphics_scene_PerspectiveCamera$)) {
    $n_Ltrivalibs_graphics_scene_PerspectiveCamera$ = new $c_Ltrivalibs_graphics_scene_PerspectiveCamera$();
  }
  return $n_Ltrivalibs_graphics_scene_PerspectiveCamera$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_scene_Transform(translation, rotation, scale) {
  this.jj = null;
  this.jh = null;
  this.ji = null;
  this.jj = translation;
  this.jh = rotation;
  this.ji = scale;
}
$p = $c_Ltrivalibs_graphics_scene_Transform.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_scene_Transform;
/** @constructor */
function $h_Ltrivalibs_graphics_scene_Transform() {
}
$h_Ltrivalibs_graphics_scene_Transform.prototype = $p;
var $d_Ltrivalibs_graphics_scene_Transform = new $TypeData().i($c_Ltrivalibs_graphics_scene_Transform, "trivalibs.graphics.scene.Transform", ({
  dE: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaBuiltins() {
  this.d3 = null;
  this.eZ = null;
  this.d3 = [];
  this.eZ = [];
}
$p = $c_Ltrivalibs_graphics_shader_SchemaBuiltins.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaBuiltins;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaBuiltins() {
}
$h_Ltrivalibs_graphics_shader_SchemaBuiltins.prototype = $p;
$p.e8 = (function(name, tpe) {
  this.d3.push(name);
  this.eZ.push(tpe);
  return this;
});
var $d_Ltrivalibs_graphics_shader_SchemaBuiltins = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaBuiltins, "trivalibs.graphics.shader.SchemaBuiltins", ({
  dF: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaFields() {
  this.E = null;
  this.br = null;
  this.dX = null;
  this.E = [];
  this.br = [];
  this.dX = [];
}
$p = $c_Ltrivalibs_graphics_shader_SchemaFields.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaFields;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaFields() {
}
$h_Ltrivalibs_graphics_shader_SchemaFields.prototype = $p;
$p.c = (function(name, tpe, vis) {
  this.E.push(name);
  this.br.push(tpe);
  this.dX.push(vis);
  return this;
});
var $d_Ltrivalibs_graphics_shader_SchemaFields = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaFields, "trivalibs.graphics.shader.SchemaFields", ({
  dG: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaFields$() {
  this.cb = null;
  this.jm = null;
  this.jk = null;
  this.aV = null;
  this.jl = null;
  this.V = null;
  this.aU = null;
  this.az = null;
  $n_Ltrivalibs_graphics_shader_SchemaFields$ = this;
  this.cb = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().e8("vertexIndex", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$()).e8("instanceIndex", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$());
  this.jm = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().e8("position", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$());
  this.jk = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().e8("frontFacing", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$());
  this.aV = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().e8("vertex_index", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$());
  this.jl = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins();
  this.V = new $c_Ltrivalibs_graphics_shader_SchemaFields().c("color", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 0);
  this.aU = new $c_Ltrivalibs_graphics_shader_SchemaFields().c("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
  this.az = new $c_Ltrivalibs_graphics_shader_SchemaFields();
}
$p = $c_Ltrivalibs_graphics_shader_SchemaFields$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaFields$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaFields$() {
}
$h_Ltrivalibs_graphics_shader_SchemaFields$.prototype = $p;
var $d_Ltrivalibs_graphics_shader_SchemaFields$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaFields$, "trivalibs.graphics.shader.SchemaFields$", ({
  dH: 1
}));
var $n_Ltrivalibs_graphics_shader_SchemaFields$;
function $m_Ltrivalibs_graphics_shader_SchemaFields$() {
  if ((!$n_Ltrivalibs_graphics_shader_SchemaFields$)) {
    $n_Ltrivalibs_graphics_shader_SchemaFields$ = new $c_Ltrivalibs_graphics_shader_SchemaFields$();
  }
  return $n_Ltrivalibs_graphics_shader_SchemaFields$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_AssignTarget(target) {
  this.w = null;
  this.w = target;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_AssignTarget.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_AssignTarget;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_AssignTarget() {
}
$h_Ltrivalibs_graphics_shader_dsl_AssignTarget.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_AssignTarget = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_AssignTarget, "trivalibs.graphics.shader.dsl.AssignTarget", ({
  dM: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_FnRegistry() {
  this.gn = null;
  this.F = null;
  this.gn = ({});
  this.F = [];
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FnRegistry() {
}
$h_Ltrivalibs_graphics_shader_dsl_FnRegistry.prototype = $p;
$p.kW = (function(d) {
  if ((!(!(!(!(!this.gn.hasOwnProperty(d.al))))))) {
    this.gn[d.al] = true;
    var array = d.d5;
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      this.kW(array[i]);
      i = ((1 + i) | 0);
    }
    this.F.push(d);
  }
});
var $d_Ltrivalibs_graphics_shader_dsl_FnRegistry = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FnRegistry, "trivalibs.graphics.shader.dsl.FnRegistry", ({
  dN: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$() {
  this.h = null;
  this.h = null;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FnRegistry$() {
}
$h_Ltrivalibs_graphics_shader_dsl_FnRegistry$.prototype = $p;
$p.kT = (function(d) {
  var r = this.h;
  if ((r !== null)) {
    r.kW(d);
  }
});
var $d_Ltrivalibs_graphics_shader_dsl_FnRegistry$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FnRegistry$, "trivalibs.graphics.shader.dsl.FnRegistry$", ({
  dO: 1
}));
var $n_Ltrivalibs_graphics_shader_dsl_FnRegistry$;
function $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$() {
  if ((!$n_Ltrivalibs_graphics_shader_dsl_FnRegistry$)) {
    $n_Ltrivalibs_graphics_shader_dsl_FnRegistry$ = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$();
  }
  return $n_Ltrivalibs_graphics_shader_dsl_FnRegistry$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(in$1, out, bindings, textures) {
  this.G = null;
  this.W = null;
  this.t = null;
  this.l8 = null;
  this.d4 = null;
  this.G = in$1;
  this.W = out;
  this.t = bindings;
  this.l8 = textures;
  this.d4 = ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "in.position"));
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FragmentCtx() {
}
$h_Ltrivalibs_graphics_shader_dsl_FragmentCtx.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_FragmentCtx = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FragmentCtx, "trivalibs.graphics.shader.dsl.FragmentCtx", ({
  dP: 1
}));
function $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, data) {
  if ((!(!(!(!(!$thiz.go.hasOwnProperty(data.al))))))) {
    var dict = $thiz.go;
    var key = data.al;
    dict[key] = true;
    var array = data.d5;
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, array[i]);
      i = ((1 + i) | 0);
    }
    $thiz.gp.push(data.f0);
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_LayerProgram() {
  this.K = null;
  this.gp = null;
  this.go = null;
  this.K = "";
  this.gp = [];
  this.go = ({});
}
$p = $c_Ltrivalibs_graphics_shader_dsl_LayerProgram.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_LayerProgram;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_LayerProgram() {
}
$h_Ltrivalibs_graphics_shader_dsl_LayerProgram.prototype = $p;
$p.Y = (function() {
  return this.gp.join("\n\n");
});
var $d_Ltrivalibs_graphics_shader_dsl_LayerProgram = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_LayerProgram, "trivalibs.graphics.shader.dsl.LayerProgram", ({
  dQ: 1
}));
function $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, data) {
  if ((!(!(!(!(!$thiz.gq.hasOwnProperty(data.al))))))) {
    var dict = $thiz.gq;
    var key = data.al;
    dict[key] = true;
    var array = data.d5;
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, array[i]);
      i = ((1 + i) | 0);
    }
    $thiz.gr.push(data.f0);
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_Program() {
  this.aA = null;
  this.a9 = null;
  this.gr = null;
  this.gq = null;
  this.aA = "";
  this.a9 = "";
  this.gr = [];
  this.gq = ({});
}
$p = $c_Ltrivalibs_graphics_shader_dsl_Program.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_Program;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_Program() {
}
$h_Ltrivalibs_graphics_shader_dsl_Program.prototype = $p;
$p.Y = (function() {
  return this.gr.join("\n\n");
});
var $d_Ltrivalibs_graphics_shader_dsl_Program = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_Program, "trivalibs.graphics.shader.dsl.Program", ({
  dR: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(in$1, out, bindings, textures) {
  this.bs = null;
  this.aW = null;
  this.dY = null;
  this.bs = in$1;
  this.aW = out;
  this.dY = bindings;
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
}
$p = $c_Ltrivalibs_graphics_shader_dsl_VertexCtx.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_VertexCtx;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_VertexCtx() {
}
$h_Ltrivalibs_graphics_shader_dsl_VertexCtx.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_VertexCtx = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_VertexCtx, "trivalibs.graphics.shader.dsl.VertexCtx", ({
  dV: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_WgslFnData(name, src, deps) {
  this.al = null;
  this.f0 = null;
  this.d5 = null;
  this.al = name;
  this.f0 = src;
  this.d5 = deps;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_WgslFnData.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_WgslFnData;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_WgslFnData() {
}
$h_Ltrivalibs_graphics_shader_dsl_WgslFnData.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_WgslFnData = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_WgslFnData, "trivalibs.graphics.shader.dsl.WgslFnData", ({
  dX: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_WgslFnData$() {
}
$p = $c_Ltrivalibs_graphics_shader_dsl_WgslFnData$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_WgslFnData$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_WgslFnData$() {
}
$h_Ltrivalibs_graphics_shader_dsl_WgslFnData$.prototype = $p;
$p.ac = (function() {
  return [];
});
var $d_Ltrivalibs_graphics_shader_dsl_WgslFnData$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_WgslFnData$, "trivalibs.graphics.shader.dsl.WgslFnData$", ({
  dY: 1
}));
var $n_Ltrivalibs_graphics_shader_dsl_WgslFnData$;
function $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$() {
  if ((!$n_Ltrivalibs_graphics_shader_dsl_WgslFnData$)) {
    $n_Ltrivalibs_graphics_shader_dsl_WgslFnData$ = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData$();
  }
  return $n_Ltrivalibs_graphics_shader_dsl_WgslFnData$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$() {
}
$p = $c_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$() {
}
$h_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$.prototype = $p;
$p.dh = (function(fn, ds) {
  var seen = ({});
  var merged = [];
  var i = 0;
  while ((i < (fn.d5.length | 0))) {
    var d = fn.d5[i];
    if ((!(!(!(!(!seen.hasOwnProperty(d.al))))))) {
      seen[d.al] = true;
      merged.push(d);
    }
    i = ((1 + i) | 0);
  }
  ds.kq(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((d$3) => {
    if ((!(!(!(!(!seen.hasOwnProperty(d$3.al))))))) {
      seen[d$3.al] = true;
      merged.push(d$3);
    }
  })));
  return new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData(fn.al, fn.f0, merged);
});
$p.gG = (function(fn, a1, a2, a3, a4) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().kT(fn);
  return (((((((((fn.al + "(") + a1) + ", ") + a2) + ", ") + a3) + ", ") + a4) + ")");
});
$p.f7 = (function(fn, a1, a2, a3, a4, a5) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().kT(fn);
  return (((((((((((fn.al + "(") + a1) + ", ") + a2) + ", ") + a3) + ", ") + a4) + ", ") + a5) + ")");
});
var $d_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$, "trivalibs.graphics.shader.dsl.fn$package$WgslFn$", ({
  dZ: 1
}));
var $n_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$;
function $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$() {
  if ((!$n_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$)) {
    $n_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$ = new $c_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
  }
  return $n_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_layouts$() {
}
$p = $c_Ltrivalibs_graphics_shader_layouts$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_layouts$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_layouts$() {
}
$h_Ltrivalibs_graphics_shader_layouts$.prototype = $p;
$p.lM = (function(device, bindGroupLayouts) {
  return device.createPipelineLayout(({
    "bindGroupLayouts": bindGroupLayouts
  }));
});
var $d_Ltrivalibs_graphics_shader_layouts$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_layouts$, "trivalibs.graphics.shader.layouts$", ({
  e0: 1
}));
var $n_Ltrivalibs_graphics_shader_layouts$;
function $m_Ltrivalibs_graphics_shader_layouts$() {
  if ((!$n_Ltrivalibs_graphics_shader_layouts$)) {
    $n_Ltrivalibs_graphics_shader_layouts$ = new $c_Ltrivalibs_graphics_shader_layouts$();
  }
  return $n_Ltrivalibs_graphics_shader_layouts$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_lib_blur_Blur$() {
}
$p = $c_Ltrivalibs_graphics_shader_lib_blur_Blur$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_blur_Blur$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_blur_Blur$() {
}
$h_Ltrivalibs_graphics_shader_lib_blur_Blur$.prototype = $p;
$p.ly = (function(tex, s, uv, radius, res) {
  if ((res === null)) {
    var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy1 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$().lA();
    var s$proxy1 = WgslFn$_this.gG(fn$proxy1, tex, s, uv, radius);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy1);
  } else {
    var WgslFn$_this$2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy2 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$().lz();
    var s$proxy2 = WgslFn$_this$2.f7(fn$proxy2, tex, s, uv, res, radius);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy2);
  }
});
$p.nD = (function(tex, s, uv, radius, res) {
  if ((res === null)) {
    var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy3 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$().nF();
    var s$proxy3 = WgslFn$_this.gG(fn$proxy3, tex, s, uv, radius);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy3);
  } else {
    var WgslFn$_this$2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy4 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$().nE();
    var s$proxy4 = WgslFn$_this$2.f7(fn$proxy4, tex, s, uv, res, radius);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy4);
  }
});
var $d_Ltrivalibs_graphics_shader_lib_blur_Blur$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_blur_Blur$, "trivalibs.graphics.shader.lib.blur.Blur$", ({
  e1: 1
}));
var $n_Ltrivalibs_graphics_shader_lib_blur_Blur$;
function $m_Ltrivalibs_graphics_shader_lib_blur_Blur$() {
  if ((!$n_Ltrivalibs_graphics_shader_lib_blur_Blur$)) {
    $n_Ltrivalibs_graphics_shader_lib_blur_Blur$ = new $c_Ltrivalibs_graphics_shader_lib_blur_Blur$();
  }
  return $n_Ltrivalibs_graphics_shader_lib_blur_Blur$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$() {
  this.js = null;
  this.jt = false;
  this.jo = null;
  this.jr = false;
  this.ju = null;
  this.jx = false;
  this.jp = null;
  this.jq = false;
  this.jv = null;
  this.jw = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$.prototype = $p;
$p.mh = (function() {
  if ((!this.jt)) {
    this.js = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("blur_gaussian_9", "fn blur_gaussian_9(tex: texture_2d<f32>, s: sampler, uv: vec2<f32>, res: vec2<f32>, dir: vec2<f32>) -> vec4<f32> {\n  let off1 = vec2<f32>(1.3846153846) * dir / res;\n    let off2 = vec2<f32>(3.2307692308) * dir / res;\n    var color = textureSample(tex, s, uv) * 0.2270270270;\n    color += textureSample(tex, s, uv + off1) * 0.3162162162;\n    color += textureSample(tex, s, uv - off1) * 0.3162162162;\n    color += textureSample(tex, s, uv + off2) * 0.0702702703;\n    color += textureSample(tex, s, uv - off2) * 0.0702702703;\n    return color;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().ac());
    this.jt = true;
  }
  return this.js;
});
$p.lz = (function() {
  if ((!this.jr)) {
    this.jo = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("blur_box_2d", "fn blur_box_2d(tex: texture_2d<f32>, s: sampler, uv: vec2<f32>, res: vec2<f32>, radius: f32) -> vec4<f32> {\n  let o = vec2<f32>(radius) / res;\n    var color = textureSample(tex, s, uv - o);\n    color += textureSample(tex, s, uv + vec2<f32>(o.x, -o.y));\n    color += textureSample(tex, s, uv + vec2<f32>(-o.x, o.y));\n    color += textureSample(tex, s, uv + o);\n    return color * 0.25;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().ac());
    this.jr = true;
  }
  return this.jo;
});
$p.nE = (function() {
  if ((!this.jx)) {
    this.ju = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("blur_tent_2d", "fn blur_tent_2d(tex: texture_2d<f32>, s: sampler, uv: vec2<f32>, res: vec2<f32>, radius: f32) -> vec4<f32> {\n  let o = vec2<f32>(radius) / res;\n    var color = textureSample(tex, s, uv) * 0.25;\n    color += (textureSample(tex, s, uv + vec2<f32>(0.0, o.y)) + textureSample(tex, s, uv + vec2<f32>(0.0, -o.y)) + textureSample(tex, s, uv + vec2<f32>(o.x, 0.0)) + textureSample(tex, s, uv + vec2<f32>(-o.x, 0.0))) * 0.125;\n    color += (textureSample(tex, s, uv + o) + textureSample(tex, s, uv + vec2<f32>(-o.x, o.y)) + textureSample(tex, s, uv + vec2<f32>(o.x, -o.y)) + textureSample(tex, s, uv - o)) * 0.0625;\n    return color;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().ac());
    this.jx = true;
  }
  return this.ju;
});
$p.lA = (function() {
  if ((!this.jq)) {
    this.jp = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("blur_box_2d_auto", "fn blur_box_2d_auto(tex: texture_2d<f32>, s: sampler, uv: vec2<f32>, radius: f32) -> vec4<f32> {\n  let o = vec2<f32>(radius) / vec2<f32>(textureDimensions(tex));\n    var color = textureSample(tex, s, uv - o);\n    color += textureSample(tex, s, uv + vec2<f32>(o.x, -o.y));\n    color += textureSample(tex, s, uv + vec2<f32>(-o.x, o.y));\n    color += textureSample(tex, s, uv + o);\n    return color * 0.25;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().ac());
    this.jq = true;
  }
  return this.jp;
});
$p.nF = (function() {
  if ((!this.jw)) {
    this.jv = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("blur_tent_2d_auto", "fn blur_tent_2d_auto(tex: texture_2d<f32>, s: sampler, uv: vec2<f32>, radius: f32) -> vec4<f32> {\n  let o = vec2<f32>(radius) / vec2<f32>(textureDimensions(tex));\n    var color = textureSample(tex, s, uv) * 0.25;\n    color += (textureSample(tex, s, uv + vec2<f32>(0.0, o.y)) + textureSample(tex, s, uv + vec2<f32>(0.0, -o.y)) + textureSample(tex, s, uv + vec2<f32>(o.x, 0.0)) + textureSample(tex, s, uv + vec2<f32>(-o.x, 0.0))) * 0.125;\n    color += (textureSample(tex, s, uv + o) + textureSample(tex, s, uv + vec2<f32>(-o.x, o.y)) + textureSample(tex, s, uv + vec2<f32>(o.x, -o.y)) + textureSample(tex, s, uv - o)) * 0.0625;\n    return color;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().ac());
    this.jw = true;
  }
  return this.jv;
});
var $d_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$, "trivalibs.graphics.shader.lib.blur.Blur$wgsl$", ({
  e2: 1
}));
var $n_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$;
function $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$() {
  if ((!$n_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$)) {
    $n_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$ = new $c_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$();
  }
  return $n_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$() {
  this.jy = null;
  this.jz = false;
  this.jA = null;
  this.jB = false;
  this.jC = null;
  this.jD = false;
  this.jG = null;
  this.jH = false;
  this.jE = null;
  this.jF = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$() {
}
$h_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$.prototype = $p;
$p.kD = (function() {
  if ((!this.jz)) {
    this.jy = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_mod289_3", "fn noise_mod289_3(x: vec3<f32>) -> vec3<f32> {\n  return x - floor(x * (1.0 / 289.0)) * 289.0;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().ac());
    this.jz = true;
  }
  return this.jy;
});
$p.mI = (function() {
  if ((!this.jB)) {
    this.jA = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_mod289_4", "fn noise_mod289_4(x: vec4<f32>) -> vec4<f32> {\n  return x - floor(x * (1.0 / 289.0)) * 289.0;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().ac());
    this.jB = true;
  }
  return this.jA;
});
$p.kF = (function() {
  if ((!this.jD)) {
    this.jC = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().dh(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_permute_4", "fn noise_permute_4(x: vec4<f32>) -> vec4<f32> {\n  return noise_mod289_4(((x * 34.0) + 10.0) * x);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().ac()), new $c_sjsr_WrappedVarArgs([this.mI()]));
    this.jD = true;
  }
  return this.jC;
});
$p.kP = (function() {
  if ((!this.jH)) {
    this.jG = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_taylor_inv_sqrt_4", "fn noise_taylor_inv_sqrt_4(r: vec4<f32>) -> vec4<f32> {\n  return 1.79284291400159 - 0.85373472095314 * r;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().ac());
    this.jH = true;
  }
  return this.jG;
});
$p.nn = (function() {
  if ((!this.jF)) {
    this.jE = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().dh(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_seed_offsets", "fn noise_seed_offsets(seed: f32) -> vec2<f32> {\n  let h = hash1i(bitcast<u32>(seed));\n  return vec2<f32>(f32(h % 289u), f32((h / 289u) % 289u));\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().ac()), new $c_sjsr_WrappedVarArgs([$m_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$().mm()]));
    this.jF = true;
  }
  return this.jE;
});
var $d_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$, "trivalibs.graphics.shader.lib.noise.NoiseCommon$", ({
  e3: 1
}));
var $n_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$;
function $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$() {
  if ((!$n_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$)) {
    $n_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$ = new $c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$();
  }
  return $n_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$() {
}
$p = $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_noise_Simplex$() {
}
$h_Ltrivalibs_graphics_shader_lib_noise_Simplex$.prototype = $p;
$p.fb = (function(pos, octaves, lacunarity, gain, seed) {
  if ((seed === null)) {
    var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy9 = $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$().m7();
    var a2$proxy6 = $m_Ltrivalibs_graphics_lib_args$package$().kR(octaves);
    var s$proxy9 = WgslFn$_this.gG(fn$proxy9, pos, a2$proxy6, lacunarity, gain);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy9);
  } else {
    var WgslFn$_this$2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy10 = $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$().m8();
    var a2$proxy7 = $m_Ltrivalibs_graphics_lib_args$package$().kR(octaves);
    var s$proxy10 = WgslFn$_this$2.f7(fn$proxy10, pos, a2$proxy7, lacunarity, gain, seed);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy10);
  }
});
var $d_Ltrivalibs_graphics_shader_lib_noise_Simplex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_Simplex$, "trivalibs.graphics.shader.lib.noise.Simplex$", ({
  e4: 1
}));
var $n_Ltrivalibs_graphics_shader_lib_noise_Simplex$;
function $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$() {
  if ((!$n_Ltrivalibs_graphics_shader_lib_noise_Simplex$)) {
    $n_Ltrivalibs_graphics_shader_lib_noise_Simplex$ = new $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$();
  }
  return $n_Ltrivalibs_graphics_shader_lib_noise_Simplex$;
}
function $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__body3__Z__T($thiz, seeded) {
  return (("  let C = vec2<f32>(1.0 / 6.0, 1.0 / 3.0);\n  let D = vec4<f32>(0.0, 0.5, 1.0, 2.0);\n  var i = floor(v + dot(v, C.yyy));\n  let x0 = v - i + dot(i, C.xxx);\n  let g = step(x0.yzx, x0.xyz);\n  let l = 1.0 - g;\n  let i1 = min(g.xyz, l.zxy);\n  let i2 = max(g.xyz, l.zxy);\n  let x1 = x0 - i1 + C.xxx;\n  let x2 = x0 - i2 + C.yyy;\n  let x3 = x0 - D.yyy;\n  i = noise_mod289_3(i);\n  var p = noise_permute_4(noise_permute_4(noise_permute_4(i.z + vec4<f32>(0.0, i1.z, i2.z, 1.0)) + i.y + vec4<f32>(0.0, i1.y, i2.y, 1.0)) + i.x + vec4<f32>(0.0, i1.x, i2.x, 1.0));\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__seedStage__Z__T__T__T($thiz, seeded, "p", "noise_permute_4")) + "  let n_ = 0.142857142857;\n  let ns = n_ * D.wyz - D.xzx;\n  let j = p - 49.0 * floor(p * ns.z * ns.z);\n  let x_ = floor(j * ns.z);\n  let y_ = floor(j - 7.0 * x_);\n  let x = x_ * ns.x + ns.yyyy;\n  let y = y_ * ns.x + ns.yyyy;\n  let h = 1.0 - abs(x) - abs(y);\n  let b0 = vec4<f32>(x.xy, y.xy);\n  let b1 = vec4<f32>(x.zw, y.zw);\n  let s0 = floor(b0) * 2.0 + 1.0;\n  let s1 = floor(b1) * 2.0 + 1.0;\n  let sh = -step(h, vec4<f32>(0.0));\n  let a0 = b0.xzyw + s0.xzyw * sh.xxyy;\n  let a1 = b1.xzyw + s1.xzyw * sh.zzww;\n  var p0 = vec3<f32>(a0.xy, h.x);\n  var p1 = vec3<f32>(a0.zw, h.y);\n  var p2 = vec3<f32>(a1.xy, h.z);\n  var p3 = vec3<f32>(a1.zw, h.w);\n  let norm = noise_taylor_inv_sqrt_4(vec4<f32>(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));\n  p0 = p0 * norm.x;\n  p1 = p1 * norm.y;\n  p2 = p2 * norm.z;\n  p3 = p3 * norm.w;\n  var m = max(0.5 - vec4<f32>(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), vec4<f32>(0.0));\n  m = m * m;\n  return 105.0 * dot(m * m, vec4<f32>(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));");
}
function $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__seedStage__Z__T__T__T($thiz, seeded, v, permute) {
  return (seeded ? (((((((("  " + v) + " = ") + permute) + "(") + permute) + "(") + v) + " + so.x) + so.y);\n") : "");
}
function $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__fbmBody__T__Z__T($thiz, noise, seeded) {
  var sample = (seeded ? (noise + "(v * frequency, vec2<f32>((so.x + f32(i)) % 289.0, so.y))") : (noise + "(v * frequency)"));
  return ((((seeded ? "  let so = noise_seed_offsets(seed);\n" : "") + "  var sum = 0.0;\n  var amplitude = 1.0;\n  var total = 0.0;\n  var frequency = 1.0;\n  for (var i = 0; i < octaves; i += 1) {\n    sum += ") + sample) + " * amplitude;\n    total += amplitude;\n    amplitude *= gain;\n    frequency *= lacunarity;\n  }\n  return sum / total;");
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$() {
  this.jM = null;
  this.jP = false;
  this.jN = null;
  this.jO = false;
  this.jI = null;
  this.jL = false;
  this.jJ = null;
  this.jK = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$.prototype = $p;
$p.mP = (function() {
  if ((!this.jP)) {
    this.jM = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().dh(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_noise_3d", (("fn simplex_noise_3d(v: vec3<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__body3__Z__T(this, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().ac()), new $c_sjsr_WrappedVarArgs([$m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().kD(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().kF(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().kP()]));
    this.jP = true;
  }
  return this.jM;
});
$p.mQ = (function() {
  if ((!this.jO)) {
    this.jN = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().dh(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_noise_3d_so", (("fn simplex_noise_3d_so(v: vec3<f32>, so: vec2<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__body3__Z__T(this, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().ac()), new $c_sjsr_WrappedVarArgs([$m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().kD(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().kF(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().kP()]));
    this.jO = true;
  }
  return this.jN;
});
$p.m7 = (function() {
  if ((!this.jL)) {
    this.jI = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().dh(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_fbm_3d", (("fn simplex_fbm_3d(v: vec3<f32>, octaves: i32, lacunarity: f32, gain: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__fbmBody__T__Z__T(this, "simplex_noise_3d", false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().ac()), new $c_sjsr_WrappedVarArgs([this.mP()]));
    this.jL = true;
  }
  return this.jI;
});
$p.m8 = (function() {
  if ((!this.jK)) {
    this.jJ = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().dh(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_fbm_3d_seeded", (("fn simplex_fbm_3d_seeded(v: vec3<f32>, octaves: i32, lacunarity: f32, gain: f32, seed: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__fbmBody__T__Z__T(this, "simplex_noise_3d_so", true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().ac()), new $c_sjsr_WrappedVarArgs([this.mQ(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().nn()]));
    this.jK = true;
  }
  return this.jJ;
});
var $d_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$, "trivalibs.graphics.shader.lib.noise.Simplex$wgsl$", ({
  e5: 1
}));
var $n_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$;
function $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$() {
  if ((!$n_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$)) {
    $n_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$ = new $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$();
  }
  return $n_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$() {
  this.jQ = null;
  this.jR = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$.prototype = $p;
$p.mm = (function() {
  if ((!this.jR)) {
    this.jQ = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("hash1i", "fn hash1i(x: u32) -> u32 {\n  var v = x;\n    v ^= v >> 16u;\n    v = v * 0x21f0aaadu;\n    v ^= v >> 15u;\n    v = v * 0xd35a2d97u;\n    return v ^ (v >> 15u);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().ac());
    this.jR = true;
  }
  return this.jQ;
});
var $d_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$, "trivalibs.graphics.shader.lib.random.Hash$wgsl$", ({
  e6: 1
}));
var $n_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$;
function $m_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$() {
  if ((!$n_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$)) {
    $n_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$ = new $c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$();
  }
  return $n_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_schemaGen$() {
}
$p = $c_Ltrivalibs_graphics_shader_schemaGen$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_schemaGen$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_schemaGen$() {
}
$h_Ltrivalibs_graphics_shader_schemaGen$.prototype = $p;
$p.h0 = (function(name, locations, builtins) {
  var lines = [];
  var i = 0;
  while ((i < (locations.E.length | 0))) {
    lines.push((((((("  @location(" + i) + ") ") + locations.E[i]) + ": ") + locations.br[i].bz()) + ","));
    i = ((1 + i) | 0);
  }
  i = 0;
  while ((i < (builtins.d3.length | 0))) {
    var b = builtins.eZ[i];
    lines.push((((((("  @builtin(" + b.ei()) + ") ") + builtins.d3[i]) + ": ") + b.ej()) + ","));
    i = ((1 + i) | 0);
  }
  return (((lines.length | 0) === 0) ? "" : (((("struct " + name) + " {\n") + lines.join("\n")) + "\n}"));
});
$p.md = (function(builtins) {
  var s = "";
  var i = 0;
  while ((i < (builtins.d3.length | 0))) {
    var b = builtins.eZ[i];
    s = ((s + ((((", @builtin(" + b.ei()) + ") ") + builtins.d3[i]) + ": ")) + b.ej());
    i = ((1 + i) | 0);
  }
  return s;
});
$p.nL = (function(groups) {
  var decls = [];
  var g = 0;
  while ((g < (groups.length | 0))) {
    var f = groups[g];
    var i = 0;
    while ((i < (f.E.length | 0))) {
      var name = f.E[i];
      var t = f.br[i];
      decls.push((t.bO() ? (((((("@group(" + g) + ") @binding(") + i) + ") var ") + name) + ": sampler;") : (((((((("@group(" + g) + ") @binding(") + i) + ") var<uniform> ") + name) + ": ") + t.bz()) + ";")));
      i = ((1 + i) | 0);
    }
    g = ((1 + g) | 0);
  }
  return decls.join("\n");
});
$p.mY = (function(panels) {
  var decls = [];
  var i = 0;
  while ((i < (panels.E.length | 0))) {
    decls.push((((((("@group(1) @binding(" + i) + ") var ") + panels.E[i]) + ": ") + panels.br[i].bz()) + ";"));
    i = ((1 + i) | 0);
  }
  return decls.join("\n");
});
$p.ns = (function(attribs, vertBuiltinIn, varyings, vertBuiltinOut, fragBuiltinIn, fragOut, uniformGroups, helperFns, vertexBody, fragmentBody) {
  var all = [this.h0("VertexInput", attribs, vertBuiltinIn), this.h0("VertexOutput", varyings, vertBuiltinOut), this.h0("FragmentOutput", fragOut, $m_Ltrivalibs_graphics_shader_SchemaFields$().jl), this.nL(uniformGroups), helperFns, (("@vertex\nfn vs_main(in: VertexInput) -> VertexOutput {\n  var out: VertexOutput;\n" + vertexBody) + "\n  return out;\n}"), (((("@fragment\nfn fs_main(in: VertexOutput" + this.md(fragBuiltinIn)) + ") -> FragmentOutput {\n  var out: FragmentOutput;\n") + fragmentBody) + "\n  return out;\n}")];
  var parts = [];
  var i = 0;
  while ((i < (all.length | 0))) {
    if ((all[i].length > 0)) {
      parts.push(all[i]);
    }
    i = ((1 + i) | 0);
  }
  return parts.join("\n\n");
});
$p.nO = (function(attribs, vertex) {
  var offsets = [];
  var stride = 0;
  var i = 0;
  while ((i < (vertex.E.length | 0))) {
    offsets.push((stride << 2));
    stride = ((stride + vertex.br[i].eb()) | 0);
    i = ((1 + i) | 0);
  }
  if (((vertex.E.length | 0) > 0)) {
    var x = vertex.E[0];
    var named = (!((x !== null) && $dp_equals__O__Z(x, "")));
  } else {
    var named = false;
  }
  var attributes = [];
  i = 0;
  while ((i < (attribs.E.length | 0))) {
    var field = (named ? $m_sjs_js_ArrayOps$().gQ(vertex.E, attribs.E[i], 0) : i);
    var value = i;
    var value$1 = (offsets[field] | 0);
    var s = attribs.br[i].dg();
    attributes.push(({
      "shaderLocation": value,
      "offset": value$1,
      "format": s
    }));
    i = ((1 + i) | 0);
  }
  var value$2 = (stride << 2);
  return ({
    "arrayStride": value$2,
    "attributes": attributes
  });
});
$p.lt = (function(uniforms) {
  var entries = [];
  var i = 0;
  while ((i < (uniforms.E.length | 0))) {
    if (uniforms.br[i].bO()) {
      var value = i;
      var value$1 = (uniforms.dX[i] | 0);
      var _2 = ({});
      var $x_1 = ({
        "binding": value,
        "visibility": value$1,
        "sampler": _2
      });
    } else {
      var value$2 = i;
      var value$3 = (uniforms.dX[i] | 0);
      var _2$1 = ({
        "type": "uniform"
      });
      var $x_1 = ({
        "binding": value$2,
        "visibility": value$3,
        "buffer": _2$1
      });
    }
    entries.push($x_1);
    i = ((1 + i) | 0);
  }
  return entries;
});
$p.lu = (function(device, groups) {
  var out = [];
  var g = 0;
  while ((g < (groups.length | 0))) {
    var _2 = this.lt(groups[g]);
    var $x_1 = device.createBindGroupLayout(({
      "entries": _2
    }));
    out.push($x_1);
    g = ((1 + g) | 0);
  }
  return out;
});
$p.mX = (function(device, panels) {
  if (((panels.E.length | 0) === 0)) {
    return null;
  } else {
    var entries = [];
    var i = 0;
    while ((i < (panels.E.length | 0))) {
      var value = i;
      var value$1 = (panels.dX[i] | 0);
      var _2 = (panels.br[i].ce() ? ({
        "sampleType": "depth"
      }) : ({}));
      entries.push(({
        "binding": value,
        "visibility": value$1,
        "texture": _2
      }));
      i = ((1 + i) | 0);
    }
    return device.createBindGroupLayout(({
      "entries": entries
    }));
  }
});
$p.ky = (function(fields) {
  var dict = ({});
  var i = 0;
  while ((i < (fields.E.length | 0))) {
    var key$proxy1 = fields.E[i];
    var value$proxy1 = i;
    dict[key$proxy1] = value$proxy1;
    i = ((1 + i) | 0);
  }
  return dict;
});
var $d_Ltrivalibs_graphics_shader_schemaGen$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_schemaGen$, "trivalibs.graphics.shader.schemaGen$", ({
  e7: 1
}));
var $n_Ltrivalibs_graphics_shader_schemaGen$;
function $m_Ltrivalibs_graphics_shader_schemaGen$() {
  if ((!$n_Ltrivalibs_graphics_shader_schemaGen$)) {
    $n_Ltrivalibs_graphics_shader_schemaGen$ = new $c_Ltrivalibs_graphics_shader_schemaGen$();
  }
  return $n_Ltrivalibs_graphics_shader_schemaGen$;
}
/** @constructor */
function $c_Ltrivalibs_utils_animation_Animator(frame, onFpsCallback) {
  this.jS = null;
  this.gu = null;
  this.e0 = 0;
  this.e1 = 0.0;
  this.f1 = 0.0;
  this.f2 = 0.0;
  this.gv = false;
  this.jS = frame;
  this.gu = onFpsCallback;
  this.e0 = 0;
  this.e1 = 0.0;
  this.f1 = 0.0;
  this.f2 = (-1.0);
  this.gv = false;
}
$p = $c_Ltrivalibs_utils_animation_Animator.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_animation_Animator;
/** @constructor */
function $h_Ltrivalibs_utils_animation_Animator() {
}
$h_Ltrivalibs_utils_animation_Animator.prototype = $p;
$p.kI = (function(time) {
  this.e0 = ((1 + this.e0) | 0);
  if ((this.e1 === 0.0)) {
    this.e1 = time;
    this.f1 = time;
  }
  var fpsElapsed = (time - this.e1);
  if ((fpsElapsed >= 1000.0)) {
    var fps = ((1000.0 * this.e0) / fpsElapsed);
    if (((time - this.f1) >= 1000.0)) {
      var s = (fps.toFixed(1) + " FPS");
      console.log(s);
      this.f1 = time;
      if ((this.gu !== null)) {
        (0, this.gu)(fps);
      }
    }
    this.e0 = 0;
    this.e1 = time;
  }
  var delta = ((this.f2 < 0.0) ? 0.0 : (time - this.f2));
  this.f2 = time;
  (0, this.jS)(delta);
  if (this.gv) {
    requestAnimationFrame($m_sjs_js_Any$().dd(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v1$2) => {
      this.kI((+v1$2));
    }))));
  }
});
$p.nz = (function() {
  this.gv = true;
  return requestAnimationFrame($m_sjs_js_Any$().dd(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v1$2) => {
    this.kI((+v1$2));
  }))));
});
var $d_Ltrivalibs_utils_animation_Animator = new $TypeData().i($c_Ltrivalibs_utils_animation_Animator, "trivalibs.utils.animation.Animator", ({
  eg: 1
}));
/** @constructor */
function $c_Ltrivalibs_utils_animation_animate$package$() {
}
$p = $c_Ltrivalibs_utils_animation_animate$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_animation_animate$package$;
/** @constructor */
function $h_Ltrivalibs_utils_animation_animate$package$() {
}
$h_Ltrivalibs_utils_animation_animate$package$.prototype = $p;
$p.lf = (function(frame) {
  var animator = new $c_Ltrivalibs_utils_animation_Animator(frame, null);
  animator.nz();
  return animator;
});
var $d_Ltrivalibs_utils_animation_animate$package$ = new $TypeData().i($c_Ltrivalibs_utils_animation_animate$package$, "trivalibs.utils.animation.animate$package$", ({
  eh: 1
}));
var $n_Ltrivalibs_utils_animation_animate$package$;
function $m_Ltrivalibs_utils_animation_animate$package$() {
  if ((!$n_Ltrivalibs_utils_animation_animate$package$)) {
    $n_Ltrivalibs_utils_animation_animate$package$ = new $c_Ltrivalibs_utils_animation_animate$package$();
  }
  return $n_Ltrivalibs_utils_animation_animate$package$;
}
/** @constructor */
function $c_Ltrivalibs_utils_events_CanvasInput(input, drag, hold) {
  this.aa = null;
  this.gw = null;
  this.gx = null;
  this.aa = input;
  this.gw = drag;
  this.gx = hold;
}
$p = $c_Ltrivalibs_utils_events_CanvasInput.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_CanvasInput;
/** @constructor */
function $h_Ltrivalibs_utils_events_CanvasInput() {
}
$h_Ltrivalibs_utils_events_CanvasInput.prototype = $p;
$p.cz = (function(tpf) {
  this.gw.cz(tpf);
  this.gx.cz(tpf);
});
var $d_Ltrivalibs_utils_events_CanvasInput = new $TypeData().i($c_Ltrivalibs_utils_events_CanvasInput, "trivalibs.utils.events.CanvasInput", ({
  ei: 1
}));
function $ct_Ltrivalibs_utils_events_DragGesture__F0__D__D__($thiz, pointersOf, glideMinSpeed, glideHalfLife) {
  $thiz.jV = pointersOf;
  $thiz.jU = glideHalfLife;
  $thiz.d6 = null;
  $thiz.gz = 0.0;
  $thiz.gA = 0.0;
  $thiz.cs = 0.0;
  $thiz.ct = 0.0;
  $thiz.aX = 0.0;
  $thiz.aY = 0.0;
  $thiz.gy = (glideHalfLife > 0.0);
  var s = (glideMinSpeed / 1000.0);
  $thiz.jT = ((s < 0.001) ? 0.001 : s);
  return $thiz;
}
function $ct_Ltrivalibs_utils_events_DragGesture__Ltrivalibs_utils_events_InputState__D__D__($thiz, input, glideMinSpeed, glideHalfLife) {
  $ct_Ltrivalibs_utils_events_DragGesture__F0__D__D__($thiz, $ps_Ltrivalibs_utils_events_DragGesture__DragGesture$superArg$1__Ltrivalibs_utils_events_InputState__D__D__F0(input, glideMinSpeed, glideHalfLife), glideMinSpeed, glideHalfLife);
  return $thiz;
}
function $ps_Ltrivalibs_utils_events_DragGesture__DragGesture$superArg$1__Ltrivalibs_utils_events_InputState__D__D__F0(input, glideMinSpeed, glideHalfLife) {
  return new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => input.aB));
}
/** @constructor */
function $c_Ltrivalibs_utils_events_DragGesture() {
  this.jV = null;
  this.jU = 0.0;
  this.d6 = null;
  this.gz = 0.0;
  this.gA = 0.0;
  this.cs = 0.0;
  this.ct = 0.0;
  this.aX = 0.0;
  this.aY = 0.0;
  this.gy = false;
  this.jT = 0.0;
}
$p = $c_Ltrivalibs_utils_events_DragGesture.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_DragGesture;
/** @constructor */
function $h_Ltrivalibs_utils_events_DragGesture() {
}
$h_Ltrivalibs_utils_events_DragGesture.prototype = $p;
$p.lQ = (function() {
  return $ct_T2__O__O__(new $c_T2(), this.cs, this.ct);
});
$p.cz = (function(tpf) {
  var d = $m_Ltrivalibs_utils_events_gestures$package$().kl(this.jV.e9());
  if ((d === null)) {
    this.d6 = null;
    if (this.gy) {
      var p$proxy1 = ((this.aX * this.aX) + (this.aY * this.aY));
      var $x_1 = ((+Math.sqrt(p$proxy1)) >= this.jT);
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var e$proxy1 = (tpf / this.jU);
      var f = (+Math.pow(0.5, e$proxy1));
      this.aX = (this.aX * f);
      this.aY = (this.aY * f);
      this.cs = (this.aX * tpf);
      this.ct = (this.aY * tpf);
    } else {
      this.aX = 0.0;
      this.aY = 0.0;
      this.cs = 0.0;
      this.ct = 0.0;
    }
  } else {
    if ((((this.d6 !== null) && (d.bt !== null)) && $m_sr_BoxesRunTime$().fa((+this.d6), (+d.bt)))) {
      this.cs = (d.d8 - this.gz);
      this.ct = (d.d9 - this.gA);
      if ((this.gy && (tpf > 0.0))) {
        var e$proxy2 = (tpf / 40.0);
        var k = (1.0 - (+Math.pow(0.5, e$proxy2)));
        this.aX = (this.aX + (((this.cs / tpf) - this.aX) * k));
        this.aY = (this.aY + (((this.ct / tpf) - this.aY) * k));
      }
    } else {
      if ((this.d6 === null)) {
        this.aX = 0.0;
        this.aY = 0.0;
      }
      this.cs = 0.0;
      this.ct = 0.0;
    }
    this.d6 = d.bt;
    this.gz = d.d8;
    this.gA = d.d9;
  }
});
var $d_Ltrivalibs_utils_events_DragGesture = new $TypeData().i($c_Ltrivalibs_utils_events_DragGesture, "trivalibs.utils.events.DragGesture", ({
  ej: 1
}));
function $ct_Ltrivalibs_utils_events_HoldGesture__F0__D__D__($thiz, pointersOf, holdDelay, holdRadius) {
  $thiz.jY = pointersOf;
  $thiz.jW = holdDelay;
  $thiz.jX = holdRadius;
  $thiz.e3 = null;
  $thiz.d7 = 0.0;
  $thiz.e4 = false;
  $thiz.e2 = false;
  $thiz.cu = false;
  return $thiz;
}
function $ct_Ltrivalibs_utils_events_HoldGesture__Ltrivalibs_utils_events_InputState__D__D__($thiz, input, holdDelay, holdRadius) {
  $ct_Ltrivalibs_utils_events_HoldGesture__F0__D__D__($thiz, $ps_Ltrivalibs_utils_events_HoldGesture__HoldGesture$superArg$1__Ltrivalibs_utils_events_InputState__D__D__F0(input, holdDelay, holdRadius), holdDelay, holdRadius);
  return $thiz;
}
function $ps_Ltrivalibs_utils_events_HoldGesture__HoldGesture$superArg$1__Ltrivalibs_utils_events_InputState__D__D__F0(input, holdDelay, holdRadius) {
  return new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => input.aB));
}
/** @constructor */
function $c_Ltrivalibs_utils_events_HoldGesture() {
  this.jY = null;
  this.jW = 0.0;
  this.jX = 0.0;
  this.e3 = null;
  this.d7 = 0.0;
  this.e4 = false;
  this.e2 = false;
  this.cu = false;
}
$p = $c_Ltrivalibs_utils_events_HoldGesture.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_HoldGesture;
/** @constructor */
function $h_Ltrivalibs_utils_events_HoldGesture() {
}
$h_Ltrivalibs_utils_events_HoldGesture.prototype = $p;
$p.cz = (function(tpf) {
  var d = $m_Ltrivalibs_utils_events_gestures$package$().kl(this.jY.e9());
  if ((d === null)) {
    this.e3 = null;
    this.d7 = 0.0;
    this.e4 = false;
    this.e2 = false;
    this.cu = false;
  } else {
    var pid = d.bt;
    if ((!(((this.e3 !== null) && (pid !== null)) && $m_sr_BoxesRunTime$().fa((+this.e3), (+pid))))) {
      this.e3 = pid;
      this.d7 = 0.0;
      this.e4 = false;
      this.e2 = false;
    }
    this.d7 = (this.d7 + tpf);
    if (this.e2) {
      this.cu = true;
    } else if ((this.d7 < this.jW)) {
      var dx = (d.d8 - d.gC);
      var dy = (d.d9 - d.gD);
      var p$proxy2 = ((dx * dx) + (dy * dy));
      if (((+Math.sqrt(p$proxy2)) > this.jX)) {
        this.e4 = true;
      }
      this.cu = false;
    } else if (this.e4) {
      this.cu = false;
    } else {
      this.e2 = true;
      this.cu = true;
    }
  }
});
var $d_Ltrivalibs_utils_events_HoldGesture = new $TypeData().i($c_Ltrivalibs_utils_events_HoldGesture, "trivalibs.utils.events.HoldGesture", ({
  ek: 1
}));
function $p_Ltrivalibs_utils_events_InputState__freeSlot__Ltrivalibs_utils_events_Pointer($thiz) {
  var i = 0;
  while ((i < ($thiz.e7.length | 0))) {
    if (($thiz.e7[i].bt === null)) {
      return $thiz.e7[i];
    }
    i = ((1 + i) | 0);
  }
  return null;
}
function $p_Ltrivalibs_utils_events_InputState__slotById__D__Ltrivalibs_utils_events_Pointer($thiz, id) {
  var i = 0;
  while ((i < ($thiz.aB.length | 0))) {
    var p = $thiz.aB[i];
    if (((p.bt !== null) && $m_sr_BoxesRunTime$().fa((+p.bt), id))) {
      return p;
    }
    i = ((1 + i) | 0);
  }
  return null;
}
function $p_Ltrivalibs_utils_events_InputState__removePointer__D__V($thiz, id) {
  var p = $p_Ltrivalibs_utils_events_InputState__slotById__D__Ltrivalibs_utils_events_Pointer($thiz, id);
  if ((p !== null)) {
    p.bt = null;
    var idx = $m_sjs_js_ArrayOps$().gQ($thiz.aB, p, 0);
    if ((idx >= 0)) {
      $thiz.aB.splice(idx, 1);
    }
  }
}
function $p_Ltrivalibs_utils_events_InputState__install__V($thiz) {
  var i = 0;
  while ((i < $thiz.k3)) {
    $thiz.e7.push(new $c_Ltrivalibs_utils_events_Pointer());
    i = ((1 + i) | 0);
  }
  $m_Ltrivalibs_utils_events_keyboard$package$().my($thiz.e5, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((k$3) => {
    if ((!(!(!(!(!$thiz.e6.hasOwnProperty(k$3))))))) {
      var value$proxy1 = (+Date.now());
      $thiz.e6[k$3] = value$proxy1;
      if ((!($thiz.ab === (void 0)))) {
        (0, $thiz.ab)();
      }
    }
  })), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((k$3$1) => {
    delete $thiz.e6[k$3$1];
    if ((!($thiz.ab === (void 0)))) {
      (0, $thiz.ab)();
    }
  })), false);
  $m_Ltrivalibs_utils_events_pointer$package$().n1($thiz.k0, $m_Ltrivalibs_utils_events_pointer$package$().n2(), new $c_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078(((v1$2, v2$2, v3$2, v4$2, v5$2) => {
    var button = (v1$2 | 0);
    var id = (+v2$2);
    var x$1 = (+v3$2);
    var y = (+v4$2);
    if ($thiz.k2) {
      $thiz.e5.focus();
    }
    var key$proxy3 = ("" + button);
    var value$proxy2 = (+Date.now());
    $thiz.f3[key$proxy3] = value$proxy2;
    var slot = $p_Ltrivalibs_utils_events_InputState__freeSlot__Ltrivalibs_utils_events_Pointer($thiz);
    if ((slot !== null)) {
      slot.bt = id;
      slot.gB = button;
      (+Date.now());
      slot.gC = x$1;
      slot.gD = y;
      slot.d8 = x$1;
      slot.d9 = y;
      $thiz.aB.push(slot);
      ($thiz.aB.length | 0);
    }
    if ((!($thiz.ab === (void 0)))) {
      (0, $thiz.ab)();
    }
  })), new $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825(((v1$2$1, v2$2$1, v3$2$1) => {
    var id$1 = (+v1$2$1);
    var x$2 = (+v2$2$1);
    var y$1 = (+v3$2$1);
    var p = $p_Ltrivalibs_utils_events_InputState__slotById__D__Ltrivalibs_utils_events_Pointer($thiz, id$1);
    if ((p !== null)) {
      p.d8 = x$2;
      p.d9 = y$1;
      if ((($thiz.aB.length | 0) > 0)) {
        $thiz.aB[0];
      }
    }
  })), new $c_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a(((v1$2$2, v2$2$2, v3$2$2, v4$2$1) => {
    var button$1 = (v1$2$2 | 0);
    var id$2 = (+v2$2$2);
    delete $thiz.f3[("" + button$1)];
    $p_Ltrivalibs_utils_events_InputState__removePointer__D__V($thiz, id$2);
    if ((!($thiz.ab === (void 0)))) {
      (0, $thiz.ab)();
    }
  })), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v1$2$3) => {
    $p_Ltrivalibs_utils_events_InputState__removePointer__D__V($thiz, (+v1$2$3));
    if ((!($thiz.ab === (void 0)))) {
      (0, $thiz.ab)();
    }
  })), $thiz.k4);
  $thiz.e5.addEventListener("focus", $thiz.k1);
  $thiz.e5.addEventListener("blur", $thiz.jZ);
}
/** @constructor */
function $c_Ltrivalibs_utils_events_InputState(el, keyTarget, suppressContextMenu, onActivity, focusOnPointerDown, maxPointers) {
  this.k0 = null;
  this.e5 = null;
  this.k4 = false;
  this.ab = null;
  this.k2 = false;
  this.k3 = 0;
  this.e6 = null;
  this.f3 = null;
  this.e7 = null;
  this.aB = null;
  this.k1 = null;
  this.jZ = null;
  this.k0 = el;
  this.e5 = keyTarget;
  this.k4 = suppressContextMenu;
  this.ab = onActivity;
  this.k2 = focusOnPointerDown;
  this.k3 = maxPointers;
  this.e6 = ({});
  this.f3 = ({});
  this.e7 = [];
  this.aB = [];
  if ($m_sr_BoxesRunTime$().Q(keyTarget, window)) {
    (!(!document.hasFocus()));
  } else {
    $m_sr_BoxesRunTime$().Q(keyTarget, document.activeElement);
  }
  this.k1 = ((_$1$3) => {
    if ((!(this.ab === (void 0)))) {
      (0, this.ab)();
    }
  });
  this.jZ = ((_$2$3) => {
    if ((!(this.ab === (void 0)))) {
      (0, this.ab)();
    }
  });
  $p_Ltrivalibs_utils_events_InputState__install__V(this);
}
$p = $c_Ltrivalibs_utils_events_InputState.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_InputState;
/** @constructor */
function $h_Ltrivalibs_utils_events_InputState() {
}
$h_Ltrivalibs_utils_events_InputState.prototype = $p;
$p.b0 = (function(key) {
  return (!(!(!(!this.e6.hasOwnProperty(key)))));
});
$p.mv = (function(button) {
  var key$proxy7 = ("" + button);
  return (!(!(!(!this.f3.hasOwnProperty(key$proxy7)))));
});
$p.kH = (function() {
  return (this.aB.length | 0);
});
var $d_Ltrivalibs_utils_events_InputState = new $TypeData().i($c_Ltrivalibs_utils_events_InputState, "trivalibs.utils.events.InputState", ({
  el: 1
}));
/** @constructor */
function $c_Ltrivalibs_utils_events_Pointer() {
  this.bt = null;
  this.gB = 0;
  this.gC = 0.0;
  this.gD = 0.0;
  this.d8 = 0.0;
  this.d9 = 0.0;
  this.bt = null;
  this.gB = 0;
  this.gC = 0.0;
  this.gD = 0.0;
  this.d8 = 0.0;
  this.d9 = 0.0;
}
$p = $c_Ltrivalibs_utils_events_Pointer.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_Pointer;
/** @constructor */
function $h_Ltrivalibs_utils_events_Pointer() {
}
$h_Ltrivalibs_utils_events_Pointer.prototype = $p;
var $d_Ltrivalibs_utils_events_Pointer = new $TypeData().i($c_Ltrivalibs_utils_events_Pointer, "trivalibs.utils.events.Pointer", ({
  em: 1
}));
/** @constructor */
function $c_Ltrivalibs_utils_events_gestures$package$() {
}
$p = $c_Ltrivalibs_utils_events_gestures$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_gestures$package$;
/** @constructor */
function $h_Ltrivalibs_utils_events_gestures$package$() {
}
$h_Ltrivalibs_utils_events_gestures$package$.prototype = $p;
$p.kl = (function(pointers) {
  var i = 0;
  while ((i < (pointers.length | 0))) {
    var p = pointers[i];
    if ((p.gB === 0)) {
      return p;
    }
    i = ((1 + i) | 0);
  }
  return null;
});
var $d_Ltrivalibs_utils_events_gestures$package$ = new $TypeData().i($c_Ltrivalibs_utils_events_gestures$package$, "trivalibs.utils.events.gestures$package$", ({
  en: 1
}));
var $n_Ltrivalibs_utils_events_gestures$package$;
function $m_Ltrivalibs_utils_events_gestures$package$() {
  if ((!$n_Ltrivalibs_utils_events_gestures$package$)) {
    $n_Ltrivalibs_utils_events_gestures$package$ = new $c_Ltrivalibs_utils_events_gestures$package$();
  }
  return $n_Ltrivalibs_utils_events_gestures$package$;
}
/** @constructor */
function $c_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$() {
}
$p = $c_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$;
/** @constructor */
function $h_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$() {
}
$h_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$.prototype = $p;
$p.mt = (function(canvas, initialFocus, holdDelay, holdRadius, suppressContextMenu, onActivity, dragGlideHalfLife, dragGlideMinSpeed) {
  canvas.setAttribute("tabindex", "0");
  var \u03b41$ = canvas.style;
  \u03b41$.setProperty("outline", "none");
  var \u03b42$ = canvas.style;
  \u03b42$.setProperty("touch-action", "none");
  var \u03b43$ = canvas.style;
  \u03b43$.setProperty("user-select", "none");
  var \u03b44$ = canvas.style;
  \u03b44$.setProperty("-webkit-user-select", "none");
  var \u03b45$ = canvas.style;
  \u03b45$.setProperty("-webkit-touch-callout", "none");
  var \u03b46$ = canvas.style;
  \u03b46$.setProperty("-webkit-tap-highlight-color", "transparent");
  var input = new $c_Ltrivalibs_utils_events_InputState(canvas, canvas, suppressContextMenu, onActivity, true, 4);
  if (initialFocus) {
    canvas.focus();
  }
  return new $c_Ltrivalibs_utils_events_CanvasInput(input, $ct_Ltrivalibs_utils_events_DragGesture__Ltrivalibs_utils_events_InputState__D__D__(new $c_Ltrivalibs_utils_events_DragGesture(), input, dragGlideMinSpeed, dragGlideHalfLife), $ct_Ltrivalibs_utils_events_HoldGesture__Ltrivalibs_utils_events_InputState__D__D__(new $c_Ltrivalibs_utils_events_HoldGesture(), input, holdDelay, holdRadius));
});
var $d_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$ = new $TypeData().i($c_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$, "trivalibs.utils.events.interactive_canvas$package$", ({
  eo: 1
}));
var $n_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$;
function $m_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$() {
  if ((!$n_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$)) {
    $n_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$ = new $c_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$();
  }
  return $n_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$;
}
/** @constructor */
function $c_Ltrivalibs_utils_events_keyboard$package$() {
}
$p = $c_Ltrivalibs_utils_events_keyboard$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_keyboard$package$;
/** @constructor */
function $h_Ltrivalibs_utils_events_keyboard$package$() {
}
$h_Ltrivalibs_utils_events_keyboard$package$.prototype = $p;
$p.my = (function(el, onDown, onUp, keepDefault) {
  var down = ((e$3) => {
    var isTab = (e$3.code === "Tab");
    if (((!keepDefault) && (!isTab))) {
      e$3.preventDefault();
    }
    if ((!(!(!e$3.repeat)))) {
      onDown.e(e$3.code);
    }
  });
  var up = ((e$3$1) => {
    onUp.e(e$3$1.code);
  });
  el.addEventListener("keydown", down);
  el.addEventListener("keyup", up);
  return new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => {
    el.removeEventListener("keydown", down);
    el.removeEventListener("keyup", up);
  }));
});
var $d_Ltrivalibs_utils_events_keyboard$package$ = new $TypeData().i($c_Ltrivalibs_utils_events_keyboard$package$, "trivalibs.utils.events.keyboard$package$", ({
  ep: 1
}));
var $n_Ltrivalibs_utils_events_keyboard$package$;
function $m_Ltrivalibs_utils_events_keyboard$package$() {
  if ((!$n_Ltrivalibs_utils_events_keyboard$package$)) {
    $n_Ltrivalibs_utils_events_keyboard$package$ = new $c_Ltrivalibs_utils_events_keyboard$package$();
  }
  return $n_Ltrivalibs_utils_events_keyboard$package$;
}
/** @constructor */
function $c_Ltrivalibs_utils_events_pointer$package$() {
}
$p = $c_Ltrivalibs_utils_events_pointer$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_pointer$package$;
/** @constructor */
function $h_Ltrivalibs_utils_events_pointer$package$() {
}
$h_Ltrivalibs_utils_events_pointer$package$.prototype = $p;
$p.n1 = (function(el, moveTarget, onDown, onMove, onUp, onCancel, suppressContextMenu) {
  var downFn = ((e$3) => {
    onDown.li((e$3.button | 0), (+e$3.pointerId), (+e$3.clientX), (+e$3.clientY), (!(!e$3.isPrimary)));
  });
  var moveFn = ((e$3$1) => {
    onMove.lk((+e$3$1.pointerId), (+e$3$1.clientX), (+e$3$1.clientY));
  });
  var upFn = ((e$3$2) => {
    onUp.lj((e$3$2.button | 0), (+e$3$2.pointerId), (+e$3$2.clientX), (+e$3$2.clientY));
  });
  var cancelFn = ((e$3$3) => {
    onCancel.e((+e$3$3.pointerId));
  });
  var ctxFn = ((e$3$4) => {
    e$3$4.preventDefault();
  });
  el.addEventListener("pointerdown", downFn);
  moveTarget.addEventListener("pointermove", moveFn);
  moveTarget.addEventListener("pointerup", upFn);
  moveTarget.addEventListener("pointercancel", cancelFn);
  if (suppressContextMenu) {
    el.addEventListener("contextmenu", ctxFn);
  }
  return new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => {
    el.removeEventListener("pointerdown", downFn);
    moveTarget.removeEventListener("pointermove", moveFn);
    moveTarget.removeEventListener("pointerup", upFn);
    moveTarget.removeEventListener("pointercancel", cancelFn);
    if (suppressContextMenu) {
      el.removeEventListener("contextmenu", ctxFn);
    }
  }));
});
$p.n2 = (function() {
  return window;
});
var $d_Ltrivalibs_utils_events_pointer$package$ = new $TypeData().i($c_Ltrivalibs_utils_events_pointer$package$, "trivalibs.utils.events.pointer$package$", ({
  eq: 1
}));
var $n_Ltrivalibs_utils_events_pointer$package$;
function $m_Ltrivalibs_utils_events_pointer$package$() {
  if ((!$n_Ltrivalibs_utils_events_pointer$package$)) {
    $n_Ltrivalibs_utils_events_pointer$package$ = new $c_Ltrivalibs_utils_events_pointer$package$();
  }
  return $n_Ltrivalibs_utils_events_pointer$package$;
}
/** @constructor */
function $c_jl_Character$() {
  this.fp = null;
  $n_jl_Character$ = this;
  this.fp = $constArrUDiffs_I(67, "1C]4m6m=c4]4]4]4]4]4]4]4]4]3g4]2m9]2m1Jm1m9s4g5mm6]3]4mm12>mEm1m6m1]3]=]DI]1<m24mIs4g2c4w9];]4]<]3m3m=m3mH]8]2m=mBHm3]4mK3{gggg2:g=m@]13]4E]");
}
$p = $c_jl_Character$.prototype = new $h_O();
$p.constructor = $c_jl_Character$;
/** @constructor */
function $h_jl_Character$() {
}
$h_jl_Character$.prototype = $p;
$p.nI = (function(codePoint) {
  if (((codePoint >>> 0) > 1114111)) {
    throw $ct_jl_IllegalArgumentException__(new $c_jl_IllegalArgumentException());
  }
  return String.fromCodePoint(codePoint);
});
$p.lT = (function(codePoint, radix) {
  if ((codePoint < 256)) {
    var value = (((((codePoint - 48) | 0) >>> 0) <= 9) ? ((codePoint - 48) | 0) : (((((codePoint - 65) | 0) >>> 0) <= 25) ? ((codePoint - 55) | 0) : (((((codePoint - 97) | 0) >>> 0) <= 25) ? ((codePoint - 87) | 0) : (-1))));
  } else if (((((codePoint - 65313) | 0) >>> 0) <= 25)) {
    var value = ((codePoint - 65303) | 0);
  } else if (((((codePoint - 65345) | 0) >>> 0) <= 25)) {
    var value = ((codePoint - 65335) | 0);
  } else {
    var p = $m_ju_Arrays$().ls(this.fp, codePoint);
    var zeroCodePointIndex = ((p < 0) ? (((-2) - p) | 0) : p);
    if ((zeroCodePointIndex < 0)) {
      var value = (-1);
    } else {
      var v = ((codePoint - this.fp.m[zeroCodePointIndex]) | 0);
      var value = ((v > 9) ? (-1) : v);
    }
  }
  return ((value < radix) ? value : (-1));
});
var $d_jl_Character$ = new $TypeData().i($c_jl_Character$, "java.lang.Character$", ({
  aj: 1,
  a: 1
}));
var $n_jl_Character$;
function $m_jl_Character$() {
  if ((!$n_jl_Character$)) {
    $n_jl_Character$ = new $c_jl_Character$();
  }
  return $n_jl_Character$;
}
/** @constructor */
function $c_jl_Integer$() {
}
$p = $c_jl_Integer$.prototype = new $h_O();
$p.constructor = $c_jl_Integer$;
/** @constructor */
function $h_jl_Integer$() {
}
$h_jl_Integer$.prototype = $p;
$p.ed = (function(s) {
  throw new $c_jl_NumberFormatException((("For input string: \"" + s) + "\""));
});
$p.mw = (function(s, radix, overflowBarrier) {
  if ((s === null)) {
    $m_jl_Integer$().ed(s);
  }
  var len = s.length;
  if ((len === 0)) {
    $m_jl_Integer$().ed(s);
  }
  var character = $m_jl_Character$();
  var firstChar = s.charCodeAt(0);
  var negative = (firstChar === 45);
  var sign = (negative ? (-1) : 0);
  var i = ((negative || (firstChar === 43)) | 0);
  if ((i >= len)) {
    $m_jl_Integer$().ed(s);
  }
  var java$lang$IntFloatBits$Int32Box$$value = 0;
  java$lang$IntFloatBits$Int32Box$$value = 0;
  while ((i !== len)) {
    var x = character.lT(s.charCodeAt(i), radix);
    if (((x < 0) || ((java$lang$IntFloatBits$Int32Box$$value >>> 0) > (overflowBarrier >>> 0)))) {
      $m_jl_Integer$().ed(s);
    }
    var x$2 = java$lang$IntFloatBits$Int32Box$$value;
    var x$3 = Math.imul(x$2, radix);
    var v = ((x$3 + x) | 0);
    java$lang$IntFloatBits$Int32Box$$value = v;
    i = ((1 + i) | 0);
  }
  if (((java$lang$IntFloatBits$Int32Box$$value >>> 0) > (((2147483647 - sign) | 0) >>> 0))) {
    $m_jl_Integer$().ed(s);
  }
  return (((java$lang$IntFloatBits$Int32Box$$value ^ sign) - sign) | 0);
});
var $d_jl_Integer$ = new $TypeData().i($c_jl_Integer$, "java.lang.Integer$", ({
  am: 1,
  a: 1
}));
var $n_jl_Integer$;
function $m_jl_Integer$() {
  if ((!$n_jl_Integer$)) {
    $n_jl_Integer$ = new $c_jl_Integer$();
  }
  return $n_jl_Integer$;
}
/** @constructor */
function $c_jl_Number() {
}
$p = $c_jl_Number.prototype = new $h_O();
$p.constructor = $c_jl_Number;
/** @constructor */
function $h_jl_Number() {
}
$h_jl_Number.prototype = $p;
function $is_jl_Number(obj) {
  return (((obj instanceof $c_jl_Number) || ((typeof obj) === "number")) || (obj instanceof $Long));
}
function $isArrayOf_jl_Number(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.l)));
}
function $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, s, e, enableSuppression, writableStackTrace) {
  $thiz.h9 = s;
  if (writableStackTrace) {
    $thiz.m9();
  }
  return $thiz;
}
class $c_jl_Throwable extends Error {
  constructor() {
    super();
    this.h9 = null;
  }
  gO() {
    return this.h9;
  }
  m9() {
    var reference = ((this instanceof $c_sjs_js_JavaScriptException) ? this.x : this);
    if ((Object.prototype.toString.call(reference) !== "[object Error]")) {
      if (((Error.captureStackTrace === (void 0)) || (!(!Object.isSealed(this))))) {
        new Error();
      } else {
        Error.captureStackTrace(this);
      }
    }
    return this;
  }
  v() {
    var className = $objectClassName(this);
    var message = this.gO();
    return ((message === null) ? className : ((className + ": ") + message));
  }
  S() {
    return $c_O.prototype.S.call(this);
  }
  H(that) {
    return $c_O.prototype.H.call(this, that);
  }
  get "message"() {
    var m = this.gO();
    return ((m === null) ? "" : m);
  }
  get "name"() {
    return $objectClassName(this);
  }
  "toString"() {
    return this.v();
  }
}
/** @constructor */
function $c_s_Conversion() {
}
$p = $c_s_Conversion.prototype = new $h_O();
$p.constructor = $c_s_Conversion;
/** @constructor */
function $h_s_Conversion() {
}
$h_s_Conversion.prototype = $p;
$p.v = (function() {
  return "<function1>";
});
/** @constructor */
function $c_sr_AbstractFunction0() {
}
$p = $c_sr_AbstractFunction0.prototype = new $h_O();
$p.constructor = $c_sr_AbstractFunction0;
/** @constructor */
function $h_sr_AbstractFunction0() {
}
$h_sr_AbstractFunction0.prototype = $p;
$p.v = (function() {
  return "<function0>";
});
/** @constructor */
function $c_sr_AbstractFunction1() {
}
$p = $c_sr_AbstractFunction1.prototype = new $h_O();
$p.constructor = $c_sr_AbstractFunction1;
/** @constructor */
function $h_sr_AbstractFunction1() {
}
$h_sr_AbstractFunction1.prototype = $p;
$p.v = (function() {
  return "<function1>";
});
/** @constructor */
function $c_sr_AbstractFunction2() {
}
$p = $c_sr_AbstractFunction2.prototype = new $h_O();
$p.constructor = $c_sr_AbstractFunction2;
/** @constructor */
function $h_sr_AbstractFunction2() {
}
$h_sr_AbstractFunction2.prototype = $p;
$p.v = (function() {
  return "<function2>";
});
/** @constructor */
function $c_sr_AbstractFunction3() {
}
$p = $c_sr_AbstractFunction3.prototype = new $h_O();
$p.constructor = $c_sr_AbstractFunction3;
/** @constructor */
function $h_sr_AbstractFunction3() {
}
$h_sr_AbstractFunction3.prototype = $p;
$p.v = (function() {
  return "<function3>";
});
/** @constructor */
function $c_sr_AbstractFunction4() {
}
$p = $c_sr_AbstractFunction4.prototype = new $h_O();
$p.constructor = $c_sr_AbstractFunction4;
/** @constructor */
function $h_sr_AbstractFunction4() {
}
$h_sr_AbstractFunction4.prototype = $p;
$p.v = (function() {
  return "<function4>";
});
/** @constructor */
function $c_sr_AbstractFunction5() {
}
$p = $c_sr_AbstractFunction5.prototype = new $h_O();
$p.constructor = $c_sr_AbstractFunction5;
/** @constructor */
function $h_sr_AbstractFunction5() {
}
$h_sr_AbstractFunction5.prototype = $p;
$p.v = (function() {
  return "<function5>";
});
/** @constructor */
function $c_sr_DoubleRef(elem) {
  this.cC = 0.0;
  this.cC = elem;
}
$p = $c_sr_DoubleRef.prototype = new $h_O();
$p.constructor = $c_sr_DoubleRef;
/** @constructor */
function $h_sr_DoubleRef() {
}
$h_sr_DoubleRef.prototype = $p;
$p.v = (function() {
  return ("" + this.cC);
});
var $d_sr_DoubleRef = new $TypeData().i($c_sr_DoubleRef, "scala.runtime.DoubleRef", ({
  bz: 1,
  a: 1
}));
/** @constructor */
function $c_s_util_hashing_MurmurHash3$() {
  this.ek = 0;
  this.hr = 0;
  this.l0 = 0;
  $n_s_util_hashing_MurmurHash3$ = this;
  this.ek = $f_T__hashCode__I("Seq");
  this.hr = $f_T__hashCode__I("Map");
  $f_T__hashCode__I("Set");
  this.l0 = this.nM($m_sci_Nil$(), this.hr);
}
$p = $c_s_util_hashing_MurmurHash3$.prototype = new $h_s_util_hashing_MurmurHash3();
$p.constructor = $c_s_util_hashing_MurmurHash3$;
/** @constructor */
function $h_s_util_hashing_MurmurHash3$() {
}
$h_s_util_hashing_MurmurHash3$.prototype = $p;
$p.kL = (function(xs) {
  return ($is_sc_IndexedSeq(xs) ? this.mp(xs, this.ek) : ((xs instanceof $c_sci_List) ? this.mA(xs, this.ek) : this.mU(xs, this.ek)));
});
var $d_s_util_hashing_MurmurHash3$ = new $TypeData().i($c_s_util_hashing_MurmurHash3$, "scala.util.hashing.MurmurHash3$", ({
  bK: 1,
  bJ: 1
}));
var $n_s_util_hashing_MurmurHash3$;
function $m_s_util_hashing_MurmurHash3$() {
  if ((!$n_s_util_hashing_MurmurHash3$)) {
    $n_s_util_hashing_MurmurHash3$ = new $c_s_util_hashing_MurmurHash3$();
  }
  return $n_s_util_hashing_MurmurHash3$;
}
/** @constructor */
function $c_Lsketchlib_utils_bloom_Bloom$$anon$1(bloomP$1, resultP$1, p$1, uBlurRadius$1, uIntensity$1) {
  this.hT = null;
  this.hS = null;
  this.hU = null;
  this.hV = null;
  this.hT = p$1;
  this.hS = bloomP$1;
  this.hU = resultP$1;
  this.hV = resultP$1;
}
$p = $c_Lsketchlib_utils_bloom_Bloom$$anon$1.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_bloom_Bloom$$anon$1;
/** @constructor */
function $h_Lsketchlib_utils_bloom_Bloom$$anon$1() {
}
$h_Lsketchlib_utils_bloom_Bloom$$anon$1.prototype = $p;
$p.mW = (function() {
  var Painter_this = this.hT;
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this, this.hS);
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this, this.hU);
});
var $d_Lsketchlib_utils_bloom_Bloom$$anon$1 = new $TypeData().i($c_Lsketchlib_utils_bloom_Bloom$$anon$1, "sketchlib.utils.bloom.Bloom$$anon$1", ({
  bS: 1,
  bQ: 1
}));
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__rebuildLayers__V($thiz) {
  if (($thiz.bX > 0.0)) {
    var pairs = $m_Lsketchlib_utils_mirror_GaussianMirrorReflection$().nx($thiz.i3, $thiz.fG, $thiz.ds, $thiz.fC, $thiz.fB);
    $m_Lsketchlib_utils_mirror_GaussianMirrorReflection$().nw($thiz.fE, $thiz.hX, $thiz.hZ, $thiz.hY, $thiz.fG, $thiz.ey, $thiz.i4, $thiz.i7, $thiz.i8, $thiz.fH, $thiz.fI, $thiz.i2, pairs);
    var layers = [$thiz.hW];
    var i = 0;
    while ((i < (pairs << 1))) {
      layers.push($thiz.fE[i]);
      i = ((1 + i) | 0);
    }
    $thiz.dq.ef((void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), layers, (void 0), (void 0), (void 0), (void 0), (void 0));
  }
}
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__applySizing__V($thiz) {
  if (($thiz.bX > 0.0)) {
    var sigma = ((0.01 * $thiz.fC) * $thiz.ds);
    var p$proxy2 = ($thiz.fD * sigma);
    var p$proxy3 = (+Math.ceil(p$proxy2));
    var other$proxy1 = (0.5 * $thiz.dt);
    var mx = (+Math.min(p$proxy3, other$proxy1));
    var $x_1 = $thiz.fD;
    var p$proxy4 = $thiz.fB;
    var p$proxy5 = (($x_1 * sigma) * (+Math.max(p$proxy4, 1.0)));
    var p$proxy6 = (+Math.ceil(p$proxy5));
    var other$proxy2 = (0.5 * $thiz.bX);
    var my = (+Math.min(p$proxy6, other$proxy2));
    var pw = $doubleToInt(($thiz.dt + (2.0 * mx)));
    var ph = $doubleToInt(($thiz.bX + (2.0 * my)));
    $thiz.ex.ef(pw, ph, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
    $thiz.dq.ef(pw, ph, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
    var BufferBinding_this = $thiz.fH;
    var x = pw;
    var y = ph;
    var x$1 = 0.0;
    var y$1 = 0.0;
    x$1 = x;
    y$1 = y;
    var a = BufferBinding_this.p;
    a[0] = x$1;
    a[1] = y$1;
    BufferBinding_this.r();
    var BufferBinding_this$2 = $thiz.fI;
    var value$proxy11 = $thiz.ds;
    var a$1 = BufferBinding_this$2.p;
    a$1[0] = value$proxy11;
    BufferBinding_this$2.r();
    $thiz.ev = ($thiz.dt / pw);
    $thiz.ew = ($thiz.bX / ph);
    var BufferBinding_this$3 = $thiz.i5;
    var x$2 = $thiz.ev;
    var y$2 = $thiz.ew;
    var z = (mx / pw);
    var w = (my / ph);
    var x$3 = 0.0;
    var y$3 = 0.0;
    var z$1 = 0.0;
    var w$1 = 0.0;
    x$3 = x$2;
    y$3 = y$2;
    z$1 = z;
    w$1 = w;
    var a$2 = BufferBinding_this$3.p;
    a$2[0] = x$3;
    a$2[1] = y$3;
    a$2[2] = z$1;
    a$2[3] = w$1;
    BufferBinding_this$3.r();
    $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__rebuildLayers__V($thiz);
  }
}
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__deriveRefH__V($thiz) {
  var $x_2 = $thiz.bX;
  var $x_1 = $thiz.eu.bL;
  var this$1 = $thiz.eu;
  $thiz.ds = (($x_2 * $x_1) / $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().h5(this$1.bL, this$1.cr));
}
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__default$proxy1$1__Ltrivalibs_graphics_math_cpu_Mat4($thiz) {
  var this$1 = $thiz.eu;
  return $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), this$1.eY, $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$(), this$1.kX());
}
/** @constructor */
function $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1(mirrorPanel$1, cropPanel$1, blurPanel$1, camera$1, blurStrength$1, blurRatioVertical$1, bakeLayer$1, pairCache$2, overscan$1, uRes$3, uVisHeight$3, uCrop$1, resolutionScale$1, uBlurStrength$3, strengthScale$2, uRatioVertical$3, uStrengthOffset$3, reflMat$1, uVp$1, uInvVp$1, p$4, scaleFactor$3, blurShadeH$2, cachedScale$2, blurShadeV$2, sampler$3) {
  this.hW = null;
  this.fE = null;
  this.dq = null;
  this.fD = 0.0;
  this.ex = null;
  this.fH = null;
  this.fI = null;
  this.i5 = null;
  this.fF = 0.0;
  this.dr = null;
  this.i4 = null;
  this.i3 = 0.0;
  this.i7 = null;
  this.i8 = null;
  this.i0 = null;
  this.i9 = null;
  this.i6 = null;
  this.ey = null;
  this.fG = 0.0;
  this.hX = null;
  this.hZ = null;
  this.hY = null;
  this.i2 = null;
  this.i1 = null;
  this.eu = null;
  this.fC = 0.0;
  this.fB = 0.0;
  this.dt = 0.0;
  this.bX = 0.0;
  this.ds = 0.0;
  this.ev = 0.0;
  this.ew = 0.0;
  this.hW = bakeLayer$1;
  this.fE = pairCache$2;
  this.dq = blurPanel$1;
  this.fD = overscan$1;
  this.ex = mirrorPanel$1;
  this.fH = uRes$3;
  this.fI = uVisHeight$3;
  this.i5 = uCrop$1;
  this.fF = resolutionScale$1;
  this.dr = cropPanel$1;
  this.i4 = uBlurStrength$3;
  this.i3 = strengthScale$2;
  this.i7 = uRatioVertical$3;
  this.i8 = uStrengthOffset$3;
  this.i0 = reflMat$1;
  this.i9 = uVp$1;
  this.i6 = uInvVp$1;
  this.ey = p$4;
  this.fG = scaleFactor$3;
  this.hX = blurShadeH$2;
  this.hZ = cachedScale$2;
  this.hY = blurShadeV$2;
  this.i2 = sampler$3;
  this.i1 = ((cropPanel$1 === null) ? blurPanel$1 : cropPanel$1);
  this.eu = camera$1;
  this.fC = blurStrength$1;
  this.fB = blurRatioVertical$1;
  this.dt = 0.0;
  this.bX = 0.0;
  this.ds = 0.0;
  this.ev = 1.0;
  this.ew = 1.0;
}
$p = $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1;
/** @constructor */
function $h_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1() {
}
$h_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1.prototype = $p;
$p.ni = (function(w, h) {
  var x = $doubleToInt((w * this.fF));
  var sw = ((x > 1) ? x : 1);
  var x$1 = $doubleToInt((h * this.fF));
  var sh = ((x$1 > 1) ? x$1 : 1);
  this.dt = sw;
  this.bX = sh;
  $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__deriveRefH__V(this);
  if ((this.dr !== null)) {
    this.dr.ef(sw, sh, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  }
  $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__applySizing__V(this);
});
$p.mV = (function(vp) {
  var cameraVP = ((vp === (void 0)) ? $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__default$proxy1$1__Ltrivalibs_graphics_math_cpu_Mat4(this) : vp);
  var m$1 = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), new $c_Ltrivalibs_graphics_math_cpu_Mat4(this.ev, 0.0, 0.0, 0.0, 0.0, this.ew, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0), $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$(), $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), cameraVP, $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$(), this.i0));
  var BufferBinding_this = this.i9;
  var a = BufferBinding_this.p;
  a[0] = m$1.b9;
  a[1] = m$1.ba;
  a[2] = m$1.bb;
  a[3] = m$1.bc;
  a[4] = m$1.bd;
  a[5] = m$1.be;
  a[6] = m$1.bf;
  a[7] = m$1.bg;
  a[8] = m$1.bh;
  a[9] = m$1.bi;
  a[10] = m$1.bj;
  a[11] = m$1.bk;
  a[12] = m$1.bl;
  a[13] = m$1.bm;
  a[14] = m$1.bn;
  a[15] = m$1.bo;
  BufferBinding_this.r();
  var BufferBinding_this$2 = this.i6;
  var value$proxy14 = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__inverse__O__Ltrivalibs_graphics_math_Mat4Base__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), m$1, $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$());
  var a$1 = BufferBinding_this$2.p;
  a$1[0] = value$proxy14.b9;
  a$1[1] = value$proxy14.ba;
  a$1[2] = value$proxy14.bb;
  a$1[3] = value$proxy14.bc;
  a$1[4] = value$proxy14.bd;
  a$1[5] = value$proxy14.be;
  a$1[6] = value$proxy14.bf;
  a$1[7] = value$proxy14.bg;
  a$1[8] = value$proxy14.bh;
  a$1[9] = value$proxy14.bi;
  a$1[10] = value$proxy14.bj;
  a$1[11] = value$proxy14.bk;
  a$1[12] = value$proxy14.bl;
  a$1[13] = value$proxy14.bm;
  a$1[14] = value$proxy14.bn;
  a$1[15] = value$proxy14.bo;
  BufferBinding_this$2.r();
  if ((this.dr !== null)) {
    var Painter_this = this.ey;
    var c$proxy1 = this.dr;
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this, this.ex);
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this, this.dq);
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this, c$proxy1);
  } else {
    var Painter_this$2 = this.ey;
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this$2, this.ex);
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this$2, this.dq);
  }
});
var $d_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1 = new $TypeData().i($c_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1, "sketchlib.utils.mirror.GaussianMirrorReflection$$anon$1", ({
  bV: 1,
  bT: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_Pos3d$$anon$2(idx$4) {
  this.ij = 0;
  this.ij = idx$4;
}
$p = $c_Ltrivalibs_graphics_geometry_Pos3d$$anon$2.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_Pos3d$$anon$2;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_Pos3d$$anon$2() {
}
$h_Ltrivalibs_graphics_geometry_Pos3d$$anon$2.prototype = $p;
$p.bP = (function(t) {
  return t.a7(this.ij);
});
var $d_Ltrivalibs_graphics_geometry_Pos3d$$anon$2 = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Pos3d$$anon$2, "trivalibs.graphics.geometry.Pos3d$$anon$2", ({
  ck: 1,
  cj: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Mat4$() {
}
$p = $c_Ltrivalibs_graphics_math_cpu_Mat4$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Mat4$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Mat4$() {
}
$h_Ltrivalibs_graphics_math_cpu_Mat4$.prototype = $p;
$p.mg = (function(t, r, s) {
  var x = r.aN;
  var y = r.aO;
  var z = r.aP;
  var w = r.aM;
  var x2 = (x + x);
  var y2 = (y + y);
  var z2 = (z + z);
  var xx = (x * x2);
  var xy = (x * y2);
  var xz = (x * z2);
  var yy = (y * y2);
  var yz = (y * z2);
  var zz = (z * z2);
  var wx = (w * x2);
  var wy = (w * y2);
  var wz = (w * z2);
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4(((1.0 - (yy + zz)) * s.j), ((xy + wz) * s.j), ((xz - wy) * s.j), 0.0, ((xy - wz) * s.n), ((1.0 - (xx + zz)) * s.n), ((yz + wx) * s.n), 0.0, ((xz + wy) * s.l), ((yz - wx) * s.l), ((1.0 - (xx + yy)) * s.l), 0.0, t.j, t.n, t.l, 1.0);
});
var $d_Ltrivalibs_graphics_math_cpu_Mat4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Mat4$, "trivalibs.graphics.math.cpu.Mat4$", ({
  cG: 1,
  cu: 1
}));
var $n_Ltrivalibs_graphics_math_cpu_Mat4$;
function $m_Ltrivalibs_graphics_math_cpu_Mat4$() {
  if ((!$n_Ltrivalibs_graphics_math_cpu_Mat4$)) {
    $n_Ltrivalibs_graphics_math_cpu_Mat4$ = new $c_Ltrivalibs_graphics_math_cpu_Mat4$();
  }
  return $n_Ltrivalibs_graphics_math_cpu_Mat4$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$() {
}
$p = $c_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$() {
}
$h_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$, "trivalibs.graphics.math.cpu.Quat$given_QuatImmutableOps_Quat$", ({
  cK: 1,
  cM: 1
}));
var $n_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$;
function $m_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$() {
  if ((!$n_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$)) {
    $n_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$ = new $c_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$();
  }
  return $n_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec4$() {
  this.il = null;
  this.im = false;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec4$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec4$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec4$() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec4$.prototype = $p;
$p.kU = (function() {
  if ((!this.im)) {
    this.il = new $c_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2();
    this.im = true;
  }
  return this.il;
});
var $d_Ltrivalibs_graphics_math_cpu_Vec4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4$, "trivalibs.graphics.math.cpu.Vec4$", ({
  cQ: 1,
  cC: 1
}));
var $n_Ltrivalibs_graphics_math_cpu_Vec4$;
function $m_Ltrivalibs_graphics_math_cpu_Vec4$() {
  if ((!$n_Ltrivalibs_graphics_math_cpu_Vec4$)) {
    $n_Ltrivalibs_graphics_math_cpu_Vec4$ = new $c_Ltrivalibs_graphics_math_cpu_Vec4$();
  }
  return $n_Ltrivalibs_graphics_math_cpu_Vec4$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13(f$2) {
  this.io = null;
  this.io = f$2;
}
$p = $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13() {
}
$h_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13.prototype = $p;
$p.T = (function(s) {
  return this.io.e(s);
});
var $d_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13 = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13, "trivalibs.graphics.math.gpu.LeftScalar$$anon$13", ({
  cU: 1,
  cS: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_LetExpr(name) {
  this.a = null;
  this.ip = null;
  this.ip = name;
  $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(this, name);
}
$p = $c_Ltrivalibs_graphics_math_gpu_LetExpr.prototype = new $h_Ltrivalibs_graphics_math_gpu_Expr();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_LetExpr;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_LetExpr() {
}
$h_Ltrivalibs_graphics_math_gpu_LetExpr.prototype = $p;
$p.X = (function(value) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return (((("  let " + this.ip) + " = ") + value.a) + ";");
});
var $d_Ltrivalibs_graphics_math_gpu_LetExpr = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_LetExpr, "trivalibs.graphics.math.gpu.LetExpr", ({
  cV: 1,
  ac: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$6() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$6.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$6;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$6() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$6.prototype = $p;
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$6 = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$6, "trivalibs.graphics.math.gpu.float_expr$package$$anon$6", ({
  d0: 1,
  aa: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$.prototype = $p;
$p.mD = (function(m, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + m.a) + " * ") + other.a) + ")"));
});
$p.df = (function(m, x$2, v, x$4, x$5) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + m.a) + " * ") + v.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Mat4ImmutableOpsG_FloatExpr_Mat4Expr$", ({
  d1: 1,
  cv: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$;
function $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$)) {
    $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$.prototype = $p;
$p.cv = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("abs(" + a.a) + ")"));
});
$p.gM = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("fract(" + a.a) + ")"));
});
$p.m5 = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("exp(" + a.a) + ")"));
});
$p.kN = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("sin(" + a.a) + ")"));
});
$p.cf = (function(a, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("min(" + a.a) + ", ") + other.a) + ")"));
});
$p.kB = (function(a, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("max(" + a.a) + ", ") + other.a) + ")"));
});
$p.lF = (function(a, min, max) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("clamp(" + a.a) + ", ") + min.a) + ", ") + max.a) + ")"));
});
$p.f8 = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("saturate(" + a.a) + ")"));
});
$p.kp = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(" + a.a) + " * 0.5 + 0.5)"));
});
$p.gS = (function(a, b, t) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("mix(" + a.a) + ", ") + b.a) + ", ") + t.a) + ")"));
});
$p.b2 = (function(a, edge0, edge1) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("smoothstep(" + edge0.a) + ", ") + edge1.a) + ", ") + a.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$, "trivalibs.graphics.math.gpu.float_expr$package$given_NumExt_FloatExpr$", ({
  d2: 1,
  er: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$;
function $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$)) {
    $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$.prototype = $p;
$p.L = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.a) + " + ") + b.a) + ")"));
});
$p.bN = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.a) + " - ") + b.a) + ")"));
});
$p.aq = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.a) + " * ") + b.a) + ")"));
});
$p.k5 = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.a) + " / ") + b.a) + ")"));
});
$p.h7 = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(-" + a.a) + ")"));
});
$p.k6 = (function(a, b) {
  return this.L(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(b));
});
$p.aC = (function(a, b) {
  return this.bN(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(b));
});
$p.q = (function(a, b) {
  return this.aq(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(b));
});
$p.bu = (function(a, b) {
  return this.k5(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(b));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$, "trivalibs.graphics.math.gpu.float_expr$package$given_NumOps_FloatExpr$", ({
  d3: 1,
  es: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$;
function $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$)) {
    $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$.prototype = $p;
$p.am = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".x"));
});
$p.U = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".y"));
});
$p.gI = (function(v, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("dot(" + v.a) + ", ") + other.a) + ")"));
});
$p.kA = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("length(" + v.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec2BaseG_FloatExpr_Vec2Expr$", ({
  d4: 1,
  cx: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$;
function $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$)) {
    $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$.prototype = $p;
$p.ld = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " + ") + other.a) + ")"));
});
$p.h1 = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " - ") + other.a) + ")"));
});
$p.mM = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " * ") + other.a) + ")"));
});
$p.mK = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " * ") + scalar.a) + ")"));
});
$p.lV = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " / ") + other.a) + ")"));
});
$p.ma = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(" + v.a) + " * 2.0 - 1.0)"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec2ImmutableOpsG_FloatExpr_Vec2Expr$", ({
  d5: 1,
  cy: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$;
function $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$)) {
    $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$.prototype = $p;
$p.am = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".x"));
});
$p.U = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".y"));
});
$p.cB = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".z"));
});
$p.gI = (function(v, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("dot(" + v.a) + ", ") + other.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec3BaseG_FloatExpr_Vec3Expr$", ({
  d6: 1,
  cz: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$;
function $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$)) {
    $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$.prototype = $p;
$p.k8 = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " + ") + other.a) + ")"));
});
$p.kO = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " - ") + other.a) + ")"));
});
$p.aD = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " * ") + scalar.a) + ")"));
});
$p.f4 = (function(v, x$2, scalar) {
  return this.aD(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().k().e(scalar));
});
$p.lU = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " / ") + scalar.a) + ")"));
});
$p.lN = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("cross(" + v.a) + ", ") + other.a) + ")"));
});
$p.mR = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("normalize(" + v.a) + ")"));
});
$p.m4 = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("exp(" + v.a) + ")"));
});
$p.mG = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("min(" + v.a) + ", ") + other.a) + ")"));
});
$p.mH = (function(v, x$2, b, t) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("mix(" + v.a) + ", ") + b.a) + ", ") + t.a) + ")"));
});
$p.gR = (function(v, x$2, b, t) {
  return this.mH(v, x$2, $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().eh(b), t);
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec3ImmutableOpsG_FloatExpr_Vec3Expr$", ({
  d7: 1,
  cA: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$;
function $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$)) {
    $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$.prototype = $p;
$p.am = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".x"));
});
$p.U = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".y"));
});
$p.cB = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".z"));
});
$p.fo = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".w"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec4BaseG_FloatExpr_Vec4Expr$", ({
  d8: 1,
  ab: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$;
function $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$)) {
    $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$.prototype = $p;
$p.le = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " + ") + other.a) + ")"));
});
$p.mL = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " * ") + scalar.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec4ImmutableOpsG_FloatExpr_Vec4Expr$", ({
  d9: 1,
  cD: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$;
function $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$)) {
    $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_CanvasSurface(canvas, format) {
  this.ai = null;
  this.fY = null;
  this.fZ = null;
  this.fX = null;
  this.eF = null;
  this.ai = canvas;
  this.fY = format;
  this.fZ = null;
  this.fX = null;
  this.eF = [];
}
$p = $c_Ltrivalibs_graphics_painter_CanvasSurface.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_CanvasSurface;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_CanvasSurface() {
}
$h_Ltrivalibs_graphics_painter_CanvasSurface.prototype = $p;
$p.nQ = (function() {
  return (this.ai.width | 0);
});
$p.mo = (function() {
  return (this.ai.height | 0);
});
$p.lI = (function(painter) {
  var device = painter.f;
  this.fZ = device.queue;
  var canvasContext = $m_Ltrivalibs_graphics_painter_WebGPU$().mi(this.ai);
  var f$proxy1 = this.fY;
  canvasContext.configure(({
    "device": device,
    "format": f$proxy1
  }));
  this.fX = canvasContext;
  this.ai.width = (this.ai.clientWidth | 0);
  this.ai.height = (this.ai.clientHeight | 0);
  var observer = new ResizeObserver(((entries$3) => {
    var entry = entries$3[0];
    var rw = (+entry.contentRect.width);
    var rh = (+entry.contentRect.height);
    if (((rw > 0.0) && (rh > 0.0))) {
      var w = $doubleToInt(rw);
      var h = $doubleToInt(rh);
      if (((w !== (this.ai.width | 0)) || (h !== (this.ai.height | 0)))) {
        this.ai.width = w;
        this.ai.height = h;
        var k = 0;
        while ((k < (this.eF.length | 0))) {
          (0, this.eF[k])(w, h);
          k = ((1 + k) | 0);
        }
      }
    }
  }));
  observer.observe(this.ai);
});
$p.lP = (function() {
  return this.fX.getCurrentTexture();
});
$p.n6 = (function(encoder) {
  this.fZ.submit([encoder.finish()]);
});
$p.mT = (function(cb) {
  this.eF.push(cb);
});
function $isArrayOf_Ltrivalibs_graphics_painter_CanvasSurface(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ad)));
}
var $d_Ltrivalibs_graphics_painter_CanvasSurface = new $TypeData().i($c_Ltrivalibs_graphics_painter_CanvasSurface, "trivalibs.graphics.painter.CanvasSurface", ({
  ad: 1,
  dt: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Instance(shade, painter) {
  this.iz = 0;
  this.iy = null;
  this.iA = null;
  this.iB = null;
  this.g5 = null;
  this.c5 = null;
  this.dJ = null;
  this.iB = shade;
  this.g5 = painter;
  $f_Ltrivalibs_graphics_painter_Bindable__$init$__V(this);
  this.c5 = [];
  this.dJ = [];
}
$p = $c_Ltrivalibs_graphics_painter_Instance.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Instance;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Instance() {
}
$h_Ltrivalibs_graphics_painter_Instance.prototype = $p;
$p.db = (function() {
  return this.iz;
});
$p.f5 = (function() {
  return this.iy;
});
$p.fh = (function() {
  return this.iA;
});
$p.ea = (function(x$1) {
  this.iz = x$1;
});
$p.f6 = (function(x$1) {
  this.iy = x$1;
});
$p.fi = (function(x$1) {
  this.iA = x$1;
});
$p.gX = (function() {
  return this.iB;
});
$p.cw = (function() {
  return this.c5;
});
$p.cy = (function() {
  return this.dJ;
});
var $d_Ltrivalibs_graphics_painter_Instance = new $TypeData().i($c_Ltrivalibs_graphics_painter_Instance, "trivalibs.graphics.painter.Instance", ({
  dk: 1,
  H: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Layer(painter, shade) {
  this.iF = 0;
  this.iE = null;
  this.iG = null;
  this.c7 = null;
  this.dM = null;
  this.g6 = null;
  this.eH = 0;
  this.dL = 0;
  this.a6 = null;
  this.eI = null;
  this.dK = null;
  this.c7 = painter;
  this.dM = shade;
  $f_Ltrivalibs_graphics_painter_Bindable__$init$__V(this);
  this.g6 = null;
  this.eH = (-1);
  this.dL = (-1);
  this.a6 = [];
  this.eI = [];
  this.dK = new $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter);
}
$p = $c_Ltrivalibs_graphics_painter_Layer.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Layer;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Layer() {
}
$h_Ltrivalibs_graphics_painter_Layer.prototype = $p;
$p.db = (function() {
  return this.iF;
});
$p.f5 = (function() {
  return this.iE;
});
$p.fh = (function() {
  return this.iG;
});
$p.ea = (function(x$1) {
  this.iF = x$1;
});
$p.f6 = (function(x$1) {
  this.iE = x$1;
});
$p.fi = (function(x$1) {
  this.iG = x$1;
});
$p.gX = (function() {
  return this.dM;
});
$p.cw = (function() {
  return this.a6;
});
$p.cy = (function() {
  return this.eI;
});
$p.kC = (function() {
  return ((this.dM.dW !== null) && (((this.eI.length | 0) === 0) || (this.eI[0] === null)));
});
$p.n4 = (function(panel) {
  if (this.kC()) {
    var key$proxy1 = this.dM.gd[0];
    if ((!(!(!(!(!panel.eT.hasOwnProperty(key$proxy1))))))) {
      var items = this.dK.c6;
      if (((items.length | 0) === 0)) {
        return true;
      } else {
        var any = false;
        var i = 0;
        while (((i < (items.length | 0)) && (!any))) {
          var pbs = items[i].dJ;
          if ((((pbs.length | 0) === 0) || (pbs[0] === null))) {
            any = true;
          }
          i = ((1 + i) | 0);
        }
        return any;
      }
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.nq = (function(blendState, mipSource, mipTarget) {
  if ((blendState !== (void 0))) {
    this.g6 = blendState;
  }
  if ((mipSource !== (void 0))) {
    var v = (mipSource | 0);
    this.eH = v;
  }
  if ((mipTarget !== (void 0))) {
    var v$1 = (mipTarget | 0);
    this.dL = v$1;
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Layer = new $TypeData().i($c_Ltrivalibs_graphics_painter_Layer, "trivalibs.graphics.painter.Layer", ({
  dm: 1,
  H: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Shape(painter, form, shade) {
  this.ja = 0;
  this.j9 = null;
  this.jc = null;
  this.gi = null;
  this.d0 = null;
  this.gj = null;
  this.gg = null;
  this.gf = null;
  this.cZ = null;
  this.jb = null;
  this.gh = null;
  this.gi = painter;
  this.d0 = form;
  this.gj = shade;
  $f_Ltrivalibs_graphics_painter_Bindable__$init$__V(this);
  this.gg = "none";
  this.gf = null;
  this.cZ = [];
  this.jb = [];
  this.gh = new $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter);
}
$p = $c_Ltrivalibs_graphics_painter_Shape.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Shape;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Shape() {
}
$h_Ltrivalibs_graphics_painter_Shape.prototype = $p;
$p.db = (function() {
  return this.ja;
});
$p.f5 = (function() {
  return this.j9;
});
$p.fh = (function() {
  return this.jc;
});
$p.ea = (function(x$1) {
  this.ja = x$1;
});
$p.f6 = (function(x$1) {
  this.j9 = x$1;
});
$p.fi = (function(x$1) {
  this.jc = x$1;
});
$p.gX = (function() {
  return this.gj;
});
$p.cw = (function() {
  return this.cZ;
});
$p.cy = (function() {
  return this.jb;
});
$p.nr = (function(cullMode, blendState) {
  if ((cullMode !== (void 0))) {
    this.gg = cullMode;
  }
  if ((blendState !== (void 0))) {
    this.gf = blendState;
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Shape = new $TypeData().i($c_Ltrivalibs_graphics_painter_Shape, "trivalibs.graphics.painter.Shape", ({
  ds: 1,
  H: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$() {
}
$p = $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$() {
}
$h_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$.prototype = $p;
$p.ei = (function() {
  return "front_facing";
});
$p.ej = (function() {
  return "bool";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$, "trivalibs.graphics.shader.builtins$package$BuiltinFrontFacing$given_BuiltinType_BuiltinFrontFacing$", ({
  dI: 1,
  y: 1
}));
var $n_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$;
function $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$() {
  if ((!$n_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$)) {
    $n_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$ = new $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$();
  }
  return $n_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$() {
}
$p = $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$() {
}
$h_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$.prototype = $p;
$p.ei = (function() {
  return "instance_index";
});
$p.ej = (function() {
  return "u32";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$, "trivalibs.graphics.shader.builtins$package$BuiltinInstanceIndex$given_BuiltinType_BuiltinInstanceIndex$", ({
  dJ: 1,
  y: 1
}));
var $n_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$;
function $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$() {
  if ((!$n_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$)) {
    $n_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$ = new $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$();
  }
  return $n_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$() {
}
$p = $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$() {
}
$h_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$.prototype = $p;
$p.ei = (function() {
  return "position";
});
$p.ej = (function() {
  return "vec4<f32>";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$, "trivalibs.graphics.shader.builtins$package$BuiltinPosition$given_BuiltinType_BuiltinPosition$", ({
  dK: 1,
  y: 1
}));
var $n_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$;
function $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$() {
  if ((!$n_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$)) {
    $n_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$ = new $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$();
  }
  return $n_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$() {
}
$p = $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$() {
}
$h_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$.prototype = $p;
$p.ei = (function() {
  return "vertex_index";
});
$p.ej = (function() {
  return "u32";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$, "trivalibs.graphics.shader.builtins$package$BuiltinVertexIndex$given_BuiltinType_BuiltinVertexIndex$", ({
  dL: 1,
  y: 1
}));
var $n_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$;
function $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$() {
  if ((!$n_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$)) {
    $n_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$ = new $c_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$();
  }
  return $n_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor(prefix) {
  this.gs = null;
  this.gs = prefix;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor() {
}
$h_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor.prototype = $p;
$p.C = (function(name) {
  return new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget(((this.gs === "") ? name : ((this.gs + ".") + name)));
});
var $d_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor, "trivalibs.graphics.shader.dsl.TypedAssignAccessor", ({
  dS: 1,
  s: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(prefix) {
  this.gt = null;
  this.gt = prefix;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor() {
}
$h_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor.prototype = $p;
$p.g = (function(name) {
  return ((this.gt === "") ? $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), name) : $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), ((this.gt + ".") + name)));
});
var $d_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor, "trivalibs.graphics.shader.dsl.TypedExprAccessor", ({
  dT: 1,
  s: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor() {
}
$p = $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor() {
}
$h_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor, "trivalibs.graphics.shader.dsl.TypedPanelAccessor", ({
  dU: 1,
  s: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_VertexOut(prefix) {
  this.jn = null;
  this.dZ = null;
  this.jn = prefix;
  this.dZ = new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget((prefix + ".position"));
}
$p = $c_Ltrivalibs_graphics_shader_dsl_VertexOut.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_VertexOut;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_VertexOut() {
}
$h_Ltrivalibs_graphics_shader_dsl_VertexOut.prototype = $p;
$p.C = (function(name) {
  return new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget(((this.jn + ".") + name));
});
var $d_Ltrivalibs_graphics_shader_dsl_VertexOut = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_VertexOut, "trivalibs.graphics.shader.dsl.VertexOut", ({
  dW: 1,
  s: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$() {
}
$p = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$() {
}
$h_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$.prototype = $p;
$p.bO = (function() {
  return false;
});
$p.bz = (function() {
  return "texture_depth_2d";
});
$p.ce = (function() {
  return true;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$, "trivalibs.graphics.shader.types$package$given_WGSLType_DepthTexture2D$", ({
  ed: 1,
  k: 1
}));
var $n_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$;
function $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$() {
  if ((!$n_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$)) {
    $n_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$ = new $c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$();
  }
  return $n_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$() {
}
$p = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$() {
}
$h_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$.prototype = $p;
$p.ce = (function() {
  return false;
});
$p.bz = (function() {
  return "sampler";
});
$p.bO = (function() {
  return true;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$, "trivalibs.graphics.shader.types$package$given_WGSLType_Sampler$", ({
  ee: 1,
  k: 1
}));
var $n_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$;
function $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$() {
  if ((!$n_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$)) {
    $n_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$ = new $c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$();
  }
  return $n_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$() {
}
$p = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$() {
}
$h_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$.prototype = $p;
$p.bO = (function() {
  return false;
});
$p.ce = (function() {
  return false;
});
$p.bz = (function() {
  return "texture_2d<f32>";
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$, "trivalibs.graphics.shader.types$package$given_WGSLType_Texture2D$", ({
  ef: 1,
  k: 1
}));
var $n_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$;
function $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$() {
  if ((!$n_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$)) {
    $n_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$ = new $c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$();
  }
  return $n_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$;
}
class $c_jl_Exception extends $c_jl_Throwable {
}
function $f_s_Product2__productElement__I__O($thiz, n) {
  switch (n) {
    case 0: {
      return $thiz.M();
      break;
    }
    case 1: {
      return $thiz.O();
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (n + " is out of bounds (min 0, max 1)"));
    }
  }
}
function $f_s_Product3__productElement__I__O($thiz, n) {
  switch (n) {
    case 0: {
      return $thiz.av;
      break;
    }
    case 1: {
      return $thiz.bA;
      break;
    }
    case 2: {
      return $thiz.bR;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (n + " is out of bounds (min 0, max 2)"));
    }
  }
}
function $f_s_Product4__productElement__I__O($thiz, n) {
  switch (n) {
    case 0: {
      return $thiz.aE;
      break;
    }
    case 1: {
      return $thiz.bB;
      break;
    }
    case 2: {
      return $thiz.aF;
      break;
    }
    case 3: {
      return $thiz.aG;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (n + " is out of bounds (min 0, max 3)"));
    }
  }
}
function $f_sc_Iterator__concat__F0__sc_Iterator($thiz, xs) {
  return new $c_sc_Iterator$ConcatIterator($thiz).lH(xs);
}
function $f_sc_Iterator__sliceIterator__I__I__sc_Iterator($thiz, from, until) {
  var lo = ((from > 0) ? from : 0);
  var rest = ((until < 0) ? (-1) : ((until <= lo) ? 0 : ((until - lo) | 0)));
  return ((rest === 0) ? $m_sc_Iterator$().bT : new $c_sc_Iterator$SliceIterator($thiz, lo, rest));
}
function $f_sc_Iterator__sameElements__sc_IterableOnce__Z($thiz, that) {
  var those = that.as();
  while ($thiz.I()) {
    if ((!those.I())) {
      return false;
    }
    if ((!$m_sr_BoxesRunTime$().Q($thiz.B(), those.B()))) {
      return false;
    }
  }
  return (!those.I());
}
/** @constructor */
function $c_sc_Iterator$() {
  this.bT = null;
  $n_sc_Iterator$ = this;
  this.bT = new $c_sc_Iterator$$anon$19();
}
$p = $c_sc_Iterator$.prototype = new $h_O();
$p.constructor = $c_sc_Iterator$;
/** @constructor */
function $h_sc_Iterator$() {
}
$h_sc_Iterator$.prototype = $p;
var $d_sc_Iterator$ = new $TypeData().i($c_sc_Iterator$, "scala.collection.Iterator$", ({
  aQ: 1,
  a: 1,
  aP: 1
}));
var $n_sc_Iterator$;
function $m_sc_Iterator$() {
  if ((!$n_sc_Iterator$)) {
    $n_sc_Iterator$ = new $c_sc_Iterator$();
  }
  return $n_sc_Iterator$;
}
function $isArrayOf_s_math_ScalaNumber(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bl)));
}
/** @constructor */
function $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c(f) {
  this.hj = null;
  this.hj = f;
}
$p = $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c.prototype = new $h_sr_AbstractFunction0();
$p.constructor = $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c;
/** @constructor */
function $h_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c() {
}
$h_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c.prototype = $p;
$p.e9 = (function() {
  return (0, this.hj)();
});
var $d_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c = new $TypeData().i($c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c, "scala.runtime.AbstractFunction0.$$Lambda$07eded5776954a9c145e92c329afd52873ad179c", ({
  bn: 1,
  bm: 1,
  aA: 1
}));
/** @constructor */
function $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(f) {
  this.hk = null;
  this.hk = f;
}
$p = $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919.prototype = new $h_sr_AbstractFunction1();
$p.constructor = $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919;
/** @constructor */
function $h_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919() {
}
$h_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919.prototype = $p;
$p.e = (function(x0) {
  return (0, this.hk)(x0);
});
var $d_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919 = new $TypeData().i($c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919, "scala.runtime.AbstractFunction1.$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919", ({
  bp: 1,
  bo: 1,
  m: 1
}));
/** @constructor */
function $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(f) {
  this.hl = null;
  this.hl = f;
}
$p = $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8.prototype = new $h_sr_AbstractFunction2();
$p.constructor = $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8;
/** @constructor */
function $h_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8() {
}
$h_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8.prototype = $p;
$p.da = (function(x0, x1) {
  return (0, this.hl)(x0, x1);
});
var $d_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8 = new $TypeData().i($c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8, "scala.runtime.AbstractFunction2.$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8", ({
  br: 1,
  bq: 1,
  aB: 1
}));
/** @constructor */
function $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825(f) {
  this.hm = null;
  this.hm = f;
}
$p = $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825.prototype = new $h_sr_AbstractFunction3();
$p.constructor = $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825;
/** @constructor */
function $h_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825() {
}
$h_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825.prototype = $p;
$p.lk = (function(x0, x1, x2) {
  return (0, this.hm)(x0, x1, x2);
});
var $d_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825 = new $TypeData().i($c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825, "scala.runtime.AbstractFunction3.$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825", ({
  bt: 1,
  bs: 1,
  aC: 1
}));
/** @constructor */
function $c_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a(f) {
  this.hn = null;
  this.hn = f;
}
$p = $c_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a.prototype = new $h_sr_AbstractFunction4();
$p.constructor = $c_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a;
/** @constructor */
function $h_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a() {
}
$h_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a.prototype = $p;
$p.lj = (function(x0, x1, x2, x3) {
  return (0, this.hn)(x0, x1, x2, x3);
});
var $d_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a = new $TypeData().i($c_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a, "scala.runtime.AbstractFunction4.$$Lambda$451042f443265710aa66de6985cba67480d9b00a", ({
  bv: 1,
  bu: 1,
  aD: 1
}));
/** @constructor */
function $c_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078(f) {
  this.ho = null;
  this.ho = f;
}
$p = $c_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078.prototype = new $h_sr_AbstractFunction5();
$p.constructor = $c_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078;
/** @constructor */
function $h_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078() {
}
$h_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078.prototype = $p;
$p.li = (function(x0, x1, x2, x3, x4) {
  return (0, this.ho)(x0, x1, x2, x3, x4);
});
var $d_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078 = new $TypeData().i($c_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078, "scala.runtime.AbstractFunction5.$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078", ({
  bx: 1,
  bw: 1,
  aE: 1
}));
/** @constructor */
function $c_sjs_js_Any$() {
}
$p = $c_sjs_js_Any$.prototype = new $h_O();
$p.constructor = $c_sjs_js_Any$;
/** @constructor */
function $h_sjs_js_Any$() {
}
$h_sjs_js_Any$.prototype = $p;
$p.dd = (function(f) {
  return ((arg1$2) => f.e(arg1$2));
});
var $d_sjs_js_Any$ = new $TypeData().i($c_sjs_js_Any$, "scala.scalajs.js.Any$", ({
  bE: 1,
  bG: 1,
  bH: 1
}));
var $n_sjs_js_Any$;
function $m_sjs_js_Any$() {
  if ((!$n_sjs_js_Any$)) {
    $n_sjs_js_Any$ = new $c_sjs_js_Any$();
  }
  return $n_sjs_js_Any$;
}
/** @constructor */
function $c_Lsketchlib_utils_room_Ring$() {
}
$p = $c_Lsketchlib_utils_room_Ring$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Ring$;
/** @constructor */
function $h_Lsketchlib_utils_room_Ring$() {
}
$h_Lsketchlib_utils_room_Ring$.prototype = $p;
$p.na = (function(center, dir, length, thickness, facing, height) {
  var p$proxy1 = ((dir.d * dir.d) + (dir.b * dir.b));
  var len = (+Math.sqrt(p$proxy1));
  var x = (0.5 * ((dir.d / len) * length));
  var y = (0.5 * ((dir.b / len) * length));
  var x$1 = 0.0;
  var y$1 = 0.0;
  x$1 = x;
  y$1 = y;
  var x$2 = (((-y$1) / length) * thickness);
  var y$2 = ((x$1 / length) * thickness);
  var x$3 = 0.0;
  var y$3 = 0.0;
  x$3 = x$2;
  y$3 = y$2;
  return new $c_Lsketchlib_utils_room_Ring([new $c_Ltrivalibs_graphics_math_cpu_Vec2(((center.d + x$1) + x$3), ((center.b + y$1) + y$3)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(((center.d + x$1) - x$3), ((center.b + y$1) - y$3)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(((center.d - x$1) - x$3), ((center.b - y$1) - y$3)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(((center.d - x$1) + x$3), ((center.b - y$1) + y$3))], facing, height);
});
var $d_Lsketchlib_utils_room_Ring$ = new $TypeData().i($c_Lsketchlib_utils_room_Ring$, "sketchlib.utils.room.Ring$", ({
  c5: 1,
  bj: 1,
  bk: 1
}));
var $n_Lsketchlib_utils_room_Ring$;
function $m_Lsketchlib_utils_room_Ring$() {
  if ((!$n_Lsketchlib_utils_room_Ring$)) {
    $n_Lsketchlib_utils_room_Ring$ = new $c_Lsketchlib_utils_room_Ring$();
  }
  return $n_Lsketchlib_utils_room_Ring$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2() {
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2.prototype = new $h_s_Conversion();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2.prototype = $p;
$p.e = (function(x) {
  return new $c_Ltrivalibs_graphics_math_cpu_Vec4((+x.aE), (+x.bB), (+x.aF), (+x.aG));
});
var $d_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2, "trivalibs.graphics.math.cpu.Vec4$$anon$2", ({
  cR: 1,
  N: 1,
  m: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1.prototype = new $h_s_Conversion();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1.prototype = $p;
$p.e = (function(x) {
  return $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().au((+x));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1 = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1, "trivalibs.graphics.math.gpu.float_expr$package$$anon$1", ({
  cZ: 1,
  N: 1,
  m: 1
}));
var $b_Ltrivalibs_graphics_painter_BlendFn;
function $a_Ltrivalibs_graphics_painter_BlendFn() {
  if ((!$b_Ltrivalibs_graphics_painter_BlendFn)) {
    $b_Ltrivalibs_graphics_painter_BlendFn = class $b_Ltrivalibs_graphics_painter_BlendFn extends Object {
      constructor(arg, arg$2, ...rest) {
        var srcFactor = null;
        var dstFactor = null;
        var operation = null;
        srcFactor = arg;
        dstFactor = arg$2;
        operation = ((rest[0] === (void 0)) ? "add" : rest[0]);
        super();
        Object.defineProperty(this, "srcFactor", ({
          "configurable": true,
          "enumerable": true,
          "writable": true,
          "value": null
        }));
        Object.defineProperty(this, "dstFactor", ({
          "configurable": true,
          "enumerable": true,
          "writable": true,
          "value": null
        }));
        Object.defineProperty(this, "operation", ({
          "configurable": true,
          "enumerable": true,
          "writable": true,
          "value": null
        }));
        this.srcFactor = srcFactor;
        this.dstFactor = dstFactor;
        this.operation = operation;
      }
    };
  }
  return $b_Ltrivalibs_graphics_painter_BlendFn;
}
var $b_Ltrivalibs_graphics_painter_BlendState;
function $a_Ltrivalibs_graphics_painter_BlendState() {
  if ((!$b_Ltrivalibs_graphics_painter_BlendState)) {
    $b_Ltrivalibs_graphics_painter_BlendState = class $b_Ltrivalibs_graphics_painter_BlendState extends Object {
      constructor(arg, arg$2) {
        var color = null;
        var alpha = null;
        color = arg;
        alpha = arg$2;
        super();
        Object.defineProperty(this, "color", ({
          "configurable": true,
          "enumerable": true,
          "writable": true,
          "value": null
        }));
        Object.defineProperty(this, "alpha", ({
          "configurable": true,
          "enumerable": true,
          "writable": true,
          "value": null
        }));
        this.color = color;
        this.alpha = alpha;
      }
    };
  }
  return $b_Ltrivalibs_graphics_painter_BlendState;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$() {
}
$p = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$() {
}
$h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$.prototype = $p;
$p.bO = (function() {
  return false;
});
$p.ce = (function() {
  return false;
});
$p.bz = (function() {
  return "f32";
});
$p.dg = (function() {
  return "float32";
});
$p.eb = (function() {
  return 1;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$, "trivalibs.graphics.shader.types$package$given_F32Type_Float$", ({
  e8: 1,
  k: 1,
  r: 1
}));
var $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$;
function $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$() {
  if ((!$n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$)) {
    $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$ = new $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$();
  }
  return $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$() {
}
$p = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$() {
}
$h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$.prototype = $p;
$p.bO = (function() {
  return false;
});
$p.ce = (function() {
  return false;
});
$p.bz = (function() {
  return "mat4x4<f32>";
});
$p.dg = (function() {
  return "";
});
$p.eb = (function() {
  return 16;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$, "trivalibs.graphics.shader.types$package$given_F32Type_Mat4$", ({
  e9: 1,
  k: 1,
  r: 1
}));
var $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$;
function $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$() {
  if ((!$n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$)) {
    $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$ = new $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$();
  }
  return $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$() {
}
$p = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$() {
}
$h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$.prototype = $p;
$p.bO = (function() {
  return false;
});
$p.ce = (function() {
  return false;
});
$p.bz = (function() {
  return "vec2<f32>";
});
$p.dg = (function() {
  return "float32x2";
});
$p.eb = (function() {
  return 2;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec2$", ({
  ea: 1,
  k: 1,
  r: 1
}));
var $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$;
function $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$() {
  if ((!$n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$)) {
    $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$ = new $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$();
  }
  return $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$() {
}
$p = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$() {
}
$h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$.prototype = $p;
$p.bO = (function() {
  return false;
});
$p.ce = (function() {
  return false;
});
$p.bz = (function() {
  return "vec3<f32>";
});
$p.dg = (function() {
  return "float32x3";
});
$p.eb = (function() {
  return 3;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec3$", ({
  eb: 1,
  k: 1,
  r: 1
}));
var $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$;
function $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$() {
  if ((!$n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$)) {
    $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$ = new $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$();
  }
  return $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$() {
}
$p = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$() {
}
$h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$.prototype = $p;
$p.bO = (function() {
  return false;
});
$p.ce = (function() {
  return false;
});
$p.bz = (function() {
  return "vec4<f32>";
});
$p.dg = (function() {
  return "float32x4";
});
$p.eb = (function() {
  return 4;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec4$", ({
  ec: 1,
  k: 1,
  r: 1
}));
var $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$;
function $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$() {
  if ((!$n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$)) {
    $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$ = new $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$();
  }
  return $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$;
}
function $f_jl_Boolean__equals__O__Z($thiz, that) {
  return ($thiz === that);
}
function $f_jl_Boolean__hashCode__I($thiz) {
  return ($thiz ? 1231 : 1237);
}
function $f_jl_Boolean__toString__T($thiz) {
  return ("" + $thiz);
}
var $d_jl_Boolean = new $TypeData().i(0, "java.lang.Boolean", ({
  ah: 1,
  a: 1,
  f: 1,
  g: 1
}), ((x) => ((typeof x) === "boolean")));
function $f_jl_Character__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Character__equals__O__Z($thiz, that) {
  return ((that instanceof $Char) && ($thiz === that.c));
}
function $f_jl_Character__toString__T($thiz) {
  return ("" + $cToS($thiz));
}
function $isArrayOf_jl_Character(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.I)));
}
var $d_jl_Character = new $TypeData().i(0, "java.lang.Character", ({
  I: 1,
  a: 1,
  f: 1,
  g: 1
}), ((x) => (x instanceof $Char)));
class $c_jl_RuntimeException extends $c_jl_Exception {
}
/** @constructor */
function $c_jl_StringBuilder() {
  this.a2 = null;
  this.a2 = "";
}
$p = $c_jl_StringBuilder.prototype = new $h_O();
$p.constructor = $c_jl_StringBuilder;
/** @constructor */
function $h_jl_StringBuilder() {
}
$h_jl_StringBuilder.prototype = $p;
$p.v = (function() {
  return this.a2;
});
$p.J = (function() {
  return this.a2.length;
});
$p.kf = (function(index) {
  return this.a2.charCodeAt(index);
});
var $d_jl_StringBuilder = new $TypeData().i($c_jl_StringBuilder, "java.lang.StringBuilder", ({
  as: 1,
  z: 1,
  af: 1,
  a: 1
}));
/** @constructor */
function $c_sc_AbstractIterator() {
}
$p = $c_sc_AbstractIterator.prototype = new $h_O();
$p.constructor = $c_sc_AbstractIterator;
/** @constructor */
function $h_sc_AbstractIterator() {
}
$h_sc_AbstractIterator.prototype = $p;
$p.b1 = (function() {
  return (-1);
});
$p.gE = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.as = (function() {
  return this;
});
$p.gJ = (function(n) {
  return this.fk(n, (-1));
});
$p.fk = (function(from, until) {
  return $f_sc_Iterator__sliceIterator__I__I__sc_Iterator(this, from, until);
});
$p.v = (function() {
  return "<iterator>";
});
function $f_sc_SeqOps__isEmpty__Z($thiz) {
  return ($thiz.fd(0) === 0);
}
function $f_sc_SeqOps__sameElements__sc_IterableOnce__Z($thiz, that) {
  var thisKnownSize = $thiz.b1();
  if ((thisKnownSize !== (-1))) {
    var thatKnownSize = that.b1();
    if ((thatKnownSize !== (-1))) {
      if ((thisKnownSize !== thatKnownSize)) {
        return false;
      }
      if ((thisKnownSize === 0)) {
        return true;
      }
    }
  }
  return $f_sc_Iterator__sameElements__sc_IterableOnce__Z($thiz.as(), that);
}
/** @constructor */
function $c_Lsketchlib_utils_room_Beam(a, b, width, height, soffitY) {
  this.b4 = null;
  this.b5 = null;
  this.aI = 0.0;
  this.bF = 0.0;
  this.cg = 0.0;
  this.b4 = a;
  this.b5 = b;
  this.aI = width;
  this.bF = height;
  this.cg = soffitY;
}
$p = $c_Lsketchlib_utils_room_Beam.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Beam;
/** @constructor */
function $h_Lsketchlib_utils_room_Beam() {
}
$h_Lsketchlib_utils_room_Beam.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.S = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().i(acc, 2066383);
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.b4));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.b5));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().ad(this.aI));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().ad(this.bF));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().ad(this.cg));
  return $m_sr_Statics$().a0(acc, 5);
});
$p.H = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lsketchlib_utils_room_Beam)) {
    if ((((this.aI === x$0.aI) && (this.bF === x$0.bF)) && (this.cg === x$0.cg))) {
      var x = this.b4;
      var x$2 = x$0.b4;
      var $x_1 = ((x === null) ? (x$2 === null) : (x === x$2));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$3 = this.b5;
      var x$4 = x$0.b5;
      return ((x$3 === null) ? (x$4 === null) : (x$3 === x$4));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.v = (function() {
  return $m_sr_ScalaRunTime$().cc(this);
});
$p.ae = (function() {
  return 5;
});
$p.af = (function() {
  return "Beam";
});
$p.a7 = (function(n) {
  switch (n) {
    case 0: {
      return this.b4;
      break;
    }
    case 1: {
      return this.b5;
      break;
    }
    case 2: {
      return this.aI;
      break;
    }
    case 3: {
      return this.bF;
      break;
    }
    case 4: {
      return this.cg;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lsketchlib_utils_room_Beam(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a1)));
}
var $d_Lsketchlib_utils_room_Beam = new $TypeData().i($c_Lsketchlib_utils_room_Beam, "sketchlib.utils.room.Beam", ({
  a1: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_BeamFamily(dir, spacing, phase, width) {
  this.a3 = null;
  this.ay = 0.0;
  this.b6 = 0.0;
  this.bY = 0.0;
  this.a3 = dir;
  this.ay = spacing;
  this.b6 = phase;
  this.bY = width;
}
$p = $c_Lsketchlib_utils_room_BeamFamily.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_BeamFamily;
/** @constructor */
function $h_Lsketchlib_utils_room_BeamFamily() {
}
$h_Lsketchlib_utils_room_BeamFamily.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.S = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().i(acc, (-649758701));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.a3));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().ad(this.ay));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().ad(this.b6));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().ad(this.bY));
  return $m_sr_Statics$().a0(acc, 4);
});
$p.H = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lsketchlib_utils_room_BeamFamily)) {
    if ((((this.ay === x$0.ay) && (this.b6 === x$0.b6)) && (this.bY === x$0.bY))) {
      var x = this.a3;
      var x$2 = x$0.a3;
      return ((x === null) ? (x$2 === null) : (x === x$2));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.v = (function() {
  return $m_sr_ScalaRunTime$().cc(this);
});
$p.ae = (function() {
  return 4;
});
$p.af = (function() {
  return "BeamFamily";
});
$p.a7 = (function(n) {
  switch (n) {
    case 0: {
      return this.a3;
      break;
    }
    case 1: {
      return this.ay;
      break;
    }
    case 2: {
      return this.b6;
      break;
    }
    case 3: {
      return this.bY;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lsketchlib_utils_room_BeamFamily(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a2)));
}
var $d_Lsketchlib_utils_room_BeamFamily = new $TypeData().i($c_Lsketchlib_utils_room_BeamFamily, "sketchlib.utils.room.BeamFamily", ({
  a2: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Edge(a, b, inwardNormal, arrisAtA) {
  this.s = null;
  this.A = null;
  this.aJ = null;
  this.cG = false;
  this.s = a;
  this.A = b;
  this.aJ = inwardNormal;
  this.cG = arrisAtA;
}
$p = $c_Lsketchlib_utils_room_Edge.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Edge;
/** @constructor */
function $h_Lsketchlib_utils_room_Edge() {
}
$h_Lsketchlib_utils_room_Edge.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.S = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().i(acc, 2154973);
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.s));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.A));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.aJ));
  acc = $m_sr_Statics$().i(acc, (this.cG ? 1231 : 1237));
  return $m_sr_Statics$().a0(acc, 4);
});
$p.H = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lsketchlib_utils_room_Edge)) {
    if ((this.cG === x$0.cG)) {
      var x = this.s;
      var x$2 = x$0.s;
      var $x_2 = ((x === null) ? (x$2 === null) : (x === x$2));
    } else {
      var $x_2 = false;
    }
    if ($x_2) {
      var x$3 = this.A;
      var x$4 = x$0.A;
      var $x_1 = ((x$3 === null) ? (x$4 === null) : (x$3 === x$4));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$5 = this.aJ;
      var x$6 = x$0.aJ;
      return ((x$5 === null) ? (x$6 === null) : (x$5 === x$6));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.v = (function() {
  return $m_sr_ScalaRunTime$().cc(this);
});
$p.ae = (function() {
  return 4;
});
$p.af = (function() {
  return "Edge";
});
$p.a7 = (function(n) {
  switch (n) {
    case 0: {
      return this.s;
      break;
    }
    case 1: {
      return this.A;
      break;
    }
    case 2: {
      return this.aJ;
      break;
    }
    case 3: {
      return this.cG;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lsketchlib_utils_room_Edge(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a3)));
}
var $d_Lsketchlib_utils_room_Edge = new $TypeData().i($c_Lsketchlib_utils_room_Edge, "sketchlib.utils.room.Edge", ({
  a3: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Footprint(rings) {
  this.bH = null;
  this.bH = rings;
}
$p = $c_Lsketchlib_utils_room_Footprint.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Footprint;
/** @constructor */
function $h_Lsketchlib_utils_room_Footprint() {
}
$h_Lsketchlib_utils_room_Footprint.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.S = (function() {
  return $m_s_util_hashing_MurmurHash3$().ee(this, (-905123115), true);
});
$p.H = (function(x$0) {
  return ((this === x$0) || ((x$0 instanceof $c_Lsketchlib_utils_room_Footprint) && $m_sr_BoxesRunTime$().Q(this.bH, x$0.bH)));
});
$p.v = (function() {
  return $m_sr_ScalaRunTime$().cc(this);
});
$p.ae = (function() {
  return 1;
});
$p.af = (function() {
  return "Footprint";
});
$p.a7 = (function(n) {
  if ((n === 0)) {
    return this.bH;
  }
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
function $isArrayOf_Lsketchlib_utils_room_Footprint(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a4)));
}
var $d_Lsketchlib_utils_room_Footprint = new $TypeData().i($c_Lsketchlib_utils_room_Footprint, "sketchlib.utils.room.Footprint", ({
  a4: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Painting(wall, shape, model, shadowRect, shadowFade, shadowStrength, basePos, baseRect) {
  this.dy = null;
  this.cK = null;
  this.dx = null;
  this.cI = null;
  this.cH = null;
  this.cJ = 0.0;
  this.dv = null;
  this.dw = null;
  this.dy = wall;
  this.cK = shape;
  this.dx = model;
  this.cI = shadowRect;
  this.cH = shadowFade;
  this.cJ = shadowStrength;
  this.dv = basePos;
  this.dw = baseRect;
}
$p = $c_Lsketchlib_utils_room_Painting.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Painting;
/** @constructor */
function $h_Lsketchlib_utils_room_Painting() {
}
$h_Lsketchlib_utils_room_Painting.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.S = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().i(acc, 990625508);
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.dy));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.cK));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.dx));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.cI));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.cH));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().ad(this.cJ));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.dv));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.dw));
  return $m_sr_Statics$().a0(acc, 8);
});
$p.H = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lsketchlib_utils_room_Painting)) {
    if ((this.cJ === x$0.cJ)) {
      var x = this.dy;
      var x$2 = x$0.dy;
      var $x_6 = ((x === null) ? (x$2 === null) : x.H(x$2));
    } else {
      var $x_6 = false;
    }
    if ($x_6) {
      var x$3 = this.cK;
      var x$4 = x$0.cK;
      var $x_5 = ((x$3 === null) ? (x$4 === null) : (x$3 === x$4));
    } else {
      var $x_5 = false;
    }
    if ($x_5) {
      var x$5 = this.dx;
      var x$6 = x$0.dx;
      var $x_4 = ((x$5 === null) ? (x$6 === null) : (x$5 === x$6));
    } else {
      var $x_4 = false;
    }
    if ($x_4) {
      var x$7 = this.cI;
      var x$8 = x$0.cI;
      var $x_3 = ((x$7 === null) ? (x$8 === null) : (x$7 === x$8));
    } else {
      var $x_3 = false;
    }
    if ($x_3) {
      var x$9 = this.cH;
      var x$10 = x$0.cH;
      var $x_2 = ((x$9 === null) ? (x$10 === null) : (x$9 === x$10));
    } else {
      var $x_2 = false;
    }
    if ($x_2) {
      var x$11 = this.dv;
      var x$12 = x$0.dv;
      var $x_1 = ((x$11 === null) ? (x$12 === null) : (x$11 === x$12));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$13 = this.dw;
      var x$14 = x$0.dw;
      return ((x$13 === null) ? (x$14 === null) : (x$13 === x$14));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.v = (function() {
  return $m_sr_ScalaRunTime$().cc(this);
});
$p.ae = (function() {
  return 8;
});
$p.af = (function() {
  return "Painting";
});
$p.a7 = (function(n) {
  switch (n) {
    case 0: {
      return this.dy;
      break;
    }
    case 1: {
      return this.cK;
      break;
    }
    case 2: {
      return this.dx;
      break;
    }
    case 3: {
      return this.cI;
      break;
    }
    case 4: {
      return this.cH;
      break;
    }
    case 5: {
      return this.cJ;
      break;
    }
    case 6: {
      return this.dv;
      break;
    }
    case 7: {
      return this.dw;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lsketchlib_utils_room_Painting(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a5)));
}
var $d_Lsketchlib_utils_room_Painting = new $TypeData().i($c_Lsketchlib_utils_room_Painting, "sketchlib.utils.room.Painting", ({
  a5: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_PaintingSpec(width, height, depth, image, sideStretch) {
  this.c0 = 0.0;
  this.bZ = 0.0;
  this.bI = 0.0;
  this.cL = null;
  this.ch = 0.0;
  this.c0 = width;
  this.bZ = height;
  this.bI = depth;
  this.cL = image;
  this.ch = sideStretch;
}
$p = $c_Lsketchlib_utils_room_PaintingSpec.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_PaintingSpec;
/** @constructor */
function $h_Lsketchlib_utils_room_PaintingSpec() {
}
$h_Lsketchlib_utils_room_PaintingSpec.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.S = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().i(acc, 1068570815);
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().ad(this.c0));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().ad(this.bZ));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().ad(this.bI));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.cL));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().ad(this.ch));
  return $m_sr_Statics$().a0(acc, 5);
});
$p.H = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lsketchlib_utils_room_PaintingSpec)) {
    if (((((this.c0 === x$0.c0) && (this.bZ === x$0.bZ)) && (this.bI === x$0.bI)) && (this.ch === x$0.ch))) {
      var x = this.cL;
      var x$2 = x$0.cL;
      return ((x === null) ? (x$2 === null) : (x === x$2));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.v = (function() {
  return $m_sr_ScalaRunTime$().cc(this);
});
$p.ae = (function() {
  return 5;
});
$p.af = (function() {
  return "PaintingSpec";
});
$p.a7 = (function(n) {
  switch (n) {
    case 0: {
      return this.c0;
      break;
    }
    case 1: {
      return this.bZ;
      break;
    }
    case 2: {
      return this.bI;
      break;
    }
    case 3: {
      return this.cL;
      break;
    }
    case 4: {
      return this.ch;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lsketchlib_utils_room_PaintingSpec(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a6)));
}
var $d_Lsketchlib_utils_room_PaintingSpec = new $TypeData().i($c_Lsketchlib_utils_room_PaintingSpec, "sketchlib.utils.room.PaintingSpec", ({
  a6: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Ring(points, facing, height) {
  this.aL = null;
  this.cM = 0.0;
  this.cN = 0.0;
  this.aL = points;
  this.cM = facing;
  this.cN = height;
}
$p = $c_Lsketchlib_utils_room_Ring.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Ring;
/** @constructor */
function $h_Lsketchlib_utils_room_Ring() {
}
$h_Lsketchlib_utils_room_Ring.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.S = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().i(acc, 2547280);
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.aL));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.cM));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().ad(this.cN));
  return $m_sr_Statics$().a0(acc, 3);
});
$p.H = (function(x$0) {
  return ((this === x$0) || ((x$0 instanceof $c_Lsketchlib_utils_room_Ring) && (((this.cN === x$0.cN) && $m_sr_BoxesRunTime$().Q(this.aL, x$0.aL)) && (this.cM === x$0.cM))));
});
$p.v = (function() {
  return $m_sr_ScalaRunTime$().cc(this);
});
$p.ae = (function() {
  return 3;
});
$p.af = (function() {
  return "Ring";
});
$p.a7 = (function(n) {
  switch (n) {
    case 0: {
      return this.aL;
      break;
    }
    case 1: {
      return this.cM;
      break;
    }
    case 2: {
      return this.cN;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lsketchlib_utils_room_Ring(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a7)));
}
var $d_Lsketchlib_utils_room_Ring = new $TypeData().i($c_Lsketchlib_utils_room_Ring, "sketchlib.utils.room.Ring", ({
  a7: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Wall(center, width, height, inwardNormal) {
  this.b7 = null;
  this.a5 = 0.0;
  this.a4 = 0.0;
  this.b8 = null;
  this.b7 = center;
  this.a5 = width;
  this.a4 = height;
  this.b8 = inwardNormal;
}
$p = $c_Lsketchlib_utils_room_Wall.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Wall;
/** @constructor */
function $h_Lsketchlib_utils_room_Wall() {
}
$h_Lsketchlib_utils_room_Wall.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.S = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().i(acc, 2688490);
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.b7));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().ad(this.a5));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().ad(this.a4));
  acc = $m_sr_Statics$().i(acc, $m_sr_Statics$().u(this.b8));
  return $m_sr_Statics$().a0(acc, 4);
});
$p.H = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lsketchlib_utils_room_Wall)) {
    if (((this.a5 === x$0.a5) && (this.a4 === x$0.a4))) {
      var x = this.b7;
      var x$2 = x$0.b7;
      var $x_1 = ((x === null) ? (x$2 === null) : (x === x$2));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$3 = this.b8;
      var x$4 = x$0.b8;
      return ((x$3 === null) ? (x$4 === null) : (x$3 === x$4));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.v = (function() {
  return $m_sr_ScalaRunTime$().cc(this);
});
$p.ae = (function() {
  return 4;
});
$p.af = (function() {
  return "Wall";
});
$p.a7 = (function(n) {
  switch (n) {
    case 0: {
      return this.b7;
      break;
    }
    case 1: {
      return this.a5;
      break;
    }
    case 2: {
      return this.a4;
      break;
    }
    case 3: {
      return this.b8;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lsketchlib_utils_room_Wall(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a8)));
}
var $d_Lsketchlib_utils_room_Wall = new $TypeData().i($c_Lsketchlib_utils_room_Wall, "sketchlib.utils.room.Wall", ({
  a8: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$() {
}
$p = $c_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$() {
}
$h_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$, "trivalibs.graphics.math.cpu.Mat4$given_Mat4Mutable_Mat4$", ({
  cH: 1,
  aa: 1,
  ct: 1,
  cw: 1
}));
var $n_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$;
function $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$() {
  if ((!$n_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$)) {
    $n_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$ = new $c_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$();
  }
  return $n_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$() {
}
$p = $c_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$() {
}
$h_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$, "trivalibs.graphics.math.cpu.Quat$given_Vec4Mutable_Quat$", ({
  cL: 1,
  ab: 1,
  cB: 1,
  cE: 1
}));
var $n_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$;
function $m_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$() {
  if ((!$n_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$)) {
    $n_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$ = new $c_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$();
  }
  return $n_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$;
}
class $c_jl_ArithmeticException extends $c_jl_RuntimeException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, s, null, true, true);
  }
}
var $d_jl_ArithmeticException = new $TypeData().i($c_jl_ArithmeticException, "java.lang.ArithmeticException", ({
  ag: 1,
  i: 1,
  h: 1,
  j: 1,
  a: 1
}));
function $f_jl_Byte__equals__O__Z($thiz, that) {
  return Object.is($thiz, that);
}
function $f_jl_Byte__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Byte__toString__T($thiz) {
  return ("" + $thiz);
}
var $d_jl_Byte = new $TypeData().i(0, "java.lang.Byte", ({
  ai: 1,
  l: 1,
  a: 1,
  f: 1,
  g: 1
}), ((x) => $isByte(x)));
function $ct_jl_IllegalArgumentException__($thiz) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, null, null, true, true);
  return $thiz;
}
class $c_jl_IllegalArgumentException extends $c_jl_RuntimeException {
}
var $d_jl_IllegalArgumentException = new $TypeData().i($c_jl_IllegalArgumentException, "java.lang.IllegalArgumentException", ({
  K: 1,
  i: 1,
  h: 1,
  j: 1,
  a: 1
}));
function $ct_jl_IndexOutOfBoundsException__T__($thiz, s) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, s, null, true, true);
  return $thiz;
}
function $ct_jl_IndexOutOfBoundsException__I__($thiz, index) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, ("Index out of range: " + index), null, true, true);
  return $thiz;
}
class $c_jl_IndexOutOfBoundsException extends $c_jl_RuntimeException {
}
var $d_jl_IndexOutOfBoundsException = new $TypeData().i($c_jl_IndexOutOfBoundsException, "java.lang.IndexOutOfBoundsException", ({
  al: 1,
  i: 1,
  h: 1,
  j: 1,
  a: 1
}));
function $ct_jl_NullPointerException__T__($thiz, s) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, s, null, true, true);
  return $thiz;
}
function $ct_jl_NullPointerException__($thiz) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, null, null, true, true);
  return $thiz;
}
class $c_jl_NullPointerException extends $c_jl_RuntimeException {
}
var $d_jl_NullPointerException = new $TypeData().i($c_jl_NullPointerException, "java.lang.NullPointerException", ({
  an: 1,
  i: 1,
  h: 1,
  j: 1,
  a: 1
}));
function $isArrayOf_jl_SecurityException(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ap)));
}
function $f_jl_Short__equals__O__Z($thiz, that) {
  return Object.is($thiz, that);
}
function $f_jl_Short__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Short__toString__T($thiz) {
  return ("" + $thiz);
}
var $d_jl_Short = new $TypeData().i(0, "java.lang.Short", ({
  aq: 1,
  l: 1,
  a: 1,
  f: 1,
  g: 1
}), ((x) => $isShort(x)));
class $c_jl_UnsupportedOperationException extends $c_jl_RuntimeException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, s, null, true, true);
  }
}
var $d_jl_UnsupportedOperationException = new $TypeData().i($c_jl_UnsupportedOperationException, "java.lang.UnsupportedOperationException", ({
  au: 1,
  i: 1,
  h: 1,
  j: 1,
  a: 1
}));
class $c_ju_NoSuchElementException extends $c_jl_RuntimeException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, s, null, true, true);
  }
}
var $d_ju_NoSuchElementException = new $TypeData().i($c_ju_NoSuchElementException, "java.util.NoSuchElementException", ({
  ay: 1,
  i: 1,
  h: 1,
  j: 1,
  a: 1
}));
/** @constructor */
function $c_s_Product$$anon$1(outer) {
  this.di = 0;
  this.hc = 0;
  this.hb = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  this.hb = outer;
  this.di = 0;
  this.hc = outer.ae();
}
$p = $c_s_Product$$anon$1.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_s_Product$$anon$1;
/** @constructor */
function $h_s_Product$$anon$1() {
}
$h_s_Product$$anon$1.prototype = $p;
$p.I = (function() {
  return (this.di < this.hc);
});
$p.B = (function() {
  var result = this.hb.a7(this.di);
  this.di = ((1 + this.di) | 0);
  return result;
});
var $d_s_Product$$anon$1 = new $TypeData().i($c_s_Product$$anon$1, "scala.Product$$anon$1", ({
  aF: 1,
  n: 1,
  d: 1,
  e: 1,
  o: 1
}));
function $ct_T2__O__O__($thiz, _1, _2) {
  $thiz.fr = _1;
  $thiz.fs = _2;
  return $thiz;
}
/** @constructor */
function $c_T2() {
  this.fr = null;
  this.fs = null;
}
$p = $c_T2.prototype = new $h_O();
$p.constructor = $c_T2;
/** @constructor */
function $h_T2() {
}
$h_T2.prototype = $p;
$p.ae = (function() {
  return 2;
});
$p.a7 = (function(n) {
  return $f_s_Product2__productElement__I__O(this, n);
});
$p.M = (function() {
  return this.fr;
});
$p.O = (function() {
  return this.fs;
});
$p.v = (function() {
  return (((("(" + this.M()) + ",") + this.O()) + ")");
});
$p.af = (function() {
  return "Tuple2";
});
$p.at = (function() {
  return new $c_sr_ScalaRunTime$$anon$1(this);
});
$p.S = (function() {
  return $m_s_util_hashing_MurmurHash3$().ee(this, (-116390334), true);
});
$p.H = (function(x$1) {
  return ((this === x$1) || ((x$1 instanceof $c_T2) && ($m_sr_BoxesRunTime$().Q(this.M(), x$1.M()) && $m_sr_BoxesRunTime$().Q(this.O(), x$1.O()))));
});
function $isArrayOf_T2(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.C)));
}
var $d_T2 = new $TypeData().i($c_T2, "scala.Tuple2", ({
  C: 1,
  O: 1,
  c: 1,
  b: 1,
  a: 1
}));
/** @constructor */
function $c_T3(_1, _2, _3) {
  this.av = null;
  this.bA = null;
  this.bR = null;
  this.av = _1;
  this.bA = _2;
  this.bR = _3;
}
$p = $c_T3.prototype = new $h_O();
$p.constructor = $c_T3;
/** @constructor */
function $h_T3() {
}
$h_T3.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.ae = (function() {
  return 3;
});
$p.a7 = (function(n) {
  return $f_s_Product3__productElement__I__O(this, n);
});
$p.S = (function() {
  return $m_s_util_hashing_MurmurHash3$().ee(this, (-192629203), true);
});
$p.H = (function(x$0) {
  return ((this === x$0) || ((x$0 instanceof $c_T3) && (($m_sr_BoxesRunTime$().Q(this.av, x$0.av) && $m_sr_BoxesRunTime$().Q(this.bA, x$0.bA)) && $m_sr_BoxesRunTime$().Q(this.bR, x$0.bR))));
});
$p.af = (function() {
  return "Tuple3";
});
$p.v = (function() {
  return (((((("(" + this.av) + ",") + this.bA) + ",") + this.bR) + ")");
});
function $isArrayOf_T3(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.P)));
}
var $d_T3 = new $TypeData().i($c_T3, "scala.Tuple3", ({
  P: 1,
  b: 1,
  c: 1,
  aH: 1,
  a: 1
}));
/** @constructor */
function $c_T4(_1, _2, _3, _4) {
  this.aE = null;
  this.bB = null;
  this.aF = null;
  this.aG = null;
  this.aE = _1;
  this.bB = _2;
  this.aF = _3;
  this.aG = _4;
}
$p = $c_T4.prototype = new $h_O();
$p.constructor = $c_T4;
/** @constructor */
function $h_T4() {
}
$h_T4.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.ae = (function() {
  return 4;
});
$p.a7 = (function(n) {
  return $f_s_Product4__productElement__I__O(this, n);
});
$p.S = (function() {
  return $m_s_util_hashing_MurmurHash3$().ee(this, (-1542739752), true);
});
$p.H = (function(x$0) {
  return ((this === x$0) || ((x$0 instanceof $c_T4) && ((($m_sr_BoxesRunTime$().Q(this.aE, x$0.aE) && $m_sr_BoxesRunTime$().Q(this.bB, x$0.bB)) && $m_sr_BoxesRunTime$().Q(this.aF, x$0.aF)) && $m_sr_BoxesRunTime$().Q(this.aG, x$0.aG))));
});
$p.af = (function() {
  return "Tuple4";
});
$p.v = (function() {
  return (((((((("(" + this.aE) + ",") + this.bB) + ",") + this.aF) + ",") + this.aG) + ")");
});
function $isArrayOf_T4(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.Q)));
}
var $d_T4 = new $TypeData().i($c_T4, "scala.Tuple4", ({
  Q: 1,
  b: 1,
  c: 1,
  aI: 1,
  a: 1
}));
function $f_sc_Iterable__toString__T($thiz) {
  return $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, ($thiz.gH() + "("), ", ", ")");
}
/** @constructor */
function $c_sc_Iterator$$anon$19() {
}
$p = $c_sc_Iterator$$anon$19.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$$anon$19;
/** @constructor */
function $h_sc_Iterator$$anon$19() {
}
$h_sc_Iterator$$anon$19.prototype = $p;
$p.I = (function() {
  return false;
});
$p.mO = (function() {
  throw new $c_ju_NoSuchElementException("next on empty iterator");
});
$p.b1 = (function() {
  return 0;
});
$p.B = (function() {
  this.mO();
});
$p.fk = (function(from, until) {
  return this;
});
var $d_sc_Iterator$$anon$19 = new $TypeData().i($c_sc_Iterator$$anon$19, "scala.collection.Iterator$$anon$19", ({
  aR: 1,
  n: 1,
  d: 1,
  e: 1,
  o: 1
}));
function $p_sc_Iterator$ConcatIterator__merge$1__V($thiz) {
  while (true) {
    if (($thiz.ag instanceof $c_sc_Iterator$ConcatIterator)) {
      var c = $thiz.ag;
      $thiz.ag = c.ag;
      $thiz.bU = c.bU;
      if ((c.ax !== null)) {
        if (($thiz.aw === null)) {
          $thiz.aw = c.aw;
        }
        var x$proxy10 = c.aw;
        if ((x$proxy10 === null)) {
          $m_sr_Scala3RunTime$().fg();
        }
        x$proxy10.dj = $thiz.ax;
        $thiz.ax = c.ax;
      }
    } else {
      return (void 0);
    }
  }
}
function $p_sc_Iterator$ConcatIterator__advance$1__Z($thiz) {
  while (true) {
    if (($thiz.ax === null)) {
      $thiz.ag = null;
      $thiz.aw = null;
      return false;
    } else {
      $thiz.ag = $thiz.ax.mn();
      if (($thiz.aw === $thiz.ax)) {
        var x$proxy12 = $thiz.aw;
        if ((x$proxy12 === null)) {
          $m_sr_Scala3RunTime$().fg();
        }
        $thiz.aw = x$proxy12.dj;
      }
      $thiz.ax = $thiz.ax.dj;
      $p_sc_Iterator$ConcatIterator__merge$1__V($thiz);
      if ($thiz.bU) {
        return true;
      } else {
        if ((!(($thiz.ag !== null) && $thiz.ag.I()))) {
          continue;
        }
        $thiz.bU = true;
        return true;
      }
    }
  }
}
/** @constructor */
function $c_sc_Iterator$ConcatIterator(from) {
  this.ag = null;
  this.ax = null;
  this.aw = null;
  this.bU = false;
  this.ag = from;
  this.ax = null;
  this.aw = null;
  this.bU = false;
}
$p = $c_sc_Iterator$ConcatIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$ConcatIterator;
/** @constructor */
function $h_sc_Iterator$ConcatIterator() {
}
$h_sc_Iterator$ConcatIterator.prototype = $p;
$p.I = (function() {
  if (this.bU) {
    return true;
  } else if ((this.ag !== null)) {
    if (this.ag.I()) {
      this.bU = true;
      return true;
    } else {
      return $p_sc_Iterator$ConcatIterator__advance$1__Z(this);
    }
  } else {
    return false;
  }
});
$p.B = (function() {
  if (this.I()) {
    this.bU = false;
    var x$proxy13 = this.ag;
    if ((x$proxy13 === null)) {
      $m_sr_Scala3RunTime$().fg();
    }
    return x$proxy13.B();
  } else {
    return $m_sc_Iterator$().bT.B();
  }
});
$p.lH = (function(that) {
  var c = new $c_sc_Iterator$ConcatIteratorCell(that, null);
  if ((this.ax === null)) {
    this.ax = c;
    this.aw = c;
  } else {
    var x$proxy14 = this.aw;
    if ((x$proxy14 === null)) {
      $m_sr_Scala3RunTime$().fg();
    }
    x$proxy14.dj = c;
    this.aw = c;
  }
  if ((this.ag === null)) {
    this.ag = $m_sc_Iterator$().bT;
  }
  return this;
});
function $isArrayOf_sc_Iterator$ConcatIterator(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.S)));
}
var $d_sc_Iterator$ConcatIterator = new $TypeData().i($c_sc_Iterator$ConcatIterator, "scala.collection.Iterator$ConcatIterator", ({
  S: 1,
  n: 1,
  d: 1,
  e: 1,
  o: 1
}));
function $p_sc_Iterator$SliceIterator__skip__V($thiz) {
  while (($thiz.bC > 0)) {
    if ($thiz.bV.I()) {
      $thiz.bV.B();
      $thiz.bC = (($thiz.bC - 1) | 0);
    } else {
      $thiz.bC = 0;
    }
  }
}
function $p_sc_Iterator$SliceIterator__adjustedBound$1__I__I($thiz, lo$1) {
  if (($thiz.an < 0)) {
    return (-1);
  } else {
    var that = (($thiz.an - lo$1) | 0);
    return ((that < 0) ? 0 : that);
  }
}
/** @constructor */
function $c_sc_Iterator$SliceIterator(underlying, start, limit) {
  this.bV = null;
  this.an = 0;
  this.bC = 0;
  this.bV = underlying;
  this.an = limit;
  this.bC = start;
}
$p = $c_sc_Iterator$SliceIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$SliceIterator;
/** @constructor */
function $h_sc_Iterator$SliceIterator() {
}
$h_sc_Iterator$SliceIterator.prototype = $p;
$p.b1 = (function() {
  var size = this.bV.b1();
  if ((size < 0)) {
    return (-1);
  } else {
    var that = ((size - this.bC) | 0);
    var dropSize = ((that < 0) ? 0 : that);
    if ((this.an < 0)) {
      return dropSize;
    } else {
      var x = this.an;
      return ((x < dropSize) ? x : dropSize);
    }
  }
});
$p.I = (function() {
  $p_sc_Iterator$SliceIterator__skip__V(this);
  return ((this.an !== 0) && this.bV.I());
});
$p.B = (function() {
  $p_sc_Iterator$SliceIterator__skip__V(this);
  if ((this.an > 0)) {
    this.an = ((this.an - 1) | 0);
    return this.bV.B();
  } else {
    return ((this.an < 0) ? this.bV.B() : $m_sc_Iterator$().bT.B());
  }
});
$p.fk = (function(from, until) {
  var lo = ((from > 0) ? from : 0);
  if ((until < 0)) {
    var rest = $p_sc_Iterator$SliceIterator__adjustedBound$1__I__I(this, lo);
  } else if ((until <= lo)) {
    var rest = 0;
  } else if ((this.an < 0)) {
    var rest = ((until - lo) | 0);
  } else {
    var x = $p_sc_Iterator$SliceIterator__adjustedBound$1__I__I(this, lo);
    var that = ((until - lo) | 0);
    var rest = ((x < that) ? x : that);
  }
  var sum = ((this.bC + lo) | 0);
  if ((rest === 0)) {
    return $m_sc_Iterator$().bT;
  } else if ((sum < 0)) {
    this.bC = 2147483647;
    this.an = 0;
    return $f_sc_Iterator__concat__F0__sc_Iterator(this, new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => new $c_sc_Iterator$SliceIterator(this.bV, ((sum - 2147483647) | 0), rest))));
  } else {
    this.bC = sum;
    this.an = rest;
    return this;
  }
});
var $d_sc_Iterator$SliceIterator = new $TypeData().i($c_sc_Iterator$SliceIterator, "scala.collection.Iterator$SliceIterator", ({
  aT: 1,
  n: 1,
  d: 1,
  e: 1,
  o: 1
}));
function $f_sc_LinearSeqOps__apply__I__O($thiz, n) {
  if ((n < 0)) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
  }
  var skipped = $thiz.lZ(n);
  if (skipped.a1()) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
  }
  return skipped.gP();
}
function $f_sc_LinearSeqOps__sameElements__sc_IterableOnce__Z($thiz, that) {
  return ($is_sc_LinearSeq(that) ? $p_sc_LinearSeqOps__linearSeqEq$1__sc_LinearSeq__sc_LinearSeq__Z($thiz, $thiz, that) : $f_sc_SeqOps__sameElements__sc_IterableOnce__Z($thiz, that));
}
function $p_sc_LinearSeqOps__linearSeqEq$1__sc_LinearSeq__sc_LinearSeq__Z($thiz, a, b) {
  var b$tailLocal1 = b;
  var a$tailLocal1 = a;
  while (true) {
    if ((a$tailLocal1 === b$tailLocal1)) {
      return true;
    } else {
      if ((((!a$tailLocal1.a1()) && (!b$tailLocal1.a1())) && $m_sr_BoxesRunTime$().Q(a$tailLocal1.gP(), b$tailLocal1.gP()))) {
        var a$tailLocal1$tmp1 = a$tailLocal1.h2();
        var b$tailLocal1$tmp1 = b$tailLocal1.h2();
        a$tailLocal1 = a$tailLocal1$tmp1;
        b$tailLocal1 = b$tailLocal1$tmp1;
        continue;
      }
      return (a$tailLocal1.a1() && b$tailLocal1.a1());
    }
  }
}
/** @constructor */
function $c_sr_ScalaRunTime$$anon$1(x$1) {
  this.hq = null;
  this.dl = 0;
  this.hp = 0;
  this.hq = x$1;
  this.dl = 0;
  this.hp = x$1.ae();
}
$p = $c_sr_ScalaRunTime$$anon$1.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sr_ScalaRunTime$$anon$1;
/** @constructor */
function $h_sr_ScalaRunTime$$anon$1() {
}
$h_sr_ScalaRunTime$$anon$1.prototype = $p;
$p.I = (function() {
  return (this.dl < this.hp);
});
$p.B = (function() {
  var result = this.hq.a7(this.dl);
  this.dl = ((1 + this.dl) | 0);
  return result;
});
var $d_sr_ScalaRunTime$$anon$1 = new $TypeData().i($c_sr_ScalaRunTime$$anon$1, "scala.runtime.ScalaRunTime$$anon$1", ({
  bC: 1,
  n: 1,
  d: 1,
  e: 1,
  o: 1
}));
function $f_jl_Double__equals__O__Z($thiz, that) {
  return Object.is($thiz, that);
}
function $f_jl_Double__hashCode__I($thiz) {
  var valueInt = ($thiz | 0);
  if (((valueInt === $thiz) && ((1.0 / $thiz) !== (-Infinity)))) {
    return valueInt;
  } else if (($thiz !== $thiz)) {
    return 2146959360;
  } else {
    var fpBitsDataView = $fpBitsDataView;
    fpBitsDataView.setFloat64(0, $thiz, true);
    return ((fpBitsDataView.getInt32(0, true) | 0) ^ (fpBitsDataView.getInt32(4, true) | 0));
  }
}
function $f_jl_Double__toString__T($thiz) {
  return ("" + $thiz);
}
function $isArrayOf_jl_Double(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.J)));
}
var $d_jl_Double = new $TypeData().i(0, "java.lang.Double", ({
  J: 1,
  l: 1,
  a: 1,
  f: 1,
  g: 1,
  p: 1
}), ((x) => ((typeof x) === "number")));
function $f_jl_Float__equals__O__Z($thiz, that) {
  return Object.is($thiz, that);
}
function $f_jl_Float__hashCode__I($thiz) {
  var value = $thiz;
  var valueInt = (value | 0);
  if (((valueInt === value) && ((1.0 / value) !== (-Infinity)))) {
    return valueInt;
  } else if ((value !== value)) {
    return 2146959360;
  } else {
    var fpBitsDataView = $fpBitsDataView;
    fpBitsDataView.setFloat64(0, value, true);
    return ((fpBitsDataView.getInt32(0, true) | 0) ^ (fpBitsDataView.getInt32(4, true) | 0));
  }
}
function $f_jl_Float__toString__T($thiz) {
  return ("" + $thiz);
}
var $d_jl_Float = new $TypeData().i(0, "java.lang.Float", ({
  ak: 1,
  l: 1,
  a: 1,
  f: 1,
  g: 1,
  p: 1
}), ((x) => $isFloat(x)));
function $f_jl_Integer__equals__O__Z($thiz, that) {
  return Object.is($thiz, that);
}
function $f_jl_Integer__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Integer__toString__T($thiz) {
  return ("" + $thiz);
}
function $isArrayOf_jl_Integer(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.L)));
}
var $d_jl_Integer = new $TypeData().i(0, "java.lang.Integer", ({
  L: 1,
  l: 1,
  a: 1,
  f: 1,
  g: 1,
  p: 1
}), ((x) => $isInt(x)));
function $f_jl_Long__equals__O__Z($thiz, $thizhi, that) {
  if ((that instanceof $Long)) {
    var $x_1 = that;
    var this$1_$_lo = $x_1.l;
    var this$1_$_hi = $x_1.h;
    return ((($thiz ^ this$1_$_lo) | ($thizhi ^ this$1_$_hi)) === 0);
  } else {
    return false;
  }
}
function $f_jl_Long__hashCode__I($thiz, $thizhi) {
  return ($thiz ^ $thizhi);
}
function $f_jl_Long__toString__T($thiz, $thizhi) {
  return $m_RTLong$().kS($thiz, $thizhi);
}
function $isArrayOf_jl_Long(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.M)));
}
var $d_jl_Long = new $TypeData().i(0, "java.lang.Long", ({
  M: 1,
  l: 1,
  a: 1,
  f: 1,
  g: 1,
  p: 1
}), ((x) => (x instanceof $Long)));
class $c_jl_NumberFormatException extends $c_jl_IllegalArgumentException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, s, null, true, true);
  }
}
var $d_jl_NumberFormatException = new $TypeData().i($c_jl_NumberFormatException, "java.lang.NumberFormatException", ({
  ao: 1,
  K: 1,
  i: 1,
  h: 1,
  j: 1,
  a: 1
}));
function $f_T__hashCode__I($thiz) {
  var n = $thiz.length;
  var h = 0;
  var i = 0;
  while ((i !== n)) {
    h = (((((h << 5) - h) | 0) + $thiz.charCodeAt(i)) | 0);
    i = ((1 + i) | 0);
  }
  return h;
}
function $f_T__equals__O__Z($thiz, that) {
  return ($thiz === that);
}
function $f_T__indexOf__I__I($thiz, ch) {
  var str = $m_jl_Character$().nI(ch);
  return ($thiz.indexOf(str) | 0);
}
function $f_T__toString__T($thiz) {
  return $thiz;
}
var $d_T = new $TypeData().i(0, "java.lang.String", ({
  ar: 1,
  a: 1,
  f: 1,
  z: 1,
  g: 1,
  p: 1
}), ((x) => ((typeof x) === "string")));
/** @constructor */
function $c_sc_AbstractIterable() {
}
$p = $c_sc_AbstractIterable.prototype = new $h_O();
$p.constructor = $c_sc_AbstractIterable;
/** @constructor */
function $h_sc_AbstractIterable() {
}
$h_sc_AbstractIterable.prototype = $p;
$p.gE = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.gH = (function() {
  return this.fl();
});
function $p_sc_IndexedSeqView$IndexedSeqViewIterator__formatRange$1__I__I($thiz, value) {
  return ((value < 0) ? 0 : ((value > $thiz.aH) ? $thiz.aH : value));
}
/** @constructor */
function $c_sc_IndexedSeqView$IndexedSeqViewIterator(self) {
  this.hf = null;
  this.bS = 0;
  this.aH = 0;
  this.hf = self;
  this.bS = 0;
  this.aH = self.J();
}
$p = $c_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_IndexedSeqView$IndexedSeqViewIterator;
/** @constructor */
function $h_sc_IndexedSeqView$IndexedSeqViewIterator() {
}
$h_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = $p;
$p.b1 = (function() {
  return this.aH;
});
$p.I = (function() {
  return (this.aH > 0);
});
$p.B = (function() {
  if ((this.aH > 0)) {
    var r = this.hf.ar(this.bS);
    this.bS = ((1 + this.bS) | 0);
    this.aH = ((this.aH - 1) | 0);
    return r;
  } else {
    return $m_sc_Iterator$().bT.B();
  }
});
$p.gJ = (function(n) {
  if ((n > 0)) {
    this.bS = ((this.bS + n) | 0);
    var b = ((this.aH - n) | 0);
    this.aH = ((b < 0) ? 0 : b);
  }
  return this;
});
$p.fk = (function(from, until) {
  var formatFrom = $p_sc_IndexedSeqView$IndexedSeqViewIterator__formatRange$1__I__I(this, from);
  var formatUntil = $p_sc_IndexedSeqView$IndexedSeqViewIterator__formatRange$1__I__I(this, until);
  var b = ((formatUntil - formatFrom) | 0);
  this.aH = ((b < 0) ? 0 : b);
  this.bS = ((this.bS + formatFrom) | 0);
  return this;
});
var $d_sc_IndexedSeqView$IndexedSeqViewIterator = new $TypeData().i($c_sc_IndexedSeqView$IndexedSeqViewIterator, "scala.collection.IndexedSeqView$IndexedSeqViewIterator", ({
  aO: 1,
  n: 1,
  d: 1,
  e: 1,
  o: 1,
  a: 1
}));
/** @constructor */
function $c_T2$mcDD$sp(_1$mcD$sp, _2$mcD$sp) {
  this.fr = null;
  this.fs = null;
  this.hd = 0.0;
  this.he = 0.0;
  this.hd = _1$mcD$sp;
  this.he = _2$mcD$sp;
  $ct_T2__O__O__(this, null, null);
}
$p = $c_T2$mcDD$sp.prototype = new $h_T2();
$p.constructor = $c_T2$mcDD$sp;
/** @constructor */
function $h_T2$mcDD$sp() {
}
$h_T2$mcDD$sp.prototype = $p;
$p.O = (function() {
  return this.he;
});
$p.M = (function() {
  return this.hd;
});
var $d_T2$mcDD$sp = new $TypeData().i($c_T2$mcDD$sp, "scala.Tuple2$mcDD$sp", ({
  aJ: 1,
  C: 1,
  O: 1,
  c: 1,
  b: 1,
  a: 1,
  aG: 1
}));
function $f_sc_View__toString__T($thiz) {
  return ($thiz.fl() + "(<not computed>)");
}
class $c_sjs_js_JavaScriptException extends $c_jl_RuntimeException {
  constructor(exception) {
    super();
    this.x = null;
    this.x = exception;
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, null, null, true, true);
  }
  gO() {
    return $dp_toString__T(this.x);
  }
  af() {
    return "JavaScriptException";
  }
  ae() {
    return 1;
  }
  a7(x$1) {
    return ((x$1 === 0) ? this.x : $m_sr_Statics$().mu(x$1));
  }
  at() {
    return new $c_sr_ScalaRunTime$$anon$1(this);
  }
  S() {
    return $m_s_util_hashing_MurmurHash3$().ee(this, 1744042595, true);
  }
  H(x$1) {
    return ((this === x$1) || ((x$1 instanceof $c_sjs_js_JavaScriptException) && $m_sr_BoxesRunTime$().Q(this.x, x$1.x)));
  }
}
function $isArrayOf_sjs_js_JavaScriptException(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a0)));
}
var $d_sjs_js_JavaScriptException = new $TypeData().i($c_sjs_js_JavaScriptException, "scala.scalajs.js.JavaScriptException", ({
  a0: 1,
  i: 1,
  h: 1,
  j: 1,
  a: 1,
  c: 1,
  b: 1
}));
function $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq($thiz, n, s) {
  var s$tailLocal1 = s;
  var n$tailLocal1 = n;
  while (true) {
    if (((n$tailLocal1 <= 0) || s$tailLocal1.a1())) {
      return s$tailLocal1;
    } else {
      var n$tailLocal1$tmp1 = ((n$tailLocal1 - 1) | 0);
      var s$tailLocal1$tmp1 = s$tailLocal1.h2();
      n$tailLocal1 = n$tailLocal1$tmp1;
      s$tailLocal1 = s$tailLocal1$tmp1;
    }
  }
}
/** @constructor */
function $c_sc_AbstractView() {
}
$p = $c_sc_AbstractView.prototype = new $h_sc_AbstractIterable();
$p.constructor = $c_sc_AbstractView;
/** @constructor */
function $h_sc_AbstractView() {
}
$h_sc_AbstractView.prototype = $p;
$p.v = (function() {
  return $f_sc_View__toString__T(this);
});
function $f_sc_Seq__equals__O__Z($thiz, o) {
  if (($thiz === o)) {
    return true;
  } else {
    if ($is_sc_Seq(o)) {
      if (o.ke($thiz)) {
        return $thiz.gV(o);
      }
    }
    return false;
  }
}
function $is_sc_Seq(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.q)));
}
function $isArrayOf_sc_Seq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.q)));
}
/** @constructor */
function $c_sc_AbstractSeq() {
}
$p = $c_sc_AbstractSeq.prototype = new $h_sc_AbstractIterable();
$p.constructor = $c_sc_AbstractSeq;
/** @constructor */
function $h_sc_AbstractSeq() {
}
$h_sc_AbstractSeq.prototype = $p;
$p.gV = (function(that) {
  return $f_sc_SeqOps__sameElements__sc_IterableOnce__Z(this, that);
});
$p.ke = (function(that) {
  return true;
});
$p.H = (function(o) {
  return $f_sc_Seq__equals__O__Z(this, o);
});
$p.S = (function() {
  return $m_s_util_hashing_MurmurHash3$().kL(this);
});
$p.v = (function() {
  return $f_sc_Iterable__toString__T(this);
});
/** @constructor */
function $c_sc_AbstractSeqView() {
}
$p = $c_sc_AbstractSeqView.prototype = new $h_sc_AbstractView();
$p.constructor = $c_sc_AbstractSeqView;
/** @constructor */
function $h_sc_AbstractSeqView() {
}
$h_sc_AbstractSeqView.prototype = $p;
function $is_sc_IndexedSeq(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.t)));
}
function $isArrayOf_sc_IndexedSeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.t)));
}
function $is_sc_LinearSeq(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.F)));
}
function $isArrayOf_sc_LinearSeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.F)));
}
function $ct_sc_SeqView$Id__sc_SeqOps__($thiz, underlying) {
  $thiz.dk = underlying;
  return $thiz;
}
/** @constructor */
function $c_sc_SeqView$Id() {
  this.dk = null;
}
$p = $c_sc_SeqView$Id.prototype = new $h_sc_AbstractSeqView();
$p.constructor = $c_sc_SeqView$Id;
/** @constructor */
function $h_sc_SeqView$Id() {
}
$h_sc_SeqView$Id.prototype = $p;
$p.ar = (function(idx) {
  return this.dk.ar(idx);
});
$p.J = (function() {
  return this.dk.J();
});
$p.a1 = (function() {
  return this.dk.a1();
});
/** @constructor */
function $c_sc_IndexedSeqView$Id(underlying) {
  this.dk = null;
  $ct_sc_SeqView$Id__sc_SeqOps__(this, underlying);
}
$p = $c_sc_IndexedSeqView$Id.prototype = new $h_sc_SeqView$Id();
$p.constructor = $c_sc_IndexedSeqView$Id;
/** @constructor */
function $h_sc_IndexedSeqView$Id() {
}
$h_sc_IndexedSeqView$Id.prototype = $p;
$p.fd = (function(len) {
  var x = this.J();
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.b1 = (function() {
  return this.J();
});
$p.as = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(this);
});
$p.fl = (function() {
  return "IndexedSeqView";
});
var $d_sc_IndexedSeqView$Id = new $TypeData().i($c_sc_IndexedSeqView$Id, "scala.collection.IndexedSeqView$Id", ({
  aN: 1,
  aW: 1,
  aK: 1,
  aL: 1,
  D: 1,
  d: 1,
  e: 1,
  w: 1,
  v: 1,
  u: 1,
  a: 1,
  aZ: 1,
  x: 1,
  aV: 1,
  E: 1,
  aM: 1
}));
/** @constructor */
function $c_sci_AbstractSeq() {
}
$p = $c_sci_AbstractSeq.prototype = new $h_sc_AbstractSeq();
$p.constructor = $c_sci_AbstractSeq;
/** @constructor */
function $h_sci_AbstractSeq() {
}
$h_sci_AbstractSeq.prototype = $p;
function $f_sci_IndexedSeq__canEqual__O__Z($thiz, that) {
  return ($is_sci_IndexedSeq(that) ? ($thiz.J() === that.J()) : true);
}
function $f_sci_IndexedSeq__sameElements__sc_IterableOnce__Z($thiz, o) {
  if ($is_sci_IndexedSeq(o)) {
    if (($thiz === o)) {
      return true;
    } else {
      var length = $thiz.J();
      var equal = (length === o.J());
      if (equal) {
        var index = 0;
        var a = $thiz.kc();
        var b = o.kc();
        var preferredLength = ((a < b) ? a : b);
        var hi = (length >> 31);
        var hi$1 = (preferredLength >> 31);
        var lo = (preferredLength << 1);
        var hi$2 = (((preferredLength >>> 31) | 0) | (hi$1 << 1));
        if (((hi === hi$2) ? ((length >>> 0) > (lo >>> 0)) : (hi > hi$2))) {
          var maxApplyCompare = preferredLength;
        } else {
          var maxApplyCompare = length;
        }
        while (((index < maxApplyCompare) && equal)) {
          equal = $m_sr_BoxesRunTime$().Q($thiz.ar(index), o.ar(index));
          index = ((1 + index) | 0);
        }
        if (((index < length) && equal)) {
          var thisIt = $thiz.as().gJ(index);
          var thatIt = o.as().gJ(index);
          while ((equal && thisIt.I())) {
            equal = $m_sr_BoxesRunTime$().Q(thisIt.B(), thatIt.B());
          }
        }
      }
      return equal;
    }
  } else {
    return $f_sc_SeqOps__sameElements__sc_IterableOnce__Z($thiz, o);
  }
}
function $is_sci_IndexedSeq(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.G)));
}
function $isArrayOf_sci_IndexedSeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.G)));
}
/** @constructor */
function $c_scm_AbstractSeq() {
}
$p = $c_scm_AbstractSeq.prototype = new $h_sc_AbstractSeq();
$p.constructor = $c_scm_AbstractSeq;
/** @constructor */
function $h_scm_AbstractSeq() {
}
$h_scm_AbstractSeq.prototype = $p;
/** @constructor */
function $c_sjsr_WrappedVarArgs(array) {
  this.ft = null;
  this.ft = array;
}
$p = $c_sjsr_WrappedVarArgs.prototype = new $h_O();
$p.constructor = $c_sjsr_WrappedVarArgs;
/** @constructor */
function $h_sjsr_WrappedVarArgs() {
}
$h_sjsr_WrappedVarArgs.prototype = $p;
$p.ke = (function(that) {
  return $f_sci_IndexedSeq__canEqual__O__Z(this, that);
});
$p.gV = (function(o) {
  return $f_sci_IndexedSeq__sameElements__sc_IterableOnce__Z(this, o);
});
$p.kc = (function() {
  return $m_sci_IndexedSeqDefaults$().hi;
});
$p.as = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(new $c_sc_IndexedSeqView$Id(this));
});
$p.fd = (function(len) {
  var x = this.J();
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.b1 = (function() {
  return this.J();
});
$p.H = (function(o) {
  return $f_sc_Seq__equals__O__Z(this, o);
});
$p.S = (function() {
  return $m_s_util_hashing_MurmurHash3$().kL(this);
});
$p.v = (function() {
  return $f_sc_Iterable__toString__T(this);
});
$p.a1 = (function() {
  return $f_sc_SeqOps__isEmpty__Z(this);
});
$p.kq = (function(f) {
  $f_sc_IterableOnceOps__foreach__F1__V(this, f);
});
$p.gE = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.J = (function() {
  return (this.ft.length | 0);
});
$p.ar = (function(idx) {
  return this.ft[idx];
});
$p.gH = (function() {
  return "WrappedVarArgs";
});
$p.e = (function(v1) {
  return this.ar((v1 | 0));
});
var $d_sjsr_WrappedVarArgs = new $TypeData().i($c_sjsr_WrappedVarArgs, "scala.scalajs.runtime.WrappedVarArgs", ({
  bI: 1,
  G: 1,
  d: 1,
  e: 1,
  w: 1,
  v: 1,
  u: 1,
  V: 1,
  m: 1,
  B: 1,
  x: 1,
  b: 1,
  q: 1,
  Y: 1,
  X: 1,
  E: 1,
  t: 1,
  b3: 1,
  Z: 1,
  T: 1,
  U: 1,
  a: 1
}));
function $p_sci_List__loop$2__I__I__sci_List__I($thiz, len$1, i, xs) {
  var xs$tailLocal1 = xs;
  var i$tailLocal1 = i;
  while (true) {
    if ((i$tailLocal1 === len$1)) {
      return ((!xs$tailLocal1.a1()) | 0);
    } else {
      if ((!xs$tailLocal1.a1())) {
        xs$tailLocal1.eg();
      }
      return (-1);
    }
  }
}
function $p_sci_List__listEq$1__sci_List__sci_List__Z($thiz, a, b) {
  var b$tailLocal1 = b;
  var a$tailLocal1 = a;
  while (true) {
    if ((a$tailLocal1 === b$tailLocal1)) {
      return true;
    } else {
      var aEmpty = a$tailLocal1.a1();
      var bEmpty = b$tailLocal1.a1();
      if ((!(aEmpty || bEmpty))) {
        a$tailLocal1.fc();
      }
      if (false) {
        a$tailLocal1.eg();
      }
      return (aEmpty && bEmpty);
    }
  }
}
/** @constructor */
function $c_sci_List() {
}
$p = $c_sci_List.prototype = new $h_sci_AbstractSeq();
$p.constructor = $c_sci_List;
/** @constructor */
function $h_sci_List() {
}
$h_sci_List.prototype = $p;
$p.ar = (function(n) {
  return $f_sc_LinearSeqOps__apply__I__O(this, n);
});
$p.gV = (function(that) {
  return $f_sc_LinearSeqOps__sameElements__sc_IterableOnce__Z(this, that);
});
$p.fl = (function() {
  return "LinearSeq";
});
$p.a1 = (function() {
  return (this === $m_sci_Nil$());
});
$p.kq = (function(f) {
  var these = this;
  while ((!these.a1())) {
    f.e(these.fc());
    these.eg();
  }
});
$p.J = (function() {
  var these = this;
  var len = 0;
  while ((!these.a1())) {
    len = ((1 + len) | 0);
    these.eg();
  }
  return len;
});
$p.fd = (function(len) {
  return ((len < 0) ? 1 : $p_sci_List__loop$2__I__I__sci_List__I(this, len, 0, this));
});
$p.gH = (function() {
  return "List";
});
$p.H = (function(o) {
  return ((o instanceof $c_sci_List) ? $p_sci_List__listEq$1__sci_List__sci_List__Z(this, this, o) : $f_sc_Seq__equals__O__Z(this, o));
});
$p.lZ = (function(n) {
  return $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq(this, n, this);
});
$p.e = (function(v1) {
  return $f_sc_LinearSeqOps__apply__I__O(this, (v1 | 0));
});
function $isArrayOf_sci_List(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.W)));
}
/** @constructor */
function $c_sci_Nil$() {
  $n_sci_Nil$ = this;
  var _1 = $m_sci_Nil$();
  $m_sci_Nil$();
}
$p = $c_sci_Nil$.prototype = new $h_sci_List();
$p.constructor = $c_sci_Nil$;
/** @constructor */
function $h_sci_Nil$() {
}
$h_sci_Nil$.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.ae = (function() {
  return 0;
});
$p.af = (function() {
  return "Nil";
});
$p.a7 = (function(n) {
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
$p.fc = (function() {
  throw new $c_ju_NoSuchElementException("head of empty list");
});
$p.eg = (function() {
  throw new $c_jl_UnsupportedOperationException("tail of empty list");
});
$p.b1 = (function() {
  return 0;
});
$p.as = (function() {
  return $m_sc_Iterator$().bT;
});
$p.gP = (function() {
  this.fc();
});
$p.h2 = (function() {
  this.eg();
});
var $d_sci_Nil$ = new $TypeData().i($c_sci_Nil$, "scala.collection.immutable.Nil$", ({
  b6: 1,
  W: 1,
  b1: 1,
  R: 1,
  D: 1,
  d: 1,
  e: 1,
  w: 1,
  v: 1,
  u: 1,
  m: 1,
  B: 1,
  x: 1,
  b: 1,
  q: 1,
  V: 1,
  Y: 1,
  X: 1,
  aU: 1,
  F: 1,
  b5: 1,
  b4: 1,
  T: 1,
  U: 1,
  aX: 1,
  Z: 1,
  a: 1,
  b0: 1,
  c: 1
}));
var $n_sci_Nil$;
function $m_sci_Nil$() {
  if ((!$n_sci_Nil$)) {
    $n_sci_Nil$ = new $c_sci_Nil$();
  }
  return $n_sci_Nil$;
}
function $ct_scm_StringBuilder__jl_StringBuilder__($thiz, underlying) {
  $thiz.b3 = underlying;
  return $thiz;
}
function $ct_scm_StringBuilder__($thiz) {
  $ct_scm_StringBuilder__jl_StringBuilder__($thiz, new $c_jl_StringBuilder());
  return $thiz;
}
/** @constructor */
function $c_scm_StringBuilder() {
  this.b3 = null;
}
$p = $c_scm_StringBuilder.prototype = new $h_scm_AbstractSeq();
$p.constructor = $c_scm_StringBuilder;
/** @constructor */
function $h_scm_StringBuilder() {
}
$h_scm_StringBuilder.prototype = $p;
$p.as = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(new $c_sc_IndexedSeqView$Id(this));
});
$p.fd = (function(len) {
  var x = this.b3.J();
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.fl = (function() {
  return "IndexedSeq";
});
$p.J = (function() {
  return this.b3.J();
});
$p.b1 = (function() {
  return this.b3.J();
});
$p.v = (function() {
  return this.b3.a2;
});
$p.a1 = (function() {
  return (this.b3.J() === 0);
});
$p.ar = (function(i) {
  return $bC(this.b3.kf(i));
});
$p.e = (function(v1) {
  var i = (v1 | 0);
  return $bC(this.b3.kf(i));
});
var $d_scm_StringBuilder = new $TypeData().i($c_scm_StringBuilder, "scala.collection.mutable.StringBuilder", ({
  bi: 1,
  b7: 1,
  R: 1,
  D: 1,
  d: 1,
  e: 1,
  w: 1,
  v: 1,
  u: 1,
  m: 1,
  B: 1,
  x: 1,
  b: 1,
  q: 1,
  be: 1,
  A: 1,
  ba: 1,
  bh: 1,
  bg: 1,
  b9: 1,
  bb: 1,
  b8: 1,
  bf: 1,
  E: 1,
  t: 1,
  bd: 1,
  bc: 1,
  z: 1,
  a: 1
}));
let $e_sketch = (function(arg) {
  $m_Lsketches_templates_rooms_hexpartitions_HexPartitions$package$().nk(arg);
});
export { $e_sketch as sketch };
