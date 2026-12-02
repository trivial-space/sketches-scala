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
  return (arg0.$classData.Z ? arg0.u() : $objectClone(arg0));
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
        return null.fG();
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
        return instance.M();
      } else if ((instance instanceof $Long)) {
        return $f_jl_Long__hashCode__I(instance.l, instance.h);
      } else if ((instance instanceof $Char)) {
        return $f_jl_Character__hashCode__I(instance.c);
      } else {
        return $c_O.prototype.M.call(instance);
      }
    }
  }
}
function $dp_indexOf__I__I(instance, x0) {
  if (((typeof instance) === "string")) {
    return $f_T__indexOf__I__I(instance, x0);
  } else {
    return instance.fH(x0);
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
$p.M = (function() {
  return $systemIdentityHashCode(this);
});
$p.k = (function() {
  var i = this.M();
  return (($objectClassName(this) + "@") + (i >>> 0.0).toString(16));
});
$p.toString = (function() {
  return this.k();
});
function $ac_O(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Array(arg);
    for (var i = 0; (i < arg); (i++)) {
      this.a[i] = null;
    }
  } else {
    this.a = arg;
  }
}
$p = $ac_O.prototype = new $h_O();
$p.constructor = $ac_O;
$p.B = (function(srcPos, dest, destPos, length) {
  $arraycopyGeneric(this.a, srcPos, dest.a, destPos, length);
});
$p.u = (function() {
  return new $ac_O(this.a.slice());
});
function $ah_O() {
}
$ah_O.prototype = $p;
function $ac_Z(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Array(arg);
    for (var i = 0; (i < arg); (i++)) {
      this.a[i] = false;
    }
  } else {
    this.a = arg;
  }
}
$p = $ac_Z.prototype = new $h_O();
$p.constructor = $ac_Z;
$p.B = (function(srcPos, dest, destPos, length) {
  $arraycopyGeneric(this.a, srcPos, dest.a, destPos, length);
});
$p.u = (function() {
  return new $ac_Z(this.a.slice());
});
function $ac_C(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Uint16Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_C.prototype = new $h_O();
$p.constructor = $ac_C;
$p.B = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.u = (function() {
  return new $ac_C(this.a.slice());
});
function $ac_B(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Int8Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_B.prototype = new $h_O();
$p.constructor = $ac_B;
$p.B = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.u = (function() {
  return new $ac_B(this.a.slice());
});
function $ac_S(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Int16Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_S.prototype = new $h_O();
$p.constructor = $ac_S;
$p.B = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.u = (function() {
  return new $ac_S(this.a.slice());
});
function $ac_I(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Int32Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_I.prototype = new $h_O();
$p.constructor = $ac_I;
$p.B = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.u = (function() {
  return new $ac_I(this.a.slice());
});
function $ac_J(arg) {
  if (((typeof arg) === "number")) {
    arg = (arg << 1);
    this.a = new Int32Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_J.prototype = new $h_O();
$p.constructor = $ac_J;
$p.B = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray((srcPos << 1), (((srcPos + length) | 0) << 1)), (destPos << 1));
});
$p.u = (function() {
  return new $ac_J(this.a.slice());
});
function $ac_F(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Float32Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_F.prototype = new $h_O();
$p.constructor = $ac_F;
$p.B = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.u = (function() {
  return new $ac_F(this.a.slice());
});
function $ac_D(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Float64Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_D.prototype = new $h_O();
$p.constructor = $ac_D;
$p.B = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.u = (function() {
  return new $ac_D(this.a.slice());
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
    r: 1,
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
    var u = result.a;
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
      this.a = new Array(arg);
      for (var i = 0; (i < arg); (i++)) {
        this.a[i] = null;
      }
    } else {
      this.a = arg;
    }
  }
  var $p = ArrayClass.prototype = new $ah_O();
  $p.constructor = ArrayClass;
  $p.B = (function(srcPos, dest, destPos, length) {
    $arraycopyGeneric(this.a, srcPos, dest.a, destPos, length);
  });
  $p.u = (function() {
    return new ArrayClass(this.a.slice());
  });
  $p.$classData = this;
  var arrayBase = (componentData.B || componentData);
  var arrayDepth = (componentData.D + 1);
  var name = ("[" + componentData.E);
  this.C = ArrayClass;
  this.n = ({
    r: 1,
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
  a1: 1
}), ((x) => (x === (void 0))));
function $s_RTLong__remainderUnsigned__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().f9(alo, ahi, blo, bhi);
}
function $s_RTLong__remainder__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().f8(alo, ahi, blo, bhi);
}
function $s_RTLong__divideUnsigned__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().es(alo, ahi, blo, bhi);
}
function $s_RTLong__divide__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().er(alo, ahi, blo, bhi);
}
function $s_RTLong__fromDoubleBits__D__O__J(value, fpBitsDataView) {
  fpBitsDataView.setFloat64(0, value, true);
  var lo = (fpBitsDataView.getInt32(0, true) | 0);
  var hi = (fpBitsDataView.getInt32(4, true) | 0);
  return $bL(lo, hi);
}
function $s_RTLong__fromDouble__D__J(value) {
  return $m_RTLong$().dO(value);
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
  return $m_RTLong$().e4(lo, hi);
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
$p.e4 = (function(lo, hi) {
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
$p.dO = (function(value) {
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
$p.er = (function(alo, ahi, blo, bhi) {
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
$p.es = (function(alo, ahi, blo, bhi) {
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
$p.f8 = (function(alo, ahi, blo, bhi) {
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
$p.f9 = (function(alo, ahi, blo, bhi) {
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
  a3: 1
}));
var $n_RTLong$;
function $m_RTLong$() {
  if ((!$n_RTLong$)) {
    $n_RTLong$ = new $c_RTLong$();
  }
  return $n_RTLong$;
}
function $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, start, sep, end) {
  return (($thiz.aV() === 0) ? (("" + start) + end) : $thiz.dG($ct_scm_StringBuilder__(new $c_scm_StringBuilder()), start, sep, end).C.f);
}
function $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder($thiz, b, start, sep, end) {
  var jsb = b.C;
  if ((start.length !== 0)) {
    jsb.f = (("" + jsb.f) + start);
  }
  var it = $thiz.af();
  if (it.L()) {
    var obj = it.A();
    jsb.f = (("" + jsb.f) + obj);
    while (it.L()) {
      if ((sep.length !== 0)) {
        jsb.f = (("" + jsb.f) + sep);
      }
      var obj$1 = it.A();
      jsb.f = (("" + jsb.f) + obj$1);
    }
  }
  if ((end.length !== 0)) {
    jsb.f = (("" + jsb.f) + end);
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
$p.eQ = (function(lv_$_lo, lv_$_hi) {
  return ((lv_$_hi === (lv_$_lo >> 31)) ? lv_$_lo : (lv_$_lo ^ lv_$_hi));
});
$p.et = (function(dv) {
  var iv = $doubleToInt(dv);
  if ((iv === dv)) {
    return iv;
  } else {
    var $x_1 = $m_RTLong$().dO(dv);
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
$p.n = (function(x) {
  if ((x === null)) {
    return 0;
  } else if (((typeof x) === "number")) {
    return this.et((+x));
  } else if ((x instanceof $Long)) {
    var $x_1 = $uJ(x);
    return this.eQ($x_1.l, $x_1.h);
  } else {
    return $dp_hashCode__I(x);
  }
});
$p.eN = (function(n) {
  throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
});
var $d_sr_Statics$ = new $TypeData().i($c_sr_Statics$, "scala.runtime.Statics$", ({
  aN: 1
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
$p.d = (function(hash, data) {
  var h = this.dY(hash, data);
  var i = h;
  h = ((i << 13) | ((i >>> 19) | 0));
  return ((Math.imul(5, h) - 430675100) | 0);
});
$p.dY = (function(hash, data) {
  var k = data;
  k = Math.imul((-862048943), k);
  var i = k;
  k = ((i << 15) | ((i >>> 17) | 0));
  k = Math.imul(461845907, k);
  return (hash ^ k);
});
$p.z = (function(hash, length) {
  return this.bL((hash ^ length));
});
$p.bL = (function(hash) {
  var h = hash;
  h = (h ^ ((h >>> 16) | 0));
  h = Math.imul((-2048144789), h);
  h = (h ^ ((h >>> 13) | 0));
  h = Math.imul((-1028477387), h);
  h = (h ^ ((h >>> 16) | 0));
  return h;
});
$p.e0 = (function(x, seed, ignorePrefix) {
  var arr = x.cC();
  if ((arr === 0)) {
    return ((!ignorePrefix) ? $f_T__hashCode__I(x.bK()) : seed);
  } else {
    var h = seed;
    if ((!ignorePrefix)) {
      h = this.d(h, $f_T__hashCode__I(x.bK()));
    }
    var i = 0;
    while ((i < arr)) {
      h = this.d(h, $m_sr_Statics$().n(x.cD(i)));
      i = ((1 + i) | 0);
    }
    return this.z(h, arr);
  }
});
$p.fv = (function(xs, seed) {
  var a = 0;
  var b = 0;
  var n = 0;
  var c = 1;
  var iterator = xs.af();
  while (iterator.L()) {
    var x = iterator.A();
    var h = $m_sr_Statics$().n(x);
    a = ((a + h) | 0);
    b = (b ^ h);
    c = Math.imul(c, (1 | h));
    n = ((1 + n) | 0);
  }
  var h$2 = seed;
  h$2 = this.d(h$2, a);
  h$2 = this.d(h$2, b);
  h$2 = this.dY(h$2, c);
  return this.z(h$2, n);
});
$p.eZ = (function(xs, seed) {
  var it = xs.af();
  var h = seed;
  if ((!it.L())) {
    return this.z(h, 0);
  }
  var x0 = it.A();
  if ((!it.L())) {
    return this.z(this.d(h, $m_sr_Statics$().n(x0)), 1);
  }
  var x1 = it.A();
  var initial = $m_sr_Statics$().n(x0);
  h = this.d(h, initial);
  var h0 = h;
  var prev = $m_sr_Statics$().n(x1);
  var rangeDiff = ((prev - initial) | 0);
  var i = 2;
  while (it.L()) {
    h = this.d(h, prev);
    var hash = $m_sr_Statics$().n(it.A());
    if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
      h = this.d(h, hash);
      i = ((1 + i) | 0);
      while (it.L()) {
        h = this.d(h, $m_sr_Statics$().n(it.A()));
        i = ((1 + i) | 0);
      }
      return this.z(h, i);
    }
    prev = hash;
    i = ((1 + i) | 0);
  }
  return this.bL(this.d(this.d(h0, rangeDiff), prev));
});
$p.f7 = (function(start, step, last, seed) {
  return this.bL(this.d(this.d(this.d(seed, start), step), last));
});
$p.eI = (function(a, seed) {
  var h = seed;
  var l = a.o();
  switch (l) {
    case 0: {
      return this.z(h, 0);
      break;
    }
    case 1: {
      return this.z(this.d(h, $m_sr_Statics$().n(a.y(0))), 1);
      break;
    }
    default: {
      var initial = $m_sr_Statics$().n(a.y(0));
      h = this.d(h, initial);
      var h0 = h;
      var prev = $m_sr_Statics$().n(a.y(1));
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.d(h, prev);
        var hash = $m_sr_Statics$().n(a.y(i));
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.d(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.d(h, $m_sr_Statics$().n(a.y(i)));
            i = ((1 + i) | 0);
          }
          return this.z(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.bL(this.d(this.d(h0, rangeDiff), prev));
    }
  }
});
$p.eP = (function(xs, seed) {
  var n = 0;
  var h = seed;
  var rangeState = 0;
  var rangeDiff = 0;
  var prev = 0;
  var initial = 0;
  var elems = xs;
  while ((!elems.bI())) {
    elems.dS();
  }
  return ((rangeState === 2) ? this.f7(initial, rangeDiff, prev, seed) : this.z(h, n));
});
/** @constructor */
function $c_Lsketches_base\uff3ftriangle_BaseTriangle$package$() {
}
$p = $c_Lsketches_base\uff3ftriangle_BaseTriangle$package$.prototype = new $h_O();
$p.constructor = $c_Lsketches_base\uff3ftriangle_BaseTriangle$package$;
/** @constructor */
function $h_Lsketches_base\uff3ftriangle_BaseTriangle$package$() {
}
$h_Lsketches_base\uff3ftriangle_BaseTriangle$package$.prototype = $p;
$p.ei = (function(canvas) {
  $m_Ltrivalibs_graphics_painter_Painter$().eJ(canvas, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((p$3) => {
    var program = new $c_Ltrivalibs_graphics_shader_dsl_Program();
    var ctx = new $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_VertexOut("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().Z;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().Z = reg;
    try {
      var AssignTarget_this = ctx.cw.dD;
      var value$proxy1 = $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$().fy(ctx.dC.bM("mvp"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().eD(), $m_Ltrivalibs_graphics_math_gpu_vec4$().dI(ctx.cv.bM("position"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().dR().K(1.0)), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$(), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$());
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x0 = (((("  " + AssignTarget_this.bD) + " = ") + value$proxy1.v) + ";");
      var AssignTarget_this$2 = ctx.cw.cE("color");
      var value$proxy3 = ctx.cv.bM("color");
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var x1 = (((("  " + AssignTarget_this$2.bD) + " = ") + value$proxy3.v) + ";");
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
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().Z = prev;
    }
    program.cs = $x_1;
    var array$1 = reg.co;
    var len = (array$1.length | 0);
    var i$1 = 0;
    while ((i$1 < len)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$1[i$1]);
      i$1 = ((1 + i$1) | 0);
    }
    var ctx$2 = new $c_Ltrivalibs_graphics_shader_dsl_FragmentCtx(new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor("in"), new $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor("out"), new $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(""), new $c_Ltrivalibs_graphics_shader_dsl_TypedPanelAccessor());
    var reg$2 = new $c_Ltrivalibs_graphics_shader_dsl_FnRegistry();
    var prev$2 = $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().Z;
    $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().Z = reg$2;
    try {
      var AssignTarget_this$1 = ctx$2.dB.cE("color");
      var value$proxy5 = $m_Ltrivalibs_graphics_math_gpu_vec4$().dI(ctx$2.dA.bM("color"), $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().dR().K(1.0));
      $m_Ltrivalibs_graphics_math_gpu_expr$package$();
      var $x_2 = (((("  " + AssignTarget_this$1.bD) + " = ") + value$proxy5.v) + ";");
    } finally {
      $m_Ltrivalibs_graphics_shader_dsl_FnRegistry$().Z = prev$2;
    }
    program.cr = $x_2;
    var array$2 = reg$2.co;
    var len$1 = (array$2.length | 0);
    var i$2 = 0;
    while ((i$2 < len$1)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V(program, array$2[i$2]);
      i$2 = ((1 + i$2) | 0);
    }
    var b = program.cs;
    var b$1 = program.cr;
    var helperFns$proxy1 = program.eG();
    var f$proxy1 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy2 = f$proxy1.ac("position", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var f$proxy3 = f$proxy2.ac("color", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var vertBuiltinIn = $m_Ltrivalibs_graphics_shader_SchemaFields$().dy;
    var f$proxy4 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    var f$proxy5 = f$proxy4.ac("color", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$(), 0);
    var fragOut = $m_Ltrivalibs_graphics_shader_SchemaFields$().dw;
    var f$proxy6 = new $c_Ltrivalibs_graphics_shader_SchemaFields();
    f$proxy6.ac("mvp", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$(), 3);
    var shade = $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade(p$3, f$proxy3, vertBuiltinIn, f$proxy5, fragOut, f$proxy6, new $c_Ltrivalibs_graphics_shader_SchemaFields(), b, b$1, helperFns$proxy1, false);
    var vertices = new $c_Ltrivalibs_graphics_buffers_VertexArray(new Float32Array(18), 3);
    var data = vertices.D;
    data[0] = 0.0;
    data[1] = 0.5;
    data[2] = 0.0;
    var data$1 = vertices.D;
    data$1[3] = 1.0;
    data$1[4] = 0.2;
    data$1[5] = 0.2;
    var data$2 = vertices.D;
    data$2[6] = (-0.5);
    data$2[7] = (-0.5);
    data$2[8] = 0.0;
    var data$3 = vertices.D;
    data$3[9] = 0.2;
    data$3[10] = 1.0;
    data$3[11] = 0.2;
    var data$4 = vertices.D;
    data$4[12] = 0.5;
    data$4[13] = (-0.5);
    data$4[14] = 0.0;
    var data$5 = vertices.D;
    data$5[15] = 0.2;
    data$5[16] = 0.4;
    data$5[17] = 1.0;
    var form = p$3.ey((void 0), vertices, (void 0), (void 0), (void 0), (void 0));
    var mvp = $m_Ltrivalibs_graphics_buffers_BufferBinding$().eW(p$3.b, 16);
    var Bindable_this = p$3.fk(form, shade, (void 0), (void 0));
    $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V(Bindable_this, 0, new $c_Ltrivalibs_graphics_painter_BindPair("mvp", mvp).cW);
    var cam = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().eg(1.0471975511965976, 1.0, 0.1, 100.0, 0.0, 0.0, new $c_Ltrivalibs_graphics_math_cpu_Vec3(0.0, 0.0, 2.5));
    var clearColor$1 = $m_Ltrivalibs_graphics_math_cpu_Vec4$().ft().K(new $c_T4(0.05, 0.06, 0.1, 1.0));
    var panel = p$3.f1((void 0), (void 0), clearColor$1, (void 0), true, (void 0), (void 0), (void 0), (void 0), Bindable_this, (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0), (void 0));
    p$3.eX(new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((v1$2, v2$2) => {
      var w = (+v1$2);
      var h = (+v2$2);
      var aspect$2 = (w / h);
      var fov$1 = cam.aO;
      var near$1 = cam.bA;
      var far$1 = cam.bz;
      var rotH$2 = cam.aP;
      var rotV$2 = cam.aQ;
      var pos$2 = cam.bB;
      cam.ff(fov$1, aspect$2, near$1, far$1, rotH$2, rotV$2, pos$2);
    })));
    $m_Ltrivalibs_utils_animation_animate$package$().ef(((time, p$2) => ((arg1$2) => {
      var tpf = (+arg1$2);
      time.ah = (time.ah + tpf);
      var angle = (time.ah / 1000.0);
      var x = 0.0;
      var y = 0.0;
      var z = 0.0;
      x = 0.0;
      y = 0.0;
      z = 0.0;
      var r = $m_Ltrivalibs_graphics_math_cpu_Quat$().dP(angle);
      var x$1 = 0.0;
      var y$1 = 0.0;
      var z$1 = 0.0;
      x$1 = 1.0;
      y$1 = 1.0;
      z$1 = 1.0;
      var x$2 = r.b7;
      var y$2 = r.b8;
      var z$2 = r.b9;
      var w$1 = r.b6;
      var x2 = (x$2 + x$2);
      var y2 = (y$2 + y$2);
      var z2 = (z$2 + z$2);
      var xx = (x$2 * x2);
      var xy = (x$2 * y2);
      var xz = (x$2 * z2);
      var yy = (y$2 * y2);
      var yz = (y$2 * z2);
      var zz = (z$2 * z2);
      var wx = (w$1 * x2);
      var wy = (w$1 * y2);
      var wz = (w$1 * z2);
      var model = new $c_Ltrivalibs_graphics_math_cpu_Mat4(((1.0 - (yy + zz)) * x$1), ((xy + wz) * x$1), ((xz - wy) * x$1), 0.0, ((xy - wz) * y$1), ((1.0 - (xx + zz)) * y$1), ((yz + wx) * y$1), 0.0, ((xz + wy) * z$1), ((yz - wx) * z$1), ((1.0 - (xx + yy)) * z$1), 0.0, x, y, z, 1.0);
      var value$proxy7 = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), cam.cn, $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$(), cam.fB()), $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$(), model);
      var a = mvp.bR;
      a[0] = value$proxy7.ai;
      a[1] = value$proxy7.aj;
      a[2] = value$proxy7.ak;
      a[3] = value$proxy7.al;
      a[4] = value$proxy7.am;
      a[5] = value$proxy7.an;
      a[6] = value$proxy7.ao;
      a[7] = value$proxy7.ap;
      a[8] = value$proxy7.aq;
      a[9] = value$proxy7.ar;
      a[10] = value$proxy7.as;
      a[11] = value$proxy7.at;
      a[12] = value$proxy7.au;
      a[13] = value$proxy7.av;
      a[14] = value$proxy7.aw;
      a[15] = value$proxy7.ax;
      mvp.fw();
      p$2.f0(panel);
    }))(new $c_sr_DoubleRef(0.0), p$3));
  })));
});
var $d_Lsketches_base\uff3ftriangle_BaseTriangle$package$ = new $TypeData().i($c_Lsketches_base\uff3ftriangle_BaseTriangle$package$, "sketches.base_triangle.BaseTriangle$package$", ({
  aT: 1
}));
var $n_Lsketches_base\uff3ftriangle_BaseTriangle$package$;
function $m_Lsketches_base\uff3ftriangle_BaseTriangle$package$() {
  if ((!$n_Lsketches_base\uff3ftriangle_BaseTriangle$package$)) {
    $n_Lsketches_base\uff3ftriangle_BaseTriangle$package$ = new $c_Lsketches_base\uff3ftriangle_BaseTriangle$package$();
  }
  return $n_Lsketches_base\uff3ftriangle_BaseTriangle$package$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_buffers_BufferBinding(data, device) {
  this.bR = null;
  this.cN = null;
  this.bS = null;
  this.bR = data;
  this.cN = device;
  var value = (data.byteLength | 0);
  var $x_1 = device.createBuffer(({
    "size": value,
    "usage": 72
  }));
  this.bS = $x_1;
}
$p = $c_Ltrivalibs_graphics_buffers_BufferBinding.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_buffers_BufferBinding;
/** @constructor */
function $h_Ltrivalibs_graphics_buffers_BufferBinding() {
}
$h_Ltrivalibs_graphics_buffers_BufferBinding.prototype = $p;
$p.fw = (function() {
  this.cN.queue.writeBuffer(this.bS, 0.0, this.bR.buffer);
});
function $isArrayOf_Ltrivalibs_graphics_buffers_BufferBinding(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.K)));
}
var $d_Ltrivalibs_graphics_buffers_BufferBinding = new $TypeData().i($c_Ltrivalibs_graphics_buffers_BufferBinding, "trivalibs.graphics.buffers.BufferBinding", ({
  K: 1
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
$p.eW = (function(device, floats) {
  return new $c_Ltrivalibs_graphics_buffers_BufferBinding($p_Ltrivalibs_graphics_buffers_BufferBinding$__allocate__I__Ltrivalibs_graphics_buffers_F32Array(this, floats), device);
});
var $d_Ltrivalibs_graphics_buffers_BufferBinding$ = new $TypeData().i($c_Ltrivalibs_graphics_buffers_BufferBinding$, "trivalibs.graphics.buffers.BufferBinding$", ({
  aU: 1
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
  this.D = null;
  this.cO = 0;
  this.D = data;
  this.cO = length;
}
$p = $c_Ltrivalibs_graphics_buffers_VertexArray.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_buffers_VertexArray;
/** @constructor */
function $h_Ltrivalibs_graphics_buffers_VertexArray() {
}
$h_Ltrivalibs_graphics_buffers_VertexArray.prototype = $p;
var $d_Ltrivalibs_graphics_buffers_VertexArray = new $TypeData().i($c_Ltrivalibs_graphics_buffers_VertexArray, "trivalibs.graphics.buffers.VertexArray", ({
  aV: 1
}));
function $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__perspective__D__D__D__D__O($thiz, fovY, aspect, near, far) {
  var p$proxy1 = (0.5 * fovY);
  var f = (1.0 / (+Math.tan(p$proxy1)));
  var infinite = (far === Infinity);
  var rInv = (1.0 / (near - far));
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4((f / aspect), 0.0, 0.0, 0.0, 0.0, f, 0.0, 0.0, 0.0, 0.0, (infinite ? (-1.0) : (far * rInv)), (-1.0), 0.0, 0.0, (infinite ? (-near) : ((near * far) * rInv)), 0.0);
}
function $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__matMul__O__Ltrivalibs_graphics_math_Mat4Base__O__O($thiz, m, x$2, other) {
  var a00 = m.ai;
  var a01 = m.aj;
  var a02 = m.ak;
  var a03 = m.al;
  var a10 = m.am;
  var a11 = m.an;
  var a12 = m.ao;
  var a13 = m.ap;
  var a20 = m.aq;
  var a21 = m.ar;
  var a22 = m.as;
  var a23 = m.at;
  var a30 = m.au;
  var a31 = m.av;
  var a32 = m.aw;
  var a33 = m.ax;
  var b00 = other.ai;
  var b01 = other.aj;
  var b02 = other.ak;
  var b03 = other.al;
  var b10 = other.am;
  var b11 = other.an;
  var b12 = other.ao;
  var b13 = other.ap;
  var b20 = other.aq;
  var b21 = other.ar;
  var b22 = other.as;
  var b23 = other.at;
  var b30 = other.au;
  var b31 = other.av;
  var b32 = other.aw;
  var b33 = other.ax;
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4(((((a00 * b00) + (a10 * b01)) + (a20 * b02)) + (a30 * b03)), ((((a01 * b00) + (a11 * b01)) + (a21 * b02)) + (a31 * b03)), ((((a02 * b00) + (a12 * b01)) + (a22 * b02)) + (a32 * b03)), ((((a03 * b00) + (a13 * b01)) + (a23 * b02)) + (a33 * b03)), ((((a00 * b10) + (a10 * b11)) + (a20 * b12)) + (a30 * b13)), ((((a01 * b10) + (a11 * b11)) + (a21 * b12)) + (a31 * b13)), ((((a02 * b10) + (a12 * b11)) + (a22 * b12)) + (a32 * b13)), ((((a03 * b10) + (a13 * b11)) + (a23 * b12)) + (a33 * b13)), ((((a00 * b20) + (a10 * b21)) + (a20 * b22)) + (a30 * b23)), ((((a01 * b20) + (a11 * b21)) + (a21 * b22)) + (a31 * b23)), ((((a02 * b20) + (a12 * b21)) + (a22 * b22)) + (a32 * b23)), ((((a03 * b20) + (a13 * b21)) + (a23 * b22)) + (a33 * b23)), ((((a00 * b30) + (a10 * b31)) + (a20 * b32)) + (a30 * b33)), ((((a01 * b30) + (a11 * b31)) + (a21 * b32)) + (a31 * b33)), ((((a02 * b30) + (a12 * b31)) + (a22 * b32)) + (a32 * b33)), ((((a03 * b30) + (a13 * b31)) + (a23 * b32)) + (a33 * b33)));
}
function $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__inverse__O__Ltrivalibs_graphics_math_Mat4Base__O($thiz, m, x$2) {
  var a00 = m.ai;
  var a01 = m.aj;
  var a02 = m.ak;
  var a03 = m.al;
  var a10 = m.am;
  var a11 = m.an;
  var a12 = m.ao;
  var a13 = m.ap;
  var a20 = m.aq;
  var a21 = m.ar;
  var a22 = m.as;
  var a23 = m.at;
  var a30 = m.au;
  var a31 = m.av;
  var a32 = m.aw;
  var a33 = m.ax;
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
  this.ai = 0.0;
  this.aj = 0.0;
  this.ak = 0.0;
  this.al = 0.0;
  this.am = 0.0;
  this.an = 0.0;
  this.ao = 0.0;
  this.ap = 0.0;
  this.aq = 0.0;
  this.ar = 0.0;
  this.as = 0.0;
  this.at = 0.0;
  this.au = 0.0;
  this.av = 0.0;
  this.aw = 0.0;
  this.ax = 0.0;
  this.ai = m00;
  this.aj = m01;
  this.ak = m02;
  this.al = m03;
  this.am = m10;
  this.an = m11;
  this.ao = m12;
  this.ap = m13;
  this.aq = m20;
  this.ar = m21;
  this.as = m22;
  this.at = m23;
  this.au = m30;
  this.av = m31;
  this.aw = m32;
  this.ax = m33;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Mat4.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Mat4;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Mat4() {
}
$h_Ltrivalibs_graphics_math_cpu_Mat4.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Mat4 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Mat4, "trivalibs.graphics.math.cpu.Mat4", ({
  b4: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Quat(x, y, z, w) {
  this.b7 = 0.0;
  this.b8 = 0.0;
  this.b9 = 0.0;
  this.b6 = 0.0;
  this.b7 = x;
  this.b8 = y;
  this.b9 = z;
  this.b6 = w;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Quat.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Quat;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Quat() {
}
$h_Ltrivalibs_graphics_math_cpu_Quat.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Quat = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Quat, "trivalibs.graphics.math.cpu.Quat", ({
  b7: 1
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
$p.eA = (function(angle) {
  var h = (0.5 * angle);
  return new $c_Ltrivalibs_graphics_math_cpu_Quat((+Math.sin(h)), 0.0, 0.0, (+Math.cos(h)));
});
$p.dP = (function(angle) {
  var h = (0.5 * angle);
  return new $c_Ltrivalibs_graphics_math_cpu_Quat(0.0, (+Math.sin(h)), 0.0, (+Math.cos(h)));
});
var $d_Ltrivalibs_graphics_math_cpu_Quat$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Quat$, "trivalibs.graphics.math.cpu.Quat$", ({
  b8: 1
}));
var $n_Ltrivalibs_graphics_math_cpu_Quat$;
function $m_Ltrivalibs_graphics_math_cpu_Quat$() {
  if ((!$n_Ltrivalibs_graphics_math_cpu_Quat$)) {
    $n_Ltrivalibs_graphics_math_cpu_Quat$ = new $c_Ltrivalibs_graphics_math_cpu_Quat$();
  }
  return $n_Ltrivalibs_graphics_math_cpu_Quat$;
}
function $f_Ltrivalibs_graphics_math_cpu_QuatImmutableOps__quatMul__O__Ltrivalibs_graphics_math_Vec4Base__O__O($thiz, q, x$2, p) {
  return new $c_Ltrivalibs_graphics_math_cpu_Quat((((((+x$2.N(q)) * (+x$2.O(p))) + ((+x$2.O(q)) * (+x$2.N(p)))) + ((+x$2.P(q)) * (+x$2.Q(p)))) - ((+x$2.Q(q)) * (+x$2.P(p)))), (((((+x$2.N(q)) * (+x$2.P(p))) - ((+x$2.O(q)) * (+x$2.Q(p)))) + ((+x$2.P(q)) * (+x$2.N(p)))) + ((+x$2.Q(q)) * (+x$2.O(p)))), (((((+x$2.N(q)) * (+x$2.Q(p))) + ((+x$2.O(q)) * (+x$2.P(p)))) - ((+x$2.P(q)) * (+x$2.O(p)))) + ((+x$2.Q(q)) * (+x$2.N(p)))), (((((+x$2.N(q)) * (+x$2.N(p))) - ((+x$2.O(q)) * (+x$2.O(p)))) - ((+x$2.P(q)) * (+x$2.P(p)))) - ((+x$2.Q(q)) * (+x$2.Q(p)))));
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec3(x, y, z) {
  this.ay = 0.0;
  this.az = 0.0;
  this.aA = 0.0;
  this.ay = x;
  this.az = y;
  this.aA = z;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec3.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec3;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec3() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec3.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec3 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec3, "trivalibs.graphics.math.cpu.Vec3", ({
  bc: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Vec4(x, y, z, w) {
  this.bb = 0.0;
  this.bc = 0.0;
  this.bd = 0.0;
  this.ba = 0.0;
  this.bb = x;
  this.bc = y;
  this.bd = z;
  this.ba = w;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec4.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec4;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec4() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec4.prototype = $p;
var $d_Ltrivalibs_graphics_math_cpu_Vec4 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4, "trivalibs.graphics.math.cpu.Vec4", ({
  bd: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_Expr(wgsl) {
  this.v = null;
  this.v = wgsl;
}
$p = $c_Ltrivalibs_graphics_math_gpu_Expr.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_Expr;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_Expr() {
}
$h_Ltrivalibs_graphics_math_gpu_Expr.prototype = $p;
$p.k = (function() {
  return this.v;
});
var $d_Ltrivalibs_graphics_math_gpu_Expr = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_Expr, "trivalibs.graphics.math.gpu.Expr", ({
  bg: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$() {
}
$p = $c_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$() {
}
$h_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$.prototype = $p;
$p.fq = (function(v) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return new $c_Ltrivalibs_graphics_math_gpu_Expr($m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$().ex(v));
});
var $d_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$, "trivalibs.graphics.math.gpu.cpu_interop$package$", ({
  bh: 1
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
var $d_Ltrivalibs_graphics_math_gpu_expr$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_expr$package$, "trivalibs.graphics.math.gpu.expr$package$", ({
  bi: 1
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
  this.cR = null;
  this.cS = false;
  this.cT = null;
  this.cU = false;
}
$p = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$() {
}
$h_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$.prototype = $p;
$p.ex = (function(v) {
  var s = ("" + v);
  return (((($f_T__indexOf__I__I(s, 46) >= 0) || ($f_T__indexOf__I__I(s, 69) >= 0)) || ($f_T__indexOf__I__I(s, 101) >= 0)) ? s : (s + ".0"));
});
$p.dR = (function() {
  if ((!this.cS)) {
    this.cR = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1();
    this.cS = true;
  }
  return this.cR;
});
$p.eD = (function() {
  if ((!this.cU)) {
    this.cT = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$6();
    this.cU = true;
  }
  return this.cT;
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$, "trivalibs.graphics.math.gpu.float_expr$package$", ({
  bj: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$;
function $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$)) {
    $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$;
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
$p.dI = (function(xyz, w) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return new $c_Ltrivalibs_graphics_math_gpu_Expr((((("vec4<f32>(" + xyz.v) + ", ") + w.v) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_vec4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_vec4$, "trivalibs.graphics.math.gpu.vec4$", ({
  bp: 1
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
  this.cV = null;
  this.bX = null;
  this.c0 = 0;
  this.bY = 0;
  this.bZ = 0;
  this.bT = null;
  this.bW = 0;
  this.bU = 0;
  this.bV = 0;
  this.a1 = null;
  this.aB = null;
  this.be = null;
  this.cV = runtimePanel;
  this.bX = null;
  this.c0 = (-1);
  this.bY = (-1);
  this.bZ = (-1);
  this.bT = null;
  this.bW = (-1);
  this.bU = (-1);
  this.bV = (-1);
  this.a1 = [];
  this.aB = [];
  this.be = null;
}
$p = $c_Ltrivalibs_graphics_painter_BindCache.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_BindCache;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_BindCache() {
}
$h_Ltrivalibs_graphics_painter_BindCache.prototype = $p;
var $d_Ltrivalibs_graphics_painter_BindCache = new $TypeData().i($c_Ltrivalibs_graphics_painter_BindCache, "trivalibs.graphics.painter.BindCache", ({
  bq: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_BindPair(name, value) {
  this.cW = null;
  this.cW = value;
}
$p = $c_Ltrivalibs_graphics_painter_BindPair.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_BindPair;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_BindPair() {
}
$h_Ltrivalibs_graphics_painter_BindPair.prototype = $p;
var $d_Ltrivalibs_graphics_painter_BindPair = new $TypeData().i($c_Ltrivalibs_graphics_painter_BindPair, "trivalibs.graphics.painter.BindPair", ({
  br: 1
}));
function $f_Ltrivalibs_graphics_painter_Bindable__$init$__V($thiz) {
  $thiz.aM = 0;
  $thiz.bw = null;
  $thiz.bx = null;
}
function $f_Ltrivalibs_graphics_painter_Bindable__setValueSlot__I__O__V($thiz, idx, value) {
  while ((($thiz.aa.length | 0) <= idx)) {
    $thiz.aa.push(null);
  }
  if ((!($thiz.aa[idx] === value))) {
    $thiz.aa[idx] = value;
    $thiz.aM = ((1 + $thiz.aM) | 0);
  }
}
function $p_Ltrivalibs_graphics_painter_CanvasSurface$__preferredFormat__T($thiz) {
  var gpu = $m_Ltrivalibs_graphics_painter_WebGPU$().dQ();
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
$p.eh = (function(canvas, format) {
  return new $c_Ltrivalibs_graphics_painter_CanvasSurface(canvas, ((format === (void 0)) ? $p_Ltrivalibs_graphics_painter_CanvasSurface$__preferredFormat__T(this) : format));
});
var $d_Ltrivalibs_graphics_painter_CanvasSurface$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_CanvasSurface$, "trivalibs.graphics.painter.CanvasSurface$", ({
  bu: 1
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
  while ((i < $thiz.R)) {
    var b = $thiz.S[i];
    if (((format === null) && (b.F > 0))) {
      format = b.T;
    }
    i = ((1 + i) | 0);
  }
  $thiz.c5 = format;
}
function $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V($thiz, index, verts, indices, widenTo32) {
  while ((($thiz.S.length | 0) <= index)) {
    $thiz.S.push(new $c_Ltrivalibs_graphics_painter_FormBuffers());
  }
  var b = $thiz.S[index];
  $p_Ltrivalibs_graphics_painter_Form__uploadVertices__Ltrivalibs_graphics_painter_FormBuffers__Ltrivalibs_graphics_buffers_VertexArray__V($thiz, b, verts);
  if ((indices !== null)) {
    $p_Ltrivalibs_graphics_painter_Form__uploadIndices__Ltrivalibs_graphics_painter_FormBuffers__sjs_js_typedarray_TypedArray__Z__V($thiz, b, indices, widenTo32);
  } else {
    b.F = 0;
    b.aD = 0;
  }
}
function $p_Ltrivalibs_graphics_painter_Form__uploadVertices__Ltrivalibs_graphics_painter_FormBuffers__Ltrivalibs_graphics_buffers_VertexArray__V($thiz, b, verts) {
  var data = verts.D.buffer;
  var size = (data.byteLength | 0);
  var p = ((-4) & ((3 + size) | 0));
  var padded = ((p < 4) ? 4 : p);
  if (((b.G === null) || (b.c8 < padded))) {
    if ((b.G !== null)) {
      b.G.destroy();
    }
    b.G = $thiz.aC.b.createBuffer(({
      "size": padded,
      "usage": 40
    }));
    b.c8 = padded;
  }
  $thiz.aC.i.writeBuffer(b.G, 0.0, $p_Ltrivalibs_graphics_painter_Form__alignedData__sjs_js_typedarray_ArrayBuffer__sjs_js_typedarray_ArrayBuffer($thiz, data));
  b.bg = size;
  b.a2 = verts.cO;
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
    b.T = "uint32";
    var data = u32.buffer;
  } else if ((!(!(raw instanceof Uint16Array)))) {
    count = (raw.length | 0);
    b.T = "uint16";
    var data = raw.buffer;
  } else {
    count = (raw.length | 0);
    b.T = "uint32";
    var data = raw.buffer;
  }
  var size = (data.byteLength | 0);
  var p = ((-4) & ((3 + size) | 0));
  var padded = ((p < 4) ? 4 : p);
  if (((b.E === null) || (b.c7 < padded))) {
    if ((b.E !== null)) {
      b.E.destroy();
    }
    b.E = $thiz.aC.b.createBuffer(({
      "size": padded,
      "usage": 24
    }));
    b.c7 = padded;
  }
  $thiz.aC.i.writeBuffer(b.E, 0.0, $p_Ltrivalibs_graphics_painter_Form__alignedData__sjs_js_typedarray_ArrayBuffer__sjs_js_typedarray_ArrayBuffer($thiz, data));
  b.aD = size;
  b.F = count;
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
  this.aC = null;
  this.S = null;
  this.R = 0;
  this.c6 = null;
  this.c4 = null;
  this.c5 = null;
  this.aC = painter;
  this.S = [];
  this.R = 0;
  this.c6 = "triangle-list";
  this.c4 = "ccw";
  this.c5 = null;
}
$p = $c_Ltrivalibs_graphics_painter_Form.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Form;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Form() {
}
$h_Ltrivalibs_graphics_painter_Form.prototype = $p;
$p.fh = (function(geometry, vertices, geometries, verticesAll, topology, frontFace) {
  if ((topology !== (void 0))) {
    this.c6 = topology;
  }
  if ((frontFace !== (void 0))) {
    this.c4 = frontFace;
  }
  if ((geometry !== (void 0))) {
    $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, 0, geometry.fA(), geometry.dV(), false);
    this.R = 1;
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((vertices !== (void 0))) {
    $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, 0, vertices, null, false);
    this.R = 1;
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((geometries !== (void 0))) {
    var use32 = false;
    var i = 0;
    while ((i < (geometries.length | 0))) {
      var idx = geometries[i].dV();
      if (((idx !== null) && (!(!(idx instanceof Uint32Array))))) {
        use32 = true;
      }
      i = ((1 + i) | 0);
    }
    i = 0;
    while ((i < (geometries.length | 0))) {
      var geo = geometries[i];
      $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, i, geo.fA(), geo.dV(), use32);
      i = ((1 + i) | 0);
    }
    this.R = (geometries.length | 0);
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  if ((verticesAll !== (void 0))) {
    var i$1 = 0;
    while ((i$1 < (verticesAll.length | 0))) {
      $p_Ltrivalibs_graphics_painter_Form__upload__I__Ltrivalibs_graphics_buffers_VertexArray__sjs_js_typedarray_TypedArray__Z__V(this, i$1, verticesAll[i$1], null, false);
      i$1 = ((1 + i$1) | 0);
    }
    this.R = (verticesAll.length | 0);
    $p_Ltrivalibs_graphics_painter_Form__refreshIndexFormat__V(this);
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Form = new $TypeData().i($c_Ltrivalibs_graphics_painter_Form, "trivalibs.graphics.painter.Form", ({
  bv: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_FormBuffers() {
  this.G = null;
  this.c8 = 0;
  this.bg = 0;
  this.a2 = 0;
  this.E = null;
  this.c7 = 0;
  this.aD = 0;
  this.F = 0;
  this.T = null;
  this.G = null;
  this.c8 = 0;
  this.bg = 0;
  this.a2 = 0;
  this.E = null;
  this.c7 = 0;
  this.aD = 0;
  this.F = 0;
  this.T = "uint16";
}
$p = $c_Ltrivalibs_graphics_painter_FormBuffers.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_FormBuffers;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_FormBuffers() {
}
$h_Ltrivalibs_graphics_painter_FormBuffers.prototype = $p;
var $d_Ltrivalibs_graphics_painter_FormBuffers = new $TypeData().i($c_Ltrivalibs_graphics_painter_FormBuffers, "trivalibs.graphics.painter.FormBuffers", ({
  bw: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter) {
  this.bh = null;
  this.bh = [];
}
$p = $c_Ltrivalibs_graphics_painter_InstanceList.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_InstanceList;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_InstanceList() {
}
$h_Ltrivalibs_graphics_painter_InstanceList.prototype = $p;
$p.o = (function() {
  return (this.bh.length | 0);
});
var $d_Ltrivalibs_graphics_painter_InstanceList = new $TypeData().i($c_Ltrivalibs_graphics_painter_InstanceList, "trivalibs.graphics.painter.InstanceList", ({
  bx: 1
}));
function $p_Ltrivalibs_graphics_painter_Painter__fireResize__D__D__V($thiz, w, h) {
  var k = 0;
  while ((k < ($thiz.bj.length | 0))) {
    $thiz.bj[k].dH(w, h);
    k = ((1 + k) | 0);
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__makeShade__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaBuiltins__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__Ltrivalibs_graphics_shader_SchemaFields__T__T__T__Z__Ltrivalibs_graphics_painter_Shade($thiz, attribs, vertBuiltinIn, varyings, fragOut, uniforms, panels, vertWgsl, fragWgsl, helperFns, isLayer) {
  var id = $thiz.U;
  $thiz.U = ((1 + $thiz.U) | 0);
  var groups = (((uniforms.g.length | 0) === 0) ? [] : [uniforms]);
  var baseWgsl = $m_Ltrivalibs_graphics_shader_schemaGen$().fj(attribs, vertBuiltinIn, varyings, $m_Ltrivalibs_graphics_shader_SchemaFields$().dz, $m_Ltrivalibs_graphics_shader_SchemaFields$().dv, fragOut, groups, helperFns, vertWgsl, fragWgsl);
  var panelDecls = $m_Ltrivalibs_graphics_shader_schemaGen$().f4(panels);
  var wgsl = ((panelDecls === "") ? baseWgsl : ((baseWgsl + "\n\n") + panelDecls));
  if ($thiz.df) {
    console.log(wgsl);
  }
  var module = $thiz.b.createShaderModule(({
    "code": wgsl
  }));
  var vbl = (isLayer ? null : $m_Ltrivalibs_graphics_shader_schemaGen$().fz(attribs));
  var panelBgl = $m_Ltrivalibs_graphics_shader_schemaGen$().f2($thiz.b, panels);
  var valueBgl = (((uniforms.g.length | 0) === 0) ? null : $m_Ltrivalibs_graphics_shader_schemaGen$().ek($thiz.b, groups)[0]);
  var bgls = ((valueBgl === null) ? $p_Ltrivalibs_graphics_painter_Painter__uniformlessLayouts__Ltrivalibs_graphics_painter_GPUBindGroupLayout__sjs_js_Array($thiz, panelBgl) : ((panelBgl !== null) ? [valueBgl, panelBgl] : [valueBgl]));
  return new $c_Ltrivalibs_graphics_painter_Shade(id, module, vbl, valueBgl, panelBgl, $m_Ltrivalibs_graphics_shader_layouts$().eo($thiz.b, bgls), false, $m_Ltrivalibs_graphics_shader_schemaGen$().dU(uniforms), $m_Ltrivalibs_graphics_shader_schemaGen$().dU(panels));
}
function $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V($thiz, panel) {
  if (panel.bo) {
    throw new $c_sjs_js_JavaScriptException(Error("Painter.paint: the panel is frozen")).e;
  }
  panel.cz($doubleToInt($thiz.e9()), $doubleToInt($thiz.dT()));
  if (panel.cF()) {
    return (void 0);
  }
  $thiz.e2(panel);
}
function $p_Ltrivalibs_graphics_painter_Painter__renderShapeOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Shape__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_Panel__V($thiz, pass, shape, depthTest, multisample, formats, panel) {
  var fmts = ((formats !== null) ? formats : $thiz.cd);
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, shape.ck, shape.ch, fmts, depthTest, multisample, shape.aN.c6, shape.ci, shape.aN.c4, shape.aN.c5, false);
  pass.setPipeline(pipeline);
  var form = shape.aN;
  var bufferCount = form.R;
  var instanceCount = shape.cj.o();
  var runtimePanel = $p_Ltrivalibs_graphics_painter_Painter__runtimePanelOf__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Panel($thiz, panel);
  if ((instanceCount === 0)) {
    $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, shape, null, runtimePanel, null);
    var b = 0;
    while ((b < bufferCount)) {
      var buf = form.S[b];
      if ((buf.a2 > 0)) {
        pass.setVertexBuffer(0, buf.G, 0.0, buf.bg);
        if ((buf.F > 0)) {
          pass.setIndexBuffer(buf.E, buf.T, 0.0, buf.aD);
          pass.drawIndexed(buf.F);
        } else {
          pass.draw(buf.a2);
        }
      }
      b = ((1 + b) | 0);
    }
  } else {
    var i = 0;
    while ((i < instanceCount)) {
      $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, shape, shape.cj.bh[i], runtimePanel, null);
      var b$2 = 0;
      while ((b$2 < bufferCount)) {
        var buf$2 = form.S[b$2];
        if ((buf$2.a2 > 0)) {
          pass.setVertexBuffer(0, buf$2.G, 0.0, buf$2.bg);
          if ((buf$2.F > 0)) {
            pass.setIndexBuffer(buf$2.E, buf$2.T, 0.0, buf$2.aD);
            pass.drawIndexed(buf$2.F);
          } else {
            pass.draw(buf$2.a2);
          }
        }
        b$2 = ((1 + b$2) | 0);
      }
      i = ((1 + i) | 0);
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__renderLayerOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Layer__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_Panel__V($thiz, pass, layer, depthTest, multisample, formats, srcView, panel) {
  var fmts = ((formats !== null) ? formats : $thiz.cd);
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, layer.fK(), layer.fD(), fmts, depthTest, multisample, "triangle-list", "none", "ccw", null, false);
  pass.setPipeline(pipeline);
  var instanceCount = layer.eM().o();
  var runtimePanel = $p_Ltrivalibs_graphics_painter_Painter__runtimePanelOf__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Panel($thiz, panel);
  if ((instanceCount === 0)) {
    $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, layer, null, runtimePanel, srcView);
    pass.draw(3);
  } else {
    var i = 0;
    while ((i < instanceCount)) {
      $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, layer, layer.eM().bh[i], runtimePanel, srcView);
      pass.draw(3);
      i = ((1 + i) | 0);
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__runtimePanelOf__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_Panel($thiz, panel) {
  return (((panel !== null) && (panel.ce > 0)) ? panel : null);
}
function $p_Ltrivalibs_graphics_painter_Painter__resolveValueSlot__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__O($thiz, shade, i, bindings, inst, runtime) {
  var fromInst = (((inst !== null) && (i < (inst.el().length | 0))) ? inst.el()[i] : null);
  if ((fromInst !== null)) {
    return fromInst;
  } else {
    var own = ((i < (bindings.length | 0)) ? bindings[i] : null);
    if ((own !== null)) {
      return own;
    } else {
      if ((runtime !== null)) {
        var key$proxy3 = shade.bv[i];
        var $x_1 = (!(!(!(!runtime.hasOwnProperty(key$proxy3)))));
      } else {
        var $x_1 = false;
      }
      if ($x_1) {
        var key$proxy4 = shade.bv[i];
        return runtime[key$proxy4];
      } else {
        return null;
      }
    }
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__boundPanelSlot__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_PanelBinding($thiz, k, panelBindings, inst) {
  var fromInst = (((inst !== null) && (k < (inst.f3().length | 0))) ? inst.f3()[k] : null);
  return ((fromInst !== null) ? fromInst : ((k < (panelBindings.length | 0)) ? panelBindings[k] : null));
}
function $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, pb) {
  return (pb.fF() ? pb.bJ().eq() : ((pb.eS() < 0) ? pb.bJ().c[pb.eH()].cm : pb.bJ().c[pb.eH()].j[pb.eS()]));
}
function $p_Ltrivalibs_graphics_painter_Painter__setBindGroups__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_GPUTextureView__V($thiz, pass, x, inst, runtimePanel, srcView) {
  var shade = x.ck;
  var owner = ((inst !== null) ? inst : x);
  var c = $p_Ltrivalibs_graphics_painter_Painter__bindCacheOf__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_BindCache($thiz, owner, runtimePanel);
  var ownVersion = owner.aM;
  var parentVersion = ((inst !== null) ? x.aM : 0);
  var runtime = ((runtimePanel !== null) ? runtimePanel.dm : null);
  var runtimeVersion = ((runtimePanel !== null) ? runtimePanel.ce : 0);
  if ((((c.c0 !== ownVersion) || (c.bY !== parentVersion)) || (c.bZ !== runtimeVersion))) {
    c.bX = $p_Ltrivalibs_graphics_painter_Painter__buildValueBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.aa, inst, runtime);
    c.c0 = ownVersion;
    c.bY = parentVersion;
    c.bZ = runtimeVersion;
  }
  var vg = c.bX;
  if ((vg !== null)) {
    pass.setBindGroup(0, vg);
  } else if ((shade.bt !== null)) {
    pass.setBindGroup(0, $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroup__Ltrivalibs_graphics_painter_GPUBindGroup($thiz));
  }
  if (((((c.bW !== ownVersion) || (c.bU !== parentVersion)) || (c.bV !== runtimeVersion)) || (!$p_Ltrivalibs_graphics_painter_Painter__panelViewsCurrent__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUTextureView__Z($thiz, c, srcView)))) {
    c.bT = $p_Ltrivalibs_graphics_painter_Painter__buildPanelBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, x.dr, inst, runtime, srcView, c);
    c.bW = ownVersion;
    c.bU = parentVersion;
    c.bV = runtimeVersion;
  }
  var pg = c.bT;
  if ((pg !== null)) {
    pass.setBindGroup(1, pg);
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__bindCacheOf__Ltrivalibs_graphics_painter_Bindable__Ltrivalibs_graphics_painter_Panel__Ltrivalibs_graphics_painter_BindCache($thiz, owner, runtimePanel) {
  if ((runtimePanel === null)) {
    if ((owner.bw === null)) {
      owner.bw = new $c_Ltrivalibs_graphics_painter_BindCache(null);
    }
    return owner.bw;
  } else {
    if ((owner.bx === null)) {
      owner.bx = [];
    }
    var x$proxy13 = owner.bx;
    var found = null;
    var i = 0;
    while (((found === null) && (i < (x$proxy13.length | 0)))) {
      if ((x$proxy13[i].cV === runtimePanel)) {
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
  var builtSrc = c.be;
  var current = ((builtSrc === null) || (builtSrc === srcView));
  var k = 0;
  while ((current && (k < (c.a1.length | 0)))) {
    var p = c.a1[k];
    if (((p !== null) && (p.aF !== (c.aB[k] | 0)))) {
      current = false;
    }
    k = ((1 + k) | 0);
  }
  return current;
}
function $p_Ltrivalibs_graphics_painter_Painter__buildValueBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, bindings, inst, runtime) {
  if ((shade.cf === null)) {
    return null;
  } else {
    var names = shade.bv;
    var entries = [];
    var i = 0;
    while ((i < (names.length | 0))) {
      var b = $p_Ltrivalibs_graphics_painter_Painter__resolveValueSlot__Ltrivalibs_graphics_painter_Shade__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__O($thiz, shade, i, bindings, inst, runtime);
      if ((b === null)) {
        var message$proxy2 = $p_Ltrivalibs_graphics_painter_Painter__missingBindingMessage__T__T($thiz, names[i]);
        throw new $c_sjs_js_JavaScriptException(Error(message$proxy2)).e;
      }
      entries.push($p_Ltrivalibs_graphics_painter_Painter__bindingEntry__I__O__sjs_js_Dynamic($thiz, i, b));
      i = ((1 + i) | 0);
    }
    var $x_1 = $thiz.b;
    var _2 = shade.cf;
    return $x_1.createBindGroup(({
      "layout": _2,
      "entries": entries
    }));
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__buildPanelBindGroup__Ltrivalibs_graphics_painter_Shade__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__sjs_js_Dictionary__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_BindCache__Ltrivalibs_graphics_painter_GPUBindGroup($thiz, shade, panelBindings, inst, runtime, srcView, cache) {
  if ((shade.bt === null)) {
    return null;
  } else {
    var names = shade.dp;
    cache.a1.length = (names.length | 0);
    cache.aB.length = (names.length | 0);
    cache.be = null;
    var entries = [];
    var k = 0;
    while ((k < (names.length | 0))) {
      var sampled = null;
      var view = null;
      var pb = $p_Ltrivalibs_graphics_painter_Painter__boundPanelSlot__I__sjs_js_Array__Ltrivalibs_graphics_painter_Instance__Ltrivalibs_graphics_painter_PanelBinding($thiz, k, panelBindings, inst);
      if ((pb !== null)) {
        sampled = pb.bJ();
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
          if (false) {
            sampled = value.bJ();
            view = $p_Ltrivalibs_graphics_painter_Painter__panelBindingView__Ltrivalibs_graphics_painter_PanelBinding__Ltrivalibs_graphics_painter_GPUTextureView($thiz, value);
          } else {
            sampled = value;
            view = value.c[0].cm;
          }
        } else if ((k === 0)) {
          view = srcView;
        }
      }
      if ((view === null)) {
        var message$proxy3 = $p_Ltrivalibs_graphics_painter_Painter__missingBindingMessage__T__T($thiz, names[k]);
        throw new $c_sjs_js_JavaScriptException(Error(message$proxy3)).e;
      }
      if ((sampled !== null)) {
        cache.a1[k] = sampled;
        cache.aB[k] = sampled.aF;
      } else {
        cache.a1[k] = null;
        cache.aB[k] = 0;
        cache.be = view;
      }
      var value$1 = k;
      var _2 = view;
      entries.push(({
        "binding": value$1,
        "resource": _2
      }));
      k = ((1 + k) | 0);
    }
    var $x_2 = $thiz.b;
    var _2$1 = shade.bt;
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
    var _2 = b.bS;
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
  var key = (((((((((((((((shade.dn + "|") + $p_Ltrivalibs_graphics_painter_Painter__blendKeyStr__Ltrivalibs_graphics_painter_BlendState__T($thiz, blendState)) + "|") + formats.join(",")) + "|") + depthKey) + "|") + multisample) + "|") + topology) + "|") + cullMode) + "|") + frontFace) + stripKey);
  var cached = $thiz.cc[key];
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
    if ((shade.cg !== null)) {
      var _2 = shade.bu;
      var _2$1 = [shade.cg];
      var vertexDescriptor = ({
        "module": _2,
        "entryPoint": "vs_main",
        "buffers": _2$1
      });
    } else {
      var _2$2 = shade.bu;
      var vertexDescriptor = ({
        "module": _2$2,
        "entryPoint": "vs_main"
      });
    }
    var _2$3 = shade.dq;
    var _2$4 = shade.bu;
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
    var p = $thiz.b.createRenderPipeline(desc);
    $thiz.cc[key] = p;
    return p;
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__sharedLinearSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.dj)) {
    $thiz.di = $thiz.fd("linear", "linear", "linear", "clamp-to-edge", (void 0), (void 0), 1);
    $thiz.dj = true;
  }
  return $thiz.di;
}
function $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.dc)) {
    var $x_2 = $thiz.b;
    var _2 = [];
    var $x_1 = $x_2.createBindGroupLayout(({
      "entries": _2
    }));
    $thiz.db = $x_1;
    $thiz.dc = true;
  }
  return $thiz.db;
}
function $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroup__Ltrivalibs_graphics_painter_GPUBindGroup($thiz) {
  if ((!$thiz.dd)) {
    var $x_2 = $thiz.b;
    var _2 = $p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
    var _2$1 = [];
    var $x_1 = $x_2.createBindGroup(({
      "layout": _2,
      "entries": _2$1
    }));
    $thiz.da = $x_1;
    $thiz.dd = true;
  }
  return $thiz.da;
}
function $p_Ltrivalibs_graphics_painter_Painter__uniformlessLayouts__Ltrivalibs_graphics_painter_GPUBindGroupLayout__sjs_js_Array($thiz, panelBgl) {
  return ((panelBgl !== null) ? [$p_Ltrivalibs_graphics_painter_Painter__emptyBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz), panelBgl] : []);
}
function $p_Ltrivalibs_graphics_painter_Painter__blitSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.d5)) {
    $thiz.d4 = $thiz.b.createSampler(({
      "magFilter": "nearest",
      "minFilter": "nearest"
    }));
    $thiz.d5 = true;
  }
  return $thiz.d4;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.cZ)) {
    var $x_2 = $thiz.b;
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
    $thiz.cY = $x_1;
    $thiz.cZ = true;
  }
  return $thiz.cY;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitModule__Ltrivalibs_graphics_painter_GPUShaderModule($thiz) {
  if ((!$thiz.d1)) {
    $thiz.d0 = $thiz.b.createShaderModule(({
      "code": "\nstruct VsOut {\n  @builtin(position) pos: vec4f,\n  @location(0) uv: vec2f,\n}\n\n@vertex\nfn vs_main(@builtin(vertex_index) vi: u32) -> VsOut {\n  let x = f32((vi << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(vi & 2u) * 2.0 - 1.0;\n  var out: VsOut;\n  out.pos = vec4f(x, y, 0.0, 1.0);\n  out.uv = vec2f(x * 0.5 + 0.5, 0.5 - y * 0.5);\n  return out;\n}\n\n@group(0) @binding(0) var blit_texture: texture_2d<f32>;\n@group(0) @binding(1) var blit_sampler: sampler;\n\n@fragment\nfn fs_main(in: VsOut) -> @location(0) vec4f {\n  return textureSample(blit_texture, blit_sampler, in.uv);\n}\n"
    }));
    $thiz.d1 = true;
  }
  return $thiz.d0;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitPipelineLayout__Ltrivalibs_graphics_painter_GPUPipelineLayout($thiz) {
  if ((!$thiz.d3)) {
    var $x_2 = $thiz.b;
    var _2 = [$p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz)];
    var $x_1 = $x_2.createPipelineLayout(({
      "bindGroupLayouts": _2
    }));
    $thiz.d2 = $x_1;
    $thiz.d3 = true;
  }
  return $thiz.d2;
}
function $p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, format) {
  var cached = $thiz.c9[format];
  if ((cached !== (void 0))) {
    return cached;
  } else {
    var $x_1 = $thiz.b;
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
    $thiz.c9[format] = p;
    return p;
  }
}
function $p_Ltrivalibs_graphics_painter_Painter__sourceShade__Ltrivalibs_graphics_painter_Shade($thiz) {
  if ((!$thiz.dl)) {
    var id = $thiz.U;
    $thiz.U = ((1 + $thiz.U) | 0);
    $thiz.dk = new $c_Ltrivalibs_graphics_painter_Shade(id, $p_Ltrivalibs_graphics_painter_Painter__blitModule__Ltrivalibs_graphics_painter_GPUShaderModule($thiz), null, null, null, $p_Ltrivalibs_graphics_painter_Painter__blitPipelineLayout__Ltrivalibs_graphics_painter_GPUPipelineLayout($thiz), false, ({}), ({}));
    $thiz.dl = true;
  }
  return $thiz.dk;
}
function $p_Ltrivalibs_graphics_painter_Painter__drawSource__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Panel__Z__sjs_js_Array__V($thiz, pass, panel, multisample, formats) {
  var group = panel.bs;
  if ((group === null)) {
    if (((panel.Y === "rgba32float") && (!(!(!$thiz.b.features.has("float32-filterable")))))) {
      throw new $c_sjs_js_JavaScriptException(Error("Panel: drawing an rgba32float source needs the device feature 'float32-filterable'. Pass requiredFeatures = Arr(\"float32-filterable\") to Painter.init, use rgba16float, or keep the panel on the direct path (source size and format, no shapes or layers).")).e;
    }
    var $x_1 = $thiz.b;
    var _2 = $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
    var x$proxy14 = panel.aL;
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
    panel.bs = group;
  }
  pass.setPipeline($p_Ltrivalibs_graphics_painter_Painter__getPipeline__Ltrivalibs_graphics_painter_Shade__Ltrivalibs_graphics_painter_BlendState__sjs_js_Array__Z__Z__T__T__T__T__Z__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz, $p_Ltrivalibs_graphics_painter_Painter__sourceShade__Ltrivalibs_graphics_painter_Shade($thiz), panel.br, formats, panel.H, multisample, "triangle-list", "none", "ccw", null, true));
  pass.setBindGroup(0, group);
  pass.draw(3);
}
function $p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz) {
  if ((!$thiz.d7)) {
    var $x_2 = $thiz.b;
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
    $thiz.d6 = $x_1;
    $thiz.d7 = true;
  }
  return $thiz.d6;
}
function $p_Ltrivalibs_graphics_painter_Painter__depthResolvePipeline__Ltrivalibs_graphics_painter_GPURenderPipeline($thiz) {
  if ((!$thiz.d9)) {
    var module = $thiz.b.createShaderModule(({
      "code": "\n@group(0) @binding(0) var ms_depth: texture_depth_multisampled_2d;\n\n@vertex\nfn vs_main(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4f {\n  let x = f32((vi << 1u) & 2u) * 2.0 - 1.0;\n  let y = f32(vi & 2u) * 2.0 - 1.0;\n  return vec4f(x, y, 0.0, 1.0);\n}\n\n@fragment\nfn fs_main(@builtin(position) pos: vec4f) -> @builtin(frag_depth) f32 {\n  return textureLoad(ms_depth, vec2i(pos.xy), 0);\n}\n"
    }));
    var $x_1 = $thiz.b;
    var _2 = [$p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz)];
    var pl = $x_1.createPipelineLayout(({
      "bindGroupLayouts": _2
    }));
    var $x_3 = $thiz.b;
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
    $thiz.d8 = $x_2;
    $thiz.d9 = true;
  }
  return $thiz.d8;
}
function $p_Ltrivalibs_graphics_painter_Painter__resolvePanelDepth__Ltrivalibs_graphics_painter_Panel__V($thiz, panel) {
  var encoder = $thiz.b.createCommandEncoder();
  var _2 = [];
  var _2$1 = panel.fc();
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
  var $x_1 = $thiz.b;
  var _2$3 = $p_Ltrivalibs_graphics_painter_Painter__depthResolveBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout($thiz);
  var _2$4 = panel.dM();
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
  $thiz.i.submit([encoder.finish()]);
}
function $p_Ltrivalibs_graphics_painter_Painter__mipBlitSampler__Ltrivalibs_graphics_painter_GPUSampler($thiz) {
  if ((!$thiz.dh)) {
    $thiz.dg = $thiz.b.createSampler(({
      "magFilter": "linear",
      "minFilter": "linear"
    }));
    $thiz.dh = true;
  }
  return $thiz.dg;
}
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Painter(device, surface, adapter, gpu) {
  this.b = null;
  this.V = null;
  this.cX = null;
  this.de = null;
  this.i = null;
  this.bi = null;
  this.df = false;
  this.U = 0;
  this.bj = null;
  this.cb = 0;
  this.ca = 0;
  this.cc = null;
  this.cd = null;
  this.c9 = null;
  this.di = null;
  this.dj = false;
  this.db = null;
  this.dc = false;
  this.da = null;
  this.dd = false;
  this.d4 = null;
  this.d5 = false;
  this.cY = null;
  this.cZ = false;
  this.d0 = null;
  this.d1 = false;
  this.d2 = null;
  this.d3 = false;
  this.dk = null;
  this.dl = false;
  this.d6 = null;
  this.d7 = false;
  this.d8 = null;
  this.d9 = false;
  this.dg = null;
  this.dh = false;
  this.b = device;
  this.V = surface;
  this.cX = adapter;
  this.de = gpu;
  this.i = device.queue;
  if ((adapter !== null)) {
    adapter.info;
  }
  this.bi = surface.c2;
  this.df = false;
  this.U = 0;
  this.bj = [];
  this.cb = 0;
  this.ca = 0;
  this.cc = ({});
  this.cd = [this.bi];
  this.c9 = ({});
}
$p = $c_Ltrivalibs_graphics_painter_Painter.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Painter;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Painter() {
}
$h_Ltrivalibs_graphics_painter_Painter.prototype = $p;
$p.eL = (function() {
  this.V.en(this);
  this.V.eY(((arg1$2, arg2$2) => {
    $p_Ltrivalibs_graphics_painter_Painter__fireResize__D__D__V(this, (arg1$2 | 0), (arg2$2 | 0));
  }));
});
$p.e9 = (function() {
  return ((this.cb > 0) ? this.cb : this.V.fC());
});
$p.dT = (function() {
  return ((this.ca > 0) ? this.ca : this.V.eF());
});
$p.eX = (function(cb) {
  this.bj.push(cb);
  cb.dH(this.e9(), this.dT());
});
$p.fd = (function(magFilter, minFilter, mipmapFilter, addressMode, addressModeU, addressModeV, maxAnisotropy) {
  var $x_1 = this.b;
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
$p.ey = (function(geometry, vertices, geometries, verticesAll, topology, frontFace) {
  return new $c_Ltrivalibs_graphics_painter_Form(this).fh(geometry, vertices, geometries, verticesAll, topology, frontFace);
});
$p.fk = (function(form, shade, cullMode, blendState) {
  return new $c_Ltrivalibs_graphics_painter_Shape(this, form, shade).fi(cullMode, blendState);
});
$p.f1 = (function(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha) {
  return new $c_Ltrivalibs_graphics_painter_Panel(this).fg(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha);
});
$p.fl = (function(panel) {
  var encoder = this.b.createCommandEncoder();
  this.em(encoder, panel, this.V.ep(), this.bi);
  this.V.f6(encoder);
});
$p.f0 = (function(p) {
  $p_Ltrivalibs_graphics_painter_Painter__paintPanel__Ltrivalibs_graphics_painter_Panel__V(this, p);
  this.fl(p);
});
$p.e2 = (function(panel) {
  var msaa = panel.W;
  var encoder = this.b.createCommandEncoder();
  var panelFormats = panel.ad();
  var colorAttachments = [];
  var t = 0;
  while ((t < panel.fp())) {
    if ((panel.bk !== null)) {
      var x$proxy4 = panel.bk;
      if (msaa) {
        var _2 = panel.dZ(t);
        var TextureViewBundle_this = panel.c[t];
        var _2$1 = TextureViewBundle_this.j[0];
        var value = x$proxy4.bb;
        var value$1 = x$proxy4.bc;
        var value$2 = x$proxy4.bd;
        var value$3 = x$proxy4.ba;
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
        var TextureViewBundle_this$2 = panel.c[t];
        var _2$3 = TextureViewBundle_this$2.j[0];
        var value$4 = x$proxy4.bb;
        var value$5 = x$proxy4.bc;
        var value$6 = x$proxy4.bd;
        var value$7 = x$proxy4.ba;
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
      var _2$5 = panel.dZ(t);
      var TextureViewBundle_this$3 = panel.c[t];
      var _2$6 = TextureViewBundle_this$3.j[0];
      var attachment = ({
        "view": _2$5,
        "resolveTarget": _2$6,
        "loadOp": "load",
        "storeOp": "store"
      });
    } else {
      var TextureViewBundle_this$4 = panel.c[t];
      var _2$7 = TextureViewBundle_this$4.j[0];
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
  if (panel.H) {
    var _2$8 = panel.dM();
    passDesc.depthStencilAttachment = ({
      "view": _2$8,
      "depthLoadOp": "clear",
      "depthStoreOp": "store",
      "depthClearValue": 1.0
    });
  }
  var shapePass = encoder.beginRenderPass(passDesc);
  if (panel.eu()) {
    $p_Ltrivalibs_graphics_painter_Painter__drawSource__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Panel__Z__sjs_js_Array__V(this, shapePass, panel, msaa, panelFormats);
  }
  var i = 0;
  while ((i < (panel.aK.length | 0))) {
    $p_Ltrivalibs_graphics_painter_Painter__renderShapeOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Shape__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_Panel__V(this, shapePass, panel.aK[i], panel.H, msaa, panelFormats, panel);
    i = ((1 + i) | 0);
  }
  shapePass.end();
  this.i.submit([encoder.finish()]);
  if (panel.bl) {
    $p_Ltrivalibs_graphics_painter_Painter__resolvePanelDepth__Ltrivalibs_graphics_painter_Panel__V(this, panel);
  }
  var curEncoder = null;
  var curPass = null;
  var j = 0;
  while ((j < (panel.w.length | 0))) {
    var layer = panel.w[j];
    var needsPingPong = layer.fJ(panel);
    if ((layer.dX() >= 0)) {
      if ((curPass !== null)) {
        curPass.end();
        this.i.submit([curEncoder.finish()]);
        curPass = null;
      }
      var mipDstView = panel.c[0].j[layer.dX()];
      var mipSrcView = ((layer.eT() >= 0) ? panel.c[0].j[layer.eT()] : panel.cH());
      var enc = this.b.createCommandEncoder();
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
      this.i.submit([enc.finish()]);
    } else if (needsPingPong) {
      if ((curPass !== null)) {
        curPass.end();
        this.i.submit([curEncoder.finish()]);
        curPass = null;
      }
      var enc$2 = this.b.createCommandEncoder();
      var _2$10 = panel.f5();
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
      $p_Ltrivalibs_graphics_painter_Painter__renderLayerOnPass__Ltrivalibs_graphics_painter_GPURenderPassEncoder__Ltrivalibs_graphics_painter_Layer__Z__Z__sjs_js_Array__Ltrivalibs_graphics_painter_GPUTextureView__Ltrivalibs_graphics_painter_Panel__V(this, ppPass, layer, false, false, panelFormats, panel.cH(), panel);
      ppPass.end();
      this.i.submit([enc$2.finish()]);
      panel.fn();
    } else {
      if ((curPass === null)) {
        curEncoder = this.b.createCommandEncoder();
        var $x_1 = curEncoder;
        var _2$13 = panel.cH();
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
    this.i.submit([curEncoder.finish()]);
  }
  var hasMipTargetLayers = false;
  var mi = 0;
  while ((mi < (panel.w.length | 0))) {
    if ((panel.w[mi].dX() >= 0)) {
      hasMipTargetLayers = true;
    }
    mi = ((1 + mi) | 0);
  }
  if (((panel.aW() > 1) && (!hasMipTargetLayers))) {
    this.cA(panel);
  }
});
$p.em = (function(encoder, panel, dst, dstFormat) {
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
  var bundle = panel.c[0];
  var group = bundle.cl;
  if ((group === null)) {
    var $x_1 = this.b;
    var _2$3 = $p_Ltrivalibs_graphics_painter_Painter__blitBindGroupLayout__Ltrivalibs_graphics_painter_GPUBindGroupLayout(this);
    var _2$4 = bundle.j[0];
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
    bundle.cl = group;
  }
  pass.setPipeline($p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline(this, dstFormat));
  pass.setBindGroup(0, group);
  pass.draw(3);
  pass.end();
});
$p.cA = (function(panel) {
  var mipCount = panel.aW();
  if ((mipCount <= 1)) {
    return (void 0);
  }
  var pipeline = $p_Ltrivalibs_graphics_painter_Painter__blitPipelineFor__T__Ltrivalibs_graphics_painter_GPURenderPipeline(this, panel.ad()[0]);
  var i = 1;
  while ((i < mipCount)) {
    var srcView = panel.c[0].j[((i - 1) | 0)];
    var dstView = panel.c[0].j[i];
    var encoder = this.b.createCommandEncoder();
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
    var $x_1 = this.b;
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
    this.i.submit([encoder.finish()]);
    i = ((1 + i) | 0);
  }
});
Object.defineProperty($p, "adapter", ({
  "get": (function() {
    return this.cX;
  }),
  "configurable": true
}));
Object.defineProperty($p, "gpu", ({
  "get": (function() {
    return this.de;
  }),
  "configurable": true
}));
var $d_Ltrivalibs_graphics_painter_Painter = new $TypeData().i($c_Ltrivalibs_graphics_painter_Painter, "trivalibs.graphics.painter.Painter", ({
  by: 1
}));
function $p_Ltrivalibs_graphics_painter_Painter$__createPainter__Ltrivalibs_graphics_painter_GPUDevice__Ltrivalibs_graphics_painter_Surface__Ltrivalibs_graphics_painter_GPUAdapter__Ltrivalibs_graphics_painter_GPU__Ltrivalibs_graphics_painter_Painter($thiz, device, surface, adapter, gpu) {
  var painter = new $c_Ltrivalibs_graphics_painter_Painter(device, surface, adapter, gpu);
  painter.eL();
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
$p.eK = (function(canvas) {
  var maybeGpu = $m_Ltrivalibs_graphics_painter_WebGPU$().dQ();
  if ((maybeGpu === (void 0))) {
    return Promise.reject(Error("WebGPU is not supported"));
  } else {
    var surface = $m_Ltrivalibs_graphics_painter_CanvasSurface$().eh(canvas, maybeGpu.getPreferredCanvasFormat());
    var promise$proxy2 = $m_Ltrivalibs_graphics_painter_WebGPU$().fa(maybeGpu, (void 0), false, (void 0), false);
    var f$proxy16 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((adapter$2) => {
      var promise$proxy1 = $m_Ltrivalibs_graphics_painter_WebGPU$().fb(adapter$2, (void 0), (void 0));
      var f$proxy15 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((device$2) => $p_Ltrivalibs_graphics_painter_Painter$__createPainter__Ltrivalibs_graphics_painter_GPUDevice__Ltrivalibs_graphics_painter_Surface__Ltrivalibs_graphics_painter_GPUAdapter__Ltrivalibs_graphics_painter_GPU__Ltrivalibs_graphics_painter_Painter(this, device$2, surface, adapter$2, maybeGpu)));
      return promise$proxy1.then($m_sjs_js_Any$().ae(f$proxy15));
    }));
    return promise$proxy2.then($m_sjs_js_Any$().ae(f$proxy16));
  }
});
$p.eJ = (function(canvas, setup) {
  var promise$proxy3 = this.eK(canvas);
  return promise$proxy3.then($m_sjs_js_Any$().ae(setup));
});
var $d_Ltrivalibs_graphics_painter_Painter$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_Painter$, "trivalibs.graphics.painter.Painter$", ({
  bz: 1
}));
var $n_Ltrivalibs_graphics_painter_Painter$;
function $m_Ltrivalibs_graphics_painter_Painter$() {
  if ((!$n_Ltrivalibs_graphics_painter_Painter$)) {
    $n_Ltrivalibs_graphics_painter_Painter$ = new $c_Ltrivalibs_graphics_painter_Painter$();
  }
  return $n_Ltrivalibs_graphics_painter_Painter$;
}
function $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V($thiz) {
  $thiz.bP();
  if (($thiz.I !== null)) {
    $thiz.I.destroy();
  }
  if (($thiz.aJ !== null)) {
    $thiz.aJ.destroy();
  }
  var depthUsage = ($thiz.a5 ? 20 : 16);
  var $x_1 = $thiz.h.b;
  var value = $thiz.a4;
  var value$1 = $thiz.a3;
  var _2 = ({
    "width": value,
    "height": value$1
  });
  var _2$1 = ($thiz.W ? 4 : 1);
  var depthTex = $x_1.createTexture(({
    "size": _2,
    "format": "depth24plus",
    "usage": depthUsage,
    "sampleCount": _2$1
  }));
  $thiz.I = depthTex;
  $thiz.aG = depthTex.createView();
  if (($thiz.a5 && $thiz.W)) {
    var $x_2 = $thiz.h.b;
    var value$2 = $thiz.a4;
    var value$3 = $thiz.a3;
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
    $thiz.aJ = resTex;
    $thiz.a7 = resTex.createView();
    $thiz.bl = true;
  } else {
    $thiz.aJ = null;
    $thiz.a7 = null;
    $thiz.bl = false;
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz) {
  var i = 0;
  while ((i < ($thiz.w.length | 0))) {
    if ($thiz.w[i].fI()) {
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
  return ((((((((((($thiz.p.length | 0) > 0) ? $thiz.p.join(",") : ($thiz.q ? $thiz.X : "preferred")) + "|") + $thiz.W) + "|") + $thiz.H) + "|") + $thiz.a6) + "|") + $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz));
}
function $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz) {
  return ($thiz.q ? 23 : 20);
}
function $p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z($thiz, w, h) {
  return ((((w !== $thiz.a4) || (h !== $thiz.a3)) || $thiz.aI) || (($thiz.aE & $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz)) !== $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz)));
}
function $p_Ltrivalibs_graphics_painter_Panel__reallocate__I__I__V($thiz, w, h) {
  var d = 0;
  while ((d < ($thiz.m.length | 0))) {
    $thiz.m[d].destroy();
    d = ((1 + d) | 0);
  }
  d = 0;
  while ((d < ($thiz.aH.length | 0))) {
    $thiz.aH[d].destroy();
    d = ((1 + d) | 0);
  }
  if (((!$thiz.H) && ($thiz.I !== null))) {
    $thiz.I.destroy();
    $thiz.I = null;
    $thiz.aG = null;
  }
  $thiz.a4 = w;
  $thiz.a3 = h;
  $thiz.aE = $p_Ltrivalibs_graphics_painter_Panel__colorUsage__I($thiz);
  $thiz.aI = false;
  var mipCount = $thiz.aW();
  var fmts = $thiz.ad();
  var hasPong = $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z($thiz);
  $thiz.m = [];
  $thiz.c = [];
  $thiz.aH = [];
  $thiz.bp = [];
  var i = 0;
  while ((i < (fmts.length | 0))) {
    var fmt = fmts[i];
    var $x_1 = $thiz.h.b;
    var _2 = ({
      "width": w,
      "height": h
    });
    var value = $thiz.aE;
    var tex = $x_1.createTexture(({
      "size": _2,
      "format": fmt,
      "usage": value,
      "mipLevelCount": mipCount
    }));
    $thiz.m.push(tex);
    $thiz.c.push($p_Ltrivalibs_graphics_painter_Panel__buildViews__Ltrivalibs_graphics_painter_GPUTexture__I__Ltrivalibs_graphics_painter_TextureViewBundle($thiz, tex, mipCount));
    if ($thiz.W) {
      var $x_2 = $thiz.h.b;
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
      $thiz.aH.push(msaaTex);
      $thiz.bp.push(msaaTex.createView());
    }
    i = ((1 + i) | 0);
  }
  if (hasPong) {
    var $x_3 = $thiz.h.b;
    var _2$2 = ({
      "width": w,
      "height": h
    });
    var f$proxy6 = fmts[0];
    var value$1 = $thiz.aE;
    var pongTex = $x_3.createTexture(({
      "size": _2$2,
      "format": f$proxy6,
      "usage": value$1,
      "mipLevelCount": mipCount
    }));
    $thiz.m.push(pongTex);
    $thiz.c.push($p_Ltrivalibs_graphics_painter_Panel__buildViews__Ltrivalibs_graphics_painter_GPUTexture__I__Ltrivalibs_graphics_painter_TextureViewBundle($thiz, pongTex, mipCount));
  }
  if ($thiz.H) {
    $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V($thiz);
  }
  $thiz.bP();
}
function $p_Ltrivalibs_graphics_painter_Panel__noteSource__sjs_js_Object__V($thiz, source) {
  $thiz.q = true;
  if ($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().dW(source)) {
    $m_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$().fx(source, "Panel.set(source)");
    $thiz.s = (source.width | 0);
    $thiz.r = (source.height | 0);
    $thiz.X = source.format;
    $thiz.Y = $thiz.X;
  } else {
    $thiz.s = $p_Ltrivalibs_graphics_painter_sources$package$TextureSource$__size__sjs_js_Object__T__T__T__T__I($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$(), source, "videoWidth", "naturalWidth", "displayWidth", "width");
    $thiz.r = $p_Ltrivalibs_graphics_painter_sources$package$TextureSource$__size__sjs_js_Object__T__T__T__T__I($m_Ltrivalibs_graphics_painter_sources$package$TextureSource$(), source, "videoHeight", "naturalHeight", "displayHeight", "height");
    if ((($thiz.s <= 0) || ($thiz.r <= 0))) {
      throw new $c_sjs_js_JavaScriptException(Error("Panel.set(source): the image has no size yet \u2014 an <img> still loading, or a <video> before its first frame")).e;
    }
    $thiz.X = "rgba8unorm";
    $thiz.Y = $thiz.ad()[0];
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__uploadSource__sjs_js_Object__V($thiz, source) {
  if ($thiz.bG()) {
    $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
    $thiz.x = false;
    $thiz.cz(0, 0);
    $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().e8($thiz.h.i, source, $thiz.m[0], $thiz.s, $thiz.r, $thiz.bm, $thiz.bq);
    $thiz.x = true;
    if (($thiz.aW() > 1)) {
      $thiz.h.cA($thiz);
    }
  } else {
    $thiz.x = false;
    var current = $thiz.t;
    if (((((current === null) || ((current.width | 0) !== $thiz.s)) || ((current.height | 0) !== $thiz.r)) || (current.format !== $thiz.Y))) {
      $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
      var $x_1 = $thiz.h.b;
      var value = $thiz.s;
      var value$1 = $thiz.r;
      var _2 = ({
        "width": value,
        "height": value$1
      });
      var f$proxy9 = $thiz.Y;
      var tex = $x_1.createTexture(({
        "size": _2,
        "format": f$proxy9,
        "usage": 23
      }));
      $thiz.t = tex;
      $thiz.aL = tex.createView();
    }
    $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$().e8($thiz.h.i, source, $thiz.t, $thiz.s, $thiz.r, $thiz.bm, $thiz.bq);
  }
}
function $p_Ltrivalibs_graphics_painter_Panel__releaseSource__V($thiz) {
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.x = false;
}
function $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz) {
  if (($thiz.t !== null)) {
    $thiz.t.destroy();
  }
  $thiz.t = null;
  $thiz.aL = null;
  $thiz.bs = null;
}
function $p_Ltrivalibs_graphics_painter_Panel__adoptSlot0AsSource__V($thiz) {
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.t = $thiz.m.shift();
  var TextureViewBundle_this = $thiz.c.shift();
  $thiz.aL = TextureViewBundle_this.j[0];
  $thiz.x = false;
  $thiz.aI = true;
  $thiz.bP();
}
function $p_Ltrivalibs_graphics_painter_Panel__restoreSourceToSlot0__V($thiz) {
  var encoder = $thiz.h.b.createCommandEncoder();
  var x$proxy11 = $thiz.t;
  var _2 = $thiz.m[0];
  var value = $thiz.s;
  var value$1 = $thiz.r;
  encoder.copyTextureToTexture(({
    "texture": x$proxy11
  }), ({
    "texture": _2
  }), ({
    "width": value,
    "height": value$1
  }));
  $thiz.h.i.submit([encoder.finish()]);
  $p_Ltrivalibs_graphics_painter_Panel__releaseSourceTexture__V($thiz);
  $thiz.x = true;
  if (($thiz.aW() > 1)) {
    $thiz.h.cA($thiz);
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
  this.h = null;
  this.a9 = 0;
  this.a8 = 0;
  this.bk = null;
  this.H = false;
  this.W = false;
  this.a6 = 0;
  this.p = null;
  this.aK = null;
  this.w = null;
  this.br = null;
  this.bn = false;
  this.bm = false;
  this.bq = false;
  this.dm = null;
  this.ce = 0;
  this.aF = 0;
  this.m = null;
  this.c = null;
  this.I = null;
  this.aG = null;
  this.a5 = false;
  this.aJ = null;
  this.a7 = null;
  this.bl = false;
  this.aH = null;
  this.bp = null;
  this.a4 = 0;
  this.a3 = 0;
  this.aE = 0;
  this.aI = false;
  this.bo = false;
  this.q = false;
  this.s = 0;
  this.r = 0;
  this.X = null;
  this.Y = null;
  this.x = false;
  this.t = null;
  this.aL = null;
  this.bs = null;
  this.h = painter;
  this.a9 = 0;
  this.a8 = 0;
  this.bk = null;
  this.H = false;
  this.W = false;
  this.a6 = 1;
  this.p = [];
  this.aK = [];
  this.w = [];
  this.br = null;
  this.bn = false;
  this.bm = false;
  this.bq = false;
  this.dm = ({});
  this.ce = 0;
  this.aF = 0;
  this.m = [];
  this.c = [];
  this.I = null;
  this.aG = null;
  this.a5 = false;
  this.aJ = null;
  this.a7 = null;
  this.bl = false;
  this.aH = [];
  this.bp = [];
  this.a4 = 0;
  this.a3 = 0;
  this.aE = 0;
  this.aI = false;
  this.bo = false;
  this.q = false;
  this.s = 0;
  this.r = 0;
  this.X = "rgba8unorm";
  this.Y = "rgba8unorm";
  this.x = false;
  this.t = null;
  this.aL = null;
  this.bs = null;
}
$p = $c_Ltrivalibs_graphics_painter_Panel.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Panel;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Panel() {
}
$h_Ltrivalibs_graphics_painter_Panel.prototype = $p;
$p.aW = (function() {
  if ((this.a6 === 0)) {
    var p$proxy1 = this.a4;
    var other$proxy1 = this.a3;
    var maxDim = ((p$proxy1 > other$proxy1) ? p$proxy1 : other$proxy1);
    if ((maxDim <= 0)) {
      return 1;
    } else {
      var p$proxy2 = maxDim;
      return ((1 + $doubleToInt(((+Math.log(p$proxy2)) / (+Math.log(2.0))))) | 0);
    }
  } else {
    return this.a6;
  }
});
$p.ad = (function() {
  return (((this.p.length | 0) > 0) ? this.p : (this.q ? [this.X] : [this.h.bi]));
});
$p.cF = (function() {
  return ((((this.q && ((this.aK.length | 0) === 0)) && ((this.w.length | 0) === 0)) && (this.br === null)) && (!this.bn));
});
$p.bG = (function() {
  return ((((this.cF() && ((this.a9 === 0) || (this.a9 === this.s))) && ((this.a8 === 0) || (this.a8 === this.r))) && ((this.p.length | 0) <= 1)) && (this.ad()[0] === this.Y));
});
$p.eu = (function() {
  return (this.q && (!this.bG()));
});
$p.fp = (function() {
  return (this.ad().length | 0);
});
$p.cH = (function() {
  var TextureViewBundle_this = this.c[0];
  return TextureViewBundle_this.j[0];
});
$p.f5 = (function() {
  var TextureViewBundle_this = this.c[1];
  return TextureViewBundle_this.j[0];
});
$p.dM = (function() {
  return this.aG;
});
$p.fc = (function() {
  return this.a7;
});
$p.dZ = (function(index) {
  return this.bp[index];
});
$p.fn = (function() {
  var t = this.m[0];
  this.m[0] = this.m[1];
  this.m[1] = t;
  var sv = this.c[0];
  this.c[0] = this.c[1];
  this.c[1] = sv;
  this.bP();
});
$p.bP = (function() {
  this.aF = ((1 + this.aF) | 0);
});
$p.eq = (function() {
  if ((this.bo && (!this.a5))) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel: a frozen panel keeps its depth only if it was sampled before freeze(). Bind binding(depth = true) before freezing.")).e;
  }
  if (((!this.a5) && (this.I !== null))) {
    this.a5 = true;
    $p_Ltrivalibs_graphics_painter_Panel__allocDepth__V(this);
  }
  return ((this.a7 !== null) ? this.a7 : this.aG);
});
$p.fg = (function(width, height, clearColor, depthTest, multisample, mipLevels, mips, format, formats, shape, shapes, layer, layers, source, sourceBlend, followSurface, flipY, premultipliedAlpha) {
  if (this.bo) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel.set: the panel is frozen")).e;
  }
  var allocationBefore = $p_Ltrivalibs_graphics_painter_Panel__allocationKey__T(this);
  if ((width !== (void 0))) {
    var v = (width | 0);
    this.a9 = v;
  }
  if ((height !== (void 0))) {
    var v$1 = (height | 0);
    this.a8 = v$1;
  }
  if ((clearColor !== (void 0))) {
    this.bk = ((clearColor === null) ? null : new $c_Ltrivalibs_graphics_math_cpu_Vec4(clearColor.bb, clearColor.bc, clearColor.bd, clearColor.ba));
  }
  if ((depthTest !== (void 0))) {
    var v$2 = (!(!depthTest));
    this.H = v$2;
  }
  if ((multisample !== (void 0))) {
    var v$3 = (!(!multisample));
    this.W = v$3;
  }
  if ((mips !== (void 0))) {
    if ((!(!mips))) {
      this.a6 = 0;
    }
  }
  if ((mipLevels !== (void 0))) {
    var v$5 = (mipLevels | 0);
    if ((v$5 > 0)) {
      this.a6 = v$5;
    }
  }
  var x$1 = ((formats === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy1$1__O__O(this, format) : formats);
  if ((x$1 !== (void 0))) {
    this.p = x$1;
  }
  var x$2 = ((shapes === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy2$1__O__O(this, shape) : shapes);
  if ((x$2 !== (void 0))) {
    this.aK = x$2;
  }
  var x$3 = ((layers === (void 0)) ? $p_Ltrivalibs_graphics_painter_Panel__alternative$proxy3$1__O__O(this, layer) : layers);
  if ((x$3 !== (void 0))) {
    this.w = x$3;
  }
  if ((sourceBlend !== (void 0))) {
    this.br = sourceBlend;
  }
  if ((followSurface !== (void 0))) {
    var v$6 = (!(!followSurface));
    this.bn = v$6;
  }
  if ((flipY !== (void 0))) {
    var v$7 = (!(!flipY));
    this.bm = v$7;
  }
  if ((premultipliedAlpha !== (void 0))) {
    var v$8 = (!(!premultipliedAlpha));
    this.bq = v$8;
  }
  if ((source !== (void 0))) {
    if ((source === null)) {
      if ((this.q && ((this.p.length | 0) === 0))) {
        this.p = [this.X];
      }
      this.q = false;
    } else {
      $p_Ltrivalibs_graphics_painter_Panel__noteSource__sjs_js_Object__V(this, source);
    }
  }
  if ((((this.p.length | 0) > 1) && $p_Ltrivalibs_graphics_painter_Panel__needsPong__Z(this))) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel: MRT (multiple formats) cannot host auto-pong layers. Chain a single-format panel for post-processing instead.")).e;
  }
  if ((((this.p.length | 0) > 1) && this.q)) {
    throw new $c_sjs_js_JavaScriptException(Error("Panel: MRT (multiple formats) cannot have a source. Bind the source panel as a texture of the MRT shapes instead.")).e;
  }
  if (($p_Ltrivalibs_graphics_painter_Panel__allocationKey__T(this) !== allocationBefore)) {
    this.aI = true;
  }
  if ((source !== (void 0))) {
    if ((source === null)) {
      $p_Ltrivalibs_graphics_painter_Panel__releaseSource__V(this);
    } else {
      $p_Ltrivalibs_graphics_painter_Panel__uploadSource__sjs_js_Object__V(this, source);
    }
  }
  if (this.cF()) {
    this.cz(0, 0);
    if ((!this.bG())) {
      this.h.e2(this);
    }
  }
  return this;
});
$p.cz = (function(surfaceW, surfaceH) {
  var useSource = (this.q && (!this.bn));
  var w = ((this.a9 > 0) ? this.a9 : (useSource ? this.s : surfaceW));
  var h = ((this.a8 > 0) ? this.a8 : (useSource ? this.r : surfaceH));
  var direct = this.bG();
  if ((this.x && ((!direct) || $p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z(this, w, h)))) {
    $p_Ltrivalibs_graphics_painter_Panel__adoptSlot0AsSource__V(this);
  }
  if ($p_Ltrivalibs_graphics_painter_Panel__allocationStale__I__I__Z(this, w, h)) {
    $p_Ltrivalibs_graphics_painter_Panel__reallocate__I__I__V(this, w, h);
  }
  if (((direct && (!this.x)) && (this.t !== null))) {
    $p_Ltrivalibs_graphics_painter_Panel__restoreSourceToSlot0__V(this);
  }
});
var $d_Ltrivalibs_graphics_painter_Panel = new $TypeData().i($c_Ltrivalibs_graphics_painter_Panel, "trivalibs.graphics.painter.Panel", ({
  bA: 1
}));
function $isArrayOf_Ltrivalibs_graphics_painter_PanelBinding(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bB)));
}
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
  this.dn = 0;
  this.bu = null;
  this.cg = null;
  this.cf = null;
  this.bt = null;
  this.dq = null;
  this.bv = null;
  this.dp = null;
  this.dn = id;
  this.bu = shaderModule;
  this.cg = vertexBufferLayout;
  this.cf = valueBindGroupLayout;
  this.bt = panelBindGroupLayout;
  this.dq = pipelineLayout;
  this.bv = $p_Ltrivalibs_graphics_painter_Shade__slotNames__sjs_js_Dictionary__sjs_js_Array(this, uniformIndices);
  this.dp = $p_Ltrivalibs_graphics_painter_Shade__slotNames__sjs_js_Dictionary__sjs_js_Array(this, panelIndices);
}
$p = $c_Ltrivalibs_graphics_painter_Shade.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Shade;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Shade() {
}
$h_Ltrivalibs_graphics_painter_Shade.prototype = $p;
var $d_Ltrivalibs_graphics_painter_Shade = new $TypeData().i($c_Ltrivalibs_graphics_painter_Shade, "trivalibs.graphics.painter.Shade", ({
  bC: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_TextureViewBundle(perMip, sampling) {
  this.j = null;
  this.cm = null;
  this.cl = null;
  this.j = perMip;
  this.cm = sampling;
  this.cl = null;
}
$p = $c_Ltrivalibs_graphics_painter_TextureViewBundle.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_TextureViewBundle;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_TextureViewBundle() {
}
$h_Ltrivalibs_graphics_painter_TextureViewBundle.prototype = $p;
var $d_Ltrivalibs_graphics_painter_TextureViewBundle = new $TypeData().i($c_Ltrivalibs_graphics_painter_TextureViewBundle, "trivalibs.graphics.painter.TextureViewBundle", ({
  bF: 1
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
$p.dQ = (function() {
  return (((typeof navigator) === "undefined") ? (void 0) : navigator.gpu);
});
$p.eC = (function(canvas) {
  return canvas.getContext("webgpu");
});
$p.fa = (function(gpu, powerPreference, forceFallbackAdapter, requireAdapter, logAdapter) {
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
      throw new $c_sjs_js_JavaScriptException(Error("Failed to get WebGPU adapter")).e;
    } else {
      return value$2;
    }
  }));
  var f$proxy1 = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((adapter$2) => {
    if (logAdapter) {
      var s = ("WebGPU adapter: " + this.dN(adapter$2.info));
      console.log(s);
    }
    if ((requireAdapter !== (void 0))) {
      if ((!(!(!requireAdapter(adapter$2.info))))) {
        var message$proxy1 = ("WebGPU adapter rejected by requireAdapter: " + this.dN(adapter$2.info));
        throw new $c_sjs_js_JavaScriptException(Error(message$proxy1)).e;
      }
    }
    return adapter$2;
  }));
  return promise$proxy2.then($m_sjs_js_Any$().ae(f$proxy1));
});
$p.fb = (function(adapter, requiredFeatures, requiredLimits) {
  var descriptor = ({});
  if ((requiredFeatures !== (void 0))) {
    descriptor.requiredFeatures = requiredFeatures;
  }
  if ((requiredLimits !== (void 0))) {
    descriptor.requiredLimits = requiredLimits;
  }
  return adapter.requestDevice(descriptor);
});
$p.dN = (function(info) {
  return ((info === (void 0)) ? "(no adapter info)" : ((((((info.vendor + " / ") + info.architecture) + " / ") + info.device) + " / ") + info.description));
});
var $d_Ltrivalibs_graphics_painter_WebGPU$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_WebGPU$, "trivalibs.graphics.painter.WebGPU$", ({
  bG: 1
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
$p.eO = (function(data) {
  return (data.length | 0);
});
$p.eR = (function(format, data) {
  return ((format === "rgba8unorm") ? (!(!(data instanceof Uint8Array))) : ((format === "rgba32float") ? (!(!(data instanceof Float32Array))) : (((typeof Float16Array) !== "undefined") && (!(!(data instanceof Float16Array))))));
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelData$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelData$, "trivalibs.graphics.painter.pixels$package$PixelData$", ({
  bH: 1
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
  this.ee = null;
  this.ec = null;
  this.ed = null;
  this.ee = "rgba8unorm";
  this.ec = "rgba16float";
  this.ed = "rgba32float";
}
$p = $c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$() {
}
$h_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$.prototype = $p;
$p.dJ = (function(f) {
  return ((f === "rgba8unorm") ? 4 : ((f === "rgba16float") ? 8 : ((f === "rgba32float") ? 16 : 0)));
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$, "trivalibs.graphics.painter.pixels$package$PixelFormat$", ({
  bI: 1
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
$p.fx = (function(target, where) {
  var width = (target.width | 0);
  var height = (target.height | 0);
  var format = target.format;
  if (($m_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$().dJ(format) === 0)) {
    var message$proxy3 = (((where + ": unsupported pixel target format '") + format) + "'; use rgba8unorm, rgba16float or rgba32float");
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy3)).e;
  }
  if ((!((width > 0) && (height > 0)))) {
    var message$proxy4 = ((((where + ": invalid pixel target size ") + width) + "\u00d7") + height);
    throw new $c_sjs_js_JavaScriptException(Error(message$proxy4)).e;
  }
  if ((!(!("frames" in target)))) {
    var arg = target.frames;
    if ((!(!(!Array.isArray(arg))))) {
      var message$proxy5 = (where + ": PixelFrames.frames must be an array");
      throw new $c_sjs_js_JavaScriptException(Error(message$proxy5)).e;
    }
  } else {
    var data = target.data;
    if (((data === (void 0)) || (!$m_Ltrivalibs_graphics_painter_pixels$package$PixelData$().eR(format, data)))) {
      var message$proxy6 = (((where + ": PixelImage.data must be the array type of '") + format) + "' (Uint8Array / Float16Array / Float32Array)");
      throw new $c_sjs_js_JavaScriptException(Error(message$proxy6)).e;
    }
    var length = $m_Ltrivalibs_graphics_painter_pixels$package$PixelData$().eO(data);
    if ((length !== (Math.imul(width, height) << 2))) {
      var message$proxy7 = ((((where + ": PixelImage.data length ") + length) + " is not width \u00b7 height \u00b7 4 = ") + (Math.imul(width, height) << 2));
      throw new $c_sjs_js_JavaScriptException(Error(message$proxy7)).e;
    }
  }
});
var $d_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$ = new $TypeData().i($c_Ltrivalibs_graphics_painter_pixels$package$PixelTarget$, "trivalibs.graphics.painter.pixels$package$PixelTarget$", ({
  bJ: 1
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
$p.dW = (function(source) {
  return ((!(!("data" in source))) && (!(!("format" in source))));
});
$p.e8 = (function(queue, source, texture, width, height, flipY, premultipliedAlpha) {
  if (this.dW(source)) {
    var data = source.data;
    var $x_1 = data.buffer;
    var value = (data.byteOffset | 0);
    var value$1 = Math.imul(width, $m_Ltrivalibs_graphics_painter_pixels$package$PixelFormat$().dJ(source.format));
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
  bK: 1
}));
var $n_Ltrivalibs_graphics_painter_sources$package$TextureSource$;
function $m_Ltrivalibs_graphics_painter_sources$package$TextureSource$() {
  if ((!$n_Ltrivalibs_graphics_painter_sources$package$TextureSource$)) {
    $n_Ltrivalibs_graphics_painter_sources$package$TextureSource$ = new $c_Ltrivalibs_graphics_painter_sources$package$TextureSource$();
  }
  return $n_Ltrivalibs_graphics_painter_sources$package$TextureSource$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_scene_PerspectiveCamera(fov, aspect, near, far, rotH, rotV, pos, proj) {
  this.aO = 0.0;
  this.by = 0.0;
  this.bA = 0.0;
  this.bz = 0.0;
  this.aP = 0.0;
  this.aQ = 0.0;
  this.bB = null;
  this.cn = null;
  this.aO = fov;
  this.by = aspect;
  this.bA = near;
  this.bz = far;
  this.aP = rotH;
  this.aQ = rotV;
  this.bB = pos;
  this.cn = proj;
}
$p = $c_Ltrivalibs_graphics_scene_PerspectiveCamera.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_scene_PerspectiveCamera;
/** @constructor */
function $h_Ltrivalibs_graphics_scene_PerspectiveCamera() {
}
$h_Ltrivalibs_graphics_scene_PerspectiveCamera.prototype = $p;
$p.ff = (function(fov, aspect, near, far, rotH, rotV, pos) {
  var needsProj = ((((fov !== this.aO) || (aspect !== this.by)) || (near !== this.bA)) || (far !== this.bz));
  this.aO = fov;
  this.by = aspect;
  this.bA = near;
  this.bz = far;
  if ((rotH !== this.aP)) {
    this.aP = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().e7(rotH);
  }
  if ((rotV !== this.aQ)) {
    this.aQ = $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().e5(rotV);
  }
  this.bB = pos;
  if (needsProj) {
    this.cn = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__perspective__D__D__D__D__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), $m_Ltrivalibs_graphics_scene_PerspectiveCamera$().e6(this.aO, this.by), aspect, near, far);
  }
});
$p.fs = (function() {
  return new $c_Ltrivalibs_graphics_scene_Transform(this.bB, $f_Ltrivalibs_graphics_math_cpu_QuatImmutableOps__quatMul__O__Ltrivalibs_graphics_math_Vec4Base__O__O($m_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fQuatImmutableOps\uff3fQuat$(), $m_Ltrivalibs_graphics_math_cpu_Quat$().dP(this.aP), $m_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$(), $m_Ltrivalibs_graphics_math_cpu_Quat$().eA(this.aQ)), new $c_Ltrivalibs_graphics_math_cpu_Vec3(1.0, 1.0, 1.0));
});
$p.fB = (function() {
  var $x_1 = $m_Ltrivalibs_graphics_math_cpu_Mat4$();
  var t = this.fs();
  return $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__inverse__O__Ltrivalibs_graphics_math_Mat4Base__O($x_1, $m_Ltrivalibs_graphics_math_cpu_Mat4$().eB(t.du, t.ds, t.dt), $m_Ltrivalibs_graphics_math_cpu_Mat4$given\uff3fMat4Mutable\uff3fMat4$());
});
var $d_Ltrivalibs_graphics_scene_PerspectiveCamera = new $TypeData().i($c_Ltrivalibs_graphics_scene_PerspectiveCamera, "trivalibs.graphics.scene.PerspectiveCamera", ({
  bL: 1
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
$p.e7 = (function(a) {
  var r = (a % 6.283185307179586);
  return ((r < 0.0) ? (r + 6.283185307179586) : r);
});
$p.e5 = (function(a) {
  return ((a < (-1.5707963267948966)) ? (-1.5707963267948966) : ((a > 1.5707963267948966) ? 1.5707963267948966 : a));
});
$p.e6 = (function(fov, aspect) {
  var p$proxy5 = (0.5 * fov);
  var p$proxy6 = ((+Math.tan(p$proxy5)) / (+Math.min(aspect, 1.0)));
  return (2.0 * (+Math.atan(p$proxy6)));
});
$p.eg = (function(fov, aspect, near, far, rotH, rotV, pos) {
  var proj = $f_Ltrivalibs_graphics_math_Mat4ImmutableOps__perspective__D__D__D__D__O($m_Ltrivalibs_graphics_math_cpu_Mat4$(), this.e6(fov, aspect), aspect, near, far);
  return new $c_Ltrivalibs_graphics_scene_PerspectiveCamera(fov, aspect, near, far, this.e7(rotH), this.e5(rotV), pos, proj);
});
var $d_Ltrivalibs_graphics_scene_PerspectiveCamera$ = new $TypeData().i($c_Ltrivalibs_graphics_scene_PerspectiveCamera$, "trivalibs.graphics.scene.PerspectiveCamera$", ({
  bM: 1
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
  this.du = null;
  this.ds = null;
  this.dt = null;
  this.du = translation;
  this.ds = rotation;
  this.dt = scale;
}
$p = $c_Ltrivalibs_graphics_scene_Transform.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_scene_Transform;
/** @constructor */
function $h_Ltrivalibs_graphics_scene_Transform() {
}
$h_Ltrivalibs_graphics_scene_Transform.prototype = $p;
var $d_Ltrivalibs_graphics_scene_Transform = new $TypeData().i($c_Ltrivalibs_graphics_scene_Transform, "trivalibs.graphics.scene.Transform", ({
  bN: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaBuiltins() {
  this.ab = null;
  this.bC = null;
  this.ab = [];
  this.bC = [];
}
$p = $c_Ltrivalibs_graphics_shader_SchemaBuiltins.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaBuiltins;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaBuiltins() {
}
$h_Ltrivalibs_graphics_shader_SchemaBuiltins.prototype = $p;
$p.aU = (function(name, tpe) {
  this.ab.push(name);
  this.bC.push(tpe);
  return this;
});
var $d_Ltrivalibs_graphics_shader_SchemaBuiltins = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaBuiltins, "trivalibs.graphics.shader.SchemaBuiltins", ({
  bO: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaFields() {
  this.g = null;
  this.J = null;
  this.aR = null;
  this.g = [];
  this.J = [];
  this.aR = [];
}
$p = $c_Ltrivalibs_graphics_shader_SchemaFields.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaFields;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaFields() {
}
$h_Ltrivalibs_graphics_shader_SchemaFields.prototype = $p;
$p.ac = (function(name, tpe, vis) {
  this.g.push(name);
  this.J.push(tpe);
  this.aR.push(vis);
  return this;
});
var $d_Ltrivalibs_graphics_shader_SchemaFields = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaFields, "trivalibs.graphics.shader.SchemaFields", ({
  bP: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_SchemaFields$() {
  this.dy = null;
  this.dz = null;
  this.dv = null;
  this.dx = null;
  this.dw = null;
  $n_Ltrivalibs_graphics_shader_SchemaFields$ = this;
  this.dy = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().aU("vertexIndex", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$()).aU("instanceIndex", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$());
  this.dz = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().aU("position", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$());
  this.dv = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().aU("frontFacing", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$());
  new $c_Ltrivalibs_graphics_shader_SchemaBuiltins().aU("vertex_index", $m_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$());
  this.dx = new $c_Ltrivalibs_graphics_shader_SchemaBuiltins();
  this.dw = new $c_Ltrivalibs_graphics_shader_SchemaFields().ac("color", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$(), 0);
  new $c_Ltrivalibs_graphics_shader_SchemaFields().ac("uv", $m_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$(), 0);
  new $c_Ltrivalibs_graphics_shader_SchemaFields();
}
$p = $c_Ltrivalibs_graphics_shader_SchemaFields$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_SchemaFields$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_SchemaFields$() {
}
$h_Ltrivalibs_graphics_shader_SchemaFields$.prototype = $p;
var $d_Ltrivalibs_graphics_shader_SchemaFields$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_SchemaFields$, "trivalibs.graphics.shader.SchemaFields$", ({
  bQ: 1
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
  this.bD = null;
  this.bD = target;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_AssignTarget.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_AssignTarget;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_AssignTarget() {
}
$h_Ltrivalibs_graphics_shader_dsl_AssignTarget.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_AssignTarget = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_AssignTarget, "trivalibs.graphics.shader.dsl.AssignTarget", ({
  bV: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_FnRegistry() {
  this.co = null;
  this.co = [];
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FnRegistry() {
}
$h_Ltrivalibs_graphics_shader_dsl_FnRegistry.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_FnRegistry = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FnRegistry, "trivalibs.graphics.shader.dsl.FnRegistry", ({
  bW: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$() {
  this.Z = null;
  this.Z = null;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_FnRegistry$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_FnRegistry$() {
}
$h_Ltrivalibs_graphics_shader_dsl_FnRegistry$.prototype = $p;
var $d_Ltrivalibs_graphics_shader_dsl_FnRegistry$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_FnRegistry$, "trivalibs.graphics.shader.dsl.FnRegistry$", ({
  bX: 1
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
  this.dA = null;
  this.dB = null;
  this.dA = in$1;
  this.dB = out;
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
  bY: 1
}));
function $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, data) {
  if ((!(!(!(!(!$thiz.cp.hasOwnProperty(data.eU()))))))) {
    var dict = $thiz.cp;
    var key = data.eU();
    dict[key] = true;
    var array = data.fE();
    var len = (array.length | 0);
    var i = 0;
    while ((i < len)) {
      $p_Ltrivalibs_graphics_shader_dsl_Program__fnRec__Ltrivalibs_graphics_shader_dsl_WgslFnData__V($thiz, array[i]);
      i = ((1 + i) | 0);
    }
    $thiz.cq.push(data.fL());
  }
}
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_Program() {
  this.cs = null;
  this.cr = null;
  this.cq = null;
  this.cp = null;
  this.cs = "";
  this.cr = "";
  this.cq = [];
  this.cp = ({});
}
$p = $c_Ltrivalibs_graphics_shader_dsl_Program.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_Program;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_Program() {
}
$h_Ltrivalibs_graphics_shader_dsl_Program.prototype = $p;
$p.eG = (function() {
  return this.cq.join("\n\n");
});
var $d_Ltrivalibs_graphics_shader_dsl_Program = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_Program, "trivalibs.graphics.shader.dsl.Program", ({
  bZ: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_VertexCtx(in$1, out, bindings, textures) {
  this.cv = null;
  this.cw = null;
  this.dC = null;
  this.cv = in$1;
  this.cw = out;
  this.dC = bindings;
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
  c3: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_layouts$() {
}
$p = $c_Ltrivalibs_graphics_shader_layouts$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_layouts$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_layouts$() {
}
$h_Ltrivalibs_graphics_shader_layouts$.prototype = $p;
$p.eo = (function(device, bindGroupLayouts) {
  return device.createPipelineLayout(({
    "bindGroupLayouts": bindGroupLayouts
  }));
});
var $d_Ltrivalibs_graphics_shader_layouts$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_layouts$, "trivalibs.graphics.shader.layouts$", ({
  c5: 1
}));
var $n_Ltrivalibs_graphics_shader_layouts$;
function $m_Ltrivalibs_graphics_shader_layouts$() {
  if ((!$n_Ltrivalibs_graphics_shader_layouts$)) {
    $n_Ltrivalibs_graphics_shader_layouts$ = new $c_Ltrivalibs_graphics_shader_layouts$();
  }
  return $n_Ltrivalibs_graphics_shader_layouts$;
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
$p.cG = (function(name, locations, builtins) {
  var lines = [];
  var i = 0;
  while ((i < (locations.g.length | 0))) {
    lines.push((((((("  @location(" + i) + ") ") + locations.g[i]) + ": ") + locations.J[i].ag()) + ","));
    i = ((1 + i) | 0);
  }
  i = 0;
  while ((i < (builtins.ab.length | 0))) {
    var b = builtins.bC[i];
    lines.push((((((("  @builtin(" + b.aX()) + ") ") + builtins.ab[i]) + ": ") + b.aY()) + ","));
    i = ((1 + i) | 0);
  }
  return (((lines.length | 0) === 0) ? "" : (((("struct " + name) + " {\n") + lines.join("\n")) + "\n}"));
});
$p.ez = (function(builtins) {
  var s = "";
  var i = 0;
  while ((i < (builtins.ab.length | 0))) {
    var b = builtins.bC[i];
    s = ((s + ((((", @builtin(" + b.aX()) + ") ") + builtins.ab[i]) + ": ")) + b.aY());
    i = ((1 + i) | 0);
  }
  return s;
});
$p.fu = (function(groups) {
  var decls = [];
  var g = 0;
  while ((g < (groups.length | 0))) {
    var f = groups[g];
    var i = 0;
    while ((i < (f.g.length | 0))) {
      var name = f.g[i];
      var t = f.J[i];
      decls.push((((((((("@group(" + g) + ") @binding(") + i) + ") var<uniform> ") + name) + ": ") + t.ag()) + ";"));
      i = ((1 + i) | 0);
    }
    g = ((1 + g) | 0);
  }
  return decls.join("\n");
});
$p.f4 = (function(panels) {
  var decls = [];
  var i = 0;
  while ((i < (panels.g.length | 0))) {
    decls.push((((((("@group(1) @binding(" + i) + ") var ") + panels.g[i]) + ": ") + panels.J[i].ag()) + ";"));
    i = ((1 + i) | 0);
  }
  return decls.join("\n");
});
$p.fj = (function(attribs, vertBuiltinIn, varyings, vertBuiltinOut, fragBuiltinIn, fragOut, uniformGroups, helperFns, vertexBody, fragmentBody) {
  var all = [this.cG("VertexInput", attribs, vertBuiltinIn), this.cG("VertexOutput", varyings, vertBuiltinOut), this.cG("FragmentOutput", fragOut, $m_Ltrivalibs_graphics_shader_SchemaFields$().dx), this.fu(uniformGroups), helperFns, (("@vertex\nfn vs_main(in: VertexInput) -> VertexOutput {\n  var out: VertexOutput;\n" + vertexBody) + "\n  return out;\n}"), (((("@fragment\nfn fs_main(in: VertexOutput" + this.ez(fragBuiltinIn)) + ") -> FragmentOutput {\n  var out: FragmentOutput;\n") + fragmentBody) + "\n  return out;\n}")];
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
$p.fz = (function(attribs) {
  var attributes = [];
  var offset = 0;
  var i = 0;
  while ((i < (attribs.g.length | 0))) {
    var f = attribs.J[i];
    var value = i;
    var value$1 = (offset << 2);
    var s = f.bO();
    attributes.push(({
      "shaderLocation": value,
      "offset": value$1,
      "format": s
    }));
    offset = ((offset + f.bH()) | 0);
    i = ((1 + i) | 0);
  }
  var value$2 = (offset << 2);
  return ({
    "arrayStride": value$2,
    "attributes": attributes
  });
});
$p.ej = (function(uniforms) {
  var entries = [];
  var i = 0;
  while ((i < (uniforms.g.length | 0))) {
    if ((uniforms.J[i], false)) {
      var value = i;
      var value$1 = (uniforms.aR[i] | 0);
      var _2 = ({});
      var $x_1 = ({
        "binding": value,
        "visibility": value$1,
        "sampler": _2
      });
    } else {
      var value$2 = i;
      var value$3 = (uniforms.aR[i] | 0);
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
$p.ek = (function(device, groups) {
  var out = [];
  var g = 0;
  while ((g < (groups.length | 0))) {
    var _2 = this.ej(groups[g]);
    var $x_1 = device.createBindGroupLayout(({
      "entries": _2
    }));
    out.push($x_1);
    g = ((1 + g) | 0);
  }
  return out;
});
$p.f2 = (function(device, panels) {
  if (((panels.g.length | 0) === 0)) {
    return null;
  } else {
    var entries = [];
    var i = 0;
    while ((i < (panels.g.length | 0))) {
      var value = i;
      var value$1 = (panels.aR[i] | 0);
      var _2 = ((panels.J[i], false) ? ({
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
$p.dU = (function(fields) {
  var dict = ({});
  var i = 0;
  while ((i < (fields.g.length | 0))) {
    var key$proxy1 = fields.g[i];
    var value$proxy1 = i;
    dict[key$proxy1] = value$proxy1;
    i = ((1 + i) | 0);
  }
  return dict;
});
var $d_Ltrivalibs_graphics_shader_schemaGen$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_schemaGen$, "trivalibs.graphics.shader.schemaGen$", ({
  c6: 1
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
  this.dF = null;
  this.cx = null;
  this.aS = 0;
  this.aT = 0.0;
  this.bE = 0.0;
  this.bF = 0.0;
  this.cy = false;
  this.dF = frame;
  this.cx = onFpsCallback;
  this.aS = 0;
  this.aT = 0.0;
  this.bE = 0.0;
  this.bF = (-1.0);
  this.cy = false;
}
$p = $c_Ltrivalibs_utils_animation_Animator.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_utils_animation_Animator;
/** @constructor */
function $h_Ltrivalibs_utils_animation_Animator() {
}
$h_Ltrivalibs_utils_animation_Animator.prototype = $p;
$p.e1 = (function(time) {
  this.aS = ((1 + this.aS) | 0);
  if ((this.aT === 0.0)) {
    this.aT = time;
    this.bE = time;
  }
  var fpsElapsed = (time - this.aT);
  if ((fpsElapsed >= 1000.0)) {
    var fps = ((1000.0 * this.aS) / fpsElapsed);
    if (((time - this.bE) >= 1000.0)) {
      var s = (fps.toFixed(1) + " FPS");
      console.log(s);
      this.bE = time;
      if ((this.cx !== null)) {
        (0, this.cx)(fps);
      }
    }
    this.aS = 0;
    this.aT = time;
  }
  var delta = ((this.bF < 0.0) ? 0.0 : (time - this.bF));
  this.bF = time;
  (0, this.dF)(delta);
  if (this.cy) {
    requestAnimationFrame($m_sjs_js_Any$().ae(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v1$2) => {
      this.e1((+v1$2));
    }))));
  }
});
$p.fm = (function() {
  this.cy = true;
  return requestAnimationFrame($m_sjs_js_Any$().ae(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v1$2) => {
    this.e1((+v1$2));
  }))));
});
var $d_Ltrivalibs_utils_animation_Animator = new $TypeData().i($c_Ltrivalibs_utils_animation_Animator, "trivalibs.utils.animation.Animator", ({
  cb: 1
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
$p.ef = (function(frame) {
  var animator = new $c_Ltrivalibs_utils_animation_Animator(frame, null);
  animator.fm();
  return animator;
});
var $d_Ltrivalibs_utils_animation_animate$package$ = new $TypeData().i($c_Ltrivalibs_utils_animation_animate$package$, "trivalibs.utils.animation.animate$package$", ({
  cc: 1
}));
var $n_Ltrivalibs_utils_animation_animate$package$;
function $m_Ltrivalibs_utils_animation_animate$package$() {
  if ((!$n_Ltrivalibs_utils_animation_animate$package$)) {
    $n_Ltrivalibs_utils_animation_animate$package$ = new $c_Ltrivalibs_utils_animation_animate$package$();
  }
  return $n_Ltrivalibs_utils_animation_animate$package$;
}
/** @constructor */
function $c_jl_Character$() {
  this.ea = null;
  $n_jl_Character$ = this;
  this.ea = $constArrUDiffs_I(67, "1C]4m6m=c4]4]4]4]4]4]4]4]4]3g4]2m9]2m1Jm1m9s4g5mm6]3]4mm12>mEm1m6m1]3]=]DI]1<m24mIs4g2c4w9];]4]<]3m3m=m3mH]8]2m=mBHm3]4mK3{gggg2:g=m@]13]4E]");
}
$p = $c_jl_Character$.prototype = new $h_O();
$p.constructor = $c_jl_Character$;
/** @constructor */
function $h_jl_Character$() {
}
$h_jl_Character$.prototype = $p;
$p.fr = (function(codePoint) {
  if (((codePoint >>> 0) > 1114111)) {
    throw new $c_jl_IllegalArgumentException();
  }
  return String.fromCodePoint(codePoint);
});
var $d_jl_Character$ = new $TypeData().i($c_jl_Character$, "java.lang.Character$", ({
  S: 1,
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
  $thiz.cI = s;
  if (writableStackTrace) {
    $thiz.ew();
  }
  return $thiz;
}
class $c_jl_Throwable extends Error {
  constructor() {
    super();
    this.cI = null;
  }
  cB() {
    return this.cI;
  }
  ew() {
    var reference = ((this instanceof $c_sjs_js_JavaScriptException) ? this.e : this);
    if ((Object.prototype.toString.call(reference) !== "[object Error]")) {
      if (((Error.captureStackTrace === (void 0)) || (!(!Object.isSealed(this))))) {
        new Error();
      } else {
        Error.captureStackTrace(this);
      }
    }
    return this;
  }
  k() {
    var className = $objectClassName(this);
    var message = this.cB();
    return ((message === null) ? className : ((className + ": ") + message));
  }
  M() {
    return $c_O.prototype.M.call(this);
  }
  get "message"() {
    var m = this.cB();
    return ((m === null) ? "" : m);
  }
  get "name"() {
    return $objectClassName(this);
  }
  "toString"() {
    return this.k();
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
$p.k = (function() {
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
$p.k = (function() {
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
$p.k = (function() {
  return "<function2>";
});
/** @constructor */
function $c_sr_DoubleRef(elem) {
  this.ah = 0.0;
  this.ah = elem;
}
$p = $c_sr_DoubleRef.prototype = new $h_O();
$p.constructor = $c_sr_DoubleRef;
/** @constructor */
function $h_sr_DoubleRef() {
}
$h_sr_DoubleRef.prototype = $p;
$p.k = (function() {
  return ("" + this.ah);
});
var $d_sr_DoubleRef = new $TypeData().i($c_sr_DoubleRef, "scala.runtime.DoubleRef", ({
  aM: 1,
  a: 1
}));
/** @constructor */
function $c_s_util_hashing_MurmurHash3$() {
  this.b5 = 0;
  this.cM = 0;
  this.eb = 0;
  $n_s_util_hashing_MurmurHash3$ = this;
  this.b5 = $f_T__hashCode__I("Seq");
  this.cM = $f_T__hashCode__I("Map");
  $f_T__hashCode__I("Set");
  this.eb = this.fv($m_sci_Nil$(), this.cM);
}
$p = $c_s_util_hashing_MurmurHash3$.prototype = new $h_s_util_hashing_MurmurHash3();
$p.constructor = $c_s_util_hashing_MurmurHash3$;
/** @constructor */
function $h_s_util_hashing_MurmurHash3$() {
}
$h_s_util_hashing_MurmurHash3$.prototype = $p;
$p.fe = (function(xs) {
  return ($is_sc_IndexedSeq(xs) ? this.eI(xs, this.b5) : ((xs instanceof $c_sci_List) ? this.eP(xs, this.b5) : this.eZ(xs, this.b5)));
});
var $d_s_util_hashing_MurmurHash3$ = new $TypeData().i($c_s_util_hashing_MurmurHash3$, "scala.util.hashing.MurmurHash3$", ({
  aS: 1,
  aR: 1
}));
var $n_s_util_hashing_MurmurHash3$;
function $m_s_util_hashing_MurmurHash3$() {
  if ((!$n_s_util_hashing_MurmurHash3$)) {
    $n_s_util_hashing_MurmurHash3$ = new $c_s_util_hashing_MurmurHash3$();
  }
  return $n_s_util_hashing_MurmurHash3$;
}
/** @constructor */
function $c_Ltrivalibs_graphics_math_cpu_Mat4$() {
}
$p = $c_Ltrivalibs_graphics_math_cpu_Mat4$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Mat4$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Mat4$() {
}
$h_Ltrivalibs_graphics_math_cpu_Mat4$.prototype = $p;
$p.eB = (function(t, r, s) {
  var x = r.b7;
  var y = r.b8;
  var z = r.b9;
  var w = r.b6;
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
  return new $c_Ltrivalibs_graphics_math_cpu_Mat4(((1.0 - (yy + zz)) * s.ay), ((xy + wz) * s.ay), ((xz - wy) * s.ay), 0.0, ((xy - wz) * s.az), ((1.0 - (xx + zz)) * s.az), ((yz + wx) * s.az), 0.0, ((xz + wy) * s.aA), ((yz - wx) * s.aA), ((1.0 - (xx + yy)) * s.aA), 0.0, t.ay, t.az, t.aA, 1.0);
});
var $d_Ltrivalibs_graphics_math_cpu_Mat4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Mat4$, "trivalibs.graphics.math.cpu.Mat4$", ({
  b5: 1,
  aX: 1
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
  b9: 1,
  bb: 1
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
  this.cP = null;
  this.cQ = false;
}
$p = $c_Ltrivalibs_graphics_math_cpu_Vec4$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_math_cpu_Vec4$;
/** @constructor */
function $h_Ltrivalibs_graphics_math_cpu_Vec4$() {
}
$h_Ltrivalibs_graphics_math_cpu_Vec4$.prototype = $p;
$p.ft = (function() {
  if ((!this.cQ)) {
    this.cP = new $c_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2();
    this.cQ = true;
  }
  return this.cP;
});
var $d_Ltrivalibs_graphics_math_cpu_Vec4$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4$, "trivalibs.graphics.math.cpu.Vec4$", ({
  be: 1,
  b1: 1
}));
var $n_Ltrivalibs_graphics_math_cpu_Vec4$;
function $m_Ltrivalibs_graphics_math_cpu_Vec4$() {
  if ((!$n_Ltrivalibs_graphics_math_cpu_Vec4$)) {
    $n_Ltrivalibs_graphics_math_cpu_Vec4$ = new $c_Ltrivalibs_graphics_math_cpu_Vec4$();
  }
  return $n_Ltrivalibs_graphics_math_cpu_Vec4$;
}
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
  bl: 1,
  L: 1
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
$p.fy = (function(m, x$2, v, x$4, x$5) {
  $m_Ltrivalibs_graphics_math_gpu_expr$package$();
  return new $c_Ltrivalibs_graphics_math_gpu_Expr((((("(" + m.v) + " * ") + v.v) + ")"));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Mat4ImmutableOpsG_FloatExpr_Mat4Expr$", ({
  bm: 1,
  aY: 1
}));
var $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$;
function $m_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$() {
  if ((!$n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$)) {
    $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$ = new $c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$();
  }
  return $n_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fMat4ImmutableOpsG\uff3fFloatExpr\uff3fMat4Expr$;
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
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4BaseG\uff3fFloatExpr\uff3fVec4Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec4BaseG_FloatExpr_Vec4Expr$", ({
  bn: 1,
  M: 1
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
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$ = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$given\uff3fVec4ImmutableOpsG\uff3fFloatExpr\uff3fVec4Expr$, "trivalibs.graphics.math.gpu.float_expr$package$given_Vec4ImmutableOpsG_FloatExpr_Vec4Expr$", ({
  bo: 1,
  b2: 1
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
  this.l = null;
  this.c2 = null;
  this.c3 = null;
  this.c1 = null;
  this.bf = null;
  this.l = canvas;
  this.c2 = format;
  this.c3 = null;
  this.c1 = null;
  this.bf = [];
}
$p = $c_Ltrivalibs_graphics_painter_CanvasSurface.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_CanvasSurface;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_CanvasSurface() {
}
$h_Ltrivalibs_graphics_painter_CanvasSurface.prototype = $p;
$p.fC = (function() {
  return (this.l.width | 0);
});
$p.eF = (function() {
  return (this.l.height | 0);
});
$p.en = (function(painter) {
  var device = painter.b;
  this.c3 = device.queue;
  var canvasContext = $m_Ltrivalibs_graphics_painter_WebGPU$().eC(this.l);
  var f$proxy1 = this.c2;
  canvasContext.configure(({
    "device": device,
    "format": f$proxy1
  }));
  this.c1 = canvasContext;
  this.l.width = (this.l.clientWidth | 0);
  this.l.height = (this.l.clientHeight | 0);
  var observer = new ResizeObserver(((entries$3) => {
    var entry = entries$3[0];
    var rw = (+entry.contentRect.width);
    var rh = (+entry.contentRect.height);
    if (((rw > 0.0) && (rh > 0.0))) {
      var w = $doubleToInt(rw);
      var h = $doubleToInt(rh);
      if (((w !== (this.l.width | 0)) || (h !== (this.l.height | 0)))) {
        this.l.width = w;
        this.l.height = h;
        var k = 0;
        while ((k < (this.bf.length | 0))) {
          (0, this.bf[k])(w, h);
          k = ((1 + k) | 0);
        }
      }
    }
  }));
  observer.observe(this.l);
});
$p.ep = (function() {
  return this.c1.getCurrentTexture();
});
$p.f6 = (function(encoder) {
  this.c3.submit([encoder.finish()]);
});
$p.eY = (function(cb) {
  this.bf.push(cb);
});
var $d_Ltrivalibs_graphics_painter_CanvasSurface = new $TypeData().i($c_Ltrivalibs_graphics_painter_CanvasSurface, "trivalibs.graphics.painter.CanvasSurface", ({
  bt: 1,
  bE: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_painter_Shape(painter, form, shade) {
  this.aM = 0;
  this.bw = null;
  this.bx = null;
  this.aN = null;
  this.ck = null;
  this.ci = null;
  this.ch = null;
  this.aa = null;
  this.dr = null;
  this.cj = null;
  this.aN = form;
  this.ck = shade;
  $f_Ltrivalibs_graphics_painter_Bindable__$init$__V(this);
  this.ci = "none";
  this.ch = null;
  this.aa = [];
  this.dr = [];
  this.cj = new $c_Ltrivalibs_graphics_painter_InstanceList(shade, painter);
}
$p = $c_Ltrivalibs_graphics_painter_Shape.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_painter_Shape;
/** @constructor */
function $h_Ltrivalibs_graphics_painter_Shape() {
}
$h_Ltrivalibs_graphics_painter_Shape.prototype = $p;
$p.fi = (function(cullMode, blendState) {
  if ((cullMode !== (void 0))) {
    this.ci = cullMode;
  }
  if ((blendState !== (void 0))) {
    this.ch = blendState;
  }
  return this;
});
var $d_Ltrivalibs_graphics_painter_Shape = new $TypeData().i($c_Ltrivalibs_graphics_painter_Shape, "trivalibs.graphics.painter.Shape", ({
  bD: 1,
  bs: 1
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
$p.aX = (function() {
  return "front_facing";
});
$p.aY = (function() {
  return "bool";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinFrontFacing$given\uff3fBuiltinType\uff3fBuiltinFrontFacing$, "trivalibs.graphics.shader.builtins$package$BuiltinFrontFacing$given_BuiltinType_BuiltinFrontFacing$", ({
  bR: 1,
  n: 1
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
$p.aX = (function() {
  return "instance_index";
});
$p.aY = (function() {
  return "u32";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinInstanceIndex$given\uff3fBuiltinType\uff3fBuiltinInstanceIndex$, "trivalibs.graphics.shader.builtins$package$BuiltinInstanceIndex$given_BuiltinType_BuiltinInstanceIndex$", ({
  bS: 1,
  n: 1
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
$p.aX = (function() {
  return "position";
});
$p.aY = (function() {
  return "vec4<f32>";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinPosition$given\uff3fBuiltinType\uff3fBuiltinPosition$, "trivalibs.graphics.shader.builtins$package$BuiltinPosition$given_BuiltinType_BuiltinPosition$", ({
  bT: 1,
  n: 1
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
$p.aX = (function() {
  return "vertex_index";
});
$p.aY = (function() {
  return "u32";
});
var $d_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_builtins$package$BuiltinVertexIndex$given\uff3fBuiltinType\uff3fBuiltinVertexIndex$, "trivalibs.graphics.shader.builtins$package$BuiltinVertexIndex$given_BuiltinType_BuiltinVertexIndex$", ({
  bU: 1,
  n: 1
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
  this.ct = null;
  this.ct = prefix;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor() {
}
$h_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor.prototype = $p;
$p.cE = (function(name) {
  return new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget(((this.ct === "") ? name : ((this.ct + ".") + name)));
});
var $d_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_TypedAssignAccessor, "trivalibs.graphics.shader.dsl.TypedAssignAccessor", ({
  c0: 1,
  m: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor(prefix) {
  this.cu = null;
  this.cu = prefix;
}
$p = $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor() {
}
$h_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor.prototype = $p;
$p.bM = (function(name) {
  return ((this.cu === "") ? new $c_Ltrivalibs_graphics_math_gpu_Expr(name) : new $c_Ltrivalibs_graphics_math_gpu_Expr(((this.cu + ".") + name)));
});
var $d_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_TypedExprAccessor, "trivalibs.graphics.shader.dsl.TypedExprAccessor", ({
  c1: 1,
  m: 1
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
  c2: 1,
  m: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_dsl_VertexOut(prefix) {
  this.dE = null;
  this.dD = null;
  this.dE = prefix;
  this.dD = new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget((prefix + ".position"));
}
$p = $c_Ltrivalibs_graphics_shader_dsl_VertexOut.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_dsl_VertexOut;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_dsl_VertexOut() {
}
$h_Ltrivalibs_graphics_shader_dsl_VertexOut.prototype = $p;
$p.cE = (function(name) {
  return new $c_Ltrivalibs_graphics_shader_dsl_AssignTarget(((this.dE + ".") + name));
});
var $d_Ltrivalibs_graphics_shader_dsl_VertexOut = new $TypeData().i($c_Ltrivalibs_graphics_shader_dsl_VertexOut, "trivalibs.graphics.shader.dsl.VertexOut", ({
  c4: 1,
  m: 1
}));
class $c_jl_Exception extends $c_jl_Throwable {
}
function $f_s_Product4__productElement__I__O($thiz, n) {
  switch (n) {
    case 0: {
      return $thiz.aZ;
      break;
    }
    case 1: {
      return $thiz.b0;
      break;
    }
    case 2: {
      return $thiz.b1;
      break;
    }
    case 3: {
      return $thiz.b2;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (n + " is out of bounds (min 0, max 3)"));
    }
  }
}
/** @constructor */
function $c_sc_Iterator$() {
  this.bQ = null;
  $n_sc_Iterator$ = this;
  this.bQ = new $c_sc_Iterator$$anon$19();
}
$p = $c_sc_Iterator$.prototype = new $h_O();
$p.constructor = $c_sc_Iterator$;
/** @constructor */
function $h_sc_Iterator$() {
}
$h_sc_Iterator$.prototype = $p;
var $d_sc_Iterator$ = new $TypeData().i($c_sc_Iterator$, "scala.collection.Iterator$", ({
  ad: 1,
  a: 1,
  ac: 1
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
  this.cK = null;
  this.cK = f;
}
$p = $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919.prototype = new $h_sr_AbstractFunction1();
$p.constructor = $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919;
/** @constructor */
function $h_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919() {
}
$h_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919.prototype = $p;
$p.K = (function(x0) {
  return (0, this.cK)(x0);
});
var $d_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919 = new $TypeData().i($c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919, "scala.runtime.AbstractFunction1.$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919", ({
  aJ: 1,
  aI: 1,
  i: 1
}));
/** @constructor */
function $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(f) {
  this.cL = null;
  this.cL = f;
}
$p = $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8.prototype = new $h_sr_AbstractFunction2();
$p.constructor = $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8;
/** @constructor */
function $h_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8() {
}
$h_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8.prototype = $p;
$p.dH = (function(x0, x1) {
  return (0, this.cL)(x0, x1);
});
var $d_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8 = new $TypeData().i($c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8, "scala.runtime.AbstractFunction2.$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8", ({
  aL: 1,
  aK: 1,
  a4: 1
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
$p.ae = (function(f) {
  return ((arg1$2) => f.K(arg1$2));
});
var $d_sjs_js_Any$ = new $TypeData().i($c_sjs_js_Any$, "scala.scalajs.js.Any$", ({
  aO: 1,
  aP: 1,
  aQ: 1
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
$p.K = (function(x) {
  return new $c_Ltrivalibs_graphics_math_cpu_Vec4((+x.aZ), (+x.b0), (+x.b1), (+x.b2));
});
var $d_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2 = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Vec4$$anon$2, "trivalibs.graphics.math.cpu.Vec4$$anon$2", ({
  bf: 1,
  B: 1,
  i: 1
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
$p.K = (function(x) {
  return $m_Ltrivalibs_graphics_math_gpu_cpu\uff3finterop$package$().fq((+x));
});
var $d_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1 = new $TypeData().i($c_Ltrivalibs_graphics_math_gpu_float\uff3fexpr$package$$anon$1, "trivalibs.graphics.math.gpu.float_expr$package$$anon$1", ({
  bk: 1,
  B: 1,
  i: 1
}));
/** @constructor */
function $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$() {
}
$p = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$.prototype = new $h_O();
$p.constructor = $c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$;
/** @constructor */
function $h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$() {
}
$h_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$.prototype = $p;
$p.ag = (function() {
  return "mat4x4<f32>";
});
$p.bO = (function() {
  return "";
});
$p.bH = (function() {
  return 16;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fMat4$, "trivalibs.graphics.shader.types$package$given_F32Type_Mat4$", ({
  c7: 1,
  p: 1,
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
$p.ag = (function() {
  return "vec2<f32>";
});
$p.bO = (function() {
  return "float32x2";
});
$p.bH = (function() {
  return 2;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec2$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec2$", ({
  c8: 1,
  p: 1,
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
$p.ag = (function() {
  return "vec3<f32>";
});
$p.bO = (function() {
  return "float32x3";
});
$p.bH = (function() {
  return 3;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec3$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec3$", ({
  c9: 1,
  p: 1,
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
$p.ag = (function() {
  return "vec4<f32>";
});
$p.bO = (function() {
  return "float32x4";
});
$p.bH = (function() {
  return 4;
});
var $d_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$ = new $TypeData().i($c_Ltrivalibs_graphics_shader_types$package$given\uff3fF32Type\uff3fVec4$, "trivalibs.graphics.shader.types$package$given_F32Type_Vec4$", ({
  ca: 1,
  p: 1,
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
  P: 1,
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
  R: 1,
  a: 1,
  b: 1,
  c: 1
}), ((x) => (x instanceof $Char)));
class $c_jl_RuntimeException extends $c_jl_Exception {
}
/** @constructor */
function $c_jl_StringBuilder() {
  this.f = null;
  this.f = "";
}
$p = $c_jl_StringBuilder.prototype = new $h_O();
$p.constructor = $c_jl_StringBuilder;
/** @constructor */
function $h_jl_StringBuilder() {
}
$h_jl_StringBuilder.prototype = $p;
$p.k = (function() {
  return this.f;
});
$p.o = (function() {
  return this.f.length;
});
$p.dK = (function(index) {
  return this.f.charCodeAt(index);
});
var $d_jl_StringBuilder = new $TypeData().i($c_jl_StringBuilder, "java.lang.StringBuilder", ({
  Z: 1,
  q: 1,
  N: 1,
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
$p.dG = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.af = (function() {
  return this;
});
$p.k = (function() {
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
  b6: 1,
  L: 1,
  aW: 1,
  aZ: 1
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
$p.O = (function(v) {
  return v.b7;
});
$p.P = (function(v) {
  return v.b8;
});
$p.Q = (function(v) {
  return v.b9;
});
$p.N = (function(v) {
  return v.b6;
});
var $d_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$ = new $TypeData().i($c_Ltrivalibs_graphics_math_cpu_Quat$given\uff3fVec4Mutable\uff3fQuat$, "trivalibs.graphics.math.cpu.Quat$given_Vec4Mutable_Quat$", ({
  ba: 1,
  M: 1,
  b0: 1,
  b3: 1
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
  O: 1,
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
  Q: 1,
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
  U: 1,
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
  V: 1,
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
  X: 1,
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
  a0: 1,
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
  a2: 1,
  f: 1,
  d: 1,
  g: 1,
  a: 1
}));
/** @constructor */
function $c_T4(_1, _2, _3, _4) {
  this.aZ = null;
  this.b0 = null;
  this.b1 = null;
  this.b2 = null;
  this.aZ = _1;
  this.b0 = _2;
  this.b1 = _3;
  this.b2 = _4;
}
$p = $c_T4.prototype = new $h_O();
$p.constructor = $c_T4;
/** @constructor */
function $h_T4() {
}
$h_T4.prototype = $p;
$p.cC = (function() {
  return 4;
});
$p.cD = (function(n) {
  return $f_s_Product4__productElement__I__O(this, n);
});
$p.M = (function() {
  return $m_s_util_hashing_MurmurHash3$().e0(this, (-1542739752), true);
});
$p.bK = (function() {
  return "Tuple4";
});
$p.k = (function() {
  return (((((((("(" + this.aZ) + ",") + this.b0) + ",") + this.b1) + ",") + this.b2) + ")");
});
var $d_T4 = new $TypeData().i($c_T4, "scala.Tuple4", ({
  a6: 1,
  l: 1,
  s: 1,
  a5: 1,
  a: 1
}));
function $f_sc_Iterable__toString__T($thiz) {
  return $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, ($thiz.dL() + "("), ", ", ")");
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
$p.L = (function() {
  return false;
});
$p.eV = (function() {
  throw new $c_ju_NoSuchElementException("next on empty iterator");
});
$p.aV = (function() {
  return 0;
});
$p.A = (function() {
  this.eV();
});
var $d_sc_Iterator$$anon$19 = new $TypeData().i($c_sc_Iterator$$anon$19, "scala.collection.Iterator$$anon$19", ({
  ae: 1,
  D: 1,
  j: 1,
  k: 1,
  G: 1
}));
function $f_sc_LinearSeqOps__apply__I__O($thiz, n) {
  if ((n < 0)) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
  }
  var skipped = $thiz.ev(n);
  if (skipped.bI()) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
  }
  return skipped.eE();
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
  h: 1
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
  T: 1,
  e: 1,
  a: 1,
  b: 1,
  c: 1,
  h: 1
}), ((x) => $isFloat(x)));
function $f_jl_Integer__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Integer__toString__T($thiz) {
  return ("" + $thiz);
}
var $d_jl_Integer = new $TypeData().i(0, "java.lang.Integer", ({
  W: 1,
  e: 1,
  a: 1,
  b: 1,
  c: 1,
  h: 1
}), ((x) => $isInt(x)));
function $f_jl_Long__hashCode__I($thiz, $thizhi) {
  return ($thiz ^ $thizhi);
}
function $f_jl_Long__toString__T($thiz, $thizhi) {
  return $m_RTLong$().e4($thiz, $thizhi);
}
function $isArrayOf_jl_Long(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.A)));
}
var $d_jl_Long = new $TypeData().i(0, "java.lang.Long", ({
  A: 1,
  e: 1,
  a: 1,
  b: 1,
  c: 1,
  h: 1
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
  var str = $m_jl_Character$().fr(ch);
  return ($thiz.indexOf(str) | 0);
}
function $f_T__toString__T($thiz) {
  return $thiz;
}
var $d_T = new $TypeData().i(0, "java.lang.String", ({
  Y: 1,
  a: 1,
  b: 1,
  q: 1,
  c: 1,
  h: 1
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
$p.dG = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.dL = (function() {
  return this.bN();
});
/** @constructor */
function $c_sc_IndexedSeqView$IndexedSeqViewIterator(self) {
  this.cJ = null;
  this.b3 = 0;
  this.a0 = 0;
  this.cJ = self;
  this.b3 = 0;
  this.a0 = self.o();
}
$p = $c_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_IndexedSeqView$IndexedSeqViewIterator;
/** @constructor */
function $h_sc_IndexedSeqView$IndexedSeqViewIterator() {
}
$h_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = $p;
$p.aV = (function() {
  return this.a0;
});
$p.L = (function() {
  return (this.a0 > 0);
});
$p.A = (function() {
  if ((this.a0 > 0)) {
    var r = this.cJ.y(this.b3);
    this.b3 = ((1 + this.b3) | 0);
    this.a0 = ((this.a0 - 1) | 0);
    return r;
  } else {
    return $m_sc_Iterator$().bQ.A();
  }
});
var $d_sc_IndexedSeqView$IndexedSeqViewIterator = new $TypeData().i($c_sc_IndexedSeqView$IndexedSeqViewIterator, "scala.collection.IndexedSeqView$IndexedSeqViewIterator", ({
  ab: 1,
  D: 1,
  j: 1,
  k: 1,
  G: 1,
  a: 1
}));
function $f_sc_View__toString__T($thiz) {
  return ($thiz.bN() + "(<not computed>)");
}
class $c_sjs_js_JavaScriptException extends $c_jl_RuntimeException {
  constructor(exception) {
    super();
    this.e = null;
    this.e = exception;
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, null, null, true, true);
  }
  cB() {
    return $dp_toString__T(this.e);
  }
  bK() {
    return "JavaScriptException";
  }
  cC() {
    return 1;
  }
  cD(x$1) {
    return ((x$1 === 0) ? this.e : $m_sr_Statics$().eN(x$1));
  }
  M() {
    return $m_s_util_hashing_MurmurHash3$().e0(this, 1744042595, true);
  }
}
function $isArrayOf_sjs_js_JavaScriptException(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.J)));
}
var $d_sjs_js_JavaScriptException = new $TypeData().i($c_sjs_js_JavaScriptException, "scala.scalajs.js.JavaScriptException", ({
  J: 1,
  f: 1,
  d: 1,
  g: 1,
  a: 1,
  s: 1,
  l: 1
}));
function $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq($thiz, n, s) {
  var s$tailLocal1 = s;
  var n$tailLocal1 = n;
  while (true) {
    if (((n$tailLocal1 <= 0) || s$tailLocal1.bI())) {
      return s$tailLocal1;
    } else {
      var n$tailLocal1$tmp1 = ((n$tailLocal1 - 1) | 0);
      var s$tailLocal1$tmp1 = s$tailLocal1.fo();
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
$p.k = (function() {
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
$p.M = (function() {
  return $m_s_util_hashing_MurmurHash3$().fe(this);
});
$p.k = (function() {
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
  $thiz.b4 = underlying;
  return $thiz;
}
/** @constructor */
function $c_sc_SeqView$Id() {
  this.b4 = null;
}
$p = $c_sc_SeqView$Id.prototype = new $h_sc_AbstractSeqView();
$p.constructor = $c_sc_SeqView$Id;
/** @constructor */
function $h_sc_SeqView$Id() {
}
$h_sc_SeqView$Id.prototype = $p;
$p.y = (function(idx) {
  return this.b4.y(idx);
});
$p.o = (function() {
  return this.b4.o();
});
/** @constructor */
function $c_sc_IndexedSeqView$Id(underlying) {
  this.b4 = null;
  $ct_sc_SeqView$Id__sc_SeqOps__(this, underlying);
}
$p = $c_sc_IndexedSeqView$Id.prototype = new $h_sc_SeqView$Id();
$p.constructor = $c_sc_IndexedSeqView$Id;
/** @constructor */
function $h_sc_IndexedSeqView$Id() {
}
$h_sc_IndexedSeqView$Id.prototype = $p;
$p.aV = (function() {
  return this.o();
});
$p.af = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(this);
});
$p.bN = (function() {
  return "IndexedSeqView";
});
var $d_sc_IndexedSeqView$Id = new $TypeData().i($c_sc_IndexedSeqView$Id, "scala.collection.IndexedSeqView$Id", ({
  aa: 1,
  ai: 1,
  a7: 1,
  a8: 1,
  t: 1,
  j: 1,
  k: 1,
  x: 1,
  w: 1,
  v: 1,
  a: 1,
  am: 1,
  y: 1,
  ah: 1,
  F: 1,
  a9: 1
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
$p.y = (function(n) {
  return $f_sc_LinearSeqOps__apply__I__O(this, n);
});
$p.bN = (function() {
  return "LinearSeq";
});
$p.bI = (function() {
  return (this === $m_sci_Nil$());
});
$p.o = (function() {
  var these = this;
  var len = 0;
  while ((!these.bI())) {
    len = ((1 + len) | 0);
    these.e3();
  }
  return len;
});
$p.dL = (function() {
  return "List";
});
$p.ev = (function(n) {
  return $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq(this, n, this);
});
$p.K = (function(v1) {
  return $f_sc_LinearSeqOps__apply__I__O(this, (v1 | 0));
});
function $isArrayOf_sci_List(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.I)));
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
$p.cC = (function() {
  return 0;
});
$p.bK = (function() {
  return "Nil";
});
$p.cD = (function(n) {
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
$p.dS = (function() {
  throw new $c_ju_NoSuchElementException("head of empty list");
});
$p.e3 = (function() {
  throw new $c_jl_UnsupportedOperationException("tail of empty list");
});
$p.aV = (function() {
  return 0;
});
$p.af = (function() {
  return $m_sc_Iterator$().bQ;
});
$p.eE = (function() {
  this.dS();
});
$p.fo = (function() {
  this.e3();
});
var $d_sci_Nil$ = new $TypeData().i($c_sci_Nil$, "scala.collection.immutable.Nil$", ({
  as: 1,
  I: 1,
  ao: 1,
  E: 1,
  t: 1,
  j: 1,
  k: 1,
  x: 1,
  w: 1,
  v: 1,
  i: 1,
  C: 1,
  y: 1,
  l: 1,
  H: 1,
  ap: 1,
  au: 1,
  at: 1,
  ag: 1,
  af: 1,
  ar: 1,
  aq: 1,
  aj: 1,
  al: 1,
  ak: 1,
  av: 1,
  a: 1,
  an: 1,
  s: 1
}));
var $n_sci_Nil$;
function $m_sci_Nil$() {
  if ((!$n_sci_Nil$)) {
    $n_sci_Nil$ = new $c_sci_Nil$();
  }
  return $n_sci_Nil$;
}
function $ct_scm_StringBuilder__jl_StringBuilder__($thiz, underlying) {
  $thiz.C = underlying;
  return $thiz;
}
function $ct_scm_StringBuilder__($thiz) {
  $ct_scm_StringBuilder__jl_StringBuilder__($thiz, new $c_jl_StringBuilder());
  return $thiz;
}
/** @constructor */
function $c_scm_StringBuilder() {
  this.C = null;
}
$p = $c_scm_StringBuilder.prototype = new $h_scm_AbstractSeq();
$p.constructor = $c_scm_StringBuilder;
/** @constructor */
function $h_scm_StringBuilder() {
}
$h_scm_StringBuilder.prototype = $p;
$p.af = (function() {
  return new $c_sc_IndexedSeqView$IndexedSeqViewIterator(new $c_sc_IndexedSeqView$Id(this));
});
$p.bN = (function() {
  return "IndexedSeq";
});
$p.o = (function() {
  return this.C.o();
});
$p.aV = (function() {
  return this.C.o();
});
$p.k = (function() {
  return this.C.f;
});
$p.y = (function(i) {
  return $bC(this.C.dK(i));
});
$p.K = (function(v1) {
  var i = (v1 | 0);
  return $bC(this.C.dK(i));
});
var $d_scm_StringBuilder = new $TypeData().i($c_scm_StringBuilder, "scala.collection.mutable.StringBuilder", ({
  aH: 1,
  aw: 1,
  E: 1,
  t: 1,
  j: 1,
  k: 1,
  x: 1,
  w: 1,
  v: 1,
  i: 1,
  C: 1,
  y: 1,
  l: 1,
  H: 1,
  aD: 1,
  r: 1,
  az: 1,
  aG: 1,
  aF: 1,
  ay: 1,
  aA: 1,
  ax: 1,
  aE: 1,
  F: 1,
  u: 1,
  aC: 1,
  aB: 1,
  q: 1,
  a: 1
}));
let $e_sketch = (function(arg) {
  $m_Lsketches_base\uff3ftriangle_BaseTriangle$package$().ei(arg);
});
export { $e_sketch as sketch };
