// src/module/constants.ts
var e = "fvtt-wfrp-drowsy-content", t = "Drowsy's WFRP4e Custom Content";
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function n(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var r = {}, i = [], a = () => {}, o = () => !1, s = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), c = (e) => e.startsWith("onUpdate:"), l = Object.assign, u = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, d = Object.prototype.hasOwnProperty, f = (e, t) => d.call(e, t), p = Array.isArray, m = (e) => C(e) === "[object Map]", h = (e) => C(e) === "[object Set]", g = (e) => C(e) === "[object Date]", _ = (e) => typeof e == "function", v = (e) => typeof e == "string", y = (e) => typeof e == "symbol", b = (e) => typeof e == "object" && !!e, x = (e) => (b(e) || _(e)) && _(e.then) && _(e.catch), S = Object.prototype.toString, C = (e) => S.call(e), ee = (e) => C(e).slice(8, -1), te = (e) => C(e) === "[object Object]", ne = (e) => v(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, re = /* @__PURE__ */ n(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ie = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, ae = /-\w/g, w = /* @__PURE__ */ ie((e) => e.replace(ae, (e) => e.slice(1).toUpperCase())), oe = /\B([A-Z])/g, se = /* @__PURE__ */ ie((e) => e.replace(oe, "-$1").toLowerCase()), ce = /* @__PURE__ */ ie((e) => e.charAt(0).toUpperCase() + e.slice(1)), le = /* @__PURE__ */ ie((e) => e ? `on${ce(e)}` : ""), T = (e, t) => !Object.is(e, t), ue = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, de = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, fe = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, pe, me = () => pe ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function he(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = v(r) ? ye(r) : he(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (v(e) || b(e)) return e;
}
var ge = /;(?![^(]*\))/g, _e = /:([^]+)/, ve = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function ye(e) {
	let t = {};
	return e.replace(ve, (e) => e.startsWith("/*") ? "" : e).split(ge).forEach((e) => {
		if (e) {
			let n = e.split(_e);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function be(e) {
	let t = "";
	if (v(e)) t = e;
	else if (p(e)) for (let n = 0; n < e.length; n++) {
		let r = be(e[n]);
		r && (t += r + " ");
	}
	else if (b(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var xe = /* @__PURE__ */ n("itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
function Se(e) {
	return !!e || e === "";
}
function Ce(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = De(e[i], t[i], n);
	return r;
}
function we(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && De(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Te(e, t, n) {
	let r = m(e), i = m(t);
	if (r || i || (r = h(e), i = h(t), r || i)) return r && i ? we(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !De(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function Ee(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function De(e, t, n) {
	if (e === t) return !0;
	let r = g(e), i = g(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = y(e), i = y(t), r || i ? e === t : (r = p(e), i = p(t), r || i ? r && i ? Ee(e, t, n, Ce) : !1 : (r = b(e), i = b(t), r || i ? !r || !i ? !1 : Ee(e, t, n, Te) : String(e) === String(t))));
}
function Oe(e, t) {
	return e.findIndex((e) => De(e, t));
}
var ke = (e) => !!(e && e.__v_isRef === !0), E = (e) => v(e) ? e : e == null ? "" : p(e) || b(e) && (e.toString === S || !_(e.toString)) ? ke(e) ? E(e.value) : JSON.stringify(e, Ae, 2) : String(e), Ae = (e, t) => ke(t) ? Ae(e, t.value) : m(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[je(t, r) + " =>"] = n, e), {}) } : h(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => je(e)) } : y(t) ? je(t) : b(t) && !p(t) && !te(t) ? String(t) : t, je = (e, t = "") => y(e) ? `Symbol(${e.description ?? t})` : e, D, Me = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && D && (D.active ? (this.parent = D, this.index = (D.scopes || (D.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = D;
			try {
				return D = this, e();
			} finally {
				D = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = D, D = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (D === this) D = this.prevScope;
			else {
				let e = D;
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
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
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
function Ne(e) {
	return new Me(e);
}
function Pe() {
	return D;
}
function Fe(e, t = !1) {
	D && (D.active ? D.cleanups.push(e) : e());
}
var O, Ie = /* @__PURE__ */ new WeakSet(), Le = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, D && (D.active ? D.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Ie.has(this) && (Ie.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ve(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, $e(this), We(this);
		let e = O, t = k;
		O = this, k = !0;
		try {
			return this.fn();
		} finally {
			Ge(this), O = e, k = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Je(e);
			this.deps = this.depsTail = void 0, $e(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Ie.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Ke(this) && this.run();
	}
	get dirty() {
		return Ke(this);
	}
}, Re = 0, ze, Be;
function Ve(e, t = !1) {
	e.flags |= 8, t ? (e.next = Be, Be = e) : (e.next = ze, ze = e);
}
function He() {
	Re++;
}
function Ue() {
	if (--Re > 0) return;
	if (Be) {
		let e = Be;
		for (Be = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; ze;) {
		let t = ze;
		for (ze = void 0; t;) {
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
function We(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ge(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Je(r), Ye(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Ke(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (qe(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function qe(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === et) || (e.globalVersion = et, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ke(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = O, r = k;
	O = e, k = !0;
	try {
		We(e);
		let n = e.fn(e._value);
		(t.version === 0 || T(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		O = n, k = r, Ge(e), e.flags &= -3;
	}
}
function Je(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Je(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ye(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var k = !0, Xe = [];
function Ze() {
	Xe.push(k), k = !1;
}
function Qe() {
	let e = Xe.pop();
	k = e === void 0 || e;
}
function $e(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = O;
		O = void 0;
		try {
			t();
		} finally {
			O = e;
		}
	}
}
var et = 0, tt = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, nt = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!O || !k || O === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== O) t = this.activeLink = new tt(O, this), O.deps ? (t.prevDep = O.depsTail, O.depsTail.nextDep = t, O.depsTail = t) : O.deps = O.depsTail = t, rt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = O.depsTail, t.nextDep = void 0, O.depsTail.nextDep = t, O.depsTail = t, O.deps === t && (O.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, et++, this.notify(e);
	}
	notify(e) {
		He();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Ue();
		}
	}
};
function rt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) rt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var it = /* @__PURE__ */ new WeakMap(), at = /* @__PURE__ */ Symbol(""), ot = /* @__PURE__ */ Symbol(""), st = /* @__PURE__ */ Symbol("");
function A(e, t, n) {
	if (k && O) {
		let t = it.get(e);
		t || it.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new nt()), r.map = t, r.key = n), r.track();
	}
}
function ct(e, t, n, r, i, a) {
	let o = it.get(e);
	if (!o) {
		et++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (He(), t === "clear") o.forEach(s);
	else {
		let i = p(e), a = i && ne(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === st || !y(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(st)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(at)), m(e) && s(o.get(ot)));
				break;
			case "delete":
				i || (s(o.get(at)), m(e) && s(o.get(ot)));
				break;
			case "set": m(e) && s(o.get(at));
		}
	}
	Ue();
}
function lt(e, t) {
	let n = it.get(e);
	return n && n.get(t);
}
function ut(e) {
	let t = /* @__PURE__ */ M(e);
	return t === e || (A(t, "iterate", st), /* @__PURE__ */ j(e)) ? t : /* @__PURE__ */ Yt(e) ? /* @__PURE__ */ Jt(e) ? t.map((e) => Qt(N(e))) : t.map(Qt) : t.map(N);
}
function dt(e) {
	return A(e = /* @__PURE__ */ M(e), "iterate", st), e;
}
function ft(e, t) {
	return /* @__PURE__ */ Yt(e) ? Qt(/* @__PURE__ */ Jt(e) ? N(t) : t) : N(t);
}
var pt = {
	__proto__: null,
	[Symbol.iterator]() {
		return mt(this, Symbol.iterator, (e) => ft(this, e));
	},
	concat(...e) {
		return ut(this).concat(...e.map((e) => p(e) ? ut(e) : e));
	},
	entries() {
		return mt(this, "entries", (e) => (e[1] = ft(this, e[1]), e));
	},
	every(e, t) {
		return _t(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return _t(this, "filter", e, t, (e) => e.map((e) => ft(this, e)), arguments);
	},
	find(e, t) {
		return _t(this, "find", e, t, (e) => ft(this, e), arguments);
	},
	findIndex(e, t) {
		return _t(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return _t(this, "findLast", e, t, (e) => ft(this, e), arguments);
	},
	findLastIndex(e, t) {
		return _t(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return _t(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return yt(this, "includes", e);
	},
	indexOf(...e) {
		return yt(this, "indexOf", e);
	},
	join(e) {
		return ut(this).join(e);
	},
	lastIndexOf(...e) {
		return yt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return _t(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return bt(this, "pop");
	},
	push(...e) {
		return bt(this, "push", e);
	},
	reduce(e, ...t) {
		return vt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return vt(this, "reduceRight", e, t);
	},
	shift() {
		return bt(this, "shift");
	},
	some(e, t) {
		return _t(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return bt(this, "splice", e);
	},
	toReversed() {
		return ut(this).toReversed();
	},
	toSorted(e) {
		return ut(this).toSorted(e);
	},
	toSpliced(...e) {
		return ut(this).toSpliced(...e);
	},
	unshift(...e) {
		return bt(this, "unshift", e);
	},
	values() {
		return mt(this, "values", (e) => ft(this, e));
	}
};
function mt(e, t, n) {
	let r = dt(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ j(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => ht(a.next(), n), i !== gt[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => ht(a._next(), n);
	}
	return a;
}
function ht(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var gt = Array.prototype;
function _t(e, t, n, r, i, a) {
	let o = dt(e), s = o !== e && !/* @__PURE__ */ j(e), c = o[t];
	if (c !== gt[t]) {
		let t = c.apply(e, a);
		return s ? N(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, ft(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function vt(e, t, n, r) {
	let i = dt(e), a = i !== e && !/* @__PURE__ */ j(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = ft(e, t)), n.call(this, t, ft(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? ft(e, c) : c;
}
function yt(e, t, n) {
	let r = /* @__PURE__ */ M(e);
	A(r, "iterate", st);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Xt(n[0]) ? (n[0] = /* @__PURE__ */ M(n[0]), r[t](...n)) : i;
}
function bt(e, t, n = []) {
	Ze(), He();
	let r = (/* @__PURE__ */ M(e))[t].apply(e, n);
	return Ue(), Qe(), r;
}
var xt = /* @__PURE__ */ n("__proto__,__v_isRef,__isVue"), St = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(y));
function Ct(e) {
	y(e) || (e = String(e));
	let t = /* @__PURE__ */ M(this);
	return A(t, "has", e), t.hasOwnProperty(e);
}
var wt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Ht : Vt : i ? Bt : zt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = p(e);
		if (!r) {
			let e;
			if (a && (e = pt[t])) return e;
			if (t === "hasOwnProperty") return Ct;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ P(e) ? e : n);
		if ((y(t) ? St.has(t) : xt(t)) || (r || A(e, "get", t), i)) return o;
		if (/* @__PURE__ */ P(o)) {
			let e = a && ne(t) ? o : o.value;
			return r && b(e) ? /* @__PURE__ */ Kt(e) : e;
		}
		return b(o) ? r ? /* @__PURE__ */ Kt(o) : /* @__PURE__ */ Wt(o) : o;
	}
}, Tt = class extends wt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = p(e) && ne(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Yt(i);
			if (!/* @__PURE__ */ j(n) && !/* @__PURE__ */ Yt(n) && (i = /* @__PURE__ */ M(i), n = /* @__PURE__ */ M(n)), !a && /* @__PURE__ */ P(i) && !/* @__PURE__ */ P(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : f(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ P(e) ? e : r);
		return e === /* @__PURE__ */ M(r) && s && (o ? T(n, i) && ct(e, "set", t, n, i) : ct(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = f(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && ct(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return y(t) && St.has(t) || A(e, "has", t), n;
	}
	ownKeys(e) {
		return A(e, "iterate", p(e) ? "length" : at), Reflect.ownKeys(e);
	}
}, Et = class extends wt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Dt = /* @__PURE__ */ new Tt(), Ot = /* @__PURE__ */ new Et(), kt = /* @__PURE__ */ new Tt(!0), At = (e) => e, jt = (e) => Reflect.getPrototypeOf(e);
function Mt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ M(i), o = m(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, u = i[e](...r), d = n ? At : t ? Qt : N;
		return !t && A(a, "iterate", c ? ot : at), l(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: s ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function Nt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Pt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ M(r), a = /* @__PURE__ */ M(n);
			e || (T(n, a) && A(i, "get", n), A(i, "get", a));
			let { has: o } = jt(i), s = t ? At : e ? Qt : N;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && A(/* @__PURE__ */ M(t), "iterate", at), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ M(n), i = /* @__PURE__ */ M(t);
			return e || (T(t, i) && A(r, "has", t), A(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ M(a), s = t ? At : e ? Qt : N;
			return !e && A(o, "iterate", at), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return l(n, e ? {
		add: Nt("add"),
		set: Nt("set"),
		delete: Nt("delete"),
		clear: Nt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ M(this), r = jt(n), i = /* @__PURE__ */ M(e), a = !t && !/* @__PURE__ */ j(e) && !/* @__PURE__ */ Yt(e) ? i : e;
			return r.has.call(n, a) || T(e, a) && r.has.call(n, e) || T(i, a) && r.has.call(n, i) || (n.add(a), ct(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ j(n) || /* @__PURE__ */ Yt(n) || (n = /* @__PURE__ */ M(n));
			let r = /* @__PURE__ */ M(this), { has: i, get: a } = jt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ M(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? T(n, s) && ct(r, "set", e, n, s) : ct(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ M(this), { has: n, get: r } = jt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ M(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && ct(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ M(this), t = e.size !== 0, n = e.clear();
			return t && ct(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Mt(r, e, t);
	}), n;
}
function Ft(e, t) {
	let n = Pt(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(f(n, i) && i in r ? n : r, i, a);
}
var It = { get: /* @__PURE__ */ Ft(!1, !1) }, Lt = { get: /* @__PURE__ */ Ft(!1, !0) }, Rt = { get: /* @__PURE__ */ Ft(!0, !1) }, zt = /* @__PURE__ */ new WeakMap(), Bt = /* @__PURE__ */ new WeakMap(), Vt = /* @__PURE__ */ new WeakMap(), Ht = /* @__PURE__ */ new WeakMap();
function Ut(e) {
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
function Wt(e) {
	return /* @__PURE__ */ Yt(e) ? e : qt(e, !1, Dt, It, zt);
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
	return qt(e, !1, kt, Lt, Bt);
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
	return qt(e, !0, Ot, Rt, Vt);
}
function qt(e, t, n, r, i) {
	if (!b(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Ut(ee(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
	return /* @__PURE__ */ Yt(e) ? /* @__PURE__ */ Jt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Yt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function j(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Xt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function M(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ M(t) : e;
}
function Zt(e) {
	return !f(e, "__v_skip") && Object.isExtensible(e) && de(e, "__v_skip", !0), e;
}
var N = (e) => b(e) ? /* @__PURE__ */ Wt(e) : e, Qt = (e) => b(e) ? /* @__PURE__ */ Kt(e) : e;
// @__NO_SIDE_EFFECTS__
function P(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function $t(e) {
	return en(e, !1);
}
function en(e, t) {
	return /* @__PURE__ */ P(e) ? e : new tn(e, t);
}
var tn = class {
	constructor(e, t) {
		this.dep = new nt(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ M(e), this._value = t ? e : N(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ j(e) || /* @__PURE__ */ Yt(e);
		e = n ? e : /* @__PURE__ */ M(e), T(e, t) && (this._rawValue = e, this._value = n ? e : N(e), this.dep.trigger());
	}
};
function F(e) {
	return /* @__PURE__ */ P(e) ? e.value : e;
}
var nn = {
	get: (e, t, n) => t === "__v_raw" ? e : F(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ P(i) && !/* @__PURE__ */ P(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function rn(e) {
	return /* @__PURE__ */ Jt(e) ? e : new Proxy(e, nn);
}
// @__NO_SIDE_EFFECTS__
function an(e) {
	let t = p(e) ? Array(e.length) : {};
	for (let n in e) t[n] = sn(e, n);
	return t;
}
var on = class {
	constructor(e, t, n) {
		this._object = e, this._defaultValue = n, this.__v_isRef = !0, this._value = void 0, this._key = y(t) ? t : String(t), this._raw = /* @__PURE__ */ M(e);
		let r = !0, i = e;
		if (!p(e) || y(this._key) || !ne(this._key)) do
			r = !/* @__PURE__ */ Xt(i) || /* @__PURE__ */ j(i);
		while (r && (i = i.__v_raw));
		this._shallow = r;
	}
	get value() {
		let e = this._object[this._key];
		return this._shallow && (e = F(e)), this._value = e === void 0 ? this._defaultValue : e;
	}
	set value(e) {
		if (this._shallow && /* @__PURE__ */ P(this._raw[this._key])) {
			let t = this._object[this._key];
			if (/* @__PURE__ */ P(t)) {
				t.value = e;
				return;
			}
		}
		this._object[this._key] = e;
	}
	get dep() {
		return lt(this._raw, this._key);
	}
};
function sn(e, t, n) {
	return new on(e, t, n);
}
var cn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new nt(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = et - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && O !== this) return Ve(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return qe(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function ln(e, t, n = !1) {
	let r, i;
	return _(e) ? r = e : (r = e.get, i = e.set), new cn(r, i, n);
}
var un = {}, dn = /* @__PURE__ */ new WeakMap(), fn = void 0;
function pn(e, t = !1, n = fn) {
	if (n) {
		let t = dn.get(n);
		t || dn.set(n, t = []), t.push(e);
	}
}
function mn(e, t, n = r) {
	let { immediate: i, deep: o, once: s, scheduler: c, augmentJob: l, call: d } = n, f = (e) => o ? e : /* @__PURE__ */ j(e) || o === !1 || o === 0 ? hn(e, 1) : hn(e), m, h, g, v, y = !1, b = !1;
	if (/* @__PURE__ */ P(e) ? (h = () => e.value, y = /* @__PURE__ */ j(e)) : /* @__PURE__ */ Jt(e) ? (h = () => f(e), y = !0) : p(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Jt(e) || /* @__PURE__ */ j(e)), h = () => e.map((e) => {
		if (/* @__PURE__ */ P(e)) return e.value;
		if (/* @__PURE__ */ Jt(e)) return f(e);
		if (_(e)) return d ? d(e, 2) : e();
	})) : h = _(e) ? t ? d ? () => d(e, 2) : e : () => {
		if (g) {
			Ze();
			try {
				g();
			} finally {
				Qe();
			}
		}
		let t = fn;
		fn = m;
		try {
			return d ? d(e, 3, [v]) : e(v);
		} finally {
			fn = t;
		}
	} : a, t && o) {
		let e = h, t = o === !0 ? Infinity : o;
		h = () => hn(e(), t);
	}
	let x = Pe(), S = () => {
		m.stop(), x && x.active && u(x.effects, m);
	};
	if (s && t) {
		let e = t;
		t = (...t) => {
			try {
				return e(...t);
			} finally {
				S();
			}
		};
	}
	let C = b ? Array(e.length).fill(un) : un, ee = (e) => {
		if (m.flags & 1 && (m.dirty || e)) {
			if (t) {
				let n = m.run();
				if (e || o || y || (b ? n.some((e, t) => T(e, C[t])) : T(n, C))) {
					let e = fn;
					Ze();
					try {
						g && g(), fn = m;
						let e = [
							n,
							C === un ? void 0 : b && C[0] === un ? [] : C,
							v
						];
						C = n, d ? d(t, 3, e) : t(...e);
					} finally {
						fn = e, Qe();
					}
				}
			} else m.run();
		}
	};
	return l && l(ee), m = new Le(h), m.scheduler = c ? () => c(ee, !1) : ee, v = (e) => pn(e, !1, m), g = m.onStop = () => {
		let e = dn.get(m);
		if (e) {
			if (d) d(e, 4);
			else for (let t of e) t();
			dn.delete(m);
		}
	}, t ? i ? ee(!0) : C = m.run() : c ? c(ee.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function hn(e, t = Infinity, n) {
	if (t <= 0 || !b(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ P(e)) hn(e.value, t, n);
	else if (p(e)) for (let r = 0; r < e.length; r++) hn(e[r], t, n);
	else if (h(e) || m(e)) e.forEach((e) => {
		hn(e, t, n);
	});
	else if (te(e)) {
		for (let r in e) hn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && hn(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function gn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		_n(e, t, n);
	}
}
function I(e, t, n, r) {
	if (_(e)) {
		let i = gn(e, t, n, r);
		return i && x(i) && i.catch((e) => {
			_n(e, t, n, void 0, !0);
		}), i;
	}
	if (p(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(I(e[a], t, n, r));
		return i;
	}
}
function _n(e, t, n, i = !0, a = !1) {
	let o = t ? t.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: c } = t && t.appContext.config || r;
	if (t) {
		let r = t.parent, i = t.proxy, o = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t && !r.isUnmounted && (!a || r.scope.active)) {
				for (let n = 0; n < t.length; n++) if (t[n](e, i, o) === !1) return;
			}
			r = r.parent;
		}
		if (s) {
			Ze(), gn(s, null, 10, [
				e,
				i,
				o
			]), Qe();
			return;
		}
	}
	vn(e, n, o, i, c);
}
function vn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var L = [], R = -1, yn = [], bn = null, xn = 0, Sn = /* @__PURE__ */ Promise.resolve(), Cn = null;
function wn(e) {
	let t = Cn || Sn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Tn(e) {
	let t = R + 1, n = L.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = L[r], a = Nn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function En(e) {
	if (!(e.flags & 1)) {
		let t = Nn(e), n = L[L.length - 1];
		!n || !(e.flags & 2) && t >= Nn(n) ? L.push(e) : L.splice(Tn(t), 0, e), e.flags |= 1, Dn();
	}
}
function Dn() {
	Cn ||= Sn.then(Pn);
}
function On(e) {
	if (!p(e)) bn && e.id === -1 ? bn.splice(xn + 1, 0, e) : e.flags & 1 || (yn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) yn.push(e[t]);
	Dn();
}
function kn(e, t, n, r = R + 1) {
	for (; r < L.length; r++) {
		let n = L[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			L.splice(r, 1), r = e ? r - 1 : R, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function An(e, t, n = 0) {
	if (yn.length) {
		let e = yn, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < yn.length; i++) {
				let a = yn[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? yn[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Nn(e) - Nn(t));
		if (yn.length = r, bn) {
			for (let e = 0; e < i.length; e++) bn.push(i[e]);
			return;
		}
		for (bn = i, xn = 0; xn < bn.length; xn++) {
			let e = bn[xn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		bn = null, xn = 0;
	}
}
var jn = !1;
function Mn(e, t) {
	if (jn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(yn);
	e(), jn = !0;
	try {
		kn(void 0, t), An(void 0, n, t);
	} finally {
		jn = !1;
	}
}
var Nn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function Pn(e) {
	try {
		for (R = 0; R < L.length; R++) {
			let e = L[R];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), gn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; R < L.length; R++) {
			let e = L[R];
			e && (e.flags &= -2);
		}
		R = -1, L.length = 0, An(e), Cn = null, (L.length || yn.length) && Pn(e);
	}
}
var z = null, Fn = null;
function In(e) {
	let t = z;
	return z = e, Fn = e && e.type.__scopeId || null, t;
}
function Ln(e, t = z, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Ki(-1);
		let i = In(t), a = Ui.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Ui.length; e > a; e--) Wi();
			In(i), r._d && Ki(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function B(e, t) {
	if (z === null) return e;
	let n = Da(z), i = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [a, o, s, c = r] = t[e];
		a && (_(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && hn(o), i.push({
			dir: a,
			instance: n,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function Rn(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let s = 0; s < a.length; s++) {
		let c = a[s];
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = l({}, c, { oldValue: void 0 }));
		let u = c.dir[r];
		u && (Ze(), I(u, n, 8, [
			e.el,
			c,
			i,
			t
		]), Qe());
	}
}
function zn(e, t) {
	if (X) {
		let n = X.provides, r = X.parent && X.parent.provides;
		r === n && (n = X.provides = Object.create(r)), n[e] = t;
	}
}
function Bn(e, t, n = !1) {
	let r = pa();
	if (r || Yr) {
		let i = Yr ? Yr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && _(t) ? t.call(r && r.proxy) : t;
	}
}
function Vn() {
	return !!(pa() || Yr);
}
var Hn = /* @__PURE__ */ Symbol.for("v-scx"), Un = () => Bn(Hn);
function Wn(e, t, n) {
	return Gn(e, t, n);
}
function Gn(e, t, n = r) {
	let { immediate: i, deep: o, flush: s, once: c } = n, u = l({}, n), d = t && i || !t && s !== "post", f;
	if (ya) {
		if (s === "sync") {
			let e = Un();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = a, e.resume = a, e.pause = a, e;
		}
	}
	let p = X;
	u.call = (e, t, n) => I(e, p, t, n);
	let m = !1;
	s === "post" ? u.scheduler = (e) => {
		e.i = p, H(e, p && p.suspense);
	} : s !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : En(e);
	}), u.augmentJob = (e) => {
		t && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = mn(e, t, u);
	return ya && (f ? f.push(h) : d && h()), h;
}
function Kn(e, t, n) {
	let r = this.proxy, i = v(e) ? e.includes(".") ? qn(r, e) : () => r[e] : e.bind(r, r), a;
	_(t) ? a = t : (a = t.handler, n = t);
	let o = ga(this), s = Gn(i, a.bind(r), n);
	return o(), s;
}
function qn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Jn = /* @__PURE__ */ Symbol("_vte"), Yn = (e) => e.__isTeleport, Xn = /* @__PURE__ */ Symbol("_leaveCb");
function Zn(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== W) {
			t = n;
			break;
		}
	}
	return t;
}
function Qn(e) {
	if (!cr(e)) return Yn(e.type) && e.children ? Zn(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && _(n.default)) return n.default();
	}
}
function $n(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		$n(Yn(n.type) && Qn(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && $n(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === U && p(e.children)) {
		let n = ni(e.children, !1);
		n && $n(n, t);
	}
}
function er(e) {
	if (e.component) return er(e.component.subTree);
	if (e.type === U) {
		let t = p(e.children) && ni(e.children, !1);
		return t ? er(t) : void 0;
	}
	if (e.type !== W) return e;
}
// @__NO_SIDE_EFFECTS__
function tr(e, t) {
	return _(e) ? /* @__PURE__ */ l({ name: e.name }, t, { setup: e }) : e;
}
function nr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function rr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var ir = /* @__PURE__ */ new WeakMap();
function ar(e, t, n, i, a = !1) {
	if (p(e)) {
		e.forEach((e, r) => ar(e, t && (p(t) ? t[r] : t), n, i, a));
		return;
	}
	if (sr(i) && !a) {
		i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && ar(e, t, n, i.component.subTree);
		return;
	}
	let s = i.shapeFlag & 4 ? Da(i.component) : i.el, c = a ? null : s, { i: l, r: d } = e, m = t && t.r, h = l.refs === r ? l.refs = {} : l.refs, g = l.setupState, y = /* @__PURE__ */ M(g), b = g === r ? o : (e) => !rr(h, e) && f(y, e), x = (e, t) => !(t && rr(h, t));
	if (m != null && m !== d) {
		if (or(t), v(m)) h[m] = null, b(m) && (g[m] = null);
		else if (/* @__PURE__ */ P(m)) {
			let e = t;
			x(m, e.k) && (m.value = null), e.k && (h[e.k] = null);
		}
	}
	if (_(d)) gn(d, l, 12, [c, h]);
	else {
		let t = v(d), r = /* @__PURE__ */ P(d);
		if (t || r) {
			let i = () => {
				if (e.f) {
					let n = t ? b(d) ? g[d] : h[d] : x(d) || !e.k ? d.value : h[e.k];
					if (a) p(n) && u(n, s);
					else if (p(n)) n.includes(s) || n.push(s);
					else if (t) h[d] = [s], b(d) && (g[d] = h[d]);
					else {
						let t = [s];
						x(d, e.k) && (d.value = t), e.k && (h[e.k] = t);
					}
				} else t ? (h[d] = c, b(d) && (g[d] = c)) : r && (x(d, e.k) && (d.value = c), e.k && (h[e.k] = c));
			};
			if (c) {
				let t = () => {
					i(), ir.delete(e);
				};
				t.id = -1, ir.set(e, t), H(t, n);
			} else or(e), i();
		}
	}
}
function or(e) {
	let t = ir.get(e);
	t && (t.flags |= 8, ir.delete(e));
}
me().requestIdleCallback, me().cancelIdleCallback;
var sr = (e) => !!e.type.__asyncLoader, cr = (e) => e.type.__isKeepAlive;
function lr(e, t) {
	dr(e, "a", t);
}
function ur(e, t) {
	dr(e, "da", t);
}
function dr(e, t, n = X) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (pr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) cr(e.parent.vnode) && fr(r, t, n, e), e = e.parent;
	}
}
function fr(e, t, n, r) {
	let i = pr(t, e, r, !0), a = pr("um", () => u(r[t], i), n);
	a.flags = 16;
}
function pr(e, t, n = X, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ze();
			let i = ga(n), a = I(t, n, e, r);
			return i(), Qe(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var mr = (e) => (t, n = X) => {
	ya && e !== "sp" || pr(e, (...e) => t(...e), n);
}, hr = mr("bm"), gr = mr("m"), _r = mr("bu"), vr = mr("u"), yr = mr("bum"), br = mr("um"), xr = mr("sp"), Sr = mr("rtg"), Cr = mr("rtc");
function wr(e, t = X) {
	pr("ec", e, t);
}
var Tr = /* @__PURE__ */ Symbol.for("v-ndc");
function Er(e, t, n, r) {
	let i, a = n && n[r], o = p(e);
	if (o || v(e)) {
		let n = o && /* @__PURE__ */ Jt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ j(e), s = /* @__PURE__ */ Yt(e), e = dt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Qt(N(e[n])) : N(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (b(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
var Dr = (e) => e ? va(e) ? Da(e) : Dr(e.parent) : null, Or = /* @__PURE__ */ l(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Dr(e.parent),
	$root: (e) => Dr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Lr(e),
	$forceUpdate: (e) => e.f ||= () => {
		En(e.update);
	},
	$nextTick: (e) => e.n ||= wn.bind(e.proxy),
	$watch: (e) => Kn.bind(e)
}), kr = (e, t) => e !== r && !e.__isScriptSetup && f(e, t), Ar = {
	get({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: n, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (t[0] !== "$") {
			let e = s[t];
			if (e !== void 0) switch (e) {
				case 1: return i[t];
				case 2: return a[t];
				case 4: return n[t];
				case 3: return o[t];
			}
			else if (kr(i, t)) return s[t] = 1, i[t];
			else if (a !== r && f(a, t)) return s[t] = 2, a[t];
			else if (f(o, t)) return s[t] = 3, o[t];
			else if (n !== r && f(n, t)) return s[t] = 4, n[t];
			else Mr && (s[t] = 0);
		}
		let u = Or[t], d, p;
		if (u) return t === "$attrs" && A(e.attrs, "get", ""), u(e);
		if ((d = c.__cssModules) && (d = d[t])) return d;
		if (n !== r && f(n, t)) return s[t] = 4, n[t];
		if (p = l.config.globalProperties, f(p, t)) return p[t];
	},
	set({ _: e }, t, n) {
		let { data: i, setupState: a, ctx: o } = e;
		return kr(a, t) ? (a[t] = n, !0) : i !== r && f(i, t) ? (i[t] = n, !0) : f(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(n[c] || e !== r && c[0] !== "$" && f(e, c) || kr(t, c) || f(o, c) || f(i, c) || f(Or, c) || f(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? f(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function jr(e) {
	return p(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Mr = !0;
function Nr(e) {
	let t = Lr(e), n = e.proxy, r = e.ctx;
	Mr = !1, t.beforeCreate && Fr(t.beforeCreate, e, "bc");
	let { data: i, computed: o, methods: s, watch: c, provide: l, inject: u, created: d, beforeMount: f, mounted: m, beforeUpdate: h, updated: g, activated: v, deactivated: y, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: ee, render: te, renderTracked: ne, renderTriggered: re, errorCaptured: ie, serverPrefetch: ae, expose: w, inheritAttrs: oe, components: se, directives: ce, filters: le } = t;
	if (u && Pr(u, r, null), s) for (let e in s) {
		let t = s[e];
		_(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		b(t) && (e.data = /* @__PURE__ */ Wt(t));
	}
	if (Mr = !0, o) for (let e in o) {
		let t = o[e], i = ka({
			get: _(t) ? t.bind(n, n) : _(t.get) ? t.get.bind(n, n) : a,
			set: !_(t) && _(t.set) ? t.set.bind(n) : a
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (c) for (let e in c) Ir(c[e], r, n, e);
	if (l) {
		let e = _(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			zn(t, e[t]);
		});
	}
	d && Fr(d, e, "c");
	function T(e, t) {
		p(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (T(hr, f), T(gr, m), T(_r, h), T(vr, g), T(lr, v), T(ur, y), T(wr, ie), T(Cr, ne), T(Sr, re), T(yr, S), T(br, ee), T(xr, ae), p(w)) {
		if (w.length) {
			let t = e.exposed ||= {};
			w.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	te && e.render === a && (e.render = te), oe != null && (e.inheritAttrs = oe), se && (e.components = se), ce && (e.directives = ce), ae && nr(e);
}
function Pr(e, t, n = a) {
	p(e) && (e = Hr(e));
	for (let n in e) {
		let r = e[n], i;
		i = b(r) ? "default" in r ? Bn(r.from || n, r.default, !0) : Bn(r.from || n) : Bn(r), /* @__PURE__ */ P(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Fr(e, t, n) {
	I(p(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Ir(e, t, n, r) {
	let i = r.includes(".") ? qn(n, r) : () => n[r];
	if (v(e)) {
		let n = t[e];
		_(n) && Wn(i, n);
	} else if (_(e)) Wn(i, e.bind(n));
	else if (b(e)) {
		if (p(e)) e.forEach((e) => Ir(e, t, n, r));
		else {
			let r = _(e.handler) ? e.handler.bind(n) : t[e.handler];
			_(r) && Wn(i, r, e);
		}
	}
}
function Lr(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Rr(c, e, o, !0)), Rr(c, t, o)), b(t) && a.set(t, c), c;
}
function Rr(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Rr(e, a, n, !0), i && i.forEach((t) => Rr(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = zr[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var zr = {
	data: Br,
	props: Wr,
	emits: Wr,
	methods: Ur,
	computed: Ur,
	beforeCreate: V,
	created: V,
	beforeMount: V,
	mounted: V,
	beforeUpdate: V,
	updated: V,
	beforeDestroy: V,
	beforeUnmount: V,
	destroyed: V,
	unmounted: V,
	activated: V,
	deactivated: V,
	errorCaptured: V,
	serverPrefetch: V,
	components: Ur,
	directives: Ur,
	watch: Gr,
	provide: Br,
	inject: Vr
};
function Br(e, t) {
	return t ? e ? function() {
		return l(_(e) ? e.call(this, this) : e, _(t) ? t.call(this, this) : t);
	} : t : e;
}
function Vr(e, t) {
	return Ur(Hr(e), Hr(t));
}
function Hr(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function V(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Ur(e, t) {
	return e ? l(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Wr(e, t) {
	return e ? p(e) && p(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : l(/* @__PURE__ */ Object.create(null), jr(e), jr(t ?? {})) : t;
}
function Gr(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = l(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = V(e[r], t[r]);
	return n;
}
function Kr() {
	return {
		app: null,
		config: {
			isNativeTag: o,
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
var qr = 0;
function Jr(e, t) {
	return function(n, r = null) {
		_(n) || (n = l({}, n)), r != null && !b(r) && (r = null);
		let i = Kr(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: qr++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: ja,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && _(e.install) ? (a.add(e), e.install(c, ...t)) : _(e) && (a.add(e), e(c, ...t))), c;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), c;
			},
			component(e, t) {
				return t ? (i.components[e] = t, c) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, c) : i.directives[e];
			},
			mount(a, o, l) {
				if (!s) {
					let u = c._ceVNode || Y(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Da(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (I(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = Yr;
				Yr = c;
				try {
					return e();
				} finally {
					Yr = t;
				}
			}
		};
		return c;
	};
}
var Yr = null, Xr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${w(t)}Modifiers`] || e[`${se(t)}Modifiers`];
function Zr(e, t, ...n) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || r, a = n, o = t.startsWith("update:"), s = o && Xr(i, t.slice(7));
	s && (s.trim && (a = n.map((e) => v(e) ? e.trim() : e)), s.number && (a = a.map(fe)));
	let c, l = i[c = le(t)] || i[c = le(w(t))];
	!l && o && (l = i[c = le(se(t))]), l && I(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, I(u, e, 6, a);
	}
}
var Qr = /* @__PURE__ */ new WeakMap();
function $r(e, t, n = !1) {
	let r = n ? Qr : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!_(e)) {
		let r = (e) => {
			let n = $r(e, t, !0);
			n && (s = !0, l(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (b(e) && r.set(e, null), null) : (p(a) ? a.forEach((e) => o[e] = null) : l(o, a), b(e) && r.set(e, o), o);
}
function ei(e, t) {
	return !e || !s(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), f(e, t[0].toLowerCase() + t.slice(1)) || f(e, se(t)) || f(e, t));
}
function ti(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = In(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = ia(u.call(t, e, d, f, m, p, h)), y = s;
		} else {
			let e = t;
			v = ia(e.length > 1 ? e(f, {
				attrs: s,
				slots: o,
				emit: l
			}) : e(f, null)), y = t.props ? s : ri(s);
		}
	} catch (t) {
		Ui.length = 0, _n(t, e, 1), v = Y(W);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(c) && (y = ii(y, a)), b = ta(b, y, !1, !0));
	}
	return n.dirs && (b = ta(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && $n(Yn(b.type) && Qn(b) || b, n.transition), v = b, In(_), v;
}
function ni(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Yi(r)) {
			if (r.type !== W || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var ri = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || s(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, ii = (e, t) => {
	let n = {};
	for (let r in e) c(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function ai(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? oi(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (si(o, r, n) && !ei(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || oi(r, o, l) : !!o;
	return !1;
}
function oi(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!f(e, a) || si(t, e, a) && !ei(n, a)) return !0;
	}
	return !1;
}
function si(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && b(r) && b(i) ? !De(r, i) : r !== i;
}
function ci({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var li = {}, di = () => Object.create(li), fi = (e) => Object.getPrototypeOf(e) === li;
function pi(e, t, n, r = !1) {
	let i = {}, a = di();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), hi(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Gt(i) : e.type.props ? i : a, e.attrs = a;
}
function mi(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ M(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (ei(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (f(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = w(o);
						i[t] = gi(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		hi(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (f(t, a) || (r = se(a)) !== a && f(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = gi(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && f(t, e) || (delete a[e], l = !0);
	}
	l && ct(e.attrs, "set", "");
}
function hi(e, t, n, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (t) for (let r in t) {
		if (re(r)) continue;
		let l = t[r], u;
		a && f(a, u = w(r)) ? !o || !o.includes(u) ? n[u] = l : (c ||= {})[u] = l : ei(e.emitsOptions, r) || r in i && l === i[r] || (i[r] = l, s = !0);
	}
	if (o) {
		let t = /* @__PURE__ */ M(n), i = c || r;
		for (let r = 0; r < o.length; r++) {
			let s = o[r];
			n[s] = gi(a, t, s, i[s], e, !f(i, s));
		}
	}
	return s;
}
function gi(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = f(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && _(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = ga(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === se(n)) && (r = !0));
	}
	return r;
}
var _i = /* @__PURE__ */ new WeakMap();
function vi(e, t, n = !1) {
	let a = n ? _i : t.propsCache, o = a.get(e);
	if (o) return o;
	let s = e.props, c = {}, u = [], d = !1;
	if (!_(e)) {
		let r = (e) => {
			d = !0;
			let [n, r] = vi(e, t, !0);
			l(c, n), r && u.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!s && !d) return b(e) && a.set(e, i), i;
	if (p(s)) for (let e = 0; e < s.length; e++) {
		let t = w(s[e]);
		yi(t) && (c[t] = r);
	}
	else if (s) for (let e in s) {
		let t = w(e);
		if (yi(t)) {
			let n = s[e], r = c[t] = p(n) || _(n) ? { type: n } : l({}, n), i = r.type, a = !1, o = !0;
			if (p(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = _(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = _(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || f(r, "default")) && u.push(t);
		}
	}
	let m = [c, u];
	return b(e) && a.set(e, m), m;
}
function yi(e) {
	return e[0] !== "$" && !re(e);
}
var bi = (e) => e === "_" || e === "_ctx" || e === "$stable", xi = (e) => p(e) ? e.map(ia) : [ia(e)], Si = (e, t, n) => {
	if (t._n) return t;
	let r = Ln((...e) => xi(t(...e)), n);
	return r._c = !1, r;
}, Ci = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (bi(n)) continue;
		let i = e[n];
		if (_(i)) t[n] = Si(n, i, r);
		else if (i != null) {
			let e = xi(i);
			t[n] = () => e;
		}
	}
}, wi = (e, t) => {
	let n = xi(t);
	e.slots.default = () => n;
}, Ti = (e, t, n) => {
	for (let r in t) (n || !bi(r)) && (e[r] = t[r]);
}, Ei = (e, t, n) => {
	let r = e.slots = di();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Ti(r, t, n), n && de(r, "_", e, !0)) : Ci(t, r);
	} else t && wi(e, t);
}, Di = (e, t, n) => {
	let { vnode: i, slots: a } = e, o = !0, s = r;
	if (i.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? o = !1 : Ti(a, t, n) : (o = !t.$stable, Ci(t, a)), s = t;
	} else t && (wi(e, t), s = { default: 1 });
	if (o) for (let e in a) !bi(e) && s[e] == null && delete a[e];
}, H = Bi;
function Oi(e) {
	return ki(e);
}
function ki(e, t) {
	let n = me();
	n.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = a, insertStaticContent: _ } = e, v = (e, t, n, r = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Xi(e, t) && (r = Ce(e), ve(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === i && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case Vi:
				y(e, t, n, r);
				break;
			case W:
				b(e, t, n, r);
				break;
			case Hi:
				e ?? x(t, n, r, s);
				break;
			case U:
				se(e, t, n, r, a, o, s, c, l);
				break;
			default: f & 1 ? ee(e, t, n, r, a, o, s, c, l) : f & 6 ? ce(e, t, n, r, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, n, r, a, o, s, c, l, Te);
		}
		d != null && a ? ar(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && ar(e.ref, null, o, e, !0);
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
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ee = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) te(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), ae(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, te = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && ie(e.children, d, null, r, i, Ai(e, a), s, u), _ && Rn(e, null, r, "created"), ne(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !re(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && ca(f, r, e);
		}
		_ && Rn(e, null, r, "beforeMount");
		let v = Mi(i, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[zi] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && H(() => {
			try {
				f && ca(f, r, e), v && g.enter(d), _ && Rn(e, null, r, "mounted");
			} finally {}
		}, i);
	}, ne = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Ri(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				ne(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ie = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? aa(e[l]) : ia(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, ae = (e, t, n, i, a, o, s) => {
		let l = t.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = t;
		u |= e.patchFlag & 16;
		let m = e.props || r, h = t.props || r, g;
		if (n && ji(n, !1), (g = h.onVnodeBeforeUpdate) && ca(g, n, t, e), f && Rn(t, e, n, "beforeUpdate"), n && ji(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? w(e.dynamicChildren, d, l, n, i, Ai(t, a), o) : s || pe(e, t, l, null, n, i, Ai(t, a), o, !1), u > 0) {
			if (u & 16) oe(l, m, h, n, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], i = m[r], o = h[r];
					(o !== i || r === "value") && c(l, r, i, o, a, n);
				}
			}
			u & 1 && e.children !== t.children && p(l, t.children);
		} else !s && d == null && oe(l, m, h, n, a);
		((g = h.onVnodeUpdated) || f) && H(() => {
			g && ca(g, n, t, e), f && Rn(t, e, n, "updated");
		}, i);
	}, w = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Li(c), d = u && (c.type === U || !Xi(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, oe = (e, t, n, i, a) => {
		if (t !== n) {
			if (t !== r) for (let r in t) !re(r) && !(r in n) && c(e, r, t[r], null, a, i);
			for (let r in n) {
				if (re(r)) continue;
				let o = n[r], s = t[r];
				o !== s && r !== "value" && c(e, r, s, o, a, i);
			}
			"value" in n && c(e, "value", t.value, n.value, a);
		}
	}, se = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), ie(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (w(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Ni(e, t, !0)) : pe(e, t, n, f, i, a, s, c, l);
	}, ce = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : le(t, n, r, i, a, o, c) : T(e, t, c);
	}, le = (e, t, n, r, i, a, o) => {
		let s = e.component = fa(e, r, i);
		if (cr(e) && (s.ctx.renderer = Te), ba(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, de, o, a), !e.el) {
				let r = s.subTree = Y(W);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else de(s, e, t, n, i, a, o);
	}, T = (e, t, n) => {
		let r = t.component = e.component;
		if (ai(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, fe(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, de = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Fi(e);
					if (n) {
						t && (t.el = c.el, fe(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? H(t, i) : l());
							};
							t.flags = 48, H(t, i);
						});
						return;
					}
				}
				let u = t, d;
				ji(e, !1), t ? (t.el = c.el, fe(e, t, o)) : t = c, n && ue(n), (d = t.props && t.props.onVnodeBeforeUpdate) && ca(d, s, t, c), ji(e, !0);
				let f = ti(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || Li(p)), Ce(p), e, i, a), t.el = f.el, u === null && ci(e, f.el), r && H(r, i), (d = t.props && t.props.onVnodeUpdated) && H(() => ca(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = sr(t);
				if (ji(e, !1), l && ue(l), !m && (o = c && c.onVnodeBeforeMount) && ca(o, d, t), ji(e, !0), s && De) {
					let t = () => {
						e.subTree = ti(e), De(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = ti(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && H(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					H(() => ca(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && sr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && H(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Le(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => En(u), ji(e, !0), l();
	}, fe = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, mi(e, t.props, r, n), Di(e, t.children, n), Ze(), kn(e), Qe();
	}, pe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				ge(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				he(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && Se(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? ge(l, d, n, r, i, a, o, s, c) : Se(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && ie(d, n, r, i, a, o, s, c));
	}, he = (e, t, n, r, a, o, s, c, l) => {
		e ||= i, t ||= i;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let r = t[p] = l ? aa(t[p]) : ia(t[p]);
			v(e[p], r, n, null, a, o, s, c, l);
		}
		u > d ? Se(e, a, o, !0, !1, f) : ie(t, n, r, a, o, s, c, l, f);
	}, ge = (e, t, n, r, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let r = e[u], i = t[u] = l ? aa(t[u]) : ia(t[u]);
			if (Xi(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let r = e[f], i = t[p] = l ? aa(t[p]) : ia(t[p]);
			if (Xi(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, i = e < d ? t[e].el : r;
				for (; u <= p;) v(null, t[u] = l ? aa(t[u]) : ia(t[u]), n, i, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) ve(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? aa(t[u]) : ia(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let r = e[u];
				if (y >= b) {
					ve(r, a, o, !0);
					continue;
				}
				let i;
				if (r.key != null) i = g.get(r.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && Xi(r, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? ve(r, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(r, t[i], n, null, a, o, s, c, l), y++);
			}
			let ee = x ? Pi(C) : i;
			for (_ = ee.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, i = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Li(f) : r;
				C[u] === 0 ? v(null, i, n, p, a, o, s, c, l) : x && (_ < 0 || u !== ee[_] ? _e(i, n, p, 2) : _--);
			}
		}
	}, _e = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) _e(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, Te);
		else if (c === U) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) _e(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === Hi) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[Xn] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), H(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[Xn];
					a._isLeaving && a[Xn](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, ve = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Ze(), ar(s, null, n, e, !0), Qe()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !sr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && ca(_, t, e), u & 6) xe(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Rn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, Te, r) : l && !l.hasOnce && (a !== U || d > 0 && d & 64) ? Se(l, t, n, !1, !0) : (a === U && d & 384 || !i && u & 16) && Se(c, t, n), r && ye(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && H(() => {
			_ && ca(_, t, e), h && Rn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ye = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === U;
		if (a && !i) {
			be(n, r);
			return;
		}
		if (t === Hi) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? er(e) : e, c = () => {
			a ? m(n) && be(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, be = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, xe = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Ii(c), Ii(l), r && ue(r), i.stop(), a ? (a.flags |= 8, ve(o, e, t, n)) : o && (o.transition = e.vnode.transition, ve(o, e, t, n)), s && H(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, H(u, t);
	}, Se = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) ve(e[o], t, n, r, i);
	}, Ce = (e) => {
		if (e.shapeFlag & 6) return Ce(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Jn];
		return n ? h(n) : t;
	}, we = (e, t, n) => {
		Mn(() => {
			e == null ? t._vnode && ve(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : da());
	}, Te = {
		p: v,
		um: ve,
		m: _e,
		r: ye,
		mt: le,
		mc: ie,
		pc: pe,
		pbc: w,
		n: Ce,
		o: e
	}, Ee, De;
	return t && ([Ee, De] = t(Te)), {
		render: we,
		hydrate: Ee,
		createApp: Jr(we, Ee)
	};
}
function Ai({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ji({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Mi(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ni(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (p(r) && p(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = aa(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Ni(t, a)), a.type === Vi && (a.patchFlag === -1 && (a = i[e] = aa(a)), a.el = t.el), a.type === W && !a.el && (a.el = t.el);
	}
}
function Pi(e) {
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
function Fi(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Fi(t);
}
function Ii(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Li(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return Li(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? Li(n.activeBranch) : null;
}
var Ri = (e) => e.__isSuspense, zi = /* @__PURE__ */ Symbol("_deferredEnter");
function Bi(e, t) {
	t && t.pendingBranch ? p(e) ? t.effects.push(...e) : t.effects.push(e) : On(e);
}
var U = /* @__PURE__ */ Symbol.for("v-fgt"), Vi = /* @__PURE__ */ Symbol.for("v-txt"), W = /* @__PURE__ */ Symbol.for("v-cmt"), Hi = /* @__PURE__ */ Symbol.for("v-stc"), Ui = [], G = null;
function K(e = !1) {
	Ui.push(G = e ? null : []);
}
function Wi() {
	Ui.pop(), G = Ui[Ui.length - 1] || null;
}
var Gi = 1;
function Ki(e, t = !1) {
	Gi += e, e < 0 && G && t && (G.hasOnce = !0);
}
function qi(e) {
	return e.dynamicChildren = Gi > 0 ? G || i : null, Wi(), Gi > 0 && G && G.push(e), e;
}
function q(e, t, n, r, i, a) {
	return qi(J(e, t, n, r, i, a, !0));
}
function Ji(e, t, n, r, i) {
	return qi(Y(e, t, n, r, i, !0));
}
function Yi(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Xi(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Zi = ({ key: e }) => e ?? null, Qi = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : v(e) || /* @__PURE__ */ P(e) || _(e) ? {
	i: z,
	r: e,
	k: t,
	f: !!n
} : e);
function J(e, t = null, n = null, r = 0, i = null, a = e === U ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Zi(t),
		ref: t && Qi(t),
		scopeId: Fn,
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
	return s ? (oa(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= v(n) ? 8 : 16), Gi > 0 && !o && G && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && G.push(c), c;
}
var Y = $i;
function $i(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Tr || (e = W), Yi(e)) {
		let r = ta(e, t, !0);
		return n && oa(r, n), Gi > 0 && !a && G && (r.shapeFlag & 6 ? G[G.indexOf(e)] = r : G.push(r)), r.patchFlag = -2, r;
	}
	if (Oa(e) && (e = e.__vccOpts), t) {
		t = ea(t);
		let { class: e, style: n } = t;
		e && !v(e) && (t.class = be(e)), b(n) && (/* @__PURE__ */ Xt(n) && !p(n) && (n = l({}, n)), t.style = he(n));
	}
	let o = v(e) ? 1 : Ri(e) ? 128 : Yn(e) ? 64 : b(e) ? 4 : _(e) ? 2 : 0;
	return J(e, t, n, r, i, o, a, !0);
}
function ea(e) {
	return e ? /* @__PURE__ */ Xt(e) ? l({}, e) : fi(e) ? l({}, e[wa] || e) : e : null;
}
function ta(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? sa(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Zi(l),
		ref: t && t.ref ? n && a ? p(a) ? a.concat(Qi(t)) : [a, Qi(t)] : Qi(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== U ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && ta(e.ssContent),
		ssFallback: e.ssFallback && ta(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && $n(u, c.clone(u)), u;
}
function na(e = " ", t = 0) {
	return Y(Vi, null, e, t);
}
function ra(e = "", t = !1) {
	return t ? (K(), Ji(W, null, e)) : Y(W, null, e);
}
function ia(e) {
	return e == null || typeof e == "boolean" ? Y(W) : p(e) ? Y(U, null, e.slice()) : Yi(e) ? aa(e) : Y(Vi, null, String(e));
}
function aa(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : ta(e);
}
function oa(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (p(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), oa(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !fi(t) ? t._ctx = z : r === 3 && z && (z.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (_(t)) {
		if (r & 65) {
			oa(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: z
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [na(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function sa(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = be([t.class, r.class]));
		else if (e === "style") t.style = he([t.style, r.style]);
		else if (s(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(p(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !c(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function ca(e, t, n, r = null) {
	I(e, t, 7, [n, r]);
}
var la = /* @__PURE__ */ Kr(), ua = 0;
function da() {
	return ua;
}
function fa(e, t, n) {
	let i = e.type, a = (t ? t.appContext : e.appContext) || la, o = {
		uid: ua++,
		vnode: e,
		type: i,
		parent: t,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Me(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: t ? t.provides : Object.create(a.provides),
		ids: t ? t.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: vi(i, a),
		emitsOptions: $r(i, a),
		emit: null,
		emitted: null,
		propsDefaults: r,
		inheritAttrs: i.inheritAttrs,
		ctx: r,
		data: r,
		props: r,
		attrs: r,
		slots: r,
		refs: r,
		setupState: r,
		setupContext: null,
		suspense: n,
		suspenseId: n ? n.pendingId : 0,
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
	return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = Zr.bind(null, o), e.ce && e.ce(o), o;
}
var X = null, pa = () => X || z, ma, ha;
{
	let e = me(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	ma = t("__VUE_INSTANCE_SETTERS__", (e) => X = e), ha = t("__VUE_SSR_SETTERS__", (e) => ya = e);
}
var ga = (e) => {
	let t = X;
	return ma(e), e.scope.on(), () => {
		e.scope.off(), ma(t);
	};
}, _a = () => {
	X && X.scope.off(), ma(null);
};
function va(e) {
	return e.vnode.shapeFlag & 4;
}
var ya = !1;
function ba(e, t = !1, n = !1) {
	t && ha(t);
	let { props: r, children: i } = e.vnode, a = va(e);
	pi(e, r, a, t), Ei(e, i, n || t);
	let o = a ? xa(e, t) : void 0;
	return t && ha(!1), o;
}
function xa(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Ar);
	let { setup: r } = n;
	if (r) {
		Ze();
		let n = e.setupContext = r.length > 1 ? Ea(e) : null, i = ga(e), a = gn(r, e, 0, [e.props, n]), o = x(a);
		if (Qe(), i(), (o || e.sp) && !sr(e) && nr(e), o) {
			if (a.then(_a, _a), t) return a.then((n) => {
				ha(!0);
				try {
					Sa(e, n, t);
				} finally {
					ha(!1);
				}
			}).catch((t) => {
				_n(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else Sa(e, a, t);
	} else Ca(e, t);
}
function Sa(e, t, n) {
	_(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : b(t) && (e.setupState = rn(t)), Ca(e, n);
}
function Ca(e, t, n) {
	let r = e.type;
	e.render ||= r.render || a;
	{
		let t = ga(e);
		Ze();
		try {
			Nr(e);
		} finally {
			Qe(), t();
		}
	}
}
var wa = /* @__PURE__ */ Symbol(), Ta = { get(e, t) {
	return A(e, "get", ""), t === wa ? e : e[t];
} };
function Ea(e) {
	return {
		attrs: new Proxy(e.attrs, Ta),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Da(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(rn(Zt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Or) return Or[n](e);
		},
		has(e, t) {
			return t in e || t in Or;
		}
	}) : e.proxy;
}
function Oa(e) {
	return _(e) && "__vccOpts" in e;
}
var ka = (e, t) => /* @__PURE__ */ ln(e, t, ya);
function Aa(e, t, n) {
	try {
		Ki(-1);
		let r = arguments.length;
		return r === 2 ? b(t) && !p(t) ? Yi(t) ? Y(e, null, [t]) : Y(e, t) : Y(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && Yi(n) && (n = [n]), Y(e, t, n));
	} finally {
		Ki(1);
	}
}
var ja = "3.5.45", Ma = void 0, Na = typeof window < "u" && window.trustedTypes;
if (Na) try {
	Ma = /* @__PURE__ */ Na.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Pa = Ma ? (e) => Ma.createHTML(e) : (e) => e, Fa = "http://www.w3.org/2000/svg", Ia = "http://www.w3.org/1998/Math/MathML", La = typeof document < "u" ? document : null, Ra = La && /* @__PURE__ */ La.createElement("template"), za = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? La.createElementNS(Fa, e) : t === "mathml" ? La.createElementNS(Ia, e) : n ? La.createElement(e, { is: n }) : La.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => La.createTextNode(e),
	createComment: (e) => La.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => La.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Ra.innerHTML = Pa(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Ra.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Ba = /* @__PURE__ */ Symbol("_vtc");
function Va(e, t, n) {
	let r = e[Ba];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Ha = /* @__PURE__ */ Symbol("_vod"), Ua = /* @__PURE__ */ Symbol("_vsh"), Wa = /* @__PURE__ */ Symbol(""), Ga = /(?:^|;)\s*display\s*:/;
function Ka(e, t, n) {
	let r = e.style, i = v(n), a = !1;
	if (n && !i) {
		if (t) {
			if (v(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Ja(r, t, "");
			}
			else for (let e in t) n[e] ?? Ja(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Ja(r, i, "") : Qa(e, i, !v(t) && t ? t[i] : void 0, o) || Ja(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Wa];
			e && (n += ";" + e), r.cssText = n, a = Ga.test(n);
		}
	} else t && e.removeAttribute("style");
	Ha in e && (i && t === n || (e[Ha] = a ? r.display : ""), e[Ua] && (r.display = "none"));
}
var qa = /\s*!important$/;
function Ja(e, t, n) {
	if (p(n)) n.forEach((n) => Ja(e, t, n));
	else if (n ??= "", t.startsWith("--")) qa.test(n) ? e.setProperty(t, n.replace(qa, ""), "important") : e.setProperty(t, n);
	else {
		let r = Za(e, t);
		qa.test(n) ? e.setProperty(se(r), n.replace(qa, ""), "important") : e[r] = n;
	}
}
var Ya = [
	"Webkit",
	"Moz",
	"ms"
], Xa = {};
function Za(e, t) {
	let n = Xa[t];
	if (n) return n;
	let r = w(t);
	if (r !== "filter" && r in e) return Xa[t] = r;
	r = ce(r);
	for (let n = 0; n < Ya.length; n++) {
		let i = Ya[n] + r;
		if (i in e) return Xa[t] = i;
	}
	return t;
}
function Qa(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && v(r) && n === r;
}
var $a = "http://www.w3.org/1999/xlink";
function eo(e, t, n, r, i, a = xe(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS($a, t.slice(6, t.length)) : e.setAttributeNS($a, t, n) : n == null || a && !Se(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : y(n) ? String(n) : n);
}
function to(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Pa(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = Se(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function no(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function ro(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var io = /* @__PURE__ */ Symbol("_vei");
function ao(e, t, n, r, i = null) {
	let a = e[io] || (e[io] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = co(t);
		r ? no(e, n, a[t] = po(r, i), s) : o && (ro(e, n, o, s), a[t] = void 0);
	}
}
var oo = /(Once|Passive|Capture)$/, so = /^on:?(?:Once|Passive|Capture)$/;
function co(e) {
	let t, n;
	for (; (n = e.match(oo)) && !so.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : se(e.slice(2)), t];
}
var lo = 0, uo = /* @__PURE__ */ Promise.resolve(), fo = () => lo ||= (uo.then(() => lo = 0), Date.now());
function po(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (p(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && I(e, t, 5, a);
			}
		} else I(r, t, 5, [e]);
	};
	return n.value = e, n.attached = fo(), n;
}
var mo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, ho = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? Va(e, r, o) : t === "style" ? Ka(e, n, r) : s(t) ? c(t) || ao(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : go(e, t, r, o)) ? (to(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || eo(e, t, r, o, a, t !== "value")) : e._isVueCE && (_o(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !v(r))) ? to(e, w(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), eo(e, t, r, o));
};
function go(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && mo(t) && _(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return mo(t) && v(n) ? !1 : t in e;
}
function _o(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = w(t);
	return Array.isArray(n) ? n.some((e) => w(e) === r) : Object.keys(n).some((e) => w(e) === r);
}
var vo = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return p(t) ? (e) => ue(t, e) : t;
};
function yo(e) {
	e.target.composing = !0;
}
function bo(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var xo = /* @__PURE__ */ Symbol("_assign"), So = /* @__PURE__ */ Symbol("_initialValue");
function Co(e, t, n) {
	return t && (e = e.trim()), n && (e = fe(e)), e;
}
var Z = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[So] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[So] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[xo] = vo(i);
		let a = r || i.props && i.props.type === "number";
		no(e, t ? "change" : "input", (t) => {
			t.target.composing || e[xo](Co(e.value, n, a));
		}), (n || a) && no(e, "change", () => {
			e.value = Co(e.value, n, a);
		}), t || (no(e, "compositionstart", yo), no(e, "compositionend", bo), no(e, "change", bo));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[So];
		delete e[So], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[xo](Co(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[xo] = vo(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? fe(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, wo = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, no(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? fe(Do(e)) : Do(e)), r = e.multiple, i = r ? h(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? p(i) ? t.slice() : t : i];
			try {
				e[xo](i);
			} finally {
				wn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[xo] = vo(r);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		Eo(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[xo] = vo(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && To(t, r[1], r[0]) || Eo(e, t, n);
	}
};
function To(e, t, n) {
	if (!n || p(e)) return De(e, t);
	if (h(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function Eo(e, t, n = !1) {
	let r = e.multiple, i = p(t);
	if (!r || i || h(t)) {
		for (let a = 0, o = e.options.length; a < o; a++) {
			let o = e.options[a], s = Do(o);
			if (r) {
				if (i) {
					let e = typeof s;
					o.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(s)) : Oe(t, s) > -1;
				} else o.selected = t.has(s) || n && typeof s == "string" && t.has(fe(s));
			} else if (De(Do(o), t)) {
				e.selectedIndex !== a && (e.selectedIndex = a);
				return;
			}
		}
		!r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Do(e) {
	return "_value" in e ? e._value : e.value;
}
var Oo = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], ko = {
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
	exact: (e, t) => Oo.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ao = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = ko[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, jo = /* @__PURE__ */ l({ patchProp: ho }, za), Mo;
function No() {
	return Mo ||= Oi(jo);
}
var Po = ((...e) => {
	let t = No().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Io(e);
		if (!r) return;
		let i = t._component;
		_(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Fo(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Fo(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Io(e) {
	return v(e) ? document.querySelector(e) : e;
}
// node_modules/pinia/dist/pinia.mjs
var Lo = typeof window < "u", Ro, zo = (e) => Ro = e, Bo = Symbol();
function Vo(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var Ho;
(function(e) {
	e.direct = "direct", e.patchObject = "patch object", e.patchFunction = "patch function";
})(Ho ||= {});
var Uo = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function Wo(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function Go(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		Xo(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function Ko(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function qo(e) {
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
var Jo = typeof navigator == "object" ? navigator : { userAgent: "" }, Yo = /Macintosh/.test(Jo.userAgent) && /AppleWebKit/.test(Jo.userAgent) && !/Safari/.test(Jo.userAgent), Xo = Lo ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !Yo ? Zo : "msSaveOrOpenBlob" in Jo ? Qo : $o : () => {};
function Zo(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? qo(r) : Ko(r.href) ? Go(e, t, n) : (r.target = "_blank", qo(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		qo(r);
	}, 0));
}
function Qo(e, t = "download", n) {
	if (typeof e == "string") {
		if (Ko(e)) Go(e, t, n);
		else {
			let t = document.createElement("a");
			t.href = e, t.target = "_blank", setTimeout(function() {
				qo(t);
			});
		}
	} else navigator.msSaveOrOpenBlob(Wo(e, n), t);
}
function $o(e, t, n, r) {
	if (r ||= open("", "_blank"), r && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return Go(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(Uo.HTMLElement)) || "safari" in Uo, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || Yo) && typeof FileReader < "u") {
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
var { assign: es } = Object;
function ts() {
	let e = Ne(!0), t = e.run(() => /* @__PURE__ */ $t({})), n = [], r = [], i = Zt({
		install(e) {
			zo(i), i._a = e, e.provide(Bo, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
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
var ns = () => {};
function rs(e, t, n, r = ns) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && Pe() && Fe(i), i;
}
function is(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var as = (e) => e(), os = Symbol(), ss = Symbol();
function cs(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!t.hasOwnProperty(n)) continue;
		let r = t[n], i = e[n];
		e[n] = Vo(i) && Vo(r) && e.hasOwnProperty(n) && !/* @__PURE__ */ P(r) && !/* @__PURE__ */ Jt(r) ? cs(i, r) : r;
	}
	return e;
}
var ls = Symbol();
function us(e) {
	return !Vo(e) || !Object.prototype.hasOwnProperty.call(e, ls);
}
var { assign: ds } = Object;
function fs(e) {
	return !!(/* @__PURE__ */ P(e) && e.effect);
}
function ps(e, t, n, r) {
	let { state: i, actions: a, getters: o } = t, s = n.state.value[e], c;
	function l() {
		return s || 
		/* istanbul ignore if */
		(n.state.value[e] = i ? i() : {}), ds(/* @__PURE__ */ an(n.state.value[e]), a, Object.keys(o || {}).reduce((t, r) => (t[r] = Zt(ka(() => {
			zo(n);
			let t = n._s.get(e);
			return o[r].call(t, t);
		})), t), {}));
	}
	return c = ms(e, l, t, n, r, !0), c;
}
function ms(e, t, n = {}, r, i, a) {
	let o, s = ds({ actions: {} }, n), c = { deep: !0 }, l, u, d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p, m = r.state.value[e];
	!a && !m && 
	/* istanbul ignore if */
	(r.state.value[e] = {});
	let h;
	function g(t) {
		let n;
		l = u = !1, typeof t == "function" ? (t(r.state.value[e]), n = {
			type: Ho.patchFunction,
			storeId: e,
			events: p
		}) : (cs(r.state.value[e], t), n = {
			type: Ho.patchObject,
			payload: t,
			storeId: e,
			events: p
		});
		let i = h = Symbol();
		wn().then(() => {
			h === i && (l = !0);
		}), u = !0, is(d, n, r.state.value[e]);
	}
	let _ = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			ds(e, t);
		});
	} : ns;
	function v() {
		o.stop(), d.clear(), f.clear(), r._s.delete(e);
	}
	let y = (t, n = "") => {
		if (os in t) return t[ss] = n, t;
		let i = function() {
			zo(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
			function s(e) {
				a.add(e);
			}
			function c(e) {
				o.add(e);
			}
			is(f, {
				args: n,
				name: i[ss],
				store: b,
				after: s,
				onError: c
			});
			let l;
			try {
				l = t.apply(this && this.$id === e ? this : b, n);
			} catch (e) {
				throw is(o, e), e;
			}
			return l instanceof Promise ? l.then((e) => (is(a, e), e)).catch((e) => (is(o, e), Promise.reject(e))) : (is(a, l), l);
		};
		return i[os] = !0, i[ss] = n, i;
	}, b = /* @__PURE__ */ Wt({
		_p: r,
		$id: e,
		$onAction: rs.bind(null, f),
		$patch: g,
		$reset: _,
		$subscribe(t, n = {}) {
			let i = rs(d, t, n.detached, () => a()), a = o.run(() => Wn(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? u : l) && t({
					storeId: e,
					type: Ho.direct,
					events: p
				}, r);
			}, ds({}, c, n)));
			return i;
		},
		$dispose: v
	});
	r._s.set(e, b);
	let x = (r._a && r._a.runWithContext || as)(() => r._e.run(() => (o = Ne()).run(() => t({ action: y }))));
	for (let t in x) {
		let n = x[t];
		/* @__PURE__ */ P(n) && !fs(n) || /* @__PURE__ */ Jt(n) ? a || (m && us(n) && (/* @__PURE__ */ P(n) ? n.value = m[t] : cs(n, m[t])), r.state.value[e][t] = n) : typeof n == "function" && (x[t] = y(n, t), s.actions[t] = n);
	}
	return ds(b, x), ds(/* @__PURE__ */ M(b), x), Object.defineProperty(b, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			g((t) => {
				ds(t, e);
			});
		}
	}), r._p.forEach((e) => {
		ds(b, o.run(() => e({
			store: b,
			app: r._a,
			pinia: r,
			options: s
		})));
	}), m && a && n.hydrate && n.hydrate(b.$state, m), l = !0, u = !0, b;
}
function hs(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = Vn();
		return n ||= o ? Bn(Bo, null) : null, n && zo(n), n = Ro, n._s.has(e) || (i ? ms(e, t, r, n) : ps(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}
// src/module/apps/multi-attack/state/multi-attack-store.ts
var gs = hs("multi-attack", () => {
	let e = /* @__PURE__ */ Wt({
		attackModifier: 0,
		attackOptionId: "",
		attacks: 1,
		defenseModifier: 0,
		defenseOptionId: ""
	}), t = /* @__PURE__ */ $t(""), n = /* @__PURE__ */ $t(!1), r = /* @__PURE__ */ $t();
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
}), _s = { class: "hint" }, vs = {
	key: 0,
	class: "status error",
	role: "alert"
}, ys = {
	key: 1,
	class: "status success",
	role: "status"
}, bs = { "aria-labelledby": "multi-attack-pair" }, xs = { id: "multi-attack-pair" }, Ss = { class: "fields" }, Cs = { class: "wide" }, ws = ["label"], Ts = ["value"], Es = ["label"], Ds = ["value"], Os = { class: "actions" }, ks = ["disabled"], As = /*@__PURE__*/ tr({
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
		let t = e, n = gs();
		n.initialize(t.initialConfiguration);
		let r = ka(() => o(t.attackOptions)), i = ka(() => o(t.defenseOptions));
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
		return (t, o) => (K(), q("form", {
			class: "multi-attack",
			onSubmit: Ao(a, ["prevent"])
		}, [
			J("header", null, [o[5] ||= J("h1", null, "Resolve Multiple Attacks", -1), J("p", _s, " Stage one attack through WFRP’s standard roll dialog, repeat it against " + E(e.defenderName) + ", then post one summary card with native damage actions. ", 1)]),
			F(n).error ? (K(), q("p", vs, E(F(n).error), 1)) : ra("", !0),
			F(n).summary ? (K(), q("p", ys, " Posted " + E(F(n).summary.results.length) + " results: " + E(F(n).summary.attackWins) + " attack wins, " + E(F(n).summary.defenseWins) + " defense wins, and " + E(F(n).summary.totalDamage) + " potential damage. Apply individual hits or all remaining damage from the chat card. ", 1)) : ra("", !0),
			J("section", bs, [
				J("h2", xs, E(e.attackerName) + " → " + E(e.defenderName), 1),
				J("div", Ss, [
					J("fieldset", Cs, [
						o[6] ||= J("legend", null, "Number of identical attacks", -1),
						o[7] ||= J("label", { for: "multi-attack-count" }, "Attacks", -1),
						B(J("input", {
							id: "multi-attack-count",
							"onUpdate:modelValue": o[0] ||= (e) => F(n).configuration.attacks = e,
							max: "100",
							min: "1",
							required: "",
							step: "1",
							type: "number"
						}, null, 512), [[
							Z,
							F(n).configuration.attacks,
							void 0,
							{ number: !0 }
						]]),
						o[8] ||= J("p", { class: "hint" }, "Up to 100 opposed Tests can be resolved in one batch.", -1)
					]),
					J("fieldset", null, [
						J("legend", null, E(e.attackerName) + " attacks with", 1),
						o[9] ||= J("label", { for: "multi-attack-option" }, "Test option", -1),
						B(J("select", {
							id: "multi-attack-option",
							"onUpdate:modelValue": o[1] ||= (e) => F(n).configuration.attackOptionId = e
						}, [(K(!0), q(U, null, Er(r.value, ([e, t]) => (K(), q("optgroup", {
							key: e,
							label: e
						}, [(K(!0), q(U, null, Er(t, (e) => (K(), q("option", {
							key: e.id,
							value: e.id
						}, E(e.label), 9, Ts))), 128))], 8, ws))), 128))], 512), [[wo, F(n).configuration.attackOptionId]])
					]),
					J("fieldset", null, [
						J("legend", null, E(e.defenderName) + " responds with", 1),
						o[10] ||= J("label", { for: "multi-defense-option" }, "Test option", -1),
						B(J("select", {
							id: "multi-defense-option",
							"onUpdate:modelValue": o[2] ||= (e) => F(n).configuration.defenseOptionId = e
						}, [(K(!0), q(U, null, Er(i.value, ([e, t]) => (K(), q("optgroup", {
							key: e,
							label: e
						}, [(K(!0), q(U, null, Er(t, (e) => (K(), q("option", {
							key: e.id,
							value: e.id
						}, E(e.label), 9, Ds))), 128))], 8, Es))), 128))], 512), [[wo, F(n).configuration.defenseOptionId]])
					]),
					J("fieldset", null, [
						o[11] ||= J("legend", null, "Attack dialog starting modifier", -1),
						o[12] ||= J("label", { for: "multi-attack-modifier" }, "Starting modifier", -1),
						B(J("input", {
							id: "multi-attack-modifier",
							"onUpdate:modelValue": o[3] ||= (e) => F(n).configuration.attackModifier = e,
							required: "",
							step: "1",
							type: "number"
						}, null, 512), [[
							Z,
							F(n).configuration.attackModifier,
							void 0,
							{ number: !0 }
						]])
					]),
					J("fieldset", null, [
						o[13] ||= J("legend", null, "Response starting modifier", -1),
						o[14] ||= J("label", { for: "multi-defense-modifier" }, "Starting modifier", -1),
						B(J("input", {
							id: "multi-defense-modifier",
							"onUpdate:modelValue": o[4] ||= (e) => F(n).configuration.defenseModifier = e,
							required: "",
							step: "1",
							type: "number"
						}, null, 512), [[
							Z,
							F(n).configuration.defenseModifier,
							void 0,
							{ number: !0 }
						]])
					])
				]),
				o[15] ||= J("p", {
					class: "note",
					role: "note"
				}, " Resolve opens WFRP’s attack dialog once. Its range, difficulty, talent/effect modifiers, ammunition choice, and other selections are staged for every attack. WFRP recomputes the selected response and opposed effects for each result; ordinary roll cards stay hidden. ", -1),
				J("div", Os, [J("button", {
					disabled: F(n).resolving,
					type: "submit"
				}, E(F(n).resolving ? "Staging and resolving…" : "Stage Attack and Resolve"), 9, ks)])
			])
		], 32));
	}
}), js = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Ms = /*#__PURE__*/ js(As, [["__scopeId", "data-v-d69e3554"]]), Ns = .5, Ps = .25, Fs = 2.5, Is = .05, Ls = "#3a2a1e", Rs = "#d9a44f", zs = {
	tiny: 5,
	ltl: 5,
	sml: 5,
	avg: 5,
	lrg: 3,
	enor: 2,
	mnst: 1
}, Bs = {
	tiny: "Tiny",
	ltl: "Little",
	sml: "Small",
	avg: "Average",
	lrg: "Large",
	enor: "Enormous",
	mnst: "Monstrous"
}, Vs = {
	tiny: .3,
	ltl: .5,
	sml: .8,
	avg: 1,
	lrg: 2,
	enor: 3,
	mnst: 4
}, Hs = {
	tiny: 1,
	ltl: 1,
	sml: 1,
	avg: 1,
	lrg: 2,
	enor: 3,
	mnst: 4
}, Us = [
	"tiny",
	"ltl",
	"sml",
	"avg",
	"lrg",
	"enor",
	"mnst"
], Ws = 1e-9;
function Gs(e) {
	return Vs[e] / 2;
}
function Ks(e, t) {
	let n = Gs(e), r = t * n * n, i = e;
	for (let t of Us.slice(Us.indexOf(e) + 1)) {
		let e = Vs[t];
		if (r + Ws < e * e) break;
		i = t;
	}
	return i;
}
// src/module/functions/unit/attachments.ts
var qs = [
	"none",
	"champion",
	"standardBearer",
	"musician"
], Js = {
	champion: "Champion",
	musician: "Musician",
	none: "No role",
	standardBearer: "Standard Bearer"
}, Ys = /^language\s*\(\s*battle(\s+tongue)?\s*\)$/i;
function Xs(e) {
	for (let t of e) if (Ys.test(t.name.trim()) && t.advances >= 1) return !0;
	return !1;
}
function Zs(e) {
	return typeof e == "string" && qs.includes(e);
}
function Qs(e, t) {
	let n = /* @__PURE__ */ new Set();
	return e.map((e) => {
		let r = Math.min(Math.max(Math.floor(e), 0), Math.max(t - 1, 0));
		for (let e = 0; e < t; e++) for (let i of [r - e, r + e]) if (i >= 0 && i < t && !n.has(i)) return n.add(i), i;
		return r;
	});
}
function $s(e, t) {
	let n = new Set(e), r = (t - 1) / 2;
	for (let e = 0;; e++) {
		let i = Array.from({ length: t }, (e, t) => t).sort((e, t) => Math.abs(e - r) - Math.abs(t - r) || e - t);
		for (let r of i) {
			let i = e * t + r;
			if (!n.has(i)) return i;
		}
	}
}
function ec(e) {
	let t = e.rotationDegrees * Math.PI / 180, n = e.slotOffset.x * e.gridSize, r = e.slotOffset.y * e.gridSize, i = n * Math.cos(t) - r * Math.sin(t), a = n * Math.sin(t) + r * Math.cos(t);
	return {
		x: e.unitCenter.x + i - e.tokenWidth * e.gridSize / 2,
		y: e.unitCenter.y + a - e.tokenHeight * e.gridSize / 2
	};
}
function tc(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) {
		if (typeof n != "object" || !n) continue;
		let e = n, r = nc(e.original), i = Number(e.slot);
		typeof e.tokenId != "string" || !r || !Number.isInteger(i) || i < 0 || t.push({
			original: r,
			...typeof e.previousAutoCalcSize == "boolean" ? { previousAutoCalcSize: e.previousAutoCalcSize } : {},
			role: Zs(e.role) ? e.role : "none",
			slot: i,
			tokenId: e.tokenId
		});
	}
	return t;
}
function nc(e) {
	if (typeof e != "object" || !e) return;
	let t = e, n = {
		height: Number(t.height),
		scaleX: Number(t.scaleX),
		scaleY: Number(t.scaleY),
		width: Number(t.width)
	};
	return Object.values(n).every(Number.isFinite) && n.width > 0 && n.height > 0 ? n : void 0;
}
// src/module/functions/unit/volley.ts
function rc(e) {
	let t = e.individuals + (e.individuals > 0 ? e.reservedSlots.length : 0), n = new Set(e.individuals > 0 ? Qs(e.reservedSlots, t) : []), r = Math.ceil(t / e.rankWidth);
	return Array.from({ length: r }, (r, i) => {
		let a = 0;
		for (let r = 0; r < e.rankWidth; r++) {
			let o = i * e.rankWidth + r;
			o < t && !n.has(o) && a++;
		}
		return a;
	});
}
function ic(e) {
	let t = Math.max(Math.ceil(e.targetFaceWidth / e.baseSide - 1e-9), 1);
	return Math.min(e.frontRankModels, t + 2);
}
function ac(e) {
	let t = e.frontage * Math.max(e.sourceAttacks, 1), n = e.supporting ? Math.min(e.frontage, e.secondRankModels) : 0;
	return {
		contact: t,
		supporting: n,
		total: t + n
	};
}
function oc(e) {
	let t = Math.floor(e.attackerTarget / 10);
	return e.faces.map((n) => {
		let r = n >= 10, i = !r && n * 10 <= e.attackerTarget, a = t - n, o = e.defenderSL !== void 0, s = e.defenderSL ?? 0, c = !r && (o ? a > s || a === s && e.attackerTarget > (e.defenderTarget ?? 0) : i), l = a - (o ? s : 0), u = c ? Math.max(e.baseDamage + a - (e.melee && o ? s : 0), 0) : 0;
		return {
			criticalCandidate: c && n === 1,
			damage: u,
			face: n,
			fumble: r,
			hit: c,
			netSL: l,
			sl: a
		};
	});
}
// src/module/functions/unit/derive/state.ts
function sc(e, t, n = [], r = {}) {
	let i = e.wounds * e.startingIndividuals, a = Math.min(Math.max(t, 0), i), o = Math.ceil(a / e.wounds), s = o === 0 ? [] : [...n], c = o + s.length, l = zs[e.size], u = Math.ceil(c / l), d = Math.max(u - 1, 0), f = Math.floor(c / l), p = Math.max(f - 1, 0), m = !!r.attackedFromFlank, h = !!r.attackedFromRear, g = m || h, _ = Ks(e.size, c), v = rc({
		individuals: o,
		rankWidth: l,
		reservedSlots: s.map((e) => e.slot)
	}), y = ac({
		frontage: v[0] ?? 0,
		secondRankModels: v[1] ?? 0,
		sourceAttacks: e.attacks,
		supporting: !g
	}).total;
	return {
		additionalRanks: d,
		attackedFrom: {
			flank: m,
			rear: h
		},
		attachments: s,
		attacks: y,
		currentIndividuals: o,
		currentWounds: a,
		destroyed: o === 0,
		drilled: !!r.hasDrilled && f >= 1,
		extraFullRanks: p,
		formationModels: c,
		maximumWounds: i,
		fullRanks: f,
		rankBonus: g ? 0 : p * 10,
		rankBonusCancelled: g,
		rankModels: v,
		rankIncrement: l,
		ranks: u,
		size: _,
		source: e,
		turningCost: Math.min(Hs[_], e.movement)
	};
}
// src/module/functions/unit/is-unit-size.ts
var cc = [
	"tiny",
	"ltl",
	"sml",
	"avg",
	"lrg",
	"enor",
	"mnst"
];
function lc(e) {
	return typeof e == "string" && cc.includes(e);
}
// src/module/functions/unit/parse-unit-count.ts
function uc(e) {
	let t = typeof e == "number" ? e : Number(String(e).trim());
	if (!(!Number.isInteger(t) || t < 1)) return t;
}
// src/module/functions/unit/is-unit-color.ts
var dc = /^#[0-9a-f]{6}$/i;
function fc(e) {
	return typeof e == "string" && dc.test(e);
}
// src/module/functions/unit/derive/attack-direction.ts
function pc(e) {
	let t = e.rotationDegrees * Math.PI / 180, n = e.attackerCenter.x - e.unitCenter.x, r = e.attackerCenter.y - e.unitCenter.y, i = n * Math.cos(t) + r * Math.sin(t), a = -n * Math.sin(t) + r * Math.cos(t), o = Math.max(e.formationWidth / 2, 2 ** -52), s = Math.max(e.formationDepth / 2, 2 ** -52);
	return Math.abs(i) / o > Math.abs(a) / s ? "flank" : a <= 0 ? "front" : "rear";
}
// src/module/wfrp/unit/engagement.ts
var mc = `flags.${e}.unitEngagement`;
function hc() {
	return typeof game > "u" || !game ? null : game.combat ?? null;
}
function gc(t) {
	let n = t.flags?.[e], r = typeof n == "object" && n ? n.unitEngagement : void 0, i = hc();
	return !r || r.combatId !== (i?.id ?? null) || r.round !== (i?.round ?? 0) ? {
		flank: !1,
		rear: !1
	} : {
		flank: !!r.flank,
		rear: !!r.rear
	};
}
async function _c(e, t, n = !0) {
	if (t === "front") return;
	let r = hc(), i = gc(e), a = {
		combatId: r?.id ?? null,
		flank: t === "flank" ? n : i.flank,
		rear: t === "rear" ? n : i.rear,
		round: r?.round ?? 0
	};
	await e.update({ [mc]: a });
}
function vc(e, t, n) {
	let r = t.parent?.grid.size ?? 100, i = t._source ?? t, a = n._source ?? n, o = zs[e.source.size], s = Gs(e.source.size) * r;
	return pc({
		attackerCenter: {
			x: a.x + a.width * r / 2,
			y: a.y + a.height * r / 2
		},
		formationDepth: Math.max(e.ranks, 1) * s,
		formationWidth: Math.max(Math.min(e.formationModels, o), 1) * s,
		rotationDegrees: i.rotation,
		unitCenter: {
			x: i.x + i.width * r / 2,
			y: i.y + i.height * r / 2
		}
	});
}
function yc(e) {
	let t = e;
	if (!t) return;
	if (t.isToken && t.token) return t.token;
	let n = t.getActiveTokens?.()[0];
	return n ? n.document : void 0;
}
function bc(e) {
	return Array.from(game?.user?.targets ?? []).find((t) => t.document.actor === e)?.document ?? yc(e);
}
function xc(e) {
	return Array.from(e.items).some((e) => e.type === "talent" && e.name.localeCompare("Drilled", void 0, { sensitivity: "base" }) === 0);
}
async function Sc(e, t, n) {
	let r = t?.actor, i = r ? n(r) : void 0;
	if (!r || !i || !r.isOwner) return;
	let a = yc(r), o = yc(e?.actor);
	if (!a || !o) return;
	let s = vc(i, a, o);
	s !== "front" && !i.attackedFrom[s] && await _c(r, s);
}
// src/module/wfrp/unit/document-state.ts
var Cc = `flags.${e}.unit`, wc = `flags.${e}.unitAttachments`, Tc = `${e}.managedUnitUpdate`, Ec = `${e}.unitUpdate`, Dc = 1, Oc = 0;
function kc(t) {
	let n = t.flags[e];
	if (!Mc(n)) return;
	let r = n.unit;
	if (!Mc(r) || r.schemaVersion !== 1) return;
	let i = r.source;
	if (!Mc(i) || !lc(i.size)) return;
	let a = Number(i.attacks), o = i.individualTokenRotation === void 0 ? Oc : Number(i.individualTokenRotation), s = i.individualTokenScale === void 0 ? Dc : Number(i.individualTokenScale), c = i.lockRotation, l = Number(i.movement), u = Number(i.wounds), d = i.tokenImage, f = Pc(i.tokenGeometry), p = Nc(i);
	if (!(!Number.isInteger(a) || a < 1 || !Number.isFinite(o) || !Number.isFinite(s) || s < .25 || s > 2.5 || typeof c != "boolean" || !Number.isFinite(l) || l < 0 || !Number.isFinite(u) || u <= 0 || typeof d != "string" || i.tokenGeometry !== void 0 && !f)) return {
		schemaVersion: 1,
		source: {
			attacks: a,
			...p,
			individualTokenRotation: o,
			individualTokenScale: s,
			lockRotation: c,
			movement: l,
			size: i.size,
			...f ? { tokenGeometry: f } : {},
			tokenImage: d,
			wounds: u
		}
	};
}
function Ac(t) {
	let n = t.flags[e];
	return t.type === "trait" && Mc(n) && Mc(n.unit);
}
function jc(e) {
	return Array.from(e.items).find(Ac);
}
function Q(e) {
	let t = jc(e);
	if (!t || t.system.enabled === !1) return;
	let n = kc(t), r = uc(t.system.specification.value);
	if (!n || !r) return;
	let i = {
		...n.source,
		army: n.source.army ?? "",
		baseFillColor: n.source.baseFillColor ?? "#3a2a1e",
		baseOutlineColor: n.source.baseOutlineColor ?? "#d9a44f",
		imageOffsetX: n.source.imageOffsetX ?? 0,
		imageOffsetY: n.source.imageOffsetY ?? 0,
		startingIndividuals: r
	}, a = gc(e);
	return sc(i, e.system.status.wounds.value, $(e), {
		attackedFromFlank: a.flank,
		attackedFromRear: a.rear,
		hasDrilled: xc(e)
	});
}
function $(t) {
	let n = t.flags?.[e];
	return Mc(n) ? tc(n.unitAttachments) : [];
}
function Mc(e) {
	return typeof e == "object" && !!e;
}
function Nc(e) {
	let t = {};
	fc(e.baseFillColor) && (t.baseFillColor = e.baseFillColor), fc(e.baseOutlineColor) && (t.baseOutlineColor = e.baseOutlineColor);
	for (let n of ["imageOffsetX", "imageOffsetY"]) {
		let r = e[n];
		typeof r == "number" && r >= -2 && r <= 2 && (t[n] = r);
	}
	return typeof e.army == "string" && e.army.trim() && (t.army = e.army.trim()), typeof e.previousAutoCalcSize == "boolean" && (t.previousAutoCalcSize = e.previousAutoCalcSize), t;
}
function Pc(e) {
	if (!Mc(e)) return;
	let t = Number(e.height), n = Number(e.scaleX), r = Number(e.scaleY), i = Number(e.width);
	if (!(!Number.isFinite(t) || t <= 0 || !Number.isFinite(n) || !Number.isFinite(r) || !Number.isFinite(i) || i <= 0)) return {
		height: t,
		scaleX: n,
		scaleY: r,
		width: i
	};
}
// src/module/foundry/apps/VueMount.ts
var Fc = class {
	#e;
	#t;
	#n = /* @__PURE__ */ Gt({});
	root() {
		return this.#t || (this.#t = document.createElement("div"), this.#t.classList.add("fvtt-wfrp-drowsy-content-root")), this.#t;
	}
	render(e, t, n) {
		for (let e of Object.keys(this.#n)) e in n || delete this.#n[e];
		Object.assign(this.#n, n), this.#e || (e.classList.add("fvtt-wfrp-drowsy-content-app"), e.replaceChildren(this.root()), this.#e = Po({ render: () => Aa(t, { ...this.#n }) }), this.#e.use(ts()), this.#e.mount(this.root()));
	}
	unmount() {
		this.#e?.unmount(), this.#e = void 0, this.#t = void 0;
	}
}, Ic = class extends foundry.applications.api.ApplicationV2 {
	#e = new Fc();
	getVueProps() {}
	async _renderHTML(e, t) {
		return this.#e.root();
	}
	_replaceHTML(e, t, n) {
		this.#e.render(t, this.getVueComponent(), this.getVueProps() ?? {});
	}
	_tearDown(e) {
		super._tearDown(e), this.#e.unmount();
	}
};
// src/module/wfrp/multi-attack/chat.ts
async function Lc(t) {
	let n = await Rc(t);
	await ChatMessage.create({
		content: n,
		flags: { [e]: { multiAttack: t } },
		speaker: { alias: `${t.attackerName} → ${t.defenderName}` }
	});
}
async function Rc(t) {
	return foundry.applications.handlebars.renderTemplate(`modules/${e}/templates/multi-attack/chat-card.hbs`, t);
}
// src/module/wfrp/multi-attack/options.ts
var zc = {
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
}, Bc = {
	skill: "Skills",
	trait: "Combat Traits",
	weapon: "Weapons"
};
function Vc(e, t = "attack") {
	let n = Array.from(e.items).filter(qc).map((e) => ({
		group: Bc[e.type] ?? "Other",
		id: `${e.type}:${e.id}`,
		kind: e.type,
		label: e.name
	})).sort(Jc), r = Object.entries(Gc()).map(([e, t]) => ({
		group: "Characteristics",
		id: `characteristic:${e}`,
		kind: "characteristic",
		label: t
	}));
	if (t === "attack") return [...n, ...r];
	let i = Kc(), a = n.find((e) => e.kind === "skill" && e.label === i);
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
function Hc(e, t) {
	if (t === "unopposed") return {
		id: t,
		kind: "unopposed",
		label: "Unopposed"
	};
	let [n, r] = t.split(":");
	if (n === "characteristic" && r && r in Gc()) return {
		id: t,
		key: r,
		kind: n,
		label: Gc()[r] ?? r
	};
	if (!r || ![
		"skill",
		"trait",
		"weapon"
	].includes(n ?? "")) throw Error(`Unsupported Test option: ${t}.`);
	let i = Array.from(e.items).find((e) => e.id === r && e.type === n);
	if (!i || !qc(i)) throw Error(`${e.name} no longer has the selected Test option.`);
	return {
		id: t,
		item: i,
		kind: n,
		label: i.name
	};
}
function Uc(e) {
	return (e.find((e) => e.kind === "weapon") ?? e.find((e) => e.kind === "trait") ?? e[0])?.id ?? "";
}
function Wc(e) {
	let t = Kc();
	return (e.find((e) => e.kind === "skill" && e.label === t) ?? e.find((e) => e.kind === "weapon") ?? e.find((e) => e.kind === "unopposed") ?? e.find((e) => e.id === "characteristic:ws") ?? e[0])?.id ?? "";
}
function Gc() {
	return game?.wfrp4e?.config.characteristics ?? zc;
}
function Kc() {
	return game?.i18n?.localize("NAME.Dodge") ?? "Dodge";
}
function qc(e) {
	return e.type === "skill" || e.type === "weapon" || e.type === "trait" && !!e.system.rollable?.value;
}
function Jc(e, t) {
	let n = [
		"Weapons",
		"Combat Traits",
		"Skills"
	];
	return n.indexOf(e.group) - n.indexOf(t.group) || e.label.localeCompare(t.label);
}
// src/module/functions/multi-attack/summarize.ts
function Yc({ attackerName: e, attackOptionLabel: t, defenderName: n, defenseOptionLabel: r, results: i }) {
	return {
		attackCriticals: Xc(i, "attack"),
		attackerName: e,
		attackOptionLabel: t,
		attackWins: i.filter((e) => e.winner === "attacker").length,
		defenseCriticals: Xc(i, "defense"),
		defenderName: n,
		defenseOptionLabel: r,
		defenseWins: i.filter((e) => e.winner === "defender").length,
		damageApplicationsAvailable: i.filter((e) => e.canApplyDamage).length,
		results: i,
		totalDamage: i.reduce((e, t) => e + (t.damage ?? 0), 0)
	};
}
function Xc(e, t) {
	return e.reduce((e, n) => e + n[t].tables.filter((e) => e.key.startsWith("crit")).length, 0);
}
// src/module/wfrp/multi-attack/map-result.ts
function Zc(e, t, n = !1) {
	let r = t.result.winner;
	if (!r) throw Error(`Opposed Test ${e} has no winner.`);
	let i = Qc(t.attackerTest), a = Qc(t.defenderTest), o = el(t.result.damage?.value), s = t.result.hitloc?.value;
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
function Qc(e) {
	let t = e.result;
	return {
		description: t.description ?? "",
		roll: el(t.roll) ?? 0,
		sl: el(t.SL) ?? 0,
		tables: Object.values(t.tables ?? {}).flatMap($c),
		target: el(t.target) ?? 0
	};
}
function $c(e) {
	return !e.key || !e.label ? [] : [{
		key: e.key,
		label: e.label,
		...Number.isFinite(e.modifier) ? { modifier: e.modifier } : {}
	}];
}
function el(e) {
	let t = Number(e);
	return Number.isFinite(t) ? t : void 0;
}
// src/module/wfrp/multi-attack/opposed-test.ts
var tl = { modifiers: {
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
async function nl(e, t, n) {
	let r = CONFIG.ChatMessage.dataModels.opposed;
	if (!r) throw Error("The WFRP4e opposed Test model is unavailable.");
	let i = new r({ opposedTestData: {
		attackerTestData: e.data,
		...n ? { defenderTestData: n.data } : {},
		opposeResult: foundry.utils.deepClone(tl)
	} }).opposedTest;
	if (n || i.createUnopposedDefender(t), i.attackerTest.renderRollCard = async () => void 0, i.defenderTest.renderRollCard = async () => void 0, !await i.evaluate() || !i.result.winner) throw Error("WFRP4e could not evaluate an opposed Test.");
	return i;
}
// src/module/wfrp/multi-attack/setup-test.ts
async function rl({ actor: e, attackerToken: t, modifier: n, option: r, target: i, type: a }) {
	let o = () => sl({
		actor: e,
		modifier: n,
		option: r,
		type: a,
		...t ? { attackerToken: t } : {},
		...i ? { target: i } : {}
	}, !1);
	return t ? dl(e, t, o) : o();
}
async function il(e) {
	let t = game?.wfrp4e?.rolls?.TestWFRP;
	if (!t) throw Error("The WFRP4e Test recreation API is unavailable.");
	let n = t.recreate(foundry.utils.deepClone(e.data));
	return await cl(n), n;
}
async function al(e) {
	return ll(e.actor, e.attackerTest, async () => {
		let t = await sl(e, !0);
		return await cl(t), t;
	});
}
async function ol(e, t) {
	await ll(e, t, async () => {
		let n = ul(t);
		await Promise.all(e.runScripts?.("targeted", {
			attacker: n,
			test: t
		}) ?? []);
	});
}
async function sl({ actor: e, attackerToken: t, modifier: n, option: r, target: i, type: a }, o) {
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
async function cl(e) {
	e.renderRollCard = async () => void 0, e.handleOpposed = async () => void 0, await e.roll();
}
async function ll(e, t, n) {
	let r = e, i = Object.getOwnPropertyDescriptor(r, "attacker"), a = Object.getOwnPropertyDescriptor(r, "isOpposing");
	Object.defineProperties(r, {
		attacker: {
			configurable: !0,
			value: ul(t)
		},
		isOpposing: {
			configurable: !0,
			value: !0
		}
	});
	try {
		return await n();
	} finally {
		fl(r, "attacker", i), fl(r, "isOpposing", a);
	}
}
function ul(e) {
	let t = e.context.chatOptions, n = t && typeof t == "object" && "speaker" in t ? t.speaker : e.context.speaker;
	return {
		img: e.actor.img,
		messageId: "",
		speaker: n,
		test: e
	};
}
async function dl(e, t, n) {
	if (e.getActiveTokens()[0] === t) return n();
	let r = e, i = Object.getOwnPropertyDescriptor(r, "getActiveTokens");
	Object.defineProperty(r, "getActiveTokens", {
		configurable: !0,
		value: () => [t]
	});
	try {
		return await n();
	} finally {
		fl(r, "getActiveTokens", i);
	}
}
function fl(e, t, n) {
	n ? Object.defineProperty(e, t, n) : delete e[t];
}
// src/module/wfrp/multi-attack/resolve.ts
async function pl(e) {
	hl(e);
	let t = Hc(e.attacker, e.attackOptionId), n = Hc(e.defender, e.defenseOptionId), r = [], i = await rl({
		actor: e.attacker,
		modifier: e.attackModifier,
		option: t,
		type: "attack",
		...e.attackerToken ? { attackerToken: e.attackerToken } : {},
		...e.target ? { target: e.target } : {}
	});
	for (let t = 1; t <= e.attacks; t += 1) {
		let a = await il(i);
		await ol(e.defender, a);
		let o = n.kind === "unopposed" ? void 0 : await al({
			actor: e.defender,
			attackerTest: a,
			modifier: e.defenseModifier,
			option: n,
			type: "defense"
		}), s = await nl(a, e.defender, o);
		r.push(Zc(t, s, n.kind === "unopposed"));
	}
	return Yc({
		attackerName: e.attacker.name,
		attackOptionLabel: t.label,
		defenderName: e.defender.name,
		defenseOptionLabel: n.label,
		results: r
	});
}
async function ml(e) {
	let t = _l(e.attackerToken), n = _l(e.target);
	return pl({
		attackModifier: e.attackModifier,
		attacker: gl(e.attacker, "attacker"),
		...t ? { attackerToken: t } : {},
		attackOptionId: e.attackOptionId,
		attacks: e.attacks,
		defender: gl(e.defender, "defender"),
		defenseModifier: e.defenseModifier,
		defenseOptionId: e.defenseOptionId,
		...n ? { target: n } : {}
	});
}
function hl(e) {
	if (!Number.isInteger(e.attacks) || e.attacks < 1 || e.attacks > 100) throw Error("Attacks must be a whole number between 1 and 100.");
	if (!Number.isFinite(e.attackModifier) || !Number.isFinite(e.defenseModifier)) throw Error("Test modifiers must be finite numbers.");
}
function gl(e, t) {
	if (!e || typeof e != "object" || !("items" in e) || !("setupCharacteristic" in e)) throw Error(`A WFRP4e ${t} Actor is required.`);
	return e;
}
function _l(e) {
	if (e && typeof e == "object" && "actor" in e && "document" in e) return e;
}
// src/module/apps/multi-attack/view/MultiAttackApplication.ts
var vl = class extends Ic {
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
		return Ms;
	}
	getVueProps() {
		let { attacker: e, attackerToken: t, defender: n, target: r } = this.#e, i = Vc(e), a = Vc(n, "defense");
		if (i.length === 0 || a.length === 0) throw Error("Both Actors need at least one supported Test option.");
		return {
			attackerName: e.name,
			attackOptions: i,
			defenderName: n.name,
			defenseOptions: a,
			initialConfiguration: {
				attackModifier: 0,
				attackOptionId: Uc(i),
				attacks: Math.max(1, Q(e)?.attacks ?? 1),
				defenseModifier: 0,
				defenseOptionId: Wc(a)
			},
			resolve: async (i) => {
				let a = await pl({
					...i,
					attacker: e,
					...t ? { attackerToken: t } : {},
					defender: n,
					...r ? { target: r } : {}
				});
				return await Lc(a), a;
			}
		};
	}
};
// src/module/wfrp/multi-attack/selection.ts
function yl(e, t) {
	let n = canvas?.tokens.controlled ?? [], r = game?.user, i = Array.from(r?.targets ?? []), a = xl(e), o = n.length === 1 ? n[0] : void 0, s = bl(e) ?? bl(o?.actor);
	if (!s) throw Error("Select one attacker token or pass an attacker Actor.");
	let c = a ?? (o?.actor === s ? o : void 0) ?? Sl(s), l = xl(t) ?? (i.length === 1 ? i[0] : void 0), u = bl(t) ?? l?.actor;
	if (!u) throw Error("Target one defender token or pass a defender Actor.");
	if (c && l && Cl(c, l) || (!c || !l) && s === u) throw Error("Attacker and defender must be different Actors.");
	return {
		attacker: s,
		defender: u,
		...c ? { attackerToken: c } : {},
		...l ? { target: l } : {}
	};
}
function bl(e) {
	if (e && typeof e == "object") return "actor" in e ? bl(e.actor) : "setupCharacteristic" in e && "items" in e ? e : void 0;
}
function xl(e) {
	if (e && typeof e == "object" && "actor" in e && "document" in e) return e;
}
function Sl(e) {
	let t = e.getActiveTokens();
	return t.length === 1 ? t[0] : void 0;
}
function Cl(e, t) {
	if (e === t || e.document === t.document) return !0;
	let n = e.document.parent?.id, r = t.document.parent?.id;
	return e.document.id === t.document.id && (!n || !r || n === r);
}
// src/module/functions/unit/derive/formation-drawing.ts
function wl(e) {
	let t = Math.max(Math.floor(e.individuals), 0), n = Math.max(Math.floor(e.rankWidth), 1), r = e.baseSide, i = t > 0 ? e.reservedSlots ?? [] : [], a = t + i.length, o = Qs(i, a), s = new Set(o), c = Math.min(a, n), l = Math.ceil(a / n), u = Tl(a, n, r), d = u.filter((e, t) => !s.has(t)), f = El(e), p = e.imageRotationDegrees * Math.PI / 180, m = (Math.abs(f.width * Math.cos(p)) + Math.abs(f.height * Math.sin(p))) / 2, h = (Math.abs(f.width * Math.sin(p)) + Math.abs(f.height * Math.cos(p))) / 2, g = d.map((t) => ({
		x: t.x + e.imageOffsetX * r,
		y: t.y + e.imageOffsetY * r
	})), _ = e.tokenSide / 2;
	for (let e of u) _ = Math.max(_, Math.abs(e.x) + r / 2, Math.abs(e.y) + r / 2);
	for (let e of g) _ = Math.max(_, Math.abs(e.x) + m, Math.abs(e.y) + h);
	let v = _ * 2, y = Math.max(Math.ceil(Math.min(v * e.pixelsPerSquare, e.maxCanvasPixels)), 1), b = y / v, x = (e) => (e + _) * b, S = c * r, C = l * r;
	return {
		bases: u.map((e) => ({
			height: r * b,
			width: r * b,
			x: x(e.x - r / 2),
			y: x(e.y - r / 2)
		})),
		canvasSize: y,
		formation: {
			height: C * b,
			width: S * b,
			x: x(-S / 2),
			y: x(-C / 2)
		},
		images: g.map((e) => ({
			centerX: x(e.x),
			centerY: x(e.y),
			height: f.height * b,
			rotation: p,
			width: f.width * b
		})),
		pixelsPerSquare: b,
		reservedSlotCenters: o.map((e) => u[e]),
		textureScale: v / e.tokenSide
	};
}
function Tl(e, t, n) {
	let r = Math.max(Math.floor(e), 0), i = Math.ceil(r / t);
	return Array.from({ length: r }, (e, a) => {
		let o = Math.floor(a / t);
		return {
			x: (a % t - ((o === i - 1 ? r - o * t : t) - 1) / 2) * n,
			y: (o - (i - 1) / 2) * n
		};
	});
}
function El(e) {
	let t = e.imageWidth / e.imageHeight, n = e.imageBoxWidth / e.imageBoxHeight;
	return !Number.isFinite(t) || t <= 0 ? {
		height: e.imageBoxHeight,
		width: e.imageBoxWidth
	} : t > n ? {
		height: e.imageBoxWidth / t,
		width: e.imageBoxWidth
	} : {
		height: e.imageBoxHeight,
		width: e.imageBoxHeight * t
	};
}
// src/module/wfrp/unit/attachments/placement.ts
var Dl = `${e}.unitFollow`;
function Ol(e) {
	return e._source ?? e;
}
var kl = /* @__PURE__ */ new WeakMap();
function Al(e) {
	let t = (kl.get(e) ?? Promise.resolve()).then(() => jl(e), () => jl(e));
	return kl.set(e, t), t;
}
async function jl(e) {
	let t = e.parent, n = e.actor ? Q(e.actor) : void 0;
	if (!t || !n || n.destroyed || n.attachments.length === 0) return;
	let r = t.grid.size, i = Ol(e), a = zs[n.source.size], o = n.formationModels, s = Qs(n.attachments.map((e) => e.slot), o), c = Tl(o, a, Gs(n.source.size)), l = {
		x: i.x + i.width * r / 2,
		y: i.y + i.height * r / 2
	};
	await Promise.all(n.attachments.map(async (e, n) => {
		let a = t.tokens.get(e.tokenId), o = c[s[n]];
		if (!a || !o) return;
		let u = Ol(a), d = ec({
			gridSize: r,
			rotationDegrees: i.rotation,
			slotOffset: o,
			tokenHeight: u.height,
			tokenWidth: u.width,
			unitCenter: l
		}), f = {};
		Math.abs(u.x - d.x) > .5 && (f.x = d.x), Math.abs(u.y - d.y) > .5 && (f.y = d.y), u.rotation !== i.rotation && (f.rotation = i.rotation), Object.keys(f).length > 0 && await a.update(f, { [Dl]: !0 });
	}));
}
// src/module/wfrp/unit/attachments/actions.ts
var Ml = "attachedUnit", Nl = "system.settings.autoCalc.size";
async function Pl(t, n) {
	let r = t.actor, i = n.actor, a = r ? Q(r) : void 0;
	if (!r || !a || a.destroyed) throw Error("Target a Unit token that still has models.");
	if (!i || n.id === t.id || jc(i)) throw Error("Only a character that is not itself a Unit can be attached.");
	if (n.parent !== t.parent) throw Error("The character and the Unit must be on the same scene.");
	if (Hl(n)) throw Error(`${n.name} is already attached to a Unit.`);
	let o = $(r), s = zs[a.source.size], c = {
		original: {
			height: n.height,
			scaleX: n.texture.scaleX,
			scaleY: n.texture.scaleY,
			width: n.width
		},
		role: "none",
		slot: $s(o.map((e) => e.slot), s),
		tokenId: n.id
	};
	i.system.settings?.autoCalc?.size === !0 && (c.previousAutoCalcSize = !0, await i.update({ [Nl]: !1 })), await n.update({
		height: n.height / 2,
		width: n.width / 2
	}), await n.update({ [`flags.${e}.${Ml}`]: t.uuid }), await r.update({ [wc]: [...o, c] }), await Al(t);
}
async function Fl(e) {
	let t = Ul(e)?.actor, n = t ? $(t).find((t) => t.tokenId === e.id) : void 0;
	await Kl(e, n), t && n && await ql(t, [e.id]);
}
async function Il(e, t) {
	let n = $(e).find((e) => e.tokenId === t), r = Gl(e, t);
	r && await Kl(r, n), await ql(e, [t]);
}
async function Ll(e, t = {}) {
	let n = $(e);
	if (n.length !== 0) {
		for (let r of n) {
			let n = t.scene?.tokens.get(r.tokenId) ?? Gl(e, r.tokenId);
			n && await Kl(n, r);
		}
		t.updateActor !== !1 && await e.update({ [wc]: [] });
	}
}
async function Rl(e, t) {
	let n = $(e), r = /* @__PURE__ */ new Map(), i = n.map((e) => {
		let n = t.find((t) => t.tokenId === e.tokenId);
		if (!n) return e;
		if (n.role !== "none") {
			if (!n.canTakeRole) throw Error(`${n.name} needs at least one advance in Language (Battle) to be the ${Js[n.role]}.`);
			let e = r.get(n.role);
			if (e) throw Error(`${e} and ${n.name} cannot both be the ${Js[n.role]}.`);
			r.set(n.role, n.name);
		}
		return {
			...e,
			role: n.role,
			slot: Math.max(Math.floor(n.slot), 0)
		};
	});
	return await e.update({ [wc]: i }), zl(e);
}
function zl(e) {
	return $(e).map((t) => {
		let n = Gl(e, t.tokenId);
		return {
			canTakeRole: n?.actor ? Vl(n.actor) : !1,
			name: n?.name ?? "Missing token",
			role: t.role,
			slot: t.slot,
			tokenId: t.tokenId
		};
	});
}
function Bl(e) {
	return $(e).flatMap((t) => {
		let n = Gl(e, t.tokenId);
		return n ? [{
			attachment: t,
			token: n
		}] : [];
	});
}
function Vl(e) {
	return Xs((e.itemTypes?.skill ?? []).map((e) => ({
		advances: Number(e.system.advances?.value ?? 0),
		name: e.name
	})));
}
function Hl(t) {
	let n = t.flags[e];
	if (typeof n != "object" || !n) return;
	let r = n[Ml];
	return typeof r == "string" ? r : void 0;
}
function Ul(e) {
	let t = Hl(e);
	if (t) return foundry.utils.fromUuidSync(t) ?? void 0;
}
function Wl(e) {
	return e.isToken && e.token ? [e.token] : e.getActiveTokens().map((e) => e.document).filter((e) => e.actorLink);
}
function Gl(e, t) {
	for (let n of Wl(e)) {
		let e = n.parent?.tokens.get(t);
		if (e) return e;
	}
}
async function Kl(t, n) {
	n && (await t.update({
		"texture.scaleX": n.original.scaleX,
		"texture.scaleY": n.original.scaleY
	}), await t.update({
		height: n.original.height,
		width: n.original.width
	}), n.previousAutoCalcSize !== void 0 && t.actor && await t.actor.update({ [Nl]: n.previousAutoCalcSize })), await t.update({ [`flags.${e}.-=${Ml}`]: null });
}
async function ql(e, t) {
	let n = $(e).filter((e) => !t.includes(e.tokenId));
	await e.update({ [wc]: n });
}
// src/module/functions/unit/initiative.ts
function Jl(e, t, n) {
	let r = { ...t }, i = e.filter((t, n) => !(t in r) && e.indexOf(t) === n), a = i.length > 0 ? [i] : [], o = new Map(i.map((e) => [e, "0."]));
	for (let e = 0; a.length > 0 && e < Yl; e++) {
		let e = [];
		for (let t of a) {
			let i = /* @__PURE__ */ new Map();
			for (let e of t) {
				let t = `${o.get(e)}${Xl(n())}`;
				o.set(e, t), i.set(t, [...i.get(t) ?? [], e]);
			}
			for (let [t, n] of i) {
				let i = Object.values(r).includes(t);
				n.length === 1 && !i ? r[n[0]] = t : e.push(n);
			}
		}
		a = e;
	}
	for (let e of a.flat()) r[e] = `${o.get(e)}${a.flat().indexOf(e)}`;
	return r;
}
var Yl = 12;
function Xl(e) {
	if (!Number.isFinite(e)) return 0;
	let t = Math.floor(e) % 10;
	return t < 0 ? t + 10 : t;
}
var Zl = {
	flee: "Flee",
	hold: "Hold",
	standAndShoot: "Stand and Shoot"
};
// src/module/functions/unit/stand-and-shoot.ts
function Ql(e, t) {
	let n = Object.entries(e);
	if (t > Math.max(...n.map(([, e]) => e.range[1]), 0)) return "long" in e ? "long" : void 0;
	if (t <= (e.short?.range[1] ?? 0)) return;
	let r = n.find(([, e]) => t >= e.range[0] && t <= e.range[1])?.[0];
	return r === "long" || r === "extreme" ? r : void 0;
}
function $l(e, t) {
	return e ? typeof e.modifier == "number" ? e.modifier : typeof e.modifier == "string" && e.modifier in t ? (t[e.modifier] ?? 0) - (t.challenging ?? 0) : -10 : 0;
}
function eu(e) {
	return !e.isUnit && e.size !== "enor" && e.size !== "mnst";
}
// src/module/wfrp/unit/volley/chat.ts
var tu = "unitVolley", nu = () => foundry.documents.ChatMessage;
async function ru(t, n, r) {
	let i = {
		applied: !1,
		attackOptionId: r,
		attackerUuid: n.uuid,
		summary: t
	};
	await nu().create({
		content: du(i),
		flags: { [e]: { [tu]: i } },
		speaker: { alias: t.attackerName }
	});
}
function iu() {
	Hooks.on("renderChatMessageHTML", (...e) => ou(e[0], e[1]));
}
function au(t) {
	let n = t.flags[e];
	return typeof n == "object" && n ? n[tu] : void 0;
}
function ou(e, t) {
	let n = au(e);
	n && (t.querySelector("[data-volley-action=apply]")?.addEventListener("click", () => su(() => cu(e, n))), t.querySelector("[data-volley-action=critical]")?.addEventListener("click", () => su(() => uu(n))));
}
async function su(e) {
	try {
		await e();
	} catch (e) {
		ui.notifications.error(e instanceof Error ? e.message : String(e));
	}
}
async function cu(t, n) {
	if (n.applied) throw Error("This volley's damage has already been applied.");
	if (!game?.user?.isGM && !t.isAuthor) throw Error("Only the GM or the player who rolled the volley can apply its damage.");
	let r = foundry.utils.fromUuidSync(n.summary.defenderUuid);
	if (!r) throw Error(`${n.summary.defenderName} no longer exists.`);
	for (let e of n.summary.dice.filter((e) => e.hit)) {
		let t = r.system.status.wounds.value;
		await r.applyBasicDamage(e.damage, { loc: n.summary.hitLocation.key }), await lu(r, t);
	}
	let i = {
		...n,
		applied: !0
	};
	await t.update({
		content: du(i),
		[`flags.${e}.${tu}`]: i
	});
}
function lu(e, t) {
	return new Promise((n) => {
		let r = Date.now(), i = () => {
			e.system.status.wounds.value !== t || Date.now() - r > 1500 ? n() : setTimeout(i, 50);
		};
		i();
	});
}
async function uu(e) {
	let t = foundry.utils.fromUuidSync(e.attackerUuid);
	if (!t) throw Error(`${e.summary.attackerName} no longer exists.`);
	let n = Hc(t, e.attackOptionId), r = e.summary.dice.filter((e) => e.criticalCandidate).length, i = 0;
	for (let e = 0; e < r; e++) {
		let e = {
			appendTitle: " - Confirm Critical",
			skipTargets: !0
		}, r = n.kind === "weapon" && n.item ? await t.setupWeapon(n.item, e) : n.kind === "skill" && n.item ? await t.setupSkill(n.item, e) : n.kind === "trait" && n.item ? await t.setupTrait(n.item, e) : void 0;
		if (!r) return;
		await r.roll(), r.result.outcome === "success" && i++;
	}
	await nu().create({
		content: `<p><strong>${pu(e.summary.attackerName)}</strong>: ${i} of ${r} possible criticals confirmed. ${i > 0 ? `Roll ${i} on the ${pu(e.summary.hitLocation.description)} critical table; the rest are normal hits.` : "They are normal hits."}</p>`,
		speaker: { alias: e.summary.attackerName }
	});
}
function du(e) {
	let { summary: t } = e, n = t.dice.filter((e) => e.hit), r = n.filter((e) => e.criticalCandidate).length, i = t.dice.filter((e) => e.fumble).length, a = t.dice.map((e) => `<li class="${e.hit ? "hit" : "miss"}" title="SL ${e.sl}${e.hit ? `, ${e.damage} damage` : ""}">${e.face * 10}</li>`).join(""), o = t.defenderSL === void 0 ? "unopposed" : `${pu(t.defenseLabel)}, ${fu(t.defenderSL)} SL`;
	return `<div class="fvtt-wfrp-drowsy-content-volley">
  <p><strong>${pu(t.attackerName)}</strong> volleys ${pu(t.defenderName)} with ${pu(t.attackLabel)} (target ${t.attackerTarget}). Defence: ${o}.</p>
  <ul class="volley-dice">${a}</ul>
  <p>${n.length} of ${t.dice.length} hit for ${t.totalDamage} damage before Toughness and armour, at the ${pu(t.hitLocation.description)}.</p>
  ${r > 0 ? `<p>${r} possible critical${r === 1 ? "" : "s"} (a 1 that hit).</p>` : ""}
  ${i > 0 ? `<p>${i} fumble${i === 1 ? "" : "s"} (a 10).</p>` : ""}
  ${n.length > 0 ? `<button type="button" data-volley-action="apply" ${e.applied ? "disabled" : ""}>${e.applied ? "Damage applied" : "Apply damage"}</button>` : ""}
  ${r > 0 ? "<button type=\"button\" data-volley-action=\"critical\">Confirm criticals</button>" : ""}
</div>`;
}
function fu(e) {
	return e > 0 ? `+${e}` : String(e);
}
function pu(e) {
	return foundry.utils.escapeHTML(e);
}
// src/module/wfrp/unit/volley/resolve.ts
function mu(e, t) {
	let n = e.actor ? Q(e.actor) : void 0;
	if (!n || n.destroyed) throw Error("Select a Unit token that still has models.");
	let r = ic({
		baseSide: Gs(n.source.size),
		frontRankModels: n.rankModels[0] ?? 0,
		targetFaceWidth: hu(e, t)
	});
	return {
		...ac({
			frontage: r,
			secondRankModels: n.rankModels[1] ?? 0,
			sourceAttacks: n.source.attacks,
			supporting: !n.rankBonusCancelled
		}),
		frontage: r
	};
}
function hu(e, t) {
	let n = t.actor ? Q(t.actor) : void 0;
	if (!n) return Math.max(t.width, t.height) / 2;
	let r = Gs(n.source.size), i = Math.min(n.formationModels, zs[n.source.size]);
	return (vc(n, t, e) === "flank" ? n.ranks : i) * r;
}
async function gu(e) {
	let t = e.unitToken.actor, n = e.targetToken.actor;
	if (!Number.isInteger(e.attacks) || e.attacks < 1 || e.attacks > 200) throw Error("Attacks must be a whole number between 1 and 200.");
	let r = Hc(t, e.attackOptionId), i = Hc(n, e.defenseOptionId), a = await rl({
		actor: t,
		modifier: e.attackModifier,
		option: r,
		...e.stageWithoutTarget ? {} : { target: _u(e.targetToken) },
		type: "attack"
	});
	a.data.preData = {
		...a.data.preData,
		roll: 1
	};
	let o = await il(a), s = Number(o.result.target ?? 0), c = Number(vu(o)) - Number(o.result.SL ?? 0), l = i.kind === "unopposed" ? void 0 : await al({
		actor: n,
		attackerTest: o,
		modifier: e.defenseModifier,
		option: i,
		type: "defense"
	}), u = await bu(e.attacks), d = oc({
		attackerTarget: s,
		baseDamage: Number.isFinite(c) ? c : 0,
		...l ? {
			defenderSL: Number(l.result.SL ?? 0),
			defenderTarget: Number(l.result.target ?? 0)
		} : {},
		faces: u,
		melee: yu(r.item)
	});
	return {
		attackerName: e.unitToken.name,
		attackLabel: r.label,
		attackerTarget: s,
		defenderName: e.targetToken.name,
		...l ? { defenderSL: Number(l.result.SL ?? 0) } : {},
		defenderUuid: e.targetToken.actor.uuid,
		defenseLabel: i.label,
		dice: d,
		hitLocation: await xu(),
		totalDamage: d.reduce((e, t) => e + t.damage, 0)
	};
}
function _u(e) {
	return e.object;
}
function vu(e) {
	return Number(e.result.damage ?? 0);
}
function yu(e) {
	let t = e?.system;
	return t?.isMelee === !0 || t?.attackType === "melee";
}
async function bu(e) {
	let t = foundry.dice.Roll, n = new t(`${e}d10`);
	return await n.evaluate(), n.dice[0]?.results.map((e) => e.result) ?? [];
}
async function xu() {
	let e = game.wfrp4e;
	try {
		let t = await e?.tables?.rollTable("hitloc"), n = typeof t?.result == "string" ? t.result : "body";
		return {
			description: e?.config?.locations?.[n] ?? t?.description ?? n,
			key: n
		};
	} catch {
		return {
			description: e?.config?.locations?.body ?? "Body",
			key: "body"
		};
	}
}
// src/module/wfrp/unit/volley/dialog.ts
async function Su(e, t = {}) {
	let n = yc(e), r = t.targetToken ?? Cu();
	if (!n || !r) throw Error("Place the Unit on the scene and target exactly one token to attack.");
	let i = mu(n, r), a = e, o = r.actor, s = Vc(a, "attack"), c = Vc(o, "defense"), l = await foundry.applications.api.DialogV2.wait({
		buttons: [{
			action: "roll",
			callback: (e, t) => Object.fromEntries(new FormData(t.form ?? void 0)),
			default: !0,
			label: "Roll volley"
		}, {
			action: "cancel",
			label: "Cancel"
		}],
		content: `<p>${t.note ? Tu(t.note) : `${i.contact} in contact (frontage ${i.frontage})${i.supporting > 0 ? ` and ${i.supporting} supporting` : ""} against ${Tu(r.name)}.`}</p>
<div class="form-group"><label>Attacks</label><input name="attacks" type="number" min="1" max="200" step="1" value="${t.attacks ?? i.total}"></div>
<div class="form-group"><label>Attack with</label><select name="attack">${wu(s, t.attackOptionId ?? Uc(s))}</select></div>
<div class="form-group"><label>Attack modifier</label><input name="attackModifier" type="number" step="10" value="${t.attackModifier ?? 0}"></div>
<div class="form-group"><label>${Tu(r.name)} defends with</label><select name="defense">${wu(c, t.defenseOptionId ?? Wc(c))}</select></div>
<div class="form-group"><label>Defence modifier</label><input name="defenseModifier" type="number" step="10" value="0"></div>`,
		rejectClose: !1,
		window: { title: `${e.name}: ${t.title ?? "Unit Volley"}` }
	});
	l && l.attack && await ru(await gu({
		attackModifier: Number(l.attackModifier) || 0,
		attackOptionId: l.attack,
		attacks: Number(l.attacks),
		defenseModifier: Number(l.defenseModifier) || 0,
		defenseOptionId: l.defense ?? "",
		...t.stageWithoutTarget ? { stageWithoutTarget: !0 } : {},
		targetToken: r,
		unitToken: n
	}), e, l.attack);
}
function Cu() {
	let e = Array.from(game?.user?.targets ?? []);
	return e.length === 1 ? e[0].document : void 0;
}
function wu(e, t) {
	return e.map((e) => `<option value="${Tu(e.id)}" ${e.id === t ? "selected" : ""}>${Tu(e.group)}: ${Tu(e.label)}</option>`).join("");
}
function Tu(e) {
	return foundry.utils.escapeHTML(e);
}
// src/module/wfrp/unit/battle/stand-and-shoot.ts
function Eu(e) {
	return (e.itemTypes?.weapon ?? []).filter((e) => e.system.isRanged === !0 || e.system.attackType === "ranged");
}
async function Du(e, t) {
	let n = e.actor, r = n ? Q(n) : void 0, i = n ? Eu(n)[0] : void 0;
	if (!n || !r || !i) throw Error(`${e.name} has no missile weapon to stand and shoot with.`);
	let a = i.system.range?.bands ?? {}, o = Ou(e, t), s = Ql(a, o), c = s ? $l(a[s], ku()) : 0, l = (r.rankModels[0] ?? 0) + (r.rankModels[1] ?? 0);
	t.object?.setTarget(!0, { releaseOthers: !0 }), await Su(n, {
		attackModifier: c,
		attackOptionId: `weapon:${i.id}`,
		attacks: Math.max(l, 1),
		defenseOptionId: "unopposed",
		note: `${e.name}'s front two ranks stand and shoot at ${t.name}, who started ${Math.round(o)} yards away${s ? ` (${s} range, ${c >= 0 ? "+" : ""}${c})` : " (no range penalty)"}.`,
		stageWithoutTarget: !0,
		targetToken: t,
		title: "Stand and Shoot"
	});
}
function Ou(e, t) {
	let n = e.object, r = t.object, i = globalThis.canvas;
	return !n || !r || !i?.grid ? 0 : i.grid.measurePath([n.center, r.center]).distance;
}
function ku() {
	return game?.wfrp4e?.config?.difficultyModifiers ?? {};
}
// src/module/wfrp/unit/battle/charge.ts
async function Au(e, t) {
	let n = e.actor, r = n ? Q(n) : void 0;
	if (!n || !r || r.destroyed) throw Error("Target a Unit token that still has models.");
	if (Mu(n)) return await Nu(`${t.name} charges ${e.name}, which is Broken: it cannot react and is Helpless.`), null;
	let i = [
		{
			action: "hold",
			default: !0,
			label: Zl.hold
		},
		...Eu(n).length > 0 ? [{
			action: "standAndShoot",
			label: Zl.standAndShoot
		}] : [],
		{
			action: "flee",
			label: Zl.flee
		}
	], a = await foundry.applications.api.DialogV2.wait({
		buttons: i,
		content: `<p>${Pu(t.name)} charges ${Pu(e.name)}. How does the Unit react?</p>`,
		rejectClose: !1,
		window: { title: "Charge Reaction" }
	});
	return a ? (await ju(a, e, t), a) : null;
}
async function ju(e, t, n) {
	let r = t.actor;
	e === "hold" ? await Nu(`${t.name} holds against ${n.name}'s charge.`) : e === "flee" ? (await r.addCondition?.("broken"), await Nu(`${t.name} flees from ${n.name}'s charge and is Broken. Move it now. Broken Units are always Helpless; pursuers simply attack it.`)) : (await Nu(`${t.name} stands and shoots at ${n.name}.`), await Du(t, n));
}
function Mu(e) {
	return !!e.hasCondition?.("broken");
}
async function Nu(e) {
	await foundry.documents.ChatMessage.create({
		content: `<p>${Pu(e)}</p>`,
		speaker: { alias: "Charge" }
	});
}
function Pu(e) {
	return foundry.utils.escapeHTML(e);
}
// src/module/functions/unit/break-test.ts
function Fu(e, t) {
	return e > 0 && e - t >= e * .25;
}
function Iu(e) {
	let t = e.attackedFromFlank || e.attackedFromRear, n = {
		champion: e.championAlive ? 10 : 0,
		enemyRanks: -10 * Lu(e.enemyExtraRanks),
		flank: e.attackedFromFlank ? -10 : 0,
		ownRanks: t ? 0 : 10 * Lu(e.ownExtraRanks),
		rear: e.attackedFromRear ? -20 : 0
	};
	return {
		...n,
		total: n.champion + n.enemyRanks + n.flank + n.ownRanks + n.rear
	};
}
function Lu(e) {
	return Math.min(Math.max(Math.floor(e), 0), 3);
}
function Ru(e) {
	if (e.bearerSL === void 0) return {
		passed: e.coolPassed,
		totalSL: e.coolSL
	};
	let t = e.coolSL + e.bearerSL;
	return {
		passed: t > 0 || t === 0 && e.coolPassed,
		totalSL: t
	};
}
// src/module/wfrp/unit/battle/break-test.ts
function zu(e) {
	let t = Q(e);
	if (!t) return 0;
	let n = Bl(e).filter(({ token: e }) => (e.actor?.system.status.wounds.value ?? 0) > 0).length;
	return t.currentIndividuals + (t.destroyed ? 0 : n);
}
function Bu(e, t) {
	return Bl(e).find(({ attachment: e, token: n }) => e.role === t && (n.actor?.system.status.wounds.value ?? 0) > 0)?.token;
}
async function Vu(e, t = {}) {
	let n = Q(e);
	if (!n || n.destroyed) throw Error(`${e.name} has no models left to take a Break Test.`);
	let r = t.attackedFromFlank ?? n.attackedFrom.flank, i = t.attackedFromRear ?? n.attackedFrom.rear, a = await foundry.applications.api.DialogV2.wait({
		buttons: [{
			action: "test",
			callback: (e, t) => Object.fromEntries(new FormData(t.form ?? void 0)),
			default: !0,
			label: "Take Break Test"
		}, {
			action: "cancel",
			label: "Cancel"
		}],
		content: `${t.reason ? `<p>${Wu(t.reason)}</p>` : ""}
<div class="form-group"><label>Attacked in the flank this round</label><input name="flank" type="checkbox" ${r ? "checked" : ""}></div>
<div class="form-group"><label>Attacked in the rear this round</label><input name="rear" type="checkbox" ${i ? "checked" : ""}></div>
<div class="form-group"><label>Enemy Unit's extra ranks</label><input name="enemyRanks" type="number" min="0" max="3" step="1" value="${t.enemyExtraRanks ?? 0}"></div>`,
		rejectClose: !1,
		window: { title: `${e.name}: Break Test` }
	});
	a && typeof a != "string" && await Hu(e, {
		attackedFromFlank: a.flank === "on",
		attackedFromRear: a.rear === "on",
		enemyExtraRanks: Number(a.enemyRanks) || 0
	});
}
async function Hu(e, t) {
	let n = Q(e);
	if (!n) return;
	let r = Bu(e, "champion"), i = Bu(e, "standardBearer"), a = Iu({
		...t,
		championAlive: !!r,
		ownExtraRanks: n.extraFullRanks
	}), o = await e.setupSkill("Cool", {
		appendTitle: " - Break Test",
		fields: { modifier: a.total }
	});
	if (!o) return;
	await o.roll();
	let s;
	if (i?.actor) {
		let t = await i.actor.setupSkill("Leadership", { appendTitle: ` - Standard Bearer for ${e.name}` });
		t && (await t.roll(), s = Number(t.result.SL ?? 0));
	}
	let c = Ru({
		...s === void 0 ? {} : { bearerSL: s },
		coolPassed: o.result.outcome === "success",
		coolSL: Number(o.result.SL ?? 0)
	});
	return c.passed || await e.addCondition?.("broken"), await Uu(e.name, a.total, c, i?.name, r?.name), c.passed;
}
async function Uu(e, t, n, r, i) {
	let a = [
		`Cool Test modifier ${t >= 0 ? "+" : ""}${t}`,
		i ? `${i} is championing it (+10)` : "",
		r ? `${r}'s Leadership SL added, total ${n.totalSL} SL` : ""
	].filter(Boolean);
	await foundry.documents.ChatMessage.create({
		content: `<p><strong>${Wu(e)}</strong> ${n.passed ? "passes its Break Test" : "fails its Break Test and is Broken"}.</p><p>${Wu(a.join("; "))}.</p>`,
		speaker: { alias: e }
	});
}
function Wu(e) {
	return foundry.utils.escapeHTML(e);
}
// src/module/functions/unit/musician.ts
function Gu(e, t) {
	return !!(e && e.combatId !== null && e.combatId === t.combatId && e.round === t.round && e.turn === t.turn);
}
function Ku(e, t) {
	let n = Math.max(Math.floor(e), 0);
	return t ? {
		musician: 0,
		passed: n
	} : {
		musician: Math.max(n - 1, 0),
		passed: 0
	};
}
// src/module/wfrp/unit/battle/musician.ts
var qu = "musicianLastPlayed", Ju = "system.status.advantage.value";
function Yu() {
	let e = game?.combat;
	return {
		combatId: e?.id ?? null,
		round: e?.round ?? 0,
		turn: e?.turn ?? 0
	};
}
function Xu(e) {
	let t = Bu(e, "musician")?.actor;
	if (!t) throw Error(`${e.name} has no living attached Musician.`);
	if (e.statuses?.has("engaged")) throw Error("A musician only plays while the Unit is out of combat.");
	return t;
}
function Zu(e) {
	let t = Bu(e, "musician")?.actor;
	return t ? Number(t.system.status.advantage?.value ?? 0) : void 0;
}
async function Qu(t) {
	let n = Xu(t), r = n.itemTypes?.skill?.find((e) => /^play\b/i.test(e.name))?.name, i = { appendTitle: ` - Playing for ${t.name}` }, a = r ? await n.setupSkill(r, i) : await n.setupCharacteristic("fel", i);
	if (a && (await a.roll(), await n.update({ [`flags.${e}.${qu}`]: Yu() }), a.result.outcome === "success")) {
		let e = Number(n.system.status.advantage?.value ?? 0) + 1;
		await n.update({ [Ju]: e }), await ad(t.name, `${n.name} plays and banks 1 Advantage (${e} banked).`);
	}
}
async function $u(e) {
	let t = Xu(e);
	if (Gu(rd(t), Yu())) throw Error("Pass the banked Advantage on a different turn from playing.");
	let n = Number(t.system.status.advantage?.value ?? 0);
	if (n < 1) throw Error(`${t.name} has no banked Advantage to pass.`);
	let r = await t.setupSkill("Leadership", { appendTitle: ` - Passing Advantage to ${e.name}` });
	if (!r) return;
	await r.roll();
	let i = Ku(n, r.result.outcome === "success");
	if (await t.update({ [Ju]: i.musician }), i.passed > 0) {
		let n = e;
		await n.update({ [Ju]: Number(n.system.status.advantage?.value ?? 0) + i.passed }), await ad(e.name, `${t.name} passes ${i.passed} Advantage to the Unit.`);
	} else await ad(e.name, `${t.name} fails to pass the Advantage and loses 1 from the pool.`);
}
function ed() {
	Hooks.on("preUpdateActor", (...e) => {
		let t = e[0], n = e[1], r = id(n);
		game?.user?.isActiveGM && r !== void 0 && r < t.system.status.wounds.value && Number(t.system.status.advantage?.value ?? 0) > 0 && nd(t) && td(t);
	});
}
async function td(e) {
	let t = await e.setupSkill("Cool", { appendTitle: " - Keep the Banked Advantage" });
	t && (await t.roll(), t.result.outcome !== "success" && (await e.update({ [Ju]: 0 }), await ad(e.name, `${e.name} is hit while banking and loses the whole pool.`)));
}
function nd(e) {
	let t = globalThis.canvas;
	for (let n of t?.tokens?.placeables ?? []) {
		let t = n.actor;
		if (t && Q(t) && Bl(t).some(({ attachment: t, token: n }) => t.role === "musician" && n.actor?.uuid === e.uuid)) return !0;
	}
	return !1;
}
function rd(t) {
	let n = t.flags?.[e];
	return typeof n == "object" && n ? n[qu] : void 0;
}
function id(e) {
	if ("system.status.wounds.value" in e) return Number(e["system.status.wounds.value"]);
	let t = e.system?.status;
	return t?.wounds?.value === void 0 ? void 0 : Number(t.wounds.value);
}
async function ad(e, t) {
	await foundry.documents.ChatMessage.create({
		content: `<p>${foundry.utils.escapeHTML(t)}</p>`,
		speaker: { alias: e }
	});
}
// src/module/wfrp/unit/effect-api.ts
function od(e, t) {
	let n = Q(e);
	n && (t.size = n.size);
}
function sd(e, t) {
	let n = Q(e);
	n && (t.wounds = n.maximumWounds);
}
function cd(e) {
	let t = e;
	return !Sd(t) && Cd(t) ? "automatic" : "hidden";
}
function ld(e, t) {
	return !!(Q(e)?.rankBonus && cd(t) !== "hidden");
}
function ud(e, t) {
	return ld(e, t);
}
function dd(e, t) {
	let n = Q(e);
	!n || n.rankBonus < 1 || cd(t) === "hidden" || yd(t, n.rankBonus);
}
function fd(e, t) {
	let n = t;
	return !!(Q(e) && Cd(n) && !Sd(n));
}
function pd(e, t) {
	let n = Q(e), r = n ? bc(e) : void 0, i = yc(t.actor);
	return !n || !r || !i || !fd(e, t) ? !1 : vc(n, r, i) !== "front";
}
function md(e, t) {
	yd(t, 10);
}
function hd(e, t) {
	let n = t;
	return !!(Q(e) && Cd(n) && !Sd(n) && vd(n));
}
function gd(e, t) {
	if (!hd(e, t)) return !1;
	let n = Array.from(game?.user?.targets ?? []);
	return n.length > 0 && n.every((e) => eu({
		isUnit: !!(e.actor && Q(e.actor)),
		size: String(e.actor?.system.details.size.value ?? "avg")
	}));
}
function _d(e, t) {
	yd(t, -10);
}
function vd(e) {
	let t = e.weapon ?? null;
	return t?.system?.isRanged === !0 || t?.system?.attackType === "ranged";
}
function yd(e, t) {
	let n = Number(e.fields.modifier);
	e.fields.modifier = (Number.isFinite(n) ? n : 0) + t;
}
var bd = dd;
function xd(e) {
	return Q(e);
}
function Sd(e) {
	return !!(e.context?.defending || e.actor?.isOpposing || e.actor?.attacker);
}
function Cd(e) {
	return !!(e.weapon || e.type === "weapon" || e.trait?.system?.rollable?.damage);
}
// src/module/functions/war-machines/template-shapes.ts
var wd = 30, Td = 1;
function Ed(e, t) {
	return e / t.distance * t.size;
}
function Dd(e, t) {
	return e.x === t.x && e.y === t.y ? 0 : (Math.atan2(t.y - e.y, t.x - e.x) * 180 / Math.PI + 360) % 360;
}
function Od(e) {
	let t = Number(e.length);
	if (!(!Number.isFinite(t) || t <= 0)) {
		if (e.kind === "cone") {
			let n = e.angle === void 0 ? wd : Number(e.angle);
			return Number.isFinite(n) && n > 0 && n <= 180 ? {
				angle: n,
				kind: "cone",
				length: t
			} : void 0;
		}
		if (e.kind === "line") {
			let n = e.width === void 0 ? Td : Number(e.width);
			return Number.isFinite(n) && n > 0 ? {
				kind: "line",
				length: t,
				width: n
			} : void 0;
		}
	}
}
function kd(e, t, n, r) {
	let i = Dd(t, n);
	return e.kind === "cone" ? {
		angle: e.angle,
		curvature: "round",
		gridBased: !1,
		radius: Ed(e.length, r),
		rotation: i,
		type: "cone",
		x: t.x,
		y: t.y
	} : {
		gridBased: !1,
		length: Ed(e.length, r),
		rotation: i,
		type: "line",
		width: Ed(e.width, r),
		x: n.x,
		y: n.y
	};
}
// src/module/wfrp/war-machines/template-placement.ts
var Ad = "data-drowsy-template", jd;
function Md(e) {
	let t = globalThis.canvas?.tokens?.placeables ?? [];
	for (let n of t) n.isTargeted && n.bounds.contains(e.x, e.y) && n.setTarget(!1, { releaseOthers: !1 });
}
function Nd() {
	let e = globalThis.canvas;
	if (!e?.ready || !e.scene) throw Error("Open a scene before placing a template.");
	return e;
}
function Pd() {
	if (jd) return jd;
	let e = globalThis.warhammer?.apps?.AreaTemplate;
	if (!e) throw Error("WFRP's template placement is unavailable.");
	class t extends e {
		spec;
		machine;
		_onMovePlacement(e) {
			e.stopPropagation(), this.track(e.data.getLocalPosition(this.layer));
		}
		getSnappedPosition(e) {
			return {
				x: e.x,
				y: e.y
			};
		}
		track(e) {
			let t = kd(this.spec, this.machine, e, Nd().grid);
			this.document.updateSource({ shapes: [t] }), this.refresh(), this.updateAOETargets(this.document), Md(this.machine);
		}
	}
	return jd = t, jd;
}
async function Fd(e, t, n = {}) {
	let r = Nd(), i = game, a = kd(e, t, {
		x: t.x + 1,
		y: t.y
	}, r.grid), o = CONFIG.Region.documentClass, s = new o({
		color: i.user.color,
		displayMeasurements: !0,
		flags: { [i.system.id]: {
			messageId: n.messageId,
			target: !0
		} },
		name: n.name ?? "War Machine Template",
		shapes: [a],
		user: i.user.id,
		visibility: 3
	}, { parent: r.scene }), c = new (Pd())(s);
	return c.spec = e, c.machine = t, c.drawPreview();
}
function Id(e, t) {
	let n = Od({
		angle: e.angle === void 0 ? void 0 : String(e.angle),
		kind: e.kind,
		length: String(e.length),
		width: e.width === void 0 ? void 0 : String(e.width)
	});
	if (!n) throw Error("A template needs kind cone or line and a positive length in yards.");
	let r = t?.center ?? t;
	if (typeof r?.x != "number" || typeof r?.y != "number") throw Error("Pass the war machine's token or a canvas point.");
	return Fd(n, {
		x: r.x,
		y: r.y
	});
}
function Ld(e) {
	let t = Nd(), n = e.speaker?.token, r = (n ? t.scene?.tokens.get(n)?.object : void 0)?.center ?? t.tokens.controlled[0]?.center;
	if (!r) throw Error("Select the war machine's token, then click the template link again.");
	return {
		x: r.x,
		y: r.y
	};
}
function Rd() {
	Hooks.on("renderChatMessageHTML", (...e) => {
		let t = e[0], n = e[1];
		if (n instanceof HTMLElement) for (let e of n.querySelectorAll(`[${Ad}]`)) e.addEventListener("click", (n) => {
			n.preventDefault(), n.stopPropagation();
			try {
				let n = Od({
					angle: e.dataset.angle,
					kind: e.dataset.drowsyTemplate,
					length: e.dataset.length,
					width: e.dataset.width
				});
				if (!n) throw Error("That template link is malformed.");
				Fd(n, Ld(t), {
					messageId: t.id,
					name: e.textContent?.trim().replace(/^Place /, "") || void 0
				}).catch(() => void 0);
			} catch (e) {
				ui.notifications.error(e instanceof Error ? e.message : String(e));
			}
		});
	});
}
// src/module/functions/importer/references.ts
function zd(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
// src/module/foundry/folders/queue.ts
var Bd = /* @__PURE__ */ new WeakMap();
async function Vd(e, t) {
	let n = (Bd.get(e) ?? Promise.resolve()).catch(() => void 0).then(async () => {
		let e = globalThis.navigator?.locks;
		return e ? await e.request("foundry:folder-tidy", t) : t();
	});
	Bd.set(e, n);
	try {
		return await n;
	} finally {
		Bd.get(e) === n && Bd.delete(e);
	}
}
// src/module/functions/settings-presets/values.ts
function Hd(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Ud(e, t) {
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => Ud(e, t[n]));
	if (Hd(e) && Hd(t)) {
		let n = Object.keys(e);
		return n.length === Object.keys(t).length && n.every((n) => Object.hasOwn(t, n) && Ud(e[n], t[n]));
	}
	return e === t;
}
function Wd(e, t = /* @__PURE__ */ new Set()) {
	if (e === null || typeof e == "boolean" || typeof e == "string" || typeof e == "number" && Number.isFinite(e)) return e;
	if (typeof e != "object" || !e) throw Error("Value cannot be represented completely in JSON");
	if (t.has(e)) throw Error("Value contains a circular reference");
	let n = new Set(t).add(e);
	if (Array.isArray(e)) return Array.from(e, (e) => Wd(e, n));
	let r = Object.getPrototypeOf(e);
	if (r !== Object.prototype && r !== null) throw Error("Value is not a plain JSON object");
	if (Object.getOwnPropertySymbols(e).length) throw Error("Value contains properties JSON cannot preserve");
	return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, Wd(t, n)]));
}
// src/module/functions/settings-presets/wfrp.ts
function Gd(e, t) {
	return t === "wfrp4e" ? [...e].sort((e, t) => Number(Kd(e)) - Number(Kd(t))) : [...e];
}
function Kd({ namespace: e, key: t }) {
	return e === "wfrp4e" && t === "useGroupAdvantage";
}
function qd({ namespace: e, key: t }) {
	return e === "wfrp4e" && ["homebrew", "customCursor"].includes(t) || e === "wfrp4e-rnhd" && ["showClock", "syncClock"].includes(t);
}
function Jd({ namespace: e, key: t, value: n }) {
	return e !== "wfrp4e" || t !== "tableSettings" || !n || typeof n != "object" ? [] : [...new Set(Object.values(n).flatMap((e) => String(e).split(",").filter(Boolean)))];
}
// src/module/foundry/settings/preset-runtime/values.ts
function Yd(e, t) {
	return t instanceof foundry.abstract.DataModel ? t = t.toObject() : e.type instanceof foundry.data.fields.DataField && (t = e.type.toObject(t)), Wd(t);
}
function Xd(e, t) {
	let n = e.type, r = Wd(t);
	if (n instanceof foundry.data.fields.DataField) r = Wd(n.clean(r)), n.validate(r, {
		fallback: !1,
		strict: !0
	});
	else if (typeof n == "function" && n.prototype instanceof foundry.abstract.DataModel) r = Wd(n.fromSource(r, { strict: !0 }).toObject());
	else if (n === String && typeof r != "string" || n === Number && typeof r != "number" || n === Boolean && typeof r != "boolean" || n === Array && !Array.isArray(r) || n === Object && (typeof r != "object" || !r || Array.isArray(r))) throw Error("Preset value does not match this world's setting type.");
	if (!Ud(t, r)) throw Error("Preset value does not match this world's setting schema.");
}
// src/module/foundry/settings/preset-runtime/coordination.ts
function Zd() {
	let e = [...game?.modules.values() ?? []].filter((e) => e.active).map((e) => e.api?.settingsPresetCoordinator).filter((e) => e?.version === 1);
	if (e.length > 1) throw Error("Multiple settings coordinators are active; disable the duplicate before applying presets.");
	return e[0];
}
function Qd(e, t) {
	return Zd()?.plan(e, t) ?? {
		entries: t,
		excluded: [],
		conflicts: []
	};
}
async function $d(e, t) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required.");
	return await Zd()?.resolve(e, t) ?? !0;
}
// src/module/foundry/settings/preset-runtime/engine.ts
function ef(e) {
	return e === "core" || e === game?.system.id || game?.modules.get(e)?.active === !0;
}
function tf(e, t) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required to inspect settings presets.");
	let n = Qd(e, t), r = {
		changes: [],
		unchanged: [],
		skipped: [],
		failed: [],
		conflicts: n.conflicts,
		excluded: n.excluded,
		missingTables: [],
		requiresReload: !1,
		automaticReload: !1
	};
	for (let e of n.entries) {
		let t = `${e.namespace}.${e.key}`, n = game.settings.settings?.get(t), i = ef(e.namespace) ? n ? n.scope === "world" ? void 0 : "Setting is no longer a world setting" : `${e.namespace} no longer registers this setting` : `${e.namespace} is not active in this world`;
		if (i || !n) r.skipped.push({
			id: t,
			reason: i ?? "Setting is unavailable"
		});
		else {
			try {
				Xd(n, e.value);
			} catch (e) {
				r.skipped.push({
					id: t,
					reason: `Preset value no longer fits this setting: ${e instanceof Error ? e.message : String(e)}`
				});
				continue;
			}
			try {
				game.system.id === "wfrp4e" && r.missingTables.push(...Jd(e).filter((e) => !(game?.collections?.get("RollTable"))?.get(e)));
				let i = Yd(n, game.settings.get(e.namespace, e.key));
				if (Ud(i, e.value)) {
					r.unchanged.push(t);
					continue;
				}
				r.changes.push({
					...e,
					current: i,
					label: n.name ? game.i18n.localize(n.name) : t
				}), r.requiresReload ||= !!n.requiresReload || game.system.id === "wfrp4e" && (qd(e) || Kd(e)), r.automaticReload ||= game.system.id === "wfrp4e" && Kd(e);
			} catch (e) {
				r.skipped.push({
					id: t,
					reason: `Could not read the current value: ${e instanceof Error ? e.message : String(e)}`
				});
			}
		}
	}
	return r.missingTables = [...new Set(r.missingTables)], r;
}
function nf(e) {
	return !!(e.failed.length || e.conflicts.length || e.missingTables.length);
}
var rf = !1;
async function af(e, t) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required to apply settings presets.");
	if (rf) throw Error("A settings preset is already being applied.");
	rf = !0;
	try {
		let n = tf(e, t), r = {
			...n,
			updated: [],
			blocked: nf(n),
			requiresReload: !1,
			automaticReload: !1
		};
		if (r.blocked) return r;
		for (let i of Gd(n.changes, game.system.id)) {
			let n = `${i.namespace}.${i.key}`;
			try {
				if (!game.user?.isGM || !ef(i.namespace)) throw Error("Preset permissions or availability changed.");
				let a = Qd(e, t), o = a.entries.find((e) => e.namespace === i.namespace && e.key === i.key);
				if (a.conflicts.length || !o || !Ud(o.value, i.value)) throw Error("Preset choices changed; review the remaining settings again.");
				let s = game.settings.settings?.get(n);
				if (!s || s.scope !== "world") throw Error("World setting is unavailable.");
				if (Xd(s, i.value), await game.settings.set(i.namespace, i.key, structuredClone(i.value)), r.requiresReload ||= !!s.requiresReload || game.system.id === "wfrp4e" && (qd(i) || Kd(i)), r.automaticReload ||= game.system.id === "wfrp4e" && Kd(i), !Ud(Yd(s, game.settings.get(i.namespace, i.key)), i.value)) throw Error("Foundry did not retain the complete preset value.");
				r.updated.push(n);
			} catch (e) {
				r.failed.push({
					id: n,
					reason: e instanceof Error ? e.message : String(e)
				});
				break;
			}
		}
		return r;
	} finally {
		rf = !1;
	}
}
// src/module/foundry/settings/preset-runtime/export.ts
function of(e, t, n = !1) {
	if (!game?.user?.isGM) throw Error("Only a GM can export settings.");
	if (!ef(e)) throw Error("The selected system or module is not active.");
	if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(e)) throw Error("Invalid settings namespace.");
	if (!t.length) throw Error("Select at least one setting to export.");
	let r = Object.fromEntries([...new Set(t)].map((t) => {
		let r = game?.settings.settings?.get(`${e}.${t}`);
		if (!r || r.scope !== "world" || !r.config && !n) throw Error(`${e}.${t} is not an available selected world setting.`);
		try {
			return [t, Yd(r, game?.settings.get(e, t))];
		} catch (n) {
			throw Error(`${e}.${t}: ${n instanceof Error ? n.message : String(n)}`, { cause: n });
		}
	}));
	return {
		namespace: e,
		filename: `${e}.json`,
		values: r
	};
}
// src/campaign/settings-presets.json
var sf = {};
// src/module/functions/settings-presets/sources.ts
function cf(e) {
	return Object.fromEntries(Object.entries(e).map(([e, t]) => {
		let n = e.slice(e.lastIndexOf("/") + 1);
		if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*\.json$/.test(n)) throw Error(`Invalid settings preset namespace filename: ${e}`);
		if (!t || typeof t != "object" || Array.isArray(t)) throw Error(`Settings preset ${e} must be an object of setting values.`);
		let r = Object.fromEntries(Object.entries(t).map(([t, n]) => {
			if (!t.trim()) throw Error(`Settings preset ${e} contains an empty setting key.`);
			return [t, Wd(n)];
		}));
		return [n.slice(0, -5), r];
	}));
}
// src/module/functions/settings-presets/metadata.ts
function lf(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Settings preset metadata must be an object.");
	return Object.fromEntries(Object.entries(e).map(([e, n]) => {
		if (!t.includes(e)) throw Error(`Metadata has no settings source: ${e}`);
		if (!n || typeof n != "object" || Array.isArray(n)) throw Error(`Invalid metadata for ${e}`);
		let r = n;
		for (let [t, n] of Object.entries(r)) if (t === "promptOnStartup" ? typeof n != "boolean" : !["title", "description"].includes(t) || typeof n != "string") throw Error(`Invalid preset metadata: ${e}.${t}`);
		return [e, r];
	}));
}
// src/module/foundry/settings/sources.ts
var uf = cf(/* #__PURE__ */ Object.assign({})), df = lf(Object.values([sf])[0] ?? {}, Object.keys(uf));
// src/module/foundry/settings/provider.ts
function ff() {
	return Object.entries(uf).map(([e, t]) => ({
		namespace: e,
		title: df[e]?.title ?? e,
		...df[e],
		entries: Object.entries(t).map(([t, n]) => ({
			namespace: e,
			key: t,
			value: n
		}))
	}));
}
function pf(e) {
	if (e !== void 0 && !Object.hasOwn(uf, e)) throw Error(`No campaign settings source exists for ${e}.`);
	return ff().filter((t) => e === void 0 || e === t.namespace).flatMap((e) => e.entries);
}
var mf = {
	version: 1,
	getPresets: () => ff().filter((e) => ef(e.namespace)),
	inspect: (t) => tf(e, pf(t)),
	apply: async (t) => af(e, pf(t)),
	resolve: async (t) => $d(e, pf(t)),
	capture: of
};
Promise.resolve(), mf.apply, mf.inspect;
// src/module/foundry/api/create-package-api.ts
function hf() {
	return {
		multiAttack: {
			getOptions(e, t = "attack") {
				return Vc(e, t);
			},
			async open(e, t) {
				await new vl(yl(e, t)).render(!0);
			},
			postSummary: Lc,
			resolve: ml
		},
		openPreviewNotice() {
			console.log("Drowsy's WFRP4e Custom Content API is available.");
		},
		unit: {
			attachCharacter: (e, t) => Pl(e, t),
			openBreakTest: (e) => Vu(e),
			passMusicAdvantage: (e) => $u(e),
			playMusic: (e) => Qu(e),
			openVolley: (e) => Su(e),
			declareCharge: (e, t) => Au(e, t),
			detachCharacter: (e) => Fl(e),
			applyAttackBonus: bd,
			applyRankBonus: dd,
			applyFlankBonus: md,
			applySize: od,
			applyShootingPenalty: _d,
			shouldActivateShootingPenalty: gd,
			shouldShowShootingPenalty: hd,
			shouldActivateFlankBonus: pd,
			shouldShowFlankBonus: fd,
			applyWounds: sd,
			getState: xd,
			shouldActivateRankBonus: ud,
			shouldShowRankBonus: ld
		},
		warMachines: { placeTemplate: Id }
	};
}
// src/module/foundry/api/register-package-api.ts
function gf() {
	if (!game) throw Error("Foundry game global is unavailable during module API registration.");
	let t = game.modules.get(e);
	if (!t) throw Error(`Foundry module registry entry was not found for ${e}.`);
	t.api = hf();
}
// src/module/foundry/compendiums/settings.ts
var _f = "keepCompendiumsTidy";
function vf() {
	if (!game?.user) throw Error("Foundry user is unavailable during Compendium tidy setting registration.");
	game.settings.register(e, _f, {
		config: game.user.isGM === !0,
		default: !1,
		hint: "Restore this module's Compendium sidebar folders and pack locations when the active GM opens the world.",
		name: `Keep ${t} Compendiums Tidy?`,
		scope: "world",
		type: Boolean
	});
}
// src/module/foundry/compendiums/merge.ts
async function yf(e, t, n, r) {
	for (let [, n] of r.entries()) if (n.folder?.id === e.id && (await n.setFolder(t), n.folder?.id !== t.id)) throw Error(`Could not move a pack out of ${e.name}.`);
	for (let r of n.filter((t) => t.folder?.id === e.id)) if (await r.update({ folder: t.id }), r.folder?.id !== t.id) throw Error(`Could not move folder ${r.name}.`);
	if (!await e.delete({
		deleteSubfolders: !1,
		deleteContents: !1
	})) throw Error(`Could not delete empty duplicate folder ${e.name}.`);
	n.splice(n.indexOf(e), 1);
}
async function bf(e, t, n, r) {
	for (let [e, i] of t.entries()) if (i.folder && n.has(i.folder.id) && !r.has(e) && (await i.setFolder(null), i.folder)) throw Error(`Could not move unrelated pack ${e} to the sidebar root.`);
	for (let t of e) if (t.folder && n.has(t.folder.id) && !n.has(t.id) && (await t.update({ folder: null }), t.folder)) throw Error(`Could not move unrelated folder ${t.name} to the sidebar root.`);
}
// src/module/functions/compendiums/folders.ts
function xf(e, t) {
	return t.filter((t) => t.folder?.id === e.id);
}
function Sf(e, t) {
	let n = /* @__PURE__ */ new Set([e.id]);
	for (let r of xf(e, t)) for (let e of Sf(r, t)) n.add(e);
	return n;
}
function Cf(e, t) {
	let n = new Set(e.packs.map((e) => `${t}.${e}`));
	for (let r of e.folders) for (let e of Cf(r, t)) n.add(e);
	return n;
}
function wf(e, t, n, r) {
	let i = Sf(e, t), a = !1;
	for (let [e, t] of n.entries()) t.folder && i.has(t.folder.id) && r.has(e) && (a = !0);
	return a;
}
function Tf(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
	function r(e, i) {
		let a = `${i}/${e.name}`;
		if (t.has(a)) throw Error(`Duplicate Compendium folder declaration: ${a}`);
		t.add(a);
		for (let t of e.packs) {
			if (n.has(t)) throw Error(`Duplicate Compendium pack declaration: ${t}`);
			n.add(t);
		}
		for (let t of e.folders) r(t, a);
	}
	for (let t of e) r(t, "");
}
// src/module/foundry/compendiums/tidy.ts
async function Ef(e, t) {
	await Vd(e, () => Df(e, t));
}
async function Df(t, n) {
	if (t.user.isGM !== !0 || t.user.isActiveGM !== !0) return;
	let r = t.modules.get(e);
	if (!r) throw Error(`Foundry module registry entry was not found for ${e}.`);
	let i = Array.from(r.packFolders ?? []);
	if (Tf(i), i.length === 0) return;
	for (let n of i) for (let r of Cf(n, e)) if (!t.packs.has(r)) throw Error(`Declared Compendium ${r} was not found.`);
	let a = Array.from(t.folders).filter((e) => e.type === "Compendium"), o = /* @__PURE__ */ new Set();
	async function s(r, i) {
		let c = Cf(r, e), l = a.filter((e) => e.name === r.name && !o.has(e.id) && (!i || !Sf(e, a).has(i.id))).sort((e, n) => Number(wf(n, a, t.packs, c)) - Number(wf(e, a, t.packs, c)) || e.id.localeCompare(n.id)), u = l.find((e) => (e.folder?.id ?? null) === (i?.id ?? null));
		if (!u) {
			if (u = l.find((e) => wf(e, a, t.packs, c) && (!i || !Sf(e, a).has(i.id))), u) {
				if (i && Sf(u, a).has(i.id)) throw Error(`Moving ${r.name} under ${i.name} would make a folder cycle.`);
				let e = i?.id ?? null;
				if (await u.update({ folder: e }) === void 0 && (u.folder?.id ?? null) !== e) throw Error(`Could not move Compendium folder ${r.name}; the update was not applied.`);
			} else {
				if (u = await n({
					name: r.name,
					type: "Compendium",
					folder: i?.id ?? null,
					sorting: r.sorting,
					...r.color ? { color: r.color } : {}
				}), !u) throw Error(`Could not create Compendium folder ${r.name}.`);
				a.push(u);
			}
		}
		o.add(u.id);
		for (let e of l) if (e.id !== u.id && ((e.folder?.id ?? null) === (i?.id ?? null) || wf(e, a, t.packs, c))) {
			if (Sf(e, a).has(u.id)) throw Error(`Cannot merge ancestor folder ${e.name} into its descendant.`);
			await yf(e, u, a, t.packs);
		}
		let d = {};
		if (u.sorting !== r.sorting && (d.sorting = r.sorting), r.color !== void 0 && u.color !== r.color && (d.color = r.color), Object.keys(d).length > 0 && await u.update(d) === void 0 && (u.sorting !== r.sorting || r.color !== void 0 && u.color !== r.color)) throw Error(`Could not configure Compendium folder ${r.name}; the update was not applied.`);
		for (let n of r.packs) {
			let r = `${e}.${n}`, i = t.packs.get(r);
			if (!i) throw Error(`Declared Compendium ${r} was not found.`);
			i.folder?.id !== u.id && await i.setFolder(u);
		}
		for (let e of r.folders) await s(e, u);
	}
	for (let e of i) await s(e, null);
	let c = new Set(i.flatMap((t) => [...Cf(t, e)]));
	await bf(a, t.packs, o, c);
}
async function Of() {
	game?.user.isGM && game.user.isActiveGM && game.settings.get("fvtt-wfrp-drowsy-content", "keepCompendiumsTidy") === !0 && await Ef(game, (e) => CONFIG.Folder.documentClass.create(e));
}
// src/module/foundry/patches/runtime.ts
function kf(e, t) {
	if (!e) return !1;
	let n = e.version.split(".")[0];
	return t.some((t) => t.foundryMajorVersion === n && t.systemId === e.system.id && t.systemVersion === e.system.version);
}
function Af(e, t, n) {
	let r = e.modules.get(t);
	return r?.active === !0 && r.version === n;
}
function jf(t, n, r) {
	if (Object.hasOwn(t, n)) throw Error(`${e} | ${r} is already installed.`);
}
function Mf(e, t) {
	Object.defineProperty(e, t, {
		configurable: !1,
		enumerable: !1,
		value: !0,
		writable: !1
	});
}
// src/module/foundry/patches/item-piles/sheet-class-scope.ts
var Nf = `${e}.compatibility.item-piles-sheet-class-scope`, Pf = "item-piles", Ff = "3.3.4", If = "wfrp4e-archives3.enterprise", Lf = "wfrp4e-archives3", Rf = "enterprise", zf = [{
	foundryMajorVersion: "14",
	systemId: "wfrp4e",
	systemVersion: "9.6.3"
}];
function Bf() {
	let t = game;
	if (!kf(t, zf) || !Af(t, Pf, Ff)) return !1;
	let n = CONFIG.Actor.sheetClasses, r = n[If];
	if (!r) throw Error(`${e} | Archives III Enterprise sheet-class scope is unavailable.`);
	if (jf(n, Nf, "Item Piles sheet-class scope compatibility patch"), Object.hasOwn(n, Lf)) throw Error(`${e} | Item Piles sheet-class compatibility scope already exists.`);
	return Object.defineProperty(n, Lf, {
		configurable: !1,
		enumerable: !1,
		value: Object.freeze({ [Rf]: r }),
		writable: !1
	}), Mf(n, Nf), console.info(`${e} | Applied Item Piles sheet-class scope compatibility patch for Item Piles ${Ff}.`), !0;
}
// src/module/foundry/patches/warhammer-lib/active-effect-schema.ts
var Vf = `${e}.compatibility.warhammer-active-effect-schema`, Hf = "warhammer-lib", Uf = "3.3.3", Wf = [{
	foundryMajorVersion: "14",
	systemId: "wfrp4e",
	systemVersion: "9.6.3"
}];
function Gf() {
	let t = game;
	if (!kf(t, Wf) || !Af(t, Hf, Uf)) return !1;
	let n = CONFIG.ActiveEffect.dataModels.base;
	if (!n) throw Error(`${e} | WFRP Active Effect data model is unavailable.`);
	if (jf(n, Vf, "Warhammer Active Effect schema compatibility patch"), n.schema.fields.changes) throw Error(`${e} | WFRP Active Effect data model already defines the changes field.`);
	if (n.schema.extendFields(foundry.data.ActiveEffectTypeDataModel.defineSchema()), !n.schema.fields.changes) throw Error(`${e} | Foundry Active Effect fields did not define the required changes field.`);
	return Mf(n, Vf), console.info(`${e} | Applied Warhammer Active Effect schema compatibility patch for Warhammer Library ${Uf}.`), !0;
}
// src/module/foundry/patches/wfrp/armour-migration.ts
var Kf = `${e}.compatibility.wfrp-armour-migration`, qf = [{
	foundryMajorVersion: "14",
	systemId: "wfrp4e",
	systemVersion: "9.6.3"
}];
function Jf() {
	let t = game;
	if (!kf(t, qf)) return !1;
	let n = CONFIG.Item.dataModels.armour;
	if (!n) throw Error(`${e} | WFRP armour data model is unavailable.`);
	let r = n.migrateData;
	jf(r, Kf, "Armour migration compatibility patch");
	let i = function(e) {
		return r.call(this, e), e;
	};
	return Mf(i, Kf), n.migrateData = i, console.info(`${e} | Applied armour migration compatibility patch for Foundry ${t.version} and WFRP ${t.system.version}.`), !0;
}
// src/module/foundry/patches/wfrp/roll-modes.ts
var Yf = `${e}.compatibility.wfrp-roll-modes`, Xf = [{
	foundryMajorVersion: "14",
	systemId: "wfrp4e",
	systemVersion: "9.6.3"
}];
function Zf() {
	let t = game;
	if (!kf(t, Xf)) return !1;
	let n = t.wfrp4e?.config;
	if (!n) throw Error(`${e} | WFRP runtime configuration is unavailable.`);
	return jf(n, Yf, "WFRP roll-mode compatibility patch"), n.rollModes = CONFIG.ChatMessage.modes, Mf(n, Yf), console.info(`${e} | Applied roll-mode compatibility patch for Foundry ${t.version} and WFRP ${t.system.version}.`), !0;
}
// src/module/functions/imported-content/folders.ts
function Qf(e, t, n, r) {
	let i = new Map(e.map((e) => [e.id, e])), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
	function s(e) {
		if (e === null) return [];
		let t = a.get(e);
		if (t) return t;
		let n = i.get(e);
		if (!n) return [];
		if (o.has(e)) throw Error(`Cycle in world folder ancestry at ${e}.`);
		o.add(e);
		let r = [...s(n.folder?.id ?? null), n];
		return o.delete(e), a.set(e, r), r;
	}
	let c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
	for (let e of t) for (let t of s(e.folderId)) (e.imported ? c : l).add(t.id);
	let u = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = s(t.id);
		for (let r of e) u.set(r.id, Math.max(u.get(r.id) ?? 0, e.length)), c.has(t.id) && t.id !== n || l.add(r.id);
	}
	let d = /* @__PURE__ */ new Map(), f = [];
	for (let e of t) {
		if (!e.imported) continue;
		let t = s(e.folderId);
		if (t.some(({ id: e }) => e === n)) continue;
		let i = t.findIndex(({ id: e }) => !l.has(e) && (u.get(e) ?? 0) < r);
		i === -1 ? f.push({
			id: e.id,
			path: t
		}) : d.set(t[i], t.slice(0, i));
	}
	return {
		branches: d,
		documents: f
	};
}
// src/module/functions/imported-content/source.ts
function $f(e, t) {
	return typeof e == "string" && e.startsWith(`Compendium.${t}.`);
}
function ep(e, t) {
	let n = e._stats?.compendiumSource;
	if (n?.startsWith("Compendium.")) return $f(n, t);
	let r = e.flags?.core;
	return $f(r?.sourceId, t);
}
// src/module/foundry/imported-content/settings.ts
var tp = "keepImportedContentTidy";
function np(n) {
	game?.settings.register(e, tp, {
		config: game.user.isGM === !0,
		default: !1,
		hint: "Group this module's imported documents under a module folder in each world directory.",
		name: `Keep ${t} Imported Content Tidy?`,
		onChange: n,
		scope: "world",
		type: Boolean
	});
}
// src/module/foundry/imported-content/tidy.ts
var rp = "importedContentRoot";
function ip(e) {
	return e?.ready === !0 && e.user.isGM === !0 && e.user.isActiveGM === !0 && e.settings.get("fvtt-wfrp-drowsy-content", "keepImportedContentTidy") === !0;
}
function ap(t) {
	return t.flags?.[e]?.[rp] === !0;
}
async function op(e, t) {
	let n = t?.id ?? null;
	if ((e.folder?.id ?? null) !== n && (await e.update({ folder: n }), (e.folder?.id ?? null) !== n)) throw Error(`Could not move ${e.name}.`);
}
async function sp(t, n) {
	let r = (t.collections.get(n)?.contents ?? []).filter((e) => !e.pack && !e.parent), i = new Map(r.map((e) => [e.id, e])), a = r.map((t) => ({
		id: t.id,
		folderId: t.folder?.id ?? null,
		imported: ep(t, e)
	}));
	if (!a.some((e) => e.imported)) return;
	let o = [...t.folders].filter((e) => e.type === n), s = o.filter(ap), c = s.find((e) => !e.folder) ?? s[0];
	c?.folder && await op(c, null);
	let l = CONST.FOLDER_MAX_DEPTH, u = Qf(o, a, c?.id, l);
	if (!u.branches.size && !u.documents.length) return;
	async function d(e) {
		let t = await CONFIG.Folder.documentClass.create({
			type: n,
			...e
		});
		if (!t) throw Error(`Could not create ${n} folder ${String(e.name)}.`);
		return o.push(t), t;
	}
	let f = c ?? await d({
		name: "Drowsy's WFRP4e Custom Content",
		sorting: "a",
		flags: { "fvtt-wfrp-drowsy-content": { [rp]: !0 } }
	});
	async function p(e) {
		let t = f, n = Math.min(e.length, l - 1);
		for (let r = 0; r < n; r++) {
			let n = e[r], i = r === l - 2 ? e.slice(r).map((e) => e.name).join("/") : n.name;
			t = o.find((e) => e.folder?.id === t.id && e.name === i) ?? await d({
				name: i,
				folder: t.id,
				sorting: n.sorting,
				color: n.color?.toString() ?? null
			});
		}
		return t;
	}
	for (let [e, t] of u.branches) await op(e, await p(t));
	for (let { id: e, path: t } of u.documents) await op(i.get(e), await p(t));
}
async function cp() {
	let e = game;
	e && ip(e) && await Vd(e, async () => {
		if (ip(e)) for (let t of CONST.FOLDER_DOCUMENT_TYPES) t !== "Compendium" && await sp(e, t);
	});
}
// src/module/hooks/imported-content.ts
var lp, up = !1, dp = !1;
function fp() {
	ip(game) && (up ? dp = !0 : (clearTimeout(lp), lp = setTimeout(() => void pp(), 1e3)));
}
async function pp() {
	up = !0, dp = !1;
	try {
		await cp();
	} catch (e) {
		console.error(`${t}: Imported content cleanup failed.`, e), ui.notifications.error(`${t}: Imported content cleanup failed. See the console for details.`, {
			permanent: !0,
			console: !1
		});
	} finally {
		up = !1, dp && fp();
	}
}
function mp(e) {
	!e.pack && !e.parent && ep(e, "fvtt-wfrp-drowsy-content") && fp();
}
function hp() {
	Hooks.once("setup", () => np(fp)), Hooks.once("ready", fp), Hooks.on("userConnected", fp), Hooks.on("updateUser", fp);
	for (let e of CONST.FOLDER_DOCUMENT_TYPES) e !== "Compendium" && (Hooks.on(`create${e}`, mp), Hooks.on(`update${e}`, (e, t) => {
		Object.hasOwn(t, "folder") && mp(e);
	}));
	Hooks.on("updateFolder", (e, t) => {
		e.type !== "Compendium" && !e.pack && Object.hasOwn(t, "folder") && fp();
	}), Hooks.on("deleteFolder", (e) => {
		e.type !== "Compendium" && !e.pack && fp();
	}), Hooks.on("preImportAdventure", (e, t, n, r) => {
		if ($f(e.uuid, "fvtt-wfrp-drowsy-content")) for (let t of CONST.FOLDER_DOCUMENT_TYPES) for (let i of [...n[t] ?? [], ...r[t] ?? []]) {
			let t = i._stats;
			i._stats = {
				...zd(t) ? t : {},
				compendiumSource: e.uuid
			};
		}
	}), Hooks.on("importAdventure", fp);
}
// src/module/wfrp/bardic-magic/register-bardic-magic.ts
var gp = "bardic", _p = "Bardic", vp = "<p>Each Bardic spell specifies the performance Skill used for its Casting and Channelling Tests. Bardic magic never causes a Miscast; criticals and fumbles otherwise resolve normally.</p>", yp = [
	"minormis",
	"nullminormis",
	"majormis",
	"nullmajormis",
	"catastrophicmis",
	"nullcatastrophicmis",
	"grimoiremiscast"
], bp = [
	"miscast",
	"nullminormis",
	"nullmajormis",
	"nullcatastrophicmis",
	"grimoiremiscast"
];
function xp() {
	let e = game?.wfrp4e?.config;
	e && (e.magicLores = {
		...e.magicLores ?? {},
		[gp]: _p
	}, e.magicWind = {
		...e.magicWind ?? {},
		[gp]: "None"
	}, e.loreEffectDescriptions = {
		...e.loreEffectDescriptions ?? {},
		[gp]: vp
	}, Hooks.on("wfrp4e:rollCastTest", (e) => {
		Sp(e);
	}), Hooks.on("wfrp4e:rollChannelTest", (e) => {
		Sp(e);
	}));
}
function Sp(e) {
	let t = e.spell?.system?.lore?.value ?? e.item?.system?.lore?.value;
	if (!(Array.isArray(t) ? t : [t]).includes(gp) || !e.result) return !1;
	for (let t of yp) delete e.result[t];
	if (e.result.tables) for (let t of bp) delete e.result.tables[t];
	return e.result.tooltips && (e.result.tooltips.miscast = ""), !0;
}
// src/module/wfrp/multi-attack/damage.ts
async function Cp({ damageType: e, messageId: t, recreateOpposedTest: n, result: r }) {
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
// src/module/wfrp/multi-attack/chat-actions.ts
var wp = "data-multi-attack-action", Tp = /* @__PURE__ */ new Set();
function Ep() {
	Hooks.on("renderChatMessageHTML", (...e) => {
		let t = e[0], n = e[1];
		n instanceof HTMLElement && Np(t) && n.addEventListener("click", (e) => {
			Dp(t, e);
		});
	});
}
async function Dp(e, t) {
	let n = t.target instanceof Element ? t.target.closest(`[${wp}]`) : null;
	if (n && (t.preventDefault(), !Tp.has(e.id))) {
		Tp.add(e.id), n.setAttribute("disabled", "");
		try {
			let t = n.dataset.multiAttackAction;
			t === "apply-all-damage" ? await Op(e) : t === "apply-damage" && await Op(e, Number(n.dataset.resultIndex));
		} catch (e) {
			n.removeAttribute("disabled"), ui.notifications.error(e instanceof Error ? e.message : String(e));
		} finally {
			Tp.delete(e.id);
		}
	}
}
async function Op(e, t) {
	if (t === void 0) {
		await kp(e);
		return;
	}
	let n = Mp(e), r = n.results.find((e) => e.index === t);
	if (!r) throw Error(`Multiple-attack result ${t} is unavailable.`);
	await Ap(e, n, r), await jp(e, n);
}
async function kp(e) {
	let t = Mp(e), n = t.results.filter((e) => e.canApplyDamage && !e.damageApplied).map((e) => e.index);
	for (let r of n) {
		let n = t.results.find((e) => e.index === r);
		n && !n.damageApplied && (await Ap(e, t, n), await jp(e, t));
	}
}
async function Ap(e, t, n) {
	if (!n.canApplyDamage || n.damageApplied || !n.opposedTestData) throw Error(`Damage for attack ${n.index} is not available to apply.`);
	let r = CONFIG.ChatMessage.dataModels.opposed;
	if (!r) throw Error("The WFRP4e opposed Test model is unavailable.");
	let i = game?.wfrp4e?.config?.DAMAGE_TYPE?.NORMAL;
	if (i === void 0) throw Error("The WFRP4e normal damage type is unavailable.");
	await Cp({
		damageType: i,
		messageId: e.id,
		recreateOpposedTest: (e) => new r({ opposedTestData: foundry.utils.deepClone(e) }).opposedTest,
		result: n
	}), t.damageApplicationsAvailable = Math.max(0, t.damageApplicationsAvailable - 1);
}
async function jp(t, n) {
	await t.update({
		content: await Rc(n),
		[`flags.${e}.multiAttack`]: n
	});
}
function Mp(e) {
	let t = Np(e);
	if (!t) throw Error("This multiple-attack summary is unavailable.");
	return foundry.utils.deepClone(t);
}
function Np(t) {
	let n = t?.flags?.[e];
	if (n && typeof n == "object" && "multiAttack" in n) return n.multiAttack;
}
// src/module/wfrp/song-magic/register-lore-of-song.ts
var Pp = "song", Fp = "Song", Ip = "<p>Practitioners of the Lore of Song may use <strong>Entertain (Singing)</strong>, <strong>Perform (Dancing)</strong>, or <strong>Play (Instrument)</strong> in place of <strong>Channelling</strong> when channelling Lore of Song spells. This only applies to Channelling Tests, not Casting Tests. If a Career would grant <strong>Channelling (Any)</strong>, a character with the <strong>Arcane Magic (Song)</strong> Talent may instead select one of these Skills.</p><p>Lore of Song spells may be cast with either <strong>Language (Magick)</strong> or <strong>Entertain (Singing)</strong>. When casting with <strong>Entertain (Singing)</strong>, the spell cannot score more SL than the caster's <strong>Language (Magick)</strong> Bonus, before any bonus SL are applied.</p><p>When you successfully cast a Lore of Song spell using <strong>Entertain (Singing)</strong>, <em>your Song may inspire those around you</em>: you may grant 1 Advantage each to a number of targets up to your Fellowship Bonus.</p><p>When you successfully cast a Lore of Song spell using <strong>Language (Magick)</strong>, <em>you find inspiration in your muse</em>: you regain 1 Resolve, up to your maximum.</p>";
function Lp() {
	let e = game?.wfrp4e?.config;
	e && (e.magicLores = {
		...e.magicLores ?? {},
		[Pp]: Fp
	}, e.loreEffectDescriptions = {
		...e.loreEffectDescriptions ?? {},
		[Pp]: Ip
	});
}
// src/module/wfrp/unit/battle/round-tracking.ts
var Rp = "unitRoundStart", zp = "unitBreakPrompt";
function Bp() {
	Hooks.on("preUpdateCombat", (...e) => {
		Vp(e[0], e[1]);
	}), Hooks.on("renderChatMessageHTML", (...e) => Kp(e[0], e[1]));
}
function Vp(e, t) {
	let n = t.round;
	if (!game?.user?.isActiveGM || typeof n != "number" || n === e.round) return;
	let r = Up(e).map((t) => {
		let n = Q(t);
		return {
			actor: t,
			flank: !!n?.attackedFrom.flank,
			modelsAtStart: Wp(t, e),
			modelsNow: zu(t),
			rear: !!n?.attackedFrom.rear
		};
	});
	Hp(e.id, n, n > e.round, r);
}
async function Hp(t, n, r, i) {
	for (let a of i) {
		r && a.modelsAtStart !== void 0 && a.modelsNow > 0 && Fu(a.modelsAtStart, a.modelsNow) && await Gp(a);
		let i = {
			combatId: t,
			models: a.modelsNow,
			round: n
		};
		await a.actor.update({ [`flags.${e}.${Rp}`]: i });
	}
}
function Up(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e.combatants) n.actor && Q(n.actor) && t.add(n.actor);
	return [...t];
}
function Wp(t, n) {
	let r = t.flags?.[e], i = typeof r == "object" && r ? r[Rp] : void 0;
	return i && i.combatId === n.id && i.round === n.round ? i.models : void 0;
}
async function Gp(t) {
	let n = (t.modelsAtStart ?? 0) - t.modelsNow, r = {
		actorUuid: t.actor.uuid,
		flank: t.flank,
		reason: `${t.actor.name} lost ${n} of the ${t.modelsAtStart} models it started the round with.`,
		rear: t.rear
	};
	await foundry.documents.ChatMessage.create({
		content: `<p>${foundry.utils.escapeHTML(r.reason)} It must take a Break Test.</p>
<button type="button" data-break-action="test">Take Break Test</button>`,
		flags: { [e]: { [zp]: r } },
		speaker: { alias: t.actor.name }
	});
}
function Kp(t, n) {
	let r = t.flags[e], i = typeof r == "object" && r ? r[zp] : void 0;
	i && n.querySelector("[data-break-action=test]")?.addEventListener("click", async () => {
		try {
			let e = foundry.utils.fromUuidSync(i.actorUuid);
			if (!e) throw Error("That Unit no longer exists.");
			await Vu(e, {
				attackedFromFlank: i.flank,
				attackedFromRear: i.rear,
				reason: i.reason
			});
		} catch (e) {
			ui.notifications.error(e instanceof Error ? e.message : String(e));
		}
	});
}
// src/module/wfrp/unit/armies.ts
function qp(e) {
	return Q(e)?.source.army || void 0;
}
function Jp() {
	let e = [...game?.actors ?? [], ...(globalThis.canvas?.tokens?.placeables ?? []).flatMap((e) => e.actor?.isToken ? [e.actor] : [])], t = /* @__PURE__ */ new Set();
	for (let n of e) {
		let e = qp(n);
		e && t.add(e);
	}
	return [...t].sort((e, t) => e.localeCompare(t));
}
// src/module/wfrp/unit/battle/initiative.ts
var Yp = "unitArmySlots", Xp = {
	"-2": "Secret",
	"-1": "Hostile",
	0: "Neutral",
	1: "Friendly"
}, Zp = /* @__PURE__ */ new Map();
function Qp() {
	Hooks.on("preUpdateCombatant", (...e) => {
		$p(e[0], e[1]);
	});
}
function $p(t, n) {
	if (!game?.user?.isGM || n.initiative === void 0 || n.initiative === null) return;
	let r = t.parent, i = tm(t);
	if (!r || i === void 0) return;
	let a = rm(r), o = Jl([i, ...Array.from(r.combatants).flatMap((e) => tm(e) ?? [])], a, im), s = Object.keys(o).filter((e) => !(e in a));
	s.length > 0 && (Zp.set(r.id, o), r.setFlag(e, Yp, o), am(s, o)), n.initiative = Number(o[i]) + em();
}
function em() {
	try {
		return game?.settings.get("wfrp4e", "initiativeRule") === "sl" ? -100 : 0;
	} catch {
		return 0;
	}
}
function tm(e) {
	let t = e.token;
	if (t) {
		if (e.actor && Q(e.actor)) return nm(e.actor, t);
		if (Hl(t)) {
			let e = Ul(t);
			return e?.actor ? nm(e.actor, e) : void 0;
		}
	}
}
function nm(e, t) {
	return qp(e) ?? `Unassigned ${Xp[String(t.disposition)] ?? "Neutral"} Units`;
}
function rm(t) {
	let n = t.flags[e], r = typeof n == "object" && n ? n[Yp] : void 0;
	return {
		...typeof r == "object" && r ? r : {},
		...Zp.get(t.id)
	};
}
function im() {
	let e = CONFIG.Dice?.randomUniform?.() ?? Math.random();
	return Math.min(Math.floor(e * 10), 9);
}
async function am(e, t) {
	let n = e.map((e) => {
		let n = Number(t[e]) + em(), r = em() === 0 ? "" : ` (initiative ${n.toFixed(t[e].length - 2)})`;
		return `<li>${foundry.utils.escapeHTML(e)} act${e.startsWith("Unassigned") ? "" : "s"} at ${t[e]}${r}</li>`;
	}).join("");
	await foundry.documents.ChatMessage.create({
		content: `<p><strong>Unit initiative</strong>, fixed for the battle:</p><ul>${n}</ul>`,
		speaker: { alias: "Units" }
	});
}
// src/module/wfrp/unit/attachments/changes.ts
function om(t, n) {
	let r = `flags.${e}.${n}`;
	if (Object.keys(t).some((e) => e === r || e.startsWith(`${r}.`))) return !0;
	let i = t.flags;
	if (typeof i != "object" || !i) return !1;
	let a = i[e];
	return typeof a == "object" && !!a && Object.keys(a).some((e) => e === n || e === `-=${n}`);
}
function sm(e) {
	return om(e, "unitAttachments");
}
// src/module/wfrp/unit/attachments/hooks.ts
var cm = [
	"x",
	"y",
	"rotation",
	"width",
	"height"
];
function lm() {
	Hooks.on("updateToken", (...e) => dm(e[0], e[1], e[2])), Hooks.on("updateActor", (...e) => fm(e[0], e[1])), Hooks.on("deleteToken", (...e) => pm(e[0])), Hooks.on("deleteItem", (...e) => mm(e[0])), Hooks.on("renderTokenHUD", (...e) => hm(e[0], e[1]));
}
function um() {
	return !!game?.user?.isActiveGM;
}
async function dm(e, t, n) {
	if (um() && !n[Dl] && cm.some((e) => e in t)) {
		if (e.actor && $(e.actor).length > 0) await Al(e);
		else if (Hl(e)) {
			let t = Ul(e);
			t ? await Al(t) : await Fl(e);
		}
	}
}
async function fm(e, t) {
	um() && $(e).length !== 0 && (Q(e)?.destroyed ? await Ll(e) : (sm(t) || "system" in t || "system.status.wounds.value" in t) && await Promise.all(Wl(e).map(Al)));
}
async function pm(e) {
	if (!um()) return;
	if (e.actor && $(e.actor).length > 0) {
		await Ll(e.actor, {
			scene: e.parent,
			updateActor: e.actorLink
		});
		return;
	}
	let t = Hl(e) ? Ul(e) : void 0;
	if (t?.actor) {
		let n = $(t.actor).filter((t) => t.tokenId !== e.id);
		await t.actor.update({ [wc]: n });
	}
}
async function mm(e) {
	um() && Ac(e) && e.parent && await Ll(e.parent);
}
function hm(e, t) {
	let n = e.object?.document;
	if (!game?.user?.isGM || !n) return;
	let r = t.querySelector(".col.right") ?? t.querySelector(".col.left");
	r && (Hl(n) ? r.append(_m("fa-solid fa-person-walking-arrow-right", "Detach from Unit", () => Fl(n))) : (r.append(_m("fa-solid fa-horse-head", "Charge targeted Unit", () => {
		let e = gm();
		if (!e || e.id === n.id) throw Error("Target exactly one Unit token, then declare the selected token's charge.");
		return Au(e, n).then(() => void 0);
	})), n.actor && Q(n.actor) || r.append(_m("fa-solid fa-people-group", "Attach to targeted Unit", () => {
		let e = gm();
		if (!e) throw Error("Target exactly one Unit token, then attach the selected character.");
		return Pl(e, n);
	}))));
}
function gm() {
	let e = Array.from((game?.user).targets ?? []);
	if (e.length !== 1) return;
	let t = e[0].document;
	return t.actor && Q(t.actor) ? t : void 0;
}
function _m(e, t, n) {
	let r = document.createElement("button");
	return r.type = "button", r.className = "control-icon", r.dataset.tooltip = t, r.setAttribute("aria-label", t), r.innerHTML = `<i class="${e}" inert></i>`, r.addEventListener("click", async (e) => {
		e.preventDefault(), e.stopPropagation();
		try {
			await n();
		} catch (e) {
			ui.notifications.error(e instanceof Error ? e.message : String(e));
		}
	}), r;
}
// src/module/functions/unit/validate-unit-configuration.ts
function vm(e) {
	let t = [];
	return (!Number.isInteger(e.startingIndividuals) || e.startingIndividuals < 1) && t.push("Starting individuals must be a positive whole number."), (!Number.isFinite(e.sourceWounds) || e.sourceWounds <= 0) && t.push("Source Wounds must be greater than zero."), (!Number.isInteger(e.sourceAttacks) || e.sourceAttacks < 1) && t.push("Source Attacks must be a positive whole number."), (!Number.isFinite(e.sourceMovement) || e.sourceMovement < 0) && t.push("Source Movement cannot be negative."), lc(e.sourceSize) || t.push("Source Size is invalid."), (!Number.isFinite(e.individualTokenScale) || e.individualTokenScale < .25 || e.individualTokenScale > 2.5) && t.push("Individual token scale must be between 25% and 250%."), Number.isFinite(e.individualTokenRotation) || t.push("Starting rotation of images must be a finite number of degrees."), [e.imageOffsetX, e.imageOffsetY].some((e) => !Number.isFinite(e) || e < -2 || e > 2) && t.push("Image offsets must be between -2 and 2 bases."), fc(e.baseFillColor) && fc(e.baseOutlineColor) || t.push("Base colours must be six-digit hex colours."), e.army.trim().length > 60 && t.push("Army names can be at most 60 characters."), t;
}
// src/module/functions/unit/derive/wounds-after-reconfiguration.ts
function ym(e, t, n) {
	let r = Math.max(e - t, 0);
	return Math.max(n - r, 0);
}
// src/module/wfrp/unit/auto-size.ts
var bm = "system.settings.autoCalc.size";
async function xm(e) {
	if (e.system.settings?.autoCalc?.size !== !0) return;
	let t = jc(e), n = t ? kc(t) : void 0;
	t && n && n.source.previousAutoCalcSize === void 0 && await t.update({ [`${Cc}.source.previousAutoCalcSize`]: !0 }, { [Tc]: !0 }), await e.update({ [bm]: !1 });
}
async function Sm(e, t) {
	t.source.previousAutoCalcSize !== void 0 && await e.update({ [bm]: t.source.previousAutoCalcSize });
}
// src/module/functions/unit/derive/token-geometry.ts
function Cm(e) {
	let t = Vs[e];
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
// src/module/functions/unit/derive/source-token-geometry.ts
function wm(e) {
	let t = e.source.tokenGeometry, n = Cm(e.source.size);
	return {
		height: t?.height ?? n.height,
		lockRotation: e.source.lockRotation,
		scaleX: t?.scaleX ?? n.scale,
		scaleY: t?.scaleY ?? n.scale,
		width: t?.width ?? n.width
	};
}
// src/module/functions/unit/derive/drawing-input.ts
function Tm(e, t, n) {
	let r = e.source, i = Cm(r.size), a = (r.tokenGeometry?.width ?? i.width) * Math.abs(r.tokenGeometry?.scaleX ?? i.scale), o = (r.tokenGeometry?.height ?? i.height) * Math.abs(r.tokenGeometry?.scaleY ?? i.scale);
	return {
		baseSide: Gs(r.size),
		imageBoxHeight: o * r.individualTokenScale,
		imageBoxWidth: a * r.individualTokenScale,
		imageHeight: t.height,
		imageOffsetX: r.imageOffsetX,
		imageOffsetY: r.imageOffsetY,
		imageRotationDegrees: r.individualTokenRotation,
		imageWidth: t.width,
		individuals: e.currentIndividuals,
		maxCanvasPixels: n.maxCanvasPixels,
		pixelsPerSquare: n.pixelsPerSquare,
		rankWidth: zs[r.size],
		reservedSlots: e.attachments.map((e) => e.slot),
		tokenSide: Cm(e.size).width
	};
}
// src/module/wfrp/unit/image-loader.ts
var Em = /* @__PURE__ */ new Map();
function Dm(e) {
	let t = Em.get(e);
	if (t) return t;
	let n = new Promise((t, n) => {
		let r = new Image();
		r.crossOrigin = "anonymous", r.addEventListener("load", () => t(r), { once: !0 }), r.addEventListener("error", () => n(/* @__PURE__ */ Error(`Unable to load ${e}.`)), { once: !0 }), r.src = e;
	});
	return Em.set(e, n), n.catch(() => Em.delete(e)), n;
}
// src/module/wfrp/unit/formation-drawing.ts
var Om = 160, km = 2048;
async function Am(e) {
	let t = await Dm(e.source.tokenImage);
	return {
		drawing: wl(Tm(e, {
			height: t.naturalHeight,
			width: t.naturalWidth
		}, {
			maxCanvasPixels: km,
			pixelsPerSquare: Om
		})),
		image: t
	};
}
// src/module/wfrp/unit/token-geometry.ts
var jm = "fvtt-wfrp-drowsy-content.unitTokenSync", Mm = /* @__PURE__ */ new WeakMap();
function Nm(e) {
	let t = (Mm.get(e) ?? Promise.resolve()).then(() => Pm(e), () => Pm(e));
	return Mm.set(e, t), t;
}
async function Pm(e) {
	let t = Q(e);
	if (!t) return;
	await xm(e);
	let n = Cm(t.size), r = await Fm(e, n.scale);
	await Lm(e, {
		height: n.height,
		lockRotation: !1,
		"texture.scaleX": r,
		"texture.scaleY": r,
		width: n.width
	});
}
async function Fm(e, t) {
	let n = Q(e);
	if (!n) return t;
	try {
		return (await Am(n)).drawing.textureScale;
	} catch (n) {
		return console.error(`Could not lay out ${e.name}'s Unit formation.`, n), t;
	}
}
async function Im(e, t) {
	let n = wm(t);
	await Lm(e, {
		height: n.height,
		lockRotation: n.lockRotation,
		"texture.scaleX": n.scaleX,
		"texture.scaleY": n.scaleY,
		width: n.width
	});
}
async function Lm(e, t) {
	e.isToken && e.token ? await Bm(e.token, t) : (await Promise.all(e.getActiveTokens().filter((e) => e.document.actorLink).map((e) => Bm(e.document, t))), await e.update(Object.fromEntries(Object.entries(t).map(([e, t]) => [`prototypeToken.${e}`, t])), { [jm]: !0 }));
}
function Rm(e) {
	return !!e[jm];
}
async function zm(e, t, n, r) {
	game?.user?.id !== r || Rm(n) || n[Ec] || !(Vm(t) || sm(t)) || await Nm(e);
}
async function Bm(e, t) {
	let n = e._source ?? e, r = {
		height: n.height,
		lockRotation: n.lockRotation,
		"texture.scaleX": n.texture.scaleX,
		"texture.scaleY": n.texture.scaleY,
		width: n.width
	}, { height: i, width: a, ...o } = Object.fromEntries(Object.entries(t).filter(([e, t]) => r[e] !== t));
	Object.keys(o).length > 0 && await e.update(o), (i !== void 0 || a !== void 0) && await e.update({
		...i === void 0 ? {} : { height: i },
		...a === void 0 ? {} : { width: a }
	});
}
function Vm(e) {
	if ("system.status.wounds.value" in e) return !0;
	let t = e.system;
	if (typeof t != "object" || !t) return !1;
	let n = t.status;
	if (typeof n != "object" || !n) return !1;
	let r = n.wounds;
	return typeof r == "object" && !!r && "value" in r;
}
// src/module/wfrp/unit/token-mosaic.ts
var Hm = /* @__PURE__ */ new WeakMap(), Um = /* @__PURE__ */ new WeakMap();
async function Wm(e) {
	let t = e.actor ? Q(e.actor) : void 0;
	if (!t) {
		Km(e);
		return;
	}
	let n = Zm(t), r = Hm.get(e);
	if (r?.key === n) {
		e.mesh.texture = r.texture;
		return;
	}
	let i = (Um.get(e) ?? 0) + 1;
	Um.set(e, i);
	try {
		let a = await Jm(t);
		if (Um.get(e) !== i) {
			a.destroy(!0);
			return;
		}
		let o = r?.originalMeshTexture ?? e.mesh.texture;
		qm(e), e.mesh.texture = a, Hm.set(e, {
			generation: i,
			key: n,
			originalMeshTexture: o,
			texture: a
		}), e.renderFlags?.set({ refreshMesh: !0 });
	} catch (n) {
		console.error(`Could not render Unit token mosaic from ${t.source.tokenImage}.`, n), Um.get(e) === i && qm(e);
	}
}
async function Gm(e) {
	await Promise.all(e.getActiveTokens().map(Wm));
}
function Km(e) {
	Um.set(e, (Um.get(e) ?? 0) + 1), qm(e);
}
function qm(e) {
	let t = Hm.get(e);
	t && (e.mesh.texture = t.originalMeshTexture, nh(t.texture), Hm.delete(e));
}
async function Jm(e) {
	let { drawing: t, image: n } = await Am(e), r = document.createElement("canvas");
	r.width = t.canvasSize, r.height = t.canvasSize;
	let i = r.getContext("2d");
	if (!i) throw Error("The browser did not provide a 2D canvas context.");
	return e.currentIndividuals > 0 ? (Ym(i, t, e), Xm(i, t, n), Qm(i, t), eh(i, t, e.currentIndividuals)) : $m(i, t.canvasSize), PIXI.Texture.from(r);
}
function Ym(e, t, n) {
	let r = Math.max(t.pixelsPerSquare * .02, 1);
	e.fillStyle = n.source.baseFillColor;
	for (let n of t.bases) e.fillRect(n.x, n.y, n.width, n.height);
	e.strokeStyle = n.source.baseOutlineColor, e.lineWidth = r;
	for (let n of t.bases) e.strokeRect(n.x + r / 2, n.y + r / 2, n.width - r, n.height - r);
}
function Xm(e, t, n) {
	for (let r of t.images) e.save(), e.translate(r.centerX, r.centerY), e.rotate(r.rotation), e.drawImage(n, -r.width / 2, -r.height / 2, Math.max(r.width, .5), Math.max(r.height, .5)), e.restore();
}
function Zm(e) {
	let t = e.source, n = t.tokenGeometry;
	return [
		t.tokenImage,
		e.currentIndividuals,
		e.size,
		t.size,
		t.individualTokenRotation,
		t.individualTokenScale,
		t.imageOffsetX,
		t.imageOffsetY,
		t.baseFillColor,
		t.baseOutlineColor,
		e.attachments.map((e) => e.slot).join(","),
		n?.width,
		n?.height,
		n?.scaleX,
		n?.scaleY
	].join("|");
}
function Qm(e, t) {
	let { formation: n, pixelsPerSquare: r } = t, i = Math.max(r * .04, 2), a = Math.min(r * .12, n.width / 3), o = a * 1.2, s = n.x + n.width / 2;
	e.fillStyle = "#d9a44f", e.fillRect(n.x, n.y, n.width, i), e.beginPath(), e.moveTo(s, n.y + i), e.lineTo(s - a, n.y + i + o), e.lineTo(s + a, n.y + i + o), e.closePath(), e.fill();
}
function $m(e, t) {
	e.strokeStyle = "#782e22", e.lineCap = "round", e.lineWidth = t * .075, e.beginPath(), e.moveTo(t * .25, t * .25), e.lineTo(t * .75, t * .75), e.moveTo(t * .75, t * .25), e.lineTo(t * .25, t * .75), e.stroke();
}
function eh(e, t, n) {
	let { pixelsPerSquare: r } = t, i = t.bases.at(-1);
	if (!i) return;
	let a = Math.max(Math.round(r * .18), 12), o = String(n);
	e.font = `bold ${a}px sans-serif`;
	let s = a * .3, c = e.measureText(o).width + s * 2, l = a + s, u = i.x + i.width, d = i.y + i.height;
	e.fillStyle = "rgba(33, 24, 19, 0.9)", e.fillRect(u - c, d - l, c, l), e.fillStyle = "#f1e1ce", e.textAlign = "right", e.textBaseline = "middle", e.fillText(o, u - s, d - l / 2);
}
var th = 2e3;
function nh(e) {
	setTimeout(() => e.destroy(!0), th);
}
// src/module/wfrp/unit/lifecycle.ts
var rh = `${e}.previousUnitConfiguration`;
function ih(e) {
	if (!Ac(e) || !e.parent) return;
	let t = e.parent;
	if (t.type !== "creature" && t.type !== "npc") return mh("The Unit trait can only be added to Creature and NPC actors."), !1;
	if (jc(t)) return mh(`${t.name} already has a Unit trait.`), !1;
	let n = uc(e.system.specification.value);
	if (!n) return mh("A Unit must begin with a positive whole number of individuals."), !1;
	let r = t.system.details.size.value;
	if (!lc(r)) return mh(`Cannot create a Unit from unsupported source Size “${r}”.`), !1;
	let i = t.isToken && t.token ? t.token : t.prototypeToken, a = Number(t.system.details.move.value), o = Number(t.system.status.wounds.max), s = vm({
		army: "",
		baseFillColor: Ls,
		baseOutlineColor: Rs,
		imageOffsetX: 0,
		imageOffsetY: 0,
		individualTokenRotation: 180,
		individualTokenScale: Ns,
		sourceAttacks: 1,
		sourceMovement: a,
		sourceSize: r,
		sourceWounds: o,
		startingIndividuals: n
	});
	if (s.length > 0) return mh(`Cannot form this Unit. ${s.join(" ")}`), !1;
	let c = {
		schemaVersion: 1,
		source: {
			attacks: 1,
			individualTokenRotation: 180,
			individualTokenScale: Ns,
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
	e.updateSource({ [Cc]: c });
}
async function ah(e, t) {
	if (!Ac(e) || !e.parent || !ph(t)) return;
	let n = kc(e), r = uc(e.system.specification.value);
	if (!n || !r) return;
	let i = n.source.wounds * r;
	await xm(e.parent), await e.parent.update({
		"system.status.wounds.max": i,
		"system.status.wounds.value": i,
		"prototypeToken.lockRotation": !1
	}, { [Ec]: !0 }), await Nm(e.parent), hh(`${e.parent.name} formed a Unit of ${r} individuals.`);
}
function oh(e, t, n) {
	if (!Ac(e)) return;
	if (fh(t)) return mh("A Unit cannot be disabled. Delete the trait to restore its source creature."), !1;
	let r = dh(t);
	if (r !== void 0 || ch(t)) {
		if (r !== void 0 && !uc(r)) return mh("A Unit must contain a positive whole number of starting individuals."), !1;
		n[rh] = {
			count: uc(e.system.specification.value),
			stored: kc(e)
		};
	}
}
async function sh(e, t, n, r) {
	if (!Ac(e) || !e.parent) return;
	let i = ch(t);
	if (!ph(r)) {
		i && await Gm(e.parent);
		return;
	}
	if (n[Tc] || dh(t) === void 0 && !i) return;
	let a = n[rh];
	if (!lh(a)) return;
	let o = a.count, s = uc(e.system.specification.value), c = kc(e);
	if (!s || !c) return;
	let l = a.stored.source.wounds * o, u = c.source.wounds * s;
	await e.parent.update({
		"system.status.wounds.max": u,
		"system.status.wounds.value": ym(l, e.parent.system.status.wounds.value, u)
	}, { [Ec]: !0 }), await Nm(e.parent), i && await Gm(e.parent);
}
function ch(e) {
	return om(e, "unit");
}
function lh(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	return !!(t.count && t.stored);
}
async function uh(e, t) {
	if (!Ac(e) || !e.parent || !ph(t)) return;
	let n = kc(e);
	n && (await e.parent.update({
		"system.status.wounds.max": n.source.wounds,
		"system.status.wounds.value": Math.min(e.parent.system.status.wounds.value, n.source.wounds)
	}, { [Ec]: !0 }), await Im(e.parent, n), await Sm(e.parent, n));
}
function dh(e) {
	if ("system.specification.value" in e) return e["system.specification.value"];
	let t = e.system;
	if (typeof t != "object" || !t) return;
	let n = t.specification;
	if (typeof n == "object" && n) return n.value;
}
function fh(e) {
	if (e["system.disabled"] === !0 || e["system.enabled"] === !1) return !0;
	let t = e.system;
	if (typeof t != "object" || !t) return !1;
	let n = t;
	return n.disabled === !0 || n.enabled === !1;
}
function ph(e) {
	return game?.user?.id === e;
}
function mh(e) {
	ui.notifications.error(e);
}
function hh(e) {
	ui.notifications.info(e);
}
// src/module/functions/unit/token-image-change.ts
function gh(e, t) {
	let n = t in e ? e[t] : vh(e, t.split("."));
	return typeof n == "string" ? n : void 0;
}
function _h(e, t) {
	if (e.source.tokenImage !== t) return {
		...e,
		source: {
			...e.source,
			tokenImage: t
		}
	};
}
function vh(e, t) {
	let n = e;
	for (let e of t) {
		if (typeof n != "object" || !n) return;
		n = n[e];
	}
	return n;
}
// src/module/wfrp/unit/image-sync.ts
var yh = "prototypeToken.texture.src", bh = "texture.src";
async function xh(e, t, n) {
	let r = gh(t, yh);
	game?.user?.id === n && r !== void 0 && await Ch(e, r);
}
async function Sh(e, t, n) {
	let r = gh(t, bh);
	game?.user?.id === n && e.actor && r !== void 0 && await Ch(e.actor, r);
}
async function Ch(e, t) {
	let n = jc(e), r = n ? kc(n) : void 0;
	if (!n || !r) return;
	let i = _h(r, t);
	i && (await n.update({ [Cc]: i }, { [Tc]: !0 }), await Nm(e), await Gm(e));
}
// src/module/wfrp/unit/register-hooks.ts
function wh() {
	lm(), Qp(), iu(), Bp(), ed(), Hooks.on("wfrp4e:opposedTestResult", (...e) => Sc(e[1], e[2], Q)), Hooks.on("preCreateItem", (...e) => ih(e[0])), Hooks.on("createItem", (...e) => ah(e[0], e[3])), Hooks.on("preUpdateItem", (...e) => oh(e[0], e[1], e[2])), Hooks.on("updateItem", (...e) => sh(e[0], e[1], e[2], e[3])), Hooks.on("deleteItem", (...e) => uh(e[0], e[2])), Hooks.on("updateActor", (...e) => zm(e[0], e[1], e[2], e[3])), Hooks.on("updateActor", (...e) => xh(e[0], e[1], e[3])), Hooks.on("updateToken", (...e) => Sh(e[0], e[1], e[3])), Hooks.on("refreshToken", (...e) => Wm(e[0])), Hooks.on("destroyToken", (...e) => Km(e[0]));
}
// src/module/functions/unit/derive/individual-adjustment.ts
function Th(e, t, n, r) {
	return Math.min(Math.max(e + t * r, 0), n);
}
// src/module/functions/unit/map-unit-sheet-context.ts
function Eh(e) {
	return e ? {
		active: !0,
		attacks: e.attacks,
		canKillIndividual: e.currentIndividuals > 0,
		canReviveIndividual: e.currentIndividuals < e.source.startingIndividuals,
		currentIndividuals: e.currentIndividuals,
		currentWounds: e.currentWounds,
		destroyed: e.destroyed,
		maximumWounds: e.maximumWounds,
		attackedFromFlank: e.attackedFrom.flank,
		attackedFromRear: e.attackedFrom.rear,
		drilled: e.drilled,
		extraFullRanks: e.extraFullRanks,
		rankBonus: e.rankBonus,
		rankBonusCancelled: e.rankBonusCancelled,
		ranks: e.ranks,
		size: Bs[e.size],
		sourceAttacks: e.source.attacks,
		sourceMovement: e.source.movement,
		sourceSize: Bs[e.source.size],
		sourceWounds: e.source.wounds,
		startingIndividuals: e.source.startingIndividuals,
		turningCost: e.turningCost
	} : { active: !1 };
}
// src/module/apps/unit-manager/state/unit-manager-store.ts
var Dh = hs("unit-manager", () => {
	let e = /* @__PURE__ */ $t(), t = /* @__PURE__ */ $t(""), n = /* @__PURE__ */ $t(!1), r = /* @__PURE__ */ $t([]), i = /* @__PURE__ */ Wt({
		army: "",
		baseFillColor: Ls,
		baseOutlineColor: Rs,
		imageOffsetX: 0,
		imageOffsetY: 0,
		individualTokenRotation: 180,
		individualTokenScale: Ns,
		sourceAttacks: 1,
		sourceMovement: 4,
		sourceSize: "avg",
		sourceWounds: 1,
		startingIndividuals: 1
	}), a = ka(() => e.value ? e.value.currentWounds / e.value.maximumWounds * 100 : 0);
	function o(n) {
		e.value = n, i.army = n.source.army, i.baseFillColor = n.source.baseFillColor, i.baseOutlineColor = n.source.baseOutlineColor, i.imageOffsetX = n.source.imageOffsetX, i.imageOffsetY = n.source.imageOffsetY, i.individualTokenRotation = n.source.individualTokenRotation, i.individualTokenScale = n.source.individualTokenScale, i.sourceAttacks = n.source.attacks, i.sourceMovement = n.source.movement, i.sourceSize = n.source.size, i.sourceWounds = n.source.wounds, i.startingIndividuals = n.source.startingIndividuals, t.value = "";
	}
	function s() {
		return { ...i };
	}
	function c(e) {
		r.value = e.map((e) => ({ ...e }));
	}
	return {
		attachments: r,
		configuration: i,
		error: t,
		getConfiguration: s,
		initialize: o,
		saving: n,
		setAttachments: c,
		unit: e,
		woundPercentage: a
	};
}), Oh = { "aria-labelledby": "unit-attached-characters" }, kh = {
	key: 0,
	class: "hint"
}, Ah = { class: "wide" }, jh = ["for"], Mh = [
	"id",
	"value",
	"onChange"
], Nh = ["for"], Ph = [
	"id",
	"max",
	"value",
	"onChange"
], Fh = ["for"], Ih = ["id", "onUpdate:modelValue"], Lh = ["disabled", "value"], Rh = {
	key: 0,
	class: "hint"
}, zh = ["disabled", "onClick"], Bh = {
	key: 1,
	class: "actions"
}, Vh = ["disabled"], Hh = /*#__PURE__*/ js(/* @__PURE__ */ tr({
	__name: "UnitAttachmentsSection",
	props: {
		detachCharacter: { type: Function },
		saveAttachments: { type: Function }
	},
	setup(e) {
		let t = e, n = Dh(), r = ka(() => zs[n.unit?.source.size ?? "avg"]);
		function i(e) {
			return Math.floor(e / r.value) + 1;
		}
		function a(e) {
			return e % r.value + 1;
		}
		function o(e, t, i) {
			let a = n.attachments[e];
			if (!a || !Number.isFinite(t) || !Number.isFinite(i)) return;
			let o = Math.min(Math.max(Math.floor(i), 1), r.value);
			a.slot = (Math.max(Math.floor(t), 1) - 1) * r.value + o - 1;
		}
		async function s(e) {
			n.saving = !0, n.error = "";
			try {
				n.setAttachments(await e());
			} catch (e) {
				n.error = e instanceof Error ? e.message : String(e);
			} finally {
				n.saving = !1;
			}
		}
		function c() {
			return s(() => t.saveAttachments(n.attachments));
		}
		function l(e) {
			return s(() => t.detachCharacter(e));
		}
		return (e, t) => (K(), q("section", Oh, [
			t[0] ||= J("h2", { id: "unit-attached-characters" }, "Attached characters", -1),
			F(n).attachments.length === 0 ? (K(), q("p", kh, " To attach a character, target this Unit's token, select the character's token, and use Attach to targeted Unit in its Token HUD. ")) : ra("", !0),
			(K(!0), q(U, null, Er(F(n).attachments, (e, t) => (K(), q("div", {
				key: e.tokenId,
				class: "fields"
			}, [J("fieldset", Ah, [
				J("legend", null, E(e.name), 1),
				J("label", { for: `unit-attached-rank-${t}` }, "Rank", 8, jh),
				J("input", {
					id: `unit-attached-rank-${t}`,
					min: "1",
					step: "1",
					type: "number",
					value: i(e.slot),
					onChange: (n) => o(t, Number(n.target.value), a(e.slot))
				}, null, 40, Mh),
				J("label", { for: `unit-attached-file-${t}` }, "File (from the left)", 8, Nh),
				J("input", {
					id: `unit-attached-file-${t}`,
					max: r.value,
					min: "1",
					step: "1",
					type: "number",
					value: a(e.slot),
					onChange: (n) => o(t, i(e.slot), Number(n.target.value))
				}, null, 40, Ph),
				J("label", { for: `unit-attached-role-${t}` }, "Role", 8, Fh),
				B(J("select", {
					id: `unit-attached-role-${t}`,
					"onUpdate:modelValue": (t) => e.role = t
				}, [(K(!0), q(U, null, Er(F(qs), (t) => (K(), q("option", {
					key: t,
					disabled: t !== "none" && !e.canTakeRole,
					value: t
				}, E(F(Js)[t]), 9, Lh))), 128))], 8, Ih), [[wo, e.role]]),
				e.canTakeRole ? ra("", !0) : (K(), q("p", Rh, " Command roles need at least one advance in Language (Battle). ")),
				J("button", {
					disabled: F(n).saving,
					type: "button",
					onClick: (t) => l(e.tokenId)
				}, " Detach ", 8, zh)
			])]))), 128)),
			F(n).attachments.length > 0 ? (K(), q("div", Bh, [J("button", {
				disabled: F(n).saving,
				type: "button",
				onClick: c
			}, " Save attached characters ", 8, Vh)])) : ra("", !0)
		]));
	}
}), [["__scopeId", "data-v-0422202b"]]), Uh = {
	key: 0,
	class: "status error",
	role: "alert"
}, Wh = {
	key: 1,
	class: "status error",
	role: "alert"
}, Gh = { class: "stats" }, Kh = { class: "value" }, qh = { class: "value" }, Jh = { class: "value" }, Yh = { key: 0 }, Xh = { key: 1 }, Zh = { "aria-labelledby": "unit-current-formation" }, Qh = { class: "stats" }, $h = { class: "value" }, eg = { class: "value" }, tg = { class: "value" }, ng = ["value"], rg = { "aria-labelledby": "unit-source-values" }, ig = { class: "fields" }, ag = { class: "wide" }, og = { id: "unit-known-armies" }, sg = ["value"], cg = ["value"], lg = { class: "wide" }, ug = { class: "range" }, dg = [
	"max",
	"min",
	"step"
], fg = ["max", "min"], pg = ["max", "min"], mg = { class: "actions" }, hg = ["disabled"], gg = /*#__PURE__*/ js(/* @__PURE__ */ tr({
	__name: "UnitManagerApp",
	props: {
		actorName: {},
		initialAttachments: {},
		knownArmies: {},
		initialState: {},
		detachCharacter: { type: Function },
		saveAttachments: { type: Function },
		save: { type: Function }
	},
	setup(e) {
		let t = e, n = Dh();
		n.initialize(t.initialState), n.setAttachments(t.initialAttachments);
		let r = Object.entries(Bs), i = ka(() => n.unit), a = ka(() => Math.round(n.configuration.individualTokenScale * 100));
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
		return (t, s) => i.value ? (K(), q("form", {
			key: 0,
			class: "unit-manager",
			onSubmit: Ao(o, ["prevent"])
		}, [
			J("header", null, [J("h1", null, E(e.actorName) + " Unit", 1), s[12] ||= J("p", { class: "hint" }, " Current values respond to Wounds. Source values remain fixed until you save changes here. ", -1)]),
			i.value.destroyed ? (K(), q("p", Uh, " This Unit has no remaining individuals and is destroyed. ")) : ra("", !0),
			F(n).error ? (K(), q("p", Wh, E(F(n).error), 1)) : ra("", !0),
			J("dl", Gh, [
				J("div", null, [
					s[13] ||= J("dt", null, "Individuals", -1),
					J("dd", Kh, E(i.value.currentIndividuals), 1),
					J("dd", null, "of " + E(i.value.source.startingIndividuals), 1)
				]),
				J("div", null, [
					s[14] ||= J("dt", null, "Ranks", -1),
					J("dd", qh, E(i.value.ranks), 1),
					J("dd", null, E(i.value.rankIncrement) + " individuals each", 1)
				]),
				J("div", null, [
					s[15] ||= J("dt", null, "Attacks", -1),
					J("dd", Jh, E(i.value.attacks), 1),
					i.value.rankBonusCancelled ? (K(), q("dd", Yh, "Rank bonus cancelled by a flank or rear attack")) : (K(), q("dd", Xh, " +" + E(i.value.rankBonus) + " to attacks (" + E(i.value.extraFullRanks) + " full extra ranks) ", 1))
				])
			]),
			J("section", Zh, [
				s[19] ||= J("h2", { id: "unit-current-formation" }, "Current formation", -1),
				J("dl", Qh, [
					J("div", null, [s[16] ||= J("dt", null, "Wounds", -1), J("dd", $h, E(i.value.currentWounds) + " / " + E(i.value.maximumWounds), 1)]),
					J("div", null, [s[17] ||= J("dt", null, "Unit Size", -1), J("dd", eg, E(F(Bs)[i.value.size]), 1)]),
					J("div", null, [s[18] ||= J("dt", null, "Turning Cost", -1), J("dd", tg, E(i.value.turningCost) + " Movement", 1)])
				]),
				J("progress", {
					"aria-label": "Wounds",
					max: 100,
					value: F(n).woundPercentage
				}, null, 8, ng),
				s[20] ||= J("p", { class: "hint" }, " Change current Wounds on the actor sheet. A normal 180° turn costs twice the displayed Turning Cost; Directed Manoeuvre can reduce it to one cost. Movement spending, manoeuvre Tests, Attacks used, and flank or rear bonuses remain manual. ", -1)
			]),
			Y(Hh, {
				"detach-character": e.detachCharacter,
				"save-attachments": e.saveAttachments
			}, null, 8, ["detach-character", "save-attachments"]),
			J("section", rg, [
				s[41] ||= J("h2", { id: "unit-source-values" }, "Recorded source values", -1),
				J("div", ig, [
					J("fieldset", ag, [
						s[21] ||= J("legend", null, "Army", -1),
						B(J("input", {
							"onUpdate:modelValue": s[0] ||= (e) => F(n).configuration.army = e,
							"aria-label": "Army",
							list: "unit-known-armies",
							maxlength: "60",
							placeholder: "Unassigned",
							type: "text"
						}, null, 512), [[Z, F(n).configuration.army]]),
						J("datalist", og, [(K(!0), q(U, null, Er(e.knownArmies, (e) => (K(), q("option", {
							key: e,
							value: e
						}, null, 8, sg))), 128))]),
						s[22] ||= J("p", { class: "hint" }, " Units in the same army, and their attached characters, share one initiative slot. Type a new name to start another army; any number of armies can take part. ", -1)
					]),
					J("fieldset", null, [s[23] ||= J("legend", null, "Starting individuals", -1), B(J("input", {
						"onUpdate:modelValue": s[1] ||= (e) => F(n).configuration.startingIndividuals = e,
						"aria-label": "Starting individuals",
						min: "1",
						required: "",
						step: "1",
						type: "number"
					}, null, 512), [[
						Z,
						F(n).configuration.startingIndividuals,
						void 0,
						{ number: !0 }
					]])]),
					J("fieldset", null, [s[24] ||= J("legend", null, "Source Size", -1), B(J("select", {
						"onUpdate:modelValue": s[2] ||= (e) => F(n).configuration.sourceSize = e,
						"aria-label": "Source Size"
					}, [(K(!0), q(U, null, Er(F(r), ([e, t]) => (K(), q("option", {
						key: e,
						value: e
					}, E(t), 9, cg))), 128))], 512), [[wo, F(n).configuration.sourceSize]])]),
					J("fieldset", null, [s[25] ||= J("legend", null, "Source Wounds", -1), B(J("input", {
						"onUpdate:modelValue": s[3] ||= (e) => F(n).configuration.sourceWounds = e,
						"aria-label": "Source Wounds",
						min: "0.01",
						required: "",
						step: "any",
						type: "number"
					}, null, 512), [[
						Z,
						F(n).configuration.sourceWounds,
						void 0,
						{ number: !0 }
					]])]),
					J("fieldset", null, [
						s[26] ||= J("legend", null, "Source Attacks", -1),
						B(J("input", {
							"onUpdate:modelValue": s[4] ||= (e) => F(n).configuration.sourceAttacks = e,
							"aria-label": "Source Attacks",
							min: "1",
							required: "",
							step: "1",
							type: "number"
						}, null, 512), [[
							Z,
							F(n).configuration.sourceAttacks,
							void 0,
							{ number: !0 }
						]]),
						s[27] ||= J("p", { class: "hint" }, "WFRP has no native Attacks field, so Unit records it here.", -1)
					]),
					J("fieldset", null, [s[28] ||= J("legend", null, "Source Movement", -1), B(J("input", {
						"onUpdate:modelValue": s[5] ||= (e) => F(n).configuration.sourceMovement = e,
						"aria-label": "Source Movement",
						min: "0",
						required: "",
						step: "any",
						type: "number"
					}, null, 512), [[
						Z,
						F(n).configuration.sourceMovement,
						void 0,
						{ number: !0 }
					]])]),
					J("fieldset", null, [
						s[29] ||= J("legend", null, "Individual image orientation", -1),
						s[30] ||= J("label", { for: "unit-individual-token-rotation" }, "Starting rotation of images (degrees)", -1),
						B(J("input", {
							id: "unit-individual-token-rotation",
							"onUpdate:modelValue": s[6] ||= (e) => F(n).configuration.individualTokenRotation = e,
							required: "",
							step: "1",
							type: "number"
						}, null, 512), [[
							Z,
							F(n).configuration.individualTokenRotation,
							void 0,
							{ number: !0 }
						]]),
						s[31] ||= J("p", { class: "hint" }, " Positive values rotate clockwise. 0° preserves the source art; 180° turns downward-facing art toward the Unit’s front. ", -1)
					]),
					J("fieldset", lg, [
						s[32] ||= J("legend", null, "Individual token scale", -1),
						J("div", ug, [B(J("input", {
							"onUpdate:modelValue": s[7] ||= (e) => F(n).configuration.individualTokenScale = e,
							"aria-label": "Individual token scale",
							max: F(Fs),
							min: F(Ps),
							step: F(Is),
							type: "range"
						}, null, 8, dg), [[
							Z,
							F(n).configuration.individualTokenScale,
							void 0,
							{ number: !0 }
						]]), J("output", null, E(a.value) + "%", 1)]),
						s[33] ||= J("p", { class: "hint" }, " 100% matches the source token’s recorded grid scale; 50% matches one packed base. Increase it for larger, overlapping individuals; decrease it for a clearer formation. ", -1)
					]),
					J("fieldset", null, [
						s[34] ||= J("legend", null, "Image offset", -1),
						s[35] ||= J("label", { for: "unit-image-offset-x" }, "Right (bases)", -1),
						B(J("input", {
							id: "unit-image-offset-x",
							"onUpdate:modelValue": s[8] ||= (e) => F(n).configuration.imageOffsetX = e,
							max: F(2),
							min: F(-2),
							required: "",
							step: "0.05",
							type: "number"
						}, null, 8, fg), [[
							Z,
							F(n).configuration.imageOffsetX,
							void 0,
							{ number: !0 }
						]]),
						s[36] ||= J("label", { for: "unit-image-offset-y" }, "Back (bases)", -1),
						B(J("input", {
							id: "unit-image-offset-y",
							"onUpdate:modelValue": s[9] ||= (e) => F(n).configuration.imageOffsetY = e,
							max: F(2),
							min: F(-2),
							required: "",
							step: "0.05",
							type: "number"
						}, null, 8, pg), [[
							Z,
							F(n).configuration.imageOffsetY,
							void 0,
							{ number: !0 }
						]]),
						s[37] ||= J("p", { class: "hint" }, " Moves each image away from the centre of its base. Negative values move it left or forward. ", -1)
					]),
					J("fieldset", null, [
						s[38] ||= J("legend", null, "Base colours", -1),
						s[39] ||= J("label", { for: "unit-base-fill" }, "Fill", -1),
						B(J("input", {
							id: "unit-base-fill",
							"onUpdate:modelValue": s[10] ||= (e) => F(n).configuration.baseFillColor = e,
							required: "",
							type: "color"
						}, null, 512), [[Z, F(n).configuration.baseFillColor]]),
						s[40] ||= J("label", { for: "unit-base-outline" }, "Outline", -1),
						B(J("input", {
							id: "unit-base-outline",
							"onUpdate:modelValue": s[11] ||= (e) => F(n).configuration.baseOutlineColor = e,
							required: "",
							type: "color"
						}, null, 512), [[Z, F(n).configuration.baseOutlineColor]])
					])
				]),
				J("div", mg, [J("button", { disabled: F(n).saving }, E(F(n).saving ? "Saving…" : "Save Unit"), 9, hg)])
			])
		], 32)) : ra("", !0);
	}
}), [["__scopeId", "data-v-c0848017"]]);
// src/module/wfrp/unit/save-configuration.ts
async function _g(e, t) {
	let n = vm(t);
	if (n.length > 0) throw Error(n.join(" "));
	let r = jc(e);
	if (!r) throw Error(`${e.name} does not have a Unit trait.`);
	let i = kc(r), a = Q(e);
	if (!i || !a) throw Error(`${e.name} has not initialized its Unit source values.`);
	let o = {
		schemaVersion: 1,
		source: {
			...t.army.trim() ? { army: t.army.trim() } : {},
			attacks: t.sourceAttacks,
			baseFillColor: t.baseFillColor,
			baseOutlineColor: t.baseOutlineColor,
			imageOffsetX: t.imageOffsetX,
			imageOffsetY: t.imageOffsetY,
			individualTokenRotation: t.individualTokenRotation,
			individualTokenScale: t.individualTokenScale,
			lockRotation: i.source.lockRotation,
			movement: t.sourceMovement,
			size: t.sourceSize,
			tokenImage: i.source.tokenImage,
			wounds: t.sourceWounds,
			...i.source.tokenGeometry ? { tokenGeometry: i.source.tokenGeometry } : {},
			...i.source.previousAutoCalcSize === void 0 ? {} : { previousAutoCalcSize: i.source.previousAutoCalcSize }
		}
	}, s = t.sourceWounds * t.startingIndividuals, c = ym(a.maximumWounds, e.system.status.wounds.value, s);
	await r.update({
		[Cc]: o,
		"system.specification.value": String(t.startingIndividuals)
	}, { [Tc]: !0 }), await e.update({
		"system.status.wounds.max": s,
		"system.status.wounds.value": c
	}, { [Ec]: !0 });
	let l = Q(e);
	if (!l) throw Error(`Could not prepare ${e.name}'s updated Unit state.`);
	return await Nm(e), await Gm(e), l;
}
// src/module/apps/unit-manager/view/UnitManagementApplication.ts
var vg = class extends Ic {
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
		return gg;
	}
	getVueProps() {
		let e = Q(this.#e);
		if (!e) throw Error(`${this.#e.name} does not have an initialized Unit trait.`);
		return {
			actorName: this.#e.name,
			detachCharacter: async (e) => (await Il(this.#e, e), zl(this.#e)),
			initialAttachments: zl(this.#e),
			knownArmies: Jp(),
			initialState: e,
			saveAttachments: (e) => Rl(this.#e, e),
			save: (e) => _g(this.#e, e)
		};
	}
};
// src/module/wfrp/unit/actor-sheet.ts
function yg(e, t) {
	let n = class extends e {
		static DEFAULT_OPTIONS = {
			actions: {
				killIndividual: this.killIndividual,
				manageUnit: this.manageUnit,
				multiAttack: this.multiAttack,
				unitVolley: this.unitVolley,
				breakTest: this.breakTest,
				passMusicAdvantage: this.passMusicAdvantage,
				playMusic: this.playMusic,
				reviveIndividual: this.reviveIndividual,
				toggleFlankAttack: this.toggleFlankAttack,
				toggleRearAttack: this.toggleRearAttack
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
			return t.unit = {
				...Eh(Q(this.actor)),
				broken: Mu(this.actor),
				musician: Bu(this.actor, "musician")?.name,
				musicianBanked: Zu(this.actor)
			}, t;
		}
		static async manageUnit() {
			await new vg(this.actor).render(!0);
		}
		static async multiAttack() {
			try {
				await new vl(yl(this.actor)).render(!0);
			} catch (e) {
				ui.notifications.error(e instanceof Error ? e.message : String(e));
			}
		}
		static async toggleFlankAttack() {
			let e = Q(this.actor);
			await _c(this.actor, "flank", !e?.attackedFrom.flank);
		}
		static async toggleRearAttack() {
			let e = Q(this.actor);
			await _c(this.actor, "rear", !e?.attackedFrom.rear);
		}
		static async unitVolley() {
			await xg(() => Su(this.actor));
		}
		static async playMusic() {
			await xg(() => Qu(this.actor));
		}
		static async passMusicAdvantage() {
			await xg(() => $u(this.actor));
		}
		static async breakTest() {
			await xg(() => Vu(this.actor));
		}
		static async killIndividual() {
			await bg(this.actor, -1);
		}
		static async reviveIndividual() {
			await bg(this.actor, 1);
		}
	};
	return Object.defineProperty(n, "name", {
		configurable: !0,
		value: t
	}), n;
}
async function bg(e, t) {
	let n = Q(e);
	if (!n) return;
	let r = Th(n.currentWounds, n.source.wounds, n.maximumWounds, t);
	r !== n.currentWounds && (await e.update({ "system.status.wounds.value": r }), await Gm(e));
}
async function xg(e) {
	try {
		await e();
	} catch (e) {
		ui.notifications.error(e instanceof Error ? e.message : String(e));
	}
}
// src/module/wfrp/unit/register-sheets.ts
function Sg() {
	if (!game) throw Error("Cannot register Unit sheets before the game runtime is available.");
	let t = game, n = foundry.applications.apps.DocumentSheetConfig, r = CONFIG.Actor.documentClass;
	n.registerSheet(r, e, yg(t.wfrp4e.apps.ActorSheetWFRP4eCreature, "DrowsyUnitCreatureSheet"), {
		label: "Unit Creature Sheet",
		makeDefault: !1,
		types: ["creature"]
	}), n.registerSheet(r, e, yg(t.wfrp4e.apps.ActorSheetWFRP4eNPC, "DrowsyUnitNpcSheet"), {
		label: "Unit NPC Sheet",
		makeDefault: !1,
		types: ["npc"]
	});
}
// src/module/init/register-hooks.ts
function Cg() {
	Ep(), wh(), Rd(), Hooks.once("init", () => {
		Jf(), Zf(), Gf(), xp(), Lp(), gf(), Sg();
	}), Hooks.once("setup", vf), hp(), Hooks.once("ready", async () => {
		Bf();
		try {
			await Of();
		} catch (e) {
			console.error("Compendium sidebar tidy-up failed.", e), ui.notifications.error(`${t}: Compendium cleanup failed and may be incomplete. See the console for details.`, {
				permanent: !0,
				console: !1
			});
		}
	});
}
// src/module/init/index.ts
Cg();
