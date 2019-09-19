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
/******/ 	return __webpack_require__(__webpack_require__.s = 15);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/protector.js":
/*!*****************************!*\
  !*** ./src/js/protector.js ***!
  \*****************************/
/*! no static exports found */
/***/ (function(module, exports) {

$('.custom-cart-crv').click(function () {
  $(this).siblings('input:checkbox').prop('checked', false);
});
var m = new Bed(1);
var totalPrice; //desktop url

var nurl = "";
$("form.custom-cart-variations").on("click", function () {
  var nprice = "";
  var nsize = "";
  var nurl = "";
  var sizeCategory = "";
  var accessoryCategory = 4;

  if ($('#twnmat').is(':checked')) {
    var nsize = "twin size";
    sizeCategory = 1;
  } else if ($('#xlmat').is(':checked')) {
    var nsize = "twin xl size";
    sizeCategory = 2;
  } else if ($('#fllmat').is(':checked')) {
    var nsize = "full size";
    sizeCategory = 3;
  }

  if ($('#qnnmat').is(':checked')) {
    var nsize = "queen size";
    sizeCategory = 4;
  } else if ($('#kngmat').is(':checked')) {
    var nsize = "king size";
    sizeCategory = 5;
  } else if ($('#ckgmat').is(':checked')) {
    var nsize = "cal king size";
    sizeCategory = 6;
  }

  nprice = m.getAccessoryPrice(accessoryCategory, sizeCategory);
  nurl = m.getAccessoryID(accessoryCategory, sizeCategory);
  totalPrice = nprice;
  var dprice = document.getElementById('dprice');
  dprice.innerHTML = "$" + nprice;
  var dsize = document.getElementById('dsize');
  dsize.innerHTML = nsize; //update for mattress add to cart

  $("#main_add_to_cart_protector").attr("data-product_id", nurl);
  $("#main_add_to_cart_protector").attr("href", "/?add-to-cart=" + nurl);
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    'name': 'GhostBed Mattress Protector Cover',
    'id': nurl,
    'price': nprice,
    'brand': 'GhostBed'
  });
});

function updateCart() {
  $(".cartcontents").load(window.location.href + " .cartcontents", function () {
    $(this).children(':first').unwrap();
  });
} //protector button on click


$(document).on('click', '#main_add_to_cart_protector', function (e) {
  e.preventDefault();
  var url = $("#main_add_to_cart_protector").attr("href");
  $('#loader_protector').show(); //ajax add on click and reload the button

  $.ajax({
    type: 'GET',
    url: url,
    complete: function complete(text) {
      //show success message
      $('#loader_protector').hide();
      $("#view_cart_protector").fadeIn(1000);
      $("#success-message-protector").css('visibility', 'visible').hide().show("slide", {
        direction: "left"
      }, 900); //reloads the div from the page back into the div, then removes the parent, which is the old div

      $("#main_add_to_cart_protector").load(window.location.href + " #main_add_to_cart_protector", function () {
        $(this).children(':first').attr("data-product_id", nurl);
        $(this).children(':first').unwrap();
      });
      updateCart();
    }
  });
});

/***/ }),

/***/ 15:
/*!***********************************!*\
  !*** multi ./src/js/protector.js ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\protector.js */"./src/js/protector.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL3Byb3RlY3Rvci5qcyJdLCJuYW1lcyI6WyIkIiwiY2xpY2siLCJzaWJsaW5ncyIsInByb3AiLCJtIiwiQmVkIiwidG90YWxQcmljZSIsIm51cmwiLCJvbiIsIm5wcmljZSIsIm5zaXplIiwic2l6ZUNhdGVnb3J5IiwiYWNjZXNzb3J5Q2F0ZWdvcnkiLCJpcyIsImdldEFjY2Vzc29yeVByaWNlIiwiZ2V0QWNjZXNzb3J5SUQiLCJkcHJpY2UiLCJkb2N1bWVudCIsImdldEVsZW1lbnRCeUlkIiwiaW5uZXJIVE1MIiwiZHNpemUiLCJhdHRyIiwid2luZG93IiwiZGF0YUxheWVyIiwicHVzaCIsInVwZGF0ZUNhcnQiLCJsb2FkIiwibG9jYXRpb24iLCJocmVmIiwiY2hpbGRyZW4iLCJ1bndyYXAiLCJlIiwicHJldmVudERlZmF1bHQiLCJ1cmwiLCJzaG93IiwiYWpheCIsInR5cGUiLCJjb21wbGV0ZSIsInRleHQiLCJoaWRlIiwiZmFkZUluIiwiY3NzIiwiZGlyZWN0aW9uIl0sIm1hcHBpbmdzIjoiO0FBQUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7OztBQUdBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxrREFBMEMsZ0NBQWdDO0FBQzFFO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsZ0VBQXdELGtCQUFrQjtBQUMxRTtBQUNBLHlEQUFpRCxjQUFjO0FBQy9EOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxpREFBeUMsaUNBQWlDO0FBQzFFLHdIQUFnSCxtQkFBbUIsRUFBRTtBQUNySTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLG1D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RSxDQUF3RSxPQUF4RSxFQUFpRjtBQUFFUSxpQkFBUyxFQUFFO0FBQWIsT0FBakYsRUFBd0csR0FBeEcsRUFKdUIsQ0FNdkI7O0FBQ0MxQyxPQUFDLENBQUMsNkJBQUQsQ0FBRCxDQUFpQzBCLElBQWpDLENBQXNDSixNQUFNLENBQUNLLFFBQVAsQ0FBZ0JDLElBQWhCLEdBQXVCLDhCQUE3RCxFQUE2RixZQUFXO0FBQ25HNUIsU0FBQyxDQUFDLElBQUQsQ0FBRCxDQUFRNkIsUUFBUixDQUFpQixRQUFqQixFQUEyQlIsSUFBM0IsQ0FBaUMsaUJBQWpDLEVBQW9EZCxJQUFwRDtBQUNBUCxTQUFDLENBQUMsSUFBRCxDQUFELENBQVE2QixRQUFSLENBQWlCLFFBQWpCLEVBQTJCQyxNQUEzQjtBQUNILE9BSEY7QUFJQ0wsZ0JBQVU7QUFDYjtBQWZFLEdBQVA7QUFpQkgsQ0F2QkQsRSIsImZpbGUiOiJwcm90ZWN0b3IuanMiLCJzb3VyY2VzQ29udGVudCI6WyIgXHQvLyBUaGUgbW9kdWxlIGNhY2hlXG4gXHR2YXIgaW5zdGFsbGVkTW9kdWxlcyA9IHt9O1xuXG4gXHQvLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuIFx0ZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXG4gXHRcdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuIFx0XHRpZihpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSkge1xuIFx0XHRcdHJldHVybiBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXS5leHBvcnRzO1xuIFx0XHR9XG4gXHRcdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG4gXHRcdHZhciBtb2R1bGUgPSBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSA9IHtcbiBcdFx0XHRpOiBtb2R1bGVJZCxcbiBcdFx0XHRsOiBmYWxzZSxcbiBcdFx0XHRleHBvcnRzOiB7fVxuIFx0XHR9O1xuXG4gXHRcdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuIFx0XHRtb2R1bGVzW21vZHVsZUlkXS5jYWxsKG1vZHVsZS5leHBvcnRzLCBtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuIFx0XHQvLyBGbGFnIHRoZSBtb2R1bGUgYXMgbG9hZGVkXG4gXHRcdG1vZHVsZS5sID0gdHJ1ZTtcblxuIFx0XHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuIFx0XHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG4gXHR9XG5cblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGVzIG9iamVjdCAoX193ZWJwYWNrX21vZHVsZXNfXylcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubSA9IG1vZHVsZXM7XG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlIGNhY2hlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmMgPSBpbnN0YWxsZWRNb2R1bGVzO1xuXG4gXHQvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9uIGZvciBoYXJtb255IGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uZCA9IGZ1bmN0aW9uKGV4cG9ydHMsIG5hbWUsIGdldHRlcikge1xuIFx0XHRpZighX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIG5hbWUpKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIG5hbWUsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBnZXR0ZXIgfSk7XG4gXHRcdH1cbiBcdH07XG5cbiBcdC8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uciA9IGZ1bmN0aW9uKGV4cG9ydHMpIHtcbiBcdFx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG4gXHRcdH1cbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbiBcdH07XG5cbiBcdC8vIGNyZWF0ZSBhIGZha2UgbmFtZXNwYWNlIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDE6IHZhbHVlIGlzIGEgbW9kdWxlIGlkLCByZXF1aXJlIGl0XG4gXHQvLyBtb2RlICYgMjogbWVyZ2UgYWxsIHByb3BlcnRpZXMgb2YgdmFsdWUgaW50byB0aGUgbnNcbiBcdC8vIG1vZGUgJiA0OiByZXR1cm4gdmFsdWUgd2hlbiBhbHJlYWR5IG5zIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDh8MTogYmVoYXZlIGxpa2UgcmVxdWlyZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy50ID0gZnVuY3Rpb24odmFsdWUsIG1vZGUpIHtcbiBcdFx0aWYobW9kZSAmIDEpIHZhbHVlID0gX193ZWJwYWNrX3JlcXVpcmVfXyh2YWx1ZSk7XG4gXHRcdGlmKG1vZGUgJiA4KSByZXR1cm4gdmFsdWU7XG4gXHRcdGlmKChtb2RlICYgNCkgJiYgdHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyAmJiB2YWx1ZSAmJiB2YWx1ZS5fX2VzTW9kdWxlKSByZXR1cm4gdmFsdWU7XG4gXHRcdHZhciBucyA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18ucihucyk7XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShucywgJ2RlZmF1bHQnLCB7IGVudW1lcmFibGU6IHRydWUsIHZhbHVlOiB2YWx1ZSB9KTtcbiBcdFx0aWYobW9kZSAmIDIgJiYgdHlwZW9mIHZhbHVlICE9ICdzdHJpbmcnKSBmb3IodmFyIGtleSBpbiB2YWx1ZSkgX193ZWJwYWNrX3JlcXVpcmVfXy5kKG5zLCBrZXksIGZ1bmN0aW9uKGtleSkgeyByZXR1cm4gdmFsdWVba2V5XTsgfS5iaW5kKG51bGwsIGtleSkpO1xuIFx0XHRyZXR1cm4gbnM7XG4gXHR9O1xuXG4gXHQvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5uID0gZnVuY3Rpb24obW9kdWxlKSB7XG4gXHRcdHZhciBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuIFx0XHRcdGZ1bmN0aW9uIGdldERlZmF1bHQoKSB7IHJldHVybiBtb2R1bGVbJ2RlZmF1bHQnXTsgfSA6XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0TW9kdWxlRXhwb3J0cygpIHsgcmV0dXJuIG1vZHVsZTsgfTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kKGdldHRlciwgJ2EnLCBnZXR0ZXIpO1xuIFx0XHRyZXR1cm4gZ2V0dGVyO1xuIFx0fTtcblxuIFx0Ly8gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSBmdW5jdGlvbihvYmplY3QsIHByb3BlcnR5KSB7IHJldHVybiBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqZWN0LCBwcm9wZXJ0eSk7IH07XG5cbiBcdC8vIF9fd2VicGFja19wdWJsaWNfcGF0aF9fXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiO1xuXG5cbiBcdC8vIExvYWQgZW50cnkgbW9kdWxlIGFuZCByZXR1cm4gZXhwb3J0c1xuIFx0cmV0dXJuIF9fd2VicGFja19yZXF1aXJlX18oX193ZWJwYWNrX3JlcXVpcmVfXy5zID0gMTUpO1xuIiwiJCgnLmN1c3RvbS1jYXJ0LWNydicpLmNsaWNrKGZ1bmN0aW9uKCkge1xyXG4gICAgJCh0aGlzKS5zaWJsaW5ncygnaW5wdXQ6Y2hlY2tib3gnKS5wcm9wKCdjaGVja2VkJywgZmFsc2UpO1xyXG59KTtcclxudmFyIG0gPSBuZXcgQmVkKDEpO1xyXG52YXIgdG90YWxQcmljZSA7XHJcbi8vZGVza3RvcCB1cmxcclxudmFyIG51cmwgPSBcIlwiO1xyXG5cclxuJChcImZvcm0uY3VzdG9tLWNhcnQtdmFyaWF0aW9uc1wiKS5vbihcImNsaWNrXCIsIGZ1bmN0aW9uKCl7XHJcbiAgICB2YXIgbnByaWNlID0gXCJcIjtcclxuICAgIHZhciBuc2l6ZSA9IFwiXCI7XHJcbiAgICB2YXIgbnVybCA9IFwiXCI7XHJcbiAgICB2YXIgc2l6ZUNhdGVnb3J5ID0gXCJcIjtcclxuXHJcbiAgICB2YXIgYWNjZXNzb3J5Q2F0ZWdvcnkgPSA0IDtcclxuXHJcbiAgICBpZiAoJCgnI3R3bm1hdCcpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICAgdmFyIG5zaXplID0gXCJ0d2luIHNpemVcIjtcclxuICAgICAgICBzaXplQ2F0ZWdvcnkgPSAxIDtcclxuICAgIH1cclxuICAgIGVsc2UgaWYgKCQoJyN4bG1hdCcpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICAgdmFyIG5zaXplID0gXCJ0d2luIHhsIHNpemVcIjtcclxuICAgICAgICBzaXplQ2F0ZWdvcnkgPSAyIDtcclxuICAgIH1cclxuICAgIGVsc2UgaWYgKCQoJyNmbGxtYXQnKS5pcygnOmNoZWNrZWQnKSkge1xyXG4gICAgICAgIHZhciBuc2l6ZSA9IFwiZnVsbCBzaXplXCI7XHJcbiAgICAgICAgc2l6ZUNhdGVnb3J5ID0gMyA7XHJcbiAgICB9XHJcbiAgICBpZiAoJCgnI3Fubm1hdCcpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICAgdmFyIG5zaXplID0gXCJxdWVlbiBzaXplXCI7XHJcbiAgICAgICAgc2l6ZUNhdGVnb3J5ID0gNCA7XHJcbiAgICB9XHJcbiAgICBlbHNlIGlmICgkKCcja25nbWF0JykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgICAgICB2YXIgbnNpemUgPSBcImtpbmcgc2l6ZVwiO1xyXG4gICAgICAgIHNpemVDYXRlZ29yeSA9IDUgO1xyXG4gICAgfVxyXG4gICAgZWxzZSBpZiAoJCgnI2NrZ21hdCcpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICAgdmFyIG5zaXplID0gXCJjYWwga2luZyBzaXplXCI7XHJcbiAgICAgICAgc2l6ZUNhdGVnb3J5ID0gNiA7XHJcbiAgICB9XHJcblxyXG4gICAgbnByaWNlID0gbS5nZXRBY2Nlc3NvcnlQcmljZShhY2Nlc3NvcnlDYXRlZ29yeSwgc2l6ZUNhdGVnb3J5ICk7XHJcbiAgICBudXJsID0gbS5nZXRBY2Nlc3NvcnlJRChhY2Nlc3NvcnlDYXRlZ29yeSwgc2l6ZUNhdGVnb3J5ICk7XHJcblxyXG4gICAgdG90YWxQcmljZSA9IG5wcmljZTtcclxuXHJcbiAgICB2YXIgZHByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RwcmljZScpO1xyXG4gICAgZHByaWNlLmlubmVySFRNTCA9IFwiJFwiK25wcmljZTtcclxuXHJcbiAgICB2YXIgZHNpemUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHNpemUnKTtcclxuICAgIGRzaXplLmlubmVySFRNTCA9IG5zaXplO1xyXG5cclxuICAgICAvL3VwZGF0ZSBmb3IgbWF0dHJlc3MgYWRkIHRvIGNhcnRcclxuICAgICQoXCIjbWFpbl9hZGRfdG9fY2FydF9wcm90ZWN0b3JcIikuYXR0ciggXCJkYXRhLXByb2R1Y3RfaWRcIiwgbnVybCApIDtcclxuICAgICQoXCIjbWFpbl9hZGRfdG9fY2FydF9wcm90ZWN0b3JcIikuYXR0cihcImhyZWZcIiwgXCIvP2FkZC10by1jYXJ0PVwiK251cmwpO1xyXG5cclxuICAgICAgd2luZG93LmRhdGFMYXllciA9IHdpbmRvdy5kYXRhTGF5ZXIgfHwgW11cclxuICBkYXRhTGF5ZXIucHVzaCh7XHJcbiAgICAnbmFtZSc6ICdHaG9zdEJlZCBNYXR0cmVzcyBQcm90ZWN0b3IgQ292ZXInLFxyXG4gICAgJ2lkJzogbnVybCxcclxuICAgICdwcmljZSc6IG5wcmljZSxcclxuICAgICdicmFuZCc6ICdHaG9zdEJlZCdcclxuICB9KTtcclxuXHJcbn0pO1xyXG5cclxuZnVuY3Rpb24gdXBkYXRlQ2FydCAoKXtcclxuICAgICQoXCIuY2FydGNvbnRlbnRzXCIpLmxvYWQod2luZG93LmxvY2F0aW9uLmhyZWYgKyBcIiAuY2FydGNvbnRlbnRzXCIsIGZ1bmN0aW9uKCkge1xyXG4gICAgICAgJCh0aGlzKS5jaGlsZHJlbignOmZpcnN0JykudW53cmFwKCk7XHJcbiAgICB9KTtcclxufVxyXG5cclxuLy9wcm90ZWN0b3IgYnV0dG9uIG9uIGNsaWNrXHJcbiQoZG9jdW1lbnQpLm9uKCdjbGljaycsICcjbWFpbl9hZGRfdG9fY2FydF9wcm90ZWN0b3InLCBmdW5jdGlvbihlKXtcclxuICAgIGUucHJldmVudERlZmF1bHQoKTtcclxuICAgIHZhciB1cmwgPSAkKFwiI21haW5fYWRkX3RvX2NhcnRfcHJvdGVjdG9yXCIpLmF0dHIoXCJocmVmXCIpO1xyXG4gICAgJCgnI2xvYWRlcl9wcm90ZWN0b3InKS5zaG93KCk7XHJcblxyXG4gICAgLy9hamF4IGFkZCBvbiBjbGljayBhbmQgcmVsb2FkIHRoZSBidXR0b25cclxuICAgICQuYWpheCh7XHJcbiAgICAgICAgdHlwZTogJ0dFVCcsXHJcbiAgICAgICAgdXJsOiAgdXJsLFxyXG4gICAgICAgIGNvbXBsZXRlOiBmdW5jdGlvbih0ZXh0KSB7XHJcbiAgICAgICAgICAvL3Nob3cgc3VjY2VzcyBtZXNzYWdlXHJcbiAgICAgICAgICAkKCcjbG9hZGVyX3Byb3RlY3RvcicpLmhpZGUoKTtcclxuICAgICAgICAgICQoXCIjdmlld19jYXJ0X3Byb3RlY3RvclwiKS5mYWRlSW4oMTAwMCk7XHJcbiAgICAgICAgICAkKFwiI3N1Y2Nlc3MtbWVzc2FnZS1wcm90ZWN0b3JcIikuY3NzKCd2aXNpYmlsaXR5JywndmlzaWJsZScpLmhpZGUoKS5zaG93KFwic2xpZGVcIiwgeyBkaXJlY3Rpb246IFwibGVmdFwiIH0sIDkwMCk7XHJcblxyXG4gICAgICAgICAgLy9yZWxvYWRzIHRoZSBkaXYgZnJvbSB0aGUgcGFnZSBiYWNrIGludG8gdGhlIGRpdiwgdGhlbiByZW1vdmVzIHRoZSBwYXJlbnQsIHdoaWNoIGlzIHRoZSBvbGQgZGl2XHJcbiAgICAgICAgICAgJChcIiNtYWluX2FkZF90b19jYXJ0X3Byb3RlY3RvclwiKS5sb2FkKHdpbmRvdy5sb2NhdGlvbi5ocmVmICsgXCIgI21haW5fYWRkX3RvX2NhcnRfcHJvdGVjdG9yXCIsIGZ1bmN0aW9uKCkge1xyXG4gICAgICAgICAgICAgICAgJCh0aGlzKS5jaGlsZHJlbignOmZpcnN0JykuYXR0ciggXCJkYXRhLXByb2R1Y3RfaWRcIiwgbnVybCApIDtcclxuICAgICAgICAgICAgICAgICQodGhpcykuY2hpbGRyZW4oJzpmaXJzdCcpLnVud3JhcCgpO1xyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgdXBkYXRlQ2FydCgpO1xyXG4gICAgICAgIH1cclxuICAgIH0pO1xyXG59KTtcclxuIl0sInNvdXJjZVJvb3QiOiIifQ==