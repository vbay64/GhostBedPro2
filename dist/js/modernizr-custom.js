/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 14);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/modernizr-custom.js":
/*!************************************!*\
  !*** ./src/js/modernizr-custom.js ***!
  \************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

/*! modernizr 3.6.0 (Custom Build) | MIT *
 * https://modernizr.com/download/?-webp-setclasses !*/
!function (e, n, A) {
  function o(e, n) {
    return _typeof(e) === n;
  }

  function t() {
    var e, n, A, t, a, i, l;

    for (var f in r) {
      if (r.hasOwnProperty(f)) {
        if (e = [], n = r[f], n.name && (e.push(n.name.toLowerCase()), n.options && n.options.aliases && n.options.aliases.length)) for (A = 0; A < n.options.aliases.length; A++) {
          e.push(n.options.aliases[A].toLowerCase());
        }

        for (t = o(n.fn, "function") ? n.fn() : n.fn, a = 0; a < e.length; a++) {
          i = e[a], l = i.split("."), 1 === l.length ? Modernizr[l[0]] = t : (!Modernizr[l[0]] || Modernizr[l[0]] instanceof Boolean || (Modernizr[l[0]] = new Boolean(Modernizr[l[0]])), Modernizr[l[0]][l[1]] = t), s.push((t ? "" : "no-") + l.join("-"));
        }
      }
    }
  }

  function a(e) {
    var n = u.className,
        A = Modernizr._config.classPrefix || "";

    if (c && (n = n.baseVal), Modernizr._config.enableJSClass) {
      var o = new RegExp("(^|\\s)" + A + "no-js(\\s|$)");
      n = n.replace(o, "$1" + A + "js$2");
    }

    Modernizr._config.enableClasses && (n += " " + A + e.join(" " + A), c ? u.className.baseVal = n : u.className = n);
  }

  function i(e, n) {
    if ("object" == _typeof(e)) for (var A in e) {
      f(e, A) && i(A, e[A]);
    } else {
      e = e.toLowerCase();
      var o = e.split("."),
          t = Modernizr[o[0]];
      if (2 == o.length && (t = t[o[1]]), "undefined" != typeof t) return Modernizr;
      n = "function" == typeof n ? n() : n, 1 == o.length ? Modernizr[o[0]] = n : (!Modernizr[o[0]] || Modernizr[o[0]] instanceof Boolean || (Modernizr[o[0]] = new Boolean(Modernizr[o[0]])), Modernizr[o[0]][o[1]] = n), a([(n && 0 != n ? "" : "no-") + o.join("-")]), Modernizr._trigger(e, n);
    }
    return Modernizr;
  }

  var s = [],
      r = [],
      l = {
    _version: "3.6.0",
    _config: {
      classPrefix: "",
      enableClasses: !0,
      enableJSClass: !0,
      usePrefixes: !0
    },
    _q: [],
    on: function on(e, n) {
      var A = this;
      setTimeout(function () {
        n(A[e]);
      }, 0);
    },
    addTest: function addTest(e, n, A) {
      r.push({
        name: e,
        fn: n,
        options: A
      });
    },
    addAsyncTest: function addAsyncTest(e) {
      r.push({
        name: null,
        fn: e
      });
    }
  },
      Modernizr = function Modernizr() {};

  Modernizr.prototype = l, Modernizr = new Modernizr();
  var f,
      u = n.documentElement,
      c = "svg" === u.nodeName.toLowerCase();
  !function () {
    var e = {}.hasOwnProperty;
    f = o(e, "undefined") || o(e.call, "undefined") ? function (e, n) {
      return n in e && o(e.constructor.prototype[n], "undefined");
    } : function (n, A) {
      return e.call(n, A);
    };
  }(), l._l = {}, l.on = function (e, n) {
    this._l[e] || (this._l[e] = []), this._l[e].push(n), Modernizr.hasOwnProperty(e) && setTimeout(function () {
      Modernizr._trigger(e, Modernizr[e]);
    }, 0);
  }, l._trigger = function (e, n) {
    if (this._l[e]) {
      var A = this._l[e];
      setTimeout(function () {
        var e, o;

        for (e = 0; e < A.length; e++) {
          (o = A[e])(n);
        }
      }, 0), delete this._l[e];
    }
  }, Modernizr._q.push(function () {
    l.addTest = i;
  }), Modernizr.addAsyncTest(function () {
    function e(e, n, A) {
      function o(n) {
        var o = n && "load" === n.type ? 1 == t.width : !1,
            a = "webp" === e;
        i(e, a && o ? new Boolean(o) : o), A && A(n);
      }

      var t = new Image();
      t.onerror = o, t.onload = o, t.src = n;
    }

    var n = [{
      uri: "data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAwA0JaQAA3AA/vuUAAA=",
      name: "webp"
    }, {
      uri: "data:image/webp;base64,UklGRkoAAABXRUJQVlA4WAoAAAAQAAAAAAAAAAAAQUxQSAwAAAABBxAR/Q9ERP8DAABWUDggGAAAADABAJ0BKgEAAQADADQlpAADcAD++/1QAA==",
      name: "webp.alpha"
    }, {
      uri: "data:image/webp;base64,UklGRlIAAABXRUJQVlA4WAoAAAASAAAAAAAAAAAAQU5JTQYAAAD/////AABBTk1GJgAAAAAAAAAAAAAAAAAAAGQAAABWUDhMDQAAAC8AAAAQBxAREYiI/gcA",
      name: "webp.animation"
    }, {
      uri: "data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA=",
      name: "webp.lossless"
    }],
        A = n.shift();
    e(A.name, A.uri, function (A) {
      if (A && "load" === A.type) for (var o = 0; o < n.length; o++) {
        e(n[o].name, n[o].uri);
      }
    });
  }), t(), a(s), delete l.addTest, delete l.addAsyncTest;

  for (var p = 0; p < Modernizr._q.length; p++) {
    Modernizr._q[p]();
  }

  e.Modernizr = Modernizr;
}(window, document);

/***/ }),

/***/ 14:
/*!******************************************!*\
  !*** multi ./src/js/modernizr-custom.js ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\modernizr-custom.js */"./src/js/modernizr-custom.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL21vZGVybml6ci1jdXN0b20uanMiXSwibmFtZXMiOlsiZSIsIm4iLCJBIiwibyIsInQiLCJhIiwiaSIsImwiLCJmIiwiciIsImhhc093blByb3BlcnR5IiwibmFtZSIsInB1c2giLCJ0b0xvd2VyQ2FzZSIsIm9wdGlvbnMiLCJhbGlhc2VzIiwibGVuZ3RoIiwiZm4iLCJzcGxpdCIsIk1vZGVybml6ciIsIkJvb2xlYW4iLCJzIiwiam9pbiIsInUiLCJjbGFzc05hbWUiLCJfY29uZmlnIiwiY2xhc3NQcmVmaXgiLCJjIiwiYmFzZVZhbCIsImVuYWJsZUpTQ2xhc3MiLCJSZWdFeHAiLCJyZXBsYWNlIiwiZW5hYmxlQ2xhc3NlcyIsIl90cmlnZ2VyIiwiX3ZlcnNpb24iLCJ1c2VQcmVmaXhlcyIsIl9xIiwib24iLCJzZXRUaW1lb3V0IiwiYWRkVGVzdCIsImFkZEFzeW5jVGVzdCIsInByb3RvdHlwZSIsImRvY3VtZW50RWxlbWVudCIsIm5vZGVOYW1lIiwiY2FsbCIsImNvbnN0cnVjdG9yIiwiX2wiLCJ0eXBlIiwid2lkdGgiLCJJbWFnZSIsIm9uZXJyb3IiLCJvbmxvYWQiLCJzcmMiLCJ1cmkiLCJzaGlmdCIsInAiLCJ3aW5kb3ciLCJkb2N1bWVudCJdLCJtYXBwaW5ncyI6IjtBQUFBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOzs7QUFHQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0Esa0RBQTBDLGdDQUFnQztBQUMxRTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGdFQUF3RCxrQkFBa0I7QUFDMUU7QUFDQSx5REFBaUQsY0FBYztBQUMvRDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFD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QW42Qzs7QUFBZzdDLE9BQUksSUFBSWUsQ0FBQyxHQUFDLENBQVYsRUFBWUEsQ0FBQyxHQUFDcEMsU0FBUyxDQUFDaUIsRUFBVixDQUFhcEIsTUFBM0IsRUFBa0N1QyxDQUFDLEVBQW5DO0FBQXNDcEMsYUFBUyxDQUFDaUIsRUFBVixDQUFhbUIsQ0FBYjtBQUF0Qzs7QUFBd0R2RCxHQUFDLENBQUNtQixTQUFGLEdBQVlBLFNBQVo7QUFBc0IsQ0FBbnRHLENBQW90R3FDLE1BQXB0RyxFQUEydEdDLFFBQTN0RyxDQUFELEMiLCJmaWxlIjoibW9kZXJuaXpyLWN1c3RvbS5qcyIsInNvdXJjZXNDb250ZW50IjpbIiBcdC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSAxNCk7XG4iLCIvKiEgbW9kZXJuaXpyIDMuNi4wIChDdXN0b20gQnVpbGQpIHwgTUlUICpcbiAqIGh0dHBzOi8vbW9kZXJuaXpyLmNvbS9kb3dubG9hZC8/LXdlYnAtc2V0Y2xhc3NlcyAhKi9cbiFmdW5jdGlvbihlLG4sQSl7ZnVuY3Rpb24gbyhlLG4pe3JldHVybiB0eXBlb2YgZT09PW59ZnVuY3Rpb24gdCgpe3ZhciBlLG4sQSx0LGEsaSxsO2Zvcih2YXIgZiBpbiByKWlmKHIuaGFzT3duUHJvcGVydHkoZikpe2lmKGU9W10sbj1yW2ZdLG4ubmFtZSYmKGUucHVzaChuLm5hbWUudG9Mb3dlckNhc2UoKSksbi5vcHRpb25zJiZuLm9wdGlvbnMuYWxpYXNlcyYmbi5vcHRpb25zLmFsaWFzZXMubGVuZ3RoKSlmb3IoQT0wO0E8bi5vcHRpb25zLmFsaWFzZXMubGVuZ3RoO0ErKyllLnB1c2gobi5vcHRpb25zLmFsaWFzZXNbQV0udG9Mb3dlckNhc2UoKSk7Zm9yKHQ9byhuLmZuLFwiZnVuY3Rpb25cIik/bi5mbigpOm4uZm4sYT0wO2E8ZS5sZW5ndGg7YSsrKWk9ZVthXSxsPWkuc3BsaXQoXCIuXCIpLDE9PT1sLmxlbmd0aD9Nb2Rlcm5penJbbFswXV09dDooIU1vZGVybml6cltsWzBdXXx8TW9kZXJuaXpyW2xbMF1daW5zdGFuY2VvZiBCb29sZWFufHwoTW9kZXJuaXpyW2xbMF1dPW5ldyBCb29sZWFuKE1vZGVybml6cltsWzBdXSkpLE1vZGVybml6cltsWzBdXVtsWzFdXT10KSxzLnB1c2goKHQ/XCJcIjpcIm5vLVwiKStsLmpvaW4oXCItXCIpKX19ZnVuY3Rpb24gYShlKXt2YXIgbj11LmNsYXNzTmFtZSxBPU1vZGVybml6ci5fY29uZmlnLmNsYXNzUHJlZml4fHxcIlwiO2lmKGMmJihuPW4uYmFzZVZhbCksTW9kZXJuaXpyLl9jb25maWcuZW5hYmxlSlNDbGFzcyl7dmFyIG89bmV3IFJlZ0V4cChcIihefFxcXFxzKVwiK0ErXCJuby1qcyhcXFxcc3wkKVwiKTtuPW4ucmVwbGFjZShvLFwiJDFcIitBK1wianMkMlwiKX1Nb2Rlcm5penIuX2NvbmZpZy5lbmFibGVDbGFzc2VzJiYobis9XCIgXCIrQStlLmpvaW4oXCIgXCIrQSksYz91LmNsYXNzTmFtZS5iYXNlVmFsPW46dS5jbGFzc05hbWU9bil9ZnVuY3Rpb24gaShlLG4pe2lmKFwib2JqZWN0XCI9PXR5cGVvZiBlKWZvcih2YXIgQSBpbiBlKWYoZSxBKSYmaShBLGVbQV0pO2Vsc2V7ZT1lLnRvTG93ZXJDYXNlKCk7dmFyIG89ZS5zcGxpdChcIi5cIiksdD1Nb2Rlcm5penJbb1swXV07aWYoMj09by5sZW5ndGgmJih0PXRbb1sxXV0pLFwidW5kZWZpbmVkXCIhPXR5cGVvZiB0KXJldHVybiBNb2Rlcm5penI7bj1cImZ1bmN0aW9uXCI9PXR5cGVvZiBuP24oKTpuLDE9PW8ubGVuZ3RoP01vZGVybml6cltvWzBdXT1uOighTW9kZXJuaXpyW29bMF1dfHxNb2Rlcm5penJbb1swXV1pbnN0YW5jZW9mIEJvb2xlYW58fChNb2Rlcm5penJbb1swXV09bmV3IEJvb2xlYW4oTW9kZXJuaXpyW29bMF1dKSksTW9kZXJuaXpyW29bMF1dW29bMV1dPW4pLGEoWyhuJiYwIT1uP1wiXCI6XCJuby1cIikrby5qb2luKFwiLVwiKV0pLE1vZGVybml6ci5fdHJpZ2dlcihlLG4pfXJldHVybiBNb2Rlcm5penJ9dmFyIHM9W10scj1bXSxsPXtfdmVyc2lvbjpcIjMuNi4wXCIsX2NvbmZpZzp7Y2xhc3NQcmVmaXg6XCJcIixlbmFibGVDbGFzc2VzOiEwLGVuYWJsZUpTQ2xhc3M6ITAsdXNlUHJlZml4ZXM6ITB9LF9xOltdLG9uOmZ1bmN0aW9uKGUsbil7dmFyIEE9dGhpcztzZXRUaW1lb3V0KGZ1bmN0aW9uKCl7bihBW2VdKX0sMCl9LGFkZFRlc3Q6ZnVuY3Rpb24oZSxuLEEpe3IucHVzaCh7bmFtZTplLGZuOm4sb3B0aW9uczpBfSl9LGFkZEFzeW5jVGVzdDpmdW5jdGlvbihlKXtyLnB1c2goe25hbWU6bnVsbCxmbjplfSl9fSxNb2Rlcm5penI9ZnVuY3Rpb24oKXt9O01vZGVybml6ci5wcm90b3R5cGU9bCxNb2Rlcm5penI9bmV3IE1vZGVybml6cjt2YXIgZix1PW4uZG9jdW1lbnRFbGVtZW50LGM9XCJzdmdcIj09PXUubm9kZU5hbWUudG9Mb3dlckNhc2UoKTshZnVuY3Rpb24oKXt2YXIgZT17fS5oYXNPd25Qcm9wZXJ0eTtmPW8oZSxcInVuZGVmaW5lZFwiKXx8byhlLmNhbGwsXCJ1bmRlZmluZWRcIik/ZnVuY3Rpb24oZSxuKXtyZXR1cm4gbiBpbiBlJiZvKGUuY29uc3RydWN0b3IucHJvdG90eXBlW25dLFwidW5kZWZpbmVkXCIpfTpmdW5jdGlvbihuLEEpe3JldHVybiBlLmNhbGwobixBKX19KCksbC5fbD17fSxsLm9uPWZ1bmN0aW9uKGUsbil7dGhpcy5fbFtlXXx8KHRoaXMuX2xbZV09W10pLHRoaXMuX2xbZV0ucHVzaChuKSxNb2Rlcm5penIuaGFzT3duUHJvcGVydHkoZSkmJnNldFRpbWVvdXQoZnVuY3Rpb24oKXtNb2Rlcm5penIuX3RyaWdnZXIoZSxNb2Rlcm5penJbZV0pfSwwKX0sbC5fdHJpZ2dlcj1mdW5jdGlvbihlLG4pe2lmKHRoaXMuX2xbZV0pe3ZhciBBPXRoaXMuX2xbZV07c2V0VGltZW91dChmdW5jdGlvbigpe3ZhciBlLG87Zm9yKGU9MDtlPEEubGVuZ3RoO2UrKykobz1BW2VdKShuKX0sMCksZGVsZXRlIHRoaXMuX2xbZV19fSxNb2Rlcm5penIuX3EucHVzaChmdW5jdGlvbigpe2wuYWRkVGVzdD1pfSksTW9kZXJuaXpyLmFkZEFzeW5jVGVzdChmdW5jdGlvbigpe2Z1bmN0aW9uIGUoZSxuLEEpe2Z1bmN0aW9uIG8obil7dmFyIG89biYmXCJsb2FkXCI9PT1uLnR5cGU/MT09dC53aWR0aDohMSxhPVwid2VicFwiPT09ZTtpKGUsYSYmbz9uZXcgQm9vbGVhbihvKTpvKSxBJiZBKG4pfXZhciB0PW5ldyBJbWFnZTt0Lm9uZXJyb3I9byx0Lm9ubG9hZD1vLHQuc3JjPW59dmFyIG49W3t1cmk6XCJkYXRhOmltYWdlL3dlYnA7YmFzZTY0LFVrbEdSaVFBQUFCWFJVSlFWbEE0SUJnQUFBQXdBUUNkQVNvQkFBRUFBd0EwSmFRQUEzQUEvdnVVQUFBPVwiLG5hbWU6XCJ3ZWJwXCJ9LHt1cmk6XCJkYXRhOmltYWdlL3dlYnA7YmFzZTY0LFVrbEdSa29BQUFCWFJVSlFWbEE0V0FvQUFBQVFBQUFBQUFBQUFBQUFRVXhRU0F3QUFBQUJCeEFSL1E5RVJQOERBQUJXVURnZ0dBQUFBREFCQUowQktnRUFBUUFEQURRbHBBQURjQUQrKy8xUUFBPT1cIixuYW1lOlwid2VicC5hbHBoYVwifSx7dXJpOlwiZGF0YTppbWFnZS93ZWJwO2Jhc2U2NCxVa2xHUmxJQUFBQlhSVUpRVmxBNFdBb0FBQUFTQUFBQUFBQUFBQUFBUVU1SlRRWUFBQUQvLy8vL0FBQkJUazFHSmdBQUFBQUFBQUFBQUFBQUFBQUFBR1FBQUFCV1VEaE1EUUFBQUM4QUFBQVFCeEFSRVlpSS9nY0FcIixuYW1lOlwid2VicC5hbmltYXRpb25cIn0se3VyaTpcImRhdGE6aW1hZ2Uvd2VicDtiYXNlNjQsVWtsR1JoNEFBQUJYUlVKUVZsQTRUQkVBQUFBdkFBQUFBQWZRLy83M3YvK0JpT2gvQUFBPVwiLG5hbWU6XCJ3ZWJwLmxvc3NsZXNzXCJ9XSxBPW4uc2hpZnQoKTtlKEEubmFtZSxBLnVyaSxmdW5jdGlvbihBKXtpZihBJiZcImxvYWRcIj09PUEudHlwZSlmb3IodmFyIG89MDtvPG4ubGVuZ3RoO28rKyllKG5bb10ubmFtZSxuW29dLnVyaSl9KX0pLHQoKSxhKHMpLGRlbGV0ZSBsLmFkZFRlc3QsZGVsZXRlIGwuYWRkQXN5bmNUZXN0O2Zvcih2YXIgcD0wO3A8TW9kZXJuaXpyLl9xLmxlbmd0aDtwKyspTW9kZXJuaXpyLl9xW3BdKCk7ZS5Nb2Rlcm5penI9TW9kZXJuaXpyfSh3aW5kb3csZG9jdW1lbnQpOyJdLCJzb3VyY2VSb290IjoiIn0=