// src/module/constants.ts
var e = "fvtt-wfrp-drowsy-content", t = "Drowsy's WFRP4e Custom Content", n = [
	"none",
	"champion",
	"standardBearer",
	"musician"
], r = {
	champion: "Champion",
	musician: "Musician",
	none: "No role",
	standardBearer: "Standard Bearer"
}, i = /^language\s*\(\s*battle(\s+tongue)?\s*\)$/i;
function a(e) {
	for (let t of e) if (i.test(t.name.trim()) && t.advances >= 1) return !0;
	return !1;
}
function o(e) {
	return typeof e == "string" && n.includes(e);
}
function s(e, t) {
	let n = /* @__PURE__ */ new Set();
	return e.map((e) => {
		let r = Math.min(Math.max(Math.floor(e), 0), Math.max(t - 1, 0));
		for (let e = 0; e < t; e++) for (let i of [r - e, r + e]) if (i >= 0 && i < t && !n.has(i)) return n.add(i), i;
		return r;
	});
}
function c(e, t) {
	let n = new Set(e), r = (t - 1) / 2;
	for (let e = 0;; e++) {
		let i = Array.from({ length: t }, (e, t) => t).sort((e, t) => Math.abs(e - r) - Math.abs(t - r) || e - t);
		for (let r of i) {
			let i = e * t + r;
			if (!n.has(i)) return i;
		}
	}
}
function l(e) {
	let t = e.rotationDegrees * Math.PI / 180, n = e.slotOffset.x * e.gridSize, r = e.slotOffset.y * e.gridSize, i = n * Math.cos(t) - r * Math.sin(t), a = n * Math.sin(t) + r * Math.cos(t);
	return {
		x: e.unitCenter.x + i - e.tokenWidth * e.gridSize / 2,
		y: e.unitCenter.y + a - e.tokenHeight * e.gridSize / 2
	};
}
function u(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) {
		if (typeof n != "object" || !n) continue;
		let e = n, r = d(e.original), i = Number(e.slot);
		typeof e.tokenId != "string" || !r || !Number.isInteger(i) || i < 0 || t.push({
			original: r,
			...typeof e.previousAutoCalcSize == "boolean" ? { previousAutoCalcSize: e.previousAutoCalcSize } : {},
			role: o(e.role) ? e.role : "none",
			slot: i,
			tokenId: e.tokenId
		});
	}
	return t;
}
function d(e) {
	if (typeof e != "object" || !e) return;
	let t = e, n = {
		height: Number(t.height),
		scaleX: Number(t.scaleX),
		scaleY: Number(t.scaleY),
		width: Number(t.width)
	};
	return Object.values(n).every(Number.isFinite) && n.width > 0 && n.height > 0 ? n : void 0;
}
// src/module/functions/unit/unit-constants.ts
var f = .5, p = .25, m = 2.5, h = .05, g = "#3a2a1e", _ = "#d9a44f", v = {
	tiny: 5,
	ltl: 5,
	sml: 5,
	avg: 5,
	lrg: 3,
	enor: 2,
	mnst: 1
}, y = {
	tiny: "Tiny",
	ltl: "Little",
	sml: "Small",
	avg: "Average",
	lrg: "Large",
	enor: "Enormous",
	mnst: "Monstrous"
}, b = {
	tiny: .3,
	ltl: .5,
	sml: .8,
	avg: 1,
	lrg: 2,
	enor: 3,
	mnst: 4
}, x = {
	tiny: 1,
	ltl: 1,
	sml: 1,
	avg: 1,
	lrg: 2,
	enor: 3,
	mnst: 4
}, S = [
	"tiny",
	"ltl",
	"sml",
	"avg",
	"lrg",
	"enor",
	"mnst"
], ee = 1e-9;
function C(e) {
	return b[e] / 2;
}
function te(e, t) {
	let n = C(e), r = t * n * n, i = e;
	for (let t of S.slice(S.indexOf(e) + 1)) {
		let e = b[t];
		if (r + ee < e * e) break;
		i = t;
	}
	return i;
}
// src/module/functions/unit/attack-pool.ts
function ne(e) {
	let t = e.individuals + (e.individuals > 0 ? e.reservedSlots.length : 0), n = new Set(e.individuals > 0 ? s(e.reservedSlots, t) : []), r = Math.ceil(t / e.rankWidth);
	return Array.from({ length: r }, (r, i) => {
		let a = 0;
		for (let r = 0; r < e.rankWidth; r++) {
			let o = i * e.rankWidth + r;
			o < t && !n.has(o) && a++;
		}
		return a;
	});
}
function re(e) {
	let t = Math.max(Math.ceil(e.targetFaceWidth / e.baseSide - 1e-9), 1);
	return Math.min(e.frontRankModels, t + 2);
}
function ie(e) {
	let t = e.frontage * Math.max(e.sourceAttacks, 1), n = e.supporting ? Math.min(e.frontage, e.secondRankModels) : 0;
	return {
		contact: t,
		supporting: n,
		total: t + n
	};
}
function ae(e) {
	return {
		roll: e * 10,
		unitsRoll: e * 10 + e % 10
	};
}
function oe(e) {
	let t = e.winner === "attacker" ? "hit" : e.swapped ? "struckBack" : "miss";
	return {
		criticalCandidate: t === "hit" && e.face === 1,
		damage: t === "miss" ? 0 : Math.max(e.damage, 0),
		face: e.face,
		fumble: e.face >= 10,
		key: e.pool === void 0 ? `${e.face}:${t}` : `${e.pool}:${e.face}:${t}`,
		outcome: t,
		...e.pool === void 0 ? {} : { pool: e.pool },
		sl: e.sl
	};
}
function w(e) {
	let t = e.filter((e) => e.outcome === "hit"), n = e.filter((e) => e.outcome === "struckBack");
	return {
		criticals: t.filter((e) => e.criticalCandidate).length,
		fumbles: e.filter((e) => e.fumble).length,
		hits: t.length,
		struckBack: n.length,
		struckBackDamage: n.reduce((e, t) => e + t.damage, 0),
		totalDamage: t.reduce((e, t) => e + t.damage, 0)
	};
}
// src/module/functions/unit/derive/state.ts
function se(e, t, n = [], r = {}) {
	let i = e.wounds * e.startingIndividuals, a = Math.min(Math.max(t, 0), i), o = Math.ceil(a / e.wounds), s = o === 0 ? [] : [...n], c = o + s.length, l = v[e.size], u = Math.ceil(c / l), d = Math.max(u - 1, 0), f = Math.floor(c / l), p = Math.max(f - 1, 0), m = !!r.attackedFromFlank, h = !!r.attackedFromRear, g = m || h, _ = te(e.size, c), y = ne({
		individuals: o,
		rankWidth: l,
		reservedSlots: s.map((e) => e.slot)
	}), b = ie({
		frontage: y[0] ?? 0,
		secondRankModels: y[1] ?? 0,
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
		attacks: b,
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
		rankModels: y,
		rankIncrement: l,
		ranks: u,
		size: _,
		source: e,
		turningCost: Math.min(x[_], e.movement)
	};
}
// src/module/functions/unit/is-unit-size.ts
var ce = [
	"tiny",
	"ltl",
	"sml",
	"avg",
	"lrg",
	"enor",
	"mnst"
];
function le(e) {
	return typeof e == "string" && ce.includes(e);
}
// src/module/functions/unit/parse-unit-count.ts
function ue(e) {
	let t = typeof e == "number" ? e : Number(String(e).trim());
	if (!(!Number.isInteger(t) || t < 1)) return t;
}
// src/module/functions/unit/is-unit-color.ts
var de = /^#[0-9a-f]{6}$/i;
function fe(e) {
	return typeof e == "string" && de.test(e);
}
// src/module/functions/unit/derive/attack-direction.ts
function pe(e) {
	let t = e.rotationDegrees * Math.PI / 180, n = e.attackerCenter.x - e.unitCenter.x, r = e.attackerCenter.y - e.unitCenter.y, i = n * Math.cos(t) + r * Math.sin(t), a = -n * Math.sin(t) + r * Math.cos(t), o = Math.max(e.formationWidth / 2, 2 ** -52), s = Math.max(e.formationDepth / 2, 2 ** -52);
	return Math.abs(i) / o > Math.abs(a) / s ? "flank" : a <= 0 ? "front" : "rear";
}
function me(e) {
	return e === "rear" ? 3 : e === "flank" ? 2 : 1;
}
// src/module/wfrp/unit/engagement.ts
var he = `flags.${e}.unitEngagement`;
function ge() {
	return typeof game > "u" || !game ? null : game.combat ?? null;
}
function _e(t) {
	let n = t.flags?.[e], r = typeof n == "object" && n ? n.unitEngagement : void 0, i = ge();
	return !r || r.combatId !== (i?.id ?? null) || r.round !== (i?.round ?? 0) ? {
		flank: !1,
		rear: !1
	} : {
		flank: !!r.flank,
		rear: !!r.rear
	};
}
async function ve(e, t, n = !0) {
	if (t === "front") return;
	let r = ge(), i = _e(e), a = {
		combatId: r?.id ?? null,
		flank: t === "flank" ? n : i.flank,
		rear: t === "rear" ? n : i.rear,
		round: r?.round ?? 0
	};
	await e.update({ [he]: a });
}
function ye(e, t, n) {
	let r = t.parent?.grid.size ?? 100, i = t._source ?? t, a = n._source ?? n, o = v[e.source.size], s = C(e.source.size) * r;
	return pe({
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
function be(e) {
	let t = e;
	if (!t) return;
	if (t.isToken && t.token) return t.token;
	let n = t.getActiveTokens?.()[0];
	return n ? n.document : void 0;
}
function xe(e) {
	return Array.from(e.items).some((e) => e.type === "talent" && e.name.localeCompare("Drilled", void 0, { sensitivity: "base" }) === 0);
}
var Se = /* @__PURE__ */ new Set();
async function Ce(e, t, n) {
	let r = t?.actor, i = r ? n(r) : void 0;
	if (!r || !i || !r.isOwner) return;
	let a = be(r), o = be(e?.actor);
	if (!a || !o) return;
	let s = ye(i, a, o), c = `${r.uuid ?? r.id}:${s}`;
	if (!(s === "front" || i.attackedFrom[s] || Se.has(c))) {
		Se.add(c);
		try {
			await ve(r, s);
		} finally {
			Se.delete(c);
		}
	}
}
// src/module/wfrp/unit/document-state.ts
var we = `flags.${e}.unit`, Te = `flags.${e}.unitAttachments`, Ee = `${e}.managedUnitUpdate`, De = `${e}.unitUpdate`, Oe = 1, ke = 0;
function Ae(t) {
	let n = t.flags[e];
	if (!Ne(n)) return;
	let r = n.unit;
	if (!Ne(r) || r.schemaVersion !== 1) return;
	let i = r.source;
	if (!Ne(i) || !le(i.size)) return;
	let a = Number(i.attacks), o = i.individualTokenRotation === void 0 ? ke : Number(i.individualTokenRotation), s = i.individualTokenScale === void 0 ? Oe : Number(i.individualTokenScale), c = i.lockRotation, l = Number(i.movement), u = Number(i.wounds), d = i.tokenImage, f = Fe(i.tokenGeometry), p = Pe(i);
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
function je(t) {
	let n = t.flags[e];
	return t.type === "trait" && Ne(n) && Ne(n.unit);
}
function Me(e) {
	return Array.from(e.items).find(je);
}
function T(e) {
	let t = Me(e);
	if (!t || t.system.enabled === !1) return;
	let n = Ae(t), r = ue(t.system.specification.value);
	if (!n || !r) return;
	let i = {
		...n.source,
		army: n.source.army ?? "",
		baseFillColor: n.source.baseFillColor ?? "#3a2a1e",
		baseOutlineColor: n.source.baseOutlineColor ?? "#d9a44f",
		imageOffsetX: n.source.imageOffsetX ?? 0,
		imageOffsetY: n.source.imageOffsetY ?? 0,
		startingIndividuals: r
	}, a = _e(e);
	return se(i, e.system.status.wounds.value, E(e), {
		attackedFromFlank: a.flank,
		attackedFromRear: a.rear,
		hasDrilled: xe(e)
	});
}
function E(t) {
	let n = t.flags?.[e];
	return Ne(n) ? u(n.unitAttachments) : [];
}
function Ne(e) {
	return typeof e == "object" && !!e;
}
function Pe(e) {
	let t = {};
	fe(e.baseFillColor) && (t.baseFillColor = e.baseFillColor), fe(e.baseOutlineColor) && (t.baseOutlineColor = e.baseOutlineColor);
	for (let n of ["imageOffsetX", "imageOffsetY"]) {
		let r = e[n];
		typeof r == "number" && r >= -2 && r <= 2 && (t[n] = r);
	}
	return typeof e.army == "string" && e.army.trim() && (t.army = e.army.trim()), typeof e.previousAutoCalcSize == "boolean" && (t.previousAutoCalcSize = e.previousAutoCalcSize), t;
}
function Fe(e) {
	if (!Ne(e)) return;
	let t = Number(e.height), n = Number(e.scaleX), r = Number(e.scaleY), i = Number(e.width);
	if (!(!Number.isFinite(t) || t <= 0 || !Number.isFinite(n) || !Number.isFinite(r) || !Number.isFinite(i) || i <= 0)) return {
		height: t,
		scaleX: n,
		scaleY: r,
		width: i
	};
}
// src/module/functions/unit/derive/formation-drawing.ts
function Ie(e) {
	let t = Math.max(Math.floor(e.individuals), 0), n = Math.max(Math.floor(e.rankWidth), 1), r = e.baseSide, i = t > 0 ? e.reservedSlots ?? [] : [], a = t + i.length, o = s(i, a), c = new Set(o), l = Math.min(a, n), u = Math.ceil(a / n), d = Le(a, n, r), f = d.filter((e, t) => !c.has(t)), p = Re(e), m = e.imageRotationDegrees * Math.PI / 180, h = (Math.abs(p.width * Math.cos(m)) + Math.abs(p.height * Math.sin(m))) / 2, g = (Math.abs(p.width * Math.sin(m)) + Math.abs(p.height * Math.cos(m))) / 2, _ = f.map((t) => ({
		x: t.x + e.imageOffsetX * r,
		y: t.y + e.imageOffsetY * r
	})), v = e.tokenSide / 2;
	for (let e of d) v = Math.max(v, Math.abs(e.x) + r / 2, Math.abs(e.y) + r / 2);
	for (let e of _) v = Math.max(v, Math.abs(e.x) + h, Math.abs(e.y) + g);
	let y = v * 2, b = Math.max(Math.ceil(Math.min(y * e.pixelsPerSquare, e.maxCanvasPixels)), 1), x = b / y, S = (e) => (e + v) * x, ee = l * r, C = u * r;
	return {
		bases: d.map((e) => ({
			height: r * x,
			width: r * x,
			x: S(e.x - r / 2),
			y: S(e.y - r / 2)
		})),
		canvasSize: b,
		formation: {
			height: C * x,
			width: ee * x,
			x: S(-ee / 2),
			y: S(-C / 2)
		},
		images: _.map((e) => ({
			centerX: S(e.x),
			centerY: S(e.y),
			height: p.height * x,
			rotation: m,
			width: p.width * x
		})),
		pixelsPerSquare: x,
		reservedSlotCenters: o.map((e) => d[e]),
		textureScale: y / e.tokenSide
	};
}
function Le(e, t, n) {
	let r = Math.max(Math.floor(e), 0), i = Math.ceil(r / t);
	return Array.from({ length: r }, (e, a) => {
		let o = Math.floor(a / t);
		return {
			x: (a % t - ((o === i - 1 ? r - o * t : t) - 1) / 2) * n,
			y: (o - (i - 1) / 2) * n
		};
	});
}
function Re(e) {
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
var ze = `${e}.unitFollow`;
function Be(e) {
	return e._source ?? e;
}
var Ve = /* @__PURE__ */ new WeakMap();
function He(e) {
	let t = (Ve.get(e) ?? Promise.resolve()).then(() => Ue(e), () => Ue(e));
	return Ve.set(e, t), t;
}
async function Ue(e) {
	let t = e.parent, n = e.actor ? T(e.actor) : void 0;
	if (!t || !n || n.destroyed || n.attachments.length === 0) return;
	let r = t.grid.size, i = Be(e), a = v[n.source.size], o = n.formationModels, c = s(n.attachments.map((e) => e.slot), o), u = Le(o, a, C(n.source.size)), d = {
		x: i.x + i.width * r / 2,
		y: i.y + i.height * r / 2
	};
	await Promise.all(n.attachments.map(async (e, n) => {
		let a = t.tokens.get(e.tokenId), o = u[c[n]];
		if (!a || !o) return;
		let s = Be(a), f = l({
			gridSize: r,
			rotationDegrees: i.rotation,
			slotOffset: o,
			tokenHeight: s.height,
			tokenWidth: s.width,
			unitCenter: d
		}), p = {};
		Math.abs(s.x - f.x) > .5 && (p.x = f.x), Math.abs(s.y - f.y) > .5 && (p.y = f.y), s.rotation !== i.rotation && (p.rotation = i.rotation), Object.keys(p).length > 0 && await a.update(p, { [ze]: !0 });
	}));
}
// src/module/wfrp/unit/attachments/actions.ts
var We = "attachedUnit", Ge = "system.settings.autoCalc.size";
async function Ke(t, n) {
	let r = t.actor, i = n.actor, a = r ? T(r) : void 0;
	if (!r || !a || a.destroyed) throw Error("Target a Unit token that still has models.");
	if (!i || n.id === t.id || Me(i)) throw Error("Only a character that is not itself a Unit can be attached.");
	if (n.parent !== t.parent) throw Error("The character and the Unit must be on the same scene.");
	if (et(n)) throw Error(`${n.name} is already attached to a Unit.`);
	let o = E(r), s = v[a.source.size], l = {
		original: {
			height: n.height,
			scaleX: n.texture.scaleX,
			scaleY: n.texture.scaleY,
			width: n.width
		},
		role: "none",
		slot: c(o.map((e) => e.slot), s),
		tokenId: n.id
	};
	i.system.settings?.autoCalc?.size === !0 && (l.previousAutoCalcSize = !0, await i.update({ [Ge]: !1 })), await n.update({
		height: n.height / 2,
		width: n.width / 2
	}), await n.update({ [`flags.${e}.${We}`]: t.uuid }), await r.update({ [Te]: [...o, l] }), await He(t);
}
async function qe(e) {
	let t = tt(e)?.actor, n = t ? E(t).find((t) => t.tokenId === e.id) : void 0;
	await it(e, n), t && n && await at(t, [e.id]);
}
async function Je(e, t) {
	let n = E(e).find((e) => e.tokenId === t), r = rt(e, t);
	r && await it(r, n), await at(e, [t]);
}
async function Ye(e, t = {}) {
	let n = E(e);
	if (n.length !== 0) {
		for (let r of n) {
			let n = t.scene?.tokens.get(r.tokenId) ?? rt(e, r.tokenId);
			n && await it(n, r);
		}
		t.updateActor !== !1 && await e.update({ [Te]: [] });
	}
}
async function Xe(e, t) {
	let n = E(e), i = /* @__PURE__ */ new Map(), a = n.map((e) => {
		let n = t.find((t) => t.tokenId === e.tokenId);
		if (!n) return e;
		if (n.role !== "none") {
			if (!n.canTakeRole) throw Error(`${n.name} needs at least one advance in Language (Battle) to be the ${r[n.role]}.`);
			let e = i.get(n.role);
			if (e) throw Error(`${e} and ${n.name} cannot both be the ${r[n.role]}.`);
			i.set(n.role, n.name);
		}
		return {
			...e,
			role: n.role,
			slot: Math.max(Math.floor(n.slot), 0)
		};
	});
	return await e.update({ [Te]: a }), Ze(e);
}
function Ze(e) {
	return E(e).map((t) => {
		let n = rt(e, t.tokenId);
		return {
			canTakeRole: n?.actor ? $e(n.actor) : !1,
			name: n?.name ?? "Missing token",
			role: t.role,
			slot: t.slot,
			tokenId: t.tokenId
		};
	});
}
function Qe(e) {
	return E(e).flatMap((t) => {
		let n = rt(e, t.tokenId);
		return n ? [{
			attachment: t,
			token: n
		}] : [];
	});
}
function $e(e) {
	return a((e.itemTypes?.skill ?? []).map((e) => ({
		advances: Number(e.system.advances?.value ?? 0),
		name: e.name
	})));
}
function et(t) {
	let n = t.flags[e];
	if (typeof n != "object" || !n) return;
	let r = n[We];
	return typeof r == "string" ? r : void 0;
}
function tt(e) {
	let t = et(e);
	if (t) return foundry.utils.fromUuidSync(t) ?? void 0;
}
function nt(e) {
	return e.isToken && e.token ? [e.token] : e.getActiveTokens().map((e) => e.document).filter((e) => e.actorLink);
}
function rt(e, t) {
	for (let n of nt(e)) {
		let e = n.parent?.tokens.get(t);
		if (e) return e;
	}
}
async function it(t, n) {
	n && (await t.update({
		"texture.scaleX": n.original.scaleX,
		"texture.scaleY": n.original.scaleY
	}), await t.update({
		height: n.original.height,
		width: n.original.width
	}), n.previousAutoCalcSize !== void 0 && t.actor && await t.actor.update({ [Ge]: n.previousAutoCalcSize })), await t.update({ [`flags.${e}.-=${We}`]: null });
}
async function at(e, t) {
	let n = E(e).filter((e) => !t.includes(e.tokenId));
	await e.update({ [Te]: n });
}
// src/module/functions/unit/initiative.ts
function ot(e, t, n) {
	let r = { ...t }, i = e.filter((t, n) => !(t in r) && e.indexOf(t) === n), a = i.length > 0 ? [i] : [], o = new Map(i.map((e) => [e, "0."]));
	for (let e = 0; a.length > 0 && e < st; e++) {
		let e = [];
		for (let t of a) {
			let i = /* @__PURE__ */ new Map();
			for (let e of t) {
				let t = `${o.get(e)}${ct(n())}`;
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
var st = 12;
function ct(e) {
	if (!Number.isFinite(e)) return 0;
	let t = Math.floor(e) % 10;
	return t < 0 ? t + 10 : t;
}
var lt = {
	flee: "Flee",
	hold: "Hold",
	standAndShoot: "Stand and Shoot"
};
// src/module/functions/unit/stand-and-shoot.ts
function ut(e, t) {
	let n = Object.entries(e);
	if (t > Math.max(...n.map(([, e]) => e.range[1]), 0)) return "long" in e ? "long" : void 0;
	if (t <= (e.short?.range[1] ?? 0)) return;
	let r = n.find(([, e]) => t >= e.range[0] && t <= e.range[1])?.[0];
	return r === "long" || r === "extreme" ? r : void 0;
}
function dt(e, t) {
	return e ? typeof e.modifier == "number" ? e.modifier : typeof e.modifier == "string" && e.modifier in t ? (t[e.modifier] ?? 0) - (t.challenging ?? 0) : -10 : 0;
}
function ft(e) {
	return !e.isUnit && e.size !== "enor" && e.size !== "mnst";
}
// src/module/functions/unit/attack-sources.ts
var pt = "mainHand", mt = "unarmed", ht = [
	"bite",
	"horns",
	"tail",
	"tentacles"
], gt = [
	"contact",
	"frontRanks",
	"supporting"
];
function _t(e, t) {
	return [
		{
			advantageCost: !1,
			id: "contact",
			label: "Attacks",
			models: "contact",
			perModel: Math.max(Math.floor(e), 1),
			use: pt
		},
		{
			advantageCost: !1,
			id: "supporting",
			label: "Supporting attacks",
			models: "supporting",
			perModel: 1,
			use: pt
		},
		...t ? [vt(t.use)] : []
	];
}
function vt(e) {
	return {
		advantageCost: !1,
		id: "volley",
		label: "Volley",
		models: "frontRanks",
		perModel: 1,
		use: e
	};
}
function yt(e) {
	if (!Array.isArray(e) || e.length === 0) return;
	let t = [];
	for (let n of e) {
		let e = bt(n);
		if (!e) return;
		t.push(e);
	}
	return t;
}
function bt(e) {
	if (!e || typeof e != "object") return;
	let t = e, n = Number(t.perModel), r = t.models;
	if (!(typeof t.id != "string" || typeof t.label != "string" || typeof t.use != "string" || !t.use || !gt.includes(r) || !Number.isInteger(n) || n < 1)) return {
		advantageCost: t.advantageCost === !0,
		id: t.id,
		label: t.label.trim() || "Attacks",
		models: r,
		perModel: n,
		use: t.use
	};
}
function xt(e, t) {
	return {
		contact: t.contactModels,
		frontRanks: t.frontRanksModels,
		supporting: t.supportingModels
	}[e.models] * e.perModel;
}
function St(e) {
	if (e.models === "frontRanks") return [`The front two ranks shoot: ${e.frontRanksModels} × ${e.perModel} = ${e.frontRanksModels * e.perModel} shots.`];
	let t = Math.max(Math.ceil(e.targetFaceBases - 1e-9), 1), n = t + 2 > e.frontRankModels, r = [`Frontage: the target's face is ${Ct(e.targetFaceBases)}, ${t} straight on, +2 at the corners = ${t + 2}${n ? `, capped by the front rank at ${e.frontRankModels}` : ""}.`];
	return e.models === "contact" ? r.push(`${e.contactModels} in contact × ${e.perModel} = ${e.contactModels * e.perModel} attacks.`) : e.supportingCancelled ? r.push("none, because the Unit was attacked in the flank or rear this round.") : r.push(`${e.supportingModels} supporting in the second rank (up to the frontage) × ${e.perModel} = ${e.supportingModels * e.perModel} attacks.`), r;
}
function Ct(e) {
	let t = Math.round(e * 100) / 100;
	return `${t} packed base${t === 1 ? "" : "s"}`;
}
function wt(e) {
	let t = (t) => e.talents.some((e) => e.localeCompare(t, void 0, { sensitivity: "base" }) === 0), n = new Set(e.existing.map((e) => e.use)), r = [], i = (e, t, n) => r.push({
		reason: t,
		source: {
			advantageCost: n,
			label: e,
			models: "contact",
			perModel: 1,
			use: pt
		}
	});
	t("Frenzy") && !e.existing.some((e) => e.label === "Frenzy") && i("Frenzy", "Frenzy: an extra attack with the main-hand weapon.", !1), t("Furious Assault") && !e.existing.some((e) => e.label === "Furious Assault") && i("Furious Assault", "Furious Assault: an extra attack with the main-hand weapon for 1 Advantage.", !0), t("Dual Wielder") && e.offhandWeapon && !n.has(`weapon:${e.offhandWeapon.id}`) && r.push({
		reason: `Dual Wielder: an attack with the off-hand ${e.offhandWeapon.name}.`,
		source: {
			advantageCost: !1,
			label: e.offhandWeapon.name,
			models: "contact",
			perModel: 1,
			use: `weapon:${e.offhandWeapon.id}`
		}
	}), e.missile && !n.has(e.missile.use) && r.push({
		reason: `Volley: the front two ranks shoot with ${e.missile.name}.`,
		source: {
			advantageCost: !1,
			label: "Volley",
			models: "frontRanks",
			perModel: 1,
			use: e.missile.use
		}
	});
	for (let t of e.traits) {
		let e = t.name.toLowerCase().split(" (")[0] ?? "";
		ht.includes(e) && !n.has(`trait:${t.id}`) && r.push({
			reason: `${t.name}: an extra attack for 1 Advantage.`,
			source: {
				advantageCost: !0,
				label: t.name,
				models: "contact",
				perModel: 1,
				use: `trait:${t.id}`
			}
		});
	}
	return r;
}
function Tt(e) {
	let t = e.filter((e) => e.type === "weapon" && e.equipped && !e.offhand), n = t.find((e) => !e.ranged && !e.shield) ?? t.find((e) => !e.ranged) ?? t[0];
	if (n) return `weapon:${n.id}`;
	let r = e.find((e) => e.type === "trait" && e.attackTrait && !e.ranged);
	return r ? `trait:${r.id}` : mt;
}
// src/module/wfrp/unit/attack/setup-test.ts
async function Et({ actor: e, attackerToken: t, extraContext: n, modifier: r, option: i, target: a, type: o }) {
	let s = () => kt({
		actor: e,
		modifier: r,
		option: i,
		type: o,
		...t ? { attackerToken: t } : {},
		...n ? { extraContext: n } : {},
		...a ? { target: a } : {}
	}, !1);
	return t ? Nt(e, t, s) : s();
}
async function Dt(e, { context: t, roll: n, skipPostTest: r } = {}) {
	let i = game?.wfrp4e?.rolls?.TestWFRP;
	if (!i) throw Error("The WFRP4e Test recreation API is unavailable.");
	let a = foundry.utils.deepClone(e.data);
	n !== void 0 && (a.preData = {
		...a.preData,
		roll: n
	}), t && (a.context = {
		...a.context,
		...t
	});
	let o = i.recreate(a);
	return r && (o.postTest = async () => void 0), await At(o), o;
}
async function Ot(e) {
	return jt(e.actor, e.attackerTest, async () => {
		let t = await kt(e, !e.showDialog);
		return await At(t), t;
	});
}
async function kt({ actor: e, attackerToken: t, extraContext: n, modifier: r, option: i, target: a, type: o }, s) {
	let c = {
		...n,
		defending: o === "defense",
		fields: { modifier: r },
		skipDialog: s,
		skipTargets: o === "defense" || !a
	};
	o === "attack" && t && (c.speaker = e.speakerData(t)), o === "attack" && a && (c.targets = [a]);
	let l;
	if (i.kind === "characteristic" && i.key ? l = await e.setupCharacteristic(i.key, c) : i.kind === "skill" && i.item ? l = await e.setupSkill(i.item, c) : i.kind === "trait" && i.item ? l = await e.setupTrait(i.item, c) : i.kind === "weapon" && i.item && (l = await e.setupWeapon(i.item, c)), !l) throw Error(`${e.name} could not prepare ${i.label}.`);
	return l;
}
async function At(e) {
	e.renderRollCard = async () => void 0, e.handleOpposed = async () => void 0, await e.roll();
}
async function jt(e, t, n) {
	let r = e, i = Object.getOwnPropertyDescriptor(r, "attacker"), a = Object.getOwnPropertyDescriptor(r, "isOpposing");
	Object.defineProperties(r, {
		attacker: {
			configurable: !0,
			value: Mt(t)
		},
		isOpposing: {
			configurable: !0,
			value: !0
		}
	});
	try {
		return await n();
	} finally {
		Pt(r, "attacker", i), Pt(r, "isOpposing", a);
	}
}
function Mt(e) {
	let t = e.context.chatOptions, n = t && typeof t == "object" && "speaker" in t ? t.speaker : e.context.speaker;
	return {
		img: e.actor.img,
		messageId: "",
		speaker: n,
		test: e
	};
}
async function Nt(e, t, n) {
	if (e.getActiveTokens()[0] === t) return n();
	let r = e, i = Object.getOwnPropertyDescriptor(r, "getActiveTokens");
	Object.defineProperty(r, "getActiveTokens", {
		configurable: !0,
		value: () => [t]
	});
	try {
		return await n();
	} finally {
		Pt(r, "getActiveTokens", i);
	}
}
function Pt(e, t, n) {
	n ? Object.defineProperty(e, t, n) : delete e[t];
}
// src/module/wfrp/unit/attack/sources.ts
var Ft = "attackSources";
function It(e) {
	let t = Me(e);
	return (t ? yt(t.flags["fvtt-wfrp-drowsy-content"]?.[Ft]) : void 0) ?? _t(T(e)?.source.attacks ?? 1, Lt(e));
}
function Lt(e) {
	let t = Wt(e), n = t.find((e) => e.type === "weapon" && e.equipped && e.ranged);
	if (n) return {
		name: n.name,
		use: `weapon:${n.id}`
	};
	let r = t.find((e) => e.type === "trait" && e.attackTrait && e.ranged);
	return r ? {
		name: r.name,
		use: `trait:${r.id}`
	} : void 0;
}
function Rt(e, t) {
	try {
		let n = Ht(e, t).item.system;
		return n?.isRanged === !0 || n?.attackType === "ranged";
	} catch {
		return !1;
	}
}
async function zt(t, n) {
	let r = Me(t);
	if (!r) throw Error(`${t.name} does not have a Unit trait.`);
	let i = yt(n);
	if (!i) throw Error("Every attack needs a weapon, which models make it, and at least 1 attack per model.");
	return await r.update({ [`flags.${e}.${Ft}`]: i }), It(t);
}
function Bt(e) {
	let t = Wt(e);
	return [
		{
			label: `Main hand (${Ht(e, pt).label})`,
			value: pt
		},
		{
			label: "Unarmed",
			value: mt
		},
		...t.filter((e) => e.type === "weapon").map((e) => ({
			label: `Weapon: ${e.name}`,
			value: `weapon:${e.id}`
		})),
		...t.filter((e) => e.type === "trait" && e.attackTrait).map((e) => ({
			label: `Trait: ${e.name}`,
			value: `trait:${e.id}`
		}))
	];
}
function Vt(e, t) {
	let n = Wt(e), r = n.find((e) => e.type === "weapon" && e.equipped && e.offhand);
	return wt({
		existing: t,
		missile: Lt(e),
		offhandWeapon: r ? {
			id: r.id,
			name: r.name
		} : void 0,
		talents: n.filter((e) => e.type === "talent" || e.type === "trait" && !e.disabled).map((e) => e.name.split(" (")[0] ?? e.name),
		traits: n.filter((e) => e.type === "trait" && e.attackTrait)
	});
}
function Ht(e, t) {
	let n = t === "mainHand" ? Tt(Wt(e)) : t;
	if (n === "unarmed") {
		let e = game.wfrp4e?.config?.systemItems?.unarmed;
		if (!e) throw Error("WFRP's Unarmed attack is unavailable.");
		return {
			id: mt,
			item: e,
			kind: "weapon",
			label: "Unarmed"
		};
	}
	let [r, i] = n.split(":"), a = i ? Ut(e, i) : void 0;
	if (!a || r !== "weapon" && r !== "trait") throw Error(`${e.name} no longer has the item one of its attacks uses.`);
	return {
		id: n,
		item: a,
		kind: r,
		label: a.name
	};
}
function Ut(e, t) {
	return e.items.get?.(t) ?? Array.from(e.items).find((e) => e.id === t);
}
function Wt(e) {
	return Array.from(e.items).map((e) => {
		let t = e.system;
		return {
			attackTrait: e.type === "trait" && !t.disabled && !!(t.isAttack || t.rollable?.value),
			disabled: !!t.disabled,
			equipped: !!(t.isEquipped ?? t.equipped?.value),
			id: e.id,
			name: e.name,
			offhand: !!t.offhand?.value,
			ranged: t.isRanged === !0 || t.attackType === "ranged",
			shield: !!e.properties?.qualities?.shield,
			type: e.type
		};
	});
}
// src/module/wfrp/unit/attack/options.ts
var Gt = {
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
}, Kt = {
	skill: "Skills",
	trait: "Combat Traits",
	weapon: "Weapons"
};
function qt(e, t = "attack") {
	let n = Array.from(e.items).filter(Zt).map((e) => ({
		group: Kt[e.type] ?? "Other",
		id: `${e.type}:${e.id}`,
		kind: e.type,
		label: e.name
	})).sort(Qt), r = Object.entries(Yt()).map(([e, t]) => ({
		group: "Characteristics",
		id: `characteristic:${e}`,
		kind: "characteristic",
		label: t
	}));
	if (t === "attack") return [...n, ...r];
	let i = Xt(), a = n.find((e) => e.kind === "skill" && e.label === i);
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
function Jt(e, t) {
	if (t === "unopposed") return {
		id: t,
		kind: "unopposed",
		label: "Unopposed"
	};
	let [n, r] = t.split(":");
	if (n === "characteristic" && r && r in Yt()) return {
		id: t,
		key: r,
		kind: n,
		label: Yt()[r] ?? r
	};
	if (!r || ![
		"skill",
		"trait",
		"weapon"
	].includes(n ?? "")) throw Error(`Unsupported Test option: ${t}.`);
	let i = Array.from(e.items).find((e) => e.id === r && e.type === n);
	if (!i || !Zt(i)) throw Error(`${e.name} no longer has the selected Test option.`);
	return {
		id: t,
		item: i,
		kind: n,
		label: i.name
	};
}
function Yt() {
	return game?.wfrp4e?.config.characteristics ?? Gt;
}
function Xt() {
	return game?.i18n?.localize("NAME.Dodge") ?? "Dodge";
}
function Zt(e) {
	return e.type === "skill" || e.type === "weapon" || e.type === "trait" && !e.system.disabled && !!(e.system.rollable?.value || e.system.isAttack);
}
function Qt(e, t) {
	let n = [
		"Weapons",
		"Combat Traits",
		"Skills"
	];
	return n.indexOf(e.group) - n.indexOf(t.group) || e.label.localeCompare(t.label);
}
// src/module/wfrp/unit/attack-pool/card/render.ts
function $t(e, t = []) {
	let n = e.pools.every((e) => e.ranged) ? "looses a volley at" : "attacks";
	return `<div class="fvtt-wfrp-drowsy-content-attack-pool">
  ${`<p><strong>${rn(e.attackerName)}</strong> ${n} ${rn(e.defenderName)}.</p>`}
  ${e.result ? tn(e) : en(e, t)}
</div>`;
}
function en(e, t) {
	let n = e.pools.map((e) => `<p>${rn(e.label)}: ${e.faces.length} dice.</p>
  <ul class="pool-dice">${e.faces.map((e) => `<li>${e * 10}</li>`).join("")}</ul>`).join(""), r = t.map((e) => `<button type="button" data-pool-defend="${rn(e.id)}">${rn(e.label)}</button>`).join("");
	return `${n}
  <p>${rn(e.defenderName)} chooses how to defend against all of them:</p>
  <div class="pool-defences">${r}</div>`;
}
function tn(e) {
	let t = e.result, n = w(t.exchanges), r = e.pools.map((e, n) => {
		let r = t.exchanges.filter((e) => (e.pool ?? 0) === n).map((e) => {
			let t = `SL ${nn(e.sl)}${e.outcome === "hit" ? `, ${e.damage} damage` : e.outcome === "struckBack" ? `, struck back for ${e.damage}` : ""}`;
			return `<li class="${e.outcome === "hit" ? "hit" : e.outcome === "struckBack" ? "struck-back" : "miss"}" title="${t}">${e.face * 10}</li>`;
		}).join("");
		return `<p>${rn(e.label)} (target ${t.targets[n] ?? "?"}):</p>
  <ul class="pool-dice">${r}</ul>`;
	}).join(""), i = t.defenderSL === void 0 ? "unopposed" : `${rn(t.defenseLabel)}, ${nn(t.defenderSL)} SL`, a = e.reports ?? [];
	return `<p>Defence: ${i}.</p>
  ${r}
  <p>${n.hits} of ${t.exchanges.length} hit for ${n.totalDamage} damage before Toughness and armour, at the ${rn(t.hitLocation)}.</p>
  ${t.incomplete > 0 ? `<p>WFRP could not finish ${t.incomplete} exchange${t.incomplete === 1 ? "" : "s"} after deciding the winner; anything that would have followed, such as a blow struck back, is left out.</p>` : ""}
  ${n.criticals > 0 ? `<p>${n.criticals} possible critical${n.criticals === 1 ? "" : "s"} (a 1 that hit).</p>` : ""}
  ${n.fumbles > 0 ? `<p>${n.fumbles} fumble${n.fumbles === 1 ? "" : "s"} (a 10).</p>` : ""}
  ${n.struckBack > 0 ? `<p>${rn(e.defenderName)} struck back ${n.struckBack} time${n.struckBack === 1 ? "" : "s"} for ${n.struckBackDamage} damage before Toughness and armour.</p>` : ""}
  ${n.hits > 0 ? `<button type="button" data-pool-action="apply" ${e.applied ? "disabled" : ""}>${e.applied ? "Damage applied" : "Apply damage"}</button>` : ""}
  ${n.struckBack > 0 ? `<button type="button" data-pool-action="struck-back" ${e.struckBackApplied ? "disabled" : ""}>${e.struckBackApplied ? "Struck-back damage applied" : `Apply struck-back damage to ${rn(e.attackerName)}`}</button>` : ""}
  ${n.criticals > 0 ? "<button type=\"button\" data-pool-action=\"critical\">Confirm criticals</button>" : ""}
  ${a.length > 0 ? `<details><summary>Damage applied</summary>${a.map((e) => `<p>${e}</p>`).join("")}</details>` : ""}`;
}
function nn(e) {
	return e > 0 ? `+${e}` : String(e);
}
function rn(e) {
	return foundry.utils.escapeHTML(e);
}
// src/module/wfrp/unit/attack-pool/card/state.ts
var an = "attackPool";
function on(t) {
	let n = t.flags[e];
	return typeof n == "object" && n ? n[an] : void 0;
}
// src/module/wfrp/unit/attack/damage.ts
async function sn({ damageType: e, messageId: t, opposedTestData: n, recreateOpposedTest: r }) {
	let i = r(n), a = i.defenderTest.actor;
	if (!a.isOwner) throw Error("You do not have permission to apply damage to the defender.");
	return i.attackerTest.context.messageId = t, await a.applyDamage(null, {
		damageType: e,
		opposedTest: i
	}) ?? "<b>Damage applied.</b>";
}
// src/module/wfrp/war-machines/apply-hits.ts
async function cn(e, t, n) {
	let r = [];
	for (let i of t) {
		let t = e.system.status.wounds.value, a = await e.applyBasicDamage(Math.max(i, 0), {
			loc: n,
			suppressMsg: !0
		});
		r.push(typeof a == "string" ? a : `${i} Damage`), await ln(e, t);
	}
	return r;
}
function ln(e, t) {
	return new Promise((n) => {
		let r = Date.now(), i = () => {
			e.system.status.wounds.value !== t || Date.now() - r > 1500 ? n() : setTimeout(i, 50);
		};
		i();
	});
}
// src/module/wfrp/unit/attack-pool/card/io.ts
var un = () => foundry.documents.ChatMessage;
async function dn(t, n) {
	await t.update({
		content: $t(n),
		[`flags.${e}.${an}`]: n
	});
}
function fn() {
	return !!game.user?.isGM;
}
function pn(e) {
	return foundry.utils.fromUuidSync(e) ?? void 0;
}
function mn(e) {
	return foundry.utils.escapeHTML(e);
}
// src/module/wfrp/unit/attack-pool/card/actions.ts
async function hn(e, t, n) {
	let r = t.result;
	if (!r) throw Error("The defender has not answered yet.");
	if (n === "hit" ? t.applied : t.struckBackApplied) throw Error("This damage has already been applied.");
	if (!fn() && !e.isAuthor) throw Error("Only the GM or the player who rolled the attack pool can apply its damage.");
	let i = CONFIG.ChatMessage.dataModels.opposed, a = game.wfrp4e?.config?.DAMAGE_TYPE?.NORMAL;
	if (!i || a === void 0) throw Error("The WFRP4e opposed damage API is unavailable.");
	let o = (e) => new i({ opposedTestData: foundry.utils.deepClone(e) }).opposedTest, s = [];
	for (let t of r.exchanges.filter((e) => e.outcome === n)) {
		let n = r.opposedTests[t.key];
		if (!n) throw Error("This attack pool's exchanges are unavailable.");
		let i = o(n).defenderTest.actor, c = i?.system.status.wounds.value;
		s.push(await sn({
			damageType: a,
			messageId: e.id,
			opposedTestData: n,
			recreateOpposedTest: o
		})), i && c !== void 0 && await ln(i, c);
	}
	let c = [...t.reports ?? [], ...s];
	await dn(e, n === "hit" ? {
		...t,
		applied: !0,
		reports: c
	} : {
		...t,
		reports: c,
		struckBackApplied: !0
	});
}
async function gn(e) {
	let t = pn(e.attackerUuid);
	if (!t || !e.result) throw Error(`${e.attackerName} no longer exists.`);
	let n = 0, r = 0;
	for (let [i, a] of e.pools.entries()) {
		let o = w(e.result.exchanges.filter((e) => (e.pool ?? 0) === i)).criticals, s = Ht(t, a.use);
		for (let e = 0; e < o; e++) {
			n++;
			let e = {
				appendTitle: " - Confirm Critical",
				fields: { hitLocation: "none" },
				skipTargets: !0
			}, i = s.kind === "weapon" && s.item ? await _n(t, s.item, e) : s.kind === "trait" && s.item ? await t.setupTrait(s.item, e) : void 0;
			if (!i) return;
			await i.roll(), i.result.outcome === "success" && r++;
		}
	}
	await un().create({
		content: `<p><strong>${mn(e.attackerName)}</strong>: ${r} of ${n} possible criticals confirmed. ${r > 0 ? `Roll ${r} on the ${mn(e.result.hitLocation)} critical table; the rest are normal hits.` : "They are normal hits."}</p>`,
		speaker: { alias: e.attackerName }
	});
}
async function _n(e, t, n) {
	let r = t.system;
	return r.skillToUse ? e.setupSkill(r.skillToUse, n) : e.setupCharacteristic(r.attackType === "ranged" ? "bs" : "ws", n);
}
// src/module/wfrp/unit/attack/opposed-test.ts
var vn = { modifiers: {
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
function yn(t) {
	return { [e]: t };
}
function bn(t) {
	let n = t.context[e];
	return typeof n == "object" && n ? n : {};
}
async function xn(e, t, n) {
	let r = CONFIG.ChatMessage.dataModels.opposed;
	if (!r) throw Error("The WFRP4e opposed Test model is unavailable.");
	let i = new r({ opposedTestData: {
		attackerTestData: foundry.utils.deepClone(e.data),
		...n ? { defenderTestData: foundry.utils.deepClone(n.data) } : {},
		opposeResult: foundry.utils.deepClone(vn)
	} }).opposedTest;
	n || i.createUnopposedDefender(t), i.attackerTest.renderRollCard = async () => void 0, i.defenderTest.renderRollCard = async () => void 0, Sn(i);
	let a = await i.evaluate();
	if (!i.result.winner) throw Error("WFRP4e could not evaluate an opposed Test.");
	return Cn(i.attackerTest), Cn(i.defenderTest), {
		complete: a !== void 0,
		opposedTest: i
	};
}
function Sn(e) {
	let t = e.calculateOpposedDamage.bind(e);
	e.calculateOpposedDamage = async () => {
		let n = e.attackerTest.result, r = bn(e.attackerTest).unitsRoll;
		if (typeof r != "number") return t();
		let i = n.roll;
		n.roll = r;
		try {
			return await t();
		} finally {
			i === void 0 ? delete n.roll : n.roll = i;
		}
	};
}
function Cn(e) {
	bn(e).noCritical === !0 && (delete e.result.critical, delete e.result.tables?.critical);
}
// src/module/wfrp/unit/attack-pool/quiet-exchanges.ts
async function wn(e) {
	let t = game.wfrp4e?.audio;
	if (!t) return e();
	let n = t.PlayContextAudio, r = [];
	t.PlayContextAudio = (e) => {
		r.push(e);
	};
	try {
		await e();
	} finally {
		t.PlayContextAudio = n;
	}
	let i = r.find((e) => e?.action === "hit") ?? [...r].reverse().find((e) => e && Object.keys(e).length > 0);
	i && t.PlayContextAudio(i);
}
async function Tn(e, t) {
	let n = ui.notifications, r = n.error, i = /* @__PURE__ */ new Set();
	n.error = (t, ...a) => {
		if (!(i.has(t) || e && String(t).startsWith(e))) return i.add(t), r.call(n, t, ...a);
	};
	try {
		await t();
	} finally {
		n.error = r;
	}
}
// src/module/wfrp/unit/attack-pool/resolve.ts
function En(e, t) {
	let n = ae(t);
	return Dt({ data: e.staged }, {
		context: yn({
			noCritical: !0,
			unitsRoll: n.unitsRoll
		}),
		roll: n.roll,
		skipPostTest: !0
	});
}
async function Dn(e, t, n) {
	let r = [], i = {}, a = [], o, s = 0, c = e.pools.every((e) => e.ranged), l = n.test && !c ? void 0 : jn("ErrorOpposed");
	await wn(() => Tn(l, async () => {
		for (let [c, l] of e.pools.entries()) for (let e of l.faces) {
			let u = await En(l, e);
			a[c] ??= Number(u.result.target ?? 0);
			let { complete: d, opposedTest: f } = await xn(u, t, n.test);
			!d && n.test && !l.ranged && s++;
			let p = oe({
				damage: Number(f.result.damage?.value ?? 0),
				face: e,
				pool: c,
				sl: Number(u.result.SL ?? 0),
				swapped: d && !l.ranged && f.result.swapped === !0,
				winner: f.result.winner
			});
			r.push(p), i[p.key] ??= foundry.utils.deepClone(f.data), p.outcome === "hit" && (o ??= f.result.hitloc?.value);
		}
	}));
	let u = w(r);
	return {
		...n.test ? { defenderSL: Number(n.test.result.SL ?? 0) } : {},
		defenseLabel: n.label,
		exchanges: r,
		hitLocation: An(o ?? "body"),
		incomplete: s,
		opposedTests: i,
		struckBackDamage: u.struckBackDamage,
		targets: a,
		totalDamage: u.totalDamage
	};
}
function On() {
	return game.wfrp4e;
}
function kn(e) {
	let t = e.data.preData;
	if (!t?.hitLocation) return;
	let n = t.selectedHitLocation;
	n && n !== "roll" || (t.hitloc = On()?.tables?.hitLocKeyToResult?.("body")?.roll ?? 50);
}
function An(e) {
	return On()?.config?.locations?.[e] ?? e;
}
function jn(e) {
	return game.i18n.localize(e);
}
async function Mn(e) {
	let t = foundry.dice.Roll, n = new t(`${e}d10`);
	await n.evaluate();
	let r = game;
	return await r.dice3d?.showForRoll(n, r.user, !0), n.dice[0]?.results.map((e) => e.result) ?? [];
}
// src/module/wfrp/unit/attack-pool/chat.ts
var Nn = "attackPoolDefence";
async function Pn(t) {
	let n = pn(t.defenderUuid);
	await un().create({
		content: $t(t, n ? Fn(n, t.pools.some((e) => e.ranged)) : []),
		flags: { [e]: { [an]: t } },
		speaker: { alias: t.attackerName }
	});
}
function Fn(e, t = !1) {
	return qt(e, "defense").filter((n) => {
		if (n.kind === "unopposed" || n.group === "Responses") return !0;
		let r = e.items.get?.(n.id.split(":")[1] ?? ""), i = r?.system;
		return i?.isRanged === !0 || i?.attackType === "ranged" || t && !r?.properties?.qualities?.shield ? !1 : n.kind === "weapon" ? !!i?.isEquipped : n.kind === "trait";
	}).map((e) => ({
		id: e.id,
		label: e.label
	}));
}
function In() {
	Hooks.on("renderChatMessageHTML", (...e) => Ln(e[0], e[1])), Hooks.on("createChatMessage", (...e) => Vn(() => zn(e[0])));
}
function Ln(e, t) {
	let n = on(e);
	if (n && t instanceof HTMLElement) {
		for (let r of t.querySelectorAll("[data-pool-defend]")) r.addEventListener("click", () => Vn(() => Rn(e, n, r.dataset.poolDefend ?? "")));
		t.querySelector("[data-pool-action=apply]")?.addEventListener("click", () => Vn(() => hn(e, n, "hit"))), t.querySelector("[data-pool-action=struck-back]")?.addEventListener("click", () => Vn(() => hn(e, n, "struckBack"))), t.querySelector("[data-pool-action=critical]")?.addEventListener("click", () => Vn(() => gn(n)));
	}
}
async function Rn(t, n, r) {
	if (n.result) throw Error("This attack has already been answered.");
	let i = pn(n.defenderUuid);
	if (!i) throw Error(`${n.defenderName} no longer exists.`);
	if (!fn() && !i.isOwner) throw Error(`Only ${n.defenderName}'s owner or the GM can choose the defence.`);
	let a = r === "unopposed" ? {
		id: "unopposed",
		kind: "unopposed",
		label: "Unopposed"
	} : Jt(i, r), o;
	if (a.kind !== "unopposed") {
		let e = n.pools[0];
		if (o = await Ot({
			actor: i,
			attackerTest: await En(e, e.faces[0] ?? 1),
			modifier: 0,
			option: a,
			showDialog: !0,
			type: "defense"
		}).catch(() => void 0), !o) return;
	}
	if (fn() || t.isAuthor) {
		await Bn(t, n, a.label, o);
		return;
	}
	let s = {
		cardId: t.id,
		label: a.label,
		testData: o ? foundry.utils.deepClone(o.data) : null
	};
	await un().create({
		content: `<p>${mn(n.defenderName)} defends with ${mn(a.label)}.</p>`,
		flags: { [e]: { [Nn]: s } },
		speaker: { alias: n.defenderName }
	});
}
async function zn(t) {
	let n = t.flags[e]?.[Nn], r = game.users;
	if (!n || !r?.activeGM?.isSelf) return;
	let i = game.messages.get(n.cardId), a = i ? on(i) : void 0;
	if (!i || !a || a.result) return;
	let o = game.wfrp4e.rolls.TestWFRP;
	await Bn(i, a, n.label, n.testData ? o.recreate(n.testData) : void 0);
}
async function Bn(e, t, n, r) {
	let i = pn(t.defenderUuid);
	if (!i) throw Error(`${t.defenderName} no longer exists.`);
	let a = await Dn(t, i, {
		label: n,
		test: r
	});
	await dn(e, {
		...t,
		result: a
	});
}
async function Vn(e) {
	try {
		await e();
	} catch (e) {
		ui.notifications.error(e instanceof Error ? e.message : String(e));
	}
}
// src/module/wfrp/unit/attack-pool/panel.ts
var Hn = "attackPool", Un = /* @__PURE__ */ new WeakMap();
function Wn(e) {
	return new Promise((t) => Un.set(e, () => t(void 0)));
}
function Gn() {
	Hooks.on("renderApplicationV2", (...e) => qn(e[0], e[1])), Hooks.on("closeApplicationV2", (...e) => {
		let t = e[0], n = Kn(t);
		n && !t.submitted && Un.get(n)?.();
	});
}
function Kn(t) {
	let n = t.context?.[e];
	return typeof n == "object" && n ? n[Hn] : void 0;
}
function qn(e, t) {
	let n = Kn(e);
	if (!n || !(t instanceof HTMLElement)) return;
	t.querySelector(".drowsy-attack-pool-panel")?.remove();
	let r = t.querySelector("form") ?? t.querySelector(".window-content");
	if (!r) return;
	let i = document.createElement("fieldset");
	i.className = "drowsy-attack-pool-panel", i.innerHTML = `<legend>Attack Pool: ${Jn(n.label)}</legend>
  ${n.breakdown.map((e) => `<p class="hint">${Jn(e)}</p>`).join("")}
  <div class="form-group">
    <label>Dice to roll</label>
    <input type="number" min="0" max="200" step="1" value="${n.count}" data-attack-pool-count aria-label="Dice to roll">
  </div>
  ${n.advantageCost ? "<p class=\"hint\">This attack spent 1 of the Unit's Advantage. Close this dialog to skip it and get the Advantage back.</p>" : ""}`;
	let a = i.querySelector("[data-attack-pool-count]");
	a?.addEventListener("change", (e) => {
		e.stopPropagation();
		let t = Number(a.value);
		n.count = Number.isFinite(t) ? Math.max(Math.floor(t), 0) : n.count;
	}), a?.addEventListener("input", (e) => e.stopPropagation()), r.prepend(i);
}
function Jn(e) {
	return foundry.utils.escapeHTML(e);
}
// src/module/wfrp/unit/attack-pool/plan.ts
function Yn(e, t) {
	let n = e.actor ? T(e.actor) : void 0;
	if (!n || n.destroyed) throw Error("Select a Unit token that still has models.");
	let r = C(n.source.size), i = Xn(e, t), a = n.rankModels[0] ?? 0, o = re({
		baseSide: r,
		frontRankModels: a,
		targetFaceWidth: i
	}), s = n.rankBonusCancelled;
	return {
		contactModels: o,
		frontRankModels: a,
		frontRanksModels: a + (n.rankModels[1] ?? 0),
		supportingCancelled: s,
		supportingModels: s ? 0 : Math.min(o, n.rankModels[1] ?? 0),
		targetFaceBases: i / r
	};
}
function Xn(e, t) {
	let n = t.actor ? T(t.actor) : void 0;
	if (!n) return Math.max(t.width, t.height) / 2;
	let r = C(n.source.size), i = Math.min(n.formationModels, v[n.source.size]);
	return (ye(n, t, e) === "flank" ? n.ranks : i) * r;
}
// src/module/wfrp/unit/attack-pool/launch.ts
async function Zn(e, t = {}) {
	let n = be(e), r = t.targetToken ?? nr();
	if (!n || !r?.actor) throw Error("Place the Unit on the scene and target exactly one token to attack.");
	let i = e, a = t.sources ?? await Qn(e, n, r);
	if (!a) return;
	for (let e of a.filter((e) => e.count <= 0)) {
		let t = e.breakdown?.at(-1);
		ui.notifications.info(t ? `${e.label}: ${t}` : `${e.label}: no attacks.`);
	}
	let o = a.filter((e) => e.count > 0).sort((e, t) => Number(!!t.advantageCost) - Number(!!e.advantageCost)), s = [];
	for (let e of o) {
		let n = await $n(i, e, t, r);
		n && s.push(n);
	}
	if (s.length !== 0) {
		for (let e of s) e.faces = await Mn(e.faces.length);
		await Pn({
			applied: !1,
			attackerName: n.name,
			attackerUuid: e.uuid,
			defenderName: r.name,
			defenderUuid: r.actor.uuid,
			pools: s
		});
	}
}
async function Qn(e, t, n) {
	let r = Yn(t, n);
	return (await er(e, It(e)))?.map((e) => ({
		advantageCost: e.advantageCost,
		breakdown: St({
			...r,
			models: e.models,
			perModel: e.perModel
		}),
		count: xt(e, r),
		label: e.label,
		use: e.use
	}));
}
async function $n(t, n, r, i) {
	let a = t;
	if (n.advantageCost) {
		if ((a.system.status.advantage?.value ?? 0) < 1) {
			ui.notifications.info(`${n.label} needs 1 Advantage, which the Unit does not have.`);
			return;
		}
		await a.modifyAdvantage?.(-1);
	}
	let o = Ht(t, n.use), s = {
		advantageCost: !!n.advantageCost,
		breakdown: n.breakdown ?? [],
		count: n.count,
		label: n.label
	}, c;
	try {
		c = await Promise.race([Et({
			actor: t,
			extraContext: { [e]: { [Hn]: s } },
			modifier: r.modifier ?? 0,
			option: o,
			...r.stageWithoutTarget ? {} : { target: rr(i) },
			type: "attack"
		}), Wn(s)]);
	} catch {
		c = void 0;
	}
	let l = Math.min(Math.max(Math.floor(s.count), 0), 200);
	if (!c || l < 1) {
		n.advantageCost && await a.modifyAdvantage?.(1);
		return;
	}
	kn(c), await c.handleAmmo?.();
	let u = o.item?.system;
	return {
		faces: Array.from({ length: l }, () => 0),
		label: n.label,
		ranged: u?.isRanged === !0 || u?.attackType === "ranged",
		staged: foundry.utils.deepClone(c.data),
		use: n.use
	};
}
async function er(e, t) {
	let n = e, r = t.filter((e) => Rt(n, e.use)), i = t.filter((e) => !r.includes(e));
	if (r.length === 0 || i.length === 0) return t;
	let a = await foundry.applications.api.DialogV2.wait({
		buttons: [{
			action: "fight",
			default: !0,
			label: `Fight: ${tr(i)}`
		}, {
			action: "shoot",
			label: `Shoot: ${tr(r)}`
		}],
		content: `<p>${foundry.utils.escapeHTML(e.name)} can fight or shoot this turn.</p>`,
		rejectClose: !1,
		window: { title: "Attack Pool" }
	});
	return a === "fight" ? i : a === "shoot" ? r : void 0;
}
function tr(e) {
	return e.map((e) => e.label).join(", ");
}
function nr() {
	let e = Array.from(game?.user?.targets ?? []);
	return e.length === 1 ? e[0].document : void 0;
}
function rr(e) {
	return e.object;
}
// src/module/wfrp/unit/battle/stand-and-shoot.ts
function ir(e) {
	return (e.itemTypes?.weapon ?? []).filter((e) => e.system.isRanged === !0 || e.system.attackType === "ranged");
}
async function ar(e, t) {
	let n = e.actor, r = n ? T(n) : void 0, i = n ? ir(n)[0] : void 0;
	if (!n || !r || !i) throw Error(`${e.name} has no missile weapon to stand and shoot with.`);
	let a = i.system.range?.bands ?? {}, o = or(e, t), s = ut(a, o), c = s ? dt(a[s], sr()) : 0, l = (r.rankModels[0] ?? 0) + (r.rankModels[1] ?? 0);
	t.object?.setTarget(!0, { releaseOthers: !0 }), await Zn(n, {
		modifier: c,
		sources: [{
			breakdown: [`The front two ranks stand and shoot, one shot each: ${l}.`, `${t.name} started ${Math.round(o)} yards away${s ? ` (${s} range, ${c >= 0 ? "+" : ""}${c})` : " (no range penalty)"}.`],
			count: Math.max(l, 1),
			label: "Stand and Shoot",
			use: `weapon:${i.id}`
		}],
		stageWithoutTarget: !0,
		targetToken: t
	});
}
function or(e, t) {
	let n = e.object, r = t.object, i = globalThis.canvas;
	return !n || !r || !i?.grid ? 0 : i.grid.measurePath([n.center, r.center]).distance;
}
function sr() {
	return game?.wfrp4e?.config?.difficultyModifiers ?? {};
}
// src/module/wfrp/unit/battle/charge.ts
async function cr(e, t) {
	let n = e.actor, r = n ? T(n) : void 0;
	if (!n || !r || r.destroyed) throw Error("Target a Unit token that still has models.");
	if (dr(n)) return await fr(`${t.name} charges ${e.name}, which is Broken: it cannot react and is Helpless. ${await lr(e, t)}`), null;
	let i = [
		{
			action: "hold",
			default: !0,
			label: lt.hold
		},
		...ir(n).length > 0 ? [{
			action: "standAndShoot",
			label: lt.standAndShoot
		}] : [],
		{
			action: "flee",
			label: lt.flee
		}
	], a = await foundry.applications.api.DialogV2.wait({
		buttons: i,
		content: `<p>${pr(t.name)} charges ${pr(e.name)}. How does the Unit react?</p>`,
		rejectClose: !1,
		window: { title: "Charge Reaction" }
	});
	return a ? (await ur(a, e, t), a) : null;
}
async function lr(e, t) {
	let n = e.actor ? T(e.actor) : void 0, r = n ? ye(n, e, t) : "front", i = me(r);
	await t.actor?.modifyAdvantage?.(i);
	let a = r === "front" ? "" : ` into its ${r}`;
	return `${t.name} charges${a} and gains +${i} Advantage.`;
}
async function ur(e, t, n) {
	let r = t.actor, i = await lr(t, n);
	e === "hold" ? await fr(`${t.name} holds against ${n.name}'s charge. ${i}`) : e === "flee" ? (await r.addCondition?.("broken"), await fr(`${t.name} flees from ${n.name}'s charge and is Broken. Move it now. Broken Units are always Helpless; pursuers simply attack it. ${i}`)) : (await fr(`${t.name} stands and shoots at ${n.name}. ${i}`), await ar(t, n));
}
function dr(e) {
	return !!e.hasCondition?.("broken");
}
async function fr(e) {
	await foundry.documents.ChatMessage.create({
		content: `<p>${pr(e)}</p>`,
		speaker: { alias: "Charge" }
	});
}
function pr(e) {
	return foundry.utils.escapeHTML(e);
}
// src/module/functions/unit/break-test.ts
function mr(e, t) {
	return e > 0 && e - t >= e * .25;
}
function hr(e) {
	let t = e.attackedFromFlank || e.attackedFromRear, n = {
		champion: e.championAlive ? 10 : 0,
		enemyRanks: -10 * gr(e.enemyExtraRanks),
		flank: e.attackedFromFlank ? -10 : 0,
		ownRanks: t ? 0 : 10 * gr(e.ownExtraRanks),
		rear: e.attackedFromRear ? -20 : 0
	};
	return {
		...n,
		total: n.champion + n.enemyRanks + n.flank + n.ownRanks + n.rear
	};
}
function gr(e) {
	return Math.min(Math.max(Math.floor(e), 0), 3);
}
function _r(e) {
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
function vr(e) {
	let t = T(e);
	if (!t) return 0;
	let n = Qe(e).filter(({ token: e }) => (e.actor?.system.status.wounds.value ?? 0) > 0).length;
	return t.currentIndividuals + (t.destroyed ? 0 : n);
}
function yr(e, t) {
	return Qe(e).find(({ attachment: e, token: n }) => e.role === t && (n.actor?.system.status.wounds.value ?? 0) > 0)?.token;
}
async function br(e, t = {}) {
	let n = T(e);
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
		content: `${t.reason ? `<p>${Cr(t.reason)}</p>` : ""}
<div class="form-group"><label>Attacked in the flank this round</label><input name="flank" type="checkbox" ${r ? "checked" : ""}></div>
<div class="form-group"><label>Attacked in the rear this round</label><input name="rear" type="checkbox" ${i ? "checked" : ""}></div>
<div class="form-group"><label>Enemy's extra ranks</label><input name="enemyRanks" style="flex: 0 0 4rem" type="number" min="0" max="3" step="1" value="${t.enemyExtraRanks ?? 0}"></div>`,
		position: { width: 420 },
		rejectClose: !1,
		window: { title: `${e.name}: Break Test` }
	});
	a && typeof a != "string" && await xr(e, {
		attackedFromFlank: a.flank === "on",
		attackedFromRear: a.rear === "on",
		enemyExtraRanks: Number(a.enemyRanks) || 0
	});
}
async function xr(e, t) {
	let n = T(e);
	if (!n) return;
	let r = yr(e, "champion"), i = yr(e, "standardBearer"), a = hr({
		...t,
		championAlive: !!r,
		ownExtraRanks: n.extraFullRanks
	}), o = await e.setupSkill("Cool", {
		appendTitle: " - Break Test",
		skipTargets: !0,
		fields: { modifier: a.total }
	});
	if (!o) return;
	await o.roll();
	let s;
	if (i?.actor) {
		let t = await i.actor.setupSkill("Leadership", {
			appendTitle: ` - Standard Bearer for ${e.name}`,
			skipTargets: !0
		});
		t && (await t.roll(), s = Number(t.result.SL ?? 0));
	}
	let c = _r({
		...s === void 0 ? {} : { bearerSL: s },
		coolPassed: o.result.outcome === "success",
		coolSL: Number(o.result.SL ?? 0)
	});
	return c.passed || await e.addCondition?.("broken"), await Sr(e.name, a.total, c, i?.name, r?.name), c.passed;
}
async function Sr(e, t, n, r, i) {
	let a = [
		`Cool Test modifier ${t >= 0 ? "+" : ""}${t}`,
		i ? `${i} is championing it (+10)` : "",
		r ? `${r}'s Leadership SL added, total ${n.totalSL} SL` : ""
	].filter(Boolean);
	await foundry.documents.ChatMessage.create({
		content: `<p><strong>${Cr(e)}</strong> ${n.passed ? "passes its Break Test" : "fails its Break Test and is Broken"}.</p><p>${Cr(a.join("; "))}.</p>`,
		speaker: { alias: e }
	});
}
function Cr(e) {
	return foundry.utils.escapeHTML(e);
}
// src/module/functions/unit/musician.ts
function wr(e, t) {
	return !!(e && e.combatId !== null && e.combatId === t.combatId && e.round === t.round && e.turn === t.turn);
}
function Tr(e, t) {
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
var Er = "musicianLastPlayed", Dr = "system.status.advantage.value";
function Or() {
	let e = game?.combat;
	return {
		combatId: e?.id ?? null,
		round: e?.round ?? 0,
		turn: e?.turn ?? 0
	};
}
function kr(e) {
	let t = yr(e, "musician")?.actor;
	if (!t) throw Error(`${e.name} has no living attached Musician.`);
	if (e.statuses?.has("engaged")) throw Error("A musician only plays while the Unit is out of combat.");
	return t;
}
function Ar(e) {
	let t = yr(e, "musician")?.actor;
	return t ? Number(t.system.status.advantage?.value ?? 0) : void 0;
}
async function jr(t) {
	let n = kr(t), r = n.itemTypes?.skill?.find((e) => /^play\b/i.test(e.name))?.name, i = {
		appendTitle: ` - Playing for ${t.name}`,
		skipTargets: !0
	}, a = r ? await n.setupSkill(r, i) : await n.setupCharacteristic("fel", i);
	if (a && (await a.roll(), await n.update({ [`flags.${e}.${Er}`]: Or() }), a.result.outcome === "success")) {
		let e = Number(n.system.status.advantage?.value ?? 0) + 1;
		await n.update({ [Dr]: e }), await Rr(t.name, `${n.name} plays and banks 1 Advantage (${e} banked).`);
	}
}
async function Mr(e) {
	let t = kr(e);
	if (wr(Ir(t), Or())) throw Error("Pass the banked Advantage on a different turn from playing.");
	let n = Number(t.system.status.advantage?.value ?? 0);
	if (n < 1) throw Error(`${t.name} has no banked Advantage to pass.`);
	let r = await t.setupSkill("Leadership", {
		appendTitle: ` - Passing Advantage to ${e.name}`,
		skipTargets: !0
	});
	if (!r) return;
	await r.roll();
	let i = Tr(n, r.result.outcome === "success");
	if (await t.update({ [Dr]: i.musician }), i.passed > 0) {
		let n = e;
		await n.update({ [Dr]: Number(n.system.status.advantage?.value ?? 0) + i.passed }), await Rr(e.name, `${t.name} passes ${i.passed} Advantage to the Unit.`);
	} else await Rr(e.name, `${t.name} fails to pass the Advantage and loses 1 from the pool.`);
}
function Nr() {
	Hooks.on("preUpdateActor", (...e) => {
		let t = e[0], n = e[1], r = Lr(n);
		game?.user?.isActiveGM && r !== void 0 && r < t.system.status.wounds.value && Number(t.system.status.advantage?.value ?? 0) > 0 && Fr(t) && Pr(t);
	});
}
async function Pr(e) {
	let t = await e.setupSkill("Cool", {
		appendTitle: " - Keep the Banked Advantage",
		skipTargets: !0
	});
	t && (await t.roll(), t.result.outcome !== "success" && (await e.update({ [Dr]: 0 }), await Rr(e.name, `${e.name} is hit while banking and loses the whole pool.`)));
}
function Fr(e) {
	let t = globalThis.canvas;
	for (let n of t?.tokens?.placeables ?? []) {
		let t = n.actor;
		if (t && T(t) && Qe(t).some(({ attachment: t, token: n }) => t.role === "musician" && n.actor?.uuid === e.uuid)) return !0;
	}
	return !1;
}
function Ir(t) {
	let n = t.flags?.[e];
	return typeof n == "object" && n ? n[Er] : void 0;
}
function Lr(e) {
	if ("system.status.wounds.value" in e) return Number(e["system.status.wounds.value"]);
	let t = e.system?.status;
	return t?.wounds?.value === void 0 ? void 0 : Number(t.wounds.value);
}
async function Rr(e, t) {
	await foundry.documents.ChatMessage.create({
		content: `<p>${foundry.utils.escapeHTML(t)}</p>`,
		speaker: { alias: e }
	});
}
// src/module/wfrp/unit/effect-api.ts
function zr(e, t) {
	let n = T(e);
	n && (t.size = n.size);
}
function Br(e, t) {
	let n = T(e);
	n && (t.wounds = n.maximumWounds);
}
function Vr(e) {
	let t = e;
	return !ni(t) && ri(t) ? "automatic" : "hidden";
}
function Hr(e, t) {
	return !!(T(e)?.rankBonus && Vr(t) !== "hidden");
}
function Ur(e, t) {
	return Hr(e, t);
}
function Wr(e, t) {
	let n = T(e);
	!n || n.rankBonus < 1 || Vr(t) === "hidden" || $r(t, n.rankBonus);
}
function Gr(e, t) {
	return !1;
}
function Kr(e, t) {
	return !1;
}
function qr(e, t) {}
function Jr(e, t) {
	let n = t;
	return !!(T(e) && ri(n) && !ni(n) && Zr(n));
}
function Yr(e, t) {
	if (!Jr(e, t)) return !1;
	let n = Array.from(game?.user?.targets ?? []);
	return n.length > 0 && n.every((e) => ft({
		isUnit: !!(e.actor && T(e.actor)),
		size: String(e.actor?.system.details.size.value ?? "avg")
	}));
}
function Xr(e, t) {
	$r(t, -10);
}
function Zr(e) {
	let t = e.weapon ?? null;
	return t?.system?.isRanged === !0 || t?.system?.attackType === "ranged" || Qr(e) && e.trait?.system?.attackType === "ranged";
}
function Qr(e) {
	return !!(e.trait?.system?.isAttack || e.trait?.system?.rollable?.damage);
}
function $r(e, t) {
	let n = Number(e.fields.modifier);
	e.fields.modifier = (Number.isFinite(n) ? n : 0) + t;
}
var ei = Wr;
function ti(e) {
	return T(e);
}
function ni(e) {
	return !!(e.context?.defending || e.actor?.isOpposing || e.actor?.attacker);
}
function ri(e) {
	return !!(e.weapon || e.type === "weapon" || Qr(e));
}
// src/module/functions/war-machines/template-shapes.ts
var ii = 30, ai = 1, oi = 16;
function si(e, t) {
	return e / t.distance * t.size;
}
function ci(e, t) {
	return e.x === t.x && e.y === t.y ? 0 : (Math.atan2(t.y - e.y, t.x - e.x) * 180 / Math.PI + 360) % 360;
}
function li(e) {
	let t = (e) => {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? t : void 0;
	};
	if (e.kind === "circle") {
		let n = t(e.radius);
		return n === void 0 ? void 0 : {
			kind: "circle",
			radius: n
		};
	}
	let n = t(e.length);
	if (n === void 0) return;
	if (e.kind === "cone") {
		let t = e.angle === void 0 ? ii : Number(e.angle);
		return Number.isFinite(t) && t > 0 && t <= 180 ? {
			angle: t,
			kind: "cone",
			length: n
		} : void 0;
	}
	let r = e.width === void 0 ? ai : t(e.width);
	if (r !== void 0) {
		if (e.kind === "line") return e.anchor === "machine" ? {
			anchor: "machine",
			kind: "line",
			length: n,
			width: r
		} : {
			kind: "line",
			length: n,
			width: r
		};
		if (e.kind === "teardrop") return r < n ? {
			kind: "teardrop",
			length: n,
			width: r
		} : void 0;
	}
}
function di(e, t, n, r) {
	let i = ci(t, n);
	if (e.kind === "cone") return {
		angle: e.angle,
		curvature: "round",
		gridBased: !1,
		radius: si(e.length, r),
		rotation: i,
		type: "cone",
		x: t.x,
		y: t.y
	};
	if (e.kind === "circle") return {
		gridBased: !1,
		radius: si(e.radius, r),
		type: "circle",
		x: n.x,
		y: n.y
	};
	if (e.kind === "teardrop") return {
		gridBased: !1,
		points: fi(n, i, si(e.length, r), si(e.width, r)),
		type: "polygon"
	};
	let a = e.anchor === "machine" ? t : n;
	return {
		gridBased: !1,
		length: si(e.length, r),
		rotation: i,
		type: "line",
		width: si(e.width, r),
		x: a.x,
		y: a.y
	};
}
function fi(e, t, n, r) {
	let i = r / 2, a = n - i, o = Math.acos(-i / a), s = [{
		x: -a,
		y: 0
	}];
	for (let e = 0; e <= oi; e++) {
		let t = o - 2 * o * e / oi;
		s.push({
			x: i * Math.cos(t),
			y: i * Math.sin(t)
		});
	}
	let c = t * Math.PI / 180, l = Math.cos(c), u = Math.sin(c);
	return s.flatMap((t) => [pi(e.x + t.x * l - t.y * u), pi(e.y + t.x * u + t.y * l)]);
}
function pi(e) {
	return Math.round(e * 100) / 100;
}
// src/module/wfrp/war-machines/template-placement.ts
var mi = "data-drowsy-template", hi;
function gi(e) {
	let t = globalThis.canvas?.tokens?.placeables ?? [];
	for (let n of t) n.isTargeted && n.bounds.contains(e.x, e.y) && n.setTarget(!1, { releaseOthers: !1 });
}
function _i() {
	let e = globalThis.canvas;
	if (!e?.ready || !e.scene) throw Error("Open a scene before placing a template.");
	return e;
}
function vi() {
	if (hi) return hi;
	let e = globalThis.warhammer?.apps?.AreaTemplate;
	if (!e) throw Error("WFRP's template placement is unavailable.");
	class t extends e {
		spec;
		machine;
		pointer;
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
			this.pointer = {
				x: e.x,
				y: e.y
			};
			let t = di(this.spec, this.machine, e, _i().grid);
			this.document.updateSource({ shapes: [t] }), this.refresh(), this.updateAOETargets(this.document), gi(this.machine);
		}
	}
	return hi = t, hi;
}
async function yi(t, n, r = {}) {
	let i = _i(), a = game, o = foundry.utils.randomID(), s = di(t, n, {
		x: n.x + 1,
		y: n.y
	}, i.grid), c = CONFIG.Region.documentClass, l = new c({
		color: a.user.color,
		displayMeasurements: !0,
		flags: {
			[a.system.id]: {
				messageId: r.messageId,
				target: !0
			},
			[e]: { placement: o }
		},
		name: r.name ?? "War Machine Template",
		shapes: [s],
		user: a.user.id,
		visibility: 3
	}, { parent: i.scene }), u = new (vi())(l);
	u.spec = t, u.machine = n;
	try {
		await u.drawPreview();
	} catch {
		return;
	}
	let d = bi(o);
	return d ? {
		pointer: u.pointer ?? n,
		region: d
	} : void 0;
}
function bi(t) {
	return _i().scene.regions.find((n) => n.flags[e]?.placement === t);
}
function xi(e, t) {
	let n = (e) => e === void 0 ? void 0 : String(e), r = li({
		anchor: e.anchor,
		angle: n(e.angle),
		kind: e.kind,
		length: n(e.length),
		radius: n(e.radius),
		width: n(e.width)
	});
	if (!r) throw Error("A template needs kind cone, line or teardrop with a positive length, or circle with a radius, in yards.");
	let i = t?.center ?? t;
	if (typeof i?.x != "number" || typeof i?.y != "number") throw Error("Pass the war machine's token or a canvas point.");
	return yi(r, {
		x: i.x,
		y: i.y
	});
}
function Si(e) {
	let t = _i(), n = (e) => e ? t.scene?.tokens.get(e)?.object?.center : void 0, r = n(e.system?.test?.options?.vehicle?.token) ?? n(e.speaker?.token) ?? t.tokens.controlled[0]?.center;
	if (!r) throw Error("Select the war machine's token, then click the link again.");
	return {
		x: r.x,
		y: r.y
	};
}
function Ci() {
	Hooks.on("renderChatMessageHTML", (...e) => {
		let t = e[0], n = e[1];
		if (n instanceof HTMLElement) for (let e of n.querySelectorAll(`[${mi}]`)) e.addEventListener("click", (n) => {
			n.preventDefault(), n.stopPropagation();
			try {
				let n = li({
					anchor: e.dataset.anchor,
					angle: e.dataset.angle,
					kind: e.dataset.drowsyTemplate,
					length: e.dataset.length,
					radius: e.dataset.radius,
					width: e.dataset.width
				});
				if (!n) throw Error("That template link is malformed.");
				yi(n, Si(t), {
					messageId: t.id,
					name: e.textContent?.trim().replace(/^Place /, "") || void 0
				});
			} catch (e) {
				ui.notifications.error(e instanceof Error ? e.message : String(e));
			}
		});
	});
}
// src/module/functions/importer/references.ts
function wi(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
Object.values([])[0];
// src/module/foundry/folders/queue.ts
var Ti = /* @__PURE__ */ new WeakMap();
async function Ei(e, t) {
	let n = (Ti.get(e) ?? Promise.resolve()).catch(() => void 0).then(async () => {
		let e = globalThis.navigator?.locks;
		return e ? await e.request("foundry:folder-tidy", t) : t();
	});
	Ti.set(e, n);
	try {
		return await n;
	} finally {
		Ti.get(e) === n && Ti.delete(e);
	}
}
// src/module/functions/settings-presets/values.ts
function Di(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Oi(e, t) {
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => Oi(e, t[n]));
	if (Di(e) && Di(t)) {
		let n = Object.keys(e);
		return n.length === Object.keys(t).length && n.every((n) => Object.hasOwn(t, n) && Oi(e[n], t[n]));
	}
	return e === t;
}
function ki(e, t) {
	if (!Di(t)) throw Error("A merged preset value must be an object of fields.");
	return Di(e) ? {
		...e,
		...t
	} : t;
}
function Ai(e, t = /* @__PURE__ */ new Set()) {
	if (e === null || typeof e == "boolean" || typeof e == "string" || typeof e == "number" && Number.isFinite(e)) return e;
	if (typeof e != "object" || !e) throw Error("Value cannot be represented completely in JSON");
	if (t.has(e)) throw Error("Value contains a circular reference");
	let n = new Set(t).add(e);
	if (Array.isArray(e)) return Array.from(e, (e) => Ai(e, n));
	let r = Object.getPrototypeOf(e);
	if (r !== Object.prototype && r !== null) throw Error("Value is not a plain JSON object");
	if (Object.getOwnPropertySymbols(e).length) throw Error("Value contains properties JSON cannot preserve");
	return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, Ai(t, n)]));
}
// src/module/functions/settings-presets/wfrp.ts
function ji(e, t) {
	return t === "wfrp4e" ? [...e].sort((e, t) => Number(Mi(e)) - Number(Mi(t))) : [...e];
}
function Mi({ namespace: e, key: t }) {
	return e === "wfrp4e" && t === "useGroupAdvantage";
}
function Ni({ namespace: e, key: t }) {
	return e === "wfrp4e" && ["homebrew", "customCursor"].includes(t) || e === "wfrp4e-rnhd" && ["showClock", "syncClock"].includes(t);
}
function Pi({ namespace: e, key: t, value: n }) {
	return e !== "wfrp4e" || t !== "tableSettings" || !n || typeof n != "object" ? [] : [...new Set(Object.values(n).flatMap((e) => String(e).split(",").filter(Boolean)))];
}
// src/module/foundry/settings/preset-runtime/values.ts
function Fi(e, t) {
	return t instanceof foundry.abstract.DataModel ? t = t.toObject() : e.type instanceof foundry.data.fields.DataField && (t = e.type.toObject(t)), Ai(t);
}
function Ii(e, t) {
	let n = e.type, r = Ai(t);
	if (n instanceof foundry.data.fields.DataField) r = Ai(n.clean(r)), n.validate(r, {
		fallback: !1,
		strict: !0
	});
	else if (typeof n == "function" && n.prototype instanceof foundry.abstract.DataModel) r = Ai(n.fromSource(r, { strict: !0 }).toObject());
	else if (n === String && typeof r != "string" || n === Number && typeof r != "number" || n === Boolean && typeof r != "boolean" || n === Array && !Array.isArray(r) || n === Object && (typeof r != "object" || !r || Array.isArray(r))) throw Error("Preset value does not match this world's setting type.");
	if (!Oi(t, r)) throw Error("Preset value does not match this world's setting schema.");
}
// src/module/foundry/settings/preset-runtime/coordination.ts
function Li() {
	let e = [...game?.modules.values() ?? []].filter((e) => e.active).map((e) => e.api?.settingsPresetCoordinator).filter((e) => e?.version === 1);
	if (e.length > 1) throw Error("Multiple settings coordinators are active; disable the duplicate before applying presets.");
	return e[0];
}
function Ri(e, t) {
	return Li()?.plan(e, t) ?? {
		entries: t,
		excluded: [],
		conflicts: []
	};
}
async function zi(e, t) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required.");
	return await Li()?.resolve(e, t) ?? !0;
}
// src/module/foundry/settings/preset-runtime/engine.ts
function Bi(e) {
	return e === "core" || e === game?.system.id || game?.modules.get(e)?.active === !0;
}
function Vi(e) {
	return e?.scope === "world" || e?.scope === "user";
}
function Hi(e, t, n) {
	let r = game?.system.id === "wfrp4e";
	e.requiresReload ||= !!t.requiresReload || r && (Ni(n) || Mi(n)), e.automaticReload ||= r && Mi(n);
}
function Ui(e) {
	let t = (game?.settings)?.storage?.get("world");
	if (typeof t?.getSetting != "function") throw Error("Foundry's world settings storage is unavailable.");
	return t.getSetting(e, null) ?? void 0;
}
function Wi(e) {
	let t = e._source?.value ?? e.value ?? null;
	if (typeof t != "string") return t ?? null;
	try {
		return JSON.parse(t);
	} catch {
		return t;
	}
}
function Gi(e, t, n = []) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required to inspect settings presets.");
	let r = Ri(e, t), i = {
		changes: [],
		removals: [],
		unchanged: [],
		skipped: [],
		failed: [],
		conflicts: r.conflicts,
		excluded: r.excluded,
		missingTables: [],
		requiresReload: !1,
		automaticReload: !1
	};
	for (let e of r.entries) {
		let t = `${e.namespace}.${e.key}`, n = game.settings.settings?.get(t), r = Bi(e.namespace) ? n ? Vi(n) ? void 0 : "Setting is no longer a world or user setting" : `${e.namespace} no longer registers this setting` : `${e.namespace} is not active in this world`;
		if (r || !n) i.skipped.push({
			id: t,
			reason: r ?? "Setting is unavailable"
		});
		else {
			try {
				Ii(n, e.value);
			} catch (e) {
				i.skipped.push({
					id: t,
					reason: `Preset value no longer fits this setting: ${e instanceof Error ? e.message : String(e)}`
				});
				continue;
			}
			try {
				game.system.id === "wfrp4e" && i.missingTables.push(...Pi(e).filter((e) => !(game?.collections?.get("RollTable"))?.get(e)));
				let r = Fi(n, game.settings.get(e.namespace, e.key));
				if (Oi(r, e.value)) {
					i.unchanged.push(t);
					continue;
				}
				i.changes.push({
					...e,
					current: r,
					label: n.name ? game.i18n.localize(n.name) : t
				}), Hi(i, n, e);
			} catch (e) {
				i.failed.push({
					id: t,
					reason: `Could not read the current value: ${e instanceof Error ? e.message : String(e)}`
				});
			}
		}
	}
	let a = new Set([...r.entries, ...t].map(({ namespace: e, key: t }) => `${e}.${t}`));
	for (let e of n) {
		let t = `${e.namespace}.${e.key}`;
		if (a.has(t)) i.skipped.push({
			id: t,
			reason: "The preset also sets this setting, so it is not removed"
		});
		else try {
			let n = Ui(t);
			if (!n) {
				i.unchanged.push(t);
				continue;
			}
			let r = game.settings.settings?.get(t), a = r?.scope === "world" && Bi(e.namespace);
			i.removals.push({
				...e,
				registered: a,
				label: a && r.name ? game.i18n.localize(r.name) : t,
				current: a ? Fi(r, game.settings.get(e.namespace, e.key)) : Wi(n)
			}), i.requiresReload ||= a && !!r.requiresReload;
		} catch (e) {
			i.failed.push({
				id: t,
				reason: `Could not read the stored value: ${e instanceof Error ? e.message : String(e)}`
			});
		}
	}
	return i.missingTables = [...new Set(i.missingTables)], i;
}
function Ki(e) {
	return !!(e.failed.length || e.conflicts.length || e.missingTables.length);
}
var qi = !1;
async function Ji(e, t, n = []) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required to apply settings presets.");
	if (qi) throw Error("A settings preset is already being applied.");
	qi = !0;
	try {
		let r = Gi(e, t, n), i = {
			...r,
			updated: [],
			removed: [],
			blocked: Ki(r),
			requiresReload: !1,
			automaticReload: !1
		};
		if (i.blocked) return i;
		for (let n of ji(r.changes, game.system.id)) {
			let r = `${n.namespace}.${n.key}`;
			try {
				if (!game.user?.isGM || !Bi(n.namespace)) throw Error("Preset permissions or availability changed.");
				let a = Ri(e, t), o = a.entries.find((e) => e.namespace === n.namespace && e.key === n.key);
				if (a.conflicts.length || !o || !Oi(o.value, n.value)) throw Error("Preset choices changed; review the remaining settings again.");
				let s = game.settings.settings?.get(r);
				if (!Vi(s)) throw Error("World or user setting is unavailable.");
				if (Ii(s, n.value), await game.settings.set(n.namespace, n.key, structuredClone(n.value)), Hi(i, s, n), !Oi(Fi(s, game.settings.get(n.namespace, n.key)), n.value)) throw Error("Foundry did not retain the complete preset value.");
				i.updated.push(r);
			} catch (e) {
				i.failed.push({
					id: r,
					reason: e instanceof Error ? e.message : String(e)
				});
				break;
			}
		}
		for (let e of i.failed.length ? [] : r.removals) {
			let t = `${e.namespace}.${e.key}`;
			try {
				if (!game.user?.isGM) throw Error("Preset permissions changed.");
				let n = Ui(t);
				if (n && await n.delete(), Ui(t)) throw Error("Foundry kept the stored setting.");
				let r = game.settings.settings?.get(t);
				i.requiresReload ||= e.registered && !!r?.requiresReload, i.removed.push(t);
			} catch (e) {
				i.failed.push({
					id: t,
					reason: e instanceof Error ? e.message : String(e)
				});
				break;
			}
		}
		return i;
	} finally {
		qi = !1;
	}
}
// src/module/foundry/settings/preset-runtime/export.ts
function Yi(e, t, n = !1) {
	if (!game?.user?.isGM) throw Error("Only a GM can export settings.");
	if (!Bi(e)) throw Error("The selected system or module is not active.");
	if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(e)) throw Error("Invalid settings namespace.");
	if (!t.length) throw Error("Select at least one setting to export.");
	let r = Object.fromEntries([...new Set(t)].map((t) => {
		let r = game?.settings.settings?.get(`${e}.${t}`);
		if (!r || r.scope !== "world" || !r.config && !n) throw Error(`${e}.${t} is not an available selected world setting.`);
		try {
			return [t, Fi(r, game?.settings.get(e, t))];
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
// src/module/functions/settings-presets/removals.ts
function Xi(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Settings removals must be an object of namespaces and setting keys.");
	return Object.fromEntries(Object.entries(e).map(([e, n]) => {
		if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(e)) throw Error(`Invalid settings removal namespace: ${e}`);
		if (!Array.isArray(n) || !n.length) throw Error(`Settings removals for ${e} must be a non-empty list of keys.`);
		let r = /* @__PURE__ */ new Set();
		for (let i of n) {
			if (typeof i != "string" || !i.trim()) throw Error(`Settings removals for ${e} contain an empty or invalid key.`);
			if (r.has(i)) throw Error(`Duplicate settings removal: ${e}.${i}`);
			if (t[e] && Object.hasOwn(t[e], i)) throw Error(`${e}.${i} cannot be both set and removed by a preset.`);
			r.add(i);
		}
		return [e, [...r]];
	}));
}
function Zi(e, t = []) {
	return t.map((t) => ({
		namespace: e,
		key: t
	}));
}
// src/campaign/settings-presets.json
var Qi = {};
// src/module/functions/settings-presets/sources.ts
function $i(e) {
	return Object.fromEntries(Object.entries(e).map(([e, t]) => {
		let n = e.slice(e.lastIndexOf("/") + 1);
		if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*\.json$/.test(n)) throw Error(`Invalid settings preset namespace filename: ${e}`);
		if (!t || typeof t != "object" || Array.isArray(t)) throw Error(`Settings preset ${e} must be an object of setting values.`);
		let r = Object.fromEntries(Object.entries(t).map(([t, n]) => {
			if (!t.trim()) throw Error(`Settings preset ${e} contains an empty setting key.`);
			return [t, Ai(n)];
		}));
		return [n.slice(0, -5), r];
	}));
}
// src/module/functions/settings-presets/metadata.ts
function ea(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Settings preset metadata must be an object.");
	return Object.fromEntries(Object.entries(e).map(([e, n]) => {
		if (!t.includes(e)) throw Error(`Metadata has no settings source: ${e}`);
		if (!n || typeof n != "object" || Array.isArray(n)) throw Error(`Invalid metadata for ${e}`);
		let r = n;
		for (let [t, n] of Object.entries(r)) if (t === "promptOnStartup" ? typeof n != "boolean" : t === "mergeKeys" ? !Array.isArray(n) || !n.every((e) => typeof e == "string" && e) : !["title", "description"].includes(t) || typeof n != "string") throw Error(`Invalid preset metadata: ${e}.${t}`);
		return [e, r];
	}));
}
// src/module/foundry/settings/sources.ts
var ta = $i(/* #__PURE__ */ Object.assign({})), na = Xi(Object.values([])[0] ?? {}, ta), ra = ea(Object.values([Qi])[0] ?? {}, [.../* @__PURE__ */ new Set([...Object.keys(ta), ...Object.keys(na)])]);
// src/module/foundry/settings/provider.ts
function ia(e, t, n) {
	if (!ra[e]?.mergeKeys?.includes(t) || !game?.settings) return n;
	let r = game.settings.settings?.get(`${e}.${t}`);
	return !r || !Bi(e) ? n : ki(Fi(r, game.settings.get(e, t)), n);
}
function aa() {
	return [.../* @__PURE__ */ new Set([...Object.keys(ta), ...Object.keys(na)])];
}
function oa() {
	return aa().map((e) => {
		let { mergeKeys: t, ...n } = ra[e] ?? {};
		return {
			namespace: e,
			title: n.title ?? e,
			...n,
			entries: Object.entries(ta[e] ?? {}).map(([t, n]) => ({
				namespace: e,
				key: t,
				value: ia(e, t, n)
			})),
			removals: Zi(e, na[e])
		};
	});
}
function sa(e) {
	if (e !== void 0 && !aa().includes(e)) throw Error(`No campaign settings source exists for ${e}.`);
	return oa().filter((t) => e === void 0 || e === t.namespace);
}
function ca(e) {
	return sa(e).flatMap((e) => e.entries);
}
function la(e) {
	return sa(e).flatMap((e) => e.removals ?? []);
}
var ua = {
	version: 1,
	getPresets: () => oa().filter((e) => Bi(e.namespace)),
	inspect: (t) => Gi(e, ca(t), la(t)),
	apply: async (t) => Ji(e, ca(t), la(t)),
	resolve: async (t) => zi(e, ca(t)),
	capture: Yi
};
Promise.resolve(), ua.apply, ua.inspect, Promise.resolve(), Promise.resolve();
// src/module/foundry/api/create-package-api.ts
function da() {
	return {
		openPreviewNotice() {
			console.log("Drowsy's WFRP4e Custom Content API is available.");
		},
		unit: {
			attachCharacter: (e, t) => Ke(e, t),
			openBreakTest: (e) => br(e),
			passMusicAdvantage: (e) => Mr(e),
			playMusic: (e) => jr(e),
			openAttackPool: (e) => Zn(e),
			openVolley: (e) => Zn(e),
			declareCharge: (e, t) => cr(e, t),
			detachCharacter: (e) => qe(e),
			applyAttackBonus: ei,
			applyRankBonus: Wr,
			applyFlankBonus: qr,
			applySize: zr,
			applyShootingPenalty: Xr,
			shouldActivateShootingPenalty: Yr,
			shouldShowShootingPenalty: Jr,
			shouldActivateFlankBonus: Kr,
			shouldShowFlankBonus: Gr,
			applyWounds: Br,
			getState: ti,
			shouldActivateRankBonus: Ur,
			shouldShowRankBonus: Hr
		},
		warMachines: { placeTemplate: xi }
	};
}
// src/module/foundry/api/register-package-api.ts
function fa() {
	if (!game) throw Error("Foundry game global is unavailable during module API registration.");
	let t = game.modules.get(e);
	if (!t) throw Error(`Foundry module registry entry was not found for ${e}.`);
	t.api = da();
}
// src/module/foundry/compendiums/settings.ts
var pa = "keepCompendiumsTidy";
function ma() {
	if (!game?.user) throw Error("Foundry user is unavailable during Compendium tidy setting registration.");
	game.settings.register(e, pa, {
		config: game.user.isGM === !0,
		default: !1,
		hint: "Restore this module's Compendium sidebar folders and pack locations when the active GM opens the world.",
		name: `Keep ${t} Compendiums Tidy?`,
		scope: "world",
		type: Boolean
	});
}
// src/module/foundry/compendiums/merge.ts
async function ha(e, t, n, r) {
	for (let [, n] of r.entries()) if (n.folder?.id === e.id && (await n.setFolder(t), n.folder?.id !== t.id)) throw Error(`Could not move a pack out of ${e.name}.`);
	for (let r of n.filter((t) => t.folder?.id === e.id)) if (await r.update({ folder: t.id }), r.folder?.id !== t.id) throw Error(`Could not move folder ${r.name}.`);
	if (!await e.delete({
		deleteSubfolders: !1,
		deleteContents: !1
	})) throw Error(`Could not delete empty duplicate folder ${e.name}.`);
	n.splice(n.indexOf(e), 1);
}
async function ga(e, t, n, r) {
	for (let [e, i] of t.entries()) if (i.folder && n.has(i.folder.id) && !r.has(e) && (await i.setFolder(null), i.folder)) throw Error(`Could not move unrelated pack ${e} to the sidebar root.`);
	for (let t of e) if (t.folder && n.has(t.folder.id) && !n.has(t.id) && (await t.update({ folder: null }), t.folder)) throw Error(`Could not move unrelated folder ${t.name} to the sidebar root.`);
}
// src/module/functions/compendiums/folders.ts
function _a(e, t) {
	return t.filter((t) => t.folder?.id === e.id);
}
function va(e, t) {
	let n = /* @__PURE__ */ new Set([e.id]);
	for (let r of _a(e, t)) for (let e of va(r, t)) n.add(e);
	return n;
}
function ya(e, t) {
	let n = new Set(e.packs.map((e) => `${t}.${e}`));
	for (let r of e.folders) for (let e of ya(r, t)) n.add(e);
	return n;
}
function ba(e, t, n, r) {
	let i = va(e, t), a = !1;
	for (let [e, t] of n.entries()) t.folder && i.has(t.folder.id) && r.has(e) && (a = !0);
	return a;
}
function xa(e) {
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
async function Sa(e, t) {
	await Ei(e, () => Ca(e, t));
}
async function Ca(t, n) {
	if (t.user.isGM !== !0 || t.user.isActiveGM !== !0) return;
	let r = t.modules.get(e);
	if (!r) throw Error(`Foundry module registry entry was not found for ${e}.`);
	let i = Array.from(r.packFolders ?? []);
	if (xa(i), i.length === 0) return;
	for (let n of i) for (let r of ya(n, e)) if (!t.packs.has(r)) throw Error(`Declared Compendium ${r} was not found.`);
	let a = Array.from(t.folders).filter((e) => e.type === "Compendium"), o = /* @__PURE__ */ new Set();
	async function s(r, i) {
		let c = ya(r, e), l = a.filter((e) => e.name === r.name && !o.has(e.id) && (!i || !va(e, a).has(i.id))).sort((e, n) => Number(ba(n, a, t.packs, c)) - Number(ba(e, a, t.packs, c)) || e.id.localeCompare(n.id)), u = l.find((e) => (e.folder?.id ?? null) === (i?.id ?? null));
		if (!u) {
			if (u = l.find((e) => ba(e, a, t.packs, c) && (!i || !va(e, a).has(i.id))), u) {
				if (i && va(u, a).has(i.id)) throw Error(`Moving ${r.name} under ${i.name} would make a folder cycle.`);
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
		for (let e of l) if (e.id !== u.id && ((e.folder?.id ?? null) === (i?.id ?? null) || ba(e, a, t.packs, c))) {
			if (va(e, a).has(u.id)) throw Error(`Cannot merge ancestor folder ${e.name} into its descendant.`);
			await ha(e, u, a, t.packs);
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
	let c = new Set(i.flatMap((t) => [...ya(t, e)]));
	await ga(a, t.packs, o, c);
}
async function wa() {
	game?.user.isGM && game.user.isActiveGM && game.settings.get("fvtt-wfrp-drowsy-content", "keepCompendiumsTidy") === !0 && await Sa(game, (e) => CONFIG.Folder.documentClass.create(e));
}
// src/module/foundry/patches/runtime.ts
function Ta(e, t) {
	if (!e) return !1;
	let n = e.version.split(".")[0];
	return t.some((t) => t.foundryMajorVersion === n && t.systemId === e.system.id && t.systemVersion === e.system.version);
}
function Ea(e, t, n) {
	let r = e.modules.get(t);
	return r?.active === !0 && r.version === n;
}
function Da(t, n, r) {
	if (Object.hasOwn(t, n)) throw Error(`${e} | ${r} is already installed.`);
}
function Oa(e, t) {
	Object.defineProperty(e, t, {
		configurable: !1,
		enumerable: !1,
		value: !0,
		writable: !1
	});
}
// src/module/foundry/patches/item-piles/sheet-class-scope.ts
var ka = `${e}.compatibility.item-piles-sheet-class-scope`, Aa = "item-piles", ja = "3.3.4", Ma = "wfrp4e-archives3.enterprise", Na = "wfrp4e-archives3", Pa = "enterprise", Fa = [{
	foundryMajorVersion: "14",
	systemId: "wfrp4e",
	systemVersion: "9.6.3"
}];
function Ia() {
	let t = game;
	if (!Ta(t, Fa) || !Ea(t, Aa, ja)) return !1;
	let n = CONFIG.Actor.sheetClasses, r = n[Ma];
	if (!r) throw Error(`${e} | Archives III Enterprise sheet-class scope is unavailable.`);
	if (Da(n, ka, "Item Piles sheet-class scope compatibility patch"), Object.hasOwn(n, Na)) throw Error(`${e} | Item Piles sheet-class compatibility scope already exists.`);
	return Object.defineProperty(n, Na, {
		configurable: !1,
		enumerable: !1,
		value: Object.freeze({ [Pa]: r }),
		writable: !1
	}), Oa(n, ka), console.info(`${e} | Applied Item Piles sheet-class scope compatibility patch for Item Piles ${ja}.`), !0;
}
// src/module/foundry/patches/warhammer-lib/active-effect-schema.ts
var La = `${e}.compatibility.warhammer-active-effect-schema`, Ra = "warhammer-lib", za = "3.3.3", Ba = [{
	foundryMajorVersion: "14",
	systemId: "wfrp4e",
	systemVersion: "9.6.3"
}];
function Va() {
	let t = game;
	if (!Ta(t, Ba) || !Ea(t, Ra, za)) return !1;
	let n = CONFIG.ActiveEffect.dataModels.base;
	if (!n) throw Error(`${e} | WFRP Active Effect data model is unavailable.`);
	if (Da(n, La, "Warhammer Active Effect schema compatibility patch"), n.schema.fields.changes) throw Error(`${e} | WFRP Active Effect data model already defines the changes field.`);
	if (n.schema.extendFields(foundry.data.ActiveEffectTypeDataModel.defineSchema()), !n.schema.fields.changes) throw Error(`${e} | Foundry Active Effect fields did not define the required changes field.`);
	return Oa(n, La), console.info(`${e} | Applied Warhammer Active Effect schema compatibility patch for Warhammer Library ${za}.`), !0;
}
// src/module/foundry/patches/wfrp/armour-migration.ts
var Ha = `${e}.compatibility.wfrp-armour-migration`, Ua = [{
	foundryMajorVersion: "14",
	systemId: "wfrp4e",
	systemVersion: "9.6.3"
}];
function Wa() {
	let t = game;
	if (!Ta(t, Ua)) return !1;
	let n = CONFIG.Item.dataModels.armour;
	if (!n) throw Error(`${e} | WFRP armour data model is unavailable.`);
	let r = n.migrateData;
	Da(r, Ha, "Armour migration compatibility patch");
	let i = function(e) {
		return r.call(this, e), e;
	};
	return Oa(i, Ha), n.migrateData = i, console.info(`${e} | Applied armour migration compatibility patch for Foundry ${t.version} and WFRP ${t.system.version}.`), !0;
}
// src/module/foundry/patches/wfrp/roll-modes.ts
var Ga = `${e}.compatibility.wfrp-roll-modes`, Ka = [{
	foundryMajorVersion: "14",
	systemId: "wfrp4e",
	systemVersion: "9.6.3"
}];
function qa() {
	let t = game;
	if (!Ta(t, Ka)) return !1;
	let n = t.wfrp4e?.config;
	if (!n) throw Error(`${e} | WFRP runtime configuration is unavailable.`);
	return Da(n, Ga, "WFRP roll-mode compatibility patch"), n.rollModes = CONFIG.ChatMessage.modes, Oa(n, Ga), console.info(`${e} | Applied roll-mode compatibility patch for Foundry ${t.version} and WFRP ${t.system.version}.`), !0;
}
// src/module/functions/imported-content/folders.ts
function Ja(e, t, n, r) {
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
function Ya(e, t) {
	return typeof e == "string" && e.startsWith(`Compendium.${t}.`);
}
function Xa(e, t) {
	let n = e.flags ?? {};
	for (let [e, r] of Object.entries(n)) if (e !== t && r && typeof r == "object" && Object.hasOwn(r, "initialization-folder")) return e;
	let r = n["warhammer-lib"]?.source;
	return typeof r == "string" && r !== t ? r : void 0;
}
function Za(e, t) {
	let n = e._stats?.compendiumSource;
	if (n?.startsWith("Compendium.")) return Ya(n, t);
	let r = e.flags?.core;
	return Ya(r?.sourceId, t);
}
function Qa(e, t) {
	return Za(e, t) && !Xa(e, t);
}
function $a(e, t) {
	return Za(e, t) && !!Xa(e, t);
}
// src/module/foundry/imported-content/settings.ts
var eo = "keepImportedContentTidy";
function to(n) {
	game?.settings.register(e, eo, {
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
var no = "importedContentRoot", ro = 2, io = /* @__PURE__ */ new WeakMap(), ao = /* @__PURE__ */ new WeakSet();
function oo(e, n) {
	ao.has(e) || (ao.add(e), console.warn(`${t}: ${n}`), ui.notifications.warn(`${t}: ${n}`, { console: !1 }));
}
function so(e) {
	return e?.ready === !0 && e.user.isGM === !0 && e.user.isActiveGM === !0 && e.settings.get("fvtt-wfrp-drowsy-content", "keepImportedContentTidy") === !0;
}
function co(t) {
	return t.flags?.[e]?.[no] === !0;
}
async function lo(e, t) {
	let n = t?.id ?? null;
	if ((e.folder?.id ?? null) === n) return;
	let r = io.get(e) ?? 0;
	if (r >= ro) oo(e, `Stopped organizing ${e.name} because something keeps moving it back, probably another folder organizer. Reload to try again.`);
	else if (io.set(e, r + 1), await e.update({ folder: n }), (e.folder?.id ?? null) !== n) throw Error(`Could not move ${e.name}.`);
}
async function uo(n, r) {
	let i = (n.collections.get(r)?.contents ?? []).filter((e) => !e.pack && !e.parent), a = new Map(i.map((e) => [e.id, e])), o = i.map((t) => ({
		id: t.id,
		folderId: t.folder?.id ?? null,
		imported: Qa(t, e)
	}));
	for (let n of i) $a(n, "fvtt-wfrp-drowsy-content") && oo(n, `Left ${n.name} in place because it still carries ${Xa(n, e)} content flags. Remove those flags from the ${t} pack copy.`);
	if (!o.some((e) => e.imported)) return;
	let s = [...n.folders].filter((e) => e.type === r), c = s.filter(co), l = c.find((e) => !e.folder) ?? c[0];
	l?.folder && await lo(l, null);
	let u = CONST.FOLDER_MAX_DEPTH, d = Ja(s, o, l?.id, u);
	if (!d.branches.size && !d.documents.length) return;
	async function f(e) {
		let t = await CONFIG.Folder.documentClass.create({
			type: r,
			...e
		});
		if (!t) throw Error(`Could not create ${r} folder ${String(e.name)}.`);
		return s.push(t), t;
	}
	let p = l ?? await f({
		name: "Drowsy's WFRP4e Custom Content",
		sorting: "a",
		flags: { "fvtt-wfrp-drowsy-content": { [no]: !0 } }
	});
	async function m(e) {
		let t = p, n = Math.min(e.length, u - 1);
		for (let r = 0; r < n; r++) {
			let n = e[r], i = r === u - 2 ? e.slice(r).map((e) => e.name).join("/") : n.name;
			t = s.find((e) => e.folder?.id === t.id && e.name === i) ?? await f({
				name: i,
				folder: t.id,
				sorting: n.sorting,
				color: n.color?.toString() ?? null
			});
		}
		return t;
	}
	for (let [e, t] of d.branches) await lo(e, await m(t));
	for (let { id: e, path: t } of d.documents) await lo(a.get(e), await m(t));
}
async function fo() {
	let e = game;
	e && so(e) && await Ei(e, async () => {
		if (so(e)) for (let t of CONST.FOLDER_DOCUMENT_TYPES) t !== "Compendium" && await uo(e, t);
	});
}
// src/module/hooks/imported-content.ts
var po, mo = !1, ho = !1;
function go() {
	so(game) && (mo ? ho = !0 : (clearTimeout(po), po = setTimeout(() => void _o(), 1e3)));
}
async function _o() {
	mo = !0, ho = !1;
	try {
		await fo();
	} catch (e) {
		console.error(`${t}: Imported content cleanup failed.`, e), ui.notifications.error(`${t}: Imported content cleanup failed. See the console for details.`, {
			permanent: !0,
			console: !1
		});
	} finally {
		mo = !1, ho && go();
	}
}
function vo(e) {
	!e.pack && !e.parent && Qa(e, "fvtt-wfrp-drowsy-content") && go();
}
function yo() {
	Hooks.once("setup", () => to(go)), Hooks.once("ready", go), Hooks.on("userConnected", go), Hooks.on("updateUser", go);
	for (let e of CONST.FOLDER_DOCUMENT_TYPES) e !== "Compendium" && (Hooks.on(`create${e}`, vo), Hooks.on(`update${e}`, (e, t) => {
		Object.hasOwn(t, "folder") && vo(e);
	}));
	Hooks.on("updateFolder", (e, t) => {
		e.type !== "Compendium" && !e.pack && Object.hasOwn(t, "folder") && go();
	}), Hooks.on("deleteFolder", (e) => {
		e.type !== "Compendium" && !e.pack && go();
	}), Hooks.on("preImportAdventure", (e, t, n, r) => {
		if (Ya(e.uuid, "fvtt-wfrp-drowsy-content")) for (let t of CONST.FOLDER_DOCUMENT_TYPES) for (let i of [...n[t] ?? [], ...r[t] ?? []]) {
			let t = i._stats;
			i._stats = {
				...wi(t) ? t : {},
				compendiumSource: e.uuid
			};
		}
	}), Hooks.on("importAdventure", go);
}
// src/module/wfrp/bardic-magic/register-bardic-magic.ts
var bo = "bardic", xo = "Bardic", So = "<p>Each Bardic spell specifies the performance Skill used for its Casting and Channelling Tests. Bardic magic never causes a Miscast; criticals and fumbles otherwise resolve normally.</p>", Co = [
	"minormis",
	"nullminormis",
	"majormis",
	"nullmajormis",
	"catastrophicmis",
	"nullcatastrophicmis",
	"grimoiremiscast"
], wo = [
	"miscast",
	"nullminormis",
	"nullmajormis",
	"nullcatastrophicmis",
	"grimoiremiscast"
];
function To() {
	let e = game?.wfrp4e?.config;
	e && (e.magicLores = {
		...e.magicLores ?? {},
		[bo]: xo
	}, e.magicWind = {
		...e.magicWind ?? {},
		[bo]: "None"
	}, e.loreEffectDescriptions = {
		...e.loreEffectDescriptions ?? {},
		[bo]: So
	}, Hooks.on("wfrp4e:rollCastTest", (e) => {
		Eo(e);
	}), Hooks.on("wfrp4e:rollChannelTest", (e) => {
		Eo(e);
	}));
}
function Eo(e) {
	let t = e.spell?.system?.lore?.value ?? e.item?.system?.lore?.value;
	if (!(Array.isArray(t) ? t : [t]).includes(bo) || !e.result) return !1;
	for (let t of Co) delete e.result[t];
	if (e.result.tables) for (let t of wo) delete e.result.tables[t];
	return e.result.tooltips && (e.result.tooltips.miscast = ""), !0;
}
// src/module/wfrp/song-magic/register-lore-of-song.ts
var Do = "song", Oo = "Song", ko = "<p>Practitioners of the Lore of Song may use <strong>Entertain (Singing)</strong>, <strong>Perform (Dancing)</strong>, or <strong>Play (Instrument)</strong> in place of <strong>Channelling</strong> when channelling Lore of Song spells. This only applies to Channelling Tests, not Casting Tests. If a Career would grant <strong>Channelling (Any)</strong>, a character with the <strong>Arcane Magic (Song)</strong> Talent may instead select one of these Skills.</p><p>Lore of Song spells may be cast with either <strong>Language (Magick)</strong> or <strong>Entertain (Singing)</strong>. When casting with <strong>Entertain (Singing)</strong>, the spell cannot score more SL than the caster's <strong>Language (Magick)</strong> Bonus, before any bonus SL are applied.</p><p>When you successfully cast a Lore of Song spell using <strong>Entertain (Singing)</strong>, <em>your Song may inspire those around you</em>: you may grant 1 Advantage each to a number of targets up to your Fellowship Bonus.</p><p>When you successfully cast a Lore of Song spell using <strong>Language (Magick)</strong>, <em>you find inspiration in your muse</em>: you regain 1 Resolve, up to your maximum.</p>";
function Ao() {
	let e = game?.wfrp4e?.config;
	e && (e.magicLores = {
		...e.magicLores ?? {},
		[Do]: Oo
	}, e.loreEffectDescriptions = {
		...e.loreEffectDescriptions ?? {},
		[Do]: ko
	});
}
// src/module/wfrp/unit/battle/round-tracking.ts
var jo = "unitRoundStart", Mo = "unitBreakPrompt";
function No() {
	Hooks.on("preUpdateCombat", (...e) => {
		Po(e[0], e[1]);
	}), Hooks.on("renderChatMessageHTML", (...e) => zo(e[0], e[1]));
}
function Po(e, t) {
	let n = t.round;
	if (!game?.user?.isActiveGM || typeof n != "number" || n === e.round) return;
	let r = Io(e).map((t) => {
		let n = T(t);
		return {
			actor: t,
			flank: !!n?.attackedFrom.flank,
			modelsAtStart: Lo(t, e),
			modelsNow: vr(t),
			rear: !!n?.attackedFrom.rear
		};
	});
	Fo(e.id, n, n > e.round, r);
}
async function Fo(t, n, r, i) {
	for (let a of i) {
		r && a.modelsAtStart !== void 0 && a.modelsNow > 0 && mr(a.modelsAtStart, a.modelsNow) && await Ro(a);
		let i = {
			combatId: t,
			models: a.modelsNow,
			round: n
		};
		await a.actor.update({ [`flags.${e}.${jo}`]: i });
	}
}
function Io(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e.combatants) n.actor && T(n.actor) && t.add(n.actor);
	return [...t];
}
function Lo(t, n) {
	let r = t.flags?.[e], i = typeof r == "object" && r ? r[jo] : void 0;
	return i && i.combatId === n.id && i.round === n.round ? i.models : void 0;
}
async function Ro(t) {
	let n = (t.modelsAtStart ?? 0) - t.modelsNow, r = {
		actorUuid: t.actor.uuid,
		flank: t.flank,
		reason: `${t.actor.name} lost ${n} of the ${t.modelsAtStart} models it started the round with.`,
		rear: t.rear
	};
	await foundry.documents.ChatMessage.create({
		content: `<p>${foundry.utils.escapeHTML(r.reason)} It must take a Break Test.</p>
<button type="button" data-break-action="test">Take Break Test</button>`,
		flags: { [e]: { [Mo]: r } },
		speaker: { alias: t.actor.name }
	});
}
function zo(t, n) {
	let r = t.flags[e], i = typeof r == "object" && r ? r[Mo] : void 0;
	i && n.querySelector("[data-break-action=test]")?.addEventListener("click", async () => {
		try {
			let e = foundry.utils.fromUuidSync(i.actorUuid);
			if (!e) throw Error("That Unit no longer exists.");
			await br(e, {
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
function Bo(e) {
	return T(e)?.source.army || void 0;
}
function Vo() {
	let e = [...game?.actors ?? [], ...(globalThis.canvas?.tokens?.placeables ?? []).flatMap((e) => e.actor?.isToken ? [e.actor] : [])], t = /* @__PURE__ */ new Set();
	for (let n of e) {
		let e = Bo(n);
		e && t.add(e);
	}
	return [...t].sort((e, t) => e.localeCompare(t));
}
// src/module/wfrp/unit/battle/initiative.ts
var Ho = "unitArmySlots", Uo = {
	"-2": "Secret",
	"-1": "Hostile",
	0: "Neutral",
	1: "Friendly"
}, Wo = /* @__PURE__ */ new Map();
function Go() {
	Hooks.on("preUpdateCombatant", (...e) => {
		Ko(e[0], e[1]);
	});
}
function Ko(t, n) {
	if (!game?.user?.isGM || n.initiative === void 0 || n.initiative === null) return;
	let r = t.parent, i = Jo(t);
	if (!r || i === void 0) return;
	let a = Xo(r), o = ot([i, ...Array.from(r.combatants).flatMap((e) => Jo(e) ?? [])], a, Zo), s = Object.keys(o).filter((e) => !(e in a));
	s.length > 0 && (Wo.set(r.id, o), r.setFlag(e, Ho, o), Qo(s, o)), n.initiative = Number(o[i]) + qo();
}
function qo() {
	try {
		return game?.settings.get("wfrp4e", "initiativeRule") === "sl" ? -100 : 0;
	} catch {
		return 0;
	}
}
function Jo(e) {
	let t = e.token;
	if (t) {
		if (e.actor && T(e.actor)) return Yo(e.actor, t);
		if (et(t)) {
			let e = tt(t);
			return e?.actor ? Yo(e.actor, e) : void 0;
		}
	}
}
function Yo(e, t) {
	return Bo(e) ?? `Unassigned ${Uo[String(t.disposition)] ?? "Neutral"} Units`;
}
function Xo(t) {
	let n = t.flags[e], r = typeof n == "object" && n ? n[Ho] : void 0;
	return {
		...typeof r == "object" && r ? r : {},
		...Wo.get(t.id)
	};
}
function Zo() {
	let e = CONFIG.Dice?.randomUniform?.() ?? Math.random();
	return Math.min(Math.floor(e * 10), 9);
}
async function Qo(e, t) {
	let n = e.map((e) => {
		let n = Number(t[e]) + qo(), r = qo() === 0 ? "" : ` (initiative ${n.toFixed(t[e].length - 2)})`;
		return `<li>${foundry.utils.escapeHTML(e)} act${e.startsWith("Unassigned") ? "" : "s"} at ${t[e]}${r}</li>`;
	}).join("");
	await foundry.documents.ChatMessage.create({
		content: `<p><strong>Unit initiative</strong>, fixed for the battle:</p><ul>${n}</ul>`,
		speaker: { alias: "Units" }
	});
}
// src/module/wfrp/unit/attachments/changes.ts
function $o(t, n) {
	let r = `flags.${e}.${n}`;
	if (Object.keys(t).some((e) => e === r || e.startsWith(`${r}.`))) return !0;
	let i = t.flags;
	if (typeof i != "object" || !i) return !1;
	let a = i[e];
	return typeof a == "object" && !!a && Object.keys(a).some((e) => e === n || e === `-=${n}`);
}
function es(e) {
	return $o(e, "unitAttachments");
}
// src/module/wfrp/unit/attachments/hooks.ts
var ts = [
	"x",
	"y",
	"rotation",
	"width",
	"height"
];
function ns() {
	Hooks.on("updateToken", (...e) => is(e[0], e[1], e[2])), Hooks.on("updateActor", (...e) => as(e[0], e[1])), Hooks.on("deleteToken", (...e) => os(e[0])), Hooks.on("deleteItem", (...e) => ss(e[0])), Hooks.on("renderTokenHUD", (...e) => cs(e[0], e[1]));
}
function rs() {
	return !!game?.user?.isActiveGM;
}
async function is(e, t, n) {
	if (rs() && !n[ze] && ts.some((e) => e in t)) {
		if (e.actor && E(e.actor).length > 0) await He(e);
		else if (et(e)) {
			let t = tt(e);
			t ? await He(t) : await qe(e);
		}
	}
}
async function as(e, t) {
	rs() && E(e).length !== 0 && (T(e)?.destroyed ? await Ye(e) : (es(t) || "system" in t || "system.status.wounds.value" in t) && await Promise.all(nt(e).map(He)));
}
async function os(e) {
	if (!rs()) return;
	if (e.actor && E(e.actor).length > 0) {
		await Ye(e.actor, {
			scene: e.parent,
			updateActor: e.actorLink
		});
		return;
	}
	let t = et(e) ? tt(e) : void 0;
	if (t?.actor) {
		let n = E(t.actor).filter((t) => t.tokenId !== e.id);
		await t.actor.update({ [Te]: n });
	}
}
async function ss(e) {
	rs() && je(e) && e.parent && await Ye(e.parent);
}
function cs(e, t) {
	let n = e.object?.document;
	if (!game?.user?.isGM || !n) return;
	let r = t.querySelector(".col.right") ?? t.querySelector(".col.left");
	r && (et(n) ? r.append(us("fa-solid fa-person-walking-arrow-right", "Detach from Unit", () => qe(n))) : (r.append(us("fa-solid fa-horse-head", "Charge targeted Unit", () => {
		let e = ls();
		if (!e || e.id === n.id) throw Error("Target exactly one Unit token, then declare the selected token's charge.");
		return cr(e, n).then(() => void 0);
	})), n.actor && T(n.actor) || r.append(us("fa-solid fa-people-group", "Attach to targeted Unit", () => {
		let e = ls();
		if (!e) throw Error("Target exactly one Unit token, then attach the selected character.");
		return Ke(e, n);
	}))));
}
function ls() {
	let e = Array.from((game?.user).targets ?? []);
	if (e.length !== 1) return;
	let t = e[0].document;
	return t.actor && T(t.actor) ? t : void 0;
}
function us(e, t, n) {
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
function ds(e) {
	let t = [];
	return (!Number.isInteger(e.startingIndividuals) || e.startingIndividuals < 1) && t.push("Starting individuals must be a positive whole number."), (!Number.isFinite(e.sourceWounds) || e.sourceWounds <= 0) && t.push("Source Wounds must be greater than zero."), (!Number.isInteger(e.sourceAttacks) || e.sourceAttacks < 1) && t.push("Source Attacks must be a positive whole number."), (!Number.isFinite(e.sourceMovement) || e.sourceMovement < 0) && t.push("Source Movement cannot be negative."), le(e.sourceSize) || t.push("Source Size is invalid."), (!Number.isFinite(e.individualTokenScale) || e.individualTokenScale < .25 || e.individualTokenScale > 2.5) && t.push("Individual token scale must be between 25% and 250%."), Number.isFinite(e.individualTokenRotation) || t.push("Starting rotation of images must be a finite number of degrees."), [e.imageOffsetX, e.imageOffsetY].some((e) => !Number.isFinite(e) || e < -2 || e > 2) && t.push("Image offsets must be between -2 and 2 bases."), fe(e.baseFillColor) && fe(e.baseOutlineColor) || t.push("Base colours must be six-digit hex colours."), e.army.trim().length > 60 && t.push("Army names can be at most 60 characters."), t;
}
// src/module/functions/unit/derive/wounds-after-reconfiguration.ts
function fs(e, t, n) {
	let r = Math.max(e - t, 0);
	return Math.max(n - r, 0);
}
// src/module/wfrp/unit/auto-size.ts
var ps = "system.settings.autoCalc.size";
async function ms(e) {
	if (e.system.settings?.autoCalc?.size !== !0) return;
	let t = Me(e), n = t ? Ae(t) : void 0;
	t && n && n.source.previousAutoCalcSize === void 0 && await t.update({ [`${we}.source.previousAutoCalcSize`]: !0 }, { [Ee]: !0 }), await e.update({ [ps]: !1 });
}
async function hs(e, t) {
	t.source.previousAutoCalcSize !== void 0 && await e.update({ [ps]: t.source.previousAutoCalcSize });
}
// src/module/functions/unit/derive/token-geometry.ts
function gs(e) {
	let t = b[e];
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
function _s(e) {
	let t = e.source.tokenGeometry, n = gs(e.source.size);
	return {
		height: t?.height ?? n.height,
		lockRotation: e.source.lockRotation,
		scaleX: t?.scaleX ?? n.scale,
		scaleY: t?.scaleY ?? n.scale,
		width: t?.width ?? n.width
	};
}
// src/module/functions/unit/derive/drawing-input.ts
function vs(e, t, n) {
	let r = e.source, i = gs(r.size), a = (r.tokenGeometry?.width ?? i.width) * Math.abs(r.tokenGeometry?.scaleX ?? i.scale), o = (r.tokenGeometry?.height ?? i.height) * Math.abs(r.tokenGeometry?.scaleY ?? i.scale);
	return {
		baseSide: C(r.size),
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
		rankWidth: v[r.size],
		reservedSlots: e.attachments.map((e) => e.slot),
		tokenSide: gs(e.size).width
	};
}
// src/module/wfrp/unit/image-loader.ts
var ys = /* @__PURE__ */ new Map();
function bs(e) {
	let t = ys.get(e);
	if (t) return t;
	let n = new Promise((t, n) => {
		let r = new Image();
		r.crossOrigin = "anonymous", r.addEventListener("load", () => t(r), { once: !0 }), r.addEventListener("error", () => n(/* @__PURE__ */ Error(`Unable to load ${e}.`)), { once: !0 }), r.src = e;
	});
	return ys.set(e, n), n.catch(() => ys.delete(e)), n;
}
var xs = /* @__PURE__ */ new Map();
function Ss(e, t) {
	if (!e.includes("*")) return Promise.resolve(e);
	let n = xs.get(e);
	if (n) return n;
	let r = (async () => (await t?.getTokenImages?.() ?? []).find((e) => !e.includes("*")) ?? e)().catch(() => e);
	return xs.set(e, r), r;
}
// src/module/wfrp/unit/formation-drawing.ts
var Cs = 160, ws = 2048;
async function Ts(e, t) {
	let n = await bs(await Ss(e.source.tokenImage, t));
	return {
		drawing: Ie(vs(e, {
			height: n.naturalHeight,
			width: n.naturalWidth
		}, {
			maxCanvasPixels: ws,
			pixelsPerSquare: Cs
		})),
		image: n
	};
}
// src/module/wfrp/unit/token-geometry.ts
var Es = "fvtt-wfrp-drowsy-content.unitTokenSync", Ds = /* @__PURE__ */ new WeakMap();
function Os(e) {
	let t = (Ds.get(e) ?? Promise.resolve()).then(() => ks(e), () => ks(e));
	return Ds.set(e, t), t;
}
async function ks(e) {
	let t = T(e);
	if (!t) return;
	await ms(e);
	let n = gs(t.size), r = await As(e, n.scale);
	await Ms(e, {
		height: n.height,
		lockRotation: !1,
		"texture.scaleX": r,
		"texture.scaleY": r,
		width: n.width
	});
}
async function As(e, t) {
	let n = T(e);
	if (!n) return t;
	try {
		return (await Ts(n, e)).drawing.textureScale;
	} catch (n) {
		return console.error(`Could not lay out ${e.name}'s Unit formation.`, n), t;
	}
}
async function js(e, t) {
	let n = _s(t);
	await Ms(e, {
		height: n.height,
		lockRotation: n.lockRotation,
		"texture.scaleX": n.scaleX,
		"texture.scaleY": n.scaleY,
		width: n.width
	});
}
async function Ms(e, t) {
	e.isToken && e.token ? await Fs(e.token, t) : (await Promise.all(e.getActiveTokens().filter((e) => e.document.actorLink).map((e) => Fs(e.document, t))), await e.update(Object.fromEntries(Object.entries(t).map(([e, t]) => [`prototypeToken.${e}`, t])), { [Es]: !0 }));
}
function Ns(e) {
	return !!e[Es];
}
async function Ps(e, t, n, r) {
	game?.user?.id !== r || Ns(n) || n[De] || !(Is(t) || es(t)) || await Os(e);
}
async function Fs(e, t) {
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
function Is(e) {
	if ("system.status.wounds.value" in e) return !0;
	let t = e.system;
	if (typeof t != "object" || !t) return !1;
	let n = t.status;
	if (typeof n != "object" || !n) return !1;
	let r = n.wounds;
	return typeof r == "object" && !!r && "value" in r;
}
// src/module/wfrp/unit/token-mosaic.ts
var Ls = /* @__PURE__ */ new WeakMap(), Rs = /* @__PURE__ */ new WeakMap();
async function zs(e) {
	let t = e.actor ? T(e.actor) : void 0;
	if (!t) {
		Vs(e);
		return;
	}
	let n = Ks(t), r = Ls.get(e);
	if (r?.key === n) {
		e.mesh.texture = r.texture;
		return;
	}
	let i = (Rs.get(e) ?? 0) + 1;
	Rs.set(e, i);
	try {
		let a = await Us(t, e.actor);
		if (Rs.get(e) !== i) {
			a.destroy(!0);
			return;
		}
		let o = r?.originalMeshTexture ?? e.mesh.texture;
		Hs(e), e.mesh.texture = a, Ls.set(e, {
			generation: i,
			key: n,
			originalMeshTexture: o,
			texture: a
		}), e.renderFlags?.set({ refreshMesh: !0 });
	} catch (n) {
		console.error(`Could not render Unit token mosaic from ${t.source.tokenImage}.`, n), Rs.get(e) === i && Hs(e);
	}
}
async function Bs(e) {
	await Promise.all(e.getActiveTokens().map(zs));
}
function Vs(e) {
	Rs.set(e, (Rs.get(e) ?? 0) + 1), Hs(e);
}
function Hs(e) {
	let t = Ls.get(e);
	t && (e.mesh.texture = t.originalMeshTexture, Zs(t.texture), Ls.delete(e));
}
async function Us(e, t) {
	let { drawing: n, image: r } = await Ts(e, t), i = document.createElement("canvas");
	i.width = n.canvasSize, i.height = n.canvasSize;
	let a = i.getContext("2d");
	if (!a) throw Error("The browser did not provide a 2D canvas context.");
	return e.currentIndividuals > 0 ? (Ws(a, n, e), Gs(a, n, r), qs(a, n), Ys(a, n, e.currentIndividuals)) : Js(a, n.canvasSize), PIXI.Texture.from(i);
}
function Ws(e, t, n) {
	let r = Math.max(t.pixelsPerSquare * .02, 1);
	e.fillStyle = n.source.baseFillColor;
	for (let n of t.bases) e.fillRect(n.x, n.y, n.width, n.height);
	e.strokeStyle = n.source.baseOutlineColor, e.lineWidth = r;
	for (let n of t.bases) e.strokeRect(n.x + r / 2, n.y + r / 2, n.width - r, n.height - r);
}
function Gs(e, t, n) {
	for (let r of t.images) e.save(), e.translate(r.centerX, r.centerY), e.rotate(r.rotation), e.drawImage(n, -r.width / 2, -r.height / 2, Math.max(r.width, .5), Math.max(r.height, .5)), e.restore();
}
function Ks(e) {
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
function qs(e, t) {
	let { formation: n, pixelsPerSquare: r } = t, i = Math.max(r * .04, 2), a = Math.min(r * .12, n.width / 3), o = a * 1.2, s = n.x + n.width / 2;
	e.fillStyle = "#d9a44f", e.fillRect(n.x, n.y, n.width, i), e.beginPath(), e.moveTo(s, n.y + i), e.lineTo(s - a, n.y + i + o), e.lineTo(s + a, n.y + i + o), e.closePath(), e.fill();
}
function Js(e, t) {
	e.strokeStyle = "#782e22", e.lineCap = "round", e.lineWidth = t * .075, e.beginPath(), e.moveTo(t * .25, t * .25), e.lineTo(t * .75, t * .75), e.moveTo(t * .75, t * .25), e.lineTo(t * .25, t * .75), e.stroke();
}
function Ys(e, t, n) {
	let { pixelsPerSquare: r } = t, i = t.bases.at(-1);
	if (!i) return;
	let a = Math.max(Math.round(r * .18), 12), o = String(n);
	e.font = `bold ${a}px sans-serif`;
	let s = a * .3, c = e.measureText(o).width + s * 2, l = a + s, u = i.x + i.width, d = i.y + i.height;
	e.fillStyle = "rgba(33, 24, 19, 0.9)", e.fillRect(u - c, d - l, c, l), e.fillStyle = "#f1e1ce", e.textAlign = "right", e.textBaseline = "middle", e.fillText(o, u - s, d - l / 2);
}
var Xs = 2e3;
function Zs(e) {
	setTimeout(() => e.destroy(!0), Xs);
}
// src/module/wfrp/unit/lifecycle.ts
var Qs = `${e}.previousUnitConfiguration`;
function $s(e) {
	if (!je(e) || !e.parent) return;
	let t = e.parent;
	if (t.type !== "creature" && t.type !== "npc") return lc("The Unit trait can only be added to Creature and NPC actors."), !1;
	if (Me(t)) return lc(`${t.name} already has a Unit trait.`), !1;
	let n = ue(e.system.specification.value);
	if (!n) return lc("A Unit must begin with a positive whole number of individuals."), !1;
	let r = t.system.details.size.value;
	if (!le(r)) return lc(`Cannot create a Unit from unsupported source Size “${r}”.`), !1;
	let i = t.isToken && t.token ? t.token : t.prototypeToken, a = Number(t.system.details.move.value), o = Number(t.system.status.wounds.max), s = ds({
		army: "",
		baseFillColor: g,
		baseOutlineColor: _,
		imageOffsetX: 0,
		imageOffsetY: 0,
		individualTokenRotation: 180,
		individualTokenScale: f,
		sourceAttacks: 1,
		sourceMovement: a,
		sourceSize: r,
		sourceWounds: o,
		startingIndividuals: n
	});
	if (s.length > 0) return lc(`Cannot form this Unit. ${s.join(" ")}`), !1;
	let c = {
		schemaVersion: 1,
		source: {
			attacks: 1,
			individualTokenRotation: 180,
			individualTokenScale: f,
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
	e.updateSource({ [we]: c });
}
async function ec(e, t) {
	if (!je(e) || !e.parent || !cc(t)) return;
	let n = Ae(e), r = ue(e.system.specification.value);
	if (!n || !r) return;
	let i = n.source.wounds * r;
	await ms(e.parent), await e.parent.update({
		"system.status.wounds.max": i,
		"system.status.wounds.value": i,
		"prototypeToken.lockRotation": !1
	}, { [De]: !0 }), await Os(e.parent), uc(`${e.parent.name} formed a Unit of ${r} individuals.`);
}
function tc(e, t, n) {
	if (!je(e)) return;
	if (sc(t)) return lc("A Unit cannot be disabled. Delete the trait to restore its source creature."), !1;
	let r = oc(t);
	if (r !== void 0 || rc(t)) {
		if (r !== void 0 && !ue(r)) return lc("A Unit must contain a positive whole number of starting individuals."), !1;
		n[Qs] = {
			count: ue(e.system.specification.value),
			stored: Ae(e)
		};
	}
}
async function nc(e, t, n, r) {
	if (!je(e) || !e.parent) return;
	let i = rc(t);
	if (!cc(r)) {
		i && await Bs(e.parent);
		return;
	}
	if (n[Ee] || oc(t) === void 0 && !i) return;
	let a = n[Qs];
	if (!ic(a)) return;
	let o = a.count, s = ue(e.system.specification.value), c = Ae(e);
	if (!s || !c) return;
	let l = a.stored.source.wounds * o, u = c.source.wounds * s;
	await e.parent.update({
		"system.status.wounds.max": u,
		"system.status.wounds.value": fs(l, e.parent.system.status.wounds.value, u)
	}, { [De]: !0 }), await Os(e.parent), i && await Bs(e.parent);
}
function rc(e) {
	return $o(e, "unit");
}
function ic(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	return !!(t.count && t.stored);
}
async function ac(e, t) {
	if (!je(e) || !e.parent || !cc(t)) return;
	let n = Ae(e);
	n && (await e.parent.update({
		"system.status.wounds.max": n.source.wounds,
		"system.status.wounds.value": Math.min(e.parent.system.status.wounds.value, n.source.wounds)
	}, { [De]: !0 }), await js(e.parent, n), await hs(e.parent, n));
}
function oc(e) {
	if ("system.specification.value" in e) return e["system.specification.value"];
	let t = e.system;
	if (typeof t != "object" || !t) return;
	let n = t.specification;
	if (typeof n == "object" && n) return n.value;
}
function sc(e) {
	if (e["system.disabled"] === !0 || e["system.enabled"] === !1) return !0;
	let t = e.system;
	if (typeof t != "object" || !t) return !1;
	let n = t;
	return n.disabled === !0 || n.enabled === !1;
}
function cc(e) {
	return game?.user?.id === e;
}
function lc(e) {
	ui.notifications.error(e);
}
function uc(e) {
	ui.notifications.info(e);
}
// src/module/functions/unit/token-image-change.ts
function dc(e, t) {
	let n = t in e ? e[t] : pc(e, t.split("."));
	return typeof n == "string" ? n : void 0;
}
function fc(e, t) {
	if (e.source.tokenImage !== t) return {
		...e,
		source: {
			...e.source,
			tokenImage: t
		}
	};
}
function pc(e, t) {
	let n = e;
	for (let e of t) {
		if (typeof n != "object" || !n) return;
		n = n[e];
	}
	return n;
}
// src/module/wfrp/unit/image-sync.ts
var mc = "prototypeToken.texture.src", hc = "texture.src";
async function gc(e, t, n) {
	let r = dc(t, mc);
	game?.user?.id === n && r !== void 0 && await vc(e, r);
}
async function _c(e, t, n) {
	let r = dc(t, hc);
	game?.user?.id === n && e.actor && r !== void 0 && await vc(e.actor, r);
}
async function vc(e, t) {
	let n = Me(e), r = n ? Ae(n) : void 0;
	if (!n || !r) return;
	let i = fc(r, t);
	i && (await n.update({ [we]: i }, { [Ee]: !0 }), await Os(e), await Bs(e));
}
// src/module/wfrp/unit/register-hooks.ts
function yc() {
	ns(), Go(), In(), Gn(), No(), Nr(), Hooks.on("wfrp4e:opposedTestResult", (...e) => Ce(e[1], e[2], T)), Hooks.on("preCreateItem", (...e) => $s(e[0])), Hooks.on("createItem", (...e) => ec(e[0], e[3])), Hooks.on("preUpdateItem", (...e) => tc(e[0], e[1], e[2])), Hooks.on("updateItem", (...e) => nc(e[0], e[1], e[2], e[3])), Hooks.on("deleteItem", (...e) => ac(e[0], e[2])), Hooks.on("updateActor", (...e) => Ps(e[0], e[1], e[2], e[3])), Hooks.on("updateActor", (...e) => gc(e[0], e[1], e[3])), Hooks.on("updateToken", (...e) => _c(e[0], e[1], e[3])), Hooks.on("refreshToken", (...e) => zs(e[0])), Hooks.on("destroyToken", (...e) => Vs(e[0]));
}
// src/module/functions/unit/derive/individual-adjustment.ts
function bc(e, t, n, r) {
	return Math.min(Math.max(e + t * r, 0), n);
}
// src/module/functions/unit/map-unit-sheet-context.ts
function xc(e) {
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
		size: y[e.size],
		sourceAttacks: e.source.attacks,
		sourceMovement: e.source.movement,
		sourceSize: y[e.source.size],
		sourceWounds: e.source.wounds,
		startingIndividuals: e.source.startingIndividuals,
		turningCost: e.turningCost
	} : { active: !1 };
}
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function Sc(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var D = {}, Cc = [], wc = () => {}, Tc = () => !1, Ec = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Dc = (e) => e.startsWith("onUpdate:"), O = Object.assign, Oc = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, kc = Object.prototype.hasOwnProperty, k = (e, t) => kc.call(e, t), A = Array.isArray, Ac = (e) => Ic(e) === "[object Map]", jc = (e) => Ic(e) === "[object Set]", Mc = (e) => Ic(e) === "[object Date]", j = (e) => typeof e == "function", M = (e) => typeof e == "string", Nc = (e) => typeof e == "symbol", N = (e) => typeof e == "object" && !!e, Pc = (e) => (N(e) || j(e)) && j(e.then) && j(e.catch), Fc = Object.prototype.toString, Ic = (e) => Fc.call(e), Lc = (e) => Ic(e).slice(8, -1), Rc = (e) => Ic(e) === "[object Object]", zc = (e) => M(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Bc = /* @__PURE__ */ Sc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), Vc = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, Hc = /-\w/g, Uc = /* @__PURE__ */ Vc((e) => e.replace(Hc, (e) => e.slice(1).toUpperCase())), Wc = /\B([A-Z])/g, Gc = /* @__PURE__ */ Vc((e) => e.replace(Wc, "-$1").toLowerCase()), Kc = /* @__PURE__ */ Vc((e) => e.charAt(0).toUpperCase() + e.slice(1)), qc = /* @__PURE__ */ Vc((e) => e ? `on${Kc(e)}` : ""), Jc = (e, t) => !Object.is(e, t), Yc = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, Xc = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, Zc = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, Qc, $c = () => Qc ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function el(e) {
	if (A(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = M(r) ? il(r) : el(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (M(e) || N(e)) return e;
}
var tl = /;(?![^(]*\))/g, nl = /:([^]+)/, rl = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function il(e) {
	let t = {};
	return e.replace(rl, (e) => e.startsWith("/*") ? "" : e).split(tl).forEach((e) => {
		if (e) {
			let n = e.split(nl);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function al(e) {
	let t = "";
	if (M(e)) t = e;
	else if (A(e)) for (let n = 0; n < e.length; n++) {
		let r = al(e[n]);
		r && (t += r + " ");
	}
	else if (N(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var ol = /* @__PURE__ */ Sc("itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
function sl(e) {
	return !!e || e === "";
}
function cl(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = fl(e[i], t[i], n);
	return r;
}
function ll(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && fl(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function ul(e, t, n) {
	let r = Ac(e), i = Ac(t);
	if (r || i || (r = jc(e), i = jc(t), r || i)) return r && i ? ll(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !fl(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function dl(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function fl(e, t, n) {
	if (e === t) return !0;
	let r = Mc(e), i = Mc(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = Nc(e), i = Nc(t), r || i ? e === t : (r = A(e), i = A(t), r || i ? r && i ? dl(e, t, n, cl) : !1 : (r = N(e), i = N(t), r || i ? !r || !i ? !1 : dl(e, t, n, ul) : String(e) === String(t))));
}
function pl(e, t) {
	return e.findIndex((e) => fl(e, t));
}
var ml = (e) => !!(e && e.__v_isRef === !0), P = (e) => M(e) ? e : e == null ? "" : A(e) || N(e) && (e.toString === Fc || !j(e.toString)) ? ml(e) ? P(e.value) : JSON.stringify(e, hl, 2) : String(e), hl = (e, t) => ml(t) ? hl(e, t.value) : Ac(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[gl(t, r) + " =>"] = n, e), {}) } : jc(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => gl(e)) } : Nc(t) ? gl(t) : N(t) && !A(t) && !Rc(t) ? String(t) : t, gl = (e, t = "") => Nc(e) ? `Symbol(${e.description ?? t})` : e, F, _l = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && F && (F.active ? (this.parent = F, this.index = (F.scopes || (F.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = F;
			try {
				return F = this, e();
			} finally {
				F = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = F, F = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (F === this) F = this.prevScope;
			else {
				let e = F;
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
function vl(e) {
	return new _l(e);
}
function yl() {
	return F;
}
function bl(e, t = !1) {
	F && (F.active ? F.cleanups.push(e) : e());
}
var I, xl = /* @__PURE__ */ new WeakSet(), Sl = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, F && (F.active ? F.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, xl.has(this) && (xl.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || El(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, zl(this), kl(this);
		let e = I, t = Fl;
		I = this, Fl = !0;
		try {
			return this.fn();
		} finally {
			Al(this), I = e, Fl = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Nl(e);
			this.deps = this.depsTail = void 0, zl(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? xl.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		jl(this) && this.run();
	}
	get dirty() {
		return jl(this);
	}
}, Cl = 0, wl, Tl;
function El(e, t = !1) {
	e.flags |= 8, t ? (e.next = Tl, Tl = e) : (e.next = wl, wl = e);
}
function Dl() {
	Cl++;
}
function Ol() {
	if (--Cl > 0) return;
	if (Tl) {
		let e = Tl;
		for (Tl = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; wl;) {
		let t = wl;
		for (wl = void 0; t;) {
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
function kl(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Al(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Nl(r), Pl(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function jl(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Ml(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Ml(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Bl) || (e.globalVersion = Bl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !jl(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = I, r = Fl;
	I = e, Fl = !0;
	try {
		kl(e);
		let n = e.fn(e._value);
		(t.version === 0 || Jc(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		I = n, Fl = r, Al(e), e.flags &= -3;
	}
}
function Nl(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Nl(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Pl(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Fl = !0, Il = [];
function Ll() {
	Il.push(Fl), Fl = !1;
}
function Rl() {
	let e = Il.pop();
	Fl = e === void 0 || e;
}
function zl(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = I;
		I = void 0;
		try {
			t();
		} finally {
			I = e;
		}
	}
}
var Bl = 0, Vl = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Hl = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!I || !Fl || I === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== I) t = this.activeLink = new Vl(I, this), I.deps ? (t.prevDep = I.depsTail, I.depsTail.nextDep = t, I.depsTail = t) : I.deps = I.depsTail = t, Ul(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = I.depsTail, t.nextDep = void 0, I.depsTail.nextDep = t, I.depsTail = t, I.deps === t && (I.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Bl++, this.notify(e);
	}
	notify(e) {
		Dl();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Ol();
		}
	}
};
function Ul(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Ul(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Wl = /* @__PURE__ */ new WeakMap(), Gl = /* @__PURE__ */ Symbol(""), Kl = /* @__PURE__ */ Symbol(""), ql = /* @__PURE__ */ Symbol("");
function L(e, t, n) {
	if (Fl && I) {
		let t = Wl.get(e);
		t || Wl.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Hl()), r.map = t, r.key = n), r.track();
	}
}
function Jl(e, t, n, r, i, a) {
	let o = Wl.get(e);
	if (!o) {
		Bl++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Dl(), t === "clear") o.forEach(s);
	else {
		let i = A(e), a = i && zc(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === ql || !Nc(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(ql)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Gl)), Ac(e) && s(o.get(Kl)));
				break;
			case "delete":
				i || (s(o.get(Gl)), Ac(e) && s(o.get(Kl)));
				break;
			case "set": Ac(e) && s(o.get(Gl));
		}
	}
	Ol();
}
function Yl(e, t) {
	let n = Wl.get(e);
	return n && n.get(t);
}
function Xl(e) {
	let t = /* @__PURE__ */ z(e);
	return t === e || (L(t, "iterate", ql), /* @__PURE__ */ R(e)) ? t : /* @__PURE__ */ Fu(e) ? /* @__PURE__ */ Pu(e) ? t.map((e) => zu(Ru(e))) : t.map(zu) : t.map(Ru);
}
function Zl(e) {
	return L(e = /* @__PURE__ */ z(e), "iterate", ql), e;
}
function Ql(e, t) {
	return /* @__PURE__ */ Fu(e) ? zu(/* @__PURE__ */ Pu(e) ? Ru(t) : t) : Ru(t);
}
var $l = {
	__proto__: null,
	[Symbol.iterator]() {
		return eu(this, Symbol.iterator, (e) => Ql(this, e));
	},
	concat(...e) {
		return Xl(this).concat(...e.map((e) => A(e) ? Xl(e) : e));
	},
	entries() {
		return eu(this, "entries", (e) => (e[1] = Ql(this, e[1]), e));
	},
	every(e, t) {
		return ru(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return ru(this, "filter", e, t, (e) => e.map((e) => Ql(this, e)), arguments);
	},
	find(e, t) {
		return ru(this, "find", e, t, (e) => Ql(this, e), arguments);
	},
	findIndex(e, t) {
		return ru(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return ru(this, "findLast", e, t, (e) => Ql(this, e), arguments);
	},
	findLastIndex(e, t) {
		return ru(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return ru(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return au(this, "includes", e);
	},
	indexOf(...e) {
		return au(this, "indexOf", e);
	},
	join(e) {
		return Xl(this).join(e);
	},
	lastIndexOf(...e) {
		return au(this, "lastIndexOf", e);
	},
	map(e, t) {
		return ru(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return ou(this, "pop");
	},
	push(...e) {
		return ou(this, "push", e);
	},
	reduce(e, ...t) {
		return iu(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return iu(this, "reduceRight", e, t);
	},
	shift() {
		return ou(this, "shift");
	},
	some(e, t) {
		return ru(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return ou(this, "splice", e);
	},
	toReversed() {
		return Xl(this).toReversed();
	},
	toSorted(e) {
		return Xl(this).toSorted(e);
	},
	toSpliced(...e) {
		return Xl(this).toSpliced(...e);
	},
	unshift(...e) {
		return ou(this, "unshift", e);
	},
	values() {
		return eu(this, "values", (e) => Ql(this, e));
	}
};
function eu(e, t, n) {
	let r = Zl(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ R(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => tu(a.next(), n), i !== nu[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => tu(a._next(), n);
	}
	return a;
}
function tu(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var nu = Array.prototype;
function ru(e, t, n, r, i, a) {
	let o = Zl(e), s = o !== e && !/* @__PURE__ */ R(e), c = o[t];
	if (c !== nu[t]) {
		let t = c.apply(e, a);
		return s ? Ru(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, Ql(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function iu(e, t, n, r) {
	let i = Zl(e), a = i !== e && !/* @__PURE__ */ R(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = Ql(e, t)), n.call(this, t, Ql(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? Ql(e, c) : c;
}
function au(e, t, n) {
	let r = /* @__PURE__ */ z(e);
	L(r, "iterate", ql);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Iu(n[0]) ? (n[0] = /* @__PURE__ */ z(n[0]), r[t](...n)) : i;
}
function ou(e, t, n = []) {
	Ll(), Dl();
	let r = (/* @__PURE__ */ z(e))[t].apply(e, n);
	return Ol(), Rl(), r;
}
var su = /* @__PURE__ */ Sc("__proto__,__v_isRef,__isVue"), cu = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Nc));
function lu(e) {
	Nc(e) || (e = String(e));
	let t = /* @__PURE__ */ z(this);
	return L(t, "has", e), t.hasOwnProperty(e);
}
var uu = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Ou : Du : i ? Eu : Tu).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = A(e);
		if (!r) {
			let e;
			if (a && (e = $l[t])) return e;
			if (t === "hasOwnProperty") return lu;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ B(e) ? e : n);
		if ((Nc(t) ? cu.has(t) : su(t)) || (r || L(e, "get", t), i)) return o;
		if (/* @__PURE__ */ B(o)) {
			let e = a && zc(t) ? o : o.value;
			return r && N(e) ? /* @__PURE__ */ Mu(e) : e;
		}
		return N(o) ? r ? /* @__PURE__ */ Mu(o) : /* @__PURE__ */ Au(o) : o;
	}
}, du = class extends uu {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = A(e) && zc(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Fu(i);
			if (!/* @__PURE__ */ R(n) && !/* @__PURE__ */ Fu(n) && (i = /* @__PURE__ */ z(i), n = /* @__PURE__ */ z(n)), !a && /* @__PURE__ */ B(i) && !/* @__PURE__ */ B(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : k(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ B(e) ? e : r);
		return e === /* @__PURE__ */ z(r) && s && (o ? Jc(n, i) && Jl(e, "set", t, n, i) : Jl(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = k(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Jl(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return Nc(t) && cu.has(t) || L(e, "has", t), n;
	}
	ownKeys(e) {
		return L(e, "iterate", A(e) ? "length" : Gl), Reflect.ownKeys(e);
	}
}, fu = class extends uu {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, pu = /* @__PURE__ */ new du(), mu = /* @__PURE__ */ new fu(), hu = /* @__PURE__ */ new du(!0), gu = (e) => e, _u = (e) => Reflect.getPrototypeOf(e);
function vu(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ z(i), o = Ac(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? gu : t ? zu : Ru;
		return !t && L(a, "iterate", c ? Kl : Gl), O(Object.create(l), { next() {
			let { value: e, done: t } = l.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: s ? [u(e[0]), u(e[1])] : u(e),
				done: t
			};
		} });
	};
}
function yu(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function bu(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ z(r), a = /* @__PURE__ */ z(n);
			e || (Jc(n, a) && L(i, "get", n), L(i, "get", a));
			let { has: o } = _u(i), s = t ? gu : e ? zu : Ru;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && L(/* @__PURE__ */ z(t), "iterate", Gl), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ z(n), i = /* @__PURE__ */ z(t);
			return e || (Jc(t, i) && L(r, "has", t), L(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ z(a), s = t ? gu : e ? zu : Ru;
			return !e && L(o, "iterate", Gl), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return O(n, e ? {
		add: yu("add"),
		set: yu("set"),
		delete: yu("delete"),
		clear: yu("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ z(this), r = _u(n), i = /* @__PURE__ */ z(e), a = !t && !/* @__PURE__ */ R(e) && !/* @__PURE__ */ Fu(e) ? i : e;
			return r.has.call(n, a) || Jc(e, a) && r.has.call(n, e) || Jc(i, a) && r.has.call(n, i) || (n.add(a), Jl(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ R(n) || /* @__PURE__ */ Fu(n) || (n = /* @__PURE__ */ z(n));
			let r = /* @__PURE__ */ z(this), { has: i, get: a } = _u(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ z(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? Jc(n, s) && Jl(r, "set", e, n, s) : Jl(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ z(this), { has: n, get: r } = _u(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ z(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Jl(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ z(this), t = e.size !== 0, n = e.clear();
			return t && Jl(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = vu(r, e, t);
	}), n;
}
function xu(e, t) {
	let n = bu(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(k(n, i) && i in r ? n : r, i, a);
}
var Su = { get: /* @__PURE__ */ xu(!1, !1) }, Cu = { get: /* @__PURE__ */ xu(!1, !0) }, wu = { get: /* @__PURE__ */ xu(!0, !1) }, Tu = /* @__PURE__ */ new WeakMap(), Eu = /* @__PURE__ */ new WeakMap(), Du = /* @__PURE__ */ new WeakMap(), Ou = /* @__PURE__ */ new WeakMap();
function ku(e) {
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
function Au(e) {
	return /* @__PURE__ */ Fu(e) ? e : Nu(e, !1, pu, Su, Tu);
}
// @__NO_SIDE_EFFECTS__
function ju(e) {
	return Nu(e, !1, hu, Cu, Eu);
}
// @__NO_SIDE_EFFECTS__
function Mu(e) {
	return Nu(e, !0, mu, wu, Du);
}
function Nu(e, t, n, r, i) {
	if (!N(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = ku(Lc(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Pu(e) {
	return /* @__PURE__ */ Fu(e) ? /* @__PURE__ */ Pu(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Fu(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function R(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Iu(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function z(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ z(t) : e;
}
function Lu(e) {
	return !k(e, "__v_skip") && Object.isExtensible(e) && Xc(e, "__v_skip", !0), e;
}
var Ru = (e) => N(e) ? /* @__PURE__ */ Au(e) : e, zu = (e) => N(e) ? /* @__PURE__ */ Mu(e) : e;
// @__NO_SIDE_EFFECTS__
function B(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Bu(e) {
	return Vu(e, !1);
}
function Vu(e, t) {
	return /* @__PURE__ */ B(e) ? e : new Hu(e, t);
}
var Hu = class {
	constructor(e, t) {
		this.dep = new Hl(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ z(e), this._value = t ? e : Ru(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ R(e) || /* @__PURE__ */ Fu(e);
		e = n ? e : /* @__PURE__ */ z(e), Jc(e, t) && (this._rawValue = e, this._value = n ? e : Ru(e), this.dep.trigger());
	}
};
function V(e) {
	return /* @__PURE__ */ B(e) ? e.value : e;
}
var Uu = {
	get: (e, t, n) => t === "__v_raw" ? e : V(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ B(i) && !/* @__PURE__ */ B(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Wu(e) {
	return /* @__PURE__ */ Pu(e) ? e : new Proxy(e, Uu);
}
// @__NO_SIDE_EFFECTS__
function Gu(e) {
	let t = A(e) ? Array(e.length) : {};
	for (let n in e) t[n] = qu(e, n);
	return t;
}
var Ku = class {
	constructor(e, t, n) {
		this._object = e, this._defaultValue = n, this.__v_isRef = !0, this._value = void 0, this._key = Nc(t) ? t : String(t), this._raw = /* @__PURE__ */ z(e);
		let r = !0, i = e;
		if (!A(e) || Nc(this._key) || !zc(this._key)) do
			r = !/* @__PURE__ */ Iu(i) || /* @__PURE__ */ R(i);
		while (r && (i = i.__v_raw));
		this._shallow = r;
	}
	get value() {
		let e = this._object[this._key];
		return this._shallow && (e = V(e)), this._value = e === void 0 ? this._defaultValue : e;
	}
	set value(e) {
		if (this._shallow && /* @__PURE__ */ B(this._raw[this._key])) {
			let t = this._object[this._key];
			if (/* @__PURE__ */ B(t)) {
				t.value = e;
				return;
			}
		}
		this._object[this._key] = e;
	}
	get dep() {
		return Yl(this._raw, this._key);
	}
};
function qu(e, t, n) {
	return new Ku(e, t, n);
}
var Ju = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Hl(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Bl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && I !== this) return El(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Ml(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Yu(e, t, n = !1) {
	let r, i;
	return j(e) ? r = e : (r = e.get, i = e.set), new Ju(r, i, n);
}
var Xu = {}, Zu = /* @__PURE__ */ new WeakMap(), Qu = void 0;
function $u(e, t = !1, n = Qu) {
	if (n) {
		let t = Zu.get(n);
		t || Zu.set(n, t = []), t.push(e);
	}
}
function ed(e, t, n = D) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ R(e) || i === !1 || i === 0 ? td(e, 1) : td(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ B(e) ? (d = () => e.value, m = /* @__PURE__ */ R(e)) : /* @__PURE__ */ Pu(e) ? (d = () => l(e), m = !0) : A(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ Pu(e) || /* @__PURE__ */ R(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ B(e)) return e.value;
		if (/* @__PURE__ */ Pu(e)) return l(e);
		if (j(e)) return c ? c(e, 2) : e();
	})) : d = j(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			Ll();
			try {
				f();
			} finally {
				Rl();
			}
		}
		let t = Qu;
		Qu = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			Qu = t;
		}
	} : wc, t && i) {
		let e = d, t = i === !0 ? Infinity : i;
		d = () => td(e(), t);
	}
	let g = yl(), _ = () => {
		u.stop(), g && g.active && Oc(g.effects, u);
	};
	if (a && t) {
		let e = t;
		t = (...t) => {
			try {
				return e(...t);
			} finally {
				_();
			}
		};
	}
	let v = h ? Array(e.length).fill(Xu) : Xu, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => Jc(e, v[t])) : Jc(n, v))) {
					let e = Qu;
					Ll();
					try {
						f && f(), Qu = u;
						let e = [
							n,
							v === Xu ? void 0 : h && v[0] === Xu ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						Qu = e, Rl();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new Sl(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => $u(e, !1, u), f = u.onStop = () => {
		let e = Zu.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			Zu.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function td(e, t = Infinity, n) {
	if (t <= 0 || !N(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ B(e)) td(e.value, t, n);
	else if (A(e)) for (let r = 0; r < e.length; r++) td(e[r], t, n);
	else if (jc(e) || Ac(e)) e.forEach((e) => {
		td(e, t, n);
	});
	else if (Rc(e)) {
		for (let r in e) td(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && td(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function nd(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		id(e, t, n);
	}
}
function rd(e, t, n, r) {
	if (j(e)) {
		let i = nd(e, t, n, r);
		return i && Pc(i) && i.catch((e) => {
			id(e, t, n, void 0, !0);
		}), i;
	}
	if (A(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(rd(e[a], t, n, r));
		return i;
	}
}
function id(e, t, n, r = !0, i = !1) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || D;
	if (t) {
		let r = t.parent, a = t.proxy, s = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t && !r.isUnmounted && (!i || r.scope.active)) {
				for (let n = 0; n < t.length; n++) if (t[n](e, a, s) === !1) return;
			}
			r = r.parent;
		}
		if (o) {
			Ll(), nd(o, null, 10, [
				e,
				a,
				s
			]), Rl();
			return;
		}
	}
	ad(e, n, a, r, s);
}
function ad(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var H = [], od = -1, sd = [], cd = null, ld = 0, ud = /* @__PURE__ */ Promise.resolve(), dd = null;
function fd(e) {
	let t = dd || ud;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function pd(e) {
	let t = od + 1, n = H.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = H[r], a = xd(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function md(e) {
	if (!(e.flags & 1)) {
		let t = xd(e), n = H[H.length - 1];
		!n || !(e.flags & 2) && t >= xd(n) ? H.push(e) : H.splice(pd(t), 0, e), e.flags |= 1, hd();
	}
}
function hd() {
	dd ||= ud.then(Sd);
}
function gd(e) {
	if (!A(e)) cd && e.id === -1 ? cd.splice(ld + 1, 0, e) : e.flags & 1 || (sd.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) sd.push(e[t]);
	hd();
}
function _d(e, t, n, r = od + 1) {
	for (; r < H.length; r++) {
		let n = H[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			H.splice(r, 1), r = e ? r - 1 : od, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function vd(e, t, n = 0) {
	if (sd.length) {
		let e = sd, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < sd.length; i++) {
				let a = sd[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? sd[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => xd(e) - xd(t));
		if (sd.length = r, cd) {
			for (let e = 0; e < i.length; e++) cd.push(i[e]);
			return;
		}
		for (cd = i, ld = 0; ld < cd.length; ld++) {
			let e = cd[ld];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		cd = null, ld = 0;
	}
}
var yd = !1;
function bd(e, t) {
	if (yd) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(sd);
	e(), yd = !0;
	try {
		_d(void 0, t), vd(void 0, n, t);
	} finally {
		yd = !1;
	}
}
var xd = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function Sd(e) {
	try {
		for (od = 0; od < H.length; od++) {
			let e = H[od];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), nd(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; od < H.length; od++) {
			let e = H[od];
			e && (e.flags &= -2);
		}
		od = -1, H.length = 0, vd(e), dd = null, (H.length || sd.length) && Sd(e);
	}
}
var Cd = null, wd = null;
function Td(e) {
	let t = Cd;
	return Cd = e, wd = e && e.type.__scopeId || null, t;
}
function Ed(e, t = Cd, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Ip(-1);
		let i = Td(t), a = Np.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Np.length; e > a; e--) Pp();
			Td(i), r._d && Ip(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function U(e, t) {
	if (Cd === null) return e;
	let n = _m(Cd), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [i, a, o, s = D] = t[e];
		i && (j(i) && (i = {
			mounted: i,
			updated: i
		}), i.deep && td(a), r.push({
			dir: i,
			instance: n,
			value: a,
			oldValue: void 0,
			arg: o,
			modifiers: s
		}));
	}
	return e;
}
function Dd(e, t, n, r) {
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
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = O({}, c, { oldValue: void 0 }));
		let l = c.dir[r];
		l && (Ll(), rd(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), Rl());
	}
}
function Od(e, t) {
	if (Q) {
		let n = Q.provides, r = Q.parent && Q.parent.provides;
		r === n && (n = Q.provides = Object.create(r)), n[e] = t;
	}
}
function kd(e, t, n = !1) {
	let r = rm();
	if (r || zf) {
		let i = zf ? zf._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && j(t) ? t.call(r && r.proxy) : t;
	}
}
function Ad() {
	return !!(rm() || zf);
}
var jd = /* @__PURE__ */ Symbol.for("v-scx"), Md = () => kd(jd);
function Nd(e, t, n) {
	return Pd(e, t, n);
}
function Pd(e, t, n = D) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = O({}, n), c = t && r || !t && a !== "post", l;
	if (lm) {
		if (a === "sync") {
			let e = Md();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = wc, e.resume = wc, e.pause = wc, e;
		}
	}
	let u = Q;
	s.call = (e, t, n) => rd(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, G(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : md(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = ed(e, t, s);
	return lm && (l ? l.push(f) : c && f()), f;
}
function Fd(e, t, n) {
	let r = this.proxy, i = M(e) ? e.includes(".") ? Id(r, e) : () => r[e] : e.bind(r, r), a;
	j(t) ? a = t : (a = t.handler, n = t);
	let o = om(this), s = Pd(i, a.bind(r), n);
	return o(), s;
}
function Id(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Ld = /* @__PURE__ */ Symbol("_vte"), Rd = (e) => e.__isTeleport, zd = /* @__PURE__ */ Symbol("_leaveCb");
function Bd(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== jp) {
			t = n;
			break;
		}
	}
	return t;
}
function Vd(e) {
	if (!Zd(e)) return Rd(e.type) && e.children ? Bd(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && j(n.default)) return n.default();
	}
}
function Hd(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Hd(Rd(n.type) && Vd(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && Hd(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === K && A(e.children)) {
		let n = Kf(e.children, !1);
		n && Hd(n, t);
	}
}
function Ud(e) {
	if (e.component) return Ud(e.component.subTree);
	if (e.type === K) {
		let t = A(e.children) && Kf(e.children, !1);
		return t ? Ud(t) : void 0;
	}
	if (e.type !== jp) return e;
}
// @__NO_SIDE_EFFECTS__
function Wd(e, t) {
	return j(e) ? /* @__PURE__ */ O({ name: e.name }, t, { setup: e }) : e;
}
function Gd(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Kd(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var qd = /* @__PURE__ */ new WeakMap();
function Jd(e, t, n, r, i = !1) {
	if (A(e)) {
		e.forEach((e, a) => Jd(e, t && (A(t) ? t[a] : t), n, r, i));
		return;
	}
	if (Xd(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && Jd(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? _m(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === D ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ z(d), p = d === D ? Tc : (e) => !Kd(u, e) && k(f, e), m = (e, t) => !(t && Kd(u, t));
	if (l != null && l !== c) {
		if (Yd(t), M(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ B(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (j(c)) nd(c, s, 12, [o, u]);
	else {
		let t = M(c), r = /* @__PURE__ */ B(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) A(n) && Oc(n, a);
					else if (A(n)) n.includes(a) || n.push(a);
					else if (t) u[c] = [a], p(c) && (d[c] = u[c]);
					else {
						let t = [a];
						m(c, e.k) && (c.value = t), e.k && (u[e.k] = t);
					}
				} else t ? (u[c] = o, p(c) && (d[c] = o)) : r && (m(c, e.k) && (c.value = o), e.k && (u[e.k] = o));
			};
			if (o) {
				let t = () => {
					s(), qd.delete(e);
				};
				t.id = -1, qd.set(e, t), G(t, n);
			} else Yd(e), s();
		}
	}
}
function Yd(e) {
	let t = qd.get(e);
	t && (t.flags |= 8, qd.delete(e));
}
$c().requestIdleCallback, $c().cancelIdleCallback;
var Xd = (e) => !!e.type.__asyncLoader, Zd = (e) => e.type.__isKeepAlive;
function Qd(e, t) {
	ef(e, "a", t);
}
function $d(e, t) {
	ef(e, "da", t);
}
function ef(e, t, n = Q) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (nf(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) Zd(e.parent.vnode) && tf(r, t, n, e), e = e.parent;
	}
}
function tf(e, t, n, r) {
	let i = nf(t, e, r, !0), a = nf("um", () => Oc(r[t], i), n);
	a.flags = 16;
}
function nf(e, t, n = Q, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ll();
			let i = om(n), a = rd(t, n, e, r);
			return i(), Rl(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var rf = (e) => (t, n = Q) => {
	lm && e !== "sp" || nf(e, (...e) => t(...e), n);
}, af = rf("bm"), of = rf("m"), sf = rf("bu"), cf = rf("u"), lf = rf("bum"), uf = rf("um"), df = rf("sp"), ff = rf("rtg"), pf = rf("rtc");
function mf(e, t = Q) {
	nf("ec", e, t);
}
var hf = /* @__PURE__ */ Symbol.for("v-ndc");
function gf(e, t, n, r) {
	let i, a = n && n[r], o = A(e);
	if (o || M(e)) {
		let n = o && /* @__PURE__ */ Pu(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ R(e), s = /* @__PURE__ */ Fu(e), e = Zl(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? zu(Ru(e[n])) : Ru(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (N(e)) {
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
var _f = (e) => e ? cm(e) ? _m(e) : _f(e.parent) : null, vf = /* @__PURE__ */ O(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => _f(e.parent),
	$root: (e) => _f(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Df(e),
	$forceUpdate: (e) => e.f ||= () => {
		md(e.update);
	},
	$nextTick: (e) => e.n ||= fd.bind(e.proxy),
	$watch: (e) => Fd.bind(e)
}), yf = (e, t) => e !== D && !e.__isScriptSetup && k(e, t), bf = {
	get({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: n, setupState: r, data: i, props: a, accessCache: o, type: s, appContext: c } = e;
		if (t[0] !== "$") {
			let e = o[t];
			if (e !== void 0) switch (e) {
				case 1: return r[t];
				case 2: return i[t];
				case 4: return n[t];
				case 3: return a[t];
			}
			else if (yf(r, t)) return o[t] = 1, r[t];
			else if (i !== D && k(i, t)) return o[t] = 2, i[t];
			else if (k(a, t)) return o[t] = 3, a[t];
			else if (n !== D && k(n, t)) return o[t] = 4, n[t];
			else Sf && (o[t] = 0);
		}
		let l = vf[t], u, d;
		if (l) return t === "$attrs" && L(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== D && k(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, k(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return yf(i, t) ? (i[t] = n, !0) : r !== D && k(r, t) ? (r[t] = n, !0) : k(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== D && s[0] !== "$" && k(e, s) || yf(t, s) || k(a, s) || k(r, s) || k(vf, s) || k(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? k(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function xf(e) {
	return A(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Sf = !0;
function Cf(e) {
	let t = Df(e), n = e.proxy, r = e.ctx;
	Sf = !1, t.beforeCreate && Tf(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: b, render: x, renderTracked: S, renderTriggered: ee, errorCaptured: C, serverPrefetch: te, expose: ne, inheritAttrs: re, components: ie, directives: ae, filters: oe } = t;
	if (l && wf(l, r, null), o) for (let e in o) {
		let t = o[e];
		j(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		N(t) && (e.data = /* @__PURE__ */ Au(t));
	}
	if (Sf = !0, a) for (let e in a) {
		let t = a[e], i = ym({
			get: j(t) ? t.bind(n, n) : j(t.get) ? t.get.bind(n, n) : wc,
			set: !j(t) && j(t.set) ? t.set.bind(n) : wc
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) Ef(s[e], r, n, e);
	if (c) {
		let e = j(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			Od(t, e[t]);
		});
	}
	u && Tf(u, e, "c");
	function w(e, t) {
		A(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (w(af, d), w(of, f), w(sf, p), w(cf, m), w(Qd, h), w($d, g), w(mf, C), w(pf, S), w(ff, ee), w(lf, v), w(uf, b), w(df, te), A(ne)) {
		if (ne.length) {
			let t = e.exposed ||= {};
			ne.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	x && e.render === wc && (e.render = x), re != null && (e.inheritAttrs = re), ie && (e.components = ie), ae && (e.directives = ae), te && Gd(e);
}
function wf(e, t, n = wc) {
	A(e) && (e = Mf(e));
	for (let n in e) {
		let r = e[n], i;
		i = N(r) ? "default" in r ? kd(r.from || n, r.default, !0) : kd(r.from || n) : kd(r), /* @__PURE__ */ B(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Tf(e, t, n) {
	rd(A(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Ef(e, t, n, r) {
	let i = r.includes(".") ? Id(n, r) : () => n[r];
	if (M(e)) {
		let n = t[e];
		j(n) && Nd(i, n);
	} else if (j(e)) Nd(i, e.bind(n));
	else if (N(e)) {
		if (A(e)) e.forEach((e) => Ef(e, t, n, r));
		else {
			let r = j(e.handler) ? e.handler.bind(n) : t[e.handler];
			j(r) && Nd(i, r, e);
		}
	}
}
function Df(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Of(c, e, o, !0)), Of(c, t, o)), N(t) && a.set(t, c), c;
}
function Of(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Of(e, a, n, !0), i && i.forEach((t) => Of(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = kf[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var kf = {
	data: Af,
	props: Pf,
	emits: Pf,
	methods: Nf,
	computed: Nf,
	beforeCreate: W,
	created: W,
	beforeMount: W,
	mounted: W,
	beforeUpdate: W,
	updated: W,
	beforeDestroy: W,
	beforeUnmount: W,
	destroyed: W,
	unmounted: W,
	activated: W,
	deactivated: W,
	errorCaptured: W,
	serverPrefetch: W,
	components: Nf,
	directives: Nf,
	watch: Ff,
	provide: Af,
	inject: jf
};
function Af(e, t) {
	return t ? e ? function() {
		return O(j(e) ? e.call(this, this) : e, j(t) ? t.call(this, this) : t);
	} : t : e;
}
function jf(e, t) {
	return Nf(Mf(e), Mf(t));
}
function Mf(e) {
	if (A(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function W(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Nf(e, t) {
	return e ? O(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Pf(e, t) {
	return e ? A(e) && A(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : O(/* @__PURE__ */ Object.create(null), xf(e), xf(t ?? {})) : t;
}
function Ff(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = O(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = W(e[r], t[r]);
	return n;
}
function If() {
	return {
		app: null,
		config: {
			isNativeTag: Tc,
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
var Lf = 0;
function Rf(e, t) {
	return function(n, r = null) {
		j(n) || (n = O({}, n)), r != null && !N(r) && (r = null);
		let i = If(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: Lf++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: xm,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && j(e.install) ? (a.add(e), e.install(c, ...t)) : j(e) && (a.add(e), e(c, ...t))), c;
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
					let u = c._ceVNode || Z(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, _m(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (rd(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = zf;
				zf = c;
				try {
					return e();
				} finally {
					zf = t;
				}
			}
		};
		return c;
	};
}
var zf = null, Bf = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Uc(t)}Modifiers`] || e[`${Gc(t)}Modifiers`];
function Vf(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || D, i = n, a = t.startsWith("update:"), o = a && Bf(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => M(e) ? e.trim() : e)), o.number && (i = i.map(Zc)));
	let s, c = r[s = qc(t)] || r[s = qc(Uc(t))];
	!c && a && (c = r[s = qc(Gc(t))]), c && rd(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, rd(l, e, 6, i);
	}
}
var Hf = /* @__PURE__ */ new WeakMap();
function Uf(e, t, n = !1) {
	let r = n ? Hf : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!j(e)) {
		let r = (e) => {
			let n = Uf(e, t, !0);
			n && (s = !0, O(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (N(e) && r.set(e, null), null) : (A(a) ? a.forEach((e) => o[e] = null) : O(o, a), N(e) && r.set(e, o), o);
}
function Wf(e, t) {
	return !e || !Ec(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), k(e, t[0].toLowerCase() + t.slice(1)) || k(e, Gc(t)) || k(e, t));
}
function Gf(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = Td(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = Jp(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = Jp(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : qf(s);
		}
	} catch (t) {
		Np.length = 0, id(t, e, 1), _ = Z(jp);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(Dc) && (v = Jf(v, a)), y = Gp(y, v, !1, !0));
	}
	return n.dirs && (y = Gp(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && Hd(Rd(y.type) && Vd(y) || y, n.transition), _ = y, Td(g), _;
}
function Kf(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (zp(r)) {
			if (r.type !== jp || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var qf = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || Ec(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Jf = (e, t) => {
	let n = {};
	for (let r in e) Dc(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function Yf(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Xf(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Zf(o, r, n) && !Wf(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Xf(r, o, l) : !!o;
	return !1;
}
function Xf(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!k(e, a) || Zf(t, e, a) && !Wf(n, a)) return !0;
	}
	return !1;
}
function Zf(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && N(r) && N(i) ? !fl(r, i) : r !== i;
}
function Qf({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var $f = {}, ep = () => Object.create($f), tp = (e) => Object.getPrototypeOf(e) === $f;
function np(e, t, n, r = !1) {
	let i = {}, a = ep();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), ip(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ ju(i) : e.type.props ? i : a, e.attrs = a;
}
function rp(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ z(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Wf(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (k(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = Uc(o);
						i[t] = ap(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		ip(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (k(t, a) || (r = Gc(a)) !== a && k(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = ap(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && k(t, e) || (delete a[e], l = !0);
	}
	l && Jl(e.attrs, "set", "");
}
function ip(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (Bc(c)) continue;
		let l = t[c], u;
		i && k(i, u = Uc(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : Wf(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ z(n), r = s || D;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = ap(i, t, s, r[s], e, !k(r, s));
		}
	}
	return o;
}
function ap(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = k(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && j(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = om(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === Gc(n)) && (r = !0));
	}
	return r;
}
var op = /* @__PURE__ */ new WeakMap();
function sp(e, t, n = !1) {
	let r = n ? op : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!j(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = sp(e, t, !0);
			O(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return N(e) && r.set(e, Cc), Cc;
	if (A(a)) for (let e = 0; e < a.length; e++) {
		let t = Uc(a[e]);
		cp(t) && (o[t] = D);
	}
	else if (a) for (let e in a) {
		let t = Uc(e);
		if (cp(t)) {
			let n = a[e], r = o[t] = A(n) || j(n) ? { type: n } : O({}, n), i = r.type, c = !1, l = !0;
			if (A(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = j(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = j(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || k(r, "default")) && s.push(t);
		}
	}
	let l = [o, s];
	return N(e) && r.set(e, l), l;
}
function cp(e) {
	return e[0] !== "$" && !Bc(e);
}
var lp = (e) => e === "_" || e === "_ctx" || e === "$stable", up = (e) => A(e) ? e.map(Jp) : [Jp(e)], dp = (e, t, n) => {
	if (t._n) return t;
	let r = Ed((...e) => up(t(...e)), n);
	return r._c = !1, r;
}, fp = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (lp(n)) continue;
		let i = e[n];
		if (j(i)) t[n] = dp(n, i, r);
		else if (i != null) {
			let e = up(i);
			t[n] = () => e;
		}
	}
}, pp = (e, t) => {
	let n = up(t);
	e.slots.default = () => n;
}, mp = (e, t, n) => {
	for (let r in t) (n || !lp(r)) && (e[r] = t[r]);
}, hp = (e, t, n) => {
	let r = e.slots = ep();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (mp(r, t, n), n && Xc(r, "_", e, !0)) : fp(t, r);
	} else t && pp(e, t);
}, gp = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = D;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : mp(i, t, n) : (a = !t.$stable, fp(t, i)), o = t;
	} else t && (pp(e, t), o = { default: 1 });
	if (a) for (let e in i) !lp(e) && o[e] == null && delete i[e];
}, G = kp;
function _p(e) {
	return vp(e);
}
function vp(e, t) {
	let n = $c();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = wc, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Bp(e, t) && (r = ve(e), pe(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === Cc && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Ap:
				g(e, t, n, r);
				break;
			case jp:
				_(e, t, n, r);
				break;
			case Mp:
				e ?? v(t, n, r, o);
				break;
			case K:
				ie(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? x(e, t, n, r, i, a, o, s, c) : d & 6 ? ae(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, be);
		}
		u != null && i ? Jd(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && Jd(e.ref, null, a, e, !0);
	}, g = (e, t, n, i) => {
		if (e == null) r(t.el = s(t.children), n, i);
		else {
			let n = t.el = e.el;
			t.children !== e.children && l(n, t.children);
		}
	}, _ = (e, t, n, i) => {
		e == null ? r(t.el = c(t.children || ""), n, i) : t.el = e.el;
	}, v = (e, t, n, r) => {
		[e.el, e.anchor] = m(e.children, t, n, r, e.el, e.anchor);
	}, y = ({ el: e, anchor: t }, n, i) => {
		let a;
		for (; e && e !== t;) a = f(e), r(e, n, i), e = a;
		r(t, n, i);
	}, b = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, x = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) S(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), te(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, S = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && C(e.children, f, null, i, s, yp(e, c), l, d), _ && Dd(e, null, i, "created"), ee(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !Bc(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && Qp(p, i, e);
		}
		_ && Dd(e, null, i, "beforeMount");
		let v = xp(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[Op] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && G(() => {
			try {
				p && Qp(p, i, e), v && g.enter(f), _ && Dd(e, null, i, "mounted");
			} finally {}
		}, s);
	}, ee = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Dp(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				ee(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, C = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Yp(e[l]) : Jp(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, te = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || D, m = t.props || D, h;
		if (n && bp(n, !1), (h = m.onVnodeBeforeUpdate) && Qp(h, n, t, e), f && Dd(t, e, n, "beforeUpdate"), n && bp(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? ne(e.dynamicChildren, d, c, n, r, yp(t, i), o) : s || le(e, t, c, null, n, r, yp(t, i), o, !1), l > 0) {
			if (l & 16) re(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && re(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && G(() => {
			h && Qp(h, n, t, e), f && Dd(t, e, n, "updated");
		}, r);
	}, ne = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Ep(c), f = u && (c.type === K || !Bp(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, re = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== D) for (let o in t) !Bc(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (Bc(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, ie = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), C(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (ne(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && Sp(e, t, !0)) : le(e, t, n, f, a, o, c, l, u);
	}, ae = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : oe(t, n, r, i, a, o, c) : w(e, t, c);
	}, oe = (e, t, n, r, i, a, o) => {
		let s = e.component = nm(e, r, i);
		if (Zd(e) && (s.ctx.renderer = be), um(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, se, o, a), !e.el) {
				let r = s.subTree = Z(jp);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else se(s, e, t, n, i, a, o);
	}, w = (e, t, n) => {
		let r = t.component = e.component;
		if (Yf(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, ce(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, se = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = wp(e);
					if (n) {
						t && (t.el = c.el, ce(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? G(t, i) : l());
							};
							t.flags = 48, G(t, i);
						});
						return;
					}
				}
				let u = t, f;
				bp(e, !1), t ? (t.el = c.el, ce(e, t, o)) : t = c, n && Yc(n), (f = t.props && t.props.onVnodeBeforeUpdate) && Qp(f, s, t, c), bp(e, !0);
				let p = Gf(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || Ep(m)), ve(m), e, i, a), t.el = p.el, u === null && Qf(e, p.el), r && G(r, i), (f = t.props && t.props.onVnodeUpdated) && G(() => Qp(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Xd(t);
				if (bp(e, !1), l && Yc(l), !m && (o = c && c.onVnodeBeforeMount) && Qp(o, d, t), bp(e, !0), s && Se) {
					let t = () => {
						e.subTree = Gf(e), Se(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Gf(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && G(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					G(() => Qp(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Xd(d.vnode) && d.vnode.shapeFlag & 256) && e.a && G(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Sl(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => md(u), bp(e, !0), l();
	}, ce = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, rp(e, t.props, r, n), gp(e, t.children, n), Ll(), _d(e), Rl();
	}, le = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				de(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				ue(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && _e(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? de(l, f, n, r, i, a, o, s, c) : _e(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && C(f, n, r, i, a, o, s, c));
	}, ue = (e, t, n, r, i, a, o, s, c) => {
		e ||= Cc, t ||= Cc;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? Yp(t[f]) : Jp(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? _e(e, i, a, !0, !1, d) : C(t, n, r, i, a, o, s, c, d);
	}, de = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? Yp(t[l]) : Jp(t[l]);
			if (Bp(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? Yp(t[f]) : Jp(t[f]);
			if (Bp(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? Yp(t[l]) : Jp(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) pe(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? Yp(t[l]) : Jp(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, b = !1, x = 0, S = Array(y);
			for (l = 0; l < y; l++) S[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					pe(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (S[_ - m] === 0 && Bp(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? pe(r, i, a, !0) : (S[u - m] = l + 1, u >= x ? x = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let ee = b ? Cp(S) : Cc;
			for (_ = ee.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || Ep(f) : r;
				S[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== ee[_] ? fe(d, n, p, 2) : _--);
			}
		}
	}, fe = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) fe(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, be);
		else if (c === K) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) fe(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === Mp) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[zd] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), G(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[zd];
					s._isLeaving && s[zd](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, pe = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Ll(), Jd(s, null, n, e, !0), Rl()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !Xd(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Qp(_, t, e), u & 6) ge(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Dd(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, be, r) : l && !l.hasOnce && (a !== K || d > 0 && d & 64) ? _e(l, t, n, !1, !0) : (a === K && d & 384 || !i && u & 16) && _e(c, t, n), r && me(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && G(() => {
			_ && Qp(_, t, e), h && Dd(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, me = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === K;
		if (o && !a) {
			he(n, r);
			return;
		}
		if (t === Mp) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? Ud(e) : e, c = () => {
			o ? d(n) && he(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, he = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, ge = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Tp(c), Tp(l), r && Yc(r), i.stop(), a ? (a.flags |= 8, pe(o, e, t, n)) : o && (o.transition = e.vnode.transition, pe(o, e, t, n)), s && G(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, G(u, t);
	}, _e = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) pe(e[o], t, n, r, i);
	}, ve = (e) => {
		if (e.shapeFlag & 6) return ve(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[Ld];
		return n ? f(n) : t;
	}, ye = (e, t, n) => {
		bd(() => {
			e == null ? t._vnode && pe(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : tm());
	}, be = {
		p: h,
		um: pe,
		m: fe,
		r: me,
		mt: oe,
		mc: C,
		pc: le,
		pbc: ne,
		n: ve,
		o: e
	}, xe, Se;
	return t && ([xe, Se] = t(be)), {
		render: ye,
		hydrate: xe,
		createApp: Rf(ye, xe)
	};
}
function yp({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function bp({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function xp(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Sp(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (A(r) && A(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Yp(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Sp(t, a)), a.type === Ap && (a.patchFlag === -1 && (a = i[e] = Yp(a)), a.el = t.el), a.type === jp && !a.el && (a.el = t.el);
	}
}
function Cp(e) {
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
function wp(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : wp(t);
}
function Tp(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Ep(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return Ep(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? Ep(n.activeBranch) : null;
}
var Dp = (e) => e.__isSuspense, Op = /* @__PURE__ */ Symbol("_deferredEnter");
function kp(e, t) {
	t && t.pendingBranch ? A(e) ? t.effects.push(...e) : t.effects.push(e) : gd(e);
}
var K = /* @__PURE__ */ Symbol.for("v-fgt"), Ap = /* @__PURE__ */ Symbol.for("v-txt"), jp = /* @__PURE__ */ Symbol.for("v-cmt"), Mp = /* @__PURE__ */ Symbol.for("v-stc"), Np = [], q = null;
function J(e = !1) {
	Np.push(q = e ? null : []);
}
function Pp() {
	Np.pop(), q = Np[Np.length - 1] || null;
}
var Fp = 1;
function Ip(e, t = !1) {
	Fp += e, e < 0 && q && t && (q.hasOnce = !0);
}
function Lp(e) {
	return e.dynamicChildren = Fp > 0 ? q || Cc : null, Pp(), Fp > 0 && q && q.push(e), e;
}
function Y(e, t, n, r, i, a) {
	return Lp(X(e, t, n, r, i, a, !0));
}
function Rp(e, t, n, r, i) {
	return Lp(Z(e, t, n, r, i, !0));
}
function zp(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Bp(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Vp = ({ key: e }) => e ?? null, Hp = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : M(e) || /* @__PURE__ */ B(e) || j(e) ? {
	i: Cd,
	r: e,
	k: t,
	f: !!n
} : e);
function X(e, t = null, n = null, r = 0, i = null, a = e === K ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Vp(t),
		ref: t && Hp(t),
		scopeId: wd,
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
		ctx: Cd
	};
	return s ? (Xp(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= M(n) ? 8 : 16), Fp > 0 && !o && q && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && q.push(c), c;
}
var Z = Up;
function Up(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== hf || (e = jp), zp(e)) {
		let r = Gp(e, t, !0);
		return n && Xp(r, n), Fp > 0 && !a && q && (r.shapeFlag & 6 ? q[q.indexOf(e)] = r : q.push(r)), r.patchFlag = -2, r;
	}
	if (vm(e) && (e = e.__vccOpts), t) {
		t = Wp(t);
		let { class: e, style: n } = t;
		e && !M(e) && (t.class = al(e)), N(n) && (/* @__PURE__ */ Iu(n) && !A(n) && (n = O({}, n)), t.style = el(n));
	}
	let o = M(e) ? 1 : Dp(e) ? 128 : Rd(e) ? 64 : N(e) ? 4 : j(e) ? 2 : 0;
	return X(e, t, n, r, i, o, a, !0);
}
function Wp(e) {
	return e ? /* @__PURE__ */ Iu(e) ? O({}, e) : tp(e) ? O({}, e[mm] || e) : e : null;
}
function Gp(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Zp(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Vp(l),
		ref: t && t.ref ? n && a ? A(a) ? a.concat(Hp(t)) : [a, Hp(t)] : Hp(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== K ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && Gp(e.ssContent),
		ssFallback: e.ssFallback && Gp(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Hd(u, c.clone(u)), u;
}
function Kp(e = " ", t = 0) {
	return Z(Ap, null, e, t);
}
function qp(e = "", t = !1) {
	return t ? (J(), Rp(jp, null, e)) : Z(jp, null, e);
}
function Jp(e) {
	return e == null || typeof e == "boolean" ? Z(jp) : A(e) ? Z(K, null, e.slice()) : zp(e) ? Yp(e) : Z(Ap, null, String(e));
}
function Yp(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Gp(e);
}
function Xp(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (A(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Xp(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !tp(t) ? t._ctx = Cd : r === 3 && Cd && (Cd.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (j(t)) {
		if (r & 65) {
			Xp(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Cd
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Kp(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Zp(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = al([t.class, r.class]));
		else if (e === "style") t.style = el([t.style, r.style]);
		else if (Ec(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(A(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !Dc(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Qp(e, t, n, r = null) {
	rd(e, t, 7, [n, r]);
}
var $p = /* @__PURE__ */ If(), em = 0;
function tm() {
	return em;
}
function nm(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || $p, a = {
		uid: em++,
		vnode: e,
		type: r,
		parent: t,
		appContext: i,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new _l(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: t ? t.provides : Object.create(i.provides),
		ids: t ? t.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: sp(r, i),
		emitsOptions: Uf(r, i),
		emit: null,
		emitted: null,
		propsDefaults: D,
		inheritAttrs: r.inheritAttrs,
		ctx: D,
		data: D,
		props: D,
		attrs: D,
		slots: D,
		refs: D,
		setupState: D,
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = Vf.bind(null, a), e.ce && e.ce(a), a;
}
var Q = null, rm = () => Q || Cd, im, am;
{
	let e = $c(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	im = t("__VUE_INSTANCE_SETTERS__", (e) => Q = e), am = t("__VUE_SSR_SETTERS__", (e) => lm = e);
}
var om = (e) => {
	let t = Q;
	return im(e), e.scope.on(), () => {
		e.scope.off(), im(t);
	};
}, sm = () => {
	Q && Q.scope.off(), im(null);
};
function cm(e) {
	return e.vnode.shapeFlag & 4;
}
var lm = !1;
function um(e, t = !1, n = !1) {
	t && am(t);
	let { props: r, children: i } = e.vnode, a = cm(e);
	np(e, r, a, t), hp(e, i, n || t);
	let o = a ? dm(e, t) : void 0;
	return t && am(!1), o;
}
function dm(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, bf);
	let { setup: r } = n;
	if (r) {
		Ll();
		let n = e.setupContext = r.length > 1 ? gm(e) : null, i = om(e), a = nd(r, e, 0, [e.props, n]), o = Pc(a);
		if (Rl(), i(), (o || e.sp) && !Xd(e) && Gd(e), o) {
			if (a.then(sm, sm), t) return a.then((n) => {
				am(!0);
				try {
					fm(e, n, t);
				} finally {
					am(!1);
				}
			}).catch((t) => {
				id(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else fm(e, a, t);
	} else pm(e, t);
}
function fm(e, t, n) {
	j(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : N(t) && (e.setupState = Wu(t)), pm(e, n);
}
function pm(e, t, n) {
	let r = e.type;
	e.render ||= r.render || wc;
	{
		let t = om(e);
		Ll();
		try {
			Cf(e);
		} finally {
			Rl(), t();
		}
	}
}
var mm = /* @__PURE__ */ Symbol(), hm = { get(e, t) {
	return L(e, "get", ""), t === mm ? e : e[t];
} };
function gm(e) {
	return {
		attrs: new Proxy(e.attrs, hm),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function _m(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Wu(Lu(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in vf) return vf[n](e);
		},
		has(e, t) {
			return t in e || t in vf;
		}
	}) : e.proxy;
}
function vm(e) {
	return j(e) && "__vccOpts" in e;
}
var ym = (e, t) => /* @__PURE__ */ Yu(e, t, lm);
function bm(e, t, n) {
	try {
		Ip(-1);
		let r = arguments.length;
		return r === 2 ? N(t) && !A(t) ? zp(t) ? Z(e, null, [t]) : Z(e, t) : Z(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && zp(n) && (n = [n]), Z(e, t, n));
	} finally {
		Ip(1);
	}
}
var xm = "3.5.45", Sm = void 0, Cm = typeof window < "u" && window.trustedTypes;
if (Cm) try {
	Sm = /* @__PURE__ */ Cm.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var wm = Sm ? (e) => Sm.createHTML(e) : (e) => e, Tm = "http://www.w3.org/2000/svg", Em = "http://www.w3.org/1998/Math/MathML", Dm = typeof document < "u" ? document : null, Om = Dm && /* @__PURE__ */ Dm.createElement("template"), km = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? Dm.createElementNS(Tm, e) : t === "mathml" ? Dm.createElementNS(Em, e) : n ? Dm.createElement(e, { is: n }) : Dm.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => Dm.createTextNode(e),
	createComment: (e) => Dm.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => Dm.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Om.innerHTML = wm(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Om.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Am = /* @__PURE__ */ Symbol("_vtc");
function jm(e, t, n) {
	let r = e[Am];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Mm = /* @__PURE__ */ Symbol("_vod"), Nm = /* @__PURE__ */ Symbol("_vsh"), Pm = /* @__PURE__ */ Symbol(""), Fm = /(?:^|;)\s*display\s*:/;
function Im(e, t, n) {
	let r = e.style, i = M(n), a = !1;
	if (n && !i) {
		if (t) {
			if (M(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Rm(r, t, "");
			}
			else for (let e in t) n[e] ?? Rm(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Rm(r, i, "") : Hm(e, i, !M(t) && t ? t[i] : void 0, o) || Rm(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Pm];
			e && (n += ";" + e), r.cssText = n, a = Fm.test(n);
		}
	} else t && e.removeAttribute("style");
	Mm in e && (i && t === n || (e[Mm] = a ? r.display : ""), e[Nm] && (r.display = "none"));
}
var Lm = /\s*!important$/;
function Rm(e, t, n) {
	if (A(n)) n.forEach((n) => Rm(e, t, n));
	else if (n ??= "", t.startsWith("--")) Lm.test(n) ? e.setProperty(t, n.replace(Lm, ""), "important") : e.setProperty(t, n);
	else {
		let r = Vm(e, t);
		Lm.test(n) ? e.setProperty(Gc(r), n.replace(Lm, ""), "important") : e[r] = n;
	}
}
var zm = [
	"Webkit",
	"Moz",
	"ms"
], Bm = {};
function Vm(e, t) {
	let n = Bm[t];
	if (n) return n;
	let r = Uc(t);
	if (r !== "filter" && r in e) return Bm[t] = r;
	r = Kc(r);
	for (let n = 0; n < zm.length; n++) {
		let i = zm[n] + r;
		if (i in e) return Bm[t] = i;
	}
	return t;
}
function Hm(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && M(r) && n === r;
}
var Um = "http://www.w3.org/1999/xlink";
function Wm(e, t, n, r, i, a = ol(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Um, t.slice(6, t.length)) : e.setAttributeNS(Um, t, n) : n == null || a && !sl(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : Nc(n) ? String(n) : n);
}
function Gm(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? wm(n) : n);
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
		r === "boolean" ? n = sl(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Km(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function qm(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Jm = /* @__PURE__ */ Symbol("_vei");
function Ym(e, t, n, r, i = null) {
	let a = e[Jm] || (e[Jm] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Qm(t);
		r ? Km(e, n, a[t] = nh(r, i), s) : o && (qm(e, n, o, s), a[t] = void 0);
	}
}
var Xm = /(Once|Passive|Capture)$/, Zm = /^on:?(?:Once|Passive|Capture)$/;
function Qm(e) {
	let t, n;
	for (; (n = e.match(Xm)) && !Zm.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : Gc(e.slice(2)), t];
}
var $m = 0, eh = /* @__PURE__ */ Promise.resolve(), th = () => $m ||= (eh.then(() => $m = 0), Date.now());
function nh(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (A(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && rd(e, t, 5, a);
			}
		} else rd(r, t, 5, [e]);
	};
	return n.value = e, n.attached = th(), n;
}
var rh = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, ih = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? jm(e, r, o) : t === "style" ? Im(e, n, r) : Ec(t) ? Dc(t) || Ym(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : ah(e, t, r, o)) ? (Gm(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Wm(e, t, r, o, a, t !== "value")) : e._isVueCE && (oh(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !M(r))) ? Gm(e, Uc(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Wm(e, t, r, o));
};
function ah(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && rh(t) && j(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return rh(t) && M(n) ? !1 : t in e;
}
function oh(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = Uc(t);
	return Array.isArray(n) ? n.some((e) => Uc(e) === r) : Object.keys(n).some((e) => Uc(e) === r);
}
var sh = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return A(t) ? (e) => Yc(t, e) : t;
};
function ch(e) {
	e.target.composing = !0;
}
function lh(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var uh = /* @__PURE__ */ Symbol("_assign"), dh = /* @__PURE__ */ Symbol("_initialValue");
function fh(e, t, n) {
	return t && (e = e.trim()), n && (e = Zc(e)), e;
}
var $ = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[dh] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[dh] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[uh] = sh(i);
		let a = r || i.props && i.props.type === "number";
		Km(e, t ? "change" : "input", (t) => {
			t.target.composing || e[uh](fh(e.value, n, a));
		}), (n || a) && Km(e, "change", () => {
			e.value = fh(e.value, n, a);
		}), t || (Km(e, "compositionstart", ch), Km(e, "compositionend", lh), Km(e, "change", lh));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[dh];
		delete e[dh], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[uh](fh(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[uh] = sh(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? Zc(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, ph = {
	deep: !0,
	created(e, t, n) {
		e[uh] = sh(n), Km(e, "change", () => {
			let t = e._modelValue, n = vh(e), r = e.checked, i = e[uh];
			if (A(t)) {
				let e = pl(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (jc(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(yh(e, r));
		});
	},
	mounted: mh,
	beforeUpdate(e, t, n) {
		e[uh] = sh(n), mh(e, t, n);
	}
};
function mh(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (A(t)) i = pl(t, r.props.value) > -1;
	else if (jc(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = fl(t, yh(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var hh = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, Km(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? Zc(vh(e)) : vh(e)), r = e.multiple, i = r ? jc(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? A(i) ? t.slice() : t : i];
			try {
				e[uh](i);
			} finally {
				fd(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[uh] = sh(r);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		_h(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[uh] = sh(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && gh(t, r[1], r[0]) || _h(e, t, n);
	}
};
function gh(e, t, n) {
	if (!n || A(e)) return fl(e, t);
	if (jc(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function _h(e, t, n = !1) {
	let r = e.multiple, i = A(t);
	if (!r || i || jc(t)) {
		for (let a = 0, o = e.options.length; a < o; a++) {
			let o = e.options[a], s = vh(o);
			if (r) {
				if (i) {
					let e = typeof s;
					o.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(s)) : pl(t, s) > -1;
				} else o.selected = t.has(s) || n && typeof s == "string" && t.has(Zc(s));
			} else if (fl(vh(o), t)) {
				e.selectedIndex !== a && (e.selectedIndex = a);
				return;
			}
		}
		!r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function vh(e) {
	return "_value" in e ? e._value : e.value;
}
function yh(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var bh = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], xh = {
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
	exact: (e, t) => bh.some((n) => e[`${n}Key`] && !t.includes(n))
}, Sh = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = xh[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Ch = /* @__PURE__ */ O({ patchProp: ih }, km), wh;
function Th() {
	return wh ||= _p(Ch);
}
var Eh = ((...e) => {
	let t = Th().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Oh(e);
		if (!r) return;
		let i = t._component;
		j(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Dh(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Dh(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Oh(e) {
	return M(e) ? document.querySelector(e) : e;
}
// node_modules/pinia/dist/pinia.mjs
var kh = typeof window < "u", Ah, jh = (e) => Ah = e, Mh = Symbol();
function Nh(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var Ph;
(function(e) {
	e.direct = "direct", e.patchObject = "patch object", e.patchFunction = "patch function";
})(Ph ||= {});
var Fh = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function Ih(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function Lh(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		Hh(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function Rh(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function zh(e) {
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
var Bh = typeof navigator == "object" ? navigator : { userAgent: "" }, Vh = /Macintosh/.test(Bh.userAgent) && /AppleWebKit/.test(Bh.userAgent) && !/Safari/.test(Bh.userAgent), Hh = kh ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !Vh ? Uh : "msSaveOrOpenBlob" in Bh ? Wh : Gh : () => {};
function Uh(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? zh(r) : Rh(r.href) ? Lh(e, t, n) : (r.target = "_blank", zh(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		zh(r);
	}, 0));
}
function Wh(e, t = "download", n) {
	if (typeof e == "string") {
		if (Rh(e)) Lh(e, t, n);
		else {
			let t = document.createElement("a");
			t.href = e, t.target = "_blank", setTimeout(function() {
				zh(t);
			});
		}
	} else navigator.msSaveOrOpenBlob(Ih(e, n), t);
}
function Gh(e, t, n, r) {
	if (r ||= open("", "_blank"), r && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return Lh(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(Fh.HTMLElement)) || "safari" in Fh, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || Vh) && typeof FileReader < "u") {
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
var { assign: Kh } = Object;
function qh() {
	let e = vl(!0), t = e.run(() => /* @__PURE__ */ Bu({})), n = [], r = [], i = Lu({
		install(e) {
			jh(i), i._a = e, e.provide(Mh, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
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
var Jh = () => {};
function Yh(e, t, n, r = Jh) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && yl() && bl(i), i;
}
function Xh(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var Zh = (e) => e(), Qh = Symbol(), $h = Symbol();
function eg(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!t.hasOwnProperty(n)) continue;
		let r = t[n], i = e[n];
		e[n] = Nh(i) && Nh(r) && e.hasOwnProperty(n) && !/* @__PURE__ */ B(r) && !/* @__PURE__ */ Pu(r) ? eg(i, r) : r;
	}
	return e;
}
var tg = Symbol();
function ng(e) {
	return !Nh(e) || !Object.prototype.hasOwnProperty.call(e, tg);
}
var { assign: rg } = Object;
function ig(e) {
	return !!(/* @__PURE__ */ B(e) && e.effect);
}
function ag(e, t, n, r) {
	let { state: i, actions: a, getters: o } = t, s = n.state.value[e], c;
	function l() {
		return s || 
		/* istanbul ignore if */
		(n.state.value[e] = i ? i() : {}), rg(/* @__PURE__ */ Gu(n.state.value[e]), a, Object.keys(o || {}).reduce((t, r) => (t[r] = Lu(ym(() => {
			jh(n);
			let t = n._s.get(e);
			return o[r].call(t, t);
		})), t), {}));
	}
	return c = og(e, l, t, n, r, !0), c;
}
function og(e, t, n = {}, r, i, a) {
	let o, s = rg({ actions: {} }, n), c = { deep: !0 }, l, u, d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p, m = r.state.value[e];
	!a && !m && 
	/* istanbul ignore if */
	(r.state.value[e] = {});
	let h;
	function g(t) {
		let n;
		l = u = !1, typeof t == "function" ? (t(r.state.value[e]), n = {
			type: Ph.patchFunction,
			storeId: e,
			events: p
		}) : (eg(r.state.value[e], t), n = {
			type: Ph.patchObject,
			payload: t,
			storeId: e,
			events: p
		});
		let i = h = Symbol();
		fd().then(() => {
			h === i && (l = !0);
		}), u = !0, Xh(d, n, r.state.value[e]);
	}
	let _ = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			rg(e, t);
		});
	} : Jh;
	function v() {
		o.stop(), d.clear(), f.clear(), r._s.delete(e);
	}
	let y = (t, n = "") => {
		if (Qh in t) return t[$h] = n, t;
		let i = function() {
			jh(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
			function s(e) {
				a.add(e);
			}
			function c(e) {
				o.add(e);
			}
			Xh(f, {
				args: n,
				name: i[$h],
				store: b,
				after: s,
				onError: c
			});
			let l;
			try {
				l = t.apply(this && this.$id === e ? this : b, n);
			} catch (e) {
				throw Xh(o, e), e;
			}
			return l instanceof Promise ? l.then((e) => (Xh(a, e), e)).catch((e) => (Xh(o, e), Promise.reject(e))) : (Xh(a, l), l);
		};
		return i[Qh] = !0, i[$h] = n, i;
	}, b = /* @__PURE__ */ Au({
		_p: r,
		$id: e,
		$onAction: Yh.bind(null, f),
		$patch: g,
		$reset: _,
		$subscribe(t, n = {}) {
			let i = Yh(d, t, n.detached, () => a()), a = o.run(() => Nd(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? u : l) && t({
					storeId: e,
					type: Ph.direct,
					events: p
				}, r);
			}, rg({}, c, n)));
			return i;
		},
		$dispose: v
	});
	r._s.set(e, b);
	let x = (r._a && r._a.runWithContext || Zh)(() => r._e.run(() => (o = vl()).run(() => t({ action: y }))));
	for (let t in x) {
		let n = x[t];
		/* @__PURE__ */ B(n) && !ig(n) || /* @__PURE__ */ Pu(n) ? a || (m && ng(n) && (/* @__PURE__ */ B(n) ? n.value = m[t] : eg(n, m[t])), r.state.value[e][t] = n) : typeof n == "function" && (x[t] = y(n, t), s.actions[t] = n);
	}
	return rg(b, x), rg(/* @__PURE__ */ z(b), x), Object.defineProperty(b, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			g((t) => {
				rg(t, e);
			});
		}
	}), r._p.forEach((e) => {
		rg(b, o.run(() => e({
			store: b,
			app: r._a,
			pinia: r,
			options: s
		})));
	}), m && a && n.hydrate && n.hydrate(b.$state, m), l = !0, u = !0, b;
}
function sg(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = Ad();
		return n ||= o ? kd(Mh, null) : null, n && jh(n), n = Ah, n._s.has(e) || (i ? og(e, t, r, n) : ag(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}
// src/module/apps/unit-manager/state/unit-manager-store.ts
var cg = sg("unit-manager", () => {
	let e = /* @__PURE__ */ Bu(), t = /* @__PURE__ */ Bu(""), n = /* @__PURE__ */ Bu(!1), r = /* @__PURE__ */ Bu([]), i = /* @__PURE__ */ Au({
		army: "",
		baseFillColor: g,
		baseOutlineColor: _,
		imageOffsetX: 0,
		imageOffsetY: 0,
		individualTokenRotation: 180,
		individualTokenScale: f,
		sourceAttacks: 1,
		sourceMovement: 4,
		sourceSize: "avg",
		sourceWounds: 1,
		startingIndividuals: 1
	}), a = ym(() => e.value ? e.value.currentWounds / e.value.maximumWounds * 100 : 0);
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
}), lg = { "aria-labelledby": "unit-attached-characters" }, ug = {
	key: 0,
	class: "hint"
}, dg = { class: "wide" }, fg = ["for"], pg = [
	"id",
	"value",
	"onChange"
], mg = ["for"], hg = [
	"id",
	"max",
	"value",
	"onChange"
], gg = ["for"], _g = ["id", "onUpdate:modelValue"], vg = ["disabled", "value"], yg = {
	key: 0,
	class: "hint"
}, bg = ["disabled", "onClick"], xg = {
	key: 1,
	class: "actions"
}, Sg = ["disabled"], Cg = /*@__PURE__*/ Wd({
	__name: "UnitAttachmentsSection",
	props: {
		detachCharacter: { type: Function },
		saveAttachments: { type: Function }
	},
	setup(e) {
		let t = e, i = cg(), a = ym(() => v[i.unit?.source.size ?? "avg"]);
		function o(e) {
			return Math.floor(e / a.value) + 1;
		}
		function s(e) {
			return e % a.value + 1;
		}
		function c(e, t, n) {
			let r = i.attachments[e];
			if (!r || !Number.isFinite(t) || !Number.isFinite(n)) return;
			let o = Math.min(Math.max(Math.floor(n), 1), a.value);
			r.slot = (Math.max(Math.floor(t), 1) - 1) * a.value + o - 1;
		}
		async function l(e) {
			i.saving = !0, i.error = "";
			try {
				i.setAttachments(await e());
			} catch (e) {
				i.error = e instanceof Error ? e.message : String(e);
			} finally {
				i.saving = !1;
			}
		}
		function u() {
			return l(() => t.saveAttachments(i.attachments));
		}
		function d(e) {
			return l(() => t.detachCharacter(e));
		}
		return (e, t) => (J(), Y("section", lg, [
			t[0] ||= X("h2", { id: "unit-attached-characters" }, "Attached characters", -1),
			V(i).attachments.length === 0 ? (J(), Y("p", ug, " To attach a character, target this Unit's token, select the character's token, and use Attach to targeted Unit in its Token HUD. ")) : qp("", !0),
			(J(!0), Y(K, null, gf(V(i).attachments, (e, t) => (J(), Y("div", {
				key: e.tokenId,
				class: "fields"
			}, [X("fieldset", dg, [
				X("legend", null, P(e.name), 1),
				X("label", { for: `unit-attached-rank-${t}` }, "Rank", 8, fg),
				X("input", {
					id: `unit-attached-rank-${t}`,
					min: "1",
					step: "1",
					type: "number",
					value: o(e.slot),
					onChange: (n) => c(t, Number(n.target.value), s(e.slot))
				}, null, 40, pg),
				X("label", { for: `unit-attached-file-${t}` }, "File (from the left)", 8, mg),
				X("input", {
					id: `unit-attached-file-${t}`,
					max: a.value,
					min: "1",
					step: "1",
					type: "number",
					value: s(e.slot),
					onChange: (n) => c(t, o(e.slot), Number(n.target.value))
				}, null, 40, hg),
				X("label", { for: `unit-attached-role-${t}` }, "Role", 8, gg),
				U(X("select", {
					id: `unit-attached-role-${t}`,
					"onUpdate:modelValue": (t) => e.role = t
				}, [(J(!0), Y(K, null, gf(V(n), (t) => (J(), Y("option", {
					key: t,
					disabled: t !== "none" && !e.canTakeRole,
					value: t
				}, P(V(r)[t]), 9, vg))), 128))], 8, _g), [[hh, e.role]]),
				e.canTakeRole ? qp("", !0) : (J(), Y("p", yg, " Command roles need at least one advance in Language (Battle). ")),
				X("button", {
					disabled: V(i).saving,
					type: "button",
					onClick: (t) => d(e.tokenId)
				}, " Detach ", 8, bg)
			])]))), 128)),
			V(i).attachments.length > 0 ? (J(), Y("div", xg, [X("button", {
				disabled: V(i).saving,
				type: "button",
				onClick: u
			}, " Save attached characters ", 8, Sg)])) : qp("", !0)
		]));
	}
}), wg = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Tg = /*#__PURE__*/ wg(Cg, [["__scopeId", "data-v-0422202b"]]), Eg = { "aria-labelledby": "unit-attack-sources" }, Dg = { class: "wide" }, Og = ["for"], kg = ["id", "onUpdate:modelValue"], Ag = ["for"], jg = ["id", "onUpdate:modelValue"], Mg = ["value"], Ng = ["for"], Pg = ["id", "onUpdate:modelValue"], Fg = ["for"], Ig = ["id", "onUpdate:modelValue"], Lg = { class: "checkbox" }, Rg = ["onUpdate:modelValue"], zg = ["disabled", "onClick"], Bg = {
	key: 0,
	class: "suggestions"
}, Vg = ["disabled", "onClick"], Hg = { class: "actions" }, Ug = ["disabled"], Wg = ["disabled"], Gg = /*#__PURE__*/ wg(/* @__PURE__ */ Wd({
	__name: "UnitAttackSourcesSection",
	props: {
		attackChoices: {},
		initialAttackSources: {},
		saveAttackSources: { type: Function },
		suggestAttackSources: { type: Function }
	},
	setup(e) {
		let t = e, n = cg(), r = /* @__PURE__ */ Bu(t.initialAttackSources.map((e) => ({ ...e }))), i = ym(() => t.suggestAttackSources(r.value));
		function a() {
			return `attack${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
		}
		function o(e) {
			r.value.push({
				advantageCost: !1,
				label: "Extra attack",
				models: "contact",
				perModel: 1,
				use: "mainHand",
				...e,
				id: a()
			});
		}
		function s(e) {
			r.value.splice(e, 1);
		}
		async function c() {
			n.saving = !0, n.error = "";
			try {
				r.value = (await t.saveAttackSources(r.value)).map((e) => ({ ...e }));
			} catch (e) {
				n.error = e instanceof Error ? e.message : String(e);
			} finally {
				n.saving = !1;
			}
		}
		return (t, a) => (J(), Y("section", Eg, [
			a[3] ||= X("h2", { id: "unit-attack-sources" }, "Attacks", -1),
			a[4] ||= X("p", { class: "hint" }, " Each attack gets its own roll dialog in an Attack Pool, so its own bonuses apply only to its dice. Extra attacks come from the models in contact. An attack that costs Advantage spends 1 of the Unit's Advantage when it is rolled. Attacks with a ranged weapon or trait are shooting: when a Unit has both kinds, Attack Pool asks whether it fights or shoots. ", -1),
			(J(!0), Y(K, null, gf(r.value, (t, r) => (J(), Y("div", {
				key: t.id,
				class: "fields"
			}, [X("fieldset", Dg, [
				X("legend", null, P(t.label || "Attack"), 1),
				X("label", { for: `unit-attack-label-${r}` }, "Name", 8, Og),
				U(X("input", {
					id: `unit-attack-label-${r}`,
					"onUpdate:modelValue": (e) => t.label = e,
					maxlength: "60",
					type: "text"
				}, null, 8, kg), [[$, t.label]]),
				X("label", { for: `unit-attack-use-${r}` }, "Rolls with", 8, Ag),
				U(X("select", {
					id: `unit-attack-use-${r}`,
					"onUpdate:modelValue": (e) => t.use = e
				}, [(J(!0), Y(K, null, gf(e.attackChoices, (e) => (J(), Y("option", {
					key: e.value,
					value: e.value
				}, P(e.label), 9, Mg))), 128))], 8, jg), [[hh, t.use]]),
				X("label", { for: `unit-attack-models-${r}` }, "Made by", 8, Ng),
				U(X("select", {
					id: `unit-attack-models-${r}`,
					"onUpdate:modelValue": (e) => t.models = e
				}, [...a[1] ||= [
					X("option", { value: "contact" }, "Each model in contact", -1),
					X("option", { value: "supporting" }, "Each supporting model", -1),
					X("option", { value: "frontRanks" }, "Each model in the front two ranks (shooting)", -1)
				]], 8, Pg), [[hh, t.models]]),
				X("label", { for: `unit-attack-per-${r}` }, "Attacks each", 8, Fg),
				U(X("input", {
					id: `unit-attack-per-${r}`,
					"onUpdate:modelValue": (e) => t.perModel = e,
					min: "1",
					step: "1",
					type: "number"
				}, null, 8, Ig), [[
					$,
					t.perModel,
					void 0,
					{ number: !0 }
				]]),
				X("label", Lg, [U(X("input", {
					"onUpdate:modelValue": (e) => t.advantageCost = e,
					type: "checkbox"
				}, null, 8, Rg), [[ph, t.advantageCost]]), a[2] ||= Kp(" Costs 1 Advantage ", -1)]),
				X("button", {
					disabled: V(n).saving,
					type: "button",
					onClick: (e) => s(r)
				}, " Remove ", 8, zg)
			])]))), 128)),
			i.value.length > 0 ? (J(), Y("ul", Bg, [(J(!0), Y(K, null, gf(i.value, (e) => (J(), Y("li", { key: e.reason }, [X("span", null, P(e.reason), 1), X("button", {
				disabled: V(n).saving,
				type: "button",
				onClick: (t) => o(e.source)
			}, " Add ", 8, Vg)]))), 128))])) : qp("", !0),
			X("div", Hg, [X("button", {
				disabled: V(n).saving,
				type: "button",
				onClick: a[0] ||= (e) => o()
			}, "Add attack", 8, Ug), X("button", {
				disabled: V(n).saving,
				type: "button",
				onClick: c
			}, "Save attacks", 8, Wg)])
		]));
	}
}), [["__scopeId", "data-v-afdfa73c"]]), Kg = {
	key: 0,
	class: "status error",
	role: "alert"
}, qg = {
	key: 1,
	class: "status error",
	role: "alert"
}, Jg = { class: "stats" }, Yg = { class: "value" }, Xg = { class: "value" }, Zg = { class: "value" }, Qg = { key: 0 }, $g = { key: 1 }, e_ = { "aria-labelledby": "unit-current-formation" }, t_ = { class: "stats" }, n_ = { class: "value" }, r_ = { class: "value" }, i_ = { class: "value" }, a_ = ["value"], o_ = { "aria-labelledby": "unit-source-values" }, s_ = { class: "fields" }, c_ = { class: "wide" }, l_ = { id: "unit-known-armies" }, u_ = ["value"], d_ = ["value"], f_ = { class: "wide" }, p_ = { class: "range" }, m_ = [
	"max",
	"min",
	"step"
], h_ = ["max", "min"], g_ = ["max", "min"], __ = { class: "actions" }, v_ = ["disabled"], y_ = /*#__PURE__*/ wg(/* @__PURE__ */ Wd({
	__name: "UnitManagerApp",
	props: {
		actorName: {},
		attackChoices: {},
		initialAttackSources: {},
		saveAttackSources: { type: Function },
		suggestAttackSources: { type: Function },
		initialAttachments: {},
		knownArmies: {},
		initialState: {},
		detachCharacter: { type: Function },
		saveAttachments: { type: Function },
		save: { type: Function }
	},
	setup(e) {
		let t = e, n = cg();
		n.initialize(t.initialState), n.setAttachments(t.initialAttachments);
		let r = Object.entries(y), i = ym(() => n.unit), a = ym(() => Math.round(n.configuration.individualTokenScale * 100));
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
		return (t, s) => i.value ? (J(), Y("form", {
			key: 0,
			class: "unit-manager",
			onSubmit: Sh(o, ["prevent"])
		}, [
			X("header", null, [X("h1", null, P(e.actorName) + " Unit", 1), s[12] ||= X("p", { class: "hint" }, " Current values respond to Wounds. Source values remain fixed until you save changes here. ", -1)]),
			i.value.destroyed ? (J(), Y("p", Kg, " This Unit has no remaining individuals and is destroyed. ")) : qp("", !0),
			V(n).error ? (J(), Y("p", qg, P(V(n).error), 1)) : qp("", !0),
			X("dl", Jg, [
				X("div", null, [
					s[13] ||= X("dt", null, "Individuals", -1),
					X("dd", Yg, P(i.value.currentIndividuals), 1),
					X("dd", null, "of " + P(i.value.source.startingIndividuals), 1)
				]),
				X("div", null, [
					s[14] ||= X("dt", null, "Ranks", -1),
					X("dd", Xg, P(i.value.ranks), 1),
					X("dd", null, P(i.value.rankIncrement) + " individuals each", 1)
				]),
				X("div", null, [
					s[15] ||= X("dt", null, "Attacks", -1),
					X("dd", Zg, P(i.value.attacks), 1),
					i.value.rankBonusCancelled ? (J(), Y("dd", Qg, "Rank bonus cancelled by a flank or rear attack")) : (J(), Y("dd", $g, " +" + P(i.value.rankBonus) + " to attacks (" + P(i.value.extraFullRanks) + " full extra ranks) ", 1))
				])
			]),
			X("section", e_, [
				s[19] ||= X("h2", { id: "unit-current-formation" }, "Current formation", -1),
				X("dl", t_, [
					X("div", null, [s[16] ||= X("dt", null, "Wounds", -1), X("dd", n_, P(i.value.currentWounds) + " / " + P(i.value.maximumWounds), 1)]),
					X("div", null, [s[17] ||= X("dt", null, "Unit Size", -1), X("dd", r_, P(V(y)[i.value.size]), 1)]),
					X("div", null, [s[18] ||= X("dt", null, "Turning Cost", -1), X("dd", i_, P(i.value.turningCost) + " Movement", 1)])
				]),
				X("progress", {
					"aria-label": "Wounds",
					max: 100,
					value: V(n).woundPercentage
				}, null, 8, a_),
				s[20] ||= X("p", { class: "hint" }, " Change current Wounds on the actor sheet. A normal 180° turn costs twice the displayed Turning Cost; Directed Manoeuvre can reduce it to one cost. Movement spending, manoeuvre Tests, and Attacks used remain manual. ", -1)
			]),
			Z(Gg, {
				"attack-choices": e.attackChoices,
				"initial-attack-sources": e.initialAttackSources,
				"save-attack-sources": e.saveAttackSources,
				"suggest-attack-sources": e.suggestAttackSources
			}, null, 8, [
				"attack-choices",
				"initial-attack-sources",
				"save-attack-sources",
				"suggest-attack-sources"
			]),
			Z(Tg, {
				"detach-character": e.detachCharacter,
				"save-attachments": e.saveAttachments
			}, null, 8, ["detach-character", "save-attachments"]),
			X("section", o_, [
				s[41] ||= X("h2", { id: "unit-source-values" }, "Recorded source values", -1),
				X("div", s_, [
					X("fieldset", c_, [
						s[21] ||= X("legend", null, "Army", -1),
						U(X("input", {
							"onUpdate:modelValue": s[0] ||= (e) => V(n).configuration.army = e,
							"aria-label": "Army",
							list: "unit-known-armies",
							maxlength: "60",
							placeholder: "Unassigned",
							type: "text"
						}, null, 512), [[$, V(n).configuration.army]]),
						X("datalist", l_, [(J(!0), Y(K, null, gf(e.knownArmies, (e) => (J(), Y("option", {
							key: e,
							value: e
						}, null, 8, u_))), 128))]),
						s[22] ||= X("p", { class: "hint" }, " Units in the same army, and their attached characters, share one initiative slot. Type a new name to start another army; any number of armies can take part. ", -1)
					]),
					X("fieldset", null, [s[23] ||= X("legend", null, "Starting individuals", -1), U(X("input", {
						"onUpdate:modelValue": s[1] ||= (e) => V(n).configuration.startingIndividuals = e,
						"aria-label": "Starting individuals",
						min: "1",
						required: "",
						step: "1",
						type: "number"
					}, null, 512), [[
						$,
						V(n).configuration.startingIndividuals,
						void 0,
						{ number: !0 }
					]])]),
					X("fieldset", null, [s[24] ||= X("legend", null, "Source Size", -1), U(X("select", {
						"onUpdate:modelValue": s[2] ||= (e) => V(n).configuration.sourceSize = e,
						"aria-label": "Source Size"
					}, [(J(!0), Y(K, null, gf(V(r), ([e, t]) => (J(), Y("option", {
						key: e,
						value: e
					}, P(t), 9, d_))), 128))], 512), [[hh, V(n).configuration.sourceSize]])]),
					X("fieldset", null, [s[25] ||= X("legend", null, "Source Wounds", -1), U(X("input", {
						"onUpdate:modelValue": s[3] ||= (e) => V(n).configuration.sourceWounds = e,
						"aria-label": "Source Wounds",
						min: "0.01",
						required: "",
						step: "any",
						type: "number"
					}, null, 512), [[
						$,
						V(n).configuration.sourceWounds,
						void 0,
						{ number: !0 }
					]])]),
					X("fieldset", null, [
						s[26] ||= X("legend", null, "Source Attacks", -1),
						U(X("input", {
							"onUpdate:modelValue": s[4] ||= (e) => V(n).configuration.sourceAttacks = e,
							"aria-label": "Source Attacks",
							min: "1",
							required: "",
							step: "1",
							type: "number"
						}, null, 512), [[
							$,
							V(n).configuration.sourceAttacks,
							void 0,
							{ number: !0 }
						]]),
						s[27] ||= X("p", { class: "hint" }, " WFRP has no native Attacks field, so Unit records it here. The default attacks above use it; configured attacks set their own. ", -1)
					]),
					X("fieldset", null, [s[28] ||= X("legend", null, "Source Movement", -1), U(X("input", {
						"onUpdate:modelValue": s[5] ||= (e) => V(n).configuration.sourceMovement = e,
						"aria-label": "Source Movement",
						min: "0",
						required: "",
						step: "any",
						type: "number"
					}, null, 512), [[
						$,
						V(n).configuration.sourceMovement,
						void 0,
						{ number: !0 }
					]])]),
					X("fieldset", null, [
						s[29] ||= X("legend", null, "Individual image orientation", -1),
						s[30] ||= X("label", { for: "unit-individual-token-rotation" }, "Starting rotation of images (degrees)", -1),
						U(X("input", {
							id: "unit-individual-token-rotation",
							"onUpdate:modelValue": s[6] ||= (e) => V(n).configuration.individualTokenRotation = e,
							required: "",
							step: "1",
							type: "number"
						}, null, 512), [[
							$,
							V(n).configuration.individualTokenRotation,
							void 0,
							{ number: !0 }
						]]),
						s[31] ||= X("p", { class: "hint" }, " Positive values rotate clockwise. 0° preserves the source art; 180° turns downward-facing art toward the Unit’s front. ", -1)
					]),
					X("fieldset", f_, [
						s[32] ||= X("legend", null, "Individual token scale", -1),
						X("div", p_, [U(X("input", {
							"onUpdate:modelValue": s[7] ||= (e) => V(n).configuration.individualTokenScale = e,
							"aria-label": "Individual token scale",
							max: V(m),
							min: V(p),
							step: V(h),
							type: "range"
						}, null, 8, m_), [[
							$,
							V(n).configuration.individualTokenScale,
							void 0,
							{ number: !0 }
						]]), X("output", null, P(a.value) + "%", 1)]),
						s[33] ||= X("p", { class: "hint" }, " 100% matches the source token’s recorded grid scale; 50% matches one packed base. Increase it for larger, overlapping individuals; decrease it for a clearer formation. ", -1)
					]),
					X("fieldset", null, [
						s[34] ||= X("legend", null, "Image offset", -1),
						s[35] ||= X("label", { for: "unit-image-offset-x" }, "Right (bases)", -1),
						U(X("input", {
							id: "unit-image-offset-x",
							"onUpdate:modelValue": s[8] ||= (e) => V(n).configuration.imageOffsetX = e,
							max: V(2),
							min: V(-2),
							required: "",
							step: "0.05",
							type: "number"
						}, null, 8, h_), [[
							$,
							V(n).configuration.imageOffsetX,
							void 0,
							{ number: !0 }
						]]),
						s[36] ||= X("label", { for: "unit-image-offset-y" }, "Back (bases)", -1),
						U(X("input", {
							id: "unit-image-offset-y",
							"onUpdate:modelValue": s[9] ||= (e) => V(n).configuration.imageOffsetY = e,
							max: V(2),
							min: V(-2),
							required: "",
							step: "0.05",
							type: "number"
						}, null, 8, g_), [[
							$,
							V(n).configuration.imageOffsetY,
							void 0,
							{ number: !0 }
						]]),
						s[37] ||= X("p", { class: "hint" }, " Moves each image away from the centre of its base. Negative values move it left or forward. ", -1)
					]),
					X("fieldset", null, [
						s[38] ||= X("legend", null, "Base colours", -1),
						s[39] ||= X("label", { for: "unit-base-fill" }, "Fill", -1),
						U(X("input", {
							id: "unit-base-fill",
							"onUpdate:modelValue": s[10] ||= (e) => V(n).configuration.baseFillColor = e,
							required: "",
							type: "color"
						}, null, 512), [[$, V(n).configuration.baseFillColor]]),
						s[40] ||= X("label", { for: "unit-base-outline" }, "Outline", -1),
						U(X("input", {
							id: "unit-base-outline",
							"onUpdate:modelValue": s[11] ||= (e) => V(n).configuration.baseOutlineColor = e,
							required: "",
							type: "color"
						}, null, 512), [[$, V(n).configuration.baseOutlineColor]])
					])
				]),
				X("div", __, [X("button", { disabled: V(n).saving }, P(V(n).saving ? "Saving…" : "Save Unit"), 9, v_)])
			])
		], 32)) : qp("", !0);
	}
}), [["__scopeId", "data-v-a28f5720"]]), b_ = class {
	#e;
	#t;
	#n = /* @__PURE__ */ ju({});
	root() {
		return this.#t || (this.#t = document.createElement("div"), this.#t.classList.add("fvtt-wfrp-drowsy-content-root")), this.#t;
	}
	render(e, t, n) {
		for (let e of Object.keys(this.#n)) e in n || delete this.#n[e];
		Object.assign(this.#n, n), this.#e || (e.classList.add("fvtt-wfrp-drowsy-content-app"), e.replaceChildren(this.root()), this.#e = Eh({ render: () => bm(t, { ...this.#n }) }), this.#e.use(qh()), this.#e.mount(this.root()));
	}
	unmount() {
		this.#e?.unmount(), this.#e = void 0, this.#t = void 0;
	}
}, x_ = class extends foundry.applications.api.ApplicationV2 {
	#e = new b_();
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
// src/module/wfrp/unit/save-configuration.ts
async function S_(e, t) {
	let n = ds(t);
	if (n.length > 0) throw Error(n.join(" "));
	let r = Me(e);
	if (!r) throw Error(`${e.name} does not have a Unit trait.`);
	let i = Ae(r), a = T(e);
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
	}, s = t.sourceWounds * t.startingIndividuals, c = fs(a.maximumWounds, e.system.status.wounds.value, s);
	await r.update({
		[we]: o,
		"system.specification.value": String(t.startingIndividuals)
	}, { [Ee]: !0 }), await e.update({
		"system.status.wounds.max": s,
		"system.status.wounds.value": c
	}, { [De]: !0 });
	let l = T(e);
	if (!l) throw Error(`Could not prepare ${e.name}'s updated Unit state.`);
	return await Os(e), await Bs(e), l;
}
// src/module/apps/unit-manager/view/UnitManagementApplication.ts
var C_ = class extends x_ {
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
		return y_;
	}
	getVueProps() {
		let e = T(this.#e);
		if (!e) throw Error(`${this.#e.name} does not have an initialized Unit trait.`);
		return {
			actorName: this.#e.name,
			attackChoices: Bt(this.#e),
			initialAttackSources: It(this.#e),
			saveAttackSources: (e) => zt(this.#e, e),
			suggestAttackSources: (e) => Vt(this.#e, e),
			detachCharacter: async (e) => (await Je(this.#e, e), Ze(this.#e)),
			initialAttachments: Ze(this.#e),
			knownArmies: Vo(),
			initialState: e,
			saveAttachments: (e) => Xe(this.#e, e),
			save: (e) => S_(this.#e, e)
		};
	}
};
// src/module/wfrp/unit/actor-sheet.ts
function w_(e, t) {
	let n = class extends e {
		static DEFAULT_OPTIONS = {
			actions: {
				killIndividual: this.killIndividual,
				manageUnit: this.manageUnit,
				attackPool: this.attackPool,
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
				...xc(T(this.actor)),
				broken: dr(this.actor),
				musician: yr(this.actor, "musician")?.name,
				musicianBanked: Ar(this.actor)
			}, t;
		}
		static async manageUnit() {
			await new C_(this.actor).render(!0);
		}
		static async toggleFlankAttack() {
			let e = T(this.actor);
			await ve(this.actor, "flank", !e?.attackedFrom.flank);
		}
		static async toggleRearAttack() {
			let e = T(this.actor);
			await ve(this.actor, "rear", !e?.attackedFrom.rear);
		}
		static async attackPool() {
			await E_(() => Zn(this.actor));
		}
		static async playMusic() {
			await E_(() => jr(this.actor));
		}
		static async passMusicAdvantage() {
			await E_(() => Mr(this.actor));
		}
		static async breakTest() {
			await E_(() => br(this.actor));
		}
		static async killIndividual() {
			await T_(this.actor, -1);
		}
		static async reviveIndividual() {
			await T_(this.actor, 1);
		}
	};
	return Object.defineProperty(n, "name", {
		configurable: !0,
		value: t
	}), n;
}
async function T_(e, t) {
	let n = T(e);
	if (!n) return;
	let r = bc(n.currentWounds, n.source.wounds, n.maximumWounds, t);
	r !== n.currentWounds && (await e.update({ "system.status.wounds.value": r }), await Bs(e));
}
async function E_(e) {
	try {
		await e();
	} catch (e) {
		ui.notifications.error(e instanceof Error ? e.message : String(e));
	}
}
// src/module/wfrp/unit/register-sheets.ts
function D_() {
	if (!game) throw Error("Cannot register Unit sheets before the game runtime is available.");
	let t = game, n = foundry.applications.apps.DocumentSheetConfig, r = CONFIG.Actor.documentClass;
	n.registerSheet(r, e, w_(t.wfrp4e.apps.ActorSheetWFRP4eCreature, "DrowsyUnitCreatureSheet"), {
		label: "Unit Creature Sheet",
		makeDefault: !1,
		types: ["creature"]
	}), n.registerSheet(r, e, w_(t.wfrp4e.apps.ActorSheetWFRP4eNPC, "DrowsyUnitNpcSheet"), {
		label: "Unit NPC Sheet",
		makeDefault: !1,
		types: ["npc"]
	});
}
// src/module/functions/war-machines/scatter.ts
var O_ = [
	20,
	12,
	10,
	8,
	6,
	4,
	0
];
function k_(e) {
	let t = e.succeeded ? 1 + Math.min(Math.floor(Math.max(e.sl, 0) / 2), 5) : 0, n = e.accuracy === "accurate" ? 1 : e.accuracy === "imprecise" ? -1 : 0;
	return O_[Math.min(Math.max(t + n, 0), O_.length - 1)];
}
function A_(e) {
	return e === 0 ? "an exact hit" : `d${e} × 2 yards`;
}
function j_(e) {
	let t = Math.atan2(e.aim.y - e.machine.y, e.aim.x - e.machine.x) + e.hour % 12 * Math.PI / 6, n = si(e.yards, e.grid);
	return {
		x: e.aim.x + Math.cos(t) * n,
		y: e.aim.y + Math.sin(t) * n
	};
}
function M_(e) {
	return j_({
		...e,
		hour: 12
	});
}
function N_(e) {
	let t = e.aim.x - e.machine.x, n = e.aim.y - e.machine.y, r = e.landing.x - e.machine.x, i = e.landing.y - e.machine.y;
	return t * r + n * i < 0;
}
function P_(e, t, n = {
	perModel: 3,
	perYard: 1
}) {
	let r = e;
	return t.map((e, t) => {
		t > 0 && (r -= Math.max(e.gapYards, 0) * n.perYard);
		let i = [];
		for (let t = 0; t < e.struck && r > 0; t++) i.push(r), r -= n.perModel;
		return i;
	});
}
// src/module/wfrp/war-machines/cards.ts
function F_(t, n) {
	let r = t.flags[e];
	return typeof r == "object" && r ? r[n] : void 0;
}
async function I_(t, n, r, i) {
	await foundry.documents.ChatMessage.create({
		content: r,
		flags: { [e]: { [t]: n } },
		speaker: { alias: i }
	});
}
async function L_(t, n, r, i) {
	await t.update({
		content: i,
		[`flags.${e}.${n}`]: r
	});
}
async function R_(e, t) {
	await foundry.documents.ChatMessage.create({
		content: e,
		speaker: { alias: t }
	});
}
function z_(e) {
	if (!game.user?.isGM && !e.isAuthor) throw Error("Only the GM or the player who fired can take this step.");
}
async function B_(e) {
	try {
		await e();
	} catch (e) {
		ui.notifications.error(e instanceof Error ? e.message : String(e));
	}
}
async function V_(e) {
	let t = foundry.dice.Roll, n = new t(e);
	await n.evaluate();
	let r = game;
	return await r.dice3d?.showForRoll(n, r.user, !0), {
		dice: n.dice.flatMap((e) => e.results.map((e) => e.result)),
		total: n.total
	};
}
function H_(e) {
	return foundry.utils.escapeHTML(e);
}
function U_(e) {
	return foundry.utils.fromUuidSync(e);
}
// src/module/functions/war-machines/models-under.ts
function W_(e) {
	let t = Math.max(Math.floor(e.individuals), 0), n = t > 0 ? e.reservedSlots : [], r = t + n.length, i = new Set(s(n, r)), a = e.rotationDegrees * Math.PI / 180, o = Math.cos(a), c = Math.sin(a);
	return Le(r, Math.max(Math.floor(e.rankWidth), 1), e.baseSide).filter((e, t) => !i.has(t)).map((t) => {
		let n = t.x * e.gridSize, r = t.y * e.gridSize;
		return {
			x: e.center.x + n * o - r * c,
			y: e.center.y + n * c + r * o
		};
	});
}
function G_(e) {
	let t = [];
	for (let n = 0; n <= 4; n++) for (let r = 0; r <= 4; r++) t.push({
		x: e.x + e.width * r / 4,
		y: e.y + e.height * n / 4
	});
	return t;
}
// src/module/wfrp/war-machines/region-geometry.ts
function K_() {
	let e = globalThis.canvas?.scene;
	if (!e) throw Error("Open the scene the shot landed on.");
	return e;
}
function q_(e) {
	let t = K_();
	return e.flatMap((e) => {
		let n = t.regions.get(e);
		return n ? [n] : [];
	});
}
function J_(e, t) {
	let n = K_(), r = [];
	for (let i of n.tokens.contents) {
		let a = i.object;
		if (!a || !i.actor || t && X_(a.bounds, t) || T(i.actor)?.destroyed) continue;
		let o = Y_(i, n.grid.size), s = o ?? G_(a.bounds), c = [], l = 0;
		for (let t of e) {
			let e = s.filter((e) => t.testPoint({
				elevation: i.elevation,
				x: e.x,
				y: e.y
			}));
			c.push(...e), l += o ? e.length : +(e.length > 0);
		}
		l > 0 && r.push({
			count: l,
			inside: c,
			name: i.name,
			tokenUuid: i.uuid,
			unit: !!o
		});
	}
	return r;
}
function Y_(e, t) {
	let n = e.actor ? T(e.actor) : void 0;
	if (n && !n.destroyed && e.object) return W_({
		baseSide: C(n.source.size),
		center: e.object.center,
		gridSize: t,
		individuals: n.currentIndividuals,
		rankWidth: v[n.source.size],
		reservedSlots: n.attachments.map((e) => e.slot),
		rotationDegrees: e.rotation
	});
}
function X_(e, t) {
	return t.x >= e.x && t.x <= e.x + e.width && t.y >= e.y && t.y <= e.y + e.height;
}
function Z_(e, t) {
	let n;
	for (let r of e) for (let e of r.inside) {
		let i = Math.hypot(e.x - t.x, e.y - t.y);
		(!n || i < n.distance) && (n = {
			distance: i,
			uuid: r.tokenUuid
		});
	}
	return n?.uuid;
}
function Q_(e) {
	let t = e.grid;
	return {
		distance: t.distance,
		size: t.size
	};
}
async function $_(e, t, n) {
	let r = K_(), i = t ? r.regions.get(t) : void 0;
	if (i) return await i.update({ shapes: [n] }), t;
	let a = r.regions.get(e);
	if (!a) throw Error("The shot's template is no longer on the scene.");
	let o = a.toObject();
	return delete o._id, (await CONFIG.Region.documentClass.create({
		...o,
		shapes: [n]
	}, { parent: r })).id;
}
// src/module/wfrp/war-machines/bolt-card.ts
var ev = "boltHits";
async function tv(e) {
	let t = K_(), n = t.grid.size / t.grid.distance, r = (t, r) => t.map((t) => ((t.x - e.machine.x) * r.x + (t.y - e.machine.y) * r.y) / n), i = Math.hypot(e.aim.x - e.machine.x, e.aim.y - e.machine.y) || 1, a = {
		x: (e.aim.x - e.machine.x) / i,
		y: (e.aim.y - e.machine.y) / i
	}, o = e.tokens.map((e) => {
		let t = r(e.inside, a);
		return {
			entry: Math.min(...t),
			exit: Math.max(...t),
			token: e
		};
	}).sort((e, t) => e.entry - t.entry), s = o.map((e, t) => ({
		applied: !1,
		gapYards: t === 0 ? 0 : Math.max(Math.round(e.entry - o[t - 1].exit), 0),
		name: e.token.name,
		struck: e.token.unit ? e.token.count : 1,
		tokenUuid: e.token.tokenUuid,
		unit: e.token.unit
	})), c = {
		damage: e.damage,
		label: e.label,
		perModel: e.fire.perModel,
		perYard: e.fire.perYard,
		reports: [],
		rows: s
	};
	await I_(ev, c, lv(c), e.label);
}
function nv() {
	Hooks.on("renderChatMessageHTML", (...e) => {
		let t = e[0], n = e[1], r = F_(t, ev);
		if (r && n instanceof HTMLElement) {
			n.querySelectorAll("input").forEach((e) => e.addEventListener("input", () => ov(n, rv(n, r), r)));
			for (let e of n.querySelectorAll("[data-bolt-apply]")) e.addEventListener("click", () => B_(() => sv(t, r, Number(e.dataset.boltApply), n)));
		}
	});
}
function rv(e, t) {
	let n = (t, n) => {
		let r = Number(e.querySelector(t)?.value);
		return Number.isFinite(r) ? Math.max(Math.floor(r), 0) : n;
	};
	return t.rows.map((e, t) => ({
		...e,
		gapYards: n(`[data-bolt-gap="${t}"]`, e.gapYards),
		struck: n(`[data-bolt-struck="${t}"]`, e.struck)
	}));
}
function iv(e, t) {
	let n = Number(e.querySelector("[data-bolt-damage]")?.value);
	return Number.isFinite(n) ? n : t.damage;
}
function av(e, t, n) {
	return P_(n, t, {
		perModel: e.perModel,
		perYard: e.perYard
	});
}
function ov(e, t, n) {
	av(n, t, iv(e, n)).forEach((t, n) => {
		let r = e.querySelector(`[data-bolt-hits="${n}"]`);
		r && (r.textContent = cv(t));
	});
}
async function sv(e, t, n, r) {
	z_(e);
	let i = rv(r, t), a = i[n];
	if (!a || a.applied) throw Error("These hits have already been applied.");
	let o = iv(r, t), s = av(t, i, o)[n] ?? [], c = U_(a.tokenUuid)?.actor;
	if (!c) throw Error(`${a.name} is no longer on the scene.`);
	let l = await cn(c, s, a.unit ? "body" : "roll"), u = {
		...t,
		damage: o,
		reports: [...t.reports, ...l.map((e) => `${a.name}: ${e}`)],
		rows: i.map((e, t) => t === n ? {
			...e,
			applied: !0
		} : e)
	};
	await L_(e, ev, u, lv(u));
}
function cv(e) {
	return e.length > 0 ? e.join(", ") : "the bolt has stopped";
}
function lv(e) {
	let t = av(e, e.rows, e.damage), n = e.rows.map((e, n) => `<tr>
    <td>${H_(e.name)}</td>
    <td>${n === 0 ? "" : `<input type="number" min="0" step="1" value="${e.gapYards}" data-bolt-gap="${n}" ${e.applied ? "disabled" : ""} aria-label="Yards of open ground before ${H_(e.name)}">`}</td>
    <td><input type="number" min="0" step="1" value="${e.struck}" data-bolt-struck="${n}" ${e.applied ? "disabled" : ""} aria-label="Individuals struck in ${H_(e.name)}"></td>
    <td data-bolt-hits="${n}">${cv(t[n] ?? [])}</td>
    <td><button type="button" data-bolt-apply="${n}" ${e.applied ? "disabled" : ""}>${e.applied ? "Applied" : "Apply"}</button></td>
  </tr>`).join("");
	return `<div class="fvtt-wfrp-drowsy-content-war-machine">
  <p><strong>${H_(e.label)}</strong>: the bolt strikes at
    <input type="number" step="1" value="${Number.isFinite(e.damage) ? e.damage : 0}" data-bolt-damage aria-label="Starting Damage"> Damage,
    ${e.perModel} less for each individual after the first and ${e.perYard} less per yard of open ground. It stops at 0.</p>
  ${e.rows.length > 0 ? `<table class="war-machine-hits"><thead><tr><th>Target</th><th>Gap (yd)</th><th>Struck</th><th>Damage</th><th></th></tr></thead><tbody>${n}</tbody></table>` : "<p>Nothing is under the line.</p>"}
  ${e.reports.length > 0 ? `<details><summary>Damage applied</summary>${e.reports.map((e) => `<p>${e}</p>`).join("")}</details>` : ""}
</div>`;
}
// src/module/functions/war-machines/fire-config.ts
function uv(e) {
	if (!e || typeof e != "object") return;
	let t = e, n = (e, n) => {
		let r = t[e] === void 0 ? n : Number(t[e]);
		return r !== void 0 && Number.isFinite(r) && r > 0 ? r : void 0;
	};
	switch (t.kind) {
		case "blast": {
			let e = n("radius"), t = Math.floor(n("count", 1) ?? 0), r = n("centerDamage");
			return e && t ? {
				...r ? { centerDamage: r } : {},
				count: t,
				kind: "blast",
				radius: e
			} : void 0;
		}
		case "flame": {
			let e = n("length"), r = n("width");
			return e && r && r < e ? {
				ablaze: t.ablaze !== !1,
				kind: "flame",
				length: e,
				width: r
			} : void 0;
		}
		case "cannon": {
			let e = n("bounceDie", 10);
			return e ? {
				bounceDie: e,
				kind: "cannon"
			} : void 0;
		}
		case "bolt": {
			let e = n("length", 150), t = n("perModel", 3), r = n("perYard", 1);
			return e && t && r ? {
				kind: "bolt",
				length: e,
				perModel: t,
				perYard: r
			} : void 0;
		}
		case "breath": {
			let e = n("length"), t = n("angle", 30);
			return e && t && t <= 180 ? {
				angle: t,
				kind: "breath",
				length: e
			} : void 0;
		}
		case "hits": {
			let e = typeof t.formula == "string" ? t.formula.trim() : "", r = t.misfire === "doubles" || t.misfire === "ten" ? t.misfire : "none", i = Math.floor(n("characterHits", 1) ?? 1);
			return e ? {
				characterHits: i,
				decks: t.decks === !0,
				formula: e,
				kind: "hits",
				misfire: r
			} : void 0;
		}
		default: return;
	}
}
function dv(e) {
	return e.kind === "bolt" || e.kind === "hits";
}
var fv = [
	{
		max: 2,
		result: "Destroyed. The machine blows apart. Every crewman takes a hit at Damage +10, and anything within 2 yards takes a hit at Damage +6."
	},
	{
		max: 5,
		result: "Malfunction. The shot does not go off and one crewman is hurt: the crew lose one crewman's Wounds. The machine cannot fire next turn."
	},
	{
		max: 8,
		result: "Jammed. The shot does not go off. Double the next Reload."
	},
	{
		max: 10,
		result: "Close call. The shot fires as normal, but the crew lose 1 Advantage."
	}
];
function pv(e) {
	return (fv.find((t) => e <= t.max) ?? fv[3]).result;
}
function mv(e) {
	return e.dangerous && e.failed && String(e.roll).includes("9");
}
function hv(e, t) {
	return e === "ten" ? t.some((e) => e === 10) : e === "doubles" && new Set(t).size < t.length;
}
// src/module/wfrp/war-machines/misfire.ts
async function gv(e) {
	let t = (await V_("1d10")).total;
	await R_(`<p><strong>${H_(e)} misfires</strong> (d10 = ${t}): ${H_(pv(t))}</p>`, e);
}
// src/module/wfrp/war-machines/hits-card.ts
var _v = "templateHits", vv = "War machine hits cannot be Dodged or Parried.";
async function yv(e) {
	await I_(_v, e, Cv(e), e.label);
}
function bv() {
	Hooks.on("renderChatMessageHTML", (...e) => {
		let t = e[0], n = e[1], r = F_(t, _v);
		if (r && n instanceof HTMLElement) {
			n.querySelector("[data-hits-misfire]")?.addEventListener("click", () => B_(async () => {
				z_(t), await gv(r.label);
			}));
			for (let e of n.querySelectorAll("[data-hits-apply]")) e.addEventListener("click", () => B_(() => xv(t, r, Number(e.dataset.hitsApply), n)));
		}
	});
}
async function xv(e, t, n, r) {
	z_(e);
	let i = t.rows[n];
	if (!i || i.applied) throw Error("These hits have already been applied.");
	let a = Sv(r, "[data-hits-damage]", t.damage), o = Math.max(Math.floor(Sv(r, `[data-hits-count="${n}"]`, i.count)), 0), s = U_(i.tokenUuid)?.actor;
	if (!s) throw Error(`${i.name} is no longer on the scene.`);
	let c = Array.from({ length: o }, () => a);
	i.centre && t.centreDamage !== void 0 && c.length > 0 && (c[0] = t.centreDamage + (a - t.damage));
	let l = await cn(s, c, i.unit ? "body" : "roll");
	t.ablaze && o > 0 && (await s.addCondition?.("ablaze"), l.push(`${i.name} gains 1 Ablaze.`));
	let u = {
		...t,
		damage: a,
		reports: [...t.reports, ...l.map((e) => `${i.name}: ${e}`)],
		rows: t.rows.map((e, t) => t === n ? {
			...e,
			applied: !0,
			count: o
		} : e)
	};
	await L_(e, _v, u, Cv(u));
}
function Sv(e, t, n) {
	let r = Number(e.querySelector(t)?.value);
	return Number.isFinite(r) ? r : n;
}
function Cv(e) {
	let t = e.rows.map((e, t) => `<tr>
    <td>${H_(e.name)}${e.centre ? " (centre)" : ""}</td>
    <td><input type="number" min="0" step="1" value="${e.count}" data-hits-count="${t}" ${e.applied ? "disabled" : ""} aria-label="Hits on ${H_(e.name)}"></td>
    <td><button type="button" data-hits-apply="${t}" ${e.applied ? "disabled" : ""}>${e.applied ? "Applied" : "Apply"}</button></td>
  </tr>`).join(""), n = [
		...e.notes,
		...e.centreDamage === void 0 ? [] : [`The model under the centre takes one hit at ${e.centreDamage} Damage instead.`],
		...e.ablaze ? ["Every Unit or character touched gains 1 Ablaze."] : []
	];
	return `<div class="fvtt-wfrp-drowsy-content-war-machine">
  <p><strong>${H_(e.label)}</strong>: each hit is
    <input type="number" step="1" value="${Number.isFinite(e.damage) ? e.damage : 0}" data-hits-damage aria-label="Damage per hit"> Damage,
    reduced by Toughness Bonus and Armour.</p>
  ${n.map((e) => `<p>${H_(e)}</p>`).join("")}
  ${e.rows.length > 0 ? `<table class="war-machine-hits"><thead><tr><th>Target</th><th>Hits</th><th></th></tr></thead><tbody>${t}</tbody></table>` : "<p>Nothing is under the template.</p>"}
  ${e.misfire ? "<button type=\"button\" data-hits-misfire>Roll misfire</button>" : ""}
  ${e.reports.length > 0 ? `<details><summary>Damage applied</summary>${e.reports.map((e) => `<p>${e}</p>`).join("")}</details>` : ""}
</div>`;
}
// src/module/wfrp/war-machines/shot-card.ts
var wv = "warMachineShot";
function Tv(e, t, n = 0) {
	switch (e.kind) {
		case "blast": return {
			kind: "circle",
			radius: e.radius
		};
		case "flame": return {
			kind: "teardrop",
			length: e.length,
			width: e.width
		};
		case "bolt": return {
			anchor: "machine",
			kind: "line",
			length: e.length,
			width: 1
		};
		case "breath": return {
			angle: e.angle,
			kind: "cone",
			length: e.length
		};
		case "cannon": return t === "bounced" ? {
			kind: "line",
			length: Math.max(n, 1),
			width: 1
		} : {
			kind: "circle",
			radius: .5
		};
		case "hits": throw Error("This weapon rolls its hits and places no template.");
	}
}
async function Ev(e) {
	await I_(wv, e, Fv(e), e.label);
}
function Dv() {
	Hooks.on("renderChatMessageHTML", (...e) => {
		let t = e[0], n = e[1], r = F_(t, wv);
		if (r && n instanceof HTMLElement) for (let e of n.querySelectorAll("[data-shot-action]")) e.addEventListener("click", () => B_(async () => {
			z_(t), await Ov(t, r, e.dataset.shotAction ?? "");
		}));
	});
}
async function Ov(e, t, n) {
	if (n === "count") {
		await Mv(t);
		return;
	}
	let r = n === "scatter" ? await kv(t) : n === "overshoot" ? await Av(t) : n === "bounce" ? await jv(t) : void 0;
	r && await L_(e, wv, r, Fv(r));
}
async function kv(e) {
	let t = K_(), n = e.fire.kind === "blast" ? e.fire.count : 1, r = [...e.regionIds], i = [...e.lines];
	for (let a = 0; a < n; a++) {
		let o = (await V_("1d12")).total, s = (await V_(`1d${e.die}`)).total * 2, c = j_({
			aim: e.aim,
			grid: Q_(t),
			hour: o,
			machine: e.machine,
			yards: s
		}), l = di(Tv(e.fire, "landed"), e.machine, c, Q_(t));
		r[a] = await $_(r[0], r[a], l), i.push(`${n > 1 ? `Template ${a + 1}` : "The shot"} scatters ${s} yards toward ${o} o'clock.${N_({
			aim: e.aim,
			landing: c,
			machine: e.machine
		}) ? " It lands behind the machine: a misfire, at the GM's discretion." : ""}`);
	}
	return {
		...e,
		lines: i,
		regionIds: r,
		step: "landed"
	};
}
async function Av(e) {
	let t = K_(), n = (await V_(`1d${e.die}`)).total * 2, r = M_({
		aim: e.aim,
		grid: Q_(t),
		machine: e.machine,
		yards: n
	}), i = di(Tv(e.fire, "overshot"), e.machine, r, Q_(t));
	return await $_(e.regionIds[0], e.regionIds[0], i), {
		...e,
		aim: r,
		lines: [...e.lines, `The ball overshoots by ${n} yards before it lands.`],
		step: "overshot"
	};
}
async function jv(e) {
	let t = K_(), n = (await V_(`1d${e.fire.kind === "cannon" ? e.fire.bounceDie : 10}`)).total * 2, r = di(Tv(e.fire, "bounced", n), e.machine, e.aim, Q_(t));
	return await $_(e.regionIds[0], e.regionIds[0], r), {
		...e,
		lines: [...e.lines, `It bounces on ${n} yards. Everything under the line is hit.`],
		step: "bounced"
	};
}
async function Mv(e) {
	let t = q_(e.regionIds);
	if (t.length === 0) throw Error("The shot's template is no longer on the scene.");
	let n = J_(t, e.machine);
	if (e.fire.kind === "bolt") {
		await tv({
			aim: e.aim,
			damage: e.damage,
			fire: e.fire,
			label: e.label,
			machine: e.machine,
			tokens: n
		});
		return;
	}
	let r = e.fire.kind === "blast" && e.fire.centerDamage !== void 0 ? e.damage - e.baseDamage + e.fire.centerDamage : void 0, i = r === void 0 ? void 0 : Z_(n, Nv(e));
	await yv({
		ablaze: e.fire.kind === "flame" && e.fire.ablaze,
		...r !== void 0 && i !== void 0 ? { centreDamage: r } : {},
		damage: e.damage,
		label: e.label,
		notes: [vv],
		reports: [],
		rows: n.map((e) => ({
			applied: !1,
			...e.tokenUuid === i ? { centre: !0 } : {},
			count: e.count,
			name: e.name,
			tokenUuid: e.tokenUuid,
			unit: e.unit
		}))
	});
}
function Nv(e) {
	let t = (K_().regions.get(e.regionIds[0]) ?? {}).shapes?.[0];
	return typeof t?.x == "number" && typeof t.y == "number" ? {
		x: t.x,
		y: t.y
	} : e.aim;
}
function Pv(e) {
	let t = e.die === 0;
	switch (e.fire.kind) {
		case "cannon": return e.step === "aimed" && !t ? [{
			action: "overshoot",
			label: "Roll overshoot"
		}] : e.step === "bounced" ? [{
			action: "count",
			label: "Count hits"
		}] : [{
			action: "bounce",
			label: "Roll bounce"
		}];
		case "blast":
		case "flame": return e.step === "aimed" && !t ? [{
			action: "scatter",
			label: "Roll scatter"
		}] : [{
			action: "count",
			label: "Count hits"
		}];
		default: return [{
			action: "count",
			label: "Count hits"
		}];
	}
}
function Fv(e) {
	let t = e.fire.kind === "blast" || e.fire.kind === "flame" || e.fire.kind === "cannon" ? `<p>${e.fire.kind === "cannon" ? "Overshoot" : "Scatter"}: ${A_(e.die)}.</p>` : "";
	return `<div class="fvtt-wfrp-drowsy-content-war-machine">
  <p><strong>${H_(e.label)}</strong> is aimed.</p>
  ${t}
  ${e.lines.map((e) => `<p>${H_(e)}</p>`).join("")}
  ${Pv(e).map((e) => `<button type="button" data-shot-action="${e.action}">${e.label}</button>`).join("")}
</div>`;
}
// src/module/wfrp/war-machines/source-test.ts
function Iv(t) {
	let n = t?.system?.test, r = n?.item;
	if (!n || !r) return;
	let i = r.properties?.qualities ?? {}, a = r.properties?.flaws ?? {};
	return {
		accuracy: i.accurate ? "accurate" : a.imprecise ? "imprecise" : "normal",
		baseDamage: Number(r.Damage ?? 0),
		damage: Number(n.result.damage),
		dangerous: !!a.dangerous,
		fire: uv(r.getFlag?.(e, "warMachine")),
		itemName: r.name,
		roll: Number(n.result.roll ?? 0),
		sl: Number(n.result.SL ?? 0),
		succeeded: n.succeeded === !0,
		targetTokenIds: (n.targetTokens ?? []).flatMap((e) => e ? [e.id] : [])
	};
}
function Lv(e) {
	return game.messages.get(e);
}
// src/module/wfrp/war-machines/fire-links.ts
var Rv = "data-drowsy-war-machine";
function zv() {
	Hooks.on("wfrp4e:rollTest", (...e) => Bv(e[0])), Hooks.on("renderChatMessageHTML", (...e) => {
		let t = e[0], n = e[1];
		if (n instanceof HTMLElement) for (let e of n.querySelectorAll(`[${Rv}]`)) e.addEventListener("click", (n) => {
			n.preventDefault(), n.stopPropagation(), B_(() => Uv(t, e.dataset.drowsyWarMachine ?? ""));
		});
	}), Hooks.on("createRegion", (...e) => B_(() => Yv(e[0], e[2])));
}
function Bv(t) {
	let n = uv(t.item?.getFlag?.(e, "warMachine"));
	if (!n || !t.item || !t.result.other) return;
	let r = t.succeeded === !0, i = Number(t.result.SL ?? 0);
	(!dv(n) || r) && t.result.other.push(Hv(n.kind === "hits" ? "hits" : "aim", Vv(n, t, {
		sl: i,
		succeeded: r
	}))), mv({
		dangerous: !!t.item.properties?.flaws?.dangerous,
		failed: !r,
		roll: Number(t.result.roll ?? 0)
	}) && t.result.other.push(Hv("misfire", "Roll misfire (a Dangerous machine failed with a 9)"));
}
function Vv(e, t, n) {
	let r = H_(t.item?.name ?? "");
	if (e.kind === "hits") return `Roll ${r} hits`;
	if (e.kind === "bolt" || e.kind === "breath") return `Aim ${r}`;
	let i = k_({
		accuracy: t.item?.properties?.qualities?.accurate ? "accurate" : t.item?.properties?.flaws?.imprecise ? "imprecise" : "normal",
		...n
	});
	return `Aim ${r} (${e.kind === "cannon" ? "overshoot" : "scatter"} ${A_(i)})`;
}
function Hv(e, t) {
	return `<a class="drowsy-template-link" ${Rv}="${e}"><i class="fas fa-crosshairs"></i> ${t}</a>`;
}
async function Uv(e, t) {
	let n = Iv(e);
	if (!n?.fire) throw Error("This card's war machine weapon is unavailable.");
	t === "misfire" ? await gv(n.itemName) : t === "hits" && n.fire.kind === "hits" ? await Gv(n, n.fire) : t === "aim" && await Wv(e, n, n.fire);
}
async function Wv(e, t, n) {
	let r = Si(e), i = await yi(Tv(n, "aimed"), r, {
		messageId: e.id,
		name: t.itemName
	});
	i && await Ev({
		aim: i.pointer,
		baseDamage: t.baseDamage,
		damage: t.damage,
		die: k_(t),
		fire: n,
		label: t.itemName,
		lines: [],
		machine: r,
		regionIds: [i.region.id],
		step: "aimed"
	});
}
async function Gv(e, t) {
	let n = t.decks ? await Jv(e.itemName) : void 0;
	if (t.decks && !n) return;
	let r = n ? `${n}d10` : t.formula, i = await V_(r), a = Math.max(i.total + Math.max(e.sl, 0), 0), o = Kv(e, K_()), s = hv(t.misfire, i.dice);
	await yv({
		ablaze: !1,
		damage: e.damage,
		label: e.itemName,
		...s ? { misfire: s } : {},
		notes: [
			vv,
			`Rolled ${r}: ${i.dice.join(", ")}, + ${Math.max(e.sl, 0)} SL = ${a} hits on a Unit.`,
			...s ? ["The dice foul the machine after it fires: roll on the misfire table."] : []
		],
		reports: [],
		rows: o.map((e) => {
			let r = qv(e);
			return {
				applied: !1,
				count: r ? a : n ?? t.characterHits,
				name: e.name,
				tokenUuid: e.uuid,
				unit: r
			};
		})
	});
}
function Kv(e, t) {
	let n = e.targetTokenIds.flatMap((e) => {
		let n = t.tokens.get(e);
		return n ? [n] : [];
	});
	if (n.length > 0) return n;
	let r = game.user;
	return Array.from(r?.targets ?? [], (e) => e.document);
}
function qv(e) {
	let t = e.actor;
	return Array.from(t?.items ?? []).some((e) => e.type === "trait" && e.name === "Unit");
}
async function Jv(e) {
	let t = await foundry.applications.api.DialogV2.wait({
		buttons: [{
			action: "fire",
			callback: (e, t) => t.form?.elements.namedItem("decks")?.value ?? "",
			default: !0,
			label: "Fire"
		}, {
			action: "cancel",
			label: "Cancel"
		}],
		content: "<div class=\"form-group\"><label>Decks firing</label><input name=\"decks\" type=\"number\" min=\"1\" max=\"3\" step=\"1\" value=\"3\"></div>",
		rejectClose: !1,
		window: { title: `${e}: Decks` }
	}), n = Math.floor(Number(t));
	return n >= 1 && n <= 3 ? n : void 0;
}
async function Yv(e, t) {
	let n = game;
	if (t !== n.user.id || e.flags["fvtt-wfrp-drowsy-content"]?.placement) return;
	let r = e.flags[n.system.id]?.messageId, i = typeof r == "string" ? Iv(Lv(r)) : void 0;
	if (!i || !Number.isFinite(i.damage) || i.damage <= 0) return;
	let a = J_(q_([e.id]), void 0);
	await yv({
		ablaze: !1,
		damage: i.damage,
		label: i.itemName,
		notes: [],
		reports: [],
		rows: a.map((e) => ({
			applied: !1,
			count: e.count,
			name: e.name,
			tokenUuid: e.tokenUuid,
			unit: e.unit
		}))
	});
}
// src/module/init/register-hooks.ts
function Xv() {
	yc(), Ci(), zv(), Dv(), bv(), nv(), Hooks.once("init", () => {
		Wa(), qa(), Va(), To(), Ao(), fa(), D_();
	}), Hooks.once("setup", ma), yo(), Hooks.once("ready", async () => {
		Ia();
		try {
			await wa();
		} catch (e) {
			console.error("Compendium sidebar tidy-up failed.", e), ui.notifications.error(`${t}: Compendium cleanup failed and may be incomplete. See the console for details.`, {
				permanent: !0,
				console: !1
			});
		}
	});
}
// src/module/init/index.ts
Xv();
