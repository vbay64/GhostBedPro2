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
/******/ 	return __webpack_require__(__webpack_require__.s = 18);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/video-library.js":
/*!*********************************!*\
  !*** ./src/js/video-library.js ***!
  \*********************************/
/*! no static exports found */
/***/ (function(module, exports) {

$('.gb_vl_all').click(function () {
  $('#gb_vl_how_to_video').slideDown();
  $('#gb_vl_review').slideDown();
  $('#gb_vl_unboxing_video').slideDown();
  $('#gb_vl_product_video').slideDown();
  $('#gb_vl_founder_video').slideDown();
  $('#gb_vl_customer_experience_video').slideDown();
});
$('.gb_vl_htv').click(function () {
  $('#gb_vl_how_to_video').slideDown();
  $('#gb_vl_review').slideUp();
  $('#gb_vl_unboxing_video').slideUp();
  $('#gb_vl_product_video').slideUp();
  $('#gb_vl_founder_video').slideUp();
  $('#gb_vl_customer_experience_video').slideUp();
});
$('.gb_vl_rv').click(function () {
  $('#gb_vl_review').slideDown();
  $('#gb_vl_how_to_video').slideUp();
  $('#gb_vl_unboxing_video').slideUp();
  $('#gb_vl_product_video').slideUp();
  $('#gb_vl_founder_video').slideUp();
  $('#gb_vl_customer_experience_video').slideUp();
});
$('.gb_vl_unbox').click(function () {
  $('#gb_vl_unboxing_video').slideDown();
  $('#gb_vl_review').slideUp();
  $('#gb_vl_how_to_video').slideUp();
  $('#gb_vl_product_video').slideUp();
  $('#gb_vl_founder_video').slideUp();
  $('#gb_vl_customer_experience_video').slideUp();
});
$('.gb_vl_product').click(function () {
  $('#gb_vl_product_video').slideDown();
  $('#gb_vl_review').slideUp();
  $('#gb_vl_unboxing_video').slideUp();
  $('#gb_vl_how_to_video').slideUp();
  $('#gb_vl_founder_video').slideUp();
  $('#gb_vl_customer_experience_video').slideUp();
});
$('.gb_vl_founder').click(function () {
  $('#gb_vl_founder_video').slideDown();
  $('#gb_vl_review').slideUp();
  $('#gb_vl_unboxing_video').slideUp();
  $('#gb_vl_how_to_video').slideUp();
  $('#gb_vl_product_video').slideUp();
  $('#gb_vl_customer_experience_video').slideUp();
});
$('.gb_vl_gce').click(function () {
  $('#gb_vl_customer_experience_video').slideDown();
  $('#gb_vl_review').slideUp();
  $('#gb_vl_unboxing_video').slideUp();
  $('#gb_vl_how_to_video').slideUp();
  $('#gb_vl_product_video').slideUp();
  $('#gb_vl_founder_video').slideUp();
});
$(".nav-tabs a").click(function () {
  $(this).tab('show');
});
$('.gb_vl_htv, .gb_vl_rv, .gb_vl_unbox, .gb_vl_product, .gb_vl_founder, .gb_vl_gce ').click(function () {
  $("html, body").animate({
    scrollTop: 400
  }, 600);
  return false;
});
$(document).ready(function () {
  var pathFull = window.location.href.toLowerCase();

  if (pathFull.includes('video-library/#video_')) {
    var slug = pathFull.split('#').pop();
    slug = slug.replace(/\//g, "");
    $.fancybox.open($('#' + slug), {
      touch: false
    });
  }

  if ($(window).width() > 991) {
    $('#dLabel').removeAttr("data-toggle"); // $('#dLabel span').removeClass('fa-bars')

    $("#change-tab").addClass("col-md-9");
  }
});
$(window).resize(function () {
  if ($(window).width() > 991) {
    $('#dLabel').removeAttr("data-toggle"); //$('#dLabel span').removeClass('fa-bars')

    $("#change-tab").addClass("col-md-9");
  } else {
    $('#dLabel').attr("data-toggle", "dropdown");
    $("#change-tab").removeClass("col-md-9"); // $('#dLabel span').addClass('fa-bars')
  }
}); //replacement

$('h3.video').on('click', function () {
  var num = $(this).attr("data") + "1";
  $.fancybox.open($('#video_' + num), {
    touch: false
  });
});

/***/ }),

/***/ 18:
/*!***************************************!*\
  !*** multi ./src/js/video-library.js ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\video-library.js */"./src/js/video-library.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL3ZpZGVvLWxpYnJhcnkuanMiXSwibmFtZXMiOlsiJCIsImNsaWNrIiwic2xpZGVEb3duIiwic2xpZGVVcCIsInRhYiIsImFuaW1hdGUiLCJzY3JvbGxUb3AiLCJkb2N1bWVudCIsInJlYWR5IiwicGF0aEZ1bGwiLCJ3aW5kb3ciLCJsb2NhdGlvbiIsImhyZWYiLCJ0b0xvd2VyQ2FzZSIsImluY2x1ZGVzIiwic2x1ZyIsInNwbGl0IiwicG9wIiwicmVwbGFjZSIsImZhbmN5Ym94Iiwib3BlbiIsInRvdWNoIiwid2lkdGgiLCJyZW1vdmVBdHRyIiwiYWRkQ2xhc3MiLCJyZXNpemUiLCJhdHRyIiwicmVtb3ZlQ2xhc3MiLCJvbiIsIm51bSJdLCJtYXBwaW5ncyI6IjtBQUFBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOzs7QUFHQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0Esa0RBQTBDLGdDQUFnQztBQUMxRTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGdFQUF3RCxrQkFBa0I7QUFDMUU7QUFDQSx5REFBaUQsY0FBYztBQUMvRDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsaURBQXlDLGlDQUFpQztBQUMxRSx3SEFBZ0gsbUJBQW1CLEVBQUU7QUFDckk7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxtQ0FBMkIsMEJBQTBCLEVBQUU7QUFDdkQseUNBQWlDLGVBQWU7QUFDaEQ7QUFDQTtBQUNBOztBQUVBO0FBQ0EsOERBQXNELCtEQUErRDs7QUFFckg7QUFDQTs7O0FBR0E7QUFDQTs7Ozs7Ozs7Ozs7O0FDakZJQSxDQUFDLENBQUMsWUFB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LENBTEQsRSIsImZpbGUiOiJ2aWRlby1saWJyYXJ5LmpzIiwic291cmNlc0NvbnRlbnQiOlsiIFx0Ly8gVGhlIG1vZHVsZSBjYWNoZVxuIFx0dmFyIGluc3RhbGxlZE1vZHVsZXMgPSB7fTtcblxuIFx0Ly8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbiBcdGZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblxuIFx0XHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcbiBcdFx0aWYoaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0pIHtcbiBcdFx0XHRyZXR1cm4gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0uZXhwb3J0cztcbiBcdFx0fVxuIFx0XHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuIFx0XHR2YXIgbW9kdWxlID0gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0gPSB7XG4gXHRcdFx0aTogbW9kdWxlSWQsXG4gXHRcdFx0bDogZmFsc2UsXG4gXHRcdFx0ZXhwb3J0czoge31cbiBcdFx0fTtcblxuIFx0XHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cbiBcdFx0bW9kdWxlc1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cbiBcdFx0Ly8gRmxhZyB0aGUgbW9kdWxlIGFzIGxvYWRlZFxuIFx0XHRtb2R1bGUubCA9IHRydWU7XG5cbiBcdFx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcbiBcdFx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xuIFx0fVxuXG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBtb2R1bGVzO1xuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZSBjYWNoZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5jID0gaW5zdGFsbGVkTW9kdWxlcztcblxuIFx0Ly8gZGVmaW5lIGdldHRlciBmdW5jdGlvbiBmb3IgaGFybW9ueSBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSBmdW5jdGlvbihleHBvcnRzLCBuYW1lLCBnZXR0ZXIpIHtcbiBcdFx0aWYoIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBuYW1lKSkge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBuYW1lLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZ2V0dGVyIH0pO1xuIFx0XHR9XG4gXHR9O1xuXG4gXHQvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSBmdW5jdGlvbihleHBvcnRzKSB7XG4gXHRcdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuIFx0XHR9XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG4gXHR9O1xuXG4gXHQvLyBjcmVhdGUgYSBmYWtlIG5hbWVzcGFjZSBvYmplY3RcbiBcdC8vIG1vZGUgJiAxOiB2YWx1ZSBpcyBhIG1vZHVsZSBpZCwgcmVxdWlyZSBpdFxuIFx0Ly8gbW9kZSAmIDI6IG1lcmdlIGFsbCBwcm9wZXJ0aWVzIG9mIHZhbHVlIGludG8gdGhlIG5zXG4gXHQvLyBtb2RlICYgNDogcmV0dXJuIHZhbHVlIHdoZW4gYWxyZWFkeSBucyBvYmplY3RcbiBcdC8vIG1vZGUgJiA4fDE6IGJlaGF2ZSBsaWtlIHJlcXVpcmVcbiBcdF9fd2VicGFja19yZXF1aXJlX18udCA9IGZ1bmN0aW9uKHZhbHVlLCBtb2RlKSB7XG4gXHRcdGlmKG1vZGUgJiAxKSB2YWx1ZSA9IF9fd2VicGFja19yZXF1aXJlX18odmFsdWUpO1xuIFx0XHRpZihtb2RlICYgOCkgcmV0dXJuIHZhbHVlO1xuIFx0XHRpZigobW9kZSAmIDQpICYmIHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgdmFsdWUgJiYgdmFsdWUuX19lc01vZHVsZSkgcmV0dXJuIHZhbHVlO1xuIFx0XHR2YXIgbnMgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIobnMpO1xuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkobnMsICdkZWZhdWx0JywgeyBlbnVtZXJhYmxlOiB0cnVlLCB2YWx1ZTogdmFsdWUgfSk7XG4gXHRcdGlmKG1vZGUgJiAyICYmIHR5cGVvZiB2YWx1ZSAhPSAnc3RyaW5nJykgZm9yKHZhciBrZXkgaW4gdmFsdWUpIF9fd2VicGFja19yZXF1aXJlX18uZChucywga2V5LCBmdW5jdGlvbihrZXkpIHsgcmV0dXJuIHZhbHVlW2tleV07IH0uYmluZChudWxsLCBrZXkpKTtcbiBcdFx0cmV0dXJuIG5zO1xuIFx0fTtcblxuIFx0Ly8gZ2V0RGVmYXVsdEV4cG9ydCBmdW5jdGlvbiBmb3IgY29tcGF0aWJpbGl0eSB3aXRoIG5vbi1oYXJtb255IG1vZHVsZXNcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubiA9IGZ1bmN0aW9uKG1vZHVsZSkge1xuIFx0XHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cbiBcdFx0XHRmdW5jdGlvbiBnZXREZWZhdWx0KCkgeyByZXR1cm4gbW9kdWxlWydkZWZhdWx0J107IH0gOlxuIFx0XHRcdGZ1bmN0aW9uIGdldE1vZHVsZUV4cG9ydHMoKSB7IHJldHVybiBtb2R1bGU7IH07XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18uZChnZXR0ZXIsICdhJywgZ2V0dGVyKTtcbiBcdFx0cmV0dXJuIGdldHRlcjtcbiBcdH07XG5cbiBcdC8vIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbFxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5vID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0eSkgeyByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iamVjdCwgcHJvcGVydHkpOyB9O1xuXG4gXHQvLyBfX3dlYnBhY2tfcHVibGljX3BhdGhfX1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjtcblxuXG4gXHQvLyBMb2FkIGVudHJ5IG1vZHVsZSBhbmQgcmV0dXJuIGV4cG9ydHNcbiBcdHJldHVybiBfX3dlYnBhY2tfcmVxdWlyZV9fKF9fd2VicGFja19yZXF1aXJlX18ucyA9IDE4KTtcbiIsIlxyXG4gICAgJCgnLmdiX3ZsX2FsbCcpLmNsaWNrKGZ1bmN0aW9uKCkge1xyXG4gICAgICAgICQoJyNnYl92bF9ob3dfdG9fdmlkZW8nKS5zbGlkZURvd24oKTtcclxuICAgICAgICAkKCcjZ2JfdmxfcmV2aWV3Jykuc2xpZGVEb3duKCk7XHJcbiAgICAgICAgJCgnI2diX3ZsX3VuYm94aW5nX3ZpZGVvJykuc2xpZGVEb3duKCk7XHJcbiAgICAgICAgJCgnI2diX3ZsX3Byb2R1Y3RfdmlkZW8nKS5zbGlkZURvd24oKTtcclxuICAgICAgICAkKCcjZ2JfdmxfZm91bmRlcl92aWRlbycpLnNsaWRlRG93bigpO1xyXG4gICAgICAgICQoJyNnYl92bF9jdXN0b21lcl9leHBlcmllbmNlX3ZpZGVvJykuc2xpZGVEb3duKClcclxuXHJcbiAgICB9KTtcclxuICAgICQoJy5nYl92bF9odHYnKS5jbGljayhmdW5jdGlvbigpIHtcclxuICAgICAgICAkKCcjZ2JfdmxfaG93X3RvX3ZpZGVvJykuc2xpZGVEb3duKCk7XHJcbiAgICAgICAgJCgnI2diX3ZsX3JldmlldycpLnNsaWRlVXAoKTtcclxuICAgICAgICAkKCcjZ2JfdmxfdW5ib3hpbmdfdmlkZW8nKS5zbGlkZVVwKCk7XHJcbiAgICAgICAgJCgnI2diX3ZsX3Byb2R1Y3RfdmlkZW8nKS5zbGlkZVVwKCk7XHJcbiAgICAgICAgJCgnI2diX3ZsX2ZvdW5kZXJfdmlkZW8nKS5zbGlkZVVwKCk7XHJcbiAgICAgICAgJCgnI2diX3ZsX2N1c3RvbWVyX2V4cGVyaWVuY2VfdmlkZW8nKS5zbGlkZVVwKCk7XHJcblxyXG4gICAgfSk7XHJcbiAgICAkKCcuZ2JfdmxfcnYnKS5jbGljayhmdW5jdGlvbigpIHtcclxuICAgICAgICAkKCcjZ2JfdmxfcmV2aWV3Jykuc2xpZGVEb3duKCk7XHJcbiAgICAgICAgJCgnI2diX3ZsX2hvd190b192aWRlbycpLnNsaWRlVXAoKTtcclxuICAgICAgICAkKCcjZ2JfdmxfdW5ib3hpbmdfdmlkZW8nKS5zbGlkZVVwKCk7XHJcbiAgICAgICAgJCgnI2diX3ZsX3Byb2R1Y3RfdmlkZW8nKS5zbGlkZVVwKCk7XHJcbiAgICAgICAgJCgnI2diX3ZsX2ZvdW5kZXJfdmlkZW8nKS5zbGlkZVVwKCk7XHJcbiAgICAgICAgJCgnI2diX3ZsX2N1c3RvbWVyX2V4cGVyaWVuY2VfdmlkZW8nKS5zbGlkZVVwKCk7XHJcblxyXG4gICAgfSk7XHJcbiAgICAkKCcuZ2JfdmxfdW5ib3gnKS5jbGljayhmdW5jdGlvbigpIHtcclxuICAgICAgICAkKCcjZ2JfdmxfdW5ib3hpbmdfdmlkZW8nKS5zbGlkZURvd24oKTtcclxuICAgICAgICAkKCcjZ2JfdmxfcmV2aWV3Jykuc2xpZGVVcCgpO1xyXG4gICAgICAgICQoJyNnYl92bF9ob3dfdG9fdmlkZW8nKS5zbGlkZVVwKCk7XHJcbiAgICAgICAgJCgnI2diX3ZsX3Byb2R1Y3RfdmlkZW8nKS5zbGlkZVVwKCk7XHJcbiAgICAgICAgJCgnI2diX3ZsX2ZvdW5kZXJfdmlkZW8nKS5zbGlkZVVwKCk7XHJcbiAgICAgICAgJCgnI2diX3ZsX2N1c3RvbWVyX2V4cGVyaWVuY2VfdmlkZW8nKS5zbGlkZVVwKCk7XHJcblxyXG4gICAgfSk7XHJcbiAgICAkKCcuZ2JfdmxfcHJvZHVjdCcpLmNsaWNrKGZ1bmN0aW9uKCkge1xyXG4gICAgICAgICQoJyNnYl92bF9wcm9kdWN0X3ZpZGVvJykuc2xpZGVEb3duKClcclxuICAgICAgICAkKCcjZ2JfdmxfcmV2aWV3Jykuc2xpZGVVcCgpO1xyXG4gICAgICAgICQoJyNnYl92bF91bmJveGluZ192aWRlbycpLnNsaWRlVXAoKTtcclxuICAgICAgICAkKCcjZ2JfdmxfaG93X3RvX3ZpZGVvJykuc2xpZGVVcCgpO1xyXG4gICAgICAgICQoJyNnYl92bF9mb3VuZGVyX3ZpZGVvJykuc2xpZGVVcCgpO1xyXG4gICAgICAgICQoJyNnYl92bF9jdXN0b21lcl9leHBlcmllbmNlX3ZpZGVvJykuc2xpZGVVcCgpO1xyXG5cclxuICAgIH0pO1xyXG4gICAgJCgnLmdiX3ZsX2ZvdW5kZXInKS5jbGljayhmdW5jdGlvbigpIHtcclxuICAgICAgICAkKCcjZ2JfdmxfZm91bmRlcl92aWRlbycpLnNsaWRlRG93bigpXHJcbiAgICAgICAgJCgnI2diX3ZsX3JldmlldycpLnNsaWRlVXAoKTtcclxuICAgICAgICAkKCcjZ2JfdmxfdW5ib3hpbmdfdmlkZW8nKS5zbGlkZVVwKCk7XHJcbiAgICAgICAgJCgnI2diX3ZsX2hvd190b192aWRlbycpLnNsaWRlVXAoKTtcclxuICAgICAgICAkKCcjZ2JfdmxfcHJvZHVjdF92aWRlbycpLnNsaWRlVXAoKTtcclxuICAgICAgICAkKCcjZ2JfdmxfY3VzdG9tZXJfZXhwZXJpZW5jZV92aWRlbycpLnNsaWRlVXAoKTtcclxuXHJcbiAgICB9KTtcclxuICAgICQoJy5nYl92bF9nY2UnKS5jbGljayhmdW5jdGlvbigpIHtcclxuICAgICAgICAkKCcjZ2JfdmxfY3VzdG9tZXJfZXhwZXJpZW5jZV92aWRlbycpLnNsaWRlRG93bigpXHJcbiAgICAgICAgJCgnI2diX3ZsX3JldmlldycpLnNsaWRlVXAoKTtcclxuICAgICAgICAkKCcjZ2JfdmxfdW5ib3hpbmdfdmlkZW8nKS5zbGlkZVVwKCk7XHJcbiAgICAgICAgJCgnI2diX3ZsX2hvd190b192aWRlbycpLnNsaWRlVXAoKTtcclxuICAgICAgICAkKCcjZ2JfdmxfcHJvZHVjdF92aWRlbycpLnNsaWRlVXAoKTtcclxuICAgICAgICAkKCcjZ2JfdmxfZm91bmRlcl92aWRlbycpLnNsaWRlVXAoKVxyXG5cclxuICAgIH0pO1xyXG4gICAgJChcIi5uYXYtdGFicyBhXCIpLmNsaWNrKGZ1bmN0aW9uKCkge1xyXG4gICAgICAgICQodGhpcykudGFiKCdzaG93Jyk7XHJcbiAgICB9KTtcclxuXHJcbiAgICAkKCcuZ2JfdmxfaHR2LCAuZ2JfdmxfcnYsIC5nYl92bF91bmJveCwgLmdiX3ZsX3Byb2R1Y3QsIC5nYl92bF9mb3VuZGVyLCAuZ2JfdmxfZ2NlICcpLmNsaWNrKGZ1bmN0aW9uKCkge1xyXG4gICAgICAgICQoXCJodG1sLCBib2R5XCIpLmFuaW1hdGUoe1xyXG4gICAgICAgICAgICBzY3JvbGxUb3A6IDQwMFxyXG4gICAgICAgIH0sIDYwMCk7XHJcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgfSk7XHJcblxyXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbigpIHtcclxuICAgIHZhciBwYXRoRnVsbCA9IHdpbmRvdy5sb2NhdGlvbi5ocmVmLnRvTG93ZXJDYXNlKCk7XHJcbiAgICBpZiAocGF0aEZ1bGwuaW5jbHVkZXMoJ3ZpZGVvLWxpYnJhcnkvI3ZpZGVvXycpKSB7XHJcbiAgICAgIHZhciBzbHVnID0gcGF0aEZ1bGwuc3BsaXQoJyMnKS5wb3AoKTtcclxuICAgICAgc2x1ZyA9IHNsdWcucmVwbGFjZSgvXFwvL2csIFwiXCIpO1xyXG4gICAgICAgICAgJC5mYW5jeWJveC5vcGVuKCQoJyMnK3NsdWcpLCB7XHJcbiAgICAgICAgICAgICAgdG91Y2g6IGZhbHNlXHJcbiAgICAgICAgICB9KTtcclxuICAgIH1cclxuICAgIGlmICgkKHdpbmRvdykud2lkdGgoKSA+IDk5MSkge1xyXG4gICAgICAgICQoJyNkTGFiZWwnKS5yZW1vdmVBdHRyKFwiZGF0YS10b2dnbGVcIik7XHJcbiAgICAgICAgLy8gJCgnI2RMYWJlbCBzcGFuJykucmVtb3ZlQ2xhc3MoJ2ZhLWJhcnMnKVxyXG4gICAgICAgICQoXCIjY2hhbmdlLXRhYlwiKS5hZGRDbGFzcyhcImNvbC1tZC05XCIpO1xyXG5cclxuICAgIH1cclxufSk7XHJcbiQod2luZG93KS5yZXNpemUoZnVuY3Rpb24oKSB7XHJcbiAgICBpZiAoJCh3aW5kb3cpLndpZHRoKCkgPiA5OTEpIHtcclxuICAgICAgICAkKCcjZExhYmVsJykucmVtb3ZlQXR0cihcImRhdGEtdG9nZ2xlXCIpO1xyXG4gICAgICAgIC8vJCgnI2RMYWJlbCBzcGFuJykucmVtb3ZlQ2xhc3MoJ2ZhLWJhcnMnKVxyXG4gICAgICAgICQoXCIjY2hhbmdlLXRhYlwiKS5hZGRDbGFzcyhcImNvbC1tZC05XCIpO1xyXG5cclxuICAgIH0gZWxzZSB7XHJcbiAgICAgICAgJCgnI2RMYWJlbCcpLmF0dHIoXCJkYXRhLXRvZ2dsZVwiLCBcImRyb3Bkb3duXCIpO1xyXG4gICAgICAgICQoXCIjY2hhbmdlLXRhYlwiKS5yZW1vdmVDbGFzcyhcImNvbC1tZC05XCIpO1xyXG4gICAgICAgIC8vICQoJyNkTGFiZWwgc3BhbicpLmFkZENsYXNzKCdmYS1iYXJzJylcclxuXHJcblxyXG5cclxuICAgIH1cclxufSk7XHJcblxyXG5cclxuICAvL3JlcGxhY2VtZW50XHJcbiAgICAgICQoJ2gzLnZpZGVvJykub24oJ2NsaWNrJywgZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgICB2YXIgbnVtID0gJCh0aGlzKS5hdHRyKFwiZGF0YVwiKSArIFwiMVwiO1xyXG4gICAgICAgICAgJC5mYW5jeWJveC5vcGVuKCQoJyN2aWRlb18nK251bSksIHtcclxuICAgICAgICAgICAgICB0b3VjaDogZmFsc2VcclxuICAgICAgICAgIH0pO1xyXG4gICAgICB9KTtcclxuIl0sInNvdXJjZVJvb3QiOiIifQ==