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
/******/ 	return __webpack_require__(__webpack_require__.s = 12);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/why-gb.js":
/*!**************************!*\
  !*** ./src/js/why-gb.js ***!
  \**************************/
/*! no static exports found */
/***/ (function(module, exports) {

var m;
$(document).ready(function () {
  main($("#main-bed"));
  luxe($("#luxe-bed"));
  flex($("#flex-bed"));
  $("#main-bed").on("change", function (event) {
    main(this);
  });
  $("#luxe-bed").on("change", function (event) {
    luxe(this);
  });
  $("#flex-bed").on("change", function (event) {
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

    $(object).find(".bed-price").html("$ - " + price); //set the discount price

    $(object).find(".bed-price-discount").html("$ - " + finalPrice);
    return sizeNum;
  }
});

/***/ }),

/***/ 12:
/*!********************************!*\
  !*** multi ./src/js/why-gb.js ***!
  \********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\ghostbedpro2\src\js\why-gb.js */"./src/js/why-gb.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL3doeS1nYi5qcyJdLCJuYW1lcyI6WyJtIiwiJCIsImRvY3VtZW50IiwicmVhZHkiLCJtYWluIiwibHV4ZSIsImZsZXgiLCJvbiIsImV2ZW50Iiwib2JqZWN0IiwiQmVkIiwic2V0SW5mbyIsInNldENvdXBvbiIsInNldFByaWNlcyIsInNpemVOdW0iLCJjb3Vwb24iLCJnZXRDb3Vwb25Db2RlIiwicGFyZW50IiwiZmluZCIsImF0dHIiLCJnZXRQcm9kdWN0SUQiLCJwcmljZSIsImRpc2NvdW50IiwiZmluYWxQcmljZSIsInZhbCIsImdldFR3aW5QcmljZSIsImdldENvdXBvbkRpc2NvdW50IiwiZ2V0VHdpblhMUHJpY2UiLCJnZXRGdWxsUHJpY2UiLCJnZXRRdWVlblByaWNlIiwiZ2V0S2luZ1ByaWNlIiwiZ2V0Q2FsS2luZ1ByaWNlIiwiaHRtbCJdLCJtYXBwaW5ncyI6IjtBQUFBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOzs7QUFHQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0Esa0RBQTBDLGdDQUFnQztBQUMxRTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGdFQUF3RCxrQkFBa0I7QUFDMUU7QUFDQSx5REFBaUQsY0FBYztBQUMvRDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsaURBQXlDLGlDQUFpQztBQUMxRSx3SEFBZ0gsbUJBQW1CLEVBQUU7QUFDckk7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxtQ0FBMkIsMEJBQTBCLEVBQUU7QUFDdkQseUNBQWlDLGVBQWU7QUFDaEQ7QUFDQTtBQUNBOztBQUVBO0FBQ0EsOERBQXNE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ekIsTUFBa0MsUUFBdEMsRUFBZ0Q7QUFBQ0gsV0FBSyxHQUFHckIsQ0FBQyxDQUFDK0IsZUFBRixFQUFSO0FBQTZCVCxjQUFRLEdBQUd0QixDQUFDLENBQUMwQixpQkFBRixDQUFvQixDQUFwQixDQUFYO0FBQW1DWixhQUFPLEdBQUcsQ0FBVjtBQUFhOztBQUVuSVMsY0FBVSxHQUFHRixLQUFLLEdBQUdDLFFBQXJCLENBZDRCLENBZTVCOztBQUNBckIsS0FBQyxDQUFDUSxNQUFELENBQUQsQ0FBVVMsSUFBVixDQUFlLFlBQWYsRUFBNkJjLElBQTdCLENBQWtDLFNBQVNYLEtBQTNDLEVBaEI0QixDQWlCNUI7O0FBQ0FwQixLQUFDLENBQUNRLE1BQUQsQ0FBRCxDQUFVUyxJQUFWLENBQWUscUJBQWYsRUFBc0NjLElBQXRDLENBQTJDLFNBQVNULFVBQXBEO0FBRUEsV0FBT1QsT0FBUDtBQUNBO0FBQ0QsQ0FuRUQsRSIsImZpbGUiOiJ3aHktZ2IuanMiLCJzb3VyY2VzQ29udGVudCI6WyIgXHQvLyBUaGUgbW9kdWxlIGNhY2hlXG4gXHR2YXIgaW5zdGFsbGVkTW9kdWxlcyA9IHt9O1xuXG4gXHQvLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuIFx0ZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXG4gXHRcdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuIFx0XHRpZihpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSkge1xuIFx0XHRcdHJldHVybiBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXS5leHBvcnRzO1xuIFx0XHR9XG4gXHRcdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG4gXHRcdHZhciBtb2R1bGUgPSBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSA9IHtcbiBcdFx0XHRpOiBtb2R1bGVJZCxcbiBcdFx0XHRsOiBmYWxzZSxcbiBcdFx0XHRleHBvcnRzOiB7fVxuIFx0XHR9O1xuXG4gXHRcdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuIFx0XHRtb2R1bGVzW21vZHVsZUlkXS5jYWxsKG1vZHVsZS5leHBvcnRzLCBtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuIFx0XHQvLyBGbGFnIHRoZSBtb2R1bGUgYXMgbG9hZGVkXG4gXHRcdG1vZHVsZS5sID0gdHJ1ZTtcblxuIFx0XHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuIFx0XHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG4gXHR9XG5cblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGVzIG9iamVjdCAoX193ZWJwYWNrX21vZHVsZXNfXylcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubSA9IG1vZHVsZXM7XG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlIGNhY2hlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmMgPSBpbnN0YWxsZWRNb2R1bGVzO1xuXG4gXHQvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9uIGZvciBoYXJtb255IGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uZCA9IGZ1bmN0aW9uKGV4cG9ydHMsIG5hbWUsIGdldHRlcikge1xuIFx0XHRpZighX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIG5hbWUpKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIG5hbWUsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBnZXR0ZXIgfSk7XG4gXHRcdH1cbiBcdH07XG5cbiBcdC8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uciA9IGZ1bmN0aW9uKGV4cG9ydHMpIHtcbiBcdFx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG4gXHRcdH1cbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbiBcdH07XG5cbiBcdC8vIGNyZWF0ZSBhIGZha2UgbmFtZXNwYWNlIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDE6IHZhbHVlIGlzIGEgbW9kdWxlIGlkLCByZXF1aXJlIGl0XG4gXHQvLyBtb2RlICYgMjogbWVyZ2UgYWxsIHByb3BlcnRpZXMgb2YgdmFsdWUgaW50byB0aGUgbnNcbiBcdC8vIG1vZGUgJiA0OiByZXR1cm4gdmFsdWUgd2hlbiBhbHJlYWR5IG5zIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDh8MTogYmVoYXZlIGxpa2UgcmVxdWlyZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy50ID0gZnVuY3Rpb24odmFsdWUsIG1vZGUpIHtcbiBcdFx0aWYobW9kZSAmIDEpIHZhbHVlID0gX193ZWJwYWNrX3JlcXVpcmVfXyh2YWx1ZSk7XG4gXHRcdGlmKG1vZGUgJiA4KSByZXR1cm4gdmFsdWU7XG4gXHRcdGlmKChtb2RlICYgNCkgJiYgdHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyAmJiB2YWx1ZSAmJiB2YWx1ZS5fX2VzTW9kdWxlKSByZXR1cm4gdmFsdWU7XG4gXHRcdHZhciBucyA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18ucihucyk7XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShucywgJ2RlZmF1bHQnLCB7IGVudW1lcmFibGU6IHRydWUsIHZhbHVlOiB2YWx1ZSB9KTtcbiBcdFx0aWYobW9kZSAmIDIgJiYgdHlwZW9mIHZhbHVlICE9ICdzdHJpbmcnKSBmb3IodmFyIGtleSBpbiB2YWx1ZSkgX193ZWJwYWNrX3JlcXVpcmVfXy5kKG5zLCBrZXksIGZ1bmN0aW9uKGtleSkgeyByZXR1cm4gdmFsdWVba2V5XTsgfS5iaW5kKG51bGwsIGtleSkpO1xuIFx0XHRyZXR1cm4gbnM7XG4gXHR9O1xuXG4gXHQvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5uID0gZnVuY3Rpb24obW9kdWxlKSB7XG4gXHRcdHZhciBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuIFx0XHRcdGZ1bmN0aW9uIGdldERlZmF1bHQoKSB7IHJldHVybiBtb2R1bGVbJ2RlZmF1bHQnXTsgfSA6XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0TW9kdWxlRXhwb3J0cygpIHsgcmV0dXJuIG1vZHVsZTsgfTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kKGdldHRlciwgJ2EnLCBnZXR0ZXIpO1xuIFx0XHRyZXR1cm4gZ2V0dGVyO1xuIFx0fTtcblxuIFx0Ly8gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSBmdW5jdGlvbihvYmplY3QsIHByb3BlcnR5KSB7IHJldHVybiBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqZWN0LCBwcm9wZXJ0eSk7IH07XG5cbiBcdC8vIF9fd2VicGFja19wdWJsaWNfcGF0aF9fXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiO1xuXG5cbiBcdC8vIExvYWQgZW50cnkgbW9kdWxlIGFuZCByZXR1cm4gZXhwb3J0c1xuIFx0cmV0dXJuIF9fd2VicGFja19yZXF1aXJlX18oX193ZWJwYWNrX3JlcXVpcmVfXy5zID0gMTIpO1xuIiwidmFyIG0gO1xyXG5cclxuJChkb2N1bWVudCkucmVhZHkoZnVuY3Rpb24oKXtcclxuXHRtYWluKCQoXCIjbWFpbi1iZWRcIikpO1xyXG5cdGx1eGUoJChcIiNsdXhlLWJlZFwiKSk7XHJcblx0ZmxleCgkKFwiI2ZsZXgtYmVkXCIpKTtcclxuXHJcblx0JChcIiNtYWluLWJlZFwiKS5vbihcImNoYW5nZVwiLCBmdW5jdGlvbihldmVudCkgeyBcclxuXHRcdG1haW4odGhpcyk7XHJcblx0fSk7XHJcblx0JChcIiNsdXhlLWJlZFwiKS5vbihcImNoYW5nZVwiLCBmdW5jdGlvbihldmVudCkgeyBcclxuXHRcdGx1eGUodGhpcyk7XHJcblx0fSk7XHJcblx0JChcIiNmbGV4LWJlZFwiKS5vbihcImNoYW5nZVwiLCBmdW5jdGlvbihldmVudCkgeyBcclxuXHRcdGZsZXgodGhpcyk7XHJcblx0fSk7XHJcblxyXG4vL3RoZSBnaG9zdGJlZFxyXG5cdC8vaWQ6IG1wcmljZVxyXG5cdGZ1bmN0aW9uIG1haW4ob2JqZWN0KXtcclxuXHRcdG0gPSBuZXcgQmVkKDEpIDtcclxuXHRcdHNldEluZm8obSwgb2JqZWN0KTtcclxuXHR9XHJcblxyXG5cdC8vdGhlIGx1eGVcclxuXHQvL2lkOiBscHJpY2VcclxuXHRmdW5jdGlvbiBsdXhlKG9iamVjdCl7XHJcblx0XHRtID0gbmV3IEJlZCgyKSA7XHJcblx0XHRzZXRJbmZvKG0sIG9iamVjdCk7XHJcblx0fVxyXG5cclxuXHQvL3RoZSBmbGV4XHJcblx0Ly9pZDogZnByaWNlXHJcblx0ZnVuY3Rpb24gZmxleChvYmplY3Qpe1xyXG5cdFx0bSA9IG5ldyBCZWQoMyk7XHRcdFxyXG5cdFx0c2V0SW5mbyhtLCBvYmplY3QpO1xyXG5cdH1cclxuXHJcblx0ZnVuY3Rpb24gc2V0SW5mbyhtLCBvYmplY3Qpe1xyXG5cdFx0c2V0Q291cG9uKG0sIG9iamVjdCwgc2V0UHJpY2VzKG0sIG9iamVjdCkpIDtcclxuXHR9XHJcblxyXG5cdGZ1bmN0aW9uIHNldENvdXBvbihtLCBvYmplY3QsIHNpemVOdW0pe1xyXG5cdFx0dmFyIGNvdXBvbiA9IG0uZ2V0Q291cG9uQ29kZShzaXplTnVtKTtcclxuXHRcdCQob2JqZWN0KS5wYXJlbnQoKS5maW5kKFwiLmFkZC10by1jYXJ0LWNcIikuZmluZChcImFcIikuYXR0cihcImhyZWZcIixcIi9jaGVja291dC8/ZmlsbF9jYXJ0PVwiICsgbS5nZXRQcm9kdWN0SUQoc2l6ZU51bSkgKyBcIiZhcHBseV9jb3Vwb249XCIrY291cG9uKTtcclxuXHR9XHJcblxyXG5cdGZ1bmN0aW9uIHNldFByaWNlcyhtLCBvYmplY3Qpe1xyXG5cdFx0dmFyIHByaWNlID0gXCJcIjtcclxuXHRcdHZhciBkaXNjb3VudCA9IFwiXCI7XHJcblx0XHR2YXIgZmluYWxQcmljZSA9IFwiXCI7XHJcblxyXG5cdFx0dmFyIHNpemVOdW0gPSBcIlwiO1xyXG5cclxuXHRcdGlmICgkKG9iamVjdCkuZmluZChcInNlbGVjdFwiKS52YWwoKSA9PSAndHdubWF0JyApe3ByaWNlID0gbS5nZXRUd2luUHJpY2UoKTsgZGlzY291bnQgPSBtLmdldENvdXBvbkRpc2NvdW50KDEpOyBzaXplTnVtID0gMTt9XHJcblx0XHRlbHNlIGlmICgkKG9iamVjdCkuZmluZChcInNlbGVjdFwiKS52YWwoKSA9PSAneGxtYXQnICl7cHJpY2UgPSBtLmdldFR3aW5YTFByaWNlKCk7IGRpc2NvdW50ID0gbS5nZXRDb3Vwb25EaXNjb3VudCgyKTsgc2l6ZU51bSA9IDI7fVxyXG5cdFx0ZWxzZSBpZiAoJChvYmplY3QpLmZpbmQoXCJzZWxlY3RcIikudmFsKCkgPT0gJ2ZsbG1hdCcgKXtwcmljZSA9IG0uZ2V0RnVsbFByaWNlKCk7IGRpc2NvdW50ID0gbS5nZXRDb3Vwb25EaXNjb3VudCgzKTsgc2l6ZU51bSA9IDM7fVxyXG5cdFx0ZWxzZSBpZiAoJChvYmplY3QpLmZpbmQoXCJzZWxlY3RcIikudmFsKCkgPT0gJ3Fubm1hdCcgKXtwcmljZSA9IG0uZ2V0UXVlZW5QcmljZSgpOyBkaXNjb3VudCA9IG0uZ2V0Q291cG9uRGlzY291bnQoNCk7IHNpemVOdW0gPSA0O31cclxuXHRcdGVsc2UgaWYgKCQob2JqZWN0KS5maW5kKFwic2VsZWN0XCIpLnZhbCgpID09ICdrbmdtYXQnICl7cHJpY2UgPSBtLmdldEtpbmdQcmljZSgpOyBkaXNjb3VudCA9IG0uZ2V0Q291cG9uRGlzY291bnQoNSk7IHNpemVOdW0gPSA1O31cclxuXHRcdGVsc2UgaWYgKCQob2JqZWN0KS5maW5kKFwic2VsZWN0XCIpLnZhbCgpID09ICdja2dtYXQnICl7cHJpY2UgPSBtLmdldENhbEtpbmdQcmljZSgpOyBkaXNjb3VudCA9IG0uZ2V0Q291cG9uRGlzY291bnQoNik7IHNpemVOdW0gPSA2O31cclxuXHJcblx0XHRmaW5hbFByaWNlID0gcHJpY2UgLSBkaXNjb3VudDtcclxuXHRcdC8vc2V0IHRoZSBwcmljZVxyXG5cdFx0JChvYmplY3QpLmZpbmQoXCIuYmVkLXByaWNlXCIpLmh0bWwoXCIkIC0gXCIgKyBwcmljZSk7XHJcblx0XHQvL3NldCB0aGUgZGlzY291bnQgcHJpY2VcclxuXHRcdCQob2JqZWN0KS5maW5kKFwiLmJlZC1wcmljZS1kaXNjb3VudFwiKS5odG1sKFwiJCAtIFwiICsgZmluYWxQcmljZSk7XHJcblxyXG5cdFx0cmV0dXJuIHNpemVOdW0gO1xyXG5cdH1cclxufSk7Il0sInNvdXJjZVJvb3QiOiIifQ==