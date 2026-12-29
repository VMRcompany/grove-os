function _callSpread(a, e, l) { return a.apply(e, l); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(r, t) { for (var o = 0; o < t.length; o++) { var i = t[o]; i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(r, _toPropertyKey(i.key), i); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _createForOfIteratorHelper(e, t) { var _n2 = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n2) { if (Array.isArray(e) || (_n2 = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n2 && (e = _n2); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n2 = _n2.call(e); }, n: function n() { u = !0; var r = _n2.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n2.return; if (null != r && (r = r.call(_n2), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
(function () {
  "use strict";

  var __m = {};

  /* blobs.js */
  (function () {
    var DB = "grove";
    var STORE = "blobs";
    function openDb() {
      return new Promise(function (resolve, reject) {
        if (typeof indexedDB === "undefined") {
          reject(new Error("нет indexedDB"));
          return;
        }
        var request = indexedDB.open(DB, 1);
        request.onupgradeneeded = function () {
          request.result.createObjectStore(STORE);
        };
        request.onsuccess = function () {
          return resolve(request.result);
        };
        request.onerror = function () {
          return reject(request.error);
        };
      });
    }
    function putBlob(_x, _x2) {
      return _putBlob.apply(this, arguments);
    }
    function _putBlob() {
      _putBlob = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(id, blob) {
        var db;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              _context.n = 1;
              return openDb();
            case 1:
              db = _context.v;
              _context.n = 2;
              return new Promise(function (resolve, reject) {
                var tx = db.transaction(STORE, "readwrite");
                tx.objectStore(STORE).put(blob, id);
                tx.oncomplete = resolve;
                tx.onerror = function () {
                  return reject(tx.error);
                };
              });
            case 2:
              db.close();
            case 3:
              return _context.a(2);
          }
        }, _callee);
      }));
      return _putBlob.apply(this, arguments);
    }
    function getBlob(_x3) {
      return _getBlob.apply(this, arguments);
    }
    function _getBlob() {
      _getBlob = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(id) {
        var db, blob;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              _context2.n = 1;
              return openDb();
            case 1:
              db = _context2.v;
              _context2.n = 2;
              return new Promise(function (resolve, reject) {
                var tx = db.transaction(STORE, "readonly");
                var request = tx.objectStore(STORE).get(id);
                request.onsuccess = function () {
                  return resolve(request.result || null);
                };
                request.onerror = function () {
                  return reject(request.error);
                };
              });
            case 2:
              blob = _context2.v;
              db.close();
              return _context2.a(2, blob);
          }
        }, _callee2);
      }));
      return _getBlob.apply(this, arguments);
    }
    function deleteBlob(_x4) {
      return _deleteBlob.apply(this, arguments);
    }
    function _deleteBlob() {
      _deleteBlob = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(id) {
        var db;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.n) {
            case 0:
              if (!(typeof indexedDB === "undefined")) {
                _context3.n = 1;
                break;
              }
              return _context3.a(2);
            case 1:
              _context3.n = 2;
              return openDb();
            case 2:
              db = _context3.v;
              _context3.n = 3;
              return new Promise(function (resolve, reject) {
                var tx = db.transaction(STORE, "readwrite");
                tx.objectStore(STORE).delete(id);
                tx.oncomplete = resolve;
                tx.onerror = function () {
                  return reject(tx.error);
                };
              });
            case 3:
              db.close();
            case 4:
              return _context3.a(2);
          }
        }, _callee3);
      }));
      return _deleteBlob.apply(this, arguments);
    }
    function deleteBlobDatabase() {
      if (typeof indexedDB === "undefined") return;
      indexedDB.deleteDatabase(DB);
    }
    __m.putBlob = putBlob;
    __m.getBlob = getBlob;
    __m.deleteBlob = deleteBlob;
    __m.deleteBlobDatabase = deleteBlobDatabase;
  })();

  /* calc.js */
  (function () {
    function evaluateExpression(input) {
      var source = String(input || "").replace(/\s+/g, "");
      if (!source) throw new Error("пустая строка");
      var index = 0;
      function parseExpr() {
        var value = parseTerm();
        while (index < source.length && (source[index] === "+" || source[index] === "-")) {
          var op = source[index];
          index += 1;
          var right = parseTerm();
          value = op === "+" ? value + right : value - right;
        }
        return value;
      }
      function parseTerm() {
        var value = parseUnary();
        while (index < source.length && (source[index] === "*" || source[index] === "/" || source[index] === "%")) {
          var op = source[index];
          index += 1;
          var right = parseUnary();
          if ((op === "/" || op === "%") && right === 0) throw new Error("деление на ноль");
          if (op === "*") value *= right;else if (op === "/") value /= right;else value %= right;
        }
        return value;
      }
      function parseUnary() {
        if (source[index] === "-") {
          index += 1;
          return -parseUnary();
        }
        if (source[index] === "+") {
          index += 1;
          return parseUnary();
        }
        return parsePrimary();
      }
      function parsePrimary() {
        if (source[index] === "(") {
          index += 1;
          var _value = parseExpr();
          if (source[index] !== ")") throw new Error("не закрыта скобка");
          index += 1;
          return _value;
        }
        var start = index;
        if (source[index] === ".") index += 1;
        while (index < source.length && /[0-9.]/.test(source[index])) index += 1;
        if (start === index) throw new Error("синтаксическая ошибка");
        var number = Number(source.slice(start, index));
        if (Number.isNaN(number)) throw new Error("это не число");
        return number;
      }
      var value = parseExpr();
      if (index !== source.length) throw new Error("синтаксическая ошибка");
      return value;
    }
    function formatNumber(value) {
      if (!Number.isFinite(value)) return "ошибка";
      var rounded = Number(value.toPrecision(12));
      if (Object.is(rounded, -0)) return "0";
      return String(rounded);
    }
    __m.evaluateExpression = evaluateExpression;
    __m.formatNumber = formatNumber;
  })();

  /* fs.js */
  (function () {
    var STORAGE_KEY = "grove.fs.v1";
    var BAD_NAMES = new Set(["__proto__", "prototype", "constructor"]);
    function memoryStorage() {
      var data = new Map();
      return {
        getItem: function getItem(key) {
          return data.has(key) ? data.get(key) : null;
        },
        setItem: function setItem(key, value) {
          data.set(key, String(value));
        },
        removeItem: function removeItem(key) {
          data.delete(key);
        }
      };
    }
    function formatBytes(bytes) {
      var n = Number(bytes) || 0;
      if (n < 1024) return "".concat(n, " \u0411");
      var units = ["КБ", "МБ", "ГБ"];
      var value = n / 1024;
      var i = 0;
      while (value >= 1024 && i < units.length - 1) {
        value /= 1024;
        i += 1;
      }
      return "".concat(value.toFixed(value >= 10 ? 0 : 1), " ").concat(units[i]);
    }
    function validName(name) {
      return typeof name === "string" && name.length > 0 && name.length <= 180 && !BAD_NAMES.has(name) && !name.includes("/") && !name.includes("\\") && !name.includes("\0") && name !== "." && name !== "..";
    }
    function normalize(path) {
      var raw = String(path || "/");
      var parts = [];
      var _iterator = _createForOfIteratorHelper(raw.split("/")),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var part = _step.value;
          if (!part || part === ".") continue;
          if (part === "..") parts.pop();else if (validName(part)) parts.push(part);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return "/".concat(parts.join("/"));
    }
    function dirname(path) {
      var n = normalize(path);
      if (n === "/") return "/";
      return n.slice(0, n.lastIndexOf("/")) || "/";
    }
    function basename(path) {
      var n = normalize(path);
      if (n === "/") return "/";
      return n.slice(n.lastIndexOf("/") + 1);
    }
    function join(dir, name) {
      var base = normalize(dir);
      if (!validName(name)) return base;
      return base === "/" ? "/".concat(name) : "".concat(base, "/").concat(name);
    }
    function resolve(cwd, input) {
      if (input == null || input === "" || input === "~") return "/home/user";
      var value = String(input);
      if (value === "~" || value.startsWith("~/")) value = "/home/user".concat(value.slice(1));
      if (value.startsWith("/")) return normalize(value);
      var base = normalize(cwd || "/");
      return normalize(base === "/" ? "/".concat(value) : "".concat(base, "/").concat(value));
    }
    function emptyDir() {
      return {
        type: "dir",
        mode: 493,
        mtime: Date.now(),
        children: Object.create(null)
      };
    }
    function textFile(content) {
      return {
        type: "file",
        mode: 420,
        mtime: Date.now(),
        encoding: "utf8",
        content: String(content)
      };
    }
    function seedTree() {
      var now = Date.now();
      var welcome = ["Добро пожаловать в Grove OS", "", "Система, файлы, терминал и параметры уже установлены.", "Браузер и другие программы ставятся из папки «Установщики»: откройте файл .gapp.", "", "С чего начать", "• Установщики — Браузер.gapp, Википедия.gapp, Карты.gapp, Холст.gapp", "• Параметры — фон, панель задач, приложения по умолчанию, учётная запись", "• Центр программ — установить файл .gapp или любой сайт https", "• Терминал — команда help", "• Файлы — импорт папки копирует выбранный каталог устройства", "", "Импорт не читает память телефона сам. Система показывает окно выбора,", "и в домашнюю папку попадает только то, что вы отметили.", "За один раз копируется до 64 МБ на файл и до 400 МБ всего.", ""].join("\n");
      var svg = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"640\" height=\"360\" viewBox=\"0 0 640 360\">\n  <defs>\n    <linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#1a2740\"/>\n      <stop offset=\"0.55\" stop-color=\"#c4846a\"/>\n      <stop offset=\"1\" stop-color=\"#1d3a2e\"/>\n    </linearGradient>\n  </defs>\n  <rect width=\"640\" height=\"360\" fill=\"url(#g)\"/>\n  <circle cx=\"470\" cy=\"110\" r=\"34\" fill=\"#f0d7a2\"/>\n  <path d=\"M80 250 C180 180 240 210 320 160 C400 110 470 190 560 150 L560 300 L80 300 Z\" fill=\"#16382c\"/>\n  <text x=\"48\" y=\"78\" fill=\"#f4f7f2\" font-family=\"sans-serif\" font-size=\"42\">Grove OS</text>\n</svg>";
      var root = emptyDir();
      root.mtime = now;
      var home = emptyDir();
      var user = emptyDir();
      user.children.Desktop = emptyDir();
      user.children.Documents = emptyDir();
      user.children.Documents.children["Добро пожаловать.txt"] = textFile(welcome);
      user.children.Downloads = emptyDir();
      user.children.Pictures = emptyDir();
      user.children.Pictures.children["grove.svg"] = textFile(svg);
      user.children.Music = emptyDir();
      user.children.Imported = emptyDir();
      user.children[".bashrc"] = textFile("# Grove OS\n# Список команд: help\n");
      home.children.user = user;
      root.children.home = home;
      var etc = emptyDir();
      etc.children["os-release"] = textFile('NAME="Grove OS"\nVERSION="1.0.0"\nID=grove\nPRETTY_NAME="Grove OS 1.0"\n');
      etc.children.hostname = textFile("grove\n");
      root.children.etc = etc;
      root.children.tmp = emptyDir();
      root.children.usr = emptyDir();
      return root;
    }
    function revive(node) {
      if (!node || _typeof(node) !== "object") return emptyDir();
      if (node.type === "file") {
        return {
          type: "file",
          mode: node.mode || 420,
          mtime: node.mtime || Date.now(),
          encoding: node.encoding || "utf8",
          content: typeof node.content === "string" ? node.content : "",
          fileName: typeof node.fileName === "string" ? node.fileName : "",
          mime: typeof node.mime === "string" ? node.mime : "",
          size: Number(node.size) || 0,
          id: typeof node.id === "string" ? node.id : ""
        };
      }
      var children = Object.create(null);
      var src = node.children && _typeof(node.children) === "object" ? node.children : {};
      for (var _i = 0, _Object$keys = Object.keys(src); _i < _Object$keys.length; _i++) {
        var key = _Object$keys[_i];
        if (!validName(key)) continue;
        children[key] = revive(src[key]);
      }
      return {
        type: "dir",
        mode: node.mode || 493,
        mtime: node.mtime || Date.now(),
        children: children
      };
    }
    function utf8Size(text) {
      if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(text).length;
      return unescape(encodeURIComponent(text)).length;
    }
    var FileSystem = /*#__PURE__*/function () {
      function FileSystem(storage) {
        _classCallCheck(this, FileSystem);
        this.storage = storage || memoryStorage();
        this.listeners = new Set();
        this.onRelease = null;
        var raw = this.storage.getItem(STORAGE_KEY);
        if (raw) {
          try {
            var parsed = JSON.parse(raw);
            if (parsed && parsed.tree) {
              this.tree = revive(parsed.tree);
              return;
            }
          } catch (_err) {
            /* seed a fresh tree */
          }
        }
        this.tree = seedTree();
        this.persist(false);
      }
      return _createClass(FileSystem, [{
        key: "subscribe",
        value: function subscribe(fn) {
          var _this = this;
          this.listeners.add(fn);
          return function () {
            return _this.listeners.delete(fn);
          };
        }
      }, {
        key: "emit",
        value: function emit() {
          var _iterator2 = _createForOfIteratorHelper(this.listeners),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var fn = _step2.value;
              fn();
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
        }
      }, {
        key: "persist",
        value: function persist() {
          var notify = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : true;
          if (this._batch) return true;
          try {
            this.storage.setItem(STORAGE_KEY, JSON.stringify({
              v: 1,
              tree: this.tree
            }));
            if (notify) this.emit();
            return true;
          } catch (_err) {
            return false;
          }
        }
      }, {
        key: "batch",
        value: function batch(fn) {
          var outer = !this._batch;
          this._batch = true;
          try {
            fn();
          } finally {
            if (outer) this._batch = false;
          }
          if (outer && !this.persist(true)) {
            throw new Error("не хватает места в хранилище сессии");
          }
        }
      }, {
        key: "reset",
        value: function reset() {
          this.tree = seedTree();
          return this.persist(true);
        }
      }, {
        key: "_lookup",
        value: function _lookup(path) {
          var normal = normalize(path);
          if (normal === "/") return {
            node: this.tree,
            parent: null,
            name: "",
            path: "/"
          };
          var parts = normal.slice(1).split("/");
          var parent = null;
          var node = this.tree;
          var _iterator3 = _createForOfIteratorHelper(parts),
            _step3;
          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              var part = _step3.value;
              if (!node || node.type !== "dir" || !node.children[part]) return null;
              parent = node;
              node = node.children[part];
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
          return {
            node: node,
            parent: parent,
            name: parts[parts.length - 1],
            path: normal
          };
        }
      }, {
        key: "exists",
        value: function exists(path) {
          return !!this._lookup(path);
        }
      }, {
        key: "stat",
        value: function stat(path) {
          var found = this._lookup(path);
          if (!found) return null;
          var node = found.node;
          return {
            path: found.path,
            name: found.name || "/",
            type: node.type,
            mode: node.mode,
            mtime: node.mtime,
            size: node.type === "dir" ? 4096 : this._fileSize(node),
            encoding: node.encoding || "",
            mime: node.mime || (node.encoding === "utf8" ? "text/plain" : ""),
            fileName: node.fileName || "",
            id: node.id || ""
          };
        }
      }, {
        key: "_fileSize",
        value: function _fileSize(node) {
          if (node.encoding === "utf8") return utf8Size(node.content || "");
          return Number(node.size) || 0;
        }
      }, {
        key: "list",
        value: function list(path) {
          var _this2 = this;
          var found = this._lookup(path);
          if (!found) return {
            ok: false,
            error: "нет такого файла или каталога"
          };
          if (found.node.type !== "dir") return {
            ok: false,
            error: "это не каталог"
          };
          var entries = Object.keys(found.node.children).sort(function (a, b) {
            return a.localeCompare(b, "ru");
          }).map(function (name) {
            var child = found.node.children[name];
            return {
              name: name,
              type: child.type,
              size: child.type === "dir" ? 4096 : _this2._fileSize(child),
              mtime: child.mtime,
              mode: child.mode,
              encoding: child.encoding || "",
              mime: child.mime || ""
            };
          });
          return {
            ok: true,
            entries: entries
          };
        }
      }, {
        key: "readText",
        value: function readText(path) {
          var found = this._lookup(path);
          if (!found) return {
            ok: false,
            error: "нет такого файла или каталога"
          };
          if (found.node.type !== "file") return {
            ok: false,
            error: "это каталог"
          };
          if (found.node.encoding !== "utf8") {
            return {
              ok: false,
              error: "двоичный файл",
              binary: true
            };
          }
          return {
            ok: true,
            text: found.node.content || ""
          };
        }
      }, {
        key: "writeText",
        value: function writeText(path, content) {
          var text = String(content);
          if (text.length > 1000000) return {
            ok: false,
            error: "файл слишком большой для текстового хранилища"
          };
          var normal = normalize(path);
          if (normal === "/") return {
            ok: false,
            error: "нельзя записать в корень как файл"
          };
          var parent = this._lookup(dirname(normal));
          if (!parent || parent.node.type !== "dir") return {
            ok: false,
            error: "нет родительского каталога"
          };
          var name = basename(normal);
          if (!validName(name)) return {
            ok: false,
            error: "недопустимое имя"
          };
          var existing = parent.node.children[name];
          if (existing && existing.type === "dir") return {
            ok: false,
            error: "это каталог"
          };
          parent.node.children[name] = textFile(text);
          parent.node.mtime = Date.now();
          if (!this.persist()) return {
            ok: false,
            error: "не хватает места в хранилище сессии"
          };
          return {
            ok: true,
            path: normal
          };
        }
      }, {
        key: "putSpecial",
        value: function putSpecial(path, fields) {
          var normal = normalize(path);
          var parent = this._lookup(dirname(normal));
          if (!parent || parent.node.type !== "dir") return {
            ok: false,
            error: "нет родительского каталога"
          };
          var name = basename(normal);
          if (!validName(name)) return {
            ok: false,
            error: "недопустимое имя"
          };
          parent.node.children[name] = {
            type: "file",
            mode: 420,
            mtime: Date.now(),
            encoding: fields.encoding,
            content: "",
            fileName: fields.fileName || "",
            mime: fields.mime || "application/octet-stream",
            size: Number(fields.size) || 0,
            id: fields.id || ""
          };
          parent.node.mtime = Date.now();
          if (!this.persist()) return {
            ok: false,
            error: "не хватает места в хранилище сессии"
          };
          return {
            ok: true,
            path: normal
          };
        }
      }, {
        key: "uniquePath",
        value: function uniquePath(path) {
          var normal = normalize(path);
          if (!this.exists(normal)) return normal;
          var dir = dirname(normal);
          var base = basename(normal);
          var dot = base.lastIndexOf(".");
          var stem = dot > 0 ? base.slice(0, dot) : base;
          var ext = dot > 0 ? base.slice(dot) : "";
          for (var n = 2; n < 1000; n += 1) {
            var candidate = join(dir, "".concat(stem, " (").concat(n, ")").concat(ext));
            if (!this.exists(candidate)) return candidate;
          }
          return join(dir, "".concat(stem, "-").concat(Date.now()).concat(ext));
        }
      }, {
        key: "mkdir",
        value: function mkdir(path) {
          var parents = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
          var normal = normalize(path);
          if (normal === "/") return parents ? {
            ok: true,
            path: "/"
          } : {
            ok: false,
            error: "каталог уже существует"
          };
          if (this.exists(normal)) {
            var st = this.stat(normal);
            if (parents && st && st.type === "dir") return {
              ok: true,
              path: normal
            };
            return {
              ok: false,
              error: "уже существует"
            };
          }
          var parts = normal.slice(1).split("/");
          var node = this.tree;
          var built = "";
          for (var i = 0; i < parts.length; i += 1) {
            var name = parts[i];
            built += "/".concat(name);
            var child = node.children[name];
            var last = i === parts.length - 1;
            if (!child) {
              if (!last && !parents) return {
                ok: false,
                error: "нет родительского каталога"
              };
              node.children[name] = emptyDir();
              node.mtime = Date.now();
              node = node.children[name];
            } else if (child.type !== "dir") {
              return {
                ok: false,
                error: "часть пути — файл"
              };
            } else {
              node = child;
            }
          }
          if (!this.persist()) return {
            ok: false,
            error: "не хватает места в хранилище сессии"
          };
          return {
            ok: true,
            path: normal
          };
        }
      }, {
        key: "mkdirp",
        value: function mkdirp(path) {
          return this.mkdir(path, true);
        }
      }, {
        key: "touch",
        value: function touch(path) {
          var normal = normalize(path);
          var found = this._lookup(normal);
          if (found) {
            if (found.node.type !== "file") return {
              ok: false,
              error: "это каталог"
            };
            found.node.mtime = Date.now();
            if (!this.persist()) return {
              ok: false,
              error: "не хватает места в хранилище сессии"
            };
            return {
              ok: true,
              path: normal
            };
          }
          return this.writeText(normal, "");
        }
      }, {
        key: "_collect",
        value: function _collect(node, bucket) {
          if (node.type === "file") bucket.push(node);else {
            for (var _i2 = 0, _Object$keys2 = Object.keys(node.children); _i2 < _Object$keys2.length; _i2++) {
              var name = _Object$keys2[_i2];
              this._collect(node.children[name], bucket);
            }
          }
        }
      }, {
        key: "_countId",
        value: function _countId(id, encoding) {
          var count = 0;
          var _visit = function visit(node) {
            if (node.type === "file" && node.encoding === encoding && (node.fileName === id || node.id === id)) count += 1;
            if (node.type === "dir") for (var _i3 = 0, _Object$keys3 = Object.keys(node.children); _i3 < _Object$keys3.length; _i3++) {
              var name = _Object$keys3[_i3];
              _visit(node.children[name]);
            }
          };
          _visit(this.tree);
          return count;
        }
      }, {
        key: "rm",
        value: function rm(path) {
          var _ref = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
            _ref$recursive = _ref.recursive,
            recursive = _ref$recursive === void 0 ? false : _ref$recursive,
            _ref$force = _ref.force,
            force = _ref$force === void 0 ? false : _ref$force;
          var normal = normalize(path);
          if (normal === "/") return {
            ok: false,
            error: "нельзя удалить корень"
          };
          var found = this._lookup(normal);
          if (!found) return force ? {
            ok: true
          } : {
            ok: false,
            error: "нет такого файла или каталога"
          };
          if (found.node.type === "dir" && !recursive && Object.keys(found.node.children).length) {
            return {
              ok: false,
              error: "каталог не пуст"
            };
          }
          var removed = [];
          this._collect(found.node, removed);
          delete found.parent.children[found.name];
          found.parent.mtime = Date.now();
          if (!this.persist()) return {
            ok: false,
            error: "не хватает места в хранилище сессии"
          };
          if (this.onRelease) {
            var _iterator4 = _createForOfIteratorHelper(removed),
              _step4;
            try {
              for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
                var node = _step4.value;
                if (node.encoding === "native" && node.fileName && this._countId(node.fileName, "native") === 0) this.onRelease(node);
                if (node.encoding === "blob" && node.id && this._countId(node.id, "blob") === 0) this.onRelease(node);
              }
            } catch (err) {
              _iterator4.e(err);
            } finally {
              _iterator4.f();
            }
          }
          return {
            ok: true
          };
        }
      }, {
        key: "_clone",
        value: function _clone(node) {
          if (node.type === "dir") {
            var children = Object.create(null);
            for (var _i4 = 0, _Object$keys4 = Object.keys(node.children); _i4 < _Object$keys4.length; _i4++) {
              var name = _Object$keys4[_i4];
              children[name] = this._clone(node.children[name]);
            }
            return {
              type: "dir",
              mode: node.mode,
              mtime: Date.now(),
              children: children
            };
          }
          return _objectSpread(_objectSpread({}, node), {}, {
            mtime: Date.now()
          });
        }
      }, {
        key: "_inside",
        value: function _inside(parent, child) {
          var p = normalize(parent);
          var c = normalize(child);
          return c === p || c.startsWith("".concat(p, "/"));
        }
      }, {
        key: "cp",
        value: function cp(src, dest) {
          var _ref2 = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {},
            _ref2$recursive = _ref2.recursive,
            recursive = _ref2$recursive === void 0 ? false : _ref2$recursive;
          var from = normalize(src);
          var source = this._lookup(from);
          if (!source) return {
            ok: false,
            error: "\u043D\u0435\u0442 \u0444\u0430\u0439\u043B\u0430: ".concat(src)
          };
          if (source.node.type === "dir" && !recursive) return {
            ok: false,
            error: "для каталога нужен ключ -r"
          };
          var target = normalize(dest);
          var destFound = this._lookup(target);
          if (destFound && destFound.node.type === "dir") target = join(target, source.name || basename(from));
          if (source.node.type === "dir" && this._inside(from, target)) return {
            ok: false,
            error: "нельзя скопировать каталог внутрь самого себя"
          };
          var parent = this._lookup(dirname(target));
          if (!parent || parent.node.type !== "dir") return {
            ok: false,
            error: "нет каталога назначения"
          };
          var name = basename(target);
          if (!validName(name)) return {
            ok: false,
            error: "недопустимое имя"
          };
          var existing = parent.node.children[name];
          if (existing && existing.type === "dir") return {
            ok: false,
            error: "назначение — каталог"
          };
          parent.node.children[name] = this._clone(source.node);
          parent.node.mtime = Date.now();
          if (!this.persist()) return {
            ok: false,
            error: "не хватает места в хранилище сессии"
          };
          return {
            ok: true,
            path: target
          };
        }
      }, {
        key: "mv",
        value: function mv(src, dest) {
          var from = normalize(src);
          var source = this._lookup(from);
          if (!source || !source.parent) return {
            ok: false,
            error: "\u043D\u0435\u0442 \u0444\u0430\u0439\u043B\u0430: ".concat(src)
          };
          var target = normalize(dest);
          var destFound = this._lookup(target);
          if (destFound && destFound.node.type === "dir") target = join(target, source.name);
          if (from === target) return {
            ok: true,
            path: target
          };
          if (source.node.type === "dir" && this._inside(from, target)) return {
            ok: false,
            error: "нельзя переместить каталог внутрь самого себя"
          };
          var parent = this._lookup(dirname(target));
          if (!parent || parent.node.type !== "dir") return {
            ok: false,
            error: "нет каталога назначения"
          };
          var name = basename(target);
          if (!validName(name)) return {
            ok: false,
            error: "недопустимое имя"
          };
          var existing = parent.node.children[name];
          if (existing && existing.type === "dir") return {
            ok: false,
            error: "назначение — каталог"
          };
          delete source.parent.children[source.name];
          source.parent.mtime = Date.now();
          parent.node.children[name] = source.node;
          source.node.mtime = Date.now();
          parent.node.mtime = Date.now();
          if (!this.persist()) return {
            ok: false,
            error: "не хватает места в хранилище сессии"
          };
          return {
            ok: true,
            path: target
          };
        }
      }, {
        key: "walk",
        value: function walk(path, fn) {
          var found = this._lookup(path);
          if (!found) return;
          fn(found.path, found.node);
          if (found.node.type === "dir") {
            var _iterator5 = _createForOfIteratorHelper(Object.keys(found.node.children).sort(function (a, b) {
                return a.localeCompare(b, "ru");
              })),
              _step5;
            try {
              for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
                var name = _step5.value;
                this.walk(join(found.path, name), fn);
              }
            } catch (err) {
              _iterator5.e(err);
            } finally {
              _iterator5.f();
            }
          }
        }
      }, {
        key: "usage",
        value: function usage() {
          var _this3 = this;
          var path = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "/";
          var files = 0;
          var dirs = 0;
          var bytes = 0;
          this.walk(path, function (_p, node) {
            if (node.type === "dir") dirs += 1;else {
              files += 1;
              bytes += _this3._fileSize(node);
            }
          });
          return {
            files: files,
            dirs: dirs,
            bytes: bytes
          };
        }
      }]);
    }();
    __m.memoryStorage = memoryStorage;
    __m.formatBytes = formatBytes;
    __m.validName = validName;
    __m.normalize = normalize;
    __m.dirname = dirname;
    __m.basename = basename;
    __m.join = join;
    __m.resolve = resolve;
    __m.FileSystem = FileSystem;
  })();

  /* icons.js */
  (function () {
    var PATHS = {
      files: '<path d="M3 7.5h6l2 2H21v9.5H3z"/>',
      terminal: '<path d="M4 6h16v12H4z"/><path d="M7 10l3 2-3 2M12 14h5"/>',
      editor: '<path d="M6 4h8l4 4v12H6z"/><path d="M14 4v4h4M8 12h8M8 16h6"/>',
      settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3V20.5M4.9 6.4l1.6 1.6M17.5 16l1.6 1.6M3.5 12h2.2M18.3 12H20.5M4.9 17.6l1.6-1.6M17.5 8l1.6-1.6"/>',
      software: '<path d="M12 3l2.2 4.6L19 8.2l-3.5 3.4.8 4.9L12 14.8 7.7 16.5l.8-4.9L5 8.2l4.8-.6z"/>',
      browser: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.4 2.6 3.6 5.2 3.6 8s-1.2 5.4-3.6 8c-2.4-2.6-3.6-5.2-3.6-8s1.2-5.4 3.6-8z"/>',
      calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
      notes: '<path d="M7 3h8l3 3v15H7z"/><path d="M15 3v3h3M9 11h6M9 15h6"/>',
      images: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 15l4-3 3 2 3-4 6 5"/>',
      music: '<path d="M9 18a3 3 0 1 1-2-2.8V6l10-2v10"/><circle cx="17" cy="14" r="2"/>',
      calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',
      monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 13l3-3 2 2 4-5"/>',
      grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
      power: '<path d="M12 3v8"/><path d="M7 6.5a7 7 0 1 0 10 0"/>',
      search: '<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>'
    };
    function icon(name) {
      var body = PATHS[name] || PATHS.grid;
      return "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\">".concat(body, "</svg>");
    }
    var ART = {
      files: "icons/files.png",
      terminal: "icons/terminal.png",
      editor: "icons/editor.png",
      settings: "icons/settings.png",
      software: "icons/software.png",
      browser: "icons/browser.png",
      calc: "icons/calc.png",
      notes: "icons/notes.png",
      images: "icons/images.png",
      music: "icons/music.png",
      calendar: "icons/calendar.png",
      monitor: "icons/monitor.png",
      developer: "icons/settings.png"
    };
    function mountIcon(el, name, pkg) {
      var src = ART[name];
      el.replaceChildren();
      el.classList.remove("letter-icon");
      el.style.removeProperty("--tile");
      if (pkg && pkg.icon) {
        el.classList.add("has-art");
        var _img = document.createElement("img");
        _img.alt = "";
        _img.draggable = false;
        _img.src = pkg.icon;
        _img.addEventListener("error", function () {
          el.classList.remove("has-art");
          el.innerHTML = icon("grid");
        });
        el.append(_img);
        return;
      }
      if (pkg && (pkg.kind === "web" || pkg.kind === "page")) {
        el.classList.remove("has-art");
        el.classList.add("letter-icon");
        el.style.setProperty("--tile", pkg.color || "#3d6b58");
        var letter = document.createElement("span");
        letter.textContent = _toConsumableArray(String(pkg.title || name || "?"))[0] || "?";
        el.append(letter);
        return;
      }
      if (!src) {
        el.classList.remove("has-art");
        el.innerHTML = icon(name);
        return;
      }
      el.classList.add("has-art");
      var img = document.createElement("img");
      img.alt = "";
      img.draggable = false;
      img.src = src;
      img.addEventListener("error", function () {
        el.classList.remove("has-art");
        el.innerHTML = icon(name);
      });
      el.append(img);
    }
    __m.icon = icon;
    __m.mountIcon = mountIcon;
  })();

  /* packages.js */
  (function () {
    var STORAGE_KEY = "grove.packages.v1";
    var VERSION = "2.1.0";
    var CATALOG = [{
      id: "files",
      names: ["files", "nautilus", "grove-files"],
      title: "Файлы",
      summary: "Домашняя папка, переименование и импорт с устройства.",
      preinstalled: true,
      system: true
    }, {
      id: "terminal",
      names: ["terminal", "gnome-terminal", "grove-terminal"],
      title: "Терминал",
      summary: "Командная строка: файлы, конвейеры и apt.",
      preinstalled: true,
      system: true
    }, {
      id: "editor",
      names: ["editor", "gedit", "gnome-text-editor"],
      title: "Редактор",
      summary: "Текстовый редактор.",
      preinstalled: true,
      system: true
    }, {
      id: "settings",
      names: ["settings", "gnome-control-center"],
      title: "Настройки",
      summary: "Тема, обои, имя, PIN, импорт и сброс.",
      preinstalled: true,
      system: true
    }, {
      id: "software",
      names: ["software", "gnome-software"],
      title: "Центр программ",
      summary: "Установка приложений Grove OS.",
      preinstalled: true,
      system: true
    }, {
      id: "browser",
      names: ["browser", "firefox", "chromium", "grove-web"],
      title: "Браузер",
      summary: "Настоящие сайты: в приложении это движок Android, в браузере компьютера — новая вкладка.",
      preinstalled: true,
      system: true
    }, {
      id: "calc",
      names: ["calc", "gnome-calculator"],
      title: "Калькулятор",
      summary: "Арифметика с скобками, процентами и клавиатурой.",
      preinstalled: false,
      system: false
    }, {
      id: "notes",
      names: ["notes", "grove-notes"],
      title: "Заметки",
      summary: "Короткие записки в папке «Документы».",
      preinstalled: true,
      system: true
    }, {
      id: "images",
      names: ["images", "eog", "loupe"],
      title: "Изображения",
      summary: "Просмотр картинок, в том числе импортированных с устройства.",
      preinstalled: true,
      system: true
    }, {
      id: "music",
      names: ["music", "rhythmbox"],
      title: "Музыка",
      summary: "Воспроизведение импортированных аудиофайлов.",
      preinstalled: false,
      system: false
    }, {
      id: "calendar",
      names: ["calendar", "gnome-calendar"],
      title: "Календарь",
      summary: "Месяц и события, которые хранятся в домашней папке.",
      preinstalled: true,
      system: true
    }, {
      id: "developer",
      names: ["developer", "dev-options", "grove-dev"],
      title: "Developer Options",
      summary: "Сборка и подпись пакетов .grv.",
      preinstalled: true,
      system: true
    }, {
      id: "monitor",
      names: ["monitor", "gnome-system-monitor", "htop"],
      title: "Монитор",
      summary: "Открытые окна, время работы и декоративная нагрузка.",
      preinstalled: false,
      system: false
    }];
    function findPackage(name) {
      var query = String(name || "").trim().toLowerCase();
      return CATALOG.find(function (pkg) {
        return pkg.id === query || pkg.names.includes(query);
      }) || null;
    }
    function cleanApp(raw) {
      if (!raw || _typeof(raw) !== "object") return null;
      if (raw.kind !== "web" && raw.kind !== "page") return null;
      if (typeof raw.id !== "string" || !/^[a-z][a-z0-9-]{0,40}$/.test(raw.id) || findPackage(raw.id)) return null;
      var url = "";
      if (raw.kind === "web") {
        try {
          var href = String(raw.url || "");
          if (href.indexOf("https://") !== 0 && href.indexOf("http://") !== 0) return null;
          url = href;
        } catch (_err) {
          return null;
        }
      }
      var names = Array.isArray(raw.names) ? raw.names.filter(function (name) {
        return typeof name === "string" && /^[a-z0-9-]{1,40}$/.test(name);
      }).slice(0, 8) : [];
      if (!names.includes(raw.id)) names.unshift(raw.id);
      return {
        id: raw.id,
        names: names,
        title: String(raw.title || raw.id).slice(0, 60),
        summary: String(raw.summary || "").slice(0, 240),
        kind: raw.kind,
        url: url,
        entry: raw.kind === "page" ? String(raw.entry || "index.html").slice(0, 80) : "",
        version: String(raw.version || "1.0.0").slice(0, 20),
        publisher: String(raw.publisher || "").slice(0, 40),
        color: /^#[0-9a-fA-F]{6}$/.test(raw.color || "") ? raw.color : "#3d6b58",
        system: false,
        preinstalled: false
      };
    }
    var PackageManager = /*#__PURE__*/function () {
      function PackageManager(storage) {
        var _this4 = this;
        _classCallCheck(this, PackageManager);
        this.storage = storage;
        this.listeners = new Set();
        this.apps = new Map();
        this.androidApps = new Map();
        this.installed = new Set(CATALOG.filter(function (pkg) {
          return pkg.preinstalled;
        }).map(function (pkg) {
          return pkg.id;
        }));
        var raw = storage.getItem(STORAGE_KEY);
        if (raw) {
          try {
            var parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.apps)) {
              var _iterator6 = _createForOfIteratorHelper(parsed.apps),
                _step6;
              try {
                for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
                  var item = _step6.value;
                  var app = cleanApp(item);
                  if (app) this.apps.set(app.id, app);
                }
              } catch (err) {
                _iterator6.e(err);
              } finally {
                _iterator6.f();
              }
            }
            if (parsed && Array.isArray(parsed.installed)) {
              this.installed = new Set(CATALOG.filter(function (pkg) {
                return pkg.system;
              }).map(function (pkg) {
                return pkg.id;
              }));
              var _iterator7 = _createForOfIteratorHelper(parsed.installed),
                _step7;
              try {
                var _loop = function _loop() {
                  var id = _step7.value;
                  if (CATALOG.some(function (pkg) {
                    return pkg.id === id;
                  }) || _this4.apps.has(id)) _this4.installed.add(id);
                };
                for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
                  _loop();
                }
              } catch (err) {
                _iterator7.e(err);
              } finally {
                _iterator7.f();
              }
            }
          } catch (_err) {
            /* keep defaults */
          }
        } else {
          this.persist(false);
        }
      }
      return _createClass(PackageManager, [{
        key: "subscribe",
        value: function subscribe(fn) {
          var _this5 = this;
          this.listeners.add(fn);
          return function () {
            return _this5.listeners.delete(fn);
          };
        }
      }, {
        key: "persist",
        value: function persist() {
          var notify = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : true;
          this.storage.setItem(STORAGE_KEY, JSON.stringify({
            v: 2,
            installed: _toConsumableArray(this.installed),
            apps: _toConsumableArray(this.apps.values())
          }));
          if (notify) {
            var _iterator8 = _createForOfIteratorHelper(this.listeners),
              _step8;
            try {
              for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
                var fn = _step8.value;
                fn();
              }
            } catch (err) {
              _iterator8.e(err);
            } finally {
              _iterator8.f();
            }
          }
        }
      }, {
        key: "get",
        value: function get(id) {
          return CATALOG.find(function (pkg) {
            return pkg.id === id;
          }) || this.apps.get(id) || this.androidApps.get(id) || null;
        }
      }, {
        key: "find",
        value: function find(name) {
          return findPackage(name) || this._findApp(name);
        }
      }, {
        key: "_findApp",
        value: function _findApp(name) {
          var query = String(name || "").trim().toLowerCase();
          var _iterator9 = _createForOfIteratorHelper(this.apps.values()),
            _step9;
          try {
            for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
              var app = _step9.value;
              if (app.id === query || app.names.includes(query)) return app;
            }
          } catch (err) {
            _iterator9.e(err);
          } finally {
            _iterator9.f();
          }
          return null;
        }
      }, {
        key: "isInstalled",
        value: function isInstalled(id) {
          if (this.androidApps.has(id)) return true;
          var pkg = this.find(id);
          return this.installed.has(pkg ? pkg.id : id);
        }
      }, {
        key: "setAndroidApps",
        value: function setAndroidApps(list) {
          this.androidApps = new Map();
          var rows = Array.isArray(list) ? list : [];
          var _iterator0 = _createForOfIteratorHelper(rows),
            _step0;
          try {
            for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
              var item = _step0.value;
              if (!item || !item.id) continue;
              this.androidApps.set(item.id, {
                id: item.id,
                names: [item.id, item.package || item.id],
                title: item.title || item.package || item.id,
                summary: "Приложение Android, бета-запуск из Grove OS.",
                package: item.package || "",
                icon: item.icon || "",
                kind: "android",
                system: false,
                preinstalled: true
              });
            }
          } catch (err) {
            _iterator0.e(err);
          } finally {
            _iterator0.f();
          }
        }
      }, {
        key: "known",
        value: function known() {
          return [].concat(_toConsumableArray(CATALOG), _toConsumableArray(this.apps.values()));
        }
      }, {
        key: "listInstalled",
        value: function listInstalled() {
          var _this6 = this;
          var rows = CATALOG.filter(function (pkg) {
            return _this6.installed.has(pkg.id);
          });
          var _iterator1 = _createForOfIteratorHelper(this.apps.values()),
            _step1;
          try {
            for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
              var app = _step1.value;
              if (this.installed.has(app.id)) rows.push(app);
            }
          } catch (err) {
            _iterator1.e(err);
          } finally {
            _iterator1.f();
          }
          var _iterator10 = _createForOfIteratorHelper(this.androidApps.values()),
            _step10;
          try {
            for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
              var _app = _step10.value;
              rows.push(_app);
            }
          } catch (err) {
            _iterator10.e(err);
          } finally {
            _iterator10.f();
          }
          return rows;
        }
      }, {
        key: "install",
        value: function install(name) {
          var pkg = this.find(name);
          if (!pkg) return {
            ok: false,
            error: "\u043F\u0430\u043A\u0435\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D: ".concat(name)
          };
          if (this.installed.has(pkg.id)) return {
            ok: true,
            already: true,
            pkg: pkg
          };
          this.installed.add(pkg.id);
          this.persist(true);
          return {
            ok: true,
            already: false,
            pkg: pkg
          };
        }
      }, {
        key: "installApp",
        value: function installApp(manifest) {
          var app = cleanApp(manifest);
          if (!app) return {
            ok: false,
            error: "пакет не подходит для установки"
          };
          var already = this.installed.has(app.id);
          this.apps.set(app.id, app);
          this.installed.add(app.id);
          this.persist(true);
          return {
            ok: true,
            already: already,
            pkg: app
          };
        }
      }, {
        key: "remove",
        value: function remove(name) {
          var pkg = this.find(name);
          if (!pkg) return {
            ok: false,
            error: "\u043F\u0430\u043A\u0435\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D: ".concat(name)
          };
          if (pkg.system) return {
            ok: false,
            error: "".concat(pkg.title, " \u2014 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u0439 \u043F\u0430\u043A\u0435\u0442, \u0435\u0433\u043E \u043D\u0435\u043B\u044C\u0437\u044F \u0443\u0434\u0430\u043B\u0438\u0442\u044C")
          };
          if (!this.installed.has(pkg.id)) return {
            ok: false,
            error: "пакет не установлен"
          };
          this.installed.delete(pkg.id);
          var appDir = pkg.kind === "page" ? "/usr/apps/".concat(pkg.id) : "";
          if (this.apps.has(pkg.id)) this.apps.delete(pkg.id);
          this.persist(true);
          return {
            ok: true,
            pkg: pkg,
            appDir: appDir
          };
        }
      }]);
    }();
    __m.findPackage = findPackage;
    __m.PackageManager = PackageManager;
    __m.VERSION = VERSION;
    __m.CATALOG = CATALOG;
  })();

  /* installer.js */
  (function () {
    var findPackage = __m.findPackage;
    var MAX_BYTES = 2000000;
    var TEXT = new TextEncoder();
    function toBytes(input) {
      if (input instanceof Uint8Array) return input;
      if (typeof input === "string") return TEXT.encode(input);
      return new Uint8Array(input || []);
    }
    function crc32(bytes) {
      var crc = ~0;
      for (var i = 0; i < bytes.length; i += 1) {
        crc ^= bytes[i];
        for (var bit = 0; bit < 8; bit += 1) crc = crc >>> 1 ^ 0xedb88320 & -(crc & 1);
      }
      return ~crc >>> 0;
    }
    function zipStore(files) {
      var locals = [];
      var centrals = [];
      var offset = 0;
      var _iterator11 = _createForOfIteratorHelper(files),
        _step11;
      try {
        for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
          var file = _step11.value;
          var name = TEXT.encode(file.name);
          var data = typeof file.data === "string" ? TEXT.encode(file.data) : file.data;
          var crc = crc32(data);
          var local = new Uint8Array(30 + name.length + data.length);
          var view = new DataView(local.buffer);
          view.setUint32(0, 0x04034b50, true);
          view.setUint16(4, 20, true);
          view.setUint16(6, 0x0800, true);
          view.setUint16(8, 0, true);
          view.setUint32(14, crc, true);
          view.setUint32(18, data.length, true);
          view.setUint32(22, data.length, true);
          view.setUint16(26, name.length, true);
          local.set(name, 30);
          local.set(data, 30 + name.length);
          locals.push(local);
          var central = new Uint8Array(46 + name.length);
          var centralView = new DataView(central.buffer);
          centralView.setUint32(0, 0x02014b50, true);
          centralView.setUint16(4, 20, true);
          centralView.setUint16(6, 20, true);
          centralView.setUint16(8, 0x0800, true);
          centralView.setUint32(16, crc, true);
          centralView.setUint32(20, data.length, true);
          centralView.setUint32(24, data.length, true);
          centralView.setUint16(28, name.length, true);
          centralView.setUint32(42, offset, true);
          central.set(name, 46);
          centrals.push(central);
          offset += local.length;
        }
      } catch (err) {
        _iterator11.e(err);
      } finally {
        _iterator11.f();
      }
      var centralSize = centrals.reduce(function (sum, part) {
        return sum + part.length;
      }, 0);
      var end = new Uint8Array(22);
      var endView = new DataView(end.buffer);
      endView.setUint32(0, 0x06054b50, true);
      endView.setUint16(8, files.length, true);
      endView.setUint16(10, files.length, true);
      endView.setUint32(12, centralSize, true);
      endView.setUint32(16, offset, true);
      var total = offset + centralSize + end.length;
      var out = new Uint8Array(total);
      var cursor = 0;
      var _iterator12 = _createForOfIteratorHelper(locals.concat(centrals, [end])),
        _step12;
      try {
        for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
          var part = _step12.value;
          out.set(part, cursor);
          cursor += part.length;
        }
      } catch (err) {
        _iterator12.e(err);
      } finally {
        _iterator12.f();
      }
      return out;
    }
    function isZip(bytes) {
      return bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04;
    }
    function decodeStrict(bytes) {
      try {
        return new TextDecoder("utf-8", {
          fatal: true
        }).decode(bytes);
      } catch (_err) {
        return null;
      }
    }
    function inflateRaw(_x5) {
      return _inflateRaw.apply(this, arguments);
    }
    function _inflateRaw() {
      _inflateRaw = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(bytes) {
        var stream, _t, _t2, _t3, _t4;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.p = _context4.n) {
            case 0:
              if (!(typeof DecompressionStream === "undefined")) {
                _context4.n = 1;
                break;
              }
              return _context4.a(2, {
                ok: false,
                error: "Сжатый архив в этой среде не распаковывается. Сохраните .gapp без сжатия или текстом JSON."
              });
            case 1:
              _context4.p = 1;
              stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
              _t = Uint8Array;
              _context4.n = 2;
              return new Response(stream).arrayBuffer();
            case 2:
              _t2 = _context4.v;
              _t3 = new _t(_t2);
              return _context4.a(2, {
                ok: true,
                data: _t3
              });
            case 3:
              _context4.p = 3;
              _t4 = _context4.v;
              return _context4.a(2, {
                ok: false,
                error: "Архив повреждён, распаковка не удалась."
              });
          }
        }, _callee4, null, [[1, 3]]);
      }));
      return _inflateRaw.apply(this, arguments);
    }
    function scanZip(bytes) {
      if (bytes.length > MAX_BYTES) return {
        ok: false,
        error: "Установщик больше 2 МБ."
      };
      var view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      var parts = [];
      var offset = 0;
      while (offset + 30 <= bytes.length) {
        var signature = view.getUint32(offset, true);
        if (signature !== 0x04034b50) break;
        var flags = view.getUint16(offset + 6, true);
        var method = view.getUint16(offset + 8, true);
        var size = view.getUint32(offset + 18, true);
        var nameLength = view.getUint16(offset + 26, true);
        var extraLength = view.getUint16(offset + 28, true);
        var nameStart = offset + 30;
        var dataStart = nameStart + nameLength + extraLength;
        if (dataStart + size > bytes.length) return {
          ok: false,
          error: "Архив оборван."
        };
        var name = new TextDecoder("utf-8").decode(bytes.subarray(nameStart, nameStart + nameLength));
        if (flags & 0x1) return {
          ok: false,
          error: "Зашифрованный архив не ставится."
        };
        if (flags & 0x8) return {
          ok: false,
          error: "В архиве нет размеров файлов. Сохраните zip обычным способом."
        };
        if (method !== 0 && method !== 8) return {
          ok: false,
          error: "Метод сжатия архива не поддерживается."
        };
        parts.push({
          name: name,
          method: method,
          data: bytes.subarray(dataStart, dataStart + size)
        });
        offset = dataStart + size;
        if (parts.length > 40) return {
          ok: false,
          error: "В пакете слишком много файлов."
        };
      }
      if (!parts.length) return {
        ok: false,
        error: "В архиве нет файлов."
      };
      return {
        ok: true,
        parts: parts
      };
    }
    function packageFromFiles(fileMap) {
      var manifestText = fileMap["manifest.json"];
      if (typeof manifestText !== "string") return {
        ok: false,
        error: "В архиве нет manifest.json."
      };
      delete fileMap["manifest.json"];
      return parseText(manifestText, fileMap, true);
    }
    function safeFileName(name) {
      return typeof name === "string" && name.length > 0 && name.length <= 120 && !name.startsWith("/") && !name.split("/").some(function (part) {
        return !part || part === "." || part === "..";
      }) && /^[A-Za-z0-9._/-]+$/.test(name);
    }
    function parseText(text, extraFiles, fromZip) {
      var raw;
      try {
        raw = JSON.parse(text);
      } catch (_err) {
        return {
          ok: false,
          error: "Это не установщик Grove. Нужен файл .gapp."
        };
      }
      if (!raw || raw.format !== "grove-app" || raw.version !== 1) {
        return {
          ok: false,
          error: "Пакет не формата grove-app версии 1."
        };
      }
      var files = _objectSpread({}, extraFiles);
      if (!fromZip && raw.files && _typeof(raw.files) === "object") {
        for (var _i5 = 0, _Object$entries = Object.entries(raw.files); _i5 < _Object$entries.length; _i5++) {
          var _Object$entries$_i = _slicedToArray(_Object$entries[_i5], 2),
            name = _Object$entries$_i[0],
            value = _Object$entries$_i[1];
          if (typeof value !== "string") return {
            ok: false,
            error: "\u0424\u0430\u0439\u043B ".concat(name, " \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0442\u0435\u043A\u0441\u0442\u043E\u043C.")
          };
          files[name] = value;
        }
      }
      var error = validate(raw, files);
      if (error) return {
        ok: false,
        error: error
      };
      var manifest = {
        format: "grove-app",
        version: 1,
        kind: raw.kind,
        id: raw.kind === "builtin" ? findPackage(raw.package || raw.id).id : raw.id,
        package: raw.kind === "builtin" ? findPackage(raw.package || raw.id).id : "",
        title: String(raw.title || "").trim().slice(0, 60),
        summary: String(raw.summary || "").trim().slice(0, 240),
        url: raw.kind === "web" ? new URL(raw.url).href : "",
        entry: raw.kind === "page" ? String(raw.entry || "index.html") : "",
        publisher: String(raw.publisher || "Grove").trim().slice(0, 40) || "Grove",
        versionName: String(raw.appVersion || raw.release || "1.0.0").slice(0, 20),
        names: Array.isArray(raw.names) ? raw.names.filter(function (name) {
          return typeof name === "string";
        }) : [],
        color: /^#[0-9a-fA-F]{6}$/.test(raw.color || "") ? raw.color : "#3d6b58"
      };
      if (manifest.kind === "builtin") {
        var pkg = findPackage(manifest.package);
        if (!manifest.title) manifest.title = pkg.title;
        if (!manifest.summary) manifest.summary = pkg.summary;
      }
      return {
        ok: true,
        manifest: manifest,
        files: files
      };
    }
    function validate(raw, files) {
      if (raw.kind !== "builtin" && raw.kind !== "web" && raw.kind !== "page") return "Неизвестный вид приложения.";
      if (raw.kind === "builtin") {
        if (!findPackage(raw.package || raw.id)) return "В пакете указано приложение, которого нет в Grove OS.";
        return "";
      }
      if (typeof raw.id !== "string" || !/^[a-z][a-z0-9-]{0,40}$/.test(raw.id)) {
        return "Идентификатор: латиница в нижнем регистре, цифры и дефис.";
      }
      if (findPackage(raw.id)) return "Этот идентификатор занят системным приложением.";
      if (!String(raw.title || "").trim() || String(raw.title).trim().length > 60) return "Нужно название короче 60 символов.";
      if (raw.kind === "web") {
        try {
          if (new URL(raw.url).protocol !== "https:") return "Сайт должен открываться по https.";
        } catch (_err) {
          return "В пакете нет адреса сайта.";
        }
        return "";
      }
      var entry = String(raw.entry || "index.html");
      var total = 0;
      var names = Object.keys(files);
      if (!names.length) return "В пакете нет файлов приложения.";
      if (names.length > 40) return "В пакете слишком много файлов.";
      for (var _i6 = 0, _names = names; _i6 < _names.length; _i6++) {
        var name = _names[_i6];
        if (!safeFileName(name)) return "В пакете плохое имя файла.";
        total += files[name].length;
      }
      if (total > 1500000) return "Распакованные файлы больше 1,5 МБ.";
      if (!Object.prototype.hasOwnProperty.call(files, entry)) return "В пакете нет стартового файла.";
      return "";
    }
    function filesFromParts(_x6) {
      return _filesFromParts.apply(this, arguments);
    }
    function _filesFromParts() {
      _filesFromParts = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(parts) {
        var files, _iterator15, _step15, part, data, inflated, text, _t5;
        return _regenerator().w(function (_context5) {
          while (1) switch (_context5.p = _context5.n) {
            case 0:
              files = {};
              _iterator15 = _createForOfIteratorHelper(parts);
              _context5.p = 1;
              _iterator15.s();
            case 2:
              if ((_step15 = _iterator15.n()).done) {
                _context5.n = 10;
                break;
              }
              part = _step15.value;
              if (!(!part.name || part.name.endsWith("/"))) {
                _context5.n = 3;
                break;
              }
              return _context5.a(3, 9);
            case 3:
              data = part.data;
              if (!(part.method === 8)) {
                _context5.n = 6;
                break;
              }
              _context5.n = 4;
              return inflateRaw(data);
            case 4:
              inflated = _context5.v;
              if (inflated.ok) {
                _context5.n = 5;
                break;
              }
              return _context5.a(2, inflated);
            case 5:
              data = inflated.data;
            case 6:
              if (!(data.length > MAX_BYTES)) {
                _context5.n = 7;
                break;
              }
              return _context5.a(2, {
                ok: false,
                error: "Файл в архиве слишком большой."
              });
            case 7:
              text = decodeStrict(data);
              if (!(text == null)) {
                _context5.n = 8;
                break;
              }
              return _context5.a(2, {
                ok: false,
                error: "\xAB".concat(part.name, "\xBB \u043D\u0435 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0442\u0435\u043A\u0441\u0442\u043E\u043C. \u041F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 Grove \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u0438\u0437 \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0445 \u0444\u0430\u0439\u043B\u043E\u0432.")
              });
            case 8:
              files[part.name] = text;
            case 9:
              _context5.n = 2;
              break;
            case 10:
              _context5.n = 12;
              break;
            case 11:
              _context5.p = 11;
              _t5 = _context5.v;
              _iterator15.e(_t5);
            case 12:
              _context5.p = 12;
              _iterator15.f();
              return _context5.f(12);
            case 13:
              return _context5.a(2, packageFromFiles(files));
          }
        }, _callee5, null, [[1, 11, 12, 13]]);
      }));
      return _filesFromParts.apply(this, arguments);
    }
    function readPackageSync(input) {
      var bytes = toBytes(input);
      if (!isZip(bytes)) {
        var text = decodeStrict(bytes);
        if (text == null) return {
          ok: false,
          error: "Файл не является установщиком Grove (.gapp)."
        };
        return parseText(text, {}, false);
      }
      var scanned = scanZip(bytes);
      if (!scanned.ok) return scanned;
      if (scanned.parts.some(function (part) {
        return part.method === 8;
      })) {
        return {
          ok: false,
          error: "Сжатый архив откройте двойным щелчком в «Файлах»."
        };
      }
      var files = {};
      var _iterator13 = _createForOfIteratorHelper(scanned.parts),
        _step13;
      try {
        for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
          var part = _step13.value;
          if (!part.name || part.name.endsWith("/")) continue;
          var _text = decodeStrict(part.data);
          if (_text == null) return {
            ok: false,
            error: "\xAB".concat(part.name, "\xBB \u043D\u0435 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0442\u0435\u043A\u0441\u0442\u043E\u043C.")
          };
          files[part.name] = _text;
        }
      } catch (err) {
        _iterator13.e(err);
      } finally {
        _iterator13.f();
      }
      return packageFromFiles(files);
    }
    function readPackage(_x7) {
      return _readPackage.apply(this, arguments);
    }
    function _readPackage() {
      _readPackage = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(input) {
        var bytes, scanned;
        return _regenerator().w(function (_context6) {
          while (1) switch (_context6.n) {
            case 0:
              bytes = toBytes(input);
              if (isZip(bytes)) {
                _context6.n = 1;
                break;
              }
              return _context6.a(2, readPackageSync(bytes));
            case 1:
              scanned = scanZip(bytes);
              if (scanned.ok) {
                _context6.n = 2;
                break;
              }
              return _context6.a(2, scanned);
            case 2:
              return _context6.a(2, filesFromParts(scanned.parts));
          }
        }, _callee6);
      }));
      return _readPackage.apply(this, arguments);
    }
    function commitInstaller(packages, fs, parsed) {
      if (!parsed || !parsed.ok) return {
        ok: false,
        error: parsed && parsed.error ? parsed.error : "пустой пакет"
      };
      var manifest = parsed.manifest;
      var unpacked = 0;
      if (manifest.kind === "page") {
        var root = "/usr/apps/".concat(manifest.id);
        try {
          fs.batch(function () {
            var made = fs.mkdirp(root);
            if (!made.ok) throw new Error(made.error);
            for (var _i7 = 0, _Object$entries2 = Object.entries(parsed.files); _i7 < _Object$entries2.length; _i7++) {
              var _Object$entries2$_i = _slicedToArray(_Object$entries2[_i7], 2),
                name = _Object$entries2$_i[0],
                text = _Object$entries2$_i[1];
              var parent = name.includes("/") ? "".concat(root, "/").concat(name.slice(0, name.lastIndexOf("/"))) : root;
              var dir = fs.mkdirp(parent);
              if (!dir.ok) throw new Error(dir.error);
              var written = fs.writeText("".concat(root, "/").concat(name), text);
              if (!written.ok) throw new Error(written.error);
              unpacked += 1;
            }
          });
        } catch (error) {
          fs.rm(root, {
            recursive: true,
            force: true
          });
          return {
            ok: false,
            error: error.message || "Не удалось распаковать пакет."
          };
        }
      }
      var result = manifest.kind === "builtin" ? packages.install(manifest.package) : packages.installApp({
        id: manifest.id,
        kind: manifest.kind,
        title: manifest.title,
        summary: manifest.summary,
        url: manifest.url,
        entry: manifest.entry,
        version: manifest.versionName,
        publisher: manifest.publisher,
        names: manifest.names,
        color: manifest.color
      });
      if (!result.ok) return result;
      return _objectSpread(_objectSpread({}, result), {}, {
        unpacked: unpacked
      });
    }
    function removeInstalled(packages, fs, name) {
      var result = packages.remove(name);
      if (result.ok && result.appDir) fs.rm(result.appDir, {
        recursive: true,
        force: true
      });
      return result;
    }
    function websiteInstaller(url, title) {
      var parsed;
      try {
        parsed = new URL(String(url || "").trim());
      } catch (_err) {
        return {
          ok: false,
          error: "Адрес не распознан."
        };
      }
      if (parsed.protocol !== "https:") return {
        ok: false,
        error: "Нужен адрес https."
      };
      var host = parsed.hostname.toLowerCase().replace(/^www\./, "");
      var id = "site-".concat(host.replace(/[^a-z0-9]+/g, "-")).replace(/-+$/g, "").slice(0, 41).replace(/-+$/g, "");
      if (!/^[a-z][a-z0-9-]{0,40}$/.test(id) || findPackage(id)) {
        return {
          ok: false,
          error: "Из этого адреса не получается имя приложения."
        };
      }
      var name = String(title || "").trim().slice(0, 60) || host;
      return readPackageSync(JSON.stringify({
        format: "grove-app",
        version: 1,
        kind: "web",
        id: id,
        title: name,
        summary: "\u0421\u0430\u0439\u0442 ".concat(host, ". \u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 Grove."),
        url: parsed.href,
        publisher: host,
        names: [id],
        color: "#1d3d4a"
      }));
    }
    var CANVAS = "<!DOCTYPE html>\n<html lang=\"ru\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<style>\n  html,body{margin:0;height:100%;background:#101418;color:#f4f7f2;font-family:sans-serif}\n  header{height:48px;display:flex;gap:8px;align-items:center;padding:0 10px}\n  button{background:#23483a;color:#fff;border:0;border-radius:8px;padding:8px 12px}\n  canvas{width:100%;height:calc(100% - 48px);background:#f7f4ef;touch-action:none;display:block}\n</style>\n</head>\n<body>\n<header><strong>\u0425\u043E\u043B\u0441\u0442</strong><button id=\"save\" type=\"button\">\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C</button><button id=\"clear\" type=\"button\">\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C</button></header>\n<canvas id=\"c\"></canvas>\n<script>\nconst canvas = document.getElementById(\"c\");\nconst ctx = canvas.getContext(\"2d\");\nlet strokes = [];\nlet current = null;\nfunction fit(){ canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight; redraw(); }\nfunction redraw(){\n  ctx.fillStyle = \"#f7f4ef\";\n  ctx.fillRect(0, 0, canvas.width, canvas.height);\n  ctx.lineWidth = 3; ctx.lineCap = \"round\"; ctx.strokeStyle = \"#1a2740\";\n  for (const stroke of strokes) {\n    ctx.beginPath();\n    stroke.forEach((point, index) => index ? ctx.lineTo(point[0] * canvas.width, point[1] * canvas.height) : ctx.moveTo(point[0] * canvas.width, point[1] * canvas.height));\n    ctx.stroke();\n  }\n}\nfunction point(event){\n  const box = canvas.getBoundingClientRect();\n  const src = event.touches ? event.touches[0] : event;\n  return [(src.clientX - box.left) / box.width, (src.clientY - box.top) / box.height];\n}\ncanvas.addEventListener(\"pointerdown\", (event) => { canvas.setPointerCapture(event.pointerId); current = [point(event)]; strokes.push(current); });\ncanvas.addEventListener(\"pointermove\", (event) => { if (!current) return; current.push(point(event)); redraw(); });\ncanvas.addEventListener(\"pointerup\", () => { current = null; });\ndocument.getElementById(\"clear\").onclick = () => { strokes = []; redraw(); };\ndocument.getElementById(\"save\").onclick = () => parent.postMessage({ grove: \"app-storage\", op: \"save\", text: JSON.stringify(strokes) }, \"*\");\nwindow.addEventListener(\"message\", (event) => {\n  if (!event.data || event.data.grove !== \"app-storage\" || event.data.op !== \"data\") return;\n  try { strokes = JSON.parse(event.data.text || \"[]\"); } catch (error) { strokes = []; }\n  redraw();\n});\nparent.postMessage({ grove: \"app-storage\", op: \"load\" }, \"*\");\naddEventListener(\"resize\", fit);\nfit();\n</script>\n</body>\n</html>";
    function builtin(fileName, id, summary) {
      return {
        name: fileName,
        body: JSON.stringify({
          format: "grove-app",
          version: 1,
          kind: "builtin",
          package: id,
          title: "",
          summary: summary,
          publisher: "Grove",
          appVersion: "1.0.0"
        }, null, 2)
      };
    }
    function bundledInstallers() {
      return [builtin("Браузер.gapp", "browser", "Браузер с вкладками, адресом и загрузкой файлов. Открывает любые сайты. На Android страницы показывает системный Chromium."), builtin("Калькулятор.gapp", "calc", "Арифметика со скобками, процентами и клавиатурой."), builtin("Заметки.gapp", "notes", "Короткие записки в папке «Документы»."), builtin("Изображения.gapp", "images", "Просмотр картинок, в том числе импортированных с устройства."), builtin("Музыка.gapp", "music", "Воспроизведение импортированных аудиофайлов."), builtin("Календарь.gapp", "calendar", "Месяц и события в домашней папке."), builtin("Монитор.gapp", "monitor", "Открытые окна и время работы сессии."), {
        name: "Википедия.gapp",
        body: JSON.stringify({
          format: "grove-app",
          version: 1,
          kind: "web",
          id: "wiki",
          title: "Википедия",
          summary: "Энциклопедия на русском. Открывается отдельным приложением в браузере Grove.",
          url: "https://ru.wikipedia.org/",
          publisher: "Wikipedia",
          names: ["wiki"],
          color: "#2a3d4a",
          appVersion: "1.0.0"
        }, null, 2)
      }, {
        name: "Карты.gapp",
        body: JSON.stringify({
          format: "grove-app",
          version: 1,
          kind: "web",
          id: "maps",
          title: "Карты",
          summary: "Карта OpenStreetMap: улицы и местность в браузере Grove.",
          url: "https://www.openstreetmap.org/",
          publisher: "OpenStreetMap",
          names: ["maps"],
          color: "#2d4a32",
          appVersion: "1.0.0"
        }, null, 2)
      }, {
        name: "Поиск.gapp",
        body: JSON.stringify({
          format: "grove-app",
          version: 1,
          kind: "web",
          id: "ddg",
          title: "Поиск",
          summary: "Поиск в интернете через DuckDuckGo. Открывается в браузере Grove.",
          url: "https://duckduckgo.com/",
          publisher: "DuckDuckGo",
          names: ["ddg"],
          color: "#3a3328",
          appVersion: "1.0.0"
        }, null, 2)
      }, {
        name: "Холст.gapp",
        body: JSON.stringify({
          format: "grove-app",
          version: 1,
          kind: "page",
          id: "canvas",
          title: "Холст",
          summary: "Рисунок мышью или пальцем. Файл приложения распаковывается в систему, рисунок сохраняется в домашней папке.",
          publisher: "Grove",
          names: ["canvas"],
          color: "#3d3428",
          entry: "index.html",
          appVersion: "1.0.0",
          files: {
            "index.html": CANVAS
          }
        }, null, 2)
      }, {
        name: "Заготовка.gapp",
        body: JSON.stringify({
          format: "grove-app",
          version: 1,
          kind: "page",
          id: "starter",
          title: "Заготовка",
          summary: "Пустая программа для своего приложения. После установки файлы лежат в /usr/apps/starter. Скопируйте пакет и поменяйте id, title и index.html.",
          publisher: "Grove",
          names: ["starter"],
          color: "#3d3428",
          entry: "index.html",
          appVersion: "1.0.0",
          files: {
            "index.html": "<!DOCTYPE html>\n<html lang=\"ru\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>\u0417\u0430\u0433\u043E\u0442\u043E\u0432\u043A\u0430</title>\n<style>\n  body { margin: 0; font-family: sans-serif; background: #f7f4ef; color: #1a2740; }\n  main { padding: 20px; }\n  h1 { font-size: 22px; margin: 0 0 8px; }\n  p { margin: 0 0 8px; line-height: 1.4; }\n  code { font-family: ui-monospace, monospace; }\n</style>\n</head>\n<body>\n<main>\n  <h1>\u0417\u0430\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F</h1>\n  <p>\u042D\u0442\u043E \u0440\u0430\u0431\u043E\u0447\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430. \u0422\u0435\u043A\u0441\u0442 \u043D\u0438\u0436\u0435 \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u043C\u0435\u043D\u0438\u0442\u044C \u0432 \u0444\u0430\u0439\u043B\u0435 <code>index.html</code> \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u0430\u043A\u0435\u0442\u0430 .gapp.</p>\n  <p>\u0412 manifest.json \u043D\u0443\u0436\u043D\u044B \u043F\u043E\u043B\u044F format grove-app, version 1, kind page, \u0441\u0432\u043E\u0439 id \u0438 title.</p>\n  <p>\u041F\u0430\u043C\u044F\u0442\u043A\u0430 \u0432 \u0442\u0435\u0440\u043C\u0438\u043D\u0430\u043B\u0435: <code>help install</code></p>\n</main>\n</body>\n</html>"
          }
        }, null, 2)
      }, {
        name: "Формат.txt",
        body: ["Какие файлы ставит Grove OS", "", ".gapp — установщик приложения. Откройте его в «Файлах» или командой apt install файл.gapp.", "Это обычный JSON либо zip с файлом manifest.json.", "", "Три вида:", "• builtin — включает готовую программу системы: браузер, калькулятор, заметки, изображения, музыку, календарь, монитор.", "• web — настоящее веб-приложение. В manifest указан адрес https, и оно открывается в браузере Grove.", "• page — свои файлы. При установке они распаковываются в /usr/apps/имя и запускаются как программа.", "", "Браузер открывает любые сайты. Почту, документы и видео ставьте кнопкой «Установить сайт» в центре программ:", "вставьте адрес https, и сайт появится в списке приложений.", "", "Файл .exe — программа Windows. Grove читает её заголовок и показывает, что внутри.", "Код Windows здесь не выполняется, поэтому такой файл не становится установленным приложением.", ""].join("\n")
      }];
    }
    function ensureInstallers(fs) {
      var marker = "/home/user/Установщики/.seed-v2";
      if (fs.exists(marker)) return;
      fs.batch(function () {
        fs.mkdirp("/home/user/Установщики");
        var _iterator14 = _createForOfIteratorHelper(bundledInstallers()),
          _step14;
        try {
          for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
            var file = _step14.value;
            var path = "/home/user/\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0449\u0438\u043A\u0438/".concat(file.name);
            if (!fs.exists(path)) fs.writeText(path, file.body);
          }
        } catch (err) {
          _iterator14.e(err);
        } finally {
          _iterator14.f();
        }
        fs.writeText(marker, "1\n");
      });
    }
    __m.readPackage = readPackage;
    __m.zipStore = zipStore;
    __m.readPackageSync = readPackageSync;
    __m.commitInstaller = commitInstaller;
    __m.removeInstalled = removeInstalled;
    __m.websiteInstaller = websiteInstaller;
    __m.bundledInstallers = bundledInstallers;
    __m.ensureInstallers = ensureInstallers;
  })();

  /* apk.js */
  (function () {
    var TEXT = new TextEncoder();
    function toBytes(input) {
      if (input instanceof Uint8Array) return input;
      if (typeof input === "string") return TEXT.encode(input);
      return new Uint8Array(input || []);
    }
    function listZipNames(bytes) {
      var names = [];
      if (bytes.length < 30) return null;
      var view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      var offset = 0;
      var sawLocal = false;
      while (offset + 30 <= bytes.length) {
        var signature = view.getUint32(offset, true);
        if (signature !== 0x04034b50) break;
        sawLocal = true;
        var flags = view.getUint16(offset + 6, true);
        var method = view.getUint16(offset + 8, true);
        var size = view.getUint32(offset + 18, true);
        var nameLength = view.getUint16(offset + 26, true);
        var extraLength = view.getUint16(offset + 28, true);
        var nameStart = offset + 30;
        var dataStart = nameStart + nameLength + extraLength;
        if (nameStart + nameLength > bytes.length) return names.length ? names : null;
        var name = new TextDecoder("utf-8").decode(bytes.subarray(nameStart, nameStart + nameLength));
        if (name && !name.endsWith("/")) names.push(name);
        if (flags & 0x8) return names;
        if (method !== 0 && method !== 8) return names.length ? names : null;
        if (dataStart + size > bytes.length) return names;
        offset = dataStart + size;
        if (names.length > 4000) break;
      }
      return sawLocal ? names : null;
    }
    function readApk(input) {
      var bytes = toBytes(input);
      if (bytes.length < 4 || bytes[0] !== 0x50 || bytes[1] !== 0x4b) {
        return {
          ok: false,
          error: "Это не APK: в начале нет архива zip."
        };
      }
      var names = listZipNames(bytes);
      if (!names) return {
        ok: false,
        error: "Архив APK прочитать не удалось."
      };
      var hasManifest = names.includes("AndroidManifest.xml");
      var hasDex = names.some(function (name) {
        return /^classes\d*\.dex$/.test(name);
      });
      if (!hasManifest || !hasDex) {
        return {
          ok: false,
          error: "В архиве нет AndroidManifest.xml и classes.dex. Это не пакет Android."
        };
      }
      return {
        ok: true,
        files: names.length,
        hasManifest: hasManifest,
        hasDex: hasDex
      };
    }
    __m.readApk = readApk;
  })();

  /* pe.js */
  (function () {
    var MACHINES = {
      0x14c: "x86",
      0x8664: "x64",
      0xaa64: "ARM64",
      0x1c0: "ARM"
    };
    var SUBSYSTEMS = {
      1: "native",
      2: "окна Windows",
      3: "консоль Windows",
      7: "POSIX"
    };
    function readPe(bytes) {
      if (!bytes || bytes.length < 64) return {
        ok: false,
        error: "Файл слишком короткий для EXE."
      };
      var view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      if (view.getUint16(0, true) !== 0x5a4d) return {
        ok: false,
        error: "Это не EXE: в начале нет подписи MZ."
      };
      var pe = view.getUint32(0x3c, true);
      if (pe < 64 || pe + 96 > bytes.length) return {
        ok: false,
        error: "Заголовок PE не помещается в прочитанное начало файла."
      };
      if (view.getUint32(pe, true) !== 0x4550) return {
        ok: false,
        error: "Подпись PE не найдена."
      };
      var machine = view.getUint16(pe + 4, true);
      var sections = view.getUint16(pe + 6, true);
      var characteristics = view.getUint16(pe + 22, true);
      var magic = view.getUint16(pe + 24, true);
      var subsystem = pe + 24 + 68 < bytes.length ? view.getUint16(pe + 92, true) : 0;
      var text = new TextDecoder("latin1").decode(bytes);
      var markers = [];
      if (text.includes("Nullsoft")) markers.push("установщик NSIS");
      if (text.includes("Inno Setup")) markers.push("установщик Inno Setup");
      if (text.includes("InstallShield")) markers.push("установщик InstallShield");
      var dll = (characteristics & 0x2000) !== 0;
      return {
        ok: true,
        format: magic === 0x20b ? "PE32+" : magic === 0x10b ? "PE32" : "PE",
        machine: MACHINES[machine] || "0x".concat(machine.toString(16)),
        subsystem: SUBSYSTEMS[subsystem] || "\u043A\u043E\u0434 ".concat(subsystem),
        sections: sections,
        kind: dll ? "библиотека DLL" : "программа Windows",
        markers: markers
      };
    }
    __m.readPe = readPe;
  })();

  /* languages.js */
  (function () {
    var LANGUAGES = [["ru", "Русский", "Russian"], ["en", "English", "English"], ["ab", "Аҧсуа", "Abkhaz"], ["aa", "Afaraf", "Afar"], ["af", "Afrikaans", "Afrikaans"], ["ak", "Akan", "Akan"], ["sq", "Shqip", "Albanian"], ["am", "አማርኛ", "Amharic"], ["ar", "العربية", "Arabic"], ["an", "Aragonés", "Aragonese"], ["hy", "Հայերեն", "Armenian"], ["as", "অসমীয়া", "Assamese"], ["av", "Авар", "Avaric"], ["ae", "Avesta", "Avestan"], ["ay", "Aymar", "Aymara"], ["az", "Azərbaycan", "Azerbaijani"], ["bm", "Bamanankan", "Bambara"], ["ba", "Башҡорт", "Bashkir"], ["eu", "Euskara", "Basque"], ["be", "Беларуская", "Belarusian"], ["bn", "বাংলা", "Bengali"], ["bh", "भोजपुरी", "Bihari"], ["bi", "Bislama", "Bislama"], ["bs", "Bosanski", "Bosnian"], ["br", "Brezhoneg", "Breton"], ["bg", "Български", "Bulgarian"], ["my", "မြန်မာ", "Burmese"], ["ca", "Català", "Catalan"], ["ch", "Chamoru", "Chamorro"], ["ce", "Нохчийн", "Chechen"], ["ny", "Chichewa", "Chichewa"], ["zh", "中文", "Chinese"], ["cu", "Словѣньскъ", "Church Slavic"], ["cv", "Чӑваш", "Chuvash"], ["kw", "Kernewek", "Cornish"], ["co", "Corsu", "Corsican"], ["cr", "Nehiyaw", "Cree"], ["hr", "Hrvatski", "Croatian"], ["cs", "Čeština", "Czech"], ["da", "Dansk", "Danish"], ["dv", "ދިވެހި", "Divehi"], ["nl", "Nederlands", "Dutch"], ["dz", "རྫོང་ཁ", "Dzongkha"], ["eo", "Esperanto", "Esperanto"], ["et", "Eesti", "Estonian"], ["ee", "Eʋegbe", "Ewe"], ["fo", "Føroyskt", "Faroese"], ["fj", "Vosa Vakaviti", "Fijian"], ["fi", "Suomi", "Finnish"], ["fr", "Français", "French"], ["ff", "Fulfulde", "Fulah"], ["gl", "Galego", "Galician"], ["lg", "Luganda", "Ganda"], ["ka", "ქართული", "Georgian"], ["de", "Deutsch", "German"], ["el", "Ελληνικά", "Greek"], ["gn", "Avañe'ẽ", "Guarani"], ["gu", "ગુજરાતી", "Gujarati"], ["ht", "Kreyòl ayisyen", "Haitian"], ["ha", "Hausa", "Hausa"], ["he", "עברית", "Hebrew"], ["hz", "Otjiherero", "Herero"], ["hi", "हिन्दी", "Hindi"], ["ho", "Hiri Motu", "Hiri Motu"], ["hu", "Magyar", "Hungarian"], ["is", "Íslenska", "Icelandic"], ["io", "Ido", "Ido"], ["ig", "Igbo", "Igbo"], ["id", "Bahasa Indonesia", "Indonesian"], ["ia", "Interlingua", "Interlingua"], ["ie", "Interlingue", "Interlingue"], ["iu", "ᐃᓄᒃᑎᑐᑦ", "Inuktitut"], ["ik", "Iñupiaq", "Inupiaq"], ["ga", "Gaeilge", "Irish"], ["it", "Italiano", "Italian"], ["ja", "日本語", "Japanese"], ["jv", "Basa Jawa", "Javanese"], ["kl", "Kalaallisut", "Kalaallisut"], ["kn", "ಕನ್ನಡ", "Kannada"], ["kr", "Kanuri", "Kanuri"], ["ks", "कॉशुर", "Kashmiri"], ["kk", "Қазақша", "Kazakh"], ["km", "ខ្មែរ", "Khmer"], ["ki", "Gĩkũyũ", "Kikuyu"], ["rw", "Ikinyarwanda", "Kinyarwanda"], ["kv", "Коми", "Komi"], ["kg", "Kikongo", "Kongo"], ["ko", "한국어", "Korean"], ["kj", "Kuanyama", "Kuanyama"], ["ku", "Kurdî", "Kurdish"], ["ky", "Кыргызча", "Kyrgyz"], ["lo", "ລາວ", "Lao"], ["la", "Latina", "Latin"], ["lv", "Latviešu", "Latvian"], ["li", "Limburgs", "Limburgish"], ["ln", "Lingála", "Lingala"], ["lt", "Lietuvių", "Lithuanian"], ["lu", "Tshiluba", "Luba-Katanga"], ["lb", "Lëtzebuergesch", "Luxembourgish"], ["mk", "Македонски", "Macedonian"], ["mg", "Malagasy", "Malagasy"], ["ms", "Bahasa Melayu", "Malay"], ["ml", "മലയാളം", "Malayalam"], ["mt", "Malti", "Maltese"], ["gv", "Gaelg", "Manx"], ["mi", "Māori", "Maori"], ["mr", "मराठी", "Marathi"], ["mh", "Kajin Majel", "Marshallese"], ["mn", "Монгол", "Mongolian"], ["na", "Dorerin Naoero", "Nauru"], ["nv", "Diné bizaad", "Navajo"], ["ng", "Owambo", "Ndonga"], ["ne", "नेपाली", "Nepali"], ["nd", "isiNdebele", "North Ndebele"], ["se", "Davvisámegiella", "Northern Sami"], ["no", "Norsk", "Norwegian"], ["nb", "Norsk bokmål", "Norwegian Bokmal"], ["nn", "Norsk nynorsk", "Norwegian Nynorsk"], ["ii", "ꆈꌠꉙ", "Nuosu"], ["oc", "Occitan", "Occitan"], ["or", "ଓଡ଼ିଆ", "Odia"], ["oj", "Anishinaabemowin", "Ojibwe"], ["om", "Afaan Oromoo", "Oromo"], ["os", "Ирон", "Ossetian"], ["pi", "पालि", "Pali"], ["ps", "پښتو", "Pashto"], ["fa", "فارسی", "Persian"], ["pl", "Polski", "Polish"], ["pt", "Português", "Portuguese"], ["pa", "ਪੰਜਾਬੀ", "Punjabi"], ["qu", "Runa Simi", "Quechua"], ["ro", "Română", "Romanian"], ["rm", "Rumantsch", "Romansh"], ["rn", "Ikirundi", "Rundi"], ["sm", "Gagana Samoa", "Samoan"], ["sg", "Sängö", "Sango"], ["sa", "संस्कृतम्", "Sanskrit"], ["sc", "Sardu", "Sardinian"], ["gd", "Gàidhlig", "Scottish Gaelic"], ["sr", "Српски", "Serbian"], ["sn", "chiShona", "Shona"], ["sd", "سنڌي", "Sindhi"], ["si", "සිංහල", "Sinhala"], ["sk", "Slovenčina", "Slovak"], ["sl", "Slovenščina", "Slovenian"], ["so", "Soomaali", "Somali"], ["nr", "isiNdebele", "South Ndebele"], ["st", "Sesotho", "Southern Sotho"], ["es", "Español", "Spanish"], ["su", "Basa Sunda", "Sundanese"], ["sw", "Kiswahili", "Swahili"], ["ss", "SiSwati", "Swati"], ["sv", "Svenska", "Swedish"], ["tl", "Tagalog", "Tagalog"], ["ty", "Reo Tahiti", "Tahitian"], ["tg", "Тоҷикӣ", "Tajik"], ["ta", "தமிழ்", "Tamil"], ["tt", "Татарча", "Tatar"], ["te", "తెలుగు", "Telugu"], ["th", "ไทย", "Thai"], ["bo", "བོད་ཡིག", "Tibetan"], ["ti", "ትግርኛ", "Tigrinya"], ["to", "lea fakatonga", "Tongan"], ["ts", "Xitsonga", "Tsonga"], ["tn", "Setswana", "Tswana"], ["tr", "Türkçe", "Turkish"], ["tk", "Türkmençe", "Turkmen"], ["tw", "Twi", "Twi"], ["uk", "Українська", "Ukrainian"], ["ur", "اردو", "Urdu"], ["ug", "ئۇيغۇرچە", "Uyghur"], ["uz", "Oʻzbekcha", "Uzbek"], ["ve", "Tshivenḓa", "Venda"], ["vi", "Tiếng Việt", "Vietnamese"], ["vo", "Volapük", "Volapuk"], ["wa", "Walon", "Walloon"], ["cy", "Cymraeg", "Welsh"], ["fy", "Frysk", "Western Frisian"], ["wo", "Wolof", "Wolof"], ["xh", "isiXhosa", "Xhosa"], ["yi", "ייִדיש", "Yiddish"], ["yo", "Yorùbá", "Yoruba"], ["za", "Vahcuengh", "Zhuang"], ["zu", "isiZulu", "Zulu"]];
    function languageByCode(code) {
      for (var i = 0; i < LANGUAGES.length; i++) if (LANGUAGES[i][0] === code) return LANGUAGES[i];
      return LANGUAGES[0];
    }
    function isLanguage(code) {
      for (var i = 0; i < LANGUAGES.length; i++) if (LANGUAGES[i][0] === code) return true;
      return false;
    }
    __m.LANGUAGES = LANGUAGES;
    __m.languageByCode = languageByCode;
    __m.isLanguage = isLanguage;
  })();

  /* i18n.js */
  (function () {
    var languageByCode = __m.languageByCode;
    var STRINGS = {
      ru: {
        bootTitle: "Grove OS 2.4.0",
        bootStart: "запуск системы",
        bootSession: "[  ок  ] сессия",
        bootFiles: "[  ок  ] файлы",
        bootApps: "[  ок  ] приложения",
        bootContinue: "Нажмите, чтобы продолжить",
        chooseLanguage: "Выберите язык",
        chooseLanguageHint: "Русский стоит первым, English вторым, дальше все языки по порядку.",
        continue: "Продолжить",
        searchLanguage: "Найти язык",
        login: "Войти",
        pin: "PIN",
        badPin: "Неверный PIN",
        user: "Пользователь",
        language: "Язык",
        languageSaved: "Язык сохранён.",
        settings: "Параметры",
        findSetting: "Найти параметр",
        system: "Система",
        sound: "Звук",
        network: "Сеть и интернет",
        personalize: "Персонализация",
        apps: "Приложения",
        accounts: "Учётные записи",
        time: "Время и язык",
        access: "Специальные возможности",
        privacy: "Конфиденциальность и безопасность",
        update: "Обновления ПО",
        about: "О системе"
      },
      en: {
        bootTitle: "Grove OS 2.4.0",
        bootStart: "starting system",
        bootSession: "[  ok  ] session",
        bootFiles: "[  ok  ] files",
        bootApps: "[  ok  ] apps",
        bootContinue: "Tap to continue",
        chooseLanguage: "Choose language",
        chooseLanguageHint: "Russian is first, English is second, then every language in order.",
        continue: "Continue",
        searchLanguage: "Find a language",
        login: "Sign in",
        pin: "PIN",
        badPin: "Wrong PIN",
        user: "User",
        language: "Language",
        languageSaved: "Language saved.",
        settings: "Settings",
        findSetting: "Find a setting",
        system: "System",
        sound: "Sound",
        network: "Network and internet",
        personalize: "Personalization",
        apps: "Apps",
        accounts: "Accounts",
        time: "Time and language",
        access: "Accessibility",
        privacy: "Privacy and security",
        update: "Software updates",
        about: "About"
      }
    };
    var current = "ru";
    function uiLang(code) {
      return code === "ru" ? "ru" : "en";
    }
    function setLanguage(code) {
      current = code || "ru";
      if (typeof document !== "undefined") {
        document.documentElement.setAttribute("lang", current);
        document.documentElement.setAttribute("data-lang", current);
      }
    }
    function getLanguage() {
      return current;
    }
    function t(key) {
      var pack = STRINGS[uiLang(current)] || STRINGS.en;
      return pack[key] || STRINGS.en[key] || STRINGS.ru[key] || key;
    }
    function languageLabel(code) {
      var item = languageByCode(code);
      return item[1] + " · " + item[2];
    }
    __m.uiLang = uiLang;
    __m.setLanguage = setLanguage;
    __m.getLanguage = getLanguage;
    __m.t = t;
    __m.languageLabel = languageLabel;
  })();

  /* prefs.js */
  (function () {
    var isLanguage = __m.isLanguage;
    var KEY = "grove.prefs.v1";
    var WALLPAPERS = [["peaks", "Вершины"], ["ubuntu", "Ubuntu"], ["fedora", "Fedora"], ["elementary", "elementary OS"], ["popos", "Pop!_OS"], ["manjaro", "Manjaro"], ["custom", "С устройства"]];
    var DEFAULT_PINNED = ["browser", "files", "settings", "terminal"];
    var DEFAULT_DESKTOP = [{
      id: "files",
      x: 16,
      y: 12
    }, {
      id: "terminal",
      x: 16,
      y: 112
    }, {
      id: "editor",
      x: 16,
      y: 212
    }, {
      id: "settings",
      x: 16,
      y: 312
    }, {
      id: "software",
      x: 16,
      y: 412
    }, {
      id: "developer",
      x: 120,
      y: 12
    }, {
      id: "images",
      x: 120,
      y: 112
    }, {
      id: "browser",
      x: 120,
      y: 212
    }];
    var APP_IDS = ["files", "terminal", "editor", "settings", "software", "browser", "calc", "notes", "images", "music", "calendar", "monitor", "developer"];
    var APP_SET = new Set(APP_IDS);
    var WALL_SET = new Set(WALLPAPERS.map(function (_ref3) {
      var _ref4 = _slicedToArray(_ref3, 1),
        id = _ref4[0];
      return id;
    }));
    var DEFAULTS = {
      theme: "dark",
      wallpaper: "peaks",
      customWallpaper: "",
      displayName: "Пользователь",
      username: "user",
      pin: "",
      volume: 60,
      welcomed: false,
      language: "",
      seenSoftware: false,
      seenInstallers: false,
      recentUrls: [],
      pinned: DEFAULT_PINNED,
      desktop: DEFAULT_DESKTOP,
      layoutVersion: 2,
      accent: "grove",
      scale: 100,
      textScale: 100,
      nightLight: false,
      hour24: true,
      reduceMotion: false,
      contrast: false,
      dockHide: false,
      iconSize: "medium",
      notifyEnabled: true,
      startup: [],
      defaults: {
        image: "images",
        audio: "music",
        text: "editor"
      },
      updateChecked: 0
    };
    function allowedAppId(id) {
      return typeof id === "string" && (APP_SET.has(id) || /^[a-z][a-z0-9._:-]{0,80}$/.test(id));
    }
    function cleanPinned(list) {
      if (!Array.isArray(list)) return null;
      var out = [];
      var _iterator16 = _createForOfIteratorHelper(list),
        _step16;
      try {
        for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
          var id = _step16.value;
          if (allowedAppId(id) && !out.includes(id)) out.push(id);
        }
      } catch (err) {
        _iterator16.e(err);
      } finally {
        _iterator16.f();
      }
      return out.slice(0, 16);
    }
    function cleanDesktop(list) {
      if (!Array.isArray(list)) return null;
      var out = [];
      var _iterator17 = _createForOfIteratorHelper(list),
        _step17;
      try {
        var _loop2 = function _loop2() {
          var item = _step17.value;
          if (!item || !allowedAppId(item.id) || out.some(function (row) {
            return row.id === item.id;
          })) return 1; // continue
          var x = Number(item.x);
          var y = Number(item.y);
          out.push({
            id: item.id,
            x: Number.isFinite(x) ? Math.max(0, Math.min(4000, Math.round(x))) : 16,
            y: Number.isFinite(y) ? Math.max(0, Math.min(4000, Math.round(y))) : 12
          });
        };
        for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
          if (_loop2()) continue;
        }
      } catch (err) {
        _iterator17.e(err);
      } finally {
        _iterator17.f();
      }
      return out.slice(0, 24);
    }
    function normalize(current, raw) {
      var migrated = false;
      if (current.layoutVersion !== 2) {
        migrated = true;
        var previousWall = raw && raw.wallpaper;
        if (!previousWall || previousWall === "dusk" || !WALL_SET.has(previousWall)) current.wallpaper = "peaks";
        if (!raw || !Array.isArray(raw.pinned)) current.pinned = DEFAULT_PINNED.slice();
        if (!raw || !Array.isArray(raw.desktop)) current.desktop = DEFAULT_DESKTOP.map(function (item) {
          return _objectSpread({}, item);
        });
        current.layoutVersion = 2;
      }
      if (!WALL_SET.has(current.wallpaper)) current.wallpaper = "peaks";
      if (current.theme !== "light") current.theme = "dark";
      var pinned = cleanPinned(current.pinned);
      current.pinned = (pinned || DEFAULT_PINNED.slice()).slice();
      var desktop = cleanDesktop(current.desktop);
      current.desktop = (desktop || DEFAULT_DESKTOP.map(function (item) {
        return _objectSpread({}, item);
      })).map(function (item) {
        return _objectSpread({}, item);
      });
      if (!/^[a-z_][a-z0-9_-]{0,31}$/.test(current.username || "")) current.username = "user";
      current.recentUrls = (Array.isArray(current.recentUrls) ? current.recentUrls : []).slice(0, 8);
      var volume = Number(current.volume);
      current.volume = Number.isFinite(volume) ? Math.max(0, Math.min(100, Math.round(volume))) : 60;
      if (typeof current.displayName !== "string" || !current.displayName.trim()) current.displayName = "Пользователь";
      if (current.language && !isLanguage(current.language)) current.language = "";
      if (typeof current.language !== "string") current.language = "";
      var accents = new Set(["grove", "blue", "purple", "orange"]);
      if (!accents.has(current.accent)) current.accent = "grove";
      current.scale = [100, 125, 150].includes(Number(current.scale)) ? Number(current.scale) : 100;
      current.textScale = [100, 125, 150].includes(Number(current.textScale)) ? Number(current.textScale) : 100;
      current.nightLight = !!current.nightLight;
      current.hour24 = current.hour24 !== false;
      current.reduceMotion = !!current.reduceMotion;
      current.contrast = !!current.contrast;
      current.dockHide = !!current.dockHide;
      current.iconSize = current.iconSize === "small" ? "small" : "medium";
      current.notifyEnabled = current.notifyEnabled !== false;
      current.seenInstallers = !!current.seenInstallers;
      current.startup = cleanPinned(current.startup) || [];
      var fallback = {
        image: "images",
        audio: "music",
        text: "editor"
      };
      var defaults = _objectSpread(_objectSpread({}, fallback), current.defaults && _typeof(current.defaults) === "object" ? current.defaults : {});
      for (var _i8 = 0, _Object$keys5 = Object.keys(fallback); _i8 < _Object$keys5.length; _i8++) {
        var key = _Object$keys5[_i8];
        if (!APP_SET.has(defaults[key])) defaults[key] = fallback[key];
      }
      current.defaults = defaults;
      var checked = Number(current.updateChecked);
      current.updateChecked = Number.isFinite(checked) ? checked : 0;
      return {
        current: current,
        migrated: migrated
      };
    }
    function loadPrefs(storage) {
      var current = _objectSpread(_objectSpread({}, DEFAULTS), {}, {
        pinned: DEFAULT_PINNED.slice(),
        desktop: DEFAULT_DESKTOP.map(function (item) {
          return _objectSpread({}, item);
        }),
        recentUrls: []
      });
      var raw = null;
      try {
        var text = storage.getItem(KEY);
        if (text) {
          raw = JSON.parse(text);
          if (raw && _typeof(raw) === "object") current = _objectSpread(_objectSpread({}, current), raw);
        }
      } catch (_err) {
        raw = null;
      }
      if (raw && raw.layoutVersion !== 2) current.layoutVersion = 0;
      var normalized = normalize(current, raw);
      current = normalized.current;
      var listeners = new Set();
      function apply() {
        if (typeof document === "undefined") return;
        var root = document.documentElement;
        root.setAttribute("data-theme", current.theme === "light" ? "light" : "dark");
        root.setAttribute("data-wallpaper", current.wallpaper || "peaks");
        if (current.wallpaper === "custom" && current.customWallpaper) {
          root.style.setProperty("--custom-wall", "url(\"".concat(current.customWallpaper, "\")"));
        }
        root.setAttribute("data-accent", current.accent || "grove");
        root.setAttribute("data-scale", String(current.scale || 100));
        root.setAttribute("data-text", String(current.textScale || 100));
        root.setAttribute("data-night", current.nightLight ? "1" : "0");
        root.setAttribute("data-contrast", current.contrast ? "1" : "0");
        root.setAttribute("data-dock", current.dockHide ? "hide" : "show");
        root.setAttribute("data-icons", current.iconSize === "small" ? "small" : "medium");
        root.setAttribute("data-motion", current.reduceMotion ? "reduce" : "full");
        var accents = {
          grove: ["#8fd0a8", "#102018"],
          blue: ["#7eb6ff", "#061018"],
          purple: ["#c4b5fd", "#140c22"],
          orange: ["#f0b36a", "#241406"]
        };
        var pair = accents[current.accent] || accents.grove;
        root.style.setProperty("--accent", pair[0]);
        root.style.setProperty("--accent-ink", pair[1]);
      }
      function save() {
        storage.setItem(KEY, JSON.stringify(current));
        apply();
        var _iterator18 = _createForOfIteratorHelper(listeners),
          _step18;
        try {
          for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
            var fn = _step18.value;
            fn(current);
          }
        } catch (err) {
          _iterator18.e(err);
        } finally {
          _iterator18.f();
        }
      }
      apply();
      if (normalized.migrated) save();
      return {
        get data() {
          return current;
        },
        update: function update(partial) {
          current = normalize(_objectSpread(_objectSpread({}, current), partial), current).current;
          save();
        },
        subscribe: function subscribe(fn) {
          listeners.add(fn);
          return function () {
            return listeners.delete(fn);
          };
        }
      };
    }
    __m.loadPrefs = loadPrefs;
    __m.WALLPAPERS = WALLPAPERS;
    __m.DEFAULT_PINNED = DEFAULT_PINNED;
    __m.DEFAULT_DESKTOP = DEFAULT_DESKTOP;
  })();

  /* native.js */
  (function () {
    function createNative() {
      var android = typeof window !== "undefined" ? window.Android : null;
      var isAndroid = !!(android && typeof android.getVersion === "function");
      function parse(text, fallback) {
        try {
          return JSON.parse(text || "");
        } catch (_err) {
          return fallback;
        }
      }
      return {
        isAndroid: isAndroid,
        version: function version() {
          try {
            return isAndroid ? android.getVersion() : "2.3.1";
          } catch (_err) {
            return "2.3.1";
          }
        },
        codename: function codename() {
          try {
            return isAndroid && android.getCodename ? android.getCodename() : "Betagrovic";
          } catch (_err) {
            return "Betagrovic";
          }
        },
        recoveryVersion: function recoveryVersion() {
          try {
            return isAndroid && android.getRecoveryVersion ? android.getRecoveryVersion() : "0";
          } catch (_err) {
            return "0";
          }
        },
        checkUpdates: function checkUpdates() {
          if (!isAndroid || !android.checkUpdates) return {
            ok: false
          };
          return parse(android.checkUpdates(), {
            ok: false
          });
        },
        startSystemUpdate: function startSystemUpdate() {
          if (isAndroid && android.startSystemUpdate) android.startSystemUpdate();
        },
        startRecoveryUpdate: function startRecoveryUpdate() {
          if (isAndroid && android.startRecoveryUpdate) android.startRecoveryUpdate();
        },
        listAndroidApps: function listAndroidApps() {
          if (!isAndroid || !android.listAndroidApps) return [];
          return parse(android.listAndroidApps(), []);
        },
        launchAndroidApp: function launchAndroidApp(pkg) {
          return isAndroid && android.launchAndroidApp ? android.launchAndroidApp(pkg) : false;
        },
        inspectApk: function inspectApk(path) {
          if (!isAndroid || !android.inspectApk) return {
            ok: false
          };
          return parse(android.inspectApk(path), {
            ok: false
          });
        },
        pickFiles: function pickFiles(dir) {
          if (isAndroid) android.pickFiles(dir || "/internal/Imported");
        },
        pickFolder: function pickFolder(dir) {
          if (isAndroid) android.pickFolder(dir || "/internal");
        },
        openBrowser: function openBrowser(url) {
          if (isAndroid) android.openBrowser(url || "");else if (typeof window !== "undefined") window.open(url || "https://duckduckgo.com/", "_blank");
        },
        setVolume: function setVolume(percent) {
          if (isAndroid) android.setVolume(percent);
        },
        setBrightness: function setBrightness(percent) {
          if (isAndroid) android.setBrightness(percent);
        },
        setWifi: function setWifi(on) {
          return isAndroid ? android.setWifi(!!on) : false;
        },
        setBluetooth: function setBluetooth(on) {
          return isAndroid ? android.setBluetooth(!!on) : false;
        },
        setTorch: function setTorch(on) {
          return isAndroid ? android.setTorch(!!on) : false;
        },
        setAutoRotate: function setAutoRotate(on) {
          if (isAndroid) android.setAutoRotate(!!on);
        },
        status: function status() {
          if (!isAndroid) return null;
          return parse(android.getStatus(), null);
        },
        sensors: function sensors() {
          if (!isAndroid) return null;
          return parse(android.getSensors(), null);
        },
        listDir: function listDir(path) {
          if (!isAndroid) return {
            ok: false,
            error: "нет устройства",
            entries: []
          };
          return parse(android.listDir(path || "/"), {
            ok: false,
            entries: []
          });
        },
        stat: function stat(path) {
          if (!isAndroid) return {
            ok: false
          };
          return parse(android.stat(path), {
            ok: false
          });
        },
        readText: function readText(path) {
          return isAndroid ? android.readText(path) || "" : "";
        },
        writeText: function writeText(path, text) {
          return isAndroid ? android.writeText(path, text || "") : false;
        },
        mkdir: function mkdir(path) {
          return isAndroid ? android.mkdir(path) : false;
        },
        remove: function remove(path) {
          return isAndroid ? android.remove(path) : false;
        },
        copy: function copy(from, to) {
          return isAndroid ? android.copy(from, to) : false;
        },
        move: function move(from, to) {
          return isAndroid ? android.move(from, to) : false;
        },
        scanImages: function scanImages() {
          if (!isAndroid) return [];
          return parse(android.scanImages(), []);
        },
        thumbUrl: function thumbUrl(path) {
          return isAndroid ? android.thumbUrl(path) || "" : "";
        },
        fileUrl: function fileUrl(path) {
          return isAndroid ? android.fileUrl(path) || "" : "";
        },
        httpGet: function httpGet(url) {
          return isAndroid ? android.httpGet(url) || "" : "";
        },
        httpDownload: function httpDownload(url, dest) {
          return isAndroid ? android.httpDownload(url, dest) || "" : "";
        },
        reboot: function reboot(recovery) {
          return isAndroid ? android.reboot(!!recovery) : false;
        },
        powerOff: function powerOff() {
          return isAndroid ? android.powerOff() : false;
        },
        inspectGrv: function inspectGrv(path) {
          return isAndroid ? parse(android.inspectGrv(path), {
            ok: false
          }) : {
            ok: false
          };
        },
        installGrv: function installGrv(path) {
          return isAndroid ? parse(android.installGrv(path), {
            ok: false
          }) : {
            ok: false
          };
        },
        buildGrv: function buildGrv(zipPath, outPath) {
          return isAndroid ? parse(android.buildGrv(zipPath, outPath || ""), {
            ok: false
          }) : {
            ok: false
          };
        },
        listInstalledGrv: function listInstalledGrv() {
          return isAndroid ? parse(android.listInstalledGrv(), []) : [];
        },
        readGrvApp: function readGrvApp(id) {
          return isAndroid ? parse(android.readGrvApp(id), {
            ok: false
          }) : {
            ok: false
          };
        },
        pickWallpaper: function pickWallpaper() {
          if (isAndroid) android.pickWallpaper();
        },
        pickZip: function pickZip() {
          if (isAndroid) android.pickZip();
        },
        pickApk: function pickApk() {
          if (isAndroid) android.pickApk();
        },
        installApk: function installApk(path) {
          if (isAndroid) android.installApk(path);
        },
        sha256File: function sha256File(path) {
          return isAndroid ? android.sha256File(path) || "" : "";
        },
        installSystemUpdate: function installSystemUpdate(path) {
          return isAndroid ? android.installSystemUpdate(path) || "" : "";
        },
        execCommand: function execCommand(command) {
          return isAndroid ? android.execCommand(command) || "" : "";
        },
        runPython: function runPython(pathOrCode, isCode) {
          return isAndroid ? android.runPython(pathOrCode || "", !!isCode) || "" : "";
        },
        importUrl: function importUrl(fileName) {
          return this.fileUrl(fileName);
        },
        readImportText: function readImportText(fileName) {
          return this.readText(fileName);
        },
        deleteImport: function deleteImport() {},
        clearImports: function clearImports() {},
        cancelImport: function cancelImport() {},
        readHead: function readHead() {
          return "";
        },
        saveImport: function saveImport() {},
        inspectImport: function inspectImport() {},
        installStagedApk: function installStagedApk() {}
      };
    }
    __m.createNative = createNative;
  })();

  /* python.js */
  (function () {
    function runPython(source) {
      var text = String(source || "").replace(/\r\n/g, "\n");
      var lines = text.split("\n");
      var env = {
        vars: Object.create(null),
        funcs: Object.create(null),
        out: []
      };
      env.vars.True = true;
      env.vars.False = false;
      env.vars.None = null;
      function fail(message) {
        throw new Error(message);
      }
      function truthy(value) {
        if (value == null || value === false) return false;
        if (value === 0 || value === "") return false;
        if (Array.isArray(value) && !value.length) return false;
        return true;
      }
      function toStr(value) {
        if (value == null) return "None";
        if (value === true) return "True";
        if (value === false) return "False";
        if (Array.isArray(value)) return "[" + value.map(toStr).join(", ") + "]";
        return String(value);
      }
      function tokenize(expr) {
        var tokens = [];
        var i = 0;
        while (i < expr.length) {
          var ch = expr[i];
          if (ch === " " || ch === "\t") {
            i += 1;
            continue;
          }
          if (ch === "'" || ch === '"') {
            var s = "";
            var q = ch;
            i += 1;
            while (i < expr.length && expr[i] !== q) {
              if (expr[i] === "\\" && i + 1 < expr.length) {
                s += expr[i + 1];
                i += 2;
              } else {
                s += expr[i];
                i += 1;
              }
            }
            i += 1;
            tokens.push({
              t: "str",
              v: s
            });
            continue;
          }
          if (/[0-9]/.test(ch) || ch === "." && /[0-9]/.test(expr[i + 1] || "")) {
            var n = ch;
            i += 1;
            while (i < expr.length && /[0-9.]/.test(expr[i])) {
              n += expr[i];
              i += 1;
            }
            tokens.push({
              t: "num",
              v: Number(n)
            });
            continue;
          }
          if (/[A-Za-z_]/.test(ch)) {
            var name = ch;
            i += 1;
            while (i < expr.length && /[A-Za-z0-9_]/.test(expr[i])) {
              name += expr[i];
              i += 1;
            }
            tokens.push({
              t: "name",
              v: name
            });
            continue;
          }
          var two = expr.slice(i, i + 2);
          if (["==", "!=", "<=", ">=", "//", "**"].includes(two)) {
            tokens.push({
              t: "op",
              v: two
            });
            i += 2;
            continue;
          }
          tokens.push({
            t: "op",
            v: ch
          });
          i += 1;
        }
        return tokens;
      }
      function parseExpr(tokens) {
        var p = 0;
        function peek() {
          return tokens[p];
        }
        function eat(v) {
          var tok = tokens[p];
          if (!tok || v && tok.v !== v && tok.t !== v) fail("Python: ожидалось " + v);
          p += 1;
          return tok;
        }
        function parsePrimary() {
          var tok = peek();
          if (!tok) fail("Python: пустое выражение");
          if (tok.t === "num" || tok.t === "str") {
            p += 1;
            return tok.v;
          }
          if (tok.t === "name") {
            p += 1;
            if (peek() && peek().v === "(") {
              eat("(");
              var args = [];
              if (peek() && peek().v !== ")") {
                args.push(parseOr());
                while (peek() && peek().v === ",") {
                  eat(",");
                  args.push(parseOr());
                }
              }
              eat(")");
              return call(tok.v, args);
            }
            if (peek() && peek().v === "[") {
              eat("[");
              var index = parseOr();
              eat("]");
              var base = env.vars[tok.v];
              return base[index];
            }
            if (!(tok.v in env.vars) && !(tok.v in env.funcs)) fail("Python: имя " + tok.v + " не определено");
            return tok.v in env.vars ? env.vars[tok.v] : env.funcs[tok.v];
          }
          if (tok.v === "(") {
            eat("(");
            var _value2 = parseOr();
            eat(")");
            return _value2;
          }
          if (tok.v === "[") {
            eat("[");
            var items = [];
            if (peek() && peek().v !== "]") {
              items.push(parseOr());
              while (peek() && peek().v === ",") {
                eat(",");
                if (peek() && peek().v !== "]") items.push(parseOr());
              }
            }
            eat("]");
            return items;
          }
          if (tok.v === "-") {
            eat("-");
            return -Number(parsePrimary());
          }
          if (tok.v === "+") {
            eat("+");
            return Number(parsePrimary());
          }
          fail("Python: непонятное выражение");
        }
        function parseMul() {
          var left = parsePrimary();
          while (peek() && ["*", "/", "//", "%", "**"].includes(peek().v)) {
            var op = eat().v;
            var right = parsePrimary();
            if (op === "*") left = typeof left === "string" ? left.repeat(right) : left * right;else if (op === "/") left = left / right;else if (op === "//") left = Math.floor(left / right);else if (op === "%") left = left % right;else left = Math.pow(left, right);
          }
          return left;
        }
        function parseAdd() {
          var left = parseMul();
          while (peek() && (peek().v === "+" || peek().v === "-")) {
            var op = eat().v;
            var right = parseMul();
            left = op === "+" ? typeof left === "string" || typeof right === "string" ? String(left) + String(right) : left + right : left - right;
          }
          return left;
        }
        function parseCmp() {
          var left = parseAdd();
          while (peek() && ["==", "!=", "<", ">", "<=", ">="].includes(peek().v)) {
            var op = eat().v;
            var right = parseAdd();
            if (op === "==") left = left === right;else if (op === "!=") left = left !== right;else if (op === "<") left = left < right;else if (op === ">") left = left > right;else if (op === "<=") left = left <= right;else left = left >= right;
          }
          return left;
        }
        function parseNot() {
          if (peek() && peek().t === "name" && peek().v === "not") {
            eat();
            return !truthy(parseNot());
          }
          return parseCmp();
        }
        function parseAnd() {
          var left = parseNot();
          while (peek() && peek().t === "name" && peek().v === "and") {
            eat();
            left = truthy(left) ? parseNot() : left;
          }
          return left;
        }
        function parseOr() {
          var left = parseAnd();
          while (peek() && peek().t === "name" && peek().v === "or") {
            eat();
            left = truthy(left) ? left : parseAnd();
          }
          return left;
        }
        var value = parseOr();
        return value;
      }
      function evalExpr(expr) {
        return parseExpr(tokenize(expr));
      }
      function call(name, args) {
        if (name === "print") {
          env.out.push(args.map(toStr).join(" "));
          return null;
        }
        if (name === "len") return args[0] == null ? 0 : args[0].length;
        if (name === "range") {
          var start = 0;
          var stop = 0;
          var step = 1;
          if (args.length === 1) stop = args[0];else {
            start = args[0];
            stop = args[1];
            if (args.length > 2) step = args[2];
          }
          var out = [];
          if (step === 0) fail("range() step cannot be zero");
          if (step > 0) for (var i = start; i < stop; i += step) out.push(i);else for (var _i9 = start; _i9 > stop; _i9 += step) out.push(_i9);
          return out;
        }
        if (name === "int") return parseInt(args[0], 10);
        if (name === "float") return Number(args[0]);
        if (name === "str") return toStr(args[0]);
        if (name === "abs") return Math.abs(args[0]);
        if (name === "min") return Math.min.apply(null, args);
        if (name === "max") return Math.max.apply(null, args);
        if (name === "sum") return (args[0] || []).reduce(function (a, b) {
          return a + b;
        }, 0);
        if (name === "list") return Array.isArray(args[0]) ? args[0].slice() : String(args[0] || "").split("");
        if (env.funcs[name]) {
          var fn = env.funcs[name];
          var saved = {};
          fn.args.forEach(function (arg, i) {
            saved[arg] = env.vars[arg];
            env.vars[arg] = args[i];
          });
          var result = null;
          try {
            result = execBlock(fn.body);
          } catch (err) {
            if (err && err._return) result = err.value;else throw err;
          }
          fn.args.forEach(function (arg) {
            if (saved[arg] === undefined) delete env.vars[arg];else env.vars[arg] = saved[arg];
          });
          return result;
        }
        fail("Python: функция " + name + " не найдена");
      }
      function indentOf(line) {
        var m = line.match(/^[ \t]*/);
        return m ? m[0].replace(/\t/g, "    ").length : 0;
      }
      function collectBlock(start, baseIndent) {
        var body = [];
        var i = start;
        while (i < lines.length) {
          var raw = lines[i];
          if (!raw.trim() || raw.trim().startsWith("#")) {
            i += 1;
            continue;
          }
          if (indentOf(raw) <= baseIndent) break;
          body.push(raw);
          i += 1;
        }
        return {
          body: body,
          next: i
        };
      }
      function execBlock(blockLines) {
        var i = 0;
        while (i < blockLines.length) {
          var raw = blockLines[i];
          var line = raw.trim();
          if (!line || line.startsWith("#")) {
            i += 1;
            continue;
          }
          var ind = indentOf(raw);
          if (line.startsWith("def ")) {
            var m = line.match(/^def\s+([A-Za-z_][A-Za-z0-9_]*)\s*\((.*)\)\s*:$/);
            if (!m) fail("Python: неверное объявление функции");
            var block = collectBlock(i + 1, ind);
            env.funcs[m[1]] = {
              args: m[2].split(",").map(function (s) {
                return s.trim();
              }).filter(Boolean),
              body: block.body
            };
            i = block.next;
            continue;
          }
          if (line.startsWith("if ")) {
            var branches = [];
            var cursor = i;
            while (cursor < blockLines.length) {
              var cur = blockLines[cursor].trim();
              var curInd = indentOf(blockLines[cursor]);
              if (curInd !== ind) break;
              if (cur.startsWith("if ") || cur.startsWith("elif ") || cur === "else:") {
                var cond = cur === "else:" ? "True" : cur.replace(/^elif |^if /, "").replace(/:$/, "");
                var _block = collectBlock(cursor + 1, ind);
                branches.push({
                  cond: cond,
                  body: _block.body
                });
                cursor = _block.next;
                if (cur === "else:") break;
                continue;
              }
              break;
            }
            for (var _i0 = 0, _branches = branches; _i0 < _branches.length; _i0++) {
              var branch = _branches[_i0];
              if (truthy(evalExpr(branch.cond))) {
                execBlock(branch.body);
                break;
              }
            }
            i = cursor;
            continue;
          }
          if (line.startsWith("while ")) {
            var _cond = line.replace(/^while /, "").replace(/:$/, "");
            var _block2 = collectBlock(i + 1, ind);
            var guard = 0;
            while (truthy(evalExpr(_cond))) {
              execBlock(_block2.body);
              guard += 1;
              if (guard > 100000) fail("Python: слишком долгий цикл");
            }
            i = _block2.next;
            continue;
          }
          if (line.startsWith("for ")) {
            var _m = line.match(/^for\s+([A-Za-z_][A-Za-z0-9_]*)\s+in\s+(.+):$/);
            if (!_m) fail("Python: неверный цикл for");
            var _block3 = collectBlock(i + 1, ind);
            var seq = evalExpr(_m[2]);
            var list = Array.isArray(seq) ? seq : String(seq).split("");
            var _iterator19 = _createForOfIteratorHelper(list),
              _step19;
            try {
              for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
                var item = _step19.value;
                env.vars[_m[1]] = item;
                execBlock(_block3.body);
              }
            } catch (err) {
              _iterator19.e(err);
            } finally {
              _iterator19.f();
            }
            i = _block3.next;
            continue;
          }
          if (line.startsWith("return")) {
            var err = new Error("return");
            err._return = true;
            err.value = line === "return" ? null : evalExpr(line.slice(6).trim());
            throw err;
          }
          var assign = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+)$/);
          if (assign && !line.startsWith("print")) {
            env.vars[assign[1]] = evalExpr(assign[2]);
            i += 1;
            continue;
          }
          evalExpr(line);
          i += 1;
        }
        return null;
      }
      try {
        execBlock(lines);
        return {
          ok: true,
          stdout: env.out.join("\n") + (env.out.length ? "\n" : "")
        };
      } catch (err) {
        return {
          ok: false,
          stdout: env.out.join("\n") + (env.out.length ? "\n" : ""),
          stderr: (err && err.message ? err.message : String(err)) + "\n"
        };
      }
    }
    __m.runPython = runPython;
  })();

  /* shell.js */
  (function () {
    var basename = __m.basename;
    var dirname = __m.dirname;
    var formatBytes = __m.formatBytes;
    var join = __m.join;
    var resolve = __m.resolve;
    var runPython = __m.runPython;
    var ALIASES = {
      ls: "Get-ChildItem",
      dir: "Get-ChildItem",
      gci: "Get-ChildItem",
      cd: "Set-Location",
      chdir: "Set-Location",
      sl: "Set-Location",
      pwd: "Get-Location",
      gl: "Get-Location",
      mkdir: "New-Item",
      md: "New-Item",
      ni: "New-Item",
      touch: "New-Item",
      rm: "Remove-Item",
      del: "Remove-Item",
      ri: "Remove-Item",
      rd: "Remove-Item",
      cp: "Copy-Item",
      copy: "Copy-Item",
      mv: "Move-Item",
      move: "Move-Item",
      ren: "Rename-Item",
      cat: "Get-Content",
      gc: "Get-Content",
      type: "Get-Content",
      sc: "Set-Content",
      ac: "Add-Content",
      echo: "Write-Output",
      write: "Write-Output",
      cls: "Clear-Host",
      clear: "Clear-Host",
      ps: "Get-Process",
      kill: "Stop-Process",
      history: "Get-History",
      help: "Get-Help",
      man: "Get-Help",
      reboot: "Restart-Computer",
      poweroff: "Stop-Computer",
      curl: "Invoke-WebRequest",
      wget: "Invoke-WebRequest",
      iwr: "Invoke-WebRequest",
      ping: "Test-Connection",
      df: "Get-StorageInfo",
      du: "Get-StorageInfo",
      neofetch: "Get-ComputerInfo",
      uname: "Get-ComputerInfo",
      date: "Get-Date",
      uptime: "Get-Uptime",
      grep: "Select-String",
      sort: "Sort-Object",
      wc: "Measure-Object",
      head: "Select-Object",
      tail: "Select-Object",
      ft: "Format-Table",
      fl: "Format-List",
      env: "Get-ChildItem",
      export: "Set-Variable",
      which: "Get-Command",
      "check-update": "Get-GroveUpdate",
      "update-system": "Update-GroveOS",
      "dev-options": "Start-GroveDev",
      import: "Import-GroveFile",
      python: "Invoke-GrovePython",
      py: "Invoke-GrovePython",
      "install-python": "Install-GrovePython",
      start: "Start-Process"
    };
    var CMDLETS = ["Get-ChildItem", "Set-Location", "Get-Location", "New-Item", "Remove-Item", "Copy-Item", "Move-Item", "Rename-Item", "Get-Content", "Set-Content", "Add-Content", "Out-File", "Test-Path", "Get-ItemProperty", "Get-PSDrive", "Clear-Content", "Select-String", "Sort-Object", "Measure-Object", "Select-Object", "Format-Table", "Format-List", "ConvertTo-Json", "ConvertFrom-Json", "Write-Output", "Write-Host", "Get-Process", "Stop-Process", "Get-ComputerInfo", "Get-SystemInfo", "Get-SensorInfo", "Get-Date", "Get-Uptime", "Get-StorageInfo", "Get-Variable", "Set-Variable", "Get-Command", "Get-Alias", "Get-History", "Clear-Host", "Restart-Computer", "Stop-Computer", "Set-NetAdapter", "Set-AudioVolume", "Start-GroveDev", "Install-GrovePackage", "Import-GroveFile", "Invoke-WebRequest", "Invoke-RestMethod", "Test-Connection", "Resolve-DnsName", "Get-GroveUpdate", "Update-GroveOS", "ForEach-Object", "Where-Object", "Invoke-GrovePython", "Install-GrovePython", "Start-Process", "Save-WebFile", "Get-Help"];
    var UPDATE_URLS = ["https://vmrcompany.github.io/grove-os/version.json", "http://vmrcompany.github.io/grove-os/version.json", "https://grove-os.mineholde.pro/version.json", "http://grove-os.mineholde.pro/version.json"];
    var HELP_TEXT = ["Grove PowerShell — справка", "", "help                 список команд", "help download        скачать файл из интернета", "help python          запуск Python", "help update          обновление Grove OS", "help files           файлы и диски", "", "Скачать файл:", "  Invoke-WebRequest https://example.com/file.bin -OutFile /internal/Download/file.bin", "  curl https://example.com/app.grv -OutFile /internal/Download/app.grv", "  Import-GroveFile https://example.com/script.py", "", "Python:", "  Install-GrovePython", "  python /internal/Download/script.py", "  python -c \"print(2+2)\"", "", "Обновление:", "  Get-GroveUpdate", "  Update-GroveOS", "", "Утилиты:", "  Start-Process /internal/Download/tool", "  Get-Command", ""].join("\n");
    function ok(stdout) {
      return {
        code: 0,
        stdout: stdout || "",
        stderr: ""
      };
    }
    function fail(code, message) {
      return {
        code: code,
        stdout: "",
        stderr: message.endsWith("\n") ? message : message + "\n"
      };
    }
    function splitPipeline(line) {
      var parts = [];
      var buf = "";
      var quote = null;
      for (var i = 0; i < line.length; i++) {
        var ch = line[i];
        if (quote) {
          buf += ch;
          if (ch === quote) quote = null;
          continue;
        }
        if (ch === "'" || ch === '"') {
          quote = ch;
          buf += ch;
          continue;
        }
        if (ch === "|") {
          parts.push(buf.trim());
          buf = "";
          continue;
        }
        buf += ch;
      }
      parts.push(buf.trim());
      return parts.filter(Boolean);
    }
    function tokenize(text) {
      var tokens = [];
      var i = 0;
      while (i < text.length) {
        var ch = text[i];
        if (ch === " " || ch === "\t") {
          i++;
          continue;
        }
        if (ch === "'" || ch === '"') {
          var q = ch;
          i++;
          var _v = "";
          while (i < text.length && text[i] !== q) {
            _v += text[i];
            i++;
          }
          if (text[i] === q) i++;
          tokens.push(_v);
          continue;
        }
        var v = "";
        while (i < text.length && text[i] !== " " && text[i] !== "\t") {
          v += text[i];
          i++;
        }
        tokens.push(v);
      }
      return tokens;
    }
    function expandVars(value, vars) {
      return String(value).replace(/\$([A-Za-z_][A-Za-z0-9_]*)/g, function (_, name) {
        var key = Object.keys(vars).find(function (k) {
          return k.toLowerCase() === name.toLowerCase();
        });
        return key ? String(vars[key]) : "";
      });
    }
    function createShell(_ref5) {
      var fs = _ref5.fs,
        packages = _ref5.packages,
        getUser = _ref5.getUser,
        _ref5$host = _ref5.host,
        host = _ref5$host === void 0 ? {} : _ref5$host,
        native = _ref5.native;
      var state = {
        cwd: "/internal",
        history: [],
        env: {
          USER: "user",
          HOME: "/home/user",
          PWD: "/internal"
        },
        vars: {
          PSVersionTable: "GrovePowerShell 2.0"
        }
      };
      function userName() {
        var value = getUser ? getUser() : "user";
        return /^[a-z_][a-z0-9_-]{0,31}$/.test(value) ? value : "user";
      }
      function prompt() {
        return "PS ".concat(state.cwd, "> ");
      }
      function nativeList(path) {
        if (native && native.isAndroid) return native.listDir(path);
        var listed = fs.list(path === "/internal" ? "/home/user" : path);
        if (!listed.ok) return listed;
        return {
          ok: true,
          entries: listed.entries.map(function (e) {
            return _objectSpread(_objectSpread({}, e), {}, {
              path: join(path, e.name)
            });
          })
        };
      }
      function resolveNative(input) {
        if (!input || input === ".") return state.cwd;
        if (input === "~") return "/internal";
        if (input.startsWith("/")) return input;
        if (state.cwd === "/") return "/" + input;
        return (state.cwd === "/" ? "" : state.cwd) + "/" + input;
      }
      function readAny(path) {
        if (native && native.isAndroid && (path.startsWith("/internal") || path.startsWith("/sdcard-ext") || path.startsWith("/"))) {
          var text = native.readText(path);
          if (text) return {
            ok: true,
            text: text
          };
        }
        return fs.readText(resolve(state.cwd, path));
      }
      function asRows(text) {
        return String(text || "").split(/\r?\n/).filter(function (line, idx, arr) {
          return !(idx === arr.length - 1 && line === "");
        });
      }
      function execCmdlet(name, args, stdin) {
        var cmd = name;
        var lower = cmd.toLowerCase();
        if (lower === "foreach-object" || lower === "%") {
          var script = args.join(" ").replace(/^\{|\}$/g, "");
          var rows = asRows(stdin);
          return ok(rows.map(function (row) {
            return script.replace(/\$_/g, row);
          }).join("\n") + (rows.length ? "\n" : ""));
        }
        if (lower === "where-object" || lower === "?") {
          var expr = args.join(" ");
          var _rows = asRows(stdin).filter(function (row) {
            if (expr.includes("-like") || expr.includes("-match")) {
              var m = expr.split(/-like|-match/)[1];
              var needle = (m || "").replace(/['"*]/g, "").trim();
              return row.toLowerCase().includes(needle.toLowerCase());
            }
            return row.toLowerCase().includes(expr.replace(/[{}$_]/g, "").trim().toLowerCase());
          });
          return ok(_rows.join("\n") + (_rows.length ? "\n" : ""));
        }
        switch (cmd.toLowerCase()) {
          case "get-childitem":
            {
              if (args[0] && /^env:?$/i.test(args[0])) {
                return ok(Object.keys(state.env).map(function (k) {
                  return "".concat(k, "=").concat(state.env[k]);
                }).join("\n") + "\n");
              }
              var target = resolveNative(args[0] || state.cwd);
              var listed = nativeList(target);
              if (!listed.ok) return fail(1, listed.error || "путь не найден");
              var lines = listed.entries.map(function (e) {
                return "".concat(e.type === "dir" ? "d" : "-", "  ").concat(String(e.size || 0).padStart(10), "  ").concat(e.name);
              });
              return ok(lines.join("\n") + (lines.length ? "\n" : ""));
            }
          case "set-location":
            {
              var next = resolveNative(args[0] || "/internal");
              var _listed = nativeList(next);
              if (!_listed.ok && next !== "/") return fail(1, "Set-Location: путь не найден");
              state.cwd = next;
              state.env.PWD = next;
              return ok("");
            }
          case "get-location":
            return ok(state.cwd + "\n");
          case "new-item":
            {
              var _target = resolveNative(args[args.length - 1] || "новый");
              if (native && native.isAndroid) {
                if (args.includes("-ItemType") && args.includes("Directory") || !/\.[A-Za-z0-9]+$/.test(basename(_target))) native.mkdir(_target);else native.writeText(_target, "");
                return ok("");
              }
              fs.mkdirp(dirname(_target));
              fs.writeText(_target, "");
              return ok("");
            }
          case "remove-item":
            {
              var _target2 = resolveNative(args.filter(function (a) {
                return !a.startsWith("-");
              }).pop());
              if (native && native.isAndroid) native.remove(_target2);else fs.rm(_target2, {
                recursive: true,
                force: true
              });
              return ok("");
            }
          case "copy-item":
            {
              var paths = args.filter(function (a) {
                return !a.startsWith("-");
              });
              if (paths.length < 2) return fail(2, "Copy-Item: нужны пути");
              if (native && native.isAndroid) native.copy(resolveNative(paths[0]), resolveNative(paths[1]));else fs.cp(resolve(state.cwd, paths[0]), resolve(state.cwd, paths[1]), {
                recursive: true
              });
              return ok("");
            }
          case "move-item":
            {
              var _paths = args.filter(function (a) {
                return !a.startsWith("-");
              });
              if (native && native.isAndroid) native.move(resolveNative(_paths[0]), resolveNative(_paths[1]));else fs.mv(resolve(state.cwd, _paths[0]), resolve(state.cwd, _paths[1]));
              return ok("");
            }
          case "rename-item":
            {
              var _paths2 = args.filter(function (a) {
                return !a.startsWith("-");
              });
              var from = resolveNative(_paths2[0]);
              var to = join(dirname(from), _paths2[1]);
              if (native && native.isAndroid) native.move(from, to);else fs.mv(from, to);
              return ok("");
            }
          case "get-content":
            {
              var _target3 = resolveNative(args[0]);
              var text = readAny(_target3);
              return text.ok ? ok(text.text.endsWith("\n") ? text.text : text.text + "\n") : fail(1, text.error || "не прочитан");
            }
          case "set-content":
          case "out-file":
            {
              var _target4 = resolveNative(args[0]);
              var body = args.slice(1).join(" ") || stdin;
              if (native && native.isAndroid) native.writeText(_target4, body);else fs.writeText(_target4, body);
              return ok("");
            }
          case "add-content":
            {
              var _target5 = resolveNative(args[0]);
              var prev = readAny(_target5);
              var _body = (prev.ok ? prev.text : "") + (args.slice(1).join(" ") || stdin);
              if (native && native.isAndroid) native.writeText(_target5, _body);else fs.writeText(_target5, _body);
              return ok("");
            }
          case "clear-content":
            {
              var _target6 = resolveNative(args[0]);
              if (native && native.isAndroid) native.writeText(_target6, "");else fs.writeText(_target6, "");
              return ok("");
            }
          case "test-path":
            {
              var _target7 = resolveNative(args[0]);
              if (native && native.isAndroid) return ok((native.stat(_target7).ok ? "True" : "False") + "\n");
              return ok((fs.exists(_target7) ? "True" : "False") + "\n");
            }
          case "get-itemproperty":
            {
              var _target8 = resolveNative(args[0]);
              if (native && native.isAndroid) return ok(JSON.stringify(native.stat(_target8), null, 2) + "\n");
              return ok(JSON.stringify(fs.stat(_target8), null, 2) + "\n");
            }
          case "get-psdrive":
            {
              var status = native && native.status ? native.status() : null;
              var _text2 = "Name  Root\n----  ----\nC     /internal  Внутренняя память\n";
              if (status && status.sdcard) _text2 += "D     /sdcard-ext  SD-карта\n";
              _text2 += "Home  /home/user\n";
              return ok(_text2);
            }
          case "select-string":
            {
              var pattern = args[0] || "";
              var _rows2 = asRows(stdin || (args[1] ? readAny(resolveNative(args[1])).text : ""));
              var hit = _rows2.filter(function (row) {
                return row.toLowerCase().includes(pattern.toLowerCase());
              });
              return ok(hit.join("\n") + (hit.length ? "\n" : ""));
            }
          case "sort-object":
            {
              var _rows3 = asRows(stdin).slice().sort(function (a, b) {
                return a.localeCompare(b, "ru");
              });
              return ok(_rows3.join("\n") + (_rows3.length ? "\n" : ""));
            }
          case "measure-object":
            {
              var _text3 = stdin || "";
              var _lines = asRows(_text3).length;
              var words = _text3.trim() ? _text3.trim().split(/\s+/).length : 0;
              return ok("Lines Words Characters\n".concat(_lines, " ").concat(words, " ").concat(_text3.length, "\n"));
            }
          case "select-object":
            {
              var n = 10;
              var tail = false;
              for (var i = 0; i < args.length; i++) {
                if (/^-first$/i.test(args[i]) || args[i] === "-Head") n = Number(args[i + 1] || 10);
                if (/^-last$/i.test(args[i]) || args[i] === "-Tail") {
                  tail = true;
                  n = Number(args[i + 1] || 10);
                }
                if (/^-\d+$/.test(args[i])) n = Number(args[i].slice(1));
              }
              var _rows4 = asRows(stdin);
              var slice = tail ? _rows4.slice(-n) : _rows4.slice(0, n);
              return ok(slice.join("\n") + (slice.length ? "\n" : ""));
            }
          case "format-table":
          case "format-list":
            return ok(stdin || "");
          case "convertto-json":
            return ok(JSON.stringify(asRows(stdin), null, 2) + "\n");
          case "convertfrom-json":
            try {
              return ok(JSON.stringify(JSON.parse(stdin || args.join(" ")), null, 2) + "\n");
            } catch (e) {
              return fail(1, "ConvertFrom-Json: неверный JSON");
            }
          case "write-output":
          case "write-host":
            return ok((args.join(" ") || stdin) + "\n");
          case "get-process":
            {
              var _rows5 = host.listWindows ? host.listWindows() : [];
              return ok(_rows5.map(function (r) {
                return "".concat(r.pid, "\t").concat(r.app, "\t").concat(r.title);
              }).join("\n") + (_rows5.length ? "\n" : "нет окон\n"));
            }
          case "stop-process":
            return ok("Окна Grove закрываются кнопкой Назад или крестиком.\n");
          case "get-computerinfo":
          case "get-systeminfo":
            {
              var st = native && native.status ? native.status() : {};
              return ok(["Grove OS 2.0", "\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E: ".concat(st && st.model || "grove"), "Android: ".concat(st && st.release || "web", " / SDK ").concat(st && st.sdk || "-"), "\u042D\u043A\u0440\u0430\u043D: ".concat(st && st.width || "?", "x").concat(st && st.height || "?"), "\u041E\u0417\u0423: \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E ".concat(st && st.ramFree || "?", " \u041C\u0411 \u0438\u0437 ").concat(st && st.ramTotal || "?"), "\u0411\u0430\u0442\u0430\u0440\u0435\u044F: ".concat(st && st.battery || "?", "%")].join("\n") + "\n");
            }
          case "get-sensorinfo":
            {
              var data = native && native.sensors ? native.sensors() : native && native.status ? native.status() : {};
              return ok(JSON.stringify(data, null, 2) + "\n");
            }
          case "get-date":
            return ok(new Date().toString() + "\n");
          case "get-uptime":
            {
              var up = host.uptime ? Math.floor(host.uptime()) : 0;
              return ok("up ".concat(Math.floor(up / 60), " \u043C\u0438\u043D ").concat(up % 60, " \u0441\n"));
            }
          case "get-storageinfo":
            {
              var _st = native && native.status ? native.status() : {};
              var internal = _st && _st.internal ? _st.internal : {};
              var _text4 = "internal  free ".concat(internal.free || "?", " / ").concat(internal.total || "?", "\n");
              if (_st && _st.sd) _text4 += "sdcard    free ".concat(_st.sd.free || "?", " / ").concat(_st.sd.total || "?", "\n");
              return ok(_text4);
            }
          case "get-variable":
            return ok(Object.keys(state.vars).map(function (k) {
              return "$".concat(k, "=").concat(state.vars[k]);
            }).join("\n") + "\n");
          case "set-variable":
            {
              var raw = args.join(" ");
              var eq = raw.indexOf("=");
              if (eq > 0) state.vars[raw.slice(0, eq).replace(/^\$/, "")] = raw.slice(eq + 1);else if (args[0]) state.vars[args[0].replace(/^\$/, "")] = args.slice(1).join(" ");
              return ok("");
            }
          case "get-help":
            {
              var topic = (args[0] || "").toLowerCase();
              if (topic === "download" || topic === "web") {
                return ok("Скачивание из интернета\nInvoke-WebRequest URL -OutFile путь\ncurl URL -OutFile путь\nwget URL -O путь\nImport-GroveFile URL\nInstall-GrovePackage путь.grv\n");
              }
              if (topic === "python") {
                return ok("Python\nInstall-GrovePython\npython script.py\npython -c \"print('Grove')\"\nСначала можно скачать скрипт: Import-GroveFile https://.../script.py\n");
              }
              if (topic === "update") {
                return ok("Обновление\nGet-GroveUpdate\nUpdate-GroveOS\nСистема сама предложит обновление, если на GitHub есть новая версия.\n");
              }
              if (topic === "files") {
                return ok("Файлы\nGet-ChildItem, Set-Location, Get-Content, Copy-Item, Move-Item, Remove-Item, Get-PSDrive\nДиски: /internal и /sdcard-ext\n");
              }
              return ok(HELP_TEXT + "\n" + CMDLETS.join("\n") + "\n");
            }
          case "get-command":
            {
              if (args[0] && args[0] !== "-Name") {
                var q = args[args.length - 1].toLowerCase();
                var _hit = CMDLETS.filter(function (c) {
                  return c.toLowerCase().includes(q);
                });
                return _hit.length ? ok(_hit.join("\n") + "\n") : fail(1, "команда не найдена");
              }
              return ok("Grove PowerShell\n" + CMDLETS.join("\n") + "\nАлиасы: ls dir cd pwd cat rm cp mv echo clear reboot help python curl\n");
            }
          case "get-alias":
            return ok(Object.keys(ALIASES).map(function (k) {
              return "".concat(k, " -> ").concat(ALIASES[k]);
            }).join("\n") + "\n");
          case "get-history":
            return ok(state.history.map(function (item, i) {
              return "".concat(i + 1, "  ").concat(item);
            }).join("\n") + (state.history.length ? "\n" : ""));
          case "clear-host":
            return {
              code: 0,
              stdout: "",
              stderr: "",
              clear: true
            };
          case "restart-computer":
            {
              var recovery = args.some(function (a) {
                return /^-recovery$/i.test(a);
              });
              if (native && native.reboot) native.reboot(recovery);else if (host.reboot) host.reboot();
              return ok(recovery ? "Перезагрузка в Grove Recovery...\n" : "Перезагрузка...\n");
            }
          case "stop-computer":
            if (native && native.powerOff) native.powerOff();else if (host.lock) host.lock();
            return ok("Выключение...\n");
          case "set-netadapter":
            {
              var wifi = args.find(function (a) {
                return /wifi/i.test(a);
              });
              var bt = args.find(function (a) {
                return /blue/i.test(a);
              });
              var on = !args.some(function (a) {
                return /off|disable|false|0/i.test(a);
              });
              if (wifi && native) native.setWifi(on);
              if (bt && native) native.setBluetooth(on);
              if (!wifi && !bt && native) native.setWifi(on);
              return ok("адаптер обновлён\n");
            }
          case "set-audiovolume":
            {
              var _n = Number(args[0] || 50);
              if (native) native.setVolume(_n);
              return ok("");
            }
          case "start-grovedev":
            if (host.openApp) host.openApp("developer");
            return ok("Developer Options\n");
          case "install-grovepackage":
            {
              var _target9 = resolveNative(args[0]);
              if (host.installGrv) host.installGrv(_target9);
              return ok("установка пакета\n");
            }
          case "import-grovefile":
            {
              var src = args[0];
              if (src && /^https?:\/\//i.test(src)) {
                var _name = src.split("/").pop().split("?")[0] || "download.bin";
                var dest = resolveNative("/internal/Download/" + _name);
                if (native && native.mkdir) native.mkdir("/internal/Download");
                var saved = native && native.httpDownload ? native.httpDownload(src, dest) : "";
                if (!saved) return fail(1, "не удалось скачать " + src);
                if (/\.py$/i.test(_name) && native.runPython) {
                  var ran = native.runPython(dest, false);
                  if (ran && ran.indexOf("GROVE_PY_SOURCE\n") === 0) {
                    var result = runPython(ran.slice("GROVE_PY_SOURCE\n".length));
                    return result.ok ? ok((result.stdout || "") + "скачано: " + dest + "\n") : fail(1, result.stderr || "ошибка Python");
                  }
                  return ok((ran || "") + "скачано: " + dest + "\n");
                }
                if (/\.grv$/i.test(_name) && host.installGrv) host.installGrv(dest);
                return ok("скачано: " + dest + "\n");
              }
              if (host.importFiles) host.importFiles(state.cwd);
              return ok("выбор файла\n");
            }
          case "invoke-webrequest":
          case "invoke-restmethod":
          case "save-webfile":
            {
              var url = args.find(function (a) {
                return /^https?:\/\//i.test(a);
              }) || args[0];
              if (!url) return fail(2, "нужен URL");
              var outIndex = args.findIndex(function (a) {
                return /^-OutFile$|^-O$/i.test(a);
              });
              var destArg = outIndex >= 0 ? args[outIndex + 1] : "";
              if (destArg || cmd.toLowerCase() === "save-webfile") {
                var _dest = resolveNative(destArg || "/internal/Download/" + (url.split("/").pop() || "download.bin"));
                if (native && native.mkdir) native.mkdir(dirname(_dest) === "/" ? "/internal/Download" : dirname(_dest));
                var _saved = native && native.httpDownload ? native.httpDownload(url, _dest) : "";
                return _saved ? ok("скачано: " + _dest + "\n") : fail(1, "загрузка не выполнена");
              }
              var _body2 = native && native.httpGet ? native.httpGet(url) : "";
              return _body2 ? ok(_body2 + (_body2.endsWith("\n") ? "" : "\n")) : fail(1, "запрос не выполнен");
            }
          case "install-grovepython":
            {
              if (native && native.mkdir) native.mkdir("/internal/GroveOS");
              var marker = native && native.writeText ? native.writeText("/internal/GroveOS/python.ready", "Grove Python 2.1\n") : true;
              return marker ? ok("Python готов. Команды: python script.py, python -c \"print(1+1)\"\n") : fail(1, "Python не установлен");
            }
          case "invoke-grovepython":
            {
              if (!args.length) return fail(2, "python: укажите файл или -c код");
              if (args[0] === "-c") {
                var _result = runPython(args.slice(1).join(" "));
                return _result.ok ? ok(_result.stdout || "") : fail(1, (_result.stdout || "") + (_result.stderr || ""));
              }
              var _target0 = resolveNative(args[0]);
              if (native && native.runPython) {
                var _ran = native.runPython(_target0, false);
                if (_ran && _ran.indexOf("GROVE_PY_SOURCE\n") === 0) {
                  var _result2 = runPython(_ran.slice("GROVE_PY_SOURCE\n".length));
                  return _result2.ok ? ok(_result2.stdout || "") : fail(1, (_result2.stdout || "") + (_result2.stderr || ""));
                }
                if (_ran) return ok(_ran.endsWith("\n") ? _ran : _ran + "\n");
              }
              var _text5 = readAny(_target0);
              if (!_text5.ok) return fail(1, "python: файл не найден");
              var _result3 = runPython(_text5.text);
              return _result3.ok ? ok(_result3.stdout || "") : fail(1, (_result3.stdout || "") + (_result3.stderr || ""));
            }
          case "start-process":
            {
              var _target1 = args[0];
              if (!_target1) return fail(2, "Start-Process: укажите файл");
              if (/^https?:\/\//i.test(_target1)) {
                var _name2 = _target1.split("/").pop() || "download.bin";
                var _dest2 = "/internal/Download/" + _name2;
                if (native && native.httpDownload) native.httpDownload(_target1, _dest2);
                return ok("скачано: " + _dest2 + "\n");
              }
              var path = resolveNative(_target1);
              if (/\.py$/i.test(path)) {
                var _text6 = readAny(path);
                if (!_text6.ok) return fail(1, "файл не найден");
                var _result4 = runPython(_text6.text);
                return _result4.ok ? ok(_result4.stdout || "") : fail(1, _result4.stderr || "ошибка Python");
              }
              if (/\.grv$/i.test(path) && host.installGrv) {
                host.installGrv(path);
                return ok("установка пакета\n");
              }
              if (native && native.execCommand) {
                var output = native.execCommand(path + " " + args.slice(1).join(" "));
                return ok(output || "");
              }
              return fail(1, "не удалось запустить");
            }
          case "test-connection":
            return ok("Ping ".concat(args[0] || "localhost", ": ").concat(native && native.status && native.status() && native.status().online ? "сеть есть" : "нет сети", "\n"));
          case "resolve-dnsname":
            return ok((args[0] || "") + "\n");
          case "get-groveupdate":
            {
              var _body3 = "";
              var _iterator20 = _createForOfIteratorHelper(UPDATE_URLS),
                _step20;
              try {
                for (_iterator20.s(); !(_step20 = _iterator20.n()).done;) {
                  var _url = _step20.value;
                  _body3 = native && native.httpGet ? native.httpGet(_url) : "";
                  if (_body3) break;
                }
              } catch (err) {
                _iterator20.e(err);
              } finally {
                _iterator20.f();
              }
              if (!_body3) return fail(1, "манифест обновлений недоступен");
              return ok(_body3 + (_body3.endsWith("\n") ? "" : "\n"));
            }
          case "update-groveos":
            {
              var _body4 = "";
              var _iterator21 = _createForOfIteratorHelper(UPDATE_URLS),
                _step21;
              try {
                for (_iterator21.s(); !(_step21 = _iterator21.n()).done;) {
                  var _url2 = _step21.value;
                  _body4 = native && native.httpGet ? native.httpGet(_url2) : "";
                  if (_body4) break;
                }
              } catch (err) {
                _iterator21.e(err);
              } finally {
                _iterator21.f();
              }
              if (!_body4) return fail(1, "не удалось получить version.json");
              var info;
              try {
                info = JSON.parse(_body4);
              } catch (_e) {
                return fail(1, "version.json повреждён");
              }
              var _dest3 = "/internal/GroveOS/update.apk";
              if (native && native.mkdir) native.mkdir("/internal/GroveOS");
              if (native && native.httpDownload && info.apk_url) native.httpDownload(info.apk_url, _dest3);
              var hash = native && native.sha256File ? native.sha256File(_dest3) : "";
              if (info.sha256 && hash && info.sha256.toLowerCase() !== hash.toLowerCase()) return fail(1, "SHA-256 не совпал");
              if (native && native.installSystemUpdate) native.installSystemUpdate(_dest3);else if (native && native.installApk) native.installApk(_dest3);
              return ok("\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 ".concat(info.version || "", " \u0441\u043A\u0430\u0447\u0430\u043D\u043E. \u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F.\n"));
            }
          default:
            {
              var pkg = packages.find ? packages.find(cmd) : null;
              if (pkg && packages.isInstalled(pkg.id) && host.openApp) {
                host.openApp(pkg.id, {});
                return ok("");
              }
              return fail(127, "".concat(name, ": \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430"));
            }
        }
      }
      function runSegment(segment, stdin) {
        var tokens = tokenize(segment).map(function (t) {
          return expandVars(t, state.vars);
        });
        if (!tokens.length) return ok(stdin || "");
        if (tokens[0].startsWith("$") && tokens[1] === "=") {
          state.vars[tokens[0].slice(1)] = tokens.slice(2).join(" ");
          return ok("");
        }
        var name = tokens[0];
        var alias = ALIASES[name.toLowerCase()];
        if (alias) name = alias;
        var pretty = CMDLETS.find(function (c) {
          return c.toLowerCase() === name.toLowerCase();
        }) || name;
        return execCmdlet(pretty, tokens.slice(1), stdin || "");
      }
      function run(line) {
        var trimmed = line.trim();
        if (trimmed) state.history.push(trimmed);
        var pipes = splitPipeline(line);
        var stdin = "";
        var result = ok("");
        for (var i = 0; i < pipes.length; i++) {
          result = runSegment(pipes[i], stdin);
          stdin = result.stdout;
          if (result.code !== 0) break;
        }
        return result;
      }
      function complete(line) {
        var bits = line.trimStart().split(/\s+/);
        var prefix = bits[bits.length - 1] || "";
        var pool = CMDLETS.concat(Object.keys(ALIASES));
        var matches = pool.filter(function (name) {
          return name.toLowerCase().startsWith(prefix.toLowerCase());
        });
        if (matches.length === 1) {
          var base = line.slice(0, line.length - prefix.length);
          return {
            line: base + matches[0] + " ",
            matches: matches
          };
        }
        return {
          line: line,
          matches: matches
        };
      }
      return {
        run: run,
        complete: complete,
        prompt: prompt,
        state: state
      };
    }
    __m.createShell = createShell;
  })();

  /* settings.js */
  (function () {
    var WALLPAPERS = __m.WALLPAPERS;
    var LANGUAGES = __m.LANGUAGES;
    var languageLabel = __m.languageLabel;
    var setLanguage = __m.setLanguage;
    var t = __m.t;
    function pages() {
      return [["system", t("system")], ["sound", t("sound")], ["network", t("network")], ["personalize", t("personalize")], ["apps", t("apps")], ["accounts", t("accounts")], ["time", t("time")], ["access", t("access")], ["privacy", t("privacy")], ["update", t("update")], ["about", t("about")]];
    }
    function mountSettings(container, api) {
      container.classList.add("app-settings");
      var nav = document.createElement("div");
      nav.className = "settings-nav";
      var pane = document.createElement("div");
      pane.className = "settings-pane";
      var current = "system";
      var search = document.createElement("input");
      search.type = "search";
      search.placeholder = t("findSetting");
      search.className = "settings-search";
      var _show = function show(id) {
        current = id;
        paintNav();
        var _iterator22 = _createForOfIteratorHelper(nav.querySelectorAll(".nav-btn")),
          _step22;
        try {
          for (_iterator22.s(); !(_step22 = _iterator22.n()).done;) {
            var btn = _step22.value;
            btn.classList.toggle("selected", btn.getAttribute("data-id") === id);
          }
        } catch (err) {
          _iterator22.e(err);
        } finally {
          _iterator22.f();
        }
        pane.replaceChildren();
        var page = document.createElement("div");
        page.className = "settings-page";
        var title = pages().find(function (item) {
          return item[0] === id;
        });
        page.append(heading(title ? title[1] : t("settings")));
        if (id === "system") systemPage(page, api, _show);else if (id === "sound") soundPage(page, api, _show);else if (id === "network") networkPage(page, api);else if (id === "personalize") personalPage(page, api, _show);else if (id === "apps") appsPage(page, api, _show);else if (id === "accounts") accountsPage(page, api);else if (id === "time") timePage(page, api, _show);else if (id === "access") accessPage(page, api, _show);else if (id === "privacy") privacyPage(page, api);else if (id === "update") updatePage(page, api, _show);else aboutPage(page, api);
        pane.append(page);
      };
      var paintNav = function paintNav() {
        var query = search.value.trim().toLowerCase();
        nav.replaceChildren();
        var rows = pages().filter(function (item) {
          return item[1].toLowerCase().indexOf(query) >= 0;
        });
        if (!rows.length) nav.append(note("Ничего не найдено."));
        var _iterator23 = _createForOfIteratorHelper(rows),
          _step23;
        try {
          var _loop3 = function _loop3() {
            var _step23$value = _slicedToArray(_step23.value, 2),
              id = _step23$value[0],
              label = _step23$value[1];
            var tab = button(label, "nav-btn", function () {
              return _show(id);
            });
            tab.setAttribute("data-id", id);
            if (id === current) tab.classList.add("selected");
            nav.append(tab);
          };
          for (_iterator23.s(); !(_step23 = _iterator23.n()).done;) {
            _loop3();
          }
        } catch (err) {
          _iterator23.e(err);
        } finally {
          _iterator23.f();
        }
      };
      search.addEventListener("input", paintNav);
      var side = document.createElement("div");
      side.className = "settings-side";
      side.append(search, nav);
      container.append(side, pane);
      paintNav();
      _show(current);
    }
    function systemPage(page, api, show) {
      var status = api.native.status();
      page.append(card(row("Разрешение экрана", "".concat(window.innerWidth, " \xD7 ").concat(window.innerHeight)), row("Масштаб", choice([100, 125, 150], api.prefs.data.scale, function (value) {
        api.prefs.update({
          scale: value
        });
        show("system");
      }, function (value) {
        return "".concat(value, "%");
      })), row("Ночной свет", switcher(api.prefs.data.nightLight, function (value) {
        api.prefs.update({
          nightLight: value
        });
        show("system");
      }))));
      page.append(heading("Уведомления"));
      page.append(card(row("Разрешить уведомления", switcher(api.prefs.data.notifyEnabled, function (value) {
        api.prefs.update({
          notifyEnabled: value
        });
        show("system");
      }))));
      page.append(heading("Питание"));
      var power = document.createElement("div");
      power.className = "choice-row";
      power.append(button("Сон", "btn", function () {
        return api.host.lock();
      }), button("Выход", "btn", function () {
        return api.host.lock();
      }), button("Перезагрузка", "btn", function () {
        return api.host.reboot();
      }));
      page.append(card(power));
      if (status && typeof status.battery === "number" && status.battery >= 0) {
        page.append(note("\u0411\u0430\u0442\u0430\u0440\u0435\u044F \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430: ".concat(status.battery, "%").concat(status.charging ? ", зарядка" : "", ".")));
      }
    }
    function soundPage(page, api, show) {
      var _api$prefs$data$volum;
      var slider = document.createElement("input");
      slider.type = "range";
      slider.min = "0";
      slider.max = "100";
      slider.value = String((_api$prefs$data$volum = api.prefs.data.volume) !== null && _api$prefs$data$volum !== void 0 ? _api$prefs$data$volum : 60);
      var label = document.createElement("span");
      label.textContent = "".concat(slider.value, "%");
      slider.addEventListener("input", function () {
        var value = Number(slider.value);
        label.textContent = "".concat(value, "%");
        api.prefs.update({
          volume: value
        });
        api.native.setVolume(value);
      });
      page.append(card(row("Громкость", label), slider));
      page.append(note("На устройстве Android ползунок меняет громкость мультимедиа системы."));
    }
    function networkPage(page, api) {
      var online = typeof navigator !== "undefined" && navigator.onLine;
      var status = api.native.status();
      var net = status ? status.online ? "Подключено" : "Нет доступа" : online ? "Подключено" : "Нет доступа";
      page.append(card(row("Состояние", net), row("Имя устройства", "grove")));
      page.append(note("Grove OS пользуется сетью устройства. Отдельный адаптер здесь не создаётся."));
    }
    function personalPage(page, api, show) {
      page.append(heading("Цвета"));
      var themes = document.createElement("div");
      themes.className = "choice-row";
      themes.append(button("Тёмная", api.prefs.data.theme === "dark" ? "btn primary" : "btn", function () {
        api.prefs.update({
          theme: "dark"
        });
        show("personalize");
      }), button("Светлая", api.prefs.data.theme === "light" ? "btn primary" : "btn", function () {
        api.prefs.update({
          theme: "light"
        });
        show("personalize");
      }));
      var accents = document.createElement("div");
      accents.className = "choice-row";
      var _loop4 = function _loop4() {
        var _arr$_i = _slicedToArray(_arr[_i1], 2),
          id = _arr$_i[0],
          label = _arr$_i[1];
        accents.append(button(label, api.prefs.data.accent === id ? "btn primary" : "btn", function () {
          api.prefs.update({
            accent: id
          });
          show("personalize");
        }));
      };
      for (var _i1 = 0, _arr = [["grove", "Зелёный"], ["blue", "Синий"], ["purple", "Лиловый"], ["orange", "Оранжевый"]]; _i1 < _arr.length; _i1++) {
        _loop4();
      }
      page.append(card(themes, accents));
      page.append(heading("Фон"));
      var walls = document.createElement("div");
      walls.className = "swatches";
      var _iterator24 = _createForOfIteratorHelper(WALLPAPERS),
        _step24;
      try {
        var _loop5 = function _loop5() {
          var _step24$value = _slicedToArray(_step24.value, 2),
            value = _step24$value[0],
            label = _step24$value[1];
          var sw = document.createElement("button");
          sw.type = "button";
          sw.className = "swatch wp-".concat(value).concat(api.prefs.data.wallpaper === value ? " selected" : "");
          sw.textContent = label;
          sw.addEventListener("click", function () {
            api.prefs.update({
              wallpaper: value
            });
            show("personalize");
          });
          walls.append(sw);
        };
        for (_iterator24.s(); !(_step24 = _iterator24.n()).done;) {
          _loop5();
        }
      } catch (err) {
        _iterator24.e(err);
      } finally {
        _iterator24.f();
      }
      page.append(walls);
      page.append(button("Выбрать обои из памяти устройства", "btn primary", function () {
        if (api.native.pickWallpaper) api.native.pickWallpaper();
      }));
      page.append(heading("Панель задач"));
      page.append(card(row("Автоматически скрывать", switcher(api.prefs.data.dockHide, function (value) {
        api.prefs.update({
          dockHide: value
        });
        show("personalize");
      })), row("Размер значков", choice(["medium", "small"], api.prefs.data.iconSize, function (value) {
        api.prefs.update({
          iconSize: value
        });
        show("personalize");
      }, function (value) {
        return value === "small" ? "Мелкие" : "Обычные";
      }))));
      page.append(note("Закрепление программ — правый клик по значку. Порядок на панели меняется перетаскиванием."));
    }
    function appsPage(page, api, show) {
      page.append(heading("Приложения по умолчанию"));
      var kinds = [["image", "Изображения"], ["audio", "Музыка"], ["text", "Текст"]];
      var box = document.createElement("div");
      box.className = "settings-stack";
      var _loop6 = function _loop6() {
        var _kinds$_i = _slicedToArray(_kinds[_i10], 2),
          key = _kinds$_i[0],
          label = _kinds$_i[1];
        var select = document.createElement("select");
        var _iterator25 = _createForOfIteratorHelper(api.packages.listInstalled()),
          _step25;
        try {
          for (_iterator25.s(); !(_step25 = _iterator25.n()).done;) {
            var pkg = _step25.value;
            var option = document.createElement("option");
            option.value = pkg.id;
            option.textContent = pkg.title;
            if (api.prefs.data.defaults[key] === pkg.id) option.selected = true;
            select.append(option);
          }
        } catch (err) {
          _iterator25.e(err);
        } finally {
          _iterator25.f();
        }
        select.addEventListener("change", function () {
          api.prefs.update({
            defaults: _objectSpread(_objectSpread({}, api.prefs.data.defaults), {}, _defineProperty({}, key, select.value))
          });
        });
        box.append(row(label, select));
      };
      for (var _i10 = 0, _kinds = kinds; _i10 < _kinds.length; _i10++) {
        _loop6();
      }
      page.append(card(box));
      page.append(heading("Автозагрузка"));
      var startup = new Set(api.prefs.data.startup);
      var boot = document.createElement("div");
      boot.className = "settings-stack";
      var _iterator26 = _createForOfIteratorHelper(api.packages.listInstalled()),
        _step26;
      try {
        var _loop7 = function _loop7() {
          var pkg = _step26.value;
          if (pkg.id === "settings") return 1; // continue
          boot.append(row(pkg.title, switcher(startup.has(pkg.id), function (value) {
            var next = new Set(api.prefs.data.startup);
            if (value) next.add(pkg.id);else next.delete(pkg.id);
            api.prefs.update({
              startup: _toConsumableArray(next)
            });
            show("apps");
          })));
        };
        for (_iterator26.s(); !(_step26 = _iterator26.n()).done;) {
          if (_loop7()) continue;
        }
      } catch (err) {
        _iterator26.e(err);
      } finally {
        _iterator26.f();
      }
      page.append(card(boot));
      page.append(heading("Установленные приложения"));
      var _iterator27 = _createForOfIteratorHelper(api.packages.listInstalled()),
        _step27;
      try {
        var _loop8 = function _loop8() {
          var pkg = _step27.value;
          var actions = document.createElement("div");
          actions.className = "choice-row";
          actions.append(button("Открыть", "btn", function () {
            return api.openApp(pkg.id);
          }));
          if (!pkg.system) {
            actions.append(button("Удалить", "btn danger", function () {
              var result = api.removePackage ? api.removePackage(pkg.id) : api.packages.remove(pkg.id);
              if (!result.ok) api.notify("Приложения", result.error);else show("apps");
            }));
          }
          page.append(card(row(pkg.title, actions)));
        };
        for (_iterator27.s(); !(_step27 = _iterator27.n()).done;) {
          _loop8();
        }
      } catch (err) {
        _iterator27.e(err);
      } finally {
        _iterator27.f();
      }
    }
    function accountsPage(page, api) {
      page.append(card(heading("Ваши данные"), label("Имя на экране входа"), field("display", api.prefs.data.displayName), label("Имя пользователя"), field("user", api.prefs.data.username), note("Латинские буквы, цифры, _ и -. До 32 знаков. Так имя видно в терминале."), label("PIN-код"), field("pin", "", "password"), note("Пустое поле снимает PIN. Минимум 4 символа. Код хранится только на этом устройстве."), button("Сохранить", "btn primary", function () {
        var displayName = page.querySelector('[data-field="display"]').value.trim().slice(0, 40) || "Пользователь";
        var username = page.querySelector('[data-field="user"]').value.trim();
        var pin = page.querySelector('[data-field="pin"]').value;
        if (!/^[a-z_][a-z0-9_-]{0,31}$/.test(username)) {
          api.notify("Учётные записи", "Для терминала нужно латинское имя, например user.");
          return;
        }
        if (pin && pin.length < 4) {
          api.notify("Учётные записи", "PIN — минимум 4 символа, либо оставьте поле пустым.");
          return;
        }
        api.prefs.update({
          displayName: displayName,
          username: username,
          pin: pin
        });
        api.notify("Учётные записи", "Сохранено.");
      })));
    }
    function timePage(page, api, show) {
      var now = new Date();
      var zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "—";
      page.append(card(row("Дата и время", new Intl.DateTimeFormat("ru-RU", {
        dateStyle: "full",
        timeStyle: "short"
      }).format(now)), row("Часовой пояс", zone), row("24-часовой формат", switcher(api.prefs.data.hour24, function (value) {
        api.prefs.update({
          hour24: value
        });
        show("time");
      })), row(t("language"), languageLabel(api.prefs.data.language || "ru"))));
      var list = document.createElement("div");
      list.className = "lang-list";
      var _loop9 = function _loop9() {
        var item = LANGUAGES[i];
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lang-item" + (item[0] === (api.prefs.data.language || "ru") ? " selected" : "");
        btn.textContent = item[1] + " · " + item[2];
        btn.onclick = function () {
          api.prefs.update({
            language: item[0]
          });
          setLanguage(item[0]);
          api.notify(t("language"), t("languageSaved"));
          show("time");
        };
        list.appendChild(btn);
      };
      for (var i = 0; i < LANGUAGES.length; i++) {
        _loop9();
      }
      page.append(list);
      page.append(note("Часы берутся с устройства. Grove OS не подменяет системное время."));
    }
    function accessPage(page, api, show) {
      page.append(card(row("Размер текста", choice([100, 125, 150], api.prefs.data.textScale, function (value) {
        api.prefs.update({
          textScale: value
        });
        show("access");
      }, function (value) {
        return "".concat(value, "%");
      })), row("Высокая контрастность", switcher(api.prefs.data.contrast, function (value) {
        api.prefs.update({
          contrast: value
        });
        show("access");
      })), row("Уменьшить движение", switcher(api.prefs.data.reduceMotion, function (value) {
        api.prefs.update({
          reduceMotion: value
        });
        show("access");
      }))));
    }
    function privacyPage(page, api) {
      page.append(card(note("Файлы, которые вы импортируете, остаются в Grove OS на этом устройстве и никуда не отправляются. Система спрашивает доступ через окно Android и копирует только отмеченное: до 64 МБ на файл и 400 МБ за один раз."), button("Импорт папки", "btn primary", function () {
        return api.importFolder("/home/user/Imported");
      }), button("Импорт файлов", "btn", function () {
        return api.importFiles("/home/user/Imported");
      })));
      page.append(heading("Сброс"));
      page.append(card(note("Стирает учётную запись сессии, файлы рабочего стола, установленные программы и импорт."), button("Вернуть устройство в исходное состояние", "btn danger", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
        var yes;
        return _regenerator().w(function (_context7) {
          while (1) switch (_context7.n) {
            case 0:
              _context7.n = 1;
              return api.ask({
                title: "Сбросить Grove OS?",
                text: "Сессия, файлы и импорт будут удалены с этого устройства.",
                ok: "Сбросить",
                danger: true
              });
            case 1:
              yes = _context7.v;
              if (yes) api.factoryReset();
            case 2:
              return _context7.a(2);
          }
        }, _callee7);
      })))));
    }
    function updatePage(page, api, show) {
      var checked = api.prefs.data.updateChecked ? new Intl.DateTimeFormat("ru-RU", {
        dateStyle: "medium",
        timeStyle: "short"
      }).format(api.prefs.data.updateChecked) : "ещё не выполнялась";
      var local = api.native.version();
      var code = api.native.codename ? api.native.codename() : "Betagrovic";
      var recovery = api.native.recoveryVersion ? api.native.recoveryVersion() : "0";
      var info = api.native.checkUpdates ? api.native.checkUpdates() : {
        ok: false
      };
      var systemState = info && info.ok ? info.systemNewer ? "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u0430 ".concat(info.remoteCodename || "", " ").concat(info.remote) : "Система актуальна" : "Проверка не удалась. Нужен Wi-Fi.";
      var recoveryState = info && info.ok ? info.recoveryNewer ? "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E Recovery ".concat(info.recoveryRemote) : "Recovery актуален" : "Проверка Recovery не удалась.";
      page.append(card(row("Версия системы", "".concat(code, " ").concat(local)), row("Версия Recovery", recovery), row("Система", systemState), row("Recovery", recoveryState), row("Последняя проверка", checked), button("Проверить обновления", "btn primary", function () {
        api.prefs.update({
          updateChecked: Date.now()
        });
        show("update");
      }), button("Обновить систему", info && info.systemNewer ? "btn primary" : "btn", function () {
        if (!(info && info.systemNewer)) {
          api.notify("Обновления ПО", "Новой версии системы нет.");
          return;
        }
        api.native.startSystemUpdate();
      }), button("Обновить Recovery", info && info.recoveryNewer ? "btn primary" : "btn", function () {
        if (!(info && info.recoveryNewer)) {
          api.notify("Обновления ПО", "Новой версии Recovery нет.");
          return;
        }
        api.native.startRecoveryUpdate();
      })));
    }
    function aboutPage(page, api) {
      var mem = typeof navigator !== "undefined" && navigator.deviceMemory ? "".concat(navigator.deviceMemory, " \u0413\u0411") : "—";
      var platform = typeof navigator !== "undefined" ? navigator.platform || "—" : "—";
      page.append(card(row("Имя устройства", "grove"), row("Выпуск", "Grove OS"), row("Версия", "".concat(api.native.codename ? api.native.codename() : "Betagrovic", " ").concat(api.native.version())), row("Тип системы", api.native.isAndroid ? "Grove OS для Android" : "Grove OS"), row("Платформа", platform), row("Экран", "".concat(window.innerWidth, " \xD7 ").concat(window.innerHeight)), row("Память устройства", mem), row("Пользователь", api.prefs.data.displayName)));
    }
    function card() {
      var el = document.createElement("section");
      el.className = "set-card";
      for (var _len = arguments.length, nodes = new Array(_len), _key = 0; _key < _len; _key++) {
        nodes[_key] = arguments[_key];
      }
      _callSpread(el.append, el, _toConsumableArray(nodes.flat()));
      return el;
    }
    function row(labelText, control) {
      var el = document.createElement("div");
      el.className = "set-row";
      var span = document.createElement("span");
      span.textContent = labelText;
      el.append(span);
      if (typeof control === "string") {
        var value = document.createElement("strong");
        value.textContent = control;
        el.append(value);
      } else el.append(control);
      return el;
    }
    function choice(values, current, onPick, format) {
      var wrap = document.createElement("div");
      wrap.className = "choice-row";
      var _iterator28 = _createForOfIteratorHelper(values),
        _step28;
      try {
        var _loop0 = function _loop0() {
          var value = _step28.value;
          wrap.append(button(format(value), value === current ? "btn primary" : "btn", function () {
            return onPick(value);
          }));
        };
        for (_iterator28.s(); !(_step28 = _iterator28.n()).done;) {
          _loop0();
        }
      } catch (err) {
        _iterator28.e(err);
      } finally {
        _iterator28.f();
      }
      return wrap;
    }
    function switcher(on, onChange) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = on ? "switch on" : "switch";
      btn.setAttribute("role", "switch");
      btn.setAttribute("aria-checked", on ? "true" : "false");
      btn.addEventListener("click", function () {
        return onChange(!on);
      });
      return btn;
    }
    function button(label, className, onClick) {
      var el = document.createElement("button");
      el.type = "button";
      el.className = className || "btn";
      el.textContent = label;
      el.addEventListener("click", onClick);
      return el;
    }
    function heading(text) {
      var el = document.createElement("h3");
      el.textContent = text;
      return el;
    }
    function note(text) {
      var el = document.createElement("p");
      el.className = "muted";
      el.textContent = text;
      return el;
    }
    function label(text) {
      var el = document.createElement("span");
      el.textContent = text;
      return el;
    }
    function field(name, value) {
      var type = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "text";
      var input = document.createElement("input");
      input.dataset.field = name;
      input.value = value;
      input.type = type;
      return input;
    }
    __m.mountSettings = mountSettings;
  })();

  /* apps.js */
  (function () {
    var evaluateExpression = __m.evaluateExpression;
    var formatNumber = __m.formatNumber;
    var basename = __m.basename;
    var dirname = __m.dirname;
    var formatBytes = __m.formatBytes;
    var join = __m.join;
    var mountIcon = __m.mountIcon;
    var CATALOG = __m.CATALOG;
    var mountSettings = __m.mountSettings;
    var createShell = __m.createShell;
    var IMAGE_EXT = new Set(["png", "jpg", "jpeg", "gif", "webp", "svg", "bmp"]);
    var AUDIO_EXT = new Set(["mp3", "ogg", "wav", "m4a", "flac", "aac"]);
    var EVENTS = "/home/user/.config/grove/events.json";
    function button(label, className, onClick) {
      var el = document.createElement("button");
      el.type = "button";
      el.className = className || "btn";
      el.textContent = label;
      el.addEventListener("click", onClick);
      return el;
    }
    function tile(appId, pkg) {
      var span = document.createElement("span");
      span.className = "icon-tile";
      span.dataset.app = appId;
      mountIcon(span, appId, pkg);
      return span;
    }
    function extOf(path) {
      var name = basename(path).toLowerCase();
      var dot = name.lastIndexOf(".");
      return dot >= 0 ? name.slice(dot + 1) : "";
    }
    function collect(fs, exts) {
      var found = [];
      fs.walk("/home/user", function (path, node) {
        if (node.type === "file" && exts.has(extOf(path))) found.push(path);
      });
      return found.slice(0, 300);
    }
    function readEvents(fs) {
      var result = fs.readText(EVENTS);
      if (!result.ok) return [];
      try {
        var parsed = JSON.parse(result.text);
        return Array.isArray(parsed) ? parsed.filter(function (item) {
          return item && item.date && item.title;
        }) : [];
      } catch (_err) {
        return [];
      }
    }
    function writeEvents(fs, events) {
      fs.mkdirp("/home/user/.config/grove");
      fs.writeText(EVENTS, JSON.stringify(events));
    }
    function isoDate(date) {
      return "".concat(date.getFullYear(), "-").concat(String(date.getMonth() + 1).padStart(2, "0"), "-").concat(String(date.getDate()).padStart(2, "0"));
    }
    function mountApp(id, container, api) {
      var fn = MOUNTS[id];
      if (fn) return fn(container, api) || function () {};
      var pkg = api.packages.get(id);
      if (pkg && pkg.kind === "web") return mountWeb(container, api, pkg);
      if (pkg && pkg.kind === "page") return mountPage(container, api, pkg);
      container.textContent = "Это приложение не собрано.";
      return function () {};
    }
    function mountWeb(container, api, pkg) {
      container.classList.add("app-browser");
      var title = document.createElement("h2");
      title.textContent = pkg.title;
      var copy = document.createElement("p");
      copy.textContent = pkg.summary || "Сайт открывается в браузере Grove.";
      var link = document.createElement("p");
      link.className = "muted";
      link.textContent = pkg.url;
      var openSite = function openSite() {
        if (api.packages.isInstalled("browser")) api.openApp("browser", {
          url: pkg.url
        });else api.native.openBrowser(pkg.url);
      };
      container.append(title, copy, link, button("Открыть", "btn primary", openSite));
      if (api.native.isAndroid) openSite();
    }
    function mountPage(container, api, pkg) {
      container.classList.add("app-page");
      var entry = pkg.entry || "index.html";
      var file = api.fs.readText("/usr/apps/".concat(pkg.id, "/").concat(entry));
      if (!file.ok) {
        container.append(empty("Файлы приложения не найдены. Откройте установщик .gapp ещё раз."));
        return function () {};
      }
      var frame = document.createElement("iframe");
      frame.className = "app-frame";
      frame.setAttribute("sandbox", "allow-scripts");
      frame.title = pkg.title;
      frame.srcdoc = file.text;
      var store = "/home/user/.config/grove/apps/".concat(pkg.id, ".json");
      var onMessage = function onMessage(event) {
        if (event.source !== frame.contentWindow) return;
        var data = event.data;
        if (!data || data.grove !== "app-storage") return;
        if (data.op === "save" && typeof data.text === "string" && data.text.length <= 500000) {
          api.fs.mkdirp("/home/user/.config/grove/apps");
          api.fs.writeText(store, data.text);
        } else if (data.op === "load" && frame.contentWindow) {
          var saved = api.fs.readText(store);
          frame.contentWindow.postMessage({
            grove: "app-storage",
            op: "data",
            text: saved.ok ? saved.text : ""
          }, "*");
        }
      };
      window.addEventListener("message", onMessage);
      container.append(frame);
      return function () {
        return window.removeEventListener("message", onMessage);
      };
    }
    var MOUNTS = {
      files: function files(container, api) {
        container.classList.add("app-files");
        if (api.native && api.native.isAndroid) {
          return mountNativeFiles(container, api);
        }
        var cwd = api.args.path && api.fs.stat(api.args.path) && api.fs.stat(api.args.path).type === "dir" ? api.args.path : "/home/user";
        var selected = "";
        var showHidden = false;
        var bar = document.createElement("div");
        bar.className = "toolbar";
        var crumbs = document.createElement("div");
        crumbs.className = "crumbs";
        var list = document.createElement("div");
        list.className = "file-list";
        container.append(bar, crumbs, list);
        var openEntry = function openEntry(name) {
          var path = name === ".." ? dirname(cwd) : join(cwd, name);
          var st = api.fs.stat(path);
          if (!st) return;
          if (st.type === "dir") {
            cwd = path;
            selected = "";
            _render();
            return;
          }
          api.openPath(path);
        };
        var _render = function render() {
          if (!api.fs.stat(cwd)) cwd = "/home/user";
          api.setTitle("\u0424\u0430\u0439\u043B\u044B \u2014 ".concat(cwd === "/home/user" ? "Домашняя папка" : basename(cwd)));
          bar.replaceChildren(button("Вверх", "btn", function () {
            if (cwd !== "/") {
              cwd = dirname(cwd);
              selected = "";
              _render();
            }
          }), button("Импорт файлов", "btn", function () {
            return api.importFiles(cwd);
          }), button("Импорт папки", "btn primary", function () {
            return api.importFolder(cwd);
          }), button("APK", "btn", function () {
            return api.pickApk && api.pickApk();
          }), button("Новая папка", "btn", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
            var name, result;
            return _regenerator().w(function (_context8) {
              while (1) switch (_context8.n) {
                case 0:
                  _context8.n = 1;
                  return api.ask({
                    title: "Новая папка",
                    input: {
                      placeholder: "имя"
                    },
                    ok: "Создать"
                  });
                case 1:
                  name = _context8.v;
                  if (name) {
                    _context8.n = 2;
                    break;
                  }
                  return _context8.a(2);
                case 2:
                  result = api.fs.mkdir(join(cwd, name.trim()));
                  if (!result.ok) api.notify("Файлы", result.error);
                case 3:
                  return _context8.a(2);
              }
            }, _callee8);
          }))), button("Удалить", "btn danger", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
            var yes, result;
            return _regenerator().w(function (_context9) {
              while (1) switch (_context9.n) {
                case 0:
                  if (selected) {
                    _context9.n = 1;
                    break;
                  }
                  return _context9.a(2);
                case 1:
                  _context9.n = 2;
                  return api.ask({
                    title: "Удалить?",
                    text: selected,
                    ok: "Удалить",
                    danger: true
                  });
                case 2:
                  yes = _context9.v;
                  if (yes) {
                    _context9.n = 3;
                    break;
                  }
                  return _context9.a(2);
                case 3:
                  result = api.fs.rm(join(cwd, selected), {
                    recursive: true
                  });
                  if (!result.ok) api.notify("Файлы", result.error);
                  selected = "";
                case 4:
                  return _context9.a(2);
              }
            }, _callee9);
          }))), button("Переименовать", "btn", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
            var name, result;
            return _regenerator().w(function (_context0) {
              while (1) switch (_context0.n) {
                case 0:
                  if (selected) {
                    _context0.n = 1;
                    break;
                  }
                  return _context0.a(2);
                case 1:
                  _context0.n = 2;
                  return api.ask({
                    title: "Новое имя",
                    input: {
                      value: selected
                    },
                    ok: "Сохранить"
                  });
                case 2:
                  name = _context0.v;
                  if (!(!name || name.trim() === selected)) {
                    _context0.n = 3;
                    break;
                  }
                  return _context0.a(2);
                case 3:
                  result = api.fs.mv(join(cwd, selected), join(cwd, name.trim()));
                  if (!result.ok) api.notify("Файлы", result.error);else selected = name.trim();
                case 4:
                  return _context0.a(2);
              }
            }, _callee0);
          }))), button(showHidden ? "Без скрытых" : "Скрытые", "btn", function () {
            showHidden = !showHidden;
            _render();
          }));
          crumbs.replaceChildren();
          var parts = cwd.split("/").filter(Boolean);
          var rootBtn = button("/", "crumb", function () {
            cwd = "/";
            selected = "";
            _render();
          });
          crumbs.append(rootBtn);
          var built = "";
          var _iterator29 = _createForOfIteratorHelper(parts),
            _step29;
          try {
            var _loop1 = function _loop1() {
              var part = _step29.value;
              built += "/".concat(part);
              var path = built;
              crumbs.append(button(part, "crumb", function () {
                cwd = path;
                selected = "";
                _render();
              }));
            };
            for (_iterator29.s(); !(_step29 = _iterator29.n()).done;) {
              _loop1();
            }
          } catch (err) {
            _iterator29.e(err);
          } finally {
            _iterator29.f();
          }
          var listed = api.fs.list(cwd);
          list.replaceChildren();
          if (!listed.ok) {
            list.append(empty(listed.error));
            return;
          }
          var rows = listed.entries.filter(function (entry) {
            return showHidden || !entry.name.startsWith(".");
          });
          if (cwd !== "/") {
            var up = document.createElement("button");
            up.type = "button";
            up.className = "file-row";
            up.textContent = "..";
            up.addEventListener("dblclick", function () {
              return openEntry("..");
            });
            up.addEventListener("click", function () {
              return openEntry("..");
            });
            list.append(up);
          }
          if (!rows.length) list.append(empty("Папка пуста. Импортируйте файлы с устройства или создайте папку."));
          var _iterator30 = _createForOfIteratorHelper(rows),
            _step30;
          try {
            var _loop10 = function _loop10() {
              var entry = _step30.value;
              var row = document.createElement("button");
              row.type = "button";
              row.className = "file-row".concat(selected === entry.name ? " selected" : "");
              var mark = document.createElement("span");
              mark.className = "file-mark";
              mark.textContent = entry.type === "dir" ? "▸" : "·";
              var name = document.createElement("span");
              name.className = "file-name";
              name.textContent = entry.name;
              var size = document.createElement("span");
              size.className = "file-meta";
              size.textContent = entry.type === "dir" ? "папка" : formatBytes(entry.size);
              row.append(mark, name, size);
              row.addEventListener("click", function () {
                if (entry.type === "dir" || selected === entry.name) openEntry(entry.name);else {
                  selected = entry.name;
                  _render();
                }
              });
              row.addEventListener("dblclick", function (event) {
                event.preventDefault();
                openEntry(entry.name);
              });
              list.append(row);
            };
            for (_iterator30.s(); !(_step30 = _iterator30.n()).done;) {
              _loop10();
            }
          } catch (err) {
            _iterator30.e(err);
          } finally {
            _iterator30.f();
          }
        };
        var off = api.fs.subscribe(_render);
        _render();
        return function () {
          return off();
        };
      },
      editor: function editor(container, api) {
        container.classList.add("app-editor");
        var path = api.args.path || "/home/user/Документ.txt";
        if (api.fs.stat(path) && api.fs.stat(path).type === "dir") path = join(path, "Документ.txt");
        var bar = document.createElement("div");
        bar.className = "toolbar";
        var name = document.createElement("span");
        name.className = "grow path-label";
        var area = document.createElement("textarea");
        area.className = "editor-area";
        area.spellcheck = false;
        bar.append(name, button("Сохранить", "btn primary", function () {
          return save();
        }));
        container.append(bar, area);
        var nativePath = api.native && api.native.isAndroid && (path.indexOf("/internal") === 0 || path.indexOf("/sdcard-ext") === 0);
        var loaded = nativePath ? {
          ok: true,
          text: api.native.readText(path)
        } : api.fs.readText(path);
        if (!loaded.ok && api.fs.exists(path)) {
          area.value = "";
          area.disabled = true;
          name.textContent = "".concat(basename(path), " \u2014 \u0434\u0432\u043E\u0438\u0447\u043D\u044B\u0439 \u0444\u0430\u0439\u043B, \u0435\u0433\u043E \u043B\u0443\u0447\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \xAB\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F\u0445\xBB \u0438\u043B\u0438 \xAB\u041C\u0443\u0437\u044B\u043A\u0435\xBB.");
        } else {
          area.value = loaded.ok ? loaded.text : "";
          name.textContent = path;
        }
        api.setTitle(basename(path));
        var save = function save() {
          if (area.disabled) return;
          if (nativePath) {
            var ok = api.native.writeText(path, area.value);
            api.notify(ok ? "Сохранено" : "Редактор", ok ? basename(path) : "Не удалось записать файл");
            return;
          }
          var parent = api.fs.mkdirp(dirname(path));
          if (!parent.ok) {
            api.notify("Редактор", parent.error);
            return;
          }
          var result = api.fs.writeText(path, area.value);
          api.notify(result.ok ? "Сохранено" : "Редактор", result.ok ? basename(path) : result.error);
        };
        area.addEventListener("keydown", function (event) {
          if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
            event.preventDefault();
            save();
          }
        });
      },
      terminal: function terminal(container, api) {
        container.classList.add("term");
        var scroll = document.createElement("div");
        scroll.className = "term-scroll";
        var log = document.createElement("div");
        log.className = "term-log";
        var line = document.createElement("div");
        line.className = "term-line";
        var prompt = document.createElement("span");
        prompt.className = "prompt";
        var input = document.createElement("input");
        input.className = "term-input";
        input.autocomplete = "off";
        input.autocapitalize = "off";
        input.spellcheck = false;
        input.setAttribute("aria-label", "Команда");
        line.append(prompt, input);
        scroll.append(log, line);
        container.append(scroll);
        var shell = createShell({
          fs: api.fs,
          packages: api.packages,
          getUser: function getUser() {
            return api.prefs.data.username;
          },
          host: api.host,
          native: api.native
        });
        var hist = -1;
        var paintPrompt = function paintPrompt() {
          prompt.textContent = shell.prompt();
        };
        var write = function write(text, className) {
          if (!text) return;
          var span = document.createElement("span");
          if (className) span.className = className;
          span.textContent = text;
          log.append(span);
          scroll.scrollTop = scroll.scrollHeight;
        };
        write("Grove PowerShell — команда help для справки.\n", "muted");
        paintPrompt();
        input.addEventListener("keydown", function (event) {
          if (event.key === "Enter") {
            var command = input.value;
            input.value = "";
            hist = -1;
            write("".concat(shell.prompt()).concat(command, "\n"), "cmd");
            var result;
            try {
              result = shell.run(command);
            } catch (error) {
              result = {
                code: 1,
                stdout: "",
                stderr: "".concat(error.message, "\n")
              };
            }
            if (result.clear) log.replaceChildren();
            write(result.stdout);
            write(result.stderr, "err");
            paintPrompt();
            scroll.scrollTop = scroll.scrollHeight;
          } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
            event.preventDefault();
            var items = shell.state.history;
            if (!items.length) return;
            if (event.key === "ArrowUp") hist = hist < 0 ? items.length - 1 : Math.max(0, hist - 1);else if (hist >= 0) {
              hist += 1;
              if (hist >= items.length) hist = -1;
            }
            input.value = hist < 0 ? "" : items[hist];
          } else if (event.key === "Tab") {
            event.preventDefault();
            var done = shell.complete(input.value);
            input.value = done.line;
            if (done.matches.length > 1) write("".concat(done.matches.join("  "), "\n"), "muted");
          } else if (event.ctrlKey && event.key.toLowerCase() === "l") {
            event.preventDefault();
            log.replaceChildren();
          } else if (event.ctrlKey && event.key.toLowerCase() === "c" && !input.selectionStart && !input.selectionEnd) {
            event.preventDefault();
            write("".concat(shell.prompt()).concat(input.value, "^C\n"), "cmd");
            input.value = "";
          }
        });
        container.addEventListener("pointerdown", function (event) {
          if (!event.target.closest(".term-log")) input.focus();
        });
        setTimeout(function () {
          return input.focus();
        }, 40);
      },
      settings: function settings(container, api) {
        mountSettings(container, api);
      },
      software: function software(container, api) {
        container.classList.add("app-store");
        var tools = document.createElement("div");
        tools.className = "store-tools";
        var pick = document.createElement("input");
        pick.type = "file";
        pick.accept = ".gapp,application/json,application/zip";
        pick.hidden = true;
        pick.addEventListener("change", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
          var file, _t6, _t7, _t8, _t9;
          return _regenerator().w(function (_context1) {
            while (1) switch (_context1.n) {
              case 0:
                file = pick.files && pick.files[0];
                pick.value = "";
                if (!(!file || !api.openInstaller)) {
                  _context1.n = 1;
                  break;
                }
                return _context1.a(2);
              case 1:
                _t6 = api;
                _t7 = _t6.openInstaller;
                _t8 = Uint8Array;
                _context1.n = 2;
                return file.arrayBuffer();
              case 2:
                _t9 = _context1.v;
                _t7.call(_t6, new _t8(_t9), file.name);
              case 3:
                return _context1.a(2);
            }
          }, _callee1);
        })));
        tools.append(button("Установить файл", "btn", function () {
          return pick.click();
        }), button("Установить сайт", "btn primary", function () {
          return api.installSite && api.installSite();
        }), button("Установить APK", "btn", function () {
          return api.pickApk && api.pickApk();
        }), pick);
        var search = document.createElement("input");
        search.type = "search";
        search.placeholder = "Найти программу";
        search.className = "store-search";
        var list = document.createElement("div");
        list.className = "store-list";
        container.append(tools, search, list);
        var render = function render() {
          var query = search.value.trim().toLowerCase();
          list.replaceChildren();
          var extras = api.packages.listInstalled().filter(function (pkg) {
            return pkg.kind === "web" || pkg.kind === "page";
          });
          var rows = [].concat(_toConsumableArray(CATALOG), _toConsumableArray(extras)).filter(function (pkg) {
            var blob = "".concat(pkg.title, " ").concat(pkg.summary, " ").concat((pkg.names || []).join(" ")).toLowerCase();
            return !query || blob.includes(query);
          });
          if (!rows.length) list.append(empty("Ничего не найдено."));
          var _iterator31 = _createForOfIteratorHelper(rows),
            _step31;
          try {
            var _loop11 = function _loop11() {
              var pkg = _step31.value;
              var card = document.createElement("article");
              card.className = "card";
              var text = document.createElement("div");
              text.className = "grow";
              var title = document.createElement("strong");
              title.textContent = pkg.title;
              var summary = document.createElement("p");
              summary.textContent = pkg.summary;
              var meta = document.createElement("p");
              meta.className = "muted";
              meta.textContent = pkg.kind === "web" ? pkg.url : pkg.kind === "page" ? "\u0440\u0430\u0441\u043F\u0430\u043A\u043E\u0432\u0430\u043D\u043E \u0432 /usr/apps/".concat(pkg.id) : "apt install ".concat(pkg.names[0]);
              text.append(title, summary, meta);
              var actions = document.createElement("div");
              actions.className = "card-actions";
              var installed = api.packages.isInstalled(pkg.id);
              if (installed) {
                actions.append(button("Открыть", "btn primary", function () {
                  return api.openApp(pkg.id);
                }));
                if (!pkg.system) {
                  actions.append(button("Удалить", "btn danger", function () {
                    var result = api.removePackage ? api.removePackage(pkg.id) : api.packages.remove(pkg.id);
                    if (!result.ok) api.notify("Центр программ", result.error);
                  }));
                }
              } else {
                actions.append(button("Установить", "btn primary", function (event) {
                  var btn = event.currentTarget;
                  btn.disabled = true;
                  btn.textContent = "Установка…";
                  setTimeout(function () {
                    return api.packages.install(pkg.id);
                  }, 420);
                }));
              }
              card.append(tile(pkg.id, pkg), text, actions);
              list.append(card);
            };
            for (_iterator31.s(); !(_step31 = _iterator31.n()).done;) {
              _loop11();
            }
          } catch (err) {
            _iterator31.e(err);
          } finally {
            _iterator31.f();
          }
        };
        search.addEventListener("input", render);
        var off = api.packages.subscribe(render);
        render();
        return function () {
          return off();
        };
      },
      browser: function browser(container, api) {
        container.classList.add("app-browser");
        var title = document.createElement("h2");
        title.textContent = "Браузер Grove";
        var copy = document.createElement("p");
        copy.textContent = api.native.isAndroid ? "Страницы открываются во встроенном браузере на движке Android. Можно переключать вкладки, загрузку файлов и версию сайта для компьютера." : "В этой веб-сессии адрес откроется новой вкладкой. В собранном приложении работает полноценный браузер.";
        var form = document.createElement("form");
        form.className = "browser-form";
        var input = document.createElement("input");
        input.type = "text";
        input.placeholder = "Адрес или запрос";
        input.value = api.args.url || "";
        input.setAttribute("aria-label", "Адрес");
        var go = button("Открыть", "btn primary", function () {});
        go.type = "submit";
        form.append(input, go);
        var recent = document.createElement("div");
        recent.className = "recent";
        var paintRecent = function paintRecent() {
          recent.replaceChildren();
          var _iterator32 = _createForOfIteratorHelper(api.prefs.data.recentUrls),
            _step32;
          try {
            var _loop12 = function _loop12() {
              var url = _step32.value;
              recent.append(button(url, "linkish", function () {
                return open(url);
              }));
            };
            for (_iterator32.s(); !(_step32 = _iterator32.n()).done;) {
              _loop12();
            }
          } catch (err) {
            _iterator32.e(err);
          } finally {
            _iterator32.f();
          }
        };
        var open = function open(raw) {
          var value = (raw || "").trim();
          var url = !value ? "" : /^https?:\/\//i.test(value) ? value : value.includes(".") && !value.includes(" ") ? "https://".concat(value) : "https://duckduckgo.com/?q=".concat(encodeURIComponent(value));
          if (url) {
            var next = [url].concat(_toConsumableArray(api.prefs.data.recentUrls.filter(function (item) {
              return item !== url;
            }))).slice(0, 8);
            api.prefs.update({
              recentUrls: next
            });
            paintRecent();
          }
          api.native.openBrowser(url);
        };
        form.addEventListener("submit", function (event) {
          event.preventDefault();
          open(input.value);
        });
        container.append(title, copy, form, recent);
        paintRecent();
        if (api.args.url) open(api.args.url);
      },
      calc: function calc(container) {
        container.classList.add("app-calc");
        var display = document.createElement("output");
        display.className = "calc-display";
        display.textContent = "0";
        var expr = "";
        var paint = function paint() {
          display.textContent = expr || "0";
        };
        var keys = document.createElement("div");
        keys.className = "calc-keys";
        var press = function press(key) {
          if (key === "AC") expr = "";else if (key === "⌫") expr = expr.slice(0, -1);else if (key === "=") {
            try {
              expr = formatNumber(evaluateExpression(expr));
            } catch (error) {
              expr = error.message;
            }
          } else expr += key;
          paint();
        };
        var _loop13 = function _loop13() {
          var key = _arr2[_i11];
          var keyBtn = button(key, "key".concat(key === "=" ? " primary" : ""), function () {
            return press(key);
          });
          keys.append(keyBtn);
        };
        for (var _i11 = 0, _arr2 = ["AC", "⌫", "%", "/", "7", "8", "9", "*", "4", "5", "6", "-", "1", "2", "3", "+", "0", ".", "="]; _i11 < _arr2.length; _i11++) {
          _loop13();
        }
        container.append(display, keys);
        container.tabIndex = 0;
        container.addEventListener("keydown", function (event) {
          if (/^[0-9.+*/()%-]$/.test(event.key)) press(event.key);else if (event.key === "Enter") press("=");else if (event.key === "Backspace") press("⌫");else if (event.key === "Escape") press("AC");
        });
      },
      notes: function notes(container, api) {
        container.classList.add("app-notes");
        var dir = "/home/user/Documents/Notes";
        api.fs.mkdirp(dir);
        var list = document.createElement("div");
        list.className = "note-list";
        var area = document.createElement("textarea");
        area.className = "editor-area";
        area.placeholder = "Текст заметки";
        var current = "";
        var names = function names() {
          var listed = api.fs.list(dir);
          return listed.ok ? listed.entries.filter(function (entry) {
            return entry.type === "file";
          }).map(function (entry) {
            return entry.name;
          }) : [];
        };
        var open = function open(name) {
          current = name;
          var text = api.fs.readText(join(dir, name));
          area.value = text.ok ? text.text : "";
          area.disabled = !text.ok;
          renderList();
        };
        var renderList = function renderList() {
          list.replaceChildren(button("Новая", "btn primary", function () {
            var path = api.fs.uniquePath(join(dir, "Заметка.txt"));
            api.fs.writeText(path, "");
            open(basename(path));
          }));
          var _iterator33 = _createForOfIteratorHelper(names()),
            _step33;
          try {
            var _loop14 = function _loop14() {
              var name = _step33.value;
              var item = button(name, "note-item".concat(name === current ? " selected" : ""), function () {
                return open(name);
              });
              list.append(item);
            };
            for (_iterator33.s(); !(_step33 = _iterator33.n()).done;) {
              _loop14();
            }
          } catch (err) {
            _iterator33.e(err);
          } finally {
            _iterator33.f();
          }
          if (!current && names()[0]) open(names()[0]);
        };
        area.addEventListener("input", function () {
          if (current) api.fs.writeText(join(dir, current), area.value);
        });
        container.append(list, area);
        renderList();
      },
      images: function images(container, api) {
        container.classList.add("app-gallery");
        var stage = document.createElement("div");
        stage.className = "stage";
        var film = document.createElement("div");
        film.className = "film";
        container.append(stage, film);
        var urls = [];
        var dead = false;
        if (api.native && api.native.isAndroid) {
          var shots = api.native.scanImages() || [];
          if (!shots.length) {
            stage.append(empty("Нет изображений на внутренней памяти и SD-карте."));
            return function () {};
          }
          var _index = Math.max(0, shots.findIndex(function (item) {
            return item.path === api.args.path;
          }));
          var _showNative = function showNative(next) {
            _index = next;
            stage.replaceChildren();
            film.replaceChildren();
            var item = shots[_index];
            api.setTitle(item.name);
            var img = document.createElement("img");
            img.alt = item.name;
            img.src = item.url;
            stage.append(img);
            shots.forEach(function (shot, shotIndex) {
              var btn = button("", "film-item".concat(shotIndex === _index ? " selected" : ""), function () {
                return _showNative(shotIndex);
              });
              var thumb = document.createElement("img");
              thumb.src = api.native.thumbUrl(shot.path) || shot.url;
              thumb.alt = shot.name;
              btn.append(thumb);
              film.append(btn);
            });
          };
          _showNative(_index);
          return function () {
            dead = true;
          };
        }
        var files = collect(api.fs, IMAGE_EXT);
        if (!files.length) {
          stage.append(empty("Нет изображений. Импортируйте папку с фото в «Файлах»."));
          return function () {};
        }
        var index = Math.max(0, files.findIndex(function (path) {
          return path === api.args.path;
        }));
        var _show2 = /*#__PURE__*/function () {
          var _show3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(next) {
            var path, fileNode, url, img;
            return _regenerator().w(function (_context10) {
              while (1) switch (_context10.n) {
                case 0:
                  index = next;
                  stage.replaceChildren();
                  film.replaceChildren();
                  path = files[index];
                  api.setTitle(basename(path));
                  fileNode = readNode(api.fs, path);
                  _context10.n = 1;
                  return api.objectUrl(fileNode, path);
                case 1:
                  url = _context10.v;
                  if (!dead) {
                    _context10.n = 2;
                    break;
                  }
                  if (url && url.startsWith("blob:")) URL.revokeObjectURL(url);
                  return _context10.a(2);
                case 2:
                  if (url && url.startsWith("blob:")) urls.push(url);
                  if (!url) stage.append(empty("Не удалось открыть изображение."));else {
                    img = document.createElement("img");
                    img.alt = basename(path);
                    img.src = url;
                    stage.append(img);
                  }
                  files.forEach(function (item, itemIndex) {
                    film.append(button(basename(item), "film-item".concat(itemIndex === index ? " selected" : ""), function () {
                      return _show2(itemIndex);
                    }));
                  });
                case 3:
                  return _context10.a(2);
              }
            }, _callee10);
          }));
          function show(_x8) {
            return _show3.apply(this, arguments);
          }
          return show;
        }();
        _show2(index);
        return function () {
          dead = true;
          for (var _i12 = 0, _urls = urls; _i12 < _urls.length; _i12++) {
            var url = _urls[_i12];
            URL.revokeObjectURL(url);
          }
        };
      },
      music: function music(container, api) {
        container.classList.add("app-music");
        var audio = document.createElement("audio");
        audio.controls = true;
        var list = document.createElement("div");
        list.className = "file-list";
        container.append(audio, list);
        var files = collect(api.fs, AUDIO_EXT);
        var urls = [];
        var dead = false;
        if (!files.length) {
          list.append(empty("Нет аудио. Импортируйте музыку через «Файлы» — она останется внутри Grove OS."));
          return function () {
            audio.pause();
          };
        }
        var play = /*#__PURE__*/function () {
          var _play = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(path) {
            var node, url;
            return _regenerator().w(function (_context11) {
              while (1) switch (_context11.n) {
                case 0:
                  node = readNode(api.fs, path);
                  _context11.n = 1;
                  return api.objectUrl(node, path);
                case 1:
                  url = _context11.v;
                  if (!dead) {
                    _context11.n = 2;
                    break;
                  }
                  return _context11.a(2);
                case 2:
                  if (url && url.startsWith("blob:")) urls.push(url);
                  if (url) {
                    _context11.n = 3;
                    break;
                  }
                  api.notify("Музыка", "Файл не открывается.");
                  return _context11.a(2);
                case 3:
                  audio.src = url;
                  audio.play().catch(function () {});
                  api.setTitle(basename(path));
                case 4:
                  return _context11.a(2);
              }
            }, _callee11);
          }));
          function play(_x9) {
            return _play.apply(this, arguments);
          }
          return play;
        }();
        files.forEach(function (path) {
          return list.append(button(basename(path), "file-row", function () {
            return play(path);
          }));
        });
        if (api.args.path && files.includes(api.args.path)) play(api.args.path);
        return function () {
          dead = true;
          audio.pause();
          for (var _i13 = 0, _urls2 = urls; _i13 < _urls2.length; _i13++) {
            var url = _urls2[_i13];
            URL.revokeObjectURL(url);
          }
        };
      },
      calendar: function calendar(container, api) {
        container.classList.add("app-calendar");
        var cursor = new Date();
        var selected = isoDate(new Date());
        var head = document.createElement("div");
        head.className = "toolbar";
        var grid = document.createElement("div");
        grid.className = "month";
        var form = document.createElement("form");
        form.className = "event-form";
        var input = document.createElement("input");
        input.placeholder = "Событие в выбранный день";
        var eventsBox = document.createElement("div");
        eventsBox.className = "event-list";
        form.append(input, button("Добавить", "btn primary", function () {}));
        form.lastChild.type = "submit";
        container.append(head, grid, form, eventsBox);
        var _render2 = function render() {
          var events = readEvents(api.fs);
          head.replaceChildren(button("‹", "btn", function () {
            cursor = new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1);
            _render2();
          }), Object.assign(document.createElement("strong"), {
            textContent: new Intl.DateTimeFormat("ru-RU", {
              month: "long",
              year: "numeric"
            }).format(cursor),
            className: "grow"
          }), button("›", "btn", function () {
            cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1);
            _render2();
          }));
          grid.replaceChildren();
          for (var _i14 = 0, _arr3 = ["пн", "вт", "ср", "чт", "пт", "сб", "вс"]; _i14 < _arr3.length; _i14++) {
            var label = _arr3[_i14];
            var cell = document.createElement("span");
            cell.className = "dow";
            cell.textContent = label;
            grid.append(cell);
          }
          var first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
          var start = (first.getDay() + 6) % 7;
          for (var i = 0; i < start; i += 1) grid.append(document.createElement("span"));
          var days = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
          var today = isoDate(new Date());
          var _loop15 = function _loop15() {
            var date = isoDate(new Date(cursor.getFullYear(), cursor.getMonth(), day));
            var cell = button(String(day), "day".concat(date === selected ? " selected" : "").concat(date === today ? " today" : "").concat(events.some(function (event) {
              return event.date === date;
            }) ? " has" : ""), function () {
              selected = date;
              _render2();
            });
            grid.append(cell);
          };
          for (var day = 1; day <= days; day += 1) {
            _loop15();
          }
          eventsBox.replaceChildren();
          var todays = events.filter(function (event) {
            return event.date === selected;
          });
          if (!todays.length) eventsBox.append(empty("В этот день пусто."));
          todays.forEach(function (event, eventIndex) {
            var row = document.createElement("div");
            row.className = "event-row";
            var label = document.createElement("span");
            label.textContent = event.title;
            row.append(label, button("Удалить", "btn", function () {
              var kept = [];
              var seen = 0;
              var _iterator34 = _createForOfIteratorHelper(readEvents(api.fs)),
                _step34;
              try {
                for (_iterator34.s(); !(_step34 = _iterator34.n()).done;) {
                  var item = _step34.value;
                  if (item.date === selected && item.title === event.title && seen === eventIndex) {
                    seen += 1;
                    continue;
                  }
                  if (item.date === selected && item.title === event.title) seen += 1;
                  kept.push(item);
                }
              } catch (err) {
                _iterator34.e(err);
              } finally {
                _iterator34.f();
              }
              writeEvents(api.fs, kept);
              _render2();
            }));
            eventsBox.append(row);
          });
        };
        form.addEventListener("submit", function (event) {
          event.preventDefault();
          var title = input.value.trim();
          if (!title) return;
          writeEvents(api.fs, readEvents(api.fs).concat({
            date: selected,
            title: title
          }));
          input.value = "";
          _render2();
        });
        _render2();
      },
      developer: function developer(container, api) {
        container.classList.add("app-dev");
        var log = document.createElement("pre");
        log.className = "dev-log";
        var bar = document.createElement("div");
        bar.className = "toolbar";
        var progress = document.createElement("div");
        progress.className = "dev-progress";
        var fill = document.createElement("span");
        progress.append(fill);
        var status = document.createElement("p");
        status.className = "muted";
        status.textContent = "Загрузите ZIP с исходниками. Конвейер: распаковка → манифест → упаковка → подпись .grv.";
        var zipPath = "";
        var paint = function paint(pct) {
          fill.style.width = "".concat(pct, "%");
        };
        bar.append(button("Загрузить ZIP", "btn primary", function () {
          if (api.native && api.native.pickZip) api.native.pickZip();else api.notify("Developer Options", "Выбор ZIP доступен на устройстве.");
        }), button("Собрать .grv", "btn", function () {
          if (!zipPath) {
            api.notify("Developer Options", "Сначала выберите ZIP.");
            return;
          }
          paint(20);
          log.textContent += "Распаковка...\n";
          var out = "/internal/".concat((zipPath.split("/").pop() || "app").replace(/\\.zip$/i, ""), ".grv");
          paint(55);
          var result = api.native.buildGrv(zipPath, out);
          paint(100);
          log.textContent += JSON.stringify(result, null, 2) + "\n";
          status.textContent = result.ok ? "\u0413\u043E\u0442\u043E\u0432\u043E: ".concat(result.path) : result.error || "Сборка не удалась";
        }));
        var beta = document.createElement("div");
        beta.className = "set-card";
        var betaTitle = document.createElement("h3");
        betaTitle.textContent = "Запуск программ с Android · бета";
        var betaNote = document.createElement("p");
        betaNote.className = "muted";
        betaNote.textContent = "Бета-функция. Можно открыть приложения, которые стояли на Android, вынести их на главный экран Grove OS и поставить APK с диска. Это может пойти не так: APK не предназначен для Grove OS.";
        var list = document.createElement("div");
        list.className = "android-app-list";
        var paintAndroid = function paintAndroid() {
          list.replaceChildren();
          var apps = api.native && api.native.listAndroidApps ? api.native.listAndroidApps() : [];
          if (api.packages && api.packages.setAndroidApps) api.packages.setAndroidApps(apps);
          if (!apps.length) {
            var _empty = document.createElement("p");
            _empty.className = "muted";
            _empty.textContent = "Приложения Android не найдены.";
            list.append(_empty);
            return;
          }
          var _iterator35 = _createForOfIteratorHelper(apps),
            _step35;
          try {
            var _loop16 = function _loop16() {
              var app = _step35.value;
              var row = document.createElement("div");
              row.className = "file-row";
              var img = document.createElement("img");
              img.src = app.icon || "";
              img.alt = "";
              img.width = 36;
              img.height = 36;
              var name = document.createElement("span");
              name.className = "file-name";
              name.textContent = app.title || app.package;
              row.append(img, name);
              row.addEventListener("click", function () {
                if (!api.native.launchAndroidApp(app.package)) api.notify("Бета", "Приложение не запустилось.");
              });
              var pin = document.createElement("button");
              pin.type = "button";
              pin.className = "btn";
              pin.textContent = "На экран";
              pin.addEventListener("click", function (event) {
                event.stopPropagation();
                if (api.pinAndroid) api.pinAndroid(app.id);else api.notify("Бета", "Значок появится после возврата на главный экран.");
              });
              row.append(pin);
              list.append(row);
            };
            for (_iterator35.s(); !(_step35 = _iterator35.n()).done;) {
              _loop16();
            }
          } catch (err) {
            _iterator35.e(err);
          } finally {
            _iterator35.f();
          }
        };
        beta.append(betaTitle, betaNote, button("Обновить список Android", "btn", paintAndroid), button("Поставить APK с диска", "btn primary", function () {
          if (api.native && api.native.pickApk) api.native.pickApk();else api.notify("Бета", "Выбор APK доступен на устройстве.");
        }), list);
        paintAndroid();
        container.append(bar, status, progress, beta, log);
        window.grove = window.grove || {};
        var prev = window.grove.onZipPicked;
        window.grove.onZipPicked = function (path) {
          zipPath = path;
          status.textContent = "\u0418\u0441\u0445\u043E\u0434\u043D\u0438\u043A\u0438: ".concat(path);
          log.textContent += "ZIP: ".concat(path, "\n");
          paint(10);
          if (typeof prev === "function") prev(path);
        };
        return function () {};
      },
      monitor: function monitor(container, api) {
        container.classList.add("app-monitor");
        var cpu = meter("Открытые окна");
        var ram = meter("Время сессии");
        var list = document.createElement("div");
        list.className = "proc-list";
        container.append(cpu.wrap, ram.wrap, list);
        var tick = function tick() {
          var windows = api.host.listWindows();
          cpu.set(Math.max(8, Math.min(100, windows.length * 12)));
          var minutes = Math.min(240, (api.host.uptime || 0) / 60);
          ram.set(Math.max(4, Math.min(100, Math.round(minutes / 240 * 100))));
          list.replaceChildren();
          if (!windows.length) list.append(empty("Нет открытых окон, кроме этого, если оно одно."));
          var _iterator36 = _createForOfIteratorHelper(windows),
            _step36;
          try {
            for (_iterator36.s(); !(_step36 = _iterator36.n()).done;) {
              var win = _step36.value;
              var row = document.createElement("div");
              row.className = "proc-row";
              row.textContent = "".concat(win.pid, "  ").concat(win.app, "  ").concat(win.title);
              list.append(row);
            }
          } catch (err) {
            _iterator36.e(err);
          } finally {
            _iterator36.f();
          }
        };
        tick();
        var timer = setInterval(tick, 1000);
        return function () {
          return clearInterval(timer);
        };
      }
    };
    function heading(text) {
      var el = document.createElement("h3");
      el.textContent = text;
      return el;
    }
    function note(text) {
      var el = document.createElement("p");
      el.className = "muted";
      el.textContent = text;
      return el;
    }
    function field(name, value) {
      var type = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "text";
      var input = document.createElement("input");
      input.dataset.field = name;
      input.value = value;
      input.type = type;
      return input;
    }
    function empty(text) {
      var el = document.createElement("p");
      el.className = "empty";
      el.textContent = text;
      return el;
    }
    function mountNativeFiles(container, api) {
      var cwd = api.args.path || "/";
      var selected = "";
      var bar = document.createElement("div");
      bar.className = "toolbar";
      var crumbs = document.createElement("div");
      crumbs.className = "crumbs";
      var list = document.createElement("div");
      list.className = "file-list";
      container.append(bar, crumbs, list);
      var parentOf = function parentOf(path) {
        if (!path || path === "/") return "/";
        var cut = path.replace(/\/+$/, "");
        var at = cut.lastIndexOf("/");
        return at <= 0 ? "/" : cut.slice(0, at);
      };
      var openEntry = function openEntry(entry) {
        if (!entry) return;
        if (entry.type === "dir") {
          cwd = entry.path;
          selected = "";
          _render3();
          return;
        }
        var name = (entry.name || "").toLowerCase();
        if (name.endsWith(".grv") && api.installGrv) {
          api.installGrv(entry.path);
          return;
        }
        if (name.endsWith(".apk")) {
          api.native.installApk(entry.path);
          return;
        }
        if (/\.(png|jpe?g|gif|bmp|webp)$/.test(name)) {
          api.openApp("images", {
            path: entry.path
          });
          return;
        }
        api.openApp("editor", {
          path: entry.path,
          native: true
        });
      };
      var _render3 = function render() {
        api.setTitle(cwd === "/" ? "Файлы — диски" : "\u0424\u0430\u0439\u043B\u044B \u2014 ".concat(cwd));
        bar.replaceChildren(button("Вверх", "btn", function () {
          cwd = parentOf(cwd);
          selected = "";
          _render3();
        }), button("Импорт", "btn primary", function () {
          return api.importFiles(cwd === "/" ? "/internal" : cwd);
        }), button("Новая папка", "btn", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
          var name;
          return _regenerator().w(function (_context12) {
            while (1) switch (_context12.n) {
              case 0:
                _context12.n = 1;
                return api.ask({
                  title: "Новая папка",
                  input: {
                    placeholder: "имя"
                  },
                  ok: "Создать"
                });
              case 1:
                name = _context12.v;
                if (name) {
                  _context12.n = 2;
                  break;
                }
                return _context12.a(2);
              case 2:
                api.native.mkdir((cwd === "/" ? "/internal" : cwd) + "/" + name.trim());
                _render3();
              case 3:
                return _context12.a(2);
            }
          }, _callee12);
        }))), button("Копировать", "btn", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13() {
          var dest;
          return _regenerator().w(function (_context13) {
            while (1) switch (_context13.n) {
              case 0:
                if (selected) {
                  _context13.n = 1;
                  break;
                }
                return _context13.a(2);
              case 1:
                _context13.n = 2;
                return api.ask({
                  title: "Копировать в",
                  input: {
                    value: cwd
                  },
                  ok: "Копировать"
                });
              case 2:
                dest = _context13.v;
                if (dest) {
                  _context13.n = 3;
                  break;
                }
                return _context13.a(2);
              case 3:
                api.native.copy(selected, dest.replace(/\/+$/, "") + "/" + selected.split("/").pop());
                _render3();
              case 4:
                return _context13.a(2);
            }
          }, _callee13);
        }))), button("Удалить", "btn danger", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14() {
          var yes;
          return _regenerator().w(function (_context14) {
            while (1) switch (_context14.n) {
              case 0:
                if (selected) {
                  _context14.n = 1;
                  break;
                }
                return _context14.a(2);
              case 1:
                _context14.n = 2;
                return api.ask({
                  title: "Удалить?",
                  text: selected,
                  ok: "Удалить",
                  danger: true
                });
              case 2:
                yes = _context14.v;
                if (yes) {
                  _context14.n = 3;
                  break;
                }
                return _context14.a(2);
              case 3:
                api.native.remove(selected);
                selected = "";
                _render3();
              case 4:
                return _context14.a(2);
            }
          }, _callee14);
        }))));
        crumbs.replaceChildren(button("/", "crumb", function () {
          cwd = "/";
          selected = "";
          _render3();
        }));
        var listed = api.native.listDir(cwd);
        list.replaceChildren();
        if (!listed.ok) {
          list.append(empty(listed.error || "Не удалось прочитать каталог"));
          return;
        }
        if (cwd !== "/") {
          var up = document.createElement("button");
          up.type = "button";
          up.className = "file-row";
          up.textContent = "..";
          up.addEventListener("click", function () {
            cwd = parentOf(cwd);
            _render3();
          });
          list.append(up);
        }
        (listed.entries || []).forEach(function (entry) {
          var row = document.createElement("button");
          row.type = "button";
          row.className = "file-row".concat(selected === entry.path ? " selected" : "");
          var mark = document.createElement("span");
          mark.className = "file-mark";
          mark.textContent = entry.type === "dir" ? "▸" : "·";
          var name = document.createElement("span");
          name.className = "file-name";
          name.textContent = entry.name;
          var size = document.createElement("span");
          size.className = "file-meta";
          size.textContent = entry.type === "dir" ? "папка" : formatBytes(entry.size);
          row.append(mark, name, size);
          row.addEventListener("click", function () {
            if (entry.type === "dir" || selected === entry.path) openEntry(entry);else {
              selected = entry.path;
              _render3();
            }
          });
          list.append(row);
        });
      };
      _render3();
      var onMedia = function onMedia() {
        return _render3();
      };
      window.grove = window.grove || {};
      window.grove.onMediaChanged = onMedia;
      return function () {};
    }
    function readNode(fs, path) {
      var st = fs.stat(path);
      if (!st || st.type !== "file") return null;
      if (st.encoding === "utf8") {
        var text = fs.readText(path);
        return {
          type: "file",
          encoding: "utf8",
          content: text.ok ? text.text : "",
          mime: st.mime
        };
      }
      return {
        type: "file",
        encoding: st.encoding,
        fileName: st.fileName,
        id: st.id,
        mime: st.mime,
        size: st.size
      };
    }
    function meter(label) {
      var wrap = document.createElement("div");
      wrap.className = "meter";
      var caption = document.createElement("div");
      caption.className = "meter-label";
      var bar = document.createElement("div");
      bar.className = "meter-bar";
      var fill = document.createElement("span");
      bar.append(fill);
      wrap.append(caption, bar);
      return {
        wrap: wrap,
        set: function set(value) {
          caption.textContent = "".concat(label, " ").concat(value, "%");
          fill.style.width = "".concat(value, "%");
        }
      };
    }
    __m.mountApp = mountApp;
  })();

  /* session.js */
  (function () {
    var readApk = __m.readApk;
    var mountApp = __m.mountApp;
    var commitInstaller = __m.commitInstaller;
    var readPackage = __m.readPackage;
    var removeInstalled = __m.removeInstalled;
    var websiteInstaller = __m.websiteInstaller;
    var readPe = __m.readPe;
    var deleteBlob = __m.deleteBlob;
    var deleteBlobDatabase = __m.deleteBlobDatabase;
    var getBlob = __m.getBlob;
    var putBlob = __m.putBlob;
    var basename = __m.basename;
    var join = __m.join;
    var mountIcon = __m.mountIcon;
    var WALLPAPERS = __m.WALLPAPERS;
    var IMAGE_EXT = new Set(["png", "jpg", "jpeg", "gif", "webp", "svg", "bmp"]);
    var AUDIO_EXT = new Set(["mp3", "ogg", "wav", "m4a", "flac", "aac"]);
    var TEXT_EXT = new Set(["txt", "md", "json", "js", "css", "html", "svg", "xml", "csv", "log", "sh", "conf", "ini", "yml", "yaml", "text"]);
    function startSession(_ref12) {
      var fs = _ref12.fs,
        packages = _ref12.packages,
        prefs = _ref12.prefs,
        native = _ref12.native,
        desktop = _ref12.desktop,
        bootAt = _ref12.bootAt,
        onLock = _ref12.onLock;
      fs.onRelease = function (node) {
        if (node.encoding === "native") native.deleteImport(node.fileName);
        if (node.encoding === "blob" && node.id) deleteBlob(node.id);
      };
      desktop.replaceChildren();
      var panel = document.createElement("header");
      panel.id = "panel";
      var workspace = document.createElement("main");
      workspace.id = "workspace";
      var iconsLayer = document.createElement("div");
      iconsLayer.className = "desk-icons";
      workspace.append(iconsLayer);
      var dock = document.createElement("nav");
      dock.id = "dock";
      var dockInner = document.createElement("div");
      dockInner.className = "dock-inner";
      dock.append(dockInner);
      var overview = document.createElement("section");
      overview.id = "overview";
      overview.hidden = true;
      var quick = document.createElement("section");
      quick.id = "quick";
      quick.hidden = true;
      var context = document.createElement("div");
      context.id = "context-menu";
      context.hidden = true;
      var toasts = document.createElement("div");
      toasts.id = "toasts";
      var shade = document.createElement("section");
      shade.id = "shade";
      shade.hidden = true;
      var volumeHud = document.createElement("div");
      volumeHud.id = "volume-hud";
      volumeHud.hidden = true;
      var shadeHandle = document.createElement("div");
      shadeHandle.id = "shade-handle";
      desktop.append(panel, workspace, dock, overview, quick, shade, shadeHandle, context, toasts, volumeHud);
      if (native.listAndroidApps) packages.setAndroidApps(native.listAndroidApps());
      var windows = new Map();
      var seq = 0;
      var zTop = 10;
      var activeId = 0;
      var importBox = null;
      var selectedId = "";
      var currentDesk = 0;
      var deskCount = 3;
      var host = {
        openApp: function openApp(id, args) {
          launch(id, args);
        },
        openPath: function openPath(path) {
          _openPath(path);
        },
        notify: notify,
        reboot: function reboot() {
          location.reload();
        },
        lock: function lock() {
          onLock();
        },
        openUrl: function openUrl(url) {
          native.openBrowser(url || "");
        },
        installGrv: function installGrv(path) {
          askInstallGrv(path);
        },
        importFolder: function importFolder(dir) {
          beginImport("folder", dir);
        },
        importFiles: function importFiles(dir) {
          beginImport("files", dir);
        },
        listWindows: function listWindows() {
          return _toConsumableArray(windows.values()).map(function (win) {
            return {
              pid: win.id,
              app: win.appId,
              title: win.title
            };
          });
        },
        get uptime() {
          return (Date.now() - bootAt) / 1000;
        },
        get theme() {
          return prefs.data.theme;
        },
        get resolution() {
          return "".concat(window.innerWidth, "x").concat(window.innerHeight);
        },
        readNativeText: function readNativeText(name) {
          return native.readText(name);
        }
      };
      function notify(title, body) {
        if (prefs.data.notifyEnabled === false) return;
        var toast = document.createElement("div");
        toast.className = "toast";
        toast.setAttribute("role", "status");
        var strong = document.createElement("strong");
        strong.textContent = title;
        toast.append(strong);
        if (body) {
          var text = document.createElement("p");
          text.textContent = body;
          toast.append(text);
        }
        toasts.append(toast);
        setTimeout(function () {
          return toast.remove();
        }, 4800);
      }
      function ask(_ref13) {
        var title = _ref13.title,
          text = _ref13.text,
          _ref13$ok = _ref13.ok,
          ok = _ref13$ok === void 0 ? "ОК" : _ref13$ok,
          _ref13$cancel = _ref13.cancel,
          cancel = _ref13$cancel === void 0 ? "Отмена" : _ref13$cancel,
          _ref13$danger = _ref13.danger,
          danger = _ref13$danger === void 0 ? false : _ref13$danger,
          _ref13$input = _ref13.input,
          input = _ref13$input === void 0 ? null : _ref13$input;
        return new Promise(function (resolve) {
          var back = document.createElement("div");
          back.className = "modal-back";
          var box = document.createElement("div");
          box.className = "modal";
          box.setAttribute("role", "dialog");
          var heading = document.createElement("h2");
          heading.textContent = title;
          box.append(heading);
          if (text) {
            var paragraph = document.createElement("p");
            paragraph.textContent = text;
            box.append(paragraph);
          }
          var field = input ? document.createElement("input") : null;
          if (field) {
            field.type = input.password ? "password" : "text";
            field.value = input.value || "";
            field.placeholder = input.placeholder || "";
            box.append(field);
          }
          var row = document.createElement("div");
          row.className = "row end";
          var cancelBtn = document.createElement("button");
          cancelBtn.type = "button";
          cancelBtn.className = "btn";
          cancelBtn.dataset.cancel = "1";
          cancelBtn.textContent = cancel;
          var okBtn = document.createElement("button");
          okBtn.type = "button";
          okBtn.className = danger ? "btn danger" : "btn primary";
          okBtn.textContent = ok;
          var finish = function finish(value) {
            back.remove();
            resolve(value);
          };
          cancelBtn.addEventListener("click", function () {
            return finish(input ? null : false);
          });
          okBtn.addEventListener("click", function () {
            return finish(input ? field.value : true);
          });
          box.addEventListener("keydown", function (event) {
            if (event.key === "Escape") finish(input ? null : false);
            if (event.key === "Enter" && event.target === field) finish(field.value);
          });
          row.append(cancelBtn, okBtn);
          box.append(row);
          back.append(box);
          desktop.append(back);
          (field || okBtn).focus();
        });
      }
      function openImportModal() {
        closeImportModal();
        var back = document.createElement("div");
        back.className = "modal-back";
        var box = document.createElement("div");
        box.className = "modal";
        var heading = document.createElement("h2");
        heading.textContent = "Импорт с устройства";
        var text = document.createElement("p");
        text.id = "import-progress";
        text.textContent = "Выберите папку или файлы в системном окне. Большие файлы пропускаются.";
        var cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "btn";
        cancelBtn.textContent = "Отмена";
        cancelBtn.addEventListener("click", function () {
          native.cancelImport();
          closeImportModal();
        });
        box.append(heading, text, cancelBtn);
        back.append(box);
        desktop.append(back);
        importBox = back;
      }
      function closeImportModal() {
        if (importBox) importBox.remove();
        importBox = null;
      }
      function applyNative(payload) {
        closeImportModal();
        if (!payload || payload.cancelled && !(payload.entries || []).length) return;
        var files = 0;
        try {
          fs.batch(function () {
            fs.mkdirp(payload.target || "/home/user/Imported");
            var _iterator37 = _createForOfIteratorHelper(payload.entries || []),
              _step37;
            try {
              for (_iterator37.s(); !(_step37 = _iterator37.n()).done;) {
                var entry = _step37.value;
                if (!entry || !entry.path) continue;
                if (entry.kind === "dir") fs.mkdirp(entry.path);else if (entry.fileName) {
                  fs.putSpecial(fs.uniquePath(entry.path), {
                    encoding: "native",
                    fileName: entry.fileName,
                    mime: entry.mime || "application/octet-stream",
                    size: entry.size || 0
                  });
                  files += 1;
                }
              }
            } catch (err) {
              _iterator37.e(err);
            } finally {
              _iterator37.f();
            }
          });
        } catch (error) {
          notify("Импорт", error.message);
          return;
        }
        var skipped = payload.skipped ? " \u041F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E: ".concat(payload.skipped, ".") : "";
        var tail = payload.truncated ? " Достигнут предел 400 МБ, импорт можно повторить." : "";
        notify("Импорт", files ? "\u0412 \u0434\u043E\u043C\u0430\u0448\u043D\u044E\u044E \u043F\u0430\u043F\u043A\u0443 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u0444\u0430\u0439\u043B\u043E\u0432: ".concat(files, ".").concat(skipped).concat(tail) : "\u041D\u043E\u0432\u044B\u0445 \u0444\u0430\u0439\u043B\u043E\u0432 \u043D\u0435\u0442.".concat(skipped));
      }
      window.grove = {
        onImportProgress: function onImportProgress(done) {
          var label = document.getElementById("import-progress");
          if (label) label.textContent = "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u0444\u0430\u0439\u043B\u043E\u0432: ".concat(done);
        },
        onImportFinished: function onImportFinished(payload) {
          applyNative(payload || {});
        },
        onApkReady: function onApkReady(payload) {
          showApkReady(payload || {});
        },
        onImportError: function onImportError(payload) {
          closeImportModal();
          var message = payload && payload.message ? payload.message : "Не удалось прочитать выбранное.";
          notify("Импорт не выполнен", message);
        },
        onHome: function onHome() {
          var active = windows.get(activeId);
          if (active && !active.min) {
            active.min = true;
            activeId = 0;
            place(active);
            renderDock();
          }
          overview.hidden = true;
          quick.hidden = true;
          shade.hidden = true;
        },
        onRecents: function onRecents() {
          overview.hidden = false;
          renderOverview();
        },
        onVolume: function onVolume(percent) {
          volumeHud.textContent = "\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C ".concat(percent, "%");
          volumeHud.hidden = false;
          clearTimeout(volumeHud._t);
          volumeHud._t = setTimeout(function () {
            volumeHud.hidden = true;
          }, 1400);
        },
        onWallpaper: function onWallpaper(url) {
          prefs.update({
            wallpaper: "custom",
            customWallpaper: url
          });
        },
        onMediaChanged: function onMediaChanged() {},
        onNativeFile: function onNativeFile() {
          notify("Файлы", "Файл скопирован на диск устройства.");
        },
        onZipPicked: function onZipPicked() {},
        onApkPicked: function onApkPicked(path) {
          showApkFile(path);
        },
        onResumeGrove: function onResumeGrove() {
          if (prefs.data.pin && !desktop.hidden) onLock();
        },
        onBack: function onBack() {
          var modal = desktop.querySelector(".modal-back");
          if (modal) {
            var cancel = modal.querySelector("[data-cancel]");
            if (cancel) cancel.click();else closeImportModal();
            return true;
          }
          if (!overview.hidden) {
            overview.hidden = true;
            return true;
          }
          if (!quick.hidden) {
            quick.hidden = true;
            return true;
          }
          if (!shade.hidden) {
            shade.hidden = true;
            return true;
          }
          if (!context.hidden) {
            context.hidden = true;
            return true;
          }
          var active = windows.get(activeId);
          if (active && !active.min) {
            active.min = true;
            activeId = 0;
            place(active);
            renderDock();
            return true;
          }
          return false;
        }
      };
      function ingestFiles(_x0, _x1) {
        return _ingestFiles.apply(this, arguments);
      }
      function _ingestFiles() {
        _ingestFiles = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(fileList, dir) {
          var files, label, count, skipped, bytes, _iterator54, _step55, file, segments, folder, _iterator55, _step56, part, full, ext, text, id, _t11, _t12;
          return _regenerator().w(function (_context16) {
            while (1) switch (_context16.p = _context16.n) {
              case 0:
                files = _toConsumableArray(fileList);
                if (files.length) {
                  _context16.n = 1;
                  break;
                }
                return _context16.a(2);
              case 1:
                openImportModal();
                label = document.getElementById("import-progress");
                count = 0;
                skipped = 0;
                bytes = 0;
                _context16.p = 2;
                _iterator54 = _createForOfIteratorHelper(files);
                _context16.p = 3;
                _iterator54.s();
              case 4:
                if ((_step55 = _iterator54.n()).done) {
                  _context16.n = 12;
                  break;
                }
                file = _step55.value;
                if (label) label.textContent = "\u0427\u0442\u0435\u043D\u0438\u0435 ".concat(count + 1, " \u0438\u0437 ").concat(files.length);
                if (!(file.size > 64 * 1024 * 1024 || bytes > 400 * 1024 * 1024)) {
                  _context16.n = 5;
                  break;
                }
                skipped += 1;
                return _context16.a(3, 11);
              case 5:
                segments = (file.webkitRelativePath || file.name).split("/").filter(function (part) {
                  return part && part !== "." && part !== "..";
                });
                if (segments.length) {
                  _context16.n = 6;
                  break;
                }
                return _context16.a(3, 11);
              case 6:
                folder = dir;
                fs.mkdirp(folder);
                _iterator55 = _createForOfIteratorHelper(segments.slice(0, -1));
                try {
                  for (_iterator55.s(); !(_step56 = _iterator55.n()).done;) {
                    part = _step56.value;
                    folder = join(folder, part);
                    fs.mkdirp(folder);
                  }
                } catch (err) {
                  _iterator55.e(err);
                } finally {
                  _iterator55.f();
                }
                full = fs.uniquePath(join(folder, segments[segments.length - 1]));
                ext = segments[segments.length - 1].split(".").pop().toLowerCase();
                if (!((file.type.startsWith("text/") || TEXT_EXT.has(ext)) && file.size < 800000)) {
                  _context16.n = 8;
                  break;
                }
                _context16.n = 7;
                return file.text();
              case 7:
                text = _context16.v;
                fs.writeText(full, text);
                _context16.n = 10;
                break;
              case 8:
                id = crypto.randomUUID && crypto.randomUUID() || "blob-".concat(Date.now(), "-").concat(count);
                _context16.n = 9;
                return putBlob(id, file);
              case 9:
                fs.putSpecial(full, {
                  encoding: "blob",
                  id: id,
                  mime: file.type || "application/octet-stream",
                  size: file.size
                });
              case 10:
                bytes += file.size;
                count += 1;
              case 11:
                _context16.n = 4;
                break;
              case 12:
                _context16.n = 14;
                break;
              case 13:
                _context16.p = 13;
                _t11 = _context16.v;
                _iterator54.e(_t11);
              case 14:
                _context16.p = 14;
                _iterator54.f();
                return _context16.f(14);
              case 15:
                _context16.n = 17;
                break;
              case 16:
                _context16.p = 16;
                _t12 = _context16.v;
                closeImportModal();
                notify("Импорт", _t12.message);
                return _context16.a(2);
              case 17:
                closeImportModal();
                notify("Импорт", count ? "\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E \u0444\u0430\u0439\u043B\u043E\u0432: ".concat(count).concat(skipped ? ", \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E: ".concat(skipped) : "", ".") : "Нечего копировать.");
              case 18:
                return _context16.a(2);
            }
          }, _callee16, null, [[3, 13, 14, 15], [2, 16]]);
        }));
        return _ingestFiles.apply(this, arguments);
      }
      function webPick(dir, directory) {
        var input = document.createElement("input");
        input.type = "file";
        input.multiple = true;
        if (directory) input.setAttribute("webkitdirectory", "");
        input.addEventListener("change", function () {
          return ingestFiles(input.files, dir);
        });
        input.click();
      }
      function beginImport(kind, dir) {
        var target = dir || "/home/user/Imported";
        fs.mkdirp(target);
        if (!native.isAndroid) {
          webPick(target, kind === "folder");
          return;
        }
        openImportModal();
        if (kind === "folder") native.pickFolder(target);else native.pickFiles(target);
      }
      function objectUrl(_x10, _x11) {
        return _objectUrl.apply(this, arguments);
      }
      function _objectUrl() {
        _objectUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(node, path) {
          var blob;
          return _regenerator().w(function (_context17) {
            while (1) switch (_context17.n) {
              case 0:
                if (node) {
                  _context17.n = 1;
                  break;
                }
                return _context17.a(2, "");
              case 1:
                if (!(node.encoding === "utf8" && /\.svg$/i.test(path || ""))) {
                  _context17.n = 2;
                  break;
                }
                return _context17.a(2, URL.createObjectURL(new Blob([node.content || ""], {
                  type: "image/svg+xml"
                })));
              case 2:
                if (!(node.encoding === "native" && node.fileName)) {
                  _context17.n = 3;
                  break;
                }
                return _context17.a(2, native.importUrl(node.fileName));
              case 3:
                if (!(node.encoding === "blob" && node.id)) {
                  _context17.n = 5;
                  break;
                }
                _context17.n = 4;
                return getBlob(node.id);
              case 4:
                blob = _context17.v;
                return _context17.a(2, blob ? URL.createObjectURL(blob) : "");
              case 5:
                return _context17.a(2, "");
            }
          }, _callee17);
        }));
        return _objectUrl.apply(this, arguments);
      }
      function factoryReset() {
        native.clearImports();
        deleteBlobDatabase();
        localStorage.clear();
        if (native.isAndroid) {
          native.writeText("/internal/GroveOS/state/grove.prefs.v1.json", "");
          native.writeText("/internal/GroveOS/state/grove.packages.v1.json", "");
          native.writeText("/internal/GroveOS/state/grove.fs.v1.json", "");
        }
        location.reload();
      }
      function extOf(path) {
        var name = basename(path).toLowerCase();
        var dot = name.lastIndexOf(".");
        return dot >= 0 ? name.slice(dot + 1) : "";
      }
      function _openPath(path) {
        var st = fs.stat(path);
        if (!st) return;
        var ext = extOf(path);
        if (st.type === "dir") launch("files", {
          path: path
        });else if (ext === "grv") askInstallGrv(path);else if (ext === "gapp") showInstallerFile(path);else if (ext === "apk") showApkFile(path);else if (ext === "exe" || ext === "dll") showProgram(path, st);else if (IMAGE_EXT.has(ext)) launch(defaultApp("image"), {
          path: path
        });else if (AUDIO_EXT.has(ext)) launch(defaultApp("audio"), {
          path: path
        });else if (TEXT_EXT.has(ext) || !ext) launch(defaultApp("text"), {
          path: path
        });else launch(defaultApp("text"), {
          path: path
        });
      }
      function headBytes(_x12) {
        return _headBytes.apply(this, arguments);
      }
      function _headBytes() {
        _headBytes = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(node) {
          var encoded, binary, out, i, blob, _t13, _t14;
          return _regenerator().w(function (_context18) {
            while (1) switch (_context18.n) {
              case 0:
                if (!(node.encoding === "native" && node.fileName)) {
                  _context18.n = 2;
                  break;
                }
                encoded = native.readHead(node.fileName);
                if (encoded) {
                  _context18.n = 1;
                  break;
                }
                return _context18.a(2, null);
              case 1:
                binary = atob(encoded);
                out = new Uint8Array(binary.length);
                for (i = 0; i < binary.length; i += 1) out[i] = binary.charCodeAt(i);
                return _context18.a(2, out);
              case 2:
                if (!(node.encoding === "blob" && node.id)) {
                  _context18.n = 6;
                  break;
                }
                _context18.n = 3;
                return getBlob(node.id);
              case 3:
                blob = _context18.v;
                if (blob) {
                  _context18.n = 4;
                  break;
                }
                return _context18.a(2, null);
              case 4:
                _t13 = Uint8Array;
                _context18.n = 5;
                return blob.slice(0, 65536).arrayBuffer();
              case 5:
                _t14 = _context18.v;
                return _context18.a(2, new _t13(_t14));
              case 6:
                return _context18.a(2, null);
            }
          }, _callee18);
        }));
        return _headBytes.apply(this, arguments);
      }
      function showProgram(_x13, _x14) {
        return _showProgram.apply(this, arguments);
      }
      function _showProgram() {
        _showProgram = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(path, node) {
          var bytes, info, back, box, heading, text, extra, row, save, close;
          return _regenerator().w(function (_context19) {
            while (1) switch (_context19.n) {
              case 0:
                _context19.n = 1;
                return headBytes(node);
              case 1:
                bytes = _context19.v;
                info = bytes ? readPe(bytes) : {
                  ok: false,
                  error: "Начало файла прочитать не удалось."
                };
                back = document.createElement("div");
                back.className = "modal-back";
                box = document.createElement("div");
                box.className = "modal";
                box.setAttribute("role", "dialog");
                heading = document.createElement("h2");
                heading.textContent = basename(path);
                text = document.createElement("p");
                if (!info.ok) text.textContent = info.error;else {
                  extra = info.markers.length ? " ".concat(info.markers.join(", "), ".") : "";
                  text.textContent = "".concat(info.kind, ", ").concat(info.format, ", ").concat(info.machine, ", ").concat(info.subsystem, ". \u0420\u0430\u0437\u0434\u0435\u043B\u043E\u0432: ").concat(info.sections, ".").concat(extra, " \u042D\u0442\u043E \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0430 Windows, \u0435\u0451 \u043A\u043E\u0434 \u0437\u0434\u0435\u0441\u044C \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F. \u041F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F Grove \u0441\u0442\u0430\u0432\u044F\u0442\u0441\u044F \u0438\u0437 \u0444\u0430\u0439\u043B\u0430 .gapp.");
                }
                row = document.createElement("div");
                row.className = "row end";
                if (node.encoding === "native" && node.fileName) {
                  save = document.createElement("button");
                  save.type = "button";
                  save.className = "btn";
                  save.textContent = "В загрузки устройства";
                  save.addEventListener("click", function () {
                    return native.saveImport(node.fileName);
                  });
                  row.append(save);
                }
                close = document.createElement("button");
                close.type = "button";
                close.className = "btn primary";
                close.textContent = "Закрыть";
                close.addEventListener("click", function () {
                  return back.remove();
                });
                row.append(close);
                box.append(heading, text, row);
                back.append(box);
                desktop.append(back);
              case 2:
                return _context19.a(2);
            }
          }, _callee19);
        }));
        return _showProgram.apply(this, arguments);
      }
      function readWhole(_x15) {
        return _readWhole.apply(this, arguments);
      }
      function _readWhole() {
        _readWhole = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(path) {
          var node, text, blob, url, response, _t15, _t16, _t17, _t18, _t19;
          return _regenerator().w(function (_context20) {
            while (1) switch (_context20.n) {
              case 0:
                node = fs.stat(path);
                if (!(!node || node.type !== "file")) {
                  _context20.n = 1;
                  break;
                }
                return _context20.a(2, null);
              case 1:
                if (!(node.encoding === "utf8")) {
                  _context20.n = 2;
                  break;
                }
                text = fs.readText(path);
                return _context20.a(2, text.ok ? new TextEncoder().encode(text.text) : null);
              case 2:
                if (!(node.encoding === "blob" && node.id)) {
                  _context20.n = 7;
                  break;
                }
                _context20.n = 3;
                return getBlob(node.id);
              case 3:
                blob = _context20.v;
                if (!blob) {
                  _context20.n = 5;
                  break;
                }
                _t16 = Uint8Array;
                _context20.n = 4;
                return blob.arrayBuffer();
              case 4:
                _t17 = _context20.v;
                _t15 = new _t16(_t17);
                _context20.n = 6;
                break;
              case 5:
                _t15 = null;
              case 6:
                return _context20.a(2, _t15);
              case 7:
                if (!(node.encoding === "native" && node.fileName)) {
                  _context20.n = 12;
                  break;
                }
                url = native.importUrl(node.fileName);
                if (url) {
                  _context20.n = 8;
                  break;
                }
                return _context20.a(2, null);
              case 8:
                _context20.n = 9;
                return fetch(url);
              case 9:
                response = _context20.v;
                if (response.ok) {
                  _context20.n = 10;
                  break;
                }
                return _context20.a(2, null);
              case 10:
                _t18 = Uint8Array;
                _context20.n = 11;
                return response.arrayBuffer();
              case 11:
                _t19 = _context20.v;
                return _context20.a(2, new _t18(_t19));
              case 12:
                return _context20.a(2, null);
            }
          }, _callee20);
        }));
        return _readWhole.apply(this, arguments);
      }
      function showInstallerFile(_x16) {
        return _showInstallerFile.apply(this, arguments);
      }
      function _showInstallerFile() {
        _showInstallerFile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(path) {
          var bytes, _t20;
          return _regenerator().w(function (_context21) {
            while (1) switch (_context21.p = _context21.n) {
              case 0:
                bytes = null;
                _context21.p = 1;
                _context21.n = 2;
                return readWhole(path);
              case 2:
                bytes = _context21.v;
                _context21.n = 4;
                break;
              case 3:
                _context21.p = 3;
                _t20 = _context21.v;
                bytes = null;
              case 4:
                if (bytes) {
                  _context21.n = 5;
                  break;
                }
                notify("Установщик", "Файл прочитать не удалось.");
                return _context21.a(2);
              case 5:
                if (!(bytes.length > 2000000)) {
                  _context21.n = 6;
                  break;
                }
                notify("Установщик", "Файл больше 2 МБ.");
                return _context21.a(2);
              case 6:
                showInstaller(bytes, basename(path));
              case 7:
                return _context21.a(2);
            }
          }, _callee21, null, [[1, 3]]);
        }));
        return _showInstallerFile.apply(this, arguments);
      }
      function chooseApk() {
        if (native.isAndroid) {
          native.pickApk();
          notify("APK", "Выберите пакет. Android прочитает его и откроет свой установщик.");
          return;
        }
        apkInput.click();
      }
      var apkInput = document.createElement("input");
      apkInput.type = "file";
      apkInput.accept = ".apk,application/vnd.android.package-archive";
      apkInput.hidden = true;
      apkInput.addEventListener("change", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15() {
        var file, _t0, _t1, _t10;
        return _regenerator().w(function (_context15) {
          while (1) switch (_context15.n) {
            case 0:
              file = apkInput.files && apkInput.files[0];
              apkInput.value = "";
              if (file) {
                _context15.n = 1;
                break;
              }
              return _context15.a(2);
            case 1:
              _t0 = showApkParsed;
              _t1 = Uint8Array;
              _context15.n = 2;
              return file.arrayBuffer();
            case 2:
              _t10 = _context15.v;
              _t0(new _t1(_t10), file.name);
            case 3:
              return _context15.a(2);
          }
        }, _callee15);
      })));
      desktop.append(apkInput);
      function showApkFile(_x17) {
        return _showApkFile.apply(this, arguments);
      }
      function _showApkFile() {
        _showApkFile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(path) {
          var info, bytes, _t21;
          return _regenerator().w(function (_context22) {
            while (1) switch (_context22.p = _context22.n) {
              case 0:
                if (!(native.isAndroid && native.inspectApk)) {
                  _context22.n = 1;
                  break;
                }
                info = native.inspectApk(path);
                showApkDialog({
                  ok: !!info.ok,
                  error: info.error,
                  label: info.title || basename(path),
                  package: info.package || "",
                  version: info.version || "",
                  path: path,
                  local: false,
                  beta: true
                });
                return _context22.a(2);
              case 1:
                bytes = null;
                _context22.p = 2;
                _context22.n = 3;
                return readWhole(path);
              case 3:
                bytes = _context22.v;
                _context22.n = 5;
                break;
              case 4:
                _context22.p = 4;
                _t21 = _context22.v;
                bytes = null;
              case 5:
                if (bytes) {
                  _context22.n = 6;
                  break;
                }
                notify("APK", "Файл прочитать не удалось.");
                return _context22.a(2);
              case 6:
                showApkParsed(bytes, basename(path));
              case 7:
                return _context22.a(2);
            }
          }, _callee22, null, [[2, 4]]);
        }));
        return _showApkFile.apply(this, arguments);
      }
      function showApkParsed(bytes, name) {
        var info = readApk(bytes);
        showApkDialog({
          ok: info.ok,
          error: info.error,
          label: name || "APK",
          package: "",
          version: "",
          files: info.files || 0,
          local: true
        });
      }
      function showApkReady(info) {
        showApkDialog({
          ok: !!info.ok,
          error: info.error,
          label: info.label || "APK",
          package: info.package || "",
          version: info.version || "",
          versionCode: info.versionCode,
          size: info.size,
          local: false
        });
      }
      function showApkDialog(info) {
        var back = document.createElement("div");
        back.className = "modal-back";
        var box = document.createElement("div");
        box.className = "modal installer-modal";
        box.setAttribute("role", "dialog");
        var heading = document.createElement("h2");
        heading.textContent = info.ok ? info.label : "APK";
        var text = document.createElement("p");
        if (!info.ok) text.textContent = info.error || "Пакет прочитать не удалось.";else if (info.local) {
          text.textContent = "\u0410\u0440\u0445\u0438\u0432 Android: AndroidManifest.xml \u0438 classes.dex, \u0444\u0430\u0439\u043B\u043E\u0432 \u0432 \u043D\u0430\u0447\u0430\u043B\u0435 \u0430\u0440\u0445\u0438\u0432\u0430: ".concat(info.files, ". \u042D\u0442\u043E \u0431\u0435\u0442\u0430-\u0444\u0443\u043D\u043A\u0446\u0438\u044F. APK \u043D\u0435 \u043F\u0440\u0435\u0434\u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D \u0434\u043B\u044F Grove OS, \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u043C\u043E\u0436\u0435\u0442 \u043F\u043E\u0439\u0442\u0438 \u043D\u0435 \u0442\u0430\u043A.");
        } else {
          var version = info.version ? ", \u0432\u0435\u0440\u0441\u0438\u044F ".concat(info.version) : "";
          text.textContent = "".concat(info.label || info.package).concat(version, ". \u0411\u0435\u0442\u0430: \u0432\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435, \u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u043D\u0435\u0441\u043E\u0432\u043C\u0435\u0441\u0442\u0438\u043C\u043E \u0441 \u0434\u0430\u043D\u043D\u043E\u0439 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0439 \u0441\u0438\u0441\u0442\u0435\u043C\u043E\u0439? Grove OS \u043C\u043E\u0436\u0435\u0442 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0435\u0433\u043E \u043D\u0435 \u0442\u0430\u043A, \u043A\u0430\u043A Android.");
        }
        var row = document.createElement("div");
        row.className = "row end";
        row.append(modalButton("Нет", "btn", function () {
          return closeModal(back);
        }));
        if (info.ok && native.isAndroid && (info.path || !info.local)) {
          row.append(modalButton("Да", "btn primary", function () {
            if (info.path) native.installApk(info.path);else native.installStagedApk();
            closeModal(back);
            notify("Бета", "Открыт установщик Android. После установки приложение можно вынести на главный экран.");
            setTimeout(function () {
              if (native.listAndroidApps) packages.setAndroidApps(native.listAndroidApps());
              if (info.package) addDesktop("android:" + info.package);
              renderDesktop();
              renderDock();
            }, 4000);
          }));
        }
        box.append(heading, text, row);
        back.append(box);
        back.addEventListener("click", function (event) {
          if (event.target === back) closeModal(back);
        });
        desktop.append(back);
      }
      function closeModal(back) {
        back.remove();
      }
      function askInstallGrv(_x18) {
        return _askInstallGrv.apply(this, arguments);
      }
      function _askInstallGrv() {
        _askInstallGrv = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(path) {
          var info, title, yes, result, html;
          return _regenerator().w(function (_context23) {
            while (1) switch (_context23.n) {
              case 0:
                info = native.inspectGrv ? native.inspectGrv(path) : {
                  ok: false,
                  error: "установщик недоступен"
                };
                if (info.ok) {
                  _context23.n = 1;
                  break;
                }
                notify("Пакет .grv", info.error || "Пакет прочитать не удалось.");
                return _context23.a(2);
              case 1:
                title = info.manifest && info.manifest.title || "приложение";
                _context23.n = 2;
                return ask({
                  title: "\u0425\u043E\u0442\u0438\u0442\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 ".concat(title, "?"),
                  text: info.manifest && info.manifest.summary || path,
                  ok: "Установить",
                  cancel: "Отмена"
                });
              case 2:
                yes = _context23.v;
                if (yes) {
                  _context23.n = 3;
                  break;
                }
                return _context23.a(2);
              case 3:
                result = native.installGrv(path);
                if (result.ok) {
                  _context23.n = 4;
                  break;
                }
                notify("Установка", result.error || "Не удалось установить");
                return _context23.a(2);
              case 4:
                packages.installApp({
                  kind: "page",
                  id: result.id,
                  title: result.title || result.id,
                  summary: info.manifest && info.manifest.summary || "Приложение Grove",
                  names: [result.id],
                  publisher: info.manifest && info.manifest.publisher || "Grove",
                  version: info.manifest && info.manifest.version || "1.0.0"
                });
                html = native.readGrvApp(result.id);
                if (html && html.ok && html.html) {
                  fs.mkdirp("/usr/apps/".concat(result.id));
                  fs.writeText("/usr/apps/".concat(result.id, "/index.html"), html.html);
                }
                renderDesktop();
                renderDock();
                notify("Установлено", result.title || result.id);
              case 5:
                return _context23.a(2);
            }
          }, _callee23);
        }));
        return _askInstallGrv.apply(this, arguments);
      }
      function showInstaller(bytes, label) {
        var back = document.createElement("div");
        back.className = "modal-back";
        var box = document.createElement("div");
        box.className = "modal installer-modal";
        box.setAttribute("role", "dialog");
        var heading = document.createElement("h2");
        heading.textContent = label || "Установщик";
        var status = document.createElement("p");
        var row = document.createElement("div");
        row.className = "row end";
        box.append(heading, status, row);
        back.append(box);
        desktop.append(back);
        back.addEventListener("click", function (event) {
          if (event.target === back) closeModal(back);
        });
        readPackage(bytes).then(function (parsed) {
          if (!back.isConnected) return;
          if (!parsed.ok) {
            status.textContent = parsed.error;
            row.append(modalButton("Закрыть", "btn primary", function () {
              return closeModal(back);
            }));
            return;
          }
          var manifest = parsed.manifest;
          heading.textContent = manifest.title;
          var kind = manifest.kind === "builtin" ? "Программа Grove OS" : manifest.kind === "web" ? "\u0412\u0435\u0431-\u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435: ".concat(manifest.url) : "\u0424\u0430\u0439\u043B\u044B \u0440\u0430\u0441\u043F\u0430\u043A\u0443\u044E\u0442\u0441\u044F \u0432 /usr/apps/".concat(manifest.id);
          status.textContent = "".concat(manifest.publisher, " \xB7 ").concat(manifest.versionName, ". ").concat(manifest.summary, " ").concat(kind, ".");
          var installed = manifest.kind === "builtin" ? packages.isInstalled(manifest.package) : packages.isInstalled(manifest.id);
          row.append(modalButton("Отмена", "btn", function () {
            return closeModal(back);
          }));
          row.append(modalButton(installed ? "Обновить" : "Установить", "btn primary", function () {
            var result = commitInstaller(packages, fs, parsed);
            if (!result.ok) {
              status.textContent = result.error;
              return;
            }
            var unpacked = result.unpacked ? " \u0420\u0430\u0441\u043F\u0430\u043A\u043E\u0432\u0430\u043D\u043E \u0444\u0430\u0439\u043B\u043E\u0432: ".concat(result.unpacked, ".") : "";
            status.textContent = "".concat(result.pkg.title, " ").concat(result.already ? "обновлено" : "установлено", ".").concat(unpacked);
            row.replaceChildren();
            row.append(modalButton("Закрыть", "btn", function () {
              return closeModal(back);
            }));
            row.append(modalButton("Открыть", "btn primary", function () {
              closeModal(back);
              launch(result.pkg.id);
            }));
            renderDesktop();
            renderDock();
            if (!overview.hidden) renderOverview();
          }));
        }).catch(function () {
          status.textContent = "Установщик прочитать не удалось.";
          row.append(modalButton("Закрыть", "btn primary", function () {
            return closeModal(back);
          }));
        });
      }
      function showSiteForm() {
        var back = document.createElement("div");
        back.className = "modal-back";
        var box = document.createElement("div");
        box.className = "modal installer-modal";
        box.setAttribute("role", "dialog");
        var heading = document.createElement("h2");
        heading.textContent = "Установить сайт";
        var copy = document.createElement("p");
        copy.textContent = "Вставьте адрес https. Сайт станет приложением и откроется в браузере Grove: почта, документы, видео, карты.";
        var url = document.createElement("input");
        url.type = "url";
        url.placeholder = "https://";
        url.setAttribute("aria-label", "Адрес сайта");
        var title = document.createElement("input");
        title.type = "text";
        title.placeholder = "Название";
        title.setAttribute("aria-label", "Название");
        var status = document.createElement("p");
        status.className = "muted";
        var row = document.createElement("div");
        row.className = "row end";
        var cancel = modalButton("Отмена", "btn", function () {
          return closeModal(back);
        });
        var save = modalButton("Установить", "btn primary", function () {
          var parsed = websiteInstaller(url.value, title.value);
          if (!parsed.ok) {
            status.textContent = parsed.error;
            return;
          }
          closeModal(back);
          showInstaller(new TextEncoder().encode(JSON.stringify({
            format: "grove-app",
            version: 1,
            kind: "web",
            id: parsed.manifest.id,
            title: parsed.manifest.title,
            summary: parsed.manifest.summary,
            url: parsed.manifest.url,
            publisher: parsed.manifest.publisher,
            names: parsed.manifest.names,
            color: parsed.manifest.color,
            appVersion: parsed.manifest.versionName
          })), parsed.manifest.title);
        });
        row.append(cancel, save);
        box.append(heading, copy, url, title, status, row);
        back.append(box);
        desktop.append(back);
        back.addEventListener("click", function (event) {
          if (event.target === back) closeModal(back);
        });
        setTimeout(function () {
          return url.focus();
        }, 30);
      }
      function modalButton(label, className, action) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = className;
        button.textContent = label;
        button.addEventListener("click", action);
        return button;
      }
      function defaultApp(kind) {
        var id = prefs.data.defaults && prefs.data.defaults[kind];
        if (id && packages.get(id)) return id;
        return kind === "image" ? "images" : kind === "audio" ? "music" : "editor";
      }
      function place(win) {
        win.el.style.left = "".concat(win.x, "px");
        win.el.style.top = "".concat(win.y, "px");
        win.el.style.width = "".concat(win.w, "px");
        win.el.style.height = "".concat(win.h, "px");
        win.el.style.zIndex = String(win.z);
        win.el.classList.toggle("active", win.id === activeId && !win.min);
        win.el.hidden = !!win.min || win.desk !== currentDesk;
      }
      function snap(win, side) {
        if (!win.snap) win.restore = {
          x: win.x,
          y: win.y,
          w: win.w,
          h: win.h
        };
        win.max = false;
        win.min = false;
        win.snap = side;
        win.desk = currentDesk;
        var width = workspace.clientWidth;
        var height = workspace.clientHeight;
        win.y = 0;
        win.h = height;
        win.w = Math.floor(width / 2);
        win.x = side === "left" ? 0 : width - win.w;
        place(win);
      }
      function showDesk(index) {
        currentDesk = Math.max(0, Math.min(deskCount - 1, index));
        activeId = 0;
        var _iterator38 = _createForOfIteratorHelper(windows.values()),
          _step38;
        try {
          for (_iterator38.s(); !(_step38 = _iterator38.n()).done;) {
            var win = _step38.value;
            place(win);
          }
        } catch (err) {
          _iterator38.e(err);
        } finally {
          _iterator38.f();
        }
        renderDesks();
        renderDock();
      }
      function focus(id) {
        var win = windows.get(id);
        if (!win) return;
        win.min = false;
        win.z = ++zTop;
        activeId = id;
        var _iterator39 = _createForOfIteratorHelper(windows.values()),
          _step39;
        try {
          for (_iterator39.s(); !(_step39 = _iterator39.n()).done;) {
            var item = _step39.value;
            item.el.classList.toggle("active", item.id === id);
          }
        } catch (err) {
          _iterator39.e(err);
        } finally {
          _iterator39.f();
        }
        place(win);
        renderDock();
      }
      function closeWin(id) {
        var win = windows.get(id);
        if (!win) return;
        if (typeof win.cleanup === "function") win.cleanup();
        win.el.remove();
        windows.delete(id);
        if (activeId === id) activeId = 0;
        renderDock();
      }
      function toggleMax(win) {
        if (win.max) {
          win.max = false;
          if (win.restore) Object.assign(win, win.restore);
        } else {
          win.restore = {
            x: win.x,
            y: win.y,
            w: win.w,
            h: win.h
          };
          win.max = true;
          win.x = 0;
          win.y = 0;
          win.w = workspace.clientWidth;
          win.h = workspace.clientHeight;
        }
        win.min = false;
        place(win);
      }
      function bindDrag(win, titlebar) {
        titlebar.addEventListener("pointerdown", function (event) {
          if (event.button !== 0 || event.target.closest("button")) return;
          focus(win.id);
          if (win.max) return;
          titlebar.setPointerCapture(event.pointerId);
          var origin = {
            x: event.clientX,
            y: event.clientY,
            left: win.x,
            top: win.y
          };
          var move = function move(ev) {
            win.x = origin.left + (ev.clientX - origin.x);
            win.y = Math.max(0, origin.top + (ev.clientY - origin.y));
            win.x = Math.min(Math.max(win.x, 72 - win.w), workspace.clientWidth - 72);
            place(win);
          };
          var _up = function up(ev) {
            titlebar.removeEventListener("pointermove", move);
            titlebar.removeEventListener("pointerup", _up);
            var box = workspace.getBoundingClientRect();
            if (workspace.clientWidth > 720 && ev.clientX <= box.left + 28) snap(win, "left");else if (workspace.clientWidth > 720 && ev.clientX >= box.right - 28) snap(win, "right");else if (win.y < 8 && ev.clientY < box.top + 36 && workspace.clientWidth > 720) toggleMax(win);else win.snap = "";
          };
          titlebar.addEventListener("pointermove", move);
          titlebar.addEventListener("pointerup", _up);
        });
        titlebar.addEventListener("dblclick", function () {
          return toggleMax(win);
        });
      }
      function bindResize(win, handle, dir) {
        handle.addEventListener("pointerdown", function (event) {
          event.stopPropagation();
          if (win.max) return;
          focus(win.id);
          var origin = {
            x: event.clientX,
            y: event.clientY,
            left: win.x,
            top: win.y,
            w: win.w,
            h: win.h
          };
          var move = function move(ev) {
            var dx = ev.clientX - origin.x;
            var dy = ev.clientY - origin.y;
            var left = origin.left,
              top = origin.top,
              w = origin.w,
              h = origin.h;
            if (dir.includes("e")) w += dx;
            if (dir.includes("s")) h += dy;
            if (dir.includes("w")) {
              w -= dx;
              left += dx;
            }
            if (dir.includes("n")) {
              h -= dy;
              top += dy;
            }
            win.w = Math.max(280, Math.min(w, workspace.clientWidth));
            win.h = Math.max(160, Math.min(h, workspace.clientHeight));
            win.x = left;
            win.y = Math.max(0, top);
            place(win);
          };
          var _up2 = function up() {
            handle.removeEventListener("pointermove", move);
            handle.removeEventListener("pointerup", _up2);
          };
          handle.addEventListener("pointermove", move);
          handle.addEventListener("pointerup", _up2);
        });
      }
      function makeApi(win) {
        return _defineProperty(_defineProperty(_defineProperty(_defineProperty({
          args: win.args,
          fs: fs,
          packages: packages,
          native: native,
          prefs: prefs,
          host: host,
          setTitle: function setTitle(title) {
            win.title = title;
            win.titleEl.textContent = title;
            renderDock();
          },
          close: function close() {
            closeWin(win.id);
          },
          openApp: launch,
          notify: notify,
          ask: ask,
          importFiles: function importFiles(dir) {
            return beginImport("files", dir);
          },
          importFolder: function importFolder(dir) {
            return beginImport("folder", dir);
          },
          openPath: _openPath,
          installGrv: askInstallGrv,
          openInstaller: function openInstaller(bytes, name) {
            showInstaller(bytes, name);
          },
          pickApk: function pickApk() {
            chooseApk();
          },
          pinAndroid: function pinAndroid(id) {
            if (native.listAndroidApps) packages.setAndroidApps(native.listAndroidApps());
            addDesktop(id);
            renderDesktop();
            notify("Бета", "Приложение Android вынесено на главный экран.");
          },
          showApkBytes: function showApkBytes(bytes, name) {
            showApkParsed(bytes, name);
          },
          installSite: function installSite() {
            showSiteForm();
          }
        }, "installGrv", askInstallGrv), "removePackage", function removePackage(id) {
          var result = removeInstalled(packages, fs, id);
          if (result.ok) {
            renderDesktop();
            renderDock();
          }
          return result;
        }), "objectUrl", objectUrl), "factoryReset", factoryReset);
      }
      function openWindow(appId, args) {
        var pkg = packages.get(appId);
        var id = ++seq;
        var narrow = workspace.clientWidth < 760;
        var shift = windows.size % 5;
        var win = {
          id: id,
          appId: appId,
          args: args || {},
          title: pkg ? pkg.title : appId,
          x: narrow ? 0 : 18 + shift * 24,
          y: narrow ? 0 : 14 + shift * 20,
          w: narrow ? workspace.clientWidth : Math.min(860, Math.max(320, workspace.clientWidth - 36)),
          h: narrow ? workspace.clientHeight : Math.min(540, Math.max(220, workspace.clientHeight - 28)),
          z: ++zTop,
          min: false,
          max: narrow,
          desk: currentDesk,
          snap: ""
        };
        if (win.max) {
          win.x = 0;
          win.y = 0;
          win.w = workspace.clientWidth;
          win.h = workspace.clientHeight;
        }
        var el = document.createElement("section");
        el.className = "window";
        el.setAttribute("role", "dialog");
        el.setAttribute("aria-label", win.title);
        var titlebar = document.createElement("div");
        titlebar.className = "titlebar";
        var mark = document.createElement("span");
        mark.className = "win-mark";
        mountIcon(mark, appId, pkg);
        var title = document.createElement("strong");
        title.className = "win-title";
        title.textContent = win.title;
        var controls = document.createElement("div");
        controls.className = "win-controls";
        var mk = function mk(label, name, action) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "win-btn ".concat(name);
          btn.setAttribute("aria-label", label);
          btn.textContent = label === "Свернуть" ? "–" : label === "Развернуть" ? "□" : "×";
          btn.addEventListener("click", function (event) {
            event.stopPropagation();
            action();
          });
          return btn;
        };
        controls.append(mk("Свернуть", "min", function () {
          win.min = true;
          if (activeId === win.id) activeId = 0;
          place(win);
          renderDock();
        }), mk("Развернуть", "max", function () {
          return toggleMax(win);
        }), mk("Закрыть", "close", function () {
          return closeWin(win.id);
        }));
        titlebar.append(mark, title, controls);
        var body = document.createElement("div");
        body.className = "window-body";
        el.append(titlebar, body);
        for (var _i15 = 0, _arr4 = ["n", "s", "e", "w", "nw", "ne", "sw", "se"]; _i15 < _arr4.length; _i15++) {
          var dir = _arr4[_i15];
          var handle = document.createElement("i");
          handle.className = "resize ".concat(dir);
          el.append(handle);
          bindResize(win, handle, dir);
        }
        el.addEventListener("pointerdown", function () {
          return focus(win.id);
        });
        workspace.append(el);
        win.el = el;
        win.titleEl = title;
        win.body = body;
        windows.set(id, win);
        bindDrag(win, titlebar);
        place(win);
        try {
          win.cleanup = mountApp(appId, body, makeApi(win));
        } catch (error) {
          body.textContent = "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435: ".concat(error.message);
        }
        focus(id);
      }
      function launch(id, args) {
        if (String(id).indexOf("android:") === 0) {
          var pkg = packages.get(id);
          if (!pkg || !native.launchAndroidApp(pkg.package)) notify("Бета", "Приложение Android не запустилось.");
          return;
        }
        if (!packages.isInstalled(id)) {
          var _pkg = packages.get(id);
          notify("Нет в системе", _pkg ? "\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \xAB".concat(_pkg.title, "\xBB: apt install ").concat(_pkg.names[0]) : "Неизвестное приложение");
          if (id !== "software" && packages.isInstalled("software")) launch("software");
          return;
        }
        if (id === "software" && !prefs.data.seenSoftware) prefs.update({
          seenSoftware: true
        });
        overview.hidden = true;
        quick.hidden = true;
        openWindow(id, args || {});
      }
      function pinList() {
        return Array.isArray(prefs.data.pinned) ? prefs.data.pinned.slice() : [];
      }
      function deskList() {
        return Array.isArray(prefs.data.desktop) ? prefs.data.desktop.map(function (item) {
          return _objectSpread({}, item);
        }) : [];
      }
      function onDesktop(id) {
        return deskList().some(function (item) {
          return item.id === id;
        });
      }
      function togglePin(id) {
        var list = pinList();
        prefs.update({
          pinned: list.includes(id) ? list.filter(function (item) {
            return item !== id;
          }) : [].concat(_toConsumableArray(list), [id])
        });
      }
      function addDesktop(id) {
        if (!packages.get(id) || onDesktop(id)) return;
        var list = deskList();
        var rowH = 100;
        var colH = Math.max(1, Math.floor((Math.max(workspace.clientHeight, 220) - 16) / rowH));
        var n = list.length;
        list.push({
          id: id,
          x: 16 + Math.floor(n / colH) * 96,
          y: 12 + n % colH * rowH
        });
        prefs.update({
          desktop: list
        });
      }
      function removeDesktop(id) {
        if (selectedId === id) selectedId = "";
        prefs.update({
          desktop: deskList().filter(function (item) {
            return item.id !== id;
          })
        });
      }
      function arrangeDesktop() {
        var list = deskList();
        var rowH = 100;
        var colH = Math.max(1, Math.floor((Math.max(workspace.clientHeight, 220) - 16) / rowH));
        list.forEach(function (item, index) {
          item.x = 16 + Math.floor(index / colH) * 96;
          item.y = 12 + index % colH * rowH;
        });
        prefs.update({
          desktop: list
        });
      }
      function showMenu(x, y, items) {
        context.replaceChildren();
        var rows = 0;
        var _iterator40 = _createForOfIteratorHelper(items),
          _step40;
        try {
          var _loop17 = function _loop17() {
              var item = _step40.value;
              if (!item) return 0; // continue
              if (item.sep) {
                var rule = document.createElement("div");
                rule.className = "menu-sep";
                context.append(rule);
                return 0; // continue
              }
              rows += 1;
              var entry = document.createElement("button");
              entry.type = "button";
              entry.textContent = item.label;
              entry.addEventListener("click", function () {
                context.hidden = true;
                item.action();
              });
              context.append(entry);
            },
            _ret;
          for (_iterator40.s(); !(_step40 = _iterator40.n()).done;) {
            _ret = _loop17();
            if (_ret === 0) continue;
          }
        } catch (err) {
          _iterator40.e(err);
        } finally {
          _iterator40.f();
        }
        context.hidden = false;
        var width = 268;
        var height = Math.min(window.innerHeight - 16, rows * 38 + 20);
        context.style.left = "".concat(Math.max(8, Math.min(x, window.innerWidth - width)), "px");
        context.style.top = "".concat(Math.max(8, Math.min(y, window.innerHeight - height)), "px");
      }
      function appMenu(id) {
        var pkg = packages.get(id);
        var title = pkg ? pkg.title : id;
        var pinned = pinList().includes(id);
        var placed = onDesktop(id);
        return [{
          label: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \xAB".concat(title, "\xBB"),
          action: function action() {
            return launch(id);
          }
        }, pinned ? {
          label: "Убрать с панели",
          action: function action() {
            return togglePin(id);
          }
        } : {
          label: "Закрепить на панели",
          action: function action() {
            return togglePin(id);
          }
        }, placed ? {
          label: "Убрать с рабочего стола",
          action: function action() {
            return removeDesktop(id);
          }
        } : {
          label: "Вынести на главный экран",
          action: function action() {
            return addDesktop(id);
          }
        }];
      }
      function showDesktopMenu(x, y) {
        var items = [{
          label: "Терминал",
          action: function action() {
            return launch("terminal");
          }
        }, {
          label: "Файлы",
          action: function action() {
            return launch("files");
          }
        }, {
          label: "Импорт папки",
          action: function action() {
            return beginImport("folder", "/home/user/Imported");
          }
        }, {
          sep: true
        }];
        var _iterator41 = _createForOfIteratorHelper(packages.listInstalled()),
          _step41;
        try {
          var _loop18 = function _loop18() {
            var pkg = _step41.value;
            if (onDesktop(pkg.id)) return 1; // continue
            items.push({
              label: "\u041D\u0430 \u0441\u0442\u043E\u043B: ".concat(pkg.title),
              action: function action() {
                return addDesktop(pkg.id);
              }
            });
          };
          for (_iterator41.s(); !(_step41 = _iterator41.n()).done;) {
            if (_loop18()) continue;
          }
        } catch (err) {
          _iterator41.e(err);
        } finally {
          _iterator41.f();
        }
        items.push({
          sep: true
        }, {
          label: "Упорядочить значки",
          action: arrangeDesktop
        }, {
          label: "Обои и панель",
          action: function action() {
            return launch("settings");
          }
        });
        showMenu(x, y, items);
      }
      function renderDock() {
        var pinnedShown = pinList().filter(function (id) {
          return packages.get(id);
        });
        var running = [];
        var _iterator42 = _createForOfIteratorHelper(windows.values()),
          _step42;
        try {
          for (_iterator42.s(); !(_step42 = _iterator42.n()).done;) {
            var win = _step42.value;
            if (!pinnedShown.includes(win.appId) && packages.get(win.appId) && !running.includes(win.appId)) running.push(win.appId);
          }
        } catch (err) {
          _iterator42.e(err);
        } finally {
          _iterator42.f();
        }
        dockInner.replaceChildren();
        var placeButton = function placeButton(id, pinnedSlot) {
          var pkg = packages.get(id);
          if (!pkg) return;
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "dock-btn";
          var installed = packages.isInstalled(id);
          btn.title = installed ? pkg.title : "".concat(pkg.title, " \u2014 \u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E");
          btn.setAttribute("aria-label", btn.title);
          btn.dataset.app = id;
          if (pinnedSlot) btn.dataset.pin = id;
          var ofApp = _toConsumableArray(windows.values()).filter(function (win) {
            return win.appId === id;
          });
          if (ofApp.length) btn.classList.add("running");
          if (!installed) btn.classList.add("missing");
          if (id === "software" && !prefs.data.seenSoftware) btn.classList.add("attention");
          var glyph = document.createElement("span");
          glyph.className = "icon-tile";
          glyph.dataset.app = id;
          mountIcon(glyph, id, pkg);
          btn.append(glyph);
          bindDockButton(btn, id, function () {
            var focused = ofApp.find(function (win) {
              return win.id === activeId && !win.min && win.desk === currentDesk;
            });
            if (focused) {
              focused.min = true;
              if (activeId === focused.id) activeId = 0;
              place(focused);
              renderDock();
              return;
            }
            if (ofApp.length) {
              var top = ofApp.sort(function (a, b) {
                return b.z - a.z;
              })[0];
              top.desk = currentDesk;
              focus(top.id);
            } else launch(id);
          });
          dockInner.append(btn);
        };
        var _iterator43 = _createForOfIteratorHelper(pinnedShown),
          _step43;
        try {
          for (_iterator43.s(); !(_step43 = _iterator43.n()).done;) {
            var _id = _step43.value;
            placeButton(_id, true);
          }
        } catch (err) {
          _iterator43.e(err);
        } finally {
          _iterator43.f();
        }
        if (pinnedShown.length && running.length) {
          var sep = document.createElement("i");
          sep.className = "dock-sep";
          dockInner.append(sep);
        }
        for (var _i16 = 0, _running = running; _i16 < _running.length; _i16++) {
          var id = _running[_i16];
          placeButton(id, false);
        }
      }
      function bindDockButton(btn, id, onActivate) {
        var startX = 0;
        var startY = 0;
        var moved = false;
        var menu = false;
        var timer = 0;
        btn.addEventListener("pointerdown", function (event) {
          if (event.button !== 0) return;
          startX = event.clientX;
          startY = event.clientY;
          moved = false;
          menu = false;
          btn.setPointerCapture(event.pointerId);
          timer = setTimeout(function () {
            menu = true;
            showMenu(startX, startY, appMenu(id));
          }, 560);
        });
        btn.addEventListener("pointermove", function (event) {
          if (!btn.hasPointerCapture(event.pointerId)) return;
          var dx = event.clientX - startX;
          var dy = event.clientY - startY;
          if (Math.hypot(dx, dy) < 8) return;
          moved = true;
          clearTimeout(timer);
          if (!pinList().includes(id)) return;
          btn.style.zIndex = "2";
          btn.style.transform = "translate(".concat(dx, "px, ").concat(Math.max(-10, Math.min(10, dy)), "px)");
        });
        btn.addEventListener("pointerup", function (event) {
          clearTimeout(timer);
          btn.style.transform = "";
          btn.style.zIndex = "";
          if (menu) return;
          if (moved && pinList().includes(id)) {
            reorderPin(id, event.clientX);
            return;
          }
          if (!moved) onActivate();
        });
        btn.addEventListener("pointercancel", function () {
          clearTimeout(timer);
          btn.style.transform = "";
        });
        btn.addEventListener("contextmenu", function (event) {
          event.preventDefault();
          event.stopPropagation();
          showMenu(event.clientX, event.clientY, appMenu(id));
        });
      }
      function reorderPin(id, clientX) {
        var current = pinList();
        var visible = _toConsumableArray(dockInner.querySelectorAll("[data-pin]"));
        var best = 0;
        var bestDist = Infinity;
        visible.forEach(function (el, index) {
          var rect = el.getBoundingClientRect();
          var dist = Math.abs(clientX - (rect.left + rect.width / 2));
          if (dist < bestDist) {
            bestDist = dist;
            best = index;
          }
        });
        var visibleIds = visible.map(function (el) {
          return el.dataset.pin;
        }).filter(function (item) {
          return item !== id;
        });
        visibleIds.splice(Math.max(0, Math.min(best, visibleIds.length)), 0, id);
        var result = visibleIds.slice();
        var _iterator44 = _createForOfIteratorHelper(current),
          _step44;
        try {
          for (_iterator44.s(); !(_step44 = _iterator44.n()).done;) {
            var hiddenId = _step44.value;
            if (packages.isInstalled(hiddenId) || hiddenId === id || result.includes(hiddenId)) continue;
            var insertAt = 0;
            var _iterator45 = _createForOfIteratorHelper(current.slice(0, current.indexOf(hiddenId))),
              _step45;
            try {
              for (_iterator45.s(); !(_step45 = _iterator45.n()).done;) {
                var prev = _step45.value;
                var at = result.indexOf(prev);
                if (at >= 0) insertAt = at + 1;
              }
            } catch (err) {
              _iterator45.e(err);
            } finally {
              _iterator45.f();
            }
            result.splice(insertAt, 0, hiddenId);
          }
        } catch (err) {
          _iterator44.e(err);
        } finally {
          _iterator44.f();
        }
        prefs.update({
          pinned: result
        });
      }
      function renderDesktop() {
        iconsLayer.replaceChildren();
        var maxX = Math.max(0, workspace.clientWidth - 92);
        var maxY = Math.max(0, workspace.clientHeight - 104);
        var _iterator46 = _createForOfIteratorHelper(deskList()),
          _step46;
        try {
          for (_iterator46.s(); !(_step46 = _iterator46.n()).done;) {
            var item = _step46.value;
            var pkg = packages.get(item.id);
            if (!pkg) continue;
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "desk-icon";
            if (item.id === selectedId) btn.classList.add("selected");
            if (!packages.isInstalled(item.id)) btn.classList.add("missing");
            btn.style.left = "".concat(Math.min(item.x, maxX), "px");
            btn.style.top = "".concat(Math.min(item.y, maxY), "px");
            btn.title = packages.isInstalled(item.id) ? pkg.title : "".concat(pkg.title, " \u2014 \u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E");
            var glyph = document.createElement("span");
            glyph.className = "icon-tile";
            glyph.dataset.app = item.id;
            mountIcon(glyph, item.id, pkg);
            var label = document.createElement("span");
            label.className = "desk-label";
            label.textContent = pkg.title;
            btn.append(glyph, label);
            bindDeskIcon(btn, item);
            iconsLayer.append(btn);
          }
        } catch (err) {
          _iterator46.e(err);
        } finally {
          _iterator46.f();
        }
      }
      function bindDeskIcon(btn, item) {
        var startX = 0;
        var startY = 0;
        var originX = item.x;
        var originY = item.y;
        var moved = false;
        var menu = false;
        var timer = 0;
        btn.addEventListener("pointerdown", function (event) {
          if (event.button !== 0) return;
          event.stopPropagation();
          selectedId = item.id;
          var _iterator47 = _createForOfIteratorHelper(iconsLayer.querySelectorAll(".desk-icon")),
            _step47;
          try {
            for (_iterator47.s(); !(_step47 = _iterator47.n()).done;) {
              var el = _step47.value;
              el.classList.toggle("selected", el === btn);
            }
          } catch (err) {
            _iterator47.e(err);
          } finally {
            _iterator47.f();
          }
          startX = event.clientX;
          startY = event.clientY;
          originX = item.x;
          originY = item.y;
          moved = false;
          menu = false;
          btn.setPointerCapture(event.pointerId);
          timer = setTimeout(function () {
            menu = true;
            showMenu(startX, startY, appMenu(item.id));
          }, 560);
        });
        btn.addEventListener("pointermove", function (event) {
          if (!btn.hasPointerCapture(event.pointerId)) return;
          var dx = event.clientX - startX;
          var dy = event.clientY - startY;
          if (Math.hypot(dx, dy) < 5) return;
          moved = true;
          clearTimeout(timer);
          var maxX = Math.max(0, workspace.clientWidth - 92);
          var maxY = Math.max(0, workspace.clientHeight - 104);
          item.x = Math.max(0, Math.min(maxX, originX + dx));
          item.y = Math.max(0, Math.min(maxY, originY + dy));
          btn.style.left = "".concat(item.x, "px");
          btn.style.top = "".concat(item.y, "px");
          var rect = dockInner.getBoundingClientRect();
          var over = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
          dockInner.classList.toggle("pin-target", over);
        });
        var finish = function finish(event) {
          clearTimeout(timer);
          var overDock = dockInner.classList.contains("pin-target");
          dockInner.classList.remove("pin-target");
          if (menu) return;
          if (moved) {
            var _desktop = deskList().map(function (row) {
              return row.id === item.id ? {
                id: item.id,
                x: Math.round(item.x),
                y: Math.round(item.y)
              } : row;
            });
            var patch = {
              desktop: _desktop
            };
            if (overDock && !pinList().includes(item.id)) {
              patch.pinned = [].concat(_toConsumableArray(pinList()), [item.id]);
              notify("Панель", "\xAB".concat(packages.get(item.id) ? packages.get(item.id).title : item.id, "\xBB \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u043E"));
            }
            prefs.update(patch);
            return;
          }
          if (event) launch(item.id);
        };
        btn.addEventListener("pointerup", finish);
        btn.addEventListener("pointercancel", function () {
          clearTimeout(timer);
          dockInner.classList.remove("pin-target");
        });
        btn.addEventListener("contextmenu", function (event) {
          event.preventDefault();
          event.stopPropagation();
          selectedId = item.id;
          btn.classList.add("selected");
          showMenu(event.clientX, event.clientY, appMenu(item.id));
        });
      }
      function renderOverview() {
        overview.replaceChildren();
        var search = document.createElement("input");
        search.type = "search";
        search.placeholder = "Поиск приложений";
        search.className = "overview-search";
        var grid = document.createElement("div");
        grid.className = "app-grid";
        var hint = document.createElement("p");
        hint.className = "muted overview-hint";
        hint.textContent = "Значки перетаскиваются. Правый клик или долгое нажатие — закрепить и вынести на стол. Ctrl+Alt+T — терминал.";
        var fill = function fill() {
          var query = search.value.trim().toLowerCase();
          grid.replaceChildren();
          var rows = packages.listInstalled().filter(function (pkg) {
            return "".concat(pkg.title, " ").concat(pkg.summary, " ").concat(pkg.names.join(" ")).toLowerCase().includes(query);
          });
          if (!rows.length) grid.append(Object.assign(document.createElement("p"), {
            className: "empty",
            textContent: "Ничего не найдено."
          }));
          var _iterator48 = _createForOfIteratorHelper(rows),
            _step48;
          try {
            var _loop19 = function _loop19() {
              var pkg = _step48.value;
              var btn = document.createElement("button");
              btn.type = "button";
              btn.className = "app-tile";
              var glyph = document.createElement("span");
              glyph.className = "icon-tile";
              glyph.dataset.app = pkg.id;
              mountIcon(glyph, pkg.id, pkg);
              var label = document.createElement("span");
              label.textContent = pkg.title;
              btn.append(glyph, label);
              btn.addEventListener("click", function () {
                return launch(pkg.id);
              });
              btn.addEventListener("contextmenu", function (event) {
                event.preventDefault();
                showMenu(event.clientX, event.clientY, appMenu(pkg.id));
              });
              grid.append(btn);
            };
            for (_iterator48.s(); !(_step48 = _iterator48.n()).done;) {
              _loop19();
            }
          } catch (err) {
            _iterator48.e(err);
          } finally {
            _iterator48.f();
          }
        };
        search.addEventListener("input", fill);
        overview.append(search, grid, hint);
        fill();
        setTimeout(function () {
          return search.focus();
        }, 30);
      }
      function buildShade() {
        var _status$battery, _status$brightness, _status$volume;
        shade.replaceChildren();
        var title = document.createElement("strong");
        title.textContent = "Системная шторка";
        var status = native.status() || {};
        var info = document.createElement("p");
        info.className = "muted";
        info.textContent = "\u0411\u0430\u0442\u0430\u0440\u0435\u044F ".concat((_status$battery = status.battery) !== null && _status$battery !== void 0 ? _status$battery : "—", "%").concat(status.charging ? " · зарядка" : "", " \xB7 Wi-Fi ").concat(status.wifi ? "вкл" : "выкл", " \xB7 BT ").concat(status.bluetooth ? "вкл" : "выкл", " \xB7 SD ").concat(status.sdcard ? "есть" : "нет");
        var toggles = document.createElement("div");
        toggles.className = "choice-row";
        var mk = function mk(label, on, fn) {
          return button(label, on ? "btn primary" : "btn", fn);
        };
        toggles.append(mk(status.wifi ? "Wi-Fi вкл" : "Wi-Fi выкл", status.wifi, function () {
          native.setWifi(!status.wifi);
          buildShade();
        }), mk(status.bluetooth ? "Bluetooth вкл" : "Bluetooth выкл", status.bluetooth, function () {
          native.setBluetooth(!status.bluetooth);
          buildShade();
        }), mk(status.torch ? "Фонарик вкл" : "Фонарик", status.torch, function () {
          native.setTorch(!status.torch);
          buildShade();
        }), mk(status.autoRotate ? "Поворот вкл" : "Поворот выкл", status.autoRotate, function () {
          native.setAutoRotate(!status.autoRotate);
          buildShade();
        }));
        var bright = document.createElement("input");
        bright.type = "range";
        bright.min = "0";
        bright.max = "100";
        bright.value = String((_status$brightness = status.brightness) !== null && _status$brightness !== void 0 ? _status$brightness : 50);
        bright.addEventListener("input", function () {
          return native.setBrightness(Number(bright.value));
        });
        var volume = document.createElement("input");
        volume.type = "range";
        volume.min = "0";
        volume.max = "100";
        volume.value = String((_status$volume = status.volume) !== null && _status$volume !== void 0 ? _status$volume : 60);
        volume.addEventListener("input", function () {
          return native.setVolume(Number(volume.value));
        });
        var walls = document.createElement("div");
        walls.className = "choice-row";
        walls.append(button("Обои из памяти", "btn", function () {
          return native.pickWallpaper && native.pickWallpaper();
        }));
        shade.append(title, info, toggles, document.createTextNode("Яркость"), bright, document.createTextNode("Громкость"), volume, walls);
      }
      function buildQuick() {
        var _prefs$data$volume;
        quick.replaceChildren();
        var title = document.createElement("strong");
        title.textContent = "Быстрые настройки";
        var themes = document.createElement("div");
        themes.className = "choice-row";
        var dark = document.createElement("button");
        dark.type = "button";
        dark.className = "btn";
        dark.textContent = "Тёмная";
        dark.addEventListener("click", function () {
          return prefs.update({
            theme: "dark"
          });
        });
        var light = document.createElement("button");
        light.type = "button";
        light.className = "btn";
        light.textContent = "Светлая";
        light.addEventListener("click", function () {
          return prefs.update({
            theme: "light"
          });
        });
        themes.append(dark, light);
        var walls = document.createElement("div");
        walls.className = "swatches";
        walls.append(button("Из памяти", "btn", function () {
          return native.pickWallpaper && native.pickWallpaper();
        }));
        var _iterator49 = _createForOfIteratorHelper(WALLPAPERS),
          _step49;
        try {
          var _loop20 = function _loop20() {
            var _step49$value = _slicedToArray(_step49.value, 2),
              value = _step49$value[0],
              label = _step49$value[1];
            var sw = document.createElement("button");
            sw.type = "button";
            sw.className = "swatch wp-".concat(value);
            sw.dataset.wall = value;
            sw.textContent = label;
            sw.addEventListener("click", function () {
              return prefs.update({
                wallpaper: value
              });
            });
            walls.append(sw);
          };
          for (_iterator49.s(); !(_step49 = _iterator49.n()).done;) {
            _loop20();
          }
        } catch (err) {
          _iterator49.e(err);
        } finally {
          _iterator49.f();
        }
        var volumeLabel = document.createElement("label");
        volumeLabel.className = "volume";
        volumeLabel.textContent = "Громкость мультимедиа";
        var slider = document.createElement("input");
        slider.type = "range";
        slider.min = "0";
        slider.max = "100";
        slider.value = String((_prefs$data$volume = prefs.data.volume) !== null && _prefs$data$volume !== void 0 ? _prefs$data$volume : 60);
        slider.addEventListener("input", function () {
          var value = Number(slider.value);
          prefs.update({
            volume: value
          });
          native.setVolume(value);
        });
        volumeLabel.append(slider);
        var actions = document.createElement("div");
        actions.className = "choice-row";
        actions.append(button("Настройки", function () {
          quick.hidden = true;
          launch("settings");
        }), button("Выйти", function () {
          quick.hidden = true;
          onLock();
        }), button("Перезагрузка", function () {
          return location.reload();
        }), button("Recovery", function () {
          return native.reboot(true);
        }));
        quick.append(title, themes, walls, volumeLabel, actions);
        quick._sync = function () {
          var _prefs$data$volume2;
          dark.classList.toggle("primary", prefs.data.theme !== "light");
          light.classList.toggle("primary", prefs.data.theme === "light");
          var _iterator50 = _createForOfIteratorHelper(walls.children),
            _step50;
          try {
            for (_iterator50.s(); !(_step50 = _iterator50.n()).done;) {
              var sw = _step50.value;
              sw.classList.toggle("selected", sw.dataset.wall === prefs.data.wallpaper);
            }
          } catch (err) {
            _iterator50.e(err);
          } finally {
            _iterator50.f();
          }
          if (document.activeElement !== slider) slider.value = String((_prefs$data$volume2 = prefs.data.volume) !== null && _prefs$data$volume2 !== void 0 ? _prefs$data$volume2 : 60);
        };
        quick._sync();
      }
      function button(label, onClick) {
        var el = document.createElement("button");
        el.type = "button";
        el.className = "btn";
        el.textContent = label;
        el.addEventListener("click", onClick);
        return el;
      }
      var logoBtn = document.createElement("button");
      logoBtn.type = "button";
      logoBtn.className = "logo-chip";
      logoBtn.setAttribute("aria-label", "Обзор приложений");
      var logoImg = document.createElement("img");
      logoImg.src = "icons/logo.png";
      logoImg.alt = "";
      logoImg.draggable = false;
      var logoText = document.createElement("span");
      logoText.textContent = "Grove OS";
      logoBtn.append(logoImg, logoText);
      logoBtn.addEventListener("click", function () {
        overview.hidden = !overview.hidden;
        quick.hidden = true;
        if (!overview.hidden) renderOverview();
      });
      var clockBtn = document.createElement("button");
      clockBtn.type = "button";
      clockBtn.id = "clock-btn";
      clockBtn.className = "clock";
      clockBtn.title = "Быстрые настройки";
      clockBtn.addEventListener("click", function () {
        quick.hidden = !quick.hidden;
        overview.hidden = true;
        if (quick._sync) quick._sync();
      });
      var deskSwitch = document.createElement("div");
      deskSwitch.className = "desk-switch";
      deskSwitch.setAttribute("role", "tablist");
      deskSwitch.setAttribute("aria-label", "Рабочие столы");
      panel.append(logoBtn, deskSwitch, clockBtn);
      function renderDesks() {
        deskSwitch.replaceChildren();
        var _loop21 = function _loop21(index) {
          var dot = document.createElement("button");
          dot.type = "button";
          dot.className = index === currentDesk ? "desk-dot on" : "desk-dot";
          dot.title = "\u0420\u0430\u0431\u043E\u0447\u0438\u0439 \u0441\u0442\u043E\u043B ".concat(index + 1);
          dot.setAttribute("aria-label", dot.title);
          dot.addEventListener("click", function () {
            return showDesk(index);
          });
          deskSwitch.append(dot);
        };
        for (var index = 0; index < deskCount; index += 1) {
          _loop21(index);
        }
      }
      renderDesks();
      function paintStatus() {
        var narrow = window.innerWidth < 720;
        var time = new Intl.DateTimeFormat("ru-RU", _objectSpread(_objectSpread({}, narrow ? {} : {
          weekday: "short",
          day: "numeric",
          month: "short"
        }), {}, {
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: prefs.data.hour24 === false ? "h12" : "h23"
        })).format(new Date());
        var status = native.status();
        var extra = "";
        if (status && typeof status.battery === "number" && status.battery >= 0 && !narrow) {
          extra = "  \xB7  ".concat(status.charging ? "⚡" : "").concat(status.battery, "%");
        }
        clockBtn.textContent = "".concat(time).concat(extra);
      }
      paintStatus();
      setInterval(paintStatus, 5000);
      buildQuick();
      renderDock();
      renderDesktop();
      packages.subscribe(function () {
        for (var _i17 = 0, _arr5 = _toConsumableArray(windows.values()); _i17 < _arr5.length; _i17++) {
          var win = _arr5[_i17];
          if (!packages.isInstalled(win.appId)) closeWin(win.id);
        }
        renderDock();
        renderDesktop();
        if (!overview.hidden) renderOverview();
      });
      prefs.subscribe(function () {
        paintStatus();
        if (quick._sync) quick._sync();
        renderDock();
        renderDesktop();
      });
      window.addEventListener("resize", function () {
        onOrient();
      });
      workspace.addEventListener("contextmenu", function (event) {
        if (event.target.closest(".window, .desk-icon")) return;
        event.preventDefault();
        showDesktopMenu(event.clientX, event.clientY);
      });
      var hold = 0;
      var shadeStart = null;
      function openShade() {
        shade.hidden = false;
        buildShade();
        shadeStart = null;
      }
      function shadeDown(y) {
        shadeStart = y <= 56 ? y : null;
      }
      function shadeMove(y) {
        if (shadeStart == null) return;
        if (y - shadeStart > 22) openShade();
      }
      document.addEventListener("pointerdown", function (event) {
        return shadeDown(event.clientY);
      });
      document.addEventListener("pointermove", function (event) {
        return shadeMove(event.clientY);
      });
      document.addEventListener("touchstart", function (event) {
        var t = event.touches && event.touches[0];
        if (t) shadeDown(t.clientY);
      }, true);
      document.addEventListener("touchmove", function (event) {
        var t = event.touches && event.touches[0];
        if (t) shadeMove(t.clientY);
      }, true);
      shadeHandle.addEventListener("click", openShade);
      var lastOrient = "".concat(window.innerWidth, "x").concat(window.innerHeight);
      function relayoutWindows() {
        var width = workspace.clientWidth;
        var height = workspace.clientHeight;
        var narrow = width < 760 || height > width;
        var _iterator51 = _createForOfIteratorHelper(windows.values()),
          _step51;
        try {
          for (_iterator51.s(); !(_step51 = _iterator51.n()).done;) {
            var win = _step51.value;
            if (win.max || narrow) {
              win.max = true;
              win.snap = "";
              win.x = 0;
              win.y = 0;
              win.w = width;
              win.h = height;
            } else if (win.snap) {
              snap(win, win.snap);
              continue;
            } else {
              win.w = Math.min(win.w, Math.max(280, width - 16));
              win.h = Math.min(win.h, Math.max(180, height - 16));
              win.x = Math.max(0, Math.min(win.x, Math.max(0, width - 72)));
              win.y = Math.max(0, Math.min(win.y, Math.max(0, height - 48)));
            }
            place(win);
          }
        } catch (err) {
          _iterator51.e(err);
        } finally {
          _iterator51.f();
        }
      }
      function onOrient() {
        var now = "".concat(window.innerWidth, "x").concat(window.innerHeight);
        document.documentElement.setAttribute("data-orient", window.innerWidth >= window.innerHeight ? "landscape" : "portrait");
        if (now !== lastOrient) {
          lastOrient = now;
          arrangeDesktop();
        }
        renderDesktop();
        renderDock();
        relayoutWindows();
        if (!shade.hidden) buildShade();
        if (!quick.hidden && quick._sync) quick._sync();
        if (!overview.hidden) renderOverview();
        paintStatus();
      }
      window.addEventListener("resize", onOrient);
      window.grove = window.grove || {};
      window.grove.onOrientation = onOrient;
      workspace.addEventListener("pointerdown", function (event) {
        if (event.target.closest(".window, .desk-icon")) return;
        selectedId = "";
        var _iterator52 = _createForOfIteratorHelper(iconsLayer.querySelectorAll(".desk-icon.selected")),
          _step52;
        try {
          for (_iterator52.s(); !(_step52 = _iterator52.n()).done;) {
            var el = _step52.value;
            el.classList.remove("selected");
          }
        } catch (err) {
          _iterator52.e(err);
        } finally {
          _iterator52.f();
        }
        hold = setTimeout(function () {
          return showDesktopMenu(event.clientX, event.clientY);
        }, 560);
      });
      workspace.addEventListener("pointerup", function () {
        return clearTimeout(hold);
      });
      workspace.addEventListener("pointermove", function () {
        return clearTimeout(hold);
      });
      document.addEventListener("pointerdown", function (event) {
        if (!event.target.closest("#context-menu")) context.hidden = true;
        if (!event.target.closest("#quick") && !event.target.closest("#clock-btn")) quick.hidden = true;
      });
      window.addEventListener("keydown", function (event) {
        var tag = document.activeElement && document.activeElement.tagName;
        var typing = tag === "INPUT" || tag === "TEXTAREA";
        if (event.altKey && event.key === "Tab") {
          var _list = _toConsumableArray(windows.values()).filter(function (win) {
            return win.desk === currentDesk;
          });
          if (_list.length) {
            event.preventDefault();
            var index = _list.findIndex(function (win) {
              return win.id === activeId;
            });
            var _step53 = event.shiftKey ? -1 : 1;
            var next = _list[(index + _step53 + _list.length) % _list.length];
            focus(next.id);
          }
          return;
        }
        if (event.ctrlKey && event.altKey && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
          event.preventDefault();
          showDesk(currentDesk + (event.key === "ArrowRight" ? 1 : -1));
          return;
        }
        if (event.ctrlKey && event.altKey && String(event.key || "").toLowerCase() === "t") {
          event.preventDefault();
          launch("terminal");
          return;
        }
        if (!typing && (event.metaKey || event.altKey && event.shiftKey)) {
          var active = windows.get(activeId);
          if (active && active.desk === currentDesk) {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              snap(active, "left");
              return;
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              snap(active, "right");
              return;
            }
            if (event.key === "ArrowUp") {
              event.preventDefault();
              if (!active.max) toggleMax(active);
              return;
            }
            if (event.key === "ArrowDown") {
              event.preventDefault();
              active.min = true;
              if (activeId === active.id) activeId = 0;
              place(active);
              renderDock();
              return;
            }
          }
        }
        if (event.key === "Escape") {
          if (typing) return;
          window.grove.onBack();
          return;
        }
        if (!selectedId || typing) return;
        if (event.key === "Enter") {
          event.preventDefault();
          launch(selectedId);
          return;
        }
        if (event.key === "Delete" || event.key === "Backspace") {
          event.preventDefault();
          removeDesktop(selectedId);
          return;
        }
        var step = event.shiftKey ? 24 : 8;
        var delta = {
          ArrowLeft: [-step, 0],
          ArrowRight: [step, 0],
          ArrowUp: [0, -step],
          ArrowDown: [0, step]
        }[event.key];
        if (!delta) return;
        event.preventDefault();
        var list = deskList();
        var item = list.find(function (row) {
          return row.id === selectedId;
        });
        if (!item) return;
        var maxX = Math.max(0, workspace.clientWidth - 92);
        var maxY = Math.max(0, workspace.clientHeight - 104);
        item.x = Math.max(0, Math.min(maxX, item.x + delta[0]));
        item.y = Math.max(0, Math.min(maxY, item.y + delta[1]));
        prefs.update({
          desktop: list
        });
      });
      workspace.addEventListener("dragover", function (event) {
        return event.preventDefault();
      });
      workspace.addEventListener("drop", function (event) {
        if (event.target.closest(".desk-icon")) return;
        event.preventDefault();
        if (event.dataTransfer && event.dataTransfer.files.length) ingestFiles(event.dataTransfer.files, "/home/user/Downloads");
      });
      if (!prefs.data.welcomed) {
        notify("Добро пожаловать в Grove OS", "Значки можно перетаскивать. В папке «Установщики» откройте «Браузер.gapp», чтобы поставить браузер.");
        prefs.update({
          welcomed: true,
          seenInstallers: true
        });
      } else if (!prefs.data.seenInstallers) {
        notify("Установщики", "В папке «Установщики» лежат файлы .gapp. Откройте «Браузер.gapp». Сайт https ставится из центра программ.");
        prefs.update({
          seenInstallers: true
        });
      }
      var _iterator53 = _createForOfIteratorHelper(prefs.data.startup || []),
        _step54;
      try {
        for (_iterator53.s(); !(_step54 = _iterator53.n()).done;) {
          var id = _step54.value;
          if (packages.isInstalled(id)) launch(id);
        }
      } catch (err) {
        _iterator53.e(err);
      } finally {
        _iterator53.f();
      }
      function newerVersion(remote, local) {
        var a = String(remote || "0").split(".").map(function (n) {
          return Number(n) || 0;
        });
        var b = String(local || "0").split(".").map(function (n) {
          return Number(n) || 0;
        });
        for (var i = 0; i < Math.max(a.length, b.length); i++) {
          if ((a[i] || 0) > (b[i] || 0)) return true;
          if ((a[i] || 0) < (b[i] || 0)) return false;
        }
        return false;
      }
      function offerSystemUpdate() {
        return _offerSystemUpdate.apply(this, arguments);
      }
      function _offerSystemUpdate() {
        _offerSystemUpdate = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24() {
          var _info, system, _yes, urls, info, _i18, _urls3, url, body, yes, dest, saved, hash, _t22;
          return _regenerator().w(function (_context24) {
            while (1) switch (_context24.p = _context24.n) {
              case 0:
                if (!(window.Android && Android.nativeUpdatePrompt)) {
                  _context24.n = 1;
                  break;
                }
                return _context24.a(2);
              case 1:
                if (!native.checkUpdates) {
                  _context24.n = 4;
                  break;
                }
                _info = native.checkUpdates();
                if (!(_info && _info.ok && (_info.systemNewer || _info.recoveryNewer))) {
                  _context24.n = 3;
                  break;
                }
                system = !!_info.systemNewer;
                _context24.n = 2;
                return ask({
                  title: system ? "Обновите систему" : "Обновите Recovery",
                  text: system ? "\u0412\u044B\u0448\u043B\u0430 ".concat(_info.remoteCodename || "", " ").concat(_info.remote, ". \u0421\u0435\u0439\u0447\u0430\u0441 ").concat(_info.local, ".") : "\u0412\u044B\u0448\u043B\u043E Recovery ".concat(_info.recoveryRemote, ". \u0421\u0438\u0441\u0442\u0435\u043C\u0430 \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0441\u044F."),
                  ok: "Обновить",
                  cancel: "Позже"
                });
              case 2:
                _yes = _context24.v;
                if (_yes) {
                  if (system) native.startSystemUpdate();else native.startRecoveryUpdate();
                }
              case 3:
                return _context24.a(2);
              case 4:
                if (!(!native || !native.httpGet)) {
                  _context24.n = 5;
                  break;
                }
                return _context24.a(2);
              case 5:
                urls = ["https://vmrcompany.github.io/grove-os/version.json", "http://vmrcompany.github.io/grove-os/version.json", "https://grove-os.mineholde.pro/version.json"];
                info = null;
                _i18 = 0, _urls3 = urls;
              case 6:
                if (!(_i18 < _urls3.length)) {
                  _context24.n = 11;
                  break;
                }
                url = _urls3[_i18];
                _context24.p = 7;
                body = native.httpGet(url);
                if (!body) {
                  _context24.n = 8;
                  break;
                }
                info = JSON.parse(String(body).replace(/^\uFEFF/, ""));
                return _context24.a(3, 11);
              case 8:
                _context24.n = 10;
                break;
              case 9:
                _context24.p = 9;
                _t22 = _context24.v;
              case 10:
                _i18++;
                _context24.n = 6;
                break;
              case 11:
                if (!(!info || !newerVersion(info.version, native.version()))) {
                  _context24.n = 12;
                  break;
                }
                return _context24.a(2);
              case 12:
                _context24.n = 13;
                return ask({
                  title: "Версия устарела",
                  text: "\u0412\u0430\u0448\u0430 \u0432\u0435\u0440\u0441\u0438\u044F Grove OS \u0443\u0441\u0442\u0430\u0440\u0435\u043B\u0430. \u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u043D\u043E\u0432\u0443\u044E. \u0421\u0435\u0439\u0447\u0430\u0441 ".concat(native.version(), ", \u043D\u0430 \u0441\u0430\u0439\u0442\u0435 ").concat(info.version, ". ").concat(info.changelog || ""),
                  ok: "Установить",
                  cancel: "Позже"
                });
              case 13:
                yes = _context24.v;
                if (yes) {
                  _context24.n = 14;
                  break;
                }
                return _context24.a(2);
              case 14:
                notify("Обновление", "Скачиваю новую версию Grove OS…");
                dest = "/internal/GroveOS/update.apk";
                native.mkdir("/internal/GroveOS");
                saved = info.apk_url ? native.httpDownload(info.apk_url, dest) : "";
                if (saved) {
                  _context24.n = 15;
                  break;
                }
                notify("Обновление", "Не удалось скачать APK. Проверьте Wi-Fi.");
                return _context24.a(2);
              case 15:
                hash = native.sha256File(dest);
                if (!(info.sha256 && hash && info.sha256.toLowerCase() !== hash.toLowerCase())) {
                  _context24.n = 16;
                  break;
                }
                notify("Обновление", "Контрольная сумма не совпала.");
                return _context24.a(2);
              case 16:
                notify("Обновление", "Устанавливаю и перезагружаю устройство.");
                native.installSystemUpdate(dest);
              case 17:
                return _context24.a(2);
            }
          }, _callee24, null, [[7, 9]]);
        }));
        return _offerSystemUpdate.apply(this, arguments);
      }
      setTimeout(function () {
        offerSystemUpdate();
      }, 2800);
    }
    __m.startSession = startSession;
  })();

  /* main.js */
  (function () {
    var FileSystem = __m.FileSystem;
    var ensureInstallers = __m.ensureInstallers;
    var createNative = __m.createNative;
    var PackageManager = __m.PackageManager;
    var loadPrefs = __m.loadPrefs;
    var startSession = __m.startSession;
    var LANGUAGES = __m.LANGUAGES;
    var setLanguage = __m.setLanguage;
    var t = __m.t;
    var bootAt = Date.now();
    var wallpaper = document.getElementById("wallpaper");
    var boot = document.getElementById("boot");
    var login = document.getElementById("login");
    var desktop = document.getElementById("desktop");
    var storage;
    try {
      storage = window.localStorage;
      storage.setItem("grove.ping", "1");
      storage.removeItem("grove.ping");
    } catch (_err) {
      boot.textContent = "Хранилище браузера недоступно. Откройте Grove OS без режима блокировки данных.";
      throw new Error("storage");
    }
    var native = createNative();
    var STATE_KEYS = ["grove.prefs.v1", "grove.packages.v1", "grove.fs.v1"];
    function statePath(key) {
      return "/internal/GroveOS/state/".concat(key, ".json");
    }
    function hydrateState() {
      if (!native.isAndroid) return;
      native.mkdir("/internal/GroveOS/state");
      for (var _i19 = 0, _STATE_KEYS = STATE_KEYS; _i19 < _STATE_KEYS.length; _i19++) {
        var key = _STATE_KEYS[_i19];
        var disk = native.readText(statePath(key));
        var local = storage.getItem(key);
        if (disk && (!local || local.length < 8)) storage.setItem(key, disk);
      }
    }
    function mirrorState(key, value) {
      if (!native.isAndroid || STATE_KEYS.indexOf(key) < 0) return;
      native.mkdir("/internal/GroveOS/state");
      native.writeText(statePath(key), value || "");
    }
    hydrateState();
    var rawSet = storage.setItem;
    storage.setItem = function (key, value) {
      rawSet.call(storage, key, value);
      mirrorState(key, String(value));
    };
    var fs = new FileSystem(storage);
    ensureInstallers(fs);
    var packages = new PackageManager(storage);
    var prefs = loadPrefs(storage);
    function mirrorAll() {
      var _iterator56 = _createForOfIteratorHelper(STATE_KEYS),
        _step57;
      try {
        for (_iterator56.s(); !(_step57 = _iterator56.n()).done;) {
          var key = _step57.value;
          var value = window.localStorage.getItem(key);
          if (value) mirrorState(key, value);
        }
      } catch (err) {
        _iterator56.e(err);
      } finally {
        _iterator56.f();
      }
    }
    mirrorAll();
    prefs.subscribe(mirrorAll);
    packages.subscribe(mirrorAll);
    fs.subscribe(mirrorAll);
    if (prefs.data.language) setLanguage(prefs.data.language);
    wallpaper.setAttribute("data-wp", prefs.data.wallpaper || "peaks");
    if (prefs.data.wallpaper === "custom" && prefs.data.customWallpaper) {
      document.documentElement.style.setProperty("--custom-wall", "url(\"".concat(prefs.data.customWallpaper, "\")"));
    }
    var started = false;
    var booted = false;
    function showLanguage() {
      login.hidden = false;
      desktop.hidden = true;
      login.replaceChildren();
      var card = document.createElement("form");
      card.className = "login-card lang-card";
      var title = document.createElement("h1");
      title.textContent = "Выберите язык / Choose language";
      var hint = document.createElement("p");
      hint.className = "muted";
      hint.textContent = "Русский, English, затем все языки по порядку.";
      var search = document.createElement("input");
      search.type = "search";
      search.placeholder = "Найти язык / Find a language";
      var list = document.createElement("div");
      list.className = "lang-list";
      var selected = prefs.data.language || "ru";
      function paint(filter) {
        list.replaceChildren();
        var q = String(filter || "").toLowerCase();
        var _loop22 = function _loop22() {
          var item = LANGUAGES[i];
          var label = item[1] + " · " + item[2];
          if (q && label.toLowerCase().indexOf(q) < 0 && item[0].indexOf(q) < 0) return 1; // continue
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "lang-item" + (item[0] === selected ? " selected" : "");
          btn.textContent = label;
          btn.setAttribute("data-code", item[0]);
          btn.onclick = function () {
            selected = item[0];
            paint(search.value);
          };
          list.appendChild(btn);
        };
        for (var i = 0; i < LANGUAGES.length; i++) {
          if (_loop22()) continue;
        }
      }
      search.onkeyup = function () {
        paint(search.value);
      };
      var submit = document.createElement("button");
      submit.type = "submit";
      submit.className = "btn primary";
      submit.textContent = "Продолжить / Continue";
      card.append(title, hint, search, list, submit);
      card.addEventListener("submit", function (event) {
        event.preventDefault();
        prefs.update({
          language: selected
        });
        setLanguage(selected);
        showLogin();
      });
      paint("");
      login.append(card);
    }
    function showLogin() {
      login.hidden = false;
      desktop.hidden = true;
      login.replaceChildren();
      var card = document.createElement("form");
      card.className = "login-card";
      var avatar = document.createElement("img");
      avatar.className = "avatar";
      avatar.src = "icons/logo.png";
      avatar.alt = "";
      var name = document.createElement("h1");
      name.textContent = prefs.data.displayName || t("user");
      var sub = document.createElement("p");
      sub.className = "muted";
      sub.textContent = "Grove OS";
      var error = document.createElement("p");
      error.className = "err";
      var pin = document.createElement("input");
      pin.type = "password";
      pin.placeholder = t("pin");
      pin.autocomplete = "current-password";
      var submit = document.createElement("button");
      submit.type = "submit";
      submit.className = "btn primary";
      submit.textContent = t("login");
      card.append(avatar, name, sub);
      if (prefs.data.pin) card.append(pin);
      card.append(error, submit);
      card.addEventListener("submit", function (event) {
        event.preventDefault();
        if (prefs.data.pin && pin.value !== prefs.data.pin) {
          error.textContent = t("badPin");
          card.classList.remove("shake");
          void card.offsetWidth;
          card.classList.add("shake");
          return;
        }
        enter();
      });
      login.append(card);
      setTimeout(function () {
        return prefs.data.pin ? pin.focus() : submit.focus();
      }, 30);
    }
    function enter() {
      login.hidden = true;
      desktop.hidden = false;
      if (!started) {
        started = true;
        try {
          startSession({
            fs: fs,
            packages: packages,
            prefs: prefs,
            native: native,
            desktop: desktop,
            bootAt: bootAt,
            onLock: showLogin
          });
        } catch (err) {
          desktop.hidden = false;
          login.hidden = true;
          if (window.console) console.log(String(err && err.message ? err.message : err));
        }
      }
    }
    function afterBoot() {
      if (!prefs.data.language) showLanguage();else showLogin();
    }
    function runBoot() {
      var pre = document.createElement("pre");
      pre.className = "boot-log";
      var mark = document.createElement("img");
      mark.className = "boot-mark";
      mark.src = "icons/logo.png";
      mark.alt = "Grove OS";
      boot.append(mark, pre);
      var lines = [t("bootTitle"), t("bootStart"), "", t("bootSession"), t("bootFiles"), t("bootApps"), "", t("bootContinue")];
      var index = 0;
      var timer = 0;
      var _step58 = function step() {
        if (index >= lines.length) return;
        pre.textContent += "".concat(index ? "\n" : "").concat(lines[index]);
        index += 1;
        timer = setTimeout(_step58, 140);
      };
      timer = setTimeout(_step58, 160);
      var finish = function finish() {
        if (booted) return;
        booted = true;
        clearTimeout(timer);
        boot.hidden = true;
        afterBoot();
      };
      boot.addEventListener("click", finish);
      window.addEventListener("keydown", finish, false);
      setTimeout(finish, 1200);
    }
    runBoot();
  })();
})();
