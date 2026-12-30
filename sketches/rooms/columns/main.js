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
  return (arg0.$classData.Z ? arg0.aM() : $objectClone(arg0));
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
        return null.oY();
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
        return instance.b3();
      } else if ((instance instanceof $Long)) {
        return $f_jl_Long__hashCode__I(instance.l, instance.h);
      } else if ((instance instanceof $Char)) {
        return $f_jl_Character__hashCode__I(instance.c);
      } else {
        return $c_O.prototype.b3.call(instance);
      }
    }
  }
}
function $dp_indexOf__I__I(instance, x0) {
  if (((typeof instance) === "string")) {
    return $f_T__indexOf__I__I(instance, x0);
  } else {
    return instance.oZ(x0);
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
$p.b3 = (function() {
  return $systemIdentityHashCode(this);
});
$p.N = (function() {
  var i = this.b3();
  return (($objectClassName(this) + "@") + (i >>> 0.0).toString(16));
});
$p.toString = (function() {
  return this.N();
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
$p.b8 = (function(srcPos, dest, destPos, length) {
  $arraycopyGeneric(this.m, srcPos, dest.m, destPos, length);
});
$p.aM = (function() {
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
$p.b8 = (function(srcPos, dest, destPos, length) {
  $arraycopyGeneric(this.m, srcPos, dest.m, destPos, length);
});
$p.aM = (function() {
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
$p.b8 = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.aM = (function() {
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
$p.b8 = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.aM = (function() {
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
$p.b8 = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.aM = (function() {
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
$p.b8 = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.aM = (function() {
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
$p.b8 = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray((srcPos << 1), (((srcPos + length) | 0) << 1)), (destPos << 1));
});
$p.aM = (function() {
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
$p.b8 = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.aM = (function() {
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
$p.b8 = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.aM = (function() {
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
    s: 1,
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
  $p.b8 = (function(srcPos, dest, destPos, length) {
    $arraycopyGeneric(this.m, srcPos, dest.m, destPos, length);
  });
  $p.aM = (function() {
    return new ArrayClass(this.m.slice());
  });
  $p.$classData = this;
  var arrayBase = (componentData.B || componentData);
  var arrayDepth = (componentData.D + 1);
  var name = ("[" + componentData.E);
  this.C = ArrayClass;
  this.n = ({
    s: 1,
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
function $f_jl_Void__hashCode__I($thiz) {
  return 0;
}
function $f_jl_Void__toString__T($thiz) {
  return "undefined";
}
var $d_jl_Void = new $TypeData().i(0, "java.lang.Void", ({
  a6: 1
}), ((x) => (x === (void 0))));
function $s_RTLong__remainderUnsigned__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().oc(alo, ahi, blo, bhi);
}
function $s_RTLong__remainder__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().ob(alo, ahi, blo, bhi);
}
function $s_RTLong__divideUnsigned__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().mS(alo, ahi, blo, bhi);
}
function $s_RTLong__divide__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().mR(alo, ahi, blo, bhi);
}
function $s_RTLong__fromDoubleBits__D__O__J(value, fpBitsDataView) {
  fpBitsDataView.setFloat64(0, value, true);
  var lo = (fpBitsDataView.getInt32(0, true) | 0);
  var hi = (fpBitsDataView.getInt32(4, true) | 0);
  return $bL(lo, hi);
}
function $s_RTLong__fromDouble__D__J(value) {
  return $m_RTLong$().l9(value);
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
  return $m_RTLong$().lG(lo, hi);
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
$p.lG = (function(lo, hi) {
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
$p.l9 = (function(value) {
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
$p.mR = (function(alo, ahi, blo, bhi) {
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
$p.mS = (function(alo, ahi, blo, bhi) {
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
$p.ob = (function(alo, ahi, blo, bhi) {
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
$p.oc = (function(alo, ahi, blo, bhi) {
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
  a8: 1
}));
var $n_RTLong$;
function $m_RTLong$() {
  if ((!$n_RTLong$)) {
    $n_RTLong$ = new $c_RTLong$();
  }
  return $n_RTLong$;
}
function $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, start, sep, end) {
  return (($thiz.dL() === 0) ? (("" + start) + end) : $thiz.kS($ct_scm_StringBuilder__(new $c_scm_StringBuilder()), start, sep, end).b9.a0);
}
function $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder($thiz, b, start, sep, end) {
  var jsb = b.b9;
  if ((start.length !== 0)) {
    jsb.a0 = (("" + jsb.a0) + start);
  }
  var it = $thiz.cT();
  if (it.bI()) {
    var obj = it.b5();
    jsb.a0 = (("" + jsb.a0) + obj);
    while (it.bI()) {
      if ((sep.length !== 0)) {
        jsb.a0 = (("" + jsb.a0) + sep);
      }
      var obj$1 = it.b5();
      jsb.a0 = (("" + jsb.a0) + obj$1);
    }
  }
  if ((end.length !== 0)) {
    jsb.a0 = (("" + jsb.a0) + end);
  }
  return b;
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
$p.nu = (function(lv_$_lo, lv_$_hi) {
  return ((lv_$_hi === (lv_$_lo >> 31)) ? lv_$_lo : (lv_$_lo ^ lv_$_hi));
});
$p.mT = (function(dv) {
  var iv = $doubleToInt(dv);
  if ((iv === dv)) {
    return iv;
  } else {
    var $x_1 = $m_RTLong$().l9(dv);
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
$p.al = (function(x) {
  if ((x === null)) {
    return 0;
  } else if (((typeof x) === "number")) {
    return this.mT((+x));
  } else if ((x instanceof $Long)) {
    var $x_1 = $uJ(x);
    return this.nu($x_1.l, $x_1.h);
  } else {
    return $dp_hashCode__I(x);
  }
});
var $d_sr_Statics$ = new $TypeData().i($c_sr_Statics$, "scala.runtime.Statics$", ({
  b8: 1
}));
var $n_sr_Statics$;
function $m_sr_Statics$() {
  if ((!$n_sr_Statics$)) {
    $n_sr_Statics$ = new $c_sr_Statics$();
  }
  return $n_sr_Statics$;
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
$p.K = (function(hash, data) {
  var h = this.lk(hash, data);
  var i = h;
  h = ((i << 13) | ((i >>> 19) | 0));
  return ((Math.imul(5, h) - 430675100) | 0);
});
$p.lk = (function(hash, data) {
  var k = data;
  k = Math.imul((-862048943), k);
  var i = k;
  k = ((i << 15) | ((i >>> 17) | 0));
  k = Math.imul(461845907, k);
  return (hash ^ k);
});
$p.b2 = (function(hash, length) {
  return this.eW((hash ^ length));
});
$p.eW = (function(hash) {
  var h = hash;
  h = (h ^ ((h >>> 16) | 0));
  h = Math.imul((-2048144789), h);
  h = (h ^ ((h >>> 13) | 0));
  h = Math.imul((-1028477387), h);
  h = (h ^ ((h >>> 16) | 0));
  return h;
});
$p.gQ = (function(x, seed, ignorePrefix) {
  var arr = x.eU();
  if ((arr === 0)) {
    return ((!ignorePrefix) ? $f_T__hashCode__I(x.dO()) : seed);
  } else {
    var h = seed;
    if ((!ignorePrefix)) {
      h = this.K(h, $f_T__hashCode__I(x.dO()));
    }
    var i = 0;
    while ((i < arr)) {
      h = this.K(h, $m_sr_Statics$().al(x.dN(i)));
      i = ((1 + i) | 0);
    }
    return this.b2(h, arr);
  }
});
$p.oP = (function(xs, seed) {
  var a = 0;
  var b = 0;
  var n = 0;
  var c = 1;
  var iterator = xs.cT();
  while (iterator.bI()) {
    var x = iterator.b5();
    var h = $m_sr_Statics$().al(x);
    a = ((a + h) | 0);
    b = (b ^ h);
    c = Math.imul(c, (1 | h));
    n = ((1 + n) | 0);
  }
  var h$2 = seed;
  h$2 = this.K(h$2, a);
  h$2 = this.K(h$2, b);
  h$2 = this.lk(h$2, c);
  return this.b2(h$2, n);
});
$p.nL = (function(xs, seed) {
  var it = xs.cT();
  var h = seed;
  if ((!it.bI())) {
    return this.b2(h, 0);
  }
  var x0 = it.b5();
  if ((!it.bI())) {
    return this.b2(this.K(h, $m_sr_Statics$().al(x0)), 1);
  }
  var x1 = it.b5();
  var initial = $m_sr_Statics$().al(x0);
  h = this.K(h, initial);
  var h0 = h;
  var prev = $m_sr_Statics$().al(x1);
  var rangeDiff = ((prev - initial) | 0);
  var i = 2;
  while (it.bI()) {
    h = this.K(h, prev);
    var hash = $m_sr_Statics$().al(it.b5());
    if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
      h = this.K(h, hash);
      i = ((1 + i) | 0);
      while (it.bI()) {
        h = this.K(h, $m_sr_Statics$().al(it.b5()));
        i = ((1 + i) | 0);
      }
      return this.b2(h, i);
    }
    prev = hash;
    i = ((1 + i) | 0);
  }
  return this.eW(this.K(this.K(h0, rangeDiff), prev));
});
$p.o7 = (function(start, step, last, seed) {
  return this.eW(this.K(this.K(this.K(seed, start), step), last));
});
$p.nj = (function(a, seed) {
  var h = seed;
  var l = a.am();
  switch (l) {
    case 0: {
      return this.b2(h, 0);
      break;
    }
    case 1: {
      return this.b2(this.K(h, $m_sr_Statics$().al(a.b1(0))), 1);
      break;
    }
    default: {
      var initial = $m_sr_Statics$().al(a.b1(0));
      h = this.K(h, initial);
      var h0 = h;
      var prev = $m_sr_Statics$().al(a.b1(1));
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.K(h, prev);
        var hash = $m_sr_Statics$().al(a.b1(i));
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.K(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.K(h, $m_sr_Statics$().al(a.b1(i)));
            i = ((1 + i) | 0);
          }
          return this.b2(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.eW(this.K(this.K(h0, rangeDiff), prev));
    }
  }
});
$p.nt = (function(xs, seed) {
  var n = 0;
  var h = seed;
  var rangeState = 0;
  var rangeDiff = 0;
  var prev = 0;
  var initial = 0;
  var elems = xs;
  while ((!elems.eQ())) {
    elems.ld();
  }
  return ((rangeState === 2) ? this.o7(initial, rangeDiff, prev, seed) : this.b2(h, n));
});
function $p_Lsketches_rooms_columns_Columns$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form($thiz, p$5, faces) {
  var mesh$proxy1 = $m_Ltrivalibs_graphics_geometry_Mesh$().gt(faces, null, 0, new $c_Ltrivalibs_graphics_geometry_Pos3d$$anon$4(0));
  var evidence$1$proxy1 = new $c_Ltrivalibs_graphics_geometry_Pos3d$$anon$4(0);
  mesh$proxy1.l4();
  var faces$1 = mesh$proxy1.aT;
  var known = mesh$proxy1.cv;
  var vertexCount = $m_Ltrivalibs_graphics_geometry_buffers$package$().gB(faces$1);
  var data = new Float32Array((vertexCount << 3));
  var vi = 0;
  var fi = 0;
  while ((fi < (faces$1.length | 0))) {
    var face = faces$1[fi];
    var stored = ((known === null) ? null : known[fi].db);
    var normal = ((stored === null) ? $m_Ltrivalibs_graphics_geometry_mesh$package$().gF(face, evidence$1$proxy1) : stored);
    var si = 0;
    while ((si < (face.length | 0))) {
      var arg1$2 = face[si];
      var arg4$2 = (vi << 3);
      var v = $f_s_Product2__productElement__I__O(arg1$2, 0);
      data[arg4$2] = v.k;
      data[((1 + arg4$2) | 0)] = v.l;
      data[((2 + arg4$2) | 0)] = v.i;
      var off$proxy1 = ((3 + arg4$2) | 0);
      var v$1 = $f_s_Product2__productElement__I__O(arg1$2, 1);
      data[off$proxy1] = v$1.g;
      data[((1 + off$proxy1) | 0)] = v$1.e;
      data[((5 + arg4$2) | 0)] = normal.k;
      data[((6 + arg4$2) | 0)] = normal.l;
      data[((7 + arg4$2) | 0)] = normal.i;
      vi = ((1 + vi) | 0);
      si = ((1 + si) | 0);
    }
    fi = ((1 + fi) | 0);
  }
  return p$5.gG(new $c_Ltrivalibs_graphics_geometry_BufferedGeometry(new $c_Ltrivalibs_graphics_buffers_VertexArray(data, vertexCount), $m_Ltrivalibs_graphics_geometry_buffers$package$().gE(faces$1, vertexCount)), (void 0), (void 0), (void 0), (void 0), (void 0), new $c_Ltrivalibs_graphics_shader_SchemaFields().b("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0).b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0).b("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0));
}
function $p_Lsketches_rooms_columns_Columns$package$__wallForm$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form($thiz, p$6, faces) {
  var mesh$proxy2 = $m_Ltrivalibs_graphics_geometry_Mesh$().gt(faces, null, 0, new $c_Ltrivalibs_graphics_geometry_Pos3d$$anon$4(0));
  var evidence$1$proxy2 = new $c_Ltrivalibs_graphics_geometry_Pos3d$$anon$4(0);
  mesh$proxy2.l4();
  var faces$1 = mesh$proxy2.aT;
  var known = mesh$proxy2.cv;
  var vertexCount = $m_Ltrivalibs_graphics_geometry_buffers$package$().gB(faces$1);
  var data = new Float32Array(Math.imul(15, vertexCount));
  var vi = 0;
  var fi = 0;
  while ((fi < (faces$1.length | 0))) {
    var face = faces$1[fi];
    var stored = ((known === null) ? null : known[fi].db);
    var normal = ((stored === null) ? $m_Ltrivalibs_graphics_geometry_mesh$package$().gF(face, evidence$1$proxy2) : stored);
    var si = 0;
    while ((si < (face.length | 0))) {
      var arg1$2 = face[si];
      var arg4$2 = Math.imul(15, vi);
      var v = $f_s_Product4__productElement__I__O(arg1$2, 0);
      data[arg4$2] = v.k;
      data[((1 + arg4$2) | 0)] = v.l;
      data[((2 + arg4$2) | 0)] = v.i;
      var off$proxy3 = ((3 + arg4$2) | 0);
      var v$1 = $f_s_Product4__productElement__I__O(arg1$2, 1);
      data[off$proxy3] = v$1.g;
      data[((1 + off$proxy3) | 0)] = v$1.e;
      var off$proxy4 = ((2 + off$proxy3) | 0);
      var v$2 = $f_s_Product4__productElement__I__O(arg1$2, 2);
      data[off$proxy4] = v$2.aU;
      data[((1 + off$proxy4) | 0)] = v$2.aE;
      data[((2 + off$proxy4) | 0)] = v$2.aF;
      data[((3 + off$proxy4) | 0)] = v$2.aD;
      var off$proxy5 = ((4 + off$proxy4) | 0);
      var v$3 = $f_s_Product4__productElement__I__O(arg1$2, 3);
      data[off$proxy5] = v$3.k;
      data[((1 + off$proxy5) | 0)] = v$3.l;
      data[((2 + off$proxy5) | 0)] = v$3.i;
      data[((12 + arg4$2) | 0)] = normal.k;
      data[((13 + arg4$2) | 0)] = normal.l;
      data[((14 + arg4$2) | 0)] = normal.i;
      vi = ((1 + vi) | 0);
      si = ((1 + si) | 0);
    }
    fi = ((1 + fi) | 0);
  }
  return p$6.gG(new $c_Ltrivalibs_graphics_geometry_BufferedGeometry(new $c_Ltrivalibs_graphics_buffers_VertexArray(data, vertexCount), $m_Ltrivalibs_graphics_geometry_buffers$package$().gE(faces$1, vertexCount)), (void 0), (void 0), (void 0), (void 0), (void 0), new $c_Ltrivalibs_graphics_shader_SchemaFields().b("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0).b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0).b("edgeInfo", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 0).b("tangent", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0).b("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0));
}
function $p_Lsketches_rooms_columns_Columns$package$__bakeAmbience$1__T4__Lsketchlib_utils_bake_TextureBaker__T__Ltrivalibs_graphics_painter_Form__I__I__Ltrivalibs_graphics_painter_Panel($thiz, ambienceClear$1, ambienceBaker$1, label, f, w, h) {
  $m_Lsketches_rooms_columns_Columns$package$().eN(label, w, h);
  return $m_Lsketchlib_utils_bake_Bake$package$().gu(ambienceBaker$1, f, w, h, (void 0), (void 0), true, $m_Ltrivalibs_graphics_math_cpu_Vec4$().h7().c(ambienceClear$1));
}
function $p_Lsketches_rooms_columns_Columns$package$__paintBay$1__Lsketches_rooms_columns_PillarColorStrategy__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_painter_Shade__Lsketchlib_utils_room_Wall__T3($thiz, pillarColors$1, p$7, paintShade$1, bay) {
  var frame = $m_Lsketches_rooms_columns_Columns$package$().mt(bay.I);
  var pillarSize = $m_Lsketches_rooms_columns_Columns$package$().o6(frame);
  var pillarW = pillarSize.g;
  var pillarH = pillarSize.e;
  var pillar = new $c_Lsketches_rooms_columns_PillarPainting(pillarW, pillarH, pillarColors$1.nG());
  var margin = (pillarW * $m_Lsketches_rooms_columns_Pillars$package$().i7);
  var size = new $c_Ltrivalibs_graphics_math_cpu_Vec2((pillarW + (2.0 * margin)), (pillarH + (2.0 * margin)));
  var x$1 = (1000.0 * $m_Ltrivalibs_utils_random_random$package$().dP());
  var y$1 = (1000.0 * $m_Ltrivalibs_utils_random_random$package$().dP());
  var x$2 = 0.0;
  var y$2 = 0.0;
  x$2 = x$1;
  y$2 = y$1;
  var array = pillar.e4;
  var len = (array.length | 0);
  var res = new Array(len);
  var i = 0;
  while ((i < len)) {
    var $x_5 = i;
    var x0 = array[i];
    var c$proxy2 = x0.e2;
    var rgb = $m_Ltrivalibs_graphics_lib_color_Color$kernel$().ni(c$proxy2.k, c$proxy2.l, c$proxy2.i, new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 0.0, 0.0));
    var $x_4 = $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$();
    var v = $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().h0(x0.cY);
    var $x_3 = new $c_T3(new $c_Ltrivalibs_graphics_math_cpu_Vec3((v.g + margin), (v.e + margin), 0.0), rgb, new $c_Ltrivalibs_graphics_math_cpu_Vec2((v.g + x$2), (v.e + y$2)));
    var v$1 = $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().gx(x0.cY);
    var $x_2 = new $c_T3(new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$1.g + margin), (v$1.e + margin), 0.0), rgb, new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$1.g + x$2), (v$1.e + y$2)));
    var v$2 = $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().gy(x0.cY);
    var $x_1 = new $c_T3(new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$2.g + margin), (v$2.e + margin), 0.0), rgb, new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$2.g + x$2), (v$2.e + y$2)));
    var v$3 = $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().h3(x0.cY);
    res[$x_5] = $x_4.aL($x_3, $x_2, $x_1, new $c_T3(new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$3.g + margin), (v$3.e + margin), 0.0), rgb, new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$3.g + x$2), (v$3.e + y$2))));
    i = ((1 + i) | 0);
  }
  var mesh$proxy3 = $m_Ltrivalibs_graphics_geometry_Mesh$().gt(res, null, 0, new $c_Ltrivalibs_graphics_geometry_Pos3d$$anon$4(0));
  var faces = mesh$proxy3.aT;
  var vertexCount = $m_Ltrivalibs_graphics_geometry_buffers$package$().gB(faces);
  var data = new Float32Array((vertexCount << 3));
  var vi = 0;
  var fi = 0;
  while ((fi < (faces.length | 0))) {
    var p = faces[fi];
    var si = 0;
    while ((si < (p.length | 0))) {
      var arg1$2 = p[si];
      var arg3$2 = (vi << 3);
      var v$4 = $f_s_Product3__productElement__I__O(arg1$2, 0);
      data[arg3$2] = v$4.k;
      data[((1 + arg3$2) | 0)] = v$4.l;
      data[((2 + arg3$2) | 0)] = v$4.i;
      var off$proxy7 = ((3 + arg3$2) | 0);
      var v$5 = $f_s_Product3__productElement__I__O(arg1$2, 1);
      data[off$proxy7] = v$5.k;
      data[((1 + off$proxy7) | 0)] = v$5.l;
      data[((2 + off$proxy7) | 0)] = v$5.i;
      var off$proxy8 = ((3 + off$proxy7) | 0);
      var v$6 = $f_s_Product3__productElement__I__O(arg1$2, 2);
      data[off$proxy8] = v$6.g;
      data[((1 + off$proxy8) | 0)] = v$6.e;
      vi = ((1 + vi) | 0);
      si = ((1 + si) | 0);
    }
    fi = ((1 + fi) | 0);
  }
  var paintForm = p$7.gG(new $c_Ltrivalibs_graphics_geometry_BufferedGeometry(new $c_Ltrivalibs_graphics_buffers_VertexArray(data, vertexCount), $m_Ltrivalibs_graphics_geometry_buffers$package$().gE(faces, vertexCount)), (void 0), (void 0), (void 0), (void 0), (void 0), new $c_Ltrivalibs_graphics_shader_SchemaFields().b("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0).b("color", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0).b("grainPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0));
  var px = $m_Lsketches_rooms_columns_Columns$package$().f0(size.g, size.e, $m_Lsketches_rooms_columns_Columns$package$().hM);
  $m_Lsketches_rooms_columns_Columns$package$().eN("painting", (px.R() | 0), (px.X() | 0));
  var width$2 = (px.R() | 0);
  var height$2 = (px.X() | 0);
  var clearColor$3 = $m_Ltrivalibs_graphics_math_cpu_Vec4$().h7().c(new $c_T4(0.0, 0.0, 0.0, 0.0));
  var blendState$1 = $m_Ltrivalibs_graphics_painter_BlendState$().iQ;
  var Bindable_this = $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape(p$7, paintForm, paintShade$1, (void 0), blendState$1);
  var e1$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("size", size);
  var \u03b4scrutinee240 = e1$proxy1.n;
  var existing = (((Bindable_this.bA.length | 0) > 0) ? Bindable_this.bA[0] : null);
  var device$proxy1 = Bindable_this.eB.j;
  if ((existing !== null)) {
    var a = existing.t;
    a[0] = \u03b4scrutinee240.g;
    a[1] = \u03b4scrutinee240.e;
    existing.v();
    var $x_6 = existing;
  } else {
    var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(device$proxy1, 2);
    var a$1 = b.t;
    a$1[0] = \u03b4scrutinee240.g;
    a$1[1] = \u03b4scrutinee240.e;
    b.v();
    var $x_6 = b;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, $x_6);
  var panel = p$7.bK(width$2, height$2, clearColor$3, (void 0), true, (void 0), true, "rgba8unorm", (void 0), Bindable_this, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(p$7, panel);
  panel.n7();
  return new $c_T3(panel, new $c_Ltrivalibs_graphics_math_cpu_Vec4(((0.5 * (bay.I - pillarW)) - margin), ((frame.aE + $m_Lsketches_rooms_columns_Columns$package$().hO) - margin), size.g, size.e), frame);
}
function $p_Lsketches_rooms_columns_Columns$package$__isBay$1__Lsketches_rooms_columns_Face__Z($thiz, f) {
  return (f.ax.I > (0.5 * $m_Lsketches_rooms_columns_Columns$package$().O));
}
/** @constructor */
function $c_Lsketches_rooms_columns_Columns$package$() {
  this.O = 0.0;
  this.dY = 0.0;
  this.bS = 0.0;
  this.cX = 0.0;
  this.bQ = 0;
  this.bR = 0;
  this.dZ = 0.0;
  this.ff = 0.0;
  this.fc = 0.0;
  this.hY = 0.0;
  this.ht = 0.0;
  this.bP = 0.0;
  this.hq = 0.0;
  this.hH = 0.0;
  this.hU = 0.0;
  this.bT = 0;
  this.fb = 0;
  this.i0 = 0.0;
  this.hK = 0.0;
  this.hJ = 0.0;
  this.fd = 0.0;
  this.hm = 0.0;
  this.fe = 0.0;
  this.ba = null;
  this.hX = 0.0;
  this.hn = 0.0;
  this.f9 = 0.0;
  this.f7 = 0.0;
  this.f6 = 0.0;
  this.f8 = 0.0;
  this.hu = 0.0;
  this.hN = 0.0;
  this.hZ = null;
  this.fh = null;
  this.fg = 0.0;
  this.hW = 0.0;
  this.hs = null;
  this.ho = null;
  this.hp = 0.0;
  this.hx = null;
  this.e0 = 0.0;
  this.fa = 0.0;
  this.hC = 0.0;
  this.hD = 0.0;
  this.hV = 0.0;
  this.e1 = 0;
  this.hF = null;
  this.hE = null;
  this.hG = 0.0;
  this.hz = 0.0;
  this.hy = 0.0;
  this.hS = 0.0;
  this.hR = 0.0;
  this.hQ = 0.0;
  this.hP = 0.0;
  this.hO = 0.0;
  this.hL = 0.0;
  this.hM = 0.0;
  this.hA = 0.0;
  this.hB = 0.0;
  this.hT = 0.0;
  this.hr = 0.0;
  this.ag = 0.0;
  this.ah = 0.0;
  this.o = 0.0;
  this.a9 = 0.0;
  this.cq = 0.0;
  this.cp = 0.0;
  this.hw = 0.0;
  this.hv = 0.0;
  this.hI = 0.0;
  $n_Lsketches_rooms_columns_Columns$package$ = this;
  this.O = 16.0;
  this.dY = 40.0;
  this.bS = 1.6;
  this.cX = (4.9 * $m_Lsketches_rooms_columns_Columns$package$().bS);
  this.bQ = 5;
  this.bR = 10;
  this.dZ = 2.3;
  this.ff = 2.5;
  this.fc = 0.1;
  this.hY = 3.2;
  this.ht = 3.0;
  this.bP = 16.0;
  this.hq = 12.0;
  this.hH = 1.0;
  this.hU = 160.0;
  this.bT = 8192;
  this.fb = 16;
  this.i0 = 0.025;
  this.hK = 0.04;
  this.hJ = 0.3;
  this.fd = 0.03;
  this.hm = 0.74;
  this.fe = 0.5;
  this.ba = new $c_T4(0.3, 0.6, 0.3, 0.2);
  this.hX = 0.25;
  this.hn = 0.06;
  this.f9 = 0.15;
  this.f7 = 0.85;
  this.f6 = 0.05;
  this.f8 = 0.3;
  this.hu = 0.9;
  this.hN = 2.07;
  this.hZ = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.97, 0.97, 0.96);
  this.fh = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.88, 0.88, 0.87);
  this.fg = 0.04;
  this.hW = 4.0;
  this.hs = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.87, 0.87, 0.86);
  this.ho = new $c_Ltrivalibs_graphics_math_cpu_Vec3(1.0, 0.99, 0.97);
  this.hp = 0.7;
  this.hx = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.8, 0.78, 0.75);
  this.e0 = 0.8;
  this.fa = 0.004;
  this.hC = 0.012;
  this.hD = 0.6;
  this.hV = 0.13;
  this.e1 = 12;
  this.hF = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.72, 0.78, 0.86);
  this.hE = new $c_Ltrivalibs_graphics_math_cpu_Vec3(1.9, 1.82, 1.71);
  this.hG = 0.023809523809523808;
  this.hz = 0.035;
  this.hy = 0.01;
  this.hS = 0.33;
  this.hR = 0.78;
  this.hQ = 0.8;
  this.hP = 0.95;
  this.hO = 0.4;
  this.hL = 0.85;
  this.hM = 56.0;
  this.hA = 0.03;
  this.hB = 0.2;
  this.hT = 0.25;
  this.hr = 0.0035;
  this.ag = (0.5 * ($m_Lsketches_rooms_columns_Columns$package$().bQ * $m_Lsketches_rooms_columns_Columns$package$().O));
  this.ah = (0.5 * ($m_Lsketches_rooms_columns_Columns$package$().bR * $m_Lsketches_rooms_columns_Columns$package$().O));
  this.o = (0.5 * $m_Lsketches_rooms_columns_Columns$package$().bS);
  this.a9 = ($m_Lsketches_rooms_columns_Columns$package$().dY - $m_Lsketches_rooms_columns_Columns$package$().cX);
  $m_Lsketches_rooms_columns_Columns$package$();
  $m_Lsketches_rooms_columns_Columns$package$();
  this.cq = ($m_Lsketches_rooms_columns_Columns$package$().dY + ($m_Lsketches_rooms_columns_Columns$package$().cX * $m_Lsketches_rooms_columns_Columns$package$().ht));
  var $x_2 = $m_Lsketches_rooms_columns_Columns$package$().cq;
  var $x_1 = $m_Lsketches_rooms_columns_Columns$package$().a9;
  var a = $m_Lsketches_rooms_columns_Columns$package$().ag;
  var b = $m_Lsketches_rooms_columns_Columns$package$().ah;
  this.cp = (1.05 * ((($x_2 - $x_1) * ((2.0 * (+Math.max(a, b))) - $m_Lsketches_rooms_columns_Columns$package$().ff)) / ($m_Lsketches_rooms_columns_Columns$package$().a9 - $m_Lsketches_rooms_columns_Columns$package$().dZ)));
  var spanX = (2.0 * ($m_Lsketches_rooms_columns_Columns$package$().ag + $m_Lsketches_rooms_columns_Columns$package$().cp));
  var spanZ = (2.0 * ($m_Lsketches_rooms_columns_Columns$package$().ah + $m_Lsketches_rooms_columns_Columns$package$().cp));
  var p$proxy3 = (((spanX * spanX) + (spanZ * spanZ)) + ($m_Lsketches_rooms_columns_Columns$package$().cq * $m_Lsketches_rooms_columns_Columns$package$().cq));
  this.hw = (+Math.sqrt(p$proxy3));
  this.hv = (5.9604644775390625E-8 * (((20.0 * $m_Lsketches_rooms_columns_Columns$package$().a9) * $m_Lsketches_rooms_columns_Columns$package$().a9) / $m_Lsketches_rooms_columns_Columns$package$().fc));
  this.hI = ($m_Lsketches_rooms_columns_Columns$package$().bT / $m_Lsketches_rooms_columns_Columns$package$().bP);
}
$p = $c_Lsketches_rooms_columns_Columns$package$.prototype = new $h_O();
$p.constructor = $c_Lsketches_rooms_columns_Columns$package$;
/** @constructor */
function $h_Lsketches_rooms_columns_Columns$package$() {
}
$h_Lsketches_rooms_columns_Columns$package$.prototype = $p;
$p.nS = (function() {
  var points = [];
  var x = (-$m_Lsketches_rooms_columns_Columns$package$().ag);
  var y = (-$m_Lsketches_rooms_columns_Columns$package$().ah);
  var x$1 = 0.0;
  var y$1 = 0.0;
  x$1 = x;
  y$1 = y;
  var x$2 = 0.0;
  var y$2 = 0.0;
  x$2 = 1.0;
  y$2 = 0.0;
  var x$3 = 0.0;
  var y$3 = 0.0;
  x$3 = 0.0;
  y$3 = 1.0;
  var bays = $m_Lsketches_rooms_columns_Columns$package$().bQ;
  var length = (bays * $m_Lsketches_rooms_columns_Columns$package$().O);
  var alongDist = $m_Lsketches_rooms_columns_Columns$package$().o;
  var inwardDist = $m_Lsketches_rooms_columns_Columns$package$().o;
  var x$4 = (x$2 * alongDist);
  var y$4 = (y$2 * alongDist);
  var x$5 = 0.0;
  var y$5 = 0.0;
  x$5 = x$4;
  y$5 = y$4;
  var x$6 = (x$1 + x$5);
  var y$6 = (y$1 + y$5);
  var x$7 = 0.0;
  var y$7 = 0.0;
  x$7 = x$6;
  y$7 = y$6;
  var x$8 = (x$3 * inwardDist);
  var y$8 = (y$3 * inwardDist);
  var x$9 = 0.0;
  var y$9 = 0.0;
  x$9 = x$8;
  y$9 = y$8;
  points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$7 + x$9), (y$7 + y$9)));
  var alongDist$1 = $m_Lsketches_rooms_columns_Columns$package$().o;
  var x$11 = (x$2 * alongDist$1);
  var y$11 = (y$2 * alongDist$1);
  var x$12 = 0.0;
  var y$12 = 0.0;
  x$12 = x$11;
  y$12 = y$11;
  var x$13 = (x$1 + x$12);
  var y$13 = (y$1 + y$12);
  var x$14 = 0.0;
  var y$14 = 0.0;
  x$14 = x$13;
  y$14 = y$13;
  var x$15 = (0.0 * x$3);
  var y$15 = (0.0 * y$3);
  var x$16 = 0.0;
  var y$16 = 0.0;
  x$16 = x$15;
  y$16 = y$15;
  points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$14 + x$16), (y$14 + y$16)));
  var isEmpty = (bays <= 1);
  var scala$collection$immutable$Range$$lastElement = ((bays - 1) | 0);
  if ((!isEmpty)) {
    var i = 1;
    while (true) {
      var x0 = i;
      var center = (x0 * $m_Lsketches_rooms_columns_Columns$package$().O);
      var alongDist$2 = (center - $m_Lsketches_rooms_columns_Columns$package$().o);
      var x$18 = (x$2 * alongDist$2);
      var y$18 = (y$2 * alongDist$2);
      var x$19 = 0.0;
      var y$19 = 0.0;
      x$19 = x$18;
      y$19 = y$18;
      var x$20 = (x$1 + x$19);
      var y$20 = (y$1 + y$19);
      var x$21 = 0.0;
      var y$21 = 0.0;
      x$21 = x$20;
      y$21 = y$20;
      var x$22 = (0.0 * x$3);
      var y$22 = (0.0 * y$3);
      var x$23 = 0.0;
      var y$23 = 0.0;
      x$23 = x$22;
      y$23 = y$22;
      points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$21 + x$23), (y$21 + y$23)));
      var alongDist$3 = (center - $m_Lsketches_rooms_columns_Columns$package$().o);
      var inwardDist$1 = $m_Lsketches_rooms_columns_Columns$package$().o;
      var x$25 = (x$2 * alongDist$3);
      var y$25 = (y$2 * alongDist$3);
      var x$26 = 0.0;
      var y$26 = 0.0;
      x$26 = x$25;
      y$26 = y$25;
      var x$27 = (x$1 + x$26);
      var y$27 = (y$1 + y$26);
      var x$28 = 0.0;
      var y$28 = 0.0;
      x$28 = x$27;
      y$28 = y$27;
      var x$29 = (x$3 * inwardDist$1);
      var y$29 = (y$3 * inwardDist$1);
      var x$30 = 0.0;
      var y$30 = 0.0;
      x$30 = x$29;
      y$30 = y$29;
      points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$28 + x$30), (y$28 + y$30)));
      var alongDist$4 = (center + $m_Lsketches_rooms_columns_Columns$package$().o);
      var inwardDist$2 = $m_Lsketches_rooms_columns_Columns$package$().o;
      var x$32 = (x$2 * alongDist$4);
      var y$32 = (y$2 * alongDist$4);
      var x$33 = 0.0;
      var y$33 = 0.0;
      x$33 = x$32;
      y$33 = y$32;
      var x$34 = (x$1 + x$33);
      var y$34 = (y$1 + y$33);
      var x$35 = 0.0;
      var y$35 = 0.0;
      x$35 = x$34;
      y$35 = y$34;
      var x$36 = (x$3 * inwardDist$2);
      var y$36 = (y$3 * inwardDist$2);
      var x$37 = 0.0;
      var y$37 = 0.0;
      x$37 = x$36;
      y$37 = y$36;
      points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$35 + x$37), (y$35 + y$37)));
      var alongDist$5 = (center + $m_Lsketches_rooms_columns_Columns$package$().o);
      var x$39 = (x$2 * alongDist$5);
      var y$39 = (y$2 * alongDist$5);
      var x$40 = 0.0;
      var y$40 = 0.0;
      x$40 = x$39;
      y$40 = y$39;
      var x$41 = (x$1 + x$40);
      var y$41 = (y$1 + y$40);
      var x$42 = 0.0;
      var y$42 = 0.0;
      x$42 = x$41;
      y$42 = y$41;
      var x$43 = (0.0 * x$3);
      var y$43 = (0.0 * y$3);
      var x$44 = 0.0;
      var y$44 = 0.0;
      x$44 = x$43;
      y$44 = y$43;
      var $x_1 = points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$42 + x$44), (y$42 + y$44)));
      if ((i === scala$collection$immutable$Range$$lastElement)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  var alongDist$6 = (length - $m_Lsketches_rooms_columns_Columns$package$().o);
  var x$46 = (x$2 * alongDist$6);
  var y$46 = (y$2 * alongDist$6);
  var x$47 = 0.0;
  var y$47 = 0.0;
  x$47 = x$46;
  y$47 = y$46;
  var x$48 = (x$1 + x$47);
  var y$48 = (y$1 + y$47);
  var x$49 = 0.0;
  var y$49 = 0.0;
  x$49 = x$48;
  y$49 = y$48;
  var x$50 = (0.0 * x$3);
  var y$50 = (0.0 * y$3);
  var x$51 = 0.0;
  var y$51 = 0.0;
  x$51 = x$50;
  y$51 = y$50;
  points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$49 + x$51), (y$49 + y$51)));
  var x$53 = $m_Lsketches_rooms_columns_Columns$package$().ag;
  var y$53 = (-$m_Lsketches_rooms_columns_Columns$package$().ah);
  var x$54 = 0.0;
  var y$54 = 0.0;
  x$54 = x$53;
  y$54 = y$53;
  var x$55 = 0.0;
  var y$55 = 0.0;
  x$55 = 0.0;
  y$55 = 1.0;
  var x$56 = 0.0;
  var y$56 = 0.0;
  x$56 = (-1.0);
  y$56 = 0.0;
  var bays$1 = $m_Lsketches_rooms_columns_Columns$package$().bR;
  var length$1 = (bays$1 * $m_Lsketches_rooms_columns_Columns$package$().O);
  var alongDist$7 = $m_Lsketches_rooms_columns_Columns$package$().o;
  var inwardDist$3 = $m_Lsketches_rooms_columns_Columns$package$().o;
  var x$57 = (x$55 * alongDist$7);
  var y$57 = (y$55 * alongDist$7);
  var x$58 = 0.0;
  var y$58 = 0.0;
  x$58 = x$57;
  y$58 = y$57;
  var x$59 = (x$54 + x$58);
  var y$59 = (y$54 + y$58);
  var x$60 = 0.0;
  var y$60 = 0.0;
  x$60 = x$59;
  y$60 = y$59;
  var x$61 = (x$56 * inwardDist$3);
  var y$61 = (y$56 * inwardDist$3);
  var x$62 = 0.0;
  var y$62 = 0.0;
  x$62 = x$61;
  y$62 = y$61;
  points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$60 + x$62), (y$60 + y$62)));
  var alongDist$8 = $m_Lsketches_rooms_columns_Columns$package$().o;
  var x$64 = (x$55 * alongDist$8);
  var y$64 = (y$55 * alongDist$8);
  var x$65 = 0.0;
  var y$65 = 0.0;
  x$65 = x$64;
  y$65 = y$64;
  var x$66 = (x$54 + x$65);
  var y$66 = (y$54 + y$65);
  var x$67 = 0.0;
  var y$67 = 0.0;
  x$67 = x$66;
  y$67 = y$66;
  var x$68 = (0.0 * x$56);
  var y$68 = (0.0 * y$56);
  var x$69 = 0.0;
  var y$69 = 0.0;
  x$69 = x$68;
  y$69 = y$68;
  points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$67 + x$69), (y$67 + y$69)));
  var isEmpty$1 = (bays$1 <= 1);
  var scala$collection$immutable$Range$$lastElement$1 = ((bays$1 - 1) | 0);
  if ((!isEmpty$1)) {
    var i$1 = 1;
    while (true) {
      var x0$1 = i$1;
      var center$1 = (x0$1 * $m_Lsketches_rooms_columns_Columns$package$().O);
      var alongDist$9 = (center$1 - $m_Lsketches_rooms_columns_Columns$package$().o);
      var x$71 = (x$55 * alongDist$9);
      var y$71 = (y$55 * alongDist$9);
      var x$72 = 0.0;
      var y$72 = 0.0;
      x$72 = x$71;
      y$72 = y$71;
      var x$73 = (x$54 + x$72);
      var y$73 = (y$54 + y$72);
      var x$74 = 0.0;
      var y$74 = 0.0;
      x$74 = x$73;
      y$74 = y$73;
      var x$75 = (0.0 * x$56);
      var y$75 = (0.0 * y$56);
      var x$76 = 0.0;
      var y$76 = 0.0;
      x$76 = x$75;
      y$76 = y$75;
      points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$74 + x$76), (y$74 + y$76)));
      var alongDist$10 = (center$1 - $m_Lsketches_rooms_columns_Columns$package$().o);
      var inwardDist$4 = $m_Lsketches_rooms_columns_Columns$package$().o;
      var x$78 = (x$55 * alongDist$10);
      var y$78 = (y$55 * alongDist$10);
      var x$79 = 0.0;
      var y$79 = 0.0;
      x$79 = x$78;
      y$79 = y$78;
      var x$80 = (x$54 + x$79);
      var y$80 = (y$54 + y$79);
      var x$81 = 0.0;
      var y$81 = 0.0;
      x$81 = x$80;
      y$81 = y$80;
      var x$82 = (x$56 * inwardDist$4);
      var y$82 = (y$56 * inwardDist$4);
      var x$83 = 0.0;
      var y$83 = 0.0;
      x$83 = x$82;
      y$83 = y$82;
      points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$81 + x$83), (y$81 + y$83)));
      var alongDist$11 = (center$1 + $m_Lsketches_rooms_columns_Columns$package$().o);
      var inwardDist$5 = $m_Lsketches_rooms_columns_Columns$package$().o;
      var x$85 = (x$55 * alongDist$11);
      var y$85 = (y$55 * alongDist$11);
      var x$86 = 0.0;
      var y$86 = 0.0;
      x$86 = x$85;
      y$86 = y$85;
      var x$87 = (x$54 + x$86);
      var y$87 = (y$54 + y$86);
      var x$88 = 0.0;
      var y$88 = 0.0;
      x$88 = x$87;
      y$88 = y$87;
      var x$89 = (x$56 * inwardDist$5);
      var y$89 = (y$56 * inwardDist$5);
      var x$90 = 0.0;
      var y$90 = 0.0;
      x$90 = x$89;
      y$90 = y$89;
      points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$88 + x$90), (y$88 + y$90)));
      var alongDist$12 = (center$1 + $m_Lsketches_rooms_columns_Columns$package$().o);
      var x$92 = (x$55 * alongDist$12);
      var y$92 = (y$55 * alongDist$12);
      var x$93 = 0.0;
      var y$93 = 0.0;
      x$93 = x$92;
      y$93 = y$92;
      var x$94 = (x$54 + x$93);
      var y$94 = (y$54 + y$93);
      var x$95 = 0.0;
      var y$95 = 0.0;
      x$95 = x$94;
      y$95 = y$94;
      var x$96 = (0.0 * x$56);
      var y$96 = (0.0 * y$56);
      var x$97 = 0.0;
      var y$97 = 0.0;
      x$97 = x$96;
      y$97 = y$96;
      var $x_2 = points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$95 + x$97), (y$95 + y$97)));
      if ((i$1 === scala$collection$immutable$Range$$lastElement$1)) {
        break;
      }
      i$1 = ((1 + i$1) | 0);
    }
  }
  var alongDist$13 = (length$1 - $m_Lsketches_rooms_columns_Columns$package$().o);
  var x$99 = (x$55 * alongDist$13);
  var y$99 = (y$55 * alongDist$13);
  var x$100 = 0.0;
  var y$100 = 0.0;
  x$100 = x$99;
  y$100 = y$99;
  var x$101 = (x$54 + x$100);
  var y$101 = (y$54 + y$100);
  var x$102 = 0.0;
  var y$102 = 0.0;
  x$102 = x$101;
  y$102 = y$101;
  var x$103 = (0.0 * x$56);
  var y$103 = (0.0 * y$56);
  var x$104 = 0.0;
  var y$104 = 0.0;
  x$104 = x$103;
  y$104 = y$103;
  points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$102 + x$104), (y$102 + y$104)));
  var x$106 = $m_Lsketches_rooms_columns_Columns$package$().ag;
  var y$106 = $m_Lsketches_rooms_columns_Columns$package$().ah;
  var x$107 = 0.0;
  var y$107 = 0.0;
  x$107 = x$106;
  y$107 = y$106;
  var x$108 = 0.0;
  var y$108 = 0.0;
  x$108 = (-1.0);
  y$108 = 0.0;
  var x$109 = 0.0;
  var y$109 = 0.0;
  x$109 = 0.0;
  y$109 = (-1.0);
  var bays$2 = $m_Lsketches_rooms_columns_Columns$package$().bQ;
  var length$2 = (bays$2 * $m_Lsketches_rooms_columns_Columns$package$().O);
  var alongDist$14 = $m_Lsketches_rooms_columns_Columns$package$().o;
  var inwardDist$6 = $m_Lsketches_rooms_columns_Columns$package$().o;
  var x$110 = (x$108 * alongDist$14);
  var y$110 = (y$108 * alongDist$14);
  var x$111 = 0.0;
  var y$111 = 0.0;
  x$111 = x$110;
  y$111 = y$110;
  var x$112 = (x$107 + x$111);
  var y$112 = (y$107 + y$111);
  var x$113 = 0.0;
  var y$113 = 0.0;
  x$113 = x$112;
  y$113 = y$112;
  var x$114 = (x$109 * inwardDist$6);
  var y$114 = (y$109 * inwardDist$6);
  var x$115 = 0.0;
  var y$115 = 0.0;
  x$115 = x$114;
  y$115 = y$114;
  points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$113 + x$115), (y$113 + y$115)));
  var alongDist$15 = $m_Lsketches_rooms_columns_Columns$package$().o;
  var x$117 = (x$108 * alongDist$15);
  var y$117 = (y$108 * alongDist$15);
  var x$118 = 0.0;
  var y$118 = 0.0;
  x$118 = x$117;
  y$118 = y$117;
  var x$119 = (x$107 + x$118);
  var y$119 = (y$107 + y$118);
  var x$120 = 0.0;
  var y$120 = 0.0;
  x$120 = x$119;
  y$120 = y$119;
  var x$121 = (0.0 * x$109);
  var y$121 = (0.0 * y$109);
  var x$122 = 0.0;
  var y$122 = 0.0;
  x$122 = x$121;
  y$122 = y$121;
  points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$120 + x$122), (y$120 + y$122)));
  var isEmpty$2 = (bays$2 <= 1);
  var scala$collection$immutable$Range$$lastElement$2 = ((bays$2 - 1) | 0);
  if ((!isEmpty$2)) {
    var i$2 = 1;
    while (true) {
      var x0$2 = i$2;
      var center$2 = (x0$2 * $m_Lsketches_rooms_columns_Columns$package$().O);
      var alongDist$16 = (center$2 - $m_Lsketches_rooms_columns_Columns$package$().o);
      var x$124 = (x$108 * alongDist$16);
      var y$124 = (y$108 * alongDist$16);
      var x$125 = 0.0;
      var y$125 = 0.0;
      x$125 = x$124;
      y$125 = y$124;
      var x$126 = (x$107 + x$125);
      var y$126 = (y$107 + y$125);
      var x$127 = 0.0;
      var y$127 = 0.0;
      x$127 = x$126;
      y$127 = y$126;
      var x$128 = (0.0 * x$109);
      var y$128 = (0.0 * y$109);
      var x$129 = 0.0;
      var y$129 = 0.0;
      x$129 = x$128;
      y$129 = y$128;
      points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$127 + x$129), (y$127 + y$129)));
      var alongDist$17 = (center$2 - $m_Lsketches_rooms_columns_Columns$package$().o);
      var inwardDist$7 = $m_Lsketches_rooms_columns_Columns$package$().o;
      var x$131 = (x$108 * alongDist$17);
      var y$131 = (y$108 * alongDist$17);
      var x$132 = 0.0;
      var y$132 = 0.0;
      x$132 = x$131;
      y$132 = y$131;
      var x$133 = (x$107 + x$132);
      var y$133 = (y$107 + y$132);
      var x$134 = 0.0;
      var y$134 = 0.0;
      x$134 = x$133;
      y$134 = y$133;
      var x$135 = (x$109 * inwardDist$7);
      var y$135 = (y$109 * inwardDist$7);
      var x$136 = 0.0;
      var y$136 = 0.0;
      x$136 = x$135;
      y$136 = y$135;
      points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$134 + x$136), (y$134 + y$136)));
      var alongDist$18 = (center$2 + $m_Lsketches_rooms_columns_Columns$package$().o);
      var inwardDist$8 = $m_Lsketches_rooms_columns_Columns$package$().o;
      var x$138 = (x$108 * alongDist$18);
      var y$138 = (y$108 * alongDist$18);
      var x$139 = 0.0;
      var y$139 = 0.0;
      x$139 = x$138;
      y$139 = y$138;
      var x$140 = (x$107 + x$139);
      var y$140 = (y$107 + y$139);
      var x$141 = 0.0;
      var y$141 = 0.0;
      x$141 = x$140;
      y$141 = y$140;
      var x$142 = (x$109 * inwardDist$8);
      var y$142 = (y$109 * inwardDist$8);
      var x$143 = 0.0;
      var y$143 = 0.0;
      x$143 = x$142;
      y$143 = y$142;
      points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$141 + x$143), (y$141 + y$143)));
      var alongDist$19 = (center$2 + $m_Lsketches_rooms_columns_Columns$package$().o);
      var x$145 = (x$108 * alongDist$19);
      var y$145 = (y$108 * alongDist$19);
      var x$146 = 0.0;
      var y$146 = 0.0;
      x$146 = x$145;
      y$146 = y$145;
      var x$147 = (x$107 + x$146);
      var y$147 = (y$107 + y$146);
      var x$148 = 0.0;
      var y$148 = 0.0;
      x$148 = x$147;
      y$148 = y$147;
      var x$149 = (0.0 * x$109);
      var y$149 = (0.0 * y$109);
      var x$150 = 0.0;
      var y$150 = 0.0;
      x$150 = x$149;
      y$150 = y$149;
      var $x_3 = points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$148 + x$150), (y$148 + y$150)));
      if ((i$2 === scala$collection$immutable$Range$$lastElement$2)) {
        break;
      }
      i$2 = ((1 + i$2) | 0);
    }
  }
  var alongDist$20 = (length$2 - $m_Lsketches_rooms_columns_Columns$package$().o);
  var x$152 = (x$108 * alongDist$20);
  var y$152 = (y$108 * alongDist$20);
  var x$153 = 0.0;
  var y$153 = 0.0;
  x$153 = x$152;
  y$153 = y$152;
  var x$154 = (x$107 + x$153);
  var y$154 = (y$107 + y$153);
  var x$155 = 0.0;
  var y$155 = 0.0;
  x$155 = x$154;
  y$155 = y$154;
  var x$156 = (0.0 * x$109);
  var y$156 = (0.0 * y$109);
  var x$157 = 0.0;
  var y$157 = 0.0;
  x$157 = x$156;
  y$157 = y$156;
  points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$155 + x$157), (y$155 + y$157)));
  var x$159 = (-$m_Lsketches_rooms_columns_Columns$package$().ag);
  var y$159 = $m_Lsketches_rooms_columns_Columns$package$().ah;
  var x$160 = 0.0;
  var y$160 = 0.0;
  x$160 = x$159;
  y$160 = y$159;
  var x$161 = 0.0;
  var y$161 = 0.0;
  x$161 = 0.0;
  y$161 = (-1.0);
  var x$162 = 0.0;
  var y$162 = 0.0;
  x$162 = 1.0;
  y$162 = 0.0;
  var bays$3 = $m_Lsketches_rooms_columns_Columns$package$().bR;
  var length$3 = (bays$3 * $m_Lsketches_rooms_columns_Columns$package$().O);
  var alongDist$21 = $m_Lsketches_rooms_columns_Columns$package$().o;
  var inwardDist$9 = $m_Lsketches_rooms_columns_Columns$package$().o;
  var x$163 = (x$161 * alongDist$21);
  var y$163 = (y$161 * alongDist$21);
  var x$164 = 0.0;
  var y$164 = 0.0;
  x$164 = x$163;
  y$164 = y$163;
  var x$165 = (x$160 + x$164);
  var y$165 = (y$160 + y$164);
  var x$166 = 0.0;
  var y$166 = 0.0;
  x$166 = x$165;
  y$166 = y$165;
  var x$167 = (x$162 * inwardDist$9);
  var y$167 = (y$162 * inwardDist$9);
  var x$168 = 0.0;
  var y$168 = 0.0;
  x$168 = x$167;
  y$168 = y$167;
  points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$166 + x$168), (y$166 + y$168)));
  var alongDist$22 = $m_Lsketches_rooms_columns_Columns$package$().o;
  var x$170 = (x$161 * alongDist$22);
  var y$170 = (y$161 * alongDist$22);
  var x$171 = 0.0;
  var y$171 = 0.0;
  x$171 = x$170;
  y$171 = y$170;
  var x$172 = (x$160 + x$171);
  var y$172 = (y$160 + y$171);
  var x$173 = 0.0;
  var y$173 = 0.0;
  x$173 = x$172;
  y$173 = y$172;
  var x$174 = (0.0 * x$162);
  var y$174 = (0.0 * y$162);
  var x$175 = 0.0;
  var y$175 = 0.0;
  x$175 = x$174;
  y$175 = y$174;
  points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$173 + x$175), (y$173 + y$175)));
  var isEmpty$3 = (bays$3 <= 1);
  var scala$collection$immutable$Range$$lastElement$3 = ((bays$3 - 1) | 0);
  if ((!isEmpty$3)) {
    var i$3 = 1;
    while (true) {
      var x0$3 = i$3;
      var center$3 = (x0$3 * $m_Lsketches_rooms_columns_Columns$package$().O);
      var alongDist$23 = (center$3 - $m_Lsketches_rooms_columns_Columns$package$().o);
      var x$177 = (x$161 * alongDist$23);
      var y$177 = (y$161 * alongDist$23);
      var x$178 = 0.0;
      var y$178 = 0.0;
      x$178 = x$177;
      y$178 = y$177;
      var x$179 = (x$160 + x$178);
      var y$179 = (y$160 + y$178);
      var x$180 = 0.0;
      var y$180 = 0.0;
      x$180 = x$179;
      y$180 = y$179;
      var x$181 = (0.0 * x$162);
      var y$181 = (0.0 * y$162);
      var x$182 = 0.0;
      var y$182 = 0.0;
      x$182 = x$181;
      y$182 = y$181;
      points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$180 + x$182), (y$180 + y$182)));
      var alongDist$24 = (center$3 - $m_Lsketches_rooms_columns_Columns$package$().o);
      var inwardDist$10 = $m_Lsketches_rooms_columns_Columns$package$().o;
      var x$184 = (x$161 * alongDist$24);
      var y$184 = (y$161 * alongDist$24);
      var x$185 = 0.0;
      var y$185 = 0.0;
      x$185 = x$184;
      y$185 = y$184;
      var x$186 = (x$160 + x$185);
      var y$186 = (y$160 + y$185);
      var x$187 = 0.0;
      var y$187 = 0.0;
      x$187 = x$186;
      y$187 = y$186;
      var x$188 = (x$162 * inwardDist$10);
      var y$188 = (y$162 * inwardDist$10);
      var x$189 = 0.0;
      var y$189 = 0.0;
      x$189 = x$188;
      y$189 = y$188;
      points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$187 + x$189), (y$187 + y$189)));
      var alongDist$25 = (center$3 + $m_Lsketches_rooms_columns_Columns$package$().o);
      var inwardDist$11 = $m_Lsketches_rooms_columns_Columns$package$().o;
      var x$191 = (x$161 * alongDist$25);
      var y$191 = (y$161 * alongDist$25);
      var x$192 = 0.0;
      var y$192 = 0.0;
      x$192 = x$191;
      y$192 = y$191;
      var x$193 = (x$160 + x$192);
      var y$193 = (y$160 + y$192);
      var x$194 = 0.0;
      var y$194 = 0.0;
      x$194 = x$193;
      y$194 = y$193;
      var x$195 = (x$162 * inwardDist$11);
      var y$195 = (y$162 * inwardDist$11);
      var x$196 = 0.0;
      var y$196 = 0.0;
      x$196 = x$195;
      y$196 = y$195;
      points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$194 + x$196), (y$194 + y$196)));
      var alongDist$26 = (center$3 + $m_Lsketches_rooms_columns_Columns$package$().o);
      var x$198 = (x$161 * alongDist$26);
      var y$198 = (y$161 * alongDist$26);
      var x$199 = 0.0;
      var y$199 = 0.0;
      x$199 = x$198;
      y$199 = y$198;
      var x$200 = (x$160 + x$199);
      var y$200 = (y$160 + y$199);
      var x$201 = 0.0;
      var y$201 = 0.0;
      x$201 = x$200;
      y$201 = y$200;
      var x$202 = (0.0 * x$162);
      var y$202 = (0.0 * y$162);
      var x$203 = 0.0;
      var y$203 = 0.0;
      x$203 = x$202;
      y$203 = y$202;
      var $x_4 = points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$201 + x$203), (y$201 + y$203)));
      if ((i$3 === scala$collection$immutable$Range$$lastElement$3)) {
        break;
      }
      i$3 = ((1 + i$3) | 0);
    }
  }
  var alongDist$27 = (length$3 - $m_Lsketches_rooms_columns_Columns$package$().o);
  var x$205 = (x$161 * alongDist$27);
  var y$205 = (y$161 * alongDist$27);
  var x$206 = 0.0;
  var y$206 = 0.0;
  x$206 = x$205;
  y$206 = y$205;
  var x$207 = (x$160 + x$206);
  var y$207 = (y$160 + y$206);
  var x$208 = 0.0;
  var y$208 = 0.0;
  x$208 = x$207;
  y$208 = y$207;
  var x$209 = (0.0 * x$162);
  var y$209 = (0.0 * y$162);
  var x$210 = 0.0;
  var y$210 = 0.0;
  x$210 = x$209;
  y$210 = y$209;
  points.push(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$208 + x$210), (y$208 + y$210)));
  return new $c_Lsketchlib_utils_room_Ring(points, 1.0, $m_Lsketches_rooms_columns_Columns$package$().a9);
});
$p.n6 = (function() {
  var rings = [];
  var end = $m_Lsketches_rooms_columns_Columns$package$().bQ;
  var isEmpty = (end <= 1);
  var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
  if ((!isEmpty)) {
    var i = 1;
    while (true) {
      var x0 = i;
      var end$1 = $m_Lsketches_rooms_columns_Columns$package$().bR;
      var isEmpty$1 = (end$1 <= 1);
      var scala$collection$immutable$Range$$lastElement$1 = ((end$1 - 1) | 0);
      if ((!isEmpty$1)) {
        var i$1 = 1;
        while (true) {
          var x0$1 = i$1;
          if (((((x0 === 1) || (x0 === (($m_Lsketches_rooms_columns_Columns$package$().bQ - 1) | 0))) || (x0$1 === 1)) || (x0$1 === (($m_Lsketches_rooms_columns_Columns$package$().bR - 1) | 0)))) {
            var x = ((x0 * $m_Lsketches_rooms_columns_Columns$package$().O) - $m_Lsketches_rooms_columns_Columns$package$().ag);
            var y = ((x0$1 * $m_Lsketches_rooms_columns_Columns$package$().O) - $m_Lsketches_rooms_columns_Columns$package$().ah);
            var x$1 = 0.0;
            var y$1 = 0.0;
            x$1 = x;
            y$1 = y;
            var x$2 = 0.0;
            var y$2 = 0.0;
            x$2 = 1.0;
            y$2 = 0.0;
            var length = $m_Lsketches_rooms_columns_Columns$package$().bS;
            var thickness = $m_Lsketches_rooms_columns_Columns$package$().bS;
            var height = $m_Lsketches_rooms_columns_Columns$package$().a9;
            var p$proxy1 = ((x$2 * x$2) + (y$2 * y$2));
            var len = (+Math.sqrt(p$proxy1));
            var x$3 = (0.5 * ((x$2 / len) * length));
            var y$3 = (0.5 * ((y$2 / len) * length));
            var x$4 = 0.0;
            var y$4 = 0.0;
            x$4 = x$3;
            y$4 = y$3;
            var x$5 = (((-y$4) / length) * thickness);
            var y$5 = ((x$4 / length) * thickness);
            var x$6 = 0.0;
            var y$6 = 0.0;
            x$6 = x$5;
            y$6 = y$5;
            rings.push(new $c_Lsketchlib_utils_room_Ring([new $c_Ltrivalibs_graphics_math_cpu_Vec2(((x$1 + x$4) + x$6), ((y$1 + y$4) + y$6)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(((x$1 + x$4) - x$6), ((y$1 + y$4) - y$6)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(((x$1 - x$4) - x$6), ((y$1 - y$4) - y$6)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(((x$1 - x$4) + x$6), ((y$1 - y$4) + y$6))], (-1.0), height));
          }
          if ((i$1 === scala$collection$immutable$Range$$lastElement$1)) {
            break;
          }
          i$1 = ((1 + i$1) | 0);
        }
      }
      if ((i === scala$collection$immutable$Range$$lastElement)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  return rings;
});
$p.mr = (function() {
  var hx = ($m_Lsketches_rooms_columns_Columns$package$().ag + $m_Lsketches_rooms_columns_Columns$package$().o);
  var hz = ($m_Lsketches_rooms_columns_Columns$package$().ah + $m_Lsketches_rooms_columns_Columns$package$().o);
  return $m_Lsketchlib_utils_room_Boundary$().kU(new $c_Lsketchlib_utils_room_Ring([new $c_Ltrivalibs_graphics_math_cpu_Vec2((-hx), (-hz)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(hx, (-hz)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(hx, hz), new $c_Ltrivalibs_graphics_math_cpu_Vec2((-hx), hz)], 1.0, $m_Lsketches_rooms_columns_Columns$package$().dY));
});
$p.ms = (function(clip) {
  var families = [new $c_Lsketchlib_utils_room_BeamFamily(new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.0, 0.0), $m_Lsketches_rooms_columns_Columns$package$().O, $m_Lsketches_rooms_columns_Columns$package$().ah, $m_Lsketches_rooms_columns_Columns$package$().bS), new $c_Lsketchlib_utils_room_BeamFamily(new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 1.0), $m_Lsketches_rooms_columns_Columns$package$().O, $m_Lsketches_rooms_columns_Columns$package$().ag, $m_Lsketches_rooms_columns_Columns$package$().bS)];
  var balks = [];
  var end = (families.length | 0);
  var isEmpty = (end <= 0);
  var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
  if ((!isEmpty)) {
    var i = 0;
    while (true) {
      var x0 = i;
      var soffit = ($m_Lsketches_rooms_columns_Columns$package$().a9 - (x0 * $m_Lsketches_rooms_columns_Columns$package$().hv));
      var array = $m_Lsketchlib_utils_room_Raster$package$().mZ(families[x0], clip, $m_Lsketches_rooms_columns_Columns$package$().cX, soffit);
      var len = (array.length | 0);
      var i$1 = 0;
      while ((i$1 < len)) {
        var x0$1 = array[i$1];
        (balks.push(x0$1) | 0);
        i$1 = ((1 + i$1) | 0);
      }
      if ((i === scala$collection$immutable$Range$$lastElement)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  return balks;
});
$p.lu = (function(r) {
  var bnd = $m_Lsketchlib_utils_room_Boundary$().kU(r);
  var edges = bnd.ay;
  var walls = $m_Lsketchlib_utils_room_Walls$package$().oU(bnd, $m_Lsketches_rooms_columns_Columns$package$().a9);
  var faces = [];
  var end = (edges.length | 0);
  var isEmpty = (end <= 0);
  var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
  if ((!isEmpty)) {
    var i = 0;
    while (true) {
      var x0 = i;
      var e = edges[x0];
      var nextArris = edges[((((1 + x0) | 0) % $checkIntDivisor((edges.length | 0))) | 0)].ee;
      var wall = walls[x0];
      var x = 0.0;
      var y = 0.0;
      var z = 0.0;
      x = 0.0;
      y = 1.0;
      z = 0.0;
      var other = wall.da;
      var x$1 = ((y * other.i) - (z * other.l));
      var y$1 = ((z * other.k) - (x * other.i));
      var z$1 = ((x * other.l) - (y * other.k));
      var x$3 = 0.0;
      var y$2 = 0.0;
      var z$2 = 0.0;
      x$3 = x$1;
      y$2 = y$1;
      z$2 = z$1;
      var leftIsA = (((x$3 * (e.a3.g - e.E.g)) + (z$2 * (e.a3.e - e.E.e))) > 0.0);
      (faces.push(new $c_Lsketches_rooms_columns_Face(wall, (leftIsA ? e.ee : nextArris), (leftIsA ? nextArris : e.ee))) | 0);
      if ((i === scala$collection$immutable$Range$$lastElement)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  return faces;
});
$p.h2 = (function(faces) {
  var elem = 0.0;
  elem = 0.0;
  var len = (faces.length | 0);
  var i = 0;
  while ((i < len)) {
    var x0 = faces[i];
    elem = (elem + x0.ax.I);
    i = ((1 + i) | 0);
  }
  return elem;
});
$p.oC = (function(faces) {
  var strips = [];
  var elem = [];
  var elem$1 = null;
  elem$1 = elem;
  var elem$2 = 0.0;
  elem$2 = 0.0;
  var len = (faces.length | 0);
  var i = 0;
  while ((i < len)) {
    var x0 = faces[i];
    if ((((elem$2 + x0.ax.I) > $m_Lsketches_rooms_columns_Columns$package$().hI) && ((elem$1.length | 0) > 0))) {
      strips.push(elem$1);
      elem$1 = [];
      elem$2 = 0.0;
    }
    elem$1.push(x0);
    elem$2 = (elem$2 + x0.ax.I);
    i = ((1 + i) | 0);
  }
  if (((elem$1.length | 0) > 0)) {
    strips.push(elem$1);
  }
  return strips;
});
$p.mq = (function(pos, uv, f, fromLeft) {
  return $ct_T2__O__O__(new $c_T2(), pos, uv);
});
$p.oe = (function(pos, uv, f, fromLeft) {
  var $x_1 = new $c_Ltrivalibs_graphics_math_cpu_Vec4(fromLeft, f.ax.I, (f.i2 ? 1.0 : 0.0), (f.i3 ? 1.0 : 0.0));
  var x = 0.0;
  var y$1 = 0.0;
  var z$1 = 0.0;
  x = 0.0;
  y$1 = 1.0;
  z$1 = 0.0;
  var other = f.ax.da;
  return new $c_T4(pos, uv, $x_1, new $c_Ltrivalibs_graphics_math_cpu_Vec3(((y$1 * other.i) - (z$1 * other.l)), ((z$1 * other.k) - (x * other.i)), ((x * other.l) - (y$1 * other.k))));
});
$p.f0 = (function(widthM, heightM, scale) {
  var p$proxy4 = (widthM * scale);
  var p$proxy5 = $doubleToInt((+Math.ceil(p$proxy4)));
  var _1 = ((p$proxy5 > 1) ? p$proxy5 : 1);
  var p$proxy6 = (heightM * scale);
  var p$proxy7 = $doubleToInt((+Math.ceil(p$proxy6)));
  return $ct_T2__O__O__(new $c_T2(), _1, ((p$proxy7 > 1) ? p$proxy7 : 1));
});
$p.eN = (function(label, w, h) {
  if (((w > $m_Lsketches_rooms_columns_Columns$package$().bT) || (h > $m_Lsketches_rooms_columns_Columns$package$().bT))) {
    console.warn(((((((("columns: " + label) + " texture ") + w) + "\u00d7") + h) + " exceeds ") + $m_Lsketches_rooms_columns_Columns$package$().bT));
  }
});
$p.mt = (function(bayWidth) {
  var frameMargin = (bayWidth * $m_Lsketches_rooms_columns_Columns$package$().hz);
  return new $c_Ltrivalibs_graphics_math_cpu_Vec4(frameMargin, frameMargin, (bayWidth - (2.0 * frameMargin)), ($m_Lsketches_rooms_columns_Columns$package$().a9 - (2.0 * frameMargin)));
});
$p.o6 = (function(frame) {
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2((frame.aF * $m_Ltrivalibs_utils_random_random$package$().gR($m_Lsketches_rooms_columns_Columns$package$().hS, $m_Lsketches_rooms_columns_Columns$package$().hR)), (frame.aD * $m_Ltrivalibs_utils_random_random$package$().gR($m_Lsketches_rooms_columns_Columns$package$().hQ, $m_Lsketches_rooms_columns_Columns$package$().hP)));
});
$p.lO = (function(wp) {
  return $m_Ltrivalibs_graphics_math_gpu_vec3$().S($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aK($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().H(wp), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp), $m_Lsketches_rooms_columns_Columns$package$().fd)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp), $m_Lsketches_rooms_columns_Columns$package$().hJ), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aK($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().cl(wp), 0.8), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp), $m_Lsketches_rooms_columns_Columns$package$().fd)));
});
$p.oV = (function(wp) {
  return $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().dJ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().ce($m_Lsketches_rooms_columns_Columns$package$().lO(wp), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().i0), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "5")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(3.0), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(0.3), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(120.0));
});
$p.nM = (function(wp, normal) {
  return $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().dJ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().ce($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().mK($m_Lsketches_rooms_columns_Columns$package$().lO(wp), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), normal), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().hK), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "3")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(2.1), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(0.25), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(70.0));
});
$p.kT = (function(world, orient, edge) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ch($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c($m_Lsketches_rooms_columns_Columns$package$().hm), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().eP($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().eJ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aK(world, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().ad($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y(orient, $m_Lsketches_rooms_columns_Columns$package$().fe), edge)), (1.0 + $m_Lsketches_rooms_columns_Columns$package$().fe))));
});
$p.mJ = (function(xz) {
  return $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().dJ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().ce($m_Ltrivalibs_graphics_math_gpu_vec3$().S($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().H(xz), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(xz)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().hu), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "3")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(2.0), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(0.5), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(41.0));
});
$p.nR = (function(xz) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().eP($m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().dJ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().ce($m_Ltrivalibs_graphics_math_gpu_vec3$().S($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().H(xz), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(xz)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().hN), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "3")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(2.0), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(0.5), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(9.0)));
});
$p.lA = (function(dist, isArris, neighborFacing) {
  var arrisRadius = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().a8(neighborFacing, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c($m_Lsketches_rooms_columns_Columns$package$().hX)), (+$m_Lsketches_rooms_columns_Columns$package$().ba.aQ));
  var radius = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().kQ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().ad($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().b0(arrisRadius, (+$m_Lsketches_rooms_columns_Columns$package$().ba.aP)), isArris), (+$m_Lsketches_rooms_columns_Columns$package$().ba.aP));
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().a8(dist, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().eS(radius, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.001)));
});
$p.lL = (function(wp, info, tangent, toEye) {
  var $x_3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
  var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().ad($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().ad($m_Lsketches_rooms_columns_Columns$package$().lA($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().H(info), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cl(info), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().dI(toEye, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().ce(tangent, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), (-1.0)))), $m_Lsketches_rooms_columns_Columns$package$().lA($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().dE($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().w(info), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().H(info)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().bN(info), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().dI(toEye, tangent))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().a8($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c((+$m_Lsketches_rooms_columns_Columns$package$().ba.an))));
  var $x_1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
  var e$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp);
  var L$proxy1 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $x_3.ad($x_2, $x_1.a8(L$proxy1.Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G($m_Lsketches_rooms_columns_Columns$package$().a9)) + " - ") + e$proxy1.a) + ")")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c((+$m_Lsketches_rooms_columns_Columns$package$().ba.aw))));
});
$p.lM = (function(amb, edge, y) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().ad($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ch($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().w(amb), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().H(amb), edge), ($m_Lsketches_rooms_columns_Columns$package$(), $m_Lsketchlib_shaders_room_Grime$package$().lc(y, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().l6($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cl(amb)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().bN(amb), $m_Lsketches_rooms_columns_Columns$package$().f9, $m_Lsketches_rooms_columns_Columns$package$().f7, $m_Lsketches_rooms_columns_Columns$package$().f6, $m_Lsketches_rooms_columns_Columns$package$().f8)));
});
$p.l8 = (function(y) {
  var $x_5 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
  var $x_4 = $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().cV($m_Lsketches_rooms_columns_Columns$package$().hZ);
  var $x_3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
  var $x_2 = $m_Lsketches_rooms_columns_Columns$package$().fh;
  var $x_1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
  var L$proxy3 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $x_5.gL($x_4, $x_3, $x_2, $x_1.a8(L$proxy3.Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G($m_Lsketches_rooms_columns_Columns$package$().a9)) + " - ") + y.a) + ")")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c($m_Lsketches_rooms_columns_Columns$package$().hW), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0)));
});
$p.lN = (function(y) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().kP($m_Lsketches_rooms_columns_Columns$package$().l8(y), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().fg);
});
$p.nm = (function(pos, rect) {
  var dist = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().lj($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().eY(pos, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bL(rect)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().eY($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gr($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bL(rect), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ha(rect)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), pos));
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().a8($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().eT($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().H(dist), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(dist)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c($m_Lsketches_rooms_columns_Columns$package$().hy));
});
$p.lJ = (function(v) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().eY(v, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gH(v, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$()));
});
$p.nq = (function(p) {
  var fromCorner = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gr(p, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_vec2$().C($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c($m_Lsketches_rooms_columns_Columns$package$().ag), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c($m_Lsketches_rooms_columns_Columns$package$().ah)));
  var node = $m_Lsketches_rooms_columns_Columns$package$().lJ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().m4($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gq(fromCorner, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Lsketches_rooms_columns_Columns$package$().O), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), 0.5));
  var q = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().m3($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().m7($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().eY(fromCorner, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().kR(node, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Lsketches_rooms_columns_Columns$package$().O)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$()), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Lsketches_rooms_columns_Columns$package$().o);
  var boxDist = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().ns($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().nx(q, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_vec2$().C($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0))));
  var midX = (0.5 * $m_Lsketches_rooms_columns_Columns$package$().bQ);
  var midZ = (0.5 * $m_Lsketches_rooms_columns_Columns$package$().bR);
  var hasColumn = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().eS($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().a8($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().dF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().b0($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().H(node), midX)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c((midX - 1.6)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c((midX - 1.4))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().a8($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().dF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().b0($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(node), midZ)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c((midZ - 1.6)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c((midZ - 1.4))));
  var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
  var e$proxy2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().dF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().H(p));
  var L$proxy5 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  var $x_1 = L$proxy5.Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G($m_Lsketches_rooms_columns_Columns$package$().ag)) + " - ") + e$proxy2.a) + ")"));
  var e$proxy3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().dF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(p));
  var L$proxy7 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  var wallDist = $x_2.eT($x_1, L$proxy7.Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G($m_Lsketches_rooms_columns_Columns$package$().ah)) + " - ") + e$proxy3.a) + ")")));
  var $x_5 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
  var $x_4 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
  var $x_3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
  var L$proxy9 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $x_5.eT($x_4.aK(boxDist, $x_3.y(L$proxy9.Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(1.0)) + " - ") + hasColumn.a) + ")")), 1000.0)), wallDist);
});
$p.lg = (function(v) {
  var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
  var $x_1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().a8(v, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c((-0.002)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0));
  var e$proxy4 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().a8(v, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.002));
  var L$proxy11 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $x_2.ad($x_1, L$proxy11.Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(1.0)) + " - ") + e$proxy4.a) + ")")));
});
$p.mE = (function(cell) {
  var $x_3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
  var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
  var $x_1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
  var this$7 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$();
  var x = 0.0;
  var y = 0.0;
  x = 12.9898;
  y = 78.233;
  return $x_3.l7($x_2.y($x_1.ou(this$7.dI(cell, ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("vec2<f32>(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(x)) + ", ") + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(y)) + ")"))))), 43758.5453));
});
$p.oj = (function(canvas) {
  $m_Ltrivalibs_graphics_painter_Painter$().nk(canvas, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((p$5) => {
    var sampler = p$5.gU("linear", "linear", "linear", "clamp-to-edge", (void 0), (void 0), $m_Lsketches_rooms_columns_Columns$package$().fb);
    var tileSampler = p$5.gU("linear", "linear", "linear", "repeat", (void 0), (void 0), $m_Lsketches_rooms_columns_Columns$package$().fb);
    var pos$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, $m_Lsketches_rooms_columns_Columns$package$().dZ, $m_Lsketches_rooms_columns_Columns$package$().O);
    var cam = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().mf(0.9, 1.0, $m_Lsketches_rooms_columns_Columns$package$().fc, $m_Lsketches_rooms_columns_Columns$package$().hw, 0.0, 0.0, pos$1);
    $m_Ltrivalibs_dev_devPreserve$().mo(cam, "camera");
    var outerRing = $m_Lsketches_rooms_columns_Columns$package$().nS();
    var columnRings = $m_Lsketches_rooms_columns_Columns$package$().n6();
    var rings = [outerRing];
    var len = (columnRings.length | 0);
    var i = 0;
    while ((i < len)) {
      var x0 = columnRings[i];
      (rings.push(x0) | 0);
      i = ((1 + i) | 0);
    }
    var footprint = new $c_Lsketchlib_utils_room_Footprint(rings);
    var floorBnd = $m_Lsketchlib_utils_room_Boundary$().ml(footprint.ef);
    var bounds = $m_Lsketchlib_utils_room_Plan$package$().mx(footprint);
    var clip = $m_Lsketches_rooms_columns_Columns$package$().mr();
    var atlas = new $c_Lsketchlib_utils_room_BeamAtlas($m_Lsketches_rooms_columns_Columns$package$().ms(clip), clip);
    var wallStrips = $m_Lsketches_rooms_columns_Columns$package$().oC($m_Lsketches_rooms_columns_Columns$package$().lu(outerRing));
    var len$1 = (columnRings.length | 0);
    var i$1 = 0;
    while ((i$1 < len$1)) {
      var x0$1 = columnRings[i$1];
      (wallStrips.push($m_Lsketches_rooms_columns_Columns$package$().lu(x0$1)) | 0);
      i$1 = ((1 + i$1) | 0);
    }
    var lightForm = $p_Lsketches_rooms_columns_Columns$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$5, [$m_Lsketchlib_utils_room_Surfaces$package$().nU(bounds, $m_Lsketches_rooms_columns_Columns$package$().cq, true, $m_Lsketches_rooms_columns_Columns$package$().cp)]);
    var balkForm = $p_Lsketches_rooms_columns_Columns$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$5, atlas.ix);
    var program = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    $p_Lsketchlib_utils_bake_TextureBaker$__buildVert__Ltrivalibs_graphics_shader_dsl_Program__V($m_Lsketchlib_utils_bake_TextureBaker$(), program);
    var ctx = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg;
    try {
      var x0$2 = ctx.u.d("worldPos");
      var x1 = ctx.u.d("normal");
      ctx.u.d("uv");
      var x3 = ctx.V.s("color");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var world = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("world");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var orient = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("orient");
      var x0$3 = world.q($m_Lsketches_rooms_columns_Columns$package$().oV(x0$2));
      var x1$1 = orient.q($m_Lsketches_rooms_columns_Columns$package$().nM(x0$2, x1));
      var value$proxy1 = $m_Ltrivalibs_graphics_math_gpu_vec4$().kV($m_Lsketches_rooms_columns_Columns$package$().kT(world, orient, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0)), $m_Lsketches_rooms_columns_Columns$package$().kT(world, orient, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().kQ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Lsketches_rooms_columns_Columns$package$().mJ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f2(x0$2)), 0.5), 0.5), $m_Lsketches_rooms_columns_Columns$package$().nR($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f2(x0$2)));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2$1 = (((("  " + x3.p) + " = ") + value$proxy1.a) + ";");
      var array = [x0$3, x1$1, x2$1];
      var out = [];
      var i$2 = 0;
      while ((i$2 < (array.length | 0))) {
        var idx = i$2;
        var p = array[idx];
        if ((p.length > 0)) {
          out.push(p);
        }
        i$2 = ((1 + i$2) | 0);
      }
      var $x_1 = out.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev;
    }
    program.P = $x_1;
    var array$1 = reg.A;
    var len$2 = (array$1.length | 0);
    var i$3 = 0;
    while ((i$3 < len$2)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$3]);
      i$3 = ((1 + i$3) | 0);
    }
    var b = program.W;
    var b$1 = program.P;
    var helperFns$proxy1 = program.Y();
    var f$proxy11 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy12 = f$proxy11.b("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy13 = f$proxy12.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy14 = f$proxy13.b("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().aJ;
    var f$proxy15 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy16 = f$proxy15.b("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy17 = f$proxy16.b("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy18 = f$proxy17.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
    var f$proxy19 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy19.b("model", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    var ambienceBaker = new $c_Lsketchlib_utils_bake_TextureBaker(p$5, $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy14, vertBuiltinIn, f$proxy18, fragOut, f$proxy19, new $c_Ltrivalibs_graphics_shader_SchemaFields(), b, b$1, helperFns$proxy1));
    var ambienceClear = new $c_T4(0.87, 0.87, 0.5, 0.5);
    var x1$2 = atlas.oK($m_Lsketches_rooms_columns_Columns$package$().bP, $m_Lsketches_rooms_columns_Columns$package$().hq);
    (x1$2.R() | 0);
    (x1$2.X() | 0);
    var \u03b42$ = x1$2;
    var bw$2 = (\u03b42$.R() | 0);
    var bh$2 = (\u03b42$.X() | 0);
    var balkTex = $p_Lsketches_rooms_columns_Columns$package$__bakeAmbience$1__T4__Lsketchlib_utils_bake_TextureBaker__T__Ltrivalibs_graphics_painter_Form__I__I__Ltrivalibs_graphics_painter_Panel(this, ambienceClear, ambienceBaker, "balk atlas", balkForm, bw$2, bh$2);
    var lightSize = $m_Lsketches_rooms_columns_Columns$package$().f0((((+bounds.aP) - (+bounds.an)) + (2.0 * $m_Lsketches_rooms_columns_Columns$package$().cp)), (((+bounds.aQ) - (+bounds.aw)) + (2.0 * $m_Lsketches_rooms_columns_Columns$package$().cp)), $m_Lsketches_rooms_columns_Columns$package$().hH);
    $m_Lsketches_rooms_columns_Columns$package$().eN("light", (lightSize.R() | 0), (lightSize.X() | 0));
    var width$1 = (lightSize.R() | 0);
    var height$1 = (lightSize.X() | 0);
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var transform$2 = (void 0);
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var mips$2 = true;
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var clearColor$2 = (void 0);
    var $x_3 = $m_Lsketchlib_utils_bake_Bake$package$();
    var program$2 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    $p_Lsketchlib_utils_bake_TextureBaker$__buildVert__Ltrivalibs_graphics_shader_dsl_Program__V($m_Lsketchlib_utils_bake_TextureBaker$(), program$2);
    var ctx$1 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$1 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$1 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$1;
    try {
      var x0$5 = ctx$1.u.d("worldPos");
      ctx$1.u.d("normal");
      ctx$1.u.d("uv");
      var x3$1 = ctx$1.V.s("color");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var level = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("level");
      var x0$6 = level.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().a8($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().eP($m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().dJ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().ce($m_Ltrivalibs_graphics_math_gpu_vec3$().S($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().H(x0$5), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().cl(x0$5)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().hG), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "3")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(2.0), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(0.5), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(17.0))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.3), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.7)));
      var value$proxy3 = $m_Ltrivalibs_graphics_math_gpu_vec4$().C($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().gL($m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().cV($m_Lsketches_rooms_columns_Columns$package$().hF), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().hE, level), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$4 = (((("  " + x3$1.p) + " = ") + value$proxy3.a) + ";");
      var array$2 = [x0$6, x1$4];
      var out$1 = [];
      var i$4 = 0;
      while ((i$4 < (array$2.length | 0))) {
        var idx$1 = i$4;
        var p$1 = array$2[idx$1];
        if ((p$1.length > 0)) {
          out$1.push(p$1);
        }
        i$4 = ((1 + i$4) | 0);
      }
      var $x_2 = out$1.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$1;
    }
    program$2.P = $x_2;
    var array$3 = reg$1.A;
    var len$3 = (array$3.length | 0);
    var i$5 = 0;
    while ((i$5 < len$3)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$2, array$3[i$5]);
      i$5 = ((1 + i$5) | 0);
    }
    var b$2 = program$2.W;
    var b$3 = program$2.P;
    var helperFns$proxy2 = program$2.Y();
    var f$proxy20 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy21 = f$proxy20.b("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy22 = f$proxy21.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy23 = f$proxy22.b("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aJ;
    var f$proxy24 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy25 = f$proxy24.b("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy26 = f$proxy25.b("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy27 = f$proxy26.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
    var f$proxy28 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy28.b("model", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    var lightTex = $x_3.gu(new $c_Lsketchlib_utils_bake_TextureBaker(p$5, $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy23, vertBuiltinIn$1, f$proxy27, fragOut$1, f$proxy28, new $c_Ltrivalibs_graphics_shader_SchemaFields(), b$2, b$3, helperFns$proxy2)), lightForm, width$1, height$1, transform$2, "rgba16float", mips$2, clearColor$2);
    var slabAreaSize = ($m_Lsketches_rooms_columns_Columns$package$().e0 * $m_Lsketches_rooms_columns_Columns$package$().e1);
    var this$85 = $m_Lsketchlib_utils_room_Surfaces$package$();
    var x1$5 = (slabAreaSize + 0.0);
    var z1 = (slabAreaSize + 0.0);
    var w = (x1$5 - 0.0);
    var d = (z1 - 0.0);
    var slabForm = $p_Lsketches_rooms_columns_Columns$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$5, [$m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().aL($p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$85, 0.0, 0.0, w, z1, d, 0.0, z1), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$85, 0.0, 0.0, w, z1, d, 0.0, 0.0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$85, 0.0, 0.0, w, z1, d, x1$5, 0.0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$85, 0.0, 0.0, w, z1, d, x1$5, z1))]);
    var p$proxy10 = (slabAreaSize * $m_Lsketches_rooms_columns_Columns$package$().hU);
    var slabPx = $doubleToInt((+Math.ceil(p$proxy10)));
    $m_Lsketches_rooms_columns_Columns$package$().eN("slab area", slabPx, slabPx);
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var transform$proxy1 = (void 0);
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var format$proxy1 = (void 0);
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var mips$proxy1 = true;
    $m_Lsketchlib_utils_bake_TextureBaker$();
    var clearColor$proxy1 = (void 0);
    var $x_8 = $m_Lsketchlib_utils_bake_Bake$package$();
    var program$3 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    $p_Lsketchlib_utils_bake_TextureBaker$__buildVert__Ltrivalibs_graphics_shader_dsl_Program__V($m_Lsketchlib_utils_bake_TextureBaker$(), program$3);
    var ctx$2 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$2;
    try {
      ctx$2.u.d("worldPos");
      ctx$2.u.d("normal");
      var x2$3 = ctx$2.u.d("uv");
      var x3$2 = ctx$2.V.s("color");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var slabUv = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("slabUv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var fromJoint = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("fromJoint");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var joint = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("joint");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var tone = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("tone");
      var x0$9 = slabUv.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().kR(x2$3, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Lsketches_rooms_columns_Columns$package$().e1));
      var $x_7 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$();
      var $x_6 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gH(slabUv, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$());
      var $x_5 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$();
      var e$proxy5 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gH(slabUv, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$());
      var L$proxy13 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ne();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$7 = fromJoint.q($x_7.lj($x_6, $x_5, L$proxy13.Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(1.0)) + " - ") + e$proxy5.a) + ")"))));
      var x2$4 = joint.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ch($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c($m_Lsketches_rooms_columns_Columns$package$().hD), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().a8($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().eT($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().H(fromJoint), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(fromJoint)), $m_Lsketches_rooms_columns_Columns$package$().e0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c($m_Lsketches_rooms_columns_Columns$package$().fa), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(($m_Lsketches_rooms_columns_Columns$package$().fa + $m_Lsketches_rooms_columns_Columns$package$().hC)))));
      var e$proxy6 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().b0($m_Lsketches_rooms_columns_Columns$package$().mE($m_Lsketches_rooms_columns_Columns$package$().lJ(slabUv)), 0.5), $m_Lsketches_rooms_columns_Columns$package$().hV);
      var L$proxy15 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x3$3 = tone.q(L$proxy15.Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(1.0)) + " + ") + e$proxy6.a) + ")")));
      var value$proxy5 = $m_Ltrivalibs_graphics_math_gpu_vec4$().C($m_Ltrivalibs_graphics_math_gpu_vec3$().bF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().ad(joint, tone)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x4 = (((("  " + x3$2.p) + " = ") + value$proxy5.a) + ";");
      var array$4 = [x0$9, x1$7, x2$4, x3$3, x4];
      var out$2 = [];
      var i$6 = 0;
      while ((i$6 < (array$4.length | 0))) {
        var idx$2 = i$6;
        var p$2 = array$4[idx$2];
        if ((p$2.length > 0)) {
          out$2.push(p$2);
        }
        i$6 = ((1 + i$6) | 0);
      }
      var $x_4 = out$2.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$2;
    }
    program$3.P = $x_4;
    var array$5 = reg$2.A;
    var len$4 = (array$5.length | 0);
    var i$7 = 0;
    while ((i$7 < len$4)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$3, array$5[i$7]);
      i$7 = ((1 + i$7) | 0);
    }
    var b$5 = program$3.W;
    var b$6 = program$3.P;
    var helperFns$proxy3 = program$3.Y();
    var f$proxy29 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy30 = f$proxy29.b("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy31 = f$proxy30.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy32 = f$proxy31.b("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aJ;
    var f$proxy33 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy34 = f$proxy33.b("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy35 = f$proxy34.b("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy36 = f$proxy35.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
    var f$proxy37 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy37.b("model", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    var slabTex = $x_8.gu(new $c_Lsketchlib_utils_bake_TextureBaker(p$5, $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy32, vertBuiltinIn$2, f$proxy36, fragOut$2, f$proxy37, new $c_Ltrivalibs_graphics_shader_SchemaFields(), b$5, b$6, helperFns$proxy3)), slabForm, slabPx, slabPx, transform$proxy1, format$proxy1, mips$proxy1, clearColor$proxy1);
    var program$4 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$3 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$3 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$3 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$3;
    try {
      var AssignTarget_this = ctx$3.z.s("color");
      var value$proxy7 = ctx$3.B.d("color");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$11 = (((("  " + AssignTarget_this.p) + " = ") + value$proxy7.a) + ";");
      var AssignTarget_this$2 = ctx$3.z.s("grainPos");
      var value$proxy9 = ctx$3.B.d("grainPos");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$8 = (((("  " + AssignTarget_this$2.p) + " = ") + value$proxy9.a) + ";");
      var AssignTarget_this$3 = ctx$3.z.bD;
      var value$proxy11 = $m_Ltrivalibs_graphics_math_gpu_vec4$().S($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().l5($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gC($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().oR(ctx$3.B.d("position")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), ctx$3.ca.d("size")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$()), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2$5 = (((("  " + AssignTarget_this$3.p) + " = ") + value$proxy11.a) + ";");
      var array$6 = [x0$11, x1$8, x2$5];
      var out$3 = [];
      var i$8 = 0;
      while ((i$8 < (array$6.length | 0))) {
        var idx$3 = i$8;
        var p$4 = array$6[idx$3];
        if ((p$4.length > 0)) {
          out$3.push(p$4);
        }
        i$8 = ((1 + i$8) | 0);
      }
      var $x_9 = out$3.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$3;
    }
    program$4.W = $x_9;
    var array$7 = reg$3.A;
    var len$5 = (array$7.length | 0);
    var i$9 = 0;
    while ((i$9 < len$5)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$4, array$7[i$9]);
      i$9 = ((1 + i$9) | 0);
    }
    var ctx$2$1 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2$1 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2$1 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$2$1;
    try {
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var grain = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("grain");
      var x0$13 = grain.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().eP($m_Ltrivalibs_graphics_shader_lib_noise_Extended$().n2($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gq(ctx$2$1.u.d("grainPos"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Lsketches_rooms_columns_Columns$package$().hA), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "2")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(2.0), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(0.5), null, $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(0.66), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M(5.0))));
      var AssignTarget_this$1 = ctx$2$1.V.s("color");
      var $x_13 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
      var $x_12 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().m5($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().ce(ctx$2$1.u.d("color"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), 0.9), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), 0.07);
      var $x_11 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
      var e$proxy7 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y(grain, $m_Lsketches_rooms_columns_Columns$package$().hB);
      var L$proxy17 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var e$proxy8 = L$proxy17.Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(1.0)) + " - ") + e$proxy7.a) + ")"));
      var L$proxy19 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var value$proxy13 = $x_13.C($x_12, $x_11.gA(L$proxy19.Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G($m_Lsketches_rooms_columns_Columns$package$().hL)) + " * ") + e$proxy8.a) + ")"))));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$9 = (((("  " + AssignTarget_this$1.p) + " = ") + value$proxy13.a) + ";");
      var array$8 = [x0$13, x1$9];
      var out$4 = [];
      var i$10 = 0;
      while ((i$10 < (array$8.length | 0))) {
        var idx$4 = i$10;
        var p$6 = array$8[idx$4];
        if ((p$6.length > 0)) {
          out$4.push(p$6);
        }
        i$10 = ((1 + i$10) | 0);
      }
      var $x_10 = out$4.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$2$1;
    }
    program$4.P = $x_10;
    var array$9 = reg$2$1.A;
    var len$6 = (array$9.length | 0);
    var i$11 = 0;
    while ((i$11 < len$6)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$4, array$9[i$11]);
      i$11 = ((1 + i$11) | 0);
    }
    var b$7 = program$4.W;
    var b$8 = program$4.P;
    var helperFns$proxy4 = program$4.Y();
    var f$proxy38 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy39 = f$proxy38.b("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy40 = f$proxy39.b("color", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy41 = f$proxy40.b("grainPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var vertBuiltinIn$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aJ;
    var f$proxy42 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy43 = f$proxy42.b("color", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy44 = f$proxy43.b("grainPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
    var f$proxy45 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy45.b("size", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 1);
    var paintShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy41, vertBuiltinIn$3, f$proxy44, fragOut$3, f$proxy45, new $c_Ltrivalibs_graphics_shader_SchemaFields(), b$7, b$8, helperFns$proxy4);
    $m_Lsketches_rooms_columns_Pillars$package$();
    var pillarColors = new $c_Lsketches_rooms_columns_DriftingColors(new $c_Lsketches_rooms_columns_RoomPalette(), 4, 1, 3);
    var eyePos = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(p$5.j, 4);
    var canvasRes = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(p$5.j, 2);
    var program$5 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$4 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$4 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$4 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$4;
    try {
      var AssignTarget_this$4 = ctx$4.z.s("uv");
      var value$proxy15 = ctx$4.B.d("uv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$15 = (((("  " + AssignTarget_this$4.p) + " = ") + value$proxy15.a) + ";");
      var AssignTarget_this$2$1 = ctx$4.z.bD;
      var value$proxy17 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().bM(ctx$4.ca.d("vp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bH(), $m_Ltrivalibs_graphics_math_gpu_vec4$().C(ctx$4.B.d("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$());
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$10 = (((("  " + AssignTarget_this$2$1.p) + " = ") + value$proxy17.a) + ";");
      var array$10 = [x0$15, x1$10];
      var out$5 = [];
      var i$12 = 0;
      while ((i$12 < (array$10.length | 0))) {
        var idx$5 = i$12;
        var p$7 = array$10[idx$5];
        if ((p$7.length > 0)) {
          out$5.push(p$7);
        }
        i$12 = ((1 + i$12) | 0);
      }
      var $x_14 = out$5.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$4;
    }
    program$5.W = $x_14;
    var array$11 = reg$4.A;
    var len$7 = (array$11.length | 0);
    var i$13 = 0;
    while ((i$13 < len$7)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$5, array$11[i$13]);
      i$13 = ((1 + i$13) | 0);
    }
    var ctx$2$2 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2$2 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2$2 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$2$2;
    try {
      var AssignTarget_this$5 = ctx$2$2.V.s("color");
      var tex = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex");
      var uv = ctx$2$2.u.d("uv");
      var sampler$1 = ctx$2$2.r.d("samp");
      var value$proxy19 = $m_Ltrivalibs_graphics_math_gpu_expr$package$().S(tex, uv, sampler$1);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var $x_15 = (((("  " + AssignTarget_this$5.p) + " = ") + value$proxy19.a) + ";");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$2$2;
    }
    program$5.P = $x_15;
    var array$12 = reg$2$2.A;
    var len$8 = (array$12.length | 0);
    var i$14 = 0;
    while ((i$14 < len$8)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$5, array$12[i$14]);
      i$14 = ((1 + i$14) | 0);
    }
    var b$9 = program$5.W;
    var b$10 = program$5.P;
    var helperFns$proxy5 = program$5.Y();
    var f$proxy50 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy51 = f$proxy50.b("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy52 = f$proxy51.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy53 = f$proxy52.b("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$4 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aJ;
    var f$proxy54 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy55 = f$proxy54.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut$4 = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
    var f$proxy56 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy56.b("vp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    f$proxy56.b("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    var f$proxy57 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy57.b("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    var lightShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy53, vertBuiltinIn$4, f$proxy55, fragOut$4, f$proxy56, f$proxy57, b$9, b$10, helperFns$proxy5);
    var program$6 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$5 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$5 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$5 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$5;
    try {
      var AssignTarget_this$6 = ctx$5.z.s("uv");
      var value$proxy21 = ctx$5.B.d("uv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$18 = (((("  " + AssignTarget_this$6.p) + " = ") + value$proxy21.a) + ";");
      var AssignTarget_this$2$2 = ctx$5.z.s("worldPos");
      var value$proxy23 = ctx$5.B.d("position");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$11 = (((("  " + AssignTarget_this$2$2.p) + " = ") + value$proxy23.a) + ";");
      var AssignTarget_this$3$1 = ctx$5.z.s("edgeInfo");
      var value$proxy25 = ctx$5.B.d("edgeInfo");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2$6 = (((("  " + AssignTarget_this$3$1.p) + " = ") + value$proxy25.a) + ";");
      var AssignTarget_this$4$1 = ctx$5.z.s("tangent");
      var value$proxy27 = ctx$5.B.d("tangent");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x3$4 = (((("  " + AssignTarget_this$4$1.p) + " = ") + value$proxy27.a) + ";");
      var AssignTarget_this$5$1 = ctx$5.z.bD;
      var value$proxy29 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().bM(ctx$5.ca.d("vp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bH(), $m_Ltrivalibs_graphics_math_gpu_vec4$().C(ctx$5.B.d("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$());
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x4$1 = (((("  " + AssignTarget_this$5$1.p) + " = ") + value$proxy29.a) + ";");
      var array$13 = [x0$18, x1$11, x2$6, x3$4, x4$1];
      var out$6 = [];
      var i$15 = 0;
      while ((i$15 < (array$13.length | 0))) {
        var idx$6 = i$15;
        var p$8 = array$13[idx$6];
        if ((p$8.length > 0)) {
          out$6.push(p$8);
        }
        i$15 = ((1 + i$15) | 0);
      }
      var $x_16 = out$6.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$5;
    }
    program$6.W = $x_16;
    var array$14 = reg$5.A;
    var len$9 = (array$14.length | 0);
    var i$16 = 0;
    while ((i$16 < len$9)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$6, array$14[i$16]);
      i$16 = ((1 + i$16) | 0);
    }
    var ctx$2$3 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2$3 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2$3 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$2$3;
    try {
      var wp = ctx$2$3.u.d("worldPos");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var amb = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("amb");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var toEye = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("toEye");
      var tex$1 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex");
      var uv$1 = ctx$2$3.u.d("uv");
      var sampler$2 = ctx$2$3.r.d("samp");
      var x0$20 = amb.q($m_Ltrivalibs_graphics_math_gpu_expr$package$().S(tex$1, uv$1, sampler$2));
      var x1$12 = toEye.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().gP($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().eZ(ctx$2$3.r.d("eye"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), wp), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$()));
      var AssignTarget_this$7 = ctx$2$3.V.s("color");
      var value$proxy31 = $m_Ltrivalibs_graphics_math_gpu_vec4$().C($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().af($m_Lsketches_rooms_columns_Columns$package$().lN($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().lM(amb, $m_Lsketches_rooms_columns_Columns$package$().lL(wp, ctx$2$3.u.d("edgeInfo"), ctx$2$3.u.d("tangent"), toEye), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2$7 = (((("  " + AssignTarget_this$7.p) + " = ") + value$proxy31.a) + ";");
      var array$15 = [x0$20, x1$12, x2$7];
      var out$7 = [];
      var i$17 = 0;
      while ((i$17 < (array$15.length | 0))) {
        var idx$7 = i$17;
        var p$9 = array$15[idx$7];
        if ((p$9.length > 0)) {
          out$7.push(p$9);
        }
        i$17 = ((1 + i$17) | 0);
      }
      var $x_17 = out$7.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$2$3;
    }
    program$6.P = $x_17;
    var array$16 = reg$2$3.A;
    var len$10 = (array$16.length | 0);
    var i$18 = 0;
    while ((i$18 < len$10)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$6, array$16[i$18]);
      i$18 = ((1 + i$18) | 0);
    }
    var b$11 = program$6.W;
    var b$12 = program$6.P;
    var helperFns$proxy6 = program$6.Y();
    var f$proxy58 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy59 = f$proxy58.b("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy60 = f$proxy59.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy61 = f$proxy60.b("edgeInfo", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 0);
    var f$proxy62 = f$proxy61.b("tangent", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy63 = f$proxy62.b("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$5 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aJ;
    var f$proxy64 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy65 = f$proxy64.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy66 = f$proxy65.b("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy67 = f$proxy66.b("edgeInfo", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 0);
    var f$proxy68 = f$proxy67.b("tangent", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var fragOut$5 = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
    var f$proxy69 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy69.b("vp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    f$proxy69.b("eye", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 2);
    f$proxy69.b("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    var f$proxy70 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy70.b("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    var wallShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy63, vertBuiltinIn$5, f$proxy68, fragOut$5, f$proxy69, f$proxy70, b$11, b$12, helperFns$proxy6);
    var program$7 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$6 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$6 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$6 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$6;
    try {
      var AssignTarget_this$8 = ctx$6.z.s("uv");
      var value$proxy33 = ctx$6.B.d("uv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$22 = (((("  " + AssignTarget_this$8.p) + " = ") + value$proxy33.a) + ";");
      var AssignTarget_this$2$3 = ctx$6.z.s("worldPos");
      var value$proxy35 = ctx$6.B.d("position");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$13 = (((("  " + AssignTarget_this$2$3.p) + " = ") + value$proxy35.a) + ";");
      var AssignTarget_this$3$2 = ctx$6.z.s("edgeInfo");
      var value$proxy37 = ctx$6.B.d("edgeInfo");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2$8 = (((("  " + AssignTarget_this$3$2.p) + " = ") + value$proxy37.a) + ";");
      var AssignTarget_this$4$2 = ctx$6.z.s("tangent");
      var value$proxy39 = ctx$6.B.d("tangent");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x3$5 = (((("  " + AssignTarget_this$4$2.p) + " = ") + value$proxy39.a) + ";");
      var AssignTarget_this$5$2 = ctx$6.z.bD;
      var value$proxy41 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().bM(ctx$6.ca.d("vp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bH(), $m_Ltrivalibs_graphics_math_gpu_vec4$().C(ctx$6.B.d("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$());
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x4$2 = (((("  " + AssignTarget_this$5$2.p) + " = ") + value$proxy41.a) + ";");
      var array$17 = [x0$22, x1$13, x2$8, x3$5, x4$2];
      var out$8 = [];
      var i$19 = 0;
      while ((i$19 < (array$17.length | 0))) {
        var idx$8 = i$19;
        var p$10 = array$17[idx$8];
        if ((p$10.length > 0)) {
          out$8.push(p$10);
        }
        i$19 = ((1 + i$19) | 0);
      }
      var $x_18 = out$8.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$6;
    }
    program$7.W = $x_18;
    var array$18 = reg$6.A;
    var len$11 = (array$18.length | 0);
    var i$20 = 0;
    while ((i$20 < len$11)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$7, array$18[i$20]);
      i$20 = ((1 + i$20) | 0);
    }
    var ctx$2$4 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2$4 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2$4 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$2$4;
    try {
      var wp$1 = ctx$2$4.u.d("worldPos");
      var rect = ctx$2$4.r.d("paintRect");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var amb$1 = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("amb");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var toEye$1 = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("toEye");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var light = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("light");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var bayPos = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("bayPos");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var paintUv = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("paintUv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var paint = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("paintColor");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var tint = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("tint");
      var tex$2 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex");
      var uv$2 = ctx$2$4.u.d("uv");
      var sampler$3 = ctx$2$4.r.d("samp");
      var x0$24 = amb$1.q($m_Ltrivalibs_graphics_math_gpu_expr$package$().S(tex$2, uv$2, sampler$3));
      var x1$14 = toEye$1.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().gP($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().eZ(ctx$2$4.r.d("eye"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), wp$1), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$()));
      var x2$9 = light.q($m_Lsketches_rooms_columns_Columns$package$().lM(amb$1, $m_Lsketches_rooms_columns_Columns$package$().lL(wp$1, ctx$2$4.u.d("edgeInfo"), ctx$2$4.u.d("tangent"), toEye$1), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp$1)));
      var x3$6 = bayPos.q($m_Ltrivalibs_graphics_math_gpu_vec2$().C($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().H(ctx$2$4.u.d("edgeInfo")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp$1)));
      var x4$3 = tint.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().gM($m_Lsketches_rooms_columns_Columns$package$().lN($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp$1)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().l8($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp$1)), $m_Lsketches_rooms_columns_Columns$package$().nm(bayPos, ctx$2$4.r.d("frameRect"))));
      var x5 = paintUv.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gC($m_Ltrivalibs_graphics_math_gpu_vec2$().C($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().dE($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().H(bayPos), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().H(rect)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().dE($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().bN(rect), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().dE($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(bayPos), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().w(rect)))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ha(rect)));
      var $x_21 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$();
      var $x_20 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$();
      var tex$3 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "paint");
      var sampler$4 = ctx$2$4.r.d("samp");
      var x6 = paint.q($x_21.gN($x_20.gN($m_Ltrivalibs_graphics_math_gpu_expr$package$().S(tex$3, paintUv, sampler$4), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Lsketches_rooms_columns_Columns$package$().lg($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().H(paintUv))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Lsketches_rooms_columns_Columns$package$().lg($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(paintUv))));
      var AssignTarget_this$9 = ctx$2$4.V.s("color");
      var $x_26 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
      var $x_25 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_24 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_23 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().af(tint, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), light);
      var $x_22 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
      var e$proxy9 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().bN(paint);
      var L$proxy21 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var value$proxy43 = $x_26.C($x_25.gs($x_24.af($x_23, $x_22, L$proxy21.Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(1.0)) + " - ") + e$proxy9.a) + ")"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().af($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ck(paint), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), light)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x7 = (((("  " + AssignTarget_this$9.p) + " = ") + value$proxy43.a) + ";");
      var array$19 = [x0$24, x1$14, x2$9, x3$6, x4$3, x5, x6, x7];
      var out$9 = [];
      var i$21 = 0;
      while ((i$21 < (array$19.length | 0))) {
        var idx$9 = i$21;
        var p$11 = array$19[idx$9];
        if ((p$11.length > 0)) {
          out$9.push(p$11);
        }
        i$21 = ((1 + i$21) | 0);
      }
      var $x_19 = out$9.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$2$4;
    }
    program$7.P = $x_19;
    var array$20 = reg$2$4.A;
    var len$12 = (array$20.length | 0);
    var i$22 = 0;
    while ((i$22 < len$12)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$7, array$20[i$22]);
      i$22 = ((1 + i$22) | 0);
    }
    var b$13 = program$7.W;
    var b$14 = program$7.P;
    var helperFns$proxy7 = program$7.Y();
    var f$proxy71 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy72 = f$proxy71.b("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy73 = f$proxy72.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy74 = f$proxy73.b("edgeInfo", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 0);
    var f$proxy75 = f$proxy74.b("tangent", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy76 = f$proxy75.b("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$6 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aJ;
    var f$proxy77 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy78 = f$proxy77.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy79 = f$proxy78.b("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy80 = f$proxy79.b("edgeInfo", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 0);
    var f$proxy81 = f$proxy80.b("tangent", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var fragOut$6 = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
    var f$proxy82 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy82.b("vp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    f$proxy82.b("eye", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 2);
    f$proxy82.b("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    f$proxy82.b("paintRect", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 2);
    f$proxy82.b("frameRect", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 2);
    var f$proxy83 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy83.b("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    f$proxy83.b("paint", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    var bayShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy76, vertBuiltinIn$6, f$proxy81, fragOut$6, f$proxy82, f$proxy83, b$13, b$14, helperFns$proxy7);
    var program$8 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$7 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$7 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$7 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$7;
    try {
      var AssignTarget_this$10 = ctx$7.z.s("uv");
      var value$proxy45 = ctx$7.B.d("uv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$26 = (((("  " + AssignTarget_this$10.p) + " = ") + value$proxy45.a) + ";");
      var AssignTarget_this$2$4 = ctx$7.z.s("worldPos");
      var value$proxy47 = ctx$7.B.d("position");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$15 = (((("  " + AssignTarget_this$2$4.p) + " = ") + value$proxy47.a) + ";");
      var AssignTarget_this$3$3 = ctx$7.z.bD;
      var value$proxy49 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().bM(ctx$7.ca.d("vp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bH(), $m_Ltrivalibs_graphics_math_gpu_vec4$().C(ctx$7.B.d("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$());
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2$10 = (((("  " + AssignTarget_this$3$3.p) + " = ") + value$proxy49.a) + ";");
      var array$21 = [x0$26, x1$15, x2$10];
      var out$10 = [];
      var i$23 = 0;
      while ((i$23 < (array$21.length | 0))) {
        var idx$10 = i$23;
        var p$12 = array$21[idx$10];
        if ((p$12.length > 0)) {
          out$10.push(p$12);
        }
        i$23 = ((1 + i$23) | 0);
      }
      var $x_27 = out$10.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$7;
    }
    program$8.W = $x_27;
    var array$22 = reg$7.A;
    var len$13 = (array$22.length | 0);
    var i$24 = 0;
    while ((i$24 < len$13)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$8, array$22[i$24]);
      i$24 = ((1 + i$24) | 0);
    }
    var ctx$2$5 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2$5 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2$5 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$2$5;
    try {
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var amb$2 = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("amb");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var fromArris = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("fromArris");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var sideLift = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("sideLift");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var lit = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("lit");
      var tex$4 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex");
      var uv$3 = ctx$2$5.u.d("uv");
      var sampler$5 = ctx$2$5.r.d("samp");
      var x0$28 = amb$2.q($m_Ltrivalibs_graphics_math_gpu_expr$package$().S(tex$4, uv$3, sampler$5));
      var x1$16 = fromArris.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().eS($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().b0(atlas.ox(ctx$2$5.u.d("uv")), $m_Lsketches_rooms_columns_Columns$package$().o), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0)));
      var x2$11 = sideLift.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().gA($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().eJ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().b0($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(ctx$2$5.u.d("worldPos")), $m_Lsketches_rooms_columns_Columns$package$().a9), $m_Lsketches_rooms_columns_Columns$package$().cX)));
      var x3$7 = lit.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ch($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().w(amb$2), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().H(amb$2), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().a8(fromArris, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c((+$m_Lsketches_rooms_columns_Columns$package$().ba.aQ)))));
      var AssignTarget_this$11 = ctx$2$5.V.s("color");
      var $x_39 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
      var $x_38 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_37 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_36 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().gL($m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().cV($m_Lsketches_rooms_columns_Columns$package$().fh), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().ho, sideLift);
      var $x_35 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_34 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().kP($m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().cV($m_Lsketches_rooms_columns_Columns$package$().hs), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().fg);
      var e$proxy10 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().a8(fromArris, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c($m_Lsketches_rooms_columns_Columns$package$().hn));
      var L$proxy23 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var $x_33 = $x_37.gM($x_36, $x_35, $x_34, L$proxy23.Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(1.0)) + " - ") + e$proxy10.a) + ")")));
      var $x_32 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_31 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
      var $x_30 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
      var $x_29 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
      var L$proxy25 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var value$proxy51 = $x_39.C($x_38.af($x_33, $x_32, $x_31.aK(lit, $x_30.y($x_29.ad(L$proxy25.Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(1.0)) + " - ") + lit.a) + ")")), sideLift), $m_Lsketches_rooms_columns_Columns$package$().hp))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x4$4 = (((("  " + AssignTarget_this$11.p) + " = ") + value$proxy51.a) + ";");
      var array$23 = [x0$28, x1$16, x2$11, x3$7, x4$4];
      var out$11 = [];
      var i$25 = 0;
      while ((i$25 < (array$23.length | 0))) {
        var idx$11 = i$25;
        var p$13 = array$23[idx$11];
        if ((p$13.length > 0)) {
          out$11.push(p$13);
        }
        i$25 = ((1 + i$25) | 0);
      }
      var $x_28 = out$11.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$2$5;
    }
    program$8.P = $x_28;
    var array$24 = reg$2$5.A;
    var len$14 = (array$24.length | 0);
    var i$26 = 0;
    while ((i$26 < len$14)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$8, array$24[i$26]);
      i$26 = ((1 + i$26) | 0);
    }
    var b$16 = program$8.W;
    var b$17 = program$8.P;
    var helperFns$proxy8 = program$8.Y();
    var f$proxy84 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy85 = f$proxy84.b("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy86 = f$proxy85.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy87 = f$proxy86.b("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$7 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aJ;
    var f$proxy88 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy89 = f$proxy88.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy90 = f$proxy89.b("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var fragOut$7 = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
    var f$proxy91 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy91.b("vp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    f$proxy91.b("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    var f$proxy92 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy92.b("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    var balkShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy87, vertBuiltinIn$7, f$proxy90, fragOut$7, f$proxy91, f$proxy92, b$16, b$17, helperFns$proxy8);
    var program$9 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$8 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$8 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$8 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$8;
    try {
      var AssignTarget_this$12 = ctx$8.z.s("uv");
      var value$proxy53 = ctx$8.B.d("uv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$30 = (((("  " + AssignTarget_this$12.p) + " = ") + value$proxy53.a) + ";");
      var AssignTarget_this$2$5 = ctx$8.z.s("worldPos");
      var value$proxy55 = ctx$8.B.d("position");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$17 = (((("  " + AssignTarget_this$2$5.p) + " = ") + value$proxy55.a) + ";");
      var AssignTarget_this$3$4 = ctx$8.z.bD;
      var value$proxy57 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().bM(ctx$8.ca.d("vp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bH(), $m_Ltrivalibs_graphics_math_gpu_vec4$().C(ctx$8.B.d("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$());
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2$12 = (((("  " + AssignTarget_this$3$4.p) + " = ") + value$proxy57.a) + ";");
      var array$25 = [x0$30, x1$17, x2$12];
      var out$12 = [];
      var i$27 = 0;
      while ((i$27 < (array$25.length | 0))) {
        var idx$12 = i$27;
        var p$14 = array$25[idx$12];
        if ((p$14.length > 0)) {
          out$12.push(p$14);
        }
        i$27 = ((1 + i$27) | 0);
      }
      var $x_40 = out$12.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$8;
    }
    program$9.W = $x_40;
    var array$26 = reg$8.A;
    var len$15 = (array$26.length | 0);
    var i$28 = 0;
    while ((i$28 < len$15)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$9, array$26[i$28]);
      i$28 = ((1 + i$28) | 0);
    }
    var ctx$2$6 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2$6 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2$6 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$2$6;
    try {
      var wp$2 = ctx$2$6.u.d("worldPos");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var amb$3 = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("amb");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var dist = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("dist");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var base = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("base");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var refl = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("refl");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var reflMix = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("reflMix");
      var tex$5 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex");
      var uv$4 = ctx$2$6.u.d("uv");
      var sampler$6 = ctx$2$6.r.d("samp");
      var x0$32 = amb$3.q($m_Ltrivalibs_graphics_math_gpu_expr$package$().S(tex$5, uv$4, sampler$6));
      var x1$18 = dist.q($m_Lsketches_rooms_columns_Columns$package$().nq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f2(wp$2)));
      var $x_47 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_46 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_45 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_44 = $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().cV($m_Lsketches_rooms_columns_Columns$package$().hx);
      var $x_43 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_42 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$();
      var tex$6 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "slabTex");
      var uv$5 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f2(wp$2), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), ($m_Lsketches_rooms_columns_Columns$package$().e0 * $m_Lsketches_rooms_columns_Columns$package$().e1));
      var sampler$7 = ctx$2$6.r.d("tileSamp");
      var x2$13 = base.q($x_47.af($x_46.af($x_45.af($x_44, $x_43, $x_42.H($m_Ltrivalibs_graphics_math_gpu_expr$package$().S(tex$6, uv$5, sampler$7))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ch($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().w(amb$3), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().H(amb$3), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().a8(dist, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c((+$m_Lsketches_rooms_columns_Columns$package$().ba.an))))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), ($m_Lsketches_rooms_columns_Columns$package$(), $m_Lsketchlib_shaders_room_Grime$package$().lc(dist, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().l6($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cl(amb$3)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().bN(amb$3), $m_Lsketches_rooms_columns_Columns$package$().f9, $m_Lsketches_rooms_columns_Columns$package$().f7, $m_Lsketches_rooms_columns_Columns$package$().f6, $m_Lsketches_rooms_columns_Columns$package$().f8))));
      var tex$7 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "reflTex");
      var uv$6 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gC($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bL(ctx$2$6.cL), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), ctx$2$6.r.d("res"));
      var sampler$8 = ctx$2$6.r.d("samp");
      var x3$8 = refl.q($m_Ltrivalibs_graphics_math_gpu_expr$package$().S(tex$7, uv$6, sampler$8));
      var $x_48 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
      var e$proxy11 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().bN(refl), 0.4);
      var L$proxy27 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x4$5 = reflMix.q($x_48.y(L$proxy27.Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(1.0)) + " - ") + e$proxy11.a) + ")")), $m_Lsketches_rooms_columns_Columns$package$().hT));
      var AssignTarget_this$13 = ctx$2$6.V.s("color");
      var $x_52 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
      var $x_51 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_50 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_49 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
      var L$proxy29 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var value$proxy59 = $x_52.C($x_51.gs($x_50.af(base, $x_49, L$proxy29.Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(1.0)) + " - ") + reflMix.a) + ")"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().af($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ck(refl), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), reflMix)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x5$1 = (((("  " + AssignTarget_this$13.p) + " = ") + value$proxy59.a) + ";");
      var array$27 = [x0$32, x1$18, x2$13, x3$8, x4$5, x5$1];
      var out$13 = [];
      var i$29 = 0;
      while ((i$29 < (array$27.length | 0))) {
        var idx$13 = i$29;
        var p$15 = array$27[idx$13];
        if ((p$15.length > 0)) {
          out$13.push(p$15);
        }
        i$29 = ((1 + i$29) | 0);
      }
      var $x_41 = out$13.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$2$6;
    }
    program$9.P = $x_41;
    var array$28 = reg$2$6.A;
    var len$16 = (array$28.length | 0);
    var i$30 = 0;
    while ((i$30 < len$16)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$9, array$28[i$30]);
      i$30 = ((1 + i$30) | 0);
    }
    var b$19 = program$9.W;
    var b$20 = program$9.P;
    var helperFns$proxy9 = program$9.Y();
    var f$proxy93 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy94 = f$proxy93.b("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy95 = f$proxy94.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy96 = f$proxy95.b("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$8 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aJ;
    var f$proxy97 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy98 = f$proxy97.b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy99 = f$proxy98.b("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var fragOut$8 = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
    var f$proxy100 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy100.b("vp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    f$proxy100.b("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    f$proxy100.b("tileSamp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    f$proxy100.b("res", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 2);
    var f$proxy101 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy101.b("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    f$proxy101.b("slabTex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    f$proxy101.b("reflTex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    var floorShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy96, vertBuiltinIn$8, f$proxy99, fragOut$8, f$proxy100, f$proxy101, b$19, b$20, helperFns$proxy9);
    var Bindable_this = $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape(p$5, lightForm, lightShade, "none", (void 0));
    var e1$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    var e2$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", lightTex);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 1, e1$proxy2.n);
    $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e2$proxy1.n, 0, (-1), false));
    var Bindable_this$12 = $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape(p$5, balkForm, balkShade, "none", (void 0));
    var e1$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    var e2$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", balkTex);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$12, 1, e1$proxy3.n);
    $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$12, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e2$proxy2.n, 0, (-1), false));
    var aboveGround = [Bindable_this, Bindable_this$12];
    var end = (wallStrips.length | 0);
    var isEmpty = (end <= 0);
    var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
    if ((!isEmpty)) {
      var i$31 = 0;
      while (true) {
        var x0$34 = i$31;
        var strip = wallStrips[x0$34];
        var size = $m_Lsketches_rooms_columns_Columns$package$().f0($m_Lsketches_rooms_columns_Columns$package$().h2(strip), $m_Lsketches_rooms_columns_Columns$package$().a9, $m_Lsketches_rooms_columns_Columns$package$().bP);
        $m_Lsketches_rooms_columns_Columns$package$();
        var f = ((pos$3, uv$3$1, f$3, fromLeft$3) => {
          var fromLeft$2 = (+fromLeft$3);
          return $m_Lsketches_rooms_columns_Columns$package$().mq(pos$3, uv$3$1, f$3, fromLeft$2);
        });
        var total = $m_Lsketches_rooms_columns_Columns$package$().h2(strip);
        var quads = [];
        var elem = 0.0;
        elem = 0.0;
        var len$17 = (strip.length | 0);
        var i$32 = 0;
        while ((i$32 < len$17)) {
          var x0$35 = strip[i$32];
          var w$1 = x0$35.ax;
          var x$1 = 0.0;
          var y$1 = 0.0;
          var z$1 = 0.0;
          x$1 = 0.0;
          y$1 = 1.0;
          z$1 = 0.0;
          var other = w$1.da;
          var x$3 = ((y$1 * other.i) - (z$1 * other.l));
          var y$2 = ((z$1 * other.k) - (x$1 * other.i));
          var z$2 = ((x$1 * other.l) - (y$1 * other.k));
          var x$4 = 0.0;
          var y$3 = 0.0;
          var z$3 = 0.0;
          x$4 = x$3;
          y$3 = y$2;
          z$3 = z$2;
          var u0 = elem;
          var $x_56 = $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$();
          var up = (0.5 * w$1.aS);
          var v$7 = w$1.aR;
          var scalar = (0.0 - (0.5 * w$1.I));
          var x$5 = (x$4 * scalar);
          var y$4 = (y$3 * scalar);
          var z$4 = (z$3 * scalar);
          var x$6 = 0.0;
          var y$5 = 0.0;
          var z$5 = 0.0;
          x$6 = x$5;
          y$5 = y$4;
          z$5 = z$4;
          var x$7 = (v$7.k + x$6);
          var y$6 = (v$7.l + y$5);
          var z$6 = (v$7.i + z$5);
          var x$8 = 0.0;
          var y$7 = 0.0;
          var z$7 = 0.0;
          x$8 = x$7;
          y$7 = y$6;
          z$7 = z$6;
          var x$9 = 0.0;
          var y$8 = 0.0;
          var z$8 = 0.0;
          x$9 = 0.0;
          y$8 = 1.0;
          z$8 = 0.0;
          var x$10 = (x$9 * up);
          var y$9 = (y$8 * up);
          var z$9 = (z$8 * up);
          var x$11 = 0.0;
          var y$10 = 0.0;
          var z$10 = 0.0;
          x$11 = x$10;
          y$10 = y$9;
          z$10 = z$9;
          var pos = new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$8 + x$11), (y$7 + y$10), (z$7 + z$10));
          var uv$7 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0 + 0.0) / total), 0.0);
          var $x_55 = f(pos, uv$7, x0$35, 0.0);
          var up$1 = (0.5 * (-w$1.aS));
          var v$8 = w$1.aR;
          var scalar$1 = (0.0 - (0.5 * w$1.I));
          var x$14 = (x$4 * scalar$1);
          var y$12 = (y$3 * scalar$1);
          var z$12 = (z$3 * scalar$1);
          var x$15 = 0.0;
          var y$13 = 0.0;
          var z$13 = 0.0;
          x$15 = x$14;
          y$13 = y$12;
          z$13 = z$12;
          var x$16 = (v$8.k + x$15);
          var y$14 = (v$8.l + y$13);
          var z$14 = (v$8.i + z$13);
          var x$17 = 0.0;
          var y$15 = 0.0;
          var z$15 = 0.0;
          x$17 = x$16;
          y$15 = y$14;
          z$15 = z$14;
          var x$18 = 0.0;
          var y$16 = 0.0;
          var z$16 = 0.0;
          x$18 = 0.0;
          y$16 = 1.0;
          z$16 = 0.0;
          var x$19 = (x$18 * up$1);
          var y$17 = (y$16 * up$1);
          var z$17 = (z$16 * up$1);
          var x$20 = 0.0;
          var y$18 = 0.0;
          var z$18 = 0.0;
          x$20 = x$19;
          y$18 = y$17;
          z$18 = z$17;
          var pos$2 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$17 + x$20), (y$15 + y$18), (z$15 + z$18));
          var uv$8 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0 + 0.0) / total), 1.0);
          var $x_54 = f(pos$2, uv$8, x0$35, 0.0);
          var fromLeft = w$1.I;
          var up$2 = (0.5 * (-w$1.aS));
          var v$9 = w$1.aR;
          var scalar$2 = (fromLeft - (0.5 * w$1.I));
          var x$23 = (x$4 * scalar$2);
          var y$20 = (y$3 * scalar$2);
          var z$20 = (z$3 * scalar$2);
          var x$24 = 0.0;
          var y$21 = 0.0;
          var z$21 = 0.0;
          x$24 = x$23;
          y$21 = y$20;
          z$21 = z$20;
          var x$25 = (v$9.k + x$24);
          var y$22 = (v$9.l + y$21);
          var z$22 = (v$9.i + z$21);
          var x$26 = 0.0;
          var y$23 = 0.0;
          var z$23 = 0.0;
          x$26 = x$25;
          y$23 = y$22;
          z$23 = z$22;
          var x$27 = 0.0;
          var y$24 = 0.0;
          var z$24 = 0.0;
          x$27 = 0.0;
          y$24 = 1.0;
          z$24 = 0.0;
          var x$28 = (x$27 * up$2);
          var y$25 = (y$24 * up$2);
          var z$25 = (z$24 * up$2);
          var x$29 = 0.0;
          var y$26 = 0.0;
          var z$26 = 0.0;
          x$29 = x$28;
          y$26 = y$25;
          z$26 = z$25;
          var pos$4 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$26 + x$29), (y$23 + y$26), (z$23 + z$26));
          var uv$9 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0 + fromLeft) / total), 1.0);
          var $x_53 = f(pos$4, uv$9, x0$35, fromLeft);
          var fromLeft$1 = w$1.I;
          var up$3 = (0.5 * w$1.aS);
          var v$10 = w$1.aR;
          var scalar$3 = (fromLeft$1 - (0.5 * w$1.I));
          var x$32 = (x$4 * scalar$3);
          var y$28 = (y$3 * scalar$3);
          var z$28 = (z$3 * scalar$3);
          var x$33 = 0.0;
          var y$29 = 0.0;
          var z$29 = 0.0;
          x$33 = x$32;
          y$29 = y$28;
          z$29 = z$28;
          var x$34 = (v$10.k + x$33);
          var y$30 = (v$10.l + y$29);
          var z$30 = (v$10.i + z$29);
          var x$35 = 0.0;
          var y$31 = 0.0;
          var z$31 = 0.0;
          x$35 = x$34;
          y$31 = y$30;
          z$31 = z$30;
          var x$36 = 0.0;
          var y$32 = 0.0;
          var z$32 = 0.0;
          x$36 = 0.0;
          y$32 = 1.0;
          z$32 = 0.0;
          var x$37 = (x$36 * up$3);
          var y$33 = (y$32 * up$3);
          var z$33 = (z$32 * up$3);
          var x$38 = 0.0;
          var y$34 = 0.0;
          var z$34 = 0.0;
          x$38 = x$37;
          y$34 = y$33;
          z$34 = z$33;
          var pos$5 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$35 + x$38), (y$31 + y$34), (z$31 + z$34));
          var uv$10 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0 + fromLeft$1) / total), 0.0);
          quads.push($x_56.aL($x_55, $x_54, $x_53, f(pos$5, uv$10, x0$35, fromLeft$1)));
          elem = (elem + w$1.I);
          i$32 = ((1 + i$32) | 0);
        }
        var tex$8 = $p_Lsketches_rooms_columns_Columns$package$__bakeAmbience$1__T4__Lsketchlib_utils_bake_TextureBaker__T__Ltrivalibs_graphics_painter_Form__I__I__Ltrivalibs_graphics_painter_Panel(this, ambienceClear, ambienceBaker, ("wall strip " + x0$34), $p_Lsketches_rooms_columns_Columns$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$5, quads), (size.R() | 0), (size.X() | 0));
        $m_Lsketches_rooms_columns_Columns$package$();
        var f$1 = ((pos$3$1, uv$3$2, f$3$1, fromLeft$3$1) => {
          var fromLeft$2$1 = (+fromLeft$3$1);
          return $m_Lsketches_rooms_columns_Columns$package$().oe(pos$3$1, uv$3$2, f$3$1, fromLeft$2$1);
        });
        var total$1 = $m_Lsketches_rooms_columns_Columns$package$().h2(strip);
        var quads$1 = [];
        var elem$1 = 0.0;
        elem$1 = 0.0;
        var len$18 = (strip.length | 0);
        var i$33 = 0;
        while ((i$33 < len$18)) {
          var x0$36 = strip[i$33];
          var w$2 = x0$36.ax;
          var x$41 = 0.0;
          var y$36 = 0.0;
          var z$36 = 0.0;
          x$41 = 0.0;
          y$36 = 1.0;
          z$36 = 0.0;
          var other$1 = w$2.da;
          var x$42 = ((y$36 * other$1.i) - (z$36 * other$1.l));
          var y$37 = ((z$36 * other$1.k) - (x$41 * other$1.i));
          var z$37 = ((x$41 * other$1.l) - (y$36 * other$1.k));
          var x$43 = 0.0;
          var y$38 = 0.0;
          var z$38 = 0.0;
          x$43 = x$42;
          y$38 = y$37;
          z$38 = z$37;
          var u0$1 = elem$1;
          var $x_60 = $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$();
          var up$4 = (0.5 * w$2.aS);
          var v$11 = w$2.aR;
          var scalar$4 = (0.0 - (0.5 * w$2.I));
          var x$44 = (x$43 * scalar$4);
          var y$39 = (y$38 * scalar$4);
          var z$39 = (z$38 * scalar$4);
          var x$45 = 0.0;
          var y$40 = 0.0;
          var z$40 = 0.0;
          x$45 = x$44;
          y$40 = y$39;
          z$40 = z$39;
          var x$46 = (v$11.k + x$45);
          var y$41 = (v$11.l + y$40);
          var z$41 = (v$11.i + z$40);
          var x$47 = 0.0;
          var y$42 = 0.0;
          var z$42 = 0.0;
          x$47 = x$46;
          y$42 = y$41;
          z$42 = z$41;
          var x$48 = 0.0;
          var y$43 = 0.0;
          var z$43 = 0.0;
          x$48 = 0.0;
          y$43 = 1.0;
          z$43 = 0.0;
          var x$49 = (x$48 * up$4);
          var y$44 = (y$43 * up$4);
          var z$44 = (z$43 * up$4);
          var x$50 = 0.0;
          var y$45 = 0.0;
          var z$45 = 0.0;
          x$50 = x$49;
          y$45 = y$44;
          z$45 = z$44;
          var pos$6 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$47 + x$50), (y$42 + y$45), (z$42 + z$45));
          var uv$11 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0$1 + 0.0) / total$1), 0.0);
          var $x_59 = f$1(pos$6, uv$11, x0$36, 0.0);
          var up$5 = (0.5 * (-w$2.aS));
          var v$12 = w$2.aR;
          var scalar$5 = (0.0 - (0.5 * w$2.I));
          var x$53 = (x$43 * scalar$5);
          var y$47 = (y$38 * scalar$5);
          var z$47 = (z$38 * scalar$5);
          var x$54 = 0.0;
          var y$48 = 0.0;
          var z$48 = 0.0;
          x$54 = x$53;
          y$48 = y$47;
          z$48 = z$47;
          var x$55 = (v$12.k + x$54);
          var y$49 = (v$12.l + y$48);
          var z$49 = (v$12.i + z$48);
          var x$56 = 0.0;
          var y$50 = 0.0;
          var z$50 = 0.0;
          x$56 = x$55;
          y$50 = y$49;
          z$50 = z$49;
          var x$57 = 0.0;
          var y$51 = 0.0;
          var z$51 = 0.0;
          x$57 = 0.0;
          y$51 = 1.0;
          z$51 = 0.0;
          var x$58 = (x$57 * up$5);
          var y$52 = (y$51 * up$5);
          var z$52 = (z$51 * up$5);
          var x$59 = 0.0;
          var y$53 = 0.0;
          var z$53 = 0.0;
          x$59 = x$58;
          y$53 = y$52;
          z$53 = z$52;
          var pos$7 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$56 + x$59), (y$50 + y$53), (z$50 + z$53));
          var uv$12 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0$1 + 0.0) / total$1), 1.0);
          var $x_58 = f$1(pos$7, uv$12, x0$36, 0.0);
          var fromLeft$4 = w$2.I;
          var up$6 = (0.5 * (-w$2.aS));
          var v$13 = w$2.aR;
          var scalar$6 = (fromLeft$4 - (0.5 * w$2.I));
          var x$62 = (x$43 * scalar$6);
          var y$55 = (y$38 * scalar$6);
          var z$55 = (z$38 * scalar$6);
          var x$63 = 0.0;
          var y$56 = 0.0;
          var z$56 = 0.0;
          x$63 = x$62;
          y$56 = y$55;
          z$56 = z$55;
          var x$64 = (v$13.k + x$63);
          var y$57 = (v$13.l + y$56);
          var z$57 = (v$13.i + z$56);
          var x$65 = 0.0;
          var y$58 = 0.0;
          var z$58 = 0.0;
          x$65 = x$64;
          y$58 = y$57;
          z$58 = z$57;
          var x$66 = 0.0;
          var y$59 = 0.0;
          var z$59 = 0.0;
          x$66 = 0.0;
          y$59 = 1.0;
          z$59 = 0.0;
          var x$67 = (x$66 * up$6);
          var y$60 = (y$59 * up$6);
          var z$60 = (z$59 * up$6);
          var x$68 = 0.0;
          var y$61 = 0.0;
          var z$61 = 0.0;
          x$68 = x$67;
          y$61 = y$60;
          z$61 = z$60;
          var pos$8 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$65 + x$68), (y$58 + y$61), (z$58 + z$61));
          var uv$13 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0$1 + fromLeft$4) / total$1), 1.0);
          var $x_57 = f$1(pos$8, uv$13, x0$36, fromLeft$4);
          var fromLeft$5 = w$2.I;
          var up$7 = (0.5 * w$2.aS);
          var v$14 = w$2.aR;
          var scalar$7 = (fromLeft$5 - (0.5 * w$2.I));
          var x$71 = (x$43 * scalar$7);
          var y$63 = (y$38 * scalar$7);
          var z$63 = (z$38 * scalar$7);
          var x$72 = 0.0;
          var y$64 = 0.0;
          var z$64 = 0.0;
          x$72 = x$71;
          y$64 = y$63;
          z$64 = z$63;
          var x$73 = (v$14.k + x$72);
          var y$65 = (v$14.l + y$64);
          var z$65 = (v$14.i + z$64);
          var x$74 = 0.0;
          var y$66 = 0.0;
          var z$66 = 0.0;
          x$74 = x$73;
          y$66 = y$65;
          z$66 = z$65;
          var x$75 = 0.0;
          var y$67 = 0.0;
          var z$67 = 0.0;
          x$75 = 0.0;
          y$67 = 1.0;
          z$67 = 0.0;
          var x$76 = (x$75 * up$7);
          var y$68 = (y$67 * up$7);
          var z$68 = (z$67 * up$7);
          var x$77 = 0.0;
          var y$69 = 0.0;
          var z$69 = 0.0;
          x$77 = x$76;
          y$69 = y$68;
          z$69 = z$68;
          var pos$9 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((x$74 + x$77), (y$66 + y$69), (z$66 + z$69));
          var uv$14 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0$1 + fromLeft$5) / total$1), 0.0);
          quads$1.push($x_60.aL($x_59, $x_58, $x_57, f$1(pos$9, uv$14, x0$36, fromLeft$5)));
          elem$1 = (elem$1 + w$2.I);
          i$33 = ((1 + i$33) | 0);
        }
        var plainQuads = [];
        var end$1 = (strip.length | 0);
        var isEmpty$1 = (end$1 <= 0);
        var scala$collection$immutable$Range$$lastElement$1 = ((end$1 - 1) | 0);
        if ((!isEmpty$1)) {
          var i$34 = 0;
          while (true) {
            var x0$37 = i$34;
            var face = strip[x0$37];
            if ($p_Lsketches_rooms_columns_Columns$package$__isBay$1__Lsketches_rooms_columns_Face__Z(this, face)) {
              var painting = $p_Lsketches_rooms_columns_Columns$package$__paintBay$1__Lsketches_rooms_columns_PillarColorStrategy__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_painter_Shade__Lsketchlib_utils_room_Wall__T3(this, pillarColors, p$5, paintShade, face.ax);
              var form$proxy1 = $p_Lsketches_rooms_columns_Columns$package$__wallForm$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$5, [quads$1[x0$37]]);
              var Bindable_this$1 = $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape(p$5, form$proxy1, bayShade, "none", (void 0));
              var e1$proxy4 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
              var e2$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("eye", eyePos);
              var e3$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("paintRect", painting.bO);
              var e4$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("frameRect", painting.cm);
              $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$1, 2, e1$proxy4.n);
              $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$1, 1, e2$proxy3.n);
              var \u03b4scrutinee481 = e3$proxy1.n;
              var existing = (((Bindable_this$1.bA.length | 0) > 3) ? Bindable_this$1.bA[3] : null);
              var device$proxy2 = Bindable_this$1.eB.j;
              if ((existing !== null)) {
                var a$3 = existing.t;
                a$3[0] = \u03b4scrutinee481.aU;
                a$3[1] = \u03b4scrutinee481.aE;
                a$3[2] = \u03b4scrutinee481.aF;
                a$3[3] = \u03b4scrutinee481.aD;
                existing.v();
                var $x_62 = existing;
              } else {
                var b$21 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(device$proxy2, 4);
                var a$4 = b$21.t;
                a$4[0] = \u03b4scrutinee481.aU;
                a$4[1] = \u03b4scrutinee481.aE;
                a$4[2] = \u03b4scrutinee481.aF;
                a$4[3] = \u03b4scrutinee481.aD;
                b$21.v();
                var $x_62 = b$21;
              }
              $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$1, 3, $x_62);
              var \u03b4scrutinee495 = e4$proxy1.n;
              var existing$2 = (((Bindable_this$1.bA.length | 0) > 4) ? Bindable_this$1.bA[4] : null);
              var device$proxy3 = Bindable_this$1.eB.j;
              if ((existing$2 !== null)) {
                var a$5 = existing$2.t;
                a$5[0] = \u03b4scrutinee495.aU;
                a$5[1] = \u03b4scrutinee495.aE;
                a$5[2] = \u03b4scrutinee495.aF;
                a$5[3] = \u03b4scrutinee495.aD;
                existing$2.v();
                var $x_63 = existing$2;
              } else {
                var b$2$1 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(device$proxy3, 4);
                var a$6 = b$2$1.t;
                a$6[0] = \u03b4scrutinee495.aU;
                a$6[1] = \u03b4scrutinee495.aE;
                a$6[2] = \u03b4scrutinee495.aF;
                a$6[3] = \u03b4scrutinee495.aD;
                b$2$1.v();
                var $x_63 = b$2$1;
              }
              $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$1, 4, $x_63);
              var e1$proxy5 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", tex$8);
              var e2$proxy4 = new $c_Ltrivalibs_graphics_painter_BindPair("paint", painting.av);
              $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$1, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e1$proxy5.n, 0, (-1), false));
              $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$1, 1, new $c_Ltrivalibs_graphics_painter_PanelBinding(e2$proxy4.n, 0, (-1), false));
              var $x_61 = aboveGround.push(Bindable_this$1);
            } else {
              (plainQuads.push(quads$1[x0$37]) | 0);
            }
            if ((i$34 === scala$collection$immutable$Range$$lastElement$1)) {
              break;
            }
            i$34 = ((1 + i$34) | 0);
          }
        }
        if (((plainQuads.length | 0) > 0)) {
          var form$proxy2 = $p_Lsketches_rooms_columns_Columns$package$__wallForm$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$5, plainQuads);
          var Bindable_this$2 = $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape(p$5, form$proxy2, wallShade, "none", (void 0));
          var e1$proxy6 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
          var e2$proxy5 = new $c_Ltrivalibs_graphics_painter_BindPair("eye", eyePos);
          var e3$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", tex$8);
          $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$2, 2, e1$proxy6.n);
          $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$2, 1, e2$proxy5.n);
          $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$2, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e3$proxy2.n, 0, (-1), false));
          aboveGround.push(Bindable_this$2);
        }
        if ((i$31 === scala$collection$immutable$Range$$lastElement)) {
          break;
        }
        i$31 = ((1 + i$31) | 0);
      }
    }
    var clearColor$4 = new $c_Ltrivalibs_graphics_math_cpu_Vec4(0.9, 0.9, 0.9, 0.0);
    var mirror$1 = $m_Ltrivalibs_graphics_geometry_Plane$().iD;
    var mirror = $m_Lsketchlib_utils_mirror_GaussianMirrorReflection$().mn(p$5, cam, aboveGround, "vp", $m_Lsketches_rooms_columns_Columns$package$().cq, mirror$1, 7.0, 3.0, 0.0, 0.6, 0.5, 3.0, clearColor$4);
    var sceneShapes = [];
    var len$19 = (aboveGround.length | 0);
    var i$35 = 0;
    while ((i$35 < len$19)) {
      var x0$38 = aboveGround[i$35];
      (sceneShapes.push(x0$38) | 0);
      i$35 = ((1 + i$35) | 0);
    }
    var floorW = ((+bounds.aP) - (+bounds.an));
    var floorD = ((+bounds.aQ) - (+bounds.aw));
    var p$proxy12 = ((floorW * $m_Lsketches_rooms_columns_Columns$package$().bP) / $m_Lsketches_rooms_columns_Columns$package$().bT);
    var piecesX = $doubleToInt((+Math.ceil(p$proxy12)));
    var p$proxy13 = ((floorD * $m_Lsketches_rooms_columns_Columns$package$().bP) / $m_Lsketches_rooms_columns_Columns$package$().bT);
    var piecesZ = $doubleToInt((+Math.ceil(p$proxy13)));
    var isEmpty$2 = (piecesX <= 0);
    var scala$collection$immutable$Range$$lastElement$2 = ((piecesX - 1) | 0);
    if ((!isEmpty$2)) {
      var i$36 = 0;
      while (true) {
        var x0$39 = i$36;
        var isEmpty$3 = (piecesZ <= 0);
        var scala$collection$immutable$Range$$lastElement$3 = ((piecesZ - 1) | 0);
        if ((!isEmpty$3)) {
          var i$37 = 0;
          while (true) {
            var x0$40 = i$37;
            var _1 = ((+bounds.an) + ((floorW * x0$39) / piecesX));
            var _2 = ((+bounds.aw) + ((floorD * x0$40) / piecesZ));
            var _3 = ((+bounds.an) + ((floorW * ((1 + x0$39) | 0)) / piecesX));
            var _4 = ((+bounds.aw) + ((floorD * ((1 + x0$40) | 0)) / piecesZ));
            var this$776 = $m_Lsketchlib_utils_room_Surfaces$package$();
            var x0$41 = (_1 - 0.0);
            var x1$19 = (_3 + 0.0);
            var z0 = (_2 - 0.0);
            var z1$1 = (_4 + 0.0);
            var w$3 = (x1$19 - x0$41);
            var d$1 = (z1$1 - z0);
            var pieceForm = $p_Lsketches_rooms_columns_Columns$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$5, [$m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().aL($p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$776, 0.0, x0$41, w$3, z1$1, d$1, x0$41, z1$1), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$776, 0.0, x0$41, w$3, z1$1, d$1, x0$41, z0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$776, 0.0, x0$41, w$3, z1$1, d$1, x1$19, z0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$776, 0.0, x0$41, w$3, z1$1, d$1, x1$19, z1$1))]);
            var size$1 = $m_Lsketches_rooms_columns_Columns$package$().f0((floorW / piecesX), (floorD / piecesZ), $m_Lsketches_rooms_columns_Columns$package$().bP);
            var tex$9 = $p_Lsketches_rooms_columns_Columns$package$__bakeAmbience$1__T4__Lsketchlib_utils_bake_TextureBaker__T__Ltrivalibs_graphics_painter_Form__I__I__Ltrivalibs_graphics_painter_Panel(this, ambienceClear, ambienceBaker, ((("floor " + x0$39) + ",") + x0$40), pieceForm, (size$1.R() | 0), (size$1.X() | 0));
            var Bindable_this$3 = $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape(p$5, pieceForm, floorShade, "front", (void 0));
            var e1$proxy7 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
            var e2$proxy6 = new $c_Ltrivalibs_graphics_painter_BindPair("tileSamp", tileSampler);
            var e3$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", tex$9);
            var e4$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("slabTex", slabTex);
            var e5$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("reflTex", mirror.io);
            var e6$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("res", canvasRes);
            $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$3, 1, e1$proxy7.n);
            $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$3, 2, e2$proxy6.n);
            $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$3, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e3$proxy3.n, 0, (-1), false));
            $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$3, 1, new $c_Ltrivalibs_graphics_painter_PanelBinding(e4$proxy2.n, 0, (-1), false));
            $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$3, 2, new $c_Ltrivalibs_graphics_painter_PanelBinding(e5$proxy1.n, 0, (-1), false));
            $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$3, 3, e6$proxy1.n);
            var $x_64 = sceneShapes.push(Bindable_this$3);
            if ((i$37 === scala$collection$immutable$Range$$lastElement$3)) {
              break;
            }
            i$37 = ((1 + i$37) | 0);
          }
        }
        if ((i$36 === scala$collection$immutable$Range$$lastElement$2)) {
          break;
        }
        i$36 = ((1 + i$36) | 0);
      }
    }
    var sceneVp = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(p$5.j, 16);
    var clearColor$5 = $m_Ltrivalibs_graphics_math_cpu_Vec4$().h7().c(new $c_T4(0.9, 0.95, 0.99, 1.0));
    var Panel_this = p$5.bK((void 0), (void 0), clearColor$5, true, true, (void 0), (void 0), (void 0), (void 0), (void 0), sceneShapes, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
    var e1$proxy8 = new $c_Ltrivalibs_graphics_painter_BindPair("vp", sceneVp);
    var \u03b4scrutinee637 = e1$proxy8.n;
    Panel_this.lw("vp", \u03b4scrutinee637);
    var bloom = $m_Lsketchlib_utils_bloom_Bloom$().mm(p$5, Panel_this, $m_Lsketches_rooms_columns_Columns$package$().hr, 1.0, 3.0, 5, 0.9, 1.5, (void 0));
    var input = $m_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$().nn(p$5.mD(), true, 400.0, 5.0, true, (void 0), 90.0, 50.0);
    var controller = new $c_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController(cam, input, 2.0, $m_Lsketches_rooms_columns_Columns$package$().hY, true);
    p$5.nJ(new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((v1$2, v2$2) => {
      var w$4 = (+v1$2);
      var h = (+v2$2);
      var aspect$2 = (w$4 / h);
      var fov$1 = cam.aX;
      var near$1 = cam.cJ;
      var far$1 = cam.cI;
      var rotH$2 = cam.ae;
      var rotV$2 = cam.aY;
      var pos$2$1 = cam.L;
      cam.gV(fov$1, aspect$2, near$1, far$1, rotH$2, rotV$2, pos$2$1);
      var x$80 = 0.0;
      var y$71 = 0.0;
      x$80 = w$4;
      y$71 = h;
      var a$7 = canvasRes.t;
      a$7[0] = x$80;
      a$7[1] = y$71;
      canvasRes.v();
      mirror.oh(w$4, h);
    })));
    $m_Ltrivalibs_utils_animation_animate$package$().me(125.0, ((p$17) => ((arg1$2) => {
      var tpf = (+arg1$2);
      input.ci(tpf);
      controller.ci(tpf);
      cam.L = $m_Lsketchlib_utils_room_Confine$package$().mG(floorBnd, cam.L, $m_Lsketches_rooms_columns_Columns$package$().ff, ($m_Ltrivalibs_dev_dev$package$().l2() ? cam.L.l : $m_Lsketches_rooms_columns_Columns$package$().dZ));
      var vp = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), cam.eC, $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$(), cam.lK());
      var a$8 = sceneVp.t;
      a$8[0] = vp.bd;
      a$8[1] = vp.be;
      a$8[2] = vp.bf;
      a$8[3] = vp.bg;
      a$8[4] = vp.bh;
      a$8[5] = vp.bi;
      a$8[6] = vp.bj;
      a$8[7] = vp.bk;
      a$8[8] = vp.bl;
      a$8[9] = vp.bm;
      a$8[10] = vp.bn;
      a$8[11] = vp.bo;
      a$8[12] = vp.bp;
      a$8[13] = vp.bq;
      a$8[14] = vp.br;
      a$8[15] = vp.bs;
      sceneVp.v();
      var value$proxy66 = cam.L;
      var a$9 = eyePos.t;
      a$9[0] = value$proxy66.k;
      a$9[1] = value$proxy66.l;
      a$9[2] = value$proxy66.i;
      eyePos.v();
      mirror.nN(vp);
      $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(p$17, Panel_this);
      bloom.nO();
      p$17.os(bloom.ih);
    }))(p$5));
  })));
});
var $d_Lsketches_rooms_columns_Columns$package$ = new $TypeData().i($c_Lsketches_rooms_columns_Columns$package$, "sketches.rooms.columns.Columns$package$", ({
  bf: 1
}));
var $n_Lsketches_rooms_columns_Columns$package$;
function $m_Lsketches_rooms_columns_Columns$package$() {
  if ((!$n_Lsketches_rooms_columns_Columns$package$)) {
    $n_Lsketches_rooms_columns_Columns$package$ = new $c_Lsketches_rooms_columns_Columns$package$();
  }
  return $n_Lsketches_rooms_columns_Columns$package$;
}
/** @constructor */
function $c_Lsketches_rooms_columns_Face(wall, leftArris, rightArris) {
  this.ax = null;
  this.i2 = false;
  this.i3 = false;
  this.ax = wall;
  this.i2 = leftArris;
  this.i3 = rightArris;
}
$p = $c_Lsketches_rooms_columns_Face.prototype = new $h_O();
$p.constructor = $c_Lsketches_rooms_columns_Face;
/** @constructor */
function $h_Lsketches_rooms_columns_Face() {
}
$h_Lsketches_rooms_columns_Face.prototype = $p;
var $d_Lsketches_rooms_columns_Face = new $TypeData().i($c_Lsketches_rooms_columns_Face, "sketches.rooms.columns.Face", ({
  bh: 1
}));
/** @constructor */
function $c_Lsketches_rooms_columns_PaintedQuad(quad, hsl) {
  this.cY = null;
  this.e2 = null;
  this.cY = quad;
  this.e2 = hsl;
}
$p = $c_Lsketches_rooms_columns_PaintedQuad.prototype = new $h_O();
$p.constructor = $c_Lsketches_rooms_columns_PaintedQuad;
/** @constructor */
function $h_Lsketches_rooms_columns_PaintedQuad() {
}
$h_Lsketches_rooms_columns_PaintedQuad.prototype = $p;
var $d_Lsketches_rooms_columns_PaintedQuad = new $TypeData().i($c_Lsketches_rooms_columns_PaintedQuad, "sketches.rooms.columns.PaintedQuad", ({
  bi: 1
}));
function $p_Lsketches_rooms_columns_PillarPainting__randomOffset__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, scale) {
  var p$proxy3 = $m_Ltrivalibs_utils_random_random$package$().dP();
  var x = ((2.0 * p$proxy3) - 1.0);
  var p$proxy4 = $m_Ltrivalibs_utils_random_random$package$().dP();
  var y = ((2.0 * p$proxy4) - 1.0);
  var x$1 = 0.0;
  var y$1 = 0.0;
  x$1 = x;
  y$1 = y;
  var scalar = (scale * $thiz.e5);
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$1 * scalar), (y$1 * scalar));
}
function $p_Lsketches_rooms_columns_PillarPainting__segmentSpan__T2($thiz) {
  var segmentWidth = ($thiz.e5 * (1.0 + ($m_Ltrivalibs_utils_random_random$package$().cU() * $m_Lsketches_rooms_columns_Pillars$package$().fn)));
  var center = ($thiz.e5 * (0.5 + ($m_Ltrivalibs_utils_random_random$package$().cU() * $m_Lsketches_rooms_columns_Pillars$package$().fm)));
  return $ct_T2__O__O__(new $c_T2(), (center - (0.5 * segmentWidth)), (center + (0.5 * segmentWidth)));
}
function $p_Lsketches_rooms_columns_PillarPainting__referenceBlock__T2__D__D__sjs_js_Array($thiz, span, bottom, segment) {
  var gap = ($m_Lsketches_rooms_columns_Pillars$package$().i9 * $thiz.i4);
  var top = ((bottom + segment) - gap);
  var low = (bottom + gap);
  return $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().aL($p_Lsketches_rooms_columns_PillarPainting__corner$1__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, (+span.R()), top), $p_Lsketches_rooms_columns_PillarPainting__corner$1__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, (+span.R()), low), $p_Lsketches_rooms_columns_PillarPainting__corner$1__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, (+span.X()), low), $p_Lsketches_rooms_columns_PillarPainting__corner$1__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, (+span.X()), top));
}
function $p_Lsketches_rooms_columns_PillarPainting__instanceOf__sjs_js_Array__sjs_js_Array($thiz, reference) {
  var shift = $p_Lsketches_rooms_columns_PillarPainting__randomOffset__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, $m_Lsketches_rooms_columns_Pillars$package$().fj);
  return $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().aL($p_Lsketches_rooms_columns_PillarPainting__corner$2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2($thiz, shift, $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().h0(reference)), $p_Lsketches_rooms_columns_PillarPainting__corner$2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2($thiz, shift, $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().gx(reference)), $p_Lsketches_rooms_columns_PillarPainting__corner$2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2($thiz, shift, $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().gy(reference)), $p_Lsketches_rooms_columns_PillarPainting__corner$2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2($thiz, shift, $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().h3(reference)));
}
function $p_Lsketches_rooms_columns_PillarPainting__variedColor__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3($thiz, hsv) {
  var x = (hsv.k + ($m_Ltrivalibs_utils_random_random$package$().cU() * $m_Lsketches_rooms_columns_Pillars$package$().i5));
  var p$proxy5 = (hsv.l + ($m_Ltrivalibs_utils_random_random$package$().cU() * $m_Lsketches_rooms_columns_Pillars$package$().i8));
  var y = ((p$proxy5 < 0.0) ? 0.0 : ((p$proxy5 > 1.0) ? 1.0 : p$proxy5));
  var p$proxy6 = (hsv.i + ($m_Ltrivalibs_utils_random_random$package$().cU() * $m_Lsketches_rooms_columns_Pillars$package$().ia));
  return new $c_Ltrivalibs_graphics_math_cpu_Vec3(x, y, ((p$proxy6 < 0.0) ? 0.0 : ((p$proxy6 > 1.0) ? 1.0 : p$proxy6)));
}
function $p_Lsketches_rooms_columns_PillarPainting__corner$1__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, x, y) {
  var x$1 = 0.0;
  var y$1 = 0.0;
  x$1 = x;
  y$1 = y;
  var other = $p_Lsketches_rooms_columns_PillarPainting__randomOffset__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, $m_Lsketches_rooms_columns_Pillars$package$().fo);
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$1 + other.g), (y$1 + other.e));
}
function $p_Lsketches_rooms_columns_PillarPainting__corner$2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2($thiz, shift$1, c) {
  var x = (c.g + shift$1.g);
  var y = (c.e + shift$1.e);
  var x$1 = 0.0;
  var y$1 = 0.0;
  x$1 = x;
  y$1 = y;
  var other = $p_Lsketches_rooms_columns_PillarPainting__randomOffset__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, $m_Lsketches_rooms_columns_Pillars$package$().fk);
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$1 + other.g), (y$1 + other.e));
}
/** @constructor */
function $c_Lsketches_rooms_columns_PillarPainting(width, height, colors) {
  this.e5 = 0.0;
  this.i4 = 0.0;
  this.cZ = null;
  this.e4 = null;
  this.e3 = 0.0;
  this.e5 = width;
  this.i4 = height;
  this.cZ = [];
  var remaining = height;
  while ((remaining > (height * $m_Lsketches_rooms_columns_Pillars$package$().fl))) {
    var segment = ($m_Ltrivalibs_utils_random_random$package$().gR($m_Lsketches_rooms_columns_Pillars$package$().i6, $m_Lsketches_rooms_columns_Pillars$package$().fl) * remaining);
    this.cZ.push(segment);
    remaining = (remaining - segment);
  }
  this.cZ.push(remaining);
  $m_Ltrivalibs_utils_random_random$package$().ly(this.cZ);
  this.e4 = [];
  this.e3 = 0.0;
  var array = this.cZ;
  var len = (array.length | 0);
  var i = 0;
  while ((i < len)) {
    var x0 = array[i];
    var segment$1 = (+x0);
    var pairColor = $m_Ltrivalibs_utils_random_random$package$().lo(colors);
    var reference = $p_Lsketches_rooms_columns_PillarPainting__referenceBlock__T2__D__D__sjs_js_Array(this, $p_Lsketches_rooms_columns_PillarPainting__segmentSpan__T2(this), this.e3, segment$1);
    var i$1 = 0;
    while (true) {
      (this.e4.push(new $c_Lsketches_rooms_columns_PaintedQuad($p_Lsketches_rooms_columns_PillarPainting__instanceOf__sjs_js_Array__sjs_js_Array(this, reference), $p_Lsketches_rooms_columns_PillarPainting__variedColor__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3(this, pairColor))) | 0);
      if ((i$1 === 1)) {
        break;
      }
      i$1 = ((1 + i$1) | 0);
    }
    this.e3 = (this.e3 + segment$1);
    i = ((1 + i) | 0);
  }
  this.e4.sort(((a$2, b$2) => ((a$2.e2.i < b$2.e2.i) ? (-1) : 1)));
}
$p = $c_Lsketches_rooms_columns_PillarPainting.prototype = new $h_O();
$p.constructor = $c_Lsketches_rooms_columns_PillarPainting;
/** @constructor */
function $h_Lsketches_rooms_columns_PillarPainting() {
}
$h_Lsketches_rooms_columns_PillarPainting.prototype = $p;
var $d_Lsketches_rooms_columns_PillarPainting = new $TypeData().i($c_Lsketches_rooms_columns_PillarPainting, "sketches.rooms.columns.PillarPainting", ({
  bk: 1
}));
/** @constructor */
function $c_Lsketches_rooms_columns_Pillars$package$() {
  this.e6 = 0;
  this.i6 = 0.0;
  this.fl = 0.0;
  this.i9 = 0.0;
  this.fn = 0.0;
  this.fm = 0.0;
  this.fo = 0.0;
  this.fj = 0.0;
  this.fk = 0.0;
  this.i5 = 0.0;
  this.i8 = 0.0;
  this.ia = 0.0;
  this.i7 = 0.0;
  $n_Lsketches_rooms_columns_Pillars$package$ = this;
  this.e6 = 6;
  this.i6 = 0.1;
  this.fl = 0.45;
  this.i9 = 0.004;
  this.fn = 0.06;
  this.fm = 0.06;
  this.fo = 0.015;
  this.fj = 0.022;
  this.fk = 0.015;
  this.i5 = 0.015;
  this.i8 = 0.21;
  this.ia = 0.28;
  this.i7 = (2.0 * (((($m_Lsketches_rooms_columns_Pillars$package$().fo + $m_Lsketches_rooms_columns_Pillars$package$().fj) + $m_Lsketches_rooms_columns_Pillars$package$().fk) + $m_Lsketches_rooms_columns_Pillars$package$().fm) + (0.5 * $m_Lsketches_rooms_columns_Pillars$package$().fn)));
}
$p = $c_Lsketches_rooms_columns_Pillars$package$.prototype = new $h_O();
$p.constructor = $c_Lsketches_rooms_columns_Pillars$package$;
/** @constructor */
function $h_Lsketches_rooms_columns_Pillars$package$() {
}
$h_Lsketches_rooms_columns_Pillars$package$.prototype = $p;
$p.nT = (function(from, count) {
  var shuffled = $m_Ltrivalibs_utils_random_random$package$().lz(from);
  var picked = [];
  var other$proxy1 = (shuffled.length | 0);
  var end = ((count < other$proxy1) ? count : other$proxy1);
  var isEmpty = (end <= 0);
  var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
  if ((!isEmpty)) {
    var i = 0;
    while (true) {
      var x0 = i;
      (picked.push(shuffled[x0]) | 0);
      if ((i === scala$collection$immutable$Range$$lastElement)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  return picked;
});
var $d_Lsketches_rooms_columns_Pillars$package$ = new $TypeData().i($c_Lsketches_rooms_columns_Pillars$package$, "sketches.rooms.columns.Pillars$package$", ({
  bl: 1
}));
var $n_Lsketches_rooms_columns_Pillars$package$;
function $m_Lsketches_rooms_columns_Pillars$package$() {
  if ((!$n_Lsketches_rooms_columns_Pillars$package$)) {
    $n_Lsketches_rooms_columns_Pillars$package$ = new $c_Lsketches_rooms_columns_Pillars$package$();
  }
  return $n_Lsketches_rooms_columns_Pillars$package$;
}
/** @constructor */
function $c_Lsketches_rooms_columns_RoomPalette() {
  this.ib = 0.0;
  this.fp = null;
  this.ib = ($m_Ltrivalibs_utils_random_random$package$().dP() * (1.0 / $m_Lsketches_rooms_columns_Pillars$package$().e6));
  this.fp = [];
  var end = $m_Lsketches_rooms_columns_Pillars$package$().e6;
  var isEmpty = (end <= 0);
  var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
  if ((!isEmpty)) {
    var i = 0;
    while (true) {
      var x0 = i;
      var n = (x0 + this.ib);
      var i$1 = 0;
      while (true) {
        var x0$1 = i$1;
        var $x_3 = this.fp;
        var x = ((n / $m_Lsketches_rooms_columns_Pillars$package$().e6) + (0.1 * $m_Ltrivalibs_utils_random_random$package$().cU()));
        var p$proxy1 = ((0.8 * $m_Ltrivalibs_utils_random_random$package$().eV()) + 0.45);
        if ((x0$1 === 0)) {
          var $x_2 = ((0.35 * $m_Ltrivalibs_utils_random_random$package$().eV()) + 0.08);
        } else {
          var p$proxy2 = ((0.16 * $m_Ltrivalibs_utils_random_random$package$().eV()) + 0.47);
          var $x_2 = ((p$proxy2 < 0.0) ? 0.0 : ((p$proxy2 > 1.0) ? 1.0 : p$proxy2));
        }
        var $x_1 = $x_3.push(new $c_Ltrivalibs_graphics_math_cpu_Vec3(x, ((p$proxy1 < 0.0) ? 0.0 : ((p$proxy1 > 1.0) ? 1.0 : p$proxy1)), $x_2));
        if ((i$1 === 1)) {
          break;
        }
        i$1 = ((1 + i$1) | 0);
      }
      if ((i === scala$collection$immutable$Range$$lastElement)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
}
$p = $c_Lsketches_rooms_columns_RoomPalette.prototype = new $h_O();
$p.constructor = $c_Lsketches_rooms_columns_RoomPalette;
/** @constructor */
function $h_Lsketches_rooms_columns_RoomPalette() {
}
$h_Lsketches_rooms_columns_RoomPalette.prototype = $p;
var $d_Lsketches_rooms_columns_RoomPalette = new $TypeData().i($c_Lsketches_rooms_columns_RoomPalette, "sketches.rooms.columns.RoomPalette", ({
  bm: 1
}));
/** @constructor */
function $c_Lsketchlib_shaders_room_Grime$package$() {
}
$p = $c_Lsketchlib_shaders_room_Grime$package$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_shaders_room_Grime$package$;
/** @constructor */
function $h_Lsketchlib_shaders_room_Grime$package$() {
}
$h_Lsketchlib_shaders_room_Grime$package$.prototype = $p;
$p.nf = (function(patch, darken, patchiness) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ch($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(darken), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y(patch, patchiness));
});
$p.lc = (function(dist, creep, patch, width, darken, creepAmount, patchiness) {
  var buildup = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().mY($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().eJ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().oN($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().eS($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aK(dist, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y(creep, creepAmount)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0))), (width / 3.0)));
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ch($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0), $m_Lsketchlib_shaders_room_Grime$package$().nf(patch, darken, patchiness), buildup);
});
var $d_Lsketchlib_shaders_room_Grime$package$ = new $TypeData().i($c_Lsketchlib_shaders_room_Grime$package$, "sketchlib.shaders.room.Grime$package$", ({
  bn: 1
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
$p.gu = (function(baker, form, width, height, transform, format, mips, clearColor) {
  var Painter_this = baker.d0;
  var value$proxy8 = ((transform === (void 0)) ? new $c_Ltrivalibs_graphics_math_cpu_Mat4(1.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0) : transform);
  var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(Painter_this.j, 16);
  var a = b.t;
  a[0] = value$proxy8.bd;
  a[1] = value$proxy8.be;
  a[2] = value$proxy8.bf;
  a[3] = value$proxy8.bg;
  a[4] = value$proxy8.bh;
  a[5] = value$proxy8.bi;
  a[6] = value$proxy8.bj;
  a[7] = value$proxy8.bk;
  a[8] = value$proxy8.bl;
  a[9] = value$proxy8.bm;
  a[10] = value$proxy8.bn;
  a[11] = value$proxy8.bo;
  a[12] = value$proxy8.bp;
  a[13] = value$proxy8.bq;
  a[14] = value$proxy8.br;
  a[15] = value$proxy8.bs;
  b.v();
  var Painter_this$2 = baker.d0;
  var shade$proxy1 = baker.ic;
  var Bindable_this = $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape(Painter_this$2, form, shade$proxy1, "none", (void 0));
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_BindPair("model", b).n);
  var format$1 = ((format === (void 0)) ? "rgba8unorm" : format);
  var panel = baker.d0.bK(width, height, clearColor, (void 0), (void 0), (void 0), mips, format$1, (void 0), Bindable_this, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(baker.d0, panel);
  return panel;
});
var $d_Lsketchlib_utils_bake_Bake$package$ = new $TypeData().i($c_Lsketchlib_utils_bake_Bake$package$, "sketchlib.utils.bake.Bake$package$", ({
  bo: 1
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
  this.d0 = null;
  this.ic = null;
  this.d0 = painter;
  this.ic = shade;
}
$p = $c_Lsketchlib_utils_bake_TextureBaker.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_bake_TextureBaker;
/** @constructor */
function $h_Lsketchlib_utils_bake_TextureBaker() {
}
$h_Lsketchlib_utils_bake_TextureBaker.prototype = $p;
var $d_Lsketchlib_utils_bake_TextureBaker = new $TypeData().i($c_Lsketchlib_utils_bake_TextureBaker, "sketchlib.utils.bake.TextureBaker", ({
  bp: 1
}));
function $p_Lsketchlib_utils_bake_TextureBaker$__buildVert__Ltrivalibs_graphics_shader_dsl_Program__V($thiz, program) {
  var ctx = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg;
  try {
    var uv = ctx.B.d("uv");
    var AssignTarget_this = ctx.z.s("worldPos");
    var value$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ck($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().bM($thiz.fq, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bH(), $m_Ltrivalibs_graphics_math_gpu_vec4$().C(ctx.B.d("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$()));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x0 = (((("  " + AssignTarget_this.p) + " = ") + value$proxy1.a) + ";");
    var AssignTarget_this$2 = ctx.z.s("normal");
    var value$proxy3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().gP($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ck($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().bM($thiz.fq, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bH(), $m_Ltrivalibs_graphics_math_gpu_vec4$().C(ctx.B.d("normal"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$())), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$());
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x1 = (((("  " + AssignTarget_this$2.p) + " = ") + value$proxy3.a) + ";");
    var AssignTarget_this$3 = ctx.z.s("uv");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x2 = (((("  " + AssignTarget_this$3.p) + " = ") + uv.a) + ";");
    var AssignTarget_this$4 = ctx.z.bD;
    var $x_5 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
    var $x_4 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$();
    var $x_3 = $m_Ltrivalibs_graphics_math_gpu_vec2$();
    var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().H(uv);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var e$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(uv);
    var value$proxy6 = $x_5.S($x_4.l5($x_3.C($x_2, $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2().Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(1.0)) + " - ") + e$proxy1.a) + ")"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$()), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x3 = (((("  " + AssignTarget_this$4.p) + " = ") + value$proxy6.a) + ";");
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
  program.W = $x_1;
  var array$1 = reg.A;
  var len = (array$1.length | 0);
  var i$1 = 0;
  while ((i$1 < len)) {
    $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
    i$1 = ((1 + i$1) | 0);
  }
}
/** @constructor */
function $c_Lsketchlib_utils_bake_TextureBaker$() {
  this.fq = null;
  $n_Lsketchlib_utils_bake_TextureBaker$ = this;
  this.fq = ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "model"));
}
$p = $c_Lsketchlib_utils_bake_TextureBaker$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_bake_TextureBaker$;
/** @constructor */
function $h_Lsketchlib_utils_bake_TextureBaker$() {
}
$h_Lsketchlib_utils_bake_TextureBaker$.prototype = $p;
var $d_Lsketchlib_utils_bake_TextureBaker$ = new $TypeData().i($c_Lsketchlib_utils_bake_TextureBaker$, "sketchlib.utils.bake.TextureBaker$", ({
  bq: 1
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
$p.mm = (function(p, scene, intensity, threshold, blurRadius, mipLevels, toneKnee, toneWhite, format) {
  if ((mipLevels < 2)) {
    var message$proxy1 = (("bloom mipLevels must be >= 2 (got " + mipLevels) + ")");
    throw Error(message$proxy1);
  }
  var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(p.j, 1);
  var a = b.t;
  a[0] = blurRadius;
  b.v();
  var b$2 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(p.j, 1);
  var a$1 = b$2.t;
  a$1[0] = intensity;
  b$2.v();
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
    var x0 = color.q($m_Ltrivalibs_graphics_math_gpu_expr$package$().eR($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "scene"), $m_Ltrivalibs_graphics_math_gpu_ivec2$().bF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bL(ctx.cL))));
    var x1 = brightness.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aK($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aK($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().H(color), 0.2126), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().w(color), 0.7152)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cl(color), 0.0722)));
    var AssignTarget_this = ctx.V.s("color");
    var value$proxy1 = $m_Ltrivalibs_graphics_math_gpu_expr$package$().ok($m_Ltrivalibs_graphics_math_gpu_vec4$().kV($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0)), color, $m_Ltrivalibs_graphics_math_gpu_expr$package$().n4(brightness, ctx.r.d("threshold")));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x2 = (((("  " + AssignTarget_this.p) + " = ") + value$proxy1.a) + ";");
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
  program.a5 = $x_1;
  var array$1 = reg.A;
  var len = (array$1.length | 0);
  var i$1 = 0;
  while ((i$1 < len)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
    i$1 = ((1 + i$1) | 0);
  }
  var b$1 = program.a5;
  var helperFns$proxy1 = program.Y();
  var attribs = $m_Ltrivalibs_graphics_shader_SchemaFields$().aZ;
  var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().bC;
  var varyings = $m_Ltrivalibs_graphics_shader_SchemaFields$().bB;
  var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
  var f$proxy1 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy1.b("threshold", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  var f$proxy2 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy2.b("scene", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  var thresholdShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p, attribs, vertBuiltinIn, varyings, fragOut, f$proxy1, f$proxy2, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$1, helperFns$proxy1);
  var program$2 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx$1 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg$1 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev$1 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$1;
  try {
    var AssignTarget_this$1 = ctx$1.V.s("color");
    var value$proxy3 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$().my($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex"), ctx$1.r.d("samp"), ctx$1.u.d("uv"), ctx$1.r.d("blurRadius"), null);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var $x_2 = (((("  " + AssignTarget_this$1.p) + " = ") + value$proxy3.a) + ";");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$1;
  }
  program$2.a5 = $x_2;
  var array$2 = reg$1.A;
  var len$1 = (array$2.length | 0);
  var i$2 = 0;
  while ((i$2 < len$1)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$2, array$2[i$2]);
    i$2 = ((1 + i$2) | 0);
  }
  var b$3 = program$2.a5;
  var helperFns$proxy2 = program$2.Y();
  var attribs$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aZ;
  var vertBuiltinIn$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bC;
  var varyings$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bB;
  var fragOut$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
  var f$proxy3 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy3.b("blurRadius", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.b("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
  var f$proxy4 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy4.b("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  var downsampleShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p, attribs$1, vertBuiltinIn$1, varyings$1, fragOut$1, f$proxy3, f$proxy4, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$3, helperFns$proxy2);
  var program$3 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx$2 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg$2 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev$2 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$2;
  try {
    var AssignTarget_this$2 = ctx$2.V.s("color");
    var value$proxy5 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$().oH($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex"), ctx$2.r.d("samp"), ctx$2.u.d("uv"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y(ctx$2.r.d("blurRadius"), 0.5), null);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var $x_3 = (((("  " + AssignTarget_this$2.p) + " = ") + value$proxy5.a) + ";");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$2;
  }
  program$3.a5 = $x_3;
  var array$3 = reg$2.A;
  var len$2 = (array$3.length | 0);
  var i$3 = 0;
  while ((i$3 < len$2)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$3, array$3[i$3]);
    i$3 = ((1 + i$3) | 0);
  }
  var b$4 = program$3.a5;
  var helperFns$proxy3 = program$3.Y();
  var attribs$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aZ;
  var vertBuiltinIn$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bC;
  var varyings$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bB;
  var fragOut$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
  var f$proxy5 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy5.b("blurRadius", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy5.b("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
  var f$proxy6 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy6.b("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  var upsampleShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p, attribs$2, vertBuiltinIn$2, varyings$2, fragOut$2, f$proxy5, f$proxy6, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$4, helperFns$proxy3);
  var layers = [];
  var Bindable_this = p.cg(thresholdShade, (void 0), (void 0), (void 0));
  var e1$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("scene", scene);
  var e2$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("threshold", threshold);
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e1$proxy1.n, 0, (-1), false));
  var \u03b4scrutinee48 = (+e2$proxy1.n);
  var existing = (((Bindable_this.ai.length | 0) > 0) ? Bindable_this.ai[0] : null);
  var device$proxy1 = Bindable_this.cy.j;
  if ((existing !== null)) {
    var a$2 = existing.t;
    a$2[0] = \u03b4scrutinee48;
    existing.v();
    var $x_4 = existing;
  } else {
    var b$3$1 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(device$proxy1, 1);
    var a$3 = b$3$1.t;
    a$3[0] = \u03b4scrutinee48;
    b$3$1.v();
    var $x_4 = b$3$1;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, $x_4);
  layers.push(Bindable_this);
  var di = 0;
  while ((di < ((mipLevels - 1) | 0))) {
    var mipSource$1 = di;
    var mipTarget$1 = ((1 + di) | 0);
    var Bindable_this$11 = p.cg(downsampleShade, (void 0), mipSource$1, mipTarget$1);
    var e1$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("blurRadius", b);
    var e2$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$11, 0, e1$proxy2.n);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$11, 1, e2$proxy2.n);
    layers.push(Bindable_this$11);
    di = ((1 + di) | 0);
  }
  var ui = ((mipLevels - 2) | 0);
  while ((ui >= 0)) {
    var Bindable_this$19 = p.cg(upsampleShade, $m_Ltrivalibs_graphics_painter_BlendState$().iP, ((1 + ui) | 0), ui);
    var e1$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("blurRadius", b);
    var e2$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$19, 0, e1$proxy3.n);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$19, 1, e2$proxy3.n);
    layers.push(Bindable_this$19);
    ui = ((ui - 1) | 0);
  }
  var bloomP = p.bK((void 0), (void 0), (void 0), (void 0), (void 0), mipLevels, (void 0), "rgba16float", (void 0), (void 0), (void 0), (void 0), layers, (void 0), (void 0), (void 0), (void 0), (void 0));
  var toneOn = (toneWhite > toneKnee);
  var toneLift = (toneOn ? (1.0 - toneKnee) : 0.0);
  var toneFalloff = (toneOn ? ((-1.0) / (toneWhite - toneKnee)) : (-1.0));
  var program$4 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx$3 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg$3 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev$3 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$3;
  try {
    var coord = $m_Ltrivalibs_graphics_math_gpu_ivec2$().bF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bL(ctx$3.cL));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var c = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("c");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var low = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("low");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var over = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("over");
    var x0$4 = c.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ck($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$().md($m_Ltrivalibs_graphics_math_gpu_expr$package$().eR($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "scene"), coord), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$().gN($m_Ltrivalibs_graphics_math_gpu_expr$package$().eR($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "bloom"), coord), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), ctx$3.r.d("intensity")))));
    var x1$1 = low.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().nz(c, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_vec3$().bF(ctx$3.r.d("knee"))));
    var x2$1 = over.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().eZ(c, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), low));
    var AssignTarget_this$3 = ctx$3.V.s("color");
    var value$proxy7 = $m_Ltrivalibs_graphics_math_gpu_vec4$().C($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().gs(low, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().af($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().eZ($m_Ltrivalibs_graphics_math_gpu_vec3$().mg(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().mX($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().af(over, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), ctx$3.r.d("falloff")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$())), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), ctx$3.r.d("lift"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x3 = (((("  " + AssignTarget_this$3.p) + " = ") + value$proxy7.a) + ";");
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
  program$4.a5 = $x_5;
  var array$5 = reg$3.A;
  var len$3 = (array$5.length | 0);
  var i$5 = 0;
  while ((i$5 < len$3)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$4, array$5[i$5]);
    i$5 = ((1 + i$5) | 0);
  }
  var b$5 = program$4.a5;
  var helperFns$proxy4 = program$4.Y();
  var attribs$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aZ;
  var vertBuiltinIn$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bC;
  var varyings$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bB;
  var fragOut$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
  var f$proxy7 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy7.b("intensity", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy7.b("knee", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy7.b("lift", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy7.b("falloff", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  var f$proxy8 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy8.b("scene", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  f$proxy8.b("bloom", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  var compositeShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p, attribs$3, vertBuiltinIn$3, varyings$3, fragOut$3, f$proxy7, f$proxy8, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$5, helperFns$proxy4);
  var Bindable_this$27 = p.cg(compositeShade, (void 0), (void 0), (void 0));
  var e1$proxy4 = new $c_Ltrivalibs_graphics_painter_BindPair("scene", scene);
  var e2$proxy4 = new $c_Ltrivalibs_graphics_painter_BindPair("bloom", bloomP);
  var e3$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("intensity", b$2);
  var e4$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("knee", toneKnee);
  var e5$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("lift", toneLift);
  var e6$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("falloff", toneFalloff);
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$27, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e1$proxy4.n, 0, (-1), false));
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$27, 1, new $c_Ltrivalibs_graphics_painter_PanelBinding(e2$proxy4.n, 0, (-1), false));
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$27, 0, e3$proxy1.n);
  var \u03b4scrutinee149 = (+e4$proxy1.n);
  var existing$2 = (((Bindable_this$27.ai.length | 0) > 1) ? Bindable_this$27.ai[1] : null);
  var device$proxy2 = Bindable_this$27.cy.j;
  if ((existing$2 !== null)) {
    var a$4 = existing$2.t;
    a$4[0] = \u03b4scrutinee149;
    existing$2.v();
    var $x_6 = existing$2;
  } else {
    var b$4$1 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(device$proxy2, 1);
    var a$5 = b$4$1.t;
    a$5[0] = \u03b4scrutinee149;
    b$4$1.v();
    var $x_6 = b$4$1;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$27, 1, $x_6);
  var \u03b4scrutinee162 = (+e5$proxy1.n);
  var existing$3 = (((Bindable_this$27.ai.length | 0) > 2) ? Bindable_this$27.ai[2] : null);
  var device$proxy3 = Bindable_this$27.cy.j;
  if ((existing$3 !== null)) {
    var a$6 = existing$3.t;
    a$6[0] = \u03b4scrutinee162;
    existing$3.v();
    var $x_7 = existing$3;
  } else {
    var b$5$1 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(device$proxy3, 1);
    var a$7 = b$5$1.t;
    a$7[0] = \u03b4scrutinee162;
    b$5$1.v();
    var $x_7 = b$5$1;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$27, 2, $x_7);
  var \u03b4scrutinee177 = (+e6$proxy1.n);
  var existing$4 = (((Bindable_this$27.ai.length | 0) > 3) ? Bindable_this$27.ai[3] : null);
  var device$proxy4 = Bindable_this$27.cy.j;
  if ((existing$4 !== null)) {
    var a$8 = existing$4.t;
    a$8[0] = \u03b4scrutinee177;
    existing$4.v();
    var $x_8 = existing$4;
  } else {
    var b$6 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(device$proxy4, 1);
    var a$9 = b$6.t;
    a$9[0] = \u03b4scrutinee177;
    b$6.v();
    var $x_8 = b$6;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$27, 3, $x_8);
  return new $c_Lsketchlib_utils_bloom_Bloom$$anon$1(bloomP, p.bK((void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), format, (void 0), (void 0), (void 0), Bindable_this$27, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0)), p, b, b$2);
});
var $d_Lsketchlib_utils_bloom_Bloom$ = new $TypeData().i($c_Lsketchlib_utils_bloom_Bloom$, "sketchlib.utils.bloom.Bloom$", ({
  bs: 1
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
    var uv = ctx.u.d("uv");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var a = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("a");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var dist = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("dist");
    var x0 = a.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().bN($m_Ltrivalibs_graphics_math_gpu_expr$package$().lv($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex"), uv, ctx.r.d("samp"))));
    var x1 = dist.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aK($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().ad($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().ad($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().ad(a, ctx.r.d("blurStrength")), ctx.r.d("visHeight")), ctx.r.d("passScale")), ctx.r.d("strengthOffset")));
    var AssignTarget_this = ctx.V.s("color");
    var tex$proxy1 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex");
    var s$proxy1 = ctx.r.d("samp");
    var res$proxy1 = ctx.r.d("res");
    var dir$proxy1 = (vertical ? $m_Ltrivalibs_graphics_math_gpu_vec2$().C($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().ad(dist, ctx.r.d("ratioVertical"))) : $m_Ltrivalibs_graphics_math_gpu_vec2$().C(dist, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(0.0)));
    var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy1 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$().nc();
    var s$proxy2 = WgslFn$_this.cf(fn$proxy1, tex$proxy1, s$proxy1, uv, res$proxy1, dir$proxy1);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var value$proxy5 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy2);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x2 = (((("  " + AssignTarget_this.p) + " = ") + value$proxy5.a) + ";");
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
  program.a5 = $x_1;
  var array$1 = reg.A;
  var len = (array$1.length | 0);
  var i$1 = 0;
  while ((i$1 < len)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
    i$1 = ((1 + i$1) | 0);
  }
  var b = program.a5;
  var helperFns$proxy2 = program.Y();
  var attribs = $m_Ltrivalibs_graphics_shader_SchemaFields$().aZ;
  var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().bC;
  var varyings = $m_Ltrivalibs_graphics_shader_SchemaFields$().bB;
  var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
  var f$proxy3 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy3.b("blurStrength", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.b("ratioVertical", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.b("strengthOffset", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.b("passScale", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.b("res", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 2);
  f$proxy3.b("visHeight", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.b("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
  var f$proxy4 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy4.b("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  return $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p$1, attribs, vertBuiltinIn, varyings, fragOut, f$proxy3, f$proxy4, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b, helperFns$proxy2);
}
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurLayer$1__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_painter_GPUSampler__Ltrivalibs_graphics_painter_Shade__D__Ltrivalibs_graphics_painter_Layer($thiz, p$2, uBlurStrength$1, uRatioVertical$1, uStrengthOffset$1, uRes$1, uVisHeight$1, sampler$1, shade, passScale) {
  var Bindable_this = p$2.cg(shade, (void 0), (void 0), (void 0));
  var e1$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("blurStrength", uBlurStrength$1);
  var e2$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("ratioVertical", uRatioVertical$1);
  var e3$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("strengthOffset", uStrengthOffset$1);
  var e4$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("passScale", passScale);
  var e5$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("res", uRes$1);
  var e6$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("visHeight", uVisHeight$1);
  var e7$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler$1);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, e1$proxy2.n);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 1, e2$proxy2.n);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 2, e3$proxy2.n);
  var \u03b4scrutinee105 = (+e4$proxy1.n);
  var existing = (((Bindable_this.ai.length | 0) > 3) ? Bindable_this.ai[3] : null);
  var device$proxy1 = Bindable_this.cy.j;
  if ((existing !== null)) {
    var a = existing.t;
    a[0] = \u03b4scrutinee105;
    existing.v();
    var $x_1 = existing;
  } else {
    var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(device$proxy1, 1);
    var a$1 = b.t;
    a$1[0] = \u03b4scrutinee105;
    b.v();
    var $x_1 = b;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 3, $x_1);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 4, e5$proxy1.n);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 5, e6$proxy1.n);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 6, e7$proxy1.n);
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
$p.mn = (function(p, camera, shapes, vpName, alphaScale, mirror, blurStrength, blurRatioVertical, strengthOffset, scaleFactor, resolutionScale, overscan, clearColor) {
  if (((scaleFactor <= 0.0) || (scaleFactor >= 1.0))) {
    var message$proxy1 = (("GaussianMirrorReflection scaleFactor must be in (0, 1) " + ("(got " + scaleFactor)) + ")");
    throw Error(message$proxy1);
  }
  if ((resolutionScale <= 0.0)) {
    var message$proxy2 = (("GaussianMirrorReflection resolutionScale must be > 0 " + ("(got " + resolutionScale)) + ")");
    throw Error(message$proxy2);
  }
  if ((overscan < 0.0)) {
    var message$proxy3 = (("GaussianMirrorReflection overscan must be >= 0 (got " + overscan) + ")");
    throw Error(message$proxy3);
  }
  var p$proxy1 = (1.0 / (1.0 - (scaleFactor * scaleFactor)));
  var cascadeGain = (+Math.sqrt(p$proxy1));
  var sigmaPerDir = (1.64 * cascadeGain);
  var strengthScale = (0.01 / sigmaPerDir);
  var reflMat = mirror.o9();
  var pn = mirror.dd;
  var pd = mirror.dc;
  var uVp = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(p.j, 16);
  var uInvVp = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(p.j, 16);
  var value$proxy1 = (blurStrength * strengthScale);
  var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(p.j, 1);
  var a = b.t;
  a[0] = value$proxy1;
  b.v();
  var b$2 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(p.j, 1);
  var a$1 = b$2.t;
  a$1[0] = blurRatioVertical;
  b$2.v();
  var b$3 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(p.j, 1);
  var a$2 = b$3.t;
  a$2[0] = strengthOffset;
  b$3.v();
  var uRes = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(p.j, 2);
  var b$4 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(p.j, 1);
  var a$3 = b$4.t;
  a$3[0] = 0.0;
  b$4.v();
  var x = 0.0;
  var y = 0.0;
  var z = 0.0;
  var w = 0.0;
  x = 1.0;
  y = 1.0;
  z = 0.0;
  w = 0.0;
  var b$5 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().J(p.j, 4);
  var a$4 = b$5.t;
  a$4[0] = x;
  a$4[1] = y;
  a$4[2] = z;
  a$4[3] = w;
  b$5.v();
  var sampler = $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler(p);
  var mirrorPanel = p.bK((void 0), (void 0), clearColor, true, true, (void 0), (void 0), "rgba16float", (void 0), (void 0), shapes, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  mirrorPanel.lw(vpName, uVp);
  var program = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg;
  try {
    var uv = ctx.u.d("uv");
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
    var x0 = d.q($m_Ltrivalibs_graphics_math_gpu_expr$package$().mO($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "depth"), $m_Ltrivalibs_graphics_math_gpu_ivec2$().bF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bL(ctx.cL))));
    var $x_3 = $m_Ltrivalibs_graphics_math_gpu_vec3$();
    var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().b0($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().H(uv), 2.0), 1.0);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var e$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(uv), 2.0);
    var x1 = ndc.q($x_3.S($x_2, $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().a2().Z((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(1.0)) + " - ") + e$proxy1.a) + ")")), d));
    var x2 = worldH.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().bM(ctx.r.d("invVp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bH(), $m_Ltrivalibs_graphics_math_gpu_vec4$().C(ndc, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$()));
    var x3 = worldPos.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().mQ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ck(worldH), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().bN(worldH)));
    var x4 = t.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().gA($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().eJ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().b0($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().dI($m_Ltrivalibs_graphics_math_gpu_vec3$().S($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(pn.k), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(pn.l), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(pn.i)), worldPos), pd), alphaScale)));
    var AssignTarget_this = ctx.V.s("color");
    var value$proxy3 = $m_Ltrivalibs_graphics_math_gpu_vec4$().C($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ck($m_Ltrivalibs_graphics_math_gpu_expr$package$().eR($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "col"), $m_Ltrivalibs_graphics_math_gpu_ivec2$().bF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bL(ctx.cL)))), t);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x5 = (((("  " + AssignTarget_this.p) + " = ") + value$proxy3.a) + ";");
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
  program.a5 = $x_1;
  var array$1 = reg.A;
  var len = (array$1.length | 0);
  var i$1 = 0;
  while ((i$1 < len)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
    i$1 = ((1 + i$1) | 0);
  }
  var b$1 = program.a5;
  var helperFns$proxy1 = program.Y();
  var attribs = $m_Ltrivalibs_graphics_shader_SchemaFields$().aZ;
  var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().bC;
  var varyings = $m_Ltrivalibs_graphics_shader_SchemaFields$().bB;
  var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
  var f$proxy1 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy1.b("invVp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 2);
  var f$proxy2 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy2.b("col", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  f$proxy2.b("depth", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$()), 2);
  var bakeShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p, attribs, vertBuiltinIn, varyings, fragOut, f$proxy1, f$proxy2, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$1, helperFns$proxy1);
  var blurShadeH = $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurShade$1__Ltrivalibs_graphics_painter_Painter__Z__Ltrivalibs_graphics_painter_Shade(this, p, false);
  var blurShadeV = $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurShade$1__Ltrivalibs_graphics_painter_Painter__Z__Ltrivalibs_graphics_painter_Shade(this, p, true);
  var Bindable_this = p.cg(bakeShade, (void 0), (void 0), (void 0));
  var e1$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("col", mirrorPanel);
  var e2$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("depth", new $c_Ltrivalibs_graphics_painter_PanelBinding(mirrorPanel, 0, (-1), true));
  var e3$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("invVp", uInvVp);
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e1$proxy1.n, 0, (-1), false));
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this, 1, e2$proxy1.n);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, e3$proxy1.n);
  var pairCache = [];
  var cachedScale = new $c_sr_DoubleRef(1.0);
  var blurPanel = p.bK((void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), "rgba16float", (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  var program$2 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx$1 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg$1 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev$1 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = reg$1;
  try {
    var AssignTarget_this$1 = ctx$1.V.s("color");
    var value$proxy8 = $m_Ltrivalibs_graphics_math_gpu_expr$package$().lv($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gr($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().nD(ctx$1.u.d("uv"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bL(ctx$1.r.d("crop"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ha(ctx$1.r.d("crop"))), ctx$1.r.d("samp"));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var $x_4 = (((("  " + AssignTarget_this$1.p) + " = ") + value$proxy8.a) + ";");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().h = prev$1;
  }
  program$2.a5 = $x_4;
  var array$2 = reg$1.A;
  var len$1 = (array$2.length | 0);
  var i$2 = 0;
  while ((i$2 < len$1)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$2, array$2[i$2]);
    i$2 = ((1 + i$2) | 0);
  }
  var b$6 = program$2.a5;
  var helperFns$proxy3 = program$2.Y();
  var attribs$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().aZ;
  var vertBuiltinIn$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bC;
  var varyings$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bB;
  var fragOut$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().U;
  var f$proxy5 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy5.b("crop", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 2);
  f$proxy5.b("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
  var f$proxy6 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy6.b("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  var cropShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade(p, attribs$1, vertBuiltinIn$1, varyings$1, fragOut$1, f$proxy5, f$proxy6, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$6, helperFns$proxy3);
  if ((overscan > 0.0)) {
    var Bindable_this$16 = p.cg(cropShade, (void 0), (void 0), (void 0));
    var e1$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", blurPanel);
    var e2$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("crop", b$5);
    var e3$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$16, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e1$proxy3.n, 0, (-1), false));
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$16, 0, e2$proxy3.n);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$16, 1, e3$proxy3.n);
    var layers$3 = [Bindable_this$16];
    var $x_5 = p.bK((void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), "rgba16float", (void 0), (void 0), (void 0), (void 0), layers$3, (void 0), (void 0), (void 0), (void 0), (void 0));
  } else {
    var $x_5 = null;
  }
  return new $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1(mirrorPanel, $x_5, blurPanel, camera, blurStrength, blurRatioVertical, Bindable_this, pairCache, overscan, uRes, b$4, b$5, resolutionScale, b, strengthScale, b$2, b$3, reflMat, uVp, uInvVp, p, scaleFactor, blurShadeH, cachedScale, blurShadeV, sampler);
});
$p.ow = (function(strengthScale$1, scaleFactor$1, subResHeight, strength, ratio) {
  var pairs = 1;
  var reach = (((strength * strengthScale$1) * subResHeight) * (+Math.max(ratio, 1.0)));
  while ((reach > 1.0)) {
    reach = (reach * scaleFactor$1);
    pairs = ((1 + pairs) | 0);
  }
  return pairs;
});
$p.ov = (function(pairCache$1, blurShadeH$1, cachedScale$1, blurShadeV$1, scaleFactor$2, p$3, uBlurStrength$2, uRatioVertical$2, uStrengthOffset$2, uRes$2, uVisHeight$2, sampler$2, n) {
  while (((pairCache$1.length | 0) < (n << 1))) {
    pairCache$1.push($p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurLayer$1__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_painter_GPUSampler__Ltrivalibs_graphics_painter_Shade__D__Ltrivalibs_graphics_painter_Layer(this, p$3, uBlurStrength$2, uRatioVertical$2, uStrengthOffset$2, uRes$2, uVisHeight$2, sampler$2, blurShadeH$1, cachedScale$1.co));
    pairCache$1.push($p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurLayer$1__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_painter_GPUSampler__Ltrivalibs_graphics_painter_Shade__D__Ltrivalibs_graphics_painter_Layer(this, p$3, uBlurStrength$2, uRatioVertical$2, uStrengthOffset$2, uRes$2, uVisHeight$2, sampler$2, blurShadeV$1, cachedScale$1.co));
    cachedScale$1.co = (cachedScale$1.co * scaleFactor$2);
  }
});
var $d_Lsketchlib_utils_mirror_GaussianMirrorReflection$ = new $TypeData().i($c_Lsketchlib_utils_mirror_GaussianMirrorReflection$, "sketchlib.utils.mirror.GaussianMirrorReflection$", ({
  bv: 1
}));
var $n_Lsketchlib_utils_mirror_GaussianMirrorReflection$;
function $m_Lsketchlib_utils_mirror_GaussianMirrorReflection$() {
  if ((!$n_Lsketchlib_utils_mirror_GaussianMirrorReflection$)) {
    $n_Lsketchlib_utils_mirror_GaussianMirrorReflection$ = new $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$();
  }
  return $n_Lsketchlib_utils_mirror_GaussianMirrorReflection$;
}
/** @constructor */
function $c_Lsketchlib_utils_room_Beam(a, b, width, height, soffitY) {
  this.cs = null;
  this.ct = null;
  this.bU = 0.0;
  this.d5 = 0.0;
  this.fz = 0.0;
  this.cs = a;
  this.ct = b;
  this.bU = width;
  this.d5 = height;
  this.fz = soffitY;
}
$p = $c_Lsketchlib_utils_room_Beam.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Beam;
/** @constructor */
function $h_Lsketchlib_utils_room_Beam() {
}
$h_Lsketchlib_utils_room_Beam.prototype = $p;
var $d_Lsketchlib_utils_room_Beam = new $TypeData().i($c_Lsketchlib_utils_room_Beam, "sketchlib.utils.room.Beam", ({
  bx: 1
}));
function $p_Lsketchlib_utils_room_BeamAtlas__band$1__D__D__D__D__T2($thiz, rowV0$1, rowH$1, fromWorld, thickWorld) {
  return $ct_T2__O__O__(new $c_T2(), (rowV0$1 + (rowH$1 * (fromWorld / $thiz.d6))), (rowV0$1 + (rowH$1 * ((fromWorld + thickWorld) / $thiz.d6))));
}
function $p_Lsketchlib_utils_room_BeamAtlas__face$1__D__Ltrivalibs_graphics_math_cpu_Vec3__D__D__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3__T2__sjs_js_Array($thiz, u1$1, dir$1, w, h, n, center, vb) {
  return $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().n8(w, h, n, dir$1, center, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.5, 0.5), new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((pos$2, uv$2) => $ct_T2__O__O__(new $c_T2(), pos$2, new $c_Ltrivalibs_graphics_math_cpu_Vec2((uv$2.g * u1$1), ((+vb.R()) + (uv$2.e * ((+vb.X()) - (+vb.R())))))))));
}
/** @constructor */
function $c_Lsketchlib_utils_room_BeamAtlas(beams, clip) {
  this.d7 = 0;
  this.d8 = 0.0;
  this.bV = 0.0;
  this.d6 = 0.0;
  this.fA = 0.0;
  this.ix = null;
  this.d7 = (beams.length | 0);
  this.d8 = beams[0].bU;
  this.bV = beams[0].d5;
  this.d6 = (this.d8 + (2.0 * this.bV));
  var m = 0.0;
  var i = 0;
  while ((i < (beams.length | 0))) {
    var v = beams[i].ct;
    var other = beams[i].cs;
    var x = (v.g - other.g);
    var y = (v.e - other.e);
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
  this.fA = m;
  var out = [];
  var i$2 = 0;
  while ((i$2 < (beams.length | 0))) {
    var b = beams[i$2];
    var dx = (b.ct.g - b.cs.g);
    var dz = (b.ct.e - b.cs.e);
    var p$proxy1$1 = ((dx * dx) + (dz * dz));
    var len = (+Math.sqrt(p$proxy1$1));
    var dir = new $c_Ltrivalibs_graphics_math_cpu_Vec3((dx / len), 0.0, (dz / len));
    var perp = new $c_Ltrivalibs_graphics_math_cpu_Vec3((-dir.i), 0.0, dir.k);
    var cx = (0.5 * (b.cs.g + b.ct.g));
    var cz = (0.5 * (b.cs.e + b.ct.e));
    var u1 = (len / this.fA);
    var rowV0 = (i$2 / this.d7);
    var rowH = (1.0 / this.d7);
    var midY = (b.fz + (0.5 * b.d5));
    var x$6 = (cx + (0.5 * (perp.k * b.bU)));
    var y$2 = (cz + (0.5 * (perp.i * b.bU)));
    var x$7 = 0.0;
    var y$3 = 0.0;
    x$7 = x$6;
    y$3 = y$2;
    var x$8 = (x$7 + (0.01 * perp.k));
    var y$4 = (y$3 + (0.01 * perp.i));
    var x$9 = 0.0;
    var y$5 = 0.0;
    x$9 = x$8;
    y$5 = y$4;
    var edges = clip.ay;
    var inside = false;
    var i$1 = 0;
    while ((i$1 < (edges.length | 0))) {
      var a = edges[i$1].E;
      var b$1 = edges[i$1].a3;
      if (((a.e > y$5) !== (b$1.e > y$5))) {
        var t = ((y$5 - a.e) / (b$1.e - a.e));
        if ((x$9 < (a.g + (t * (b$1.g - a.g))))) {
          inside = (!inside);
        }
      }
      i$1 = ((1 + i$1) | 0);
    }
    if (inside) {
      out.push($p_Lsketchlib_utils_room_BeamAtlas__face$1__D__Ltrivalibs_graphics_math_cpu_Vec3__D__D__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3__T2__sjs_js_Array(this, u1, dir, len, b.d5, perp, new $c_Ltrivalibs_graphics_math_cpu_Vec3(x$7, midY, y$3), $p_Lsketchlib_utils_room_BeamAtlas__band$1__D__D__D__D__T2(this, rowV0, rowH, 0.0, this.bV)));
    }
    var $x_1 = b.bU;
    var x$11 = 0.0;
    var y$6 = 0.0;
    var z$3 = 0.0;
    x$11 = 0.0;
    y$6 = 1.0;
    z$3 = 0.0;
    out.push($p_Lsketchlib_utils_room_BeamAtlas__face$1__D__Ltrivalibs_graphics_math_cpu_Vec3__D__D__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3__T2__sjs_js_Array(this, u1, dir, len, $x_1, new $c_Ltrivalibs_graphics_math_cpu_Vec3((-x$11), (-y$6), (-z$3)), new $c_Ltrivalibs_graphics_math_cpu_Vec3(cx, b.fz, cz), $p_Lsketchlib_utils_room_BeamAtlas__band$1__D__D__D__D__T2(this, rowV0, rowH, this.bV, this.d8)));
    var x$13 = (cx - (0.5 * (perp.k * b.bU)));
    var y$9 = (cz - (0.5 * (perp.i * b.bU)));
    var x$14 = 0.0;
    var y$10 = 0.0;
    x$14 = x$13;
    y$10 = y$9;
    var x$15 = (-perp.k);
    var y$11 = (-perp.l);
    var z$5 = (-perp.i);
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
    var edges$1 = clip.ay;
    var inside$1 = false;
    var i$3 = 0;
    while ((i$3 < (edges$1.length | 0))) {
      var a$1 = edges$1[i$3].E;
      var b$2 = edges$1[i$3].a3;
      if (((a$1.e > y$14) !== (b$2.e > y$14))) {
        var t$1 = ((y$14 - a$1.e) / (b$2.e - a$1.e));
        if ((x$18 < (a$1.g + (t$1 * (b$2.g - a$1.g))))) {
          inside$1 = (!inside$1);
        }
      }
      i$3 = ((1 + i$3) | 0);
    }
    if ((!(!inside$1))) {
      out.push($p_Lsketchlib_utils_room_BeamAtlas__face$1__D__Ltrivalibs_graphics_math_cpu_Vec3__D__D__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3__T2__sjs_js_Array(this, u1, dir, len, b.d5, new $c_Ltrivalibs_graphics_math_cpu_Vec3((-perp.k), (-perp.l), (-perp.i)), new $c_Ltrivalibs_graphics_math_cpu_Vec3(x$14, midY, y$10), $p_Lsketchlib_utils_room_BeamAtlas__band$1__D__D__D__D__T2(this, rowV0, rowH, (this.bV + this.d8), this.bV)));
    }
    i$2 = ((1 + i$2) | 0);
  }
  this.ix = out;
}
$p = $c_Lsketchlib_utils_room_BeamAtlas.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_BeamAtlas;
/** @constructor */
function $h_Lsketchlib_utils_room_BeamAtlas() {
}
$h_Lsketchlib_utils_room_BeamAtlas.prototype = $p;
$p.oK = (function(alongScale, crossScale) {
  var p$proxy2 = (this.d6 * crossScale);
  var p$proxy3 = (+Math.round(p$proxy2));
  var rowTexels = $doubleToInt((+Math.max(p$proxy3, 1.0)));
  return $ct_T2__O__O__(new $c_T2(), $doubleToInt((this.fA * alongScale)), Math.imul(this.d7, rowTexels));
});
$p.m8 = (function(uv) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().l7($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(uv), this.d7)), this.d6);
});
$p.ox = (function(uv) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().dF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().b0(this.m8(uv), (this.bV + (0.5 * this.d8))));
});
var $d_Lsketchlib_utils_room_BeamAtlas = new $TypeData().i($c_Lsketchlib_utils_room_BeamAtlas, "sketchlib.utils.room.BeamAtlas", ({
  by: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_BeamFamily(dir, spacing, phase, width) {
  this.bc = null;
  this.ed = 0.0;
  this.ec = 0.0;
  this.iy = 0.0;
  this.bc = dir;
  this.ed = spacing;
  this.ec = phase;
  this.iy = width;
}
$p = $c_Lsketchlib_utils_room_BeamFamily.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_BeamFamily;
/** @constructor */
function $h_Lsketchlib_utils_room_BeamFamily() {
}
$h_Lsketchlib_utils_room_BeamFamily.prototype = $p;
var $d_Lsketchlib_utils_room_BeamFamily = new $TypeData().i($c_Lsketchlib_utils_room_BeamFamily, "sketchlib.utils.room.BeamFamily", ({
  bz: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Boundary(edges) {
  this.ay = null;
  this.ay = edges;
}
$p = $c_Lsketchlib_utils_room_Boundary.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Boundary;
/** @constructor */
function $h_Lsketchlib_utils_room_Boundary() {
}
$h_Lsketchlib_utils_room_Boundary.prototype = $p;
var $d_Lsketchlib_utils_room_Boundary = new $TypeData().i($c_Lsketchlib_utils_room_Boundary, "sketchlib.utils.room.Boundary", ({
  bA: 1
}));
function $p_Lsketchlib_utils_room_Boundary$__ringEdges__Lsketchlib_utils_room_Ring__sjs_js_Array($thiz, r) {
  var n = (r.bW.length | 0);
  var s = (r.iz * (($thiz.ot(r.bW) < 0.0) ? (-1.0) : 1.0));
  var out = [];
  var i = 0;
  while ((i < n)) {
    var a = r.bW[i];
    var b = r.bW[((((1 + i) | 0) === n) ? 0 : ((1 + i) | 0))];
    var prev = r.bW[((i === 0) ? ((n - 1) | 0) : ((i - 1) | 0))];
    var dx = (b.g - a.g);
    var dz = (b.e - a.e);
    var p$proxy2 = ((dx * dx) + (dz * dz));
    var len = (+Math.sqrt(p$proxy2));
    var nx = (((-dz) / len) * s);
    var nz = ((dx / len) * s);
    var arris = (((nx * (a.g - prev.g)) + (nz * (a.e - prev.e))) > 0.0);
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
$p.kU = (function(r) {
  return new $c_Lsketchlib_utils_room_Boundary($p_Lsketchlib_utils_room_Boundary$__ringEdges__Lsketchlib_utils_room_Ring__sjs_js_Array(this, r));
});
$p.ml = (function(rings) {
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
$p.ot = (function(ps) {
  var n = (ps.length | 0);
  var acc = 0.0;
  var i = 0;
  while ((i < n)) {
    var a = ps[i];
    var b = ps[((((1 + i) | 0) === n) ? 0 : ((1 + i) | 0))];
    acc = (acc + ((a.g * b.e) - (b.g * a.e)));
    i = ((1 + i) | 0);
  }
  return acc;
});
var $d_Lsketchlib_utils_room_Boundary$ = new $TypeData().i($c_Lsketchlib_utils_room_Boundary$, "sketchlib.utils.room.Boundary$", ({
  bB: 1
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
$p.nE = (function(bnd, pxz) {
  var edges = bnd.ay;
  var bestD = Infinity;
  var qx = 0.0;
  var qz = 0.0;
  var nx = 0.0;
  var nz = 0.0;
  var i = 0;
  while ((i < (edges.length | 0))) {
    var e = edges[i];
    var ex = (e.a3.g - e.E.g);
    var ez = (e.a3.e - e.E.e);
    var t = ((((pxz.g - e.E.g) * ex) + ((pxz.e - e.E.e) * ez)) / ((ex * ex) + (ez * ez)));
    if ((t < 0.0)) {
      t = 0.0;
    } else if ((t > 1.0)) {
      t = 1.0;
    }
    var cx = (e.E.g + (ex * t));
    var cz = (e.E.e + (ez * t));
    var dx = (pxz.g - cx);
    var dz = (pxz.e - cz);
    var p$proxy1 = ((dx * dx) + (dz * dz));
    var d = (+Math.sqrt(p$proxy1));
    if ((d < bestD)) {
      bestD = d;
      qx = cx;
      qz = cz;
      nx = e.d9.g;
      nz = e.d9.e;
    }
    i = ((1 + i) | 0);
  }
  return new $c_T3(new $c_Ltrivalibs_graphics_math_cpu_Vec2(qx, qz), bestD, new $c_Ltrivalibs_graphics_math_cpu_Vec2(nx, nz));
});
$p.mH = (function(bnd, pxz) {
  var edges = bnd.ay;
  var inside = false;
  var i = 0;
  while ((i < (edges.length | 0))) {
    var a = edges[i].E;
    var b = edges[i].a3;
    if (((a.e > pxz.e) !== (b.e > pxz.e))) {
      var t = ((pxz.e - a.e) / (b.e - a.e));
      if ((pxz.g < (a.g + (t * (b.g - a.g))))) {
        inside = (!inside);
      }
    }
    i = ((1 + i) | 0);
  }
  return inside;
});
$p.kZ = (function(bnd, pxz, margin) {
  var nb = $m_Lsketchlib_utils_room_Confine$package$().nE(bnd, pxz);
  if (((!$m_Lsketchlib_utils_room_Confine$package$().mH(bnd, pxz)) || ((+nb.bO) < 1.0E-9))) {
    return new $c_Ltrivalibs_graphics_math_cpu_Vec2((nb.av.g + (nb.cm.g * margin)), (nb.av.e + (nb.cm.e * margin)));
  } else if (((+nb.bO) < margin)) {
    var s = (margin / (+nb.bO));
    return new $c_Ltrivalibs_graphics_math_cpu_Vec2((nb.av.g + ((pxz.g - nb.av.g) * s)), (nb.av.e + ((pxz.e - nb.av.e) * s)));
  } else {
    return pxz;
  }
});
$p.mG = (function(bnd, pos, margin, eyeY) {
  var once = $m_Lsketchlib_utils_room_Confine$package$().kZ(bnd, new $c_Ltrivalibs_graphics_math_cpu_Vec2(pos.k, pos.i), margin);
  var twice = $m_Lsketchlib_utils_room_Confine$package$().kZ(bnd, once, margin);
  return new $c_Ltrivalibs_graphics_math_cpu_Vec3(twice.g, eyeY, twice.e);
});
var $d_Lsketchlib_utils_room_Confine$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Confine$package$, "sketchlib.utils.room.Confine$package$", ({
  bC: 1
}));
var $n_Lsketchlib_utils_room_Confine$package$;
function $m_Lsketchlib_utils_room_Confine$package$() {
  if ((!$n_Lsketchlib_utils_room_Confine$package$)) {
    $n_Lsketchlib_utils_room_Confine$package$ = new $c_Lsketchlib_utils_room_Confine$package$();
  }
  return $n_Lsketchlib_utils_room_Confine$package$;
}
/** @constructor */
function $c_Lsketchlib_utils_room_Edge(a, b, inwardNormal, arrisAtA) {
  this.E = null;
  this.a3 = null;
  this.d9 = null;
  this.ee = false;
  this.E = a;
  this.a3 = b;
  this.d9 = inwardNormal;
  this.ee = arrisAtA;
}
$p = $c_Lsketchlib_utils_room_Edge.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Edge;
/** @constructor */
function $h_Lsketchlib_utils_room_Edge() {
}
$h_Lsketchlib_utils_room_Edge.prototype = $p;
var $d_Lsketchlib_utils_room_Edge = new $TypeData().i($c_Lsketchlib_utils_room_Edge, "sketchlib.utils.room.Edge", ({
  bD: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Footprint(rings) {
  this.ef = null;
  this.ef = rings;
}
$p = $c_Lsketchlib_utils_room_Footprint.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Footprint;
/** @constructor */
function $h_Lsketchlib_utils_room_Footprint() {
}
$h_Lsketchlib_utils_room_Footprint.prototype = $p;
var $d_Lsketchlib_utils_room_Footprint = new $TypeData().i($c_Lsketchlib_utils_room_Footprint, "sketchlib.utils.room.Footprint", ({
  bE: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Plan$package$() {
}
$p = $c_Lsketchlib_utils_room_Plan$package$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Plan$package$;
/** @constructor */
function $h_Lsketchlib_utils_room_Plan$package$() {
}
$h_Lsketchlib_utils_room_Plan$package$.prototype = $p;
$p.mx = (function(fp) {
  var minX = Infinity;
  var minZ = Infinity;
  var maxX = (-Infinity);
  var maxZ = (-Infinity);
  var i = 0;
  while ((i < (fp.ef.length | 0))) {
    var ps = fp.ef[i].bW;
    var j = 0;
    while ((j < (ps.length | 0))) {
      var p = ps[j];
      if ((p.g < minX)) {
        minX = p.g;
      }
      if ((p.g > maxX)) {
        maxX = p.g;
      }
      if ((p.e < minZ)) {
        minZ = p.e;
      }
      if ((p.e > maxZ)) {
        maxZ = p.e;
      }
      j = ((1 + j) | 0);
    }
    i = ((1 + i) | 0);
  }
  return new $c_T4(minX, minZ, maxX, maxZ);
});
var $d_Lsketchlib_utils_room_Plan$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Plan$package$, "sketchlib.utils.room.Plan$package$", ({
  bF: 1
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
$p.mZ = (function(f, bnd, height, soffitY) {
  var edges = bnd.ay;
  var nx = (-f.bc.e);
  var nz = f.bc.g;
  var minO = Infinity;
  var maxO = (-Infinity);
  var i = 0;
  while ((i < (edges.length | 0))) {
    var o = ((edges[i].E.g * nx) + (edges[i].E.e * nz));
    if ((o < minO)) {
      minO = o;
    }
    if ((o > maxO)) {
      maxO = o;
    }
    i = ((1 + i) | 0);
  }
  var out = [];
  var p$proxy4 = ((minO - f.ec) / f.ed);
  var k = (+Math.ceil(p$proxy4));
  var p$proxy5 = ((maxO - f.ec) / f.ed);
  var kMax = (+Math.floor(p$proxy5));
  while ((k <= kMax)) {
    var off = (f.ec + (k * f.ed));
    var x = (nx * off);
    var y = (nz * off);
    var x$1 = 0.0;
    var y$1 = 0.0;
    x$1 = x;
    y$1 = y;
    var dir = f.bc;
    _return: {
      var edges$1 = bnd.ay;
      var ts = [];
      var i$1 = 0;
      while ((i$1 < (edges$1.length | 0))) {
        var e = edges$1[i$1];
        var ex = (e.a3.g - e.E.g);
        var ez = (e.a3.e - e.E.e);
        var det = ((ex * dir.e) - (ez * dir.g));
        if (((+Math.abs(det)) > 1.0E-12)) {
          var rx = (e.E.g - x$1);
          var rz = (e.E.e - y$1);
          var s = (((dir.g * rz) - (dir.e * rx)) / det);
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
          var x$2 = (x$1 + (dir.g * mid));
          var y$2 = (y$1 + (dir.e * mid));
          var x$3 = 0.0;
          var y$3 = 0.0;
          x$3 = x$2;
          y$3 = y$2;
          var edges$2 = bnd.ay;
          var inside = false;
          var i$2 = 0;
          while ((i$2 < (edges$2.length | 0))) {
            var a = edges$2[i$2].E;
            var b = edges$2[i$2].a3;
            if (((a.e > y$3) !== (b.e > y$3))) {
              var t = ((y$3 - a.e) / (b.e - a.e));
              if ((x$3 < (a.g + (t * (b.g - a.g))))) {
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
      out.push(new $c_Lsketchlib_utils_room_Beam(new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$1 + (f.bc.g * (+sp.R()))), (y$1 + (f.bc.e * (+sp.R())))), new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$1 + (f.bc.g * (+sp.X()))), (y$1 + (f.bc.e * (+sp.X())))), f.iy, height, soffitY));
      s$1 = ((1 + s$1) | 0);
    }
    k = (k + 1.0);
  }
  return out;
});
var $d_Lsketchlib_utils_room_Raster$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Raster$package$, "sketchlib.utils.room.Raster$package$", ({
  bG: 1
}));
var $n_Lsketchlib_utils_room_Raster$package$;
function $m_Lsketchlib_utils_room_Raster$package$() {
  if ((!$n_Lsketchlib_utils_room_Raster$package$)) {
    $n_Lsketchlib_utils_room_Raster$package$ = new $c_Lsketchlib_utils_room_Raster$package$();
  }
  return $n_Lsketchlib_utils_room_Raster$package$;
}
/** @constructor */
function $c_Lsketchlib_utils_room_Ring(points, facing, height) {
  this.bW = null;
  this.iz = 0.0;
  this.bW = points;
  this.iz = facing;
}
$p = $c_Lsketchlib_utils_room_Ring.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Ring;
/** @constructor */
function $h_Lsketchlib_utils_room_Ring() {
}
$h_Lsketchlib_utils_room_Ring.prototype = $p;
var $d_Lsketchlib_utils_room_Ring = new $TypeData().i($c_Lsketchlib_utils_room_Ring, "sketchlib.utils.room.Ring", ({
  bH: 1
}));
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
$p.nU = (function(bounds, y, faceUp, margin) {
  var x0 = ((+bounds.an) - margin);
  var x1 = ((+bounds.aP) + margin);
  var z0 = ((+bounds.aw) - margin);
  var z1 = ((+bounds.aQ) + margin);
  var w = (x1 - x0);
  var d = (z1 - z0);
  return (faceUp ? $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().aL($p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x0, z0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x0, z1), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x1, z1), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x1, z0)) : $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().aL($p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x0, z1), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x0, z0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x1, z0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x1, z1)));
});
var $d_Lsketchlib_utils_room_Surfaces$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Surfaces$package$, "sketchlib.utils.room.Surfaces$package$", ({
  bI: 1
}));
var $n_Lsketchlib_utils_room_Surfaces$package$;
function $m_Lsketchlib_utils_room_Surfaces$package$() {
  if ((!$n_Lsketchlib_utils_room_Surfaces$package$)) {
    $n_Lsketchlib_utils_room_Surfaces$package$ = new $c_Lsketchlib_utils_room_Surfaces$package$();
  }
  return $n_Lsketchlib_utils_room_Surfaces$package$;
}
/** @constructor */
function $c_Lsketchlib_utils_room_Wall(center, width, height, inwardNormal) {
  this.aR = null;
  this.I = 0.0;
  this.aS = 0.0;
  this.da = null;
  this.aR = center;
  this.I = width;
  this.aS = height;
  this.da = inwardNormal;
}
$p = $c_Lsketchlib_utils_room_Wall.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Wall;
/** @constructor */
function $h_Lsketchlib_utils_room_Wall() {
}
$h_Lsketchlib_utils_room_Wall.prototype = $p;
var $d_Lsketchlib_utils_room_Wall = new $TypeData().i($c_Lsketchlib_utils_room_Wall, "sketchlib.utils.room.Wall", ({
  bJ: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Walls$package$() {
}
$p = $c_Lsketchlib_utils_room_Walls$package$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Walls$package$;
/** @constructor */
function $h_Lsketchlib_utils_room_Walls$package$() {
}
$h_Lsketchlib_utils_room_Walls$package$.prototype = $p;
$p.oU = (function(bnd, topY) {
  var edges = bnd.ay;
  var out = [];
  var i = 0;
  while ((i < (edges.length | 0))) {
    var e = edges[i];
    var dx = (e.a3.g - e.E.g);
    var dz = (e.a3.e - e.E.e);
    var $x_1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((0.5 * (e.E.g + e.a3.g)), (0.5 * topY), (0.5 * (e.E.e + e.a3.e)));
    var p$proxy2 = ((dx * dx) + (dz * dz));
    out.push(new $c_Lsketchlib_utils_room_Wall($x_1, (+Math.sqrt(p$proxy2)), topY, new $c_Ltrivalibs_graphics_math_cpu_Vec3(e.d9.g, 0.0, e.d9.e)));
    i = ((1 + i) | 0);
  }
  return out;
});
var $d_Lsketchlib_utils_room_Walls$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Walls$package$, "sketchlib.utils.room.Walls$package$", ({
  bK: 1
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
  bL: 1
}));
/** @constructor */
function $c_Ltrivalibs_dev_dev$package$() {
  this.cu = null;
  this.fB = false;
  $n_Ltrivalibs_dev_dev$package$ = this;
  this.cu = [];
  this.fB = false;
}
$p = $c_Ltrivalibs_dev_dev$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_dev_dev$package$;
/** @constructor */
function $h_Ltrivalibs_dev_dev$package$() {
}
$h_Ltrivalibs_dev_dev$package$.prototype = $p;
$p.l2 = (function() {
  return (import.meta.hot !== (void 0));
});
$p.ny = (function() {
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
$p.oB = (function(label) {
  return ((("trivalibs:dev:" + $m_Ltrivalibs_dev_dev$package$().ny()) + ":") + label);
});
$p.gX = (function() {
  return window.sessionStorage;
});
$p.o8 = (function(key) {
  var raw = $m_Ltrivalibs_dev_dev$package$().gX().getItem(key);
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
$p.oW = (function(key, json) {
  $m_Ltrivalibs_dev_dev$package$().gX().setItem(key, JSON.stringify(json));
});
$p.od = (function(key) {
  $m_Ltrivalibs_dev_dev$package$().gX().removeItem(key);
});
$p.mW = (function() {
  if ((!$m_Ltrivalibs_dev_dev$package$().fB)) {
    $m_Ltrivalibs_dev_dev$package$().fB = true;
    window.addEventListener("pagehide", ((_$1$2) => {
      var i = 0;
      while ((i < ($m_Ltrivalibs_dev_dev$package$().cu.length | 0))) {
        $m_Ltrivalibs_dev_dev$package$().cu[i].eK();
        i = ((1 + i) | 0);
      }
    }));
  }
});
$p.oa = (function(flush) {
  $m_Ltrivalibs_dev_dev$package$().mW();
  $m_Ltrivalibs_dev_dev$package$().cu.push(flush);
  return new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => {
    var idx = ($m_Ltrivalibs_dev_dev$package$().cu.indexOf(flush) | 0);
    if ((idx >= 0)) {
      $m_Ltrivalibs_dev_dev$package$().cu.splice(idx, 1);
    }
  }));
});
var $d_Ltrivalibs_dev_dev$package$ = new $TypeData().i($c_Ltrivalibs_dev_dev$package$, "trivalibs.dev.dev$package$", ({
  bM: 1
}));
var $n_Ltrivalibs_dev_dev$package$;
function $m_Ltrivalibs_dev_dev$package$() {
  if ((!$n_Ltrivalibs_dev_dev$package$)) {
    $n_Ltrivalibs_dev_dev$package$ = new $c_Ltrivalibs_dev_dev$package$();
  }
  return $n_Ltrivalibs_dev_dev$package$;
}
function $p_Ltrivalibs_dev_devPreserve$__encodeCam__Ltrivalibs_graphics_scene_PerspectiveCamera__sjs_js_Any($thiz, cam) {
  return [cam.L.k, cam.L.l, cam.L.i, cam.ae, cam.aY];
}
function $p_Ltrivalibs_dev_devPreserve$__applyCam__Ltrivalibs_graphics_scene_PerspectiveCamera__sjs_js_Any__V($thiz, cam, json) {
  if ((!(!Array.isArray(json)))) {
    if (((json.length | 0) >= 5)) {
      var pos$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((+json[0]), (+json[1]), (+json[2]));
      var rotH$1 = (+json[3]);
      var rotV$1 = (+json[4]);
      var fov$1 = cam.aX;
      var aspect$1 = cam.c9;
      var near$1 = cam.cJ;
      var far$1 = cam.cI;
      cam.gV(fov$1, aspect$1, near$1, far$1, rotH$1, rotV$1, pos$1);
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
$p.mo = (function(cam, label) {
  if ((!$m_Ltrivalibs_dev_dev$package$().l2())) {
    return new $c_Ltrivalibs_dev_DevHandle(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => (void 0))));
  } else {
    var sk = $m_Ltrivalibs_dev_dev$package$().oB(label);
    var initPos = cam.L;
    var initRotH = cam.ae;
    var initRotV = cam.aY;
    var stored = $m_Ltrivalibs_dev_dev$package$().o8(sk);
    if ((stored !== null)) {
      $p_Ltrivalibs_dev_devPreserve$__applyCam__Ltrivalibs_graphics_scene_PerspectiveCamera__sjs_js_Any__V(this, cam, stored);
    }
    return new $c_Ltrivalibs_dev_DevHandle(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c(((unregister) => (() => {
      unregister.eK();
      $m_Ltrivalibs_dev_dev$package$().od(sk);
      var fov$proxy1 = cam.aX;
      var aspect$proxy1 = cam.c9;
      var near$proxy1 = cam.cJ;
      var far$proxy1 = cam.cI;
      cam.gV(fov$proxy1, aspect$proxy1, near$proxy1, far$proxy1, initRotH, initRotV, initPos);
    }))($m_Ltrivalibs_dev_dev$package$().oa(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => {
      $m_Ltrivalibs_dev_dev$package$().oW(sk, $p_Ltrivalibs_dev_devPreserve$__encodeCam__Ltrivalibs_graphics_scene_PerspectiveCamera__sjs_js_Any(this, cam));
    }))))));
  }
});
var $d_Ltrivalibs_dev_devPreserve$ = new $TypeData().i($c_Ltrivalibs_dev_devPreserve$, "trivalibs.dev.devPreserve$", ({
  bN: 1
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
  this.t = null;
  this.iA = null;
  this.fC = null;
  this.t = data;
  this.iA = device;
  var value = (data.byteLength | 0);
  var $x_1 = device.createBuffer(({
    "size": value,
    "usage": 72
  }));
  this.fC = $x_1;
}
$p = $c_Ltrivalibs_graphics_buffers_BufferBinding.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_buffers_BufferBinding;
/** @constructor */
function $h_Ltrivalibs_graphics_buffers_BufferBinding() {
}
$h_Ltrivalibs_graphics_buffers_BufferBinding.prototype = $p;
$p.v = (function() {
  this.iA.queue.writeBuffer(this.fC, 0.0, this.t.buffer);
});
function $isArrayOf_Ltrivalibs_graphics_buffers_BufferBinding(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.M)));
}
var $d_Ltrivalibs_graphics_buffers_BufferBinding = new $TypeData().i($c_Ltrivalibs_graphics_buffers_BufferBinding, "trivalibs.graphics.buffers.BufferBinding", ({
  M: 1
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
$p.J = (function(device, floats) {
  return new $c_Ltrivalibs_graphics_buffers_BufferBinding($p_Ltrivalibs_graphics_buffers_BufferBinding$__allocate__I__Ltrivalibs_graphics_buffers_F32Array(this, floats), device);
});
var $d_Ltrivalibs_graphics_buffers_BufferBinding$ = new $TypeData().i($c_Ltrivalibs_graphics_buffers_BufferBinding$, "trivalibs.graphics.buffers.BufferBinding$", ({
  bO: 1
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
  this.iB = null;
  this.iC = 0;
  this.iB = data;
  this.iC = length;
}
$p = $c_Ltrivalibs_graphics_buffers_VertexArray.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_buffers_VertexArray;
/** @constructor */
function $h_Ltrivalibs_graphics_buffers_VertexArray() {
}
$h_Ltrivalibs_graphics_buffers_VertexArray.prototype = $p;
var $d_Ltrivalibs_graphics_buffers_VertexArray = new $TypeData().i($c_Ltrivalibs_graphics_buffers_VertexArray, "trivalibs.graphics.buffers.VertexArray", ({
  bP: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_BufferedGeometry(vertices, indices) {
  this.fD = null;
  this.eg = null;
  this.fD = vertices;
  this.eg = indices;
}
$p = $c_Ltrivalibs_graphics_geometry_BufferedGeometry.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_BufferedGeometry;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_BufferedGeometry() {
}
$h_Ltrivalibs_graphics_geometry_BufferedGeometry.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_BufferedGeometry = new $TypeData().i($c_Ltrivalibs_graphics_geometry_BufferedGeometry, "trivalibs.graphics.geometry.BufferedGeometry", ({
  bQ: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_FaceData(normal, section) {
  this.db = null;
  this.lT = 0;
  this.db = normal;
  this.lT = section;
}
$p = $c_Ltrivalibs_graphics_geometry_FaceData.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_FaceData;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_FaceData() {
}
$h_Ltrivalibs_graphics_geometry_FaceData.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_FaceData = new $TypeData().i($c_Ltrivalibs_graphics_geometry_FaceData, "trivalibs.graphics.geometry.FaceData", ({
  bR: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_Mesh(evidence$1) {
  this.eh = null;
  this.aT = null;
  this.cv = null;
  this.ej = null;
  this.ei = null;
  this.eh = evidence$1;
  this.aT = [];
  this.cv = [];
  this.ej = [];
  this.ei = ({});
}
$p = $c_Ltrivalibs_graphics_geometry_Mesh.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_Mesh;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_Mesh() {
}
$h_Ltrivalibs_graphics_geometry_Mesh.prototype = $p;
$p.m9 = (function(face, normal, section) {
  var faceIdx = (this.aT.length | 0);
  this.aT.push(face);
  this.cv.push(new $c_Ltrivalibs_graphics_geometry_FaceData(normal, section));
  var n = (face.length | 0);
  var slot = 0;
  while ((slot < n)) {
    var v = face[slot];
    var key = $m_Ltrivalibs_graphics_geometry_package$package$().nZ(this.eh.b7(v));
    if ((!(!(!(!this.ei.hasOwnProperty(key)))))) {
      this.ej[(this.ei[key] | 0)].iF.push(new $c_Ltrivalibs_graphics_geometry_PositionFaceRef(faceIdx, slot));
    } else {
      var idx = (this.ej.length | 0);
      this.ei[key] = idx;
      this.ej.push(new $c_Ltrivalibs_graphics_geometry_VertexPosition(this.eh.b7(v), [new $c_Ltrivalibs_graphics_geometry_PositionFaceRef(faceIdx, slot)]));
    }
    slot = ((1 + slot) | 0);
  }
});
$p.l4 = (function() {
  var hasQuads = false;
  var i = 0;
  while ((i < (this.aT.length | 0))) {
    if ((this.cv[i].db === null)) {
      if (((this.aT[i].length | 0) === 4)) {
        hasQuads = true;
      }
      this.cv[i].db = $m_Ltrivalibs_graphics_geometry_mesh$package$().gF(this.aT[i], this.eh);
    }
    i = ((1 + i) | 0);
  }
  return hasQuads;
});
var $d_Ltrivalibs_graphics_geometry_Mesh = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Mesh, "trivalibs.graphics.geometry.Mesh", ({
  bS: 1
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
$p.gt = (function(faces, normal, section, evidence$1) {
  var m = new $c_Ltrivalibs_graphics_geometry_Mesh(evidence$1);
  $m_Ltrivalibs_graphics_geometry_mesh$package$().ma(m, faces, normal, section, evidence$1);
  return m;
});
var $d_Ltrivalibs_graphics_geometry_Mesh$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Mesh$, "trivalibs.graphics.geometry.Mesh$", ({
  bT: 1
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
  this.dd = null;
  this.dc = 0.0;
  this.dd = normal;
  this.dc = d;
}
$p = $c_Ltrivalibs_graphics_geometry_Plane.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_Plane;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_Plane() {
}
$h_Ltrivalibs_graphics_geometry_Plane.prototype = $p;
$p.o9 = (function() {
  var a = this.dd.k;
  var b = this.dd.l;
  var c = this.dd.i;
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4((1.0 - ((2.0 * a) * a)), (((-2.0) * a) * b), (((-2.0) * a) * c), 0.0, (((-2.0) * a) * b), (1.0 - ((2.0 * b) * b)), (((-2.0) * b) * c), 0.0, (((-2.0) * a) * c), (((-2.0) * b) * c), (1.0 - ((2.0 * c) * c)), 0.0, ((2.0 * a) * this.dc), ((2.0 * b) * this.dc), ((2.0 * c) * this.dc), 1.0);
});
var $d_Ltrivalibs_graphics_geometry_Plane = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Plane, "trivalibs.graphics.geometry.Plane", ({
  bU: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_Plane$() {
  this.iD = null;
  $n_Ltrivalibs_graphics_geometry_Plane$ = this;
  this.iD = new $c_Ltrivalibs_graphics_geometry_Plane(new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0), 0.0);
}
$p = $c_Ltrivalibs_graphics_geometry_Plane$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_Plane$;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_Plane$() {
}
$h_Ltrivalibs_graphics_geometry_Plane$.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_Plane$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Plane$, "trivalibs.graphics.geometry.Plane$", ({
  bV: 1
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
  this.lU = 0;
  this.lV = 0;
  this.lU = faceIndex;
  this.lV = vertexSlot;
}
$p = $c_Ltrivalibs_graphics_geometry_PositionFaceRef.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_PositionFaceRef;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_PositionFaceRef() {
}
$h_Ltrivalibs_graphics_geometry_PositionFaceRef.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_PositionFaceRef = new $TypeData().i($c_Ltrivalibs_graphics_geometry_PositionFaceRef, "trivalibs.graphics.geometry.PositionFaceRef", ({
  bY: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_VertexPosition(position, faces) {
  this.lW = null;
  this.iF = null;
  this.lW = position;
  this.iF = faces;
}
$p = $c_Ltrivalibs_graphics_geometry_VertexPosition.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_VertexPosition;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_VertexPosition() {
}
$h_Ltrivalibs_graphics_geometry_VertexPosition.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_VertexPosition = new $TypeData().i($c_Ltrivalibs_graphics_geometry_VertexPosition, "trivalibs.graphics.geometry.VertexPosition", ({
  bZ: 1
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
$p.gB = (function(faces) {
  var count = 0;
  var fi = 0;
  while ((fi < (faces.length | 0))) {
    count = ((count + (faces[fi].length | 0)) | 0);
    fi = ((1 + fi) | 0);
  }
  return count;
});
$p.gE = (function(faces, vertexCount) {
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
    return $m_Ltrivalibs_graphics_geometry_buffers$package$().nv(idxBuf, vertexCount);
  }
});
$p.nv = (function(idxBuf, vertexCount) {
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
  c0: 1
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
$p.gF = (function(face, evidence$1) {
  return (((face.length | 0) === 3) ? $m_Ltrivalibs_graphics_geometry_polygon$package$Triangle$().gO(face, evidence$1) : $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().gO(face, evidence$1));
});
$p.ma = (function(m, faces, normal, section, evidence$1) {
  var i = 0;
  while ((i < (faces.length | 0))) {
    m.m9(faces[i], normal, section);
    i = ((1 + i) | 0);
  }
});
var $d_Ltrivalibs_graphics_geometry_mesh$package$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_mesh$package$, "trivalibs.graphics.geometry.mesh$package$", ({
  c1: 1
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
$p.nZ = (function(v) {
  var d$proxy1 = v.k;
  var p$proxy1 = ((10000.0 * d$proxy1) + 0.382);
  var $x_2 = Math.floor(p$proxy1);
  var d$proxy2 = v.l;
  var p$proxy2 = ((10000.0 * d$proxy2) + 0.382);
  var $x_1 = Math.floor(p$proxy2);
  var d$proxy3 = v.i;
  var p$proxy3 = ((10000.0 * d$proxy3) + 0.382);
  return (((((+$x_2) + ",") + (+$x_1)) + ",") + (+Math.floor(p$proxy3)));
});
var $d_Ltrivalibs_graphics_geometry_package$package$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_package$package$, "trivalibs.graphics.geometry.package$package$", ({
  c2: 1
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
$p.aL = (function(tl, bl, br, tr) {
  return [tl, bl, br, tr];
});
$p.n8 = (function(width, height, normal, tangent, pivot, uvAtPivot, f) {
  var p$proxy1 = (((normal.k * normal.k) + (normal.l * normal.l)) + (normal.i * normal.i));
  var scalar = (+Math.sqrt(p$proxy1));
  var x = (normal.k / scalar);
  var y = (normal.l / scalar);
  var z = (normal.i / scalar);
  var x$1 = 0.0;
  var y$1 = 0.0;
  var z$1 = 0.0;
  x$1 = x;
  y$1 = y;
  z$1 = z;
  var scalar$1 = (((x$1 * tangent.k) + (y$1 * tangent.l)) + (z$1 * tangent.i));
  var x$3 = (x$1 * scalar$1);
  var y$2 = (y$1 * scalar$1);
  var z$2 = (z$1 * scalar$1);
  var x$4 = 0.0;
  var y$3 = 0.0;
  var z$3 = 0.0;
  x$4 = x$3;
  y$3 = y$2;
  z$3 = z$2;
  var x$5 = (tangent.k - x$4);
  var y$4 = (tangent.l - y$3);
  var z$4 = (tangent.i - z$3);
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
  var scalar$3 = uvAtPivot.g;
  var x$17 = (x$10 * scalar$3);
  var y$16 = (y$9 * scalar$3);
  var z$16 = (z$9 * scalar$3);
  var x$18 = 0.0;
  var y$17 = 0.0;
  var z$17 = 0.0;
  x$18 = x$17;
  y$17 = y$16;
  z$17 = z$16;
  var x$19 = (pivot.k - x$18);
  var y$18 = (pivot.l - y$17);
  var z$18 = (pivot.i - z$17);
  var x$20 = 0.0;
  var y$19 = 0.0;
  var z$19 = 0.0;
  x$20 = x$19;
  y$19 = y$18;
  z$19 = z$18;
  var scalar$4 = uvAtPivot.e;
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
  var trPos = new $c_Ltrivalibs_graphics_math_cpu_Vec3((tlPos.k + x$10), (tlPos.l + y$9), (tlPos.i + z$9));
  var blPos = new $c_Ltrivalibs_graphics_math_cpu_Vec3((tlPos.k + x$16), (tlPos.l + y$15), (tlPos.i + z$15));
  var brPos = new $c_Ltrivalibs_graphics_math_cpu_Vec3((blPos.k + x$10), (blPos.l + y$9), (blPos.i + z$9));
  return $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().aL(f.cQ(tlPos, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0)), f.cQ(blPos, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 1.0)), f.cQ(brPos, new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.0, 1.0)), f.cQ(trPos, new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.0, 0.0)));
});
$p.h0 = (function(q) {
  return q[0];
});
$p.gx = (function(q) {
  return q[1];
});
$p.gy = (function(q) {
  return q[2];
});
$p.h3 = (function(q) {
  return q[3];
});
$p.gO = (function(q, evidence$1) {
  var a = evidence$1.b7(this.h0(q));
  var b = evidence$1.b7(this.gx(q));
  var c = evidence$1.b7(this.gy(q));
  var d = evidence$1.b7(this.h3(q));
  var x = (c.k - a.k);
  var y = (c.l - a.l);
  var z = (c.i - a.i);
  var x$1 = 0.0;
  var y$1 = 0.0;
  var z$1 = 0.0;
  x$1 = x;
  y$1 = y;
  z$1 = z;
  var x$2 = (d.k - b.k);
  var y$2 = (d.l - b.l);
  var z$2 = (d.i - b.i);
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
  c3: 1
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
$p.m6 = (function(tri) {
  return tri[0];
});
$p.mp = (function(tri) {
  return tri[1];
});
$p.mB = (function(tri) {
  return tri[2];
});
$p.gO = (function(tri, evidence$1) {
  var pa = evidence$1.b7(this.m6(tri));
  var pb = evidence$1.b7(this.mp(tri));
  var pc = evidence$1.b7(this.mB(tri));
  var x = (pb.k - pa.k);
  var y = (pb.l - pa.l);
  var z = (pb.i - pa.i);
  var x$1 = 0.0;
  var y$1 = 0.0;
  var z$1 = 0.0;
  x$1 = x;
  y$1 = y;
  z$1 = z;
  var x$2 = (pc.k - pa.k);
  var y$2 = (pc.l - pa.l);
  var z$2 = (pc.i - pa.i);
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
  c4: 1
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
$p.h1 = (function(x) {
  if ($isInt(x)) {
    var i = (x | 0);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), ("" + i));
  } else {
    return x;
  }
});
var $d_Ltrivalibs_graphics_lib_args$package$ = new $TypeData().i($c_Ltrivalibs_graphics_lib_args$package$, "trivalibs.graphics.lib.args$package$", ({
  c5: 1
}));
var $n_Ltrivalibs_graphics_lib_args$package$;
function $m_Ltrivalibs_graphics_lib_args$package$() {
  if ((!$n_Ltrivalibs_graphics_lib_args$package$)) {
    $n_Ltrivalibs_graphics_lib_args$package$ = new $c_Ltrivalibs_graphics_lib_args$package$();
  }
  return $n_Ltrivalibs_graphics_lib_args$package$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_lib_color_Color$kernel$() {
}
$p = $c_Ltrivalibs_graphics_lib_color_Color$kernel$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_lib_color_Color$kernel$;
/** @constructor */
function $h_Ltrivalibs_graphics_lib_color_Color$kernel$() {
}
$h_Ltrivalibs_graphics_lib_color_Color$kernel$.prototype = $p;
$p.ni = (function(h, s, l, out) {
  var p$proxy38 = ((2.0 * l) - 1.0);
  var chroma = (1.0 - (+Math.abs(p$proxy38)));
  var p$proxy39 = (h + 0.0);
  var p$proxy40 = ((6.0 * (p$proxy39 - (+Math.floor(p$proxy39)))) - 3.0);
  var p$proxy41 = ((+Math.abs(p$proxy40)) - 1.0);
  var t = ((p$proxy41 < 0.0) ? 0.0 : ((p$proxy41 > 1.0) ? 1.0 : p$proxy41));
  out.k = (l + ((s * (((t * t) * (3.0 - (2.0 * t))) - 0.5)) * chroma));
  var p$proxy42 = (h + 0.6666666666666666);
  var p$proxy43 = ((6.0 * (p$proxy42 - (+Math.floor(p$proxy42)))) - 3.0);
  var p$proxy44 = ((+Math.abs(p$proxy43)) - 1.0);
  var t$2 = ((p$proxy44 < 0.0) ? 0.0 : ((p$proxy44 > 1.0) ? 1.0 : p$proxy44));
  out.l = (l + ((s * (((t$2 * t$2) * (3.0 - (2.0 * t$2))) - 0.5)) * chroma));
  var p$proxy45 = (h + 0.3333333333333333);
  var p$proxy46 = ((6.0 * (p$proxy45 - (+Math.floor(p$proxy45)))) - 3.0);
  var p$proxy47 = ((+Math.abs(p$proxy46)) - 1.0);
  var t$3 = ((p$proxy47 < 0.0) ? 0.0 : ((p$proxy47 > 1.0) ? 1.0 : p$proxy47));
  out.i = (l + ((s * (((t$3 * t$3) * (3.0 - (2.0 * t$3))) - 0.5)) * chroma));
  return out;
});
var $d_Ltrivalibs_graphics_lib_color_Color$kernel$ = new $TypeData().i($c_Ltrivalibs_graphics_lib_color_Color$kernel$, "trivalibs.graphics.lib.color.Color$kernel$", ({
  c6: 1
}));
var $n_Ltrivalibs_graphics_lib_color_Color$kernel$;
function $m_Ltrivalibs_graphics_lib_color_Color$kernel$() {
  if ((!$n_Ltrivalibs_graphics_lib_color_Color$kernel$)) {
    $n_Ltrivalibs_graphics_lib_color_Color$kernel$ = new $c_Ltrivalibs_graphics_lib_color_Color$kernel$();
  }
  return $n_Ltrivalibs_graphics_lib_color_Color$kernel$;
}
function $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__perspective__D__D__D__D__O($thiz, fovY, aspect, near, far) {
  var p$proxy1 = (0.5 * fovY);
  var f = (1.0 / (+Math.tan(p$proxy1)));
  var infinite = (far === Infinity);
  var rInv = (1.0 / (near - far));
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4((f / aspect), 0.0, 0.0, 0.0, 0.0, f, 0.0, 0.0, 0.0, 0.0, (infinite ? (-1.0) : (far * rInv)), (-1.0), 0.0, 0.0, (infinite ? (-near) : ((near * far) * rInv)), 0.0);
}
function $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($thiz, m, x$2, other) {
  var a00 = m.bd;
  var a01 = m.be;
  var a02 = m.bf;
  var a03 = m.bg;
  var a10 = m.bh;
  var a11 = m.bi;
  var a12 = m.bj;
  var a13 = m.bk;
  var a20 = m.bl;
  var a21 = m.bm;
  var a22 = m.bn;
  var a23 = m.bo;
  var a30 = m.bp;
  var a31 = m.bq;
  var a32 = m.br;
  var a33 = m.bs;
  var b00 = other.bd;
  var b01 = other.be;
  var b02 = other.bf;
  var b03 = other.bg;
  var b10 = other.bh;
  var b11 = other.bi;
  var b12 = other.bj;
  var b13 = other.bk;
  var b20 = other.bl;
  var b21 = other.bm;
  var b22 = other.bn;
  var b23 = other.bo;
  var b30 = other.bp;
  var b31 = other.bq;
  var b32 = other.br;
  var b33 = other.bs;
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4(((((a00 * b00) + (a10 * b01)) + (a20 * b02)) + (a30 * b03)), ((((a01 * b00) + (a11 * b01)) + (a21 * b02)) + (a31 * b03)), ((((a02 * b00) + (a12 * b01)) + (a22 * b02)) + (a32 * b03)), ((((a03 * b00) + (a13 * b01)) + (a23 * b02)) + (a33 * b03)), ((((a00 * b10) + (a10 * b11)) + (a20 * b12)) + (a30 * b13)), ((((a01 * b10) + (a11 * b11)) + (a21 * b12)) + (a31 * b13)), ((((a02 * b10) + (a12 * b11)) + (a22 * b12)) + (a32 * b13)), ((((a03 * b10) + (a13 * b11)) + (a23 * b12)) + (a33 * b13)), ((((a00 * b20) + (a10 * b21)) + (a20 * b22)) + (a30 * b23)), ((((a01 * b20) + (a11 * b21)) + (a21 * b22)) + (a31 * b23)), ((((a02 * b20) + (a12 * b21)) + (a22 * b22)) + (a32 * b23)), ((((a03 * b20) + (a13 * b21)) + (a23 * b22)) + (a33 * b23)), ((((a00 * b30) + (a10 * b31)) + (a20 * b32)) + (a30 * b33)), ((((a01 * b30) + (a11 * b31)) + (a21 * b32)) + (a31 * b33)), ((((a02 * b30) + (a12 * b31)) + (a22 * b32)) + (a32 * b33)), ((((a03 * b30) + (a13 * b31)) + (a23 * b32)) + (a33 * b33)));
}
function $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__inverse__O__Ltrivalibs_graphics_math_Mat4Base__O($thiz, m, x$2) {
  var a00 = m.bd;
  var a01 = m.be;
  var a02 = m.bf;
  var a03 = m.bg;
  var a10 = m.bh;
  var a11 = m.bi;
  var a12 = m.bj;
  var a13 = m.bk;
  var a20 = m.bl;
  var a21 = m.bm;
  var a22 = m.bn;
  var a23 = m.bo;
  var a30 = m.bp;
  var a31 = m.bq;
  var a32 = m.br;
  var a33 = m.bs;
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
  this.bp = 0.0;
  this.bq = 0.0;
  this.br = 0.0;
  this.bs = 0.0;
  this.bd = m00;
  this.be = m01;
  this.bf = m02;
  this.bg = m03;
  this.bh = m10;
  this.bi = m11;
  this.bj = m12;
  this.bk = m13;
  this.bl = m20;
  this.bm = m21;
  this.bn = m22;
  this.bo = m23;
  this.bp = m30;
  this.bq = m31;
  this.br = m32;
  this.bs = m33;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Mat4.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Mat4;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Mat4() {
}
$h_Ltrivalibs_graphics_math_cpu_Mat4.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Mat4 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Mat4, "trivalibs.graphics.math.cpu.Mat4", ({
  cj: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Quat(x, y, z, w) {
  this.aA = 0.0;
  this.aB = 0.0;
  this.aC = 0.0;
  this.az = 0.0;
  this.aA = x;
  this.aB = y;
  this.aC = z;
  this.az = w;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Quat.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Quat;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Quat() {
}
$h_Ltrivalibs_graphics_math_cpu_Quat.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Quat = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Quat, "trivalibs.graphics.math.cpu.Quat", ({
  cm: 1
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
$p.n9 = (function(angle) {
  var h = (0.5 * angle);
  return new $c_Ltrivalibs_graphics_math_cpu_Quat((+Math.sin(h)), 0.0, 0.0, (+Math.cos(h)));
});
$p.na = (function(angle) {
  var h = (0.5 * angle);
  return new $c_Ltrivalibs_graphics_math_cpu_Quat(0.0, (+Math.sin(h)), 0.0, (+Math.cos(h)));
});
var $d_Ltrivalibs_graphics_math_cpu_Quat$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Quat$, "trivalibs.graphics.math.cpu.Quat$", ({
  cn: 1
}));
var $n_Ltrivalibs_graphics_math_cpu_Quat$;
function $m_Ltrivalibs_graphics_math_cpu_Quat$() {
  if ((!$n_Ltrivalibs_graphics_math_cpu_Quat$)) {
    $n_Ltrivalibs_graphics_math_cpu_Quat$ = new $c_Ltrivalibs_graphics_math_cpu_Quat$();
  }
  return $n_Ltrivalibs_graphics_math_cpu_Quat$;
}
function $f_Ltrivalibs_graphics_math_cpu_QuatImmutableOps__quatMul__O__Ltrivalibs_graphics_math_Vec4Base__O__O($thiz, q, x$2, p) {
  return new $c_Ltrivalibs_graphics_math_cpu_Quat(((((q.az * p.aA) + (q.aA * p.az)) + (q.aB * p.aC)) - (q.aC * p.aB)), ((((q.az * p.aB) - (q.aA * p.aC)) + (q.aB * p.az)) + (q.aC * p.aA)), ((((q.az * p.aC) + (q.aA * p.aB)) - (q.aB * p.aA)) + (q.aC * p.az)), ((((q.az * p.az) - (q.aA * p.aA)) - (q.aB * p.aB)) - (q.aC * p.aC)));
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec2(x, y) {
  this.g = 0.0;
  this.e = 0.0;
  this.g = x;
  this.e = y;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec2.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec2;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec2() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec2.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec2 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec2, "trivalibs.graphics.math.cpu.Vec2", ({
  cr: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec3(x, y, z) {
  this.k = 0.0;
  this.l = 0.0;
  this.i = 0.0;
  this.k = x;
  this.l = y;
  this.i = z;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec3.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec3;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec3() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec3.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec3 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec3, "trivalibs.graphics.math.cpu.Vec3", ({
  cs: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec4(x, y, z, w) {
  this.aU = 0.0;
  this.aE = 0.0;
  this.aF = 0.0;
  this.aD = 0.0;
  this.aU = x;
  this.aE = y;
  this.aF = z;
  this.aD = w;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec4.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec4;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec4() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec4.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec4 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4, "trivalibs.graphics.math.cpu.Vec4", ({
  ct: 1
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
$p.N = (function() {
  return this.a;
});
var $d_Ltrivalibs_graphics_math_gpu_Expr = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_Expr, "trivalibs.graphics.math.gpu.Expr", ({
  P: 1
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
$p.a2 = (function() {
  return new $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$10$2) => {
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), _$10$2);
  })));
});
$p.ne = (function() {
  return new $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$11$2) => {
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), _$11$2);
  })));
});
var $d_Ltrivalibs_graphics_math_gpu_LeftScalar$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_LeftScalar$, "trivalibs.graphics.math.gpu.LeftScalar$", ({
  cx: 1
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
$p.M = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(v));
});
$p.cV = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("vec3<f32>(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(v.k)) + ", ") + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(v.l)) + ", ") + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().G(v.i)) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$, "trivalibs.graphics.math.gpu.cpu_interop$package$", ({
  cA: 1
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
$p.lv = (function(tex, uv, sampler) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("textureSample(" + tex.a) + ", ") + sampler.a) + ", ") + uv.a) + ")"));
});
$p.S = (function(tex, uv, sampler) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("textureSample(" + tex.a) + ", ") + sampler.a) + ", ") + uv.a) + ")"));
});
$p.eR = (function(tex, coord) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("textureLoad(" + tex.a) + ", ") + coord.a) + ", 0)"));
});
$p.mO = (function(tex, coord) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("textureLoad(" + tex.a) + ", ") + coord.a) + ", 0)"));
});
$p.ok = (function(onFalse, onTrue, cond) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("select(" + onFalse.a) + ", ") + onTrue.a) + ", ") + cond.a) + ")"));
});
$p.n4 = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.a) + " > ") + b.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_expr$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_expr$package$, "trivalibs.graphics.math.gpu.expr$package$", ({
  cB: 1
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
  this.iK = null;
  this.iL = false;
  this.iM = null;
  this.iN = false;
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$.prototype = $p;
$p.G = (function(v) {
  var s = ("" + v);
  return (((($f_T__indexOf__I__I(s, 46) >= 0) || ($f_T__indexOf__I__I(s, 69) >= 0)) || ($f_T__indexOf__I__I(s, 101) >= 0)) ? s : (s + ".0"));
});
$p.f = (function() {
  if ((!this.iL)) {
    this.iK = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1();
    this.iL = true;
  }
  return this.iK;
});
$p.bH = (function() {
  if ((!this.iN)) {
    this.iM = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$6();
    this.iN = true;
  }
  return this.iM;
});
$p.oR = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".xy"));
});
$p.f2 = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".xz"));
});
$p.bL = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".xy"));
});
$p.ha = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".zw"));
});
$p.ck = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".xyz"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$, "trivalibs.graphics.math.gpu.float_expr$package$", ({
  cC: 1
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
$p.bF = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("vec2<i32>(" + v.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_ivec2$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_ivec2$, "trivalibs.graphics.math.gpu.ivec2$", ({
  cO: 1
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
$p.C = (function(x, y) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("vec2<f32>(" + x.a) + ", ") + y.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_vec2$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_vec2$, "trivalibs.graphics.math.gpu.vec2$", ({
  cP: 1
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
$p.S = (function(x, y, z) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("vec3<f32>(" + x.a) + ", ") + y.a) + ", ") + z.a) + ")"));
});
$p.bF = (function(scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("vec3<f32>(" + scalar.a) + ")"));
});
$p.mg = (function(scalar) {
  return this.bF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(scalar));
});
var $d_Ltrivalibs_graphics_math_gpu_vec3$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_vec3$, "trivalibs.graphics.math.gpu.vec3$", ({
  cQ: 1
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
$p.kV = (function(x, y, z, w) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((((("vec4<f32>(" + x.a) + ", ") + y.a) + ", ") + z.a) + ", ") + w.a) + ")"));
});
$p.C = (function(xyz, w) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("vec4<f32>(" + xyz.a) + ", ") + w.a) + ")"));
});
$p.S = (function(xy, z, w) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("vec4<f32>(" + xy.a) + ", ") + z.a) + ", ") + w.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_vec4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_vec4$, "trivalibs.graphics.math.gpu.vec4$", ({
  cR: 1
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
  this.iO = null;
  this.fI = null;
  this.fL = 0;
  this.fJ = 0;
  this.fK = 0;
  this.fE = null;
  this.fH = 0;
  this.fF = 0;
  this.fG = 0;
  this.cw = null;
  this.de = null;
  this.ek = null;
  this.iO = runtimePanel;
  this.fI = null;
  this.fL = (-1);
  this.fJ = (-1);
  this.fK = (-1);
  this.fE = null;
  this.fH = (-1);
  this.fF = (-1);
  this.fG = (-1);
  this.cw = [];
  this.de = [];
  this.ek = null;
}
$p = $c_Ltrivalibs_graphics_painter_BindCache.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_BindCache;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_BindCache() {
}
$h_Ltrivalibs_graphics_painter_BindCache.prototype = $p;
var $d_Ltrivalibs_graphics_painter_BindCache = new $TypeData().i($c_Ltrivalibs_graphics_painter_BindCache, "trivalibs.graphics.painter.BindCache", ({
  cS: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_BindPair(name, value) {
  this.n = null;
  this.n = value;
}
$p = $c_Ltrivalibs_graphics_painter_BindPair.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_BindPair;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_BindPair() {
}
$h_Ltrivalibs_graphics_painter_BindPair.prototype = $p;
var $d_Ltrivalibs_graphics_painter_BindPair = new $TypeData().i($c_Ltrivalibs_graphics_painter_BindPair, "trivalibs.graphics.painter.BindPair", ({
  cT: 1
}));
function $f_Ltrivalibs_graphics_painter_Bindable__$init$__V($thiz) {
  $thiz.eL(0);
  $thiz.gw(null);
  $thiz.gT(null);
}
function $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V($thiz, idx, value) {
  while ((($thiz.bG().length | 0) <= idx)) {
    $thiz.bG().push(null);
  }
  if ((!($thiz.bG()[idx] === value))) {
    $thiz.bG()[idx] = value;
    $thiz.eL(((1 + $thiz.dH()) | 0));
  }
}
function $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V($thiz, idx, pb) {
  while ((($thiz.b6().length | 0) <= idx)) {
    $thiz.b6().push(null);
  }
  var old = $thiz.b6()[idx];
  if ((old === null)) {
    var $x_1 = true;
  } else {
    var x = old.aH;
    var x$2 = pb.aH;
    var $x_1 = (!((x === null) ? (x$2 === null) : (x === x$2)));
  }
  if (((($x_1 || (old.c7 !== pb.c7)) || (old.c8 !== pb.c8)) || (old.cG !== pb.cG))) {
    $thiz.b6()[idx] = pb;
    $thiz.eL(((1 + $thiz.dH()) | 0));
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_BlendState$() {
  this.iQ = null;
  this.iP = null;
  $n_Ltrivalibs_graphics_painter_BlendState$ = this;
  this.iQ = new ($a_Ltrivalibs_graphics_painter_BlendState())(new ($a_Ltrivalibs_graphics_painter_BlendFn())("src-alpha", "one-minus-src-alpha"), new ($a_Ltrivalibs_graphics_painter_BlendFn())("one", "one-minus-src-alpha"));
  this.iP = new ($a_Ltrivalibs_graphics_painter_BlendState())(new ($a_Ltrivalibs_graphics_painter_BlendFn())("src-alpha", "one"), new ($a_Ltrivalibs_graphics_painter_BlendFn())("one", "one"));
  new ($a_Ltrivalibs_graphics_painter_BlendState())(new ($a_Ltrivalibs_graphics_painter_BlendFn())("dst", "zero"), new ($a_Ltrivalibs_graphics_painter_BlendFn())("dst-alpha", "zero"));
}
$p = $c_Ltrivalibs_graphics_painter_BlendState$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_BlendState$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_BlendState$() {
}
$h_Ltrivalibs_graphics_painter_BlendState$.prototype = $p;
var $d_Ltrivalibs_graphics_painter_BlendState$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_BlendState$, "trivalibs.graphics.painter.BlendState$", ({
  cU: 1
}));
var $n_Ltrivalibs_graphics_painter_BlendState$;
function $m_Ltrivalibs_graphics_painter_BlendState$() {
  if ((!$n_Ltrivalibs_graphics_painter_BlendState$)) {
    $n_Ltrivalibs_graphics_painter_BlendState$ = new $c_Ltrivalibs_graphics_painter_BlendState$();
  }
  return $n_Ltrivalibs_graphics_painter_BlendState$;
}
function $p_Ltrivalibs_graphics_painter_CanvasSurface$__preferredFormat__T($thiz) {
  var gpu = $m_Ltrivalibs_graphics_painter_WebGPU$().la();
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
$p.mk = (function(canvas, format) {
  return new $c_Ltrivalibs_graphics_painter_CanvasSurface(canvas, ((format === (void 0)) ? $p_Ltrivalibs_graphics_painter_CanvasSurface$__preferredFormat__T(this) : format));
});
var $d_Ltrivalibs_graphics_painter_CanvasSurface$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_CanvasSurface$, "trivalibs.graphics.painter.CanvasSurface$", ({
  cV: 1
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
  while ((i < $thiz.bX)) {
    var b = $thiz.bY[i];
    if (((format === null) && (b.bu > 0))) {
      format = b.bZ;
    }
    i = ((1 + i) | 0);
  }
  $thiz.fQ = format;
}
function $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V($thiz, index, verts, indices, widenTo32) {
  while ((($thiz.bY.length | 0) <= index)) {
    $thiz.bY.push(new $c_Ltrivalibs_graphics_painter_FormBuffers());
  }
  var b = $thiz.bY[index];
  $p_Ltrivalibs_graphics_painter_Form__uploadVertices__Ltrivalibs_graphics_painter_FormBuffers__Ltrivalibs_graphics_buffers_VertexArray__V($thiz, b, verts);
  if ((indices !== null)) {
    $p_Ltrivalibs_graphics_painter_Form__uploadIndices__Ltrivalibs_graphics_painter_FormBuffers__sjs_js_typedarray_TypedArray__Z__V($thiz, b, indices, widenTo32);
  } else {
    b.bu = 0;
    b.dg = 0;
  }
}
function $p_Ltrivalibs_graphics_painter_Form__uploadVertices__Ltrivalibs_graphics_painter_FormBuffers__Ltrivalibs_graphics_buffers_VertexArray__V($thiz, b, verts) {
  var data = verts.iB.buffer;
  var size = (data.byteLength | 0);
  var p = ((-4) & ((3 + size) | 0));
  var padded = ((p < 4) ? 4 : p);
  if (((b.bv === null) || (b.fT < padded))) {
    if ((b.bv !== null)) {
      b.bv.destroy();
    }
    b.bv = $thiz.df.j.createBuffer(({
      "size": padded,
      "usage": 40
    }));
    b.fT = padded;
  }
  $thiz.df.ab.writeBuffer(b.bv, 0.0, $p_Ltrivalibs_graphics_painter_Form__alignedData__sjs_js_typedarray_ArrayBuffer__sjs_js_typedarray_ArrayBuffer($thiz, data));
  b.em = size;
  b.cx = verts.iC;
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
    b.bZ = "uint32";
    var data = u32.buffer;
  } else if ((!(!(raw instanceof Uint16Array)))) {
    count = (raw.length | 0);
    b.bZ = "uint16";
    var data = raw.buffer;
  } else {
    count = (raw.length | 0);
    b.bZ = "uint32";
    var data = raw.buffer;
  }
  var size = (data.byteLength | 0);
  var p = ((-4) & ((3 + size) | 0));
  var padded = ((p < 4) ? 4 : p);
  if (((b.bt === null) || (b.fS < padded))) {
    if ((b.bt !== null)) {
      b.bt.destroy();
    }
    b.bt = $thiz.df.j.createBuffer(({
      "size": padded,
      "usage": 24
    }));
    b.fS = padded;
  }
  $thiz.df.ab.writeBuffer(b.bt, 0.0, $p_Ltrivalibs_graphics_painter_Form__alignedData__sjs_js_typedarray_ArrayBuffer__sjs_js_typedarray_ArrayBuffer($thiz, data));
  b.dg = size;
  b.bu = count;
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
  this.df = null;
  this.iR = null;
  this.bY = null;
  this.bX = 0;
  this.fR = null;
  this.fP = null;
  this.fQ = null;
  this.df = painter;
  this.iR = layout;
  this.bY = [];
  this.bX = 0;
  this.fR = "triangle-list";
  this.fP = "ccw";
  this.fQ = null;
}
$p = $c_Ltrivalibs_graphics_painter_Form.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Form;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Form() {
}
$h_Ltrivalibs_graphics_painter_Form.prototype = $p;
$p.om = (function(geometry, vertices, geometries, verticesAll, topology, frontFace) {
  if ((topology !== (void 0))) {
    this.fR = topology;
  }
  if ((frontFace !== (void 0))) {
    this.fP = frontFace;
  }
  if ((geometry !== (void 0))) {
    $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, 0, geometry.fD, geometry.eg, false);
    this.bX = 1;
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((vertices !== (void 0))) {
    $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, 0, vertices, null, false);
    this.bX = 1;
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((geometries !== (void 0))) {
    var use32 = false;
    var i = 0;
    while ((i < (geometries.length | 0))) {
      var idx = geometries[i].eg;
      if (((idx !== null) && (!(!(idx instanceof Uint32Array))))) {
        use32 = true;
      }
      i = ((1 + i) | 0);
    }
    i = 0;
    while ((i < (geometries.length | 0))) {
      var geo = geometries[i];
      $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, i, geo.fD, geo.eg, use32);
      i = ((1 + i) | 0);
    }
    this.bX = (geometries.length | 0);
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((verticesAll !== (void 0))) {
    var i$1 = 0;
    while ((i$1 < (verticesAll.length | 0))) {
      $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, i$1, verticesAll[i$1], null, false);
      i$1 = ((1 + i$1) | 0);
    }
    this.bX = (verticesAll.length | 0);
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Form = new $TypeData().i($c_Ltrivalibs_graphics_painter_Form, "trivalibs.graphics.painter.Form", ({
  cW: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_FormBuffers() {
  this.bv = null;
  this.fT = 0;
  this.em = 0;
  this.cx = 0;
  this.bt = null;
  this.fS = 0;
  this.dg = 0;
  this.bu = 0;
  this.bZ = null;
  this.bv = null;
  this.fT = 0;
  this.em = 0;
  this.cx = 0;
  this.bt = null;
  this.fS = 0;
  this.dg = 0;
  this.bu = 0;
  this.bZ = "uint16";
}
$p = $c_Ltrivalibs_graphics_painter_FormBuffers.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_FormBuffers;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_FormBuffers() {
}
$h_Ltrivalibs_graphics_painter_FormBuffers.prototype = $p;
var $d_Ltrivalibs_graphics_painter_FormBuffers = new $TypeData().i($c_Ltrivalibs_graphics_painter_FormBuffers, "trivalibs.graphics.painter.FormBuffers", ({
  cX: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter) {
  this.dh = null;
  this.dh = [];
}
$p = $c_Ltrivalibs_graphics_painter_InstanceList.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_InstanceList;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_InstanceList() {
}
$h_Ltrivalibs_graphics_painter_InstanceList.prototype = $p;
$p.am = (function() {
  return (this.dh.length | 0);
});
var $d_Ltrivalibs_graphics_painter_InstanceList = new $TypeData().i($c_Ltrivalibs_graphics_painter_InstanceList, "trivalibs.graphics.painter.InstanceList", ({
  cY: 1
}));
function $p_Ltrivalibs_graphics_painter_Painter__fireResize__D__D__V($thiz, w, h) {
  var k = 0;
  while ((k < ($thiz.er.length | 0))) {
    $thiz.er[k].cQ(w, h);
    k = ((1 + k) | 0);
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Ltrivalibs_graphics_painter_Shade($thiz, attribs, vertBuiltinIn, varyings, fragOut, uniforms, panels, vertWgsl, fragWgsl, helperFns) {
  var id = $thiz.c0;
  $thiz.c0 = ((1 + $thiz.c0) | 0);
  var groups = (((uniforms.F.length | 0) === 0) ? [] : [uniforms]);
  var baseWgsl = $m_Ltrivalibs_graphics_shader_schemaGen$().or(attribs, vertBuiltinIn, varyings, $m_Ltrivalibs_graphics_shader_SchemaFields$().jD, $m_Ltrivalibs_graphics_shader_SchemaFields$().jB, fragOut, groups, helperFns, vertWgsl, fragWgsl);
  var panelDecls = $m_Ltrivalibs_graphics_shader_schemaGen$().nQ(panels);
  var wgsl = ((panelDecls === "") ? baseWgsl : ((baseWgsl + "\n\n") + panelDecls));
  if ($thiz.je) {
    console.log(wgsl);
  }
  var module = $thiz.j.createShaderModule(({
    "code": wgsl
  }));
  var panelBgl = $m_Ltrivalibs_graphics_shader_schemaGen$().nP($thiz.j, panels);
  var valueBgl = (((uniforms.F.length | 0) === 0) ? null : $m_Ltrivalibs_graphics_shader_schemaGen$().mv($thiz.j, groups)[0]);
  var bgls = ((valueBgl === null) ? $p_Ltrivalibs_graphics_painter_Painter__uniformlessLayouts__Ltrivalibs_graphics_painter_GPUBindGroupLayout__sjs_js_Array($thiz, panelBgl) : ((panelBgl !== null) ? [valueBgl, panelBgl] : [valueBgl]));
  return new $c_Ltrivalibs_graphics_painter_Shade(id, module, attribs, valueBgl, panelBgl, $m_Ltrivalibs_graphics_shader_layouts$().mI($thiz.j, bgls), $m_Ltrivalibs_graphics_shader_schemaGen$().lf(uniforms), $m_Ltrivalibs_graphics_shader_schemaGen$().lf(panels));
}
function $p_Ltrivalibs_graphics_painter_Painter__makeShape__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_painter_Shade__O__O__Ltrivalibs_graphics_painter_Shape($thiz, form, shade, cullMode, blendState) {
  return new $c_Ltrivalibs_graphics_painter_Shape($thiz, form, shade).oo(cullMode, blendState);
}
function $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V($thiz, panel) {
  if (panel.by) {
    throw Error("Painter.paint: the panel is frozen");
  }
  panel.gD();
  if (panel.gW()) {
    return (void 0);
  }
  $thiz.lt(panel);
}
function $p_Ltrivalibs_graphics_painter_Painter__renderShapeOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Shape__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_Panel__V($thiz, pass, shape, depthTest, multisample, formats, panel) {
  var fmts = ((formats !== null) ? formats : $thiz.fZ);
  var blendState$1 = shape.g2;
  var topology$1 = shape.cH.fR;
  var cullMode$1 = shape.g3;
  var frontFace$1 = shape.cH.fP;
  var indexFormat$1 = shape.cH.fQ;
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_VertexLayout__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, shape.g5, blendState$1, fmts, depthTest, multisample, topology$1, cullMode$1, frontFace$1, indexFormat$1, false, shape.cH.iR);
  pass.setPipeline(pipeline);
  var form = shape.cH;
  var bufferCount = form.bX;
  var instanceCount = shape.g4.am();
  var runtimePanel = $p_Ltrivalibs_graphics_painter_Painter__runtimePanelOf__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Panel($thiz, panel);
  if ((instanceCount === 0)) {
    $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, shape, null, runtimePanel, null);
    var b = 0;
    while ((b < bufferCount)) {
      var buf = form.bY[b];
      if ((buf.cx > 0)) {
        pass.setVertexBuffer(0, buf.bv, 0.0, buf.em);
        if ((buf.bu > 0)) {
          pass.setIndexBuffer(buf.bt, buf.bZ, 0.0, buf.dg);
          pass.drawIndexed(buf.bu);
        } else {
          pass.draw(buf.cx);
        }
      }
      b = ((1 + b) | 0);
    }
  } else {
    var i = 0;
    while ((i < instanceCount)) {
      $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, shape, shape.g4.dh[i], runtimePanel, null);
      var b$2 = 0;
      while ((b$2 < bufferCount)) {
        var buf$2 = form.bY[b$2];
        if ((buf$2.cx > 0)) {
          pass.setVertexBuffer(0, buf$2.bv, 0.0, buf$2.em);
          if ((buf$2.bu > 0)) {
            pass.setIndexBuffer(buf$2.bt, buf$2.bZ, 0.0, buf$2.dg);
            pass.drawIndexed(buf$2.bu);
          } else {
            pass.draw(buf$2.cx);
          }
        }
        b$2 = ((1 + b$2) | 0);
      }
      i = ((1 + i) | 0);
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__renderLayerOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Layer__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_Panel__V($thiz, pass, layer, depthTest, multisample, formats, srcView, panel) {
  var fmts = ((formats !== null) ? formats : $thiz.fZ);
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_VertexLayout__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, layer.dj, layer.fU, fmts, depthTest, multisample, "triangle-list", "none", "ccw", null, false, null);
  pass.setPipeline(pipeline);
  var instanceCount = layer.en.am();
  var runtimePanel = $p_Ltrivalibs_graphics_painter_Painter__runtimePanelOf__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Panel($thiz, panel);
  if ((instanceCount === 0)) {
    $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, layer, null, runtimePanel, srcView);
    pass.draw(3);
  } else {
    var i = 0;
    while ((i < instanceCount)) {
      $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, layer, layer.en.dh[i], runtimePanel, srcView);
      pass.draw(3);
      i = ((1 + i) | 0);
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__runtimePanelOf__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Panel($thiz, panel) {
  return (((panel !== null) && (panel.dr > 0)) ? panel : null);
}
function $p_Ltrivalibs_graphics_painter_Painter__resolveValueSlot__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__O($thiz, shade, i, bindings, inst, runtime) {
  var fromInst = (((inst !== null) && (i < (inst.bG().length | 0))) ? inst.bG()[i] : null);
  if ((fromInst !== null)) {
    return fromInst;
  } else {
    var own = ((i < (bindings.length | 0)) ? bindings[i] : null);
    if ((own !== null)) {
      return own;
    } else {
      if ((runtime !== null)) {
        var key$proxy6 = shade.eA[i];
        var $x_1 = (!(!(!(!runtime.hasOwnProperty(key$proxy6)))));
      } else {
        var $x_1 = false;
      }
      if ($x_1) {
        var key$proxy7 = shade.eA[i];
        return runtime[key$proxy7];
      } else {
        return null;
      }
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__boundPanelSlot__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_PanelBinding($thiz, k, panelBindings, inst) {
  var fromInst = (((inst !== null) && (k < (inst.b6().length | 0))) ? inst.b6()[k] : null);
  return ((fromInst !== null) ? fromInst : ((k < (panelBindings.length | 0)) ? panelBindings[k] : null));
}
function $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, pb) {
  return (pb.cG ? pb.aH.mN() : ((pb.c8 < 0) ? pb.aH.D[pb.c7].g7 : pb.aH.D[pb.c7].ac[pb.c8]));
}
function $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, x, inst, runtimePanel, srcView) {
  var shade = x.lx();
  var owner = ((inst !== null) ? inst : x);
  var c = $p_Ltrivalibs_graphics_painter_Painter__bindCacheOf__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_BindCache($thiz, owner, runtimePanel);
  var ownVersion = owner.dH();
  var parentVersion = ((inst !== null) ? x.dH() : 0);
  var runtime = ((runtimePanel !== null) ? runtimePanel.ew : null);
  var runtimeVersion = ((runtimePanel !== null) ? runtimePanel.dr : 0);
  if ((((c.fL !== ownVersion) || (c.fJ !== parentVersion)) || (c.fK !== runtimeVersion))) {
    c.fI = $p_Ltrivalibs_graphics_painter_Painter__buildValueBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.bG(), inst, runtime);
    c.fL = ownVersion;
    c.fJ = parentVersion;
    c.fK = runtimeVersion;
  }
  var vg = c.fI;
  if ((vg !== null)) {
    pass.setBindGroup(0, vg);
  } else if ((shade.du !== null)) {
    pass.setBindGroup(0, $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroup__Ltrivalibs_graphics_painter_GPUBindGroup($thiz));
  }
  if (((((c.fH !== ownVersion) || (c.fF !== parentVersion)) || (c.fG !== runtimeVersion)) || (!$p_Ltrivalibs_graphics_painter_Painter__panelViewsCurrent__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUTextureView__Z($thiz, c, srcView)))) {
    c.fE = $p_Ltrivalibs_graphics_painter_Painter__buildPanelBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.b6(), inst, runtime, srcView, c);
    c.fH = ownVersion;
    c.fF = parentVersion;
    c.fG = runtimeVersion;
  }
  var pg = c.fE;
  if ((pg !== null)) {
    pass.setBindGroup(1, pg);
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__bindCacheOf__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_BindCache($thiz, owner, runtimePanel) {
  if ((runtimePanel === null)) {
    if ((owner.gv() === null)) {
      owner.gw(new $c_Ltrivalibs_graphics_painter_BindCache(null));
    }
    return owner.gv();
  } else {
    if ((owner.gS() === null)) {
      owner.gT([]);
    }
    var x$proxy13 = owner.gS();
    var found = null;
    var i = 0;
    while (((found === null) && (i < (x$proxy13.length | 0)))) {
      if ((x$proxy13[i].iO === runtimePanel)) {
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
  var builtSrc = c.ek;
  var current = ((builtSrc === null) || (builtSrc === srcView));
  var k = 0;
  while ((current && (k < (c.cw.length | 0)))) {
    var p = c.cw[k];
    if (((p !== null) && (p.dl !== (c.de[k] | 0)))) {
      current = false;
    }
    k = ((1 + k) | 0);
  }
  return current;
}
function $p_Ltrivalibs_graphics_painter_Painter__buildValueBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, bindings, inst, runtime) {
  if ((shade.g1 === null)) {
    return null;
  } else {
    var names = shade.eA;
    var entries = [];
    var i = 0;
    while ((i < (names.length | 0))) {
      var b = $p_Ltrivalibs_graphics_painter_Painter__resolveValueSlot__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__O($thiz, shade, i, bindings, inst, runtime);
      if ((b === null)) {
        var message$proxy2 = $p_Ltrivalibs_graphics_painter_Painter__missingBindingMessage__T__T($thiz, names[i]);
        throw Error(message$proxy2);
      }
      entries.push($p_Ltrivalibs_graphics_painter_Painter__bindingEntry__I__O__sjs_js_Dynamic($thiz, i, b));
      i = ((1 + i) | 0);
    }
    var $x_1 = $thiz.j;
    var _2 = shade.g1;
    return $x_1.createBindGroup(({
      "layout": _2,
      "entries": entries
    }));
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__buildPanelBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, panelBindings, inst, runtime, srcView, cache) {
  if ((shade.du === null)) {
    return null;
  } else {
    var names = shade.g0;
    cache.cw.length = (names.length | 0);
    cache.de.length = (names.length | 0);
    cache.ek = null;
    var entries = [];
    var k = 0;
    while ((k < (names.length | 0))) {
      var sampled = null;
      var view = null;
      var pb = $p_Ltrivalibs_graphics_painter_Painter__boundPanelSlot__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_PanelBinding($thiz, k, panelBindings, inst);
      if ((pb !== null)) {
        sampled = pb.aH;
        view = $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, pb);
      } else {
        if ((runtime !== null)) {
          var key$proxy8 = names[k];
          var $x_1 = (!(!(!(!runtime.hasOwnProperty(key$proxy8)))));
        } else {
          var $x_1 = false;
        }
        if ($x_1) {
          var key$proxy9 = names[k];
          var value = runtime[key$proxy9];
          if ((value instanceof $c_Ltrivalibs_graphics_painter_PanelBinding)) {
            sampled = value.aH;
            view = $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, value);
          } else {
            sampled = value;
            view = value.D[0].g7;
          }
        } else if ((k === 0)) {
          view = srcView;
        }
      }
      if ((view === null)) {
        var message$proxy3 = $p_Ltrivalibs_graphics_painter_Painter__missingBindingMessage__T__T($thiz, names[k]);
        throw Error(message$proxy3);
      }
      if ((sampled !== null)) {
        cache.cw[k] = sampled;
        cache.de[k] = sampled.dl;
      } else {
        cache.cw[k] = null;
        cache.de[k] = 0;
        cache.ek = view;
      }
      var value$1 = k;
      var _2 = view;
      entries.push(({
        "binding": value$1,
        "resource": _2
      }));
      k = ((1 + k) | 0);
    }
    var $x_2 = $thiz.j;
    var _2$1 = shade.du;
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
    var _2 = b.fC;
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
  var layoutId = ((vertexLayout === null) ? (-1) : vertexLayout.ju);
  var key = (((((((((((((((((shade.jn + "|") + layoutId) + "|") + $p_Ltrivalibs_graphics_painter_Painter__blendKeyStr__Ltrivalibs_graphics_painter_BlendState__T($thiz, blendState)) + "|") + formats.join(",")) + "|") + depthKey) + "|") + multisample) + "|") + topology) + "|") + cullMode) + "|") + frontFace) + stripKey);
  var cached = $thiz.fY[key];
  if ((cached !== (void 0))) {
    return cached;
  } else {
    var targets = [];
    var ti = 0;
    while ((ti < (formats.length | 0))) {
      if ((blendState === null)) {
        var f$proxy11 = formats[ti];
        var target = ({
          "format": f$proxy11
        });
      } else {
        var f$proxy12 = formats[ti];
        var target = ({
          "format": f$proxy12,
          "blend": blendState
        });
      }
      targets.push(target);
      ti = ((1 + ti) | 0);
    }
    if ((vertexLayout !== null)) {
      var _2 = shade.ez;
      var _2$1 = [$m_Ltrivalibs_graphics_shader_schemaGen$().oS(shade.jm, vertexLayout.jt)];
      var vertexDescriptor = ({
        "module": _2,
        "entryPoint": "vs_main",
        "buffers": _2$1
      });
    } else {
      var _2$2 = shade.ez;
      var vertexDescriptor = ({
        "module": _2$2,
        "entryPoint": "vs_main"
      });
    }
    var _2$3 = shade.jo;
    var _2$4 = shade.ez;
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
    var p = $thiz.j.createRenderPipeline(desc);
    $thiz.fY[key] = p;
    return p;
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.jj)) {
    $thiz.ji = $thiz.gU("linear", "linear", "linear", "clamp-to-edge", (void 0), (void 0), 1);
    $thiz.jj = true;
  }
  return $thiz.ji;
}
function $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.jb)) {
    var $x_2 = $thiz.j;
    var _2 = [];
    var $x_1 = $x_2.createBindGroupLayout(({
      "entries": _2
    }));
    $thiz.ja = $x_1;
    $thiz.jb = true;
  }
  return $thiz.ja;
}
function $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroup__Ltrivalibs_graphics_painter_GPUBindGroup($thiz) {
  if ((!$thiz.jc)) {
    var $x_2 = $thiz.j;
    var _2 = $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
    var _2$1 = [];
    var $x_1 = $x_2.createBindGroup(({
      "layout": _2,
      "entries": _2$1
    }));
    $thiz.j9 = $x_1;
    $thiz.jc = true;
  }
  return $thiz.j9;
}
function $p_Ltrivalibs_graphics_painter_Painter__uniformlessLayouts__Ltrivalibs_graphics_painter_GPUBindGroupLayout__sjs_js_Array($thiz, panelBgl) {
  return ((panelBgl !== null) ? [$p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz), panelBgl] : []);
}
function $p_Ltrivalibs_graphics_painter_Painter__blitSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.j3)) {
    $thiz.j2 = $thiz.j.createSampler(({
      "magFilter": "nearest",
      "minFilter": "nearest"
    }));
    $thiz.j3 = true;
  }
  return $thiz.j2;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.iX)) {
    var $x_2 = $thiz.j;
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
    $thiz.iW = $x_1;
    $thiz.iX = true;
  }
  return $thiz.iW;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitModule__Ltrivalibs_graphics_painter_GPUShaderModule($thiz) {
  if ((!$thiz.iZ)) {
    $thiz.iY = $thiz.j.createShaderModule(({
      "code": "\nstruct VsOut {\n  @builtin(position) pos: vec4f,\n  @location(0) uv: vec2f,\n}\n\n@vertex\nfn vs_main(@builtin(vertex_index) vi: u32) -> VsOut {\n  let x = f32((vi << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(vi & 2u) * 2.0 - 1.0;\n  var out: VsOut;\n  out.pos = vec4f(x, y, 0.0, 1.0);\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  return out;\n}\n\n@group(0) @binding(0) var blit_texture: texture_2d<f32>;\n@group(0) @binding(1) var blit_sampler: sampler;\n\n@fragment\nfn fs_main(in: VsOut) -> @location(0) vec4f {\n  return textureSample(blit_texture, blit_sampler, in.uv);\n}\n"
    }));
    $thiz.iZ = true;
  }
  return $thiz.iY;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitPipelineLayout__Ltrivalibs_graphics_painter_GPUPipelineLayout($thiz) {
  if ((!$thiz.j1)) {
    var $x_2 = $thiz.j;
    var _2 = [$p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz)];
    var $x_1 = $x_2.createPipelineLayout(({
      "bindGroupLayouts": _2
    }));
    $thiz.j0 = $x_1;
    $thiz.j1 = true;
  }
  return $thiz.j0;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, format) {
  var cached = $thiz.fV[format];
  if ((cached !== (void 0))) {
    return cached;
  } else {
    var $x_1 = $thiz.j;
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
    $thiz.fV[format] = p;
    return p;
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__sourceShade__Ltrivalibs_graphics_painter_Shade($thiz) {
  if ((!$thiz.jl)) {
    var id = $thiz.c0;
    $thiz.c0 = ((1 + $thiz.c0) | 0);
    $thiz.jk = new $c_Ltrivalibs_graphics_painter_Shade(id, $p_Ltrivalibs_graphics_painter_Painter__blitModule__Ltrivalibs_graphics_painter_GPUShaderModule($thiz), $m_Ltrivalibs_graphics_shader_SchemaFields$().aZ, null, null, $p_Ltrivalibs_graphics_painter_Painter__blitPipelineLayout__Ltrivalibs_graphics_painter_GPUPipelineLayout($thiz), ({}), ({}));
    $thiz.jl = true;
  }
  return $thiz.jk;
}
function $p_Ltrivalibs_graphics_painter_Painter__drawSource__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Panel__Z__sjs_js_Array__V($thiz, pass, panel, multisample, formats) {
  var group = panel.ey;
  if ((group === null)) {
    if (((panel.c6 === "rgba32float") && (!(!(!$thiz.j.features.has("float32-filterable")))))) {
      throw Error("Panel: drawing an rgba32float source needs the device feature 'float32-filterable'. Pass requiredFeatures = Arr(\"float32-filterable\") to Painter.init, use rgba16float, or keep the panel on the direct path (source size and format, no shapes or layers).");
    }
    var $x_1 = $thiz.j;
    var _2 = $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
    var x$proxy14 = panel.dt;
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
    panel.ey = group;
  }
  pass.setPipeline($p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_VertexLayout__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, $p_Ltrivalibs_graphics_painter_Painter__sourceShade__Ltrivalibs_graphics_painter_Shade($thiz), panel.ex, formats, panel.bx, multisample, "triangle-list", "none", "ccw", null, true, null));
  pass.setBindGroup(0, group);
  pass.draw(3);
}
function $p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.j6)) {
    var $x_2 = $thiz.j;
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
    $thiz.j5 = $x_1;
    $thiz.j6 = true;
  }
  return $thiz.j5;
}
function $p_Ltrivalibs_graphics_painter_Painter__depthResolvePipeline__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz) {
  if ((!$thiz.j8)) {
    var module = $thiz.j.createShaderModule(({
      "code": "\n@group(0) @binding(0) var ms_depth: texture_depth_multisampled_2d;\n\n@vertex\nfn vs_main(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4f {\n  let x = f32((vi << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(vi & 2u) * 2.0 - 1.0;\n  return vec4f(x, y, 0.0, 1.0);\n}\n\n@fragment\nfn fs_main(@builtin(position) pos: vec4f) -> @builtin(frag_depth) f32 {\n  return textureLoad(ms_depth, vec2i(pos.xy), 0);\n}\n"
    }));
    var $x_1 = $thiz.j;
    var _2 = [$p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz)];
    var pl = $x_1.createPipelineLayout(({
      "bindGroupLayouts": _2
    }));
    var $x_3 = $thiz.j;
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
    $thiz.j7 = $x_2;
    $thiz.j8 = true;
  }
  return $thiz.j7;
}
function $p_Ltrivalibs_graphics_painter_Painter__resolvePanelDepth__Ltrivalibs_graphics_painter_Panel__V($thiz, panel) {
  var encoder = $thiz.j.createCommandEncoder();
  var _2 = [];
  var _2$1 = panel.oi();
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
  var $x_1 = $thiz.j;
  var _2$3 = $p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
  var _2$4 = panel.l0();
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
  $thiz.ab.submit([encoder.finish()]);
}
function $p_Ltrivalibs_graphics_painter_Painter__mipBlitSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.jg)) {
    $thiz.jf = $thiz.j.createSampler(({
      "magFilter": "linear",
      "minFilter": "linear"
    }));
    $thiz.jg = true;
  }
  return $thiz.jf;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Painter(device, surface, adapter, gpu, requestedPanelFormat) {
  this.j = null;
  this.bw = null;
  this.iV = null;
  this.jd = null;
  this.ab = null;
  this.cz = null;
  this.jh = null;
  this.j4 = null;
  this.je = false;
  this.c0 = 0;
  this.eq = 0;
  this.er = null;
  this.fX = 0;
  this.fW = 0;
  this.fY = null;
  this.es = null;
  this.fZ = null;
  this.fV = null;
  this.ji = null;
  this.jj = false;
  this.ja = null;
  this.jb = false;
  this.j9 = null;
  this.jc = false;
  this.j2 = null;
  this.j3 = false;
  this.iW = null;
  this.iX = false;
  this.iY = null;
  this.iZ = false;
  this.j0 = null;
  this.j1 = false;
  this.jk = null;
  this.jl = false;
  this.j5 = null;
  this.j6 = false;
  this.j7 = null;
  this.j8 = false;
  this.jf = null;
  this.jg = false;
  this.j = device;
  this.bw = surface;
  this.iV = adapter;
  this.jd = gpu;
  this.ab = device.queue;
  if ((adapter !== null)) {
    adapter.info;
  }
  this.cz = surface.fN;
  var default$1 = ((this.cz === "rgba32float") ? "rgba32float" : "rgba16float");
  var f$proxy3 = ((requestedPanelFormat === (void 0)) ? default$1 : requestedPanelFormat);
  this.jh = ((f$proxy3 === "surface") ? this.cz : f$proxy3);
  this.j4 = [this.jh];
  this.je = false;
  this.c0 = 0;
  this.eq = 0;
  this.er = [];
  this.fX = 0;
  this.fW = 0;
  this.fY = ({});
  this.es = ({});
  this.fZ = [this.cz];
  this.fV = ({});
}
$p = $c_Ltrivalibs_graphics_painter_Painter.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Painter;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Painter() {
}
$h_Ltrivalibs_graphics_painter_Painter.prototype = $p;
$p.mD = (function() {
  var x1 = this.bw;
  if ((x1 instanceof $c_Ltrivalibs_graphics_painter_CanvasSurface)) {
    return x1.aa;
  }
  throw Error("Painter.canvas: this painter has no canvas");
});
$p.nl = (function() {
  this.bw.mF(this);
  this.bw.nK(((arg1$2, arg2$2) => {
    $p_Ltrivalibs_graphics_painter_Painter__fireResize__D__D__V(this, (arg1$2 | 0), (arg2$2 | 0));
  }));
});
$p.lP = (function() {
  return ((this.fX > 0) ? this.fX : this.bw.h8());
});
$p.le = (function() {
  return ((this.fW > 0) ? this.fW : this.bw.gJ());
});
$p.nJ = (function(cb) {
  this.er.push(cb);
  cb.cQ(this.lP(), this.le());
});
$p.gU = (function(magFilter, minFilter, mipmapFilter, addressMode, addressModeU, addressModeV, maxAnisotropy) {
  var $x_1 = this.j;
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
$p.gG = (function(geometry, vertices, geometries, verticesAll, topology, frontFace, vertex) {
  return new $c_Ltrivalibs_graphics_painter_Form(this, this.oT(vertex)).om(geometry, vertices, geometries, verticesAll, topology, frontFace);
});
$p.oT = (function(fields) {
  var key = "";
  var i = 0;
  while ((i < (fields.F.length | 0))) {
    var format = fields.aI[i].cW();
    key = ((key + ((fields.F[i] + ":") + format)) + ",");
    i = ((1 + i) | 0);
  }
  var key$proxy3 = key;
  if ((!(!(!(!this.es.hasOwnProperty(key$proxy3)))))) {
    var key$proxy4 = key;
    return this.es[key$proxy4];
  } else {
    var layout = new $c_Ltrivalibs_graphics_painter_VertexLayout(this.eq, fields);
    this.eq = ((1 + this.eq) | 0);
    var key$proxy5 = key;
    this.es[key$proxy5] = layout;
    return layout;
  }
});
$p.cg = (function(shade, blendState, mipSource, mipTarget) {
  return new $c_Ltrivalibs_graphics_painter_Layer(this, shade).on(blendState, mipSource, mipTarget);
});
$p.bK = (function(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha) {
  return new $c_Ltrivalibs_graphics_painter_Panel(this).dR(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha);
});
$p.os = (function(panel) {
  var encoder = this.j.createCommandEncoder();
  this.mw(encoder, panel, this.bw.mL(), this.cz);
  this.bw.o0(encoder);
});
$p.lt = (function(panel) {
  var msaa = panel.c4;
  var encoder = this.j.createCommandEncoder();
  var panelFormats = panel.cR();
  var colorAttachments = [];
  var t = 0;
  while ((t < panel.lE())) {
    if ((panel.et !== null)) {
      var x$proxy4 = panel.et;
      if (msaa) {
        var _2 = panel.lm(t);
        var TextureViewBundle_this = panel.D[t];
        var _2$1 = TextureViewBundle_this.ac[0];
        var value = x$proxy4.aU;
        var value$1 = x$proxy4.aE;
        var value$2 = x$proxy4.aF;
        var value$3 = x$proxy4.aD;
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
        var _2$3 = TextureViewBundle_this$2.ac[0];
        var value$4 = x$proxy4.aU;
        var value$5 = x$proxy4.aE;
        var value$6 = x$proxy4.aF;
        var value$7 = x$proxy4.aD;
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
      var _2$5 = panel.lm(t);
      var TextureViewBundle_this$3 = panel.D[t];
      var _2$6 = TextureViewBundle_this$3.ac[0];
      var attachment = ({
        "view": _2$5,
        "resolveTarget": _2$6,
        "loadOp": "load",
        "storeOp": "store"
      });
    } else {
      var TextureViewBundle_this$4 = panel.D[t];
      var _2$7 = TextureViewBundle_this$4.ac[0];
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
  if (panel.bx) {
    var _2$8 = panel.l0();
    passDesc.depthStencilAttachment = ({
      "view": _2$8,
      "depthLoadOp": "clear",
      "depthStoreOp": "store",
      "depthClearValue": 1.0
    });
  }
  var shapePass = encoder.beginRenderPass(passDesc);
  if (panel.mU()) {
    $p_Ltrivalibs_graphics_painter_Painter__drawSource__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Panel__Z__sjs_js_Array__V(this, shapePass, panel, msaa, panelFormats);
  }
  var i = 0;
  while ((i < (panel.ds.length | 0))) {
    $p_Ltrivalibs_graphics_painter_Painter__renderShapeOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Shape__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_Panel__V(this, shapePass, panel.ds[i], panel.bx, msaa, panelFormats, panel);
    i = ((1 + i) | 0);
  }
  shapePass.end();
  this.ab.submit([encoder.finish()]);
  if (panel.dm) {
    $p_Ltrivalibs_graphics_painter_Painter__resolvePanelDepth__Ltrivalibs_graphics_painter_Panel__V(this, panel);
  }
  var curEncoder = null;
  var curPass = null;
  var j = 0;
  while ((j < (panel.aV.length | 0))) {
    var layer = panel.aV[j];
    var needsPingPong = layer.nY(panel);
    if ((layer.di >= 0)) {
      if ((curPass !== null)) {
        curPass.end();
        this.ab.submit([curEncoder.finish()]);
        curPass = null;
      }
      var mipDstView = panel.D[0].ac[layer.di];
      var mipSrcView = ((layer.eo >= 0) ? panel.D[0].ac[layer.eo] : panel.gZ());
      var enc = this.j.createCommandEncoder();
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
      this.ab.submit([enc.finish()]);
    } else if (needsPingPong) {
      if ((curPass !== null)) {
        curPass.end();
        this.ab.submit([curEncoder.finish()]);
        curPass = null;
      }
      var enc$2 = this.j.createCommandEncoder();
      var _2$10 = panel.nX();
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
      $p_Ltrivalibs_graphics_painter_Painter__renderLayerOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Layer__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_Panel__V(this, ppPass, layer, false, false, panelFormats, panel.gZ(), panel);
      ppPass.end();
      this.ab.submit([enc$2.finish()]);
      panel.oF();
    } else {
      if ((curPass === null)) {
        curEncoder = this.j.createCommandEncoder();
        var $x_1 = curEncoder;
        var _2$13 = panel.gZ();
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
    this.ab.submit([curEncoder.finish()]);
  }
  var hasMipTargetLayers = false;
  var mi = 0;
  while ((mi < (panel.aV.length | 0))) {
    if ((panel.aV[mi].di >= 0)) {
      hasMipTargetLayers = true;
    }
    mi = ((1 + mi) | 0);
  }
  if (((panel.dM() > 1) && (!hasMipTargetLayers))) {
    this.gI(panel);
  }
});
$p.mw = (function(encoder, panel, dst, dstFormat) {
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
  var group = bundle.g6;
  if ((group === null)) {
    var $x_1 = this.j;
    var _2$3 = $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout(this);
    var _2$4 = bundle.ac[0];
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
    bundle.g6 = group;
  }
  pass.setPipeline($p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline(this, dstFormat));
  pass.setBindGroup(0, group);
  pass.draw(3);
  pass.end();
});
$p.gI = (function(panel) {
  var mipCount = panel.dM();
  if ((mipCount <= 1)) {
    return (void 0);
  }
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline(this, panel.cR()[0]);
  var i = 1;
  while ((i < mipCount)) {
    var srcView = panel.D[0].ac[((i - 1) | 0)];
    var dstView = panel.D[0].ac[i];
    var encoder = this.j.createCommandEncoder();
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
    var $x_1 = this.j;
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
    this.ab.submit([encoder.finish()]);
    i = ((1 + i) | 0);
  }
});
Object.defineProperty($p, "gpu", ({
  "get": (function() {
    return this.jd;
  }),
  "configurable": true
}));
Object.defineProperty($p, "adapter", ({
  "get": (function() {
    return this.iV;
  }),
  "configurable": true
}));
var $d_Ltrivalibs_graphics_painter_Painter = new $TypeData().i($c_Ltrivalibs_graphics_painter_Painter, "trivalibs.graphics.painter.Painter", ({
  d0: 1
}));
function $p_Ltrivalibs_graphics_painter_Painter$__initCanvas__Lorg_scalajs_dom_HTMLCanvasElement__O__sjs_js_Promise($thiz, canvas, panelFormat) {
  var maybeGpu = $m_Ltrivalibs_graphics_painter_WebGPU$().la();
  if ((maybeGpu === (void 0))) {
    return Promise.reject(Error("WebGPU is not supported"));
  } else {
    var surface = $m_Ltrivalibs_graphics_painter_CanvasSurface$().mk(canvas, maybeGpu.getPreferredCanvasFormat());
    var promise$proxy2 = $m_Ltrivalibs_graphics_painter_WebGPU$().of(maybeGpu, (void 0), false, (void 0), false);
    var f$proxy19 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((adapter$2) => {
      var promise$proxy1 = $m_Ltrivalibs_graphics_painter_WebGPU$().og(adapter$2, (void 0), (void 0));
      var f$proxy18 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((device$2) => $p_Ltrivalibs_graphics_painter_Painter$__createPainter__Ltrivalibs_graphics_painter_GPUDevice__Ltrivalibs_graphics_painter_Surface__Ltrivalibs_graphics_painter_GPUAdapter__Ltrivalibs_graphics_painter_GPU__O__Ltrivalibs_graphics_painter_Painter($thiz, device$2, surface, adapter$2, maybeGpu, panelFormat)));
      return promise$proxy1.then($m_sjs_js_Any$().cS(f$proxy18));
    }));
    return promise$proxy2.then($m_sjs_js_Any$().cS(f$proxy19));
  }
}
function $p_Ltrivalibs_graphics_painter_Painter$__createPainter__Ltrivalibs_graphics_painter_GPUDevice__Ltrivalibs_graphics_painter_Surface__Ltrivalibs_graphics_painter_GPUAdapter__Ltrivalibs_graphics_painter_GPU__O__Ltrivalibs_graphics_painter_Painter($thiz, device, surface, adapter, gpu, panelFormat) {
  var painter = new $c_Ltrivalibs_graphics_painter_Painter(device, surface, adapter, gpu, panelFormat);
  painter.nl();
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
$p.nk = (function(canvas, setup) {
  var promise$proxy3 = $p_Ltrivalibs_graphics_painter_Painter$__initCanvas__Lorg_scalajs_dom_HTMLCanvasElement__O__sjs_js_Promise(this, canvas, (void 0));
  return promise$proxy3.then($m_sjs_js_Any$().cS(setup));
});
var $d_Ltrivalibs_graphics_painter_Painter$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_Painter$, "trivalibs.graphics.painter.Painter$", ({
  d1: 1
}));
var $n_Ltrivalibs_graphics_painter_Painter$;
function $m_Ltrivalibs_graphics_painter_Painter$() {
  if ((!$n_Ltrivalibs_graphics_painter_Painter$)) {
    $n_Ltrivalibs_graphics_painter_Painter$ = new $c_Ltrivalibs_graphics_painter_Painter$();
  }
  return $n_Ltrivalibs_graphics_painter_Painter$;
}
function $p_Ltrivalibs_graphics_painter_Panel__sameRuntimeValue__O__O__Z($thiz, a, b) {
  return ((a === b) || (((a instanceof $c_Ltrivalibs_graphics_painter_PanelBinding) && (b instanceof $c_Ltrivalibs_graphics_painter_PanelBinding)) && ((((a.aH === b.aH) && (a.c7 === b.c7)) && (a.c8 === b.c8)) && (a.cG === b.cG))));
}
function $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V($thiz) {
  $thiz.dS();
  if (($thiz.ao !== null)) {
    $thiz.ao.destroy();
  }
  if (($thiz.cC !== null)) {
    $thiz.cC.destroy();
  }
  var depthUsage = ($thiz.c3 ? 20 : 16);
  var $x_1 = $thiz.Q.j;
  var value = $thiz.c2;
  var value$1 = $thiz.c1;
  var _2 = ({
    "width": value,
    "height": value$1
  });
  var _2$1 = ($thiz.c4 ? 4 : 1);
  var depthTex = $x_1.createTexture(({
    "size": _2,
    "format": "depth24plus",
    "usage": depthUsage,
    "sampleCount": _2$1
  }));
  $thiz.ao = depthTex;
  $thiz.cA = depthTex.createView();
  if (($thiz.c3 && $thiz.c4)) {
    var $x_2 = $thiz.Q.j;
    var value$2 = $thiz.c2;
    var value$3 = $thiz.c1;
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
    $thiz.cC = resTex;
    $thiz.cD = resTex.createView();
    $thiz.dm = true;
  } else {
    $thiz.cC = null;
    $thiz.cD = null;
    $thiz.dm = false;
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz) {
  var i = 0;
  while ((i < ($thiz.aV.length | 0))) {
    if ($thiz.aV[i].li()) {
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
  return ((((((((((($thiz.ap.length | 0) > 0) ? $thiz.ap.join(",") : ($thiz.aj ? $thiz.c5 : "default")) + "|") + $thiz.c4) + "|") + $thiz.bx) + "|") + $thiz.cB) + "|") + $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz));
}
function $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz) {
  return ($thiz.aj ? 23 : 20);
}
function $p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z($thiz, w, h) {
  return ((((w !== $thiz.c2) || (h !== $thiz.c1)) || $thiz.dq) || (($thiz.dk & $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz)) !== $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz)));
}
function $p_Ltrivalibs_graphics_painter_Panel__reallocate__I__I__V($thiz, w, h) {
  var d = 0;
  while ((d < ($thiz.a4.length | 0))) {
    $thiz.a4[d].destroy();
    d = ((1 + d) | 0);
  }
  d = 0;
  while ((d < ($thiz.bz.length | 0))) {
    $thiz.bz[d].destroy();
    d = ((1 + d) | 0);
  }
  if (((!$thiz.bx) && ($thiz.ao !== null))) {
    $thiz.ao.destroy();
    $thiz.ao = null;
    $thiz.cA = null;
  }
  $thiz.c2 = w;
  $thiz.c1 = h;
  $thiz.dk = $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz);
  $thiz.dq = false;
  var mipCount = $thiz.dM();
  var fmts = $thiz.cR();
  var hasPong = $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz);
  $thiz.a4 = [];
  $thiz.D = [];
  $thiz.bz = [];
  $thiz.dp = [];
  var i = 0;
  while ((i < (fmts.length | 0))) {
    var fmt = fmts[i];
    var $x_1 = $thiz.Q.j;
    var _2 = ({
      "width": w,
      "height": h
    });
    var value = $thiz.dk;
    var tex = $x_1.createTexture(({
      "size": _2,
      "format": fmt,
      "usage": value,
      "mipLevelCount": mipCount
    }));
    $thiz.a4.push(tex);
    $thiz.D.push($p_Ltrivalibs_graphics_painter_Panel__buildViews__Ltrivalibs_graphics_painter_GPUTexture__I__Ltrivalibs_graphics_painter_TextureViewBundle($thiz, tex, mipCount));
    if ($thiz.c4) {
      var $x_2 = $thiz.Q.j;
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
      $thiz.bz.push(msaaTex);
      $thiz.dp.push(msaaTex.createView());
    }
    i = ((1 + i) | 0);
  }
  if (hasPong) {
    var $x_3 = $thiz.Q.j;
    var _2$2 = ({
      "width": w,
      "height": h
    });
    var f$proxy7 = fmts[0];
    var value$1 = $thiz.dk;
    var pongTex = $x_3.createTexture(({
      "size": _2$2,
      "format": f$proxy7,
      "usage": value$1,
      "mipLevelCount": mipCount
    }));
    $thiz.a4.push(pongTex);
    $thiz.D.push($p_Ltrivalibs_graphics_painter_Panel__buildViews__Ltrivalibs_graphics_painter_GPUTexture__I__Ltrivalibs_graphics_painter_TextureViewBundle($thiz, pongTex, mipCount));
  }
  if ($thiz.bx) {
    $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V($thiz);
  }
  $thiz.dS();
}
function $p_Ltrivalibs_graphics_painter_Panel__noteSource__sjs_js_Object__V($thiz, source) {
  $thiz.aj = true;
  if ($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().lh(source)) {
    $m_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$().oQ(source, "Panel.set(source)");
    $thiz.ar = (source.width | 0);
    $thiz.aq = (source.height | 0);
    $thiz.c5 = source.format;
    $thiz.c6 = $thiz.c5;
  } else {
    $thiz.ar = $p_Ltrivalibs_graphics_painter_sources$package$TextureSource$__size__sjs_js_Object__T__T__T__T__I($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$(), source, "videoWidth", "naturalWidth", "displayWidth", "width");
    $thiz.aq = $p_Ltrivalibs_graphics_painter_sources$package$TextureSource$__size__sjs_js_Object__T__T__T__T__I($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$(), source, "videoHeight", "naturalHeight", "displayHeight", "height");
    if ((($thiz.ar <= 0) || ($thiz.aq <= 0))) {
      throw Error("Panel.set(source): the image has no size yet \u2014 an <img> still loading, or a <video> before its first frame");
    }
    $thiz.c5 = "rgba8unorm";
    $thiz.c6 = $thiz.cR()[0];
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__uploadSource__sjs_js_Object__V($thiz, source) {
  if ($thiz.eO()) {
    $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
    $thiz.aW = false;
    $thiz.gD();
    $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().lH($thiz.Q.ab, source, $thiz.a4[0], $thiz.ar, $thiz.aq, $thiz.eu, $thiz.ev);
    $thiz.aW = true;
    if (($thiz.dM() > 1)) {
      $thiz.Q.gI($thiz);
    }
  } else {
    $thiz.aW = false;
    var current = $thiz.aG;
    if (((((current === null) || ((current.width | 0) !== $thiz.ar)) || ((current.height | 0) !== $thiz.aq)) || (current.format !== $thiz.c6))) {
      $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
      var $x_1 = $thiz.Q.j;
      var value = $thiz.ar;
      var value$1 = $thiz.aq;
      var _2 = ({
        "width": value,
        "height": value$1
      });
      var f$proxy10 = $thiz.c6;
      var tex = $x_1.createTexture(({
        "size": _2,
        "format": f$proxy10,
        "usage": 23
      }));
      $thiz.aG = tex;
      $thiz.dt = tex.createView();
    }
    $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().lH($thiz.Q.ab, source, $thiz.aG, $thiz.ar, $thiz.aq, $thiz.eu, $thiz.ev);
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__releaseSource__V($thiz) {
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.aW = false;
}
function $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz) {
  if (($thiz.aG !== null)) {
    $thiz.aG.destroy();
  }
  $thiz.aG = null;
  $thiz.dt = null;
  $thiz.ey = null;
}
function $p_Ltrivalibs_graphics_painter_Panel__adoptSlot0AsSource__V($thiz) {
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.aG = $thiz.a4.shift();
  var TextureViewBundle_this = $thiz.D.shift();
  $thiz.dt = TextureViewBundle_this.ac[0];
  $thiz.aW = false;
  $thiz.dq = true;
  $thiz.dS();
}
function $p_Ltrivalibs_graphics_painter_Panel__restoreSourceToSlot0__V($thiz) {
  var encoder = $thiz.Q.j.createCommandEncoder();
  var x$proxy11 = $thiz.aG;
  var _2 = $thiz.a4[0];
  var value = $thiz.ar;
  var value$1 = $thiz.aq;
  encoder.copyTextureToTexture(({
    "texture": x$proxy11
  }), ({
    "texture": _2
  }), ({
    "width": value,
    "height": value$1
  }));
  $thiz.Q.ab.submit([encoder.finish()]);
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.aW = true;
  if (($thiz.dM() > 1)) {
    $thiz.Q.gI($thiz);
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
  this.Q = null;
  this.cF = 0;
  this.cE = 0;
  this.et = null;
  this.bx = false;
  this.c4 = false;
  this.cB = 0;
  this.ap = null;
  this.ds = null;
  this.aV = null;
  this.ex = null;
  this.dn = false;
  this.eu = false;
  this.ev = false;
  this.ew = null;
  this.dr = 0;
  this.dl = 0;
  this.a4 = null;
  this.D = null;
  this.ao = null;
  this.cA = null;
  this.c3 = false;
  this.cC = null;
  this.cD = null;
  this.dm = false;
  this.bz = null;
  this.dp = null;
  this.c2 = 0;
  this.c1 = 0;
  this.dk = 0;
  this.dq = false;
  this.by = false;
  this.aj = false;
  this.ar = 0;
  this.aq = 0;
  this.c5 = null;
  this.c6 = null;
  this.aW = false;
  this.aG = null;
  this.dt = null;
  this.ey = null;
  this.Q = painter;
  this.cF = 0;
  this.cE = 0;
  this.et = null;
  this.bx = false;
  this.c4 = false;
  this.cB = 1;
  this.ap = [];
  this.ds = [];
  this.aV = [];
  this.ex = null;
  this.dn = false;
  this.eu = false;
  this.ev = false;
  this.ew = ({});
  this.dr = 0;
  this.dl = 0;
  this.a4 = [];
  this.D = [];
  this.ao = null;
  this.cA = null;
  this.c3 = false;
  this.cC = null;
  this.cD = null;
  this.dm = false;
  this.bz = [];
  this.dp = [];
  this.c2 = 0;
  this.c1 = 0;
  this.dk = 0;
  this.dq = false;
  this.by = false;
  this.aj = false;
  this.ar = 0;
  this.aq = 0;
  this.c5 = "rgba8unorm";
  this.c6 = "rgba8unorm";
  this.aW = false;
  this.aG = null;
  this.dt = null;
  this.ey = null;
}
$p = $c_Ltrivalibs_graphics_painter_Panel.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Panel;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Panel() {
}
$h_Ltrivalibs_graphics_painter_Panel.prototype = $p;
$p.h8 = (function() {
  return (this.by ? this.c2 : ((this.cF > 0) ? this.cF : ((this.aj && (!this.dn)) ? this.ar : $doubleToInt(this.Q.lP()))));
});
$p.gJ = (function() {
  return (this.by ? this.c1 : ((this.cE > 0) ? this.cE : ((this.aj && (!this.dn)) ? this.aq : $doubleToInt(this.Q.le()))));
});
$p.dM = (function() {
  if ((this.cB === 0)) {
    var p$proxy1 = this.c2;
    var other$proxy1 = this.c1;
    var maxDim = ((p$proxy1 > other$proxy1) ? p$proxy1 : other$proxy1);
    if ((maxDim <= 0)) {
      return 1;
    } else {
      var p$proxy2 = maxDim;
      return ((1 + $doubleToInt(((+Math.log(p$proxy2)) / (+Math.log(2.0))))) | 0);
    }
  } else {
    return this.cB;
  }
});
$p.cR = (function() {
  return (((this.ap.length | 0) > 0) ? this.ap : (this.aj ? [this.c5] : this.Q.j4));
});
$p.gW = (function() {
  return ((((this.aj && ((this.ds.length | 0) === 0)) && ((this.aV.length | 0) === 0)) && (this.ex === null)) && (!this.dn));
});
$p.eO = (function() {
  return ((((this.gW() && ((this.cF === 0) || (this.cF === this.ar))) && ((this.cE === 0) || (this.cE === this.aq))) && ((this.ap.length | 0) <= 1)) && (this.cR()[0] === this.c6));
});
$p.mU = (function() {
  return (this.aj && (!this.eO()));
});
$p.lE = (function() {
  return (this.cR().length | 0);
});
$p.gZ = (function() {
  var TextureViewBundle_this = this.D[0];
  return TextureViewBundle_this.ac[0];
});
$p.nX = (function() {
  var TextureViewBundle_this = this.D[1];
  return TextureViewBundle_this.ac[0];
});
$p.l0 = (function() {
  return this.cA;
});
$p.oi = (function() {
  return this.cD;
});
$p.lm = (function(index) {
  return this.dp[index];
});
$p.oF = (function() {
  var t = this.a4[0];
  this.a4[0] = this.a4[1];
  this.a4[1] = t;
  var sv = this.D[0];
  this.D[0] = this.D[1];
  this.D[1] = sv;
  this.dS();
});
$p.dS = (function() {
  this.dl = ((1 + this.dl) | 0);
});
$p.lw = (function(name, value) {
  var bindings = this.ew;
  if (((!(!(!(!(!bindings.hasOwnProperty(name)))))) || (!$p_Ltrivalibs_graphics_painter_Panel__sameRuntimeValue__O__O__Z(this, bindings[name], value)))) {
    bindings[name] = value;
    this.dr = ((1 + this.dr) | 0);
  }
});
$p.mN = (function() {
  if ((this.by && (!this.c3))) {
    throw Error("Panel: a frozen panel keeps its depth only if it was sampled before freeze(). Bind binding(depth = true) before freezing.");
  }
  if (((!this.c3) && (this.ao !== null))) {
    this.c3 = true;
    $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V(this);
  }
  return ((this.cD !== null) ? this.cD : this.cA);
});
$p.dR = (function(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha) {
  if (this.by) {
    throw Error("Panel.set: the panel is frozen");
  }
  var allocationBefore = $p_Ltrivalibs_graphics_painter_Panel__allocationKey__T(this);
  if ((width !== (void 0))) {
    var v = (width | 0);
    this.cF = v;
  }
  if ((height !== (void 0))) {
    var v$1 = (height | 0);
    this.cE = v$1;
  }
  if ((clearColor !== (void 0))) {
    this.et = ((clearColor === null) ? null : new $c_Ltrivalibs_graphics_math_cpu_Vec4(clearColor.aU, clearColor.aE, clearColor.aF, clearColor.aD));
  }
  if ((depthTest !== (void 0))) {
    var v$2 = (!(!depthTest));
    this.bx = v$2;
  }
  if ((multisample !== (void 0))) {
    var v$3 = (!(!multisample));
    this.c4 = v$3;
  }
  if ((mips !== (void 0))) {
    if ((!(!mips))) {
      this.cB = 0;
    }
  }
  if ((mipLevels !== (void 0))) {
    var v$5 = (mipLevels | 0);
    if ((v$5 > 0)) {
      this.cB = v$5;
    }
  }
  var x$1 = ((formats === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy1$1__O__O(this, format) : formats);
  if ((x$1 !== (void 0))) {
    var len = (x$1.length | 0);
    var res = new Array(len);
    var i = 0;
    while ((i < len)) {
      var $x_1 = i;
      var x0 = x$1[i];
      res[$x_1] = ((x0 === "surface") ? this.Q.cz : x0);
      i = ((1 + i) | 0);
    }
    this.ap = res;
  }
  var x$2 = ((shapes === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy2$1__O__O(this, shape) : shapes);
  if ((x$2 !== (void 0))) {
    this.ds = x$2;
  }
  var x$3 = ((layers === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy3$1__O__O(this, layer) : layers);
  if ((x$3 !== (void 0))) {
    this.aV = x$3;
  }
  if ((sourceBlend !== (void 0))) {
    this.ex = sourceBlend;
  }
  if ((followSurface !== (void 0))) {
    var v$6 = (!(!followSurface));
    this.dn = v$6;
  }
  if ((flipY !== (void 0))) {
    var v$7 = (!(!flipY));
    this.eu = v$7;
  }
  if ((premultipliedAlpha !== (void 0))) {
    var v$8 = (!(!premultipliedAlpha));
    this.ev = v$8;
  }
  if ((source !== (void 0))) {
    if ((source === null)) {
      if ((this.aj && ((this.ap.length | 0) === 0))) {
        this.ap = [this.c5];
      }
      this.aj = false;
    } else {
      $p_Ltrivalibs_graphics_painter_Panel__noteSource__sjs_js_Object__V(this, source);
    }
  }
  if ((((this.ap.length | 0) > 1) && $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z(this))) {
    throw Error("Panel: MRT (multiple formats) cannot host auto-pong layers. Chain a single-format panel for post-processing instead.");
  }
  if ((((this.ap.length | 0) > 1) && this.aj)) {
    throw Error("Panel: MRT (multiple formats) cannot have a source. Bind the source panel as a texture of the MRT shapes instead.");
  }
  if (($p_Ltrivalibs_graphics_painter_Panel__allocationKey__T(this) !== allocationBefore)) {
    this.dq = true;
  }
  if ((source !== (void 0))) {
    if ((source === null)) {
      $p_Ltrivalibs_graphics_painter_Panel__releaseSource__V(this);
    } else {
      $p_Ltrivalibs_graphics_painter_Panel__uploadSource__sjs_js_Object__V(this, source);
    }
  }
  if (this.gW()) {
    this.gD();
    if ((!this.eO())) {
      this.Q.lt(this);
    }
  }
  return this;
});
$p.n7 = (function() {
  if ((!this.by)) {
    this.by = true;
    var d = 0;
    while ((d < (this.bz.length | 0))) {
      this.bz[d].destroy();
      d = ((1 + d) | 0);
    }
    this.bz = [];
    this.dp = [];
    while (((this.a4.length | 0) > this.lE())) {
      this.a4.pop().destroy();
      this.D.pop();
    }
    var keepDepth = (this.c3 && (this.cC === null));
    if (((this.ao !== null) && (!keepDepth))) {
      this.ao.destroy();
      this.ao = null;
      this.cA = null;
    }
    this.dm = false;
    $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V(this);
    this.dS();
  }
  return this;
});
$p.gD = (function() {
  var w = this.h8();
  var h = this.gJ();
  var direct = this.eO();
  if ((this.aW && ((!direct) || $p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z(this, w, h)))) {
    $p_Ltrivalibs_graphics_painter_Panel__adoptSlot0AsSource__V(this);
  }
  if ($p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z(this, w, h)) {
    $p_Ltrivalibs_graphics_painter_Panel__reallocate__I__I__V(this, w, h);
  }
  if (((direct && (!this.aW)) && (this.aG !== null))) {
    $p_Ltrivalibs_graphics_painter_Panel__restoreSourceToSlot0__V(this);
  }
});
var $d_Ltrivalibs_graphics_painter_Panel = new $TypeData().i($c_Ltrivalibs_graphics_painter_Panel, "trivalibs.graphics.painter.Panel", ({
  d2: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_PanelBinding(panel, index, mipLevel, depth) {
  this.aH = null;
  this.c7 = 0;
  this.c8 = 0;
  this.cG = false;
  this.aH = panel;
  this.c7 = index;
  this.c8 = mipLevel;
  this.cG = depth;
}
$p = $c_Ltrivalibs_graphics_painter_PanelBinding.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_PanelBinding;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_PanelBinding() {
}
$h_Ltrivalibs_graphics_painter_PanelBinding.prototype = $p;
function $isArrayOf_Ltrivalibs_graphics_painter_PanelBinding(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.S)));
}
var $d_Ltrivalibs_graphics_painter_PanelBinding = new $TypeData().i($c_Ltrivalibs_graphics_painter_PanelBinding, "trivalibs.graphics.painter.PanelBinding", ({
  S: 1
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
  this.jn = 0;
  this.ez = null;
  this.jm = null;
  this.g1 = null;
  this.du = null;
  this.jo = null;
  this.eA = null;
  this.g0 = null;
  this.jn = id;
  this.ez = shaderModule;
  this.jm = attribs;
  this.g1 = valueBindGroupLayout;
  this.du = panelBindGroupLayout;
  this.jo = pipelineLayout;
  this.eA = $p_Ltrivalibs_graphics_painter_Shade__slotNames__sjs_js_Dictionary__sjs_js_Array(this, uniformIndices);
  this.g0 = $p_Ltrivalibs_graphics_painter_Shade__slotNames__sjs_js_Dictionary__sjs_js_Array(this, panelIndices);
}
$p = $c_Ltrivalibs_graphics_painter_Shade.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Shade;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Shade() {
}
$h_Ltrivalibs_graphics_painter_Shade.prototype = $p;
var $d_Ltrivalibs_graphics_painter_Shade = new $TypeData().i($c_Ltrivalibs_graphics_painter_Shade, "trivalibs.graphics.painter.Shade", ({
  d3: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_TextureViewBundle(perMip, sampling) {
  this.ac = null;
  this.g7 = null;
  this.g6 = null;
  this.ac = perMip;
  this.g7 = sampling;
  this.g6 = null;
}
$p = $c_Ltrivalibs_graphics_painter_TextureViewBundle.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_TextureViewBundle;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_TextureViewBundle() {
}
$h_Ltrivalibs_graphics_painter_TextureViewBundle.prototype = $p;
var $d_Ltrivalibs_graphics_painter_TextureViewBundle = new $TypeData().i($c_Ltrivalibs_graphics_painter_TextureViewBundle, "trivalibs.graphics.painter.TextureViewBundle", ({
  d6: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_VertexLayout(id, fields) {
  this.ju = 0;
  this.jt = null;
  this.ju = id;
  this.jt = fields;
}
$p = $c_Ltrivalibs_graphics_painter_VertexLayout.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_VertexLayout;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_VertexLayout() {
}
$h_Ltrivalibs_graphics_painter_VertexLayout.prototype = $p;
var $d_Ltrivalibs_graphics_painter_VertexLayout = new $TypeData().i($c_Ltrivalibs_graphics_painter_VertexLayout, "trivalibs.graphics.painter.VertexLayout", ({
  d7: 1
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
$p.la = (function() {
  return (((typeof navigator) === "undefined") ? (void 0) : navigator.gpu);
});
$p.nd = (function(canvas) {
  return canvas.getContext("webgpu");
});
$p.of = (function(gpu, powerPreference, forceFallbackAdapter, requireAdapter, logAdapter) {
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
      throw Error("Failed to get WebGPU adapter");
    } else {
      return value$2;
    }
  }));
  var f$proxy1 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((adapter$2) => {
    if (logAdapter) {
      var s = ("WebGPU adapter: " + this.l1(adapter$2.info));
      console.log(s);
    }
    if ((requireAdapter !== (void 0))) {
      if ((!(!(!requireAdapter(adapter$2.info))))) {
        var message$proxy1 = ("WebGPU adapter rejected by requireAdapter: " + this.l1(adapter$2.info));
        throw Error(message$proxy1);
      }
    }
    return adapter$2;
  }));
  return promise$proxy2.then($m_sjs_js_Any$().cS(f$proxy1));
});
$p.og = (function(adapter, requiredFeatures, requiredLimits) {
  var descriptor = ({});
  if ((requiredFeatures !== (void 0))) {
    descriptor.requiredFeatures = requiredFeatures;
  }
  if ((requiredLimits !== (void 0))) {
    descriptor.requiredLimits = requiredLimits;
  }
  return adapter.requestDevice(descriptor);
});
$p.l1 = (function(info) {
  return ((info === (void 0)) ? "(no adapter info)" : ((((((info.vendor + " / ") + info.architecture) + " / ") + info.device) + " / ") + info.description));
});
var $d_Ltrivalibs_graphics_painter_WebGPU$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_WebGPU$, "trivalibs.graphics.painter.WebGPU$", ({
  d8: 1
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
$p.nr = (function(data) {
  return (data.length | 0);
});
$p.nw = (function(format, data) {
  return ((format === "rgba8unorm") ? (!(!(data instanceof Uint8Array))) : ((format === "rgba32float") ? (!(!(data instanceof Float32Array))) : (((typeof Float16Array) !== "undefined") && (!(!(data instanceof Float16Array))))));
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelData$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelData$, "trivalibs.graphics.painter.pixels$package$PixelData$", ({
  d9: 1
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
  this.lZ = null;
  this.lX = null;
  this.lY = null;
  this.lZ = "rgba8unorm";
  this.lX = "rgba16float";
  this.lY = "rgba32float";
}
$p = $c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$() {
}
$h_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$.prototype = $p;
$p.kW = (function(f) {
  return ((f === "rgba8unorm") ? 4 : ((f === "rgba16float") ? 8 : ((f === "rgba32float") ? 16 : 0)));
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$, "trivalibs.graphics.painter.pixels$package$PixelFormat$", ({
  da: 1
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
$p.oQ = (function(target, where) {
  var width = (target.width | 0);
  var height = (target.height | 0);
  var format = target.format;
  if (($m_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$().kW(format) === 0)) {
    var message$proxy3 = (((where + ": unsupported pixel target format '") + format) + "'; use rgba8unorm, rgba16float or rgba32float");
    throw Error(message$proxy3);
  }
  if ((!((width > 0) && (height > 0)))) {
    var message$proxy4 = ((((where + ": invalid pixel target size ") + width) + "\u00d7") + height);
    throw Error(message$proxy4);
  }
  if ((!(!("frames" in target)))) {
    var arg = target.frames;
    if ((!(!(!Array.isArray(arg))))) {
      var message$proxy5 = (where + ": PixelFrames.frames must be an array");
      throw Error(message$proxy5);
    }
  } else {
    var data = target.data;
    if (((data === (void 0)) || (!$m_Ltrivalibs_graphics_painter_pixels$package$PixelData$().nw(format, data)))) {
      var message$proxy6 = (((where + ": PixelImage.data must be the array type of '") + format) + "' (Uint8Array / Float16Array / Float32Array)");
      throw Error(message$proxy6);
    }
    var length = $m_Ltrivalibs_graphics_painter_pixels$package$PixelData$().nr(data);
    if ((length !== (Math.imul(width, height) << 2))) {
      var message$proxy7 = ((((where + ": PixelImage.data length ") + length) + " is not width \u00b7 height \u00b7 4 = ") + (Math.imul(width, height) << 2));
      throw Error(message$proxy7);
    }
  }
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$, "trivalibs.graphics.painter.pixels$package$PixelTarget$", ({
  db: 1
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
$p.lh = (function(source) {
  return ((!(!("data" in source))) && (!(!("format" in source))));
});
$p.lH = (function(queue, source, texture, width, height, flipY, premultipliedAlpha) {
  if (this.lh(source)) {
    var data = source.data;
    var $x_1 = data.buffer;
    var value = (data.byteOffset | 0);
    var value$1 = Math.imul(width, $m_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$().kW(source.format));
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
  dc: 1
}));
var $n_Ltrivalibs_graphics_painter_sources$package$TextureSource$;
function $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$() {
  if ((!$n_Ltrivalibs_graphics_painter_sources$package$TextureSource$)) {
    $n_Ltrivalibs_graphics_painter_sources$package$TextureSource$ = new $c_Ltrivalibs_graphics_painter_sources$package$TextureSource$();
  }
  return $n_Ltrivalibs_graphics_painter_sources$package$TextureSource$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController(cam, in$1, sensitivity, speed, fly) {
  this.jv = null;
  this.T = null;
  this.g8 = 0.0;
  this.jx = 0.0;
  this.jw = false;
  this.jv = cam;
  this.T = in$1;
  this.g8 = sensitivity;
  this.jx = speed;
  this.jw = fly;
}
$p = $c_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController;
/** @constructor */
function $h_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController() {
}
$h_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController.prototype = $p;
$p.ci = (function(tpf) {
  var dist = ((this.jx * tpf) / 1000.0);
  var forward = 0.0;
  if (((this.T.a6.au("KeyW") || this.T.a6.au("ArrowUp")) || (this.T.gj.cd && (this.T.a6.lp() === 1)))) {
    forward = (forward + dist);
  }
  if ((((this.T.a6.au("KeyS") || this.T.a6.au("ArrowDown")) || this.T.a6.no(2)) || (this.T.a6.lp() >= 2))) {
    forward = (forward - dist);
  }
  var left = 0.0;
  if ((this.T.a6.au("KeyA") || this.T.a6.au("ArrowLeft"))) {
    left = (left + dist);
  }
  if ((this.T.a6.au("KeyD") || this.T.a6.au("ArrowRight"))) {
    left = (left - dist);
  }
  var up = 0.0;
  if (this.jw) {
    if (this.T.a6.au("Space")) {
      up = (up + dist);
    }
    if ((this.T.a6.au("ShiftLeft") || this.T.a6.au("ShiftRight"))) {
      up = (up - dist);
    }
  }
  var drag = this.T.gi.mM();
  var deltaH = (((+drag.R()) * this.g8) / 1000.0);
  var deltaV = (((+drag.X()) * this.g8) / 1000.0);
  this.jv.nB(forward, left, up, deltaH, deltaV);
});
var $d_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController = new $TypeData().i($c_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController, "trivalibs.graphics.scene.BasicFirstPersonCameraController", ({
  dd: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_scene_PerspectiveCamera(fov, aspect, near, far, rotH, rotV, pos, proj) {
  this.aX = 0.0;
  this.c9 = 0.0;
  this.cJ = 0.0;
  this.cI = 0.0;
  this.ae = 0.0;
  this.aY = 0.0;
  this.L = null;
  this.eC = null;
  this.aX = fov;
  this.c9 = aspect;
  this.cJ = near;
  this.cI = far;
  this.ae = rotH;
  this.aY = rotV;
  this.L = pos;
  this.eC = proj;
}
$p = $c_Ltrivalibs_graphics_scene_PerspectiveCamera.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_scene_PerspectiveCamera;
/** @constructor */
function $h_Ltrivalibs_graphics_scene_PerspectiveCamera() {
}
$h_Ltrivalibs_graphics_scene_PerspectiveCamera.prototype = $p;
$p.gV = (function(fov, aspect, near, far, rotH, rotV, pos) {
  var needsProj = ((((fov !== this.aX) || (aspect !== this.c9)) || (near !== this.cJ)) || (far !== this.cI));
  this.aX = fov;
  this.c9 = aspect;
  this.cJ = near;
  this.cI = far;
  if ((rotH !== this.ae)) {
    this.ae = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().h6(rotH);
  }
  if ((rotV !== this.aY)) {
    this.aY = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().h4(rotV);
  }
  this.L = pos;
  if (needsProj) {
    this.eC = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__perspective__D__D__D__D__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().h5(this.aX, this.c9), aspect, near, far);
  }
});
$p.nB = (function(forward, left, up, deltaH, deltaV) {
  if ((deltaH !== 0.0)) {
    this.ae = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().h6((this.ae + deltaH));
  }
  if ((deltaV !== 0.0)) {
    this.aY = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().h4((this.aY + deltaV));
  }
  if ((up !== 0.0)) {
    this.L = new $c_Ltrivalibs_graphics_math_cpu_Vec3(this.L.k, (this.L.l + up), this.L.i);
  }
  if ((forward !== 0.0)) {
    var v = this.L;
    var p$proxy1 = this.ae;
    var x$1 = (-(+Math.sin(p$proxy1)));
    var p$proxy2 = this.ae;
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
    this.L = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v.k + x$4), (v.l + y$3), (v.i + z$4));
  }
  if ((left !== 0.0)) {
    var v$1 = this.L;
    var p$proxy3 = this.ae;
    var x$6 = (-(+Math.cos(p$proxy3)));
    var p$proxy4 = this.ae;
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
    this.L = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$1.k + x$9), (v$1.l + y$7), (v$1.i + z$9));
  }
});
$p.oM = (function() {
  return new $c_Ltrivalibs_graphics_scene_Transform(this.L, $f_Ltrivalibs_graphics_math_cpu_QuatImmutableOps__quatMul__O__Ltrivalibs_graphics_math_Vec4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$(), $m_Ltrivalibs_graphics_math_cpu_Quat$().na(this.ae), $m_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$(), $m_Ltrivalibs_graphics_math_cpu_Quat$().n9(this.aY)), new $c_Ltrivalibs_graphics_math_cpu_Vec3(1.0, 1.0, 1.0));
});
$p.lK = (function() {
  var $x_1 = $m_Ltrivalibs_graphics_math_cpu_Mat4$();
  var t = this.oM();
  return $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__inverse__O__Ltrivalibs_graphics_math_Mat4Base__O($x_1, $m_Ltrivalibs_graphics_math_cpu_Mat4$().nb(t.jA, t.jy, t.jz), $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$());
});
var $d_Ltrivalibs_graphics_scene_PerspectiveCamera = new $TypeData().i($c_Ltrivalibs_graphics_scene_PerspectiveCamera, "trivalibs.graphics.scene.PerspectiveCamera", ({
  de: 1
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
$p.mf = (function(fov, aspect, near, far, rotH, rotV, pos) {
  var proj = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__perspective__D__D__D__D__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), this.h5(fov, aspect), aspect, near, far);
  return new $c_Ltrivalibs_graphics_scene_PerspectiveCamera(fov, aspect, near, far, this.h6(rotH), this.h4(rotV), pos, proj);
});
var $d_Ltrivalibs_graphics_scene_PerspectiveCamera$ = new $TypeData().i($c_Ltrivalibs_graphics_scene_PerspectiveCamera$, "trivalibs.graphics.scene.PerspectiveCamera$", ({
  df: 1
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
  this.jA = null;
  this.jy = null;
  this.jz = null;
  this.jA = translation;
  this.jy = rotation;
  this.jz = scale;
}
$p = $c_Ltrivalibs_graphics_scene_Transform.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_scene_Transform;
/** @constructor */
function $h_Ltrivalibs_graphics_scene_Transform() {
}
$h_Ltrivalibs_graphics_scene_Transform.prototype = $p;
var $d_Ltrivalibs_graphics_scene_Transform = new $TypeData().i($c_Ltrivalibs_graphics_scene_Transform, "trivalibs.graphics.scene.Transform", ({
  dg: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaBuiltins() {
  this.cK = null;
  this.eD = null;
  this.cK = [];
  this.eD = [];
}
$p = $c_Ltrivalibs_graphics_shader_SchemaBuiltins.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaBuiltins;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaBuiltins() {
}
$h_Ltrivalibs_graphics_shader_SchemaBuiltins.prototype = $p;
$p.dG = (function(name, tpe) {
  this.cK.push(name);
  this.eD.push(tpe);
  return this;
});
var $d_Ltrivalibs_graphics_shader_SchemaBuiltins = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaBuiltins, "trivalibs.graphics.shader.SchemaBuiltins", ({
  dh: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaFields() {
  this.F = null;
  this.aI = null;
  this.dv = null;
  this.F = [];
  this.aI = [];
  this.dv = [];
}
$p = $c_Ltrivalibs_graphics_shader_SchemaFields.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaFields;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaFields() {
}
$h_Ltrivalibs_graphics_shader_SchemaFields.prototype = $p;
$p.b = (function(name, tpe, vis) {
  this.F.push(name);
  this.aI.push(tpe);
  this.dv.push(vis);
  return this;
});
var $d_Ltrivalibs_graphics_shader_SchemaFields = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaFields, "trivalibs.graphics.shader.SchemaFields", ({
  di: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaFields$() {
  this.aJ = null;
  this.jD = null;
  this.jB = null;
  this.bC = null;
  this.jC = null;
  this.U = null;
  this.bB = null;
  this.aZ = null;
  $n_Ltrivalibs_graphics_shader_SchemaFields$ = this;
  this.aJ = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().dG("vertexIndex", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$()).dG("instanceIndex", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$());
  this.jD = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().dG("position", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$());
  this.jB = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().dG("frontFacing", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$());
  this.bC = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().dG("vertex_index", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$());
  this.jC = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins();
  this.U = new $c_Ltrivalibs_graphics_shader_SchemaFields().b("color", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 0);
  this.bB = new $c_Ltrivalibs_graphics_shader_SchemaFields().b("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
  this.aZ = new $c_Ltrivalibs_graphics_shader_SchemaFields();
}
$p = $c_Ltrivalibs_graphics_shader_SchemaFields$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaFields$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaFields$() {
}
$h_Ltrivalibs_graphics_shader_SchemaFields$.prototype = $p;
var $d_Ltrivalibs_graphics_shader_SchemaFields$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaFields$, "trivalibs.graphics.shader.SchemaFields$", ({
  dj: 1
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
  this.p = null;
  this.p = target;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_AssignTarget.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_AssignTarget;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_AssignTarget() {
}
$h_Ltrivalibs_graphics_shader_dsl_AssignTarget.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_AssignTarget = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_AssignTarget, "trivalibs.graphics.shader.dsl.AssignTarget", ({
  dp: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_FnRegistry() {
  this.g9 = null;
  this.A = null;
  this.g9 = ({});
  this.A = [];
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FnRegistry() {
}
$h_Ltrivalibs_graphics_shader_dsl_FnRegistry.prototype = $p;
$p.lI = (function(d) {
  if ((!(!(!(!(!this.g9.hasOwnProperty(d.a1))))))) {
    this.g9[d.a1] = true;
    var array = d.cM;
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      this.lI(array[i]);
      i = ((1 + i) | 0);
    }
    this.A.push(d);
  }
});
var $d_Ltrivalibs_graphics_shader_dsl_FnRegistry = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FnRegistry, "trivalibs.graphics.shader.dsl.FnRegistry", ({
  dq: 1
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
$p.f1 = (function(d) {
  var r = this.h;
  if ((r !== null)) {
    r.lI(d);
  }
});
var $d_Ltrivalibs_graphics_shader_dsl_FnRegistry$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FnRegistry$, "trivalibs.graphics.shader.dsl.FnRegistry$", ({
  dr: 1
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
  this.u = null;
  this.V = null;
  this.r = null;
  this.m0 = null;
  this.cL = null;
  this.u = in$1;
  this.V = out;
  this.r = bindings;
  this.m0 = textures;
  this.cL = ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "in.position"));
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FragmentCtx() {
}
$h_Ltrivalibs_graphics_shader_dsl_FragmentCtx.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_FragmentCtx = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FragmentCtx, "trivalibs.graphics.shader.dsl.FragmentCtx", ({
  ds: 1
}));
function $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, data) {
  if ((!(!(!(!(!$thiz.ga.hasOwnProperty(data.a1))))))) {
    var dict = $thiz.ga;
    var key = data.a1;
    dict[key] = true;
    var array = data.cM;
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, array[i]);
      i = ((1 + i) | 0);
    }
    $thiz.gb.push(data.eE);
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_LayerProgram() {
  this.a5 = null;
  this.gb = null;
  this.ga = null;
  this.a5 = "";
  this.gb = [];
  this.ga = ({});
}
$p = $c_Ltrivalibs_graphics_shader_dsl_LayerProgram.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_LayerProgram;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_LayerProgram() {
}
$h_Ltrivalibs_graphics_shader_dsl_LayerProgram.prototype = $p;
$p.Y = (function() {
  return this.gb.join("\n\n");
});
var $d_Ltrivalibs_graphics_shader_dsl_LayerProgram = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_LayerProgram, "trivalibs.graphics.shader.dsl.LayerProgram", ({
  dt: 1
}));
function $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, data) {
  if ((!(!(!(!(!$thiz.gc.hasOwnProperty(data.a1))))))) {
    var dict = $thiz.gc;
    var key = data.a1;
    dict[key] = true;
    var array = data.cM;
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, array[i]);
      i = ((1 + i) | 0);
    }
    $thiz.gd.push(data.eE);
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_Program() {
  this.W = null;
  this.P = null;
  this.gd = null;
  this.gc = null;
  this.W = "";
  this.P = "";
  this.gd = [];
  this.gc = ({});
}
$p = $c_Ltrivalibs_graphics_shader_dsl_Program.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_Program;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_Program() {
}
$h_Ltrivalibs_graphics_shader_dsl_Program.prototype = $p;
$p.Y = (function() {
  return this.gd.join("\n\n");
});
var $d_Ltrivalibs_graphics_shader_dsl_Program = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_Program, "trivalibs.graphics.shader.dsl.Program", ({
  du: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(in$1, out, bindings, textures) {
  this.B = null;
  this.z = null;
  this.ca = null;
  this.B = in$1;
  this.z = out;
  this.ca = bindings;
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
  dy: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_WgslFnData(name, src, deps) {
  this.a1 = null;
  this.eE = null;
  this.cM = null;
  this.a1 = name;
  this.eE = src;
  this.cM = deps;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_WgslFnData.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_WgslFnData;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_WgslFnData() {
}
$h_Ltrivalibs_graphics_shader_dsl_WgslFnData.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_WgslFnData = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_WgslFnData, "trivalibs.graphics.shader.dsl.WgslFnData", ({
  dA: 1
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
$p.x = (function() {
  return [];
});
var $d_Ltrivalibs_graphics_shader_dsl_WgslFnData$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_WgslFnData$, "trivalibs.graphics.shader.dsl.WgslFnData$", ({
  dB: 1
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
$p.aO = (function(fn, a) {
  return this.h9(fn, [a]);
});
$p.cj = (function(fn, a, b) {
  return this.h9(fn, [a, b]);
});
$p.lQ = (function(fn, a, b, c) {
  return this.h9(fn, [a, b, c]);
});
$p.h9 = (function(fn, ds) {
  var seen = ({});
  var merged = [];
  var i = 0;
  while ((i < (fn.cM.length | 0))) {
    var d = fn.cM[i];
    if ((!(!(!(!(!seen.hasOwnProperty(d.a1))))))) {
      seen[d.a1] = true;
      merged.push(d);
    }
    i = ((1 + i) | 0);
  }
  i = 0;
  while ((i < (ds.length | 0))) {
    var d$2 = ds[i];
    if ((!(!(!(!(!seen.hasOwnProperty(d$2.a1))))))) {
      seen[d$2.a1] = true;
      merged.push(d$2);
    }
    i = ((1 + i) | 0);
  }
  return new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData(fn.a1, fn.eE, merged);
});
$p.eM = (function(fn, a1, a2, a3, a4) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().f1(fn);
  return (((((((((fn.a1 + "(") + a1) + ", ") + a2) + ", ") + a3) + ", ") + a4) + ")");
});
$p.cf = (function(fn, a1, a2, a3, a4, a5) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().f1(fn);
  return (((((((((((fn.a1 + "(") + a1) + ", ") + a2) + ", ") + a3) + ", ") + a4) + ", ") + a5) + ")");
});
$p.gz = (function(fn, a1, a2, a3, a4, a5, a6) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().f1(fn);
  return (((((((((((((fn.a1 + "(") + a1) + ", ") + a2) + ", ") + a3) + ", ") + a4) + ", ") + a5) + ", ") + a6) + ")");
});
$p.mC = (function(fn, a1, a2, a3, a4, a5, a6, a7) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().f1(fn);
  return (((((((((((((((fn.a1 + "(") + a1) + ", ") + a2) + ", ") + a3) + ", ") + a4) + ", ") + a5) + ", ") + a6) + ", ") + a7) + ")");
});
var $d_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$, "trivalibs.graphics.shader.dsl.fn$package$WgslFn$", ({
  dC: 1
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
$p.mI = (function(device, bindGroupLayouts) {
  return device.createPipelineLayout(({
    "bindGroupLayouts": bindGroupLayouts
  }));
});
var $d_Ltrivalibs_graphics_shader_layouts$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_layouts$, "trivalibs.graphics.shader.layouts$", ({
  dD: 1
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
$p.my = (function(tex, s, uv, radius, res) {
  if ((res === null)) {
    var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy1 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$().mA();
    var s$proxy1 = WgslFn$_this.eM(fn$proxy1, tex, s, uv, radius);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy1);
  } else {
    var WgslFn$_this$2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy2 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$().mz();
    var s$proxy2 = WgslFn$_this$2.cf(fn$proxy2, tex, s, uv, res, radius);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy2);
  }
});
$p.oH = (function(tex, s, uv, radius, res) {
  if ((res === null)) {
    var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy3 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$().oJ();
    var s$proxy3 = WgslFn$_this.eM(fn$proxy3, tex, s, uv, radius);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy3);
  } else {
    var WgslFn$_this$2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy4 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$().oI();
    var s$proxy4 = WgslFn$_this$2.cf(fn$proxy4, tex, s, uv, res, radius);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy4);
  }
});
var $d_Ltrivalibs_graphics_shader_lib_blur_Blur$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_blur_Blur$, "trivalibs.graphics.shader.lib.blur.Blur$", ({
  dE: 1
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
  this.jJ = null;
  this.jK = false;
  this.jF = null;
  this.jI = false;
  this.jL = null;
  this.jO = false;
  this.jG = null;
  this.jH = false;
  this.jM = null;
  this.jN = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$.prototype = $p;
$p.nc = (function() {
  if ((!this.jK)) {
    this.jJ = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("blur_gaussian_9", "fn blur_gaussian_9(tex: texture_2d<f32>, s: sampler, uv: vec2<f32>, res: vec2<f32>, dir: vec2<f32>) -> vec4<f32> {\n  let off1 = vec2<f32>(1.3846153846) * dir / res;\n    let off2 = vec2<f32>(3.2307692308) * dir / res;\n    var color = textureSample(tex, s, uv) * 0.2270270270;\n    color += textureSample(tex, s, uv + off1) * 0.3162162162;\n    color += textureSample(tex, s, uv - off1) * 0.3162162162;\n    color += textureSample(tex, s, uv + off2) * 0.0702702703;\n    color += textureSample(tex, s, uv - off2) * 0.0702702703;\n    return color;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x());
    this.jK = true;
  }
  return this.jJ;
});
$p.mz = (function() {
  if ((!this.jI)) {
    this.jF = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("blur_box_2d", "fn blur_box_2d(tex: texture_2d<f32>, s: sampler, uv: vec2<f32>, res: vec2<f32>, radius: f32) -> vec4<f32> {\n  let o = vec2<f32>(radius) / res;\n    var color = textureSample(tex, s, uv - o);\n    color += textureSample(tex, s, uv + vec2<f32>(o.x, -o.y));\n    color += textureSample(tex, s, uv + vec2<f32>(-o.x, o.y));\n    color += textureSample(tex, s, uv + o);\n    return color * 0.25;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x());
    this.jI = true;
  }
  return this.jF;
});
$p.oI = (function() {
  if ((!this.jO)) {
    this.jL = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("blur_tent_2d", "fn blur_tent_2d(tex: texture_2d<f32>, s: sampler, uv: vec2<f32>, res: vec2<f32>, radius: f32) -> vec4<f32> {\n  let o = vec2<f32>(radius) / res;\n    var color = textureSample(tex, s, uv) * 0.25;\n    color += (textureSample(tex, s, uv + vec2<f32>(0.0, o.y)) + textureSample(tex, s, uv + vec2<f32>(0.0, -o.y)) + textureSample(tex, s, uv + vec2<f32>(o.x, 0.0)) + textureSample(tex, s, uv + vec2<f32>(-o.x, 0.0))) * 0.125;\n    color += (textureSample(tex, s, uv + o) + textureSample(tex, s, uv + vec2<f32>(-o.x, o.y)) + textureSample(tex, s, uv + vec2<f32>(o.x, -o.y)) + textureSample(tex, s, uv - o)) * 0.0625;\n    return color;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x());
    this.jO = true;
  }
  return this.jL;
});
$p.mA = (function() {
  if ((!this.jH)) {
    this.jG = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("blur_box_2d_auto", "fn blur_box_2d_auto(tex: texture_2d<f32>, s: sampler, uv: vec2<f32>, radius: f32) -> vec4<f32> {\n  let o = vec2<f32>(radius) / vec2<f32>(textureDimensions(tex));\n    var color = textureSample(tex, s, uv - o);\n    color += textureSample(tex, s, uv + vec2<f32>(o.x, -o.y));\n    color += textureSample(tex, s, uv + vec2<f32>(-o.x, o.y));\n    color += textureSample(tex, s, uv + o);\n    return color * 0.25;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x());
    this.jH = true;
  }
  return this.jG;
});
$p.oJ = (function() {
  if ((!this.jN)) {
    this.jM = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("blur_tent_2d_auto", "fn blur_tent_2d_auto(tex: texture_2d<f32>, s: sampler, uv: vec2<f32>, radius: f32) -> vec4<f32> {\n  let o = vec2<f32>(radius) / vec2<f32>(textureDimensions(tex));\n    var color = textureSample(tex, s, uv) * 0.25;\n    color += (textureSample(tex, s, uv + vec2<f32>(0.0, o.y)) + textureSample(tex, s, uv + vec2<f32>(0.0, -o.y)) + textureSample(tex, s, uv + vec2<f32>(o.x, 0.0)) + textureSample(tex, s, uv + vec2<f32>(-o.x, 0.0))) * 0.125;\n    color += (textureSample(tex, s, uv + o) + textureSample(tex, s, uv + vec2<f32>(-o.x, o.y)) + textureSample(tex, s, uv + vec2<f32>(o.x, -o.y)) + textureSample(tex, s, uv - o)) * 0.0625;\n    return color;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x());
    this.jN = true;
  }
  return this.jM;
});
var $d_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$, "trivalibs.graphics.shader.lib.blur.Blur$wgsl$", ({
  dF: 1
}));
var $n_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$;
function $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$() {
  if ((!$n_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$)) {
    $n_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$ = new $c_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$();
  }
  return $n_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_lib_noise_Extended$() {
}
$p = $c_Ltrivalibs_graphics_shader_lib_noise_Extended$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_noise_Extended$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_noise_Extended$() {
}
$h_Ltrivalibs_graphics_shader_lib_noise_Extended$.prototype = $p;
$p.n2 = (function(pos, octaves, lacunarity, gain, tilingPeriod, rot, seed) {
  var o = $m_Ltrivalibs_graphics_lib_args$package$().h1(octaves);
  var p = (tilingPeriod !== null);
  var r = (rot !== null);
  if ((seed === null)) {
    if ((p && r)) {
      var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
      var fn$proxy25 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().o3();
      var a6$proxy3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y(rot, 6.283185307179586);
      var s$proxy25 = WgslFn$_this.gz(fn$proxy25, pos, o, lacunarity, gain, tilingPeriod, a6$proxy3);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy25);
    } else if (p) {
      var WgslFn$_this$2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
      var fn$proxy26 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().o1();
      var s$proxy26 = WgslFn$_this$2.cf(fn$proxy26, pos, o, lacunarity, gain, tilingPeriod);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy26);
    } else if (r) {
      var WgslFn$_this$3 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
      var fn$proxy27 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().oy();
      var a5$proxy9 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y(rot, 6.283185307179586);
      var s$proxy27 = WgslFn$_this$3.cf(fn$proxy27, pos, o, lacunarity, gain, a5$proxy9);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy27);
    } else {
      var WgslFn$_this$4 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
      var fn$proxy28 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().op();
      var s$proxy28 = WgslFn$_this$4.eM(fn$proxy28, pos, o, lacunarity, gain);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy28);
    }
  } else if ((p && r)) {
    var WgslFn$_this$5 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy29 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().o4();
    var a6$proxy4 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y(rot, 6.283185307179586);
    var s$proxy29 = WgslFn$_this$5.mC(fn$proxy29, pos, o, lacunarity, gain, tilingPeriod, a6$proxy4, seed);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy29);
  } else if (p) {
    var WgslFn$_this$6 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy30 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().o2();
    var s$proxy30 = WgslFn$_this$6.gz(fn$proxy30, pos, o, lacunarity, gain, tilingPeriod, seed);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy30);
  } else if (r) {
    var WgslFn$_this$7 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy31 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().oz();
    var a5$proxy12 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().y(rot, 6.283185307179586);
    var s$proxy31 = WgslFn$_this$7.gz(fn$proxy31, pos, o, lacunarity, gain, a5$proxy12, seed);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy31);
  } else {
    var WgslFn$_this$8 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy32 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().oq();
    var s$proxy32 = WgslFn$_this$8.cf(fn$proxy32, pos, o, lacunarity, gain, seed);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy32);
  }
});
var $d_Ltrivalibs_graphics_shader_lib_noise_Extended$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_Extended$, "trivalibs.graphics.shader.lib.noise.Extended$", ({
  dG: 1
}));
var $n_Ltrivalibs_graphics_shader_lib_noise_Extended$;
function $m_Ltrivalibs_graphics_shader_lib_noise_Extended$() {
  if ((!$n_Ltrivalibs_graphics_shader_lib_noise_Extended$)) {
    $n_Ltrivalibs_graphics_shader_lib_noise_Extended$ = new $c_Ltrivalibs_graphics_shader_lib_noise_Extended$();
  }
  return $n_Ltrivalibs_graphics_shader_lib_noise_Extended$;
}
function $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__mod289v3__Ltrivalibs_graphics_shader_dsl_WgslFnData($thiz) {
  if ((!$thiz.jQ)) {
    $thiz.jP = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_mod289_3", "fn extended_mod289_3(x: vec3<f32>) -> vec3<f32> {\n  return x - floor(x / 289.0) * 289.0;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x());
    $thiz.jQ = true;
  }
  return $thiz.jP;
}
function $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__permute3__Ltrivalibs_graphics_shader_dsl_WgslFnData($thiz) {
  if ((!$thiz.jS)) {
    $thiz.jR = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().aO(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_permute_3", "fn extended_permute_3(i: vec3<f32>) -> vec3<f32> {\n  let im = extended_mod289_3(i);\n  return extended_mod289_3((im * 34.0 + 10.0) * im);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__mod289v3__Ltrivalibs_graphics_shader_dsl_WgslFnData($thiz));
    $thiz.jS = true;
  }
  return $thiz.jR;
}
function $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__body2__Z__Z__Z__T($thiz, periodic, gradient, seeded) {
  var lattice = (periodic ? "  if (any(p > vec2<f32>(0.0, 0.0))) {\n    var xw = vec3<f32>(v0.x, v1.x, v2.x);\n    var yw = vec3<f32>(v0.y, v1.y, v2.y);\n    if (p.x > 0.0) {\n      xw = xw - floor(vec3<f32>(v0.x, v1.x, v2.x) / p.x) * p.x;\n    }\n    if (p.y > 0.0) {\n      yw = yw - floor(vec3<f32>(v0.y, v1.y, v2.y) / p.y) * p.y;\n    }\n    iu = floor(xw + 0.5 * yw + 0.5);\n    iv = floor(yw + 0.5);\n  } else {\n    iu = vec3<f32>(i0.x, i1.x, i2.x);\n    iv = vec3<f32>(i0.y, i1.y, i2.y);\n  }\n" : "  iu = vec3<f32>(i0.x, i1.x, i2.x);\n  iv = vec3<f32>(i0.y, i1.y, i2.y);\n");
  var seed = (seeded ? "  hash = extended_permute_3(extended_permute_3(hash + so.x) + so.y);\n" : "");
  var result = (gradient ? "  let n = 10.9 * dot(w4, gdotx);\n  let w3 = w2 * w;\n  let dw = -8.0 * w3 * gdotx;\n  let dn0 = w4.x * g0 + dw.x * x0;\n  let dn1 = w4.y * g1 + dw.y * x1;\n  let dn2 = w4.z * g2 + dw.z * x2;\n  let g = 10.9 * (dn0 + dn1 + dn2);\n  return vec3<f32>(n, g);" : "  let n = dot(w4, gdotx);\n  return 10.9 * n;");
  return ((((("  let uv = vec2<f32>(x.x + x.y * 0.5, x.y);\n  let i0 = floor(uv);\n  let f0 = uv - i0;\n  let o1 = select(vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), f0.x > f0.y);\n  let i1 = i0 + o1;\n  let i2 = i0 + vec2<f32>(1.0, 1.0);\n  let v0 = vec2<f32>(i0.x - i0.y * 0.5, i0.y);\n  let v1 = vec2<f32>(v0.x + o1.x - o1.y * 0.5, v0.y + o1.y);\n  let v2 = vec2<f32>(v0.x + 0.5, v0.y + 1.0);\n  let x0 = x - v0;\n  let x1 = x - v1;\n  let x2 = x - v2;\n  var iu: vec3<f32>;\n  var iv: vec3<f32>;\n" + lattice) + "  var hash = extended_mod289_3(iu);\n  hash = extended_mod289_3((hash * 51.0 + 2.0) * hash + iv);\n  hash = extended_mod289_3((hash * 34.0 + 10.0) * hash);\n") + seed) + "  let psi = hash * 0.07482 + alpha;\n  let gx = cos(psi);\n  let gy = sin(psi);\n  let g0 = vec2<f32>(gx.x, gy.x);\n  let g1 = vec2<f32>(gx.y, gy.y);\n  let g2 = vec2<f32>(gx.z, gy.z);\n  var w = 0.8 - vec3<f32>(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n  w = max(w, vec3<f32>(0.0, 0.0, 0.0));\n  let w2 = w * w;\n  let w4 = w2 * w2;\n  let gdotx = vec3<f32>(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n") + result);
}
function $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T($thiz, call, dim, gradient, seeded) {
  var soLine = (seeded ? "  let so = noise_seed_offsets(seed);\n" : "");
  var this$1 = call.split("X").join("x * frequency");
  var this$2 = this$1.split("P").join("p * frequency");
  var c = this$2.split("SO").join("vec2<f32>((so.x + f32(i)) % 289.0, so.y)");
  if (gradient) {
    var vt = ((dim === 2) ? "vec3<f32>" : "vec4<f32>");
    var gs = ((dim === 2) ? "ng.yz" : "ng.yzw");
    var \u03b41$___1 = (("  var sum = " + vt) + "(0.0);\n");
    var \u03b41$___2 = (((((("    let ng = " + c) + ";\n    sum += ") + vt) + "(ng.x, ") + gs) + " * frequency) * amplitude;\n");
  } else {
    var \u03b41$___1 = "  var sum = 0.0;\n";
    var \u03b41$___2 = (("    sum += " + c) + " * amplitude;\n");
  }
  var init = \u03b41$___1;
  var accumulate = \u03b41$___2;
  return ((((soLine + init) + "  var amplitude = 1.0;\n  var total = 0.0;\n  var frequency = 1.0;\n  for (var i = 0; i < octaves; i += 1) {\n") + accumulate) + "    total += amplitude;\n    amplitude *= gain;\n    frequency *= lacunarity;\n  }\n  return sum / total;");
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$() {
  this.jP = null;
  this.jQ = false;
  this.jR = null;
  this.jS = false;
  this.k1 = null;
  this.k4 = false;
  this.kd = null;
  this.kg = false;
  this.k2 = null;
  this.k3 = false;
  this.ke = null;
  this.kf = false;
  this.jX = null;
  this.k0 = false;
  this.jT = null;
  this.jW = false;
  this.k9 = null;
  this.kc = false;
  this.k5 = null;
  this.k8 = false;
  this.jY = null;
  this.jZ = false;
  this.jU = null;
  this.jV = false;
  this.ka = null;
  this.kb = false;
  this.k6 = null;
  this.k7 = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$.prototype = $p;
$p.lq = (function() {
  if ((!this.k4)) {
    this.k1 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().aO(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_psrnoise_2", (("fn extended_psrnoise_2(x: vec2<f32>, p: vec2<f32>, alpha: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__body2__Z__Z__Z__T(this, true, false, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__mod289v3__Ltrivalibs_graphics_shader_dsl_WgslFnData(this));
    this.k4 = true;
  }
  return this.k1;
});
$p.lB = (function() {
  if ((!this.kg)) {
    this.kd = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().aO(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_srnoise_2", (("fn extended_srnoise_2(x: vec2<f32>, alpha: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__body2__Z__Z__Z__T(this, false, false, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__mod289v3__Ltrivalibs_graphics_shader_dsl_WgslFnData(this));
    this.kg = true;
  }
  return this.kd;
});
$p.lr = (function() {
  if ((!this.k3)) {
    this.k2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().cj(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_psrnoise_2_so", (("fn extended_psrnoise_2_so(x: vec2<f32>, p: vec2<f32>, alpha: f32, so: vec2<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__body2__Z__Z__Z__T(this, true, false, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__mod289v3__Ltrivalibs_graphics_shader_dsl_WgslFnData(this), $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__permute3__Ltrivalibs_graphics_shader_dsl_WgslFnData(this));
    this.k3 = true;
  }
  return this.k2;
});
$p.lC = (function() {
  if ((!this.kf)) {
    this.ke = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().cj(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_srnoise_2_so", (("fn extended_srnoise_2_so(x: vec2<f32>, alpha: f32, so: vec2<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__body2__Z__Z__Z__T(this, false, false, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__mod289v3__Ltrivalibs_graphics_shader_dsl_WgslFnData(this), $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__permute3__Ltrivalibs_graphics_shader_dsl_WgslFnData(this));
    this.kf = true;
  }
  return this.ke;
});
$p.o3 = (function() {
  if ((!this.k0)) {
    this.jX = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().aO(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_psrfbm_2", (("fn extended_psrfbm_2(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, p: vec2<f32>, alpha: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_psrnoise_2(X, P, alpha)", 2, false, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), this.lq());
    this.k0 = true;
  }
  return this.jX;
});
$p.o1 = (function() {
  if ((!this.jW)) {
    this.jT = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().aO(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_psfbm_2", (("fn extended_psfbm_2(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, p: vec2<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_psrnoise_2(X, P, 0.0)", 2, false, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), this.lq());
    this.jW = true;
  }
  return this.jT;
});
$p.oy = (function() {
  if ((!this.kc)) {
    this.k9 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().aO(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_srfbm_2", (("fn extended_srfbm_2(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, alpha: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_srnoise_2(X, alpha)", 2, false, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), this.lB());
    this.kc = true;
  }
  return this.k9;
});
$p.op = (function() {
  if ((!this.k8)) {
    this.k5 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().aO(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_sfbm_2", (("fn extended_sfbm_2(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_srnoise_2(X, 0.0)", 2, false, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), this.lB());
    this.k8 = true;
  }
  return this.k5;
});
$p.o4 = (function() {
  if ((!this.jZ)) {
    this.jY = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().cj(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_psrfbm_2_seeded", (("fn extended_psrfbm_2_seeded(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, p: vec2<f32>, alpha: f32, seed: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_psrnoise_2_so(X, P, alpha, SO)", 2, false, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), this.lr(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().dQ());
    this.jZ = true;
  }
  return this.jY;
});
$p.o2 = (function() {
  if ((!this.jV)) {
    this.jU = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().cj(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_psfbm_2_seeded", (("fn extended_psfbm_2_seeded(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, p: vec2<f32>, seed: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_psrnoise_2_so(X, P, 0.0, SO)", 2, false, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), this.lr(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().dQ());
    this.jV = true;
  }
  return this.jU;
});
$p.oz = (function() {
  if ((!this.kb)) {
    this.ka = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().cj(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_srfbm_2_seeded", (("fn extended_srfbm_2_seeded(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, alpha: f32, seed: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_srnoise_2_so(X, alpha, SO)", 2, false, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), this.lC(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().dQ());
    this.kb = true;
  }
  return this.ka;
});
$p.oq = (function() {
  if ((!this.k7)) {
    this.k6 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().cj(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_sfbm_2_seeded", (("fn extended_sfbm_2_seeded(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, seed: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_srnoise_2_so(X, 0.0, SO)", 2, false, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), this.lC(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().dQ());
    this.k7 = true;
  }
  return this.k6;
});
var $d_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$, "trivalibs.graphics.shader.lib.noise.Extended$wgsl$", ({
  dH: 1
}));
var $n_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$;
function $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$() {
  if ((!$n_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$)) {
    $n_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$ = new $c_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$();
  }
  return $n_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$() {
  this.kh = null;
  this.ki = false;
  this.kj = null;
  this.kk = false;
  this.kl = null;
  this.km = false;
  this.kp = null;
  this.kq = false;
  this.kn = null;
  this.ko = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$() {
}
$h_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$.prototype = $p;
$p.ll = (function() {
  if ((!this.ki)) {
    this.kh = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_mod289_3", "fn noise_mod289_3(x: vec3<f32>) -> vec3<f32> {\n  return x - floor(x * (1.0 / 289.0)) * 289.0;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x());
    this.ki = true;
  }
  return this.kh;
});
$p.nA = (function() {
  if ((!this.kk)) {
    this.kj = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_mod289_4", "fn noise_mod289_4(x: vec4<f32>) -> vec4<f32> {\n  return x - floor(x * (1.0 / 289.0)) * 289.0;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x());
    this.kk = true;
  }
  return this.kj;
});
$p.ln = (function() {
  if ((!this.km)) {
    this.kl = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().aO(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_permute_4", "fn noise_permute_4(x: vec4<f32>) -> vec4<f32> {\n  return noise_mod289_4(((x * 34.0) + 10.0) * x);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), this.nA());
    this.km = true;
  }
  return this.kl;
});
$p.lF = (function() {
  if ((!this.kq)) {
    this.kp = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_taylor_inv_sqrt_4", "fn noise_taylor_inv_sqrt_4(r: vec4<f32>) -> vec4<f32> {\n  return 1.79284291400159 - 0.85373472095314 * r;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x());
    this.kq = true;
  }
  return this.kp;
});
$p.dQ = (function() {
  if ((!this.ko)) {
    this.kn = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().aO(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_seed_offsets", "fn noise_seed_offsets(seed: f32) -> vec2<f32> {\n  let h = hash1i(bitcast<u32>(seed));\n  return vec2<f32>(f32(h % 289u), f32((h / 289u) % 289u));\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), $m_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$().ng());
    this.ko = true;
  }
  return this.kn;
});
var $d_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$, "trivalibs.graphics.shader.lib.noise.NoiseCommon$", ({
  dI: 1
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
$p.dJ = (function(pos, octaves, lacunarity, gain, seed) {
  if ((seed === null)) {
    var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy9 = $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$().n0();
    var a2$proxy6 = $m_Ltrivalibs_graphics_lib_args$package$().h1(octaves);
    var s$proxy9 = WgslFn$_this.eM(fn$proxy9, pos, a2$proxy6, lacunarity, gain);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy9);
  } else {
    var WgslFn$_this$2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy10 = $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$().n1();
    var a2$proxy7 = $m_Ltrivalibs_graphics_lib_args$package$().h1(octaves);
    var s$proxy10 = WgslFn$_this$2.cf(fn$proxy10, pos, a2$proxy7, lacunarity, gain, seed);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy10);
  }
});
var $d_Ltrivalibs_graphics_shader_lib_noise_Simplex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_Simplex$, "trivalibs.graphics.shader.lib.noise.Simplex$", ({
  dJ: 1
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
  this.kv = null;
  this.ky = false;
  this.kw = null;
  this.kx = false;
  this.kr = null;
  this.ku = false;
  this.ks = null;
  this.kt = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$.prototype = $p;
$p.nH = (function() {
  if ((!this.ky)) {
    this.kv = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().lQ(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_noise_3d", (("fn simplex_noise_3d(v: vec3<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__body3__Z__T(this, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().ll(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().ln(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().lF());
    this.ky = true;
  }
  return this.kv;
});
$p.nI = (function() {
  if ((!this.kx)) {
    this.kw = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().lQ(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_noise_3d_so", (("fn simplex_noise_3d_so(v: vec3<f32>, so: vec2<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__body3__Z__T(this, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().ll(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().ln(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().lF());
    this.kx = true;
  }
  return this.kw;
});
$p.n0 = (function() {
  if ((!this.ku)) {
    this.kr = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().aO(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_fbm_3d", (("fn simplex_fbm_3d(v: vec3<f32>, octaves: i32, lacunarity: f32, gain: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__fbmBody__T__Z__T(this, "simplex_noise_3d", false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), this.nH());
    this.ku = true;
  }
  return this.kr;
});
$p.n1 = (function() {
  if ((!this.kt)) {
    this.ks = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().cj(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_fbm_3d_seeded", (("fn simplex_fbm_3d_seeded(v: vec3<f32>, octaves: i32, lacunarity: f32, gain: f32, seed: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__fbmBody__T__Z__T(this, "simplex_noise_3d_so", true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x()), this.nI(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().dQ());
    this.kt = true;
  }
  return this.ks;
});
var $d_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$, "trivalibs.graphics.shader.lib.noise.Simplex$wgsl$", ({
  dK: 1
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
  this.kz = null;
  this.kA = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$.prototype = $p;
$p.ng = (function() {
  if ((!this.kA)) {
    this.kz = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("hash1i", "fn hash1i(x: u32) -> u32 {\n  var v = x;\n    v ^= v >> 16u;\n    v = v * 0x21f0aaadu;\n    v ^= v >> 15u;\n    v = v * 0xd35a2d97u;\n    return v ^ (v >> 15u);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().x());
    this.kA = true;
  }
  return this.kz;
});
var $d_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$, "trivalibs.graphics.shader.lib.random.Hash$wgsl$", ({
  dL: 1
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
$p.gY = (function(name, locations, builtins) {
  var lines = [];
  var i = 0;
  while ((i < (locations.F.length | 0))) {
    lines.push((((((("  @location(" + i) + ") ") + locations.F[i]) + ": ") + locations.aI[i].aN()) + ","));
    i = ((1 + i) | 0);
  }
  i = 0;
  while ((i < (builtins.cK.length | 0))) {
    var b = builtins.eD[i];
    lines.push((((((("  @builtin(" + b.dT()) + ") ") + builtins.cK[i]) + ": ") + b.dU()) + ","));
    i = ((1 + i) | 0);
  }
  return (((lines.length | 0) === 0) ? "" : (((("struct " + name) + " {\n") + lines.join("\n")) + "\n}"));
});
$p.n5 = (function(builtins) {
  var s = "";
  var i = 0;
  while ((i < (builtins.cK.length | 0))) {
    var b = builtins.eD[i];
    s = ((s + ((((", @builtin(" + b.dT()) + ") ") + builtins.cK[i]) + ": ")) + b.dU());
    i = ((1 + i) | 0);
  }
  return s;
});
$p.oO = (function(groups) {
  var decls = [];
  var g = 0;
  while ((g < (groups.length | 0))) {
    var f = groups[g];
    var i = 0;
    while ((i < (f.F.length | 0))) {
      var name = f.F[i];
      var t = f.aI[i];
      decls.push((t.b4() ? (((((("@group(" + g) + ") @binding(") + i) + ") var ") + name) + ": sampler;") : (((((((("@group(" + g) + ") @binding(") + i) + ") var<uniform> ") + name) + ": ") + t.aN()) + ";")));
      i = ((1 + i) | 0);
    }
    g = ((1 + g) | 0);
  }
  return decls.join("\n");
});
$p.nQ = (function(panels) {
  var decls = [];
  var i = 0;
  while ((i < (panels.F.length | 0))) {
    decls.push((((((("@group(1) @binding(" + i) + ") var ") + panels.F[i]) + ": ") + panels.aI[i].aN()) + ";"));
    i = ((1 + i) | 0);
  }
  return decls.join("\n");
});
$p.or = (function(attribs, vertBuiltinIn, varyings, vertBuiltinOut, fragBuiltinIn, fragOut, uniformGroups, helperFns, vertexBody, fragmentBody) {
  var all = [this.gY("VertexInput", attribs, vertBuiltinIn), this.gY("VertexOutput", varyings, vertBuiltinOut), this.gY("FragmentOutput", fragOut, $m_Ltrivalibs_graphics_shader_SchemaFields$().jC), this.oO(uniformGroups), helperFns, (("@vertex\nfn vs_main(in: VertexInput) -> VertexOutput {\n  var out: VertexOutput;\n" + vertexBody) + "\n  return out;\n}"), (((("@fragment\nfn fs_main(in: VertexOutput" + this.n5(fragBuiltinIn)) + ") -> FragmentOutput {\n  var out: FragmentOutput;\n") + fragmentBody) + "\n  return out;\n}")];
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
$p.oS = (function(attribs, vertex) {
  var offsets = [];
  var stride = 0;
  var i = 0;
  while ((i < (vertex.F.length | 0))) {
    offsets.push((stride << 2));
    stride = ((stride + vertex.aI[i].dK()) | 0);
    i = ((1 + i) | 0);
  }
  var named = (((vertex.F.length | 0) > 0) && (vertex.F[0].length > 0));
  var attributes = [];
  i = 0;
  while ((i < (attribs.F.length | 0))) {
    if (named) {
      var a$proxy2 = attribs.F[i];
      var field = (vertex.F.indexOf(a$proxy2) | 0);
    } else {
      var field = i;
    }
    var value = i;
    var value$1 = (offsets[field] | 0);
    var s = attribs.aI[i].cW();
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
$p.mu = (function(uniforms) {
  var entries = [];
  var i = 0;
  while ((i < (uniforms.F.length | 0))) {
    if (uniforms.aI[i].b4()) {
      var value = i;
      var value$1 = (uniforms.dv[i] | 0);
      var _2 = ({});
      var $x_1 = ({
        "binding": value,
        "visibility": value$1,
        "sampler": _2
      });
    } else {
      var value$2 = i;
      var value$3 = (uniforms.dv[i] | 0);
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
$p.mv = (function(device, groups) {
  var out = [];
  var g = 0;
  while ((g < (groups.length | 0))) {
    var _2 = this.mu(groups[g]);
    var $x_1 = device.createBindGroupLayout(({
      "entries": _2
    }));
    out.push($x_1);
    g = ((1 + g) | 0);
  }
  return out;
});
$p.nP = (function(device, panels) {
  if (((panels.F.length | 0) === 0)) {
    return null;
  } else {
    var entries = [];
    var i = 0;
    while ((i < (panels.F.length | 0))) {
      var value = i;
      var value$1 = (panels.dv[i] | 0);
      var _2 = (panels.aI[i].bJ() ? ({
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
$p.lf = (function(fields) {
  var dict = ({});
  var i = 0;
  while ((i < (fields.F.length | 0))) {
    var key$proxy1 = fields.F[i];
    var value$proxy1 = i;
    dict[key$proxy1] = value$proxy1;
    i = ((1 + i) | 0);
  }
  return dict;
});
var $d_Ltrivalibs_graphics_shader_schemaGen$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_schemaGen$, "trivalibs.graphics.shader.schemaGen$", ({
  dM: 1
}));
var $n_Ltrivalibs_graphics_shader_schemaGen$;
function $m_Ltrivalibs_graphics_shader_schemaGen$() {
  if ((!$n_Ltrivalibs_graphics_shader_schemaGen$)) {
    $n_Ltrivalibs_graphics_shader_schemaGen$ = new $c_Ltrivalibs_graphics_shader_schemaGen$();
  }
  return $n_Ltrivalibs_graphics_shader_schemaGen$;
}
/** @constructor */
function $c_Ltrivalibs_utils_animation_Animator(frame, onFpsCallback, maxFrameTime) {
  this.kB = null;
  this.gg = null;
  this.kC = 0.0;
  this.dw = 0;
  this.dx = 0.0;
  this.eF = 0.0;
  this.eG = 0.0;
  this.gh = false;
  this.kB = frame;
  this.gg = onFpsCallback;
  this.kC = maxFrameTime;
  this.dw = 0;
  this.dx = 0.0;
  this.eF = 0.0;
  this.eG = (-1.0);
  this.gh = false;
}
$p = $c_Ltrivalibs_utils_animation_Animator.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_animation_Animator;
/** @constructor */
function $h_Ltrivalibs_utils_animation_Animator() {
}
$h_Ltrivalibs_utils_animation_Animator.prototype = $p;
$p.ls = (function(time) {
  this.dw = ((1 + this.dw) | 0);
  if ((this.dx === 0.0)) {
    this.dx = time;
    this.eF = time;
  }
  var fpsElapsed = (time - this.dx);
  if ((fpsElapsed >= 1000.0)) {
    var fps = ((1000.0 * this.dw) / fpsElapsed);
    if (((time - this.eF) >= 1000.0)) {
      var s = (fps.toFixed(1) + " FPS");
      console.log(s);
      this.eF = time;
      if ((this.gg !== null)) {
        (0, this.gg)(fps);
      }
    }
    this.dw = 0;
    this.dx = time;
  }
  var delta = ((this.eG < 0.0) ? 0.0 : (time - this.eG));
  this.eG = time;
  var $x_1 = this.kB;
  var b = this.kC;
  $x_1((+Math.min(delta, b)));
  if (this.gh) {
    requestAnimationFrame($m_sjs_js_Any$().cS(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v1$2) => {
      this.ls((+v1$2));
    }))));
  }
});
$p.oA = (function() {
  this.gh = true;
  return requestAnimationFrame($m_sjs_js_Any$().cS(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v1$2) => {
    this.ls((+v1$2));
  }))));
});
var $d_Ltrivalibs_utils_animation_Animator = new $TypeData().i($c_Ltrivalibs_utils_animation_Animator, "trivalibs.utils.animation.Animator", ({
  dV: 1
}));
/** @constructor */
function $c_Ltrivalibs_utils_animation_animate$package$() {
  this.m1 = 0.0;
  this.m1 = 125.0;
}
$p = $c_Ltrivalibs_utils_animation_animate$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_animation_animate$package$;
/** @constructor */
function $h_Ltrivalibs_utils_animation_animate$package$() {
}
$h_Ltrivalibs_utils_animation_animate$package$.prototype = $p;
$p.me = (function(maxFrameTime, frame) {
  var animator = new $c_Ltrivalibs_utils_animation_Animator(frame, null, maxFrameTime);
  animator.oA();
  return animator;
});
var $d_Ltrivalibs_utils_animation_animate$package$ = new $TypeData().i($c_Ltrivalibs_utils_animation_animate$package$, "trivalibs.utils.animation.animate$package$", ({
  dW: 1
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
  this.a6 = null;
  this.gi = null;
  this.gj = null;
  this.a6 = input;
  this.gi = drag;
  this.gj = hold;
}
$p = $c_Ltrivalibs_utils_events_CanvasInput.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_CanvasInput;
/** @constructor */
function $h_Ltrivalibs_utils_events_CanvasInput() {
}
$h_Ltrivalibs_utils_events_CanvasInput.prototype = $p;
$p.ci = (function(tpf) {
  this.gi.ci(tpf);
  this.gj.ci(tpf);
});
var $d_Ltrivalibs_utils_events_CanvasInput = new $TypeData().i($c_Ltrivalibs_utils_events_CanvasInput, "trivalibs.utils.events.CanvasInput", ({
  dX: 1
}));
function $ct_Ltrivalibs_utils_events_DragGesture__F0__D__D__($thiz, pointersOf, glideMinSpeed, glideHalfLife) {
  $thiz.kF = pointersOf;
  $thiz.kE = glideHalfLife;
  $thiz.dy = null;
  $thiz.gl = 0.0;
  $thiz.gm = 0.0;
  $thiz.cb = 0.0;
  $thiz.cc = 0.0;
  $thiz.as = 0.0;
  $thiz.at = 0.0;
  $thiz.gk = (glideHalfLife > 0.0);
  var s = (glideMinSpeed / 1000.0);
  $thiz.kD = ((s < 0.001) ? 0.001 : s);
  return $thiz;
}
function $ct_Ltrivalibs_utils_events_DragGesture__Ltrivalibs_utils_events_InputState__D__D__($thiz, input, glideMinSpeed, glideHalfLife) {
  $ct_Ltrivalibs_utils_events_DragGesture__F0__D__D__($thiz, $ps_Ltrivalibs_utils_events_DragGesture__DragGesture$superArg$1__Ltrivalibs_utils_events_InputState__D__D__F0(input, glideMinSpeed, glideHalfLife), glideMinSpeed, glideHalfLife);
  return $thiz;
}
function $ps_Ltrivalibs_utils_events_DragGesture__DragGesture$superArg$1__Ltrivalibs_utils_events_InputState__D__D__F0(input, glideMinSpeed, glideHalfLife) {
  return new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => input.ak));
}
/** @constructor */
function $c_Ltrivalibs_utils_events_DragGesture() {
  this.kF = null;
  this.kE = 0.0;
  this.dy = null;
  this.gl = 0.0;
  this.gm = 0.0;
  this.cb = 0.0;
  this.cc = 0.0;
  this.as = 0.0;
  this.at = 0.0;
  this.gk = false;
  this.kD = 0.0;
}
$p = $c_Ltrivalibs_utils_events_DragGesture.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_DragGesture;
/** @constructor */
function $h_Ltrivalibs_utils_events_DragGesture() {
}
$h_Ltrivalibs_utils_events_DragGesture.prototype = $p;
$p.mM = (function() {
  return $ct_T2__O__O__(new $c_T2(), this.cb, this.cc);
});
$p.ci = (function(tpf) {
  var d = $m_Ltrivalibs_utils_events_gestures$package$().l3(this.kF.eK());
  if ((d === null)) {
    this.dy = null;
    if (this.gk) {
      var p$proxy1 = ((this.as * this.as) + (this.at * this.at));
      var $x_1 = ((+Math.sqrt(p$proxy1)) >= this.kD);
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var e$proxy1 = (tpf / this.kE);
      var f = (+Math.pow(0.5, e$proxy1));
      this.as = (this.as * f);
      this.at = (this.at * f);
      this.cb = (this.as * tpf);
      this.cc = (this.at * tpf);
    } else {
      this.as = 0.0;
      this.at = 0.0;
      this.cb = 0.0;
      this.cc = 0.0;
    }
  } else {
    if ($m_Ltrivalibs_utils_events_input\uff3fstate$package$().gK(this.dy, d.bE)) {
      this.cb = (d.cO - this.gl);
      this.cc = (d.cP - this.gm);
      if ((this.gk && (tpf > 0.0))) {
        var e$proxy2 = (tpf / 40.0);
        var k = (1.0 - (+Math.pow(0.5, e$proxy2)));
        this.as = (this.as + (((this.cb / tpf) - this.as) * k));
        this.at = (this.at + (((this.cc / tpf) - this.at) * k));
      }
    } else {
      if ((this.dy === null)) {
        this.as = 0.0;
        this.at = 0.0;
      }
      this.cb = 0.0;
      this.cc = 0.0;
    }
    this.dy = d.bE;
    this.gl = d.cO;
    this.gm = d.cP;
  }
});
var $d_Ltrivalibs_utils_events_DragGesture = new $TypeData().i($c_Ltrivalibs_utils_events_DragGesture, "trivalibs.utils.events.DragGesture", ({
  dY: 1
}));
function $ct_Ltrivalibs_utils_events_HoldGesture__F0__D__D__($thiz, pointersOf, holdDelay, holdRadius) {
  $thiz.kI = pointersOf;
  $thiz.kG = holdDelay;
  $thiz.kH = holdRadius;
  $thiz.eH = null;
  $thiz.cN = 0.0;
  $thiz.dA = false;
  $thiz.dz = false;
  $thiz.cd = false;
  return $thiz;
}
function $ct_Ltrivalibs_utils_events_HoldGesture__Ltrivalibs_utils_events_InputState__D__D__($thiz, input, holdDelay, holdRadius) {
  $ct_Ltrivalibs_utils_events_HoldGesture__F0__D__D__($thiz, $ps_Ltrivalibs_utils_events_HoldGesture__HoldGesture$superArg$1__Ltrivalibs_utils_events_InputState__D__D__F0(input, holdDelay, holdRadius), holdDelay, holdRadius);
  return $thiz;
}
function $ps_Ltrivalibs_utils_events_HoldGesture__HoldGesture$superArg$1__Ltrivalibs_utils_events_InputState__D__D__F0(input, holdDelay, holdRadius) {
  return new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => input.ak));
}
/** @constructor */
function $c_Ltrivalibs_utils_events_HoldGesture() {
  this.kI = null;
  this.kG = 0.0;
  this.kH = 0.0;
  this.eH = null;
  this.cN = 0.0;
  this.dA = false;
  this.dz = false;
  this.cd = false;
}
$p = $c_Ltrivalibs_utils_events_HoldGesture.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_HoldGesture;
/** @constructor */
function $h_Ltrivalibs_utils_events_HoldGesture() {
}
$h_Ltrivalibs_utils_events_HoldGesture.prototype = $p;
$p.ci = (function(tpf) {
  var d = $m_Ltrivalibs_utils_events_gestures$package$().l3(this.kI.eK());
  if ((d === null)) {
    this.eH = null;
    this.cN = 0.0;
    this.dA = false;
    this.dz = false;
    this.cd = false;
  } else {
    var pid = d.bE;
    if ((!$m_Ltrivalibs_utils_events_input\uff3fstate$package$().gK(this.eH, pid))) {
      this.eH = pid;
      this.cN = 0.0;
      this.dA = false;
      this.dz = false;
    }
    this.cN = (this.cN + tpf);
    if (this.dz) {
      this.cd = true;
    } else if ((this.cN < this.kG)) {
      var dx = (d.cO - d.go);
      var dy = (d.cP - d.gp);
      var p$proxy2 = ((dx * dx) + (dy * dy));
      if (((+Math.sqrt(p$proxy2)) > this.kH)) {
        this.dA = true;
      }
      this.cd = false;
    } else if (this.dA) {
      this.cd = false;
    } else {
      this.dz = true;
      this.cd = true;
    }
  }
});
var $d_Ltrivalibs_utils_events_HoldGesture = new $TypeData().i($c_Ltrivalibs_utils_events_HoldGesture, "trivalibs.utils.events.HoldGesture", ({
  dZ: 1
}));
function $p_Ltrivalibs_utils_events_InputState__freeSlot__Ltrivalibs_utils_events_Pointer($thiz) {
  var i = 0;
  while ((i < ($thiz.dD.length | 0))) {
    if (($thiz.dD[i].bE === null)) {
      return $thiz.dD[i];
    }
    i = ((1 + i) | 0);
  }
  return null;
}
function $p_Ltrivalibs_utils_events_InputState__slotById__D__Ltrivalibs_utils_events_Pointer($thiz, id) {
  var i = 0;
  while ((i < ($thiz.ak.length | 0))) {
    var p = $thiz.ak[i];
    if ($m_Ltrivalibs_utils_events_input\uff3fstate$package$().gK(p.bE, id)) {
      return p;
    }
    i = ((1 + i) | 0);
  }
  return null;
}
function $p_Ltrivalibs_utils_events_InputState__removePointer__D__V($thiz, id) {
  var p = $p_Ltrivalibs_utils_events_InputState__slotById__D__Ltrivalibs_utils_events_Pointer($thiz, id);
  if ((p !== null)) {
    p.bE = null;
    var idx = ($thiz.ak.indexOf(p) | 0);
    if ((idx >= 0)) {
      $thiz.ak.splice(idx, 1);
    }
  }
}
function $p_Ltrivalibs_utils_events_InputState__install__V($thiz) {
  var i = 0;
  while ((i < $thiz.kN)) {
    $thiz.dD.push(new $c_Ltrivalibs_utils_events_Pointer());
    i = ((1 + i) | 0);
  }
  $m_Ltrivalibs_utils_events_keyboard$package$().np($thiz.dB, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((k$3) => {
    if ((!(!(!(!(!$thiz.dC.hasOwnProperty(k$3))))))) {
      var value$proxy1 = (+Date.now());
      $thiz.dC[k$3] = value$proxy1;
      if ((!($thiz.a7 === (void 0)))) {
        (0, $thiz.a7)();
      }
    }
  })), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((k$3$1) => {
    delete $thiz.dC[k$3$1];
    if ((!($thiz.a7 === (void 0)))) {
      (0, $thiz.a7)();
    }
  })), false);
  $m_Ltrivalibs_utils_events_pointer$package$().nV($thiz.kK, $m_Ltrivalibs_utils_events_pointer$package$().nW(), new $c_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078(((v1$2, v2$2, v3$2, v4$2, v5$2) => {
    var button = (v1$2 | 0);
    var id = (+v2$2);
    var x$1 = (+v3$2);
    var y = (+v4$2);
    if ($thiz.kM) {
      $thiz.dB.focus();
    }
    var key$proxy3 = ("" + button);
    var value$proxy2 = (+Date.now());
    $thiz.eI[key$proxy3] = value$proxy2;
    var slot = $p_Ltrivalibs_utils_events_InputState__freeSlot__Ltrivalibs_utils_events_Pointer($thiz);
    if ((slot !== null)) {
      slot.bE = id;
      slot.gn = button;
      (+Date.now());
      slot.go = x$1;
      slot.gp = y;
      slot.cO = x$1;
      slot.cP = y;
      $thiz.ak.push(slot);
      ($thiz.ak.length | 0);
    }
    if ((!($thiz.a7 === (void 0)))) {
      (0, $thiz.a7)();
    }
  })), new $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825(((v1$2$1, v2$2$1, v3$2$1) => {
    var id$1 = (+v1$2$1);
    var x$2 = (+v2$2$1);
    var y$1 = (+v3$2$1);
    var p = $p_Ltrivalibs_utils_events_InputState__slotById__D__Ltrivalibs_utils_events_Pointer($thiz, id$1);
    if ((p !== null)) {
      p.cO = x$2;
      p.cP = y$1;
      if ((($thiz.ak.length | 0) > 0)) {
        $thiz.ak[0];
      }
    }
  })), new $c_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a(((v1$2$2, v2$2$2, v3$2$2, v4$2$1) => {
    var button$1 = (v1$2$2 | 0);
    var id$2 = (+v2$2$2);
    delete $thiz.eI[("" + button$1)];
    $p_Ltrivalibs_utils_events_InputState__removePointer__D__V($thiz, id$2);
    if ((!($thiz.a7 === (void 0)))) {
      (0, $thiz.a7)();
    }
  })), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v1$2$3) => {
    $p_Ltrivalibs_utils_events_InputState__removePointer__D__V($thiz, (+v1$2$3));
    if ((!($thiz.a7 === (void 0)))) {
      (0, $thiz.a7)();
    }
  })), $thiz.kO);
  $thiz.dB.addEventListener("focus", $thiz.kL);
  $thiz.dB.addEventListener("blur", $thiz.kJ);
}
/** @constructor */
function $c_Ltrivalibs_utils_events_InputState(el, keyTarget, suppressContextMenu, onActivity, focusOnPointerDown, maxPointers) {
  this.kK = null;
  this.dB = null;
  this.kO = false;
  this.a7 = null;
  this.kM = false;
  this.kN = 0;
  this.dC = null;
  this.eI = null;
  this.dD = null;
  this.ak = null;
  this.kL = null;
  this.kJ = null;
  this.kK = el;
  this.dB = keyTarget;
  this.kO = suppressContextMenu;
  this.a7 = onActivity;
  this.kM = focusOnPointerDown;
  this.kN = maxPointers;
  this.dC = ({});
  this.eI = ({});
  this.dD = [];
  this.ak = [];
  if (Object.is(keyTarget, window)) {
    (!(!document.hasFocus()));
  } else {
    document.activeElement;
  }
  this.kL = ((_$1$3) => {
    if ((!(this.a7 === (void 0)))) {
      (0, this.a7)();
    }
  });
  this.kJ = ((_$2$3) => {
    if ((!(this.a7 === (void 0)))) {
      (0, this.a7)();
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
$p.au = (function(key) {
  return (!(!(!(!this.dC.hasOwnProperty(key)))));
});
$p.no = (function(button) {
  var key$proxy7 = ("" + button);
  return (!(!(!(!this.eI.hasOwnProperty(key$proxy7)))));
});
$p.lp = (function() {
  return (this.ak.length | 0);
});
var $d_Ltrivalibs_utils_events_InputState = new $TypeData().i($c_Ltrivalibs_utils_events_InputState, "trivalibs.utils.events.InputState", ({
  e0: 1
}));
/** @constructor */
function $c_Ltrivalibs_utils_events_Pointer() {
  this.bE = null;
  this.gn = 0;
  this.go = 0.0;
  this.gp = 0.0;
  this.cO = 0.0;
  this.cP = 0.0;
  this.bE = null;
  this.gn = 0;
  this.go = 0.0;
  this.gp = 0.0;
  this.cO = 0.0;
  this.cP = 0.0;
}
$p = $c_Ltrivalibs_utils_events_Pointer.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_Pointer;
/** @constructor */
function $h_Ltrivalibs_utils_events_Pointer() {
}
$h_Ltrivalibs_utils_events_Pointer.prototype = $p;
var $d_Ltrivalibs_utils_events_Pointer = new $TypeData().i($c_Ltrivalibs_utils_events_Pointer, "trivalibs.utils.events.Pointer", ({
  e1: 1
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
$p.l3 = (function(pointers) {
  var i = 0;
  while ((i < (pointers.length | 0))) {
    var p = pointers[i];
    if ((p.gn === 0)) {
      return p;
    }
    i = ((1 + i) | 0);
  }
  return null;
});
var $d_Ltrivalibs_utils_events_gestures$package$ = new $TypeData().i($c_Ltrivalibs_utils_events_gestures$package$, "trivalibs.utils.events.gestures$package$", ({
  e2: 1
}));
var $n_Ltrivalibs_utils_events_gestures$package$;
function $m_Ltrivalibs_utils_events_gestures$package$() {
  if ((!$n_Ltrivalibs_utils_events_gestures$package$)) {
    $n_Ltrivalibs_utils_events_gestures$package$ = new $c_Ltrivalibs_utils_events_gestures$package$();
  }
  return $n_Ltrivalibs_utils_events_gestures$package$;
}
/** @constructor */
function $c_Ltrivalibs_utils_events_input\uff3fstate$package$() {
}
$p = $c_Ltrivalibs_utils_events_input\uff3fstate$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_input\uff3fstate$package$;
/** @constructor */
function $h_Ltrivalibs_utils_events_input\uff3fstate$package$() {
}
$h_Ltrivalibs_utils_events_input\uff3fstate$package$.prototype = $p;
$p.gK = (function(a, b) {
  return ((!((a === null) || (b === null))) && ((+a) === (+b)));
});
var $d_Ltrivalibs_utils_events_input\uff3fstate$package$ = new $TypeData().i($c_Ltrivalibs_utils_events_input\uff3fstate$package$, "trivalibs.utils.events.input_state$package$", ({
  e3: 1
}));
var $n_Ltrivalibs_utils_events_input\uff3fstate$package$;
function $m_Ltrivalibs_utils_events_input\uff3fstate$package$() {
  if ((!$n_Ltrivalibs_utils_events_input\uff3fstate$package$)) {
    $n_Ltrivalibs_utils_events_input\uff3fstate$package$ = new $c_Ltrivalibs_utils_events_input\uff3fstate$package$();
  }
  return $n_Ltrivalibs_utils_events_input\uff3fstate$package$;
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
$p.nn = (function(canvas, initialFocus, holdDelay, holdRadius, suppressContextMenu, onActivity, dragGlideHalfLife, dragGlideMinSpeed) {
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
  e4: 1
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
$p.np = (function(el, onDown, onUp, keepDefault) {
  var down = ((e$3) => {
    var isTab = (e$3.code === "Tab");
    if (((!keepDefault) && (!isTab))) {
      e$3.preventDefault();
    }
    if ((!(!(!e$3.repeat)))) {
      onDown.c(e$3.code);
    }
  });
  var up = ((e$3$1) => {
    onUp.c(e$3$1.code);
  });
  el.addEventListener("keydown", down);
  el.addEventListener("keyup", up);
  return new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => {
    el.removeEventListener("keydown", down);
    el.removeEventListener("keyup", up);
  }));
});
var $d_Ltrivalibs_utils_events_keyboard$package$ = new $TypeData().i($c_Ltrivalibs_utils_events_keyboard$package$, "trivalibs.utils.events.keyboard$package$", ({
  e5: 1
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
$p.nV = (function(el, moveTarget, onDown, onMove, onUp, onCancel, suppressContextMenu) {
  var downFn = ((e$3) => {
    onDown.mh((e$3.button | 0), (+e$3.pointerId), (+e$3.clientX), (+e$3.clientY), (!(!e$3.isPrimary)));
  });
  var moveFn = ((e$3$1) => {
    onMove.mj((+e$3$1.pointerId), (+e$3$1.clientX), (+e$3$1.clientY));
  });
  var upFn = ((e$3$2) => {
    onUp.mi((e$3$2.button | 0), (+e$3$2.pointerId), (+e$3$2.clientX), (+e$3$2.clientY));
  });
  var cancelFn = ((e$3$3) => {
    onCancel.c((+e$3$3.pointerId));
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
$p.nW = (function() {
  return window;
});
var $d_Ltrivalibs_utils_events_pointer$package$ = new $TypeData().i($c_Ltrivalibs_utils_events_pointer$package$, "trivalibs.utils.events.pointer$package$", ({
  e6: 1
}));
var $n_Ltrivalibs_utils_events_pointer$package$;
function $m_Ltrivalibs_utils_events_pointer$package$() {
  if ((!$n_Ltrivalibs_utils_events_pointer$package$)) {
    $n_Ltrivalibs_utils_events_pointer$package$ = new $c_Ltrivalibs_utils_events_pointer$package$();
  }
  return $n_Ltrivalibs_utils_events_pointer$package$;
}
/** @constructor */
function $c_Ltrivalibs_utils_random_random$package$() {
}
$p = $c_Ltrivalibs_utils_random_random$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_random_random$package$;
/** @constructor */
function $h_Ltrivalibs_utils_random_random$package$() {
}
$h_Ltrivalibs_utils_random_random$package$.prototype = $p;
$p.dP = (function() {
  return (+Math.random());
});
$p.gR = (function(min, max) {
  return (((+Math.random()) * (max - min)) + min);
});
$p.o5 = (function(max) {
  return $doubleToInt(((+Math.random()) * max));
});
$p.eV = (function() {
  return ((((+Math.random()) + (+Math.random())) + (+Math.random())) / 3.0);
});
$p.cU = (function() {
  return ((2.0 * $m_Ltrivalibs_utils_random_random$package$().eV()) - 1.0);
});
$p.lo = (function(arr) {
  if (((arr.length | 0) === 0)) {
    throw Error("pick(): empty array");
  }
  return arr[$doubleToInt(((+Math.random()) * (arr.length | 0)))];
});
$p.ly = (function(arr) {
  var i = (((arr.length | 0) - 1) | 0);
  while ((i > 0)) {
    var j = $doubleToInt(((+Math.random()) * ((1 + i) | 0)));
    var tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
    i = ((i - 1) | 0);
  }
});
$p.lz = (function(arr) {
  var out = Array.from(arr);
  $m_Ltrivalibs_utils_random_random$package$().ly(out);
  return out;
});
var $d_Ltrivalibs_utils_random_random$package$ = new $TypeData().i($c_Ltrivalibs_utils_random_random$package$, "trivalibs.utils.random.random$package$", ({
  e9: 1
}));
var $n_Ltrivalibs_utils_random_random$package$;
function $m_Ltrivalibs_utils_random_random$package$() {
  if ((!$n_Ltrivalibs_utils_random_random$package$)) {
    $n_Ltrivalibs_utils_random_random$package$ = new $c_Ltrivalibs_utils_random_random$package$();
  }
  return $n_Ltrivalibs_utils_random_random$package$;
}
/** @constructor */
function $c_jl_Character$() {
  this.lR = null;
  $n_jl_Character$ = this;
  this.lR = $constArrUDiffs_I(67, "1C]4m6m=c4]4]4]4]4]4]4]4]4]3g4]2m9]2m1Jm1m9s4g5mm6]3]4mm12>mEm1m6m1]3]=]DI]1<m24mIs4g2c4w9];]4]<]3m3m=m3mH]8]2m=mBHm3]4mK3{gggg2:g=m@]13]4E]");
}
$p = $c_jl_Character$.prototype = new $h_O();
$p.constructor = $c_jl_Character$;
/** @constructor */
function $h_jl_Character$() {
}
$h_jl_Character$.prototype = $p;
$p.oL = (function(codePoint) {
  if (((codePoint >>> 0) > 1114111)) {
    throw new $c_jl_IllegalArgumentException();
  }
  return String.fromCodePoint(codePoint);
});
var $d_jl_Character$ = new $TypeData().i($c_jl_Character$, "java.lang.Character$", ({
  Y: 1,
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
function $c_jl_Number() {
}
$p = $c_jl_Number.prototype = new $h_O();
$p.constructor = $c_jl_Number;
/** @constructor */
function $h_jl_Number() {
}
$h_jl_Number.prototype = $p;
function $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, s, e, enableSuppression, writableStackTrace) {
  $thiz.hb = s;
  if (writableStackTrace) {
    $thiz.n3();
  }
  return $thiz;
}
class $c_jl_Throwable extends Error {
  constructor() {
    super();
    this.hb = null;
  }
  lb() {
    return this.hb;
  }
  n3() {
    var reference = (false ? this.oX : this);
    if ((Object.prototype.toString.call(reference) !== "[object Error]")) {
      if (((Error.captureStackTrace === (void 0)) || (!(!Object.isSealed(this))))) {
        new Error();
      } else {
        Error.captureStackTrace(this);
      }
    }
    return this;
  }
  N() {
    var className = $objectClassName(this);
    var message = this.lb();
    return ((message === null) ? className : ((className + ": ") + message));
  }
  b3() {
    return $c_O.prototype.b3.call(this);
  }
  get "message"() {
    var m = this.lb();
    return ((m === null) ? "" : m);
  }
  get "name"() {
    return $objectClassName(this);
  }
  "toString"() {
    return this.N();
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
$p.N = (function() {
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
$p.N = (function() {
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
$p.N = (function() {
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
$p.N = (function() {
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
$p.N = (function() {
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
$p.N = (function() {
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
$p.N = (function() {
  return "<function5>";
});
/** @constructor */
function $c_sr_DoubleRef(elem) {
  this.co = 0.0;
  this.co = elem;
}
$p = $c_sr_DoubleRef.prototype = new $h_O();
$p.constructor = $c_sr_DoubleRef;
/** @constructor */
function $h_sr_DoubleRef() {
}
$h_sr_DoubleRef.prototype = $p;
$p.N = (function() {
  return ("" + this.co);
});
var $d_sr_DoubleRef = new $TypeData().i($c_sr_DoubleRef, "scala.runtime.DoubleRef", ({
  b7: 1,
  a: 1
}));
/** @constructor */
function $c_s_util_hashing_MurmurHash3$() {
  this.dX = 0;
  this.hl = 0;
  this.lS = 0;
  $n_s_util_hashing_MurmurHash3$ = this;
  this.dX = $f_T__hashCode__I("Seq");
  this.hl = $f_T__hashCode__I("Map");
  $f_T__hashCode__I("Set");
  this.lS = this.oP($m_sci_Nil$(), this.hl);
}
$p = $c_s_util_hashing_MurmurHash3$.prototype = new $h_s_util_hashing_MurmurHash3();
$p.constructor = $c_s_util_hashing_MurmurHash3$;
/** @constructor */
function $h_s_util_hashing_MurmurHash3$() {
}
$h_s_util_hashing_MurmurHash3$.prototype = $p;
$p.ol = (function(xs) {
  return ($is_sc_IndexedSeq(xs) ? this.nj(xs, this.dX) : ((xs instanceof $c_sci_List) ? this.nt(xs, this.dX) : this.nL(xs, this.dX)));
});
var $d_s_util_hashing_MurmurHash3$ = new $TypeData().i($c_s_util_hashing_MurmurHash3$, "scala.util.hashing.MurmurHash3$", ({
  be: 1,
  bd: 1
}));
var $n_s_util_hashing_MurmurHash3$;
function $m_s_util_hashing_MurmurHash3$() {
  if ((!$n_s_util_hashing_MurmurHash3$)) {
    $n_s_util_hashing_MurmurHash3$ = new $c_s_util_hashing_MurmurHash3$();
  }
  return $n_s_util_hashing_MurmurHash3$;
}
function $p_Lsketches_rooms_columns_DriftingColors__swapCandidates__I__sjs_js_Array($thiz, index) {
  var array = $thiz.fi;
  var res = [];
  var len = (array.length | 0);
  var i = 0;
  while ((i < len)) {
    var x0 = array[i];
    var x$2 = $thiz.cr[index];
    if ((((x0 === null) ? (x$2 === null) : (x0 === x$2)) || (($thiz.cr.indexOf(x0) | 0) < 0))) {
      (res.push(x0) | 0);
    }
    i = ((1 + i) | 0);
  }
  return res;
}
/** @constructor */
function $c_Lsketches_rooms_columns_DriftingColors(palette, selectionSize, swapsPerPillar, dropFromPalette) {
  this.i1 = 0;
  this.fi = null;
  this.cr = null;
  this.i1 = swapsPerPillar;
  var \u03b42$ = $m_Ltrivalibs_utils_random_random$package$().lz(palette.fp);
  this.fi = \u03b42$.slice(dropFromPalette);
  this.cr = $m_Lsketches_rooms_columns_Pillars$package$().nT(this.fi, selectionSize);
}
$p = $c_Lsketches_rooms_columns_DriftingColors.prototype = new $h_O();
$p.constructor = $c_Lsketches_rooms_columns_DriftingColors;
/** @constructor */
function $h_Lsketches_rooms_columns_DriftingColors() {
}
$h_Lsketches_rooms_columns_DriftingColors.prototype = $p;
$p.nG = (function() {
  var end = this.i1;
  var isEmpty = (end <= 0);
  var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
  if ((!isEmpty)) {
    var i = 0;
    while (true) {
      var index = $m_Ltrivalibs_utils_random_random$package$().o5((this.cr.length | 0));
      this.cr[index] = $m_Ltrivalibs_utils_random_random$package$().lo($p_Lsketches_rooms_columns_DriftingColors__swapCandidates__I__sjs_js_Array(this, index));
      if ((i === scala$collection$immutable$Range$$lastElement)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  return this.cr.slice();
});
var $d_Lsketches_rooms_columns_DriftingColors = new $TypeData().i($c_Lsketches_rooms_columns_DriftingColors, "sketches.rooms.columns.DriftingColors", ({
  bg: 1,
  bj: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_bloom_Bloom$$anon$1(bloomP$1, resultP$1, p$1, uBlurRadius$1, uIntensity$1) {
  this.ie = null;
  this.id = null;
  this.ig = null;
  this.ih = null;
  this.ie = p$1;
  this.id = bloomP$1;
  this.ig = resultP$1;
  this.ih = resultP$1;
}
$p = $c_Lsketchlib_utils_bloom_Bloom$$anon$1.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_bloom_Bloom$$anon$1;
/** @constructor */
function $h_Lsketchlib_utils_bloom_Bloom$$anon$1() {
}
$h_Lsketchlib_utils_bloom_Bloom$$anon$1.prototype = $p;
$p.nO = (function() {
  var Painter_this = this.ie;
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this, this.id);
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this, this.ig);
});
var $d_Lsketchlib_utils_bloom_Bloom$$anon$1 = new $TypeData().i($c_Lsketchlib_utils_bloom_Bloom$$anon$1, "sketchlib.utils.bloom.Bloom$$anon$1", ({
  bt: 1,
  br: 1
}));
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__rebuildLayers__V($thiz) {
  if (($thiz.bb > 0.0)) {
    var pairs = $m_Lsketchlib_utils_mirror_GaussianMirrorReflection$().ow($thiz.iq, $thiz.fw, $thiz.d3, $thiz.fs, $thiz.fr);
    $m_Lsketchlib_utils_mirror_GaussianMirrorReflection$().ov($thiz.fu, $thiz.ij, $thiz.il, $thiz.ik, $thiz.fw, $thiz.eb, $thiz.ir, $thiz.iu, $thiz.iv, $thiz.fx, $thiz.fy, $thiz.ip, pairs);
    var layers = [$thiz.ii];
    var i = 0;
    while ((i < (pairs << 1))) {
      layers.push($thiz.fu[i]);
      i = ((1 + i) | 0);
    }
    $thiz.d1.dR((void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), layers, (void 0), (void 0), (void 0), (void 0), (void 0));
  }
}
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__applySizing__V($thiz) {
  if (($thiz.bb > 0.0)) {
    var sigma = ((0.01 * $thiz.fs) * $thiz.d3);
    var p$proxy2 = ($thiz.ft * sigma);
    var p$proxy3 = (+Math.ceil(p$proxy2));
    var other$proxy1 = (0.5 * $thiz.d4);
    var mx = (+Math.min(p$proxy3, other$proxy1));
    var $x_1 = $thiz.ft;
    var p$proxy4 = $thiz.fr;
    var p$proxy5 = (($x_1 * sigma) * (+Math.max(p$proxy4, 1.0)));
    var p$proxy6 = (+Math.ceil(p$proxy5));
    var other$proxy2 = (0.5 * $thiz.bb);
    var my = (+Math.min(p$proxy6, other$proxy2));
    var pw = $doubleToInt(($thiz.d4 + (2.0 * mx)));
    var ph = $doubleToInt(($thiz.bb + (2.0 * my)));
    $thiz.ea.dR(pw, ph, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
    $thiz.d1.dR(pw, ph, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
    var BufferBinding_this = $thiz.fx;
    var x = pw;
    var y = ph;
    var x$1 = 0.0;
    var y$1 = 0.0;
    x$1 = x;
    y$1 = y;
    var a = BufferBinding_this.t;
    a[0] = x$1;
    a[1] = y$1;
    BufferBinding_this.v();
    var BufferBinding_this$2 = $thiz.fy;
    var value$proxy11 = $thiz.d3;
    var a$1 = BufferBinding_this$2.t;
    a$1[0] = value$proxy11;
    BufferBinding_this$2.v();
    $thiz.e8 = ($thiz.d4 / pw);
    $thiz.e9 = ($thiz.bb / ph);
    var BufferBinding_this$3 = $thiz.is;
    var x$2 = $thiz.e8;
    var y$2 = $thiz.e9;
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
    var a$2 = BufferBinding_this$3.t;
    a$2[0] = x$3;
    a$2[1] = y$3;
    a$2[2] = z$1;
    a$2[3] = w$1;
    BufferBinding_this$3.v();
    $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__rebuildLayers__V($thiz);
  }
}
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__deriveRefH__V($thiz) {
  var $x_2 = $thiz.bb;
  var $x_1 = $thiz.e7.aX;
  var this$1 = $thiz.e7;
  $thiz.d3 = (($x_2 * $x_1) / $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().h5(this$1.aX, this$1.c9));
}
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__default$proxy1$1__Ltrivalibs_graphics_math_cpu_Mat4($thiz) {
  var this$1 = $thiz.e7;
  return $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), this$1.eC, $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$(), this$1.lK());
}
/** @constructor */
function $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1(mirrorPanel$1, cropPanel$1, blurPanel$1, camera$1, blurStrength$1, blurRatioVertical$1, bakeLayer$1, pairCache$2, overscan$1, uRes$3, uVisHeight$3, uCrop$1, resolutionScale$1, uBlurStrength$3, strengthScale$2, uRatioVertical$3, uStrengthOffset$3, reflMat$1, uVp$1, uInvVp$1, p$4, scaleFactor$3, blurShadeH$2, cachedScale$2, blurShadeV$2, sampler$3) {
  this.ii = null;
  this.fu = null;
  this.d1 = null;
  this.ft = 0.0;
  this.ea = null;
  this.fx = null;
  this.fy = null;
  this.is = null;
  this.fv = 0.0;
  this.d2 = null;
  this.ir = null;
  this.iq = 0.0;
  this.iu = null;
  this.iv = null;
  this.im = null;
  this.iw = null;
  this.it = null;
  this.eb = null;
  this.fw = 0.0;
  this.ij = null;
  this.il = null;
  this.ik = null;
  this.ip = null;
  this.io = null;
  this.e7 = null;
  this.fs = 0.0;
  this.fr = 0.0;
  this.d4 = 0.0;
  this.bb = 0.0;
  this.d3 = 0.0;
  this.e8 = 0.0;
  this.e9 = 0.0;
  this.ii = bakeLayer$1;
  this.fu = pairCache$2;
  this.d1 = blurPanel$1;
  this.ft = overscan$1;
  this.ea = mirrorPanel$1;
  this.fx = uRes$3;
  this.fy = uVisHeight$3;
  this.is = uCrop$1;
  this.fv = resolutionScale$1;
  this.d2 = cropPanel$1;
  this.ir = uBlurStrength$3;
  this.iq = strengthScale$2;
  this.iu = uRatioVertical$3;
  this.iv = uStrengthOffset$3;
  this.im = reflMat$1;
  this.iw = uVp$1;
  this.it = uInvVp$1;
  this.eb = p$4;
  this.fw = scaleFactor$3;
  this.ij = blurShadeH$2;
  this.il = cachedScale$2;
  this.ik = blurShadeV$2;
  this.ip = sampler$3;
  this.io = ((cropPanel$1 === null) ? blurPanel$1 : cropPanel$1);
  this.e7 = camera$1;
  this.fs = blurStrength$1;
  this.fr = blurRatioVertical$1;
  this.d4 = 0.0;
  this.bb = 0.0;
  this.d3 = 0.0;
  this.e8 = 1.0;
  this.e9 = 1.0;
}
$p = $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1;
/** @constructor */
function $h_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1() {
}
$h_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1.prototype = $p;
$p.oh = (function(w, h) {
  var x = $doubleToInt((w * this.fv));
  var sw = ((x > 1) ? x : 1);
  var x$1 = $doubleToInt((h * this.fv));
  var sh = ((x$1 > 1) ? x$1 : 1);
  this.d4 = sw;
  this.bb = sh;
  $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__deriveRefH__V(this);
  if ((this.d2 !== null)) {
    this.d2.dR(sw, sh, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  }
  $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__applySizing__V(this);
});
$p.nN = (function(vp) {
  var cameraVP = ((vp === (void 0)) ? $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__default$proxy1$1__Ltrivalibs_graphics_math_cpu_Mat4(this) : vp);
  var m$1 = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), new $c_Ltrivalibs_graphics_math_cpu_Mat4(this.e8, 0.0, 0.0, 0.0, 0.0, this.e9, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0), $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$(), $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), cameraVP, $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$(), this.im));
  var BufferBinding_this = this.iw;
  var a = BufferBinding_this.t;
  a[0] = m$1.bd;
  a[1] = m$1.be;
  a[2] = m$1.bf;
  a[3] = m$1.bg;
  a[4] = m$1.bh;
  a[5] = m$1.bi;
  a[6] = m$1.bj;
  a[7] = m$1.bk;
  a[8] = m$1.bl;
  a[9] = m$1.bm;
  a[10] = m$1.bn;
  a[11] = m$1.bo;
  a[12] = m$1.bp;
  a[13] = m$1.bq;
  a[14] = m$1.br;
  a[15] = m$1.bs;
  BufferBinding_this.v();
  var BufferBinding_this$2 = this.it;
  var value$proxy14 = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__inverse__O__Ltrivalibs_graphics_math_Mat4Base__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), m$1, $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$());
  var a$1 = BufferBinding_this$2.t;
  a$1[0] = value$proxy14.bd;
  a$1[1] = value$proxy14.be;
  a$1[2] = value$proxy14.bf;
  a$1[3] = value$proxy14.bg;
  a$1[4] = value$proxy14.bh;
  a$1[5] = value$proxy14.bi;
  a$1[6] = value$proxy14.bj;
  a$1[7] = value$proxy14.bk;
  a$1[8] = value$proxy14.bl;
  a$1[9] = value$proxy14.bm;
  a$1[10] = value$proxy14.bn;
  a$1[11] = value$proxy14.bo;
  a$1[12] = value$proxy14.bp;
  a$1[13] = value$proxy14.bq;
  a$1[14] = value$proxy14.br;
  a$1[15] = value$proxy14.bs;
  BufferBinding_this$2.v();
  if ((this.d2 !== null)) {
    var Painter_this = this.eb;
    var c$proxy1 = this.d2;
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this, this.ea);
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this, this.d1);
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this, c$proxy1);
  } else {
    var Painter_this$2 = this.eb;
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this$2, this.ea);
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this$2, this.d1);
  }
});
var $d_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1 = new $TypeData().i($c_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1, "sketchlib.utils.mirror.GaussianMirrorReflection$$anon$1", ({
  bw: 1,
  bu: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_Pos3d$$anon$4(idx$4) {
  this.iE = 0;
  this.iE = idx$4;
}
$p = $c_Ltrivalibs_graphics_geometry_Pos3d$$anon$4.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_Pos3d$$anon$4;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_Pos3d$$anon$4() {
}
$h_Ltrivalibs_graphics_geometry_Pos3d$$anon$4.prototype = $p;
$p.b7 = (function(t) {
  return t.dN(this.iE);
});
var $d_Ltrivalibs_graphics_geometry_Pos3d$$anon$4 = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Pos3d$$anon$4, "trivalibs.graphics.geometry.Pos3d$$anon$4", ({
  bX: 1,
  bW: 1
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
$p.nb = (function(t, r, s) {
  var x = r.aA;
  var y = r.aB;
  var z = r.aC;
  var w = r.az;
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
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4(((1.0 - (yy + zz)) * s.k), ((xy + wz) * s.k), ((xz - wy) * s.k), 0.0, ((xy - wz) * s.l), ((1.0 - (xx + zz)) * s.l), ((yz + wx) * s.l), 0.0, ((xz + wy) * s.i), ((yz - wx) * s.i), ((1.0 - (xx + yy)) * s.i), 0.0, t.k, t.l, t.i, 1.0);
});
var $d_Ltrivalibs_graphics_math_cpu_Mat4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Mat4$, "trivalibs.graphics.math.cpu.Mat4$", ({
  ck: 1,
  c8: 1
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
  co: 1,
  cq: 1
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
  this.iG = null;
  this.iH = false;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec4$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec4$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec4$() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec4$.prototype = $p;
$p.h7 = (function() {
  if ((!this.iH)) {
    this.iG = new $c_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2();
    this.iH = true;
  }
  return this.iG;
});
var $d_Ltrivalibs_graphics_math_cpu_Vec4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4$, "trivalibs.graphics.math.cpu.Vec4$", ({
  cu: 1,
  cg: 1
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
  this.iI = null;
  this.iI = f$2;
}
$p = $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13() {
}
$h_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13.prototype = $p;
$p.Z = (function(s) {
  return this.iI.c(s);
});
var $d_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13 = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13, "trivalibs.graphics.math.gpu.LeftScalar$$anon$13", ({
  cy: 1,
  cw: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_LetExpr(name) {
  this.a = null;
  this.iJ = null;
  this.iJ = name;
  $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(this, name);
}
$p = $c_Ltrivalibs_graphics_math_gpu_LetExpr.prototype = new $h_Ltrivalibs_graphics_math_gpu_Expr();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_LetExpr;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_LetExpr() {
}
$h_Ltrivalibs_graphics_math_gpu_LetExpr.prototype = $p;
$p.q = (function(value) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return (((("  let " + this.iJ) + " = ") + value.a) + ";");
});
var $d_Ltrivalibs_graphics_math_gpu_LetExpr = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_LetExpr, "trivalibs.graphics.math.gpu.LetExpr", ({
  cz: 1,
  P: 1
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
  cE: 1,
  N: 1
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
$p.bM = (function(m, x$2, v, x$4, x$5) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + m.a) + " * ") + v.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Mat4ImmutableOpsG_FloatExpr_Mat4Expr$", ({
  cF: 1,
  c9: 1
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
$p.dF = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("abs(" + a.a) + ")"));
});
$p.l7 = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("fract(" + a.a) + ")"));
});
$p.mY = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("exp(" + a.a) + ")"));
});
$p.ou = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("sin(" + a.a) + ")"));
});
$p.eT = (function(a, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("min(" + a.a) + ", ") + other.a) + ")"));
});
$p.eS = (function(a, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("max(" + a.a) + ", ") + other.a) + ")"));
});
$p.gA = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("saturate(" + a.a) + ")"));
});
$p.l6 = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(" + a.a) + " * 2.0 - 1.0)"));
});
$p.eP = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(" + a.a) + " * 0.5 + 0.5)"));
});
$p.ch = (function(a, b, t) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("mix(" + a.a) + ", ") + b.a) + ", ") + t.a) + ")"));
});
$p.a8 = (function(a, edge0, edge1) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("smoothstep(" + edge0.a) + ", ") + edge1.a) + ", ") + a.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$, "trivalibs.graphics.math.gpu.float_expr$package$given_NumExt_FloatExpr$", ({
  cG: 1,
  e7: 1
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
$p.aK = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.a) + " + ") + b.a) + ")"));
});
$p.dE = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.a) + " - ") + b.a) + ")"));
});
$p.ad = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.a) + " * ") + b.a) + ")"));
});
$p.m2 = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.a) + " / ") + b.a) + ")"));
});
$p.oN = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(-" + a.a) + ")"));
});
$p.kQ = (function(a, b) {
  return this.aK(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(b));
});
$p.b0 = (function(a, b) {
  return this.dE(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(b));
});
$p.y = (function(a, b) {
  return this.ad(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(b));
});
$p.eJ = (function(a, b) {
  return this.m2(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(b));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$, "trivalibs.graphics.math.gpu.float_expr$package$given_NumOps_FloatExpr$", ({
  cH: 1,
  e8: 1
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
$p.H = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".x"));
});
$p.w = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".y"));
});
$p.dI = (function(v, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("dot(" + v.a) + ", ") + other.a) + ")"));
});
$p.ns = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("length(" + v.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec2BaseG_FloatExpr_Vec2Expr$", ({
  cI: 1,
  cb: 1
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
$p.gr = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " + ") + other.a) + ")"));
});
$p.mb = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " + ") + scalar.a) + ")"));
});
$p.m4 = (function(v, x$2, scalar) {
  return this.mb(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(scalar));
});
$p.eY = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " - ") + other.a) + ")"));
});
$p.oD = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " - ") + scalar.a) + ")"));
});
$p.m3 = (function(v, x$2, scalar) {
  return this.oD(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(scalar));
});
$p.nD = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " * ") + other.a) + ")"));
});
$p.nC = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " * ") + scalar.a) + ")"));
});
$p.kR = (function(v, x$2, scalar) {
  return this.nC(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(scalar));
});
$p.gC = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " / ") + other.a) + ")"));
});
$p.mP = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " / ") + scalar.a) + ")"));
});
$p.gq = (function(v, x$2, scalar) {
  return this.mP(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(scalar));
});
$p.m7 = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("abs(" + v.a) + ")"));
});
$p.gH = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("fract(" + v.a) + ")"));
});
$p.lj = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("min(" + v.a) + ", ") + other.a) + ")"));
});
$p.nx = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("max(" + v.a) + ", ") + other.a) + ")"));
});
$p.l5 = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(" + v.a) + " * 2.0 - 1.0)"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec2ImmutableOpsG_FloatExpr_Vec2Expr$", ({
  cJ: 1,
  cc: 1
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
$p.H = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".x"));
});
$p.w = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".y"));
});
$p.cl = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".z"));
});
$p.dI = (function(v, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("dot(" + v.a) + ", ") + other.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec3BaseG_FloatExpr_Vec3Expr$", ({
  cK: 1,
  cd: 1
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
$p.gs = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " + ") + other.a) + ")"));
});
$p.mc = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " + ") + scalar.a) + ")"));
});
$p.m5 = (function(v, x$2, scalar) {
  return this.mc(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(scalar));
});
$p.eZ = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " - ") + other.a) + ")"));
});
$p.oE = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " - ") + scalar.a) + ")"));
});
$p.kP = (function(v, x$2, scalar) {
  return this.oE(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(scalar));
});
$p.af = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " * ") + scalar.a) + ")"));
});
$p.ce = (function(v, x$2, scalar) {
  return this.af(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().f().c(scalar));
});
$p.mQ = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " / ") + scalar.a) + ")"));
});
$p.mK = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("cross(" + v.a) + ", ") + other.a) + ")"));
});
$p.gP = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("normalize(" + v.a) + ")"));
});
$p.mX = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("exp(" + v.a) + ")"));
});
$p.nz = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("min(" + v.a) + ", ") + other.a) + ")"));
});
$p.gM = (function(v, x$2, b, t) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("mix(" + v.a) + ", ") + b.a) + ", ") + t.a) + ")"));
});
$p.gL = (function(v, x$2, b, t) {
  return this.gM(v, x$2, $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().cV(b), t);
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec3ImmutableOpsG_FloatExpr_Vec3Expr$", ({
  cL: 1,
  ce: 1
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
$p.H = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".x"));
});
$p.w = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".y"));
});
$p.cl = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".z"));
});
$p.bN = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".w"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec4BaseG_FloatExpr_Vec4Expr$", ({
  cM: 1,
  O: 1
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
$p.md = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " + ") + other.a) + ")"));
});
$p.gN = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " * ") + scalar.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec4ImmutableOpsG_FloatExpr_Vec4Expr$", ({
  cN: 1,
  ch: 1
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
  this.aa = null;
  this.fN = null;
  this.fO = null;
  this.fM = null;
  this.el = null;
  this.aa = canvas;
  this.fN = format;
  this.fO = null;
  this.fM = null;
  this.el = [];
}
$p = $c_Ltrivalibs_graphics_painter_CanvasSurface.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_CanvasSurface;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_CanvasSurface() {
}
$h_Ltrivalibs_graphics_painter_CanvasSurface.prototype = $p;
$p.h8 = (function() {
  return (this.aa.width | 0);
});
$p.gJ = (function() {
  return (this.aa.height | 0);
});
$p.mF = (function(painter) {
  var device = painter.j;
  this.fO = device.queue;
  var canvasContext = $m_Ltrivalibs_graphics_painter_WebGPU$().nd(this.aa);
  var f$proxy1 = this.fN;
  canvasContext.configure(({
    "device": device,
    "format": f$proxy1
  }));
  this.fM = canvasContext;
  this.aa.width = (this.aa.clientWidth | 0);
  this.aa.height = (this.aa.clientHeight | 0);
  var observer = new ResizeObserver(((entries$3) => {
    var entry = entries$3[0];
    var rw = (+entry.contentRect.width);
    var rh = (+entry.contentRect.height);
    if (((rw > 0.0) && (rh > 0.0))) {
      var w = $doubleToInt(rw);
      var h = $doubleToInt(rh);
      if (((w !== (this.aa.width | 0)) || (h !== (this.aa.height | 0)))) {
        this.aa.width = w;
        this.aa.height = h;
        var k = 0;
        while ((k < (this.el.length | 0))) {
          (0, this.el[k])(w, h);
          k = ((1 + k) | 0);
        }
      }
    }
  }));
  observer.observe(this.aa);
});
$p.mL = (function() {
  return this.fM.getCurrentTexture();
});
$p.o0 = (function(encoder) {
  this.fO.submit([encoder.finish()]);
});
$p.nK = (function(cb) {
  this.el.push(cb);
});
function $isArrayOf_Ltrivalibs_graphics_painter_CanvasSurface(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.R)));
}
var $d_Ltrivalibs_graphics_painter_CanvasSurface = new $TypeData().i($c_Ltrivalibs_graphics_painter_CanvasSurface, "trivalibs.graphics.painter.CanvasSurface", ({
  R: 1,
  d5: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Layer(painter, shade) {
  this.iT = 0;
  this.iS = null;
  this.iU = null;
  this.cy = null;
  this.dj = null;
  this.fU = null;
  this.eo = 0;
  this.di = 0;
  this.ai = null;
  this.ep = null;
  this.en = null;
  this.cy = painter;
  this.dj = shade;
  $f_Ltrivalibs_graphics_painter_Bindable__$init$__V(this);
  this.fU = null;
  this.eo = (-1);
  this.di = (-1);
  this.ai = [];
  this.ep = [];
  this.en = new $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter);
}
$p = $c_Ltrivalibs_graphics_painter_Layer.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Layer;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Layer() {
}
$h_Ltrivalibs_graphics_painter_Layer.prototype = $p;
$p.dH = (function() {
  return this.iT;
});
$p.gv = (function() {
  return this.iS;
});
$p.gS = (function() {
  return this.iU;
});
$p.eL = (function(x$1) {
  this.iT = x$1;
});
$p.gw = (function(x$1) {
  this.iS = x$1;
});
$p.gT = (function(x$1) {
  this.iU = x$1;
});
$p.lx = (function() {
  return this.dj;
});
$p.bG = (function() {
  return this.ai;
});
$p.b6 = (function() {
  return this.ep;
});
$p.li = (function() {
  return ((this.dj.du !== null) && (((this.ep.length | 0) === 0) || (this.ep[0] === null)));
});
$p.nY = (function(panel) {
  if (this.li()) {
    var key$proxy1 = this.dj.g0[0];
    if ((!(!(!(!(!panel.ew.hasOwnProperty(key$proxy1))))))) {
      var items = this.en.dh;
      if (((items.length | 0) === 0)) {
        return true;
      } else {
        var any = false;
        var i = 0;
        while (((i < (items.length | 0)) && (!any))) {
          var pbs = items[i].b6();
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
$p.on = (function(blendState, mipSource, mipTarget) {
  if ((blendState !== (void 0))) {
    this.fU = blendState;
  }
  if ((mipSource !== (void 0))) {
    var v = (mipSource | 0);
    this.eo = v;
  }
  if ((mipTarget !== (void 0))) {
    var v$1 = (mipTarget | 0);
    this.di = v$1;
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Layer = new $TypeData().i($c_Ltrivalibs_graphics_painter_Layer, "trivalibs.graphics.painter.Layer", ({
  cZ: 1,
  Q: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Shape(painter, form, shade) {
  this.jq = 0;
  this.jp = null;
  this.js = null;
  this.eB = null;
  this.cH = null;
  this.g5 = null;
  this.g3 = null;
  this.g2 = null;
  this.bA = null;
  this.jr = null;
  this.g4 = null;
  this.eB = painter;
  this.cH = form;
  this.g5 = shade;
  $f_Ltrivalibs_graphics_painter_Bindable__$init$__V(this);
  this.g3 = "none";
  this.g2 = null;
  this.bA = [];
  this.jr = [];
  this.g4 = new $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter);
}
$p = $c_Ltrivalibs_graphics_painter_Shape.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Shape;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Shape() {
}
$h_Ltrivalibs_graphics_painter_Shape.prototype = $p;
$p.dH = (function() {
  return this.jq;
});
$p.gv = (function() {
  return this.jp;
});
$p.gS = (function() {
  return this.js;
});
$p.eL = (function(x$1) {
  this.jq = x$1;
});
$p.gw = (function(x$1) {
  this.jp = x$1;
});
$p.gT = (function(x$1) {
  this.js = x$1;
});
$p.lx = (function() {
  return this.g5;
});
$p.bG = (function() {
  return this.bA;
});
$p.b6 = (function() {
  return this.jr;
});
$p.oo = (function(cullMode, blendState) {
  if ((cullMode !== (void 0))) {
    this.g3 = cullMode;
  }
  if ((blendState !== (void 0))) {
    this.g2 = blendState;
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Shape = new $TypeData().i($c_Ltrivalibs_graphics_painter_Shape, "trivalibs.graphics.painter.Shape", ({
  d4: 1,
  Q: 1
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
$p.dT = (function() {
  return "front_facing";
});
$p.dU = (function() {
  return "bool";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$, "trivalibs.graphics.shader.builtins$package$BuiltinFrontFacing$given_BuiltinType_BuiltinFrontFacing$", ({
  dk: 1,
  q: 1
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
$p.dT = (function() {
  return "instance_index";
});
$p.dU = (function() {
  return "u32";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$, "trivalibs.graphics.shader.builtins$package$BuiltinInstanceIndex$given_BuiltinType_BuiltinInstanceIndex$", ({
  dl: 1,
  q: 1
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
$p.dT = (function() {
  return "position";
});
$p.dU = (function() {
  return "vec4<f32>";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$, "trivalibs.graphics.shader.builtins$package$BuiltinPosition$given_BuiltinType_BuiltinPosition$", ({
  dm: 1,
  q: 1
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
$p.dT = (function() {
  return "vertex_index";
});
$p.dU = (function() {
  return "u32";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$, "trivalibs.graphics.shader.builtins$package$BuiltinVertexIndex$given_BuiltinType_BuiltinVertexIndex$", ({
  dn: 1,
  q: 1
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
  this.ge = null;
  this.ge = prefix;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor() {
}
$h_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor.prototype = $p;
$p.s = (function(name) {
  return new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget(((this.ge === "") ? name : ((this.ge + ".") + name)));
});
var $d_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor, "trivalibs.graphics.shader.dsl.TypedAssignAccessor", ({
  dv: 1,
  p: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(prefix) {
  this.gf = null;
  this.gf = prefix;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor() {
}
$h_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor.prototype = $p;
$p.d = (function(name) {
  return ((this.gf === "") ? $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), name) : $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), ((this.gf + ".") + name)));
});
var $d_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor, "trivalibs.graphics.shader.dsl.TypedExprAccessor", ({
  dw: 1,
  p: 1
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
  dx: 1,
  p: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_VertexOut(prefix) {
  this.jE = null;
  this.bD = null;
  this.jE = prefix;
  this.bD = new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget((prefix + ".position"));
}
$p = $c_Ltrivalibs_graphics_shader_dsl_VertexOut.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_VertexOut;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_VertexOut() {
}
$h_Ltrivalibs_graphics_shader_dsl_VertexOut.prototype = $p;
$p.s = (function(name) {
  return new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget(((this.jE + ".") + name));
});
var $d_Ltrivalibs_graphics_shader_dsl_VertexOut = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_VertexOut, "trivalibs.graphics.shader.dsl.VertexOut", ({
  dz: 1,
  p: 1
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
$p.b4 = (function() {
  return false;
});
$p.aN = (function() {
  return "texture_depth_2d";
});
$p.bJ = (function() {
  return true;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$, "trivalibs.graphics.shader.types$package$given_WGSLType_DepthTexture2D$", ({
  dS: 1,
  d: 1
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
$p.bJ = (function() {
  return false;
});
$p.aN = (function() {
  return "sampler";
});
$p.b4 = (function() {
  return true;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$, "trivalibs.graphics.shader.types$package$given_WGSLType_Sampler$", ({
  dT: 1,
  d: 1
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
$p.b4 = (function() {
  return false;
});
$p.bJ = (function() {
  return false;
});
$p.aN = (function() {
  return "texture_2d<f32>";
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$, "trivalibs.graphics.shader.types$package$given_WGSLType_Texture2D$", ({
  dU: 1,
  d: 1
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
      return $thiz.R();
      break;
    }
    case 1: {
      return $thiz.X();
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
      return $thiz.bO;
      break;
    }
    case 2: {
      return $thiz.cm;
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
      return $thiz.an;
      break;
    }
    case 1: {
      return $thiz.aw;
      break;
    }
    case 2: {
      return $thiz.aP;
      break;
    }
    case 3: {
      return $thiz.aQ;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (n + " is out of bounds (min 0, max 3)"));
    }
  }
}
/** @constructor */
function $c_sc_Iterator$() {
  this.f5 = null;
  $n_sc_Iterator$ = this;
  this.f5 = new $c_sc_Iterator$$anon$19();
}
$p = $c_sc_Iterator$.prototype = new $h_O();
$p.constructor = $c_sc_Iterator$;
/** @constructor */
function $h_sc_Iterator$() {
}
$h_sc_Iterator$.prototype = $p;
var $d_sc_Iterator$ = new $TypeData().i($c_sc_Iterator$, "scala.collection.Iterator$", ({
  aq: 1,
  a: 1,
  ap: 1
}));
var $n_sc_Iterator$;
function $m_sc_Iterator$() {
  if ((!$n_sc_Iterator$)) {
    $n_sc_Iterator$ = new $c_sc_Iterator$();
  }
  return $n_sc_Iterator$;
}
/** @constructor */
function $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c(f) {
  this.hf = null;
  this.hf = f;
}
$p = $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c.prototype = new $h_sr_AbstractFunction0();
$p.constructor = $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c;
/** @constructor */
function $h_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c() {
}
$h_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c.prototype = $p;
$p.eK = (function() {
  return (0, this.hf)();
});
var $d_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c = new $TypeData().i($c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c, "scala.runtime.AbstractFunction0.$$Lambda$07eded5776954a9c145e92c329afd52873ad179c", ({
  aW: 1,
  aV: 1,
  a9: 1
}));
/** @constructor */
function $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(f) {
  this.hg = null;
  this.hg = f;
}
$p = $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919.prototype = new $h_sr_AbstractFunction1();
$p.constructor = $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919;
/** @constructor */
function $h_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919() {
}
$h_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919.prototype = $p;
$p.c = (function(x0) {
  return (0, this.hg)(x0);
});
var $d_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919 = new $TypeData().i($c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919, "scala.runtime.AbstractFunction1.$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919", ({
  aY: 1,
  aX: 1,
  k: 1
}));
/** @constructor */
function $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(f) {
  this.hh = null;
  this.hh = f;
}
$p = $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8.prototype = new $h_sr_AbstractFunction2();
$p.constructor = $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8;
/** @constructor */
function $h_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8() {
}
$h_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8.prototype = $p;
$p.cQ = (function(x0, x1) {
  return (0, this.hh)(x0, x1);
});
var $d_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8 = new $TypeData().i($c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8, "scala.runtime.AbstractFunction2.$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8", ({
  b0: 1,
  aZ: 1,
  aa: 1
}));
/** @constructor */
function $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825(f) {
  this.hi = null;
  this.hi = f;
}
$p = $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825.prototype = new $h_sr_AbstractFunction3();
$p.constructor = $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825;
/** @constructor */
function $h_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825() {
}
$h_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825.prototype = $p;
$p.mj = (function(x0, x1, x2) {
  return (0, this.hi)(x0, x1, x2);
});
var $d_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825 = new $TypeData().i($c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825, "scala.runtime.AbstractFunction3.$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825", ({
  b2: 1,
  b1: 1,
  ab: 1
}));
/** @constructor */
function $c_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a(f) {
  this.hj = null;
  this.hj = f;
}
$p = $c_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a.prototype = new $h_sr_AbstractFunction4();
$p.constructor = $c_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a;
/** @constructor */
function $h_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a() {
}
$h_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a.prototype = $p;
$p.mi = (function(x0, x1, x2, x3) {
  return (0, this.hj)(x0, x1, x2, x3);
});
var $d_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a = new $TypeData().i($c_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a, "scala.runtime.AbstractFunction4.$$Lambda$451042f443265710aa66de6985cba67480d9b00a", ({
  b4: 1,
  b3: 1,
  ac: 1
}));
/** @constructor */
function $c_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078(f) {
  this.hk = null;
  this.hk = f;
}
$p = $c_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078.prototype = new $h_sr_AbstractFunction5();
$p.constructor = $c_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078;
/** @constructor */
function $h_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078() {
}
$h_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078.prototype = $p;
$p.mh = (function(x0, x1, x2, x3, x4) {
  return (0, this.hk)(x0, x1, x2, x3, x4);
});
var $d_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078 = new $TypeData().i($c_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078, "scala.runtime.AbstractFunction5.$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078", ({
  b6: 1,
  b5: 1,
  ad: 1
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
$p.cS = (function(f) {
  return ((arg1$2) => f.c(arg1$2));
});
var $d_sjs_js_Any$ = new $TypeData().i($c_sjs_js_Any$, "scala.scalajs.js.Any$", ({
  b9: 1,
  bb: 1,
  bc: 1
}));
var $n_sjs_js_Any$;
function $m_sjs_js_Any$() {
  if ((!$n_sjs_js_Any$)) {
    $n_sjs_js_Any$ = new $c_sjs_js_Any$();
  }
  return $n_sjs_js_Any$;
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
$p.c = (function(x) {
  return new $c_Ltrivalibs_graphics_math_cpu_Vec4((+x.an), (+x.aw), (+x.aP), (+x.aQ));
});
var $d_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2, "trivalibs.graphics.math.cpu.Vec4$$anon$2", ({
  cv: 1,
  C: 1,
  k: 1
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
$p.c = (function(x) {
  return $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().M((+x));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1 = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1, "trivalibs.graphics.math.gpu.float_expr$package$$anon$1", ({
  cD: 1,
  C: 1,
  k: 1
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
$p.b4 = (function() {
  return false;
});
$p.bJ = (function() {
  return false;
});
$p.aN = (function() {
  return "f32";
});
$p.cW = (function() {
  return "float32";
});
$p.dK = (function() {
  return 1;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$, "trivalibs.graphics.shader.types$package$given_F32Type_Float$", ({
  dN: 1,
  d: 1,
  o: 1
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
$p.b4 = (function() {
  return false;
});
$p.bJ = (function() {
  return false;
});
$p.aN = (function() {
  return "mat4x4<f32>";
});
$p.cW = (function() {
  return "";
});
$p.dK = (function() {
  return 16;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$, "trivalibs.graphics.shader.types$package$given_F32Type_Mat4$", ({
  dO: 1,
  d: 1,
  o: 1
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
$p.b4 = (function() {
  return false;
});
$p.bJ = (function() {
  return false;
});
$p.aN = (function() {
  return "vec2<f32>";
});
$p.cW = (function() {
  return "float32x2";
});
$p.dK = (function() {
  return 2;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec2$", ({
  dP: 1,
  d: 1,
  o: 1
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
$p.b4 = (function() {
  return false;
});
$p.bJ = (function() {
  return false;
});
$p.aN = (function() {
  return "vec3<f32>";
});
$p.cW = (function() {
  return "float32x3";
});
$p.dK = (function() {
  return 3;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec3$", ({
  dQ: 1,
  d: 1,
  o: 1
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
$p.b4 = (function() {
  return false;
});
$p.bJ = (function() {
  return false;
});
$p.aN = (function() {
  return "vec4<f32>";
});
$p.cW = (function() {
  return "float32x4";
});
$p.dK = (function() {
  return 4;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec4$", ({
  dR: 1,
  d: 1,
  o: 1
}));
var $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$;
function $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$() {
  if ((!$n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$)) {
    $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$ = new $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$();
  }
  return $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$;
}
function $f_jl_Boolean__hashCode__I($thiz) {
  return ($thiz ? 1231 : 1237);
}
function $f_jl_Boolean__toString__T($thiz) {
  return ("" + $thiz);
}
var $d_jl_Boolean = new $TypeData().i(0, "java.lang.Boolean", ({
  V: 1,
  a: 1,
  b: 1,
  c: 1
}), ((x) => ((typeof x) === "boolean")));
function $f_jl_Character__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Character__toString__T($thiz) {
  return ("" + $cToS($thiz));
}
var $d_jl_Character = new $TypeData().i(0, "java.lang.Character", ({
  X: 1,
  a: 1,
  b: 1,
  c: 1
}), ((x) => (x instanceof $Char)));
class $c_jl_RuntimeException extends $c_jl_Exception {
}
/** @constructor */
function $c_jl_StringBuilder() {
  this.a0 = null;
  this.a0 = "";
}
$p = $c_jl_StringBuilder.prototype = new $h_O();
$p.constructor = $c_jl_StringBuilder;
/** @constructor */
function $h_jl_StringBuilder() {
}
$h_jl_StringBuilder.prototype = $p;
$p.N = (function() {
  return this.a0;
});
$p.am = (function() {
  return this.a0.length;
});
$p.kX = (function(index) {
  return this.a0.charCodeAt(index);
});
var $d_jl_StringBuilder = new $TypeData().i($c_jl_StringBuilder, "java.lang.StringBuilder", ({
  a4: 1,
  r: 1,
  T: 1,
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
$p.kS = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.cT = (function() {
  return this;
});
$p.N = (function() {
  return "<iterator>";
});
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
  cl: 1,
  N: 1,
  c7: 1,
  ca: 1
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
  cp: 1,
  O: 1,
  cf: 1,
  ci: 1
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
  U: 1,
  h: 1,
  g: 1,
  i: 1,
  a: 1
}));
function $f_jl_Byte__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Byte__toString__T($thiz) {
  return ("" + $thiz);
}
var $d_jl_Byte = new $TypeData().i(0, "java.lang.Byte", ({
  W: 1,
  e: 1,
  a: 1,
  b: 1,
  c: 1
}), ((x) => $isByte(x)));
class $c_jl_IllegalArgumentException extends $c_jl_RuntimeException {
  constructor() {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, null, null, true, true);
  }
}
var $d_jl_IllegalArgumentException = new $TypeData().i($c_jl_IllegalArgumentException, "java.lang.IllegalArgumentException", ({
  a0: 1,
  h: 1,
  g: 1,
  i: 1,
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
  a1: 1,
  h: 1,
  g: 1,
  i: 1,
  a: 1
}));
function $f_jl_Short__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Short__toString__T($thiz) {
  return ("" + $thiz);
}
var $d_jl_Short = new $TypeData().i(0, "java.lang.Short", ({
  a2: 1,
  e: 1,
  a: 1,
  b: 1,
  c: 1
}), ((x) => $isShort(x)));
class $c_jl_UnsupportedOperationException extends $c_jl_RuntimeException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, s, null, true, true);
  }
}
var $d_jl_UnsupportedOperationException = new $TypeData().i($c_jl_UnsupportedOperationException, "java.lang.UnsupportedOperationException", ({
  a5: 1,
  h: 1,
  g: 1,
  i: 1,
  a: 1
}));
class $c_ju_NoSuchElementException extends $c_jl_RuntimeException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, s, null, true, true);
  }
}
var $d_ju_NoSuchElementException = new $TypeData().i($c_ju_NoSuchElementException, "java.util.NoSuchElementException", ({
  a7: 1,
  h: 1,
  g: 1,
  i: 1,
  a: 1
}));
function $ct_T2__O__O__($thiz, _1, _2) {
  $thiz.f3 = _1;
  $thiz.f4 = _2;
  return $thiz;
}
/** @constructor */
function $c_T2() {
  this.f3 = null;
  this.f4 = null;
}
$p = $c_T2.prototype = new $h_O();
$p.constructor = $c_T2;
/** @constructor */
function $h_T2() {
}
$h_T2.prototype = $p;
$p.eU = (function() {
  return 2;
});
$p.dN = (function(n) {
  return $f_s_Product2__productElement__I__O(this, n);
});
$p.R = (function() {
  return this.f3;
});
$p.X = (function() {
  return this.f4;
});
$p.N = (function() {
  return (((("(" + this.R()) + ",") + this.X()) + ")");
});
$p.dO = (function() {
  return "Tuple2";
});
$p.b3 = (function() {
  return $m_s_util_hashing_MurmurHash3$().gQ(this, (-116390334), true);
});
var $d_T2 = new $TypeData().i($c_T2, "scala.Tuple2", ({
  F: 1,
  E: 1,
  l: 1,
  f: 1,
  a: 1
}));
/** @constructor */
function $c_T3(_1, _2, _3) {
  this.av = null;
  this.bO = null;
  this.cm = null;
  this.av = _1;
  this.bO = _2;
  this.cm = _3;
}
$p = $c_T3.prototype = new $h_O();
$p.constructor = $c_T3;
/** @constructor */
function $h_T3() {
}
$h_T3.prototype = $p;
$p.eU = (function() {
  return 3;
});
$p.dN = (function(n) {
  return $f_s_Product3__productElement__I__O(this, n);
});
$p.b3 = (function() {
  return $m_s_util_hashing_MurmurHash3$().gQ(this, (-192629203), true);
});
$p.dO = (function() {
  return "Tuple3";
});
$p.N = (function() {
  return (((((("(" + this.av) + ",") + this.bO) + ",") + this.cm) + ")");
});
var $d_T3 = new $TypeData().i($c_T3, "scala.Tuple3", ({
  ai: 1,
  f: 1,
  l: 1,
  af: 1,
  a: 1
}));
/** @constructor */
function $c_T4(_1, _2, _3, _4) {
  this.an = null;
  this.aw = null;
  this.aP = null;
  this.aQ = null;
  this.an = _1;
  this.aw = _2;
  this.aP = _3;
  this.aQ = _4;
}
$p = $c_T4.prototype = new $h_O();
$p.constructor = $c_T4;
/** @constructor */
function $h_T4() {
}
$h_T4.prototype = $p;
$p.eU = (function() {
  return 4;
});
$p.dN = (function(n) {
  return $f_s_Product4__productElement__I__O(this, n);
});
$p.b3 = (function() {
  return $m_s_util_hashing_MurmurHash3$().gQ(this, (-1542739752), true);
});
$p.dO = (function() {
  return "Tuple4";
});
$p.N = (function() {
  return (((((((("(" + this.an) + ",") + this.aw) + ",") + this.aP) + ",") + this.aQ) + ")");
});
var $d_T4 = new $TypeData().i($c_T4, "scala.Tuple4", ({
  aj: 1,
  f: 1,
  l: 1,
  ag: 1,
  a: 1
}));
function $f_sc_Iterable__toString__T($thiz) {
  return $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, ($thiz.kY() + "("), ", ", ")");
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
$p.bI = (function() {
  return false;
});
$p.nF = (function() {
  throw new $c_ju_NoSuchElementException("next on empty iterator");
});
$p.dL = (function() {
  return 0;
});
$p.b5 = (function() {
  this.nF();
});
var $d_sc_Iterator$$anon$19 = new $TypeData().i($c_sc_Iterator$$anon$19, "scala.collection.Iterator$$anon$19", ({
  ar: 1,
  G: 1,
  m: 1,
  n: 1,
  J: 1
}));
function $f_sc_LinearSeqOps__apply__I__O($thiz, n) {
  if ((n < 0)) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
  }
  var skipped = $thiz.mV(n);
  if (skipped.eQ()) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
  }
  return skipped.nh();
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
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.z)));
}
var $d_jl_Double = new $TypeData().i(0, "java.lang.Double", ({
  z: 1,
  e: 1,
  a: 1,
  b: 1,
  c: 1,
  j: 1
}), ((x) => ((typeof x) === "number")));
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
  Z: 1,
  e: 1,
  a: 1,
  b: 1,
  c: 1,
  j: 1
}), ((x) => $isFloat(x)));
function $f_jl_Integer__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Integer__toString__T($thiz) {
  return ("" + $thiz);
}
function $isArrayOf_jl_Integer(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.A)));
}
var $d_jl_Integer = new $TypeData().i(0, "java.lang.Integer", ({
  A: 1,
  e: 1,
  a: 1,
  b: 1,
  c: 1,
  j: 1
}), ((x) => $isInt(x)));
function $f_jl_Long__hashCode__I($thiz, $thizhi) {
  return ($thiz ^ $thizhi);
}
function $f_jl_Long__toString__T($thiz, $thizhi) {
  return $m_RTLong$().lG($thiz, $thizhi);
}
function $isArrayOf_jl_Long(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.B)));
}
var $d_jl_Long = new $TypeData().i(0, "java.lang.Long", ({
  B: 1,
  e: 1,
  a: 1,
  b: 1,
  c: 1,
  j: 1
}), ((x) => (x instanceof $Long)));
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
function $f_T__indexOf__I__I($thiz, ch) {
  var str = $m_jl_Character$().oL(ch);
  return ($thiz.indexOf(str) | 0);
}
function $f_T__toString__T($thiz) {
  return $thiz;
}
var $d_T = new $TypeData().i(0, "java.lang.String", ({
  a3: 1,
  a: 1,
  b: 1,
  r: 1,
  c: 1,
  j: 1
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
$p.kS = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.kY = (function() {
  return this.eX();
});
/** @constructor */
function $c_sc_IndexedSeqView$IndexedSeqViewIterator(self) {
  this.he = null;
  this.dV = 0;
  this.cn = 0;
  this.he = self;
  this.dV = 0;
  this.cn = self.am();
}
$p = $c_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_IndexedSeqView$IndexedSeqViewIterator;
/** @constructor */
function $h_sc_IndexedSeqView$IndexedSeqViewIterator() {
}
$h_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = $p;
$p.dL = (function() {
  return this.cn;
});
$p.bI = (function() {
  return (this.cn > 0);
});
$p.b5 = (function() {
  if ((this.cn > 0)) {
    var r = this.he.b1(this.dV);
    this.dV = ((1 + this.dV) | 0);
    this.cn = ((this.cn - 1) | 0);
    return r;
  } else {
    return $m_sc_Iterator$().f5.b5();
  }
});
var $d_sc_IndexedSeqView$IndexedSeqViewIterator = new $TypeData().i($c_sc_IndexedSeqView$IndexedSeqViewIterator, "scala.collection.IndexedSeqView$IndexedSeqViewIterator", ({
  ao: 1,
  G: 1,
  m: 1,
  n: 1,
  J: 1,
  a: 1
}));
/** @constructor */
function $c_T2$mcDD$sp(_1$mcD$sp, _2$mcD$sp) {
  this.f3 = null;
  this.f4 = null;
  this.hc = 0.0;
  this.hd = 0.0;
  this.hc = _1$mcD$sp;
  this.hd = _2$mcD$sp;
  $ct_T2__O__O__(this, null, null);
}
$p = $c_T2$mcDD$sp.prototype = new $h_T2();
$p.constructor = $c_T2$mcDD$sp;
/** @constructor */
function $h_T2$mcDD$sp() {
}
$h_T2$mcDD$sp.prototype = $p;
$p.X = (function() {
  return this.hd;
});
$p.R = (function() {
  return this.hc;
});
var $d_T2$mcDD$sp = new $TypeData().i($c_T2$mcDD$sp, "scala.Tuple2$mcDD$sp", ({
  ah: 1,
  F: 1,
  E: 1,
  l: 1,
  f: 1,
  a: 1,
  ae: 1
}));
function $f_sc_View__toString__T($thiz) {
  return ($thiz.eX() + "(<not computed>)");
}
function $isArrayOf_sjs_js_JavaScriptException(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ba)));
}
function $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq($thiz, n, s) {
  var s$tailLocal1 = s;
  var n$tailLocal1 = n;
  while (true) {
    if (((n$tailLocal1 <= 0) || s$tailLocal1.eQ())) {
      return s$tailLocal1;
    } else {
      var n$tailLocal1$tmp1 = ((n$tailLocal1 - 1) | 0);
      var s$tailLocal1$tmp1 = s$tailLocal1.oG();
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
$p.N = (function() {
  return $f_sc_View__toString__T(this);
});
/** @constructor */
function $c_sc_AbstractSeq() {
}
$p = $c_sc_AbstractSeq.prototype = new $h_sc_AbstractIterable();
$p.constructor = $c_sc_AbstractSeq;
/** @constructor */
function $h_sc_AbstractSeq() {
}
$h_sc_AbstractSeq.prototype = $p;
$p.b3 = (function() {
  return $m_s_util_hashing_MurmurHash3$().ol(this);
});
$p.N = (function() {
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
  return (!(!((obj && obj.$classData) && obj.$classData.n.u)));
}
function $isArrayOf_sc_IndexedSeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.u)));
}
function $ct_sc_SeqView$Id__sc_SeqOps__($thiz, underlying) {
  $thiz.dW = underlying;
  return $thiz;
}
/** @constructor */
function $c_sc_SeqView$Id() {
  this.dW = null;
}
$p = $c_sc_SeqView$Id.prototype = new $h_sc_AbstractSeqView();
$p.constructor = $c_sc_SeqView$Id;
/** @constructor */
function $h_sc_SeqView$Id() {
}
$h_sc_SeqView$Id.prototype = $p;
$p.b1 = (function(idx) {
  return this.dW.b1(idx);
});
$p.am = (function() {
  return this.dW.am();
});
/** @constructor */
function $c_sc_IndexedSeqView$Id(underlying) {
  this.dW = null;
  $ct_sc_SeqView$Id__sc_SeqOps__(this, underlying);
}
$p = $c_sc_IndexedSeqView$Id.prototype = new $h_sc_SeqView$Id();
$p.constructor = $c_sc_IndexedSeqView$Id;
/** @constructor */
function $h_sc_IndexedSeqView$Id() {
}
$h_sc_IndexedSeqView$Id.prototype = $p;
$p.dL = (function() {
  return this.am();
});
$p.cT = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(this);
});
$p.eX = (function() {
  return "IndexedSeqView";
});
var $d_sc_IndexedSeqView$Id = new $TypeData().i($c_sc_IndexedSeqView$Id, "scala.collection.IndexedSeqView$Id", ({
  an: 1,
  av: 1,
  ak: 1,
  al: 1,
  t: 1,
  m: 1,
  n: 1,
  x: 1,
  w: 1,
  v: 1,
  a: 1,
  az: 1,
  y: 1,
  au: 1,
  I: 1,
  am: 1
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
function $c_sci_List() {
}
$p = $c_sci_List.prototype = new $h_sci_AbstractSeq();
$p.constructor = $c_sci_List;
/** @constructor */
function $h_sci_List() {
}
$h_sci_List.prototype = $p;
$p.b1 = (function(n) {
  return $f_sc_LinearSeqOps__apply__I__O(this, n);
});
$p.eX = (function() {
  return "LinearSeq";
});
$p.eQ = (function() {
  return (this === $m_sci_Nil$());
});
$p.am = (function() {
  var these = this;
  var len = 0;
  while ((!these.eQ())) {
    len = ((1 + len) | 0);
    these.lD();
  }
  return len;
});
$p.kY = (function() {
  return "List";
});
$p.mV = (function(n) {
  return $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq(this, n, this);
});
$p.c = (function(v1) {
  return $f_sc_LinearSeqOps__apply__I__O(this, (v1 | 0));
});
function $isArrayOf_sci_List(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.L)));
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
$p.eU = (function() {
  return 0;
});
$p.dO = (function() {
  return "Nil";
});
$p.dN = (function(n) {
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
$p.ld = (function() {
  throw new $c_ju_NoSuchElementException("head of empty list");
});
$p.lD = (function() {
  throw new $c_jl_UnsupportedOperationException("tail of empty list");
});
$p.dL = (function() {
  return 0;
});
$p.cT = (function() {
  return $m_sc_Iterator$().f5;
});
$p.nh = (function() {
  this.ld();
});
$p.oG = (function() {
  this.lD();
});
var $d_sci_Nil$ = new $TypeData().i($c_sci_Nil$, "scala.collection.immutable.Nil$", ({
  aF: 1,
  L: 1,
  aB: 1,
  H: 1,
  t: 1,
  m: 1,
  n: 1,
  x: 1,
  w: 1,
  v: 1,
  k: 1,
  D: 1,
  y: 1,
  f: 1,
  K: 1,
  aC: 1,
  aH: 1,
  aG: 1,
  at: 1,
  as: 1,
  aE: 1,
  aD: 1,
  aw: 1,
  ay: 1,
  ax: 1,
  aI: 1,
  a: 1,
  aA: 1,
  l: 1
}));
var $n_sci_Nil$;
function $m_sci_Nil$() {
  if ((!$n_sci_Nil$)) {
    $n_sci_Nil$ = new $c_sci_Nil$();
  }
  return $n_sci_Nil$;
}
function $ct_scm_StringBuilder__jl_StringBuilder__($thiz, underlying) {
  $thiz.b9 = underlying;
  return $thiz;
}
function $ct_scm_StringBuilder__($thiz) {
  $ct_scm_StringBuilder__jl_StringBuilder__($thiz, new $c_jl_StringBuilder());
  return $thiz;
}
/** @constructor */
function $c_scm_StringBuilder() {
  this.b9 = null;
}
$p = $c_scm_StringBuilder.prototype = new $h_scm_AbstractSeq();
$p.constructor = $c_scm_StringBuilder;
/** @constructor */
function $h_scm_StringBuilder() {
}
$h_scm_StringBuilder.prototype = $p;
$p.cT = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(new $c_sc_IndexedSeqView$Id(this));
});
$p.eX = (function() {
  return "IndexedSeq";
});
$p.am = (function() {
  return this.b9.am();
});
$p.dL = (function() {
  return this.b9.am();
});
$p.N = (function() {
  return this.b9.a0;
});
$p.b1 = (function(i) {
  return $bC(this.b9.kX(i));
});
$p.c = (function(v1) {
  var i = (v1 | 0);
  return $bC(this.b9.kX(i));
});
var $d_scm_StringBuilder = new $TypeData().i($c_scm_StringBuilder, "scala.collection.mutable.StringBuilder", ({
  aU: 1,
  aJ: 1,
  H: 1,
  t: 1,
  m: 1,
  n: 1,
  x: 1,
  w: 1,
  v: 1,
  k: 1,
  D: 1,
  y: 1,
  f: 1,
  K: 1,
  aQ: 1,
  s: 1,
  aM: 1,
  aT: 1,
  aS: 1,
  aL: 1,
  aN: 1,
  aK: 1,
  aR: 1,
  I: 1,
  u: 1,
  aP: 1,
  aO: 1,
  r: 1,
  a: 1
}));
let $e_sketch = (function(arg) {
  $m_Lsketches_rooms_columns_Columns$package$().oj(arg);
});
export { $e_sketch as sketch };
