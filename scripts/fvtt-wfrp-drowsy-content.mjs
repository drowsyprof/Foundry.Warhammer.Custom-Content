//#region node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), ee = (e) => x(e).slice(8, -1), S = (e) => x(e) === "[object Object]", C = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, te = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ne = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, re = /-\w/g, w = ne((e) => e.replace(re, (e) => e.slice(1).toUpperCase())), ie = /\B([A-Z])/g, T = ne((e) => e.replace(ie, "-$1").toLowerCase()), ae = ne((e) => e.charAt(0).toUpperCase() + e.slice(1)), oe = ne((e) => e ? `on${ae(e)}` : ""), E = (e, t) => !Object.is(e, t), se = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, D = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ce = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, le, ue = () => le ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function de(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? he(r) : de(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	} else if (g(e) || v(e)) return e;
}
var fe = /;(?![^(]*\))/g, pe = /:([^]+)/, me = /\/\*[^]*?\*\//g;
function he(e) {
	let t = {};
	return e.replace(me, "").split(fe).forEach((e) => {
		if (e) {
			let n = e.split(pe);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function O(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = O(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var ge = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", _e = /* @__PURE__ */ e(ge);
ge + "";
function ve(e) {
	return !!e || e === "";
}
function ye(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = be(e[r], t[r]);
	return n;
}
function be(e, t) {
	if (e === t) return !0;
	let n = m(e), r = m(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = _(e), r = _(t), n || r) return e === t;
	if (n = d(e), r = d(t), n || r) return n && r ? ye(e, t) : !1;
	if (n = v(e), r = v(t), n || r) {
		if (!n || !r || Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !be(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
function xe(e, t) {
	return e.findIndex((e) => be(e, t));
}
var Se = (e) => !!(e && e.__v_isRef === !0), k = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? Se(e) ? k(e.value) : JSON.stringify(e, Ce, 2) : String(e), Ce = (e, t) => Se(t) ? Ce(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[we(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => we(e)) } : _(t) ? we(t) : v(t) && !d(t) && !S(t) ? String(t) : t, we = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, A, Te = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && A && (A.active ? (this.parent = A, this.index = (A.scopes ||= []).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) for (e = 0, t = this.scopes.length; e < t; e++) this.scopes[e].pause();
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) for (e = 0, t = this.scopes.length; e < t; e++) this.scopes[e].resume();
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = A;
			try {
				return A = this, e();
			} finally {
				A = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = A, A = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (A === this) A = this.prevScope;
			else {
				let e = A;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function Ee(e) {
	return new Te(e);
}
function De() {
	return A;
}
function Oe(e, t = !1) {
	A && A.cleanups.push(e);
}
var j, ke = /* @__PURE__ */ new WeakSet(), Ae = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, A && (A.active ? A.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, ke.has(this) && (ke.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Pe(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, qe(this), Le(this);
		let e = j, t = Ue;
		j = this, Ue = !0;
		try {
			return this.fn();
		} finally {
			Re(this), j = e, Ue = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ve(e);
			this.deps = this.depsTail = void 0, qe(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? ke.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		ze(this) && this.run();
	}
	get dirty() {
		return ze(this);
	}
}, je = 0, Me, Ne;
function Pe(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = Ne, Ne = e;
		return;
	}
	e.next = Me, Me = e;
}
function Fe() {
	je++;
}
function Ie() {
	if (--je > 0) return;
	if (Ne) {
		let e = Ne;
		for (Ne = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Me;) {
		let t = Me;
		for (Me = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Le(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Re(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ve(r), He(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function ze(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Be(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Be(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Je) || (e.globalVersion = Je, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ze(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = j, r = Ue;
	j = e, Ue = !0;
	try {
		Le(e);
		let n = e.fn(e._value);
		(t.version === 0 || E(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		j = n, Ue = r, Re(e), e.flags &= -3;
	}
}
function Ve(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ve(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function He(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Ue = !0, We = [];
function Ge() {
	We.push(Ue), Ue = !1;
}
function Ke() {
	let e = We.pop();
	Ue = e === void 0 ? !0 : e;
}
function qe(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = j;
		j = void 0;
		try {
			t();
		} finally {
			j = e;
		}
	}
}
var Je = 0, Ye = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Xe = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!j || !Ue || j === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== j) t = this.activeLink = new Ye(j, this), j.deps ? (t.prevDep = j.depsTail, j.depsTail.nextDep = t, j.depsTail = t) : j.deps = j.depsTail = t, Ze(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = j.depsTail, t.nextDep = void 0, j.depsTail.nextDep = t, j.depsTail = t, j.deps === t && (j.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Je++, this.notify(e);
	}
	notify(e) {
		Fe();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Ie();
		}
	}
};
function Ze(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Ze(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Qe = /* @__PURE__ */ new WeakMap(), $e = /* @__PURE__ */ Symbol(""), et = /* @__PURE__ */ Symbol(""), tt = /* @__PURE__ */ Symbol("");
function M(e, t, n) {
	if (Ue && j) {
		let t = Qe.get(e);
		t || Qe.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Xe()), r.map = t, r.key = n), r.track();
	}
}
function nt(e, t, n, r, i, a) {
	let o = Qe.get(e);
	if (!o) {
		Je++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Fe(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && C(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === tt || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(tt)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get($e)), f(e) && s(o.get(et)));
				break;
			case "delete":
				i || (s(o.get($e)), f(e) && s(o.get(et)));
				break;
			case "set":
				f(e) && s(o.get($e));
				break;
		}
	}
	Ie();
}
function rt(e, t) {
	let n = Qe.get(e);
	return n && n.get(t);
}
function it(e) {
	let t = /* @__PURE__ */ P(e);
	return t === e ? t : (M(t, "iterate", tt), /* @__PURE__ */ N(e) ? t : t.map(Gt));
}
function at(e) {
	return M(e = /* @__PURE__ */ P(e), "iterate", tt), e;
}
function ot(e, t) {
	return /* @__PURE__ */ Ht(e) ? Kt(/* @__PURE__ */ Vt(e) ? Gt(t) : t) : Gt(t);
}
var st = {
	__proto__: null,
	[Symbol.iterator]() {
		return ct(this, Symbol.iterator, (e) => ot(this, e));
	},
	concat(...e) {
		return it(this).concat(...e.map((e) => d(e) ? it(e) : e));
	},
	entries() {
		return ct(this, "entries", (e) => (e[1] = ot(this, e[1]), e));
	},
	every(e, t) {
		return ut(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return ut(this, "filter", e, t, (e) => e.map((e) => ot(this, e)), arguments);
	},
	find(e, t) {
		return ut(this, "find", e, t, (e) => ot(this, e), arguments);
	},
	findIndex(e, t) {
		return ut(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return ut(this, "findLast", e, t, (e) => ot(this, e), arguments);
	},
	findLastIndex(e, t) {
		return ut(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return ut(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return ft(this, "includes", e);
	},
	indexOf(...e) {
		return ft(this, "indexOf", e);
	},
	join(e) {
		return it(this).join(e);
	},
	lastIndexOf(...e) {
		return ft(this, "lastIndexOf", e);
	},
	map(e, t) {
		return ut(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return pt(this, "pop");
	},
	push(...e) {
		return pt(this, "push", e);
	},
	reduce(e, ...t) {
		return dt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return dt(this, "reduceRight", e, t);
	},
	shift() {
		return pt(this, "shift");
	},
	some(e, t) {
		return ut(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return pt(this, "splice", e);
	},
	toReversed() {
		return it(this).toReversed();
	},
	toSorted(e) {
		return it(this).toSorted(e);
	},
	toSpliced(...e) {
		return it(this).toSpliced(...e);
	},
	unshift(...e) {
		return pt(this, "unshift", e);
	},
	values() {
		return ct(this, "values", (e) => ot(this, e));
	}
};
function ct(e, t, n) {
	let r = at(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ N(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var lt = Array.prototype;
function ut(e, t, n, r, i, a) {
	let o = at(e), s = o !== e && !/* @__PURE__ */ N(e), c = o[t];
	if (c !== lt[t]) {
		let t = c.apply(e, a);
		return s ? Gt(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, ot(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function dt(e, t, n, r) {
	let i = at(e), a = i !== e && !/* @__PURE__ */ N(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = ot(e, t)), n.call(this, t, ot(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? ot(e, c) : c;
}
function ft(e, t, n) {
	let r = /* @__PURE__ */ P(e);
	M(r, "iterate", tt);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Ut(n[0]) ? (n[0] = /* @__PURE__ */ P(n[0]), r[t](...n)) : i;
}
function pt(e, t, n = []) {
	Ge(), Fe();
	let r = (/* @__PURE__ */ P(e))[t].apply(e, n);
	return Ie(), Ke(), r;
}
var mt = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), ht = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function gt(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ P(this);
	return M(t, "has", e), t.hasOwnProperty(e);
}
var _t = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Ft : Pt : i ? Nt : Mt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = st[t])) return e;
			if (t === "hasOwnProperty") return gt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ F(e) ? e : n);
		if ((_(t) ? ht.has(t) : mt(t)) || (r || M(e, "get", t), i)) return o;
		if (/* @__PURE__ */ F(o)) {
			let e = a && C(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ zt(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ zt(o) : /* @__PURE__ */ Lt(o) : o;
	}
}, vt = class extends _t {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && C(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Ht(i);
			if (!/* @__PURE__ */ N(n) && !/* @__PURE__ */ Ht(n) && (i = /* @__PURE__ */ P(i), n = /* @__PURE__ */ P(n)), !a && /* @__PURE__ */ F(i) && !/* @__PURE__ */ F(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ F(e) ? e : r);
		return e === /* @__PURE__ */ P(r) && (o ? E(n, i) && nt(e, "set", t, n, i) : nt(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && nt(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!_(t) || !ht.has(t)) && M(e, "has", t), n;
	}
	ownKeys(e) {
		return M(e, "iterate", d(e) ? "length" : $e), Reflect.ownKeys(e);
	}
}, yt = class extends _t {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, bt = /* @__PURE__ */ new vt(), xt = /* @__PURE__ */ new yt(), St = /* @__PURE__ */ new vt(!0), Ct = (e) => e, wt = (e) => Reflect.getPrototypeOf(e);
function Tt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ P(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? Ct : t ? Kt : Gt;
		return !t && M(a, "iterate", l ? et : $e), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function Et(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Dt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ P(r), a = /* @__PURE__ */ P(n);
			e || (E(n, a) && M(i, "get", n), M(i, "get", a));
			let { has: o } = wt(i), s = t ? Ct : e ? Kt : Gt;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && M(/* @__PURE__ */ P(t), "iterate", $e), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ P(n), i = /* @__PURE__ */ P(t);
			return e || (E(t, i) && M(r, "has", t), M(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ P(a), s = t ? Ct : e ? Kt : Gt;
			return !e && M(o, "iterate", $e), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: Et("add"),
		set: Et("set"),
		delete: Et("delete"),
		clear: Et("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ P(this), r = wt(n), i = /* @__PURE__ */ P(e), a = !t && !/* @__PURE__ */ N(e) && !/* @__PURE__ */ Ht(e) ? i : e;
			return r.has.call(n, a) || E(e, a) && r.has.call(n, e) || E(i, a) && r.has.call(n, i) || (n.add(a), nt(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ N(n) && !/* @__PURE__ */ Ht(n) && (n = /* @__PURE__ */ P(n));
			let r = /* @__PURE__ */ P(this), { has: i, get: a } = wt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ P(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? E(n, s) && nt(r, "set", e, n, s) : nt(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ P(this), { has: n, get: r } = wt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ P(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && nt(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ P(this), t = e.size !== 0, n = e.clear();
			return t && nt(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Tt(r, e, t);
	}), n;
}
function Ot(e, t) {
	let n = Dt(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(u(n, r) && r in t ? n : t, r, i);
}
var kt = { get: /* @__PURE__ */ Ot(!1, !1) }, At = { get: /* @__PURE__ */ Ot(!1, !0) }, jt = { get: /* @__PURE__ */ Ot(!0, !1) }, Mt = /* @__PURE__ */ new WeakMap(), Nt = /* @__PURE__ */ new WeakMap(), Pt = /* @__PURE__ */ new WeakMap(), Ft = /* @__PURE__ */ new WeakMap();
function It(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Lt(e) {
	return /* @__PURE__ */ Ht(e) ? e : Bt(e, !1, bt, kt, Mt);
}
// @__NO_SIDE_EFFECTS__
function Rt(e) {
	return Bt(e, !1, St, At, Nt);
}
// @__NO_SIDE_EFFECTS__
function zt(e) {
	return Bt(e, !0, xt, jt, Pt);
}
function Bt(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = It(ee(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Vt(e) {
	return /* @__PURE__ */ Ht(e) ? /* @__PURE__ */ Vt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function N(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Ut(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function P(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ P(t) : e;
}
function Wt(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && D(e, "__v_skip", !0), e;
}
var Gt = (e) => v(e) ? /* @__PURE__ */ Lt(e) : e, Kt = (e) => v(e) ? /* @__PURE__ */ zt(e) : e;
// @__NO_SIDE_EFFECTS__
function F(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function qt(e) {
	return Jt(e, !1);
}
function Jt(e, t) {
	return /* @__PURE__ */ F(e) ? e : new Yt(e, t);
}
var Yt = class {
	constructor(e, t) {
		this.dep = new Xe(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ P(e), this._value = t ? e : Gt(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ N(e) || /* @__PURE__ */ Ht(e);
		e = n ? e : /* @__PURE__ */ P(e), E(e, t) && (this._rawValue = e, this._value = n ? e : Gt(e), this.dep.trigger());
	}
};
function I(e) {
	return /* @__PURE__ */ F(e) ? e.value : e;
}
var Xt = {
	get: (e, t, n) => t === "__v_raw" ? e : I(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ F(i) && !/* @__PURE__ */ F(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Zt(e) {
	return /* @__PURE__ */ Vt(e) ? e : new Proxy(e, Xt);
}
// @__NO_SIDE_EFFECTS__
function Qt(e) {
	let t = d(e) ? Array(e.length) : {};
	for (let n in e) t[n] = en(e, n);
	return t;
}
var $t = class {
	constructor(e, t, n) {
		this._object = e, this._defaultValue = n, this.__v_isRef = !0, this._value = void 0, this._key = _(t) ? t : String(t), this._raw = /* @__PURE__ */ P(e);
		let r = !0, i = e;
		if (!d(e) || _(this._key) || !C(this._key)) do
			r = !/* @__PURE__ */ Ut(i) || /* @__PURE__ */ N(i);
		while (r && (i = i.__v_raw));
		this._shallow = r;
	}
	get value() {
		let e = this._object[this._key];
		return this._shallow && (e = I(e)), this._value = e === void 0 ? this._defaultValue : e;
	}
	set value(e) {
		if (this._shallow && /* @__PURE__ */ F(this._raw[this._key])) {
			let t = this._object[this._key];
			if (/* @__PURE__ */ F(t)) {
				t.value = e;
				return;
			}
		}
		this._object[this._key] = e;
	}
	get dep() {
		return rt(this._raw, this._key);
	}
};
function en(e, t, n) {
	return new $t(e, t, n);
}
var tn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Xe(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Je - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && j !== this) return Pe(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Be(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function nn(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new tn(r, i, n);
}
var rn = {}, an = /* @__PURE__ */ new WeakMap(), on = void 0;
function sn(e, t = !1, n = on) {
	if (n) {
		let t = an.get(n);
		t || an.set(n, t = []), t.push(e);
	}
}
function cn(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ N(e) || o === !1 || o === 0 ? ln(e, 1) : ln(e), m, g, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ F(e) ? (g = () => e.value, y = /* @__PURE__ */ N(e)) : /* @__PURE__ */ Vt(e) ? (g = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Vt(e) || /* @__PURE__ */ N(e)), g = () => e.map((e) => {
		if (/* @__PURE__ */ F(e)) return e.value;
		if (/* @__PURE__ */ Vt(e)) return p(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : g = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			Ge();
			try {
				_();
			} finally {
				Ke();
			}
		}
		let t = on;
		on = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			on = t;
		}
	} : r, n && o) {
		let e = g, t = o === !0 ? Infinity : o;
		g = () => ln(e(), t);
	}
	let x = De(), ee = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			let n = e(...t);
			return ee(), n;
		};
	}
	let S = b ? Array(e.length).fill(rn) : rn, C = (e) => {
		if (!(!(m.flags & 1) || !m.dirty && !e)) if (n) {
			let t = m.run();
			if (e || o || y || (b ? t.some((e, t) => E(e, S[t])) : E(t, S))) {
				_ && _();
				let e = on;
				on = m;
				try {
					let e = [
						t,
						S === rn ? void 0 : b && S[0] === rn ? [] : S,
						v
					];
					S = t, f ? f(n, 3, e) : n(...e);
				} finally {
					on = e;
				}
			}
		} else m.run();
	};
	return u && u(C), m = new Ae(g), m.scheduler = l ? () => l(C, !1) : C, v = (e) => sn(e, !1, m), _ = m.onStop = () => {
		let e = an.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			an.delete(m);
		}
	}, n ? a ? C(!0) : S = m.run() : l ? l(C.bind(null, !0), !0) : m.run(), ee.pause = m.pause.bind(m), ee.resume = m.resume.bind(m), ee.stop = ee, ee;
}
function ln(e, t = Infinity, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ F(e)) ln(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) ln(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		ln(e, t, n);
	});
	else if (S(e)) {
		for (let r in e) ln(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && ln(e[r], t, n);
	}
	return e;
}
//#endregion
//#region node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function un(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		dn(e, t, n);
	}
}
function L(e, t, n, r) {
	if (h(e)) {
		let i = un(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			dn(e, t, n);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(L(e[a], t, n, r));
		return i;
	}
}
function dn(e, n, r, i = !0) {
	let a = n ? n.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, a = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, a) === !1) return;
			}
			t = t.parent;
		}
		if (o) {
			Ge(), un(o, null, 10, [
				e,
				i,
				a
			]), Ke();
			return;
		}
	}
	fn(e, r, a, i, s);
}
function fn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var R = [], pn = -1, mn = [], hn = null, gn = 0, _n = /* @__PURE__ */ Promise.resolve(), vn = null;
function yn(e) {
	let t = vn || _n;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function bn(e) {
	let t = pn + 1, n = R.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = R[r], a = En(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function xn(e) {
	if (!(e.flags & 1)) {
		let t = En(e), n = R[R.length - 1];
		!n || !(e.flags & 2) && t >= En(n) ? R.push(e) : R.splice(bn(t), 0, e), e.flags |= 1, Sn();
	}
}
function Sn() {
	vn ||= _n.then(Dn);
}
function Cn(e) {
	d(e) ? mn.push(...e) : hn && e.id === -1 ? hn.splice(gn + 1, 0, e) : e.flags & 1 || (mn.push(e), e.flags |= 1), Sn();
}
function wn(e, t, n = pn + 1) {
	for (; n < R.length; n++) {
		let t = R[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			R.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function Tn(e) {
	if (mn.length) {
		let e = [...new Set(mn)].sort((e, t) => En(e) - En(t));
		if (mn.length = 0, hn) {
			hn.push(...e);
			return;
		}
		for (hn = e, gn = 0; gn < hn.length; gn++) {
			let e = hn[gn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		hn = null, gn = 0;
	}
}
var En = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function Dn(e) {
	try {
		for (pn = 0; pn < R.length; pn++) {
			let e = R[pn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), un(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; pn < R.length; pn++) {
			let e = R[pn];
			e && (e.flags &= -2);
		}
		pn = -1, R.length = 0, Tn(e), vn = null, (R.length || mn.length) && Dn(e);
	}
}
var z = null, On = null;
function kn(e) {
	let t = z;
	return z = e, On = e && e.type.__scopeId || null, t;
}
function B(e, t = z, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Vi(-1);
		let i = kn(t), a;
		try {
			a = e(...n);
		} finally {
			kn(i), r._d && Vi(1);
		}
		return a;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function V(e, n) {
	if (z === null) return e;
	let r = Sa(z), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (h(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && ln(o), i.push({
			dir: a,
			instance: r,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function An(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (Ge(), L(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Ke());
	}
}
function jn(e, t) {
	if (X) {
		let n = X.provides, r = X.parent && X.parent.provides;
		r === n && (n = X.provides = Object.create(r)), n[e] = t;
	}
}
function Mn(e, t, n = !1) {
	let r = sa();
	if (r || Gr) {
		let i = Gr ? Gr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
function Nn() {
	return !!(sa() || Gr);
}
var Pn = /* @__PURE__ */ Symbol.for("v-scx"), Fn = () => Mn(Pn);
function In(e, t, n) {
	return Ln(e, t, n);
}
function Ln(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (pa) {
		if (c === "sync") {
			let e = Fn();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = X;
	u.call = (e, t, n) => L(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		U(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : xn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = cn(e, n, u);
	return pa && (f ? f.push(h) : d && h()), h;
}
function Rn(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? zn(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = ua(this), s = Ln(i, a.bind(r), n);
	return o(), s;
}
function zn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Bn = /* @__PURE__ */ Symbol("_vte"), Vn = (e) => e.__isTeleport, Hn = /* @__PURE__ */ Symbol("_leaveCb");
function Un(e, t) {
	e.shapeFlag & 6 && e.component ? (e.transition = t, Un(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Wn(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function Gn(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Kn(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var qn = /* @__PURE__ */ new WeakMap();
function Jn(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => Jn(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (Xn(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && Jn(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? Sa(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ P(v), b = v === t ? i : (e) => Kn(_, e) ? !1 : u(y, e), x = (e, t) => !(t && Kn(_, t));
	if (m != null && m !== p) {
		if (Yn(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ F(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) un(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ F(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
			};
			if (l) {
				let t = () => {
					i(), qn.delete(e);
				};
				t.id = -1, qn.set(e, t), U(t, r);
			} else Yn(e), i();
		}
	}
}
function Yn(e) {
	let t = qn.get(e);
	t && (t.flags |= 8, qn.delete(e));
}
ue().requestIdleCallback, ue().cancelIdleCallback;
var Xn = (e) => !!e.type.__asyncLoader, Zn = (e) => e.type.__isKeepAlive;
function Qn(e, t) {
	er(e, "a", t);
}
function $n(e, t) {
	er(e, "da", t);
}
function er(e, t, n = X) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (nr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) Zn(e.parent.vnode) && tr(r, t, n, e), e = e.parent;
	}
}
function tr(e, t, n, r) {
	let i = nr(t, e, r, !0);
	lr(() => {
		c(r[t], i);
	}, n);
}
function nr(e, t, n = X, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ge();
			let i = ua(n), a = L(t, n, e, r);
			return i(), Ke(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var rr = (e) => (t, n = X) => {
	(!pa || e === "sp") && nr(e, (...e) => t(...e), n);
}, ir = rr("bm"), ar = rr("m"), or = rr("bu"), sr = rr("u"), cr = rr("bum"), lr = rr("um"), ur = rr("sp"), dr = rr("rtg"), fr = rr("rtc");
function pr(e, t = X) {
	nr("ec", e, t);
}
var mr = "components", hr = /* @__PURE__ */ Symbol.for("v-ndc");
function gr(e) {
	return g(e) ? _r(mr, e, !1) || e : e || hr;
}
function _r(e, t, n = !0, r = !1) {
	let i = z || X;
	if (i) {
		let n = i.type;
		if (e === mr) {
			let e = Ca(n, !1);
			if (e && (e === t || e === w(t) || e === ae(w(t)))) return n;
		}
		let a = vr(i[e] || n[e], t) || vr(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function vr(e, t) {
	return e && (e[t] || e[w(t)] || e[ae(w(t))]);
}
function yr(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ Vt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ N(e), s = /* @__PURE__ */ Ht(e), e = at(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Kt(Gt(e[n])) : Gt(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		i = Array(e);
		for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
	} else if (v(e)) if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
	else {
		let n = Object.keys(e);
		i = Array(n.length);
		for (let r = 0, o = n.length; r < o; r++) {
			let o = n[r];
			i[r] = t(e[o], o, r, a && a[r]);
		}
	}
	else i = [];
	return n && (n[r] = i), i;
}
function br(e, t) {
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (d(r)) for (let t = 0; t < r.length; t++) e[r[t].name] = r[t].fn;
		else r && (e[r.name] = r.key ? (...e) => {
			let t = r.fn(...e);
			return t && (t.key = r.key), t;
		} : r.fn);
	}
	return e;
}
function xr(e, t, n = {}, r, i) {
	if (z.ce || z.parent && Xn(z.parent) && z.parent.ce) {
		let e = Object.keys(n).length > 0;
		return t !== "default" && (n.name = t), K(), Ui(W, null, [Y("slot", n, r && r())], e ? -2 : 64);
	}
	let a = e[t];
	a && a._c && (a._d = !1), K();
	let o = a && Sr(a(n)), s = n.key || o && o.key, c = Ui(W, { key: (s && !_(s) ? s : `_${t}`) + (!o && r ? "_fb" : "") }, o || (r ? r() : []), o && e._ === 1 ? 64 : -2);
	return !i && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), a && a._c && (a._d = !0), c;
}
function Sr(e) {
	return e.some((e) => Wi(e) ? !(e.type === Ii || e.type === W && !Sr(e.children)) : !0) ? e : null;
}
var Cr = (e) => e ? fa(e) ? Sa(e) : Cr(e.parent) : null, wr = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Cr(e.parent),
	$root: (e) => Cr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Nr(e),
	$forceUpdate: (e) => e.f ||= () => {
		xn(e.update);
	},
	$nextTick: (e) => e.n ||= yn.bind(e.proxy),
	$watch: (e) => Rn.bind(e)
}), Tr = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), Er = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (Tr(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else Or && (s[n] = 0);
		}
		let d = wr[n], f, p;
		if (d) return n === "$attrs" && M(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return Tr(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || Tr(n, c) || u(o, c) || u(i, c) || u(wr, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Dr(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Or = !0;
function kr(e) {
	let t = Nr(e), n = e.proxy, i = e.ctx;
	Or = !1, t.beforeCreate && jr(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: ee, destroyed: S, unmounted: C, render: te, renderTracked: ne, renderTriggered: re, errorCaptured: w, serverPrefetch: ie, expose: T, inheritAttrs: ae, components: oe, directives: E, filters: se } = t;
	if (u && Ar(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ Lt(t));
	}
	if (Or = !0, o) for (let e in o) {
		let t = o[e], a = Ta({
			get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r,
			set: !h(t) && h(t.set) ? t.set.bind(n) : r
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		});
	}
	if (c) for (let e in c) Mr(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			jn(t, e[t]);
		});
	}
	f && jr(f, e, "c");
	function D(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (D(ir, p), D(ar, m), D(or, g), D(sr, _), D(Qn, y), D($n, b), D(pr, w), D(fr, ne), D(dr, re), D(cr, ee), D(lr, C), D(ur, ie), d(T)) if (T.length) {
		let t = e.exposed ||= {};
		T.forEach((e) => {
			Object.defineProperty(t, e, {
				get: () => n[e],
				set: (t) => n[e] = t,
				enumerable: !0
			});
		});
	} else e.exposed ||= {};
	te && e.render === r && (e.render = te), ae != null && (e.inheritAttrs = ae), oe && (e.components = oe), E && (e.directives = E), ie && Gn(e);
}
function Ar(e, t, n = r) {
	d(e) && (e = Rr(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? Mn(r.from || n, r.default, !0) : Mn(r.from || n) : Mn(r), /* @__PURE__ */ F(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function jr(e, t, n) {
	L(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Mr(e, t, n, r) {
	let i = r.includes(".") ? zn(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && In(i, n);
	} else if (h(e)) In(i, e.bind(n));
	else if (v(e)) if (d(e)) e.forEach((e) => Mr(e, t, n, r));
	else {
		let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
		h(r) && In(i, r, e);
	}
}
function Nr(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Pr(c, e, o, !0)), Pr(c, t, o)), v(t) && a.set(t, c), c;
}
function Pr(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Pr(e, a, n, !0), i && i.forEach((t) => Pr(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Fr[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Fr = {
	data: Ir,
	props: Br,
	emits: Br,
	methods: zr,
	computed: zr,
	beforeCreate: H,
	created: H,
	beforeMount: H,
	mounted: H,
	beforeUpdate: H,
	updated: H,
	beforeDestroy: H,
	beforeUnmount: H,
	destroyed: H,
	unmounted: H,
	activated: H,
	deactivated: H,
	errorCaptured: H,
	serverPrefetch: H,
	components: zr,
	directives: zr,
	watch: Vr,
	provide: Ir,
	inject: Lr
};
function Ir(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function Lr(e, t) {
	return zr(Rr(e), Rr(t));
}
function Rr(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function H(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function zr(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Br(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), Dr(e), Dr(t ?? {})) : t;
}
function Vr(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = H(e[r], t[r]);
	return n;
}
function Hr() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Ur = 0;
function Wr(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = Hr(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: Ur++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Ea,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || Y(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, Sa(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (L(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Gr;
				Gr = l;
				try {
					return e();
				} finally {
					Gr = t;
				}
			}
		};
		return l;
	};
}
var Gr = null, Kr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${w(t)}Modifiers`] || e[`${T(t)}Modifiers`];
function qr(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Kr(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = r.map(ce)));
	let c, l = i[c = oe(n)] || i[c = oe(w(n))];
	!l && o && (l = i[c = oe(T(n))]), l && L(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, L(u, e, 6, a);
	}
}
var Jr = /* @__PURE__ */ new WeakMap();
function Yr(e, t, n = !1) {
	let r = n ? Jr : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = Yr(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function Xr(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, T(t)) || u(e, t));
}
function Zr(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = kn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = $i(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = $i(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : Qr(c);
		}
	} catch (t) {
		Ri.length = 0, dn(t, e, 1), v = Y(Ii);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = $r(y, a)), b = Xi(b, y, !1, !0));
	}
	return n.dirs && (b = Xi(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && Un(b, n.transition), v = b, kn(_), v;
}
var Qr = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, $r = (e, t) => {
	let n = {};
	for (let r in e) (!o(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function ei(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? ti(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (ni(o, r, n) && !Xr(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? o ? ti(r, o, l) : !0 : !!o;
	return !1;
}
function ti(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (ni(t, e, a) && !Xr(n, a)) return !0;
	}
	return !1;
}
function ni(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !be(r, i) : r !== i;
}
function ri({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var ii = {}, ai = () => Object.create(ii), oi = (e) => Object.getPrototypeOf(e) === ii;
function si(e, t, n, r = !1) {
	let i = {}, a = ai();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), li(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	n ? e.props = r ? i : /* @__PURE__ */ Rt(i) : e.type.props ? e.props = i : e.props = a, e.attrs = a;
}
function ci(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ P(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Xr(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
				else {
					let t = w(o);
					i[t] = di(c, s, t, d, e, !1);
				}
				else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		li(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !u(t, a) && ((r = T(a)) === a || !u(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = di(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !u(t, e)) && (delete a[e], l = !0);
	}
	l && nt(e.attrs, "set", "");
}
function li(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (te(t)) continue;
		let l = n[t], d;
		a && u(a, d = w(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : Xr(e.emitsOptions, t) || (!(t in i) || l !== i[t]) && (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ P(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = di(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function di(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = ua(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === T(n)) && (r = !0));
	}
	return r;
}
var fi = /* @__PURE__ */ new WeakMap();
function pi(e, r, i = !1) {
	let a = i ? fi : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = pi(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = w(c[e]);
		mi(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = w(e);
		if (mi(t)) {
			let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = h(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				} else n === "String" && (o = !1);
			}
			else a = h(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function mi(e) {
	return e[0] !== "$" && !te(e);
}
var hi = (e) => e === "_" || e === "_ctx" || e === "$stable", gi = (e) => d(e) ? e.map($i) : [$i(e)], _i = (e, t, n) => {
	if (t._n) return t;
	let r = B((...e) => gi(t(...e)), n);
	return r._c = !1, r;
}, vi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (hi(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = _i(n, i, r);
		else if (i != null) {
			let e = gi(i);
			t[n] = () => e;
		}
	}
}, yi = (e, t) => {
	let n = gi(t);
	e.slots.default = () => n;
}, bi = (e, t, n) => {
	for (let r in t) (n || !hi(r)) && (e[r] = t[r]);
}, xi = (e, t, n) => {
	let r = e.slots = ai();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (bi(r, t, n), n && D(r, "_", e, !0)) : vi(t, r);
	} else t && yi(e, t);
}, Si = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : bi(a, n, r) : (o = !n.$stable, vi(n, a)), s = n;
	} else n && (yi(e, n), s = { default: 1 });
	if (o) for (let e in a) !hi(e) && s[e] == null && delete a[e];
}, U = Pi;
function Ci(e) {
	return wi(e);
}
function wi(e, i) {
	let a = ue();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Gi(e, t) && (r = be(e), O(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Fi:
				y(e, t, n, r);
				break;
			case Ii:
				b(e, t, n, r);
				break;
			case Li:
				e ?? x(t, n, r, o);
				break;
			case W:
				oe(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? C(e, t, n, r, i, a, o, s, c) : d & 6 ? E(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, k);
		}
		u != null && i ? Jn(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && Jn(e.ref, null, a, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, ee = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, S = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, C = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ne(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), ie(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ne = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && w(e.children, d, null, r, i, Ti(e, a), s, u), _ && An(e, null, r, "created"), re(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !te(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && ra(f, r, e);
		}
		_ && An(e, null, r, "beforeMount");
		let v = Di(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && U(() => {
			try {
				f && ra(f, r, e), v && g.enter(d), _ && An(e, null, r, "mounted");
			} finally {}
		}, i);
	}, re = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Ni(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				re(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, w = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) v(null, e[l] = s ? ea(e[l]) : $i(e[l]), t, n, r, i, a, o, s);
	}, ie = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && Ei(r, !1), (g = h.onVnodeBeforeUpdate) && ra(g, r, n, e), f && An(n, e, r, "beforeUpdate"), r && Ei(r, !0), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? T(e.dynamicChildren, d, l, r, i, Ti(n, a), o) : s || fe(e, n, l, null, r, i, Ti(n, a), o, !1), u > 0) {
			if (u & 16) ae(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && ae(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && U(() => {
			g && ra(g, r, n, e), f && An(n, e, r, "updated");
		}, i);
	}, T = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s];
			v(c, l, c.el && (c.type === W || !Gi(c, l) || c.shapeFlag & 198) ? m(c.el) : n, null, r, i, a, o, !0);
		}
	}, ae = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !te(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (te(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, oe = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), w(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (T(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Oi(e, t, !0)) : fe(e, t, n, f, i, a, s, c, l);
	}, E = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : D(t, n, r, i, a, o, c) : ce(e, t, c);
	}, D = (e, t, n, r, i, a, o) => {
		let s = e.component = oa(e, r, i);
		if (Zn(e) && (s.ctx.renderer = k), ma(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, le, o), !e.el) {
				let r = s.subTree = Y(Ii);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else le(s, e, t, n, i, a, o);
	}, ce = (e, t, n) => {
		let r = t.component = e.component;
		if (ei(e, t, n)) if (r.asyncDep && !r.asyncResolved) {
			de(r, t, n);
			return;
		} else r.next = t, r.update();
		else t.el = e.el, r.vnode = t;
	}, le = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Ai(e);
					if (n) {
						t && (t.el = c.el, de(e, t, o)), n.asyncDep.then(() => {
							U(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				Ei(e, !1), t ? (t.el = c.el, de(e, t, o)) : t = c, n && se(n), (d = t.props && t.props.onVnodeBeforeUpdate) && ra(d, s, t, c), Ei(e, !0);
				let f = Zr(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), be(p), e, i, a), t.el = f.el, u === null && ri(e, f.el), r && U(r, i), (d = t.props && t.props.onVnodeUpdated) && U(() => ra(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Xn(t);
				if (Ei(e, !1), l && se(l), !m && (o = c && c.onVnodeBeforeMount) && ra(o, d, t), Ei(e, !0), s && we) {
					let t = () => {
						e.subTree = Zr(e), we(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Zr(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && U(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					U(() => ra(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Xn(d.vnode) && d.vnode.shapeFlag & 256) && e.a && U(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Ae(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => xn(u), Ei(e, !0), l();
	}, de = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, ci(e, t.props, r, n), Si(e, t.children, n), Ge(), wn(e), Ke();
	}, fe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				me(l, d, n, r, i, a, o, s, c);
				return;
			} else if (f & 256) {
				pe(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && ye(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? me(l, d, n, r, i, a, o, s, c) : ye(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && w(d, n, r, i, a, o, s, c));
	}, pe = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p;
		for (p = 0; p < f; p++) {
			let n = t[p] = l ? ea(t[p]) : $i(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? ye(e, a, o, !0, !1, f) : w(t, r, i, a, o, s, c, l, f);
	}, me = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? ea(t[u]) : $i(t[u]);
			if (Gi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? ea(t[p]) : $i(t[p]);
			if (Gi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? ea(t[u]) : $i(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) O(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? ea(t[u]) : $i(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, ee = 0, S = Array(b);
			for (u = 0; u < b; u++) S[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					O(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (S[_ - h] === 0 && Gi(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? O(n, a, o, !0) : (S[i - h] = u + 1, i >= ee ? ee = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let C = x ? ki(S) : n;
			for (_ = C.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Mi(f) : i;
				S[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== C[_] ? he(n, r, p, 2) : _--);
			}
		}
	}, he = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			he(e.component.subTree, t, n, r);
			return;
		}
		if (d & 128) {
			e.suspense.move(t, n, r);
			return;
		}
		if (d & 64) {
			c.move(e, t, n, k);
			return;
		}
		if (c === W) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) he(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === Li) {
			ee(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) if (r === 0) l.persisted && !a[Hn] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), U(() => l.enter(a), i));
		else {
			let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
				e.ctx.isUnmounted ? s(a) : o(a, t, n);
			}, d = () => {
				let e = a._isLeaving || !!a[Hn];
				a._isLeaving && a[Hn](!0), l.persisted && !e ? u() : r(a, () => {
					u(), c && c();
				});
			};
			i ? i(a, u, d) : d();
		}
		else o(a, t, n);
	}, O = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (Ge(), Jn(s, null, n, e, !0), Ke()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !Xn(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && ra(_, t, e), u & 6) ve(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && An(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, k, r) : l && !l.hasOnce && (a !== W || d > 0 && d & 64) ? ye(l, t, n, !1, !0) : (a === W && d & 384 || !i && u & 16) && ye(c, t, n), r && ge(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && U(() => {
			_ && ra(_, t, e), h && An(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ge = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === W) {
			_e(n, r);
			return;
		}
		if (t === Li) {
			S(e);
			return;
		}
		let a = () => {
			s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (e.shapeFlag & 1 && i && !i.persisted) {
			let { leave: t, delayLeave: r } = i, o = () => t(n, a);
			r ? r(e.el, a, o) : o();
		} else a();
	}, _e = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ve = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		ji(c), ji(l), r && se(r), i.stop(), a && (a.flags |= 8, O(o, e, t, n)), s && U(s, t), U(() => {
			e.isUnmounted = !0;
		}, t);
	}, ye = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) O(e[o], t, n, r, i);
	}, be = (e) => {
		if (e.shapeFlag & 6) return be(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Bn];
		return n ? h(n) : t;
	}, xe = !1, Se = (e, t, n) => {
		let r;
		e == null ? t._vnode && (O(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, xe ||= (xe = !0, wn(r), Tn(), !1);
	}, k = {
		p: v,
		um: O,
		m: he,
		r: ge,
		mt: D,
		mc: w,
		pc: fe,
		pbc: T,
		n: be,
		o: e
	}, Ce, we;
	return i && ([Ce, we] = i(k)), {
		render: Se,
		hydrate: Ce,
		createApp: Wr(Se, Ce)
	};
}
function Ti({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ei({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Di(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Oi(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ea(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Oi(t, a)), a.type === Fi && (a.patchFlag === -1 && (a = i[e] = ea(a)), a.el = t.el), a.type === Ii && !a.el && (a.el = t.el);
	}
}
function ki(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function Ai(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Ai(t);
}
function ji(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Mi(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? Mi(t.subTree) : null;
}
var Ni = (e) => e.__isSuspense;
function Pi(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : Cn(e);
}
var W = /* @__PURE__ */ Symbol.for("v-fgt"), Fi = /* @__PURE__ */ Symbol.for("v-txt"), Ii = /* @__PURE__ */ Symbol.for("v-cmt"), Li = /* @__PURE__ */ Symbol.for("v-stc"), Ri = [], G = null;
function K(e = !1) {
	Ri.push(G = e ? null : []);
}
function zi() {
	Ri.pop(), G = Ri[Ri.length - 1] || null;
}
var Bi = 1;
function Vi(e, t = !1) {
	Bi += e, e < 0 && G && t && (G.hasOnce = !0);
}
function Hi(e) {
	return e.dynamicChildren = Bi > 0 ? G || n : null, zi(), Bi > 0 && G && G.push(e), e;
}
function q(e, t, n, r, i, a) {
	return Hi(J(e, t, n, r, i, a, !0));
}
function Ui(e, t, n, r, i) {
	return Hi(Y(e, t, n, r, i, !0));
}
function Wi(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Gi(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Ki = ({ key: e }) => e ?? null, qi = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ F(e) || h(e) ? {
	i: z,
	r: e,
	k: t,
	f: !!n
} : e);
function J(e, t = null, n = null, r = 0, i = null, a = e === W ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Ki(t),
		ref: t && qi(t),
		scopeId: On,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: z
	};
	return s ? (ta(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), Bi > 0 && !o && G && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && G.push(c), c;
}
var Y = Ji;
function Ji(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === hr) && (e = Ii), Wi(e)) {
		let r = Xi(e, t, !0);
		return n && ta(r, n), Bi > 0 && !a && G && (r.shapeFlag & 6 ? G[G.indexOf(e)] = r : G.push(r)), r.patchFlag = -2, r;
	}
	if (wa(e) && (e = e.__vccOpts), t) {
		t = Yi(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = O(e)), v(n) && (/* @__PURE__ */ Ut(n) && !d(n) && (n = s({}, n)), t.style = de(n));
	}
	let o = g(e) ? 1 : Ni(e) ? 128 : Vn(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return J(e, t, n, r, i, o, a, !0);
}
function Yi(e) {
	return e ? /* @__PURE__ */ Ut(e) || oi(e) ? s({}, e) : e : null;
}
function Xi(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? na(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Ki(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(qi(t)) : [a, qi(t)] : qi(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== W ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && Xi(e.ssContent),
		ssFallback: e.ssFallback && Xi(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && Un(u, c.clone(u)), u;
}
function Zi(e = " ", t = 0) {
	return Y(Fi, null, e, t);
}
function Qi(e = "", t = !1) {
	return t ? (K(), Ui(Ii, null, e)) : Y(Ii, null, e);
}
function $i(e) {
	return e == null || typeof e == "boolean" ? Y(Ii) : d(e) ? Y(W, null, e.slice()) : Wi(e) ? ea(e) : Y(Fi, null, String(e));
}
function ea(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Xi(e);
}
function ta(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") if (r & 65) {
		let n = t.default;
		n && (n._c && (n._d = !1), ta(e, n()), n._c && (n._d = !0));
		return;
	} else {
		n = 32;
		let r = t._;
		!r && !oi(t) ? t._ctx = z : r === 3 && z && (z.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
	}
	else h(t) ? (t = {
		default: t,
		_ctx: z
	}, n = 32) : (t = String(t), r & 64 ? (n = 16, t = [Zi(t)]) : n = 8);
	e.children = t, e.shapeFlag |= n;
}
function na(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = O([t.class, r.class]));
		else if (e === "style") t.style = de([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function ra(e, t, n, r = null) {
	L(e, t, 7, [n, r]);
}
var ia = Hr(), aa = 0;
function oa(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || ia, o = {
		uid: aa++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Te(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: pi(i, a),
		emitsOptions: Yr(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = qr.bind(null, o), e.ce && e.ce(o), o;
}
var X = null, sa = () => X || z, ca, la;
{
	let e = ue(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	ca = t("__VUE_INSTANCE_SETTERS__", (e) => X = e), la = t("__VUE_SSR_SETTERS__", (e) => pa = e);
}
var ua = (e) => {
	let t = X;
	return ca(e), e.scope.on(), () => {
		e.scope.off(), ca(t);
	};
}, da = () => {
	X && X.scope.off(), ca(null);
};
function fa(e) {
	return e.vnode.shapeFlag & 4;
}
var pa = !1;
function ma(e, t = !1, n = !1) {
	t && la(t);
	let { props: r, children: i } = e.vnode, a = fa(e);
	si(e, r, a, t), xi(e, i, n || t);
	let o = a ? ha(e, t) : void 0;
	return t && la(!1), o;
}
function ha(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Er);
	let { setup: r } = n;
	if (r) {
		Ge();
		let n = e.setupContext = r.length > 1 ? xa(e) : null, i = ua(e), a = un(r, e, 0, [e.props, n]), o = y(a);
		if (Ke(), i(), (o || e.sp) && !Xn(e) && Gn(e), o) {
			if (a.then(da, da), t) return a.then((n) => {
				ga(e, n, t);
			}).catch((t) => {
				dn(t, e, 0);
			});
			e.asyncDep = a;
		} else ga(e, a, t);
	} else ya(e, t);
}
function ga(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = Zt(t)), ya(e, n);
}
var _a, va;
function ya(e, t, n) {
	let i = e.type;
	if (!e.render) {
		if (!t && _a && !i.render) {
			let t = i.template || Nr(e).template;
			if (t) {
				let { isCustomElement: n, compilerOptions: r } = e.appContext.config, { delimiters: a, compilerOptions: o } = i;
				i.render = _a(t, s(s({
					isCustomElement: n,
					delimiters: a
				}, r), o));
			}
		}
		e.render = i.render || r, va && va(e);
	}
	{
		let t = ua(e);
		Ge();
		try {
			kr(e);
		} finally {
			Ke(), t();
		}
	}
}
var ba = { get(e, t) {
	return M(e, "get", ""), e[t];
} };
function xa(e) {
	return {
		attrs: new Proxy(e.attrs, ba),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Sa(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Zt(Wt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in wr) return wr[n](e);
		},
		has(e, t) {
			return t in e || t in wr;
		}
	}) : e.proxy;
}
function Ca(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function wa(e) {
	return h(e) && "__vccOpts" in e;
}
var Ta = (e, t) => /* @__PURE__ */ nn(e, t, pa), Ea = "3.5.38", Da = void 0, Oa = typeof window < "u" && window.trustedTypes;
if (Oa) try {
	Da = /* @__PURE__ */ Oa.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var ka = Da ? (e) => Da.createHTML(e) : (e) => e, Aa = "http://www.w3.org/2000/svg", ja = "http://www.w3.org/1998/Math/MathML", Ma = typeof document < "u" ? document : null, Na = Ma && /* @__PURE__ */ Ma.createElement("template"), Pa = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? Ma.createElementNS(Aa, e) : t === "mathml" ? Ma.createElementNS(ja, e) : n ? Ma.createElement(e, { is: n }) : Ma.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => Ma.createTextNode(e),
	createComment: (e) => Ma.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => Ma.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), !(i === a || !(i = i.nextSibling)););
		else {
			Na.innerHTML = ka(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Na.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Fa = /* @__PURE__ */ Symbol("_vtc");
function Ia(e, t, n) {
	let r = e[Fa];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var La = /* @__PURE__ */ Symbol("_vod"), Ra = /* @__PURE__ */ Symbol("_vsh"), za = /* @__PURE__ */ Symbol(""), Ba = /(?:^|;)\s*display\s*:/;
function Va(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) if (g(t)) for (let e of t.split(";")) {
			let t = e.slice(0, e.indexOf(":")).trim();
			n[t] ?? Ua(r, t, "");
		}
		else for (let e in t) n[e] ?? Ua(r, e, "");
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Ua(r, i, "") : qa(e, i, !g(t) && t ? t[i] : void 0, o) || Ua(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[za];
			e && (n += ";" + e), r.cssText = n, a = Ba.test(n);
		}
	} else t && e.removeAttribute("style");
	La in e && (e[La] = a ? r.display : "", e[Ra] && (r.display = "none"));
}
var Ha = /\s*!important$/;
function Ua(e, t, n) {
	if (d(n)) n.forEach((n) => Ua(e, t, n));
	else if (n ??= "", t.startsWith("--")) e.setProperty(t, n);
	else {
		let r = Ka(e, t);
		Ha.test(n) ? e.setProperty(T(r), n.replace(Ha, ""), "important") : e[r] = n;
	}
}
var Wa = [
	"Webkit",
	"Moz",
	"ms"
], Ga = {};
function Ka(e, t) {
	let n = Ga[t];
	if (n) return n;
	let r = w(t);
	if (r !== "filter" && r in e) return Ga[t] = r;
	r = ae(r);
	for (let n = 0; n < Wa.length; n++) {
		let i = Wa[n] + r;
		if (i in e) return Ga[t] = i;
	}
	return t;
}
function qa(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var Ja = "http://www.w3.org/1999/xlink";
function Ya(e, t, n, r, i, a = _e(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ja, t.slice(6, t.length)) : e.setAttributeNS(Ja, t, n) : n == null || a && !ve(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function Xa(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? ka(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		(r !== i || !("_value" in e)) && (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = ve(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Za(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Qa(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var $a = /* @__PURE__ */ Symbol("_vei");
function eo(e, t, n, r, i = null) {
	let a = e[$a] || (e[$a] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = no(t);
		r ? Za(e, n, a[t] = oo(r, i), s) : o && (Qa(e, n, o, s), a[t] = void 0);
	}
}
var to = /(?:Once|Passive|Capture)$/;
function no(e) {
	let t;
	if (to.test(e)) {
		t = {};
		let n;
		for (; n = e.match(to);) e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
	}
	return [e[2] === ":" ? e.slice(3) : T(e.slice(2)), t];
}
var ro = 0, io = /* @__PURE__ */ Promise.resolve(), ao = () => ro ||= (io.then(() => ro = 0), Date.now());
function oo(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && L(e, t, 5, a);
			}
		} else L(r, t, 5, [e]);
	};
	return n.value = e, n.attached = ao(), n;
}
var so = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, co = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? Ia(e, r, c) : t === "style" ? Va(e, n, r) : a(t) ? o(t) || eo(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : lo(e, t, r, c)) ? (Xa(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ya(e, t, r, c, s, t !== "value")) : e._isVueCE && (uo(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? Xa(e, w(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ya(e, t, r, c));
};
function lo(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && so(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return so(t) && g(n) ? !1 : t in e;
}
function uo(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = w(t);
	return Array.isArray(n) ? n.some((e) => w(e) === r) : Object.keys(n).some((e) => w(e) === r);
}
var fo = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => se(t, e) : t;
};
function po(e) {
	e.target.composing = !0;
}
function mo(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var ho = /* @__PURE__ */ Symbol("_assign");
function go(e, t, n) {
	return t && (e = e.trim()), n && (e = ce(e)), e;
}
var _o = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e[ho] = fo(i);
		let a = r || i.props && i.props.type === "number";
		Za(e, t ? "change" : "input", (t) => {
			t.target.composing || e[ho](go(e.value, n, a));
		}), (n || a) && Za(e, "change", () => {
			e.value = go(e.value, n, a);
		}), t || (Za(e, "compositionstart", po), Za(e, "compositionend", mo), Za(e, "change", mo));
	},
	mounted(e, { value: t }) {
		e.value = t ?? "";
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[ho] = fo(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? ce(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, vo = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		let i = p(t);
		Za(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? ce(bo(e)) : bo(e));
			e[ho](e.multiple ? i ? new Set(t) : t : t[0]), e._assigning = !0, yn(() => {
				e._assigning = !1;
			});
		}), e[ho] = fo(r);
	},
	mounted(e, { value: t }) {
		yo(e, t);
	},
	beforeUpdate(e, t, n) {
		e[ho] = fo(n);
	},
	updated(e, { value: t }) {
		e._assigning || yo(e, t);
	}
};
function yo(e, t) {
	let n = e.multiple, r = d(t);
	if (!(n && !r && !p(t))) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = bo(a);
			if (n) if (r) {
				let e = typeof o;
				e === "string" || e === "number" ? a.selected = t.some((e) => String(e) === String(o)) : a.selected = xe(t, o) > -1;
			} else a.selected = t.has(o);
			else if (be(bo(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function bo(e) {
	return "_value" in e ? e._value : e.value;
}
var xo = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], So = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => xo.some((n) => e[`${n}Key`] && !t.includes(n))
}, Co = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = So[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, wo = /* @__PURE__ */ s({ patchProp: co }, Pa), To;
function Eo() {
	return To ||= Ci(wo);
}
var Do = ((...e) => {
	let t = Eo().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = ko(e);
		if (!r) return;
		let i = t._component;
		!h(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Oo(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Oo(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function ko(e) {
	return g(e) ? document.querySelector(e) : e;
}
//#endregion
//#region node_modules/pinia/dist/pinia.mjs
var Ao = typeof window < "u", jo, Mo = (e) => jo = e, No = Symbol();
function Po(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var Fo;
(function(e) {
	e.direct = "direct", e.patchObject = "patch object", e.patchFunction = "patch function";
})(Fo ||= {});
var Io = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function Lo(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function Ro(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		Uo(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function zo(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function Bo(e) {
	try {
		e.dispatchEvent(new MouseEvent("click"));
	} catch {
		let t = new MouseEvent("click", {
			bubbles: !0,
			cancelable: !0,
			view: window,
			detail: 0,
			screenX: 80,
			screenY: 20,
			clientX: 80,
			clientY: 20,
			ctrlKey: !1,
			altKey: !1,
			shiftKey: !1,
			metaKey: !1,
			button: 0,
			relatedTarget: null
		});
		e.dispatchEvent(t);
	}
}
var Vo = typeof navigator == "object" ? navigator : { userAgent: "" }, Ho = /Macintosh/.test(Vo.userAgent) && /AppleWebKit/.test(Vo.userAgent) && !/Safari/.test(Vo.userAgent), Uo = Ao ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !Ho ? Wo : "msSaveOrOpenBlob" in Vo ? Go : Ko : () => {};
function Wo(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? Bo(r) : zo(r.href) ? Ro(e, t, n) : (r.target = "_blank", Bo(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		Bo(r);
	}, 0));
}
function Go(e, t = "download", n) {
	if (typeof e == "string") if (zo(e)) Ro(e, t, n);
	else {
		let t = document.createElement("a");
		t.href = e, t.target = "_blank", setTimeout(function() {
			Bo(t);
		});
	}
	else navigator.msSaveOrOpenBlob(Lo(e, n), t);
}
function Ko(e, t, n, r) {
	if (r ||= open("", "_blank"), r && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return Ro(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(Io.HTMLElement)) || "safari" in Io, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || Ho) && typeof FileReader < "u") {
		let t = new FileReader();
		t.onloadend = function() {
			let e = t.result;
			if (typeof e != "string") throw r = null, Error("Wrong reader.result type");
			e = o ? e : e.replace(/^data:[^;]*;/, "data:attachment/file;"), r ? r.location.href = e : location.assign(e), r = null;
		}, t.readAsDataURL(e);
	} else {
		let t = URL.createObjectURL(e);
		r ? r.location.assign(t) : location.href = t, r = null, setTimeout(function() {
			URL.revokeObjectURL(t);
		}, 4e4);
	}
}
var { assign: qo } = Object;
function Jo() {
	let e = Ee(!0), t = e.run(() => /* @__PURE__ */ qt({})), n = [], r = [], i = Wt({
		install(e) {
			Mo(i), i._a = e, e.provide(No, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
		},
		use(e) {
			return this._a ? n.push(e) : r.push(e), this;
		},
		_p: n,
		_a: null,
		_e: e,
		_s: /* @__PURE__ */ new Map(),
		state: t
	});
	return i;
}
var Yo = () => {};
function Xo(e, t, n, r = Yo) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && De() && Oe(i), i;
}
function Zo(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var Qo = (e) => e(), $o = Symbol(), es = Symbol();
function ts(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!t.hasOwnProperty(n)) continue;
		let r = t[n], i = e[n];
		Po(i) && Po(r) && e.hasOwnProperty(n) && !/* @__PURE__ */ F(r) && !/* @__PURE__ */ Vt(r) ? e[n] = ts(i, r) : e[n] = r;
	}
	return e;
}
var ns = Symbol();
function rs(e) {
	return !Po(e) || !Object.prototype.hasOwnProperty.call(e, ns);
}
var { assign: is } = Object;
function as(e) {
	return !!(/* @__PURE__ */ F(e) && e.effect);
}
function os(e, t, n, r) {
	let { state: i, actions: a, getters: o } = t, s = n.state.value[e], c;
	function l() {
		return s || (n.state.value[e] = i ? i() : {}), is(/* @__PURE__ */ Qt(n.state.value[e]), a, Object.keys(o || {}).reduce((t, r) => (t[r] = Wt(Ta(() => {
			Mo(n);
			let t = n._s.get(e);
			return o[r].call(t, t);
		})), t), {}));
	}
	return c = ss(e, l, t, n, r, !0), c;
}
function ss(e, t, n = {}, r, i, a) {
	let o, s = is({ actions: {} }, n), c = { deep: !0 }, l, u, d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p = r.state.value[e];
	!a && !p && (r.state.value[e] = {});
	let m;
	function h(t) {
		let n;
		l = u = !1, typeof t == "function" ? (t(r.state.value[e]), n = {
			type: Fo.patchFunction,
			storeId: e,
			events: void 0
		}) : (ts(r.state.value[e], t), n = {
			type: Fo.patchObject,
			payload: t,
			storeId: e,
			events: void 0
		});
		let i = m = Symbol();
		yn().then(() => {
			m === i && (l = !0);
		}), u = !0, Zo(d, n, r.state.value[e]);
	}
	let g = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			is(e, t);
		});
	} : Yo;
	function _() {
		o.stop(), d.clear(), f.clear(), r._s.delete(e);
	}
	let v = (t, n = "") => {
		if ($o in t) return t[es] = n, t;
		let i = function() {
			Mo(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
			function s(e) {
				a.add(e);
			}
			function c(e) {
				o.add(e);
			}
			Zo(f, {
				args: n,
				name: i[es],
				store: y,
				after: s,
				onError: c
			});
			let l;
			try {
				l = t.apply(this && this.$id === e ? this : y, n);
			} catch (e) {
				throw Zo(o, e), e;
			}
			return l instanceof Promise ? l.then((e) => (Zo(a, e), e)).catch((e) => (Zo(o, e), Promise.reject(e))) : (Zo(a, l), l);
		};
		return i[$o] = !0, i[es] = n, i;
	}, y = /* @__PURE__ */ Lt({
		_p: r,
		$id: e,
		$onAction: Xo.bind(null, f),
		$patch: h,
		$reset: g,
		$subscribe(t, n = {}) {
			let i = Xo(d, t, n.detached, () => a()), a = o.run(() => In(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? u : l) && t({
					storeId: e,
					type: Fo.direct,
					events: void 0
				}, r);
			}, is({}, c, n)));
			return i;
		},
		$dispose: _
	});
	r._s.set(e, y);
	let b = (r._a && r._a.runWithContext || Qo)(() => r._e.run(() => (o = Ee()).run(() => t({ action: v }))));
	for (let t in b) {
		let n = b[t];
		/* @__PURE__ */ F(n) && !as(n) || /* @__PURE__ */ Vt(n) ? a || (p && rs(n) && (/* @__PURE__ */ F(n) ? n.value = p[t] : ts(n, p[t])), r.state.value[e][t] = n) : typeof n == "function" && (b[t] = v(n, t), s.actions[t] = n);
	}
	return is(y, b), is(/* @__PURE__ */ P(y), b), Object.defineProperty(y, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			h((t) => {
				is(t, e);
			});
		}
	}), r._p.forEach((e) => {
		is(y, o.run(() => e({
			store: y,
			app: r._a,
			pinia: r,
			options: s
		})));
	}), p && a && n.hydrate && n.hydrate(y.$state, p), l = !0, u = !0, y;
}
function cs(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = Nn();
		return n ||= o ? Mn(No, null) : null, n && Mo(n), n = jo, n._s.has(e) || (i ? ss(e, t, r, n) : os(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}
//#endregion
//#region src/functions/factories/apps/demo-components/sample.card-demo-array.factory.ts
function ls() {
	return [
		{
			body: "No treatment or size props. This is the basic AppCard title and body.",
			props: { title: "Default card" },
			title: "Default card"
		},
		{
			body: "The border treatment adds a solid boundary around grouped content.",
			props: {
				title: "Bordered treatment",
				treatment: "border"
			},
			title: "Bordered treatment"
		},
		{
			body: "The dash treatment marks placeholder, optional, or setup-oriented content.",
			props: {
				title: "Dashed treatment",
				treatment: "dash"
			},
			title: "Dashed treatment"
		},
		{
			body: "The small size tightens card padding and type. Buttons are not part of size.",
			props: {
				size: "sm",
				title: "Small size",
				treatment: "border"
			},
			title: "Small size"
		},
		{
			actions: ["Primary action", "Secondary action"],
			body: "The actions slot adds a button row at the bottom of the card body.",
			props: {
				title: "Actions slot",
				treatment: "border"
			},
			title: "Actions slot"
		},
		{
			body: "The header slot replaces the generated title row so callers can add metadata beside the title.",
			headerBadge: "custom header",
			props: { treatment: "border" },
			title: "Header slot"
		}
	];
}
//#endregion
//#region src/state/apps/demo-components/demo-components-store.ts
var us = cs("demo-components", { state: () => ({ cardDemos: ls() }) }), ds = { key: 0 }, fs = { class: "tw:dui-card-body" }, ps = {
	key: 0,
	class: "tw:dui-card-title"
}, ms = {
	key: 2,
	class: "tw:dui-card-actions"
}, hs = /* @__PURE__ */ Wn({
	__name: "AppCard",
	props: {
		imageFull: {
			type: Boolean,
			default: !1
		},
		side: {
			type: Boolean,
			default: !1
		},
		size: { default: "default" },
		title: { default: "" },
		titleTag: { default: "h2" },
		treatment: { default: "default" }
	},
	setup(e) {
		let t = e, n = {
			default: "",
			xs: "tw:dui-card-xs",
			sm: "tw:dui-card-sm",
			md: "tw:dui-card-md",
			lg: "tw:dui-card-lg",
			xl: "tw:dui-card-xl"
		}, r = {
			default: "",
			border: "tw:dui-card-border",
			dash: "tw:dui-card-dash"
		}, i = Ta(() => [
			"tw:dui-card",
			n[t.size],
			r[t.treatment],
			t.imageFull ? "tw:dui-image-full" : "",
			t.side ? "tw:dui-card-side" : ""
		].filter(Boolean));
		return (t, n) => (K(), q("article", { class: O(i.value) }, [t.$slots.media ? (K(), q("figure", ds, [xr(t.$slots, "media")])) : Qi("", !0), J("div", fs, [
			t.$slots.header ? (K(), q("div", ps, [xr(t.$slots, "header")])) : t.$slots.title || e.title ? (K(), Ui(gr(e.titleTag), {
				key: 1,
				class: "tw:dui-card-title"
			}, {
				default: B(() => [xr(t.$slots, "title", {}, () => [Zi(k(e.title), 1)])]),
				_: 3
			})) : Qi("", !0),
			xr(t.$slots, "default"),
			t.$slots.actions ? (K(), q("div", ms, [xr(t.$slots, "actions")])) : Qi("", !0)
		])], 2));
	}
}), gs = /* @__PURE__ */ Wn({
	__name: "AppContent",
	props: {
		as: { default: "main" },
		gap: { default: "md" },
		padding: { default: "md" },
		width: { default: "standard" }
	},
	setup(e) {
		let t = e, n = {
			none: "",
			sm: "tw:gap-2",
			md: "tw:gap-4",
			lg: "tw:gap-6"
		}, r = {
			none: "",
			sm: "tw:p-3",
			md: "tw:p-6",
			lg: "tw:p-8"
		}, i = {
			narrow: "tw:max-w-2xl",
			standard: "tw:max-w-4xl",
			wide: "tw:max-w-6xl",
			full: "tw:max-w-none"
		}, a = Ta(() => [
			"tw:box-border",
			"tw:mx-auto",
			"tw:flex",
			"tw:w-full",
			"tw:flex-col",
			"tw:text-base-content",
			n[t.gap],
			r[t.padding],
			i[t.width]
		].filter(Boolean));
		return (t, n) => (K(), Ui(gr(e.as), { class: O(a.value) }, {
			default: B(() => [xr(t.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), _s = /* @__PURE__ */ Wn({
	__name: "AppGrid",
	props: {
		as: { default: "section" },
		columns: { default: "two" },
		gap: { default: "md" }
	},
	setup(e) {
		let t = e, n = {
			one: "tw:grid-cols-1",
			two: "tw:grid-cols-1 tw:md:grid-cols-2",
			three: "tw:grid-cols-1 tw:md:grid-cols-2 tw:xl:grid-cols-3"
		}, r = {
			none: "",
			sm: "tw:gap-2",
			md: "tw:gap-4",
			lg: "tw:gap-6"
		}, i = Ta(() => [
			"tw:grid",
			n[t.columns],
			r[t.gap]
		].filter(Boolean));
		return (t, n) => (K(), Ui(gr(e.as), { class: O(i.value) }, {
			default: B(() => [xr(t.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), vs = { class: "tw:dui-badge tw:dui-badge-soft tw:dui-badge-sm" }, ys = /* @__PURE__ */ Wn({
	__name: "DemoComponentsApp",
	setup(e) {
		let t = us();
		return (e, n) => (K(), Ui(gs, { width: "standard" }, {
			default: B(() => [Y(hs, {
				title: "AppCard",
				treatment: "border"
			}, {
				default: B(() => [...n[0] ||= [J("p", null, " A generic Vue wrapper for Daisy's card component. These examples show the supported props and slots without adding app-specific behavior. ", -1)]]),
				_: 1
			}), Y(_s, {
				columns: "two",
				"aria-label": "AppCard examples"
			}, {
				default: B(() => [(K(!0), q(W, null, yr(I(t).cardDemos, (e) => (K(), Ui(hs, na({ key: e.title }, { ref_for: !0 }, e.props), br({
					default: B(() => [J("p", null, k(e.body), 1)]),
					_: 2
				}, [e.headerBadge ? {
					name: "header",
					fn: B(() => [J("span", null, k(e.title), 1), J("span", vs, k(e.headerBadge), 1)]),
					key: "0"
				} : void 0, e.actions ? {
					name: "actions",
					fn: B(() => [(K(!0), q(W, null, yr(e.actions, (e) => (K(), q("button", {
						key: e,
						class: "tw:dui-btn tw:dui-btn-sm",
						type: "button"
					}, k(e), 1))), 128))]),
					key: "1"
				} : void 0]), 1040))), 128))]),
				_: 1
			})]),
			_: 1
		}));
	}
}), Z = "fvtt-wfrp-drowsy-content", bs = "Drowsy's WFRP4e Custom Content", xs = class extends foundry.applications.api.ApplicationV2 {
	#e;
	getVueProps() {}
	async _renderHTML(e, t) {
		let n = document.createElement("div");
		return n.classList.add("fvtt-wfrp-drowsy-content-root"), n.dataset.theme = "fvtt-wfrp-drowsy-content", n;
	}
	_replaceHTML(e, t, n) {
		this.unmountVue(), t.classList.add("fvtt-wfrp-drowsy-content-app"), t.replaceChildren(e), this.#e = Do(this.getVueComponent(), this.getVueProps() ?? {}), this.#e.use(Jo()), this.#e.mount(e);
	}
	async _preClose(e) {
		this.unmountVue(), await super._preClose(e);
	}
	unmountVue() {
		this.#e?.unmount(), this.#e = void 0;
	}
}, Ss = class extends xs {
	static DEFAULT_OPTIONS = {
		id: `${Z}-demo-components`,
		tag: "section",
		window: {
			icon: "fa-solid fa-cubes",
			resizable: !0,
			title: `${bs} Component Demo`
		},
		position: {
			height: "auto",
			width: 780
		}
	};
	getVueComponent() {
		return ys;
	}
}, Cs = cs("multi-attack", () => {
	let e = /* @__PURE__ */ Lt({
		attackModifier: 0,
		attackOptionId: "",
		attacks: 1,
		defenseModifier: 0,
		defenseOptionId: ""
	}), t = /* @__PURE__ */ qt(""), n = /* @__PURE__ */ qt(!1), r = /* @__PURE__ */ qt();
	function i(n) {
		Object.assign(e, n), t.value = "", r.value = void 0;
	}
	function a() {
		return { ...e };
	}
	return {
		configuration: e,
		error: t,
		getConfiguration: a,
		initialize: i,
		resolving: n,
		summary: r
	};
}), ws = { class: "tw:text-sm tw:opacity-75" }, Ts = {
	key: 0,
	class: "tw:dui-alert tw:dui-alert-error",
	role: "alert"
}, Es = {
	key: 1,
	class: "tw:dui-alert tw:dui-alert-success",
	role: "status"
}, Ds = { class: "tw:dui-fieldset tw:md:col-span-2" }, Os = { class: "tw:dui-fieldset" }, ks = { class: "tw:dui-fieldset-legend" }, As = ["label"], js = ["value"], Ms = { class: "tw:dui-fieldset" }, Ns = { class: "tw:dui-fieldset-legend" }, Ps = ["label"], Fs = ["value"], Is = { class: "tw:dui-fieldset" }, Ls = { class: "tw:dui-fieldset" }, Rs = ["disabled"], zs = /* @__PURE__ */ Wn({
	__name: "MultiAttackApp",
	props: {
		attackerName: {},
		attackOptions: {},
		defenderName: {},
		defenseOptions: {},
		initialConfiguration: {},
		resolve: { type: Function }
	},
	setup(e) {
		let t = e, n = Cs();
		n.initialize(t.initialConfiguration);
		let r = Ta(() => o(t.attackOptions)), i = Ta(() => o(t.defenseOptions));
		async function a() {
			n.resolving = !0, n.error = "";
			try {
				n.summary = await t.resolve(n.getConfiguration());
			} catch (e) {
				n.error = e instanceof Error ? e.message : String(e);
			} finally {
				n.resolving = !1;
			}
		}
		function o(e) {
			return Object.entries(e.reduce((e, t) => ((e[t.group] ??= []).push(t), e), {}));
		}
		return (t, o) => (K(), Ui(gs, {
			as: "form",
			width: "full",
			onSubmit: Co(a, ["prevent"])
		}, {
			default: B(() => [
				J("header", null, [o[5] ||= J("h1", { class: "tw:text-2xl tw:font-semibold" }, "Resolve Multiple Attacks", -1), J("p", ws, " Stage one attack through WFRP’s standard roll dialog, repeat it against " + k(e.defenderName) + ", then post one summary card with native damage actions. ", 1)]),
				I(n).error ? (K(), q("div", Ts, [J("span", null, k(I(n).error), 1)])) : Qi("", !0),
				I(n).summary ? (K(), q("div", Es, [J("span", null, " Posted " + k(I(n).summary.results.length) + " results: " + k(I(n).summary.attackWins) + " attack wins, " + k(I(n).summary.defenseWins) + " defense wins, and " + k(I(n).summary.totalDamage) + " potential damage. Apply individual hits or all remaining damage from the chat card. ", 1)])) : Qi("", !0),
				Y(hs, {
					size: "sm",
					title: `${e.attackerName} → ${e.defenderName}`,
					treatment: "border"
				}, {
					actions: B(() => [J("button", {
						class: "tw:dui-btn tw:dui-btn-primary tw:dui-btn-sm",
						disabled: I(n).resolving,
						type: "submit"
					}, k(I(n).resolving ? "Staging and resolving…" : "Stage Attack and Resolve"), 9, Rs)]),
					default: B(() => [Y(_s, {
						columns: "two",
						gap: "sm"
					}, {
						default: B(() => [
							J("fieldset", Ds, [
								o[6] ||= J("legend", { class: "tw:dui-fieldset-legend" }, "Number of identical attacks", -1),
								o[7] ||= J("label", {
									class: "tw:dui-label",
									for: "multi-attack-count"
								}, "Attacks", -1),
								V(J("input", {
									id: "multi-attack-count",
									"onUpdate:modelValue": o[0] ||= (e) => I(n).configuration.attacks = e,
									class: "tw:dui-input tw:dui-input-sm tw:w-full",
									max: "100",
									min: "1",
									required: "",
									step: "1",
									type: "number"
								}, null, 512), [[
									_o,
									I(n).configuration.attacks,
									void 0,
									{ number: !0 }
								]]),
								o[8] ||= J("p", { class: "tw:dui-label" }, "Up to 100 opposed Tests can be resolved in one batch.", -1)
							]),
							J("fieldset", Os, [
								J("legend", ks, k(e.attackerName) + " attacks with", 1),
								o[9] ||= J("label", {
									class: "tw:dui-label",
									for: "multi-attack-option"
								}, "Test option", -1),
								V(J("select", {
									id: "multi-attack-option",
									"onUpdate:modelValue": o[1] ||= (e) => I(n).configuration.attackOptionId = e,
									class: "tw:dui-select tw:dui-select-sm tw:w-full"
								}, [(K(!0), q(W, null, yr(r.value, ([e, t]) => (K(), q("optgroup", {
									key: e,
									label: e
								}, [(K(!0), q(W, null, yr(t, (e) => (K(), q("option", {
									key: e.id,
									value: e.id
								}, k(e.label), 9, js))), 128))], 8, As))), 128))], 512), [[vo, I(n).configuration.attackOptionId]])
							]),
							J("fieldset", Ms, [
								J("legend", Ns, k(e.defenderName) + " responds with", 1),
								o[10] ||= J("label", {
									class: "tw:dui-label",
									for: "multi-defense-option"
								}, "Test option", -1),
								V(J("select", {
									id: "multi-defense-option",
									"onUpdate:modelValue": o[2] ||= (e) => I(n).configuration.defenseOptionId = e,
									class: "tw:dui-select tw:dui-select-sm tw:w-full"
								}, [(K(!0), q(W, null, yr(i.value, ([e, t]) => (K(), q("optgroup", {
									key: e,
									label: e
								}, [(K(!0), q(W, null, yr(t, (e) => (K(), q("option", {
									key: e.id,
									value: e.id
								}, k(e.label), 9, Fs))), 128))], 8, Ps))), 128))], 512), [[vo, I(n).configuration.defenseOptionId]])
							]),
							J("fieldset", Is, [
								o[11] ||= J("legend", { class: "tw:dui-fieldset-legend" }, "Attack dialog starting modifier", -1),
								o[12] ||= J("label", {
									class: "tw:dui-label",
									for: "multi-attack-modifier"
								}, "Starting modifier", -1),
								V(J("input", {
									id: "multi-attack-modifier",
									"onUpdate:modelValue": o[3] ||= (e) => I(n).configuration.attackModifier = e,
									class: "tw:dui-input tw:dui-input-sm tw:w-full",
									required: "",
									step: "1",
									type: "number"
								}, null, 512), [[
									_o,
									I(n).configuration.attackModifier,
									void 0,
									{ number: !0 }
								]])
							]),
							J("fieldset", Ls, [
								o[13] ||= J("legend", { class: "tw:dui-fieldset-legend" }, "Response starting modifier", -1),
								o[14] ||= J("label", {
									class: "tw:dui-label",
									for: "multi-defense-modifier"
								}, "Starting modifier", -1),
								V(J("input", {
									id: "multi-defense-modifier",
									"onUpdate:modelValue": o[4] ||= (e) => I(n).configuration.defenseModifier = e,
									class: "tw:dui-input tw:dui-input-sm tw:w-full",
									required: "",
									step: "1",
									type: "number"
								}, null, 512), [[
									_o,
									I(n).configuration.defenseModifier,
									void 0,
									{ number: !0 }
								]])
							])
						]),
						_: 1
					}), o[15] ||= J("div", {
						class: "tw:dui-alert tw:dui-alert-info",
						role: "note"
					}, [J("span", null, " Resolve opens WFRP’s attack dialog once. Its range, difficulty, talent/effect modifiers, ammunition choice, and other selections are staged for every attack. WFRP recomputes the selected response and opposed effects for each result; ordinary roll cards stay hidden. ")], -1)]),
					_: 1
				}, 8, ["title"])
			]),
			_: 1
		}));
	}
}), Bs = .5, Vs = .25, Hs = 2.5, Us = .05, Ws = {
	tiny: 10,
	ltl: 5,
	sml: 5,
	avg: 5,
	lrg: 3,
	enor: 1,
	mnst: 1
}, Gs = {
	tiny: "Tiny",
	ltl: "Little",
	sml: "Small",
	avg: "Average",
	lrg: "Large",
	enor: "Enormous",
	mnst: "Monstrous"
}, Ks = {
	tiny: .3,
	ltl: .5,
	sml: .8,
	avg: 1,
	lrg: 2,
	enor: 3,
	mnst: 4
}, qs = {
	tiny: 1,
	ltl: 1,
	sml: 1,
	avg: 1,
	lrg: 2,
	enor: 3,
	mnst: 4
}, Js = {
	tiny: [
		[1, "tiny"],
		[20, "ltl"],
		[40, "sml"],
		[80, "avg"],
		[160, "lrg"],
		[480, "enor"],
		[1920, "mnst"]
	],
	ltl: [
		[1, "ltl"],
		[10, "sml"],
		[20, "avg"],
		[40, "lrg"],
		[120, "enor"],
		[480, "mnst"]
	],
	sml: [
		[1, "sml"],
		[10, "avg"],
		[20, "lrg"],
		[60, "enor"],
		[240, "mnst"]
	],
	avg: [
		[1, "avg"],
		[10, "lrg"],
		[30, "enor"],
		[120, "mnst"]
	],
	lrg: [
		[1, "lrg"],
		[9, "enor"],
		[36, "mnst"]
	],
	enor: [[1, "enor"], [4, "mnst"]],
	mnst: [[1, "mnst"]]
};
function Ys(e, t) {
	if (t === 0) return e;
	let n = e;
	for (let [r, i] of Js[e]) {
		if (t < r) break;
		n = i;
	}
	return n;
}
//#endregion
//#region src/functions/unit/derive/state.ts
function Xs(e, t) {
	let n = e.wounds * e.startingIndividuals, r = Math.min(Math.max(t, 0), n), i = Math.ceil(r / e.wounds), a = Ws[e.size], o = Math.ceil(i / a), s = Math.max(o - 1, 0), c = Ys(e.size, i);
	return {
		additionalRanks: s,
		attacks: i === 0 ? 0 : e.attacks + s,
		currentIndividuals: i,
		currentWounds: r,
		destroyed: i === 0,
		maximumWounds: n,
		rankBonusSL: s,
		rankIncrement: a,
		ranks: o,
		size: c,
		source: e,
		turningCost: Math.min(qs[c], e.movement)
	};
}
//#endregion
//#region src/functions/unit/is-unit-size.ts
var Zs = [
	"tiny",
	"ltl",
	"sml",
	"avg",
	"lrg",
	"enor",
	"mnst"
];
function Qs(e) {
	return typeof e == "string" && Zs.includes(e);
}
//#endregion
//#region src/functions/unit/parse-unit-count.ts
function $s(e) {
	let t = typeof e == "number" ? e : Number(String(e).trim());
	if (!(!Number.isInteger(t) || t < 1)) return t;
}
//#endregion
//#region src/module/unit/document-state.ts
var ec = `flags.${Z}.unit`, tc = 1, nc = 0;
function rc(e) {
	let t = e.flags[Z];
	if (!oc(t)) return;
	let n = t.unit;
	if (!oc(n) || n.schemaVersion !== 1) return;
	let r = n.source;
	if (!oc(r) || !Qs(r.size)) return;
	let i = Number(r.attacks), a = r.individualTokenRotation === void 0 ? nc : Number(r.individualTokenRotation), o = r.individualTokenScale === void 0 ? tc : Number(r.individualTokenScale), s = r.lockRotation, c = Number(r.movement), l = Number(r.wounds), u = r.tokenImage, d = sc(r.tokenGeometry);
	if (!(!Number.isInteger(i) || i < 1 || !Number.isFinite(a) || !Number.isFinite(o) || o < .25 || o > 2.5 || typeof s != "boolean" || !Number.isFinite(c) || c < 0 || !Number.isFinite(l) || l <= 0 || typeof u != "string" || r.tokenGeometry !== void 0 && !d)) return {
		schemaVersion: 1,
		source: {
			attacks: i,
			individualTokenRotation: a,
			individualTokenScale: o,
			lockRotation: s,
			movement: c,
			size: r.size,
			...d ? { tokenGeometry: d } : {},
			tokenImage: u,
			wounds: l
		}
	};
}
function ic(e) {
	let t = e.flags[Z];
	return e.type === "trait" && oc(t) && oc(t.unit);
}
function ac(e) {
	return Array.from(e.items).find(ic);
}
function Q(e) {
	let t = ac(e);
	if (!t || t.system.enabled === !1) return;
	let n = rc(t), r = $s(t.system.specification.value);
	if (!(!n || !r)) return Xs({
		...n.source,
		startingIndividuals: r
	}, e.system.status.wounds.value);
}
function oc(e) {
	return typeof e == "object" && !!e;
}
function sc(e) {
	if (!oc(e)) return;
	let t = Number(e.height), n = Number(e.scaleX), r = Number(e.scaleY), i = Number(e.width);
	if (!(!Number.isFinite(t) || t <= 0 || !Number.isFinite(n) || !Number.isFinite(r) || !Number.isFinite(i) || i <= 0)) return {
		height: t,
		scaleX: n,
		scaleY: r,
		width: i
	};
}
//#endregion
//#region src/module/multi-attack/chat.ts
async function cc(e) {
	let t = await lc(e);
	await ChatMessage.create({
		content: t,
		flags: { [Z]: { multiAttack: e } },
		speaker: { alias: `${e.attackerName} → ${e.defenderName}` }
	});
}
async function lc(e) {
	return foundry.applications.handlebars.renderTemplate(`modules/${Z}/templates/multi-attack/chat-card.hbs`, e);
}
//#endregion
//#region src/module/multi-attack/options.ts
var uc = {
	ag: "Agility",
	bs: "Ballistic Skill",
	dex: "Dexterity",
	fel: "Fellowship",
	i: "Initiative",
	int: "Intelligence",
	s: "Strength",
	t: "Toughness",
	wp: "Willpower",
	ws: "Weapon Skill"
}, dc = {
	skill: "Skills",
	trait: "Combat Traits",
	weapon: "Weapons"
};
function fc(e, t = "attack") {
	let n = Array.from(e.items).filter(vc).map((e) => ({
		group: dc[e.type] ?? "Other",
		id: `${e.type}:${e.id}`,
		kind: e.type,
		label: e.name
	})).sort(yc), r = Object.entries(gc()).map(([e, t]) => ({
		group: "Characteristics",
		id: `characteristic:${e}`,
		kind: "characteristic",
		label: t
	}));
	if (t === "attack") return [...n, ...r];
	let i = _c(), a = n.find((e) => e.kind === "skill" && e.label === i);
	return [
		{
			group: "Responses",
			id: "unopposed",
			kind: "unopposed",
			label: "Unopposed"
		},
		...a ? [{
			...a,
			group: "Responses"
		}] : [],
		...n.filter((e) => e !== a),
		...r
	];
}
function pc(e, t) {
	if (t === "unopposed") return {
		id: t,
		kind: "unopposed",
		label: "Unopposed"
	};
	let [n, r] = t.split(":");
	if (n === "characteristic" && r && r in gc()) return {
		id: t,
		key: r,
		kind: n,
		label: gc()[r] ?? r
	};
	if (!r || ![
		"skill",
		"trait",
		"weapon"
	].includes(n ?? "")) throw Error(`Unsupported Test option: ${t}.`);
	let i = Array.from(e.items).find((e) => e.id === r && e.type === n);
	if (!i || !vc(i)) throw Error(`${e.name} no longer has the selected Test option.`);
	return {
		id: t,
		item: i,
		kind: n,
		label: i.name
	};
}
function mc(e) {
	return (e.find((e) => e.kind === "weapon") ?? e.find((e) => e.kind === "trait") ?? e[0])?.id ?? "";
}
function hc(e) {
	let t = _c();
	return (e.find((e) => e.kind === "skill" && e.label === t) ?? e.find((e) => e.kind === "weapon") ?? e.find((e) => e.kind === "unopposed") ?? e.find((e) => e.id === "characteristic:ws") ?? e[0])?.id ?? "";
}
function gc() {
	return game?.wfrp4e?.config.characteristics ?? uc;
}
function _c() {
	return game?.i18n?.localize("NAME.Dodge") ?? "Dodge";
}
function vc(e) {
	return e.type === "skill" || e.type === "weapon" || e.type === "trait" && !!e.system.rollable?.value;
}
function yc(e, t) {
	let n = [
		"Weapons",
		"Combat Traits",
		"Skills"
	];
	return n.indexOf(e.group) - n.indexOf(t.group) || e.label.localeCompare(t.label);
}
//#endregion
//#region src/functions/multi-attack/summarize.ts
function bc({ attackerName: e, attackOptionLabel: t, defenderName: n, defenseOptionLabel: r, results: i }) {
	return {
		attackCriticals: xc(i, "attack"),
		attackerName: e,
		attackOptionLabel: t,
		attackWins: i.filter((e) => e.winner === "attacker").length,
		defenseCriticals: xc(i, "defense"),
		defenderName: n,
		defenseOptionLabel: r,
		defenseWins: i.filter((e) => e.winner === "defender").length,
		damageApplicationsAvailable: i.filter((e) => e.canApplyDamage).length,
		results: i,
		totalDamage: i.reduce((e, t) => e + (t.damage ?? 0), 0)
	};
}
function xc(e, t) {
	return e.reduce((e, n) => e + n[t].tables.filter((e) => e.key.startsWith("crit")).length, 0);
}
//#endregion
//#region src/module/multi-attack/map-result.ts
function Sc(e, t, n = !1) {
	let r = t.result.winner;
	if (!r) throw Error(`Opposed Test ${e} has no winner.`);
	let i = Cc(t.attackerTest), a = Cc(t.defenderTest), o = Tc(t.result.damage?.value), s = t.result.hitloc?.value;
	return {
		attack: i,
		...r === "attacker" && o !== void 0 ? { canApplyDamage: !0 } : {},
		defense: a,
		index: e,
		netSL: i.sl - a.sl,
		opposedTestData: foundry.utils.deepClone(t.data),
		...n ? { unopposed: !0 } : {},
		winner: r,
		...o === void 0 ? {} : { damage: o },
		...s ? { hitLocation: s } : {}
	};
}
function Cc(e) {
	let t = e.result;
	return {
		description: t.description ?? "",
		roll: Tc(t.roll) ?? 0,
		sl: Tc(t.SL) ?? 0,
		tables: Object.values(t.tables ?? {}).flatMap(wc),
		target: Tc(t.target) ?? 0
	};
}
function wc(e) {
	return !e.key || !e.label ? [] : [{
		key: e.key,
		label: e.label,
		...Number.isFinite(e.modifier) ? { modifier: e.modifier } : {}
	}];
}
function Tc(e) {
	let t = Number(e);
	return Number.isFinite(t) ? t : void 0;
}
//#endregion
//#region src/module/multi-attack/opposed-test.ts
var Ec = { modifiers: {
	attacker: {
		SL: 0,
		target: 0
	},
	defender: {
		SL: 0,
		target: 0
	},
	message: []
} };
async function Dc(e, t, n) {
	let r = CONFIG.ChatMessage.dataModels.opposed;
	if (!r) throw Error("The WFRP4e opposed Test model is unavailable.");
	let i = new r({ opposedTestData: {
		attackerTestData: e.data,
		...n ? { defenderTestData: n.data } : {},
		opposeResult: foundry.utils.deepClone(Ec)
	} }).opposedTest;
	if (n || i.createUnopposedDefender(t), i.attackerTest.renderRollCard = async () => void 0, i.defenderTest.renderRollCard = async () => void 0, !await i.evaluate() || !i.result.winner) throw Error("WFRP4e could not evaluate an opposed Test.");
	return i;
}
//#endregion
//#region src/module/multi-attack/setup-test.ts
async function Oc({ actor: e, attackerToken: t, modifier: n, option: r, target: i, type: a }) {
	let o = () => Mc({
		actor: e,
		modifier: n,
		option: r,
		type: a,
		...t ? { attackerToken: t } : {},
		...i ? { target: i } : {}
	}, !1);
	return t ? Ic(e, t, o) : o();
}
async function kc(e) {
	let t = game?.wfrp4e?.rolls?.TestWFRP;
	if (!t) throw Error("The WFRP4e Test recreation API is unavailable.");
	let n = t.recreate(foundry.utils.deepClone(e.data));
	return await Nc(n), n;
}
async function Ac(e) {
	return Pc(e.actor, e.attackerTest, async () => {
		let t = await Mc(e, !0);
		return await Nc(t), t;
	});
}
async function jc(e, t) {
	await Pc(e, t, async () => {
		let n = Fc(t);
		await Promise.all(e.runScripts?.("targeted", {
			attacker: n,
			test: t
		}) ?? []);
	});
}
async function Mc({ actor: e, attackerToken: t, modifier: n, option: r, target: i, type: a }, o) {
	let s = {
		defending: a === "defense",
		fields: { modifier: n },
		skipDialog: o,
		skipTargets: a === "defense" || !i
	};
	a === "attack" && t && (s.speaker = e.speakerData(t)), a === "attack" && i && (s.targets = [i]);
	let c;
	if (r.kind === "characteristic" && r.key ? c = await e.setupCharacteristic(r.key, s) : r.kind === "skill" && r.item ? c = await e.setupSkill(r.item, s) : r.kind === "trait" && r.item ? c = await e.setupTrait(r.item, s) : r.kind === "weapon" && r.item && (c = await e.setupWeapon(r.item, s)), !c) throw Error(`${e.name} could not prepare ${r.label}.`);
	return c;
}
async function Nc(e) {
	e.renderRollCard = async () => void 0, e.handleOpposed = async () => void 0, await e.roll();
}
async function Pc(e, t, n) {
	let r = e, i = Object.getOwnPropertyDescriptor(r, "attacker"), a = Object.getOwnPropertyDescriptor(r, "isOpposing");
	Object.defineProperties(r, {
		attacker: {
			configurable: !0,
			value: Fc(t)
		},
		isOpposing: {
			configurable: !0,
			value: !0
		}
	});
	try {
		return await n();
	} finally {
		Lc(r, "attacker", i), Lc(r, "isOpposing", a);
	}
}
function Fc(e) {
	let t = e.context.chatOptions, n = t && typeof t == "object" && "speaker" in t ? t.speaker : e.context.speaker;
	return {
		img: e.actor.img,
		messageId: "",
		speaker: n,
		test: e
	};
}
async function Ic(e, t, n) {
	if (e.getActiveTokens()[0] === t) return n();
	let r = e, i = Object.getOwnPropertyDescriptor(r, "getActiveTokens");
	Object.defineProperty(r, "getActiveTokens", {
		configurable: !0,
		value: () => [t]
	});
	try {
		return await n();
	} finally {
		Lc(r, "getActiveTokens", i);
	}
}
function Lc(e, t, n) {
	n ? Object.defineProperty(e, t, n) : delete e[t];
}
//#endregion
//#region src/module/multi-attack/resolve.ts
async function Rc(e) {
	Bc(e);
	let t = pc(e.attacker, e.attackOptionId), n = pc(e.defender, e.defenseOptionId), r = [], i = await Oc({
		actor: e.attacker,
		modifier: e.attackModifier,
		option: t,
		type: "attack",
		...e.attackerToken ? { attackerToken: e.attackerToken } : {},
		...e.target ? { target: e.target } : {}
	});
	for (let t = 1; t <= e.attacks; t += 1) {
		let a = await kc(i);
		await jc(e.defender, a);
		let o = n.kind === "unopposed" ? void 0 : await Ac({
			actor: e.defender,
			attackerTest: a,
			modifier: e.defenseModifier,
			option: n,
			type: "defense"
		}), s = await Dc(a, e.defender, o);
		r.push(Sc(t, s, n.kind === "unopposed"));
	}
	return bc({
		attackerName: e.attacker.name,
		attackOptionLabel: t.label,
		defenderName: e.defender.name,
		defenseOptionLabel: n.label,
		results: r
	});
}
async function zc(e) {
	let t = Hc(e.attackerToken), n = Hc(e.target);
	return Rc({
		attackModifier: e.attackModifier,
		attacker: Vc(e.attacker, "attacker"),
		...t ? { attackerToken: t } : {},
		attackOptionId: e.attackOptionId,
		attacks: e.attacks,
		defender: Vc(e.defender, "defender"),
		defenseModifier: e.defenseModifier,
		defenseOptionId: e.defenseOptionId,
		...n ? { target: n } : {}
	});
}
function Bc(e) {
	if (!Number.isInteger(e.attacks) || e.attacks < 1 || e.attacks > 100) throw Error("Attacks must be a whole number between 1 and 100.");
	if (!Number.isFinite(e.attackModifier) || !Number.isFinite(e.defenseModifier)) throw Error("Test modifiers must be finite numbers.");
}
function Vc(e, t) {
	if (!e || typeof e != "object" || !("items" in e) || !("setupCharacteristic" in e)) throw Error(`A WFRP4e ${t} Actor is required.`);
	return e;
}
function Hc(e) {
	if (!(!e || typeof e != "object" || !("actor" in e) || !("document" in e))) return e;
}
//#endregion
//#region src/module/apps/multi-attack/MultiAttackApplication.ts
var Uc = class extends xs {
	static DEFAULT_OPTIONS = {
		id: "fvtt-wfrp-drowsy-content-multi-attack",
		position: {
			height: "auto",
			width: 680
		},
		window: {
			resizable: !0,
			title: "Resolve Multiple Attacks"
		}
	};
	#e;
	constructor(e) {
		super({ id: `fvtt-wfrp-drowsy-content-multi-attack-${e.attacker.id}` }), this.#e = e;
	}
	getVueComponent() {
		return zs;
	}
	getVueProps() {
		let { attacker: e, attackerToken: t, defender: n, target: r } = this.#e, i = fc(e), a = fc(n, "defense");
		if (i.length === 0 || a.length === 0) throw Error("Both Actors need at least one supported Test option.");
		return {
			attackerName: e.name,
			attackOptions: i,
			defenderName: n.name,
			defenseOptions: a,
			initialConfiguration: {
				attackModifier: 0,
				attackOptionId: mc(i),
				attacks: Math.max(1, Q(e)?.attacks ?? 1),
				defenseModifier: 0,
				defenseOptionId: hc(a)
			},
			resolve: async (i) => {
				let a = await Rc({
					...i,
					attacker: e,
					...t ? { attackerToken: t } : {},
					defender: n,
					...r ? { target: r } : {}
				});
				return await cc(a), a;
			}
		};
	}
};
//#endregion
//#region src/module/multi-attack/selection.ts
function Wc(e, t) {
	let n = canvas?.tokens.controlled ?? [], r = Array.from(game?.user?.targets ?? []), i = Kc(e), a = n.length === 1 ? n[0] : void 0, o = Gc(e) ?? Gc(a?.actor);
	if (!o) throw Error("Select one attacker token or pass an attacker Actor.");
	let s = i ?? (a?.actor === o ? a : void 0) ?? qc(o), c = Kc(t) ?? (r.length === 1 ? r[0] : void 0), l = Gc(t) ?? c?.actor;
	if (!l) throw Error("Target one defender token or pass a defender Actor.");
	if (s && c && Jc(s, c) || (!s || !c) && o === l) throw Error("Attacker and defender must be different Actors.");
	return {
		attacker: o,
		defender: l,
		...s ? { attackerToken: s } : {},
		...c ? { target: c } : {}
	};
}
function Gc(e) {
	if (!(!e || typeof e != "object")) return "actor" in e ? Gc(e.actor) : "setupCharacteristic" in e && "items" in e ? e : void 0;
}
function Kc(e) {
	if (!(!e || typeof e != "object" || !("actor" in e) || !("document" in e))) return e;
}
function qc(e) {
	let t = e.getActiveTokens();
	return t.length === 1 ? t[0] : void 0;
}
function Jc(e, t) {
	if (e === t || e.document === t.document) return !0;
	let n = e.document.parent?.id, r = t.document.parent?.id;
	return e.document.id === t.document.id && (!n || !r || n === r);
}
//#endregion
//#region src/module/unit/effect-api.ts
function Yc(e, t) {
	let n = Q(e);
	n && (t.size = n.size);
}
function Xc(e, t) {
	let n = Q(e);
	n && (t.wounds = n.maximumWounds);
}
function Zc(e) {
	let t = e;
	return rl(t) ? "hidden" : il(t) ? "automatic" : al(t) ? ol(t) ? "automatic" : "optional" : "hidden";
}
function Qc(e, t) {
	return !!(Q(e)?.rankBonusSL && Zc(t) !== "hidden");
}
function $c(e, t) {
	return !!(Q(e)?.rankBonusSL && Zc(t) === "automatic");
}
function el(e, t) {
	let n = Q(e);
	if (!n || n.rankBonusSL < 1 || Zc(t) === "hidden") return;
	let r = t.fields, i = Number(r.successBonus);
	r.successBonus = (Number.isFinite(i) ? i : 0) + n.rankBonusSL;
}
var tl = el;
function nl(e) {
	return Q(e);
}
function rl(e) {
	return !!(e.context?.defending || e.actor?.isOpposing || e.actor?.attacker);
}
function il(e) {
	return !!(e.weapon || e.type === "weapon" || e.trait?.system?.rollable?.damage);
}
function al(e) {
	return e.type !== "characteristic" && e.type !== "skill" ? !1 : (e.fields.characteristic ?? e.skill?.system?.characteristic?.value ?? e.skill?.system?.characteristic?.key ?? e.characteristic) === "fel";
}
function ol(e) {
	if (e.type !== "skill") return !1;
	let t = (typeof game > "u" ? void 0 : game?.i18n?.localize("NAME.Leadership")) || "Leadership";
	return [e.skill?.name, e.skill?.baseName].some((e) => e?.localeCompare(t, void 0, { sensitivity: "base" }) === 0);
}
//#endregion
//#region src/module/api/create-module-api.ts
function sl() {
	return {
		multiAttack: {
			getOptions(e, t = "attack") {
				return fc(e, t);
			},
			async open(e, t) {
				await new Uc(Wc(e, t)).render(!0);
			},
			postSummary: cc,
			resolve: zc
		},
		async openDemoComponents() {
			await new Ss().render(!0);
		},
		openPreviewNotice() {
			console.log("Drowsy's WFRP4e Custom Content API is available.");
		},
		unit: {
			applyAttackBonus: tl,
			applyRankBonus: el,
			applySize: Yc,
			applyWounds: Xc,
			getState: nl,
			shouldActivateRankBonus: $c,
			shouldShowRankBonus: Qc
		}
	};
}
//#endregion
//#region src/module/api/register-module-api.ts
function cl() {
	if (!game) throw Error("Foundry game global is unavailable during module API registration.");
	let e = game.modules.get(Z);
	if (!e) throw Error(`Foundry module registry entry was not found for ${Z}.`);
	e.api = sl();
}
//#endregion
//#region src/module/bardic-magic/register-bardic-magic.ts
var ll = "bardic", ul = "Bardic", dl = "<p>Each Bardic spell specifies the performance Skill used for its Casting and Channelling Tests. Bardic magic never causes a Miscast; criticals and fumbles otherwise resolve normally.</p>", fl = [
	"minormis",
	"nullminormis",
	"majormis",
	"nullmajormis",
	"catastrophicmis",
	"nullcatastrophicmis",
	"grimoiremiscast"
], pl = [
	"miscast",
	"nullminormis",
	"nullmajormis",
	"nullcatastrophicmis",
	"grimoiremiscast"
];
function ml() {
	let e = game?.wfrp4e?.config;
	e && (e.magicLores = {
		...e.magicLores ?? {},
		[ll]: ul
	}, e.magicWind = {
		...e.magicWind ?? {},
		[ll]: "None"
	}, e.loreEffectDescriptions = {
		...e.loreEffectDescriptions ?? {},
		[ll]: dl
	}, Hooks.on("wfrp4e:rollCastTest", (e) => {
		hl(e);
	}), Hooks.on("wfrp4e:rollChannelTest", (e) => {
		hl(e);
	}));
}
function hl(e) {
	let t = e.spell?.system?.lore?.value ?? e.item?.system?.lore?.value;
	if (!(Array.isArray(t) ? t : [t]).includes(ll) || !e.result) return !1;
	for (let t of fl) delete e.result[t];
	if (e.result.tables) for (let t of pl) delete e.result.tables[t];
	return e.result.tooltips && (e.result.tooltips.miscast = ""), !0;
}
//#endregion
//#region src/module/multi-attack/damage.ts
async function gl({ damageType: e, messageId: t, recreateOpposedTest: n, result: r }) {
	if (!r.canApplyDamage || r.damageApplied || !r.opposedTestData) throw Error(`Damage for attack ${r.index} is not available to apply.`);
	let i = n(r.opposedTestData), a = i.defenderTest.actor;
	if (!a.isOwner) throw Error("You do not have permission to apply damage to the defender.");
	i.attackerTest.context.messageId = t;
	let o = await a.applyDamage(null, {
		damageType: e,
		opposedTest: i
	});
	r.canApplyDamage = !1, r.damageApplied = !0, r.damageApplication = o ?? "<b>Damage applied.</b>";
}
//#endregion
//#region src/module/multi-attack/chat-actions.ts
var _l = "data-multi-attack-action", vl = /* @__PURE__ */ new Set();
function yl() {
	Hooks.on("renderChatMessageHTML", (...e) => {
		let t = e[0], n = e[1];
		!(n instanceof HTMLElement) || !El(t) || n.addEventListener("click", (e) => {
			bl(t, e);
		});
	});
}
async function bl(e, t) {
	let n = t.target instanceof Element ? t.target.closest(`[${_l}]`) : null;
	if (n && (t.preventDefault(), !vl.has(e.id))) {
		vl.add(e.id), n.setAttribute("disabled", "");
		try {
			let t = n.dataset.multiAttackAction;
			t === "apply-all-damage" ? await xl(e) : t === "apply-damage" && await xl(e, Number(n.dataset.resultIndex));
		} catch (e) {
			n.removeAttribute("disabled"), ui.notifications.error(e instanceof Error ? e.message : String(e));
		} finally {
			vl.delete(e.id);
		}
	}
}
async function xl(e, t) {
	if (t === void 0) {
		await Sl(e);
		return;
	}
	let n = Tl(e), r = n.results.find((e) => e.index === t);
	if (!r) throw Error(`Multiple-attack result ${t} is unavailable.`);
	await Cl(e, n, r), await wl(e, n);
}
async function Sl(e) {
	let t = Tl(e), n = t.results.filter((e) => e.canApplyDamage && !e.damageApplied).map((e) => e.index);
	for (let r of n) {
		let n = t.results.find((e) => e.index === r);
		!n || n.damageApplied || (await Cl(e, t, n), await wl(e, t));
	}
}
async function Cl(e, t, n) {
	if (!n.canApplyDamage || n.damageApplied || !n.opposedTestData) throw Error(`Damage for attack ${n.index} is not available to apply.`);
	let r = CONFIG.ChatMessage.dataModels.opposed;
	if (!r) throw Error("The WFRP4e opposed Test model is unavailable.");
	let i = game?.wfrp4e?.config?.DAMAGE_TYPE?.NORMAL;
	if (i === void 0) throw Error("The WFRP4e normal damage type is unavailable.");
	await gl({
		damageType: i,
		messageId: e.id,
		recreateOpposedTest: (e) => new r({ opposedTestData: foundry.utils.deepClone(e) }).opposedTest,
		result: n
	}), t.damageApplicationsAvailable = Math.max(0, t.damageApplicationsAvailable - 1);
}
async function wl(e, t) {
	await e.update({
		content: await lc(t),
		[`flags.${Z}.multiAttack`]: t
	});
}
function Tl(e) {
	let t = El(e);
	if (!t) throw Error("This multiple-attack summary is unavailable.");
	return foundry.utils.deepClone(t);
}
function El(e) {
	let t = e?.flags?.[Z];
	if (!(!t || typeof t != "object" || !("multiAttack" in t))) return t.multiAttack;
}
//#endregion
//#region src/module/patches/runtime.ts
function Dl(e, t) {
	if (!e) return !1;
	let n = e.version.split(".")[0];
	return t.some((t) => t.foundryMajorVersion === n && t.systemId === e.system.id && t.systemVersion === e.system.version);
}
function Ol(e, t, n) {
	let r = e.modules.get(t);
	return r?.active === !0 && r.version === n;
}
function kl(e, t, n) {
	if (Object.hasOwn(e, t)) throw Error(`${Z} | ${n} is already installed.`);
}
function Al(e, t) {
	Object.defineProperty(e, t, {
		configurable: !1,
		enumerable: !1,
		value: !0,
		writable: !1
	});
}
//#endregion
//#region src/module/patches/item-piles/sheet-class-scope.ts
var jl = `${Z}.compatibility.item-piles-sheet-class-scope`, Ml = "item-piles", Nl = "3.3.4", Pl = "wfrp4e-archives3.enterprise", Fl = "wfrp4e-archives3", Il = "enterprise", Ll = [{
	foundryMajorVersion: "14",
	systemId: "wfrp4e",
	systemVersion: "9.6.3"
}];
function Rl() {
	let e = game;
	if (!Dl(e, Ll) || !Ol(e, Ml, Nl)) return !1;
	let t = CONFIG.Actor.sheetClasses, n = t[Pl];
	if (!n) throw Error(`${Z} | Archives III Enterprise sheet-class scope is unavailable.`);
	if (kl(t, jl, "Item Piles sheet-class scope compatibility patch"), Object.hasOwn(t, Fl)) throw Error(`${Z} | Item Piles sheet-class compatibility scope already exists.`);
	return Object.defineProperty(t, Fl, {
		configurable: !1,
		enumerable: !1,
		value: Object.freeze({ [Il]: n }),
		writable: !1
	}), Al(t, jl), console.info(`${Z} | Applied Item Piles sheet-class scope compatibility patch for Item Piles ${Nl}.`), !0;
}
//#endregion
//#region src/module/patches/warhammer-lib/active-effect-schema.ts
var zl = `${Z}.compatibility.warhammer-active-effect-schema`, Bl = "warhammer-lib", Vl = "3.3.3", Hl = [{
	foundryMajorVersion: "14",
	systemId: "wfrp4e",
	systemVersion: "9.6.3"
}];
function Ul() {
	let e = game;
	if (!Dl(e, Hl) || !Ol(e, Bl, Vl)) return !1;
	let t = CONFIG.ActiveEffect.dataModels.base;
	if (!t) throw Error(`${Z} | WFRP Active Effect data model is unavailable.`);
	if (kl(t, zl, "Warhammer Active Effect schema compatibility patch"), t.schema.fields.changes) throw Error(`${Z} | WFRP Active Effect data model already defines the changes field.`);
	if (t.schema.extendFields(foundry.data.ActiveEffectTypeDataModel.defineSchema()), !t.schema.fields.changes) throw Error(`${Z} | Foundry Active Effect fields did not define the required changes field.`);
	return Al(t, zl), console.info(`${Z} | Applied Warhammer Active Effect schema compatibility patch for Warhammer Library ${Vl}.`), !0;
}
//#endregion
//#region src/module/patches/wfrp/armour-migration.ts
var Wl = `${Z}.compatibility.wfrp-armour-migration`, Gl = [{
	foundryMajorVersion: "14",
	systemId: "wfrp4e",
	systemVersion: "9.6.3"
}];
function Kl() {
	let e = game;
	if (!Dl(e, Gl)) return !1;
	let t = CONFIG.Item.dataModels.armour;
	if (!t) throw Error(`${Z} | WFRP armour data model is unavailable.`);
	let n = t.migrateData;
	kl(n, Wl, "Armour migration compatibility patch");
	let r = function(e) {
		return n.call(this, e), e;
	};
	return Al(r, Wl), t.migrateData = r, console.info(`${Z} | Applied armour migration compatibility patch for Foundry ${e.version} and WFRP ${e.system.version}.`), !0;
}
//#endregion
//#region src/module/patches/wfrp/roll-modes.ts
var ql = `${Z}.compatibility.wfrp-roll-modes`, Jl = [{
	foundryMajorVersion: "14",
	systemId: "wfrp4e",
	systemVersion: "9.6.3"
}];
function Yl() {
	let e = game;
	if (!Dl(e, Jl)) return !1;
	let t = e.wfrp4e?.config;
	if (!t) throw Error(`${Z} | WFRP runtime configuration is unavailable.`);
	return kl(t, ql, "WFRP roll-mode compatibility patch"), t.rollModes = CONFIG.ChatMessage.modes, Al(t, ql), console.info(`${Z} | Applied roll-mode compatibility patch for Foundry ${e.version} and WFRP ${e.system.version}.`), !0;
}
//#endregion
//#region src/module/song-magic/register-lore-of-song.ts
var Xl = "song", Zl = "Song", Ql = [
	"<p>Practitioners of the Lore of Song may use <strong>Entertain (Singing)</strong>, <strong>Perform (Dancing)</strong>, or <strong>Play (Instrument)</strong> in place of <strong>Channelling</strong> when channelling Lore of Song spells. This only applies to Channelling Tests, not Casting Tests. If a Career would grant <strong>Channelling (Any)</strong>, a character with the <strong>Arcane Magic (Song)</strong> Talent may instead select one of these Skills.</p>",
	"<p>Lore of Song spells may be cast with either <strong>Language (Magick)</strong> or <strong>Entertain (Singing)</strong>. When casting with <strong>Entertain (Singing)</strong>, the spell cannot score more SL than the caster's <strong>Language (Magick)</strong> Bonus, before any bonus SL are applied.</p>",
	"<p>When you successfully cast a Lore of Song spell using <strong>Entertain (Singing)</strong>, <em>your Song may inspire those around you</em>: you may grant 1 Advantage each to a number of targets up to your Fellowship Bonus.</p>",
	"<p>When you successfully cast a Lore of Song spell using <strong>Language (Magick)</strong>, <em>you find inspiration in your muse</em>: you regain 1 Resolve, up to your maximum.</p>"
].join("");
function $l() {
	let e = game?.wfrp4e?.config;
	e && (e.magicLores = {
		...e.magicLores ?? {},
		[Xl]: Zl
	}, e.loreEffectDescriptions = {
		...e.loreEffectDescriptions ?? {},
		[Xl]: Ql
	});
}
//#endregion
//#region src/functions/unit/validate-unit-configuration.ts
function eu(e) {
	let t = [];
	return (!Number.isInteger(e.startingIndividuals) || e.startingIndividuals < 1) && t.push("Starting individuals must be a positive whole number."), (!Number.isFinite(e.sourceWounds) || e.sourceWounds <= 0) && t.push("Source Wounds must be greater than zero."), (!Number.isInteger(e.sourceAttacks) || e.sourceAttacks < 1) && t.push("Source Attacks must be a positive whole number."), (!Number.isFinite(e.sourceMovement) || e.sourceMovement < 0) && t.push("Source Movement cannot be negative."), Qs(e.sourceSize) || t.push("Source Size is invalid."), (!Number.isFinite(e.individualTokenScale) || e.individualTokenScale < .25 || e.individualTokenScale > 2.5) && t.push("Individual token scale must be between 25% and 250%."), Number.isFinite(e.individualTokenRotation) || t.push("Starting rotation of images must be a finite number of degrees."), t;
}
//#endregion
//#region src/functions/unit/derive/wounds-after-reconfiguration.ts
function tu(e, t, n) {
	let r = Math.max(e - t, 0);
	return Math.max(n - r, 0);
}
//#endregion
//#region src/functions/unit/derive/token-geometry.ts
function nu(e) {
	let t = Ks[e];
	return t < 1 ? {
		height: 1,
		scale: t,
		width: 1
	} : {
		height: t,
		scale: 1,
		width: t
	};
}
//#endregion
//#region src/functions/unit/derive/source-token-geometry.ts
function ru(e) {
	let t = e.source.tokenGeometry, n = nu(e.source.size);
	return {
		height: t?.height ?? n.height,
		lockRotation: e.source.lockRotation,
		scaleX: t?.scaleX ?? n.scale,
		scaleY: t?.scaleY ?? n.scale,
		width: t?.width ?? n.width
	};
}
//#endregion
//#region src/module/unit/token-geometry.ts
var iu = "fvtt-wfrp-drowsy-content.unitTokenSync";
async function au(e) {
	let t = Q(e);
	if (!t) return;
	let n = nu(t.size);
	await su(e, {
		height: n.height,
		lockRotation: !1,
		"texture.scaleX": n.scale,
		"texture.scaleY": n.scale,
		width: n.width
	});
}
async function ou(e, t) {
	let n = ru(t);
	await su(e, {
		height: n.height,
		lockRotation: n.lockRotation,
		"texture.scaleX": n.scaleX,
		"texture.scaleY": n.scaleY,
		width: n.width
	});
}
async function su(e, t) {
	if (e.isToken && e.token) {
		await uu(e.token, t);
		return;
	}
	await Promise.all(e.getActiveTokens().map((e) => uu(e.document, t))), await e.update(Object.fromEntries(Object.entries(t).map(([e, t]) => [`prototypeToken.${e}`, t])), { [iu]: !0 });
}
function cu(e) {
	return !!e[iu];
}
async function lu(e, t, n, r) {
	game?.user?.id !== r || cu(n) || !du(t) || await au(e);
}
async function uu(e, t) {
	let n = t["texture.scaleX"];
	e.width === t.width && e.height === t.height && e.lockRotation === t.lockRotation && e.texture.scaleX === n && e.texture.scaleY === t["texture.scaleY"] || await e.update(t);
}
function du(e) {
	if ("system.status.wounds.value" in e) return !0;
	let t = e.system;
	if (typeof t != "object" || !t) return !1;
	let n = t.status;
	if (typeof n != "object" || !n) return !1;
	let r = n.wounds;
	return typeof r == "object" && !!r && "value" in r;
}
//#endregion
//#region src/functions/unit/derive/formation-layout.ts
function fu({ height: e, individuals: t, startX: n, startY: r, width: i }) {
	if (t < 1) return [];
	let a = Math.ceil(Math.sqrt(t)), o = Math.ceil(t / a), s = i / a, c = e / o;
	return Array.from({ length: t }, (e, t) => {
		let i = t % a, o = Math.floor(t / a);
		return {
			column: i,
			row: o,
			x: n + (i + .5) * s,
			y: r + (o + .5) * c
		};
	});
}
//#endregion
//#region src/functions/unit/derive/individual-token-size.ts
function pu({ availableHeight: e, availableWidth: t, currentSize: n, imageHeight: r, imageWidth: i, source: a }) {
	let o = nu(a.size), s = (a.tokenGeometry?.width ?? o.width) * Math.abs(a.tokenGeometry?.scaleX ?? o.scale), c = (a.tokenGeometry?.height ?? o.height) * Math.abs(a.tokenGeometry?.scaleY ?? o.scale), l = nu(n), u = l.width * l.scale, d = l.height * l.scale, f = s / u * t * a.individualTokenScale, p = c / d * e * a.individualTokenScale, m = i / r;
	return m > f / p ? {
		height: f / m,
		width: f
	} : {
		height: p,
		width: p * m
	};
}
//#endregion
//#region src/functions/unit/derive/rotation.ts
function mu(e) {
	return e * Math.PI / 180;
}
//#endregion
//#region src/module/unit/token-mosaic.ts
var $ = 512, hu = 26, gu = 22, _u = /* @__PURE__ */ new WeakMap(), vu = /* @__PURE__ */ new WeakMap();
async function yu(e) {
	let t = e.actor ? Q(e.actor) : void 0;
	if (!t) {
		xu(e);
		return;
	}
	let n = Tu(t), r = _u.get(e);
	if (r?.key === n) {
		e.mesh.texture = r.texture;
		return;
	}
	let i = (vu.get(e) ?? 0) + 1;
	vu.set(e, i);
	try {
		let a = await Cu(t);
		if (vu.get(e) !== i) {
			a.destroy(!0);
			return;
		}
		let o = r?.originalMeshTexture ?? e.mesh.texture;
		Su(e), e.mesh.texture = a, _u.set(e, {
			generation: i,
			key: n,
			originalMeshTexture: o,
			texture: a
		});
	} catch (n) {
		console.error(`Could not render Unit token mosaic from ${t.source.tokenImage}.`, n), vu.get(e) === i && Su(e);
	}
}
async function bu(e) {
	await Promise.all(e.getActiveTokens().map(yu));
}
function xu(e) {
	vu.set(e, (vu.get(e) ?? 0) + 1), Su(e);
}
function Su(e) {
	let t = _u.get(e);
	t && (e.mesh.texture = t.originalMeshTexture, t.texture.destroy(!0), _u.delete(e));
}
async function Cu(e) {
	let t = await Au(e.source.tokenImage), n = document.createElement("canvas");
	n.width = $, n.height = $;
	let r = n.getContext("2d");
	if (!r) throw Error("The browser did not provide a 2D canvas context.");
	return Eu(r), e.currentIndividuals > 0 ? wu(r, t, e) : Ou(r), Du(r), ku(r, e.currentIndividuals), PIXI.Texture.from(n);
}
function wu(e, t, n) {
	let r = n.currentIndividuals, i = $ - gu * 2, a = $ - gu * 2 - hu, o = fu({
		height: a,
		individuals: r,
		startX: gu,
		startY: 48,
		width: i
	}), s = pu({
		availableHeight: a,
		availableWidth: i,
		currentSize: n.size,
		imageHeight: t.naturalHeight,
		imageWidth: t.naturalWidth,
		source: n.source
	}), c = mu(n.source.individualTokenRotation);
	for (let n of o) e.save(), e.translate(n.x, n.y), e.rotate(c), e.drawImage(t, -s.width / 2, -s.height / 2, Math.max(s.width, .5), Math.max(s.height, .5)), e.restore();
}
function Tu(e) {
	let t = e.source.tokenGeometry;
	return [
		e.source.tokenImage,
		e.currentIndividuals,
		e.size,
		e.source.size,
		e.source.individualTokenRotation,
		e.source.individualTokenScale,
		t?.width,
		t?.height,
		t?.scaleX,
		t?.scaleY
	].join("|");
}
function Eu(e) {
	e.fillStyle = "rgba(33, 24, 19, 0.82)", e.fillRect(0, 0, $, $), e.strokeStyle = "rgba(217, 164, 79, 0.9)", e.lineWidth = 8, e.strokeRect(8, 8, $ - 16, $ - 16);
}
function Du(e) {
	e.fillStyle = "#d9a44f", e.beginPath(), e.moveTo($ / 2, 8), e.lineTo($ / 2 - 24, 38), e.lineTo(280, 38), e.closePath(), e.fill();
}
function Ou(e) {
	e.strokeStyle = "#782e22", e.lineCap = "round", e.lineWidth = 38, e.beginPath(), e.moveTo(130, 130), e.lineTo(382, 382), e.moveTo(382, 130), e.lineTo(130, 382), e.stroke();
}
function ku(e, t) {
	e.fillStyle = "rgba(33, 24, 19, 0.9)", e.fillRect($ - 114, $ - 60, 94, 40), e.fillStyle = "#f1e1ce", e.font = "bold 28px sans-serif", e.textAlign = "right", e.textBaseline = "middle", e.fillText(String(t), $ - 30, $ - 40);
}
function Au(e) {
	return new Promise((t, n) => {
		let r = new Image();
		r.crossOrigin = "anonymous", r.addEventListener("load", () => t(r), { once: !0 }), r.addEventListener("error", () => n(/* @__PURE__ */ Error(`Unable to load ${e}.`)), { once: !0 }), r.src = e;
	});
}
//#endregion
//#region src/module/unit/lifecycle.ts
var ju = `${Z}.unitUpdate`, Mu = `${Z}.previousUnitConfiguration`, Nu = `${Z}.managedUnitUpdate`;
function Pu(e) {
	if (!ic(e) || !e.parent) return;
	let t = e.parent;
	if (t.type !== "creature" && t.type !== "npc") return Wu("The Unit trait can only be added to Creature and NPC actors."), !1;
	if (ac(t)) return Wu(`${t.name} already has a Unit trait.`), !1;
	let n = $s(e.system.specification.value);
	if (!n) return Wu("A Unit must begin with a positive whole number of individuals."), !1;
	let r = t.system.details.size.value;
	if (!Qs(r)) return Wu(`Cannot create a Unit from unsupported source Size “${r}”.`), !1;
	let i = t.isToken && t.token ? t.token : t.prototypeToken, a = Number(t.system.details.move.value), o = Number(t.system.status.wounds.max), s = eu({
		individualTokenRotation: 180,
		individualTokenScale: Bs,
		sourceAttacks: 1,
		sourceMovement: a,
		sourceSize: r,
		sourceWounds: o,
		startingIndividuals: n
	});
	if (s.length > 0) return Wu(`Cannot form this Unit. ${s.join(" ")}`), !1;
	let c = {
		schemaVersion: 1,
		source: {
			attacks: 1,
			individualTokenRotation: 180,
			individualTokenScale: Bs,
			lockRotation: i.lockRotation,
			movement: a,
			size: r,
			tokenGeometry: {
				height: i.height,
				scaleX: i.texture.scaleX,
				scaleY: i.texture.scaleY,
				width: i.width
			},
			tokenImage: i.texture.src,
			wounds: o
		}
	};
	e.updateSource({ [ec]: c });
}
async function Fu(e, t) {
	if (!ic(e) || !e.parent || !Uu(t)) return;
	let n = rc(e), r = $s(e.system.specification.value);
	if (!n || !r) return;
	let i = n.source.wounds * r;
	await e.parent.update({
		"system.status.wounds.max": i,
		"system.status.wounds.value": i,
		"prototypeToken.lockRotation": !1
	}, { [ju]: !0 }), await au(e.parent), Gu(`${e.parent.name} formed a Unit of ${r} individuals.`);
}
function Iu(e, t, n) {
	if (!ic(e)) return;
	if (Hu(t)) return Wu("A Unit cannot be disabled. Delete the trait to restore its source creature."), !1;
	let r = Vu(t);
	if (!(r === void 0 && !Ru(t))) {
		if (r !== void 0 && !$s(r)) return Wu("A Unit must contain a positive whole number of starting individuals."), !1;
		n[Mu] = {
			count: $s(e.system.specification.value),
			stored: rc(e)
		};
	}
}
async function Lu(e, t, n, r) {
	if (!ic(e) || !e.parent) return;
	let i = Ru(t);
	if (!Uu(r)) {
		i && await bu(e.parent);
		return;
	}
	if (n[Nu] || Vu(t) === void 0 && !i) return;
	let a = n[Mu];
	if (!zu(a)) return;
	let o = a.count, s = $s(e.system.specification.value), c = rc(e);
	if (!s || !c) return;
	let l = a.stored.source.wounds * o, u = c.source.wounds * s;
	await e.parent.update({
		"system.status.wounds.max": u,
		"system.status.wounds.value": tu(l, e.parent.system.status.wounds.value, u)
	}, { [ju]: !0 }), await au(e.parent), i && await bu(e.parent);
}
function Ru(e) {
	if (ec in e || Object.keys(e).some((e) => e.startsWith(`${ec}.`))) return !0;
	let t = e.flags;
	if (typeof t != "object" || !t) return !1;
	let n = t[Z];
	return typeof n == "object" && !!n && "unit" in n;
}
function zu(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	return !!(t.count && t.stored);
}
async function Bu(e, t) {
	if (!ic(e) || !e.parent || !Uu(t)) return;
	let n = rc(e);
	n && (await e.parent.update({
		"system.status.wounds.max": n.source.wounds,
		"system.status.wounds.value": Math.min(e.parent.system.status.wounds.value, n.source.wounds)
	}, { [ju]: !0 }), await ou(e.parent, n));
}
function Vu(e) {
	if ("system.specification.value" in e) return e["system.specification.value"];
	let t = e.system;
	if (typeof t != "object" || !t) return;
	let n = t.specification;
	if (!(typeof n != "object" || !n)) return n.value;
}
function Hu(e) {
	if (e["system.disabled"] === !0 || e["system.enabled"] === !1) return !0;
	let t = e.system;
	if (typeof t != "object" || !t) return !1;
	let n = t;
	return n.disabled === !0 || n.enabled === !1;
}
function Uu(e) {
	return game?.user?.id === e;
}
function Wu(e) {
	ui.notifications.error(e);
}
function Gu(e) {
	ui.notifications.info(e);
}
//#endregion
//#region src/functions/unit/token-image-change.ts
function Ku(e, t) {
	let n = t in e ? e[t] : Ju(e, t.split("."));
	return typeof n == "string" ? n : void 0;
}
function qu(e, t) {
	if (e.source.tokenImage !== t) return {
		...e,
		source: {
			...e.source,
			tokenImage: t
		}
	};
}
function Ju(e, t) {
	let n = e;
	for (let e of t) {
		if (typeof n != "object" || !n) return;
		n = n[e];
	}
	return n;
}
//#endregion
//#region src/module/unit/image-sync.ts
var Yu = "prototypeToken.texture.src", Xu = "texture.src";
async function Zu(e, t, n) {
	let r = Ku(t, Yu);
	game?.user?.id !== n || r === void 0 || await $u(e, r);
}
async function Qu(e, t, n) {
	let r = Ku(t, Xu);
	game?.user?.id !== n || !e.actor || r === void 0 || await $u(e.actor, r);
}
async function $u(e, t) {
	let n = ac(e), r = n ? rc(n) : void 0;
	if (!n || !r) return;
	let i = qu(r, t);
	i && (await n.update({ [ec]: i }, { [Nu]: !0 }), await bu(e));
}
//#endregion
//#region src/module/unit/register-hooks.ts
function ed() {
	Hooks.on("preCreateItem", (...e) => Pu(e[0])), Hooks.on("createItem", (...e) => Fu(e[0], e[3])), Hooks.on("preUpdateItem", (...e) => Iu(e[0], e[1], e[2])), Hooks.on("updateItem", (...e) => Lu(e[0], e[1], e[2], e[3])), Hooks.on("deleteItem", (...e) => Bu(e[0], e[2])), Hooks.on("updateActor", (...e) => lu(e[0], e[1], e[2], e[3])), Hooks.on("updateActor", (...e) => Zu(e[0], e[1], e[3])), Hooks.on("updateToken", (...e) => Qu(e[0], e[1], e[3])), Hooks.on("refreshToken", (...e) => yu(e[0])), Hooks.on("destroyToken", (...e) => xu(e[0]));
}
//#endregion
//#region src/functions/unit/derive/individual-adjustment.ts
function td(e, t, n, r) {
	return Math.min(Math.max(e + t * r, 0), n);
}
//#endregion
//#region src/functions/unit/map-unit-sheet-context.ts
function nd(e) {
	return e ? {
		active: !0,
		attacks: e.attacks,
		canKillIndividual: e.currentIndividuals > 0,
		canReviveIndividual: e.currentIndividuals < e.source.startingIndividuals,
		currentIndividuals: e.currentIndividuals,
		currentWounds: e.currentWounds,
		destroyed: e.destroyed,
		maximumWounds: e.maximumWounds,
		rankBonusSL: e.rankBonusSL,
		ranks: e.ranks,
		size: Gs[e.size],
		sourceAttacks: e.source.attacks,
		sourceMovement: e.source.movement,
		sourceSize: Gs[e.source.size],
		sourceWounds: e.source.wounds,
		startingIndividuals: e.source.startingIndividuals,
		turningCost: e.turningCost
	} : { active: !1 };
}
//#endregion
//#region src/state/apps/unit-manager/unit-manager-store.ts
var rd = cs("unit-manager", () => {
	let e = /* @__PURE__ */ qt(), t = /* @__PURE__ */ qt(""), n = /* @__PURE__ */ qt(!1), r = /* @__PURE__ */ Lt({
		individualTokenRotation: 180,
		individualTokenScale: Bs,
		sourceAttacks: 1,
		sourceMovement: 4,
		sourceSize: "avg",
		sourceWounds: 1,
		startingIndividuals: 1
	}), i = Ta(() => e.value ? e.value.currentWounds / e.value.maximumWounds * 100 : 0);
	function a(n) {
		e.value = n, r.individualTokenRotation = n.source.individualTokenRotation, r.individualTokenScale = n.source.individualTokenScale, r.sourceAttacks = n.source.attacks, r.sourceMovement = n.source.movement, r.sourceSize = n.source.size, r.sourceWounds = n.source.wounds, r.startingIndividuals = n.source.startingIndividuals, t.value = "";
	}
	function o() {
		return { ...r };
	}
	return {
		configuration: r,
		error: t,
		getConfiguration: o,
		initialize: a,
		saving: n,
		unit: e,
		woundPercentage: i
	};
}), id = { class: "tw:text-2xl tw:font-semibold" }, ad = {
	key: 0,
	class: "tw:dui-alert tw:dui-alert-error",
	role: "alert"
}, od = {
	key: 1,
	class: "tw:dui-alert tw:dui-alert-error",
	role: "alert"
}, sd = { class: "tw:dui-stats tw:dui-stats-horizontal tw:w-full" }, cd = { class: "tw:dui-stat" }, ld = { class: "tw:dui-stat-value" }, ud = { class: "tw:dui-stat-desc" }, dd = { class: "tw:dui-stat" }, fd = { class: "tw:dui-stat-value" }, pd = { class: "tw:dui-stat-desc" }, md = { class: "tw:dui-stat" }, hd = { class: "tw:dui-stat-value" }, gd = { class: "tw:dui-stat-desc" }, _d = { class: "tw:text-lg tw:font-semibold" }, vd = { class: "tw:text-lg tw:font-semibold" }, yd = { class: "tw:text-lg tw:font-semibold" }, bd = ["value"], xd = { class: "tw:dui-fieldset" }, Sd = { class: "tw:dui-fieldset" }, Cd = ["value"], wd = { class: "tw:dui-fieldset" }, Td = { class: "tw:dui-fieldset" }, Ed = { class: "tw:dui-fieldset" }, Dd = { class: "tw:dui-fieldset" }, Od = { class: "tw:dui-fieldset tw:md:col-span-2" }, kd = { class: "tw:flex tw:items-center tw:gap-3" }, Ad = [
	"max",
	"min",
	"step"
], jd = { class: "tw:w-14 tw:text-right tw:font-semibold tw:tabular-nums" }, Md = ["disabled"], Nd = /* @__PURE__ */ Wn({
	__name: "UnitManagerApp",
	props: {
		actorName: {},
		initialState: {},
		save: { type: Function }
	},
	setup(e) {
		let t = e, n = rd();
		n.initialize(t.initialState);
		let r = Object.entries(Gs), i = Ta(() => n.unit), a = Ta(() => Math.round(n.configuration.individualTokenScale * 100));
		async function o() {
			n.saving = !0, n.error = "";
			try {
				n.initialize(await t.save(n.getConfiguration()));
			} catch (e) {
				n.error = e instanceof Error ? e.message : String(e);
			} finally {
				n.saving = !1;
			}
		}
		return (t, s) => i.value ? (K(), Ui(gs, {
			key: 0,
			as: "form",
			width: "full",
			onSubmit: Co(o, ["prevent"])
		}, {
			default: B(() => [
				J("header", null, [J("h1", id, k(e.actorName) + " Unit", 1), s[7] ||= J("p", { class: "tw:text-sm tw:opacity-75" }, " Current values respond to Wounds. Source values remain fixed until you save changes here. ", -1)]),
				i.value.destroyed ? (K(), q("div", ad, [...s[8] ||= [J("span", null, "This Unit has no remaining individuals and is destroyed.", -1)]])) : Qi("", !0),
				I(n).error ? (K(), q("div", od, [J("span", null, k(I(n).error), 1)])) : Qi("", !0),
				J("div", sd, [
					J("div", cd, [
						s[9] ||= J("div", { class: "tw:dui-stat-title" }, "Individuals", -1),
						J("div", ld, k(i.value.currentIndividuals), 1),
						J("div", ud, "of " + k(i.value.source.startingIndividuals), 1)
					]),
					J("div", dd, [
						s[10] ||= J("div", { class: "tw:dui-stat-title" }, "Ranks", -1),
						J("div", fd, k(i.value.ranks), 1),
						J("div", pd, k(i.value.rankIncrement) + " individuals each", 1)
					]),
					J("div", md, [
						s[11] ||= J("div", { class: "tw:dui-stat-title" }, "Attacks", -1),
						J("div", hd, k(i.value.attacks), 1),
						J("div", gd, " +" + k(i.value.rankBonusSL) + " SL after successful eligible Tests ", 1)
					])
				]),
				Y(hs, {
					size: "sm",
					title: "Current formation",
					treatment: "border"
				}, {
					default: B(() => [
						Y(_s, {
							columns: "three",
							gap: "sm"
						}, {
							default: B(() => [
								J("div", null, [s[12] ||= J("div", { class: "tw:text-xs tw:uppercase tw:opacity-60" }, "Wounds", -1), J("div", _d, k(i.value.currentWounds) + " / " + k(i.value.maximumWounds), 1)]),
								J("div", null, [s[13] ||= J("div", { class: "tw:text-xs tw:uppercase tw:opacity-60" }, "Unit Size", -1), J("div", vd, k(I(Gs)[i.value.size]), 1)]),
								J("div", null, [s[14] ||= J("div", { class: "tw:text-xs tw:uppercase tw:opacity-60" }, "Turning Cost", -1), J("div", yd, k(i.value.turningCost) + " Movement", 1)])
							]),
							_: 1
						}),
						J("progress", {
							class: "tw:dui-progress tw:w-full",
							max: 100,
							value: I(n).woundPercentage
						}, null, 8, bd),
						s[15] ||= J("p", { class: "tw:text-xs tw:opacity-70" }, " Change current Wounds on the actor sheet. A normal 180° turn costs twice the displayed Turning Cost; Directed Manoeuvre can reduce it to one cost. Movement spending, manoeuvre Tests, Attacks used, and flank or rear bonuses remain manual. ", -1)
					]),
					_: 1
				}),
				Y(hs, {
					size: "sm",
					title: "Recorded source values",
					treatment: "border"
				}, {
					actions: B(() => [J("button", {
						class: "tw:dui-btn tw:dui-btn-primary tw:dui-btn-sm",
						disabled: I(n).saving
					}, k(I(n).saving ? "Saving…" : "Save Unit"), 9, Md)]),
					default: B(() => [Y(_s, {
						columns: "two",
						gap: "sm"
					}, {
						default: B(() => [
							J("fieldset", xd, [s[16] ||= J("legend", { class: "tw:dui-fieldset-legend" }, "Starting individuals", -1), V(J("input", {
								"onUpdate:modelValue": s[0] ||= (e) => I(n).configuration.startingIndividuals = e,
								class: "tw:dui-input tw:dui-input-sm tw:w-full",
								min: "1",
								required: "",
								step: "1",
								type: "number"
							}, null, 512), [[
								_o,
								I(n).configuration.startingIndividuals,
								void 0,
								{ number: !0 }
							]])]),
							J("fieldset", Sd, [s[17] ||= J("legend", { class: "tw:dui-fieldset-legend" }, "Source Size", -1), V(J("select", {
								"onUpdate:modelValue": s[1] ||= (e) => I(n).configuration.sourceSize = e,
								class: "tw:dui-select tw:dui-select-sm tw:w-full"
							}, [(K(!0), q(W, null, yr(I(r), ([e, t]) => (K(), q("option", {
								key: e,
								value: e
							}, k(t), 9, Cd))), 128))], 512), [[vo, I(n).configuration.sourceSize]])]),
							J("fieldset", wd, [s[18] ||= J("legend", { class: "tw:dui-fieldset-legend" }, "Source Wounds", -1), V(J("input", {
								"onUpdate:modelValue": s[2] ||= (e) => I(n).configuration.sourceWounds = e,
								class: "tw:dui-input tw:dui-input-sm tw:w-full",
								min: "0.01",
								required: "",
								step: "any",
								type: "number"
							}, null, 512), [[
								_o,
								I(n).configuration.sourceWounds,
								void 0,
								{ number: !0 }
							]])]),
							J("fieldset", Td, [
								s[19] ||= J("legend", { class: "tw:dui-fieldset-legend" }, "Source Attacks", -1),
								V(J("input", {
									"onUpdate:modelValue": s[3] ||= (e) => I(n).configuration.sourceAttacks = e,
									class: "tw:dui-input tw:dui-input-sm tw:w-full",
									min: "1",
									required: "",
									step: "1",
									type: "number"
								}, null, 512), [[
									_o,
									I(n).configuration.sourceAttacks,
									void 0,
									{ number: !0 }
								]]),
								s[20] ||= J("p", { class: "tw:dui-label" }, "WFRP has no native Attacks field, so Unit records it here.", -1)
							]),
							J("fieldset", Ed, [s[21] ||= J("legend", { class: "tw:dui-fieldset-legend" }, "Source Movement", -1), V(J("input", {
								"onUpdate:modelValue": s[4] ||= (e) => I(n).configuration.sourceMovement = e,
								class: "tw:dui-input tw:dui-input-sm tw:w-full",
								min: "0",
								required: "",
								step: "any",
								type: "number"
							}, null, 512), [[
								_o,
								I(n).configuration.sourceMovement,
								void 0,
								{ number: !0 }
							]])]),
							J("fieldset", Dd, [
								s[22] ||= J("legend", { class: "tw:dui-fieldset-legend" }, "Individual image orientation", -1),
								s[23] ||= J("label", {
									class: "tw:dui-label",
									for: "unit-individual-token-rotation"
								}, " Starting rotation of images (degrees) ", -1),
								V(J("input", {
									id: "unit-individual-token-rotation",
									"onUpdate:modelValue": s[5] ||= (e) => I(n).configuration.individualTokenRotation = e,
									class: "tw:dui-input tw:dui-input-sm tw:w-full",
									required: "",
									step: "1",
									type: "number"
								}, null, 512), [[
									_o,
									I(n).configuration.individualTokenRotation,
									void 0,
									{ number: !0 }
								]]),
								s[24] ||= J("p", { class: "tw:dui-label" }, " Positive values rotate clockwise. 0° preserves the source art; 180° turns downward-facing art toward the Unit’s front. ", -1)
							]),
							J("fieldset", Od, [
								s[25] ||= J("legend", { class: "tw:dui-fieldset-legend" }, "Individual token scale", -1),
								J("div", kd, [V(J("input", {
									"onUpdate:modelValue": s[6] ||= (e) => I(n).configuration.individualTokenScale = e,
									"aria-label": "Individual token scale",
									class: "tw:dui-range tw:w-full",
									max: I(Hs),
									min: I(Vs),
									step: I(Us),
									type: "range"
								}, null, 8, Ad), [[
									_o,
									I(n).configuration.individualTokenScale,
									void 0,
									{ number: !0 }
								]]), J("output", jd, k(a.value) + "% ", 1)]),
								s[26] ||= J("p", { class: "tw:dui-label" }, " 100% matches the source token’s recorded grid scale. Increase it for larger, overlapping individuals; decrease it for a clearer formation. ", -1)
							])
						]),
						_: 1
					})]),
					_: 1
				})
			]),
			_: 1
		})) : Qi("", !0);
	}
});
//#endregion
//#region src/module/unit/save-configuration.ts
async function Pd(e, t) {
	let n = eu(t);
	if (n.length > 0) throw Error(n.join(" "));
	let r = ac(e);
	if (!r) throw Error(`${e.name} does not have a Unit trait.`);
	let i = rc(r), a = Q(e);
	if (!i || !a) throw Error(`${e.name} has not initialized its Unit source values.`);
	let o = {
		schemaVersion: 1,
		source: {
			attacks: t.sourceAttacks,
			individualTokenRotation: t.individualTokenRotation,
			individualTokenScale: t.individualTokenScale,
			lockRotation: i.source.lockRotation,
			movement: t.sourceMovement,
			size: t.sourceSize,
			tokenImage: i.source.tokenImage,
			wounds: t.sourceWounds,
			...i.source.tokenGeometry ? { tokenGeometry: i.source.tokenGeometry } : {}
		}
	}, s = t.sourceWounds * t.startingIndividuals, c = tu(a.maximumWounds, e.system.status.wounds.value, s);
	await r.update({
		[ec]: o,
		"system.specification.value": String(t.startingIndividuals)
	}, { [Nu]: !0 }), await e.update({
		"system.status.wounds.max": s,
		"system.status.wounds.value": c
	});
	let l = Q(e);
	if (!l) throw Error(`Could not prepare ${e.name}'s updated Unit state.`);
	return await bu(e), l;
}
//#endregion
//#region src/module/apps/unit-manager/UnitManagementApplication.ts
var Fd = class extends xs {
	static DEFAULT_OPTIONS = {
		id: "fvtt-wfrp-drowsy-content-unit-manager",
		position: {
			height: "auto",
			width: 620
		},
		window: {
			resizable: !0,
			title: "Unit Management"
		}
	};
	#e;
	constructor(e) {
		super({ id: `fvtt-wfrp-drowsy-content-unit-manager-${e.id}` }), this.#e = e;
	}
	getVueComponent() {
		return Nd;
	}
	getVueProps() {
		let e = Q(this.#e);
		if (!e) throw Error(`${this.#e.name} does not have an initialized Unit trait.`);
		return {
			actorName: this.#e.name,
			initialState: e,
			save: (e) => Pd(this.#e, e)
		};
	}
};
//#endregion
//#region src/module/unit/actor-sheet.ts
function Id(e, t) {
	let n = class extends e {
		static DEFAULT_OPTIONS = {
			actions: {
				killIndividual: this.killIndividual,
				manageUnit: this.manageUnit,
				multiAttack: this.multiAttack,
				reviveIndividual: this.reviveIndividual
			},
			classes: ["fvtt-wfrp-drowsy-content-unit-sheet"]
		};
		static PARTS = {
			...e.PARTS,
			unit: {
				scrollable: [""],
				template: "modules/fvtt-wfrp-drowsy-content/templates/unit/unit-sheet.hbs"
			}
		};
		static TABS = {
			...e.TABS,
			unit: {
				group: "primary",
				id: "unit",
				label: "Unit"
			}
		};
		async _prepareContext(e) {
			let t = await super._prepareContext(e);
			return t.unit = nd(Q(this.actor)), t;
		}
		static async manageUnit() {
			await new Fd(this.actor).render(!0);
		}
		static async multiAttack() {
			try {
				await new Uc(Wc(this.actor)).render(!0);
			} catch (e) {
				ui.notifications.error(e instanceof Error ? e.message : String(e));
			}
		}
		static async killIndividual() {
			await Ld(this.actor, -1);
		}
		static async reviveIndividual() {
			await Ld(this.actor, 1);
		}
	};
	return Object.defineProperty(n, "name", {
		configurable: !0,
		value: t
	}), n;
}
async function Ld(e, t) {
	let n = Q(e);
	if (!n) return;
	let r = td(n.currentWounds, n.source.wounds, n.maximumWounds, t);
	r !== n.currentWounds && (await e.update({ "system.status.wounds.value": r }), await bu(e));
}
//#endregion
//#region src/module/unit/register-sheets.ts
function Rd() {
	if (!game) throw Error("Cannot register Unit sheets before the game runtime is available.");
	let e = game, t = foundry.applications.apps.DocumentSheetConfig, n = CONFIG.Actor.documentClass;
	t.registerSheet(n, Z, Id(e.wfrp4e.apps.ActorSheetWFRP4eCreature, "DrowsyUnitCreatureSheet"), {
		label: "Unit Creature Sheet",
		makeDefault: !1,
		types: ["creature"]
	}), t.registerSheet(n, Z, Id(e.wfrp4e.apps.ActorSheetWFRP4eNPC, "DrowsyUnitNpcSheet"), {
		label: "Unit NPC Sheet",
		makeDefault: !1,
		types: ["npc"]
	});
}
//#endregion
//#region src/module/hooks/register-module-hooks.ts
function zd() {
	yl(), ed(), Hooks.once("init", () => {
		Kl(), Yl(), Ul(), ml(), $l(), cl(), Rd();
	}), Hooks.once("ready", () => {
		Rl();
	});
}
//#endregion
//#region src/main.ts
zd();
//#endregion

//# sourceMappingURL=fvtt-wfrp-drowsy-content.mjs.map