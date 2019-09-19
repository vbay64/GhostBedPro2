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
$("#selectf").on("change click", function () {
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
  /* var linksContainer=document.getElementById("linksContainer");
   linksContainer.innerHTML="<a href=\"/cart/?add-to-cart=85983&quantity["+nurl+"]=1"+"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";*/

  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    'name': 'GhostBed Foundation',
    'id': nurl,
    'price': nprice,
    'brand': 'GhostBed'
  });
});

/***/ }),

/***/ 4:
/*!************************************************!*\
  !*** multi ./src/js/custom-cart-foundation.js ***!
  \************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\custom-cart-foundation.js */"./src/js/custom-cart-foundation.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2N1c3RvbS1jYXJ0LWZvdW5kYXRpb24uanMiXSwibmFtZXMiOlsibSIsIkJlZCIsIiQiLCJjbGljayIsInNpYmxpbmdzIiwicHJvcCIsImRvY3VtZW50Iiwib24iLCJlIiwicHJldmVudERlZmF1bHQiLCJ1cmwiLCJhdHRyIiwiYWpheCIsInR5cGUiLCJjb21wbGV0ZSIsInRleHQiLCJjc3MiLCJoaWRlIiwic2hvdyIsImRpcmVjdGlvbiIsImxvYWQiLCJ3aW5kb3ciLCJsb2NhdGlvbiIsImhyZWYiLCJjaGlsZHJlbiIsInVud3JhcCIsInNlbHZhbDEiLCJzZWx2YWwyIiwibnByaWNlIiwibnNpemUiLCJudXJsIiwicHByaWNlIiwiYWNjZXNzb3J5Q2F0ZWdvcnkiLCJzaXplIiwiaXMiLCJnZXRBY2Nlc3NvcnlJRCIsImdldEFjY2Vzc29yeVByaWNlIiwiZHByaWNlIiwiZ2V0RWxlbWVudEJ5SWQiLCJpbm5lckhUTUwiLCJkc2l6ZSIsImRhdGEiLCJhZmZpcm0iLCJ1aSIsInJlZnJlc2giLCJkYXRhTGF5ZXIiLCJwdXNoIl0sIm1hcHBpbmdzIjoiO0FBQUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7OztBQUdBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxrREFBMEMsZ0NBQWdDO0FBQzFFO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsZ0VBQXdELGtCQUFrQjtBQUMxRTtBQUNBLHlEQUFpRCxjQUFjO0FBQy9EOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxpREFBeUMsaUNBQWlDO0FBQzFFLHdIQUFnSCxtQkFBbUIsRUFBRTtBQUNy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QixFQUFzQyxPQUF0QztBQUNKOztBQUNELE1BQUl2QyxDQUFDLENBQUMsU0FBRCxDQUFELENBQWFnQyxFQUFiLENBQWdCLFVBQWhCLENBQUosRUFBaUM7QUFDNUJoQyxLQUFDLENBQUMsbUJBQUQsQ0FBRCxDQUF1QlMsSUFBdkIsQ0FBNEIsYUFBNUIsRUFBMEMsT0FBMUM7QUFDQVQsS0FBQyxDQUFDLG1CQUFELENBQUQsQ0FBdUJ1QyxJQUF2QixDQUE0QixRQUE1QixFQUFzQyxPQUF0QztBQUNKOztBQUNELE1BQUl2QyxDQUFDLENBQUMsU0FBRCxDQUFELENBQWFnQyxFQUFiLENBQWdCLFVBQWhCLENBQUosRUFBaUM7QUFDM0JoQyxLQUFDLENBQUMsbUJBQUQsQ0FBRCxDQUF1QlMsSUFBdkIsQ0FBNEIsYUFBNUIsRUFBMEMsT0FBMUM7QUFDRFQsS0FBQyxDQUFDLG1CQUFELENBQUQsQ0FBdUJ1QyxJQUF2QixDQUE0QixRQUE1QixFQUFzQyxPQUF0QztBQUNKOztBQUNEQyxRQUFNLENBQUNDLEVBQVAsQ0FBVUMsT0FBVjtBQUVEOzs7QUFHR3ZCLFFBQU0sQ0FBQ3dCLFNBQVAsR0FBbUJ4QixNQUFNLENBQUN3QixTQUFQLElBQW9CLEVBQXZDO0FBQ0FBLFdBQVMsQ0FBQ0MsSUFBVixDQUFlO0FBQ2pCLFlBQVEscUJBRFM7QUFFakIsVUFBTWhCLElBRlc7QUFHakIsYUFBU0YsTUFIUTtBQUlqQixhQUFTO0FBSlEsR0FBZjtBQU9MLENBdkZELEUiLCJmaWxlIjoiY3VzdG9tLWNhcnQtZm91bmRhdGlvbi5qcyIsInNvdXJjZXNDb250ZW50IjpbIiBcdC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSA0KTtcbiIsIi8vY2FuIGJlIGFueSBudW1iZXIsIGRvZXNudCBtYXR0ZXIgZm9yIGFjY2Vzc29yaWVzXHJcbnZhciBtID0gbmV3IEJlZCgxKTtcclxuXHJcbiQoJy5jdXN0b20tY2FydC1jcnYnKS5jbGljayhmdW5jdGlvbigpIHtcclxuICAgICQodGhpcykuc2libGluZ3MoJ2lucHV0OmNoZWNrYm94JykucHJvcCgnY2hlY2tlZCcsIGZhbHNlKTtcclxufSk7XHJcblxyXG5cclxuLy9tYWluIGJ1dHRvbiBvbiBjbGlja1xyXG4vL2FmdGVyIHRoaXMgd2lsbFxyXG4kKGRvY3VtZW50KS5vbignY2xpY2snLCAnI21haW5fYWRkX3RvX2NhcnQnLCBmdW5jdGlvbihlKXtcclxuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xyXG4gICAgICB2YXIgdXJsID0gJChcIiNtYWluX2FkZF90b19jYXJ0XCIpLmF0dHIoXCJocmVmXCIpO1xyXG4gICAgICAvLyQoJyNsb2FkZXJfcHJvdGVjdG9yJykuc2hvdygpO1xyXG5cclxuICAgIC8vYWpheCBhZGQgb24gY2xpY2sgYW5kIHJlbG9hZCB0aGUgYnV0dG9uXHJcbiAgICAkLmFqYXgoe1xyXG4gICAgICAgIHR5cGU6ICdHRVQnLFxyXG4gICAgICAgIHVybDogIHVybCxcclxuICAgICAgICBjb21wbGV0ZTogZnVuY3Rpb24odGV4dCkge1xyXG4gICAgICAgICAgLy8gJCgnI2xvYWRlcl9wcm90ZWN0b3InKS5zaG93KCk7XHJcbiAgICAgICAgICAvL3Nob3cgc3VjY2VzcyBtZXNzYWdlXHJcbiAgICAgICAgICAkKFwiI3N1Y2Nlc3MtbWVzc2FnZVwiKS5jc3MoJ3Zpc2liaWxpdHknLCd2aXNpYmxlJykuaGlkZSgpLnNob3coXCJzbGlkZVwiLCB7IGRpcmVjdGlvbjogXCJsZWZ0XCIgfSwgMTUwMCk7XHJcbiAgICAgICAgICAvL3JlbG9hZHMgdGhlIGRpdiBmcm9tIHRoZSBwYWdlIGJhY2sgaW50byB0aGUgZGl2LCB0aGVuIHJlbW92ZXMgdGhlIHBhcmVudCwgd2hpY2ggaXMgdGhlIG9sZCBkaXZcclxuICAgICAgICAgICQoXCIjcW5ua2RmXCIpLnByb3AoXCJjaGVja2VkXCIsIHRydWUpO1xyXG5cclxuICAgICAgICAgICAkKFwiI21haW5fYWRkX3RvX2NhcnRcIikubG9hZCh3aW5kb3cubG9jYXRpb24uaHJlZiArIFwiICNtYWluX2FkZF90b19jYXJ0XCIsIGZ1bmN0aW9uKCkge1xyXG4gICAgICAgICAgICAgICAgJCh0aGlzKS5jaGlsZHJlbignOmZpcnN0JykudW53cmFwKCk7XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICAkKFwiLmNhcnRjb250ZW50c1wiKS5sb2FkKHdpbmRvdy5sb2NhdGlvbi5ocmVmICsgXCIgLmNhcnRjb250ZW50c1wiLCBmdW5jdGlvbigpIHtcclxuICAgICAgICAgICAgICAgJCh0aGlzKS5jaGlsZHJlbignOmZpcnN0JykudW53cmFwKCk7XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH1cclxuICAgIH0pO1xyXG4gICAgICAgIHJldHVybiBmYWxzZTtcclxuXHJcbn0pO1xyXG5cclxuXHJcbiQoXCIjc2VsZWN0ZlwiKS5vbihcImNoYW5nZSBjbGlja1wiLCBmdW5jdGlvbigpe1xyXG5cclxuICAgIHZhciBzZWx2YWwxID0gXCJcIjtcclxuICAgIHZhciBzZWx2YWwyID0gXCJcIjtcclxuICAgIHZhciBucHJpY2UgPSAyNTA7XHJcbiAgICB2YXIgbnNpemUgPSBcIlwiO1xyXG4gICAgdmFyIG51cmwgPSBcIlwiO1xyXG4gICAgdmFyIHBwcmljZSA9IDA7XHJcbiAgICB2YXIgYWNjZXNzb3J5Q2F0ZWdvcnkgPSA2IDtcclxuICAgIHZhciBzaXplID0gNDtcclxuXHJcbiAgaWYgKCQoJyN0d25rZGYnKS5pcygnOmNoZWNrZWQnKSkge1xyXG4gICAgc2l6ZSA9IDE7XHJcbiAgICBuc2l6ZSA9IFwidHdpbiBzaXplXCI7XHJcbiAgfVxyXG4gIGVsc2UgaWYgKCQoJyN4bGtkZicpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICBzaXplID0gMiA7XHJcbiAgICBuc2l6ZSA9IFwidHdpbiB4bCBzaXplXCI7XHJcbiAgfVxyXG4gIGVsc2UgaWYgKCQoJyNmbGxrZGYnKS5pcygnOmNoZWNrZWQnKSkge1xyXG4gICAgc2l6ZSA9IDMgO1xyXG4gICAgbnNpemUgPSBcImZ1bGwgc2l6ZVwiO1xyXG4gIH1cclxuICBlbHNlIGlmICgkKCcjcW5ua2RmJykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgIHNpemUgPSA0IDtcclxuICAgIG5zaXplID0gXCJxdWVlbiBzaXplXCI7XHJcbiAgfVxyXG4gIGVsc2UgaWYgKCQoJyNrbmdrZGYnKS5pcygnOmNoZWNrZWQnKSkge1xyXG4gICAgc2l6ZSA9IDUgO1xyXG4gICAgbnNpemUgPSBcImtpbmcgc2l6ZVwiO1xyXG4gIH1cclxuICBlbHNlIGlmICgkKCcjY2tna2RmJykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgIHNpemUgPSA2IDtcclxuICAgIG5zaXplID0gXCJjYWwga2luZyBzaXplXCI7XHJcbiAgfVxyXG5cclxuICAgIG51cmwgPSBtLmdldEFjY2Vzc29yeUlEKGFjY2Vzc29yeUNhdGVnb3J5LCBzaXplKTtcclxuICAgIG5wcmljZSA9IG0uIGdldEFjY2Vzc29yeVByaWNlKGFjY2Vzc29yeUNhdGVnb3J5LCBzaXplKTtcclxuXHJcbiAgICB2YXIgZHByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RwcmljZScpO1xyXG4gICAgZHByaWNlLmlubmVySFRNTCA9IFwiJFwiK25wcmljZTtcclxuXHJcbiAgdmFyIGRzaXplID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RzaXplJyk7XHJcbiAgZHNpemUuaW5uZXJIVE1MID0gbnNpemU7XHJcblxyXG5cclxuICAgICQoXCIjbWFpbl9hZGRfdG9fY2FydFwiKS5hdHRyKCBcImRhdGEtcHJvZHVjdF9pZFwiLCBudXJsICkgO1xyXG4gICAgJChcIiNtYWluX2FkZF90b19jYXJ0XCIpLmF0dHIoIFwiZGF0YS1xdWFudGl0eVwiLCAxICkgO1xyXG4gICAgJChcIiNtYWluX2FkZF90b19jYXJ0XCIpLmF0dHIoXCJocmVmXCIsIFwiLz9hZGQtdG8tY2FydD1cIitudXJsKTtcclxuXHJcbiAgICBpZiAoJCgnI3R3bmtkZicpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICAgICQoXCIuYWZmaXJtLWFzLWxvdy1hc1wiKS5hdHRyKFwiZGF0YS1hbW91bnRcIixcIjE5NTAwXCIpO1xyXG4gICAgICAgICAkKCcuYWZmaXJtLWFzLWxvdy1hcycpLmRhdGEoJ2RhdGEtYW1vdW50JywgJzE5NTAwJyk7XHJcbiAgICB9XHJcbiAgICBpZiAoJCgnI3hsa2RmJykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgICAgICAgJChcIi5hZmZpcm0tYXMtbG93LWFzXCIpLmF0dHIoXCJkYXRhLWFtb3VudFwiLFwiMjEwMDBcIik7XHJcbiAgICAgICAgICQoJy5hZmZpcm0tYXMtbG93LWFzJykuZGF0YSgnYW1vdW50JywgJzIxMDAwJyk7XHJcbiAgICB9XHJcbiAgICBpZiAoJCgnI2ZsbGtkZicpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICAgICQoXCIuYWZmaXJtLWFzLWxvdy1hc1wiKS5hdHRyKFwiZGF0YS1hbW91bnRcIixcIjIyNTAwXCIpO1xyXG4gICAgICAgICAkKCcuYWZmaXJtLWFzLWxvdy1hcycpLmRhdGEoJ2Ftb3VudCcsICcyMjUwMCcpO1xyXG4gICAgfVxyXG4gICAgaWYgKCQoJyNxbm5rZGYnKS5pcygnOmNoZWNrZWQnKSkge1xyXG4gICAgICAgICAkKFwiLmFmZmlybS1hcy1sb3ctYXNcIikuYXR0cihcImRhdGEtYW1vdW50XCIsXCIyNTAwMFwiKTtcclxuICAgICAgICAgJCgnLmFmZmlybS1hcy1sb3ctYXMnKS5kYXRhKCdhbW91bnQnLCAnMjUwMDAnKTtcclxuICAgIH1cclxuICAgIGlmICgkKCcja25na2RmJykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgICAgICAgJChcIi5hZmZpcm0tYXMtbG93LWFzXCIpLmF0dHIoXCJkYXRhLWFtb3VudFwiLFwiMjk1MDBcIik7XHJcbiAgICAgICAgICQoJy5hZmZpcm0tYXMtbG93LWFzJykuZGF0YSgnYW1vdW50JywgJzI5NTAwJyk7XHJcbiAgICB9XHJcbiAgICBpZiAoJCgnI2NrZ2tkZicpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICAgICAkKFwiLmFmZmlybS1hcy1sb3ctYXNcIikuYXR0cihcImRhdGEtYW1vdW50XCIsXCIyOTUwMFwiKTtcclxuICAgICAgICAgJCgnLmFmZmlybS1hcy1sb3ctYXMnKS5kYXRhKCdhbW91bnQnLCAnMjk1MDAnKTtcclxuICAgIH1cclxuICAgIGFmZmlybS51aS5yZWZyZXNoKCk7XHJcblxyXG4gICAvKiB2YXIgbGlua3NDb250YWluZXI9ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJsaW5rc0NvbnRhaW5lclwiKTtcclxuICAgIGxpbmtzQ29udGFpbmVyLmlubmVySFRNTD1cIjxhIGhyZWY9XFxcIi9jYXJ0Lz9hZGQtdG8tY2FydD04NTk4MyZxdWFudGl0eVtcIitudXJsK1wiXT0xXCIrXCJcXFwiIHN0eWxlPVxcXCJ0ZXh0LWRlY29yYXRpb246bm9uZTtcXFwiPjxzcGFuIGNsYXNzPVxcXCJjdXN0b20tY2FydC1zaG9wXFxcIj5BZGQgdG8gQ2FydDwvc3Bhbj48L2E+XCI7Ki9cclxuXHJcbiAgICAgIHdpbmRvdy5kYXRhTGF5ZXIgPSB3aW5kb3cuZGF0YUxheWVyIHx8IFtdXHJcbiAgICAgIGRhdGFMYXllci5wdXNoKHtcclxuICAgICduYW1lJzogJ0dob3N0QmVkIEZvdW5kYXRpb24nLFxyXG4gICAgJ2lkJzogbnVybCxcclxuICAgICdwcmljZSc6IG5wcmljZSxcclxuICAgICdicmFuZCc6ICdHaG9zdEJlZCdcclxuICB9KTtcclxuXHJcbn0pO1xyXG4iXSwic291cmNlUm9vdCI6IiJ9