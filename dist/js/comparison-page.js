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

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\comparison-page.js */"./src/js/comparison-page.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2NvbXBhcmlzb24tcGFnZS5qcyJdLCJuYW1lcyI6WyJtIiwiJCIsImRvY3VtZW50IiwicmVhZHkiLCJtYWluIiwibHV4ZSIsImZsZXgiLCJvbiIsImV2ZW50Iiwib2JqZWN0IiwiQmVkIiwic2V0SW5mbyIsInNldENvdXBvbiIsInNldFByaWNlcyIsInNpemVOdW0iLCJjb3Vwb24iLCJnZXRDb3Vwb25Db2RlIiwicGFyZW50IiwiZmluZCIsImF0dHIiLCJnZXRQcm9kdWN0SUQiLCJwcmljZSIsImRpc2NvdW50IiwiZmluYWxQcmljZSIsInZhbCIsImdldFR3aW5QcmljZSIsImdldENvdXBvbkRpc2NvdW50IiwiZ2V0VHdpblhMUHJpY2UiLCJnZXRGdWxsUHJpY2UiLCJnZXRRdWVlblByaWNlIiwiZ2V0S2luZ1ByaWNlIiwiZ2V0Q2FsS2luZ1ByaWNlIiwiaHRtbCIsImdldENvdXBvbkZyZWVJdGVtQW1vdW50VmFsdWUiXSwibWFwcGluZ3MiOiI7QUFBQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7O0FBR0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGtEQUEwQyxnQ0FBZ0M7QUFDMUU7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxnRUFBd0Qsa0JBQWtCO0FBQzFFO0FBQ0EseURBQWlELGNBQWM7QUFDL0Q7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGlEQUF5QyxpQ0FBaUM7QUFDMUUsd0hBQWdILG1CQUFtQixFQUFFO0FBQ3JJO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsbUNBQTJCLDBCQUEwQixFQUFFO0FBQ3ZELHlDQUFpQyxlQUFlO0FBQ2hEO0FBQ0E7QUFDQTs7QUFFQTtBQUNBLDhEQUFzRCwrREFBK0Q7O0FBRXJIO0FBQ0E7OztBQUdBO0FBQ0E7Ozs7Ozs7Ozs7OztBQ2xGQSxJQUFJQSxDQUFKO0FBRUFDLENBQUMsQ0FBQ0MsUUFBRCxDQUFELENBQVlDLEtBQVosQ0FBa0IsWUFBVTtBQUMzQkMsTUFBSSxDQUFDSCxDQUFDLENBQUMsV0FBRCxDQUFGLENBQUo7QUFDQUcsTUFBSSxDQUFDSCxDQUFDLENBQUMsWUFBRCxDQUFGLENBQUo7QUFDQUcsTUFBSSxDQUFDSCxDQUFDLENBQUMsWUFBRCxDQUFGLENBQUo7QUFFQUksTUFBSSxDQUFDSixDQUFDLENBQUMsV0FBRCxDQUFGLENBQUo7QUFDQUksTUFBSSxDQUFDSixDQUFDLENBQUMsWUFBRCxDQUFGLENBQUo7QUFDQUksTUFBSSxDQUFDSixDQUFDLENBQUMsWUFBRCxDQUFGLENBQUo7QUFFQUssTUFBSSxDQUFDTCxDQUFDLENBQUMsV0FBRCxDQUFGLENBQUo7QUFDQUssTUFBSSxDQUFDTCxDQUFDLENBQUMsWUFBRCxDQUFGLENBQUo7QUFDQUssTUFBSSxDQUFDTCxDQUFDLENBQUMsWUFBRCxDQUFGLENBQUo7QUFFQUEsR0FBQyxDQUFDLFdBQUQsQ0FBRCxDQUFlTSxFQUFmLENBQWtCLFFBQWxCLEVBQTRCLFVBQVNDLEtBQVQsRUFBZ0I7QUFDM0NKLFFBQUksQ0FBQyxJQUFELENBQUo7QUFDQSxHQUZEO0FBR0FILEdBQUMsQ0FBQyxXQUFELENBQUQsQ0FBZU0sRUFBZixDQUFrQixRQUFsQixFQUE0QixVQUFTQyxLQUFULEVBQWdCO0FBQzNDSCxRQUFJLENBQUMsSUFBRCxDQUFKO0FBQ0EsR0FGRDtBQUdBSixHQUFDLENBQUMsV0FBRCxDQUFELENBQWVNLEVBQWYsQ0FBa0IsUUFBbEIsRUFBNEIsVUFBU0MsS0FBVCxFQUFnQjtBQUMzQ0YsUUFBSSxDQUFDLElBQUQsQ0FBSjtBQUNBLEdBRkQ7QUFHQUwsR0FBQyxDQUFDLFlBQUQsQ0FBRCxDQUFnQk0sRUFBaEIsQ0FBbUIsUUFBbkIsRUFBNkIsVUFBU0MsS0FBVCxFQUFnQjtBQUM1Q0osUUFBSSxDQUFDLElBQUQsQ0FBSjtBQUNBLEdBRkQ7QUFHQUgsR0FBQyxDQUFDLFlBQUQsQ0FBRCxDQUFnQk0sRUFBaEIsQ0FBbUIsUUFBbkIsRUFBNkIsVUFBU0MsS0FBVCxFQUFnQjtBQUM1Q0gsUUFBSSxDQUFDLElBQUQsQ0FBSjtBQUNBLEdBRkQ7QUFHQUosR0FBQyxDQUFDLFlBQUQsQ0FBRCxDQUFnQk0sRUFBaEIsQ0FBbUIsUUFBbkIsRUFBNkIsVUFBU0MsS0FBVCxFQUFnQjtBQUM1Q0YsUUFBSSxDQUFDLElBQUQsQ0FBSjtBQUNBLEdBRkQ7QUFHQUwsR0FBQyxDQUFDLFlBQUQsQ0FBRCxDQUFnQk0sRUFBaEIsQ0FBbUIsUUFBbkIsRUFBNkIsVUFBU0MsS0FBVCxFQUFnQjtBQUM1Q0osUUFBSSxDQUFDLElBQUQsQ0FBSjtBQUNBLEdBRkQ7QUFHQUgsR0FBQyxDQUFDLFlBQUQsQ0FBRCxDQUFnQk0sRUFBaEIsQ0FBbUIsUUFBbkIsRUFBNkIsVUFBU0MsS0FBVCxFQUFnQjtBQUM1Q0gsUUFBSSxDQUFDLElBQUQsQ0FBSjtBQUNBLEdBRkQ7QUFHQUosR0FBQyxDQUFDLFlBQUQsQ0FBRCxDQUFnQk0sRUFBaEIsQ0FBbUIsUUFBbkIsRUFBNkIsVUFBU0MsS0FBVCxFQUFnQjtBQUM1Q0YsUUFBSSxDQUFDLElBQUQsQ0FBSjtBQUNBLEdBRkQsRUFyQzJCLENBeUMzQjtBQUNBOztBQUNBLFdBQVNGLElBQVQsQ0FBY0ssTUFBZCxFQUFxQjtBQUNwQlQsS0FBQyxHQUFHLElBQUlVLEdBQUosQ0FBUSxDQUFSLENBQUo7QUFDQUMsV0FBTyxDQUFDWCxDQUFELEVBQUlTLE1BQUosQ0FBUDtBQUNBLEdBOUMwQixDQWdEM0I7QUFDQTs7O0FBQ0EsV0FBU0osSUFBVCxDQUFjSSxNQUFkLEVBQXFCO0FBQ3BCVCxLQUFDLEdBQUcsSUFBSVUsR0FBSixDQUFRLENBQVIsQ0FBSjtBQUNBQyxXQUFPLENBQUNYLENBQUQsRUFBSVMsTUFBSixDQUFQO0FBQ0EsR0FyRDBCLENBdUQzQjtBQUNBOzs7QUFDQSxXQUFTSCxJQUFULENBQWNHLE1BQWQsRUFBcUI7QUFDcEJULEtBQUMsR0FBRyxJQUFJVSxHQUFKLENBQVEsQ0FBUixDQUFKO0FBQ0FDLFdBQU8sQ0FBQ1gsQ0FBRCxFQUFJUyxNQUFKLENBQVA7QUFDQTs7QUFFRCxXQUFTRSxPQUFULENBQWlCWCxDQUFqQixFQUFvQlMsTUFBcEIsRUFBMkI7QUFDMUJHLGFBQVMsQ0FBQ1osQ0FBRCxFQUFJUyxNQUFKLEVBQVlJLFNBQVMsQ0FBQ2IsQ0FBRCxFQUFJUyxNQUFKLENBQXJCLENBQVQ7QUFDQTs7QUFFRCxXQUFTRyxTQUFULENBQW1CWixDQUFuQixFQUFzQlMsTUFBdEIsRUFBOEJLLE9BQTlCLEVBQXNDO0FBQ3JDLFFBQUlDLE1BQU0sR0FBR2YsQ0FBQyxDQUFDZ0IsYUFBRixDQUFnQkYsT0FBaEIsQ0FBYjtBQUNBYixLQUFDLENBQUNRLE1BQUQsQ0FBRCxDQUFVUSxNQUFWLEdBQW1CQyxJQUFuQixDQUF3QixnQkFBeEIsRUFBMENBLElBQTFDLENBQStDLEdBQS9DLEVBQW9EQyxJQUFwRCxDQUF5RCxNQUF6RCxFQUFnRSwwQkFBMEJuQixDQUFDLENBQUNvQixZQUFGLENBQWVOLE9BQWYsQ0FBMUIsR0FBb0QsZ0JBQXBELEdBQXFFQyxNQUFySTtBQUNBOztBQUVELFdBQVNGLFNBQVQsQ0FBbUJiLENBQW5CLEVBQXNCUyxNQUF0QixFQUE2QjtBQUM1QixRQUFJWSxLQUFLLEdBQUcsRUFBWjtBQUNBLFFBQUlDLFFBQVEsR0FBRyxFQUFmO0FBQ0EsUUFBSUMsVUFBVSxHQUFHLEVBQWpCO0FBRUEsUUFBSVQsT0FBTyxHQUFHLEVBQWQ7O0FBRUEsUUFBSWIsQ0FBQyxDQUFDUSxNQUFELENBQUQsQ0FBVVMsSUFBVixDQUFlLFFBQWYsRUFBeUJNLEdBQXpCLE1BQWtDLFFBQXRDLEVBQWdEO0FBQUNILFdBQUssR0FBR3JCLENBQUMsQ0FBQ3lCLFlBQUYsRUFBUjtBQUEwQkgsY0FBUSxHQUFHdEIsQ0FBQyxDQUFDMEIsaUJBQUYsQ0FBb0IsQ0FBcEIsQ0FBWDtBQUFtQ1osYUFBTyxHQUFHLENBQVY7QUFBYSxLQUEzSCxNQUNLLElBQUliLENBQUMsQ0FBQ1EsTUFBRCxDQUFELENBQVVTLElBQVYsQ0FBZSxRQUFmLEVBQXlCTSxHQUF6QixNQUFrQyxPQUF0QyxFQUErQztBQUFDSCxXQUFLLEdBQUdyQixDQUFDLENBQUMyQixjQUFGLEVBQVI7QUFBNEJMLGNBQVEsR0FBR3RCLENBQUMsQ0FBQzBCLGlCQUFGLENBQW9CLENBQXBCLENBQVg7QUFBbUNaLGFBQU8sR0FBRyxDQUFWO0FBQWEsS0FBNUgsTUFDQSxJQUFJYixDQUFDLENBQUNRLE1BQUQsQ0FBRCxDQUFVUyxJQUFWLENBQWUsUUFBZixFQUF5Qk0sR0FBekIsTUFBa0MsUUFBdEMsRUFBZ0Q7QUFBQ0gsV0FBSyxHQUFHckIsQ0FBQyxDQUFDNEIsWUFBRixFQUFSO0FBQTBCTixjQUFRLEdBQUd0QixDQUFDLENBQUMwQixpQkFBRixDQUFvQixDQUFwQixDQUFYO0FBQW1DWixhQUFPLEdBQUcsQ0FBVjtBQUFhLEtBQTNILE1BQ0EsSUFBSWIsQ0FBQyxDQUFDUSxNQUFELENBQUQsQ0FBVVMsSUFBVixDQUFlLFFBQWYsRUFBeUJNLEdBQXpCLE1BQWtDLFFBQXRDLEVBQWdEO0FBQUNILFdBQUssR0FBR3JCLENBQUMsQ0FBQzZCLGFBQUYsRUFBUjtBQUEyQlAsY0FBUSxHQUFHdEIsQ0FBQyxDQUFDMEIsaUJBQUYsQ0FBb0IsQ0FBcEIsQ0FBWDtBQUFtQ1osYUFBTyxHQUFHLENBQVY7QUFBYSxLQUE1SCxNQUNBLElBQUliLENBQUMsQ0FBQ1EsTUFBRCxDQUFELENBQVVTLElBQVYsQ0FBZSxRQUFmLEVBQXlCTSxHQUF6QixNQUFrQyxRQUF0QyxFQUFnRDtBQUFDSCxXQUFLLEdBQUdyQixDQUFDLENBQUM4QixZQUFGLEVBQVI7QUFBMEJSLGNBQVEsR0FBR3RCLENBQUMsQ0FBQzBCLGlCQUFGLENBQW9CLENBQXBCLENBQVg7QUFBbUNaLGFBQU8sR0FBRyxDQUFWO0FBQWEsS0FBM0gsTUFDQSxJQUFJYixDQUFDLENBQUNRLE1BQUQsQ0FBRCxDQUFVUyxJQUFWLENBQWUsUUFBZixFQUF5Qk0sR0FBekIsTUFBa0MsUUFBdEMsRUFBZ0Q7QUFBQ0gsV0FBSyxHQUFHckIsQ0FBQyxDQUFDK0IsZUFBRixFQUFSO0FBQTZCVCxjQUFRLEdBQUd0QixDQUFDLENBQUMwQixpQkFBRixDQUFvQixDQUFwQixDQUFYO0FBQW1DWixhQUFPLEdBQUcsQ0FBVjtBQUFhOztBQUVuSVMsY0FBVSxHQUFHRixLQUFLLEdBQUdDLFFBQXJCLENBZDRCLENBZTVCOztBQUNBckIsS0FBQyxDQUFDUSxNQUFELENBQUQsQ0FBVVMsSUFBVixDQUFlLFlBQWYsRUFBNkJjLElBQTdCLENBQWtDLFNBQVNYLEtBQTNDLEVBaEI0QixDQWlCNUI7O0FBQ0FwQixLQUFDLENBQUNRLE1BQUQsQ0FBRCxDQUFVUyxJQUFWLENBQWUscUJBQWYsRUFBc0NjLElBQXRDLENBQTJDLFNBQVNULFVBQXBEO0FBQ0F0QixLQUFDLENBQUNRLE1BQUQsQ0FBRCxDQUFVUyxJQUFWLENBQWUsUUFBZixFQUF5QmMsSUFBekIsQ0FBOEIsUUFBUWhDLENBQUMsQ0FBQ2lDLDRCQUFGLENBQStCbkIsT0FBL0IsQ0FBUixHQUFrRCxVQUFoRixFQW5CNEIsQ0FvQjVCOztBQUVBLFdBQU9BLE9BQVA7QUFDQTtBQUdELENBakdELEUiLCJmaWxlIjoiY29tcGFyaXNvbi1wYWdlLmpzIiwic291cmNlc0NvbnRlbnQiOlsiIFx0Ly8gVGhlIG1vZHVsZSBjYWNoZVxuIFx0dmFyIGluc3RhbGxlZE1vZHVsZXMgPSB7fTtcblxuIFx0Ly8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbiBcdGZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblxuIFx0XHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcbiBcdFx0aWYoaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0pIHtcbiBcdFx0XHRyZXR1cm4gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0uZXhwb3J0cztcbiBcdFx0fVxuIFx0XHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuIFx0XHR2YXIgbW9kdWxlID0gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0gPSB7XG4gXHRcdFx0aTogbW9kdWxlSWQsXG4gXHRcdFx0bDogZmFsc2UsXG4gXHRcdFx0ZXhwb3J0czoge31cbiBcdFx0fTtcblxuIFx0XHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cbiBcdFx0bW9kdWxlc1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cbiBcdFx0Ly8gRmxhZyB0aGUgbW9kdWxlIGFzIGxvYWRlZFxuIFx0XHRtb2R1bGUubCA9IHRydWU7XG5cbiBcdFx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcbiBcdFx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xuIFx0fVxuXG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBtb2R1bGVzO1xuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZSBjYWNoZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5jID0gaW5zdGFsbGVkTW9kdWxlcztcblxuIFx0Ly8gZGVmaW5lIGdldHRlciBmdW5jdGlvbiBmb3IgaGFybW9ueSBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSBmdW5jdGlvbihleHBvcnRzLCBuYW1lLCBnZXR0ZXIpIHtcbiBcdFx0aWYoIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBuYW1lKSkge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBuYW1lLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZ2V0dGVyIH0pO1xuIFx0XHR9XG4gXHR9O1xuXG4gXHQvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSBmdW5jdGlvbihleHBvcnRzKSB7XG4gXHRcdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuIFx0XHR9XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG4gXHR9O1xuXG4gXHQvLyBjcmVhdGUgYSBmYWtlIG5hbWVzcGFjZSBvYmplY3RcbiBcdC8vIG1vZGUgJiAxOiB2YWx1ZSBpcyBhIG1vZHVsZSBpZCwgcmVxdWlyZSBpdFxuIFx0Ly8gbW9kZSAmIDI6IG1lcmdlIGFsbCBwcm9wZXJ0aWVzIG9mIHZhbHVlIGludG8gdGhlIG5zXG4gXHQvLyBtb2RlICYgNDogcmV0dXJuIHZhbHVlIHdoZW4gYWxyZWFkeSBucyBvYmplY3RcbiBcdC8vIG1vZGUgJiA4fDE6IGJlaGF2ZSBsaWtlIHJlcXVpcmVcbiBcdF9fd2VicGFja19yZXF1aXJlX18udCA9IGZ1bmN0aW9uKHZhbHVlLCBtb2RlKSB7XG4gXHRcdGlmKG1vZGUgJiAxKSB2YWx1ZSA9IF9fd2VicGFja19yZXF1aXJlX18odmFsdWUpO1xuIFx0XHRpZihtb2RlICYgOCkgcmV0dXJuIHZhbHVlO1xuIFx0XHRpZigobW9kZSAmIDQpICYmIHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgdmFsdWUgJiYgdmFsdWUuX19lc01vZHVsZSkgcmV0dXJuIHZhbHVlO1xuIFx0XHR2YXIgbnMgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIobnMpO1xuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkobnMsICdkZWZhdWx0JywgeyBlbnVtZXJhYmxlOiB0cnVlLCB2YWx1ZTogdmFsdWUgfSk7XG4gXHRcdGlmKG1vZGUgJiAyICYmIHR5cGVvZiB2YWx1ZSAhPSAnc3RyaW5nJykgZm9yKHZhciBrZXkgaW4gdmFsdWUpIF9fd2VicGFja19yZXF1aXJlX18uZChucywga2V5LCBmdW5jdGlvbihrZXkpIHsgcmV0dXJuIHZhbHVlW2tleV07IH0uYmluZChudWxsLCBrZXkpKTtcbiBcdFx0cmV0dXJuIG5zO1xuIFx0fTtcblxuIFx0Ly8gZ2V0RGVmYXVsdEV4cG9ydCBmdW5jdGlvbiBmb3IgY29tcGF0aWJpbGl0eSB3aXRoIG5vbi1oYXJtb255IG1vZHVsZXNcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubiA9IGZ1bmN0aW9uKG1vZHVsZSkge1xuIFx0XHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cbiBcdFx0XHRmdW5jdGlvbiBnZXREZWZhdWx0KCkgeyByZXR1cm4gbW9kdWxlWydkZWZhdWx0J107IH0gOlxuIFx0XHRcdGZ1bmN0aW9uIGdldE1vZHVsZUV4cG9ydHMoKSB7IHJldHVybiBtb2R1bGU7IH07XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18uZChnZXR0ZXIsICdhJywgZ2V0dGVyKTtcbiBcdFx0cmV0dXJuIGdldHRlcjtcbiBcdH07XG5cbiBcdC8vIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbFxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5vID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0eSkgeyByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iamVjdCwgcHJvcGVydHkpOyB9O1xuXG4gXHQvLyBfX3dlYnBhY2tfcHVibGljX3BhdGhfX1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjtcblxuXG4gXHQvLyBMb2FkIGVudHJ5IG1vZHVsZSBhbmQgcmV0dXJuIGV4cG9ydHNcbiBcdHJldHVybiBfX3dlYnBhY2tfcmVxdWlyZV9fKF9fd2VicGFja19yZXF1aXJlX18ucyA9IDIpO1xuIiwidmFyIG0gO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbigpe1xuXHRtYWluKCQoXCIjbWFpbi1iZWRcIikpO1xuXHRtYWluKCQoXCIjbWFpbi1iZWQyXCIpKTtcblx0bWFpbigkKFwiI21haW4tYmVkM1wiKSk7XG5cblx0bHV4ZSgkKFwiI2x1eGUtYmVkXCIpKTtcblx0bHV4ZSgkKFwiI2x1eGUtYmVkMlwiKSk7XG5cdGx1eGUoJChcIiNsdXhlLWJlZDNcIikpO1xuXG5cdGZsZXgoJChcIiNmbGV4LWJlZFwiKSk7XG5cdGZsZXgoJChcIiNmbGV4LWJlZDJcIikpO1xuXHRmbGV4KCQoXCIjZmxleC1iZWQzXCIpKTtcblxuXHQkKFwiI21haW4tYmVkXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7IFxuXHRcdG1haW4odGhpcyk7XG5cdH0pO1xuXHQkKFwiI2x1eGUtYmVkXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7IFxuXHRcdGx1eGUodGhpcyk7XG5cdH0pO1xuXHQkKFwiI2ZsZXgtYmVkXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7IFxuXHRcdGZsZXgodGhpcyk7XG5cdH0pO1xuXHQkKFwiI21haW4tYmVkMlwiKS5vbihcImNoYW5nZVwiLCBmdW5jdGlvbihldmVudCkgeyBcblx0XHRtYWluKHRoaXMpO1xuXHR9KTtcblx0JChcIiNsdXhlLWJlZDJcIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHsgXG5cdFx0bHV4ZSh0aGlzKTtcblx0fSk7XG5cdCQoXCIjZmxleC1iZWQyXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7IFxuXHRcdGZsZXgodGhpcyk7XG5cdH0pO1x0XG5cdCQoXCIjbWFpbi1iZWQzXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7IFxuXHRcdG1haW4odGhpcyk7XG5cdH0pO1xuXHQkKFwiI2x1eGUtYmVkM1wiKS5vbihcImNoYW5nZVwiLCBmdW5jdGlvbihldmVudCkgeyBcblx0XHRsdXhlKHRoaXMpO1xuXHR9KTtcblx0JChcIiNmbGV4LWJlZDNcIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHsgXG5cdFx0ZmxleCh0aGlzKTtcblx0fSk7XG5cblx0Ly90aGUgZ2hvc3RiZWRcblx0Ly9pZDogbXByaWNlXG5cdGZ1bmN0aW9uIG1haW4ob2JqZWN0KXtcblx0XHRtID0gbmV3IEJlZCgxKSA7XG5cdFx0c2V0SW5mbyhtLCBvYmplY3QpO1xuXHR9XG5cblx0Ly90aGUgbHV4ZVxuXHQvL2lkOiBscHJpY2Vcblx0ZnVuY3Rpb24gbHV4ZShvYmplY3Qpe1xuXHRcdG0gPSBuZXcgQmVkKDIpIDtcblx0XHRzZXRJbmZvKG0sIG9iamVjdCk7XG5cdH1cblxuXHQvL3RoZSBmbGV4XG5cdC8vaWQ6IGZwcmljZVxuXHRmdW5jdGlvbiBmbGV4KG9iamVjdCl7XG5cdFx0bSA9IG5ldyBCZWQoMyk7XHRcdFxuXHRcdHNldEluZm8obSwgb2JqZWN0KTtcblx0fVxuXG5cdGZ1bmN0aW9uIHNldEluZm8obSwgb2JqZWN0KXtcblx0XHRzZXRDb3Vwb24obSwgb2JqZWN0LCBzZXRQcmljZXMobSwgb2JqZWN0KSkgO1xuXHR9XG5cblx0ZnVuY3Rpb24gc2V0Q291cG9uKG0sIG9iamVjdCwgc2l6ZU51bSl7XG5cdFx0dmFyIGNvdXBvbiA9IG0uZ2V0Q291cG9uQ29kZShzaXplTnVtKTtcblx0XHQkKG9iamVjdCkucGFyZW50KCkuZmluZChcIi5hZGQtdG8tY2FydC1jXCIpLmZpbmQoXCJhXCIpLmF0dHIoXCJocmVmXCIsXCIvY2hlY2tvdXQvP2ZpbGxfY2FydD1cIiArIG0uZ2V0UHJvZHVjdElEKHNpemVOdW0pICsgXCImYXBwbHlfY291cG9uPVwiK2NvdXBvbik7XG5cdH1cblxuXHRmdW5jdGlvbiBzZXRQcmljZXMobSwgb2JqZWN0KXtcblx0XHR2YXIgcHJpY2UgPSBcIlwiO1xuXHRcdHZhciBkaXNjb3VudCA9IFwiXCI7XG5cdFx0dmFyIGZpbmFsUHJpY2UgPSBcIlwiO1xuXG5cdFx0dmFyIHNpemVOdW0gPSBcIlwiO1xuXG5cdFx0aWYgKCQob2JqZWN0KS5maW5kKFwic2VsZWN0XCIpLnZhbCgpID09ICd0d25tYXQnICl7cHJpY2UgPSBtLmdldFR3aW5QcmljZSgpOyBkaXNjb3VudCA9IG0uZ2V0Q291cG9uRGlzY291bnQoMSk7IHNpemVOdW0gPSAxO31cblx0XHRlbHNlIGlmICgkKG9iamVjdCkuZmluZChcInNlbGVjdFwiKS52YWwoKSA9PSAneGxtYXQnICl7cHJpY2UgPSBtLmdldFR3aW5YTFByaWNlKCk7IGRpc2NvdW50ID0gbS5nZXRDb3Vwb25EaXNjb3VudCgyKTsgc2l6ZU51bSA9IDI7fVxuXHRcdGVsc2UgaWYgKCQob2JqZWN0KS5maW5kKFwic2VsZWN0XCIpLnZhbCgpID09ICdmbGxtYXQnICl7cHJpY2UgPSBtLmdldEZ1bGxQcmljZSgpOyBkaXNjb3VudCA9IG0uZ2V0Q291cG9uRGlzY291bnQoMyk7IHNpemVOdW0gPSAzO31cblx0XHRlbHNlIGlmICgkKG9iamVjdCkuZmluZChcInNlbGVjdFwiKS52YWwoKSA9PSAncW5ubWF0JyApe3ByaWNlID0gbS5nZXRRdWVlblByaWNlKCk7IGRpc2NvdW50ID0gbS5nZXRDb3Vwb25EaXNjb3VudCg0KTsgc2l6ZU51bSA9IDQ7fVxuXHRcdGVsc2UgaWYgKCQob2JqZWN0KS5maW5kKFwic2VsZWN0XCIpLnZhbCgpID09ICdrbmdtYXQnICl7cHJpY2UgPSBtLmdldEtpbmdQcmljZSgpOyBkaXNjb3VudCA9IG0uZ2V0Q291cG9uRGlzY291bnQoNSk7IHNpemVOdW0gPSA1O31cblx0XHRlbHNlIGlmICgkKG9iamVjdCkuZmluZChcInNlbGVjdFwiKS52YWwoKSA9PSAnY2tnbWF0JyApe3ByaWNlID0gbS5nZXRDYWxLaW5nUHJpY2UoKTsgZGlzY291bnQgPSBtLmdldENvdXBvbkRpc2NvdW50KDYpOyBzaXplTnVtID0gNjt9XG5cblx0XHRmaW5hbFByaWNlID0gcHJpY2UgLSBkaXNjb3VudDtcblx0XHQvL3NldCB0aGUgcHJpY2Vcblx0XHQkKG9iamVjdCkuZmluZChcIi5iZWQtcHJpY2VcIikuaHRtbChcIiDigJMgJFwiICsgcHJpY2UpO1xuXHRcdC8vc2V0IHRoZSBkaXNjb3VudCBwcmljZVxuXHRcdCQob2JqZWN0KS5maW5kKFwiLmJlZC1wcmljZS1kaXNjb3VudFwiKS5odG1sKFwiIOKAkyAkXCIgKyBmaW5hbFByaWNlKTtcblx0XHQkKG9iamVjdCkuZmluZChcIiN2YWx1ZVwiKS5odG1sKFwiICgkXCIgKyBtLmdldENvdXBvbkZyZWVJdGVtQW1vdW50VmFsdWUoc2l6ZU51bSkgKyBcIiB2YWx1ZSEpXCIpO1xuXHRcdC8vZ2V0Q291cG9uRnJlZUl0ZW1BbW91bnRWYWx1ZSgpO1xuXG5cdFx0cmV0dXJuIHNpemVOdW0gO1xuXHR9XG5cblxufSk7XG5cbiJdLCJzb3VyY2VSb290IjoiIn0=