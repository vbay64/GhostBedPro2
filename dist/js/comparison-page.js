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
/******/ 	return __webpack_require__(__webpack_require__.s = 2);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/comparison-page.js":
/*!***********************************!*\
  !*** ./src/js/comparison-page.js ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports) {

var m;
$(document).ready(function () {
  main($("#main-bed"));
  main($("#main-bed2"));
  main($("#main-bed3"));
  luxe($("#luxe-bed"));
  luxe($("#luxe-bed2"));
  luxe($("#luxe-bed3"));
  flex($("#flex-bed"));
  flex($("#flex-bed2"));
  flex($("#flex-bed3"));
  $("#main-bed").on("change", function (event) {
    main(this);
  });
  $("#luxe-bed").on("change", function (event) {
    luxe(this);
  });
  $("#flex-bed").on("change", function (event) {
    flex(this);
  });
  $("#main-bed2").on("change", function (event) {
    main(this);
  });
  $("#luxe-bed2").on("change", function (event) {
    luxe(this);
  });
  $("#flex-bed2").on("change", function (event) {
    flex(this);
  });
  $("#main-bed3").on("change", function (event) {
    main(this);
  });
  $("#luxe-bed3").on("change", function (event) {
    luxe(this);
  });
  $("#flex-bed3").on("change", function (event) {
    flex(this);
  }); //the ghostbed
  //id: mprice

  function main(object) {
    m = new Bed(1);
    setInfo(m, object);
  } //the luxe
  //id: lprice


  function luxe(object) {
    m = new Bed(2);
    setInfo(m, object);
  } //the flex
  //id: fprice


  function flex(object) {
    m = new Bed(3);
    setInfo(m, object);
  }

  function setInfo(m, object) {
    setCoupon(m, object, setPrices(m, object));
  }

  function setCoupon(m, object, sizeNum) {
    var coupon = m.getCouponCode(sizeNum);
    $(object).parent().find(".add-to-cart-c").find("a").attr("href", "/checkout/?fill_cart=" + m.getProductID(sizeNum) + "&apply_coupon=" + coupon);
  }

  function setPrices(m, object) {
    var price = "";
    var discount = "";
    var finalPrice = "";
    var sizeNum = "";

    if ($(object).find("select").val() == 'twnmat') {
      price = m.getTwinPrice();
      discount = m.getCouponDiscount(1);
      sizeNum = 1;
    } else if ($(object).find("select").val() == 'xlmat') {
      price = m.getTwinXLPrice();
      discount = m.getCouponDiscount(2);
      sizeNum = 2;
    } else if ($(object).find("select").val() == 'fllmat') {
      price = m.getFullPrice();
      discount = m.getCouponDiscount(3);
      sizeNum = 3;
    } else if ($(object).find("select").val() == 'qnnmat') {
      price = m.getQueenPrice();
      discount = m.getCouponDiscount(4);
      sizeNum = 4;
    } else if ($(object).find("select").val() == 'kngmat') {
      price = m.getKingPrice();
      discount = m.getCouponDiscount(5);
      sizeNum = 5;
    } else if ($(object).find("select").val() == 'ckgmat') {
      price = m.getCalKingPrice();
      discount = m.getCouponDiscount(6);
      sizeNum = 6;
    }

    finalPrice = price - discount; //set the price

    $(object).find(".bed-price").html(" – $" + price); //set the discount price

    $(object).find(".bed-price-discount").html(" – $" + finalPrice);
    $(object).find("#value").html(" ($" + m.getCouponFreeItemAmountValue(sizeNum) + " value!)"); //getCouponFreeItemAmountValue();

    return sizeNum;
  }
});

/***/ }),

/***/ 2:
/*!*****************************************!*\
  !*** multi ./src/js/comparison-page.js ***!
  \*****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\ghostbedpro2\src\js\comparison-page.js */"./src/js/comparison-page.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2NvbXBhcmlzb24tcGFnZS5qcyJdLCJuYW1lcyI6WyJtIiwiJCIsImRvY3VtZW50IiwicmVhZHkiLCJtYWluIiwibHV4ZSIsImZsZXgiLCJvbiIsImV2ZW50Iiwib2JqZWN0IiwiQmVkIiwic2V0SW5mbyIsInNldENvdXBvbiIsInNldFByaWNlcyIsInNpemVOdW0iLCJjb3Vwb24iLCJnZXRDb3Vwb25Db2RlIiwicGFyZW50IiwiZmluZCIsImF0dHIiLCJnZXRQcm9kdWN0SUQiLCJwcmljZSIsImRpc2NvdW50IiwiZmluYWxQcmljZSIsInZhbCIsImdldFR3aW5QcmljZSIsImdldENvdXBvbkRpc2NvdW50IiwiZ2V0VHdpblhMUHJpY2UiLCJnZXRGdWxsUHJpY2UiLCJnZXRRdWVlblByaWNlIiwiZ2V0S2luZ1ByaWNlIiwiZ2V0Q2FsS2luZ1ByaWNlIiwiaHRtbCIsImdldENvdXBvbkZyZWVJdGVtQW1vdW50VmFsdWUiXSwibWFwcGluZ3MiOiI7QUFBQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7O0FBR0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGtEQUEwQyxnQ0FBZ0M7QUFDMUU7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxnRUFBd0Qsa0JBQWtCO0FBQzFFO0FBQ0EseURBQWlELGNBQWM7QUFDL0Q7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGlEQUF5QyxpQ0FBaUM7QUFDMUUsd0hBQWdILG1CQUFtQixFQUFFO0FBQ3JJO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsbUNBQTJCLDBCQUEwQixFQUFFO0FBQ3ZELHlDQUFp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QSxJQUFJYixDQUFDLENBQUNRLE1BQUQsQ0FBRCxDQUFVUyxJQUFWLENBQWUsUUFBZixFQUF5Qk0sR0FBekIsTUFBa0MsUUFBdEMsRUFBZ0Q7QUFBQ0gsV0FBSyxHQUFHckIsQ0FBQyxDQUFDK0IsZUFBRixFQUFSO0FBQTZCVCxjQUFRLEdBQUd0QixDQUFDLENBQUMwQixpQkFBRixDQUFvQixDQUFwQixDQUFYO0FBQW1DWixhQUFPLEdBQUcsQ0FBVjtBQUFhOztBQUVuSVMsY0FBVSxHQUFHRixLQUFLLEdBQUdDLFFBQXJCLENBZDRCLENBZTVCOztBQUNBckIsS0FBQyxDQUFDUSxNQUFELENBQUQsQ0FBVVMsSUFBVixDQUFlLFlBQWYsRUFBNkJjLElBQTdCLENBQWtDLFNBQVNYLEtBQTNDLEVBaEI0QixDQWlCNUI7O0FBQ0FwQixLQUFDLENBQUNRLE1BQUQsQ0FBRCxDQUFVUyxJQUFWLENBQWUscUJBQWYsRUFBc0NjLElBQXRDLENBQTJDLFNBQVNULFVBQXBEO0FBQ0F0QixLQUFDLENBQUNRLE1BQUQsQ0FBRCxDQUFVUyxJQUFWLENBQWUsUUFBZixFQUF5QmMsSUFBekIsQ0FBOEIsUUFBUWhDLENBQUMsQ0FBQ2lDLDRCQUFGLENBQStCbkIsT0FBL0IsQ0FBUixHQUFrRCxVQUFoRixFQW5CNEIsQ0FvQjVCOztBQUVBLFdBQU9BLE9BQVA7QUFDQTtBQUdELENBakdELEUiLCJmaWxlIjoiY29tcGFyaXNvbi1wYWdlLmpzIiwic291cmNlc0NvbnRlbnQiOlsiIFx0Ly8gVGhlIG1vZHVsZSBjYWNoZVxuIFx0dmFyIGluc3RhbGxlZE1vZHVsZXMgPSB7fTtcblxuIFx0Ly8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbiBcdGZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblxuIFx0XHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcbiBcdFx0aWYoaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0pIHtcbiBcdFx0XHRyZXR1cm4gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0uZXhwb3J0cztcbiBcdFx0fVxuIFx0XHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuIFx0XHR2YXIgbW9kdWxlID0gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0gPSB7XG4gXHRcdFx0aTogbW9kdWxlSWQsXG4gXHRcdFx0bDogZmFsc2UsXG4gXHRcdFx0ZXhwb3J0czoge31cbiBcdFx0fTtcblxuIFx0XHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cbiBcdFx0bW9kdWxlc1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cbiBcdFx0Ly8gRmxhZyB0aGUgbW9kdWxlIGFzIGxvYWRlZFxuIFx0XHRtb2R1bGUubCA9IHRydWU7XG5cbiBcdFx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcbiBcdFx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xuIFx0fVxuXG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBtb2R1bGVzO1xuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZSBjYWNoZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5jID0gaW5zdGFsbGVkTW9kdWxlcztcblxuIFx0Ly8gZGVmaW5lIGdldHRlciBmdW5jdGlvbiBmb3IgaGFybW9ueSBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSBmdW5jdGlvbihleHBvcnRzLCBuYW1lLCBnZXR0ZXIpIHtcbiBcdFx0aWYoIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBuYW1lKSkge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBuYW1lLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZ2V0dGVyIH0pO1xuIFx0XHR9XG4gXHR9O1xuXG4gXHQvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSBmdW5jdGlvbihleHBvcnRzKSB7XG4gXHRcdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuIFx0XHR9XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG4gXHR9O1xuXG4gXHQvLyBjcmVhdGUgYSBmYWtlIG5hbWVzcGFjZSBvYmplY3RcbiBcdC8vIG1vZGUgJiAxOiB2YWx1ZSBpcyBhIG1vZHVsZSBpZCwgcmVxdWlyZSBpdFxuIFx0Ly8gbW9kZSAmIDI6IG1lcmdlIGFsbCBwcm9wZXJ0aWVzIG9mIHZhbHVlIGludG8gdGhlIG5zXG4gXHQvLyBtb2RlICYgNDogcmV0dXJuIHZhbHVlIHdoZW4gYWxyZWFkeSBucyBvYmplY3RcbiBcdC8vIG1vZGUgJiA4fDE6IGJlaGF2ZSBsaWtlIHJlcXVpcmVcbiBcdF9fd2VicGFja19yZXF1aXJlX18udCA9IGZ1bmN0aW9uKHZhbHVlLCBtb2RlKSB7XG4gXHRcdGlmKG1vZGUgJiAxKSB2YWx1ZSA9IF9fd2VicGFja19yZXF1aXJlX18odmFsdWUpO1xuIFx0XHRpZihtb2RlICYgOCkgcmV0dXJuIHZhbHVlO1xuIFx0XHRpZigobW9kZSAmIDQpICYmIHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgdmFsdWUgJiYgdmFsdWUuX19lc01vZHVsZSkgcmV0dXJuIHZhbHVlO1xuIFx0XHR2YXIgbnMgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIobnMpO1xuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkobnMsICdkZWZhdWx0JywgeyBlbnVtZXJhYmxlOiB0cnVlLCB2YWx1ZTogdmFsdWUgfSk7XG4gXHRcdGlmKG1vZGUgJiAyICYmIHR5cGVvZiB2YWx1ZSAhPSAnc3RyaW5nJykgZm9yKHZhciBrZXkgaW4gdmFsdWUpIF9fd2VicGFja19yZXF1aXJlX18uZChucywga2V5LCBmdW5jdGlvbihrZXkpIHsgcmV0dXJuIHZhbHVlW2tleV07IH0uYmluZChudWxsLCBrZXkpKTtcbiBcdFx0cmV0dXJuIG5zO1xuIFx0fTtcblxuIFx0Ly8gZ2V0RGVmYXVsdEV4cG9ydCBmdW5jdGlvbiBmb3IgY29tcGF0aWJpbGl0eSB3aXRoIG5vbi1oYXJtb255IG1vZHVsZXNcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubiA9IGZ1bmN0aW9uKG1vZHVsZSkge1xuIFx0XHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cbiBcdFx0XHRmdW5jdGlvbiBnZXREZWZhdWx0KCkgeyByZXR1cm4gbW9kdWxlWydkZWZhdWx0J107IH0gOlxuIFx0XHRcdGZ1bmN0aW9uIGdldE1vZHVsZUV4cG9ydHMoKSB7IHJldHVybiBtb2R1bGU7IH07XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18uZChnZXR0ZXIsICdhJywgZ2V0dGVyKTtcbiBcdFx0cmV0dXJuIGdldHRlcjtcbiBcdH07XG5cbiBcdC8vIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbFxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5vID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0eSkgeyByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iamVjdCwgcHJvcGVydHkpOyB9O1xuXG4gXHQvLyBfX3dlYnBhY2tfcHVibGljX3BhdGhfX1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjtcblxuXG4gXHQvLyBMb2FkIGVudHJ5IG1vZHVsZSBhbmQgcmV0dXJuIGV4cG9ydHNcbiBcdHJldHVybiBfX3dlYnBhY2tfcmVxdWlyZV9fKF9fd2VicGFja19yZXF1aXJlX18ucyA9IDIpO1xuIiwidmFyIG0gO1xyXG5cclxuJChkb2N1bWVudCkucmVhZHkoZnVuY3Rpb24oKXtcclxuXHRtYWluKCQoXCIjbWFpbi1iZWRcIikpO1xyXG5cdG1haW4oJChcIiNtYWluLWJlZDJcIikpO1xyXG5cdG1haW4oJChcIiNtYWluLWJlZDNcIikpO1xyXG5cclxuXHRsdXhlKCQoXCIjbHV4ZS1iZWRcIikpO1xyXG5cdGx1eGUoJChcIiNsdXhlLWJlZDJcIikpO1xyXG5cdGx1eGUoJChcIiNsdXhlLWJlZDNcIikpO1xyXG5cclxuXHRmbGV4KCQoXCIjZmxleC1iZWRcIikpO1xyXG5cdGZsZXgoJChcIiNmbGV4LWJlZDJcIikpO1xyXG5cdGZsZXgoJChcIiNmbGV4LWJlZDNcIikpO1xyXG5cclxuXHQkKFwiI21haW4tYmVkXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7IFxyXG5cdFx0bWFpbih0aGlzKTtcclxuXHR9KTtcclxuXHQkKFwiI2x1eGUtYmVkXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7IFxyXG5cdFx0bHV4ZSh0aGlzKTtcclxuXHR9KTtcclxuXHQkKFwiI2ZsZXgtYmVkXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7IFxyXG5cdFx0ZmxleCh0aGlzKTtcclxuXHR9KTtcclxuXHQkKFwiI21haW4tYmVkMlwiKS5vbihcImNoYW5nZVwiLCBmdW5jdGlvbihldmVudCkgeyBcclxuXHRcdG1haW4odGhpcyk7XHJcblx0fSk7XHJcblx0JChcIiNsdXhlLWJlZDJcIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHsgXHJcblx0XHRsdXhlKHRoaXMpO1xyXG5cdH0pO1xyXG5cdCQoXCIjZmxleC1iZWQyXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7IFxyXG5cdFx0ZmxleCh0aGlzKTtcclxuXHR9KTtcdFxyXG5cdCQoXCIjbWFpbi1iZWQzXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7IFxyXG5cdFx0bWFpbih0aGlzKTtcclxuXHR9KTtcclxuXHQkKFwiI2x1eGUtYmVkM1wiKS5vbihcImNoYW5nZVwiLCBmdW5jdGlvbihldmVudCkgeyBcclxuXHRcdGx1eGUodGhpcyk7XHJcblx0fSk7XHJcblx0JChcIiNmbGV4LWJlZDNcIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHsgXHJcblx0XHRmbGV4KHRoaXMpO1xyXG5cdH0pO1xyXG5cclxuXHQvL3RoZSBnaG9zdGJlZFxyXG5cdC8vaWQ6IG1wcmljZVxyXG5cdGZ1bmN0aW9uIG1haW4ob2JqZWN0KXtcclxuXHRcdG0gPSBuZXcgQmVkKDEpIDtcclxuXHRcdHNldEluZm8obSwgb2JqZWN0KTtcclxuXHR9XHJcblxyXG5cdC8vdGhlIGx1eGVcclxuXHQvL2lkOiBscHJpY2VcclxuXHRmdW5jdGlvbiBsdXhlKG9iamVjdCl7XHJcblx0XHRtID0gbmV3IEJlZCgyKSA7XHJcblx0XHRzZXRJbmZvKG0sIG9iamVjdCk7XHJcblx0fVxyXG5cclxuXHQvL3RoZSBmbGV4XHJcblx0Ly9pZDogZnByaWNlXHJcblx0ZnVuY3Rpb24gZmxleChvYmplY3Qpe1xyXG5cdFx0bSA9IG5ldyBCZWQoMyk7XHRcdFxyXG5cdFx0c2V0SW5mbyhtLCBvYmplY3QpO1xyXG5cdH1cclxuXHJcblx0ZnVuY3Rpb24gc2V0SW5mbyhtLCBvYmplY3Qpe1xyXG5cdFx0c2V0Q291cG9uKG0sIG9iamVjdCwgc2V0UHJpY2VzKG0sIG9iamVjdCkpIDtcclxuXHR9XHJcblxyXG5cdGZ1bmN0aW9uIHNldENvdXBvbihtLCBvYmplY3QsIHNpemVOdW0pe1xyXG5cdFx0dmFyIGNvdXBvbiA9IG0uZ2V0Q291cG9uQ29kZShzaXplTnVtKTtcclxuXHRcdCQob2JqZWN0KS5wYXJlbnQoKS5maW5kKFwiLmFkZC10by1jYXJ0LWNcIikuZmluZChcImFcIikuYXR0cihcImhyZWZcIixcIi9jaGVja291dC8/ZmlsbF9jYXJ0PVwiICsgbS5nZXRQcm9kdWN0SUQoc2l6ZU51bSkgKyBcIiZhcHBseV9jb3Vwb249XCIrY291cG9uKTtcclxuXHR9XHJcblxyXG5cdGZ1bmN0aW9uIHNldFByaWNlcyhtLCBvYmplY3Qpe1xyXG5cdFx0dmFyIHByaWNlID0gXCJcIjtcclxuXHRcdHZhciBkaXNjb3VudCA9IFwiXCI7XHJcblx0XHR2YXIgZmluYWxQcmljZSA9IFwiXCI7XHJcblxyXG5cdFx0dmFyIHNpemVOdW0gPSBcIlwiO1xyXG5cclxuXHRcdGlmICgkKG9iamVjdCkuZmluZChcInNlbGVjdFwiKS52YWwoKSA9PSAndHdubWF0JyApe3ByaWNlID0gbS5nZXRUd2luUHJpY2UoKTsgZGlzY291bnQgPSBtLmdldENvdXBvbkRpc2NvdW50KDEpOyBzaXplTnVtID0gMTt9XHJcblx0XHRlbHNlIGlmICgkKG9iamVjdCkuZmluZChcInNlbGVjdFwiKS52YWwoKSA9PSAneGxtYXQnICl7cHJpY2UgPSBtLmdldFR3aW5YTFByaWNlKCk7IGRpc2NvdW50ID0gbS5nZXRDb3Vwb25EaXNjb3VudCgyKTsgc2l6ZU51bSA9IDI7fVxyXG5cdFx0ZWxzZSBpZiAoJChvYmplY3QpLmZpbmQoXCJzZWxlY3RcIikudmFsKCkgPT0gJ2ZsbG1hdCcgKXtwcmljZSA9IG0uZ2V0RnVsbFByaWNlKCk7IGRpc2NvdW50ID0gbS5nZXRDb3Vwb25EaXNjb3VudCgzKTsgc2l6ZU51bSA9IDM7fVxyXG5cdFx0ZWxzZSBpZiAoJChvYmplY3QpLmZpbmQoXCJzZWxlY3RcIikudmFsKCkgPT0gJ3Fubm1hdCcgKXtwcmljZSA9IG0uZ2V0UXVlZW5QcmljZSgpOyBkaXNjb3VudCA9IG0uZ2V0Q291cG9uRGlzY291bnQoNCk7IHNpemVOdW0gPSA0O31cclxuXHRcdGVsc2UgaWYgKCQob2JqZWN0KS5maW5kKFwic2VsZWN0XCIpLnZhbCgpID09ICdrbmdtYXQnICl7cHJpY2UgPSBtLmdldEtpbmdQcmljZSgpOyBkaXNjb3VudCA9IG0uZ2V0Q291cG9uRGlzY291bnQoNSk7IHNpemVOdW0gPSA1O31cclxuXHRcdGVsc2UgaWYgKCQob2JqZWN0KS5maW5kKFwic2VsZWN0XCIpLnZhbCgpID09ICdja2dtYXQnICl7cHJpY2UgPSBtLmdldENhbEtpbmdQcmljZSgpOyBkaXNjb3VudCA9IG0uZ2V0Q291cG9uRGlzY291bnQoNik7IHNpemVOdW0gPSA2O31cclxuXHJcblx0XHRmaW5hbFByaWNlID0gcHJpY2UgLSBkaXNjb3VudDtcclxuXHRcdC8vc2V0IHRoZSBwcmljZVxyXG5cdFx0JChvYmplY3QpLmZpbmQoXCIuYmVkLXByaWNlXCIpLmh0bWwoXCIg4oCTICRcIiArIHByaWNlKTtcclxuXHRcdC8vc2V0IHRoZSBkaXNjb3VudCBwcmljZVxyXG5cdFx0JChvYmplY3QpLmZpbmQoXCIuYmVkLXByaWNlLWRpc2NvdW50XCIpLmh0bWwoXCIg4oCTICRcIiArIGZpbmFsUHJpY2UpO1xyXG5cdFx0JChvYmplY3QpLmZpbmQoXCIjdmFsdWVcIikuaHRtbChcIiAoJFwiICsgbS5nZXRDb3Vwb25GcmVlSXRlbUFtb3VudFZhbHVlKHNpemVOdW0pICsgXCIgdmFsdWUhKVwiKTtcclxuXHRcdC8vZ2V0Q291cG9uRnJlZUl0ZW1BbW91bnRWYWx1ZSgpO1xyXG5cclxuXHRcdHJldHVybiBzaXplTnVtIDtcclxuXHR9XHJcblxyXG5cclxufSk7XHJcblxyXG4iXSwic291cmNlUm9vdCI6IiJ9