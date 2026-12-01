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
  return (arg0.$classData.Z ? arg0.R() : $objectClone(arg0));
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
        return null.hI();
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
    return instance.hJ(x0);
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
$p.v = (function() {
  var i = this.S();
  return (($objectClassName(this) + "@") + (i >>> 0.0).toString(16));
});
$p.toString = (function() {
  return this.v();
});
function $ac_O(arg) {
  if (((typeof arg) === "number")) {
    this.d = new Array(arg);
    for (var i = 0; (i < arg); (i++)) {
      this.d[i] = null;
    }
  } else {
    this.d = arg;
  }
}
$p = $ac_O.prototype = new $h_O();
$p.constructor = $ac_O;
$p.a2 = (function(srcPos, dest, destPos, length) {
  $arraycopyGeneric(this.d, srcPos, dest.d, destPos, length);
});
$p.R = (function() {
  return new $ac_O(this.d.slice());
});
function $ah_O() {
}
$ah_O.prototype = $p;
function $ac_Z(arg) {
  if (((typeof arg) === "number")) {
    this.d = new Array(arg);
    for (var i = 0; (i < arg); (i++)) {
      this.d[i] = false;
    }
  } else {
    this.d = arg;
  }
}
$p = $ac_Z.prototype = new $h_O();
$p.constructor = $ac_Z;
$p.a2 = (function(srcPos, dest, destPos, length) {
  $arraycopyGeneric(this.d, srcPos, dest.d, destPos, length);
});
$p.R = (function() {
  return new $ac_Z(this.d.slice());
});
function $ac_C(arg) {
  if (((typeof arg) === "number")) {
    this.d = new Uint16Array(arg);
  } else {
    this.d = arg;
  }
}
$p = $ac_C.prototype = new $h_O();
$p.constructor = $ac_C;
$p.a2 = (function(srcPos, dest, destPos, length) {
  dest.d.set(this.d.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.R = (function() {
  return new $ac_C(this.d.slice());
});
function $ac_B(arg) {
  if (((typeof arg) === "number")) {
    this.d = new Int8Array(arg);
  } else {
    this.d = arg;
  }
}
$p = $ac_B.prototype = new $h_O();
$p.constructor = $ac_B;
$p.a2 = (function(srcPos, dest, destPos, length) {
  dest.d.set(this.d.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.R = (function() {
  return new $ac_B(this.d.slice());
});
function $ac_S(arg) {
  if (((typeof arg) === "number")) {
    this.d = new Int16Array(arg);
  } else {
    this.d = arg;
  }
}
$p = $ac_S.prototype = new $h_O();
$p.constructor = $ac_S;
$p.a2 = (function(srcPos, dest, destPos, length) {
  dest.d.set(this.d.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.R = (function() {
  return new $ac_S(this.d.slice());
});
function $ac_I(arg) {
  if (((typeof arg) === "number")) {
    this.d = new Int32Array(arg);
  } else {
    this.d = arg;
  }
}
$p = $ac_I.prototype = new $h_O();
$p.constructor = $ac_I;
$p.a2 = (function(srcPos, dest, destPos, length) {
  dest.d.set(this.d.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.R = (function() {
  return new $ac_I(this.d.slice());
});
function $ac_J(arg) {
  if (((typeof arg) === "number")) {
    arg = (arg << 1);
    this.d = new Int32Array(arg);
  } else {
    this.d = arg;
  }
}
$p = $ac_J.prototype = new $h_O();
$p.constructor = $ac_J;
$p.a2 = (function(srcPos, dest, destPos, length) {
  dest.d.set(this.d.subarray((srcPos << 1), (((srcPos + length) | 0) << 1)), (destPos << 1));
});
$p.R = (function() {
  return new $ac_J(this.d.slice());
});
function $ac_F(arg) {
  if (((typeof arg) === "number")) {
    this.d = new Float32Array(arg);
  } else {
    this.d = arg;
  }
}
$p = $ac_F.prototype = new $h_O();
$p.constructor = $ac_F;
$p.a2 = (function(srcPos, dest, destPos, length) {
  dest.d.set(this.d.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.R = (function() {
  return new $ac_F(this.d.slice());
});
function $ac_D(arg) {
  if (((typeof arg) === "number")) {
    this.d = new Float64Array(arg);
  } else {
    this.d = arg;
  }
}
$p = $ac_D.prototype = new $h_O();
$p.constructor = $ac_D;
$p.a2 = (function(srcPos, dest, destPos, length) {
  dest.d.set(this.d.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.R = (function() {
  return new $ac_D(this.d.slice());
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
    x: 1,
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
    var u = result.d;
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
      this.d = new Array(arg);
      for (var i = 0; (i < arg); (i++)) {
        this.d[i] = null;
      }
    } else {
      this.d = arg;
    }
  }
  var $p = ArrayClass.prototype = new $ah_O();
  $p.constructor = ArrayClass;
  $p.a2 = (function(srcPos, dest, destPos, length) {
    $arraycopyGeneric(this.d, srcPos, dest.d, destPos, length);
  });
  $p.R = (function() {
    return new ArrayClass(this.d.slice());
  });
  $p.$classData = this;
  var arrayBase = (componentData.B || componentData);
  var arrayDepth = (componentData.D + 1);
  var name = ("[" + componentData.E);
  this.C = ArrayClass;
  this.n = ({
    x: 1,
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
  aa: 1
}), ((x) => (x === (void 0))));
function $s_RTLong__remainderUnsigned__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().hc(alo, ahi, blo, bhi);
}
function $s_RTLong__remainder__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().hb(alo, ahi, blo, bhi);
}
function $s_RTLong__divideUnsigned__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().gi(alo, ahi, blo, bhi);
}
function $s_RTLong__divide__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().gh(alo, ahi, blo, bhi);
}
function $s_RTLong__fromDoubleBits__D__O__J(value, fpBitsDataView) {
  fpBitsDataView.setFloat64(0, value, true);
  var lo = (fpBitsDataView.getInt32(0, true) | 0);
  var hi = (fpBitsDataView.getInt32(4, true) | 0);
  return $bL(lo, hi);
}
function $s_RTLong__fromDouble__D__J(value) {
  return $m_RTLong$().fe(value);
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
  return $m_RTLong$().fA(lo, hi);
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
$p.fA = (function(lo, hi) {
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
$p.fe = (function(value) {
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
$p.gh = (function(alo, ahi, blo, bhi) {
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
$p.gi = (function(alo, ahi, blo, bhi) {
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
$p.hb = (function(alo, ahi, blo, bhi) {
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
$p.hc = (function(alo, ahi, blo, bhi) {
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
  ac: 1
}));
var $n_RTLong$;
function $m_RTLong$() {
  if ((!$n_RTLong$)) {
    $n_RTLong$ = new $c_RTLong$();
  }
  return $n_RTLong$;
}
function $f_sc_IterableOnceOps__foreach__F1__V($thiz, f) {
  var it = $thiz.ab();
  while (it.a0()) {
    f.g(it.T());
  }
}
function $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, start, sep, end) {
  return (($thiz.aK() === 0) ? (("" + start) + end) : $thiz.dc($ct_scm_StringBuilder__(new $c_scm_StringBuilder()), start, sep, end).a3.p);
}
function $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder($thiz, b, start, sep, end) {
  var jsb = b.a3;
  if ((start.length !== 0)) {
    jsb.p = (("" + jsb.p) + start);
  }
  var it = $thiz.ab();
  if (it.a0()) {
    var obj = it.T();
    jsb.p = (("" + jsb.p) + obj);
    while (it.a0()) {
      if ((sep.length !== 0)) {
        jsb.p = (("" + jsb.p) + sep);
      }
      var obj$1 = it.T();
      jsb.p = (("" + jsb.p) + obj$1);
    }
  }
  if ((end.length !== 0)) {
    jsb.p = (("" + jsb.p) + end);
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
$p.gL = (function(lv_$_lo, lv_$_hi) {
  return ((lv_$_hi === (lv_$_lo >> 31)) ? lv_$_lo : (lv_$_lo ^ lv_$_hi));
});
$p.gj = (function(dv) {
  var iv = $doubleToInt(dv);
  if ((iv === dv)) {
    return iv;
  } else {
    var $x_1 = $m_RTLong$().fe(dv);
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
$p.E = (function(x) {
  if ((x === null)) {
    return 0;
  } else if (((typeof x) === "number")) {
    return this.gj((+x));
  } else if ((x instanceof $Long)) {
    var $x_1 = $uJ(x);
    return this.gL($x_1.l, $x_1.h);
  } else {
    return $dp_hashCode__I(x);
  }
});
$p.gF = (function(n) {
  throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
});
var $d_sr_Statics$ = new $TypeData().i($c_sr_Statics$, "scala.runtime.Statics$", ({
  aT: 1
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
$p.k = (function(hash, data) {
  var h = this.fm(hash, data);
  var i = h;
  h = ((i << 13) | ((i >>> 19) | 0));
  return ((Math.imul(5, h) - 430675100) | 0);
});
$p.fm = (function(hash, data) {
  var k = data;
  k = Math.imul((-862048943), k);
  var i = k;
  k = ((i << 15) | ((i >>> 17) | 0));
  k = Math.imul(461845907, k);
  return (hash ^ k);
});
$p.Z = (function(hash, length) {
  return this.cl((hash ^ length));
});
$p.cl = (function(hash) {
  var h = hash;
  h = (h ^ ((h >>> 16) | 0));
  h = Math.imul((-2048144789), h);
  h = (h ^ ((h >>> 13) | 0));
  h = Math.imul((-1028477387), h);
  h = (h ^ ((h >>> 16) | 0));
  return h;
});
$p.dr = (function(x, seed, ignorePrefix) {
  var arr = x.cj();
  if ((arr === 0)) {
    return ((!ignorePrefix) ? $f_T__hashCode__I(x.bi()) : seed);
  } else {
    var h = seed;
    if ((!ignorePrefix)) {
      h = this.k(h, $f_T__hashCode__I(x.bi()));
    }
    var i = 0;
    while ((i < arr)) {
      h = this.k(h, $m_sr_Statics$().E(x.ck(i)));
      i = ((1 + i) | 0);
    }
    return this.Z(h, arr);
  }
});
$p.hz = (function(xs, seed) {
  var a = 0;
  var b = 0;
  var n = 0;
  var c = 1;
  var iterator = xs.ab();
  while (iterator.a0()) {
    var x = iterator.T();
    var h = $m_sr_Statics$().E(x);
    a = ((a + h) | 0);
    b = (b ^ h);
    c = Math.imul(c, (1 | h));
    n = ((1 + n) | 0);
  }
  var h$2 = seed;
  h$2 = this.k(h$2, a);
  h$2 = this.k(h$2, b);
  h$2 = this.fm(h$2, c);
  return this.Z(h$2, n);
});
$p.h0 = (function(xs, seed) {
  var it = xs.ab();
  var h = seed;
  if ((!it.a0())) {
    return this.Z(h, 0);
  }
  var x0 = it.T();
  if ((!it.a0())) {
    return this.Z(this.k(h, $m_sr_Statics$().E(x0)), 1);
  }
  var x1 = it.T();
  var initial = $m_sr_Statics$().E(x0);
  h = this.k(h, initial);
  var h0 = h;
  var prev = $m_sr_Statics$().E(x1);
  var rangeDiff = ((prev - initial) | 0);
  var i = 2;
  while (it.a0()) {
    h = this.k(h, prev);
    var hash = $m_sr_Statics$().E(it.T());
    if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
      h = this.k(h, hash);
      i = ((1 + i) | 0);
      while (it.a0()) {
        h = this.k(h, $m_sr_Statics$().E(it.T()));
        i = ((1 + i) | 0);
      }
      return this.Z(h, i);
    }
    prev = hash;
    i = ((1 + i) | 0);
  }
  return this.cl(this.k(this.k(h0, rangeDiff), prev));
});
$p.ha = (function(start, step, last, seed) {
  return this.cl(this.k(this.k(this.k(seed, start), step), last));
});
$p.gB = (function(a, seed) {
  var h = seed;
  var l = a.A();
  switch (l) {
    case 0: {
      return this.Z(h, 0);
      break;
    }
    case 1: {
      return this.Z(this.k(h, $m_sr_Statics$().E(a.K(0))), 1);
      break;
    }
    default: {
      var initial = $m_sr_Statics$().E(a.K(0));
      h = this.k(h, initial);
      var h0 = h;
      var prev = $m_sr_Statics$().E(a.K(1));
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.k(h, prev);
        var hash = $m_sr_Statics$().E(a.K(i));
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.k(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.k(h, $m_sr_Statics$().E(a.K(i)));
            i = ((1 + i) | 0);
          }
          return this.Z(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.cl(this.k(this.k(h0, rangeDiff), prev));
    }
  }
});
$p.gK = (function(xs, seed) {
  var n = 0;
  var h = seed;
  var rangeState = 0;
  var rangeDiff = 0;
  var prev = 0;
  var initial = 0;
  var elems = xs;
  while ((!elems.bg())) {
    elems.dl();
  }
  return ((rangeState === 2) ? this.ha(initial, rangeDiff, prev, seed) : this.Z(h, n));
});
/** @constructor */
function $c_Lsketches_paintings_one\uff3fline_BaseCurve(p0, c1, c2, p1) {
  this.bA = null;
  this.by = null;
  this.bz = null;
  this.bB = null;
  this.bA = p0;
  this.by = c1;
  this.bz = c2;
  this.bB = p1;
}
$p = $c_Lsketches_paintings_one\uff3fline_BaseCurve.prototype = new $h_O();
$p.constructor = $c_Lsketches_paintings_one\uff3fline_BaseCurve;
/** @constructor */
function $h_Lsketches_paintings_one\uff3fline_BaseCurve() {
}
$h_Lsketches_paintings_one\uff3fline_BaseCurve.prototype = $p;
$p.gW = (function(t) {
  var $x_1 = $m_Ltrivalibs_graphics_math_cpu_Vec2$();
  var p$proxy1 = (t + 0.002);
  var v = $f_Ltrivalibs_graphics_math_Vec2ImmutableOps__cubicBezier__D__O__O__O__O__Ltrivalibs_graphics_math_Vec2Base__O($x_1, (+Math.min(p$proxy1, 1.0)), this.bA, this.by, this.bz, this.bB, $m_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$());
  var $x_2 = $m_Ltrivalibs_graphics_math_cpu_Vec2$();
  var p$proxy2 = (t - 0.002);
  var other = $f_Ltrivalibs_graphics_math_Vec2ImmutableOps__cubicBezier__D__O__O__O__O__Ltrivalibs_graphics_math_Vec2Base__O($x_2, (+Math.max(p$proxy2, 0.0)), this.bA, this.by, this.bz, this.bB, $m_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$());
  var v$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v.a - other.a), (v.b - other.b));
  var p$proxy1$1 = ((v$1.a * v$1.a) + (v$1.b * v$1.b));
  var scalar = (+Math.sqrt(p$proxy1$1));
  var d = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$1.a / scalar), (v$1.b / scalar));
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2(d.b, (-d.a));
});
var $d_Lsketches_paintings_one\uff3fline_BaseCurve = new $TypeData().i($c_Lsketches_paintings_one\uff3fline_BaseCurve, "sketches.paintings.one_line.BaseCurve", ({
  b0: 1
}));
/** @constructor */
function $c_Lsketches_paintings_one\uff3fline_BrushStroke(segments, brushSize, color) {
  this.ct = null;
  this.dG = 0.0;
  this.dH = null;
  this.cs = null;
  this.dI = 0.0;
  this.ct = segments;
  this.dG = brushSize;
  this.dH = color;
  var lengths = [];
  var len = (segments.length | 0);
  var i = 0;
  while ((i < len)) {
    var x0 = segments[i];
    var elem = 0.0;
    elem = 0.0;
    var end = (((x0.length | 0) - 1) | 0);
    var isEmpty = (end <= 0);
    var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
    if ((!isEmpty)) {
      var i$1 = 0;
      while (true) {
        var x0$1 = i$1;
        var $x_1 = elem;
        var v = x0[x0$1];
        var other = x0[((1 + x0$1) | 0)];
        var dx = (v.a - other.a);
        var dy = (v.b - other.b);
        var p$proxy2 = ((dx * dx) + (dy * dy));
        elem = ($x_1 + (+Math.sqrt(p$proxy2)));
        if ((i$1 === scala$collection$immutable$Range$$lastElement)) {
          break;
        }
        i$1 = ((1 + i$1) | 0);
      }
    }
    var a$proxy1 = elem;
    lengths.push(a$proxy1);
    i = ((1 + i) | 0);
  }
  this.cs = lengths;
  var elem$1 = 0.0;
  elem$1 = 0.0;
  var array = this.cs;
  var len$1 = (array.length | 0);
  var i$2 = 0;
  while ((i$2 < len$1)) {
    var x0$2 = array[i$2];
    var l = (+x0$2);
    elem$1 = (elem$1 + l);
    i$2 = ((1 + i$2) | 0);
  }
  this.dI = elem$1;
}
$p = $c_Lsketches_paintings_one\uff3fline_BrushStroke.prototype = new $h_O();
$p.constructor = $c_Lsketches_paintings_one\uff3fline_BrushStroke;
/** @constructor */
function $h_Lsketches_paintings_one\uff3fline_BrushStroke() {
}
$h_Lsketches_paintings_one\uff3fline_BrushStroke.prototype = $p;
$p.gJ = (function() {
  var lines = [];
  var elem = 0.0;
  elem = 0.0;
  var end = (this.ct.length | 0);
  var isEmpty = (end <= 0);
  var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
  if ((!isEmpty)) {
    var i = 0;
    while (true) {
      var x0 = i;
      var line = new $c_Ltrivalibs_graphics_geometry_Line(this.dG, elem, (void 0));
      var array = this.ct[x0];
      var len = (array.length | 0);
      var i$1 = 0;
      while ((i$1 < len)) {
        line.g1(array[i$1]);
        i$1 = ((1 + i$1) | 0);
      }
      elem = (elem + (+this.cs[x0]));
      if ((line.dA() >= 2)) {
        lines.push(line);
      }
      if ((i === scala$collection$immutable$Range$$lastElement)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  return lines;
});
var $d_Lsketches_paintings_one\uff3fline_BrushStroke = new $TypeData().i($c_Lsketches_paintings_one\uff3fline_BrushStroke, "sketches.paintings.one_line.BrushStroke", ({
  b1: 1
}));
function $p_Lsketches_paintings_one\uff3fline_OneLine$package$__strokeColor$1__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3($thiz, colStrokeHsv$1) {
  var x = (colStrokeHsv$1.M + (0.12 * $m_Ltrivalibs_utils_random_random$package$().a1()));
  var p$proxy3 = (colStrokeHsv$1.N + (0.15 * $m_Ltrivalibs_utils_random_random$package$().a1()));
  var y = ((p$proxy3 < 0.0) ? 0.0 : ((p$proxy3 > 1.0) ? 1.0 : p$proxy3));
  var p$proxy4 = (colStrokeHsv$1.V + (0.12 * $m_Ltrivalibs_utils_random_random$package$().a1()));
  var c$proxy1 = new $c_Ltrivalibs_graphics_math_cpu_Vec3(x, y, ((p$proxy4 < 0.0) ? 0.0 : ((p$proxy4 > 1.0) ? 1.0 : p$proxy4)));
  return $m_Ltrivalibs_graphics_lib_color_Color$kernel$().dm(c$proxy1.M, c$proxy1.N, c$proxy1.V, new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 0.0, 0.0));
}
function $p_Lsketches_paintings_one\uff3fline_OneLine$package$__repaint$1__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Layer__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_math_cpu_Vec3__D__D__V($thiz, canvasPanel$1, canvasLayer$1, bgPanel$1, p$3, strokePanel$1, uColor$1, uRandOffset$1, form$1, colStrokeHsv$2, width, height) {
  var clearColor$3 = $m_Ltrivalibs_graphics_math_cpu_Vec4$().fg().g(new $c_T4(0.0, 0.0, 0.0, 1.0));
  canvasPanel$1.ds((void 0), (void 0), clearColor$3, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(canvasLayer$1, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(new $c_Ltrivalibs_graphics_painter_BindPair("src", bgPanel$1).O, 0, (-1), false));
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(p$3, bgPanel$1);
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(p$3, canvasPanel$1);
  canvasPanel$1.ds((void 0), (void 0), null, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
  $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(canvasLayer$1, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(new $c_Ltrivalibs_graphics_painter_BindPair("src", strokePanel$1).O, 0, (-1), false));
  var curve = $m_Lsketches_paintings_one\uff3fline_Strokes$package$().h9(width, height);
  var brushSize = (0.14285714285714285 * height);
  var spread = (0.035 * height);
  var i = 0;
  while (true) {
    var stroke = $m_Lsketches_paintings_one\uff3fline_Strokes$package$().g7(curve, brushSize, spread, $p_Lsketches_paintings_one\uff3fline_OneLine$package$__strokeColor$1__Ltrivalibs_graphics_math_cpu_Vec3__Ltrivalibs_graphics_math_cpu_Vec3($thiz, colStrokeHsv$2));
    var a = uColor$1.ad;
    var v = stroke.dH;
    a[0] = v.M;
    a[1] = v.N;
    a[2] = v.V;
    uColor$1.bl();
    var v$1 = $m_Ltrivalibs_utils_random_random$package$().fs();
    var value$proxy15 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((100.0 * v$1.a), (100.0 * v$1.b));
    var a$1 = uRandOffset$1.ad;
    a$1[0] = value$proxy15.a;
    a$1[1] = value$proxy15.b;
    uRandOffset$1.bl();
    var geometries$1 = $m_Ltrivalibs_graphics_geometry_Line$().hs(stroke.gJ(), 0, 0.05, 3.0, stroke.dI, 0);
    form$1.fv((void 0), (void 0), geometries$1, (void 0), (void 0), (void 0));
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(p$3, strokePanel$1);
    $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(p$3, canvasPanel$1);
    if ((i === 1)) {
      break;
    }
    i = ((1 + i) | 0);
  }
  p$3.hn(canvasPanel$1);
}
/** @constructor */
function $c_Lsketches_paintings_one\uff3fline_OneLine$package$() {
  this.fJ = 0;
  this.fI = 0.0;
  this.fM = 0.0;
  this.fK = 0.0;
  this.fL = 0.0;
  this.fJ = 2;
  this.fI = 0.14285714285714285;
  this.fM = 0.035;
  this.fK = 0.35;
  this.fL = 0.78;
}
$p = $c_Lsketches_paintings_one\uff3fline_OneLine$package$.prototype = new $h_O();
$p.constructor = $c_Lsketches_paintings_one\uff3fline_OneLine$package$;
/** @constructor */
function $h_Lsketches_paintings_one\uff3fline_OneLine$package$() {
}
$h_Lsketches_paintings_one\uff3fline_OneLine$package$.prototype = $p;
$p.f7 = (function(fragCoord) {
  var threads = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aH($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cd($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fx($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aG($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().aO(fragCoord), 0.85))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cd($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fx($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aG($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().bo(fragCoord), 0.85))));
  var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
  var $x_1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
  var p$proxy1 = $m_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$().hB(fragCoord);
  var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
  var fn$proxy1 = $m_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$().gw();
  var s$proxy1 = WgslFn$_this.dg(fn$proxy1, p$proxy1);
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $x_2.f0($x_1.c9($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy1), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aG(threads, 0.6)), 1.6);
});
$p.gZ = (function(canvas) {
  $m_Ltrivalibs_graphics_painter_Painter$().gC(canvas, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((p$4) => {
    var col1hsv = new $c_Ltrivalibs_graphics_math_cpu_Vec3($m_Ltrivalibs_utils_random_random$package$().aL(), (0.2 * $m_Ltrivalibs_utils_random_random$package$().bj()), (0.5 + (0.5 * $m_Ltrivalibs_utils_random_random$package$().bj())));
    var col2hsv = new $c_Ltrivalibs_graphics_math_cpu_Vec3((col1hsv.M + (0.35 * $m_Ltrivalibs_utils_random_random$package$().a1())), (col1hsv.N + (0.14 * $m_Ltrivalibs_utils_random_random$package$().bj())), (col1hsv.V - (0.12 * $m_Ltrivalibs_utils_random_random$package$().bj())));
    var col1 = $m_Ltrivalibs_graphics_lib_color_Color$kernel$().dm(col1hsv.M, col1hsv.N, col1hsv.V, new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 0.0, 0.0));
    var col2 = $m_Ltrivalibs_graphics_lib_color_Color$kernel$().dm(col2hsv.M, col2hsv.N, col2hsv.V, new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 0.0, 0.0));
    var x$2 = (col2hsv.M + (0.37 * $m_Ltrivalibs_utils_random_random$package$().a1()));
    var p$proxy2 = ((col2hsv.N + 0.5) + (0.25 * $m_Ltrivalibs_utils_random_random$package$().a1()));
    var colStrokeHsv = new $c_Ltrivalibs_graphics_math_cpu_Vec3(x$2, ((p$proxy2 < 0.0) ? 0.0 : ((p$proxy2 > 1.0) ? 1.0 : p$proxy2)), ((0.8 * $m_Ltrivalibs_utils_random_random$package$().aL()) + 0.1));
    var program = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
    var ctx = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().y;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().y = reg;
    try {
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var color = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "color");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var canvasTexture = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "canvasTexture");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var edge = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "edge");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var col2hsvExpr = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "col2hsvExpr");
      var x0 = canvasTexture.J($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().dn($m_Lsketches_paintings_one\uff3fline_OneLine$package$().f7($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().dz(ctx.c4)), 0.81, 1.0));
      var x1 = color.J($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cd($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aG($m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().fb($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().g0($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().f3($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().dz(ctx.c4), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), ctx.bb.D("noiseOffset")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), 0.001), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "4")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().bk(3.5), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().bk(0.22), null), 1.279)));
      var x2 = edge.J($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aH(color, canvasTexture));
      var c$proxy2 = $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().fy(col2);
      var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
      var fn$proxy2 = $m_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$().hg();
      var s$proxy2 = WgslFn$_this.dg(fn$proxy2, c$proxy2);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x3 = col2hsvExpr.J($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy2));
      var AssignTarget_this = ctx.c5.aN("color");
      var $x_10 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
      var $x_9 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_8 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_7 = $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().fy(col1);
      var $x_6 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$();
      var $x_5 = $m_Ltrivalibs_graphics_math_gpu_vec3$();
      var $x_4 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().aO(col2hsvExpr);
      var $x_3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
      var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().bo(col2hsvExpr);
      var e$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cm(edge, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.3), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.62));
      var L$proxy1 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().gu();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var c$proxy3 = $x_5.dd($x_4, $x_3.c9($x_2, L$proxy1.hG((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bf(0.8)) + " * ") + e$proxy1.c) + ")"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aH($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$().hH(col2hsvExpr), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cm(edge, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.68), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.29))));
      var WgslFn$_this$2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
      var fn$proxy3 = $m_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$().gA();
      var s$proxy3 = WgslFn$_this$2.dg(fn$proxy3, c$proxy3);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var value$proxy1 = $x_10.f5($x_9.fp($x_8.gQ($x_7, $x_6, $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy3), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cm(edge, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.4), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.32))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().db($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aG(canvasTexture, 0.7), 0.3)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x4 = (((("  " + AssignTarget_this.am) + " = ") + value$proxy1.c) + ";");
      var array = [x0, x1, x2, x3, x4];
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().y = prev;
    }
    program.bc = $x_1;
    var array$1 = reg.aD;
    var len = (array$1.length | 0);
    var i$1 = 0;
    while ((i$1 < len)) {
      $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
      i$1 = ((1 + i$1) | 0);
    }
    var b = program.bc;
    var helperFns$proxy1 = program.cg();
    var attribs = $m_Ltrivalibs_graphics_shader_SchemaFields$().cZ;
    var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().d1;
    var varyings = $m_Ltrivalibs_graphics_shader_SchemaFields$().d0;
    var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().c3;
    var f$proxy1 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy1.s("res", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 2);
    f$proxy1.s("noiseOffset", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 2);
    var bgShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$4, attribs, vertBuiltinIn, varyings, fragOut, f$proxy1, new $c_Ltrivalibs_graphics_shader_SchemaFields(), "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b, helperFns$proxy1, true);
    var program$2 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$1 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$1 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$1 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().y;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().y = reg$1;
    try {
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var pos = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "pos");
      var x0$2 = pos.J($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gg(ctx$1.c6.D("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), ctx$1.eu.D("size")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$()));
      var AssignTarget_this$1 = ctx$1.c7.aN("uv");
      var value$proxy3 = ctx$1.c6.D("uv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$1 = (((("  " + AssignTarget_this$1.am) + " = ") + value$proxy3.c) + ";");
      var AssignTarget_this$2 = ctx$1.c7.aN("localUv");
      var value$proxy5 = ctx$1.c6.D("localUv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2$1 = (((("  " + AssignTarget_this$2.am) + " = ") + value$proxy5.c) + ";");
      var AssignTarget_this$3 = ctx$1.c7.ev;
      var value$proxy7 = $m_Ltrivalibs_graphics_math_gpu_vec4$().g3($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().aO(pos), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().hx($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().bo(pos)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x3$1 = (((("  " + AssignTarget_this$3.am) + " = ") + value$proxy7.c) + ";");
      var array$2 = [x0$2, x1$1, x2$1, x3$1];
      var out$1 = [];
      var i$2 = 0;
      while ((i$2 < (array$2.length | 0))) {
        var idx$1 = i$2;
        var p$2 = array$2[idx$1];
        if ((p$2.length > 0)) {
          out$1.push(p$2);
        }
        i$2 = ((1 + i$2) | 0);
      }
      var $x_11 = out$1.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().y = prev$1;
    }
    program$2.d8 = $x_11;
    var array$3 = reg$1.aD;
    var len$1 = (array$3.length | 0);
    var i$3 = 0;
    while ((i$3 < len$1)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$2, array$3[i$3]);
      i$3 = ((1 + i$3) | 0);
    }
    var ctx$2 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().y;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().y = reg$2;
    try {
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var base = new $c_Ltrivalibs_graphics_math_gpu_VarExpr("base");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var edgeFade = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "edgeFade");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var weave = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "weave");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var alpha = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "alpha");
      var x0$4 = base.J($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().db($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().f0($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cd($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aG($m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().fb($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().f3(ctx$2.aE.D("uv"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), ctx$2.bb.D("randOffset")), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "4")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().bk(2.2), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().bk(0.8), null), 2.952)), 4.0), 0.08));
      var x1$2 = base.J($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().fZ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().dq(base, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.9)), 0.04));
      var x2$2 = edgeFade.J($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().c9($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().dq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().f2($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fc($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().aO(ctx$2.aE.D("localUv")))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(13.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().dq($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().f2($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fc($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().bo(ctx$2.aE.D("uv")))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(10.0))));
      var x3$2 = weave.J($m_Lsketches_paintings_one\uff3fline_OneLine$package$().f7($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().dz(ctx$2.c4)));
      var x4$1 = alpha.J($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aH($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().aH($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().ga($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().db($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().f1(base, edgeFade), 0.3)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().cm($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().aO(ctx$2.aE.D("uv")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(0.87))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().dn(weave, 0.35, 1.0)));
      var AssignTarget_this$4 = ctx$2.c5.aN("color");
      var value$proxy9 = $m_Ltrivalibs_graphics_math_gpu_vec4$().f5($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$().fp(ctx$2.bb.D("color"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().dn(weave, 0.78, 1.0)), alpha);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x5 = (((("  " + AssignTarget_this$4.am) + " = ") + value$proxy9.c) + ";");
      var array$4 = [x0$4, x1$2, x2$2, x3$2, x4$1, x5];
      var out$2 = [];
      var i$4 = 0;
      while ((i$4 < (array$4.length | 0))) {
        var idx$2 = i$4;
        var p$3 = array$4[idx$2];
        if ((p$3.length > 0)) {
          out$2.push(p$3);
        }
        i$4 = ((1 + i$4) | 0);
      }
      var $x_12 = out$2.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().y = prev$2;
    }
    program$2.d7 = $x_12;
    var array$5 = reg$2.aD;
    var len$2 = (array$5.length | 0);
    var i$5 = 0;
    while ((i$5 < len$2)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$2, array$5[i$5]);
      i$5 = ((1 + i$5) | 0);
    }
    var b$1 = program$2.d8;
    var b$2 = program$2.d7;
    var helperFns$proxy2 = program$2.cg();
    var f$proxy2 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy3 = f$proxy2.s("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy4 = f$proxy3.s("width", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$(), 0);
    var f$proxy5 = f$proxy4.s("length", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$(), 0);
    var f$proxy6 = f$proxy5.s("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy7 = f$proxy6.s("localUv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var vertBuiltinIn$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().es;
    var f$proxy8 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy9 = f$proxy8.s("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy10 = f$proxy9.s("localUv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().c3;
    var f$proxy11 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy11.s("size", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 1);
    f$proxy11.s("color", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 2);
    f$proxy11.s("randOffset", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 2);
    var lineShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$4, f$proxy7, vertBuiltinIn$1, f$proxy10, fragOut$1, f$proxy11, new $c_Ltrivalibs_graphics_shader_SchemaFields(), b$1, b$2, helperFns$proxy2, false);
    var program$3 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
    var ctx$3 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$3 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$3 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().y;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().y = reg$3;
    try {
      var AssignTarget_this$5 = ctx$3.c5.aN("color");
      var tex = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "src");
      var uv = ctx$3.aE.D("uv");
      var sampler = ctx$3.bb.D("samp");
      var value$proxy11 = $m_Ltrivalibs_graphics_math_gpu_expr$package$().dd(tex, uv, sampler);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var $x_13 = (((("  " + AssignTarget_this$5.am) + " = ") + value$proxy11.c) + ";");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().y = prev$3;
    }
    program$3.bc = $x_13;
    var array$6 = reg$3.aD;
    var len$3 = (array$6.length | 0);
    var i$6 = 0;
    while ((i$6 < len$3)) {
      $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$3, array$6[i$6]);
      i$6 = ((1 + i$6) | 0);
    }
    var b$3 = program$3.bc;
    var helperFns$proxy3 = program$3.cg();
    var attribs$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cZ;
    var vertBuiltinIn$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().d1;
    var varyings$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().d0;
    var fragOut$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().c3;
    var f$proxy12 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy12.s("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    var f$proxy13 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy13.s("src", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    var canvasShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$4, attribs$1, vertBuiltinIn$2, varyings$1, fragOut$2, f$proxy12, f$proxy13, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$3, helperFns$proxy3, true);
    var uRes = $m_Ltrivalibs_graphics_buffers_BufferBinding$().ci(p$4.e, 2);
    var uColor = $m_Ltrivalibs_graphics_buffers_BufferBinding$().ci(p$4.e, 4);
    var uRandOffset = $m_Ltrivalibs_graphics_buffers_BufferBinding$().ci(p$4.e, 2);
    var Bindable_this = p$4.fk(bgShade, (void 0), (void 0), (void 0));
    var e1$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("res", uRes);
    var v$3 = $m_Ltrivalibs_utils_random_random$package$().fs();
    var e2$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("noiseOffset", new $c_Ltrivalibs_graphics_math_cpu_Vec2((10000.0 * v$3.a), (10000.0 * v$3.b)));
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, e1$proxy1.O);
    var \u03b4scrutinee78 = e2$proxy1.O;
    var existing = (((Bindable_this.bL.length | 0) > 1) ? Bindable_this.bL[1] : null);
    var device$proxy1 = Bindable_this.dV.e;
    if ((existing !== null)) {
      var a = existing.ad;
      a[0] = \u03b4scrutinee78.a;
      a[1] = \u03b4scrutinee78.b;
      existing.bl();
      var $x_14 = existing;
    } else {
      var b$4 = $m_Ltrivalibs_graphics_buffers_BufferBinding$().ci(device$proxy1, 2);
      var a$1 = b$4.ad;
      a$1[0] = \u03b4scrutinee78.a;
      a$1[1] = \u03b4scrutinee78.b;
      b$4.bl();
      var $x_14 = b$4;
    }
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 1, $x_14);
    var bgPanel = p$4.dp((void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), Bindable_this, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
    var form = p$4.gr((void 0), (void 0), (void 0), (void 0), "triangle-strip", (void 0));
    var blendState$1 = new ($a_Ltrivalibs_graphics_painter_BlendState())(new ($a_Ltrivalibs_graphics_painter_BlendFn())("one", "zero", "add"), new ($a_Ltrivalibs_graphics_painter_BlendFn())("one", "one-minus-src-alpha", "add"));
    var Bindable_this$10 = p$4.hm(form, lineShade, (void 0), blendState$1);
    var e1$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("size", uRes);
    var e2$proxy2 = new $c_Ltrivalibs_graphics_painter_BindPair("color", uColor);
    var e3$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("randOffset", uRandOffset);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$10, 0, e1$proxy2.O);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$10, 1, e2$proxy2.O);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$10, 2, e3$proxy1.O);
    var clearColor$2 = $m_Ltrivalibs_graphics_math_cpu_Vec4$().fg().g(new $c_T4(0.0, 0.0, 0.0, 0.0));
    var strokePanel = p$4.dp((void 0), (void 0), clearColor$2, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), Bindable_this$10, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
    var Bindable_this$23 = p$4.fk(canvasShade, $m_Ltrivalibs_graphics_painter_BlendState$().dS, (void 0), (void 0));
    var e1$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("src", bgPanel);
    var e2$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler(p$4));
    $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$23, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e1$proxy3.O, 0, (-1), false));
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$23, 0, e2$proxy3.O);
    var canvasPanel = p$4.dp((void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), Bindable_this$23, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
    p$4.gX(new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((p$7) => ((v1$2, v2$2) => {
      var w = (+v1$2);
      var h = (+v2$2);
      var value$proxy16 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(w, h);
      var a$2 = uRes.ad;
      a$2[0] = value$proxy16.a;
      a$2[1] = value$proxy16.b;
      uRes.bl();
      $p_Lsketches_paintings_one\uff3fline_OneLine$package$__repaint$1__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Layer__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Painter__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_buffers_BufferBinding__Ltrivalibs_graphics_painter_Form__Ltrivalibs_graphics_math_cpu_Vec3__D__D__V(this, canvasPanel, Bindable_this$23, bgPanel, p$7, strokePanel, uColor, uRandOffset, form, colStrokeHsv, w, h);
    }))(p$4)));
  })));
});
var $d_Lsketches_paintings_one\uff3fline_OneLine$package$ = new $TypeData().i($c_Lsketches_paintings_one\uff3fline_OneLine$package$, "sketches.paintings.one_line.OneLine$package$", ({
  b2: 1
}));
var $n_Lsketches_paintings_one\uff3fline_OneLine$package$;
function $m_Lsketches_paintings_one\uff3fline_OneLine$package$() {
  if ((!$n_Lsketches_paintings_one\uff3fline_OneLine$package$)) {
    $n_Lsketches_paintings_one\uff3fline_OneLine$package$ = new $c_Lsketches_paintings_one\uff3fline_OneLine$package$();
  }
  return $n_Lsketches_paintings_one\uff3fline_OneLine$package$;
}
/** @constructor */
function $c_Lsketches_paintings_one\uff3fline_Strokes$package$() {
  this.fQ = 0.0;
  this.fP = 0.0;
  this.fS = 0.0;
  this.fR = 0.0;
  this.fO = 0.0;
  this.fN = 0.0;
  this.fQ = 0.06;
  this.fP = 0.05;
  this.fS = 0.36;
  this.fR = 0.82;
  this.fO = 0.3;
  this.fN = 0.75;
}
$p = $c_Lsketches_paintings_one\uff3fline_Strokes$package$.prototype = new $h_O();
$p.constructor = $c_Lsketches_paintings_one\uff3fline_Strokes$package$;
/** @constructor */
function $h_Lsketches_paintings_one\uff3fline_Strokes$package$() {
}
$h_Lsketches_paintings_one\uff3fline_Strokes$package$.prototype = $p;
$p.h9 = (function(width, height) {
  var p0 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((width * $m_Ltrivalibs_utils_random_random$package$().aM(0.2, 0.8)), (height * $m_Ltrivalibs_utils_random_random$package$().aM((-0.1), 0.15)));
  var p1 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((width * $m_Ltrivalibs_utils_random_random$package$().aM(0.2, 0.8)), (height * $m_Ltrivalibs_utils_random_random$package$().aM(0.8, 1.1)));
  var line = new $c_Ltrivalibs_graphics_math_cpu_Vec2((p1.a - p0.a), (p1.b - p0.b));
  var v = new $c_Ltrivalibs_graphics_math_cpu_Vec2(line.b, (-line.a));
  var p$proxy1 = ((v.a * v.a) + (v.b * v.b));
  var scalar = (+Math.sqrt(p$proxy1));
  var normal = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v.a / scalar), (v.b / scalar));
  var p$proxy1$1 = ((line.a * line.a) + (line.b * line.b));
  var bulge = (0.4 * (+Math.sqrt(p$proxy1$1)));
  var other = new $c_Ltrivalibs_graphics_math_cpu_Vec2((0.33 * line.a), (0.33 * line.b));
  var v$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((p0.a + other.a), (p0.b + other.b));
  var scalar$1 = ($m_Ltrivalibs_utils_random_random$package$().a1() * bulge);
  var other$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((normal.a * scalar$1), (normal.b * scalar$1));
  var $x_1 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$1.a + other$1.a), (v$1.b + other$1.b));
  var other$2 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((0.66 * line.a), (0.66 * line.b));
  var v$2 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((p0.a + other$2.a), (p0.b + other$2.b));
  var scalar$2 = ($m_Ltrivalibs_utils_random_random$package$().a1() * bulge);
  var other$3 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((normal.a * scalar$2), (normal.b * scalar$2));
  return new $c_Lsketches_paintings_one\uff3fline_BaseCurve(p0, $x_1, new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$2.a + other$3.a), (v$2.b + other$3.b)), p1);
});
$p.hD = (function() {
  var ts = [];
  var t = (0.06 * $m_Ltrivalibs_utils_random_random$package$().aL());
  var a$proxy2 = t;
  ts.push(a$proxy2);
  while ((t < 0.18000000000000005)) {
    var step = $m_Ltrivalibs_utils_random_random$package$().aM(0.36, 0.82);
    var p$proxy3 = (t + step);
    t = (+Math.min(p$proxy3, 1.0));
    var a$proxy3 = t;
    ts.push(a$proxy3);
    t = (t - (step * $m_Ltrivalibs_utils_random_random$package$().aM(0.3, 0.75)));
    var a$proxy4 = t;
    ts.push(a$proxy4);
  }
  var a$proxy5 = (1.0 - (0.05 * $m_Ltrivalibs_utils_random_random$package$().aL()));
  ts.push(a$proxy5);
  return ts;
});
$p.hE = (function(curve, ts, spread) {
  var len = (ts.length | 0);
  var res = new Array(len);
  var i = 0;
  while ((i < len)) {
    var $x_1 = i;
    var x0 = ts[i];
    var t$2 = (+x0);
    var v$1 = $f_Ltrivalibs_graphics_math_Vec2ImmutableOps__cubicBezier__D__O__O__O__O__Ltrivalibs_graphics_math_Vec2Base__O($m_Ltrivalibs_graphics_math_cpu_Vec2$(), t$2, curve.bA, curve.by, curve.bz, curve.bB, $m_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$());
    var v = curve.gW(t$2);
    var scalar = ($m_Ltrivalibs_utils_random_random$package$().a1() * spread);
    var other = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v.a * scalar), (v.b * scalar));
    res[$x_1] = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$1.a + other.a), (v$1.b + other.b));
    i = ((1 + i) | 0);
  }
  return res;
});
$p.gH = (function(p1, p2, reverse) {
  var line = new $c_Ltrivalibs_graphics_math_cpu_Vec2((p2.a - p1.a), (p2.b - p1.b));
  var p$proxy1 = ((line.a * line.a) + (line.b * line.b));
  var p$proxy4 = ((+Math.sqrt(p$proxy1)) / 14.0);
  var p$proxy5 = $doubleToInt((+Math.floor(p$proxy4)));
  var steps = ((p$proxy5 > 6) ? p$proxy5 : 6);
  var v = (reverse ? new $c_Ltrivalibs_graphics_math_cpu_Vec2((-line.b), line.a) : new $c_Ltrivalibs_graphics_math_cpu_Vec2(line.b, (-line.a)));
  var p$proxy1$1 = ((v.a * v.a) + (v.b * v.b));
  var scalar = (+Math.sqrt(p$proxy1$1));
  var normal = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v.a / scalar), (v.b / scalar));
  var other = new $c_Ltrivalibs_graphics_math_cpu_Vec2((0.5 * line.a), (0.5 * line.b));
  var mid = new $c_Ltrivalibs_graphics_math_cpu_Vec2((p1.a + other.a), (p1.b + other.b));
  var p$proxy1$2 = ((line.a * line.a) + (line.b * line.b));
  var bulge = (0.14 * (+Math.sqrt(p$proxy1$2)));
  var scalar$1 = (($m_Ltrivalibs_utils_random_random$package$().aL() - 0.4) * bulge);
  var other$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((normal.a * scalar$1), (normal.b * scalar$1));
  var c1 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((mid.a + other$1.a), (mid.b + other$1.b));
  var scalar$2 = (($m_Ltrivalibs_utils_random_random$package$().aL() - 0.4) * bulge);
  var other$2 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((normal.a * scalar$2), (normal.b * scalar$2));
  var c2 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((mid.a + other$2.a), (mid.b + other$2.b));
  var points = [];
  if ((!(steps < 0))) {
    var i = 0;
    while (true) {
      var x0 = i;
      var a$proxy6 = $f_Ltrivalibs_graphics_math_Vec2ImmutableOps__cubicBezier__D__O__O__O__O__Ltrivalibs_graphics_math_Vec2Base__O($m_Ltrivalibs_graphics_math_cpu_Vec2$(), (x0 / steps), p1, c1, c2, p2, $m_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$());
      points.push(a$proxy6);
      if ((i === steps)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  return points;
});
$p.g7 = (function(curve, brushSize, spread, color) {
  var points = $m_Lsketches_paintings_one\uff3fline_Strokes$package$().hE(curve, $m_Lsketches_paintings_one\uff3fline_Strokes$package$().hD(), spread);
  var elem = $m_Ltrivalibs_utils_random_random$package$().h8();
  var elem$1 = false;
  elem$1 = elem;
  var segments = [];
  var end = (((points.length | 0) - 1) | 0);
  var isEmpty = (end <= 0);
  var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
  if ((!isEmpty)) {
    var i = 0;
    while (true) {
      var x0 = i;
      var a$proxy7 = $m_Lsketches_paintings_one\uff3fline_Strokes$package$().gH(points[x0], points[((1 + x0) | 0)], elem$1);
      segments.push(a$proxy7);
      elem$1 = (!elem$1);
      if ((i === scala$collection$immutable$Range$$lastElement)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  return new $c_Lsketches_paintings_one\uff3fline_BrushStroke(segments, brushSize, color);
});
var $d_Lsketches_paintings_one\uff3fline_Strokes$package$ = new $TypeData().i($c_Lsketches_paintings_one\uff3fline_Strokes$package$, "sketches.paintings.one_line.Strokes$package$", ({
  b3: 1
}));
var $n_Lsketches_paintings_one\uff3fline_Strokes$package$;
function $m_Lsketches_paintings_one\uff3fline_Strokes$package$() {
  if ((!$n_Lsketches_paintings_one\uff3fline_Strokes$package$)) {
    $n_Lsketches_paintings_one\uff3fline_Strokes$package$ = new $c_Lsketches_paintings_one\uff3fline_Strokes$package$();
  }
  return $n_Lsketches_paintings_one\uff3fline_Strokes$package$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_buffers_BufferBinding(data, device) {
  this.ad = null;
  this.dJ = null;
  this.cu = null;
  this.ad = data;
  this.dJ = device;
  var value = (data.byteLength | 0);
  var $x_1 = device.createBuffer(({
    "size": value,
    "usage": 72
  }));
  this.cu = $x_1;
}
$p = $c_Ltrivalibs_graphics_buffers_BufferBinding.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_buffers_BufferBinding;
/** @constructor */
function $h_Ltrivalibs_graphics_buffers_BufferBinding() {
}
$h_Ltrivalibs_graphics_buffers_BufferBinding.prototype = $p;
$p.bl = (function() {
  this.dJ.queue.writeBuffer(this.cu, 0.0, this.ad.buffer);
});
function $isArrayOf_Ltrivalibs_graphics_buffers_BufferBinding(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.S)));
}
var $d_Ltrivalibs_graphics_buffers_BufferBinding = new $TypeData().i($c_Ltrivalibs_graphics_buffers_BufferBinding, "trivalibs.graphics.buffers.BufferBinding", ({
  S: 1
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
$p.ci = (function(device, floats) {
  return new $c_Ltrivalibs_graphics_buffers_BufferBinding($p_Ltrivalibs_graphics_buffers_BufferBinding$__allocate__I__Ltrivalibs_graphics_buffers_F32Array(this, floats), device);
});
var $d_Ltrivalibs_graphics_buffers_BufferBinding$ = new $TypeData().i($c_Ltrivalibs_graphics_buffers_BufferBinding$, "trivalibs.graphics.buffers.BufferBinding$", ({
  b4: 1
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
  this.dK = null;
  this.dL = 0;
  this.dK = data;
  this.dL = length;
}
$p = $c_Ltrivalibs_graphics_buffers_VertexArray.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_buffers_VertexArray;
/** @constructor */
function $h_Ltrivalibs_graphics_buffers_VertexArray() {
}
$h_Ltrivalibs_graphics_buffers_VertexArray.prototype = $p;
var $d_Ltrivalibs_graphics_buffers_VertexArray = new $TypeData().i($c_Ltrivalibs_graphics_buffers_VertexArray, "trivalibs.graphics.buffers.VertexArray", ({
  b5: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_BufferedGeometry(vertices, indices) {
  this.cv = null;
  this.bC = null;
  this.cv = vertices;
  this.bC = indices;
}
$p = $c_Ltrivalibs_graphics_geometry_BufferedGeometry.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_BufferedGeometry;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_BufferedGeometry() {
}
$h_Ltrivalibs_graphics_geometry_BufferedGeometry.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_BufferedGeometry = new $TypeData().i($c_Ltrivalibs_graphics_geometry_BufferedGeometry, "trivalibs.graphics.geometry.BufferedGeometry", ({
  b6: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_Line(defaultWidth, lenOffset, defaultData) {
  this.aq = 0.0;
  this.ar = 0.0;
  this.bD = null;
  this.L = null;
  this.aP = 0.0;
  this.dM = null;
  this.aq = defaultWidth;
  this.ar = lenOffset;
  this.bD = defaultData;
  this.L = [];
  this.aP = 0.0;
  this.dM = null;
}
$p = $c_Ltrivalibs_graphics_geometry_Line.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_Line;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_Line() {
}
$h_Ltrivalibs_graphics_geometry_Line.prototype = $p;
$p.dA = (function() {
  return (this.L.length | 0);
});
$p.o = (function(i) {
  return this.L[i];
});
$p.gp = (function() {
  return this.L[0];
});
$p.gG = (function() {
  return this.L[(((this.L.length | 0) - 1) | 0)];
});
$p.g1 = (function(pos) {
  this.Q(new $c_Ltrivalibs_graphics_geometry_LineVertex(pos, this.aq, 0.0, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0), this.bD));
});
$p.aI = (function(pos, width, data) {
  this.Q(new $c_Ltrivalibs_graphics_geometry_LineVertex(pos, width, 0.0, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0), data));
});
$p.Q = (function(vert) {
  var n = (this.L.length | 0);
  if ((n > 0)) {
    var prev = this.L[((n - 1) | 0)];
    prev.h3(vert.h);
    this.aP = (this.aP + prev.m);
    vert.f = prev.f;
  }
  this.L.push(vert);
});
var $d_Ltrivalibs_graphics_geometry_Line = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Line, "trivalibs.graphics.geometry.Line", ({
  b7: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_Line$() {
}
$p = $c_Ltrivalibs_graphics_geometry_Line$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_Line$;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_Line$() {
}
$h_Ltrivalibs_graphics_geometry_Line$.prototype = $p;
$p.ht = (function(line, smoothDepth, smoothAngleThreshold, smoothMinLength, totalLength, prevDirection, nextDirection, swapTextureOrientation, foldTreatment) {
  var clampInner = (foldTreatment === 1);
  var elem = new $c_Ltrivalibs_graphics_geometry_Line(line.aq, 0.0, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0));
  var elem$1 = null;
  elem$1 = elem;
  var elem$2 = new $c_Ltrivalibs_graphics_geometry_Line(line.aq, 0.0, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0));
  var elem$3 = null;
  elem$3 = elem$2;
  var elem$4 = line.ar;
  var elem$5 = 0.0;
  elem$5 = elem$4;
  var src = line.L;
  var n = (src.length | 0);
  var i = 0;
  while ((i < n)) {
    var v = src[i];
    var hasPrev = (i > 0);
    var hasNext = (i < ((n - 1) | 0));
    var halfWidth = (0.5 * v.q);
    var nextNormal = $m_Ltrivalibs_graphics_geometry_line2d$package$().fq(v.f);
    var normal = nextNormal;
    var offset = halfWidth;
    if (hasPrev) {
      var prevDir = src[((i - 1) | 0)].f;
      if (((prevDir.a !== v.f.a) || (prevDir.b !== v.f.b))) {
        var prevNormal = $m_Ltrivalibs_graphics_geometry_line2d$package$().fq(prevDir);
        var v$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((nextNormal.a + prevNormal.a), (nextNormal.b + prevNormal.b));
        var p$proxy1 = ((v$1.a * v$1.a) + (v$1.b * v$1.b));
        var scalar = (+Math.sqrt(p$proxy1));
        normal = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$1.a / scalar), (v$1.b / scalar));
        var v$2 = normal;
        var p$proxy5 = (halfWidth / ((v$2.a * prevNormal.a) + (v$2.b * prevNormal.b)));
        var other$proxy1 = (5.0 * halfWidth);
        offset = (+Math.min(p$proxy5, other$proxy1));
      }
    }
    var topOffset = offset;
    var bottomOffset = offset;
    var topUv = 0.0;
    var bottomUv = 1.0;
    if (((clampInner && hasPrev) && hasNext)) {
      var reach = $m_Ltrivalibs_graphics_geometry_line2d$package$().gO(src, i, false);
      if ((reach < offset)) {
        if (($m_Ltrivalibs_graphics_geometry_line2d$package$().cb(src[((i - 1) | 0)].f, v.f) > 0.0)) {
          bottomOffset = reach;
          bottomUv = (0.5 + (reach / (2.0 * offset)));
        } else {
          topOffset = reach;
          topUv = (0.5 - (reach / (2.0 * offset)));
        }
      }
    }
    var v$3 = normal;
    var scalar$1 = topOffset;
    var v$4 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$3.a * scalar$1), (v$3.b * scalar$1));
    var other = v.h;
    var top = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$4.a + other.a), (v$4.b + other.b));
    var v$5 = normal;
    var scalar$2 = (-bottomOffset);
    var v$6 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$5.a * scalar$2), (v$5.b * scalar$2));
    var other$1 = v.h;
    var bottom = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$6.a + other$1.a), (v$6.b + other$1.b));
    if ((!hasPrev)) {
      elem$1.aI(v.h, v.q, new $c_Ltrivalibs_graphics_math_cpu_Vec2(elem$5, 0.5));
      elem$3.aI(v.h, v.q, new $c_Ltrivalibs_graphics_math_cpu_Vec2(elem$5, 0.5));
      if ((prevDirection !== null)) {
        var v$7 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((-prevDirection.a), (-prevDirection.b));
        var other$2 = v.f;
        var v$8 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$7.a + other$2.a), (v$7.b + other$2.b));
        var p$proxy1$1 = ((v$8.a * v$8.a) + (v$8.b * v$8.b));
        var scalar$3 = (+Math.sqrt(p$proxy1$1));
        var v$9 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$8.a / scalar$3), (v$8.b / scalar$3));
        var other$3 = v.f;
        var c = (halfWidth / ((v$9.a * other$3.a) + (v$9.b * other$3.b)));
        var p$proxy6 = ((c * c) - (halfWidth * halfWidth));
        var a = (+Math.sqrt(p$proxy6));
        if ((a > 0.001)) {
          if (($m_Ltrivalibs_graphics_geometry_line2d$package$().cb(v.f, prevDirection) > 0.0)) {
            var v$11 = top;
            var v$10 = v.f;
            var scalar$4 = (-a);
            var other$4 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$10.a * scalar$4), (v$10.b * scalar$4));
            top = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$11.a + other$4.a), (v$11.b + other$4.b));
            var v$13 = bottom;
            var v$12 = v.f;
            var other$5 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$12.a * a), (v$12.b * a));
            bottom = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$13.a + other$5.a), (v$13.b + other$5.b));
          } else {
            var v$15 = top;
            var v$14 = v.f;
            var other$6 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$14.a * a), (v$14.b * a));
            top = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$15.a + other$6.a), (v$15.b + other$6.b));
            var v$17 = bottom;
            var v$16 = v.f;
            var scalar$5 = (-a);
            var other$7 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$16.a * scalar$5), (v$16.b * scalar$5));
            bottom = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$17.a + other$7.a), (v$17.b + other$7.b));
          }
        }
      }
    }
    if (((!hasNext) && (nextDirection !== null))) {
      var v$18 = v.f;
      var v$19 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((-v$18.a), (-v$18.b));
      var v$20 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$19.a + nextDirection.a), (v$19.b + nextDirection.b));
      var p$proxy1$2 = ((v$20.a * v$20.a) + (v$20.b * v$20.b));
      var scalar$6 = (+Math.sqrt(p$proxy1$2));
      var v$21 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$20.a / scalar$6), (v$20.b / scalar$6));
      var c$2 = (halfWidth / ((v$21.a * nextDirection.a) + (v$21.b * nextDirection.b)));
      var p$proxy7 = ((c$2 * c$2) - (halfWidth * halfWidth));
      var a$2 = (+Math.sqrt(p$proxy7));
      if ((a$2 > 0.001)) {
        if (($m_Ltrivalibs_graphics_geometry_line2d$package$().cb(nextDirection, v.f) > 0.0)) {
          var v$23 = top;
          var v$22 = v.f;
          var other$8 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$22.a * a$2), (v$22.b * a$2));
          top = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$23.a + other$8.a), (v$23.b + other$8.b));
          var v$25 = bottom;
          var v$24 = v.f;
          var scalar$7 = (-a$2);
          var other$9 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$24.a * scalar$7), (v$24.b * scalar$7));
          bottom = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$25.a + other$9.a), (v$25.b + other$9.b));
        } else {
          var v$27 = top;
          var v$26 = v.f;
          var scalar$8 = (-a$2);
          var other$10 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$26.a * scalar$8), (v$26.b * scalar$8));
          top = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$27.a + other$10.a), (v$27.b + other$10.b));
          var v$29 = bottom;
          var v$28 = v.f;
          var other$11 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$28.a * a$2), (v$28.b * a$2));
          bottom = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$29.a + other$11.a), (v$29.b + other$11.b));
        }
      }
    }
    elem$1.aI(top, v.q, new $c_Ltrivalibs_graphics_math_cpu_Vec2(elem$5, topUv));
    elem$3.aI(bottom, v.q, new $c_Ltrivalibs_graphics_math_cpu_Vec2(elem$5, bottomUv));
    if ((!hasNext)) {
      elem$1.aI(v.h, v.q, new $c_Ltrivalibs_graphics_math_cpu_Vec2(elem$5, 0.5));
      elem$3.aI(v.h, v.q, new $c_Ltrivalibs_graphics_math_cpu_Vec2(elem$5, 0.5));
    }
    elem$5 = (elem$5 + v.m);
    i = ((1 + i) | 0);
  }
  var d = 0;
  while ((d < smoothDepth)) {
    var smoothed = $m_Ltrivalibs_graphics_geometry_line2d$package$().ho(elem$1, elem$3, 0.25, smoothMinLength, smoothAngleThreshold, $m_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$());
    elem$1 = smoothed.bp;
    elem$3 = smoothed.bq;
    d = ((1 + d) | 0);
  }
  var uvLength = ((totalLength === null) ? elem$5 : (+totalLength));
  var x$proxy5 = line.dM;
  var localLength = ((x$proxy5 === null) ? line.aP : (+x$proxy5));
  var ribCount = elem$1.dA();
  var vertCount = (ribCount << 1);
  var out = new Float32Array((vertCount << 3));
  var indices = [];
  var r = 0;
  while ((r < ribCount)) {
    var tv = elem$1.o(r);
    var bv = elem$3.o(r);
    var r$1 = r;
    if ((r$1 === 0)) {
      var x$35 = ((ribCount - 1) | 0);
      var i$1 = ((x$35 < 1) ? x$35 : 1);
    } else if ((r$1 === ((ribCount - 1) | 0))) {
      var x$36 = ((ribCount - 2) | 0);
      var i$1 = ((x$36 > 0) ? x$36 : 0);
    } else {
      var i$1 = r$1;
    }
    var tv$1 = elem$1.o(i$1);
    var bv$1 = elem$3.o(i$1);
    var span = (bv$1.n.b - tv$1.n.b);
    if ((span < 1.0E-9)) {
      var width = 0.0;
    } else {
      var v$30 = tv$1.h;
      var other$12 = bv$1.h;
      var v$31 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$30.a - other$12.a), (v$30.b - other$12.b));
      var p$proxy1$3 = ((v$31.a * v$31.a) + (v$31.b * v$31.b));
      var width = ((+Math.sqrt(p$proxy1$3)) / span);
    }
    var topUvY = (swapTextureOrientation ? (1.0 - tv.n.b) : tv.n.b);
    var bottomUvY = (swapTextureOrientation ? (1.0 - bv.n.b) : bv.n.b);
    $m_Ltrivalibs_graphics_geometry_line2d$package$().fF(out, (r << 4), tv.h, width, tv.n.a, (tv.n.a / uvLength), topUvY, ((tv.n.a - line.ar) / localLength));
    $m_Ltrivalibs_graphics_geometry_line2d$package$().fF(out, ((8 + (r << 4)) | 0), bv.h, width, bv.n.a, (bv.n.a / uvLength), bottomUvY, ((bv.n.a - line.ar) / localLength));
    indices.push((r << 1));
    indices.push(((1 + (r << 1)) | 0));
    r = ((1 + r) | 0);
  }
  return new $c_Ltrivalibs_graphics_geometry_BufferedGeometry(new $c_Ltrivalibs_graphics_buffers_VertexArray(out, vertCount), $m_Ltrivalibs_graphics_geometry_buffers$package$().gM(indices, vertCount));
});
$p.hs = (function(lines, smoothDepth, smoothAngleThreshold, smoothMinLength, totalLength, foldTreatment) {
  var total = 0.0;
  if ((totalLength !== null)) {
    total = (+totalLength);
  } else {
    var i = 0;
    while ((i < (lines.length | 0))) {
      total = (total + lines[i].aP);
      i = ((1 + i) | 0);
    }
  }
  var out = [];
  var i$2 = 0;
  while ((i$2 < (lines.length | 0))) {
    var prevDir = ((i$2 === 0) ? null : lines[((i$2 - 1) | 0)].gG().f);
    var nextDir = ((i$2 === (((lines.length | 0) - 1) | 0)) ? null : lines[((1 + i$2) | 0)].gp().f);
    var $x_2 = lines[i$2];
    var $x_1 = total;
    var num = i$2;
    var t = ((num >>> 31) | 0);
    out.push(this.ht($x_2, smoothDepth, smoothAngleThreshold, smoothMinLength, $x_1, prevDir, nextDir, ((((1 & ((num + t) | 0)) - t) | 0) !== 0), foldTreatment));
    i$2 = ((1 + i$2) | 0);
  }
  return out;
});
var $d_Ltrivalibs_graphics_geometry_Line$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Line$, "trivalibs.graphics.geometry.Line$", ({
  b8: 1
}));
var $n_Ltrivalibs_graphics_geometry_Line$;
function $m_Ltrivalibs_graphics_geometry_Line$() {
  if ((!$n_Ltrivalibs_graphics_geometry_Line$)) {
    $n_Ltrivalibs_graphics_geometry_Line$ = new $c_Ltrivalibs_graphics_geometry_Line$();
  }
  return $n_Ltrivalibs_graphics_geometry_Line$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_LineVertex(pos, width, len, dir, data) {
  this.h = null;
  this.q = 0.0;
  this.m = 0.0;
  this.f = null;
  this.n = null;
  this.h = pos;
  this.q = width;
  this.m = len;
  this.f = dir;
  this.n = data;
}
$p = $c_Ltrivalibs_graphics_geometry_LineVertex.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_LineVertex;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_LineVertex() {
}
$h_Ltrivalibs_graphics_geometry_LineVertex.prototype = $p;
$p.h3 = (function(point) {
  var vx = (point.a - this.h.a);
  var vy = (point.b - this.h.b);
  var p$proxy1 = ((vx * vx) + (vy * vy));
  var l = (+Math.sqrt(p$proxy1));
  this.m = l;
  this.f = new $c_Ltrivalibs_graphics_math_cpu_Vec2((vx / l), (vy / l));
});
var $d_Ltrivalibs_graphics_geometry_LineVertex = new $TypeData().i($c_Ltrivalibs_graphics_geometry_LineVertex, "trivalibs.graphics.geometry.LineVertex", ({
  b9: 1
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
$p.gM = (function(idxBuf, vertexCount) {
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
  ba: 1
}));
var $n_Ltrivalibs_graphics_geometry_buffers$package$;
function $m_Ltrivalibs_graphics_geometry_buffers$package$() {
  if ((!$n_Ltrivalibs_graphics_geometry_buffers$package$)) {
    $n_Ltrivalibs_graphics_geometry_buffers$package$ = new $c_Ltrivalibs_graphics_geometry_buffers$package$();
  }
  return $n_Ltrivalibs_graphics_geometry_buffers$package$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_line2d$package$() {
}
$p = $c_Ltrivalibs_graphics_geometry_line2d$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_line2d$package$;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_line2d$package$() {
}
$h_Ltrivalibs_graphics_geometry_line2d$package$.prototype = $p;
$p.ch = (function(a, b, t, evidence$1) {
  var v = a.h;
  var b$1 = b.h;
  var $x_5 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(((v.a * (1.0 - t)) + (b$1.a * t)), ((v.b * (1.0 - t)) + (b$1.b * t)));
  var $x_4 = a.q;
  var $x_3 = b.q;
  var $x_2 = a.q;
  var $x_1 = new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0);
  var a$1 = a.n;
  var b$2 = b.n;
  return new $c_Ltrivalibs_graphics_geometry_LineVertex($x_5, ($x_4 + (($x_3 - $x_2) * t)), 0.0, $x_1, new $c_Ltrivalibs_graphics_math_cpu_Vec2(((a$1.a * (1.0 - t)) + (b$2.a * t)), ((a$1.b * (1.0 - t)) + (b$2.b * t))));
});
$p.fq = (function(dir) {
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2(dir.b, (-dir.a));
});
$p.hv = (function(a, b) {
  var p$proxy8 = ((a.a * b.a) + (a.b * b.b));
  var p$proxy9 = ((p$proxy8 < (-1.0)) ? (-1.0) : ((p$proxy8 > 1.0) ? 1.0 : p$proxy8));
  return (+Math.acos(p$proxy9));
});
$p.dt = (function(a, b) {
  var p$proxy10 = $m_Ltrivalibs_graphics_geometry_line2d$package$().cb(a, b);
  var other$proxy2 = ((a.a * b.a) + (a.b * b.b));
  return (+Math.atan2(p$proxy10, other$proxy2));
});
$p.gO = (function(verts, i, proximity) {
  var curvature = $m_Ltrivalibs_graphics_geometry_line2d$package$().ge(verts, i);
  if ((!proximity)) {
    return curvature;
  } else {
    var near = $m_Ltrivalibs_graphics_geometry_line2d$package$().h7(verts, i);
    return ((near < curvature) ? near : curvature);
  }
});
$p.h7 = (function(verts, i) {
  var n = (verts.length | 0);
  var p = verts[i].h;
  var maxArc = (3.0 * verts[i].q);
  var limit = Infinity;
  var arc = 0.0;
  var j = ((i - 1) | 0);
  while (((j >= 0) && (arc <= maxArc))) {
    arc = (arc + verts[j].m);
    var v = verts[j].h;
    var v$1 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v.a - p.a), (v.b - p.b));
    var p$proxy1 = ((v$1.a * v$1.a) + (v$1.b * v$1.b));
    var gap = (+Math.sqrt(p$proxy1));
    if (((arc > (1.5 * gap)) && ((0.5 * gap) < limit))) {
      limit = (0.5 * gap);
    }
    j = ((j - 1) | 0);
  }
  arc = 0.0;
  j = i;
  while (((j < ((n - 1) | 0)) && (arc <= maxArc))) {
    arc = (arc + verts[j].m);
    var v$2 = verts[((1 + j) | 0)].h;
    var v$3 = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$2.a - p.a), (v$2.b - p.b));
    var p$proxy1$1 = ((v$3.a * v$3.a) + (v$3.b * v$3.b));
    var gap$2 = (+Math.sqrt(p$proxy1$1));
    if (((arc > (1.5 * gap$2)) && ((0.5 * gap$2) < limit))) {
      limit = (0.5 * gap$2);
    }
    j = ((1 + j) | 0);
  }
  return limit;
});
$p.ge = (function(verts, i) {
  var n = (verts.length | 0);
  if (((i <= 0) || (i >= ((n - 1) | 0)))) {
    return Infinity;
  } else {
    var turn = $m_Ltrivalibs_graphics_geometry_line2d$package$().hv(verts[((i - 1) | 0)].f, verts[i].f);
    if ((turn <= 1.0E-6)) {
      return Infinity;
    } else {
      var p$proxy11 = verts[((i - 1) | 0)].m;
      var other$proxy3 = verts[i].m;
      var $x_1 = Math.min(p$proxy11, other$proxy3);
      var p$proxy12 = (0.5 * turn);
      var limit = ((+$x_1) / (+Math.tan(p$proxy12)));
      var lo = ((i - 1) | 0);
      var hi = ((1 + i) | 0);
      var arc = (verts[((i - 1) | 0)].m + verts[i].m);
      var sum = $m_Ltrivalibs_graphics_geometry_line2d$package$().dt(verts[((i - 1) | 0)].f, verts[i].f);
      var searching = true;
      while (searching) {
        var canGrowLo = (lo > 0);
        var canGrowHi = (hi < ((n - 1) | 0));
        if (((!canGrowLo) && (!canGrowHi))) {
          searching = false;
        } else {
          if ((canGrowLo && ((!canGrowHi) || (verts[((lo - 1) | 0)].m <= verts[hi].m)))) {
            lo = ((lo - 1) | 0);
            sum = (sum + $m_Ltrivalibs_graphics_geometry_line2d$package$().dt(verts[lo].f, verts[((1 + lo) | 0)].f));
            arc = (arc + verts[lo].m);
          } else {
            hi = ((1 + hi) | 0);
            sum = (sum + $m_Ltrivalibs_graphics_geometry_line2d$package$().dt(verts[((hi - 1) | 0)].f, verts[hi].f));
            arc = (arc + verts[((hi - 1) | 0)].m);
          }
          var p$proxy13 = sum;
          var net = (+Math.abs(p$proxy13));
          if ((net > 1.0E-6)) {
            var radius = (arc / net);
            if ((radius < limit)) {
              limit = radius;
            }
          }
          if ((arc > (4.0 * limit))) {
            searching = false;
          }
        }
      }
      return limit;
    }
  }
});
$p.fD = (function(line, i, minDist, angleThreshold) {
  var prev = line.o(((i - 1) | 0));
  var curr = line.o(i);
  if ((!((prev.m < minDist) || (curr.m < minDist)))) {
    var v = curr.f;
    var other = prev.f;
    return ((1.0 - ((v.a * other.a) + (v.b * other.b))) > angleThreshold);
  } else {
    return false;
  }
});
$p.ho = (function(top, bottom, ratio, minDist, angleThreshold, evidence$1) {
  var outTop = new $c_Ltrivalibs_graphics_geometry_Line(top.aq, top.ar, top.bD);
  var outBottom = new $c_Ltrivalibs_graphics_geometry_Line(bottom.aq, bottom.ar, bottom.bD);
  var n = top.dA();
  var i = 0;
  while ((i < n)) {
    if (((i === 0) || (i === ((n - 1) | 0)))) {
      var this$1 = top.o(i);
      outTop.Q(new $c_Ltrivalibs_graphics_geometry_LineVertex(this$1.h, this$1.q, this$1.m, this$1.f, this$1.n));
      var this$2 = bottom.o(i);
      outBottom.Q(new $c_Ltrivalibs_graphics_geometry_LineVertex(this$2.h, this$2.q, this$2.m, this$2.f, this$2.n));
    } else if (($m_Ltrivalibs_graphics_geometry_line2d$package$().fD(top, i, minDist, angleThreshold) || $m_Ltrivalibs_graphics_geometry_line2d$package$().fD(bottom, i, minDist, angleThreshold))) {
      outTop.Q($m_Ltrivalibs_graphics_geometry_line2d$package$().ch(top.o(((i - 1) | 0)), top.o(i), (1.0 - ratio), evidence$1));
      outTop.Q($m_Ltrivalibs_graphics_geometry_line2d$package$().ch(top.o(i), top.o(((1 + i) | 0)), ratio, evidence$1));
      outBottom.Q($m_Ltrivalibs_graphics_geometry_line2d$package$().ch(bottom.o(((i - 1) | 0)), bottom.o(i), (1.0 - ratio), evidence$1));
      outBottom.Q($m_Ltrivalibs_graphics_geometry_line2d$package$().ch(bottom.o(i), bottom.o(((1 + i) | 0)), ratio, evidence$1));
    } else {
      var this$3 = top.o(i);
      outTop.Q(new $c_Ltrivalibs_graphics_geometry_LineVertex(this$3.h, this$3.q, this$3.m, this$3.f, this$3.n));
      var this$4 = bottom.o(i);
      outBottom.Q(new $c_Ltrivalibs_graphics_geometry_LineVertex(this$4.h, this$4.q, this$4.m, this$4.f, this$4.n));
    }
    i = ((1 + i) | 0);
  }
  return new $c_T2(outTop, outBottom);
});
$p.cb = (function(a, b) {
  return ((a.a * b.b) - (a.b * b.a));
});
$p.fF = (function(a, o, pos, width, length, uvX, uvY, localUvX) {
  a[o] = pos.a;
  a[((1 + o) | 0)] = pos.b;
  a[((2 + o) | 0)] = width;
  a[((3 + o) | 0)] = length;
  a[((4 + o) | 0)] = uvX;
  a[((5 + o) | 0)] = uvY;
  a[((6 + o) | 0)] = localUvX;
  a[((7 + o) | 0)] = uvY;
});
var $d_Ltrivalibs_graphics_geometry_line2d$package$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_line2d$package$, "trivalibs.graphics.geometry.line2d$package$", ({
  bb: 1
}));
var $n_Ltrivalibs_graphics_geometry_line2d$package$;
function $m_Ltrivalibs_graphics_geometry_line2d$package$() {
  if ((!$n_Ltrivalibs_graphics_geometry_line2d$package$)) {
    $n_Ltrivalibs_graphics_geometry_line2d$package$ = new $c_Ltrivalibs_graphics_geometry_line2d$package$();
  }
  return $n_Ltrivalibs_graphics_geometry_line2d$package$;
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
$p.fz = (function(x) {
  if ($isInt(x)) {
    var i = (x | 0);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), ("" + i));
  } else {
    return x;
  }
});
var $d_Ltrivalibs_graphics_lib_args$package$ = new $TypeData().i($c_Ltrivalibs_graphics_lib_args$package$, "trivalibs.graphics.lib.args$package$", ({
  bc: 1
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
$p.dm = (function(h, s, v, out) {
  var p$proxy10 = (h + 0.0);
  var p$proxy11 = ((6.0 * (p$proxy10 - (+Math.floor(p$proxy10)))) - 3.0);
  var p$proxy12 = ((+Math.abs(p$proxy11)) - 1.0);
  var t = ((p$proxy12 < 0.0) ? 0.0 : ((p$proxy12 > 1.0) ? 1.0 : p$proxy12));
  out.M = (v * (1.0 + ((((t * t) * (3.0 - (2.0 * t))) - 1.0) * s)));
  var p$proxy13 = (h + 0.6666666666666666);
  var p$proxy14 = ((6.0 * (p$proxy13 - (+Math.floor(p$proxy13)))) - 3.0);
  var p$proxy15 = ((+Math.abs(p$proxy14)) - 1.0);
  var t$2 = ((p$proxy15 < 0.0) ? 0.0 : ((p$proxy15 > 1.0) ? 1.0 : p$proxy15));
  out.N = (v * (1.0 + ((((t$2 * t$2) * (3.0 - (2.0 * t$2))) - 1.0) * s)));
  var p$proxy16 = (h + 0.3333333333333333);
  var p$proxy17 = ((6.0 * (p$proxy16 - (+Math.floor(p$proxy16)))) - 3.0);
  var p$proxy18 = ((+Math.abs(p$proxy17)) - 1.0);
  var t$3 = ((p$proxy18 < 0.0) ? 0.0 : ((p$proxy18 > 1.0) ? 1.0 : p$proxy18));
  out.V = (v * (1.0 + ((((t$3 * t$3) * (3.0 - (2.0 * t$3))) - 1.0) * s)));
  return out;
});
var $d_Ltrivalibs_graphics_lib_color_Color$kernel$ = new $TypeData().i($c_Ltrivalibs_graphics_lib_color_Color$kernel$, "trivalibs.graphics.lib.color.Color$kernel$", ({
  bd: 1
}));
var $n_Ltrivalibs_graphics_lib_color_Color$kernel$;
function $m_Ltrivalibs_graphics_lib_color_Color$kernel$() {
  if ((!$n_Ltrivalibs_graphics_lib_color_Color$kernel$)) {
    $n_Ltrivalibs_graphics_lib_color_Color$kernel$ = new $c_Ltrivalibs_graphics_lib_color_Color$kernel$();
  }
  return $n_Ltrivalibs_graphics_lib_color_Color$kernel$;
}
function $f_Ltrivalibs_graphics_math_Vec2ImmutableOps__cubicBezier__D__O__O__O__O__Ltrivalibs_graphics_math_Vec2Base__O($thiz, t, a, c1, c2, b, x$6) {
  var oneT = (1.0 - t);
  var oneT2 = (oneT * oneT);
  var oneT3 = (oneT2 * oneT);
  var t2 = (t * t);
  var t3 = (t2 * t);
  var w1 = (3.0 * (oneT2 * t));
  var w2 = (3.0 * (oneT * t2));
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2(((((a.a * oneT3) + (c1.a * w1)) + (c2.a * w2)) + (b.a * t3)), ((((a.b * oneT3) + (c1.b * w1)) + (c2.b * w2)) + (b.b * t3)));
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec2(x, y) {
  this.a = 0.0;
  this.b = 0.0;
  this.a = x;
  this.b = y;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec2.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec2;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec2() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec2.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec2 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec2, "trivalibs.graphics.math.cpu.Vec2", ({
  bm: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec3(x, y, z) {
  this.M = 0.0;
  this.N = 0.0;
  this.V = 0.0;
  this.M = x;
  this.N = y;
  this.V = z;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec3.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec3;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec3() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec3.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec3 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec3, "trivalibs.graphics.math.cpu.Vec3", ({
  bq: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec4(x, y, z, w) {
  this.bF = 0.0;
  this.bG = 0.0;
  this.bH = 0.0;
  this.bE = 0.0;
  this.bF = x;
  this.bG = y;
  this.bH = z;
  this.bE = w;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec4.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec4;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec4() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec4.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec4 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4, "trivalibs.graphics.math.cpu.Vec4", ({
  br: 1
}));
function $ct_Ltrivalibs_graphics_math_gpu_Expr__T__($thiz, wgsl) {
  $thiz.c = wgsl;
  return $thiz;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_Expr() {
  this.c = null;
}
$p = $c_Ltrivalibs_graphics_math_gpu_Expr.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_Expr;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_Expr() {
}
$h_Ltrivalibs_graphics_math_gpu_Expr.prototype = $p;
$p.v = (function() {
  return this.c;
});
var $d_Ltrivalibs_graphics_math_gpu_Expr = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_Expr, "trivalibs.graphics.math.gpu.Expr", ({
  C: 1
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
$p.gu = (function() {
  return new $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$10$2) => {
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), _$10$2);
  })));
});
var $d_Ltrivalibs_graphics_math_gpu_LeftScalar$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_LeftScalar$, "trivalibs.graphics.math.gpu.LeftScalar$", ({
  bv: 1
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
$p.bk = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bf(v));
});
$p.fy = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("vec3<f32>(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bf(v.M)) + ", ") + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bf(v.N)) + ", ") + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().bf(v.V)) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$, "trivalibs.graphics.math.gpu.cpu_interop$package$", ({
  by: 1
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
$p.dd = (function(tex, uv, sampler) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("textureSample(" + tex.c) + ", ") + sampler.c) + ", ") + uv.c) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_expr$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_expr$package$, "trivalibs.graphics.math.gpu.expr$package$", ({
  bz: 1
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
  this.dQ = null;
  this.dR = false;
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$.prototype = $p;
$p.bf = (function(v) {
  var s = ("" + v);
  return (((($f_T__indexOf__I__I(s, 46) >= 0) || ($f_T__indexOf__I__I(s, 69) >= 0)) || ($f_T__indexOf__I__I(s, 101) >= 0)) ? s : (s + ".0"));
});
$p.j = (function() {
  if ((!this.dR)) {
    this.dQ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1();
    this.dR = true;
  }
  return this.dQ;
});
$p.dn = (function(t, lo, hi) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().gP(this.j().g(lo), this.j().g(hi), t);
});
$p.dz = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.c + ".xy"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$, "trivalibs.graphics.math.gpu.float_expr$package$", ({
  bA: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$;
function $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$)) {
    $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$() {
}
$h_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$.prototype = $p;
$p.hB = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("bitcast<vec2<u32>>(" + v.c) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$, "trivalibs.graphics.math.gpu.int_expr$package$", ({
  bI: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$;
function $m_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$)) {
    $n_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$ = new $c_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$;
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
$p.dd = (function(x, y, z) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("vec3<f32>(" + x.c) + ", ") + y.c) + ", ") + z.c) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_vec3$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_vec3$, "trivalibs.graphics.math.gpu.vec3$", ({
  bJ: 1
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
$p.g3 = (function(x, y, z, w) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((((("vec4<f32>(" + x.c) + ", ") + y.c) + ", ") + z.c) + ", ") + w.c) + ")"));
});
$p.f5 = (function(xyz, w) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("vec4<f32>(" + xyz.c) + ", ") + w.c) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_vec4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_vec4$, "trivalibs.graphics.math.gpu.vec4$", ({
  bK: 1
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
  this.cA = null;
  this.cC = 0;
  this.cB = 0;
  this.cx = null;
  this.cz = 0;
  this.cy = 0;
  this.as = null;
  this.aR = null;
  this.bI = null;
  this.cA = null;
  this.cC = (-1);
  this.cB = (-1);
  this.cx = null;
  this.cz = (-1);
  this.cy = (-1);
  this.as = [];
  this.aR = [];
  this.bI = null;
}
$p = $c_Ltrivalibs_graphics_painter_BindCache.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_BindCache;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_BindCache() {
}
$h_Ltrivalibs_graphics_painter_BindCache.prototype = $p;
var $d_Ltrivalibs_graphics_painter_BindCache = new $TypeData().i($c_Ltrivalibs_graphics_painter_BindCache, "trivalibs.graphics.painter.BindCache", ({
  bL: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_BindPair(name, value) {
  this.O = null;
  this.O = value;
}
$p = $c_Ltrivalibs_graphics_painter_BindPair.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_BindPair;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_BindPair() {
}
$h_Ltrivalibs_graphics_painter_BindPair.prototype = $p;
var $d_Ltrivalibs_graphics_painter_BindPair = new $TypeData().i($c_Ltrivalibs_graphics_painter_BindPair, "trivalibs.graphics.painter.BindPair", ({
  bM: 1
}));
function $f_Ltrivalibs_graphics_painter_Bindable__$init$__V($thiz) {
  $thiz.ca(0);
  $thiz.df(null);
}
function $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V($thiz, idx, value) {
  while ((($thiz.Y().length | 0) <= idx)) {
    $thiz.Y().push(null);
  }
  if ((!($thiz.Y()[idx] === value))) {
    $thiz.Y()[idx] = value;
    $thiz.ca(((1 + $thiz.be()) | 0));
  }
}
function $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V($thiz, idx, pb) {
  while ((($thiz.U().length | 0) <= idx)) {
    $thiz.U().push(null);
  }
  var old = $thiz.U()[idx];
  if ((old === null)) {
    var $x_1 = true;
  } else {
    var x = old.a9;
    var x$2 = pb.a9;
    var $x_1 = (!((x === null) ? (x$2 === null) : (x === x$2)));
  }
  if (((($x_1 || (old.b6 !== pb.b6)) || (old.b7 !== pb.b7)) || (old.bZ !== pb.bZ))) {
    $thiz.U()[idx] = pb;
    $thiz.ca(((1 + $thiz.be()) | 0));
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_BlendState$() {
  this.dS = null;
  $n_Ltrivalibs_graphics_painter_BlendState$ = this;
  this.dS = new ($a_Ltrivalibs_graphics_painter_BlendState())(new ($a_Ltrivalibs_graphics_painter_BlendFn())("src-alpha", "one-minus-src-alpha"), new ($a_Ltrivalibs_graphics_painter_BlendFn())("one", "one-minus-src-alpha"));
  new ($a_Ltrivalibs_graphics_painter_BlendState())(new ($a_Ltrivalibs_graphics_painter_BlendFn())("src-alpha", "one"), new ($a_Ltrivalibs_graphics_painter_BlendFn())("one", "one"));
  new ($a_Ltrivalibs_graphics_painter_BlendState())(new ($a_Ltrivalibs_graphics_painter_BlendFn())("dst", "zero"), new ($a_Ltrivalibs_graphics_painter_BlendFn())("dst-alpha", "zero"));
}
$p = $c_Ltrivalibs_graphics_painter_BlendState$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_BlendState$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_BlendState$() {
}
$h_Ltrivalibs_graphics_painter_BlendState$.prototype = $p;
var $d_Ltrivalibs_graphics_painter_BlendState$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_BlendState$, "trivalibs.graphics.painter.BlendState$", ({
  bN: 1
}));
var $n_Ltrivalibs_graphics_painter_BlendState$;
function $m_Ltrivalibs_graphics_painter_BlendState$() {
  if ((!$n_Ltrivalibs_graphics_painter_BlendState$)) {
    $n_Ltrivalibs_graphics_painter_BlendState$ = new $c_Ltrivalibs_graphics_painter_BlendState$();
  }
  return $n_Ltrivalibs_graphics_painter_BlendState$;
}
function $p_Ltrivalibs_graphics_painter_CanvasSurface$__preferredFormat__T($thiz) {
  var gpu = $m_Ltrivalibs_graphics_painter_WebGPU$().ff();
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
$p.g2 = (function(canvas, format) {
  return new $c_Ltrivalibs_graphics_painter_CanvasSurface(canvas, ((format === (void 0)) ? $p_Ltrivalibs_graphics_painter_CanvasSurface$__preferredFormat__T(this) : format));
});
var $d_Ltrivalibs_graphics_painter_CanvasSurface$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_CanvasSurface$, "trivalibs.graphics.painter.CanvasSurface$", ({
  bP: 1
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
  while ((i < $thiz.ae)) {
    var b = $thiz.af[i];
    if (((format === null) && (b.a5 > 0))) {
      format = b.ag;
    }
    i = ((1 + i) | 0);
  }
  $thiz.cH = format;
}
function $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V($thiz, index, verts, indices, widenTo32) {
  while ((($thiz.af.length | 0) <= index)) {
    $thiz.af.push(new $c_Ltrivalibs_graphics_painter_FormBuffers());
  }
  var b = $thiz.af[index];
  $p_Ltrivalibs_graphics_painter_Form__uploadVertices__Ltrivalibs_graphics_painter_FormBuffers__Ltrivalibs_graphics_buffers_VertexArray__V($thiz, b, verts);
  if ((indices !== null)) {
    $p_Ltrivalibs_graphics_painter_Form__uploadIndices__Ltrivalibs_graphics_painter_FormBuffers__sjs_js_typedarray_TypedArray__Z__V($thiz, b, indices, widenTo32);
  } else {
    b.a5 = 0;
    b.aT = 0;
  }
}
function $p_Ltrivalibs_graphics_painter_Form__uploadVertices__Ltrivalibs_graphics_painter_FormBuffers__Ltrivalibs_graphics_buffers_VertexArray__V($thiz, b, verts) {
  var data = verts.dK.buffer;
  var size = (data.byteLength | 0);
  var p = ((-4) & ((3 + size) | 0));
  var padded = ((p < 4) ? 4 : p);
  if (((b.a6 === null) || (b.cK < padded))) {
    if ((b.a6 !== null)) {
      b.a6.destroy();
    }
    b.a6 = $thiz.aS.e.createBuffer(({
      "size": padded,
      "usage": 40
    }));
    b.cK = padded;
  }
  $thiz.aS.w.writeBuffer(b.a6, 0.0, $p_Ltrivalibs_graphics_painter_Form__alignedData__sjs_js_typedarray_ArrayBuffer__sjs_js_typedarray_ArrayBuffer($thiz, data));
  b.bK = size;
  b.at = verts.dL;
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
    b.ag = "uint32";
    var data = u32.buffer;
  } else if ((!(!(raw instanceof Uint16Array)))) {
    count = (raw.length | 0);
    b.ag = "uint16";
    var data = raw.buffer;
  } else {
    count = (raw.length | 0);
    b.ag = "uint32";
    var data = raw.buffer;
  }
  var size = (data.byteLength | 0);
  var p = ((-4) & ((3 + size) | 0));
  var padded = ((p < 4) ? 4 : p);
  if (((b.a4 === null) || (b.cJ < padded))) {
    if ((b.a4 !== null)) {
      b.a4.destroy();
    }
    b.a4 = $thiz.aS.e.createBuffer(({
      "size": padded,
      "usage": 24
    }));
    b.cJ = padded;
  }
  $thiz.aS.w.writeBuffer(b.a4, 0.0, $p_Ltrivalibs_graphics_painter_Form__alignedData__sjs_js_typedarray_ArrayBuffer__sjs_js_typedarray_ArrayBuffer($thiz, data));
  b.aT = size;
  b.a5 = count;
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
  this.aS = null;
  this.af = null;
  this.ae = 0;
  this.cI = null;
  this.cG = null;
  this.cH = null;
  this.aS = painter;
  this.af = [];
  this.ae = 0;
  this.cI = "triangle-list";
  this.cG = "ccw";
  this.cH = null;
}
$p = $c_Ltrivalibs_graphics_painter_Form.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Form;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Form() {
}
$h_Ltrivalibs_graphics_painter_Form.prototype = $p;
$p.fv = (function(geometry, vertices, geometries, verticesAll, topology, frontFace) {
  if ((topology !== (void 0))) {
    this.cI = topology;
  }
  if ((frontFace !== (void 0))) {
    this.cG = frontFace;
  }
  if ((geometry !== (void 0))) {
    $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, 0, geometry.cv, geometry.bC, false);
    this.ae = 1;
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((vertices !== (void 0))) {
    $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, 0, vertices, null, false);
    this.ae = 1;
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((geometries !== (void 0))) {
    var use32 = false;
    var i = 0;
    while ((i < (geometries.length | 0))) {
      var idx = geometries[i].bC;
      if (((idx !== null) && (!(!(idx instanceof Uint32Array))))) {
        use32 = true;
      }
      i = ((1 + i) | 0);
    }
    i = 0;
    while ((i < (geometries.length | 0))) {
      var geo = geometries[i];
      $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, i, geo.cv, geo.bC, use32);
      i = ((1 + i) | 0);
    }
    this.ae = (geometries.length | 0);
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((verticesAll !== (void 0))) {
    var i$1 = 0;
    while ((i$1 < (verticesAll.length | 0))) {
      $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, i$1, verticesAll[i$1], null, false);
      i$1 = ((1 + i$1) | 0);
    }
    this.ae = (verticesAll.length | 0);
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Form = new $TypeData().i($c_Ltrivalibs_graphics_painter_Form, "trivalibs.graphics.painter.Form", ({
  bQ: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_FormBuffers() {
  this.a6 = null;
  this.cK = 0;
  this.bK = 0;
  this.at = 0;
  this.a4 = null;
  this.cJ = 0;
  this.aT = 0;
  this.a5 = 0;
  this.ag = null;
  this.a6 = null;
  this.cK = 0;
  this.bK = 0;
  this.at = 0;
  this.a4 = null;
  this.cJ = 0;
  this.aT = 0;
  this.a5 = 0;
  this.ag = "uint16";
}
$p = $c_Ltrivalibs_graphics_painter_FormBuffers.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_FormBuffers;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_FormBuffers() {
}
$h_Ltrivalibs_graphics_painter_FormBuffers.prototype = $p;
var $d_Ltrivalibs_graphics_painter_FormBuffers = new $TypeData().i($c_Ltrivalibs_graphics_painter_FormBuffers, "trivalibs.graphics.painter.FormBuffers", ({
  bR: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter) {
  this.aU = null;
  this.aU = [];
}
$p = $c_Ltrivalibs_graphics_painter_InstanceList.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_InstanceList;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_InstanceList() {
}
$h_Ltrivalibs_graphics_painter_InstanceList.prototype = $p;
$p.A = (function() {
  return (this.aU.length | 0);
});
var $d_Ltrivalibs_graphics_painter_InstanceList = new $TypeData().i($c_Ltrivalibs_graphics_painter_InstanceList, "trivalibs.graphics.painter.InstanceList", ({
  bS: 1
}));
function $p_Ltrivalibs_graphics_painter_Painter__fireResize__D__D__V($thiz, w, h) {
  var k = 0;
  while ((k < ($thiz.bP.length | 0))) {
    $thiz.bP[k].f4(w, h);
    k = ((1 + k) | 0);
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade($thiz, attribs, vertBuiltinIn, varyings, fragOut, uniforms, panels, vertWgsl, fragWgsl, helperFns, isLayer) {
  var id = $thiz.ah;
  $thiz.ah = ((1 + $thiz.ah) | 0);
  var groups = (((uniforms.r.length | 0) === 0) ? [] : [uniforms]);
  var baseWgsl = $m_Ltrivalibs_graphics_shader_schemaGen$().hl(attribs, vertBuiltinIn, varyings, $m_Ltrivalibs_graphics_shader_SchemaFields$().et, $m_Ltrivalibs_graphics_shader_SchemaFields$().eq, fragOut, groups, helperFns, vertWgsl, fragWgsl);
  var panelDecls = $m_Ltrivalibs_graphics_shader_schemaGen$().h2(panels);
  var wgsl = ((panelDecls === "") ? baseWgsl : ((baseWgsl + "\n\n") + panelDecls));
  console.log(wgsl);
  var module = $thiz.e.createShaderModule(({
    "code": wgsl
  }));
  var vbl = (isLayer ? null : $m_Ltrivalibs_graphics_shader_schemaGen$().hC(attribs));
  var panelBgl = $m_Ltrivalibs_graphics_shader_schemaGen$().h1($thiz.e, panels);
  var valueBgl = (((uniforms.r.length | 0) === 0) ? null : $m_Ltrivalibs_graphics_shader_schemaGen$().g5($thiz.e, groups)[0]);
  var bgls = ((valueBgl === null) ? $p_Ltrivalibs_graphics_painter_Painter__uniformlessLayouts__Ltrivalibs_graphics_painter_GPUBindGroupLayout__sjs_js_Array($thiz, panelBgl) : ((panelBgl !== null) ? [valueBgl, panelBgl] : [valueBgl]));
  return new $c_Ltrivalibs_graphics_painter_Shade(id, module, vbl, valueBgl, panelBgl, $m_Ltrivalibs_graphics_shader_layouts$().gc($thiz.e, bgls), false, $m_Ltrivalibs_graphics_shader_schemaGen$().fi(uniforms), $m_Ltrivalibs_graphics_shader_schemaGen$().fi(panels));
}
function $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V($thiz, panel) {
  if (panel.bU) {
    throw new $c_sjs_js_JavaScriptException(Error("Painter.paint: the panel is frozen")).l;
  }
  panel.di($doubleToInt($thiz.fE()), $doubleToInt($thiz.fh()));
  if (panel.du()) {
    return (void 0);
  }
  $thiz.ft(panel);
}
function $p_Ltrivalibs_graphics_painter_Painter__renderShapeOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Shape__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_Panel__V($thiz, pass, shape, depthTest, multisample, formats, panel) {
  var fmts = ((formats !== null) ? formats : [$thiz.aX]);
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, shape.cW, shape.cT, fmts, depthTest, multisample, shape.b9.cI, shape.cU, shape.b9.cG, shape.b9.cH, false);
  pass.setPipeline(pipeline);
  var form = shape.b9;
  var bufferCount = form.ae;
  var instanceCount = shape.cV.A();
  var runtime = $p_Ltrivalibs_graphics_painter_Painter__runtimeBindingsOf__Ltrivalibs_graphics_painter_Panel__sjs_js_Dictionary($thiz, panel);
  if ((instanceCount === 0)) {
    $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, shape, null, runtime, null);
    var b = 0;
    while ((b < bufferCount)) {
      var buf = form.af[b];
      if ((buf.at > 0)) {
        pass.setVertexBuffer(0, buf.a6, 0.0, buf.bK);
        if ((buf.a5 > 0)) {
          pass.setIndexBuffer(buf.a4, buf.ag, 0.0, buf.aT);
          pass.drawIndexed(buf.a5);
        } else {
          pass.draw(buf.at);
        }
      }
      b = ((1 + b) | 0);
    }
  } else {
    var i = 0;
    while ((i < instanceCount)) {
      $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, shape, shape.cV.aU[i], runtime, null);
      var b$2 = 0;
      while ((b$2 < bufferCount)) {
        var buf$2 = form.af[b$2];
        if ((buf$2.at > 0)) {
          pass.setVertexBuffer(0, buf$2.a6, 0.0, buf$2.bK);
          if ((buf$2.a5 > 0)) {
            pass.setIndexBuffer(buf$2.a4, buf$2.ag, 0.0, buf$2.aT);
            pass.drawIndexed(buf$2.a5);
          } else {
            pass.draw(buf$2.at);
          }
        }
        b$2 = ((1 + b$2) | 0);
      }
      i = ((1 + i) | 0);
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__renderLayerOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Layer__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_Panel__V($thiz, pass, layer, depthTest, multisample, formats, srcView, panel) {
  var fmts = ((formats !== null) ? formats : [$thiz.aX]);
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, layer.aW, layer.cL, fmts, depthTest, multisample, "triangle-list", "none", "ccw", null, false);
  pass.setPipeline(pipeline);
  var instanceCount = layer.bM.A();
  var runtime = $p_Ltrivalibs_graphics_painter_Painter__runtimeBindingsOf__Ltrivalibs_graphics_painter_Panel__sjs_js_Dictionary($thiz, panel);
  if ((instanceCount === 0)) {
    $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, layer, null, runtime, srcView);
    pass.draw(3);
  } else {
    var i = 0;
    while ((i < instanceCount)) {
      $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, layer, layer.bM.aU[i], runtime, srcView);
      pass.draw(3);
      i = ((1 + i) | 0);
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__runtimeBindingsOf__Ltrivalibs_graphics_painter_Panel__sjs_js_Dictionary($thiz, panel) {
  if ((panel === null)) {
    return null;
  } else {
    var dict = panel.cQ;
    var keys = Object.keys(dict);
    return (((keys.length | 0) > 0) ? dict : null);
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__resolveValueSlot__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__O($thiz, shade, i, bindings, inst, runtime) {
  var fromInst = (((inst !== null) && (i < (inst.Y().length | 0))) ? inst.Y()[i] : null);
  if ((fromInst !== null)) {
    return fromInst;
  } else {
    var own = ((i < (bindings.length | 0)) ? bindings[i] : null);
    if ((own !== null)) {
      return own;
    } else {
      if ((runtime !== null)) {
        var key$proxy3 = shade.c1[i];
        var $x_1 = (!(!(!(!runtime.hasOwnProperty(key$proxy3)))));
      } else {
        var $x_1 = false;
      }
      if ($x_1) {
        var key$proxy4 = shade.c1[i];
        return runtime[key$proxy4];
      } else {
        return null;
      }
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__boundPanelSlot__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_PanelBinding($thiz, k, panelBindings, inst) {
  var fromInst = (((inst !== null) && (k < (inst.U().length | 0))) ? inst.U()[k] : null);
  return ((fromInst !== null) ? fromInst : ((k < (panelBindings.length | 0)) ? panelBindings[k] : null));
}
function $p_Ltrivalibs_graphics_painter_Painter__fallbackPanelView__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_GPUTextureView($thiz, shade, k, runtime, srcView) {
  if ((runtime !== null)) {
    var key$proxy5 = shade.b8[k];
    var $x_1 = (!(!(!(!runtime.hasOwnProperty(key$proxy5)))));
  } else {
    var $x_1 = false;
  }
  if ($x_1) {
    var key$proxy6 = shade.b8[k];
    var value = runtime[key$proxy6];
    return ((value instanceof $c_Ltrivalibs_graphics_painter_PanelBinding) ? $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, value) : value.i[0].cY);
  } else {
    return ((k === 0) ? srcView : null);
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, pb) {
  return (pb.bZ ? pb.a9.gf() : ((pb.b7 < 0) ? pb.a9.i[pb.b6].cY : pb.a9.i[pb.b6].x[pb.b7]));
}
function $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, x, inst, runtime, srcView) {
  var shade = x.fw();
  if ((runtime !== null)) {
    var vg = $p_Ltrivalibs_graphics_painter_Painter__buildValueBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.Y(), inst, runtime);
    if ((vg !== null)) {
      pass.setBindGroup(0, vg);
    } else if ((shade.aB !== null)) {
      pass.setBindGroup(0, $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroup__Ltrivalibs_graphics_painter_GPUBindGroup($thiz));
    }
    var pg = $p_Ltrivalibs_graphics_painter_Painter__buildPanelBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.U(), inst, runtime, srcView, null);
    if ((pg !== null)) {
      pass.setBindGroup(1, pg);
    }
  } else {
    var owner = ((inst !== null) ? inst : x);
    if ((owner.de() === null)) {
      owner.df(new $c_Ltrivalibs_graphics_painter_BindCache());
    }
    var x$proxy12 = owner.de();
    var ownVersion = owner.be();
    var parentVersion = ((inst !== null) ? x.be() : 0);
    if (((x$proxy12.cC !== ownVersion) || (x$proxy12.cB !== parentVersion))) {
      x$proxy12.cA = $p_Ltrivalibs_graphics_painter_Painter__buildValueBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.Y(), inst, null);
      x$proxy12.cC = ownVersion;
      x$proxy12.cB = parentVersion;
    }
    var vg$2 = x$proxy12.cA;
    if ((vg$2 !== null)) {
      pass.setBindGroup(0, vg$2);
    } else if ((shade.aB !== null)) {
      pass.setBindGroup(0, $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroup__Ltrivalibs_graphics_painter_GPUBindGroup($thiz));
    }
    if ((((x$proxy12.cz !== ownVersion) || (x$proxy12.cy !== parentVersion)) || (!$p_Ltrivalibs_graphics_painter_Painter__panelViewsCurrent__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUTextureView__Z($thiz, x$proxy12, srcView)))) {
      x$proxy12.cx = $p_Ltrivalibs_graphics_painter_Painter__buildPanelBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.U(), inst, null, srcView, x$proxy12);
      x$proxy12.cz = ownVersion;
      x$proxy12.cy = parentVersion;
    }
    var pg$2 = x$proxy12.cx;
    if ((pg$2 !== null)) {
      pass.setBindGroup(1, pg$2);
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__panelViewsCurrent__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUTextureView__Z($thiz, c, srcView) {
  var builtSrc = c.bI;
  var current = ((builtSrc === null) || (builtSrc === srcView));
  var k = 0;
  while ((current && (k < (c.as.length | 0)))) {
    var p = c.as[k];
    if (((p !== null) && (p.aZ !== (c.aR[k] | 0)))) {
      current = false;
    }
    k = ((1 + k) | 0);
  }
  return current;
}
function $p_Ltrivalibs_graphics_painter_Painter__buildValueBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, bindings, inst, runtime) {
  if ((shade.cR === null)) {
    return null;
  } else {
    var names = shade.c1;
    var entries = [];
    var i = 0;
    while ((i < (names.length | 0))) {
      var b = $p_Ltrivalibs_graphics_painter_Painter__resolveValueSlot__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__O($thiz, shade, i, bindings, inst, runtime);
      if ((b === null)) {
        var message$proxy2 = $p_Ltrivalibs_graphics_painter_Painter__missingBindingMessage__T__T($thiz, names[i]);
        throw new $c_sjs_js_JavaScriptException(Error(message$proxy2)).l;
      }
      entries.push($p_Ltrivalibs_graphics_painter_Painter__bindingEntry__I__O__sjs_js_Dynamic($thiz, i, b));
      i = ((1 + i) | 0);
    }
    var $x_1 = $thiz.e;
    var _2 = shade.cR;
    return $x_1.createBindGroup(({
      "layout": _2,
      "entries": entries
    }));
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__buildPanelBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, panelBindings, inst, runtime, srcView, cache) {
  if ((shade.aB === null)) {
    return null;
  } else {
    var names = shade.b8;
    if ((cache !== null)) {
      cache.as.length = (names.length | 0);
      cache.aR.length = (names.length | 0);
      cache.bI = null;
    }
    var entries = [];
    var k = 0;
    while ((k < (names.length | 0))) {
      var pb = $p_Ltrivalibs_graphics_painter_Painter__boundPanelSlot__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_PanelBinding($thiz, k, panelBindings, inst);
      var view = ((pb !== null) ? $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, pb) : $p_Ltrivalibs_graphics_painter_Painter__fallbackPanelView__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_GPUTextureView($thiz, shade, k, runtime, srcView));
      if ((view === null)) {
        var message$proxy3 = $p_Ltrivalibs_graphics_painter_Painter__missingBindingMessage__T__T($thiz, names[k]);
        throw new $c_sjs_js_JavaScriptException(Error(message$proxy3)).l;
      }
      if ((cache !== null)) {
        if ((pb !== null)) {
          cache.as[k] = pb.a9;
          cache.aR[k] = pb.a9.aZ;
        } else {
          cache.as[k] = null;
          cache.aR[k] = 0;
          cache.bI = view;
        }
      }
      var value = k;
      entries.push(({
        "binding": value,
        "resource": view
      }));
      k = ((1 + k) | 0);
    }
    var $x_1 = $thiz.e;
    var _2 = shade.aB;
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
    var _2 = b.cu;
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
  var key = (((((((((((((((shade.ek + "|") + $p_Ltrivalibs_graphics_painter_Painter__blendKeyStr__Ltrivalibs_graphics_painter_BlendState__T($thiz, blendState)) + "|") + formats.join(",")) + "|") + depthKey) + "|") + multisample) + "|") + topology) + "|") + cullMode) + "|") + frontFace) + stripKey);
  var cached = $thiz.cP[key];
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
    if ((shade.cS !== null)) {
      var _2 = shade.c0;
      var _2$1 = [shade.cS];
      var vertexDescriptor = ({
        "module": _2,
        "entryPoint": "vs_main",
        "buffers": _2$1
      });
    } else {
      var _2$2 = shade.c0;
      var vertexDescriptor = ({
        "module": _2$2,
        "entryPoint": "vs_main"
      });
    }
    var _2$3 = shade.el;
    var _2$4 = shade.c0;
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
    var p = $thiz.e.createRenderPipeline(desc);
    $thiz.cP[key] = p;
    return p;
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.eh)) {
    $thiz.eg = $thiz.hh("linear", "linear", "linear", "clamp-to-edge", (void 0), (void 0), 1);
    $thiz.eh = true;
  }
  return $thiz.eg;
}
function $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.eb)) {
    var $x_2 = $thiz.e;
    var _2 = [];
    var $x_1 = $x_2.createBindGroupLayout(({
      "entries": _2
    }));
    $thiz.ea = $x_1;
    $thiz.eb = true;
  }
  return $thiz.ea;
}
function $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroup__Ltrivalibs_graphics_painter_GPUBindGroup($thiz) {
  if ((!$thiz.ec)) {
    var $x_2 = $thiz.e;
    var _2 = $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
    var _2$1 = [];
    var $x_1 = $x_2.createBindGroup(({
      "layout": _2,
      "entries": _2$1
    }));
    $thiz.e9 = $x_1;
    $thiz.ec = true;
  }
  return $thiz.e9;
}
function $p_Ltrivalibs_graphics_painter_Painter__uniformlessLayouts__Ltrivalibs_graphics_painter_GPUBindGroupLayout__sjs_js_Array($thiz, panelBgl) {
  return ((panelBgl !== null) ? [$p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz), panelBgl] : []);
}
function $p_Ltrivalibs_graphics_painter_Painter__blitSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.e4)) {
    $thiz.e3 = $thiz.e.createSampler(({
      "magFilter": "nearest",
      "minFilter": "nearest"
    }));
    $thiz.e4 = true;
  }
  return $thiz.e3;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.dY)) {
    var $x_2 = $thiz.e;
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
    $thiz.dX = $x_1;
    $thiz.dY = true;
  }
  return $thiz.dX;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitModule__Ltrivalibs_graphics_painter_GPUShaderModule($thiz) {
  if ((!$thiz.e0)) {
    $thiz.dZ = $thiz.e.createShaderModule(({
      "code": "\nstruct VsOut {\n  @builtin(position) pos: vec4f,\n  @location(0) uv: vec2f,\n}\n\n@vertex\nfn vs_main(@builtin(vertex_index) vi: u32) -> VsOut {\n  let x = f32((vi << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(vi & 2u) * 2.0 - 1.0;\n  var out: VsOut;\n  out.pos = vec4f(x, y, 0.0, 1.0);\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  return out;\n}\n\n@group(0) @binding(0) var blit_texture: texture_2d<f32>;\n@group(0) @binding(1) var blit_sampler: sampler;\n\n@fragment\nfn fs_main(in: VsOut) -> @location(0) vec4f {\n  return textureSample(blit_texture, blit_sampler, in.uv);\n}\n"
    }));
    $thiz.e0 = true;
  }
  return $thiz.dZ;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitPipelineLayout__Ltrivalibs_graphics_painter_GPUPipelineLayout($thiz) {
  if ((!$thiz.e2)) {
    var $x_2 = $thiz.e;
    var _2 = [$p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz)];
    var $x_1 = $x_2.createPipelineLayout(({
      "bindGroupLayouts": _2
    }));
    $thiz.e1 = $x_1;
    $thiz.e2 = true;
  }
  return $thiz.e1;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, format) {
  var cached = $thiz.cM[format];
  if ((cached !== (void 0))) {
    return cached;
  } else {
    var $x_1 = $thiz.e;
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
    $thiz.cM[format] = p;
    return p;
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__sourceShade__Ltrivalibs_graphics_painter_Shade($thiz) {
  if ((!$thiz.ej)) {
    var id = $thiz.ah;
    $thiz.ah = ((1 + $thiz.ah) | 0);
    $thiz.ei = new $c_Ltrivalibs_graphics_painter_Shade(id, $p_Ltrivalibs_graphics_painter_Painter__blitModule__Ltrivalibs_graphics_painter_GPUShaderModule($thiz), null, null, null, $p_Ltrivalibs_graphics_painter_Painter__blitPipelineLayout__Ltrivalibs_graphics_painter_GPUPipelineLayout($thiz), false, ({}), ({}));
    $thiz.ej = true;
  }
  return $thiz.ei;
}
function $p_Ltrivalibs_graphics_painter_Painter__drawSource__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Panel__Z__sjs_js_Array__V($thiz, pass, panel, multisample, formats) {
  var group = panel.bY;
  if ((group === null)) {
    if (((panel.al === "rgba32float") && (!(!(!$thiz.e.features.has("float32-filterable")))))) {
      throw new $c_sjs_js_JavaScriptException(Error("Panel: drawing an rgba32float source needs the device feature 'float32-filterable'. Pass requiredFeatures = Arr(\"float32-filterable\") to Painter.init, use rgba16float, or keep the panel on the direct path (source size and format, no shapes or layers).")).l;
    }
    var $x_1 = $thiz.e;
    var _2 = $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
    var x$proxy13 = panel.b5;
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
    panel.bY = group;
  }
  pass.setPipeline($p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, $p_Ltrivalibs_graphics_painter_Painter__sourceShade__Ltrivalibs_graphics_painter_Shade($thiz), panel.bX, formats, panel.a7, multisample, "triangle-list", "none", "ccw", null, true));
  pass.setBindGroup(0, group);
  pass.draw(3);
}
function $p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.e6)) {
    var $x_2 = $thiz.e;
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
    $thiz.e5 = $x_1;
    $thiz.e6 = true;
  }
  return $thiz.e5;
}
function $p_Ltrivalibs_graphics_painter_Painter__depthResolvePipeline__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz) {
  if ((!$thiz.e8)) {
    var module = $thiz.e.createShaderModule(({
      "code": "\n@group(0) @binding(0) var ms_depth: texture_depth_multisampled_2d;\n\n@vertex\nfn vs_main(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4f {\n  let x = f32((vi << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(vi & 2u) * 2.0 - 1.0;\n  return vec4f(x, y, 0.0, 1.0);\n}\n\n@fragment\nfn fs_main(@builtin(position) pos: vec4f) -> @builtin(frag_depth) f32 {\n  return textureLoad(ms_depth, vec2i(pos.xy), 0);\n}\n"
    }));
    var $x_1 = $thiz.e;
    var _2 = [$p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz)];
    var pl = $x_1.createPipelineLayout(({
      "bindGroupLayouts": _2
    }));
    var $x_3 = $thiz.e;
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
    $thiz.e7 = $x_2;
    $thiz.e8 = true;
  }
  return $thiz.e7;
}
function $p_Ltrivalibs_graphics_painter_Painter__resolvePanelDepth__Ltrivalibs_graphics_painter_Panel__V($thiz, panel) {
  var encoder = $thiz.e.createCommandEncoder();
  var _2 = [];
  var _2$1 = panel.hf();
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
  var $x_1 = $thiz.e;
  var _2$3 = $p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
  var _2$4 = panel.f9();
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
  $thiz.w.submit([encoder.finish()]);
}
function $p_Ltrivalibs_graphics_painter_Painter__mipBlitSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.ef)) {
    $thiz.ee = $thiz.e.createSampler(({
      "magFilter": "linear",
      "minFilter": "linear"
    }));
    $thiz.ef = true;
  }
  return $thiz.ee;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Painter(device, surface, adapter, gpu) {
  this.e = null;
  this.ai = null;
  this.dW = null;
  this.ed = null;
  this.w = null;
  this.aX = null;
  this.ah = 0;
  this.bP = null;
  this.cO = 0;
  this.cN = 0;
  this.cP = null;
  this.cM = null;
  this.eg = null;
  this.eh = false;
  this.ea = null;
  this.eb = false;
  this.e9 = null;
  this.ec = false;
  this.e3 = null;
  this.e4 = false;
  this.dX = null;
  this.dY = false;
  this.dZ = null;
  this.e0 = false;
  this.e1 = null;
  this.e2 = false;
  this.ei = null;
  this.ej = false;
  this.e5 = null;
  this.e6 = false;
  this.e7 = null;
  this.e8 = false;
  this.ee = null;
  this.ef = false;
  this.e = device;
  this.ai = surface;
  this.dW = adapter;
  this.ed = gpu;
  this.w = device.queue;
  if ((adapter !== null)) {
    adapter.info;
  }
  this.aX = surface.cE;
  this.ah = 0;
  this.bP = [];
  this.cO = 0;
  this.cN = 0;
  this.cP = ({});
  this.cM = ({});
}
$p = $c_Ltrivalibs_graphics_painter_Painter.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Painter;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Painter() {
}
$h_Ltrivalibs_graphics_painter_Painter.prototype = $p;
$p.gE = (function() {
  this.ai.gb(this);
  this.ai.gY(((arg1$2, arg2$2) => {
    $p_Ltrivalibs_graphics_painter_Painter__fireResize__D__D__V(this, (arg1$2 | 0), (arg2$2 | 0));
  }));
});
$p.fE = (function() {
  return ((this.cO > 0) ? this.cO : this.ai.hF());
});
$p.fh = (function() {
  return ((this.cN > 0) ? this.cN : this.ai.gz());
});
$p.gX = (function(cb) {
  this.bP.push(cb);
  cb.f4(this.fE(), this.fh());
});
$p.hh = (function(magFilter, minFilter, mipmapFilter, addressMode, addressModeU, addressModeV, maxAnisotropy) {
  var $x_1 = this.e;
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
$p.gr = (function(geometry, vertices, geometries, verticesAll, topology, frontFace) {
  return new $c_Ltrivalibs_graphics_painter_Form(this).fv(geometry, vertices, geometries, verticesAll, topology, frontFace);
});
$p.hm = (function(form, shade, cullMode, blendState) {
  return new $c_Ltrivalibs_graphics_painter_Shape(this, form, shade).hk(cullMode, blendState);
});
$p.fk = (function(shade, blendState, mipSource, mipTarget) {
  return new $c_Ltrivalibs_graphics_painter_Layer(this, shade).hj(blendState, mipSource, mipTarget);
});
$p.dp = (function(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha) {
  return new $c_Ltrivalibs_graphics_painter_Panel(this).ds(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha);
});
$p.hn = (function(panel) {
  var encoder = this.e.createCommandEncoder();
  this.g6(encoder, panel, this.ai.gd(), this.aX);
  this.ai.h6(encoder);
});
$p.ft = (function(panel) {
  var msaa = panel.aj;
  var encoder = this.e.createCommandEncoder();
  var panelFormats = panel.aJ();
  var colorAttachments = [];
  var t = 0;
  while ((t < panel.hr())) {
    if ((panel.bQ !== null)) {
      var x$proxy4 = panel.bQ;
      if (msaa) {
        var _2 = panel.fo(t);
        var TextureViewBundle_this = panel.i[t];
        var _2$1 = TextureViewBundle_this.x[0];
        var value = x$proxy4.bF;
        var value$1 = x$proxy4.bG;
        var value$2 = x$proxy4.bH;
        var value$3 = x$proxy4.bE;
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
        var TextureViewBundle_this$2 = panel.i[t];
        var _2$3 = TextureViewBundle_this$2.x[0];
        var value$4 = x$proxy4.bF;
        var value$5 = x$proxy4.bG;
        var value$6 = x$proxy4.bH;
        var value$7 = x$proxy4.bE;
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
      var _2$5 = panel.fo(t);
      var TextureViewBundle_this$3 = panel.i[t];
      var _2$6 = TextureViewBundle_this$3.x[0];
      var attachment = ({
        "view": _2$5,
        "resolveTarget": _2$6,
        "loadOp": "load",
        "storeOp": "store"
      });
    } else {
      var TextureViewBundle_this$4 = panel.i[t];
      var _2$7 = TextureViewBundle_this$4.x[0];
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
  if (panel.a7) {
    var _2$8 = panel.f9();
    passDesc.depthStencilAttachment = ({
      "view": _2$8,
      "depthLoadOp": "clear",
      "depthStoreOp": "store",
      "depthClearValue": 1.0
    });
  }
  var shapePass = encoder.beginRenderPass(passDesc);
  if (panel.gk()) {
    $p_Ltrivalibs_graphics_painter_Painter__drawSource__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Panel__Z__sjs_js_Array__V(this, shapePass, panel, msaa, panelFormats);
  }
  var i = 0;
  while ((i < (panel.b4.length | 0))) {
    $p_Ltrivalibs_graphics_painter_Painter__renderShapeOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Shape__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_Panel__V(this, shapePass, panel.b4[i], panel.a7, msaa, panelFormats, panel);
    i = ((1 + i) | 0);
  }
  shapePass.end();
  this.w.submit([encoder.finish()]);
  if (panel.bR) {
    $p_Ltrivalibs_graphics_painter_Painter__resolvePanelDepth__Ltrivalibs_graphics_painter_Panel__V(this, panel);
  }
  var curEncoder = null;
  var curPass = null;
  var j = 0;
  while ((j < (panel.W.length | 0))) {
    var layer = panel.W[j];
    var needsPingPong = layer.h5(panel);
    if ((layer.aV >= 0)) {
      if ((curPass !== null)) {
        curPass.end();
        this.w.submit([curEncoder.finish()]);
        curPass = null;
      }
      var mipDstView = panel.i[0].x[layer.aV];
      var mipSrcView = ((layer.bN >= 0) ? panel.i[0].x[layer.bN] : panel.dx());
      var enc = this.e.createCommandEncoder();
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
      this.w.submit([enc.finish()]);
    } else if (needsPingPong) {
      if ((curPass !== null)) {
        curPass.end();
        this.w.submit([curEncoder.finish()]);
        curPass = null;
      }
      var enc$2 = this.e.createCommandEncoder();
      var _2$10 = panel.h4();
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
      $p_Ltrivalibs_graphics_painter_Painter__renderLayerOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Layer__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_Panel__V(this, ppPass, layer, false, false, panelFormats, panel.dx(), panel);
      ppPass.end();
      this.w.submit([enc$2.finish()]);
      panel.hp();
    } else {
      if ((curPass === null)) {
        curEncoder = this.e.createCommandEncoder();
        var $x_1 = curEncoder;
        var _2$13 = panel.dx();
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
    this.w.submit([curEncoder.finish()]);
  }
  var hasMipTargetLayers = false;
  var mi = 0;
  while ((mi < (panel.W.length | 0))) {
    if ((panel.W[mi].aV >= 0)) {
      hasMipTargetLayers = true;
    }
    mi = ((1 + mi) | 0);
  }
  if (((panel.bh() > 1) && (!hasMipTargetLayers))) {
    this.dj(panel);
  }
});
$p.g6 = (function(encoder, panel, dst, dstFormat) {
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
  var bundle = panel.i[0];
  var group = bundle.cX;
  if ((group === null)) {
    var $x_1 = this.e;
    var _2$3 = $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout(this);
    var _2$4 = bundle.x[0];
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
    bundle.cX = group;
  }
  pass.setPipeline($p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline(this, dstFormat));
  pass.setBindGroup(0, group);
  pass.draw(3);
  pass.end();
});
$p.dj = (function(panel) {
  var mipCount = panel.bh();
  if ((mipCount <= 1)) {
    return (void 0);
  }
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline(this, panel.aJ()[0]);
  var i = 1;
  while ((i < mipCount)) {
    var srcView = panel.i[0].x[((i - 1) | 0)];
    var dstView = panel.i[0].x[i];
    var encoder = this.e.createCommandEncoder();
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
    var $x_1 = this.e;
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
    this.w.submit([encoder.finish()]);
    i = ((1 + i) | 0);
  }
});
Object.defineProperty($p, "adapter", ({
  "get": (function() {
    return this.dW;
  }),
  "configurable": true
}));
Object.defineProperty($p, "gpu", ({
  "get": (function() {
    return this.ed;
  }),
  "configurable": true
}));
var $d_Ltrivalibs_graphics_painter_Painter = new $TypeData().i($c_Ltrivalibs_graphics_painter_Painter, "trivalibs.graphics.painter.Painter", ({
  bU: 1
}));
function $p_Ltrivalibs_graphics_painter_Painter$__createPainter__Ltrivalibs_graphics_painter_GPUDevice__Ltrivalibs_graphics_painter_Surface__Ltrivalibs_graphics_painter_GPUAdapter__Ltrivalibs_graphics_painter_GPU__Ltrivalibs_graphics_painter_Painter($thiz, device, surface, adapter, gpu) {
  var painter = new $c_Ltrivalibs_graphics_painter_Painter(device, surface, adapter, gpu);
  painter.gE();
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
$p.gD = (function(canvas) {
  var maybeGpu = $m_Ltrivalibs_graphics_painter_WebGPU$().ff();
  if ((maybeGpu === (void 0))) {
    return Promise.reject(Error("WebGPU is not supported"));
  } else {
    var surface = $m_Ltrivalibs_graphics_painter_CanvasSurface$().g2(canvas, maybeGpu.getPreferredCanvasFormat());
    var promise$proxy2 = $m_Ltrivalibs_graphics_painter_WebGPU$().hd(maybeGpu, (void 0), false, (void 0), false);
    var f$proxy16 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((adapter$2) => {
      var promise$proxy1 = $m_Ltrivalibs_graphics_painter_WebGPU$().he(adapter$2, (void 0), (void 0));
      var f$proxy15 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((device$2) => $p_Ltrivalibs_graphics_painter_Painter$__createPainter__Ltrivalibs_graphics_painter_GPUDevice__Ltrivalibs_graphics_painter_Surface__Ltrivalibs_graphics_painter_GPUAdapter__Ltrivalibs_graphics_painter_GPU__Ltrivalibs_graphics_painter_Painter(this, device$2, surface, adapter$2, maybeGpu)));
      return promise$proxy1.then($m_sjs_js_Any$().cf(f$proxy15));
    }));
    return promise$proxy2.then($m_sjs_js_Any$().cf(f$proxy16));
  }
});
$p.gC = (function(canvas, setup) {
  var promise$proxy3 = this.gD(canvas);
  return promise$proxy3.then($m_sjs_js_Any$().cf(setup));
});
var $d_Ltrivalibs_graphics_painter_Painter$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_Painter$, "trivalibs.graphics.painter.Painter$", ({
  bV: 1
}));
var $n_Ltrivalibs_graphics_painter_Painter$;
function $m_Ltrivalibs_graphics_painter_Painter$() {
  if ((!$n_Ltrivalibs_graphics_painter_Painter$)) {
    $n_Ltrivalibs_graphics_painter_Painter$ = new $c_Ltrivalibs_graphics_painter_Painter$();
  }
  return $n_Ltrivalibs_graphics_painter_Painter$;
}
function $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V($thiz) {
  $thiz.cp();
  if (($thiz.a8 !== null)) {
    $thiz.a8.destroy();
  }
  if (($thiz.b3 !== null)) {
    $thiz.b3.destroy();
  }
  var depthUsage = ($thiz.aw ? 20 : 16);
  var $x_1 = $thiz.t.e;
  var value = $thiz.av;
  var value$1 = $thiz.au;
  var _2 = ({
    "width": value,
    "height": value$1
  });
  var _2$1 = ($thiz.aj ? 4 : 1);
  var depthTex = $x_1.createTexture(({
    "size": _2,
    "format": "depth24plus",
    "usage": depthUsage,
    "sampleCount": _2$1
  }));
  $thiz.a8 = depthTex;
  $thiz.b0 = depthTex.createView();
  if (($thiz.aw && $thiz.aj)) {
    var $x_2 = $thiz.t.e;
    var value$2 = $thiz.av;
    var value$3 = $thiz.au;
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
    $thiz.b3 = resTex;
    $thiz.ay = resTex.createView();
    $thiz.bR = true;
  } else {
    $thiz.b3 = null;
    $thiz.ay = null;
    $thiz.bR = false;
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz) {
  var i = 0;
  while ((i < ($thiz.W.length | 0))) {
    if ($thiz.W[i].fl()) {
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
  return ((((((((((($thiz.F.length | 0) > 0) ? $thiz.F.join(",") : ($thiz.G ? $thiz.ak : "preferred")) + "|") + $thiz.aj) + "|") + $thiz.a7) + "|") + $thiz.ax) + "|") + $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz));
}
function $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz) {
  return ($thiz.G ? 23 : 20);
}
function $p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z($thiz, w, h) {
  return ((((w !== $thiz.av) || (h !== $thiz.au)) || $thiz.b2) || (($thiz.aY & $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz)) !== $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz)));
}
function $p_Ltrivalibs_graphics_painter_Panel__reallocate__I__I__V($thiz, w, h) {
  var d = 0;
  while ((d < ($thiz.C.length | 0))) {
    $thiz.C[d].destroy();
    d = ((1 + d) | 0);
  }
  d = 0;
  while ((d < ($thiz.b1.length | 0))) {
    $thiz.b1[d].destroy();
    d = ((1 + d) | 0);
  }
  if (((!$thiz.a7) && ($thiz.a8 !== null))) {
    $thiz.a8.destroy();
    $thiz.a8 = null;
    $thiz.b0 = null;
  }
  $thiz.av = w;
  $thiz.au = h;
  $thiz.aY = $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz);
  $thiz.b2 = false;
  var mipCount = $thiz.bh();
  var fmts = $thiz.aJ();
  var hasPong = $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz);
  $thiz.C = [];
  $thiz.i = [];
  $thiz.b1 = [];
  $thiz.bV = [];
  var i = 0;
  while ((i < (fmts.length | 0))) {
    var fmt = fmts[i];
    var $x_1 = $thiz.t.e;
    var _2 = ({
      "width": w,
      "height": h
    });
    var value = $thiz.aY;
    var tex = $x_1.createTexture(({
      "size": _2,
      "format": fmt,
      "usage": value,
      "mipLevelCount": mipCount
    }));
    $thiz.C.push(tex);
    $thiz.i.push($p_Ltrivalibs_graphics_painter_Panel__buildViews__Ltrivalibs_graphics_painter_GPUTexture__I__Ltrivalibs_graphics_painter_TextureViewBundle($thiz, tex, mipCount));
    if ($thiz.aj) {
      var $x_2 = $thiz.t.e;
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
      $thiz.b1.push(msaaTex);
      $thiz.bV.push(msaaTex.createView());
    }
    i = ((1 + i) | 0);
  }
  if (hasPong) {
    var $x_3 = $thiz.t.e;
    var _2$2 = ({
      "width": w,
      "height": h
    });
    var f$proxy6 = fmts[0];
    var value$1 = $thiz.aY;
    var pongTex = $x_3.createTexture(({
      "size": _2$2,
      "format": f$proxy6,
      "usage": value$1,
      "mipLevelCount": mipCount
    }));
    $thiz.C.push(pongTex);
    $thiz.i.push($p_Ltrivalibs_graphics_painter_Panel__buildViews__Ltrivalibs_graphics_painter_GPUTexture__I__Ltrivalibs_graphics_painter_TextureViewBundle($thiz, pongTex, mipCount));
  }
  if ($thiz.a7) {
    $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V($thiz);
  }
  $thiz.cp();
}
function $p_Ltrivalibs_graphics_painter_Panel__noteSource__sjs_js_Object__V($thiz, source) {
  $thiz.G = true;
  if ($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().fj(source)) {
    $m_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$().hA(source, "Panel.set(source)");
    $thiz.I = (source.width | 0);
    $thiz.H = (source.height | 0);
    $thiz.ak = source.format;
    $thiz.al = $thiz.ak;
  } else {
    $thiz.I = $p_Ltrivalibs_graphics_painter_sources$package$TextureSource$__size__sjs_js_Object__T__T__T__T__I($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$(), source, "videoWidth", "naturalWidth", "displayWidth", "width");
    $thiz.H = $p_Ltrivalibs_graphics_painter_sources$package$TextureSource$__size__sjs_js_Object__T__T__T__T__I($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$(), source, "videoHeight", "naturalHeight", "displayHeight", "height");
    if ((($thiz.I <= 0) || ($thiz.H <= 0))) {
      throw new $c_sjs_js_JavaScriptException(Error("Panel.set(source): the image has no size yet \u2014 an <img> still loading, or a <video> before its first frame")).l;
    }
    $thiz.ak = "rgba8unorm";
    $thiz.al = $thiz.aJ()[0];
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__uploadSource__sjs_js_Object__V($thiz, source) {
  if ($thiz.cc()) {
    $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
    $thiz.X = false;
    $thiz.di(0, 0);
    $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().fB($thiz.t.w, source, $thiz.C[0], $thiz.I, $thiz.H, $thiz.bS, $thiz.bW);
    $thiz.X = true;
    if (($thiz.bh() > 1)) {
      $thiz.t.dj($thiz);
    }
  } else {
    $thiz.X = false;
    var current = $thiz.P;
    if (((((current === null) || ((current.width | 0) !== $thiz.I)) || ((current.height | 0) !== $thiz.H)) || (current.format !== $thiz.al))) {
      $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
      var $x_1 = $thiz.t.e;
      var value = $thiz.I;
      var value$1 = $thiz.H;
      var _2 = ({
        "width": value,
        "height": value$1
      });
      var f$proxy9 = $thiz.al;
      var tex = $x_1.createTexture(({
        "size": _2,
        "format": f$proxy9,
        "usage": 23
      }));
      $thiz.P = tex;
      $thiz.b5 = tex.createView();
    }
    $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().fB($thiz.t.w, source, $thiz.P, $thiz.I, $thiz.H, $thiz.bS, $thiz.bW);
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__releaseSource__V($thiz) {
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.X = false;
}
function $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz) {
  if (($thiz.P !== null)) {
    $thiz.P.destroy();
  }
  $thiz.P = null;
  $thiz.b5 = null;
  $thiz.bY = null;
}
function $p_Ltrivalibs_graphics_painter_Panel__adoptSlot0AsSource__V($thiz) {
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.P = $thiz.C.shift();
  var TextureViewBundle_this = $thiz.i.shift();
  $thiz.b5 = TextureViewBundle_this.x[0];
  $thiz.X = false;
  $thiz.b2 = true;
  $thiz.cp();
}
function $p_Ltrivalibs_graphics_painter_Panel__restoreSourceToSlot0__V($thiz) {
  var encoder = $thiz.t.e.createCommandEncoder();
  var x$proxy11 = $thiz.P;
  var _2 = $thiz.C[0];
  var value = $thiz.I;
  var value$1 = $thiz.H;
  encoder.copyTextureToTexture(({
    "texture": x$proxy11
  }), ({
    "texture": _2
  }), ({
    "width": value,
    "height": value$1
  }));
  $thiz.t.w.submit([encoder.finish()]);
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.X = true;
  if (($thiz.bh() > 1)) {
    $thiz.t.dj($thiz);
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
  this.t = null;
  this.aA = 0;
  this.az = 0;
  this.bQ = null;
  this.a7 = false;
  this.aj = false;
  this.ax = 0;
  this.F = null;
  this.b4 = null;
  this.W = null;
  this.bX = null;
  this.bT = false;
  this.bS = false;
  this.bW = false;
  this.cQ = null;
  this.aZ = 0;
  this.C = null;
  this.i = null;
  this.a8 = null;
  this.b0 = null;
  this.aw = false;
  this.b3 = null;
  this.ay = null;
  this.bR = false;
  this.b1 = null;
  this.bV = null;
  this.av = 0;
  this.au = 0;
  this.aY = 0;
  this.b2 = false;
  this.bU = false;
  this.G = false;
  this.I = 0;
  this.H = 0;
  this.ak = null;
  this.al = null;
  this.X = false;
  this.P = null;
  this.b5 = null;
  this.bY = null;
  this.t = painter;
  this.aA = 0;
  this.az = 0;
  this.bQ = null;
  this.a7 = false;
  this.aj = false;
  this.ax = 1;
  this.F = [];
  this.b4 = [];
  this.W = [];
  this.bX = null;
  this.bT = false;
  this.bS = false;
  this.bW = false;
  this.cQ = ({});
  this.aZ = 0;
  this.C = [];
  this.i = [];
  this.a8 = null;
  this.b0 = null;
  this.aw = false;
  this.b3 = null;
  this.ay = null;
  this.bR = false;
  this.b1 = [];
  this.bV = [];
  this.av = 0;
  this.au = 0;
  this.aY = 0;
  this.b2 = false;
  this.bU = false;
  this.G = false;
  this.I = 0;
  this.H = 0;
  this.ak = "rgba8unorm";
  this.al = "rgba8unorm";
  this.X = false;
  this.P = null;
  this.b5 = null;
  this.bY = null;
}
$p = $c_Ltrivalibs_graphics_painter_Panel.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Panel;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Panel() {
}
$h_Ltrivalibs_graphics_painter_Panel.prototype = $p;
$p.bh = (function() {
  if ((this.ax === 0)) {
    var p$proxy1 = this.av;
    var other$proxy1 = this.au;
    var maxDim = ((p$proxy1 > other$proxy1) ? p$proxy1 : other$proxy1);
    if ((maxDim <= 0)) {
      return 1;
    } else {
      var p$proxy2 = maxDim;
      return ((1 + $doubleToInt(((+Math.log(p$proxy2)) / (+Math.log(2.0))))) | 0);
    }
  } else {
    return this.ax;
  }
});
$p.aJ = (function() {
  return (((this.F.length | 0) > 0) ? this.F : (this.G ? [this.ak] : [this.t.aX]));
});
$p.du = (function() {
  return ((((this.G && ((this.b4.length | 0) === 0)) && ((this.W.length | 0) === 0)) && (this.bX === null)) && (!this.bT));
});
$p.cc = (function() {
  return ((((this.du() && ((this.aA === 0) || (this.aA === this.I))) && ((this.az === 0) || (this.az === this.H))) && ((this.F.length | 0) <= 1)) && (this.aJ()[0] === this.al));
});
$p.gk = (function() {
  return (this.G && (!this.cc()));
});
$p.hr = (function() {
  return (this.aJ().length | 0);
});
$p.dx = (function() {
  var TextureViewBundle_this = this.i[0];
  return TextureViewBundle_this.x[0];
});
$p.h4 = (function() {
  var TextureViewBundle_this = this.i[1];
  return TextureViewBundle_this.x[0];
});
$p.f9 = (function() {
  return this.b0;
});
$p.hf = (function() {
  return this.ay;
});
$p.fo = (function(index) {
  return this.bV[index];
});
$p.hp = (function() {
  var t = this.C[0];
  this.C[0] = this.C[1];
  this.C[1] = t;
  var sv = this.i[0];
  this.i[0] = this.i[1];
  this.i[1] = sv;
  this.cp();
});
$p.cp = (function() {
  this.aZ = ((1 + this.aZ) | 0);
});
$p.gf = (function() {
  if ((this.bU && (!this.aw))) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel: a frozen panel keeps its depth only if it was sampled before freeze(). Bind binding(depth = true) before freezing.")).l;
  }
  if (((!this.aw) && (this.a8 !== null))) {
    this.aw = true;
    $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V(this);
  }
  return ((this.ay !== null) ? this.ay : this.b0);
});
$p.ds = (function(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha) {
  if (this.bU) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel.set: the panel is frozen")).l;
  }
  var allocationBefore = $p_Ltrivalibs_graphics_painter_Panel__allocationKey__T(this);
  if ((width !== (void 0))) {
    var v = (width | 0);
    this.aA = v;
  }
  if ((height !== (void 0))) {
    var v$1 = (height | 0);
    this.az = v$1;
  }
  if ((clearColor !== (void 0))) {
    this.bQ = ((clearColor === null) ? null : new $c_Ltrivalibs_graphics_math_cpu_Vec4(clearColor.bF, clearColor.bG, clearColor.bH, clearColor.bE));
  }
  if ((depthTest !== (void 0))) {
    var v$2 = (!(!depthTest));
    this.a7 = v$2;
  }
  if ((multisample !== (void 0))) {
    var v$3 = (!(!multisample));
    this.aj = v$3;
  }
  if ((mips !== (void 0))) {
    if ((!(!mips))) {
      this.ax = 0;
    }
  }
  if ((mipLevels !== (void 0))) {
    var v$5 = (mipLevels | 0);
    if ((v$5 > 0)) {
      this.ax = v$5;
    }
  }
  var x$1 = ((formats === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy1$1__O__O(this, format) : formats);
  if ((x$1 !== (void 0))) {
    this.F = x$1;
  }
  var x$2 = ((shapes === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy2$1__O__O(this, shape) : shapes);
  if ((x$2 !== (void 0))) {
    this.b4 = x$2;
  }
  var x$3 = ((layers === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy3$1__O__O(this, layer) : layers);
  if ((x$3 !== (void 0))) {
    this.W = x$3;
  }
  if ((sourceBlend !== (void 0))) {
    this.bX = sourceBlend;
  }
  if ((followSurface !== (void 0))) {
    var v$6 = (!(!followSurface));
    this.bT = v$6;
  }
  if ((flipY !== (void 0))) {
    var v$7 = (!(!flipY));
    this.bS = v$7;
  }
  if ((premultipliedAlpha !== (void 0))) {
    var v$8 = (!(!premultipliedAlpha));
    this.bW = v$8;
  }
  if ((source !== (void 0))) {
    if ((source === null)) {
      if ((this.G && ((this.F.length | 0) === 0))) {
        this.F = [this.ak];
      }
      this.G = false;
    } else {
      $p_Ltrivalibs_graphics_painter_Panel__noteSource__sjs_js_Object__V(this, source);
    }
  }
  if ((((this.F.length | 0) > 1) && $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z(this))) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel: MRT (multiple formats) cannot host auto-pong layers. Chain a single-format panel for post-processing instead.")).l;
  }
  if ((((this.F.length | 0) > 1) && this.G)) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel: MRT (multiple formats) cannot have a source. Bind the source panel as a texture of the MRT shapes instead.")).l;
  }
  if (($p_Ltrivalibs_graphics_painter_Panel__allocationKey__T(this) !== allocationBefore)) {
    this.b2 = true;
  }
  if ((source !== (void 0))) {
    if ((source === null)) {
      $p_Ltrivalibs_graphics_painter_Panel__releaseSource__V(this);
    } else {
      $p_Ltrivalibs_graphics_painter_Panel__uploadSource__sjs_js_Object__V(this, source);
    }
  }
  if (this.du()) {
    this.di(0, 0);
    if ((!this.cc())) {
      this.t.ft(this);
    }
  }
  return this;
});
$p.di = (function(surfaceW, surfaceH) {
  var useSource = (this.G && (!this.bT));
  var w = ((this.aA > 0) ? this.aA : (useSource ? this.I : surfaceW));
  var h = ((this.az > 0) ? this.az : (useSource ? this.H : surfaceH));
  var direct = this.cc();
  if ((this.X && ((!direct) || $p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z(this, w, h)))) {
    $p_Ltrivalibs_graphics_painter_Panel__adoptSlot0AsSource__V(this);
  }
  if ($p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z(this, w, h)) {
    $p_Ltrivalibs_graphics_painter_Panel__reallocate__I__I__V(this, w, h);
  }
  if (((direct && (!this.X)) && (this.P !== null))) {
    $p_Ltrivalibs_graphics_painter_Panel__restoreSourceToSlot0__V(this);
  }
});
var $d_Ltrivalibs_graphics_painter_Panel = new $TypeData().i($c_Ltrivalibs_graphics_painter_Panel, "trivalibs.graphics.painter.Panel", ({
  bW: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_PanelBinding(panel, index, mipLevel, depth) {
  this.a9 = null;
  this.b6 = 0;
  this.b7 = 0;
  this.bZ = false;
  this.a9 = panel;
  this.b6 = index;
  this.b7 = mipLevel;
  this.bZ = depth;
}
$p = $c_Ltrivalibs_graphics_painter_PanelBinding.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_PanelBinding;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_PanelBinding() {
}
$h_Ltrivalibs_graphics_painter_PanelBinding.prototype = $p;
function $isArrayOf_Ltrivalibs_graphics_painter_PanelBinding(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.W)));
}
var $d_Ltrivalibs_graphics_painter_PanelBinding = new $TypeData().i($c_Ltrivalibs_graphics_painter_PanelBinding, "trivalibs.graphics.painter.PanelBinding", ({
  W: 1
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
  this.ek = 0;
  this.c0 = null;
  this.cS = null;
  this.cR = null;
  this.aB = null;
  this.el = null;
  this.c1 = null;
  this.b8 = null;
  this.ek = id;
  this.c0 = shaderModule;
  this.cS = vertexBufferLayout;
  this.cR = valueBindGroupLayout;
  this.aB = panelBindGroupLayout;
  this.el = pipelineLayout;
  this.c1 = $p_Ltrivalibs_graphics_painter_Shade__slotNames__sjs_js_Dictionary__sjs_js_Array(this, uniformIndices);
  this.b8 = $p_Ltrivalibs_graphics_painter_Shade__slotNames__sjs_js_Dictionary__sjs_js_Array(this, panelIndices);
}
$p = $c_Ltrivalibs_graphics_painter_Shade.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Shade;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Shade() {
}
$h_Ltrivalibs_graphics_painter_Shade.prototype = $p;
var $d_Ltrivalibs_graphics_painter_Shade = new $TypeData().i($c_Ltrivalibs_graphics_painter_Shade, "trivalibs.graphics.painter.Shade", ({
  bX: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_TextureViewBundle(perMip, sampling) {
  this.x = null;
  this.cY = null;
  this.cX = null;
  this.x = perMip;
  this.cY = sampling;
  this.cX = null;
}
$p = $c_Ltrivalibs_graphics_painter_TextureViewBundle.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_TextureViewBundle;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_TextureViewBundle() {
}
$h_Ltrivalibs_graphics_painter_TextureViewBundle.prototype = $p;
var $d_Ltrivalibs_graphics_painter_TextureViewBundle = new $TypeData().i($c_Ltrivalibs_graphics_painter_TextureViewBundle, "trivalibs.graphics.painter.TextureViewBundle", ({
  c0: 1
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
$p.ff = (function() {
  return (((typeof navigator) === "undefined") ? (void 0) : navigator.gpu);
});
$p.gt = (function(canvas) {
  return canvas.getContext("webgpu");
});
$p.hd = (function(gpu, powerPreference, forceFallbackAdapter, requireAdapter, logAdapter) {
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
      throw new $c_sjs_js_JavaScriptException(Error("Failed to get WebGPU adapter")).l;
    } else {
      return value$2;
    }
  }));
  var f$proxy1 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((adapter$2) => {
    if (logAdapter) {
      var s = ("WebGPU adapter: " + this.fa(adapter$2.info));
      console.log(s);
    }
    if ((requireAdapter !== (void 0))) {
      if ((!(!(!requireAdapter(adapter$2.info))))) {
        var message$proxy1 = ("WebGPU adapter rejected by requireAdapter: " + this.fa(adapter$2.info));
        throw new $c_sjs_js_JavaScriptException(Error(message$proxy1)).l;
      }
    }
    return adapter$2;
  }));
  return promise$proxy2.then($m_sjs_js_Any$().cf(f$proxy1));
});
$p.he = (function(adapter, requiredFeatures, requiredLimits) {
  var descriptor = ({});
  if ((requiredFeatures !== (void 0))) {
    descriptor.requiredFeatures = requiredFeatures;
  }
  if ((requiredLimits !== (void 0))) {
    descriptor.requiredLimits = requiredLimits;
  }
  return adapter.requestDevice(descriptor);
});
$p.fa = (function(info) {
  return ((info === (void 0)) ? "(no adapter info)" : ((((((info.vendor + " / ") + info.architecture) + " / ") + info.device) + " / ") + info.description));
});
var $d_Ltrivalibs_graphics_painter_WebGPU$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_WebGPU$, "trivalibs.graphics.painter.WebGPU$", ({
  c1: 1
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
$p.gI = (function(data) {
  return (data.length | 0);
});
$p.gN = (function(format, data) {
  return ((format === "rgba8unorm") ? (!(!(data instanceof Uint8Array))) : ((format === "rgba32float") ? (!(!(data instanceof Float32Array))) : (((typeof Float16Array) !== "undefined") && (!(!(data instanceof Float16Array))))));
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelData$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelData$, "trivalibs.graphics.painter.pixels$package$PixelData$", ({
  c2: 1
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
  this.fW = null;
  this.fU = null;
  this.fV = null;
  this.fW = "rgba8unorm";
  this.fU = "rgba16float";
  this.fV = "rgba32float";
}
$p = $c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$() {
}
$h_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$.prototype = $p;
$p.f6 = (function(f) {
  return ((f === "rgba8unorm") ? 4 : ((f === "rgba16float") ? 8 : ((f === "rgba32float") ? 16 : 0)));
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$, "trivalibs.graphics.painter.pixels$package$PixelFormat$", ({
  c3: 1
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
$p.hA = (function(target, where) {
  var width = (target.width | 0);
  var height = (target.height | 0);
  var format = target.format;
  if (($m_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$().f6(format) === 0)) {
    var message$proxy3 = (((where + ": unsupported pixel target format '") + format) + "'; use rgba8unorm, rgba16float or rgba32float");
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy3)).l;
  }
  if ((!((width > 0) && (height > 0)))) {
    var message$proxy4 = ((((where + ": invalid pixel target size ") + width) + "\u00d7") + height);
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy4)).l;
  }
  if ((!(!("frames" in target)))) {
    var arg = target.frames;
    if ((!(!(!Array.isArray(arg))))) {
      var message$proxy5 = (where + ": PixelFrames.frames must be an array");
      throw new $c_sjs_js_JavaScriptException(Error(message$proxy5)).l;
    }
  } else {
    var data = target.data;
    if (((data === (void 0)) || (!$m_Ltrivalibs_graphics_painter_pixels$package$PixelData$().gN(format, data)))) {
      var message$proxy6 = (((where + ": PixelImage.data must be the array type of '") + format) + "' (Uint8Array / Float16Array / Float32Array)");
      throw new $c_sjs_js_JavaScriptException(Error(message$proxy6)).l;
    }
    var length = $m_Ltrivalibs_graphics_painter_pixels$package$PixelData$().gI(data);
    if ((length !== (Math.imul(width, height) << 2))) {
      var message$proxy7 = ((((where + ": PixelImage.data length ") + length) + " is not width \u00b7 height \u00b7 4 = ") + (Math.imul(width, height) << 2));
      throw new $c_sjs_js_JavaScriptException(Error(message$proxy7)).l;
    }
  }
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$, "trivalibs.graphics.painter.pixels$package$PixelTarget$", ({
  c4: 1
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
$p.fj = (function(source) {
  return ((!(!("data" in source))) && (!(!("format" in source))));
});
$p.fB = (function(queue, source, texture, width, height, flipY, premultipliedAlpha) {
  if (this.fj(source)) {
    var data = source.data;
    var $x_1 = data.buffer;
    var value = (data.byteOffset | 0);
    var value$1 = Math.imul(width, $m_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$().f6(source.format));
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
  c5: 1
}));
var $n_Ltrivalibs_graphics_painter_sources$package$TextureSource$;
function $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$() {
  if ((!$n_Ltrivalibs_graphics_painter_sources$package$TextureSource$)) {
    $n_Ltrivalibs_graphics_painter_sources$package$TextureSource$ = new $c_Ltrivalibs_graphics_painter_sources$package$TextureSource$();
  }
  return $n_Ltrivalibs_graphics_painter_sources$package$TextureSource$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaBuiltins() {
  this.aC = null;
  this.c2 = null;
  this.aC = [];
  this.c2 = [];
}
$p = $c_Ltrivalibs_graphics_shader_SchemaBuiltins.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaBuiltins;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaBuiltins() {
}
$h_Ltrivalibs_graphics_shader_SchemaBuiltins.prototype = $p;
$p.bd = (function(name, tpe) {
  this.aC.push(name);
  this.c2.push(tpe);
  return this;
});
var $d_Ltrivalibs_graphics_shader_SchemaBuiltins = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaBuiltins, "trivalibs.graphics.shader.SchemaBuiltins", ({
  c6: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaFields() {
  this.r = null;
  this.aa = null;
  this.ba = null;
  this.r = [];
  this.aa = [];
  this.ba = [];
}
$p = $c_Ltrivalibs_graphics_shader_SchemaFields.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaFields;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaFields() {
}
$h_Ltrivalibs_graphics_shader_SchemaFields.prototype = $p;
$p.s = (function(name, tpe, vis) {
  this.r.push(name);
  this.aa.push(tpe);
  this.ba.push(vis);
  return this;
});
var $d_Ltrivalibs_graphics_shader_SchemaFields = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaFields, "trivalibs.graphics.shader.SchemaFields", ({
  c7: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaFields$() {
  this.es = null;
  this.et = null;
  this.eq = null;
  this.d1 = null;
  this.er = null;
  this.c3 = null;
  this.d0 = null;
  this.cZ = null;
  $n_Ltrivalibs_graphics_shader_SchemaFields$ = this;
  this.es = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().bd("vertexIndex", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$()).bd("instanceIndex", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$());
  this.et = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().bd("position", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$());
  this.eq = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().bd("frontFacing", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$());
  this.d1 = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().bd("vertex_index", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$());
  this.er = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins();
  this.c3 = new $c_Ltrivalibs_graphics_shader_SchemaFields().s("color", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 0);
  this.d0 = new $c_Ltrivalibs_graphics_shader_SchemaFields().s("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
  this.cZ = new $c_Ltrivalibs_graphics_shader_SchemaFields();
}
$p = $c_Ltrivalibs_graphics_shader_SchemaFields$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaFields$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaFields$() {
}
$h_Ltrivalibs_graphics_shader_SchemaFields$.prototype = $p;
var $d_Ltrivalibs_graphics_shader_SchemaFields$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaFields$, "trivalibs.graphics.shader.SchemaFields$", ({
  c8: 1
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
  this.am = null;
  this.am = target;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_AssignTarget.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_AssignTarget;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_AssignTarget() {
}
$h_Ltrivalibs_graphics_shader_dsl_AssignTarget.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_AssignTarget = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_AssignTarget, "trivalibs.graphics.shader.dsl.AssignTarget", ({
  cd: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_FnRegistry() {
  this.d2 = null;
  this.aD = null;
  this.d2 = ({});
  this.aD = [];
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FnRegistry() {
}
$h_Ltrivalibs_graphics_shader_dsl_FnRegistry.prototype = $p;
$p.fC = (function(d) {
  if ((!(!(!(!(!this.d2.hasOwnProperty(d.u))))))) {
    this.d2[d.u] = true;
    var array = d.aF;
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      this.fC(array[i]);
      i = ((1 + i) | 0);
    }
    this.aD.push(d);
  }
});
var $d_Ltrivalibs_graphics_shader_dsl_FnRegistry = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FnRegistry, "trivalibs.graphics.shader.dsl.FnRegistry", ({
  ce: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$() {
  this.y = null;
  this.y = null;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FnRegistry$() {
}
$h_Ltrivalibs_graphics_shader_dsl_FnRegistry$.prototype = $p;
$p.dy = (function(d) {
  var r = this.y;
  if ((r !== null)) {
    r.fC(d);
  }
});
var $d_Ltrivalibs_graphics_shader_dsl_FnRegistry$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FnRegistry$, "trivalibs.graphics.shader.dsl.FnRegistry$", ({
  cf: 1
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
  this.aE = null;
  this.c5 = null;
  this.bb = null;
  this.fX = null;
  this.c4 = null;
  this.aE = in$1;
  this.c5 = out;
  this.bb = bindings;
  this.fX = textures;
  this.c4 = ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "in.position"));
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FragmentCtx() {
}
$h_Ltrivalibs_graphics_shader_dsl_FragmentCtx.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_FragmentCtx = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FragmentCtx, "trivalibs.graphics.shader.dsl.FragmentCtx", ({
  cg: 1
}));
function $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, data) {
  if ((!(!(!(!(!$thiz.d3.hasOwnProperty(data.u))))))) {
    var dict = $thiz.d3;
    var key = data.u;
    dict[key] = true;
    var array = data.aF;
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, array[i]);
      i = ((1 + i) | 0);
    }
    $thiz.d4.push(data.c8);
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_LayerProgram() {
  this.bc = null;
  this.d4 = null;
  this.d3 = null;
  this.bc = "";
  this.d4 = [];
  this.d3 = ({});
}
$p = $c_Ltrivalibs_graphics_shader_dsl_LayerProgram.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_LayerProgram;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_LayerProgram() {
}
$h_Ltrivalibs_graphics_shader_dsl_LayerProgram.prototype = $p;
$p.cg = (function() {
  return this.d4.join("\n\n");
});
var $d_Ltrivalibs_graphics_shader_dsl_LayerProgram = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_LayerProgram, "trivalibs.graphics.shader.dsl.LayerProgram", ({
  ch: 1
}));
function $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, data) {
  if ((!(!(!(!(!$thiz.d5.hasOwnProperty(data.u))))))) {
    var dict = $thiz.d5;
    var key = data.u;
    dict[key] = true;
    var array = data.aF;
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, array[i]);
      i = ((1 + i) | 0);
    }
    $thiz.d6.push(data.c8);
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_Program() {
  this.d8 = null;
  this.d7 = null;
  this.d6 = null;
  this.d5 = null;
  this.d8 = "";
  this.d7 = "";
  this.d6 = [];
  this.d5 = ({});
}
$p = $c_Ltrivalibs_graphics_shader_dsl_Program.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_Program;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_Program() {
}
$h_Ltrivalibs_graphics_shader_dsl_Program.prototype = $p;
$p.cg = (function() {
  return this.d6.join("\n\n");
});
var $d_Ltrivalibs_graphics_shader_dsl_Program = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_Program, "trivalibs.graphics.shader.dsl.Program", ({
  ci: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(in$1, out, bindings, textures) {
  this.c6 = null;
  this.c7 = null;
  this.eu = null;
  this.c6 = in$1;
  this.c7 = out;
  this.eu = bindings;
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
  cm: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_WgslFnData(name, src, deps) {
  this.u = null;
  this.c8 = null;
  this.aF = null;
  this.u = name;
  this.c8 = src;
  this.aF = deps;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_WgslFnData.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_WgslFnData;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_WgslFnData() {
}
$h_Ltrivalibs_graphics_shader_dsl_WgslFnData.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_WgslFnData = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_WgslFnData, "trivalibs.graphics.shader.dsl.WgslFnData", ({
  co: 1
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
  cp: 1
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
$p.ao = (function(fn, ds) {
  var seen = ({});
  var merged = [];
  var i = 0;
  while ((i < (fn.aF.length | 0))) {
    var d = fn.aF[i];
    if ((!(!(!(!(!seen.hasOwnProperty(d.u))))))) {
      seen[d.u] = true;
      merged.push(d);
    }
    i = ((1 + i) | 0);
  }
  ds.fd(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((d$3) => {
    if ((!(!(!(!(!seen.hasOwnProperty(d$3.u))))))) {
      seen[d$3.u] = true;
      merged.push(d$3);
    }
  })));
  return new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData(fn.u, fn.c8, merged);
});
$p.dg = (function(fn, a1) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().dy(fn);
  return (((fn.u + "(") + a1) + ")");
});
$p.g9 = (function(fn, a1, a2, a3, a4) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().dy(fn);
  return (((((((((fn.u + "(") + a1) + ", ") + a2) + ", ") + a3) + ", ") + a4) + ")");
});
$p.g8 = (function(fn, a1, a2, a3, a4, a5) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().dy(fn);
  return (((((((((((fn.u + "(") + a1) + ", ") + a2) + ", ") + a3) + ", ") + a4) + ", ") + a5) + ")");
});
var $d_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$, "trivalibs.graphics.shader.dsl.fn$package$WgslFn$", ({
  cq: 1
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
$p.gc = (function(device, bindGroupLayouts) {
  return device.createPipelineLayout(({
    "bindGroupLayouts": bindGroupLayouts
  }));
});
var $d_Ltrivalibs_graphics_shader_layouts$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_layouts$, "trivalibs.graphics.shader.layouts$", ({
  cr: 1
}));
var $n_Ltrivalibs_graphics_shader_layouts$;
function $m_Ltrivalibs_graphics_shader_layouts$() {
  if ((!$n_Ltrivalibs_graphics_shader_layouts$)) {
    $n_Ltrivalibs_graphics_shader_layouts$ = new $c_Ltrivalibs_graphics_shader_layouts$();
  }
  return $n_Ltrivalibs_graphics_shader_layouts$;
}
function $p_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$__fromHsv__T__T($thiz, ramp) {
  return (ramp + "\n    return c.z * mix(vec3<f32>(1.0), rgb, c.y);");
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$() {
  this.eA = null;
  this.eB = false;
  this.ez = null;
  this.ex = null;
  this.ey = false;
  this.ez = "  let h = fract(c.x + vec3<f32>(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0;\n    let t = clamp(abs(h - 3.0) - 1.0, vec3<f32>(0.0), vec3<f32>(1.0));\n    let rgb = t;";
}
$p = $c_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$.prototype = $p;
$p.hg = (function() {
  if ((!this.eB)) {
    this.eA = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("color_rgb2hsv", "fn color_rgb2hsv(c: vec3<f32>) -> vec3<f32> {\n  let k = vec4<f32>(0.0, -1.0/3.0, 2.0/3.0, -1.0);\n    let p = mix(vec4<f32>(c.z, c.y, k.w, k.z), vec4<f32>(c.y, c.z, k.x, k.y), step(c.z, c.y));\n    let q = mix(vec4<f32>(p.x, p.y, p.w, c.x), vec4<f32>(c.x, p.y, p.z, p.x), step(p.x, c.x));\n    let d = q.x - min(q.w, q.y);\n    let e = 1.0e-10;\n    return vec3<f32>(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.eB = true;
  }
  return this.eA;
});
$p.gA = (function() {
  if ((!this.ey)) {
    this.ex = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("color_hsv2rgb", (("fn color_hsv2rgb(c: vec3<f32>) -> vec3<f32> {\n" + $p_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$__fromHsv__T__T(this, this.ez)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.ey = true;
  }
  return this.ex;
});
var $d_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$, "trivalibs.graphics.shader.lib.color.Color$wgsl$", ({
  cs: 1
}));
var $n_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$;
function $m_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$() {
  if ((!$n_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$)) {
    $n_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$ = new $c_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$();
  }
  return $n_Ltrivalibs_graphics_shader_lib_color_Color$wgsl$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$() {
  this.eC = null;
  this.eD = false;
  this.eE = null;
  this.eF = false;
  this.eG = null;
  this.eH = false;
  this.eI = null;
  this.eJ = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$() {
}
$h_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$.prototype = $p;
$p.fn = (function() {
  if ((!this.eD)) {
    this.eC = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_mod289_2", "fn noise_mod289_2(x: vec2<f32>) -> vec2<f32> {\n  return x - floor(x * (1.0 / 289.0)) * 289.0;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.eD = true;
  }
  return this.eC;
});
$p.gR = (function() {
  if ((!this.eF)) {
    this.eE = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_mod289_3", "fn noise_mod289_3(x: vec3<f32>) -> vec3<f32> {\n  return x - floor(x * (1.0 / 289.0)) * 289.0;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.eF = true;
  }
  return this.eE;
});
$p.fr = (function() {
  if ((!this.eH)) {
    this.eG = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().ao(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_permute_3", "fn noise_permute_3(x: vec3<f32>) -> vec3<f32> {\n  return noise_mod289_3(((x * 34.0) + 10.0) * x);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([this.gR()]));
    this.eH = true;
  }
  return this.eG;
});
$p.hi = (function() {
  if ((!this.eJ)) {
    this.eI = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().ao(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_seed_offsets", "fn noise_seed_offsets(seed: f32) -> vec2<f32> {\n  let h = hash1i(bitcast<u32>(seed));\n  return vec2<f32>(f32(h % 289u), f32((h / 289u) % 289u));\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([$m_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$().gv()]));
    this.eJ = true;
  }
  return this.eI;
});
var $d_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$, "trivalibs.graphics.shader.lib.noise.NoiseCommon$", ({
  ct: 1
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
    var fn$proxy7 = $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$().gm();
    var a2$proxy4 = $m_Ltrivalibs_graphics_lib_args$package$().fz(octaves);
    var s$proxy7 = WgslFn$_this.g9(fn$proxy7, pos, a2$proxy4, lacunarity, gain);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy7);
  } else {
    var WgslFn$_this$2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy8 = $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$().gn();
    var a2$proxy5 = $m_Ltrivalibs_graphics_lib_args$package$().fz(octaves);
    var s$proxy8 = WgslFn$_this$2.g8(fn$proxy8, pos, a2$proxy5, lacunarity, gain, seed);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy8);
  }
});
var $d_Ltrivalibs_graphics_shader_lib_noise_Simplex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_Simplex$, "trivalibs.graphics.shader.lib.noise.Simplex$", ({
  cu: 1
}));
var $n_Ltrivalibs_graphics_shader_lib_noise_Simplex$;
function $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$() {
  if ((!$n_Ltrivalibs_graphics_shader_lib_noise_Simplex$)) {
    $n_Ltrivalibs_graphics_shader_lib_noise_Simplex$ = new $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$();
  }
  return $n_Ltrivalibs_graphics_shader_lib_noise_Simplex$;
}
function $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__body2__Z__T($thiz, seeded) {
  return (("  let C = vec4<f32>(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);\n  var i = floor(v + dot(v, C.yy));\n  let x0 = v - i + dot(i, C.xx);\n  let i1 = select(vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), x0.x > x0.y);\n  var x12 = x0.xyxy + C.xxzz;\n  x12 = vec4<f32>(x12.xy - i1, x12.zw);\n  i = noise_mod289_2(i);\n  var p = noise_permute_3(noise_permute_3(i.y + vec3<f32>(0.0, i1.y, 1.0)) + i.x + vec3<f32>(0.0, i1.x, 1.0));\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__seedStage__Z__T__T__T($thiz, seeded, "p", "noise_permute_3")) + "  var m = max(0.5 - vec3<f32>(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), vec3<f32>(0.0));\n  m = m * m;\n  m = m * m;\n  let x = 2.0 * fract(p * C.www) - 1.0;\n  let h = abs(x) - 0.5;\n  let ox = floor(x + 0.5);\n  let a0 = x - ox;\n  m = m * (1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h));\n  let g = vec3<f32>(a0.x * x0.x + h.x * x0.y, a0.yz * x12.xz + h.yz * x12.yw);\n  return 130.0 * dot(m, g);");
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
  this.eO = null;
  this.eR = false;
  this.eP = null;
  this.eQ = false;
  this.eK = null;
  this.eN = false;
  this.eL = null;
  this.eM = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$.prototype = $p;
$p.gU = (function() {
  if ((!this.eR)) {
    this.eO = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().ao(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_noise_2d", (("fn simplex_noise_2d(v: vec2<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__body2__Z__T(this, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([$m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().fn(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().fr()]));
    this.eR = true;
  }
  return this.eO;
});
$p.gV = (function() {
  if ((!this.eQ)) {
    this.eP = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().ao(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_noise_2d_so", (("fn simplex_noise_2d_so(v: vec2<f32>, so: vec2<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__body2__Z__T(this, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([$m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().fn(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().fr()]));
    this.eQ = true;
  }
  return this.eP;
});
$p.gm = (function() {
  if ((!this.eN)) {
    this.eK = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().ao(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_fbm_2d", (("fn simplex_fbm_2d(v: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__fbmBody__T__Z__T(this, "simplex_noise_2d", false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([this.gU()]));
    this.eN = true;
  }
  return this.eK;
});
$p.gn = (function() {
  if ((!this.eM)) {
    this.eL = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().ao(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_fbm_2d_seeded", (("fn simplex_fbm_2d_seeded(v: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, seed: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__fbmBody__T__Z__T(this, "simplex_noise_2d_so", true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([this.gV(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().hi()]));
    this.eM = true;
  }
  return this.eL;
});
var $d_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$, "trivalibs.graphics.shader.lib.noise.Simplex$wgsl$", ({
  cv: 1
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
  this.eY = null;
  this.eZ = false;
  this.eS = null;
  this.eT = false;
  this.eW = null;
  this.eX = false;
  this.eU = null;
  this.eV = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$.prototype = $p;
$p.hw = (function() {
  if ((!this.eZ)) {
    this.eY = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("u32_to_f32", "fn u32_to_f32(x: u32) -> f32 {\n  return f32(x) / f32(0xffffffffu);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.eZ = true;
  }
  return this.eY;
});
$p.gv = (function() {
  if ((!this.eT)) {
    this.eS = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("hash1i", "fn hash1i(x: u32) -> u32 {\n  var v = x;\n    v ^= v >> 16u;\n    v = v * 0x21f0aaadu;\n    v ^= v >> 15u;\n    v = v * 0xd35a2d97u;\n    return v ^ (v >> 15u);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.eT = true;
  }
  return this.eS;
});
$p.gx = (function() {
  if ((!this.eX)) {
    this.eW = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("hash21i", "fn hash21i(p: vec2<u32>) -> u32 {\n  var v = p;\n    v = v * vec2<u32>(73333u, 7777u);\n    v = v ^ (vec2<u32>(3333777777u, 3333777777u) >> (v >> vec2<u32>(28u, 28u)));\n    let n = v.x * v.y;\n    return n ^ (n >> 15u);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z());
    this.eX = true;
  }
  return this.eW;
});
$p.gw = (function() {
  if ((!this.eV)) {
    this.eU = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().ao(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("hash21", "fn hash21(p: vec2<u32>) -> f32 {\n  return u32_to_f32(hash21i(p));\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().z()), new $c_sjsr_WrappedVarArgs([this.gx(), this.hw()]));
    this.eV = true;
  }
  return this.eU;
});
var $d_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$, "trivalibs.graphics.shader.lib.random.Hash$wgsl$", ({
  cw: 1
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
$p.dv = (function(name, locations, builtins) {
  var lines = [];
  var i = 0;
  while ((i < (locations.r.length | 0))) {
    lines.push((((((("  @location(" + i) + ") ") + locations.r[i]) + ": ") + locations.aa[i].ac()) + ","));
    i = ((1 + i) | 0);
  }
  i = 0;
  while ((i < (builtins.aC.length | 0))) {
    var b = builtins.c2[i];
    lines.push((((((("  @builtin(" + b.bm()) + ") ") + builtins.aC[i]) + ": ") + b.bn()) + ","));
    i = ((1 + i) | 0);
  }
  return (((lines.length | 0) === 0) ? "" : (((("struct " + name) + " {\n") + lines.join("\n")) + "\n}"));
});
$p.gs = (function(builtins) {
  var s = "";
  var i = 0;
  while ((i < (builtins.aC.length | 0))) {
    var b = builtins.c2[i];
    s = ((s + ((((", @builtin(" + b.bm()) + ") ") + builtins.aC[i]) + ": ")) + b.bn());
    i = ((1 + i) | 0);
  }
  return s;
});
$p.hy = (function(groups) {
  var decls = [];
  var g = 0;
  while ((g < (groups.length | 0))) {
    var f = groups[g];
    var i = 0;
    while ((i < (f.r.length | 0))) {
      var name = f.r[i];
      var t = f.aa[i];
      decls.push((t.an() ? (((((("@group(" + g) + ") @binding(") + i) + ") var ") + name) + ": sampler;") : (((((((("@group(" + g) + ") @binding(") + i) + ") var<uniform> ") + name) + ": ") + t.ac()) + ";")));
      i = ((1 + i) | 0);
    }
    g = ((1 + g) | 0);
  }
  return decls.join("\n");
});
$p.h2 = (function(panels) {
  var decls = [];
  var i = 0;
  while ((i < (panels.r.length | 0))) {
    decls.push((((((("@group(1) @binding(" + i) + ") var ") + panels.r[i]) + ": ") + panels.aa[i].ac()) + ";"));
    i = ((1 + i) | 0);
  }
  return decls.join("\n");
});
$p.hl = (function(attribs, vertBuiltinIn, varyings, vertBuiltinOut, fragBuiltinIn, fragOut, uniformGroups, helperFns, vertexBody, fragmentBody) {
  var all = [this.dv("VertexInput", attribs, vertBuiltinIn), this.dv("VertexOutput", varyings, vertBuiltinOut), this.dv("FragmentOutput", fragOut, $m_Ltrivalibs_graphics_shader_SchemaFields$().er), this.hy(uniformGroups), helperFns, (("@vertex\nfn vs_main(in: VertexInput) -> VertexOutput {\n  var out: VertexOutput;\n" + vertexBody) + "\n  return out;\n}"), (((("@fragment\nfn fs_main(in: VertexOutput" + this.gs(fragBuiltinIn)) + ") -> FragmentOutput {\n  var out: FragmentOutput;\n") + fragmentBody) + "\n  return out;\n}")];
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
$p.hC = (function(attribs) {
  var attributes = [];
  var offset = 0;
  var i = 0;
  while ((i < (attribs.r.length | 0))) {
    var f = attribs.aa[i];
    var value = i;
    var value$1 = (offset << 2);
    var s = f.co();
    attributes.push(({
      "shaderLocation": value,
      "offset": value$1,
      "format": s
    }));
    offset = ((offset + f.ce()) | 0);
    i = ((1 + i) | 0);
  }
  var value$2 = (offset << 2);
  return ({
    "arrayStride": value$2,
    "attributes": attributes
  });
});
$p.g4 = (function(uniforms) {
  var entries = [];
  var i = 0;
  while ((i < (uniforms.r.length | 0))) {
    if (uniforms.aa[i].an()) {
      var value = i;
      var value$1 = (uniforms.ba[i] | 0);
      var _2 = ({});
      var $x_1 = ({
        "binding": value,
        "visibility": value$1,
        "sampler": _2
      });
    } else {
      var value$2 = i;
      var value$3 = (uniforms.ba[i] | 0);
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
$p.g5 = (function(device, groups) {
  var out = [];
  var g = 0;
  while ((g < (groups.length | 0))) {
    var _2 = this.g4(groups[g]);
    var $x_1 = device.createBindGroupLayout(({
      "entries": _2
    }));
    out.push($x_1);
    g = ((1 + g) | 0);
  }
  return out;
});
$p.h1 = (function(device, panels) {
  if (((panels.r.length | 0) === 0)) {
    return null;
  } else {
    var entries = [];
    var i = 0;
    while ((i < (panels.r.length | 0))) {
      var value = i;
      var value$1 = (panels.ba[i] | 0);
      var _2 = ((panels.aa[i], false) ? ({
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
$p.fi = (function(fields) {
  var dict = ({});
  var i = 0;
  while ((i < (fields.r.length | 0))) {
    var key$proxy1 = fields.r[i];
    var value$proxy1 = i;
    dict[key$proxy1] = value$proxy1;
    i = ((1 + i) | 0);
  }
  return dict;
});
var $d_Ltrivalibs_graphics_shader_schemaGen$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_schemaGen$, "trivalibs.graphics.shader.schemaGen$", ({
  cx: 1
}));
var $n_Ltrivalibs_graphics_shader_schemaGen$;
function $m_Ltrivalibs_graphics_shader_schemaGen$() {
  if ((!$n_Ltrivalibs_graphics_shader_schemaGen$)) {
    $n_Ltrivalibs_graphics_shader_schemaGen$ = new $c_Ltrivalibs_graphics_shader_schemaGen$();
  }
  return $n_Ltrivalibs_graphics_shader_schemaGen$;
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
$p.aL = (function() {
  return (+Math.random());
});
$p.aM = (function(min, max) {
  return (((+Math.random()) * (max - min)) + min);
});
$p.h8 = (function() {
  return ((+Math.random()) < 0.5);
});
$p.bj = (function() {
  return ((((+Math.random()) + (+Math.random())) + (+Math.random())) / 3.0);
});
$p.a1 = (function() {
  return ((2.0 * $m_Ltrivalibs_utils_random_random$package$().bj()) - 1.0);
});
$p.fs = (function() {
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2((+Math.random()), (+Math.random()));
});
var $d_Ltrivalibs_utils_random_random$package$ = new $TypeData().i($c_Ltrivalibs_utils_random_random$package$, "trivalibs.utils.random.random$package$", ({
  cG: 1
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
  this.fG = null;
  $n_jl_Character$ = this;
  this.fG = $constArrUDiffs_I(67, "1C]4m6m=c4]4]4]4]4]4]4]4]4]3g4]2m9]2m1Jm1m9s4g5mm6]3]4mm12>mEm1m6m1]3]=]DI]1<m24mIs4g2c4w9];]4]<]3m3m=m3mH]8]2m=mBHm3]4mK3{gggg2:g=m@]13]4E]");
}
$p = $c_jl_Character$.prototype = new $h_O();
$p.constructor = $c_jl_Character$;
/** @constructor */
function $h_jl_Character$() {
}
$h_jl_Character$.prototype = $p;
$p.hu = (function(codePoint) {
  if (((codePoint >>> 0) > 1114111)) {
    throw new $c_jl_IllegalArgumentException();
  }
  return String.fromCodePoint(codePoint);
});
var $d_jl_Character$ = new $TypeData().i($c_jl_Character$, "java.lang.Character$", ({
  a2: 1,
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
  $thiz.dB = s;
  if (writableStackTrace) {
    $thiz.go();
  }
  return $thiz;
}
class $c_jl_Throwable extends Error {
  constructor() {
    super();
    this.dB = null;
  }
  dk() {
    return this.dB;
  }
  go() {
    var reference = ((this instanceof $c_sjs_js_JavaScriptException) ? this.l : this);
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
    var message = this.dk();
    return ((message === null) ? className : ((className + ": ") + message));
  }
  S() {
    return $c_O.prototype.S.call(this);
  }
  get "message"() {
    var m = this.dk();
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
function $c_s_util_hashing_MurmurHash3$() {
  this.bx = 0;
  this.dF = 0;
  this.fH = 0;
  $n_s_util_hashing_MurmurHash3$ = this;
  this.bx = $f_T__hashCode__I("Seq");
  this.dF = $f_T__hashCode__I("Map");
  $f_T__hashCode__I("Set");
  this.fH = this.hz($m_sci_Nil$(), this.dF);
}
$p = $c_s_util_hashing_MurmurHash3$.prototype = new $h_s_util_hashing_MurmurHash3();
$p.constructor = $c_s_util_hashing_MurmurHash3$;
/** @constructor */
function $h_s_util_hashing_MurmurHash3$() {
}
$h_s_util_hashing_MurmurHash3$.prototype = $p;
$p.fu = (function(xs) {
  return ($is_sc_IndexedSeq(xs) ? this.gB(xs, this.bx) : ((xs instanceof $c_sci_List) ? this.gK(xs, this.bx) : this.h0(xs, this.bx)));
});
var $d_s_util_hashing_MurmurHash3$ = new $TypeData().i($c_s_util_hashing_MurmurHash3$, "scala.util.hashing.MurmurHash3$", ({
  aZ: 1,
  aY: 1
}));
var $n_s_util_hashing_MurmurHash3$;
function $m_s_util_hashing_MurmurHash3$() {
  if ((!$n_s_util_hashing_MurmurHash3$)) {
    $n_s_util_hashing_MurmurHash3$ = new $c_s_util_hashing_MurmurHash3$();
  }
  return $n_s_util_hashing_MurmurHash3$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec2$() {
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec2$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec2$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec2$() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec2$.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec2$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec2$, "trivalibs.graphics.math.cpu.Vec2$", ({
  bn: 1,
  bg: 1
}));
var $n_Ltrivalibs_graphics_math_cpu_Vec2$;
function $m_Ltrivalibs_graphics_math_cpu_Vec2$() {
  if ((!$n_Ltrivalibs_graphics_math_cpu_Vec2$)) {
    $n_Ltrivalibs_graphics_math_cpu_Vec2$ = new $c_Ltrivalibs_graphics_math_cpu_Vec2$();
  }
  return $n_Ltrivalibs_graphics_math_cpu_Vec2$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$() {
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$, "trivalibs.graphics.math.cpu.Vec2$lerpInstance$", ({
  bp: 1,
  be: 1
}));
var $n_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$;
function $m_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$() {
  if ((!$n_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$)) {
    $n_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$ = new $c_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$();
  }
  return $n_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec4$() {
  this.dN = null;
  this.dO = false;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec4$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec4$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec4$() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec4$.prototype = $p;
$p.fg = (function() {
  if ((!this.dO)) {
    this.dN = new $c_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2();
    this.dO = true;
  }
  return this.dN;
});
var $d_Ltrivalibs_graphics_math_cpu_Vec4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4$, "trivalibs.graphics.math.cpu.Vec4$", ({
  bs: 1,
  bl: 1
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
  this.dP = null;
  this.dP = f$2;
}
$p = $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13() {
}
$h_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13.prototype = $p;
$p.hG = (function(s) {
  return this.dP.g(s);
});
var $d_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13 = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13, "trivalibs.graphics.math.gpu.LeftScalar$$anon$13", ({
  bw: 1,
  bu: 1
}));
function $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__($thiz, name) {
  $thiz.aQ = name;
  $ct_Ltrivalibs_graphics_math_gpu_Expr__T__($thiz, name);
  return $thiz;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_LetExpr() {
  this.c = null;
  this.aQ = null;
}
$p = $c_Ltrivalibs_graphics_math_gpu_LetExpr.prototype = new $h_Ltrivalibs_graphics_math_gpu_Expr();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_LetExpr;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_LetExpr() {
}
$h_Ltrivalibs_graphics_math_gpu_LetExpr.prototype = $p;
$p.J = (function(value) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return (((("  let " + this.aQ) + " = ") + value.c) + ";");
});
var $d_Ltrivalibs_graphics_math_gpu_LetExpr = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_LetExpr, "trivalibs.graphics.math.gpu.LetExpr", ({
  U: 1,
  C: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$.prototype = $p;
$p.dq = (function(a, exp) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("pow(" + a.c) + ", ") + exp.c) + ")"));
});
$p.f2 = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("abs(" + a.c) + ")"));
});
$p.fx = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("sin(" + a.c) + ")"));
});
$p.ga = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("saturate(" + a.c) + ")"));
});
$p.fc = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(" + a.c) + " * 2.0 - 1.0)"));
});
$p.cd = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(" + a.c) + " * 0.5 + 0.5)"));
});
$p.gP = (function(a, b, t) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("mix(" + a.c) + ", ") + b.c) + ", ") + t.c) + ")"));
});
$p.cm = (function(a, edge0, edge1) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("smoothstep(" + edge0.c) + ", ") + edge1.c) + ", ") + a.c) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$, "trivalibs.graphics.math.gpu.float_expr$package$given_NumExt_FloatExpr$", ({
  bC: 1,
  cE: 1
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
$p.c9 = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.c) + " + ") + b.c) + ")"));
});
$p.f1 = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.c) + " - ") + b.c) + ")"));
});
$p.aH = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.c) + " * ") + b.c) + ")"));
});
$p.fY = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.c) + " / ") + b.c) + ")"));
});
$p.hx = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(-" + a.c) + ")"));
});
$p.db = (function(a, b) {
  return this.c9(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(b));
});
$p.fZ = (function(a, b) {
  return this.f1(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(b));
});
$p.aG = (function(a, b) {
  return this.aH(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(b));
});
$p.f0 = (function(a, b) {
  return this.fY(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(b));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$, "trivalibs.graphics.math.gpu.float_expr$package$given_NumOps_FloatExpr$", ({
  bD: 1,
  cF: 1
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
$p.aO = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.c + ".x"));
});
$p.bo = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.c + ".y"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec2BaseG_FloatExpr_Vec2Expr$", ({
  bE: 1,
  T: 1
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
$p.f3 = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.c) + " + ") + other.c) + ")"));
});
$p.gS = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.c) + " * ") + scalar.c) + ")"));
});
$p.g0 = (function(v, x$2, scalar) {
  return this.gS(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().j().g(scalar));
});
$p.gg = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.c) + " / ") + other.c) + ")"));
});
$p.gq = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(" + v.c) + " * 2.0 - 1.0)"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec2ImmutableOpsG_FloatExpr_Vec2Expr$", ({
  bF: 1,
  bh: 1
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
$p.aO = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.c + ".x"));
});
$p.bo = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.c + ".y"));
});
$p.hH = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.c + ".z"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3BaseG\uff3fFloatExpr\uff3fVec3Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec3BaseG_FloatExpr_Vec3Expr$", ({
  bG: 1,
  bj: 1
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
$p.fp = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.c) + " * ") + scalar.c) + ")"));
});
$p.gQ = (function(v, x$2, b, t) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("mix(" + v.c) + ", ") + b.c) + ", ") + t.c) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec3ImmutableOpsG_FloatExpr_Vec3Expr$", ({
  bH: 1,
  bk: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$;
function $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$)) {
    $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec3ImmutableOpsG\uff3fFloatExpr\uff3fVec3Expr$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_CanvasSurface(canvas, format) {
  this.B = null;
  this.cE = null;
  this.cF = null;
  this.cD = null;
  this.bJ = null;
  this.B = canvas;
  this.cE = format;
  this.cF = null;
  this.cD = null;
  this.bJ = [];
}
$p = $c_Ltrivalibs_graphics_painter_CanvasSurface.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_CanvasSurface;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_CanvasSurface() {
}
$h_Ltrivalibs_graphics_painter_CanvasSurface.prototype = $p;
$p.hF = (function() {
  return (this.B.width | 0);
});
$p.gz = (function() {
  return (this.B.height | 0);
});
$p.gb = (function(painter) {
  var device = painter.e;
  this.cF = device.queue;
  var canvasContext = $m_Ltrivalibs_graphics_painter_WebGPU$().gt(this.B);
  var f$proxy1 = this.cE;
  canvasContext.configure(({
    "device": device,
    "format": f$proxy1
  }));
  this.cD = canvasContext;
  this.B.width = (this.B.clientWidth | 0);
  this.B.height = (this.B.clientHeight | 0);
  var observer = new ResizeObserver(((entries$3) => {
    var entry = entries$3[0];
    var rw = (+entry.contentRect.width);
    var rh = (+entry.contentRect.height);
    if (((rw > 0.0) && (rh > 0.0))) {
      var w = $doubleToInt(rw);
      var h = $doubleToInt(rh);
      if (((w !== (this.B.width | 0)) || (h !== (this.B.height | 0)))) {
        this.B.width = w;
        this.B.height = h;
        var k = 0;
        while ((k < (this.bJ.length | 0))) {
          (0, this.bJ[k])(w, h);
          k = ((1 + k) | 0);
        }
      }
    }
  }));
  observer.observe(this.B);
});
$p.gd = (function() {
  return this.cD.getCurrentTexture();
});
$p.h6 = (function(encoder) {
  this.cF.submit([encoder.finish()]);
});
$p.gY = (function(cb) {
  this.bJ.push(cb);
});
var $d_Ltrivalibs_graphics_painter_CanvasSurface = new $TypeData().i($c_Ltrivalibs_graphics_painter_CanvasSurface, "trivalibs.graphics.painter.CanvasSurface", ({
  bO: 1,
  bZ: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Layer(painter, shade) {
  this.dU = 0;
  this.dT = null;
  this.dV = null;
  this.aW = null;
  this.cL = null;
  this.bN = 0;
  this.aV = 0;
  this.bL = null;
  this.bO = null;
  this.bM = null;
  this.dV = painter;
  this.aW = shade;
  $f_Ltrivalibs_graphics_painter_Bindable__$init$__V(this);
  this.cL = null;
  this.bN = (-1);
  this.aV = (-1);
  this.bL = [];
  this.bO = [];
  this.bM = new $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter);
}
$p = $c_Ltrivalibs_graphics_painter_Layer.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Layer;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Layer() {
}
$h_Ltrivalibs_graphics_painter_Layer.prototype = $p;
$p.be = (function() {
  return this.dU;
});
$p.de = (function() {
  return this.dT;
});
$p.ca = (function(x$1) {
  this.dU = x$1;
});
$p.df = (function(x$1) {
  this.dT = x$1;
});
$p.fw = (function() {
  return this.aW;
});
$p.Y = (function() {
  return this.bL;
});
$p.U = (function() {
  return this.bO;
});
$p.fl = (function() {
  return ((this.aW.aB !== null) && (((this.bO.length | 0) === 0) || (this.bO[0] === null)));
});
$p.h5 = (function(panel) {
  if (this.fl()) {
    var dict$proxy1 = panel.cQ;
    var key$proxy1 = this.aW.b8[0];
    if ((!(!(!(!(!dict$proxy1.hasOwnProperty(key$proxy1))))))) {
      var items = this.bM.aU;
      if (((items.length | 0) === 0)) {
        return true;
      } else {
        var any = false;
        var i = 0;
        while (((i < (items.length | 0)) && (!any))) {
          var pbs = items[i].U();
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
$p.hj = (function(blendState, mipSource, mipTarget) {
  if ((blendState !== (void 0))) {
    this.cL = blendState;
  }
  if ((mipSource !== (void 0))) {
    var v = (mipSource | 0);
    this.bN = v;
  }
  if ((mipTarget !== (void 0))) {
    var v$1 = (mipTarget | 0);
    this.aV = v$1;
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Layer = new $TypeData().i($c_Ltrivalibs_graphics_painter_Layer, "trivalibs.graphics.painter.Layer", ({
  bT: 1,
  V: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Shape(painter, form, shade) {
  this.en = 0;
  this.em = null;
  this.fT = null;
  this.b9 = null;
  this.cW = null;
  this.cU = null;
  this.cT = null;
  this.eo = null;
  this.ep = null;
  this.cV = null;
  this.fT = painter;
  this.b9 = form;
  this.cW = shade;
  $f_Ltrivalibs_graphics_painter_Bindable__$init$__V(this);
  this.cU = "none";
  this.cT = null;
  this.eo = [];
  this.ep = [];
  this.cV = new $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter);
}
$p = $c_Ltrivalibs_graphics_painter_Shape.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Shape;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Shape() {
}
$h_Ltrivalibs_graphics_painter_Shape.prototype = $p;
$p.be = (function() {
  return this.en;
});
$p.de = (function() {
  return this.em;
});
$p.ca = (function(x$1) {
  this.en = x$1;
});
$p.df = (function(x$1) {
  this.em = x$1;
});
$p.fw = (function() {
  return this.cW;
});
$p.Y = (function() {
  return this.eo;
});
$p.U = (function() {
  return this.ep;
});
$p.hk = (function(cullMode, blendState) {
  if ((cullMode !== (void 0))) {
    this.cU = cullMode;
  }
  if ((blendState !== (void 0))) {
    this.cT = blendState;
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Shape = new $TypeData().i($c_Ltrivalibs_graphics_painter_Shape, "trivalibs.graphics.painter.Shape", ({
  bY: 1,
  V: 1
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
$p.bm = (function() {
  return "front_facing";
});
$p.bn = (function() {
  return "bool";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$, "trivalibs.graphics.shader.builtins$package$BuiltinFrontFacing$given_BuiltinType_BuiltinFrontFacing$", ({
  c9: 1,
  u: 1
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
$p.bm = (function() {
  return "instance_index";
});
$p.bn = (function() {
  return "u32";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$, "trivalibs.graphics.shader.builtins$package$BuiltinInstanceIndex$given_BuiltinType_BuiltinInstanceIndex$", ({
  ca: 1,
  u: 1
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
$p.bm = (function() {
  return "position";
});
$p.bn = (function() {
  return "vec4<f32>";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$, "trivalibs.graphics.shader.builtins$package$BuiltinPosition$given_BuiltinType_BuiltinPosition$", ({
  cb: 1,
  u: 1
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
$p.bm = (function() {
  return "vertex_index";
});
$p.bn = (function() {
  return "u32";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$, "trivalibs.graphics.shader.builtins$package$BuiltinVertexIndex$given_BuiltinType_BuiltinVertexIndex$", ({
  cc: 1,
  u: 1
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
  this.d9 = null;
  this.d9 = prefix;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor() {
}
$h_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor.prototype = $p;
$p.aN = (function(name) {
  return new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget(((this.d9 === "") ? name : ((this.d9 + ".") + name)));
});
var $d_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor, "trivalibs.graphics.shader.dsl.TypedAssignAccessor", ({
  cj: 1,
  o: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(prefix) {
  this.da = null;
  this.da = prefix;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor() {
}
$h_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor.prototype = $p;
$p.D = (function(name) {
  return ((this.da === "") ? $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), name) : $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), ((this.da + ".") + name)));
});
var $d_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor, "trivalibs.graphics.shader.dsl.TypedExprAccessor", ({
  ck: 1,
  o: 1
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
  cl: 1,
  o: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_VertexOut(prefix) {
  this.ew = null;
  this.ev = null;
  this.ew = prefix;
  this.ev = new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget((prefix + ".position"));
}
$p = $c_Ltrivalibs_graphics_shader_dsl_VertexOut.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_VertexOut;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_VertexOut() {
}
$h_Ltrivalibs_graphics_shader_dsl_VertexOut.prototype = $p;
$p.aN = (function(name) {
  return new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget(((this.ew + ".") + name));
});
var $d_Ltrivalibs_graphics_shader_dsl_VertexOut = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_VertexOut, "trivalibs.graphics.shader.dsl.VertexOut", ({
  cn: 1,
  o: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$() {
}
$p = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$() {
}
$h_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$.prototype = $p;
$p.ac = (function() {
  return "sampler";
});
$p.an = (function() {
  return true;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$, "trivalibs.graphics.shader.types$package$given_WGSLType_Sampler$", ({
  cC: 1,
  l: 1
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
$p.an = (function() {
  return false;
});
$p.ac = (function() {
  return "texture_2d<f32>";
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$, "trivalibs.graphics.shader.types$package$given_WGSLType_Texture2D$", ({
  cD: 1,
  l: 1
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
      return $thiz.bp;
      break;
    }
    case 1: {
      return $thiz.bq;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (n + " is out of bounds (min 0, max 1)"));
    }
  }
}
function $f_s_Product4__productElement__I__O($thiz, n) {
  switch (n) {
    case 0: {
      return $thiz.br;
      break;
    }
    case 1: {
      return $thiz.bs;
      break;
    }
    case 2: {
      return $thiz.bt;
      break;
    }
    case 3: {
      return $thiz.bu;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (n + " is out of bounds (min 0, max 3)"));
    }
  }
}
/** @constructor */
function $c_sc_Iterator$() {
  this.cq = null;
  $n_sc_Iterator$ = this;
  this.cq = new $c_sc_Iterator$$anon$19();
}
$p = $c_sc_Iterator$.prototype = new $h_O();
$p.constructor = $c_sc_Iterator$;
/** @constructor */
function $h_sc_Iterator$() {
}
$h_sc_Iterator$.prototype = $p;
var $d_sc_Iterator$ = new $TypeData().i($c_sc_Iterator$, "scala.collection.Iterator$", ({
  ao: 1,
  a: 1,
  an: 1
}));
var $n_sc_Iterator$;
function $m_sc_Iterator$() {
  if ((!$n_sc_Iterator$)) {
    $n_sc_Iterator$ = new $c_sc_Iterator$();
  }
  return $n_sc_Iterator$;
}
/** @constructor */
function $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(f) {
  this.dD = null;
  this.dD = f;
}
$p = $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919.prototype = new $h_sr_AbstractFunction1();
$p.constructor = $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919;
/** @constructor */
function $h_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919() {
}
$h_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919.prototype = $p;
$p.g = (function(x0) {
  return (0, this.dD)(x0);
});
var $d_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919 = new $TypeData().i($c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919, "scala.runtime.AbstractFunction1.$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919", ({
  aQ: 1,
  aP: 1,
  i: 1
}));
/** @constructor */
function $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(f) {
  this.dE = null;
  this.dE = f;
}
$p = $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8.prototype = new $h_sr_AbstractFunction2();
$p.constructor = $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8;
/** @constructor */
function $h_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8() {
}
$h_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8.prototype = $p;
$p.f4 = (function(x0, x1) {
  return (0, this.dE)(x0, x1);
});
var $d_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8 = new $TypeData().i($c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8, "scala.runtime.AbstractFunction2.$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8", ({
  aS: 1,
  aR: 1,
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
$p.cf = (function(f) {
  return ((arg1$2) => f.g(arg1$2));
});
var $d_sjs_js_Any$ = new $TypeData().i($c_sjs_js_Any$, "scala.scalajs.js.Any$", ({
  aU: 1,
  aV: 1,
  aW: 1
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
$p.g = (function(x) {
  return new $c_Ltrivalibs_graphics_math_cpu_Vec4((+x.br), (+x.bs), (+x.bt), (+x.bu));
});
var $d_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2, "trivalibs.graphics.math.cpu.Vec4$$anon$2", ({
  bt: 1,
  G: 1,
  i: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_VarExpr(name) {
  this.c = null;
  this.aQ = null;
  this.cw = false;
  $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(this, name);
  this.cw = false;
}
$p = $c_Ltrivalibs_graphics_math_gpu_VarExpr.prototype = new $h_Ltrivalibs_graphics_math_gpu_LetExpr();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_VarExpr;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_VarExpr() {
}
$h_Ltrivalibs_graphics_math_gpu_VarExpr.prototype = $p;
$p.J = (function(value) {
  if ((!this.cw)) {
    this.cw = true;
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return (((("  var " + this.aQ) + " = ") + value.c) + ";");
  } else {
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return (((("  " + this.aQ) + " = ") + value.c) + ";");
  }
});
var $d_Ltrivalibs_graphics_math_gpu_VarExpr = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_VarExpr, "trivalibs.graphics.math.gpu.VarExpr", ({
  bx: 1,
  U: 1,
  C: 1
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
  return $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().bk((+x));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1 = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1, "trivalibs.graphics.math.gpu.float_expr$package$$anon$1", ({
  bB: 1,
  G: 1,
  i: 1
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
function $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$() {
}
$p = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$() {
}
$h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$.prototype = $p;
$p.an = (function() {
  return false;
});
$p.ac = (function() {
  return "f32";
});
$p.co = (function() {
  return "float32";
});
$p.ce = (function() {
  return 1;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$, "trivalibs.graphics.shader.types$package$given_F32Type_Double$", ({
  cy: 1,
  l: 1,
  v: 1
}));
var $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$;
function $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$() {
  if ((!$n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$)) {
    $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$ = new $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$();
  }
  return $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$;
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
$p.an = (function() {
  return false;
});
$p.ac = (function() {
  return "vec2<f32>";
});
$p.co = (function() {
  return "float32x2";
});
$p.ce = (function() {
  return 2;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec2$", ({
  cz: 1,
  l: 1,
  v: 1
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
$p.an = (function() {
  return false;
});
$p.ac = (function() {
  return "vec3<f32>";
});
$p.co = (function() {
  return "float32x3";
});
$p.ce = (function() {
  return 3;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec3$", ({
  cA: 1,
  l: 1,
  v: 1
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
$p.an = (function() {
  return false;
});
$p.ac = (function() {
  return "vec4<f32>";
});
$p.co = (function() {
  return "float32x4";
});
$p.ce = (function() {
  return 4;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec4$", ({
  cB: 1,
  l: 1,
  v: 1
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
  Z: 1,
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
  a1: 1,
  a: 1,
  b: 1,
  c: 1
}), ((x) => (x instanceof $Char)));
class $c_jl_RuntimeException extends $c_jl_Exception {
}
/** @constructor */
function $c_jl_StringBuilder() {
  this.p = null;
  this.p = "";
}
$p = $c_jl_StringBuilder.prototype = new $h_O();
$p.constructor = $c_jl_StringBuilder;
/** @constructor */
function $h_jl_StringBuilder() {
}
$h_jl_StringBuilder.prototype = $p;
$p.v = (function() {
  return this.p;
});
$p.A = (function() {
  return this.p.length;
});
$p.f8 = (function(index) {
  return this.p.charCodeAt(index);
});
var $d_jl_StringBuilder = new $TypeData().i($c_jl_StringBuilder, "java.lang.StringBuilder", ({
  a8: 1,
  w: 1,
  X: 1,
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
$p.dc = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.ab = (function() {
  return this;
});
$p.v = (function() {
  return "<iterator>";
});
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$() {
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$, "trivalibs.graphics.math.cpu.Vec2$given_Vec2Mutable_Vec2$", ({
  bo: 1,
  T: 1,
  bf: 1,
  bi: 1
}));
var $n_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$;
function $m_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$() {
  if ((!$n_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$)) {
    $n_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$ = new $c_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$();
  }
  return $n_Ltrivalibs_graphics_math_cpu_Vec2$given\uff3fVec2Mutable\uff3fVec2$;
}
class $c_jl_ArithmeticException extends $c_jl_RuntimeException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, s, null, true, true);
  }
}
var $d_jl_ArithmeticException = new $TypeData().i($c_jl_ArithmeticException, "java.lang.ArithmeticException", ({
  Y: 1,
  f: 1,
  d: 1,
  g: 1,
  a: 1
}));
function $f_jl_Byte__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Byte__toString__T($thiz) {
  return ("" + $thiz);
}
var $d_jl_Byte = new $TypeData().i(0, "java.lang.Byte", ({
  a0: 1,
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
  a4: 1,
  f: 1,
  d: 1,
  g: 1,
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
  a5: 1,
  f: 1,
  d: 1,
  g: 1,
  a: 1
}));
function $f_jl_Short__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Short__toString__T($thiz) {
  return ("" + $thiz);
}
var $d_jl_Short = new $TypeData().i(0, "java.lang.Short", ({
  a6: 1,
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
  a9: 1,
  f: 1,
  d: 1,
  g: 1,
  a: 1
}));
class $c_ju_NoSuchElementException extends $c_jl_RuntimeException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, s, null, true, true);
  }
}
var $d_ju_NoSuchElementException = new $TypeData().i($c_ju_NoSuchElementException, "java.util.NoSuchElementException", ({
  ab: 1,
  f: 1,
  d: 1,
  g: 1,
  a: 1
}));
/** @constructor */
function $c_T2(_1, _2) {
  this.bp = null;
  this.bq = null;
  this.bp = _1;
  this.bq = _2;
}
$p = $c_T2.prototype = new $h_O();
$p.constructor = $c_T2;
/** @constructor */
function $h_T2() {
}
$h_T2.prototype = $p;
$p.cj = (function() {
  return 2;
});
$p.ck = (function(n) {
  return $f_s_Product2__productElement__I__O(this, n);
});
$p.v = (function() {
  return (((("(" + this.bp) + ",") + this.bq) + ")");
});
$p.bi = (function() {
  return "Tuple2";
});
$p.S = (function() {
  return $m_s_util_hashing_MurmurHash3$().dr(this, (-116390334), true);
});
var $d_T2 = new $TypeData().i($c_T2, "scala.Tuple2", ({
  ag: 1,
  ae: 1,
  n: 1,
  h: 1,
  a: 1
}));
/** @constructor */
function $c_T4(_1, _2, _3, _4) {
  this.br = null;
  this.bs = null;
  this.bt = null;
  this.bu = null;
  this.br = _1;
  this.bs = _2;
  this.bt = _3;
  this.bu = _4;
}
$p = $c_T4.prototype = new $h_O();
$p.constructor = $c_T4;
/** @constructor */
function $h_T4() {
}
$h_T4.prototype = $p;
$p.cj = (function() {
  return 4;
});
$p.ck = (function(n) {
  return $f_s_Product4__productElement__I__O(this, n);
});
$p.S = (function() {
  return $m_s_util_hashing_MurmurHash3$().dr(this, (-1542739752), true);
});
$p.bi = (function() {
  return "Tuple4";
});
$p.v = (function() {
  return (((((((("(" + this.br) + ",") + this.bs) + ",") + this.bt) + ",") + this.bu) + ")");
});
var $d_T4 = new $TypeData().i($c_T4, "scala.Tuple4", ({
  ah: 1,
  h: 1,
  n: 1,
  af: 1,
  a: 1
}));
function $f_sc_Iterable__toString__T($thiz) {
  return $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, ($thiz.dh() + "("), ", ", ")");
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
$p.a0 = (function() {
  return false;
});
$p.gT = (function() {
  throw new $c_ju_NoSuchElementException("next on empty iterator");
});
$p.aK = (function() {
  return 0;
});
$p.T = (function() {
  this.gT();
});
var $d_sc_Iterator$$anon$19 = new $TypeData().i($c_sc_Iterator$$anon$19, "scala.collection.Iterator$$anon$19", ({
  ap: 1,
  H: 1,
  j: 1,
  k: 1,
  J: 1
}));
function $f_sc_LinearSeqOps__apply__I__O($thiz, n) {
  if ((n < 0)) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
  }
  var skipped = $thiz.gl(n);
  if (skipped.bg()) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
  }
  return skipped.gy();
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
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.D)));
}
var $d_jl_Double = new $TypeData().i(0, "java.lang.Double", ({
  D: 1,
  e: 1,
  a: 1,
  b: 1,
  c: 1,
  m: 1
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
  a3: 1,
  e: 1,
  a: 1,
  b: 1,
  c: 1,
  m: 1
}), ((x) => $isFloat(x)));
function $f_jl_Integer__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Integer__toString__T($thiz) {
  return ("" + $thiz);
}
function $isArrayOf_jl_Integer(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.E)));
}
var $d_jl_Integer = new $TypeData().i(0, "java.lang.Integer", ({
  E: 1,
  e: 1,
  a: 1,
  b: 1,
  c: 1,
  m: 1
}), ((x) => $isInt(x)));
function $f_jl_Long__hashCode__I($thiz, $thizhi) {
  return ($thiz ^ $thizhi);
}
function $f_jl_Long__toString__T($thiz, $thizhi) {
  return $m_RTLong$().fA($thiz, $thizhi);
}
function $isArrayOf_jl_Long(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.F)));
}
var $d_jl_Long = new $TypeData().i(0, "java.lang.Long", ({
  F: 1,
  e: 1,
  a: 1,
  b: 1,
  c: 1,
  m: 1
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
  var str = $m_jl_Character$().hu(ch);
  return ($thiz.indexOf(str) | 0);
}
function $f_T__toString__T($thiz) {
  return $thiz;
}
var $d_T = new $TypeData().i(0, "java.lang.String", ({
  a7: 1,
  a: 1,
  b: 1,
  w: 1,
  c: 1,
  m: 1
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
$p.dc = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.dh = (function() {
  return this.cn();
});
/** @constructor */
function $c_sc_IndexedSeqView$IndexedSeqViewIterator(self) {
  this.dC = null;
  this.bv = 0;
  this.ap = 0;
  this.dC = self;
  this.bv = 0;
  this.ap = self.A();
}
$p = $c_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_IndexedSeqView$IndexedSeqViewIterator;
/** @constructor */
function $h_sc_IndexedSeqView$IndexedSeqViewIterator() {
}
$h_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = $p;
$p.aK = (function() {
  return this.ap;
});
$p.a0 = (function() {
  return (this.ap > 0);
});
$p.T = (function() {
  if ((this.ap > 0)) {
    var r = this.dC.K(this.bv);
    this.bv = ((1 + this.bv) | 0);
    this.ap = ((this.ap - 1) | 0);
    return r;
  } else {
    return $m_sc_Iterator$().cq.T();
  }
});
var $d_sc_IndexedSeqView$IndexedSeqViewIterator = new $TypeData().i($c_sc_IndexedSeqView$IndexedSeqViewIterator, "scala.collection.IndexedSeqView$IndexedSeqViewIterator", ({
  am: 1,
  H: 1,
  j: 1,
  k: 1,
  J: 1,
  a: 1
}));
function $f_sc_View__toString__T($thiz) {
  return ($thiz.cn() + "(<not computed>)");
}
class $c_sjs_js_JavaScriptException extends $c_jl_RuntimeException {
  constructor(exception) {
    super();
    this.l = null;
    this.l = exception;
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, null, null, true, true);
  }
  dk() {
    return $dp_toString__T(this.l);
  }
  bi() {
    return "JavaScriptException";
  }
  cj() {
    return 1;
  }
  ck(x$1) {
    return ((x$1 === 0) ? this.l : $m_sr_Statics$().gF(x$1));
  }
  S() {
    return $m_s_util_hashing_MurmurHash3$().dr(this, 1744042595, true);
  }
}
function $isArrayOf_sjs_js_JavaScriptException(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.R)));
}
var $d_sjs_js_JavaScriptException = new $TypeData().i($c_sjs_js_JavaScriptException, "scala.scalajs.js.JavaScriptException", ({
  R: 1,
  f: 1,
  d: 1,
  g: 1,
  a: 1,
  n: 1,
  h: 1
}));
function $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq($thiz, n, s) {
  var s$tailLocal1 = s;
  var n$tailLocal1 = n;
  while (true) {
    if (((n$tailLocal1 <= 0) || s$tailLocal1.bg())) {
      return s$tailLocal1;
    } else {
      var n$tailLocal1$tmp1 = ((n$tailLocal1 - 1) | 0);
      var s$tailLocal1$tmp1 = s$tailLocal1.hq();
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
/** @constructor */
function $c_sc_AbstractSeq() {
}
$p = $c_sc_AbstractSeq.prototype = new $h_sc_AbstractIterable();
$p.constructor = $c_sc_AbstractSeq;
/** @constructor */
function $h_sc_AbstractSeq() {
}
$h_sc_AbstractSeq.prototype = $p;
$p.S = (function() {
  return $m_s_util_hashing_MurmurHash3$().fu(this);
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
  return (!(!((obj && obj.$classData) && obj.$classData.n.p)));
}
function $isArrayOf_sc_IndexedSeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.p)));
}
function $ct_sc_SeqView$Id__sc_SeqOps__($thiz, underlying) {
  $thiz.bw = underlying;
  return $thiz;
}
/** @constructor */
function $c_sc_SeqView$Id() {
  this.bw = null;
}
$p = $c_sc_SeqView$Id.prototype = new $h_sc_AbstractSeqView();
$p.constructor = $c_sc_SeqView$Id;
/** @constructor */
function $h_sc_SeqView$Id() {
}
$h_sc_SeqView$Id.prototype = $p;
$p.K = (function(idx) {
  return this.bw.K(idx);
});
$p.A = (function() {
  return this.bw.A();
});
/** @constructor */
function $c_sc_IndexedSeqView$Id(underlying) {
  this.bw = null;
  $ct_sc_SeqView$Id__sc_SeqOps__(this, underlying);
}
$p = $c_sc_IndexedSeqView$Id.prototype = new $h_sc_SeqView$Id();
$p.constructor = $c_sc_IndexedSeqView$Id;
/** @constructor */
function $h_sc_IndexedSeqView$Id() {
}
$h_sc_IndexedSeqView$Id.prototype = $p;
$p.aK = (function() {
  return this.A();
});
$p.ab = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(this);
});
$p.cn = (function() {
  return "IndexedSeqView";
});
var $d_sc_IndexedSeqView$Id = new $TypeData().i($c_sc_IndexedSeqView$Id, "scala.collection.IndexedSeqView$Id", ({
  al: 1,
  at: 1,
  ai: 1,
  aj: 1,
  z: 1,
  j: 1,
  k: 1,
  s: 1,
  r: 1,
  q: 1,
  a: 1,
  av: 1,
  t: 1,
  as: 1,
  A: 1,
  ak: 1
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
function $c_sjsr_WrappedVarArgs(array) {
  this.cr = null;
  this.cr = array;
}
$p = $c_sjsr_WrappedVarArgs.prototype = new $h_O();
$p.constructor = $c_sjsr_WrappedVarArgs;
/** @constructor */
function $h_sjsr_WrappedVarArgs() {
}
$h_sjsr_WrappedVarArgs.prototype = $p;
$p.ab = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(new $c_sc_IndexedSeqView$Id(this));
});
$p.aK = (function() {
  return this.A();
});
$p.S = (function() {
  return $m_s_util_hashing_MurmurHash3$().fu(this);
});
$p.v = (function() {
  return $f_sc_Iterable__toString__T(this);
});
$p.fd = (function(f) {
  $f_sc_IterableOnceOps__foreach__F1__V(this, f);
});
$p.dc = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.A = (function() {
  return (this.cr.length | 0);
});
$p.K = (function(idx) {
  return this.cr[idx];
});
$p.dh = (function() {
  return "WrappedVarArgs";
});
$p.g = (function(v1) {
  return this.K((v1 | 0));
});
var $d_sjsr_WrappedVarArgs = new $TypeData().i($c_sjsr_WrappedVarArgs, "scala.scalajs.runtime.WrappedVarArgs", ({
  aX: 1,
  ay: 1,
  j: 1,
  k: 1,
  s: 1,
  r: 1,
  q: 1,
  M: 1,
  i: 1,
  y: 1,
  t: 1,
  h: 1,
  B: 1,
  P: 1,
  O: 1,
  A: 1,
  p: 1,
  az: 1,
  Q: 1,
  K: 1,
  L: 1,
  a: 1
}));
/** @constructor */
function $c_sci_List() {
}
$p = $c_sci_List.prototype = new $h_sci_AbstractSeq();
$p.constructor = $c_sci_List;
/** @constructor */
function $h_sci_List() {
}
$h_sci_List.prototype = $p;
$p.K = (function(n) {
  return $f_sc_LinearSeqOps__apply__I__O(this, n);
});
$p.cn = (function() {
  return "LinearSeq";
});
$p.bg = (function() {
  return (this === $m_sci_Nil$());
});
$p.fd = (function(f) {
  var these = this;
  while ((!these.bg())) {
    f.g(these.dl());
    these.dw();
  }
});
$p.A = (function() {
  var these = this;
  var len = 0;
  while ((!these.bg())) {
    len = ((1 + len) | 0);
    these.dw();
  }
  return len;
});
$p.dh = (function() {
  return "List";
});
$p.gl = (function(n) {
  return $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq(this, n, this);
});
$p.g = (function(v1) {
  return $f_sc_LinearSeqOps__apply__I__O(this, (v1 | 0));
});
function $isArrayOf_sci_List(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.N)));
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
$p.cj = (function() {
  return 0;
});
$p.bi = (function() {
  return "Nil";
});
$p.ck = (function(n) {
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
$p.dl = (function() {
  throw new $c_ju_NoSuchElementException("head of empty list");
});
$p.dw = (function() {
  throw new $c_jl_UnsupportedOperationException("tail of empty list");
});
$p.aK = (function() {
  return 0;
});
$p.ab = (function() {
  return $m_sc_Iterator$().cq;
});
$p.gy = (function() {
  this.dl();
});
$p.hq = (function() {
  this.dw();
});
var $d_sci_Nil$ = new $TypeData().i($c_sci_Nil$, "scala.collection.immutable.Nil$", ({
  aC: 1,
  N: 1,
  ax: 1,
  I: 1,
  z: 1,
  j: 1,
  k: 1,
  s: 1,
  r: 1,
  q: 1,
  i: 1,
  y: 1,
  t: 1,
  h: 1,
  B: 1,
  M: 1,
  P: 1,
  O: 1,
  ar: 1,
  aq: 1,
  aB: 1,
  aA: 1,
  K: 1,
  L: 1,
  au: 1,
  Q: 1,
  a: 1,
  aw: 1,
  n: 1
}));
var $n_sci_Nil$;
function $m_sci_Nil$() {
  if ((!$n_sci_Nil$)) {
    $n_sci_Nil$ = new $c_sci_Nil$();
  }
  return $n_sci_Nil$;
}
function $ct_scm_StringBuilder__jl_StringBuilder__($thiz, underlying) {
  $thiz.a3 = underlying;
  return $thiz;
}
function $ct_scm_StringBuilder__($thiz) {
  $ct_scm_StringBuilder__jl_StringBuilder__($thiz, new $c_jl_StringBuilder());
  return $thiz;
}
/** @constructor */
function $c_scm_StringBuilder() {
  this.a3 = null;
}
$p = $c_scm_StringBuilder.prototype = new $h_scm_AbstractSeq();
$p.constructor = $c_scm_StringBuilder;
/** @constructor */
function $h_scm_StringBuilder() {
}
$h_scm_StringBuilder.prototype = $p;
$p.ab = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(new $c_sc_IndexedSeqView$Id(this));
});
$p.cn = (function() {
  return "IndexedSeq";
});
$p.A = (function() {
  return this.a3.A();
});
$p.aK = (function() {
  return this.a3.A();
});
$p.v = (function() {
  return this.a3.p;
});
$p.K = (function(i) {
  return $bC(this.a3.f8(i));
});
$p.g = (function(v1) {
  var i = (v1 | 0);
  return $bC(this.a3.f8(i));
});
var $d_scm_StringBuilder = new $TypeData().i($c_scm_StringBuilder, "scala.collection.mutable.StringBuilder", ({
  aO: 1,
  aD: 1,
  I: 1,
  z: 1,
  j: 1,
  k: 1,
  s: 1,
  r: 1,
  q: 1,
  i: 1,
  y: 1,
  t: 1,
  h: 1,
  B: 1,
  aK: 1,
  x: 1,
  aG: 1,
  aN: 1,
  aM: 1,
  aF: 1,
  aH: 1,
  aE: 1,
  aL: 1,
  A: 1,
  p: 1,
  aJ: 1,
  aI: 1,
  w: 1,
  a: 1
}));
let $e_sketch = (function(arg) {
  $m_Lsketches_paintings_one\uff3fline_OneLine$package$().gZ(arg);
});
export { $e_sketch as sketch };
