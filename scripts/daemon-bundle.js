// @bun
// src/main.ts
import { existsSync as existsSync3, writeFileSync as writeFileSync2, mkdirSync as mkdirSync3 } from "fs";
import WebSocket2 from "ws";

// node_modules/@anthropic-ai/claude-agent-sdk/sdk.mjs
import { join as lK } from "path";
import { fileURLToPath as ab } from "url";
import { setMaxListeners as qV } from "events";
import { spawn as WU } from "child_process";
import { createInterface as GU } from "readline";
import { randomUUID as DV } from "crypto";
import { appendFile as MV, mkdir as wV } from "fs/promises";
import { join as p7 } from "path";
import { join as OV } from "path";
import { homedir as NV } from "os";
import * as u from "fs";
import { stat as xq, readdir as yq, readFile as b5, unlink as gq, rmdir as hq, rm as fq, mkdir as uq, rename as mq, open as lq } from "fs/promises";
import { dirname as _5, join as k5 } from "path";
import { cwd as dq } from "process";
import { realpathSync as E5 } from "fs";
import { randomUUID as iq } from "crypto";
import { randomUUID as BU } from "crypto";
import { execFile as wU } from "child_process";
import { promisify as AU } from "util";
var XV = Object.create;
var { getPrototypeOf: YV, defineProperty: CQ, getOwnPropertyNames: $V } = Object;
var JV = Object.prototype.hasOwnProperty;
function WV(Q) {
  return this[Q];
}
var GV;
var HV;
var c7 = (Q, X, Y) => {
  var $ = Q != null && typeof Q === "object";
  if ($) {
    var J = X ? GV ??= new WeakMap : HV ??= new WeakMap, W = J.get(Q);
    if (W)
      return W;
  }
  Y = Q != null ? XV(YV(Q)) : {};
  let G = X || !Q || !Q.__esModule ? CQ(Y, "default", { value: Q, enumerable: true }) : Y;
  for (let H of $V(Q))
    if (!JV.call(G, H))
      CQ(G, H, { get: WV.bind(Q, H), enumerable: true });
  if ($)
    J.set(Q, G);
  return G;
};
var E = (Q, X) => () => (X || Q((X = { exports: {} }).exports, X), X.exports);
var BV = (Q) => Q;
function zV(Q, X) {
  this[Q] = BV.bind(null, X);
}
var _Q = (Q, X) => {
  for (var Y in X)
    CQ(Q, Y, { get: X[Y], enumerable: true, configurable: true, set: zV.bind(X, Y) });
};
var KV = Symbol.dispose || Symbol.for("Symbol.dispose");
var VV = Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose");
var Y0 = (Q, X, Y) => {
  if (X != null) {
    if (typeof X !== "object" && typeof X !== "function")
      throw TypeError('Object expected to be assigned to "using" declaration');
    var $;
    if (Y)
      $ = X[VV];
    if ($ === undefined)
      $ = X[KV];
    if (typeof $ !== "function")
      throw TypeError("Object not disposable");
    Q.push([Y, $, X]);
  } else if (Y)
    Q.push([Y]);
  return X;
};
var $0 = (Q, X, Y) => {
  var $ = typeof SuppressedError === "function" ? SuppressedError : function(G, H, B, z) {
    return z = Error(B), z.name = "SuppressedError", z.error = G, z.suppressed = H, z;
  }, J = (G) => X = Y ? new $(G, X, "An error was suppressed during disposal") : (Y = true, G), W = (G) => {
    while (G = Q.pop())
      try {
        var H = G[1] && G[1].call(G[2]);
        if (G[0])
          return Promise.resolve(H).then(W, (B) => (J(B), W()));
      } catch (B) {
        J(B);
      }
    if (Y)
      throw X;
  };
  return W();
};
var F4 = E((oG) => {
  Object.defineProperty(oG, "__esModule", { value: true });
  oG.regexpCode = oG.getEsmExportName = oG.getProperty = oG.safeStringify = oG.stringify = oG.strConcat = oG.addCodeArg = oG.str = oG._ = oG.nil = oG._Code = oG.Name = oG.IDENTIFIER = oG._CodeOrName = undefined;

  class d8 {
  }
  oG._CodeOrName = d8;
  oG.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i;

  class L9 extends d8 {
    constructor(Q) {
      super();
      if (!oG.IDENTIFIER.test(Q))
        throw Error("CodeGen: name must be a valid identifier");
      this.str = Q;
    }
    toString() {
      return this.str;
    }
    emptyStr() {
      return false;
    }
    get names() {
      return { [this.str]: 1 };
    }
  }
  oG.Name = L9;

  class W1 extends d8 {
    constructor(Q) {
      super();
      this._items = typeof Q === "string" ? [Q] : Q;
    }
    toString() {
      return this.str;
    }
    emptyStr() {
      if (this._items.length > 1)
        return false;
      let Q = this._items[0];
      return Q === "" || Q === '""';
    }
    get str() {
      var Q;
      return (Q = this._str) !== null && Q !== undefined ? Q : this._str = this._items.reduce((X, Y) => `${X}${Y}`, "");
    }
    get names() {
      var Q;
      return (Q = this._names) !== null && Q !== undefined ? Q : this._names = this._items.reduce((X, Y) => {
        if (Y instanceof L9)
          X[Y.str] = (X[Y.str] || 0) + 1;
        return X;
      }, {});
    }
  }
  oG._Code = W1;
  oG.nil = new W1("");
  function iG(Q, ...X) {
    let Y = [Q[0]], $ = 0;
    while ($ < X.length)
      Z$(Y, X[$]), Y.push(Q[++$]);
    return new W1(Y);
  }
  oG._ = iG;
  var P$ = new W1("+");
  function nG(Q, ...X) {
    let Y = [L4(Q[0])], $ = 0;
    while ($ < X.length)
      Y.push(P$), Z$(Y, X[$]), Y.push(P$, L4(Q[++$]));
    return kD(Y), new W1(Y);
  }
  oG.str = nG;
  function Z$(Q, X) {
    if (X instanceof W1)
      Q.push(...X._items);
    else if (X instanceof L9)
      Q.push(X);
    else
      Q.push(xD(X));
  }
  oG.addCodeArg = Z$;
  function kD(Q) {
    let X = 1;
    while (X < Q.length - 1) {
      if (Q[X] === P$) {
        let Y = vD(Q[X - 1], Q[X + 1]);
        if (Y !== undefined) {
          Q.splice(X - 1, 3, Y);
          continue;
        }
        Q[X++] = "+";
      }
      X++;
    }
  }
  function vD(Q, X) {
    if (X === '""')
      return Q;
    if (Q === '""')
      return X;
    if (typeof Q == "string") {
      if (X instanceof L9 || Q[Q.length - 1] !== '"')
        return;
      if (typeof X != "string")
        return `${Q.slice(0, -1)}${X}"`;
      if (X[0] === '"')
        return Q.slice(0, -1) + X.slice(1);
      return;
    }
    if (typeof X == "string" && X[0] === '"' && !(Q instanceof L9))
      return `"${Q}${X.slice(1)}`;
    return;
  }
  function TD(Q, X) {
    return X.emptyStr() ? Q : Q.emptyStr() ? X : nG`${Q}${X}`;
  }
  oG.strConcat = TD;
  function xD(Q) {
    return typeof Q == "number" || typeof Q == "boolean" || Q === null ? Q : L4(Array.isArray(Q) ? Q.join(",") : Q);
  }
  function yD(Q) {
    return new W1(L4(Q));
  }
  oG.stringify = yD;
  function L4(Q) {
    return JSON.stringify(Q).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  }
  oG.safeStringify = L4;
  function gD(Q) {
    return typeof Q == "string" && oG.IDENTIFIER.test(Q) ? new W1(`.${Q}`) : iG`[${Q}]`;
  }
  oG.getProperty = gD;
  function hD(Q) {
    if (typeof Q == "string" && oG.IDENTIFIER.test(Q))
      return new W1(`${Q}`);
    throw Error(`CodeGen: invalid export name: ${Q}, use explicit $id name mapping`);
  }
  oG.getEsmExportName = hD;
  function fD(Q) {
    return new W1(Q.toString());
  }
  oG.regexpCode = fD;
});
var k$ = E((sG) => {
  Object.defineProperty(sG, "__esModule", { value: true });
  sG.ValueScope = sG.ValueScopeName = sG.Scope = sG.varKinds = sG.UsedValueState = undefined;
  var g0 = F4();

  class tG extends Error {
    constructor(Q) {
      super(`CodeGen: "code" for ${Q} not defined`);
      this.value = Q.value;
    }
  }
  var n8;
  (function(Q) {
    Q[Q.Started = 0] = "Started", Q[Q.Completed = 1] = "Completed";
  })(n8 || (sG.UsedValueState = n8 = {}));
  sG.varKinds = { const: new g0.Name("const"), let: new g0.Name("let"), var: new g0.Name("var") };

  class C$ {
    constructor({ prefixes: Q, parent: X } = {}) {
      this._names = {}, this._prefixes = Q, this._parent = X;
    }
    toName(Q) {
      return Q instanceof g0.Name ? Q : this.name(Q);
    }
    name(Q) {
      return new g0.Name(this._newName(Q));
    }
    _newName(Q) {
      let X = this._names[Q] || this._nameGroup(Q);
      return `${Q}${X.index++}`;
    }
    _nameGroup(Q) {
      var X, Y;
      if (((Y = (X = this._parent) === null || X === undefined ? undefined : X._prefixes) === null || Y === undefined ? undefined : Y.has(Q)) || this._prefixes && !this._prefixes.has(Q))
        throw Error(`CodeGen: prefix "${Q}" is not allowed in this scope`);
      return this._names[Q] = { prefix: Q, index: 0 };
    }
  }
  sG.Scope = C$;

  class _$ extends g0.Name {
    constructor(Q, X) {
      super(X);
      this.prefix = Q;
    }
    setValue(Q, { property: X, itemIndex: Y }) {
      this.value = Q, this.scopePath = g0._`.${new g0.Name(X)}[${Y}]`;
    }
  }
  sG.ValueScopeName = _$;
  var sD = g0._`\n`;

  class aG extends C$ {
    constructor(Q) {
      super(Q);
      this._values = {}, this._scope = Q.scope, this.opts = { ...Q, _n: Q.lines ? sD : g0.nil };
    }
    get() {
      return this._scope;
    }
    name(Q) {
      return new _$(Q, this._newName(Q));
    }
    value(Q, X) {
      var Y;
      if (X.ref === undefined)
        throw Error("CodeGen: ref must be passed in value");
      let $ = this.toName(Q), { prefix: J } = $, W = (Y = X.key) !== null && Y !== undefined ? Y : X.ref, G = this._values[J];
      if (G) {
        let z = G.get(W);
        if (z)
          return z;
      } else
        G = this._values[J] = new Map;
      G.set(W, $);
      let H = this._scope[J] || (this._scope[J] = []), B = H.length;
      return H[B] = X.ref, $.setValue(X, { property: J, itemIndex: B }), $;
    }
    getValue(Q, X) {
      let Y = this._values[Q];
      if (!Y)
        return;
      return Y.get(X);
    }
    scopeRefs(Q, X = this._values) {
      return this._reduceValues(X, (Y) => {
        if (Y.scopePath === undefined)
          throw Error(`CodeGen: name "${Y}" has no value`);
        return g0._`${Q}${Y.scopePath}`;
      });
    }
    scopeCode(Q = this._values, X, Y) {
      return this._reduceValues(Q, ($) => {
        if ($.value === undefined)
          throw Error(`CodeGen: name "${$}" has no value`);
        return $.value.code;
      }, X, Y);
    }
    _reduceValues(Q, X, Y = {}, $) {
      let J = g0.nil;
      for (let W in Q) {
        let G = Q[W];
        if (!G)
          continue;
        let H = Y[W] = Y[W] || new Map;
        G.forEach((B) => {
          if (H.has(B))
            return;
          H.set(B, n8.Started);
          let z = X(B);
          if (z) {
            let K = this.opts.es5 ? sG.varKinds.var : sG.varKinds.const;
            J = g0._`${J}${K} ${B} = ${z};${this.opts._n}`;
          } else if (z = $ === null || $ === undefined ? undefined : $(B))
            J = g0._`${J}${z}${this.opts._n}`;
          else
            throw new tG(B);
          H.set(B, n8.Completed);
        });
      }
      return J;
    }
  }
  sG.ValueScope = aG;
});
var c = E((h0) => {
  Object.defineProperty(h0, "__esModule", { value: true });
  h0.or = h0.and = h0.not = h0.CodeGen = h0.operators = h0.varKinds = h0.ValueScopeName = h0.ValueScope = h0.Scope = h0.Name = h0.regexpCode = h0.stringify = h0.getProperty = h0.nil = h0.strConcat = h0.str = h0._ = undefined;
  var r = F4(), G1 = k$(), r1 = F4();
  Object.defineProperty(h0, "_", { enumerable: true, get: function() {
    return r1._;
  } });
  Object.defineProperty(h0, "str", { enumerable: true, get: function() {
    return r1.str;
  } });
  Object.defineProperty(h0, "strConcat", { enumerable: true, get: function() {
    return r1.strConcat;
  } });
  Object.defineProperty(h0, "nil", { enumerable: true, get: function() {
    return r1.nil;
  } });
  Object.defineProperty(h0, "getProperty", { enumerable: true, get: function() {
    return r1.getProperty;
  } });
  Object.defineProperty(h0, "stringify", { enumerable: true, get: function() {
    return r1.stringify;
  } });
  Object.defineProperty(h0, "regexpCode", { enumerable: true, get: function() {
    return r1.regexpCode;
  } });
  Object.defineProperty(h0, "Name", { enumerable: true, get: function() {
    return r1.Name;
  } });
  var e8 = k$();
  Object.defineProperty(h0, "Scope", { enumerable: true, get: function() {
    return e8.Scope;
  } });
  Object.defineProperty(h0, "ValueScope", { enumerable: true, get: function() {
    return e8.ValueScope;
  } });
  Object.defineProperty(h0, "ValueScopeName", { enumerable: true, get: function() {
    return e8.ValueScopeName;
  } });
  Object.defineProperty(h0, "varKinds", { enumerable: true, get: function() {
    return e8.varKinds;
  } });
  h0.operators = { GT: new r._Code(">"), GTE: new r._Code(">="), LT: new r._Code("<"), LTE: new r._Code("<="), EQ: new r._Code("==="), NEQ: new r._Code("!=="), NOT: new r._Code("!"), OR: new r._Code("||"), AND: new r._Code("&&"), ADD: new r._Code("+") };

  class t1 {
    optimizeNodes() {
      return this;
    }
    optimizeNames(Q, X) {
      return this;
    }
  }

  class Q3 extends t1 {
    constructor(Q, X, Y) {
      super();
      this.varKind = Q, this.name = X, this.rhs = Y;
    }
    render({ es5: Q, _n: X }) {
      let Y = Q ? G1.varKinds.var : this.varKind, $ = this.rhs === undefined ? "" : ` = ${this.rhs}`;
      return `${Y} ${this.name}${$};` + X;
    }
    optimizeNames(Q, X) {
      if (!Q[this.name.str])
        return;
      if (this.rhs)
        this.rhs = O9(this.rhs, Q, X);
      return this;
    }
    get names() {
      return this.rhs instanceof r._CodeOrName ? this.rhs.names : {};
    }
  }

  class x$ extends t1 {
    constructor(Q, X, Y) {
      super();
      this.lhs = Q, this.rhs = X, this.sideEffects = Y;
    }
    render({ _n: Q }) {
      return `${this.lhs} = ${this.rhs};` + Q;
    }
    optimizeNames(Q, X) {
      if (this.lhs instanceof r.Name && !Q[this.lhs.str] && !this.sideEffects)
        return;
      return this.rhs = O9(this.rhs, Q, X), this;
    }
    get names() {
      let Q = this.lhs instanceof r.Name ? {} : { ...this.lhs.names };
      return s8(Q, this.rhs);
    }
  }

  class X3 extends x$ {
    constructor(Q, X, Y, $) {
      super(Q, Y, $);
      this.op = X;
    }
    render({ _n: Q }) {
      return `${this.lhs} ${this.op}= ${this.rhs};` + Q;
    }
  }

  class Y3 extends t1 {
    constructor(Q) {
      super();
      this.label = Q, this.names = {};
    }
    render({ _n: Q }) {
      return `${this.label}:` + Q;
    }
  }

  class $3 extends t1 {
    constructor(Q) {
      super();
      this.label = Q, this.names = {};
    }
    render({ _n: Q }) {
      return `break${this.label ? ` ${this.label}` : ""};` + Q;
    }
  }

  class J3 extends t1 {
    constructor(Q) {
      super();
      this.error = Q;
    }
    render({ _n: Q }) {
      return `throw ${this.error};` + Q;
    }
    get names() {
      return this.error.names;
    }
  }

  class W3 extends t1 {
    constructor(Q) {
      super();
      this.code = Q;
    }
    render({ _n: Q }) {
      return `${this.code};` + Q;
    }
    optimizeNodes() {
      return `${this.code}` ? this : undefined;
    }
    optimizeNames(Q, X) {
      return this.code = O9(this.code, Q, X), this;
    }
    get names() {
      return this.code instanceof r._CodeOrName ? this.code.names : {};
    }
  }

  class QQ extends t1 {
    constructor(Q = []) {
      super();
      this.nodes = Q;
    }
    render(Q) {
      return this.nodes.reduce((X, Y) => X + Y.render(Q), "");
    }
    optimizeNodes() {
      let { nodes: Q } = this, X = Q.length;
      while (X--) {
        let Y = Q[X].optimizeNodes();
        if (Array.isArray(Y))
          Q.splice(X, 1, ...Y);
        else if (Y)
          Q[X] = Y;
        else
          Q.splice(X, 1);
      }
      return Q.length > 0 ? this : undefined;
    }
    optimizeNames(Q, X) {
      let { nodes: Y } = this, $ = Y.length;
      while ($--) {
        let J = Y[$];
        if (J.optimizeNames(Q, X))
          continue;
        YM(Q, J.names), Y.splice($, 1);
      }
      return Y.length > 0 ? this : undefined;
    }
    get names() {
      return this.nodes.reduce((Q, X) => j6(Q, X.names), {});
    }
  }

  class a1 extends QQ {
    render(Q) {
      return "{" + Q._n + super.render(Q) + "}" + Q._n;
    }
  }

  class G3 extends QQ {
  }

  class O4 extends a1 {
  }
  O4.kind = "else";

  class E1 extends a1 {
    constructor(Q, X) {
      super(X);
      this.condition = Q;
    }
    render(Q) {
      let X = `if(${this.condition})` + super.render(Q);
      if (this.else)
        X += "else " + this.else.render(Q);
      return X;
    }
    optimizeNodes() {
      super.optimizeNodes();
      let Q = this.condition;
      if (Q === true)
        return this.nodes;
      let X = this.else;
      if (X) {
        let Y = X.optimizeNodes();
        X = this.else = Array.isArray(Y) ? new O4(Y) : Y;
      }
      if (X) {
        if (Q === false)
          return X instanceof E1 ? X : X.nodes;
        if (this.nodes.length)
          return this;
        return new E1(V3(Q), X instanceof E1 ? [X] : X.nodes);
      }
      if (Q === false || !this.nodes.length)
        return;
      return this;
    }
    optimizeNames(Q, X) {
      var Y;
      if (this.else = (Y = this.else) === null || Y === undefined ? undefined : Y.optimizeNames(Q, X), !(super.optimizeNames(Q, X) || this.else))
        return;
      return this.condition = O9(this.condition, Q, X), this;
    }
    get names() {
      let Q = super.names;
      if (s8(Q, this.condition), this.else)
        j6(Q, this.else.names);
      return Q;
    }
  }
  E1.kind = "if";

  class F9 extends a1 {
  }
  F9.kind = "for";

  class H3 extends F9 {
    constructor(Q) {
      super();
      this.iteration = Q;
    }
    render(Q) {
      return `for(${this.iteration})` + super.render(Q);
    }
    optimizeNames(Q, X) {
      if (!super.optimizeNames(Q, X))
        return;
      return this.iteration = O9(this.iteration, Q, X), this;
    }
    get names() {
      return j6(super.names, this.iteration.names);
    }
  }

  class B3 extends F9 {
    constructor(Q, X, Y, $) {
      super();
      this.varKind = Q, this.name = X, this.from = Y, this.to = $;
    }
    render(Q) {
      let X = Q.es5 ? G1.varKinds.var : this.varKind, { name: Y, from: $, to: J } = this;
      return `for(${X} ${Y}=${$}; ${Y}<${J}; ${Y}++)` + super.render(Q);
    }
    get names() {
      let Q = s8(super.names, this.from);
      return s8(Q, this.to);
    }
  }

  class v$ extends F9 {
    constructor(Q, X, Y, $) {
      super();
      this.loop = Q, this.varKind = X, this.name = Y, this.iterable = $;
    }
    render(Q) {
      return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(Q);
    }
    optimizeNames(Q, X) {
      if (!super.optimizeNames(Q, X))
        return;
      return this.iterable = O9(this.iterable, Q, X), this;
    }
    get names() {
      return j6(super.names, this.iterable.names);
    }
  }

  class o8 extends a1 {
    constructor(Q, X, Y) {
      super();
      this.name = Q, this.args = X, this.async = Y;
    }
    render(Q) {
      return `${this.async ? "async " : ""}function ${this.name}(${this.args})` + super.render(Q);
    }
  }
  o8.kind = "func";

  class r8 extends QQ {
    render(Q) {
      return "return " + super.render(Q);
    }
  }
  r8.kind = "return";

  class z3 extends a1 {
    render(Q) {
      let X = "try" + super.render(Q);
      if (this.catch)
        X += this.catch.render(Q);
      if (this.finally)
        X += this.finally.render(Q);
      return X;
    }
    optimizeNodes() {
      var Q, X;
      return super.optimizeNodes(), (Q = this.catch) === null || Q === undefined || Q.optimizeNodes(), (X = this.finally) === null || X === undefined || X.optimizeNodes(), this;
    }
    optimizeNames(Q, X) {
      var Y, $;
      return super.optimizeNames(Q, X), (Y = this.catch) === null || Y === undefined || Y.optimizeNames(Q, X), ($ = this.finally) === null || $ === undefined || $.optimizeNames(Q, X), this;
    }
    get names() {
      let Q = super.names;
      if (this.catch)
        j6(Q, this.catch.names);
      if (this.finally)
        j6(Q, this.finally.names);
      return Q;
    }
  }

  class t8 extends a1 {
    constructor(Q) {
      super();
      this.error = Q;
    }
    render(Q) {
      return `catch(${this.error})` + super.render(Q);
    }
  }
  t8.kind = "catch";

  class a8 extends a1 {
    render(Q) {
      return "finally" + super.render(Q);
    }
  }
  a8.kind = "finally";

  class K3 {
    constructor(Q, X = {}) {
      this._values = {}, this._blockStarts = [], this._constants = {}, this.opts = { ...X, _n: X.lines ? `
` : "" }, this._extScope = Q, this._scope = new G1.Scope({ parent: Q }), this._nodes = [new G3];
    }
    toString() {
      return this._root.render(this.opts);
    }
    name(Q) {
      return this._scope.name(Q);
    }
    scopeName(Q) {
      return this._extScope.name(Q);
    }
    scopeValue(Q, X) {
      let Y = this._extScope.value(Q, X);
      return (this._values[Y.prefix] || (this._values[Y.prefix] = new Set)).add(Y), Y;
    }
    getScopeValue(Q, X) {
      return this._extScope.getValue(Q, X);
    }
    scopeRefs(Q) {
      return this._extScope.scopeRefs(Q, this._values);
    }
    scopeCode() {
      return this._extScope.scopeCode(this._values);
    }
    _def(Q, X, Y, $) {
      let J = this._scope.toName(X);
      if (Y !== undefined && $)
        this._constants[J.str] = Y;
      return this._leafNode(new Q3(Q, J, Y)), J;
    }
    const(Q, X, Y) {
      return this._def(G1.varKinds.const, Q, X, Y);
    }
    let(Q, X, Y) {
      return this._def(G1.varKinds.let, Q, X, Y);
    }
    var(Q, X, Y) {
      return this._def(G1.varKinds.var, Q, X, Y);
    }
    assign(Q, X, Y) {
      return this._leafNode(new x$(Q, X, Y));
    }
    add(Q, X) {
      return this._leafNode(new X3(Q, h0.operators.ADD, X));
    }
    code(Q) {
      if (typeof Q == "function")
        Q();
      else if (Q !== r.nil)
        this._leafNode(new W3(Q));
      return this;
    }
    object(...Q) {
      let X = ["{"];
      for (let [Y, $] of Q) {
        if (X.length > 1)
          X.push(",");
        if (X.push(Y), Y !== $ || this.opts.es5)
          X.push(":"), (0, r.addCodeArg)(X, $);
      }
      return X.push("}"), new r._Code(X);
    }
    if(Q, X, Y) {
      if (this._blockNode(new E1(Q)), X && Y)
        this.code(X).else().code(Y).endIf();
      else if (X)
        this.code(X).endIf();
      else if (Y)
        throw Error('CodeGen: "else" body without "then" body');
      return this;
    }
    elseIf(Q) {
      return this._elseNode(new E1(Q));
    }
    else() {
      return this._elseNode(new O4);
    }
    endIf() {
      return this._endBlockNode(E1, O4);
    }
    _for(Q, X) {
      if (this._blockNode(Q), X)
        this.code(X).endFor();
      return this;
    }
    for(Q, X) {
      return this._for(new H3(Q), X);
    }
    forRange(Q, X, Y, $, J = this.opts.es5 ? G1.varKinds.var : G1.varKinds.let) {
      let W = this._scope.toName(Q);
      return this._for(new B3(J, W, X, Y), () => $(W));
    }
    forOf(Q, X, Y, $ = G1.varKinds.const) {
      let J = this._scope.toName(Q);
      if (this.opts.es5) {
        let W = X instanceof r.Name ? X : this.var("_arr", X);
        return this.forRange("_i", 0, r._`${W}.length`, (G) => {
          this.var(J, r._`${W}[${G}]`), Y(J);
        });
      }
      return this._for(new v$("of", $, J, X), () => Y(J));
    }
    forIn(Q, X, Y, $ = this.opts.es5 ? G1.varKinds.var : G1.varKinds.const) {
      if (this.opts.ownProperties)
        return this.forOf(Q, r._`Object.keys(${X})`, Y);
      let J = this._scope.toName(Q);
      return this._for(new v$("in", $, J, X), () => Y(J));
    }
    endFor() {
      return this._endBlockNode(F9);
    }
    label(Q) {
      return this._leafNode(new Y3(Q));
    }
    break(Q) {
      return this._leafNode(new $3(Q));
    }
    return(Q) {
      let X = new r8;
      if (this._blockNode(X), this.code(Q), X.nodes.length !== 1)
        throw Error('CodeGen: "return" should have one node');
      return this._endBlockNode(r8);
    }
    try(Q, X, Y) {
      if (!X && !Y)
        throw Error('CodeGen: "try" without "catch" and "finally"');
      let $ = new z3;
      if (this._blockNode($), this.code(Q), X) {
        let J = this.name("e");
        this._currNode = $.catch = new t8(J), X(J);
      }
      if (Y)
        this._currNode = $.finally = new a8, this.code(Y);
      return this._endBlockNode(t8, a8);
    }
    throw(Q) {
      return this._leafNode(new J3(Q));
    }
    block(Q, X) {
      if (this._blockStarts.push(this._nodes.length), Q)
        this.code(Q).endBlock(X);
      return this;
    }
    endBlock(Q) {
      let X = this._blockStarts.pop();
      if (X === undefined)
        throw Error("CodeGen: not in self-balancing block");
      let Y = this._nodes.length - X;
      if (Y < 0 || Q !== undefined && Y !== Q)
        throw Error(`CodeGen: wrong number of nodes: ${Y} vs ${Q} expected`);
      return this._nodes.length = X, this;
    }
    func(Q, X = r.nil, Y, $) {
      if (this._blockNode(new o8(Q, X, Y)), $)
        this.code($).endFunc();
      return this;
    }
    endFunc() {
      return this._endBlockNode(o8);
    }
    optimize(Q = 1) {
      while (Q-- > 0)
        this._root.optimizeNodes(), this._root.optimizeNames(this._root.names, this._constants);
    }
    _leafNode(Q) {
      return this._currNode.nodes.push(Q), this;
    }
    _blockNode(Q) {
      this._currNode.nodes.push(Q), this._nodes.push(Q);
    }
    _endBlockNode(Q, X) {
      let Y = this._currNode;
      if (Y instanceof Q || X && Y instanceof X)
        return this._nodes.pop(), this;
      throw Error(`CodeGen: not in block "${X ? `${Q.kind}/${X.kind}` : Q.kind}"`);
    }
    _elseNode(Q) {
      let X = this._currNode;
      if (!(X instanceof E1))
        throw Error('CodeGen: "else" without "if"');
      return this._currNode = X.else = Q, this;
    }
    get _root() {
      return this._nodes[0];
    }
    get _currNode() {
      let Q = this._nodes;
      return Q[Q.length - 1];
    }
    set _currNode(Q) {
      let X = this._nodes;
      X[X.length - 1] = Q;
    }
  }
  h0.CodeGen = K3;
  function j6(Q, X) {
    for (let Y in X)
      Q[Y] = (Q[Y] || 0) + (X[Y] || 0);
    return Q;
  }
  function s8(Q, X) {
    return X instanceof r._CodeOrName ? j6(Q, X.names) : Q;
  }
  function O9(Q, X, Y) {
    if (Q instanceof r.Name)
      return $(Q);
    if (!J(Q))
      return Q;
    return new r._Code(Q._items.reduce((W, G) => {
      if (G instanceof r.Name)
        G = $(G);
      if (G instanceof r._Code)
        W.push(...G._items);
      else
        W.push(G);
      return W;
    }, []));
    function $(W) {
      let G = Y[W.str];
      if (G === undefined || X[W.str] !== 1)
        return W;
      return delete X[W.str], G;
    }
    function J(W) {
      return W instanceof r._Code && W._items.some((G) => G instanceof r.Name && X[G.str] === 1 && Y[G.str] !== undefined);
    }
  }
  function YM(Q, X) {
    for (let Y in X)
      Q[Y] = (Q[Y] || 0) - (X[Y] || 0);
  }
  function V3(Q) {
    return typeof Q == "boolean" || typeof Q == "number" || Q === null ? !Q : r._`!${T$(Q)}`;
  }
  h0.not = V3;
  var $M = q3(h0.operators.AND);
  function JM(...Q) {
    return Q.reduce($M);
  }
  h0.and = JM;
  var WM = q3(h0.operators.OR);
  function GM(...Q) {
    return Q.reduce(WM);
  }
  h0.or = GM;
  function q3(Q) {
    return (X, Y) => X === r.nil ? Y : Y === r.nil ? X : r._`${T$(X)} ${Q} ${T$(Y)}`;
  }
  function T$(Q) {
    return Q instanceof r.Name ? Q : r._`(${Q})`;
  }
});
var a = E((A3) => {
  Object.defineProperty(A3, "__esModule", { value: true });
  A3.checkStrictMode = A3.getErrorPath = A3.Type = A3.useFunc = A3.setEvaluated = A3.evaluatedPropsToName = A3.mergeEvaluated = A3.eachItem = A3.unescapeJsonPointer = A3.escapeJsonPointer = A3.escapeFragment = A3.unescapeFragment = A3.schemaRefOrVal = A3.schemaHasRulesButRef = A3.schemaHasRules = A3.checkUnknownRules = A3.alwaysValidSchema = A3.toHash = undefined;
  var Q0 = c(), KM = F4();
  function VM(Q) {
    let X = {};
    for (let Y of Q)
      X[Y] = true;
    return X;
  }
  A3.toHash = VM;
  function qM(Q, X) {
    if (typeof X == "boolean")
      return X;
    if (Object.keys(X).length === 0)
      return true;
    return O3(Q, X), !N3(X, Q.self.RULES.all);
  }
  A3.alwaysValidSchema = qM;
  function O3(Q, X = Q.schema) {
    let { opts: Y, self: $ } = Q;
    if (!Y.strictSchema)
      return;
    if (typeof X === "boolean")
      return;
    let J = $.RULES.keywords;
    for (let W in X)
      if (!J[W])
        w3(Q, `unknown keyword: "${W}"`);
  }
  A3.checkUnknownRules = O3;
  function N3(Q, X) {
    if (typeof Q == "boolean")
      return !Q;
    for (let Y in Q)
      if (X[Y])
        return true;
    return false;
  }
  A3.schemaHasRules = N3;
  function UM(Q, X) {
    if (typeof Q == "boolean")
      return !Q;
    for (let Y in Q)
      if (Y !== "$ref" && X.all[Y])
        return true;
    return false;
  }
  A3.schemaHasRulesButRef = UM;
  function LM({ topSchemaRef: Q, schemaPath: X }, Y, $, J) {
    if (!J) {
      if (typeof Y == "number" || typeof Y == "boolean")
        return Y;
      if (typeof Y == "string")
        return Q0._`${Y}`;
    }
    return Q0._`${Q}${X}${(0, Q0.getProperty)($)}`;
  }
  A3.schemaRefOrVal = LM;
  function FM(Q) {
    return D3(decodeURIComponent(Q));
  }
  A3.unescapeFragment = FM;
  function OM(Q) {
    return encodeURIComponent(g$(Q));
  }
  A3.escapeFragment = OM;
  function g$(Q) {
    if (typeof Q == "number")
      return `${Q}`;
    return Q.replace(/~/g, "~0").replace(/\//g, "~1");
  }
  A3.escapeJsonPointer = g$;
  function D3(Q) {
    return Q.replace(/~1/g, "/").replace(/~0/g, "~");
  }
  A3.unescapeJsonPointer = D3;
  function NM(Q, X) {
    if (Array.isArray(Q))
      for (let Y of Q)
        X(Y);
    else
      X(Q);
  }
  A3.eachItem = NM;
  function L3({ mergeNames: Q, mergeToName: X, mergeValues: Y, resultToName: $ }) {
    return (J, W, G, H) => {
      let B = G === undefined ? W : G instanceof Q0.Name ? (W instanceof Q0.Name ? Q(J, W, G) : X(J, W, G), G) : W instanceof Q0.Name ? (X(J, G, W), W) : Y(W, G);
      return H === Q0.Name && !(B instanceof Q0.Name) ? $(J, B) : B;
    };
  }
  A3.mergeEvaluated = { props: L3({ mergeNames: (Q, X, Y) => Q.if(Q0._`${Y} !== true && ${X} !== undefined`, () => {
    Q.if(Q0._`${X} === true`, () => Q.assign(Y, true), () => Q.assign(Y, Q0._`${Y} || {}`).code(Q0._`Object.assign(${Y}, ${X})`));
  }), mergeToName: (Q, X, Y) => Q.if(Q0._`${Y} !== true`, () => {
    if (X === true)
      Q.assign(Y, true);
    else
      Q.assign(Y, Q0._`${Y} || {}`), h$(Q, Y, X);
  }), mergeValues: (Q, X) => Q === true ? true : { ...Q, ...X }, resultToName: M3 }), items: L3({ mergeNames: (Q, X, Y) => Q.if(Q0._`${Y} !== true && ${X} !== undefined`, () => Q.assign(Y, Q0._`${X} === true ? true : ${Y} > ${X} ? ${Y} : ${X}`)), mergeToName: (Q, X, Y) => Q.if(Q0._`${Y} !== true`, () => Q.assign(Y, X === true ? true : Q0._`${Y} > ${X} ? ${Y} : ${X}`)), mergeValues: (Q, X) => Q === true ? true : Math.max(Q, X), resultToName: (Q, X) => Q.var("items", X) }) };
  function M3(Q, X) {
    if (X === true)
      return Q.var("props", true);
    let Y = Q.var("props", Q0._`{}`);
    if (X !== undefined)
      h$(Q, Y, X);
    return Y;
  }
  A3.evaluatedPropsToName = M3;
  function h$(Q, X, Y) {
    Object.keys(Y).forEach(($) => Q.assign(Q0._`${X}${(0, Q0.getProperty)($)}`, true));
  }
  A3.setEvaluated = h$;
  var F3 = {};
  function DM(Q, X) {
    return Q.scopeValue("func", { ref: X, code: F3[X.code] || (F3[X.code] = new KM._Code(X.code)) });
  }
  A3.useFunc = DM;
  var y$;
  (function(Q) {
    Q[Q.Num = 0] = "Num", Q[Q.Str = 1] = "Str";
  })(y$ || (A3.Type = y$ = {}));
  function MM(Q, X, Y) {
    if (Q instanceof Q0.Name) {
      let $ = X === y$.Num;
      return Y ? $ ? Q0._`"[" + ${Q} + "]"` : Q0._`"['" + ${Q} + "']"` : $ ? Q0._`"/" + ${Q}` : Q0._`"/" + ${Q}.replace(/~/g, "~0").replace(/\\//g, "~1")`;
    }
    return Y ? (0, Q0.getProperty)(Q).toString() : "/" + g$(Q);
  }
  A3.getErrorPath = MM;
  function w3(Q, X, Y = Q.opts.strictSchema) {
    if (!Y)
      return;
    if (X = `strict mode: ${X}`, Y === true)
      throw Error(X);
    Q.self.logger.warn(X);
  }
  A3.checkStrictMode = w3;
});
var P1 = E((R3) => {
  Object.defineProperty(R3, "__esModule", { value: true });
  var Z0 = c(), gM = { data: new Z0.Name("data"), valCxt: new Z0.Name("valCxt"), instancePath: new Z0.Name("instancePath"), parentData: new Z0.Name("parentData"), parentDataProperty: new Z0.Name("parentDataProperty"), rootData: new Z0.Name("rootData"), dynamicAnchors: new Z0.Name("dynamicAnchors"), vErrors: new Z0.Name("vErrors"), errors: new Z0.Name("errors"), this: new Z0.Name("this"), self: new Z0.Name("self"), scope: new Z0.Name("scope"), json: new Z0.Name("json"), jsonPos: new Z0.Name("jsonPos"), jsonLen: new Z0.Name("jsonLen"), jsonPart: new Z0.Name("jsonPart") };
  R3.default = gM;
});
var N4 = E((P3) => {
  Object.defineProperty(P3, "__esModule", { value: true });
  P3.extendErrors = P3.resetErrorsCount = P3.reportExtraError = P3.reportError = P3.keyword$DataError = P3.keywordError = undefined;
  var t = c(), YQ = a(), v0 = P1();
  P3.keywordError = { message: ({ keyword: Q }) => t.str`must pass "${Q}" keyword validation` };
  P3.keyword$DataError = { message: ({ keyword: Q, schemaType: X }) => X ? t.str`"${Q}" keyword must be ${X} ($data)` : t.str`"${Q}" keyword is invalid ($data)` };
  function fM(Q, X = P3.keywordError, Y, $) {
    let { it: J } = Q, { gen: W, compositeRule: G, allErrors: H } = J, B = E3(Q, X, Y);
    if ($ !== null && $ !== undefined ? $ : G || H)
      I3(W, B);
    else
      b3(J, t._`[${B}]`);
  }
  P3.reportError = fM;
  function uM(Q, X = P3.keywordError, Y) {
    let { it: $ } = Q, { gen: J, compositeRule: W, allErrors: G } = $, H = E3(Q, X, Y);
    if (I3(J, H), !(W || G))
      b3($, v0.default.vErrors);
  }
  P3.reportExtraError = uM;
  function mM(Q, X) {
    Q.assign(v0.default.errors, X), Q.if(t._`${v0.default.vErrors} !== null`, () => Q.if(X, () => Q.assign(t._`${v0.default.vErrors}.length`, X), () => Q.assign(v0.default.vErrors, null)));
  }
  P3.resetErrorsCount = mM;
  function lM({ gen: Q, keyword: X, schemaValue: Y, data: $, errsCount: J, it: W }) {
    if (J === undefined)
      throw Error("ajv implementation error");
    let G = Q.name("err");
    Q.forRange("i", J, v0.default.errors, (H) => {
      if (Q.const(G, t._`${v0.default.vErrors}[${H}]`), Q.if(t._`${G}.instancePath === undefined`, () => Q.assign(t._`${G}.instancePath`, (0, t.strConcat)(v0.default.instancePath, W.errorPath))), Q.assign(t._`${G}.schemaPath`, t.str`${W.errSchemaPath}/${X}`), W.opts.verbose)
        Q.assign(t._`${G}.schema`, Y), Q.assign(t._`${G}.data`, $);
    });
  }
  P3.extendErrors = lM;
  function I3(Q, X) {
    let Y = Q.const("err", X);
    Q.if(t._`${v0.default.vErrors} === null`, () => Q.assign(v0.default.vErrors, t._`[${Y}]`), t._`${v0.default.vErrors}.push(${Y})`), Q.code(t._`${v0.default.errors}++`);
  }
  function b3(Q, X) {
    let { gen: Y, validateName: $, schemaEnv: J } = Q;
    if (J.$async)
      Y.throw(t._`new ${Q.ValidationError}(${X})`);
    else
      Y.assign(t._`${$}.errors`, X), Y.return(false);
  }
  var R6 = { keyword: new t.Name("keyword"), schemaPath: new t.Name("schemaPath"), params: new t.Name("params"), propertyName: new t.Name("propertyName"), message: new t.Name("message"), schema: new t.Name("schema"), parentSchema: new t.Name("parentSchema") };
  function E3(Q, X, Y) {
    let { createErrors: $ } = Q.it;
    if ($ === false)
      return t._`{}`;
    return cM(Q, X, Y);
  }
  function cM(Q, X, Y = {}) {
    let { gen: $, it: J } = Q, W = [pM(J, Y), dM(Q, Y)];
    return iM(Q, X, W), $.object(...W);
  }
  function pM({ errorPath: Q }, { instancePath: X }) {
    let Y = X ? t.str`${Q}${(0, YQ.getErrorPath)(X, YQ.Type.Str)}` : Q;
    return [v0.default.instancePath, (0, t.strConcat)(v0.default.instancePath, Y)];
  }
  function dM({ keyword: Q, it: { errSchemaPath: X } }, { schemaPath: Y, parentSchema: $ }) {
    let J = $ ? X : t.str`${X}/${Q}`;
    if (Y)
      J = t.str`${J}${(0, YQ.getErrorPath)(Y, YQ.Type.Str)}`;
    return [R6.schemaPath, J];
  }
  function iM(Q, { params: X, message: Y }, $) {
    let { keyword: J, data: W, schemaValue: G, it: H } = Q, { opts: B, propertyName: z, topSchemaRef: K, schemaPath: q } = H;
    if ($.push([R6.keyword, J], [R6.params, typeof X == "function" ? X(Q) : X || t._`{}`]), B.messages)
      $.push([R6.message, typeof Y == "function" ? Y(Q) : Y]);
    if (B.verbose)
      $.push([R6.schema, G], [R6.parentSchema, t._`${K}${q}`], [v0.default.data, W]);
    if (z)
      $.push([R6.propertyName, z]);
  }
});
var k3 = E((C3) => {
  Object.defineProperty(C3, "__esModule", { value: true });
  C3.boolOrEmptySchema = C3.topBoolOrEmptySchema = undefined;
  var aM = N4(), sM = c(), eM = P1(), Qw = { message: "boolean schema is false" };
  function Xw(Q) {
    let { gen: X, schema: Y, validateName: $ } = Q;
    if (Y === false)
      S3(Q, false);
    else if (typeof Y == "object" && Y.$async === true)
      X.return(eM.default.data);
    else
      X.assign(sM._`${$}.errors`, null), X.return(true);
  }
  C3.topBoolOrEmptySchema = Xw;
  function Yw(Q, X) {
    let { gen: Y, schema: $ } = Q;
    if ($ === false)
      Y.var(X, false), S3(Q);
    else
      Y.var(X, true);
  }
  C3.boolOrEmptySchema = Yw;
  function S3(Q, X) {
    let { gen: Y, data: $ } = Q, J = { gen: Y, keyword: "false schema", data: $, schema: false, schemaCode: false, schemaValue: false, params: {}, it: Q };
    (0, aM.reportError)(J, Qw, undefined, X);
  }
});
var u$ = E((v3) => {
  Object.defineProperty(v3, "__esModule", { value: true });
  v3.getRules = v3.isJSONType = undefined;
  var Jw = ["string", "number", "integer", "boolean", "null", "object", "array"], Ww = new Set(Jw);
  function Gw(Q) {
    return typeof Q == "string" && Ww.has(Q);
  }
  v3.isJSONType = Gw;
  function Hw() {
    let Q = { number: { type: "number", rules: [] }, string: { type: "string", rules: [] }, array: { type: "array", rules: [] }, object: { type: "object", rules: [] } };
    return { types: { ...Q, integer: true, boolean: true, null: true }, rules: [{ rules: [] }, Q.number, Q.string, Q.array, Q.object], post: { rules: [] }, all: {}, keywords: {} };
  }
  v3.getRules = Hw;
});
var m$ = E((g3) => {
  Object.defineProperty(g3, "__esModule", { value: true });
  g3.shouldUseRule = g3.shouldUseGroup = g3.schemaHasRulesForType = undefined;
  function zw({ schema: Q, self: X }, Y) {
    let $ = X.RULES.types[Y];
    return $ && $ !== true && x3(Q, $);
  }
  g3.schemaHasRulesForType = zw;
  function x3(Q, X) {
    return X.rules.some((Y) => y3(Q, Y));
  }
  g3.shouldUseGroup = x3;
  function y3(Q, X) {
    var Y;
    return Q[X.keyword] !== undefined || ((Y = X.definition.implements) === null || Y === undefined ? undefined : Y.some(($) => Q[$] !== undefined));
  }
  g3.shouldUseRule = y3;
});
var D4 = E((l3) => {
  Object.defineProperty(l3, "__esModule", { value: true });
  l3.reportTypeError = l3.checkDataTypes = l3.checkDataType = l3.coerceAndCheckDataType = l3.getJSONTypes = l3.getSchemaTypes = l3.DataType = undefined;
  var qw = u$(), Uw = m$(), Lw = N4(), l = c(), f3 = a(), N9;
  (function(Q) {
    Q[Q.Correct = 0] = "Correct", Q[Q.Wrong = 1] = "Wrong";
  })(N9 || (l3.DataType = N9 = {}));
  function Fw(Q) {
    let X = u3(Q.type);
    if (X.includes("null")) {
      if (Q.nullable === false)
        throw Error("type: null contradicts nullable: false");
    } else {
      if (!X.length && Q.nullable !== undefined)
        throw Error('"nullable" cannot be used without "type"');
      if (Q.nullable === true)
        X.push("null");
    }
    return X;
  }
  l3.getSchemaTypes = Fw;
  function u3(Q) {
    let X = Array.isArray(Q) ? Q : Q ? [Q] : [];
    if (X.every(qw.isJSONType))
      return X;
    throw Error("type must be JSONType or JSONType[]: " + X.join(","));
  }
  l3.getJSONTypes = u3;
  function Ow(Q, X) {
    let { gen: Y, data: $, opts: J } = Q, W = Nw(X, J.coerceTypes), G = X.length > 0 && !(W.length === 0 && X.length === 1 && (0, Uw.schemaHasRulesForType)(Q, X[0]));
    if (G) {
      let H = c$(X, $, J.strictNumbers, N9.Wrong);
      Y.if(H, () => {
        if (W.length)
          Dw(Q, X, W);
        else
          p$(Q);
      });
    }
    return G;
  }
  l3.coerceAndCheckDataType = Ow;
  var m3 = new Set(["string", "number", "integer", "boolean", "null"]);
  function Nw(Q, X) {
    return X ? Q.filter((Y) => m3.has(Y) || X === "array" && Y === "array") : [];
  }
  function Dw(Q, X, Y) {
    let { gen: $, data: J, opts: W } = Q, G = $.let("dataType", l._`typeof ${J}`), H = $.let("coerced", l._`undefined`);
    if (W.coerceTypes === "array")
      $.if(l._`${G} == 'object' && Array.isArray(${J}) && ${J}.length == 1`, () => $.assign(J, l._`${J}[0]`).assign(G, l._`typeof ${J}`).if(c$(X, J, W.strictNumbers), () => $.assign(H, J)));
    $.if(l._`${H} !== undefined`);
    for (let z of Y)
      if (m3.has(z) || z === "array" && W.coerceTypes === "array")
        B(z);
    $.else(), p$(Q), $.endIf(), $.if(l._`${H} !== undefined`, () => {
      $.assign(J, H), Mw(Q, H);
    });
    function B(z) {
      switch (z) {
        case "string":
          $.elseIf(l._`${G} == "number" || ${G} == "boolean"`).assign(H, l._`"" + ${J}`).elseIf(l._`${J} === null`).assign(H, l._`""`);
          return;
        case "number":
          $.elseIf(l._`${G} == "boolean" || ${J} === null
              || (${G} == "string" && ${J} && ${J} == +${J})`).assign(H, l._`+${J}`);
          return;
        case "integer":
          $.elseIf(l._`${G} === "boolean" || ${J} === null
              || (${G} === "string" && ${J} && ${J} == +${J} && !(${J} % 1))`).assign(H, l._`+${J}`);
          return;
        case "boolean":
          $.elseIf(l._`${J} === "false" || ${J} === 0 || ${J} === null`).assign(H, false).elseIf(l._`${J} === "true" || ${J} === 1`).assign(H, true);
          return;
        case "null":
          $.elseIf(l._`${J} === "" || ${J} === 0 || ${J} === false`), $.assign(H, null);
          return;
        case "array":
          $.elseIf(l._`${G} === "string" || ${G} === "number"
              || ${G} === "boolean" || ${J} === null`).assign(H, l._`[${J}]`);
      }
    }
  }
  function Mw({ gen: Q, parentData: X, parentDataProperty: Y }, $) {
    Q.if(l._`${X} !== undefined`, () => Q.assign(l._`${X}[${Y}]`, $));
  }
  function l$(Q, X, Y, $ = N9.Correct) {
    let J = $ === N9.Correct ? l.operators.EQ : l.operators.NEQ, W;
    switch (Q) {
      case "null":
        return l._`${X} ${J} null`;
      case "array":
        W = l._`Array.isArray(${X})`;
        break;
      case "object":
        W = l._`${X} && typeof ${X} == "object" && !Array.isArray(${X})`;
        break;
      case "integer":
        W = G(l._`!(${X} % 1) && !isNaN(${X})`);
        break;
      case "number":
        W = G();
        break;
      default:
        return l._`typeof ${X} ${J} ${Q}`;
    }
    return $ === N9.Correct ? W : (0, l.not)(W);
    function G(H = l.nil) {
      return (0, l.and)(l._`typeof ${X} == "number"`, H, Y ? l._`isFinite(${X})` : l.nil);
    }
  }
  l3.checkDataType = l$;
  function c$(Q, X, Y, $) {
    if (Q.length === 1)
      return l$(Q[0], X, Y, $);
    let J, W = (0, f3.toHash)(Q);
    if (W.array && W.object) {
      let G = l._`typeof ${X} != "object"`;
      J = W.null ? G : l._`!${X} || ${G}`, delete W.null, delete W.array, delete W.object;
    } else
      J = l.nil;
    if (W.number)
      delete W.integer;
    for (let G in W)
      J = (0, l.and)(J, l$(G, X, Y, $));
    return J;
  }
  l3.checkDataTypes = c$;
  var ww = { message: ({ schema: Q }) => `must be ${Q}`, params: ({ schema: Q, schemaValue: X }) => typeof Q == "string" ? l._`{type: ${Q}}` : l._`{type: ${X}}` };
  function p$(Q) {
    let X = Aw(Q);
    (0, Lw.reportError)(X, ww);
  }
  l3.reportTypeError = p$;
  function Aw(Q) {
    let { gen: X, data: Y, schema: $ } = Q, J = (0, f3.schemaRefOrVal)(Q, $, "type");
    return { gen: X, keyword: "type", data: Y, schema: $.type, schemaCode: J, schemaValue: J, parentSchema: $, params: {}, it: Q };
  }
});
var n3 = E((d3) => {
  Object.defineProperty(d3, "__esModule", { value: true });
  d3.assignDefaults = undefined;
  var D9 = c(), Zw = a();
  function Sw(Q, X) {
    let { properties: Y, items: $ } = Q.schema;
    if (X === "object" && Y)
      for (let J in Y)
        p3(Q, J, Y[J].default);
    else if (X === "array" && Array.isArray($))
      $.forEach((J, W) => p3(Q, W, J.default));
  }
  d3.assignDefaults = Sw;
  function p3(Q, X, Y) {
    let { gen: $, compositeRule: J, data: W, opts: G } = Q;
    if (Y === undefined)
      return;
    let H = D9._`${W}${(0, D9.getProperty)(X)}`;
    if (J) {
      (0, Zw.checkStrictMode)(Q, `default is ignored for: ${H}`);
      return;
    }
    let B = D9._`${H} === undefined`;
    if (G.useDefaults === "empty")
      B = D9._`${B} || ${H} === null || ${H} === ""`;
    $.if(B, D9._`${H} = ${(0, D9.stringify)(Y)}`);
  }
});
var t0 = E((t3) => {
  Object.defineProperty(t3, "__esModule", { value: true });
  t3.validateUnion = t3.validateArray = t3.usePattern = t3.callValidateCode = t3.schemaProperties = t3.allSchemaProperties = t3.noPropertyInData = t3.propertyInData = t3.isOwnProperty = t3.hasPropFunc = t3.reportMissingProp = t3.checkMissingProp = t3.checkReportMissingProp = undefined;
  var H0 = c(), d$ = a(), s1 = P1(), Cw = a();
  function _w(Q, X) {
    let { gen: Y, data: $, it: J } = Q;
    Y.if(n$(Y, $, X, J.opts.ownProperties), () => {
      Q.setParams({ missingProperty: H0._`${X}` }, true), Q.error();
    });
  }
  t3.checkReportMissingProp = _w;
  function kw({ gen: Q, data: X, it: { opts: Y } }, $, J) {
    return (0, H0.or)(...$.map((W) => (0, H0.and)(n$(Q, X, W, Y.ownProperties), H0._`${J} = ${W}`)));
  }
  t3.checkMissingProp = kw;
  function vw(Q, X) {
    Q.setParams({ missingProperty: X }, true), Q.error();
  }
  t3.reportMissingProp = vw;
  function o3(Q) {
    return Q.scopeValue("func", { ref: Object.prototype.hasOwnProperty, code: H0._`Object.prototype.hasOwnProperty` });
  }
  t3.hasPropFunc = o3;
  function i$(Q, X, Y) {
    return H0._`${o3(Q)}.call(${X}, ${Y})`;
  }
  t3.isOwnProperty = i$;
  function Tw(Q, X, Y, $) {
    let J = H0._`${X}${(0, H0.getProperty)(Y)} !== undefined`;
    return $ ? H0._`${J} && ${i$(Q, X, Y)}` : J;
  }
  t3.propertyInData = Tw;
  function n$(Q, X, Y, $) {
    let J = H0._`${X}${(0, H0.getProperty)(Y)} === undefined`;
    return $ ? (0, H0.or)(J, (0, H0.not)(i$(Q, X, Y))) : J;
  }
  t3.noPropertyInData = n$;
  function r3(Q) {
    return Q ? Object.keys(Q).filter((X) => X !== "__proto__") : [];
  }
  t3.allSchemaProperties = r3;
  function xw(Q, X) {
    return r3(X).filter((Y) => !(0, d$.alwaysValidSchema)(Q, X[Y]));
  }
  t3.schemaProperties = xw;
  function yw({ schemaCode: Q, data: X, it: { gen: Y, topSchemaRef: $, schemaPath: J, errorPath: W }, it: G }, H, B, z) {
    let K = z ? H0._`${Q}, ${X}, ${$}${J}` : X, q = [[s1.default.instancePath, (0, H0.strConcat)(s1.default.instancePath, W)], [s1.default.parentData, G.parentData], [s1.default.parentDataProperty, G.parentDataProperty], [s1.default.rootData, s1.default.rootData]];
    if (G.opts.dynamicRef)
      q.push([s1.default.dynamicAnchors, s1.default.dynamicAnchors]);
    let U = H0._`${K}, ${Y.object(...q)}`;
    return B !== H0.nil ? H0._`${H}.call(${B}, ${U})` : H0._`${H}(${U})`;
  }
  t3.callValidateCode = yw;
  var gw = H0._`new RegExp`;
  function hw({ gen: Q, it: { opts: X } }, Y) {
    let $ = X.unicodeRegExp ? "u" : "", { regExp: J } = X.code, W = J(Y, $);
    return Q.scopeValue("pattern", { key: W.toString(), ref: W, code: H0._`${J.code === "new RegExp" ? gw : (0, Cw.useFunc)(Q, J)}(${Y}, ${$})` });
  }
  t3.usePattern = hw;
  function fw(Q) {
    let { gen: X, data: Y, keyword: $, it: J } = Q, W = X.name("valid");
    if (J.allErrors) {
      let H = X.let("valid", true);
      return G(() => X.assign(H, false)), H;
    }
    return X.var(W, true), G(() => X.break()), W;
    function G(H) {
      let B = X.const("len", H0._`${Y}.length`);
      X.forRange("i", 0, B, (z) => {
        Q.subschema({ keyword: $, dataProp: z, dataPropType: d$.Type.Num }, W), X.if((0, H0.not)(W), H);
      });
    }
  }
  t3.validateArray = fw;
  function uw(Q) {
    let { gen: X, schema: Y, keyword: $, it: J } = Q;
    if (!Array.isArray(Y))
      throw Error("ajv implementation error");
    if (Y.some((B) => (0, d$.alwaysValidSchema)(J, B)) && !J.opts.unevaluated)
      return;
    let G = X.let("valid", false), H = X.name("_valid");
    X.block(() => Y.forEach((B, z) => {
      let K = Q.subschema({ keyword: $, schemaProp: z, compositeRule: true }, H);
      if (X.assign(G, H0._`${G} || ${H}`), !Q.mergeValidEvaluated(K, H))
        X.if((0, H0.not)(G));
    })), Q.result(G, () => Q.reset(), () => Q.error(true));
  }
  t3.validateUnion = uw;
});
var YH = E((QH) => {
  Object.defineProperty(QH, "__esModule", { value: true });
  QH.validateKeywordUsage = QH.validSchemaType = QH.funcKeywordCode = QH.macroKeywordCode = undefined;
  var T0 = c(), I6 = P1(), ew = t0(), QA = N4();
  function XA(Q, X) {
    let { gen: Y, keyword: $, schema: J, parentSchema: W, it: G } = Q, H = X.macro.call(G.self, J, W, G), B = e3(Y, $, H);
    if (G.opts.validateSchema !== false)
      G.self.validateSchema(H, true);
    let z = Y.name("valid");
    Q.subschema({ schema: H, schemaPath: T0.nil, errSchemaPath: `${G.errSchemaPath}/${$}`, topSchemaRef: B, compositeRule: true }, z), Q.pass(z, () => Q.error(true));
  }
  QH.macroKeywordCode = XA;
  function YA(Q, X) {
    var Y;
    let { gen: $, keyword: J, schema: W, parentSchema: G, $data: H, it: B } = Q;
    JA(B, X);
    let z = !H && X.compile ? X.compile.call(B.self, W, G, B) : X.validate, K = e3($, J, z), q = $.let("valid");
    Q.block$data(q, U), Q.ok((Y = X.valid) !== null && Y !== undefined ? Y : q);
    function U() {
      if (X.errors === false) {
        if (F(), X.modifying)
          s3(Q);
        M(() => Q.error());
      } else {
        let N = X.async ? V() : L();
        if (X.modifying)
          s3(Q);
        M(() => $A(Q, N));
      }
    }
    function V() {
      let N = $.let("ruleErrs", null);
      return $.try(() => F(T0._`await `), (j) => $.assign(q, false).if(T0._`${j} instanceof ${B.ValidationError}`, () => $.assign(N, T0._`${j}.errors`), () => $.throw(j))), N;
    }
    function L() {
      let N = T0._`${K}.errors`;
      return $.assign(N, null), F(T0.nil), N;
    }
    function F(N = X.async ? T0._`await ` : T0.nil) {
      let j = B.opts.passContext ? I6.default.this : I6.default.self, R = !(("compile" in X) && !H || X.schema === false);
      $.assign(q, T0._`${N}${(0, ew.callValidateCode)(Q, K, j, R)}`, X.modifying);
    }
    function M(N) {
      var j;
      $.if((0, T0.not)((j = X.valid) !== null && j !== undefined ? j : q), N);
    }
  }
  QH.funcKeywordCode = YA;
  function s3(Q) {
    let { gen: X, data: Y, it: $ } = Q;
    X.if($.parentData, () => X.assign(Y, T0._`${$.parentData}[${$.parentDataProperty}]`));
  }
  function $A(Q, X) {
    let { gen: Y } = Q;
    Y.if(T0._`Array.isArray(${X})`, () => {
      Y.assign(I6.default.vErrors, T0._`${I6.default.vErrors} === null ? ${X} : ${I6.default.vErrors}.concat(${X})`).assign(I6.default.errors, T0._`${I6.default.vErrors}.length`), (0, QA.extendErrors)(Q);
    }, () => Q.error());
  }
  function JA({ schemaEnv: Q }, X) {
    if (X.async && !Q.$async)
      throw Error("async keyword in sync schema");
  }
  function e3(Q, X, Y) {
    if (Y === undefined)
      throw Error(`keyword "${X}" failed to compile`);
    return Q.scopeValue("keyword", typeof Y == "function" ? { ref: Y } : { ref: Y, code: (0, T0.stringify)(Y) });
  }
  function WA(Q, X, Y = false) {
    return !X.length || X.some(($) => $ === "array" ? Array.isArray(Q) : $ === "object" ? Q && typeof Q == "object" && !Array.isArray(Q) : typeof Q == $ || Y && typeof Q > "u");
  }
  QH.validSchemaType = WA;
  function GA({ schema: Q, opts: X, self: Y, errSchemaPath: $ }, J, W) {
    if (Array.isArray(J.keyword) ? !J.keyword.includes(W) : J.keyword !== W)
      throw Error("ajv implementation error");
    let G = J.dependencies;
    if (G === null || G === undefined ? undefined : G.some((H) => !Object.prototype.hasOwnProperty.call(Q, H)))
      throw Error(`parent schema must have dependencies of ${W}: ${G.join(",")}`);
    if (J.validateSchema) {
      if (!J.validateSchema(Q[W])) {
        let B = `keyword "${W}" value is invalid at path "${$}": ` + Y.errorsText(J.validateSchema.errors);
        if (X.validateSchema === "log")
          Y.logger.error(B);
        else
          throw Error(B);
      }
    }
  }
  QH.validateKeywordUsage = GA;
});
var GH = E((JH) => {
  Object.defineProperty(JH, "__esModule", { value: true });
  JH.extendSubschemaMode = JH.extendSubschemaData = JH.getSubschema = undefined;
  var O1 = c(), $H = a();
  function KA(Q, { keyword: X, schemaProp: Y, schema: $, schemaPath: J, errSchemaPath: W, topSchemaRef: G }) {
    if (X !== undefined && $ !== undefined)
      throw Error('both "keyword" and "schema" passed, only one allowed');
    if (X !== undefined) {
      let H = Q.schema[X];
      return Y === undefined ? { schema: H, schemaPath: O1._`${Q.schemaPath}${(0, O1.getProperty)(X)}`, errSchemaPath: `${Q.errSchemaPath}/${X}` } : { schema: H[Y], schemaPath: O1._`${Q.schemaPath}${(0, O1.getProperty)(X)}${(0, O1.getProperty)(Y)}`, errSchemaPath: `${Q.errSchemaPath}/${X}/${(0, $H.escapeFragment)(Y)}` };
    }
    if ($ !== undefined) {
      if (J === undefined || W === undefined || G === undefined)
        throw Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');
      return { schema: $, schemaPath: J, topSchemaRef: G, errSchemaPath: W };
    }
    throw Error('either "keyword" or "schema" must be passed');
  }
  JH.getSubschema = KA;
  function VA(Q, X, { dataProp: Y, dataPropType: $, data: J, dataTypes: W, propertyName: G }) {
    if (J !== undefined && Y !== undefined)
      throw Error('both "data" and "dataProp" passed, only one allowed');
    let { gen: H } = X;
    if (Y !== undefined) {
      let { errorPath: z, dataPathArr: K, opts: q } = X, U = H.let("data", O1._`${X.data}${(0, O1.getProperty)(Y)}`, true);
      B(U), Q.errorPath = O1.str`${z}${(0, $H.getErrorPath)(Y, $, q.jsPropertySyntax)}`, Q.parentDataProperty = O1._`${Y}`, Q.dataPathArr = [...K, Q.parentDataProperty];
    }
    if (J !== undefined) {
      let z = J instanceof O1.Name ? J : H.let("data", J, true);
      if (B(z), G !== undefined)
        Q.propertyName = G;
    }
    if (W)
      Q.dataTypes = W;
    function B(z) {
      Q.data = z, Q.dataLevel = X.dataLevel + 1, Q.dataTypes = [], X.definedProperties = new Set, Q.parentData = X.data, Q.dataNames = [...X.dataNames, z];
    }
  }
  JH.extendSubschemaData = VA;
  function qA(Q, { jtdDiscriminator: X, jtdMetadata: Y, compositeRule: $, createErrors: J, allErrors: W }) {
    if ($ !== undefined)
      Q.compositeRule = $;
    if (J !== undefined)
      Q.createErrors = J;
    if (W !== undefined)
      Q.allErrors = W;
    Q.jtdDiscriminator = X, Q.jtdMetadata = Y;
  }
  JH.extendSubschemaMode = qA;
});
var o$ = E((Qx, HH) => {
  HH.exports = function Q(X, Y) {
    if (X === Y)
      return true;
    if (X && Y && typeof X == "object" && typeof Y == "object") {
      if (X.constructor !== Y.constructor)
        return false;
      var $, J, W;
      if (Array.isArray(X)) {
        if ($ = X.length, $ != Y.length)
          return false;
        for (J = $;J-- !== 0; )
          if (!Q(X[J], Y[J]))
            return false;
        return true;
      }
      if (X.constructor === RegExp)
        return X.source === Y.source && X.flags === Y.flags;
      if (X.valueOf !== Object.prototype.valueOf)
        return X.valueOf() === Y.valueOf();
      if (X.toString !== Object.prototype.toString)
        return X.toString() === Y.toString();
      if (W = Object.keys(X), $ = W.length, $ !== Object.keys(Y).length)
        return false;
      for (J = $;J-- !== 0; )
        if (!Object.prototype.hasOwnProperty.call(Y, W[J]))
          return false;
      for (J = $;J-- !== 0; ) {
        var G = W[J];
        if (!Q(X[G], Y[G]))
          return false;
      }
      return true;
    }
    return X !== X && Y !== Y;
  };
});
var zH = E((Xx, BH) => {
  var e1 = BH.exports = function(Q, X, Y) {
    if (typeof X == "function")
      Y = X, X = {};
    Y = X.cb || Y;
    var $ = typeof Y == "function" ? Y : Y.pre || function() {}, J = Y.post || function() {};
    $Q(X, $, J, Q, "", Q);
  };
  e1.keywords = { additionalItems: true, items: true, contains: true, additionalProperties: true, propertyNames: true, not: true, if: true, then: true, else: true };
  e1.arrayKeywords = { items: true, allOf: true, anyOf: true, oneOf: true };
  e1.propsKeywords = { $defs: true, definitions: true, properties: true, patternProperties: true, dependencies: true };
  e1.skipKeywords = { default: true, enum: true, const: true, required: true, maximum: true, minimum: true, exclusiveMaximum: true, exclusiveMinimum: true, multipleOf: true, maxLength: true, minLength: true, pattern: true, format: true, maxItems: true, minItems: true, uniqueItems: true, maxProperties: true, minProperties: true };
  function $Q(Q, X, Y, $, J, W, G, H, B, z) {
    if ($ && typeof $ == "object" && !Array.isArray($)) {
      X($, J, W, G, H, B, z);
      for (var K in $) {
        var q = $[K];
        if (Array.isArray(q)) {
          if (K in e1.arrayKeywords)
            for (var U = 0;U < q.length; U++)
              $Q(Q, X, Y, q[U], J + "/" + K + "/" + U, W, J, K, $, U);
        } else if (K in e1.propsKeywords) {
          if (q && typeof q == "object")
            for (var V in q)
              $Q(Q, X, Y, q[V], J + "/" + K + "/" + FA(V), W, J, K, $, V);
        } else if (K in e1.keywords || Q.allKeys && !(K in e1.skipKeywords))
          $Q(Q, X, Y, q, J + "/" + K, W, J, K, $);
      }
      Y($, J, W, G, H, B, z);
    }
  }
  function FA(Q) {
    return Q.replace(/~/g, "~0").replace(/\//g, "~1");
  }
});
var M4 = E((UH) => {
  Object.defineProperty(UH, "__esModule", { value: true });
  UH.getSchemaRefs = UH.resolveUrl = UH.normalizeId = UH._getFullPath = UH.getFullPath = UH.inlineRef = undefined;
  var OA = a(), NA = o$(), DA = zH(), MA = new Set(["type", "format", "pattern", "maxLength", "minLength", "maxProperties", "minProperties", "maxItems", "minItems", "maximum", "minimum", "uniqueItems", "multipleOf", "required", "enum", "const"]);
  function wA(Q, X = true) {
    if (typeof Q == "boolean")
      return true;
    if (X === true)
      return !r$(Q);
    if (!X)
      return false;
    return KH(Q) <= X;
  }
  UH.inlineRef = wA;
  var AA = new Set(["$ref", "$recursiveRef", "$recursiveAnchor", "$dynamicRef", "$dynamicAnchor"]);
  function r$(Q) {
    for (let X in Q) {
      if (AA.has(X))
        return true;
      let Y = Q[X];
      if (Array.isArray(Y) && Y.some(r$))
        return true;
      if (typeof Y == "object" && r$(Y))
        return true;
    }
    return false;
  }
  function KH(Q) {
    let X = 0;
    for (let Y in Q) {
      if (Y === "$ref")
        return 1 / 0;
      if (X++, MA.has(Y))
        continue;
      if (typeof Q[Y] == "object")
        (0, OA.eachItem)(Q[Y], ($) => X += KH($));
      if (X === 1 / 0)
        return 1 / 0;
    }
    return X;
  }
  function VH(Q, X = "", Y) {
    if (Y !== false)
      X = M9(X);
    let $ = Q.parse(X);
    return qH(Q, $);
  }
  UH.getFullPath = VH;
  function qH(Q, X) {
    return Q.serialize(X).split("#")[0] + "#";
  }
  UH._getFullPath = qH;
  var jA = /#\/?$/;
  function M9(Q) {
    return Q ? Q.replace(jA, "") : "";
  }
  UH.normalizeId = M9;
  function RA(Q, X, Y) {
    return Y = M9(Y), Q.resolve(X, Y);
  }
  UH.resolveUrl = RA;
  var IA = /^[a-z_][-a-z0-9._]*$/i;
  function bA(Q, X) {
    if (typeof Q == "boolean")
      return {};
    let { schemaId: Y, uriResolver: $ } = this.opts, J = M9(Q[Y] || X), W = { "": J }, G = VH($, J, false), H = {}, B = new Set;
    return DA(Q, { allKeys: true }, (q, U, V, L) => {
      if (L === undefined)
        return;
      let F = G + U, M = W[L];
      if (typeof q[Y] == "string")
        M = N.call(this, q[Y]);
      j.call(this, q.$anchor), j.call(this, q.$dynamicAnchor), W[U] = M;
      function N(R) {
        let C = this.opts.uriResolver.resolve;
        if (R = M9(M ? C(M, R) : R), B.has(R))
          throw K(R);
        B.add(R);
        let Z = this.refs[R];
        if (typeof Z == "string")
          Z = this.refs[Z];
        if (typeof Z == "object")
          z(q, Z.schema, R);
        else if (R !== M9(F))
          if (R[0] === "#")
            z(q, H[R], R), H[R] = q;
          else
            this.refs[R] = F;
        return R;
      }
      function j(R) {
        if (typeof R == "string") {
          if (!IA.test(R))
            throw Error(`invalid anchor "${R}"`);
          N.call(this, `#${R}`);
        }
      }
    }), H;
    function z(q, U, V) {
      if (U !== undefined && !NA(q, U))
        throw K(V);
    }
    function K(q) {
      return Error(`reference "${q}" resolves to more than one schema`);
    }
  }
  UH.getSchemaRefs = bA;
});
var j4 = E((SH) => {
  Object.defineProperty(SH, "__esModule", { value: true });
  SH.getData = SH.KeywordCxt = SH.validateFunctionCode = undefined;
  var MH = k3(), FH = D4(), a$ = m$(), JQ = D4(), _A = n3(), A4 = YH(), t$ = GH(), v = c(), f = P1(), kA = M4(), Z1 = a(), w4 = N4();
  function vA(Q) {
    if (jH(Q)) {
      if (RH(Q), AH(Q)) {
        yA(Q);
        return;
      }
    }
    wH(Q, () => (0, MH.topBoolOrEmptySchema)(Q));
  }
  SH.validateFunctionCode = vA;
  function wH({ gen: Q, validateName: X, schema: Y, schemaEnv: $, opts: J }, W) {
    if (J.code.es5)
      Q.func(X, v._`${f.default.data}, ${f.default.valCxt}`, $.$async, () => {
        Q.code(v._`"use strict"; ${OH(Y, J)}`), xA(Q, J), Q.code(W);
      });
    else
      Q.func(X, v._`${f.default.data}, ${TA(J)}`, $.$async, () => Q.code(OH(Y, J)).code(W));
  }
  function TA(Q) {
    return v._`{${f.default.instancePath}="", ${f.default.parentData}, ${f.default.parentDataProperty}, ${f.default.rootData}=${f.default.data}${Q.dynamicRef ? v._`, ${f.default.dynamicAnchors}={}` : v.nil}}={}`;
  }
  function xA(Q, X) {
    Q.if(f.default.valCxt, () => {
      if (Q.var(f.default.instancePath, v._`${f.default.valCxt}.${f.default.instancePath}`), Q.var(f.default.parentData, v._`${f.default.valCxt}.${f.default.parentData}`), Q.var(f.default.parentDataProperty, v._`${f.default.valCxt}.${f.default.parentDataProperty}`), Q.var(f.default.rootData, v._`${f.default.valCxt}.${f.default.rootData}`), X.dynamicRef)
        Q.var(f.default.dynamicAnchors, v._`${f.default.valCxt}.${f.default.dynamicAnchors}`);
    }, () => {
      if (Q.var(f.default.instancePath, v._`""`), Q.var(f.default.parentData, v._`undefined`), Q.var(f.default.parentDataProperty, v._`undefined`), Q.var(f.default.rootData, f.default.data), X.dynamicRef)
        Q.var(f.default.dynamicAnchors, v._`{}`);
    });
  }
  function yA(Q) {
    let { schema: X, opts: Y, gen: $ } = Q;
    wH(Q, () => {
      if (Y.$comment && X.$comment)
        bH(Q);
      if (mA(Q), $.let(f.default.vErrors, null), $.let(f.default.errors, 0), Y.unevaluated)
        gA(Q);
      IH(Q), pA(Q);
    });
    return;
  }
  function gA(Q) {
    let { gen: X, validateName: Y } = Q;
    Q.evaluated = X.const("evaluated", v._`${Y}.evaluated`), X.if(v._`${Q.evaluated}.dynamicProps`, () => X.assign(v._`${Q.evaluated}.props`, v._`undefined`)), X.if(v._`${Q.evaluated}.dynamicItems`, () => X.assign(v._`${Q.evaluated}.items`, v._`undefined`));
  }
  function OH(Q, X) {
    let Y = typeof Q == "object" && Q[X.schemaId];
    return Y && (X.code.source || X.code.process) ? v._`/*# sourceURL=${Y} */` : v.nil;
  }
  function hA(Q, X) {
    if (jH(Q)) {
      if (RH(Q), AH(Q)) {
        fA(Q, X);
        return;
      }
    }
    (0, MH.boolOrEmptySchema)(Q, X);
  }
  function AH({ schema: Q, self: X }) {
    if (typeof Q == "boolean")
      return !Q;
    for (let Y in Q)
      if (X.RULES.all[Y])
        return true;
    return false;
  }
  function jH(Q) {
    return typeof Q.schema != "boolean";
  }
  function fA(Q, X) {
    let { schema: Y, gen: $, opts: J } = Q;
    if (J.$comment && Y.$comment)
      bH(Q);
    lA(Q), cA(Q);
    let W = $.const("_errs", f.default.errors);
    IH(Q, W), $.var(X, v._`${W} === ${f.default.errors}`);
  }
  function RH(Q) {
    (0, Z1.checkUnknownRules)(Q), uA(Q);
  }
  function IH(Q, X) {
    if (Q.opts.jtd)
      return NH(Q, [], false, X);
    let Y = (0, FH.getSchemaTypes)(Q.schema), $ = (0, FH.coerceAndCheckDataType)(Q, Y);
    NH(Q, Y, !$, X);
  }
  function uA(Q) {
    let { schema: X, errSchemaPath: Y, opts: $, self: J } = Q;
    if (X.$ref && $.ignoreKeywordsWithRef && (0, Z1.schemaHasRulesButRef)(X, J.RULES))
      J.logger.warn(`$ref: keywords ignored in schema at path "${Y}"`);
  }
  function mA(Q) {
    let { schema: X, opts: Y } = Q;
    if (X.default !== undefined && Y.useDefaults && Y.strictSchema)
      (0, Z1.checkStrictMode)(Q, "default is ignored in the schema root");
  }
  function lA(Q) {
    let X = Q.schema[Q.opts.schemaId];
    if (X)
      Q.baseId = (0, kA.resolveUrl)(Q.opts.uriResolver, Q.baseId, X);
  }
  function cA(Q) {
    if (Q.schema.$async && !Q.schemaEnv.$async)
      throw Error("async schema in sync schema");
  }
  function bH({ gen: Q, schemaEnv: X, schema: Y, errSchemaPath: $, opts: J }) {
    let W = Y.$comment;
    if (J.$comment === true)
      Q.code(v._`${f.default.self}.logger.log(${W})`);
    else if (typeof J.$comment == "function") {
      let G = v.str`${$}/$comment`, H = Q.scopeValue("root", { ref: X.root });
      Q.code(v._`${f.default.self}.opts.$comment(${W}, ${G}, ${H}.schema)`);
    }
  }
  function pA(Q) {
    let { gen: X, schemaEnv: Y, validateName: $, ValidationError: J, opts: W } = Q;
    if (Y.$async)
      X.if(v._`${f.default.errors} === 0`, () => X.return(f.default.data), () => X.throw(v._`new ${J}(${f.default.vErrors})`));
    else {
      if (X.assign(v._`${$}.errors`, f.default.vErrors), W.unevaluated)
        dA(Q);
      X.return(v._`${f.default.errors} === 0`);
    }
  }
  function dA({ gen: Q, evaluated: X, props: Y, items: $ }) {
    if (Y instanceof v.Name)
      Q.assign(v._`${X}.props`, Y);
    if ($ instanceof v.Name)
      Q.assign(v._`${X}.items`, $);
  }
  function NH(Q, X, Y, $) {
    let { gen: J, schema: W, data: G, allErrors: H, opts: B, self: z } = Q, { RULES: K } = z;
    if (W.$ref && (B.ignoreKeywordsWithRef || !(0, Z1.schemaHasRulesButRef)(W, K))) {
      J.block(() => PH(Q, "$ref", K.all.$ref.definition));
      return;
    }
    if (!B.jtd)
      iA(Q, X);
    J.block(() => {
      for (let U of K.rules)
        q(U);
      q(K.post);
    });
    function q(U) {
      if (!(0, a$.shouldUseGroup)(W, U))
        return;
      if (U.type) {
        if (J.if((0, JQ.checkDataType)(U.type, G, B.strictNumbers)), DH(Q, U), X.length === 1 && X[0] === U.type && Y)
          J.else(), (0, JQ.reportTypeError)(Q);
        J.endIf();
      } else
        DH(Q, U);
      if (!H)
        J.if(v._`${f.default.errors} === ${$ || 0}`);
    }
  }
  function DH(Q, X) {
    let { gen: Y, schema: $, opts: { useDefaults: J } } = Q;
    if (J)
      (0, _A.assignDefaults)(Q, X.type);
    Y.block(() => {
      for (let W of X.rules)
        if ((0, a$.shouldUseRule)($, W))
          PH(Q, W.keyword, W.definition, X.type);
    });
  }
  function iA(Q, X) {
    if (Q.schemaEnv.meta || !Q.opts.strictTypes)
      return;
    if (nA(Q, X), !Q.opts.allowUnionTypes)
      oA(Q, X);
    rA(Q, Q.dataTypes);
  }
  function nA(Q, X) {
    if (!X.length)
      return;
    if (!Q.dataTypes.length) {
      Q.dataTypes = X;
      return;
    }
    X.forEach((Y) => {
      if (!EH(Q.dataTypes, Y))
        s$(Q, `type "${Y}" not allowed by context "${Q.dataTypes.join(",")}"`);
    }), aA(Q, X);
  }
  function oA(Q, X) {
    if (X.length > 1 && !(X.length === 2 && X.includes("null")))
      s$(Q, "use allowUnionTypes to allow union type keyword");
  }
  function rA(Q, X) {
    let Y = Q.self.RULES.all;
    for (let $ in Y) {
      let J = Y[$];
      if (typeof J == "object" && (0, a$.shouldUseRule)(Q.schema, J)) {
        let { type: W } = J.definition;
        if (W.length && !W.some((G) => tA(X, G)))
          s$(Q, `missing type "${W.join(",")}" for keyword "${$}"`);
      }
    }
  }
  function tA(Q, X) {
    return Q.includes(X) || X === "number" && Q.includes("integer");
  }
  function EH(Q, X) {
    return Q.includes(X) || X === "integer" && Q.includes("number");
  }
  function aA(Q, X) {
    let Y = [];
    for (let $ of Q.dataTypes)
      if (EH(X, $))
        Y.push($);
      else if (X.includes("integer") && $ === "number")
        Y.push("integer");
    Q.dataTypes = Y;
  }
  function s$(Q, X) {
    let Y = Q.schemaEnv.baseId + Q.errSchemaPath;
    X += ` at "${Y}" (strictTypes)`, (0, Z1.checkStrictMode)(Q, X, Q.opts.strictTypes);
  }

  class e$ {
    constructor(Q, X, Y) {
      if ((0, A4.validateKeywordUsage)(Q, X, Y), this.gen = Q.gen, this.allErrors = Q.allErrors, this.keyword = Y, this.data = Q.data, this.schema = Q.schema[Y], this.$data = X.$data && Q.opts.$data && this.schema && this.schema.$data, this.schemaValue = (0, Z1.schemaRefOrVal)(Q, this.schema, Y, this.$data), this.schemaType = X.schemaType, this.parentSchema = Q.schema, this.params = {}, this.it = Q, this.def = X, this.$data)
        this.schemaCode = Q.gen.const("vSchema", ZH(this.$data, Q));
      else if (this.schemaCode = this.schemaValue, !(0, A4.validSchemaType)(this.schema, X.schemaType, X.allowUndefined))
        throw Error(`${Y} value must be ${JSON.stringify(X.schemaType)}`);
      if ("code" in X ? X.trackErrors : X.errors !== false)
        this.errsCount = Q.gen.const("_errs", f.default.errors);
    }
    result(Q, X, Y) {
      this.failResult((0, v.not)(Q), X, Y);
    }
    failResult(Q, X, Y) {
      if (this.gen.if(Q), Y)
        Y();
      else
        this.error();
      if (X) {
        if (this.gen.else(), X(), this.allErrors)
          this.gen.endIf();
      } else if (this.allErrors)
        this.gen.endIf();
      else
        this.gen.else();
    }
    pass(Q, X) {
      this.failResult((0, v.not)(Q), undefined, X);
    }
    fail(Q) {
      if (Q === undefined) {
        if (this.error(), !this.allErrors)
          this.gen.if(false);
        return;
      }
      if (this.gen.if(Q), this.error(), this.allErrors)
        this.gen.endIf();
      else
        this.gen.else();
    }
    fail$data(Q) {
      if (!this.$data)
        return this.fail(Q);
      let { schemaCode: X } = this;
      this.fail(v._`${X} !== undefined && (${(0, v.or)(this.invalid$data(), Q)})`);
    }
    error(Q, X, Y) {
      if (X) {
        this.setParams(X), this._error(Q, Y), this.setParams({});
        return;
      }
      this._error(Q, Y);
    }
    _error(Q, X) {
      (Q ? w4.reportExtraError : w4.reportError)(this, this.def.error, X);
    }
    $dataError() {
      (0, w4.reportError)(this, this.def.$dataError || w4.keyword$DataError);
    }
    reset() {
      if (this.errsCount === undefined)
        throw Error('add "trackErrors" to keyword definition');
      (0, w4.resetErrorsCount)(this.gen, this.errsCount);
    }
    ok(Q) {
      if (!this.allErrors)
        this.gen.if(Q);
    }
    setParams(Q, X) {
      if (X)
        Object.assign(this.params, Q);
      else
        this.params = Q;
    }
    block$data(Q, X, Y = v.nil) {
      this.gen.block(() => {
        this.check$data(Q, Y), X();
      });
    }
    check$data(Q = v.nil, X = v.nil) {
      if (!this.$data)
        return;
      let { gen: Y, schemaCode: $, schemaType: J, def: W } = this;
      if (Y.if((0, v.or)(v._`${$} === undefined`, X)), Q !== v.nil)
        Y.assign(Q, true);
      if (J.length || W.validateSchema) {
        if (Y.elseIf(this.invalid$data()), this.$dataError(), Q !== v.nil)
          Y.assign(Q, false);
      }
      Y.else();
    }
    invalid$data() {
      let { gen: Q, schemaCode: X, schemaType: Y, def: $, it: J } = this;
      return (0, v.or)(W(), G());
      function W() {
        if (Y.length) {
          if (!(X instanceof v.Name))
            throw Error("ajv implementation error");
          let H = Array.isArray(Y) ? Y : [Y];
          return v._`${(0, JQ.checkDataTypes)(H, X, J.opts.strictNumbers, JQ.DataType.Wrong)}`;
        }
        return v.nil;
      }
      function G() {
        if ($.validateSchema) {
          let H = Q.scopeValue("validate$data", { ref: $.validateSchema });
          return v._`!${H}(${X})`;
        }
        return v.nil;
      }
    }
    subschema(Q, X) {
      let Y = (0, t$.getSubschema)(this.it, Q);
      (0, t$.extendSubschemaData)(Y, this.it, Q), (0, t$.extendSubschemaMode)(Y, Q);
      let $ = { ...this.it, ...Y, items: undefined, props: undefined };
      return hA($, X), $;
    }
    mergeEvaluated(Q, X) {
      let { it: Y, gen: $ } = this;
      if (!Y.opts.unevaluated)
        return;
      if (Y.props !== true && Q.props !== undefined)
        Y.props = Z1.mergeEvaluated.props($, Q.props, Y.props, X);
      if (Y.items !== true && Q.items !== undefined)
        Y.items = Z1.mergeEvaluated.items($, Q.items, Y.items, X);
    }
    mergeValidEvaluated(Q, X) {
      let { it: Y, gen: $ } = this;
      if (Y.opts.unevaluated && (Y.props !== true || Y.items !== true))
        return $.if(X, () => this.mergeEvaluated(Q, v.Name)), true;
    }
  }
  SH.KeywordCxt = e$;
  function PH(Q, X, Y, $) {
    let J = new e$(Q, Y, X);
    if ("code" in Y)
      Y.code(J, $);
    else if (J.$data && Y.validate)
      (0, A4.funcKeywordCode)(J, Y);
    else if ("macro" in Y)
      (0, A4.macroKeywordCode)(J, Y);
    else if (Y.compile || Y.validate)
      (0, A4.funcKeywordCode)(J, Y);
  }
  var sA = /^\/(?:[^~]|~0|~1)*$/, eA = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;
  function ZH(Q, { dataLevel: X, dataNames: Y, dataPathArr: $ }) {
    let J, W;
    if (Q === "")
      return f.default.rootData;
    if (Q[0] === "/") {
      if (!sA.test(Q))
        throw Error(`Invalid JSON-pointer: ${Q}`);
      J = Q, W = f.default.rootData;
    } else {
      let z = eA.exec(Q);
      if (!z)
        throw Error(`Invalid JSON-pointer: ${Q}`);
      let K = +z[1];
      if (J = z[2], J === "#") {
        if (K >= X)
          throw Error(B("property/index", K));
        return $[X - K];
      }
      if (K > X)
        throw Error(B("data", K));
      if (W = Y[X - K], !J)
        return W;
    }
    let G = W, H = J.split("/");
    for (let z of H)
      if (z)
        W = v._`${W}${(0, v.getProperty)((0, Z1.unescapeJsonPointer)(z))}`, G = v._`${G} && ${W}`;
    return G;
    function B(z, K) {
      return `Cannot access ${z} ${K} levels up, current level is ${X}`;
    }
  }
  SH.getData = ZH;
});
var WQ = E((kH) => {
  Object.defineProperty(kH, "__esModule", { value: true });

  class _H extends Error {
    constructor(Q) {
      super("validation failed");
      this.errors = Q, this.ajv = this.validation = true;
    }
  }
  kH.default = _H;
});
var R4 = E((TH) => {
  Object.defineProperty(TH, "__esModule", { value: true });
  var Q7 = M4();

  class vH extends Error {
    constructor(Q, X, Y, $) {
      super($ || `can't resolve reference ${Y} from id ${X}`);
      this.missingRef = (0, Q7.resolveUrl)(Q, X, Y), this.missingSchema = (0, Q7.normalizeId)((0, Q7.getFullPath)(Q, this.missingRef));
    }
  }
  TH.default = vH;
});
var HQ = E((gH) => {
  Object.defineProperty(gH, "__esModule", { value: true });
  gH.resolveSchema = gH.getCompilingSchema = gH.resolveRef = gH.compileSchema = gH.SchemaEnv = undefined;
  var H1 = c(), Jj = WQ(), b6 = P1(), B1 = M4(), xH = a(), Wj = j4();

  class I4 {
    constructor(Q) {
      var X;
      this.refs = {}, this.dynamicAnchors = {};
      let Y;
      if (typeof Q.schema == "object")
        Y = Q.schema;
      this.schema = Q.schema, this.schemaId = Q.schemaId, this.root = Q.root || this, this.baseId = (X = Q.baseId) !== null && X !== undefined ? X : (0, B1.normalizeId)(Y === null || Y === undefined ? undefined : Y[Q.schemaId || "$id"]), this.schemaPath = Q.schemaPath, this.localRefs = Q.localRefs, this.meta = Q.meta, this.$async = Y === null || Y === undefined ? undefined : Y.$async, this.refs = {};
    }
  }
  gH.SchemaEnv = I4;
  function Y7(Q) {
    let X = yH.call(this, Q);
    if (X)
      return X;
    let Y = (0, B1.getFullPath)(this.opts.uriResolver, Q.root.baseId), { es5: $, lines: J } = this.opts.code, { ownProperties: W } = this.opts, G = new H1.CodeGen(this.scope, { es5: $, lines: J, ownProperties: W }), H;
    if (Q.$async)
      H = G.scopeValue("Error", { ref: Jj.default, code: H1._`require("ajv/dist/runtime/validation_error").default` });
    let B = G.scopeName("validate");
    Q.validateName = B;
    let z = { gen: G, allErrors: this.opts.allErrors, data: b6.default.data, parentData: b6.default.parentData, parentDataProperty: b6.default.parentDataProperty, dataNames: [b6.default.data], dataPathArr: [H1.nil], dataLevel: 0, dataTypes: [], definedProperties: new Set, topSchemaRef: G.scopeValue("schema", this.opts.code.source === true ? { ref: Q.schema, code: (0, H1.stringify)(Q.schema) } : { ref: Q.schema }), validateName: B, ValidationError: H, schema: Q.schema, schemaEnv: Q, rootId: Y, baseId: Q.baseId || Y, schemaPath: H1.nil, errSchemaPath: Q.schemaPath || (this.opts.jtd ? "" : "#"), errorPath: H1._`""`, opts: this.opts, self: this }, K;
    try {
      this._compilations.add(Q), (0, Wj.validateFunctionCode)(z), G.optimize(this.opts.code.optimize);
      let q = G.toString();
      if (K = `${G.scopeRefs(b6.default.scope)}return ${q}`, this.opts.code.process)
        K = this.opts.code.process(K, Q);
      let V = Function(`${b6.default.self}`, `${b6.default.scope}`, K)(this, this.scope.get());
      if (this.scope.value(B, { ref: V }), V.errors = null, V.schema = Q.schema, V.schemaEnv = Q, Q.$async)
        V.$async = true;
      if (this.opts.code.source === true)
        V.source = { validateName: B, validateCode: q, scopeValues: G._values };
      if (this.opts.unevaluated) {
        let { props: L, items: F } = z;
        if (V.evaluated = { props: L instanceof H1.Name ? undefined : L, items: F instanceof H1.Name ? undefined : F, dynamicProps: L instanceof H1.Name, dynamicItems: F instanceof H1.Name }, V.source)
          V.source.evaluated = (0, H1.stringify)(V.evaluated);
      }
      return Q.validate = V, Q;
    } catch (q) {
      if (delete Q.validate, delete Q.validateName, K)
        this.logger.error("Error compiling schema, function code:", K);
      throw q;
    } finally {
      this._compilations.delete(Q);
    }
  }
  gH.compileSchema = Y7;
  function Gj(Q, X, Y) {
    var $;
    Y = (0, B1.resolveUrl)(this.opts.uriResolver, X, Y);
    let J = Q.refs[Y];
    if (J)
      return J;
    let W = zj.call(this, Q, Y);
    if (W === undefined) {
      let G = ($ = Q.localRefs) === null || $ === undefined ? undefined : $[Y], { schemaId: H } = this.opts;
      if (G)
        W = new I4({ schema: G, schemaId: H, root: Q, baseId: X });
    }
    if (W === undefined)
      return;
    return Q.refs[Y] = Hj.call(this, W);
  }
  gH.resolveRef = Gj;
  function Hj(Q) {
    if ((0, B1.inlineRef)(Q.schema, this.opts.inlineRefs))
      return Q.schema;
    return Q.validate ? Q : Y7.call(this, Q);
  }
  function yH(Q) {
    for (let X of this._compilations)
      if (Bj(X, Q))
        return X;
  }
  gH.getCompilingSchema = yH;
  function Bj(Q, X) {
    return Q.schema === X.schema && Q.root === X.root && Q.baseId === X.baseId;
  }
  function zj(Q, X) {
    let Y;
    while (typeof (Y = this.refs[X]) == "string")
      X = Y;
    return Y || this.schemas[X] || GQ.call(this, Q, X);
  }
  function GQ(Q, X) {
    let Y = this.opts.uriResolver.parse(X), $ = (0, B1._getFullPath)(this.opts.uriResolver, Y), J = (0, B1.getFullPath)(this.opts.uriResolver, Q.baseId, undefined);
    if (Object.keys(Q.schema).length > 0 && $ === J)
      return X7.call(this, Y, Q);
    let W = (0, B1.normalizeId)($), G = this.refs[W] || this.schemas[W];
    if (typeof G == "string") {
      let H = GQ.call(this, Q, G);
      if (typeof (H === null || H === undefined ? undefined : H.schema) !== "object")
        return;
      return X7.call(this, Y, H);
    }
    if (typeof (G === null || G === undefined ? undefined : G.schema) !== "object")
      return;
    if (!G.validate)
      Y7.call(this, G);
    if (W === (0, B1.normalizeId)(X)) {
      let { schema: H } = G, { schemaId: B } = this.opts, z = H[B];
      if (z)
        J = (0, B1.resolveUrl)(this.opts.uriResolver, J, z);
      return new I4({ schema: H, schemaId: B, root: Q, baseId: J });
    }
    return X7.call(this, Y, G);
  }
  gH.resolveSchema = GQ;
  var Kj = new Set(["properties", "patternProperties", "enum", "dependencies", "definitions"]);
  function X7(Q, { baseId: X, schema: Y, root: $ }) {
    var J;
    if (((J = Q.fragment) === null || J === undefined ? undefined : J[0]) !== "/")
      return;
    for (let H of Q.fragment.slice(1).split("/")) {
      if (typeof Y === "boolean")
        return;
      let B = Y[(0, xH.unescapeFragment)(H)];
      if (B === undefined)
        return;
      Y = B;
      let z = typeof Y === "object" && Y[this.opts.schemaId];
      if (!Kj.has(H) && z)
        X = (0, B1.resolveUrl)(this.opts.uriResolver, X, z);
    }
    let W;
    if (typeof Y != "boolean" && Y.$ref && !(0, xH.schemaHasRulesButRef)(Y, this.RULES)) {
      let H = (0, B1.resolveUrl)(this.opts.uriResolver, X, Y.$ref);
      W = GQ.call(this, $, H);
    }
    let { schemaId: G } = this.opts;
    if (W = W || new I4({ schema: Y, schemaId: G, root: $, baseId: X }), W.schema !== W.root.schema)
      return W;
    return;
  }
});
var fH = E((Hx, Fj) => {
  Fj.exports = { $id: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#", description: "Meta-schema for $data reference (JSON AnySchema extension proposal)", type: "object", required: ["$data"], properties: { $data: { type: "string", anyOf: [{ format: "relative-json-pointer" }, { format: "json-pointer" }] } }, additionalProperties: false };
});
var mH = E((Bx, uH) => {
  var Oj = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, a: 10, A: 10, b: 11, B: 11, c: 12, C: 12, d: 13, D: 13, e: 14, E: 14, f: 15, F: 15 };
  uH.exports = { HEX: Oj };
});
var rH = E((zx, oH) => {
  var { HEX: Nj } = mH(), Dj = /^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u;
  function dH(Q) {
    if (nH(Q, ".") < 3)
      return { host: Q, isIPV4: false };
    let X = Q.match(Dj) || [], [Y] = X;
    if (Y)
      return { host: wj(Y, "."), isIPV4: true };
    else
      return { host: Q, isIPV4: false };
  }
  function $7(Q, X = false) {
    let Y = "", $ = true;
    for (let J of Q) {
      if (Nj[J] === undefined)
        return;
      if (J !== "0" && $ === true)
        $ = false;
      if (!$)
        Y += J;
    }
    if (X && Y.length === 0)
      Y = "0";
    return Y;
  }
  function Mj(Q) {
    let X = 0, Y = { error: false, address: "", zone: "" }, $ = [], J = [], W = false, G = false, H = false;
    function B() {
      if (J.length) {
        if (W === false) {
          let z = $7(J);
          if (z !== undefined)
            $.push(z);
          else
            return Y.error = true, false;
        }
        J.length = 0;
      }
      return true;
    }
    for (let z = 0;z < Q.length; z++) {
      let K = Q[z];
      if (K === "[" || K === "]")
        continue;
      if (K === ":") {
        if (G === true)
          H = true;
        if (!B())
          break;
        if (X++, $.push(":"), X > 7) {
          Y.error = true;
          break;
        }
        if (z - 1 >= 0 && Q[z - 1] === ":")
          G = true;
        continue;
      } else if (K === "%") {
        if (!B())
          break;
        W = true;
      } else {
        J.push(K);
        continue;
      }
    }
    if (J.length)
      if (W)
        Y.zone = J.join("");
      else if (H)
        $.push(J.join(""));
      else
        $.push($7(J));
    return Y.address = $.join(""), Y;
  }
  function iH(Q) {
    if (nH(Q, ":") < 2)
      return { host: Q, isIPV6: false };
    let X = Mj(Q);
    if (!X.error) {
      let { address: Y, address: $ } = X;
      if (X.zone)
        Y += "%" + X.zone, $ += "%25" + X.zone;
      return { host: Y, escapedHost: $, isIPV6: true };
    } else
      return { host: Q, isIPV6: false };
  }
  function wj(Q, X) {
    let Y = "", $ = true, J = Q.length;
    for (let W = 0;W < J; W++) {
      let G = Q[W];
      if (G === "0" && $) {
        if (W + 1 <= J && Q[W + 1] === X || W + 1 === J)
          Y += G, $ = false;
      } else {
        if (G === X)
          $ = true;
        else
          $ = false;
        Y += G;
      }
    }
    return Y;
  }
  function nH(Q, X) {
    let Y = 0;
    for (let $ = 0;$ < Q.length; $++)
      if (Q[$] === X)
        Y++;
    return Y;
  }
  var lH = /^\.\.?\//u, cH = /^\/\.(?:\/|$)/u, pH = /^\/\.\.(?:\/|$)/u, Aj = /^\/?(?:.|\n)*?(?=\/|$)/u;
  function jj(Q) {
    let X = [];
    while (Q.length)
      if (Q.match(lH))
        Q = Q.replace(lH, "");
      else if (Q.match(cH))
        Q = Q.replace(cH, "/");
      else if (Q.match(pH))
        Q = Q.replace(pH, "/"), X.pop();
      else if (Q === "." || Q === "..")
        Q = "";
      else {
        let Y = Q.match(Aj);
        if (Y) {
          let $ = Y[0];
          Q = Q.slice($.length), X.push($);
        } else
          throw Error("Unexpected dot segment condition");
      }
    return X.join("");
  }
  function Rj(Q, X) {
    let Y = X !== true ? escape : unescape;
    if (Q.scheme !== undefined)
      Q.scheme = Y(Q.scheme);
    if (Q.userinfo !== undefined)
      Q.userinfo = Y(Q.userinfo);
    if (Q.host !== undefined)
      Q.host = Y(Q.host);
    if (Q.path !== undefined)
      Q.path = Y(Q.path);
    if (Q.query !== undefined)
      Q.query = Y(Q.query);
    if (Q.fragment !== undefined)
      Q.fragment = Y(Q.fragment);
    return Q;
  }
  function Ij(Q) {
    let X = [];
    if (Q.userinfo !== undefined)
      X.push(Q.userinfo), X.push("@");
    if (Q.host !== undefined) {
      let Y = unescape(Q.host), $ = dH(Y);
      if ($.isIPV4)
        Y = $.host;
      else {
        let J = iH($.host);
        if (J.isIPV6 === true)
          Y = `[${J.escapedHost}]`;
        else
          Y = Q.host;
      }
      X.push(Y);
    }
    if (typeof Q.port === "number" || typeof Q.port === "string")
      X.push(":"), X.push(String(Q.port));
    return X.length ? X.join("") : undefined;
  }
  oH.exports = { recomposeAuthority: Ij, normalizeComponentEncoding: Rj, removeDotSegments: jj, normalizeIPv4: dH, normalizeIPv6: iH, stringArrayToHexStripped: $7 };
});
var XB = E((Kx, QB) => {
  var bj = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu, Ej = /([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-.:;=@]|%[\da-f]{2})+)/iu;
  function tH(Q) {
    return typeof Q.secure === "boolean" ? Q.secure : String(Q.scheme).toLowerCase() === "wss";
  }
  function aH(Q) {
    if (!Q.host)
      Q.error = Q.error || "HTTP URIs must have a host.";
    return Q;
  }
  function sH(Q) {
    let X = String(Q.scheme).toLowerCase() === "https";
    if (Q.port === (X ? 443 : 80) || Q.port === "")
      Q.port = undefined;
    if (!Q.path)
      Q.path = "/";
    return Q;
  }
  function Pj(Q) {
    return Q.secure = tH(Q), Q.resourceName = (Q.path || "/") + (Q.query ? "?" + Q.query : ""), Q.path = undefined, Q.query = undefined, Q;
  }
  function Zj(Q) {
    if (Q.port === (tH(Q) ? 443 : 80) || Q.port === "")
      Q.port = undefined;
    if (typeof Q.secure === "boolean")
      Q.scheme = Q.secure ? "wss" : "ws", Q.secure = undefined;
    if (Q.resourceName) {
      let [X, Y] = Q.resourceName.split("?");
      Q.path = X && X !== "/" ? X : undefined, Q.query = Y, Q.resourceName = undefined;
    }
    return Q.fragment = undefined, Q;
  }
  function Sj(Q, X) {
    if (!Q.path)
      return Q.error = "URN can not be parsed", Q;
    let Y = Q.path.match(Ej);
    if (Y) {
      let $ = X.scheme || Q.scheme || "urn";
      Q.nid = Y[1].toLowerCase(), Q.nss = Y[2];
      let J = `${$}:${X.nid || Q.nid}`, W = J7[J];
      if (Q.path = undefined, W)
        Q = W.parse(Q, X);
    } else
      Q.error = Q.error || "URN can not be parsed.";
    return Q;
  }
  function Cj(Q, X) {
    let Y = X.scheme || Q.scheme || "urn", $ = Q.nid.toLowerCase(), J = `${Y}:${X.nid || $}`, W = J7[J];
    if (W)
      Q = W.serialize(Q, X);
    let G = Q, H = Q.nss;
    return G.path = `${$ || X.nid}:${H}`, X.skipEscape = true, G;
  }
  function _j(Q, X) {
    let Y = Q;
    if (Y.uuid = Y.nss, Y.nss = undefined, !X.tolerant && (!Y.uuid || !bj.test(Y.uuid)))
      Y.error = Y.error || "UUID is not valid.";
    return Y;
  }
  function kj(Q) {
    let X = Q;
    return X.nss = (Q.uuid || "").toLowerCase(), X;
  }
  var eH = { scheme: "http", domainHost: true, parse: aH, serialize: sH }, vj = { scheme: "https", domainHost: eH.domainHost, parse: aH, serialize: sH }, BQ = { scheme: "ws", domainHost: true, parse: Pj, serialize: Zj }, Tj = { scheme: "wss", domainHost: BQ.domainHost, parse: BQ.parse, serialize: BQ.serialize }, xj = { scheme: "urn", parse: Sj, serialize: Cj, skipNormalize: true }, yj = { scheme: "urn:uuid", parse: _j, serialize: kj, skipNormalize: true }, J7 = { http: eH, https: vj, ws: BQ, wss: Tj, urn: xj, "urn:uuid": yj };
  QB.exports = J7;
});
var $B = E((Vx, KQ) => {
  var { normalizeIPv6: gj, normalizeIPv4: hj, removeDotSegments: b4, recomposeAuthority: fj, normalizeComponentEncoding: zQ } = rH(), W7 = XB();
  function uj(Q, X) {
    if (typeof Q === "string")
      Q = N1(S1(Q, X), X);
    else if (typeof Q === "object")
      Q = S1(N1(Q, X), X);
    return Q;
  }
  function mj(Q, X, Y) {
    let $ = Object.assign({ scheme: "null" }, Y), J = YB(S1(Q, $), S1(X, $), $, true);
    return N1(J, { ...$, skipEscape: true });
  }
  function YB(Q, X, Y, $) {
    let J = {};
    if (!$)
      Q = S1(N1(Q, Y), Y), X = S1(N1(X, Y), Y);
    if (Y = Y || {}, !Y.tolerant && X.scheme)
      J.scheme = X.scheme, J.userinfo = X.userinfo, J.host = X.host, J.port = X.port, J.path = b4(X.path || ""), J.query = X.query;
    else {
      if (X.userinfo !== undefined || X.host !== undefined || X.port !== undefined)
        J.userinfo = X.userinfo, J.host = X.host, J.port = X.port, J.path = b4(X.path || ""), J.query = X.query;
      else {
        if (!X.path)
          if (J.path = Q.path, X.query !== undefined)
            J.query = X.query;
          else
            J.query = Q.query;
        else {
          if (X.path.charAt(0) === "/")
            J.path = b4(X.path);
          else {
            if ((Q.userinfo !== undefined || Q.host !== undefined || Q.port !== undefined) && !Q.path)
              J.path = "/" + X.path;
            else if (!Q.path)
              J.path = X.path;
            else
              J.path = Q.path.slice(0, Q.path.lastIndexOf("/") + 1) + X.path;
            J.path = b4(J.path);
          }
          J.query = X.query;
        }
        J.userinfo = Q.userinfo, J.host = Q.host, J.port = Q.port;
      }
      J.scheme = Q.scheme;
    }
    return J.fragment = X.fragment, J;
  }
  function lj(Q, X, Y) {
    if (typeof Q === "string")
      Q = unescape(Q), Q = N1(zQ(S1(Q, Y), true), { ...Y, skipEscape: true });
    else if (typeof Q === "object")
      Q = N1(zQ(Q, true), { ...Y, skipEscape: true });
    if (typeof X === "string")
      X = unescape(X), X = N1(zQ(S1(X, Y), true), { ...Y, skipEscape: true });
    else if (typeof X === "object")
      X = N1(zQ(X, true), { ...Y, skipEscape: true });
    return Q.toLowerCase() === X.toLowerCase();
  }
  function N1(Q, X) {
    let Y = { host: Q.host, scheme: Q.scheme, userinfo: Q.userinfo, port: Q.port, path: Q.path, query: Q.query, nid: Q.nid, nss: Q.nss, uuid: Q.uuid, fragment: Q.fragment, reference: Q.reference, resourceName: Q.resourceName, secure: Q.secure, error: "" }, $ = Object.assign({}, X), J = [], W = W7[($.scheme || Y.scheme || "").toLowerCase()];
    if (W && W.serialize)
      W.serialize(Y, $);
    if (Y.path !== undefined)
      if (!$.skipEscape) {
        if (Y.path = escape(Y.path), Y.scheme !== undefined)
          Y.path = Y.path.split("%3A").join(":");
      } else
        Y.path = unescape(Y.path);
    if ($.reference !== "suffix" && Y.scheme)
      J.push(Y.scheme, ":");
    let G = fj(Y);
    if (G !== undefined) {
      if ($.reference !== "suffix")
        J.push("//");
      if (J.push(G), Y.path && Y.path.charAt(0) !== "/")
        J.push("/");
    }
    if (Y.path !== undefined) {
      let H = Y.path;
      if (!$.absolutePath && (!W || !W.absolutePath))
        H = b4(H);
      if (G === undefined)
        H = H.replace(/^\/\//u, "/%2F");
      J.push(H);
    }
    if (Y.query !== undefined)
      J.push("?", Y.query);
    if (Y.fragment !== undefined)
      J.push("#", Y.fragment);
    return J.join("");
  }
  var cj = Array.from({ length: 127 }, (Q, X) => /[^!"$&'()*+,\-.;=_`a-z{}~]/u.test(String.fromCharCode(X)));
  function pj(Q) {
    let X = 0;
    for (let Y = 0, $ = Q.length;Y < $; ++Y)
      if (X = Q.charCodeAt(Y), X > 126 || cj[X])
        return true;
    return false;
  }
  var dj = /^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u;
  function S1(Q, X) {
    let Y = Object.assign({}, X), $ = { scheme: undefined, userinfo: undefined, host: "", port: undefined, path: "", query: undefined, fragment: undefined }, J = Q.indexOf("%") !== -1, W = false;
    if (Y.reference === "suffix")
      Q = (Y.scheme ? Y.scheme + ":" : "") + "//" + Q;
    let G = Q.match(dj);
    if (G) {
      if ($.scheme = G[1], $.userinfo = G[3], $.host = G[4], $.port = parseInt(G[5], 10), $.path = G[6] || "", $.query = G[7], $.fragment = G[8], isNaN($.port))
        $.port = G[5];
      if ($.host) {
        let B = hj($.host);
        if (B.isIPV4 === false) {
          let z = gj(B.host);
          $.host = z.host.toLowerCase(), W = z.isIPV6;
        } else
          $.host = B.host, W = true;
      }
      if ($.scheme === undefined && $.userinfo === undefined && $.host === undefined && $.port === undefined && $.query === undefined && !$.path)
        $.reference = "same-document";
      else if ($.scheme === undefined)
        $.reference = "relative";
      else if ($.fragment === undefined)
        $.reference = "absolute";
      else
        $.reference = "uri";
      if (Y.reference && Y.reference !== "suffix" && Y.reference !== $.reference)
        $.error = $.error || "URI is not a " + Y.reference + " reference.";
      let H = W7[(Y.scheme || $.scheme || "").toLowerCase()];
      if (!Y.unicodeSupport && (!H || !H.unicodeSupport)) {
        if ($.host && (Y.domainHost || H && H.domainHost) && W === false && pj($.host))
          try {
            $.host = URL.domainToASCII($.host.toLowerCase());
          } catch (B) {
            $.error = $.error || "Host's domain name can not be converted to ASCII: " + B;
          }
      }
      if (!H || H && !H.skipNormalize) {
        if (J && $.scheme !== undefined)
          $.scheme = unescape($.scheme);
        if (J && $.host !== undefined)
          $.host = unescape($.host);
        if ($.path)
          $.path = escape(unescape($.path));
        if ($.fragment)
          $.fragment = encodeURI(decodeURIComponent($.fragment));
      }
      if (H && H.parse)
        H.parse($, Y);
    } else
      $.error = $.error || "URI can not be parsed.";
    return $;
  }
  var G7 = { SCHEMES: W7, normalize: uj, resolve: mj, resolveComponents: YB, equal: lj, serialize: N1, parse: S1 };
  KQ.exports = G7;
  KQ.exports.default = G7;
  KQ.exports.fastUri = G7;
});
var GB = E((WB) => {
  Object.defineProperty(WB, "__esModule", { value: true });
  var JB = $B();
  JB.code = 'require("ajv/dist/runtime/uri").default';
  WB.default = JB;
});
var LB = E((C1) => {
  Object.defineProperty(C1, "__esModule", { value: true });
  C1.CodeGen = C1.Name = C1.nil = C1.stringify = C1.str = C1._ = C1.KeywordCxt = undefined;
  var nj = j4();
  Object.defineProperty(C1, "KeywordCxt", { enumerable: true, get: function() {
    return nj.KeywordCxt;
  } });
  var w9 = c();
  Object.defineProperty(C1, "_", { enumerable: true, get: function() {
    return w9._;
  } });
  Object.defineProperty(C1, "str", { enumerable: true, get: function() {
    return w9.str;
  } });
  Object.defineProperty(C1, "stringify", { enumerable: true, get: function() {
    return w9.stringify;
  } });
  Object.defineProperty(C1, "nil", { enumerable: true, get: function() {
    return w9.nil;
  } });
  Object.defineProperty(C1, "Name", { enumerable: true, get: function() {
    return w9.Name;
  } });
  Object.defineProperty(C1, "CodeGen", { enumerable: true, get: function() {
    return w9.CodeGen;
  } });
  var oj = WQ(), VB = R4(), rj = u$(), E4 = HQ(), tj = c(), P4 = M4(), VQ = D4(), B7 = a(), HB = fH(), aj = GB(), qB = (Q, X) => new RegExp(Q, X);
  qB.code = "new RegExp";
  var sj = ["removeAdditional", "useDefaults", "coerceTypes"], ej = new Set(["validate", "serialize", "parse", "wrapper", "root", "schema", "keyword", "pattern", "formats", "validate$data", "func", "obj", "Error"]), QR = { errorDataPath: "", format: "`validateFormats: false` can be used instead.", nullable: '"nullable" keyword is supported by default.', jsonPointers: "Deprecated jsPropertySyntax can be used instead.", extendRefs: "Deprecated ignoreKeywordsWithRef can be used instead.", missingRefs: "Pass empty schema with $id that should be ignored to ajv.addSchema.", processCode: "Use option `code: {process: (code, schemaEnv: object) => string}`", sourceCode: "Use option `code: {source: true}`", strictDefaults: "It is default now, see option `strict`.", strictKeywords: "It is default now, see option `strict`.", uniqueItems: '"uniqueItems" keyword is always validated.', unknownFormats: "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).", cache: "Map is used as cache, schema object as key.", serialize: "Map is used as cache, schema object as key.", ajvErrors: "It is default now." }, XR = { ignoreKeywordsWithRef: "", jsPropertySyntax: "", unicode: '"minLength"/"maxLength" account for unicode characters by default.' }, BB = 200;
  function YR(Q) {
    var X, Y, $, J, W, G, H, B, z, K, q, U, V, L, F, M, N, j, R, C, Z, X0, O0, S0, $6;
    let V1 = Q.strict, J6 = (X = Q.code) === null || X === undefined ? undefined : X.optimize, _1 = J6 === true || J6 === undefined ? 1 : J6 || 0, W6 = ($ = (Y = Q.code) === null || Y === undefined ? undefined : Y.regExp) !== null && $ !== undefined ? $ : qB, h = (J = Q.uriResolver) !== null && J !== undefined ? J : aj.default;
    return { strictSchema: (G = (W = Q.strictSchema) !== null && W !== undefined ? W : V1) !== null && G !== undefined ? G : true, strictNumbers: (B = (H = Q.strictNumbers) !== null && H !== undefined ? H : V1) !== null && B !== undefined ? B : true, strictTypes: (K = (z = Q.strictTypes) !== null && z !== undefined ? z : V1) !== null && K !== undefined ? K : "log", strictTuples: (U = (q = Q.strictTuples) !== null && q !== undefined ? q : V1) !== null && U !== undefined ? U : "log", strictRequired: (L = (V = Q.strictRequired) !== null && V !== undefined ? V : V1) !== null && L !== undefined ? L : false, code: Q.code ? { ...Q.code, optimize: _1, regExp: W6 } : { optimize: _1, regExp: W6 }, loopRequired: (F = Q.loopRequired) !== null && F !== undefined ? F : BB, loopEnum: (M = Q.loopEnum) !== null && M !== undefined ? M : BB, meta: (N = Q.meta) !== null && N !== undefined ? N : true, messages: (j = Q.messages) !== null && j !== undefined ? j : true, inlineRefs: (R = Q.inlineRefs) !== null && R !== undefined ? R : true, schemaId: (C = Q.schemaId) !== null && C !== undefined ? C : "$id", addUsedSchema: (Z = Q.addUsedSchema) !== null && Z !== undefined ? Z : true, validateSchema: (X0 = Q.validateSchema) !== null && X0 !== undefined ? X0 : true, validateFormats: (O0 = Q.validateFormats) !== null && O0 !== undefined ? O0 : true, unicodeRegExp: (S0 = Q.unicodeRegExp) !== null && S0 !== undefined ? S0 : true, int32range: ($6 = Q.int32range) !== null && $6 !== undefined ? $6 : true, uriResolver: h };
  }

  class qQ {
    constructor(Q = {}) {
      this.schemas = {}, this.refs = {}, this.formats = {}, this._compilations = new Set, this._loading = {}, this._cache = new Map, Q = this.opts = { ...Q, ...YR(Q) };
      let { es5: X, lines: Y } = this.opts.code;
      this.scope = new tj.ValueScope({ scope: {}, prefixes: ej, es5: X, lines: Y }), this.logger = BR(Q.logger);
      let $ = Q.validateFormats;
      if (Q.validateFormats = false, this.RULES = (0, rj.getRules)(), zB.call(this, QR, Q, "NOT SUPPORTED"), zB.call(this, XR, Q, "DEPRECATED", "warn"), this._metaOpts = GR.call(this), Q.formats)
        JR.call(this);
      if (this._addVocabularies(), this._addDefaultMetaSchema(), Q.keywords)
        WR.call(this, Q.keywords);
      if (typeof Q.meta == "object")
        this.addMetaSchema(Q.meta);
      $R.call(this), Q.validateFormats = $;
    }
    _addVocabularies() {
      this.addKeyword("$async");
    }
    _addDefaultMetaSchema() {
      let { $data: Q, meta: X, schemaId: Y } = this.opts, $ = HB;
      if (Y === "id")
        $ = { ...HB }, $.id = $.$id, delete $.$id;
      if (X && Q)
        this.addMetaSchema($, $[Y], false);
    }
    defaultMeta() {
      let { meta: Q, schemaId: X } = this.opts;
      return this.opts.defaultMeta = typeof Q == "object" ? Q[X] || Q : undefined;
    }
    validate(Q, X) {
      let Y;
      if (typeof Q == "string") {
        if (Y = this.getSchema(Q), !Y)
          throw Error(`no schema with key or ref "${Q}"`);
      } else
        Y = this.compile(Q);
      let $ = Y(X);
      if (!("$async" in Y))
        this.errors = Y.errors;
      return $;
    }
    compile(Q, X) {
      let Y = this._addSchema(Q, X);
      return Y.validate || this._compileSchemaEnv(Y);
    }
    compileAsync(Q, X) {
      if (typeof this.opts.loadSchema != "function")
        throw Error("options.loadSchema should be a function");
      let { loadSchema: Y } = this.opts;
      return $.call(this, Q, X);
      async function $(z, K) {
        await J.call(this, z.$schema);
        let q = this._addSchema(z, K);
        return q.validate || W.call(this, q);
      }
      async function J(z) {
        if (z && !this.getSchema(z))
          await $.call(this, { $ref: z }, true);
      }
      async function W(z) {
        try {
          return this._compileSchemaEnv(z);
        } catch (K) {
          if (!(K instanceof VB.default))
            throw K;
          return G.call(this, K), await H.call(this, K.missingSchema), W.call(this, z);
        }
      }
      function G({ missingSchema: z, missingRef: K }) {
        if (this.refs[z])
          throw Error(`AnySchema ${z} is loaded but ${K} cannot be resolved`);
      }
      async function H(z) {
        let K = await B.call(this, z);
        if (!this.refs[z])
          await J.call(this, K.$schema);
        if (!this.refs[z])
          this.addSchema(K, z, X);
      }
      async function B(z) {
        let K = this._loading[z];
        if (K)
          return K;
        try {
          return await (this._loading[z] = Y(z));
        } finally {
          delete this._loading[z];
        }
      }
    }
    addSchema(Q, X, Y, $ = this.opts.validateSchema) {
      if (Array.isArray(Q)) {
        for (let W of Q)
          this.addSchema(W, undefined, Y, $);
        return this;
      }
      let J;
      if (typeof Q === "object") {
        let { schemaId: W } = this.opts;
        if (J = Q[W], J !== undefined && typeof J != "string")
          throw Error(`schema ${W} must be string`);
      }
      return X = (0, P4.normalizeId)(X || J), this._checkUnique(X), this.schemas[X] = this._addSchema(Q, Y, X, $, true), this;
    }
    addMetaSchema(Q, X, Y = this.opts.validateSchema) {
      return this.addSchema(Q, X, true, Y), this;
    }
    validateSchema(Q, X) {
      if (typeof Q == "boolean")
        return true;
      let Y;
      if (Y = Q.$schema, Y !== undefined && typeof Y != "string")
        throw Error("$schema must be a string");
      if (Y = Y || this.opts.defaultMeta || this.defaultMeta(), !Y)
        return this.logger.warn("meta-schema not available"), this.errors = null, true;
      let $ = this.validate(Y, Q);
      if (!$ && X) {
        let J = "schema is invalid: " + this.errorsText();
        if (this.opts.validateSchema === "log")
          this.logger.error(J);
        else
          throw Error(J);
      }
      return $;
    }
    getSchema(Q) {
      let X;
      while (typeof (X = KB.call(this, Q)) == "string")
        Q = X;
      if (X === undefined) {
        let { schemaId: Y } = this.opts, $ = new E4.SchemaEnv({ schema: {}, schemaId: Y });
        if (X = E4.resolveSchema.call(this, $, Q), !X)
          return;
        this.refs[Q] = X;
      }
      return X.validate || this._compileSchemaEnv(X);
    }
    removeSchema(Q) {
      if (Q instanceof RegExp)
        return this._removeAllSchemas(this.schemas, Q), this._removeAllSchemas(this.refs, Q), this;
      switch (typeof Q) {
        case "undefined":
          return this._removeAllSchemas(this.schemas), this._removeAllSchemas(this.refs), this._cache.clear(), this;
        case "string": {
          let X = KB.call(this, Q);
          if (typeof X == "object")
            this._cache.delete(X.schema);
          return delete this.schemas[Q], delete this.refs[Q], this;
        }
        case "object": {
          let X = Q;
          this._cache.delete(X);
          let Y = Q[this.opts.schemaId];
          if (Y)
            Y = (0, P4.normalizeId)(Y), delete this.schemas[Y], delete this.refs[Y];
          return this;
        }
        default:
          throw Error("ajv.removeSchema: invalid parameter");
      }
    }
    addVocabulary(Q) {
      for (let X of Q)
        this.addKeyword(X);
      return this;
    }
    addKeyword(Q, X) {
      let Y;
      if (typeof Q == "string") {
        if (Y = Q, typeof X == "object")
          this.logger.warn("these parameters are deprecated, see docs for addKeyword"), X.keyword = Y;
      } else if (typeof Q == "object" && X === undefined) {
        if (X = Q, Y = X.keyword, Array.isArray(Y) && !Y.length)
          throw Error("addKeywords: keyword must be string or non-empty array");
      } else
        throw Error("invalid addKeywords parameters");
      if (KR.call(this, Y, X), !X)
        return (0, B7.eachItem)(Y, (J) => H7.call(this, J)), this;
      qR.call(this, X);
      let $ = { ...X, type: (0, VQ.getJSONTypes)(X.type), schemaType: (0, VQ.getJSONTypes)(X.schemaType) };
      return (0, B7.eachItem)(Y, $.type.length === 0 ? (J) => H7.call(this, J, $) : (J) => $.type.forEach((W) => H7.call(this, J, $, W))), this;
    }
    getKeyword(Q) {
      let X = this.RULES.all[Q];
      return typeof X == "object" ? X.definition : !!X;
    }
    removeKeyword(Q) {
      let { RULES: X } = this;
      delete X.keywords[Q], delete X.all[Q];
      for (let Y of X.rules) {
        let $ = Y.rules.findIndex((J) => J.keyword === Q);
        if ($ >= 0)
          Y.rules.splice($, 1);
      }
      return this;
    }
    addFormat(Q, X) {
      if (typeof X == "string")
        X = new RegExp(X);
      return this.formats[Q] = X, this;
    }
    errorsText(Q = this.errors, { separator: X = ", ", dataVar: Y = "data" } = {}) {
      if (!Q || Q.length === 0)
        return "No errors";
      return Q.map(($) => `${Y}${$.instancePath} ${$.message}`).reduce(($, J) => $ + X + J);
    }
    $dataMetaSchema(Q, X) {
      let Y = this.RULES.all;
      Q = JSON.parse(JSON.stringify(Q));
      for (let $ of X) {
        let J = $.split("/").slice(1), W = Q;
        for (let G of J)
          W = W[G];
        for (let G in Y) {
          let H = Y[G];
          if (typeof H != "object")
            continue;
          let { $data: B } = H.definition, z = W[G];
          if (B && z)
            W[G] = UB(z);
        }
      }
      return Q;
    }
    _removeAllSchemas(Q, X) {
      for (let Y in Q) {
        let $ = Q[Y];
        if (!X || X.test(Y)) {
          if (typeof $ == "string")
            delete Q[Y];
          else if ($ && !$.meta)
            this._cache.delete($.schema), delete Q[Y];
        }
      }
    }
    _addSchema(Q, X, Y, $ = this.opts.validateSchema, J = this.opts.addUsedSchema) {
      let W, { schemaId: G } = this.opts;
      if (typeof Q == "object")
        W = Q[G];
      else if (this.opts.jtd)
        throw Error("schema must be object");
      else if (typeof Q != "boolean")
        throw Error("schema must be object or boolean");
      let H = this._cache.get(Q);
      if (H !== undefined)
        return H;
      Y = (0, P4.normalizeId)(W || Y);
      let B = P4.getSchemaRefs.call(this, Q, Y);
      if (H = new E4.SchemaEnv({ schema: Q, schemaId: G, meta: X, baseId: Y, localRefs: B }), this._cache.set(H.schema, H), J && !Y.startsWith("#")) {
        if (Y)
          this._checkUnique(Y);
        this.refs[Y] = H;
      }
      if ($)
        this.validateSchema(Q, true);
      return H;
    }
    _checkUnique(Q) {
      if (this.schemas[Q] || this.refs[Q])
        throw Error(`schema with key or id "${Q}" already exists`);
    }
    _compileSchemaEnv(Q) {
      if (Q.meta)
        this._compileMetaSchema(Q);
      else
        E4.compileSchema.call(this, Q);
      if (!Q.validate)
        throw Error("ajv implementation error");
      return Q.validate;
    }
    _compileMetaSchema(Q) {
      let X = this.opts;
      this.opts = this._metaOpts;
      try {
        E4.compileSchema.call(this, Q);
      } finally {
        this.opts = X;
      }
    }
  }
  qQ.ValidationError = oj.default;
  qQ.MissingRefError = VB.default;
  C1.default = qQ;
  function zB(Q, X, Y, $ = "error") {
    for (let J in Q) {
      let W = J;
      if (W in X)
        this.logger[$](`${Y}: option ${J}. ${Q[W]}`);
    }
  }
  function KB(Q) {
    return Q = (0, P4.normalizeId)(Q), this.schemas[Q] || this.refs[Q];
  }
  function $R() {
    let Q = this.opts.schemas;
    if (!Q)
      return;
    if (Array.isArray(Q))
      this.addSchema(Q);
    else
      for (let X in Q)
        this.addSchema(Q[X], X);
  }
  function JR() {
    for (let Q in this.opts.formats) {
      let X = this.opts.formats[Q];
      if (X)
        this.addFormat(Q, X);
    }
  }
  function WR(Q) {
    if (Array.isArray(Q)) {
      this.addVocabulary(Q);
      return;
    }
    this.logger.warn("keywords option as map is deprecated, pass array");
    for (let X in Q) {
      let Y = Q[X];
      if (!Y.keyword)
        Y.keyword = X;
      this.addKeyword(Y);
    }
  }
  function GR() {
    let Q = { ...this.opts };
    for (let X of sj)
      delete Q[X];
    return Q;
  }
  var HR = { log() {}, warn() {}, error() {} };
  function BR(Q) {
    if (Q === false)
      return HR;
    if (Q === undefined)
      return console;
    if (Q.log && Q.warn && Q.error)
      return Q;
    throw Error("logger must implement log, warn and error methods");
  }
  var zR = /^[a-z_$][a-z0-9_$:-]*$/i;
  function KR(Q, X) {
    let { RULES: Y } = this;
    if ((0, B7.eachItem)(Q, ($) => {
      if (Y.keywords[$])
        throw Error(`Keyword ${$} is already defined`);
      if (!zR.test($))
        throw Error(`Keyword ${$} has invalid name`);
    }), !X)
      return;
    if (X.$data && !(("code" in X) || ("validate" in X)))
      throw Error('$data keyword must have "code" or "validate" function');
  }
  function H7(Q, X, Y) {
    var $;
    let J = X === null || X === undefined ? undefined : X.post;
    if (Y && J)
      throw Error('keyword with "post" flag cannot have "type"');
    let { RULES: W } = this, G = J ? W.post : W.rules.find(({ type: B }) => B === Y);
    if (!G)
      G = { type: Y, rules: [] }, W.rules.push(G);
    if (W.keywords[Q] = true, !X)
      return;
    let H = { keyword: Q, definition: { ...X, type: (0, VQ.getJSONTypes)(X.type), schemaType: (0, VQ.getJSONTypes)(X.schemaType) } };
    if (X.before)
      VR.call(this, G, H, X.before);
    else
      G.rules.push(H);
    W.all[Q] = H, ($ = X.implements) === null || $ === undefined || $.forEach((B) => this.addKeyword(B));
  }
  function VR(Q, X, Y) {
    let $ = Q.rules.findIndex((J) => J.keyword === Y);
    if ($ >= 0)
      Q.rules.splice($, 0, X);
    else
      Q.rules.push(X), this.logger.warn(`rule ${Y} is not defined`);
  }
  function qR(Q) {
    let { metaSchema: X } = Q;
    if (X === undefined)
      return;
    if (Q.$data && this.opts.$data)
      X = UB(X);
    Q.validateSchema = this.compile(X, true);
  }
  var UR = { $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#" };
  function UB(Q) {
    return { anyOf: [Q, UR] };
  }
});
var OB = E((FB) => {
  Object.defineProperty(FB, "__esModule", { value: true });
  var OR = { keyword: "id", code() {
    throw Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID');
  } };
  FB.default = OR;
});
var jB = E((wB) => {
  Object.defineProperty(wB, "__esModule", { value: true });
  wB.callRef = wB.getValidate = undefined;
  var DR = R4(), NB = t0(), f0 = c(), A9 = P1(), DB = HQ(), UQ = a(), MR = { keyword: "$ref", schemaType: "string", code(Q) {
    let { gen: X, schema: Y, it: $ } = Q, { baseId: J, schemaEnv: W, validateName: G, opts: H, self: B } = $, { root: z } = W;
    if ((Y === "#" || Y === "#/") && J === z.baseId)
      return q();
    let K = DB.resolveRef.call(B, z, J, Y);
    if (K === undefined)
      throw new DR.default($.opts.uriResolver, J, Y);
    if (K instanceof DB.SchemaEnv)
      return U(K);
    return V(K);
    function q() {
      if (W === z)
        return LQ(Q, G, W, W.$async);
      let L = X.scopeValue("root", { ref: z });
      return LQ(Q, f0._`${L}.validate`, z, z.$async);
    }
    function U(L) {
      let F = MB(Q, L);
      LQ(Q, F, L, L.$async);
    }
    function V(L) {
      let F = X.scopeValue("schema", H.code.source === true ? { ref: L, code: (0, f0.stringify)(L) } : { ref: L }), M = X.name("valid"), N = Q.subschema({ schema: L, dataTypes: [], schemaPath: f0.nil, topSchemaRef: F, errSchemaPath: Y }, M);
      Q.mergeEvaluated(N), Q.ok(M);
    }
  } };
  function MB(Q, X) {
    let { gen: Y } = Q;
    return X.validate ? Y.scopeValue("validate", { ref: X.validate }) : f0._`${Y.scopeValue("wrapper", { ref: X })}.validate`;
  }
  wB.getValidate = MB;
  function LQ(Q, X, Y, $) {
    let { gen: J, it: W } = Q, { allErrors: G, schemaEnv: H, opts: B } = W, z = B.passContext ? A9.default.this : f0.nil;
    if ($)
      K();
    else
      q();
    function K() {
      if (!H.$async)
        throw Error("async schema referenced by sync schema");
      let L = J.let("valid");
      J.try(() => {
        if (J.code(f0._`await ${(0, NB.callValidateCode)(Q, X, z)}`), V(X), !G)
          J.assign(L, true);
      }, (F) => {
        if (J.if(f0._`!(${F} instanceof ${W.ValidationError})`, () => J.throw(F)), U(F), !G)
          J.assign(L, false);
      }), Q.ok(L);
    }
    function q() {
      Q.result((0, NB.callValidateCode)(Q, X, z), () => V(X), () => U(X));
    }
    function U(L) {
      let F = f0._`${L}.errors`;
      J.assign(A9.default.vErrors, f0._`${A9.default.vErrors} === null ? ${F} : ${A9.default.vErrors}.concat(${F})`), J.assign(A9.default.errors, f0._`${A9.default.vErrors}.length`);
    }
    function V(L) {
      var F;
      if (!W.opts.unevaluated)
        return;
      let M = (F = Y === null || Y === undefined ? undefined : Y.validate) === null || F === undefined ? undefined : F.evaluated;
      if (W.props !== true)
        if (M && !M.dynamicProps) {
          if (M.props !== undefined)
            W.props = UQ.mergeEvaluated.props(J, M.props, W.props);
        } else {
          let N = J.var("props", f0._`${L}.evaluated.props`);
          W.props = UQ.mergeEvaluated.props(J, N, W.props, f0.Name);
        }
      if (W.items !== true)
        if (M && !M.dynamicItems) {
          if (M.items !== undefined)
            W.items = UQ.mergeEvaluated.items(J, M.items, W.items);
        } else {
          let N = J.var("items", f0._`${L}.evaluated.items`);
          W.items = UQ.mergeEvaluated.items(J, N, W.items, f0.Name);
        }
    }
  }
  wB.callRef = LQ;
  wB.default = MR;
});
var IB = E((RB) => {
  Object.defineProperty(RB, "__esModule", { value: true });
  var jR = OB(), RR = jB(), IR = ["$schema", "$id", "$defs", "$vocabulary", { keyword: "$comment" }, "definitions", jR.default, RR.default];
  RB.default = IR;
});
var EB = E((bB) => {
  Object.defineProperty(bB, "__esModule", { value: true });
  var FQ = c(), Q6 = FQ.operators, OQ = { maximum: { okStr: "<=", ok: Q6.LTE, fail: Q6.GT }, minimum: { okStr: ">=", ok: Q6.GTE, fail: Q6.LT }, exclusiveMaximum: { okStr: "<", ok: Q6.LT, fail: Q6.GTE }, exclusiveMinimum: { okStr: ">", ok: Q6.GT, fail: Q6.LTE } }, ER = { message: ({ keyword: Q, schemaCode: X }) => FQ.str`must be ${OQ[Q].okStr} ${X}`, params: ({ keyword: Q, schemaCode: X }) => FQ._`{comparison: ${OQ[Q].okStr}, limit: ${X}}` }, PR = { keyword: Object.keys(OQ), type: "number", schemaType: "number", $data: true, error: ER, code(Q) {
    let { keyword: X, data: Y, schemaCode: $ } = Q;
    Q.fail$data(FQ._`${Y} ${OQ[X].fail} ${$} || isNaN(${Y})`);
  } };
  bB.default = PR;
});
var ZB = E((PB) => {
  Object.defineProperty(PB, "__esModule", { value: true });
  var Z4 = c(), SR = { message: ({ schemaCode: Q }) => Z4.str`must be multiple of ${Q}`, params: ({ schemaCode: Q }) => Z4._`{multipleOf: ${Q}}` }, CR = { keyword: "multipleOf", type: "number", schemaType: "number", $data: true, error: SR, code(Q) {
    let { gen: X, data: Y, schemaCode: $, it: J } = Q, W = J.opts.multipleOfPrecision, G = X.let("res"), H = W ? Z4._`Math.abs(Math.round(${G}) - ${G}) > 1e-${W}` : Z4._`${G} !== parseInt(${G})`;
    Q.fail$data(Z4._`(${$} === 0 || (${G} = ${Y}/${$}, ${H}))`);
  } };
  PB.default = CR;
});
var _B = E((CB) => {
  Object.defineProperty(CB, "__esModule", { value: true });
  function SB(Q) {
    let X = Q.length, Y = 0, $ = 0, J;
    while ($ < X)
      if (Y++, J = Q.charCodeAt($++), J >= 55296 && J <= 56319 && $ < X) {
        if (J = Q.charCodeAt($), (J & 64512) === 56320)
          $++;
      }
    return Y;
  }
  CB.default = SB;
  SB.code = 'require("ajv/dist/runtime/ucs2length").default';
});
var vB = E((kB) => {
  Object.defineProperty(kB, "__esModule", { value: true });
  var E6 = c(), vR = a(), TR = _B(), xR = { message({ keyword: Q, schemaCode: X }) {
    let Y = Q === "maxLength" ? "more" : "fewer";
    return E6.str`must NOT have ${Y} than ${X} characters`;
  }, params: ({ schemaCode: Q }) => E6._`{limit: ${Q}}` }, yR = { keyword: ["maxLength", "minLength"], type: "string", schemaType: "number", $data: true, error: xR, code(Q) {
    let { keyword: X, data: Y, schemaCode: $, it: J } = Q, W = X === "maxLength" ? E6.operators.GT : E6.operators.LT, G = J.opts.unicode === false ? E6._`${Y}.length` : E6._`${(0, vR.useFunc)(Q.gen, TR.default)}(${Y})`;
    Q.fail$data(E6._`${G} ${W} ${$}`);
  } };
  kB.default = yR;
});
var xB = E((TB) => {
  Object.defineProperty(TB, "__esModule", { value: true });
  var hR = t0(), NQ = c(), fR = { message: ({ schemaCode: Q }) => NQ.str`must match pattern "${Q}"`, params: ({ schemaCode: Q }) => NQ._`{pattern: ${Q}}` }, uR = { keyword: "pattern", type: "string", schemaType: "string", $data: true, error: fR, code(Q) {
    let { data: X, $data: Y, schema: $, schemaCode: J, it: W } = Q, G = W.opts.unicodeRegExp ? "u" : "", H = Y ? NQ._`(new RegExp(${J}, ${G}))` : (0, hR.usePattern)(Q, $);
    Q.fail$data(NQ._`!${H}.test(${X})`);
  } };
  TB.default = uR;
});
var gB = E((yB) => {
  Object.defineProperty(yB, "__esModule", { value: true });
  var S4 = c(), lR = { message({ keyword: Q, schemaCode: X }) {
    let Y = Q === "maxProperties" ? "more" : "fewer";
    return S4.str`must NOT have ${Y} than ${X} properties`;
  }, params: ({ schemaCode: Q }) => S4._`{limit: ${Q}}` }, cR = { keyword: ["maxProperties", "minProperties"], type: "object", schemaType: "number", $data: true, error: lR, code(Q) {
    let { keyword: X, data: Y, schemaCode: $ } = Q, J = X === "maxProperties" ? S4.operators.GT : S4.operators.LT;
    Q.fail$data(S4._`Object.keys(${Y}).length ${J} ${$}`);
  } };
  yB.default = cR;
});
var fB = E((hB) => {
  Object.defineProperty(hB, "__esModule", { value: true });
  var C4 = t0(), _4 = c(), dR = a(), iR = { message: ({ params: { missingProperty: Q } }) => _4.str`must have required property '${Q}'`, params: ({ params: { missingProperty: Q } }) => _4._`{missingProperty: ${Q}}` }, nR = { keyword: "required", type: "object", schemaType: "array", $data: true, error: iR, code(Q) {
    let { gen: X, schema: Y, schemaCode: $, data: J, $data: W, it: G } = Q, { opts: H } = G;
    if (!W && Y.length === 0)
      return;
    let B = Y.length >= H.loopRequired;
    if (G.allErrors)
      z();
    else
      K();
    if (H.strictRequired) {
      let V = Q.parentSchema.properties, { definedProperties: L } = Q.it;
      for (let F of Y)
        if ((V === null || V === undefined ? undefined : V[F]) === undefined && !L.has(F)) {
          let M = G.schemaEnv.baseId + G.errSchemaPath, N = `required property "${F}" is not defined at "${M}" (strictRequired)`;
          (0, dR.checkStrictMode)(G, N, G.opts.strictRequired);
        }
    }
    function z() {
      if (B || W)
        Q.block$data(_4.nil, q);
      else
        for (let V of Y)
          (0, C4.checkReportMissingProp)(Q, V);
    }
    function K() {
      let V = X.let("missing");
      if (B || W) {
        let L = X.let("valid", true);
        Q.block$data(L, () => U(V, L)), Q.ok(L);
      } else
        X.if((0, C4.checkMissingProp)(Q, Y, V)), (0, C4.reportMissingProp)(Q, V), X.else();
    }
    function q() {
      X.forOf("prop", $, (V) => {
        Q.setParams({ missingProperty: V }), X.if((0, C4.noPropertyInData)(X, J, V, H.ownProperties), () => Q.error());
      });
    }
    function U(V, L) {
      Q.setParams({ missingProperty: V }), X.forOf(V, $, () => {
        X.assign(L, (0, C4.propertyInData)(X, J, V, H.ownProperties)), X.if((0, _4.not)(L), () => {
          Q.error(), X.break();
        });
      }, _4.nil);
    }
  } };
  hB.default = nR;
});
var mB = E((uB) => {
  Object.defineProperty(uB, "__esModule", { value: true });
  var k4 = c(), rR = { message({ keyword: Q, schemaCode: X }) {
    let Y = Q === "maxItems" ? "more" : "fewer";
    return k4.str`must NOT have ${Y} than ${X} items`;
  }, params: ({ schemaCode: Q }) => k4._`{limit: ${Q}}` }, tR = { keyword: ["maxItems", "minItems"], type: "array", schemaType: "number", $data: true, error: rR, code(Q) {
    let { keyword: X, data: Y, schemaCode: $ } = Q, J = X === "maxItems" ? k4.operators.GT : k4.operators.LT;
    Q.fail$data(k4._`${Y}.length ${J} ${$}`);
  } };
  uB.default = tR;
});
var DQ = E((cB) => {
  Object.defineProperty(cB, "__esModule", { value: true });
  var lB = o$();
  lB.code = 'require("ajv/dist/runtime/equal").default';
  cB.default = lB;
});
var dB = E((pB) => {
  Object.defineProperty(pB, "__esModule", { value: true });
  var z7 = D4(), E0 = c(), eR = a(), QI = DQ(), XI = { message: ({ params: { i: Q, j: X } }) => E0.str`must NOT have duplicate items (items ## ${X} and ${Q} are identical)`, params: ({ params: { i: Q, j: X } }) => E0._`{i: ${Q}, j: ${X}}` }, YI = { keyword: "uniqueItems", type: "array", schemaType: "boolean", $data: true, error: XI, code(Q) {
    let { gen: X, data: Y, $data: $, schema: J, parentSchema: W, schemaCode: G, it: H } = Q;
    if (!$ && !J)
      return;
    let B = X.let("valid"), z = W.items ? (0, z7.getSchemaTypes)(W.items) : [];
    Q.block$data(B, K, E0._`${G} === false`), Q.ok(B);
    function K() {
      let L = X.let("i", E0._`${Y}.length`), F = X.let("j");
      Q.setParams({ i: L, j: F }), X.assign(B, true), X.if(E0._`${L} > 1`, () => (q() ? U : V)(L, F));
    }
    function q() {
      return z.length > 0 && !z.some((L) => L === "object" || L === "array");
    }
    function U(L, F) {
      let M = X.name("item"), N = (0, z7.checkDataTypes)(z, M, H.opts.strictNumbers, z7.DataType.Wrong), j = X.const("indices", E0._`{}`);
      X.for(E0._`;${L}--;`, () => {
        if (X.let(M, E0._`${Y}[${L}]`), X.if(N, E0._`continue`), z.length > 1)
          X.if(E0._`typeof ${M} == "string"`, E0._`${M} += "_"`);
        X.if(E0._`typeof ${j}[${M}] == "number"`, () => {
          X.assign(F, E0._`${j}[${M}]`), Q.error(), X.assign(B, false).break();
        }).code(E0._`${j}[${M}] = ${L}`);
      });
    }
    function V(L, F) {
      let M = (0, eR.useFunc)(X, QI.default), N = X.name("outer");
      X.label(N).for(E0._`;${L}--;`, () => X.for(E0._`${F} = ${L}; ${F}--;`, () => X.if(E0._`${M}(${Y}[${L}], ${Y}[${F}])`, () => {
        Q.error(), X.assign(B, false).break(N);
      })));
    }
  } };
  pB.default = YI;
});
var nB = E((iB) => {
  Object.defineProperty(iB, "__esModule", { value: true });
  var K7 = c(), JI = a(), WI = DQ(), GI = { message: "must be equal to constant", params: ({ schemaCode: Q }) => K7._`{allowedValue: ${Q}}` }, HI = { keyword: "const", $data: true, error: GI, code(Q) {
    let { gen: X, data: Y, $data: $, schemaCode: J, schema: W } = Q;
    if ($ || W && typeof W == "object")
      Q.fail$data(K7._`!${(0, JI.useFunc)(X, WI.default)}(${Y}, ${J})`);
    else
      Q.fail(K7._`${W} !== ${Y}`);
  } };
  iB.default = HI;
});
var rB = E((oB) => {
  Object.defineProperty(oB, "__esModule", { value: true });
  var v4 = c(), zI = a(), KI = DQ(), VI = { message: "must be equal to one of the allowed values", params: ({ schemaCode: Q }) => v4._`{allowedValues: ${Q}}` }, qI = { keyword: "enum", schemaType: "array", $data: true, error: VI, code(Q) {
    let { gen: X, data: Y, $data: $, schema: J, schemaCode: W, it: G } = Q;
    if (!$ && J.length === 0)
      throw Error("enum must have non-empty array");
    let H = J.length >= G.opts.loopEnum, B, z = () => B !== null && B !== undefined ? B : B = (0, zI.useFunc)(X, KI.default), K;
    if (H || $)
      K = X.let("valid"), Q.block$data(K, q);
    else {
      if (!Array.isArray(J))
        throw Error("ajv implementation error");
      let V = X.const("vSchema", W);
      K = (0, v4.or)(...J.map((L, F) => U(V, F)));
    }
    Q.pass(K);
    function q() {
      X.assign(K, false), X.forOf("v", W, (V) => X.if(v4._`${z()}(${Y}, ${V})`, () => X.assign(K, true).break()));
    }
    function U(V, L) {
      let F = J[L];
      return typeof F === "object" && F !== null ? v4._`${z()}(${Y}, ${V}[${L}])` : v4._`${Y} === ${F}`;
    }
  } };
  oB.default = qI;
});
var aB = E((tB) => {
  Object.defineProperty(tB, "__esModule", { value: true });
  var LI = EB(), FI = ZB(), OI = vB(), NI = xB(), DI = gB(), MI = fB(), wI = mB(), AI = dB(), jI = nB(), RI = rB(), II = [LI.default, FI.default, OI.default, NI.default, DI.default, MI.default, wI.default, AI.default, { keyword: "type", schemaType: ["string", "array"] }, { keyword: "nullable", schemaType: "boolean" }, jI.default, RI.default];
  tB.default = II;
});
var q7 = E((eB) => {
  Object.defineProperty(eB, "__esModule", { value: true });
  eB.validateAdditionalItems = undefined;
  var P6 = c(), V7 = a(), EI = { message: ({ params: { len: Q } }) => P6.str`must NOT have more than ${Q} items`, params: ({ params: { len: Q } }) => P6._`{limit: ${Q}}` }, PI = { keyword: "additionalItems", type: "array", schemaType: ["boolean", "object"], before: "uniqueItems", error: EI, code(Q) {
    let { parentSchema: X, it: Y } = Q, { items: $ } = X;
    if (!Array.isArray($)) {
      (0, V7.checkStrictMode)(Y, '"additionalItems" is ignored when "items" is not an array of schemas');
      return;
    }
    sB(Q, $);
  } };
  function sB(Q, X) {
    let { gen: Y, schema: $, data: J, keyword: W, it: G } = Q;
    G.items = true;
    let H = Y.const("len", P6._`${J}.length`);
    if ($ === false)
      Q.setParams({ len: X.length }), Q.pass(P6._`${H} <= ${X.length}`);
    else if (typeof $ == "object" && !(0, V7.alwaysValidSchema)(G, $)) {
      let z = Y.var("valid", P6._`${H} <= ${X.length}`);
      Y.if((0, P6.not)(z), () => B(z)), Q.ok(z);
    }
    function B(z) {
      Y.forRange("i", X.length, H, (K) => {
        if (Q.subschema({ keyword: W, dataProp: K, dataPropType: V7.Type.Num }, z), !G.allErrors)
          Y.if((0, P6.not)(z), () => Y.break());
      });
    }
  }
  eB.validateAdditionalItems = sB;
  eB.default = PI;
});
var U7 = E(($z) => {
  Object.defineProperty($z, "__esModule", { value: true });
  $z.validateTuple = undefined;
  var Xz = c(), MQ = a(), SI = t0(), CI = { keyword: "items", type: "array", schemaType: ["object", "array", "boolean"], before: "uniqueItems", code(Q) {
    let { schema: X, it: Y } = Q;
    if (Array.isArray(X))
      return Yz(Q, "additionalItems", X);
    if (Y.items = true, (0, MQ.alwaysValidSchema)(Y, X))
      return;
    Q.ok((0, SI.validateArray)(Q));
  } };
  function Yz(Q, X, Y = Q.schema) {
    let { gen: $, parentSchema: J, data: W, keyword: G, it: H } = Q;
    if (K(J), H.opts.unevaluated && Y.length && H.items !== true)
      H.items = MQ.mergeEvaluated.items($, Y.length, H.items);
    let B = $.name("valid"), z = $.const("len", Xz._`${W}.length`);
    Y.forEach((q, U) => {
      if ((0, MQ.alwaysValidSchema)(H, q))
        return;
      $.if(Xz._`${z} > ${U}`, () => Q.subschema({ keyword: G, schemaProp: U, dataProp: U }, B)), Q.ok(B);
    });
    function K(q) {
      let { opts: U, errSchemaPath: V } = H, L = Y.length, F = L === q.minItems && (L === q.maxItems || q[X] === false);
      if (U.strictTuples && !F) {
        let M = `"${G}" is ${L}-tuple, but minItems or maxItems/${X} are not specified or different at path "${V}"`;
        (0, MQ.checkStrictMode)(H, M, U.strictTuples);
      }
    }
  }
  $z.validateTuple = Yz;
  $z.default = CI;
});
var Gz = E((Wz) => {
  Object.defineProperty(Wz, "__esModule", { value: true });
  var kI = U7(), vI = { keyword: "prefixItems", type: "array", schemaType: ["array"], before: "uniqueItems", code: (Q) => (0, kI.validateTuple)(Q, "items") };
  Wz.default = vI;
});
var zz = E((Bz) => {
  Object.defineProperty(Bz, "__esModule", { value: true });
  var Hz = c(), xI = a(), yI = t0(), gI = q7(), hI = { message: ({ params: { len: Q } }) => Hz.str`must NOT have more than ${Q} items`, params: ({ params: { len: Q } }) => Hz._`{limit: ${Q}}` }, fI = { keyword: "items", type: "array", schemaType: ["object", "boolean"], before: "uniqueItems", error: hI, code(Q) {
    let { schema: X, parentSchema: Y, it: $ } = Q, { prefixItems: J } = Y;
    if ($.items = true, (0, xI.alwaysValidSchema)($, X))
      return;
    if (J)
      (0, gI.validateAdditionalItems)(Q, J);
    else
      Q.ok((0, yI.validateArray)(Q));
  } };
  Bz.default = fI;
});
var Vz = E((Kz) => {
  Object.defineProperty(Kz, "__esModule", { value: true });
  var a0 = c(), wQ = a(), mI = { message: ({ params: { min: Q, max: X } }) => X === undefined ? a0.str`must contain at least ${Q} valid item(s)` : a0.str`must contain at least ${Q} and no more than ${X} valid item(s)`, params: ({ params: { min: Q, max: X } }) => X === undefined ? a0._`{minContains: ${Q}}` : a0._`{minContains: ${Q}, maxContains: ${X}}` }, lI = { keyword: "contains", type: "array", schemaType: ["object", "boolean"], before: "uniqueItems", trackErrors: true, error: mI, code(Q) {
    let { gen: X, schema: Y, parentSchema: $, data: J, it: W } = Q, G, H, { minContains: B, maxContains: z } = $;
    if (W.opts.next)
      G = B === undefined ? 1 : B, H = z;
    else
      G = 1;
    let K = X.const("len", a0._`${J}.length`);
    if (Q.setParams({ min: G, max: H }), H === undefined && G === 0) {
      (0, wQ.checkStrictMode)(W, '"minContains" == 0 without "maxContains": "contains" keyword ignored');
      return;
    }
    if (H !== undefined && G > H) {
      (0, wQ.checkStrictMode)(W, '"minContains" > "maxContains" is always invalid'), Q.fail();
      return;
    }
    if ((0, wQ.alwaysValidSchema)(W, Y)) {
      let F = a0._`${K} >= ${G}`;
      if (H !== undefined)
        F = a0._`${F} && ${K} <= ${H}`;
      Q.pass(F);
      return;
    }
    W.items = true;
    let q = X.name("valid");
    if (H === undefined && G === 1)
      V(q, () => X.if(q, () => X.break()));
    else if (G === 0) {
      if (X.let(q, true), H !== undefined)
        X.if(a0._`${J}.length > 0`, U);
    } else
      X.let(q, false), U();
    Q.result(q, () => Q.reset());
    function U() {
      let F = X.name("_valid"), M = X.let("count", 0);
      V(F, () => X.if(F, () => L(M)));
    }
    function V(F, M) {
      X.forRange("i", 0, K, (N) => {
        Q.subschema({ keyword: "contains", dataProp: N, dataPropType: wQ.Type.Num, compositeRule: true }, F), M();
      });
    }
    function L(F) {
      if (X.code(a0._`${F}++`), H === undefined)
        X.if(a0._`${F} >= ${G}`, () => X.assign(q, true).break());
      else if (X.if(a0._`${F} > ${H}`, () => X.assign(q, false).break()), G === 1)
        X.assign(q, true);
      else
        X.if(a0._`${F} >= ${G}`, () => X.assign(q, true));
    }
  } };
  Kz.default = lI;
});
var Nz = E((Lz) => {
  Object.defineProperty(Lz, "__esModule", { value: true });
  Lz.validateSchemaDeps = Lz.validatePropertyDeps = Lz.error = undefined;
  var L7 = c(), pI = a(), T4 = t0();
  Lz.error = { message: ({ params: { property: Q, depsCount: X, deps: Y } }) => {
    let $ = X === 1 ? "property" : "properties";
    return L7.str`must have ${$} ${Y} when property ${Q} is present`;
  }, params: ({ params: { property: Q, depsCount: X, deps: Y, missingProperty: $ } }) => L7._`{property: ${Q},
    missingProperty: ${$},
    depsCount: ${X},
    deps: ${Y}}` };
  var dI = { keyword: "dependencies", type: "object", schemaType: "object", error: Lz.error, code(Q) {
    let [X, Y] = iI(Q);
    qz(Q, X), Uz(Q, Y);
  } };
  function iI({ schema: Q }) {
    let X = {}, Y = {};
    for (let $ in Q) {
      if ($ === "__proto__")
        continue;
      let J = Array.isArray(Q[$]) ? X : Y;
      J[$] = Q[$];
    }
    return [X, Y];
  }
  function qz(Q, X = Q.schema) {
    let { gen: Y, data: $, it: J } = Q;
    if (Object.keys(X).length === 0)
      return;
    let W = Y.let("missing");
    for (let G in X) {
      let H = X[G];
      if (H.length === 0)
        continue;
      let B = (0, T4.propertyInData)(Y, $, G, J.opts.ownProperties);
      if (Q.setParams({ property: G, depsCount: H.length, deps: H.join(", ") }), J.allErrors)
        Y.if(B, () => {
          for (let z of H)
            (0, T4.checkReportMissingProp)(Q, z);
        });
      else
        Y.if(L7._`${B} && (${(0, T4.checkMissingProp)(Q, H, W)})`), (0, T4.reportMissingProp)(Q, W), Y.else();
    }
  }
  Lz.validatePropertyDeps = qz;
  function Uz(Q, X = Q.schema) {
    let { gen: Y, data: $, keyword: J, it: W } = Q, G = Y.name("valid");
    for (let H in X) {
      if ((0, pI.alwaysValidSchema)(W, X[H]))
        continue;
      Y.if((0, T4.propertyInData)(Y, $, H, W.opts.ownProperties), () => {
        let B = Q.subschema({ keyword: J, schemaProp: H }, G);
        Q.mergeValidEvaluated(B, G);
      }, () => Y.var(G, true)), Q.ok(G);
    }
  }
  Lz.validateSchemaDeps = Uz;
  Lz.default = dI;
});
var wz = E((Mz) => {
  Object.defineProperty(Mz, "__esModule", { value: true });
  var Dz = c(), rI = a(), tI = { message: "property name must be valid", params: ({ params: Q }) => Dz._`{propertyName: ${Q.propertyName}}` }, aI = { keyword: "propertyNames", type: "object", schemaType: ["object", "boolean"], error: tI, code(Q) {
    let { gen: X, schema: Y, data: $, it: J } = Q;
    if ((0, rI.alwaysValidSchema)(J, Y))
      return;
    let W = X.name("valid");
    X.forIn("key", $, (G) => {
      Q.setParams({ propertyName: G }), Q.subschema({ keyword: "propertyNames", data: G, dataTypes: ["string"], propertyName: G, compositeRule: true }, W), X.if((0, Dz.not)(W), () => {
        if (Q.error(true), !J.allErrors)
          X.break();
      });
    }), Q.ok(W);
  } };
  Mz.default = aI;
});
var F7 = E((Az) => {
  Object.defineProperty(Az, "__esModule", { value: true });
  var AQ = t0(), z1 = c(), eI = P1(), jQ = a(), Q2 = { message: "must NOT have additional properties", params: ({ params: Q }) => z1._`{additionalProperty: ${Q.additionalProperty}}` }, X2 = { keyword: "additionalProperties", type: ["object"], schemaType: ["boolean", "object"], allowUndefined: true, trackErrors: true, error: Q2, code(Q) {
    let { gen: X, schema: Y, parentSchema: $, data: J, errsCount: W, it: G } = Q;
    if (!W)
      throw Error("ajv implementation error");
    let { allErrors: H, opts: B } = G;
    if (G.props = true, B.removeAdditional !== "all" && (0, jQ.alwaysValidSchema)(G, Y))
      return;
    let z = (0, AQ.allSchemaProperties)($.properties), K = (0, AQ.allSchemaProperties)($.patternProperties);
    q(), Q.ok(z1._`${W} === ${eI.default.errors}`);
    function q() {
      X.forIn("key", J, (M) => {
        if (!z.length && !K.length)
          L(M);
        else
          X.if(U(M), () => L(M));
      });
    }
    function U(M) {
      let N;
      if (z.length > 8) {
        let j = (0, jQ.schemaRefOrVal)(G, $.properties, "properties");
        N = (0, AQ.isOwnProperty)(X, j, M);
      } else if (z.length)
        N = (0, z1.or)(...z.map((j) => z1._`${M} === ${j}`));
      else
        N = z1.nil;
      if (K.length)
        N = (0, z1.or)(N, ...K.map((j) => z1._`${(0, AQ.usePattern)(Q, j)}.test(${M})`));
      return (0, z1.not)(N);
    }
    function V(M) {
      X.code(z1._`delete ${J}[${M}]`);
    }
    function L(M) {
      if (B.removeAdditional === "all" || B.removeAdditional && Y === false) {
        V(M);
        return;
      }
      if (Y === false) {
        if (Q.setParams({ additionalProperty: M }), Q.error(), !H)
          X.break();
        return;
      }
      if (typeof Y == "object" && !(0, jQ.alwaysValidSchema)(G, Y)) {
        let N = X.name("valid");
        if (B.removeAdditional === "failing")
          F(M, N, false), X.if((0, z1.not)(N), () => {
            Q.reset(), V(M);
          });
        else if (F(M, N), !H)
          X.if((0, z1.not)(N), () => X.break());
      }
    }
    function F(M, N, j) {
      let R = { keyword: "additionalProperties", dataProp: M, dataPropType: jQ.Type.Str };
      if (j === false)
        Object.assign(R, { compositeRule: true, createErrors: false, allErrors: false });
      Q.subschema(R, N);
    }
  } };
  Az.default = X2;
});
var bz = E((Iz) => {
  Object.defineProperty(Iz, "__esModule", { value: true });
  var $2 = j4(), jz = t0(), O7 = a(), Rz = F7(), J2 = { keyword: "properties", type: "object", schemaType: "object", code(Q) {
    let { gen: X, schema: Y, parentSchema: $, data: J, it: W } = Q;
    if (W.opts.removeAdditional === "all" && $.additionalProperties === undefined)
      Rz.default.code(new $2.KeywordCxt(W, Rz.default, "additionalProperties"));
    let G = (0, jz.allSchemaProperties)(Y);
    for (let q of G)
      W.definedProperties.add(q);
    if (W.opts.unevaluated && G.length && W.props !== true)
      W.props = O7.mergeEvaluated.props(X, (0, O7.toHash)(G), W.props);
    let H = G.filter((q) => !(0, O7.alwaysValidSchema)(W, Y[q]));
    if (H.length === 0)
      return;
    let B = X.name("valid");
    for (let q of H) {
      if (z(q))
        K(q);
      else {
        if (X.if((0, jz.propertyInData)(X, J, q, W.opts.ownProperties)), K(q), !W.allErrors)
          X.else().var(B, true);
        X.endIf();
      }
      Q.it.definedProperties.add(q), Q.ok(B);
    }
    function z(q) {
      return W.opts.useDefaults && !W.compositeRule && Y[q].default !== undefined;
    }
    function K(q) {
      Q.subschema({ keyword: "properties", schemaProp: q, dataProp: q }, B);
    }
  } };
  Iz.default = J2;
});
var Cz = E((Sz) => {
  Object.defineProperty(Sz, "__esModule", { value: true });
  var Ez = t0(), RQ = c(), Pz = a(), Zz = a(), G2 = { keyword: "patternProperties", type: "object", schemaType: "object", code(Q) {
    let { gen: X, schema: Y, data: $, parentSchema: J, it: W } = Q, { opts: G } = W, H = (0, Ez.allSchemaProperties)(Y), B = H.filter((F) => (0, Pz.alwaysValidSchema)(W, Y[F]));
    if (H.length === 0 || B.length === H.length && (!W.opts.unevaluated || W.props === true))
      return;
    let z = G.strictSchema && !G.allowMatchingProperties && J.properties, K = X.name("valid");
    if (W.props !== true && !(W.props instanceof RQ.Name))
      W.props = (0, Zz.evaluatedPropsToName)(X, W.props);
    let { props: q } = W;
    U();
    function U() {
      for (let F of H) {
        if (z)
          V(F);
        if (W.allErrors)
          L(F);
        else
          X.var(K, true), L(F), X.if(K);
      }
    }
    function V(F) {
      for (let M in z)
        if (new RegExp(F).test(M))
          (0, Pz.checkStrictMode)(W, `property ${M} matches pattern ${F} (use allowMatchingProperties)`);
    }
    function L(F) {
      X.forIn("key", $, (M) => {
        X.if(RQ._`${(0, Ez.usePattern)(Q, F)}.test(${M})`, () => {
          let N = B.includes(F);
          if (!N)
            Q.subschema({ keyword: "patternProperties", schemaProp: F, dataProp: M, dataPropType: Zz.Type.Str }, K);
          if (W.opts.unevaluated && q !== true)
            X.assign(RQ._`${q}[${M}]`, true);
          else if (!N && !W.allErrors)
            X.if((0, RQ.not)(K), () => X.break());
        });
      });
    }
  } };
  Sz.default = G2;
});
var kz = E((_z) => {
  Object.defineProperty(_z, "__esModule", { value: true });
  var B2 = a(), z2 = { keyword: "not", schemaType: ["object", "boolean"], trackErrors: true, code(Q) {
    let { gen: X, schema: Y, it: $ } = Q;
    if ((0, B2.alwaysValidSchema)($, Y)) {
      Q.fail();
      return;
    }
    let J = X.name("valid");
    Q.subschema({ keyword: "not", compositeRule: true, createErrors: false, allErrors: false }, J), Q.failResult(J, () => Q.reset(), () => Q.error());
  }, error: { message: "must NOT be valid" } };
  _z.default = z2;
});
var Tz = E((vz) => {
  Object.defineProperty(vz, "__esModule", { value: true });
  var V2 = t0(), q2 = { keyword: "anyOf", schemaType: "array", trackErrors: true, code: V2.validateUnion, error: { message: "must match a schema in anyOf" } };
  vz.default = q2;
});
var yz = E((xz) => {
  Object.defineProperty(xz, "__esModule", { value: true });
  var IQ = c(), L2 = a(), F2 = { message: "must match exactly one schema in oneOf", params: ({ params: Q }) => IQ._`{passingSchemas: ${Q.passing}}` }, O2 = { keyword: "oneOf", schemaType: "array", trackErrors: true, error: F2, code(Q) {
    let { gen: X, schema: Y, parentSchema: $, it: J } = Q;
    if (!Array.isArray(Y))
      throw Error("ajv implementation error");
    if (J.opts.discriminator && $.discriminator)
      return;
    let W = Y, G = X.let("valid", false), H = X.let("passing", null), B = X.name("_valid");
    Q.setParams({ passing: H }), X.block(z), Q.result(G, () => Q.reset(), () => Q.error(true));
    function z() {
      W.forEach((K, q) => {
        let U;
        if ((0, L2.alwaysValidSchema)(J, K))
          X.var(B, true);
        else
          U = Q.subschema({ keyword: "oneOf", schemaProp: q, compositeRule: true }, B);
        if (q > 0)
          X.if(IQ._`${B} && ${G}`).assign(G, false).assign(H, IQ._`[${H}, ${q}]`).else();
        X.if(B, () => {
          if (X.assign(G, true), X.assign(H, q), U)
            Q.mergeEvaluated(U, IQ.Name);
        });
      });
    }
  } };
  xz.default = O2;
});
var hz = E((gz) => {
  Object.defineProperty(gz, "__esModule", { value: true });
  var D2 = a(), M2 = { keyword: "allOf", schemaType: "array", code(Q) {
    let { gen: X, schema: Y, it: $ } = Q;
    if (!Array.isArray(Y))
      throw Error("ajv implementation error");
    let J = X.name("valid");
    Y.forEach((W, G) => {
      if ((0, D2.alwaysValidSchema)($, W))
        return;
      let H = Q.subschema({ keyword: "allOf", schemaProp: G }, J);
      Q.ok(J), Q.mergeEvaluated(H);
    });
  } };
  gz.default = M2;
});
var lz = E((mz) => {
  Object.defineProperty(mz, "__esModule", { value: true });
  var bQ = c(), uz = a(), A2 = { message: ({ params: Q }) => bQ.str`must match "${Q.ifClause}" schema`, params: ({ params: Q }) => bQ._`{failingKeyword: ${Q.ifClause}}` }, j2 = { keyword: "if", schemaType: ["object", "boolean"], trackErrors: true, error: A2, code(Q) {
    let { gen: X, parentSchema: Y, it: $ } = Q;
    if (Y.then === undefined && Y.else === undefined)
      (0, uz.checkStrictMode)($, '"if" without "then" and "else" is ignored');
    let J = fz($, "then"), W = fz($, "else");
    if (!J && !W)
      return;
    let G = X.let("valid", true), H = X.name("_valid");
    if (B(), Q.reset(), J && W) {
      let K = X.let("ifClause");
      Q.setParams({ ifClause: K }), X.if(H, z("then", K), z("else", K));
    } else if (J)
      X.if(H, z("then"));
    else
      X.if((0, bQ.not)(H), z("else"));
    Q.pass(G, () => Q.error(true));
    function B() {
      let K = Q.subschema({ keyword: "if", compositeRule: true, createErrors: false, allErrors: false }, H);
      Q.mergeEvaluated(K);
    }
    function z(K, q) {
      return () => {
        let U = Q.subschema({ keyword: K }, H);
        if (X.assign(G, H), Q.mergeValidEvaluated(U, G), q)
          X.assign(q, bQ._`${K}`);
        else
          Q.setParams({ ifClause: K });
      };
    }
  } };
  function fz(Q, X) {
    let Y = Q.schema[X];
    return Y !== undefined && !(0, uz.alwaysValidSchema)(Q, Y);
  }
  mz.default = j2;
});
var pz = E((cz) => {
  Object.defineProperty(cz, "__esModule", { value: true });
  var I2 = a(), b2 = { keyword: ["then", "else"], schemaType: ["object", "boolean"], code({ keyword: Q, parentSchema: X, it: Y }) {
    if (X.if === undefined)
      (0, I2.checkStrictMode)(Y, `"${Q}" without "if" is ignored`);
  } };
  cz.default = b2;
});
var iz = E((dz) => {
  Object.defineProperty(dz, "__esModule", { value: true });
  var P2 = q7(), Z2 = Gz(), S2 = U7(), C2 = zz(), _2 = Vz(), k2 = Nz(), v2 = wz(), T2 = F7(), x2 = bz(), y2 = Cz(), g2 = kz(), h2 = Tz(), f2 = yz(), u2 = hz(), m2 = lz(), l2 = pz();
  function c2(Q = false) {
    let X = [g2.default, h2.default, f2.default, u2.default, m2.default, l2.default, v2.default, T2.default, k2.default, x2.default, y2.default];
    if (Q)
      X.push(Z2.default, C2.default);
    else
      X.push(P2.default, S2.default);
    return X.push(_2.default), X;
  }
  dz.default = c2;
});
var oz = E((nz) => {
  Object.defineProperty(nz, "__esModule", { value: true });
  var N0 = c(), d2 = { message: ({ schemaCode: Q }) => N0.str`must match format "${Q}"`, params: ({ schemaCode: Q }) => N0._`{format: ${Q}}` }, i2 = { keyword: "format", type: ["number", "string"], schemaType: "string", $data: true, error: d2, code(Q, X) {
    let { gen: Y, data: $, $data: J, schema: W, schemaCode: G, it: H } = Q, { opts: B, errSchemaPath: z, schemaEnv: K, self: q } = H;
    if (!B.validateFormats)
      return;
    if (J)
      U();
    else
      V();
    function U() {
      let L = Y.scopeValue("formats", { ref: q.formats, code: B.code.formats }), F = Y.const("fDef", N0._`${L}[${G}]`), M = Y.let("fType"), N = Y.let("format");
      Y.if(N0._`typeof ${F} == "object" && !(${F} instanceof RegExp)`, () => Y.assign(M, N0._`${F}.type || "string"`).assign(N, N0._`${F}.validate`), () => Y.assign(M, N0._`"string"`).assign(N, F)), Q.fail$data((0, N0.or)(j(), R()));
      function j() {
        if (B.strictSchema === false)
          return N0.nil;
        return N0._`${G} && !${N}`;
      }
      function R() {
        let C = K.$async ? N0._`(${F}.async ? await ${N}(${$}) : ${N}(${$}))` : N0._`${N}(${$})`, Z = N0._`(typeof ${N} == "function" ? ${C} : ${N}.test(${$}))`;
        return N0._`${N} && ${N} !== true && ${M} === ${X} && !${Z}`;
      }
    }
    function V() {
      let L = q.formats[W];
      if (!L) {
        j();
        return;
      }
      if (L === true)
        return;
      let [F, M, N] = R(L);
      if (F === X)
        Q.pass(C());
      function j() {
        if (B.strictSchema === false) {
          q.logger.warn(Z());
          return;
        }
        throw Error(Z());
        function Z() {
          return `unknown format "${W}" ignored in schema at path "${z}"`;
        }
      }
      function R(Z) {
        let X0 = Z instanceof RegExp ? (0, N0.regexpCode)(Z) : B.code.formats ? N0._`${B.code.formats}${(0, N0.getProperty)(W)}` : undefined, O0 = Y.scopeValue("formats", { key: W, ref: Z, code: X0 });
        if (typeof Z == "object" && !(Z instanceof RegExp))
          return [Z.type || "string", Z.validate, N0._`${O0}.validate`];
        return ["string", Z, O0];
      }
      function C() {
        if (typeof L == "object" && !(L instanceof RegExp) && L.async) {
          if (!K.$async)
            throw Error("async format in sync schema");
          return N0._`await ${N}(${$})`;
        }
        return typeof M == "function" ? N0._`${N}(${$})` : N0._`${N}.test(${$})`;
      }
    }
  } };
  nz.default = i2;
});
var tz = E((rz) => {
  Object.defineProperty(rz, "__esModule", { value: true });
  var o2 = oz(), r2 = [o2.default];
  rz.default = r2;
});
var ez = E((az) => {
  Object.defineProperty(az, "__esModule", { value: true });
  az.contentVocabulary = az.metadataVocabulary = undefined;
  az.metadataVocabulary = ["title", "description", "default", "deprecated", "readOnly", "writeOnly", "examples"];
  az.contentVocabulary = ["contentMediaType", "contentEncoding", "contentSchema"];
});
var YK = E((XK) => {
  Object.defineProperty(XK, "__esModule", { value: true });
  var s2 = IB(), e2 = aB(), Qb = iz(), Xb = tz(), QK = ez(), Yb = [s2.default, e2.default, (0, Qb.default)(), Xb.default, QK.metadataVocabulary, QK.contentVocabulary];
  XK.default = Yb;
});
var GK = E((JK) => {
  Object.defineProperty(JK, "__esModule", { value: true });
  JK.DiscrError = undefined;
  var $K;
  (function(Q) {
    Q.Tag = "tag", Q.Mapping = "mapping";
  })($K || (JK.DiscrError = $K = {}));
});
var zK = E((BK) => {
  Object.defineProperty(BK, "__esModule", { value: true });
  var j9 = c(), N7 = GK(), HK = HQ(), Jb = R4(), Wb = a(), Gb = { message: ({ params: { discrError: Q, tagName: X } }) => Q === N7.DiscrError.Tag ? `tag "${X}" must be string` : `value of tag "${X}" must be in oneOf`, params: ({ params: { discrError: Q, tag: X, tagName: Y } }) => j9._`{error: ${Q}, tag: ${Y}, tagValue: ${X}}` }, Hb = { keyword: "discriminator", type: "object", schemaType: "object", error: Gb, code(Q) {
    let { gen: X, data: Y, schema: $, parentSchema: J, it: W } = Q, { oneOf: G } = J;
    if (!W.opts.discriminator)
      throw Error("discriminator: requires discriminator option");
    let H = $.propertyName;
    if (typeof H != "string")
      throw Error("discriminator: requires propertyName");
    if ($.mapping)
      throw Error("discriminator: mapping is not supported");
    if (!G)
      throw Error("discriminator: requires oneOf keyword");
    let B = X.let("valid", false), z = X.const("tag", j9._`${Y}${(0, j9.getProperty)(H)}`);
    X.if(j9._`typeof ${z} == "string"`, () => K(), () => Q.error(false, { discrError: N7.DiscrError.Tag, tag: z, tagName: H })), Q.ok(B);
    function K() {
      let V = U();
      X.if(false);
      for (let L in V)
        X.elseIf(j9._`${z} === ${L}`), X.assign(B, q(V[L]));
      X.else(), Q.error(false, { discrError: N7.DiscrError.Mapping, tag: z, tagName: H }), X.endIf();
    }
    function q(V) {
      let L = X.name("valid"), F = Q.subschema({ keyword: "oneOf", schemaProp: V }, L);
      return Q.mergeEvaluated(F, j9.Name), L;
    }
    function U() {
      var V;
      let L = {}, F = N(J), M = true;
      for (let C = 0;C < G.length; C++) {
        let Z = G[C];
        if ((Z === null || Z === undefined ? undefined : Z.$ref) && !(0, Wb.schemaHasRulesButRef)(Z, W.self.RULES)) {
          let O0 = Z.$ref;
          if (Z = HK.resolveRef.call(W.self, W.schemaEnv.root, W.baseId, O0), Z instanceof HK.SchemaEnv)
            Z = Z.schema;
          if (Z === undefined)
            throw new Jb.default(W.opts.uriResolver, W.baseId, O0);
        }
        let X0 = (V = Z === null || Z === undefined ? undefined : Z.properties) === null || V === undefined ? undefined : V[H];
        if (typeof X0 != "object")
          throw Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${H}"`);
        M = M && (F || N(Z)), j(X0, C);
      }
      if (!M)
        throw Error(`discriminator: "${H}" must be required`);
      return L;
      function N({ required: C }) {
        return Array.isArray(C) && C.includes(H);
      }
      function j(C, Z) {
        if (C.const)
          R(C.const, Z);
        else if (C.enum)
          for (let X0 of C.enum)
            R(X0, Z);
        else
          throw Error(`discriminator: "properties/${H}" must have "const" or "enum"`);
      }
      function R(C, Z) {
        if (typeof C != "string" || C in L)
          throw Error(`discriminator: "${H}" values must be unique strings`);
        L[C] = Z;
      }
    }
  } };
  BK.default = Hb;
});
var KK = E((Wy, zb) => {
  zb.exports = { $schema: "http://json-schema.org/draft-07/schema#", $id: "http://json-schema.org/draft-07/schema#", title: "Core schema meta-schema", definitions: { schemaArray: { type: "array", minItems: 1, items: { $ref: "#" } }, nonNegativeInteger: { type: "integer", minimum: 0 }, nonNegativeIntegerDefault0: { allOf: [{ $ref: "#/definitions/nonNegativeInteger" }, { default: 0 }] }, simpleTypes: { enum: ["array", "boolean", "integer", "null", "number", "object", "string"] }, stringArray: { type: "array", items: { type: "string" }, uniqueItems: true, default: [] } }, type: ["object", "boolean"], properties: { $id: { type: "string", format: "uri-reference" }, $schema: { type: "string", format: "uri" }, $ref: { type: "string", format: "uri-reference" }, $comment: { type: "string" }, title: { type: "string" }, description: { type: "string" }, default: true, readOnly: { type: "boolean", default: false }, examples: { type: "array", items: true }, multipleOf: { type: "number", exclusiveMinimum: 0 }, maximum: { type: "number" }, exclusiveMaximum: { type: "number" }, minimum: { type: "number" }, exclusiveMinimum: { type: "number" }, maxLength: { $ref: "#/definitions/nonNegativeInteger" }, minLength: { $ref: "#/definitions/nonNegativeIntegerDefault0" }, pattern: { type: "string", format: "regex" }, additionalItems: { $ref: "#" }, items: { anyOf: [{ $ref: "#" }, { $ref: "#/definitions/schemaArray" }], default: true }, maxItems: { $ref: "#/definitions/nonNegativeInteger" }, minItems: { $ref: "#/definitions/nonNegativeIntegerDefault0" }, uniqueItems: { type: "boolean", default: false }, contains: { $ref: "#" }, maxProperties: { $ref: "#/definitions/nonNegativeInteger" }, minProperties: { $ref: "#/definitions/nonNegativeIntegerDefault0" }, required: { $ref: "#/definitions/stringArray" }, additionalProperties: { $ref: "#" }, definitions: { type: "object", additionalProperties: { $ref: "#" }, default: {} }, properties: { type: "object", additionalProperties: { $ref: "#" }, default: {} }, patternProperties: { type: "object", additionalProperties: { $ref: "#" }, propertyNames: { format: "regex" }, default: {} }, dependencies: { type: "object", additionalProperties: { anyOf: [{ $ref: "#" }, { $ref: "#/definitions/stringArray" }] } }, propertyNames: { $ref: "#" }, const: true, enum: { type: "array", items: true, minItems: 1, uniqueItems: true }, type: { anyOf: [{ $ref: "#/definitions/simpleTypes" }, { type: "array", items: { $ref: "#/definitions/simpleTypes" }, minItems: 1, uniqueItems: true }] }, format: { type: "string" }, contentMediaType: { type: "string" }, contentEncoding: { type: "string" }, if: { $ref: "#" }, then: { $ref: "#" }, else: { $ref: "#" }, allOf: { $ref: "#/definitions/schemaArray" }, anyOf: { $ref: "#/definitions/schemaArray" }, oneOf: { $ref: "#/definitions/schemaArray" }, not: { $ref: "#" } }, default: true };
});
var M7 = E((u0, D7) => {
  Object.defineProperty(u0, "__esModule", { value: true });
  u0.MissingRefError = u0.ValidationError = u0.CodeGen = u0.Name = u0.nil = u0.stringify = u0.str = u0._ = u0.KeywordCxt = u0.Ajv = undefined;
  var Kb = LB(), Vb = YK(), qb = zK(), VK = KK(), Ub = ["/properties"], EQ = "http://json-schema.org/draft-07/schema";

  class x4 extends Kb.default {
    _addVocabularies() {
      if (super._addVocabularies(), Vb.default.forEach((Q) => this.addVocabulary(Q)), this.opts.discriminator)
        this.addKeyword(qb.default);
    }
    _addDefaultMetaSchema() {
      if (super._addDefaultMetaSchema(), !this.opts.meta)
        return;
      let Q = this.opts.$data ? this.$dataMetaSchema(VK, Ub) : VK;
      this.addMetaSchema(Q, EQ, false), this.refs["http://json-schema.org/schema"] = EQ;
    }
    defaultMeta() {
      return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(EQ) ? EQ : undefined);
    }
  }
  u0.Ajv = x4;
  D7.exports = u0 = x4;
  D7.exports.Ajv = x4;
  Object.defineProperty(u0, "__esModule", { value: true });
  u0.default = x4;
  var Lb = j4();
  Object.defineProperty(u0, "KeywordCxt", { enumerable: true, get: function() {
    return Lb.KeywordCxt;
  } });
  var R9 = c();
  Object.defineProperty(u0, "_", { enumerable: true, get: function() {
    return R9._;
  } });
  Object.defineProperty(u0, "str", { enumerable: true, get: function() {
    return R9.str;
  } });
  Object.defineProperty(u0, "stringify", { enumerable: true, get: function() {
    return R9.stringify;
  } });
  Object.defineProperty(u0, "nil", { enumerable: true, get: function() {
    return R9.nil;
  } });
  Object.defineProperty(u0, "Name", { enumerable: true, get: function() {
    return R9.Name;
  } });
  Object.defineProperty(u0, "CodeGen", { enumerable: true, get: function() {
    return R9.CodeGen;
  } });
  var Fb = WQ();
  Object.defineProperty(u0, "ValidationError", { enumerable: true, get: function() {
    return Fb.default;
  } });
  var Ob = R4();
  Object.defineProperty(u0, "MissingRefError", { enumerable: true, get: function() {
    return Ob.default;
  } });
});
var AK = E((MK) => {
  Object.defineProperty(MK, "__esModule", { value: true });
  MK.formatNames = MK.fastFormats = MK.fullFormats = undefined;
  function D1(Q, X) {
    return { validate: Q, compare: X };
  }
  MK.fullFormats = { date: D1(FK, R7), time: D1(A7(true), I7), "date-time": D1(qK(true), NK), "iso-time": D1(A7(), OK), "iso-date-time": D1(qK(), DK), duration: /^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/, uri: Ib, "uri-reference": /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i, "uri-template": /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i, url: /^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu, email: /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i, hostname: /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i, ipv4: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/, ipv6: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i, regex: _b, uuid: /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i, "json-pointer": /^(?:\/(?:[^~/]|~0|~1)*)*$/, "json-pointer-uri-fragment": /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i, "relative-json-pointer": /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/, byte: bb, int32: { type: "number", validate: Zb }, int64: { type: "number", validate: Sb }, float: { type: "number", validate: LK }, double: { type: "number", validate: LK }, password: true, binary: true };
  MK.fastFormats = { ...MK.fullFormats, date: D1(/^\d\d\d\d-[0-1]\d-[0-3]\d$/, R7), time: D1(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, I7), "date-time": D1(/^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, NK), "iso-time": D1(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, OK), "iso-date-time": D1(/^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, DK), uri: /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i, "uri-reference": /^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i, email: /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i };
  MK.formatNames = Object.keys(MK.fullFormats);
  function Mb(Q) {
    return Q % 4 === 0 && (Q % 100 !== 0 || Q % 400 === 0);
  }
  var wb = /^(\d\d\d\d)-(\d\d)-(\d\d)$/, Ab = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function FK(Q) {
    let X = wb.exec(Q);
    if (!X)
      return false;
    let Y = +X[1], $ = +X[2], J = +X[3];
    return $ >= 1 && $ <= 12 && J >= 1 && J <= ($ === 2 && Mb(Y) ? 29 : Ab[$]);
  }
  function R7(Q, X) {
    if (!(Q && X))
      return;
    if (Q > X)
      return 1;
    if (Q < X)
      return -1;
    return 0;
  }
  var w7 = /^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i;
  function A7(Q) {
    return function(Y) {
      let $ = w7.exec(Y);
      if (!$)
        return false;
      let J = +$[1], W = +$[2], G = +$[3], H = $[4], B = $[5] === "-" ? -1 : 1, z = +($[6] || 0), K = +($[7] || 0);
      if (z > 23 || K > 59 || Q && !H)
        return false;
      if (J <= 23 && W <= 59 && G < 60)
        return true;
      let q = W - K * B, U = J - z * B - (q < 0 ? 1 : 0);
      return (U === 23 || U === -1) && (q === 59 || q === -1) && G < 61;
    };
  }
  function I7(Q, X) {
    if (!(Q && X))
      return;
    let Y = new Date("2020-01-01T" + Q).valueOf(), $ = new Date("2020-01-01T" + X).valueOf();
    if (!(Y && $))
      return;
    return Y - $;
  }
  function OK(Q, X) {
    if (!(Q && X))
      return;
    let Y = w7.exec(Q), $ = w7.exec(X);
    if (!(Y && $))
      return;
    if (Q = Y[1] + Y[2] + Y[3], X = $[1] + $[2] + $[3], Q > X)
      return 1;
    if (Q < X)
      return -1;
    return 0;
  }
  var j7 = /t|\s/i;
  function qK(Q) {
    let X = A7(Q);
    return function($) {
      let J = $.split(j7);
      return J.length === 2 && FK(J[0]) && X(J[1]);
    };
  }
  function NK(Q, X) {
    if (!(Q && X))
      return;
    let Y = new Date(Q).valueOf(), $ = new Date(X).valueOf();
    if (!(Y && $))
      return;
    return Y - $;
  }
  function DK(Q, X) {
    if (!(Q && X))
      return;
    let [Y, $] = Q.split(j7), [J, W] = X.split(j7), G = R7(Y, J);
    if (G === undefined)
      return;
    return G || I7($, W);
  }
  var jb = /\/|:/, Rb = /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
  function Ib(Q) {
    return jb.test(Q) && Rb.test(Q);
  }
  var UK = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm;
  function bb(Q) {
    return UK.lastIndex = 0, UK.test(Q);
  }
  var Eb = -2147483648, Pb = 2147483647;
  function Zb(Q) {
    return Number.isInteger(Q) && Q <= Pb && Q >= Eb;
  }
  function Sb(Q) {
    return Number.isInteger(Q);
  }
  function LK() {
    return true;
  }
  var Cb = /[^\\]\\Z/;
  function _b(Q) {
    if (Cb.test(Q))
      return false;
    try {
      return new RegExp(Q), true;
    } catch (X) {
      return false;
    }
  }
});
var RK = E((jK) => {
  Object.defineProperty(jK, "__esModule", { value: true });
  jK.formatLimitDefinition = undefined;
  var vb = M7(), K1 = c(), X6 = K1.operators, PQ = { formatMaximum: { okStr: "<=", ok: X6.LTE, fail: X6.GT }, formatMinimum: { okStr: ">=", ok: X6.GTE, fail: X6.LT }, formatExclusiveMaximum: { okStr: "<", ok: X6.LT, fail: X6.GTE }, formatExclusiveMinimum: { okStr: ">", ok: X6.GT, fail: X6.LTE } }, Tb = { message: ({ keyword: Q, schemaCode: X }) => K1.str`should be ${PQ[Q].okStr} ${X}`, params: ({ keyword: Q, schemaCode: X }) => K1._`{comparison: ${PQ[Q].okStr}, limit: ${X}}` };
  jK.formatLimitDefinition = { keyword: Object.keys(PQ), type: "string", schemaType: "string", $data: true, error: Tb, code(Q) {
    let { gen: X, data: Y, schemaCode: $, keyword: J, it: W } = Q, { opts: G, self: H } = W;
    if (!G.validateFormats)
      return;
    let B = new vb.KeywordCxt(W, H.RULES.all.format.definition, "format");
    if (B.$data)
      z();
    else
      K();
    function z() {
      let U = X.scopeValue("formats", { ref: H.formats, code: G.code.formats }), V = X.const("fmt", K1._`${U}[${B.schemaCode}]`);
      Q.fail$data((0, K1.or)(K1._`typeof ${V} != "object"`, K1._`${V} instanceof RegExp`, K1._`typeof ${V}.compare != "function"`, q(V)));
    }
    function K() {
      let U = B.schema, V = H.formats[U];
      if (!V || V === true)
        return;
      if (typeof V != "object" || V instanceof RegExp || typeof V.compare != "function")
        throw Error(`"${J}": format "${U}" does not define "compare" function`);
      let L = X.scopeValue("formats", { key: U, ref: V, code: G.code.formats ? K1._`${G.code.formats}${(0, K1.getProperty)(U)}` : undefined });
      Q.fail$data(q(L));
    }
    function q(U) {
      return K1._`${U}.compare(${Y}, ${$}) ${PQ[J].fail} 0`;
    }
  }, dependencies: ["format"] };
  var xb = (Q) => {
    return Q.addKeyword(jK.formatLimitDefinition), Q;
  };
  jK.default = xb;
});
var PK = E((y4, EK) => {
  Object.defineProperty(y4, "__esModule", { value: true });
  var I9 = AK(), gb = RK(), P7 = c(), IK = new P7.Name("fullFormats"), hb = new P7.Name("fastFormats"), Z7 = (Q, X = { keywords: true }) => {
    if (Array.isArray(X))
      return bK(Q, X, I9.fullFormats, IK), Q;
    let [Y, $] = X.mode === "fast" ? [I9.fastFormats, hb] : [I9.fullFormats, IK], J = X.formats || I9.formatNames;
    if (bK(Q, J, Y, $), X.keywords)
      (0, gb.default)(Q);
    return Q;
  };
  Z7.get = (Q, X = "full") => {
    let $ = (X === "fast" ? I9.fastFormats : I9.fullFormats)[Q];
    if (!$)
      throw Error(`Unknown format "${Q}"`);
    return $;
  };
  function bK(Q, X, Y, $) {
    var J, W;
    (J = (W = Q.opts.code).formats) !== null && J !== undefined || (W.formats = P7._`require("ajv-formats/dist/formats").${$}`);
    for (let G of X)
      Q.addFormat(G, Y[G]);
  }
  EK.exports = y4 = Z7;
  Object.defineProperty(y4, "__esModule", { value: true });
  y4.default = Z7;
});
var UV = 50;
function k6(Q = UV) {
  let X = new AbortController;
  return qV(Q, X.signal), X;
}
class m0 extends Error {
}
function v6() {
  return process.versions.bun !== undefined;
}
function T6() {
  return (process.env.CLAUDE_CONFIG_DIR ?? OV(NV(), ".claude")).normalize("NFC");
}
function S9(Q) {
  if (!Q)
    return false;
  if (typeof Q === "boolean")
    return Q;
  let X = Q.toLowerCase().trim();
  return ["1", "true", "yes", "on"].includes(X);
}
var y6;
var x6 = null;
function AV() {
  if (x6)
    return x6;
  if (!process.env.DEBUG_CLAUDE_AGENT_SDK)
    return y6 = null, x6 = Promise.resolve(), x6;
  let Q = p7(T6(), "debug");
  return y6 = p7(Q, `sdk-${DV()}.txt`), process.stderr.write(`SDK debug logs: ${y6}
`), x6 = wV(Q, { recursive: true }).then(() => {}).catch(() => {}), x6;
}
function i0(Q) {
  if (y6 === null)
    return;
  let Y = `${new Date().toISOString()} ${Q}
`;
  AV().then(() => {
    if (y6)
      MV(y6, Y).catch(() => {});
  });
}
var jV = typeof global == "object" && global && global.Object === Object && global;
var d7 = jV;
var RV = typeof self == "object" && self && self.Object === Object && self;
var IV = d7 || RV || Function("return this")();
var g6 = IV;
var bV = g6.Symbol;
var h6 = bV;
var i7 = Object.prototype;
var EV = i7.hasOwnProperty;
var PV = i7.toString;
var C9 = h6 ? h6.toStringTag : undefined;
function ZV(Q) {
  var X = EV.call(Q, C9), Y = Q[C9];
  try {
    Q[C9] = undefined;
    var $ = true;
  } catch (W) {}
  var J = PV.call(Q);
  if ($)
    if (X)
      Q[C9] = Y;
    else
      delete Q[C9];
  return J;
}
var n7 = ZV;
var SV = Object.prototype;
var CV = SV.toString;
function _V(Q) {
  return CV.call(Q);
}
var o7 = _V;
var kV = "[object Null]";
var vV = "[object Undefined]";
var r7 = h6 ? h6.toStringTag : undefined;
function TV(Q) {
  if (Q == null)
    return Q === undefined ? vV : kV;
  return r7 && r7 in Object(Q) ? n7(Q) : o7(Q);
}
var t7 = TV;
function xV(Q) {
  var X = typeof Q;
  return Q != null && (X == "object" || X == "function");
}
var f4 = xV;
var yV = "[object AsyncFunction]";
var gV = "[object Function]";
var hV = "[object GeneratorFunction]";
var fV = "[object Proxy]";
function uV(Q) {
  if (!f4(Q))
    return false;
  var X = t7(Q);
  return X == gV || X == hV || X == yV || X == fV;
}
var a7 = uV;
var mV = g6["__core-js_shared__"];
var u4 = mV;
var s7 = function() {
  var Q = /[^.]+$/.exec(u4 && u4.keys && u4.keys.IE_PROTO || "");
  return Q ? "Symbol(src)_1." + Q : "";
}();
function lV(Q) {
  return !!s7 && s7 in Q;
}
var e7 = lV;
var cV = Function.prototype;
var pV = cV.toString;
function dV(Q) {
  if (Q != null) {
    try {
      return pV.call(Q);
    } catch (X) {}
    try {
      return Q + "";
    } catch (X) {}
  }
  return "";
}
var Q5 = dV;
var iV = /[\\^$.*+?()[\]{}|]/g;
var nV = /^\[object .+?Constructor\]$/;
var oV = Function.prototype;
var rV = Object.prototype;
var tV = oV.toString;
var aV = rV.hasOwnProperty;
var sV = RegExp("^" + tV.call(aV).replace(iV, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function eV(Q) {
  if (!f4(Q) || e7(Q))
    return false;
  var X = a7(Q) ? sV : nV;
  return X.test(Q5(Q));
}
var X5 = eV;
function Qq(Q, X) {
  return Q == null ? undefined : Q[X];
}
var Y5 = Qq;
function Xq(Q, X) {
  var Y = Y5(Q, X);
  return X5(Y) ? Y : undefined;
}
var m4 = Xq;
var Yq = m4(Object, "create");
var w1 = Yq;
function $q() {
  this.__data__ = w1 ? w1(null) : {}, this.size = 0;
}
var $5 = $q;
function Jq(Q) {
  var X = this.has(Q) && delete this.__data__[Q];
  return this.size -= X ? 1 : 0, X;
}
var J5 = Jq;
var Wq = "__lodash_hash_undefined__";
var Gq = Object.prototype;
var Hq = Gq.hasOwnProperty;
function Bq(Q) {
  var X = this.__data__;
  if (w1) {
    var Y = X[Q];
    return Y === Wq ? undefined : Y;
  }
  return Hq.call(X, Q) ? X[Q] : undefined;
}
var W5 = Bq;
var zq = Object.prototype;
var Kq = zq.hasOwnProperty;
function Vq(Q) {
  var X = this.__data__;
  return w1 ? X[Q] !== undefined : Kq.call(X, Q);
}
var G5 = Vq;
var qq = "__lodash_hash_undefined__";
function Uq(Q, X) {
  var Y = this.__data__;
  return this.size += this.has(Q) ? 0 : 1, Y[Q] = w1 && X === undefined ? qq : X, this;
}
var H5 = Uq;
function f6(Q) {
  var X = -1, Y = Q == null ? 0 : Q.length;
  this.clear();
  while (++X < Y) {
    var $ = Q[X];
    this.set($[0], $[1]);
  }
}
f6.prototype.clear = $5;
f6.prototype.delete = J5;
f6.prototype.get = W5;
f6.prototype.has = G5;
f6.prototype.set = H5;
var kQ = f6;
function Lq() {
  this.__data__ = [], this.size = 0;
}
var B5 = Lq;
function Fq(Q, X) {
  return Q === X || Q !== Q && X !== X;
}
var z5 = Fq;
function Oq(Q, X) {
  var Y = Q.length;
  while (Y--)
    if (z5(Q[Y][0], X))
      return Y;
  return -1;
}
var v1 = Oq;
var Nq = Array.prototype;
var Dq = Nq.splice;
function Mq(Q) {
  var X = this.__data__, Y = v1(X, Q);
  if (Y < 0)
    return false;
  var $ = X.length - 1;
  if (Y == $)
    X.pop();
  else
    Dq.call(X, Y, 1);
  return --this.size, true;
}
var K5 = Mq;
function wq(Q) {
  var X = this.__data__, Y = v1(X, Q);
  return Y < 0 ? undefined : X[Y][1];
}
var V5 = wq;
function Aq(Q) {
  return v1(this.__data__, Q) > -1;
}
var q5 = Aq;
function jq(Q, X) {
  var Y = this.__data__, $ = v1(Y, Q);
  if ($ < 0)
    ++this.size, Y.push([Q, X]);
  else
    Y[$][1] = X;
  return this;
}
var U5 = jq;
function u6(Q) {
  var X = -1, Y = Q == null ? 0 : Q.length;
  this.clear();
  while (++X < Y) {
    var $ = Q[X];
    this.set($[0], $[1]);
  }
}
u6.prototype.clear = B5;
u6.prototype.delete = K5;
u6.prototype.get = V5;
u6.prototype.has = q5;
u6.prototype.set = U5;
var L5 = u6;
var Rq = m4(g6, "Map");
var F5 = Rq;
function Iq() {
  this.size = 0, this.__data__ = { hash: new kQ, map: new (F5 || L5), string: new kQ };
}
var O5 = Iq;
function bq(Q) {
  var X = typeof Q;
  return X == "string" || X == "number" || X == "symbol" || X == "boolean" ? Q !== "__proto__" : Q === null;
}
var N5 = bq;
function Eq(Q, X) {
  var Y = Q.__data__;
  return N5(X) ? Y[typeof X == "string" ? "string" : "hash"] : Y.map;
}
var T1 = Eq;
function Pq(Q) {
  var X = T1(this, Q).delete(Q);
  return this.size -= X ? 1 : 0, X;
}
var D5 = Pq;
function Zq(Q) {
  return T1(this, Q).get(Q);
}
var M5 = Zq;
function Sq(Q) {
  return T1(this, Q).has(Q);
}
var w5 = Sq;
function Cq(Q, X) {
  var Y = T1(this, Q), $ = Y.size;
  return Y.set(Q, X), this.size += Y.size == $ ? 0 : 1, this;
}
var A5 = Cq;
function m6(Q) {
  var X = -1, Y = Q == null ? 0 : Q.length;
  this.clear();
  while (++X < Y) {
    var $ = Q[X];
    this.set($[0], $[1]);
  }
}
m6.prototype.clear = O5;
m6.prototype.delete = D5;
m6.prototype.get = M5;
m6.prototype.has = w5;
m6.prototype.set = A5;
var vQ = m6;
var _q = "Expected a function";
function TQ(Q, X) {
  if (typeof Q != "function" || X != null && typeof X != "function")
    throw TypeError(_q);
  var Y = function() {
    var $ = arguments, J = X ? X.apply(this, $) : $[0], W = Y.cache;
    if (W.has(J))
      return W.get(J);
    var G = Q.apply(this, $);
    return Y.cache = W.set(J, G) || W, G;
  };
  return Y.cache = new (TQ.Cache || vQ), Y;
}
TQ.Cache = vQ;
var A1 = TQ;
function kq(Q, X) {
  if (Q.destroyed)
    return;
  Q.write(X);
}
function j5(Q) {
  kq(process.stderr, Q);
}
var R5 = A1((Q) => {
  if (!Q || Q.trim() === "")
    return null;
  let X = Q.split(",").map((W) => W.trim()).filter(Boolean);
  if (X.length === 0)
    return null;
  let Y = X.some((W) => W.startsWith("!")), $ = X.some((W) => !W.startsWith("!"));
  if (Y && $)
    return null;
  let J = X.map((W) => W.replace(/^!/, "").toLowerCase());
  return { include: Y ? [] : J, exclude: Y ? J : [], isExclusive: Y };
});
function vq(Q) {
  let X = [], Y = Q.match(/^MCP server ["']([^"']+)["']/);
  if (Y && Y[1])
    X.push("mcp"), X.push(Y[1].toLowerCase());
  else {
    let W = Q.match(/^([^:[]+):/);
    if (W && W[1])
      X.push(W[1].trim().toLowerCase());
  }
  let $ = Q.match(/^\[([^\]]+)]/);
  if ($ && $[1])
    X.push($[1].trim().toLowerCase());
  if (Q.toLowerCase().includes("1p event:"))
    X.push("1p");
  let J = Q.match(/:\s*([^:]+?)(?:\s+(?:type|mode|status|event))?:/);
  if (J && J[1]) {
    let W = J[1].trim().toLowerCase();
    if (W.length < 30 && !W.includes(" "))
      X.push(W);
  }
  return Array.from(new Set(X));
}
function Tq(Q, X) {
  if (!X)
    return true;
  if (Q.length === 0)
    return false;
  if (X.isExclusive)
    return !Q.some((Y) => X.exclude.includes(Y));
  else
    return Q.some((Y) => X.include.includes(Y));
}
function I5(Q, X) {
  if (!X)
    return true;
  let Y = vq(Q);
  return Tq(Y, X);
}
var cq = { cwd() {
  return process.cwd();
}, existsSync(Q) {
  let Y = [];
  try {
    const X = Y0(Y, q0`fs.existsSync(${Q})`, 0);
    return u.existsSync(Q);
  } catch ($) {
    var J = $, W = 1;
  } finally {
    $0(Y, J, W);
  }
}, async stat(Q) {
  return xq(Q);
}, async readdir(Q) {
  return yq(Q, { withFileTypes: true });
}, async unlink(Q) {
  return gq(Q);
}, async rmdir(Q) {
  return hq(Q);
}, async rm(Q, X) {
  return fq(Q, X);
}, async mkdir(Q, X) {
  try {
    await uq(Q, { recursive: true, ...X });
  } catch (Y) {
    if (Y.code !== "EEXIST")
      throw Y;
  }
}, async readFile(Q, X) {
  return b5(Q, { encoding: X.encoding });
}, async rename(Q, X) {
  return mq(Q, X);
}, statSync(Q) {
  let Y = [];
  try {
    const X = Y0(Y, q0`fs.statSync(${Q})`, 0);
    return u.statSync(Q);
  } catch ($) {
    var J = $, W = 1;
  } finally {
    $0(Y, J, W);
  }
}, lstatSync(Q) {
  let Y = [];
  try {
    const X = Y0(Y, q0`fs.lstatSync(${Q})`, 0);
    return u.lstatSync(Q);
  } catch ($) {
    var J = $, W = 1;
  } finally {
    $0(Y, J, W);
  }
}, readFileSync(Q, X) {
  let $ = [];
  try {
    const Y = Y0($, q0`fs.readFileSync(${Q})`, 0);
    return u.readFileSync(Q, { encoding: X.encoding });
  } catch (J) {
    var W = J, G = 1;
  } finally {
    $0($, W, G);
  }
}, readFileBytesSync(Q) {
  let Y = [];
  try {
    const X = Y0(Y, q0`fs.readFileBytesSync(${Q})`, 0);
    return u.readFileSync(Q);
  } catch ($) {
    var J = $, W = 1;
  } finally {
    $0(Y, J, W);
  }
}, readSync(Q, X) {
  let J = [];
  try {
    const Y = Y0(J, q0`fs.readSync(${Q}, ${X.length} bytes)`, 0);
    let $ = undefined;
    try {
      $ = u.openSync(Q, "r");
      let B = Buffer.alloc(X.length), z = u.readSync($, B, 0, X.length, 0);
      return { buffer: B, bytesRead: z };
    } finally {
      if ($)
        u.closeSync($);
    }
  } catch (W) {
    var G = W, H = 1;
  } finally {
    $0(J, G, H);
  }
}, appendFileSync(Q, X, Y) {
  let J = [];
  try {
    const $ = Y0(J, q0`fs.appendFileSync(${Q}, ${X.length} chars)`, 0);
    if (Y?.mode !== undefined)
      try {
        let B = u.openSync(Q, "ax", Y.mode);
        try {
          u.appendFileSync(B, X);
        } finally {
          u.closeSync(B);
        }
        return;
      } catch (B) {
        if (B.code !== "EEXIST")
          throw B;
      }
    u.appendFileSync(Q, X);
  } catch (W) {
    var G = W, H = 1;
  } finally {
    $0(J, G, H);
  }
}, copyFileSync(Q, X) {
  let $ = [];
  try {
    const Y = Y0($, q0`fs.copyFileSync(${Q} \u2192 ${X})`, 0);
    u.copyFileSync(Q, X);
  } catch (J) {
    var W = J, G = 1;
  } finally {
    $0($, W, G);
  }
}, unlinkSync(Q) {
  let Y = [];
  try {
    const X = Y0(Y, q0`fs.unlinkSync(${Q})`, 0);
    u.unlinkSync(Q);
  } catch ($) {
    var J = $, W = 1;
  } finally {
    $0(Y, J, W);
  }
}, renameSync(Q, X) {
  let $ = [];
  try {
    const Y = Y0($, q0`fs.renameSync(${Q} \u2192 ${X})`, 0);
    u.renameSync(Q, X);
  } catch (J) {
    var W = J, G = 1;
  } finally {
    $0($, W, G);
  }
}, linkSync(Q, X) {
  let $ = [];
  try {
    const Y = Y0($, q0`fs.linkSync(${Q} \u2192 ${X})`, 0);
    u.linkSync(Q, X);
  } catch (J) {
    var W = J, G = 1;
  } finally {
    $0($, W, G);
  }
}, symlinkSync(Q, X, Y) {
  let J = [];
  try {
    const $ = Y0(J, q0`fs.symlinkSync(${Q} \u2192 ${X})`, 0);
    u.symlinkSync(Q, X, Y);
  } catch (W) {
    var G = W, H = 1;
  } finally {
    $0(J, G, H);
  }
}, readlinkSync(Q) {
  let Y = [];
  try {
    const X = Y0(Y, q0`fs.readlinkSync(${Q})`, 0);
    return u.readlinkSync(Q);
  } catch ($) {
    var J = $, W = 1;
  } finally {
    $0(Y, J, W);
  }
}, realpathSync(Q) {
  let Y = [];
  try {
    const X = Y0(Y, q0`fs.realpathSync(${Q})`, 0);
    return u.realpathSync(Q).normalize("NFC");
  } catch ($) {
    var J = $, W = 1;
  } finally {
    $0(Y, J, W);
  }
}, mkdirSync(Q, X) {
  let J = [];
  try {
    const Y = Y0(J, q0`fs.mkdirSync(${Q})`, 0);
    let $ = { recursive: true };
    if (X?.mode !== undefined)
      $.mode = X.mode;
    try {
      u.mkdirSync(Q, $);
    } catch (B) {
      if (B.code !== "EEXIST")
        throw B;
    }
  } catch (W) {
    var G = W, H = 1;
  } finally {
    $0(J, G, H);
  }
}, readdirSync(Q) {
  let Y = [];
  try {
    const X = Y0(Y, q0`fs.readdirSync(${Q})`, 0);
    return u.readdirSync(Q, { withFileTypes: true });
  } catch ($) {
    var J = $, W = 1;
  } finally {
    $0(Y, J, W);
  }
}, readdirStringSync(Q) {
  let Y = [];
  try {
    const X = Y0(Y, q0`fs.readdirStringSync(${Q})`, 0);
    return u.readdirSync(Q);
  } catch ($) {
    var J = $, W = 1;
  } finally {
    $0(Y, J, W);
  }
}, isDirEmptySync(Q) {
  let $ = [];
  try {
    const X = Y0($, q0`fs.isDirEmptySync(${Q})`, 0);
    let Y = this.readdirSync(Q);
    return Y.length === 0;
  } catch (J) {
    var W = J, G = 1;
  } finally {
    $0($, W, G);
  }
}, rmdirSync(Q) {
  let Y = [];
  try {
    const X = Y0(Y, q0`fs.rmdirSync(${Q})`, 0);
    u.rmdirSync(Q);
  } catch ($) {
    var J = $, W = 1;
  } finally {
    $0(Y, J, W);
  }
}, rmSync(Q, X) {
  let $ = [];
  try {
    const Y = Y0($, q0`fs.rmSync(${Q})`, 0);
    u.rmSync(Q, X);
  } catch (J) {
    var W = J, G = 1;
  } finally {
    $0($, W, G);
  }
}, createWriteStream(Q) {
  return u.createWriteStream(Q);
}, async readFileBytes(Q, X) {
  if (X === undefined)
    return b5(Q);
  let Y = await lq(Q, "r");
  try {
    let { size: $ } = await Y.stat(), J = Math.min($, X), W = Buffer.allocUnsafe(J), G = 0;
    while (G < J) {
      let { bytesRead: H } = await Y.read(W, G, J - G, G);
      if (H === 0)
        break;
      G += H;
    }
    return G < J ? W.subarray(0, G) : W;
  } finally {
    await Y.close();
  }
} };
var pq = cq;
function l6() {
  return pq;
}
function nq() {
  let Q = "";
  if (typeof process < "u" && typeof process.cwd === "function" && typeof E5 === "function")
    Q = E5(dq()).normalize("NFC");
  return { originalCwd: Q, projectRoot: Q, totalCostUSD: 0, totalAPIDuration: 0, totalAPIDurationWithoutRetries: 0, totalToolDuration: 0, tokenSaverBytesSaved: 0, tokenSaverHits: 0, turnHookDurationMs: 0, turnToolDurationMs: 0, turnClassifierDurationMs: 0, turnToolCount: 0, turnHookCount: 0, turnClassifierCount: 0, startTime: Date.now(), lastInteractionTime: Date.now(), totalLinesAdded: 0, totalLinesRemoved: 0, hasUnknownModelCost: false, cwd: Q, modelUsage: {}, mainLoopModelOverride: undefined, initialMainLoopModel: null, modelStrings: null, isInteractive: false, kairosActive: false, clientType: "cli", sessionSource: undefined, questionPreviewFormat: undefined, sessionIngressToken: undefined, oauthTokenFromFd: undefined, apiKeyFromFd: undefined, flagSettingsPath: undefined, flagSettingsInline: null, allowedSettingSources: ["userSettings", "projectSettings", "localSettings", "flagSettings", "policySettings"], meter: null, sessionCounter: null, locCounter: null, prCounter: null, commitCounter: null, costCounter: null, tokenCounter: null, codeEditToolDecisionCounter: null, activeTimeCounter: null, statsStore: null, sessionId: iq(), parentSessionId: undefined, loggerProvider: null, eventLogger: null, meterProvider: null, tracerProvider: null, agentColorMap: new Map, agentColorIndex: 0, lastAPIRequest: null, inMemoryErrorLog: [], inlinePlugins: [], chromeFlagOverride: undefined, useCoworkPlugins: false, sessionBypassPermissionsMode: false, scheduledTasksEnabled: false, sessionCronTasks: [], sessionTrustAccepted: false, sessionPersistenceDisabled: false, hasExitedPlanMode: false, needsPlanModeExitAttachment: false, lspRecommendationShownThisSession: false, initJsonSchema: null, registeredHooks: null, planSlugCache: new Map, teleportedSessionInfo: null, invokedSkills: new Map, slowOperations: [], sdkBetas: undefined, mainThreadAgentType: undefined, isRemoteMode: false, isInWorktree: false, ...{}, directConnectServerUrl: undefined, systemPromptSectionCache: new Map, lastEmittedDate: null, additionalDirectoriesForClaudeMd: [], sessionProjectDir: null, promptCache1hAllowlist: null, promptId: null };
}
var oq = nq();
function P5() {
  return oq.sessionId;
}
function Z5({ writeFn: Q, flushIntervalMs: X = 1000, maxBufferSize: Y = 100, maxBufferBytes: $ = 1 / 0, immediateMode: J = false }) {
  let W = [], G = 0, H = null, B = null;
  function z() {
    if (H)
      clearTimeout(H), H = null;
  }
  function K() {
    if (B)
      Q(B.join("")), B = null;
    if (W.length === 0)
      return;
    Q(W.join("")), W = [], G = 0, z();
  }
  function q() {
    if (!H)
      H = setTimeout(K, X);
  }
  function U() {
    if (B) {
      B.push(...W), W = [], G = 0, z();
      return;
    }
    let V = W;
    W = [], G = 0, z(), B = V, setImmediate(() => {
      let L = B;
      if (B = null, L)
        Q(L.join(""));
    });
  }
  return { write(V) {
    if (J) {
      Q(V);
      return;
    }
    if (W.push(V), G += V.length, q(), W.length >= Y || G >= $)
      U();
  }, flush: K, dispose() {
    K();
  } };
}
var S5 = new Set;
function C5(Q) {
  return S5.add(Q), () => S5.delete(Q);
}
var xQ = { verbose: 0, debug: 1, info: 2, warn: 3, error: 4 };
var rq = A1(() => {
  let Q = process.env.CLAUDE_CODE_DEBUG_LOG_LEVEL?.toLowerCase().trim();
  if (Q && Object.hasOwn(xQ, Q))
    return Q;
  return "debug";
});
var tq = false;
var v5 = A1(() => {
  return tq || S9(process.env.DEBUG) || S9(process.env.DEBUG_SDK) || process.argv.includes("--debug") || process.argv.includes("-d") || T5() || process.argv.some((Q) => Q.startsWith("--debug=")) || x5() !== null;
});
var aq = A1(() => {
  let Q = process.argv.find((Y) => Y.startsWith("--debug="));
  if (!Q)
    return null;
  let X = Q.substring(8);
  return R5(X);
});
var T5 = A1(() => {
  return process.argv.includes("--debug-to-stderr") || process.argv.includes("-d2e");
});
var x5 = A1(() => {
  for (let Q = 0;Q < process.argv.length; Q++) {
    let X = process.argv[Q];
    if (X.startsWith("--debug-file="))
      return X.substring(13);
    if (X === "--debug-file" && Q + 1 < process.argv.length)
      return process.argv[Q + 1];
  }
  return null;
});
function sq(Q) {
  if (!v5())
    return false;
  if (typeof process > "u" || typeof process.versions > "u" || typeof process.versions.node > "u")
    return false;
  let X = aq();
  return I5(Q, X);
}
var eq = false;
var l4 = null;
function QU() {
  if (!l4) {
    let Q = null;
    l4 = Z5({ writeFn: (X) => {
      let Y = y5(), $ = _5(Y);
      if (Q !== $) {
        try {
          l6().mkdirSync($);
        } catch {}
        Q = $;
      }
      l6().appendFileSync(Y, X), XU();
    }, flushIntervalMs: 1000, maxBufferSize: 100, immediateMode: v5() }), C5(async () => l4?.dispose());
  }
  return l4;
}
function j1(Q, { level: X } = { level: "debug" }) {
  if (xQ[X] < xQ[rq()])
    return;
  if (!sq(Q))
    return;
  if (eq && Q.includes(`
`))
    Q = M0(Q);
  let $ = `${new Date().toISOString()} [${X.toUpperCase()}] ${Q.trim()}
`;
  if (T5()) {
    j5($);
    return;
  }
  QU().write($);
}
function y5() {
  return x5() ?? process.env.CLAUDE_CODE_DEBUG_LOGS_DIR ?? k5(T6(), "debug", `${P5()}.txt`);
}
var XU = A1(() => {
  try {
    let Q = y5(), X = _5(Q), Y = k5(X, "latest");
    try {
      l6().mkdirSync(X);
    } catch {}
    try {
      l6().unlinkSync(Y);
    } catch {}
    l6().symlinkSync(Q, Y);
  } catch {}
});
var _Z = (() => {
  let Q = process.env.CLAUDE_CODE_SLOW_OPERATION_THRESHOLD_MS;
  if (Q !== undefined) {
    let X = Number(Q);
    if (!Number.isNaN(X) && X >= 0)
      return X;
  }
  return 1 / 0;
})();
var YU = { [Symbol.dispose]() {} };
function $U() {
  return YU;
}
var q0 = $U;
function M0(Q, X, Y) {
  let J = [];
  try {
    const $ = Y0(J, q0`JSON.stringify(${Q})`, 0);
    return JSON.stringify(Q, X, Y);
  } catch (W) {
    var G = W, H = 1;
  } finally {
    $0(J, G, H);
  }
}
var x1 = (Q, X) => {
  let $ = [];
  try {
    const Y = Y0($, q0`JSON.parse(${Q})`, 0);
    return typeof X > "u" ? JSON.parse(Q) : JSON.parse(Q, X);
  } catch (J) {
    var W = J, G = 1;
  } finally {
    $0($, W, G);
  }
};
function JU(Q) {
  let X = Q.trim();
  return X.startsWith("{") && X.endsWith("}");
}
function g5(Q, X) {
  let Y = { ...Q };
  if (X) {
    let $ = Y.settings;
    if ($ && !JU($))
      throw Error("Cannot use both a settings file path and the sandbox option. Include the sandbox configuration in your settings file instead.");
    let J = { sandbox: X };
    if ($)
      try {
        J = { ...x1($), sandbox: X };
      } catch {}
    Y.settings = M0(J);
  }
  return Y;
}

class _9 {
  options;
  process;
  processStdin;
  processStdout;
  ready = false;
  abortController;
  exitError;
  exitListeners = [];
  processExitHandler;
  abortHandler;
  constructor(Q) {
    this.options = Q;
    this.abortController = Q.abortController || k6(), this.initialize();
  }
  getDefaultExecutable() {
    return v6() ? "bun" : "node";
  }
  spawnLocalProcess(Q) {
    let { command: X, args: Y, cwd: $, env: J, signal: W } = Q, G = J.DEBUG_CLAUDE_AGENT_SDK || this.options.stderr ? "pipe" : "ignore", H = WU(X, Y, { cwd: $, stdio: ["pipe", "pipe", G], signal: W, env: J, windowsHide: true });
    if (J.DEBUG_CLAUDE_AGENT_SDK || this.options.stderr)
      H.stderr.on("data", (z) => {
        let K = z.toString();
        if (i0(K), this.options.stderr)
          this.options.stderr(K);
      });
    return { stdin: H.stdin, stdout: H.stdout, get killed() {
      return H.killed;
    }, get exitCode() {
      return H.exitCode;
    }, kill: H.kill.bind(H), on: H.on.bind(H), once: H.once.bind(H), off: H.off.bind(H) };
  }
  initialize() {
    try {
      let { additionalDirectories: Q = [], agent: X, betas: Y, cwd: $, executable: J = this.getDefaultExecutable(), executableArgs: W = [], extraArgs: G = {}, pathToClaudeCodeExecutable: H, env: B = { ...process.env }, thinkingConfig: z, maxTurns: K, maxBudgetUsd: q, model: U, fallbackModel: V, jsonSchema: L, permissionMode: F, allowDangerouslySkipPermissions: M, permissionPromptToolName: N, continueConversation: j, resume: R, settingSources: C, allowedTools: Z = [], disallowedTools: X0 = [], tools: O0, mcpServers: S0, strictMcpConfig: $6, canUseTool: V1, includePartialMessages: J6, plugins: _1, sandbox: W6 } = this.options, h = ["--output-format", "stream-json", "--verbose", "--input-format", "stream-json"];
      if (z)
        switch (z.type) {
          case "enabled":
            if (z.budgetTokens === undefined)
              h.push("--thinking", "adaptive");
            else
              h.push("--max-thinking-tokens", z.budgetTokens.toString());
            break;
          case "disabled":
            h.push("--thinking", "disabled");
            break;
          case "adaptive":
            h.push("--thinking", "adaptive");
            break;
        }
      if (this.options.effort)
        h.push("--effort", this.options.effort);
      if (K)
        h.push("--max-turns", K.toString());
      if (q !== undefined)
        h.push("--max-budget-usd", q.toString());
      if (U)
        h.push("--model", U);
      if (X)
        h.push("--agent", X);
      if (Y && Y.length > 0)
        h.push("--betas", Y.join(","));
      if (L)
        h.push("--json-schema", M0(L));
      if (this.options.debugFile)
        h.push("--debug-file", this.options.debugFile);
      else if (this.options.debug)
        h.push("--debug");
      if (B.DEBUG_CLAUDE_AGENT_SDK)
        h.push("--debug-to-stderr");
      if (V1) {
        if (N)
          throw Error("canUseTool callback cannot be used with permissionPromptToolName. Please use one or the other.");
        h.push("--permission-prompt-tool", "stdio");
      } else if (N)
        h.push("--permission-prompt-tool", N);
      if (j)
        h.push("--continue");
      if (R)
        h.push("--resume", R);
      if (this.options.proactive)
        h.push("--proactive");
      if (this.options.assistant)
        h.push("--assistant");
      if (Z.length > 0)
        h.push("--allowedTools", Z.join(","));
      if (X0.length > 0)
        h.push("--disallowedTools", X0.join(","));
      if (O0 !== undefined)
        if (Array.isArray(O0))
          if (O0.length === 0)
            h.push("--tools", "");
          else
            h.push("--tools", O0.join(","));
        else
          h.push("--tools", "default");
      if (S0 && Object.keys(S0).length > 0)
        h.push("--mcp-config", M0({ mcpServers: S0 }));
      if (C)
        h.push("--setting-sources", C.join(","));
      if ($6)
        h.push("--strict-mcp-config");
      if (F)
        h.push("--permission-mode", F);
      if (M)
        h.push("--allow-dangerously-skip-permissions");
      if (V) {
        if (U && V === U)
          throw Error("Fallback model cannot be the same as the main model. Please specify a different model for fallbackModel option.");
        h.push("--fallback-model", V);
      }
      if (J6)
        h.push("--include-partial-messages");
      for (let C0 of Q)
        h.push("--add-dir", C0);
      if (_1 && _1.length > 0)
        for (let C0 of _1)
          if (C0.type === "local")
            h.push("--plugin-dir", C0.path);
          else
            throw Error(`Unsupported plugin type: ${C0.type}`);
      if (this.options.forkSession)
        h.push("--fork-session");
      if (this.options.resumeSessionAt)
        h.push("--resume-session-at", this.options.resumeSessionAt);
      if (this.options.sessionId)
        h.push("--session-id", this.options.sessionId);
      if (this.options.persistSession === false)
        h.push("--no-session-persistence");
      let b9 = { ...G ?? {} };
      if (this.options.settings)
        b9.settings = this.options.settings;
      let ZQ = g5(b9, W6);
      for (let [C0, k1] of Object.entries(ZQ))
        if (k1 === null)
          h.push(`--${C0}`);
        else
          h.push(`--${C0}`, k1);
      if (!B.CLAUDE_CODE_ENTRYPOINT)
        B.CLAUDE_CODE_ENTRYPOINT = "sdk-ts";
      if (delete B.NODE_OPTIONS, B.DEBUG_CLAUDE_AGENT_SDK)
        B.DEBUG = "1";
      else
        delete B.DEBUG;
      let E9 = HU(H), P9 = E9 ? H : J, G6 = E9 ? [...W, ...h] : [...W, H, ...h], h4 = { command: P9, args: G6, cwd: $, env: B, signal: this.abortController.signal };
      if (this.options.spawnClaudeCodeProcess)
        i0(`Spawning Claude Code (custom): ${P9} ${G6.join(" ")}`), this.process = this.options.spawnClaudeCodeProcess(h4);
      else
        i0(`Spawning Claude Code: ${P9} ${G6.join(" ")}`), this.process = this.spawnLocalProcess(h4);
      this.processStdin = this.process.stdin, this.processStdout = this.process.stdout;
      let Z6 = () => {
        if (this.process && !this.process.killed)
          this.process.kill("SIGTERM");
      };
      this.processExitHandler = Z6, this.abortHandler = Z6, process.on("exit", this.processExitHandler), this.abortController.signal.addEventListener("abort", this.abortHandler), this.process.on("error", (C0) => {
        if (this.ready = false, this.abortController.signal.aborted)
          this.exitError = new m0("Claude Code process aborted by user");
        else if (C0.code === "ENOENT") {
          let k1 = E9 ? `Claude Code native binary not found at ${H}. Please ensure Claude Code is installed via native installer or specify a valid path with options.pathToClaudeCodeExecutable.` : `Claude Code executable not found at ${H}. Is options.pathToClaudeCodeExecutable set?`;
          this.exitError = ReferenceError(k1), i0(this.exitError.message);
        } else
          this.exitError = Error(`Failed to spawn Claude Code process: ${C0.message}`), i0(this.exitError.message);
      }), this.process.on("exit", (C0, k1) => {
        if (this.ready = false, this.abortController.signal.aborted)
          this.exitError = new m0("Claude Code process aborted by user");
        else {
          let S6 = this.getProcessExitError(C0, k1);
          if (S6)
            this.exitError = S6, i0(S6.message);
        }
      }), this.ready = true;
    } catch (Q) {
      throw this.ready = false, Q;
    }
  }
  getProcessExitError(Q, X) {
    if (Q !== 0 && Q !== null)
      return Error(`Claude Code process exited with code ${Q}`);
    else if (X)
      return Error(`Claude Code process terminated by signal ${X}`);
    return;
  }
  write(Q) {
    if (this.abortController.signal.aborted)
      throw new m0("Operation aborted");
    if (!this.ready || !this.processStdin)
      throw Error("ProcessTransport is not ready for writing");
    if (this.process?.killed || this.process?.exitCode !== null)
      throw Error("Cannot write to terminated process");
    if (this.exitError)
      throw Error(`Cannot write to process that exited with error: ${this.exitError.message}`);
    i0(`[ProcessTransport] Writing to stdin: ${Q.substring(0, 100)}`);
    try {
      if (!this.processStdin.write(Q))
        i0("[ProcessTransport] Write buffer full, data queued");
    } catch (X) {
      throw this.ready = false, Error(`Failed to write to process stdin: ${X.message}`);
    }
  }
  close() {
    if (this.processStdin)
      this.processStdin.end(), this.processStdin = undefined;
    if (this.abortHandler)
      this.abortController.signal.removeEventListener("abort", this.abortHandler), this.abortHandler = undefined;
    for (let { handler: Q } of this.exitListeners)
      this.process?.off("exit", Q);
    if (this.exitListeners = [], this.process && !this.process.killed && this.process.exitCode === null)
      this.process.kill("SIGTERM"), setTimeout(() => {
        if (this.process && !this.process.killed)
          this.process.kill("SIGKILL");
      }, 5000).unref();
    if (this.ready = false, this.processExitHandler)
      process.off("exit", this.processExitHandler), this.processExitHandler = undefined;
  }
  isReady() {
    return this.ready;
  }
  async* readMessages() {
    if (!this.processStdout)
      throw Error("ProcessTransport output stream not available");
    let Q = GU({ input: this.processStdout });
    try {
      for await (let X of Q)
        if (X.trim())
          try {
            yield x1(X);
          } catch (Y) {
            throw i0(`Non-JSON stdout: ${X}`), Error(`CLI output was not valid JSON. This may indicate an error during startup. Output: ${X.slice(0, 200)}${X.length > 200 ? "..." : ""}`);
          }
      await this.waitForExit();
    } catch (X) {
      throw X;
    } finally {
      Q.close();
    }
  }
  endInput() {
    if (this.processStdin)
      this.processStdin.end();
  }
  getInputStream() {
    return this.processStdin;
  }
  onExit(Q) {
    if (!this.process)
      return () => {};
    let X = (Y, $) => {
      let J = this.getProcessExitError(Y, $);
      Q(J);
    };
    return this.process.on("exit", X), this.exitListeners.push({ callback: Q, handler: X }), () => {
      if (this.process)
        this.process.off("exit", X);
      let Y = this.exitListeners.findIndex(($) => $.handler === X);
      if (Y !== -1)
        this.exitListeners.splice(Y, 1);
    };
  }
  async waitForExit() {
    if (!this.process) {
      if (this.exitError)
        throw this.exitError;
      return;
    }
    if (this.process.exitCode !== null || this.process.killed) {
      if (this.exitError)
        throw this.exitError;
      return;
    }
    return new Promise((Q, X) => {
      let Y = (J, W) => {
        if (this.abortController.signal.aborted) {
          X(new m0("Operation aborted"));
          return;
        }
        let G = this.getProcessExitError(J, W);
        if (G)
          X(G);
        else
          Q();
      };
      this.process.once("exit", Y);
      let $ = (J) => {
        this.process.off("exit", Y), X(J);
      };
      this.process.once("error", $), this.process.once("exit", () => {
        this.process.off("error", $);
      });
    });
  }
}
function HU(Q) {
  return ![".js", ".mjs", ".tsx", ".ts", ".jsx"].some((Y) => Q.endsWith(Y));
}

class k9 {
  returned;
  queue = [];
  readResolve;
  readReject;
  isDone = false;
  hasError;
  started = false;
  constructor(Q) {
    this.returned = Q;
  }
  [Symbol.asyncIterator]() {
    if (this.started)
      throw Error("Stream can only be iterated once");
    return this.started = true, this;
  }
  next() {
    if (this.queue.length > 0)
      return Promise.resolve({ done: false, value: this.queue.shift() });
    if (this.isDone)
      return Promise.resolve({ done: true, value: undefined });
    if (this.hasError)
      return Promise.reject(this.hasError);
    return new Promise((Q, X) => {
      this.readResolve = Q, this.readReject = X;
    });
  }
  enqueue(Q) {
    if (this.readResolve) {
      let X = this.readResolve;
      this.readResolve = undefined, this.readReject = undefined, X({ done: false, value: Q });
    } else
      this.queue.push(Q);
  }
  done() {
    if (this.isDone = true, this.readResolve) {
      let Q = this.readResolve;
      this.readResolve = undefined, this.readReject = undefined, Q({ done: true, value: undefined });
    }
  }
  error(Q) {
    if (this.hasError = Q, this.readReject) {
      let X = this.readReject;
      this.readResolve = undefined, this.readReject = undefined, X(Q);
    }
  }
  return() {
    if (this.isDone = true, this.returned)
      this.returned();
    return Promise.resolve({ done: true, value: undefined });
  }
}

class yQ {
  sendMcpMessage;
  isClosed = false;
  constructor(Q) {
    this.sendMcpMessage = Q;
  }
  onclose;
  onerror;
  onmessage;
  async start() {}
  async send(Q) {
    if (this.isClosed)
      throw Error("Transport is closed");
    this.sendMcpMessage(Q);
  }
  async close() {
    if (this.isClosed)
      return;
    this.isClosed = true, this.onclose?.();
  }
}

class v9 {
  transport;
  isSingleUserTurn;
  canUseTool;
  hooks;
  abortController;
  jsonSchema;
  initConfig;
  onElicitation;
  pendingControlResponses = new Map;
  cleanupPerformed = false;
  sdkMessages;
  inputStream = new k9;
  initialization;
  cancelControllers = new Map;
  hookCallbacks = new Map;
  nextCallbackId = 0;
  sdkMcpTransports = new Map;
  sdkMcpServerInstances = new Map;
  pendingMcpResponses = new Map;
  firstResultReceivedResolve;
  firstResultReceived = false;
  hasBidirectionalNeeds() {
    return this.sdkMcpTransports.size > 0 || this.hooks !== undefined && Object.keys(this.hooks).length > 0 || this.canUseTool !== undefined || this.onElicitation !== undefined;
  }
  constructor(Q, X, Y, $, J, W = new Map, G, H, B) {
    this.transport = Q;
    this.isSingleUserTurn = X;
    this.canUseTool = Y;
    this.hooks = $;
    this.abortController = J;
    this.jsonSchema = G;
    this.initConfig = H;
    this.onElicitation = B;
    for (let [z, K] of W)
      this.connectSdkMcpServer(z, K);
    this.sdkMessages = this.readSdkMessages(), this.readMessages(), this.initialization = this.initialize(), this.initialization.catch(() => {});
  }
  setError(Q) {
    this.inputStream.error(Q);
  }
  async stopTask(Q) {
    await this.request({ subtype: "stop_task", task_id: Q });
  }
  close() {
    this.cleanup();
  }
  cleanup(Q) {
    if (this.cleanupPerformed)
      return;
    this.cleanupPerformed = true;
    try {
      this.transport.close();
      let X = Error("Query closed before response received");
      for (let { reject: Y } of this.pendingControlResponses.values())
        Y(X);
      this.pendingControlResponses.clear();
      for (let { reject: Y } of this.pendingMcpResponses.values())
        Y(X);
      this.pendingMcpResponses.clear(), this.cancelControllers.clear(), this.hookCallbacks.clear();
      for (let Y of this.sdkMcpTransports.values())
        try {
          Y.close();
        } catch {}
      if (this.sdkMcpTransports.clear(), Q)
        this.inputStream.error(Q);
      else
        this.inputStream.done();
    } catch (X) {}
  }
  next(...[Q]) {
    return this.sdkMessages.next(...[Q]);
  }
  return(Q) {
    return this.sdkMessages.return(Q);
  }
  throw(Q) {
    return this.sdkMessages.throw(Q);
  }
  [Symbol.asyncIterator]() {
    return this.sdkMessages;
  }
  [Symbol.asyncDispose]() {
    return this.sdkMessages[Symbol.asyncDispose]();
  }
  async readMessages() {
    try {
      for await (let Q of this.transport.readMessages()) {
        if (Q.type === "control_response") {
          let X = this.pendingControlResponses.get(Q.response.request_id);
          if (X)
            X.handler(Q.response);
          continue;
        } else if (Q.type === "control_request") {
          this.handleControlRequest(Q);
          continue;
        } else if (Q.type === "control_cancel_request") {
          this.handleControlCancelRequest(Q);
          continue;
        } else if (Q.type === "keep_alive")
          continue;
        if (Q.type === "streamlined_text" || Q.type === "streamlined_tool_use_summary")
          continue;
        if (Q.type === "result") {
          if (this.firstResultReceived = true, this.firstResultReceivedResolve)
            this.firstResultReceivedResolve();
          if (this.isSingleUserTurn)
            j1("[Query.readMessages] First result received for single-turn query, closing stdin"), this.transport.endInput();
        }
        this.inputStream.enqueue(Q);
      }
      if (this.firstResultReceivedResolve)
        this.firstResultReceivedResolve();
      this.inputStream.done(), this.cleanup();
    } catch (Q) {
      if (this.firstResultReceivedResolve)
        this.firstResultReceivedResolve();
      this.inputStream.error(Q), this.cleanup(Q);
    }
  }
  async handleControlRequest(Q) {
    let X = new AbortController;
    this.cancelControllers.set(Q.request_id, X);
    try {
      let Y = await this.processControlRequest(Q, X.signal), $ = { type: "control_response", response: { subtype: "success", request_id: Q.request_id, response: Y } };
      await Promise.resolve(this.transport.write(M0($) + `
`));
    } catch (Y) {
      let $ = { type: "control_response", response: { subtype: "error", request_id: Q.request_id, error: Y.message || String(Y) } };
      await Promise.resolve(this.transport.write(M0($) + `
`));
    } finally {
      this.cancelControllers.delete(Q.request_id);
    }
  }
  handleControlCancelRequest(Q) {
    let X = this.cancelControllers.get(Q.request_id);
    if (X)
      X.abort(), this.cancelControllers.delete(Q.request_id);
  }
  async processControlRequest(Q, X) {
    if (Q.request.subtype === "can_use_tool") {
      if (!this.canUseTool)
        throw Error("canUseTool callback is not provided.");
      return { ...await this.canUseTool(Q.request.tool_name, Q.request.input, { signal: X, suggestions: Q.request.permission_suggestions, blockedPath: Q.request.blocked_path, decisionReason: Q.request.decision_reason, toolUseID: Q.request.tool_use_id, agentID: Q.request.agent_id }), toolUseID: Q.request.tool_use_id };
    } else if (Q.request.subtype === "hook_callback")
      return await this.handleHookCallbacks(Q.request.callback_id, Q.request.input, Q.request.tool_use_id, X);
    else if (Q.request.subtype === "mcp_message") {
      let Y = Q.request, $ = this.sdkMcpTransports.get(Y.server_name);
      if (!$)
        throw Error(`SDK MCP server not found: ${Y.server_name}`);
      if ("method" in Y.message && "id" in Y.message && Y.message.id !== null)
        return { mcp_response: await this.handleMcpControlRequest(Y.server_name, Y, $) };
      else {
        if ($.onmessage)
          $.onmessage(Y.message);
        return { mcp_response: { jsonrpc: "2.0", result: {}, id: 0 } };
      }
    } else if (Q.request.subtype === "elicitation") {
      let Y = Q.request;
      if (this.onElicitation)
        return await this.onElicitation({ serverName: Y.mcp_server_name, message: Y.message, mode: Y.mode, url: Y.url, elicitationId: Y.elicitation_id, requestedSchema: Y.requested_schema }, { signal: X });
      return { action: "decline" };
    }
    throw Error("Unsupported control request subtype: " + Q.request.subtype);
  }
  async* readSdkMessages() {
    for await (let Q of this.inputStream)
      yield Q;
  }
  async initialize() {
    let Q;
    if (this.hooks) {
      Q = {};
      for (let [J, W] of Object.entries(this.hooks))
        if (W.length > 0)
          Q[J] = W.map((G) => {
            let H = [];
            for (let B of G.hooks) {
              let z = `hook_${this.nextCallbackId++}`;
              this.hookCallbacks.set(z, B), H.push(z);
            }
            return { matcher: G.matcher, hookCallbackIds: H, timeout: G.timeout };
          });
    }
    let X = this.sdkMcpTransports.size > 0 ? Array.from(this.sdkMcpTransports.keys()) : undefined, Y = { subtype: "initialize", hooks: Q, sdkMcpServers: X, jsonSchema: this.jsonSchema, systemPrompt: this.initConfig?.systemPrompt, appendSystemPrompt: this.initConfig?.appendSystemPrompt, agents: this.initConfig?.agents, promptSuggestions: this.initConfig?.promptSuggestions };
    return (await this.request(Y)).response;
  }
  async interrupt() {
    await this.request({ subtype: "interrupt" });
  }
  async setPermissionMode(Q) {
    await this.request({ subtype: "set_permission_mode", mode: Q });
  }
  async setModel(Q) {
    await this.request({ subtype: "set_model", model: Q });
  }
  async setMaxThinkingTokens(Q) {
    await this.request({ subtype: "set_max_thinking_tokens", max_thinking_tokens: Q });
  }
  async applyFlagSettings(Q) {
    await this.request({ subtype: "apply_flag_settings", settings: Q });
  }
  async getSettings() {
    return (await this.request({ subtype: "get_settings" })).response;
  }
  async rewindFiles(Q, X) {
    return (await this.request({ subtype: "rewind_files", user_message_id: Q, dry_run: X?.dryRun })).response;
  }
  async enableRemoteControl(Q) {
    return (await this.request({ subtype: "remote_control", enabled: Q })).response;
  }
  async setProactive(Q) {
    await this.request({ subtype: "set_proactive", enabled: Q });
  }
  async processPendingPermissionRequests(Q) {
    for (let X of Q)
      if (X.request.subtype === "can_use_tool")
        this.handleControlRequest(X).catch(() => {});
  }
  request(Q) {
    let X = Math.random().toString(36).substring(2, 15), Y = { request_id: X, type: "control_request", request: Q };
    return new Promise(($, J) => {
      this.pendingControlResponses.set(X, { handler: (W) => {
        if (this.pendingControlResponses.delete(X), W.subtype === "success")
          $(W);
        else if (J(Error(W.error)), W.pending_permission_requests)
          this.processPendingPermissionRequests(W.pending_permission_requests);
      }, reject: J }), Promise.resolve(this.transport.write(M0(Y) + `
`));
    });
  }
  async initializationResult() {
    return this.initialization;
  }
  async supportedCommands() {
    return (await this.initialization).commands;
  }
  async supportedModels() {
    return (await this.initialization).models;
  }
  async supportedAgents() {
    return (await this.initialization).agents;
  }
  async reconnectMcpServer(Q) {
    await this.request({ subtype: "mcp_reconnect", serverName: Q });
  }
  async toggleMcpServer(Q, X) {
    await this.request({ subtype: "mcp_toggle", serverName: Q, enabled: X });
  }
  async mcpAuthenticate(Q) {
    return (await this.request({ subtype: "mcp_authenticate", serverName: Q })).response;
  }
  async mcpClearAuth(Q) {
    return (await this.request({ subtype: "mcp_clear_auth", serverName: Q })).response;
  }
  async mcpSubmitOAuthCallbackUrl(Q, X) {
    return (await this.request({ subtype: "mcp_oauth_callback_url", serverName: Q, callbackUrl: X })).response;
  }
  async mcpServerStatus() {
    return (await this.request({ subtype: "mcp_status" })).response.mcpServers;
  }
  async setMcpServers(Q) {
    let X = {}, Y = {};
    for (let [H, B] of Object.entries(Q))
      if (B.type === "sdk" && "instance" in B)
        X[H] = B.instance;
      else
        Y[H] = B;
    let $ = new Set(this.sdkMcpServerInstances.keys()), J = new Set(Object.keys(X));
    for (let H of $)
      if (!J.has(H))
        await this.disconnectSdkMcpServer(H);
    for (let [H, B] of Object.entries(X))
      if (!$.has(H))
        this.connectSdkMcpServer(H, B);
    let W = {};
    for (let H of Object.keys(X))
      W[H] = { type: "sdk", name: H };
    return (await this.request({ subtype: "mcp_set_servers", servers: { ...Y, ...W } })).response;
  }
  async accountInfo() {
    return (await this.initialization).account;
  }
  async streamInput(Q) {
    j1("[Query.streamInput] Starting to process input stream");
    try {
      let X = 0;
      for await (let Y of Q) {
        if (X++, j1(`[Query.streamInput] Processing message ${X}: ${Y.type}`), this.abortController?.signal.aborted)
          break;
        await Promise.resolve(this.transport.write(M0(Y) + `
`));
      }
      if (j1(`[Query.streamInput] Finished processing ${X} messages from input stream`), X > 0 && this.hasBidirectionalNeeds())
        j1("[Query.streamInput] Has bidirectional needs, waiting for first result"), await this.waitForFirstResult();
      j1("[Query] Calling transport.endInput() to close stdin to CLI process"), this.transport.endInput();
    } catch (X) {
      if (!(X instanceof m0))
        throw X;
    }
  }
  waitForFirstResult() {
    if (this.firstResultReceived)
      return j1("[Query.waitForFirstResult] Result already received, returning immediately"), Promise.resolve();
    return new Promise((Q) => {
      if (this.abortController?.signal.aborted) {
        Q();
        return;
      }
      this.abortController?.signal.addEventListener("abort", () => Q(), { once: true }), this.firstResultReceivedResolve = Q;
    });
  }
  handleHookCallbacks(Q, X, Y, $) {
    let J = this.hookCallbacks.get(Q);
    if (!J)
      throw Error(`No hook callback found for ID: ${Q}`);
    return J(X, Y, { signal: $ });
  }
  connectSdkMcpServer(Q, X) {
    let Y = new yQ(($) => this.sendMcpServerMessageToCli(Q, $));
    this.sdkMcpTransports.set(Q, Y), this.sdkMcpServerInstances.set(Q, X), X.connect(Y);
  }
  async disconnectSdkMcpServer(Q) {
    let X = this.sdkMcpTransports.get(Q);
    if (X)
      await X.close(), this.sdkMcpTransports.delete(Q);
    this.sdkMcpServerInstances.delete(Q);
  }
  sendMcpServerMessageToCli(Q, X) {
    if ("id" in X && X.id !== null && X.id !== undefined) {
      let $ = `${Q}:${X.id}`, J = this.pendingMcpResponses.get($);
      if (J) {
        J.resolve(X), this.pendingMcpResponses.delete($);
        return;
      }
    }
    let Y = { type: "control_request", request_id: BU(), request: { subtype: "mcp_message", server_name: Q, message: X } };
    this.transport.write(M0(Y) + `
`);
  }
  handleMcpControlRequest(Q, X, Y) {
    let $ = "id" in X.message ? X.message.id : null, J = `${Q}:${$}`;
    return new Promise((W, G) => {
      let H = () => {
        this.pendingMcpResponses.delete(J);
      }, B = (K) => {
        H(), W(K);
      }, z = (K) => {
        H(), G(K);
      };
      if (this.pendingMcpResponses.set(J, { resolve: B, reject: z }), Y.onmessage)
        Y.onmessage(X.message);
      else {
        H(), G(Error("No message handler registered"));
        return;
      }
    });
  }
}
var jU = AU(wU);
var m1 = {};
_Q(m1, { void: () => NL, util: () => d, unknown: () => FL, union: () => wL, undefined: () => qL, tuple: () => RL, transformer: () => vL, symbol: () => VL, string: () => GJ, strictObject: () => ML, setErrorMap: () => yU, set: () => EL, record: () => IL, quotelessJson: () => TU, promise: () => kL, preprocess: () => yL, pipeline: () => gL, ostring: () => hL, optional: () => TL, onumber: () => fL, oboolean: () => uL, objectUtil: () => pQ, object: () => nQ, number: () => HJ, nullable: () => xL, null: () => UL, never: () => OL, nativeEnum: () => _L, nan: () => BL, map: () => bL, makeIssue: () => g9, literal: () => SL, lazy: () => ZL, late: () => GL, isValid: () => y1, isDirty: () => r4, isAsync: () => d6, isAborted: () => o4, intersection: () => jL, instanceof: () => HL, getParsedType: () => q1, getErrorMap: () => p6, function: () => PL, enum: () => CL, effect: () => vL, discriminatedUnion: () => AL, defaultErrorMap: () => R1, datetimeRegex: () => $J, date: () => KL, custom: () => WJ, coerce: () => mL, boolean: () => BJ, bigint: () => zL, array: () => DL, any: () => LL, addIssueToContext: () => b, ZodVoid: () => f9, ZodUnknown: () => g1, ZodUnion: () => a6, ZodUndefined: () => r6, ZodType: () => p, ZodTuple: () => L1, ZodTransformer: () => X1, ZodSymbol: () => h9, ZodString: () => s0, ZodSet: () => U6, ZodSchema: () => p, ZodRecord: () => u9, ZodReadonly: () => J9, ZodPromise: () => L6, ZodPipeline: () => c9, ZodParsedType: () => I, ZodOptional: () => l0, ZodObject: () => U0, ZodNumber: () => h1, ZodNullable: () => b1, ZodNull: () => t6, ZodNever: () => U1, ZodNativeEnum: () => X9, ZodNaN: () => l9, ZodMap: () => m9, ZodLiteral: () => Q9, ZodLazy: () => e6, ZodIssueCode: () => w, ZodIntersection: () => s6, ZodFunction: () => n6, ZodFirstPartyTypeKind: () => A, ZodError: () => x0, ZodEnum: () => u1, ZodEffects: () => X1, ZodDiscriminatedUnion: () => t4, ZodDefault: () => Y9, ZodDate: () => V6, ZodCatch: () => $9, ZodBranded: () => a4, ZodBoolean: () => o6, ZodBigInt: () => f1, ZodArray: () => e0, ZodAny: () => q6, Schema: () => p, ParseStatus: () => A0, OK: () => P0, NEVER: () => lL, INVALID: () => x, EMPTY_PATH: () => gU, DIRTY: () => K6, BRAND: () => WL });
var d;
(function(Q) {
  Q.assertEqual = (J) => {};
  function X(J) {}
  Q.assertIs = X;
  function Y(J) {
    throw Error();
  }
  Q.assertNever = Y, Q.arrayToEnum = (J) => {
    let W = {};
    for (let G of J)
      W[G] = G;
    return W;
  }, Q.getValidEnumValues = (J) => {
    let W = Q.objectKeys(J).filter((H) => typeof J[J[H]] !== "number"), G = {};
    for (let H of W)
      G[H] = J[H];
    return Q.objectValues(G);
  }, Q.objectValues = (J) => {
    return Q.objectKeys(J).map(function(W) {
      return J[W];
    });
  }, Q.objectKeys = typeof Object.keys === "function" ? (J) => Object.keys(J) : (J) => {
    let W = [];
    for (let G in J)
      if (Object.prototype.hasOwnProperty.call(J, G))
        W.push(G);
    return W;
  }, Q.find = (J, W) => {
    for (let G of J)
      if (W(G))
        return G;
    return;
  }, Q.isInteger = typeof Number.isInteger === "function" ? (J) => Number.isInteger(J) : (J) => typeof J === "number" && Number.isFinite(J) && Math.floor(J) === J;
  function $(J, W = " | ") {
    return J.map((G) => typeof G === "string" ? `'${G}'` : G).join(W);
  }
  Q.joinValues = $, Q.jsonStringifyReplacer = (J, W) => {
    if (typeof W === "bigint")
      return W.toString();
    return W;
  };
})(d || (d = {}));
var pQ;
(function(Q) {
  Q.mergeShapes = (X, Y) => {
    return { ...X, ...Y };
  };
})(pQ || (pQ = {}));
var I = d.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]);
var q1 = (Q) => {
  switch (typeof Q) {
    case "undefined":
      return I.undefined;
    case "string":
      return I.string;
    case "number":
      return Number.isNaN(Q) ? I.nan : I.number;
    case "boolean":
      return I.boolean;
    case "function":
      return I.function;
    case "bigint":
      return I.bigint;
    case "symbol":
      return I.symbol;
    case "object":
      if (Array.isArray(Q))
        return I.array;
      if (Q === null)
        return I.null;
      if (Q.then && typeof Q.then === "function" && Q.catch && typeof Q.catch === "function")
        return I.promise;
      if (typeof Map < "u" && Q instanceof Map)
        return I.map;
      if (typeof Set < "u" && Q instanceof Set)
        return I.set;
      if (typeof Date < "u" && Q instanceof Date)
        return I.date;
      return I.object;
    default:
      return I.unknown;
  }
};
var w = d.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
var TU = (Q) => {
  return JSON.stringify(Q, null, 2).replace(/"([^"]+)":/g, "$1:");
};

class x0 extends Error {
  get errors() {
    return this.issues;
  }
  constructor(Q) {
    super();
    this.issues = [], this.addIssue = (Y) => {
      this.issues = [...this.issues, Y];
    }, this.addIssues = (Y = []) => {
      this.issues = [...this.issues, ...Y];
    };
    let X = new.target.prototype;
    if (Object.setPrototypeOf)
      Object.setPrototypeOf(this, X);
    else
      this.__proto__ = X;
    this.name = "ZodError", this.issues = Q;
  }
  format(Q) {
    let X = Q || function(J) {
      return J.message;
    }, Y = { _errors: [] }, $ = (J) => {
      for (let W of J.issues)
        if (W.code === "invalid_union")
          W.unionErrors.map($);
        else if (W.code === "invalid_return_type")
          $(W.returnTypeError);
        else if (W.code === "invalid_arguments")
          $(W.argumentsError);
        else if (W.path.length === 0)
          Y._errors.push(X(W));
        else {
          let G = Y, H = 0;
          while (H < W.path.length) {
            let B = W.path[H];
            if (H !== W.path.length - 1)
              G[B] = G[B] || { _errors: [] };
            else
              G[B] = G[B] || { _errors: [] }, G[B]._errors.push(X(W));
            G = G[B], H++;
          }
        }
    };
    return $(this), Y;
  }
  static assert(Q) {
    if (!(Q instanceof x0))
      throw Error(`Not a ZodError: ${Q}`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, d.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(Q = (X) => X.message) {
    let X = {}, Y = [];
    for (let $ of this.issues)
      if ($.path.length > 0) {
        let J = $.path[0];
        X[J] = X[J] || [], X[J].push(Q($));
      } else
        Y.push(Q($));
    return { formErrors: Y, fieldErrors: X };
  }
  get formErrors() {
    return this.flatten();
  }
}
x0.create = (Q) => {
  return new x0(Q);
};
var xU = (Q, X) => {
  let Y;
  switch (Q.code) {
    case w.invalid_type:
      if (Q.received === I.undefined)
        Y = "Required";
      else
        Y = `Expected ${Q.expected}, received ${Q.received}`;
      break;
    case w.invalid_literal:
      Y = `Invalid literal value, expected ${JSON.stringify(Q.expected, d.jsonStringifyReplacer)}`;
      break;
    case w.unrecognized_keys:
      Y = `Unrecognized key(s) in object: ${d.joinValues(Q.keys, ", ")}`;
      break;
    case w.invalid_union:
      Y = "Invalid input";
      break;
    case w.invalid_union_discriminator:
      Y = `Invalid discriminator value. Expected ${d.joinValues(Q.options)}`;
      break;
    case w.invalid_enum_value:
      Y = `Invalid enum value. Expected ${d.joinValues(Q.options)}, received '${Q.received}'`;
      break;
    case w.invalid_arguments:
      Y = "Invalid function arguments";
      break;
    case w.invalid_return_type:
      Y = "Invalid function return type";
      break;
    case w.invalid_date:
      Y = "Invalid date";
      break;
    case w.invalid_string:
      if (typeof Q.validation === "object")
        if ("includes" in Q.validation) {
          if (Y = `Invalid input: must include "${Q.validation.includes}"`, typeof Q.validation.position === "number")
            Y = `${Y} at one or more positions greater than or equal to ${Q.validation.position}`;
        } else if ("startsWith" in Q.validation)
          Y = `Invalid input: must start with "${Q.validation.startsWith}"`;
        else if ("endsWith" in Q.validation)
          Y = `Invalid input: must end with "${Q.validation.endsWith}"`;
        else
          d.assertNever(Q.validation);
      else if (Q.validation !== "regex")
        Y = `Invalid ${Q.validation}`;
      else
        Y = "Invalid";
      break;
    case w.too_small:
      if (Q.type === "array")
        Y = `Array must contain ${Q.exact ? "exactly" : Q.inclusive ? "at least" : "more than"} ${Q.minimum} element(s)`;
      else if (Q.type === "string")
        Y = `String must contain ${Q.exact ? "exactly" : Q.inclusive ? "at least" : "over"} ${Q.minimum} character(s)`;
      else if (Q.type === "number")
        Y = `Number must be ${Q.exact ? "exactly equal to " : Q.inclusive ? "greater than or equal to " : "greater than "}${Q.minimum}`;
      else if (Q.type === "bigint")
        Y = `Number must be ${Q.exact ? "exactly equal to " : Q.inclusive ? "greater than or equal to " : "greater than "}${Q.minimum}`;
      else if (Q.type === "date")
        Y = `Date must be ${Q.exact ? "exactly equal to " : Q.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(Q.minimum))}`;
      else
        Y = "Invalid input";
      break;
    case w.too_big:
      if (Q.type === "array")
        Y = `Array must contain ${Q.exact ? "exactly" : Q.inclusive ? "at most" : "less than"} ${Q.maximum} element(s)`;
      else if (Q.type === "string")
        Y = `String must contain ${Q.exact ? "exactly" : Q.inclusive ? "at most" : "under"} ${Q.maximum} character(s)`;
      else if (Q.type === "number")
        Y = `Number must be ${Q.exact ? "exactly" : Q.inclusive ? "less than or equal to" : "less than"} ${Q.maximum}`;
      else if (Q.type === "bigint")
        Y = `BigInt must be ${Q.exact ? "exactly" : Q.inclusive ? "less than or equal to" : "less than"} ${Q.maximum}`;
      else if (Q.type === "date")
        Y = `Date must be ${Q.exact ? "exactly" : Q.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(Q.maximum))}`;
      else
        Y = "Invalid input";
      break;
    case w.custom:
      Y = "Invalid input";
      break;
    case w.invalid_intersection_types:
      Y = "Intersection results could not be merged";
      break;
    case w.not_multiple_of:
      Y = `Number must be a multiple of ${Q.multipleOf}`;
      break;
    case w.not_finite:
      Y = "Number must be finite";
      break;
    default:
      Y = X.defaultError, d.assertNever(Q);
  }
  return { message: Y };
};
var R1 = xU;
var s5 = R1;
function yU(Q) {
  s5 = Q;
}
function p6() {
  return s5;
}
var g9 = (Q) => {
  let { data: X, path: Y, errorMaps: $, issueData: J } = Q, W = [...Y, ...J.path || []], G = { ...J, path: W };
  if (J.message !== undefined)
    return { ...J, path: W, message: J.message };
  let H = "", B = $.filter((z) => !!z).slice().reverse();
  for (let z of B)
    H = z(G, { data: X, defaultError: H }).message;
  return { ...J, path: W, message: H };
};
var gU = [];
function b(Q, X) {
  let Y = p6(), $ = g9({ issueData: X, data: Q.data, path: Q.path, errorMaps: [Q.common.contextualErrorMap, Q.schemaErrorMap, Y, Y === R1 ? undefined : R1].filter((J) => !!J) });
  Q.common.issues.push($);
}

class A0 {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid")
      this.value = "dirty";
  }
  abort() {
    if (this.value !== "aborted")
      this.value = "aborted";
  }
  static mergeArray(Q, X) {
    let Y = [];
    for (let $ of X) {
      if ($.status === "aborted")
        return x;
      if ($.status === "dirty")
        Q.dirty();
      Y.push($.value);
    }
    return { status: Q.value, value: Y };
  }
  static async mergeObjectAsync(Q, X) {
    let Y = [];
    for (let $ of X) {
      let J = await $.key, W = await $.value;
      Y.push({ key: J, value: W });
    }
    return A0.mergeObjectSync(Q, Y);
  }
  static mergeObjectSync(Q, X) {
    let Y = {};
    for (let $ of X) {
      let { key: J, value: W } = $;
      if (J.status === "aborted")
        return x;
      if (W.status === "aborted")
        return x;
      if (J.status === "dirty")
        Q.dirty();
      if (W.status === "dirty")
        Q.dirty();
      if (J.value !== "__proto__" && (typeof W.value < "u" || $.alwaysSet))
        Y[J.value] = W.value;
    }
    return { status: Q.value, value: Y };
  }
}
var x = Object.freeze({ status: "aborted" });
var K6 = (Q) => ({ status: "dirty", value: Q });
var P0 = (Q) => ({ status: "valid", value: Q });
var o4 = (Q) => Q.status === "aborted";
var r4 = (Q) => Q.status === "dirty";
var y1 = (Q) => Q.status === "valid";
var d6 = (Q) => typeof Promise < "u" && Q instanceof Promise;
var S;
(function(Q) {
  Q.errToObj = (X) => typeof X === "string" ? { message: X } : X || {}, Q.toString = (X) => typeof X === "string" ? X : X?.message;
})(S || (S = {}));

class Q1 {
  constructor(Q, X, Y, $) {
    this._cachedPath = [], this.parent = Q, this.data = X, this._path = Y, this._key = $;
  }
  get path() {
    if (!this._cachedPath.length)
      if (Array.isArray(this._key))
        this._cachedPath.push(...this._path, ...this._key);
      else
        this._cachedPath.push(...this._path, this._key);
    return this._cachedPath;
  }
}
var e5 = (Q, X) => {
  if (y1(X))
    return { success: true, data: X.value };
  else {
    if (!Q.common.issues.length)
      throw Error("Validation failed but no issues detected.");
    return { success: false, get error() {
      if (this._error)
        return this._error;
      let Y = new x0(Q.common.issues);
      return this._error = Y, this._error;
    } };
  }
};
function m(Q) {
  if (!Q)
    return {};
  let { errorMap: X, invalid_type_error: Y, required_error: $, description: J } = Q;
  if (X && (Y || $))
    throw Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  if (X)
    return { errorMap: X, description: J };
  return { errorMap: (G, H) => {
    let { message: B } = Q;
    if (G.code === "invalid_enum_value")
      return { message: B ?? H.defaultError };
    if (typeof H.data > "u")
      return { message: B ?? $ ?? H.defaultError };
    if (G.code !== "invalid_type")
      return { message: H.defaultError };
    return { message: B ?? Y ?? H.defaultError };
  }, description: J };
}

class p {
  get description() {
    return this._def.description;
  }
  _getType(Q) {
    return q1(Q.data);
  }
  _getOrReturnCtx(Q, X) {
    return X || { common: Q.parent.common, data: Q.data, parsedType: q1(Q.data), schemaErrorMap: this._def.errorMap, path: Q.path, parent: Q.parent };
  }
  _processInputParams(Q) {
    return { status: new A0, ctx: { common: Q.parent.common, data: Q.data, parsedType: q1(Q.data), schemaErrorMap: this._def.errorMap, path: Q.path, parent: Q.parent } };
  }
  _parseSync(Q) {
    let X = this._parse(Q);
    if (d6(X))
      throw Error("Synchronous parse encountered promise.");
    return X;
  }
  _parseAsync(Q) {
    let X = this._parse(Q);
    return Promise.resolve(X);
  }
  parse(Q, X) {
    let Y = this.safeParse(Q, X);
    if (Y.success)
      return Y.data;
    throw Y.error;
  }
  safeParse(Q, X) {
    let Y = { common: { issues: [], async: X?.async ?? false, contextualErrorMap: X?.errorMap }, path: X?.path || [], schemaErrorMap: this._def.errorMap, parent: null, data: Q, parsedType: q1(Q) }, $ = this._parseSync({ data: Q, path: Y.path, parent: Y });
    return e5(Y, $);
  }
  "~validate"(Q) {
    let X = { common: { issues: [], async: !!this["~standard"].async }, path: [], schemaErrorMap: this._def.errorMap, parent: null, data: Q, parsedType: q1(Q) };
    if (!this["~standard"].async)
      try {
        let Y = this._parseSync({ data: Q, path: [], parent: X });
        return y1(Y) ? { value: Y.value } : { issues: X.common.issues };
      } catch (Y) {
        if (Y?.message?.toLowerCase()?.includes("encountered"))
          this["~standard"].async = true;
        X.common = { issues: [], async: true };
      }
    return this._parseAsync({ data: Q, path: [], parent: X }).then((Y) => y1(Y) ? { value: Y.value } : { issues: X.common.issues });
  }
  async parseAsync(Q, X) {
    let Y = await this.safeParseAsync(Q, X);
    if (Y.success)
      return Y.data;
    throw Y.error;
  }
  async safeParseAsync(Q, X) {
    let Y = { common: { issues: [], contextualErrorMap: X?.errorMap, async: true }, path: X?.path || [], schemaErrorMap: this._def.errorMap, parent: null, data: Q, parsedType: q1(Q) }, $ = this._parse({ data: Q, path: Y.path, parent: Y }), J = await (d6($) ? $ : Promise.resolve($));
    return e5(Y, J);
  }
  refine(Q, X) {
    let Y = ($) => {
      if (typeof X === "string" || typeof X > "u")
        return { message: X };
      else if (typeof X === "function")
        return X($);
      else
        return X;
    };
    return this._refinement(($, J) => {
      let W = Q($), G = () => J.addIssue({ code: w.custom, ...Y($) });
      if (typeof Promise < "u" && W instanceof Promise)
        return W.then((H) => {
          if (!H)
            return G(), false;
          else
            return true;
        });
      if (!W)
        return G(), false;
      else
        return true;
    });
  }
  refinement(Q, X) {
    return this._refinement((Y, $) => {
      if (!Q(Y))
        return $.addIssue(typeof X === "function" ? X(Y, $) : X), false;
      else
        return true;
    });
  }
  _refinement(Q) {
    return new X1({ schema: this, typeName: A.ZodEffects, effect: { type: "refinement", refinement: Q } });
  }
  superRefine(Q) {
    return this._refinement(Q);
  }
  constructor(Q) {
    this.spa = this.safeParseAsync, this._def = Q, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = { version: 1, vendor: "zod", validate: (X) => this["~validate"](X) };
  }
  optional() {
    return l0.create(this, this._def);
  }
  nullable() {
    return b1.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return e0.create(this);
  }
  promise() {
    return L6.create(this, this._def);
  }
  or(Q) {
    return a6.create([this, Q], this._def);
  }
  and(Q) {
    return s6.create(this, Q, this._def);
  }
  transform(Q) {
    return new X1({ ...m(this._def), schema: this, typeName: A.ZodEffects, effect: { type: "transform", transform: Q } });
  }
  default(Q) {
    let X = typeof Q === "function" ? Q : () => Q;
    return new Y9({ ...m(this._def), innerType: this, defaultValue: X, typeName: A.ZodDefault });
  }
  brand() {
    return new a4({ typeName: A.ZodBranded, type: this, ...m(this._def) });
  }
  catch(Q) {
    let X = typeof Q === "function" ? Q : () => Q;
    return new $9({ ...m(this._def), innerType: this, catchValue: X, typeName: A.ZodCatch });
  }
  describe(Q) {
    return new this.constructor({ ...this._def, description: Q });
  }
  pipe(Q) {
    return c9.create(this, Q);
  }
  readonly() {
    return J9.create(this);
  }
  isOptional() {
    return this.safeParse(undefined).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
var hU = /^c[^\s-]{8,}$/i;
var fU = /^[0-9a-z]+$/;
var uU = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
var mU = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
var lU = /^[a-z0-9_-]{21}$/i;
var cU = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
var pU = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var dU = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
var iU = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
var dQ;
var nU = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var oU = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
var rU = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
var tU = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var aU = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
var sU = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
var XJ = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))";
var eU = new RegExp(`^${XJ}$`);
function YJ(Q) {
  let X = "[0-5]\\d";
  if (Q.precision)
    X = `${X}\\.\\d{${Q.precision}}`;
  else if (Q.precision == null)
    X = `${X}(\\.\\d+)?`;
  let Y = Q.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${X})${Y}`;
}
function QL(Q) {
  return new RegExp(`^${YJ(Q)}$`);
}
function $J(Q) {
  let X = `${XJ}T${YJ(Q)}`, Y = [];
  if (Y.push(Q.local ? "Z?" : "Z"), Q.offset)
    Y.push("([+-]\\d{2}:?\\d{2})");
  return X = `${X}(${Y.join("|")})`, new RegExp(`^${X}$`);
}
function XL(Q, X) {
  if ((X === "v4" || !X) && nU.test(Q))
    return true;
  if ((X === "v6" || !X) && rU.test(Q))
    return true;
  return false;
}
function YL(Q, X) {
  if (!cU.test(Q))
    return false;
  try {
    let [Y] = Q.split(".");
    if (!Y)
      return false;
    let $ = Y.replace(/-/g, "+").replace(/_/g, "/").padEnd(Y.length + (4 - Y.length % 4) % 4, "="), J = JSON.parse(atob($));
    if (typeof J !== "object" || J === null)
      return false;
    if ("typ" in J && J?.typ !== "JWT")
      return false;
    if (!J.alg)
      return false;
    if (X && J.alg !== X)
      return false;
    return true;
  } catch {
    return false;
  }
}
function $L(Q, X) {
  if ((X === "v4" || !X) && oU.test(Q))
    return true;
  if ((X === "v6" || !X) && tU.test(Q))
    return true;
  return false;
}

class s0 extends p {
  _parse(Q) {
    if (this._def.coerce)
      Q.data = String(Q.data);
    if (this._getType(Q) !== I.string) {
      let J = this._getOrReturnCtx(Q);
      return b(J, { code: w.invalid_type, expected: I.string, received: J.parsedType }), x;
    }
    let Y = new A0, $ = undefined;
    for (let J of this._def.checks)
      if (J.kind === "min") {
        if (Q.data.length < J.value)
          $ = this._getOrReturnCtx(Q, $), b($, { code: w.too_small, minimum: J.value, type: "string", inclusive: true, exact: false, message: J.message }), Y.dirty();
      } else if (J.kind === "max") {
        if (Q.data.length > J.value)
          $ = this._getOrReturnCtx(Q, $), b($, { code: w.too_big, maximum: J.value, type: "string", inclusive: true, exact: false, message: J.message }), Y.dirty();
      } else if (J.kind === "length") {
        let W = Q.data.length > J.value, G = Q.data.length < J.value;
        if (W || G) {
          if ($ = this._getOrReturnCtx(Q, $), W)
            b($, { code: w.too_big, maximum: J.value, type: "string", inclusive: true, exact: true, message: J.message });
          else if (G)
            b($, { code: w.too_small, minimum: J.value, type: "string", inclusive: true, exact: true, message: J.message });
          Y.dirty();
        }
      } else if (J.kind === "email") {
        if (!dU.test(Q.data))
          $ = this._getOrReturnCtx(Q, $), b($, { validation: "email", code: w.invalid_string, message: J.message }), Y.dirty();
      } else if (J.kind === "emoji") {
        if (!dQ)
          dQ = new RegExp(iU, "u");
        if (!dQ.test(Q.data))
          $ = this._getOrReturnCtx(Q, $), b($, { validation: "emoji", code: w.invalid_string, message: J.message }), Y.dirty();
      } else if (J.kind === "uuid") {
        if (!mU.test(Q.data))
          $ = this._getOrReturnCtx(Q, $), b($, { validation: "uuid", code: w.invalid_string, message: J.message }), Y.dirty();
      } else if (J.kind === "nanoid") {
        if (!lU.test(Q.data))
          $ = this._getOrReturnCtx(Q, $), b($, { validation: "nanoid", code: w.invalid_string, message: J.message }), Y.dirty();
      } else if (J.kind === "cuid") {
        if (!hU.test(Q.data))
          $ = this._getOrReturnCtx(Q, $), b($, { validation: "cuid", code: w.invalid_string, message: J.message }), Y.dirty();
      } else if (J.kind === "cuid2") {
        if (!fU.test(Q.data))
          $ = this._getOrReturnCtx(Q, $), b($, { validation: "cuid2", code: w.invalid_string, message: J.message }), Y.dirty();
      } else if (J.kind === "ulid") {
        if (!uU.test(Q.data))
          $ = this._getOrReturnCtx(Q, $), b($, { validation: "ulid", code: w.invalid_string, message: J.message }), Y.dirty();
      } else if (J.kind === "url")
        try {
          new URL(Q.data);
        } catch {
          $ = this._getOrReturnCtx(Q, $), b($, { validation: "url", code: w.invalid_string, message: J.message }), Y.dirty();
        }
      else if (J.kind === "regex") {
        if (J.regex.lastIndex = 0, !J.regex.test(Q.data))
          $ = this._getOrReturnCtx(Q, $), b($, { validation: "regex", code: w.invalid_string, message: J.message }), Y.dirty();
      } else if (J.kind === "trim")
        Q.data = Q.data.trim();
      else if (J.kind === "includes") {
        if (!Q.data.includes(J.value, J.position))
          $ = this._getOrReturnCtx(Q, $), b($, { code: w.invalid_string, validation: { includes: J.value, position: J.position }, message: J.message }), Y.dirty();
      } else if (J.kind === "toLowerCase")
        Q.data = Q.data.toLowerCase();
      else if (J.kind === "toUpperCase")
        Q.data = Q.data.toUpperCase();
      else if (J.kind === "startsWith") {
        if (!Q.data.startsWith(J.value))
          $ = this._getOrReturnCtx(Q, $), b($, { code: w.invalid_string, validation: { startsWith: J.value }, message: J.message }), Y.dirty();
      } else if (J.kind === "endsWith") {
        if (!Q.data.endsWith(J.value))
          $ = this._getOrReturnCtx(Q, $), b($, { code: w.invalid_string, validation: { endsWith: J.value }, message: J.message }), Y.dirty();
      } else if (J.kind === "datetime") {
        if (!$J(J).test(Q.data))
          $ = this._getOrReturnCtx(Q, $), b($, { code: w.invalid_string, validation: "datetime", message: J.message }), Y.dirty();
      } else if (J.kind === "date") {
        if (!eU.test(Q.data))
          $ = this._getOrReturnCtx(Q, $), b($, { code: w.invalid_string, validation: "date", message: J.message }), Y.dirty();
      } else if (J.kind === "time") {
        if (!QL(J).test(Q.data))
          $ = this._getOrReturnCtx(Q, $), b($, { code: w.invalid_string, validation: "time", message: J.message }), Y.dirty();
      } else if (J.kind === "duration") {
        if (!pU.test(Q.data))
          $ = this._getOrReturnCtx(Q, $), b($, { validation: "duration", code: w.invalid_string, message: J.message }), Y.dirty();
      } else if (J.kind === "ip") {
        if (!XL(Q.data, J.version))
          $ = this._getOrReturnCtx(Q, $), b($, { validation: "ip", code: w.invalid_string, message: J.message }), Y.dirty();
      } else if (J.kind === "jwt") {
        if (!YL(Q.data, J.alg))
          $ = this._getOrReturnCtx(Q, $), b($, { validation: "jwt", code: w.invalid_string, message: J.message }), Y.dirty();
      } else if (J.kind === "cidr") {
        if (!$L(Q.data, J.version))
          $ = this._getOrReturnCtx(Q, $), b($, { validation: "cidr", code: w.invalid_string, message: J.message }), Y.dirty();
      } else if (J.kind === "base64") {
        if (!aU.test(Q.data))
          $ = this._getOrReturnCtx(Q, $), b($, { validation: "base64", code: w.invalid_string, message: J.message }), Y.dirty();
      } else if (J.kind === "base64url") {
        if (!sU.test(Q.data))
          $ = this._getOrReturnCtx(Q, $), b($, { validation: "base64url", code: w.invalid_string, message: J.message }), Y.dirty();
      } else
        d.assertNever(J);
    return { status: Y.value, value: Q.data };
  }
  _regex(Q, X, Y) {
    return this.refinement(($) => Q.test($), { validation: X, code: w.invalid_string, ...S.errToObj(Y) });
  }
  _addCheck(Q) {
    return new s0({ ...this._def, checks: [...this._def.checks, Q] });
  }
  email(Q) {
    return this._addCheck({ kind: "email", ...S.errToObj(Q) });
  }
  url(Q) {
    return this._addCheck({ kind: "url", ...S.errToObj(Q) });
  }
  emoji(Q) {
    return this._addCheck({ kind: "emoji", ...S.errToObj(Q) });
  }
  uuid(Q) {
    return this._addCheck({ kind: "uuid", ...S.errToObj(Q) });
  }
  nanoid(Q) {
    return this._addCheck({ kind: "nanoid", ...S.errToObj(Q) });
  }
  cuid(Q) {
    return this._addCheck({ kind: "cuid", ...S.errToObj(Q) });
  }
  cuid2(Q) {
    return this._addCheck({ kind: "cuid2", ...S.errToObj(Q) });
  }
  ulid(Q) {
    return this._addCheck({ kind: "ulid", ...S.errToObj(Q) });
  }
  base64(Q) {
    return this._addCheck({ kind: "base64", ...S.errToObj(Q) });
  }
  base64url(Q) {
    return this._addCheck({ kind: "base64url", ...S.errToObj(Q) });
  }
  jwt(Q) {
    return this._addCheck({ kind: "jwt", ...S.errToObj(Q) });
  }
  ip(Q) {
    return this._addCheck({ kind: "ip", ...S.errToObj(Q) });
  }
  cidr(Q) {
    return this._addCheck({ kind: "cidr", ...S.errToObj(Q) });
  }
  datetime(Q) {
    if (typeof Q === "string")
      return this._addCheck({ kind: "datetime", precision: null, offset: false, local: false, message: Q });
    return this._addCheck({ kind: "datetime", precision: typeof Q?.precision > "u" ? null : Q?.precision, offset: Q?.offset ?? false, local: Q?.local ?? false, ...S.errToObj(Q?.message) });
  }
  date(Q) {
    return this._addCheck({ kind: "date", message: Q });
  }
  time(Q) {
    if (typeof Q === "string")
      return this._addCheck({ kind: "time", precision: null, message: Q });
    return this._addCheck({ kind: "time", precision: typeof Q?.precision > "u" ? null : Q?.precision, ...S.errToObj(Q?.message) });
  }
  duration(Q) {
    return this._addCheck({ kind: "duration", ...S.errToObj(Q) });
  }
  regex(Q, X) {
    return this._addCheck({ kind: "regex", regex: Q, ...S.errToObj(X) });
  }
  includes(Q, X) {
    return this._addCheck({ kind: "includes", value: Q, position: X?.position, ...S.errToObj(X?.message) });
  }
  startsWith(Q, X) {
    return this._addCheck({ kind: "startsWith", value: Q, ...S.errToObj(X) });
  }
  endsWith(Q, X) {
    return this._addCheck({ kind: "endsWith", value: Q, ...S.errToObj(X) });
  }
  min(Q, X) {
    return this._addCheck({ kind: "min", value: Q, ...S.errToObj(X) });
  }
  max(Q, X) {
    return this._addCheck({ kind: "max", value: Q, ...S.errToObj(X) });
  }
  length(Q, X) {
    return this._addCheck({ kind: "length", value: Q, ...S.errToObj(X) });
  }
  nonempty(Q) {
    return this.min(1, S.errToObj(Q));
  }
  trim() {
    return new s0({ ...this._def, checks: [...this._def.checks, { kind: "trim" }] });
  }
  toLowerCase() {
    return new s0({ ...this._def, checks: [...this._def.checks, { kind: "toLowerCase" }] });
  }
  toUpperCase() {
    return new s0({ ...this._def, checks: [...this._def.checks, { kind: "toUpperCase" }] });
  }
  get isDatetime() {
    return !!this._def.checks.find((Q) => Q.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((Q) => Q.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((Q) => Q.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((Q) => Q.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((Q) => Q.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((Q) => Q.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((Q) => Q.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((Q) => Q.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((Q) => Q.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((Q) => Q.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((Q) => Q.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((Q) => Q.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((Q) => Q.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((Q) => Q.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((Q) => Q.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((Q) => Q.kind === "base64url");
  }
  get minLength() {
    let Q = null;
    for (let X of this._def.checks)
      if (X.kind === "min") {
        if (Q === null || X.value > Q)
          Q = X.value;
      }
    return Q;
  }
  get maxLength() {
    let Q = null;
    for (let X of this._def.checks)
      if (X.kind === "max") {
        if (Q === null || X.value < Q)
          Q = X.value;
      }
    return Q;
  }
}
s0.create = (Q) => {
  return new s0({ checks: [], typeName: A.ZodString, coerce: Q?.coerce ?? false, ...m(Q) });
};
function JL(Q, X) {
  let Y = (Q.toString().split(".")[1] || "").length, $ = (X.toString().split(".")[1] || "").length, J = Y > $ ? Y : $, W = Number.parseInt(Q.toFixed(J).replace(".", "")), G = Number.parseInt(X.toFixed(J).replace(".", ""));
  return W % G / 10 ** J;
}

class h1 extends p {
  constructor() {
    super(...arguments);
    this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(Q) {
    if (this._def.coerce)
      Q.data = Number(Q.data);
    if (this._getType(Q) !== I.number) {
      let J = this._getOrReturnCtx(Q);
      return b(J, { code: w.invalid_type, expected: I.number, received: J.parsedType }), x;
    }
    let Y = undefined, $ = new A0;
    for (let J of this._def.checks)
      if (J.kind === "int") {
        if (!d.isInteger(Q.data))
          Y = this._getOrReturnCtx(Q, Y), b(Y, { code: w.invalid_type, expected: "integer", received: "float", message: J.message }), $.dirty();
      } else if (J.kind === "min") {
        if (J.inclusive ? Q.data < J.value : Q.data <= J.value)
          Y = this._getOrReturnCtx(Q, Y), b(Y, { code: w.too_small, minimum: J.value, type: "number", inclusive: J.inclusive, exact: false, message: J.message }), $.dirty();
      } else if (J.kind === "max") {
        if (J.inclusive ? Q.data > J.value : Q.data >= J.value)
          Y = this._getOrReturnCtx(Q, Y), b(Y, { code: w.too_big, maximum: J.value, type: "number", inclusive: J.inclusive, exact: false, message: J.message }), $.dirty();
      } else if (J.kind === "multipleOf") {
        if (JL(Q.data, J.value) !== 0)
          Y = this._getOrReturnCtx(Q, Y), b(Y, { code: w.not_multiple_of, multipleOf: J.value, message: J.message }), $.dirty();
      } else if (J.kind === "finite") {
        if (!Number.isFinite(Q.data))
          Y = this._getOrReturnCtx(Q, Y), b(Y, { code: w.not_finite, message: J.message }), $.dirty();
      } else
        d.assertNever(J);
    return { status: $.value, value: Q.data };
  }
  gte(Q, X) {
    return this.setLimit("min", Q, true, S.toString(X));
  }
  gt(Q, X) {
    return this.setLimit("min", Q, false, S.toString(X));
  }
  lte(Q, X) {
    return this.setLimit("max", Q, true, S.toString(X));
  }
  lt(Q, X) {
    return this.setLimit("max", Q, false, S.toString(X));
  }
  setLimit(Q, X, Y, $) {
    return new h1({ ...this._def, checks: [...this._def.checks, { kind: Q, value: X, inclusive: Y, message: S.toString($) }] });
  }
  _addCheck(Q) {
    return new h1({ ...this._def, checks: [...this._def.checks, Q] });
  }
  int(Q) {
    return this._addCheck({ kind: "int", message: S.toString(Q) });
  }
  positive(Q) {
    return this._addCheck({ kind: "min", value: 0, inclusive: false, message: S.toString(Q) });
  }
  negative(Q) {
    return this._addCheck({ kind: "max", value: 0, inclusive: false, message: S.toString(Q) });
  }
  nonpositive(Q) {
    return this._addCheck({ kind: "max", value: 0, inclusive: true, message: S.toString(Q) });
  }
  nonnegative(Q) {
    return this._addCheck({ kind: "min", value: 0, inclusive: true, message: S.toString(Q) });
  }
  multipleOf(Q, X) {
    return this._addCheck({ kind: "multipleOf", value: Q, message: S.toString(X) });
  }
  finite(Q) {
    return this._addCheck({ kind: "finite", message: S.toString(Q) });
  }
  safe(Q) {
    return this._addCheck({ kind: "min", inclusive: true, value: Number.MIN_SAFE_INTEGER, message: S.toString(Q) })._addCheck({ kind: "max", inclusive: true, value: Number.MAX_SAFE_INTEGER, message: S.toString(Q) });
  }
  get minValue() {
    let Q = null;
    for (let X of this._def.checks)
      if (X.kind === "min") {
        if (Q === null || X.value > Q)
          Q = X.value;
      }
    return Q;
  }
  get maxValue() {
    let Q = null;
    for (let X of this._def.checks)
      if (X.kind === "max") {
        if (Q === null || X.value < Q)
          Q = X.value;
      }
    return Q;
  }
  get isInt() {
    return !!this._def.checks.find((Q) => Q.kind === "int" || Q.kind === "multipleOf" && d.isInteger(Q.value));
  }
  get isFinite() {
    let Q = null, X = null;
    for (let Y of this._def.checks)
      if (Y.kind === "finite" || Y.kind === "int" || Y.kind === "multipleOf")
        return true;
      else if (Y.kind === "min") {
        if (X === null || Y.value > X)
          X = Y.value;
      } else if (Y.kind === "max") {
        if (Q === null || Y.value < Q)
          Q = Y.value;
      }
    return Number.isFinite(X) && Number.isFinite(Q);
  }
}
h1.create = (Q) => {
  return new h1({ checks: [], typeName: A.ZodNumber, coerce: Q?.coerce || false, ...m(Q) });
};

class f1 extends p {
  constructor() {
    super(...arguments);
    this.min = this.gte, this.max = this.lte;
  }
  _parse(Q) {
    if (this._def.coerce)
      try {
        Q.data = BigInt(Q.data);
      } catch {
        return this._getInvalidInput(Q);
      }
    if (this._getType(Q) !== I.bigint)
      return this._getInvalidInput(Q);
    let Y = undefined, $ = new A0;
    for (let J of this._def.checks)
      if (J.kind === "min") {
        if (J.inclusive ? Q.data < J.value : Q.data <= J.value)
          Y = this._getOrReturnCtx(Q, Y), b(Y, { code: w.too_small, type: "bigint", minimum: J.value, inclusive: J.inclusive, message: J.message }), $.dirty();
      } else if (J.kind === "max") {
        if (J.inclusive ? Q.data > J.value : Q.data >= J.value)
          Y = this._getOrReturnCtx(Q, Y), b(Y, { code: w.too_big, type: "bigint", maximum: J.value, inclusive: J.inclusive, message: J.message }), $.dirty();
      } else if (J.kind === "multipleOf") {
        if (Q.data % J.value !== BigInt(0))
          Y = this._getOrReturnCtx(Q, Y), b(Y, { code: w.not_multiple_of, multipleOf: J.value, message: J.message }), $.dirty();
      } else
        d.assertNever(J);
    return { status: $.value, value: Q.data };
  }
  _getInvalidInput(Q) {
    let X = this._getOrReturnCtx(Q);
    return b(X, { code: w.invalid_type, expected: I.bigint, received: X.parsedType }), x;
  }
  gte(Q, X) {
    return this.setLimit("min", Q, true, S.toString(X));
  }
  gt(Q, X) {
    return this.setLimit("min", Q, false, S.toString(X));
  }
  lte(Q, X) {
    return this.setLimit("max", Q, true, S.toString(X));
  }
  lt(Q, X) {
    return this.setLimit("max", Q, false, S.toString(X));
  }
  setLimit(Q, X, Y, $) {
    return new f1({ ...this._def, checks: [...this._def.checks, { kind: Q, value: X, inclusive: Y, message: S.toString($) }] });
  }
  _addCheck(Q) {
    return new f1({ ...this._def, checks: [...this._def.checks, Q] });
  }
  positive(Q) {
    return this._addCheck({ kind: "min", value: BigInt(0), inclusive: false, message: S.toString(Q) });
  }
  negative(Q) {
    return this._addCheck({ kind: "max", value: BigInt(0), inclusive: false, message: S.toString(Q) });
  }
  nonpositive(Q) {
    return this._addCheck({ kind: "max", value: BigInt(0), inclusive: true, message: S.toString(Q) });
  }
  nonnegative(Q) {
    return this._addCheck({ kind: "min", value: BigInt(0), inclusive: true, message: S.toString(Q) });
  }
  multipleOf(Q, X) {
    return this._addCheck({ kind: "multipleOf", value: Q, message: S.toString(X) });
  }
  get minValue() {
    let Q = null;
    for (let X of this._def.checks)
      if (X.kind === "min") {
        if (Q === null || X.value > Q)
          Q = X.value;
      }
    return Q;
  }
  get maxValue() {
    let Q = null;
    for (let X of this._def.checks)
      if (X.kind === "max") {
        if (Q === null || X.value < Q)
          Q = X.value;
      }
    return Q;
  }
}
f1.create = (Q) => {
  return new f1({ checks: [], typeName: A.ZodBigInt, coerce: Q?.coerce ?? false, ...m(Q) });
};

class o6 extends p {
  _parse(Q) {
    if (this._def.coerce)
      Q.data = Boolean(Q.data);
    if (this._getType(Q) !== I.boolean) {
      let Y = this._getOrReturnCtx(Q);
      return b(Y, { code: w.invalid_type, expected: I.boolean, received: Y.parsedType }), x;
    }
    return P0(Q.data);
  }
}
o6.create = (Q) => {
  return new o6({ typeName: A.ZodBoolean, coerce: Q?.coerce || false, ...m(Q) });
};

class V6 extends p {
  _parse(Q) {
    if (this._def.coerce)
      Q.data = new Date(Q.data);
    if (this._getType(Q) !== I.date) {
      let J = this._getOrReturnCtx(Q);
      return b(J, { code: w.invalid_type, expected: I.date, received: J.parsedType }), x;
    }
    if (Number.isNaN(Q.data.getTime())) {
      let J = this._getOrReturnCtx(Q);
      return b(J, { code: w.invalid_date }), x;
    }
    let Y = new A0, $ = undefined;
    for (let J of this._def.checks)
      if (J.kind === "min") {
        if (Q.data.getTime() < J.value)
          $ = this._getOrReturnCtx(Q, $), b($, { code: w.too_small, message: J.message, inclusive: true, exact: false, minimum: J.value, type: "date" }), Y.dirty();
      } else if (J.kind === "max") {
        if (Q.data.getTime() > J.value)
          $ = this._getOrReturnCtx(Q, $), b($, { code: w.too_big, message: J.message, inclusive: true, exact: false, maximum: J.value, type: "date" }), Y.dirty();
      } else
        d.assertNever(J);
    return { status: Y.value, value: new Date(Q.data.getTime()) };
  }
  _addCheck(Q) {
    return new V6({ ...this._def, checks: [...this._def.checks, Q] });
  }
  min(Q, X) {
    return this._addCheck({ kind: "min", value: Q.getTime(), message: S.toString(X) });
  }
  max(Q, X) {
    return this._addCheck({ kind: "max", value: Q.getTime(), message: S.toString(X) });
  }
  get minDate() {
    let Q = null;
    for (let X of this._def.checks)
      if (X.kind === "min") {
        if (Q === null || X.value > Q)
          Q = X.value;
      }
    return Q != null ? new Date(Q) : null;
  }
  get maxDate() {
    let Q = null;
    for (let X of this._def.checks)
      if (X.kind === "max") {
        if (Q === null || X.value < Q)
          Q = X.value;
      }
    return Q != null ? new Date(Q) : null;
  }
}
V6.create = (Q) => {
  return new V6({ checks: [], coerce: Q?.coerce || false, typeName: A.ZodDate, ...m(Q) });
};

class h9 extends p {
  _parse(Q) {
    if (this._getType(Q) !== I.symbol) {
      let Y = this._getOrReturnCtx(Q);
      return b(Y, { code: w.invalid_type, expected: I.symbol, received: Y.parsedType }), x;
    }
    return P0(Q.data);
  }
}
h9.create = (Q) => {
  return new h9({ typeName: A.ZodSymbol, ...m(Q) });
};

class r6 extends p {
  _parse(Q) {
    if (this._getType(Q) !== I.undefined) {
      let Y = this._getOrReturnCtx(Q);
      return b(Y, { code: w.invalid_type, expected: I.undefined, received: Y.parsedType }), x;
    }
    return P0(Q.data);
  }
}
r6.create = (Q) => {
  return new r6({ typeName: A.ZodUndefined, ...m(Q) });
};

class t6 extends p {
  _parse(Q) {
    if (this._getType(Q) !== I.null) {
      let Y = this._getOrReturnCtx(Q);
      return b(Y, { code: w.invalid_type, expected: I.null, received: Y.parsedType }), x;
    }
    return P0(Q.data);
  }
}
t6.create = (Q) => {
  return new t6({ typeName: A.ZodNull, ...m(Q) });
};

class q6 extends p {
  constructor() {
    super(...arguments);
    this._any = true;
  }
  _parse(Q) {
    return P0(Q.data);
  }
}
q6.create = (Q) => {
  return new q6({ typeName: A.ZodAny, ...m(Q) });
};

class g1 extends p {
  constructor() {
    super(...arguments);
    this._unknown = true;
  }
  _parse(Q) {
    return P0(Q.data);
  }
}
g1.create = (Q) => {
  return new g1({ typeName: A.ZodUnknown, ...m(Q) });
};

class U1 extends p {
  _parse(Q) {
    let X = this._getOrReturnCtx(Q);
    return b(X, { code: w.invalid_type, expected: I.never, received: X.parsedType }), x;
  }
}
U1.create = (Q) => {
  return new U1({ typeName: A.ZodNever, ...m(Q) });
};

class f9 extends p {
  _parse(Q) {
    if (this._getType(Q) !== I.undefined) {
      let Y = this._getOrReturnCtx(Q);
      return b(Y, { code: w.invalid_type, expected: I.void, received: Y.parsedType }), x;
    }
    return P0(Q.data);
  }
}
f9.create = (Q) => {
  return new f9({ typeName: A.ZodVoid, ...m(Q) });
};

class e0 extends p {
  _parse(Q) {
    let { ctx: X, status: Y } = this._processInputParams(Q), $ = this._def;
    if (X.parsedType !== I.array)
      return b(X, { code: w.invalid_type, expected: I.array, received: X.parsedType }), x;
    if ($.exactLength !== null) {
      let W = X.data.length > $.exactLength.value, G = X.data.length < $.exactLength.value;
      if (W || G)
        b(X, { code: W ? w.too_big : w.too_small, minimum: G ? $.exactLength.value : undefined, maximum: W ? $.exactLength.value : undefined, type: "array", inclusive: true, exact: true, message: $.exactLength.message }), Y.dirty();
    }
    if ($.minLength !== null) {
      if (X.data.length < $.minLength.value)
        b(X, { code: w.too_small, minimum: $.minLength.value, type: "array", inclusive: true, exact: false, message: $.minLength.message }), Y.dirty();
    }
    if ($.maxLength !== null) {
      if (X.data.length > $.maxLength.value)
        b(X, { code: w.too_big, maximum: $.maxLength.value, type: "array", inclusive: true, exact: false, message: $.maxLength.message }), Y.dirty();
    }
    if (X.common.async)
      return Promise.all([...X.data].map((W, G) => {
        return $.type._parseAsync(new Q1(X, W, X.path, G));
      })).then((W) => {
        return A0.mergeArray(Y, W);
      });
    let J = [...X.data].map((W, G) => {
      return $.type._parseSync(new Q1(X, W, X.path, G));
    });
    return A0.mergeArray(Y, J);
  }
  get element() {
    return this._def.type;
  }
  min(Q, X) {
    return new e0({ ...this._def, minLength: { value: Q, message: S.toString(X) } });
  }
  max(Q, X) {
    return new e0({ ...this._def, maxLength: { value: Q, message: S.toString(X) } });
  }
  length(Q, X) {
    return new e0({ ...this._def, exactLength: { value: Q, message: S.toString(X) } });
  }
  nonempty(Q) {
    return this.min(1, Q);
  }
}
e0.create = (Q, X) => {
  return new e0({ type: Q, minLength: null, maxLength: null, exactLength: null, typeName: A.ZodArray, ...m(X) });
};
function i6(Q) {
  if (Q instanceof U0) {
    let X = {};
    for (let Y in Q.shape) {
      let $ = Q.shape[Y];
      X[Y] = l0.create(i6($));
    }
    return new U0({ ...Q._def, shape: () => X });
  } else if (Q instanceof e0)
    return new e0({ ...Q._def, type: i6(Q.element) });
  else if (Q instanceof l0)
    return l0.create(i6(Q.unwrap()));
  else if (Q instanceof b1)
    return b1.create(i6(Q.unwrap()));
  else if (Q instanceof L1)
    return L1.create(Q.items.map((X) => i6(X)));
  else
    return Q;
}

class U0 extends p {
  constructor() {
    super(...arguments);
    this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    let Q = this._def.shape(), X = d.objectKeys(Q);
    return this._cached = { shape: Q, keys: X }, this._cached;
  }
  _parse(Q) {
    if (this._getType(Q) !== I.object) {
      let B = this._getOrReturnCtx(Q);
      return b(B, { code: w.invalid_type, expected: I.object, received: B.parsedType }), x;
    }
    let { status: Y, ctx: $ } = this._processInputParams(Q), { shape: J, keys: W } = this._getCached(), G = [];
    if (!(this._def.catchall instanceof U1 && this._def.unknownKeys === "strip")) {
      for (let B in $.data)
        if (!W.includes(B))
          G.push(B);
    }
    let H = [];
    for (let B of W) {
      let z = J[B], K = $.data[B];
      H.push({ key: { status: "valid", value: B }, value: z._parse(new Q1($, K, $.path, B)), alwaysSet: B in $.data });
    }
    if (this._def.catchall instanceof U1) {
      let B = this._def.unknownKeys;
      if (B === "passthrough")
        for (let z of G)
          H.push({ key: { status: "valid", value: z }, value: { status: "valid", value: $.data[z] } });
      else if (B === "strict") {
        if (G.length > 0)
          b($, { code: w.unrecognized_keys, keys: G }), Y.dirty();
      } else if (B === "strip")
        ;
      else
        throw Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      let B = this._def.catchall;
      for (let z of G) {
        let K = $.data[z];
        H.push({ key: { status: "valid", value: z }, value: B._parse(new Q1($, K, $.path, z)), alwaysSet: z in $.data });
      }
    }
    if ($.common.async)
      return Promise.resolve().then(async () => {
        let B = [];
        for (let z of H) {
          let K = await z.key, q = await z.value;
          B.push({ key: K, value: q, alwaysSet: z.alwaysSet });
        }
        return B;
      }).then((B) => {
        return A0.mergeObjectSync(Y, B);
      });
    else
      return A0.mergeObjectSync(Y, H);
  }
  get shape() {
    return this._def.shape();
  }
  strict(Q) {
    return S.errToObj, new U0({ ...this._def, unknownKeys: "strict", ...Q !== undefined ? { errorMap: (X, Y) => {
      let $ = this._def.errorMap?.(X, Y).message ?? Y.defaultError;
      if (X.code === "unrecognized_keys")
        return { message: S.errToObj(Q).message ?? $ };
      return { message: $ };
    } } : {} });
  }
  strip() {
    return new U0({ ...this._def, unknownKeys: "strip" });
  }
  passthrough() {
    return new U0({ ...this._def, unknownKeys: "passthrough" });
  }
  extend(Q) {
    return new U0({ ...this._def, shape: () => ({ ...this._def.shape(), ...Q }) });
  }
  merge(Q) {
    return new U0({ unknownKeys: Q._def.unknownKeys, catchall: Q._def.catchall, shape: () => ({ ...this._def.shape(), ...Q._def.shape() }), typeName: A.ZodObject });
  }
  setKey(Q, X) {
    return this.augment({ [Q]: X });
  }
  catchall(Q) {
    return new U0({ ...this._def, catchall: Q });
  }
  pick(Q) {
    let X = {};
    for (let Y of d.objectKeys(Q))
      if (Q[Y] && this.shape[Y])
        X[Y] = this.shape[Y];
    return new U0({ ...this._def, shape: () => X });
  }
  omit(Q) {
    let X = {};
    for (let Y of d.objectKeys(this.shape))
      if (!Q[Y])
        X[Y] = this.shape[Y];
    return new U0({ ...this._def, shape: () => X });
  }
  deepPartial() {
    return i6(this);
  }
  partial(Q) {
    let X = {};
    for (let Y of d.objectKeys(this.shape)) {
      let $ = this.shape[Y];
      if (Q && !Q[Y])
        X[Y] = $;
      else
        X[Y] = $.optional();
    }
    return new U0({ ...this._def, shape: () => X });
  }
  required(Q) {
    let X = {};
    for (let Y of d.objectKeys(this.shape))
      if (Q && !Q[Y])
        X[Y] = this.shape[Y];
      else {
        let J = this.shape[Y];
        while (J instanceof l0)
          J = J._def.innerType;
        X[Y] = J;
      }
    return new U0({ ...this._def, shape: () => X });
  }
  keyof() {
    return JJ(d.objectKeys(this.shape));
  }
}
U0.create = (Q, X) => {
  return new U0({ shape: () => Q, unknownKeys: "strip", catchall: U1.create(), typeName: A.ZodObject, ...m(X) });
};
U0.strictCreate = (Q, X) => {
  return new U0({ shape: () => Q, unknownKeys: "strict", catchall: U1.create(), typeName: A.ZodObject, ...m(X) });
};
U0.lazycreate = (Q, X) => {
  return new U0({ shape: Q, unknownKeys: "strip", catchall: U1.create(), typeName: A.ZodObject, ...m(X) });
};

class a6 extends p {
  _parse(Q) {
    let { ctx: X } = this._processInputParams(Q), Y = this._def.options;
    function $(J) {
      for (let G of J)
        if (G.result.status === "valid")
          return G.result;
      for (let G of J)
        if (G.result.status === "dirty")
          return X.common.issues.push(...G.ctx.common.issues), G.result;
      let W = J.map((G) => new x0(G.ctx.common.issues));
      return b(X, { code: w.invalid_union, unionErrors: W }), x;
    }
    if (X.common.async)
      return Promise.all(Y.map(async (J) => {
        let W = { ...X, common: { ...X.common, issues: [] }, parent: null };
        return { result: await J._parseAsync({ data: X.data, path: X.path, parent: W }), ctx: W };
      })).then($);
    else {
      let J = undefined, W = [];
      for (let H of Y) {
        let B = { ...X, common: { ...X.common, issues: [] }, parent: null }, z = H._parseSync({ data: X.data, path: X.path, parent: B });
        if (z.status === "valid")
          return z;
        else if (z.status === "dirty" && !J)
          J = { result: z, ctx: B };
        if (B.common.issues.length)
          W.push(B.common.issues);
      }
      if (J)
        return X.common.issues.push(...J.ctx.common.issues), J.result;
      let G = W.map((H) => new x0(H));
      return b(X, { code: w.invalid_union, unionErrors: G }), x;
    }
  }
  get options() {
    return this._def.options;
  }
}
a6.create = (Q, X) => {
  return new a6({ options: Q, typeName: A.ZodUnion, ...m(X) });
};
var I1 = (Q) => {
  if (Q instanceof e6)
    return I1(Q.schema);
  else if (Q instanceof X1)
    return I1(Q.innerType());
  else if (Q instanceof Q9)
    return [Q.value];
  else if (Q instanceof u1)
    return Q.options;
  else if (Q instanceof X9)
    return d.objectValues(Q.enum);
  else if (Q instanceof Y9)
    return I1(Q._def.innerType);
  else if (Q instanceof r6)
    return [undefined];
  else if (Q instanceof t6)
    return [null];
  else if (Q instanceof l0)
    return [undefined, ...I1(Q.unwrap())];
  else if (Q instanceof b1)
    return [null, ...I1(Q.unwrap())];
  else if (Q instanceof a4)
    return I1(Q.unwrap());
  else if (Q instanceof J9)
    return I1(Q.unwrap());
  else if (Q instanceof $9)
    return I1(Q._def.innerType);
  else
    return [];
};

class t4 extends p {
  _parse(Q) {
    let { ctx: X } = this._processInputParams(Q);
    if (X.parsedType !== I.object)
      return b(X, { code: w.invalid_type, expected: I.object, received: X.parsedType }), x;
    let Y = this.discriminator, $ = X.data[Y], J = this.optionsMap.get($);
    if (!J)
      return b(X, { code: w.invalid_union_discriminator, options: Array.from(this.optionsMap.keys()), path: [Y] }), x;
    if (X.common.async)
      return J._parseAsync({ data: X.data, path: X.path, parent: X });
    else
      return J._parseSync({ data: X.data, path: X.path, parent: X });
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  static create(Q, X, Y) {
    let $ = new Map;
    for (let J of X) {
      let W = I1(J.shape[Q]);
      if (!W.length)
        throw Error(`A discriminator value for key \`${Q}\` could not be extracted from all schema options`);
      for (let G of W) {
        if ($.has(G))
          throw Error(`Discriminator property ${String(Q)} has duplicate value ${String(G)}`);
        $.set(G, J);
      }
    }
    return new t4({ typeName: A.ZodDiscriminatedUnion, discriminator: Q, options: X, optionsMap: $, ...m(Y) });
  }
}
function iQ(Q, X) {
  let Y = q1(Q), $ = q1(X);
  if (Q === X)
    return { valid: true, data: Q };
  else if (Y === I.object && $ === I.object) {
    let J = d.objectKeys(X), W = d.objectKeys(Q).filter((H) => J.indexOf(H) !== -1), G = { ...Q, ...X };
    for (let H of W) {
      let B = iQ(Q[H], X[H]);
      if (!B.valid)
        return { valid: false };
      G[H] = B.data;
    }
    return { valid: true, data: G };
  } else if (Y === I.array && $ === I.array) {
    if (Q.length !== X.length)
      return { valid: false };
    let J = [];
    for (let W = 0;W < Q.length; W++) {
      let G = Q[W], H = X[W], B = iQ(G, H);
      if (!B.valid)
        return { valid: false };
      J.push(B.data);
    }
    return { valid: true, data: J };
  } else if (Y === I.date && $ === I.date && +Q === +X)
    return { valid: true, data: Q };
  else
    return { valid: false };
}

class s6 extends p {
  _parse(Q) {
    let { status: X, ctx: Y } = this._processInputParams(Q), $ = (J, W) => {
      if (o4(J) || o4(W))
        return x;
      let G = iQ(J.value, W.value);
      if (!G.valid)
        return b(Y, { code: w.invalid_intersection_types }), x;
      if (r4(J) || r4(W))
        X.dirty();
      return { status: X.value, value: G.data };
    };
    if (Y.common.async)
      return Promise.all([this._def.left._parseAsync({ data: Y.data, path: Y.path, parent: Y }), this._def.right._parseAsync({ data: Y.data, path: Y.path, parent: Y })]).then(([J, W]) => $(J, W));
    else
      return $(this._def.left._parseSync({ data: Y.data, path: Y.path, parent: Y }), this._def.right._parseSync({ data: Y.data, path: Y.path, parent: Y }));
  }
}
s6.create = (Q, X, Y) => {
  return new s6({ left: Q, right: X, typeName: A.ZodIntersection, ...m(Y) });
};

class L1 extends p {
  _parse(Q) {
    let { status: X, ctx: Y } = this._processInputParams(Q);
    if (Y.parsedType !== I.array)
      return b(Y, { code: w.invalid_type, expected: I.array, received: Y.parsedType }), x;
    if (Y.data.length < this._def.items.length)
      return b(Y, { code: w.too_small, minimum: this._def.items.length, inclusive: true, exact: false, type: "array" }), x;
    if (!this._def.rest && Y.data.length > this._def.items.length)
      b(Y, { code: w.too_big, maximum: this._def.items.length, inclusive: true, exact: false, type: "array" }), X.dirty();
    let J = [...Y.data].map((W, G) => {
      let H = this._def.items[G] || this._def.rest;
      if (!H)
        return null;
      return H._parse(new Q1(Y, W, Y.path, G));
    }).filter((W) => !!W);
    if (Y.common.async)
      return Promise.all(J).then((W) => {
        return A0.mergeArray(X, W);
      });
    else
      return A0.mergeArray(X, J);
  }
  get items() {
    return this._def.items;
  }
  rest(Q) {
    return new L1({ ...this._def, rest: Q });
  }
}
L1.create = (Q, X) => {
  if (!Array.isArray(Q))
    throw Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new L1({ items: Q, typeName: A.ZodTuple, rest: null, ...m(X) });
};

class u9 extends p {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(Q) {
    let { status: X, ctx: Y } = this._processInputParams(Q);
    if (Y.parsedType !== I.object)
      return b(Y, { code: w.invalid_type, expected: I.object, received: Y.parsedType }), x;
    let $ = [], J = this._def.keyType, W = this._def.valueType;
    for (let G in Y.data)
      $.push({ key: J._parse(new Q1(Y, G, Y.path, G)), value: W._parse(new Q1(Y, Y.data[G], Y.path, G)), alwaysSet: G in Y.data });
    if (Y.common.async)
      return A0.mergeObjectAsync(X, $);
    else
      return A0.mergeObjectSync(X, $);
  }
  get element() {
    return this._def.valueType;
  }
  static create(Q, X, Y) {
    if (X instanceof p)
      return new u9({ keyType: Q, valueType: X, typeName: A.ZodRecord, ...m(Y) });
    return new u9({ keyType: s0.create(), valueType: Q, typeName: A.ZodRecord, ...m(X) });
  }
}

class m9 extends p {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(Q) {
    let { status: X, ctx: Y } = this._processInputParams(Q);
    if (Y.parsedType !== I.map)
      return b(Y, { code: w.invalid_type, expected: I.map, received: Y.parsedType }), x;
    let $ = this._def.keyType, J = this._def.valueType, W = [...Y.data.entries()].map(([G, H], B) => {
      return { key: $._parse(new Q1(Y, G, Y.path, [B, "key"])), value: J._parse(new Q1(Y, H, Y.path, [B, "value"])) };
    });
    if (Y.common.async) {
      let G = new Map;
      return Promise.resolve().then(async () => {
        for (let H of W) {
          let B = await H.key, z = await H.value;
          if (B.status === "aborted" || z.status === "aborted")
            return x;
          if (B.status === "dirty" || z.status === "dirty")
            X.dirty();
          G.set(B.value, z.value);
        }
        return { status: X.value, value: G };
      });
    } else {
      let G = new Map;
      for (let H of W) {
        let { key: B, value: z } = H;
        if (B.status === "aborted" || z.status === "aborted")
          return x;
        if (B.status === "dirty" || z.status === "dirty")
          X.dirty();
        G.set(B.value, z.value);
      }
      return { status: X.value, value: G };
    }
  }
}
m9.create = (Q, X, Y) => {
  return new m9({ valueType: X, keyType: Q, typeName: A.ZodMap, ...m(Y) });
};

class U6 extends p {
  _parse(Q) {
    let { status: X, ctx: Y } = this._processInputParams(Q);
    if (Y.parsedType !== I.set)
      return b(Y, { code: w.invalid_type, expected: I.set, received: Y.parsedType }), x;
    let $ = this._def;
    if ($.minSize !== null) {
      if (Y.data.size < $.minSize.value)
        b(Y, { code: w.too_small, minimum: $.minSize.value, type: "set", inclusive: true, exact: false, message: $.minSize.message }), X.dirty();
    }
    if ($.maxSize !== null) {
      if (Y.data.size > $.maxSize.value)
        b(Y, { code: w.too_big, maximum: $.maxSize.value, type: "set", inclusive: true, exact: false, message: $.maxSize.message }), X.dirty();
    }
    let J = this._def.valueType;
    function W(H) {
      let B = new Set;
      for (let z of H) {
        if (z.status === "aborted")
          return x;
        if (z.status === "dirty")
          X.dirty();
        B.add(z.value);
      }
      return { status: X.value, value: B };
    }
    let G = [...Y.data.values()].map((H, B) => J._parse(new Q1(Y, H, Y.path, B)));
    if (Y.common.async)
      return Promise.all(G).then((H) => W(H));
    else
      return W(G);
  }
  min(Q, X) {
    return new U6({ ...this._def, minSize: { value: Q, message: S.toString(X) } });
  }
  max(Q, X) {
    return new U6({ ...this._def, maxSize: { value: Q, message: S.toString(X) } });
  }
  size(Q, X) {
    return this.min(Q, X).max(Q, X);
  }
  nonempty(Q) {
    return this.min(1, Q);
  }
}
U6.create = (Q, X) => {
  return new U6({ valueType: Q, minSize: null, maxSize: null, typeName: A.ZodSet, ...m(X) });
};

class n6 extends p {
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(Q) {
    let { ctx: X } = this._processInputParams(Q);
    if (X.parsedType !== I.function)
      return b(X, { code: w.invalid_type, expected: I.function, received: X.parsedType }), x;
    function Y(G, H) {
      return g9({ data: G, path: X.path, errorMaps: [X.common.contextualErrorMap, X.schemaErrorMap, p6(), R1].filter((B) => !!B), issueData: { code: w.invalid_arguments, argumentsError: H } });
    }
    function $(G, H) {
      return g9({ data: G, path: X.path, errorMaps: [X.common.contextualErrorMap, X.schemaErrorMap, p6(), R1].filter((B) => !!B), issueData: { code: w.invalid_return_type, returnTypeError: H } });
    }
    let J = { errorMap: X.common.contextualErrorMap }, W = X.data;
    if (this._def.returns instanceof L6) {
      let G = this;
      return P0(async function(...H) {
        let B = new x0([]), z = await G._def.args.parseAsync(H, J).catch((U) => {
          throw B.addIssue(Y(H, U)), B;
        }), K = await Reflect.apply(W, this, z);
        return await G._def.returns._def.type.parseAsync(K, J).catch((U) => {
          throw B.addIssue($(K, U)), B;
        });
      });
    } else {
      let G = this;
      return P0(function(...H) {
        let B = G._def.args.safeParse(H, J);
        if (!B.success)
          throw new x0([Y(H, B.error)]);
        let z = Reflect.apply(W, this, B.data), K = G._def.returns.safeParse(z, J);
        if (!K.success)
          throw new x0([$(z, K.error)]);
        return K.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...Q) {
    return new n6({ ...this._def, args: L1.create(Q).rest(g1.create()) });
  }
  returns(Q) {
    return new n6({ ...this._def, returns: Q });
  }
  implement(Q) {
    return this.parse(Q);
  }
  strictImplement(Q) {
    return this.parse(Q);
  }
  static create(Q, X, Y) {
    return new n6({ args: Q ? Q : L1.create([]).rest(g1.create()), returns: X || g1.create(), typeName: A.ZodFunction, ...m(Y) });
  }
}

class e6 extends p {
  get schema() {
    return this._def.getter();
  }
  _parse(Q) {
    let { ctx: X } = this._processInputParams(Q);
    return this._def.getter()._parse({ data: X.data, path: X.path, parent: X });
  }
}
e6.create = (Q, X) => {
  return new e6({ getter: Q, typeName: A.ZodLazy, ...m(X) });
};

class Q9 extends p {
  _parse(Q) {
    if (Q.data !== this._def.value) {
      let X = this._getOrReturnCtx(Q);
      return b(X, { received: X.data, code: w.invalid_literal, expected: this._def.value }), x;
    }
    return { status: "valid", value: Q.data };
  }
  get value() {
    return this._def.value;
  }
}
Q9.create = (Q, X) => {
  return new Q9({ value: Q, typeName: A.ZodLiteral, ...m(X) });
};
function JJ(Q, X) {
  return new u1({ values: Q, typeName: A.ZodEnum, ...m(X) });
}

class u1 extends p {
  _parse(Q) {
    if (typeof Q.data !== "string") {
      let X = this._getOrReturnCtx(Q), Y = this._def.values;
      return b(X, { expected: d.joinValues(Y), received: X.parsedType, code: w.invalid_type }), x;
    }
    if (!this._cache)
      this._cache = new Set(this._def.values);
    if (!this._cache.has(Q.data)) {
      let X = this._getOrReturnCtx(Q), Y = this._def.values;
      return b(X, { received: X.data, code: w.invalid_enum_value, options: Y }), x;
    }
    return P0(Q.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    let Q = {};
    for (let X of this._def.values)
      Q[X] = X;
    return Q;
  }
  get Values() {
    let Q = {};
    for (let X of this._def.values)
      Q[X] = X;
    return Q;
  }
  get Enum() {
    let Q = {};
    for (let X of this._def.values)
      Q[X] = X;
    return Q;
  }
  extract(Q, X = this._def) {
    return u1.create(Q, { ...this._def, ...X });
  }
  exclude(Q, X = this._def) {
    return u1.create(this.options.filter((Y) => !Q.includes(Y)), { ...this._def, ...X });
  }
}
u1.create = JJ;

class X9 extends p {
  _parse(Q) {
    let X = d.getValidEnumValues(this._def.values), Y = this._getOrReturnCtx(Q);
    if (Y.parsedType !== I.string && Y.parsedType !== I.number) {
      let $ = d.objectValues(X);
      return b(Y, { expected: d.joinValues($), received: Y.parsedType, code: w.invalid_type }), x;
    }
    if (!this._cache)
      this._cache = new Set(d.getValidEnumValues(this._def.values));
    if (!this._cache.has(Q.data)) {
      let $ = d.objectValues(X);
      return b(Y, { received: Y.data, code: w.invalid_enum_value, options: $ }), x;
    }
    return P0(Q.data);
  }
  get enum() {
    return this._def.values;
  }
}
X9.create = (Q, X) => {
  return new X9({ values: Q, typeName: A.ZodNativeEnum, ...m(X) });
};

class L6 extends p {
  unwrap() {
    return this._def.type;
  }
  _parse(Q) {
    let { ctx: X } = this._processInputParams(Q);
    if (X.parsedType !== I.promise && X.common.async === false)
      return b(X, { code: w.invalid_type, expected: I.promise, received: X.parsedType }), x;
    let Y = X.parsedType === I.promise ? X.data : Promise.resolve(X.data);
    return P0(Y.then(($) => {
      return this._def.type.parseAsync($, { path: X.path, errorMap: X.common.contextualErrorMap });
    }));
  }
}
L6.create = (Q, X) => {
  return new L6({ type: Q, typeName: A.ZodPromise, ...m(X) });
};

class X1 extends p {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === A.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(Q) {
    let { status: X, ctx: Y } = this._processInputParams(Q), $ = this._def.effect || null, J = { addIssue: (W) => {
      if (b(Y, W), W.fatal)
        X.abort();
      else
        X.dirty();
    }, get path() {
      return Y.path;
    } };
    if (J.addIssue = J.addIssue.bind(J), $.type === "preprocess") {
      let W = $.transform(Y.data, J);
      if (Y.common.async)
        return Promise.resolve(W).then(async (G) => {
          if (X.value === "aborted")
            return x;
          let H = await this._def.schema._parseAsync({ data: G, path: Y.path, parent: Y });
          if (H.status === "aborted")
            return x;
          if (H.status === "dirty")
            return K6(H.value);
          if (X.value === "dirty")
            return K6(H.value);
          return H;
        });
      else {
        if (X.value === "aborted")
          return x;
        let G = this._def.schema._parseSync({ data: W, path: Y.path, parent: Y });
        if (G.status === "aborted")
          return x;
        if (G.status === "dirty")
          return K6(G.value);
        if (X.value === "dirty")
          return K6(G.value);
        return G;
      }
    }
    if ($.type === "refinement") {
      let W = (G) => {
        let H = $.refinement(G, J);
        if (Y.common.async)
          return Promise.resolve(H);
        if (H instanceof Promise)
          throw Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return G;
      };
      if (Y.common.async === false) {
        let G = this._def.schema._parseSync({ data: Y.data, path: Y.path, parent: Y });
        if (G.status === "aborted")
          return x;
        if (G.status === "dirty")
          X.dirty();
        return W(G.value), { status: X.value, value: G.value };
      } else
        return this._def.schema._parseAsync({ data: Y.data, path: Y.path, parent: Y }).then((G) => {
          if (G.status === "aborted")
            return x;
          if (G.status === "dirty")
            X.dirty();
          return W(G.value).then(() => {
            return { status: X.value, value: G.value };
          });
        });
    }
    if ($.type === "transform")
      if (Y.common.async === false) {
        let W = this._def.schema._parseSync({ data: Y.data, path: Y.path, parent: Y });
        if (!y1(W))
          return x;
        let G = $.transform(W.value, J);
        if (G instanceof Promise)
          throw Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: X.value, value: G };
      } else
        return this._def.schema._parseAsync({ data: Y.data, path: Y.path, parent: Y }).then((W) => {
          if (!y1(W))
            return x;
          return Promise.resolve($.transform(W.value, J)).then((G) => ({ status: X.value, value: G }));
        });
    d.assertNever($);
  }
}
X1.create = (Q, X, Y) => {
  return new X1({ schema: Q, typeName: A.ZodEffects, effect: X, ...m(Y) });
};
X1.createWithPreprocess = (Q, X, Y) => {
  return new X1({ schema: X, effect: { type: "preprocess", transform: Q }, typeName: A.ZodEffects, ...m(Y) });
};

class l0 extends p {
  _parse(Q) {
    if (this._getType(Q) === I.undefined)
      return P0(undefined);
    return this._def.innerType._parse(Q);
  }
  unwrap() {
    return this._def.innerType;
  }
}
l0.create = (Q, X) => {
  return new l0({ innerType: Q, typeName: A.ZodOptional, ...m(X) });
};

class b1 extends p {
  _parse(Q) {
    if (this._getType(Q) === I.null)
      return P0(null);
    return this._def.innerType._parse(Q);
  }
  unwrap() {
    return this._def.innerType;
  }
}
b1.create = (Q, X) => {
  return new b1({ innerType: Q, typeName: A.ZodNullable, ...m(X) });
};

class Y9 extends p {
  _parse(Q) {
    let { ctx: X } = this._processInputParams(Q), Y = X.data;
    if (X.parsedType === I.undefined)
      Y = this._def.defaultValue();
    return this._def.innerType._parse({ data: Y, path: X.path, parent: X });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
Y9.create = (Q, X) => {
  return new Y9({ innerType: Q, typeName: A.ZodDefault, defaultValue: typeof X.default === "function" ? X.default : () => X.default, ...m(X) });
};

class $9 extends p {
  _parse(Q) {
    let { ctx: X } = this._processInputParams(Q), Y = { ...X, common: { ...X.common, issues: [] } }, $ = this._def.innerType._parse({ data: Y.data, path: Y.path, parent: { ...Y } });
    if (d6($))
      return $.then((J) => {
        return { status: "valid", value: J.status === "valid" ? J.value : this._def.catchValue({ get error() {
          return new x0(Y.common.issues);
        }, input: Y.data }) };
      });
    else
      return { status: "valid", value: $.status === "valid" ? $.value : this._def.catchValue({ get error() {
        return new x0(Y.common.issues);
      }, input: Y.data }) };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
$9.create = (Q, X) => {
  return new $9({ innerType: Q, typeName: A.ZodCatch, catchValue: typeof X.catch === "function" ? X.catch : () => X.catch, ...m(X) });
};

class l9 extends p {
  _parse(Q) {
    if (this._getType(Q) !== I.nan) {
      let Y = this._getOrReturnCtx(Q);
      return b(Y, { code: w.invalid_type, expected: I.nan, received: Y.parsedType }), x;
    }
    return { status: "valid", value: Q.data };
  }
}
l9.create = (Q) => {
  return new l9({ typeName: A.ZodNaN, ...m(Q) });
};
var WL = Symbol("zod_brand");

class a4 extends p {
  _parse(Q) {
    let { ctx: X } = this._processInputParams(Q), Y = X.data;
    return this._def.type._parse({ data: Y, path: X.path, parent: X });
  }
  unwrap() {
    return this._def.type;
  }
}

class c9 extends p {
  _parse(Q) {
    let { status: X, ctx: Y } = this._processInputParams(Q);
    if (Y.common.async)
      return (async () => {
        let J = await this._def.in._parseAsync({ data: Y.data, path: Y.path, parent: Y });
        if (J.status === "aborted")
          return x;
        if (J.status === "dirty")
          return X.dirty(), K6(J.value);
        else
          return this._def.out._parseAsync({ data: J.value, path: Y.path, parent: Y });
      })();
    else {
      let $ = this._def.in._parseSync({ data: Y.data, path: Y.path, parent: Y });
      if ($.status === "aborted")
        return x;
      if ($.status === "dirty")
        return X.dirty(), { status: "dirty", value: $.value };
      else
        return this._def.out._parseSync({ data: $.value, path: Y.path, parent: Y });
    }
  }
  static create(Q, X) {
    return new c9({ in: Q, out: X, typeName: A.ZodPipeline });
  }
}

class J9 extends p {
  _parse(Q) {
    let X = this._def.innerType._parse(Q), Y = ($) => {
      if (y1($))
        $.value = Object.freeze($.value);
      return $;
    };
    return d6(X) ? X.then(($) => Y($)) : Y(X);
  }
  unwrap() {
    return this._def.innerType;
  }
}
J9.create = (Q, X) => {
  return new J9({ innerType: Q, typeName: A.ZodReadonly, ...m(X) });
};
function QJ(Q, X) {
  let Y = typeof Q === "function" ? Q(X) : typeof Q === "string" ? { message: Q } : Q;
  return typeof Y === "string" ? { message: Y } : Y;
}
function WJ(Q, X = {}, Y) {
  if (Q)
    return q6.create().superRefine(($, J) => {
      let W = Q($);
      if (W instanceof Promise)
        return W.then((G) => {
          if (!G) {
            let H = QJ(X, $), B = H.fatal ?? Y ?? true;
            J.addIssue({ code: "custom", ...H, fatal: B });
          }
        });
      if (!W) {
        let G = QJ(X, $), H = G.fatal ?? Y ?? true;
        J.addIssue({ code: "custom", ...G, fatal: H });
      }
      return;
    });
  return q6.create();
}
var GL = { object: U0.lazycreate };
var A;
(function(Q) {
  Q.ZodString = "ZodString", Q.ZodNumber = "ZodNumber", Q.ZodNaN = "ZodNaN", Q.ZodBigInt = "ZodBigInt", Q.ZodBoolean = "ZodBoolean", Q.ZodDate = "ZodDate", Q.ZodSymbol = "ZodSymbol", Q.ZodUndefined = "ZodUndefined", Q.ZodNull = "ZodNull", Q.ZodAny = "ZodAny", Q.ZodUnknown = "ZodUnknown", Q.ZodNever = "ZodNever", Q.ZodVoid = "ZodVoid", Q.ZodArray = "ZodArray", Q.ZodObject = "ZodObject", Q.ZodUnion = "ZodUnion", Q.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", Q.ZodIntersection = "ZodIntersection", Q.ZodTuple = "ZodTuple", Q.ZodRecord = "ZodRecord", Q.ZodMap = "ZodMap", Q.ZodSet = "ZodSet", Q.ZodFunction = "ZodFunction", Q.ZodLazy = "ZodLazy", Q.ZodLiteral = "ZodLiteral", Q.ZodEnum = "ZodEnum", Q.ZodEffects = "ZodEffects", Q.ZodNativeEnum = "ZodNativeEnum", Q.ZodOptional = "ZodOptional", Q.ZodNullable = "ZodNullable", Q.ZodDefault = "ZodDefault", Q.ZodCatch = "ZodCatch", Q.ZodPromise = "ZodPromise", Q.ZodBranded = "ZodBranded", Q.ZodPipeline = "ZodPipeline", Q.ZodReadonly = "ZodReadonly";
})(A || (A = {}));
var HL = (Q, X = { message: `Input not instance of ${Q.name}` }) => WJ((Y) => Y instanceof Q, X);
var GJ = s0.create;
var HJ = h1.create;
var BL = l9.create;
var zL = f1.create;
var BJ = o6.create;
var KL = V6.create;
var VL = h9.create;
var qL = r6.create;
var UL = t6.create;
var LL = q6.create;
var FL = g1.create;
var OL = U1.create;
var NL = f9.create;
var DL = e0.create;
var nQ = U0.create;
var ML = U0.strictCreate;
var wL = a6.create;
var AL = t4.create;
var jL = s6.create;
var RL = L1.create;
var IL = u9.create;
var bL = m9.create;
var EL = U6.create;
var PL = n6.create;
var ZL = e6.create;
var SL = Q9.create;
var CL = u1.create;
var _L = X9.create;
var kL = L6.create;
var vL = X1.create;
var TL = l0.create;
var xL = b1.create;
var yL = X1.createWithPreprocess;
var gL = c9.create;
var hL = () => GJ().optional();
var fL = () => HJ().optional();
var uL = () => BJ().optional();
var mL = { string: (Q) => s0.create({ ...Q, coerce: true }), number: (Q) => h1.create({ ...Q, coerce: true }), boolean: (Q) => o6.create({ ...Q, coerce: true }), bigint: (Q) => f1.create({ ...Q, coerce: true }), date: (Q) => V6.create({ ...Q, coerce: true }) };
var lL = x;
var cL = Object.freeze({ status: "aborted" });
function D(Q, X, Y) {
  function $(H, B) {
    var z;
    Object.defineProperty(H, "_zod", { value: H._zod ?? {}, enumerable: false }), (z = H._zod).traits ?? (z.traits = new Set), H._zod.traits.add(Q), X(H, B);
    for (let K in G.prototype)
      if (!(K in H))
        Object.defineProperty(H, K, { value: G.prototype[K].bind(H) });
    H._zod.constr = G, H._zod.def = B;
  }
  let J = Y?.Parent ?? Object;

  class W extends J {
  }
  Object.defineProperty(W, "name", { value: Q });
  function G(H) {
    var B;
    let z = Y?.Parent ? new W : this;
    $(z, H), (B = z._zod).deferred ?? (B.deferred = []);
    for (let K of z._zod.deferred)
      K();
    return z;
  }
  return Object.defineProperty(G, "init", { value: $ }), Object.defineProperty(G, Symbol.hasInstance, { value: (H) => {
    if (Y?.Parent && H instanceof Y.Parent)
      return true;
    return H?._zod?.traits?.has(Q);
  } }), Object.defineProperty(G, "name", { value: Q }), G;
}
var pL = Symbol("zod_brand");

class l1 extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
var s4 = {};
function c0(Q) {
  if (Q)
    Object.assign(s4, Q);
  return s4;
}
var i = {};
_Q(i, { unwrapMessage: () => p9, stringifyPrimitive: () => X8, required: () => HF, randomString: () => sL, propertyKeyTypes: () => eQ, promiseAllObject: () => aL, primitiveTypes: () => zJ, prefixIssues: () => F1, pick: () => YF, partial: () => GF, optionalKeys: () => QX, omit: () => $F, numKeys: () => eL, nullish: () => n9, normalizeParams: () => y, merge: () => WF, jsonStringifyReplacer: () => rQ, joinValues: () => e4, issue: () => YX, isPlainObject: () => G9, isObject: () => W9, getSizableOrigin: () => VJ, getParsedType: () => QF, getLengthableOrigin: () => r9, getEnumValues: () => d9, getElementAtPath: () => tL, floatSafeRemainder: () => tQ, finalizeIssue: () => Y1, extend: () => JF, escapeRegex: () => c1, esc: () => F6, defineLazy: () => J0, createTransparentProxy: () => XF, clone: () => p0, cleanRegex: () => o9, cleanEnum: () => BF, captureStackTrace: () => Q8, cached: () => i9, assignProp: () => aQ, assertNotEqual: () => iL, assertNever: () => oL, assertIs: () => nL, assertEqual: () => dL, assert: () => rL, allowsEval: () => sQ, aborted: () => O6, NUMBER_FORMAT_RANGES: () => XX, Class: () => qJ, BIGINT_FORMAT_RANGES: () => KJ });
function dL(Q) {
  return Q;
}
function iL(Q) {
  return Q;
}
function nL(Q) {}
function oL(Q) {
  throw Error();
}
function rL(Q) {}
function d9(Q) {
  let X = Object.values(Q).filter(($) => typeof $ === "number");
  return Object.entries(Q).filter(([$, J]) => X.indexOf(+$) === -1).map(([$, J]) => J);
}
function e4(Q, X = "|") {
  return Q.map((Y) => X8(Y)).join(X);
}
function rQ(Q, X) {
  if (typeof X === "bigint")
    return X.toString();
  return X;
}
function i9(Q) {
  return { get value() {
    {
      let Y = Q();
      return Object.defineProperty(this, "value", { value: Y }), Y;
    }
    throw Error("cached value already set");
  } };
}
function n9(Q) {
  return Q === null || Q === undefined;
}
function o9(Q) {
  let X = Q.startsWith("^") ? 1 : 0, Y = Q.endsWith("$") ? Q.length - 1 : Q.length;
  return Q.slice(X, Y);
}
function tQ(Q, X) {
  let Y = (Q.toString().split(".")[1] || "").length, $ = (X.toString().split(".")[1] || "").length, J = Y > $ ? Y : $, W = Number.parseInt(Q.toFixed(J).replace(".", "")), G = Number.parseInt(X.toFixed(J).replace(".", ""));
  return W % G / 10 ** J;
}
function J0(Q, X, Y) {
  Object.defineProperty(Q, X, { get() {
    {
      let J = Y();
      return Q[X] = J, J;
    }
    throw Error("cached value already set");
  }, set(J) {
    Object.defineProperty(Q, X, { value: J });
  }, configurable: true });
}
function aQ(Q, X, Y) {
  Object.defineProperty(Q, X, { value: Y, writable: true, enumerable: true, configurable: true });
}
function tL(Q, X) {
  if (!X)
    return Q;
  return X.reduce((Y, $) => Y?.[$], Q);
}
function aL(Q) {
  let X = Object.keys(Q), Y = X.map(($) => Q[$]);
  return Promise.all(Y).then(($) => {
    let J = {};
    for (let W = 0;W < X.length; W++)
      J[X[W]] = $[W];
    return J;
  });
}
function sL(Q = 10) {
  let Y = "";
  for (let $ = 0;$ < Q; $++)
    Y += "abcdefghijklmnopqrstuvwxyz"[Math.floor(Math.random() * 26)];
  return Y;
}
function F6(Q) {
  return JSON.stringify(Q);
}
var Q8 = Error.captureStackTrace ? Error.captureStackTrace : (...Q) => {};
function W9(Q) {
  return typeof Q === "object" && Q !== null && !Array.isArray(Q);
}
var sQ = i9(() => {
  if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return false;
  try {
    return new Function(""), true;
  } catch (Q) {
    return false;
  }
});
function G9(Q) {
  if (W9(Q) === false)
    return false;
  let X = Q.constructor;
  if (X === undefined)
    return true;
  let Y = X.prototype;
  if (W9(Y) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(Y, "isPrototypeOf") === false)
    return false;
  return true;
}
function eL(Q) {
  let X = 0;
  for (let Y in Q)
    if (Object.prototype.hasOwnProperty.call(Q, Y))
      X++;
  return X;
}
var QF = (Q) => {
  let X = typeof Q;
  switch (X) {
    case "undefined":
      return "undefined";
    case "string":
      return "string";
    case "number":
      return Number.isNaN(Q) ? "nan" : "number";
    case "boolean":
      return "boolean";
    case "function":
      return "function";
    case "bigint":
      return "bigint";
    case "symbol":
      return "symbol";
    case "object":
      if (Array.isArray(Q))
        return "array";
      if (Q === null)
        return "null";
      if (Q.then && typeof Q.then === "function" && Q.catch && typeof Q.catch === "function")
        return "promise";
      if (typeof Map < "u" && Q instanceof Map)
        return "map";
      if (typeof Set < "u" && Q instanceof Set)
        return "set";
      if (typeof Date < "u" && Q instanceof Date)
        return "date";
      if (typeof File < "u" && Q instanceof File)
        return "file";
      return "object";
    default:
      throw Error(`Unknown data type: ${X}`);
  }
};
var eQ = new Set(["string", "number", "symbol"]);
var zJ = new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]);
function c1(Q) {
  return Q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function p0(Q, X, Y) {
  let $ = new Q._zod.constr(X ?? Q._zod.def);
  if (!X || Y?.parent)
    $._zod.parent = Q;
  return $;
}
function y(Q) {
  let X = Q;
  if (!X)
    return {};
  if (typeof X === "string")
    return { error: () => X };
  if (X?.message !== undefined) {
    if (X?.error !== undefined)
      throw Error("Cannot specify both `message` and `error` params");
    X.error = X.message;
  }
  if (delete X.message, typeof X.error === "string")
    return { ...X, error: () => X.error };
  return X;
}
function XF(Q) {
  let X;
  return new Proxy({}, { get(Y, $, J) {
    return X ?? (X = Q()), Reflect.get(X, $, J);
  }, set(Y, $, J, W) {
    return X ?? (X = Q()), Reflect.set(X, $, J, W);
  }, has(Y, $) {
    return X ?? (X = Q()), Reflect.has(X, $);
  }, deleteProperty(Y, $) {
    return X ?? (X = Q()), Reflect.deleteProperty(X, $);
  }, ownKeys(Y) {
    return X ?? (X = Q()), Reflect.ownKeys(X);
  }, getOwnPropertyDescriptor(Y, $) {
    return X ?? (X = Q()), Reflect.getOwnPropertyDescriptor(X, $);
  }, defineProperty(Y, $, J) {
    return X ?? (X = Q()), Reflect.defineProperty(X, $, J);
  } });
}
function X8(Q) {
  if (typeof Q === "bigint")
    return Q.toString() + "n";
  if (typeof Q === "string")
    return `"${Q}"`;
  return `${Q}`;
}
function QX(Q) {
  return Object.keys(Q).filter((X) => {
    return Q[X]._zod.optin === "optional" && Q[X]._zod.optout === "optional";
  });
}
var XX = { safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER], int32: [-2147483648, 2147483647], uint32: [0, 4294967295], float32: [-340282346638528860000000000000000000000, 340282346638528860000000000000000000000], float64: [-Number.MAX_VALUE, Number.MAX_VALUE] };
var KJ = { int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")], uint64: [BigInt(0), BigInt("18446744073709551615")] };
function YF(Q, X) {
  let Y = {}, $ = Q._zod.def;
  for (let J in X) {
    if (!(J in $.shape))
      throw Error(`Unrecognized key: "${J}"`);
    if (!X[J])
      continue;
    Y[J] = $.shape[J];
  }
  return p0(Q, { ...Q._zod.def, shape: Y, checks: [] });
}
function $F(Q, X) {
  let Y = { ...Q._zod.def.shape }, $ = Q._zod.def;
  for (let J in X) {
    if (!(J in $.shape))
      throw Error(`Unrecognized key: "${J}"`);
    if (!X[J])
      continue;
    delete Y[J];
  }
  return p0(Q, { ...Q._zod.def, shape: Y, checks: [] });
}
function JF(Q, X) {
  if (!G9(X))
    throw Error("Invalid input to extend: expected a plain object");
  let Y = { ...Q._zod.def, get shape() {
    let $ = { ...Q._zod.def.shape, ...X };
    return aQ(this, "shape", $), $;
  }, checks: [] };
  return p0(Q, Y);
}
function WF(Q, X) {
  return p0(Q, { ...Q._zod.def, get shape() {
    let Y = { ...Q._zod.def.shape, ...X._zod.def.shape };
    return aQ(this, "shape", Y), Y;
  }, catchall: X._zod.def.catchall, checks: [] });
}
function GF(Q, X, Y) {
  let $ = X._zod.def.shape, J = { ...$ };
  if (Y)
    for (let W in Y) {
      if (!(W in $))
        throw Error(`Unrecognized key: "${W}"`);
      if (!Y[W])
        continue;
      J[W] = Q ? new Q({ type: "optional", innerType: $[W] }) : $[W];
    }
  else
    for (let W in $)
      J[W] = Q ? new Q({ type: "optional", innerType: $[W] }) : $[W];
  return p0(X, { ...X._zod.def, shape: J, checks: [] });
}
function HF(Q, X, Y) {
  let $ = X._zod.def.shape, J = { ...$ };
  if (Y)
    for (let W in Y) {
      if (!(W in J))
        throw Error(`Unrecognized key: "${W}"`);
      if (!Y[W])
        continue;
      J[W] = new Q({ type: "nonoptional", innerType: $[W] });
    }
  else
    for (let W in $)
      J[W] = new Q({ type: "nonoptional", innerType: $[W] });
  return p0(X, { ...X._zod.def, shape: J, checks: [] });
}
function O6(Q, X = 0) {
  for (let Y = X;Y < Q.issues.length; Y++)
    if (Q.issues[Y]?.continue !== true)
      return true;
  return false;
}
function F1(Q, X) {
  return X.map((Y) => {
    var $;
    return ($ = Y).path ?? ($.path = []), Y.path.unshift(Q), Y;
  });
}
function p9(Q) {
  return typeof Q === "string" ? Q : Q?.message;
}
function Y1(Q, X, Y) {
  let $ = { ...Q, path: Q.path ?? [] };
  if (!Q.message) {
    let J = p9(Q.inst?._zod.def?.error?.(Q)) ?? p9(X?.error?.(Q)) ?? p9(Y.customError?.(Q)) ?? p9(Y.localeError?.(Q)) ?? "Invalid input";
    $.message = J;
  }
  if (delete $.inst, delete $.continue, !X?.reportInput)
    delete $.input;
  return $;
}
function VJ(Q) {
  if (Q instanceof Set)
    return "set";
  if (Q instanceof Map)
    return "map";
  if (Q instanceof File)
    return "file";
  return "unknown";
}
function r9(Q) {
  if (Array.isArray(Q))
    return "array";
  if (typeof Q === "string")
    return "string";
  return "unknown";
}
function YX(...Q) {
  let [X, Y, $] = Q;
  if (typeof X === "string")
    return { message: X, code: "custom", input: Y, inst: $ };
  return { ...X };
}
function BF(Q) {
  return Object.entries(Q).filter(([X, Y]) => {
    return Number.isNaN(Number.parseInt(X, 10));
  }).map((X) => X[1]);
}

class qJ {
  constructor(...Q) {}
}
var UJ = (Q, X) => {
  Q.name = "$ZodError", Object.defineProperty(Q, "_zod", { value: Q._zod, enumerable: false }), Object.defineProperty(Q, "issues", { value: X, enumerable: false }), Object.defineProperty(Q, "message", { get() {
    return JSON.stringify(X, rQ, 2);
  }, enumerable: true });
};
var Y8 = D("$ZodError", UJ);
var t9 = D("$ZodError", UJ, { Parent: Error });
function $X(Q, X = (Y) => Y.message) {
  let Y = {}, $ = [];
  for (let J of Q.issues)
    if (J.path.length > 0)
      Y[J.path[0]] = Y[J.path[0]] || [], Y[J.path[0]].push(X(J));
    else
      $.push(X(J));
  return { formErrors: $, fieldErrors: Y };
}
function JX(Q, X) {
  let Y = X || function(W) {
    return W.message;
  }, $ = { _errors: [] }, J = (W) => {
    for (let G of W.issues)
      if (G.code === "invalid_union" && G.errors.length)
        G.errors.map((H) => J({ issues: H }));
      else if (G.code === "invalid_key")
        J({ issues: G.issues });
      else if (G.code === "invalid_element")
        J({ issues: G.issues });
      else if (G.path.length === 0)
        $._errors.push(Y(G));
      else {
        let H = $, B = 0;
        while (B < G.path.length) {
          let z = G.path[B];
          if (B !== G.path.length - 1)
            H[z] = H[z] || { _errors: [] };
          else
            H[z] = H[z] || { _errors: [] }, H[z]._errors.push(Y(G));
          H = H[z], B++;
        }
      }
  };
  return J(Q), $;
}
var WX = (Q) => (X, Y, $, J) => {
  let W = $ ? Object.assign($, { async: false }) : { async: false }, G = X._zod.run({ value: Y, issues: [] }, W);
  if (G instanceof Promise)
    throw new l1;
  if (G.issues.length) {
    let H = new (J?.Err ?? Q)(G.issues.map((B) => Y1(B, W, c0())));
    throw Q8(H, J?.callee), H;
  }
  return G.value;
};
var GX = WX(t9);
var HX = (Q) => async (X, Y, $, J) => {
  let W = $ ? Object.assign($, { async: true }) : { async: true }, G = X._zod.run({ value: Y, issues: [] }, W);
  if (G instanceof Promise)
    G = await G;
  if (G.issues.length) {
    let H = new (J?.Err ?? Q)(G.issues.map((B) => Y1(B, W, c0())));
    throw Q8(H, J?.callee), H;
  }
  return G.value;
};
var BX = HX(t9);
var zX = (Q) => (X, Y, $) => {
  let J = $ ? { ...$, async: false } : { async: false }, W = X._zod.run({ value: Y, issues: [] }, J);
  if (W instanceof Promise)
    throw new l1;
  return W.issues.length ? { success: false, error: new (Q ?? Y8)(W.issues.map((G) => Y1(G, J, c0()))) } : { success: true, data: W.value };
};
var N6 = zX(t9);
var KX = (Q) => async (X, Y, $) => {
  let J = $ ? Object.assign($, { async: true }) : { async: true }, W = X._zod.run({ value: Y, issues: [] }, J);
  if (W instanceof Promise)
    W = await W;
  return W.issues.length ? { success: false, error: new Q(W.issues.map((G) => Y1(G, J, c0()))) } : { success: true, data: W.value };
};
var D6 = KX(t9);
var LJ = /^[cC][^\s-]{8,}$/;
var FJ = /^[0-9a-z]+$/;
var OJ = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
var NJ = /^[0-9a-vA-V]{20}$/;
var DJ = /^[A-Za-z0-9]{27}$/;
var MJ = /^[a-zA-Z0-9_-]{21}$/;
var wJ = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var AJ = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var VX = (Q) => {
  if (!Q)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${Q}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var jJ = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
function RJ() {
  return new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u");
}
var IJ = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var bJ = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})$/;
var EJ = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var PJ = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var ZJ = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var qX = /^[A-Za-z0-9_-]*$/;
var SJ = /^([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+$/;
var CJ = /^\+(?:[0-9]){6,14}[0-9]$/;
var _J = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
var kJ = new RegExp(`^${_J}$`);
function vJ(Q) {
  return typeof Q.precision === "number" ? Q.precision === -1 ? "(?:[01]\\d|2[0-3]):[0-5]\\d" : Q.precision === 0 ? "(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d" : `(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d\\.\\d{${Q.precision}}` : "(?:[01]\\d|2[0-3]):[0-5]\\d(?::[0-5]\\d(?:\\.\\d+)?)?";
}
function TJ(Q) {
  return new RegExp(`^${vJ(Q)}$`);
}
function xJ(Q) {
  let X = vJ({ precision: Q.precision }), Y = ["Z"];
  if (Q.local)
    Y.push("");
  if (Q.offset)
    Y.push("([+-]\\d{2}:\\d{2})");
  let $ = `${X}(?:${Y.join("|")})`;
  return new RegExp(`^${_J}T(?:${$})$`);
}
var yJ = (Q) => {
  let X = Q ? `[\\s\\S]{${Q?.minimum ?? 0},${Q?.maximum ?? ""}}` : "[\\s\\S]*";
  return new RegExp(`^${X}$`);
};
var gJ = /^\d+$/;
var hJ = /^-?\d+(?:\.\d+)?/i;
var fJ = /true|false/i;
var uJ = /null/i;
var mJ = /^[^A-Z]*$/;
var lJ = /^[^a-z]*$/;
var j0 = D("$ZodCheck", (Q, X) => {
  var Y;
  Q._zod ?? (Q._zod = {}), Q._zod.def = X, (Y = Q._zod).onattach ?? (Y.onattach = []);
});
var cJ = { number: "number", bigint: "bigint", object: "date" };
var UX = D("$ZodCheckLessThan", (Q, X) => {
  j0.init(Q, X);
  let Y = cJ[typeof X.value];
  Q._zod.onattach.push(($) => {
    let J = $._zod.bag, W = (X.inclusive ? J.maximum : J.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    if (X.value < W)
      if (X.inclusive)
        J.maximum = X.value;
      else
        J.exclusiveMaximum = X.value;
  }), Q._zod.check = ($) => {
    if (X.inclusive ? $.value <= X.value : $.value < X.value)
      return;
    $.issues.push({ origin: Y, code: "too_big", maximum: X.value, input: $.value, inclusive: X.inclusive, inst: Q, continue: !X.abort });
  };
});
var LX = D("$ZodCheckGreaterThan", (Q, X) => {
  j0.init(Q, X);
  let Y = cJ[typeof X.value];
  Q._zod.onattach.push(($) => {
    let J = $._zod.bag, W = (X.inclusive ? J.minimum : J.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    if (X.value > W)
      if (X.inclusive)
        J.minimum = X.value;
      else
        J.exclusiveMinimum = X.value;
  }), Q._zod.check = ($) => {
    if (X.inclusive ? $.value >= X.value : $.value > X.value)
      return;
    $.issues.push({ origin: Y, code: "too_small", minimum: X.value, input: $.value, inclusive: X.inclusive, inst: Q, continue: !X.abort });
  };
});
var pJ = D("$ZodCheckMultipleOf", (Q, X) => {
  j0.init(Q, X), Q._zod.onattach.push((Y) => {
    var $;
    ($ = Y._zod.bag).multipleOf ?? ($.multipleOf = X.value);
  }), Q._zod.check = (Y) => {
    if (typeof Y.value !== typeof X.value)
      throw Error("Cannot mix number and bigint in multiple_of check.");
    if (typeof Y.value === "bigint" ? Y.value % X.value === BigInt(0) : tQ(Y.value, X.value) === 0)
      return;
    Y.issues.push({ origin: typeof Y.value, code: "not_multiple_of", divisor: X.value, input: Y.value, inst: Q, continue: !X.abort });
  };
});
var dJ = D("$ZodCheckNumberFormat", (Q, X) => {
  j0.init(Q, X), X.format = X.format || "float64";
  let Y = X.format?.includes("int"), $ = Y ? "int" : "number", [J, W] = XX[X.format];
  Q._zod.onattach.push((G) => {
    let H = G._zod.bag;
    if (H.format = X.format, H.minimum = J, H.maximum = W, Y)
      H.pattern = gJ;
  }), Q._zod.check = (G) => {
    let H = G.value;
    if (Y) {
      if (!Number.isInteger(H)) {
        G.issues.push({ expected: $, format: X.format, code: "invalid_type", input: H, inst: Q });
        return;
      }
      if (!Number.isSafeInteger(H)) {
        if (H > 0)
          G.issues.push({ input: H, code: "too_big", maximum: Number.MAX_SAFE_INTEGER, note: "Integers must be within the safe integer range.", inst: Q, origin: $, continue: !X.abort });
        else
          G.issues.push({ input: H, code: "too_small", minimum: Number.MIN_SAFE_INTEGER, note: "Integers must be within the safe integer range.", inst: Q, origin: $, continue: !X.abort });
        return;
      }
    }
    if (H < J)
      G.issues.push({ origin: "number", input: H, code: "too_small", minimum: J, inclusive: true, inst: Q, continue: !X.abort });
    if (H > W)
      G.issues.push({ origin: "number", input: H, code: "too_big", maximum: W, inst: Q });
  };
});
var iJ = D("$ZodCheckMaxLength", (Q, X) => {
  j0.init(Q, X), Q._zod.when = (Y) => {
    let $ = Y.value;
    return !n9($) && $.length !== undefined;
  }, Q._zod.onattach.push((Y) => {
    let $ = Y._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    if (X.maximum < $)
      Y._zod.bag.maximum = X.maximum;
  }), Q._zod.check = (Y) => {
    let $ = Y.value;
    if ($.length <= X.maximum)
      return;
    let W = r9($);
    Y.issues.push({ origin: W, code: "too_big", maximum: X.maximum, inclusive: true, input: $, inst: Q, continue: !X.abort });
  };
});
var nJ = D("$ZodCheckMinLength", (Q, X) => {
  j0.init(Q, X), Q._zod.when = (Y) => {
    let $ = Y.value;
    return !n9($) && $.length !== undefined;
  }, Q._zod.onattach.push((Y) => {
    let $ = Y._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    if (X.minimum > $)
      Y._zod.bag.minimum = X.minimum;
  }), Q._zod.check = (Y) => {
    let $ = Y.value;
    if ($.length >= X.minimum)
      return;
    let W = r9($);
    Y.issues.push({ origin: W, code: "too_small", minimum: X.minimum, inclusive: true, input: $, inst: Q, continue: !X.abort });
  };
});
var oJ = D("$ZodCheckLengthEquals", (Q, X) => {
  j0.init(Q, X), Q._zod.when = (Y) => {
    let $ = Y.value;
    return !n9($) && $.length !== undefined;
  }, Q._zod.onattach.push((Y) => {
    let $ = Y._zod.bag;
    $.minimum = X.length, $.maximum = X.length, $.length = X.length;
  }), Q._zod.check = (Y) => {
    let $ = Y.value, J = $.length;
    if (J === X.length)
      return;
    let W = r9($), G = J > X.length;
    Y.issues.push({ origin: W, ...G ? { code: "too_big", maximum: X.length } : { code: "too_small", minimum: X.length }, inclusive: true, exact: true, input: Y.value, inst: Q, continue: !X.abort });
  };
});
var a9 = D("$ZodCheckStringFormat", (Q, X) => {
  var Y, $;
  if (j0.init(Q, X), Q._zod.onattach.push((J) => {
    let W = J._zod.bag;
    if (W.format = X.format, X.pattern)
      W.patterns ?? (W.patterns = new Set), W.patterns.add(X.pattern);
  }), X.pattern)
    (Y = Q._zod).check ?? (Y.check = (J) => {
      if (X.pattern.lastIndex = 0, X.pattern.test(J.value))
        return;
      J.issues.push({ origin: "string", code: "invalid_format", format: X.format, input: J.value, ...X.pattern ? { pattern: X.pattern.toString() } : {}, inst: Q, continue: !X.abort });
    });
  else
    ($ = Q._zod).check ?? ($.check = () => {});
});
var rJ = D("$ZodCheckRegex", (Q, X) => {
  a9.init(Q, X), Q._zod.check = (Y) => {
    if (X.pattern.lastIndex = 0, X.pattern.test(Y.value))
      return;
    Y.issues.push({ origin: "string", code: "invalid_format", format: "regex", input: Y.value, pattern: X.pattern.toString(), inst: Q, continue: !X.abort });
  };
});
var tJ = D("$ZodCheckLowerCase", (Q, X) => {
  X.pattern ?? (X.pattern = mJ), a9.init(Q, X);
});
var aJ = D("$ZodCheckUpperCase", (Q, X) => {
  X.pattern ?? (X.pattern = lJ), a9.init(Q, X);
});
var sJ = D("$ZodCheckIncludes", (Q, X) => {
  j0.init(Q, X);
  let Y = c1(X.includes), $ = new RegExp(typeof X.position === "number" ? `^.{${X.position}}${Y}` : Y);
  X.pattern = $, Q._zod.onattach.push((J) => {
    let W = J._zod.bag;
    W.patterns ?? (W.patterns = new Set), W.patterns.add($);
  }), Q._zod.check = (J) => {
    if (J.value.includes(X.includes, X.position))
      return;
    J.issues.push({ origin: "string", code: "invalid_format", format: "includes", includes: X.includes, input: J.value, inst: Q, continue: !X.abort });
  };
});
var eJ = D("$ZodCheckStartsWith", (Q, X) => {
  j0.init(Q, X);
  let Y = new RegExp(`^${c1(X.prefix)}.*`);
  X.pattern ?? (X.pattern = Y), Q._zod.onattach.push(($) => {
    let J = $._zod.bag;
    J.patterns ?? (J.patterns = new Set), J.patterns.add(Y);
  }), Q._zod.check = ($) => {
    if ($.value.startsWith(X.prefix))
      return;
    $.issues.push({ origin: "string", code: "invalid_format", format: "starts_with", prefix: X.prefix, input: $.value, inst: Q, continue: !X.abort });
  };
});
var QW = D("$ZodCheckEndsWith", (Q, X) => {
  j0.init(Q, X);
  let Y = new RegExp(`.*${c1(X.suffix)}$`);
  X.pattern ?? (X.pattern = Y), Q._zod.onattach.push(($) => {
    let J = $._zod.bag;
    J.patterns ?? (J.patterns = new Set), J.patterns.add(Y);
  }), Q._zod.check = ($) => {
    if ($.value.endsWith(X.suffix))
      return;
    $.issues.push({ origin: "string", code: "invalid_format", format: "ends_with", suffix: X.suffix, input: $.value, inst: Q, continue: !X.abort });
  };
});
var XW = D("$ZodCheckOverwrite", (Q, X) => {
  j0.init(Q, X), Q._zod.check = (Y) => {
    Y.value = X.tx(Y.value);
  };
});

class FX {
  constructor(Q = []) {
    if (this.content = [], this.indent = 0, this)
      this.args = Q;
  }
  indented(Q) {
    this.indent += 1, Q(this), this.indent -= 1;
  }
  write(Q) {
    if (typeof Q === "function") {
      Q(this, { execution: "sync" }), Q(this, { execution: "async" });
      return;
    }
    let Y = Q.split(`
`).filter((W) => W), $ = Math.min(...Y.map((W) => W.length - W.trimStart().length)), J = Y.map((W) => W.slice($)).map((W) => " ".repeat(this.indent * 2) + W);
    for (let W of J)
      this.content.push(W);
  }
  compile() {
    let Q = Function, X = this?.args, $ = [...(this?.content ?? [""]).map((J) => `  ${J}`)];
    return new Q(...X, $.join(`
`));
  }
}
var $W = { major: 4, minor: 0, patch: 0 };
var e = D("$ZodType", (Q, X) => {
  var Y;
  Q ?? (Q = {}), Q._zod.def = X, Q._zod.bag = Q._zod.bag || {}, Q._zod.version = $W;
  let $ = [...Q._zod.def.checks ?? []];
  if (Q._zod.traits.has("$ZodCheck"))
    $.unshift(Q);
  for (let J of $)
    for (let W of J._zod.onattach)
      W(Q);
  if ($.length === 0)
    (Y = Q._zod).deferred ?? (Y.deferred = []), Q._zod.deferred?.push(() => {
      Q._zod.run = Q._zod.parse;
    });
  else {
    let J = (W, G, H) => {
      let B = O6(W), z;
      for (let K of G) {
        if (K._zod.when) {
          if (!K._zod.when(W))
            continue;
        } else if (B)
          continue;
        let q = W.issues.length, U = K._zod.check(W);
        if (U instanceof Promise && H?.async === false)
          throw new l1;
        if (z || U instanceof Promise)
          z = (z ?? Promise.resolve()).then(async () => {
            if (await U, W.issues.length === q)
              return;
            if (!B)
              B = O6(W, q);
          });
        else {
          if (W.issues.length === q)
            continue;
          if (!B)
            B = O6(W, q);
        }
      }
      if (z)
        return z.then(() => {
          return W;
        });
      return W;
    };
    Q._zod.run = (W, G) => {
      let H = Q._zod.parse(W, G);
      if (H instanceof Promise) {
        if (G.async === false)
          throw new l1;
        return H.then((B) => J(B, $, G));
      }
      return J(H, $, G);
    };
  }
  Q["~standard"] = { validate: (J) => {
    try {
      let W = N6(Q, J);
      return W.success ? { value: W.data } : { issues: W.error?.issues };
    } catch (W) {
      return D6(Q, J).then((G) => G.success ? { value: G.data } : { issues: G.error?.issues });
    }
  }, vendor: "zod", version: 1 };
});
var s9 = D("$ZodString", (Q, X) => {
  e.init(Q, X), Q._zod.pattern = [...Q?._zod.bag?.patterns ?? []].pop() ?? yJ(Q._zod.bag), Q._zod.parse = (Y, $) => {
    if (X.coerce)
      try {
        Y.value = String(Y.value);
      } catch (J) {}
    if (typeof Y.value === "string")
      return Y;
    return Y.issues.push({ expected: "string", code: "invalid_type", input: Y.value, inst: Q }), Y;
  };
});
var W0 = D("$ZodStringFormat", (Q, X) => {
  a9.init(Q, X), s9.init(Q, X);
});
var NX = D("$ZodGUID", (Q, X) => {
  X.pattern ?? (X.pattern = AJ), W0.init(Q, X);
});
var DX = D("$ZodUUID", (Q, X) => {
  if (X.version) {
    let $ = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[X.version];
    if ($ === undefined)
      throw Error(`Invalid UUID version: "${X.version}"`);
    X.pattern ?? (X.pattern = VX($));
  } else
    X.pattern ?? (X.pattern = VX());
  W0.init(Q, X);
});
var MX = D("$ZodEmail", (Q, X) => {
  X.pattern ?? (X.pattern = jJ), W0.init(Q, X);
});
var wX = D("$ZodURL", (Q, X) => {
  W0.init(Q, X), Q._zod.check = (Y) => {
    try {
      let $ = Y.value, J = new URL($), W = J.href;
      if (X.hostname) {
        if (X.hostname.lastIndex = 0, !X.hostname.test(J.hostname))
          Y.issues.push({ code: "invalid_format", format: "url", note: "Invalid hostname", pattern: SJ.source, input: Y.value, inst: Q, continue: !X.abort });
      }
      if (X.protocol) {
        if (X.protocol.lastIndex = 0, !X.protocol.test(J.protocol.endsWith(":") ? J.protocol.slice(0, -1) : J.protocol))
          Y.issues.push({ code: "invalid_format", format: "url", note: "Invalid protocol", pattern: X.protocol.source, input: Y.value, inst: Q, continue: !X.abort });
      }
      if (!$.endsWith("/") && W.endsWith("/"))
        Y.value = W.slice(0, -1);
      else
        Y.value = W;
      return;
    } catch ($) {
      Y.issues.push({ code: "invalid_format", format: "url", input: Y.value, inst: Q, continue: !X.abort });
    }
  };
});
var AX = D("$ZodEmoji", (Q, X) => {
  X.pattern ?? (X.pattern = RJ()), W0.init(Q, X);
});
var jX = D("$ZodNanoID", (Q, X) => {
  X.pattern ?? (X.pattern = MJ), W0.init(Q, X);
});
var RX = D("$ZodCUID", (Q, X) => {
  X.pattern ?? (X.pattern = LJ), W0.init(Q, X);
});
var IX = D("$ZodCUID2", (Q, X) => {
  X.pattern ?? (X.pattern = FJ), W0.init(Q, X);
});
var bX = D("$ZodULID", (Q, X) => {
  X.pattern ?? (X.pattern = OJ), W0.init(Q, X);
});
var EX = D("$ZodXID", (Q, X) => {
  X.pattern ?? (X.pattern = NJ), W0.init(Q, X);
});
var PX = D("$ZodKSUID", (Q, X) => {
  X.pattern ?? (X.pattern = DJ), W0.init(Q, X);
});
var UW = D("$ZodISODateTime", (Q, X) => {
  X.pattern ?? (X.pattern = xJ(X)), W0.init(Q, X);
});
var LW = D("$ZodISODate", (Q, X) => {
  X.pattern ?? (X.pattern = kJ), W0.init(Q, X);
});
var FW = D("$ZodISOTime", (Q, X) => {
  X.pattern ?? (X.pattern = TJ(X)), W0.init(Q, X);
});
var OW = D("$ZodISODuration", (Q, X) => {
  X.pattern ?? (X.pattern = wJ), W0.init(Q, X);
});
var ZX = D("$ZodIPv4", (Q, X) => {
  X.pattern ?? (X.pattern = IJ), W0.init(Q, X), Q._zod.onattach.push((Y) => {
    let $ = Y._zod.bag;
    $.format = "ipv4";
  });
});
var SX = D("$ZodIPv6", (Q, X) => {
  X.pattern ?? (X.pattern = bJ), W0.init(Q, X), Q._zod.onattach.push((Y) => {
    let $ = Y._zod.bag;
    $.format = "ipv6";
  }), Q._zod.check = (Y) => {
    try {
      new URL(`http://[${Y.value}]`);
    } catch {
      Y.issues.push({ code: "invalid_format", format: "ipv6", input: Y.value, inst: Q, continue: !X.abort });
    }
  };
});
var CX = D("$ZodCIDRv4", (Q, X) => {
  X.pattern ?? (X.pattern = EJ), W0.init(Q, X);
});
var _X = D("$ZodCIDRv6", (Q, X) => {
  X.pattern ?? (X.pattern = PJ), W0.init(Q, X), Q._zod.check = (Y) => {
    let [$, J] = Y.value.split("/");
    try {
      if (!J)
        throw Error();
      let W = Number(J);
      if (`${W}` !== J)
        throw Error();
      if (W < 0 || W > 128)
        throw Error();
      new URL(`http://[${$}]`);
    } catch {
      Y.issues.push({ code: "invalid_format", format: "cidrv6", input: Y.value, inst: Q, continue: !X.abort });
    }
  };
});
function NW(Q) {
  if (Q === "")
    return true;
  if (Q.length % 4 !== 0)
    return false;
  try {
    return atob(Q), true;
  } catch {
    return false;
  }
}
var kX = D("$ZodBase64", (Q, X) => {
  X.pattern ?? (X.pattern = ZJ), W0.init(Q, X), Q._zod.onattach.push((Y) => {
    Y._zod.bag.contentEncoding = "base64";
  }), Q._zod.check = (Y) => {
    if (NW(Y.value))
      return;
    Y.issues.push({ code: "invalid_format", format: "base64", input: Y.value, inst: Q, continue: !X.abort });
  };
});
function KF(Q) {
  if (!qX.test(Q))
    return false;
  let X = Q.replace(/[-_]/g, ($) => $ === "-" ? "+" : "/"), Y = X.padEnd(Math.ceil(X.length / 4) * 4, "=");
  return NW(Y);
}
var vX = D("$ZodBase64URL", (Q, X) => {
  X.pattern ?? (X.pattern = qX), W0.init(Q, X), Q._zod.onattach.push((Y) => {
    Y._zod.bag.contentEncoding = "base64url";
  }), Q._zod.check = (Y) => {
    if (KF(Y.value))
      return;
    Y.issues.push({ code: "invalid_format", format: "base64url", input: Y.value, inst: Q, continue: !X.abort });
  };
});
var TX = D("$ZodE164", (Q, X) => {
  X.pattern ?? (X.pattern = CJ), W0.init(Q, X);
});
function VF(Q, X = null) {
  try {
    let Y = Q.split(".");
    if (Y.length !== 3)
      return false;
    let [$] = Y;
    if (!$)
      return false;
    let J = JSON.parse(atob($));
    if ("typ" in J && J?.typ !== "JWT")
      return false;
    if (!J.alg)
      return false;
    if (X && (!("alg" in J) || J.alg !== X))
      return false;
    return true;
  } catch {
    return false;
  }
}
var xX = D("$ZodJWT", (Q, X) => {
  W0.init(Q, X), Q._zod.check = (Y) => {
    if (VF(Y.value, X.alg))
      return;
    Y.issues.push({ code: "invalid_format", format: "jwt", input: Y.value, inst: Q, continue: !X.abort });
  };
});
var W8 = D("$ZodNumber", (Q, X) => {
  e.init(Q, X), Q._zod.pattern = Q._zod.bag.pattern ?? hJ, Q._zod.parse = (Y, $) => {
    if (X.coerce)
      try {
        Y.value = Number(Y.value);
      } catch (G) {}
    let J = Y.value;
    if (typeof J === "number" && !Number.isNaN(J) && Number.isFinite(J))
      return Y;
    let W = typeof J === "number" ? Number.isNaN(J) ? "NaN" : !Number.isFinite(J) ? "Infinity" : undefined : undefined;
    return Y.issues.push({ expected: "number", code: "invalid_type", input: J, inst: Q, ...W ? { received: W } : {} }), Y;
  };
});
var yX = D("$ZodNumber", (Q, X) => {
  dJ.init(Q, X), W8.init(Q, X);
});
var gX = D("$ZodBoolean", (Q, X) => {
  e.init(Q, X), Q._zod.pattern = fJ, Q._zod.parse = (Y, $) => {
    if (X.coerce)
      try {
        Y.value = Boolean(Y.value);
      } catch (W) {}
    let J = Y.value;
    if (typeof J === "boolean")
      return Y;
    return Y.issues.push({ expected: "boolean", code: "invalid_type", input: J, inst: Q }), Y;
  };
});
var hX = D("$ZodNull", (Q, X) => {
  e.init(Q, X), Q._zod.pattern = uJ, Q._zod.values = new Set([null]), Q._zod.parse = (Y, $) => {
    let J = Y.value;
    if (J === null)
      return Y;
    return Y.issues.push({ expected: "null", code: "invalid_type", input: J, inst: Q }), Y;
  };
});
var fX = D("$ZodUnknown", (Q, X) => {
  e.init(Q, X), Q._zod.parse = (Y) => Y;
});
var uX = D("$ZodNever", (Q, X) => {
  e.init(Q, X), Q._zod.parse = (Y, $) => {
    return Y.issues.push({ expected: "never", code: "invalid_type", input: Y.value, inst: Q }), Y;
  };
});
function JW(Q, X, Y) {
  if (Q.issues.length)
    X.issues.push(...F1(Y, Q.issues));
  X.value[Y] = Q.value;
}
var mX = D("$ZodArray", (Q, X) => {
  e.init(Q, X), Q._zod.parse = (Y, $) => {
    let J = Y.value;
    if (!Array.isArray(J))
      return Y.issues.push({ expected: "array", code: "invalid_type", input: J, inst: Q }), Y;
    Y.value = Array(J.length);
    let W = [];
    for (let G = 0;G < J.length; G++) {
      let H = J[G], B = X.element._zod.run({ value: H, issues: [] }, $);
      if (B instanceof Promise)
        W.push(B.then((z) => JW(z, Y, G)));
      else
        JW(B, Y, G);
    }
    if (W.length)
      return Promise.all(W).then(() => Y);
    return Y;
  };
});
function J8(Q, X, Y) {
  if (Q.issues.length)
    X.issues.push(...F1(Y, Q.issues));
  X.value[Y] = Q.value;
}
function WW(Q, X, Y, $) {
  if (Q.issues.length)
    if ($[Y] === undefined)
      if (Y in $)
        X.value[Y] = undefined;
      else
        X.value[Y] = Q.value;
    else
      X.issues.push(...F1(Y, Q.issues));
  else if (Q.value === undefined) {
    if (Y in $)
      X.value[Y] = undefined;
  } else
    X.value[Y] = Q.value;
}
var G8 = D("$ZodObject", (Q, X) => {
  e.init(Q, X);
  let Y = i9(() => {
    let q = Object.keys(X.shape);
    for (let V of q)
      if (!(X.shape[V] instanceof e))
        throw Error(`Invalid element at key "${V}": expected a Zod schema`);
    let U = QX(X.shape);
    return { shape: X.shape, keys: q, keySet: new Set(q), numKeys: q.length, optionalKeys: new Set(U) };
  });
  J0(Q._zod, "propValues", () => {
    let q = X.shape, U = {};
    for (let V in q) {
      let L = q[V]._zod;
      if (L.values) {
        U[V] ?? (U[V] = new Set);
        for (let F of L.values)
          U[V].add(F);
      }
    }
    return U;
  });
  let $ = (q) => {
    let U = new FX(["shape", "payload", "ctx"]), V = Y.value, L = (j) => {
      let R = F6(j);
      return `shape[${R}]._zod.run({ value: input[${R}], issues: [] }, ctx)`;
    };
    U.write("const input = payload.value;");
    let F = Object.create(null), M = 0;
    for (let j of V.keys)
      F[j] = `key_${M++}`;
    U.write("const newResult = {}");
    for (let j of V.keys)
      if (V.optionalKeys.has(j)) {
        let R = F[j];
        U.write(`const ${R} = ${L(j)};`);
        let C = F6(j);
        U.write(`
        if (${R}.issues.length) {
          if (input[${C}] === undefined) {
            if (${C} in input) {
              newResult[${C}] = undefined;
            }
          } else {
            payload.issues = payload.issues.concat(
              ${R}.issues.map((iss) => ({
                ...iss,
                path: iss.path ? [${C}, ...iss.path] : [${C}],
              }))
            );
          }
        } else if (${R}.value === undefined) {
          if (${C} in input) newResult[${C}] = undefined;
        } else {
          newResult[${C}] = ${R}.value;
        }
        `);
      } else {
        let R = F[j];
        U.write(`const ${R} = ${L(j)};`), U.write(`
          if (${R}.issues.length) payload.issues = payload.issues.concat(${R}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${F6(j)}, ...iss.path] : [${F6(j)}]
          })));`), U.write(`newResult[${F6(j)}] = ${R}.value`);
      }
    U.write("payload.value = newResult;"), U.write("return payload;");
    let N = U.compile();
    return (j, R) => N(q, j, R);
  }, J, W = W9, G = !s4.jitless, B = G && sQ.value, z = X.catchall, K;
  Q._zod.parse = (q, U) => {
    K ?? (K = Y.value);
    let V = q.value;
    if (!W(V))
      return q.issues.push({ expected: "object", code: "invalid_type", input: V, inst: Q }), q;
    let L = [];
    if (G && B && U?.async === false && U.jitless !== true) {
      if (!J)
        J = $(X.shape);
      q = J(q, U);
    } else {
      q.value = {};
      let R = K.shape;
      for (let C of K.keys) {
        let Z = R[C], X0 = Z._zod.run({ value: V[C], issues: [] }, U), O0 = Z._zod.optin === "optional" && Z._zod.optout === "optional";
        if (X0 instanceof Promise)
          L.push(X0.then((S0) => O0 ? WW(S0, q, C, V) : J8(S0, q, C)));
        else if (O0)
          WW(X0, q, C, V);
        else
          J8(X0, q, C);
      }
    }
    if (!z)
      return L.length ? Promise.all(L).then(() => q) : q;
    let F = [], M = K.keySet, N = z._zod, j = N.def.type;
    for (let R of Object.keys(V)) {
      if (M.has(R))
        continue;
      if (j === "never") {
        F.push(R);
        continue;
      }
      let C = N.run({ value: V[R], issues: [] }, U);
      if (C instanceof Promise)
        L.push(C.then((Z) => J8(Z, q, R)));
      else
        J8(C, q, R);
    }
    if (F.length)
      q.issues.push({ code: "unrecognized_keys", keys: F, input: V, inst: Q });
    if (!L.length)
      return q;
    return Promise.all(L).then(() => {
      return q;
    });
  };
});
function GW(Q, X, Y, $) {
  for (let J of Q)
    if (J.issues.length === 0)
      return X.value = J.value, X;
  return X.issues.push({ code: "invalid_union", input: X.value, inst: Y, errors: Q.map((J) => J.issues.map((W) => Y1(W, $, c0()))) }), X;
}
var H8 = D("$ZodUnion", (Q, X) => {
  e.init(Q, X), J0(Q._zod, "optin", () => X.options.some((Y) => Y._zod.optin === "optional") ? "optional" : undefined), J0(Q._zod, "optout", () => X.options.some((Y) => Y._zod.optout === "optional") ? "optional" : undefined), J0(Q._zod, "values", () => {
    if (X.options.every((Y) => Y._zod.values))
      return new Set(X.options.flatMap((Y) => Array.from(Y._zod.values)));
    return;
  }), J0(Q._zod, "pattern", () => {
    if (X.options.every((Y) => Y._zod.pattern)) {
      let Y = X.options.map(($) => $._zod.pattern);
      return new RegExp(`^(${Y.map(($) => o9($.source)).join("|")})$`);
    }
    return;
  }), Q._zod.parse = (Y, $) => {
    let J = false, W = [];
    for (let G of X.options) {
      let H = G._zod.run({ value: Y.value, issues: [] }, $);
      if (H instanceof Promise)
        W.push(H), J = true;
      else {
        if (H.issues.length === 0)
          return H;
        W.push(H);
      }
    }
    if (!J)
      return GW(W, Y, Q, $);
    return Promise.all(W).then((G) => {
      return GW(G, Y, Q, $);
    });
  };
});
var lX = D("$ZodDiscriminatedUnion", (Q, X) => {
  H8.init(Q, X);
  let Y = Q._zod.parse;
  J0(Q._zod, "propValues", () => {
    let J = {};
    for (let W of X.options) {
      let G = W._zod.propValues;
      if (!G || Object.keys(G).length === 0)
        throw Error(`Invalid discriminated union option at index "${X.options.indexOf(W)}"`);
      for (let [H, B] of Object.entries(G)) {
        if (!J[H])
          J[H] = new Set;
        for (let z of B)
          J[H].add(z);
      }
    }
    return J;
  });
  let $ = i9(() => {
    let J = X.options, W = new Map;
    for (let G of J) {
      let H = G._zod.propValues[X.discriminator];
      if (!H || H.size === 0)
        throw Error(`Invalid discriminated union option at index "${X.options.indexOf(G)}"`);
      for (let B of H) {
        if (W.has(B))
          throw Error(`Duplicate discriminator value "${String(B)}"`);
        W.set(B, G);
      }
    }
    return W;
  });
  Q._zod.parse = (J, W) => {
    let G = J.value;
    if (!W9(G))
      return J.issues.push({ code: "invalid_type", expected: "object", input: G, inst: Q }), J;
    let H = $.value.get(G?.[X.discriminator]);
    if (H)
      return H._zod.run(J, W);
    if (X.unionFallback)
      return Y(J, W);
    return J.issues.push({ code: "invalid_union", errors: [], note: "No matching discriminator", input: G, path: [X.discriminator], inst: Q }), J;
  };
});
var cX = D("$ZodIntersection", (Q, X) => {
  e.init(Q, X), Q._zod.parse = (Y, $) => {
    let J = Y.value, W = X.left._zod.run({ value: J, issues: [] }, $), G = X.right._zod.run({ value: J, issues: [] }, $);
    if (W instanceof Promise || G instanceof Promise)
      return Promise.all([W, G]).then(([B, z]) => {
        return HW(Y, B, z);
      });
    return HW(Y, W, G);
  };
});
function OX(Q, X) {
  if (Q === X)
    return { valid: true, data: Q };
  if (Q instanceof Date && X instanceof Date && +Q === +X)
    return { valid: true, data: Q };
  if (G9(Q) && G9(X)) {
    let Y = Object.keys(X), $ = Object.keys(Q).filter((W) => Y.indexOf(W) !== -1), J = { ...Q, ...X };
    for (let W of $) {
      let G = OX(Q[W], X[W]);
      if (!G.valid)
        return { valid: false, mergeErrorPath: [W, ...G.mergeErrorPath] };
      J[W] = G.data;
    }
    return { valid: true, data: J };
  }
  if (Array.isArray(Q) && Array.isArray(X)) {
    if (Q.length !== X.length)
      return { valid: false, mergeErrorPath: [] };
    let Y = [];
    for (let $ = 0;$ < Q.length; $++) {
      let J = Q[$], W = X[$], G = OX(J, W);
      if (!G.valid)
        return { valid: false, mergeErrorPath: [$, ...G.mergeErrorPath] };
      Y.push(G.data);
    }
    return { valid: true, data: Y };
  }
  return { valid: false, mergeErrorPath: [] };
}
function HW(Q, X, Y) {
  if (X.issues.length)
    Q.issues.push(...X.issues);
  if (Y.issues.length)
    Q.issues.push(...Y.issues);
  if (O6(Q))
    return Q;
  let $ = OX(X.value, Y.value);
  if (!$.valid)
    throw Error(`Unmergable intersection. Error path: ${JSON.stringify($.mergeErrorPath)}`);
  return Q.value = $.data, Q;
}
var pX = D("$ZodRecord", (Q, X) => {
  e.init(Q, X), Q._zod.parse = (Y, $) => {
    let J = Y.value;
    if (!G9(J))
      return Y.issues.push({ expected: "record", code: "invalid_type", input: J, inst: Q }), Y;
    let W = [];
    if (X.keyType._zod.values) {
      let G = X.keyType._zod.values;
      Y.value = {};
      for (let B of G)
        if (typeof B === "string" || typeof B === "number" || typeof B === "symbol") {
          let z = X.valueType._zod.run({ value: J[B], issues: [] }, $);
          if (z instanceof Promise)
            W.push(z.then((K) => {
              if (K.issues.length)
                Y.issues.push(...F1(B, K.issues));
              Y.value[B] = K.value;
            }));
          else {
            if (z.issues.length)
              Y.issues.push(...F1(B, z.issues));
            Y.value[B] = z.value;
          }
        }
      let H;
      for (let B in J)
        if (!G.has(B))
          H = H ?? [], H.push(B);
      if (H && H.length > 0)
        Y.issues.push({ code: "unrecognized_keys", input: J, inst: Q, keys: H });
    } else {
      Y.value = {};
      for (let G of Reflect.ownKeys(J)) {
        if (G === "__proto__")
          continue;
        let H = X.keyType._zod.run({ value: G, issues: [] }, $);
        if (H instanceof Promise)
          throw Error("Async schemas not supported in object keys currently");
        if (H.issues.length) {
          Y.issues.push({ origin: "record", code: "invalid_key", issues: H.issues.map((z) => Y1(z, $, c0())), input: G, path: [G], inst: Q }), Y.value[H.value] = H.value;
          continue;
        }
        let B = X.valueType._zod.run({ value: J[G], issues: [] }, $);
        if (B instanceof Promise)
          W.push(B.then((z) => {
            if (z.issues.length)
              Y.issues.push(...F1(G, z.issues));
            Y.value[H.value] = z.value;
          }));
        else {
          if (B.issues.length)
            Y.issues.push(...F1(G, B.issues));
          Y.value[H.value] = B.value;
        }
      }
    }
    if (W.length)
      return Promise.all(W).then(() => Y);
    return Y;
  };
});
var dX = D("$ZodEnum", (Q, X) => {
  e.init(Q, X);
  let Y = d9(X.entries);
  Q._zod.values = new Set(Y), Q._zod.pattern = new RegExp(`^(${Y.filter(($) => eQ.has(typeof $)).map(($) => typeof $ === "string" ? c1($) : $.toString()).join("|")})$`), Q._zod.parse = ($, J) => {
    let W = $.value;
    if (Q._zod.values.has(W))
      return $;
    return $.issues.push({ code: "invalid_value", values: Y, input: W, inst: Q }), $;
  };
});
var iX = D("$ZodLiteral", (Q, X) => {
  e.init(Q, X), Q._zod.values = new Set(X.values), Q._zod.pattern = new RegExp(`^(${X.values.map((Y) => typeof Y === "string" ? c1(Y) : Y ? Y.toString() : String(Y)).join("|")})$`), Q._zod.parse = (Y, $) => {
    let J = Y.value;
    if (Q._zod.values.has(J))
      return Y;
    return Y.issues.push({ code: "invalid_value", values: X.values, input: J, inst: Q }), Y;
  };
});
var nX = D("$ZodTransform", (Q, X) => {
  e.init(Q, X), Q._zod.parse = (Y, $) => {
    let J = X.transform(Y.value, Y);
    if ($.async)
      return (J instanceof Promise ? J : Promise.resolve(J)).then((G) => {
        return Y.value = G, Y;
      });
    if (J instanceof Promise)
      throw new l1;
    return Y.value = J, Y;
  };
});
var oX = D("$ZodOptional", (Q, X) => {
  e.init(Q, X), Q._zod.optin = "optional", Q._zod.optout = "optional", J0(Q._zod, "values", () => {
    return X.innerType._zod.values ? new Set([...X.innerType._zod.values, undefined]) : undefined;
  }), J0(Q._zod, "pattern", () => {
    let Y = X.innerType._zod.pattern;
    return Y ? new RegExp(`^(${o9(Y.source)})?$`) : undefined;
  }), Q._zod.parse = (Y, $) => {
    if (X.innerType._zod.optin === "optional")
      return X.innerType._zod.run(Y, $);
    if (Y.value === undefined)
      return Y;
    return X.innerType._zod.run(Y, $);
  };
});
var rX = D("$ZodNullable", (Q, X) => {
  e.init(Q, X), J0(Q._zod, "optin", () => X.innerType._zod.optin), J0(Q._zod, "optout", () => X.innerType._zod.optout), J0(Q._zod, "pattern", () => {
    let Y = X.innerType._zod.pattern;
    return Y ? new RegExp(`^(${o9(Y.source)}|null)$`) : undefined;
  }), J0(Q._zod, "values", () => {
    return X.innerType._zod.values ? new Set([...X.innerType._zod.values, null]) : undefined;
  }), Q._zod.parse = (Y, $) => {
    if (Y.value === null)
      return Y;
    return X.innerType._zod.run(Y, $);
  };
});
var tX = D("$ZodDefault", (Q, X) => {
  e.init(Q, X), Q._zod.optin = "optional", J0(Q._zod, "values", () => X.innerType._zod.values), Q._zod.parse = (Y, $) => {
    if (Y.value === undefined)
      return Y.value = X.defaultValue, Y;
    let J = X.innerType._zod.run(Y, $);
    if (J instanceof Promise)
      return J.then((W) => BW(W, X));
    return BW(J, X);
  };
});
function BW(Q, X) {
  if (Q.value === undefined)
    Q.value = X.defaultValue;
  return Q;
}
var aX = D("$ZodPrefault", (Q, X) => {
  e.init(Q, X), Q._zod.optin = "optional", J0(Q._zod, "values", () => X.innerType._zod.values), Q._zod.parse = (Y, $) => {
    if (Y.value === undefined)
      Y.value = X.defaultValue;
    return X.innerType._zod.run(Y, $);
  };
});
var sX = D("$ZodNonOptional", (Q, X) => {
  e.init(Q, X), J0(Q._zod, "values", () => {
    let Y = X.innerType._zod.values;
    return Y ? new Set([...Y].filter(($) => $ !== undefined)) : undefined;
  }), Q._zod.parse = (Y, $) => {
    let J = X.innerType._zod.run(Y, $);
    if (J instanceof Promise)
      return J.then((W) => zW(W, Q));
    return zW(J, Q);
  };
});
function zW(Q, X) {
  if (!Q.issues.length && Q.value === undefined)
    Q.issues.push({ code: "invalid_type", expected: "nonoptional", input: Q.value, inst: X });
  return Q;
}
var eX = D("$ZodCatch", (Q, X) => {
  e.init(Q, X), Q._zod.optin = "optional", J0(Q._zod, "optout", () => X.innerType._zod.optout), J0(Q._zod, "values", () => X.innerType._zod.values), Q._zod.parse = (Y, $) => {
    let J = X.innerType._zod.run(Y, $);
    if (J instanceof Promise)
      return J.then((W) => {
        if (Y.value = W.value, W.issues.length)
          Y.value = X.catchValue({ ...Y, error: { issues: W.issues.map((G) => Y1(G, $, c0())) }, input: Y.value }), Y.issues = [];
        return Y;
      });
    if (Y.value = J.value, J.issues.length)
      Y.value = X.catchValue({ ...Y, error: { issues: J.issues.map((W) => Y1(W, $, c0())) }, input: Y.value }), Y.issues = [];
    return Y;
  };
});
var QY = D("$ZodPipe", (Q, X) => {
  e.init(Q, X), J0(Q._zod, "values", () => X.in._zod.values), J0(Q._zod, "optin", () => X.in._zod.optin), J0(Q._zod, "optout", () => X.out._zod.optout), Q._zod.parse = (Y, $) => {
    let J = X.in._zod.run(Y, $);
    if (J instanceof Promise)
      return J.then((W) => KW(W, X, $));
    return KW(J, X, $);
  };
});
function KW(Q, X, Y) {
  if (O6(Q))
    return Q;
  return X.out._zod.run({ value: Q.value, issues: Q.issues }, Y);
}
var XY = D("$ZodReadonly", (Q, X) => {
  e.init(Q, X), J0(Q._zod, "propValues", () => X.innerType._zod.propValues), J0(Q._zod, "values", () => X.innerType._zod.values), J0(Q._zod, "optin", () => X.innerType._zod.optin), J0(Q._zod, "optout", () => X.innerType._zod.optout), Q._zod.parse = (Y, $) => {
    let J = X.innerType._zod.run(Y, $);
    if (J instanceof Promise)
      return J.then(VW);
    return VW(J);
  };
});
function VW(Q) {
  return Q.value = Object.freeze(Q.value), Q;
}
var YY = D("$ZodCustom", (Q, X) => {
  j0.init(Q, X), e.init(Q, X), Q._zod.parse = (Y, $) => {
    return Y;
  }, Q._zod.check = (Y) => {
    let $ = Y.value, J = X.fn($);
    if (J instanceof Promise)
      return J.then((W) => qW(W, Y, $, Q));
    qW(J, Y, $, Q);
    return;
  };
});
function qW(Q, X, Y, $) {
  if (!Q) {
    let J = { code: "custom", input: Y, inst: $, path: [...$._zod.def.path ?? []], continue: !$._zod.def.abort };
    if ($._zod.def.params)
      J.params = $._zod.def.params;
    X.issues.push(YX(J));
  }
}
var qF = (Q) => {
  let X = typeof Q;
  switch (X) {
    case "number":
      return Number.isNaN(Q) ? "NaN" : "number";
    case "object": {
      if (Array.isArray(Q))
        return "array";
      if (Q === null)
        return "null";
      if (Object.getPrototypeOf(Q) !== Object.prototype && Q.constructor)
        return Q.constructor.name;
    }
  }
  return X;
};
var UF = () => {
  let Q = { string: { unit: "characters", verb: "to have" }, file: { unit: "bytes", verb: "to have" }, array: { unit: "items", verb: "to have" }, set: { unit: "items", verb: "to have" } };
  function X($) {
    return Q[$] ?? null;
  }
  let Y = { regex: "input", email: "email address", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO datetime", date: "ISO date", time: "ISO time", duration: "ISO duration", ipv4: "IPv4 address", ipv6: "IPv6 address", cidrv4: "IPv4 range", cidrv6: "IPv6 range", base64: "base64-encoded string", base64url: "base64url-encoded string", json_string: "JSON string", e164: "E.164 number", jwt: "JWT", template_literal: "input" };
  return ($) => {
    switch ($.code) {
      case "invalid_type":
        return `Invalid input: expected ${$.expected}, received ${qF($.input)}`;
      case "invalid_value":
        if ($.values.length === 1)
          return `Invalid input: expected ${X8($.values[0])}`;
        return `Invalid option: expected one of ${e4($.values, "|")}`;
      case "too_big": {
        let J = $.inclusive ? "<=" : "<", W = X($.origin);
        if (W)
          return `Too big: expected ${$.origin ?? "value"} to have ${J}${$.maximum.toString()} ${W.unit ?? "elements"}`;
        return `Too big: expected ${$.origin ?? "value"} to be ${J}${$.maximum.toString()}`;
      }
      case "too_small": {
        let J = $.inclusive ? ">=" : ">", W = X($.origin);
        if (W)
          return `Too small: expected ${$.origin} to have ${J}${$.minimum.toString()} ${W.unit}`;
        return `Too small: expected ${$.origin} to be ${J}${$.minimum.toString()}`;
      }
      case "invalid_format": {
        let J = $;
        if (J.format === "starts_with")
          return `Invalid string: must start with "${J.prefix}"`;
        if (J.format === "ends_with")
          return `Invalid string: must end with "${J.suffix}"`;
        if (J.format === "includes")
          return `Invalid string: must include "${J.includes}"`;
        if (J.format === "regex")
          return `Invalid string: must match pattern ${J.pattern}`;
        return `Invalid ${Y[J.format] ?? $.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${$.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${$.keys.length > 1 ? "s" : ""}: ${e4($.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${$.origin}`;
      case "invalid_union":
        return "Invalid input";
      case "invalid_element":
        return `Invalid value in ${$.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function $Y() {
  return { localeError: UF() };
}
var LF = Symbol("ZodOutput");
var FF = Symbol("ZodInput");

class B8 {
  constructor() {
    this._map = new WeakMap, this._idmap = new Map;
  }
  add(Q, ...X) {
    let Y = X[0];
    if (this._map.set(Q, Y), Y && typeof Y === "object" && "id" in Y) {
      if (this._idmap.has(Y.id))
        throw Error(`ID ${Y.id} already exists in the registry`);
      this._idmap.set(Y.id, Q);
    }
    return this;
  }
  remove(Q) {
    return this._map.delete(Q), this;
  }
  get(Q) {
    let X = Q._zod.parent;
    if (X) {
      let Y = { ...this.get(X) ?? {} };
      return delete Y.id, { ...Y, ...this._map.get(Q) };
    }
    return this._map.get(Q);
  }
  has(Q) {
    return this._map.has(Q);
  }
}
function DW() {
  return new B8;
}
var p1 = DW();
function JY(Q, X) {
  return new Q({ type: "string", ...y(X) });
}
function WY(Q, X) {
  return new Q({ type: "string", format: "email", check: "string_format", abort: false, ...y(X) });
}
function z8(Q, X) {
  return new Q({ type: "string", format: "guid", check: "string_format", abort: false, ...y(X) });
}
function GY(Q, X) {
  return new Q({ type: "string", format: "uuid", check: "string_format", abort: false, ...y(X) });
}
function HY(Q, X) {
  return new Q({ type: "string", format: "uuid", check: "string_format", abort: false, version: "v4", ...y(X) });
}
function BY(Q, X) {
  return new Q({ type: "string", format: "uuid", check: "string_format", abort: false, version: "v6", ...y(X) });
}
function zY(Q, X) {
  return new Q({ type: "string", format: "uuid", check: "string_format", abort: false, version: "v7", ...y(X) });
}
function KY(Q, X) {
  return new Q({ type: "string", format: "url", check: "string_format", abort: false, ...y(X) });
}
function VY(Q, X) {
  return new Q({ type: "string", format: "emoji", check: "string_format", abort: false, ...y(X) });
}
function qY(Q, X) {
  return new Q({ type: "string", format: "nanoid", check: "string_format", abort: false, ...y(X) });
}
function UY(Q, X) {
  return new Q({ type: "string", format: "cuid", check: "string_format", abort: false, ...y(X) });
}
function LY(Q, X) {
  return new Q({ type: "string", format: "cuid2", check: "string_format", abort: false, ...y(X) });
}
function FY(Q, X) {
  return new Q({ type: "string", format: "ulid", check: "string_format", abort: false, ...y(X) });
}
function OY(Q, X) {
  return new Q({ type: "string", format: "xid", check: "string_format", abort: false, ...y(X) });
}
function NY(Q, X) {
  return new Q({ type: "string", format: "ksuid", check: "string_format", abort: false, ...y(X) });
}
function DY(Q, X) {
  return new Q({ type: "string", format: "ipv4", check: "string_format", abort: false, ...y(X) });
}
function MY(Q, X) {
  return new Q({ type: "string", format: "ipv6", check: "string_format", abort: false, ...y(X) });
}
function wY(Q, X) {
  return new Q({ type: "string", format: "cidrv4", check: "string_format", abort: false, ...y(X) });
}
function AY(Q, X) {
  return new Q({ type: "string", format: "cidrv6", check: "string_format", abort: false, ...y(X) });
}
function jY(Q, X) {
  return new Q({ type: "string", format: "base64", check: "string_format", abort: false, ...y(X) });
}
function RY(Q, X) {
  return new Q({ type: "string", format: "base64url", check: "string_format", abort: false, ...y(X) });
}
function IY(Q, X) {
  return new Q({ type: "string", format: "e164", check: "string_format", abort: false, ...y(X) });
}
function bY(Q, X) {
  return new Q({ type: "string", format: "jwt", check: "string_format", abort: false, ...y(X) });
}
function MW(Q, X) {
  return new Q({ type: "string", format: "datetime", check: "string_format", offset: false, local: false, precision: null, ...y(X) });
}
function wW(Q, X) {
  return new Q({ type: "string", format: "date", check: "string_format", ...y(X) });
}
function AW(Q, X) {
  return new Q({ type: "string", format: "time", check: "string_format", precision: null, ...y(X) });
}
function jW(Q, X) {
  return new Q({ type: "string", format: "duration", check: "string_format", ...y(X) });
}
function EY(Q, X) {
  return new Q({ type: "number", checks: [], ...y(X) });
}
function PY(Q, X) {
  return new Q({ type: "number", check: "number_format", abort: false, format: "safeint", ...y(X) });
}
function ZY(Q, X) {
  return new Q({ type: "boolean", ...y(X) });
}
function SY(Q, X) {
  return new Q({ type: "null", ...y(X) });
}
function CY(Q) {
  return new Q({ type: "unknown" });
}
function _Y(Q, X) {
  return new Q({ type: "never", ...y(X) });
}
function K8(Q, X) {
  return new UX({ check: "less_than", ...y(X), value: Q, inclusive: false });
}
function e9(Q, X) {
  return new UX({ check: "less_than", ...y(X), value: Q, inclusive: true });
}
function V8(Q, X) {
  return new LX({ check: "greater_than", ...y(X), value: Q, inclusive: false });
}
function Q4(Q, X) {
  return new LX({ check: "greater_than", ...y(X), value: Q, inclusive: true });
}
function q8(Q, X) {
  return new pJ({ check: "multiple_of", ...y(X), value: Q });
}
function U8(Q, X) {
  return new iJ({ check: "max_length", ...y(X), maximum: Q });
}
function H9(Q, X) {
  return new nJ({ check: "min_length", ...y(X), minimum: Q });
}
function L8(Q, X) {
  return new oJ({ check: "length_equals", ...y(X), length: Q });
}
function kY(Q, X) {
  return new rJ({ check: "string_format", format: "regex", ...y(X), pattern: Q });
}
function vY(Q) {
  return new tJ({ check: "string_format", format: "lowercase", ...y(Q) });
}
function TY(Q) {
  return new aJ({ check: "string_format", format: "uppercase", ...y(Q) });
}
function xY(Q, X) {
  return new sJ({ check: "string_format", format: "includes", ...y(X), includes: Q });
}
function yY(Q, X) {
  return new eJ({ check: "string_format", format: "starts_with", ...y(X), prefix: Q });
}
function gY(Q, X) {
  return new QW({ check: "string_format", format: "ends_with", ...y(X), suffix: Q });
}
function M6(Q) {
  return new XW({ check: "overwrite", tx: Q });
}
function hY(Q) {
  return M6((X) => X.normalize(Q));
}
function fY() {
  return M6((Q) => Q.trim());
}
function uY() {
  return M6((Q) => Q.toLowerCase());
}
function mY() {
  return M6((Q) => Q.toUpperCase());
}
function RW(Q, X, Y) {
  return new Q({ type: "array", element: X, ...y(Y) });
}
function lY(Q, X, Y) {
  let $ = y(Y);
  return $.abort ?? ($.abort = true), new Q({ type: "custom", check: "custom", fn: X, ...$ });
}
function cY(Q, X, Y) {
  return new Q({ type: "custom", check: "custom", fn: X, ...y(Y) });
}
var tF = D("ZodMiniType", (Q, X) => {
  if (!Q._zod)
    throw Error("Uninitialized schema in ZodMiniType.");
  e.init(Q, X), Q.def = X, Q.parse = (Y, $) => GX(Q, Y, $, { callee: Q.parse }), Q.safeParse = (Y, $) => N6(Q, Y, $), Q.parseAsync = async (Y, $) => BX(Q, Y, $, { callee: Q.parseAsync }), Q.safeParseAsync = async (Y, $) => D6(Q, Y, $), Q.check = (...Y) => {
    return Q.clone({ ...X, checks: [...X.checks ?? [], ...Y.map(($) => typeof $ === "function" ? { _zod: { check: $, def: { check: "custom" }, onattach: [] } } : $)] });
  }, Q.clone = (Y, $) => p0(Q, Y, $), Q.brand = () => Q, Q.register = (Y, $) => {
    return Y.add(Q, $), Q;
  };
});
var aF = D("ZodMiniObject", (Q, X) => {
  G8.init(Q, X), tF.init(Q, X), i.defineLazy(Q, "shape", () => X.shape);
});
var X4 = {};
_Q(X4, { time: () => rY, duration: () => tY, datetime: () => nY, date: () => oY, ZodISOTime: () => SW, ZodISODuration: () => CW, ZodISODateTime: () => PW, ZodISODate: () => ZW });
var PW = D("ZodISODateTime", (Q, X) => {
  UW.init(Q, X), B0.init(Q, X);
});
function nY(Q) {
  return MW(PW, Q);
}
var ZW = D("ZodISODate", (Q, X) => {
  LW.init(Q, X), B0.init(Q, X);
});
function oY(Q) {
  return wW(ZW, Q);
}
var SW = D("ZodISOTime", (Q, X) => {
  FW.init(Q, X), B0.init(Q, X);
});
function rY(Q) {
  return AW(SW, Q);
}
var CW = D("ZodISODuration", (Q, X) => {
  OW.init(Q, X), B0.init(Q, X);
});
function tY(Q) {
  return jW(CW, Q);
}
var _W = (Q, X) => {
  Y8.init(Q, X), Q.name = "ZodError", Object.defineProperties(Q, { format: { value: (Y) => JX(Q, Y) }, flatten: { value: (Y) => $X(Q, Y) }, addIssue: { value: (Y) => Q.issues.push(Y) }, addIssues: { value: (Y) => Q.issues.push(...Y) }, isEmpty: { get() {
    return Q.issues.length === 0;
  } } });
};
var X_ = D("ZodError", _W);
var Y4 = D("ZodError", _W, { Parent: Error });
var kW = WX(Y4);
var vW = HX(Y4);
var TW = zX(Y4);
var xW = KX(Y4);
var F0 = D("ZodType", (Q, X) => {
  return e.init(Q, X), Q.def = X, Object.defineProperty(Q, "_def", { value: X }), Q.check = (...Y) => {
    return Q.clone({ ...X, checks: [...X.checks ?? [], ...Y.map(($) => typeof $ === "function" ? { _zod: { check: $, def: { check: "custom" }, onattach: [] } } : $)] });
  }, Q.clone = (Y, $) => p0(Q, Y, $), Q.brand = () => Q, Q.register = (Y, $) => {
    return Y.add(Q, $), Q;
  }, Q.parse = (Y, $) => kW(Q, Y, $, { callee: Q.parse }), Q.safeParse = (Y, $) => TW(Q, Y, $), Q.parseAsync = async (Y, $) => vW(Q, Y, $, { callee: Q.parseAsync }), Q.safeParseAsync = async (Y, $) => xW(Q, Y, $), Q.spa = Q.safeParseAsync, Q.refine = (Y, $) => Q.check(oO(Y, $)), Q.superRefine = (Y) => Q.check(rO(Y)), Q.overwrite = (Y) => Q.check(M6(Y)), Q.optional = () => L0(Q), Q.nullable = () => hW(Q), Q.nullish = () => L0(hW(Q)), Q.nonoptional = (Y) => mO(Q, Y), Q.array = () => n(Q), Q.or = (Y) => G0([Q, Y]), Q.and = (Y) => M8(Q, Y), Q.transform = (Y) => sY(Q, cW(Y)), Q.default = (Y) => hO(Q, Y), Q.prefault = (Y) => uO(Q, Y), Q.catch = (Y) => cO(Q, Y), Q.pipe = (Y) => sY(Q, Y), Q.readonly = () => iO(Q), Q.describe = (Y) => {
    let $ = Q.clone();
    return p1.add($, { description: Y }), $;
  }, Object.defineProperty(Q, "description", { get() {
    return p1.get(Q)?.description;
  }, configurable: true }), Q.meta = (...Y) => {
    if (Y.length === 0)
      return p1.get(Q);
    let $ = Q.clone();
    return p1.add($, Y[0]), $;
  }, Q.isOptional = () => Q.safeParse(undefined).success, Q.isNullable = () => Q.safeParse(null).success, Q;
});
var fW = D("_ZodString", (Q, X) => {
  s9.init(Q, X), F0.init(Q, X);
  let Y = Q._zod.bag;
  Q.format = Y.format ?? null, Q.minLength = Y.minimum ?? null, Q.maxLength = Y.maximum ?? null, Q.regex = (...$) => Q.check(kY(...$)), Q.includes = (...$) => Q.check(xY(...$)), Q.startsWith = (...$) => Q.check(yY(...$)), Q.endsWith = (...$) => Q.check(gY(...$)), Q.min = (...$) => Q.check(H9(...$)), Q.max = (...$) => Q.check(U8(...$)), Q.length = (...$) => Q.check(L8(...$)), Q.nonempty = (...$) => Q.check(H9(1, ...$)), Q.lowercase = ($) => Q.check(vY($)), Q.uppercase = ($) => Q.check(TY($)), Q.trim = () => Q.check(fY()), Q.normalize = (...$) => Q.check(hY(...$)), Q.toLowerCase = () => Q.check(uY()), Q.toUpperCase = () => Q.check(mY());
});
var GO = D("ZodString", (Q, X) => {
  s9.init(Q, X), fW.init(Q, X), Q.email = (Y) => Q.check(WY(HO, Y)), Q.url = (Y) => Q.check(KY(BO, Y)), Q.jwt = (Y) => Q.check(bY(RO, Y)), Q.emoji = (Y) => Q.check(VY(zO, Y)), Q.guid = (Y) => Q.check(z8(yW, Y)), Q.uuid = (Y) => Q.check(GY(D8, Y)), Q.uuidv4 = (Y) => Q.check(HY(D8, Y)), Q.uuidv6 = (Y) => Q.check(BY(D8, Y)), Q.uuidv7 = (Y) => Q.check(zY(D8, Y)), Q.nanoid = (Y) => Q.check(qY(KO, Y)), Q.guid = (Y) => Q.check(z8(yW, Y)), Q.cuid = (Y) => Q.check(UY(VO, Y)), Q.cuid2 = (Y) => Q.check(LY(qO, Y)), Q.ulid = (Y) => Q.check(FY(UO, Y)), Q.base64 = (Y) => Q.check(jY(wO, Y)), Q.base64url = (Y) => Q.check(RY(AO, Y)), Q.xid = (Y) => Q.check(OY(LO, Y)), Q.ksuid = (Y) => Q.check(NY(FO, Y)), Q.ipv4 = (Y) => Q.check(DY(OO, Y)), Q.ipv6 = (Y) => Q.check(MY(NO, Y)), Q.cidrv4 = (Y) => Q.check(wY(DO, Y)), Q.cidrv6 = (Y) => Q.check(AY(MO, Y)), Q.e164 = (Y) => Q.check(IY(jO, Y)), Q.datetime = (Y) => Q.check(nY(Y)), Q.date = (Y) => Q.check(oY(Y)), Q.time = (Y) => Q.check(rY(Y)), Q.duration = (Y) => Q.check(tY(Y));
});
function O(Q) {
  return JY(GO, Q);
}
var B0 = D("ZodStringFormat", (Q, X) => {
  W0.init(Q, X), fW.init(Q, X);
});
var HO = D("ZodEmail", (Q, X) => {
  MX.init(Q, X), B0.init(Q, X);
});
var yW = D("ZodGUID", (Q, X) => {
  NX.init(Q, X), B0.init(Q, X);
});
var D8 = D("ZodUUID", (Q, X) => {
  DX.init(Q, X), B0.init(Q, X);
});
var BO = D("ZodURL", (Q, X) => {
  wX.init(Q, X), B0.init(Q, X);
});
var zO = D("ZodEmoji", (Q, X) => {
  AX.init(Q, X), B0.init(Q, X);
});
var KO = D("ZodNanoID", (Q, X) => {
  jX.init(Q, X), B0.init(Q, X);
});
var VO = D("ZodCUID", (Q, X) => {
  RX.init(Q, X), B0.init(Q, X);
});
var qO = D("ZodCUID2", (Q, X) => {
  IX.init(Q, X), B0.init(Q, X);
});
var UO = D("ZodULID", (Q, X) => {
  bX.init(Q, X), B0.init(Q, X);
});
var LO = D("ZodXID", (Q, X) => {
  EX.init(Q, X), B0.init(Q, X);
});
var FO = D("ZodKSUID", (Q, X) => {
  PX.init(Q, X), B0.init(Q, X);
});
var OO = D("ZodIPv4", (Q, X) => {
  ZX.init(Q, X), B0.init(Q, X);
});
var NO = D("ZodIPv6", (Q, X) => {
  SX.init(Q, X), B0.init(Q, X);
});
var DO = D("ZodCIDRv4", (Q, X) => {
  CX.init(Q, X), B0.init(Q, X);
});
var MO = D("ZodCIDRv6", (Q, X) => {
  _X.init(Q, X), B0.init(Q, X);
});
var wO = D("ZodBase64", (Q, X) => {
  kX.init(Q, X), B0.init(Q, X);
});
var AO = D("ZodBase64URL", (Q, X) => {
  vX.init(Q, X), B0.init(Q, X);
});
var jO = D("ZodE164", (Q, X) => {
  TX.init(Q, X), B0.init(Q, X);
});
var RO = D("ZodJWT", (Q, X) => {
  xX.init(Q, X), B0.init(Q, X);
});
var uW = D("ZodNumber", (Q, X) => {
  W8.init(Q, X), F0.init(Q, X), Q.gt = ($, J) => Q.check(V8($, J)), Q.gte = ($, J) => Q.check(Q4($, J)), Q.min = ($, J) => Q.check(Q4($, J)), Q.lt = ($, J) => Q.check(K8($, J)), Q.lte = ($, J) => Q.check(e9($, J)), Q.max = ($, J) => Q.check(e9($, J)), Q.int = ($) => Q.check(gW($)), Q.safe = ($) => Q.check(gW($)), Q.positive = ($) => Q.check(V8(0, $)), Q.nonnegative = ($) => Q.check(Q4(0, $)), Q.negative = ($) => Q.check(K8(0, $)), Q.nonpositive = ($) => Q.check(e9(0, $)), Q.multipleOf = ($, J) => Q.check(q8($, J)), Q.step = ($, J) => Q.check(q8($, J)), Q.finite = () => Q;
  let Y = Q._zod.bag;
  Q.minValue = Math.max(Y.minimum ?? Number.NEGATIVE_INFINITY, Y.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, Q.maxValue = Math.min(Y.maximum ?? Number.POSITIVE_INFINITY, Y.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, Q.isInt = (Y.format ?? "").includes("int") || Number.isSafeInteger(Y.multipleOf ?? 0.5), Q.isFinite = true, Q.format = Y.format ?? null;
});
function s(Q) {
  return EY(uW, Q);
}
var IO = D("ZodNumberFormat", (Q, X) => {
  yX.init(Q, X), uW.init(Q, X);
});
function gW(Q) {
  return PY(IO, Q);
}
var bO = D("ZodBoolean", (Q, X) => {
  gX.init(Q, X), F0.init(Q, X);
});
function w0(Q) {
  return ZY(bO, Q);
}
var EO = D("ZodNull", (Q, X) => {
  hX.init(Q, X), F0.init(Q, X);
});
function eY(Q) {
  return SY(EO, Q);
}
var PO = D("ZodUnknown", (Q, X) => {
  fX.init(Q, X), F0.init(Q, X);
});
function z0() {
  return CY(PO);
}
var ZO = D("ZodNever", (Q, X) => {
  uX.init(Q, X), F0.init(Q, X);
});
function SO(Q) {
  return _Y(ZO, Q);
}
var CO = D("ZodArray", (Q, X) => {
  mX.init(Q, X), F0.init(Q, X), Q.element = X.element, Q.min = (Y, $) => Q.check(H9(Y, $)), Q.nonempty = (Y) => Q.check(H9(1, Y)), Q.max = (Y, $) => Q.check(U8(Y, $)), Q.length = (Y, $) => Q.check(L8(Y, $)), Q.unwrap = () => Q.element;
});
function n(Q, X) {
  return RW(CO, Q, X);
}
var mW = D("ZodObject", (Q, X) => {
  G8.init(Q, X), F0.init(Q, X), i.defineLazy(Q, "shape", () => X.shape), Q.keyof = () => y0(Object.keys(Q._zod.def.shape)), Q.catchall = (Y) => Q.clone({ ...Q._zod.def, catchall: Y }), Q.passthrough = () => Q.clone({ ...Q._zod.def, catchall: z0() }), Q.loose = () => Q.clone({ ...Q._zod.def, catchall: z0() }), Q.strict = () => Q.clone({ ...Q._zod.def, catchall: SO() }), Q.strip = () => Q.clone({ ...Q._zod.def, catchall: undefined }), Q.extend = (Y) => {
    return i.extend(Q, Y);
  }, Q.merge = (Y) => i.merge(Q, Y), Q.pick = (Y) => i.pick(Q, Y), Q.omit = (Y) => i.omit(Q, Y), Q.partial = (...Y) => i.partial(pW, Q, Y[0]), Q.required = (...Y) => i.required(dW, Q, Y[0]);
});
function P(Q, X) {
  let Y = { type: "object", get shape() {
    return i.assignProp(this, "shape", { ...Q }), this.shape;
  }, ...i.normalizeParams(X) };
  return new mW(Y);
}
function _0(Q, X) {
  return new mW({ type: "object", get shape() {
    return i.assignProp(this, "shape", { ...Q }), this.shape;
  }, catchall: z0(), ...i.normalizeParams(X) });
}
var lW = D("ZodUnion", (Q, X) => {
  H8.init(Q, X), F0.init(Q, X), Q.options = X.options;
});
function G0(Q, X) {
  return new lW({ type: "union", options: Q, ...i.normalizeParams(X) });
}
var _O = D("ZodDiscriminatedUnion", (Q, X) => {
  lW.init(Q, X), lX.init(Q, X);
});
function Q$(Q, X, Y) {
  return new _O({ type: "union", options: X, discriminator: Q, ...i.normalizeParams(Y) });
}
var kO = D("ZodIntersection", (Q, X) => {
  cX.init(Q, X), F0.init(Q, X);
});
function M8(Q, X) {
  return new kO({ type: "intersection", left: Q, right: X });
}
var vO = D("ZodRecord", (Q, X) => {
  pX.init(Q, X), F0.init(Q, X), Q.keyType = X.keyType, Q.valueType = X.valueType;
});
function K0(Q, X, Y) {
  return new vO({ type: "record", keyType: Q, valueType: X, ...i.normalizeParams(Y) });
}
var aY = D("ZodEnum", (Q, X) => {
  dX.init(Q, X), F0.init(Q, X), Q.enum = X.entries, Q.options = Object.values(X.entries);
  let Y = new Set(Object.keys(X.entries));
  Q.extract = ($, J) => {
    let W = {};
    for (let G of $)
      if (Y.has(G))
        W[G] = X.entries[G];
      else
        throw Error(`Key ${G} not found in enum`);
    return new aY({ ...X, checks: [], ...i.normalizeParams(J), entries: W });
  }, Q.exclude = ($, J) => {
    let W = { ...X.entries };
    for (let G of $)
      if (Y.has(G))
        delete W[G];
      else
        throw Error(`Key ${G} not found in enum`);
    return new aY({ ...X, checks: [], ...i.normalizeParams(J), entries: W });
  };
});
function y0(Q, X) {
  let Y = Array.isArray(Q) ? Object.fromEntries(Q.map(($) => [$, $])) : Q;
  return new aY({ type: "enum", entries: Y, ...i.normalizeParams(X) });
}
var TO = D("ZodLiteral", (Q, X) => {
  iX.init(Q, X), F0.init(Q, X), Q.values = new Set(X.values), Object.defineProperty(Q, "value", { get() {
    if (X.values.length > 1)
      throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return X.values[0];
  } });
});
function k(Q, X) {
  return new TO({ type: "literal", values: Array.isArray(Q) ? Q : [Q], ...i.normalizeParams(X) });
}
var xO = D("ZodTransform", (Q, X) => {
  nX.init(Q, X), F0.init(Q, X), Q._zod.parse = (Y, $) => {
    Y.addIssue = (W) => {
      if (typeof W === "string")
        Y.issues.push(i.issue(W, Y.value, X));
      else {
        let G = W;
        if (G.fatal)
          G.continue = false;
        G.code ?? (G.code = "custom"), G.input ?? (G.input = Y.value), G.inst ?? (G.inst = Q), G.continue ?? (G.continue = true), Y.issues.push(i.issue(G));
      }
    };
    let J = X.transform(Y.value, Y);
    if (J instanceof Promise)
      return J.then((W) => {
        return Y.value = W, Y;
      });
    return Y.value = J, Y;
  };
});
function cW(Q) {
  return new xO({ type: "transform", transform: Q });
}
var pW = D("ZodOptional", (Q, X) => {
  oX.init(Q, X), F0.init(Q, X), Q.unwrap = () => Q._zod.def.innerType;
});
function L0(Q) {
  return new pW({ type: "optional", innerType: Q });
}
var yO = D("ZodNullable", (Q, X) => {
  rX.init(Q, X), F0.init(Q, X), Q.unwrap = () => Q._zod.def.innerType;
});
function hW(Q) {
  return new yO({ type: "nullable", innerType: Q });
}
var gO = D("ZodDefault", (Q, X) => {
  tX.init(Q, X), F0.init(Q, X), Q.unwrap = () => Q._zod.def.innerType, Q.removeDefault = Q.unwrap;
});
function hO(Q, X) {
  return new gO({ type: "default", innerType: Q, get defaultValue() {
    return typeof X === "function" ? X() : X;
  } });
}
var fO = D("ZodPrefault", (Q, X) => {
  aX.init(Q, X), F0.init(Q, X), Q.unwrap = () => Q._zod.def.innerType;
});
function uO(Q, X) {
  return new fO({ type: "prefault", innerType: Q, get defaultValue() {
    return typeof X === "function" ? X() : X;
  } });
}
var dW = D("ZodNonOptional", (Q, X) => {
  sX.init(Q, X), F0.init(Q, X), Q.unwrap = () => Q._zod.def.innerType;
});
function mO(Q, X) {
  return new dW({ type: "nonoptional", innerType: Q, ...i.normalizeParams(X) });
}
var lO = D("ZodCatch", (Q, X) => {
  eX.init(Q, X), F0.init(Q, X), Q.unwrap = () => Q._zod.def.innerType, Q.removeCatch = Q.unwrap;
});
function cO(Q, X) {
  return new lO({ type: "catch", innerType: Q, catchValue: typeof X === "function" ? X : () => X });
}
var pO = D("ZodPipe", (Q, X) => {
  QY.init(Q, X), F0.init(Q, X), Q.in = X.in, Q.out = X.out;
});
function sY(Q, X) {
  return new pO({ type: "pipe", in: Q, out: X });
}
var dO = D("ZodReadonly", (Q, X) => {
  XY.init(Q, X), F0.init(Q, X);
});
function iO(Q) {
  return new dO({ type: "readonly", innerType: Q });
}
var iW = D("ZodCustom", (Q, X) => {
  YY.init(Q, X), F0.init(Q, X);
});
function nO(Q, X) {
  let Y = new j0({ check: "custom", ...i.normalizeParams(X) });
  return Y._zod.check = Q, Y;
}
function nW(Q, X) {
  return lY(iW, Q ?? (() => true), X);
}
function oO(Q, X = {}) {
  return cY(iW, Q, X);
}
function rO(Q, X) {
  let Y = nO(($) => {
    return $.addIssue = (J) => {
      if (typeof J === "string")
        $.issues.push(i.issue(J, $.value, Y._zod.def));
      else {
        let W = J;
        if (W.fatal)
          W.continue = false;
        W.code ?? (W.code = "custom"), W.input ?? (W.input = $.value), W.inst ?? (W.inst = Y), W.continue ?? (W.continue = !Y._zod.def.abort), $.issues.push(i.issue(W));
      }
    }, Q($.value, $);
  }, X);
  return Y;
}
function X$(Q, X) {
  return sY(cW(Q), X);
}
c0($Y());
var n1 = "io.modelcontextprotocol/related-task";
var A8 = "2.0";
var R0 = nW((Q) => Q !== null && (typeof Q === "object" || typeof Q === "function"));
var rW = G0([O(), s().int()]);
var tW = O();
var F_ = _0({ ttl: G0([s(), eY()]).optional(), pollInterval: s().optional() });
var tO = P({ ttl: s().optional() });
var aO = P({ taskId: O() });
var $$ = _0({ progressToken: rW.optional(), [n1]: aO.optional() });
var d0 = P({ _meta: $$.optional() });
var $4 = d0.extend({ task: tO.optional() });
var I0 = P({ method: O(), params: d0.loose().optional() });
var o0 = P({ _meta: $$.optional() });
var r0 = P({ method: O(), params: o0.loose().optional() });
var b0 = _0({ _meta: $$.optional() });
var j8 = G0([O(), s().int()]);
var sW = P({ jsonrpc: k(A8), id: j8, ...I0.shape }).strict();
var eW = P({ jsonrpc: k(A8), ...r0.shape }).strict();
var W$ = P({ jsonrpc: k(A8), id: j8, result: b0 }).strict();
var T;
(function(Q) {
  Q[Q.ConnectionClosed = -32000] = "ConnectionClosed", Q[Q.RequestTimeout = -32001] = "RequestTimeout", Q[Q.ParseError = -32700] = "ParseError", Q[Q.InvalidRequest = -32600] = "InvalidRequest", Q[Q.MethodNotFound = -32601] = "MethodNotFound", Q[Q.InvalidParams = -32602] = "InvalidParams", Q[Q.InternalError = -32603] = "InternalError", Q[Q.UrlElicitationRequired = -32042] = "UrlElicitationRequired";
})(T || (T = {}));
var G$ = P({ jsonrpc: k(A8), id: j8.optional(), error: P({ code: s().int(), message: O(), data: z0().optional() }) }).strict();
var O_ = G0([sW, eW, W$, G$]);
var N_ = G0([W$, G$]);
var R8 = b0.strict();
var sO = o0.extend({ requestId: j8.optional(), reason: O().optional() });
var I8 = r0.extend({ method: k("notifications/cancelled"), params: sO });
var eO = P({ src: O(), mimeType: O().optional(), sizes: n(O()).optional(), theme: y0(["light", "dark"]).optional() });
var W4 = P({ icons: n(eO).optional() });
var z9 = P({ name: O(), title: O().optional() });
var YG = z9.extend({ ...z9.shape, ...W4.shape, version: O(), websiteUrl: O().optional(), description: O().optional() });
var QN = M8(P({ applyDefaults: w0().optional() }), K0(O(), z0()));
var XN = X$((Q) => {
  if (Q && typeof Q === "object" && !Array.isArray(Q)) {
    if (Object.keys(Q).length === 0)
      return { form: {} };
  }
  return Q;
}, M8(P({ form: QN.optional(), url: R0.optional() }), K0(O(), z0()).optional()));
var YN = _0({ list: R0.optional(), cancel: R0.optional(), requests: _0({ sampling: _0({ createMessage: R0.optional() }).optional(), elicitation: _0({ create: R0.optional() }).optional() }).optional() });
var $N = _0({ list: R0.optional(), cancel: R0.optional(), requests: _0({ tools: _0({ call: R0.optional() }).optional() }).optional() });
var JN = P({ experimental: K0(O(), R0).optional(), sampling: P({ context: R0.optional(), tools: R0.optional() }).optional(), elicitation: XN.optional(), roots: P({ listChanged: w0().optional() }).optional(), tasks: YN.optional() });
var WN = d0.extend({ protocolVersion: O(), capabilities: JN, clientInfo: YG });
var H$ = I0.extend({ method: k("initialize"), params: WN });
var GN = P({ experimental: K0(O(), R0).optional(), logging: R0.optional(), completions: R0.optional(), prompts: P({ listChanged: w0().optional() }).optional(), resources: P({ subscribe: w0().optional(), listChanged: w0().optional() }).optional(), tools: P({ listChanged: w0().optional() }).optional(), tasks: $N.optional() });
var HN = b0.extend({ protocolVersion: O(), capabilities: GN, serverInfo: YG, instructions: O().optional() });
var B$ = r0.extend({ method: k("notifications/initialized"), params: o0.optional() });
var b8 = I0.extend({ method: k("ping"), params: d0.optional() });
var BN = P({ progress: s(), total: L0(s()), message: L0(O()) });
var zN = P({ ...o0.shape, ...BN.shape, progressToken: rW });
var E8 = r0.extend({ method: k("notifications/progress"), params: zN });
var KN = d0.extend({ cursor: tW.optional() });
var G4 = I0.extend({ params: KN.optional() });
var H4 = b0.extend({ nextCursor: tW.optional() });
var VN = y0(["working", "input_required", "completed", "failed", "cancelled"]);
var B4 = P({ taskId: O(), status: VN, ttl: G0([s(), eY()]), createdAt: O(), lastUpdatedAt: O(), pollInterval: L0(s()), statusMessage: L0(O()) });
var K9 = b0.extend({ task: B4 });
var qN = o0.merge(B4);
var z4 = r0.extend({ method: k("notifications/tasks/status"), params: qN });
var P8 = I0.extend({ method: k("tasks/get"), params: d0.extend({ taskId: O() }) });
var Z8 = b0.merge(B4);
var S8 = I0.extend({ method: k("tasks/result"), params: d0.extend({ taskId: O() }) });
var D_ = b0.loose();
var C8 = G4.extend({ method: k("tasks/list") });
var _8 = H4.extend({ tasks: n(B4) });
var k8 = I0.extend({ method: k("tasks/cancel"), params: d0.extend({ taskId: O() }) });
var $G = b0.merge(B4);
var JG = P({ uri: O(), mimeType: L0(O()), _meta: K0(O(), z0()).optional() });
var WG = JG.extend({ text: O() });
var z$ = O().refine((Q) => {
  try {
    return atob(Q), true;
  } catch {
    return false;
  }
}, { message: "Invalid Base64 string" });
var GG = JG.extend({ blob: z$ });
var K4 = y0(["user", "assistant"]);
var V9 = P({ audience: n(K4).optional(), priority: s().min(0).max(1).optional(), lastModified: X4.datetime({ offset: true }).optional() });
var HG = P({ ...z9.shape, ...W4.shape, uri: O(), description: L0(O()), mimeType: L0(O()), annotations: V9.optional(), _meta: L0(_0({})) });
var UN = P({ ...z9.shape, ...W4.shape, uriTemplate: O(), description: L0(O()), mimeType: L0(O()), annotations: V9.optional(), _meta: L0(_0({})) });
var v8 = G4.extend({ method: k("resources/list") });
var LN = H4.extend({ resources: n(HG) });
var T8 = G4.extend({ method: k("resources/templates/list") });
var FN = H4.extend({ resourceTemplates: n(UN) });
var K$ = d0.extend({ uri: O() });
var ON = K$;
var x8 = I0.extend({ method: k("resources/read"), params: ON });
var NN = b0.extend({ contents: n(G0([WG, GG])) });
var DN = r0.extend({ method: k("notifications/resources/list_changed"), params: o0.optional() });
var MN = K$;
var wN = I0.extend({ method: k("resources/subscribe"), params: MN });
var AN = K$;
var jN = I0.extend({ method: k("resources/unsubscribe"), params: AN });
var RN = o0.extend({ uri: O() });
var IN = r0.extend({ method: k("notifications/resources/updated"), params: RN });
var bN = P({ name: O(), description: L0(O()), required: L0(w0()) });
var EN = P({ ...z9.shape, ...W4.shape, description: L0(O()), arguments: L0(n(bN)), _meta: L0(_0({})) });
var y8 = G4.extend({ method: k("prompts/list") });
var PN = H4.extend({ prompts: n(EN) });
var ZN = d0.extend({ name: O(), arguments: K0(O(), O()).optional() });
var g8 = I0.extend({ method: k("prompts/get"), params: ZN });
var V$ = P({ type: k("text"), text: O(), annotations: V9.optional(), _meta: K0(O(), z0()).optional() });
var q$ = P({ type: k("image"), data: z$, mimeType: O(), annotations: V9.optional(), _meta: K0(O(), z0()).optional() });
var U$ = P({ type: k("audio"), data: z$, mimeType: O(), annotations: V9.optional(), _meta: K0(O(), z0()).optional() });
var SN = P({ type: k("tool_use"), name: O(), id: O(), input: K0(O(), z0()), _meta: K0(O(), z0()).optional() });
var CN = P({ type: k("resource"), resource: G0([WG, GG]), annotations: V9.optional(), _meta: K0(O(), z0()).optional() });
var _N = HG.extend({ type: k("resource_link") });
var L$ = G0([V$, q$, U$, _N, CN]);
var kN = P({ role: K4, content: L$ });
var vN = b0.extend({ description: O().optional(), messages: n(kN) });
var TN = r0.extend({ method: k("notifications/prompts/list_changed"), params: o0.optional() });
var xN = P({ title: O().optional(), readOnlyHint: w0().optional(), destructiveHint: w0().optional(), idempotentHint: w0().optional(), openWorldHint: w0().optional() });
var yN = P({ taskSupport: y0(["required", "optional", "forbidden"]).optional() });
var BG = P({ ...z9.shape, ...W4.shape, description: O().optional(), inputSchema: P({ type: k("object"), properties: K0(O(), R0).optional(), required: n(O()).optional() }).catchall(z0()), outputSchema: P({ type: k("object"), properties: K0(O(), R0).optional(), required: n(O()).optional() }).catchall(z0()).optional(), annotations: xN.optional(), execution: yN.optional(), _meta: K0(O(), z0()).optional() });
var h8 = G4.extend({ method: k("tools/list") });
var gN = H4.extend({ tools: n(BG) });
var f8 = b0.extend({ content: n(L$).default([]), structuredContent: K0(O(), z0()).optional(), isError: w0().optional() });
var M_ = f8.or(b0.extend({ toolResult: z0() }));
var hN = $4.extend({ name: O(), arguments: K0(O(), z0()).optional() });
var q9 = I0.extend({ method: k("tools/call"), params: hN });
var fN = r0.extend({ method: k("notifications/tools/list_changed"), params: o0.optional() });
var w_ = P({ autoRefresh: w0().default(true), debounceMs: s().int().nonnegative().default(300) });
var V4 = y0(["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"]);
var uN = d0.extend({ level: V4 });
var F$ = I0.extend({ method: k("logging/setLevel"), params: uN });
var mN = o0.extend({ level: V4, logger: O().optional(), data: z0() });
var lN = r0.extend({ method: k("notifications/message"), params: mN });
var cN = P({ name: O().optional() });
var pN = P({ hints: n(cN).optional(), costPriority: s().min(0).max(1).optional(), speedPriority: s().min(0).max(1).optional(), intelligencePriority: s().min(0).max(1).optional() });
var dN = P({ mode: y0(["auto", "required", "none"]).optional() });
var iN = P({ type: k("tool_result"), toolUseId: O().describe("The unique identifier for the corresponding tool call."), content: n(L$).default([]), structuredContent: P({}).loose().optional(), isError: w0().optional(), _meta: K0(O(), z0()).optional() });
var nN = Q$("type", [V$, q$, U$]);
var w8 = Q$("type", [V$, q$, U$, SN, iN]);
var oN = P({ role: K4, content: G0([w8, n(w8)]), _meta: K0(O(), z0()).optional() });
var rN = $4.extend({ messages: n(oN), modelPreferences: pN.optional(), systemPrompt: O().optional(), includeContext: y0(["none", "thisServer", "allServers"]).optional(), temperature: s().optional(), maxTokens: s().int(), stopSequences: n(O()).optional(), metadata: R0.optional(), tools: n(BG).optional(), toolChoice: dN.optional() });
var tN = I0.extend({ method: k("sampling/createMessage"), params: rN });
var q4 = b0.extend({ model: O(), stopReason: L0(y0(["endTurn", "stopSequence", "maxTokens"]).or(O())), role: K4, content: nN });
var O$ = b0.extend({ model: O(), stopReason: L0(y0(["endTurn", "stopSequence", "maxTokens", "toolUse"]).or(O())), role: K4, content: G0([w8, n(w8)]) });
var aN = P({ type: k("boolean"), title: O().optional(), description: O().optional(), default: w0().optional() });
var sN = P({ type: k("string"), title: O().optional(), description: O().optional(), minLength: s().optional(), maxLength: s().optional(), format: y0(["email", "uri", "date", "date-time"]).optional(), default: O().optional() });
var eN = P({ type: y0(["number", "integer"]), title: O().optional(), description: O().optional(), minimum: s().optional(), maximum: s().optional(), default: s().optional() });
var QD = P({ type: k("string"), title: O().optional(), description: O().optional(), enum: n(O()), default: O().optional() });
var XD = P({ type: k("string"), title: O().optional(), description: O().optional(), oneOf: n(P({ const: O(), title: O() })), default: O().optional() });
var YD = P({ type: k("string"), title: O().optional(), description: O().optional(), enum: n(O()), enumNames: n(O()).optional(), default: O().optional() });
var $D = G0([QD, XD]);
var JD = P({ type: k("array"), title: O().optional(), description: O().optional(), minItems: s().optional(), maxItems: s().optional(), items: P({ type: k("string"), enum: n(O()) }), default: n(O()).optional() });
var WD = P({ type: k("array"), title: O().optional(), description: O().optional(), minItems: s().optional(), maxItems: s().optional(), items: P({ anyOf: n(P({ const: O(), title: O() })) }), default: n(O()).optional() });
var GD = G0([JD, WD]);
var HD = G0([YD, $D, GD]);
var BD = G0([HD, aN, sN, eN]);
var zD = $4.extend({ mode: k("form").optional(), message: O(), requestedSchema: P({ type: k("object"), properties: K0(O(), BD), required: n(O()).optional() }) });
var KD = $4.extend({ mode: k("url"), message: O(), elicitationId: O(), url: O().url() });
var VD = G0([zD, KD]);
var qD = I0.extend({ method: k("elicitation/create"), params: VD });
var UD = o0.extend({ elicitationId: O() });
var LD = r0.extend({ method: k("notifications/elicitation/complete"), params: UD });
var U9 = b0.extend({ action: y0(["accept", "decline", "cancel"]), content: X$((Q) => Q === null ? undefined : Q, K0(O(), G0([O(), s(), w0(), n(O())])).optional()) });
var FD = P({ type: k("ref/resource"), uri: O() });
var OD = P({ type: k("ref/prompt"), name: O() });
var ND = d0.extend({ ref: G0([OD, FD]), argument: P({ name: O(), value: O() }), context: P({ arguments: K0(O(), O()).optional() }).optional() });
var u8 = I0.extend({ method: k("completion/complete"), params: ND });
var DD = b0.extend({ completion: _0({ values: n(O()).max(100), total: L0(s().int()), hasMore: L0(w0()) }) });
var MD = P({ uri: O().startsWith("file://"), name: O().optional(), _meta: K0(O(), z0()).optional() });
var wD = I0.extend({ method: k("roots/list"), params: d0.optional() });
var N$ = b0.extend({ roots: n(MD) });
var AD = r0.extend({ method: k("notifications/roots/list_changed"), params: o0.optional() });
var A_ = G0([b8, H$, u8, F$, g8, y8, v8, T8, x8, wN, jN, q9, h8, P8, S8, C8, k8]);
var j_ = G0([I8, E8, B$, AD, z4]);
var R_ = G0([R8, q4, O$, U9, N$, Z8, _8, K9]);
var I_ = G0([b8, tN, qD, wD, P8, S8, C8, k8]);
var b_ = G0([I8, E8, lN, IN, DN, fN, TN, z4, LD]);
var E_ = G0([R8, HN, DD, vN, PN, LN, FN, NN, f8, gN, Z8, _8, K9]);
var UG = Symbol("Let zodToJsonSchema decide on which parser to use");
var ID = new Set("ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz0123456789");
var ZK = c7(M7(), 1);
var SK = c7(PK(), 1);
var vK = Symbol.for("mcp.completable");
var kK;
(function(Q) {
  Q.Completable = "McpCompletable";
})(kK || (kK = {}));
function hK(Q) {
  let X;
  return () => X ??= Q();
}
var ob = hK(() => m1.object({ session_id: m1.string(), ws_url: m1.string(), work_dir: m1.string().optional(), session_key: m1.string().optional() }));
function zg({ prompt: Q, options: X }) {
  let { systemPrompt: Y, settings: $, settingSources: J, sandbox: W, ...G } = X ?? {}, H, B;
  if (Y === undefined)
    H = "";
  else if (typeof Y === "string")
    H = Y;
  else if (Y.type === "preset")
    B = Y.append;
  let z = G.pathToClaudeCodeExecutable;
  if (!z) {
    let C6 = ab(import.meta.url), _6 = lK(C6, "..");
    z = lK(_6, "cli.js");
  }
  process.env.CLAUDE_AGENT_SDK_VERSION = "0.2.71";
  let { abortController: K = k6(), additionalDirectories: q = [], agent: U, agents: V, allowedTools: L = [], betas: F, canUseTool: M, continue: N, cwd: j, debug: R, debugFile: C, disallowedTools: Z = [], tools: X0, env: O0, executable: S0 = v6() ? "bun" : "node", executableArgs: $6 = [], extraArgs: V1 = {}, fallbackModel: J6, enableFileCheckpointing: _1, toolConfig: W6, forkSession: h, hooks: b9, includePartialMessages: ZQ, onElicitation: E9, persistSession: P9, thinking: G6, effort: h4, maxThinkingTokens: Z6, maxTurns: C0, maxBudgetUsd: k1, mcpServers: S6, model: cK, outputFormat: g7, permissionMode: pK = "default", allowDangerouslySkipPermissions: dK = false, permissionPromptToolName: iK, plugins: nK, workload: h7, resume: oK, resumeSessionAt: rK, sessionId: tK, stderr: aK, strictMcpConfig: sK } = G, f7 = g7?.type === "json_schema" ? g7.schema : undefined, H6 = O0;
  if (!H6)
    H6 = { ...process.env };
  if (!H6.CLAUDE_CODE_ENTRYPOINT)
    H6.CLAUDE_CODE_ENTRYPOINT = "sdk-ts";
  if (_1)
    H6.CLAUDE_CODE_ENABLE_SDK_FILE_CHECKPOINTING = "true";
  if (W6?.askUserQuestion?.previewFormat)
    H6.CLAUDE_CODE_QUESTION_PREVIEW_FORMAT = W6.askUserQuestion.previewFormat;
  if (!z)
    throw Error("pathToClaudeCodeExecutable is required");
  let SQ = {}, u7 = new Map;
  if (S6)
    for (let [C6, _6] of Object.entries(S6))
      if (_6.type === "sdk" && "instance" in _6)
        u7.set(C6, _6.instance), SQ[C6] = { type: "sdk", name: C6 };
      else
        SQ[C6] = _6;
  let eK = typeof Q === "string", Z9;
  if (G6)
    switch (G6.type) {
      case "adaptive":
        Z9 = { type: "adaptive" };
        break;
      case "enabled":
        Z9 = { type: "enabled", budgetTokens: G6.budgetTokens };
        break;
      case "disabled":
        Z9 = { type: "disabled" };
        break;
    }
  else if (Z6 !== undefined)
    Z9 = Z6 === 0 ? { type: "disabled" } : { type: "enabled", budgetTokens: Z6 };
  let m7 = new _9({ abortController: K, additionalDirectories: q, agent: U, betas: F, cwd: j, debug: R, debugFile: C, executable: S0, executableArgs: $6, extraArgs: h7 ? { ...V1, workload: h7 } : V1, pathToClaudeCodeExecutable: z, env: H6, forkSession: h, stderr: aK, thinkingConfig: Z9, effort: h4, maxTurns: C0, maxBudgetUsd: k1, model: cK, fallbackModel: J6, jsonSchema: f7, permissionMode: pK, allowDangerouslySkipPermissions: dK, permissionPromptToolName: iK, continueConversation: N, resume: oK, resumeSessionAt: rK, sessionId: tK, settings: typeof $ === "object" ? M0($) : $, settingSources: J ?? [], allowedTools: L, disallowedTools: Z, tools: X0, mcpServers: SQ, strictMcpConfig: sK, canUseTool: !!M, hooks: !!b9, includePartialMessages: ZQ, persistSession: P9, plugins: nK, sandbox: W, spawnClaudeCodeProcess: G.spawnClaudeCodeProcess }), QV = { systemPrompt: H, appendSystemPrompt: B, agents: V, promptSuggestions: G.promptSuggestions }, l7 = new v9(m7, eK, M, b9, K, u7, f7, QV, E9);
  if (typeof Q === "string")
    m7.write(M0({ type: "user", session_id: "", message: { role: "user", content: [{ type: "text", text: Q }] }, parent_tool_use_id: null }) + `
`);
  else
    l7.streamInput(Q);
  return l7;
}

// src/pending-approvals.ts
class PendingApprovals {
  pending = new Map;
  waitFor(taskId) {
    return new Promise((resolve) => {
      this.pending.set(taskId, resolve);
    });
  }
  resolve(taskId, approved) {
    const resolver = this.pending.get(taskId);
    if (resolver) {
      resolver(approved);
      this.pending.delete(taskId);
    }
  }
  rejectAll() {
    for (const [taskId, resolver] of this.pending.entries()) {
      resolver(false);
      this.pending.delete(taskId);
    }
  }
  get size() {
    return this.pending.size;
  }
}

// src/config.ts
import * as fs from "fs";
import * as path from "path";
import * as os from "os";
var CONFIG_DIR = path.join(os.homedir(), ".claude-code-in-slack");
var CONFIG_FILE = path.join(CONFIG_DIR, "config.env");
function parseEnvFile(content) {
  const result = {};
  for (const line of content.split(`
`)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#"))
      continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1)
      continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let value = trimmed.slice(eqIdx + 1).trim();
    if (value.startsWith('"') && value.endsWith('"') || value.startsWith("'") && value.endsWith("'")) {
      value = value.slice(1, -1);
    }
    result[key] = value;
  }
  return result;
}
function loadConfig() {
  if (!fs.existsSync(CONFIG_FILE)) {
    throw new Error(`Config file not found at ${CONFIG_FILE}. ` + "Run /claude-code-in-slack setup to create it.");
  }
  const content = fs.readFileSync(CONFIG_FILE, "utf-8");
  const parsed = parseEnvFile(content);
  const serverUrl = parsed["SERVER_URL"];
  const defaultWorkspace = parsed["DEFAULT_WORKSPACE"];
  const token = parsed["TOKEN"];
  const rawPermissionMode = parsed["PERMISSION_MODE"];
  if (!serverUrl) {
    throw new Error("SERVER_URL is missing from config file.");
  }
  if (!token) {
    throw new Error("TOKEN is missing from config file.");
  }
  const validModes = ["default", "acceptEdits", "bypassPermissions"];
  const permissionMode = validModes.includes(rawPermissionMode) ? rawPermissionMode : "bypassPermissions";
  return {
    serverUrl: serverUrl.replace(/\/$/, ""),
    defaultWorkspace: defaultWorkspace ? expandHome(defaultWorkspace) : path.join(os.homedir(), "work"),
    token,
    permissionMode
  };
}
function expandHome(p2) {
  if (p2.startsWith("~/") || p2 === "~") {
    return path.join(os.homedir(), p2.slice(1));
  }
  return p2;
}

// src/main.ts
var config = loadConfig();
var pendingApprovals = new PendingApprovals;
var RUNTIME_DIR = `${process.env.HOME}/.claude-code-in-slack/runtime`;
var STATUS_FILE = `${RUNTIME_DIR}/ws-status`;
function writeStatus(status) {
  try {
    mkdirSync3(RUNTIME_DIR, { recursive: true });
    writeFileSync2(STATUS_FILE, status);
  } catch {}
}
async function handleTask(ws, msg) {
  const { taskId, prompt, cwd, sessionId } = msg;
  const rawCwd = cwd != null ? expandHome(cwd) : null;
  const workingDir = rawCwd ?? config.defaultWorkspace;
  if (rawCwd !== null && !existsSync3(workingDir)) {
    const error = {
      type: "error",
      taskId,
      error: `Working directory does not exist: "${workingDir}"

This path was read from the Slack channel topic. Please update the channel topic to a valid absolute path on this machine.`
    };
    send(ws, error);
    return;
  }
  console.log(`[task:${taskId}] Starting \u2014 cwd=${workingDir} sessionId=${sessionId ?? "new"}`);
  const queryOptions = {
    cwd: workingDir,
    pathToClaudeCodeExecutable: "claude",
    permissionMode: config.permissionMode,
    ...config.permissionMode === "bypassPermissions" && {
      allowDangerouslySkipPermissions: true
    },
    settingSources: ["user", "project", "local"],
    canUseTool: async (toolName, input) => {
      const approvalRequest = {
        type: "pause_for_approval",
        taskId,
        toolName,
        input
      };
      send(ws, approvalRequest);
      console.log(`[task:${taskId}] Waiting for approval of tool: ${toolName}`);
      const approved = await pendingApprovals.waitFor(taskId);
      console.log(`[task:${taskId}] Tool ${toolName} approval result: ${approved}`);
      if (approved) {
        return { behavior: "allow", updatedInput: input };
      }
      return { behavior: "deny", message: "Denied by user in Slack" };
    }
  };
  if (sessionId) {
    queryOptions.resume = sessionId;
  }
  const claudeQuery = zg({
    prompt,
    options: queryOptions
  });
  try {
    for await (const event of claudeQuery) {
      if (event.type !== "stream_event") {
        const subtype = event.subtype ? `:${event.subtype}` : "";
        const extra = event.type === "assistant" ? ` blocks=${(event.message?.content ?? []).map((b2) => b2.type).join(",")}` : event.type === "result" ? ` duration=${event.duration_ms}ms cost=$${event.total_cost_usd?.toFixed(4)}` : event.type === "system" && event.subtype === "init" ? ` session=${event.session_id}` : "";
        console.log(`[task:${taskId}] SDK ${event.type}${subtype}${extra}`);
      }
      if (event.type === "system" && event.subtype === "init" && event.session_id) {
        const sessionInit = {
          type: "session_init",
          taskId,
          sessionId: event.session_id
        };
        send(ws, sessionInit);
      }
      const outbound = { type: "event", taskId, event };
      send(ws, outbound);
    }
    const done = { type: "done", taskId };
    send(ws, done);
    console.log(`[task:${taskId}] Done`);
  } catch (err) {
    const error = {
      type: "error",
      taskId,
      error: String(err)
    };
    send(ws, error);
    console.error(`[task:${taskId}] Error:`, err);
  }
}
function send(ws, msg) {
  if (ws.readyState === WebSocket2.OPEN) {
    ws.send(JSON.stringify(msg));
  } else {
    console.warn("WS not open, dropping message:", msg.type);
  }
}
async function connectAndRun() {
  const wsUrl = `${config.serverUrl.replace(/^http/, "ws")}/ws?token=${config.token}`;
  console.log(`Connecting to server at ${config.serverUrl} ...`);
  const ws = new WebSocket2(wsUrl);
  let heartbeatInterval = null;
  ws.on("open", () => {
    console.log("Connected to server");
    writeStatus("connected");
    heartbeatInterval = setInterval(() => {
      if (ws.readyState === WebSocket2.OPEN) {
        ws.send(JSON.stringify({ type: "ping" }));
      }
    }, 30000);
  });
  ws.on("message", (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch (err) {
      console.error("Failed to parse incoming message:", err);
      return;
    }
    if (msg.type === "approval_result") {
      pendingApprovals.resolve(msg.taskId, msg.approved);
      return;
    }
    if (msg.type === "task") {
      handleTask(ws, msg).catch((err) => {
        console.error("Unhandled error in handleTask:", err);
      });
      return;
    }
    console.warn("Unknown message type:", msg.type);
  });
  ws.on("close", (code, reason) => {
    console.log(`Disconnected (code=${code} reason=${reason.toString()}). Reconnecting in 5s...`);
    writeStatus("disconnected");
    if (heartbeatInterval) {
      clearInterval(heartbeatInterval);
      heartbeatInterval = null;
    }
    pendingApprovals.rejectAll();
    setTimeout(connectAndRun, 5000);
  });
  ws.on("error", (err) => {
    console.error("WebSocket error:", err.message);
  });
}
connectAndRun().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
export {
  pendingApprovals,
  handleTask
};
