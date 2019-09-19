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
/******/ 	return __webpack_require__(__webpack_require__.s = 16);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/rotate_banner.js":
/*!*********************************!*\
  !*** ./src/js/rotate_banner.js ***!
  \*********************************/
/*! no static exports found */
/***/ (function(module, exports) {

$(document).ready(function () {
  $('#laborblue').attr('href', '#');
  $('#laborblue').attr('data-toggle', 'modal');
  $('#laborblue').attr('data-target', '#LaborDayBundlePopover18');
  var myVar = setInterval(function (e) {
    if ($('#msg2').css('display') == 'none') {
      $("#msg1").slideToggle("fast", function () {
        $("#msg2").slideToggle("fast");
      });
    } else if ($('#msg1').css('display') == 'none') {
      $("#msg2").slideToggle("fast", function () {
        $("#msg1").slideToggle("fast");
      });
    }
  }, 6000);
  $('.banner-promo-scroll').on('click', function () {
    var desktop_src;
    var mobile_src;
    var link;
    var title;
    $('#msg2').css('display') == 'none' ? (desktop_src = "/dist/images/FALL-popovers_2a.jpg", mobile_src = "/dist/images/FALL-popovers_2a.jpg", link = "/mattress/the-ghostbed/", title = "Shop and Save up to $200 Off + Up to 2 Free Pillows!") : (desktop_src = "/dist/images/fall-sale-bundles.jpg", mobile_src = "/dist/images/fall-sale-bundles.jpg", link = "/bundles/", title = "Save up to $799 on a GhostBed Bundle!");
    changeSrc(desktop_src, mobile_src, link, title); //pass in 2 strings, one for the mobile, one for the deskop

    function changeSrc(d_src, m_src, link, title) {
      $('#LaborDayBundlePopover18').find('#desktop-pop').attr('src', d_src);
      $('#LaborDayBundlePopover18').find('#mobile-pop').attr('src', m_src);
      $("#LaborDayBundlePopover18 .modal-footer a").attr("href", link);
      $("#LaborDayBundlePopover18 .modal-footer a").attr("title", title);
    }
  });
});

/***/ }),

/***/ 16:
/*!***************************************!*\
  !*** multi ./src/js/rotate_banner.js ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\rotate_banner.js */"./src/js/rotate_banner.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL3JvdGF0ZV9iYW5uZXIuanMiXSwibmFtZXMiOlsiJCIsImRvY3VtZW50IiwicmVhZHkiLCJhdHRyIiwibXlWYXIiLCJzZXRJbnRlcnZhbCIsImUiLCJjc3MiLCJzbGlkZVRvZ2dsZSIsIm9uIiwiZGVza3RvcF9zcmMiLCJtb2JpbGVfc3JjIiwibGluayIsInRpdGxlIiwiY2hhbmdlU3JjIiwiZF9zcmMiLCJtX3NyYyIsImZpbmQiXSwibWFwcGluZ3MiOiI7QUFBQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7O0FBR0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGtEQUEwQyxnQ0FBZ0M7QUFDMUU7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxnRUFBd0Qsa0JBQWtCO0FBQzFFO0FBQ0EseURBQWlELGNBQWM7QUFDL0Q7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGlEQUF5QyxpQ0FBaUM7QUFDMUUsd0hBQWdILG1CQUFtQixFQUFFO0FBQ3JJO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsbUNBQTJCLDBCQUEwQixFQUFFO0FBQ3ZELHlDQUFpQyxlQUFlO0FBQ2hEO0FBQ0E7QUFDQTs7QUFFQTtBQUNBLDhEQUFzRCwrREFBK0Q7O0FBRXJIO0FBQ0E7OztBQUdBO0FBQ0E7Ozs7Ozs7Ozs7OztBQ2xGQUEsQ0FBQyxDQUFDQyxRQUFELENBQUQsQ0FBWUMsS0FBWixDQUFrQixZQUFXO0FBQ3pCRixHQUFDLENBQUMsWUFBRCxDQUFELENBQWdCRyxJQUFoQixDQUFxQixNQUFyQixFQUE2QixHQUE3QjtBQUNBSCxHQUFDLENBQUMsWUFBRCxDQUFELENBQWdCRyxJQUFoQixDQUFxQixhQUFyQixFQUFvQyxPQUFwQztBQUNBSCxHQUFDLENBQUMsWUFBRCxDQUFELENBQWdCRyxJQUFoQixDQUFxQixhQUFyQixFQUFvQywwQkFBcEM7QUFFQSxNQUFJQyxLQUFLLEdBQUdDLFdBQVcsQ0FBQyxVQUFTQyxDQUFULEVBQVk7QUFDaEMsUUFBSU4sQ0FBQyxDQUFDLE9BQUQsQ0FBRCxDQUFXTyxHQUFYLENBQWUsU0FBZixLQUE2QixNQUFqQyxFQUF5QztBQUNyQ1AsT0FBQyxDQUFDLE9BQUQsQ0FBRCxDQUFXUSxXQUFYLENBQXVCLE1BQXZCLEVBQStCLFlBQVc7QUFDdENSLFNBQUMsQ0FBQyxPQUFELENBQUQsQ0FBV1EsV0FBWCxDQUF1QixNQUF2QjtBQUNILE9BRkQ7QUFHSCxLQUpELE1BSU8sSUFBSVIsQ0FBQyxDQUFDLE9BQUQsQ0FBRCxDQUFXTyxHQUFYLENBQWUsU0FBZixLQUE2QixNQUFqQyxFQUF5QztBQUM1Q1AsT0FBQyxDQUFDLE9BQUQsQ0FBRCxDQUFXUSxXQUFYLENBQXVCLE1BQXZCLEVBQStCLFlBQVc7QUFDdENSLFNBQUMsQ0FBQyxPQUFELENBQUQsQ0FBV1EsV0FBWCxDQUF1QixNQUF2QjtBQUNILE9BRkQ7QUFHSDtBQUNKLEdBVnNCLEVBVXBCLElBVm9CLENBQXZCO0FBWUFSLEdBQUMsQ0FBQyxzQkFBRCxDQUFELENBQTBCUyxFQUExQixDQUE2QixPQUE3QixFQUFzQyxZQUFXO0FBQzdDLFFBQUlDLFdBQUo7QUFDQSxRQUFJQyxVQUFKO0FBQ0EsUUFBSUMsSUFBSjtBQUNBLFFBQUlDLEtBQUo7QUFFQWIsS0FBQyxDQUFDLE9BQUQsQ0FBRCxDQUFXTyxHQUFYLENBQWUsU0FBZixLQUE2QixNQUE3QixJQUNLRyxXQUFXLEdBQUcsbUNBQWQsRUFBbURDLFVBQVUsR0FBRyxtQ0FBaEUsRUFBcUdDLElBQUksR0FBRyx5QkFBNUcsRUFBdUlDLEtBQUssR0FBRyxzREFEcEosS0FFS0gsV0FBVyxHQUFHLG9DQUFkLEVBQW9EQyxVQUFVLEdBQUcsb0NBQWpFLEVBQXVHQyxJQUFJLEdBQUcsV0FBOUcsRUFBMkhDLEtBQUssR0FBRyx1Q0FGeEk7QUFLQUMsYUFBUyxDQUFDSixXQUFELEVBQWNDLFVBQWQsRUFBMEJDLElBQTFCLEVBQWdDQyxLQUFoQyxDQUFULENBWDZDLENBWTdDOztBQUNBLGFBQVNDLFNBQVQsQ0FBbUJDLEtBQW5CLEVBQTBCQyxLQUExQixFQUFpQ0osSUFBakMsRUFBdUNDLEtBQXZDLEVBQThDO0FBQzFDYixPQUFDLENBQUMsMEJBQUQsQ0FBRCxDQUE4QmlCLElBQTlCLENBQW1DLGNBQW5DLEVBQW1EZCxJQUFuRCxDQUF3RCxLQUF4RCxFQUErRFksS0FBL0Q7QUFDQWYsT0FBQyxDQUFDLDBCQUFELENBQUQsQ0FBOEJpQixJQUE5QixDQUFtQyxhQUFuQyxFQUFrRGQsSUFBbEQsQ0FBdUQsS0FBdkQsRUFBOERhLEtBQTlEO0FBQ0FoQixPQUFDLENBQUMsMENBQUQsQ0FBRCxDQUE4Q0csSUFBOUMsQ0FBbUQsTUFBbkQsRUFBMkRTLElBQTNEO0FBQ0FaLE9BQUMsQ0FBQywwQ0FBRCxDQUFELENBQThDRyxJQUE5QyxDQUFtRCxPQUFuRCxFQUE0RFUsS0FBNUQ7QUFDSDtBQUNKLEdBbkJEO0FBb0JILENBckNELEUiLCJmaWxlIjoicm90YXRlX2Jhbm5lci5qcyIsInNvdXJjZXNDb250ZW50IjpbIiBcdC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSAxNik7XG4iLCIkKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbigpIHtcclxuICAgICQoJyNsYWJvcmJsdWUnKS5hdHRyKCdocmVmJywgJyMnKTtcclxuICAgICQoJyNsYWJvcmJsdWUnKS5hdHRyKCdkYXRhLXRvZ2dsZScsICdtb2RhbCcpO1xyXG4gICAgJCgnI2xhYm9yYmx1ZScpLmF0dHIoJ2RhdGEtdGFyZ2V0JywgJyNMYWJvckRheUJ1bmRsZVBvcG92ZXIxOCcpO1xyXG5cclxuICAgIHZhciBteVZhciA9IHNldEludGVydmFsKGZ1bmN0aW9uKGUpIHtcclxuICAgICAgICBpZiAoJCgnI21zZzInKS5jc3MoJ2Rpc3BsYXknKSA9PSAnbm9uZScpIHtcclxuICAgICAgICAgICAgJChcIiNtc2cxXCIpLnNsaWRlVG9nZ2xlKFwiZmFzdFwiLCBmdW5jdGlvbigpIHtcclxuICAgICAgICAgICAgICAgICQoXCIjbXNnMlwiKS5zbGlkZVRvZ2dsZShcImZhc3RcIik7XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH0gZWxzZSBpZiAoJCgnI21zZzEnKS5jc3MoJ2Rpc3BsYXknKSA9PSAnbm9uZScpIHtcclxuICAgICAgICAgICAgJChcIiNtc2cyXCIpLnNsaWRlVG9nZ2xlKFwiZmFzdFwiLCBmdW5jdGlvbigpIHtcclxuICAgICAgICAgICAgICAgICQoXCIjbXNnMVwiKS5zbGlkZVRvZ2dsZShcImZhc3RcIik7XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH1cclxuICAgIH0sIDYwMDApO1xyXG5cclxuICAgICQoJy5iYW5uZXItcHJvbW8tc2Nyb2xsJykub24oJ2NsaWNrJywgZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgdmFyIGRlc2t0b3Bfc3JjO1xyXG4gICAgICAgIHZhciBtb2JpbGVfc3JjO1xyXG4gICAgICAgIHZhciBsaW5rO1xyXG4gICAgICAgIHZhciB0aXRsZTtcclxuXHJcbiAgICAgICAgJCgnI21zZzInKS5jc3MoJ2Rpc3BsYXknKSA9PSAnbm9uZScgP1xyXG4gICAgICAgICAgICAoZGVza3RvcF9zcmMgPSBcIi9kaXN0L2ltYWdlcy9GQUxMLXBvcG92ZXJzXzJhLmpwZ1wiLCBtb2JpbGVfc3JjID0gXCIvZGlzdC9pbWFnZXMvRkFMTC1wb3BvdmVyc18yYS5qcGdcIiwgbGluayA9IFwiL21hdHRyZXNzL3RoZS1naG9zdGJlZC9cIiwgdGl0bGUgPSBcIlNob3AgYW5kIFNhdmUgdXAgdG8gJDIwMCBPZmYgKyBVcCB0byAyIEZyZWUgUGlsbG93cyFcIikgOlxyXG4gICAgICAgICAgICAoZGVza3RvcF9zcmMgPSBcIi9kaXN0L2ltYWdlcy9mYWxsLXNhbGUtYnVuZGxlcy5qcGdcIiwgbW9iaWxlX3NyYyA9IFwiL2Rpc3QvaW1hZ2VzL2ZhbGwtc2FsZS1idW5kbGVzLmpwZ1wiLCBsaW5rID0gXCIvYnVuZGxlcy9cIiwgdGl0bGUgPSBcIlNhdmUgdXAgdG8gJDc5OSBvbiBhIEdob3N0QmVkIEJ1bmRsZSFcIik7XHJcblxyXG5cclxuICAgICAgICBjaGFuZ2VTcmMoZGVza3RvcF9zcmMsIG1vYmlsZV9zcmMsIGxpbmssIHRpdGxlKTtcclxuICAgICAgICAvL3Bhc3MgaW4gMiBzdHJpbmdzLCBvbmUgZm9yIHRoZSBtb2JpbGUsIG9uZSBmb3IgdGhlIGRlc2tvcFxyXG4gICAgICAgIGZ1bmN0aW9uIGNoYW5nZVNyYyhkX3NyYywgbV9zcmMsIGxpbmssIHRpdGxlKSB7XHJcbiAgICAgICAgICAgICQoJyNMYWJvckRheUJ1bmRsZVBvcG92ZXIxOCcpLmZpbmQoJyNkZXNrdG9wLXBvcCcpLmF0dHIoJ3NyYycsIGRfc3JjKTtcclxuICAgICAgICAgICAgJCgnI0xhYm9yRGF5QnVuZGxlUG9wb3ZlcjE4JykuZmluZCgnI21vYmlsZS1wb3AnKS5hdHRyKCdzcmMnLCBtX3NyYyk7XHJcbiAgICAgICAgICAgICQoXCIjTGFib3JEYXlCdW5kbGVQb3BvdmVyMTggLm1vZGFsLWZvb3RlciBhXCIpLmF0dHIoXCJocmVmXCIsIGxpbmspO1xyXG4gICAgICAgICAgICAkKFwiI0xhYm9yRGF5QnVuZGxlUG9wb3ZlcjE4IC5tb2RhbC1mb290ZXIgYVwiKS5hdHRyKFwidGl0bGVcIiwgdGl0bGUpO1xyXG4gICAgICAgIH1cclxuICAgIH0pO1xyXG59KTtcclxuIl0sInNvdXJjZVJvb3QiOiIifQ==