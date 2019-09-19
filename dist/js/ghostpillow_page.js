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
/******/ 	return __webpack_require__(__webpack_require__.s = 10);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/ghostpillow_page.js":
/*!************************************!*\
  !*** ./src/js/ghostpillow_page.js ***!
  \************************************/
/*! no static exports found */
/***/ (function(module, exports) {

$('.custom-cart-crv').click(function () {
  $(this).siblings('input:checkbox').prop('checked', false);
}); //old ajax code, KEEP FOR LATER
//main button on click
//after this will

/*$(document).on('click', '#main_add_to_cart_pillow', function(e){
         e.preventDefault();
    var url = $("#main_add_to_cart_pillow").attr("href");
    $('#loader_protector').show();

    //ajax add on click and reload the button
    $.ajax({
        type: 'GET',
        url:  url,
        complete: function(text) {
          //show success message
          $("#success-message").css('visibility','visible').hide().show("slide", { direction: "left" }, 1500);
          //reloads the div from the page back into the div, then removes the parent, which is the old div
          $("#1pillow").prop("checked", true);

           $("#main_add_to_cart").load(window.location.href + " #main_add_to_cart", function() {
                $(this).children(':first').unwrap();
            });
           $(".cartcontents").load(window.location.href + " .cartcontents", function() {
               $(this).children(':first').unwrap();
            });
        }
    });

        return false;
});*/

var totalPrice;
var mainId = 64;
var basePrice = 85;
$("#pillow-amount").on("change click", function () {
  var dprice = document.getElementById('dprice'); //get value from input number field

  var qty = $("#pillow-input").val(); //set price

  var nprice = qty * basePrice; //set price in UI

  dprice.innerHTML = "$" + nprice;
  setAffirm(nprice + "00"); //set all the attributes for ajax just in case
  // $("#main_add_to_cart_pillow").attr( "data-product_id", mainId ) ;
  // $("#main_add_to_cart_pillow").attr( "data-quantity", selval1 ) ;
  // $("#main_add_to_cart_pillow").attr("href", "/?add-to-cart="+mainId+"&quantity="+selval1);
  //change the shop link dynamically

  var linksContainer = document.getElementById('linksContainer');
  linksContainer.innerHTML = '<a class="cta-btn" rel="nofollow" style="display: block !important;" id="main_add_to_cart_pillow" href="/checkout/?fill_cart=' + qty + 'x' + mainId + '" style="text-decoration: none !important;">Add to Cart</a>';
});

function setAffirm(d_) {
  $(".affirm-as-low-as").attr("data-amount", d_);
  $('.affirm-as-low-as').data('amount', d_); //update ui

  affirm.ui.refresh();
} //changing quantity buttons


$(document).ready(function () {
  $("#gb_vs2 article ul").on("click", "li", function () {
    var pos = $(this).index() + 2;
    $("#gb_vs2 article tr").find('td:not(:eq(0))').hide();
    $('#gb_vs2 article td:nth-child(' + pos + ')').css('display', 'table-cell');
    $("#gb_vs2 article tr").find('th:not(:eq(0))').hide();
    $('#gb_vs2 article li').removeClass('active');
    $(this).addClass('active');
  });
  $("#gb_vs2 article:nth-of-type(2) ul").on("click", "li", function () {
    var pos = $(this).index() + 2;
    $("#gb_vs2 article:nth-of-type(2) tr").find('td:not(:eq(0))').hide();
    $('#gb_vs2 article:nth-of-type(2) td:nth-child(' + pos + ')').css('display', 'table-cell');
    $("#gb_vs2 article:nth-of-type(2) tr").find('th:not(:eq(0))').hide();
    $('#gb_vs2 article:nth-of-type(2) li').removeClass('active');
    $(this).addClass('active');
  });
  $("#ult-comfort article ul").on("click", "li", function () {
    var pos = $(this).index() + 2;
    $("#ult-comfort article tr").find('td:not(:eq(0))').hide();
    $('#ult-comfort article td:nth-child(' + pos + ')').css('display', 'table-cell');
    $("#ult-comfort article tr").find('th:not(:eq(0))').hide();
    $('#ult-comfort article li').removeClass('active');
    $(this).addClass('active');
  }); // Initialize the media query

  var mediaQuery = window.matchMedia('(min-width: 640px)'); // Add a listen event

  mediaQuery.addListener(doSomething); // Function to do something with the media query

  function doSomething(mediaQuery) {
    if (mediaQuery.matches) {
      $('.sep').attr('colspan', 5);
    } else {
      $('.sep').attr('colspan', 2);
    }
  } // On load


  doSomething(mediaQuery);
  $('[data-toggle="tooltip"]').tooltip();
  $('#options').each(function () {
    var spinner = jQuery(this),
        input = spinner.find('input[type="number"]'),
        btnUp = spinner.find('#increase'),
        btnDown = spinner.find('#decrease'),
        min = input.attr('min'),
        max = input.attr('max');
    btnUp.click(function () {
      var oldValue = parseFloat(input.val());

      if (oldValue >= max) {
        var newVal = oldValue;
      } else {
        var newVal = oldValue + 1;
      }

      spinner.find("input").val(newVal);
      spinner.find("input").trigger("change");
    });
    btnDown.click(function () {
      var oldValue = parseFloat(input.val());

      if (oldValue <= min) {
        var newVal = oldValue;
      } else {
        var newVal = oldValue - 1;
      }

      spinner.find("input").val(newVal);
      spinner.find("input").trigger("change");
    });
  });
});

/***/ }),

/***/ 10:
/*!******************************************!*\
  !*** multi ./src/js/ghostpillow_page.js ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\ghostpillow_page.js */"./src/js/ghostpillow_page.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2dob3N0cGlsbG93X3BhZ2UuanMiXSwibmFtZXMiOlsiJCIsImNsaWNrIiwic2libGluZ3MiLCJwcm9wIiwidG90YWxQcmljZSIsIm1haW5JZCIsImJhc2VQcmljZSIsIm9uIiwiZHByaWNlIiwiZG9jdW1lbnQiLCJnZXRFbGVtZW50QnlJZCIsInF0eSIsInZhbCIsIm5wcmljZSIsImlubmVySFRNTCIsInNldEFmZmlybSIsImxpbmtzQ29udGFpbmVyIiwiZF8iLCJhdHRyIiwiZGF0YSIsImFmZmlybSIsInVpIiwicmVmcmVzaCIsInJlYWR5IiwicG9zIiwiaW5kZXgiLCJmaW5kIiwiaGlkZSIsImNzcyIsInJlbW92ZUNsYXNzIiwiYWRkQ2xhc3MiLCJtZWRpYVF1ZXJ5Iiwid2luZG93IiwibWF0Y2hNZWRpYSIsImFkZExpc3RlbmVyIiwiZG9Tb21ldGhpbmciLCJtYXRjaGVzIiwidG9vbHRpcCIsImVhY2giLCJzcGlubmVyIiwialF1ZXJ5IiwiaW5wdXQiLCJidG5VcCIsImJ0bkRvd24iLCJtaW4iLCJtYXgiLCJvbGRWYWx1ZSIsInBhcnNlRmxvYXQiLCJuZXdWYWwiLCJ0cmlnZ2VyIl0sIm1hcHBpbmdzIjoiO0FBQUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7OztBQUdBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxrREFBMEMsZ0NBQWdDO0FBQzFFO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsZ0VBQXdELGtCQUFrQjtBQUMxRTtBQUNBLHlEQUFpRCxjQUFjO0FBQy9EOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxpREFBeUMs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a0MsUUFBUSxJQUFJRCxHQUFoQixFQUFxQjtBQUNuQixZQUFJRyxNQUFNLEdBQUdGLFFBQWI7QUFDRCxPQUZELE1BRU87QUFDTCxZQUFJRSxNQUFNLEdBQUdGLFFBQVEsR0FBRyxDQUF4QjtBQUNEOztBQUNEUCxhQUFPLENBQUNiLElBQVIsQ0FBYSxPQUFiLEVBQXNCZCxHQUF0QixDQUEwQm9DLE1BQTFCO0FBQ0FULGFBQU8sQ0FBQ2IsSUFBUixDQUFhLE9BQWIsRUFBc0J1QixPQUF0QixDQUE4QixRQUE5QjtBQUNELEtBVEQ7QUFXQU4sV0FBTyxDQUFDMUMsS0FBUixDQUFjLFlBQVc7QUFDdkIsVUFBSTZDLFFBQVEsR0FBR0MsVUFBVSxDQUFDTixLQUFLLENBQUM3QixHQUFOLEVBQUQsQ0FBekI7O0FBQ0EsVUFBSWtDLFFBQVEsSUFBSUYsR0FBaEIsRUFBcUI7QUFDbkIsWUFBSUksTUFBTSxHQUFHRixRQUFiO0FBQ0QsT0FGRCxNQUVPO0FBQ0wsWUFBSUUsTUFBTSxHQUFHRixRQUFRLEdBQUcsQ0FBeEI7QUFDRDs7QUFDRFAsYUFBTyxDQUFDYixJQUFSLENBQWEsT0FBYixFQUFzQmQsR0FBdEIsQ0FBMEJvQyxNQUExQjtBQUNBVCxhQUFPLENBQUNiLElBQVIsQ0FBYSxPQUFiLEVBQXNCdUIsT0FBdEIsQ0FBOEIsUUFBOUI7QUFDRCxLQVREO0FBV0QsR0E5QkQ7QUErQkgsQ0F0RkQsRSIsImZpbGUiOiJnaG9zdHBpbGxvd19wYWdlLmpzIiwic291cmNlc0NvbnRlbnQiOlsiIFx0Ly8gVGhlIG1vZHVsZSBjYWNoZVxuIFx0dmFyIGluc3RhbGxlZE1vZHVsZXMgPSB7fTtcblxuIFx0Ly8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbiBcdGZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblxuIFx0XHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcbiBcdFx0aWYoaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0pIHtcbiBcdFx0XHRyZXR1cm4gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0uZXhwb3J0cztcbiBcdFx0fVxuIFx0XHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuIFx0XHR2YXIgbW9kdWxlID0gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0gPSB7XG4gXHRcdFx0aTogbW9kdWxlSWQsXG4gXHRcdFx0bDogZmFsc2UsXG4gXHRcdFx0ZXhwb3J0czoge31cbiBcdFx0fTtcblxuIFx0XHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cbiBcdFx0bW9kdWxlc1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cbiBcdFx0Ly8gRmxhZyB0aGUgbW9kdWxlIGFzIGxvYWRlZFxuIFx0XHRtb2R1bGUubCA9IHRydWU7XG5cbiBcdFx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcbiBcdFx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xuIFx0fVxuXG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBtb2R1bGVzO1xuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZSBjYWNoZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5jID0gaW5zdGFsbGVkTW9kdWxlcztcblxuIFx0Ly8gZGVmaW5lIGdldHRlciBmdW5jdGlvbiBmb3IgaGFybW9ueSBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSBmdW5jdGlvbihleHBvcnRzLCBuYW1lLCBnZXR0ZXIpIHtcbiBcdFx0aWYoIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBuYW1lKSkge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBuYW1lLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZ2V0dGVyIH0pO1xuIFx0XHR9XG4gXHR9O1xuXG4gXHQvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSBmdW5jdGlvbihleHBvcnRzKSB7XG4gXHRcdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuIFx0XHR9XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG4gXHR9O1xuXG4gXHQvLyBjcmVhdGUgYSBmYWtlIG5hbWVzcGFjZSBvYmplY3RcbiBcdC8vIG1vZGUgJiAxOiB2YWx1ZSBpcyBhIG1vZHVsZSBpZCwgcmVxdWlyZSBpdFxuIFx0Ly8gbW9kZSAmIDI6IG1lcmdlIGFsbCBwcm9wZXJ0aWVzIG9mIHZhbHVlIGludG8gdGhlIG5zXG4gXHQvLyBtb2RlICYgNDogcmV0dXJuIHZhbHVlIHdoZW4gYWxyZWFkeSBucyBvYmplY3RcbiBcdC8vIG1vZGUgJiA4fDE6IGJlaGF2ZSBsaWtlIHJlcXVpcmVcbiBcdF9fd2VicGFja19yZXF1aXJlX18udCA9IGZ1bmN0aW9uKHZhbHVlLCBtb2RlKSB7XG4gXHRcdGlmKG1vZGUgJiAxKSB2YWx1ZSA9IF9fd2VicGFja19yZXF1aXJlX18odmFsdWUpO1xuIFx0XHRpZihtb2RlICYgOCkgcmV0dXJuIHZhbHVlO1xuIFx0XHRpZigobW9kZSAmIDQpICYmIHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgdmFsdWUgJiYgdmFsdWUuX19lc01vZHVsZSkgcmV0dXJuIHZhbHVlO1xuIFx0XHR2YXIgbnMgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIobnMpO1xuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkobnMsICdkZWZhdWx0JywgeyBlbnVtZXJhYmxlOiB0cnVlLCB2YWx1ZTogdmFsdWUgfSk7XG4gXHRcdGlmKG1vZGUgJiAyICYmIHR5cGVvZiB2YWx1ZSAhPSAnc3RyaW5nJykgZm9yKHZhciBrZXkgaW4gdmFsdWUpIF9fd2VicGFja19yZXF1aXJlX18uZChucywga2V5LCBmdW5jdGlvbihrZXkpIHsgcmV0dXJuIHZhbHVlW2tleV07IH0uYmluZChudWxsLCBrZXkpKTtcbiBcdFx0cmV0dXJuIG5zO1xuIFx0fTtcblxuIFx0Ly8gZ2V0RGVmYXVsdEV4cG9ydCBmdW5jdGlvbiBmb3IgY29tcGF0aWJpbGl0eSB3aXRoIG5vbi1oYXJtb255IG1vZHVsZXNcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubiA9IGZ1bmN0aW9uKG1vZHVsZSkge1xuIFx0XHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cbiBcdFx0XHRmdW5jdGlvbiBnZXREZWZhdWx0KCkgeyByZXR1cm4gbW9kdWxlWydkZWZhdWx0J107IH0gOlxuIFx0XHRcdGZ1bmN0aW9uIGdldE1vZHVsZUV4cG9ydHMoKSB7IHJldHVybiBtb2R1bGU7IH07XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18uZChnZXR0ZXIsICdhJywgZ2V0dGVyKTtcbiBcdFx0cmV0dXJuIGdldHRlcjtcbiBcdH07XG5cbiBcdC8vIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbFxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5vID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0eSkgeyByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iamVjdCwgcHJvcGVydHkpOyB9O1xuXG4gXHQvLyBfX3dlYnBhY2tfcHVibGljX3BhdGhfX1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjtcblxuXG4gXHQvLyBMb2FkIGVudHJ5IG1vZHVsZSBhbmQgcmV0dXJuIGV4cG9ydHNcbiBcdHJldHVybiBfX3dlYnBhY2tfcmVxdWlyZV9fKF9fd2VicGFja19yZXF1aXJlX18ucyA9IDEwKTtcbiIsIiQoJy5jdXN0b20tY2FydC1jcnYnKS5jbGljayhmdW5jdGlvbigpIHtcclxuICAgICQodGhpcykuc2libGluZ3MoJ2lucHV0OmNoZWNrYm94JykucHJvcCgnY2hlY2tlZCcsIGZhbHNlKTtcclxufSk7XHJcblxyXG5cclxuLy9vbGQgYWpheCBjb2RlLCBLRUVQIEZPUiBMQVRFUlxyXG4vL21haW4gYnV0dG9uIG9uIGNsaWNrXHJcbi8vYWZ0ZXIgdGhpcyB3aWxsXHJcbi8qJChkb2N1bWVudCkub24oJ2NsaWNrJywgJyNtYWluX2FkZF90b19jYXJ0X3BpbGxvdycsIGZ1bmN0aW9uKGUpe1xyXG4gICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICB2YXIgdXJsID0gJChcIiNtYWluX2FkZF90b19jYXJ0X3BpbGxvd1wiKS5hdHRyKFwiaHJlZlwiKTtcclxuICAgICQoJyNsb2FkZXJfcHJvdGVjdG9yJykuc2hvdygpO1xyXG5cclxuICAgIC8vYWpheCBhZGQgb24gY2xpY2sgYW5kIHJlbG9hZCB0aGUgYnV0dG9uXHJcbiAgICAkLmFqYXgoe1xyXG4gICAgICAgIHR5cGU6ICdHRVQnLFxyXG4gICAgICAgIHVybDogIHVybCxcclxuICAgICAgICBjb21wbGV0ZTogZnVuY3Rpb24odGV4dCkge1xyXG4gICAgICAgICAgLy9zaG93IHN1Y2Nlc3MgbWVzc2FnZVxyXG4gICAgICAgICAgJChcIiNzdWNjZXNzLW1lc3NhZ2VcIikuY3NzKCd2aXNpYmlsaXR5JywndmlzaWJsZScpLmhpZGUoKS5zaG93KFwic2xpZGVcIiwgeyBkaXJlY3Rpb246IFwibGVmdFwiIH0sIDE1MDApO1xyXG4gICAgICAgICAgLy9yZWxvYWRzIHRoZSBkaXYgZnJvbSB0aGUgcGFnZSBiYWNrIGludG8gdGhlIGRpdiwgdGhlbiByZW1vdmVzIHRoZSBwYXJlbnQsIHdoaWNoIGlzIHRoZSBvbGQgZGl2XHJcbiAgICAgICAgICAkKFwiIzFwaWxsb3dcIikucHJvcChcImNoZWNrZWRcIiwgdHJ1ZSk7XHJcblxyXG4gICAgICAgICAgICQoXCIjbWFpbl9hZGRfdG9fY2FydFwiKS5sb2FkKHdpbmRvdy5sb2NhdGlvbi5ocmVmICsgXCIgI21haW5fYWRkX3RvX2NhcnRcIiwgZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgICAgICAgICAkKHRoaXMpLmNoaWxkcmVuKCc6Zmlyc3QnKS51bndyYXAoKTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgJChcIi5jYXJ0Y29udGVudHNcIikubG9hZCh3aW5kb3cubG9jYXRpb24uaHJlZiArIFwiIC5jYXJ0Y29udGVudHNcIiwgZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgICAgICAgICQodGhpcykuY2hpbGRyZW4oJzpmaXJzdCcpLnVud3JhcCgpO1xyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG59KTsqL1xyXG5cclxudmFyIHRvdGFsUHJpY2UgO1xyXG52YXIgbWFpbklkID0gNjQgO1xyXG52YXIgYmFzZVByaWNlID0gODU7XHJcblxyXG4kKFwiI3BpbGxvdy1hbW91bnRcIikub24oXCJjaGFuZ2UgY2xpY2tcIiwgZnVuY3Rpb24oKXtcclxuICAgIHZhciBkcHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHByaWNlJyk7XHJcbiAgICAvL2dldCB2YWx1ZSBmcm9tIGlucHV0IG51bWJlciBmaWVsZFxyXG4gICAgdmFyIHF0eSA9ICQoXCIjcGlsbG93LWlucHV0XCIpLnZhbCgpO1xyXG4gICAgLy9zZXQgcHJpY2VcclxuICAgIHZhciBucHJpY2UgPSBxdHkgKiBiYXNlUHJpY2UgO1xyXG4gICAgLy9zZXQgcHJpY2UgaW4gVUlcclxuICAgIGRwcmljZS5pbm5lckhUTUwgPSBcIiRcIiArIG5wcmljZTtcclxuICAgIHNldEFmZmlybShucHJpY2UgKyBcIjAwXCIpO1xyXG4gICAgLy9zZXQgYWxsIHRoZSBhdHRyaWJ1dGVzIGZvciBhamF4IGp1c3QgaW4gY2FzZVxyXG4gICAvLyAkKFwiI21haW5fYWRkX3RvX2NhcnRfcGlsbG93XCIpLmF0dHIoIFwiZGF0YS1wcm9kdWN0X2lkXCIsIG1haW5JZCApIDtcclxuICAgLy8gJChcIiNtYWluX2FkZF90b19jYXJ0X3BpbGxvd1wiKS5hdHRyKCBcImRhdGEtcXVhbnRpdHlcIiwgc2VsdmFsMSApIDtcclxuICAgLy8gJChcIiNtYWluX2FkZF90b19jYXJ0X3BpbGxvd1wiKS5hdHRyKFwiaHJlZlwiLCBcIi8/YWRkLXRvLWNhcnQ9XCIrbWFpbklkK1wiJnF1YW50aXR5PVwiK3NlbHZhbDEpO1xyXG5cclxuICAgIC8vY2hhbmdlIHRoZSBzaG9wIGxpbmsgZHluYW1pY2FsbHlcclxuICAgIHZhciBsaW5rc0NvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsaW5rc0NvbnRhaW5lcicpO1xyXG4gICAgbGlua3NDb250YWluZXIuaW5uZXJIVE1MID0gJzxhIGNsYXNzPVwiY3RhLWJ0blwiIHJlbD1cIm5vZm9sbG93XCIgc3R5bGU9XCJkaXNwbGF5OiBibG9jayAhaW1wb3J0YW50O1wiIGlkPVwibWFpbl9hZGRfdG9fY2FydF9waWxsb3dcIiBocmVmPVwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9JytxdHkrJ3gnK21haW5JZCsnXCIgc3R5bGU9XCJ0ZXh0LWRlY29yYXRpb246IG5vbmUgIWltcG9ydGFudDtcIj5BZGQgdG8gQ2FydDwvYT4nO1xyXG59KTtcclxuXHJcbmZ1bmN0aW9uIHNldEFmZmlybSggZF8gKSB7XHJcbiAgICAkKFwiLmFmZmlybS1hcy1sb3ctYXNcIikuYXR0cihcImRhdGEtYW1vdW50XCIsIGRfKTtcclxuICAgICQoJy5hZmZpcm0tYXMtbG93LWFzJykuZGF0YSgnYW1vdW50JywgZF8pO1xyXG4gICAgLy91cGRhdGUgdWlcclxuICAgIGFmZmlybS51aS5yZWZyZXNoKCk7XHJcbn1cclxuXHJcbi8vY2hhbmdpbmcgcXVhbnRpdHkgYnV0dG9uc1xyXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbigpe1xyXG4gICAgICQoIFwiI2diX3ZzMiBhcnRpY2xlIHVsXCIgKS5vbiggXCJjbGlja1wiLCBcImxpXCIsIGZ1bmN0aW9uKCkge1xyXG4gICAgdmFyIHBvcyA9ICQodGhpcykuaW5kZXgoKSsyO1xyXG4gICAgJChcIiNnYl92czIgYXJ0aWNsZSB0clwiKS5maW5kKCd0ZDpub3QoOmVxKDApKScpLmhpZGUoKTtcclxuICAgICQoJyNnYl92czIgYXJ0aWNsZSB0ZDpudGgtY2hpbGQoJytwb3MrJyknKS5jc3MoJ2Rpc3BsYXknLCd0YWJsZS1jZWxsJyk7XHJcbiAgICAkKFwiI2diX3ZzMiBhcnRpY2xlIHRyXCIpLmZpbmQoJ3RoOm5vdCg6ZXEoMCkpJykuaGlkZSgpO1xyXG4gICAgJCgnI2diX3ZzMiBhcnRpY2xlIGxpJykucmVtb3ZlQ2xhc3MoJ2FjdGl2ZScpO1xyXG4gICAgJCh0aGlzKS5hZGRDbGFzcygnYWN0aXZlJyk7XHJcbiAgfSk7XHJcblxyXG4gICAgJCggXCIjZ2JfdnMyIGFydGljbGU6bnRoLW9mLXR5cGUoMikgdWxcIiApLm9uKCBcImNsaWNrXCIsIFwibGlcIiwgZnVuY3Rpb24oKSB7XHJcbiAgICB2YXIgcG9zID0gJCh0aGlzKS5pbmRleCgpKzI7XHJcbiAgICAkKFwiI2diX3ZzMiBhcnRpY2xlOm50aC1vZi10eXBlKDIpIHRyXCIpLmZpbmQoJ3RkOm5vdCg6ZXEoMCkpJykuaGlkZSgpO1xyXG4gICAgJCgnI2diX3ZzMiBhcnRpY2xlOm50aC1vZi10eXBlKDIpIHRkOm50aC1jaGlsZCgnK3BvcysnKScpLmNzcygnZGlzcGxheScsJ3RhYmxlLWNlbGwnKTtcclxuICAgICQoXCIjZ2JfdnMyIGFydGljbGU6bnRoLW9mLXR5cGUoMikgdHJcIikuZmluZCgndGg6bm90KDplcSgwKSknKS5oaWRlKCk7XHJcbiAgICAkKCcjZ2JfdnMyIGFydGljbGU6bnRoLW9mLXR5cGUoMikgbGknKS5yZW1vdmVDbGFzcygnYWN0aXZlJyk7XHJcbiAgICAkKHRoaXMpLmFkZENsYXNzKCdhY3RpdmUnKTtcclxuICB9KTtcclxuXHJcbiAgICAkKCBcIiN1bHQtY29tZm9ydCBhcnRpY2xlIHVsXCIgKS5vbiggXCJjbGlja1wiLCBcImxpXCIsIGZ1bmN0aW9uKCkge1xyXG4gICAgdmFyIHBvcyA9ICQodGhpcykuaW5kZXgoKSsyO1xyXG4gICAgJChcIiN1bHQtY29tZm9ydCBhcnRpY2xlIHRyXCIpLmZpbmQoJ3RkOm5vdCg6ZXEoMCkpJykuaGlkZSgpO1xyXG4gICAgJCgnI3VsdC1jb21mb3J0IGFydGljbGUgdGQ6bnRoLWNoaWxkKCcrcG9zKycpJykuY3NzKCdkaXNwbGF5JywndGFibGUtY2VsbCcpO1xyXG4gICAgJChcIiN1bHQtY29tZm9ydCBhcnRpY2xlIHRyXCIpLmZpbmQoJ3RoOm5vdCg6ZXEoMCkpJykuaGlkZSgpO1xyXG4gICAgJCgnI3VsdC1jb21mb3J0IGFydGljbGUgbGknKS5yZW1vdmVDbGFzcygnYWN0aXZlJyk7XHJcbiAgICAkKHRoaXMpLmFkZENsYXNzKCdhY3RpdmUnKTtcclxuICB9KTtcclxuXHJcbiAgLy8gSW5pdGlhbGl6ZSB0aGUgbWVkaWEgcXVlcnlcclxuICAgIHZhciBtZWRpYVF1ZXJ5ID0gd2luZG93Lm1hdGNoTWVkaWEoJyhtaW4td2lkdGg6IDY0MHB4KScpO1xyXG5cclxuICAgIC8vIEFkZCBhIGxpc3RlbiBldmVudFxyXG4gICAgbWVkaWFRdWVyeS5hZGRMaXN0ZW5lcihkb1NvbWV0aGluZyk7XHJcblxyXG4gICAgLy8gRnVuY3Rpb24gdG8gZG8gc29tZXRoaW5nIHdpdGggdGhlIG1lZGlhIHF1ZXJ5XHJcbiAgICBmdW5jdGlvbiBkb1NvbWV0aGluZyhtZWRpYVF1ZXJ5KVxyXG4gICAge1xyXG4gICAgICBpZiAobWVkaWFRdWVyeS5tYXRjaGVzKVxyXG4gICAgICB7XHJcbiAgICAgICAgJCgnLnNlcCcpLmF0dHIoJ2NvbHNwYW4nLDUpO1xyXG4gICAgICB9XHJcbiAgICAgIGVsc2VcclxuICAgICAge1xyXG4gICAgICAgICQoJy5zZXAnKS5hdHRyKCdjb2xzcGFuJywyKTtcclxuICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC8vIE9uIGxvYWRcclxuICAgIGRvU29tZXRoaW5nKG1lZGlhUXVlcnkpO1xyXG5cclxuXHJcblxyXG5cclxuICAgICQoJ1tkYXRhLXRvZ2dsZT1cInRvb2x0aXBcIl0nKS50b29sdGlwKCk7XHJcblxyXG4gICAgJCgnI29wdGlvbnMnKS5lYWNoKGZ1bmN0aW9uKCkge1xyXG4gICAgICAgIHZhciBzcGlubmVyID0galF1ZXJ5KHRoaXMpLFxyXG4gICAgICAgIGlucHV0ID0gc3Bpbm5lci5maW5kKCdpbnB1dFt0eXBlPVwibnVtYmVyXCJdJyksXHJcbiAgICAgICAgYnRuVXAgPSBzcGlubmVyLmZpbmQoJyNpbmNyZWFzZScpLFxyXG4gICAgICAgIGJ0bkRvd24gPSBzcGlubmVyLmZpbmQoJyNkZWNyZWFzZScpLFxyXG4gICAgICAgIG1pbiA9IGlucHV0LmF0dHIoJ21pbicpLFxyXG4gICAgICAgIG1heCA9IGlucHV0LmF0dHIoJ21heCcpO1xyXG5cclxuICAgICAgYnRuVXAuY2xpY2soZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgdmFyIG9sZFZhbHVlID0gcGFyc2VGbG9hdChpbnB1dC52YWwoKSk7XHJcbiAgICAgICAgaWYgKG9sZFZhbHVlID49IG1heCkge1xyXG4gICAgICAgICAgdmFyIG5ld1ZhbCA9IG9sZFZhbHVlO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICB2YXIgbmV3VmFsID0gb2xkVmFsdWUgKyAxO1xyXG4gICAgICAgIH1cclxuICAgICAgICBzcGlubmVyLmZpbmQoXCJpbnB1dFwiKS52YWwobmV3VmFsKTtcclxuICAgICAgICBzcGlubmVyLmZpbmQoXCJpbnB1dFwiKS50cmlnZ2VyKFwiY2hhbmdlXCIpO1xyXG4gICAgICB9KTtcclxuXHJcbiAgICAgIGJ0bkRvd24uY2xpY2soZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgdmFyIG9sZFZhbHVlID0gcGFyc2VGbG9hdChpbnB1dC52YWwoKSk7XHJcbiAgICAgICAgaWYgKG9sZFZhbHVlIDw9IG1pbikge1xyXG4gICAgICAgICAgdmFyIG5ld1ZhbCA9IG9sZFZhbHVlO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICB2YXIgbmV3VmFsID0gb2xkVmFsdWUgLSAxO1xyXG4gICAgICAgIH1cclxuICAgICAgICBzcGlubmVyLmZpbmQoXCJpbnB1dFwiKS52YWwobmV3VmFsKTtcclxuICAgICAgICBzcGlubmVyLmZpbmQoXCJpbnB1dFwiKS50cmlnZ2VyKFwiY2hhbmdlXCIpO1xyXG4gICAgICB9KTtcclxuXHJcbiAgICB9KTtcclxufSk7XHJcbiJdLCJzb3VyY2VSb290IjoiIn0=