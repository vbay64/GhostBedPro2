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
/******/ 	return __webpack_require__(__webpack_require__.s = 1);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/checkout.js":
/*!****************************!*\
  !*** ./src/js/checkout.js ***!
  \****************************/
/*! no static exports found */
/***/ (function(module, exports) {

$(".header-top, .header-main, #gb-footer").attr("style", "display:none !important;");
$(".header-bottom").attr("style", "display:block !important;visibility:visible !important;");
$(document).ready(function () {
  //$("#before_checkout_shipping_form_email").parent().append("<p class='small-info'>Used to send order & tracking confirmation</p>");
  //$("#shipping_phone").parent().append("<p class='small-info'>Used to send you delivery info</p>");
  $("#gb-footer").attr("style", "display:none !important;");
  $("label[for='billing_city']").text("City");
  $("[name='billing_postcode'], [name='shipping_postcode']").attr("type", "tel");
  $("input.js-sv-wc-payment-gateway-credit-card-form-expiry").attr("type", "tel");
  /* document.getElementById('billing_postcode').setAttribute('maxlength', 5);
                     document.getElementById('shipping_postcode').setAttribute('maxlength', 5);
  
                     stop amazon from loading when it place in here. so i move it out and place in it own function call.
                     */

  if ($('#billing_postcode').is(':visible')) {
    //if the container is visible on the page
    $("#billing_postcode")[0].maxLength = 5; // OR:

    $("#billing_postcode").attr('maxlength', 5);
  }

  $('#billing_phone, #shipping_phone').keyup(function () {
    var val = this.value.replace(/\D/g, '');

    if (val.length > 10) {
      this.value = this.value.slice(0, 12);
    } else {
      this.value = (val.slice(0, 3) + ' ' + val.slice(3, 6) + ' ' + val.slice(6, 10)).trim();
    }
  }); //add numeric keyboard on mobile for zip code fields
  //add numeric keyboard on mobile for zip code fields

  $("#billing_postcode").attr("type", "tel");
  $("#shipping_postcode").attr("type", "tel");
  $("#shipping_phone").attr("type", "tel");
  $("#billing_postcode, #billing_state, #billing_city, #shipping_postcode, #shipping_state, #shipping_city").on("blur change", function () {
    $('body').trigger('update_checkout');
  });
  $('#shipping_postcode').change(function () {
    $('#shipping_postcode').val($('#shipping_postcode').val().substring(0, 5));
  });
  $("#billing_postcode").change(function () {
    $('#billing_postcode').val($('#billing_postcode').val().substring(0, 5));
  });

  if ($('#billing_postcode').any() == true) {
    var zip = $('#billing_postcode').val();

    if (zip.length > 5) {
      $('#billing_postcode').val(zip.substring(0, 5));
      $('#shipping_postcode').val(zip.substring(0, 5));
      $('body').trigger('update_checkout');
    }
  }
});
/*updated_checkout event*/

$(document.body).on('updated_checkout', function () {
  $(".fee").children().first().css("position", "relative").append("<span id='tooltip'><i class='fa fa-question-circle' aria-hidden='true'></i><span id='tooltiptext'>New laws in your state require for mattress recycling fees to be collected and sent directly to the state government to help support their mattress recycling programs. Learn more at: <a target='_blank' href='http://www.mattressrecyclingcouncil.org/'>www.mattressrecyclingcouncil.org</a><br>Recycling fee is non-refundable.</span></span>");
  $("button[name='woocommerce_checkout_place_order']").prepend("<i id='header-icon' class='fa fa-lock' style='color: #fff'></i> ");

  if ($('.cart-discount').length) {
    $("#show-coupon-form").css("display", "none");
  } else {
    $("#show-coupon-form").css("display", "block");
  }
});

/***/ }),

/***/ 1:
/*!**********************************!*\
  !*** multi ./src/js/checkout.js ***!
  \**********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\checkout.js */"./src/js/checkout.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2NoZWNrb3V0LmpzIl0sIm5hbWVzIjpbIiQiLCJhdHRyIiwiZG9jdW1lbnQiLCJyZWFkeSIsInRleHQiLCJpcyIsIm1heExlbmd0aCIsImtleXVwIiwidmFsIiwidmFsdWUiLCJyZXBsYWNlIiwibGVuZ3RoIiwic2xpY2UiLCJ0cmltIiwib24iLCJ0cmlnZ2VyIiwiY2hhbmdlIiwic3Vic3RyaW5nIiwiYW55IiwiemlwIiwiYm9keSIsImNoaWxkcmVuIiwiZmlyc3QiLCJjc3MiLCJhcHBlbmQiLCJwcmVwZW5kIl0sIm1hcHBpbmdzIjoiO0FBQUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7OztBQUdBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxrREFBMEMsZ0NBQWdDO0FBQzFFO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsZ0VBQXdELGtCQUFrQjtBQUMxRTtBQUNBLHlEQUFpRCxjQUFjO0FBQy9EOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxpREFBeUMsaUNBQWlDO0FBQzFFLHdIQUFnSCxtQkFBbUIsRUFBRTtBQUNySTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLG1DQUEyQiwwQkFBMEIsRUFBRTtBQUN2RCx5Q0FBaUMsZUFBZTtBQUNoRDtBQUNBO0FBQ0E7O0FBRUE7QUFDQSw4REFBc0QsK0RBQStEOztBQUVySDtBQUNBOzs7QUFHQTtBQUNBOzs7Ozs7Ozs7Ozs7QUNsRkFBLENBQUMsQ0FBQyx1Q0FBRCxDQUFELENBQTJDQyxJQUEzQyxDQUFnRCxPQUFoRCxFQUF5RCwwQkFBekQ7QUFDQUQsQ0FBQyxDQUFDLGdCQUFELENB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ZW50IjpbIiBcdC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSAxKTtcbiIsIiQoXCIuaGVhZGVyLXRvcCwgLmhlYWRlci1tYWluLCAjZ2ItZm9vdGVyXCIpLmF0dHIoXCJzdHlsZVwiLCBcImRpc3BsYXk6bm9uZSAhaW1wb3J0YW50O1wiKTtcclxuJChcIi5oZWFkZXItYm90dG9tXCIpLmF0dHIoXCJzdHlsZVwiLCBcImRpc3BsYXk6YmxvY2sgIWltcG9ydGFudDt2aXNpYmlsaXR5OnZpc2libGUgIWltcG9ydGFudDtcIik7XHJcbiQoZG9jdW1lbnQpLnJlYWR5KGZ1bmN0aW9uKCl7XHJcblx0Ly8kKFwiI2JlZm9yZV9jaGVja291dF9zaGlwcGluZ19mb3JtX2VtYWlsXCIpLnBhcmVudCgpLmFwcGVuZChcIjxwIGNsYXNzPSdzbWFsbC1pbmZvJz5Vc2VkIHRvIHNlbmQgb3JkZXIgJiB0cmFja2luZyBjb25maXJtYXRpb248L3A+XCIpO1xyXG4vLyQoXCIjc2hpcHBpbmdfcGhvbmVcIikucGFyZW50KCkuYXBwZW5kKFwiPHAgY2xhc3M9J3NtYWxsLWluZm8nPlVzZWQgdG8gc2VuZCB5b3UgZGVsaXZlcnkgaW5mbzwvcD5cIik7XHJcblxyXG4kKFwiI2diLWZvb3RlclwiKS5hdHRyKFwic3R5bGVcIiwgXCJkaXNwbGF5Om5vbmUgIWltcG9ydGFudDtcIik7XHJcbiQoXCJsYWJlbFtmb3I9J2JpbGxpbmdfY2l0eSddXCIpLnRleHQoXCJDaXR5XCIpO1xyXG4kKFwiW25hbWU9J2JpbGxpbmdfcG9zdGNvZGUnXSwgW25hbWU9J3NoaXBwaW5nX3Bvc3Rjb2RlJ11cIikuYXR0cihcInR5cGVcIiwgXCJ0ZWxcIik7XHJcbiQoXCJpbnB1dC5qcy1zdi13Yy1wYXltZW50LWdhdGV3YXktY3JlZGl0LWNhcmQtZm9ybS1leHBpcnlcIikuYXR0cihcInR5cGVcIiwgXCJ0ZWxcIik7XHJcblxyXG4vKiBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmlsbGluZ19wb3N0Y29kZScpLnNldEF0dHJpYnV0ZSgnbWF4bGVuZ3RoJywgNSk7XHJcbiAgICAgICAgICAgICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2hpcHBpbmdfcG9zdGNvZGUnKS5zZXRBdHRyaWJ1dGUoJ21heGxlbmd0aCcsIDUpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgIHN0b3AgYW1hem9uIGZyb20gbG9hZGluZyB3aGVuIGl0IHBsYWNlIGluIGhlcmUuIHNvIGkgbW92ZSBpdCBvdXQgYW5kIHBsYWNlIGluIGl0IG93biBmdW5jdGlvbiBjYWxsLlxyXG4gICAgICAgICAgICAgICAgICAgKi9cclxuXHRcdFx0XHQgaWYoJCgnI2JpbGxpbmdfcG9zdGNvZGUnKS5pcygnOnZpc2libGUnKSl7IC8vaWYgdGhlIGNvbnRhaW5lciBpcyB2aXNpYmxlIG9uIHRoZSBwYWdlXHJcblx0XHRcdFx0XHQgJChcIiNiaWxsaW5nX3Bvc3Rjb2RlXCIpWzBdLm1heExlbmd0aCA9IDU7XHJcblx0XHRcdFx0XHQgLy8gT1I6XHJcblx0XHRcdFx0XHQgJChcIiNiaWxsaW5nX3Bvc3Rjb2RlXCIpLmF0dHIoJ21heGxlbmd0aCcsIDUpO1xyXG5cdFx0XHRcdCAgfVxyXG5cclxuICAgICAgJCgnI2JpbGxpbmdfcGhvbmUsICNzaGlwcGluZ19waG9uZScpLmtleXVwKGZ1bmN0aW9uKCkge1xyXG4gICAgICAgICAgdmFyIHZhbCA9IHRoaXMudmFsdWUucmVwbGFjZSgvXFxEL2csICcnKTtcclxuICAgICAgICAgIGlmKHZhbC5sZW5ndGggPiAxMCkge1xyXG4gICAgICAgICAgICB0aGlzLnZhbHVlID0gdGhpcy52YWx1ZS5zbGljZSgwLDEyKTtcclxuICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRoaXMudmFsdWUgPSAodmFsLnNsaWNlKDAsMykgKyAnICcgKyB2YWwuc2xpY2UoMyw2KSArICcgJyArIHZhbC5zbGljZSg2LDEwKSkudHJpbSgpO1xyXG4gICAgICAgICAgfVxyXG4gICAgICB9KTtcclxuXHJcblx0XHRcdFx0Ly9hZGQgbnVtZXJpYyBrZXlib2FyZCBvbiBtb2JpbGUgZm9yIHppcCBjb2RlIGZpZWxkc1xyXG5cdFx0XHRcdC8vYWRkIG51bWVyaWMga2V5Ym9hcmQgb24gbW9iaWxlIGZvciB6aXAgY29kZSBmaWVsZHNcclxuXHRcdFx0XHQkKFwiI2JpbGxpbmdfcG9zdGNvZGVcIikuYXR0cihcInR5cGVcIixcInRlbFwiKTtcclxuXHRcdFx0XHQkKFwiI3NoaXBwaW5nX3Bvc3Rjb2RlXCIpLmF0dHIoXCJ0eXBlXCIsXCJ0ZWxcIik7XHJcblxyXG5cdFx0XHRcdCQoXCIjc2hpcHBpbmdfcGhvbmVcIikuYXR0cihcInR5cGVcIixcInRlbFwiKTtcclxuXHJcblx0XHRcdFx0JChcIiNiaWxsaW5nX3Bvc3Rjb2RlLCAjYmlsbGluZ19zdGF0ZSwgI2JpbGxpbmdfY2l0eSwgI3NoaXBwaW5nX3Bvc3Rjb2RlLCAjc2hpcHBpbmdfc3RhdGUsICNzaGlwcGluZ19jaXR5XCIpLm9uKCBcImJsdXIgY2hhbmdlXCIsIGZ1bmN0aW9uKCl7XHJcblx0XHRcdFx0XHRcdCQoJ2JvZHknKS50cmlnZ2VyKCd1cGRhdGVfY2hlY2tvdXQnKTtcclxuXHRcdFx0XHR9KTtcclxuXHJcblx0XHRcdFx0JCgnI3NoaXBwaW5nX3Bvc3Rjb2RlJykuY2hhbmdlKGZ1bmN0aW9uKCkge1xyXG5cdFx0XHRcdFx0JCgnI3NoaXBwaW5nX3Bvc3Rjb2RlJykudmFsKCQoJyNzaGlwcGluZ19wb3N0Y29kZScpLnZhbCgpLnN1YnN0cmluZygwLCA1KSk7XHJcblx0XHRcdFx0fSk7XHJcblx0XHRcdFx0JCggXCIjYmlsbGluZ19wb3N0Y29kZVwiICkuY2hhbmdlKGZ1bmN0aW9uKCkge1xyXG5cdFx0XHRcdFx0JCgnI2JpbGxpbmdfcG9zdGNvZGUnKS52YWwoJCgnI2JpbGxpbmdfcG9zdGNvZGUnKS52YWwoKS5zdWJzdHJpbmcoMCwgNSkpO1xyXG5cdFx0XHRcdH0pO1xyXG5cclxuXHRcdFx0XHRpZiAoJCgnI2JpbGxpbmdfcG9zdGNvZGUnKS5hbnkoKSA9PSB0cnVlKSB7XHJcblx0XHRcdFx0XHR2YXIgemlwID0gJCgnI2JpbGxpbmdfcG9zdGNvZGUnKS52YWwoKTtcclxuXHJcblx0XHRcdFx0XHRpZiAoemlwLmxlbmd0aCA+IDUpIHtcclxuXHRcdFx0XHRcdFx0JCgnI2JpbGxpbmdfcG9zdGNvZGUnKS52YWwoemlwLnN1YnN0cmluZygwLCA1KSk7XHJcblx0XHRcdFx0XHRcdCQoJyNzaGlwcGluZ19wb3N0Y29kZScpLnZhbCh6aXAuc3Vic3RyaW5nKDAsIDUpKTtcclxuXHRcdFx0XHRcdFx0JCgnYm9keScpLnRyaWdnZXIoJ3VwZGF0ZV9jaGVja291dCcpO1xyXG5cdFx0XHRcdFx0fVxyXG5cdFx0XHRcdH1cclxuXHJcbn0pO1xyXG4vKnVwZGF0ZWRfY2hlY2tvdXQgZXZlbnQqL1xyXG4kKGRvY3VtZW50LmJvZHkpLm9uKCd1cGRhdGVkX2NoZWNrb3V0JywgZnVuY3Rpb24oKVxyXG57XHJcblx0JChcIi5mZWVcIikuY2hpbGRyZW4oKS5maXJzdCgpLmNzcyhcInBvc2l0aW9uXCIsIFwicmVsYXRpdmVcIikuYXBwZW5kKFwiPHNwYW4gaWQ9J3Rvb2x0aXAnPjxpIGNsYXNzPSdmYSBmYS1xdWVzdGlvbi1jaXJjbGUnIGFyaWEtaGlkZGVuPSd0cnVlJz48L2k+PHNwYW4gaWQ9J3Rvb2x0aXB0ZXh0Jz5OZXcgbGF3cyBpbiB5b3VyIHN0YXRlIHJlcXVpcmUgZm9yIG1hdHRyZXNzIHJlY3ljbGluZyBmZWVzIHRvIGJlIGNvbGxlY3RlZCBhbmQgc2VudCBkaXJlY3RseSB0byB0aGUgc3RhdGUgZ292ZXJubWVudCB0byBoZWxwIHN1cHBvcnQgdGhlaXIgbWF0dHJlc3MgcmVjeWNsaW5nIHByb2dyYW1zLiBMZWFybiBtb3JlIGF0OiA8YSB0YXJnZXQ9J19ibGFuaycgaHJlZj0naHR0cDovL3d3dy5tYXR0cmVzc3JlY3ljbGluZ2NvdW5jaWwub3JnLyc+d3d3Lm1hdHRyZXNzcmVjeWNsaW5nY291bmNpbC5vcmc8L2E+PGJyPlJlY3ljbGluZyBmZWUgaXMgbm9uLXJlZnVuZGFibGUuPC9zcGFuPjwvc3Bhbj5cIik7XHJcblx0JChcImJ1dHRvbltuYW1lPSd3b29jb21tZXJjZV9jaGVja291dF9wbGFjZV9vcmRlciddXCIpLnByZXBlbmQoIFwiPGkgaWQ9J2hlYWRlci1pY29uJyBjbGFzcz0nZmEgZmEtbG9jaycgc3R5bGU9J2NvbG9yOiAjZmZmJz48L2k+IFwiICk7XHJcblx0aWYoICQoJy5jYXJ0LWRpc2NvdW50JykubGVuZ3RoICl7XHJcblx0XHQkKFwiI3Nob3ctY291cG9uLWZvcm1cIikuY3NzKFwiZGlzcGxheVwiLCBcIm5vbmVcIik7XHJcblx0fVxyXG5cdGVsc2UgeyQoXCIjc2hvdy1jb3Vwb24tZm9ybVwiKS5jc3MoXCJkaXNwbGF5XCIsIFwiYmxvY2tcIik7fVxyXG59KTtcclxuIl0sInNvdXJjZVJvb3QiOiIifQ==