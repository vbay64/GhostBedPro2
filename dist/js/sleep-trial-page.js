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
/******/ 	return __webpack_require__(__webpack_require__.s = 17);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/sleep-trial-page.js":
/*!************************************!*\
  !*** ./src/js/sleep-trial-page.js ***!
  \************************************/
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
    $(object).parent().parent().find(".cta-btn").attr("href", "/checkout/?fill_cart=" + m.getProductID(sizeNum) + "&apply_coupon=" + coupon);
  }

  function setPrices(m, object) {
    var price = "";
    var discount = "";
    var finalPrice = "";
    var sizeNum = "";

    if ($(object).val() == 'twn') {
      price = m.getTwinPrice();
      discount = m.getCouponDiscount(1);
      sizeNum = 1;
    } else if ($(object).val() == 'txl') {
      price = m.getTwinXLPrice();
      discount = m.getCouponDiscount(2);
      sizeNum = 2;
    } else if ($(object).val() == 'fll') {
      price = m.getFullPrice();
      discount = m.getCouponDiscount(3);
      sizeNum = 3;
    } else if ($(object).val() == 'qnn') {
      price = m.getQueenPrice();
      discount = m.getCouponDiscount(4);
      sizeNum = 4;
    } else if ($(object).val() == 'kng') {
      price = m.getKingPrice();
      discount = m.getCouponDiscount(5);
      sizeNum = 5;
    } else if ($(object).val() == 'ckg') {
      price = m.getCalKingPrice();
      discount = m.getCouponDiscount(6);
      sizeNum = 6;
    }

    finalPrice = price - discount; //set the price

    $(object).parent().parent().find(".bed-price").html("$" + price); //set the discount price

    $(object).parent().parent().find(".bed-price-discount").html("- $" + finalPrice);
    return sizeNum;
  }
});

/***/ }),

/***/ 17:
/*!******************************************!*\
  !*** multi ./src/js/sleep-trial-page.js ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\sleep-trial-page.js */"./src/js/sleep-trial-page.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL3NsZWVwLXRyaWFsLXBhZ2UuanMiXSwibmFtZXMiOlsibSIsIiQiLCJkb2N1bWVudCIsInJlYWR5IiwibWFpbiIsImx1eGUiLCJmbGV4Iiwib24iLCJldmVudCIsIm9iamVjdCIsIkJlZCIsInNldEluZm8iLCJzZXRDb3Vwb24iLCJzZXRQcmljZXMiLCJzaXplTnVtIiwiY291cG9uIiwiZ2V0Q291cG9uQ29kZSIsInBhcmVudCIsImZpbmQiLCJhdHRyIiwiZ2V0UHJvZHVjdElEIiwicHJpY2UiLCJkaXNjb3VudCIsImZpbmFsUHJpY2UiLCJ2YWwiLCJnZXRUd2luUHJpY2UiLCJnZXRDb3Vwb25EaXNjb3VudCIsImdldFR3aW5YTFByaWNlIiwiZ2V0RnVsbFByaWNlIiwiZ2V0UXVlZW5QcmljZSIsImdldEtpbmdQcmljZSIsImdldENhbEtpbmdQcmljZSIsImh0bWwiXSwibWFwcGluZ3MiOiI7QUFBQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7O0FBR0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGtEQUEwQyxnQ0FBZ0M7QUFDMUU7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxnRUFBd0Qsa0JBQWtCO0FBQzFFO0FBQ0EseURBQWlELGNBQWM7QUFDL0Q7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGlEQUF5QyxpQ0FBaUM7QUFDMUUsd0hBQWdILG1CQUFtQixFQUFFO0FBQ3JJO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsbUNBQTJCLDBCQUEwQixFQUFFO0FBQ3ZELHlDQUFpQyxlQUFlO0FBQ2hEO0FBQ0E7QUFDQTs7QUFFQTtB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OztBQUVqSFMsY0FBVSxHQUFHRixLQUFLLEdBQUdDLFFBQXJCLENBZDRCLENBZTVCOztBQUNBckIsS0FBQyxDQUFDUSxNQUFELENBQUQsQ0FBVVEsTUFBVixHQUFtQkEsTUFBbkIsR0FBNEJDLElBQTVCLENBQWlDLFlBQWpDLEVBQStDYyxJQUEvQyxDQUFvRCxNQUFNWCxLQUExRCxFQWhCNEIsQ0FpQjVCOztBQUNBcEIsS0FBQyxDQUFDUSxNQUFELENBQUQsQ0FBVVEsTUFBVixHQUFtQkEsTUFBbkIsR0FBNEJDLElBQTVCLENBQWlDLHFCQUFqQyxFQUF3RGMsSUFBeEQsQ0FBNkQsUUFBUVQsVUFBckU7QUFFQSxXQUFPVCxPQUFQO0FBQ0E7QUFDRCxDQW5FRCxFIiwiZmlsZSI6InNsZWVwLXRyaWFsLXBhZ2UuanMiLCJzb3VyY2VzQ29udGVudCI6WyIgXHQvLyBUaGUgbW9kdWxlIGNhY2hlXG4gXHR2YXIgaW5zdGFsbGVkTW9kdWxlcyA9IHt9O1xuXG4gXHQvLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuIFx0ZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXG4gXHRcdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuIFx0XHRpZihpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSkge1xuIFx0XHRcdHJldHVybiBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXS5leHBvcnRzO1xuIFx0XHR9XG4gXHRcdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG4gXHRcdHZhciBtb2R1bGUgPSBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSA9IHtcbiBcdFx0XHRpOiBtb2R1bGVJZCxcbiBcdFx0XHRsOiBmYWxzZSxcbiBcdFx0XHRleHBvcnRzOiB7fVxuIFx0XHR9O1xuXG4gXHRcdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuIFx0XHRtb2R1bGVzW21vZHVsZUlkXS5jYWxsKG1vZHVsZS5leHBvcnRzLCBtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuIFx0XHQvLyBGbGFnIHRoZSBtb2R1bGUgYXMgbG9hZGVkXG4gXHRcdG1vZHVsZS5sID0gdHJ1ZTtcblxuIFx0XHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuIFx0XHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG4gXHR9XG5cblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGVzIG9iamVjdCAoX193ZWJwYWNrX21vZHVsZXNfXylcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubSA9IG1vZHVsZXM7XG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlIGNhY2hlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmMgPSBpbnN0YWxsZWRNb2R1bGVzO1xuXG4gXHQvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9uIGZvciBoYXJtb255IGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uZCA9IGZ1bmN0aW9uKGV4cG9ydHMsIG5hbWUsIGdldHRlcikge1xuIFx0XHRpZighX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIG5hbWUpKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIG5hbWUsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBnZXR0ZXIgfSk7XG4gXHRcdH1cbiBcdH07XG5cbiBcdC8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uciA9IGZ1bmN0aW9uKGV4cG9ydHMpIHtcbiBcdFx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG4gXHRcdH1cbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbiBcdH07XG5cbiBcdC8vIGNyZWF0ZSBhIGZha2UgbmFtZXNwYWNlIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDE6IHZhbHVlIGlzIGEgbW9kdWxlIGlkLCByZXF1aXJlIGl0XG4gXHQvLyBtb2RlICYgMjogbWVyZ2UgYWxsIHByb3BlcnRpZXMgb2YgdmFsdWUgaW50byB0aGUgbnNcbiBcdC8vIG1vZGUgJiA0OiByZXR1cm4gdmFsdWUgd2hlbiBhbHJlYWR5IG5zIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDh8MTogYmVoYXZlIGxpa2UgcmVxdWlyZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy50ID0gZnVuY3Rpb24odmFsdWUsIG1vZGUpIHtcbiBcdFx0aWYobW9kZSAmIDEpIHZhbHVlID0gX193ZWJwYWNrX3JlcXVpcmVfXyh2YWx1ZSk7XG4gXHRcdGlmKG1vZGUgJiA4KSByZXR1cm4gdmFsdWU7XG4gXHRcdGlmKChtb2RlICYgNCkgJiYgdHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyAmJiB2YWx1ZSAmJiB2YWx1ZS5fX2VzTW9kdWxlKSByZXR1cm4gdmFsdWU7XG4gXHRcdHZhciBucyA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18ucihucyk7XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShucywgJ2RlZmF1bHQnLCB7IGVudW1lcmFibGU6IHRydWUsIHZhbHVlOiB2YWx1ZSB9KTtcbiBcdFx0aWYobW9kZSAmIDIgJiYgdHlwZW9mIHZhbHVlICE9ICdzdHJpbmcnKSBmb3IodmFyIGtleSBpbiB2YWx1ZSkgX193ZWJwYWNrX3JlcXVpcmVfXy5kKG5zLCBrZXksIGZ1bmN0aW9uKGtleSkgeyByZXR1cm4gdmFsdWVba2V5XTsgfS5iaW5kKG51bGwsIGtleSkpO1xuIFx0XHRyZXR1cm4gbnM7XG4gXHR9O1xuXG4gXHQvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5uID0gZnVuY3Rpb24obW9kdWxlKSB7XG4gXHRcdHZhciBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuIFx0XHRcdGZ1bmN0aW9uIGdldERlZmF1bHQoKSB7IHJldHVybiBtb2R1bGVbJ2RlZmF1bHQnXTsgfSA6XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0TW9kdWxlRXhwb3J0cygpIHsgcmV0dXJuIG1vZHVsZTsgfTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kKGdldHRlciwgJ2EnLCBnZXR0ZXIpO1xuIFx0XHRyZXR1cm4gZ2V0dGVyO1xuIFx0fTtcblxuIFx0Ly8gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSBmdW5jdGlvbihvYmplY3QsIHByb3BlcnR5KSB7IHJldHVybiBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqZWN0LCBwcm9wZXJ0eSk7IH07XG5cbiBcdC8vIF9fd2VicGFja19wdWJsaWNfcGF0aF9fXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiO1xuXG5cbiBcdC8vIExvYWQgZW50cnkgbW9kdWxlIGFuZCByZXR1cm4gZXhwb3J0c1xuIFx0cmV0dXJuIF9fd2VicGFja19yZXF1aXJlX18oX193ZWJwYWNrX3JlcXVpcmVfXy5zID0gMTcpO1xuIiwidmFyIG0gO1xyXG5cclxuJChkb2N1bWVudCkucmVhZHkoZnVuY3Rpb24oKXtcclxuXHRtYWluKCQoXCIjbWFpbi1iZWRcIikpO1xyXG5cdGx1eGUoJChcIiNsdXhlLWJlZFwiKSk7XHJcblx0ZmxleCgkKFwiI2ZsZXgtYmVkXCIpKTtcclxuXHJcblx0JChcIiNtYWluLWJlZFwiKS5vbihcImNoYW5nZVwiLCBmdW5jdGlvbihldmVudCkge1xyXG5cdFx0bWFpbih0aGlzKTtcclxuXHR9KTtcclxuXHQkKFwiI2x1eGUtYmVkXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7XHJcblx0XHRsdXhlKHRoaXMpO1xyXG5cdH0pO1xyXG5cdCQoXCIjZmxleC1iZWRcIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHtcclxuXHRcdGZsZXgodGhpcyk7XHJcblx0fSk7XHJcblxyXG4vL3RoZSBnaG9zdGJlZFxyXG5cdC8vaWQ6IG1wcmljZVxyXG5cdGZ1bmN0aW9uIG1haW4ob2JqZWN0KXtcclxuXHRcdG0gPSBuZXcgQmVkKDEpIDtcclxuXHRcdHNldEluZm8obSwgb2JqZWN0KTtcclxuXHR9XHJcblxyXG5cdC8vdGhlIGx1eGVcclxuXHQvL2lkOiBscHJpY2VcclxuXHRmdW5jdGlvbiBsdXhlKG9iamVjdCl7XHJcblx0XHRtID0gbmV3IEJlZCgyKSA7XHJcblx0XHRzZXRJbmZvKG0sIG9iamVjdCk7XHJcblx0fVxyXG5cclxuXHQvL3RoZSBmbGV4XHJcblx0Ly9pZDogZnByaWNlXHJcblx0ZnVuY3Rpb24gZmxleChvYmplY3Qpe1xyXG5cdFx0bSA9IG5ldyBCZWQoMyk7XHJcblx0XHRzZXRJbmZvKG0sIG9iamVjdCk7XHJcblx0fVxyXG5cclxuXHRmdW5jdGlvbiBzZXRJbmZvKG0sIG9iamVjdCl7XHJcblx0XHRzZXRDb3Vwb24obSwgb2JqZWN0LCBzZXRQcmljZXMobSwgb2JqZWN0KSkgO1xyXG5cdH1cclxuXHJcblx0ZnVuY3Rpb24gc2V0Q291cG9uKG0sIG9iamVjdCwgc2l6ZU51bSl7XHJcblx0XHR2YXIgY291cG9uID0gbS5nZXRDb3Vwb25Db2RlKHNpemVOdW0pO1xyXG5cdFx0JChvYmplY3QpLnBhcmVudCgpLnBhcmVudCgpLmZpbmQoXCIuY3RhLWJ0blwiKS5hdHRyKFwiaHJlZlwiLFwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9XCIgKyBtLmdldFByb2R1Y3RJRChzaXplTnVtKSArIFwiJmFwcGx5X2NvdXBvbj1cIitjb3Vwb24pO1xyXG5cdH1cclxuXHJcblx0ZnVuY3Rpb24gc2V0UHJpY2VzKG0sIG9iamVjdCl7XHJcblx0XHR2YXIgcHJpY2UgPSBcIlwiO1xyXG5cdFx0dmFyIGRpc2NvdW50ID0gXCJcIjtcclxuXHRcdHZhciBmaW5hbFByaWNlID0gXCJcIjtcclxuXHJcblx0XHR2YXIgc2l6ZU51bSA9IFwiXCI7XHJcblxyXG5cdFx0aWYgKCQob2JqZWN0KS52YWwoKSA9PSAndHduJyApe3ByaWNlID0gbS5nZXRUd2luUHJpY2UoKTsgZGlzY291bnQgPSBtLmdldENvdXBvbkRpc2NvdW50KDEpOyBzaXplTnVtID0gMTt9XHJcblx0XHRlbHNlIGlmICgkKG9iamVjdCkudmFsKCkgPT0gJ3R4bCcgKXtwcmljZSA9IG0uZ2V0VHdpblhMUHJpY2UoKTsgZGlzY291bnQgPSBtLmdldENvdXBvbkRpc2NvdW50KDIpOyBzaXplTnVtID0gMjt9XHJcblx0XHRlbHNlIGlmICgkKG9iamVjdCkudmFsKCkgPT0gJ2ZsbCcgKXtwcmljZSA9IG0uZ2V0RnVsbFByaWNlKCk7IGRpc2NvdW50ID0gbS5nZXRDb3Vwb25EaXNjb3VudCgzKTsgc2l6ZU51bSA9IDM7fVxyXG5cdFx0ZWxzZSBpZiAoJChvYmplY3QpLnZhbCgpID09ICdxbm4nICl7cHJpY2UgPSBtLmdldFF1ZWVuUHJpY2UoKTsgZGlzY291bnQgPSBtLmdldENvdXBvbkRpc2NvdW50KDQpOyBzaXplTnVtID0gNDt9XHJcblx0XHRlbHNlIGlmICgkKG9iamVjdCkudmFsKCkgPT0gJ2tuZycgKXtwcmljZSA9IG0uZ2V0S2luZ1ByaWNlKCk7IGRpc2NvdW50ID0gbS5nZXRDb3Vwb25EaXNjb3VudCg1KTsgc2l6ZU51bSA9IDU7fVxyXG5cdFx0ZWxzZSBpZiAoJChvYmplY3QpLnZhbCgpID09ICdja2cnICl7cHJpY2UgPSBtLmdldENhbEtpbmdQcmljZSgpOyBkaXNjb3VudCA9IG0uZ2V0Q291cG9uRGlzY291bnQoNik7IHNpemVOdW0gPSA2O31cclxuXHJcblx0XHRmaW5hbFByaWNlID0gcHJpY2UgLSBkaXNjb3VudDtcclxuXHRcdC8vc2V0IHRoZSBwcmljZVxyXG5cdFx0JChvYmplY3QpLnBhcmVudCgpLnBhcmVudCgpLmZpbmQoXCIuYmVkLXByaWNlXCIpLmh0bWwoXCIkXCIgKyBwcmljZSk7XHJcblx0XHQvL3NldCB0aGUgZGlzY291bnQgcHJpY2VcclxuXHRcdCQob2JqZWN0KS5wYXJlbnQoKS5wYXJlbnQoKS5maW5kKFwiLmJlZC1wcmljZS1kaXNjb3VudFwiKS5odG1sKFwiLSAkXCIgKyBmaW5hbFByaWNlKTtcclxuXHJcblx0XHRyZXR1cm4gc2l6ZU51bSA7XHJcblx0fVxyXG59KTtcclxuIl0sInNvdXJjZVJvb3QiOiIifQ==