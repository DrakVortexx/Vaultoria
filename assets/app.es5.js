'use strict';
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function _regenerator() { var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, u, i = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { i = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: i = !1 }; }, e: function e(r) { a = !0, u = r; }, f: function f() { try { i || null == _n.return || _n.return(); } finally { if (a) throw u; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
var RARITIES = [{
  key: 'common',
  name: 'Common',
  color: '#9aa0b4',
  weight: 45000
}, {
  key: 'uncommon',
  name: 'Uncommon',
  color: '#5cd66b',
  weight: 28000
}, {
  key: 'rare',
  name: 'Rare',
  color: '#4fa8ff',
  weight: 35000
}, {
  key: 'epic',
  name: 'Epic',
  color: '#b15cff',
  weight: 15000
}, {
  key: 'legendary',
  name: 'Legendary',
  color: '#ffb648',
  weight: 6000
}, {
  key: 'mythic',
  name: 'Mythic',
  color: '#ff4d5e',
  weight: 3000
}, {
  key: 'divine',
  name: 'Divine',
  color: '#fff3c0',
  weight: 1500
}, {
  key: 'celestial',
  name: 'Celestial',
  color: '#5a7bff',
  weight: 800
}, {
  key: 'eternal',
  name: 'Eternal',
  color: '#ff4fd8',
  weight: 400
}, {
  key: 'omniversal',
  name: 'Omniversal',
  color: '#8affd8',
  weight: 200
}, {
  key: 'rush',
  name: 'Rush',
  color: '#ff9f1c',
  weight: 0,
  eventKey: 'rush'
}, {
  key: 'christmas',
  name: 'Christmas',
  color: '#ff6b6b',
  weight: 0,
  eventKey: 'christmas'
}];
var ITEMS_BY_RARITY = {
  common: ["Iron Scrap", "Cracked Stone", "Copper Wire", "Coal Chunk", "Rusty Bolt", "Glass Shard", "Faded Circuit", "Dust Crystal", "Scrap Metal", "Empty Power Cell"],
  uncommon: ["Refined Iron", "Charged Battery", "Polished Copper", "Reinforced Gear", "Emerald Circuit", "Stable Energy Core", "Quartz Lens", "Dense Alloy", "Neon Shard", "Compressed Coal"],
  rare: ["Plasma Crystal", "Quantum Circuit", "Titanium Plate", "Void Glass", "Flux Capacitor", "Synthetic Diamond", "Magnetic Core", "Arc Battery", "Echo Fragment", "Reinforced Data Chip"],
  epic: ["Rift Crystal", "Quantum Battery", "Phantom Alloy", "Chrono Gear", "Dimensional Lens", "Singularity Dust", "Astral Circuit", "Void Battery", "Gravity Core", "Phase Fragment"],
  legendary: ["Solar Core", "Golden Singularity", "Phoenix Circuit", "Celestial Alloy", "Eternal Battery", "Starforge Crystal", "Timekeeper Gear", "Royal Voidstone", "Aether Engine", "Crown Fragment"],
  mythic: ["Bloodmoon Core", "Oblivion Shard", "Infernal Reactor", "Reality Fracture", "Dragonheart Battery", "Chaos Engine", "Worldbreaker Alloy", "Crimson Singularity", "Godforge Fragment", "Eclipse Relic"],
  divine: ["Heavenstone", "Genesis Core", "Seraphic Engine", "Miracle Fragment", "Dawn Singularity", "Divine Circuit", "Worldroot Crystal", "Sacred Chrono Gear", "Creation Battery", "Halo of Eternity"],
  celestial: ["Nebula Heart", "Galaxy Engine", "Starborn Relic", "Cosmic Prism", "Astral Crown", "Blackstar Core", "Universe Fragment", "Event Horizon Lens", "Multiverse Battery", "Celestial Throne"],
  eternal: ["Infinity Heart", "Eternal Singularity", "Timebreak Relic", "Unending Engine", "Immortal Prism", "Endlessness Core", "Absolute Chrono Gear", "Evernight Crystal", "Eternal Crown", "Last Light of Time"],
  omniversal: ["Omniversal Seed", "Reality's Last Spark", "Infinite Paradox", "The First Singularity", "Multiverse Heart", "Absolute Infinity", "The Unwritten World", "Omniscient Core", "The Final Constant", "The Omniversal"],
  rush: ["Rushlight Capacitor", "Velocity Core", "Blitz Circuit", "Hyperdrive Prism", "Tempest Rush Engine"],
  christmas: ["Candy Cane Shard", "Frosted Circuit", "Jingle Bell Alloy", "Gingerbread Core", "Snowglobe Prism", "Tinsel Power Cell", "Reindeer Flux Drive", "North Star Fragment", "Santa's Sigil", "Christmas Miracle", "Yuletide Crown", "Frostfire Star"]
};
var ITEM_BASE = {
  "Iron Scrap": 5,
  "Cracked Stone": 3,
  "Copper Wire": 8,
  "Coal Chunk": 6,
  "Rusty Bolt": 4,
  "Glass Shard": 7,
  "Faded Circuit": 12,
  "Dust Crystal": 10,
  "Scrap Metal": 9,
  "Empty Power Cell": 15,
  "Refined Iron": 25,
  "Charged Battery": 35,
  "Polished Copper": 30,
  "Reinforced Gear": 45,
  "Emerald Circuit": 60,
  "Stable Energy Core": 75,
  "Quartz Lens": 55,
  "Dense Alloy": 80,
  "Neon Shard": 90,
  "Compressed Coal": 40,
  "Plasma Crystal": 180,
  "Quantum Circuit": 240,
  "Titanium Plate": 200,
  "Void Glass": 300,
  "Flux Capacitor": 350,
  "Synthetic Diamond": 275,
  "Magnetic Core": 400,
  "Arc Battery": 450,
  "Echo Fragment": 500,
  "Reinforced Data Chip": 325,
  "Rift Crystal": 1000,
  "Quantum Battery": 1250,
  "Phantom Alloy": 1500,
  "Chrono Gear": 1800,
  "Dimensional Lens": 2000,
  "Singularity Dust": 2500,
  "Astral Circuit": 2200,
  "Void Battery": 3000,
  "Gravity Core": 3500,
  "Phase Fragment": 4000,
  "Solar Core": 8000,
  "Golden Singularity": 10000,
  "Phoenix Circuit": 12000,
  "Celestial Alloy": 15000,
  "Eternal Battery": 18000,
  "Starforge Crystal": 22000,
  "Timekeeper Gear": 25000,
  "Royal Voidstone": 30000,
  "Aether Engine": 35000,
  "Crown Fragment": 40000,
  "Bloodmoon Core": 75000,
  "Oblivion Shard": 90000,
  "Infernal Reactor": 110000,
  "Reality Fracture": 135000,
  "Dragonheart Battery": 160000,
  "Chaos Engine": 200000,
  "Worldbreaker Alloy": 250000,
  "Crimson Singularity": 300000,
  "Godforge Fragment": 400000,
  "Eclipse Relic": 500000,
  "Heavenstone": 1000000,
  "Genesis Core": 1250000,
  "Seraphic Engine": 1500000,
  "Miracle Fragment": 1800000,
  "Dawn Singularity": 2200000,
  "Divine Circuit": 2700000,
  "Worldroot Crystal": 3200000,
  "Sacred Chrono Gear": 4000000,
  "Creation Battery": 5000000,
  "Halo of Eternity": 7500000,
  "Nebula Heart": 10000000,
  "Galaxy Engine": 12500000,
  "Starborn Relic": 15000000,
  "Cosmic Prism": 20000000,
  "Astral Crown": 25000000,
  "Blackstar Core": 35000000,
  "Universe Fragment": 50000000,
  "Event Horizon Lens": 65000000,
  "Multiverse Battery": 85000000,
  "Celestial Throne": 100000000,
  "Infinity Heart": 150000000,
  "Eternal Singularity": 200000000,
  "Timebreak Relic": 250000000,
  "Unending Engine": 300000000,
  "Immortal Prism": 400000000,
  "Endlessness Core": 500000000,
  "Absolute Chrono Gear": 650000000,
  "Evernight Crystal": 800000000,
  "Eternal Crown": 1000000000,
  "Last Light of Time": 1500000000,
  "Omniversal Seed": 2000000000,
  "Reality's Last Spark": 3000000000,
  "Infinite Paradox": 5000000000,
  "The First Singularity": 7500000000,
  "Multiverse Heart": 10000000000,
  "Absolute Infinity": 15000000000,
  "The Unwritten World": 20000000000,
  "Omniscient Core": 30000000000,
  "The Final Constant": 50000000000,
  "The Omniversal": 100000000000,
  "Rushlight Capacitor": 50,
  "Velocity Core": 250,
  "Blitz Circuit": 1500,
  "Hyperdrive Prism": 12000,
  "Tempest Rush Engine": 150000,
  "Candy Cane Shard": 25,
  "Frosted Circuit": 60,
  "Jingle Bell Alloy": 150,
  "Gingerbread Core": 400,
  "Snowglobe Prism": 1000,
  "Tinsel Power Cell": 3000,
  "Reindeer Flux Drive": 10000,
  "North Star Fragment": 50000,
  "Santa's Sigil": 250000,
  "Christmas Miracle": 1000000,
  "Yuletide Crown": 240000000,
  "Frostfire Star": 40000000
};
var EVENTS = [{
  key: 'rush',
  name: 'Rush Week',
  startMonth: 11,
  startDay: 20,
  endMonth: 11,
  endDay: 30,
  color: '#ff9f1c',
  theme: 'rush-week',
  items: ITEMS_BY_RARITY.rush,
  desc: 'Limited Rush items drop from the generator, and every generate has a 5% chance to roll the Rush mutation on any item.'
}, {
  key: 'christmas',
  name: 'Christmas Event',
  startMonth: 12,
  startDay: 1,
  endMonth: 12,
  endDay: 25,
  color: '#ff6b6b',
  theme: 'christmas',
  items: ITEMS_BY_RARITY.christmas,
  desc: 'Limited holiday items drop from the generator, and the world gets a festive new look.'
}];
function eventWindowActive(ev) {
  var date = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : new Date();
  var m = date.getUTCMonth() + 1;
  var d = date.getUTCDate();
  return (m > ev.startMonth || m === ev.startMonth && d >= ev.startDay) && (m < ev.endMonth || m === ev.endMonth && d <= ev.endDay);
}
function activeEvent() {
  var date = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : new Date();
  return EVENTS.find(function (ev) {
    return eventWindowActive(ev, date);
  }) || null;
}
var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function eventRangeText(ev) {
  var start = MONTH_NAMES[ev.startMonth - 1] + ' ' + ev.startDay;
  var end = (ev.startMonth === ev.endMonth ? '' : MONTH_NAMES[ev.endMonth - 1] + ' ') + ev.endDay;
  return start + "\u2013" + end;
}
function applyEventTheme() {
  var current = activeEvent();
  document.body.classList.toggle('christmas', !!(current && current.theme === 'christmas'));
  document.body.classList.toggle('rush-week', !!(current && current.theme === 'rush-week'));
  if ($('eventBtn')) {
    $('eventBadge').classList.toggle('hidden', !current);
    $('eventCardDesc').textContent = current ? current.name + " is live \u2014 limited items and special rewards await." : 'Seasonal events bring limited items and special rewards.';
  }
  if ($('panel-codex') && $('panel-codex').classList.contains('active')) renderCodex();
}
var MAX_LEVEL = 100;
var SUF = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc", "UDc", "DDc", "TDc", "QaDc", "QiDc", "SxDc"];
var SERVER_CAPACITY = 8;
var OFFLINE_REWARDS = [{
  level: 1,
  name: 'Basic Generator',
  cost: 10000000,
  rate: 1000,
  minRebirth: 1
}, {
  level: 2,
  name: 'Efficient Engine',
  cost: 50000000,
  rate: 5000,
  minRebirth: 1
}, {
  level: 3,
  name: 'Auto-Miner',
  cost: 250000000,
  rate: 25000,
  minRebirth: 2
}, {
  level: 4,
  name: 'Quantum Harvester',
  cost: 1000000000,
  rate: 100000,
  minRebirth: 2
}, {
  level: 5,
  name: 'Void Collector',
  cost: 5000000000,
  rate: 500000,
  minRebirth: 3
}, {
  level: 6,
  name: 'Singularity Siphon',
  cost: 25000000000,
  rate: 1000000,
  minRebirth: 3
}, {
  level: 7,
  name: 'Omniverse Pump',
  cost: 100000000000,
  rate: 2000000,
  minRebirth: 4
}, {
  level: 8,
  name: 'Eternal Flow',
  cost: 500000000000,
  rate: 3000000,
  minRebirth: 4
}, {
  level: 9,
  name: 'Infinity Stream',
  cost: 2500000000000,
  rate: 4000000,
  minRebirth: 5
}, {
  level: 10,
  name: 'Ultimate Generator',
  cost: 10000000000000,
  rate: 5000000,
  minRebirth: 5
}];
var SLOT_COLORS = ['#4fd1ff', '#b14dff', '#ff5c8a', '#ffb648', '#7bdc78', '#ff8c42', '#5c8cff', '#ff4fd8'];
var VAULT_POS = [{
  x: 380,
  y: 300
}, {
  x: 1050,
  y: 300
}, {
  x: 1720,
  y: 300
}, {
  x: 2390,
  y: 300
}, {
  x: 380,
  y: 1400
}, {
  x: 1050,
  y: 1400
}, {
  x: 1720,
  y: 1400
}, {
  x: 2390,
  y: 1400
}];
var WORLD_W = 2800,
  WORLD_H = 1700,
  WALL = 24,
  SPAWN = {
    x: 1400,
    y: 850
  };
var EL = {
  x: SPAWN.x,
  y: SPAWN.y,
  r: 60
};
var CAM_ZOOM = 0.9;
var EW_SPIN_COST = 0;
var $ = function $(id) {
  return document.getElementById(id);
};
var isMobile = function () {
  var ua = navigator.userAgent || '';
  var uaMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(ua);
  var touch = (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window;
  var coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  var isIPad = /Macintosh/i.test(ua) && (navigator.maxTouchPoints || 0) > 1;
  return uaMobile || touch || coarse || isIPad;
}();
function fmt(n) {
  n = Math.floor(Number(n) || 0);
  if (n < 1000) return '' + n;
  var i = 0;
  while (n >= 1000 && i < SUF.length - 1) {
    n /= 1000;
    i++;
  }
  if (n >= 100) return n.toFixed(0) + SUF[i];
  if (n >= 10) return n.toFixed(1) + SUF[i];
  return n.toFixed(2) + SUF[i];
}
var SELL_MULT = 1.25;
var genCost = function genCost() {
  var n = state.level + 1;
  var baseCost = state.level < 8 ? 300 : 15000;
  return Math.floor(n * n * baseCost);
};
function rarityFor(name) {
  var _iterator = _createForOfIteratorHelper(RARITIES),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var r = _step.value;
      if (ITEMS_BY_RARITY[r.key].indexOf(name) !== -1) return r;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return RARITIES[0];
}
function itemBase(name) {
  return ITEM_BASE[name] || 0;
}
var MUT_SEP = "\u241F";
var MUTATIONS = [{
  id: 'gold',
  name: 'Gold',
  mult: 2,
  color: '#ffd24a'
}, {
  id: 'diamond',
  name: 'Diamond',
  mult: 3,
  color: '#7be0ff'
}, {
  id: 'electric',
  name: 'Electric',
  mult: 4,
  color: '#c77bff'
}, {
  id: 'rush',
  name: 'Rush',
  mult: 5,
  color: '#ff9f1c'
}];
var MUT_BY_ID = {};
MUTATIONS.forEach(function (m) {
  MUT_BY_ID[m.id] = m;
});
function splitKey(key) {
  var s = String(key);
  var i = s.indexOf(MUT_SEP);
  if (i === -1) return {
    item: s,
    mut: null
  };
  return {
    item: s.slice(i + 1),
    mut: s.slice(0, i)
  };
}
function baseName(key) {
  if (key.startsWith('SPEC|')) {
    var parts = key.split('|');
    return parts.slice(3).join('|');
  }
  return splitKey(key).item;
}
function mutationOf(key) {
  return MUT_BY_ID[splitKey(key).mut] || null;
}
function makeKey(item, mut) {
  return mut ? mut.id + MUT_SEP + item : item;
}
var INVEST_RESET_MS = 3600000;
var INVEST_FLOOR = 0.25;
var INVEST_CAP = 1.60;
var INVEST_EV = 0.95;
var INVEST_SPEND_MIN = 1000;
var INVEST_SPEND_PCT = 0.35;
function invHash32(str) {
  var h = 2166136261;
  for (var i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function invRand01(seed) {
  return invHash32(seed) % 1000000 / 1000000;
}
function invHour(now) {
  return Math.floor(Number(now || Date.now()) / INVEST_RESET_MS);
}
function invNextReset(now) {
  return (invHour(now) + 1) * INVEST_RESET_MS;
}
function invQuotePrice(buyPrice, rarityIndex, itemName, now) {
  var base = Math.max(0, Math.floor(Number(buyPrice) || 0));
  var ri = Math.max(0, Math.min(RARITIES.length - 1, Math.floor(Number(rarityIndex) || 0)));
  var hour = invHour(now);
  var wave = invRand01('q|' + hour + '|' + ri + '|' + base + '|' + (itemName || '')) * 2 - 1;
  var rarityVol = Math.min(0.55, 0.18 + ri * 0.035);
  var mult = Math.max(INVEST_FLOOR, Math.min(INVEST_CAP, INVEST_EV + wave * rarityVol));
  return Math.max(1, Math.floor(base * mult));
}
function invSpendLimit(money) {
  return Math.max(INVEST_SPEND_MIN, Math.floor(Math.max(0, Number(money) || 0) * INVEST_SPEND_PCT));
}
function invVaultUsed(counts) {
  var n = 0;
  for (var k in counts || {}) n += Number(counts[k]) || 0;
  return n;
}
function itemValueKey(key) {
  if (key.startsWith('SPEC|')) {
    var parts = key.split('|');
    var purchasePrice = Number(parts[1]) || 0;
    var rarityIndex = Math.max(0, Math.min(RARITIES.length - 1, Number(parts[2]) || 0));
    var itemName = parts.slice(3).join('|');
    return invQuotePrice(purchasePrice, rarityIndex, itemName, Date.now());
  }
  var _splitKey = splitKey(key),
    item = _splitKey.item,
    mut = _splitKey.mut;
  var m = MUT_BY_ID[mut];
  return Math.round((ITEM_BASE[item] || 0) * (m ? m.mult : 1) * SELL_MULT);
}
function mutBadge(key) {
  var m = mutationOf(key);
  if (!m) return '';
  return '<span class="rarity" style="color:' + m.color + ';background:' + m.color + '1f;border:1px solid ' + m.color + '59">' + m.name + ' x' + m.mult + '</span>';
}
function itemDisplayName(key) {
  var m = mutationOf(key);
  var base = baseName(key);
  if (!m) return '<span style="color:' + rarityFor(base).color + '">' + esc(base) + '</span>';
  return '<span style="color:' + m.color + '">' + esc(m.name) + '</span> <span style="color:' + rarityFor(base).color + '">' + esc(base) + '</span>';
}
var tooltipEl = $('itemTooltip');
function showItemTooltip(e, itemKey, rar, mut, baseValue, mult) {
  var rect = e.target.getBoundingClientRect();
  var name = itemDisplayName(itemKey);
  var sellValue = itemValueKey(itemKey);
  tooltipEl.innerHTML = '<div class="tt-name" style="color:' + rar.color + '">' + name + '</div>' + '<div class="tt-rarity" style="color:' + rar.color + '">' + rar.name + '</div>' + '<div class="tt-value">Sell Value: $' + fmt(sellValue) + '</div>' + '<div class="tt-base">Base Value: $' + fmt(baseValue) + '</div>' + (mut ? '<div class="tt-mut">' + mut.name.toUpperCase() + ' (x' + mult + ' multiplier)</div>' : '');
  var x = rect.right + 12;
  var y = rect.top;
  if (x + 280 > window.innerWidth) x = rect.left - 292;
  if (y + 150 > window.innerHeight) y = window.innerHeight - 150;
  tooltipEl.style.left = x + 'px';
  tooltipEl.style.top = y + 'px';
  tooltipEl.classList.add('visible');
}
function hideItemTooltip() {
  tooltipEl.classList.remove('visible');
}
function showTooltip(anchorEl, html) {
  var rect = anchorEl.getBoundingClientRect();
  tooltipEl.innerHTML = html;
  var x = rect.right + 12;
  var y = rect.top;
  if (x + 280 > window.innerWidth) x = rect.left - 292;
  if (y + 150 > window.innerHeight) y = window.innerHeight - 150;
  tooltipEl.style.left = x + 'px';
  tooltipEl.style.top = y + 'px';
  tooltipEl.classList.add('visible');
}
function hideTooltip() {
  tooltipEl.classList.remove('visible');
}
document.addEventListener('click', function (e) {
  if (!e.target || e.target.getAttribute('data-codex') !== '1') hideItemTooltip();
}, false);
var REBIRTHS = [{
  name: 'Awakening',
  rarity: 2,
  count: 1,
  cost: 25000
}, {
  name: 'Ascension',
  rarity: 3,
  count: 2,
  cost: 250000
}, {
  name: 'Transcend',
  rarity: 4,
  count: 3,
  cost: 2500000
}, {
  name: 'Apotheosis',
  rarity: 5,
  count: 4,
  cost: 25000000
}, {
  name: 'Godhood',
  rarity: 6,
  count: 5,
  cost: 250000000
}];
var SHIELD_BASE_SECONDS = 300;
var SHIELD_PER_REBIRTH = 60;
function shieldActive() {
  return !!(state && state.shieldUntil && state.shieldUntil > Date.now());
}
function shieldSeconds() {
  return SHIELD_BASE_SECONDS + (state ? state.rebirths : 0) * SHIELD_PER_REBIRTH;
}
var NEWBIE_LEVEL = 8;
function countRarity(ri) {
  var n = 0;
  for (var k in state.counts || {}) {
    var rar = rarityFor(baseName(k));
    if (RARITIES.indexOf(rar) === ri) n += Number(state.counts[k]) || 0;
  }
  return n;
}
var token = localStorage.getItem('vaultoria_token') || null;
var me = null;
var state = null;
var inGame = false;
var currentServer = null;
var mySlot = -1;
var members = [];
var others = {};
var ws = null;
var wsTimer = null;
var saveTimer = null;
var hideTimeout = null;
var salesCount = 0;
var bazaarOpened = false;
var ev = null;
var vaultOpen = false;
var generating = false;
var genBusy = false;
var upgradeBusy = false;
var genEnd = 0;
var tutorialDone = false;
var tutIdx = 0;
var lastTutRender = -1;
var tutTimer = null;
var spotTimer = null;
var dailyData = null;
var bossState = null;
var lastMoneyShown = null;
var ownedProducts = [];
var arena = null;
var inArena = false;
var wzQueued = false;
var wzChallenges = [];
var wzBetType = 'none';
var wzSelectedItem = '';
var wzLastInput = 0;
var wzLastHud = 0;
applyEventTheme();
setInterval(applyEventTheme, 60000);
var actx = null;
var cgMuted = false;
function ac() {
  if (!actx) {
    try {
      actx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {}
  }
  return actx;
}
function tone(freq, dur, type, vol, when, slide) {
  if (cgMuted) return;
  var c = ac();
  if (!c) return;
  var t = c.currentTime + (when || 0);
  var o = c.createOscillator(),
    g = c.createGain();
  o.type = type || 'sine';
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
  g.gain.setValueAtTime(vol || 0.12, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  g.connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}
function sfxGen(r) {
  var b = [220, 330, 440, 550, 660, 880][Math.min(r, 5)];
  tone(b, 0.08, 'square', 0.05);
  tone(b * 1.5, 0.1, 'square', 0.04, 0.06);
  if (r >= 3) tone(b * 2, 0.15, 'triangle', 0.08, 0.03);
  if (r >= 4) {
    tone(b * 2.5, 0.18, 'sine', 0.1, 0.12);
    tone(b * 3.5, 0.22, 'sine', 0.09, 0.24);
  }
}
function sfxSell() {
  tone(880, 0.05, 'square', 0.06);
  tone(1318, 0.1, 'square', 0.05, 0.06);
  tone(1760, 0.12, 'square', 0.04, 0.12);
}
function sfxBuy() {
  tone(500, 0.1, 'triangle', 0.1);
  tone(740, 0.12, 'triangle', 0.1, 0.08);
  tone(1000, 0.2, 'triangle', 0.1, 0.16);
}
function sfxToast() {
  tone(660, 0.12, 'sine', 0.12);
  tone(990, 0.2, 'sine', 0.1, 0.1);
}
function sfxDoor() {
  tone(180, 0.25, 'sawtooth', 0.06, 0, 90);
  tone(240, 0.18, 'sine', 0.05, 0.05);
}
function sfxStep() {
  tone(90, 0.06, 'triangle', 0.02);
}
function float(x, y, text, color) {
  var el = document.createElement('div');
  el.className = 'float';
  el.textContent = text;
  el.style.left = x - 6 + 'px';
  el.style.top = y + 'px';
  el.style.color = color || '#7bdc78';
  document.body.appendChild(el);
  setTimeout(function () {
    return el.remove();
  }, 1200);
}
function burst(x, y, rar) {
  var layer = $('confettiLayer');
  var colors = [rar.color, '#fff', '#4fd1ff', '#ffb648'];
  var _loop = function _loop() {
    var c = document.createElement('div');
    c.className = 'confetti';
    c.style.left = x + 'px';
    c.style.top = y + 'px';
    c.style.background = colors[i % colors.length];
    c.style.setProperty('--dx', (Math.random() * 2 - 1) * 170 + 'px');
    c.style.setProperty('--dy', -60 - Math.random() * 170 + 'px');
    c.style.setProperty('--rot', Math.random() * 760 - 380 + 'deg');
    c.style.animationDuration = 0.9 + Math.random() * 1.1 + 's';
    layer.appendChild(c);
    setTimeout(function () {
      return c.remove();
    }, 2100);
  };
  for (var i = 0; i < 44; i++) {
    _loop();
  }
}
function shock(color) {
  var el = document.createElement('div');
  el.className = 'shock';
  el.style.color = color || '#4fd1ff';
  el.style.left = window.innerWidth / 2 + 'px';
  el.style.top = window.innerHeight * 0.42 + 'px';
  document.body.appendChild(el);
  setTimeout(function () {
    return el.remove();
  }, 720);
}
function screenFlash(color) {
  var el = document.createElement('div');
  el.className = 'flash';
  el.style.background = 'radial-gradient(circle at 50% 42%, ' + hexA(color, 0.34) + ', transparent 62%)';
  document.body.appendChild(el);
  setTimeout(function () {
    return el.remove();
  }, 520);
}
function shakeScreen() {
  var g = $('game');
  if (!g) return;
  g.classList.remove('shake');
  void g.offsetWidth;
  g.classList.add('shake');
  setTimeout(function () {
    return g.classList.remove('shake');
  }, 340);
}
function toast(title, desc, reward, color) {
  var box = $('toasts');
  var el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = '<div class="t-title" style="color:' + (color || '#ffb648') + '">' + title + '</div>' + (desc ? '<div class="t-desc">' + desc + '</div>' : '') + (reward ? '<div class="t-reward">+' + reward + '</div>' : '');
  box.appendChild(el);
  while (box.children.length > 4) box.removeChild(box.firstChild);
  setTimeout(function () {
    el.style.transition = 'opacity 0.4s';
    el.style.opacity = 0;
    setTimeout(function () {
      return el.remove();
    }, 420);
  }, 3200);
}
function announce(text) {
  var box = $('toasts');
  var el = document.createElement('div');
  el.className = 'toast announce';
  el.innerHTML = "<div class=\"t-title\" style=\"color:#ffb648\">\u26A0 ANNOUNCEMENT</div><div class=\"t-desc\">" + esc(text) + '</div>';
  box.appendChild(el);
  while (box.children.length > 4) box.removeChild(box.firstChild);
  setTimeout(function () {
    el.style.transition = 'opacity 0.4s';
    el.style.opacity = 0;
    setTimeout(function () {
      return el.remove();
    }, 420);
  }, 8000);
}
function playOmniversalAnimation(msg) {
  var overlay = $('omniversalOverlay');
  overlay.innerHTML = '';
  overlay.classList.add('active');
  var blackout = document.createElement('div');
  blackout.className = 'omni-blackout';
  overlay.appendChild(blackout);
  var numCracks = 35 + Math.floor(Math.random() * 25);
  var cracks = [];
  for (var i = 0; i < numCracks; i++) {
    setTimeout(function () {
      var crack = document.createElement('div');
      crack.className = 'omni-crack';
      var x = Math.random() * 100;
      var y = Math.random() * 100;
      var width = 2 + Math.random() * 5;
      var length = 60 + Math.random() * 250;
      var rotation = Math.random() * 360;
      crack.style.left = x + '%';
      crack.style.top = y + '%';
      crack.style.width = width + 'px';
      crack.style.height = length + 'px';
      crack.style.transform = "rotate(".concat(rotation, "deg)");
      overlay.appendChild(crack);
      cracks.push(crack);
    }, 800 + i * 50);
  }
  setTimeout(function () {
    cracks.forEach(function (crack) {
      var rect = crack.getBoundingClientRect();
      var centerX = window.innerWidth / 2;
      var centerY = window.innerHeight / 2;
      var crackX = rect.left + rect.width / 2;
      var crackY = rect.top + rect.height / 2;
      var dx = (crackX - centerX) * 2.5;
      var dy = (crackY - centerY) * 2.5;
      crack.style.setProperty('--tx', dx + 'px');
      crack.style.setProperty('--ty', dy + 'px');
      crack.classList.add('explode');
    });
  }, 4000);
  setTimeout(function () {
    var banner = document.createElement('div');
    banner.className = 'omni-banner';
    var itemDisplay = msg.item;
    var mutationText = msg.mutation ? " (".concat(msg.mutation.toUpperCase(), ")") : '';
    banner.innerHTML = "\n      <div class=\"omni-banner-title\">\u2726 OMNIVERSAL PULL \u2726</div>\n      <div class=\"omni-banner-player\">".concat(esc(msg.username), "</div>\n      <div class=\"omni-banner-item\">").concat(esc(itemDisplay)).concat(esc(mutationText), "</div>\n    ");
    overlay.appendChild(banner);
  }, 5000);
  setTimeout(function () {
    overlay.classList.remove('active');
    overlay.innerHTML = '';
  }, 9000);
  try {
    sfxToast();
  } catch (e) {}
}
function api(_x, _x2) {
  return _api.apply(this, arguments);
}
function _api() {
  _api = _asyncToGenerator(_regenerator().m(function _callee27(path, opts) {
    var headers, res, data, err, _t28;
    return _regenerator().w(function (_context27) {
      while (1) switch (_context27.p = _context27.n) {
        case 0:
          opts = opts || {};
          headers = Object.assign({
            'Content-Type': 'application/json'
          }, opts.headers || {});
          if (token) headers.Authorization = 'Bearer ' + token;
          _context27.n = 1;
          return fetch('/api' + path, Object.assign({}, opts, {
            headers: headers
          }));
        case 1:
          res = _context27.v;
          data = {};
          _context27.p = 2;
          _context27.n = 3;
          return res.json();
        case 3:
          data = _context27.v;
          _context27.n = 5;
          break;
        case 4:
          _context27.p = 4;
          _t28 = _context27.v;
        case 5:
          if (res.ok) {
            _context27.n = 6;
            break;
          }
          err = new Error(data.error || 'Request failed (' + res.status + ')');
          err.status = res.status;
          throw err;
        case 6:
          return _context27.a(2, data);
      }
    }, _callee27, null, [[2, 4]]);
  }));
  return _api.apply(this, arguments);
}
function showScreen(name) {
  $('authScreen').classList.toggle('hidden', name !== 'auth');
  $('dashScreen').classList.toggle('hidden', name !== 'dash');
  $('gameHud').classList.toggle('hidden', name !== 'game');
  var mc = $('mobileControls');
  if (mc) mc.classList.toggle('hidden', !(name === 'game' && isMobile));
  var wasGame = inGame;
  inGame = name === 'game';
  if (name !== 'game') closeAllModals();
  if (name === 'auth' || name === 'dash') cgFinishLoading();
  if (inGame && !wasGame) {
    cgGameplayStart();
    if (currentServer) cgEnterRoom(currentServer.id);
  } else if (!inGame && wasGame) {
    cgGameplayStop();
    cgLeaveRoom();
  }
}
var authMode = 'login';
$('tabLogin').addEventListener('click', function () {
  return setAuthMode('login');
});
$('tabRegister').addEventListener('click', function () {
  return setAuthMode('register');
});
function setAuthMode(m) {
  authMode = m;
  $('tabLogin').classList.toggle('active', m === 'login');
  $('tabRegister').classList.toggle('active', m === 'register');
  $('authSubmit').textContent = m === 'login' ? 'Sign In' : 'Create Account';
  $('authPass').setAttribute('autocomplete', m === 'login' ? 'current-password' : 'new-password');
  $('authError').textContent = '';
}
$('authForm').addEventListener('submit', function () {
  var _ref = _asyncToGenerator(_regenerator().m(function _callee(e) {
    var username, password, data, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          e.preventDefault();
          username = $('authUser').value.trim();
          password = $('authPass').value;
          $('authError').textContent = '';
          if (!(!username || !password)) {
            _context.n = 1;
            break;
          }
          $('authError').textContent = 'Enter a username and password';
          return _context.a(2);
        case 1:
          $('authSubmit').disabled = true;
          _context.p = 2;
          _context.n = 3;
          return api('/' + (authMode === 'login' ? 'login' : 'register'), {
            method: 'POST',
            body: JSON.stringify({
              username: username,
              password: password
            })
          });
        case 3:
          data = _context.v;
          token = data.token;
          localStorage.setItem('vaultoria_token', token);
          me = data.user;
          _context.n = 4;
          return loadMe();
        case 4:
          $('authPass').value = '';
          toast('WELCOME', 'Signed in as ' + me.username, null, '#4fd1ff');
          _context.n = 6;
          break;
        case 5:
          _context.p = 5;
          _t = _context.v;
          $('authError').textContent = _t.message;
        case 6:
          _context.p = 6;
          $('authSubmit').disabled = false;
          return _context.f(6);
        case 7:
          return _context.a(2);
      }
    }, _callee, null, [[2, 5, 6, 7]]);
  }));
  return function (_x3) {
    return _ref.apply(this, arguments);
  };
}());
var CG = window.CrazyGames && window.CrazyGames.SDK || null;
function cgAvailable() {
  try {
    return !!(CG && CG.user && CG.user.isUserAccountAvailable);
  } catch (e) {
    return false;
  }
}
function showCrazyGamesLogin(on) {
  $('cgDivider').style.display = on ? 'flex' : 'none';
  $('cgLoginBtn').style.display = on ? 'flex' : 'none';
}
function initCrazyGames() {
  return _initCrazyGames.apply(this, arguments);
}
function _initCrazyGames() {
  _initCrazyGames = _asyncToGenerator(_regenerator().m(function _callee28() {
    var _t29;
    return _regenerator().w(function (_context28) {
      while (1) switch (_context28.p = _context28.n) {
        case 0:
          if (CG) {
            _context28.n = 1;
            break;
          }
          return _context28.a(2);
        case 1:
          _context28.p = 1;
          if (!CG.init) {
            _context28.n = 2;
            break;
          }
          _context28.n = 2;
          return CG.init();
        case 2:
          _context28.n = 4;
          break;
        case 3:
          _context28.p = 3;
          _t29 = _context28.v;
        case 4:
          showCrazyGamesLogin(cgAvailable());
        case 5:
          return _context28.a(2);
      }
    }, _callee28, null, [[1, 3]]);
  }));
  return _initCrazyGames.apply(this, arguments);
}
function crazyLogin() {
  return _crazyLogin.apply(this, arguments);
}
function _crazyLogin() {
  _crazyLogin = _asyncToGenerator(_regenerator().m(function _callee29() {
    var btn, cgToken, data, _t30, _t31, _t32, _t33;
    return _regenerator().w(function (_context29) {
      while (1) switch (_context29.p = _context29.n) {
        case 0:
          if (!(!CG || !CG.user)) {
            _context29.n = 1;
            break;
          }
          $('authError').textContent = 'CrazyGames sign-in is only available on CrazyGames.';
          return _context29.a(2);
        case 1:
          btn = $('cgLoginBtn');
          $('authError').textContent = '';
          btn.disabled = true;
          _context29.p = 2;
          cgToken = null;
          _context29.p = 3;
          _context29.n = 4;
          return CG.user.getUserToken();
        case 4:
          cgToken = _context29.v;
          _context29.n = 6;
          break;
        case 5:
          _context29.p = 5;
          _t30 = _context29.v;
          cgToken = null;
        case 6:
          if (cgToken) {
            _context29.n = 13;
            break;
          }
          _context29.p = 7;
          _context29.n = 8;
          return CG.user.showAuthPrompt();
        case 8:
          _context29.n = 10;
          break;
        case 9:
          _context29.p = 9;
          _t31 = _context29.v;
        case 10:
          _context29.p = 10;
          _context29.n = 11;
          return CG.user.getUserToken();
        case 11:
          cgToken = _context29.v;
          _context29.n = 13;
          break;
        case 12:
          _context29.p = 12;
          _t32 = _context29.v;
          cgToken = null;
        case 13:
          if (cgToken) {
            _context29.n = 14;
            break;
          }
          $('authError').textContent = 'Could not reach your CrazyGames account. Please try again.';
          return _context29.a(2);
        case 14:
          _context29.n = 15;
          return api('/auth/crazygames', {
            method: 'POST',
            body: JSON.stringify({
              token: cgToken
            })
          });
        case 15:
          data = _context29.v;
          token = data.token;
          localStorage.setItem('vaultoria_token', token);
          me = data.user;
          _context29.n = 16;
          return loadMe();
        case 16:
          toast('WELCOME', 'Signed in with CrazyGames as ' + me.username, null, '#4fd1ff');
          _context29.n = 18;
          break;
        case 17:
          _context29.p = 17;
          _t33 = _context29.v;
          $('authError').textContent = _t33.message;
        case 18:
          _context29.p = 18;
          btn.disabled = false;
          return _context29.f(18);
        case 19:
          return _context29.a(2);
      }
    }, _callee29, null, [[10, 12], [7, 9], [3, 5], [2, 17, 18, 19]]);
  }));
  return _crazyLogin.apply(this, arguments);
}
function trySilentCrazyLogin() {
  return _trySilentCrazyLogin.apply(this, arguments);
}
function _trySilentCrazyLogin() {
  _trySilentCrazyLogin = _asyncToGenerator(_regenerator().m(function _callee30() {
    var who, cgToken, data, _t34, _t35, _t36;
    return _regenerator().w(function (_context30) {
      while (1) switch (_context30.p = _context30.n) {
        case 0:
          if (!(!CG || !CG.user || localStorage.getItem('vaultoria_token'))) {
            _context30.n = 1;
            break;
          }
          return _context30.a(2, false);
        case 1:
          _context30.p = 1;
          if (!CG.init) {
            _context30.n = 2;
            break;
          }
          _context30.n = 2;
          return CG.init();
        case 2:
          _context30.n = 4;
          break;
        case 3:
          _context30.p = 3;
          _t34 = _context30.v;
        case 4:
          if (cgAvailable()) {
            _context30.n = 5;
            break;
          }
          return _context30.a(2, false);
        case 5:
          who = null;
          _context30.p = 6;
          _context30.n = 7;
          return CG.user.getUser();
        case 7:
          who = _context30.v;
          _context30.n = 9;
          break;
        case 8:
          _context30.p = 8;
          _t35 = _context30.v;
          who = null;
        case 9:
          if (who) {
            _context30.n = 10;
            break;
          }
          return _context30.a(2, false);
        case 10:
          cgToken = null;
          _context30.p = 11;
          _context30.n = 12;
          return CG.user.getUserToken();
        case 12:
          cgToken = _context30.v;
          _context30.n = 14;
          break;
        case 13:
          _context30.p = 13;
          _t36 = _context30.v;
          cgToken = null;
        case 14:
          if (cgToken) {
            _context30.n = 15;
            break;
          }
          return _context30.a(2, false);
        case 15:
          _context30.n = 16;
          return api('/auth/crazygames', {
            method: 'POST',
            body: JSON.stringify({
              token: cgToken
            })
          });
        case 16:
          data = _context30.v;
          token = data.token;
          localStorage.setItem('vaultoria_token', token);
          me = data.user;
          _context30.n = 17;
          return loadMe();
        case 17:
          toast('WELCOME BACK', 'Signed in with CrazyGames as ' + me.username, null, '#4fd1ff');
          return _context30.a(2, true);
      }
    }, _callee30, null, [[11, 13], [6, 8], [1, 3]]);
  }));
  return _trySilentCrazyLogin.apply(this, arguments);
}
$('cgLoginBtn').addEventListener('click', crazyLogin);
function cgSDK() {
  try {
    return window.CrazyGames && window.CrazyGames.SDK || null;
  } catch (e) {
    return null;
  }
}
function cgGame() {
  try {
    var s = cgSDK();
    return s && s.game || null;
  } catch (e) {
    return null;
  }
}
var cgPostLoginDone = false;
var cgPendingRoom = null;
var cgSdkReady = false;
var cgScreenShown = false;
var cgLoadingDone = false;
function cgApplyMute() {
  var m = false;
  try {
    var g = cgGame();
    m = !!(g && g.settings && g.settings.muteAudio);
  } catch (e) {
    m = false;
  }
  cgMuted = m;
}
function cgLoadingStart() {
  try {
    var g = cgGame();
    if (g && g.loadingStart) g.loadingStart();
  } catch (e) {}
}
function cgLoadingStop() {
  try {
    var g = cgGame();
    if (g && g.loadingStop) g.loadingStop();
  } catch (e) {}
}
function cgFinishLoading() {
  cgScreenShown = true;
  cgTryFinishLoading();
}
function cgTryFinishLoading() {
  if (!cgSdkReady || !cgScreenShown || cgLoadingDone) return;
  cgLoadingDone = true;
  cgLoadingStop();
}
function cgGameplayStart() {
  try {
    var g = cgGame();
    if (g && g.gameplayStart) g.gameplayStart();
  } catch (e) {}
}
function cgGameplayStop() {
  try {
    var g = cgGame();
    if (g && g.gameplayStop) g.gameplayStop();
  } catch (e) {}
}
function cgHappytime() {
  try {
    var g = cgGame();
    if (g && g.happytime) g.happytime();
  } catch (e) {}
}
function cgEnterRoom(sid) {
  var g = cgGame();
  if (!g || !sid) return;
  var room = String(sid);
  try {
    g.updateRoom({
      roomId: room,
      isJoinable: true,
      inviteParams: {
        serverId: room
      }
    });
  } catch (e) {}
  try {
    if (g.showInviteButton) g.showInviteButton({
      serverId: room
    });
  } catch (e) {}
}
function cgLeaveRoom() {
  var g = cgGame();
  if (!g) return;
  try {
    if (g.hideInviteButton) g.hideInviteButton();
  } catch (e) {}
  try {
    if (g.leftRoom) g.leftRoom();
  } catch (e) {}
}
function cgJoinInvite(params) {
  var sid = parseInt(params && (params.serverId || params.roomId) || '', 10);
  if (!sid) return;
  if (token && me) enterServer(sid, 'World ' + sid);else {
    cgPendingRoom = sid;
    localStorage.setItem('vaultoria_pending_join', String(sid));
  }
}
function cgAfterLogin() {
  if (cgPostLoginDone) return;
  cgPostLoginDone = true;
  var pending = cgPendingRoom || localStorage.getItem('vaultoria_pending_join');
  if (pending) {
    cgPendingRoom = null;
    localStorage.removeItem('vaultoria_pending_join');
    var sid = parseInt(pending, 10);
    if (sid) {
      enterServer(sid, 'World ' + sid);
      return;
    }
  }
  var g = cgGame();
  if (g && g.isInstantMultiplayer) play();
}
function initCgGame() {
  var g = cgGame();
  if (!g) return;
  cgSdkReady = true;
  cgLoadingStart();
  cgApplyMute();
  try {
    if (g.addSettingsChangeListener) g.addSettingsChangeListener(cgApplyMute);
  } catch (e) {}
  try {
    if (g.addJoinRoomListener) g.addJoinRoomListener(cgJoinInvite);
  } catch (e) {}
  var inv = null;
  try {
    inv = g.inviteParams;
  } catch (e) {
    inv = null;
  }
  if (inv) cgJoinInvite(inv);
  cgTryFinishLoading();
}
initCrazyGames().then(initCgGame).catch(function () {});
function loadMe() {
  return _loadMe.apply(this, arguments);
}
function _loadMe() {
  _loadMe = _asyncToGenerator(_regenerator().m(function _callee31() {
    var data;
    return _regenerator().w(function (_context31) {
      while (1) switch (_context31.n) {
        case 0:
          _context31.n = 1;
          return api('/me');
        case 1:
          data = _context31.v;
          me = data.user;
          state = data.state;
          ownedProducts = Array.isArray(state.ownedProducts) ? state.ownedProducts : [];
          dailyData = data.daily || null;
          tutorialDone = !!state.tutorialDone;
          $('dashPanel').classList.add('hidden');
          renderDash();
          renderVault();
          showScreen('dash');
          refreshEvent();
          if (me.isAdmin && me.username === 'knowkey') {
            $('adminTab').style.display = 'block';
            initAdminPanel();
          }
          if (data.login && data.login.isNew) {
            setTimeout(function () {
              return toast("DAILY REWARD \xB7 DAY " + data.login.day, data.login.streak + ' day streak', '$' + fmt(data.login.reward), '#ffb648');
            }, 600);
          }
          cgAfterLogin();
        case 2:
          return _context31.a(2);
      }
    }, _callee31);
  }));
  return _loadMe.apply(this, arguments);
}
$('logoutBtn').addEventListener('click', function () {
  saveNow();
  token = null;
  me = null;
  state = null;
  localStorage.removeItem('vaultoria_token');
  disconnectWS();
  showScreen('auth');
});
function refreshState() {
  return _refreshState.apply(this, arguments);
}
function _refreshState() {
  _refreshState = _asyncToGenerator(_regenerator().m(function _callee32() {
    var data;
    return _regenerator().w(function (_context32) {
      while (1) switch (_context32.n) {
        case 0:
          _context32.n = 1;
          return api('/me');
        case 1:
          data = _context32.v;
          me = data.user;
          state = data.state;
          ownedProducts = Array.isArray(state.ownedProducts) ? state.ownedProducts : ownedProducts;
          dailyData = data.daily || null;
          tutorialDone = !!state.tutorialDone;
          renderVault();
        case 2:
          return _context32.a(2);
      }
    }, _callee32);
  }));
  return _refreshState.apply(this, arguments);
}
function onBreached(_x4) {
  return _onBreached.apply(this, arguments);
}
function _onBreached() {
  _onBreached = _asyncToGenerator(_regenerator().m(function _callee33(msg) {
    var took, _t37;
    return _regenerator().w(function (_context33) {
      while (1) switch (_context33.p = _context33.n) {
        case 0:
          took = [];
          if (msg.item) took.push(itemDisplayName(makeKey(msg.item.name, msg.item.mutation ? MUT_BY_ID[msg.item.mutation] || null : null)) + ' x' + msg.item.qty);
          if (msg.money > 0) took.push('$' + fmt(msg.money));
          toast('YOU WERE BREACHED', (msg.byName || 'Someone') + ' raided your vault' + (took.length ? " \u2014 stole " + took.join(' + ') : " \u2014 took your change"), null, '#ff6b8a');
          sfxToast();
          _context33.p = 1;
          _context33.n = 2;
          return refreshState();
        case 2:
          _context33.n = 4;
          break;
        case 3:
          _context33.p = 3;
          _t37 = _context33.v;
        case 4:
          renderBreachTargets();
        case 5:
          return _context33.a(2);
      }
    }, _callee33, null, [[1, 3]]);
  }));
  return _onBreached.apply(this, arguments);
}
function initAdminPanel() {
  $('adminAnnounceBtn').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee2() {
    var text, _t2;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          text = $('adminAnnounceText').value.trim();
          if (text) {
            _context2.n = 1;
            break;
          }
          return _context2.a(2, toast('ADMIN', 'Enter an announcement message', null, '#ff6b8a'));
        case 1:
          _context2.p = 1;
          _context2.n = 2;
          return api('/admin/announce', {
            method: 'POST',
            body: JSON.stringify({
              text: text
            })
          });
        case 2:
          toast('ADMIN', 'Announcement sent to all players', null, '#4fd1ff');
          $('adminAnnounceText').value = '';
          _context2.n = 4;
          break;
        case 3:
          _context2.p = 3;
          _t2 = _context2.v;
          toast('ERROR', _t2.message, null, '#ff6b8a');
        case 4:
          return _context2.a(2);
      }
    }, _callee2, null, [[1, 3]]);
  })));
  $('adminGuaranteeBtn').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee3() {
    var input, rarity, oddsMode, count, _t3;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          input = $('adminGuaranteeUser').value.trim();
          rarity = $('adminGuaranteeRarity').value;
          oddsMode = $('adminGuaranteeOdds').checked;
          if (input) {
            _context3.n = 1;
            break;
          }
          return _context3.a(2, toast('ADMIN', 'Enter a username or number', null, '#ff6b8a'));
        case 1:
          _context3.p = 1;
          if (!oddsMode) {
            _context3.n = 4;
            break;
          }
          count = parseInt(input);
          if (!(isNaN(count) || count < 1)) {
            _context3.n = 2;
            break;
          }
          return _context3.a(2, toast('ADMIN', 'Enter a valid number of players', null, '#ff6b8a'));
        case 2:
          _context3.n = 3;
          return api('/admin/guarantee-generate', {
            method: 'POST',
            body: JSON.stringify({
              username: 'random',
              rarity: rarity,
              count: count
            })
          });
        case 3:
          toast('ADMIN', count + ' random player(s) will get ' + rarity + ' on next generate', null, '#4fd1ff');
          _context3.n = 8;
          break;
        case 4:
          if (!(input.toLowerCase() === 'all')) {
            _context3.n = 6;
            break;
          }
          _context3.n = 5;
          return api('/admin/guarantee-generate', {
            method: 'POST',
            body: JSON.stringify({
              username: 'all',
              rarity: rarity
            })
          });
        case 5:
          toast('ADMIN', 'ALL players will get ' + rarity + ' on next generate', null, '#4fd1ff');
          _context3.n = 8;
          break;
        case 6:
          _context3.n = 7;
          return api('/admin/guarantee-generate', {
            method: 'POST',
            body: JSON.stringify({
              username: input,
              rarity: rarity
            })
          });
        case 7:
          toast('ADMIN', input + ' will get ' + rarity + ' on next generate', null, '#4fd1ff');
        case 8:
          $('adminGuaranteeUser').value = '';
          _context3.n = 10;
          break;
        case 9:
          _context3.p = 9;
          _t3 = _context3.v;
          toast('ERROR', _t3.message, null, '#ff6b8a');
        case 10:
          return _context3.a(2);
      }
    }, _callee3, null, [[1, 9]]);
  })));
  $('adminGiveBtn').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee4() {
    var username, item, quantity, mutation, _t4;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          username = $('adminGiveUser').value.trim();
          item = $('adminGiveItem').value.trim();
          quantity = parseInt($('adminGiveQty').value) || 1;
          mutation = $('adminGiveMutation').value || null;
          if (username) {
            _context4.n = 1;
            break;
          }
          return _context4.a(2, toast('ADMIN', 'Enter a username', null, '#ff6b8a'));
        case 1:
          if (item) {
            _context4.n = 2;
            break;
          }
          return _context4.a(2, toast('ADMIN', 'Enter an item name', null, '#ff6b8a'));
        case 2:
          _context4.p = 2;
          if (!(username.toLowerCase() === 'all')) {
            _context4.n = 4;
            break;
          }
          _context4.n = 3;
          return api('/admin/give-all', {
            method: 'POST',
            body: JSON.stringify({
              item: item,
              quantity: quantity,
              mutation: mutation
            })
          });
        case 3:
          toast('ADMIN', 'Gave ' + quantity + 'x ' + item + ' to all players', null, '#4fd1ff');
          _context4.n = 6;
          break;
        case 4:
          _context4.n = 5;
          return api('/admin/give-item', {
            method: 'POST',
            body: JSON.stringify({
              username: username,
              item: item,
              quantity: quantity,
              mutation: mutation
            })
          });
        case 5:
          toast('ADMIN', 'Gave ' + quantity + 'x ' + item + ' to ' + username, null, '#4fd1ff');
        case 6:
          $('adminGiveUser').value = '';
          $('adminGiveItem').value = '';
          $('adminGiveQty').value = '1';
          $('adminGiveMutation').value = '';
          _context4.n = 8;
          break;
        case 7:
          _context4.p = 7;
          _t4 = _context4.v;
          toast('ERROR', _t4.message, null, '#ff6b8a');
        case 8:
          return _context4.a(2);
      }
    }, _callee4, null, [[2, 7]]);
  })));
  $('adminSetMoneyBtn').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee5() {
    var username, amount, _t5;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          username = $('adminPlayerUser').value.trim();
          amount = parseInt($('adminPlayerValue').value) || 0;
          if (username) {
            _context5.n = 1;
            break;
          }
          return _context5.a(2, toast('ADMIN', 'Enter a username', null, '#ff6b8a'));
        case 1:
          if (!(amount < 0)) {
            _context5.n = 2;
            break;
          }
          return _context5.a(2, toast('ADMIN', 'Amount must be positive', null, '#ff6b8a'));
        case 2:
          _context5.p = 2;
          _context5.n = 3;
          return api('/admin/set-money', {
            method: 'POST',
            body: JSON.stringify({
              username: username,
              amount: amount
            })
          });
        case 3:
          toast('ADMIN', 'Set ' + username + ' money to $' + amount, null, '#4fd1ff');
          _context5.n = 5;
          break;
        case 4:
          _context5.p = 4;
          _t5 = _context5.v;
          toast('ERROR', _t5.message, null, '#ff6b8a');
        case 5:
          return _context5.a(2);
      }
    }, _callee5, null, [[2, 4]]);
  })));
  $('adminSetLevelBtn').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee6() {
    var username, level, _t6;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          username = $('adminPlayerUser').value.trim();
          level = parseInt($('adminPlayerValue').value) || 1;
          if (username) {
            _context6.n = 1;
            break;
          }
          return _context6.a(2, toast('ADMIN', 'Enter a username', null, '#ff6b8a'));
        case 1:
          if (!(level < 1 || level > 100)) {
            _context6.n = 2;
            break;
          }
          return _context6.a(2, toast('ADMIN', 'Level must be 1-100', null, '#ff6b8a'));
        case 2:
          _context6.p = 2;
          _context6.n = 3;
          return api('/admin/set-level', {
            method: 'POST',
            body: JSON.stringify({
              username: username,
              level: level
            })
          });
        case 3:
          toast('ADMIN', 'Set ' + username + ' level to ' + level, null, '#4fd1ff');
          _context6.n = 5;
          break;
        case 4:
          _context6.p = 4;
          _t6 = _context6.v;
          toast('ERROR', _t6.message, null, '#ff6b8a');
        case 5:
          return _context6.a(2);
      }
    }, _callee6, null, [[2, 4]]);
  })));
  $('adminClearItemsBtn').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee7() {
    var username, _t7;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.p = _context7.n) {
        case 0:
          username = $('adminPlayerUser').value.trim();
          if (username) {
            _context7.n = 1;
            break;
          }
          return _context7.a(2, toast('ADMIN', 'Enter a username', null, '#ff6b8a'));
        case 1:
          if (confirm('Clear all items for ' + username + '?')) {
            _context7.n = 2;
            break;
          }
          return _context7.a(2);
        case 2:
          _context7.p = 2;
          _context7.n = 3;
          return api('/admin/clear-items', {
            method: 'POST',
            body: JSON.stringify({
              username: username
            })
          });
        case 3:
          toast('ADMIN', 'Cleared all items for ' + username, null, '#4fd1ff');
          _context7.n = 5;
          break;
        case 4:
          _context7.p = 4;
          _t7 = _context7.v;
          toast('ERROR', _t7.message, null, '#ff6b8a');
        case 5:
          return _context7.a(2);
      }
    }, _callee7, null, [[2, 4]]);
  })));
  $('adminResetBtn').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee8() {
    var username, _t8;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.p = _context8.n) {
        case 0:
          username = $('adminPlayerUser').value.trim();
          if (username) {
            _context8.n = 1;
            break;
          }
          return _context8.a(2, toast('ADMIN', 'Enter a username', null, '#ff6b8a'));
        case 1:
          if (confirm('RESET ALL PROGRESS for ' + username + '? This cannot be undone!')) {
            _context8.n = 2;
            break;
          }
          return _context8.a(2);
        case 2:
          _context8.p = 2;
          _context8.n = 3;
          return api('/admin/reset-progress', {
            method: 'POST',
            body: JSON.stringify({
              username: username
            })
          });
        case 3:
          toast('ADMIN', 'Reset progress for ' + username, null, '#4fd1ff');
          _context8.n = 5;
          break;
        case 4:
          _context8.p = 4;
          _t8 = _context8.v;
          toast('ERROR', _t8.message, null, '#ff6b8a');
        case 5:
          return _context8.a(2);
      }
    }, _callee8, null, [[2, 4]]);
  })));
  $('adminKickBtn').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee9() {
    var username, _t9;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.p = _context9.n) {
        case 0:
          username = $('adminPlayerUser').value.trim();
          if (username) {
            _context9.n = 1;
            break;
          }
          return _context9.a(2, toast('ADMIN', 'Enter a username', null, '#ff6b8a'));
        case 1:
          _context9.p = 1;
          _context9.n = 2;
          return api('/admin/kick', {
            method: 'POST',
            body: JSON.stringify({
              username: username
            })
          });
        case 2:
          toast('ADMIN', 'Kicked ' + username + ' from the server', null, '#4fd1ff');
          _context9.n = 4;
          break;
        case 3:
          _context9.p = 3;
          _t9 = _context9.v;
          toast('ERROR', _t9.message, null, '#ff6b8a');
        case 4:
          return _context9.a(2);
      }
    }, _callee9, null, [[1, 3]]);
  })));
  $('adminBanBtn').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee0() {
    var username, _t0;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.p = _context0.n) {
        case 0:
          username = $('adminPlayerUser').value.trim();
          if (username) {
            _context0.n = 1;
            break;
          }
          return _context0.a(2, toast('ADMIN', 'Enter a username', null, '#ff6b8a'));
        case 1:
          if (confirm('Ban ' + username + ' for 1 hour?')) {
            _context0.n = 2;
            break;
          }
          return _context0.a(2);
        case 2:
          _context0.p = 2;
          _context0.n = 3;
          return api('/admin/ban', {
            method: 'POST',
            body: JSON.stringify({
              username: username,
              minutes: 60
            })
          });
        case 3:
          toast('ADMIN', 'Banned ' + username + ' for 1 hour', null, '#ff4d5e');
          _context0.n = 5;
          break;
        case 4:
          _context0.p = 4;
          _t0 = _context0.v;
          toast('ERROR', _t0.message, null, '#ff6b8a');
        case 5:
          return _context0.a(2);
      }
    }, _callee0, null, [[2, 4]]);
  })));
  $('adminMuteBtn').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee1() {
    var username, _t1;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.p = _context1.n) {
        case 0:
          username = $('adminPlayerUser').value.trim();
          if (username) {
            _context1.n = 1;
            break;
          }
          return _context1.a(2, toast('ADMIN', 'Enter a username', null, '#ff6b8a'));
        case 1:
          if (confirm('Mute ' + username + ' for 1 hour?')) {
            _context1.n = 2;
            break;
          }
          return _context1.a(2);
        case 2:
          _context1.p = 2;
          _context1.n = 3;
          return api('/admin/mute', {
            method: 'POST',
            body: JSON.stringify({
              username: username,
              minutes: 60
            })
          });
        case 3:
          toast('ADMIN', 'Muted ' + username + ' for 1 hour', null, '#696969');
          _context1.n = 5;
          break;
        case 4:
          _context1.p = 4;
          _t1 = _context1.v;
          toast('ERROR', _t1.message, null, '#ff6b8a');
        case 5:
          return _context1.a(2);
      }
    }, _callee1, null, [[2, 4]]);
  })));
  $('adminRestartBtn').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee10() {
    var _t10;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.p = _context10.n) {
        case 0:
          if (confirm('RESTART THE ENTIRE SERVER? All players will be disconnected!')) {
            _context10.n = 1;
            break;
          }
          return _context10.a(2);
        case 1:
          if (confirm('Are you ABSOLUTELY SURE? This will kick everyone out!')) {
            _context10.n = 2;
            break;
          }
          return _context10.a(2);
        case 2:
          _context10.p = 2;
          _context10.n = 3;
          return api('/admin/restart', {
            method: 'POST',
            body: JSON.stringify({})
          });
        case 3:
          toast('ADMIN', 'Server restart initiated...', null, '#ff4d5e');
          _context10.n = 5;
          break;
        case 4:
          _context10.p = 4;
          _t10 = _context10.v;
          toast('ERROR', _t10.message, null, '#ff6b8a');
        case 5:
          return _context10.a(2);
      }
    }, _callee10, null, [[2, 4]]);
  })));
}
function onTradeRequest(msg) {
  var reqId = msg.requestId || msg.id;
  if (pendingTradeReqs.find(function (x) {
    return x.id === reqId;
  })) return;
  pendingTradeReqs.push({
    id: reqId,
    fromName: msg.fromName
  });
  if (!$('tradeModal').classList.contains('hidden') && !activeTrade) renderPendingReqs();
  toast('TRADE REQUEST', msg.fromName + ' wants to trade with you', null, '#4fd1ff');
}
function onTradeOpened(msg) {
  activeTrade = msg.trade;
  if (!$('tradeModal').classList.contains('hidden')) {
    $('tradeStart').classList.add('hidden');
    $('tradeBuilder').classList.remove('hidden');
    renderTrade();
  }
}
function onTradeDone(msg) {
  state = msg.state;
  activeTrade = null;
  toast('TRADE COMPLETE', 'Your trade was successful', null, '#7bdc78');
  if (!$('tradeModal').classList.contains('hidden')) {
    $('tradeStart').classList.remove('hidden');
    $('tradeBuilder').classList.add('hidden');
    renderPendingReqs();
    loadOnline();
  }
  renderVault();
}
function onTradeCancelled(msg) {
  activeTrade = null;
  toast('TRADE CANCELLED', 'The trade was cancelled', null, '#8b93bd');
  if (!$('tradeModal').classList.contains('hidden')) {
    $('tradeStart').classList.remove('hidden');
    $('tradeBuilder').classList.add('hidden');
    renderPendingReqs();
    loadOnline();
  }
}
function onTradeDeclined(msg) {
  toast('DECLINED', msg.fromName + ' declined your trade request', null, '#8b93bd');
  pendingTradeReqs = pendingTradeReqs.filter(function (x) {
    return x.id !== msg.id;
  });
  if (!$('tradeModal').classList.contains('hidden') && !activeTrade) renderPendingReqs();
}
function pollTrade() {
  return _pollTrade.apply(this, arguments);
}
function _pollTrade() {
  _pollTrade = _asyncToGenerator(_regenerator().m(function _callee34() {
    var r, _t38;
    return _regenerator().w(function (_context34) {
      while (1) switch (_context34.p = _context34.n) {
        case 0:
          if (activeTrade) {
            _context34.n = 1;
            break;
          }
          return _context34.a(2);
        case 1:
          _context34.p = 1;
          _context34.n = 2;
          return api('/trade/' + activeTrade.id);
        case 2:
          r = _context34.v;
          if (r.trade) {
            activeTrade = r.trade;
            if (!$('tradeModal').classList.contains('hidden')) renderTrade();
          }
          _context34.n = 4;
          break;
        case 3:
          _context34.p = 3;
          _t38 = _context34.v;
        case 4:
          return _context34.a(2);
      }
    }, _callee34, null, [[1, 3]]);
  }));
  return _pollTrade.apply(this, arguments);
}
function nearWheel() {
  var cx = player.x + player.w / 2,
    cy = player.y + player.h / 2;
  return Math.hypot(cx - EL.x, cy - EL.y) < EL.r + 30;
}
function eventActive() {
  return !!(ev && ev.active);
}
function refreshEvent() {
  return _refreshEvent.apply(this, arguments);
}
function _refreshEvent() {
  _refreshEvent = _asyncToGenerator(_regenerator().m(function _callee35() {
    var r, _t39;
    return _regenerator().w(function (_context35) {
      while (1) switch (_context35.p = _context35.n) {
        case 0:
          _context35.p = 0;
          _context35.n = 1;
          return api('/event');
        case 1:
          r = _context35.v;
          ev = r.event;
          renderEventTag();
          if (!$('wheelModal').classList.contains('hidden')) renderWheelModal();
          _context35.n = 3;
          break;
        case 2:
          _context35.p = 2;
          _t39 = _context35.v;
        case 3:
          return _context35.a(2);
      }
    }, _callee35, null, [[0, 2]]);
  }));
  return _refreshEvent.apply(this, arguments);
}
function renderEventTag() {
  var tag = $('eventTag');
  if (!tag) return;
  var now = Date.now();
  if (ev && (ev.active || ev.startsAt && ev.startsAt - now < 120000)) {
    tag.classList.remove('hidden');
    if (ev.active) {
      tag.textContent = 'ELECTRIC ' + Math.max(0, Math.ceil((ev.endsAt - now) / 1000)) + 's';
      tag.classList.add('live');
      tag.classList.remove('soon');
    } else {
      tag.textContent = 'ELECTRIC IN ' + Math.max(0, Math.ceil((ev.startsAt - now) / 1000)) + 's';
      tag.classList.add('soon');
      tag.classList.remove('live');
    }
  } else {
    tag.classList.add('hidden');
  }
}
function onElectricMsg(msg) {
  if (msg.type === 'electricNotice') {
    var sec = Math.max(0, Math.ceil((msg.startsAt - Date.now()) / 1000));
    toast('ELECTRIC EVENT', 'The Electric Wheel awakens at the center of the world in ' + sec + 's', null, '#8affd8');
    sfxToast();
  } else if (msg.on) {
    toast('ELECTRIC EVENT', "The wheel is live \u2014 hurry to the center of the world!", null, '#8affd8');
    sfxToast();
  } else {
    toast('ELECTRIC EVENT', 'The Electric Wheel powers down...', null, '#8b93bd');
  }
  refreshEvent();
}
function onWheelMsg(msg) {
  var name = itemDisplayName(makeKey(msg.item.name, msg.item.mutation ? MUT_BY_ID[msg.item.mutation] || null : null));
  addChat('sys', '', msg.name + " spun the wheel \u2014 " + name + (msg.jackpot ? ' (ELECTRIC!)' : ''));
}
var WHEEL_SLICE = Math.PI * 2 / 8;
var wheelSpin = {
  angle: 0,
  spinning: false,
  raf: 0
};
var wheelSpinCtxObj = null;
function wheelSpinCtx() {
  if (!wheelSpinCtxObj) {
    wheelSpinCtxObj = document.getElementById('wheelSpinCanvas').getContext('2d');
  }
  return wheelSpinCtxObj;
}
function drawWheelSpinFrame(ctx, angle, spinning) {
  var S = 180;
  ctx.clearRect(0, 0, S, S);
  var g = ctx.createRadialGradient(90, 90, 18, 90, 90, 110);
  g.addColorStop(0, 'rgba(138,255,216,0.30)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(90, 90, 90, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.translate(90, 90);
  ctx.rotate(angle);
  for (var i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 84, i * WHEEL_SLICE, (i + 1) * WHEEL_SLICE);
    ctx.closePath();
    ctx.fillStyle = i % 2 ? '#5a7bff' : '#ff4fd8';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.fillStyle = '#0b0f1e';
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = spinning ? '#8affd8' : '#c8b8ff';
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = spinning ? 'rgba(138,255,216,0.9)' : 'rgba(150,120,255,0.7)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(90, 90, 92, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = spinning ? '#8affd8' : '#c8b8ff';
  ctx.beginPath();
  ctx.moveTo(90, 8);
  ctx.lineTo(83, 36);
  ctx.lineTo(97, 36);
  ctx.closePath();
  ctx.fill();
}
function startWheelSpin(cb) {
  if (wheelSpin.spinning) return;
  var c = document.getElementById('wheelSpinCanvas');
  if (!c) {
    if (cb) {
      cb();
    }
    return;
  }
  var dpr = Math.min(2, window.devicePixelRatio || 1);
  var S = 180;
  c.width = S * dpr;
  c.height = S * dpr;
  var ctx = c.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(dpr, dpr);
  var t0 = performance.now();
  var duration = 1800;
  var from = wheelSpin.angle;
  var to = from + Math.PI * 14 + Math.random() * Math.PI * 2;
  var _tick = function tick(ts) {
    var t = Math.min(1, (ts - t0) / duration);
    var e = 1 - Math.pow(1 - t, 3);
    wheelSpin.angle = from + (to - from) * e;
    drawWheelSpinFrame(ctx, wheelSpin.angle, true);
    if (t < 1) {
      wheelSpin.raf = requestAnimationFrame(_tick);
    } else {
      cancelAnimationFrame(wheelSpin.raf);
      wheelSpin.spinning = false;
      wheelSpin.angle = Math.floor(wheelSpin.angle / WHEEL_SLICE) * WHEEL_SLICE;
      drawWheelSpinFrame(ctx, wheelSpin.angle, false);
      if (cb) {
        cb();
      }
    }
  };
  wheelSpin.spinning = true;
  wheelSpin.raf = requestAnimationFrame(_tick);
}
function openWheel() {
  return _openWheel.apply(this, arguments);
}
function _openWheel() {
  _openWheel = _asyncToGenerator(_regenerator().m(function _callee36() {
    return _regenerator().w(function (_context36) {
      while (1) switch (_context36.n) {
        case 0:
          if (inGame) {
            _context36.n = 1;
            break;
          }
          return _context36.a(2);
        case 1:
          closeAllModals();
          $('wheelModal').classList.remove('hidden');
          $('wheelResult').innerHTML = '';
          renderWheelModal();
          _context36.n = 2;
          return refreshEvent();
        case 2:
          if (eventActive()) startWheelSpin();
        case 3:
          return _context36.a(2);
      }
    }, _callee36);
  }));
  return _openWheel.apply(this, arguments);
}
function renderWheelModal() {
  if (!state) return;
  $('wMoney').textContent = '$' + fmt(state.money);
  var info = $('wheelInfo');
  var spin = $('wheelSpin');
  var canvas = $('wheelSpinCanvas');
  var nextIn = ev && ev.startsAt ? Math.max(0, Math.ceil((ev.startsAt - Date.now()) / 1000)) : 0;
  if (!ev || !ev.active) {
    info.innerHTML = "The wheel is resting. It awakens for 90 seconds roughly every hour at the center of the world \u2014 next event in <b>" + nextIn + 's</b>.';
    spin.disabled = true;
    spin.textContent = 'NOT LIVE';
    if (canvas) canvas.style.display = 'none';
    return;
  }
  if (canvas) canvas.style.display = 'block';
  var end = Math.max(0, ev.endsAt - Date.now());
  info.innerHTML = 'Live for <b>' + Math.ceil(end / 1000) + "s</b> \xB7 <b>" + ev.remaining + "</b> items left on the wheel \xB7 your spins: <b>" + ev.spinsLeft + '</b>/' + ev.maxSpins;
  var broke = state.money < ev.cost;
  spin.disabled = ev.spinsLeft <= 0 || ev.remaining <= 0 || broke;
  spin.textContent = broke ? 'NEED $' + fmt(ev.cost) : (ev.cost > 0 ? 'SPIN $' + fmt(ev.cost) : 'SPIN FREE') + (ev.spinsLeft <= 0 ? " \u2014 MAX SPINS" : '');
}
$('wheelSpin').addEventListener('click', function () {
  if (wheelSpin.spinning) return;
  startWheelSpin(function () {
    return runWheelSpin();
  });
});
function runWheelSpin() {
  return _runWheelSpin.apply(this, arguments);
}
function _runWheelSpin() {
  _runWheelSpin = _asyncToGenerator(_regenerator().m(function _callee37() {
    var r, name, _t40;
    return _regenerator().w(function (_context37) {
      while (1) switch (_context37.p = _context37.n) {
        case 0:
          _context37.p = 0;
          _context37.n = 1;
          return api('/event/spin', {
            method: 'POST'
          });
        case 1:
          r = _context37.v;
          state = r.state;
          renderVault();
          ev = r.event;
          renderWheelModal();
          renderEventTag();
          name = itemDisplayName(makeKey(r.item, r.mutation ? MUT_BY_ID[r.mutation] || null : null));
          $('wheelResult').innerHTML = '<div class="empty-note" style="padding:10px 0;text-align:center"><div style="font-weight:800;color:#8affd8;font-size:16px">' + name + (r.jackpot ? " \u2014 ELECTRIC!" : '') + '</div><div style="font-size:12px;color:#8b93bd">-\$' + fmt(r.cost) + '</div></div>';
          sfxBuy();
          if (r.newAch && r.newAch.length) showNewAch(r.newAch);
          _context37.n = 3;
          break;
        case 2:
          _context37.p = 2;
          _t40 = _context37.v;
          toast('OOPS', _t40.message, null, '#ff6b8a');
        case 3:
          return _context37.a(2);
      }
    }, _callee37, null, [[0, 2]]);
  }));
  return _runWheelSpin.apply(this, arguments);
}
function renderDash() {
  if (!me) return;
  $('dashWho').textContent = 'Signed in as ' + me.username;
  $('dashMoney').textContent = '$' + fmt(state.money);
  $('dashLevel').textContent = 'Lv ' + state.level;
  applyEventTheme();
}
$('playBtn').addEventListener('click', play);
$('eventBtn').addEventListener('click', function () {
  window.location.href = '/event';
});
$('serversBtn').addEventListener('click', function () {
  window.location.href = '/servers';
});
$('profilesBtn').addEventListener('click', function () {
  window.location.href = '/profiles';
});
$('settingsBtn').addEventListener('click', function () {
  window.location.href = '/settings';
});
$('customizeBtn').addEventListener('click', function () {
  window.location.href = '/customize';
});
$('storeBtn').addEventListener('click', function () {
  window.location.href = '/store';
});
$('battlePassBtn').addEventListener('click', function () {
  window.location.href = '/store?tab=pass';
});
$('normalWorldBtn').addEventListener('click', play);
function play() {
  return _play.apply(this, arguments);
}
function _play() {
  _play = _asyncToGenerator(_regenerator().m(function _callee38() {
    var p, _yield$api, servers, target, created, _t41;
    return _regenerator().w(function (_context38) {
      while (1) switch (_context38.p = _context38.n) {
        case 0:
          _context38.p = 0;
          p = $('dashPanel');
          p.classList.remove('hidden');
          p.innerHTML = '<div class="spinner">Finding an open world...</div>';
          _context38.n = 1;
          return api('/servers');
        case 1:
          _yield$api = _context38.v;
          servers = _yield$api.servers;
          target = servers.find(function (s) {
            return s.members < s.capacity;
          });
          if (!target && servers.length) target = servers[0];
          if (target) {
            _context38.n = 3;
            break;
          }
          _context38.n = 2;
          return api('/servers', {
            method: 'POST',
            body: JSON.stringify({
              name: 'Keepers World'
            })
          });
        case 2:
          created = _context38.v;
          target = created.server;
        case 3:
          _context38.n = 4;
          return enterServer(target.id, 'World ' + target.id);
        case 4:
          refreshEvent();
          _context38.n = 6;
          break;
        case 5:
          _context38.p = 5;
          _t41 = _context38.v;
          toast('OOPS', _t41.message, null, '#ff6b8a');
        case 6:
          return _context38.a(2);
      }
    }, _callee38, null, [[0, 5]]);
  }));
  return _play.apply(this, arguments);
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c];
  });
}
function enterServer(_x5, _x6) {
  return _enterServer.apply(this, arguments);
}
function _enterServer() {
  _enterServer = _asyncToGenerator(_regenerator().m(function _callee39(sid, name) {
    var r, savedOk, b, _t42, _t43;
    return _regenerator().w(function (_context39) {
      while (1) switch (_context39.p = _context39.n) {
        case 0:
          _context39.p = 0;
          _context39.n = 1;
          return api('/servers/' + sid + '/join', {
            method: 'POST'
          });
        case 1:
          r = _context39.v;
          mySlot = r.slot;
          currentServer = {
            id: sid
          };
          state.tutorialDone = tutorialDone;
          savedOk = state.px > WALL && state.px < WORLD_W - WALL && state.py > WALL && state.py < WORLD_H - WALL;
          if (!savedOk || !tutorialDone) {
            player.x = SPAWN.x;
            player.y = SPAWN.y;
          } else {
            player.x = state.px;
            player.y = state.py;
          }
          showScreen('game');
          resize();
          transitionTo('World ' + currentServer.id);
          $('hint').textContent = "WASD / Arrows to walk \xB7 E to open your vault";
          connectWS();
          refreshTutorial();
          renderVault();
          addChat('sys', 'You joined World ' + currentServer.id + ' (slot ' + (mySlot + 1) + '/8).');
          refreshEvent();
          _context39.p = 2;
          _context39.n = 3;
          return api('/boss');
        case 3:
          b = _context39.v;
          if (b) {
            if (b.boss) onBoss(b.boss);
            setBossYou(b.you);
          }
          _context39.n = 5;
          break;
        case 4:
          _context39.p = 4;
          _t42 = _context39.v;
        case 5:
          _context39.n = 7;
          break;
        case 6:
          _context39.p = 6;
          _t43 = _context39.v;
          toast('OOPS', _t43.message, null, '#ff6b8a');
        case 7:
          return _context39.a(2);
      }
    }, _callee39, null, [[2, 4], [0, 6]]);
  }));
  return _enterServer.apply(this, arguments);
}
function connectWS() {
  disconnectWS();
  var proto = location.protocol === 'https:' ? 'wss' : 'ws';
  var sock = new WebSocket(proto + '://' + location.host + '/ws?token=' + encodeURIComponent(token));
  ws = sock;
  sock.addEventListener('open', function () {
    if (sock !== ws || !currentServer) return;
    sock.send(JSON.stringify({
      type: 'join',
      serverId: currentServer.id,
      x: player.x,
      y: player.y
    }));
    if (inArena && arena) sock.send(JSON.stringify({
      type: 'warzoneEnter',
      matchId: arena.matchId
    }));
  });
  sock.addEventListener('message', function (ev) {
    if (sock !== ws) return;
    var msg;
    try {
      msg = JSON.parse(ev.data);
    } catch (e) {
      return;
    }
    if (msg.type === 'members') onMembers(msg.members);else if (msg.type === 'move') onRemoteMove(msg);else if (msg.type === 'say') addChat('chat', msg.name, msg.text);else if (msg.type === 'warzoneMatched') onWarzoneMatched(msg);else if (msg.type === 'warzoneChallenge') onWarzoneChallenge(msg);else if (msg.type === 'warzoneChallengeDeclined') onWarzoneChallengeDeclined(msg);else if (msg.type === 'warzoneLobby') onWarzoneLobby(msg);else if (msg.type === 'warzoneStart' || msg.type === 'warzoneResume') onWarzoneStart(msg);else if (msg.type === 'warzoneState') onWarzoneState(msg);else if (msg.type === 'warzoneResult') onWarzoneResult(msg);else if (msg.type === 'warzoneCancelled') onWarzoneCancelled(msg);else if (msg.type === 'warzoneOpponentDisconnected') onWarzoneDisconnected(msg);else if (msg.type === 'warzoneOpponentReconnected') onWarzoneReconnected(msg);else if (msg.type === 'boss') onBoss(msg.boss);else if (msg.type === 'bossDefeated') onBossDefeated(msg.boss);else if (msg.type === 'breached') onBreached(msg);else if (msg.type === 'tradeRequest') onTradeRequest(msg);else if (msg.type === 'tradeOpened') onTradeOpened(msg);else if (msg.type === 'tradeDone') onTradeDone(msg);else if (msg.type === 'tradeCancelled') onTradeCancelled(msg);else if (msg.type === 'tradeDeclined') onTradeDeclined(msg);else if (msg.type === 'tradeUpdate') pollTrade();else if (msg.type === 'electric' || msg.type === 'electricNotice') onElectricMsg(msg);else if (msg.type === 'wheel') onWheelMsg(msg);else if (msg.type === 'restart') onRestart();else if (msg.type === 'spectate') onSpectate(msg);else if (msg.type === 'reload') location.reload();else if (msg.type === 'announce') announce(msg.text);else if (msg.type === 'omniversalPull') playOmniversalAnimation(msg);else if (msg.type === 'adminGift') {
      toast('GIFT', msg.text || 'An admin gave you an item', null, '#4fd1ff');
      if (state) refreshState().catch(function () {});
    } else if (msg.type === 'sayDenied') {
      toast('CHAT', msg.reason, null, '#ff6b8a');
    }
  });
  sock.addEventListener('close', function () {
    var _ref11 = _asyncToGenerator(_regenerator().m(function _callee11(ev) {
      var _t11, _t12;
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.p = _context11.n) {
          case 0:
            if (!(sock !== ws)) {
              _context11.n = 1;
              break;
            }
            return _context11.a(2);
          case 1:
            if (!(ev.code === 4003)) {
              _context11.n = 2;
              break;
            }
            toast('BANNED', 'You have been banned by an admin.', null, '#ff6b8a');
            token = null;
            localStorage.removeItem('vaultoria_token');
            setTimeout(function () {
              return location.reload();
            }, 1200);
            return _context11.a(2);
          case 2:
            if (!(ev.code === 4004)) {
              _context11.n = 7;
              break;
            }
            toast('REMOVED', 'An admin kicked you from the world.', null, '#ff6b8a');
            currentServer = null;
            mySlot = -1;
            _context11.p = 3;
            _context11.n = 4;
            return loadMe();
          case 4:
            _context11.n = 6;
            break;
          case 5:
            _context11.p = 5;
            _t11 = _context11.v;
          case 6:
            showScreen('dash');
            return _context11.a(2);
          case 7:
            if (!(inGame && token && currentServer)) {
              _context11.n = 12;
              break;
            }
            _context11.p = 8;
            _context11.n = 9;
            return api('/servers/' + currentServer.id + '/join', {
              method: 'POST'
            });
          case 9:
            _context11.n = 11;
            break;
          case 10:
            _context11.p = 10;
            _t12 = _context11.v;
          case 11:
            if (inGame && currentServer && ws === sock) {
              clearTimeout(wsTimer);
              wsTimer = setTimeout(connectWS, 1200);
            }
          case 12:
            return _context11.a(2);
        }
      }, _callee11, null, [[8, 10], [3, 5]]);
    }));
    return function (_x7) {
      return _ref11.apply(this, arguments);
    };
  }());
  sock.addEventListener('error', function () {});
}
function disconnectWS() {
  clearTimeout(wsTimer);
  if (ws) {
    var old = ws;
    ws = null;
    try {
      old.close();
    } catch (e) {}
  }
  for (var k in others) {
    delete others[k];
    trailClear(k);
  }
  trailClear('me');
  members = [];
}
function wsSend(obj) {
  if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj));
}
function onMembers(list) {
  members = list;
  var seen = {};
  var _iterator2 = _createForOfIteratorHelper(list),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var m = _step2.value;
      seen[m.id] = true;
      if (m.id === me.id) continue;
      if (!m.online) continue;
      if (!others[m.id]) {
        var vp = VAULT_POS[m.slot] || SPAWN;
        others[m.id] = {
          id: m.id,
          username: m.username,
          slot: m.slot,
          x: m.x == null ? vp.x : m.x,
          y: m.y == null ? vp.y : m.y,
          tx: m.x == null ? vp.x : m.x,
          ty: m.y == null ? vp.y : m.y,
          online: m.online,
          moving: false,
          facing: {
            x: 1,
            y: 0
          },
          walk: 0,
          hue: (m.slot * 47 + 180) % 360,
          customColor: m.customColor || null,
          customTrail: m.customTrail || 'none'
        };
      } else {
        others[m.id].online = m.online;
        others[m.id].customColor = m.customColor || null;
        others[m.id].customTrail = m.customTrail || 'none';
        if (m.x != null) {
          others[m.id].tx = m.x;
          others[m.id].ty = m.y;
        }
      }
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  for (var id in others) if (!seen[id]) {
    delete others[id];
    trailClear(id);
  }
  updateHudMeta();
}
function onRemoteMove(msg) {
  var o = others[msg.id];
  if (!o) return;
  o.tx = msg.x;
  o.ty = msg.y;
  o.moving = msg.moving;
  o.facing = msg.facing || o.facing;
  o.zone = msg.zone || 'world';
}
function renderBossUi() {
  var bar = $('bossBar');
  var nameEl = $('bossName');
  var hpEl = $('bossHp');
  var maxEl = $('bossMaxHp');
  var fillEl = $('bossFill');
  var poolEl = $('bossPool');
  var payoutEl = $('bossPayout');
  if (!bar || !bossState) {
    if (bar) bar.classList.add('hidden');
    return;
  }
  var hp = Math.max(0, Number(bossState.hp) || 0);
  var maxHp = Math.max(1, Number(bossState.maxHp) || Number(bossState.max_hp) || hp);
  if (nameEl) nameEl.textContent = bossState.name || 'World Boss';
  if (hpEl) hpEl.textContent = fmt(hp);
  if (maxEl) maxEl.textContent = fmt(maxHp);
  if (fillEl) fillEl.style.width = Math.max(0, Math.min(100, hp / maxHp * 100)) + '%';
  if (poolEl) poolEl.textContent = fmt(bossState.poolValue || 0);
  if (payoutEl) payoutEl.textContent = fmt(bossState.youPayout || 0);
  bar.classList.remove('hidden');
}
function updateHudMeta() {
  var online = members.filter(function (m) {
    return m.online;
  }).length || (inGame ? 1 : 0);
  $('hudServer').textContent = currentServer ? 'World ' + currentServer.id : 'World';
  $('hudOnline').textContent = online + ' / ' + SERVER_CAPACITY + ' online';
  renderBossUi();
}
var canvas = $('game');
var ctx = canvas.getContext('2d');
var viewW = 0,
  viewH = 0,
  dpr = 1;
var camX = 0,
  camY = 0,
  camSet = false;
var lastStep = 0,
  lastSent = 0;
var player = {
  x: SPAWN.x,
  y: SPAWN.y,
  w: 40,
  h: 58,
  facing: {
    x: 1,
    y: 0
  },
  walk: 0,
  moving: false
};
var solidList = [];
var MOTES = [];
(function () {
  var cols = ['#4fd1ff', '#b14dff', '#ffb648', '#7bdc78', '#ffffff'];
  for (var i = 0; i < 52; i++) {
    MOTES.push({
      x: Math.random() * WORLD_W,
      y: Math.random() * WORLD_H,
      r: 0.8 + Math.random() * 1.8,
      a: 0.15 + Math.random() * 0.35,
      p: Math.random() * Math.PI * 2,
      sp: 1200 + Math.random() * 2600,
      sp2: 1500 + Math.random() * 3000,
      tw: 800 + Math.random() * 1800,
      rise: 4 + Math.random() * 14,
      color: cols[i % cols.length]
    });
  }
})();
function addSolid(x, y, w, h) {
  solidList.push({
    x: x,
    y: y,
    w: w,
    h: h
  });
}
function buildSolids() {
  solidList.length = 0;
  addSolid(0, 0, WORLD_W, WALL);
  addSolid(0, WORLD_H - WALL, WORLD_W, WALL);
  addSolid(0, 0, WALL, WORLD_H);
  addSolid(WORLD_W - WALL, 0, WALL, WORLD_H);
  addSolid(1350, 140, 100, 100);
  addSolid(1350, 1460, 100, 100);
  addSolid(660, 800, 100, 100);
  addSolid(2040, 800, 100, 100);
}
function aabb(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
function solidAt(body) {
  var _iterator3 = _createForOfIteratorHelper(solidList),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var s = _step3.value;
      if (aabb(body, s)) return true;
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  return false;
}
function movePlayer(dx, dy) {
  var nx = {
    x: player.x + dx,
    y: player.y,
    w: player.w,
    h: player.h
  };
  if (nx.x >= WALL && nx.x + nx.w <= WORLD_W - WALL && !solidAt(nx)) player.x = nx.x;
  var ny = {
    x: player.x,
    y: player.y + dy,
    w: player.w,
    h: player.h
  };
  if (ny.y >= WALL && ny.y + ny.h <= WORLD_H - WALL && !solidAt(ny)) player.y = ny.y;
}
var keys = {};
window.addEventListener('keydown', function (e) {
  var k = e.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd', ' '].indexOf(k) !== -1) {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    e.preventDefault();
  }
  if (document.activeElement && document.activeElement.tagName === 'INPUT' && k !== 'escape') return;
  if (k === 'e' && !e.repeat) {
    triggerInteract();
    return;
  }
  if (k === ' ' && !e.repeat && inArena) {
    wzAttack();
    return;
  }
  if (k === 'escape') {
    closeAllModals();
    return;
  }
  keys[k] = true;
  ac();
});
window.addEventListener('keyup', function (e) {
  keys[e.key.toLowerCase()] = false;
});
window.addEventListener('blur', function () {
  for (var k in keys) keys[k] = false;
});
function triggerInteract() {
  if (inArena) return;
  if (!inGame || anyModalOpen()) return;
  ac();
  if (nearWarzone()) {
    openWarzone();
    return;
  }
  if (eventActive() && nearWheel()) openWheel();else toggleVault();
}
(function initMobileControls() {
  if (!isMobile) return;
  var stick = $('joystick');
  var knob = $('joystickKnob');
  var eBtn = $('mobileEBtn');
  if (!stick || !knob) return;
  var active = false,
    pid = null;
  function apply(ev) {
    var rect = stick.getBoundingClientRect();
    var max = rect.width / 2;
    var dx = ev.clientX - (rect.left + rect.width / 2);
    var dy = ev.clientY - (rect.top + rect.height / 2);
    var dist = Math.hypot(dx, dy);
    if (dist > max) {
      dx = dx / dist * max;
      dy = dy / dist * max;
    }
    knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    var dead = max * 0.28;
    keys.d = dx > dead;
    keys.a = dx < -dead;
    keys.s = dy > dead;
    keys.w = dy < -dead;
  }
  function reset() {
    active = false;
    pid = null;
    knob.style.transform = 'translate(0px,0px)';
    keys.d = keys.a = keys.s = keys.w = false;
  }
  if (window.PointerEvent) {
    stick.addEventListener('pointerdown', function (e) {
      if (!inGame) return;
      active = true;
      pid = e.pointerId;
      try {
        stick.setPointerCapture(e.pointerId);
      } catch (err) {}
      ac();
      apply(e);
      e.preventDefault();
    });
    stick.addEventListener('pointermove', function (e) {
      if (!active || e.pointerId !== pid) return;
      apply(e);
      e.preventDefault();
    });
    stick.addEventListener('pointerup', function (e) {
      if (e.pointerId === pid) reset();
    });
    stick.addEventListener('pointercancel', function (e) {
      if (e.pointerId === pid) reset();
    });
    if (eBtn) eBtn.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      if (inArena) {
        wzAttack();
        return;
      }
      triggerInteract();
    });
  } else {
    var firstTouch = function firstTouch(e) {
      return e.touches[0] || e.changedTouches[0];
    };
    stick.addEventListener('touchstart', function (e) {
      if (!inGame) return;
      var t = firstTouch(e);
      if (!t) return;
      active = true;
      ac();
      apply(t);
      e.preventDefault();
    }, false);
    stick.addEventListener('touchmove', function (e) {
      if (!active) return;
      var t = firstTouch(e);
      if (!t) return;
      apply(t);
      e.preventDefault();
    }, false);
    stick.addEventListener('touchend', reset, false);
    stick.addEventListener('touchcancel', reset, false);
    if (eBtn) eBtn.addEventListener('touchstart', function (e) {
      e.preventDefault();
      if (inArena) {
        wzAttack();
        return;
      }
      triggerInteract();
    }, false);
  }
})();
canvas.addEventListener('pointerdown', function () {
  if (inArena) wzAttack();
});
function resize() {
  dpr = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
  viewW = window.innerWidth;
  viewH = window.innerHeight;
}
window.addEventListener('resize', resize);
function nearMyVault() {
  if (mySlot < 0) return false;
  var p = VAULT_POS[mySlot];
  var cx = player.x + player.w / 2,
    cy = player.y + player.h / 2;
  return Math.hypot(cx - p.x, cy - p.y) < 96;
}
function nearWarzone() {
  var cx = player.x + player.w / 2,
    cy = player.y + player.h / 2;
  return Math.hypot(cx - (EL.x + 180), cy - (EL.y - 50)) < 78;
}
function vaultAtPosition(slot) {
  return members.find(function (m) {
    return m.slot === slot;
  }) || null;
}
function rr(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function drawFloor() {
  var g = ctx.createLinearGradient(0, 0, 0, WORLD_H);
  g.addColorStop(0, '#111634');
  g.addColorStop(0.5, '#0d1027');
  g.addColorStop(1, '#080a18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);
  var tile = 160;
  ctx.fillStyle = 'rgba(124,92,255,0.028)';
  for (var x = 0; x < WORLD_W; x += tile) {
    for (var y = 0; y < WORLD_H; y += tile) {
      if ((x / tile + y / tile) % 2 === 0) ctx.fillRect(x, y, tile, tile);
    }
  }
  ctx.strokeStyle = 'rgba(124,92,255,0.06)';
  ctx.lineWidth = 1;
  for (var _x8 = 0; _x8 <= WORLD_W; _x8 += 80) {
    ctx.beginPath();
    ctx.moveTo(_x8, 0);
    ctx.lineTo(_x8, WORLD_H);
    ctx.stroke();
  }
  for (var _y = 0; _y <= WORLD_H; _y += 80) {
    ctx.beginPath();
    ctx.moveTo(0, _y);
    ctx.lineTo(WORLD_W, _y);
    ctx.stroke();
  }
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = "800 90px 'Segoe UI', sans-serif";
  ctx.fillStyle = 'rgba(124,92,255,0.07)';
  ctx.shadowColor = 'rgba(124,92,255,0.5)';
  ctx.shadowBlur = 40;
  ctx.fillText('VAULTORIA', WORLD_W / 2, WORLD_H / 2 - 20);
  ctx.font = "800 30px 'Segoe UI', sans-serif";
  ctx.fillStyle = 'rgba(79,209,255,0.08)';
  ctx.fillText('THE SHARED WORLD', WORLD_W / 2, WORLD_H / 2 + 40);
  ctx.restore();
  ctx.save();
  ctx.translate(WORLD_W / 2, WORLD_H / 2 - 20);
  ctx.strokeStyle = 'rgba(79,209,255,0.06)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 230, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 300, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
function drawMotes(now) {
  ctx.save();
  var _iterator4 = _createForOfIteratorHelper(MOTES),
    _step4;
  try {
    for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
      var m = _step4.value;
      var dx = Math.sin(now / m.sp + m.p) * 26;
      var dy = Math.cos(now / m.sp2 + m.p) * 20 - now / 1000 * m.rise % (WORLD_H + 200);
      var y = ((m.y + dy) % (WORLD_H + 80) + WORLD_H + 80) % (WORLD_H + 80) - 40;
      var x = ((m.x + dx) % (WORLD_W + 80) + WORLD_W + 80) % (WORLD_W + 80) - 40;
      var tw = 0.35 + 0.65 * Math.abs(Math.sin(now / m.tw + m.p));
      ctx.globalAlpha = m.a * tw;
      ctx.fillStyle = m.color;
      ctx.shadowColor = m.color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(x, y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}
function drawWall(s) {
  var g = ctx.createLinearGradient(s.x, s.y, s.x, s.y + s.h);
  g.addColorStop(0, '#262a48');
  g.addColorStop(1, '#14172b');
  ctx.fillStyle = g;
  ctx.fillRect(s.x, s.y, s.w, s.h);
  var hl = ctx.createLinearGradient(s.x, s.y, s.x, s.y + Math.min(8, s.h));
  hl.addColorStop(0, 'rgba(150,160,220,0.35)');
  hl.addColorStop(1, 'rgba(150,160,220,0)');
  ctx.fillStyle = hl;
  ctx.fillRect(s.x, s.y, s.w, Math.min(8, s.h));
  if (s.w > 30 && s.h > 30) {
    ctx.strokeStyle = 'rgba(124,92,255,0.10)';
    ctx.lineWidth = 1;
    ctx.strokeRect(s.x + 6, s.y + 6, s.w - 12, s.h - 12);
  }
  ctx.strokeStyle = 'rgba(124,92,255,0.35)';
  ctx.lineWidth = 2;
  ctx.shadowColor = 'rgba(124,92,255,0.5)';
  ctx.shadowBlur = 10;
  ctx.strokeRect(s.x, s.y, s.w, s.h);
  ctx.shadowBlur = 0;
}
function drawVaultPad(slot) {
  var pos = VAULT_POS[slot];
  var member = vaultAtPosition(slot);
  var owner = member && member.online ? member : null;
  var mine = slot === mySlot;
  var t = performance.now() / 1000;
  var isMine = !!owner && owner.id === me.id;
  var base = isMine ? '#4fd1ff' : SLOT_COLORS[slot % SLOT_COLORS.length];
  var cx = pos.x,
    cy = pos.y;
  var pulse = 1 + Math.sin(t * 2.2 + slot) * 0.06;
  var glowR = 108 * pulse;
  var grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, glowR);
  grad.addColorStop(0, hexA(base, owner ? 0.45 : 0.16));
  grad.addColorStop(0.55, hexA(base, owner ? 0.14 : 0.05));
  grad.addColorStop(1, hexA(base, 0));
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, glowR, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 46, 66, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(t * (isMine ? 0.5 : 0.2));
  ctx.strokeStyle = hexA(base, owner ? 0.75 : 0.35);
  ctx.lineWidth = 3;
  ctx.setLineDash([26, 20]);
  ctx.beginPath();
  ctx.arc(0, 0, 84, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  ctx.fillStyle = '#0b0d1d';
  ctx.beginPath();
  ctx.arc(cx, cy, 64, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = base;
  ctx.lineWidth = isMine ? 4 : 2.5;
  ctx.shadowColor = base;
  ctx.shadowBlur = isMine ? 22 : 12;
  ctx.setLineDash(owner ? [] : [6, 8]);
  ctx.beginPath();
  ctx.arc(cx, cy, 64, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.shadowBlur = 0;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = base;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 30, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, Math.PI * 2);
  ctx.stroke();
  for (var i = 0; i < 6; i++) {
    var a = i * Math.PI / 3 + t * (isMine ? 0.6 : 0.15);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 15, Math.sin(a) * 15);
    ctx.lineTo(Math.cos(a) * 30, Math.sin(a) * 30);
    ctx.stroke();
  }
  ctx.fillStyle = base;
  ctx.beginPath();
  ctx.arc(0, 0, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.textAlign = 'center';
  if (owner) {
    ctx.font = "800 16px 'Segoe UI', sans-serif";
    ctx.fillStyle = isMine ? '#4fd1ff' : '#e8eaf2';
    ctx.shadowColor = base;
    ctx.shadowBlur = 12;
    ctx.fillText(owner.username + (isMine ? ' (you)' : ''), cx, cy - 84);
    ctx.shadowBlur = 0;
    var online = owner.online && owner.id !== me.id;
    var rookie = !isMine && owner.level != null && owner.level <= NEWBIE_LEVEL;
    ctx.font = "700 12px 'Segoe UI', sans-serif";
    if (isMine) {
      ctx.fillStyle = '#7bdc78';
      ctx.fillText('YOUR VAULT', cx, cy + 92);
    } else if (rookie) {
      ctx.fillStyle = '#8bd48b';
      ctx.fillText("ROOKIE \xB7 PROTECTED", cx, cy + 92);
    } else if (online) {
      ctx.fillStyle = '#7bdc78';
      ctx.fillText("LOCKED \xB7 ONLINE", cx, cy + 92);
    } else {
      ctx.fillStyle = '#8b93bd';
      ctx.fillText("LOCKED \xB7 OFFLINE", cx, cy + 92);
    }
    if (!isMine && owner.shieldUntil && owner.shieldUntil > Date.now() && owner.shielded) {
      var remain = Math.max(0, owner.shieldUntil - Date.now());
      var mm = Math.floor(remain / 60000);
      var ss = Math.floor(remain % 60000 / 1000);
      var clock = mm + ':' + (ss < 10 ? '0' : '') + ss;
      ctx.font = "800 12px 'Segoe UI', sans-serif";
      ctx.fillStyle = '#7be0ff';
      ctx.shadowColor = '#7be0ff';
      ctx.shadowBlur = 10;
      ctx.fillText('UNLOCKED IN ' + clock, cx, cy + 110);
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(127,220,255,0.16)';
      ctx.beginPath();
      ctx.arc(cx, cy, 66, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(127,220,255,0.5)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 66, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else {
    ctx.font = "700 12px 'Segoe UI', sans-serif";
    ctx.fillStyle = 'rgba(139,147,189,0.5)';
    ctx.fillText('EMPTY SLOT ' + (slot + 1), cx, cy + 92);
  }
}
function hexA(hex, a) {
  var n = parseInt(hex.slice(1), 16);
  return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')';
}
function drawCharacter(x, y, color, facing, moving, walkPhase) {
  var w = 40,
    h = 58;
  var cx = x + w / 2;
  var bob = moving ? Math.abs(Math.sin(walkPhase)) * 2.5 : 0;
  var feet = y + h;
  var step = moving ? Math.sin(walkPhase) * 5 : 0;
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(cx, feet - 2, moving ? 21 : 18, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#22263f';
  rr(cx - 11, feet - 15 + step * 0.35, 9, 14 - step * 0.35, 3);
  ctx.fill();
  rr(cx + 2, feet - 15 - step * 0.35, 9, 14 + step * 0.35, 3);
  ctx.fill();
  var top = y + 14 - bob;
  var bg = ctx.createLinearGradient(cx - 14, top, cx + 14, top + (h - 28));
  bg.addColorStop(0, color);
  bg.addColorStop(1, shade(color, -0.35));
  ctx.fillStyle = bg;
  ctx.shadowColor = color;
  ctx.shadowBlur = 14;
  rr(cx - 14, top, 28, h - 28, 8);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  rr(cx - 14, top + 8, 28, 8, 4);
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(cx - 14, top + (h - 28) * 0.55, 28, 2);
  var armSwing = moving ? Math.sin(walkPhase) * 3 : 0;
  ctx.fillStyle = shade(color, -0.45);
  rr(cx - 19, top + 2, 6, 22 + armSwing, 3);
  ctx.fill();
  rr(cx + 13, top + 2, 6, 22 - armSwing, 3);
  ctx.fill();
  var hy = top - 3;
  ctx.fillStyle = '#e8c39e';
  ctx.beginPath();
  ctx.arc(cx, hy, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.beginPath();
  ctx.arc(cx + 3, hy + 2, 12, -0.6, 1.2);
  ctx.fill();
  ctx.fillStyle = '#1b1e33';
  ctx.beginPath();
  ctx.arc(cx, hy - 4, 12, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, hy - 4, 12, Math.PI * 1.05, Math.PI * 1.95);
  ctx.fill();
  var eo = (facing ? facing.x : 1) * 4;
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(cx - 5 + eo, hy - 2, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx + 5 + eo, hy - 2, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#101222';
  ctx.beginPath();
  ctx.arc(cx - 5 + eo * 1.4, hy - 2, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx + 5 + eo * 1.4, hy - 2, 1.5, 0, Math.PI * 2);
  ctx.fill();
}
function shade(color, amt) {
  if (color[0] === '#') {
    var n = parseInt(color.slice(1), 16);
    var c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(function (v) {
      return Math.max(0, Math.min(255, Math.round(v + v * amt)));
    });
    return 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')';
  }
  var m = color.match(/hsl\(([\d.]+),\s*([\d.]+)%,\s*([\d.]+)%\)/);
  if (m) {
    var l = Math.max(0, Math.min(100, parseFloat(m[3]) * (1 + amt)));
    return 'hsl(' + m[1] + ',' + m[2] + '%,' + l + '%)';
  }
  return color;
}
function drawNameTag(x, y, text, color) {
  ctx.textAlign = 'center';
  ctx.font = "700 12px 'Segoe UI', sans-serif";
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  var w = ctx.measureText(text).width + 14;
  rr(x - w / 2, y - 14, w, 18, 9);
  ctx.fill();
  ctx.fillStyle = color || '#e8eaf2';
  ctx.fillText(text, x, y);
}
var TRAIL_LIFE = 1100;
var trailHist = {};
function trailPush(id, x, y, now) {
  var arr = trailHist[id];
  if (!arr) arr = trailHist[id] = [];
  var last = arr[arr.length - 1];
  if (last && Math.hypot(x - last.x, y - last.y) < 9) return;
  arr.push({
    x: x,
    y: y,
    t: now
  });
  while (arr.length > 70 || arr.length && now - arr[0].t > TRAIL_LIFE) arr.shift();
}
function trailClear(id) {
  delete trailHist[id];
}
function drawTrail(id, kind, now) {
  if (!kind || kind === 'none') return;
  var arr = trailHist[id];
  if (!arr || !arr.length) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (var i = 0; i < arr.length; i++) {
    var p = arr[i];
    var age = (now - p.t) / TRAIL_LIFE;
    if (age >= 1) continue;
    var a = (1 - age) * (0.25 + 0.55 * (i / arr.length));
    var sz = kind === 'golden' ? 7 + i / arr.length * 5 : 5 + i / arr.length * 4;
    if (kind === 'golden') {
      var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, sz * 2.4);
      g.addColorStop(0, 'rgba(255,224,120,' + (a * 0.9).toFixed(3) + ')');
      g.addColorStop(0.45, 'rgba(255,190,60,' + (a * 0.45).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(255,170,30,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, sz * 2.4, 0, Math.PI * 2);
      ctx.fill();
      if (i > arr.length * 0.45) {
        var tw = 0.5 + 0.5 * Math.sin(now / 130 + i);
        ctx.strokeStyle = 'rgba(255,246,200,' + (a * (0.5 + tw * 0.5)).toFixed(3) + ')';
        ctx.lineWidth = 1.6;
        var r = sz * (0.9 + tw * 0.5);
        ctx.beginPath();
        ctx.moveTo(p.x - r, p.y);
        ctx.lineTo(p.x + r, p.y);
        ctx.moveTo(p.x, p.y - r);
        ctx.lineTo(p.x, p.y + r);
        ctx.stroke();
      }
    } else {
      var hue = kind === 'rainbow' ? (now / 12 + i * 14) % 360 : kind === 'fire' ? 18 + i / arr.length * 26 : kind === 'aurora' ? (now / 30 + i * 9) % 360 : kind === 'void' ? 276 : kind === 'cosmic' ? 205 + Math.sin(now / 240 + i) * 28 : 265;
      var _g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, sz * 2);
      _g.addColorStop(0, 'hsla(' + hue + ',95%,72%,' + a.toFixed(3) + ')');
      _g.addColorStop(1, 'hsla(' + hue + ',95%,60%,0)');
      ctx.fillStyle = _g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, sz * 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}
function drawAurora(now) {
  var blobs = [{
    x: 760 + Math.sin(now / 7000) * 320,
    y: 900 + Math.cos(now / 9000) * 260,
    r: 620,
    c: '124,92,255'
  }, {
    x: 2400 + Math.cos(now / 11000) * 320,
    y: 1800 + Math.sin(now / 13000) * 300,
    r: 620,
    c: '79,209,255'
  }, {
    x: 1500 + Math.sin(now / 15000) * 400,
    y: 2500 + Math.cos(now / 12000) * 260,
    r: 520,
    c: '255,92,138'
  }];
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (var _i = 0, _blobs = blobs; _i < _blobs.length; _i++) {
    var g = _blobs[_i];
    var grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r);
    grad.addColorStop(0, 'rgba(' + g.c + ',0.05)');
    grad.addColorStop(1, 'rgba(' + g.c + ',0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
function drawWorld(now) {
  drawFloor();
  drawAurora(now);
  drawMotes(now);
  drawWheel(now);
  drawWarzone(now);
  for (var i = 0; i < 8; i++) drawVaultPad(i);
  var _iterator5 = _createForOfIteratorHelper(solidList),
    _step5;
  try {
    for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
      var s = _step5.value;
      drawWall(s);
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  if (inGame) {
    var px = player.x + player.w / 2,
      py = player.y + player.h / 2;
    var lg = ctx.createRadialGradient(px, py, 10, px, py, 220);
    lg.addColorStop(0, 'rgba(124,92,255,0.18)');
    lg.addColorStop(1, 'rgba(124,92,255,0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(px, py, 220, 0, Math.PI * 2);
    ctx.fill();
  }
  var _loop2 = function _loop2(id) {
      var o = others[id];
      if (!o.online) return 0;
      var member = members.find(function (m) {
        return m.id === id;
      });
      var color = member && member.customColor ? 'hsl(' + member.customColor + ', 65%, 58%)' : 'hsl(' + o.hue + ', 65%, 58%)';
      if (o.zone === 'vault' || o.zone === 'warzone') return 0;
      drawTrail(o.id, o.customTrail, now);
      drawCharacter(o.x, o.y, color, o.facing, o.moving, o.walk);
      drawNameTag(o.x + 20, o.y - 6, o.username, color);
    },
    _ret;
  for (var id in others) {
    _ret = _loop2(id);
    if (_ret === 0) continue;
  }
  if (inGame) {
    var myTrail = state && state.customTrail ? state.customTrail : 'none';
    drawTrail('me', myTrail, now);
    var myColor = state && state.customColor ? 'hsl(' + state.customColor + ', 65%, 58%)' : '#7c5cff';
    drawCharacter(player.x, player.y, myColor, player.facing, player.moving, player.walk);
    if (shieldActive()) {
      var spx = player.x + player.w / 2,
        spy = player.y + player.h / 2;
      var ph = now / 900 % 1;
      ctx.save();
      ctx.strokeStyle = 'rgba(127,220,255,0.75)';
      ctx.lineWidth = 3;
      ctx.shadowColor = 'rgba(127,220,255,0.8)';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(spx, spy + 18, 40 + ph * 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    drawNameTag(player.x + 20, player.y - 6, me.username, myColor);
  }
  drawGuideArrow(now);
}
function drawWarzone(now) {
  var wx = EL.x + 180,
    wy = EL.y - 50;
  var pulse = 0.5 + 0.5 * Math.sin(now / 400);
  ctx.save();
  ctx.translate(wx, wy);
  var glowR = 50 + pulse * 8;
  var gg = ctx.createRadialGradient(0, 0, 6, 0, 0, glowR);
  gg.addColorStop(0, 'rgba(255,92,138,0.35)');
  gg.addColorStop(0.6, 'rgba(255,92,138,0.08)');
  gg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gg;
  ctx.beginPath();
  ctx.arc(0, 0, glowR, 0, Math.PI * 2);
  ctx.fill();
  var beam = ctx.createLinearGradient(0, -200, 0, 0);
  beam.addColorStop(0, 'rgba(255,92,138,0)');
  beam.addColorStop(1, 'rgba(255,92,138,' + (0.08 + pulse * 0.06).toFixed(3) + ')');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(-20, -200);
  ctx.lineTo(20, -200);
  ctx.lineTo(35, 0);
  ctx.lineTo(-35, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(20,10,15,0.9)';
  ctx.strokeStyle = 'rgba(255,92,138,0.7)';
  ctx.lineWidth = 2;
  ctx.shadowColor = 'rgba(255,92,138,0.8)';
  ctx.shadowBlur = 18;
  rr(-40, -20, 80, 60, 12);
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.save();
  ctx.clip();
  ctx.fillStyle = 'rgba(255,92,138,0.3)';
  for (var i = -2; i < 4; i++) {
    var offset = now / 200 % 40 - 20;
    ctx.beginPath();
    ctx.moveTo(-40 + i * 20 + offset, -20);
    ctx.lineTo(-30 + i * 20 + offset, -20);
    ctx.lineTo(-45 + i * 20 + offset, 40);
    ctx.lineTo(-55 + i * 20 + offset, 40);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  ctx.font = "800 11px 'Segoe UI', sans-serif";
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ff5c8a';
  ctx.shadowColor = 'rgba(255,92,138,0.9)';
  ctx.shadowBlur = 12;
  ctx.fillText('WARZONE', 0, 50);
  ctx.font = "700 9px 'Segoe UI', sans-serif";
  ctx.fillStyle = 'rgba(255,92,138,0.85)';
  ctx.shadowBlur = 0;
  ctx.fillText('PRESS E', 0, 65);
  ctx.restore();
}
function drawWheel(now) {
  var cx = EL.x,
    cy = EL.y;
  var active = eventActive();
  var R = EL.r;
  var pulse = 0.5 + 0.5 * Math.sin(now / 300);
  ctx.save();
  ctx.translate(cx, cy);
  var glowR = R + (active ? 34 : 22) + pulse * 10;
  var gg = ctx.createRadialGradient(0, 0, 6, 0, 0, glowR);
  gg.addColorStop(0, active ? 'rgba(138,255,216,0.45)' : 'rgba(124,92,255,0.30)');
  gg.addColorStop(0.6, active ? 'rgba(79,209,255,0.12)' : 'rgba(124,92,255,0.09)');
  gg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gg;
  ctx.beginPath();
  ctx.arc(0, 0, glowR, 0, Math.PI * 2);
  ctx.fill();
  if (!active) {
    var beam = ctx.createLinearGradient(0, -260, 0, 0);
    beam.addColorStop(0, 'rgba(124,92,255,0)');
    beam.addColorStop(1, 'rgba(124,92,255,' + (0.10 + pulse * 0.08).toFixed(3) + ')');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(-26, -260);
    ctx.lineTo(26, -260);
    ctx.lineTo(R * 0.7, 0);
    ctx.lineTo(-R * 0.7, 0);
    ctx.closePath();
    ctx.fill();
  }
  if (active) drawWheelBolts(now);
  ctx.save();
  ctx.rotate(now / (active ? 850 : 4200));
  for (var i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, R, i * Math.PI / 4, (i + 1) * Math.PI / 4);
    ctx.closePath();
    if (active) ctx.fillStyle = i % 2 ? '#5a7bff' : '#ff4fd8';else ctx.fillStyle = i % 2 ? 'rgba(124,92,255,0.22)' : 'rgba(90,123,255,0.15)';
    ctx.fill();
  }
  ctx.restore();
  var rimColor = active ? 'rgba(138,255,216,0.9)' : 'rgba(150,120,255,0.7)';
  ctx.strokeStyle = rimColor;
  ctx.lineWidth = active ? 3.5 : 3;
  ctx.shadowColor = rimColor;
  ctx.shadowBlur = active ? 22 : 12;
  ctx.beginPath();
  ctx.arc(0, 0, R, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#0b0f1e';
  ctx.strokeStyle = active ? 'rgba(138,255,216,0.6)' : 'rgba(150,120,255,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = active ? '#8affd8' : '#c8b8ff';
  ctx.font = "800 12px 'Segoe UI', sans-serif";
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(active ? 'SPIN' : "\u26A1", 0, 0);
  ctx.font = "800 12px 'Segoe UI', sans-serif";
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (active) {
    ctx.fillStyle = '#8affd8';
    ctx.shadowColor = 'rgba(138,255,216,0.9)';
    ctx.shadowBlur = 14;
    ctx.fillText("ELECTRIC \xB7 LIVE \xB7 " + Math.max(0, Math.ceil((ev ? ev.endsAt - now : 0) / 1000)) + 's', 0, R + 24);
  } else {
    ctx.fillStyle = 'rgba(200,184,255,0.85)';
    ctx.shadowColor = 'rgba(124,92,255,0.7)';
    ctx.shadowBlur = 10;
    var nextIn = ev && ev.startsAt ? Math.max(0, Math.ceil((ev.startsAt - now) / 1000)) : 0;
    ctx.fillText('NEXT EVENT IN ' + nextIn + 's', 0, R + 24);
  }
  ctx.shadowBlur = 0;
  ctx.restore();
  if (active && inGame && nearWheel()) {
    var prompt = "E \u2014 SPIN THE WHEEL";
    ctx.save();
    ctx.font = "800 13px 'Segoe UI', sans-serif";
    var tw = ctx.measureText(prompt).width;
    ctx.fillStyle = 'rgba(8,16,24,0.85)';
    ctx.strokeStyle = 'rgba(138,255,216,0.55)';
    ctx.beginPath();
    ctx.rect(cx - tw / 2 - 8, cy - EL.r - 56, tw + 16, 28);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#8affd8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(prompt, cx, cy - EL.r - 42);
    ctx.restore();
  }
}
function drawWheelBolts(now) {
  var R = EL.r;
  ctx.save();
  for (var b = 0; b < 7; b++) {
    var flick = 0.5 + 0.5 * Math.sin(now / 55 + b * 2.3);
    if (flick < 0.4) continue;
    var baseAng = b / 7 * Math.PI * 2 + now / 1700;
    var r0 = R + 4;
    var r1 = R + 26 + flick * 34;
    var steps = 6;
    var color = ['#8affd8', '#7fd0ff', '#c77bff'][b % 3];
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.35 + flick * 0.6;
    ctx.lineWidth = 1.6 + flick * 1.8;
    ctx.shadowColor = color;
    ctx.shadowBlur = 16;
    ctx.beginPath();
    for (var s = 0; s <= steps; s++) {
      var t = s / steps;
      var _rr = R + 4 + (R + 26 + flick * 34 - (R + 4)) * t;
      var seed = Math.sin((b + 1) * 12.9898 + s * 78.233 + Math.floor(now / 45) * 37.719) * 43758.5453;
      var jitter = (seed - Math.floor(seed) - 0.5) * 0.5;
      var a = baseAng + jitter * (0.4 + t);
      var x = Math.cos(a) * _rr,
        y = Math.sin(a) * _rr;
      if (s === 0) ctx.moveTo(x, y);else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}
function guideTarget() {
  if (tutorialDone || mySlot < 0) return null;
  if (tutIdx !== 1 && tutIdx !== 2) return null;
  return VAULT_POS[mySlot];
}
function drawGuideArrow(now) {
  var tgt = guideTarget();
  if (!tgt) return;
  var px = player.x + player.w / 2,
    py = player.y + player.h / 2;
  var ang = Math.atan2(tgt.y - py, tgt.x - px);
  var dist = Math.hypot(tgt.x - px, tgt.y - py);
  var gap = 62;
  var march = now / 240 % 1;
  ctx.save();
  for (var i = 0; i < 12; i++) {
    var d = 76 + i * gap + march * gap;
    if (d > dist - 96) break;
    var x = px + Math.cos(ang) * d;
    var y = py + Math.sin(ang) * d;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.globalAlpha = Math.max(0.12, 0.9 - i * 0.07);
    ctx.fillStyle = '#4fd1ff';
    ctx.shadowColor = '#4fd1ff';
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.moveTo(15, 0);
    ctx.lineTo(-9, -12);
    ctx.lineTo(-3, 0);
    ctx.lineTo(-9, 12);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  ctx.globalAlpha = 1;
  var bob = Math.sin(now / 300) * 7;
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = "800 40px 'Segoe UI', sans-serif";
  ctx.fillStyle = '#4fd1ff';
  ctx.shadowColor = '#4fd1ff';
  ctx.shadowBlur = 18;
  ctx.fillText("\u25BC", tgt.x, tgt.y - 118 + bob);
  ctx.restore();
}
function drawGuideHud(now) {
  var tgt = guideTarget();
  if (!tgt) return;
  var sx = tgt.x - camX,
    sy = tgt.y - camY;
  var m = 96;
  if (sx > m && sx < viewW - m && sy > m && sy < viewH - m) return;
  var cx = viewW / 2,
    cy = viewH / 2;
  var ang = Math.atan2(sy - cy, sx - cx);
  var ex = cx + Math.cos(ang) * (viewW / 2 - 70);
  var ey = cy + Math.sin(ang) * (viewH / 2 - 90);
  var pulse = 1 + Math.sin(now / 220) * 0.12;
  ctx.save();
  ctx.translate(ex, ey);
  ctx.rotate(ang);
  ctx.scale(pulse, pulse);
  ctx.fillStyle = 'rgba(5,6,15,0.85)';
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(79,209,255,0.6)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#4fd1ff';
  ctx.shadowColor = '#4fd1ff';
  ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.moveTo(20, 0);
  ctx.lineTo(-10, -13);
  ctx.lineTo(-10, 13);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
function drawVignette() {
  var g = ctx.createRadialGradient(viewW / 2, viewH / 2, Math.min(viewW, viewH) * 0.35, viewW / 2, viewH / 2, Math.max(viewW, viewH) * 0.72);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(2,3,9,0.75)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, viewW, viewH);
}
var lastFrame = performance.now();
function frame(now) {
  var dt = Math.min(64, now - lastFrame) / 1000;
  lastFrame = now;
  if (inArena) {
    wzFrame(now, dt);
  } else if (inGame) {
    refreshTutorial();
    var blocked = anyModalOpen();
    var ix = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
    var iy = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
    var moving = !blocked && (ix !== 0 || iy !== 0);
    if (moving) {
      player.moving = true;
      if (ix) {
        player.facing.x = ix;
        player.facing.y = 0;
      } else {
        player.facing.y = iy;
        player.facing.x = 0;
      }
      var mag = Math.hypot(ix, iy);
      player.walk += dt * 11 * mag;
      movePlayer(ix / mag * 260 * dt, iy / mag * 260 * dt);
      if (now - lastStep > 460) {
        lastStep = now;
        sfxStep();
      }
    } else {
      player.moving = false;
    }
    if (now - lastSent > 70) {
      lastSent = now;
      wsSend({
        type: 'move',
        x: player.x,
        y: player.y,
        zone: vaultOpen ? 'vault' : 'world',
        moving: player.moving,
        facing: player.facing
      });
    }
    var myTrailKind = state && state.customTrail ? state.customTrail : 'none';
    if (myTrailKind !== 'none' && player.moving) {
      trailPush('me', player.x + player.w / 2, player.y + player.h, now);
    }
    for (var id in others) {
      var o = others[id];
      if (!o.online) continue;
      var k = Math.min(1, dt * 8);
      o.x += (o.tx - o.x) * k;
      o.y += (o.ty - o.y) * k;
      if (o.moving) {
        o.walk = (o.walk || 0) + dt * 11;
        if (o.customTrail && o.customTrail !== 'none') {
          trailPush(o.id, o.x + 20, o.y + 58, now);
        }
      }
    }
    updateHudMeta();
    updateHint();
    var viewWz = viewW / CAM_ZOOM,
      viewHz = viewH / CAM_ZOOM;
    var maxCamX = Math.max(0, WORLD_W - viewWz),
      maxCamY = Math.max(0, WORLD_H - viewHz);
    var tx = Math.max(0, Math.min(maxCamX, player.x + player.w / 2 - viewWz / 2));
    var ty = Math.max(0, Math.min(maxCamY, player.y + player.h / 2 - viewHz / 2));
    if (!camSet) {
      camX = tx;
      camY = ty;
      camSet = true;
    } else {
      var _k = Math.min(1, dt * 6);
      camX += (tx - camX) * _k;
      camY += (ty - camY) * _k;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, viewW, viewH);
    ctx.save();
    ctx.scale(CAM_ZOOM, CAM_ZOOM);
    ctx.translate(-camX, -camY);
    drawWorld(now);
    ctx.restore();
    drawVignette();
    drawGuideHud(now);
  }
  requestAnimationFrame(frame);
}
function updateHint() {
  if (inArena) return;
  var h = $('hint');
  if (nearWarzone()) {
    h.textContent = isMobile ? 'Tap E to enter the Warzone' : 'Press E to enter the Warzone';
    $('zone').textContent = 'WARZONE';
  } else if (nearMyVault()) {
    h.textContent = isMobile ? 'Tap E to open your vault' : 'Press E to open your vault';
    $('zone').textContent = 'YOUR VAULT';
  } else {
    h.textContent = isMobile ? "Joystick to walk \xB7 E opens your vault" : "WASD / Arrows to walk \xB7 E opens your vault at your pad";
    $('zone').textContent = currentServer ? 'World ' + currentServer.id : 'WORLD';
  }
  var vb = $('vaultBtn');
  vb.textContent = nearMyVault() ? 'Open Vault' : 'Vault';
  var wb = $('warzoneBtn');
  if (wb) wb.textContent = nearWarzone() ? 'ENTER WARZONE' : 'Warzone';
}
var MODAL_IDS = ['vaultModal', 'bazaarModal', 'marketModal', 'leaderModal', 'wheelModal', 'bossModal', 'tradeModal', 'warzoneModal', 'playChoiceModal'];
function anyModalOpen() {
  return MODAL_IDS.some(function (id) {
    return !$(id).classList.contains('hidden');
  });
}
function closeAllModals() {
  MODAL_IDS.forEach(function (id) {
    return $(id).classList.add('hidden');
  });
  vaultOpen = false;
}
document.querySelectorAll('[data-close]').forEach(function (b) {
  return b.addEventListener('click', function () {
    $(b.dataset.close).classList.add('hidden');
    if (b.dataset.close === 'vaultModal') vaultOpen = false;
    saveNow();
  });
});
$('vaultBtn').addEventListener('click', function () {
  ac();
  toggleVault();
});
function toggleVault() {
  if (!inGame) return;
  if (vaultOpen) {
    closeAllModals();
    return;
  }
  if (!nearMyVault()) {
    toast('FIND YOUR VAULT', 'Walk onto your glowing pad, then press E.', null, '#4fd1ff');
    return;
  }
  $('bazaarModal').classList.add('hidden');
  $('vaultModal').classList.remove('hidden');
  vaultOpen = true;
  sfxDoor();
  renderVault();
  refreshTutorial();
}
document.querySelectorAll('.tab[data-tab]').forEach(function (tab) {
  return tab.addEventListener('click', function () {
    ac();
    document.querySelectorAll('.tab[data-tab]').forEach(function (t) {
      return t.classList.remove('active');
    });
    document.querySelectorAll('#vaultModal .panel').forEach(function (p) {
      return p.classList.remove('active');
    });
    tab.classList.add('active');
    $('panel-' + tab.dataset.tab).classList.add('active');
    if (tab.dataset.tab === 'quests') renderQuests();
    if (tab.dataset.tab === 'rebirth') renderRebirth();
    if (tab.dataset.tab === 'offline') renderOffline();
    if (tab.dataset.tab === 'codex') renderCodex();
  });
});
function renderVault() {
  if (!state) return;
  $('money').textContent = '$' + fmt(state.money);
  $('bMoney').textContent = '$' + fmt(state.money);
  $('mMoney').textContent = '$' + fmt(state.money);
  $('wMoney').textContent = '$' + fmt(state.money);
  $('tMoney').textContent = '$' + fmt(state.money);
  $('hudMoney').textContent = fmt(state.money);
  if (lastMoneyShown != null && state.money > lastMoneyShown) {
    var hm = $('hudMoney');
    hm.classList.remove('pulse');
    void hm.offsetWidth;
    hm.classList.add('pulse');
  }
  lastMoneyShown = state.money;
  $('hudLevel').textContent = state.level;
  $('genLevel').textContent = state.level;
  $('luckDisplay').textContent = '+' + Math.round((state.luckBonus || 0) * 100) + '%';
  $('badgeLevel').textContent = state.level;
  var bpc = $('battlePassCardDesc');
  if (bpc && state.bpTier != null) bpc.textContent = "Season 1 \xB7 Tier " + state.bpTier + ' / 50';
  var gb = $('genBuy');
  if (state.level >= MAX_LEVEL) {
    gb.textContent = 'MAX LEVEL REACHED';
    gb.className = 'buy maxed';
    gb.disabled = true;
    $('progressFill').style.width = '100%';
    $('progressLabel').textContent = 'Maximum generator power achieved';
  } else {
    var c = genCost();
    $('progressFill').style.width = Math.min(100, state.money / c * 100) + '%';
    $('progressLabel').textContent = '$' + fmt(Math.min(state.money, c)) + ' / $' + fmt(c) + ' to Level ' + (state.level + 1);
    gb.className = 'buy';
    gb.textContent = 'Upgrade to Level ' + (state.level + 1) + " \u2014 $" + fmt(c);
    gb.disabled = upgradeBusy || state.money < c;
  }
  var total = 0,
    worth = 0;
  for (var it in state.counts) {
    total += state.counts[it];
    worth += itemValueKey(it) * state.counts[it];
  }
  var used = state.used != null ? state.used : total;
  $('invCap').textContent = 'Items: ' + fmt(used) + ' / ' + fmt(state.capacity || 0);
  if (used >= (state.capacity || 0)) {
    $('invCap').style.color = '#ff6b8a';
  } else {
    $('invCap').style.color = '';
  }
  $('sellAll').disabled = total === 0;
  $('invWorth').textContent = 'Worth: $' + fmt(worth);
  renderShieldBtn();
  renderRebirth();
  var list = $('items');
  if (total === 0) {
    list.innerHTML = '<li class="empty">Nothing yet...<br>Generate items and sell them here.</li>';
  } else {
    list.innerHTML = '';
    var entries = Object.entries(state.counts).sort(function (a, b) {
      return itemValueKey(b[0]) - itemValueKey(a[0]);
    });
    var _iterator6 = _createForOfIteratorHelper(entries),
      _step6;
    try {
      var _loop3 = function _loop3() {
        var _step6$value = _slicedToArray(_step6.value, 2),
          it = _step6$value[0],
          count = _step6$value[1];
        if (it.startsWith('SPEC|')) {
          var parts = it.split('|');
          var purchasePrice = Number(parts[1]) || 0;
          var rarityIndex = Math.max(0, Math.min(RARITIES.length - 1, Number(parts[2]) || 0));
          var itemName = parts.slice(3).join('|');
          var rar = RARITIES[rarityIndex] || RARITIES[0];
          var currentValue = invQuotePrice(purchasePrice, rarityIndex, itemName, Date.now());
          var profit = currentValue - purchasePrice;
          var profitPercent = purchasePrice > 0 ? ((currentValue / purchasePrice - 1) * 100).toFixed(1) : '0.0';
          var profitColor = profit >= 0 ? '#7bdcf0' : '#ff6b8a';
          var li = document.createElement('li');
          li.innerHTML = '<span class="item-left"><span class="item-name" data-item="' + it + '">' + esc(itemName) + '</span>' + '<span style="display:inline-block;padding:2px 6px;border-radius:3px;font-size:9px;font-weight:800;background:#ffb64820;color:#ffb648;border:1px solid #ffb64859;margin-left:6px;vertical-align:middle">INVEST</span>' + '<span class="rarity" style="color:' + rar.color + ';background:' + rar.color + '1f;border:1px solid ' + rar.color + '59">' + rar.name + '</span></span>' + '<span class="item-right"><span class="item-count">x' + count + '</span>' + '<span class="item-value">$' + fmt(currentValue * count) + ' <span style="font-size:10px;color:' + profitColor + '">(' + (profit >= 0 ? '+' : '') + profitPercent + '%)</span></span>' + '<button class="sell-btn">SELL</button></span>';
          li.querySelector('.sell-btn').addEventListener('click', function (e) {
            return sellItem(it, e);
          });
          li.querySelector('.item-name').addEventListener('mouseenter', function (e) {
            showTooltip(e.target, '<div style="padding:4px 0"><strong style="color:' + rar.color + '">' + esc(itemName) + '</strong></div>' + '<div style="margin:4px 0;padding:4px 0;border-top:1px solid rgba(255,255,255,0.1)">Investment (fluctuates)</div>' + '<div style="font-size:11px;color:#8b93bd">Bought: $' + fmt(purchasePrice) + '</div>' + '<div style="font-size:11px;color:#8b93bd">Current: $' + fmt(currentValue) + '</div>' + '<div style="font-size:11px;color:' + profitColor + '">P/L: $' + fmt(profit) + ' (' + (profit >= 0 ? '+' : '') + profitPercent + '%)</div>' + '<div style="margin-top:6px;font-size:10px;color:#8b93bd">Range 25%-160% of buy. Can lose, never wipe to $0.</div>');
          });
          li.querySelector('.item-name').addEventListener('mouseleave', hideTooltip);
          list.appendChild(li);
        } else {
          var _rar = rarityFor(baseName(it));
          var mut = mutationOf(it);
          var baseValue = ITEM_BASE[baseName(it)] || 0;
          var mult = mut ? mut.mult : 1;
          var _li = document.createElement('li');
          _li.innerHTML = '<span class="item-left"><span class="item-name" data-item="' + it + '">' + itemDisplayName(it) + '</span>' + mutBadge(it) + '<span class="rarity" style="color:' + _rar.color + ';background:' + _rar.color + '1f;border:1px solid ' + _rar.color + '59">' + _rar.name + '</span></span>' + '<span class="item-right"><span class="item-count">x' + count + '</span>' + '<span class="item-value">$' + fmt(itemValueKey(it) * count) + '</span>' + '<button class="sell-btn">SELL</button></span>';
          _li.querySelector('.sell-btn').addEventListener('click', function (e) {
            return sellItem(it, e);
          });
          _li.querySelector('.item-name').addEventListener('mouseenter', function (e) {
            return showItemTooltip(e, it, _rar, mut, baseValue, mult);
          });
          _li.querySelector('.item-name').addEventListener('mouseleave', hideItemTooltip);
          list.appendChild(_li);
        }
      };
      for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
        _loop3();
      }
    } catch (err) {
      _iterator6.e(err);
    } finally {
      _iterator6.f();
    }
  }
  renderAch();
  renderDash();
  if ($('panel-codex') && $('panel-codex').classList.contains('active')) renderCodex();
  if (!$('bazaarModal').classList.contains('hidden')) renderSellList();
}
function renderCodex() {
  if (!state) return;
  var list = $('codexList');
  if (!list) return;
  var seen = state.stats && Array.isArray(state.stats.seen) ? state.stats.seen : [];
  var owned = {};
  for (var key in state.counts || {}) {
    var base = baseName(key);
    owned[base] = (owned[base] || 0) + Math.max(0, Number(state.counts[key]) || 0);
  }
  var currentEvent = activeEvent();
  var shownRarities = RARITIES.filter(function (rar) {
    return !rar.eventKey || currentEvent && rar.eventKey === currentEvent.key;
  });
  var discoveredTotal = 0;
  var totalItems = 0;
  list.innerHTML = '';
  shownRarities.forEach(function (rar) {
    var names = ITEMS_BY_RARITY[rar.key] || [];
    var found = 0;
    var header = document.createElement('li');
    header.className = 'codex-rarity-title';
    header.style.color = rar.color;
    list.appendChild(header);
    names.forEach(function (name) {
      var isKnown = seen.indexOf(name) !== -1 || owned[name] > 0;
      if (isKnown) found++;
      var li = document.createElement('li');
      li.className = 'row codex-row';
      var left = document.createElement('span');
      left.className = 'item-left';
      var nameEl = document.createElement('span');
      nameEl.className = 'item-name codex-item';
      nameEl.setAttribute('data-codex', '1');
      nameEl.textContent = isKnown ? name : '???';
      nameEl.style.color = isKnown ? rar.color : '#5a6188';
      if (isKnown) {
        nameEl.addEventListener('click', function (e) {
          e.preventDefault();
          var base = baseName(name);
          var mut = mutationOf(name);
          var baseValue = ITEM_BASE[base] || 0;
          showItemTooltip(e, name, rarityFor(base), mut, baseValue, mut ? mut.mult : 1);
        });
      } else {
        nameEl.style.cursor = 'default';
        nameEl.removeAttribute('data-codex');
      }
      left.appendChild(nameEl);
      var badge = document.createElement('span');
      badge.className = 'rarity';
      badge.style.color = rar.color;
      badge.textContent = isKnown ? owned[name] > 0 ? 'OWNED' : 'SEEN' : 'UNDISCOVERED';
      left.appendChild(badge);
      var right = document.createElement('span');
      right.className = 'item-right';
      var count = document.createElement('span');
      count.className = 'item-count';
      count.textContent = isKnown ? 'x' + fmt(owned[name] || 0) : "\u2014";
      right.appendChild(count);
      li.appendChild(left);
      li.appendChild(right);
      list.appendChild(li);
    });
    header.textContent = rar.name + '  ' + found + ' / ' + names.length;
    discoveredTotal += found;
    totalItems += names.length;
  });
  $('codexInfo').textContent = 'Discovered ' + discoveredTotal + ' / ' + totalItems;
  $('codexSummary').textContent = currentEvent ? 'Tap a discovered item to see its value. ' + currentEvent.name + ' items can drop from the generator during the event.' : 'Tap a discovered item to see its value. Unknown items unlock when you generate or own them.';
}
$('gen').addEventListener('click', function () {
  ac();
  if (generating || genBusy) {
    closeAllModals();
    return;
  }
  beginGen();
});
function beginGen() {
  if (generating || genBusy || !vaultOpen) return;
  generating = true;
  genEnd = performance.now() + (state.genTime || 12000);
  $('gen').disabled = true;
  $('generator').classList.add('charging');
  $('last').classList.remove('show');
}
function finishGen() {
  return _finishGen.apply(this, arguments);
}
function _finishGen() {
  _finishGen = _asyncToGenerator(_regenerator().m(function _callee40() {
    var r, rar, mut, color, idx, el, _t44;
    return _regenerator().w(function (_context40) {
      while (1) switch (_context40.p = _context40.n) {
        case 0:
          if (!genBusy) {
            _context40.n = 1;
            break;
          }
          return _context40.a(2);
        case 1:
          genBusy = true;
          generating = false;
          $('generator').classList.remove('charging');
          $('gen').disabled = true;
          _context40.p = 2;
          _context40.n = 3;
          return api('/generate', {
            method: 'POST'
          });
        case 3:
          r = _context40.v;
          state = r.state;
          rar = RARITIES.find(function (x) {
            return x.key === r.rarity;
          }) || RARITIES[0];
          mut = r.mutation ? MUT_BY_ID[r.mutation] : null;
          color = mut ? mut.color : rar.color;
          idx = RARITIES.indexOf(rar);
          el = $('last');
          el.textContent = (mut ? mut.name.toUpperCase() + ' ' : '') + rar.name + ': ' + r.item;
          el.style.color = color;
          el.style.textShadow = '0 0 24px ' + color;
          el.classList.remove('show');
          void el.offsetWidth;
          el.classList.add('show');
          sfxGen(idx);
          float(window.innerWidth / 2, window.innerHeight * 0.42, (mut ? mut.name.toUpperCase() + ' ' : '') + rar.name + '!', color);
          if (idx >= 3 || mut) burst(window.innerWidth / 2, window.innerHeight * 0.4, rar);
          if (idx >= 3) shock(color);
          if (idx >= 4 || mut && mut.mult >= 5) {
            screenFlash(color);
            shakeScreen();
          }
          if (idx >= 4 || mut && mut.mult >= 5) toast((mut ? mut.name.toUpperCase() : rar.name.toUpperCase()) + ' ITEM!', r.item, null, color);
          if (r.newAch && r.newAch.length) showNewAch(r.newAch);
          if (r.daily) dailyData = Object.assign({}, dailyData, r.daily);
          if (r.boss) onBoss(r.boss);
          if (r.bossDefeated) onBossDefeated(r.bossDefeated);
          renderVault();
          refreshTutorial();
          _context40.n = 5;
          break;
        case 4:
          _context40.p = 4;
          _t44 = _context40.v;
          toast('OOPS', _t44.message, null, '#ff6b8a');
        case 5:
          _context40.p = 5;
          genBusy = false;
          $('gen').disabled = false;
          return _context40.f(5);
        case 6:
          return _context40.a(2);
      }
    }, _callee40, null, [[2, 4, 5, 6]]);
  }));
  return _finishGen.apply(this, arguments);
}
setInterval(function () {
  if (!generating) return;
  var remain = genEnd - performance.now();
  if (remain <= 0) finishGen();else {
    var el = $('countdown');
    var val = Math.max(1, Math.ceil(remain / 1000));
    if (el.textContent != val) {
      el.textContent = val;
      el.style.animation = 'none';
      void el.offsetWidth;
      el.style.animation = 'pop 0.8s ease';
    }
  }
}, 100);
function sellItem(_x9, _x0) {
  return _sellItem.apply(this, arguments);
}
function _sellItem() {
  _sellItem = _asyncToGenerator(_regenerator().m(function _callee41(item, ev) {
    var box, _r, _t45;
    return _regenerator().w(function (_context41) {
      while (1) switch (_context41.p = _context41.n) {
        case 0:
          if (state.counts[item]) {
            _context41.n = 1;
            break;
          }
          return _context41.a(2);
        case 1:
          box = (ev && (ev.currentTarget || ev.target)).getBoundingClientRect();
          _context41.p = 2;
          _context41.n = 3;
          return api('/sell', {
            method: 'POST',
            body: JSON.stringify({
              item: item
            })
          });
        case 3:
          _r = _context41.v;
          state = _r.state;
          salesCount++;
          sfxSell();
          float(box.left + box.width / 2, box.top, '+' + fmt(_r.gain), '#7bdc78');
          if (_r.newAch && _r.newAch.length) showNewAch(_r.newAch);
          if (_r.daily) dailyData = Object.assign({}, dailyData, _r.daily);
          renderVault();
          _context41.n = 5;
          break;
        case 4:
          _context41.p = 4;
          _t45 = _context41.v;
          toast('OOPS', _t45.message, null, '#ff6b8a');
        case 5:
          return _context41.a(2);
      }
    }, _callee41, null, [[2, 4]]);
  }));
  return _sellItem.apply(this, arguments);
}
function sellAllItems(_x1) {
  return _sellAllItems.apply(this, arguments);
}
function _sellAllItems() {
  _sellAllItems = _asyncToGenerator(_regenerator().m(function _callee42(srcEl) {
    var src, box, _r2, _t46;
    return _regenerator().w(function (_context42) {
      while (1) switch (_context42.p = _context42.n) {
        case 0:
          if (!(!state || !Object.keys(state.counts || {}).length)) {
            _context42.n = 1;
            break;
          }
          return _context42.a(2);
        case 1:
          src = srcEl || $('sellAll');
          box = src.getBoundingClientRect();
          _context42.p = 2;
          _context42.n = 3;
          return api('/sell', {
            method: 'POST',
            body: JSON.stringify({
              all: true
            })
          });
        case 3:
          _r2 = _context42.v;
          state = _r2.state;
          salesCount++;
          sfxSell();
          float(box.left + box.width / 2, box.top, '+' + fmt(_r2.gain), '#7bdc78');
          if (_r2.gain >= 1e6) {
            burst(box.left, box.top, RARITIES[4]);
            toast('MASSIVE PAYOUT!', null, '$' + fmt(_r2.gain), '#ffb648');
          }
          if (_r2.newAch && _r2.newAch.length) showNewAch(_r2.newAch);
          if (_r2.daily) dailyData = Object.assign({}, dailyData, _r2.daily);
          renderVault();
          _context42.n = 5;
          break;
        case 4:
          _context42.p = 4;
          _t46 = _context42.v;
          toast('OOPS', _t46.message, null, '#ff6b8a');
        case 5:
          return _context42.a(2);
      }
    }, _callee42, null, [[2, 4]]);
  }));
  return _sellAllItems.apply(this, arguments);
}
$('sellAll').addEventListener('click', function (e) {
  return sellAllItems(e.currentTarget);
});
$('genBuy').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee12() {
  var r, _t13;
  return _regenerator().w(function (_context12) {
    while (1) switch (_context12.p = _context12.n) {
      case 0:
        if (!(upgradeBusy || state.level >= MAX_LEVEL)) {
          _context12.n = 1;
          break;
        }
        return _context12.a(2);
      case 1:
        upgradeBusy = true;
        $('genBuy').disabled = true;
        _context12.p = 2;
        _context12.n = 3;
        return api('/upgrade', {
          method: 'POST'
        });
      case 3:
        r = _context12.v;
        state = r.state;
        sfxBuy();
        if (r.newAch && r.newAch.length) showNewAch(r.newAch);
        renderVault();
        refreshTutorial();
        _context12.n = 5;
        break;
      case 4:
        _context12.p = 4;
        _t13 = _context12.v;
        toast('OOPS', _t13.message, null, '#ff6b8a');
      case 5:
        _context12.p = 5;
        upgradeBusy = false;
        renderVault();
        return _context12.f(5);
      case 6:
        return _context12.a(2);
    }
  }, _callee12, null, [[2, 4, 5, 6]]);
})));
function renderShieldBtn() {
  var sb = $('shieldBtn');
  if (shieldActive()) {
    var rem = Math.max(0, state.shieldUntil - Date.now());
    var m = Math.floor(rem / 60000),
      s = Math.floor(rem % 60000 / 1000);
    sb.textContent = 'SHIELD ' + m + ':' + String(s).padStart(2, '0') + " \u2714";
    sb.classList.add('on');
    sb.title = 'Vault is shielded - you cannot be breached';
  } else {
    sb.textContent = 'ACTIVATE SHIELD (' + Math.floor(shieldSeconds() / 60) + 'm)';
    sb.classList.remove('on');
    sb.title = '';
  }
}
$('shieldBtn').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee13() {
  var r, _t14;
  return _regenerator().w(function (_context13) {
    while (1) switch (_context13.p = _context13.n) {
      case 0:
        if (!(!state || genBusy)) {
          _context13.n = 1;
          break;
        }
        return _context13.a(2);
      case 1:
        _context13.p = 1;
        _context13.n = 2;
        return api('/shield', {
          method: 'POST'
        });
      case 2:
        r = _context13.v;
        state = r.state;
        sfxToast();
        toast('SHIELD', 'Vault shielded for ' + Math.floor(r.seconds / 60) + ' min', null, '#7bdcf0');
        renderVault();
        _context13.n = 4;
        break;
      case 3:
        _context13.p = 3;
        _t14 = _context13.v;
        toast('OOPS', _t14.message, null, '#ff6b8a');
      case 4:
        return _context13.a(2);
    }
  }, _callee13, null, [[1, 3]]);
})));
setInterval(function () {
  if (!inGame || !state) return;
  if (vaultOpen || shieldActive()) renderShieldBtn();
  renderEventTag();
}, 1000);
function renderRebirth() {
  var list = $('rebirthList');
  if (!list) return;
  var rb = state.rebirths || 0;
  $('rebirthInfo').textContent = 'Rebirth ' + rb + ' / ' + REBIRTHS.length;
  list.innerHTML = '';
  REBIRTHS.forEach(function (t, i) {
    var have = countRarity(t.rarity);
    var rar = RARITIES[t.rarity];
    var done = i < rb;
    var next = i === rb;
    var affordable = state.money >= t.cost && have >= t.count;
    var capAfter = 1000 + (i + 1) * 1000;
    var shieldAfter = 5 + (i + 1);
    var li = document.createElement('li');
    li.className = 'ach' + (done ? ' done' : '');
    li.innerHTML = '<div class="ach-name">' + t.name + (done ? " \u2713" : '') + (next ? ' <span class="next-tag">NEXT</span>' : '') + '</div>' + '<div class="ach-desc" style="color:' + rar.color + '">Sacrifice ' + t.count + ' ' + rar.name + ' items</div>' + '<div class="ach-desc">Have ' + have + ' / ' + t.count + " \xB7 $" + fmt(state.money) + ' / $' + fmt(t.cost) + '</div>' + '<div class="ach-reward">After: ' + fmt(capAfter) + " capacity \xB7 " + shieldAfter + 'm shield</div>';
    if (next) {
      var btn = document.createElement('button');
      btn.className = 'buy' + (affordable ? '' : ' disabled');
      btn.textContent = affordable ? 'REBIRTH NOW' : 'UNAVAILABLE';
      btn.disabled = !affordable;
      btn.addEventListener('click', doRebirth);
      li.appendChild(btn);
    }
    list.appendChild(li);
  });
}
function doRebirth() {
  return _doRebirth.apply(this, arguments);
}
function _doRebirth() {
  _doRebirth = _asyncToGenerator(_regenerator().m(function _callee43() {
    var _r3, _t47;
    return _regenerator().w(function (_context43) {
      while (1) switch (_context43.p = _context43.n) {
        case 0:
          _context43.p = 0;
          _context43.n = 1;
          return api('/rebirth', {
            method: 'POST'
          });
        case 1:
          _r3 = _context43.v;
          state = _r3.state;
          sfxBuy();
          toast('REBIRTH', 'Rebirth ' + _r3.rebirths + " \u2014 the vault resets but grows", null, '#8affd8');
          burst(window.innerWidth / 2, window.innerHeight * 0.3, RARITIES[5]);
          if (_r3.newAch && _r3.newAch.length) showNewAch(_r3.newAch);
          renderVault();
          refreshTutorial();
          _context43.n = 3;
          break;
        case 2:
          _context43.p = 2;
          _t47 = _context43.v;
          toast('OOPS', _t47.message, null, '#ff6b8a');
        case 3:
          return _context43.a(2);
      }
    }, _callee43, null, [[0, 2]]);
  }));
  return _doRebirth.apply(this, arguments);
}
function renderOffline() {
  return _renderOffline.apply(this, arguments);
}
function _renderOffline() {
  _renderOffline = _asyncToGenerator(_regenerator().m(function _callee44() {
    var list, _r4, ol, claimLi, claimBtn, _t48;
    return _regenerator().w(function (_context44) {
      while (1) switch (_context44.p = _context44.n) {
        case 0:
          list = $('offlineList');
          if (list) {
            _context44.n = 1;
            break;
          }
          return _context44.a(2);
        case 1:
          _context44.p = 1;
          _context44.n = 2;
          return api('/offline');
        case 2:
          _r4 = _context44.v;
          ol = _r4.offlineLevel || 0;
          $('offlineInfo').textContent = 'Offline Level ' + ol + ' / ' + _r4.available.length;
          list.innerHTML = '';
          _r4.available.forEach(function (item) {
            var li = document.createElement('li');
            var isCurrent = item.level === ol;
            var isNext = item.level === ol + 1;
            var affordable = state.money >= item.cost;
            li.className = 'ach' + (isCurrent ? ' done' : '');
            li.innerHTML = '<div class="ach-name">' + item.name + (isCurrent ? " \u2713" : '') + (isNext ? ' <span class="next-tag">NEXT</span>' : '') + '</div>' + '<div class="ach-desc">Earns $' + fmt(item.rate) + ' per hour while offline</div>' + '<div class="ach-desc">Requires rebirth ' + item.minRebirth + " \xB7 $" + fmt(item.cost) + '</div>';
            if (isNext) {
              var btn = document.createElement('button');
              btn.className = 'buy' + (affordable ? '' : ' disabled');
              btn.textContent = affordable ? 'UPGRADE' : 'UNAVAILABLE';
              btn.disabled = !affordable;
              btn.addEventListener('click', function () {
                return doOfflineUpgrade(item.level);
              });
              li.appendChild(btn);
            }
            list.appendChild(li);
          });
          if (ol > 0) {
            claimLi = document.createElement('li');
            claimLi.className = 'ach';
            claimLi.innerHTML = '<div class="ach-name">Claim Offline Earnings</div>' + '<div class="ach-desc">Collect passive income from time spent offline</div>';
            claimBtn = document.createElement('button');
            claimBtn.className = 'buy';
            claimBtn.textContent = 'CLAIM EARNINGS';
            claimBtn.addEventListener('click', doOfflineClaim);
            claimLi.appendChild(claimBtn);
            list.appendChild(claimLi);
          }
          _context44.n = 4;
          break;
        case 3:
          _context44.p = 3;
          _t48 = _context44.v;
          toast('OOPS', _t48.message, null, '#ff6b8a');
        case 4:
          return _context44.a(2);
      }
    }, _callee44, null, [[1, 3]]);
  }));
  return _renderOffline.apply(this, arguments);
}
function doOfflineUpgrade(_x10) {
  return _doOfflineUpgrade.apply(this, arguments);
}
function _doOfflineUpgrade() {
  _doOfflineUpgrade = _asyncToGenerator(_regenerator().m(function _callee45(level) {
    var _r5, _t49;
    return _regenerator().w(function (_context45) {
      while (1) switch (_context45.p = _context45.n) {
        case 0:
          _context45.p = 0;
          _context45.n = 1;
          return api('/offline/upgrade', {
            method: 'POST'
          });
        case 1:
          _r5 = _context45.v;
          state = _r5.state;
          sfxBuy();
          toast('UPGRADED', 'Offline rewards upgraded to level ' + _r5.level, null, '#8affd8');
          renderVault();
          renderOffline();
          _context45.n = 3;
          break;
        case 2:
          _context45.p = 2;
          _t49 = _context45.v;
          toast('OOPS', _t49.message, null, '#ff6b8a');
        case 3:
          return _context45.a(2);
      }
    }, _callee45, null, [[0, 2]]);
  }));
  return _doOfflineUpgrade.apply(this, arguments);
}
function doOfflineClaim() {
  return _doOfflineClaim.apply(this, arguments);
}
function _doOfflineClaim() {
  _doOfflineClaim = _asyncToGenerator(_regenerator().m(function _callee46() {
    var _r6, _t50;
    return _regenerator().w(function (_context46) {
      while (1) switch (_context46.p = _context46.n) {
        case 0:
          _context46.p = 0;
          _context46.n = 1;
          return api('/offline/claim', {
            method: 'POST'
          });
        case 1:
          _r6 = _context46.v;
          state = _r6.state;
          sfxBuy();
          toast('EARNINGS', 'Claimed $' + fmt(_r6.earnings) + ' from ' + _r6.hours.toFixed(1) + ' hours offline', null, '#7bdc78');
          renderVault();
          renderOffline();
          _context46.n = 3;
          break;
        case 2:
          _context46.p = 2;
          _t50 = _context46.v;
          toast('OOPS', _t50.message, null, '#ff6b8a');
        case 3:
          return _context46.a(2);
      }
    }, _callee46, null, [[0, 2]]);
  }));
  return _doOfflineClaim.apply(this, arguments);
}
var ACH = [{
  id: 'first',
  name: 'Item Dealer',
  desc: 'Generate your first item',
  reward: 50,
  check: function check() {
    return state.stats.ig >= 1;
  }
}, {
  id: 'c100',
  name: 'Rookie Collector',
  desc: 'Generate 100 items',
  reward: 250,
  check: function check() {
    return state.stats.ig >= 100;
  }
}, {
  id: 'c500',
  name: 'Item Magnate',
  desc: 'Generate 500 items',
  reward: 2000,
  check: function check() {
    return state.stats.ig >= 500;
  }
}, {
  id: 's10k',
  name: 'Pocket Change',
  desc: 'Earn $10K total',
  reward: 1000,
  check: function check() {
    return state.stats.earned >= 1e4;
  }
}, {
  id: 's1m',
  name: 'Millionaire',
  desc: 'Earn $1M total',
  reward: 10000,
  check: function check() {
    return state.stats.earned >= 1e6;
  }
}, {
  id: 's10m',
  name: 'Vault Tycoon',
  desc: 'Earn $10M total',
  reward: 1000000,
  check: function check() {
    return state.stats.earned >= 1e7;
  }
}, {
  id: 'l10',
  name: 'Powered Up',
  desc: 'Reach Level 10',
  reward: 2000,
  check: function check() {
    return state.level >= 10;
  }
}, {
  id: 'l25',
  name: 'Well Oiled',
  desc: 'Reach Level 25',
  reward: 10000,
  check: function check() {
    return state.level >= 25;
  }
}, {
  id: 'l100',
  name: 'VAULTORIA',
  desc: 'Reach Level 100',
  reward: 10000000,
  check: function check() {
    return state.level >= 100;
  }
}, {
  id: 'r1',
  name: 'Shiny Trash',
  desc: 'Get a Rare item',
  reward: 1000,
  check: function check() {
    return state.stats.best >= 2;
  }
}, {
  id: 'e1',
  name: 'Glamour Trash',
  desc: 'Get an Epic item',
  reward: 5000,
  check: function check() {
    return state.stats.best >= 3;
  }
}, {
  id: 'l1',
  name: 'Blessed Trash',
  desc: 'Get a Legendary item',
  reward: 50000,
  check: function check() {
    return state.stats.best >= 4;
  }
}, {
  id: 'm1',
  name: 'VAULT GOD',
  desc: 'Get a Mythic item',
  reward: 1000000,
  check: function check() {
    return state.stats.best >= 5;
  }
}, {
  id: 'd1',
  name: 'Ascended',
  desc: 'Get a Divine item',
  reward: 5000000,
  check: function check() {
    return state.stats.best >= 6;
  }
}, {
  id: 'ce1',
  name: 'Starforged',
  desc: 'Get a Celestial item',
  reward: 25000000,
  check: function check() {
    return state.stats.best >= 7;
  }
}, {
  id: 'et1',
  name: 'Timeless',
  desc: 'Get an Eternal item',
  reward: 100000000,
  check: function check() {
    return state.stats.best >= 8;
  }
}, {
  id: 'om1',
  name: 'OMNIVERSAL',
  desc: 'Get an Omniversal item',
  reward: 500000000,
  check: function check() {
    return state.stats.best >= 9;
  }
}, {
  id: 'col10',
  name: 'Getting Closer',
  desc: 'Collect 10 item types',
  reward: 1000,
  check: function check() {
    return (state.stats.seen || []).length >= 10;
  }
}, {
  id: 'col50',
  name: 'Hoarding Fever',
  desc: 'Collect 50 item types',
  reward: 50000,
  check: function check() {
    return (state.stats.seen || []).length >= 50;
  }
}];
function checkAch() {
  if (!state.achievements) state.achievements = [];
  for (var _i2 = 0, _ACH = ACH; _i2 < _ACH.length; _i2++) {
    var a = _ACH[_i2];
    if (state.achievements.indexOf(a.id) !== -1) continue;
    if (a.check()) {
      state.achievements.push(a.id);
      state.money += a.reward;
      state.stats.earned = (state.stats.earned || 0) + a.reward;
      toast('ACHIEVEMENT', a.name, '$' + fmt(a.reward), '#ffb648');
      sfxToast();
      burst(window.innerWidth / 2, window.innerHeight * 0.3, RARITIES[3]);
    }
  }
}
function showNewAch(ids) {
  var shown = 0;
  var _iterator7 = _createForOfIteratorHelper(ids),
    _step7;
  try {
    var _loop4 = function _loop4() {
      var id = _step7.value;
      var a = ACH.find(function (x) {
        return x.id === id;
      });
      if (!a) return 1;
      setTimeout(function () {
        toast('ACHIEVEMENT', a.name, '$' + fmt(a.reward), '#ffb648');
        sfxToast();
      }, shown * 350);
      shown++;
    };
    for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
      if (_loop4()) continue;
    }
  } catch (err) {
    _iterator7.e(err);
  } finally {
    _iterator7.f();
  }
  if (shown) burst(window.innerWidth / 2, window.innerHeight * 0.3, RARITIES[3]);
}
function renderAch() {
  var list = $('achList');
  list.innerHTML = '';
  var _iterator8 = _createForOfIteratorHelper(ACH),
    _step8;
  try {
    for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
      var a = _step8.value;
      var done = (state.achievements || []).indexOf(a.id) !== -1;
      var li = document.createElement('li');
      li.className = 'ach' + (done ? ' done' : '');
      li.innerHTML = '<div class="ach-name">' + a.name + (done ? " \u2713" : '') + '</div>' + '<div class="ach-desc">' + a.desc + '</div>' + '<div class="ach-reward">Reward: $' + fmt(a.reward) + '</div>';
      list.appendChild(li);
    }
  } catch (err) {
    _iterator8.e(err);
  } finally {
    _iterator8.f();
  }
}
$('bazaarBtn').addEventListener('click', function () {
  ac();
  openBazaar();
});
function openBazaar() {
  if (!inGame) return;
  closeAllModals();
  $('bazaarModal').classList.remove('hidden');
  bazaarOpened = true;
  renderSellList();
  loadBazaar();
  refreshTutorial();
}
$('marketBtn').addEventListener('click', function () {
  ac();
  openMarket();
});
$('mActionsVault').addEventListener('click', function (e) {
  e.preventDefault();
  ac();
  toggleVault();
});
$('mActionsSell').addEventListener('click', function (e) {
  e.preventDefault();
  ac();
  sellAllItems(e.currentTarget);
});
$('mActionsMarket').addEventListener('click', function (e) {
  e.preventDefault();
  ac();
  openMarket();
});
$('mActionsBoss').addEventListener('click', function (e) {
  e.preventDefault();
  ac();
  openBossModal();
});
function openMarket() {
  if (!inGame) return;
  closeAllModals();
  $('mMoney').textContent = '$' + fmt(state.money);
  $('marketModal').classList.remove('hidden');
  marketData = null;
  renderMarket();
  renderInvestments();
  renderBreachTargets();
}
document.querySelectorAll('.tab[data-mtab]').forEach(function (tab) {
  return tab.addEventListener('click', function () {
    ac();
    document.querySelectorAll('.tab[data-mtab]').forEach(function (t) {
      return t.classList.remove('active');
    });
    document.querySelectorAll('#marketModal .panel').forEach(function (p) {
      return p.classList.remove('active');
    });
    tab.classList.add('active');
    $('mpanel-' + tab.dataset.mtab).classList.add('active');
    if (tab.dataset.mtab === 'shop') renderMarket();else if (tab.dataset.mtab === 'invest') renderInvestments();else renderBreachTargets();
  });
});
var marketData = null;
var investTimer = null;
function renderMarket() {
  return _renderMarket.apply(this, arguments);
}
function _renderMarket() {
  _renderMarket = _asyncToGenerator(_regenerator().m(function _callee47() {
    var list, _iterator13, _step13, _loop0, _t51, _t52;
    return _regenerator().w(function (_context48) {
      while (1) switch (_context48.p = _context48.n) {
        case 0:
          list = $('marketList');
          if (state) {
            _context48.n = 1;
            break;
          }
          return _context48.a(2);
        case 1:
          $('mMoney').textContent = '$' + fmt(state.money);
          list.innerHTML = '<li class="empty">Loading Market...</li>';
          _context48.p = 2;
          _context48.n = 3;
          return api('/market');
        case 3:
          marketData = _context48.v;
          list.innerHTML = '';
          _iterator13 = _createForOfIteratorHelper(marketData.items || []);
          _context48.p = 4;
          _loop0 = _regenerator().m(function _loop0() {
            var it, li, extra, btn;
            return _regenerator().w(function (_context47) {
              while (1) switch (_context47.n) {
                case 0:
                  it = _step13.value;
                  li = document.createElement('li');
                  li.className = 'ach';
                  extra = '';
                  if (it.id === 'breach' && it.cooldown > 0) extra = " \xB7 Breach ready in " + Math.ceil(it.cooldown / 1000) + 's';
                  li.innerHTML = '<span class="item-left"><span class="item-name">' + esc(it.name) + '</span>' + '<span style="font-size:12px;color:#8b93bd">' + esc(it.desc) + '</span>' + '<div class="ach-reward">Owned: ' + it.owned + extra + '</div></span>' + '<span class="item-right"><button class="mini-btn" data-buy="' + esc(it.id) + '">$' + fmt(it.price) + '</button></span>';
                  btn = li.querySelector('[data-buy]');
                  btn.disabled = state.money < it.price;
                  btn.addEventListener('click', function () {
                    return buyMarketItem(it.id);
                  });
                  list.appendChild(li);
                case 1:
                  return _context47.a(2);
              }
            }, _loop0);
          });
          _iterator13.s();
        case 5:
          if ((_step13 = _iterator13.n()).done) {
            _context48.n = 7;
            break;
          }
          return _context48.d(_regeneratorValues(_loop0()), 6);
        case 6:
          _context48.n = 5;
          break;
        case 7:
          _context48.n = 9;
          break;
        case 8:
          _context48.p = 8;
          _t51 = _context48.v;
          _iterator13.e(_t51);
        case 9:
          _context48.p = 9;
          _iterator13.f();
          return _context48.f(9);
        case 10:
          _context48.n = 12;
          break;
        case 11:
          _context48.p = 11;
          _t52 = _context48.v;
          list.innerHTML = '<li class="empty">' + esc(_t52.message) + '</li>';
        case 12:
          return _context48.a(2);
      }
    }, _callee47, null, [[4, 8, 9, 10], [2, 11]]);
  }));
  return _renderMarket.apply(this, arguments);
}
function buyMarketItem(_x11) {
  return _buyMarketItem.apply(this, arguments);
}
function _buyMarketItem() {
  _buyMarketItem = _asyncToGenerator(_regenerator().m(function _callee48(id) {
    var _r7, _t53;
    return _regenerator().w(function (_context49) {
      while (1) switch (_context49.p = _context49.n) {
        case 0:
          _context49.p = 0;
          _context49.n = 1;
          return api('/market/buy', {
            method: 'POST',
            body: JSON.stringify({
              item: id
            })
          });
        case 1:
          _r7 = _context49.v;
          state = _r7.state;
          sfxBuy();
          toast('PURCHASED', 'Breach added to your arsenal', '$' + fmt(_r7.price), '#ffb648');
          renderVault();
          renderMarket();
          renderBreachTargets();
          _context49.n = 3;
          break;
        case 2:
          _context49.p = 2;
          _t53 = _context49.v;
          toast('OOPS', _t53.message, null, '#ff6b8a');
        case 3:
          return _context49.a(2);
      }
    }, _callee48, null, [[0, 2]]);
  }));
  return _buyMarketItem.apply(this, arguments);
}
function fmtCountdown(ms) {
  var s = Math.max(0, Math.floor(ms / 1000));
  var m = Math.floor(s / 60);
  var sec = s % 60;
  return m + 'm ' + String(sec).padStart(2, '0') + 's';
}
function renderInvestments() {
  return _renderInvestments.apply(this, arguments);
}
function _renderInvestments() {
  _renderInvestments = _asyncToGenerator(_regenerator().m(function _callee49() {
    var list, data, inv, offers, tick, _iterator14, _step14, _loop1, _t54, _t55;
    return _regenerator().w(function (_context51) {
      while (1) switch (_context51.p = _context51.n) {
        case 0:
          list = $('investList');
          if (state) {
            _context51.n = 1;
            break;
          }
          return _context51.a(2);
        case 1:
          list.innerHTML = '<li class="empty">Loading...</li>';
          _context51.p = 2;
          _context51.n = 3;
          return api('/market');
        case 3:
          data = _context51.v;
          marketData = data;
          _context51.n = 5;
          break;
        case 4:
          _context51.p = 4;
          _t54 = _context51.v;
          list.innerHTML = '<li class="empty">' + esc(_t54.message) + '</li>';
          return _context51.a(2);
        case 5:
          inv = marketData && marketData.investments ? marketData.investments : {
            offers: [],
            nextReset: Date.now() + 3600000
          };
          offers = inv.offers || [];
          $('investInfo').innerHTML = 'Rotating deals. Max buy $' + fmt(invSpendLimit(state.money)) + '. <span id="investTimer" style="color:#ffb648"></span>';
          clearInterval(investTimer);
          tick = function tick() {
            var t = $('investTimer');
            if (!t) return;
            var remain = (inv.nextReset || 0) - Date.now();
            t.textContent = remain > 0 ? 'New deals in ' + fmtCountdown(remain) : 'Refreshing...';
            if (remain <= 0) {
              clearInterval(investTimer);
              marketData = null;
              renderInvestments().catch(function () {});
            }
          };
          tick();
          investTimer = setInterval(tick, 1000);
          list.innerHTML = '';
          if (offers.length) {
            _context51.n = 6;
            break;
          }
          list.innerHTML = '<li class="empty">No deals right now. Reopen Market to refresh.</li>';
          return _context51.a(2);
        case 6:
          _iterator14 = _createForOfIteratorHelper(offers);
          _context51.p = 7;
          _loop1 = _regenerator().m(function _loop1() {
            var ofr, now, quote, pct, color, sign, limit, tooMuch, noMoney, full, li, btn;
            return _regenerator().w(function (_context50) {
              while (1) switch (_context50.n) {
                case 0:
                  ofr = _step14.value;
                  now = Date.now();
                  quote = invQuotePrice(ofr.buyPrice, ofr.rarityIndex, ofr.name, now);
                  pct = ofr.buyPrice > 0 ? (quote / ofr.buyPrice - 1) * 100 : 0;
                  color = pct >= 0 ? '#7bdcf0' : '#ff6b8a';
                  sign = pct >= 0 ? '+' : '';
                  limit = invSpendLimit(state.money);
                  tooMuch = ofr.buyPrice > limit;
                  noMoney = state.money < ofr.buyPrice;
                  full = invVaultUsed(state.counts) >= (state.capacity || 0);
                  li = document.createElement('li');
                  li.className = 'ach';
                  li.innerHTML = '<span class="item-left"><span class="item-name" style="color:' + esc(ofr.rarityColor || '#fff') + '">' + esc(ofr.name) + '</span>' + '<span class="rarity" style="color:' + esc(ofr.rarityColor || '#9aa0b4') + ';background:' + esc(ofr.rarityColor || '#9aa0b4') + '1f;border:1px solid ' + esc(ofr.rarityColor || '#9aa0b4') + '59">' + esc(ofr.rarity || '') + '</span>' + '<div class="ach-reward">Value now $' + fmt(quote) + ' <span style="color:' + color + '">(' + sign + pct.toFixed(1) + '%)</span></div></span>' + '<span class="item-right"><button class="mini-btn" data-invest="' + esc(ofr.id) + '">BUY $' + fmt(ofr.buyPrice) + '</button></span>';
                  btn = li.querySelector('[data-invest]');
                  if (tooMuch || noMoney || full) {
                    btn.disabled = true;
                    btn.title = full ? 'Vault full' : noMoney ? 'Not enough money' : 'Max $' + fmt(limit) + ' per buy';
                  }
                  btn.addEventListener('click', function () {
                    return buyInvestment(ofr.id);
                  });
                  list.appendChild(li);
                case 1:
                  return _context50.a(2);
              }
            }, _loop1);
          });
          _iterator14.s();
        case 8:
          if ((_step14 = _iterator14.n()).done) {
            _context51.n = 10;
            break;
          }
          return _context51.d(_regeneratorValues(_loop1()), 9);
        case 9:
          _context51.n = 8;
          break;
        case 10:
          _context51.n = 12;
          break;
        case 11:
          _context51.p = 11;
          _t55 = _context51.v;
          _iterator14.e(_t55);
        case 12:
          _context51.p = 12;
          _iterator14.f();
          return _context51.f(12);
        case 13:
          return _context51.a(2);
      }
    }, _callee49, null, [[7, 11, 12, 13], [2, 4]]);
  }));
  return _renderInvestments.apply(this, arguments);
}
function buyInvestment(_x12) {
  return _buyInvestment.apply(this, arguments);
}
function _buyInvestment() {
  _buyInvestment = _asyncToGenerator(_regenerator().m(function _callee50(offerId) {
    var _r8, _t56;
    return _regenerator().w(function (_context52) {
      while (1) switch (_context52.p = _context52.n) {
        case 0:
          _context52.p = 0;
          _context52.n = 1;
          return api('/market/invest/buy', {
            method: 'POST',
            body: JSON.stringify({
              offerId: offerId
            })
          });
        case 1:
          _r8 = _context52.v;
          state = _r8.state;
          sfxBuy();
          toast('INVESTED', 'Bought for $' + fmt(_r8.price) + '. Sell later — value fluctuates (can go down).', null, '#ffb648');
          renderVault();
          renderInvestments();
          _context52.n = 3;
          break;
        case 2:
          _context52.p = 2;
          _t56 = _context52.v;
          toast('OOPS', _t56.message, null, '#ff6b8a');
        case 3:
          return _context52.a(2);
      }
    }, _callee50, null, [[0, 2]]);
  }));
  return _buyInvestment.apply(this, arguments);
}
function renderBreachTargets() {
  var list = $('breachTargets');
  if (!state) return;
  var owned = state.breaches || 0;
  $('breachStats').textContent = 'You hold ' + owned + ' Breach' + (owned === 1 ? '' : 'es') + '. Pick an online member of this world to raid. Shielded keepers, and rookies (Level ' + NEWBIE_LEVEL + " and below), are protected \u2014 everyone else can be raided.";
  list.innerHTML = '';
  var targets = (members || []).filter(function (m) {
    return m.id !== me.id && m.online;
  });
  if (!targets.length) {
    list.innerHTML = '<li class="empty">No other players online in this world.</li>';
    return;
  }
  var _iterator9 = _createForOfIteratorHelper(targets),
    _step9;
  try {
    var _loop5 = function _loop5() {
      var m = _step9.value;
      var rookie = m.level <= NEWBIE_LEVEL;
      var blocked = !!m.shielded || rookie;
      var note = '';
      if (m.shielded) note = " \xB7 SHIELDED";else if (rookie) note = " \xB7 ROOKIE \xB7 PROTECTED";
      var li = document.createElement('li');
      li.innerHTML = '<span class="item-left"><span class="item-name" style="color:' + (m.shielded ? '#7bdcf0' : rookie ? '#8bd48b' : '#fff') + '">' + esc(m.username) + (m.shielded ? " \u26E8" : '') + '</span>' + '<span style="font-size:12px;color:#8b93bd">Lv ' + m.level + " \xB7 $" + fmt(m.money) + note + '</span></span>' + '<span class="item-right"><button class="mini-btn" data-breach="' + m.id + '">BREACH</button></span>';
      var btn = li.querySelector('[data-breach]');
      btn.disabled = owned <= 0 || blocked;
      if (m.shielded) {
        btn.className = 'mini-btn ghost';
        btn.textContent = 'SHIELDED';
      } else if (rookie) {
        btn.className = 'mini-btn ghost';
        btn.textContent = 'PROTECTED';
      }
      btn.addEventListener('click', function () {
        return useBreach(m.id, m.username);
      });
      list.appendChild(li);
    };
    for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
      _loop5();
    }
  } catch (err) {
    _iterator9.e(err);
  } finally {
    _iterator9.f();
  }
}
function useBreach(_x13, _x14) {
  return _useBreach.apply(this, arguments);
}
function _useBreach() {
  _useBreach = _asyncToGenerator(_regenerator().m(function _callee51(userId, name) {
    var _r9, got, _t57;
    return _regenerator().w(function (_context53) {
      while (1) switch (_context53.p = _context53.n) {
        case 0:
          _context53.p = 0;
          _context53.n = 1;
          return api('/breach', {
            method: 'POST',
            body: JSON.stringify({
              userId: userId
            })
          });
        case 1:
          _r9 = _context53.v;
          state = _r9.state;
          got = [];
          if (_r9.stolen.item) got.push(itemDisplayName(makeKey(_r9.stolen.item.name, _r9.stolen.item.mutation ? MUT_BY_ID[_r9.stolen.item.mutation] || null : null)) + ' x' + _r9.stolen.item.qty);
          if (_r9.stolen.money > 0) got.push('$' + fmt(_r9.stolen.money));
          sfxSell();
          toast('BREACH SUCCESS', 'Raided ' + name + (got.length ? " \u2014 took " + got.join(' + ') : " \u2014 they were flat broke"), null, '#ff6b8a');
          renderVault();
          renderBreachTargets();
          _context53.n = 3;
          break;
        case 2:
          _context53.p = 2;
          _t57 = _context53.v;
          toast('OOPS', _t57.message, null, '#ff6b8a');
        case 3:
          return _context53.a(2);
      }
    }, _callee51, null, [[0, 2]]);
  }));
  return _useBreach.apply(this, arguments);
}
$('leadBtn').addEventListener('click', function () {
  ac();
  openLeaders();
});
function openLeaders() {
  if (!inGame) return;
  closeAllModals();
  var inp = $('leaderSearch');
  if (inp) inp.value = '';
  $('leaderCount').textContent = '';
  $('leaderModal').classList.remove('hidden');
  loadLeaders();
}
function loadLeaders() {
  return _loadLeaders.apply(this, arguments);
}
function _loadLeaders() {
  _loadLeaders = _asyncToGenerator(_regenerator().m(function _callee52() {
    var list, _yield$api2, leaders, total, _t58;
    return _regenerator().w(function (_context54) {
      while (1) switch (_context54.p = _context54.n) {
        case 0:
          list = $('leaderList');
          list.innerHTML = '<li class="empty">Loading leaderboard...</li>';
          _context54.p = 1;
          _context54.n = 2;
          return api('/leaderboard');
        case 2:
          _yield$api2 = _context54.v;
          leaders = _yield$api2.leaders;
          total = _yield$api2.total;
          renderLeaders(leaders, total);
          _context54.n = 4;
          break;
        case 3:
          _context54.p = 3;
          _t58 = _context54.v;
          list.innerHTML = '<li class="empty">' + esc(_t58.message) + '</li>';
        case 4:
          return _context54.a(2);
      }
    }, _callee52, null, [[1, 3]]);
  }));
  return _loadLeaders.apply(this, arguments);
}
var leadersAll = [];
var leadersTotal = 0;
function renderLeaders(leaders, total) {
  leadersAll = leaders || [];
  leadersTotal = Number(total || leadersAll.length);
  applyLeaderSearch();
}
function applyLeaderSearch() {
  var list = $('leaderList');
  var cnt = $('leaderCount');
  var inp = $('leaderSearch');
  var q = '';
  if (inp) q = inp.value.trim().toLowerCase();
  var rows = leadersAll.slice();
  if (q) rows = rows.filter(function (p) {
    return String(p.username || '').toLowerCase().indexOf(q) !== -1 || String(p.rank || '').indexOf(q) !== -1;
  });
  if (cnt) cnt.textContent = q ? rows.length + ' match' + (rows.length === 1 ? '' : 'es') + ' of ' + leadersTotal + ' registered keepers' : 'Top ' + rows.length + ' of ' + leadersTotal + ' registered keepers';
  if (!rows.length) {
    list.innerHTML = '<li class="empty">No keepers match.</li>';
    return;
  }
  list.innerHTML = '';
  var _iterator0 = _createForOfIteratorHelper(rows),
    _step0;
  try {
    for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
      var p = _step0.value;
      var li = document.createElement('li');
      li.innerHTML = '<span class="item-left"><span class="item-name"' + (p.me ? ' style="color:#4fd1ff"' : '') + '>#' + p.rank + ' ' + esc(p.username) + (p.me ? ' (you)' : '') + '</span>' + '<span style="font-size:12px;color:#8b93bd">Level ' + p.level + '</span></span>' + '<span class="item-right"><span class="item-value">$' + fmt(p.money) + '</span></span>';
      list.appendChild(li);
    }
  } catch (err) {
    _iterator0.e(err);
  } finally {
    _iterator0.f();
  }
}
document.querySelectorAll('.tab[data-btab]').forEach(function (tab) {
  return tab.addEventListener('click', function () {
    document.querySelectorAll('.tab[data-btab]').forEach(function (t) {
      return t.classList.remove('active');
    });
    document.querySelectorAll('#bazaarModal .panel').forEach(function (p) {
      return p.classList.remove('active');
    });
    tab.classList.add('active');
    $('bpanel-' + tab.dataset.btab).classList.add('active');
    if (tab.dataset.btab === 'browse') loadBazaar();else renderSellList();
  });
});
var bazaarQuery = '',
  bazaarRarity = '',
  bazaarMutation = '';
function initBazaarFilters() {
  var rsel = $('bazaarRarity');
  if (rsel && !rsel.options.length) {
    rsel.innerHTML = '<option value="">All rarities</option>' + RARITIES.map(function (r) {
      return '<option value="' + r.key + '">' + r.name + '</option>';
    }).join('');
    $('bazaarMutation').innerHTML = '<option value="">All mutations</option><option value="none">Unmutated</option>' + MUTATIONS.map(function (m) {
      return '<option value="' + m.id + '">' + m.name + '</option>';
    }).join('');
  }
}
function bazaarFiltered(listings) {
  return listings.filter(function (l) {
    if (bazaarRarity && rarityFor(l.itemName).key !== bazaarRarity) return false;
    if (bazaarMutation) {
      if (bazaarMutation === 'none') {
        if (l.mutation) return false;
      } else if (l.mutation !== bazaarMutation) return false;
    }
    return true;
  });
}
function loadBazaar() {
  return _loadBazaar.apply(this, arguments);
}
function _loadBazaar() {
  _loadBazaar = _asyncToGenerator(_regenerator().m(function _callee53() {
    var list, _yield$api3, listings, filtered, _iterator15, _step15, _loop10, _t59, _t60;
    return _regenerator().w(function (_context56) {
      while (1) switch (_context56.p = _context56.n) {
        case 0:
          list = $('browseList');
          initBazaarFilters();
          list.innerHTML = '<li class="empty">Loading bazaar...</li>';
          _context56.p = 1;
          _context56.n = 2;
          return api('/bazaar' + (bazaarQuery ? '?q=' + encodeURIComponent(bazaarQuery) : ''));
        case 2:
          _yield$api3 = _context56.v;
          listings = _yield$api3.listings;
          filtered = bazaarFiltered(listings);
          if (filtered.length) {
            _context56.n = 3;
            break;
          }
          list.innerHTML = '<li class="empty">No listings match. Try a different search.</li>';
          return _context56.a(2);
        case 3:
          list.innerHTML = '';
          _iterator15 = _createForOfIteratorHelper(filtered);
          _context56.p = 4;
          _loop10 = _regenerator().m(function _loop10() {
            var l, rar, mut, nameHtml, li;
            return _regenerator().w(function (_context55) {
              while (1) switch (_context55.n) {
                case 0:
                  l = _step15.value;
                  rar = rarityFor(l.itemName);
                  mut = MUT_BY_ID[l.mutation];
                  nameHtml = mut ? '<span style="color:' + mut.color + '">' + esc(mut.name) + '</span> <span style="color:' + rar.color + '">' + esc(l.itemName) + '</span>' : '<span style="color:' + rar.color + '">' + esc(l.itemName) + '</span>';
                  li = document.createElement('li');
                  li.innerHTML = '<span class="item-left"><span class="item-name">' + nameHtml + ' x' + l.quantity + '</span>' + '<span class="rarity" style="color:' + rar.color + ';background:' + rar.color + '1f;border:1px solid ' + rar.color + '59">' + rar.name + (mut ? " \xB7 " + mut.name : '') + '</span>' + '<span style="font-size:11px;color:#8b93bd">Seller: ' + esc(l.seller) + '</span></span>' + '<span class="item-right"><span class="item-value">$' + fmt(l.price) + '</span>' + (l.mine ? '<button class="mini-btn ghost" data-cancel="' + l.id + '">Cancel</button>' : '<button class="mini-btn" data-buy="' + l.id + '">Buy</button>') + '</span>';
                  li.querySelector('[data-buy]') && li.querySelector('[data-buy]').addEventListener('click', function () {
                    return buyListing(l.id);
                  });
                  li.querySelector('[data-cancel]') && li.querySelector('[data-cancel]').addEventListener('click', function () {
                    return cancelListing(l.id);
                  });
                  list.appendChild(li);
                case 1:
                  return _context55.a(2);
              }
            }, _loop10);
          });
          _iterator15.s();
        case 5:
          if ((_step15 = _iterator15.n()).done) {
            _context56.n = 7;
            break;
          }
          return _context56.d(_regeneratorValues(_loop10()), 6);
        case 6:
          _context56.n = 5;
          break;
        case 7:
          _context56.n = 9;
          break;
        case 8:
          _context56.p = 8;
          _t59 = _context56.v;
          _iterator15.e(_t59);
        case 9:
          _context56.p = 9;
          _iterator15.f();
          return _context56.f(9);
        case 10:
          _context56.n = 12;
          break;
        case 11:
          _context56.p = 11;
          _t60 = _context56.v;
          list.innerHTML = '<li class="empty">' + esc(_t60.message) + '</li>';
        case 12:
          return _context56.a(2);
      }
    }, _callee53, null, [[4, 8, 9, 10], [1, 11]]);
  }));
  return _loadBazaar.apply(this, arguments);
}
function buyListing(_x15) {
  return _buyListing.apply(this, arguments);
}
function _buyListing() {
  _buyListing = _asyncToGenerator(_regenerator().m(function _callee54(id) {
    var _r0, _t61;
    return _regenerator().w(function (_context57) {
      while (1) switch (_context57.p = _context57.n) {
        case 0:
          _context57.p = 0;
          _context57.n = 1;
          return api('/bazaar/' + id + '/buy', {
            method: 'POST'
          });
        case 1:
          _r0 = _context57.v;
          state = _r0.state;
          sfxBuy();
          toast('PURCHASE', 'Item added to your vault', null, '#7bdc78');
          if (_r0.newAch && _r0.newAch.length) showNewAch(_r0.newAch);
          renderVault();
          loadBazaar();
          _context57.n = 3;
          break;
        case 2:
          _context57.p = 2;
          _t61 = _context57.v;
          toast('OOPS', _t61.message, null, '#ff6b8a');
        case 3:
          return _context57.a(2);
      }
    }, _callee54, null, [[0, 2]]);
  }));
  return _buyListing.apply(this, arguments);
}
function cancelListing(_x16) {
  return _cancelListing.apply(this, arguments);
}
function _cancelListing() {
  _cancelListing = _asyncToGenerator(_regenerator().m(function _callee55(id) {
    var _r1, _t62;
    return _regenerator().w(function (_context58) {
      while (1) switch (_context58.p = _context58.n) {
        case 0:
          _context58.p = 0;
          _context58.n = 1;
          return api('/bazaar/' + id, {
            method: 'DELETE'
          });
        case 1:
          _r1 = _context58.v;
          state = _r1.state;
          toast('CANCELLED', 'Item returned to your vault', null, '#ffb648');
          renderVault();
          loadBazaar();
          _context58.n = 3;
          break;
        case 2:
          _context58.p = 2;
          _t62 = _context58.v;
          toast('OOPS', _t62.message, null, '#ff6b8a');
        case 3:
          return _context58.a(2);
      }
    }, _callee55, null, [[0, 2]]);
  }));
  return _cancelListing.apply(this, arguments);
}
function renderSellList() {
  var list = $('sellList');
  var entries = Object.entries(state.counts || {});
  if (!entries.length) {
    list.innerHTML = '<li class="empty">You have no items to sell. Generate some first!</li>';
    return;
  }
  list.innerHTML = '';
  entries.sort(function (a, b) {
    return itemValueKey(b[0]) - itemValueKey(a[0]);
  });
  var _loop6 = function _loop6() {
    var _entries$_i = _slicedToArray(_entries[_i3], 2),
      it = _entries$_i[0],
      count = _entries$_i[1];
    var rar = rarityFor(baseName(it));
    var li = document.createElement('li');
    li.className = 'sell-row';
    li.innerHTML = '<span class="item-left"><span class="item-name">' + itemDisplayName(it) + '</span>' + mutBadge(it) + '<span class="rarity" style="color:' + rar.color + ';background:' + rar.color + '1f;border:1px solid ' + rar.color + '59">' + rar.name + '</span></span>' + '<span class="sell-field"><label>Qty</label><input type="number" min="1" max="' + count + '" value="1" data-qty></span>' + '<span class="sell-field"><label>Price ($)</label><input type="number" min="1" value="' + Math.max(1, Math.floor(itemValueKey(it))) + '" data-price></span>' + '<button class="mini-btn orange" data-list>List</button>';
    var qtyInp = li.querySelector('[data-qty]');
    var priceInp = li.querySelector('[data-price]');
    qtyInp.addEventListener('input', function () {
      var q = Math.max(1, Math.min(count, parseInt(qtyInp.value, 10) || 1));
      priceInp.value = Math.max(1, Math.floor(itemValueKey(it) * q));
    });
    li.querySelector('[data-list]').addEventListener('click', function () {
      var qty = Math.max(1, Math.min(count, parseInt(qtyInp.value, 10) || 1));
      var price = Math.max(1, parseInt(priceInp.value, 10) || 1);
      listItem(it, rar, qty, price);
    });
    list.appendChild(li);
  };
  for (var _i3 = 0, _entries = entries; _i3 < _entries.length; _i3++) {
    _loop6();
  }
}
function listItem(_x17, _x18, _x19, _x20) {
  return _listItem.apply(this, arguments);
}
function _listItem() {
  _listItem = _asyncToGenerator(_regenerator().m(function _callee56(itemKey, rar, quantity, price) {
    var _r10, _t63;
    return _regenerator().w(function (_context59) {
      while (1) switch (_context59.p = _context59.n) {
        case 0:
          _context59.p = 0;
          _context59.n = 1;
          return api('/bazaar', {
            method: 'POST',
            body: JSON.stringify({
              itemName: itemKey,
              rarity: rar.key,
              quantity: quantity,
              price: price
            })
          });
        case 1:
          _r10 = _context59.v;
          state = _r10.state;
          sfxBuy();
          toast('LISTED', baseName(itemKey) + ' x' + quantity + ' for $' + fmt(price), null, '#ffb648');
          renderVault();
          loadBazaar();
          document.querySelector('.tab[data-btab="browse"]').click();
          _context59.n = 3;
          break;
        case 2:
          _context59.p = 2;
          _t63 = _context59.v;
          toast('OOPS', _t63.message, null, '#ff6b8a');
        case 3:
          return _context59.a(2);
      }
    }, _callee56, null, [[0, 2]]);
  }));
  return _listItem.apply(this, arguments);
}
$('bazaarSearch').addEventListener('input', function () {
  bazaarQuery = $('bazaarSearch').value.trim();
  loadBazaar();
});
$('leaderSearch').addEventListener('input', applyLeaderSearch);
$('bazaarRarity').addEventListener('change', function () {
  bazaarRarity = $('bazaarRarity').value;
  loadBazaar();
});
$('bazaarMutation').addEventListener('change', function () {
  bazaarMutation = $('bazaarMutation').value;
  loadBazaar();
});
var pendingTradeReqs = [];
var activeTrade = null;
var tradeDraft = {
  items: {},
  money: 0
};
var tradeDraftDirty = false;
function openTrade() {
  if (!inGame) return;
  closeAllModals();
  $('tradeModal').classList.remove('hidden');
  $('tMoney').textContent = '$' + fmt(state.money);
  if (activeTrade) {
    $('tradeStart').classList.add('hidden');
    $('tradeBuilder').classList.remove('hidden');
    renderTrade();
    return;
  }
  $('tradeStart').classList.remove('hidden');
  $('tradeBuilder').classList.add('hidden');
  renderPendingReqs();
  loadOnline();
}
function renderTradeInventory() {
  var list = $('tradeInventory');
  if (!list) return;
  list.innerHTML = '';
  var counts = state.counts || {};
  var entries = Object.entries(counts).sort(function (a, b) {
    return itemValueKey(b[0]) - itemValueKey(a[0]);
  });
  if (entries.length === 0) {
    list.innerHTML = '<li class="empty">No items in inventory</li>';
    return;
  }
  var _iterator1 = _createForOfIteratorHelper(entries),
    _step1;
  try {
    var _loop7 = function _loop7() {
      var _step1$value = _slicedToArray(_step1.value, 2),
        it = _step1$value[0],
        count = _step1$value[1];
      var rar = rarityFor(baseName(it));
      var inDraft = tradeDraft.items[it] || 0;
      var li = document.createElement('li');
      li.className = 'offer-row';
      li.innerHTML = '<span class="item-left"><span class="item-name">' + itemDisplayName(it) + '</span>' + mutBadge(it) + '<span class="rarity" style="color:' + rar.color + ';background:' + rar.color + '1f;border:1px solid ' + rar.color + '59">' + rar.name + '</span></span>' + '<span class="item-value">x' + count + '</span>' + '<div style="display:flex;align-items:center;gap:4px">' + '<button class="mini-btn" data-add="' + it + '" style="padding:4px 8px;font-size:11px">+</button>' + '<span style="font-size:12px;font-weight:700;min-width:20px;text-align:center">' + inDraft + '</span>' + '<button class="mini-btn ghost" data-remove="' + it + '" style="padding:4px 8px;font-size:11px">-</button>' + '</div>';
      li.querySelector('[data-add]').addEventListener('click', function () {
        if (inDraft < count) {
          tradeDraft.items[it] = inDraft + 1;
          tradeDraftDirty = true;
          renderTradeInventory();
        }
      });
      li.querySelector('[data-remove]').addEventListener('click', function () {
        if (inDraft > 0) {
          tradeDraft.items[it] = inDraft - 1;
          if (tradeDraft.items[it] === 0) delete tradeDraft.items[it];
          tradeDraftDirty = true;
          renderTradeInventory();
        }
      });
      list.appendChild(li);
    };
    for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
      _loop7();
    }
  } catch (err) {
    _iterator1.e(err);
  } finally {
    _iterator1.f();
  }
}
function loadOnline() {
  return _loadOnline.apply(this, arguments);
}
function _loadOnline() {
  _loadOnline = _asyncToGenerator(_regenerator().m(function _callee58() {
    var _r11, _list, _iterator16, _step16, u, li, _list2, _t65, _t66;
    return _regenerator().w(function (_context61) {
      while (1) switch (_context61.p = _context61.n) {
        case 0:
          _context61.p = 0;
          _context61.n = 1;
          return api('/online');
        case 1:
          _r11 = _context61.v;
          _list = $('onlineList');
          if (_list) {
            _context61.n = 2;
            break;
          }
          return _context61.a(2);
        case 2:
          if (!(!_r11 || !_r11.online)) {
            _context61.n = 3;
            break;
          }
          _list.innerHTML = '<li class="empty">No online keepers</li>';
          return _context61.a(2);
        case 3:
          _list.innerHTML = '';
          _iterator16 = _createForOfIteratorHelper(_r11.online);
          _context61.p = 4;
          _iterator16.s();
        case 5:
          if ((_step16 = _iterator16.n()).done) {
            _context61.n = 8;
            break;
          }
          u = _step16.value;
          if (!(u.id === me.id)) {
            _context61.n = 6;
            break;
          }
          return _context61.a(3, 7);
        case 6:
          li = document.createElement('li');
          li.innerHTML = '<span class="name">' + esc(u.username) + '</span>' + '<button class="mini-btn" data-trade-user="' + u.id + '" data-trade-name="' + esc(u.username) + '">Request Trade</button>';
          li.querySelector('[data-trade-user]').addEventListener('click', function () {
            var _ref26 = _asyncToGenerator(_regenerator().m(function _callee57(e) {
              var userId, username, _t64;
              return _regenerator().w(function (_context60) {
                while (1) switch (_context60.p = _context60.n) {
                  case 0:
                    userId = parseInt(e.target.dataset.tradeUser, 10);
                    username = e.target.dataset.tradeName;
                    _context60.p = 1;
                    _context60.n = 2;
                    return api('/trade/request', {
                      method: 'POST',
                      body: JSON.stringify({
                        toUserId: userId
                      })
                    });
                  case 2:
                    toast('REQUEST SENT', 'Waiting for ' + username + ' to accept', null, '#4fd1ff');
                    _context60.n = 4;
                    break;
                  case 3:
                    _context60.p = 3;
                    _t64 = _context60.v;
                    toast('OOPS', _t64.message, null, '#ff6b8a');
                  case 4:
                    return _context60.a(2);
                }
              }, _callee57, null, [[1, 3]]);
            }));
            return function (_x22) {
              return _ref26.apply(this, arguments);
            };
          }());
          _list.appendChild(li);
        case 7:
          _context61.n = 5;
          break;
        case 8:
          _context61.n = 10;
          break;
        case 9:
          _context61.p = 9;
          _t65 = _context61.v;
          _iterator16.e(_t65);
        case 10:
          _context61.p = 10;
          _iterator16.f();
          return _context61.f(10);
        case 11:
          _context61.n = 13;
          break;
        case 12:
          _context61.p = 12;
          _t66 = _context61.v;
          _list2 = $('onlineList');
          if (_list2) _list2.innerHTML = '<li class="empty">Could not load online keepers</li>';
        case 13:
          return _context61.a(2);
      }
    }, _callee58, null, [[4, 9, 10, 11], [0, 12]]);
  }));
  return _loadOnline.apply(this, arguments);
}
function renderPendingReqs() {
  var div = $('tradeRequests');
  if (!div) return;
  div.innerHTML = '';
  if (!pendingTradeReqs.length) return;
  var _iterator10 = _createForOfIteratorHelper(pendingTradeReqs),
    _step10;
  try {
    var _loop8 = function _loop8() {
      var req = _step10.value;
      var p = document.createElement('div');
      p.className = 'row';
      p.innerHTML = '<span class="name">' + esc(req.fromName) + '</span>' + '<button class="mini-btn" data-accept="' + req.id + '">Accept</button>' + '<button class="mini-btn ghost" data-decline="' + req.id + '">Decline</button>';
      p.querySelector('[data-accept]').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee14() {
        var r, _t15;
        return _regenerator().w(function (_context14) {
          while (1) switch (_context14.p = _context14.n) {
            case 0:
              _context14.p = 0;
              _context14.n = 1;
              return api('/trade/request/' + req.id + '/accept', {
                method: 'POST'
              });
            case 1:
              r = _context14.v;
              activeTrade = r.trade;
              pendingTradeReqs = pendingTradeReqs.filter(function (x) {
                return x.id !== req.id;
              });
              $('tradeStart').classList.add('hidden');
              $('tradeBuilder').classList.remove('hidden');
              renderTrade();
              _context14.n = 3;
              break;
            case 2:
              _context14.p = 2;
              _t15 = _context14.v;
              toast('OOPS', _t15.message, null, '#ff6b8a');
            case 3:
              return _context14.a(2);
          }
        }, _callee14, null, [[0, 2]]);
      })));
      p.querySelector('[data-decline]').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee15() {
        var _t16;
        return _regenerator().w(function (_context15) {
          while (1) switch (_context15.p = _context15.n) {
            case 0:
              _context15.p = 0;
              _context15.n = 1;
              return api('/trade/request/' + req.id + '/decline', {
                method: 'POST'
              });
            case 1:
              pendingTradeReqs = pendingTradeReqs.filter(function (x) {
                return x.id !== req.id;
              });
              renderPendingReqs();
              _context15.n = 3;
              break;
            case 2:
              _context15.p = 2;
              _t16 = _context15.v;
            case 3:
              return _context15.a(2);
          }
        }, _callee15, null, [[0, 2]]);
      })));
      div.appendChild(p);
    };
    for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
      _loop8();
    }
  } catch (err) {
    _iterator10.e(err);
  } finally {
    _iterator10.f();
  }
}
$('tradeSend').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee16() {
  var inp, username, r, _t17;
  return _regenerator().w(function (_context16) {
    while (1) switch (_context16.p = _context16.n) {
      case 0:
        inp = $('tradeUser');
        username = (inp.value || '').trim();
        if (username) {
          _context16.n = 1;
          break;
        }
        return _context16.a(2);
      case 1:
        _context16.p = 1;
        _context16.n = 2;
        return api('/trade/request', {
          method: 'POST',
          body: JSON.stringify({
            toUsername: username
          })
        });
      case 2:
        r = _context16.v;
        toast('REQUEST SENT', 'Waiting for ' + username + ' to accept', null, '#4fd1ff');
        inp.value = '';
        _context16.n = 4;
        break;
      case 3:
        _context16.p = 3;
        _t17 = _context16.v;
        toast('OOPS', _t17.message, null, '#ff6b8a');
      case 4:
        return _context16.a(2);
    }
  }, _callee16, null, [[1, 3]]);
})));
function offerValue(offer) {
  if (!offer) return 0;
  var total = Number(offer.money) || 0;
  var items = offer.items || {};
  for (var key in items) {
    if (!Object.prototype.hasOwnProperty.call(items, key)) continue;
    total += itemValueKey(key) * (Number(items[key]) || 0);
  }
  return Math.max(0, Math.round(total));
}
function renderTrade() {
  if (!activeTrade || !activeTrade.you) return;
  var you = activeTrade.you;
  var other = activeTrade.other || {};
  var mine = $('tradeMine');
  var theirs = $('tradeTheirs');
  var draft = $('tradeDraft');
  if (!mine || !theirs) return;
  var youValue = offerValue(you);
  var otherValue = offerValue(other);
  var html = '';
  for (var _i4 = 0, _Object$entries = Object.entries(you.items || {}); _i4 < _Object$entries.length; _i4++) {
    var _Object$entries$_i = _slicedToArray(_Object$entries[_i4], 2),
      key = _Object$entries$_i[0],
      qty = _Object$entries$_i[1];
    var rar = rarityFor(baseName(key));
    html += '<li class="row"><span class="item-left"><span class="item-name">' + itemDisplayName(key) + '</span>' + mutBadge(key) + '</span><span class="item-count">x' + qty + '</span></li>';
  }
  if (you.money > 0) html += '<li class="row"><span class="name">Money</span><span class="item-count">$' + fmt(you.money) + '</span></li>';
  if (youValue > 0) html += '<li class="row"><span class="name">Est. value</span><span class="item-count">$' + fmt(youValue) + '</span></li>';
  mine.innerHTML = html || '<li class="empty">Nothing offered</li>';
  html = '';
  for (var _i5 = 0, _Object$entries2 = Object.entries(other.items || {}); _i5 < _Object$entries2.length; _i5++) {
    var _Object$entries2$_i = _slicedToArray(_Object$entries2[_i5], 2),
      _key = _Object$entries2$_i[0],
      _qty = _Object$entries2$_i[1];
    var _rar2 = rarityFor(baseName(_key));
    html += '<li class="row"><span class="item-left"><span class="item-name">' + itemDisplayName(_key) + '</span>' + mutBadge(_key) + '</span><span class="item-count">x' + _qty + '</span></li>';
  }
  if (other.money > 0) html += '<li class="row"><span class="name">Money</span><span class="item-count">$' + fmt(other.money) + '</span></li>';
  if (otherValue > 0) html += '<li class="row"><span class="name">Est. value</span><span class="item-count">$' + fmt(otherValue) + '</span></li>';
  theirs.innerHTML = html || '<li class="empty">Nothing offered</li>';
  var status = $('tradeStatus');
  if (status) {
    var s = '';
    if (you.locked && other.locked) s = "Both offers locked \u2014 confirm to complete";else if (you.locked) s = 'Your offer is locked. Waiting for them...';else if (other.locked) s = 'Their offer is locked. Lock yours to continue.';else s = 'Add items or money, then lock your offer.';
    if (youValue > 0 && otherValue > 0 && Math.max(youValue, otherValue) >= Math.min(youValue, otherValue) * 2) {
      s += youValue < otherValue ? " \u26A0 Your offer is worth much less than theirs \u2014 check values before accepting." : " \u26A0 Their offer is worth much less than yours \u2014 check values before accepting.";
    }
    status.textContent = s;
  }
  var lockBtn = $('tradeLock');
  var confirmBtn = $('tradeConfirm');
  var moneyInput = $('tradeMoneyInput');
  var updateBtn = $('tradeUpdateOffer');
  if (lockBtn) {
    lockBtn.textContent = you.locked ? 'UNLOCK OFFER' : 'LOCK OFFER';
    lockBtn.disabled = false;
  }
  if (confirmBtn) {
    confirmBtn.disabled = !(you.locked && other.locked);
  }
  if (draft) {
    if (you.locked) {
      draft.classList.add('hidden');
    } else {
      draft.classList.remove('hidden');
      if (moneyInput) {
        moneyInput.value = you.money || 0;
        moneyInput.disabled = false;
      }
      if (updateBtn) {
        updateBtn.disabled = false;
      }
      tradeDraft = {
        items: Object.assign({}, you.items || {}),
        money: you.money || 0
      };
      renderTradeInventory();
    }
  }
}
$('tradeUpdateOffer').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee17() {
  var moneyInput, money, r, _t18;
  return _regenerator().w(function (_context17) {
    while (1) switch (_context17.p = _context17.n) {
      case 0:
        if (activeTrade) {
          _context17.n = 1;
          break;
        }
        return _context17.a(2);
      case 1:
        _context17.p = 1;
        moneyInput = $('tradeMoneyInput');
        money = Math.max(0, Math.floor(Number(moneyInput ? moneyInput.value : 0) || 0));
        _context17.n = 2;
        return api('/trade/' + activeTrade.id + '/offer', {
          method: 'POST',
          body: JSON.stringify({
            items: tradeDraft.items,
            money: money
          })
        });
      case 2:
        r = _context17.v;
        activeTrade = r.trade;
        tradeDraftDirty = false;
        renderTrade();
        toast('OFFER UPDATED', 'Your offer has been sent', null, '#4fd1ff');
        _context17.n = 4;
        break;
      case 3:
        _context17.p = 3;
        _t18 = _context17.v;
        toast('OOPS', _t18.message, null, '#ff6b8a');
      case 4:
        return _context17.a(2);
    }
  }, _callee17, null, [[1, 3]]);
})));
$('tradeLock').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee18() {
  var locked, r, _t19;
  return _regenerator().w(function (_context18) {
    while (1) switch (_context18.p = _context18.n) {
      case 0:
        if (activeTrade) {
          _context18.n = 1;
          break;
        }
        return _context18.a(2);
      case 1:
        _context18.p = 1;
        locked = !!(activeTrade.you || {}).locked;
        _context18.n = 2;
        return api('/trade/' + activeTrade.id + (locked ? '/unlock' : '/lock'), {
          method: 'POST',
          body: JSON.stringify({
            items: (activeTrade.you || {}).items || {},
            money: (activeTrade.you || {}).money || 0
          })
        });
      case 2:
        r = _context18.v;
        activeTrade = r.trade;
        renderTrade();
        _context18.n = 4;
        break;
      case 3:
        _context18.p = 3;
        _t19 = _context18.v;
        toast('OOPS', _t19.message, null, '#ff6b8a');
      case 4:
        return _context18.a(2);
    }
  }, _callee18, null, [[1, 3]]);
})));
$('tradeConfirm').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee19() {
  var r, _t20;
  return _regenerator().w(function (_context19) {
    while (1) switch (_context19.p = _context19.n) {
      case 0:
        if (activeTrade) {
          _context19.n = 1;
          break;
        }
        return _context19.a(2);
      case 1:
        _context19.p = 1;
        _context19.n = 2;
        return api('/trade/' + activeTrade.id + '/confirm', {
          method: 'POST'
        });
      case 2:
        r = _context19.v;
        state = r.state;
        activeTrade = null;
        toast('TRADE COMPLETE', 'Your trade was successful', null, '#7bdc78');
        closeAllModals();
        renderVault();
        _context19.n = 4;
        break;
      case 3:
        _context19.p = 3;
        _t20 = _context19.v;
        toast('OOPS', _t20.message, null, '#ff6b8a');
      case 4:
        return _context19.a(2);
    }
  }, _callee19, null, [[1, 3]]);
})));
$('tradeCancel').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee20() {
  var _t21;
  return _regenerator().w(function (_context20) {
    while (1) switch (_context20.p = _context20.n) {
      case 0:
        if (activeTrade) {
          _context20.n = 1;
          break;
        }
        return _context20.a(2);
      case 1:
        _context20.p = 1;
        _context20.n = 2;
        return api('/trade/' + activeTrade.id + '/cancel', {
          method: 'POST'
        });
      case 2:
        activeTrade = null;
        $('tradeStart').classList.remove('hidden');
        $('tradeBuilder').classList.add('hidden');
        renderPendingReqs();
        loadOnline();
        _context20.n = 4;
        break;
      case 3:
        _context20.p = 3;
        _t21 = _context20.v;
        toast('OOPS', _t21.message, null, '#ff6b8a');
      case 4:
        return _context20.a(2);
    }
  }, _callee20, null, [[1, 3]]);
})));
function wzFmtWager(w) {
  if (!w || w.type === 'none') return 'No bet';
  if (w.type === 'money') return '$' + fmt(w.amount);
  return itemDisplayName(w.key) + ' x' + (w.qty || 1);
}
function openWarzone() {
  if (!inGame || inArena) return;
  closeAllModals();
  $('warzoneModal').classList.remove('hidden');
  wzRenderMenu();
  wzRenderOnline();
  wzRenderHistory();
}
var wzMobileBtn = $('mActionsWarzone');
if (wzMobileBtn) wzMobileBtn.addEventListener('click', function () {
  ac();
  openWarzone();
});
document.querySelectorAll('.tab[data-wztab]').forEach(function (tab) {
  return tab.addEventListener('click', function () {
    document.querySelectorAll('.tab[data-wztab]').forEach(function (t) {
      return t.classList.remove('active');
    });
    document.querySelectorAll('#warzoneModal .panel').forEach(function (p) {
      return p.classList.remove('active');
    });
    tab.classList.add('active');
    var name = tab.dataset.wztab;
    $('wzPanel' + name.charAt(0).toUpperCase() + name.slice(1)).classList.add('active');
    if (name === 'challenge') wzRenderOnline();
    if (name === 'history') wzRenderHistory();
  });
});
function wzRenderMenu() {
  return _wzRenderMenu.apply(this, arguments);
}
function _wzRenderMenu() {
  _wzRenderMenu = _asyncToGenerator(_regenerator().m(function _callee59() {
    var _r12, _t67;
    return _regenerator().w(function (_context62) {
      while (1) switch (_context62.p = _context62.n) {
        case 0:
          $('wzQueueBtn').textContent = wzQueued ? 'LEAVE QUEUE' : 'FIND MATCH';
          _context62.p = 1;
          _context62.n = 2;
          return api('/warzone');
        case 2:
          _r12 = _context62.v;
          wzQueued = !!_r12.queued;
          $('wzStats').textContent = _r12.stats.wins + ' / ' + _r12.stats.losses;
          $('wzMoneyWon').textContent = '$' + fmt(_r12.stats.moneyWon);
          $('wzQueueBtn').textContent = wzQueued ? 'LEAVE QUEUE' : 'FIND MATCH';
          if (_r12.activeMatch && !inArena) {
            closeAllModals();
            wzEnterArena(_r12.activeMatch, _r12.activeMatch.state === 'fighting' ? 'fighting' : 'lobby');
          }
          _context62.n = 4;
          break;
        case 3:
          _context62.p = 3;
          _t67 = _context62.v;
        case 4:
          return _context62.a(2);
      }
    }, _callee59, null, [[1, 3]]);
  }));
  return _wzRenderMenu.apply(this, arguments);
}
function wzRenderOnline() {
  return _wzRenderOnline.apply(this, arguments);
}
function _wzRenderOnline() {
  _wzRenderOnline = _asyncToGenerator(_regenerator().m(function _callee63() {
    var list, _r13, users, _iterator17, _step17, _loop11, pending, _iterator18, _step18, _loop12, _t71, _t72, _t73;
    return _regenerator().w(function (_context68) {
      while (1) switch (_context68.p = _context68.n) {
        case 0:
          list = $('wzOnlineList');
          if (list) {
            _context68.n = 1;
            break;
          }
          return _context68.a(2);
        case 1:
          _context68.p = 1;
          _context68.n = 2;
          return api('/online');
        case 2:
          _r13 = _context68.v;
          list.innerHTML = '';
          users = (_r13.online || []).filter(function (u) {
            return u.id !== me.id;
          });
          if (users.length) {
            _context68.n = 3;
            break;
          }
          list.innerHTML = '<div class="wz-empty">No other players online</div>';
          _context68.n = 10;
          break;
        case 3:
          _iterator17 = _createForOfIteratorHelper(users);
          _context68.p = 4;
          _loop11 = _regenerator().m(function _loop11() {
            var u, row, name, btn;
            return _regenerator().w(function (_context64) {
              while (1) switch (_context64.n) {
                case 0:
                  u = _step17.value;
                  row = document.createElement('div');
                  row.className = 'wz-row';
                  name = document.createElement('span');
                  name.textContent = u.username;
                  btn = document.createElement('button');
                  btn.className = 'mini-btn';
                  btn.textContent = 'CHALLENGE';
                  btn.addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee60() {
                    var _t68;
                    return _regenerator().w(function (_context63) {
                      while (1) switch (_context63.p = _context63.n) {
                        case 0:
                          _context63.p = 0;
                          _context63.n = 1;
                          return api('/warzone/challenge', {
                            method: 'POST',
                            body: JSON.stringify({
                              toUserId: u.id
                            })
                          });
                        case 1:
                          toast('WARZONE', 'Challenge sent to ' + u.username, null, '#ffb648');
                          _context63.n = 3;
                          break;
                        case 2:
                          _context63.p = 2;
                          _t68 = _context63.v;
                          toast('OOPS', _t68.message, null, '#ff6b8a');
                        case 3:
                          return _context63.a(2);
                      }
                    }, _callee60, null, [[0, 2]]);
                  })));
                  row.appendChild(name);
                  row.appendChild(btn);
                  list.appendChild(row);
                case 1:
                  return _context64.a(2);
              }
            }, _loop11);
          });
          _iterator17.s();
        case 5:
          if ((_step17 = _iterator17.n()).done) {
            _context68.n = 7;
            break;
          }
          return _context68.d(_regeneratorValues(_loop11()), 6);
        case 6:
          _context68.n = 5;
          break;
        case 7:
          _context68.n = 9;
          break;
        case 8:
          _context68.p = 8;
          _t71 = _context68.v;
          _iterator17.e(_t71);
        case 9:
          _context68.p = 9;
          _iterator17.f();
          return _context68.f(9);
        case 10:
          _context68.n = 12;
          break;
        case 11:
          _context68.p = 11;
          _t72 = _context68.v;
        case 12:
          pending = $('wzPending');
          if (!pending) {
            _context68.n = 20;
            break;
          }
          pending.innerHTML = '';
          if (wzChallenges.length) {
            _context68.n = 13;
            break;
          }
          pending.textContent = 'No pending challenges.';
          _context68.n = 20;
          break;
        case 13:
          _iterator18 = _createForOfIteratorHelper(wzChallenges);
          _context68.p = 14;
          _loop12 = _regenerator().m(function _loop12() {
            var c, row, label, btns, accept, decline;
            return _regenerator().w(function (_context67) {
              while (1) switch (_context67.n) {
                case 0:
                  c = _step18.value;
                  row = document.createElement('div');
                  row.className = 'wz-row';
                  label = document.createElement('span');
                  label.textContent = c.fromName + ' challenged you';
                  btns = document.createElement('span');
                  accept = document.createElement('button');
                  accept.className = 'mini-btn';
                  accept.textContent = 'ACCEPT';
                  accept.addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee61() {
                    var _r14, _t69;
                    return _regenerator().w(function (_context65) {
                      while (1) switch (_context65.p = _context65.n) {
                        case 0:
                          _context65.p = 0;
                          _context65.n = 1;
                          return api('/warzone/challenge/' + c.id + '/accept', {
                            method: 'POST'
                          });
                        case 1:
                          _r14 = _context65.v;
                          wzChallenges = wzChallenges.filter(function (x) {
                            return x.id !== c.id;
                          });
                          closeAllModals();
                          wzEnterArena({
                            matchId: _r14.matchId,
                            opponent: {
                              id: _r14.opponentId,
                              username: _r14.opponentName
                            }
                          }, 'lobby');
                          _context65.n = 3;
                          break;
                        case 2:
                          _context65.p = 2;
                          _t69 = _context65.v;
                          toast('OOPS', _t69.message, null, '#ff6b8a');
                        case 3:
                          return _context65.a(2);
                      }
                    }, _callee61, null, [[0, 2]]);
                  })));
                  decline = document.createElement('button');
                  decline.className = 'mini-btn ghost';
                  decline.textContent = 'DECLINE';
                  decline.addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee62() {
                    var _t70;
                    return _regenerator().w(function (_context66) {
                      while (1) switch (_context66.p = _context66.n) {
                        case 0:
                          _context66.p = 0;
                          _context66.n = 1;
                          return api('/warzone/challenge/' + c.id + '/decline', {
                            method: 'POST'
                          });
                        case 1:
                          wzChallenges = wzChallenges.filter(function (x) {
                            return x.id !== c.id;
                          });
                          wzRenderOnline();
                          _context66.n = 3;
                          break;
                        case 2:
                          _context66.p = 2;
                          _t70 = _context66.v;
                        case 3:
                          return _context66.a(2);
                      }
                    }, _callee62, null, [[0, 2]]);
                  })));
                  btns.appendChild(accept);
                  btns.appendChild(decline);
                  row.appendChild(label);
                  row.appendChild(btns);
                  pending.appendChild(row);
                case 1:
                  return _context67.a(2);
              }
            }, _loop12);
          });
          _iterator18.s();
        case 15:
          if ((_step18 = _iterator18.n()).done) {
            _context68.n = 17;
            break;
          }
          return _context68.d(_regeneratorValues(_loop12()), 16);
        case 16:
          _context68.n = 15;
          break;
        case 17:
          _context68.n = 19;
          break;
        case 18:
          _context68.p = 18;
          _t73 = _context68.v;
          _iterator18.e(_t73);
        case 19:
          _context68.p = 19;
          _iterator18.f();
          return _context68.f(19);
        case 20:
          return _context68.a(2);
      }
    }, _callee63, null, [[14, 18, 19, 20], [4, 8, 9, 10], [1, 11]]);
  }));
  return _wzRenderOnline.apply(this, arguments);
}
function wzRenderHistory() {
  return _wzRenderHistory.apply(this, arguments);
}
function _wzRenderHistory() {
  _wzRenderHistory = _asyncToGenerator(_regenerator().m(function _callee64() {
    var list, _r15, _iterator19, _step19, h, row, label, left, right, _t74;
    return _regenerator().w(function (_context69) {
      while (1) switch (_context69.p = _context69.n) {
        case 0:
          list = $('wzHistoryList');
          if (list) {
            _context69.n = 1;
            break;
          }
          return _context69.a(2);
        case 1:
          _context69.p = 1;
          _context69.n = 2;
          return api('/warzone');
        case 2:
          _r15 = _context69.v;
          list.innerHTML = '';
          if (_r15.history.length) {
            _context69.n = 3;
            break;
          }
          list.innerHTML = '<div class="wz-empty">No duels yet. Enter the arena to make history.</div>';
          return _context69.a(2);
        case 3:
          _iterator19 = _createForOfIteratorHelper(_r15.history);
          try {
            for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
              h = _step19.value;
              row = document.createElement('div');
              row.className = 'wz-row';
              label = h.won ? 'WIN' : h.state === 'refunded' ? 'REFUND' : 'LOSS';
              left = document.createElement('span');
              left.textContent = esc(h.opponent.username) + " \xB7 " + label + " \xB7 " + wzFmtWager(h.yourWager);
              right = document.createElement('span');
              right.textContent = new Date(h.startedAt || Date.now()).toLocaleDateString();
              row.appendChild(left);
              row.appendChild(right);
              list.appendChild(row);
            }
          } catch (err) {
            _iterator19.e(err);
          } finally {
            _iterator19.f();
          }
          _context69.n = 5;
          break;
        case 4:
          _context69.p = 4;
          _t74 = _context69.v;
        case 5:
          return _context69.a(2);
      }
    }, _callee64, null, [[1, 4]]);
  }));
  return _wzRenderHistory.apply(this, arguments);
}
$('wzQueueBtn').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee21() {
  var r, _t22;
  return _regenerator().w(function (_context21) {
    while (1) switch (_context21.p = _context21.n) {
      case 0:
        if (!inArena) {
          _context21.n = 1;
          break;
        }
        return _context21.a(2);
      case 1:
        _context21.p = 1;
        _context21.n = 2;
        return api('/warzone/queue', {
          method: 'POST',
          body: JSON.stringify({
            action: wzQueued ? 'leave' : 'join'
          })
        });
      case 2:
        r = _context21.v;
        wzQueued = !!r.queued;
        $('wzQueueBtn').textContent = wzQueued ? 'LEAVE QUEUE' : 'FIND MATCH';
        if (r.matched) {
          closeAllModals();
          wzEnterArena({
            matchId: r.matchId,
            opponent: r.opponent
          }, 'lobby');
        } else {
          toast('WARZONE', wzQueued ? 'Searching for an opponent...' : 'Left the queue', null, '#4fd1ff');
        }
        _context21.n = 4;
        break;
      case 3:
        _context21.p = 3;
        _t22 = _context21.v;
        toast('OOPS', _t22.message, null, '#ff6b8a');
      case 4:
        return _context21.a(2);
    }
  }, _callee21, null, [[1, 3]]);
})));
function wzEnterArena(match, phase) {
  if (inArena) return;
  if (!match || !match.matchId) return;
  var rules = match.rules || {};
  arena = {
    matchId: match.matchId,
    match: match,
    phase: phase === 'fighting' ? 'fighting' : 'lobby',
    rules: {
      arenaW: rules.arenaW || 960,
      arenaH: rules.arenaH || 600,
      fighterW: rules.fighterW || 40,
      fighterH: rules.fighterH || 58,
      maxHp: rules.maxHp || 100,
      damage: rules.damage || 10,
      attackCooldownMs: rules.attackCooldownMs || 600,
      fightTimeoutMs: rules.fightTimeoutMs || 120000
    },
    players: {
      a: match.a || null,
      b: match.b || null
    },
    render: {
      a: {
        x: match.a && match.a.x || 120,
        y: match.a && match.a.y || 271
      },
      b: {
        x: match.b && match.b.x || 800,
        y: match.b && match.b.y || 271
      }
    },
    target: {
      a: {
        x: match.a && match.a.x || 120,
        y: match.a && match.a.y || 271
      },
      b: {
        x: match.b && match.b.x || 800,
        y: match.b && match.b.y || 271
      }
    },
    attackQueued: false,
    status: '',
    startedAt: match.startedAt || 0
  };
  inArena = true;
  document.body.classList.add('wz-arena');
  $('warzoneArena').classList.remove('hidden');
  $('mobileEBtn').textContent = 'ATK';
  closeAllModals();
  wsSend({
    type: 'warzoneEnter',
    matchId: arena.matchId
  });
  if (arena.phase === 'fighting') wzBeginFight(match);else wzRenderLobby();
}
function wzExitArena() {
  if (!inArena) return;
  wsSend({
    type: 'warzoneLeave'
  });
  inArena = false;
  arena = null;
  document.body.classList.remove('wz-arena');
  $('warzoneArena').classList.add('hidden');
  $('mobileEBtn').textContent = 'E';
  for (var k in keys) keys[k] = false;
  refreshState().catch(function () {});
}
function wzRenderLobby() {
  if (!arena || !arena.match) return;
  var m = arena.match;
  arena.phase = 'lobby';
  $('wzLobby').classList.remove('hidden');
  $('wzResult').classList.add('hidden');
  $('wzForfeit').classList.add('hidden');
  $('wzHint').classList.add('hidden');
  $('wzLobbyStatus').textContent = 'Agree on a bet with ' + (m.opponent && m.opponent.username || 'your opponent') + '. Winner takes both bets.';
  $('wzBetYou').textContent = wzFmtWager(m.you && m.you.wager);
  $('wzBetThem').textContent = wzFmtWager(m.opponent && m.opponent.wager);
  $('wzReadyYou').textContent = m.you && m.you.confirmed ? 'READY' : 'NOT READY';
  $('wzReadyThem').textContent = m.opponent && m.opponent.confirmed ? 'READY' : 'NOT READY';
  $('wzReady').textContent = m.you && m.you.confirmed ? "READY \u2713" : 'READY';
  wzRenderWagerPicker();
  wzRenderHud(true);
}
function wzRenderWagerPicker() {
  document.querySelectorAll('#wzLobby .wz-choice button').forEach(function (b) {
    return b.classList.toggle('active', b.dataset.wtype === wzBetType);
  });
  $('wzMoneyInput').classList.toggle('hidden', wzBetType !== 'money');
  $('wzItemQty').classList.toggle('hidden', wzBetType !== 'item');
  $('wzItemList').classList.toggle('hidden', wzBetType !== 'item');
  if (wzBetType !== 'item') return;
  var list = $('wzItemList');
  list.innerHTML = '';
  var entries = Object.entries(state.counts || {}).sort(function (a, b) {
    return itemValueKey(b[0]) - itemValueKey(a[0]);
  });
  if (!entries.length) {
    list.innerHTML = '<div class="wz-empty">No items in your vault to wager</div>';
    return;
  }
  var _iterator11 = _createForOfIteratorHelper(entries),
    _step11;
  try {
    var _loop9 = function _loop9() {
      var _step11$value = _slicedToArray(_step11.value, 2),
        key = _step11$value[0],
        qty = _step11$value[1];
      var row = document.createElement('div');
      row.className = 'wz-item' + (wzSelectedItem === key ? ' active' : '');
      var left = document.createElement('span');
      left.textContent = itemDisplayName(key) + ' x' + qty;
      var right = document.createElement('span');
      right.textContent = wzSelectedItem === key ? 'SELECTED' : '';
      row.appendChild(left);
      row.appendChild(right);
      row.addEventListener('click', function () {
        wzSelectedItem = key;
        wzRenderWagerPicker();
      });
      list.appendChild(row);
    };
    for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
      _loop9();
    }
  } catch (err) {
    _iterator11.e(err);
  } finally {
    _iterator11.f();
  }
}
document.querySelectorAll('#wzLobby .wz-choice button').forEach(function (b) {
  return b.addEventListener('click', function () {
    wzBetType = b.dataset.wtype;
    wzRenderWagerPicker();
  });
});
$('wzSetWager').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee22() {
  var wager, r, _t23;
  return _regenerator().w(function (_context22) {
    while (1) switch (_context22.p = _context22.n) {
      case 0:
        if (!(!arena || arena.phase !== 'lobby')) {
          _context22.n = 1;
          break;
        }
        return _context22.a(2);
      case 1:
        wager = {
          type: 'none'
        };
        if (wzBetType === 'money') wager = {
          type: 'money',
          amount: Math.floor(Number($('wzMoneyInput').value) || 0)
        };
        if (!(wzBetType === 'item')) {
          _context22.n = 3;
          break;
        }
        if (wzSelectedItem) {
          _context22.n = 2;
          break;
        }
        toast('WARZONE', 'Pick an item first', null, '#ff6b8a');
        return _context22.a(2);
      case 2:
        wager = {
          type: 'item',
          key: wzSelectedItem,
          qty: Math.floor(Number($('wzItemQty').value) || 1)
        };
      case 3:
        _context22.p = 3;
        _context22.n = 4;
        return api('/warzone/' + arena.matchId + '/wager', {
          method: 'POST',
          body: JSON.stringify({
            wager: wager
          })
        });
      case 4:
        r = _context22.v;
        arena.match = r.match;
        wzRenderLobby();
        toast('WARZONE', 'Bet set: ' + wzFmtWager(wager), null, '#4fd1ff');
        _context22.n = 6;
        break;
      case 5:
        _context22.p = 5;
        _t23 = _context22.v;
        toast('OOPS', _t23.message, null, '#ff6b8a');
      case 6:
        return _context22.a(2);
    }
  }, _callee22, null, [[3, 5]]);
})));
$('wzReady').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee23() {
  var r, _t24;
  return _regenerator().w(function (_context23) {
    while (1) switch (_context23.p = _context23.n) {
      case 0:
        if (!(!arena || arena.phase !== 'lobby')) {
          _context23.n = 1;
          break;
        }
        return _context23.a(2);
      case 1:
        _context23.p = 1;
        _context23.n = 2;
        return api('/warzone/' + arena.matchId + '/confirm', {
          method: 'POST'
        });
      case 2:
        r = _context23.v;
        arena.match = r.match;
        if (r.match && r.match.state === 'fighting') wzBeginFight(r.match);else wzRenderLobby();
        _context23.n = 4;
        break;
      case 3:
        _context23.p = 3;
        _t24 = _context23.v;
        toast('OOPS', _t24.message, null, '#ff6b8a');
      case 4:
        return _context23.a(2);
    }
  }, _callee23, null, [[1, 3]]);
})));
function wzLeaveLobby() {
  return _wzLeaveLobby.apply(this, arguments);
}
function _wzLeaveLobby() {
  _wzLeaveLobby = _asyncToGenerator(_regenerator().m(function _callee65() {
    var _t75;
    return _regenerator().w(function (_context70) {
      while (1) switch (_context70.p = _context70.n) {
        case 0:
          if (arena) {
            _context70.n = 1;
            break;
          }
          return _context70.a(2);
        case 1:
          _context70.p = 1;
          _context70.n = 2;
          return api('/warzone/' + arena.matchId + '/cancel', {
            method: 'POST'
          });
        case 2:
          _context70.n = 4;
          break;
        case 3:
          _context70.p = 3;
          _t75 = _context70.v;
        case 4:
          wzExitArena();
        case 5:
          return _context70.a(2);
      }
    }, _callee65, null, [[1, 3]]);
  }));
  return _wzLeaveLobby.apply(this, arguments);
}
$('wzLobbyLeave').addEventListener('click', wzLeaveLobby);
$('wzForfeit').addEventListener('click', function () {
  if (!arena) return;
  if (arena.phase === 'fighting') {
    wsSend({
      type: 'warzoneLeave'
    });
    toast('WARZONE', 'You forfeited the duel', null, '#ff6b8a');
    wzExitArena();
  } else wzLeaveLobby();
});
$('wzResultClose').addEventListener('click', wzExitArena);
function wzBeginFight(match) {
  if (!arena || arena.matchId !== match.matchId) return;
  arena.match = match;
  arena.phase = 'fighting';
  arena.startedAt = match.startedAt || Date.now();
  if (match.rules) arena.rules = Object.assign(arena.rules, match.rules);
  for (var _i6 = 0, _arr = ['a', 'b']; _i6 < _arr.length; _i6++) {
    var side = _arr[_i6];
    var p = match[side];
    if (!p) continue;
    var live = arena.players[side] || {};
    live.id = p.id;
    live.username = p.username;
    live.hp = p.hp;
    live.facing = p.facing || {
      x: side === 'a' ? 1 : -1,
      y: 0
    };
    live.moving = false;
    live.attackAt = 0;
    live.fxUntil = 0;
    arena.players[side] = live;
    arena.render[side] = {
      x: p.x,
      y: p.y
    };
    arena.target[side] = {
      x: p.x,
      y: p.y
    };
  }
  $('wzLobby').classList.add('hidden');
  $('wzResult').classList.add('hidden');
  $('wzForfeit').classList.remove('hidden');
  $('wzHint').classList.remove('hidden');
  $('wzHint').textContent = isMobile ? "Joystick to move \xB7 Tap ATK to attack" : "WASD / Arrows to move \xB7 Click or Space to attack";
  $('mobileEBtn').textContent = 'ATK';
  wzRenderHud(true);
  sfxToast();
  toast('FIGHT!', 'Duel started', null, '#ff5c8a');
}
function wzRenderHud(force) {
  if (!arena) return;
  var now = Date.now();
  if (!force && now - wzLastHud < 80) return;
  wzLastHud = now;
  var max = arena.rules.maxHp || 100;
  for (var _i7 = 0, _arr2 = ['a', 'b']; _i7 < _arr2.length; _i7++) {
    var side = _arr2[_i7];
    var p = arena.players[side];
    var suffix = side === 'a' ? 'A' : 'B';
    if (!p) continue;
    $('wzName' + suffix).textContent = p.username || (side === 'a' ? 'You' : 'Opponent');
    var hp = Math.max(0, Number(p.hp) || 0);
    $('wzHp' + suffix).style.width = Math.max(0, Math.min(100, hp / max * 100)) + '%';
    $('wzHpText' + suffix).textContent = hp + ' / ' + max;
  }
  var remain = Math.max(0, Math.floor(((arena.rules.fightTimeoutMs || 120000) - (arena.startedAt ? now - arena.startedAt : 0)) / 1000));
  $('wzTimer').textContent = String(Math.floor(remain / 60)).padStart(2, '0') + ':' + String(remain % 60).padStart(2, '0');
  $('wzStatus').textContent = arena.status || (arena.phase === 'lobby' ? 'WAGER LOBBY' : arena.phase === 'result' ? 'MATCH OVER' : 'DUEL IN PROGRESS');
}
function wzAttack() {
  if (!inArena || !arena || arena.phase !== 'fighting') return;
  ac();
  tone(240, 0.07, 'square', 0.045);
  arena.attackQueued = true;
}
function onWarzoneMatched(msg) {
  toast('WARZONE', 'Opponent found: ' + (msg.opponentName || 'unknown'), null, '#ff5c8a');
  if (!inArena) {
    closeAllModals();
    wzEnterArena({
      matchId: msg.matchId,
      opponent: {
        id: msg.opponentId,
        username: msg.opponentName
      }
    }, 'lobby');
  }
}
function onWarzoneChallenge(msg) {
  toast('WARZONE CHALLENGE', msg.fromName + ' challenged you', null, '#ffb648');
  wzChallenges.push({
    id: msg.challengeId,
    fromId: msg.fromId,
    fromName: msg.fromName
  });
  if ($('wzPanelChallenge').classList.contains('active')) wzRenderOnline();
}
function onWarzoneChallengeDeclined(msg) {
  toast('WARZONE', msg.fromName + ' declined your challenge', null, '#ff6b8a');
}
function onWarzoneLobby(msg) {
  if (!arena || arena.matchId !== msg.match.matchId) return;
  arena.match = msg.match;
  if (arena.phase === 'lobby') wzRenderLobby();
}
function onWarzoneStart(msg) {
  if (!arena || arena.matchId !== msg.match.matchId) return;
  wzBeginFight(msg.match);
}
function onWarzoneState(msg) {
  if (!arena || arena.matchId !== msg.matchId) return;
  var _iterator12 = _createForOfIteratorHelper(msg.players),
    _step12;
  try {
    for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
      var p = _step12.value;
      var side = arena.players.a && p.id === arena.players.a.id ? 'a' : arena.players.b && p.id === arena.players.b.id ? 'b' : null;
      if (!side) continue;
      arena.target[side] = {
        x: p.x,
        y: p.y
      };
      var live = arena.players[side];
      live.hp = p.hp;
      live.x = p.x;
      live.y = p.y;
      live.facing = p.facing;
      live.moving = p.moving;
      live.connected = p.connected;
      if (p.attackAt && p.attackAt !== live.attackAt) {
        live.attackAt = p.attackAt;
        live.fxUntil = p.attackAt + 220;
      }
    }
  } catch (err) {
    _iterator12.e(err);
  } finally {
    _iterator12.f();
  }
  wzRenderHud();
}
function onWarzoneResult(msg) {
  if (!arena || arena.matchId !== msg.matchId) return;
  arena.phase = 'result';
  if (msg.state) {
    state = msg.state;
    renderVault();
  }
  var youWon = Number(msg.winnerId) === Number(me && me.id);
  $('wzResultTitle').textContent = msg.outcome === 'draw' ? 'Draw' : youWon ? 'Victory' : 'Defeat';
  var body = 'Outcome: ' + String(msg.outcome || 'finished').replace(/[^a-z]/gi, ' ') + '. ';
  if (arena.match && arena.match.you) body += 'Your bet was ' + wzFmtWager(arena.match.you.wager) + '. ';
  if (youWon) body += "You kept your bet and took your opponent\u2019s.";else if (msg.outcome === 'draw') body += 'Both bets were refunded.';else body += 'Your bet was lost.';
  $('wzResultBody').textContent = body;
  $('wzResult').classList.remove('hidden');
  $('wzLobby').classList.add('hidden');
  $('wzForfeit').classList.add('hidden');
  $('wzHint').classList.add('hidden');
  shock(youWon ? '#ffb648' : '#7c5cff');
  sfxToast();
}
function onWarzoneCancelled(msg) {
  if (!arena || arena.matchId !== msg.matchId) return;
  toast('WARZONE', msg.reason || 'Match cancelled', null, '#ff6b8a');
  wzExitArena();
}
function onWarzoneDisconnected(msg) {
  if (!arena || arena.matchId !== msg.matchId) return;
  arena.status = "Opponent disconnected \xB7 " + Math.round((msg.graceMs || 10000) / 1000) + 's to forfeit';
  wzRenderHud(true);
}
function onWarzoneReconnected(msg) {
  if (!arena || arena.matchId !== msg.matchId) return;
  arena.status = '';
  wzRenderHud(true);
}
function wzFrame(now, dt) {
  if (arena && arena.phase === 'fighting') {
    var ix = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
    var iy = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
    if (now - wzLastInput >= 70) {
      wzLastInput = now;
      wsSend({
        type: 'warzoneInput',
        ix: ix,
        iy: iy,
        attack: !!arena.attackQueued
      });
      arena.attackQueued = false;
    }
    for (var _i8 = 0, _arr3 = ['a', 'b']; _i8 < _arr3.length; _i8++) {
      var side = _arr3[_i8];
      var r = arena.render[side],
        t = arena.target[side];
      if (!r || !t) continue;
      var k = Math.min(1, dt * 12);
      r.x += (t.x - r.x) * k;
      r.y += (t.y - r.y) * k;
    }
  }
  wzRenderHud();
  drawArena(now);
}
function drawArena(now) {
  var rules = arena && arena.rules || {};
  var aw = rules.arenaW || 960,
    ah = rules.arenaH || 600;
  var fw = rules.fighterW || 40,
    fh = rules.fighterH || 58;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, viewW, viewH);
  var padX = Math.max(12, Math.min(40, viewW * 0.04));
  var padTop = Math.min(120, Math.max(84, viewH * 0.16));
  var padBottom = Math.min(96, Math.max(64, viewH * 0.12));
  var availW = Math.max(1, viewW - padX * 2);
  var availH = Math.max(1, viewH - padTop - padBottom);
  var scale = Math.max(0.05, Math.min(availW / aw, availH / ah));
  var ox = (viewW - aw * scale) / 2;
  var oy = padTop + (availH - ah * scale) / 2;
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#0c0816';
  ctx.strokeStyle = 'rgba(255,92,138,0.55)';
  ctx.lineWidth = 3;
  ctx.shadowColor = 'rgba(255,92,138,0.5)';
  ctx.shadowBlur = 30;
  rr(0, 0, aw, ah, 18);
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,0.035)';
  ctx.lineWidth = 1;
  for (var x = 60; x < aw; x += 60) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, ah);
    ctx.stroke();
  }
  for (var y = 60; y < ah; y += 60) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(aw, y);
    ctx.stroke();
  }
  if (arena) {
    for (var _i9 = 0, _arr4 = ['a', 'b']; _i9 < _arr4.length; _i9++) {
      var side = _arr4[_i9];
      var p = arena.players[side],
        r = arena.render[side];
      if (!p || !r) continue;
      var color = side === 'a' ? state && state.customColor ? 'hsl(' + state.customColor + ', 65%, 58%)' : '#7c5cff' : '#ff5c8a';
      drawCharacter(r.x, r.y, color, p.facing || {
        x: side === 'a' ? 1 : -1,
        y: 0
      }, p.moving, now / 90);
      drawNameTag(r.x + fw / 2, r.y - 10, p.username || '?', color);
      if (p.fxUntil && now < p.fxUntil) {
        var a = 1 - (p.fxUntil - now) / 220;
        var face = p.facing || {
          x: side === 'a' ? 1 : -1,
          y: 0
        };
        var faceAng = Math.atan2(Number(face.y) || 0, Number(face.x) || 0);
        ctx.save();
        ctx.translate(r.x + fw / 2, r.y + fh / 2);
        ctx.rotate(faceAng);
        ctx.strokeStyle = 'rgba(255,255,255,' + (0.8 * (1 - a)).toFixed(3) + ')';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, fw * 0.85, -0.9 + a * 1.8, 0.3 + a * 1.8);
        ctx.stroke();
        ctx.restore();
      }
    }
  }
  ctx.restore();
}
function renderQuests() {
  return _renderQuests.apply(this, arguments);
}
function _renderQuests() {
  _renderQuests = _asyncToGenerator(_regenerator().m(function _callee66() {
    var list, data, _iterator20, _step20, _loop13, _t76, _t77;
    return _regenerator().w(function (_context72) {
      while (1) switch (_context72.p = _context72.n) {
        case 0:
          list = $('questList');
          if (list) {
            _context72.n = 1;
            break;
          }
          return _context72.a(2);
        case 1:
          list.innerHTML = '<li class="empty">Loading quests...</li>';
          data = null;
          _context72.p = 2;
          _context72.n = 3;
          return api('/daily');
        case 3:
          data = _context72.v;
          _context72.n = 5;
          break;
        case 4:
          _context72.p = 4;
          _t76 = _context72.v;
          data = dailyData;
        case 5:
          if (data) {
            _context72.n = 6;
            break;
          }
          list.innerHTML = '<li class="empty">Could not load quests.</li>';
          return _context72.a(2);
        case 6:
          dailyData = data;
          $('questInfo').textContent = (data.claimed || []).length + ' / ' + (data.quests || []).length + ' claimed';
          list.innerHTML = '';
          _iterator20 = _createForOfIteratorHelper(data.quests || []);
          _context72.p = 7;
          _loop13 = _regenerator().m(function _loop13() {
            var q, prog, done, claimed, pct, li, btn;
            return _regenerator().w(function (_context71) {
              while (1) switch (_context71.n) {
                case 0:
                  q = _step20.value;
                  prog = Number((data.prog || {})[q.id] || 0);
                  done = prog >= q.target;
                  claimed = (data.claimed || []).indexOf(q.id) !== -1;
                  pct = Math.min(100, prog / q.target * 100);
                  li = document.createElement('li');
                  li.className = 'quest' + (claimed ? ' done' : '');
                  li.innerHTML = '<div class="quest-head"><span class="quest-name">' + esc(q.name) + '</span>' + '<span class="quest-reward">$' + fmt(q.reward) + '</span></div>' + '<div class="quest-desc">' + esc(q.desc) + " \xB7 " + fmt(Math.min(prog, q.target)) + ' / ' + fmt(q.target) + '</div>' + '<div class="progress"><div class="progress-fill" style="width:' + pct + '%"></div></div>';
                  btn = document.createElement('button');
                  btn.className = 'mini-btn' + (claimed || !done ? ' ghost' : '');
                  btn.textContent = claimed ? 'Claimed' : done ? 'Claim' : 'In progress';
                  btn.disabled = claimed || !done;
                  if (!claimed && done) btn.addEventListener('click', function () {
                    return claimQuest(q.id);
                  });
                  li.appendChild(btn);
                  list.appendChild(li);
                case 1:
                  return _context71.a(2);
              }
            }, _loop13);
          });
          _iterator20.s();
        case 8:
          if ((_step20 = _iterator20.n()).done) {
            _context72.n = 10;
            break;
          }
          return _context72.d(_regeneratorValues(_loop13()), 9);
        case 9:
          _context72.n = 8;
          break;
        case 10:
          _context72.n = 12;
          break;
        case 11:
          _context72.p = 11;
          _t77 = _context72.v;
          _iterator20.e(_t77);
        case 12:
          _context72.p = 12;
          _iterator20.f();
          return _context72.f(12);
        case 13:
          return _context72.a(2);
      }
    }, _callee66, null, [[7, 11, 12, 13], [2, 4]]);
  }));
  return _renderQuests.apply(this, arguments);
}
function claimQuest(_x21) {
  return _claimQuest.apply(this, arguments);
}
function _claimQuest() {
  _claimQuest = _asyncToGenerator(_regenerator().m(function _callee67(id) {
    var _r16, _t78;
    return _regenerator().w(function (_context73) {
      while (1) switch (_context73.p = _context73.n) {
        case 0:
          _context73.p = 0;
          _context73.n = 1;
          return api('/daily/claim', {
            method: 'POST',
            body: JSON.stringify({
              id: id
            })
          });
        case 1:
          _r16 = _context73.v;
          state = _r16.state;
          dailyData = _r16.daily;
          toast('QUEST COMPLETE', 'Reward claimed', '$' + fmt(_r16.reward), '#7bdc78');
          sfxToast();
          renderVault();
          renderQuests();
          _context73.n = 3;
          break;
        case 2:
          _context73.p = 2;
          _t78 = _context73.v;
          toast('OOPS', _t78.message, null, '#ff6b8a');
        case 3:
          return _context73.a(2);
      }
    }, _callee67, null, [[0, 2]]);
  }));
  return _claimQuest.apply(this, arguments);
}
function onBoss(boss) {
  if (!boss) return;
  bossState = Object.assign({}, bossState || {}, boss);
  renderBossUi();
}
function setBossYou(you) {
  if (!you) return;
  bossState = Object.assign({}, bossState || {}, {
    youPayout: Number(you.payout) || 0,
    youShare: Number(you.share) || 0,
    youDamage: Number(you.damage) || 0
  });
  renderBossUi();
}
function refreshBossPayout() {
  return _refreshBossPayout.apply(this, arguments);
}
function _refreshBossPayout() {
  _refreshBossPayout = _asyncToGenerator(_regenerator().m(function _callee68() {
    var b, _t79;
    return _regenerator().w(function (_context74) {
      while (1) switch (_context74.p = _context74.n) {
        case 0:
          if (!(!inGame || !token)) {
            _context74.n = 1;
            break;
          }
          return _context74.a(2);
        case 1:
          _context74.p = 1;
          _context74.n = 2;
          return api('/boss');
        case 2:
          b = _context74.v;
          if (b) {
            _context74.n = 3;
            break;
          }
          return _context74.a(2);
        case 3:
          if (b.boss) onBoss(b.boss);
          setBossYou(b.you);
          _context74.n = 5;
          break;
        case 4:
          _context74.p = 4;
          _t79 = _context74.v;
        case 5:
          return _context74.a(2);
      }
    }, _callee68, null, [[1, 4]]);
  }));
  return _refreshBossPayout.apply(this, arguments);
}
function onBossDefeated(info) {
  if (bossState && info && bossState.id === info.id) {
    bossState.hp = 0;
    bossState.youPayout = 0;
    bossState.youShare = 0;
  }
  renderBossUi();
  toast('BOSS DEFEATED!', info.name + ' has fallen', '$' + fmt(info.pool) + ' pool', '#ff5c8a');
  burst(window.innerWidth / 2, window.innerHeight * 0.35, RARITIES[5]);
  cgHappytime();
}
setInterval(refreshBossPayout, 6000);
var TUTORIAL = [{
  info: true,
  title: 'WELCOME TO VAULTORIA',
  text: 'You are a keeper in a shared world. Move around with W A S D or the ARROW KEYS.',
  delay: 4200,
  check: function check() {
    return keys.a || keys.d || keys.w || keys.s || keys.arrowup || keys.arrowdown || keys.arrowleft || keys.arrowright;
  }
}, {
  title: 'FIND YOUR VAULT',
  text: 'Each keeper has their own vault. Walk onto the glowing blue pad marked (you).',
  check: function check() {
    return nearMyVault();
  }
}, {
  title: 'OPEN YOUR VAULT',
  text: "Press E to open your vault menu. Other keepers\u2019 vaults stay locked.",
  check: function check() {
    return vaultOpen;
  }
}, {
  title: 'GENERATE ITEMS',
  text: 'Click GENERATE ITEM. Rarer items are worth far more money.',
  check: function check() {
    return (state.stats.ig || 0) >= 1;
  }
}, {
  title: 'SELL YOUR ITEMS',
  text: 'Open the INVENTORY tab and press SELL ALL to cash in.',
  check: function check() {
    return (state.stats.earned || 0) > 0 || salesCount > 0;
  }
}, {
  title: 'UPGRADE',
  text: 'Spend money in the UPGRADES tab to raise your generator level.',
  check: function check() {
    return state.level > 1;
  }
}, {
  title: 'THE BAZAAR',
  text: 'Use the BAZAAR button on your HUD to buy and sell items with other keepers.',
  check: function check() {
    return bazaarOpened;
  }
}, {
  info: true,
  title: "YOU\u2019RE READY, KEEPER",
  text: 'Hoard and keep leveling up. Rule the item empire.',
  delay: 4600
}];
function showTutStep() {
  if (lastTutRender === tutIdx) return;
  lastTutRender = tutIdx;
  var s = TUTORIAL[tutIdx];
  if (!s) return;
  $('tutorial').classList.remove('hidden');
  $('tutTitle').textContent = s.title;
  $('tutText').textContent = s.text;
  var d = $('tutDots');
  d.innerHTML = '';
  TUTORIAL.forEach(function (_, i) {
    var b = document.createElement('i');
    if (i === tutIdx) b.className = 'on';
    d.appendChild(b);
  });
  clearTimeout(tutTimer);
  clearTimeout(spotTimer);
  $('spotlight').classList.add('on');
  spotTimer = setTimeout(function () {
    return $('spotlight').classList.remove('on');
  }, 3200);
  if (s.info) tutTimer = setTimeout(function () {
    tutIdx++;
    lastTutRender = -1;
    refreshTutorial();
  }, s.delay || 4000);
}
function refreshTutorial() {
  if (tutorialDone || !inGame) return;
  var guard = 0;
  while (guard++ < TUTORIAL.length + 2) {
    var s = TUTORIAL[tutIdx];
    if (s && s.check && s.check()) {
      tutIdx++;
      clearTimeout(tutTimer);
      continue;
    }
    break;
  }
  if (tutIdx >= TUTORIAL.length) {
    tutorialDone = true;
    clearTimeout(tutTimer);
    clearTimeout(spotTimer);
    $('spotlight').classList.remove('on');
    $('tutorial').classList.add('hidden');
    state.tutorialDone = true;
    queueSave();
    return;
  }
  showTutStep();
}
function addChat(kind, name, text) {
  var log = $('chatLog');
  var el = document.createElement('div');
  el.className = 'chat-line' + (kind === 'sys' ? ' sys' : '');
  if (kind === 'sys') el.textContent = text;else el.innerHTML = '<b>' + esc(name) + '</b> ' + esc(text);
  log.appendChild(el);
  while (log.children.length > 30) log.removeChild(log.firstChild);
  log.scrollTop = log.scrollHeight;
}
$('chatForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var inp = $('chatInput');
  var text = inp.value.trim();
  if (text) {
    wsSend({
      type: 'say',
      text: text
    });
  }
  inp.value = '';
});
function queueSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveNow, 1200);
}
function payload() {
  return {
    money: state.money,
    level: state.level,
    counts: state.counts,
    stats: state.stats,
    achievements: state.achievements,
    tutorialDone: tutorialDone,
    px: player.x,
    py: player.y
  };
}
function saveNow() {
  return _saveNow.apply(this, arguments);
}
function _saveNow() {
  _saveNow = _asyncToGenerator(_regenerator().m(function _callee69() {
    var body, _t80;
    return _regenerator().w(function (_context75) {
      while (1) switch (_context75.p = _context75.n) {
        case 0:
          if (!(!token || !state)) {
            _context75.n = 1;
            break;
          }
          return _context75.a(2);
        case 1:
          _context75.p = 1;
          body = JSON.stringify(payload());
          _context75.n = 2;
          return fetch('/api/save', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: 'Bearer ' + token
            },
            body: body,
            keepalive: true
          });
        case 2:
          _context75.n = 4;
          break;
        case 3:
          _context75.p = 3;
          _t80 = _context75.v;
        case 4:
          return _context75.a(2);
      }
    }, _callee69, null, [[1, 3]]);
  }));
  return _saveNow.apply(this, arguments);
}
setInterval(saveNow, 8000);
window.addEventListener('beforeunload', function () {
  if (!token || !state) return;
  try {
    var blob = new Blob([JSON.stringify(payload())], {
      type: 'application/json'
    });
    navigator.sendBeacon && navigator.sendBeacon('/api/save?token=' + encodeURIComponent(token), blob);
  } catch (e) {}
});
$('leaveBtn').addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee24() {
  var _t25;
  return _regenerator().w(function (_context24) {
    while (1) switch (_context24.p = _context24.n) {
      case 0:
        _context24.n = 1;
        return saveNow();
      case 1:
        disconnectWS();
        closeAllModals();
        if (!(currentServer && token)) {
          _context24.n = 5;
          break;
        }
        _context24.p = 2;
        _context24.n = 3;
        return api('/servers/' + currentServer.id + '/leave', {
          method: 'POST'
        });
      case 3:
        _context24.n = 5;
        break;
      case 4:
        _context24.p = 4;
        _t25 = _context24.v;
      case 5:
        currentServer = null;
        mySlot = -1;
        _context24.n = 6;
        return loadMe();
      case 6:
        return _context24.a(2);
    }
  }, _callee24, null, [[2, 4]]);
})));
var bossBarEl = $('bossBar');
if (bossBarEl) {
  bossBarEl.addEventListener('click', _asyncToGenerator(_regenerator().m(function _callee25() {
    return _regenerator().w(function (_context25) {
      while (1) switch (_context25.n) {
        case 0:
          if (inGame) {
            _context25.n = 1;
            break;
          }
          return _context25.a(2);
        case 1:
          _context25.n = 2;
          return openBossModal();
        case 2:
          return _context25.a(2);
      }
    }, _callee25);
  })));
  bossBarEl.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      bossBarEl.click();
    }
  });
}
function bindBossTabs() {
  document.querySelectorAll('[data-boss-tab]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-boss-tab]').forEach(function (b) {
        return b.classList.remove('active');
      });
      document.querySelectorAll('#bossContent .panel').forEach(function (p) {
        return p.classList.remove('active');
      });
      btn.classList.add('active');
      var panel = $('bossPanel-' + btn.getAttribute('data-boss-tab'));
      if (panel) panel.classList.add('active');
    });
  });
}
function loadBossLive() {
  return _loadBossLive.apply(this, arguments);
}
function _loadBossLive() {
  _loadBossLive = _asyncToGenerator(_regenerator().m(function _callee70() {
    var panel, b, boss, html, i, c, _t81;
    return _regenerator().w(function (_context76) {
      while (1) switch (_context76.p = _context76.n) {
        case 0:
          panel = $('bossPanel-live');
          if (panel) {
            _context76.n = 1;
            break;
          }
          return _context76.a(2);
        case 1:
          panel.innerHTML = '<div class="empty-note">Loading boss information...</div>';
          _context76.p = 2;
          _context76.n = 3;
          return api('/boss');
        case 3:
          b = _context76.v;
          if (b) {
            _context76.n = 4;
            break;
          }
          panel.innerHTML = '<div class="empty-note">No boss information available.</div>';
          return _context76.a(2);
        case 4:
          boss = b.boss || null;
          if (boss) onBoss(boss);
          html = '<div class="boss-info">';
          html += '<div class="boss-header">';
          html += '<h2 style="color:#ff5c8a; font-weight:800; letter-spacing:3px; text-transform:uppercase; text-shadow:0 0 30px rgba(255,92,138,0.5); margin:0 0 12px;">' + esc(boss && boss.name || 'World Boss') + '</h2>';
          html += '<div class="boss-hp-display" style="font-size:14px; font-weight:700; color:#c3c8e6; margin-bottom:16px;">';
          html += 'HP: ' + fmt(boss && boss.hp || 0) + ' / ' + fmt(boss && boss.maxHp || boss && boss.max_hp || 0);
          html += '</div></div>';
          if (b.contributions && b.contributions.length) {
            html += '<h3 style="font-size:13px; letter-spacing:2px; text-transform:uppercase; color:#9aa2cc; margin:16px 0 12px;">Top Contributors</h3>';
            html += '<ul class="list" style="margin:0;">';
            for (i = 0; i < Math.min(10, b.contributions.length); i++) {
              c = b.contributions[i];
              html += '<li class="row">';
              html += '<span class="name">#' + (i + 1) + ' ' + esc(c.username || 'Unknown') + '</span>';
              html += '<span class="meta">' + fmt(c.damage) + ' dmg (' + (c.share * 100).toFixed(1) + '%)</span>';
              html += '</li>';
            }
            html += '</ul>';
          }
          if (b.you) {
            html += '<div style="margin-top:16px; padding:12px; background:rgba(124,92,255,0.1); border-radius:12px; border:1px solid rgba(124,92,255,0.3);">';
            html += '<span style="font-weight:700; color:#b98bff;">Your Damage:</span> ';
            html += '<span style="color:#fff;">' + fmt(b.you.damage) + ' (' + (b.you.share * 100).toFixed(1) + '%)</span>';
            html += '</div>';
            html += '<div style="margin-top:12px; padding:12px; background:rgba(123,220,120,0.1); border-radius:12px; border:1px solid rgba(123,220,120,0.3);">';
            html += '<span style="font-weight:700; color:#7bdc78;">Estimated Payout:</span> ';
            html += '<span style="color:#fff;">$' + fmt(b.you.payout || 0) + '</span>';
            html += '</div>';
          }
          html += '</div>';
          panel.innerHTML = html;
          _context76.n = 6;
          break;
        case 5:
          _context76.p = 5;
          _t81 = _context76.v;
          panel.innerHTML = '<div class="empty-note" style="color:#ff6b8a;">' + esc(_t81.message || 'Could not load boss info') + '</div>';
        case 6:
          return _context76.a(2);
      }
    }, _callee70, null, [[2, 5]]);
  }));
  return _loadBossLive.apply(this, arguments);
}
function loadBossHistory() {
  return _loadBossHistory.apply(this, arguments);
}
function _loadBossHistory() {
  _loadBossHistory = _asyncToGenerator(_regenerator().m(function _callee71() {
    var panel, h, rows, html, _t82;
    return _regenerator().w(function (_context77) {
      while (1) switch (_context77.p = _context77.n) {
        case 0:
          panel = $('bossPanel-history');
          if (panel) {
            _context77.n = 1;
            break;
          }
          return _context77.a(2);
        case 1:
          panel.innerHTML = '<div class="empty-note">Loading boss history...</div>';
          _context77.p = 2;
          _context77.n = 3;
          return api('/boss/history');
        case 3:
          h = _context77.v;
          rows = h && h.history ? h.history : [];
          if (rows.length) {
            _context77.n = 4;
            break;
          }
          panel.innerHTML = '<div class="empty-note">No defeated bosses yet.</div>';
          return _context77.a(2);
        case 4:
          html = '<div class="boss-info">';
          html += '<h3 style="font-size:13px; letter-spacing:2px; text-transform:uppercase; color:#9aa2cc; margin:4px 0 12px;">Last 20 Bosses</h3>';
          html += '<ul class="list" style="margin:0;">';
          rows.forEach(function (row) {
            html += '<li class="row">';
            html += '<span class="name">' + esc(row.name || 'World Boss') + '<span class="meta"> ' + esc(row.defeatedDate || '') + '</span></span>';
            html += '<span class="meta">DMG ' + fmt(row.damage) + ' &middot; POOL $' + fmt(row.poolValue) + ' &middot; PAYOUT $' + fmt(row.payout) + '</span>';
            html += '</li>';
          });
          html += '</ul></div>';
          panel.innerHTML = html;
          _context77.n = 6;
          break;
        case 5:
          _context77.p = 5;
          _t82 = _context77.v;
          panel.innerHTML = '<div class="empty-note" style="color:#ff6b8a;">' + esc(_t82.message || 'Could not load boss history') + '</div>';
        case 6:
          return _context77.a(2);
      }
    }, _callee71, null, [[2, 5]]);
  }));
  return _loadBossHistory.apply(this, arguments);
}
function openBossModal() {
  return _openBossModal.apply(this, arguments);
}
function _openBossModal() {
  _openBossModal = _asyncToGenerator(_regenerator().m(function _callee72() {
    var content;
    return _regenerator().w(function (_context78) {
      while (1) switch (_context78.n) {
        case 0:
          closeAllModals();
          content = $('bossContent');
          if (content) {
            _context78.n = 1;
            break;
          }
          return _context78.a(2);
        case 1:
          content.innerHTML = '<div class="tabs">' + '<button class="tab active" data-boss-tab="live" type="button">Live</button>' + '<button class="tab" data-boss-tab="history" type="button">History</button>' + '</div>' + '<div id="bossPanel-live" class="panel active"><div class="empty-note">Loading boss information...</div></div>' + '<div id="bossPanel-history" class="panel"><div class="empty-note">Loading boss history...</div></div>';
          $('bossModal').classList.remove('hidden');
          bindBossTabs();
          _context78.n = 2;
          return Promise.all([loadBossLive(), loadBossHistory()]);
        case 2:
          return _context78.a(2);
      }
    }, _callee72);
  }));
  return _openBossModal.apply(this, arguments);
}
var PANEL_NAMES = {
  vaultModal: 'Vault',
  bazaarModal: 'Bazaar',
  marketModal: 'Market',
  leaderModal: 'Leaderboard',
  wheelModal: 'Electric Wheel',
  bossModal: 'World Boss',
  tradeModal: 'Trade',
  warzoneModal: 'Warzone menu'
};
function currentUi() {
  if (typeof inArena !== 'undefined' && inArena) return {
    panel: 'Warzone arena',
    detail: ''
  };
  for (var id in PANEL_NAMES) {
    var el = $(id);
    if (el && !el.classList.contains('hidden')) {
      var detail = '';
      var tab = el.querySelector('.tab.active');
      if (tab) detail = tab.textContent.trim();
      return {
        panel: PANEL_NAMES[id],
        detail: detail
      };
    }
  }
  return {
    panel: 'World',
    detail: ''
  };
}
var lastUiKey = '';
setInterval(function () {
  if (!inGame || !ws) return;
  var u = currentUi();
  var key = u.panel + '|' + u.detail;
  if (key === lastUiKey) return;
  lastUiKey = key;
  wsSend({
    type: 'ui',
    panel: u.panel,
    detail: u.detail
  });
}, 300);
var spectateId = null,
  spectateLog = [];
function spectateBar() {
  var bar = $('spectateBar');
  if (bar) return bar;
  bar = document.createElement('div');
  bar.id = 'spectateBar';
  bar.style.cssText = 'position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:99999;background:rgba(10,12,24,.94);' + 'border:1px solid #4fd1ff;border-radius:12px;padding:10px 14px;color:#e8f4ff;font:13px/1.4 system-ui,sans-serif;min-width:280px;max-width:92vw;display:none';
  document.body.appendChild(bar);
  return bar;
}
function startSpectate(userId, name) {
  if (!ws) return toast('OOPS', 'Join a world first so you have a live connection.', null, '#ff6b8a');
  spectateId = userId;
  spectateLog = [];
  wsSend({
    type: 'spectateStart',
    userId: userId
  });
  closeAllModals();
  toast('ADMIN', 'Watching ' + name, null, '#4fd1ff');
}
function stopSpectate() {
  spectateId = null;
  spectateLog = [];
  wsSend({
    type: 'spectateStop'
  });
  spectateBar().style.display = 'none';
}
function onSpectate(m) {
  if (!spectateId) return;
  var bar = spectateBar();
  bar.style.display = 'block';
  bar.textContent = '';
  var title = document.createElement('div');
  title.style.fontWeight = '700';
  var stop = document.createElement('button');
  stop.textContent = 'Stop';
  stop.className = 'mini-btn';
  stop.style.cssText = 'float:right;margin-left:12px';
  stop.addEventListener('click', stopSpectate);
  bar.appendChild(stop);
  if (!m.online) {
    title.textContent = 'Player is offline';
    bar.appendChild(title);
    return;
  }
  var label = m.panel + (m.detail ? " \u203A " + m.detail : '');
  if (!spectateLog.length || spectateLog[spectateLog.length - 1].label !== label) {
    spectateLog.push({
      label: label,
      at: new Date()
    });
    if (spectateLog.length > 8) spectateLog.shift();
  }
  title.textContent = 'Watching ' + m.username + " \xB7 World " + m.worldId;
  var now = document.createElement('div');
  now.textContent = 'Now: ' + label + '  (' + m.x + ', ' + m.y + ')';
  var hist = document.createElement('div');
  hist.style.cssText = 'opacity:.7;margin-top:4px;font-size:12px';
  hist.textContent = spectateLog.slice(0, -1).reverse().map(function (e) {
    return e.at.toLocaleTimeString() + ' ' + e.label;
  }).join('  |  ');
  bar.appendChild(title);
  bar.appendChild(now);
  if (hist.textContent) bar.appendChild(hist);
}
function transitionTo(text) {
  var t = $('transition');
  t.textContent = text;
  t.classList.add('on');
  clearTimeout(hideTimeout);
  hideTimeout = setTimeout(function () {
    return t.classList.remove('on');
  }, 650);
}
buildSolids();
resize();
setAuthMode('login');
requestAnimationFrame(frame);
(function () {
  var _boot = _asyncToGenerator(_regenerator().m(function _callee26() {
    var auto, pendingJoin, sid, _t26, _t27;
    return _regenerator().w(function (_context26) {
      while (1) switch (_context26.p = _context26.n) {
        case 0:
          if (token) {
            _context26.n = 6;
            break;
          }
          auto = false;
          _context26.p = 1;
          _context26.n = 2;
          return trySilentCrazyLogin();
        case 2:
          auto = _context26.v;
          _context26.n = 4;
          break;
        case 3:
          _context26.p = 3;
          _t26 = _context26.v;
          auto = false;
        case 4:
          if (!auto) {
            _context26.n = 5;
            break;
          }
          return _context26.a(2);
        case 5:
          showScreen('auth');
          return _context26.a(2);
        case 6:
          _context26.p = 6;
          _context26.n = 7;
          return loadMe();
        case 7:
          pendingJoin = localStorage.getItem('vaultoria_pending_join');
          if (pendingJoin) {
            localStorage.removeItem('vaultoria_pending_join');
            sid = parseInt(pendingJoin, 10);
            if (sid) enterServer(sid, 'World ' + sid);
          }
          _context26.n = 9;
          break;
        case 8:
          _context26.p = 8;
          _t27 = _context26.v;
          token = null;
          localStorage.removeItem('vaultoria_token');
          showScreen('auth');
        case 9:
          return _context26.a(2);
      }
    }, _callee26, null, [[6, 8], [1, 3]]);
  }));
  function boot() {
    return _boot.apply(this, arguments);
  }
  return boot;
})()();
