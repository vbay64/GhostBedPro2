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
/******/ 	return __webpack_require__(__webpack_require__.s = 4);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/custom-cart-foundation.js":
/*!******************************************!*\
  !*** ./src/js/custom-cart-foundation.js ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports) {

//can be any number, doesnt matter for accessories
var m = new Bed(1);
$('.custom-cart-crv').click(function () {
  $(this).siblings('input:checkbox').prop('checked', false);
}); //main button on click
//after this will

$(document).on('click', '#main_add_to_cart', function (e) {
  e.preventDefault();
  var url = $("#main_add_to_cart").attr("href"); //$('#loader_protector').show();
  //ajax add on click and reload the button

  $.ajax({
    type: 'GET',
    url: url,
    complete: function complete(text) {
      // $('#loader_protector').show();
      //show success message
      $("#success-message").css('visibility', 'visible').hide().show("slide", {
        direction: "left"
      }, 1500); //reloads the div from the page back into the div, then removes the parent, which is the old div

      $("#qnnkdf").prop("checked", true);
      $("#main_add_to_cart").load(window.location.href + " #main_add_to_cart", function () {
        $(this).children(':first').unwrap();
      });
      $(".cartcontents").load(window.location.href + " .cartcontents", function () {
        $(this).children(':first').unwrap();
      });
    }
  });
  return false;
});

function generateLinks(obj) {
  var selval1 = "";
  var selval2 = "";
  var nprice = 250;
  var nsize = "";
  var nurl = "";
  var pprice = 0;
  var accessoryCategory = 6;
  var size = 4;

  if ($('#twnkdf').is(':checked')) {
    size = 1;
    nsize = "twin size";
  } else if ($('#xlkdf').is(':checked')) {
    size = 2;
    nsize = "twin xl size";
  } else if ($('#fllkdf').is(':checked')) {
    size = 3;
    nsize = "full size";
  } else if ($('#qnnkdf').is(':checked')) {
    size = 4;
    nsize = "queen size";
  } else if ($('#kngkdf').is(':checked')) {
    size = 5;
    nsize = "king size";
  } else if ($('#ckgkdf').is(':checked')) {
    size = 6;
    nsize = "cal king size";
  }

  nurl = m.getAccessoryID(accessoryCategory, size);
  nprice = m.getAccessoryPrice(accessoryCategory, size);
  var dprice = document.getElementById('dprice');
  dprice.innerHTML = "$" + nprice;
  var dsize = document.getElementById('dsize');
  dsize.innerHTML = nsize;
  $("#main_add_to_cart").attr("data-product_id", nurl);
  $("#main_add_to_cart").attr("data-quantity", 1);
  $("#main_add_to_cart").attr("href", "/?add-to-cart=" + nurl);
  /* var linksContainer=document.getElementById("linksContainer");
   linksContainer.innerHTML="<a href=\"/cart/?add-to-cart=85983&quantity["+nurl+"]=1"+"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";*/

  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    'name': 'GhostBed Foundation',
    'id': nurl,
    'price': nprice,
    'brand': 'GhostBed'
  });
}

function affirmUpdate(obj) {
  if ($('#twnkdf').is(':checked')) {
    $(".affirm-as-low-as").attr("data-amount", "19500");
    $('.affirm-as-low-as').data('data-amount', '19500');
  }

  if ($('#xlkdf').is(':checked')) {
    $(".affirm-as-low-as").attr("data-amount", "21000");
    $('.affirm-as-low-as').data('amount', '21000');
  }

  if ($('#fllkdf').is(':checked')) {
    $(".affirm-as-low-as").attr("data-amount", "22500");
    $('.affirm-as-low-as').data('amount', '22500');
  }

  if ($('#qnnkdf').is(':checked')) {
    $(".affirm-as-low-as").attr("data-amount", "25000");
    $('.affirm-as-low-as').data('amount', '25000');
  }

  if ($('#kngkdf').is(':checked')) {
    $(".affirm-as-low-as").attr("data-amount", "29500");
    $('.affirm-as-low-as').data('amount', '29500');
  }

  if ($('#ckgkdf').is(':checked')) {
    $(".affirm-as-low-as").attr("data-amount", "29500");
    $('.affirm-as-low-as').data('amount', '29500');
  }

  affirm.ui.refresh();
} //# sourceURL=pen.js

/***/ }),

/***/ 4:
/*!************************************************!*\
  !*** multi ./src/js/custom-cart-foundation.js ***!
  \************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\ghostbedpro2\src\js\custom-cart-foundation.js */"./src/js/custom-cart-foundation.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2N1c3RvbS1jYXJ0LWZvdW5kYXRpb24uanMiXSwibmFtZXMiOlsibSIsIkJlZCIsIiQiLCJjbGljayIsInNpYmxpbmdzIiwicHJvcCIsImRvY3VtZW50Iiwib24iLCJlIiwicHJldmVudERlZmF1bHQiLCJ1cmwiLCJhdHRyIiwiYWpheCIsInR5cGUiLCJjb21wbGV0ZSIsInRleHQiLCJjc3MiLCJoaWRlIiwic2hvdyIsImRpcmVjdGlvbiIsImxvYWQiLCJ3aW5kb3ciLCJsb2NhdGlvbiIsImhyZWYiLCJjaGlsZHJlbiIsInVud3JhcCIsImdlbmVyYXRlTGlua3MiLCJvYmoiLCJzZWx2YWwxIiwic2VsdmFsMiIsIm5wcmljZSIsIm5zaXplIiwibnVybCIsInBwcmljZSIsImFjY2Vzc29yeUNhdGVnb3J5Iiwic2l6ZSIsImlzIiwiZ2V0QWNjZXNzb3J5SUQiLCJnZXRBY2Nlc3NvcnlQcmljZSIsImRwcmljZSIsImdldEVsZW1lbnRCeUlkIiwiaW5uZXJIVE1MIiwiZHNpemUiLCJkYXRhTGF5ZXIiLCJwdXNoIiwiYWZmaXJtVXBkYXRlIiwiZGF0YSIsImFmZmlybSIsInVpIiwicmVmcmVzaCJdLCJtYXBwaW5ncyI6IjtBQUFBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOzs7QUFHQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0Esa0RBQTBDLGdDQUFnQztBQUMxRTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGdFQUF3RCxrQkFBa0I7QUFDMUU7QUFDQSx5REFBaUQsY0FBYztBQUMvRDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsaURBQXlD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QUF2QixDQUE0QixRQUE1QixFQUFzQyxPQUF0QztBQUNKOztBQUNELE1BQUk1QyxDQUFDLENBQUMsU0FBRCxDQUFELENBQWFrQyxFQUFiLENBQWdCLFVBQWhCLENBQUosRUFBaUM7QUFDNUJsQyxLQUFDLENBQUMsbUJBQUQsQ0FBRCxDQUF1QlMsSUFBdkIsQ0FBNEIsYUFBNUIsRUFBMEMsT0FBMUM7QUFDQVQsS0FBQyxDQUFDLG1CQUFELENBQUQsQ0FBdUI0QyxJQUF2QixDQUE0QixRQUE1QixFQUFzQyxPQUF0QztBQUNKOztBQUNELE1BQUk1QyxDQUFDLENBQUMsU0FBRCxDQUFELENBQWFrQyxFQUFiLENBQWdCLFVBQWhCLENBQUosRUFBaUM7QUFDNUJsQyxLQUFDLENBQUMsbUJBQUQsQ0FBRCxDQUF1QlMsSUFBdkIsQ0FBNEIsYUFBNUIsRUFBMEMsT0FBMUM7QUFDQVQsS0FBQyxDQUFDLG1CQUFELENBQUQsQ0FBdUI0QyxJQUF2QixDQUE0QixRQUE1QixFQUFzQyxPQUF0QztBQUNKOztBQUNELE1BQUk1QyxDQUFDLENBQUMsU0FBRCxDQUFELENBQWFrQyxFQUFiLENBQWdCLFVBQWhCLENBQUosRUFBaUM7QUFDM0JsQyxLQUFDLENBQUMsbUJBQUQsQ0FBRCxDQUF1QlMsSUFBdkIsQ0FBNEIsYUFBNUIsRUFBMEMsT0FBMUM7QUFDRFQsS0FBQyxDQUFDLG1CQUFELENBQUQsQ0FBdUI0QyxJQUF2QixDQUE0QixRQUE1QixFQUFzQyxPQUF0QztBQUNKOztBQUNFQyxRQUFNLENBQUNDLEVBQVAsQ0FBVUMsT0FBVjtBQUNGLEMsQ0FDRCxvQiIsImZpbGUiOiJjdXN0b20tY2FydC1mb3VuZGF0aW9uLmpzIiwic291cmNlc0NvbnRlbnQiOlsiIFx0Ly8gVGhlIG1vZHVsZSBjYWNoZVxuIFx0dmFyIGluc3RhbGxlZE1vZHVsZXMgPSB7fTtcblxuIFx0Ly8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbiBcdGZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblxuIFx0XHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcbiBcdFx0aWYoaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0pIHtcbiBcdFx0XHRyZXR1cm4gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0uZXhwb3J0cztcbiBcdFx0fVxuIFx0XHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuIFx0XHR2YXIgbW9kdWxlID0gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0gPSB7XG4gXHRcdFx0aTogbW9kdWxlSWQsXG4gXHRcdFx0bDogZmFsc2UsXG4gXHRcdFx0ZXhwb3J0czoge31cbiBcdFx0fTtcblxuIFx0XHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cbiBcdFx0bW9kdWxlc1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cbiBcdFx0Ly8gRmxhZyB0aGUgbW9kdWxlIGFzIGxvYWRlZFxuIFx0XHRtb2R1bGUubCA9IHRydWU7XG5cbiBcdFx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcbiBcdFx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xuIFx0fVxuXG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBtb2R1bGVzO1xuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZSBjYWNoZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5jID0gaW5zdGFsbGVkTW9kdWxlcztcblxuIFx0Ly8gZGVmaW5lIGdldHRlciBmdW5jdGlvbiBmb3IgaGFybW9ueSBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSBmdW5jdGlvbihleHBvcnRzLCBuYW1lLCBnZXR0ZXIpIHtcbiBcdFx0aWYoIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBuYW1lKSkge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBuYW1lLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZ2V0dGVyIH0pO1xuIFx0XHR9XG4gXHR9O1xuXG4gXHQvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSBmdW5jdGlvbihleHBvcnRzKSB7XG4gXHRcdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuIFx0XHR9XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG4gXHR9O1xuXG4gXHQvLyBjcmVhdGUgYSBmYWtlIG5hbWVzcGFjZSBvYmplY3RcbiBcdC8vIG1vZGUgJiAxOiB2YWx1ZSBpcyBhIG1vZHVsZSBpZCwgcmVxdWlyZSBpdFxuIFx0Ly8gbW9kZSAmIDI6IG1lcmdlIGFsbCBwcm9wZXJ0aWVzIG9mIHZhbHVlIGludG8gdGhlIG5zXG4gXHQvLyBtb2RlICYgNDogcmV0dXJuIHZhbHVlIHdoZW4gYWxyZWFkeSBucyBvYmplY3RcbiBcdC8vIG1vZGUgJiA4fDE6IGJlaGF2ZSBsaWtlIHJlcXVpcmVcbiBcdF9fd2VicGFja19yZXF1aXJlX18udCA9IGZ1bmN0aW9uKHZhbHVlLCBtb2RlKSB7XG4gXHRcdGlmKG1vZGUgJiAxKSB2YWx1ZSA9IF9fd2VicGFja19yZXF1aXJlX18odmFsdWUpO1xuIFx0XHRpZihtb2RlICYgOCkgcmV0dXJuIHZhbHVlO1xuIFx0XHRpZigobW9kZSAmIDQpICYmIHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgdmFsdWUgJiYgdmFsdWUuX19lc01vZHVsZSkgcmV0dXJuIHZhbHVlO1xuIFx0XHR2YXIgbnMgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIobnMpO1xuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkobnMsICdkZWZhdWx0JywgeyBlbnVtZXJhYmxlOiB0cnVlLCB2YWx1ZTogdmFsdWUgfSk7XG4gXHRcdGlmKG1vZGUgJiAyICYmIHR5cGVvZiB2YWx1ZSAhPSAnc3RyaW5nJykgZm9yKHZhciBrZXkgaW4gdmFsdWUpIF9fd2VicGFja19yZXF1aXJlX18uZChucywga2V5LCBmdW5jdGlvbihrZXkpIHsgcmV0dXJuIHZhbHVlW2tleV07IH0uYmluZChudWxsLCBrZXkpKTtcbiBcdFx0cmV0dXJuIG5zO1xuIFx0fTtcblxuIFx0Ly8gZ2V0RGVmYXVsdEV4cG9ydCBmdW5jdGlvbiBmb3IgY29tcGF0aWJpbGl0eSB3aXRoIG5vbi1oYXJtb255IG1vZHVsZXNcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubiA9IGZ1bmN0aW9uKG1vZHVsZSkge1xuIFx0XHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cbiBcdFx0XHRmdW5jdGlvbiBnZXREZWZhdWx0KCkgeyByZXR1cm4gbW9kdWxlWydkZWZhdWx0J107IH0gOlxuIFx0XHRcdGZ1bmN0aW9uIGdldE1vZHVsZUV4cG9ydHMoKSB7IHJldHVybiBtb2R1bGU7IH07XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18uZChnZXR0ZXIsICdhJywgZ2V0dGVyKTtcbiBcdFx0cmV0dXJuIGdldHRlcjtcbiBcdH07XG5cbiBcdC8vIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbFxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5vID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0eSkgeyByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iamVjdCwgcHJvcGVydHkpOyB9O1xuXG4gXHQvLyBfX3dlYnBhY2tfcHVibGljX3BhdGhfX1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjtcblxuXG4gXHQvLyBMb2FkIGVudHJ5IG1vZHVsZSBhbmQgcmV0dXJuIGV4cG9ydHNcbiBcdHJldHVybiBfX3dlYnBhY2tfcmVxdWlyZV9fKF9fd2VicGFja19yZXF1aXJlX18ucyA9IDQpO1xuIiwiLy9jYW4gYmUgYW55IG51bWJlciwgZG9lc250IG1hdHRlciBmb3IgYWNjZXNzb3JpZXNcclxudmFyIG0gPSBuZXcgQmVkKDEpO1xyXG5cclxuJCgnLmN1c3RvbS1jYXJ0LWNydicpLmNsaWNrKGZ1bmN0aW9uKCkge1xyXG4gICAgJCh0aGlzKS5zaWJsaW5ncygnaW5wdXQ6Y2hlY2tib3gnKS5wcm9wKCdjaGVja2VkJywgZmFsc2UpO1xyXG59KTtcclxuXHJcblxyXG4vL21haW4gYnV0dG9uIG9uIGNsaWNrXHJcbi8vYWZ0ZXIgdGhpcyB3aWxsXHJcbiQoZG9jdW1lbnQpLm9uKCdjbGljaycsICcjbWFpbl9hZGRfdG9fY2FydCcsIGZ1bmN0aW9uKGUpe1xyXG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgIHZhciB1cmwgPSAkKFwiI21haW5fYWRkX3RvX2NhcnRcIikuYXR0cihcImhyZWZcIik7XHJcbiAgICAgIC8vJCgnI2xvYWRlcl9wcm90ZWN0b3InKS5zaG93KCk7XHJcblxyXG4gICAgLy9hamF4IGFkZCBvbiBjbGljayBhbmQgcmVsb2FkIHRoZSBidXR0b25cclxuICAgICQuYWpheCh7XHJcbiAgICAgICAgdHlwZTogJ0dFVCcsXHJcbiAgICAgICAgdXJsOiAgdXJsLFxyXG4gICAgICAgIGNvbXBsZXRlOiBmdW5jdGlvbih0ZXh0KSB7XHJcbiAgICAgICAgICAvLyAkKCcjbG9hZGVyX3Byb3RlY3RvcicpLnNob3coKTtcclxuICAgICAgICAgIC8vc2hvdyBzdWNjZXNzIG1lc3NhZ2VcclxuICAgICAgICAgICQoXCIjc3VjY2Vzcy1tZXNzYWdlXCIpLmNzcygndmlzaWJpbGl0eScsJ3Zpc2libGUnKS5oaWRlKCkuc2hvdyhcInNsaWRlXCIsIHsgZGlyZWN0aW9uOiBcImxlZnRcIiB9LCAxNTAwKTtcclxuICAgICAgICAgIC8vcmVsb2FkcyB0aGUgZGl2IGZyb20gdGhlIHBhZ2UgYmFjayBpbnRvIHRoZSBkaXYsIHRoZW4gcmVtb3ZlcyB0aGUgcGFyZW50LCB3aGljaCBpcyB0aGUgb2xkIGRpdlxyXG4gICAgICAgICAgJChcIiNxbm5rZGZcIikucHJvcChcImNoZWNrZWRcIiwgdHJ1ZSk7XHJcblxyXG4gICAgICAgICAgICQoXCIjbWFpbl9hZGRfdG9fY2FydFwiKS5sb2FkKHdpbmRvdy5sb2NhdGlvbi5ocmVmICsgXCIgI21haW5fYWRkX3RvX2NhcnRcIiwgZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgICAgICAgICAkKHRoaXMpLmNoaWxkcmVuKCc6Zmlyc3QnKS51bndyYXAoKTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgICQoXCIuY2FydGNvbnRlbnRzXCIpLmxvYWQod2luZG93LmxvY2F0aW9uLmhyZWYgKyBcIiAuY2FydGNvbnRlbnRzXCIsIGZ1bmN0aW9uKCkge1xyXG4gICAgICAgICAgICAgICAkKHRoaXMpLmNoaWxkcmVuKCc6Zmlyc3QnKS51bndyYXAoKTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgfVxyXG4gICAgfSk7XHJcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG5cclxufSk7XHJcblxyXG5cclxuXHJcbmZ1bmN0aW9uIGdlbmVyYXRlTGlua3Mob2JqKXtcclxuXHJcbiAgICB2YXIgc2VsdmFsMSA9IFwiXCI7XHJcbiAgICB2YXIgc2VsdmFsMiA9IFwiXCI7XHJcbiAgICB2YXIgbnByaWNlID0gMjUwO1xyXG4gICAgdmFyIG5zaXplID0gXCJcIjtcclxuICAgIHZhciBudXJsID0gXCJcIjtcclxuICAgIHZhciBwcHJpY2UgPSAwO1xyXG4gICAgdmFyIGFjY2Vzc29yeUNhdGVnb3J5ID0gNiA7XHJcbiAgICB2YXIgc2l6ZSA9IDQ7XHJcblxyXG4gIGlmICgkKCcjdHdua2RmJykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgIHNpemUgPSAxO1xyXG4gICAgbnNpemUgPSBcInR3aW4gc2l6ZVwiO1xyXG4gIH1cclxuICBlbHNlIGlmICgkKCcjeGxrZGYnKS5pcygnOmNoZWNrZWQnKSkge1xyXG4gICAgc2l6ZSA9IDIgO1xyXG4gICAgbnNpemUgPSBcInR3aW4geGwgc2l6ZVwiO1xyXG4gIH1cclxuICBlbHNlIGlmICgkKCcjZmxsa2RmJykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgIHNpemUgPSAzIDtcclxuICAgIG5zaXplID0gXCJmdWxsIHNpemVcIjtcclxuICB9XHJcbiAgZWxzZSBpZiAoJCgnI3FubmtkZicpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICBzaXplID0gNCA7XHJcbiAgICBuc2l6ZSA9IFwicXVlZW4gc2l6ZVwiO1xyXG4gIH1cclxuICBlbHNlIGlmICgkKCcja25na2RmJykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgIHNpemUgPSA1IDtcclxuICAgIG5zaXplID0gXCJraW5nIHNpemVcIjtcclxuICB9XHJcbiAgZWxzZSBpZiAoJCgnI2NrZ2tkZicpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICBzaXplID0gNiA7XHJcbiAgICBuc2l6ZSA9IFwiY2FsIGtpbmcgc2l6ZVwiO1xyXG4gIH1cclxuXHJcbiAgICBudXJsID0gbS5nZXRBY2Nlc3NvcnlJRChhY2Nlc3NvcnlDYXRlZ29yeSwgc2l6ZSk7XHJcbiAgICBucHJpY2UgPSBtLiBnZXRBY2Nlc3NvcnlQcmljZShhY2Nlc3NvcnlDYXRlZ29yeSwgc2l6ZSk7XHJcblxyXG4gICAgdmFyIGRwcmljZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcHJpY2UnKTtcclxuICAgIGRwcmljZS5pbm5lckhUTUwgPSBcIiRcIitucHJpY2U7XHJcblxyXG4gIHZhciBkc2l6ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkc2l6ZScpO1xyXG4gIGRzaXplLmlubmVySFRNTCA9IG5zaXplO1xyXG5cclxuXHJcbiAgICAkKFwiI21haW5fYWRkX3RvX2NhcnRcIikuYXR0ciggXCJkYXRhLXByb2R1Y3RfaWRcIiwgbnVybCApIDtcclxuICAgICQoXCIjbWFpbl9hZGRfdG9fY2FydFwiKS5hdHRyKCBcImRhdGEtcXVhbnRpdHlcIiwgMSApIDtcclxuICAgICQoXCIjbWFpbl9hZGRfdG9fY2FydFwiKS5hdHRyKFwiaHJlZlwiLCBcIi8/YWRkLXRvLWNhcnQ9XCIrbnVybCk7XHJcblxyXG4gICAvKiB2YXIgbGlua3NDb250YWluZXI9ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJsaW5rc0NvbnRhaW5lclwiKTtcclxuICAgIGxpbmtzQ29udGFpbmVyLmlubmVySFRNTD1cIjxhIGhyZWY9XFxcIi9jYXJ0Lz9hZGQtdG8tY2FydD04NTk4MyZxdWFudGl0eVtcIitudXJsK1wiXT0xXCIrXCJcXFwiIHN0eWxlPVxcXCJ0ZXh0LWRlY29yYXRpb246bm9uZTtcXFwiPjxzcGFuIGNsYXNzPVxcXCJjdXN0b20tY2FydC1zaG9wXFxcIj5BZGQgdG8gQ2FydDwvc3Bhbj48L2E+XCI7Ki9cclxuXHJcbiAgICAgIHdpbmRvdy5kYXRhTGF5ZXIgPSB3aW5kb3cuZGF0YUxheWVyIHx8IFtdXHJcbiAgICAgIGRhdGFMYXllci5wdXNoKHtcclxuICAgICduYW1lJzogJ0dob3N0QmVkIEZvdW5kYXRpb24nLFxyXG4gICAgJ2lkJzogbnVybCxcclxuICAgICdwcmljZSc6IG5wcmljZSxcclxuICAgICdicmFuZCc6ICdHaG9zdEJlZCdcclxuICB9KTtcclxuXHJcbn1cclxuXHJcbmZ1bmN0aW9uIGFmZmlybVVwZGF0ZSAob2JqKSB7XHJcbmlmICgkKCcjdHdua2RmJykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgICAkKFwiLmFmZmlybS1hcy1sb3ctYXNcIikuYXR0cihcImRhdGEtYW1vdW50XCIsXCIxOTUwMFwiKTtcclxuICAgICAkKCcuYWZmaXJtLWFzLWxvdy1hcycpLmRhdGEoJ2RhdGEtYW1vdW50JywgJzE5NTAwJyk7XHJcbn1cclxuaWYgKCQoJyN4bGtkZicpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgJChcIi5hZmZpcm0tYXMtbG93LWFzXCIpLmF0dHIoXCJkYXRhLWFtb3VudFwiLFwiMjEwMDBcIik7XHJcbiAgICAgJCgnLmFmZmlybS1hcy1sb3ctYXMnKS5kYXRhKCdhbW91bnQnLCAnMjEwMDAnKTtcclxufVxyXG5pZiAoJCgnI2ZsbGtkZicpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgJChcIi5hZmZpcm0tYXMtbG93LWFzXCIpLmF0dHIoXCJkYXRhLWFtb3VudFwiLFwiMjI1MDBcIik7XHJcbiAgICAgJCgnLmFmZmlybS1hcy1sb3ctYXMnKS5kYXRhKCdhbW91bnQnLCAnMjI1MDAnKTtcclxufVxyXG5pZiAoJCgnI3FubmtkZicpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgJChcIi5hZmZpcm0tYXMtbG93LWFzXCIpLmF0dHIoXCJkYXRhLWFtb3VudFwiLFwiMjUwMDBcIik7XHJcbiAgICAgJCgnLmFmZmlybS1hcy1sb3ctYXMnKS5kYXRhKCdhbW91bnQnLCAnMjUwMDAnKTtcclxufVxyXG5pZiAoJCgnI2tuZ2tkZicpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgJChcIi5hZmZpcm0tYXMtbG93LWFzXCIpLmF0dHIoXCJkYXRhLWFtb3VudFwiLFwiMjk1MDBcIik7XHJcbiAgICAgJCgnLmFmZmlybS1hcy1sb3ctYXMnKS5kYXRhKCdhbW91bnQnLCAnMjk1MDAnKTtcclxufVxyXG5pZiAoJCgnI2NrZ2tkZicpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICQoXCIuYWZmaXJtLWFzLWxvdy1hc1wiKS5hdHRyKFwiZGF0YS1hbW91bnRcIixcIjI5NTAwXCIpO1xyXG4gICAgICQoJy5hZmZpcm0tYXMtbG93LWFzJykuZGF0YSgnYW1vdW50JywgJzI5NTAwJyk7XHJcbn1cclxuICAgYWZmaXJtLnVpLnJlZnJlc2goKTtcclxufVxyXG4vLyMgc291cmNlVVJMPXBlbi5qc1xyXG4iXSwic291cmNlUm9vdCI6IiJ9