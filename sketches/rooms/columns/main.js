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
  return (arg0.$classData.Z ? arg0.bl() : $objectClone(arg0));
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
        return null.pQ();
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
        return instance.O(x0);
      } else if ((instance instanceof $Long)) {
        return $f_jl_Long__equals__O__Z(instance.l, instance.h, x0);
      } else if ((instance instanceof $Char)) {
        return $f_jl_Character__equals__O__Z(instance.c, x0);
      } else {
        return $c_O.prototype.O.call(instance, x0);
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
        return instance.W();
      } else if ((instance instanceof $Long)) {
        return $f_jl_Long__hashCode__I(instance.l, instance.h);
      } else if ((instance instanceof $Char)) {
        return $f_jl_Character__hashCode__I(instance.c);
      } else {
        return $c_O.prototype.W.call(instance);
      }
    }
  }
}
function $dp_indexOf__I__I(instance, x0) {
  if (((typeof instance) === "string")) {
    return $f_T__indexOf__I__I(instance, x0);
  } else {
    return instance.pR(x0);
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
$p.W = (function() {
  return $systemIdentityHashCode(this);
});
$p.O = (function(that) {
  return (this === that);
});
$p.C = (function() {
  var i = this.W();
  return (($objectClassName(this) + "@") + (i >>> 0.0).toString(16));
});
$p.toString = (function() {
  return this.C();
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
$p.bC = (function(srcPos, dest, destPos, length) {
  $arraycopyGeneric(this.m, srcPos, dest.m, destPos, length);
});
$p.bl = (function() {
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
$p.bC = (function(srcPos, dest, destPos, length) {
  $arraycopyGeneric(this.m, srcPos, dest.m, destPos, length);
});
$p.bl = (function() {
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
$p.bC = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.bl = (function() {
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
$p.bC = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.bl = (function() {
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
$p.bC = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.bl = (function() {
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
$p.bC = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.bl = (function() {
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
$p.bC = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray((srcPos << 1), (((srcPos + length) | 0) << 1)), (destPos << 1));
});
$p.bl = (function() {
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
$p.bC = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.bl = (function() {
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
$p.bC = (function(srcPos, dest, destPos, length) {
  dest.m.set(this.m.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.bl = (function() {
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
    E: 1,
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
  $p.bC = (function(srcPos, dest, destPos, length) {
    $arraycopyGeneric(this.m, srcPos, dest.m, destPos, length);
  });
  $p.bl = (function() {
    return new ArrayClass(this.m.slice());
  });
  $p.$classData = this;
  var arrayBase = (componentData.B || componentData);
  var arrayDepth = (componentData.D + 1);
  var name = ("[" + componentData.E);
  this.C = ArrayClass;
  this.n = ({
    E: 1,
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
  this.fP = null;
  this.hW = null;
  $n_jl_System$SystemProperties$ = this;
  this.fP = $p_jl_System$SystemProperties$__loadSystemProperties__O(this);
  this.hW = null;
}
$p = $c_jl_System$SystemProperties$.prototype = new $h_O();
$p.constructor = $c_jl_System$SystemProperties$;
/** @constructor */
function $h_jl_System$SystemProperties$() {
}
$h_jl_System$SystemProperties$.prototype = $p;
$p.lV = (function(key, default$1) {
  if ((this.fP !== null)) {
    var dict = this.fP;
    return ((!(!$m_jl_Utils$Cache$().hY.call(dict, key))) ? dict[key] : default$1);
  } else {
    return this.hW.lV(key, default$1);
  }
});
var $d_jl_System$SystemProperties$ = new $TypeData().i($c_jl_System$SystemProperties$, "java.lang.System$SystemProperties$", ({
  ax: 1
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
  this.hY = null;
  $n_jl_Utils$Cache$ = this;
  this.hY = Object.prototype.hasOwnProperty;
}
$p = $c_jl_Utils$Cache$.prototype = new $h_O();
$p.constructor = $c_jl_Utils$Cache$;
/** @constructor */
function $h_jl_Utils$Cache$() {
}
$h_jl_Utils$Cache$.prototype = $p;
var $d_jl_Utils$Cache$ = new $TypeData().i($c_jl_Utils$Cache$, "java.lang.Utils$Cache$", ({
  az: 1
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
  aA: 1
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
$p.nb = (function(a, key) {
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
  aB: 1
}));
var $n_ju_Arrays$;
function $m_ju_Arrays$() {
  if ((!$n_ju_Arrays$)) {
    $n_ju_Arrays$ = new $c_ju_Arrays$();
  }
  return $n_ju_Arrays$;
}
function $s_RTLong__remainderUnsigned__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().p4(alo, ahi, blo, bhi);
}
function $s_RTLong__remainder__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().p3(alo, ahi, blo, bhi);
}
function $s_RTLong__divideUnsigned__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().nD(alo, ahi, blo, bhi);
}
function $s_RTLong__divide__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().nC(alo, ahi, blo, bhi);
}
function $s_RTLong__fromDoubleBits__D__O__J(value, fpBitsDataView) {
  fpBitsDataView.setFloat64(0, value, true);
  var lo = (fpBitsDataView.getInt32(0, true) | 0);
  var hi = (fpBitsDataView.getInt32(4, true) | 0);
  return $bL(lo, hi);
}
function $s_RTLong__fromDouble__D__J(value) {
  return $m_RTLong$().lT(value);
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
  return $m_RTLong$().mp(lo, hi);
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
$p.mp = (function(lo, hi) {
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
$p.lT = (function(value) {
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
$p.nC = (function(alo, ahi, blo, bhi) {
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
$p.nD = (function(alo, ahi, blo, bhi) {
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
$p.p3 = (function(alo, ahi, blo, bhi) {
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
$p.p4 = (function(alo, ahi, blo, bhi) {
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
  aD: 1
}));
var $n_RTLong$;
function $m_RTLong$() {
  if ((!$n_RTLong$)) {
    $n_RTLong$ = new $c_RTLong$();
  }
  return $n_RTLong$;
}
function $f_sc_IterableOnceOps__foreach__F1__V($thiz, f) {
  var it = $thiz.a6();
  while (it.D()) {
    f.g(it.x());
  }
}
function $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, start, sep, end) {
  return (($thiz.am() === 0) ? (("" + start) + end) : $thiz.hb($ct_scm_StringBuilder__(new $c_scm_StringBuilder()), start, sep, end).b8.a8);
}
function $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder($thiz, b, start, sep, end) {
  var jsb = b.b8;
  if ((start.length !== 0)) {
    jsb.a8 = (("" + jsb.a8) + start);
  }
  var it = $thiz.a6();
  if (it.D()) {
    var obj = it.x();
    jsb.a8 = (("" + jsb.a8) + obj);
    while (it.D()) {
      if ((sep.length !== 0)) {
        jsb.a8 = (("" + jsb.a8) + sep);
      }
      var obj$1 = it.x();
      jsb.a8 = (("" + jsb.a8) + obj$1);
    }
  }
  if ((end.length !== 0)) {
    jsb.a8 = (("" + jsb.a8) + end);
  }
  return b;
}
/** @constructor */
function $c_sc_Iterator$ConcatIteratorCell(head, tail) {
  this.i8 = null;
  this.dD = null;
  this.i8 = head;
  this.dD = tail;
}
$p = $c_sc_Iterator$ConcatIteratorCell.prototype = new $h_O();
$p.constructor = $c_sc_Iterator$ConcatIteratorCell;
/** @constructor */
function $h_sc_Iterator$ConcatIteratorCell() {
}
$h_sc_Iterator$ConcatIteratorCell.prototype = $p;
$p.o4 = (function() {
  return this.i8.es().a6();
});
var $d_sc_Iterator$ConcatIteratorCell = new $TypeData().i($c_sc_Iterator$ConcatIteratorCell, "scala.collection.Iterator$ConcatIteratorCell", ({
  aX: 1
}));
/** @constructor */
function $c_sc_StringOps$() {
  this.i9 = null;
  $n_sc_StringOps$ = this;
  this.i9 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$1$2) => this.i9));
}
$p = $c_sc_StringOps$.prototype = new $h_O();
$p.constructor = $c_sc_StringOps$;
/** @constructor */
function $h_sc_StringOps$() {
}
$h_sc_StringOps$.prototype = $p;
var $d_sc_StringOps$ = new $TypeData().i($c_sc_StringOps$, "scala.collection.StringOps$", ({
  b3: 1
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
  this.ic = 0;
  $n_sci_IndexedSeqDefaults$ = this;
  try {
    $m_sc_StringOps$();
    var $x_1 = $m_jl_Integer$().of($m_jl_System$SystemProperties$().lV("scala.collection.immutable.IndexedSeq.defaultApplyPreferredMaxLength", "64"), 10, 214748364);
  } catch (e) {
    if (false) {
      var $x_1 = 64;
    } else {
      var $x_1;
      throw e;
    }
  }
  this.ic = $x_1;
}
$p = $c_sci_IndexedSeqDefaults$.prototype = new $h_O();
$p.constructor = $c_sci_IndexedSeqDefaults$;
/** @constructor */
function $h_sci_IndexedSeqDefaults$() {
}
$h_sci_IndexedSeqDefaults$.prototype = $p;
var $d_sci_IndexedSeqDefaults$ = new $TypeData().i($c_sci_IndexedSeqDefaults$, "scala.collection.immutable.IndexedSeqDefaults$", ({
  b7: 1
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
$p.V = (function(x, y) {
  return ((x === y) || ($is_jl_Number(x) ? this.nJ(x, y) : ((x instanceof $Char) ? this.nI(x, y) : ((x === null) ? (y === null) : $dp_equals__O__Z(x, y)))));
});
$p.nJ = (function(xn, y) {
  if ($is_jl_Number(y)) {
    return this.fx(xn, y);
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
$p.fx = (function(xn, yn) {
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
      return (false && yn.O(x2));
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
      return (false && yn.O($bL(x3$2_$_lo, x3$2_$_hi)));
    }
  } else {
    return ((xn === null) ? (yn === null) : $dp_equals__O__Z(xn, yn));
  }
});
$p.nI = (function(xc, y) {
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
  bF: 1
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
$p.fE = (function() {
  throw $ct_jl_NullPointerException__T__(new $c_jl_NullPointerException(), "tried to cast away nullability, but value is null");
});
var $d_sr_Scala3RunTime$ = new $TypeData().i($c_sr_Scala3RunTime$, "scala.runtime.Scala3RunTime$", ({
  bH: 1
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
$p.cP = (function(x) {
  return $f_sc_IterableOnceOps__mkString__T__T__T__T(x.aS(), (x.ay() + "("), ",", ")");
});
var $d_sr_ScalaRunTime$ = new $TypeData().i($c_sr_ScalaRunTime$, "scala.runtime.ScalaRunTime$", ({
  bI: 1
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
$p.n = (function(hash, data) {
  var h = this.fD(hash, data);
  var i = h;
  h = ((i << 13) | ((i >>> 19) | 0));
  return ((Math.imul(5, h) - 430675100) | 0);
});
$p.fD = (function(hash, data) {
  var k = data;
  k = Math.imul((-862048943), k);
  var i = k;
  k = ((i << 15) | ((i >>> 17) | 0));
  k = Math.imul(461845907, k);
  return (hash ^ k);
});
$p.ad = (function(hash, length) {
  return this.n5((hash ^ length));
});
$p.n5 = (function(h0) {
  var h = h0;
  h = (h ^ ((h >>> 16) | 0));
  h = Math.imul((-2048144789), h);
  h = (h ^ ((h >>> 13) | 0));
  h = Math.imul((-1028477387), h);
  h = (h ^ ((h >>> 16) | 0));
  return h;
});
$p.ol = (function(lv_$_lo, lv_$_hi) {
  return ((lv_$_hi === (lv_$_lo >> 31)) ? lv_$_lo : (lv_$_lo ^ lv_$_hi));
});
$p.bm = (function(dv) {
  var iv = $doubleToInt(dv);
  if ((iv === dv)) {
    return iv;
  } else {
    var $x_1 = $m_RTLong$().lT(dv);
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
$p.L = (function(x) {
  if ((x === null)) {
    return 0;
  } else if (((typeof x) === "number")) {
    return this.bm((+x));
  } else if ((x instanceof $Long)) {
    var $x_1 = $uJ(x);
    return this.ol($x_1.l, $x_1.h);
  } else {
    return $dp_hashCode__I(x);
  }
});
$p.od = (function(n) {
  throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
});
var $d_sr_Statics$ = new $TypeData().i($c_sr_Statics$, "scala.runtime.Statics$", ({
  bK: 1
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
$p.hz = (function(this$, elem, from) {
  var len = (this$.length | 0);
  var i = from;
  while ((i < len)) {
    if ($m_sr_BoxesRunTime$().V(elem, this$[i])) {
      return i;
    }
    i = ((1 + i) | 0);
  }
  return (-1);
});
$p.nr = (function(this$, elem) {
  return ($m_sjs_js_ArrayOps$().hz(this$, elem, 0) >= 0);
});
var $d_sjs_js_ArrayOps$ = new $TypeData().i($c_sjs_js_ArrayOps$, "scala.scalajs.js.ArrayOps$", ({
  bM: 1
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
$p.n = (function(hash, data) {
  var h = this.fD(hash, data);
  var i = h;
  h = ((i << 13) | ((i >>> 19) | 0));
  return ((Math.imul(5, h) - 430675100) | 0);
});
$p.fD = (function(hash, data) {
  var k = data;
  k = Math.imul((-862048943), k);
  var i = k;
  k = ((i << 15) | ((i >>> 17) | 0));
  k = Math.imul(461845907, k);
  return (hash ^ k);
});
$p.ad = (function(hash, length) {
  return this.fH((hash ^ length));
});
$p.fH = (function(hash) {
  var h = hash;
  h = (h ^ ((h >>> 16) | 0));
  h = Math.imul((-2048144789), h);
  h = (h ^ ((h >>> 13) | 0));
  h = Math.imul((-1028477387), h);
  h = (h ^ ((h >>> 16) | 0));
  return h;
});
$p.eB = (function(x, seed, ignorePrefix) {
  var arr = x.ax();
  if ((arr === 0)) {
    return ((!ignorePrefix) ? $f_T__hashCode__I(x.ay()) : seed);
  } else {
    var h = seed;
    if ((!ignorePrefix)) {
      h = this.n(h, $f_T__hashCode__I(x.ay()));
    }
    var i = 0;
    while ((i < arr)) {
      h = this.n(h, $m_sr_Statics$().L(x.an(i)));
      i = ((1 + i) | 0);
    }
    return this.ad(h, arr);
  }
});
$p.pI = (function(xs, seed) {
  var a = 0;
  var b = 0;
  var n = 0;
  var c = 1;
  var iterator = xs.a6();
  while (iterator.D()) {
    var x = iterator.x();
    var h = $m_sr_Statics$().L(x);
    a = ((a + h) | 0);
    b = (b ^ h);
    c = Math.imul(c, (1 | h));
    n = ((1 + n) | 0);
  }
  var h$2 = seed;
  h$2 = this.n(h$2, a);
  h$2 = this.n(h$2, b);
  h$2 = this.fD(h$2, c);
  return this.ad(h$2, n);
});
$p.oD = (function(xs, seed) {
  var it = xs.a6();
  var h = seed;
  if ((!it.D())) {
    return this.ad(h, 0);
  }
  var x0 = it.x();
  if ((!it.D())) {
    return this.ad(this.n(h, $m_sr_Statics$().L(x0)), 1);
  }
  var x1 = it.x();
  var initial = $m_sr_Statics$().L(x0);
  h = this.n(h, initial);
  var h0 = h;
  var prev = $m_sr_Statics$().L(x1);
  var rangeDiff = ((prev - initial) | 0);
  var i = 2;
  while (it.D()) {
    h = this.n(h, prev);
    var hash = $m_sr_Statics$().L(it.x());
    if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
      h = this.n(h, hash);
      i = ((1 + i) | 0);
      while (it.D()) {
        h = this.n(h, $m_sr_Statics$().L(it.x()));
        i = ((1 + i) | 0);
      }
      return this.ad(h, i);
    }
    prev = hash;
    i = ((1 + i) | 0);
  }
  return this.fH(this.n(this.n(h0, rangeDiff), prev));
});
$p.mb = (function(start, step, last, seed) {
  return this.fH(this.n(this.n(this.n(seed, start), step), last));
});
$p.o7 = (function(a, seed) {
  var h = seed;
  var l = a.B();
  switch (l) {
    case 0: {
      return this.ad(h, 0);
      break;
    }
    case 1: {
      return this.ad(this.n(h, $m_sr_Statics$().L(a.aw(0))), 1);
      break;
    }
    default: {
      var initial = $m_sr_Statics$().L(a.aw(0));
      h = this.n(h, initial);
      var h0 = h;
      var prev = $m_sr_Statics$().L(a.aw(1));
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.n(h, prev);
        var hash = $m_sr_Statics$().L(a.aw(i));
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.n(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.n(h, $m_sr_Statics$().L(a.aw(i)));
            i = ((1 + i) | 0);
          }
          return this.ad(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.fH(this.n(this.n(h0, rangeDiff), prev));
    }
  }
});
$p.ok = (function(xs, seed) {
  var n = 0;
  var h = seed;
  var rangeState = 0;
  var rangeDiff = 0;
  var prev = 0;
  var initial = 0;
  var elems = xs;
  while ((!elems.X())) {
    elems.fz();
  }
  return ((rangeState === 2) ? this.mb(initial, rangeDiff, prev, seed) : this.ad(h, n));
});
function $p_Lsketches_rooms_columns_Columns$package$__at$1__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, corner$1, along$1, inward$1, alongDist, inwardDist) {
  var other = new $c_Ltrivalibs_graphics_math_cpu_Vec2((along$1.h * alongDist), (along$1.f * alongDist));
  var v = new $c_Ltrivalibs_graphics_math_cpu_Vec2((corner$1.h + other.h), (corner$1.f + other.f));
  var other$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((inward$1.h * inwardDist), (inward$1.f * inwardDist));
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2((v.h + other$1.h), (v.f + other$1.f));
}
function $p_Lsketches_rooms_columns_Columns$package$__side$1__sjs_js_Array__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__I__V($thiz, points$1, corner, along, inward, bays) {
  var length = (bays * $m_Lsketches_rooms_columns_Columns$package$().aB);
  points$1.push($p_Lsketches_rooms_columns_Columns$package$__at$1__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, corner, along, inward, $m_Lsketches_rooms_columns_Columns$package$().ag, $m_Lsketches_rooms_columns_Columns$package$().ag));
  points$1.push($p_Lsketches_rooms_columns_Columns$package$__at$1__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, corner, along, inward, $m_Lsketches_rooms_columns_Columns$package$().ag, 0.0));
  var isEmpty = (bays <= 1);
  var scala$collection$immutable$Range$$lastElement = ((bays - 1) | 0);
  if ((!isEmpty)) {
    var i = 1;
    while (true) {
      var x0 = i;
      var center = (x0 * $m_Lsketches_rooms_columns_Columns$package$().aB);
      points$1.push($p_Lsketches_rooms_columns_Columns$package$__at$1__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, corner, along, inward, (center - $m_Lsketches_rooms_columns_Columns$package$().ag), 0.0));
      points$1.push($p_Lsketches_rooms_columns_Columns$package$__at$1__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, corner, along, inward, (center - $m_Lsketches_rooms_columns_Columns$package$().ag), $m_Lsketches_rooms_columns_Columns$package$().ag));
      points$1.push($p_Lsketches_rooms_columns_Columns$package$__at$1__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, corner, along, inward, (center + $m_Lsketches_rooms_columns_Columns$package$().ag), $m_Lsketches_rooms_columns_Columns$package$().ag));
      (points$1.push($p_Lsketches_rooms_columns_Columns$package$__at$1__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, corner, along, inward, (center + $m_Lsketches_rooms_columns_Columns$package$().ag), 0.0)) | 0);
      if ((i === scala$collection$immutable$Range$$lastElement)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  points$1.push($p_Lsketches_rooms_columns_Columns$package$__at$1__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, corner, along, inward, (length - $m_Lsketches_rooms_columns_Columns$package$().ag), 0.0));
}
function $p_Lsketches_rooms_columns_Columns$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form($thiz, p$5, faces) {
  var mesh$proxy1 = $m_Ltrivalibs_graphics_geometry_Mesh$().he(faces, null, 0, new $c_Ltrivalibs_graphics_geometry_package$package$$anon$1(0));
  mesh$proxy1.lO();
  var faces$1 = mesh$proxy1.bb;
  var vertexCount = $m_Ltrivalibs_graphics_geometry_buffers$package$().hp(faces$1);
  var data = new Float32Array((vertexCount << 3));
  var vi = 0;
  var fi = 0;
  while ((fi < (faces$1.length | 0))) {
    var arr = faces$1[fi];
    var x$proxy1 = mesh$proxy1.d8[fi].dT;
    var si = 0;
    while ((si < (arr.length | 0))) {
      var arg1$2 = arr[si];
      var arg4$2 = (vi << 3);
      var v = $f_s_Product2__productElement__I__O(arg1$2, 0);
      data[arg4$2] = v.c;
      data[((1 + arg4$2) | 0)] = v.d;
      data[((2 + arg4$2) | 0)] = v.b;
      var off$proxy1 = ((3 + arg4$2) | 0);
      var v$1 = $f_s_Product2__productElement__I__O(arg1$2, 1);
      data[off$proxy1] = v$1.h;
      data[((1 + off$proxy1) | 0)] = v$1.f;
      data[((5 + arg4$2) | 0)] = x$proxy1.c;
      data[((6 + arg4$2) | 0)] = x$proxy1.d;
      data[((7 + arg4$2) | 0)] = x$proxy1.b;
      vi = ((1 + vi) | 0);
      si = ((1 + si) | 0);
    }
    fi = ((1 + fi) | 0);
  }
  return p$5.ht(new $c_Ltrivalibs_graphics_geometry_BufferedGeometry(new $c_Ltrivalibs_graphics_buffers_VertexArray(data, vertexCount), $m_Ltrivalibs_graphics_geometry_buffers$package$().hs(faces$1, vertexCount)), (void 0), (void 0), (void 0), (void 0), (void 0));
}
function $p_Lsketches_rooms_columns_Columns$package$__wallForm$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form($thiz, p$6, faces) {
  var mesh$proxy2 = $m_Ltrivalibs_graphics_geometry_Mesh$().he(faces, null, 0, new $c_Ltrivalibs_graphics_geometry_package$package$$anon$1(0));
  mesh$proxy2.lO();
  var faces$1 = mesh$proxy2.bb;
  var vertexCount = $m_Ltrivalibs_graphics_geometry_buffers$package$().hp(faces$1);
  var data = new Float32Array(Math.imul(15, vertexCount));
  var vi = 0;
  var fi = 0;
  while ((fi < (faces$1.length | 0))) {
    var arr = faces$1[fi];
    var x$proxy1 = mesh$proxy2.d8[fi].dT;
    var si = 0;
    while ((si < (arr.length | 0))) {
      var arg1$2 = arr[si];
      var arg4$2 = Math.imul(15, vi);
      var v = $f_s_Product4__productElement__I__O(arg1$2, 0);
      data[arg4$2] = v.c;
      data[((1 + arg4$2) | 0)] = v.d;
      data[((2 + arg4$2) | 0)] = v.b;
      var off$proxy3 = ((3 + arg4$2) | 0);
      var v$1 = $f_s_Product4__productElement__I__O(arg1$2, 1);
      data[off$proxy3] = v$1.h;
      data[((1 + off$proxy3) | 0)] = v$1.f;
      var off$proxy4 = ((2 + off$proxy3) | 0);
      var v$2 = $f_s_Product4__productElement__I__O(arg1$2, 2);
      data[off$proxy4] = v$2.aY;
      data[((1 + off$proxy4) | 0)] = v$2.aO;
      data[((2 + off$proxy4) | 0)] = v$2.aP;
      data[((3 + off$proxy4) | 0)] = v$2.aN;
      var off$proxy5 = ((4 + off$proxy4) | 0);
      var v$3 = $f_s_Product4__productElement__I__O(arg1$2, 3);
      data[off$proxy5] = v$3.c;
      data[((1 + off$proxy5) | 0)] = v$3.d;
      data[((2 + off$proxy5) | 0)] = v$3.b;
      data[((12 + arg4$2) | 0)] = x$proxy1.c;
      data[((13 + arg4$2) | 0)] = x$proxy1.d;
      data[((14 + arg4$2) | 0)] = x$proxy1.b;
      vi = ((1 + vi) | 0);
      si = ((1 + si) | 0);
    }
    fi = ((1 + fi) | 0);
  }
  return p$6.ht(new $c_Ltrivalibs_graphics_geometry_BufferedGeometry(new $c_Ltrivalibs_graphics_buffers_VertexArray(data, vertexCount), $m_Ltrivalibs_graphics_geometry_buffers$package$().hs(faces$1, vertexCount)), (void 0), (void 0), (void 0), (void 0), (void 0));
}
function $p_Lsketches_rooms_columns_Columns$package$__bakeAmbience$1__T4__Lsketchlib_utils_bake_TextureBaker__T__Ltrivalibs_graphics_painter_Form__I__I__Ltrivalibs_graphics_painter_Panel($thiz, ambienceClear$1, ambienceBaker$1, label, f, w, h) {
  $m_Lsketches_rooms_columns_Columns$package$().ft(label, w, h);
  return $m_Lsketchlib_utils_bake_Bake$package$().hf(ambienceBaker$1, f, w, h, (void 0), (void 0), true, $m_Ltrivalibs_graphics_math_cpu_Vec4$().hx().g(ambienceClear$1));
}
function $p_Lsketches_rooms_columns_Columns$package$__vertex$4__D__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec3__T3($thiz, margin$1, grainOffset$1, v, color) {
  return new $c_T3(new $c_Ltrivalibs_graphics_math_cpu_Vec3((v.h + margin$1), (v.f + margin$1), 0.0), color, new $c_Ltrivalibs_graphics_math_cpu_Vec2((v.h + grainOffset$1.h), (v.f + grainOffset$1.f)));
}
function $p_Lsketches_rooms_columns_Columns$package$__paintBay$1__Lsketches_rooms_columns_PillarColorStrategy__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_painter_Shade__Lsketchlib_utils_room_Wall__T3($thiz, pillarColors$1, p$7, paintShade$1, bay) {
  var frame = $m_Lsketches_rooms_columns_Columns$package$().na(bay.E);
  var pillarSize = $m_Lsketches_rooms_columns_Columns$package$().oY(frame);
  var pillarW = pillarSize.h;
  var pillarH = pillarSize.f;
  var pillar = new $c_Lsketches_rooms_columns_PillarPainting(pillarW, pillarH, pillarColors$1.oy());
  var margin = (pillarW * $m_Lsketches_rooms_columns_Pillars$package$().j7);
  var size = new $c_Ltrivalibs_graphics_math_cpu_Vec2((pillarW + (2.0 * margin)), (pillarH + (2.0 * margin)));
  var grainOffset = new $c_Ltrivalibs_graphics_math_cpu_Vec2((1000.0 * $m_Ltrivalibs_utils_random_random$package$().eC()), (1000.0 * $m_Ltrivalibs_utils_random_random$package$().eC()));
  var array = pillar.eS;
  var len = (array.length | 0);
  var res = new Array(len);
  var i = 0;
  while ((i < len)) {
    var $x_1 = i;
    var x0 = array[i];
    var c$proxy2 = x0.eQ;
    var rgb = $m_Ltrivalibs_graphics_lib_color_Color$kernel$().o6(c$proxy2.c, c$proxy2.d, c$proxy2.b, new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 0.0, 0.0));
    res[$x_1] = $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bk($p_Lsketches_rooms_columns_Columns$package$__vertex$4__D__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec3__T3($thiz, margin, grainOffset, $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().hO(x0.dI), rgb), $p_Lsketches_rooms_columns_Columns$package$__vertex$4__D__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec3__T3($thiz, margin, grainOffset, $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().hj(x0.dI), rgb), $p_Lsketches_rooms_columns_Columns$package$__vertex$4__D__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec3__T3($thiz, margin, grainOffset, $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().hk(x0.dI), rgb), $p_Lsketches_rooms_columns_Columns$package$__vertex$4__D__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec3__T3($thiz, margin, grainOffset, $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().hR(x0.dI), rgb));
    i = ((1 + i) | 0);
  }
  var mesh$proxy3 = $m_Ltrivalibs_graphics_geometry_Mesh$().he(res, null, 0, new $c_Ltrivalibs_graphics_geometry_package$package$$anon$1(0));
  var faces = mesh$proxy3.bb;
  var vertexCount = $m_Ltrivalibs_graphics_geometry_buffers$package$().hp(faces);
  var data = new Float32Array((vertexCount << 3));
  var vi = 0;
  var fi = 0;
  while ((fi < (faces.length | 0))) {
    var arr = faces[fi];
    var si = 0;
    while ((si < (arr.length | 0))) {
      var arg1$2 = arr[si];
      var arg3$2 = (vi << 3);
      var v = $f_s_Product3__productElement__I__O(arg1$2, 0);
      data[arg3$2] = v.c;
      data[((1 + arg3$2) | 0)] = v.d;
      data[((2 + arg3$2) | 0)] = v.b;
      var off$proxy7 = ((3 + arg3$2) | 0);
      var v$1 = $f_s_Product3__productElement__I__O(arg1$2, 1);
      data[off$proxy7] = v$1.c;
      data[((1 + off$proxy7) | 0)] = v$1.d;
      data[((2 + off$proxy7) | 0)] = v$1.b;
      var off$proxy8 = ((3 + off$proxy7) | 0);
      var v$2 = $f_s_Product3__productElement__I__O(arg1$2, 2);
      data[off$proxy8] = v$2.h;
      data[((1 + off$proxy8) | 0)] = v$2.f;
      vi = ((1 + vi) | 0);
      si = ((1 + si) | 0);
    }
    fi = ((1 + fi) | 0);
  }
  var paintForm = p$7.ht(new $c_Ltrivalibs_graphics_geometry_BufferedGeometry(new $c_Ltrivalibs_graphics_buffers_VertexArray(data, vertexCount), $m_Ltrivalibs_graphics_geometry_buffers$package$().hs(faces, vertexCount)), (void 0), (void 0), (void 0), (void 0), (void 0));
  var px = $m_Lsketches_rooms_columns_Columns$package$().fL(size.h, size.f, $m_Lsketches_rooms_columns_Columns$package$().iO);
  $m_Lsketches_rooms_columns_Columns$package$().ft("painting", (px.R() | 0), (px.U() | 0));
  var width$2 = (px.R() | 0);
  var height$2 = (px.U() | 0);
  var clearColor$3 = $m_Ltrivalibs_graphics_math_cpu_Vec4$().hx().g(new $c_T4(0.0, 0.0, 0.0, 0.0));
  var blendState$1 = $m_Ltrivalibs_graphics_painter_BlendState$().jL;
  var Bindable_this = p$7.cU(paintForm, paintShade$1, (void 0), blendState$1);
  var e1$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("size", size);
  var \u03b4scrutinee176 = e1$proxy1.o;
  var existing = (((Bindable_this.cb.length | 0) > 0) ? Bindable_this.cb[0] : null);
  var device$proxy1 = Bindable_this.fj.l;
  if ((existing !== null)) {
    var a = existing.t;
    a[0] = \u03b4scrutinee176.h;
    a[1] = \u03b4scrutinee176.f;
    existing.v();
    var $x_2 = existing;
  } else {
    var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(device$proxy1, 2);
    var a$1 = b.t;
    a$1[0] = \u03b4scrutinee176.h;
    a$1[1] = \u03b4scrutinee176.f;
    b.v();
    var $x_2 = b;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, $x_2);
  var panel = p$7.ck(width$2, height$2, clearColor$3, (void 0), true, (void 0), true, (void 0), (void 0), Bindable_this, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(p$7, panel);
  panel.nV();
  return new $c_T3(panel, new $c_Ltrivalibs_graphics_math_cpu_Vec4(((0.5 * (bay.E - pillarW)) - margin), ((frame.aO + $m_Lsketches_rooms_columns_Columns$package$().iQ) - margin), size.h, size.f), frame);
}
function $p_Lsketches_rooms_columns_Columns$package$__isBay$1__Lsketches_rooms_columns_Face__Z($thiz, f) {
  return (f.ar.E > (0.5 * $m_Lsketches_rooms_columns_Columns$package$().aB));
}
/** @constructor */
function $c_Lsketches_rooms_columns_Columns$package$() {
  this.aB = 0.0;
  this.eM = 0.0;
  this.cv = 0.0;
  this.dH = 0.0;
  this.ct = 0;
  this.cu = 0;
  this.eN = 0.0;
  this.g3 = 0.0;
  this.g0 = 0.0;
  this.j0 = 0.0;
  this.iv = 0.0;
  this.cs = 0.0;
  this.is = 0.0;
  this.iJ = 0.0;
  this.iW = 0.0;
  this.cw = 0;
  this.fZ = 0;
  this.j2 = 0.0;
  this.iM = 0.0;
  this.iL = 0.0;
  this.g1 = 0.0;
  this.io = 0.0;
  this.g2 = 0.0;
  this.bJ = null;
  this.iZ = 0.0;
  this.ip = 0.0;
  this.fX = 0.0;
  this.fV = 0.0;
  this.fU = 0.0;
  this.fW = 0.0;
  this.iw = 0.0;
  this.iP = 0.0;
  this.j1 = null;
  this.g5 = null;
  this.g4 = 0.0;
  this.iY = 0.0;
  this.iu = null;
  this.iq = null;
  this.ir = 0.0;
  this.iz = null;
  this.eO = 0.0;
  this.fY = 0.0;
  this.iE = 0.0;
  this.iF = 0.0;
  this.iX = 0.0;
  this.eP = 0;
  this.iH = null;
  this.iG = null;
  this.iI = 0.0;
  this.iB = 0.0;
  this.iA = 0.0;
  this.iU = 0.0;
  this.iT = 0.0;
  this.iS = 0.0;
  this.iR = 0.0;
  this.iQ = 0.0;
  this.iN = 0.0;
  this.iO = 0.0;
  this.iC = 0.0;
  this.iD = 0.0;
  this.iV = 0.0;
  this.it = 0.0;
  this.aK = 0.0;
  this.aL = 0.0;
  this.ag = 0.0;
  this.aq = 0.0;
  this.d1 = 0.0;
  this.d0 = 0.0;
  this.iy = 0.0;
  this.ix = 0.0;
  this.iK = 0.0;
  $n_Lsketches_rooms_columns_Columns$package$ = this;
  this.aB = 16.0;
  this.eM = 40.0;
  this.cv = 1.6;
  this.dH = (4.9 * $m_Lsketches_rooms_columns_Columns$package$().cv);
  this.ct = 5;
  this.cu = 10;
  this.eN = 2.3;
  this.g3 = 2.5;
  this.g0 = 0.1;
  this.j0 = 3.2;
  this.iv = 3.0;
  this.cs = 16.0;
  this.is = 12.0;
  this.iJ = 1.0;
  this.iW = 160.0;
  this.cw = 8192;
  this.fZ = 16;
  this.j2 = 0.025;
  this.iM = 0.04;
  this.iL = 0.3;
  this.g1 = 0.03;
  this.io = 0.74;
  this.g2 = 0.5;
  this.bJ = new $c_T4(0.3, 0.6, 0.3, 0.2);
  this.iZ = 0.25;
  this.ip = 0.06;
  this.fX = 0.15;
  this.fV = 0.85;
  this.fU = 0.05;
  this.fW = 0.3;
  this.iw = 0.9;
  this.iP = 2.07;
  this.j1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.97, 0.97, 0.96);
  this.g5 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.88, 0.88, 0.87);
  this.g4 = 0.04;
  this.iY = 4.0;
  this.iu = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.87, 0.87, 0.86);
  this.iq = new $c_Ltrivalibs_graphics_math_cpu_Vec3(1.0, 0.99, 0.97);
  this.ir = 0.7;
  this.iz = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.8, 0.78, 0.75);
  this.eO = 0.8;
  this.fY = 0.004;
  this.iE = 0.012;
  this.iF = 0.6;
  this.iX = 0.13;
  this.eP = 12;
  this.iH = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.72, 0.78, 0.86);
  this.iG = new $c_Ltrivalibs_graphics_math_cpu_Vec3(1.9, 1.82, 1.71);
  this.iI = 0.023809523809523808;
  this.iB = 0.035;
  this.iA = 0.01;
  this.iU = 0.33;
  this.iT = 0.78;
  this.iS = 0.8;
  this.iR = 0.95;
  this.iQ = 0.4;
  this.iN = 0.85;
  this.iO = 56.0;
  this.iC = 0.03;
  this.iD = 0.2;
  this.iV = 0.25;
  this.it = 0.0035;
  this.aK = (0.5 * ($m_Lsketches_rooms_columns_Columns$package$().ct * $m_Lsketches_rooms_columns_Columns$package$().aB));
  this.aL = (0.5 * ($m_Lsketches_rooms_columns_Columns$package$().cu * $m_Lsketches_rooms_columns_Columns$package$().aB));
  this.ag = (0.5 * $m_Lsketches_rooms_columns_Columns$package$().cv);
  this.aq = ($m_Lsketches_rooms_columns_Columns$package$().eM - $m_Lsketches_rooms_columns_Columns$package$().dH);
  $m_Lsketches_rooms_columns_Columns$package$();
  $m_Lsketches_rooms_columns_Columns$package$();
  this.d1 = ($m_Lsketches_rooms_columns_Columns$package$().eM + ($m_Lsketches_rooms_columns_Columns$package$().dH * $m_Lsketches_rooms_columns_Columns$package$().iv));
  var $x_2 = $m_Lsketches_rooms_columns_Columns$package$().d1;
  var $x_1 = $m_Lsketches_rooms_columns_Columns$package$().aq;
  var a = $m_Lsketches_rooms_columns_Columns$package$().aK;
  var b = $m_Lsketches_rooms_columns_Columns$package$().aL;
  this.d0 = (1.05 * ((($x_2 - $x_1) * ((2.0 * (+Math.max(a, b))) - $m_Lsketches_rooms_columns_Columns$package$().g3)) / ($m_Lsketches_rooms_columns_Columns$package$().aq - $m_Lsketches_rooms_columns_Columns$package$().eN)));
  var spanX = (2.0 * ($m_Lsketches_rooms_columns_Columns$package$().aK + $m_Lsketches_rooms_columns_Columns$package$().d0));
  var spanZ = (2.0 * ($m_Lsketches_rooms_columns_Columns$package$().aL + $m_Lsketches_rooms_columns_Columns$package$().d0));
  var p$proxy3 = (((spanX * spanX) + (spanZ * spanZ)) + ($m_Lsketches_rooms_columns_Columns$package$().d1 * $m_Lsketches_rooms_columns_Columns$package$().d1));
  this.iy = (+Math.sqrt(p$proxy3));
  this.ix = (5.9604644775390625E-8 * (((20.0 * $m_Lsketches_rooms_columns_Columns$package$().aq) * $m_Lsketches_rooms_columns_Columns$package$().aq) / $m_Lsketches_rooms_columns_Columns$package$().g0));
  this.iK = ($m_Lsketches_rooms_columns_Columns$package$().cw / $m_Lsketches_rooms_columns_Columns$package$().cs);
}
$p = $c_Lsketches_rooms_columns_Columns$package$.prototype = new $h_O();
$p.constructor = $c_Lsketches_rooms_columns_Columns$package$;
/** @constructor */
function $h_Lsketches_rooms_columns_Columns$package$() {
}
$h_Lsketches_rooms_columns_Columns$package$.prototype = $p;
$p.oK = (function() {
  var points = [];
  $p_Lsketches_rooms_columns_Columns$package$__side$1__sjs_js_Array__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__I__V(this, points, new $c_Ltrivalibs_graphics_math_cpu_Vec2((-$m_Lsketches_rooms_columns_Columns$package$().aK), (-$m_Lsketches_rooms_columns_Columns$package$().aL)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.0, 0.0), new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 1.0), $m_Lsketches_rooms_columns_Columns$package$().ct);
  $p_Lsketches_rooms_columns_Columns$package$__side$1__sjs_js_Array__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__I__V(this, points, new $c_Ltrivalibs_graphics_math_cpu_Vec2($m_Lsketches_rooms_columns_Columns$package$().aK, (-$m_Lsketches_rooms_columns_Columns$package$().aL)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 1.0), new $c_Ltrivalibs_graphics_math_cpu_Vec2((-1.0), 0.0), $m_Lsketches_rooms_columns_Columns$package$().cu);
  $p_Lsketches_rooms_columns_Columns$package$__side$1__sjs_js_Array__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__I__V(this, points, new $c_Ltrivalibs_graphics_math_cpu_Vec2($m_Lsketches_rooms_columns_Columns$package$().aK, $m_Lsketches_rooms_columns_Columns$package$().aL), new $c_Ltrivalibs_graphics_math_cpu_Vec2((-1.0), 0.0), new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, (-1.0)), $m_Lsketches_rooms_columns_Columns$package$().ct);
  $p_Lsketches_rooms_columns_Columns$package$__side$1__sjs_js_Array__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__I__V(this, points, new $c_Ltrivalibs_graphics_math_cpu_Vec2((-$m_Lsketches_rooms_columns_Columns$package$().aK), $m_Lsketches_rooms_columns_Columns$package$().aL), new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, (-1.0)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.0, 0.0), $m_Lsketches_rooms_columns_Columns$package$().cu);
  return new $c_Lsketchlib_utils_room_Ring(points, 1.0, $m_Lsketches_rooms_columns_Columns$package$().aq);
});
$p.nU = (function() {
  var rings = [];
  var end = $m_Lsketches_rooms_columns_Columns$package$().ct;
  var isEmpty = (end <= 1);
  var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
  if ((!isEmpty)) {
    var i = 1;
    while (true) {
      var x0 = i;
      var this$15 = new $c_sc_IterableOps$WithFilter(new $c_sci_Range$Exclusive(1, $m_Lsketches_rooms_columns_Columns$package$().cu, 1), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((x0) => ((iz$3) => {
        var iz$2 = (iz$3 | 0);
        return ((((x0 === 1) || (x0 === (($m_Lsketches_rooms_columns_Columns$package$().ct - 1) | 0))) || (iz$2 === 1)) || (iz$2 === (($m_Lsketches_rooms_columns_Columns$package$().cu - 1) | 0)));
      }))(x0)));
      var f = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((rings, x0) => ((iz$3$1) => {
        var iz$2$1 = (iz$3$1 | 0);
        return (rings.push($m_Lsketchlib_utils_room_Ring$().p0(new $c_Ltrivalibs_graphics_math_cpu_Vec2(((x0 * $m_Lsketches_rooms_columns_Columns$package$().aB) - $m_Lsketches_rooms_columns_Columns$package$().aK), ((iz$2$1 * $m_Lsketches_rooms_columns_Columns$package$().aB) - $m_Lsketches_rooms_columns_Columns$package$().aL)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.0, 0.0), $m_Lsketches_rooms_columns_Columns$package$().cv, $m_Lsketches_rooms_columns_Columns$package$().cv, (-1.0), $m_Lsketches_rooms_columns_Columns$package$().aq)) | 0);
      }))(rings, x0));
      this$15.nR().ex(f);
      if ((i === scala$collection$immutable$Range$$lastElement)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  return rings;
});
$p.n8 = (function() {
  var hx = ($m_Lsketches_rooms_columns_Columns$package$().aK + $m_Lsketches_rooms_columns_Columns$package$().ag);
  var hz = ($m_Lsketches_rooms_columns_Columns$package$().aL + $m_Lsketches_rooms_columns_Columns$package$().ag);
  return $m_Lsketchlib_utils_room_Boundary$().lE(new $c_Lsketchlib_utils_room_Ring([new $c_Ltrivalibs_graphics_math_cpu_Vec2((-hx), (-hz)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(hx, (-hz)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(hx, hz), new $c_Ltrivalibs_graphics_math_cpu_Vec2((-hx), hz)], 1.0, $m_Lsketches_rooms_columns_Columns$package$().eM));
});
$p.n9 = (function(clip) {
  var families = [new $c_Lsketchlib_utils_room_BeamFamily(new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.0, 0.0), $m_Lsketches_rooms_columns_Columns$package$().aB, $m_Lsketches_rooms_columns_Columns$package$().aL, $m_Lsketches_rooms_columns_Columns$package$().cv), new $c_Lsketchlib_utils_room_BeamFamily(new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 1.0), $m_Lsketches_rooms_columns_Columns$package$().aB, $m_Lsketches_rooms_columns_Columns$package$().aK, $m_Lsketches_rooms_columns_Columns$package$().cv)];
  var balks = [];
  var end = (families.length | 0);
  var isEmpty = (end <= 0);
  var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
  if ((!isEmpty)) {
    var i = 0;
    while (true) {
      var x0 = i;
      var soffit = ($m_Lsketches_rooms_columns_Columns$package$().aq - (x0 * $m_Lsketches_rooms_columns_Columns$package$().ix));
      var array = $m_Lsketchlib_utils_room_Raster$package$().nM(families[x0], clip, $m_Lsketches_rooms_columns_Columns$package$().dH, soffit);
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
$p.me = (function(r) {
  var bnd = $m_Lsketchlib_utils_room_Boundary$().lE(r);
  var edges = bnd.cz;
  var walls = $m_Lsketchlib_utils_room_Walls$package$().pM(bnd, $m_Lsketches_rooms_columns_Columns$package$().aq);
  var faces = [];
  var end = (edges.length | 0);
  var isEmpty = (end <= 0);
  var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
  if ((!isEmpty)) {
    var i = 0;
    while (true) {
      var x0 = i;
      var e = edges[x0];
      var nextArris = edges[((((1 + x0) | 0) % $checkIntDivisor((edges.length | 0))) | 0)].bN;
      var wall = walls[x0];
      var v = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0);
      var other = wall.bt;
      var right = new $c_Ltrivalibs_graphics_math_cpu_Vec3(((v.d * other.b) - (v.b * other.d)), ((v.b * other.c) - (v.c * other.b)), ((v.c * other.d) - (v.d * other.c)));
      var leftIsA = (((right.c * (e.aa.h - e.J.h)) + (right.b * (e.aa.f - e.J.f))) > 0.0);
      (faces.push(new $c_Lsketches_rooms_columns_Face(wall, (leftIsA ? e.bN : nextArris), (leftIsA ? nextArris : e.bN))) | 0);
      if ((i === scala$collection$immutable$Range$$lastElement)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  return faces;
});
$p.hQ = (function(faces) {
  var elem = 0.0;
  elem = 0.0;
  var len = (faces.length | 0);
  var i = 0;
  while ((i < len)) {
    var x0 = faces[i];
    elem = (elem + x0.ar.E);
    i = ((1 + i) | 0);
  }
  return elem;
});
$p.pv = (function(faces) {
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
    if ((((elem$2 + x0.ar.E) > $m_Lsketches_rooms_columns_Columns$package$().iK) && ((elem$1.length | 0) > 0))) {
      strips.push(elem$1);
      elem$1 = [];
      elem$2 = 0.0;
    }
    elem$1.push(x0);
    elem$2 = (elem$2 + x0.ar.E);
    i = ((1 + i) | 0);
  }
  if (((elem$1.length | 0) > 0)) {
    strips.push(elem$1);
  }
  return strips;
});
$p.n7 = (function(pos, uv, f, fromLeft) {
  return $ct_T2__O__O__(new $c_T2(), pos, uv);
});
$p.p6 = (function(pos, uv, f, fromLeft) {
  var $x_1 = new $c_Ltrivalibs_graphics_math_cpu_Vec4(fromLeft, f.ar.E, (f.d3 ? 1.0 : 0.0), (f.d4 ? 1.0 : 0.0));
  var v = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0);
  var other = f.ar.bt;
  return new $c_T4(pos, uv, $x_1, new $c_Ltrivalibs_graphics_math_cpu_Vec3(((v.d * other.b) - (v.b * other.d)), ((v.b * other.c) - (v.c * other.b)), ((v.c * other.d) - (v.d * other.c))));
});
$p.fL = (function(widthM, heightM, scale) {
  var p$proxy4 = (widthM * scale);
  var p$proxy5 = $doubleToInt((+Math.ceil(p$proxy4)));
  var _1 = ((p$proxy5 > 1) ? p$proxy5 : 1);
  var p$proxy6 = (heightM * scale);
  var p$proxy7 = $doubleToInt((+Math.ceil(p$proxy6)));
  return $ct_T2__O__O__(new $c_T2(), _1, ((p$proxy7 > 1) ? p$proxy7 : 1));
});
$p.ft = (function(label, w, h) {
  if (((w > $m_Lsketches_rooms_columns_Columns$package$().cw) || (h > $m_Lsketches_rooms_columns_Columns$package$().cw))) {
    console.warn(((((((("columns: " + label) + " texture ") + w) + "\u00d7") + h) + " exceeds ") + $m_Lsketches_rooms_columns_Columns$package$().cw));
  }
});
$p.na = (function(bayWidth) {
  var frameMargin = (bayWidth * $m_Lsketches_rooms_columns_Columns$package$().iB);
  return new $c_Ltrivalibs_graphics_math_cpu_Vec4(frameMargin, frameMargin, (bayWidth - (2.0 * frameMargin)), ($m_Lsketches_rooms_columns_Columns$package$().aq - (2.0 * frameMargin)));
});
$p.oY = (function(frame) {
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2((frame.aP * $m_Ltrivalibs_utils_random_random$package$().hF($m_Lsketches_rooms_columns_Columns$package$().iU, $m_Lsketches_rooms_columns_Columns$package$().iT)), (frame.aN * $m_Ltrivalibs_utils_random_random$package$().hF($m_Lsketches_rooms_columns_Columns$package$().iS, $m_Lsketches_rooms_columns_Columns$package$().iR)));
});
$p.mx = (function(wp) {
  return $m_Ltrivalibs_graphics_math_gpu_vec3$().Z($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bj($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().N(wp), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp), $m_Lsketches_rooms_columns_Columns$package$().g1)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp), $m_Lsketches_rooms_columns_Columns$package$().iL), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bj($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().cX(wp), 0.8), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp), $m_Lsketches_rooms_columns_Columns$package$().g1)));
});
$p.pO = (function(wp) {
  return $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().ev($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().cO($m_Lsketches_rooms_columns_Columns$package$().mx(wp), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().j2), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "5")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(3.0), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(0.3), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(120.0));
});
$p.oE = (function(wp, normal) {
  return $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().ev($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().cO($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().nu($m_Lsketches_rooms_columns_Columns$package$().mx(wp), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), normal), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().iM), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "3")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(2.1), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(0.25), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(70.0));
});
$p.lC = (function(world, orient, edge) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cT($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g($m_Lsketches_rooms_columns_Columns$package$().io), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fy($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().fq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bj(world, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().av($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A(orient, $m_Lsketches_rooms_columns_Columns$package$().g2), edge)), (1.0 + $m_Lsketches_rooms_columns_Columns$package$().g2))));
});
$p.nt = (function(xz) {
  return $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().ev($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().cO($m_Ltrivalibs_graphics_math_gpu_vec3$().Z($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().N(xz), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(xz)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().iw), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "3")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(2.0), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(0.5), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(41.0));
});
$p.oJ = (function(xz) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fy($m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().ev($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().cO($m_Ltrivalibs_graphics_math_gpu_vec3$().Z($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().N(xz), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(xz)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().iP), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "3")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(2.0), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(0.5), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(9.0)));
});
$p.mk = (function(dist, isArris, neighborFacing) {
  var arrisRadius = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ao(neighborFacing, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g($m_Lsketches_rooms_columns_Columns$package$().iZ)), (+$m_Lsketches_rooms_columns_Columns$package$().bJ.aU));
  var radius = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().lA($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().av($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().by(arrisRadius, (+$m_Lsketches_rooms_columns_Columns$package$().bJ.aT)), isArris), (+$m_Lsketches_rooms_columns_Columns$package$().bJ.aT));
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ao(dist, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fB(radius, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.001)));
});
$p.mu = (function(wp, info, tangent, toEye) {
  var $x_3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
  var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().av($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().av($m_Lsketches_rooms_columns_Columns$package$().mk($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().N(info), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cX(info), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().eu(toEye, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().cO(tangent, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), (-1.0)))), $m_Lsketches_rooms_columns_Columns$package$().mk($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().ep($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().w(info), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().N(info)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cn(info), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().eu(toEye, tangent))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ao($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g((+$m_Lsketches_rooms_columns_Columns$package$().bJ.az))));
  var $x_1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
  var e$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp);
  var L$proxy1 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $x_3.av($x_2, $x_1.ao(L$proxy1.a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M($m_Lsketches_rooms_columns_Columns$package$().aq)) + " - ") + e$proxy1.a) + ")")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g((+$m_Lsketches_rooms_columns_Columns$package$().bJ.aH))));
});
$p.mv = (function(amb, edge, y) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().av($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cT($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().w(amb), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().N(amb), edge), ($m_Lsketches_rooms_columns_Columns$package$(), $m_Lsketchlib_shaders_room_Grime$package$().lW(y, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().lQ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cX(amb)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cn(amb), $m_Lsketches_rooms_columns_Columns$package$().fX, $m_Lsketches_rooms_columns_Columns$package$().fV, $m_Lsketches_rooms_columns_Columns$package$().fU, $m_Lsketches_rooms_columns_Columns$package$().fW)));
});
$p.lS = (function(y) {
  var $x_5 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
  var $x_4 = $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().dA($m_Lsketches_rooms_columns_Columns$package$().j1);
  var $x_3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
  var $x_2 = $m_Lsketches_rooms_columns_Columns$package$().g5;
  var $x_1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
  var L$proxy3 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $x_5.hA($x_4, $x_3, $x_2, $x_1.ao(L$proxy3.a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M($m_Lsketches_rooms_columns_Columns$package$().aq)) + " - ") + y.a) + ")")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g($m_Lsketches_rooms_columns_Columns$package$().iY), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0)));
});
$p.mw = (function(y) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().lz($m_Lsketches_rooms_columns_Columns$package$().lS(y), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().g4);
});
$p.ob = (function(pos, rect) {
  var dist = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().m3($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().fJ(pos, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cl(rect)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().fJ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().hc($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cl(rect), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().hV(rect)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), pos));
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ao($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fC($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().N(dist), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(dist)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g($m_Lsketches_rooms_columns_Columns$package$().iA));
});
$p.ms = (function(v) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().fJ(v, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().hu(v, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$()));
});
$p.oh = (function(p) {
  var fromCorner = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().hc(p, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_vec2$().I($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g($m_Lsketches_rooms_columns_Columns$package$().aK), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g($m_Lsketches_rooms_columns_Columns$package$().aL)));
  var node = $m_Lsketches_rooms_columns_Columns$package$().ms($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().mK($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().ha(fromCorner, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Lsketches_rooms_columns_Columns$package$().aB), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), 0.5));
  var q = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().mJ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().mN($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().fJ(fromCorner, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().lB(node, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Lsketches_rooms_columns_Columns$package$().aB)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$()), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Lsketches_rooms_columns_Columns$package$().ag);
  var boxDist = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().oj($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().oo(q, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_vec2$().I($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0))));
  var midX = (0.5 * $m_Lsketches_rooms_columns_Columns$package$().ct);
  var midZ = (0.5 * $m_Lsketches_rooms_columns_Columns$package$().cu);
  var hasColumn = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fB($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ao($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().eq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().by($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().N(node), midX)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g((midX - 1.6)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g((midX - 1.4))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ao($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().eq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().by($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(node), midZ)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g((midZ - 1.6)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g((midZ - 1.4))));
  var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
  var e$proxy2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().eq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().N(p));
  var L$proxy5 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  var $x_1 = L$proxy5.a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M($m_Lsketches_rooms_columns_Columns$package$().aK)) + " - ") + e$proxy2.a) + ")"));
  var e$proxy3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().eq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(p));
  var L$proxy7 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  var wallDist = $x_2.fC($x_1, L$proxy7.a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M($m_Lsketches_rooms_columns_Columns$package$().aL)) + " - ") + e$proxy3.a) + ")")));
  var $x_5 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
  var $x_4 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
  var $x_3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
  var L$proxy9 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $x_5.fC($x_4.bj(boxDist, $x_3.A(L$proxy9.a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(1.0)) + " - ") + hasColumn.a) + ")")), 1000.0)), wallDist);
});
$p.lZ = (function(v) {
  var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
  var $x_1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ao(v, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g((-0.002)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0));
  var e$proxy4 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ao(v, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.002));
  var L$proxy11 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $x_2.av($x_1, L$proxy11.a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(1.0)) + " - ") + e$proxy4.a) + ")")));
});
$p.nm = (function(cell) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().lR($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().pn($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().nE(cell, new $c_Ltrivalibs_graphics_math_cpu_Vec2(12.9898, 78.233))), 43758.5453));
});
$p.pb = (function(canvas) {
  $m_Ltrivalibs_graphics_painter_Painter$().o8(canvas, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((p$5) => {
    var sampler = p$5.hG("linear", "linear", "linear", "clamp-to-edge", (void 0), (void 0), $m_Lsketches_rooms_columns_Columns$package$().fZ);
    var tileSampler = p$5.hG("linear", "linear", "linear", "repeat", (void 0), (void 0), $m_Lsketches_rooms_columns_Columns$package$().fZ);
    var pos$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, $m_Lsketches_rooms_columns_Columns$package$().eN, $m_Lsketches_rooms_columns_Columns$package$().aB);
    var cam = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().mV(0.9, 1.0, $m_Lsketches_rooms_columns_Columns$package$().g0, $m_Lsketches_rooms_columns_Columns$package$().iy, 0.0, 0.0, pos$1);
    $m_Ltrivalibs_dev_devPreserve$().n4(cam, "camera");
    var outerRing = $m_Lsketches_rooms_columns_Columns$package$().oK();
    var columnRings = $m_Lsketches_rooms_columns_Columns$package$().nU();
    var rings = [outerRing];
    var len = (columnRings.length | 0);
    var i = 0;
    while ((i < len)) {
      var x0 = columnRings[i];
      (rings.push(x0) | 0);
      i = ((1 + i) | 0);
    }
    var footprint = new $c_Lsketchlib_utils_room_Footprint(rings);
    var floorBnd = $m_Lsketchlib_utils_room_Boundary$().n1(footprint.cA);
    var bounds = $m_Lsketchlib_utils_room_Plan$package$().nf(footprint);
    var clip = $m_Lsketches_rooms_columns_Columns$package$().n8();
    var atlas = new $c_Lsketchlib_utils_room_BeamAtlas($m_Lsketches_rooms_columns_Columns$package$().n9(clip), clip);
    var wallStrips = $m_Lsketches_rooms_columns_Columns$package$().pv($m_Lsketches_rooms_columns_Columns$package$().me(outerRing));
    var len$1 = (columnRings.length | 0);
    var i$1 = 0;
    while ((i$1 < len$1)) {
      var x0$1 = columnRings[i$1];
      (wallStrips.push($m_Lsketches_rooms_columns_Columns$package$().me(x0$1)) | 0);
      i$1 = ((1 + i$1) | 0);
    }
    var lightForm = $p_Lsketches_rooms_columns_Columns$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$5, [$m_Lsketchlib_utils_room_Surfaces$package$().oM(bounds, $m_Lsketches_rooms_columns_Columns$package$().d1, true, $m_Lsketches_rooms_columns_Columns$package$().d0)]);
    var balkForm = $p_Lsketches_rooms_columns_Columns$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$5, atlas.jv);
    var program = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    $p_Lsketchlib_utils_bake_TextureBaker$__buildVert__Ltrivalibs_graphics_shader_dsl_Program__V($m_Lsketchlib_utils_bake_TextureBaker$(), program);
    var ctx = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg;
    try {
      var x0$2 = ctx.u.i("worldPos");
      var x1 = ctx.u.i("normal");
      ctx.u.i("uv");
      var x3 = ctx.a3.s("color");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var world = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("world");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var orient = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("orient");
      var x0$3 = world.q($m_Lsketches_rooms_columns_Columns$package$().pO(x0$2));
      var x1$1 = orient.q($m_Lsketches_rooms_columns_Columns$package$().oE(x0$2, x1));
      var value$proxy1 = $m_Ltrivalibs_graphics_math_gpu_vec4$().lF($m_Lsketches_rooms_columns_Columns$package$().lC(world, orient, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0)), $m_Lsketches_rooms_columns_Columns$package$().lC(world, orient, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().lA($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Lsketches_rooms_columns_Columns$package$().nt($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().fN(x0$2)), 0.5), 0.5), $m_Lsketches_rooms_columns_Columns$package$().oJ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().fN(x0$2)));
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev;
    }
    program.T = $x_1;
    var array$1 = reg.G;
    var len$2 = (array$1.length | 0);
    var i$3 = 0;
    while ((i$3 < len$2)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$3]);
      i$3 = ((1 + i$3) | 0);
    }
    var b = program.a4;
    var b$1 = program.T;
    var helperFns$proxy1 = program.a5();
    var f$proxy1 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy2 = f$proxy1.e("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy3 = f$proxy2.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy4 = f$proxy3.e("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().bh;
    var f$proxy5 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy6 = f$proxy5.e("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy7 = f$proxy6.e("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy8 = f$proxy7.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
    var f$proxy9 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy9.e("model", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    var ambienceBaker = new $c_Lsketchlib_utils_bake_TextureBaker(p$5, $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy4, vertBuiltinIn, f$proxy8, fragOut, f$proxy9, new $c_Ltrivalibs_graphics_shader_SchemaFields(), b, b$1, helperFns$proxy1, false));
    var ambienceClear = new $c_T4(0.87, 0.87, 0.5, 0.5);
    var x5 = atlas.pC($m_Lsketches_rooms_columns_Columns$package$().cs, $m_Lsketches_rooms_columns_Columns$package$().is);
    (x5.R() | 0);
    (x5.U() | 0);
    var \u03b42$ = x5;
    var bw$2 = (\u03b42$.R() | 0);
    var bh$2 = (\u03b42$.U() | 0);
    var balkTex = $p_Lsketches_rooms_columns_Columns$package$__bakeAmbience$1__T4__Lsketchlib_utils_bake_TextureBaker__T__Ltrivalibs_graphics_painter_Form__I__I__Ltrivalibs_graphics_painter_Panel(this, ambienceClear, ambienceBaker, "balk atlas", balkForm, bw$2, bh$2);
    var lightSize = $m_Lsketches_rooms_columns_Columns$package$().fL((((+bounds.aT) - (+bounds.az)) + (2.0 * $m_Lsketches_rooms_columns_Columns$package$().d0)), (((+bounds.aU) - (+bounds.aH)) + (2.0 * $m_Lsketches_rooms_columns_Columns$package$().d0)), $m_Lsketches_rooms_columns_Columns$package$().iJ);
    $m_Lsketches_rooms_columns_Columns$package$().ft("light", (lightSize.R() | 0), (lightSize.U() | 0));
    var width$1 = (lightSize.R() | 0);
    var height$1 = (lightSize.U() | 0);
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
    var prev$1 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$1;
    try {
      var x0$5 = ctx$1.u.i("worldPos");
      ctx$1.u.i("normal");
      ctx$1.u.i("uv");
      var x3$1 = ctx$1.a3.s("color");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var level = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("level");
      var x0$6 = level.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ao($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fy($m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().ev($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().cO($m_Ltrivalibs_graphics_math_gpu_vec3$().Z($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().N(x0$5), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().cX(x0$5)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().iI), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "3")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(2.0), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(0.5), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(17.0))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.3), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.7)));
      var value$proxy3 = $m_Ltrivalibs_graphics_math_gpu_vec4$().I($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().hA($m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().dA($m_Lsketches_rooms_columns_Columns$package$().iH), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().iG, level), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$3 = (((("  " + x3$1.p) + " = ") + value$proxy3.a) + ";");
      var array$2 = [x0$6, x1$3];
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$1;
    }
    program$2.T = $x_2;
    var array$3 = reg$1.G;
    var len$3 = (array$3.length | 0);
    var i$5 = 0;
    while ((i$5 < len$3)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$2, array$3[i$5]);
      i$5 = ((1 + i$5) | 0);
    }
    var b$2 = program$2.a4;
    var b$3 = program$2.T;
    var helperFns$proxy2 = program$2.a5();
    var f$proxy10 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy11 = f$proxy10.e("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy12 = f$proxy11.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy13 = f$proxy12.e("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bh;
    var f$proxy14 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy15 = f$proxy14.e("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy16 = f$proxy15.e("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy17 = f$proxy16.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
    var f$proxy18 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy18.e("model", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    var lightTex = $x_3.hf(new $c_Lsketchlib_utils_bake_TextureBaker(p$5, $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy13, vertBuiltinIn$1, f$proxy17, fragOut$1, f$proxy18, new $c_Ltrivalibs_graphics_shader_SchemaFields(), b$2, b$3, helperFns$proxy2, false)), lightForm, width$1, height$1, transform$2, "rgba16float", mips$2, clearColor$2);
    var slabAreaSize = ($m_Lsketches_rooms_columns_Columns$package$().eO * $m_Lsketches_rooms_columns_Columns$package$().eP);
    var this$86 = $m_Lsketchlib_utils_room_Surfaces$package$();
    var x1$4 = (slabAreaSize + 0.0);
    var z1 = (slabAreaSize + 0.0);
    var w = (x1$4 - 0.0);
    var d = (z1 - 0.0);
    var slabForm = $p_Lsketches_rooms_columns_Columns$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$5, [$m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bk($p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$86, 0.0, 0.0, w, z1, d, 0.0, z1), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$86, 0.0, 0.0, w, z1, d, 0.0, 0.0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$86, 0.0, 0.0, w, z1, d, x1$4, 0.0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$86, 0.0, 0.0, w, z1, d, x1$4, z1))]);
    var p$proxy10 = (slabAreaSize * $m_Lsketches_rooms_columns_Columns$package$().iW);
    var slabPx = $doubleToInt((+Math.ceil(p$proxy10)));
    $m_Lsketches_rooms_columns_Columns$package$().ft("slab area", slabPx, slabPx);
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
    var prev$2 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$2;
    try {
      ctx$2.u.i("worldPos");
      ctx$2.u.i("normal");
      var x2$3 = ctx$2.u.i("uv");
      var x3$2 = ctx$2.a3.s("color");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var slabUv = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("slabUv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var fromJoint = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("fromJoint");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var joint = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("joint");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var tone = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("tone");
      var x0$9 = slabUv.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().lB(x2$3, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Lsketches_rooms_columns_Columns$package$().eP));
      var $x_7 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$();
      var $x_6 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().hu(slabUv, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$());
      var $x_5 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$();
      var e$proxy5 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().hu(slabUv, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$());
      var L$proxy13 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().o1();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$6 = fromJoint.q($x_7.m3($x_6, $x_5, L$proxy13.a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(1.0)) + " - ") + e$proxy5.a) + ")"))));
      var x2$4 = joint.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cT($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g($m_Lsketches_rooms_columns_Columns$package$().iF), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ao($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fC($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().N(fromJoint), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(fromJoint)), $m_Lsketches_rooms_columns_Columns$package$().eO), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g($m_Lsketches_rooms_columns_Columns$package$().fY), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(($m_Lsketches_rooms_columns_Columns$package$().fY + $m_Lsketches_rooms_columns_Columns$package$().iE)))));
      var e$proxy6 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().by($m_Lsketches_rooms_columns_Columns$package$().nm($m_Lsketches_rooms_columns_Columns$package$().ms(slabUv)), 0.5), $m_Lsketches_rooms_columns_Columns$package$().iX);
      var L$proxy15 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x3$3 = tone.q(L$proxy15.a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(1.0)) + " + ") + e$proxy6.a) + ")")));
      var value$proxy5 = $m_Ltrivalibs_graphics_math_gpu_vec4$().I($m_Ltrivalibs_graphics_math_gpu_vec3$().ch($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().av(joint, tone)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x4 = (((("  " + x3$2.p) + " = ") + value$proxy5.a) + ";");
      var array$4 = [x0$9, x1$6, x2$4, x3$3, x4];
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$2;
    }
    program$3.T = $x_4;
    var array$5 = reg$2.G;
    var len$4 = (array$5.length | 0);
    var i$7 = 0;
    while ((i$7 < len$4)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$3, array$5[i$7]);
      i$7 = ((1 + i$7) | 0);
    }
    var b$5 = program$3.a4;
    var b$6 = program$3.T;
    var helperFns$proxy3 = program$3.a5();
    var f$proxy19 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy20 = f$proxy19.e("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy21 = f$proxy20.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy22 = f$proxy21.e("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bh;
    var f$proxy23 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy24 = f$proxy23.e("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy25 = f$proxy24.e("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy26 = f$proxy25.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
    var f$proxy27 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy27.e("model", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    var slabTex = $x_8.hf(new $c_Lsketchlib_utils_bake_TextureBaker(p$5, $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy22, vertBuiltinIn$2, f$proxy26, fragOut$2, f$proxy27, new $c_Ltrivalibs_graphics_shader_SchemaFields(), b$5, b$6, helperFns$proxy3, false)), slabForm, slabPx, slabPx, transform$proxy1, format$proxy1, mips$proxy1, clearColor$proxy1);
    var program$4 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$3 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$3 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$3 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$3;
    try {
      var AssignTarget_this = ctx$3.F.s("color");
      var value$proxy7 = ctx$3.H.i("color");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$11 = (((("  " + AssignTarget_this.p) + " = ") + value$proxy7.a) + ";");
      var AssignTarget_this$2 = ctx$3.F.s("grainPos");
      var value$proxy9 = ctx$3.H.i("grainPos");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$7 = (((("  " + AssignTarget_this$2.p) + " = ") + value$proxy9.a) + ";");
      var AssignTarget_this$3 = ctx$3.F.cg;
      var value$proxy11 = $m_Ltrivalibs_graphics_math_gpu_vec4$().Z($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().lP($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().hq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().pK(ctx$3.H.i("position")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), ctx$3.cK.i("size")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$()), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2$5 = (((("  " + AssignTarget_this$3.p) + " = ") + value$proxy11.a) + ";");
      var array$6 = [x0$11, x1$7, x2$5];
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$3;
    }
    program$4.a4 = $x_9;
    var array$7 = reg$3.G;
    var len$5 = (array$7.length | 0);
    var i$9 = 0;
    while ((i$9 < len$5)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$4, array$7[i$9]);
      i$9 = ((1 + i$9) | 0);
    }
    var ctx$2$1 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2$1 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2$1 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$2$1;
    try {
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var grain = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("grain");
      var x0$13 = grain.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fy($m_Ltrivalibs_graphics_shader_lib_noise_Extended$().nP($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().ha(ctx$2$1.u.i("grainPos"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Lsketches_rooms_columns_Columns$package$().iC), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "2")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(2.0), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(0.5), null, $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(0.66), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S(5.0))));
      var AssignTarget_this$1 = ctx$2$1.a3.s("color");
      var $x_13 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
      var $x_12 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().mL($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().cO(ctx$2$1.u.i("color"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), 0.9), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), 0.07);
      var $x_11 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
      var e$proxy7 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A(grain, $m_Lsketches_rooms_columns_Columns$package$().iD);
      var L$proxy17 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var e$proxy8 = L$proxy17.a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(1.0)) + " - ") + e$proxy7.a) + ")"));
      var L$proxy19 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var value$proxy13 = $x_13.I($x_12, $x_11.hn(L$proxy19.a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M($m_Lsketches_rooms_columns_Columns$package$().iN)) + " * ") + e$proxy8.a) + ")"))));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$8 = (((("  " + AssignTarget_this$1.p) + " = ") + value$proxy13.a) + ";");
      var array$8 = [x0$13, x1$8];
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$2$1;
    }
    program$4.T = $x_10;
    var array$9 = reg$2$1.G;
    var len$6 = (array$9.length | 0);
    var i$11 = 0;
    while ((i$11 < len$6)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$4, array$9[i$11]);
      i$11 = ((1 + i$11) | 0);
    }
    var b$7 = program$4.a4;
    var b$8 = program$4.T;
    var helperFns$proxy4 = program$4.a5();
    var f$proxy28 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy29 = f$proxy28.e("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy30 = f$proxy29.e("color", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy31 = f$proxy30.e("grainPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var vertBuiltinIn$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bh;
    var f$proxy32 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy33 = f$proxy32.e("color", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy34 = f$proxy33.e("grainPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
    var f$proxy35 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy35.e("size", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 1);
    var paintShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy31, vertBuiltinIn$3, f$proxy34, fragOut$3, f$proxy35, new $c_Ltrivalibs_graphics_shader_SchemaFields(), b$7, b$8, helperFns$proxy4, false);
    $m_Lsketches_rooms_columns_Pillars$package$();
    var pillarColors = new $c_Lsketches_rooms_columns_DriftingColors(new $c_Lsketches_rooms_columns_RoomPalette(), 4, 1, 3);
    var eyePos = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(p$5.l, 4);
    var canvasRes = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(p$5.l, 2);
    var program$5 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$4 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$4 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$4 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$4;
    try {
      var AssignTarget_this$4 = ctx$4.F.s("uv");
      var value$proxy15 = ctx$4.H.i("uv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$15 = (((("  " + AssignTarget_this$4.p) + " = ") + value$proxy15.a) + ";");
      var AssignTarget_this$2$1 = ctx$4.F.cg;
      var value$proxy17 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().cm(ctx$4.cK.i("vp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ci(), $m_Ltrivalibs_graphics_math_gpu_vec4$().I(ctx$4.H.i("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$());
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$9 = (((("  " + AssignTarget_this$2$1.p) + " = ") + value$proxy17.a) + ";");
      var array$10 = [x0$15, x1$9];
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$4;
    }
    program$5.a4 = $x_14;
    var array$11 = reg$4.G;
    var len$7 = (array$11.length | 0);
    var i$13 = 0;
    while ((i$13 < len$7)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$5, array$11[i$13]);
      i$13 = ((1 + i$13) | 0);
    }
    var ctx$2$2 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2$2 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2$2 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$2$2;
    try {
      var AssignTarget_this$5 = ctx$2$2.a3.s("color");
      var tex = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex");
      var uv = ctx$2$2.u.i("uv");
      var sampler$1 = ctx$2$2.r.i("samp");
      var value$proxy19 = $m_Ltrivalibs_graphics_math_gpu_expr$package$().Z(tex, uv, sampler$1);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var $x_15 = (((("  " + AssignTarget_this$5.p) + " = ") + value$proxy19.a) + ";");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$2$2;
    }
    program$5.T = $x_15;
    var array$12 = reg$2$2.G;
    var len$8 = (array$12.length | 0);
    var i$14 = 0;
    while ((i$14 < len$8)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$5, array$12[i$14]);
      i$14 = ((1 + i$14) | 0);
    }
    var b$9 = program$5.a4;
    var b$10 = program$5.T;
    var helperFns$proxy5 = program$5.a5();
    var f$proxy36 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy37 = f$proxy36.e("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy38 = f$proxy37.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy39 = f$proxy38.e("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$4 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bh;
    var f$proxy40 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy41 = f$proxy40.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut$4 = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
    var f$proxy42 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy42.e("vp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    f$proxy42.e("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    var f$proxy43 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy43.e("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    var lightShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy39, vertBuiltinIn$4, f$proxy41, fragOut$4, f$proxy42, f$proxy43, b$9, b$10, helperFns$proxy5, false);
    var program$6 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$5 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$5 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$5 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$5;
    try {
      var AssignTarget_this$6 = ctx$5.F.s("uv");
      var value$proxy21 = ctx$5.H.i("uv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$18 = (((("  " + AssignTarget_this$6.p) + " = ") + value$proxy21.a) + ";");
      var AssignTarget_this$2$2 = ctx$5.F.s("worldPos");
      var value$proxy23 = ctx$5.H.i("position");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$10 = (((("  " + AssignTarget_this$2$2.p) + " = ") + value$proxy23.a) + ";");
      var AssignTarget_this$3$1 = ctx$5.F.s("edgeInfo");
      var value$proxy25 = ctx$5.H.i("edgeInfo");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2$6 = (((("  " + AssignTarget_this$3$1.p) + " = ") + value$proxy25.a) + ";");
      var AssignTarget_this$4$1 = ctx$5.F.s("tangent");
      var value$proxy27 = ctx$5.H.i("tangent");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x3$4 = (((("  " + AssignTarget_this$4$1.p) + " = ") + value$proxy27.a) + ";");
      var AssignTarget_this$5$1 = ctx$5.F.cg;
      var value$proxy29 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().cm(ctx$5.cK.i("vp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ci(), $m_Ltrivalibs_graphics_math_gpu_vec4$().I(ctx$5.H.i("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$());
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x4$1 = (((("  " + AssignTarget_this$5$1.p) + " = ") + value$proxy29.a) + ";");
      var array$13 = [x0$18, x1$10, x2$6, x3$4, x4$1];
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$5;
    }
    program$6.a4 = $x_16;
    var array$14 = reg$5.G;
    var len$9 = (array$14.length | 0);
    var i$16 = 0;
    while ((i$16 < len$9)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$6, array$14[i$16]);
      i$16 = ((1 + i$16) | 0);
    }
    var ctx$2$3 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2$3 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2$3 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$2$3;
    try {
      var wp = ctx$2$3.u.i("worldPos");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var amb = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("amb");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var toEye = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("toEye");
      var tex$1 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex");
      var uv$1 = ctx$2$3.u.i("uv");
      var sampler$2 = ctx$2$3.r.i("samp");
      var x0$20 = amb.q($m_Ltrivalibs_graphics_math_gpu_expr$package$().Z(tex$1, uv$1, sampler$2));
      var x1$11 = toEye.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().hE($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().fK(ctx$2$3.r.i("eye"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), wp), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$()));
      var AssignTarget_this$7 = ctx$2$3.a3.s("color");
      var value$proxy31 = $m_Ltrivalibs_graphics_math_gpu_vec4$().I($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().aF($m_Lsketches_rooms_columns_Columns$package$().mw($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().mv(amb, $m_Lsketches_rooms_columns_Columns$package$().mu(wp, ctx$2$3.u.i("edgeInfo"), ctx$2$3.u.i("tangent"), toEye), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2$7 = (((("  " + AssignTarget_this$7.p) + " = ") + value$proxy31.a) + ";");
      var array$15 = [x0$20, x1$11, x2$7];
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$2$3;
    }
    program$6.T = $x_17;
    var array$16 = reg$2$3.G;
    var len$10 = (array$16.length | 0);
    var i$18 = 0;
    while ((i$18 < len$10)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$6, array$16[i$18]);
      i$18 = ((1 + i$18) | 0);
    }
    var b$11 = program$6.a4;
    var b$12 = program$6.T;
    var helperFns$proxy6 = program$6.a5();
    var f$proxy44 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy45 = f$proxy44.e("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy46 = f$proxy45.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy47 = f$proxy46.e("edgeInfo", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 0);
    var f$proxy48 = f$proxy47.e("tangent", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy49 = f$proxy48.e("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$5 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bh;
    var f$proxy50 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy51 = f$proxy50.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy52 = f$proxy51.e("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy53 = f$proxy52.e("edgeInfo", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 0);
    var f$proxy54 = f$proxy53.e("tangent", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var fragOut$5 = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
    var f$proxy55 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy55.e("vp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    f$proxy55.e("eye", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 2);
    f$proxy55.e("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    var f$proxy56 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy56.e("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    var wallShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy49, vertBuiltinIn$5, f$proxy54, fragOut$5, f$proxy55, f$proxy56, b$11, b$12, helperFns$proxy6, false);
    var program$7 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$6 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$6 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$6 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$6;
    try {
      var AssignTarget_this$8 = ctx$6.F.s("uv");
      var value$proxy33 = ctx$6.H.i("uv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$22 = (((("  " + AssignTarget_this$8.p) + " = ") + value$proxy33.a) + ";");
      var AssignTarget_this$2$3 = ctx$6.F.s("worldPos");
      var value$proxy35 = ctx$6.H.i("position");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$12 = (((("  " + AssignTarget_this$2$3.p) + " = ") + value$proxy35.a) + ";");
      var AssignTarget_this$3$2 = ctx$6.F.s("edgeInfo");
      var value$proxy37 = ctx$6.H.i("edgeInfo");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2$8 = (((("  " + AssignTarget_this$3$2.p) + " = ") + value$proxy37.a) + ";");
      var AssignTarget_this$4$2 = ctx$6.F.s("tangent");
      var value$proxy39 = ctx$6.H.i("tangent");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x3$5 = (((("  " + AssignTarget_this$4$2.p) + " = ") + value$proxy39.a) + ";");
      var AssignTarget_this$5$2 = ctx$6.F.cg;
      var value$proxy41 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().cm(ctx$6.cK.i("vp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ci(), $m_Ltrivalibs_graphics_math_gpu_vec4$().I(ctx$6.H.i("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$());
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x4$2 = (((("  " + AssignTarget_this$5$2.p) + " = ") + value$proxy41.a) + ";");
      var array$17 = [x0$22, x1$12, x2$8, x3$5, x4$2];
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$6;
    }
    program$7.a4 = $x_18;
    var array$18 = reg$6.G;
    var len$11 = (array$18.length | 0);
    var i$20 = 0;
    while ((i$20 < len$11)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$7, array$18[i$20]);
      i$20 = ((1 + i$20) | 0);
    }
    var ctx$2$4 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2$4 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2$4 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$2$4;
    try {
      var wp$1 = ctx$2$4.u.i("worldPos");
      var rect = ctx$2$4.r.i("paintRect");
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
      var uv$2 = ctx$2$4.u.i("uv");
      var sampler$3 = ctx$2$4.r.i("samp");
      var x0$24 = amb$1.q($m_Ltrivalibs_graphics_math_gpu_expr$package$().Z(tex$2, uv$2, sampler$3));
      var x1$13 = toEye$1.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().hE($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().fK(ctx$2$4.r.i("eye"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), wp$1), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$()));
      var x2$9 = light.q($m_Lsketches_rooms_columns_Columns$package$().mv(amb$1, $m_Lsketches_rooms_columns_Columns$package$().mu(wp$1, ctx$2$4.u.i("edgeInfo"), ctx$2$4.u.i("tangent"), toEye$1), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp$1)));
      var x3$6 = bayPos.q($m_Ltrivalibs_graphics_math_gpu_vec2$().I($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().N(ctx$2$4.u.i("edgeInfo")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp$1)));
      var x4$3 = tint.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().hB($m_Lsketches_rooms_columns_Columns$package$().mw($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp$1)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().lS($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(wp$1)), $m_Lsketches_rooms_columns_Columns$package$().ob(bayPos, ctx$2$4.r.i("frameRect"))));
      var x5$1 = paintUv.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().hq($m_Ltrivalibs_graphics_math_gpu_vec2$().I($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().ep($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().N(bayPos), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().N(rect)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().ep($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cn(rect), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().ep($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(bayPos), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().w(rect)))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().hV(rect)));
      var $x_21 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$();
      var $x_20 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$();
      var tex$3 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "paint");
      var sampler$4 = ctx$2$4.r.i("samp");
      var x6 = paint.q($x_21.hC($x_20.hC($m_Ltrivalibs_graphics_math_gpu_expr$package$().Z(tex$3, paintUv, sampler$4), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Lsketches_rooms_columns_Columns$package$().lZ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().N(paintUv))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Lsketches_rooms_columns_Columns$package$().lZ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(paintUv))));
      var AssignTarget_this$9 = ctx$2$4.a3.s("color");
      var $x_26 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
      var $x_25 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_24 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_23 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().aF(tint, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), light);
      var $x_22 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
      var e$proxy9 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cn(paint);
      var L$proxy21 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var value$proxy43 = $x_26.I($x_25.hd($x_24.aF($x_23, $x_22, L$proxy21.a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(1.0)) + " - ") + e$proxy9.a) + ")"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().aF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cW(paint), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), light)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x7 = (((("  " + AssignTarget_this$9.p) + " = ") + value$proxy43.a) + ";");
      var array$19 = [x0$24, x1$13, x2$9, x3$6, x4$3, x5$1, x6, x7];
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$2$4;
    }
    program$7.T = $x_19;
    var array$20 = reg$2$4.G;
    var len$12 = (array$20.length | 0);
    var i$22 = 0;
    while ((i$22 < len$12)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$7, array$20[i$22]);
      i$22 = ((1 + i$22) | 0);
    }
    var b$13 = program$7.a4;
    var b$14 = program$7.T;
    var helperFns$proxy7 = program$7.a5();
    var f$proxy57 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy58 = f$proxy57.e("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy59 = f$proxy58.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy60 = f$proxy59.e("edgeInfo", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 0);
    var f$proxy61 = f$proxy60.e("tangent", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy62 = f$proxy61.e("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$6 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bh;
    var f$proxy63 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy64 = f$proxy63.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy65 = f$proxy64.e("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy66 = f$proxy65.e("edgeInfo", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 0);
    var f$proxy67 = f$proxy66.e("tangent", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var fragOut$6 = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
    var f$proxy68 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy68.e("vp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    f$proxy68.e("eye", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 2);
    f$proxy68.e("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    f$proxy68.e("paintRect", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 2);
    f$proxy68.e("frameRect", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 2);
    var f$proxy69 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy69.e("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    f$proxy69.e("paint", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    var bayShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy62, vertBuiltinIn$6, f$proxy67, fragOut$6, f$proxy68, f$proxy69, b$13, b$14, helperFns$proxy7, false);
    var program$8 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$7 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$7 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$7 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$7;
    try {
      var AssignTarget_this$10 = ctx$7.F.s("uv");
      var value$proxy45 = ctx$7.H.i("uv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$26 = (((("  " + AssignTarget_this$10.p) + " = ") + value$proxy45.a) + ";");
      var AssignTarget_this$2$4 = ctx$7.F.s("worldPos");
      var value$proxy47 = ctx$7.H.i("position");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$14 = (((("  " + AssignTarget_this$2$4.p) + " = ") + value$proxy47.a) + ";");
      var AssignTarget_this$3$3 = ctx$7.F.cg;
      var value$proxy49 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().cm(ctx$7.cK.i("vp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ci(), $m_Ltrivalibs_graphics_math_gpu_vec4$().I(ctx$7.H.i("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$());
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2$10 = (((("  " + AssignTarget_this$3$3.p) + " = ") + value$proxy49.a) + ";");
      var array$21 = [x0$26, x1$14, x2$10];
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$7;
    }
    program$8.a4 = $x_27;
    var array$22 = reg$7.G;
    var len$13 = (array$22.length | 0);
    var i$24 = 0;
    while ((i$24 < len$13)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$8, array$22[i$24]);
      i$24 = ((1 + i$24) | 0);
    }
    var ctx$2$5 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2$5 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2$5 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$2$5;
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
      var uv$3 = ctx$2$5.u.i("uv");
      var sampler$5 = ctx$2$5.r.i("samp");
      var x0$28 = amb$2.q($m_Ltrivalibs_graphics_math_gpu_expr$package$().Z(tex$4, uv$3, sampler$5));
      var x1$15 = fromArris.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fB($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().by(atlas.pq(ctx$2$5.u.i("uv")), $m_Lsketches_rooms_columns_Columns$package$().ag), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0)));
      var x2$11 = sideLift.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().hn($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().fq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().by($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().w(ctx$2$5.u.i("worldPos")), $m_Lsketches_rooms_columns_Columns$package$().aq), $m_Lsketches_rooms_columns_Columns$package$().dH)));
      var x3$7 = lit.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cT($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().w(amb$2), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().N(amb$2), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ao(fromArris, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g((+$m_Lsketches_rooms_columns_Columns$package$().bJ.aU)))));
      var AssignTarget_this$11 = ctx$2$5.a3.s("color");
      var $x_39 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
      var $x_38 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_37 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_36 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().hA($m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().dA($m_Lsketches_rooms_columns_Columns$package$().g5), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().iq, sideLift);
      var $x_35 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_34 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().lz($m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().dA($m_Lsketches_rooms_columns_Columns$package$().iu), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Lsketches_rooms_columns_Columns$package$().g4);
      var e$proxy10 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ao(fromArris, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g($m_Lsketches_rooms_columns_Columns$package$().ip));
      var L$proxy23 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var $x_33 = $x_37.hB($x_36, $x_35, $x_34, L$proxy23.a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(1.0)) + " - ") + e$proxy10.a) + ")")));
      var $x_32 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_31 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
      var $x_30 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
      var $x_29 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
      var L$proxy25 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var value$proxy51 = $x_39.I($x_38.aF($x_33, $x_32, $x_31.bj(lit, $x_30.A($x_29.av(L$proxy25.a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(1.0)) + " - ") + lit.a) + ")")), sideLift), $m_Lsketches_rooms_columns_Columns$package$().ir))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x4$4 = (((("  " + AssignTarget_this$11.p) + " = ") + value$proxy51.a) + ";");
      var array$23 = [x0$28, x1$15, x2$11, x3$7, x4$4];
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$2$5;
    }
    program$8.T = $x_28;
    var array$24 = reg$2$5.G;
    var len$14 = (array$24.length | 0);
    var i$26 = 0;
    while ((i$26 < len$14)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$8, array$24[i$26]);
      i$26 = ((1 + i$26) | 0);
    }
    var b$16 = program$8.a4;
    var b$17 = program$8.T;
    var helperFns$proxy8 = program$8.a5();
    var f$proxy70 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy71 = f$proxy70.e("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy72 = f$proxy71.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy73 = f$proxy72.e("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$7 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bh;
    var f$proxy74 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy75 = f$proxy74.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy76 = f$proxy75.e("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var fragOut$7 = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
    var f$proxy77 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy77.e("vp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    f$proxy77.e("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    var f$proxy78 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy78.e("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    var balkShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy73, vertBuiltinIn$7, f$proxy76, fragOut$7, f$proxy77, f$proxy78, b$16, b$17, helperFns$proxy8, false);
    var program$9 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$8 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$8 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$8 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$8;
    try {
      var AssignTarget_this$12 = ctx$8.F.s("uv");
      var value$proxy53 = ctx$8.H.i("uv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0$30 = (((("  " + AssignTarget_this$12.p) + " = ") + value$proxy53.a) + ";");
      var AssignTarget_this$2$5 = ctx$8.F.s("worldPos");
      var value$proxy55 = ctx$8.H.i("position");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$16 = (((("  " + AssignTarget_this$2$5.p) + " = ") + value$proxy55.a) + ";");
      var AssignTarget_this$3$4 = ctx$8.F.cg;
      var value$proxy57 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().cm(ctx$8.cK.i("vp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ci(), $m_Ltrivalibs_graphics_math_gpu_vec4$().I(ctx$8.H.i("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$());
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2$12 = (((("  " + AssignTarget_this$3$4.p) + " = ") + value$proxy57.a) + ";");
      var array$25 = [x0$30, x1$16, x2$12];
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$8;
    }
    program$9.a4 = $x_40;
    var array$26 = reg$8.G;
    var len$15 = (array$26.length | 0);
    var i$28 = 0;
    while ((i$28 < len$15)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$9, array$26[i$28]);
      i$28 = ((1 + i$28) | 0);
    }
    var ctx$2$6 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2$6 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2$6 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$2$6;
    try {
      var wp$2 = ctx$2$6.u.i("worldPos");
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
      var uv$4 = ctx$2$6.u.i("uv");
      var sampler$6 = ctx$2$6.r.i("samp");
      var x0$32 = amb$3.q($m_Ltrivalibs_graphics_math_gpu_expr$package$().Z(tex$5, uv$4, sampler$6));
      var x1$17 = dist.q($m_Lsketches_rooms_columns_Columns$package$().oh($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().fN(wp$2)));
      var $x_47 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_46 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_45 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_44 = $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().dA($m_Lsketches_rooms_columns_Columns$package$().iz);
      var $x_43 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_42 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$();
      var tex$6 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "slabTex");
      var uv$5 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().ha($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().fN(wp$2), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), ($m_Lsketches_rooms_columns_Columns$package$().eO * $m_Lsketches_rooms_columns_Columns$package$().eP));
      var sampler$7 = ctx$2$6.r.i("tileSamp");
      var x2$13 = base.q($x_47.aF($x_46.aF($x_45.aF($x_44, $x_43, $x_42.N($m_Ltrivalibs_graphics_math_gpu_expr$package$().Z(tex$6, uv$5, sampler$7))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cT($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().w(amb$3), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().N(amb$3), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ao(dist, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g((+$m_Lsketches_rooms_columns_Columns$package$().bJ.az))))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), ($m_Lsketches_rooms_columns_Columns$package$(), $m_Lsketchlib_shaders_room_Grime$package$().lW(dist, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().lQ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cX(amb$3)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cn(amb$3), $m_Lsketches_rooms_columns_Columns$package$().fX, $m_Lsketches_rooms_columns_Columns$package$().fV, $m_Lsketches_rooms_columns_Columns$package$().fU, $m_Lsketches_rooms_columns_Columns$package$().fW))));
      var tex$7 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "reflTex");
      var uv$6 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().hq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cl(ctx$2$6.dq), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), ctx$2$6.r.i("res"));
      var sampler$8 = ctx$2$6.r.i("samp");
      var x3$8 = refl.q($m_Ltrivalibs_graphics_math_gpu_expr$package$().Z(tex$7, uv$6, sampler$8));
      var $x_48 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
      var e$proxy11 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cn(refl), 0.4);
      var L$proxy27 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x4$5 = reflMix.q($x_48.A(L$proxy27.a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(1.0)) + " - ") + e$proxy11.a) + ")")), $m_Lsketches_rooms_columns_Columns$package$().iV));
      var AssignTarget_this$13 = ctx$2$6.a3.s("color");
      var $x_52 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
      var $x_51 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_50 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_49 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
      var L$proxy29 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var value$proxy59 = $x_52.I($x_51.hd($x_50.aF(base, $x_49, L$proxy29.a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(1.0)) + " - ") + reflMix.a) + ")"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().aF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cW(refl), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), reflMix)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x5$2 = (((("  " + AssignTarget_this$13.p) + " = ") + value$proxy59.a) + ";");
      var array$27 = [x0$32, x1$17, x2$13, x3$8, x4$5, x5$2];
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$2$6;
    }
    program$9.T = $x_41;
    var array$28 = reg$2$6.G;
    var len$16 = (array$28.length | 0);
    var i$30 = 0;
    while ((i$30 < len$16)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$9, array$28[i$30]);
      i$30 = ((1 + i$30) | 0);
    }
    var b$19 = program$9.a4;
    var b$20 = program$9.T;
    var helperFns$proxy9 = program$9.a5();
    var f$proxy79 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy80 = f$proxy79.e("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy81 = f$proxy80.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy82 = f$proxy81.e("normal", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn$8 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bh;
    var f$proxy83 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy84 = f$proxy83.e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy85 = f$proxy84.e("worldPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var fragOut$8 = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
    var f$proxy86 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy86.e("vp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 1);
    f$proxy86.e("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    f$proxy86.e("tileSamp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    f$proxy86.e("res", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 2);
    var f$proxy87 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy87.e("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    f$proxy87.e("slabTex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    f$proxy87.e("reflTex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    var floorShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$5, f$proxy82, vertBuiltinIn$8, f$proxy85, fragOut$8, f$proxy86, f$proxy87, b$19, b$20, helperFns$proxy9, false);
    var Bindable_this = p$5.cU(lightForm, lightShade, "none", (void 0));
    var e1$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    var e2$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", lightTex);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 1, e1$proxy2.o);
    $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e2$proxy1.o, 0, (-1), false));
    var Bindable_this$12 = p$5.cU(balkForm, balkShade, "none", (void 0));
    var e1$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    var e2$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", balkTex);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$12, 1, e1$proxy3.o);
    $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$12, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e2$proxy2.o, 0, (-1), false));
    var aboveGround = [Bindable_this, Bindable_this$12];
    var end = (wallStrips.length | 0);
    var isEmpty = (end <= 0);
    var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
    if ((!isEmpty)) {
      var i$31 = 0;
      while (true) {
        var x0$34 = i$31;
        var strip = wallStrips[x0$34];
        var size = $m_Lsketches_rooms_columns_Columns$package$().fL($m_Lsketches_rooms_columns_Columns$package$().hQ(strip), $m_Lsketches_rooms_columns_Columns$package$().aq, $m_Lsketches_rooms_columns_Columns$package$().cs);
        $m_Lsketches_rooms_columns_Columns$package$();
        var f = ((pos$3, uv$3$1, f$3, fromLeft$3) => {
          var fromLeft$2 = (+fromLeft$3);
          return $m_Lsketches_rooms_columns_Columns$package$().n7(pos$3, uv$3$1, f$3, fromLeft$2);
        });
        var total = $m_Lsketches_rooms_columns_Columns$package$().hQ(strip);
        var quads = [];
        var elem = 0.0;
        elem = 0.0;
        var len$17 = (strip.length | 0);
        var i$32 = 0;
        while ((i$32 < len$17)) {
          var x0$35 = strip[i$32];
          var w$1 = x0$35.ar;
          var v$7 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0);
          var other = w$1.bt;
          var right = new $c_Ltrivalibs_graphics_math_cpu_Vec3(((v$7.d * other.b) - (v$7.b * other.d)), ((v$7.b * other.c) - (v$7.c * other.b)), ((v$7.c * other.d) - (v$7.d * other.c)));
          var u0 = elem;
          var $x_56 = $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$();
          var up = (0.5 * w$1.aD);
          var v$8 = w$1.aC;
          var scalar = (0.0 - (0.5 * w$1.E));
          var other$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((right.c * scalar), (right.d * scalar), (right.b * scalar));
          var v$10 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$8.c + other$1.c), (v$8.d + other$1.d), (v$8.b + other$1.b));
          var v$9 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0);
          var other$2 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$9.c * up), (v$9.d * up), (v$9.b * up));
          var pos = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$10.c + other$2.c), (v$10.d + other$2.d), (v$10.b + other$2.b));
          var uv$7 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0 + 0.0) / total), 0.0);
          var $x_55 = f(pos, uv$7, x0$35, 0.0);
          var up$1 = (0.5 * (-w$1.aD));
          var v$11 = w$1.aC;
          var scalar$1 = (0.0 - (0.5 * w$1.E));
          var other$3 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((right.c * scalar$1), (right.d * scalar$1), (right.b * scalar$1));
          var v$13 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$11.c + other$3.c), (v$11.d + other$3.d), (v$11.b + other$3.b));
          var v$12 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0);
          var other$4 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$12.c * up$1), (v$12.d * up$1), (v$12.b * up$1));
          var pos$2 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$13.c + other$4.c), (v$13.d + other$4.d), (v$13.b + other$4.b));
          var uv$8 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0 + 0.0) / total), 1.0);
          var $x_54 = f(pos$2, uv$8, x0$35, 0.0);
          var fromLeft = w$1.E;
          var up$2 = (0.5 * (-w$1.aD));
          var v$14 = w$1.aC;
          var scalar$2 = (fromLeft - (0.5 * w$1.E));
          var other$5 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((right.c * scalar$2), (right.d * scalar$2), (right.b * scalar$2));
          var v$16 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$14.c + other$5.c), (v$14.d + other$5.d), (v$14.b + other$5.b));
          var v$15 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0);
          var other$6 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$15.c * up$2), (v$15.d * up$2), (v$15.b * up$2));
          var pos$4 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$16.c + other$6.c), (v$16.d + other$6.d), (v$16.b + other$6.b));
          var uv$9 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0 + fromLeft) / total), 1.0);
          var $x_53 = f(pos$4, uv$9, x0$35, fromLeft);
          var fromLeft$1 = w$1.E;
          var up$3 = (0.5 * w$1.aD);
          var v$17 = w$1.aC;
          var scalar$3 = (fromLeft$1 - (0.5 * w$1.E));
          var other$7 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((right.c * scalar$3), (right.d * scalar$3), (right.b * scalar$3));
          var v$19 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$17.c + other$7.c), (v$17.d + other$7.d), (v$17.b + other$7.b));
          var v$18 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0);
          var other$8 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$18.c * up$3), (v$18.d * up$3), (v$18.b * up$3));
          var pos$5 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$19.c + other$8.c), (v$19.d + other$8.d), (v$19.b + other$8.b));
          var uv$10 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0 + fromLeft$1) / total), 0.0);
          quads.push($x_56.bk($x_55, $x_54, $x_53, f(pos$5, uv$10, x0$35, fromLeft$1)));
          elem = (elem + w$1.E);
          i$32 = ((1 + i$32) | 0);
        }
        var tex$8 = $p_Lsketches_rooms_columns_Columns$package$__bakeAmbience$1__T4__Lsketchlib_utils_bake_TextureBaker__T__Ltrivalibs_graphics_painter_Form__I__I__Ltrivalibs_graphics_painter_Panel(this, ambienceClear, ambienceBaker, ("wall strip " + x0$34), $p_Lsketches_rooms_columns_Columns$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$5, quads), (size.R() | 0), (size.U() | 0));
        $m_Lsketches_rooms_columns_Columns$package$();
        var f$1 = ((pos$3$1, uv$3$2, f$3$1, fromLeft$3$1) => {
          var fromLeft$2$1 = (+fromLeft$3$1);
          return $m_Lsketches_rooms_columns_Columns$package$().p6(pos$3$1, uv$3$2, f$3$1, fromLeft$2$1);
        });
        var total$1 = $m_Lsketches_rooms_columns_Columns$package$().hQ(strip);
        var quads$1 = [];
        var elem$1 = 0.0;
        elem$1 = 0.0;
        var len$18 = (strip.length | 0);
        var i$33 = 0;
        while ((i$33 < len$18)) {
          var x0$36 = strip[i$33];
          var w$2 = x0$36.ar;
          var v$20 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0);
          var other$9 = w$2.bt;
          var right$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(((v$20.d * other$9.b) - (v$20.b * other$9.d)), ((v$20.b * other$9.c) - (v$20.c * other$9.b)), ((v$20.c * other$9.d) - (v$20.d * other$9.c)));
          var u0$1 = elem$1;
          var $x_60 = $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$();
          var up$4 = (0.5 * w$2.aD);
          var v$21 = w$2.aC;
          var scalar$4 = (0.0 - (0.5 * w$2.E));
          var other$10 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((right$1.c * scalar$4), (right$1.d * scalar$4), (right$1.b * scalar$4));
          var v$23 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$21.c + other$10.c), (v$21.d + other$10.d), (v$21.b + other$10.b));
          var v$22 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0);
          var other$11 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$22.c * up$4), (v$22.d * up$4), (v$22.b * up$4));
          var pos$6 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$23.c + other$11.c), (v$23.d + other$11.d), (v$23.b + other$11.b));
          var uv$11 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0$1 + 0.0) / total$1), 0.0);
          var $x_59 = f$1(pos$6, uv$11, x0$36, 0.0);
          var up$5 = (0.5 * (-w$2.aD));
          var v$24 = w$2.aC;
          var scalar$5 = (0.0 - (0.5 * w$2.E));
          var other$12 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((right$1.c * scalar$5), (right$1.d * scalar$5), (right$1.b * scalar$5));
          var v$26 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$24.c + other$12.c), (v$24.d + other$12.d), (v$24.b + other$12.b));
          var v$25 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0);
          var other$13 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$25.c * up$5), (v$25.d * up$5), (v$25.b * up$5));
          var pos$7 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$26.c + other$13.c), (v$26.d + other$13.d), (v$26.b + other$13.b));
          var uv$12 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0$1 + 0.0) / total$1), 1.0);
          var $x_58 = f$1(pos$7, uv$12, x0$36, 0.0);
          var fromLeft$4 = w$2.E;
          var up$6 = (0.5 * (-w$2.aD));
          var v$27 = w$2.aC;
          var scalar$6 = (fromLeft$4 - (0.5 * w$2.E));
          var other$14 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((right$1.c * scalar$6), (right$1.d * scalar$6), (right$1.b * scalar$6));
          var v$29 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$27.c + other$14.c), (v$27.d + other$14.d), (v$27.b + other$14.b));
          var v$28 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0);
          var other$15 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$28.c * up$6), (v$28.d * up$6), (v$28.b * up$6));
          var pos$8 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$29.c + other$15.c), (v$29.d + other$15.d), (v$29.b + other$15.b));
          var uv$13 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0$1 + fromLeft$4) / total$1), 1.0);
          var $x_57 = f$1(pos$8, uv$13, x0$36, fromLeft$4);
          var fromLeft$5 = w$2.E;
          var up$7 = (0.5 * w$2.aD);
          var v$30 = w$2.aC;
          var scalar$7 = (fromLeft$5 - (0.5 * w$2.E));
          var other$16 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((right$1.c * scalar$7), (right$1.d * scalar$7), (right$1.b * scalar$7));
          var v$32 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$30.c + other$16.c), (v$30.d + other$16.d), (v$30.b + other$16.b));
          var v$31 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0);
          var other$17 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$31.c * up$7), (v$31.d * up$7), (v$31.b * up$7));
          var pos$9 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$32.c + other$17.c), (v$32.d + other$17.d), (v$32.b + other$17.b));
          var uv$14 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((u0$1 + fromLeft$5) / total$1), 0.0);
          quads$1.push($x_60.bk($x_59, $x_58, $x_57, f$1(pos$9, uv$14, x0$36, fromLeft$5)));
          elem$1 = (elem$1 + w$2.E);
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
              var painting = $p_Lsketches_rooms_columns_Columns$package$__paintBay$1__Lsketches_rooms_columns_PillarColorStrategy__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_painter_Shade__Lsketchlib_utils_room_Wall__T3(this, pillarColors, p$5, paintShade, face.ar);
              var Bindable_this$1 = p$5.cU($p_Lsketches_rooms_columns_Columns$package$__wallForm$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$5, [quads$1[x0$37]]), bayShade, "none", (void 0));
              var e1$proxy4 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
              var e2$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("eye", eyePos);
              var e3$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("paintRect", painting.bp);
              var e4$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("frameRect", painting.bD);
              $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$1, 2, e1$proxy4.o);
              $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$1, 1, e2$proxy3.o);
              var \u03b4scrutinee414 = e3$proxy1.o;
              var existing = (((Bindable_this$1.cb.length | 0) > 3) ? Bindable_this$1.cb[3] : null);
              var device$proxy2 = Bindable_this$1.fj.l;
              if ((existing !== null)) {
                var a$3 = existing.t;
                a$3[0] = \u03b4scrutinee414.aY;
                a$3[1] = \u03b4scrutinee414.aO;
                a$3[2] = \u03b4scrutinee414.aP;
                a$3[3] = \u03b4scrutinee414.aN;
                existing.v();
                var $x_62 = existing;
              } else {
                var b$21 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(device$proxy2, 4);
                var a$4 = b$21.t;
                a$4[0] = \u03b4scrutinee414.aY;
                a$4[1] = \u03b4scrutinee414.aO;
                a$4[2] = \u03b4scrutinee414.aP;
                a$4[3] = \u03b4scrutinee414.aN;
                b$21.v();
                var $x_62 = b$21;
              }
              $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$1, 3, $x_62);
              var \u03b4scrutinee428 = e4$proxy1.o;
              var existing$2 = (((Bindable_this$1.cb.length | 0) > 4) ? Bindable_this$1.cb[4] : null);
              var device$proxy3 = Bindable_this$1.fj.l;
              if ((existing$2 !== null)) {
                var a$5 = existing$2.t;
                a$5[0] = \u03b4scrutinee428.aY;
                a$5[1] = \u03b4scrutinee428.aO;
                a$5[2] = \u03b4scrutinee428.aP;
                a$5[3] = \u03b4scrutinee428.aN;
                existing$2.v();
                var $x_63 = existing$2;
              } else {
                var b$2$1 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(device$proxy3, 4);
                var a$6 = b$2$1.t;
                a$6[0] = \u03b4scrutinee428.aY;
                a$6[1] = \u03b4scrutinee428.aO;
                a$6[2] = \u03b4scrutinee428.aP;
                a$6[3] = \u03b4scrutinee428.aN;
                b$2$1.v();
                var $x_63 = b$2$1;
              }
              $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$1, 4, $x_63);
              var e1$proxy5 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", tex$8);
              var e2$proxy4 = new $c_Ltrivalibs_graphics_painter_BindPair("paint", painting.aG);
              $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$1, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e1$proxy5.o, 0, (-1), false));
              $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$1, 1, new $c_Ltrivalibs_graphics_painter_PanelBinding(e2$proxy4.o, 0, (-1), false));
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
          var Bindable_this$2 = p$5.cU($p_Lsketches_rooms_columns_Columns$package$__wallForm$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$5, plainQuads), wallShade, "none", (void 0));
          var e1$proxy6 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
          var e2$proxy5 = new $c_Ltrivalibs_graphics_painter_BindPair("eye", eyePos);
          var e3$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", tex$8);
          $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$2, 2, e1$proxy6.o);
          $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$2, 1, e2$proxy5.o);
          $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$2, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e3$proxy2.o, 0, (-1), false));
          aboveGround.push(Bindable_this$2);
        }
        if ((i$31 === scala$collection$immutable$Range$$lastElement)) {
          break;
        }
        i$31 = ((1 + i$31) | 0);
      }
    }
    var clearColor$4 = new $c_Ltrivalibs_graphics_math_cpu_Vec4(0.9, 0.9, 0.9, 0.0);
    var mirror$1 = $m_Ltrivalibs_graphics_geometry_Plane$().jz;
    var mirror = $m_Lsketchlib_utils_mirror_GaussianMirrorReflection$().n3(p$5, cam, aboveGround, "vp", $m_Lsketches_rooms_columns_Columns$package$().d1, mirror$1, 7.0, 3.0, 0.0, 0.6, 0.5, 3.0, clearColor$4);
    var sceneShapes = [];
    var len$19 = (aboveGround.length | 0);
    var i$35 = 0;
    while ((i$35 < len$19)) {
      var x0$38 = aboveGround[i$35];
      (sceneShapes.push(x0$38) | 0);
      i$35 = ((1 + i$35) | 0);
    }
    var floorW = ((+bounds.aT) - (+bounds.az));
    var floorD = ((+bounds.aU) - (+bounds.aH));
    var p$proxy12 = ((floorW * $m_Lsketches_rooms_columns_Columns$package$().cs) / $m_Lsketches_rooms_columns_Columns$package$().cw);
    var piecesX = $doubleToInt((+Math.ceil(p$proxy12)));
    var p$proxy13 = ((floorD * $m_Lsketches_rooms_columns_Columns$package$().cs) / $m_Lsketches_rooms_columns_Columns$package$().cw);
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
            var _1 = ((+bounds.az) + ((floorW * x0$39) / piecesX));
            var _2 = ((+bounds.aH) + ((floorD * x0$40) / piecesZ));
            var _3 = ((+bounds.az) + ((floorW * ((1 + x0$39) | 0)) / piecesX));
            var _4 = ((+bounds.aH) + ((floorD * ((1 + x0$40) | 0)) / piecesZ));
            var this$745 = $m_Lsketchlib_utils_room_Surfaces$package$();
            var x0$41 = (_1 - 0.0);
            var x1$18 = (_3 + 0.0);
            var z0 = (_2 - 0.0);
            var z1$1 = (_4 + 0.0);
            var w$3 = (x1$18 - x0$41);
            var d$1 = (z1$1 - z0);
            var pieceForm = $p_Lsketches_rooms_columns_Columns$package$__form$1__Ltrivalibs_graphics_painter_Painter__sjs_js_Array__Ltrivalibs_graphics_painter_Form(this, p$5, [$m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bk($p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$745, 0.0, x0$41, w$3, z1$1, d$1, x0$41, z1$1), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$745, 0.0, x0$41, w$3, z1$1, d$1, x0$41, z0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$745, 0.0, x0$41, w$3, z1$1, d$1, x1$18, z0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this$745, 0.0, x0$41, w$3, z1$1, d$1, x1$18, z1$1))]);
            var size$1 = $m_Lsketches_rooms_columns_Columns$package$().fL((floorW / piecesX), (floorD / piecesZ), $m_Lsketches_rooms_columns_Columns$package$().cs);
            var tex$9 = $p_Lsketches_rooms_columns_Columns$package$__bakeAmbience$1__T4__Lsketchlib_utils_bake_TextureBaker__T__Ltrivalibs_graphics_painter_Form__I__I__Ltrivalibs_graphics_painter_Panel(this, ambienceClear, ambienceBaker, ((("floor " + x0$39) + ",") + x0$40), pieceForm, (size$1.R() | 0), (size$1.U() | 0));
            var Bindable_this$3 = p$5.cU(pieceForm, floorShade, "front", (void 0));
            var e1$proxy7 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
            var e2$proxy6 = new $c_Ltrivalibs_graphics_painter_BindPair("tileSamp", tileSampler);
            var e3$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", tex$9);
            var e4$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("slabTex", slabTex);
            var e5$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("reflTex", mirror.jm);
            var e6$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("res", canvasRes);
            $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$3, 1, e1$proxy7.o);
            $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$3, 2, e2$proxy6.o);
            $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$3, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e3$proxy3.o, 0, (-1), false));
            $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$3, 1, new $c_Ltrivalibs_graphics_painter_PanelBinding(e4$proxy2.o, 0, (-1), false));
            $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$3, 2, new $c_Ltrivalibs_graphics_painter_PanelBinding(e5$proxy1.o, 0, (-1), false));
            $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$3, 3, e6$proxy1.o);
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
    var sceneVp = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(p$5.l, 16);
    var clearColor$5 = $m_Ltrivalibs_graphics_math_cpu_Vec4$().hx().g(new $c_T4(0.9, 0.95, 0.99, 1.0));
    var Panel_this = p$5.ck((void 0), (void 0), clearColor$5, true, true, (void 0), (void 0), "rgba16float", (void 0), (void 0), sceneShapes, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
    var e1$proxy8 = new $c_Ltrivalibs_graphics_painter_BindPair("vp", sceneVp);
    var \u03b4scrutinee568 = e1$proxy8.o;
    var dict$proxy1 = Panel_this.e9;
    dict$proxy1.vp = \u03b4scrutinee568;
    var bloom = $m_Lsketchlib_utils_bloom_Bloom$().n2(p$5, Panel_this, $m_Lsketches_rooms_columns_Columns$package$().it, 1.0, 3.0, 5, 0.9, 1.5);
    var input = $m_Ltrivalibs_utils_events_interactive\uff3fcanvas$package$().oc(p$5.nl(), true, 400.0, 5.0, true, (void 0), 90.0, 50.0);
    var controller = new $c_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController(cam, input, 2.0, $m_Lsketches_rooms_columns_Columns$package$().j0);
    p$5.oB(new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((v1$2, v2$2) => {
      var w$4 = (+v1$2);
      var h = (+v2$2);
      var aspect$2 = (w$4 / h);
      var fov$1 = cam.bw;
      var near$1 = cam.dn;
      var far$1 = cam.dm;
      var rotH$2 = cam.aE;
      var rotV$2 = cam.bx;
      var pos$2$1 = cam.Q;
      cam.hI(fov$1, aspect$2, near$1, far$1, rotH$2, rotV$2, pos$2$1);
      var value$proxy65 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(w$4, h);
      var a$7 = canvasRes.t;
      a$7[0] = value$proxy65.h;
      a$7[1] = value$proxy65.f;
      canvasRes.v();
      mirror.p9(w$4, h);
    })));
    $m_Ltrivalibs_utils_animation_animate$package$().mU(((p$17) => ((arg1$2) => {
      var tpf = (+arg1$2);
      input.cV(tpf);
      controller.cV(tpf);
      cam.Q = $m_Lsketchlib_utils_room_Confine$package$().nq(floorBnd, cam.Q, $m_Lsketches_rooms_columns_Columns$package$().g3, ($m_Ltrivalibs_dev_dev$package$().lM() ? cam.Q.d : $m_Lsketches_rooms_columns_Columns$package$().eN));
      var vp = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), cam.fk, $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$(), cam.mt());
      var a$8 = sceneVp.t;
      a$8[0] = vp.bO;
      a$8[1] = vp.bP;
      a$8[2] = vp.bQ;
      a$8[3] = vp.bR;
      a$8[4] = vp.bS;
      a$8[5] = vp.bT;
      a$8[6] = vp.bU;
      a$8[7] = vp.bV;
      a$8[8] = vp.bW;
      a$8[9] = vp.bX;
      a$8[10] = vp.bY;
      a$8[11] = vp.bZ;
      a$8[12] = vp.c0;
      a$8[13] = vp.c1;
      a$8[14] = vp.c2;
      a$8[15] = vp.c3;
      sceneVp.v();
      var value$proxy66 = cam.Q;
      var a$9 = eyePos.t;
      a$9[0] = value$proxy66.c;
      a$9[1] = value$proxy66.d;
      a$9[2] = value$proxy66.b;
      eyePos.v();
      mirror.oF(vp);
      $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(p$17, Panel_this);
      bloom.oG();
      p$17.pl(bloom.jg);
    }))(p$5));
  })));
});
var $d_Lsketches_rooms_columns_Columns$package$ = new $TypeData().i($c_Lsketches_rooms_columns_Columns$package$, "sketches.rooms.columns.Columns$package$", ({
  bS: 1
}));
var $n_Lsketches_rooms_columns_Columns$package$;
function $m_Lsketches_rooms_columns_Columns$package$() {
  if ((!$n_Lsketches_rooms_columns_Columns$package$)) {
    $n_Lsketches_rooms_columns_Columns$package$ = new $c_Lsketches_rooms_columns_Columns$package$();
  }
  return $n_Lsketches_rooms_columns_Columns$package$;
}
/** @constructor */
function $c_Lsketches_rooms_columns_PaintedQuad(quad, hsl) {
  this.dI = null;
  this.eQ = null;
  this.dI = quad;
  this.eQ = hsl;
}
$p = $c_Lsketches_rooms_columns_PaintedQuad.prototype = new $h_O();
$p.constructor = $c_Lsketches_rooms_columns_PaintedQuad;
/** @constructor */
function $h_Lsketches_rooms_columns_PaintedQuad() {
}
$h_Lsketches_rooms_columns_PaintedQuad.prototype = $p;
var $d_Lsketches_rooms_columns_PaintedQuad = new $TypeData().i($c_Lsketches_rooms_columns_PaintedQuad, "sketches.rooms.columns.PaintedQuad", ({
  bU: 1
}));
function $p_Lsketches_rooms_columns_PillarPainting__randomOffset__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, scale) {
  var v = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((2.0 * $m_Ltrivalibs_utils_random_random$package$().eC()) - 1.0), ((2.0 * $m_Ltrivalibs_utils_random_random$package$().eC()) - 1.0));
  var scalar = (scale * $thiz.eT);
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2((v.h * scalar), (v.f * scalar));
}
function $p_Lsketches_rooms_columns_PillarPainting__segmentSpan__T2($thiz) {
  var segmentWidth = ($thiz.eT * (1.0 + ($m_Ltrivalibs_utils_random_random$package$().dy() * $m_Lsketches_rooms_columns_Pillars$package$().gb)));
  var center = ($thiz.eT * (0.5 + ($m_Ltrivalibs_utils_random_random$package$().dy() * $m_Lsketches_rooms_columns_Pillars$package$().ga)));
  return $ct_T2__O__O__(new $c_T2(), (center - (0.5 * segmentWidth)), (center + (0.5 * segmentWidth)));
}
function $p_Lsketches_rooms_columns_PillarPainting__referenceBlock__T2__D__D__sjs_js_Array($thiz, span, bottom, segment) {
  var gap = ($m_Lsketches_rooms_columns_Pillars$package$().j9 * $thiz.j4);
  var top = ((bottom + segment) - gap);
  var low = (bottom + gap);
  return $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bk($p_Lsketches_rooms_columns_PillarPainting__corner$1__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, (+span.R()), top), $p_Lsketches_rooms_columns_PillarPainting__corner$1__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, (+span.R()), low), $p_Lsketches_rooms_columns_PillarPainting__corner$1__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, (+span.U()), low), $p_Lsketches_rooms_columns_PillarPainting__corner$1__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, (+span.U()), top));
}
function $p_Lsketches_rooms_columns_PillarPainting__instanceOf__sjs_js_Array__sjs_js_Array($thiz, reference) {
  var shift = $p_Lsketches_rooms_columns_PillarPainting__randomOffset__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, $m_Lsketches_rooms_columns_Pillars$package$().g7);
  return $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bk($p_Lsketches_rooms_columns_PillarPainting__corner$2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2($thiz, shift, $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().hO(reference)), $p_Lsketches_rooms_columns_PillarPainting__corner$2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2($thiz, shift, $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().hj(reference)), $p_Lsketches_rooms_columns_PillarPainting__corner$2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2($thiz, shift, $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().hk(reference)), $p_Lsketches_rooms_columns_PillarPainting__corner$2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2($thiz, shift, $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().hR(reference)));
}
function $p_Lsketches_rooms_columns_PillarPainting__variedColor__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3($thiz, hsv) {
  var x = (hsv.c + ($m_Ltrivalibs_utils_random_random$package$().dy() * $m_Lsketches_rooms_columns_Pillars$package$().j5));
  var p$proxy5 = (hsv.d + ($m_Ltrivalibs_utils_random_random$package$().dy() * $m_Lsketches_rooms_columns_Pillars$package$().j8));
  var y = ((p$proxy5 < 0.0) ? 0.0 : ((p$proxy5 > 1.0) ? 1.0 : p$proxy5));
  var p$proxy6 = (hsv.b + ($m_Ltrivalibs_utils_random_random$package$().dy() * $m_Lsketches_rooms_columns_Pillars$package$().ja));
  return new $c_Ltrivalibs_graphics_math_cpu_Vec3(x, y, ((p$proxy6 < 0.0) ? 0.0 : ((p$proxy6 > 1.0) ? 1.0 : p$proxy6)));
}
function $p_Lsketches_rooms_columns_PillarPainting__corner$1__D__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, x, y) {
  var v = new $c_Ltrivalibs_graphics_math_cpu_Vec2(x, y);
  var other = $p_Lsketches_rooms_columns_PillarPainting__randomOffset__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, $m_Lsketches_rooms_columns_Pillars$package$().gc);
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2((v.h + other.h), (v.f + other.f));
}
function $p_Lsketches_rooms_columns_PillarPainting__corner$2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec2($thiz, shift$1, c) {
  var v = new $c_Ltrivalibs_graphics_math_cpu_Vec2((c.h + shift$1.h), (c.f + shift$1.f));
  var other = $p_Lsketches_rooms_columns_PillarPainting__randomOffset__D__Ltrivalibs_graphics_math_cpu_Vec2($thiz, $m_Lsketches_rooms_columns_Pillars$package$().g8);
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2((v.h + other.h), (v.f + other.f));
}
/** @constructor */
function $c_Lsketches_rooms_columns_PillarPainting(width, height, colors) {
  this.eT = 0.0;
  this.j4 = 0.0;
  this.dJ = null;
  this.eS = null;
  this.eR = 0.0;
  this.eT = width;
  this.j4 = height;
  this.dJ = [];
  var remaining = height;
  while ((remaining > (height * $m_Lsketches_rooms_columns_Pillars$package$().g9))) {
    var segment = ($m_Ltrivalibs_utils_random_random$package$().hF($m_Lsketches_rooms_columns_Pillars$package$().j6, $m_Lsketches_rooms_columns_Pillars$package$().g9) * remaining);
    this.dJ.push(segment);
    remaining = (remaining - segment);
  }
  this.dJ.push(remaining);
  $m_Ltrivalibs_utils_random_random$package$().mi(this.dJ);
  this.eS = [];
  this.eR = 0.0;
  var array = this.dJ;
  var len = (array.length | 0);
  var i = 0;
  while ((i < len)) {
    var x0 = array[i];
    var segment$1 = (+x0);
    var pairColor = $m_Ltrivalibs_utils_random_random$package$().m7(colors);
    var reference = $p_Lsketches_rooms_columns_PillarPainting__referenceBlock__T2__D__D__sjs_js_Array(this, $p_Lsketches_rooms_columns_PillarPainting__segmentSpan__T2(this), this.eR, segment$1);
    var i$1 = 0;
    while (true) {
      (this.eS.push(new $c_Lsketches_rooms_columns_PaintedQuad($p_Lsketches_rooms_columns_PillarPainting__instanceOf__sjs_js_Array__sjs_js_Array(this, reference), $p_Lsketches_rooms_columns_PillarPainting__variedColor__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3(this, pairColor))) | 0);
      if ((i$1 === 1)) {
        break;
      }
      i$1 = ((1 + i$1) | 0);
    }
    this.eR = (this.eR + segment$1);
    i = ((1 + i) | 0);
  }
  this.eS.sort(((a$2, b$2) => ((a$2.eQ.b < b$2.eQ.b) ? (-1) : 1)));
}
$p = $c_Lsketches_rooms_columns_PillarPainting.prototype = new $h_O();
$p.constructor = $c_Lsketches_rooms_columns_PillarPainting;
/** @constructor */
function $h_Lsketches_rooms_columns_PillarPainting() {
}
$h_Lsketches_rooms_columns_PillarPainting.prototype = $p;
var $d_Lsketches_rooms_columns_PillarPainting = new $TypeData().i($c_Lsketches_rooms_columns_PillarPainting, "sketches.rooms.columns.PillarPainting", ({
  bW: 1
}));
/** @constructor */
function $c_Lsketches_rooms_columns_Pillars$package$() {
  this.eU = 0;
  this.j6 = 0.0;
  this.g9 = 0.0;
  this.j9 = 0.0;
  this.gb = 0.0;
  this.ga = 0.0;
  this.gc = 0.0;
  this.g7 = 0.0;
  this.g8 = 0.0;
  this.j5 = 0.0;
  this.j8 = 0.0;
  this.ja = 0.0;
  this.j7 = 0.0;
  $n_Lsketches_rooms_columns_Pillars$package$ = this;
  this.eU = 6;
  this.j6 = 0.1;
  this.g9 = 0.45;
  this.j9 = 0.004;
  this.gb = 0.06;
  this.ga = 0.06;
  this.gc = 0.015;
  this.g7 = 0.022;
  this.g8 = 0.015;
  this.j5 = 0.015;
  this.j8 = 0.21;
  this.ja = 0.28;
  this.j7 = (2.0 * (((($m_Lsketches_rooms_columns_Pillars$package$().gc + $m_Lsketches_rooms_columns_Pillars$package$().g7) + $m_Lsketches_rooms_columns_Pillars$package$().g8) + $m_Lsketches_rooms_columns_Pillars$package$().ga) + (0.5 * $m_Lsketches_rooms_columns_Pillars$package$().gb)));
}
$p = $c_Lsketches_rooms_columns_Pillars$package$.prototype = new $h_O();
$p.constructor = $c_Lsketches_rooms_columns_Pillars$package$;
/** @constructor */
function $h_Lsketches_rooms_columns_Pillars$package$() {
}
$h_Lsketches_rooms_columns_Pillars$package$.prototype = $p;
$p.oL = (function(from, count) {
  var shuffled = $m_Ltrivalibs_utils_random_random$package$().mj(from);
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
  bX: 1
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
  this.jb = 0.0;
  this.gd = null;
  this.jb = ($m_Ltrivalibs_utils_random_random$package$().eC() * (1.0 / $m_Lsketches_rooms_columns_Pillars$package$().eU));
  this.gd = [];
  var end = $m_Lsketches_rooms_columns_Pillars$package$().eU;
  var isEmpty = (end <= 0);
  var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
  if ((!isEmpty)) {
    var i = 0;
    while (true) {
      var x0 = i;
      var n = (x0 + this.jb);
      var i$1 = 0;
      while (true) {
        var x0$1 = i$1;
        var $x_3 = this.gd;
        var x = ((n / $m_Lsketches_rooms_columns_Pillars$package$().eU) + (0.1 * $m_Ltrivalibs_utils_random_random$package$().dy()));
        var p$proxy1 = ((0.8 * $m_Ltrivalibs_utils_random_random$package$().fF()) + 0.45);
        if ((x0$1 === 0)) {
          var $x_2 = ((0.35 * $m_Ltrivalibs_utils_random_random$package$().fF()) + 0.08);
        } else {
          var p$proxy2 = ((0.16 * $m_Ltrivalibs_utils_random_random$package$().fF()) + 0.47);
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
  bY: 1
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
$p.o2 = (function(patch, darken, patchiness) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cT($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(darken), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A(patch, patchiness));
});
$p.lW = (function(dist, creep, patch, width, darken, creepAmount, patchiness) {
  var buildup = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().nL($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().fq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().pG($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fB($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bj(dist, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A(creep, creepAmount)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0))), (width / 3.0)));
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cT($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0), $m_Lsketchlib_shaders_room_Grime$package$().o2(patch, darken, patchiness), buildup);
});
var $d_Lsketchlib_shaders_room_Grime$package$ = new $TypeData().i($c_Lsketchlib_shaders_room_Grime$package$, "sketchlib.shaders.room.Grime$package$", ({
  bZ: 1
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
$p.hf = (function(baker, form, width, height, transform, format, mips, clearColor) {
  var Painter_this = baker.dK;
  var value$proxy8 = ((transform === (void 0)) ? new $c_Ltrivalibs_graphics_math_cpu_Mat4(1.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0) : transform);
  var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(Painter_this.l, 16);
  var a = b.t;
  a[0] = value$proxy8.bO;
  a[1] = value$proxy8.bP;
  a[2] = value$proxy8.bQ;
  a[3] = value$proxy8.bR;
  a[4] = value$proxy8.bS;
  a[5] = value$proxy8.bT;
  a[6] = value$proxy8.bU;
  a[7] = value$proxy8.bV;
  a[8] = value$proxy8.bW;
  a[9] = value$proxy8.bX;
  a[10] = value$proxy8.bY;
  a[11] = value$proxy8.bZ;
  a[12] = value$proxy8.c0;
  a[13] = value$proxy8.c1;
  a[14] = value$proxy8.c2;
  a[15] = value$proxy8.c3;
  b.v();
  var Bindable_this = baker.dK.cU(form, baker.jc, "none", (void 0));
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_BindPair("model", b).o);
  var format$1 = ((format === (void 0)) ? "rgba8unorm" : format);
  var panel = baker.dK.ck(width, height, clearColor, (void 0), (void 0), (void 0), mips, format$1, (void 0), Bindable_this, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(baker.dK, panel);
  return panel;
});
var $d_Lsketchlib_utils_bake_Bake$package$ = new $TypeData().i($c_Lsketchlib_utils_bake_Bake$package$, "sketchlib.utils.bake.Bake$package$", ({
  c0: 1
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
  this.dK = null;
  this.jc = null;
  this.dK = painter;
  this.jc = shade;
}
$p = $c_Lsketchlib_utils_bake_TextureBaker.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_bake_TextureBaker;
/** @constructor */
function $h_Lsketchlib_utils_bake_TextureBaker() {
}
$h_Lsketchlib_utils_bake_TextureBaker.prototype = $p;
var $d_Lsketchlib_utils_bake_TextureBaker = new $TypeData().i($c_Lsketchlib_utils_bake_TextureBaker, "sketchlib.utils.bake.TextureBaker", ({
  c1: 1
}));
function $p_Lsketchlib_utils_bake_TextureBaker$__buildVert__Ltrivalibs_graphics_shader_dsl_Program__V($thiz, program) {
  var ctx = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg;
  try {
    var uv = ctx.H.i("uv");
    var AssignTarget_this = ctx.F.s("worldPos");
    var value$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cW($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().cm($thiz.ge, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ci(), $m_Ltrivalibs_graphics_math_gpu_vec4$().I(ctx.H.i("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$()));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x0 = (((("  " + AssignTarget_this.p) + " = ") + value$proxy1.a) + ";");
    var AssignTarget_this$2 = ctx.F.s("normal");
    var value$proxy3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().hE($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cW($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().cm($thiz.ge, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ci(), $m_Ltrivalibs_graphics_math_gpu_vec4$().I(ctx.H.i("normal"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$())), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$());
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x1 = (((("  " + AssignTarget_this$2.p) + " = ") + value$proxy3.a) + ";");
    var AssignTarget_this$3 = ctx.F.s("uv");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var x2 = (((("  " + AssignTarget_this$3.p) + " = ") + uv.a) + ";");
    var AssignTarget_this$4 = ctx.F.cg;
    var $x_5 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
    var $x_4 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$();
    var $x_3 = $m_Ltrivalibs_graphics_math_gpu_vec2$();
    var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().N(uv);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var e$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(uv);
    var value$proxy6 = $x_5.Z($x_4.lP($x_3.I($x_2, $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae().a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(1.0)) + " - ") + e$proxy1.a) + ")"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$()), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0));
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
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev;
  }
  program.a4 = $x_1;
  var array$1 = reg.G;
  var len = (array$1.length | 0);
  var i$1 = 0;
  while ((i$1 < len)) {
    $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
    i$1 = ((1 + i$1) | 0);
  }
}
/** @constructor */
function $c_Lsketchlib_utils_bake_TextureBaker$() {
  this.ge = null;
  $n_Lsketchlib_utils_bake_TextureBaker$ = this;
  this.ge = ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "model"));
}
$p = $c_Lsketchlib_utils_bake_TextureBaker$.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_bake_TextureBaker$;
/** @constructor */
function $h_Lsketchlib_utils_bake_TextureBaker$() {
}
$h_Lsketchlib_utils_bake_TextureBaker$.prototype = $p;
var $d_Lsketchlib_utils_bake_TextureBaker$ = new $TypeData().i($c_Lsketchlib_utils_bake_TextureBaker$, "sketchlib.utils.bake.TextureBaker$", ({
  c2: 1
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
$p.n2 = (function(p, scene, intensity, threshold, blurRadius, mipLevels, toneKnee, toneWhite) {
  if ((mipLevels < 2)) {
    var message$proxy1 = (("bloom mipLevels must be >= 2 (got " + mipLevels) + ")");
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy1)).y;
  }
  var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(p.l, 1);
  var a = b.t;
  a[0] = blurRadius;
  b.v();
  var b$2 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(p.l, 1);
  var a$1 = b$2.t;
  a$1[0] = intensity;
  b$2.v();
  var sampler = $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler(p);
  var program = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg;
  try {
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var color = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("color");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var brightness = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("brightness");
    var x0 = color.q($m_Ltrivalibs_graphics_math_gpu_expr$package$().fA($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "scene"), $m_Ltrivalibs_graphics_math_gpu_ivec2$().ch($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cl(ctx.dq))));
    var x1 = brightness.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bj($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bj($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().N(color), 0.2126), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().w(color), 0.7152)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cX(color), 0.0722)));
    var AssignTarget_this = ctx.a3.s("color");
    var value$proxy1 = $m_Ltrivalibs_graphics_math_gpu_expr$package$().pe($m_Ltrivalibs_graphics_math_gpu_vec4$().lF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0)), color, $m_Ltrivalibs_graphics_math_gpu_expr$package$().nS(brightness, ctx.r.i("threshold")));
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
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev;
  }
  program.aj = $x_1;
  var array$1 = reg.G;
  var len = (array$1.length | 0);
  var i$1 = 0;
  while ((i$1 < len)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
    i$1 = ((1 + i$1) | 0);
  }
  var b$1 = program.aj;
  var helperFns$proxy1 = program.a5();
  var attribs = $m_Ltrivalibs_graphics_shader_SchemaFields$().cd;
  var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().cf;
  var varyings = $m_Ltrivalibs_graphics_shader_SchemaFields$().ce;
  var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
  var f$proxy1 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy1.e("threshold", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  var f$proxy2 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy2.e("scene", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  var thresholdShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p, attribs, vertBuiltinIn, varyings, fragOut, f$proxy1, f$proxy2, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$1, helperFns$proxy1, true);
  var program$2 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx$1 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg$1 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev$1 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$1;
  try {
    var AssignTarget_this$1 = ctx$1.a3.s("color");
    var value$proxy3 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$().ng($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex"), ctx$1.r.i("samp"), ctx$1.u.i("uv"), ctx$1.r.i("blurRadius"), null);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var $x_2 = (((("  " + AssignTarget_this$1.p) + " = ") + value$proxy3.a) + ";");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$1;
  }
  program$2.aj = $x_2;
  var array$2 = reg$1.G;
  var len$1 = (array$2.length | 0);
  var i$2 = 0;
  while ((i$2 < len$1)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$2, array$2[i$2]);
    i$2 = ((1 + i$2) | 0);
  }
  var b$3 = program$2.aj;
  var helperFns$proxy2 = program$2.a5();
  var attribs$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cd;
  var vertBuiltinIn$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cf;
  var varyings$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().ce;
  var fragOut$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
  var f$proxy3 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy3.e("blurRadius", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.e("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
  var f$proxy4 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy4.e("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  var downsampleShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p, attribs$1, vertBuiltinIn$1, varyings$1, fragOut$1, f$proxy3, f$proxy4, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$3, helperFns$proxy2, true);
  var program$3 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx$2 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg$2 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev$2 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$2;
  try {
    var AssignTarget_this$2 = ctx$2.a3.s("color");
    var value$proxy5 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$().pz($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex"), ctx$2.r.i("samp"), ctx$2.u.i("uv"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A(ctx$2.r.i("blurRadius"), 0.5), null);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var $x_3 = (((("  " + AssignTarget_this$2.p) + " = ") + value$proxy5.a) + ";");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$2;
  }
  program$3.aj = $x_3;
  var array$3 = reg$2.G;
  var len$2 = (array$3.length | 0);
  var i$3 = 0;
  while ((i$3 < len$2)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$3, array$3[i$3]);
    i$3 = ((1 + i$3) | 0);
  }
  var b$4 = program$3.aj;
  var helperFns$proxy3 = program$3.a5();
  var attribs$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cd;
  var vertBuiltinIn$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cf;
  var varyings$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().ce;
  var fragOut$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
  var f$proxy5 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy5.e("blurRadius", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy5.e("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
  var f$proxy6 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy6.e("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  var upsampleShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p, attribs$2, vertBuiltinIn$2, varyings$2, fragOut$2, f$proxy5, f$proxy6, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$4, helperFns$proxy3, true);
  var layers = [];
  var Bindable_this = p.cS(thresholdShade, (void 0), (void 0), (void 0));
  var e1$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("scene", scene);
  var e2$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("threshold", threshold);
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e1$proxy1.o, 0, (-1), false));
  var \u03b4scrutinee48 = (+e2$proxy1.o);
  var existing = (((Bindable_this.aQ.length | 0) > 0) ? Bindable_this.aQ[0] : null);
  var device$proxy1 = Bindable_this.db.l;
  if ((existing !== null)) {
    var a$2 = existing.t;
    a$2[0] = \u03b4scrutinee48;
    existing.v();
    var $x_4 = existing;
  } else {
    var b$3$1 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(device$proxy1, 1);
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
    var Bindable_this$11 = p.cS(downsampleShade, (void 0), mipSource$1, mipTarget$1);
    var e1$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("blurRadius", b);
    var e2$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$11, 0, e1$proxy2.o);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$11, 1, e2$proxy2.o);
    layers.push(Bindable_this$11);
    di = ((1 + di) | 0);
  }
  var ui = ((mipLevels - 2) | 0);
  while ((ui >= 0)) {
    var Bindable_this$19 = p.cS(upsampleShade, $m_Ltrivalibs_graphics_painter_BlendState$().jK, ((1 + ui) | 0), ui);
    var e1$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("blurRadius", b);
    var e2$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$19, 0, e1$proxy3.o);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$19, 1, e2$proxy3.o);
    layers.push(Bindable_this$19);
    ui = ((ui - 1) | 0);
  }
  var bloomP = p.ck((void 0), (void 0), (void 0), (void 0), (void 0), mipLevels, (void 0), "rgba16float", (void 0), (void 0), (void 0), (void 0), layers, (void 0), (void 0), (void 0), (void 0), (void 0));
  var toneOn = (toneWhite > toneKnee);
  var toneLift = (toneOn ? (1.0 - toneKnee) : 0.0);
  var toneFalloff = (toneOn ? ((-1.0) / (toneWhite - toneKnee)) : (-1.0));
  var program$4 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx$3 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg$3 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev$3 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$3;
  try {
    var coord = $m_Ltrivalibs_graphics_math_gpu_ivec2$().ch($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cl(ctx$3.dq));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var c = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("c");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var low = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("low");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var over = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("over");
    var x0$4 = c.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cW($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$().mT($m_Ltrivalibs_graphics_math_gpu_expr$package$().fA($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "scene"), coord), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$().hC($m_Ltrivalibs_graphics_math_gpu_expr$package$().fA($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "bloom"), coord), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), ctx$3.r.i("intensity")))));
    var x1$1 = low.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().oq(c, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_vec3$().ch(ctx$3.r.i("knee"))));
    var x2$1 = over.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().fK(c, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), low));
    var AssignTarget_this$3 = ctx$3.a3.s("color");
    var value$proxy7 = $m_Ltrivalibs_graphics_math_gpu_vec4$().I($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().hd(low, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().aF($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().fK($m_Ltrivalibs_graphics_math_gpu_vec3$().mW(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().nK($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().aF(over, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), ctx$3.r.i("falloff")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$())), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), ctx$3.r.i("lift"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0));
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
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$3;
  }
  program$4.aj = $x_5;
  var array$5 = reg$3.G;
  var len$3 = (array$5.length | 0);
  var i$5 = 0;
  while ((i$5 < len$3)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$4, array$5[i$5]);
    i$5 = ((1 + i$5) | 0);
  }
  var b$5 = program$4.aj;
  var helperFns$proxy4 = program$4.a5();
  var attribs$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cd;
  var vertBuiltinIn$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cf;
  var varyings$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().ce;
  var fragOut$3 = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
  var f$proxy7 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy7.e("intensity", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy7.e("knee", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy7.e("lift", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy7.e("falloff", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  var f$proxy8 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy8.e("scene", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  f$proxy8.e("bloom", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  var compositeShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p, attribs$3, vertBuiltinIn$3, varyings$3, fragOut$3, f$proxy7, f$proxy8, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$5, helperFns$proxy4, true);
  var Bindable_this$27 = p.cS(compositeShade, (void 0), (void 0), (void 0));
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
  var existing$2 = (((Bindable_this$27.aQ.length | 0) > 1) ? Bindable_this$27.aQ[1] : null);
  var device$proxy2 = Bindable_this$27.db.l;
  if ((existing$2 !== null)) {
    var a$4 = existing$2.t;
    a$4[0] = \u03b4scrutinee149;
    existing$2.v();
    var $x_6 = existing$2;
  } else {
    var b$4$1 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(device$proxy2, 1);
    var a$5 = b$4$1.t;
    a$5[0] = \u03b4scrutinee149;
    b$4$1.v();
    var $x_6 = b$4$1;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$27, 1, $x_6);
  var \u03b4scrutinee162 = (+e5$proxy1.o);
  var existing$3 = (((Bindable_this$27.aQ.length | 0) > 2) ? Bindable_this$27.aQ[2] : null);
  var device$proxy3 = Bindable_this$27.db.l;
  if ((existing$3 !== null)) {
    var a$6 = existing$3.t;
    a$6[0] = \u03b4scrutinee162;
    existing$3.v();
    var $x_7 = existing$3;
  } else {
    var b$5$1 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(device$proxy3, 1);
    var a$7 = b$5$1.t;
    a$7[0] = \u03b4scrutinee162;
    b$5$1.v();
    var $x_7 = b$5$1;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$27, 2, $x_7);
  var \u03b4scrutinee177 = (+e6$proxy1.o);
  var existing$4 = (((Bindable_this$27.aQ.length | 0) > 3) ? Bindable_this$27.aQ[3] : null);
  var device$proxy4 = Bindable_this$27.db.l;
  if ((existing$4 !== null)) {
    var a$8 = existing$4.t;
    a$8[0] = \u03b4scrutinee177;
    existing$4.v();
    var $x_8 = existing$4;
  } else {
    var b$6 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(device$proxy4, 1);
    var a$9 = b$6.t;
    a$9[0] = \u03b4scrutinee177;
    b$6.v();
    var $x_8 = b$6;
  }
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$27, 3, $x_8);
  return new $c_Lsketchlib_utils_bloom_Bloom$$anon$1(bloomP, p.ck((void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), Bindable_this$27, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0)), p, b, b$2);
});
var $d_Lsketchlib_utils_bloom_Bloom$ = new $TypeData().i($c_Lsketchlib_utils_bloom_Bloom$, "sketchlib.utils.bloom.Bloom$", ({
  c4: 1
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
  var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg;
  try {
    var uv = ctx.u.i("uv");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var a = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("a");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var dist = new $c_Ltrivalibs_graphics_math_gpu_LetExpr("dist");
    var x0 = a.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cn($m_Ltrivalibs_graphics_math_gpu_expr$package$().mf($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex"), uv, ctx.r.i("samp"))));
    var x1 = dist.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bj($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().av($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().av($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().av(a, ctx.r.i("blurStrength")), ctx.r.i("visHeight")), ctx.r.i("passScale")), ctx.r.i("strengthOffset")));
    var AssignTarget_this = ctx.a3.s("color");
    var tex$proxy1 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex");
    var s$proxy1 = ctx.r.i("samp");
    var res$proxy1 = ctx.r.i("res");
    var dir$proxy1 = (vertical ? $m_Ltrivalibs_graphics_math_gpu_vec2$().I($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().av(dist, ctx.r.i("ratioVertical"))) : $m_Ltrivalibs_graphics_math_gpu_vec2$().I(dist, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0)));
    var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy1 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$().nZ();
    var s$proxy2 = WgslFn$_this.cQ(fn$proxy1, tex$proxy1, s$proxy1, uv, res$proxy1, dir$proxy1);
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
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev;
  }
  program.aj = $x_1;
  var array$1 = reg.G;
  var len = (array$1.length | 0);
  var i$1 = 0;
  while ((i$1 < len)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
    i$1 = ((1 + i$1) | 0);
  }
  var b = program.aj;
  var helperFns$proxy2 = program.a5();
  var attribs = $m_Ltrivalibs_graphics_shader_SchemaFields$().cd;
  var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().cf;
  var varyings = $m_Ltrivalibs_graphics_shader_SchemaFields$().ce;
  var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
  var f$proxy3 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy3.e("blurStrength", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.e("ratioVertical", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.e("strengthOffset", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.e("passScale", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.e("res", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 2);
  f$proxy3.e("visHeight", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
  f$proxy3.e("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
  var f$proxy4 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy4.e("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  return $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$1, attribs, vertBuiltinIn, varyings, fragOut, f$proxy3, f$proxy4, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b, helperFns$proxy2, true);
}
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurLayer$1__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_painter_GPUSampler__Ltrivalibs_graphics_painter_Shade__D__Ltrivalibs_graphics_painter_Layer($thiz, p$2, uBlurStrength$1, uRatioVertical$1, uStrengthOffset$1, uRes$1, uVisHeight$1, sampler$1, shade, passScale) {
  var Bindable_this = p$2.cS(shade, (void 0), (void 0), (void 0));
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
  var existing = (((Bindable_this.aQ.length | 0) > 3) ? Bindable_this.aQ[3] : null);
  var device$proxy1 = Bindable_this.db.l;
  if ((existing !== null)) {
    var a = existing.t;
    a[0] = \u03b4scrutinee105;
    existing.v();
    var $x_1 = existing;
  } else {
    var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(device$proxy1, 1);
    var a$1 = b.t;
    a$1[0] = \u03b4scrutinee105;
    b.v();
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
$p.n3 = (function(p, camera, shapes, vpName, alphaScale, mirror, blurStrength, blurRatioVertical, strengthOffset, scaleFactor, resolutionScale, overscan, clearColor) {
  if (((scaleFactor <= 0.0) || (scaleFactor >= 1.0))) {
    var message$proxy1 = (("GaussianMirrorReflection scaleFactor must be in (0, 1) " + ("(got " + scaleFactor)) + ")");
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy1)).y;
  }
  if ((resolutionScale <= 0.0)) {
    var message$proxy2 = (("GaussianMirrorReflection resolutionScale must be > 0 " + ("(got " + resolutionScale)) + ")");
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy2)).y;
  }
  if ((overscan < 0.0)) {
    var message$proxy3 = (("GaussianMirrorReflection overscan must be >= 0 (got " + overscan) + ")");
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy3)).y;
  }
  var p$proxy1 = (1.0 / (1.0 - (scaleFactor * scaleFactor)));
  var cascadeGain = (+Math.sqrt(p$proxy1));
  var sigmaPerDir = (1.64 * cascadeGain);
  var strengthScale = (0.01 / sigmaPerDir);
  var reflMat = mirror.p1();
  var pn = mirror.dW;
  var pd = mirror.dV;
  var uVp = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(p.l, 16);
  var uInvVp = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(p.l, 16);
  var value$proxy1 = (blurStrength * strengthScale);
  var b = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(p.l, 1);
  var a = b.t;
  a[0] = value$proxy1;
  b.v();
  var b$2 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(p.l, 1);
  var a$1 = b$2.t;
  a$1[0] = blurRatioVertical;
  b$2.v();
  var b$3 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(p.l, 1);
  var a$2 = b$3.t;
  a$2[0] = strengthOffset;
  b$3.v();
  var uRes = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(p.l, 2);
  var b$4 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(p.l, 1);
  var a$3 = b$4.t;
  a$3[0] = 0.0;
  b$4.v();
  var value$proxy2 = new $c_Ltrivalibs_graphics_math_cpu_Vec4(1.0, 1.0, 0.0, 0.0);
  var b$5 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().P(p.l, 4);
  var a$4 = b$5.t;
  a$4[0] = value$proxy2.aY;
  a$4[1] = value$proxy2.aO;
  a$4[2] = value$proxy2.aP;
  a$4[3] = value$proxy2.aN;
  b$5.v();
  var sampler = $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler(p);
  var mirrorPanel = p.ck((void 0), (void 0), clearColor, true, true, (void 0), (void 0), "rgba16float", (void 0), (void 0), shapes, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  var dict$proxy1 = mirrorPanel.e9;
  dict$proxy1[vpName] = uVp;
  var program = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg;
  try {
    var uv = ctx.u.i("uv");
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
    var x0 = d.q($m_Ltrivalibs_graphics_math_gpu_expr$package$().ny($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "depth"), $m_Ltrivalibs_graphics_math_gpu_ivec2$().ch($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cl(ctx.dq))));
    var $x_3 = $m_Ltrivalibs_graphics_math_gpu_vec3$();
    var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().by($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().N(uv), 2.0), 1.0);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var e$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(uv), 2.0);
    var x1 = ndc.q($x_3.Z($x_2, $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().ae().a7((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(1.0)) + " - ") + e$proxy1.a) + ")")), d));
    var x2 = worldH.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().cm(ctx.r.i("invVp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ci(), $m_Ltrivalibs_graphics_math_gpu_vec4$().I(ndc, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$()));
    var x3 = worldPos.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().nB($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cW(worldH), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$().cn(worldH)));
    var x4 = t.q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().hn($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().fq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().by($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().eu($m_Ltrivalibs_graphics_math_gpu_vec3$().Z($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(pn.c), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(pn.d), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(pn.b)), worldPos), pd), alphaScale)));
    var AssignTarget_this = ctx.a3.s("color");
    var value$proxy3 = $m_Ltrivalibs_graphics_math_gpu_vec4$().I($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cW($m_Ltrivalibs_graphics_math_gpu_expr$package$().fA($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "col"), $m_Ltrivalibs_graphics_math_gpu_ivec2$().ch($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cl(ctx.dq)))), t);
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
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev;
  }
  program.aj = $x_1;
  var array$1 = reg.G;
  var len = (array$1.length | 0);
  var i$1 = 0;
  while ((i$1 < len)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
    i$1 = ((1 + i$1) | 0);
  }
  var b$1 = program.aj;
  var helperFns$proxy1 = program.a5();
  var attribs = $m_Ltrivalibs_graphics_shader_SchemaFields$().cd;
  var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().cf;
  var varyings = $m_Ltrivalibs_graphics_shader_SchemaFields$().ce;
  var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
  var f$proxy1 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy1.e("invVp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 2);
  var f$proxy2 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy2.e("col", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  f$proxy2.e("depth", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$()), 2);
  var bakeShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p, attribs, vertBuiltinIn, varyings, fragOut, f$proxy1, f$proxy2, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$1, helperFns$proxy1, true);
  var blurShadeH = $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurShade$1__Ltrivalibs_graphics_painter_Painter__Z__Ltrivalibs_graphics_painter_Shade(this, p, false);
  var blurShadeV = $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurShade$1__Ltrivalibs_graphics_painter_Painter__Z__Ltrivalibs_graphics_painter_Shade(this, p, true);
  var Bindable_this = p.cS(bakeShade, (void 0), (void 0), (void 0));
  var e1$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("col", mirrorPanel);
  var e2$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("depth", new $c_Ltrivalibs_graphics_painter_PanelBinding(mirrorPanel, 0, (-1), true));
  var e3$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("invVp", uInvVp);
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e1$proxy1.o, 0, (-1), false));
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this, 1, e2$proxy1.o);
  $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, e3$proxy1.o);
  var pairCache = [];
  var cachedScale = new $c_sr_DoubleRef(1.0);
  var blurPanel = p.ck((void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), "rgba16float", (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  var program$2 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
  var ctx$1 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
  var reg$1 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev$1 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = reg$1;
  try {
    var AssignTarget_this$1 = ctx$1.a3.s("color");
    var value$proxy8 = $m_Ltrivalibs_graphics_math_gpu_expr$package$().mf($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "tex"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().hc($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().ou(ctx$1.u.i("uv"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().cl(ctx$1.r.i("crop"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().hV(ctx$1.r.i("crop"))), ctx$1.r.i("samp"));
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var $x_4 = (((("  " + AssignTarget_this$1.p) + " = ") + value$proxy8.a) + ";");
  } finally {
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().k = prev$1;
  }
  program$2.aj = $x_4;
  var array$2 = reg$1.G;
  var len$1 = (array$2.length | 0);
  var i$2 = 0;
  while ((i$2 < len$1)) {
    $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$2, array$2[i$2]);
    i$2 = ((1 + i$2) | 0);
  }
  var b$6 = program$2.aj;
  var helperFns$proxy3 = program$2.a5();
  var attribs$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cd;
  var vertBuiltinIn$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cf;
  var varyings$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().ce;
  var fragOut$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().a2;
  var f$proxy5 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy5.e("crop", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 2);
  f$proxy5.e("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
  var f$proxy6 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
  f$proxy6.e("tex", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
  var cropShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p, attribs$1, vertBuiltinIn$1, varyings$1, fragOut$1, f$proxy5, f$proxy6, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$6, helperFns$proxy3, true);
  if ((overscan > 0.0)) {
    var Bindable_this$16 = p.cS(cropShade, (void 0), (void 0), (void 0));
    var e1$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("tex", blurPanel);
    var e2$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("crop", b$5);
    var e3$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", sampler);
    $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$16, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e1$proxy3.o, 0, (-1), false));
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$16, 0, e2$proxy3.o);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$16, 1, e3$proxy3.o);
    var layers$3 = [Bindable_this$16];
    var $x_5 = p.ck((void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), "rgba16float", (void 0), (void 0), (void 0), (void 0), layers$3, (void 0), (void 0), (void 0), (void 0), (void 0));
  } else {
    var $x_5 = null;
  }
  return new $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1(mirrorPanel, $x_5, blurPanel, camera, blurStrength, blurRatioVertical, Bindable_this, pairCache, overscan, uRes, b$4, b$5, resolutionScale, b, strengthScale, b$2, b$3, reflMat, uVp, uInvVp, p, scaleFactor, blurShadeH, cachedScale, blurShadeV, sampler);
});
$p.pp = (function(strengthScale$1, scaleFactor$1, subResHeight, strength, ratio) {
  var pairs = 1;
  var reach = (((strength * strengthScale$1) * subResHeight) * (+Math.max(ratio, 1.0)));
  while ((reach > 1.0)) {
    reach = (reach * scaleFactor$1);
    pairs = ((1 + pairs) | 0);
  }
  return pairs;
});
$p.po = (function(pairCache$1, blurShadeH$1, cachedScale$1, blurShadeV$1, scaleFactor$2, p$3, uBlurStrength$2, uRatioVertical$2, uStrengthOffset$2, uRes$2, uVisHeight$2, sampler$2, n) {
  while (((pairCache$1.length | 0) < (n << 1))) {
    pairCache$1.push($p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurLayer$1__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_painter_GPUSampler__Ltrivalibs_graphics_painter_Shade__D__Ltrivalibs_graphics_painter_Layer(this, p$3, uBlurStrength$2, uRatioVertical$2, uStrengthOffset$2, uRes$2, uVisHeight$2, sampler$2, blurShadeH$1, cachedScale$1.cZ));
    pairCache$1.push($p_Lsketchlib_utils_mirror_GaussianMirrorReflection$__blurLayer$1__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_painter_GPUSampler__Ltrivalibs_graphics_painter_Shade__D__Ltrivalibs_graphics_painter_Layer(this, p$3, uBlurStrength$2, uRatioVertical$2, uStrengthOffset$2, uRes$2, uVisHeight$2, sampler$2, blurShadeV$1, cachedScale$1.cZ));
    cachedScale$1.cZ = (cachedScale$1.cZ * scaleFactor$2);
  }
});
var $d_Lsketchlib_utils_mirror_GaussianMirrorReflection$ = new $TypeData().i($c_Lsketchlib_utils_mirror_GaussianMirrorReflection$, "sketchlib.utils.mirror.GaussianMirrorReflection$", ({
  c7: 1
}));
var $n_Lsketchlib_utils_mirror_GaussianMirrorReflection$;
function $m_Lsketchlib_utils_mirror_GaussianMirrorReflection$() {
  if ((!$n_Lsketchlib_utils_mirror_GaussianMirrorReflection$)) {
    $n_Lsketchlib_utils_mirror_GaussianMirrorReflection$ = new $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$();
  }
  return $n_Lsketchlib_utils_mirror_GaussianMirrorReflection$;
}
function $p_Lsketchlib_utils_room_BeamAtlas__band$1__D__D__D__D__T2($thiz, rowV0$1, rowH$1, fromWorld, thickWorld) {
  return $ct_T2__O__O__(new $c_T2(), (rowV0$1 + (rowH$1 * (fromWorld / $thiz.dP))), (rowV0$1 + (rowH$1 * ((fromWorld + thickWorld) / $thiz.dP))));
}
function $p_Lsketchlib_utils_room_BeamAtlas__face$1__D__Ltrivalibs_graphics_math_cpu_Vec3__D__D__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3__T2__sjs_js_Array($thiz, u1$1, dir$2, w, h, n, center, vb) {
  var f = ((pos$2, uv$2) => $ct_T2__O__O__(new $c_T2(), pos$2, new $c_Ltrivalibs_graphics_math_cpu_Vec2((uv$2.h * u1$1), ((+vb.R()) + (uv$2.f * ((+vb.U()) - (+vb.R())))))));
  var uvAtPivot = new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.5, 0.5);
  var p$proxy1 = (((n.c * n.c) + (n.d * n.d)) + (n.b * n.b));
  var scalar = (+Math.sqrt(p$proxy1));
  var n$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((n.c / scalar), (n.d / scalar), (n.b / scalar));
  var scalar$1 = (((n$1.c * dir$2.c) + (n$1.d * dir$2.d)) + (n$1.b * dir$2.b));
  var other = new $c_Ltrivalibs_graphics_math_cpu_Vec3((n$1.c * scalar$1), (n$1.d * scalar$1), (n$1.b * scalar$1));
  var v = new $c_Ltrivalibs_graphics_math_cpu_Vec3((dir$2.c - other.c), (dir$2.d - other.d), (dir$2.b - other.b));
  var p$proxy1$1 = (((v.c * v.c) + (v.d * v.d)) + (v.b * v.b));
  var scalar$2 = (+Math.sqrt(p$proxy1$1));
  var uDir = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v.c / scalar$2), (v.d / scalar$2), (v.b / scalar$2));
  var uVec = new $c_Ltrivalibs_graphics_math_cpu_Vec3((uDir.c * w), (uDir.d * w), (uDir.b * w));
  var v$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(((n$1.d * uDir.b) - (n$1.b * uDir.d)), ((n$1.b * uDir.c) - (n$1.c * uDir.b)), ((n$1.c * uDir.d) - (n$1.d * uDir.c)));
  var v$2 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((-v$1.c), (-v$1.d), (-v$1.b));
  var vVec = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$2.c * h), (v$2.d * h), (v$2.b * h));
  var scalar$3 = uvAtPivot.h;
  var other$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((uVec.c * scalar$3), (uVec.d * scalar$3), (uVec.b * scalar$3));
  var v$3 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((center.c - other$1.c), (center.d - other$1.d), (center.b - other$1.b));
  var scalar$4 = uvAtPivot.f;
  var other$2 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((vVec.c * scalar$4), (vVec.d * scalar$4), (vVec.b * scalar$4));
  var tlPos = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$3.c - other$2.c), (v$3.d - other$2.d), (v$3.b - other$2.b));
  var trPos = new $c_Ltrivalibs_graphics_math_cpu_Vec3((tlPos.c + uVec.c), (tlPos.d + uVec.d), (tlPos.b + uVec.b));
  var blPos = new $c_Ltrivalibs_graphics_math_cpu_Vec3((tlPos.c + vVec.c), (tlPos.d + vVec.d), (tlPos.b + vVec.b));
  var brPos = new $c_Ltrivalibs_graphics_math_cpu_Vec3((blPos.c + uVec.c), (blPos.d + uVec.d), (blPos.b + uVec.b));
  var $x_4 = $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$();
  var x1 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0);
  var $x_3 = f(tlPos, x1);
  var x1$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 1.0);
  var $x_2 = f(blPos, x1$1);
  var x1$2 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.0, 1.0);
  var $x_1 = f(brPos, x1$2);
  var x1$3 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(1.0, 0.0);
  return $x_4.bk($x_3, $x_2, $x_1, f(trPos, x1$3));
}
function $p_Lsketchlib_utils_room_BeamAtlas__facesOutOfPlan$1__Lsketchlib_utils_room_Boundary__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec3__Z($thiz, clip$1, centerXZ, n) {
  return (!$m_Lsketchlib_utils_room_Confine$package$().ho(clip$1, new $c_Ltrivalibs_graphics_math_cpu_Vec2((centerXZ.h + (0.01 * n.c)), (centerXZ.f + (0.01 * n.b)))));
}
/** @constructor */
function $c_Lsketchlib_utils_room_BeamAtlas(beams, clip) {
  this.dQ = 0;
  this.dR = 0.0;
  this.cy = 0.0;
  this.dP = 0.0;
  this.gn = 0.0;
  this.jv = null;
  this.dQ = (beams.length | 0);
  this.dR = beams[0].aW;
  this.cy = beams[0].br;
  this.dP = (this.dR + (2.0 * this.cy));
  var m = 0.0;
  var i = 0;
  while ((i < (beams.length | 0))) {
    var v = beams[i].ba;
    var other = beams[i].b9;
    var v$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v.h - other.h), (v.f - other.f));
    var p$proxy1 = ((v$1.h * v$1.h) + (v$1.f * v$1.f));
    var l = (+Math.sqrt(p$proxy1));
    if ((l > m)) {
      m = l;
    }
    i = ((1 + i) | 0);
  }
  this.gn = m;
  var out = [];
  var i$2 = 0;
  while ((i$2 < (beams.length | 0))) {
    var b = beams[i$2];
    var dx = (b.ba.h - b.b9.h);
    var dz = (b.ba.f - b.b9.f);
    var p$proxy1$1 = ((dx * dx) + (dz * dz));
    var len = (+Math.sqrt(p$proxy1$1));
    var dir = new $c_Ltrivalibs_graphics_math_cpu_Vec3((dx / len), 0.0, (dz / len));
    var perp = new $c_Ltrivalibs_graphics_math_cpu_Vec3((-dir.b), 0.0, dir.c);
    var cx = (0.5 * (b.b9.h + b.ba.h));
    var cz = (0.5 * (b.b9.f + b.ba.f));
    var u1 = (len / this.gn);
    var rowV0 = (i$2 / this.dQ);
    var rowH = (1.0 / this.dQ);
    var midY = (b.cx + (0.5 * b.br));
    var sideA = new $c_Ltrivalibs_graphics_math_cpu_Vec2((cx + (0.5 * (perp.c * b.aW))), (cz + (0.5 * (perp.b * b.aW))));
    if ((!$p_Lsketchlib_utils_room_BeamAtlas__facesOutOfPlan$1__Lsketchlib_utils_room_Boundary__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec3__Z(this, clip, sideA, perp))) {
      out.push($p_Lsketchlib_utils_room_BeamAtlas__face$1__D__Ltrivalibs_graphics_math_cpu_Vec3__D__D__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3__T2__sjs_js_Array(this, u1, dir, len, b.br, perp, new $c_Ltrivalibs_graphics_math_cpu_Vec3(sideA.h, midY, sideA.f), $p_Lsketchlib_utils_room_BeamAtlas__band$1__D__D__D__D__T2(this, rowV0, rowH, 0.0, this.cy)));
    }
    var $x_1 = b.aW;
    var v$2 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0);
    out.push($p_Lsketchlib_utils_room_BeamAtlas__face$1__D__Ltrivalibs_graphics_math_cpu_Vec3__D__D__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3__T2__sjs_js_Array(this, u1, dir, len, $x_1, new $c_Ltrivalibs_graphics_math_cpu_Vec3((-v$2.c), (-v$2.d), (-v$2.b)), new $c_Ltrivalibs_graphics_math_cpu_Vec3(cx, b.cx, cz), $p_Lsketchlib_utils_room_BeamAtlas__band$1__D__D__D__D__T2(this, rowV0, rowH, this.cy, this.dR)));
    var sideB = new $c_Ltrivalibs_graphics_math_cpu_Vec2((cx - (0.5 * (perp.c * b.aW))), (cz - (0.5 * (perp.b * b.aW))));
    if ((!$p_Lsketchlib_utils_room_BeamAtlas__facesOutOfPlan$1__Lsketchlib_utils_room_Boundary__Ltrivalibs_graphics_math_cpu_Vec2__Ltrivalibs_graphics_math_cpu_Vec3__Z(this, clip, sideB, new $c_Ltrivalibs_graphics_math_cpu_Vec3((-perp.c), (-perp.d), (-perp.b))))) {
      out.push($p_Lsketchlib_utils_room_BeamAtlas__face$1__D__Ltrivalibs_graphics_math_cpu_Vec3__D__D__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3__T2__sjs_js_Array(this, u1, dir, len, b.br, new $c_Ltrivalibs_graphics_math_cpu_Vec3((-perp.c), (-perp.d), (-perp.b)), new $c_Ltrivalibs_graphics_math_cpu_Vec3(sideB.h, midY, sideB.f), $p_Lsketchlib_utils_room_BeamAtlas__band$1__D__D__D__D__T2(this, rowV0, rowH, (this.cy + this.dR), this.cy)));
    }
    i$2 = ((1 + i$2) | 0);
  }
  this.jv = out;
}
$p = $c_Lsketchlib_utils_room_BeamAtlas.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_BeamAtlas;
/** @constructor */
function $h_Lsketchlib_utils_room_BeamAtlas() {
}
$h_Lsketchlib_utils_room_BeamAtlas.prototype = $p;
$p.pC = (function(alongScale, crossScale) {
  var p$proxy2 = (this.dP * crossScale);
  var p$proxy3 = (+Math.round(p$proxy2));
  var rowTexels = $doubleToInt((+Math.max(p$proxy3, 1.0)));
  return $ct_T2__O__O__(new $c_T2(), $doubleToInt((this.gn * alongScale)), Math.imul(this.dQ, rowTexels));
});
$p.mO = (function(uv) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().lR($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().w(uv), this.dQ)), this.dP);
});
$p.pq = (function(uv) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().eq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().by(this.mO(uv), (this.cy + (0.5 * this.dR))));
});
var $d_Lsketchlib_utils_room_BeamAtlas = new $TypeData().i($c_Lsketchlib_utils_room_BeamAtlas, "sketchlib.utils.room.BeamAtlas", ({
  c9: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Boundary(edges) {
  this.cz = null;
  this.cz = edges;
}
$p = $c_Lsketchlib_utils_room_Boundary.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Boundary;
/** @constructor */
function $h_Lsketchlib_utils_room_Boundary() {
}
$h_Lsketchlib_utils_room_Boundary.prototype = $p;
var $d_Lsketchlib_utils_room_Boundary = new $TypeData().i($c_Lsketchlib_utils_room_Boundary, "sketchlib.utils.room.Boundary", ({
  ca: 1
}));
function $p_Lsketchlib_utils_room_Boundary$__ringEdges__Lsketchlib_utils_room_Ring__sjs_js_Array($thiz, r) {
  var n = (r.aX.length | 0);
  var s = (r.d6 * (($thiz.pm(r.aX) < 0.0) ? (-1.0) : 1.0));
  var out = [];
  var i = 0;
  while ((i < n)) {
    var a = r.aX[i];
    var b = r.aX[((((1 + i) | 0) === n) ? 0 : ((1 + i) | 0))];
    var prev = r.aX[((i === 0) ? ((n - 1) | 0) : ((i - 1) | 0))];
    var dx = (b.h - a.h);
    var dz = (b.f - a.f);
    var p$proxy2 = ((dx * dx) + (dz * dz));
    var len = (+Math.sqrt(p$proxy2));
    var nx = (((-dz) / len) * s);
    var nz = ((dx / len) * s);
    var arris = (((nx * (a.h - prev.h)) + (nz * (a.f - prev.f))) > 0.0);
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
$p.lE = (function(r) {
  return new $c_Lsketchlib_utils_room_Boundary($p_Lsketchlib_utils_room_Boundary$__ringEdges__Lsketchlib_utils_room_Ring__sjs_js_Array(this, r));
});
$p.n1 = (function(rings) {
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
$p.pm = (function(ps) {
  var n = (ps.length | 0);
  var acc = 0.0;
  var i = 0;
  while ((i < n)) {
    var a = ps[i];
    var b = ps[((((1 + i) | 0) === n) ? 0 : ((1 + i) | 0))];
    acc = (acc + ((a.h * b.f) - (b.h * a.f)));
    i = ((1 + i) | 0);
  }
  return acc;
});
var $d_Lsketchlib_utils_room_Boundary$ = new $TypeData().i($c_Lsketchlib_utils_room_Boundary$, "sketchlib.utils.room.Boundary$", ({
  cb: 1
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
$p.ov = (function(bnd, pxz) {
  var edges = bnd.cz;
  var bestD = Infinity;
  var qx = 0.0;
  var qz = 0.0;
  var nx = 0.0;
  var nz = 0.0;
  var i = 0;
  while ((i < (edges.length | 0))) {
    var e = edges[i];
    var ex = (e.aa.h - e.J.h);
    var ez = (e.aa.f - e.J.f);
    var t = ((((pxz.h - e.J.h) * ex) + ((pxz.f - e.J.f) * ez)) / ((ex * ex) + (ez * ez)));
    if ((t < 0.0)) {
      t = 0.0;
    } else if ((t > 1.0)) {
      t = 1.0;
    }
    var cx = (e.J.h + (ex * t));
    var cz = (e.J.f + (ez * t));
    var dx = (pxz.h - cx);
    var dz = (pxz.f - cz);
    var p$proxy1 = ((dx * dx) + (dz * dz));
    var d = (+Math.sqrt(p$proxy1));
    if ((d < bestD)) {
      bestD = d;
      qx = cx;
      qz = cz;
      nx = e.bs.h;
      nz = e.bs.f;
    }
    i = ((1 + i) | 0);
  }
  return new $c_T3(new $c_Ltrivalibs_graphics_math_cpu_Vec2(qx, qz), bestD, new $c_Ltrivalibs_graphics_math_cpu_Vec2(nx, nz));
});
$p.ho = (function(bnd, pxz) {
  var edges = bnd.cz;
  var inside = false;
  var i = 0;
  while ((i < (edges.length | 0))) {
    var a = edges[i].J;
    var b = edges[i].aa;
    if (((a.f > pxz.f) !== (b.f > pxz.f))) {
      var t = ((pxz.f - a.f) / (b.f - a.f));
      if ((pxz.h < (a.h + (t * (b.h - a.h))))) {
        inside = (!inside);
      }
    }
    i = ((1 + i) | 0);
  }
  return inside;
});
$p.lJ = (function(bnd, pxz, margin) {
  var nb = $m_Lsketchlib_utils_room_Confine$package$().ov(bnd, pxz);
  if (((!$m_Lsketchlib_utils_room_Confine$package$().ho(bnd, pxz)) || ((+nb.bp) < 1.0E-9))) {
    return new $c_Ltrivalibs_graphics_math_cpu_Vec2((nb.aG.h + (nb.bD.h * margin)), (nb.aG.f + (nb.bD.f * margin)));
  } else if (((+nb.bp) < margin)) {
    var s = (margin / (+nb.bp));
    return new $c_Ltrivalibs_graphics_math_cpu_Vec2((nb.aG.h + ((pxz.h - nb.aG.h) * s)), (nb.aG.f + ((pxz.f - nb.aG.f) * s)));
  } else {
    return pxz;
  }
});
$p.nq = (function(bnd, pos, margin, eyeY) {
  var once = $m_Lsketchlib_utils_room_Confine$package$().lJ(bnd, new $c_Ltrivalibs_graphics_math_cpu_Vec2(pos.c, pos.b), margin);
  var twice = $m_Lsketchlib_utils_room_Confine$package$().lJ(bnd, once, margin);
  return new $c_Ltrivalibs_graphics_math_cpu_Vec3(twice.h, eyeY, twice.f);
});
var $d_Lsketchlib_utils_room_Confine$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Confine$package$, "sketchlib.utils.room.Confine$package$", ({
  cc: 1
}));
var $n_Lsketchlib_utils_room_Confine$package$;
function $m_Lsketchlib_utils_room_Confine$package$() {
  if ((!$n_Lsketchlib_utils_room_Confine$package$)) {
    $n_Lsketchlib_utils_room_Confine$package$ = new $c_Lsketchlib_utils_room_Confine$package$();
  }
  return $n_Lsketchlib_utils_room_Confine$package$;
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
$p.nf = (function(fp) {
  var minX = Infinity;
  var minZ = Infinity;
  var maxX = (-Infinity);
  var maxZ = (-Infinity);
  var i = 0;
  while ((i < (fp.cA.length | 0))) {
    var ps = fp.cA[i].aX;
    var j = 0;
    while ((j < (ps.length | 0))) {
      var p = ps[j];
      if ((p.h < minX)) {
        minX = p.h;
      }
      if ((p.h > maxX)) {
        maxX = p.h;
      }
      if ((p.f < minZ)) {
        minZ = p.f;
      }
      if ((p.f > maxZ)) {
        maxZ = p.f;
      }
      j = ((1 + j) | 0);
    }
    i = ((1 + i) | 0);
  }
  return new $c_T4(minX, minZ, maxX, maxZ);
});
$p.nn = (function(bnd, origin, dir) {
  var edges = bnd.cz;
  var ts = [];
  var i = 0;
  while ((i < (edges.length | 0))) {
    var e = edges[i];
    var ex = (e.aa.h - e.J.h);
    var ez = (e.aa.f - e.J.f);
    var det = ((ex * dir.f) - (ez * dir.h));
    if (((+Math.abs(det)) > 1.0E-12)) {
      var rx = (e.J.h - origin.h);
      var rz = (e.J.f - origin.f);
      var s = (((dir.h * rz) - (dir.f * rx)) / det);
      if (((s >= 0.0) && (s <= 1.0))) {
        ts.push((((ex * rz) - (ez * rx)) / det));
      }
    }
    i = ((1 + i) | 0);
  }
  var out = [];
  if (((ts.length | 0) < 2)) {
    return out;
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
    if ((((t1 - t0) > 1.0E-9) && $m_Lsketchlib_utils_room_Confine$package$().ho(bnd, new $c_Ltrivalibs_graphics_math_cpu_Vec2((origin.h + (dir.h * mid)), (origin.f + (dir.f * mid)))))) {
      out.push(new $c_T2$mcDD$sp(t0, t1));
    }
    j = ((1 + j) | 0);
  }
  return out;
});
var $d_Lsketchlib_utils_room_Plan$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Plan$package$, "sketchlib.utils.room.Plan$package$", ({
  cd: 1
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
$p.nM = (function(f, bnd, height, soffitY) {
  var edges = bnd.cz;
  var nx = (-f.aM.f);
  var nz = f.aM.h;
  var minO = Infinity;
  var maxO = (-Infinity);
  var i = 0;
  while ((i < (edges.length | 0))) {
    var o = ((edges[i].J.h * nx) + (edges[i].J.f * nz));
    if ((o < minO)) {
      minO = o;
    }
    if ((o > maxO)) {
      maxO = o;
    }
    i = ((1 + i) | 0);
  }
  var out = [];
  var p$proxy4 = ((minO - f.bL) / f.bM);
  var k = (+Math.ceil(p$proxy4));
  var p$proxy5 = ((maxO - f.bL) / f.bM);
  var kMax = (+Math.floor(p$proxy5));
  while ((k <= kMax)) {
    var off = (f.bL + (k * f.bM));
    var origin = new $c_Ltrivalibs_graphics_math_cpu_Vec2((nx * off), (nz * off));
    var spans = $m_Lsketchlib_utils_room_Plan$package$().nn(bnd, origin, f.aM);
    var s = 0;
    while ((s < (spans.length | 0))) {
      var sp = spans[s];
      out.push(new $c_Lsketchlib_utils_room_Beam(new $c_Ltrivalibs_graphics_math_cpu_Vec2((origin.h + (f.aM.h * (+sp.R()))), (origin.f + (f.aM.f * (+sp.R())))), new $c_Ltrivalibs_graphics_math_cpu_Vec2((origin.h + (f.aM.h * (+sp.U()))), (origin.f + (f.aM.f * (+sp.U())))), f.d5, height, soffitY));
      s = ((1 + s) | 0);
    }
    k = (k + 1.0);
  }
  return out;
});
var $d_Lsketchlib_utils_room_Raster$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Raster$package$, "sketchlib.utils.room.Raster$package$", ({
  ce: 1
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
$p.oM = (function(bounds, y, faceUp, margin) {
  var x0 = ((+bounds.az) - margin);
  var x1 = ((+bounds.aT) + margin);
  var z0 = ((+bounds.aH) - margin);
  var z1 = ((+bounds.aU) + margin);
  var w = (x1 - x0);
  var d = (z1 - z0);
  return (faceUp ? $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bk($p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x0, z0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x0, z1), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x1, z1), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x1, z0)) : $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().bk($p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x0, z1), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x0, z0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x1, z0), $p_Lsketchlib_utils_room_Surfaces$package$__c$1__D__D__D__D__D__D__D__T2(this, y, x0, w, z1, d, x1, z1)));
});
var $d_Lsketchlib_utils_room_Surfaces$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Surfaces$package$, "sketchlib.utils.room.Surfaces$package$", ({
  cg: 1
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
$p.pM = (function(bnd, topY) {
  var edges = bnd.cz;
  var out = [];
  var i = 0;
  while ((i < (edges.length | 0))) {
    var e = edges[i];
    var dx = (e.aa.h - e.J.h);
    var dz = (e.aa.f - e.J.f);
    var $x_1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((0.5 * (e.J.h + e.aa.h)), (0.5 * topY), (0.5 * (e.J.f + e.aa.f)));
    var p$proxy2 = ((dx * dx) + (dz * dz));
    out.push(new $c_Lsketchlib_utils_room_Wall($x_1, (+Math.sqrt(p$proxy2)), topY, new $c_Ltrivalibs_graphics_math_cpu_Vec3(e.bs.h, 0.0, e.bs.f)));
    i = ((1 + i) | 0);
  }
  return out;
});
var $d_Lsketchlib_utils_room_Walls$package$ = new $TypeData().i($c_Lsketchlib_utils_room_Walls$package$, "sketchlib.utils.room.Walls$package$", ({
  ch: 1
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
  ci: 1
}));
/** @constructor */
function $c_Ltrivalibs_dev_dev$package$() {
  this.d7 = null;
  this.go = false;
  $n_Ltrivalibs_dev_dev$package$ = this;
  this.d7 = [];
  this.go = false;
}
$p = $c_Ltrivalibs_dev_dev$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_dev_dev$package$;
/** @constructor */
function $h_Ltrivalibs_dev_dev$package$() {
}
$h_Ltrivalibs_dev_dev$package$.prototype = $p;
$p.lM = (function() {
  return (import.meta.hot !== (void 0));
});
$p.op = (function() {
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
$p.pu = (function(label) {
  return ((("trivalibs:dev:" + $m_Ltrivalibs_dev_dev$package$().op()) + ":") + label);
});
$p.hK = (function() {
  return window.sessionStorage;
});
$p.oZ = (function(key) {
  var raw = $m_Ltrivalibs_dev_dev$package$().hK().getItem(key);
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
$p.pP = (function(key, json) {
  $m_Ltrivalibs_dev_dev$package$().hK().setItem(key, JSON.stringify(json));
});
$p.p5 = (function(key) {
  $m_Ltrivalibs_dev_dev$package$().hK().removeItem(key);
});
$p.nH = (function() {
  if ((!$m_Ltrivalibs_dev_dev$package$().go)) {
    $m_Ltrivalibs_dev_dev$package$().go = true;
    window.addEventListener("pagehide", ((_$1$2) => {
      var i = 0;
      while ((i < ($m_Ltrivalibs_dev_dev$package$().d7.length | 0))) {
        $m_Ltrivalibs_dev_dev$package$().d7[i].es();
        i = ((1 + i) | 0);
      }
    }));
  }
});
$p.p2 = (function(flush) {
  $m_Ltrivalibs_dev_dev$package$().nH();
  $m_Ltrivalibs_dev_dev$package$().d7.push(flush);
  return new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => {
    var idx = $m_sjs_js_ArrayOps$().hz($m_Ltrivalibs_dev_dev$package$().d7, flush, 0);
    if ((idx >= 0)) {
      $m_Ltrivalibs_dev_dev$package$().d7.splice(idx, 1);
    }
  }));
});
var $d_Ltrivalibs_dev_dev$package$ = new $TypeData().i($c_Ltrivalibs_dev_dev$package$, "trivalibs.dev.dev$package$", ({
  cj: 1
}));
var $n_Ltrivalibs_dev_dev$package$;
function $m_Ltrivalibs_dev_dev$package$() {
  if ((!$n_Ltrivalibs_dev_dev$package$)) {
    $n_Ltrivalibs_dev_dev$package$ = new $c_Ltrivalibs_dev_dev$package$();
  }
  return $n_Ltrivalibs_dev_dev$package$;
}
function $p_Ltrivalibs_dev_devPreserve$__encodeCam__Ltrivalibs_graphics_scene_PerspectiveCamera__sjs_js_Any($thiz, cam) {
  return [cam.Q.c, cam.Q.d, cam.Q.b, cam.aE, cam.bx];
}
function $p_Ltrivalibs_dev_devPreserve$__applyCam__Ltrivalibs_graphics_scene_PerspectiveCamera__sjs_js_Any__V($thiz, cam, json) {
  if ((!(!Array.isArray(json)))) {
    if (((json.length | 0) >= 5)) {
      var pos$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((+json[0]), (+json[1]), (+json[2]));
      var rotH$1 = (+json[3]);
      var rotV$1 = (+json[4]);
      var fov$1 = cam.bw;
      var aspect$1 = cam.cJ;
      var near$1 = cam.dn;
      var far$1 = cam.dm;
      cam.hI(fov$1, aspect$1, near$1, far$1, rotH$1, rotV$1, pos$1);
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
$p.n4 = (function(cam, label) {
  if ((!$m_Ltrivalibs_dev_dev$package$().lM())) {
    return new $c_Ltrivalibs_dev_DevHandle(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => (void 0))));
  } else {
    var sk = $m_Ltrivalibs_dev_dev$package$().pu(label);
    var initPos = cam.Q;
    var initRotH = cam.aE;
    var initRotV = cam.bx;
    var stored = $m_Ltrivalibs_dev_dev$package$().oZ(sk);
    if ((stored !== null)) {
      $p_Ltrivalibs_dev_devPreserve$__applyCam__Ltrivalibs_graphics_scene_PerspectiveCamera__sjs_js_Any__V(this, cam, stored);
    }
    return new $c_Ltrivalibs_dev_DevHandle(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c(((unregister) => (() => {
      unregister.es();
      $m_Ltrivalibs_dev_dev$package$().p5(sk);
      var fov$proxy1 = cam.bw;
      var aspect$proxy1 = cam.cJ;
      var near$proxy1 = cam.dn;
      var far$proxy1 = cam.dm;
      cam.hI(fov$proxy1, aspect$proxy1, near$proxy1, far$proxy1, initRotH, initRotV, initPos);
    }))($m_Ltrivalibs_dev_dev$package$().p2(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => {
      $m_Ltrivalibs_dev_dev$package$().pP(sk, $p_Ltrivalibs_dev_devPreserve$__encodeCam__Ltrivalibs_graphics_scene_PerspectiveCamera__sjs_js_Any(this, cam));
    }))))));
  }
});
var $d_Ltrivalibs_dev_devPreserve$ = new $TypeData().i($c_Ltrivalibs_dev_devPreserve$, "trivalibs.dev.devPreserve$", ({
  ck: 1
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
  this.jw = null;
  this.gp = null;
  this.t = data;
  this.jw = device;
  var value = (data.byteLength | 0);
  var $x_1 = device.createBuffer(({
    "size": value,
    "usage": 72
  }));
  this.gp = $x_1;
}
$p = $c_Ltrivalibs_graphics_buffers_BufferBinding.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_buffers_BufferBinding;
/** @constructor */
function $h_Ltrivalibs_graphics_buffers_BufferBinding() {
}
$h_Ltrivalibs_graphics_buffers_BufferBinding.prototype = $p;
$p.v = (function() {
  this.jw.queue.writeBuffer(this.gp, 0.0, this.t.buffer);
});
function $isArrayOf_Ltrivalibs_graphics_buffers_BufferBinding(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ac)));
}
var $d_Ltrivalibs_graphics_buffers_BufferBinding = new $TypeData().i($c_Ltrivalibs_graphics_buffers_BufferBinding, "trivalibs.graphics.buffers.BufferBinding", ({
  ac: 1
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
$p.P = (function(device, floats) {
  return new $c_Ltrivalibs_graphics_buffers_BufferBinding($p_Ltrivalibs_graphics_buffers_BufferBinding$__allocate__I__Ltrivalibs_graphics_buffers_F32Array(this, floats), device);
});
var $d_Ltrivalibs_graphics_buffers_BufferBinding$ = new $TypeData().i($c_Ltrivalibs_graphics_buffers_BufferBinding$, "trivalibs.graphics.buffers.BufferBinding$", ({
  cl: 1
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
  this.jx = null;
  this.jy = 0;
  this.jx = data;
  this.jy = length;
}
$p = $c_Ltrivalibs_graphics_buffers_VertexArray.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_buffers_VertexArray;
/** @constructor */
function $h_Ltrivalibs_graphics_buffers_VertexArray() {
}
$h_Ltrivalibs_graphics_buffers_VertexArray.prototype = $p;
var $d_Ltrivalibs_graphics_buffers_VertexArray = new $TypeData().i($c_Ltrivalibs_graphics_buffers_VertexArray, "trivalibs.graphics.buffers.VertexArray", ({
  cm: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_BufferedGeometry(vertices, indices) {
  this.gq = null;
  this.f0 = null;
  this.gq = vertices;
  this.f0 = indices;
}
$p = $c_Ltrivalibs_graphics_geometry_BufferedGeometry.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_BufferedGeometry;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_BufferedGeometry() {
}
$h_Ltrivalibs_graphics_geometry_BufferedGeometry.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_BufferedGeometry = new $TypeData().i($c_Ltrivalibs_graphics_geometry_BufferedGeometry, "trivalibs.graphics.geometry.BufferedGeometry", ({
  cn: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_FaceData(normal, section) {
  this.dT = null;
  this.mA = 0;
  this.dT = normal;
  this.mA = section;
}
$p = $c_Ltrivalibs_graphics_geometry_FaceData.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_FaceData;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_FaceData() {
}
$h_Ltrivalibs_graphics_geometry_FaceData.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_FaceData = new $TypeData().i($c_Ltrivalibs_graphics_geometry_FaceData, "trivalibs.graphics.geometry.FaceData", ({
  co: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_Mesh(evidence$1) {
  this.dU = null;
  this.bb = null;
  this.d8 = null;
  this.f2 = null;
  this.f1 = null;
  this.dU = evidence$1;
  this.bb = [];
  this.d8 = [];
  this.f2 = [];
  this.f1 = ({});
}
$p = $c_Ltrivalibs_graphics_geometry_Mesh.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_Mesh;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_Mesh() {
}
$h_Ltrivalibs_graphics_geometry_Mesh.prototype = $p;
$p.mP = (function(face, normal, section) {
  var faceIdx = (this.bb.length | 0);
  this.bb.push(face);
  this.d8.push(new $c_Ltrivalibs_graphics_geometry_FaceData(normal, section));
  var n = (face.length | 0);
  var slot = 0;
  while ((slot < n)) {
    var v = face[slot];
    var key = $m_Ltrivalibs_graphics_geometry_package$package$().oR(this.dU.bB(v));
    if ((!(!(!(!this.f1.hasOwnProperty(key)))))) {
      this.f2[(this.f1[key] | 0)].jA.push(new $c_Ltrivalibs_graphics_geometry_PositionFaceRef(faceIdx, slot));
    } else {
      var idx = (this.f2.length | 0);
      this.f1[key] = idx;
      this.f2.push(new $c_Ltrivalibs_graphics_geometry_VertexPosition(this.dU.bB(v), [new $c_Ltrivalibs_graphics_geometry_PositionFaceRef(faceIdx, slot)]));
    }
    slot = ((1 + slot) | 0);
  }
});
$p.lO = (function() {
  var hasQuads = false;
  var i = 0;
  while ((i < (this.bb.length | 0))) {
    var arr = this.bb[i];
    if ((this.d8[i].dT === null)) {
      var $x_2 = this.d8[i];
      if (((arr.length | 0) === 3)) {
        var $x_1 = $m_Ltrivalibs_graphics_geometry_polygon$package$Triangle$().hD(this.bb[i], this.dU);
      } else {
        hasQuads = true;
        var $x_1 = $m_Ltrivalibs_graphics_geometry_polygon$package$Quad$().hD(this.bb[i], this.dU);
      }
      $x_2.dT = $x_1;
    }
    i = ((1 + i) | 0);
  }
  return hasQuads;
});
var $d_Ltrivalibs_graphics_geometry_Mesh = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Mesh, "trivalibs.graphics.geometry.Mesh", ({
  cp: 1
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
$p.he = (function(faces, normal, section, evidence$1) {
  var m = new $c_Ltrivalibs_graphics_geometry_Mesh(evidence$1);
  $m_Ltrivalibs_graphics_geometry_mesh$package$().mQ(m, faces, normal, section, evidence$1);
  return m;
});
var $d_Ltrivalibs_graphics_geometry_Mesh$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Mesh$, "trivalibs.graphics.geometry.Mesh$", ({
  cq: 1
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
  this.dW = null;
  this.dV = 0.0;
  this.dW = normal;
  this.dV = d;
}
$p = $c_Ltrivalibs_graphics_geometry_Plane.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_Plane;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_Plane() {
}
$h_Ltrivalibs_graphics_geometry_Plane.prototype = $p;
$p.p1 = (function() {
  var a = this.dW.c;
  var b = this.dW.d;
  var c = this.dW.b;
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4((1.0 - ((2.0 * a) * a)), (((-2.0) * a) * b), (((-2.0) * a) * c), 0.0, (((-2.0) * a) * b), (1.0 - ((2.0 * b) * b)), (((-2.0) * b) * c), 0.0, (((-2.0) * a) * c), (((-2.0) * b) * c), (1.0 - ((2.0 * c) * c)), 0.0, ((2.0 * a) * this.dV), ((2.0 * b) * this.dV), ((2.0 * c) * this.dV), 1.0);
});
var $d_Ltrivalibs_graphics_geometry_Plane = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Plane, "trivalibs.graphics.geometry.Plane", ({
  cr: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_Plane$() {
  this.jz = null;
  $n_Ltrivalibs_graphics_geometry_Plane$ = this;
  this.jz = new $c_Ltrivalibs_graphics_geometry_Plane(new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 1.0, 0.0), 0.0);
}
$p = $c_Ltrivalibs_graphics_geometry_Plane$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_Plane$;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_Plane$() {
}
$h_Ltrivalibs_graphics_geometry_Plane$.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_Plane$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Plane$, "trivalibs.graphics.geometry.Plane$", ({
  cs: 1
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
  this.mB = 0;
  this.mC = 0;
  this.mB = faceIndex;
  this.mC = vertexSlot;
}
$p = $c_Ltrivalibs_graphics_geometry_PositionFaceRef.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_PositionFaceRef;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_PositionFaceRef() {
}
$h_Ltrivalibs_graphics_geometry_PositionFaceRef.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_PositionFaceRef = new $TypeData().i($c_Ltrivalibs_graphics_geometry_PositionFaceRef, "trivalibs.graphics.geometry.PositionFaceRef", ({
  cu: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_VertexPosition(position, faces) {
  this.mD = null;
  this.jA = null;
  this.mD = position;
  this.jA = faces;
}
$p = $c_Ltrivalibs_graphics_geometry_VertexPosition.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_VertexPosition;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_VertexPosition() {
}
$h_Ltrivalibs_graphics_geometry_VertexPosition.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_VertexPosition = new $TypeData().i($c_Ltrivalibs_graphics_geometry_VertexPosition, "trivalibs.graphics.geometry.VertexPosition", ({
  cv: 1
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
$p.hp = (function(faces) {
  var count = 0;
  var fi = 0;
  while ((fi < (faces.length | 0))) {
    count = ((count + (faces[fi].length | 0)) | 0);
    fi = ((1 + fi) | 0);
  }
  return count;
});
$p.hs = (function(faces, vertexCount) {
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
    return $m_Ltrivalibs_graphics_geometry_buffers$package$().om(idxBuf, vertexCount);
  }
});
$p.om = (function(idxBuf, vertexCount) {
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
  cw: 1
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
$p.mQ = (function(m, faces, normal, section, evidence$1) {
  var i = 0;
  while ((i < (faces.length | 0))) {
    m.mP(faces[i], normal, section);
    i = ((1 + i) | 0);
  }
});
var $d_Ltrivalibs_graphics_geometry_mesh$package$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_mesh$package$, "trivalibs.graphics.geometry.mesh$package$", ({
  cx: 1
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
$p.oR = (function(v) {
  return (((($doubleToInt((10000.0 * v.c)) + ",") + $doubleToInt((10000.0 * v.d))) + ",") + $doubleToInt((10000.0 * v.b)));
});
var $d_Ltrivalibs_graphics_geometry_package$package$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_package$package$, "trivalibs.graphics.geometry.package$package$", ({
  cy: 1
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
$p.bk = (function(tl, bl, br, tr) {
  return [tl, bl, br, tr];
});
$p.hO = (function(q) {
  return q[0];
});
$p.hj = (function(q) {
  return q[1];
});
$p.hk = (function(q) {
  return q[2];
});
$p.hR = (function(q) {
  return q[3];
});
$p.hD = (function(q, evidence$1) {
  var a = evidence$1.bB(this.hO(q));
  var b = evidence$1.bB(this.hj(q));
  var c = evidence$1.bB(this.hk(q));
  var d = evidence$1.bB(this.hR(q));
  var d1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((c.c - a.c), (c.d - a.d), (c.b - a.b));
  var d2 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((d.c - b.c), (d.d - b.d), (d.b - b.b));
  var v = new $c_Ltrivalibs_graphics_math_cpu_Vec3(((d1.d * d2.b) - (d1.b * d2.d)), ((d1.b * d2.c) - (d1.c * d2.b)), ((d1.c * d2.d) - (d1.d * d2.c)));
  var p$proxy1 = (((v.c * v.c) + (v.d * v.d)) + (v.b * v.b));
  var scalar = (+Math.sqrt(p$proxy1));
  return new $c_Ltrivalibs_graphics_math_cpu_Vec3((v.c / scalar), (v.d / scalar), (v.b / scalar));
});
var $d_Ltrivalibs_graphics_geometry_polygon$package$Quad$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_polygon$package$Quad$, "trivalibs.graphics.geometry.polygon$package$Quad$", ({
  cA: 1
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
$p.mM = (function(tri) {
  return tri[0];
});
$p.n6 = (function(tri) {
  return tri[1];
});
$p.nj = (function(tri) {
  return tri[2];
});
$p.hD = (function(tri, evidence$1) {
  var pa = evidence$1.bB(this.mM(tri));
  var pb = evidence$1.bB(this.n6(tri));
  var pc = evidence$1.bB(this.nj(tri));
  var e1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((pb.c - pa.c), (pb.d - pa.d), (pb.b - pa.b));
  var e2 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((pc.c - pa.c), (pc.d - pa.d), (pc.b - pa.b));
  var v = new $c_Ltrivalibs_graphics_math_cpu_Vec3(((e1.d * e2.b) - (e1.b * e2.d)), ((e1.b * e2.c) - (e1.c * e2.b)), ((e1.c * e2.d) - (e1.d * e2.c)));
  var p$proxy1 = (((v.c * v.c) + (v.d * v.d)) + (v.b * v.b));
  var scalar = (+Math.sqrt(p$proxy1));
  return new $c_Ltrivalibs_graphics_math_cpu_Vec3((v.c / scalar), (v.d / scalar), (v.b / scalar));
});
var $d_Ltrivalibs_graphics_geometry_polygon$package$Triangle$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_polygon$package$Triangle$, "trivalibs.graphics.geometry.polygon$package$Triangle$", ({
  cB: 1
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
$p.hP = (function(x) {
  if ($isInt(x)) {
    var i = (x | 0);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), ("" + i));
  } else {
    return x;
  }
});
var $d_Ltrivalibs_graphics_lib_args$package$ = new $TypeData().i($c_Ltrivalibs_graphics_lib_args$package$, "trivalibs.graphics.lib.args$package$", ({
  cC: 1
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
$p.o6 = (function(h, s, l, out) {
  var p$proxy38 = ((2.0 * l) - 1.0);
  var chroma = (1.0 - (+Math.abs(p$proxy38)));
  var p$proxy39 = (h + 0.0);
  var p$proxy40 = ((6.0 * (p$proxy39 - (+Math.floor(p$proxy39)))) - 3.0);
  var p$proxy41 = ((+Math.abs(p$proxy40)) - 1.0);
  var t = ((p$proxy41 < 0.0) ? 0.0 : ((p$proxy41 > 1.0) ? 1.0 : p$proxy41));
  out.c = (l + ((s * (((t * t) * (3.0 - (2.0 * t))) - 0.5)) * chroma));
  var p$proxy42 = (h + 0.6666666666666666);
  var p$proxy43 = ((6.0 * (p$proxy42 - (+Math.floor(p$proxy42)))) - 3.0);
  var p$proxy44 = ((+Math.abs(p$proxy43)) - 1.0);
  var t$2 = ((p$proxy44 < 0.0) ? 0.0 : ((p$proxy44 > 1.0) ? 1.0 : p$proxy44));
  out.d = (l + ((s * (((t$2 * t$2) * (3.0 - (2.0 * t$2))) - 0.5)) * chroma));
  var p$proxy45 = (h + 0.3333333333333333);
  var p$proxy46 = ((6.0 * (p$proxy45 - (+Math.floor(p$proxy45)))) - 3.0);
  var p$proxy47 = ((+Math.abs(p$proxy46)) - 1.0);
  var t$3 = ((p$proxy47 < 0.0) ? 0.0 : ((p$proxy47 > 1.0) ? 1.0 : p$proxy47));
  out.b = (l + ((s * (((t$3 * t$3) * (3.0 - (2.0 * t$3))) - 0.5)) * chroma));
  return out;
});
var $d_Ltrivalibs_graphics_lib_color_Color$kernel$ = new $TypeData().i($c_Ltrivalibs_graphics_lib_color_Color$kernel$, "trivalibs.graphics.lib.color.Color$kernel$", ({
  cD: 1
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
  var rInv = (1.0 / (near - far));
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4((f / aspect), 0.0, 0.0, 0.0, 0.0, f, 0.0, 0.0, 0.0, 0.0, (far * rInv), (-1.0), 0.0, 0.0, ((near * far) * rInv), 0.0);
}
function $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($thiz, m, x$2, other) {
  var a00 = m.bO;
  var a01 = m.bP;
  var a02 = m.bQ;
  var a03 = m.bR;
  var a10 = m.bS;
  var a11 = m.bT;
  var a12 = m.bU;
  var a13 = m.bV;
  var a20 = m.bW;
  var a21 = m.bX;
  var a22 = m.bY;
  var a23 = m.bZ;
  var a30 = m.c0;
  var a31 = m.c1;
  var a32 = m.c2;
  var a33 = m.c3;
  var b00 = other.bO;
  var b01 = other.bP;
  var b02 = other.bQ;
  var b03 = other.bR;
  var b10 = other.bS;
  var b11 = other.bT;
  var b12 = other.bU;
  var b13 = other.bV;
  var b20 = other.bW;
  var b21 = other.bX;
  var b22 = other.bY;
  var b23 = other.bZ;
  var b30 = other.c0;
  var b31 = other.c1;
  var b32 = other.c2;
  var b33 = other.c3;
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4(((((a00 * b00) + (a10 * b01)) + (a20 * b02)) + (a30 * b03)), ((((a01 * b00) + (a11 * b01)) + (a21 * b02)) + (a31 * b03)), ((((a02 * b00) + (a12 * b01)) + (a22 * b02)) + (a32 * b03)), ((((a03 * b00) + (a13 * b01)) + (a23 * b02)) + (a33 * b03)), ((((a00 * b10) + (a10 * b11)) + (a20 * b12)) + (a30 * b13)), ((((a01 * b10) + (a11 * b11)) + (a21 * b12)) + (a31 * b13)), ((((a02 * b10) + (a12 * b11)) + (a22 * b12)) + (a32 * b13)), ((((a03 * b10) + (a13 * b11)) + (a23 * b12)) + (a33 * b13)), ((((a00 * b20) + (a10 * b21)) + (a20 * b22)) + (a30 * b23)), ((((a01 * b20) + (a11 * b21)) + (a21 * b22)) + (a31 * b23)), ((((a02 * b20) + (a12 * b21)) + (a22 * b22)) + (a32 * b23)), ((((a03 * b20) + (a13 * b21)) + (a23 * b22)) + (a33 * b23)), ((((a00 * b30) + (a10 * b31)) + (a20 * b32)) + (a30 * b33)), ((((a01 * b30) + (a11 * b31)) + (a21 * b32)) + (a31 * b33)), ((((a02 * b30) + (a12 * b31)) + (a22 * b32)) + (a32 * b33)), ((((a03 * b30) + (a13 * b31)) + (a23 * b32)) + (a33 * b33)));
}
function $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__inverse__O__Ltrivalibs_graphics_math_Mat4Base__O($thiz, m, x$2) {
  var a00 = m.bO;
  var a01 = m.bP;
  var a02 = m.bQ;
  var a03 = m.bR;
  var a10 = m.bS;
  var a11 = m.bT;
  var a12 = m.bU;
  var a13 = m.bV;
  var a20 = m.bW;
  var a21 = m.bX;
  var a22 = m.bY;
  var a23 = m.bZ;
  var a30 = m.c0;
  var a31 = m.c1;
  var a32 = m.c2;
  var a33 = m.c3;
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
  this.bO = 0.0;
  this.bP = 0.0;
  this.bQ = 0.0;
  this.bR = 0.0;
  this.bS = 0.0;
  this.bT = 0.0;
  this.bU = 0.0;
  this.bV = 0.0;
  this.bW = 0.0;
  this.bX = 0.0;
  this.bY = 0.0;
  this.bZ = 0.0;
  this.c0 = 0.0;
  this.c1 = 0.0;
  this.c2 = 0.0;
  this.c3 = 0.0;
  this.bO = m00;
  this.bP = m01;
  this.bQ = m02;
  this.bR = m03;
  this.bS = m10;
  this.bT = m11;
  this.bU = m12;
  this.bV = m13;
  this.bW = m20;
  this.bX = m21;
  this.bY = m22;
  this.bZ = m23;
  this.c0 = m30;
  this.c1 = m31;
  this.c2 = m32;
  this.c3 = m33;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Mat4.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Mat4;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Mat4() {
}
$h_Ltrivalibs_graphics_math_cpu_Mat4.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Mat4 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Mat4, "trivalibs.graphics.math.cpu.Mat4", ({
  cQ: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Quat(x, y, z, w) {
  this.bd = 0.0;
  this.be = 0.0;
  this.bf = 0.0;
  this.bc = 0.0;
  this.bd = x;
  this.be = y;
  this.bf = z;
  this.bc = w;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Quat.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Quat;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Quat() {
}
$h_Ltrivalibs_graphics_math_cpu_Quat.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Quat = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Quat, "trivalibs.graphics.math.cpu.Quat", ({
  cT: 1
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
$p.nW = (function(angle) {
  var h = (0.5 * angle);
  return new $c_Ltrivalibs_graphics_math_cpu_Quat((+Math.sin(h)), 0.0, 0.0, (+Math.cos(h)));
});
$p.nX = (function(angle) {
  var h = (0.5 * angle);
  return new $c_Ltrivalibs_graphics_math_cpu_Quat(0.0, (+Math.sin(h)), 0.0, (+Math.cos(h)));
});
var $d_Ltrivalibs_graphics_math_cpu_Quat$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Quat$, "trivalibs.graphics.math.cpu.Quat$", ({
  cU: 1
}));
var $n_Ltrivalibs_graphics_math_cpu_Quat$;
function $m_Ltrivalibs_graphics_math_cpu_Quat$() {
  if ((!$n_Ltrivalibs_graphics_math_cpu_Quat$)) {
    $n_Ltrivalibs_graphics_math_cpu_Quat$ = new $c_Ltrivalibs_graphics_math_cpu_Quat$();
  }
  return $n_Ltrivalibs_graphics_math_cpu_Quat$;
}
function $f_Ltrivalibs_graphics_math_cpu_QuatImmutableOps__quatMul__O__Ltrivalibs_graphics_math_Vec4Base__O__O($thiz, q, x$2, p) {
  return new $c_Ltrivalibs_graphics_math_cpu_Quat(((((q.bc * p.bd) + (q.bd * p.bc)) + (q.be * p.bf)) - (q.bf * p.be)), ((((q.bc * p.be) - (q.bd * p.bf)) + (q.be * p.bc)) + (q.bf * p.bd)), ((((q.bc * p.bf) + (q.bd * p.be)) - (q.be * p.bd)) + (q.bf * p.bc)), ((((q.bc * p.bc) - (q.bd * p.bd)) - (q.be * p.be)) - (q.bf * p.bf)));
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec2(x, y) {
  this.h = 0.0;
  this.f = 0.0;
  this.h = x;
  this.f = y;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec2.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec2;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec2() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec2.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec2 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec2, "trivalibs.graphics.math.cpu.Vec2", ({
  cY: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec3(x, y, z) {
  this.c = 0.0;
  this.d = 0.0;
  this.b = 0.0;
  this.c = x;
  this.d = y;
  this.b = z;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec3.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec3;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec3() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec3.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec3 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec3, "trivalibs.graphics.math.cpu.Vec3", ({
  cZ: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec4(x, y, z, w) {
  this.aY = 0.0;
  this.aO = 0.0;
  this.aP = 0.0;
  this.aN = 0.0;
  this.aY = x;
  this.aO = y;
  this.aP = z;
  this.aN = w;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec4.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec4;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec4() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec4.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec4 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4, "trivalibs.graphics.math.cpu.Vec4", ({
  d0: 1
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
$p.C = (function() {
  return this.a;
});
var $d_Ltrivalibs_graphics_math_gpu_Expr = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_Expr, "trivalibs.graphics.math.gpu.Expr", ({
  af: 1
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
$p.ae = (function() {
  return new $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$10$2) => {
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), _$10$2);
  })));
});
$p.o1 = (function() {
  return new $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$11$2) => {
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), _$11$2);
  })));
});
var $d_Ltrivalibs_graphics_math_gpu_LeftScalar$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_LeftScalar$, "trivalibs.graphics.math.gpu.LeftScalar$", ({
  d4: 1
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
$p.S = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(v));
});
$p.pD = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("vec2<f32>(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(v.h)) + ", ") + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(v.f)) + ")"));
});
$p.dA = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("vec3<f32>(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(v.c)) + ", ") + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(v.d)) + ", ") + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().M(v.b)) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$, "trivalibs.graphics.math.gpu.cpu_interop$package$", ({
  d7: 1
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
$p.mf = (function(tex, uv, sampler) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("textureSample(" + tex.a) + ", ") + sampler.a) + ", ") + uv.a) + ")"));
});
$p.Z = (function(tex, uv, sampler) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("textureSample(" + tex.a) + ", ") + sampler.a) + ", ") + uv.a) + ")"));
});
$p.fA = (function(tex, coord) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("textureLoad(" + tex.a) + ", ") + coord.a) + ", 0)"));
});
$p.ny = (function(tex, coord) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("textureLoad(" + tex.a) + ", ") + coord.a) + ", 0)"));
});
$p.pe = (function(onFalse, onTrue, cond) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("select(" + onFalse.a) + ", ") + onTrue.a) + ", ") + cond.a) + ")"));
});
$p.nS = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.a) + " > ") + b.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_expr$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_expr$package$, "trivalibs.graphics.math.gpu.expr$package$", ({
  d8: 1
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
  this.jG = null;
  this.jH = false;
  this.jI = null;
  this.jJ = false;
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$.prototype = $p;
$p.M = (function(v) {
  var s = ("" + v);
  return (((($f_T__indexOf__I__I(s, 46) >= 0) || ($f_T__indexOf__I__I(s, 69) >= 0)) || ($f_T__indexOf__I__I(s, 101) >= 0)) ? s : (s + ".0"));
});
$p.j = (function() {
  if ((!this.jH)) {
    this.jG = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1();
    this.jH = true;
  }
  return this.jG;
});
$p.ci = (function() {
  if ((!this.jJ)) {
    this.jI = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$6();
    this.jJ = true;
  }
  return this.jI;
});
$p.pK = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".xy"));
});
$p.fN = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".xz"));
});
$p.cl = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".xy"));
});
$p.hV = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".zw"));
});
$p.cW = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".xyz"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$, "trivalibs.graphics.math.gpu.float_expr$package$", ({
  d9: 1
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
$p.ch = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("vec2<i32>(" + v.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_ivec2$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_ivec2$, "trivalibs.graphics.math.gpu.ivec2$", ({
  dl: 1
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
$p.I = (function(x, y) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("vec2<f32>(" + x.a) + ", ") + y.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_vec2$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_vec2$, "trivalibs.graphics.math.gpu.vec2$", ({
  dm: 1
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
$p.Z = (function(x, y, z) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("vec3<f32>(" + x.a) + ", ") + y.a) + ", ") + z.a) + ")"));
});
$p.ch = (function(scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("vec3<f32>(" + scalar.a) + ")"));
});
$p.mW = (function(scalar) {
  return this.ch($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(scalar));
});
var $d_Ltrivalibs_graphics_math_gpu_vec3$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_vec3$, "trivalibs.graphics.math.gpu.vec3$", ({
  dn: 1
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
$p.lF = (function(x, y, z, w) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((((("vec4<f32>(" + x.a) + ", ") + y.a) + ", ") + z.a) + ", ") + w.a) + ")"));
});
$p.I = (function(xyz, w) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("vec4<f32>(" + xyz.a) + ", ") + w.a) + ")"));
});
$p.Z = (function(xy, z, w) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("vec4<f32>(" + xy.a) + ", ") + z.a) + ", ") + w.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_vec4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_vec4$, "trivalibs.graphics.math.gpu.vec4$", ({
  dp: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_vec4$;
function $m_Ltrivalibs_graphics_math_gpu_vec4$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_vec4$)) {
    $n_Ltrivalibs_graphics_math_gpu_vec4$ = new $c_Ltrivalibs_graphics_math_gpu_vec4$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_vec4$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_BindCache() {
  this.gu = null;
  this.gw = 0;
  this.gv = 0;
  this.gr = null;
  this.gt = 0;
  this.gs = 0;
  this.d9 = null;
  this.dX = null;
  this.f3 = null;
  this.gu = null;
  this.gw = (-1);
  this.gv = (-1);
  this.gr = null;
  this.gt = (-1);
  this.gs = (-1);
  this.d9 = [];
  this.dX = [];
  this.f3 = null;
}
$p = $c_Ltrivalibs_graphics_painter_BindCache.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_BindCache;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_BindCache() {
}
$h_Ltrivalibs_graphics_painter_BindCache.prototype = $p;
var $d_Ltrivalibs_graphics_painter_BindCache = new $TypeData().i($c_Ltrivalibs_graphics_painter_BindCache, "trivalibs.graphics.painter.BindCache", ({
  dq: 1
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
  dr: 1
}));
function $f_Ltrivalibs_graphics_painter_Bindable__$init$__V($thiz) {
  $thiz.fr(0);
  $thiz.hi(null);
}
function $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V($thiz, idx, value) {
  while ((($thiz.bz().length | 0) <= idx)) {
    $thiz.bz().push(null);
  }
  if ((!($thiz.bz()[idx] === value))) {
    $thiz.bz()[idx] = value;
    $thiz.fr(((1 + $thiz.et()) | 0));
  }
}
function $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V($thiz, idx, pb) {
  while ((($thiz.bn().length | 0) <= idx)) {
    $thiz.bn().push(null);
  }
  var old = $thiz.bn()[idx];
  if ((old === null)) {
    var $x_1 = true;
  } else {
    var x = old.ca;
    var x$2 = pb.ca;
    var $x_1 = (!((x === null) ? (x$2 === null) : (x === x$2)));
  }
  if (((($x_1 || (old.ec !== pb.ec)) || (old.ed !== pb.ed)) || (old.fg !== pb.fg))) {
    $thiz.bn()[idx] = pb;
    $thiz.fr(((1 + $thiz.et()) | 0));
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_BlendState$() {
  this.jL = null;
  this.jK = null;
  $n_Ltrivalibs_graphics_painter_BlendState$ = this;
  this.jL = new ($a_Ltrivalibs_graphics_painter_BlendState())(new ($a_Ltrivalibs_graphics_painter_BlendFn())("src-alpha", "one-minus-src-alpha"), new ($a_Ltrivalibs_graphics_painter_BlendFn())("one", "one-minus-src-alpha"));
  this.jK = new ($a_Ltrivalibs_graphics_painter_BlendState())(new ($a_Ltrivalibs_graphics_painter_BlendFn())("src-alpha", "one"), new ($a_Ltrivalibs_graphics_painter_BlendFn())("one", "one"));
  new ($a_Ltrivalibs_graphics_painter_BlendState())(new ($a_Ltrivalibs_graphics_painter_BlendFn())("dst", "zero"), new ($a_Ltrivalibs_graphics_painter_BlendFn())("dst-alpha", "zero"));
}
$p = $c_Ltrivalibs_graphics_painter_BlendState$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_BlendState$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_BlendState$() {
}
$h_Ltrivalibs_graphics_painter_BlendState$.prototype = $p;
var $d_Ltrivalibs_graphics_painter_BlendState$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_BlendState$, "trivalibs.graphics.painter.BlendState$", ({
  ds: 1
}));
var $n_Ltrivalibs_graphics_painter_BlendState$;
function $m_Ltrivalibs_graphics_painter_BlendState$() {
  if ((!$n_Ltrivalibs_graphics_painter_BlendState$)) {
    $n_Ltrivalibs_graphics_painter_BlendState$ = new $c_Ltrivalibs_graphics_painter_BlendState$();
  }
  return $n_Ltrivalibs_graphics_painter_BlendState$;
}
function $p_Ltrivalibs_graphics_painter_CanvasSurface$__preferredFormat__T($thiz) {
  var gpu = $m_Ltrivalibs_graphics_painter_WebGPU$().lU();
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
$p.n0 = (function(canvas, format) {
  return new $c_Ltrivalibs_graphics_painter_CanvasSurface(canvas, ((format === (void 0)) ? $p_Ltrivalibs_graphics_painter_CanvasSurface$__preferredFormat__T(this) : format));
});
var $d_Ltrivalibs_graphics_painter_CanvasSurface$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_CanvasSurface$, "trivalibs.graphics.painter.CanvasSurface$", ({
  dt: 1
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
  while ((i < $thiz.cB)) {
    var b = $thiz.cC[i];
    if (((format === null) && (b.c5 > 0))) {
      format = b.cD;
    }
    i = ((1 + i) | 0);
  }
  $thiz.gB = format;
}
function $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V($thiz, index, verts, indices, widenTo32) {
  while ((($thiz.cC.length | 0) <= index)) {
    $thiz.cC.push(new $c_Ltrivalibs_graphics_painter_FormBuffers());
  }
  var b = $thiz.cC[index];
  $p_Ltrivalibs_graphics_painter_Form__uploadVertices__Ltrivalibs_graphics_painter_FormBuffers__Ltrivalibs_graphics_buffers_VertexArray__V($thiz, b, verts);
  if ((indices !== null)) {
    $p_Ltrivalibs_graphics_painter_Form__uploadIndices__Ltrivalibs_graphics_painter_FormBuffers__sjs_js_typedarray_TypedArray__Z__V($thiz, b, indices, widenTo32);
  } else {
    b.c5 = 0;
    b.dZ = 0;
  }
}
function $p_Ltrivalibs_graphics_painter_Form__uploadVertices__Ltrivalibs_graphics_painter_FormBuffers__Ltrivalibs_graphics_buffers_VertexArray__V($thiz, b, verts) {
  var data = verts.jx.buffer;
  var size = (data.byteLength | 0);
  var p = ((-4) & ((3 + size) | 0));
  var padded = ((p < 4) ? 4 : p);
  if (((b.c6 === null) || (b.gE < padded))) {
    if ((b.c6 !== null)) {
      b.c6.destroy();
    }
    b.c6 = $thiz.dY.l.createBuffer(({
      "size": padded,
      "usage": 40
    }));
    b.gE = padded;
  }
  $thiz.dY.at.writeBuffer(b.c6, 0.0, $p_Ltrivalibs_graphics_painter_Form__alignedData__sjs_js_typedarray_ArrayBuffer__sjs_js_typedarray_ArrayBuffer($thiz, data));
  b.f5 = size;
  b.da = verts.jy;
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
    b.cD = "uint32";
    var data = u32.buffer;
  } else if ((!(!(raw instanceof Uint16Array)))) {
    count = (raw.length | 0);
    b.cD = "uint16";
    var data = raw.buffer;
  } else {
    count = (raw.length | 0);
    b.cD = "uint32";
    var data = raw.buffer;
  }
  var size = (data.byteLength | 0);
  var p = ((-4) & ((3 + size) | 0));
  var padded = ((p < 4) ? 4 : p);
  if (((b.c4 === null) || (b.gD < padded))) {
    if ((b.c4 !== null)) {
      b.c4.destroy();
    }
    b.c4 = $thiz.dY.l.createBuffer(({
      "size": padded,
      "usage": 24
    }));
    b.gD = padded;
  }
  $thiz.dY.at.writeBuffer(b.c4, 0.0, $p_Ltrivalibs_graphics_painter_Form__alignedData__sjs_js_typedarray_ArrayBuffer__sjs_js_typedarray_ArrayBuffer($thiz, data));
  b.dZ = size;
  b.c5 = count;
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
function $c_Ltrivalibs_graphics_painter_Form(painter) {
  this.dY = null;
  this.cC = null;
  this.cB = 0;
  this.gC = null;
  this.gA = null;
  this.gB = null;
  this.dY = painter;
  this.cC = [];
  this.cB = 0;
  this.gC = "triangle-list";
  this.gA = "ccw";
  this.gB = null;
}
$p = $c_Ltrivalibs_graphics_painter_Form.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Form;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Form() {
}
$h_Ltrivalibs_graphics_painter_Form.prototype = $p;
$p.pf = (function(geometry, vertices, geometries, verticesAll, topology, frontFace) {
  if ((topology !== (void 0))) {
    this.gC = topology;
  }
  if ((frontFace !== (void 0))) {
    this.gA = frontFace;
  }
  if ((geometry !== (void 0))) {
    $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, 0, geometry.gq, geometry.f0, false);
    this.cB = 1;
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((vertices !== (void 0))) {
    $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, 0, vertices, null, false);
    this.cB = 1;
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((geometries !== (void 0))) {
    var use32 = false;
    var i = 0;
    while ((i < (geometries.length | 0))) {
      var idx = geometries[i].f0;
      if (((idx !== null) && (!(!(idx instanceof Uint32Array))))) {
        use32 = true;
      }
      i = ((1 + i) | 0);
    }
    i = 0;
    while ((i < (geometries.length | 0))) {
      var geo = geometries[i];
      $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, i, geo.gq, geo.f0, use32);
      i = ((1 + i) | 0);
    }
    this.cB = (geometries.length | 0);
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((verticesAll !== (void 0))) {
    var i$1 = 0;
    while ((i$1 < (verticesAll.length | 0))) {
      $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, i$1, verticesAll[i$1], null, false);
      i$1 = ((1 + i$1) | 0);
    }
    this.cB = (verticesAll.length | 0);
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Form = new $TypeData().i($c_Ltrivalibs_graphics_painter_Form, "trivalibs.graphics.painter.Form", ({
  du: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_FormBuffers() {
  this.c6 = null;
  this.gE = 0;
  this.f5 = 0;
  this.da = 0;
  this.c4 = null;
  this.gD = 0;
  this.dZ = 0;
  this.c5 = 0;
  this.cD = null;
  this.c6 = null;
  this.gE = 0;
  this.f5 = 0;
  this.da = 0;
  this.c4 = null;
  this.gD = 0;
  this.dZ = 0;
  this.c5 = 0;
  this.cD = "uint16";
}
$p = $c_Ltrivalibs_graphics_painter_FormBuffers.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_FormBuffers;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_FormBuffers() {
}
$h_Ltrivalibs_graphics_painter_FormBuffers.prototype = $p;
var $d_Ltrivalibs_graphics_painter_FormBuffers = new $TypeData().i($c_Ltrivalibs_graphics_painter_FormBuffers, "trivalibs.graphics.painter.FormBuffers", ({
  dv: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter) {
  this.e0 = null;
  this.e0 = [];
}
$p = $c_Ltrivalibs_graphics_painter_InstanceList.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_InstanceList;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_InstanceList() {
}
$h_Ltrivalibs_graphics_painter_InstanceList.prototype = $p;
$p.B = (function() {
  return (this.e0.length | 0);
});
var $d_Ltrivalibs_graphics_painter_InstanceList = new $TypeData().i($c_Ltrivalibs_graphics_painter_InstanceList, "trivalibs.graphics.painter.InstanceList", ({
  dw: 1
}));
function $p_Ltrivalibs_graphics_painter_Painter__fireResize__D__D__V($thiz, w, h) {
  var k = 0;
  while ((k < ($thiz.f9.length | 0))) {
    $thiz.f9[k].lD(w, h);
    k = ((1 + k) | 0);
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade($thiz, attribs, vertBuiltinIn, varyings, fragOut, uniforms, panels, vertWgsl, fragWgsl, helperFns, isLayer) {
  var id = $thiz.cE;
  $thiz.cE = ((1 + $thiz.cE) | 0);
  var groups = (((uniforms.ab.length | 0) === 0) ? [] : [uniforms]);
  var baseWgsl = $m_Ltrivalibs_graphics_shader_schemaGen$().pk(attribs, vertBuiltinIn, varyings, $m_Ltrivalibs_graphics_shader_SchemaFields$().ko, $m_Ltrivalibs_graphics_shader_SchemaFields$().km, fragOut, groups, helperFns, vertWgsl, fragWgsl);
  var panelDecls = $m_Ltrivalibs_graphics_shader_schemaGen$().oI(panels);
  var wgsl = ((panelDecls === "") ? baseWgsl : ((baseWgsl + "\n\n") + panelDecls));
  console.log(wgsl);
  var module = $thiz.l.createShaderModule(({
    "code": wgsl
  }));
  var vbl = (isLayer ? null : $m_Ltrivalibs_graphics_shader_schemaGen$().pL(attribs));
  var panelBgl = $m_Ltrivalibs_graphics_shader_schemaGen$().oH($thiz.l, panels);
  var valueBgl = (((uniforms.ab.length | 0) === 0) ? null : $m_Ltrivalibs_graphics_shader_schemaGen$().nd($thiz.l, groups)[0]);
  var bgls = ((valueBgl === null) ? $p_Ltrivalibs_graphics_painter_Painter__uniformlessLayouts__Ltrivalibs_graphics_painter_GPUBindGroupLayout__sjs_js_Array($thiz, panelBgl) : ((panelBgl !== null) ? [valueBgl, panelBgl] : [valueBgl]));
  return new $c_Ltrivalibs_graphics_painter_Shade(id, module, vbl, valueBgl, panelBgl, $m_Ltrivalibs_graphics_shader_layouts$().ns($thiz.l, bgls), false, $m_Ltrivalibs_graphics_shader_schemaGen$().lY(uniforms), $m_Ltrivalibs_graphics_shader_schemaGen$().lY(panels));
}
function $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V($thiz, panel) {
  if (panel.df) {
    throw new $c_sjs_js_JavaScriptException(Error("Painter.paint: the panel is frozen")).y;
  }
  panel.hr($doubleToInt($thiz.my()), $doubleToInt($thiz.lX()));
  if (panel.hJ()) {
    return (void 0);
  }
  $thiz.md(panel);
}
function $p_Ltrivalibs_graphics_painter_Painter__renderShapeOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Shape__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_Panel__V($thiz, pass, shape, depthTest, multisample, formats, panel) {
  var fmts = ((formats !== null) ? formats : [$thiz.e3]);
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, shape.gP, shape.gM, fmts, depthTest, multisample, shape.ef.gC, shape.gN, shape.ef.gA, shape.ef.gB, false);
  pass.setPipeline(pipeline);
  var form = shape.ef;
  var bufferCount = form.cB;
  var instanceCount = shape.gO.B();
  var runtime = $p_Ltrivalibs_graphics_painter_Painter__runtimeBindingsOf__Ltrivalibs_graphics_painter_Panel__sjs_js_Dictionary($thiz, panel);
  if ((instanceCount === 0)) {
    $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, shape, null, runtime, null);
    var b = 0;
    while ((b < bufferCount)) {
      var buf = form.cC[b];
      if ((buf.da > 0)) {
        pass.setVertexBuffer(0, buf.c6, 0.0, buf.f5);
        if ((buf.c5 > 0)) {
          pass.setIndexBuffer(buf.c4, buf.cD, 0.0, buf.dZ);
          pass.drawIndexed(buf.c5);
        } else {
          pass.draw(buf.da);
        }
      }
      b = ((1 + b) | 0);
    }
  } else {
    var i = 0;
    while ((i < instanceCount)) {
      $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, shape, shape.gO.e0[i], runtime, null);
      var b$2 = 0;
      while ((b$2 < bufferCount)) {
        var buf$2 = form.cC[b$2];
        if ((buf$2.da > 0)) {
          pass.setVertexBuffer(0, buf$2.c6, 0.0, buf$2.f5);
          if ((buf$2.c5 > 0)) {
            pass.setIndexBuffer(buf$2.c4, buf$2.cD, 0.0, buf$2.dZ);
            pass.drawIndexed(buf$2.c5);
          } else {
            pass.draw(buf$2.da);
          }
        }
        b$2 = ((1 + b$2) | 0);
      }
      i = ((1 + i) | 0);
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__renderLayerOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Layer__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_Panel__V($thiz, pass, layer, depthTest, multisample, formats, srcView, panel) {
  var fmts = ((formats !== null) ? formats : [$thiz.e3]);
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, layer.e2, layer.gF, fmts, depthTest, multisample, "triangle-list", "none", "ccw", null, false);
  pass.setPipeline(pipeline);
  var instanceCount = layer.f6.B();
  var runtime = $p_Ltrivalibs_graphics_painter_Painter__runtimeBindingsOf__Ltrivalibs_graphics_painter_Panel__sjs_js_Dictionary($thiz, panel);
  if ((instanceCount === 0)) {
    $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, layer, null, runtime, srcView);
    pass.draw(3);
  } else {
    var i = 0;
    while ((i < instanceCount)) {
      $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, layer, layer.f6.e0[i], runtime, srcView);
      pass.draw(3);
      i = ((1 + i) | 0);
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__runtimeBindingsOf__Ltrivalibs_graphics_painter_Panel__sjs_js_Dictionary($thiz, panel) {
  if ((panel === null)) {
    return null;
  } else {
    var dict = panel.e9;
    var keys = Object.keys(dict);
    return (((keys.length | 0) > 0) ? dict : null);
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__resolveValueSlot__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__O($thiz, shade, i, bindings, inst, runtime) {
  var fromInst = (((inst !== null) && (i < (inst.bz().length | 0))) ? inst.bz()[i] : null);
  if ((fromInst !== null)) {
    return fromInst;
  } else {
    var own = ((i < (bindings.length | 0)) ? bindings[i] : null);
    if ((own !== null)) {
      return own;
    } else {
      if ((runtime !== null)) {
        var key$proxy3 = shade.fi[i];
        var $x_1 = (!(!(!(!runtime.hasOwnProperty(key$proxy3)))));
      } else {
        var $x_1 = false;
      }
      if ($x_1) {
        var key$proxy4 = shade.fi[i];
        return runtime[key$proxy4];
      } else {
        return null;
      }
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__boundPanelSlot__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_PanelBinding($thiz, k, panelBindings, inst) {
  var fromInst = (((inst !== null) && (k < (inst.bn().length | 0))) ? inst.bn()[k] : null);
  return ((fromInst !== null) ? fromInst : ((k < (panelBindings.length | 0)) ? panelBindings[k] : null));
}
function $p_Ltrivalibs_graphics_painter_Painter__fallbackPanelView__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_GPUTextureView($thiz, shade, k, runtime, srcView) {
  if ((runtime !== null)) {
    var key$proxy5 = shade.ee[k];
    var $x_1 = (!(!(!(!runtime.hasOwnProperty(key$proxy5)))));
  } else {
    var $x_1 = false;
  }
  if ($x_1) {
    var key$proxy6 = shade.ee[k];
    var value = runtime[key$proxy6];
    return ((value instanceof $c_Ltrivalibs_graphics_painter_PanelBinding) ? $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, value) : value.K[0].gR);
  } else {
    return ((k === 0) ? srcView : null);
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, pb) {
  return (pb.fg ? pb.ca.nx() : ((pb.ed < 0) ? pb.ca.K[pb.ec].gR : pb.ca.K[pb.ec].au[pb.ed]));
}
function $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, x, inst, runtime, srcView) {
  var shade = x.mh();
  if ((runtime !== null)) {
    var vg = $p_Ltrivalibs_graphics_painter_Painter__buildValueBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.bz(), inst, runtime);
    if ((vg !== null)) {
      pass.setBindGroup(0, vg);
    } else if ((shade.dl !== null)) {
      pass.setBindGroup(0, $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroup__Ltrivalibs_graphics_painter_GPUBindGroup($thiz));
    }
    var pg = $p_Ltrivalibs_graphics_painter_Painter__buildPanelBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.bn(), inst, runtime, srcView, null);
    if ((pg !== null)) {
      pass.setBindGroup(1, pg);
    }
  } else {
    var owner = ((inst !== null) ? inst : x);
    if ((owner.hh() === null)) {
      owner.hi(new $c_Ltrivalibs_graphics_painter_BindCache());
    }
    var x$proxy12 = owner.hh();
    var ownVersion = owner.et();
    var parentVersion = ((inst !== null) ? x.et() : 0);
    if (((x$proxy12.gw !== ownVersion) || (x$proxy12.gv !== parentVersion))) {
      x$proxy12.gu = $p_Ltrivalibs_graphics_painter_Painter__buildValueBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.bz(), inst, null);
      x$proxy12.gw = ownVersion;
      x$proxy12.gv = parentVersion;
    }
    var vg$2 = x$proxy12.gu;
    if ((vg$2 !== null)) {
      pass.setBindGroup(0, vg$2);
    } else if ((shade.dl !== null)) {
      pass.setBindGroup(0, $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroup__Ltrivalibs_graphics_painter_GPUBindGroup($thiz));
    }
    if ((((x$proxy12.gt !== ownVersion) || (x$proxy12.gs !== parentVersion)) || (!$p_Ltrivalibs_graphics_painter_Painter__panelViewsCurrent__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUTextureView__Z($thiz, x$proxy12, srcView)))) {
      x$proxy12.gr = $p_Ltrivalibs_graphics_painter_Painter__buildPanelBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.bn(), inst, null, srcView, x$proxy12);
      x$proxy12.gt = ownVersion;
      x$proxy12.gs = parentVersion;
    }
    var pg$2 = x$proxy12.gr;
    if ((pg$2 !== null)) {
      pass.setBindGroup(1, pg$2);
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__panelViewsCurrent__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUTextureView__Z($thiz, c, srcView) {
  var builtSrc = c.f3;
  var current = ((builtSrc === null) || (builtSrc === srcView));
  var k = 0;
  while ((current && (k < (c.d9.length | 0)))) {
    var p = c.d9[k];
    if (((p !== null) && (p.e5 !== (c.dX[k] | 0)))) {
      current = false;
    }
    k = ((1 + k) | 0);
  }
  return current;
}
function $p_Ltrivalibs_graphics_painter_Painter__buildValueBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, bindings, inst, runtime) {
  if ((shade.gK === null)) {
    return null;
  } else {
    var names = shade.fi;
    var entries = [];
    var i = 0;
    while ((i < (names.length | 0))) {
      var b = $p_Ltrivalibs_graphics_painter_Painter__resolveValueSlot__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__O($thiz, shade, i, bindings, inst, runtime);
      if ((b === null)) {
        var message$proxy2 = $p_Ltrivalibs_graphics_painter_Painter__missingBindingMessage__T__T($thiz, names[i]);
        throw new $c_sjs_js_JavaScriptException(Error(message$proxy2)).y;
      }
      entries.push($p_Ltrivalibs_graphics_painter_Painter__bindingEntry__I__O__sjs_js_Dynamic($thiz, i, b));
      i = ((1 + i) | 0);
    }
    var $x_1 = $thiz.l;
    var _2 = shade.gK;
    return $x_1.createBindGroup(({
      "layout": _2,
      "entries": entries
    }));
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__buildPanelBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, panelBindings, inst, runtime, srcView, cache) {
  if ((shade.dl === null)) {
    return null;
  } else {
    var names = shade.ee;
    if ((cache !== null)) {
      cache.d9.length = (names.length | 0);
      cache.dX.length = (names.length | 0);
      cache.f3 = null;
    }
    var entries = [];
    var k = 0;
    while ((k < (names.length | 0))) {
      var pb = $p_Ltrivalibs_graphics_painter_Painter__boundPanelSlot__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_PanelBinding($thiz, k, panelBindings, inst);
      var view = ((pb !== null) ? $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, pb) : $p_Ltrivalibs_graphics_painter_Painter__fallbackPanelView__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_GPUTextureView($thiz, shade, k, runtime, srcView));
      if ((view === null)) {
        var message$proxy3 = $p_Ltrivalibs_graphics_painter_Painter__missingBindingMessage__T__T($thiz, names[k]);
        throw new $c_sjs_js_JavaScriptException(Error(message$proxy3)).y;
      }
      if ((cache !== null)) {
        if ((pb !== null)) {
          cache.d9[k] = pb.ca;
          cache.dX[k] = pb.ca.e5;
        } else {
          cache.d9[k] = null;
          cache.dX[k] = 0;
          cache.f3 = view;
        }
      }
      var value = k;
      entries.push(({
        "binding": value,
        "resource": view
      }));
      k = ((1 + k) | 0);
    }
    var $x_1 = $thiz.l;
    var _2 = shade.dl;
    return $x_1.createBindGroup(({
      "layout": _2,
      "entries": entries
    }));
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__missingBindingMessage__T__T($thiz, name) {
  return (("Painter: '" + name) + "' is not bound. Bind it on the shape or layer, its instance, or the panel.");
}
function $p_Ltrivalibs_graphics_painter_Painter__bindingEntry__I__O__sjs_js_Dynamic($thiz, i, b) {
  if ((b instanceof $c_Ltrivalibs_graphics_buffers_BufferBinding)) {
    var _2 = b.gp;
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
function $p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, shade, blendState, formats, depthTest, multisample, topology, cullMode, frontFace, indexFormat, depthAlways) {
  var stripIndexFormat = (((indexFormat !== null) && ((topology === "triangle-strip") || (topology === "line-strip"))) ? indexFormat : null);
  var stripKey = ((stripIndexFormat === null) ? "" : ((stripIndexFormat === "uint32") ? "4" : "2"));
  var depthKey = ((!depthTest) ? "n" : (depthAlways ? "a" : "l"));
  var key = (((((((((((((((shade.kc + "|") + $p_Ltrivalibs_graphics_painter_Painter__blendKeyStr__Ltrivalibs_graphics_painter_BlendState__T($thiz, blendState)) + "|") + formats.join(",")) + "|") + depthKey) + "|") + multisample) + "|") + topology) + "|") + cullMode) + "|") + frontFace) + stripKey);
  var cached = $thiz.gJ[key];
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
    if ((shade.gL !== null)) {
      var _2 = shade.fh;
      var _2$1 = [shade.gL];
      var vertexDescriptor = ({
        "module": _2,
        "entryPoint": "vs_main",
        "buffers": _2$1
      });
    } else {
      var _2$2 = shade.fh;
      var vertexDescriptor = ({
        "module": _2$2,
        "entryPoint": "vs_main"
      });
    }
    var _2$3 = shade.kd;
    var _2$4 = shade.fh;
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
    var p = $thiz.l.createRenderPipeline(desc);
    $thiz.gJ[key] = p;
    return p;
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.k9)) {
    $thiz.k8 = $thiz.hG("linear", "linear", "linear", "clamp-to-edge", (void 0), (void 0), 1);
    $thiz.k9 = true;
  }
  return $thiz.k8;
}
function $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.k3)) {
    var $x_2 = $thiz.l;
    var _2 = [];
    var $x_1 = $x_2.createBindGroupLayout(({
      "entries": _2
    }));
    $thiz.k2 = $x_1;
    $thiz.k3 = true;
  }
  return $thiz.k2;
}
function $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroup__Ltrivalibs_graphics_painter_GPUBindGroup($thiz) {
  if ((!$thiz.k4)) {
    var $x_2 = $thiz.l;
    var _2 = $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
    var _2$1 = [];
    var $x_1 = $x_2.createBindGroup(({
      "layout": _2,
      "entries": _2$1
    }));
    $thiz.k1 = $x_1;
    $thiz.k4 = true;
  }
  return $thiz.k1;
}
function $p_Ltrivalibs_graphics_painter_Painter__uniformlessLayouts__Ltrivalibs_graphics_painter_GPUBindGroupLayout__sjs_js_Array($thiz, panelBgl) {
  return ((panelBgl !== null) ? [$p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz), panelBgl] : []);
}
function $p_Ltrivalibs_graphics_painter_Painter__blitSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.jW)) {
    $thiz.jV = $thiz.l.createSampler(({
      "magFilter": "nearest",
      "minFilter": "nearest"
    }));
    $thiz.jW = true;
  }
  return $thiz.jV;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.jQ)) {
    var $x_2 = $thiz.l;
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
    $thiz.jP = $x_1;
    $thiz.jQ = true;
  }
  return $thiz.jP;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitModule__Ltrivalibs_graphics_painter_GPUShaderModule($thiz) {
  if ((!$thiz.jS)) {
    $thiz.jR = $thiz.l.createShaderModule(({
      "code": "\nstruct VsOut {\n  @builtin(position) pos: vec4f,\n  @location(0) uv: vec2f,\n}\n\n@vertex\nfn vs_main(@builtin(vertex_index) vi: u32) -> VsOut {\n  let x = f32((vi << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(vi & 2u) * 2.0 - 1.0;\n  var out: VsOut;\n  out.pos = vec4f(x, y, 0.0, 1.0);\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  return out;\n}\n\n@group(0) @binding(0) var blit_texture: texture_2d<f32>;\n@group(0) @binding(1) var blit_sampler: sampler;\n\n@fragment\nfn fs_main(in: VsOut) -> @location(0) vec4f {\n  return textureSample(blit_texture, blit_sampler, in.uv);\n}\n"
    }));
    $thiz.jS = true;
  }
  return $thiz.jR;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitPipelineLayout__Ltrivalibs_graphics_painter_GPUPipelineLayout($thiz) {
  if ((!$thiz.jU)) {
    var $x_2 = $thiz.l;
    var _2 = [$p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz)];
    var $x_1 = $x_2.createPipelineLayout(({
      "bindGroupLayouts": _2
    }));
    $thiz.jT = $x_1;
    $thiz.jU = true;
  }
  return $thiz.jT;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, format) {
  var cached = $thiz.gG[format];
  if ((cached !== (void 0))) {
    return cached;
  } else {
    var $x_1 = $thiz.l;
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
    $thiz.gG[format] = p;
    return p;
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__sourceShade__Ltrivalibs_graphics_painter_Shade($thiz) {
  if ((!$thiz.kb)) {
    var id = $thiz.cE;
    $thiz.cE = ((1 + $thiz.cE) | 0);
    $thiz.ka = new $c_Ltrivalibs_graphics_painter_Shade(id, $p_Ltrivalibs_graphics_painter_Painter__blitModule__Ltrivalibs_graphics_painter_GPUShaderModule($thiz), null, null, null, $p_Ltrivalibs_graphics_painter_Painter__blitPipelineLayout__Ltrivalibs_graphics_painter_GPUPipelineLayout($thiz), false, ({}), ({}));
    $thiz.kb = true;
  }
  return $thiz.ka;
}
function $p_Ltrivalibs_graphics_painter_Painter__drawSource__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Panel__Z__sjs_js_Array__V($thiz, pass, panel, multisample, formats) {
  var group = panel.ff;
  if ((group === null)) {
    if (((panel.cI === "rgba32float") && (!(!(!$thiz.l.features.has("float32-filterable")))))) {
      throw new $c_sjs_js_JavaScriptException(Error("Panel: drawing an rgba32float source needs the device feature 'float32-filterable'. Pass requiredFeatures = Arr(\"float32-filterable\") to Painter.init, use rgba16float, or keep the panel on the direct path (source size and format, no shapes or layers).")).y;
    }
    var $x_1 = $thiz.l;
    var _2 = $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
    var x$proxy13 = panel.eb;
    var _2$1 = $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz);
    var _2$2 = [({
      "binding": 0,
      "resource": x$proxy13
    }), ({
      "binding": 1,
      "resource": _2$1
    })];
    group = $x_1.createBindGroup(({
      "layout": _2,
      "entries": _2$2
    }));
    panel.ff = group;
  }
  pass.setPipeline($p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, $p_Ltrivalibs_graphics_painter_Painter__sourceShade__Ltrivalibs_graphics_painter_Shade($thiz), panel.fe, formats, panel.c8, multisample, "triangle-list", "none", "ccw", null, true));
  pass.setBindGroup(0, group);
  pass.draw(3);
}
function $p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.jY)) {
    var $x_2 = $thiz.l;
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
    $thiz.jX = $x_1;
    $thiz.jY = true;
  }
  return $thiz.jX;
}
function $p_Ltrivalibs_graphics_painter_Painter__depthResolvePipeline__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz) {
  if ((!$thiz.k0)) {
    var module = $thiz.l.createShaderModule(({
      "code": "\n@group(0) @binding(0) var ms_depth: texture_depth_multisampled_2d;\n\n@vertex\nfn vs_main(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4f {\n  let x = f32((vi << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(vi & 2u) * 2.0 - 1.0;\n  return vec4f(x, y, 0.0, 1.0);\n}\n\n@fragment\nfn fs_main(@builtin(position) pos: vec4f) -> @builtin(frag_depth) f32 {\n  return textureLoad(ms_depth, vec2i(pos.xy), 0);\n}\n"
    }));
    var $x_1 = $thiz.l;
    var _2 = [$p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz)];
    var pl = $x_1.createPipelineLayout(({
      "bindGroupLayouts": _2
    }));
    var $x_3 = $thiz.l;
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
    $thiz.jZ = $x_2;
    $thiz.k0 = true;
  }
  return $thiz.jZ;
}
function $p_Ltrivalibs_graphics_painter_Painter__resolvePanelDepth__Ltrivalibs_graphics_painter_Panel__V($thiz, panel) {
  var encoder = $thiz.l.createCommandEncoder();
  var _2 = [];
  var _2$1 = panel.pa();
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
  var $x_1 = $thiz.l;
  var _2$3 = $p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
  var _2$4 = panel.lK();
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
  $thiz.at.submit([encoder.finish()]);
}
function $p_Ltrivalibs_graphics_painter_Painter__mipBlitSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.k7)) {
    $thiz.k6 = $thiz.l.createSampler(({
      "magFilter": "linear",
      "minFilter": "linear"
    }));
    $thiz.k7 = true;
  }
  return $thiz.k6;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Painter(device, surface, adapter, gpu) {
  this.l = null;
  this.c7 = null;
  this.jO = null;
  this.k5 = null;
  this.at = null;
  this.e3 = null;
  this.cE = 0;
  this.f9 = null;
  this.gI = 0;
  this.gH = 0;
  this.gJ = null;
  this.gG = null;
  this.k8 = null;
  this.k9 = false;
  this.k2 = null;
  this.k3 = false;
  this.k1 = null;
  this.k4 = false;
  this.jV = null;
  this.jW = false;
  this.jP = null;
  this.jQ = false;
  this.jR = null;
  this.jS = false;
  this.jT = null;
  this.jU = false;
  this.ka = null;
  this.kb = false;
  this.jX = null;
  this.jY = false;
  this.jZ = null;
  this.k0 = false;
  this.k6 = null;
  this.k7 = false;
  this.l = device;
  this.c7 = surface;
  this.jO = adapter;
  this.k5 = gpu;
  this.at = device.queue;
  if ((adapter !== null)) {
    adapter.info;
  }
  this.e3 = surface.gy;
  this.cE = 0;
  this.f9 = [];
  this.gI = 0;
  this.gH = 0;
  this.gJ = ({});
  this.gG = ({});
}
$p = $c_Ltrivalibs_graphics_painter_Painter.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Painter;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Painter() {
}
$h_Ltrivalibs_graphics_painter_Painter.prototype = $p;
$p.nl = (function() {
  var x1 = this.c7;
  if ((x1 instanceof $c_Ltrivalibs_graphics_painter_CanvasSurface)) {
    return x1.as;
  }
  throw new $c_sjs_js_JavaScriptException(Error("Painter.canvas: this painter has no canvas")).y;
});
$p.oa = (function() {
  this.c7.np(this);
  this.c7.oC(((arg1$2, arg2$2) => {
    $p_Ltrivalibs_graphics_painter_Painter__fireResize__D__D__V(this, (arg1$2 | 0), (arg2$2 | 0));
  }));
});
$p.my = (function() {
  return ((this.gI > 0) ? this.gI : this.c7.pN());
});
$p.lX = (function() {
  return ((this.gH > 0) ? this.gH : this.c7.o5());
});
$p.oB = (function(cb) {
  this.f9.push(cb);
  cb.lD(this.my(), this.lX());
});
$p.hG = (function(magFilter, minFilter, mipmapFilter, addressMode, addressModeU, addressModeV, maxAnisotropy) {
  var $x_1 = this.l;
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
$p.ht = (function(geometry, vertices, geometries, verticesAll, topology, frontFace) {
  return new $c_Ltrivalibs_graphics_painter_Form(this).pf(geometry, vertices, geometries, verticesAll, topology, frontFace);
});
$p.cU = (function(form, shade, cullMode, blendState) {
  return new $c_Ltrivalibs_graphics_painter_Shape(this, form, shade).ph(cullMode, blendState);
});
$p.cS = (function(shade, blendState, mipSource, mipTarget) {
  return new $c_Ltrivalibs_graphics_painter_Layer(this, shade).pg(blendState, mipSource, mipTarget);
});
$p.ck = (function(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha) {
  return new $c_Ltrivalibs_graphics_painter_Panel(this).eE(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha);
});
$p.pl = (function(panel) {
  var encoder = this.l.createCommandEncoder();
  this.ne(encoder, panel, this.c7.nv(), this.e3);
  this.c7.oS(encoder);
});
$p.md = (function(panel) {
  var msaa = panel.cG;
  var encoder = this.l.createCommandEncoder();
  var panelFormats = panel.dw();
  var colorAttachments = [];
  var t = 0;
  while ((t < panel.mn())) {
    if ((panel.fa !== null)) {
      var x$proxy4 = panel.fa;
      if (msaa) {
        var _2 = panel.m5(t);
        var TextureViewBundle_this = panel.K[t];
        var _2$1 = TextureViewBundle_this.au[0];
        var value = x$proxy4.aY;
        var value$1 = x$proxy4.aO;
        var value$2 = x$proxy4.aP;
        var value$3 = x$proxy4.aN;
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
        var TextureViewBundle_this$2 = panel.K[t];
        var _2$3 = TextureViewBundle_this$2.au[0];
        var value$4 = x$proxy4.aY;
        var value$5 = x$proxy4.aO;
        var value$6 = x$proxy4.aP;
        var value$7 = x$proxy4.aN;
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
      var _2$5 = panel.m5(t);
      var TextureViewBundle_this$3 = panel.K[t];
      var _2$6 = TextureViewBundle_this$3.au[0];
      var attachment = ({
        "view": _2$5,
        "resolveTarget": _2$6,
        "loadOp": "load",
        "storeOp": "store"
      });
    } else {
      var TextureViewBundle_this$4 = panel.K[t];
      var _2$7 = TextureViewBundle_this$4.au[0];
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
  if (panel.c8) {
    var _2$8 = panel.lK();
    passDesc.depthStencilAttachment = ({
      "view": _2$8,
      "depthLoadOp": "clear",
      "depthStoreOp": "store",
      "depthClearValue": 1.0
    });
  }
  var shapePass = encoder.beginRenderPass(passDesc);
  if (panel.nF()) {
    $p_Ltrivalibs_graphics_painter_Painter__drawSource__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Panel__Z__sjs_js_Array__V(this, shapePass, panel, msaa, panelFormats);
  }
  var i = 0;
  while ((i < (panel.ea.length | 0))) {
    $p_Ltrivalibs_graphics_painter_Painter__renderShapeOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Shape__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_Panel__V(this, shapePass, panel.ea[i], panel.c8, msaa, panelFormats, panel);
    i = ((1 + i) | 0);
  }
  shapePass.end();
  this.at.submit([encoder.finish()]);
  if (panel.e6) {
    $p_Ltrivalibs_graphics_painter_Painter__resolvePanelDepth__Ltrivalibs_graphics_painter_Panel__V(this, panel);
  }
  var curEncoder = null;
  var curPass = null;
  var j = 0;
  while ((j < (panel.bu.length | 0))) {
    var layer = panel.bu[j];
    var needsPingPong = layer.oQ(panel);
    if ((layer.e1 >= 0)) {
      if ((curPass !== null)) {
        curPass.end();
        this.at.submit([curEncoder.finish()]);
        curPass = null;
      }
      var mipDstView = panel.K[0].au[layer.e1];
      var mipSrcView = ((layer.f7 >= 0) ? panel.K[0].au[layer.f7] : panel.hN());
      var enc = this.l.createCommandEncoder();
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
      this.at.submit([enc.finish()]);
    } else if (needsPingPong) {
      if ((curPass !== null)) {
        curPass.end();
        this.at.submit([curEncoder.finish()]);
        curPass = null;
      }
      var enc$2 = this.l.createCommandEncoder();
      var _2$10 = panel.oP();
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
      $p_Ltrivalibs_graphics_painter_Painter__renderLayerOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Layer__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_Panel__V(this, ppPass, layer, false, false, panelFormats, panel.hN(), panel);
      ppPass.end();
      this.at.submit([enc$2.finish()]);
      panel.py();
    } else {
      if ((curPass === null)) {
        curEncoder = this.l.createCommandEncoder();
        var $x_1 = curEncoder;
        var _2$13 = panel.hN();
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
    this.at.submit([curEncoder.finish()]);
  }
  var hasMipTargetLayers = false;
  var mi = 0;
  while ((mi < (panel.bu.length | 0))) {
    if ((panel.bu[mi].e1 >= 0)) {
      hasMipTargetLayers = true;
    }
    mi = ((1 + mi) | 0);
  }
  if (((panel.ez() > 1) && (!hasMipTargetLayers))) {
    this.hv(panel);
  }
});
$p.ne = (function(encoder, panel, dst, dstFormat) {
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
  var bundle = panel.K[0];
  var group = bundle.gQ;
  if ((group === null)) {
    var $x_1 = this.l;
    var _2$3 = $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout(this);
    var _2$4 = bundle.au[0];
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
    bundle.gQ = group;
  }
  pass.setPipeline($p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline(this, dstFormat));
  pass.setBindGroup(0, group);
  pass.draw(3);
  pass.end();
});
$p.hv = (function(panel) {
  var mipCount = panel.ez();
  if ((mipCount <= 1)) {
    return (void 0);
  }
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline(this, panel.dw()[0]);
  var i = 1;
  while ((i < mipCount)) {
    var srcView = panel.K[0].au[((i - 1) | 0)];
    var dstView = panel.K[0].au[i];
    var encoder = this.l.createCommandEncoder();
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
    var $x_1 = this.l;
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
    this.at.submit([encoder.finish()]);
    i = ((1 + i) | 0);
  }
});
Object.defineProperty($p, "adapter", ({
  "get": (function() {
    return this.jO;
  }),
  "configurable": true
}));
Object.defineProperty($p, "gpu", ({
  "get": (function() {
    return this.k5;
  }),
  "configurable": true
}));
var $d_Ltrivalibs_graphics_painter_Painter = new $TypeData().i($c_Ltrivalibs_graphics_painter_Painter, "trivalibs.graphics.painter.Painter", ({
  dy: 1
}));
function $p_Ltrivalibs_graphics_painter_Painter$__createPainter__Ltrivalibs_graphics_painter_GPUDevice__Ltrivalibs_graphics_painter_Surface__Ltrivalibs_graphics_painter_GPUAdapter__Ltrivalibs_graphics_painter_GPU__Ltrivalibs_graphics_painter_Painter($thiz, device, surface, adapter, gpu) {
  var painter = new $c_Ltrivalibs_graphics_painter_Painter(device, surface, adapter, gpu);
  painter.oa();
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
$p.o9 = (function(canvas) {
  var maybeGpu = $m_Ltrivalibs_graphics_painter_WebGPU$().lU();
  if ((maybeGpu === (void 0))) {
    return Promise.reject(Error("WebGPU is not supported"));
  } else {
    var surface = $m_Ltrivalibs_graphics_painter_CanvasSurface$().n0(canvas, maybeGpu.getPreferredCanvasFormat());
    var promise$proxy2 = $m_Ltrivalibs_graphics_painter_WebGPU$().p7(maybeGpu, (void 0), false, (void 0), false);
    var f$proxy16 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((adapter$2) => {
      var promise$proxy1 = $m_Ltrivalibs_graphics_painter_WebGPU$().p8(adapter$2, (void 0), (void 0));
      var f$proxy15 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((device$2) => $p_Ltrivalibs_graphics_painter_Painter$__createPainter__Ltrivalibs_graphics_painter_GPUDevice__Ltrivalibs_graphics_painter_Surface__Ltrivalibs_graphics_painter_GPUAdapter__Ltrivalibs_graphics_painter_GPU__Ltrivalibs_graphics_painter_Painter(this, device$2, surface, adapter$2, maybeGpu)));
      return promise$proxy1.then($m_sjs_js_Any$().dx(f$proxy15));
    }));
    return promise$proxy2.then($m_sjs_js_Any$().dx(f$proxy16));
  }
});
$p.o8 = (function(canvas, setup) {
  var promise$proxy3 = this.o9(canvas);
  return promise$proxy3.then($m_sjs_js_Any$().dx(setup));
});
var $d_Ltrivalibs_graphics_painter_Painter$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_Painter$, "trivalibs.graphics.painter.Painter$", ({
  dz: 1
}));
var $n_Ltrivalibs_graphics_painter_Painter$;
function $m_Ltrivalibs_graphics_painter_Painter$() {
  if ((!$n_Ltrivalibs_graphics_painter_Painter$)) {
    $n_Ltrivalibs_graphics_painter_Painter$ = new $c_Ltrivalibs_graphics_painter_Painter$();
  }
  return $n_Ltrivalibs_graphics_painter_Painter$;
}
function $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V($thiz) {
  $thiz.eH();
  if (($thiz.aZ !== null)) {
    $thiz.aZ.destroy();
  }
  if (($thiz.dh !== null)) {
    $thiz.dh.destroy();
  }
  var depthUsage = ($thiz.cF ? 20 : 16);
  var $x_1 = $thiz.ah.l;
  var value = $thiz.dd;
  var value$1 = $thiz.dc;
  var _2 = ({
    "width": value,
    "height": value$1
  });
  var _2$1 = ($thiz.cG ? 4 : 1);
  var depthTex = $x_1.createTexture(({
    "size": _2,
    "format": "depth24plus",
    "usage": depthUsage,
    "sampleCount": _2$1
  }));
  $thiz.aZ = depthTex;
  $thiz.de = depthTex.createView();
  if (($thiz.cF && $thiz.cG)) {
    var $x_2 = $thiz.ah.l;
    var value$2 = $thiz.dd;
    var value$3 = $thiz.dc;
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
    $thiz.dh = resTex;
    $thiz.di = resTex.createView();
    $thiz.e6 = true;
  } else {
    $thiz.dh = null;
    $thiz.di = null;
    $thiz.e6 = false;
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz) {
  var i = 0;
  while ((i < ($thiz.bu.length | 0))) {
    if ($thiz.bu[i].m2()) {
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
  return ((((((((((($thiz.b0.length | 0) > 0) ? $thiz.b0.join(",") : ($thiz.b1 ? $thiz.cH : "preferred")) + "|") + $thiz.cG) + "|") + $thiz.c8) + "|") + $thiz.dg) + "|") + $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz));
}
function $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz) {
  return ($thiz.b1 ? 23 : 20);
}
function $p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z($thiz, w, h) {
  return ((((w !== $thiz.dd) || (h !== $thiz.dc)) || $thiz.e8) || (($thiz.e4 & $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz)) !== $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz)));
}
function $p_Ltrivalibs_graphics_painter_Panel__reallocate__I__I__V($thiz, w, h) {
  var d = 0;
  while ((d < ($thiz.ai.length | 0))) {
    $thiz.ai[d].destroy();
    d = ((1 + d) | 0);
  }
  d = 0;
  while ((d < ($thiz.c9.length | 0))) {
    $thiz.c9[d].destroy();
    d = ((1 + d) | 0);
  }
  if (((!$thiz.c8) && ($thiz.aZ !== null))) {
    $thiz.aZ.destroy();
    $thiz.aZ = null;
    $thiz.de = null;
  }
  $thiz.dd = w;
  $thiz.dc = h;
  $thiz.e4 = $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz);
  $thiz.e8 = false;
  var mipCount = $thiz.ez();
  var fmts = $thiz.dw();
  var hasPong = $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz);
  $thiz.ai = [];
  $thiz.K = [];
  $thiz.c9 = [];
  $thiz.e7 = [];
  var i = 0;
  while ((i < (fmts.length | 0))) {
    var fmt = fmts[i];
    var $x_1 = $thiz.ah.l;
    var _2 = ({
      "width": w,
      "height": h
    });
    var value = $thiz.e4;
    var tex = $x_1.createTexture(({
      "size": _2,
      "format": fmt,
      "usage": value,
      "mipLevelCount": mipCount
    }));
    $thiz.ai.push(tex);
    $thiz.K.push($p_Ltrivalibs_graphics_painter_Panel__buildViews__Ltrivalibs_graphics_painter_GPUTexture__I__Ltrivalibs_graphics_painter_TextureViewBundle($thiz, tex, mipCount));
    if ($thiz.cG) {
      var $x_2 = $thiz.ah.l;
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
      $thiz.c9.push(msaaTex);
      $thiz.e7.push(msaaTex.createView());
    }
    i = ((1 + i) | 0);
  }
  if (hasPong) {
    var $x_3 = $thiz.ah.l;
    var _2$2 = ({
      "width": w,
      "height": h
    });
    var f$proxy6 = fmts[0];
    var value$1 = $thiz.e4;
    var pongTex = $x_3.createTexture(({
      "size": _2$2,
      "format": f$proxy6,
      "usage": value$1,
      "mipLevelCount": mipCount
    }));
    $thiz.ai.push(pongTex);
    $thiz.K.push($p_Ltrivalibs_graphics_painter_Panel__buildViews__Ltrivalibs_graphics_painter_GPUTexture__I__Ltrivalibs_graphics_painter_TextureViewBundle($thiz, pongTex, mipCount));
  }
  if ($thiz.c8) {
    $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V($thiz);
  }
  $thiz.eH();
}
function $p_Ltrivalibs_graphics_painter_Panel__noteSource__sjs_js_Object__V($thiz, source) {
  $thiz.b1 = true;
  if ($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().m0(source)) {
    $m_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$().pJ(source, "Panel.set(source)");
    $thiz.b3 = (source.width | 0);
    $thiz.b2 = (source.height | 0);
    $thiz.cH = source.format;
    $thiz.cI = $thiz.cH;
  } else {
    $thiz.b3 = $p_Ltrivalibs_graphics_painter_sources$package$TextureSource$__size__sjs_js_Object__T__T__T__T__I($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$(), source, "videoWidth", "naturalWidth", "displayWidth", "width");
    $thiz.b2 = $p_Ltrivalibs_graphics_painter_sources$package$TextureSource$__size__sjs_js_Object__T__T__T__T__I($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$(), source, "videoHeight", "naturalHeight", "displayHeight", "height");
    if ((($thiz.b3 <= 0) || ($thiz.b2 <= 0))) {
      throw new $c_sjs_js_JavaScriptException(Error("Panel.set(source): the image has no size yet \u2014 an <img> still loading, or a <video> before its first frame")).y;
    }
    $thiz.cH = "rgba8unorm";
    $thiz.cI = $thiz.dw()[0];
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__uploadSource__sjs_js_Object__V($thiz, source) {
  if ($thiz.fv()) {
    $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
    $thiz.bv = false;
    $thiz.hr(0, 0);
    $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().mq($thiz.ah.at, source, $thiz.ai[0], $thiz.b3, $thiz.b2, $thiz.fb, $thiz.fd);
    $thiz.bv = true;
    if (($thiz.ez() > 1)) {
      $thiz.ah.hv($thiz);
    }
  } else {
    $thiz.bv = false;
    var current = $thiz.bg;
    if (((((current === null) || ((current.width | 0) !== $thiz.b3)) || ((current.height | 0) !== $thiz.b2)) || (current.format !== $thiz.cI))) {
      $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
      var $x_1 = $thiz.ah.l;
      var value = $thiz.b3;
      var value$1 = $thiz.b2;
      var _2 = ({
        "width": value,
        "height": value$1
      });
      var f$proxy9 = $thiz.cI;
      var tex = $x_1.createTexture(({
        "size": _2,
        "format": f$proxy9,
        "usage": 23
      }));
      $thiz.bg = tex;
      $thiz.eb = tex.createView();
    }
    $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().mq($thiz.ah.at, source, $thiz.bg, $thiz.b3, $thiz.b2, $thiz.fb, $thiz.fd);
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__releaseSource__V($thiz) {
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.bv = false;
}
function $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz) {
  if (($thiz.bg !== null)) {
    $thiz.bg.destroy();
  }
  $thiz.bg = null;
  $thiz.eb = null;
  $thiz.ff = null;
}
function $p_Ltrivalibs_graphics_painter_Panel__adoptSlot0AsSource__V($thiz) {
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.bg = $thiz.ai.shift();
  var TextureViewBundle_this = $thiz.K.shift();
  $thiz.eb = TextureViewBundle_this.au[0];
  $thiz.bv = false;
  $thiz.e8 = true;
  $thiz.eH();
}
function $p_Ltrivalibs_graphics_painter_Panel__restoreSourceToSlot0__V($thiz) {
  var encoder = $thiz.ah.l.createCommandEncoder();
  var x$proxy11 = $thiz.bg;
  var _2 = $thiz.ai[0];
  var value = $thiz.b3;
  var value$1 = $thiz.b2;
  encoder.copyTextureToTexture(({
    "texture": x$proxy11
  }), ({
    "texture": _2
  }), ({
    "width": value,
    "height": value$1
  }));
  $thiz.ah.at.submit([encoder.finish()]);
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.bv = true;
  if (($thiz.ez() > 1)) {
    $thiz.ah.hv($thiz);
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
  this.ah = null;
  this.dk = 0;
  this.dj = 0;
  this.fa = null;
  this.c8 = false;
  this.cG = false;
  this.dg = 0;
  this.b0 = null;
  this.ea = null;
  this.bu = null;
  this.fe = null;
  this.fc = false;
  this.fb = false;
  this.fd = false;
  this.e9 = null;
  this.e5 = 0;
  this.ai = null;
  this.K = null;
  this.aZ = null;
  this.de = null;
  this.cF = false;
  this.dh = null;
  this.di = null;
  this.e6 = false;
  this.c9 = null;
  this.e7 = null;
  this.dd = 0;
  this.dc = 0;
  this.e4 = 0;
  this.e8 = false;
  this.df = false;
  this.b1 = false;
  this.b3 = 0;
  this.b2 = 0;
  this.cH = null;
  this.cI = null;
  this.bv = false;
  this.bg = null;
  this.eb = null;
  this.ff = null;
  this.ah = painter;
  this.dk = 0;
  this.dj = 0;
  this.fa = null;
  this.c8 = false;
  this.cG = false;
  this.dg = 1;
  this.b0 = [];
  this.ea = [];
  this.bu = [];
  this.fe = null;
  this.fc = false;
  this.fb = false;
  this.fd = false;
  this.e9 = ({});
  this.e5 = 0;
  this.ai = [];
  this.K = [];
  this.aZ = null;
  this.de = null;
  this.cF = false;
  this.dh = null;
  this.di = null;
  this.e6 = false;
  this.c9 = [];
  this.e7 = [];
  this.dd = 0;
  this.dc = 0;
  this.e4 = 0;
  this.e8 = false;
  this.df = false;
  this.b1 = false;
  this.b3 = 0;
  this.b2 = 0;
  this.cH = "rgba8unorm";
  this.cI = "rgba8unorm";
  this.bv = false;
  this.bg = null;
  this.eb = null;
  this.ff = null;
}
$p = $c_Ltrivalibs_graphics_painter_Panel.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Panel;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Panel() {
}
$h_Ltrivalibs_graphics_painter_Panel.prototype = $p;
$p.ez = (function() {
  if ((this.dg === 0)) {
    var p$proxy1 = this.dd;
    var other$proxy1 = this.dc;
    var maxDim = ((p$proxy1 > other$proxy1) ? p$proxy1 : other$proxy1);
    if ((maxDim <= 0)) {
      return 1;
    } else {
      var p$proxy2 = maxDim;
      return ((1 + $doubleToInt(((+Math.log(p$proxy2)) / (+Math.log(2.0))))) | 0);
    }
  } else {
    return this.dg;
  }
});
$p.dw = (function() {
  return (((this.b0.length | 0) > 0) ? this.b0 : (this.b1 ? [this.cH] : [this.ah.e3]));
});
$p.hJ = (function() {
  return ((((this.b1 && ((this.ea.length | 0) === 0)) && ((this.bu.length | 0) === 0)) && (this.fe === null)) && (!this.fc));
});
$p.fv = (function() {
  return ((((this.hJ() && ((this.dk === 0) || (this.dk === this.b3))) && ((this.dj === 0) || (this.dj === this.b2))) && ((this.b0.length | 0) <= 1)) && (this.dw()[0] === this.cI));
});
$p.nF = (function() {
  return (this.b1 && (!this.fv()));
});
$p.mn = (function() {
  return (this.dw().length | 0);
});
$p.hN = (function() {
  var TextureViewBundle_this = this.K[0];
  return TextureViewBundle_this.au[0];
});
$p.oP = (function() {
  var TextureViewBundle_this = this.K[1];
  return TextureViewBundle_this.au[0];
});
$p.lK = (function() {
  return this.de;
});
$p.pa = (function() {
  return this.di;
});
$p.m5 = (function(index) {
  return this.e7[index];
});
$p.py = (function() {
  var t = this.ai[0];
  this.ai[0] = this.ai[1];
  this.ai[1] = t;
  var sv = this.K[0];
  this.K[0] = this.K[1];
  this.K[1] = sv;
  this.eH();
});
$p.eH = (function() {
  this.e5 = ((1 + this.e5) | 0);
});
$p.nx = (function() {
  if ((this.df && (!this.cF))) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel: a frozen panel keeps its depth only if it was sampled before freeze(). Bind binding(depth = true) before freezing.")).y;
  }
  if (((!this.cF) && (this.aZ !== null))) {
    this.cF = true;
    $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V(this);
  }
  return ((this.di !== null) ? this.di : this.de);
});
$p.eE = (function(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha) {
  if (this.df) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel.set: the panel is frozen")).y;
  }
  var allocationBefore = $p_Ltrivalibs_graphics_painter_Panel__allocationKey__T(this);
  if ((width !== (void 0))) {
    var v = (width | 0);
    this.dk = v;
  }
  if ((height !== (void 0))) {
    var v$1 = (height | 0);
    this.dj = v$1;
  }
  if ((clearColor !== (void 0))) {
    this.fa = ((clearColor === null) ? null : new $c_Ltrivalibs_graphics_math_cpu_Vec4(clearColor.aY, clearColor.aO, clearColor.aP, clearColor.aN));
  }
  if ((depthTest !== (void 0))) {
    var v$2 = (!(!depthTest));
    this.c8 = v$2;
  }
  if ((multisample !== (void 0))) {
    var v$3 = (!(!multisample));
    this.cG = v$3;
  }
  if ((mips !== (void 0))) {
    if ((!(!mips))) {
      this.dg = 0;
    }
  }
  if ((mipLevels !== (void 0))) {
    var v$5 = (mipLevels | 0);
    if ((v$5 > 0)) {
      this.dg = v$5;
    }
  }
  var x$1 = ((formats === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy1$1__O__O(this, format) : formats);
  if ((x$1 !== (void 0))) {
    this.b0 = x$1;
  }
  var x$2 = ((shapes === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy2$1__O__O(this, shape) : shapes);
  if ((x$2 !== (void 0))) {
    this.ea = x$2;
  }
  var x$3 = ((layers === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy3$1__O__O(this, layer) : layers);
  if ((x$3 !== (void 0))) {
    this.bu = x$3;
  }
  if ((sourceBlend !== (void 0))) {
    this.fe = sourceBlend;
  }
  if ((followSurface !== (void 0))) {
    var v$6 = (!(!followSurface));
    this.fc = v$6;
  }
  if ((flipY !== (void 0))) {
    var v$7 = (!(!flipY));
    this.fb = v$7;
  }
  if ((premultipliedAlpha !== (void 0))) {
    var v$8 = (!(!premultipliedAlpha));
    this.fd = v$8;
  }
  if ((source !== (void 0))) {
    if ((source === null)) {
      if ((this.b1 && ((this.b0.length | 0) === 0))) {
        this.b0 = [this.cH];
      }
      this.b1 = false;
    } else {
      $p_Ltrivalibs_graphics_painter_Panel__noteSource__sjs_js_Object__V(this, source);
    }
  }
  if ((((this.b0.length | 0) > 1) && $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z(this))) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel: MRT (multiple formats) cannot host auto-pong layers. Chain a single-format panel for post-processing instead.")).y;
  }
  if ((((this.b0.length | 0) > 1) && this.b1)) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel: MRT (multiple formats) cannot have a source. Bind the source panel as a texture of the MRT shapes instead.")).y;
  }
  if (($p_Ltrivalibs_graphics_painter_Panel__allocationKey__T(this) !== allocationBefore)) {
    this.e8 = true;
  }
  if ((source !== (void 0))) {
    if ((source === null)) {
      $p_Ltrivalibs_graphics_painter_Panel__releaseSource__V(this);
    } else {
      $p_Ltrivalibs_graphics_painter_Panel__uploadSource__sjs_js_Object__V(this, source);
    }
  }
  if (this.hJ()) {
    this.hr(0, 0);
    if ((!this.fv())) {
      this.ah.md(this);
    }
  }
  return this;
});
$p.nV = (function() {
  if ((!this.df)) {
    this.df = true;
    var d = 0;
    while ((d < (this.c9.length | 0))) {
      this.c9[d].destroy();
      d = ((1 + d) | 0);
    }
    this.c9 = [];
    this.e7 = [];
    while (((this.ai.length | 0) > this.mn())) {
      this.ai.pop().destroy();
      this.K.pop();
    }
    var keepDepth = (this.cF && (this.dh === null));
    if (((this.aZ !== null) && (!keepDepth))) {
      this.aZ.destroy();
      this.aZ = null;
      this.de = null;
    }
    this.e6 = false;
    $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V(this);
    this.eH();
  }
  return this;
});
$p.hr = (function(surfaceW, surfaceH) {
  var useSource = (this.b1 && (!this.fc));
  var w = ((this.dk > 0) ? this.dk : (useSource ? this.b3 : surfaceW));
  var h = ((this.dj > 0) ? this.dj : (useSource ? this.b2 : surfaceH));
  var direct = this.fv();
  if ((this.bv && ((!direct) || $p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z(this, w, h)))) {
    $p_Ltrivalibs_graphics_painter_Panel__adoptSlot0AsSource__V(this);
  }
  if ($p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z(this, w, h)) {
    $p_Ltrivalibs_graphics_painter_Panel__reallocate__I__I__V(this, w, h);
  }
  if (((direct && (!this.bv)) && (this.bg !== null))) {
    $p_Ltrivalibs_graphics_painter_Panel__restoreSourceToSlot0__V(this);
  }
});
var $d_Ltrivalibs_graphics_painter_Panel = new $TypeData().i($c_Ltrivalibs_graphics_painter_Panel, "trivalibs.graphics.painter.Panel", ({
  dA: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_PanelBinding(panel, index, mipLevel, depth) {
  this.ca = null;
  this.ec = 0;
  this.ed = 0;
  this.fg = false;
  this.ca = panel;
  this.ec = index;
  this.ed = mipLevel;
  this.fg = depth;
}
$p = $c_Ltrivalibs_graphics_painter_PanelBinding.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_PanelBinding;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_PanelBinding() {
}
$h_Ltrivalibs_graphics_painter_PanelBinding.prototype = $p;
function $isArrayOf_Ltrivalibs_graphics_painter_PanelBinding(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ai)));
}
var $d_Ltrivalibs_graphics_painter_PanelBinding = new $TypeData().i($c_Ltrivalibs_graphics_painter_PanelBinding, "trivalibs.graphics.painter.PanelBinding", ({
  ai: 1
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
function $c_Ltrivalibs_graphics_painter_Shade(id, shaderModule, vertexBufferLayout, valueBindGroupLayout, panelBindGroupLayout, pipelineLayout, isLayer, uniformIndices, panelIndices) {
  this.kc = 0;
  this.fh = null;
  this.gL = null;
  this.gK = null;
  this.dl = null;
  this.kd = null;
  this.fi = null;
  this.ee = null;
  this.kc = id;
  this.fh = shaderModule;
  this.gL = vertexBufferLayout;
  this.gK = valueBindGroupLayout;
  this.dl = panelBindGroupLayout;
  this.kd = pipelineLayout;
  this.fi = $p_Ltrivalibs_graphics_painter_Shade__slotNames__sjs_js_Dictionary__sjs_js_Array(this, uniformIndices);
  this.ee = $p_Ltrivalibs_graphics_painter_Shade__slotNames__sjs_js_Dictionary__sjs_js_Array(this, panelIndices);
}
$p = $c_Ltrivalibs_graphics_painter_Shade.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Shade;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Shade() {
}
$h_Ltrivalibs_graphics_painter_Shade.prototype = $p;
var $d_Ltrivalibs_graphics_painter_Shade = new $TypeData().i($c_Ltrivalibs_graphics_painter_Shade, "trivalibs.graphics.painter.Shade", ({
  dB: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_TextureViewBundle(perMip, sampling) {
  this.au = null;
  this.gR = null;
  this.gQ = null;
  this.au = perMip;
  this.gR = sampling;
  this.gQ = null;
}
$p = $c_Ltrivalibs_graphics_painter_TextureViewBundle.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_TextureViewBundle;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_TextureViewBundle() {
}
$h_Ltrivalibs_graphics_painter_TextureViewBundle.prototype = $p;
var $d_Ltrivalibs_graphics_painter_TextureViewBundle = new $TypeData().i($c_Ltrivalibs_graphics_painter_TextureViewBundle, "trivalibs.graphics.painter.TextureViewBundle", ({
  dE: 1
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
$p.lU = (function() {
  return (((typeof navigator) === "undefined") ? (void 0) : navigator.gpu);
});
$p.o0 = (function(canvas) {
  return canvas.getContext("webgpu");
});
$p.p7 = (function(gpu, powerPreference, forceFallbackAdapter, requireAdapter, logAdapter) {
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
      throw new $c_sjs_js_JavaScriptException(Error("Failed to get WebGPU adapter")).y;
    } else {
      return value$2;
    }
  }));
  var f$proxy1 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((adapter$2) => {
    if (logAdapter) {
      var s = ("WebGPU adapter: " + this.lL(adapter$2.info));
      console.log(s);
    }
    if ((requireAdapter !== (void 0))) {
      if ((!(!(!requireAdapter(adapter$2.info))))) {
        var message$proxy1 = ("WebGPU adapter rejected by requireAdapter: " + this.lL(adapter$2.info));
        throw new $c_sjs_js_JavaScriptException(Error(message$proxy1)).y;
      }
    }
    return adapter$2;
  }));
  return promise$proxy2.then($m_sjs_js_Any$().dx(f$proxy1));
});
$p.p8 = (function(adapter, requiredFeatures, requiredLimits) {
  var descriptor = ({});
  if ((requiredFeatures !== (void 0))) {
    descriptor.requiredFeatures = requiredFeatures;
  }
  if ((requiredLimits !== (void 0))) {
    descriptor.requiredLimits = requiredLimits;
  }
  return adapter.requestDevice(descriptor);
});
$p.lL = (function(info) {
  return ((info === (void 0)) ? "(no adapter info)" : ((((((info.vendor + " / ") + info.architecture) + " / ") + info.device) + " / ") + info.description));
});
var $d_Ltrivalibs_graphics_painter_WebGPU$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_WebGPU$, "trivalibs.graphics.painter.WebGPU$", ({
  dF: 1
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
$p.oi = (function(data) {
  return (data.length | 0);
});
$p.on = (function(format, data) {
  return ((format === "rgba8unorm") ? (!(!(data instanceof Uint8Array))) : ((format === "rgba32float") ? (!(!(data instanceof Float32Array))) : (((typeof Float16Array) !== "undefined") && (!(!(data instanceof Float16Array))))));
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelData$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelData$, "trivalibs.graphics.painter.pixels$package$PixelData$", ({
  dG: 1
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
  this.mG = null;
  this.mE = null;
  this.mF = null;
  this.mG = "rgba8unorm";
  this.mE = "rgba16float";
  this.mF = "rgba32float";
}
$p = $c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$() {
}
$h_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$.prototype = $p;
$p.lH = (function(f) {
  return ((f === "rgba8unorm") ? 4 : ((f === "rgba16float") ? 8 : ((f === "rgba32float") ? 16 : 0)));
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$, "trivalibs.graphics.painter.pixels$package$PixelFormat$", ({
  dH: 1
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
$p.pJ = (function(target, where) {
  var width = (target.width | 0);
  var height = (target.height | 0);
  var format = target.format;
  if (($m_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$().lH(format) === 0)) {
    var message$proxy3 = (((where + ": unsupported pixel target format '") + format) + "'; use rgba8unorm, rgba16float or rgba32float");
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy3)).y;
  }
  if ((!((width > 0) && (height > 0)))) {
    var message$proxy4 = ((((where + ": invalid pixel target size ") + width) + "\u00d7") + height);
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy4)).y;
  }
  if ((!(!("frames" in target)))) {
    var arg = target.frames;
    if ((!(!(!Array.isArray(arg))))) {
      var message$proxy5 = (where + ": PixelFrames.frames must be an array");
      throw new $c_sjs_js_JavaScriptException(Error(message$proxy5)).y;
    }
  } else {
    var data = target.data;
    if (((data === (void 0)) || (!$m_Ltrivalibs_graphics_painter_pixels$package$PixelData$().on(format, data)))) {
      var message$proxy6 = (((where + ": PixelImage.data must be the array type of '") + format) + "' (Uint8Array / Float16Array / Float32Array)");
      throw new $c_sjs_js_JavaScriptException(Error(message$proxy6)).y;
    }
    var length = $m_Ltrivalibs_graphics_painter_pixels$package$PixelData$().oi(data);
    if ((length !== (Math.imul(width, height) << 2))) {
      var message$proxy7 = ((((where + ": PixelImage.data length ") + length) + " is not width \u00b7 height \u00b7 4 = ") + (Math.imul(width, height) << 2));
      throw new $c_sjs_js_JavaScriptException(Error(message$proxy7)).y;
    }
  }
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$, "trivalibs.graphics.painter.pixels$package$PixelTarget$", ({
  dI: 1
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
$p.m0 = (function(source) {
  return ((!(!("data" in source))) && (!(!("format" in source))));
});
$p.mq = (function(queue, source, texture, width, height, flipY, premultipliedAlpha) {
  if (this.m0(source)) {
    var data = source.data;
    var $x_1 = data.buffer;
    var value = (data.byteOffset | 0);
    var value$1 = Math.imul(width, $m_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$().lH(source.format));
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
  dJ: 1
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
  this.kh = null;
  this.a1 = null;
  this.gS = 0.0;
  this.ki = 0.0;
  this.kh = cam;
  this.a1 = in$1;
  this.gS = sensitivity;
  this.ki = speed;
}
$p = $c_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController;
/** @constructor */
function $h_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController() {
}
$h_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController.prototype = $p;
$p.cV = (function(tpf) {
  var dist = ((this.ki * tpf) / 1000.0);
  var forward = 0.0;
  if (((this.a1.ak.b6("KeyW") || this.a1.ak.b6("ArrowUp")) || (this.a1.h3.cN && (this.a1.ak.m8() === 1)))) {
    forward = (forward + dist);
  }
  if ((((this.a1.ak.b6("KeyS") || this.a1.ak.b6("ArrowDown")) || this.a1.ak.oe(2)) || (this.a1.ak.m8() >= 2))) {
    forward = (forward - dist);
  }
  var left = 0.0;
  if ((this.a1.ak.b6("KeyA") || this.a1.ak.b6("ArrowLeft"))) {
    left = (left + dist);
  }
  if ((this.a1.ak.b6("KeyD") || this.a1.ak.b6("ArrowRight"))) {
    left = (left - dist);
  }
  var up = 0.0;
  if (this.a1.ak.b6("Space")) {
    up = (up + dist);
  }
  if ((this.a1.ak.b6("ShiftLeft") || this.a1.ak.b6("ShiftRight"))) {
    up = (up - dist);
  }
  var drag = this.a1.h2.nw();
  var deltaH = (((+drag.R()) * this.gS) / 1000.0);
  var deltaV = (((+drag.U()) * this.gS) / 1000.0);
  this.kh.os(forward, left, up, deltaH, deltaV);
});
var $d_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController = new $TypeData().i($c_Ltrivalibs_graphics_scene_BasicFirstPersonCameraController, "trivalibs.graphics.scene.BasicFirstPersonCameraController", ({
  dK: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_scene_PerspectiveCamera(fov, aspect, near, far, rotH, rotV, pos, proj) {
  this.bw = 0.0;
  this.cJ = 0.0;
  this.dn = 0.0;
  this.dm = 0.0;
  this.aE = 0.0;
  this.bx = 0.0;
  this.Q = null;
  this.fk = null;
  this.bw = fov;
  this.cJ = aspect;
  this.dn = near;
  this.dm = far;
  this.aE = rotH;
  this.bx = rotV;
  this.Q = pos;
  this.fk = proj;
}
$p = $c_Ltrivalibs_graphics_scene_PerspectiveCamera.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_scene_PerspectiveCamera;
/** @constructor */
function $h_Ltrivalibs_graphics_scene_PerspectiveCamera() {
}
$h_Ltrivalibs_graphics_scene_PerspectiveCamera.prototype = $p;
$p.hI = (function(fov, aspect, near, far, rotH, rotV, pos) {
  var needsProj = ((((fov !== this.bw) || (aspect !== this.cJ)) || (near !== this.dn)) || (far !== this.dm));
  this.bw = fov;
  this.cJ = aspect;
  this.dn = near;
  this.dm = far;
  if ((rotH !== this.aE)) {
    this.aE = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().hU(rotH);
  }
  if ((rotV !== this.bx)) {
    this.bx = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().hS(rotV);
  }
  this.Q = pos;
  if (needsProj) {
    this.fk = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__perspective__D__D__D__D__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().hT(this.bw, this.cJ), aspect, near, far);
  }
});
$p.os = (function(forward, left, up, deltaH, deltaV) {
  if ((deltaH !== 0.0)) {
    this.aE = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().hU((this.aE + deltaH));
  }
  if ((deltaV !== 0.0)) {
    this.bx = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().hS((this.bx + deltaV));
  }
  if ((up !== 0.0)) {
    this.Q = new $c_Ltrivalibs_graphics_math_cpu_Vec3(this.Q.c, (this.Q.d + up), this.Q.b);
  }
  if ((forward !== 0.0)) {
    var v$1 = this.Q;
    var p$proxy1 = this.aE;
    var $x_1 = Math.sin(p$proxy1);
    var p$proxy2 = this.aE;
    var v = new $c_Ltrivalibs_graphics_math_cpu_Vec3((-(+$x_1)), 0.0, (-(+Math.cos(p$proxy2))));
    var other = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v.c * forward), (v.d * forward), (v.b * forward));
    this.Q = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$1.c + other.c), (v$1.d + other.d), (v$1.b + other.b));
  }
  if ((left !== 0.0)) {
    var v$3 = this.Q;
    var p$proxy3 = this.aE;
    var $x_2 = Math.cos(p$proxy3);
    var p$proxy4 = this.aE;
    var v$2 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((-(+$x_2)), 0.0, (+Math.sin(p$proxy4)));
    var other$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$2.c * left), (v$2.d * left), (v$2.b * left));
    this.Q = new $c_Ltrivalibs_graphics_math_cpu_Vec3((v$3.c + other$1.c), (v$3.d + other$1.d), (v$3.b + other$1.b));
  }
});
$p.pF = (function() {
  return new $c_Ltrivalibs_graphics_scene_Transform(this.Q, $f_Ltrivalibs_graphics_math_cpu_QuatImmutableOps__quatMul__O__Ltrivalibs_graphics_math_Vec4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$(), $m_Ltrivalibs_graphics_math_cpu_Quat$().nX(this.aE), $m_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$(), $m_Ltrivalibs_graphics_math_cpu_Quat$().nW(this.bx)), new $c_Ltrivalibs_graphics_math_cpu_Vec3(1.0, 1.0, 1.0));
});
$p.mt = (function() {
  var $x_1 = $m_Ltrivalibs_graphics_math_cpu_Mat4$();
  var t = this.pF();
  return $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__inverse__O__Ltrivalibs_graphics_math_Mat4Base__O($x_1, $m_Ltrivalibs_graphics_math_cpu_Mat4$().nY(t.kl, t.kj, t.kk), $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$());
});
var $d_Ltrivalibs_graphics_scene_PerspectiveCamera = new $TypeData().i($c_Ltrivalibs_graphics_scene_PerspectiveCamera, "trivalibs.graphics.scene.PerspectiveCamera", ({
  dL: 1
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
$p.hU = (function(a) {
  var r = (a % 6.283185307179586);
  return ((r < 0.0) ? (r + 6.283185307179586) : r);
});
$p.hS = (function(a) {
  return ((a < (-1.5707963267948966)) ? (-1.5707963267948966) : ((a > 1.5707963267948966) ? 1.5707963267948966 : a));
});
$p.hT = (function(fov, aspect) {
  var p$proxy5 = (0.5 * fov);
  var p$proxy6 = ((+Math.tan(p$proxy5)) / (+Math.min(aspect, 1.0)));
  return (2.0 * (+Math.atan(p$proxy6)));
});
$p.mV = (function(fov, aspect, near, far, rotH, rotV, pos) {
  var proj = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__perspective__D__D__D__D__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), this.hT(fov, aspect), aspect, near, far);
  return new $c_Ltrivalibs_graphics_scene_PerspectiveCamera(fov, aspect, near, far, this.hU(rotH), this.hS(rotV), pos, proj);
});
var $d_Ltrivalibs_graphics_scene_PerspectiveCamera$ = new $TypeData().i($c_Ltrivalibs_graphics_scene_PerspectiveCamera$, "trivalibs.graphics.scene.PerspectiveCamera$", ({
  dM: 1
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
  this.kl = null;
  this.kj = null;
  this.kk = null;
  this.kl = translation;
  this.kj = rotation;
  this.kk = scale;
}
$p = $c_Ltrivalibs_graphics_scene_Transform.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_scene_Transform;
/** @constructor */
function $h_Ltrivalibs_graphics_scene_Transform() {
}
$h_Ltrivalibs_graphics_scene_Transform.prototype = $p;
var $d_Ltrivalibs_graphics_scene_Transform = new $TypeData().i($c_Ltrivalibs_graphics_scene_Transform, "trivalibs.graphics.scene.Transform", ({
  dN: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaBuiltins() {
  this.dp = null;
  this.fl = null;
  this.dp = [];
  this.fl = [];
}
$p = $c_Ltrivalibs_graphics_shader_SchemaBuiltins.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaBuiltins;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaBuiltins() {
}
$h_Ltrivalibs_graphics_shader_SchemaBuiltins.prototype = $p;
$p.er = (function(name, tpe) {
  this.dp.push(name);
  this.fl.push(tpe);
  return this;
});
var $d_Ltrivalibs_graphics_shader_SchemaBuiltins = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaBuiltins, "trivalibs.graphics.shader.SchemaBuiltins", ({
  dO: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaFields() {
  this.ab = null;
  this.cc = null;
  this.eg = null;
  this.ab = [];
  this.cc = [];
  this.eg = [];
}
$p = $c_Ltrivalibs_graphics_shader_SchemaFields.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaFields;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaFields() {
}
$h_Ltrivalibs_graphics_shader_SchemaFields.prototype = $p;
$p.e = (function(name, tpe, vis) {
  this.ab.push(name);
  this.cc.push(tpe);
  this.eg.push(vis);
  return this;
});
var $d_Ltrivalibs_graphics_shader_SchemaFields = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaFields, "trivalibs.graphics.shader.SchemaFields", ({
  dP: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaFields$() {
  this.bh = null;
  this.ko = null;
  this.km = null;
  this.cf = null;
  this.kn = null;
  this.a2 = null;
  this.ce = null;
  this.cd = null;
  $n_Ltrivalibs_graphics_shader_SchemaFields$ = this;
  this.bh = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().er("vertexIndex", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$()).er("instanceIndex", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$());
  this.ko = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().er("position", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$());
  this.km = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().er("frontFacing", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$());
  this.cf = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().er("vertex_index", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$());
  this.kn = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins();
  this.a2 = new $c_Ltrivalibs_graphics_shader_SchemaFields().e("color", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 0);
  this.ce = new $c_Ltrivalibs_graphics_shader_SchemaFields().e("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
  this.cd = new $c_Ltrivalibs_graphics_shader_SchemaFields();
}
$p = $c_Ltrivalibs_graphics_shader_SchemaFields$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaFields$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaFields$() {
}
$h_Ltrivalibs_graphics_shader_SchemaFields$.prototype = $p;
var $d_Ltrivalibs_graphics_shader_SchemaFields$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaFields$, "trivalibs.graphics.shader.SchemaFields$", ({
  dQ: 1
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
  dV: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_FnRegistry() {
  this.gT = null;
  this.G = null;
  this.gT = ({});
  this.G = [];
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FnRegistry() {
}
$h_Ltrivalibs_graphics_shader_dsl_FnRegistry.prototype = $p;
$p.mr = (function(d) {
  if ((!(!(!(!(!this.gT.hasOwnProperty(d.ac))))))) {
    this.gT[d.ac] = true;
    var array = d.dr;
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      this.mr(array[i]);
      i = ((1 + i) | 0);
    }
    this.G.push(d);
  }
});
var $d_Ltrivalibs_graphics_shader_dsl_FnRegistry = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FnRegistry, "trivalibs.graphics.shader.dsl.FnRegistry", ({
  dW: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$() {
  this.k = null;
  this.k = null;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FnRegistry$() {
}
$h_Ltrivalibs_graphics_shader_dsl_FnRegistry$.prototype = $p;
$p.fM = (function(d) {
  var r = this.k;
  if ((r !== null)) {
    r.mr(d);
  }
});
var $d_Ltrivalibs_graphics_shader_dsl_FnRegistry$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FnRegistry$, "trivalibs.graphics.shader.dsl.FnRegistry$", ({
  dX: 1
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
  this.a3 = null;
  this.r = null;
  this.mH = null;
  this.dq = null;
  this.u = in$1;
  this.a3 = out;
  this.r = bindings;
  this.mH = textures;
  this.dq = ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "in.position"));
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FragmentCtx() {
}
$h_Ltrivalibs_graphics_shader_dsl_FragmentCtx.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_FragmentCtx = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FragmentCtx, "trivalibs.graphics.shader.dsl.FragmentCtx", ({
  dY: 1
}));
function $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, data) {
  if ((!(!(!(!(!$thiz.gU.hasOwnProperty(data.ac))))))) {
    var dict = $thiz.gU;
    var key = data.ac;
    dict[key] = true;
    var array = data.dr;
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, array[i]);
      i = ((1 + i) | 0);
    }
    $thiz.gV.push(data.fm);
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_LayerProgram() {
  this.aj = null;
  this.gV = null;
  this.gU = null;
  this.aj = "";
  this.gV = [];
  this.gU = ({});
}
$p = $c_Ltrivalibs_graphics_shader_dsl_LayerProgram.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_LayerProgram;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_LayerProgram() {
}
$h_Ltrivalibs_graphics_shader_dsl_LayerProgram.prototype = $p;
$p.a5 = (function() {
  return this.gV.join("\n\n");
});
var $d_Ltrivalibs_graphics_shader_dsl_LayerProgram = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_LayerProgram, "trivalibs.graphics.shader.dsl.LayerProgram", ({
  dZ: 1
}));
function $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, data) {
  if ((!(!(!(!(!$thiz.gW.hasOwnProperty(data.ac))))))) {
    var dict = $thiz.gW;
    var key = data.ac;
    dict[key] = true;
    var array = data.dr;
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, array[i]);
      i = ((1 + i) | 0);
    }
    $thiz.gX.push(data.fm);
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_Program() {
  this.a4 = null;
  this.T = null;
  this.gX = null;
  this.gW = null;
  this.a4 = "";
  this.T = "";
  this.gX = [];
  this.gW = ({});
}
$p = $c_Ltrivalibs_graphics_shader_dsl_Program.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_Program;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_Program() {
}
$h_Ltrivalibs_graphics_shader_dsl_Program.prototype = $p;
$p.a5 = (function() {
  return this.gX.join("\n\n");
});
var $d_Ltrivalibs_graphics_shader_dsl_Program = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_Program, "trivalibs.graphics.shader.dsl.Program", ({
  e0: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(in$1, out, bindings, textures) {
  this.H = null;
  this.F = null;
  this.cK = null;
  this.H = in$1;
  this.F = out;
  this.cK = bindings;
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
  e4: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_WgslFnData(name, src, deps) {
  this.ac = null;
  this.fm = null;
  this.dr = null;
  this.ac = name;
  this.fm = src;
  this.dr = deps;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_WgslFnData.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_WgslFnData;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_WgslFnData() {
}
$h_Ltrivalibs_graphics_shader_dsl_WgslFnData.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_WgslFnData = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_WgslFnData, "trivalibs.graphics.shader.dsl.WgslFnData", ({
  e6: 1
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
$p.z = (function() {
  return [];
});
var $d_Ltrivalibs_graphics_shader_dsl_WgslFnData$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_WgslFnData$, "trivalibs.graphics.shader.dsl.WgslFnData$", ({
  e7: 1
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
$p.Y = (function(fn, ds) {
  var seen = ({});
  var merged = [];
  var i = 0;
  while ((i < (fn.dr.length | 0))) {
    var d = fn.dr[i];
    if ((!(!(!(!(!seen.hasOwnProperty(d.ac))))))) {
      seen[d.ac] = true;
      merged.push(d);
    }
    i = ((1 + i) | 0);
  }
  ds.ex(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((d$3) => {
    if ((!(!(!(!(!seen.hasOwnProperty(d$3.ac))))))) {
      seen[d$3.ac] = true;
      merged.push(d$3);
    }
  })));
  return new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData(fn.ac, fn.fm, merged);
});
$p.fs = (function(fn, a1, a2, a3, a4) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().fM(fn);
  return (((((((((fn.ac + "(") + a1) + ", ") + a2) + ", ") + a3) + ", ") + a4) + ")");
});
$p.cQ = (function(fn, a1, a2, a3, a4, a5) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().fM(fn);
  return (((((((((((fn.ac + "(") + a1) + ", ") + a2) + ", ") + a3) + ", ") + a4) + ", ") + a5) + ")");
});
$p.hl = (function(fn, a1, a2, a3, a4, a5, a6) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().fM(fn);
  return (((((((((((((fn.ac + "(") + a1) + ", ") + a2) + ", ") + a3) + ", ") + a4) + ", ") + a5) + ", ") + a6) + ")");
});
$p.nk = (function(fn, a1, a2, a3, a4, a5, a6, a7) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().fM(fn);
  return (((((((((((((((fn.ac + "(") + a1) + ", ") + a2) + ", ") + a3) + ", ") + a4) + ", ") + a5) + ", ") + a6) + ", ") + a7) + ")");
});
var $d_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$, "trivalibs.graphics.shader.dsl.fn$package$WgslFn$", ({
  e8: 1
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
$p.ns = (function(device, bindGroupLayouts) {
  return device.createPipelineLayout(({
    "bindGroupLayouts": bindGroupLayouts
  }));
});
var $d_Ltrivalibs_graphics_shader_layouts$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_layouts$, "trivalibs.graphics.shader.layouts$", ({
  e9: 1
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
$p.ng = (function(tex, s, uv, radius, res) {
  if ((res === null)) {
    var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy1 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$().ni();
    var s$proxy1 = WgslFn$_this.fs(fn$proxy1, tex, s, uv, radius);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy1);
  } else {
    var WgslFn$_this$2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy2 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$().nh();
    var s$proxy2 = WgslFn$_this$2.cQ(fn$proxy2, tex, s, uv, res, radius);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy2);
  }
});
$p.pz = (function(tex, s, uv, radius, res) {
  if ((res === null)) {
    var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy3 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$().pB();
    var s$proxy3 = WgslFn$_this.fs(fn$proxy3, tex, s, uv, radius);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy3);
  } else {
    var WgslFn$_this$2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy4 = $m_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$().pA();
    var s$proxy4 = WgslFn$_this$2.cQ(fn$proxy4, tex, s, uv, res, radius);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy4);
  }
});
var $d_Ltrivalibs_graphics_shader_lib_blur_Blur$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_blur_Blur$, "trivalibs.graphics.shader.lib.blur.Blur$", ({
  ea: 1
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
  this.ku = null;
  this.kv = false;
  this.kq = null;
  this.kt = false;
  this.kw = null;
  this.kz = false;
  this.kr = null;
  this.ks = false;
  this.kx = null;
  this.ky = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$.prototype = $p;
$p.nZ = (function() {
  if ((!this.kv)) {
    this.ku = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("blur_gaussian_9", "fn blur_gaussian_9(tex: texture_2d<f32>, s: sampler, uv: vec2<f32>, res: vec2<f32>, dir: vec2<f32>) -> vec4<f32> {\n  let off1 = vec2<f32>(1.3846153846) * dir / res;\n    let off2 = vec2<f32>(3.2307692308) * dir / res;\n    var color = textureSample(tex, s, uv) * 0.2270270270;\n    color += textureSample(tex, s, uv + off1) * 0.3162162162;\n    color += textureSample(tex, s, uv - off1) * 0.3162162162;\n    color += textureSample(tex, s, uv + off2) * 0.0702702703;\n    color += textureSample(tex, s, uv - off2) * 0.0702702703;\n    return color;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.kv = true;
  }
  return this.ku;
});
$p.nh = (function() {
  if ((!this.kt)) {
    this.kq = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("blur_box_2d", "fn blur_box_2d(tex: texture_2d<f32>, s: sampler, uv: vec2<f32>, res: vec2<f32>, radius: f32) -> vec4<f32> {\n  let o = vec2<f32>(radius) / res;\n    var color = textureSample(tex, s, uv - o);\n    color += textureSample(tex, s, uv + vec2<f32>(o.x, -o.y));\n    color += textureSample(tex, s, uv + vec2<f32>(-o.x, o.y));\n    color += textureSample(tex, s, uv + o);\n    return color * 0.25;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.kt = true;
  }
  return this.kq;
});
$p.pA = (function() {
  if ((!this.kz)) {
    this.kw = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("blur_tent_2d", "fn blur_tent_2d(tex: texture_2d<f32>, s: sampler, uv: vec2<f32>, res: vec2<f32>, radius: f32) -> vec4<f32> {\n  let o = vec2<f32>(radius) / res;\n    var color = textureSample(tex, s, uv) * 0.25;\n    color += (textureSample(tex, s, uv + vec2<f32>(0.0, o.y)) + textureSample(tex, s, uv + vec2<f32>(0.0, -o.y)) + textureSample(tex, s, uv + vec2<f32>(o.x, 0.0)) + textureSample(tex, s, uv + vec2<f32>(-o.x, 0.0))) * 0.125;\n    color += (textureSample(tex, s, uv + o) + textureSample(tex, s, uv + vec2<f32>(-o.x, o.y)) + textureSample(tex, s, uv + vec2<f32>(o.x, -o.y)) + textureSample(tex, s, uv - o)) * 0.0625;\n    return color;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.kz = true;
  }
  return this.kw;
});
$p.ni = (function() {
  if ((!this.ks)) {
    this.kr = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("blur_box_2d_auto", "fn blur_box_2d_auto(tex: texture_2d<f32>, s: sampler, uv: vec2<f32>, radius: f32) -> vec4<f32> {\n  let o = vec2<f32>(radius) / vec2<f32>(textureDimensions(tex));\n    var color = textureSample(tex, s, uv - o);\n    color += textureSample(tex, s, uv + vec2<f32>(o.x, -o.y));\n    color += textureSample(tex, s, uv + vec2<f32>(-o.x, o.y));\n    color += textureSample(tex, s, uv + o);\n    return color * 0.25;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.ks = true;
  }
  return this.kr;
});
$p.pB = (function() {
  if ((!this.ky)) {
    this.kx = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("blur_tent_2d_auto", "fn blur_tent_2d_auto(tex: texture_2d<f32>, s: sampler, uv: vec2<f32>, radius: f32) -> vec4<f32> {\n  let o = vec2<f32>(radius) / vec2<f32>(textureDimensions(tex));\n    var color = textureSample(tex, s, uv) * 0.25;\n    color += (textureSample(tex, s, uv + vec2<f32>(0.0, o.y)) + textureSample(tex, s, uv + vec2<f32>(0.0, -o.y)) + textureSample(tex, s, uv + vec2<f32>(o.x, 0.0)) + textureSample(tex, s, uv + vec2<f32>(-o.x, 0.0))) * 0.125;\n    color += (textureSample(tex, s, uv + o) + textureSample(tex, s, uv + vec2<f32>(-o.x, o.y)) + textureSample(tex, s, uv + vec2<f32>(o.x, -o.y)) + textureSample(tex, s, uv - o)) * 0.0625;\n    return color;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.ky = true;
  }
  return this.kx;
});
var $d_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_blur_Blur$wgsl$, "trivalibs.graphics.shader.lib.blur.Blur$wgsl$", ({
  eb: 1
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
$p.nP = (function(pos, octaves, lacunarity, gain, tilingPeriod, rot, seed) {
  var o = $m_Ltrivalibs_graphics_lib_args$package$().hP(octaves);
  var p = (tilingPeriod !== null);
  var r = (rot !== null);
  if ((seed === null)) {
    if ((p && r)) {
      var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
      var fn$proxy25 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().oV();
      var a6$proxy3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A(rot, 6.283185307179586);
      var s$proxy25 = WgslFn$_this.hl(fn$proxy25, pos, o, lacunarity, gain, tilingPeriod, a6$proxy3);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy25);
    } else if (p) {
      var WgslFn$_this$2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
      var fn$proxy26 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().oT();
      var s$proxy26 = WgslFn$_this$2.cQ(fn$proxy26, pos, o, lacunarity, gain, tilingPeriod);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy26);
    } else if (r) {
      var WgslFn$_this$3 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
      var fn$proxy27 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().pr();
      var a5$proxy9 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A(rot, 6.283185307179586);
      var s$proxy27 = WgslFn$_this$3.cQ(fn$proxy27, pos, o, lacunarity, gain, a5$proxy9);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy27);
    } else {
      var WgslFn$_this$4 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
      var fn$proxy28 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().pi();
      var s$proxy28 = WgslFn$_this$4.fs(fn$proxy28, pos, o, lacunarity, gain);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy28);
    }
  } else if ((p && r)) {
    var WgslFn$_this$5 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy29 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().oW();
    var a6$proxy4 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A(rot, 6.283185307179586);
    var s$proxy29 = WgslFn$_this$5.nk(fn$proxy29, pos, o, lacunarity, gain, tilingPeriod, a6$proxy4, seed);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy29);
  } else if (p) {
    var WgslFn$_this$6 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy30 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().oU();
    var s$proxy30 = WgslFn$_this$6.hl(fn$proxy30, pos, o, lacunarity, gain, tilingPeriod, seed);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy30);
  } else if (r) {
    var WgslFn$_this$7 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy31 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().ps();
    var a5$proxy12 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().A(rot, 6.283185307179586);
    var s$proxy31 = WgslFn$_this$7.hl(fn$proxy31, pos, o, lacunarity, gain, a5$proxy12, seed);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy31);
  } else {
    var WgslFn$_this$8 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy32 = $m_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$().pj();
    var s$proxy32 = WgslFn$_this$8.cQ(fn$proxy32, pos, o, lacunarity, gain, seed);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy32);
  }
});
var $d_Ltrivalibs_graphics_shader_lib_noise_Extended$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_Extended$, "trivalibs.graphics.shader.lib.noise.Extended$", ({
  ec: 1
}));
var $n_Ltrivalibs_graphics_shader_lib_noise_Extended$;
function $m_Ltrivalibs_graphics_shader_lib_noise_Extended$() {
  if ((!$n_Ltrivalibs_graphics_shader_lib_noise_Extended$)) {
    $n_Ltrivalibs_graphics_shader_lib_noise_Extended$ = new $c_Ltrivalibs_graphics_shader_lib_noise_Extended$();
  }
  return $n_Ltrivalibs_graphics_shader_lib_noise_Extended$;
}
function $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__mod289v3__Ltrivalibs_graphics_shader_dsl_WgslFnData($thiz) {
  if ((!$thiz.kB)) {
    $thiz.kA = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_mod289_3", "fn extended_mod289_3(x: vec3<f32>) -> vec3<f32> {\n  return x - floor(x / 289.0) * 289.0;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    $thiz.kB = true;
  }
  return $thiz.kA;
}
function $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__permute3__Ltrivalibs_graphics_shader_dsl_WgslFnData($thiz) {
  if ((!$thiz.kD)) {
    $thiz.kC = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_permute_3", "fn extended_permute_3(i: vec3<f32>) -> vec3<f32> {\n  let im = extended_mod289_3(i);\n  return extended_mod289_3((im * 34.0 + 10.0) * im);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([$p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__mod289v3__Ltrivalibs_graphics_shader_dsl_WgslFnData($thiz)]));
    $thiz.kD = true;
  }
  return $thiz.kC;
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
  this.kA = null;
  this.kB = false;
  this.kC = null;
  this.kD = false;
  this.kM = null;
  this.kP = false;
  this.kY = null;
  this.l1 = false;
  this.kN = null;
  this.kO = false;
  this.kZ = null;
  this.l0 = false;
  this.kI = null;
  this.kL = false;
  this.kE = null;
  this.kH = false;
  this.kU = null;
  this.kX = false;
  this.kQ = null;
  this.kT = false;
  this.kJ = null;
  this.kK = false;
  this.kF = null;
  this.kG = false;
  this.kV = null;
  this.kW = false;
  this.kR = null;
  this.kS = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$.prototype = $p;
$p.m9 = (function() {
  if ((!this.kP)) {
    this.kM = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_psrnoise_2", (("fn extended_psrnoise_2(x: vec2<f32>, p: vec2<f32>, alpha: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__body2__Z__Z__Z__T(this, true, false, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([$p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__mod289v3__Ltrivalibs_graphics_shader_dsl_WgslFnData(this)]));
    this.kP = true;
  }
  return this.kM;
});
$p.ml = (function() {
  if ((!this.l1)) {
    this.kY = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_srnoise_2", (("fn extended_srnoise_2(x: vec2<f32>, alpha: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__body2__Z__Z__Z__T(this, false, false, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([$p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__mod289v3__Ltrivalibs_graphics_shader_dsl_WgslFnData(this)]));
    this.l1 = true;
  }
  return this.kY;
});
$p.ma = (function() {
  if ((!this.kO)) {
    this.kN = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_psrnoise_2_so", (("fn extended_psrnoise_2_so(x: vec2<f32>, p: vec2<f32>, alpha: f32, so: vec2<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__body2__Z__Z__Z__T(this, true, false, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([$p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__mod289v3__Ltrivalibs_graphics_shader_dsl_WgslFnData(this), $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__permute3__Ltrivalibs_graphics_shader_dsl_WgslFnData(this)]));
    this.kO = true;
  }
  return this.kN;
});
$p.mm = (function() {
  if ((!this.l0)) {
    this.kZ = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_srnoise_2_so", (("fn extended_srnoise_2_so(x: vec2<f32>, alpha: f32, so: vec2<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__body2__Z__Z__Z__T(this, false, false, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([$p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__mod289v3__Ltrivalibs_graphics_shader_dsl_WgslFnData(this), $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__permute3__Ltrivalibs_graphics_shader_dsl_WgslFnData(this)]));
    this.l0 = true;
  }
  return this.kZ;
});
$p.oV = (function() {
  if ((!this.kL)) {
    this.kI = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_psrfbm_2", (("fn extended_psrfbm_2(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, p: vec2<f32>, alpha: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_psrnoise_2(X, P, alpha)", 2, false, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([this.m9()]));
    this.kL = true;
  }
  return this.kI;
});
$p.oT = (function() {
  if ((!this.kH)) {
    this.kE = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_psfbm_2", (("fn extended_psfbm_2(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, p: vec2<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_psrnoise_2(X, P, 0.0)", 2, false, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([this.m9()]));
    this.kH = true;
  }
  return this.kE;
});
$p.pr = (function() {
  if ((!this.kX)) {
    this.kU = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_srfbm_2", (("fn extended_srfbm_2(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, alpha: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_srnoise_2(X, alpha)", 2, false, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([this.ml()]));
    this.kX = true;
  }
  return this.kU;
});
$p.pi = (function() {
  if ((!this.kT)) {
    this.kQ = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_sfbm_2", (("fn extended_sfbm_2(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_srnoise_2(X, 0.0)", 2, false, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([this.ml()]));
    this.kT = true;
  }
  return this.kQ;
});
$p.oW = (function() {
  if ((!this.kK)) {
    this.kJ = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_psrfbm_2_seeded", (("fn extended_psrfbm_2_seeded(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, p: vec2<f32>, alpha: f32, seed: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_psrnoise_2_so(X, P, alpha, SO)", 2, false, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([this.ma(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().eD()]));
    this.kK = true;
  }
  return this.kJ;
});
$p.oU = (function() {
  if ((!this.kG)) {
    this.kF = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_psfbm_2_seeded", (("fn extended_psfbm_2_seeded(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, p: vec2<f32>, seed: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_psrnoise_2_so(X, P, 0.0, SO)", 2, false, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([this.ma(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().eD()]));
    this.kG = true;
  }
  return this.kF;
});
$p.ps = (function() {
  if ((!this.kW)) {
    this.kV = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_srfbm_2_seeded", (("fn extended_srfbm_2_seeded(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, alpha: f32, seed: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_srnoise_2_so(X, alpha, SO)", 2, false, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([this.mm(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().eD()]));
    this.kW = true;
  }
  return this.kV;
});
$p.pj = (function() {
  if ((!this.kS)) {
    this.kR = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("extended_sfbm_2_seeded", (("fn extended_sfbm_2_seeded(x: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, seed: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$__fbmBody__T__I__Z__Z__T(this, "extended_srnoise_2_so(X, 0.0, SO)", 2, false, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([this.mm(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().eD()]));
    this.kS = true;
  }
  return this.kR;
});
var $d_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_Extended$wgsl$, "trivalibs.graphics.shader.lib.noise.Extended$wgsl$", ({
  ed: 1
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
  this.l2 = null;
  this.l3 = false;
  this.l4 = null;
  this.l5 = false;
  this.l6 = null;
  this.l7 = false;
  this.la = null;
  this.lb = false;
  this.l8 = null;
  this.l9 = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$() {
}
$h_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$.prototype = $p;
$p.m4 = (function() {
  if ((!this.l3)) {
    this.l2 = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_mod289_3", "fn noise_mod289_3(x: vec3<f32>) -> vec3<f32> {\n  return x - floor(x * (1.0 / 289.0)) * 289.0;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.l3 = true;
  }
  return this.l2;
});
$p.or = (function() {
  if ((!this.l5)) {
    this.l4 = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_mod289_4", "fn noise_mod289_4(x: vec4<f32>) -> vec4<f32> {\n  return x - floor(x * (1.0 / 289.0)) * 289.0;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.l5 = true;
  }
  return this.l4;
});
$p.m6 = (function() {
  if ((!this.l7)) {
    this.l6 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_permute_4", "fn noise_permute_4(x: vec4<f32>) -> vec4<f32> {\n  return noise_mod289_4(((x * 34.0) + 10.0) * x);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([this.or()]));
    this.l7 = true;
  }
  return this.l6;
});
$p.mo = (function() {
  if ((!this.lb)) {
    this.la = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_taylor_inv_sqrt_4", "fn noise_taylor_inv_sqrt_4(r: vec4<f32>) -> vec4<f32> {\n  return 1.79284291400159 - 0.85373472095314 * r;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.lb = true;
  }
  return this.la;
});
$p.eD = (function() {
  if ((!this.l9)) {
    this.l8 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_seed_offsets", "fn noise_seed_offsets(seed: f32) -> vec2<f32> {\n  let h = hash1i(bitcast<u32>(seed));\n  return vec2<f32>(f32(h % 289u), f32((h / 289u) % 289u));\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([$m_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$().o3()]));
    this.l9 = true;
  }
  return this.l8;
});
var $d_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$, "trivalibs.graphics.shader.lib.noise.NoiseCommon$", ({
  ee: 1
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
$p.ev = (function(pos, octaves, lacunarity, gain, seed) {
  if ((seed === null)) {
    var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy9 = $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$().nN();
    var a2$proxy6 = $m_Ltrivalibs_graphics_lib_args$package$().hP(octaves);
    var s$proxy9 = WgslFn$_this.fs(fn$proxy9, pos, a2$proxy6, lacunarity, gain);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy9);
  } else {
    var WgslFn$_this$2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy10 = $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$().nO();
    var a2$proxy7 = $m_Ltrivalibs_graphics_lib_args$package$().hP(octaves);
    var s$proxy10 = WgslFn$_this$2.cQ(fn$proxy10, pos, a2$proxy7, lacunarity, gain, seed);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy10);
  }
});
var $d_Ltrivalibs_graphics_shader_lib_noise_Simplex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_Simplex$, "trivalibs.graphics.shader.lib.noise.Simplex$", ({
  ef: 1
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
  this.lg = null;
  this.lj = false;
  this.lh = null;
  this.li = false;
  this.lc = null;
  this.lf = false;
  this.ld = null;
  this.le = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$.prototype = $p;
$p.oz = (function() {
  if ((!this.lj)) {
    this.lg = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_noise_3d", (("fn simplex_noise_3d(v: vec3<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__body3__Z__T(this, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([$m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().m4(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().m6(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().mo()]));
    this.lj = true;
  }
  return this.lg;
});
$p.oA = (function() {
  if ((!this.li)) {
    this.lh = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_noise_3d_so", (("fn simplex_noise_3d_so(v: vec3<f32>, so: vec2<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__body3__Z__T(this, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([$m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().m4(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().m6(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().mo()]));
    this.li = true;
  }
  return this.lh;
});
$p.nN = (function() {
  if ((!this.lf)) {
    this.lc = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_fbm_3d", (("fn simplex_fbm_3d(v: vec3<f32>, octaves: i32, lacunarity: f32, gain: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__fbmBody__T__Z__T(this, "simplex_noise_3d", false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([this.oz()]));
    this.lf = true;
  }
  return this.lc;
});
$p.nO = (function() {
  if ((!this.le)) {
    this.ld = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().Y(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_fbm_3d_seeded", (("fn simplex_fbm_3d_seeded(v: vec3<f32>, octaves: i32, lacunarity: f32, gain: f32, seed: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__fbmBody__T__Z__T(this, "simplex_noise_3d_so", true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([this.oA(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().eD()]));
    this.le = true;
  }
  return this.ld;
});
var $d_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$, "trivalibs.graphics.shader.lib.noise.Simplex$wgsl$", ({
  eg: 1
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
  this.lk = null;
  this.ll = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$.prototype = $p;
$p.o3 = (function() {
  if ((!this.ll)) {
    this.lk = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("hash1i", "fn hash1i(x: u32) -> u32 {\n  var v = x;\n    v ^= v >> 16u;\n    v = v * 0x21f0aaadu;\n    v ^= v >> 15u;\n    v = v * 0xd35a2d97u;\n    return v ^ (v >> 15u);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.ll = true;
  }
  return this.lk;
});
var $d_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$, "trivalibs.graphics.shader.lib.random.Hash$wgsl$", ({
  eh: 1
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
$p.hL = (function(name, locations, builtins) {
  var lines = [];
  var i = 0;
  while ((i < (locations.ab.length | 0))) {
    lines.push((((((("  @location(" + i) + ") ") + locations.ab[i]) + ": ") + locations.cc[i].bo()) + ","));
    i = ((1 + i) | 0);
  }
  i = 0;
  while ((i < (builtins.dp.length | 0))) {
    var b = builtins.fl[i];
    lines.push((((((("  @builtin(" + b.eI()) + ") ") + builtins.dp[i]) + ": ") + b.eJ()) + ","));
    i = ((1 + i) | 0);
  }
  return (((lines.length | 0) === 0) ? "" : (((("struct " + name) + " {\n") + lines.join("\n")) + "\n}"));
});
$p.nT = (function(builtins) {
  var s = "";
  var i = 0;
  while ((i < (builtins.dp.length | 0))) {
    var b = builtins.fl[i];
    s = ((s + ((((", @builtin(" + b.eI()) + ") ") + builtins.dp[i]) + ": ")) + b.eJ());
    i = ((1 + i) | 0);
  }
  return s;
});
$p.pH = (function(groups) {
  var decls = [];
  var g = 0;
  while ((g < (groups.length | 0))) {
    var f = groups[g];
    var i = 0;
    while ((i < (f.ab.length | 0))) {
      var name = f.ab[i];
      var t = f.cc[i];
      decls.push((t.bA() ? (((((("@group(" + g) + ") @binding(") + i) + ") var ") + name) + ": sampler;") : (((((((("@group(" + g) + ") @binding(") + i) + ") var<uniform> ") + name) + ": ") + t.bo()) + ";")));
      i = ((1 + i) | 0);
    }
    g = ((1 + g) | 0);
  }
  return decls.join("\n");
});
$p.oI = (function(panels) {
  var decls = [];
  var i = 0;
  while ((i < (panels.ab.length | 0))) {
    decls.push((((((("@group(1) @binding(" + i) + ") var ") + panels.ab[i]) + ": ") + panels.cc[i].bo()) + ";"));
    i = ((1 + i) | 0);
  }
  return decls.join("\n");
});
$p.pk = (function(attribs, vertBuiltinIn, varyings, vertBuiltinOut, fragBuiltinIn, fragOut, uniformGroups, helperFns, vertexBody, fragmentBody) {
  var all = [this.hL("VertexInput", attribs, vertBuiltinIn), this.hL("VertexOutput", varyings, vertBuiltinOut), this.hL("FragmentOutput", fragOut, $m_Ltrivalibs_graphics_shader_SchemaFields$().kn), this.pH(uniformGroups), helperFns, (("@vertex\nfn vs_main(in: VertexInput) -> VertexOutput {\n  var out: VertexOutput;\n" + vertexBody) + "\n  return out;\n}"), (((("@fragment\nfn fs_main(in: VertexOutput" + this.nT(fragBuiltinIn)) + ") -> FragmentOutput {\n  var out: FragmentOutput;\n") + fragmentBody) + "\n  return out;\n}")];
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
$p.pL = (function(attribs) {
  var attributes = [];
  var offset = 0;
  var i = 0;
  while ((i < (attribs.ab.length | 0))) {
    var f = attribs.cc[i];
    var value = i;
    var value$1 = (offset << 2);
    var s = f.eG();
    attributes.push(({
      "shaderLocation": value,
      "offset": value$1,
      "format": s
    }));
    offset = ((offset + f.ew()) | 0);
    i = ((1 + i) | 0);
  }
  var value$2 = (offset << 2);
  return ({
    "arrayStride": value$2,
    "attributes": attributes
  });
});
$p.nc = (function(uniforms) {
  var entries = [];
  var i = 0;
  while ((i < (uniforms.ab.length | 0))) {
    if (uniforms.cc[i].bA()) {
      var value = i;
      var value$1 = (uniforms.eg[i] | 0);
      var _2 = ({});
      var $x_1 = ({
        "binding": value,
        "visibility": value$1,
        "sampler": _2
      });
    } else {
      var value$2 = i;
      var value$3 = (uniforms.eg[i] | 0);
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
$p.nd = (function(device, groups) {
  var out = [];
  var g = 0;
  while ((g < (groups.length | 0))) {
    var _2 = this.nc(groups[g]);
    var $x_1 = device.createBindGroupLayout(({
      "entries": _2
    }));
    out.push($x_1);
    g = ((1 + g) | 0);
  }
  return out;
});
$p.oH = (function(device, panels) {
  if (((panels.ab.length | 0) === 0)) {
    return null;
  } else {
    var entries = [];
    var i = 0;
    while ((i < (panels.ab.length | 0))) {
      var value = i;
      var value$1 = (panels.eg[i] | 0);
      var _2 = (panels.cc[i].cj() ? ({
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
$p.lY = (function(fields) {
  var dict = ({});
  var i = 0;
  while ((i < (fields.ab.length | 0))) {
    var key$proxy1 = fields.ab[i];
    var value$proxy1 = i;
    dict[key$proxy1] = value$proxy1;
    i = ((1 + i) | 0);
  }
  return dict;
});
var $d_Ltrivalibs_graphics_shader_schemaGen$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_schemaGen$, "trivalibs.graphics.shader.schemaGen$", ({
  ei: 1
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
  this.lm = null;
  this.h0 = null;
  this.eh = 0;
  this.ei = 0.0;
  this.fn = 0.0;
  this.fo = 0.0;
  this.h1 = false;
  this.lm = frame;
  this.h0 = onFpsCallback;
  this.eh = 0;
  this.ei = 0.0;
  this.fn = 0.0;
  this.fo = (-1.0);
  this.h1 = false;
}
$p = $c_Ltrivalibs_utils_animation_Animator.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_animation_Animator;
/** @constructor */
function $h_Ltrivalibs_utils_animation_Animator() {
}
$h_Ltrivalibs_utils_animation_Animator.prototype = $p;
$p.mc = (function(time) {
  this.eh = ((1 + this.eh) | 0);
  if ((this.ei === 0.0)) {
    this.ei = time;
    this.fn = time;
  }
  var fpsElapsed = (time - this.ei);
  if ((fpsElapsed >= 1000.0)) {
    var fps = ((1000.0 * this.eh) / fpsElapsed);
    if (((time - this.fn) >= 1000.0)) {
      var s = (fps.toFixed(1) + " FPS");
      console.log(s);
      this.fn = time;
      if ((this.h0 !== null)) {
        (0, this.h0)(fps);
      }
    }
    this.eh = 0;
    this.ei = time;
  }
  var delta = ((this.fo < 0.0) ? 0.0 : (time - this.fo));
  this.fo = time;
  (0, this.lm)(delta);
  if (this.h1) {
    requestAnimationFrame($m_sjs_js_Any$().dx(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v1$2) => {
      this.mc((+v1$2));
    }))));
  }
});
$p.pt = (function() {
  this.h1 = true;
  return requestAnimationFrame($m_sjs_js_Any$().dx(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v1$2) => {
    this.mc((+v1$2));
  }))));
});
var $d_Ltrivalibs_utils_animation_Animator = new $TypeData().i($c_Ltrivalibs_utils_animation_Animator, "trivalibs.utils.animation.Animator", ({
  er: 1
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
$p.mU = (function(frame) {
  var animator = new $c_Ltrivalibs_utils_animation_Animator(frame, null);
  animator.pt();
  return animator;
});
var $d_Ltrivalibs_utils_animation_animate$package$ = new $TypeData().i($c_Ltrivalibs_utils_animation_animate$package$, "trivalibs.utils.animation.animate$package$", ({
  es: 1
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
  this.ak = null;
  this.h2 = null;
  this.h3 = null;
  this.ak = input;
  this.h2 = drag;
  this.h3 = hold;
}
$p = $c_Ltrivalibs_utils_events_CanvasInput.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_CanvasInput;
/** @constructor */
function $h_Ltrivalibs_utils_events_CanvasInput() {
}
$h_Ltrivalibs_utils_events_CanvasInput.prototype = $p;
$p.cV = (function(tpf) {
  this.h2.cV(tpf);
  this.h3.cV(tpf);
});
var $d_Ltrivalibs_utils_events_CanvasInput = new $TypeData().i($c_Ltrivalibs_utils_events_CanvasInput, "trivalibs.utils.events.CanvasInput", ({
  et: 1
}));
function $ct_Ltrivalibs_utils_events_DragGesture__F0__D__D__($thiz, pointersOf, glideMinSpeed, glideHalfLife) {
  $thiz.lp = pointersOf;
  $thiz.lo = glideHalfLife;
  $thiz.ds = null;
  $thiz.h5 = 0.0;
  $thiz.h6 = 0.0;
  $thiz.cL = 0.0;
  $thiz.cM = 0.0;
  $thiz.b4 = 0.0;
  $thiz.b5 = 0.0;
  $thiz.h4 = (glideHalfLife > 0.0);
  var s = (glideMinSpeed / 1000.0);
  $thiz.ln = ((s < 0.001) ? 0.001 : s);
  return $thiz;
}
function $ct_Ltrivalibs_utils_events_DragGesture__Ltrivalibs_utils_events_InputState__D__D__($thiz, input, glideMinSpeed, glideHalfLife) {
  $ct_Ltrivalibs_utils_events_DragGesture__F0__D__D__($thiz, $ps_Ltrivalibs_utils_events_DragGesture__DragGesture$superArg$1__Ltrivalibs_utils_events_InputState__D__D__F0(input, glideMinSpeed, glideHalfLife), glideMinSpeed, glideHalfLife);
  return $thiz;
}
function $ps_Ltrivalibs_utils_events_DragGesture__DragGesture$superArg$1__Ltrivalibs_utils_events_InputState__D__D__F0(input, glideMinSpeed, glideHalfLife) {
  return new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => input.aR));
}
/** @constructor */
function $c_Ltrivalibs_utils_events_DragGesture() {
  this.lp = null;
  this.lo = 0.0;
  this.ds = null;
  this.h5 = 0.0;
  this.h6 = 0.0;
  this.cL = 0.0;
  this.cM = 0.0;
  this.b4 = 0.0;
  this.b5 = 0.0;
  this.h4 = false;
  this.ln = 0.0;
}
$p = $c_Ltrivalibs_utils_events_DragGesture.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_DragGesture;
/** @constructor */
function $h_Ltrivalibs_utils_events_DragGesture() {
}
$h_Ltrivalibs_utils_events_DragGesture.prototype = $p;
$p.nw = (function() {
  return $ct_T2__O__O__(new $c_T2(), this.cL, this.cM);
});
$p.cV = (function(tpf) {
  var d = $m_Ltrivalibs_utils_events_gestures$package$().lN(this.lp.es());
  if ((d === null)) {
    this.ds = null;
    if (this.h4) {
      var p$proxy1 = ((this.b4 * this.b4) + (this.b5 * this.b5));
      var $x_1 = ((+Math.sqrt(p$proxy1)) >= this.ln);
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var e$proxy1 = (tpf / this.lo);
      var f = (+Math.pow(0.5, e$proxy1));
      this.b4 = (this.b4 * f);
      this.b5 = (this.b5 * f);
      this.cL = (this.b4 * tpf);
      this.cM = (this.b5 * tpf);
    } else {
      this.b4 = 0.0;
      this.b5 = 0.0;
      this.cL = 0.0;
      this.cM = 0.0;
    }
  } else {
    if ((((this.ds !== null) && (d.bi !== null)) && $m_sr_BoxesRunTime$().fx((+this.ds), (+d.bi)))) {
      this.cL = (d.du - this.h5);
      this.cM = (d.dv - this.h6);
      if ((this.h4 && (tpf > 0.0))) {
        var e$proxy2 = (tpf / 40.0);
        var k = (1.0 - (+Math.pow(0.5, e$proxy2)));
        this.b4 = (this.b4 + (((this.cL / tpf) - this.b4) * k));
        this.b5 = (this.b5 + (((this.cM / tpf) - this.b5) * k));
      }
    } else {
      if ((this.ds === null)) {
        this.b4 = 0.0;
        this.b5 = 0.0;
      }
      this.cL = 0.0;
      this.cM = 0.0;
    }
    this.ds = d.bi;
    this.h5 = d.du;
    this.h6 = d.dv;
  }
});
var $d_Ltrivalibs_utils_events_DragGesture = new $TypeData().i($c_Ltrivalibs_utils_events_DragGesture, "trivalibs.utils.events.DragGesture", ({
  eu: 1
}));
function $ct_Ltrivalibs_utils_events_HoldGesture__F0__D__D__($thiz, pointersOf, holdDelay, holdRadius) {
  $thiz.ls = pointersOf;
  $thiz.lq = holdDelay;
  $thiz.lr = holdRadius;
  $thiz.ek = null;
  $thiz.dt = 0.0;
  $thiz.el = false;
  $thiz.ej = false;
  $thiz.cN = false;
  return $thiz;
}
function $ct_Ltrivalibs_utils_events_HoldGesture__Ltrivalibs_utils_events_InputState__D__D__($thiz, input, holdDelay, holdRadius) {
  $ct_Ltrivalibs_utils_events_HoldGesture__F0__D__D__($thiz, $ps_Ltrivalibs_utils_events_HoldGesture__HoldGesture$superArg$1__Ltrivalibs_utils_events_InputState__D__D__F0(input, holdDelay, holdRadius), holdDelay, holdRadius);
  return $thiz;
}
function $ps_Ltrivalibs_utils_events_HoldGesture__HoldGesture$superArg$1__Ltrivalibs_utils_events_InputState__D__D__F0(input, holdDelay, holdRadius) {
  return new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => input.aR));
}
/** @constructor */
function $c_Ltrivalibs_utils_events_HoldGesture() {
  this.ls = null;
  this.lq = 0.0;
  this.lr = 0.0;
  this.ek = null;
  this.dt = 0.0;
  this.el = false;
  this.ej = false;
  this.cN = false;
}
$p = $c_Ltrivalibs_utils_events_HoldGesture.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_HoldGesture;
/** @constructor */
function $h_Ltrivalibs_utils_events_HoldGesture() {
}
$h_Ltrivalibs_utils_events_HoldGesture.prototype = $p;
$p.cV = (function(tpf) {
  var d = $m_Ltrivalibs_utils_events_gestures$package$().lN(this.ls.es());
  if ((d === null)) {
    this.ek = null;
    this.dt = 0.0;
    this.el = false;
    this.ej = false;
    this.cN = false;
  } else {
    var pid = d.bi;
    if ((!(((this.ek !== null) && (pid !== null)) && $m_sr_BoxesRunTime$().fx((+this.ek), (+pid))))) {
      this.ek = pid;
      this.dt = 0.0;
      this.el = false;
      this.ej = false;
    }
    this.dt = (this.dt + tpf);
    if (this.ej) {
      this.cN = true;
    } else if ((this.dt < this.lq)) {
      var dx = (d.du - d.h8);
      var dy = (d.dv - d.h9);
      var p$proxy2 = ((dx * dx) + (dy * dy));
      if (((+Math.sqrt(p$proxy2)) > this.lr)) {
        this.el = true;
      }
      this.cN = false;
    } else if (this.el) {
      this.cN = false;
    } else {
      this.ej = true;
      this.cN = true;
    }
  }
});
var $d_Ltrivalibs_utils_events_HoldGesture = new $TypeData().i($c_Ltrivalibs_utils_events_HoldGesture, "trivalibs.utils.events.HoldGesture", ({
  ev: 1
}));
function $p_Ltrivalibs_utils_events_InputState__freeSlot__Ltrivalibs_utils_events_Pointer($thiz) {
  var i = 0;
  while ((i < ($thiz.eo.length | 0))) {
    if (($thiz.eo[i].bi === null)) {
      return $thiz.eo[i];
    }
    i = ((1 + i) | 0);
  }
  return null;
}
function $p_Ltrivalibs_utils_events_InputState__slotById__D__Ltrivalibs_utils_events_Pointer($thiz, id) {
  var i = 0;
  while ((i < ($thiz.aR.length | 0))) {
    var p = $thiz.aR[i];
    if (((p.bi !== null) && $m_sr_BoxesRunTime$().fx((+p.bi), id))) {
      return p;
    }
    i = ((1 + i) | 0);
  }
  return null;
}
function $p_Ltrivalibs_utils_events_InputState__removePointer__D__V($thiz, id) {
  var p = $p_Ltrivalibs_utils_events_InputState__slotById__D__Ltrivalibs_utils_events_Pointer($thiz, id);
  if ((p !== null)) {
    p.bi = null;
    var idx = $m_sjs_js_ArrayOps$().hz($thiz.aR, p, 0);
    if ((idx >= 0)) {
      $thiz.aR.splice(idx, 1);
    }
  }
}
function $p_Ltrivalibs_utils_events_InputState__install__V($thiz) {
  var i = 0;
  while ((i < $thiz.lx)) {
    $thiz.eo.push(new $c_Ltrivalibs_utils_events_Pointer());
    i = ((1 + i) | 0);
  }
  $m_Ltrivalibs_utils_events_keyboard$package$().og($thiz.em, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((k$3) => {
    if ((!(!(!(!(!$thiz.en.hasOwnProperty(k$3))))))) {
      var value$proxy1 = (+Date.now());
      $thiz.en[k$3] = value$proxy1;
      if ((!($thiz.al === (void 0)))) {
        (0, $thiz.al)();
      }
    }
  })), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((k$3$1) => {
    delete $thiz.en[k$3$1];
    if ((!($thiz.al === (void 0)))) {
      (0, $thiz.al)();
    }
  })), false);
  $m_Ltrivalibs_utils_events_pointer$package$().oN($thiz.lu, $m_Ltrivalibs_utils_events_pointer$package$().oO(), new $c_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078(((v1$2, v2$2, v3$2, v4$2, v5$2) => {
    var button = (v1$2 | 0);
    var id = (+v2$2);
    var x$1 = (+v3$2);
    var y = (+v4$2);
    if ($thiz.lw) {
      $thiz.em.focus();
    }
    var key$proxy3 = ("" + button);
    var value$proxy2 = (+Date.now());
    $thiz.fp[key$proxy3] = value$proxy2;
    var slot = $p_Ltrivalibs_utils_events_InputState__freeSlot__Ltrivalibs_utils_events_Pointer($thiz);
    if ((slot !== null)) {
      slot.bi = id;
      slot.h7 = button;
      (+Date.now());
      slot.h8 = x$1;
      slot.h9 = y;
      slot.du = x$1;
      slot.dv = y;
      $thiz.aR.push(slot);
      ($thiz.aR.length | 0);
    }
    if ((!($thiz.al === (void 0)))) {
      (0, $thiz.al)();
    }
  })), new $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825(((v1$2$1, v2$2$1, v3$2$1) => {
    var id$1 = (+v1$2$1);
    var x$2 = (+v2$2$1);
    var y$1 = (+v3$2$1);
    var p = $p_Ltrivalibs_utils_events_InputState__slotById__D__Ltrivalibs_utils_events_Pointer($thiz, id$1);
    if ((p !== null)) {
      p.du = x$2;
      p.dv = y$1;
      if ((($thiz.aR.length | 0) > 0)) {
        $thiz.aR[0];
      }
    }
  })), new $c_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a(((v1$2$2, v2$2$2, v3$2$2, v4$2$1) => {
    var button$1 = (v1$2$2 | 0);
    var id$2 = (+v2$2$2);
    delete $thiz.fp[("" + button$1)];
    $p_Ltrivalibs_utils_events_InputState__removePointer__D__V($thiz, id$2);
    if ((!($thiz.al === (void 0)))) {
      (0, $thiz.al)();
    }
  })), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v1$2$3) => {
    $p_Ltrivalibs_utils_events_InputState__removePointer__D__V($thiz, (+v1$2$3));
    if ((!($thiz.al === (void 0)))) {
      (0, $thiz.al)();
    }
  })), $thiz.ly);
  $thiz.em.addEventListener("focus", $thiz.lv);
  $thiz.em.addEventListener("blur", $thiz.lt);
}
/** @constructor */
function $c_Ltrivalibs_utils_events_InputState(el, keyTarget, suppressContextMenu, onActivity, focusOnPointerDown, maxPointers) {
  this.lu = null;
  this.em = null;
  this.ly = false;
  this.al = null;
  this.lw = false;
  this.lx = 0;
  this.en = null;
  this.fp = null;
  this.eo = null;
  this.aR = null;
  this.lv = null;
  this.lt = null;
  this.lu = el;
  this.em = keyTarget;
  this.ly = suppressContextMenu;
  this.al = onActivity;
  this.lw = focusOnPointerDown;
  this.lx = maxPointers;
  this.en = ({});
  this.fp = ({});
  this.eo = [];
  this.aR = [];
  if ($m_sr_BoxesRunTime$().V(keyTarget, window)) {
    (!(!document.hasFocus()));
  } else {
    $m_sr_BoxesRunTime$().V(keyTarget, document.activeElement);
  }
  this.lv = ((_$1$3) => {
    if ((!(this.al === (void 0)))) {
      (0, this.al)();
    }
  });
  this.lt = ((_$2$3) => {
    if ((!(this.al === (void 0)))) {
      (0, this.al)();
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
$p.b6 = (function(key) {
  return (!(!(!(!this.en.hasOwnProperty(key)))));
});
$p.oe = (function(button) {
  var key$proxy7 = ("" + button);
  return (!(!(!(!this.fp.hasOwnProperty(key$proxy7)))));
});
$p.m8 = (function() {
  return (this.aR.length | 0);
});
var $d_Ltrivalibs_utils_events_InputState = new $TypeData().i($c_Ltrivalibs_utils_events_InputState, "trivalibs.utils.events.InputState", ({
  ew: 1
}));
/** @constructor */
function $c_Ltrivalibs_utils_events_Pointer() {
  this.bi = null;
  this.h7 = 0;
  this.h8 = 0.0;
  this.h9 = 0.0;
  this.du = 0.0;
  this.dv = 0.0;
  this.bi = null;
  this.h7 = 0;
  this.h8 = 0.0;
  this.h9 = 0.0;
  this.du = 0.0;
  this.dv = 0.0;
}
$p = $c_Ltrivalibs_utils_events_Pointer.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_events_Pointer;
/** @constructor */
function $h_Ltrivalibs_utils_events_Pointer() {
}
$h_Ltrivalibs_utils_events_Pointer.prototype = $p;
var $d_Ltrivalibs_utils_events_Pointer = new $TypeData().i($c_Ltrivalibs_utils_events_Pointer, "trivalibs.utils.events.Pointer", ({
  ex: 1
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
$p.lN = (function(pointers) {
  var i = 0;
  while ((i < (pointers.length | 0))) {
    var p = pointers[i];
    if ((p.h7 === 0)) {
      return p;
    }
    i = ((1 + i) | 0);
  }
  return null;
});
var $d_Ltrivalibs_utils_events_gestures$package$ = new $TypeData().i($c_Ltrivalibs_utils_events_gestures$package$, "trivalibs.utils.events.gestures$package$", ({
  ey: 1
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
$p.oc = (function(canvas, initialFocus, holdDelay, holdRadius, suppressContextMenu, onActivity, dragGlideHalfLife, dragGlideMinSpeed) {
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
  ez: 1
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
$p.og = (function(el, onDown, onUp, keepDefault) {
  var down = ((e$3) => {
    var isTab = (e$3.code === "Tab");
    if (((!keepDefault) && (!isTab))) {
      e$3.preventDefault();
    }
    if ((!(!(!e$3.repeat)))) {
      onDown.g(e$3.code);
    }
  });
  var up = ((e$3$1) => {
    onUp.g(e$3$1.code);
  });
  el.addEventListener("keydown", down);
  el.addEventListener("keyup", up);
  return new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => {
    el.removeEventListener("keydown", down);
    el.removeEventListener("keyup", up);
  }));
});
var $d_Ltrivalibs_utils_events_keyboard$package$ = new $TypeData().i($c_Ltrivalibs_utils_events_keyboard$package$, "trivalibs.utils.events.keyboard$package$", ({
  eA: 1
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
$p.oN = (function(el, moveTarget, onDown, onMove, onUp, onCancel, suppressContextMenu) {
  var downFn = ((e$3) => {
    onDown.mX((e$3.button | 0), (+e$3.pointerId), (+e$3.clientX), (+e$3.clientY), (!(!e$3.isPrimary)));
  });
  var moveFn = ((e$3$1) => {
    onMove.mZ((+e$3$1.pointerId), (+e$3$1.clientX), (+e$3$1.clientY));
  });
  var upFn = ((e$3$2) => {
    onUp.mY((e$3$2.button | 0), (+e$3$2.pointerId), (+e$3$2.clientX), (+e$3$2.clientY));
  });
  var cancelFn = ((e$3$3) => {
    onCancel.g((+e$3$3.pointerId));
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
$p.oO = (function() {
  return window;
});
var $d_Ltrivalibs_utils_events_pointer$package$ = new $TypeData().i($c_Ltrivalibs_utils_events_pointer$package$, "trivalibs.utils.events.pointer$package$", ({
  eB: 1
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
$p.eC = (function() {
  return (+Math.random());
});
$p.hF = (function(min, max) {
  return (((+Math.random()) * (max - min)) + min);
});
$p.oX = (function(max) {
  return $doubleToInt(((+Math.random()) * max));
});
$p.fF = (function() {
  return ((((+Math.random()) + (+Math.random())) + (+Math.random())) / 3.0);
});
$p.dy = (function() {
  return ((2.0 * $m_Ltrivalibs_utils_random_random$package$().fF()) - 1.0);
});
$p.m7 = (function(arr) {
  if (((arr.length | 0) === 0)) {
    throw new $c_sjs_js_JavaScriptException(Error("pick(): empty array")).y;
  }
  return arr[$doubleToInt(((+Math.random()) * (arr.length | 0)))];
});
$p.mi = (function(arr) {
  var i = (((arr.length | 0) - 1) | 0);
  while ((i > 0)) {
    var j = $doubleToInt(((+Math.random()) * ((1 + i) | 0)));
    var tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
    i = ((i - 1) | 0);
  }
});
$p.mj = (function(arr) {
  var out = Array.from(arr);
  $m_Ltrivalibs_utils_random_random$package$().mi(out);
  return out;
});
var $d_Ltrivalibs_utils_random_random$package$ = new $TypeData().i($c_Ltrivalibs_utils_random_random$package$, "trivalibs.utils.random.random$package$", ({
  eE: 1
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
  this.fO = null;
  $n_jl_Character$ = this;
  this.fO = $constArrUDiffs_I(67, "1C]4m6m=c4]4]4]4]4]4]4]4]4]3g4]2m9]2m1Jm1m9s4g5mm6]3]4mm12>mEm1m6m1]3]=]DI]1<m24mIs4g2c4w9];]4]<]3m3m=m3mH]8]2m=mBHm3]4mK3{gggg2:g=m@]13]4E]");
}
$p = $c_jl_Character$.prototype = new $h_O();
$p.constructor = $c_jl_Character$;
/** @constructor */
function $h_jl_Character$() {
}
$h_jl_Character$.prototype = $p;
$p.pE = (function(codePoint) {
  if (((codePoint >>> 0) > 1114111)) {
    throw $ct_jl_IllegalArgumentException__(new $c_jl_IllegalArgumentException());
  }
  return String.fromCodePoint(codePoint);
});
$p.nz = (function(codePoint, radix) {
  if ((codePoint < 256)) {
    var value = (((((codePoint - 48) | 0) >>> 0) <= 9) ? ((codePoint - 48) | 0) : (((((codePoint - 65) | 0) >>> 0) <= 25) ? ((codePoint - 55) | 0) : (((((codePoint - 97) | 0) >>> 0) <= 25) ? ((codePoint - 87) | 0) : (-1))));
  } else if (((((codePoint - 65313) | 0) >>> 0) <= 25)) {
    var value = ((codePoint - 65303) | 0);
  } else if (((((codePoint - 65345) | 0) >>> 0) <= 25)) {
    var value = ((codePoint - 65335) | 0);
  } else {
    var p = $m_ju_Arrays$().nb(this.fO, codePoint);
    var zeroCodePointIndex = ((p < 0) ? (((-2) - p) | 0) : p);
    if ((zeroCodePointIndex < 0)) {
      var value = (-1);
    } else {
      var v = ((codePoint - this.fO.m[zeroCodePointIndex]) | 0);
      var value = ((v > 9) ? (-1) : v);
    }
  }
  return ((value < radix) ? value : (-1));
});
var $d_jl_Character$ = new $TypeData().i($c_jl_Character$, "java.lang.Character$", ({
  an: 1,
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
$p.eA = (function(s) {
  throw new $c_jl_NumberFormatException((("For input string: \"" + s) + "\""));
});
$p.of = (function(s, radix, overflowBarrier) {
  if ((s === null)) {
    $m_jl_Integer$().eA(s);
  }
  var len = s.length;
  if ((len === 0)) {
    $m_jl_Integer$().eA(s);
  }
  var character = $m_jl_Character$();
  var firstChar = s.charCodeAt(0);
  var negative = (firstChar === 45);
  var sign = (negative ? (-1) : 0);
  var i = ((negative || (firstChar === 43)) | 0);
  if ((i >= len)) {
    $m_jl_Integer$().eA(s);
  }
  var java$lang$IntFloatBits$Int32Box$$value = 0;
  java$lang$IntFloatBits$Int32Box$$value = 0;
  while ((i !== len)) {
    var x = character.nz(s.charCodeAt(i), radix);
    if (((x < 0) || ((java$lang$IntFloatBits$Int32Box$$value >>> 0) > (overflowBarrier >>> 0)))) {
      $m_jl_Integer$().eA(s);
    }
    var x$2 = java$lang$IntFloatBits$Int32Box$$value;
    var x$3 = Math.imul(x$2, radix);
    var v = ((x$3 + x) | 0);
    java$lang$IntFloatBits$Int32Box$$value = v;
    i = ((1 + i) | 0);
  }
  if (((java$lang$IntFloatBits$Int32Box$$value >>> 0) > (((2147483647 - sign) | 0) >>> 0))) {
    $m_jl_Integer$().eA(s);
  }
  return (((java$lang$IntFloatBits$Int32Box$$value ^ sign) - sign) | 0);
});
var $d_jl_Integer$ = new $TypeData().i($c_jl_Integer$, "java.lang.Integer$", ({
  aq: 1,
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
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.n)));
}
function $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, s, e, enableSuppression, writableStackTrace) {
  $thiz.hX = s;
  if (writableStackTrace) {
    $thiz.nQ();
  }
  return $thiz;
}
class $c_jl_Throwable extends Error {
  constructor() {
    super();
    this.hX = null;
  }
  hw() {
    return this.hX;
  }
  nQ() {
    var reference = ((this instanceof $c_sjs_js_JavaScriptException) ? this.y : this);
    if ((Object.prototype.toString.call(reference) !== "[object Error]")) {
      if (((Error.captureStackTrace === (void 0)) || (!(!Object.isSealed(this))))) {
        new Error();
      } else {
        Error.captureStackTrace(this);
      }
    }
    return this;
  }
  C() {
    var className = $objectClassName(this);
    var message = this.hw();
    return ((message === null) ? className : ((className + ": ") + message));
  }
  W() {
    return $c_O.prototype.W.call(this);
  }
  O(that) {
    return $c_O.prototype.O.call(this, that);
  }
  get "message"() {
    var m = this.hw();
    return ((m === null) ? "" : m);
  }
  get "name"() {
    return $objectClassName(this);
  }
  "toString"() {
    return this.C();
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
$p.C = (function() {
  return "<function1>";
});
/** @constructor */
function $c_sc_WithFilter() {
}
$p = $c_sc_WithFilter.prototype = new $h_O();
$p.constructor = $c_sc_WithFilter;
/** @constructor */
function $h_sc_WithFilter() {
}
$h_sc_WithFilter.prototype = $p;
function $p_sci_Range$__description__I__I__I__Z__T($thiz, start, end, step, isInclusive) {
  return ((((start + (isInclusive ? " to " : " until ")) + end) + " by ") + step);
}
/** @constructor */
function $c_sci_Range$() {
}
$p = $c_sci_Range$.prototype = new $h_O();
$p.constructor = $c_sci_Range$;
/** @constructor */
function $h_sci_Range$() {
}
$h_sci_Range$.prototype = $p;
$p.mg = (function(start, end, step, isInclusive) {
  throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ($p_sci_Range$__description__I__I__I__Z__T(this, start, end, step, isInclusive) + ": seqs cannot contain more than Int.MaxValue elements."));
});
$p.pc = (function(what) {
  return new $c_ju_NoSuchElementException((what + " on empty Range"));
});
var $d_sci_Range$ = new $TypeData().i($c_sci_Range$, "scala.collection.immutable.Range$", ({
  bb: 1,
  a: 1
}));
var $n_sci_Range$;
function $m_sci_Range$() {
  if ((!$n_sci_Range$)) {
    $n_sci_Range$ = new $c_sci_Range$();
  }
  return $n_sci_Range$;
}
/** @constructor */
function $c_sr_AbstractFunction0() {
}
$p = $c_sr_AbstractFunction0.prototype = new $h_O();
$p.constructor = $c_sr_AbstractFunction0;
/** @constructor */
function $h_sr_AbstractFunction0() {
}
$h_sr_AbstractFunction0.prototype = $p;
$p.C = (function() {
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
$p.C = (function() {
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
$p.C = (function() {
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
$p.C = (function() {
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
$p.C = (function() {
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
$p.C = (function() {
  return "<function5>";
});
/** @constructor */
function $c_sr_DoubleRef(elem) {
  this.cZ = 0.0;
  this.cZ = elem;
}
$p = $c_sr_DoubleRef.prototype = new $h_O();
$p.constructor = $c_sr_DoubleRef;
/** @constructor */
function $h_sr_DoubleRef() {
}
$h_sr_DoubleRef.prototype = $p;
$p.C = (function() {
  return ("" + this.cZ);
});
var $d_sr_DoubleRef = new $TypeData().i($c_sr_DoubleRef, "scala.runtime.DoubleRef", ({
  bG: 1,
  a: 1
}));
/** @constructor */
function $c_s_util_hashing_MurmurHash3$() {
  this.dG = 0;
  this.im = 0;
  this.mz = 0;
  $n_s_util_hashing_MurmurHash3$ = this;
  this.dG = $f_T__hashCode__I("Seq");
  this.im = $f_T__hashCode__I("Map");
  $f_T__hashCode__I("Set");
  this.mz = this.pI($m_sci_Nil$(), this.im);
}
$p = $c_s_util_hashing_MurmurHash3$.prototype = new $h_s_util_hashing_MurmurHash3();
$p.constructor = $c_s_util_hashing_MurmurHash3$;
/** @constructor */
function $h_s_util_hashing_MurmurHash3$() {
}
$h_s_util_hashing_MurmurHash3$.prototype = $p;
$p.hH = (function(xs) {
  return ($is_sc_IndexedSeq(xs) ? this.o7(xs, this.dG) : ((xs instanceof $c_sci_List) ? this.ok(xs, this.dG) : this.oD(xs, this.dG)));
});
var $d_s_util_hashing_MurmurHash3$ = new $TypeData().i($c_s_util_hashing_MurmurHash3$, "scala.util.hashing.MurmurHash3$", ({
  bR: 1,
  bQ: 1
}));
var $n_s_util_hashing_MurmurHash3$;
function $m_s_util_hashing_MurmurHash3$() {
  if ((!$n_s_util_hashing_MurmurHash3$)) {
    $n_s_util_hashing_MurmurHash3$ = new $c_s_util_hashing_MurmurHash3$();
  }
  return $n_s_util_hashing_MurmurHash3$;
}
function $p_Lsketches_rooms_columns_DriftingColors__swapCandidates__I__sjs_js_Array($thiz, index) {
  var array = $thiz.g6;
  var res = [];
  var len = (array.length | 0);
  var i = 0;
  while ((i < len)) {
    var x0 = array[i];
    var x$2 = $thiz.d2[index];
    if ((((x0 === null) ? (x$2 === null) : (x0 === x$2)) || (!$m_sjs_js_ArrayOps$().nr($thiz.d2, x0)))) {
      (res.push(x0) | 0);
    }
    i = ((1 + i) | 0);
  }
  return res;
}
/** @constructor */
function $c_Lsketches_rooms_columns_DriftingColors(palette, selectionSize, swapsPerPillar, dropFromPalette) {
  this.j3 = 0;
  this.g6 = null;
  this.d2 = null;
  this.j3 = swapsPerPillar;
  var \u03b42$ = $m_Ltrivalibs_utils_random_random$package$().mj(palette.gd);
  this.g6 = \u03b42$.slice(dropFromPalette);
  this.d2 = $m_Lsketches_rooms_columns_Pillars$package$().oL(this.g6, selectionSize);
}
$p = $c_Lsketches_rooms_columns_DriftingColors.prototype = new $h_O();
$p.constructor = $c_Lsketches_rooms_columns_DriftingColors;
/** @constructor */
function $h_Lsketches_rooms_columns_DriftingColors() {
}
$h_Lsketches_rooms_columns_DriftingColors.prototype = $p;
$p.oy = (function() {
  var end = this.j3;
  var isEmpty = (end <= 0);
  var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
  if ((!isEmpty)) {
    var i = 0;
    while (true) {
      var index = $m_Ltrivalibs_utils_random_random$package$().oX((this.d2.length | 0));
      this.d2[index] = $m_Ltrivalibs_utils_random_random$package$().m7($p_Lsketches_rooms_columns_DriftingColors__swapCandidates__I__sjs_js_Array(this, index));
      if ((i === scala$collection$immutable$Range$$lastElement)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  return this.d2.slice();
});
var $d_Lsketches_rooms_columns_DriftingColors = new $TypeData().i($c_Lsketches_rooms_columns_DriftingColors, "sketches.rooms.columns.DriftingColors", ({
  bT: 1,
  bV: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_bloom_Bloom$$anon$1(bloomP$1, resultP$1, p$1, uBlurRadius$1, uIntensity$1) {
  this.je = null;
  this.jd = null;
  this.jf = null;
  this.jg = null;
  this.je = p$1;
  this.jd = bloomP$1;
  this.jf = resultP$1;
  this.jg = resultP$1;
}
$p = $c_Lsketchlib_utils_bloom_Bloom$$anon$1.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_bloom_Bloom$$anon$1;
/** @constructor */
function $h_Lsketchlib_utils_bloom_Bloom$$anon$1() {
}
$h_Lsketchlib_utils_bloom_Bloom$$anon$1.prototype = $p;
$p.oG = (function() {
  var Painter_this = this.je;
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this, this.jd);
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this, this.jf);
});
var $d_Lsketchlib_utils_bloom_Bloom$$anon$1 = new $TypeData().i($c_Lsketchlib_utils_bloom_Bloom$$anon$1, "sketchlib.utils.bloom.Bloom$$anon$1", ({
  c5: 1,
  c3: 1
}));
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__rebuildLayers__V($thiz) {
  if (($thiz.bK > 0.0)) {
    var pairs = $m_Lsketchlib_utils_mirror_GaussianMirrorReflection$().pp($thiz.jo, $thiz.gk, $thiz.dN, $thiz.gg, $thiz.gf);
    $m_Lsketchlib_utils_mirror_GaussianMirrorReflection$().po($thiz.gi, $thiz.ji, $thiz.jk, $thiz.jj, $thiz.gk, $thiz.eZ, $thiz.jp, $thiz.js, $thiz.jt, $thiz.gl, $thiz.gm, $thiz.jn, pairs);
    var layers = [$thiz.jh];
    var i = 0;
    while ((i < (pairs << 1))) {
      layers.push($thiz.gi[i]);
      i = ((1 + i) | 0);
    }
    $thiz.dL.eE((void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), layers, (void 0), (void 0), (void 0), (void 0), (void 0));
  }
}
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__applySizing__V($thiz) {
  if (($thiz.bK > 0.0)) {
    var sigma = ((0.01 * $thiz.gg) * $thiz.dN);
    var p$proxy2 = ($thiz.gh * sigma);
    var p$proxy3 = (+Math.ceil(p$proxy2));
    var other$proxy1 = (0.5 * $thiz.dO);
    var mx = (+Math.min(p$proxy3, other$proxy1));
    var $x_1 = $thiz.gh;
    var p$proxy4 = $thiz.gf;
    var p$proxy5 = (($x_1 * sigma) * (+Math.max(p$proxy4, 1.0)));
    var p$proxy6 = (+Math.ceil(p$proxy5));
    var other$proxy2 = (0.5 * $thiz.bK);
    var my = (+Math.min(p$proxy6, other$proxy2));
    var pw = $doubleToInt(($thiz.dO + (2.0 * mx)));
    var ph = $doubleToInt(($thiz.bK + (2.0 * my)));
    $thiz.eY.eE(pw, ph, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
    $thiz.dL.eE(pw, ph, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
    var BufferBinding_this = $thiz.gl;
    var value$proxy10 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(pw, ph);
    var a = BufferBinding_this.t;
    a[0] = value$proxy10.h;
    a[1] = value$proxy10.f;
    BufferBinding_this.v();
    var BufferBinding_this$2 = $thiz.gm;
    var value$proxy11 = $thiz.dN;
    var a$1 = BufferBinding_this$2.t;
    a$1[0] = value$proxy11;
    BufferBinding_this$2.v();
    $thiz.eW = ($thiz.dO / pw);
    $thiz.eX = ($thiz.bK / ph);
    var BufferBinding_this$3 = $thiz.jq;
    var value$proxy12 = new $c_Ltrivalibs_graphics_math_cpu_Vec4($thiz.eW, $thiz.eX, (mx / pw), (my / ph));
    var a$2 = BufferBinding_this$3.t;
    a$2[0] = value$proxy12.aY;
    a$2[1] = value$proxy12.aO;
    a$2[2] = value$proxy12.aP;
    a$2[3] = value$proxy12.aN;
    BufferBinding_this$3.v();
    $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__rebuildLayers__V($thiz);
  }
}
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__deriveRefH__V($thiz) {
  var $x_2 = $thiz.bK;
  var $x_1 = $thiz.eV.bw;
  var this$1 = $thiz.eV;
  $thiz.dN = (($x_2 * $x_1) / $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().hT(this$1.bw, this$1.cJ));
}
function $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__default$proxy1$1__Ltrivalibs_graphics_math_cpu_Mat4($thiz) {
  var this$1 = $thiz.eV;
  return $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), this$1.fk, $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$(), this$1.mt());
}
/** @constructor */
function $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1(mirrorPanel$1, cropPanel$1, blurPanel$1, camera$1, blurStrength$1, blurRatioVertical$1, bakeLayer$1, pairCache$2, overscan$1, uRes$3, uVisHeight$3, uCrop$1, resolutionScale$1, uBlurStrength$3, strengthScale$2, uRatioVertical$3, uStrengthOffset$3, reflMat$1, uVp$1, uInvVp$1, p$4, scaleFactor$3, blurShadeH$2, cachedScale$2, blurShadeV$2, sampler$3) {
  this.jh = null;
  this.gi = null;
  this.dL = null;
  this.gh = 0.0;
  this.eY = null;
  this.gl = null;
  this.gm = null;
  this.jq = null;
  this.gj = 0.0;
  this.dM = null;
  this.jp = null;
  this.jo = 0.0;
  this.js = null;
  this.jt = null;
  this.jl = null;
  this.ju = null;
  this.jr = null;
  this.eZ = null;
  this.gk = 0.0;
  this.ji = null;
  this.jk = null;
  this.jj = null;
  this.jn = null;
  this.jm = null;
  this.eV = null;
  this.gg = 0.0;
  this.gf = 0.0;
  this.dO = 0.0;
  this.bK = 0.0;
  this.dN = 0.0;
  this.eW = 0.0;
  this.eX = 0.0;
  this.jh = bakeLayer$1;
  this.gi = pairCache$2;
  this.dL = blurPanel$1;
  this.gh = overscan$1;
  this.eY = mirrorPanel$1;
  this.gl = uRes$3;
  this.gm = uVisHeight$3;
  this.jq = uCrop$1;
  this.gj = resolutionScale$1;
  this.dM = cropPanel$1;
  this.jp = uBlurStrength$3;
  this.jo = strengthScale$2;
  this.js = uRatioVertical$3;
  this.jt = uStrengthOffset$3;
  this.jl = reflMat$1;
  this.ju = uVp$1;
  this.jr = uInvVp$1;
  this.eZ = p$4;
  this.gk = scaleFactor$3;
  this.ji = blurShadeH$2;
  this.jk = cachedScale$2;
  this.jj = blurShadeV$2;
  this.jn = sampler$3;
  this.jm = ((cropPanel$1 === null) ? blurPanel$1 : cropPanel$1);
  this.eV = camera$1;
  this.gg = blurStrength$1;
  this.gf = blurRatioVertical$1;
  this.dO = 0.0;
  this.bK = 0.0;
  this.dN = 0.0;
  this.eW = 1.0;
  this.eX = 1.0;
}
$p = $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1;
/** @constructor */
function $h_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1() {
}
$h_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1.prototype = $p;
$p.p9 = (function(w, h) {
  var x = $doubleToInt((w * this.gj));
  var sw = ((x > 1) ? x : 1);
  var x$1 = $doubleToInt((h * this.gj));
  var sh = ((x$1 > 1) ? x$1 : 1);
  this.dO = sw;
  this.bK = sh;
  $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__deriveRefH__V(this);
  if ((this.dM !== null)) {
    this.dM.eE(sw, sh, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  }
  $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__applySizing__V(this);
});
$p.oF = (function(vp) {
  var cameraVP = ((vp === (void 0)) ? $p_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1__default$proxy1$1__Ltrivalibs_graphics_math_cpu_Mat4(this) : vp);
  var m$1 = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), new $c_Ltrivalibs_graphics_math_cpu_Mat4(this.eW, 0.0, 0.0, 0.0, 0.0, this.eX, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0), $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$(), $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), cameraVP, $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$(), this.jl));
  var BufferBinding_this = this.ju;
  var a = BufferBinding_this.t;
  a[0] = m$1.bO;
  a[1] = m$1.bP;
  a[2] = m$1.bQ;
  a[3] = m$1.bR;
  a[4] = m$1.bS;
  a[5] = m$1.bT;
  a[6] = m$1.bU;
  a[7] = m$1.bV;
  a[8] = m$1.bW;
  a[9] = m$1.bX;
  a[10] = m$1.bY;
  a[11] = m$1.bZ;
  a[12] = m$1.c0;
  a[13] = m$1.c1;
  a[14] = m$1.c2;
  a[15] = m$1.c3;
  BufferBinding_this.v();
  var BufferBinding_this$2 = this.jr;
  var value$proxy14 = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__inverse__O__Ltrivalibs_graphics_math_Mat4Base__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), m$1, $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$());
  var a$1 = BufferBinding_this$2.t;
  a$1[0] = value$proxy14.bO;
  a$1[1] = value$proxy14.bP;
  a$1[2] = value$proxy14.bQ;
  a$1[3] = value$proxy14.bR;
  a$1[4] = value$proxy14.bS;
  a$1[5] = value$proxy14.bT;
  a$1[6] = value$proxy14.bU;
  a$1[7] = value$proxy14.bV;
  a$1[8] = value$proxy14.bW;
  a$1[9] = value$proxy14.bX;
  a$1[10] = value$proxy14.bY;
  a$1[11] = value$proxy14.bZ;
  a$1[12] = value$proxy14.c0;
  a$1[13] = value$proxy14.c1;
  a$1[14] = value$proxy14.c2;
  a$1[15] = value$proxy14.c3;
  BufferBinding_this$2.v();
  if ((this.dM !== null)) {
    var Painter_this = this.eZ;
    var c$proxy1 = this.dM;
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this, this.eY);
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this, this.dL);
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this, c$proxy1);
  } else {
    var Painter_this$2 = this.eZ;
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this$2, this.eY);
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(Painter_this$2, this.dL);
  }
});
var $d_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1 = new $TypeData().i($c_Lsketchlib_utils_mirror_GaussianMirrorReflection$$anon$1, "sketchlib.utils.mirror.GaussianMirrorReflection$$anon$1", ({
  c8: 1,
  c6: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_package$package$$anon$1(idx$2) {
  this.jB = 0;
  this.jB = idx$2;
}
$p = $c_Ltrivalibs_graphics_geometry_package$package$$anon$1.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_package$package$$anon$1;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_package$package$$anon$1() {
}
$h_Ltrivalibs_graphics_geometry_package$package$$anon$1.prototype = $p;
$p.bB = (function(t) {
  return t.an(this.jB);
});
var $d_Ltrivalibs_graphics_geometry_package$package$$anon$1 = new $TypeData().i($c_Ltrivalibs_graphics_geometry_package$package$$anon$1, "trivalibs.graphics.geometry.package$package$$anon$1", ({
  cz: 1,
  ct: 1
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
$p.nY = (function(t, r, s) {
  var x = r.bd;
  var y = r.be;
  var z = r.bf;
  var w = r.bc;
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
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4(((1.0 - (yy + zz)) * s.c), ((xy + wz) * s.c), ((xz - wy) * s.c), 0.0, ((xy - wz) * s.d), ((1.0 - (xx + zz)) * s.d), ((yz + wx) * s.d), 0.0, ((xz + wy) * s.b), ((yz - wx) * s.b), ((1.0 - (xx + yy)) * s.b), 0.0, t.c, t.d, t.b, 1.0);
});
var $d_Ltrivalibs_graphics_math_cpu_Mat4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Mat4$, "trivalibs.graphics.math.cpu.Mat4$", ({
  cR: 1,
  cF: 1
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
  cV: 1,
  cX: 1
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
  this.jC = null;
  this.jD = false;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec4$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec4$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec4$() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec4$.prototype = $p;
$p.hx = (function() {
  if ((!this.jD)) {
    this.jC = new $c_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2();
    this.jD = true;
  }
  return this.jC;
});
var $d_Ltrivalibs_graphics_math_cpu_Vec4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4$, "trivalibs.graphics.math.cpu.Vec4$", ({
  d1: 1,
  cN: 1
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
  this.jE = null;
  this.jE = f$2;
}
$p = $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13() {
}
$h_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13.prototype = $p;
$p.a7 = (function(s) {
  return this.jE.g(s);
});
var $d_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13 = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13, "trivalibs.graphics.math.gpu.LeftScalar$$anon$13", ({
  d5: 1,
  d3: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_LetExpr(name) {
  this.a = null;
  this.jF = null;
  this.jF = name;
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
  return (((("  let " + this.jF) + " = ") + value.a) + ";");
});
var $d_Ltrivalibs_graphics_math_gpu_LetExpr = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_LetExpr, "trivalibs.graphics.math.gpu.LetExpr", ({
  d6: 1,
  af: 1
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
  db: 1,
  ad: 1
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
$p.cm = (function(m, x$2, v, x$4, x$5) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + m.a) + " * ") + v.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Mat4ImmutableOpsG_FloatExpr_Mat4Expr$", ({
  dc: 1,
  cG: 1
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
$p.eq = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("abs(" + a.a) + ")"));
});
$p.lR = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("fract(" + a.a) + ")"));
});
$p.nL = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("exp(" + a.a) + ")"));
});
$p.pn = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("sin(" + a.a) + ")"));
});
$p.fC = (function(a, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("min(" + a.a) + ", ") + other.a) + ")"));
});
$p.fB = (function(a, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("max(" + a.a) + ", ") + other.a) + ")"));
});
$p.hn = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("saturate(" + a.a) + ")"));
});
$p.lQ = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(" + a.a) + " * 2.0 - 1.0)"));
});
$p.fy = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(" + a.a) + " * 0.5 + 0.5)"));
});
$p.cT = (function(a, b, t) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("mix(" + a.a) + ", ") + b.a) + ", ") + t.a) + ")"));
});
$p.ao = (function(a, edge0, edge1) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("smoothstep(" + edge0.a) + ", ") + edge1.a) + ", ") + a.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$, "trivalibs.graphics.math.gpu.float_expr$package$given_NumExt_FloatExpr$", ({
  dd: 1,
  eC: 1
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
$p.bj = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.a) + " + ") + b.a) + ")"));
});
$p.ep = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.a) + " - ") + b.a) + ")"));
});
$p.av = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.a) + " * ") + b.a) + ")"));
});
$p.mI = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.a) + " / ") + b.a) + ")"));
});
$p.pG = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(-" + a.a) + ")"));
});
$p.lA = (function(a, b) {
  return this.bj(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(b));
});
$p.by = (function(a, b) {
  return this.ep(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(b));
});
$p.A = (function(a, b) {
  return this.av(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(b));
});
$p.fq = (function(a, b) {
  return this.mI(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(b));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$, "trivalibs.graphics.math.gpu.float_expr$package$given_NumOps_FloatExpr$", ({
  de: 1,
  eD: 1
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
$p.N = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".x"));
});
$p.w = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".y"));
});
$p.eu = (function(v, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("dot(" + v.a) + ", ") + other.a) + ")"));
});
$p.nE = (function(v, other) {
  return this.eu(v, $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().pD(other));
});
$p.oj = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("length(" + v.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec2BaseG_FloatExpr_Vec2Expr$", ({
  df: 1,
  cI: 1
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
$p.hc = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " + ") + other.a) + ")"));
});
$p.mR = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " + ") + scalar.a) + ")"));
});
$p.mK = (function(v, x$2, scalar) {
  return this.mR(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(scalar));
});
$p.fJ = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " - ") + other.a) + ")"));
});
$p.pw = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " - ") + scalar.a) + ")"));
});
$p.mJ = (function(v, x$2, scalar) {
  return this.pw(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(scalar));
});
$p.ou = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " * ") + other.a) + ")"));
});
$p.ot = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " * ") + scalar.a) + ")"));
});
$p.lB = (function(v, x$2, scalar) {
  return this.ot(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(scalar));
});
$p.hq = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " / ") + other.a) + ")"));
});
$p.nA = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " / ") + scalar.a) + ")"));
});
$p.ha = (function(v, x$2, scalar) {
  return this.nA(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(scalar));
});
$p.mN = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("abs(" + v.a) + ")"));
});
$p.hu = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("fract(" + v.a) + ")"));
});
$p.m3 = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("min(" + v.a) + ", ") + other.a) + ")"));
});
$p.oo = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("max(" + v.a) + ", ") + other.a) + ")"));
});
$p.lP = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(" + v.a) + " * 2.0 - 1.0)"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec2ImmutableOpsG_FloatExpr_Vec2Expr$", ({
  dg: 1,
  cJ: 1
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
$p.N = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".x"));
});
$p.w = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".y"));
});
$p.cX = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".z"));
});
$p.eu = (function(v, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("dot(" + v.a) + ", ") + other.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec3BaseG_FloatExpr_Vec3Expr$", ({
  dh: 1,
  cK: 1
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
$p.hd = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " + ") + other.a) + ")"));
});
$p.mS = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " + ") + scalar.a) + ")"));
});
$p.mL = (function(v, x$2, scalar) {
  return this.mS(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(scalar));
});
$p.fK = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " - ") + other.a) + ")"));
});
$p.px = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " - ") + scalar.a) + ")"));
});
$p.lz = (function(v, x$2, scalar) {
  return this.px(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(scalar));
});
$p.aF = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " * ") + scalar.a) + ")"));
});
$p.cO = (function(v, x$2, scalar) {
  return this.aF(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(scalar));
});
$p.nB = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " / ") + scalar.a) + ")"));
});
$p.nu = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("cross(" + v.a) + ", ") + other.a) + ")"));
});
$p.hE = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("normalize(" + v.a) + ")"));
});
$p.nK = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("exp(" + v.a) + ")"));
});
$p.oq = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("min(" + v.a) + ", ") + other.a) + ")"));
});
$p.hB = (function(v, x$2, b, t) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("mix(" + v.a) + ", ") + b.a) + ", ") + t.a) + ")"));
});
$p.hA = (function(v, x$2, b, t) {
  return this.hB(v, x$2, $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().dA(b), t);
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec3ImmutableOpsG_FloatExpr_Vec3Expr$", ({
  di: 1,
  cL: 1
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
$p.N = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".x"));
});
$p.w = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".y"));
});
$p.cX = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".z"));
});
$p.cn = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.a + ".w"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec4BaseG_FloatExpr_Vec4Expr$", ({
  dj: 1,
  ae: 1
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
$p.mT = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " + ") + other.a) + ")"));
});
$p.hC = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.a) + " * ") + scalar.a) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec4ImmutableOpsG_FloatExpr_Vec4Expr$", ({
  dk: 1,
  cO: 1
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
  this.as = null;
  this.gy = null;
  this.gz = null;
  this.gx = null;
  this.f4 = null;
  this.as = canvas;
  this.gy = format;
  this.gz = null;
  this.gx = null;
  this.f4 = [];
}
$p = $c_Ltrivalibs_graphics_painter_CanvasSurface.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_CanvasSurface;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_CanvasSurface() {
}
$h_Ltrivalibs_graphics_painter_CanvasSurface.prototype = $p;
$p.pN = (function() {
  return (this.as.width | 0);
});
$p.o5 = (function() {
  return (this.as.height | 0);
});
$p.np = (function(painter) {
  var device = painter.l;
  this.gz = device.queue;
  var canvasContext = $m_Ltrivalibs_graphics_painter_WebGPU$().o0(this.as);
  var f$proxy1 = this.gy;
  canvasContext.configure(({
    "device": device,
    "format": f$proxy1
  }));
  this.gx = canvasContext;
  this.as.width = (this.as.clientWidth | 0);
  this.as.height = (this.as.clientHeight | 0);
  var observer = new ResizeObserver(((entries$3) => {
    var entry = entries$3[0];
    var rw = (+entry.contentRect.width);
    var rh = (+entry.contentRect.height);
    if (((rw > 0.0) && (rh > 0.0))) {
      var w = $doubleToInt(rw);
      var h = $doubleToInt(rh);
      if (((w !== (this.as.width | 0)) || (h !== (this.as.height | 0)))) {
        this.as.width = w;
        this.as.height = h;
        var k = 0;
        while ((k < (this.f4.length | 0))) {
          (0, this.f4[k])(w, h);
          k = ((1 + k) | 0);
        }
      }
    }
  }));
  observer.observe(this.as);
});
$p.nv = (function() {
  return this.gx.getCurrentTexture();
});
$p.oS = (function(encoder) {
  this.gz.submit([encoder.finish()]);
});
$p.oC = (function(cb) {
  this.f4.push(cb);
});
function $isArrayOf_Ltrivalibs_graphics_painter_CanvasSurface(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ah)));
}
var $d_Ltrivalibs_graphics_painter_CanvasSurface = new $TypeData().i($c_Ltrivalibs_graphics_painter_CanvasSurface, "trivalibs.graphics.painter.CanvasSurface", ({
  ah: 1,
  dD: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Layer(painter, shade) {
  this.jN = 0;
  this.jM = null;
  this.db = null;
  this.e2 = null;
  this.gF = null;
  this.f7 = 0;
  this.e1 = 0;
  this.aQ = null;
  this.f8 = null;
  this.f6 = null;
  this.db = painter;
  this.e2 = shade;
  $f_Ltrivalibs_graphics_painter_Bindable__$init$__V(this);
  this.gF = null;
  this.f7 = (-1);
  this.e1 = (-1);
  this.aQ = [];
  this.f8 = [];
  this.f6 = new $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter);
}
$p = $c_Ltrivalibs_graphics_painter_Layer.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Layer;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Layer() {
}
$h_Ltrivalibs_graphics_painter_Layer.prototype = $p;
$p.et = (function() {
  return this.jN;
});
$p.hh = (function() {
  return this.jM;
});
$p.fr = (function(x$1) {
  this.jN = x$1;
});
$p.hi = (function(x$1) {
  this.jM = x$1;
});
$p.mh = (function() {
  return this.e2;
});
$p.bz = (function() {
  return this.aQ;
});
$p.bn = (function() {
  return this.f8;
});
$p.m2 = (function() {
  return ((this.e2.dl !== null) && (((this.f8.length | 0) === 0) || (this.f8[0] === null)));
});
$p.oQ = (function(panel) {
  if (this.m2()) {
    var dict$proxy1 = panel.e9;
    var key$proxy1 = this.e2.ee[0];
    if ((!(!(!(!(!dict$proxy1.hasOwnProperty(key$proxy1))))))) {
      var items = this.f6.e0;
      if (((items.length | 0) === 0)) {
        return true;
      } else {
        var any = false;
        var i = 0;
        while (((i < (items.length | 0)) && (!any))) {
          var pbs = items[i].bn();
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
$p.pg = (function(blendState, mipSource, mipTarget) {
  if ((blendState !== (void 0))) {
    this.gF = blendState;
  }
  if ((mipSource !== (void 0))) {
    var v = (mipSource | 0);
    this.f7 = v;
  }
  if ((mipTarget !== (void 0))) {
    var v$1 = (mipTarget | 0);
    this.e1 = v$1;
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Layer = new $TypeData().i($c_Ltrivalibs_graphics_painter_Layer, "trivalibs.graphics.painter.Layer", ({
  dx: 1,
  ag: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Shape(painter, form, shade) {
  this.kf = 0;
  this.ke = null;
  this.fj = null;
  this.ef = null;
  this.gP = null;
  this.gN = null;
  this.gM = null;
  this.cb = null;
  this.kg = null;
  this.gO = null;
  this.fj = painter;
  this.ef = form;
  this.gP = shade;
  $f_Ltrivalibs_graphics_painter_Bindable__$init$__V(this);
  this.gN = "none";
  this.gM = null;
  this.cb = [];
  this.kg = [];
  this.gO = new $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter);
}
$p = $c_Ltrivalibs_graphics_painter_Shape.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Shape;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Shape() {
}
$h_Ltrivalibs_graphics_painter_Shape.prototype = $p;
$p.et = (function() {
  return this.kf;
});
$p.hh = (function() {
  return this.ke;
});
$p.fr = (function(x$1) {
  this.kf = x$1;
});
$p.hi = (function(x$1) {
  this.ke = x$1;
});
$p.mh = (function() {
  return this.gP;
});
$p.bz = (function() {
  return this.cb;
});
$p.bn = (function() {
  return this.kg;
});
$p.ph = (function(cullMode, blendState) {
  if ((cullMode !== (void 0))) {
    this.gN = cullMode;
  }
  if ((blendState !== (void 0))) {
    this.gM = blendState;
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Shape = new $TypeData().i($c_Ltrivalibs_graphics_painter_Shape, "trivalibs.graphics.painter.Shape", ({
  dC: 1,
  ag: 1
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
$p.eI = (function() {
  return "front_facing";
});
$p.eJ = (function() {
  return "bool";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$, "trivalibs.graphics.shader.builtins$package$BuiltinFrontFacing$given_BuiltinType_BuiltinFrontFacing$", ({
  dR: 1,
  C: 1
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
$p.eI = (function() {
  return "instance_index";
});
$p.eJ = (function() {
  return "u32";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$, "trivalibs.graphics.shader.builtins$package$BuiltinInstanceIndex$given_BuiltinType_BuiltinInstanceIndex$", ({
  dS: 1,
  C: 1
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
$p.eI = (function() {
  return "position";
});
$p.eJ = (function() {
  return "vec4<f32>";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$, "trivalibs.graphics.shader.builtins$package$BuiltinPosition$given_BuiltinType_BuiltinPosition$", ({
  dT: 1,
  C: 1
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
$p.eI = (function() {
  return "vertex_index";
});
$p.eJ = (function() {
  return "u32";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$, "trivalibs.graphics.shader.builtins$package$BuiltinVertexIndex$given_BuiltinType_BuiltinVertexIndex$", ({
  dU: 1,
  C: 1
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
  this.gY = null;
  this.gY = prefix;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor() {
}
$h_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor.prototype = $p;
$p.s = (function(name) {
  return new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget(((this.gY === "") ? name : ((this.gY + ".") + name)));
});
var $d_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor, "trivalibs.graphics.shader.dsl.TypedAssignAccessor", ({
  e1: 1,
  z: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(prefix) {
  this.gZ = null;
  this.gZ = prefix;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor() {
}
$h_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor.prototype = $p;
$p.i = (function(name) {
  return ((this.gZ === "") ? $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), name) : $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), ((this.gZ + ".") + name)));
});
var $d_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor, "trivalibs.graphics.shader.dsl.TypedExprAccessor", ({
  e2: 1,
  z: 1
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
  e3: 1,
  z: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_VertexOut(prefix) {
  this.kp = null;
  this.cg = null;
  this.kp = prefix;
  this.cg = new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget((prefix + ".position"));
}
$p = $c_Ltrivalibs_graphics_shader_dsl_VertexOut.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_VertexOut;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_VertexOut() {
}
$h_Ltrivalibs_graphics_shader_dsl_VertexOut.prototype = $p;
$p.s = (function(name) {
  return new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget(((this.kp + ".") + name));
});
var $d_Ltrivalibs_graphics_shader_dsl_VertexOut = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_VertexOut, "trivalibs.graphics.shader.dsl.VertexOut", ({
  e5: 1,
  z: 1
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
$p.bA = (function() {
  return false;
});
$p.bo = (function() {
  return "texture_depth_2d";
});
$p.cj = (function() {
  return true;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fDepthTexture2D$, "trivalibs.graphics.shader.types$package$given_WGSLType_DepthTexture2D$", ({
  eo: 1,
  m: 1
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
$p.cj = (function() {
  return false;
});
$p.bo = (function() {
  return "sampler";
});
$p.bA = (function() {
  return true;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$, "trivalibs.graphics.shader.types$package$given_WGSLType_Sampler$", ({
  ep: 1,
  m: 1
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
$p.bA = (function() {
  return false;
});
$p.cj = (function() {
  return false;
});
$p.bo = (function() {
  return "texture_2d<f32>";
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$, "trivalibs.graphics.shader.types$package$given_WGSLType_Texture2D$", ({
  eq: 1,
  m: 1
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
      return $thiz.U();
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
      return $thiz.aG;
      break;
    }
    case 1: {
      return $thiz.bp;
      break;
    }
    case 2: {
      return $thiz.bD;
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
      return $thiz.az;
      break;
    }
    case 1: {
      return $thiz.aH;
      break;
    }
    case 2: {
      return $thiz.aT;
      break;
    }
    case 3: {
      return $thiz.aU;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (n + " is out of bounds (min 0, max 3)"));
    }
  }
}
/** @constructor */
function $c_sc_IterableOps$WithFilter(self, p) {
  this.i5 = null;
  this.i4 = null;
  this.i5 = self;
  this.i4 = p;
}
$p = $c_sc_IterableOps$WithFilter.prototype = new $h_sc_WithFilter();
$p.constructor = $c_sc_IterableOps$WithFilter;
/** @constructor */
function $h_sc_IterableOps$WithFilter() {
}
$h_sc_IterableOps$WithFilter.prototype = $p;
$p.nR = (function() {
  return new $c_sc_View$Filter(this.i5, this.i4, false);
});
var $d_sc_IterableOps$WithFilter = new $TypeData().i($c_sc_IterableOps$WithFilter, "scala.collection.IterableOps$WithFilter", ({
  aT: 1,
  b5: 1,
  a: 1
}));
function $f_sc_Iterator__concat__F0__sc_Iterator($thiz, xs) {
  return new $c_sc_Iterator$ConcatIterator($thiz).no(xs);
}
function $f_sc_Iterator__sliceIterator__I__I__sc_Iterator($thiz, from, until) {
  var lo = ((from > 0) ? from : 0);
  var rest = ((until < 0) ? (-1) : ((until <= lo) ? 0 : ((until - lo) | 0)));
  return ((rest === 0) ? $m_sc_Iterator$().b7 : new $c_sc_Iterator$SliceIterator($thiz, lo, rest));
}
function $f_sc_Iterator__sameElements__sc_IterableOnce__Z($thiz, that) {
  var those = that.a6();
  while ($thiz.D()) {
    if ((!those.D())) {
      return false;
    }
    if ((!$m_sr_BoxesRunTime$().V($thiz.x(), those.x()))) {
      return false;
    }
  }
  return (!those.D());
}
/** @constructor */
function $c_sc_Iterator$() {
  this.b7 = null;
  $n_sc_Iterator$ = this;
  this.b7 = new $c_sc_Iterator$$anon$19();
}
$p = $c_sc_Iterator$.prototype = new $h_O();
$p.constructor = $c_sc_Iterator$;
/** @constructor */
function $h_sc_Iterator$() {
}
$h_sc_Iterator$.prototype = $p;
var $d_sc_Iterator$ = new $TypeData().i($c_sc_Iterator$, "scala.collection.Iterator$", ({
  aU: 1,
  a: 1,
  aS: 1
}));
var $n_sc_Iterator$;
function $m_sc_Iterator$() {
  if ((!$n_sc_Iterator$)) {
    $n_sc_Iterator$ = new $c_sc_Iterator$();
  }
  return $n_sc_Iterator$;
}
function $isArrayOf_s_math_ScalaNumber(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bs)));
}
/** @constructor */
function $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c(f) {
  this.id = null;
  this.id = f;
}
$p = $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c.prototype = new $h_sr_AbstractFunction0();
$p.constructor = $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c;
/** @constructor */
function $h_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c() {
}
$h_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c.prototype = $p;
$p.es = (function() {
  return (0, this.id)();
});
var $d_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c = new $TypeData().i($c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c, "scala.runtime.AbstractFunction0.$$Lambda$07eded5776954a9c145e92c329afd52873ad179c", ({
  bu: 1,
  bt: 1,
  aE: 1
}));
/** @constructor */
function $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(f) {
  this.ie = null;
  this.ie = f;
}
$p = $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919.prototype = new $h_sr_AbstractFunction1();
$p.constructor = $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919;
/** @constructor */
function $h_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919() {
}
$h_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919.prototype = $p;
$p.g = (function(x0) {
  return (0, this.ie)(x0);
});
var $d_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919 = new $TypeData().i($c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919, "scala.runtime.AbstractFunction1.$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919", ({
  bw: 1,
  bv: 1,
  o: 1
}));
/** @constructor */
function $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(f) {
  this.ig = null;
  this.ig = f;
}
$p = $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8.prototype = new $h_sr_AbstractFunction2();
$p.constructor = $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8;
/** @constructor */
function $h_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8() {
}
$h_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8.prototype = $p;
$p.lD = (function(x0, x1) {
  return (0, this.ig)(x0, x1);
});
var $d_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8 = new $TypeData().i($c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8, "scala.runtime.AbstractFunction2.$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8", ({
  by: 1,
  bx: 1,
  aF: 1
}));
/** @constructor */
function $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825(f) {
  this.ih = null;
  this.ih = f;
}
$p = $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825.prototype = new $h_sr_AbstractFunction3();
$p.constructor = $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825;
/** @constructor */
function $h_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825() {
}
$h_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825.prototype = $p;
$p.mZ = (function(x0, x1, x2) {
  return (0, this.ih)(x0, x1, x2);
});
var $d_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825 = new $TypeData().i($c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825, "scala.runtime.AbstractFunction3.$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825", ({
  bA: 1,
  bz: 1,
  aG: 1
}));
/** @constructor */
function $c_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a(f) {
  this.ii = null;
  this.ii = f;
}
$p = $c_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a.prototype = new $h_sr_AbstractFunction4();
$p.constructor = $c_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a;
/** @constructor */
function $h_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a() {
}
$h_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a.prototype = $p;
$p.mY = (function(x0, x1, x2, x3) {
  return (0, this.ii)(x0, x1, x2, x3);
});
var $d_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a = new $TypeData().i($c_sr_AbstractFunction4_$$Lambda$451042f443265710aa66de6985cba67480d9b00a, "scala.runtime.AbstractFunction4.$$Lambda$451042f443265710aa66de6985cba67480d9b00a", ({
  bC: 1,
  bB: 1,
  aH: 1
}));
/** @constructor */
function $c_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078(f) {
  this.ij = null;
  this.ij = f;
}
$p = $c_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078.prototype = new $h_sr_AbstractFunction5();
$p.constructor = $c_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078;
/** @constructor */
function $h_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078() {
}
$h_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078.prototype = $p;
$p.mX = (function(x0, x1, x2, x3, x4) {
  return (0, this.ij)(x0, x1, x2, x3, x4);
});
var $d_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078 = new $TypeData().i($c_sr_AbstractFunction5_$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078, "scala.runtime.AbstractFunction5.$$Lambda$e688b1adbc65539969b4b8c5192c202236fd1078", ({
  bE: 1,
  bD: 1,
  aI: 1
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
$p.dx = (function(f) {
  return ((arg1$2) => f.g(arg1$2));
});
var $d_sjs_js_Any$ = new $TypeData().i($c_sjs_js_Any$, "scala.scalajs.js.Any$", ({
  bL: 1,
  bN: 1,
  bO: 1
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
$p.p0 = (function(center, dir, length, thickness, facing, height) {
  var p$proxy1 = ((dir.h * dir.h) + (dir.f * dir.f));
  var len = (+Math.sqrt(p$proxy1));
  var d = new $c_Ltrivalibs_graphics_math_cpu_Vec2((0.5 * ((dir.h / len) * length)), (0.5 * ((dir.f / len) * length)));
  var n = new $c_Ltrivalibs_graphics_math_cpu_Vec2((((-d.f) / length) * thickness), ((d.h / length) * thickness));
  return new $c_Lsketchlib_utils_room_Ring([new $c_Ltrivalibs_graphics_math_cpu_Vec2(((center.h + d.h) + n.h), ((center.f + d.f) + n.f)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(((center.h + d.h) - n.h), ((center.f + d.f) - n.f)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(((center.h - d.h) - n.h), ((center.f - d.f) - n.f)), new $c_Ltrivalibs_graphics_math_cpu_Vec2(((center.h - d.h) + n.h), ((center.f - d.f) + n.f))], facing, height);
});
var $d_Lsketchlib_utils_room_Ring$ = new $TypeData().i($c_Lsketchlib_utils_room_Ring$, "sketchlib.utils.room.Ring$", ({
  cf: 1,
  bq: 1,
  br: 1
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
$p.g = (function(x) {
  return new $c_Ltrivalibs_graphics_math_cpu_Vec4((+x.az), (+x.aH), (+x.aT), (+x.aU));
});
var $d_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2, "trivalibs.graphics.math.cpu.Vec4$$anon$2", ({
  d2: 1,
  T: 1,
  o: 1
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
$p.g = (function(x) {
  return $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().S((+x));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1 = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1, "trivalibs.graphics.math.gpu.float_expr$package$$anon$1", ({
  da: 1,
  T: 1,
  o: 1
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
$p.bA = (function() {
  return false;
});
$p.cj = (function() {
  return false;
});
$p.bo = (function() {
  return "f32";
});
$p.eG = (function() {
  return "float32";
});
$p.ew = (function() {
  return 1;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$, "trivalibs.graphics.shader.types$package$given_F32Type_Float$", ({
  ej: 1,
  m: 1,
  x: 1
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
$p.bA = (function() {
  return false;
});
$p.cj = (function() {
  return false;
});
$p.bo = (function() {
  return "mat4x4<f32>";
});
$p.eG = (function() {
  return "";
});
$p.ew = (function() {
  return 16;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$, "trivalibs.graphics.shader.types$package$given_F32Type_Mat4$", ({
  ek: 1,
  m: 1,
  x: 1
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
$p.bA = (function() {
  return false;
});
$p.cj = (function() {
  return false;
});
$p.bo = (function() {
  return "vec2<f32>";
});
$p.eG = (function() {
  return "float32x2";
});
$p.ew = (function() {
  return 2;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec2$", ({
  el: 1,
  m: 1,
  x: 1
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
$p.bA = (function() {
  return false;
});
$p.cj = (function() {
  return false;
});
$p.bo = (function() {
  return "vec3<f32>";
});
$p.eG = (function() {
  return "float32x3";
});
$p.ew = (function() {
  return 3;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec3$", ({
  em: 1,
  m: 1,
  x: 1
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
$p.bA = (function() {
  return false;
});
$p.cj = (function() {
  return false;
});
$p.bo = (function() {
  return "vec4<f32>";
});
$p.eG = (function() {
  return "float32x4";
});
$p.ew = (function() {
  return 4;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec4$", ({
  en: 1,
  m: 1,
  x: 1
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
  al: 1,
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
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.O)));
}
var $d_jl_Character = new $TypeData().i(0, "java.lang.Character", ({
  O: 1,
  a: 1,
  f: 1,
  g: 1
}), ((x) => (x instanceof $Char)));
class $c_jl_RuntimeException extends $c_jl_Exception {
}
/** @constructor */
function $c_jl_StringBuilder() {
  this.a8 = null;
  this.a8 = "";
}
$p = $c_jl_StringBuilder.prototype = new $h_O();
$p.constructor = $c_jl_StringBuilder;
/** @constructor */
function $h_jl_StringBuilder() {
}
$h_jl_StringBuilder.prototype = $p;
$p.C = (function() {
  return this.a8;
});
$p.B = (function() {
  return this.a8.length;
});
$p.lI = (function(index) {
  return this.a8.charCodeAt(index);
});
var $d_jl_StringBuilder = new $TypeData().i($c_jl_StringBuilder, "java.lang.StringBuilder", ({
  aw: 1,
  D: 1,
  aj: 1,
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
$p.am = (function() {
  return (-1);
});
$p.hb = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.a6 = (function() {
  return this;
});
$p.fw = (function(n) {
  return this.fI(n, (-1));
});
$p.fI = (function(from, until) {
  return $f_sc_Iterator__sliceIterator__I__I__sc_Iterator(this, from, until);
});
$p.C = (function() {
  return "<iterator>";
});
function $f_sc_SeqOps__isEmpty__Z($thiz) {
  return ($thiz.ey(0) === 0);
}
function $f_sc_SeqOps__sameElements__sc_IterableOnce__Z($thiz, that) {
  var thisKnownSize = $thiz.am();
  if ((thisKnownSize !== (-1))) {
    var thatKnownSize = that.am();
    if ((thatKnownSize !== (-1))) {
      if ((thisKnownSize !== thatKnownSize)) {
        return false;
      }
      if ((thisKnownSize === 0)) {
        return true;
      }
    }
  }
  return $f_sc_Iterator__sameElements__sc_IterableOnce__Z($thiz.a6(), that);
}
/** @constructor */
function $c_Lsketches_rooms_columns_Face(wall, leftArris, rightArris) {
  this.ar = null;
  this.d3 = false;
  this.d4 = false;
  this.ar = wall;
  this.d3 = leftArris;
  this.d4 = rightArris;
}
$p = $c_Lsketches_rooms_columns_Face.prototype = new $h_O();
$p.constructor = $c_Lsketches_rooms_columns_Face;
/** @constructor */
function $h_Lsketches_rooms_columns_Face() {
}
$h_Lsketches_rooms_columns_Face.prototype = $p;
$p.aS = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.W = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().n(acc, 2181757);
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().L(this.ar));
  acc = $m_sr_Statics$().n(acc, (this.d3 ? 1231 : 1237));
  acc = $m_sr_Statics$().n(acc, (this.d4 ? 1231 : 1237));
  return $m_sr_Statics$().ad(acc, 3);
});
$p.O = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lsketches_rooms_columns_Face)) {
    if (((this.d3 === x$0.d3) && (this.d4 === x$0.d4))) {
      var x = this.ar;
      var x$2 = x$0.ar;
      return ((x === null) ? (x$2 === null) : x.O(x$2));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.C = (function() {
  return $m_sr_ScalaRunTime$().cP(this);
});
$p.ax = (function() {
  return 3;
});
$p.ay = (function() {
  return "Face";
});
$p.an = (function(n) {
  switch (n) {
    case 0: {
      return this.ar;
      break;
    }
    case 1: {
      return this.d3;
      break;
    }
    case 2: {
      return this.d4;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lsketches_rooms_columns_Face(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a5)));
}
var $d_Lsketches_rooms_columns_Face = new $TypeData().i($c_Lsketches_rooms_columns_Face, "sketches.rooms.columns.Face", ({
  a5: 1,
  b: 1,
  e: 1,
  a: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Beam(a, b, width, height, soffitY) {
  this.b9 = null;
  this.ba = null;
  this.aW = 0.0;
  this.br = 0.0;
  this.cx = 0.0;
  this.b9 = a;
  this.ba = b;
  this.aW = width;
  this.br = height;
  this.cx = soffitY;
}
$p = $c_Lsketchlib_utils_room_Beam.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Beam;
/** @constructor */
function $h_Lsketchlib_utils_room_Beam() {
}
$h_Lsketchlib_utils_room_Beam.prototype = $p;
$p.aS = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.W = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().n(acc, 2066383);
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().L(this.b9));
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().L(this.ba));
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().bm(this.aW));
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().bm(this.br));
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().bm(this.cx));
  return $m_sr_Statics$().ad(acc, 5);
});
$p.O = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lsketchlib_utils_room_Beam)) {
    if ((((this.aW === x$0.aW) && (this.br === x$0.br)) && (this.cx === x$0.cx))) {
      var x = this.b9;
      var x$2 = x$0.b9;
      var $x_1 = ((x === null) ? (x$2 === null) : (x === x$2));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$3 = this.ba;
      var x$4 = x$0.ba;
      return ((x$3 === null) ? (x$4 === null) : (x$3 === x$4));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.C = (function() {
  return $m_sr_ScalaRunTime$().cP(this);
});
$p.ax = (function() {
  return 5;
});
$p.ay = (function() {
  return "Beam";
});
$p.an = (function(n) {
  switch (n) {
    case 0: {
      return this.b9;
      break;
    }
    case 1: {
      return this.ba;
      break;
    }
    case 2: {
      return this.aW;
      break;
    }
    case 3: {
      return this.br;
      break;
    }
    case 4: {
      return this.cx;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lsketchlib_utils_room_Beam(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a6)));
}
var $d_Lsketchlib_utils_room_Beam = new $TypeData().i($c_Lsketchlib_utils_room_Beam, "sketchlib.utils.room.Beam", ({
  a6: 1,
  b: 1,
  e: 1,
  a: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_BeamFamily(dir, spacing, phase, width) {
  this.aM = null;
  this.bM = 0.0;
  this.bL = 0.0;
  this.d5 = 0.0;
  this.aM = dir;
  this.bM = spacing;
  this.bL = phase;
  this.d5 = width;
}
$p = $c_Lsketchlib_utils_room_BeamFamily.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_BeamFamily;
/** @constructor */
function $h_Lsketchlib_utils_room_BeamFamily() {
}
$h_Lsketchlib_utils_room_BeamFamily.prototype = $p;
$p.aS = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.W = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().n(acc, (-649758701));
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().L(this.aM));
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().bm(this.bM));
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().bm(this.bL));
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().bm(this.d5));
  return $m_sr_Statics$().ad(acc, 4);
});
$p.O = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lsketchlib_utils_room_BeamFamily)) {
    if ((((this.bM === x$0.bM) && (this.bL === x$0.bL)) && (this.d5 === x$0.d5))) {
      var x = this.aM;
      var x$2 = x$0.aM;
      return ((x === null) ? (x$2 === null) : (x === x$2));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.C = (function() {
  return $m_sr_ScalaRunTime$().cP(this);
});
$p.ax = (function() {
  return 4;
});
$p.ay = (function() {
  return "BeamFamily";
});
$p.an = (function(n) {
  switch (n) {
    case 0: {
      return this.aM;
      break;
    }
    case 1: {
      return this.bM;
      break;
    }
    case 2: {
      return this.bL;
      break;
    }
    case 3: {
      return this.d5;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lsketchlib_utils_room_BeamFamily(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a7)));
}
var $d_Lsketchlib_utils_room_BeamFamily = new $TypeData().i($c_Lsketchlib_utils_room_BeamFamily, "sketchlib.utils.room.BeamFamily", ({
  a7: 1,
  b: 1,
  e: 1,
  a: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Edge(a, b, inwardNormal, arrisAtA) {
  this.J = null;
  this.aa = null;
  this.bs = null;
  this.bN = false;
  this.J = a;
  this.aa = b;
  this.bs = inwardNormal;
  this.bN = arrisAtA;
}
$p = $c_Lsketchlib_utils_room_Edge.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Edge;
/** @constructor */
function $h_Lsketchlib_utils_room_Edge() {
}
$h_Lsketchlib_utils_room_Edge.prototype = $p;
$p.aS = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.W = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().n(acc, 2154973);
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().L(this.J));
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().L(this.aa));
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().L(this.bs));
  acc = $m_sr_Statics$().n(acc, (this.bN ? 1231 : 1237));
  return $m_sr_Statics$().ad(acc, 4);
});
$p.O = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lsketchlib_utils_room_Edge)) {
    if ((this.bN === x$0.bN)) {
      var x = this.J;
      var x$2 = x$0.J;
      var $x_2 = ((x === null) ? (x$2 === null) : (x === x$2));
    } else {
      var $x_2 = false;
    }
    if ($x_2) {
      var x$3 = this.aa;
      var x$4 = x$0.aa;
      var $x_1 = ((x$3 === null) ? (x$4 === null) : (x$3 === x$4));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$5 = this.bs;
      var x$6 = x$0.bs;
      return ((x$5 === null) ? (x$6 === null) : (x$5 === x$6));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.C = (function() {
  return $m_sr_ScalaRunTime$().cP(this);
});
$p.ax = (function() {
  return 4;
});
$p.ay = (function() {
  return "Edge";
});
$p.an = (function(n) {
  switch (n) {
    case 0: {
      return this.J;
      break;
    }
    case 1: {
      return this.aa;
      break;
    }
    case 2: {
      return this.bs;
      break;
    }
    case 3: {
      return this.bN;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lsketchlib_utils_room_Edge(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a8)));
}
var $d_Lsketchlib_utils_room_Edge = new $TypeData().i($c_Lsketchlib_utils_room_Edge, "sketchlib.utils.room.Edge", ({
  a8: 1,
  b: 1,
  e: 1,
  a: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Footprint(rings) {
  this.cA = null;
  this.cA = rings;
}
$p = $c_Lsketchlib_utils_room_Footprint.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Footprint;
/** @constructor */
function $h_Lsketchlib_utils_room_Footprint() {
}
$h_Lsketchlib_utils_room_Footprint.prototype = $p;
$p.aS = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.W = (function() {
  return $m_s_util_hashing_MurmurHash3$().eB(this, (-905123115), true);
});
$p.O = (function(x$0) {
  return ((this === x$0) || ((x$0 instanceof $c_Lsketchlib_utils_room_Footprint) && $m_sr_BoxesRunTime$().V(this.cA, x$0.cA)));
});
$p.C = (function() {
  return $m_sr_ScalaRunTime$().cP(this);
});
$p.ax = (function() {
  return 1;
});
$p.ay = (function() {
  return "Footprint";
});
$p.an = (function(n) {
  if ((n === 0)) {
    return this.cA;
  }
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
function $isArrayOf_Lsketchlib_utils_room_Footprint(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a9)));
}
var $d_Lsketchlib_utils_room_Footprint = new $TypeData().i($c_Lsketchlib_utils_room_Footprint, "sketchlib.utils.room.Footprint", ({
  a9: 1,
  b: 1,
  e: 1,
  a: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Ring(points, facing, height) {
  this.aX = null;
  this.d6 = 0.0;
  this.dS = 0.0;
  this.aX = points;
  this.d6 = facing;
  this.dS = height;
}
$p = $c_Lsketchlib_utils_room_Ring.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Ring;
/** @constructor */
function $h_Lsketchlib_utils_room_Ring() {
}
$h_Lsketchlib_utils_room_Ring.prototype = $p;
$p.aS = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.W = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().n(acc, 2547280);
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().L(this.aX));
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().L(this.d6));
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().bm(this.dS));
  return $m_sr_Statics$().ad(acc, 3);
});
$p.O = (function(x$0) {
  return ((this === x$0) || ((x$0 instanceof $c_Lsketchlib_utils_room_Ring) && (((this.dS === x$0.dS) && $m_sr_BoxesRunTime$().V(this.aX, x$0.aX)) && (this.d6 === x$0.d6))));
});
$p.C = (function() {
  return $m_sr_ScalaRunTime$().cP(this);
});
$p.ax = (function() {
  return 3;
});
$p.ay = (function() {
  return "Ring";
});
$p.an = (function(n) {
  switch (n) {
    case 0: {
      return this.aX;
      break;
    }
    case 1: {
      return this.d6;
      break;
    }
    case 2: {
      return this.dS;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lsketchlib_utils_room_Ring(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aa)));
}
var $d_Lsketchlib_utils_room_Ring = new $TypeData().i($c_Lsketchlib_utils_room_Ring, "sketchlib.utils.room.Ring", ({
  aa: 1,
  b: 1,
  e: 1,
  a: 1
}));
/** @constructor */
function $c_Lsketchlib_utils_room_Wall(center, width, height, inwardNormal) {
  this.aC = null;
  this.E = 0.0;
  this.aD = 0.0;
  this.bt = null;
  this.aC = center;
  this.E = width;
  this.aD = height;
  this.bt = inwardNormal;
}
$p = $c_Lsketchlib_utils_room_Wall.prototype = new $h_O();
$p.constructor = $c_Lsketchlib_utils_room_Wall;
/** @constructor */
function $h_Lsketchlib_utils_room_Wall() {
}
$h_Lsketchlib_utils_room_Wall.prototype = $p;
$p.aS = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.W = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().n(acc, 2688490);
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().L(this.aC));
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().bm(this.E));
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().bm(this.aD));
  acc = $m_sr_Statics$().n(acc, $m_sr_Statics$().L(this.bt));
  return $m_sr_Statics$().ad(acc, 4);
});
$p.O = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lsketchlib_utils_room_Wall)) {
    if (((this.E === x$0.E) && (this.aD === x$0.aD))) {
      var x = this.aC;
      var x$2 = x$0.aC;
      var $x_1 = ((x === null) ? (x$2 === null) : (x === x$2));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$3 = this.bt;
      var x$4 = x$0.bt;
      return ((x$3 === null) ? (x$4 === null) : (x$3 === x$4));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.C = (function() {
  return $m_sr_ScalaRunTime$().cP(this);
});
$p.ax = (function() {
  return 4;
});
$p.ay = (function() {
  return "Wall";
});
$p.an = (function(n) {
  switch (n) {
    case 0: {
      return this.aC;
      break;
    }
    case 1: {
      return this.E;
      break;
    }
    case 2: {
      return this.aD;
      break;
    }
    case 3: {
      return this.bt;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lsketchlib_utils_room_Wall(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ab)));
}
var $d_Lsketchlib_utils_room_Wall = new $TypeData().i($c_Lsketchlib_utils_room_Wall, "sketchlib.utils.room.Wall", ({
  ab: 1,
  b: 1,
  e: 1,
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
  cS: 1,
  ad: 1,
  cE: 1,
  cH: 1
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
  cW: 1,
  ae: 1,
  cM: 1,
  cP: 1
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
  ak: 1,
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
  am: 1,
  n: 1,
  a: 1,
  f: 1,
  g: 1
}), ((x) => $isByte(x)));
function $ct_jl_IllegalArgumentException__T__($thiz, s) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, s, null, true, true);
  return $thiz;
}
function $ct_jl_IllegalArgumentException__($thiz) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, null, null, true, true);
  return $thiz;
}
class $c_jl_IllegalArgumentException extends $c_jl_RuntimeException {
}
var $d_jl_IllegalArgumentException = new $TypeData().i($c_jl_IllegalArgumentException, "java.lang.IllegalArgumentException", ({
  Q: 1,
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
  ap: 1,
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
  ar: 1,
  i: 1,
  h: 1,
  j: 1,
  a: 1
}));
function $isArrayOf_jl_SecurityException(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.at)));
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
  au: 1,
  n: 1,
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
  ay: 1,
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
  aC: 1,
  i: 1,
  h: 1,
  j: 1,
  a: 1
}));
/** @constructor */
function $c_s_Product$$anon$1(outer) {
  this.dB = 0;
  this.i0 = 0;
  this.hZ = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  this.hZ = outer;
  this.dB = 0;
  this.i0 = outer.ax();
}
$p = $c_s_Product$$anon$1.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_s_Product$$anon$1;
/** @constructor */
function $h_s_Product$$anon$1() {
}
$h_s_Product$$anon$1.prototype = $p;
$p.D = (function() {
  return (this.dB < this.i0);
});
$p.x = (function() {
  var result = this.hZ.an(this.dB);
  this.dB = ((1 + this.dB) | 0);
  return result;
});
var $d_s_Product$$anon$1 = new $TypeData().i($c_s_Product$$anon$1, "scala.Product$$anon$1", ({
  aJ: 1,
  k: 1,
  c: 1,
  d: 1,
  l: 1
}));
function $ct_T2__O__O__($thiz, _1, _2) {
  $thiz.fQ = _1;
  $thiz.fR = _2;
  return $thiz;
}
/** @constructor */
function $c_T2() {
  this.fQ = null;
  this.fR = null;
}
$p = $c_T2.prototype = new $h_O();
$p.constructor = $c_T2;
/** @constructor */
function $h_T2() {
}
$h_T2.prototype = $p;
$p.ax = (function() {
  return 2;
});
$p.an = (function(n) {
  return $f_s_Product2__productElement__I__O(this, n);
});
$p.R = (function() {
  return this.fQ;
});
$p.U = (function() {
  return this.fR;
});
$p.C = (function() {
  return (((("(" + this.R()) + ",") + this.U()) + ")");
});
$p.ay = (function() {
  return "Tuple2";
});
$p.aS = (function() {
  return new $c_sr_ScalaRunTime$$anon$1(this);
});
$p.W = (function() {
  return $m_s_util_hashing_MurmurHash3$().eB(this, (-116390334), true);
});
$p.O = (function(x$1) {
  return ((this === x$1) || ((x$1 instanceof $c_T2) && ($m_sr_BoxesRunTime$().V(this.R(), x$1.R()) && $m_sr_BoxesRunTime$().V(this.U(), x$1.U()))));
});
function $isArrayOf_T2(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.F)));
}
var $d_T2 = new $TypeData().i($c_T2, "scala.Tuple2", ({
  F: 1,
  U: 1,
  e: 1,
  b: 1,
  a: 1
}));
/** @constructor */
function $c_T3(_1, _2, _3) {
  this.aG = null;
  this.bp = null;
  this.bD = null;
  this.aG = _1;
  this.bp = _2;
  this.bD = _3;
}
$p = $c_T3.prototype = new $h_O();
$p.constructor = $c_T3;
/** @constructor */
function $h_T3() {
}
$h_T3.prototype = $p;
$p.aS = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.ax = (function() {
  return 3;
});
$p.an = (function(n) {
  return $f_s_Product3__productElement__I__O(this, n);
});
$p.W = (function() {
  return $m_s_util_hashing_MurmurHash3$().eB(this, (-192629203), true);
});
$p.O = (function(x$0) {
  return ((this === x$0) || ((x$0 instanceof $c_T3) && (($m_sr_BoxesRunTime$().V(this.aG, x$0.aG) && $m_sr_BoxesRunTime$().V(this.bp, x$0.bp)) && $m_sr_BoxesRunTime$().V(this.bD, x$0.bD))));
});
$p.ay = (function() {
  return "Tuple3";
});
$p.C = (function() {
  return (((((("(" + this.aG) + ",") + this.bp) + ",") + this.bD) + ")");
});
function $isArrayOf_T3(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.V)));
}
var $d_T3 = new $TypeData().i($c_T3, "scala.Tuple3", ({
  V: 1,
  b: 1,
  e: 1,
  aL: 1,
  a: 1
}));
/** @constructor */
function $c_T4(_1, _2, _3, _4) {
  this.az = null;
  this.aH = null;
  this.aT = null;
  this.aU = null;
  this.az = _1;
  this.aH = _2;
  this.aT = _3;
  this.aU = _4;
}
$p = $c_T4.prototype = new $h_O();
$p.constructor = $c_T4;
/** @constructor */
function $h_T4() {
}
$h_T4.prototype = $p;
$p.aS = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.ax = (function() {
  return 4;
});
$p.an = (function(n) {
  return $f_s_Product4__productElement__I__O(this, n);
});
$p.W = (function() {
  return $m_s_util_hashing_MurmurHash3$().eB(this, (-1542739752), true);
});
$p.O = (function(x$0) {
  return ((this === x$0) || ((x$0 instanceof $c_T4) && ((($m_sr_BoxesRunTime$().V(this.az, x$0.az) && $m_sr_BoxesRunTime$().V(this.aH, x$0.aH)) && $m_sr_BoxesRunTime$().V(this.aT, x$0.aT)) && $m_sr_BoxesRunTime$().V(this.aU, x$0.aU))));
});
$p.ay = (function() {
  return "Tuple4";
});
$p.C = (function() {
  return (((((((("(" + this.az) + ",") + this.aH) + ",") + this.aT) + ",") + this.aU) + ")");
});
function $isArrayOf_T4(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.W)));
}
var $d_T4 = new $TypeData().i($c_T4, "scala.Tuple4", ({
  W: 1,
  b: 1,
  e: 1,
  aM: 1,
  a: 1
}));
function $f_sc_Iterable__toString__T($thiz) {
  return $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, ($thiz.fu() + "("), ", ", ")");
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
$p.D = (function() {
  return false;
});
$p.ow = (function() {
  throw new $c_ju_NoSuchElementException("next on empty iterator");
});
$p.am = (function() {
  return 0;
});
$p.x = (function() {
  this.ow();
});
$p.fI = (function(from, until) {
  return this;
});
var $d_sc_Iterator$$anon$19 = new $TypeData().i($c_sc_Iterator$$anon$19, "scala.collection.Iterator$$anon$19", ({
  aV: 1,
  k: 1,
  c: 1,
  d: 1,
  l: 1
}));
/** @constructor */
function $c_sc_Iterator$$anon$6(p$5, isFlipped$2, outer) {
  this.i7 = null;
  this.i6 = false;
  this.eK = null;
  this.eL = false;
  this.dC = null;
  this.i7 = p$5;
  this.i6 = isFlipped$2;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  this.dC = outer;
  this.eL = false;
}
$p = $c_sc_Iterator$$anon$6.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$$anon$6;
/** @constructor */
function $h_sc_Iterator$$anon$6() {
}
$h_sc_Iterator$$anon$6.prototype = $p;
$p.D = (function() {
  if (this.eL) {
    return true;
  } else {
    if ((!this.dC.D())) {
      return false;
    }
    this.eK = this.dC.x();
    while (((!(!this.i7.g(this.eK))) === this.i6)) {
      if ((!this.dC.D())) {
        return false;
      }
      this.eK = this.dC.x();
    }
    this.eL = true;
    return true;
  }
});
$p.x = (function() {
  if (this.D()) {
    this.eL = false;
    return this.eK;
  } else {
    return $m_sc_Iterator$().b7.x();
  }
});
var $d_sc_Iterator$$anon$6 = new $TypeData().i($c_sc_Iterator$$anon$6, "scala.collection.Iterator$$anon$6", ({
  aW: 1,
  k: 1,
  c: 1,
  d: 1,
  l: 1
}));
function $p_sc_Iterator$ConcatIterator__merge$1__V($thiz) {
  while (true) {
    if (($thiz.ap instanceof $c_sc_Iterator$ConcatIterator)) {
      var c = $thiz.ap;
      $thiz.ap = c.ap;
      $thiz.bF = c.bF;
      if ((c.aJ !== null)) {
        if (($thiz.aI === null)) {
          $thiz.aI = c.aI;
        }
        var x$proxy10 = c.aI;
        if ((x$proxy10 === null)) {
          $m_sr_Scala3RunTime$().fE();
        }
        x$proxy10.dD = $thiz.aJ;
        $thiz.aJ = c.aJ;
      }
    } else {
      return (void 0);
    }
  }
}
function $p_sc_Iterator$ConcatIterator__advance$1__Z($thiz) {
  while (true) {
    if (($thiz.aJ === null)) {
      $thiz.ap = null;
      $thiz.aI = null;
      return false;
    } else {
      $thiz.ap = $thiz.aJ.o4();
      if (($thiz.aI === $thiz.aJ)) {
        var x$proxy12 = $thiz.aI;
        if ((x$proxy12 === null)) {
          $m_sr_Scala3RunTime$().fE();
        }
        $thiz.aI = x$proxy12.dD;
      }
      $thiz.aJ = $thiz.aJ.dD;
      $p_sc_Iterator$ConcatIterator__merge$1__V($thiz);
      if ($thiz.bF) {
        return true;
      } else {
        if ((!(($thiz.ap !== null) && $thiz.ap.D()))) {
          continue;
        }
        $thiz.bF = true;
        return true;
      }
    }
  }
}
/** @constructor */
function $c_sc_Iterator$ConcatIterator(from) {
  this.ap = null;
  this.aJ = null;
  this.aI = null;
  this.bF = false;
  this.ap = from;
  this.aJ = null;
  this.aI = null;
  this.bF = false;
}
$p = $c_sc_Iterator$ConcatIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$ConcatIterator;
/** @constructor */
function $h_sc_Iterator$ConcatIterator() {
}
$h_sc_Iterator$ConcatIterator.prototype = $p;
$p.D = (function() {
  if (this.bF) {
    return true;
  } else if ((this.ap !== null)) {
    if (this.ap.D()) {
      this.bF = true;
      return true;
    } else {
      return $p_sc_Iterator$ConcatIterator__advance$1__Z(this);
    }
  } else {
    return false;
  }
});
$p.x = (function() {
  if (this.D()) {
    this.bF = false;
    var x$proxy13 = this.ap;
    if ((x$proxy13 === null)) {
      $m_sr_Scala3RunTime$().fE();
    }
    return x$proxy13.x();
  } else {
    return $m_sc_Iterator$().b7.x();
  }
});
$p.no = (function(that) {
  var c = new $c_sc_Iterator$ConcatIteratorCell(that, null);
  if ((this.aJ === null)) {
    this.aJ = c;
    this.aI = c;
  } else {
    var x$proxy14 = this.aI;
    if ((x$proxy14 === null)) {
      $m_sr_Scala3RunTime$().fE();
    }
    x$proxy14.dD = c;
    this.aI = c;
  }
  if ((this.ap === null)) {
    this.ap = $m_sc_Iterator$().b7;
  }
  return this;
});
function $isArrayOf_sc_Iterator$ConcatIterator(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.Y)));
}
var $d_sc_Iterator$ConcatIterator = new $TypeData().i($c_sc_Iterator$ConcatIterator, "scala.collection.Iterator$ConcatIterator", ({
  Y: 1,
  k: 1,
  c: 1,
  d: 1,
  l: 1
}));
function $p_sc_Iterator$SliceIterator__skip__V($thiz) {
  while (($thiz.bq > 0)) {
    if ($thiz.bG.D()) {
      $thiz.bG.x();
      $thiz.bq = (($thiz.bq - 1) | 0);
    } else {
      $thiz.bq = 0;
    }
  }
}
function $p_sc_Iterator$SliceIterator__adjustedBound$1__I__I($thiz, lo$1) {
  if (($thiz.aA < 0)) {
    return (-1);
  } else {
    var that = (($thiz.aA - lo$1) | 0);
    return ((that < 0) ? 0 : that);
  }
}
/** @constructor */
function $c_sc_Iterator$SliceIterator(underlying, start, limit) {
  this.bG = null;
  this.aA = 0;
  this.bq = 0;
  this.bG = underlying;
  this.aA = limit;
  this.bq = start;
}
$p = $c_sc_Iterator$SliceIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$SliceIterator;
/** @constructor */
function $h_sc_Iterator$SliceIterator() {
}
$h_sc_Iterator$SliceIterator.prototype = $p;
$p.am = (function() {
  var size = this.bG.am();
  if ((size < 0)) {
    return (-1);
  } else {
    var that = ((size - this.bq) | 0);
    var dropSize = ((that < 0) ? 0 : that);
    if ((this.aA < 0)) {
      return dropSize;
    } else {
      var x = this.aA;
      return ((x < dropSize) ? x : dropSize);
    }
  }
});
$p.D = (function() {
  $p_sc_Iterator$SliceIterator__skip__V(this);
  return ((this.aA !== 0) && this.bG.D());
});
$p.x = (function() {
  $p_sc_Iterator$SliceIterator__skip__V(this);
  if ((this.aA > 0)) {
    this.aA = ((this.aA - 1) | 0);
    return this.bG.x();
  } else {
    return ((this.aA < 0) ? this.bG.x() : $m_sc_Iterator$().b7.x());
  }
});
$p.fI = (function(from, until) {
  var lo = ((from > 0) ? from : 0);
  if ((until < 0)) {
    var rest = $p_sc_Iterator$SliceIterator__adjustedBound$1__I__I(this, lo);
  } else if ((until <= lo)) {
    var rest = 0;
  } else if ((this.aA < 0)) {
    var rest = ((until - lo) | 0);
  } else {
    var x = $p_sc_Iterator$SliceIterator__adjustedBound$1__I__I(this, lo);
    var that = ((until - lo) | 0);
    var rest = ((x < that) ? x : that);
  }
  var sum = ((this.bq + lo) | 0);
  if ((rest === 0)) {
    return $m_sc_Iterator$().b7;
  } else if ((sum < 0)) {
    this.bq = 2147483647;
    this.aA = 0;
    return $f_sc_Iterator__concat__F0__sc_Iterator(this, new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => new $c_sc_Iterator$SliceIterator(this.bG, ((sum - 2147483647) | 0), rest))));
  } else {
    this.bq = sum;
    this.aA = rest;
    return this;
  }
});
var $d_sc_Iterator$SliceIterator = new $TypeData().i($c_sc_Iterator$SliceIterator, "scala.collection.Iterator$SliceIterator", ({
  aY: 1,
  k: 1,
  c: 1,
  d: 1,
  l: 1
}));
function $f_sc_LinearSeqOps__apply__I__O($thiz, n) {
  if ((n < 0)) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
  }
  var skipped = $thiz.nG(n);
  if (skipped.X()) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
  }
  return skipped.hy();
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
      if ((((!a$tailLocal1.X()) && (!b$tailLocal1.X())) && $m_sr_BoxesRunTime$().V(a$tailLocal1.hy(), b$tailLocal1.hy()))) {
        var a$tailLocal1$tmp1 = a$tailLocal1.hM();
        var b$tailLocal1$tmp1 = b$tailLocal1.hM();
        a$tailLocal1 = a$tailLocal1$tmp1;
        b$tailLocal1 = b$tailLocal1$tmp1;
        continue;
      }
      return (a$tailLocal1.X() && b$tailLocal1.X());
    }
  }
}
/** @constructor */
function $c_sr_ScalaRunTime$$anon$1(x$1) {
  this.il = null;
  this.dF = 0;
  this.ik = 0;
  this.il = x$1;
  this.dF = 0;
  this.ik = x$1.ax();
}
$p = $c_sr_ScalaRunTime$$anon$1.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sr_ScalaRunTime$$anon$1;
/** @constructor */
function $h_sr_ScalaRunTime$$anon$1() {
}
$h_sr_ScalaRunTime$$anon$1.prototype = $p;
$p.D = (function() {
  return (this.dF < this.ik);
});
$p.x = (function() {
  var result = this.il.an(this.dF);
  this.dF = ((1 + this.dF) | 0);
  return result;
});
var $d_sr_ScalaRunTime$$anon$1 = new $TypeData().i($c_sr_ScalaRunTime$$anon$1, "scala.runtime.ScalaRunTime$$anon$1", ({
  bJ: 1,
  k: 1,
  c: 1,
  d: 1,
  l: 1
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
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.P)));
}
var $d_jl_Double = new $TypeData().i(0, "java.lang.Double", ({
  P: 1,
  n: 1,
  a: 1,
  f: 1,
  g: 1,
  t: 1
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
  ao: 1,
  n: 1,
  a: 1,
  f: 1,
  g: 1,
  t: 1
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
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.R)));
}
var $d_jl_Integer = new $TypeData().i(0, "java.lang.Integer", ({
  R: 1,
  n: 1,
  a: 1,
  f: 1,
  g: 1,
  t: 1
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
  return $m_RTLong$().mp($thiz, $thizhi);
}
function $isArrayOf_jl_Long(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.S)));
}
var $d_jl_Long = new $TypeData().i(0, "java.lang.Long", ({
  S: 1,
  n: 1,
  a: 1,
  f: 1,
  g: 1,
  t: 1
}), ((x) => (x instanceof $Long)));
class $c_jl_NumberFormatException extends $c_jl_IllegalArgumentException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, s, null, true, true);
  }
}
var $d_jl_NumberFormatException = new $TypeData().i($c_jl_NumberFormatException, "java.lang.NumberFormatException", ({
  as: 1,
  Q: 1,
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
  var str = $m_jl_Character$().pE(ch);
  return ($thiz.indexOf(str) | 0);
}
function $f_T__toString__T($thiz) {
  return $thiz;
}
var $d_T = new $TypeData().i(0, "java.lang.String", ({
  av: 1,
  a: 1,
  f: 1,
  D: 1,
  g: 1,
  t: 1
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
$p.ex = (function(f) {
  $f_sc_IterableOnceOps__foreach__F1__V(this, f);
});
$p.hb = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.fu = (function() {
  return this.dz();
});
function $p_sc_IndexedSeqView$IndexedSeqViewIterator__formatRange$1__I__I($thiz, value) {
  return ((value < 0) ? 0 : ((value > $thiz.aV) ? $thiz.aV : value));
}
/** @constructor */
function $c_sc_IndexedSeqView$IndexedSeqViewIterator(self) {
  this.i3 = null;
  this.bE = 0;
  this.aV = 0;
  this.i3 = self;
  this.bE = 0;
  this.aV = self.B();
}
$p = $c_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_IndexedSeqView$IndexedSeqViewIterator;
/** @constructor */
function $h_sc_IndexedSeqView$IndexedSeqViewIterator() {
}
$h_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = $p;
$p.am = (function() {
  return this.aV;
});
$p.D = (function() {
  return (this.aV > 0);
});
$p.x = (function() {
  if ((this.aV > 0)) {
    var r = this.i3.aw(this.bE);
    this.bE = ((1 + this.bE) | 0);
    this.aV = ((this.aV - 1) | 0);
    return r;
  } else {
    return $m_sc_Iterator$().b7.x();
  }
});
$p.fw = (function(n) {
  if ((n > 0)) {
    this.bE = ((this.bE + n) | 0);
    var b = ((this.aV - n) | 0);
    this.aV = ((b < 0) ? 0 : b);
  }
  return this;
});
$p.fI = (function(from, until) {
  var formatFrom = $p_sc_IndexedSeqView$IndexedSeqViewIterator__formatRange$1__I__I(this, from);
  var formatUntil = $p_sc_IndexedSeqView$IndexedSeqViewIterator__formatRange$1__I__I(this, until);
  var b = ((formatUntil - formatFrom) | 0);
  this.aV = ((b < 0) ? 0 : b);
  this.bE = ((this.bE + formatFrom) | 0);
  return this;
});
var $d_sc_IndexedSeqView$IndexedSeqViewIterator = new $TypeData().i($c_sc_IndexedSeqView$IndexedSeqViewIterator, "scala.collection.IndexedSeqView$IndexedSeqViewIterator", ({
  aR: 1,
  k: 1,
  c: 1,
  d: 1,
  l: 1,
  a: 1
}));
/** @constructor */
function $c_sci_RangeIterator(start, step, lastElement, initiallyEmpty) {
  this.cY = 0;
  this.cr = 0;
  this.cp = false;
  this.cq = 0;
  this.cY = step;
  this.cr = lastElement;
  this.cp = (!initiallyEmpty);
  this.cq = start;
}
$p = $c_sci_RangeIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sci_RangeIterator;
/** @constructor */
function $h_sci_RangeIterator() {
}
$h_sci_RangeIterator.prototype = $p;
$p.am = (function() {
  return (this.cp ? ((1 + ((((this.cr - this.cq) | 0) / $checkIntDivisor(this.cY)) | 0)) | 0) : 0);
});
$p.D = (function() {
  return this.cp;
});
$p.ox = (function() {
  if ((!this.cp)) {
    $m_sc_Iterator$().b7.x();
  }
  var value = this.cq;
  this.cp = (value !== this.cr);
  this.cq = ((value + this.cY) | 0);
  return value;
});
$p.fw = (function(n) {
  if ((n > 0)) {
    var value = this.cq;
    var hi = (value >> 31);
    var value$1 = Math.imul(this.cY, n);
    var hi$1 = (value$1 >> 31);
    var lo = ((value + value$1) | 0);
    var hi$2 = ((((hi + hi$1) | 0) + (((lo >>> 0) < (value >>> 0)) | 0)) | 0);
    if ((this.cY > 0)) {
      var x = this.cr;
      var hi$3 = (x >> 31);
      if (((hi$3 === hi$2) ? ((x >>> 0) < (lo >>> 0)) : (hi$3 < hi$2))) {
        var $x_1_$_lo = x;
        var $x_1_$_hi = hi$3;
      } else {
        var $x_1_$_lo = lo;
        var $x_1_$_hi = hi$2;
      }
      this.cq = $x_1_$_lo;
      var value$2 = this.cr;
      var hi$4 = (value$2 >> 31);
      this.cp = ((hi$2 === hi$4) ? ((lo >>> 0) <= (value$2 >>> 0)) : (hi$2 < hi$4));
    } else if ((this.cY < 0)) {
      var x$2 = this.cr;
      var hi$5 = (x$2 >> 31);
      if (((hi$5 === hi$2) ? ((x$2 >>> 0) > (lo >>> 0)) : (hi$5 > hi$2))) {
        var $x_2_$_lo = x$2;
        var $x_2_$_hi = hi$5;
      } else {
        var $x_2_$_lo = lo;
        var $x_2_$_hi = hi$2;
      }
      this.cq = $x_2_$_lo;
      var value$3 = this.cr;
      var hi$6 = (value$3 >> 31);
      this.cp = ((hi$2 === hi$6) ? ((lo >>> 0) >= (value$3 >>> 0)) : (hi$2 > hi$6));
    }
  }
  return this;
});
$p.x = (function() {
  return this.ox();
});
var $d_sci_RangeIterator = new $TypeData().i($c_sci_RangeIterator, "scala.collection.immutable.RangeIterator", ({
  bd: 1,
  k: 1,
  c: 1,
  d: 1,
  l: 1,
  a: 1
}));
/** @constructor */
function $c_T2$mcDD$sp(_1$mcD$sp, _2$mcD$sp) {
  this.fQ = null;
  this.fR = null;
  this.i1 = 0.0;
  this.i2 = 0.0;
  this.i1 = _1$mcD$sp;
  this.i2 = _2$mcD$sp;
  $ct_T2__O__O__(this, null, null);
}
$p = $c_T2$mcDD$sp.prototype = new $h_T2();
$p.constructor = $c_T2$mcDD$sp;
/** @constructor */
function $h_T2$mcDD$sp() {
}
$h_T2$mcDD$sp.prototype = $p;
$p.U = (function() {
  return this.i2;
});
$p.R = (function() {
  return this.i1;
});
var $d_T2$mcDD$sp = new $TypeData().i($c_T2$mcDD$sp, "scala.Tuple2$mcDD$sp", ({
  aN: 1,
  F: 1,
  U: 1,
  e: 1,
  b: 1,
  a: 1,
  aK: 1
}));
function $f_sc_View__toString__T($thiz) {
  return ($thiz.dz() + "(<not computed>)");
}
class $c_sjs_js_JavaScriptException extends $c_jl_RuntimeException {
  constructor(exception) {
    super();
    this.y = null;
    this.y = exception;
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, null, null, true, true);
  }
  hw() {
    return $dp_toString__T(this.y);
  }
  ay() {
    return "JavaScriptException";
  }
  ax() {
    return 1;
  }
  an(x$1) {
    return ((x$1 === 0) ? this.y : $m_sr_Statics$().od(x$1));
  }
  aS() {
    return new $c_sr_ScalaRunTime$$anon$1(this);
  }
  W() {
    return $m_s_util_hashing_MurmurHash3$().eB(this, 1744042595, true);
  }
  O(x$1) {
    return ((this === x$1) || ((x$1 instanceof $c_sjs_js_JavaScriptException) && $m_sr_BoxesRunTime$().V(this.y, x$1.y)));
  }
}
function $isArrayOf_sjs_js_JavaScriptException(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a4)));
}
var $d_sjs_js_JavaScriptException = new $TypeData().i($c_sjs_js_JavaScriptException, "scala.scalajs.js.JavaScriptException", ({
  a4: 1,
  i: 1,
  h: 1,
  j: 1,
  a: 1,
  e: 1,
  b: 1
}));
function $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq($thiz, n, s) {
  var s$tailLocal1 = s;
  var n$tailLocal1 = n;
  while (true) {
    if (((n$tailLocal1 <= 0) || s$tailLocal1.X())) {
      return s$tailLocal1;
    } else {
      var n$tailLocal1$tmp1 = ((n$tailLocal1 - 1) | 0);
      var s$tailLocal1$tmp1 = s$tailLocal1.hM();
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
$p.C = (function() {
  return $f_sc_View__toString__T(this);
});
$p.dz = (function() {
  return "View";
});
function $f_sc_Seq__equals__O__Z($thiz, o) {
  if (($thiz === o)) {
    return true;
  } else {
    if ($is_sc_Seq(o)) {
      if (o.hm($thiz)) {
        return $thiz.fG(o);
      }
    }
    return false;
  }
}
function $is_sc_Seq(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.s)));
}
function $isArrayOf_sc_Seq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.s)));
}
/** @constructor */
function $c_sc_View$Filter(underlying, p, isFlipped) {
  this.fS = null;
  this.ib = null;
  this.ia = false;
  this.fS = underlying;
  this.ib = p;
  this.ia = isFlipped;
}
$p = $c_sc_View$Filter.prototype = new $h_sc_AbstractView();
$p.constructor = $c_sc_View$Filter;
/** @constructor */
function $h_sc_View$Filter() {
}
$h_sc_View$Filter.prototype = $p;
$p.a6 = (function() {
  var this$1 = this.fS.a6();
  return new $c_sc_Iterator$$anon$6(this.ib, this.ia, this$1);
});
$p.am = (function() {
  return ((this.fS.am() === 0) ? 0 : (-1));
});
$p.X = (function() {
  return (!this.a6().D());
});
var $d_sc_View$Filter = new $TypeData().i($c_sc_View$Filter, "scala.collection.View$Filter", ({
  b4: 1,
  X: 1,
  u: 1,
  c: 1,
  d: 1,
  r: 1,
  q: 1,
  p: 1,
  a: 1,
  Z: 1
}));
/** @constructor */
function $c_sc_AbstractSeq() {
}
$p = $c_sc_AbstractSeq.prototype = new $h_sc_AbstractIterable();
$p.constructor = $c_sc_AbstractSeq;
/** @constructor */
function $h_sc_AbstractSeq() {
}
$h_sc_AbstractSeq.prototype = $p;
$p.fG = (function(that) {
  return $f_sc_SeqOps__sameElements__sc_IterableOnce__Z(this, that);
});
$p.hm = (function(that) {
  return true;
});
$p.O = (function(o) {
  return $f_sc_Seq__equals__O__Z(this, o);
});
$p.W = (function() {
  return $m_s_util_hashing_MurmurHash3$().hH(this);
});
$p.C = (function() {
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
  return (!(!((obj && obj.$classData) && obj.$classData.n.v)));
}
function $isArrayOf_sc_IndexedSeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.v)));
}
function $is_sc_LinearSeq(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.H)));
}
function $isArrayOf_sc_LinearSeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.H)));
}
function $ct_sc_SeqView$Id__sc_SeqOps__($thiz, underlying) {
  $thiz.dE = underlying;
  return $thiz;
}
/** @constructor */
function $c_sc_SeqView$Id() {
  this.dE = null;
}
$p = $c_sc_SeqView$Id.prototype = new $h_sc_AbstractSeqView();
$p.constructor = $c_sc_SeqView$Id;
/** @constructor */
function $h_sc_SeqView$Id() {
}
$h_sc_SeqView$Id.prototype = $p;
$p.aw = (function(idx) {
  return this.dE.aw(idx);
});
$p.B = (function() {
  return this.dE.B();
});
$p.X = (function() {
  return this.dE.X();
});
/** @constructor */
function $c_sc_IndexedSeqView$Id(underlying) {
  this.dE = null;
  $ct_sc_SeqView$Id__sc_SeqOps__(this, underlying);
}
$p = $c_sc_IndexedSeqView$Id.prototype = new $h_sc_SeqView$Id();
$p.constructor = $c_sc_IndexedSeqView$Id;
/** @constructor */
function $h_sc_IndexedSeqView$Id() {
}
$h_sc_IndexedSeqView$Id.prototype = $p;
$p.ey = (function(len) {
  var x = this.B();
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.am = (function() {
  return this.B();
});
$p.a6 = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(this);
});
$p.dz = (function() {
  return "IndexedSeqView";
});
var $d_sc_IndexedSeqView$Id = new $TypeData().i($c_sc_IndexedSeqView$Id, "scala.collection.IndexedSeqView$Id", ({
  aQ: 1,
  b1: 1,
  aO: 1,
  X: 1,
  u: 1,
  c: 1,
  d: 1,
  r: 1,
  q: 1,
  p: 1,
  a: 1,
  Z: 1,
  w: 1,
  b0: 1,
  A: 1,
  aP: 1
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
  return ($is_sci_IndexedSeq(that) ? ($thiz.B() === that.B()) : true);
}
function $f_sci_IndexedSeq__sameElements__sc_IterableOnce__Z($thiz, o) {
  if ($is_sci_IndexedSeq(o)) {
    if (($thiz === o)) {
      return true;
    } else {
      var length = $thiz.B();
      var equal = (length === o.B());
      if (equal) {
        var index = 0;
        var a = $thiz.hg();
        var b = o.hg();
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
          equal = $m_sr_BoxesRunTime$().V($thiz.aw(index), o.aw(index));
          index = ((1 + index) | 0);
        }
        if (((index < length) && equal)) {
          var thisIt = $thiz.a6().fw(index);
          var thatIt = o.a6().fw(index);
          while ((equal && thisIt.D())) {
            equal = $m_sr_BoxesRunTime$().V(thisIt.x(), thatIt.x());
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
  return (!(!((obj && obj.$classData) && obj.$classData.n.B)));
}
function $isArrayOf_sci_IndexedSeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.B)));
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
  this.fT = null;
  this.fT = array;
}
$p = $c_sjsr_WrappedVarArgs.prototype = new $h_O();
$p.constructor = $c_sjsr_WrappedVarArgs;
/** @constructor */
function $h_sjsr_WrappedVarArgs() {
}
$h_sjsr_WrappedVarArgs.prototype = $p;
$p.hm = (function(that) {
  return $f_sci_IndexedSeq__canEqual__O__Z(this, that);
});
$p.fG = (function(o) {
  return $f_sci_IndexedSeq__sameElements__sc_IterableOnce__Z(this, o);
});
$p.hg = (function() {
  return $m_sci_IndexedSeqDefaults$().ic;
});
$p.a6 = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(new $c_sc_IndexedSeqView$Id(this));
});
$p.ey = (function(len) {
  var x = this.B();
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.am = (function() {
  return this.B();
});
$p.O = (function(o) {
  return $f_sc_Seq__equals__O__Z(this, o);
});
$p.W = (function() {
  return $m_s_util_hashing_MurmurHash3$().hH(this);
});
$p.C = (function() {
  return $f_sc_Iterable__toString__T(this);
});
$p.X = (function() {
  return $f_sc_SeqOps__isEmpty__Z(this);
});
$p.ex = (function(f) {
  $f_sc_IterableOnceOps__foreach__F1__V(this, f);
});
$p.hb = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.B = (function() {
  return (this.fT.length | 0);
});
$p.aw = (function(idx) {
  return this.fT[idx];
});
$p.fu = (function() {
  return "WrappedVarArgs";
});
$p.g = (function(v1) {
  return this.aw((v1 | 0));
});
var $d_sjsr_WrappedVarArgs = new $TypeData().i($c_sjsr_WrappedVarArgs, "scala.scalajs.runtime.WrappedVarArgs", ({
  bP: 1,
  B: 1,
  c: 1,
  d: 1,
  r: 1,
  q: 1,
  p: 1,
  K: 1,
  o: 1,
  y: 1,
  w: 1,
  b: 1,
  s: 1,
  M: 1,
  L: 1,
  A: 1,
  v: 1,
  a1: 1,
  N: 1,
  I: 1,
  J: 1,
  a: 1
}));
function $p_sci_Range__isInexact$1__Z($thiz) {
  return ($thiz.cR() ? ($thiz.bH !== $thiz.co) : ((($thiz.bH + $thiz.a9) | 0) !== $thiz.co));
}
function $ct_sci_Range__I__I__I__($thiz, start, end, step) {
  $thiz.a0 = start;
  $thiz.co = end;
  $thiz.a9 = step;
  $thiz.af = ($thiz.cR() ? ((step >= 0) ? (start > end) : (start < end)) : ((step >= 0) ? (start >= end) : (start <= end)));
  if ((step === 0)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "step cannot be 0.");
  }
  var stepSign = (step >> 31);
  var gap = (((((end - start) | 0) ^ stepSign) - stepSign) | 0);
  var absStep = (((step ^ stepSign) - stepSign) | 0);
  var div = (((gap >>> 0) / ($checkIntDivisor(absStep) >>> 0)) | 0);
  $thiz.bI = (($thiz.cR() || (Math.imul(absStep, div) !== gap)) ? ((1 + div) | 0) : div);
  if ((((-3) & ((1 + step) | 0)) === 0)) {
    var $x_1 = ($thiz.cR() ? end : ((end - step) | 0));
  } else {
    var n = (($thiz.bI - 1) | 0);
    var $x_1 = (($thiz.a0 + Math.imul($thiz.a9, n)) | 0);
  }
  $thiz.bH = $x_1;
  return $thiz;
}
/** @constructor */
function $c_sci_Range() {
  this.a0 = 0;
  this.co = 0;
  this.a9 = 0;
  this.af = false;
  this.bI = 0;
  this.bH = 0;
}
$p = $c_sci_Range.prototype = new $h_sci_AbstractSeq();
$p.constructor = $c_sci_Range;
/** @constructor */
function $h_sci_Range() {
}
$h_sci_Range.prototype = $p;
$p.hm = (function(that) {
  return $f_sci_IndexedSeq__canEqual__O__Z(this, that);
});
$p.dz = (function() {
  return "IndexedSeq";
});
$p.ey = (function(len) {
  var x = this.B();
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.am = (function() {
  return this.B();
});
$p.a6 = (function() {
  return new $c_sci_RangeIterator(this.a0, this.a9, this.bH, this.af);
});
$p.X = (function() {
  return this.af;
});
$p.B = (function() {
  if (this.af) {
    return 0;
  } else {
    if ((this.bI <= 0)) {
      $m_sci_Range$().mg(this.a0, this.co, this.a9, this.cR());
    }
    return this.bI;
  }
});
$p.m1 = (function() {
  if (this.af) {
    var $x_1 = $m_sci_Range$().pc("last");
    throw (($x_1 instanceof $c_sjs_js_JavaScriptException) ? $x_1.y : $x_1);
  } else {
    return this.bH;
  }
});
$p.pd = (function() {
  if (((this.bI <= 0) && (!this.af))) {
    $m_sci_Range$().mg(this.a0, this.co, this.a9, this.cR());
  }
});
$p.ex = (function(f) {
  if ((!this.af)) {
    var i = this.a0;
    while (true) {
      f.g(i);
      if ((i === this.bH)) {
        return (void 0);
      }
      i = ((i + this.a9) | 0);
    }
  }
});
$p.fG = (function(that) {
  if ((that instanceof $c_sci_Range)) {
    var x1$2 = this.B();
    switch (x1$2) {
      case 0: {
        return that.af;
        break;
      }
      case 1: {
        return ((that.B() === 1) && (this.a0 === that.a0));
        break;
      }
      default: {
        return ((that.B() === x1$2) && ((this.a0 === that.a0) && (this.a9 === that.a9)));
      }
    }
  } else {
    return $f_sci_IndexedSeq__sameElements__sc_IterableOnce__Z(this, that);
  }
});
$p.hg = (function() {
  return 2147483647;
});
$p.O = (function(other) {
  if ((other instanceof $c_sci_Range)) {
    if (this.af) {
      return other.af;
    } else if (((!other.af) && (this.a0 === other.a0))) {
      var l0 = this.m1();
      return ((l0 === other.m1()) && ((this.a0 === l0) || (this.a9 === other.a9)));
    } else {
      return false;
    }
  } else {
    return $f_sc_Seq__equals__O__Z(this, other);
  }
});
$p.W = (function() {
  if ((this.B() >= 2)) {
    var this$1 = $m_s_util_hashing_MurmurHash3$();
    return this$1.mb(this.a0, this.a9, this.bH, this$1.dG);
  } else {
    return $m_s_util_hashing_MurmurHash3$().hH(this);
  }
});
$p.C = (function() {
  var preposition = (this.cR() ? "to" : "until");
  var stepped = ((this.a9 === 1) ? "" : (" by " + this.a9));
  return ((((((((this.af ? "empty " : ($p_sci_Range__isInexact$1__Z(this) ? "inexact " : "")) + "Range ") + this.a0) + " ") + preposition) + " ") + this.co) + stepped);
});
$p.fu = (function() {
  return "Range";
});
$p.lG = (function(idx) {
  if ((((idx < 0) || (idx >= this.bI)) || this.af)) {
    this.pd();
    var max = (this.af ? (-1) : ((this.bI - 1) | 0));
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (((idx + " is out of bounds (min 0, max ") + max) + ")"));
  } else {
    return ((this.a0 + Math.imul(this.a9, idx)) | 0);
  }
});
$p.g = (function(v1) {
  return this.lG((v1 | 0));
});
$p.aw = (function(i) {
  return this.lG(i);
});
function $isArrayOf_sci_Range(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a3)));
}
/** @constructor */
function $c_sci_Range$Exclusive(start, end, step) {
  this.a0 = 0;
  this.co = 0;
  this.a9 = 0;
  this.af = false;
  this.bI = 0;
  this.bH = 0;
  $ct_sci_Range__I__I__I__(this, start, end, step);
}
$p = $c_sci_Range$Exclusive.prototype = new $h_sci_Range();
$p.constructor = $c_sci_Range$Exclusive;
/** @constructor */
function $h_sci_Range$Exclusive() {
}
$h_sci_Range$Exclusive.prototype = $p;
$p.cR = (function() {
  return false;
});
var $d_sci_Range$Exclusive = new $TypeData().i($c_sci_Range$Exclusive, "scala.collection.immutable.Range$Exclusive", ({
  bc: 1,
  a3: 1,
  a0: 1,
  G: 1,
  u: 1,
  c: 1,
  d: 1,
  r: 1,
  q: 1,
  p: 1,
  o: 1,
  y: 1,
  w: 1,
  b: 1,
  s: 1,
  K: 1,
  M: 1,
  L: 1,
  B: 1,
  A: 1,
  v: 1,
  a1: 1,
  N: 1,
  I: 1,
  J: 1,
  a: 1
}));
function $p_sci_List__loop$2__I__I__sci_List__I($thiz, len$1, i, xs) {
  var xs$tailLocal1 = xs;
  var i$tailLocal1 = i;
  while (true) {
    if ((i$tailLocal1 === len$1)) {
      return ((!xs$tailLocal1.X()) | 0);
    } else {
      if ((!xs$tailLocal1.X())) {
        xs$tailLocal1.eF();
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
      var aEmpty = a$tailLocal1.X();
      var bEmpty = b$tailLocal1.X();
      if ((!(aEmpty || bEmpty))) {
        a$tailLocal1.fz();
      }
      if (false) {
        a$tailLocal1.eF();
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
$p.aw = (function(n) {
  return $f_sc_LinearSeqOps__apply__I__O(this, n);
});
$p.fG = (function(that) {
  return $f_sc_LinearSeqOps__sameElements__sc_IterableOnce__Z(this, that);
});
$p.dz = (function() {
  return "LinearSeq";
});
$p.X = (function() {
  return (this === $m_sci_Nil$());
});
$p.ex = (function(f) {
  var these = this;
  while ((!these.X())) {
    f.g(these.fz());
    these.eF();
  }
});
$p.B = (function() {
  var these = this;
  var len = 0;
  while ((!these.X())) {
    len = ((1 + len) | 0);
    these.eF();
  }
  return len;
});
$p.ey = (function(len) {
  return ((len < 0) ? 1 : $p_sci_List__loop$2__I__I__sci_List__I(this, len, 0, this));
});
$p.fu = (function() {
  return "List";
});
$p.O = (function(o) {
  return ((o instanceof $c_sci_List) ? $p_sci_List__listEq$1__sci_List__sci_List__Z(this, this, o) : $f_sc_Seq__equals__O__Z(this, o));
});
$p.nG = (function(n) {
  return $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq(this, n, this);
});
$p.g = (function(v1) {
  return $f_sc_LinearSeqOps__apply__I__O(this, (v1 | 0));
});
function $isArrayOf_sci_List(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a2)));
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
$p.aS = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.ax = (function() {
  return 0;
});
$p.ay = (function() {
  return "Nil";
});
$p.an = (function(n) {
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
$p.fz = (function() {
  throw new $c_ju_NoSuchElementException("head of empty list");
});
$p.eF = (function() {
  throw new $c_jl_UnsupportedOperationException("tail of empty list");
});
$p.am = (function() {
  return 0;
});
$p.a6 = (function() {
  return $m_sc_Iterator$().b7;
});
$p.hy = (function() {
  this.fz();
});
$p.hM = (function() {
  this.eF();
});
var $d_sci_Nil$ = new $TypeData().i($c_sci_Nil$, "scala.collection.immutable.Nil$", ({
  ba: 1,
  a2: 1,
  a0: 1,
  G: 1,
  u: 1,
  c: 1,
  d: 1,
  r: 1,
  q: 1,
  p: 1,
  o: 1,
  y: 1,
  w: 1,
  b: 1,
  s: 1,
  K: 1,
  M: 1,
  L: 1,
  aZ: 1,
  H: 1,
  b9: 1,
  b8: 1,
  I: 1,
  J: 1,
  b2: 1,
  N: 1,
  a: 1,
  b6: 1,
  e: 1
}));
var $n_sci_Nil$;
function $m_sci_Nil$() {
  if ((!$n_sci_Nil$)) {
    $n_sci_Nil$ = new $c_sci_Nil$();
  }
  return $n_sci_Nil$;
}
function $ct_scm_StringBuilder__jl_StringBuilder__($thiz, underlying) {
  $thiz.b8 = underlying;
  return $thiz;
}
function $ct_scm_StringBuilder__($thiz) {
  $ct_scm_StringBuilder__jl_StringBuilder__($thiz, new $c_jl_StringBuilder());
  return $thiz;
}
/** @constructor */
function $c_scm_StringBuilder() {
  this.b8 = null;
}
$p = $c_scm_StringBuilder.prototype = new $h_scm_AbstractSeq();
$p.constructor = $c_scm_StringBuilder;
/** @constructor */
function $h_scm_StringBuilder() {
}
$h_scm_StringBuilder.prototype = $p;
$p.a6 = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(new $c_sc_IndexedSeqView$Id(this));
});
$p.ey = (function(len) {
  var x = this.b8.B();
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.dz = (function() {
  return "IndexedSeq";
});
$p.B = (function() {
  return this.b8.B();
});
$p.am = (function() {
  return this.b8.B();
});
$p.C = (function() {
  return this.b8.a8;
});
$p.X = (function() {
  return (this.b8.B() === 0);
});
$p.aw = (function(i) {
  return $bC(this.b8.lI(i));
});
$p.g = (function(v1) {
  var i = (v1 | 0);
  return $bC(this.b8.lI(i));
});
var $d_scm_StringBuilder = new $TypeData().i($c_scm_StringBuilder, "scala.collection.mutable.StringBuilder", ({
  bp: 1,
  be: 1,
  G: 1,
  u: 1,
  c: 1,
  d: 1,
  r: 1,
  q: 1,
  p: 1,
  o: 1,
  y: 1,
  w: 1,
  b: 1,
  s: 1,
  bl: 1,
  E: 1,
  bh: 1,
  bo: 1,
  bn: 1,
  bg: 1,
  bi: 1,
  bf: 1,
  bm: 1,
  A: 1,
  v: 1,
  bk: 1,
  bj: 1,
  D: 1,
  a: 1
}));
let $e_sketch = (function(arg) {
  $m_Lsketches_rooms_columns_Columns$package$().pb(arg);
});
export { $e_sketch as sketch };
