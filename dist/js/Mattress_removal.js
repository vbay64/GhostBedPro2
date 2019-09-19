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
/******/ 	return __webpack_require__(__webpack_require__.s = 13);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/mattress_removal.js":
/*!************************************!*\
  !*** ./src/js/mattress_removal.js ***!
  \************************************/
/*! no static exports found */
/***/ (function(module, exports) {

var m;
$(document).ready(function () {
  main($("#main-bed4"));
  luxe($("#luxe-bed4"));
  flex($("#flex-bed4"));
  $("#main-bed4").on("change", function (event) {
    main(this);
  });
  $("#luxe-bed4").on("change", function (event) {
    luxe(this);
  });
  $("#flex-bed4").on("change", function (event) {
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

    $(object).find(".bed-price").html(" $" + price); //set the discount price

    $(object).find(".bed-price-discount").html(" $" + finalPrice);
    $(object).find("#value").html(" ($" + m.getCouponFreeItemAmountValue(sizeNum) + " value!)"); //getCouponFreeItemAmountValue();

    return sizeNum;
  }
});

/***/ }),

/***/ 13:
/*!******************************************!*\
  !*** multi ./src/js/mattress_removal.js ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\mattress_removal.js */"./src/js/mattress_removal.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL21hdHRyZXNzX3JlbW92YWwuanMiXSwibmFtZXMiOlsibSIsIiQiLCJkb2N1bWVudCIsInJlYWR5IiwibWFpbiIsImx1eGUiLCJmbGV4Iiwib24iLCJldmVudCIsIm9iamVjdCIsIkJlZCIsInNldEluZm8iLCJzZXRDb3Vwb24iLCJzZXRQcmljZXMiLCJzaXplTnVtIiwiY291cG9uIiwiZ2V0Q291cG9uQ29kZSIsInBhcmVudCIsImZpbmQiLCJhdHRyIiwiZ2V0UHJvZHVjdElEIiwicHJpY2UiLCJkaXNjb3VudCIsImZpbmFsUHJpY2UiLCJ2YWwiLCJnZXRUd2luUHJpY2UiLCJnZXRDb3Vwb25EaXNjb3VudCIsImdldFR3aW5YTFByaWNlIiwiZ2V0RnVsbFByaWNlIiwiZ2V0UXVlZW5QcmljZSIsImdldEtpbmdQcmljZSIsImdldENhbEtpbmdQcmljZSIsImh0bWwiLCJnZXRDb3Vwb25GcmVlSXRlbUFtb3VudFZhbHVlIl0sIm1hcHBpbmdzIjoiO0FBQUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7OztBQUdBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxrREFBMEMsZ0NBQWdDO0FBQzFFO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsZ0VBQXdELGtCQUFrQjtBQUMxRTtBQUNBLHlEQUFpRCxjQUFjO0FBQy9EOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxpREFBeUMsaUNBQWlDO0FBQzFFLHdIQUFnSCxtQkFBbUIsRUFBRTtBQUNySTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLG1DQUEyQiwwQkFBMEIsRUFBRTtBQUN2RCx5Q0FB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LENBQUNRLE1BQUQsQ0FBRCxDQUFVUyxJQUFWLENBQWUsUUFBZixFQUF5Qk0sR0FBekIsTUFBa0MsUUFBdEMsRUFBZ0Q7QUFBQ0gsV0FBSyxHQUFHckIsQ0FBQyxDQUFDK0IsZUFBRixFQUFSO0FBQTZCVCxjQUFRLEdBQUd0QixDQUFDLENBQUMwQixpQkFBRixDQUFvQixDQUFwQixDQUFYO0FBQW1DWixhQUFPLEdBQUcsQ0FBVjtBQUFhOztBQUVuSVMsY0FBVSxHQUFHRixLQUFLLEdBQUdDLFFBQXJCLENBZDRCLENBZTVCOztBQUNBckIsS0FBQyxDQUFDUSxNQUFELENBQUQsQ0FBVVMsSUFBVixDQUFlLFlBQWYsRUFBNkJjLElBQTdCLENBQWtDLE9BQU9YLEtBQXpDLEVBaEI0QixDQWlCNUI7O0FBQ0FwQixLQUFDLENBQUNRLE1BQUQsQ0FBRCxDQUFVUyxJQUFWLENBQWUscUJBQWYsRUFBc0NjLElBQXRDLENBQTJDLE9BQU9ULFVBQWxEO0FBQ0F0QixLQUFDLENBQUNRLE1BQUQsQ0FBRCxDQUFVUyxJQUFWLENBQWUsUUFBZixFQUF5QmMsSUFBekIsQ0FBOEIsUUFBUWhDLENBQUMsQ0FBQ2lDLDRCQUFGLENBQStCbkIsT0FBL0IsQ0FBUixHQUFrRCxVQUFoRixFQW5CNEIsQ0FvQjVCOztBQUVBLFdBQU9BLE9BQVA7QUFDQTtBQUdELENBeEVELEUiLCJmaWxlIjoibWF0dHJlc3NfcmVtb3ZhbC5qcyIsInNvdXJjZXNDb250ZW50IjpbIiBcdC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSAxMyk7XG4iLCJ2YXIgbSA7XHJcblxyXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbigpe1xyXG5cdG1haW4oJChcIiNtYWluLWJlZDRcIikpO1xyXG5cdGx1eGUoJChcIiNsdXhlLWJlZDRcIikpO1xyXG5cdGZsZXgoJChcIiNmbGV4LWJlZDRcIikpO1xyXG5cclxuXHJcblx0JChcIiNtYWluLWJlZDRcIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHtcclxuXHRcdG1haW4odGhpcyk7XHJcblx0fSk7XHJcblx0JChcIiNsdXhlLWJlZDRcIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHtcclxuXHRcdGx1eGUodGhpcyk7XHJcblx0fSk7XHJcblx0JChcIiNmbGV4LWJlZDRcIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHtcclxuXHRcdGZsZXgodGhpcyk7XHJcblx0fSk7XHJcblxyXG5cdC8vdGhlIGdob3N0YmVkXHJcblx0Ly9pZDogbXByaWNlXHJcblx0ZnVuY3Rpb24gbWFpbihvYmplY3Qpe1xyXG5cdFx0bSA9IG5ldyBCZWQoMSkgO1xyXG5cdFx0c2V0SW5mbyhtLCBvYmplY3QpO1xyXG5cdH1cclxuXHJcblx0Ly90aGUgbHV4ZVxyXG5cdC8vaWQ6IGxwcmljZVxyXG5cdGZ1bmN0aW9uIGx1eGUob2JqZWN0KXtcclxuXHRcdG0gPSBuZXcgQmVkKDIpIDtcclxuXHRcdHNldEluZm8obSwgb2JqZWN0KTtcclxuXHR9XHJcblxyXG5cdC8vdGhlIGZsZXhcclxuXHQvL2lkOiBmcHJpY2VcclxuXHRmdW5jdGlvbiBmbGV4KG9iamVjdCl7XHJcblx0XHRtID0gbmV3IEJlZCgzKTtcclxuXHRcdHNldEluZm8obSwgb2JqZWN0KTtcclxuXHR9XHJcblxyXG5cdGZ1bmN0aW9uIHNldEluZm8obSwgb2JqZWN0KXtcclxuXHRcdHNldENvdXBvbihtLCBvYmplY3QsIHNldFByaWNlcyhtLCBvYmplY3QpKSA7XHJcblx0fVxyXG5cclxuXHRmdW5jdGlvbiBzZXRDb3Vwb24obSwgb2JqZWN0LCBzaXplTnVtKXtcclxuXHRcdHZhciBjb3Vwb24gPSBtLmdldENvdXBvbkNvZGUoc2l6ZU51bSk7XHJcblx0XHQkKG9iamVjdCkucGFyZW50KCkuZmluZChcIi5hZGQtdG8tY2FydC1jXCIpLmZpbmQoXCJhXCIpLmF0dHIoXCJocmVmXCIsXCIvY2hlY2tvdXQvP2ZpbGxfY2FydD1cIiArIG0uZ2V0UHJvZHVjdElEKHNpemVOdW0pICsgXCImYXBwbHlfY291cG9uPVwiK2NvdXBvbik7XHJcblx0fVxyXG5cclxuXHRmdW5jdGlvbiBzZXRQcmljZXMobSwgb2JqZWN0KXtcclxuXHRcdHZhciBwcmljZSA9IFwiXCI7XHJcblx0XHR2YXIgZGlzY291bnQgPSBcIlwiO1xyXG5cdFx0dmFyIGZpbmFsUHJpY2UgPSBcIlwiO1xyXG5cclxuXHRcdHZhciBzaXplTnVtID0gXCJcIiA7IFxyXG5cclxuXHRcdGlmICgkKG9iamVjdCkuZmluZChcInNlbGVjdFwiKS52YWwoKSA9PSAndHdubWF0JyApe3ByaWNlID0gbS5nZXRUd2luUHJpY2UoKTsgZGlzY291bnQgPSBtLmdldENvdXBvbkRpc2NvdW50KDEpOyBzaXplTnVtID0gMTt9XHJcblx0XHRlbHNlIGlmICgkKG9iamVjdCkuZmluZChcInNlbGVjdFwiKS52YWwoKSA9PSAneGxtYXQnICl7cHJpY2UgPSBtLmdldFR3aW5YTFByaWNlKCk7IGRpc2NvdW50ID0gbS5nZXRDb3Vwb25EaXNjb3VudCgyKTsgc2l6ZU51bSA9IDI7fVxyXG5cdFx0ZWxzZSBpZiAoJChvYmplY3QpLmZpbmQoXCJzZWxlY3RcIikudmFsKCkgPT0gJ2ZsbG1hdCcgKXtwcmljZSA9IG0uZ2V0RnVsbFByaWNlKCk7IGRpc2NvdW50ID0gbS5nZXRDb3Vwb25EaXNjb3VudCgzKTsgc2l6ZU51bSA9IDM7fVxyXG5cdFx0ZWxzZSBpZiAoJChvYmplY3QpLmZpbmQoXCJzZWxlY3RcIikudmFsKCkgPT0gJ3Fubm1hdCcgKXtwcmljZSA9IG0uZ2V0UXVlZW5QcmljZSgpOyBkaXNjb3VudCA9IG0uZ2V0Q291cG9uRGlzY291bnQoNCk7IHNpemVOdW0gPSA0O31cclxuXHRcdGVsc2UgaWYgKCQob2JqZWN0KS5maW5kKFwic2VsZWN0XCIpLnZhbCgpID09ICdrbmdtYXQnICl7cHJpY2UgPSBtLmdldEtpbmdQcmljZSgpOyBkaXNjb3VudCA9IG0uZ2V0Q291cG9uRGlzY291bnQoNSk7IHNpemVOdW0gPSA1O31cclxuXHRcdGVsc2UgaWYgKCQob2JqZWN0KS5maW5kKFwic2VsZWN0XCIpLnZhbCgpID09ICdja2dtYXQnICl7cHJpY2UgPSBtLmdldENhbEtpbmdQcmljZSgpOyBkaXNjb3VudCA9IG0uZ2V0Q291cG9uRGlzY291bnQoNik7IHNpemVOdW0gPSA2O31cclxuXHJcblx0XHRmaW5hbFByaWNlID0gcHJpY2UgLSBkaXNjb3VudDtcclxuXHRcdC8vc2V0IHRoZSBwcmljZVxyXG5cdFx0JChvYmplY3QpLmZpbmQoXCIuYmVkLXByaWNlXCIpLmh0bWwoXCIgJFwiICsgcHJpY2UpO1xyXG5cdFx0Ly9zZXQgdGhlIGRpc2NvdW50IHByaWNlXHJcblx0XHQkKG9iamVjdCkuZmluZChcIi5iZWQtcHJpY2UtZGlzY291bnRcIikuaHRtbChcIiAkXCIgKyBmaW5hbFByaWNlKTtcclxuXHRcdCQob2JqZWN0KS5maW5kKFwiI3ZhbHVlXCIpLmh0bWwoXCIgKCRcIiArIG0uZ2V0Q291cG9uRnJlZUl0ZW1BbW91bnRWYWx1ZShzaXplTnVtKSArIFwiIHZhbHVlISlcIik7XHJcblx0XHQvL2dldENvdXBvbkZyZWVJdGVtQW1vdW50VmFsdWUoKTtcclxuXHJcblx0XHRyZXR1cm4gc2l6ZU51bSA7XHJcblx0fVxyXG5cclxuXHJcbn0pO1xyXG4iXSwic291cmNlUm9vdCI6IiJ9