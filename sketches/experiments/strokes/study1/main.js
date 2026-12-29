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
        return null.hy();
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
    return instance.hz(x0);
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
$p.y = (function() {
  var i = this.S();
  return (($objectClassName(this) + "@") + (i >>> 0.0).toString(16));
});
$p.toString = (function() {
  return this.y();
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
  return $m_RTLong$().gY(alo, ahi, blo, bhi);
}
function $s_RTLong__remainder__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().gX(alo, ahi, blo, bhi);
}
function $s_RTLong__divideUnsigned__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().g8(alo, ahi, blo, bhi);
}
function $s_RTLong__divide__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().g7(alo, ahi, blo, bhi);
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
  return $m_RTLong$().fy(lo, hi);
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
$p.fy = (function(lo, hi) {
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
$p.g7 = (function(alo, ahi, blo, bhi) {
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
$p.g8 = (function(alo, ahi, blo, bhi) {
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
$p.gX = (function(alo, ahi, blo, bhi) {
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
$p.gY = (function(alo, ahi, blo, bhi) {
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
  var it = $thiz.ae();
  while (it.a0()) {
    f.j(it.T());
  }
}
function $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, start, sep, end) {
  return (($thiz.aK() === 0) ? (("" + start) + end) : $thiz.d9($ct_scm_StringBuilder__(new $c_scm_StringBuilder()), start, sep, end).a3.t);
}
function $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder($thiz, b, start, sep, end) {
  var jsb = b.a3;
  if ((start.length !== 0)) {
    jsb.t = (("" + jsb.t) + start);
  }
  var it = $thiz.ae();
  if (it.a0()) {
    var obj = it.T();
    jsb.t = (("" + jsb.t) + obj);
    while (it.a0()) {
      if ((sep.length !== 0)) {
        jsb.t = (("" + jsb.t) + sep);
      }
      var obj$1 = it.T();
      jsb.t = (("" + jsb.t) + obj$1);
    }
  }
  if ((end.length !== 0)) {
    jsb.t = (("" + jsb.t) + end);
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
$p.gA = (function(lv_$_lo, lv_$_hi) {
  return ((lv_$_hi === (lv_$_lo >> 31)) ? lv_$_lo : (lv_$_lo ^ lv_$_hi));
});
$p.g9 = (function(dv) {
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
$p.G = (function(x) {
  if ((x === null)) {
    return 0;
  } else if (((typeof x) === "number")) {
    return this.g9((+x));
  } else if ((x instanceof $Long)) {
    var $x_1 = $uJ(x);
    return this.gA($x_1.l, $x_1.h);
  } else {
    return $dp_hashCode__I(x);
  }
});
$p.gw = (function(n) {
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
$p.n = (function(hash, data) {
  var h = this.fn(hash, data);
  var i = h;
  h = ((i << 13) | ((i >>> 19) | 0));
  return ((Math.imul(5, h) - 430675100) | 0);
});
$p.fn = (function(hash, data) {
  var k = data;
  k = Math.imul((-862048943), k);
  var i = k;
  k = ((i << 15) | ((i >>> 17) | 0));
  k = Math.imul(461845907, k);
  return (hash ^ k);
});
$p.Z = (function(hash, length) {
  return this.c8((hash ^ length));
});
$p.c8 = (function(hash) {
  var h = hash;
  h = (h ^ ((h >>> 16) | 0));
  h = Math.imul((-2048144789), h);
  h = (h ^ ((h >>> 13) | 0));
  h = Math.imul((-1028477387), h);
  h = (h ^ ((h >>> 16) | 0));
  return h;
});
$p.dk = (function(x, seed, ignorePrefix) {
  var arr = x.c6();
  if ((arr === 0)) {
    return ((!ignorePrefix) ? $f_T__hashCode__I(x.bg()) : seed);
  } else {
    var h = seed;
    if ((!ignorePrefix)) {
      h = this.n(h, $f_T__hashCode__I(x.bg()));
    }
    var i = 0;
    while ((i < arr)) {
      h = this.n(h, $m_sr_Statics$().G(x.c7(i)));
      i = ((1 + i) | 0);
    }
    return this.Z(h, arr);
  }
});
$p.hr = (function(xs, seed) {
  var a = 0;
  var b = 0;
  var n = 0;
  var c = 1;
  var iterator = xs.ae();
  while (iterator.a0()) {
    var x = iterator.T();
    var h = $m_sr_Statics$().G(x);
    a = ((a + h) | 0);
    b = (b ^ h);
    c = Math.imul(c, (1 | h));
    n = ((1 + n) | 0);
  }
  var h$2 = seed;
  h$2 = this.n(h$2, a);
  h$2 = this.n(h$2, b);
  h$2 = this.fn(h$2, c);
  return this.Z(h$2, n);
});
$p.gM = (function(xs, seed) {
  var it = xs.ae();
  var h = seed;
  if ((!it.a0())) {
    return this.Z(h, 0);
  }
  var x0 = it.T();
  if ((!it.a0())) {
    return this.Z(this.n(h, $m_sr_Statics$().G(x0)), 1);
  }
  var x1 = it.T();
  var initial = $m_sr_Statics$().G(x0);
  h = this.n(h, initial);
  var h0 = h;
  var prev = $m_sr_Statics$().G(x1);
  var rangeDiff = ((prev - initial) | 0);
  var i = 2;
  while (it.a0()) {
    h = this.n(h, prev);
    var hash = $m_sr_Statics$().G(it.T());
    if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
      h = this.n(h, hash);
      i = ((1 + i) | 0);
      while (it.a0()) {
        h = this.n(h, $m_sr_Statics$().G(it.T()));
        i = ((1 + i) | 0);
      }
      return this.Z(h, i);
    }
    prev = hash;
    i = ((1 + i) | 0);
  }
  return this.c8(this.n(this.n(h0, rangeDiff), prev));
});
$p.gW = (function(start, step, last, seed) {
  return this.c8(this.n(this.n(this.n(seed, start), step), last));
});
$p.gs = (function(a, seed) {
  var h = seed;
  var l = a.B();
  switch (l) {
    case 0: {
      return this.Z(h, 0);
      break;
    }
    case 1: {
      return this.Z(this.n(h, $m_sr_Statics$().G(a.N(0))), 1);
      break;
    }
    default: {
      var initial = $m_sr_Statics$().G(a.N(0));
      h = this.n(h, initial);
      var h0 = h;
      var prev = $m_sr_Statics$().G(a.N(1));
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.n(h, prev);
        var hash = $m_sr_Statics$().G(a.N(i));
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.n(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.n(h, $m_sr_Statics$().G(a.N(i)));
            i = ((1 + i) | 0);
          }
          return this.Z(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.c8(this.n(this.n(h0, rangeDiff), prev));
    }
  }
});
$p.gz = (function(xs, seed) {
  var n = 0;
  var h = seed;
  var rangeState = 0;
  var rangeDiff = 0;
  var prev = 0;
  var initial = 0;
  var elems = xs;
  while ((!elems.bd())) {
    elems.dh();
  }
  return ((rangeState === 2) ? this.gW(initial, rangeDiff, prev, seed) : this.Z(h, n));
});
/** @constructor */
function $c_Lsketches_experiments_strokes_study1_StrokeStudy1$package$() {
  this.dB = 0.0;
  this.dH = 0;
  this.aM = 0.0;
  this.bs = 0.0;
  this.ci = 0.0;
  this.cg = 0;
  this.dE = 0.0;
  this.dF = 0.0;
  this.dC = 0.0;
  this.dD = 0.0;
  this.dL = 0.0;
  this.cf = 0.0;
  this.dG = 0;
  this.dJ = 0;
  this.dI = 0.0;
  this.dK = 0.0;
  this.ch = 0.0;
  this.dM = 0.0;
  this.dN = null;
  $n_Lsketches_experiments_strokes_study1_StrokeStudy1$package$ = this;
  this.dB = 0.84;
  this.dH = 20;
  this.aM = 0.0;
  this.bs = 0.04;
  this.ci = 0.5;
  this.cg = 2;
  this.dE = 0.25;
  this.dF = 0.1;
  this.dC = 0.1;
  this.dD = 0.0;
  this.dL = 2.356194490192345;
  this.cf = 0.0;
  this.dG = 1;
  this.dJ = 4;
  this.dI = 0.001;
  this.dK = 0.006;
  this.ch = 120.0;
  this.dM = 8.0;
  var p = new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("");
  var ret = new $c_Ltrivalibs_graphics_shader_dsl_ReturnEmitter();
  var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
  var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().s;
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().s = reg;
  try {
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var cell = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "cell");
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var t = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "t");
    var $x_3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
    var p$proxy1 = $m_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$().ca(cell);
    var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy1 = $m_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$().c3();
    var s$proxy1 = WgslFn$_this.bc(fn$proxy1, p$proxy1);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var $x_2 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy1);
    var v$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().bX(cell, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_vec2$().Q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(0.0)));
    var p$proxy2 = $m_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$().ca(v$proxy1);
    var WgslFn$_this$2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy2 = $m_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$().c3();
    var s$proxy2 = WgslFn$_this$2.bc(fn$proxy2, p$proxy2);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var bottomRow = $x_3.c5($x_2, $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy2), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(t));
    var $x_5 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$();
    var v$proxy2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().bX(cell, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_vec2$().Q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(1.0)));
    var p$proxy4 = $m_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$().ca(v$proxy2);
    var WgslFn$_this$3 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy3 = $m_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$().c3();
    var s$proxy3 = WgslFn$_this$3.bc(fn$proxy3, p$proxy4);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var $x_4 = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy3);
    var v$proxy3 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().bX(cell, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), $m_Ltrivalibs_graphics_math_gpu_vec2$().Q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(1.0)));
    var p$proxy5 = $m_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$().ca(v$proxy3);
    var WgslFn$_this$4 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy4 = $m_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$().c3();
    var s$proxy4 = WgslFn$_this$4.bc(fn$proxy4, p$proxy5);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    var topRow = $x_5.c5($x_4, $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy4), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(t));
    var x0 = cell.M($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gi(p.r("cellPos"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$()));
    var x1 = t.M($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gk(p.r("cellPos"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$()));
    var x2 = ret.fS($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().c5(bottomRow, topRow, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().au(t)));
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
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().s = prev;
  }
  this.dN = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("grain", (("fn grain(cellPos: vec2<f32>) -> f32 {\n" + $x_1) + "\n}"), reg.ap);
}
$p = $c_Lsketches_experiments_strokes_study1_StrokeStudy1$package$.prototype = new $h_O();
$p.constructor = $c_Lsketches_experiments_strokes_study1_StrokeStudy1$package$;
/** @constructor */
function $h_Lsketches_experiments_strokes_study1_StrokeStudy1$package$() {
}
$h_Lsketches_experiments_strokes_study1_StrokeStudy1$package$.prototype = $p;
$p.ht = (function(uv, aspect) {
  return $m_Ltrivalibs_graphics_math_gpu_vec2$().Q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().b9($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(uv), aspect), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().au(uv));
});
$p.fZ = (function(canvasPos, aspect) {
  return $m_Ltrivalibs_graphics_math_gpu_vec2$().Q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().d7($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(canvasPos), aspect), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().au(canvasPos));
});
$p.f8 = (function(canvasPos) {
  var threadFreq = (6.283185307179586 * $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().ch);
  var $x_2 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
  var $x_1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$();
  var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
  var fn$proxy5 = $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().dN;
  var a1$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().fN(canvasPos, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), ($m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().ch * $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().dM));
  var s$proxy5 = WgslFn$_this.bc(fn$proxy5, a1$proxy1);
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $x_2.fK($x_1.d8($ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy5), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bW($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().b9($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().de($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fw($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bW($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(canvasPos), threadFreq))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().de($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fw($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bW($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().au(canvasPos), threadFreq)))), 0.6)), 1.6);
});
$p.he = (function(aspect) {
  var line = new $c_Ltrivalibs_graphics_geometry_Line($m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().bs, 0.0, (void 0));
  var end = $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().dH;
  var isEmpty = (end <= 0);
  var scala$collection$immutable$Range$$lastElement = ((end - 1) | 0);
  if ((!isEmpty)) {
    var i = 0;
    while (true) {
      line.fO(new $c_Ltrivalibs_graphics_math_cpu_Vec2(($m_Ltrivalibs_utils_random_random$package$().aL($m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().aM, (1.0 - $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().aM)) * aspect), $m_Ltrivalibs_utils_random_random$package$().aL($m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().aM, (1.0 - $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().aM))), $m_Ltrivalibs_utils_random_random$package$().aL($m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().bs, $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().ci));
      if ((i === scala$collection$immutable$Range$$lastElement)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  var line$1 = new $c_Ltrivalibs_graphics_geometry_Line(line.O, line.H, line.V);
  var n = (line.k.length | 0);
  var i$1 = 0;
  while ((i$1 < n)) {
    if ((i$1 !== 0)) {
      line.k[((i$1 - 1) | 0)];
    }
    var next = ((i$1 === ((n - 1) | 0)) ? null : line.k[((1 + i$1) | 0)]);
    var x1 = line.k[i$1];
    if ((next === null)) {
      var res = [new $c_Ltrivalibs_graphics_geometry_LineVertex(x1.i, x1.g, x1.h, x1.e, x1.l)];
    } else {
      var verts = [new $c_Ltrivalibs_graphics_geometry_LineVertex(x1.i, x1.g, 0.0, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0), (void 0))];
      var end$1 = $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().cg;
      if ((!(end$1 < 1))) {
        var i$2 = 1;
        while (true) {
          var x0$1 = i$2;
          var t = (x0$1 / ((1 + $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().cg) | 0));
          var v = x1.i;
          var b = next.i;
          var a$proxy3 = new $c_Ltrivalibs_graphics_geometry_LineVertex(new $c_Ltrivalibs_graphics_math_cpu_Vec2(((v.a * (1.0 - t)) + (b.a * t)), ((v.b * (1.0 - t)) + (b.b * t))), $m_Ltrivalibs_utils_random_random$package$().aL($m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().bs, $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().ci), 0.0, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0), (void 0));
          verts.push(a$proxy3);
          if ((i$2 === end$1)) {
            break;
          }
          i$2 = ((1 + i$2) | 0);
        }
      }
      var res = verts;
    }
    var j = 0;
    while ((j < (res.length | 0))) {
      line$1.E(res[j]);
      j = ((1 + j) | 0);
    }
    i$1 = ((1 + i$1) | 0);
  }
  var cleaned = line$1.g1($m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().dE, $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().dF, $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().dC, $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().dD, $m_Ltrivalibs_graphics_math_LerpBy$unitLerp$());
  var fragments = [];
  var array = cleaned.hd($m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().dL);
  var len = (array.length | 0);
  var i$3 = 0;
  while ((i$3 < len)) {
    var x0$2 = array[i$3];
    var a$proxy4 = (($m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().cf > 0.0) ? x0$2.gF($m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().cf, false) : x0$2);
    fragments.push(a$proxy4);
    i$3 = ((1 + i$3) | 0);
  }
  return $m_Ltrivalibs_graphics_geometry_Line$().hj(fragments, $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().dJ, $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().dI, $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().dK, null, $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().dG);
});
$p.hf = (function(canvas) {
  $m_Ltrivalibs_graphics_painter_Painter$().gt(canvas, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((p$4) => {
    var x = $m_Ltrivalibs_utils_random_random$package$().gU();
    var y = $m_Ltrivalibs_utils_random_random$package$().aL(0.35, 0.95);
    var z = $m_Ltrivalibs_utils_random_random$package$().aL(0.2, 0.7);
    var x$1 = 0.0;
    var y$1 = 0.0;
    var z$1 = 0.0;
    x$1 = x;
    y$1 = y;
    z$1 = z;
    var h = x$1;
    var s = y$1;
    var v = z$1;
    var x$2 = 0.0;
    var y$2 = 0.0;
    var z$2 = 0.0;
    x$2 = 0.0;
    y$2 = 0.0;
    z$2 = 0.0;
    var p$proxy10 = (h + 0.0);
    var p$proxy11 = ((6.0 * (p$proxy10 - (+Math.floor(p$proxy10)))) - 3.0);
    var p$proxy12 = ((+Math.abs(p$proxy11)) - 1.0);
    var t = ((p$proxy12 < 0.0) ? 0.0 : ((p$proxy12 > 1.0) ? 1.0 : p$proxy12));
    x$2 = (v * (1.0 + ((((t * t) * (3.0 - (2.0 * t))) - 1.0) * s)));
    var p$proxy13 = (h + 0.6666666666666666);
    var p$proxy14 = ((6.0 * (p$proxy13 - (+Math.floor(p$proxy13)))) - 3.0);
    var p$proxy15 = ((+Math.abs(p$proxy14)) - 1.0);
    var t$2 = ((p$proxy15 < 0.0) ? 0.0 : ((p$proxy15 > 1.0) ? 1.0 : p$proxy15));
    y$2 = (v * (1.0 + ((((t$2 * t$2) * (3.0 - (2.0 * t$2))) - 1.0) * s)));
    var p$proxy16 = (h + 0.3333333333333333);
    var p$proxy17 = ((6.0 * (p$proxy16 - (+Math.floor(p$proxy16)))) - 3.0);
    var p$proxy18 = ((+Math.abs(p$proxy17)) - 1.0);
    var t$3 = ((p$proxy18 < 0.0) ? 0.0 : ((p$proxy18 > 1.0) ? 1.0 : p$proxy18));
    z$2 = (v * (1.0 + ((((t$3 * t$3) * (3.0 - (2.0 * t$3))) - 1.0) * s)));
    var v$1 = $m_Ltrivalibs_utils_random_random$package$().gV();
    var x$3 = (100.0 * v$1.a);
    var y$3 = (100.0 * v$1.b);
    var x$4 = 0.0;
    var y$4 = 0.0;
    x$4 = x$3;
    y$4 = y$3;
    var program = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
    var ctx = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().s;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().s = reg;
    try {
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var weave = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "weave");
      var x0 = weave.M($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().gy($m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().f8($m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().ht(ctx.ac.r("uv"), ctx.cY.r("aspect"))), 0.81, 1.0));
      var AssignTarget_this = ctx.bU.af("color");
      var $x_3 = $m_Ltrivalibs_graphics_math_gpu_vec4$();
      var $x_2 = $m_Ltrivalibs_graphics_math_gpu_vec3$();
      var e$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().fM($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().bW(weave, 0.7), 0.3);
      var L$proxy1 = $m_Ltrivalibs_graphics_math_gpu_LeftScalar$().gn();
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var value$proxy1 = $x_3.Q($x_2.fT(L$proxy1.hx((((("(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ar($m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().dB)) + " * ") + e$proxy1.c) + ")"))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1 = (((("  " + AssignTarget_this.Y) + " = ") + value$proxy1.c) + ";");
      var array = [x0, x1];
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().s = prev;
    }
    program.b8 = $x_1;
    var array$1 = reg.ap;
    var len = (array$1.length | 0);
    var i$1 = 0;
    while ((i$1 < len)) {
      $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
      i$1 = ((1 + i$1) | 0);
    }
    var b = program.b8;
    var helperFns$proxy1 = program.c4();
    var attribs = $m_Ltrivalibs_graphics_shader_SchemaFields$().cU;
    var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().cW;
    var varyings = $m_Ltrivalibs_graphics_shader_SchemaFields$().cV;
    var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().bT;
    var f$proxy1 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy1.x("aspect", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 2);
    var bgShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$4, attribs, vertBuiltinIn, varyings, fragOut, f$proxy1, new $c_Ltrivalibs_graphics_shader_SchemaFields(), "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b, helperFns$proxy1, true);
    var program$2 = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx$1 = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$1 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$1 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().s;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().s = reg$1;
    try {
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var pos = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "pos");
      var x0$2 = pos.M($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().gh($m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().fZ(ctx$1.aq.r("position"), ctx$1.eD.r("aspect")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$()));
      var AssignTarget_this$1 = ctx$1.aG.af("uv");
      var value$proxy3 = ctx$1.aq.r("uv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1$1 = (((("  " + AssignTarget_this$1.Y) + " = ") + value$proxy3.c) + ";");
      var AssignTarget_this$2 = ctx$1.aG.af("localUv");
      var value$proxy5 = ctx$1.aq.r("localUv");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x2 = (((("  " + AssignTarget_this$2.Y) + " = ") + value$proxy5.c) + ";");
      var AssignTarget_this$3 = ctx$1.aG.af("canvasPos");
      var value$proxy7 = ctx$1.aq.r("position");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x3 = (((("  " + AssignTarget_this$3.Y) + " = ") + value$proxy7.c) + ";");
      var AssignTarget_this$4 = ctx$1.aG.af("cross");
      var uvY$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().au(ctx$1.aq.r("uv"));
      var width$proxy1 = ctx$1.aq.r("width");
      var value$proxy9 = $m_Ltrivalibs_graphics_math_gpu_vec2$().Q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().b9(uvY$proxy1, width$proxy1), width$proxy1);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x4 = (((("  " + AssignTarget_this$4.Y) + " = ") + value$proxy9.c) + ";");
      var AssignTarget_this$5 = ctx$1.aG.eE;
      var value$proxy11 = $m_Ltrivalibs_graphics_math_gpu_vec4$().fQ($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(pos), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().hp($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().au(pos)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(0.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x5 = (((("  " + AssignTarget_this$5.Y) + " = ") + value$proxy11.c) + ";");
      var array$2 = [x0$2, x1$1, x2, x3, x4, x5];
      var out$1 = [];
      var i$2 = 0;
      while ((i$2 < (array$2.length | 0))) {
        var idx$1 = i$2;
        var p$1 = array$2[idx$1];
        if ((p$1.length > 0)) {
          out$1.push(p$1);
        }
        i$2 = ((1 + i$2) | 0);
      }
      var $x_4 = out$1.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().s = prev$1;
    }
    program$2.d4 = $x_4;
    var array$3 = reg$1.ap;
    var len$1 = (array$3.length | 0);
    var i$3 = 0;
    while ((i$3 < len$1)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$2, array$3[i$3]);
      i$3 = ((1 + i$3) | 0);
    }
    var ctx$2 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().s;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().s = reg$2;
    try {
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var v$3 = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "v");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var base = new $c_Ltrivalibs_graphics_math_gpu_VarExpr("base");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var edgeFade = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "edgeFade");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var weave$1 = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "weave");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var alpha = $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(new $c_Ltrivalibs_graphics_math_gpu_LetExpr(), "alpha");
      var cross$proxy1 = ctx$2.ac.r("cross");
      var x0$4 = v$3.M($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().d7($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(cross$proxy1), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().au(cross$proxy1)));
      var x1$2 = base.M($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().de($m_Ltrivalibs_graphics_shader_lib_noise_Simplex$().gc($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$().bX($m_Ltrivalibs_graphics_math_gpu_vec2$().Q($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(ctx$2.ac.r("uv")), v$3), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$(), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("vec2<f32>(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ar(x$4)) + ", ") + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ar(y$4)) + ")")))), ($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "4")), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().dt(2.2), $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().dt(0.8), null)));
      var x2$1 = base.M($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().dj(base, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(0.9)));
      var x3$1 = edgeFade.M($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().d8($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().dj($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().f4($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fc($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(ctx$2.ac.r("localUv")))), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(13.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().dj($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().f4($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().fc(v$3)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(10.0))));
      var x4$1 = weave$1.M($m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().f8(ctx$2.ac.r("canvasPos")));
      var x5$1 = alpha.M($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().b9($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().g0($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$().fL(base, edgeFade)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().hc($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$().U(ctx$2.ac.r("uv")), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(1.0), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(0.87))));
      var AssignTarget_this$6 = ctx$2.bU.af("color");
      var value$proxy13 = $m_Ltrivalibs_graphics_math_gpu_vec4$().Q(($m_Ltrivalibs_graphics_math_gpu_expr$package$(), $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("vec3<f32>(" + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ar(x$2)) + ", ") + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ar(y$2)) + ", ") + $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ar(z$2)) + ")"))), alpha);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x6 = (((("  " + AssignTarget_this$6.Y) + " = ") + value$proxy13.c) + ";");
      var array$4 = [x0$4, x1$2, x2$1, x3$1, x4$1, x5$1, x6];
      var out$2 = [];
      var i$4 = 0;
      while ((i$4 < (array$4.length | 0))) {
        var idx$2 = i$4;
        var p$2 = array$4[idx$2];
        if ((p$2.length > 0)) {
          out$2.push(p$2);
        }
        i$4 = ((1 + i$4) | 0);
      }
      var $x_5 = out$2.join("\n");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().s = prev$2;
    }
    program$2.d3 = $x_5;
    var array$5 = reg$2.ap;
    var len$2 = (array$5.length | 0);
    var i$5 = 0;
    while ((i$5 < len$2)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$2, array$5[i$5]);
      i$5 = ((1 + i$5) | 0);
    }
    var b$1 = program$2.d4;
    var b$2 = program$2.d3;
    var helperFns$proxy2 = program$2.c4();
    var f$proxy2 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy3 = f$proxy2.x("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy4 = f$proxy3.x("width", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$(), 0);
    var f$proxy5 = f$proxy4.x("length", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$(), 0);
    var f$proxy6 = f$proxy5.x("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy7 = f$proxy6.x("localUv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var vertBuiltinIn$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().eB;
    var f$proxy8 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy9 = f$proxy8.x("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy10 = f$proxy9.x("localUv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy11 = f$proxy10.x("canvasPos", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var f$proxy12 = f$proxy11.x("cross", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
    var fragOut$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bT;
    var f$proxy13 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy13.x("aspect", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$(), 1);
    var lineShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$4, f$proxy7, vertBuiltinIn$1, f$proxy12, fragOut$1, f$proxy13, new $c_Ltrivalibs_graphics_shader_SchemaFields(), b$1, b$2, helperFns$proxy2, false);
    var program$3 = new $c_Ltrivalibs_graphics_shader_dsl_LayerProgram();
    var ctx$3 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$3 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$3 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().s;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().s = reg$3;
    try {
      var AssignTarget_this$7 = ctx$3.bU.af("color");
      var tex = $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), "src");
      var uv = ctx$3.ac.r("uv");
      var sampler = ctx$3.cY.r("samp");
      var value$proxy15 = $m_Ltrivalibs_graphics_math_gpu_expr$package$().fR(tex, uv, sampler);
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var $x_6 = (((("  " + AssignTarget_this$7.Y) + " = ") + value$proxy15.c) + ";");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().s = prev$3;
    }
    program$3.b8 = $x_6;
    var array$6 = reg$3.ap;
    var len$3 = (array$6.length | 0);
    var i$6 = 0;
    while ((i$6 < len$3)) {
      $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program$3, array$6[i$6]);
      i$6 = ((1 + i$6) | 0);
    }
    var b$3 = program$3.b8;
    var helperFns$proxy3 = program$3.c4();
    var attribs$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cU;
    var vertBuiltinIn$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cW;
    var varyings$1 = $m_Ltrivalibs_graphics_shader_SchemaFields$().cV;
    var fragOut$2 = $m_Ltrivalibs_graphics_shader_SchemaFields$().bT;
    var f$proxy14 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy14.x("samp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$(), 2);
    var f$proxy15 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy15.x("src", ($m_Ltrivalibs_graphics_shader_SchemaFields$(), $m_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$()), 2);
    var canvasShade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$4, attribs$1, vertBuiltinIn$2, varyings$1, fragOut$2, f$proxy14, f$proxy15, "  let x = f32((in.vertex_index << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(in.vertex_index & 2u) * 2.0 - 1.0;\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  out.position = vec4f(x, y, 0.0, 1.0);", b$3, helperFns$proxy3, true);
    var uAspect = $m_Ltrivalibs_graphics_buffers_BufferBinding$().gJ(p$4.f, 1);
    var geometries$1 = $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().he((p$4.dv() / p$4.di()));
    var form = p$4.gj((void 0), (void 0), geometries$1, (void 0), "triangle-strip", (void 0));
    var blendState$1 = new ($a_Ltrivalibs_graphics_painter_BlendState())(new ($a_Ltrivalibs_graphics_painter_BlendFn())("one", "zero", "add"), new ($a_Ltrivalibs_graphics_painter_BlendFn())("one", "one-minus-src-alpha", "add"));
    var Bindable_this = p$4.h9(form, lineShade, (void 0), blendState$1);
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_BindPair("aspect", uAspect).aP);
    var clearColor$1 = $m_Ltrivalibs_graphics_math_cpu_Vec4$().hm().j(new $c_T4(0.0, 0.0, 0.0, 0.0));
    var strokePanel = p$4.fq((void 0), (void 0), clearColor$1, (void 0), true, (void 0), (void 0), (void 0), (void 0), Bindable_this, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
    var Bindable_this$5 = p$4.fj(bgShade, (void 0), (void 0), (void 0));
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$5, 0, new $c_Ltrivalibs_graphics_painter_BindPair("aspect", uAspect).aP);
    var Bindable_this$9 = p$4.fj(canvasShade, $m_Ltrivalibs_graphics_painter_BlendState$().dY, (void 0), (void 0));
    var e1$proxy3 = new $c_Ltrivalibs_graphics_painter_BindPair("src", strokePanel);
    var e2$proxy1 = new $c_Ltrivalibs_graphics_painter_BindPair("samp", $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler(p$4));
    $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V(Bindable_this$9, 0, new $c_Ltrivalibs_graphics_painter_PanelBinding(e1$proxy3.aP, 0, (-1), false));
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this$9, 0, e2$proxy1.aP);
    var layers$2 = [Bindable_this$5, Bindable_this$9];
    var canvasPanel = p$4.fq((void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), layers$2, (void 0), (void 0), (void 0), (void 0), (void 0));
    p$4.gK(new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((p$4$1) => ((v1$2, v2$2) => {
      var w = (+v1$2);
      var h$1 = (+v2$2);
      var value$proxy18 = (w / h$1);
      var a = uAspect.cj;
      a[0] = value$proxy18;
      uAspect.hs();
      $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(p$4$1, strokePanel);
      $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(p$4$1, canvasPanel);
      p$4$1.ha(canvasPanel);
    }))(p$4)));
  })));
});
var $d_Lsketches_experiments_strokes_study1_StrokeStudy1$package$ = new $TypeData().i($c_Lsketches_experiments_strokes_study1_StrokeStudy1$package$, "sketches.experiments.strokes.study1.StrokeStudy1$package$", ({
  b0: 1
}));
var $n_Lsketches_experiments_strokes_study1_StrokeStudy1$package$;
function $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$() {
  if ((!$n_Lsketches_experiments_strokes_study1_StrokeStudy1$package$)) {
    $n_Lsketches_experiments_strokes_study1_StrokeStudy1$package$ = new $c_Lsketches_experiments_strokes_study1_StrokeStudy1$package$();
  }
  return $n_Lsketches_experiments_strokes_study1_StrokeStudy1$package$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_buffers_BufferBinding(data, device) {
  this.cj = null;
  this.dO = null;
  this.ck = null;
  this.cj = data;
  this.dO = device;
  var value = (data.byteLength | 0);
  var $x_1 = device.createBuffer(({
    "size": value,
    "usage": 72
  }));
  this.ck = $x_1;
}
$p = $c_Ltrivalibs_graphics_buffers_BufferBinding.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_buffers_BufferBinding;
/** @constructor */
function $h_Ltrivalibs_graphics_buffers_BufferBinding() {
}
$h_Ltrivalibs_graphics_buffers_BufferBinding.prototype = $p;
$p.hs = (function() {
  this.dO.queue.writeBuffer(this.ck, 0.0, this.cj.buffer);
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
$p.gJ = (function(device, floats) {
  return new $c_Ltrivalibs_graphics_buffers_BufferBinding($p_Ltrivalibs_graphics_buffers_BufferBinding$__allocate__I__Ltrivalibs_graphics_buffers_F32Array(this, floats), device);
});
var $d_Ltrivalibs_graphics_buffers_BufferBinding$ = new $TypeData().i($c_Ltrivalibs_graphics_buffers_BufferBinding$, "trivalibs.graphics.buffers.BufferBinding$", ({
  b1: 1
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
  this.dP = null;
  this.dQ = 0;
  this.dP = data;
  this.dQ = length;
}
$p = $c_Ltrivalibs_graphics_buffers_VertexArray.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_buffers_VertexArray;
/** @constructor */
function $h_Ltrivalibs_graphics_buffers_VertexArray() {
}
$h_Ltrivalibs_graphics_buffers_VertexArray.prototype = $p;
var $d_Ltrivalibs_graphics_buffers_VertexArray = new $TypeData().i($c_Ltrivalibs_graphics_buffers_VertexArray, "trivalibs.graphics.buffers.VertexArray", ({
  b2: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_BufferedGeometry(vertices, indices) {
  this.cl = null;
  this.bt = null;
  this.cl = vertices;
  this.bt = indices;
}
$p = $c_Ltrivalibs_graphics_geometry_BufferedGeometry.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_BufferedGeometry;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_BufferedGeometry() {
}
$h_Ltrivalibs_graphics_geometry_BufferedGeometry.prototype = $p;
var $d_Ltrivalibs_graphics_geometry_BufferedGeometry = new $TypeData().i($c_Ltrivalibs_graphics_geometry_BufferedGeometry, "trivalibs.graphics.geometry.BufferedGeometry", ({
  b3: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_geometry_Line(defaultWidth, lenOffset, defaultData) {
  this.O = 0.0;
  this.H = 0.0;
  this.V = null;
  this.k = null;
  this.a4 = 0.0;
  this.dR = null;
  this.O = defaultWidth;
  this.H = lenOffset;
  this.V = defaultData;
  this.k = [];
  this.a4 = 0.0;
  this.dR = null;
}
$p = $c_Ltrivalibs_graphics_geometry_Line.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_Line;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_Line() {
}
$h_Ltrivalibs_graphics_geometry_Line.prototype = $p;
$p.fB = (function() {
  return (this.k.length | 0);
});
$p.q = (function(i) {
  return this.k[i];
});
$p.gg = (function() {
  return this.k[0];
});
$p.fi = (function() {
  return this.k[(((this.k.length | 0) - 1) | 0)];
});
$p.fO = (function(pos, width) {
  this.E(new $c_Ltrivalibs_graphics_geometry_LineVertex(pos, width, 0.0, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0), this.V));
});
$p.aI = (function(pos, width, data) {
  this.E(new $c_Ltrivalibs_graphics_geometry_LineVertex(pos, width, 0.0, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0), data));
});
$p.E = (function(vert) {
  var n = (this.k.length | 0);
  if ((n > 0)) {
    var prev = this.k[((n - 1) | 0)];
    prev.gP(vert.i);
    this.a4 = (this.a4 + prev.h);
    vert.e = prev.e;
  }
  this.k.push(vert);
});
$p.f5 = (function(vert) {
  var n = (this.k.length | 0);
  if ((n > 0)) {
    this.a4 = (this.a4 + this.k[((n - 1) | 0)].h);
  }
  this.k.push(vert);
});
$p.g1 = (function(minLenWidRatio, widthThreshold, angleThreshold, minLenFloor, x$5) {
  var elem = 0.0;
  elem = 0.0;
  var line = new $c_Ltrivalibs_graphics_geometry_Line(this.O, this.H, this.V);
  var n = (this.k.length | 0);
  var i = 0;
  while ((i < n)) {
    var prev = ((i === 0) ? null : this.k[((i - 1) | 0)]);
    var next = ((i === ((n - 1) | 0)) ? null : this.k[((1 + i) | 0)]);
    var x1 = this.k[i];
    if (((prev === null) || (next === null))) {
      var res = [new $c_Ltrivalibs_graphics_geometry_LineVertex(x1.i, x1.g, x1.h, x1.e, x1.l)];
    } else {
      var len = ((prev.h + x1.h) + elem);
      var avgWidth = (0.25 * ((prev.g + (2.0 * x1.g)) + next.g));
      var p$proxy2 = (avgWidth * minLenWidRatio);
      var minLen = (+Math.max(p$proxy2, minLenFloor));
      if ((len < minLen)) {
        elem = (elem + prev.h);
        var res = [];
      } else if (((prev.h + elem) < minLen)) {
        var dist = (x1.h - (len - minLen));
        elem = (-dist);
        var res = [$m_Ltrivalibs_graphics_geometry_line2d$package$().be(x1, next, (dist / x1.h), x$5)];
      } else {
        elem = 0.0;
        if ((prev.g === x1.g)) {
          var sameWidthPrev = true;
        } else {
          var p$proxy3 = (1.0 - (prev.g / x1.g));
          var sameWidthPrev = ((+Math.abs(p$proxy3)) < widthThreshold);
        }
        if ((x1.g === next.g)) {
          var sameWidthNext = true;
        } else {
          var p$proxy4 = (1.0 - (next.g / x1.g));
          var sameWidthNext = ((+Math.abs(p$proxy4)) < widthThreshold);
        }
        var v = prev.e;
        var other = x1.e;
        var sameDirection = ((1.0 - ((v.a * other.a) + (v.b * other.b))) < angleThreshold);
        var res = (((sameWidthPrev && sameWidthNext) && sameDirection) ? [] : [new $c_Ltrivalibs_graphics_geometry_LineVertex(x1.i, x1.g, x1.h, x1.e, x1.l)]);
      }
    }
    var j = 0;
    while ((j < (res.length | 0))) {
      line.E(res[j]);
      j = ((1 + j) | 0);
    }
    i = ((1 + i) | 0);
  }
  return line;
});
$p.gF = (function(factor, proximity) {
  var n = (this.k.length | 0);
  var out = new $c_Ltrivalibs_graphics_geometry_Line(this.O, this.H, this.V);
  var i = 0;
  while ((i < n)) {
    var this$1 = this.k[i];
    var copy = new $c_Ltrivalibs_graphics_geometry_LineVertex(this$1.i, this$1.g, this$1.h, this$1.e, this$1.l);
    var maxWidth = ((2.0 * $m_Ltrivalibs_graphics_geometry_line2d$package$().fl(this.k, i, proximity)) * factor);
    if ((maxWidth < copy.g)) {
      copy.g = maxWidth;
    }
    out.E(copy);
    i = ((1 + i) | 0);
  }
  return out;
});
$p.hd = (function(angleThreshold) {
  var lines = [];
  var cosThreshold = (+Math.cos(angleThreshold));
  var line = new $c_Ltrivalibs_graphics_geometry_Line(this.O, this.H, this.V);
  var prev = null;
  var offset = this.H;
  var i = 0;
  while ((i < (this.k.length | 0))) {
    var v = this.k[i];
    line.f5(new $c_Ltrivalibs_graphics_geometry_LineVertex(v.i, v.g, v.h, v.e, v.l));
    if ((prev !== null)) {
      var p = prev;
      var v$1 = v.e;
      var other = p.e;
      if ((((v$1.a * other.a) + (v$1.b * other.b)) <= cosThreshold)) {
        offset = (offset + line.a4);
        line.fi().e = p.e;
        lines.push(line);
        line = new $c_Ltrivalibs_graphics_geometry_Line(this.O, offset, this.V);
        line.f5(new $c_Ltrivalibs_graphics_geometry_LineVertex(v.i, v.g, v.h, v.e, v.l));
      }
    }
    prev = v;
    i = ((1 + i) | 0);
  }
  lines.push(line);
  return lines;
});
var $d_Ltrivalibs_graphics_geometry_Line = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Line, "trivalibs.graphics.geometry.Line", ({
  b4: 1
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
$p.hk = (function(line, smoothDepth, smoothAngleThreshold, smoothMinLength, totalLength, prevDirection, nextDirection, swapTextureOrientation, foldTreatment) {
  var clampInner = (foldTreatment === 1);
  var elem = new $c_Ltrivalibs_graphics_geometry_Line(line.O, 0.0, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0));
  var elem$1 = null;
  elem$1 = elem;
  var elem$2 = new $c_Ltrivalibs_graphics_geometry_Line(line.O, 0.0, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0));
  var elem$3 = null;
  elem$3 = elem$2;
  var elem$4 = line.H;
  var elem$5 = 0.0;
  elem$5 = elem$4;
  var src = line.k;
  var n = (src.length | 0);
  var i = 0;
  while ((i < n)) {
    var v = src[i];
    var hasPrev = (i > 0);
    var hasNext = (i < ((n - 1) | 0));
    var halfWidth = (0.5 * v.g);
    var nextNormal = $m_Ltrivalibs_graphics_geometry_line2d$package$().ft(v.e);
    var normal = nextNormal;
    var offset = halfWidth;
    if (hasPrev) {
      var prevDir = src[((i - 1) | 0)].e;
      if (((prevDir.a !== v.e.a) || (prevDir.b !== v.e.b))) {
        var prevNormal = $m_Ltrivalibs_graphics_geometry_line2d$package$().ft(prevDir);
        var x = (nextNormal.a + prevNormal.a);
        var y = (nextNormal.b + prevNormal.b);
        var x$1 = 0.0;
        var y$1 = 0.0;
        x$1 = x;
        y$1 = y;
        var p$proxy1 = ((x$1 * x$1) + (y$1 * y$1));
        var scalar = (+Math.sqrt(p$proxy1));
        normal = new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$1 / scalar), (y$1 / scalar));
        var v$1 = normal;
        var p$proxy5 = (halfWidth / ((v$1.a * prevNormal.a) + (v$1.b * prevNormal.b)));
        var other$proxy1 = (5.0 * halfWidth);
        offset = (+Math.min(p$proxy5, other$proxy1));
      }
    }
    var topOffset = offset;
    var bottomOffset = offset;
    var topUv = 0.0;
    var bottomUv = 1.0;
    if (((clampInner && hasPrev) && hasNext)) {
      var reach = $m_Ltrivalibs_graphics_geometry_line2d$package$().fl(src, i, false);
      if ((reach < offset)) {
        if (($m_Ltrivalibs_graphics_geometry_line2d$package$().bZ(src[((i - 1) | 0)].e, v.e) > 0.0)) {
          bottomOffset = reach;
          bottomUv = (0.5 + (reach / (2.0 * offset)));
        } else {
          topOffset = reach;
          topUv = (0.5 - (reach / (2.0 * offset)));
        }
      }
    }
    var v$2 = normal;
    var scalar$1 = topOffset;
    var x$5 = (v$2.a * scalar$1);
    var y$3 = (v$2.b * scalar$1);
    var x$6 = 0.0;
    var y$4 = 0.0;
    x$6 = x$5;
    y$4 = y$3;
    var other = v.i;
    var top = new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$6 + other.a), (y$4 + other.b));
    var v$3 = normal;
    var scalar$2 = (-bottomOffset);
    var x$8 = (v$3.a * scalar$2);
    var y$6 = (v$3.b * scalar$2);
    var x$9 = 0.0;
    var y$7 = 0.0;
    x$9 = x$8;
    y$7 = y$6;
    var other$1 = v.i;
    var bottom = new $c_Ltrivalibs_graphics_math_cpu_Vec2((x$9 + other$1.a), (y$7 + other$1.b));
    if ((!hasPrev)) {
      elem$1.aI(v.i, v.g, new $c_Ltrivalibs_graphics_math_cpu_Vec2(elem$5, 0.5));
      elem$3.aI(v.i, v.g, new $c_Ltrivalibs_graphics_math_cpu_Vec2(elem$5, 0.5));
      if ((prevDirection !== null)) {
        var x$13 = (-prevDirection.a);
        var y$9 = (-prevDirection.b);
        var x$14 = 0.0;
        var y$10 = 0.0;
        x$14 = x$13;
        y$10 = y$9;
        var other$2 = v.e;
        var x$15 = (x$14 + other$2.a);
        var y$11 = (y$10 + other$2.b);
        var x$16 = 0.0;
        var y$12 = 0.0;
        x$16 = x$15;
        y$12 = y$11;
        var p$proxy1$1 = ((x$16 * x$16) + (y$12 * y$12));
        var scalar$3 = (+Math.sqrt(p$proxy1$1));
        var x$17 = (x$16 / scalar$3);
        var y$13 = (y$12 / scalar$3);
        var x$18 = 0.0;
        var y$14 = 0.0;
        x$18 = x$17;
        y$14 = y$13;
        var other$3 = v.e;
        var c = (halfWidth / ((x$18 * other$3.a) + (y$14 * other$3.b)));
        var p$proxy6 = ((c * c) - (halfWidth * halfWidth));
        var a = (+Math.sqrt(p$proxy6));
        if ((a > 0.001)) {
          if (($m_Ltrivalibs_graphics_geometry_line2d$package$().bZ(v.e, prevDirection) > 0.0)) {
            var v$5 = top;
            var v$4 = v.e;
            var scalar$4 = (-a);
            var x$19 = (v$4.a * scalar$4);
            var y$15 = (v$4.b * scalar$4);
            var x$20 = 0.0;
            var y$16 = 0.0;
            x$20 = x$19;
            y$16 = y$15;
            top = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$5.a + x$20), (v$5.b + y$16));
            var v$7 = bottom;
            var v$6 = v.e;
            var x$22 = (v$6.a * a);
            var y$18 = (v$6.b * a);
            var x$23 = 0.0;
            var y$19 = 0.0;
            x$23 = x$22;
            y$19 = y$18;
            bottom = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$7.a + x$23), (v$7.b + y$19));
          } else {
            var v$9 = top;
            var v$8 = v.e;
            var x$25 = (v$8.a * a);
            var y$21 = (v$8.b * a);
            var x$26 = 0.0;
            var y$22 = 0.0;
            x$26 = x$25;
            y$22 = y$21;
            top = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$9.a + x$26), (v$9.b + y$22));
            var v$11 = bottom;
            var v$10 = v.e;
            var scalar$5 = (-a);
            var x$28 = (v$10.a * scalar$5);
            var y$24 = (v$10.b * scalar$5);
            var x$29 = 0.0;
            var y$25 = 0.0;
            x$29 = x$28;
            y$25 = y$24;
            bottom = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$11.a + x$29), (v$11.b + y$25));
          }
        }
      }
    }
    if (((!hasNext) && (nextDirection !== null))) {
      var v$12 = v.e;
      var x$31 = (-v$12.a);
      var y$27 = (-v$12.b);
      var x$32 = 0.0;
      var y$28 = 0.0;
      x$32 = x$31;
      y$28 = y$27;
      var x$33 = (x$32 + nextDirection.a);
      var y$29 = (y$28 + nextDirection.b);
      var x$34 = 0.0;
      var y$30 = 0.0;
      x$34 = x$33;
      y$30 = y$29;
      var p$proxy1$2 = ((x$34 * x$34) + (y$30 * y$30));
      var scalar$6 = (+Math.sqrt(p$proxy1$2));
      var x$35 = (x$34 / scalar$6);
      var y$31 = (y$30 / scalar$6);
      var x$36 = 0.0;
      var y$32 = 0.0;
      x$36 = x$35;
      y$32 = y$31;
      var c$2 = (halfWidth / ((x$36 * nextDirection.a) + (y$32 * nextDirection.b)));
      var p$proxy7 = ((c$2 * c$2) - (halfWidth * halfWidth));
      var a$2 = (+Math.sqrt(p$proxy7));
      if ((a$2 > 0.001)) {
        if (($m_Ltrivalibs_graphics_geometry_line2d$package$().bZ(nextDirection, v.e) > 0.0)) {
          var v$14 = top;
          var v$13 = v.e;
          var x$37 = (v$13.a * a$2);
          var y$33 = (v$13.b * a$2);
          var x$38 = 0.0;
          var y$34 = 0.0;
          x$38 = x$37;
          y$34 = y$33;
          top = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$14.a + x$38), (v$14.b + y$34));
          var v$16 = bottom;
          var v$15 = v.e;
          var scalar$7 = (-a$2);
          var x$40 = (v$15.a * scalar$7);
          var y$36 = (v$15.b * scalar$7);
          var x$41 = 0.0;
          var y$37 = 0.0;
          x$41 = x$40;
          y$37 = y$36;
          bottom = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$16.a + x$41), (v$16.b + y$37));
        } else {
          var v$18 = top;
          var v$17 = v.e;
          var scalar$8 = (-a$2);
          var x$43 = (v$17.a * scalar$8);
          var y$39 = (v$17.b * scalar$8);
          var x$44 = 0.0;
          var y$40 = 0.0;
          x$44 = x$43;
          y$40 = y$39;
          top = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$18.a + x$44), (v$18.b + y$40));
          var v$20 = bottom;
          var v$19 = v.e;
          var x$46 = (v$19.a * a$2);
          var y$42 = (v$19.b * a$2);
          var x$47 = 0.0;
          var y$43 = 0.0;
          x$47 = x$46;
          y$43 = y$42;
          bottom = new $c_Ltrivalibs_graphics_math_cpu_Vec2((v$20.a + x$47), (v$20.b + y$43));
        }
      }
    }
    elem$1.aI(top, v.g, new $c_Ltrivalibs_graphics_math_cpu_Vec2(elem$5, topUv));
    elem$3.aI(bottom, v.g, new $c_Ltrivalibs_graphics_math_cpu_Vec2(elem$5, bottomUv));
    if ((!hasNext)) {
      elem$1.aI(v.i, v.g, new $c_Ltrivalibs_graphics_math_cpu_Vec2(elem$5, 0.5));
      elem$3.aI(v.i, v.g, new $c_Ltrivalibs_graphics_math_cpu_Vec2(elem$5, 0.5));
    }
    elem$5 = (elem$5 + v.h);
    i = ((1 + i) | 0);
  }
  var d = 0;
  while ((d < smoothDepth)) {
    var smoothed = $m_Ltrivalibs_graphics_geometry_line2d$package$().hb(elem$1, elem$3, 0.25, smoothMinLength, smoothAngleThreshold, $m_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$());
    elem$1 = smoothed.bj;
    elem$3 = smoothed.bk;
    d = ((1 + d) | 0);
  }
  var uvLength = ((totalLength === null) ? elem$5 : (+totalLength));
  var x$proxy5 = line.dR;
  var localLength = ((x$proxy5 === null) ? line.a4 : (+x$proxy5));
  var ribCount = elem$1.fB();
  var vertCount = (ribCount << 1);
  var out = new Float32Array((vertCount << 3));
  var indices = [];
  var r = 0;
  while ((r < ribCount)) {
    var tv = elem$1.q(r);
    var bv = elem$3.q(r);
    var r$1 = r;
    if ((r$1 === 0)) {
      var x$53 = ((ribCount - 1) | 0);
      var i$1 = ((x$53 < 1) ? x$53 : 1);
    } else if ((r$1 === ((ribCount - 1) | 0))) {
      var x$54 = ((ribCount - 2) | 0);
      var i$1 = ((x$54 > 0) ? x$54 : 0);
    } else {
      var i$1 = r$1;
    }
    var tv$1 = elem$1.q(i$1);
    var bv$1 = elem$3.q(i$1);
    var span = (bv$1.l.b - tv$1.l.b);
    if ((span < 1.0E-9)) {
      var width = 0.0;
    } else {
      var v$21 = tv$1.i;
      var other$4 = bv$1.i;
      var x$55 = (v$21.a - other$4.a);
      var y$47 = (v$21.b - other$4.b);
      var x$56 = 0.0;
      var y$48 = 0.0;
      x$56 = x$55;
      y$48 = y$47;
      var p$proxy1$3 = ((x$56 * x$56) + (y$48 * y$48));
      var width = ((+Math.sqrt(p$proxy1$3)) / span);
    }
    var topUvY = (swapTextureOrientation ? (1.0 - tv.l.b) : tv.l.b);
    var bottomUvY = (swapTextureOrientation ? (1.0 - bv.l.b) : bv.l.b);
    $m_Ltrivalibs_graphics_geometry_line2d$package$().fD(out, (r << 4), tv.i, width, tv.l.a, (tv.l.a / uvLength), topUvY, ((tv.l.a - line.H) / localLength));
    $m_Ltrivalibs_graphics_geometry_line2d$package$().fD(out, ((8 + (r << 4)) | 0), bv.i, width, bv.l.a, (bv.l.a / uvLength), bottomUvY, ((bv.l.a - line.H) / localLength));
    indices.push((r << 1));
    indices.push(((1 + (r << 1)) | 0));
    r = ((1 + r) | 0);
  }
  return new $c_Ltrivalibs_graphics_geometry_BufferedGeometry(new $c_Ltrivalibs_graphics_buffers_VertexArray(out, vertCount), $m_Ltrivalibs_graphics_geometry_buffers$package$().gB(indices, vertCount));
});
$p.hj = (function(lines, smoothDepth, smoothAngleThreshold, smoothMinLength, totalLength, foldTreatment) {
  var total = 0.0;
  if ((totalLength !== null)) {
    total = (+totalLength);
  } else {
    var i = 0;
    while ((i < (lines.length | 0))) {
      total = (total + lines[i].a4);
      i = ((1 + i) | 0);
    }
  }
  var out = [];
  var i$2 = 0;
  while ((i$2 < (lines.length | 0))) {
    var prevDir = ((i$2 === 0) ? null : lines[((i$2 - 1) | 0)].fi().e);
    var nextDir = ((i$2 === (((lines.length | 0) - 1) | 0)) ? null : lines[((1 + i$2) | 0)].gg().e);
    var $x_2 = lines[i$2];
    var $x_1 = total;
    var num = i$2;
    var t = ((num >>> 31) | 0);
    out.push(this.hk($x_2, smoothDepth, smoothAngleThreshold, smoothMinLength, $x_1, prevDir, nextDir, ((((1 & ((num + t) | 0)) - t) | 0) !== 0), foldTreatment));
    i$2 = ((1 + i$2) | 0);
  }
  return out;
});
var $d_Ltrivalibs_graphics_geometry_Line$ = new $TypeData().i($c_Ltrivalibs_graphics_geometry_Line$, "trivalibs.graphics.geometry.Line$", ({
  b5: 1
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
  this.i = null;
  this.g = 0.0;
  this.h = 0.0;
  this.e = null;
  this.l = null;
  this.i = pos;
  this.g = width;
  this.h = len;
  this.e = dir;
  this.l = data;
}
$p = $c_Ltrivalibs_graphics_geometry_LineVertex.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_geometry_LineVertex;
/** @constructor */
function $h_Ltrivalibs_graphics_geometry_LineVertex() {
}
$h_Ltrivalibs_graphics_geometry_LineVertex.prototype = $p;
$p.gP = (function(point) {
  var vx = (point.a - this.i.a);
  var vy = (point.b - this.i.b);
  var p$proxy1 = ((vx * vx) + (vy * vy));
  var l = (+Math.sqrt(p$proxy1));
  this.h = l;
  this.e = new $c_Ltrivalibs_graphics_math_cpu_Vec2((vx / l), (vy / l));
});
var $d_Ltrivalibs_graphics_geometry_LineVertex = new $TypeData().i($c_Ltrivalibs_graphics_geometry_LineVertex, "trivalibs.graphics.geometry.LineVertex", ({
  b6: 1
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
$p.gB = (function(idxBuf, vertexCount) {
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
  b7: 1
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
$p.be = (function(a, b, t, evidence$1) {
  var v = a.i;
  var b$1 = b.i;
  return new $c_Ltrivalibs_graphics_geometry_LineVertex(new $c_Ltrivalibs_graphics_math_cpu_Vec2(((v.a * (1.0 - t)) + (b$1.a * t)), ((v.b * (1.0 - t)) + (b$1.b * t))), (a.g + ((b.g - a.g) * t)), 0.0, new $c_Ltrivalibs_graphics_math_cpu_Vec2(0.0, 0.0), evidence$1.fk(a.l, b.l, t));
});
$p.ft = (function(dir) {
  var x = (-dir.b);
  var y = dir.a;
  var x$1 = 0.0;
  var y$1 = 0.0;
  x$1 = x;
  y$1 = y;
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2((-x$1), (-y$1));
});
$p.hn = (function(a, b) {
  var p$proxy8 = ((a.a * b.a) + (a.b * b.b));
  var p$proxy9 = ((p$proxy8 < (-1.0)) ? (-1.0) : ((p$proxy8 > 1.0) ? 1.0 : p$proxy8));
  return (+Math.acos(p$proxy9));
});
$p.dn = (function(a, b) {
  var p$proxy10 = $m_Ltrivalibs_graphics_geometry_line2d$package$().bZ(a, b);
  var other$proxy2 = ((a.a * b.a) + (a.b * b.b));
  return (+Math.atan2(p$proxy10, other$proxy2));
});
$p.fl = (function(verts, i, proximity) {
  var curvature = $m_Ltrivalibs_graphics_geometry_line2d$package$().g5(verts, i);
  if ((!proximity)) {
    return curvature;
  } else {
    var near = $m_Ltrivalibs_graphics_geometry_line2d$package$().gT(verts, i);
    return ((near < curvature) ? near : curvature);
  }
});
$p.gT = (function(verts, i) {
  var n = (verts.length | 0);
  var p = verts[i].i;
  var maxArc = (3.0 * verts[i].g);
  var limit = Infinity;
  var arc = 0.0;
  var j = ((i - 1) | 0);
  while (((j >= 0) && (arc <= maxArc))) {
    arc = (arc + verts[j].h);
    var v = verts[j].i;
    var x = (v.a - p.a);
    var y = (v.b - p.b);
    var x$1 = 0.0;
    var y$1 = 0.0;
    x$1 = x;
    y$1 = y;
    var p$proxy1 = ((x$1 * x$1) + (y$1 * y$1));
    var gap = (+Math.sqrt(p$proxy1));
    if (((arc > (1.5 * gap)) && ((0.5 * gap) < limit))) {
      limit = (0.5 * gap);
    }
    j = ((j - 1) | 0);
  }
  arc = 0.0;
  j = i;
  while (((j < ((n - 1) | 0)) && (arc <= maxArc))) {
    arc = (arc + verts[j].h);
    var v$1 = verts[((1 + j) | 0)].i;
    var x$3 = (v$1.a - p.a);
    var y$2 = (v$1.b - p.b);
    var x$5 = 0.0;
    var y$3 = 0.0;
    x$5 = x$3;
    y$3 = y$2;
    var p$proxy1$1 = ((x$5 * x$5) + (y$3 * y$3));
    var gap$2 = (+Math.sqrt(p$proxy1$1));
    if (((arc > (1.5 * gap$2)) && ((0.5 * gap$2) < limit))) {
      limit = (0.5 * gap$2);
    }
    j = ((1 + j) | 0);
  }
  return limit;
});
$p.g5 = (function(verts, i) {
  var n = (verts.length | 0);
  if (((i <= 0) || (i >= ((n - 1) | 0)))) {
    return Infinity;
  } else {
    var turn = $m_Ltrivalibs_graphics_geometry_line2d$package$().hn(verts[((i - 1) | 0)].e, verts[i].e);
    if ((turn <= 1.0E-6)) {
      return Infinity;
    } else {
      var p$proxy11 = verts[((i - 1) | 0)].h;
      var other$proxy3 = verts[i].h;
      var $x_1 = Math.min(p$proxy11, other$proxy3);
      var p$proxy12 = (0.5 * turn);
      var limit = ((+$x_1) / (+Math.tan(p$proxy12)));
      var lo = ((i - 1) | 0);
      var hi = ((1 + i) | 0);
      var arc = (verts[((i - 1) | 0)].h + verts[i].h);
      var sum = $m_Ltrivalibs_graphics_geometry_line2d$package$().dn(verts[((i - 1) | 0)].e, verts[i].e);
      var searching = true;
      while (searching) {
        var canGrowLo = (lo > 0);
        var canGrowHi = (hi < ((n - 1) | 0));
        if (((!canGrowLo) && (!canGrowHi))) {
          searching = false;
        } else {
          if ((canGrowLo && ((!canGrowHi) || (verts[((lo - 1) | 0)].h <= verts[hi].h)))) {
            lo = ((lo - 1) | 0);
            sum = (sum + $m_Ltrivalibs_graphics_geometry_line2d$package$().dn(verts[lo].e, verts[((1 + lo) | 0)].e));
            arc = (arc + verts[lo].h);
          } else {
            hi = ((1 + hi) | 0);
            sum = (sum + $m_Ltrivalibs_graphics_geometry_line2d$package$().dn(verts[((hi - 1) | 0)].e, verts[hi].e));
            arc = (arc + verts[((hi - 1) | 0)].h);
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
$p.fC = (function(line, i, minDist, angleThreshold) {
  var prev = line.q(((i - 1) | 0));
  var curr = line.q(i);
  if ((!((prev.h < minDist) || (curr.h < minDist)))) {
    var v = curr.e;
    var other = prev.e;
    return ((1.0 - ((v.a * other.a) + (v.b * other.b))) > angleThreshold);
  } else {
    return false;
  }
});
$p.hb = (function(top, bottom, ratio, minDist, angleThreshold, evidence$1) {
  var outTop = new $c_Ltrivalibs_graphics_geometry_Line(top.O, top.H, top.V);
  var outBottom = new $c_Ltrivalibs_graphics_geometry_Line(bottom.O, bottom.H, bottom.V);
  var n = top.fB();
  var i = 0;
  while ((i < n)) {
    if (((i === 0) || (i === ((n - 1) | 0)))) {
      var this$1 = top.q(i);
      outTop.E(new $c_Ltrivalibs_graphics_geometry_LineVertex(this$1.i, this$1.g, this$1.h, this$1.e, this$1.l));
      var this$2 = bottom.q(i);
      outBottom.E(new $c_Ltrivalibs_graphics_geometry_LineVertex(this$2.i, this$2.g, this$2.h, this$2.e, this$2.l));
    } else if (($m_Ltrivalibs_graphics_geometry_line2d$package$().fC(top, i, minDist, angleThreshold) || $m_Ltrivalibs_graphics_geometry_line2d$package$().fC(bottom, i, minDist, angleThreshold))) {
      outTop.E($m_Ltrivalibs_graphics_geometry_line2d$package$().be(top.q(((i - 1) | 0)), top.q(i), (1.0 - ratio), evidence$1));
      outTop.E($m_Ltrivalibs_graphics_geometry_line2d$package$().be(top.q(i), top.q(((1 + i) | 0)), ratio, evidence$1));
      outBottom.E($m_Ltrivalibs_graphics_geometry_line2d$package$().be(bottom.q(((i - 1) | 0)), bottom.q(i), (1.0 - ratio), evidence$1));
      outBottom.E($m_Ltrivalibs_graphics_geometry_line2d$package$().be(bottom.q(i), bottom.q(((1 + i) | 0)), ratio, evidence$1));
    } else {
      var this$3 = top.q(i);
      outTop.E(new $c_Ltrivalibs_graphics_geometry_LineVertex(this$3.i, this$3.g, this$3.h, this$3.e, this$3.l));
      var this$4 = bottom.q(i);
      outBottom.E(new $c_Ltrivalibs_graphics_geometry_LineVertex(this$4.i, this$4.g, this$4.h, this$4.e, this$4.l));
    }
    i = ((1 + i) | 0);
  }
  return new $c_T2(outTop, outBottom);
});
$p.bZ = (function(a, b) {
  return ((a.a * b.b) - (a.b * b.a));
});
$p.fD = (function(a, o, pos, width, length, uvX, uvY, localUvX) {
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
  b8: 1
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
$p.fx = (function(x) {
  if ($isInt(x)) {
    var i = (x | 0);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), ("" + i));
  } else {
    return x;
  }
});
var $d_Ltrivalibs_graphics_lib_args$package$ = new $TypeData().i($c_Ltrivalibs_graphics_lib_args$package$, "trivalibs.graphics.lib.args$package$", ({
  b9: 1
}));
var $n_Ltrivalibs_graphics_lib_args$package$;
function $m_Ltrivalibs_graphics_lib_args$package$() {
  if ((!$n_Ltrivalibs_graphics_lib_args$package$)) {
    $n_Ltrivalibs_graphics_lib_args$package$ = new $c_Ltrivalibs_graphics_lib_args$package$();
  }
  return $n_Ltrivalibs_graphics_lib_args$package$;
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
  be: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec4(x, y, z, w) {
  this.bv = 0.0;
  this.bw = 0.0;
  this.bx = 0.0;
  this.bu = 0.0;
  this.bv = x;
  this.bw = y;
  this.bx = z;
  this.bu = w;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec4.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec4;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec4() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec4.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec4 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4, "trivalibs.graphics.math.cpu.Vec4", ({
  bg: 1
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
$p.y = (function() {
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
$p.gn = (function() {
  return new $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$10$2) => {
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), _$10$2);
  })));
});
var $d_Ltrivalibs_graphics_math_gpu_LeftScalar$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_LeftScalar$, "trivalibs.graphics.math.gpu.LeftScalar$", ({
  bk: 1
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
$p.dt = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ar(v));
});
var $d_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$, "trivalibs.graphics.math.gpu.cpu_interop$package$", ({
  bn: 1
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
$p.fR = (function(tex, uv, sampler) {
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("textureSample(" + tex.c) + ", ") + sampler.c) + ", ") + uv.c) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_expr$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_expr$package$, "trivalibs.graphics.math.gpu.expr$package$", ({
  bo: 1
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
  this.dV = null;
  this.dW = false;
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$.prototype = $p;
$p.ar = (function(v) {
  var s = ("" + v);
  return (((($f_T__indexOf__I__I(s, 46) >= 0) || ($f_T__indexOf__I__I(s, 69) >= 0)) || ($f_T__indexOf__I__I(s, 101) >= 0)) ? s : (s + ".0"));
});
$p.p = (function() {
  if ((!this.dW)) {
    this.dV = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1();
    this.dW = true;
  }
  return this.dV;
});
$p.gy = (function(t, lo, hi) {
  return $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$().c5(this.p().j(lo), this.p().j(hi), t);
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$, "trivalibs.graphics.math.gpu.float_expr$package$", ({
  bp: 1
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
$p.ca = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("bitcast<vec2<u32>>(" + v.c) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$, "trivalibs.graphics.math.gpu.int_expr$package$", ({
  bv: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$;
function $m_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$)) {
    $n_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$ = new $c_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_int\uff3fexpr$package$;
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
$p.Q = (function(x, y) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("vec2<f32>(" + x.c) + ", ") + y.c) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_vec2$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_vec2$, "trivalibs.graphics.math.gpu.vec2$", ({
  bw: 1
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
$p.fT = (function(scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("vec3<f32>(" + scalar.c) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_vec3$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_vec3$, "trivalibs.graphics.math.gpu.vec3$", ({
  bx: 1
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
$p.fQ = (function(x, y, z, w) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((((("vec4<f32>(" + x.c) + ", ") + y.c) + ", ") + z.c) + ", ") + w.c) + ")"));
});
$p.Q = (function(xyz, w) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("vec4<f32>(" + xyz.c) + ", ") + w.c) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_vec4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_vec4$, "trivalibs.graphics.math.gpu.vec4$", ({
  by: 1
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
  this.dX = null;
  this.cr = null;
  this.cu = 0;
  this.cs = 0;
  this.ct = 0;
  this.cn = null;
  this.cq = 0;
  this.co = 0;
  this.cp = 0;
  this.aw = null;
  this.aO = null;
  this.by = null;
  this.dX = runtimePanel;
  this.cr = null;
  this.cu = (-1);
  this.cs = (-1);
  this.ct = (-1);
  this.cn = null;
  this.cq = (-1);
  this.co = (-1);
  this.cp = (-1);
  this.aw = [];
  this.aO = [];
  this.by = null;
}
$p = $c_Ltrivalibs_graphics_painter_BindCache.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_BindCache;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_BindCache() {
}
$h_Ltrivalibs_graphics_painter_BindCache.prototype = $p;
var $d_Ltrivalibs_graphics_painter_BindCache = new $TypeData().i($c_Ltrivalibs_graphics_painter_BindCache, "trivalibs.graphics.painter.BindCache", ({
  bz: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_BindPair(name, value) {
  this.aP = null;
  this.aP = value;
}
$p = $c_Ltrivalibs_graphics_painter_BindPair.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_BindPair;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_BindPair() {
}
$h_Ltrivalibs_graphics_painter_BindPair.prototype = $p;
var $d_Ltrivalibs_graphics_painter_BindPair = new $TypeData().i($c_Ltrivalibs_graphics_painter_BindPair, "trivalibs.graphics.painter.BindPair", ({
  bA: 1
}));
function $f_Ltrivalibs_graphics_painter_Bindable__$init$__V($thiz) {
  $thiz.bY(0);
  $thiz.db(null);
  $thiz.dm(null);
}
function $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V($thiz, idx, value) {
  while ((($thiz.ad().length | 0) <= idx)) {
    $thiz.ad().push(null);
  }
  if ((!($thiz.ad()[idx] === value))) {
    $thiz.ad()[idx] = value;
    $thiz.bY(((1 + $thiz.bb()) | 0));
  }
}
function $f_Ltrivalibs_graphics_painter_Bindable__setPanelSlot__I__Ltrivalibs_graphics_painter_PanelBinding__V($thiz, idx, pb) {
  while ((($thiz.a1().length | 0) <= idx)) {
    $thiz.a1().push(null);
  }
  var old = $thiz.a1()[idx];
  if ((old === null)) {
    var $x_1 = true;
  } else {
    var x = old.aa;
    var x$2 = pb.aa;
    var $x_1 = (!((x === null) ? (x$2 === null) : (x === x$2)));
  }
  if (((($x_1 || (old.b3 !== pb.b3)) || (old.b4 !== pb.b4)) || (old.bP !== pb.bP))) {
    $thiz.a1()[idx] = pb;
    $thiz.bY(((1 + $thiz.bb()) | 0));
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_BlendState$() {
  this.dY = null;
  $n_Ltrivalibs_graphics_painter_BlendState$ = this;
  this.dY = new ($a_Ltrivalibs_graphics_painter_BlendState())(new ($a_Ltrivalibs_graphics_painter_BlendFn())("src-alpha", "one-minus-src-alpha"), new ($a_Ltrivalibs_graphics_painter_BlendFn())("one", "one-minus-src-alpha"));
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
  bB: 1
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
$p.fP = (function(canvas, format) {
  return new $c_Ltrivalibs_graphics_painter_CanvasSurface(canvas, ((format === (void 0)) ? $p_Ltrivalibs_graphics_painter_CanvasSurface$__preferredFormat__T(this) : format));
});
var $d_Ltrivalibs_graphics_painter_CanvasSurface$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_CanvasSurface$, "trivalibs.graphics.painter.CanvasSurface$", ({
  bD: 1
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
  while ((i < $thiz.ah)) {
    var b = $thiz.ai[i];
    if (((format === null) && (b.a6 > 0))) {
      format = b.aj;
    }
    i = ((1 + i) | 0);
  }
  $thiz.cz = format;
}
function $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V($thiz, index, verts, indices, widenTo32) {
  while ((($thiz.ai.length | 0) <= index)) {
    $thiz.ai.push(new $c_Ltrivalibs_graphics_painter_FormBuffers());
  }
  var b = $thiz.ai[index];
  $p_Ltrivalibs_graphics_painter_Form__uploadVertices__Ltrivalibs_graphics_painter_FormBuffers__Ltrivalibs_graphics_buffers_VertexArray__V($thiz, b, verts);
  if ((indices !== null)) {
    $p_Ltrivalibs_graphics_painter_Form__uploadIndices__Ltrivalibs_graphics_painter_FormBuffers__sjs_js_typedarray_TypedArray__Z__V($thiz, b, indices, widenTo32);
  } else {
    b.a6 = 0;
    b.aR = 0;
  }
}
function $p_Ltrivalibs_graphics_painter_Form__uploadVertices__Ltrivalibs_graphics_painter_FormBuffers__Ltrivalibs_graphics_buffers_VertexArray__V($thiz, b, verts) {
  var data = verts.dP.buffer;
  var size = (data.byteLength | 0);
  var p = ((-4) & ((3 + size) | 0));
  var padded = ((p < 4) ? 4 : p);
  if (((b.a7 === null) || (b.cC < padded))) {
    if ((b.a7 !== null)) {
      b.a7.destroy();
    }
    b.a7 = $thiz.aQ.f.createBuffer(({
      "size": padded,
      "usage": 40
    }));
    b.cC = padded;
  }
  $thiz.aQ.z.writeBuffer(b.a7, 0.0, $p_Ltrivalibs_graphics_painter_Form__alignedData__sjs_js_typedarray_ArrayBuffer__sjs_js_typedarray_ArrayBuffer($thiz, data));
  b.bA = size;
  b.ax = verts.dQ;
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
    b.aj = "uint32";
    var data = u32.buffer;
  } else if ((!(!(raw instanceof Uint16Array)))) {
    count = (raw.length | 0);
    b.aj = "uint16";
    var data = raw.buffer;
  } else {
    count = (raw.length | 0);
    b.aj = "uint32";
    var data = raw.buffer;
  }
  var size = (data.byteLength | 0);
  var p = ((-4) & ((3 + size) | 0));
  var padded = ((p < 4) ? 4 : p);
  if (((b.a5 === null) || (b.cB < padded))) {
    if ((b.a5 !== null)) {
      b.a5.destroy();
    }
    b.a5 = $thiz.aQ.f.createBuffer(({
      "size": padded,
      "usage": 24
    }));
    b.cB = padded;
  }
  $thiz.aQ.z.writeBuffer(b.a5, 0.0, $p_Ltrivalibs_graphics_painter_Form__alignedData__sjs_js_typedarray_ArrayBuffer__sjs_js_typedarray_ArrayBuffer($thiz, data));
  b.aR = size;
  b.a6 = count;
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
  this.aQ = null;
  this.ai = null;
  this.ah = 0;
  this.cA = null;
  this.cy = null;
  this.cz = null;
  this.aQ = painter;
  this.ai = [];
  this.ah = 0;
  this.cA = "triangle-list";
  this.cy = "ccw";
  this.cz = null;
}
$p = $c_Ltrivalibs_graphics_painter_Form.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Form;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Form() {
}
$h_Ltrivalibs_graphics_painter_Form.prototype = $p;
$p.h5 = (function(geometry, vertices, geometries, verticesAll, topology, frontFace) {
  if ((topology !== (void 0))) {
    this.cA = topology;
  }
  if ((frontFace !== (void 0))) {
    this.cy = frontFace;
  }
  if ((geometry !== (void 0))) {
    $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, 0, geometry.cl, geometry.bt, false);
    this.ah = 1;
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((vertices !== (void 0))) {
    $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, 0, vertices, null, false);
    this.ah = 1;
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((geometries !== (void 0))) {
    var use32 = false;
    var i = 0;
    while ((i < (geometries.length | 0))) {
      var idx = geometries[i].bt;
      if (((idx !== null) && (!(!(idx instanceof Uint32Array))))) {
        use32 = true;
      }
      i = ((1 + i) | 0);
    }
    i = 0;
    while ((i < (geometries.length | 0))) {
      var geo = geometries[i];
      $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, i, geo.cl, geo.bt, use32);
      i = ((1 + i) | 0);
    }
    this.ah = (geometries.length | 0);
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((verticesAll !== (void 0))) {
    var i$1 = 0;
    while ((i$1 < (verticesAll.length | 0))) {
      $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, i$1, verticesAll[i$1], null, false);
      i$1 = ((1 + i$1) | 0);
    }
    this.ah = (verticesAll.length | 0);
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Form = new $TypeData().i($c_Ltrivalibs_graphics_painter_Form, "trivalibs.graphics.painter.Form", ({
  bE: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_FormBuffers() {
  this.a7 = null;
  this.cC = 0;
  this.bA = 0;
  this.ax = 0;
  this.a5 = null;
  this.cB = 0;
  this.aR = 0;
  this.a6 = 0;
  this.aj = null;
  this.a7 = null;
  this.cC = 0;
  this.bA = 0;
  this.ax = 0;
  this.a5 = null;
  this.cB = 0;
  this.aR = 0;
  this.a6 = 0;
  this.aj = "uint16";
}
$p = $c_Ltrivalibs_graphics_painter_FormBuffers.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_FormBuffers;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_FormBuffers() {
}
$h_Ltrivalibs_graphics_painter_FormBuffers.prototype = $p;
var $d_Ltrivalibs_graphics_painter_FormBuffers = new $TypeData().i($c_Ltrivalibs_graphics_painter_FormBuffers, "trivalibs.graphics.painter.FormBuffers", ({
  bF: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter) {
  this.aS = null;
  this.aS = [];
}
$p = $c_Ltrivalibs_graphics_painter_InstanceList.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_InstanceList;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_InstanceList() {
}
$h_Ltrivalibs_graphics_painter_InstanceList.prototype = $p;
$p.B = (function() {
  return (this.aS.length | 0);
});
var $d_Ltrivalibs_graphics_painter_InstanceList = new $TypeData().i($c_Ltrivalibs_graphics_painter_InstanceList, "trivalibs.graphics.painter.InstanceList", ({
  bG: 1
}));
function $p_Ltrivalibs_graphics_painter_Painter__fireResize__D__D__V($thiz, w, h) {
  var k = 0;
  while ((k < ($thiz.bF.length | 0))) {
    $thiz.bF[k].f6(w, h);
    k = ((1 + k) | 0);
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade($thiz, attribs, vertBuiltinIn, varyings, fragOut, uniforms, panels, vertWgsl, fragWgsl, helperFns, isLayer) {
  var id = $thiz.ak;
  $thiz.ak = ((1 + $thiz.ak) | 0);
  var groups = (((uniforms.u.length | 0) === 0) ? [] : [uniforms]);
  var baseWgsl = $m_Ltrivalibs_graphics_shader_schemaGen$().h8(attribs, vertBuiltinIn, varyings, $m_Ltrivalibs_graphics_shader_SchemaFields$().eC, $m_Ltrivalibs_graphics_shader_SchemaFields$().ez, fragOut, groups, helperFns, vertWgsl, fragWgsl);
  var panelDecls = $m_Ltrivalibs_graphics_shader_schemaGen$().gO(panels);
  var wgsl = ((panelDecls === "") ? baseWgsl : ((baseWgsl + "\n\n") + panelDecls));
  if ($thiz.el) {
    console.log(wgsl);
  }
  var module = $thiz.f.createShaderModule(({
    "code": wgsl
  }));
  var vbl = (isLayer ? null : $m_Ltrivalibs_graphics_shader_schemaGen$().hv(attribs));
  var panelBgl = $m_Ltrivalibs_graphics_shader_schemaGen$().gN($thiz.f, panels);
  var valueBgl = (((uniforms.u.length | 0) === 0) ? null : $m_Ltrivalibs_graphics_shader_schemaGen$().fV($thiz.f, groups)[0]);
  var bgls = ((valueBgl === null) ? $p_Ltrivalibs_graphics_painter_Painter__uniformlessLayouts__Ltrivalibs_graphics_painter_GPUBindGroupLayout__sjs_js_Array($thiz, panelBgl) : ((panelBgl !== null) ? [valueBgl, panelBgl] : [valueBgl]));
  return new $c_Ltrivalibs_graphics_painter_Shade(id, module, vbl, valueBgl, panelBgl, $m_Ltrivalibs_graphics_shader_layouts$().g3($thiz.f, bgls), false, $m_Ltrivalibs_graphics_shader_schemaGen$().fg(uniforms), $m_Ltrivalibs_graphics_shader_schemaGen$().fg(panels));
}
function $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V($thiz, panel) {
  if (panel.bK) {
    throw new $c_sjs_js_JavaScriptException(Error("Painter.paint: the panel is frozen")).o;
  }
  panel.dd($doubleToInt($thiz.dv()), $doubleToInt($thiz.di()));
  if (panel.dp()) {
    return (void 0);
  }
  $thiz.fs(panel);
}
function $p_Ltrivalibs_graphics_painter_Painter__renderShapeOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Shape__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_Panel__V($thiz, pass, shape, depthTest, multisample, formats, panel) {
  var fmts = ((formats !== null) ? formats : $thiz.cI);
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, shape.cR, shape.cO, fmts, depthTest, multisample, shape.b6.cA, shape.cP, shape.b6.cy, shape.b6.cz, false);
  pass.setPipeline(pipeline);
  var form = shape.b6;
  var bufferCount = form.ah;
  var instanceCount = shape.cQ.B();
  var runtimePanel = $p_Ltrivalibs_graphics_painter_Painter__runtimePanelOf__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Panel($thiz, panel);
  if ((instanceCount === 0)) {
    $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, shape, null, runtimePanel, null);
    var b = 0;
    while ((b < bufferCount)) {
      var buf = form.ai[b];
      if ((buf.ax > 0)) {
        pass.setVertexBuffer(0, buf.a7, 0.0, buf.bA);
        if ((buf.a6 > 0)) {
          pass.setIndexBuffer(buf.a5, buf.aj, 0.0, buf.aR);
          pass.drawIndexed(buf.a6);
        } else {
          pass.draw(buf.ax);
        }
      }
      b = ((1 + b) | 0);
    }
  } else {
    var i = 0;
    while ((i < instanceCount)) {
      $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, shape, shape.cQ.aS[i], runtimePanel, null);
      var b$2 = 0;
      while ((b$2 < bufferCount)) {
        var buf$2 = form.ai[b$2];
        if ((buf$2.ax > 0)) {
          pass.setVertexBuffer(0, buf$2.a7, 0.0, buf$2.bA);
          if ((buf$2.a6 > 0)) {
            pass.setIndexBuffer(buf$2.a5, buf$2.aj, 0.0, buf$2.aR);
            pass.drawIndexed(buf$2.a6);
          } else {
            pass.draw(buf$2.ax);
          }
        }
        b$2 = ((1 + b$2) | 0);
      }
      i = ((1 + i) | 0);
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__renderLayerOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Layer__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_Panel__V($thiz, pass, layer, depthTest, multisample, formats, srcView, panel) {
  var fmts = ((formats !== null) ? formats : $thiz.cI);
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, layer.aU, layer.cD, fmts, depthTest, multisample, "triangle-list", "none", "ccw", null, false);
  pass.setPipeline(pipeline);
  var instanceCount = layer.bB.B();
  var runtimePanel = $p_Ltrivalibs_graphics_painter_Painter__runtimePanelOf__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Panel($thiz, panel);
  if ((instanceCount === 0)) {
    $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, layer, null, runtimePanel, srcView);
    pass.draw(3);
  } else {
    var i = 0;
    while ((i < instanceCount)) {
      $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, layer, layer.bB.aS[i], runtimePanel, srcView);
      pass.draw(3);
      i = ((1 + i) | 0);
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__runtimePanelOf__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Panel($thiz, panel) {
  return (((panel !== null) && (panel.cK > 0)) ? panel : null);
}
function $p_Ltrivalibs_graphics_painter_Painter__resolveValueSlot__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__O($thiz, shade, i, bindings, inst, runtime) {
  var fromInst = (((inst !== null) && (i < (inst.ad().length | 0))) ? inst.ad()[i] : null);
  if ((fromInst !== null)) {
    return fromInst;
  } else {
    var own = ((i < (bindings.length | 0)) ? bindings[i] : null);
    if ((own !== null)) {
      return own;
    } else {
      if ((runtime !== null)) {
        var key$proxy3 = shade.bR[i];
        var $x_1 = (!(!(!(!runtime.hasOwnProperty(key$proxy3)))));
      } else {
        var $x_1 = false;
      }
      if ($x_1) {
        var key$proxy4 = shade.bR[i];
        return runtime[key$proxy4];
      } else {
        return null;
      }
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__boundPanelSlot__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_PanelBinding($thiz, k, panelBindings, inst) {
  var fromInst = (((inst !== null) && (k < (inst.a1().length | 0))) ? inst.a1()[k] : null);
  return ((fromInst !== null) ? fromInst : ((k < (panelBindings.length | 0)) ? panelBindings[k] : null));
}
function $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, pb) {
  return (pb.bP ? pb.aa.g6() : ((pb.b4 < 0) ? pb.aa.m[pb.b3].cT : pb.aa.m[pb.b3].A[pb.b4]));
}
function $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, x, inst, runtimePanel, srcView) {
  var shade = x.fv();
  var owner = ((inst !== null) ? inst : x);
  var c = $p_Ltrivalibs_graphics_painter_Painter__bindCacheOf__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_BindCache($thiz, owner, runtimePanel);
  var ownVersion = owner.bb();
  var parentVersion = ((inst !== null) ? x.bb() : 0);
  var runtime = ((runtimePanel !== null) ? runtimePanel.cJ : null);
  var runtimeVersion = ((runtimePanel !== null) ? runtimePanel.cK : 0);
  if ((((c.cu !== ownVersion) || (c.cs !== parentVersion)) || (c.ct !== runtimeVersion))) {
    c.cr = $p_Ltrivalibs_graphics_painter_Painter__buildValueBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.ad(), inst, runtime);
    c.cu = ownVersion;
    c.cs = parentVersion;
    c.ct = runtimeVersion;
  }
  var vg = c.cr;
  if ((vg !== null)) {
    pass.setBindGroup(0, vg);
  } else if ((shade.b5 !== null)) {
    pass.setBindGroup(0, $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroup__Ltrivalibs_graphics_painter_GPUBindGroup($thiz));
  }
  if (((((c.cq !== ownVersion) || (c.co !== parentVersion)) || (c.cp !== runtimeVersion)) || (!$p_Ltrivalibs_graphics_painter_Painter__panelViewsCurrent__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUTextureView__Z($thiz, c, srcView)))) {
    c.cn = $p_Ltrivalibs_graphics_painter_Painter__buildPanelBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.a1(), inst, runtime, srcView, c);
    c.cq = ownVersion;
    c.co = parentVersion;
    c.cp = runtimeVersion;
  }
  var pg = c.cn;
  if ((pg !== null)) {
    pass.setBindGroup(1, pg);
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__bindCacheOf__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_BindCache($thiz, owner, runtimePanel) {
  if ((runtimePanel === null)) {
    if ((owner.da() === null)) {
      owner.db(new $c_Ltrivalibs_graphics_painter_BindCache(null));
    }
    return owner.da();
  } else {
    if ((owner.dl() === null)) {
      owner.dm([]);
    }
    var x$proxy13 = owner.dl();
    var found = null;
    var i = 0;
    while (((found === null) && (i < (x$proxy13.length | 0)))) {
      if ((x$proxy13[i].dX === runtimePanel)) {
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
  var builtSrc = c.by;
  var current = ((builtSrc === null) || (builtSrc === srcView));
  var k = 0;
  while ((current && (k < (c.aw.length | 0)))) {
    var p = c.aw[k];
    if (((p !== null) && (p.aW !== (c.aO[k] | 0)))) {
      current = false;
    }
    k = ((1 + k) | 0);
  }
  return current;
}
function $p_Ltrivalibs_graphics_painter_Painter__buildValueBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, bindings, inst, runtime) {
  if ((shade.cM === null)) {
    return null;
  } else {
    var names = shade.bR;
    var entries = [];
    var i = 0;
    while ((i < (names.length | 0))) {
      var b = $p_Ltrivalibs_graphics_painter_Painter__resolveValueSlot__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__O($thiz, shade, i, bindings, inst, runtime);
      if ((b === null)) {
        var message$proxy2 = $p_Ltrivalibs_graphics_painter_Painter__missingBindingMessage__T__T($thiz, names[i]);
        throw new $c_sjs_js_JavaScriptException(Error(message$proxy2)).o;
      }
      entries.push($p_Ltrivalibs_graphics_painter_Painter__bindingEntry__I__O__sjs_js_Dynamic($thiz, i, b));
      i = ((1 + i) | 0);
    }
    var $x_1 = $thiz.f;
    var _2 = shade.cM;
    return $x_1.createBindGroup(({
      "layout": _2,
      "entries": entries
    }));
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__buildPanelBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, panelBindings, inst, runtime, srcView, cache) {
  if ((shade.b5 === null)) {
    return null;
  } else {
    var names = shade.cL;
    cache.aw.length = (names.length | 0);
    cache.aO.length = (names.length | 0);
    cache.by = null;
    var entries = [];
    var k = 0;
    while ((k < (names.length | 0))) {
      var sampled = null;
      var view = null;
      var pb = $p_Ltrivalibs_graphics_painter_Painter__boundPanelSlot__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_PanelBinding($thiz, k, panelBindings, inst);
      if ((pb !== null)) {
        sampled = pb.aa;
        view = $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, pb);
      } else {
        if ((runtime !== null)) {
          var key$proxy5 = names[k];
          var $x_1 = (!(!(!(!runtime.hasOwnProperty(key$proxy5)))));
        } else {
          var $x_1 = false;
        }
        if ($x_1) {
          var key$proxy6 = names[k];
          var value = runtime[key$proxy6];
          if ((value instanceof $c_Ltrivalibs_graphics_painter_PanelBinding)) {
            sampled = value.aa;
            view = $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, value);
          } else {
            sampled = value;
            view = value.m[0].cT;
          }
        } else if ((k === 0)) {
          view = srcView;
        }
      }
      if ((view === null)) {
        var message$proxy3 = $p_Ltrivalibs_graphics_painter_Painter__missingBindingMessage__T__T($thiz, names[k]);
        throw new $c_sjs_js_JavaScriptException(Error(message$proxy3)).o;
      }
      if ((sampled !== null)) {
        cache.aw[k] = sampled;
        cache.aO[k] = sampled.aW;
      } else {
        cache.aw[k] = null;
        cache.aO[k] = 0;
        cache.by = view;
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
    var _2$1 = shade.b5;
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
    var _2 = b.ck;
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
  var key = (((((((((((((((shade.es + "|") + $p_Ltrivalibs_graphics_painter_Painter__blendKeyStr__Ltrivalibs_graphics_painter_BlendState__T($thiz, blendState)) + "|") + formats.join(",")) + "|") + depthKey) + "|") + multisample) + "|") + topology) + "|") + cullMode) + "|") + frontFace) + stripKey);
  var cached = $thiz.cH[key];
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
    if ((shade.cN !== null)) {
      var _2 = shade.bQ;
      var _2$1 = [shade.cN];
      var vertexDescriptor = ({
        "module": _2,
        "entryPoint": "vs_main",
        "buffers": _2$1
      });
    } else {
      var _2$2 = shade.bQ;
      var vertexDescriptor = ({
        "module": _2$2,
        "entryPoint": "vs_main"
      });
    }
    var _2$3 = shade.et;
    var _2$4 = shade.bQ;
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
    $thiz.cH[key] = p;
    return p;
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.ep)) {
    $thiz.eo = $thiz.h2("linear", "linear", "linear", "clamp-to-edge", (void 0), (void 0), 1);
    $thiz.ep = true;
  }
  return $thiz.eo;
}
function $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.ei)) {
    var $x_2 = $thiz.f;
    var _2 = [];
    var $x_1 = $x_2.createBindGroupLayout(({
      "entries": _2
    }));
    $thiz.eh = $x_1;
    $thiz.ei = true;
  }
  return $thiz.eh;
}
function $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroup__Ltrivalibs_graphics_painter_GPUBindGroup($thiz) {
  if ((!$thiz.ej)) {
    var $x_2 = $thiz.f;
    var _2 = $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
    var _2$1 = [];
    var $x_1 = $x_2.createBindGroup(({
      "layout": _2,
      "entries": _2$1
    }));
    $thiz.eg = $x_1;
    $thiz.ej = true;
  }
  return $thiz.eg;
}
function $p_Ltrivalibs_graphics_painter_Painter__uniformlessLayouts__Ltrivalibs_graphics_painter_GPUBindGroupLayout__sjs_js_Array($thiz, panelBgl) {
  return ((panelBgl !== null) ? [$p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz), panelBgl] : []);
}
function $p_Ltrivalibs_graphics_painter_Painter__blitSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.eb)) {
    $thiz.ea = $thiz.f.createSampler(({
      "magFilter": "nearest",
      "minFilter": "nearest"
    }));
    $thiz.eb = true;
  }
  return $thiz.ea;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.e5)) {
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
    $thiz.e4 = $x_1;
    $thiz.e5 = true;
  }
  return $thiz.e4;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitModule__Ltrivalibs_graphics_painter_GPUShaderModule($thiz) {
  if ((!$thiz.e7)) {
    $thiz.e6 = $thiz.f.createShaderModule(({
      "code": "\nstruct VsOut {\n  @builtin(position) pos: vec4f,\n  @location(0) uv: vec2f,\n}\n\n@vertex\nfn vs_main(@builtin(vertex_index) vi: u32) -> VsOut {\n  let x = f32((vi << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(vi & 2u) * 2.0 - 1.0;\n  var out: VsOut;\n  out.pos = vec4f(x, y, 0.0, 1.0);\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  return out;\n}\n\n@group(0) @binding(0) var blit_texture: texture_2d<f32>;\n@group(0) @binding(1) var blit_sampler: sampler;\n\n@fragment\nfn fs_main(in: VsOut) -> @location(0) vec4f {\n  return textureSample(blit_texture, blit_sampler, in.uv);\n}\n"
    }));
    $thiz.e7 = true;
  }
  return $thiz.e6;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitPipelineLayout__Ltrivalibs_graphics_painter_GPUPipelineLayout($thiz) {
  if ((!$thiz.e9)) {
    var $x_2 = $thiz.f;
    var _2 = [$p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz)];
    var $x_1 = $x_2.createPipelineLayout(({
      "bindGroupLayouts": _2
    }));
    $thiz.e8 = $x_1;
    $thiz.e9 = true;
  }
  return $thiz.e8;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, format) {
  var cached = $thiz.cE[format];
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
    $thiz.cE[format] = p;
    return p;
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__sourceShade__Ltrivalibs_graphics_painter_Shade($thiz) {
  if ((!$thiz.er)) {
    var id = $thiz.ak;
    $thiz.ak = ((1 + $thiz.ak) | 0);
    $thiz.eq = new $c_Ltrivalibs_graphics_painter_Shade(id, $p_Ltrivalibs_graphics_painter_Painter__blitModule__Ltrivalibs_graphics_painter_GPUShaderModule($thiz), null, null, null, $p_Ltrivalibs_graphics_painter_Painter__blitPipelineLayout__Ltrivalibs_graphics_painter_GPUPipelineLayout($thiz), false, ({}), ({}));
    $thiz.er = true;
  }
  return $thiz.eq;
}
function $p_Ltrivalibs_graphics_painter_Painter__drawSource__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Panel__Z__sjs_js_Array__V($thiz, pass, panel, multisample, formats) {
  var group = panel.bO;
  if ((group === null)) {
    if (((panel.ao === "rgba32float") && (!(!(!$thiz.f.features.has("float32-filterable")))))) {
      throw new $c_sjs_js_JavaScriptException(Error("Panel: drawing an rgba32float source needs the device feature 'float32-filterable'. Pass requiredFeatures = Arr(\"float32-filterable\") to Painter.init, use rgba16float, or keep the panel on the direct path (source size and format, no shapes or layers).")).o;
    }
    var $x_1 = $thiz.f;
    var _2 = $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
    var x$proxy14 = panel.b2;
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
    panel.bO = group;
  }
  pass.setPipeline($p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, $p_Ltrivalibs_graphics_painter_Painter__sourceShade__Ltrivalibs_graphics_painter_Shade($thiz), panel.bN, formats, panel.a8, multisample, "triangle-list", "none", "ccw", null, true));
  pass.setBindGroup(0, group);
  pass.draw(3);
}
function $p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.ed)) {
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
    $thiz.ec = $x_1;
    $thiz.ed = true;
  }
  return $thiz.ec;
}
function $p_Ltrivalibs_graphics_painter_Painter__depthResolvePipeline__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz) {
  if ((!$thiz.ef)) {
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
    $thiz.ee = $x_2;
    $thiz.ef = true;
  }
  return $thiz.ee;
}
function $p_Ltrivalibs_graphics_painter_Painter__resolvePanelDepth__Ltrivalibs_graphics_painter_Panel__V($thiz, panel) {
  var encoder = $thiz.f.createCommandEncoder();
  var _2 = [];
  var _2$1 = panel.h1();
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
  var _2$4 = panel.fa();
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
  $thiz.z.submit([encoder.finish()]);
}
function $p_Ltrivalibs_graphics_painter_Painter__mipBlitSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.en)) {
    $thiz.em = $thiz.f.createSampler(({
      "magFilter": "linear",
      "minFilter": "linear"
    }));
    $thiz.en = true;
  }
  return $thiz.em;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Painter(device, surface, adapter, gpu) {
  this.f = null;
  this.al = null;
  this.e3 = null;
  this.ek = null;
  this.z = null;
  this.bE = null;
  this.el = false;
  this.ak = 0;
  this.bF = null;
  this.cG = 0;
  this.cF = 0;
  this.cH = null;
  this.cI = null;
  this.cE = null;
  this.eo = null;
  this.ep = false;
  this.eh = null;
  this.ei = false;
  this.eg = null;
  this.ej = false;
  this.ea = null;
  this.eb = false;
  this.e4 = null;
  this.e5 = false;
  this.e6 = null;
  this.e7 = false;
  this.e8 = null;
  this.e9 = false;
  this.eq = null;
  this.er = false;
  this.ec = null;
  this.ed = false;
  this.ee = null;
  this.ef = false;
  this.em = null;
  this.en = false;
  this.f = device;
  this.al = surface;
  this.e3 = adapter;
  this.ek = gpu;
  this.z = device.queue;
  if ((adapter !== null)) {
    adapter.info;
  }
  this.bE = surface.cw;
  this.el = false;
  this.ak = 0;
  this.bF = [];
  this.cG = 0;
  this.cF = 0;
  this.cH = ({});
  this.cI = [this.bE];
  this.cE = ({});
}
$p = $c_Ltrivalibs_graphics_painter_Painter.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Painter;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Painter() {
}
$h_Ltrivalibs_graphics_painter_Painter.prototype = $p;
$p.gv = (function() {
  this.al.g2(this);
  this.al.gL(((arg1$2, arg2$2) => {
    $p_Ltrivalibs_graphics_painter_Painter__fireResize__D__D__V(this, (arg1$2 | 0), (arg2$2 | 0));
  }));
});
$p.dv = (function() {
  return ((this.cG > 0) ? this.cG : this.al.hw());
});
$p.di = (function() {
  return ((this.cF > 0) ? this.cF : this.al.gr());
});
$p.gK = (function(cb) {
  this.bF.push(cb);
  cb.f6(this.dv(), this.di());
});
$p.h2 = (function(magFilter, minFilter, mipmapFilter, addressMode, addressModeU, addressModeV, maxAnisotropy) {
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
$p.gj = (function(geometry, vertices, geometries, verticesAll, topology, frontFace) {
  return new $c_Ltrivalibs_graphics_painter_Form(this).h5(geometry, vertices, geometries, verticesAll, topology, frontFace);
});
$p.h9 = (function(form, shade, cullMode, blendState) {
  return new $c_Ltrivalibs_graphics_painter_Shape(this, form, shade).h7(cullMode, blendState);
});
$p.fj = (function(shade, blendState, mipSource, mipTarget) {
  return new $c_Ltrivalibs_graphics_painter_Layer(this, shade).h6(blendState, mipSource, mipTarget);
});
$p.fq = (function(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha) {
  return new $c_Ltrivalibs_graphics_painter_Panel(this).h4(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha);
});
$p.ha = (function(panel) {
  var encoder = this.f.createCommandEncoder();
  this.fW(encoder, panel, this.al.g4(), this.bE);
  this.al.gS(encoder);
});
$p.fs = (function(panel) {
  var msaa = panel.am;
  var encoder = this.f.createCommandEncoder();
  var panelFormats = panel.aJ();
  var colorAttachments = [];
  var t = 0;
  while ((t < panel.hi())) {
    if ((panel.bG !== null)) {
      var x$proxy4 = panel.bG;
      if (msaa) {
        var _2 = panel.fp(t);
        var TextureViewBundle_this = panel.m[t];
        var _2$1 = TextureViewBundle_this.A[0];
        var value = x$proxy4.bv;
        var value$1 = x$proxy4.bw;
        var value$2 = x$proxy4.bx;
        var value$3 = x$proxy4.bu;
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
        var TextureViewBundle_this$2 = panel.m[t];
        var _2$3 = TextureViewBundle_this$2.A[0];
        var value$4 = x$proxy4.bv;
        var value$5 = x$proxy4.bw;
        var value$6 = x$proxy4.bx;
        var value$7 = x$proxy4.bu;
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
      var _2$5 = panel.fp(t);
      var TextureViewBundle_this$3 = panel.m[t];
      var _2$6 = TextureViewBundle_this$3.A[0];
      var attachment = ({
        "view": _2$5,
        "resolveTarget": _2$6,
        "loadOp": "load",
        "storeOp": "store"
      });
    } else {
      var TextureViewBundle_this$4 = panel.m[t];
      var _2$7 = TextureViewBundle_this$4.A[0];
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
  if (panel.a8) {
    var _2$8 = panel.fa();
    passDesc.depthStencilAttachment = ({
      "view": _2$8,
      "depthLoadOp": "clear",
      "depthStoreOp": "store",
      "depthClearValue": 1.0
    });
  }
  var shapePass = encoder.beginRenderPass(passDesc);
  if (panel.ga()) {
    $p_Ltrivalibs_graphics_painter_Painter__drawSource__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Panel__Z__sjs_js_Array__V(this, shapePass, panel, msaa, panelFormats);
  }
  var i = 0;
  while ((i < (panel.b1.length | 0))) {
    $p_Ltrivalibs_graphics_painter_Painter__renderShapeOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Shape__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_Panel__V(this, shapePass, panel.b1[i], panel.a8, msaa, panelFormats, panel);
    i = ((1 + i) | 0);
  }
  shapePass.end();
  this.z.submit([encoder.finish()]);
  if (panel.bH) {
    $p_Ltrivalibs_graphics_painter_Painter__resolvePanelDepth__Ltrivalibs_graphics_painter_Panel__V(this, panel);
  }
  var curEncoder = null;
  var curPass = null;
  var j = 0;
  while ((j < (panel.W.length | 0))) {
    var layer = panel.W[j];
    var needsPingPong = layer.gR(panel);
    if ((layer.aT >= 0)) {
      if ((curPass !== null)) {
        curPass.end();
        this.z.submit([curEncoder.finish()]);
        curPass = null;
      }
      var mipDstView = panel.m[0].A[layer.aT];
      var mipSrcView = ((layer.bC >= 0) ? panel.m[0].A[layer.bC] : panel.ds());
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
      this.z.submit([enc.finish()]);
    } else if (needsPingPong) {
      if ((curPass !== null)) {
        curPass.end();
        this.z.submit([curEncoder.finish()]);
        curPass = null;
      }
      var enc$2 = this.f.createCommandEncoder();
      var _2$10 = panel.gQ();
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
      $p_Ltrivalibs_graphics_painter_Painter__renderLayerOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Layer__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_Panel__V(this, ppPass, layer, false, false, panelFormats, panel.ds(), panel);
      ppPass.end();
      this.z.submit([enc$2.finish()]);
      panel.hg();
    } else {
      if ((curPass === null)) {
        curEncoder = this.f.createCommandEncoder();
        var $x_1 = curEncoder;
        var _2$13 = panel.ds();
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
    this.z.submit([curEncoder.finish()]);
  }
  var hasMipTargetLayers = false;
  var mi = 0;
  while ((mi < (panel.W.length | 0))) {
    if ((panel.W[mi].aT >= 0)) {
      hasMipTargetLayers = true;
    }
    mi = ((1 + mi) | 0);
  }
  if (((panel.bf() > 1) && (!hasMipTargetLayers))) {
    this.df(panel);
  }
});
$p.fW = (function(encoder, panel, dst, dstFormat) {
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
  var bundle = panel.m[0];
  var group = bundle.cS;
  if ((group === null)) {
    var $x_1 = this.f;
    var _2$3 = $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout(this);
    var _2$4 = bundle.A[0];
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
    bundle.cS = group;
  }
  pass.setPipeline($p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline(this, dstFormat));
  pass.setBindGroup(0, group);
  pass.draw(3);
  pass.end();
});
$p.df = (function(panel) {
  var mipCount = panel.bf();
  if ((mipCount <= 1)) {
    return (void 0);
  }
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline(this, panel.aJ()[0]);
  var i = 1;
  while ((i < mipCount)) {
    var srcView = panel.m[0].A[((i - 1) | 0)];
    var dstView = panel.m[0].A[i];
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
    this.z.submit([encoder.finish()]);
    i = ((1 + i) | 0);
  }
});
Object.defineProperty($p, "gpu", ({
  "get": (function() {
    return this.ek;
  }),
  "configurable": true
}));
Object.defineProperty($p, "adapter", ({
  "get": (function() {
    return this.e3;
  }),
  "configurable": true
}));
var $d_Ltrivalibs_graphics_painter_Painter = new $TypeData().i($c_Ltrivalibs_graphics_painter_Painter, "trivalibs.graphics.painter.Painter", ({
  bI: 1
}));
function $p_Ltrivalibs_graphics_painter_Painter$__createPainter__Ltrivalibs_graphics_painter_GPUDevice__Ltrivalibs_graphics_painter_Surface__Ltrivalibs_graphics_painter_GPUAdapter__Ltrivalibs_graphics_painter_GPU__Ltrivalibs_graphics_painter_Painter($thiz, device, surface, adapter, gpu) {
  var painter = new $c_Ltrivalibs_graphics_painter_Painter(device, surface, adapter, gpu);
  painter.gv();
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
$p.gu = (function(canvas) {
  var maybeGpu = $m_Ltrivalibs_graphics_painter_WebGPU$().ff();
  if ((maybeGpu === (void 0))) {
    return Promise.reject(Error("WebGPU is not supported"));
  } else {
    var surface = $m_Ltrivalibs_graphics_painter_CanvasSurface$().fP(canvas, maybeGpu.getPreferredCanvasFormat());
    var promise$proxy2 = $m_Ltrivalibs_graphics_painter_WebGPU$().gZ(maybeGpu, (void 0), false, (void 0), false);
    var f$proxy16 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((adapter$2) => {
      var promise$proxy1 = $m_Ltrivalibs_graphics_painter_WebGPU$().h0(adapter$2, (void 0), (void 0));
      var f$proxy15 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((device$2) => $p_Ltrivalibs_graphics_painter_Painter$__createPainter__Ltrivalibs_graphics_painter_GPUDevice__Ltrivalibs_graphics_painter_Surface__Ltrivalibs_graphics_painter_GPUAdapter__Ltrivalibs_graphics_painter_GPU__Ltrivalibs_graphics_painter_Painter(this, device$2, surface, adapter$2, maybeGpu)));
      return promise$proxy1.then($m_sjs_js_Any$().c2(f$proxy15));
    }));
    return promise$proxy2.then($m_sjs_js_Any$().c2(f$proxy16));
  }
});
$p.gt = (function(canvas, setup) {
  var promise$proxy3 = this.gu(canvas);
  return promise$proxy3.then($m_sjs_js_Any$().c2(setup));
});
var $d_Ltrivalibs_graphics_painter_Painter$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_Painter$, "trivalibs.graphics.painter.Painter$", ({
  bJ: 1
}));
var $n_Ltrivalibs_graphics_painter_Painter$;
function $m_Ltrivalibs_graphics_painter_Painter$() {
  if ((!$n_Ltrivalibs_graphics_painter_Painter$)) {
    $n_Ltrivalibs_graphics_painter_Painter$ = new $c_Ltrivalibs_graphics_painter_Painter$();
  }
  return $n_Ltrivalibs_graphics_painter_Painter$;
}
function $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V($thiz) {
  $thiz.cc();
  if (($thiz.a9 !== null)) {
    $thiz.a9.destroy();
  }
  if (($thiz.b0 !== null)) {
    $thiz.b0.destroy();
  }
  var depthUsage = ($thiz.aA ? 20 : 16);
  var $x_1 = $thiz.v.f;
  var value = $thiz.az;
  var value$1 = $thiz.ay;
  var _2 = ({
    "width": value,
    "height": value$1
  });
  var _2$1 = ($thiz.am ? 4 : 1);
  var depthTex = $x_1.createTexture(({
    "size": _2,
    "format": "depth24plus",
    "usage": depthUsage,
    "sampleCount": _2$1
  }));
  $thiz.a9 = depthTex;
  $thiz.aX = depthTex.createView();
  if (($thiz.aA && $thiz.am)) {
    var $x_2 = $thiz.v.f;
    var value$2 = $thiz.az;
    var value$3 = $thiz.ay;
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
    $thiz.b0 = resTex;
    $thiz.aC = resTex.createView();
    $thiz.bH = true;
  } else {
    $thiz.b0 = null;
    $thiz.aC = null;
    $thiz.bH = false;
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz) {
  var i = 0;
  while ((i < ($thiz.W.length | 0))) {
    if ($thiz.W[i].fm()) {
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
  return ((((((((((($thiz.I.length | 0) > 0) ? $thiz.I.join(",") : ($thiz.J ? $thiz.an : "preferred")) + "|") + $thiz.am) + "|") + $thiz.a8) + "|") + $thiz.aB) + "|") + $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz));
}
function $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz) {
  return ($thiz.J ? 23 : 20);
}
function $p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z($thiz, w, h) {
  return ((((w !== $thiz.az) || (h !== $thiz.ay)) || $thiz.aZ) || (($thiz.aV & $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz)) !== $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz)));
}
function $p_Ltrivalibs_graphics_painter_Panel__reallocate__I__I__V($thiz, w, h) {
  var d = 0;
  while ((d < ($thiz.D.length | 0))) {
    $thiz.D[d].destroy();
    d = ((1 + d) | 0);
  }
  d = 0;
  while ((d < ($thiz.aY.length | 0))) {
    $thiz.aY[d].destroy();
    d = ((1 + d) | 0);
  }
  if (((!$thiz.a8) && ($thiz.a9 !== null))) {
    $thiz.a9.destroy();
    $thiz.a9 = null;
    $thiz.aX = null;
  }
  $thiz.az = w;
  $thiz.ay = h;
  $thiz.aV = $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz);
  $thiz.aZ = false;
  var mipCount = $thiz.bf();
  var fmts = $thiz.aJ();
  var hasPong = $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz);
  $thiz.D = [];
  $thiz.m = [];
  $thiz.aY = [];
  $thiz.bL = [];
  var i = 0;
  while ((i < (fmts.length | 0))) {
    var fmt = fmts[i];
    var $x_1 = $thiz.v.f;
    var _2 = ({
      "width": w,
      "height": h
    });
    var value = $thiz.aV;
    var tex = $x_1.createTexture(({
      "size": _2,
      "format": fmt,
      "usage": value,
      "mipLevelCount": mipCount
    }));
    $thiz.D.push(tex);
    $thiz.m.push($p_Ltrivalibs_graphics_painter_Panel__buildViews__Ltrivalibs_graphics_painter_GPUTexture__I__Ltrivalibs_graphics_painter_TextureViewBundle($thiz, tex, mipCount));
    if ($thiz.am) {
      var $x_2 = $thiz.v.f;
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
      $thiz.aY.push(msaaTex);
      $thiz.bL.push(msaaTex.createView());
    }
    i = ((1 + i) | 0);
  }
  if (hasPong) {
    var $x_3 = $thiz.v.f;
    var _2$2 = ({
      "width": w,
      "height": h
    });
    var f$proxy6 = fmts[0];
    var value$1 = $thiz.aV;
    var pongTex = $x_3.createTexture(({
      "size": _2$2,
      "format": f$proxy6,
      "usage": value$1,
      "mipLevelCount": mipCount
    }));
    $thiz.D.push(pongTex);
    $thiz.m.push($p_Ltrivalibs_graphics_painter_Panel__buildViews__Ltrivalibs_graphics_painter_GPUTexture__I__Ltrivalibs_graphics_painter_TextureViewBundle($thiz, pongTex, mipCount));
  }
  if ($thiz.a8) {
    $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V($thiz);
  }
  $thiz.cc();
}
function $p_Ltrivalibs_graphics_painter_Panel__noteSource__sjs_js_Object__V($thiz, source) {
  $thiz.J = true;
  if ($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().fh(source)) {
    $m_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$().hu(source, "Panel.set(source)");
    $thiz.L = (source.width | 0);
    $thiz.K = (source.height | 0);
    $thiz.an = source.format;
    $thiz.ao = $thiz.an;
  } else {
    $thiz.L = $p_Ltrivalibs_graphics_painter_sources$package$TextureSource$__size__sjs_js_Object__T__T__T__T__I($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$(), source, "videoWidth", "naturalWidth", "displayWidth", "width");
    $thiz.K = $p_Ltrivalibs_graphics_painter_sources$package$TextureSource$__size__sjs_js_Object__T__T__T__T__I($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$(), source, "videoHeight", "naturalHeight", "displayHeight", "height");
    if ((($thiz.L <= 0) || ($thiz.K <= 0))) {
      throw new $c_sjs_js_JavaScriptException(Error("Panel.set(source): the image has no size yet \u2014 an <img> still loading, or a <video> before its first frame")).o;
    }
    $thiz.an = "rgba8unorm";
    $thiz.ao = $thiz.aJ()[0];
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__uploadSource__sjs_js_Object__V($thiz, source) {
  if ($thiz.c0()) {
    $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
    $thiz.X = false;
    $thiz.dd(0, 0);
    $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().fz($thiz.v.z, source, $thiz.D[0], $thiz.L, $thiz.K, $thiz.bI, $thiz.bM);
    $thiz.X = true;
    if (($thiz.bf() > 1)) {
      $thiz.v.df($thiz);
    }
  } else {
    $thiz.X = false;
    var current = $thiz.P;
    if (((((current === null) || ((current.width | 0) !== $thiz.L)) || ((current.height | 0) !== $thiz.K)) || (current.format !== $thiz.ao))) {
      $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
      var $x_1 = $thiz.v.f;
      var value = $thiz.L;
      var value$1 = $thiz.K;
      var _2 = ({
        "width": value,
        "height": value$1
      });
      var f$proxy9 = $thiz.ao;
      var tex = $x_1.createTexture(({
        "size": _2,
        "format": f$proxy9,
        "usage": 23
      }));
      $thiz.P = tex;
      $thiz.b2 = tex.createView();
    }
    $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().fz($thiz.v.z, source, $thiz.P, $thiz.L, $thiz.K, $thiz.bI, $thiz.bM);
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
  $thiz.b2 = null;
  $thiz.bO = null;
}
function $p_Ltrivalibs_graphics_painter_Panel__adoptSlot0AsSource__V($thiz) {
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.P = $thiz.D.shift();
  var TextureViewBundle_this = $thiz.m.shift();
  $thiz.b2 = TextureViewBundle_this.A[0];
  $thiz.X = false;
  $thiz.aZ = true;
  $thiz.cc();
}
function $p_Ltrivalibs_graphics_painter_Panel__restoreSourceToSlot0__V($thiz) {
  var encoder = $thiz.v.f.createCommandEncoder();
  var x$proxy11 = $thiz.P;
  var _2 = $thiz.D[0];
  var value = $thiz.L;
  var value$1 = $thiz.K;
  encoder.copyTextureToTexture(({
    "texture": x$proxy11
  }), ({
    "texture": _2
  }), ({
    "width": value,
    "height": value$1
  }));
  $thiz.v.z.submit([encoder.finish()]);
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.X = true;
  if (($thiz.bf() > 1)) {
    $thiz.v.df($thiz);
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
  this.v = null;
  this.aE = 0;
  this.aD = 0;
  this.bG = null;
  this.a8 = false;
  this.am = false;
  this.aB = 0;
  this.I = null;
  this.b1 = null;
  this.W = null;
  this.bN = null;
  this.bJ = false;
  this.bI = false;
  this.bM = false;
  this.cJ = null;
  this.cK = 0;
  this.aW = 0;
  this.D = null;
  this.m = null;
  this.a9 = null;
  this.aX = null;
  this.aA = false;
  this.b0 = null;
  this.aC = null;
  this.bH = false;
  this.aY = null;
  this.bL = null;
  this.az = 0;
  this.ay = 0;
  this.aV = 0;
  this.aZ = false;
  this.bK = false;
  this.J = false;
  this.L = 0;
  this.K = 0;
  this.an = null;
  this.ao = null;
  this.X = false;
  this.P = null;
  this.b2 = null;
  this.bO = null;
  this.v = painter;
  this.aE = 0;
  this.aD = 0;
  this.bG = null;
  this.a8 = false;
  this.am = false;
  this.aB = 1;
  this.I = [];
  this.b1 = [];
  this.W = [];
  this.bN = null;
  this.bJ = false;
  this.bI = false;
  this.bM = false;
  this.cJ = ({});
  this.cK = 0;
  this.aW = 0;
  this.D = [];
  this.m = [];
  this.a9 = null;
  this.aX = null;
  this.aA = false;
  this.b0 = null;
  this.aC = null;
  this.bH = false;
  this.aY = [];
  this.bL = [];
  this.az = 0;
  this.ay = 0;
  this.aV = 0;
  this.aZ = false;
  this.bK = false;
  this.J = false;
  this.L = 0;
  this.K = 0;
  this.an = "rgba8unorm";
  this.ao = "rgba8unorm";
  this.X = false;
  this.P = null;
  this.b2 = null;
  this.bO = null;
}
$p = $c_Ltrivalibs_graphics_painter_Panel.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Panel;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Panel() {
}
$h_Ltrivalibs_graphics_painter_Panel.prototype = $p;
$p.bf = (function() {
  if ((this.aB === 0)) {
    var p$proxy1 = this.az;
    var other$proxy1 = this.ay;
    var maxDim = ((p$proxy1 > other$proxy1) ? p$proxy1 : other$proxy1);
    if ((maxDim <= 0)) {
      return 1;
    } else {
      var p$proxy2 = maxDim;
      return ((1 + $doubleToInt(((+Math.log(p$proxy2)) / (+Math.log(2.0))))) | 0);
    }
  } else {
    return this.aB;
  }
});
$p.aJ = (function() {
  return (((this.I.length | 0) > 0) ? this.I : (this.J ? [this.an] : [this.v.bE]));
});
$p.dp = (function() {
  return ((((this.J && ((this.b1.length | 0) === 0)) && ((this.W.length | 0) === 0)) && (this.bN === null)) && (!this.bJ));
});
$p.c0 = (function() {
  return ((((this.dp() && ((this.aE === 0) || (this.aE === this.L))) && ((this.aD === 0) || (this.aD === this.K))) && ((this.I.length | 0) <= 1)) && (this.aJ()[0] === this.ao));
});
$p.ga = (function() {
  return (this.J && (!this.c0()));
});
$p.hi = (function() {
  return (this.aJ().length | 0);
});
$p.ds = (function() {
  var TextureViewBundle_this = this.m[0];
  return TextureViewBundle_this.A[0];
});
$p.gQ = (function() {
  var TextureViewBundle_this = this.m[1];
  return TextureViewBundle_this.A[0];
});
$p.fa = (function() {
  return this.aX;
});
$p.h1 = (function() {
  return this.aC;
});
$p.fp = (function(index) {
  return this.bL[index];
});
$p.hg = (function() {
  var t = this.D[0];
  this.D[0] = this.D[1];
  this.D[1] = t;
  var sv = this.m[0];
  this.m[0] = this.m[1];
  this.m[1] = sv;
  this.cc();
});
$p.cc = (function() {
  this.aW = ((1 + this.aW) | 0);
});
$p.g6 = (function() {
  if ((this.bK && (!this.aA))) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel: a frozen panel keeps its depth only if it was sampled before freeze(). Bind binding(depth = true) before freezing.")).o;
  }
  if (((!this.aA) && (this.a9 !== null))) {
    this.aA = true;
    $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V(this);
  }
  return ((this.aC !== null) ? this.aC : this.aX);
});
$p.h4 = (function(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha) {
  if (this.bK) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel.set: the panel is frozen")).o;
  }
  var allocationBefore = $p_Ltrivalibs_graphics_painter_Panel__allocationKey__T(this);
  if ((width !== (void 0))) {
    var v = (width | 0);
    this.aE = v;
  }
  if ((height !== (void 0))) {
    var v$1 = (height | 0);
    this.aD = v$1;
  }
  if ((clearColor !== (void 0))) {
    this.bG = ((clearColor === null) ? null : new $c_Ltrivalibs_graphics_math_cpu_Vec4(clearColor.bv, clearColor.bw, clearColor.bx, clearColor.bu));
  }
  if ((depthTest !== (void 0))) {
    var v$2 = (!(!depthTest));
    this.a8 = v$2;
  }
  if ((multisample !== (void 0))) {
    var v$3 = (!(!multisample));
    this.am = v$3;
  }
  if ((mips !== (void 0))) {
    if ((!(!mips))) {
      this.aB = 0;
    }
  }
  if ((mipLevels !== (void 0))) {
    var v$5 = (mipLevels | 0);
    if ((v$5 > 0)) {
      this.aB = v$5;
    }
  }
  var x$1 = ((formats === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy1$1__O__O(this, format) : formats);
  if ((x$1 !== (void 0))) {
    this.I = x$1;
  }
  var x$2 = ((shapes === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy2$1__O__O(this, shape) : shapes);
  if ((x$2 !== (void 0))) {
    this.b1 = x$2;
  }
  var x$3 = ((layers === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy3$1__O__O(this, layer) : layers);
  if ((x$3 !== (void 0))) {
    this.W = x$3;
  }
  if ((sourceBlend !== (void 0))) {
    this.bN = sourceBlend;
  }
  if ((followSurface !== (void 0))) {
    var v$6 = (!(!followSurface));
    this.bJ = v$6;
  }
  if ((flipY !== (void 0))) {
    var v$7 = (!(!flipY));
    this.bI = v$7;
  }
  if ((premultipliedAlpha !== (void 0))) {
    var v$8 = (!(!premultipliedAlpha));
    this.bM = v$8;
  }
  if ((source !== (void 0))) {
    if ((source === null)) {
      if ((this.J && ((this.I.length | 0) === 0))) {
        this.I = [this.an];
      }
      this.J = false;
    } else {
      $p_Ltrivalibs_graphics_painter_Panel__noteSource__sjs_js_Object__V(this, source);
    }
  }
  if ((((this.I.length | 0) > 1) && $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z(this))) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel: MRT (multiple formats) cannot host auto-pong layers. Chain a single-format panel for post-processing instead.")).o;
  }
  if ((((this.I.length | 0) > 1) && this.J)) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel: MRT (multiple formats) cannot have a source. Bind the source panel as a texture of the MRT shapes instead.")).o;
  }
  if (($p_Ltrivalibs_graphics_painter_Panel__allocationKey__T(this) !== allocationBefore)) {
    this.aZ = true;
  }
  if ((source !== (void 0))) {
    if ((source === null)) {
      $p_Ltrivalibs_graphics_painter_Panel__releaseSource__V(this);
    } else {
      $p_Ltrivalibs_graphics_painter_Panel__uploadSource__sjs_js_Object__V(this, source);
    }
  }
  if (this.dp()) {
    this.dd(0, 0);
    if ((!this.c0())) {
      this.v.fs(this);
    }
  }
  return this;
});
$p.dd = (function(surfaceW, surfaceH) {
  var useSource = (this.J && (!this.bJ));
  var w = ((this.aE > 0) ? this.aE : (useSource ? this.L : surfaceW));
  var h = ((this.aD > 0) ? this.aD : (useSource ? this.K : surfaceH));
  var direct = this.c0();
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
  bK: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_PanelBinding(panel, index, mipLevel, depth) {
  this.aa = null;
  this.b3 = 0;
  this.b4 = 0;
  this.bP = false;
  this.aa = panel;
  this.b3 = index;
  this.b4 = mipLevel;
  this.bP = depth;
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
  this.es = 0;
  this.bQ = null;
  this.cN = null;
  this.cM = null;
  this.b5 = null;
  this.et = null;
  this.bR = null;
  this.cL = null;
  this.es = id;
  this.bQ = shaderModule;
  this.cN = vertexBufferLayout;
  this.cM = valueBindGroupLayout;
  this.b5 = panelBindGroupLayout;
  this.et = pipelineLayout;
  this.bR = $p_Ltrivalibs_graphics_painter_Shade__slotNames__sjs_js_Dictionary__sjs_js_Array(this, uniformIndices);
  this.cL = $p_Ltrivalibs_graphics_painter_Shade__slotNames__sjs_js_Dictionary__sjs_js_Array(this, panelIndices);
}
$p = $c_Ltrivalibs_graphics_painter_Shade.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Shade;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Shade() {
}
$h_Ltrivalibs_graphics_painter_Shade.prototype = $p;
var $d_Ltrivalibs_graphics_painter_Shade = new $TypeData().i($c_Ltrivalibs_graphics_painter_Shade, "trivalibs.graphics.painter.Shade", ({
  bL: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_TextureViewBundle(perMip, sampling) {
  this.A = null;
  this.cT = null;
  this.cS = null;
  this.A = perMip;
  this.cT = sampling;
  this.cS = null;
}
$p = $c_Ltrivalibs_graphics_painter_TextureViewBundle.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_TextureViewBundle;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_TextureViewBundle() {
}
$h_Ltrivalibs_graphics_painter_TextureViewBundle.prototype = $p;
var $d_Ltrivalibs_graphics_painter_TextureViewBundle = new $TypeData().i($c_Ltrivalibs_graphics_painter_TextureViewBundle, "trivalibs.graphics.painter.TextureViewBundle", ({
  bO: 1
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
$p.gm = (function(canvas) {
  return canvas.getContext("webgpu");
});
$p.gZ = (function(gpu, powerPreference, forceFallbackAdapter, requireAdapter, logAdapter) {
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
      throw new $c_sjs_js_JavaScriptException(Error("Failed to get WebGPU adapter")).o;
    } else {
      return value$2;
    }
  }));
  var f$proxy1 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((adapter$2) => {
    if (logAdapter) {
      var s = ("WebGPU adapter: " + this.fb(adapter$2.info));
      console.log(s);
    }
    if ((requireAdapter !== (void 0))) {
      if ((!(!(!requireAdapter(adapter$2.info))))) {
        var message$proxy1 = ("WebGPU adapter rejected by requireAdapter: " + this.fb(adapter$2.info));
        throw new $c_sjs_js_JavaScriptException(Error(message$proxy1)).o;
      }
    }
    return adapter$2;
  }));
  return promise$proxy2.then($m_sjs_js_Any$().c2(f$proxy1));
});
$p.h0 = (function(adapter, requiredFeatures, requiredLimits) {
  var descriptor = ({});
  if ((requiredFeatures !== (void 0))) {
    descriptor.requiredFeatures = requiredFeatures;
  }
  if ((requiredLimits !== (void 0))) {
    descriptor.requiredLimits = requiredLimits;
  }
  return adapter.requestDevice(descriptor);
});
$p.fb = (function(info) {
  return ((info === (void 0)) ? "(no adapter info)" : ((((((info.vendor + " / ") + info.architecture) + " / ") + info.device) + " / ") + info.description));
});
var $d_Ltrivalibs_graphics_painter_WebGPU$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_WebGPU$, "trivalibs.graphics.painter.WebGPU$", ({
  bP: 1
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
$p.gx = (function(data) {
  return (data.length | 0);
});
$p.gC = (function(format, data) {
  return ((format === "rgba8unorm") ? (!(!(data instanceof Uint8Array))) : ((format === "rgba32float") ? (!(!(data instanceof Float32Array))) : (((typeof Float16Array) !== "undefined") && (!(!(data instanceof Float16Array))))));
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelData$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelData$, "trivalibs.graphics.painter.pixels$package$PixelData$", ({
  bQ: 1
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
  this.fI = null;
  this.fG = null;
  this.fH = null;
  this.fI = "rgba8unorm";
  this.fG = "rgba16float";
  this.fH = "rgba32float";
}
$p = $c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$() {
}
$h_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$.prototype = $p;
$p.f7 = (function(f) {
  return ((f === "rgba8unorm") ? 4 : ((f === "rgba16float") ? 8 : ((f === "rgba32float") ? 16 : 0)));
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$, "trivalibs.graphics.painter.pixels$package$PixelFormat$", ({
  bR: 1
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
$p.hu = (function(target, where) {
  var width = (target.width | 0);
  var height = (target.height | 0);
  var format = target.format;
  if (($m_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$().f7(format) === 0)) {
    var message$proxy3 = (((where + ": unsupported pixel target format '") + format) + "'; use rgba8unorm, rgba16float or rgba32float");
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy3)).o;
  }
  if ((!((width > 0) && (height > 0)))) {
    var message$proxy4 = ((((where + ": invalid pixel target size ") + width) + "\u00d7") + height);
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy4)).o;
  }
  if ((!(!("frames" in target)))) {
    var arg = target.frames;
    if ((!(!(!Array.isArray(arg))))) {
      var message$proxy5 = (where + ": PixelFrames.frames must be an array");
      throw new $c_sjs_js_JavaScriptException(Error(message$proxy5)).o;
    }
  } else {
    var data = target.data;
    if (((data === (void 0)) || (!$m_Ltrivalibs_graphics_painter_pixels$package$PixelData$().gC(format, data)))) {
      var message$proxy6 = (((where + ": PixelImage.data must be the array type of '") + format) + "' (Uint8Array / Float16Array / Float32Array)");
      throw new $c_sjs_js_JavaScriptException(Error(message$proxy6)).o;
    }
    var length = $m_Ltrivalibs_graphics_painter_pixels$package$PixelData$().gx(data);
    if ((length !== (Math.imul(width, height) << 2))) {
      var message$proxy7 = ((((where + ": PixelImage.data length ") + length) + " is not width \u00b7 height \u00b7 4 = ") + (Math.imul(width, height) << 2));
      throw new $c_sjs_js_JavaScriptException(Error(message$proxy7)).o;
    }
  }
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$, "trivalibs.graphics.painter.pixels$package$PixelTarget$", ({
  bS: 1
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
$p.fh = (function(source) {
  return ((!(!("data" in source))) && (!(!("format" in source))));
});
$p.fz = (function(queue, source, texture, width, height, flipY, premultipliedAlpha) {
  if (this.fh(source)) {
    var data = source.data;
    var $x_1 = data.buffer;
    var value = (data.byteOffset | 0);
    var value$1 = Math.imul(width, $m_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$().f7(source.format));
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
  bT: 1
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
  this.aF = null;
  this.bS = null;
  this.aF = [];
  this.bS = [];
}
$p = $c_Ltrivalibs_graphics_shader_SchemaBuiltins.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaBuiltins;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaBuiltins() {
}
$h_Ltrivalibs_graphics_shader_SchemaBuiltins.prototype = $p;
$p.ba = (function(name, tpe) {
  this.aF.push(name);
  this.bS.push(tpe);
  return this;
});
var $d_Ltrivalibs_graphics_shader_SchemaBuiltins = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaBuiltins, "trivalibs.graphics.shader.SchemaBuiltins", ({
  bU: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaFields() {
  this.u = null;
  this.ab = null;
  this.b7 = null;
  this.u = [];
  this.ab = [];
  this.b7 = [];
}
$p = $c_Ltrivalibs_graphics_shader_SchemaFields.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaFields;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaFields() {
}
$h_Ltrivalibs_graphics_shader_SchemaFields.prototype = $p;
$p.x = (function(name, tpe, vis) {
  this.u.push(name);
  this.ab.push(tpe);
  this.b7.push(vis);
  return this;
});
var $d_Ltrivalibs_graphics_shader_SchemaFields = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaFields, "trivalibs.graphics.shader.SchemaFields", ({
  bV: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaFields$() {
  this.eB = null;
  this.eC = null;
  this.ez = null;
  this.cW = null;
  this.eA = null;
  this.bT = null;
  this.cV = null;
  this.cU = null;
  $n_Ltrivalibs_graphics_shader_SchemaFields$ = this;
  this.eB = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().ba("vertexIndex", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$()).ba("instanceIndex", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$());
  this.eC = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().ba("position", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$());
  this.ez = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().ba("frontFacing", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$());
  this.cW = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().ba("vertex_index", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$());
  this.eA = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins();
  this.bT = new $c_Ltrivalibs_graphics_shader_SchemaFields().x("color", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 0);
  this.cV = new $c_Ltrivalibs_graphics_shader_SchemaFields().x("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
  this.cU = new $c_Ltrivalibs_graphics_shader_SchemaFields();
}
$p = $c_Ltrivalibs_graphics_shader_SchemaFields$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaFields$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaFields$() {
}
$h_Ltrivalibs_graphics_shader_SchemaFields$.prototype = $p;
var $d_Ltrivalibs_graphics_shader_SchemaFields$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaFields$, "trivalibs.graphics.shader.SchemaFields$", ({
  bW: 1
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
  this.Y = null;
  this.Y = target;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_AssignTarget.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_AssignTarget;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_AssignTarget() {
}
$h_Ltrivalibs_graphics_shader_dsl_AssignTarget.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_AssignTarget = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_AssignTarget, "trivalibs.graphics.shader.dsl.AssignTarget", ({
  c1: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_FnRegistry() {
  this.cX = null;
  this.ap = null;
  this.cX = ({});
  this.ap = [];
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FnRegistry() {
}
$h_Ltrivalibs_graphics_shader_dsl_FnRegistry.prototype = $p;
$p.fA = (function(d) {
  if ((!(!(!(!(!this.cX.hasOwnProperty(d.w))))))) {
    this.cX[d.w] = true;
    var array = d.aH;
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      this.fA(array[i]);
      i = ((1 + i) | 0);
    }
    this.ap.push(d);
  }
});
var $d_Ltrivalibs_graphics_shader_dsl_FnRegistry = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FnRegistry, "trivalibs.graphics.shader.dsl.FnRegistry", ({
  c2: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$() {
  this.s = null;
  this.s = null;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FnRegistry$() {
}
$h_Ltrivalibs_graphics_shader_dsl_FnRegistry$.prototype = $p;
$p.du = (function(d) {
  var r = this.s;
  if ((r !== null)) {
    r.fA(d);
  }
});
var $d_Ltrivalibs_graphics_shader_dsl_FnRegistry$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FnRegistry$, "trivalibs.graphics.shader.dsl.FnRegistry$", ({
  c3: 1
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
  this.ac = null;
  this.bU = null;
  this.cY = null;
  this.fJ = null;
  this.ac = in$1;
  this.bU = out;
  this.cY = bindings;
  this.fJ = textures;
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FragmentCtx() {
}
$h_Ltrivalibs_graphics_shader_dsl_FragmentCtx.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_FragmentCtx = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FragmentCtx, "trivalibs.graphics.shader.dsl.FragmentCtx", ({
  c4: 1
}));
function $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, data) {
  if ((!(!(!(!(!$thiz.cZ.hasOwnProperty(data.w))))))) {
    var dict = $thiz.cZ;
    var key = data.w;
    dict[key] = true;
    var array = data.aH;
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      $p_Ltrivalibs_graphics_shader_dsl_LayerProgram__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, array[i]);
      i = ((1 + i) | 0);
    }
    $thiz.d0.push(data.bV);
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_LayerProgram() {
  this.b8 = null;
  this.d0 = null;
  this.cZ = null;
  this.b8 = "";
  this.d0 = [];
  this.cZ = ({});
}
$p = $c_Ltrivalibs_graphics_shader_dsl_LayerProgram.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_LayerProgram;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_LayerProgram() {
}
$h_Ltrivalibs_graphics_shader_dsl_LayerProgram.prototype = $p;
$p.c4 = (function() {
  return this.d0.join("\n\n");
});
var $d_Ltrivalibs_graphics_shader_dsl_LayerProgram = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_LayerProgram, "trivalibs.graphics.shader.dsl.LayerProgram", ({
  c5: 1
}));
function $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, data) {
  if ((!(!(!(!(!$thiz.d1.hasOwnProperty(data.w))))))) {
    var dict = $thiz.d1;
    var key = data.w;
    dict[key] = true;
    var array = data.aH;
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, array[i]);
      i = ((1 + i) | 0);
    }
    $thiz.d2.push(data.bV);
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_Program() {
  this.d4 = null;
  this.d3 = null;
  this.d2 = null;
  this.d1 = null;
  this.d4 = "";
  this.d3 = "";
  this.d2 = [];
  this.d1 = ({});
}
$p = $c_Ltrivalibs_graphics_shader_dsl_Program.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_Program;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_Program() {
}
$h_Ltrivalibs_graphics_shader_dsl_Program.prototype = $p;
$p.c4 = (function() {
  return this.d2.join("\n\n");
});
var $d_Ltrivalibs_graphics_shader_dsl_Program = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_Program, "trivalibs.graphics.shader.dsl.Program", ({
  c6: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_ReturnEmitter() {
}
$p = $c_Ltrivalibs_graphics_shader_dsl_ReturnEmitter.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_ReturnEmitter;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_ReturnEmitter() {
}
$h_Ltrivalibs_graphics_shader_dsl_ReturnEmitter.prototype = $p;
$p.fS = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return (("  return " + v.c) + ";");
});
var $d_Ltrivalibs_graphics_shader_dsl_ReturnEmitter = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_ReturnEmitter, "trivalibs.graphics.shader.dsl.ReturnEmitter", ({
  c7: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(in$1, out, bindings, textures) {
  this.aq = null;
  this.aG = null;
  this.eD = null;
  this.aq = in$1;
  this.aG = out;
  this.eD = bindings;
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
  cb: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_WgslFnData(name, src, deps) {
  this.w = null;
  this.bV = null;
  this.aH = null;
  this.w = name;
  this.bV = src;
  this.aH = deps;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_WgslFnData.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_WgslFnData;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_WgslFnData() {
}
$h_Ltrivalibs_graphics_shader_dsl_WgslFnData.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_WgslFnData = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_WgslFnData, "trivalibs.graphics.shader.dsl.WgslFnData", ({
  cd: 1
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
$p.F = (function() {
  return [];
});
var $d_Ltrivalibs_graphics_shader_dsl_WgslFnData$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_WgslFnData$, "trivalibs.graphics.shader.dsl.WgslFnData$", ({
  ce: 1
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
$p.at = (function(fn, ds) {
  var seen = ({});
  var merged = [];
  var i = 0;
  while ((i < (fn.aH.length | 0))) {
    var d = fn.aH[i];
    if ((!(!(!(!(!seen.hasOwnProperty(d.w))))))) {
      seen[d.w] = true;
      merged.push(d);
    }
    i = ((1 + i) | 0);
  }
  ds.fd(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((d$3) => {
    if ((!(!(!(!(!seen.hasOwnProperty(d$3.w))))))) {
      seen[d$3.w] = true;
      merged.push(d$3);
    }
  })));
  return new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData(fn.w, fn.bV, merged);
});
$p.bc = (function(fn, a1) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().du(fn);
  return (((fn.w + "(") + a1) + ")");
});
$p.fY = (function(fn, a1, a2, a3, a4) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().du(fn);
  return (((((((((fn.w + "(") + a1) + ", ") + a2) + ", ") + a3) + ", ") + a4) + ")");
});
$p.fX = (function(fn, a1, a2, a3, a4, a5) {
  $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().du(fn);
  return (((((((((((fn.w + "(") + a1) + ", ") + a2) + ", ") + a3) + ", ") + a4) + ", ") + a5) + ")");
});
var $d_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$, "trivalibs.graphics.shader.dsl.fn$package$WgslFn$", ({
  cf: 1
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
$p.g3 = (function(device, bindGroupLayouts) {
  return device.createPipelineLayout(({
    "bindGroupLayouts": bindGroupLayouts
  }));
});
var $d_Ltrivalibs_graphics_shader_layouts$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_layouts$, "trivalibs.graphics.shader.layouts$", ({
  cg: 1
}));
var $n_Ltrivalibs_graphics_shader_layouts$;
function $m_Ltrivalibs_graphics_shader_layouts$() {
  if ((!$n_Ltrivalibs_graphics_shader_layouts$)) {
    $n_Ltrivalibs_graphics_shader_layouts$ = new $c_Ltrivalibs_graphics_shader_layouts$();
  }
  return $n_Ltrivalibs_graphics_shader_layouts$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$() {
  this.eG = null;
  this.eH = false;
  this.eI = null;
  this.eJ = false;
  this.eK = null;
  this.eL = false;
  this.eM = null;
  this.eN = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$() {
}
$h_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$.prototype = $p;
$p.fo = (function() {
  if ((!this.eH)) {
    this.eG = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_mod289_2", "fn noise_mod289_2(x: vec2<f32>) -> vec2<f32> {\n  return x - floor(x * (1.0 / 289.0)) * 289.0;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().F());
    this.eH = true;
  }
  return this.eG;
});
$p.gD = (function() {
  if ((!this.eJ)) {
    this.eI = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_mod289_3", "fn noise_mod289_3(x: vec3<f32>) -> vec3<f32> {\n  return x - floor(x * (1.0 / 289.0)) * 289.0;\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().F());
    this.eJ = true;
  }
  return this.eI;
});
$p.fr = (function() {
  if ((!this.eL)) {
    this.eK = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().at(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_permute_3", "fn noise_permute_3(x: vec3<f32>) -> vec3<f32> {\n  return noise_mod289_3(((x * 34.0) + 10.0) * x);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().F()), new $c_sjsr_WrappedVarArgs([this.gD()]));
    this.eL = true;
  }
  return this.eK;
});
$p.h3 = (function() {
  if ((!this.eN)) {
    this.eM = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().at(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("noise_seed_offsets", "fn noise_seed_offsets(seed: f32) -> vec2<f32> {\n  let h = hash1i(bitcast<u32>(seed));\n  return vec2<f32>(f32(h % 289u), f32((h / 289u) % 289u));\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().F()), new $c_sjsr_WrappedVarArgs([$m_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$().go()]));
    this.eN = true;
  }
  return this.eM;
});
var $d_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$, "trivalibs.graphics.shader.lib.noise.NoiseCommon$", ({
  ch: 1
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
$p.gc = (function(pos, octaves, lacunarity, gain, seed) {
  if ((seed === null)) {
    var WgslFn$_this = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy7 = $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$().gd();
    var a2$proxy4 = $m_Ltrivalibs_graphics_lib_args$package$().fx(octaves);
    var s$proxy7 = WgslFn$_this.fY(fn$proxy7, pos, a2$proxy4, lacunarity, gain);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy7);
  } else {
    var WgslFn$_this$2 = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$();
    var fn$proxy8 = $m_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$().ge();
    var a2$proxy5 = $m_Ltrivalibs_graphics_lib_args$package$().fx(octaves);
    var s$proxy8 = WgslFn$_this$2.fX(fn$proxy8, pos, a2$proxy5, lacunarity, gain, seed);
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), s$proxy8);
  }
});
var $d_Ltrivalibs_graphics_shader_lib_noise_Simplex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_Simplex$, "trivalibs.graphics.shader.lib.noise.Simplex$", ({
  ci: 1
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
  this.eS = null;
  this.eV = false;
  this.eT = null;
  this.eU = false;
  this.eO = null;
  this.eR = false;
  this.eP = null;
  this.eQ = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$.prototype = $p;
$p.gH = (function() {
  if ((!this.eV)) {
    this.eS = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().at(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_noise_2d", (("fn simplex_noise_2d(v: vec2<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__body2__Z__T(this, false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().F()), new $c_sjsr_WrappedVarArgs([$m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().fo(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().fr()]));
    this.eV = true;
  }
  return this.eS;
});
$p.gI = (function() {
  if ((!this.eU)) {
    this.eT = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().at(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_noise_2d_so", (("fn simplex_noise_2d_so(v: vec2<f32>, so: vec2<f32>) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__body2__Z__T(this, true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().F()), new $c_sjsr_WrappedVarArgs([$m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().fo(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().fr()]));
    this.eU = true;
  }
  return this.eT;
});
$p.gd = (function() {
  if ((!this.eR)) {
    this.eO = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().at(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_fbm_2d", (("fn simplex_fbm_2d(v: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__fbmBody__T__Z__T(this, "simplex_noise_2d", false)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().F()), new $c_sjsr_WrappedVarArgs([this.gH()]));
    this.eR = true;
  }
  return this.eO;
});
$p.ge = (function() {
  if ((!this.eQ)) {
    this.eP = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().at(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("simplex_fbm_2d_seeded", (("fn simplex_fbm_2d_seeded(v: vec2<f32>, octaves: i32, lacunarity: f32, gain: f32, seed: f32) -> f32 {\n" + $p_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$__fbmBody__T__Z__T(this, "simplex_noise_2d_so", true)) + "\n}"), $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().F()), new $c_sjsr_WrappedVarArgs([this.gI(), $m_Ltrivalibs_graphics_shader_lib_noise_NoiseCommon$().h3()]));
    this.eQ = true;
  }
  return this.eP;
});
var $d_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_noise_Simplex$wgsl$, "trivalibs.graphics.shader.lib.noise.Simplex$wgsl$", ({
  cj: 1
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
  this.f2 = null;
  this.f3 = false;
  this.eW = null;
  this.eX = false;
  this.f0 = null;
  this.f1 = false;
  this.eY = null;
  this.eZ = false;
}
$p = $c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$() {
}
$h_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$.prototype = $p;
$p.ho = (function() {
  if ((!this.f3)) {
    this.f2 = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("u32_to_f32", "fn u32_to_f32(x: u32) -> f32 {\n  return f32(x) / f32(0xffffffffu);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().F());
    this.f3 = true;
  }
  return this.f2;
});
$p.go = (function() {
  if ((!this.eX)) {
    this.eW = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("hash1i", "fn hash1i(x: u32) -> u32 {\n  var v = x;\n    v ^= v >> 16u;\n    v = v * 0x21f0aaadu;\n    v ^= v >> 15u;\n    v = v * 0xd35a2d97u;\n    return v ^ (v >> 15u);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().F());
    this.eX = true;
  }
  return this.eW;
});
$p.gp = (function() {
  if ((!this.f1)) {
    this.f0 = new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("hash21i", "fn hash21i(p: vec2<u32>) -> u32 {\n  var v = p;\n    v = v * vec2<u32>(73333u, 7777u);\n    v = v ^ (vec2<u32>(3333777777u, 3333777777u) >> (v >> vec2<u32>(28u, 28u)));\n    let n = v.x * v.y;\n    return n ^ (n >> 15u);\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().F());
    this.f1 = true;
  }
  return this.f0;
});
$p.c3 = (function() {
  if ((!this.eZ)) {
    this.eY = $m_Ltrivalibs_graphics_shader_dsl_fn$package$WgslFn$().at(new $c_Ltrivalibs_graphics_shader_dsl_WgslFnData("hash21", "fn hash21(p: vec2<u32>) -> f32 {\n  return u32_to_f32(hash21i(p));\n}", $m_Ltrivalibs_graphics_shader_dsl_WgslFnData$().F()), new $c_sjsr_WrappedVarArgs([this.gp(), this.ho()]));
    this.eZ = true;
  }
  return this.eY;
});
var $d_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_lib_random_Hash$wgsl$, "trivalibs.graphics.shader.lib.random.Hash$wgsl$", ({
  ck: 1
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
$p.dq = (function(name, locations, builtins) {
  var lines = [];
  var i = 0;
  while ((i < (locations.u.length | 0))) {
    lines.push((((((("  @location(" + i) + ") ") + locations.u[i]) + ": ") + locations.ab[i].ag()) + ","));
    i = ((1 + i) | 0);
  }
  i = 0;
  while ((i < (builtins.aF.length | 0))) {
    var b = builtins.bS[i];
    lines.push((((((("  @builtin(" + b.bh()) + ") ") + builtins.aF[i]) + ": ") + b.bi()) + ","));
    i = ((1 + i) | 0);
  }
  return (((lines.length | 0) === 0) ? "" : (((("struct " + name) + " {\n") + lines.join("\n")) + "\n}"));
});
$p.gl = (function(builtins) {
  var s = "";
  var i = 0;
  while ((i < (builtins.aF.length | 0))) {
    var b = builtins.bS[i];
    s = ((s + ((((", @builtin(" + b.bh()) + ") ") + builtins.aF[i]) + ": ")) + b.bi());
    i = ((1 + i) | 0);
  }
  return s;
});
$p.hq = (function(groups) {
  var decls = [];
  var g = 0;
  while ((g < (groups.length | 0))) {
    var f = groups[g];
    var i = 0;
    while ((i < (f.u.length | 0))) {
      var name = f.u[i];
      var t = f.ab[i];
      decls.push((t.as() ? (((((("@group(" + g) + ") @binding(") + i) + ") var ") + name) + ": sampler;") : (((((((("@group(" + g) + ") @binding(") + i) + ") var<uniform> ") + name) + ": ") + t.ag()) + ";")));
      i = ((1 + i) | 0);
    }
    g = ((1 + g) | 0);
  }
  return decls.join("\n");
});
$p.gO = (function(panels) {
  var decls = [];
  var i = 0;
  while ((i < (panels.u.length | 0))) {
    decls.push((((((("@group(1) @binding(" + i) + ") var ") + panels.u[i]) + ": ") + panels.ab[i].ag()) + ";"));
    i = ((1 + i) | 0);
  }
  return decls.join("\n");
});
$p.h8 = (function(attribs, vertBuiltinIn, varyings, vertBuiltinOut, fragBuiltinIn, fragOut, uniformGroups, helperFns, vertexBody, fragmentBody) {
  var all = [this.dq("VertexInput", attribs, vertBuiltinIn), this.dq("VertexOutput", varyings, vertBuiltinOut), this.dq("FragmentOutput", fragOut, $m_Ltrivalibs_graphics_shader_SchemaFields$().eA), this.hq(uniformGroups), helperFns, (("@vertex\nfn vs_main(in: VertexInput) -> VertexOutput {\n  var out: VertexOutput;\n" + vertexBody) + "\n  return out;\n}"), (((("@fragment\nfn fs_main(in: VertexOutput" + this.gl(fragBuiltinIn)) + ") -> FragmentOutput {\n  var out: FragmentOutput;\n") + fragmentBody) + "\n  return out;\n}")];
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
$p.hv = (function(attribs) {
  var attributes = [];
  var offset = 0;
  var i = 0;
  while ((i < (attribs.u.length | 0))) {
    var f = attribs.ab[i];
    var value = i;
    var value$1 = (offset << 2);
    var s = f.cb();
    attributes.push(({
      "shaderLocation": value,
      "offset": value$1,
      "format": s
    }));
    offset = ((offset + f.c1()) | 0);
    i = ((1 + i) | 0);
  }
  var value$2 = (offset << 2);
  return ({
    "arrayStride": value$2,
    "attributes": attributes
  });
});
$p.fU = (function(uniforms) {
  var entries = [];
  var i = 0;
  while ((i < (uniforms.u.length | 0))) {
    if (uniforms.ab[i].as()) {
      var value = i;
      var value$1 = (uniforms.b7[i] | 0);
      var _2 = ({});
      var $x_1 = ({
        "binding": value,
        "visibility": value$1,
        "sampler": _2
      });
    } else {
      var value$2 = i;
      var value$3 = (uniforms.b7[i] | 0);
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
$p.fV = (function(device, groups) {
  var out = [];
  var g = 0;
  while ((g < (groups.length | 0))) {
    var _2 = this.fU(groups[g]);
    var $x_1 = device.createBindGroupLayout(({
      "entries": _2
    }));
    out.push($x_1);
    g = ((1 + g) | 0);
  }
  return out;
});
$p.gN = (function(device, panels) {
  if (((panels.u.length | 0) === 0)) {
    return null;
  } else {
    var entries = [];
    var i = 0;
    while ((i < (panels.u.length | 0))) {
      var value = i;
      var value$1 = (panels.b7[i] | 0);
      var _2 = ((panels.ab[i], false) ? ({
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
$p.fg = (function(fields) {
  var dict = ({});
  var i = 0;
  while ((i < (fields.u.length | 0))) {
    var key$proxy1 = fields.u[i];
    var value$proxy1 = i;
    dict[key$proxy1] = value$proxy1;
    i = ((1 + i) | 0);
  }
  return dict;
});
var $d_Ltrivalibs_graphics_shader_schemaGen$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_schemaGen$, "trivalibs.graphics.shader.schemaGen$", ({
  cl: 1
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
$p.gU = (function() {
  return (+Math.random());
});
$p.aL = (function(min, max) {
  return (((+Math.random()) * (max - min)) + min);
});
$p.gV = (function() {
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2((+Math.random()), (+Math.random()));
});
var $d_Ltrivalibs_utils_random_random$package$ = new $TypeData().i($c_Ltrivalibs_utils_random_random$package$, "trivalibs.utils.random.random$package$", ({
  cu: 1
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
  this.fE = null;
  $n_jl_Character$ = this;
  this.fE = $constArrUDiffs_I(67, "1C]4m6m=c4]4]4]4]4]4]4]4]4]3g4]2m9]2m1Jm1m9s4g5mm6]3]4mm12>mEm1m6m1]3]=]DI]1<m24mIs4g2c4w9];]4]<]3m3m=m3mH]8]2m=mBHm3]4mK3{gggg2:g=m@]13]4E]");
}
$p = $c_jl_Character$.prototype = new $h_O();
$p.constructor = $c_jl_Character$;
/** @constructor */
function $h_jl_Character$() {
}
$h_jl_Character$.prototype = $p;
$p.hl = (function(codePoint) {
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
  $thiz.dw = s;
  if (writableStackTrace) {
    $thiz.gf();
  }
  return $thiz;
}
class $c_jl_Throwable extends Error {
  constructor() {
    super();
    this.dw = null;
  }
  dg() {
    return this.dw;
  }
  gf() {
    var reference = ((this instanceof $c_sjs_js_JavaScriptException) ? this.o : this);
    if ((Object.prototype.toString.call(reference) !== "[object Error]")) {
      if (((Error.captureStackTrace === (void 0)) || (!(!Object.isSealed(this))))) {
        new Error();
      } else {
        Error.captureStackTrace(this);
      }
    }
    return this;
  }
  y() {
    var className = $objectClassName(this);
    var message = this.dg();
    return ((message === null) ? className : ((className + ": ") + message));
  }
  S() {
    return $c_O.prototype.S.call(this);
  }
  get "message"() {
    var m = this.dg();
    return ((m === null) ? "" : m);
  }
  get "name"() {
    return $objectClassName(this);
  }
  "toString"() {
    return this.y();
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
$p.y = (function() {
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
$p.y = (function() {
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
$p.y = (function() {
  return "<function2>";
});
/** @constructor */
function $c_s_util_hashing_MurmurHash3$() {
  this.br = 0;
  this.dA = 0;
  this.fF = 0;
  $n_s_util_hashing_MurmurHash3$ = this;
  this.br = $f_T__hashCode__I("Seq");
  this.dA = $f_T__hashCode__I("Map");
  $f_T__hashCode__I("Set");
  this.fF = this.hr($m_sci_Nil$(), this.dA);
}
$p = $c_s_util_hashing_MurmurHash3$.prototype = new $h_s_util_hashing_MurmurHash3();
$p.constructor = $c_s_util_hashing_MurmurHash3$;
/** @constructor */
function $h_s_util_hashing_MurmurHash3$() {
}
$h_s_util_hashing_MurmurHash3$.prototype = $p;
$p.fu = (function(xs) {
  return ($is_sc_IndexedSeq(xs) ? this.gs(xs, this.br) : ((xs instanceof $c_sci_List) ? this.gz(xs, this.br) : this.gM(xs, this.br)));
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
function $c_Ltrivalibs_graphics_math_LerpBy$unitLerp$() {
}
$p = $c_Ltrivalibs_graphics_math_LerpBy$unitLerp$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_LerpBy$unitLerp$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_LerpBy$unitLerp$() {
}
$h_Ltrivalibs_graphics_math_LerpBy$unitLerp$.prototype = $p;
$p.fk = (function(a, b, t) {
  return (void 0);
});
var $d_Ltrivalibs_graphics_math_LerpBy$unitLerp$ = new $TypeData().i($c_Ltrivalibs_graphics_math_LerpBy$unitLerp$, "trivalibs.graphics.math.LerpBy$unitLerp$", ({
  ba: 1,
  T: 1
}));
var $n_Ltrivalibs_graphics_math_LerpBy$unitLerp$;
function $m_Ltrivalibs_graphics_math_LerpBy$unitLerp$() {
  if ((!$n_Ltrivalibs_graphics_math_LerpBy$unitLerp$)) {
    $n_Ltrivalibs_graphics_math_LerpBy$unitLerp$ = new $c_Ltrivalibs_graphics_math_LerpBy$unitLerp$();
  }
  return $n_Ltrivalibs_graphics_math_LerpBy$unitLerp$;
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
$p.fk = (function(a, b, t) {
  var t$1 = (+t);
  return new $c_Ltrivalibs_graphics_math_cpu_Vec2(((a.a * (1.0 - t$1)) + (b.a * t$1)), ((a.b * (1.0 - t$1)) + (b.b * t$1)));
});
var $d_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec2$lerpInstance$, "trivalibs.graphics.math.cpu.Vec2$lerpInstance$", ({
  bf: 1,
  T: 1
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
  this.dS = null;
  this.dT = false;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec4$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec4$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec4$() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec4$.prototype = $p;
$p.hm = (function() {
  if ((!this.dT)) {
    this.dS = new $c_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2();
    this.dT = true;
  }
  return this.dS;
});
var $d_Ltrivalibs_graphics_math_cpu_Vec4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4$, "trivalibs.graphics.math.cpu.Vec4$", ({
  bh: 1,
  bd: 1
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
  this.dU = null;
  this.dU = f$2;
}
$p = $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13() {
}
$h_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13.prototype = $p;
$p.hx = (function(s) {
  return this.dU.j(s);
});
var $d_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13 = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_LeftScalar$$anon$13, "trivalibs.graphics.math.gpu.LeftScalar$$anon$13", ({
  bl: 1,
  bj: 1
}));
function $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__($thiz, name) {
  $thiz.aN = name;
  $ct_Ltrivalibs_graphics_math_gpu_Expr__T__($thiz, name);
  return $thiz;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_LetExpr() {
  this.c = null;
  this.aN = null;
}
$p = $c_Ltrivalibs_graphics_math_gpu_LetExpr.prototype = new $h_Ltrivalibs_graphics_math_gpu_Expr();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_LetExpr;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_LetExpr() {
}
$h_Ltrivalibs_graphics_math_gpu_LetExpr.prototype = $p;
$p.M = (function(value) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return (((("  let " + this.aN) + " = ") + value.c) + ";");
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
$p.dj = (function(a, exp) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("pow(" + a.c) + ", ") + exp.c) + ")"));
});
$p.f4 = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("abs(" + a.c) + ")"));
});
$p.fw = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("sin(" + a.c) + ")"));
});
$p.g0 = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("saturate(" + a.c) + ")"));
});
$p.fc = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(" + a.c) + " * 2.0 - 1.0)"));
});
$p.de = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(" + a.c) + " * 0.5 + 0.5)"));
});
$p.c5 = (function(a, b, t) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("mix(" + a.c) + ", ") + b.c) + ", ") + t.c) + ")"));
});
$p.hc = (function(a, edge0, edge1) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((((("smoothstep(" + edge0.c) + ", ") + edge1.c) + ", ") + a.c) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumExt\uff3fFloatExpr$, "trivalibs.graphics.math.gpu.float_expr$package$given_NumExt_FloatExpr$", ({
  br: 1,
  cs: 1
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
$p.d8 = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.c) + " + ") + b.c) + ")"));
});
$p.fL = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.c) + " - ") + b.c) + ")"));
});
$p.b9 = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.c) + " * ") + b.c) + ")"));
});
$p.d7 = (function(a, b) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + a.c) + " / ") + b.c) + ")"));
});
$p.hp = (function(a) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(-" + a.c) + ")"));
});
$p.fM = (function(a, b) {
  return this.d8(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(b));
});
$p.bW = (function(a, b) {
  return this.b9(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(b));
});
$p.fK = (function(a, b) {
  return this.d7(a, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(b));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fNumOps\uff3fFloatExpr$, "trivalibs.graphics.math.gpu.float_expr$package$given_NumOps_FloatExpr$", ({
  bs: 1,
  ct: 1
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
$p.U = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.c + ".x"));
});
$p.au = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (v.c + ".y"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2BaseG\uff3fFloatExpr\uff3fVec2Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec2BaseG_FloatExpr_Vec2Expr$", ({
  bt: 1,
  bb: 1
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
$p.bX = (function(v, x$2, other) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.c) + " + ") + other.c) + ")"));
});
$p.gE = (function(v, x$2, scalar) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (((("(" + v.c) + " * ") + scalar.c) + ")"));
});
$p.fN = (function(v, x$2, scalar) {
  return this.gE(v, x$2, $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().p().j(scalar));
});
$p.gi = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("floor(" + v.c) + ")"));
});
$p.gk = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("fract(" + v.c) + ")"));
});
$p.gh = (function(v, x$2) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), (("(" + v.c) + " * 2.0 - 1.0)"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec2ImmutableOpsG_FloatExpr_Vec2Expr$", ({
  bu: 1,
  bc: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$;
function $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$)) {
    $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec2ImmutableOpsG\uff3fFloatExpr\uff3fVec2Expr$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_CanvasSurface(canvas, format) {
  this.C = null;
  this.cw = null;
  this.cx = null;
  this.cv = null;
  this.bz = null;
  this.C = canvas;
  this.cw = format;
  this.cx = null;
  this.cv = null;
  this.bz = [];
}
$p = $c_Ltrivalibs_graphics_painter_CanvasSurface.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_CanvasSurface;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_CanvasSurface() {
}
$h_Ltrivalibs_graphics_painter_CanvasSurface.prototype = $p;
$p.hw = (function() {
  return (this.C.width | 0);
});
$p.gr = (function() {
  return (this.C.height | 0);
});
$p.g2 = (function(painter) {
  var device = painter.f;
  this.cx = device.queue;
  var canvasContext = $m_Ltrivalibs_graphics_painter_WebGPU$().gm(this.C);
  var f$proxy1 = this.cw;
  canvasContext.configure(({
    "device": device,
    "format": f$proxy1
  }));
  this.cv = canvasContext;
  this.C.width = (this.C.clientWidth | 0);
  this.C.height = (this.C.clientHeight | 0);
  var observer = new ResizeObserver(((entries$3) => {
    var entry = entries$3[0];
    var rw = (+entry.contentRect.width);
    var rh = (+entry.contentRect.height);
    if (((rw > 0.0) && (rh > 0.0))) {
      var w = $doubleToInt(rw);
      var h = $doubleToInt(rh);
      if (((w !== (this.C.width | 0)) || (h !== (this.C.height | 0)))) {
        this.C.width = w;
        this.C.height = h;
        var k = 0;
        while ((k < (this.bz.length | 0))) {
          (0, this.bz[k])(w, h);
          k = ((1 + k) | 0);
        }
      }
    }
  }));
  observer.observe(this.C);
});
$p.g4 = (function() {
  return this.cv.getCurrentTexture();
});
$p.gS = (function(encoder) {
  this.cx.submit([encoder.finish()]);
});
$p.gL = (function(cb) {
  this.bz.push(cb);
});
var $d_Ltrivalibs_graphics_painter_CanvasSurface = new $TypeData().i($c_Ltrivalibs_graphics_painter_CanvasSurface, "trivalibs.graphics.painter.CanvasSurface", ({
  bC: 1,
  bN: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Layer(painter, shade) {
  this.e0 = 0;
  this.dZ = null;
  this.e2 = null;
  this.aU = null;
  this.cD = null;
  this.bC = 0;
  this.aT = 0;
  this.e1 = null;
  this.bD = null;
  this.bB = null;
  this.aU = shade;
  $f_Ltrivalibs_graphics_painter_Bindable__$init$__V(this);
  this.cD = null;
  this.bC = (-1);
  this.aT = (-1);
  this.e1 = [];
  this.bD = [];
  this.bB = new $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter);
}
$p = $c_Ltrivalibs_graphics_painter_Layer.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Layer;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Layer() {
}
$h_Ltrivalibs_graphics_painter_Layer.prototype = $p;
$p.bb = (function() {
  return this.e0;
});
$p.da = (function() {
  return this.dZ;
});
$p.dl = (function() {
  return this.e2;
});
$p.bY = (function(x$1) {
  this.e0 = x$1;
});
$p.db = (function(x$1) {
  this.dZ = x$1;
});
$p.dm = (function(x$1) {
  this.e2 = x$1;
});
$p.fv = (function() {
  return this.aU;
});
$p.ad = (function() {
  return this.e1;
});
$p.a1 = (function() {
  return this.bD;
});
$p.fm = (function() {
  return ((this.aU.b5 !== null) && (((this.bD.length | 0) === 0) || (this.bD[0] === null)));
});
$p.gR = (function(panel) {
  if (this.fm()) {
    var key$proxy1 = this.aU.cL[0];
    if ((!(!(!(!(!panel.cJ.hasOwnProperty(key$proxy1))))))) {
      var items = this.bB.aS;
      if (((items.length | 0) === 0)) {
        return true;
      } else {
        var any = false;
        var i = 0;
        while (((i < (items.length | 0)) && (!any))) {
          var pbs = items[i].a1();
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
$p.h6 = (function(blendState, mipSource, mipTarget) {
  if ((blendState !== (void 0))) {
    this.cD = blendState;
  }
  if ((mipSource !== (void 0))) {
    var v = (mipSource | 0);
    this.bC = v;
  }
  if ((mipTarget !== (void 0))) {
    var v$1 = (mipTarget | 0);
    this.aT = v$1;
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Layer = new $TypeData().i($c_Ltrivalibs_graphics_painter_Layer, "trivalibs.graphics.painter.Layer", ({
  bH: 1,
  V: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Shape(painter, form, shade) {
  this.ev = 0;
  this.eu = null;
  this.ey = null;
  this.b6 = null;
  this.cR = null;
  this.cP = null;
  this.cO = null;
  this.ew = null;
  this.ex = null;
  this.cQ = null;
  this.b6 = form;
  this.cR = shade;
  $f_Ltrivalibs_graphics_painter_Bindable__$init$__V(this);
  this.cP = "none";
  this.cO = null;
  this.ew = [];
  this.ex = [];
  this.cQ = new $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter);
}
$p = $c_Ltrivalibs_graphics_painter_Shape.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Shape;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Shape() {
}
$h_Ltrivalibs_graphics_painter_Shape.prototype = $p;
$p.bb = (function() {
  return this.ev;
});
$p.da = (function() {
  return this.eu;
});
$p.dl = (function() {
  return this.ey;
});
$p.bY = (function(x$1) {
  this.ev = x$1;
});
$p.db = (function(x$1) {
  this.eu = x$1;
});
$p.dm = (function(x$1) {
  this.ey = x$1;
});
$p.fv = (function() {
  return this.cR;
});
$p.ad = (function() {
  return this.ew;
});
$p.a1 = (function() {
  return this.ex;
});
$p.h7 = (function(cullMode, blendState) {
  if ((cullMode !== (void 0))) {
    this.cP = cullMode;
  }
  if ((blendState !== (void 0))) {
    this.cO = blendState;
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Shape = new $TypeData().i($c_Ltrivalibs_graphics_painter_Shape, "trivalibs.graphics.painter.Shape", ({
  bM: 1,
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
$p.bh = (function() {
  return "front_facing";
});
$p.bi = (function() {
  return "bool";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$, "trivalibs.graphics.shader.builtins$package$BuiltinFrontFacing$given_BuiltinType_BuiltinFrontFacing$", ({
  bX: 1,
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
$p.bh = (function() {
  return "instance_index";
});
$p.bi = (function() {
  return "u32";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$, "trivalibs.graphics.shader.builtins$package$BuiltinInstanceIndex$given_BuiltinType_BuiltinInstanceIndex$", ({
  bY: 1,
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
$p.bh = (function() {
  return "position";
});
$p.bi = (function() {
  return "vec4<f32>";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$, "trivalibs.graphics.shader.builtins$package$BuiltinPosition$given_BuiltinType_BuiltinPosition$", ({
  bZ: 1,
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
$p.bh = (function() {
  return "vertex_index";
});
$p.bi = (function() {
  return "u32";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$, "trivalibs.graphics.shader.builtins$package$BuiltinVertexIndex$given_BuiltinType_BuiltinVertexIndex$", ({
  c0: 1,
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
  this.d5 = null;
  this.d5 = prefix;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor() {
}
$h_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor.prototype = $p;
$p.af = (function(name) {
  return new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget(((this.d5 === "") ? name : ((this.d5 + ".") + name)));
});
var $d_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor, "trivalibs.graphics.shader.dsl.TypedAssignAccessor", ({
  c8: 1,
  o: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(prefix) {
  this.d6 = null;
  this.d6 = prefix;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor() {
}
$h_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor.prototype = $p;
$p.r = (function(name) {
  return ((this.d6 === "") ? $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), name) : $ct_Ltrivalibs_graphics_math_gpu_Expr__T__(new $c_Ltrivalibs_graphics_math_gpu_Expr(), ((this.d6 + ".") + name)));
});
var $d_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor, "trivalibs.graphics.shader.dsl.TypedExprAccessor", ({
  c9: 1,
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
  ca: 1,
  o: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_VertexOut(prefix) {
  this.eF = null;
  this.eE = null;
  this.eF = prefix;
  this.eE = new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget((prefix + ".position"));
}
$p = $c_Ltrivalibs_graphics_shader_dsl_VertexOut.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_VertexOut;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_VertexOut() {
}
$h_Ltrivalibs_graphics_shader_dsl_VertexOut.prototype = $p;
$p.af = (function(name) {
  return new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget(((this.eF + ".") + name));
});
var $d_Ltrivalibs_graphics_shader_dsl_VertexOut = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_VertexOut, "trivalibs.graphics.shader.dsl.VertexOut", ({
  cc: 1,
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
$p.ag = (function() {
  return "sampler";
});
$p.as = (function() {
  return true;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fSampler$, "trivalibs.graphics.shader.types$package$given_WGSLType_Sampler$", ({
  cq: 1,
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
$p.as = (function() {
  return false;
});
$p.ag = (function() {
  return "texture_2d<f32>";
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fWGSLType\uff3fTexture2D$, "trivalibs.graphics.shader.types$package$given_WGSLType_Texture2D$", ({
  cr: 1,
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
      return $thiz.bj;
      break;
    }
    case 1: {
      return $thiz.bk;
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
      return $thiz.bl;
      break;
    }
    case 1: {
      return $thiz.bm;
      break;
    }
    case 2: {
      return $thiz.bn;
      break;
    }
    case 3: {
      return $thiz.bo;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (n + " is out of bounds (min 0, max 3)"));
    }
  }
}
/** @constructor */
function $c_sc_Iterator$() {
  this.cd = null;
  $n_sc_Iterator$ = this;
  this.cd = new $c_sc_Iterator$$anon$19();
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
  this.dy = null;
  this.dy = f;
}
$p = $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919.prototype = new $h_sr_AbstractFunction1();
$p.constructor = $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919;
/** @constructor */
function $h_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919() {
}
$h_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919.prototype = $p;
$p.j = (function(x0) {
  return (0, this.dy)(x0);
});
var $d_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919 = new $TypeData().i($c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919, "scala.runtime.AbstractFunction1.$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919", ({
  aQ: 1,
  aP: 1,
  i: 1
}));
/** @constructor */
function $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(f) {
  this.dz = null;
  this.dz = f;
}
$p = $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8.prototype = new $h_sr_AbstractFunction2();
$p.constructor = $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8;
/** @constructor */
function $h_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8() {
}
$h_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8.prototype = $p;
$p.f6 = (function(x0, x1) {
  return (0, this.dz)(x0, x1);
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
$p.c2 = (function(f) {
  return ((arg1$2) => f.j(arg1$2));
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
$p.j = (function(x) {
  return new $c_Ltrivalibs_graphics_math_cpu_Vec4((+x.bl), (+x.bm), (+x.bn), (+x.bo));
});
var $d_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2, "trivalibs.graphics.math.cpu.Vec4$$anon$2", ({
  bi: 1,
  G: 1,
  i: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_VarExpr(name) {
  this.c = null;
  this.aN = null;
  this.cm = false;
  $ct_Ltrivalibs_graphics_math_gpu_LetExpr__T__(this, name);
  this.cm = false;
}
$p = $c_Ltrivalibs_graphics_math_gpu_VarExpr.prototype = new $h_Ltrivalibs_graphics_math_gpu_LetExpr();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_VarExpr;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_VarExpr() {
}
$h_Ltrivalibs_graphics_math_gpu_VarExpr.prototype = $p;
$p.M = (function(value) {
  if ((!this.cm)) {
    this.cm = true;
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return (((("  var " + this.aN) + " = ") + value.c) + ";");
  } else {
    $m_Ltrivalibs_graphics_math_gpu_expr$package$();
    return (((("  " + this.aN) + " = ") + value.c) + ";");
  }
});
var $d_Ltrivalibs_graphics_math_gpu_VarExpr = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_VarExpr, "trivalibs.graphics.math.gpu.VarExpr", ({
  bm: 1,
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
$p.j = (function(x) {
  return $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().dt((+x));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1 = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1, "trivalibs.graphics.math.gpu.float_expr$package$$anon$1", ({
  bq: 1,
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
$p.as = (function() {
  return false;
});
$p.ag = (function() {
  return "f32";
});
$p.cb = (function() {
  return "float32";
});
$p.c1 = (function() {
  return 1;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fDouble$, "trivalibs.graphics.shader.types$package$given_F32Type_Double$", ({
  cm: 1,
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
function $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$() {
}
$p = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$() {
}
$h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$.prototype = $p;
$p.as = (function() {
  return false;
});
$p.ag = (function() {
  return "f32";
});
$p.cb = (function() {
  return "float32";
});
$p.c1 = (function() {
  return 1;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$, "trivalibs.graphics.shader.types$package$given_F32Type_Float$", ({
  cn: 1,
  l: 1,
  v: 1
}));
var $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$;
function $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$() {
  if ((!$n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$)) {
    $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$ = new $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$();
  }
  return $n_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fFloat$;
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
$p.as = (function() {
  return false;
});
$p.ag = (function() {
  return "vec2<f32>";
});
$p.cb = (function() {
  return "float32x2";
});
$p.c1 = (function() {
  return 2;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec2$", ({
  co: 1,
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
function $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$() {
}
$p = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$() {
}
$h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$.prototype = $p;
$p.as = (function() {
  return false;
});
$p.ag = (function() {
  return "vec4<f32>";
});
$p.cb = (function() {
  return "float32x4";
});
$p.c1 = (function() {
  return 4;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec4$", ({
  cp: 1,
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
  this.t = null;
  this.t = "";
}
$p = $c_jl_StringBuilder.prototype = new $h_O();
$p.constructor = $c_jl_StringBuilder;
/** @constructor */
function $h_jl_StringBuilder() {
}
$h_jl_StringBuilder.prototype = $p;
$p.y = (function() {
  return this.t;
});
$p.B = (function() {
  return this.t.length;
});
$p.f9 = (function(index) {
  return this.t.charCodeAt(index);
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
$p.d9 = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.ae = (function() {
  return this;
});
$p.y = (function() {
  return "<iterator>";
});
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
  this.bj = null;
  this.bk = null;
  this.bj = _1;
  this.bk = _2;
}
$p = $c_T2.prototype = new $h_O();
$p.constructor = $c_T2;
/** @constructor */
function $h_T2() {
}
$h_T2.prototype = $p;
$p.c6 = (function() {
  return 2;
});
$p.c7 = (function(n) {
  return $f_s_Product2__productElement__I__O(this, n);
});
$p.y = (function() {
  return (((("(" + this.bj) + ",") + this.bk) + ")");
});
$p.bg = (function() {
  return "Tuple2";
});
$p.S = (function() {
  return $m_s_util_hashing_MurmurHash3$().dk(this, (-116390334), true);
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
  this.bl = null;
  this.bm = null;
  this.bn = null;
  this.bo = null;
  this.bl = _1;
  this.bm = _2;
  this.bn = _3;
  this.bo = _4;
}
$p = $c_T4.prototype = new $h_O();
$p.constructor = $c_T4;
/** @constructor */
function $h_T4() {
}
$h_T4.prototype = $p;
$p.c6 = (function() {
  return 4;
});
$p.c7 = (function(n) {
  return $f_s_Product4__productElement__I__O(this, n);
});
$p.S = (function() {
  return $m_s_util_hashing_MurmurHash3$().dk(this, (-1542739752), true);
});
$p.bg = (function() {
  return "Tuple4";
});
$p.y = (function() {
  return (((((((("(" + this.bl) + ",") + this.bm) + ",") + this.bn) + ",") + this.bo) + ")");
});
var $d_T4 = new $TypeData().i($c_T4, "scala.Tuple4", ({
  ah: 1,
  h: 1,
  n: 1,
  af: 1,
  a: 1
}));
function $f_sc_Iterable__toString__T($thiz) {
  return $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, ($thiz.dc() + "("), ", ", ")");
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
$p.gG = (function() {
  throw new $c_ju_NoSuchElementException("next on empty iterator");
});
$p.aK = (function() {
  return 0;
});
$p.T = (function() {
  this.gG();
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
  var skipped = $thiz.gb(n);
  if (skipped.bd()) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
  }
  return skipped.gq();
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
  return $m_RTLong$().fy($thiz, $thizhi);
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
  var str = $m_jl_Character$().hl(ch);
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
$p.d9 = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.dc = (function() {
  return this.c9();
});
/** @constructor */
function $c_sc_IndexedSeqView$IndexedSeqViewIterator(self) {
  this.dx = null;
  this.bp = 0;
  this.av = 0;
  this.dx = self;
  this.bp = 0;
  this.av = self.B();
}
$p = $c_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_IndexedSeqView$IndexedSeqViewIterator;
/** @constructor */
function $h_sc_IndexedSeqView$IndexedSeqViewIterator() {
}
$h_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = $p;
$p.aK = (function() {
  return this.av;
});
$p.a0 = (function() {
  return (this.av > 0);
});
$p.T = (function() {
  if ((this.av > 0)) {
    var r = this.dx.N(this.bp);
    this.bp = ((1 + this.bp) | 0);
    this.av = ((this.av - 1) | 0);
    return r;
  } else {
    return $m_sc_Iterator$().cd.T();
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
  return ($thiz.c9() + "(<not computed>)");
}
class $c_sjs_js_JavaScriptException extends $c_jl_RuntimeException {
  constructor(exception) {
    super();
    this.o = null;
    this.o = exception;
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, null, null, true, true);
  }
  dg() {
    return $dp_toString__T(this.o);
  }
  bg() {
    return "JavaScriptException";
  }
  c6() {
    return 1;
  }
  c7(x$1) {
    return ((x$1 === 0) ? this.o : $m_sr_Statics$().gw(x$1));
  }
  S() {
    return $m_s_util_hashing_MurmurHash3$().dk(this, 1744042595, true);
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
    if (((n$tailLocal1 <= 0) || s$tailLocal1.bd())) {
      return s$tailLocal1;
    } else {
      var n$tailLocal1$tmp1 = ((n$tailLocal1 - 1) | 0);
      var s$tailLocal1$tmp1 = s$tailLocal1.hh();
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
$p.y = (function() {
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
$p.y = (function() {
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
  $thiz.bq = underlying;
  return $thiz;
}
/** @constructor */
function $c_sc_SeqView$Id() {
  this.bq = null;
}
$p = $c_sc_SeqView$Id.prototype = new $h_sc_AbstractSeqView();
$p.constructor = $c_sc_SeqView$Id;
/** @constructor */
function $h_sc_SeqView$Id() {
}
$h_sc_SeqView$Id.prototype = $p;
$p.N = (function(idx) {
  return this.bq.N(idx);
});
$p.B = (function() {
  return this.bq.B();
});
/** @constructor */
function $c_sc_IndexedSeqView$Id(underlying) {
  this.bq = null;
  $ct_sc_SeqView$Id__sc_SeqOps__(this, underlying);
}
$p = $c_sc_IndexedSeqView$Id.prototype = new $h_sc_SeqView$Id();
$p.constructor = $c_sc_IndexedSeqView$Id;
/** @constructor */
function $h_sc_IndexedSeqView$Id() {
}
$h_sc_IndexedSeqView$Id.prototype = $p;
$p.aK = (function() {
  return this.B();
});
$p.ae = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(this);
});
$p.c9 = (function() {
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
  this.ce = null;
  this.ce = array;
}
$p = $c_sjsr_WrappedVarArgs.prototype = new $h_O();
$p.constructor = $c_sjsr_WrappedVarArgs;
/** @constructor */
function $h_sjsr_WrappedVarArgs() {
}
$h_sjsr_WrappedVarArgs.prototype = $p;
$p.ae = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(new $c_sc_IndexedSeqView$Id(this));
});
$p.aK = (function() {
  return this.B();
});
$p.S = (function() {
  return $m_s_util_hashing_MurmurHash3$().fu(this);
});
$p.y = (function() {
  return $f_sc_Iterable__toString__T(this);
});
$p.fd = (function(f) {
  $f_sc_IterableOnceOps__foreach__F1__V(this, f);
});
$p.d9 = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.B = (function() {
  return (this.ce.length | 0);
});
$p.N = (function(idx) {
  return this.ce[idx];
});
$p.dc = (function() {
  return "WrappedVarArgs";
});
$p.j = (function(v1) {
  return this.N((v1 | 0));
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
$p.N = (function(n) {
  return $f_sc_LinearSeqOps__apply__I__O(this, n);
});
$p.c9 = (function() {
  return "LinearSeq";
});
$p.bd = (function() {
  return (this === $m_sci_Nil$());
});
$p.fd = (function(f) {
  var these = this;
  while ((!these.bd())) {
    f.j(these.dh());
    these.dr();
  }
});
$p.B = (function() {
  var these = this;
  var len = 0;
  while ((!these.bd())) {
    len = ((1 + len) | 0);
    these.dr();
  }
  return len;
});
$p.dc = (function() {
  return "List";
});
$p.gb = (function(n) {
  return $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq(this, n, this);
});
$p.j = (function(v1) {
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
$p.c6 = (function() {
  return 0;
});
$p.bg = (function() {
  return "Nil";
});
$p.c7 = (function(n) {
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
$p.dh = (function() {
  throw new $c_ju_NoSuchElementException("head of empty list");
});
$p.dr = (function() {
  throw new $c_jl_UnsupportedOperationException("tail of empty list");
});
$p.aK = (function() {
  return 0;
});
$p.ae = (function() {
  return $m_sc_Iterator$().cd;
});
$p.gq = (function() {
  this.dh();
});
$p.hh = (function() {
  this.dr();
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
$p.ae = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(new $c_sc_IndexedSeqView$Id(this));
});
$p.c9 = (function() {
  return "IndexedSeq";
});
$p.B = (function() {
  return this.a3.B();
});
$p.aK = (function() {
  return this.a3.B();
});
$p.y = (function() {
  return this.a3.t;
});
$p.N = (function(i) {
  return $bC(this.a3.f9(i));
});
$p.j = (function(v1) {
  var i = (v1 | 0);
  return $bC(this.a3.f9(i));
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
  $m_Lsketches_experiments_strokes_study1_StrokeStudy1$package$().hf(arg);
});
export { $e_sketch as sketch };
