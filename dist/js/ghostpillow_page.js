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
/******/ 	return __webpack_require__(__webpack_require__.s = 9);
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
var mainId = 56401;
var basePrice = 85;

function generateLinks(obj) {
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
}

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

/***/ 9:
/*!******************************************!*\
  !*** multi ./src/js/ghostpillow_page.js ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\ghostbedpro2\src\js\ghostpillow_page.js */"./src/js/ghostpillow_page.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2dob3N0cGlsbG93X3BhZ2UuanMiXSwibmFtZXMiOlsiJCIsImNsaWNrIiwic2libGluZ3MiLCJwcm9wIiwidG90YWxQcmljZSIsIm1haW5JZCIsImJhc2VQcmljZSIsImdlbmVyYXRlTGlua3MiLCJvYmoiLCJkcHJpY2UiLCJkb2N1bWVudCIsImdldEVsZW1lbnRCeUlkIiwicXR5IiwidmFsIiwibnByaWNlIiwiaW5uZXJIVE1MIiwic2V0QWZmaXJtIiwibGlua3NDb250YWluZXIiLCJkXyIsImF0dHIiLCJkYXRhIiwiYWZmaXJtIiwidWkiLCJyZWZyZXNoIiwicmVhZHkiLCJvbiIsInBvcyIsImluZGV4IiwiZmluZCIsImhpZGUiLCJjc3MiLCJyZW1vdmVDbGFzcyIsImFkZENsYXNzIiwibWVkaWFRdWVyeSIsIndpbmRvdyIsIm1hdGNoTWVkaWEiLCJhZGRMaXN0ZW5lciIsImRvU29tZXRoaW5nIiwibWF0Y2hlcyIsInRvb2x0aXAiLCJlYWNoIiwic3Bpbm5lciIsImpRdWVyeSIsImlucHV0IiwiYnRuVXAiLCJidG5Eb3duIiwibWluIiwibWF4Iiwib2xkVmFsdWUiLCJwYXJzZUZsb2F0IiwibmV3VmFsIiwidHJpZ2dlciJdLCJtYXBwaW5ncyI6IjtBQUFBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOzs7QUFHQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0Esa0RBQTBDLGdDQUFnQztBQUMxRTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGdFQUF3RCxrQkFBa0I7QUFDMUU7QUFDQSx5REFBaUQsY0FBYztBQUMvRDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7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RCxHQUFoQixFQUFxQjtBQUNuQixZQUFJRyxNQUFNLEdBQUdGLFFBQWI7QUFDRCxPQUZELE1BRU87QUFDTCxZQUFJRSxNQUFNLEdBQUdGLFFBQVEsR0FBRyxDQUF4QjtBQUNEOztBQUNEUCxhQUFPLENBQUNiLElBQVIsQ0FBYSxPQUFiLEVBQXNCZixHQUF0QixDQUEwQnFDLE1BQTFCO0FBQ0FULGFBQU8sQ0FBQ2IsSUFBUixDQUFhLE9BQWIsRUFBc0J1QixPQUF0QixDQUE4QixRQUE5QjtBQUNELEtBVEQ7QUFXQU4sV0FBTyxDQUFDNUMsS0FBUixDQUFjLFlBQVc7QUFDdkIsVUFBSStDLFFBQVEsR0FBR0MsVUFBVSxDQUFDTixLQUFLLENBQUM5QixHQUFOLEVBQUQsQ0FBekI7O0FBQ0EsVUFBSW1DLFFBQVEsSUFBSUYsR0FBaEIsRUFBcUI7QUFDbkIsWUFBSUksTUFBTSxHQUFHRixRQUFiO0FBQ0QsT0FGRCxNQUVPO0FBQ0wsWUFBSUUsTUFBTSxHQUFHRixRQUFRLEdBQUcsQ0FBeEI7QUFDRDs7QUFDRFAsYUFBTyxDQUFDYixJQUFSLENBQWEsT0FBYixFQUFzQmYsR0FBdEIsQ0FBMEJxQyxNQUExQjtBQUNBVCxhQUFPLENBQUNiLElBQVIsQ0FBYSxPQUFiLEVBQXNCdUIsT0FBdEIsQ0FBOEIsUUFBOUI7QUFDRCxLQVREO0FBV0QsR0E5QkQ7QUErQkgsQ0F0RkQsRSIsImZpbGUiOiJnaG9zdHBpbGxvd19wYWdlLmpzIiwic291cmNlc0NvbnRlbnQiOlsiIFx0Ly8gVGhlIG1vZHVsZSBjYWNoZVxuIFx0dmFyIGluc3RhbGxlZE1vZHVsZXMgPSB7fTtcblxuIFx0Ly8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbiBcdGZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblxuIFx0XHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcbiBcdFx0aWYoaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0pIHtcbiBcdFx0XHRyZXR1cm4gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0uZXhwb3J0cztcbiBcdFx0fVxuIFx0XHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuIFx0XHR2YXIgbW9kdWxlID0gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0gPSB7XG4gXHRcdFx0aTogbW9kdWxlSWQsXG4gXHRcdFx0bDogZmFsc2UsXG4gXHRcdFx0ZXhwb3J0czoge31cbiBcdFx0fTtcblxuIFx0XHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cbiBcdFx0bW9kdWxlc1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cbiBcdFx0Ly8gRmxhZyB0aGUgbW9kdWxlIGFzIGxvYWRlZFxuIFx0XHRtb2R1bGUubCA9IHRydWU7XG5cbiBcdFx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcbiBcdFx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xuIFx0fVxuXG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBtb2R1bGVzO1xuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZSBjYWNoZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5jID0gaW5zdGFsbGVkTW9kdWxlcztcblxuIFx0Ly8gZGVmaW5lIGdldHRlciBmdW5jdGlvbiBmb3IgaGFybW9ueSBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSBmdW5jdGlvbihleHBvcnRzLCBuYW1lLCBnZXR0ZXIpIHtcbiBcdFx0aWYoIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBuYW1lKSkge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBuYW1lLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZ2V0dGVyIH0pO1xuIFx0XHR9XG4gXHR9O1xuXG4gXHQvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSBmdW5jdGlvbihleHBvcnRzKSB7XG4gXHRcdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuIFx0XHR9XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG4gXHR9O1xuXG4gXHQvLyBjcmVhdGUgYSBmYWtlIG5hbWVzcGFjZSBvYmplY3RcbiBcdC8vIG1vZGUgJiAxOiB2YWx1ZSBpcyBhIG1vZHVsZSBpZCwgcmVxdWlyZSBpdFxuIFx0Ly8gbW9kZSAmIDI6IG1lcmdlIGFsbCBwcm9wZXJ0aWVzIG9mIHZhbHVlIGludG8gdGhlIG5zXG4gXHQvLyBtb2RlICYgNDogcmV0dXJuIHZhbHVlIHdoZW4gYWxyZWFkeSBucyBvYmplY3RcbiBcdC8vIG1vZGUgJiA4fDE6IGJlaGF2ZSBsaWtlIHJlcXVpcmVcbiBcdF9fd2VicGFja19yZXF1aXJlX18udCA9IGZ1bmN0aW9uKHZhbHVlLCBtb2RlKSB7XG4gXHRcdGlmKG1vZGUgJiAxKSB2YWx1ZSA9IF9fd2VicGFja19yZXF1aXJlX18odmFsdWUpO1xuIFx0XHRpZihtb2RlICYgOCkgcmV0dXJuIHZhbHVlO1xuIFx0XHRpZigobW9kZSAmIDQpICYmIHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgdmFsdWUgJiYgdmFsdWUuX19lc01vZHVsZSkgcmV0dXJuIHZhbHVlO1xuIFx0XHR2YXIgbnMgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIobnMpO1xuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkobnMsICdkZWZhdWx0JywgeyBlbnVtZXJhYmxlOiB0cnVlLCB2YWx1ZTogdmFsdWUgfSk7XG4gXHRcdGlmKG1vZGUgJiAyICYmIHR5cGVvZiB2YWx1ZSAhPSAnc3RyaW5nJykgZm9yKHZhciBrZXkgaW4gdmFsdWUpIF9fd2VicGFja19yZXF1aXJlX18uZChucywga2V5LCBmdW5jdGlvbihrZXkpIHsgcmV0dXJuIHZhbHVlW2tleV07IH0uYmluZChudWxsLCBrZXkpKTtcbiBcdFx0cmV0dXJuIG5zO1xuIFx0fTtcblxuIFx0Ly8gZ2V0RGVmYXVsdEV4cG9ydCBmdW5jdGlvbiBmb3IgY29tcGF0aWJpbGl0eSB3aXRoIG5vbi1oYXJtb255IG1vZHVsZXNcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubiA9IGZ1bmN0aW9uKG1vZHVsZSkge1xuIFx0XHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cbiBcdFx0XHRmdW5jdGlvbiBnZXREZWZhdWx0KCkgeyByZXR1cm4gbW9kdWxlWydkZWZhdWx0J107IH0gOlxuIFx0XHRcdGZ1bmN0aW9uIGdldE1vZHVsZUV4cG9ydHMoKSB7IHJldHVybiBtb2R1bGU7IH07XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18uZChnZXR0ZXIsICdhJywgZ2V0dGVyKTtcbiBcdFx0cmV0dXJuIGdldHRlcjtcbiBcdH07XG5cbiBcdC8vIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbFxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5vID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0eSkgeyByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iamVjdCwgcHJvcGVydHkpOyB9O1xuXG4gXHQvLyBfX3dlYnBhY2tfcHVibGljX3BhdGhfX1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjtcblxuXG4gXHQvLyBMb2FkIGVudHJ5IG1vZHVsZSBhbmQgcmV0dXJuIGV4cG9ydHNcbiBcdHJldHVybiBfX3dlYnBhY2tfcmVxdWlyZV9fKF9fd2VicGFja19yZXF1aXJlX18ucyA9IDkpO1xuIiwiJCgnLmN1c3RvbS1jYXJ0LWNydicpLmNsaWNrKGZ1bmN0aW9uKCkge1xyXG4gICAgJCh0aGlzKS5zaWJsaW5ncygnaW5wdXQ6Y2hlY2tib3gnKS5wcm9wKCdjaGVja2VkJywgZmFsc2UpO1xyXG59KTtcclxuXHJcblxyXG4vL29sZCBhamF4IGNvZGUsIEtFRVAgRk9SIExBVEVSXHJcbi8vbWFpbiBidXR0b24gb24gY2xpY2tcclxuLy9hZnRlciB0aGlzIHdpbGxcclxuLyokKGRvY3VtZW50KS5vbignY2xpY2snLCAnI21haW5fYWRkX3RvX2NhcnRfcGlsbG93JywgZnVuY3Rpb24oZSl7XHJcbiAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcclxuICAgIHZhciB1cmwgPSAkKFwiI21haW5fYWRkX3RvX2NhcnRfcGlsbG93XCIpLmF0dHIoXCJocmVmXCIpO1xyXG4gICAgJCgnI2xvYWRlcl9wcm90ZWN0b3InKS5zaG93KCk7XHJcblxyXG4gICAgLy9hamF4IGFkZCBvbiBjbGljayBhbmQgcmVsb2FkIHRoZSBidXR0b25cclxuICAgICQuYWpheCh7XHJcbiAgICAgICAgdHlwZTogJ0dFVCcsXHJcbiAgICAgICAgdXJsOiAgdXJsLFxyXG4gICAgICAgIGNvbXBsZXRlOiBmdW5jdGlvbih0ZXh0KSB7XHJcbiAgICAgICAgICAvL3Nob3cgc3VjY2VzcyBtZXNzYWdlXHJcbiAgICAgICAgICAkKFwiI3N1Y2Nlc3MtbWVzc2FnZVwiKS5jc3MoJ3Zpc2liaWxpdHknLCd2aXNpYmxlJykuaGlkZSgpLnNob3coXCJzbGlkZVwiLCB7IGRpcmVjdGlvbjogXCJsZWZ0XCIgfSwgMTUwMCk7XHJcbiAgICAgICAgICAvL3JlbG9hZHMgdGhlIGRpdiBmcm9tIHRoZSBwYWdlIGJhY2sgaW50byB0aGUgZGl2LCB0aGVuIHJlbW92ZXMgdGhlIHBhcmVudCwgd2hpY2ggaXMgdGhlIG9sZCBkaXZcclxuICAgICAgICAgICQoXCIjMXBpbGxvd1wiKS5wcm9wKFwiY2hlY2tlZFwiLCB0cnVlKTtcclxuICAgICAgICAgIFxyXG4gICAgICAgICAgICQoXCIjbWFpbl9hZGRfdG9fY2FydFwiKS5sb2FkKHdpbmRvdy5sb2NhdGlvbi5ocmVmICsgXCIgI21haW5fYWRkX3RvX2NhcnRcIiwgZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgICAgICAgICAkKHRoaXMpLmNoaWxkcmVuKCc6Zmlyc3QnKS51bndyYXAoKTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgJChcIi5jYXJ0Y29udGVudHNcIikubG9hZCh3aW5kb3cubG9jYXRpb24uaHJlZiArIFwiIC5jYXJ0Y29udGVudHNcIiwgZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgICAgICAgICQodGhpcykuY2hpbGRyZW4oJzpmaXJzdCcpLnVud3JhcCgpO1xyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG59KTsqL1xyXG5cclxudmFyIHRvdGFsUHJpY2UgO1xyXG52YXIgbWFpbklkID0gNTY0MDEgO1xyXG52YXIgYmFzZVByaWNlID0gODU7XHJcblxyXG5mdW5jdGlvbiBnZW5lcmF0ZUxpbmtzKG9iaikge1xyXG4gICAgdmFyIGRwcmljZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcHJpY2UnKTtcclxuICAgIC8vZ2V0IHZhbHVlIGZyb20gaW5wdXQgbnVtYmVyIGZpZWxkXHJcbiAgICB2YXIgcXR5ID0gJChcIiNwaWxsb3ctaW5wdXRcIikudmFsKCk7XHJcbiAgICAvL3NldCBwcmljZVxyXG4gICAgdmFyIG5wcmljZSA9IHF0eSAqIGJhc2VQcmljZSA7XHJcbiAgICAvL3NldCBwcmljZSBpbiBVSVxyXG4gICAgZHByaWNlLmlubmVySFRNTCA9IFwiJFwiICsgbnByaWNlO1xyXG4gICAgc2V0QWZmaXJtKG5wcmljZSArIFwiMDBcIik7XHJcbiAgICAvL3NldCBhbGwgdGhlIGF0dHJpYnV0ZXMgZm9yIGFqYXgganVzdCBpbiBjYXNlXHJcbiAgIC8vICQoXCIjbWFpbl9hZGRfdG9fY2FydF9waWxsb3dcIikuYXR0ciggXCJkYXRhLXByb2R1Y3RfaWRcIiwgbWFpbklkICkgO1xyXG4gICAvLyAkKFwiI21haW5fYWRkX3RvX2NhcnRfcGlsbG93XCIpLmF0dHIoIFwiZGF0YS1xdWFudGl0eVwiLCBzZWx2YWwxICkgO1xyXG4gICAvLyAkKFwiI21haW5fYWRkX3RvX2NhcnRfcGlsbG93XCIpLmF0dHIoXCJocmVmXCIsIFwiLz9hZGQtdG8tY2FydD1cIittYWluSWQrXCImcXVhbnRpdHk9XCIrc2VsdmFsMSk7XHJcblxyXG4gICAgLy9jaGFuZ2UgdGhlIHNob3AgbGluayBkeW5hbWljYWxseVxyXG4gICAgdmFyIGxpbmtzQ29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xpbmtzQ29udGFpbmVyJyk7XHJcbiAgICBsaW5rc0NvbnRhaW5lci5pbm5lckhUTUwgPSAnPGEgY2xhc3M9XCJjdGEtYnRuXCIgcmVsPVwibm9mb2xsb3dcIiBzdHlsZT1cImRpc3BsYXk6IGJsb2NrICFpbXBvcnRhbnQ7XCIgaWQ9XCJtYWluX2FkZF90b19jYXJ0X3BpbGxvd1wiIGhyZWY9XCIvY2hlY2tvdXQvP2ZpbGxfY2FydD0nK3F0eSsneCcrbWFpbklkKydcIiBzdHlsZT1cInRleHQtZGVjb3JhdGlvbjogbm9uZSAhaW1wb3J0YW50O1wiPkFkZCB0byBDYXJ0PC9hPic7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIHNldEFmZmlybSggZF8gKSB7XHJcbiAgICAkKFwiLmFmZmlybS1hcy1sb3ctYXNcIikuYXR0cihcImRhdGEtYW1vdW50XCIsIGRfKTsgICAgXHJcbiAgICAkKCcuYWZmaXJtLWFzLWxvdy1hcycpLmRhdGEoJ2Ftb3VudCcsIGRfKTsgIFxyXG4gICAgLy91cGRhdGUgdWlcclxuICAgIGFmZmlybS51aS5yZWZyZXNoKCk7ICAgICAgIFxyXG59XHJcblxyXG4vL2NoYW5naW5nIHF1YW50aXR5IGJ1dHRvbnNcclxuJChkb2N1bWVudCkucmVhZHkoZnVuY3Rpb24oKXtcclxuICAgICAkKCBcIiNnYl92czIgYXJ0aWNsZSB1bFwiICkub24oIFwiY2xpY2tcIiwgXCJsaVwiLCBmdW5jdGlvbigpIHtcclxuICAgIHZhciBwb3MgPSAkKHRoaXMpLmluZGV4KCkrMjtcclxuICAgICQoXCIjZ2JfdnMyIGFydGljbGUgdHJcIikuZmluZCgndGQ6bm90KDplcSgwKSknKS5oaWRlKCk7XHJcbiAgICAkKCcjZ2JfdnMyIGFydGljbGUgdGQ6bnRoLWNoaWxkKCcrcG9zKycpJykuY3NzKCdkaXNwbGF5JywndGFibGUtY2VsbCcpO1xyXG4gICAgJChcIiNnYl92czIgYXJ0aWNsZSB0clwiKS5maW5kKCd0aDpub3QoOmVxKDApKScpLmhpZGUoKTtcclxuICAgICQoJyNnYl92czIgYXJ0aWNsZSBsaScpLnJlbW92ZUNsYXNzKCdhY3RpdmUnKTtcclxuICAgICQodGhpcykuYWRkQ2xhc3MoJ2FjdGl2ZScpO1xyXG4gIH0pO1xyXG5cclxuICAgICQoIFwiI2diX3ZzMiBhcnRpY2xlOm50aC1vZi10eXBlKDIpIHVsXCIgKS5vbiggXCJjbGlja1wiLCBcImxpXCIsIGZ1bmN0aW9uKCkge1xyXG4gICAgdmFyIHBvcyA9ICQodGhpcykuaW5kZXgoKSsyO1xyXG4gICAgJChcIiNnYl92czIgYXJ0aWNsZTpudGgtb2YtdHlwZSgyKSB0clwiKS5maW5kKCd0ZDpub3QoOmVxKDApKScpLmhpZGUoKTtcclxuICAgICQoJyNnYl92czIgYXJ0aWNsZTpudGgtb2YtdHlwZSgyKSB0ZDpudGgtY2hpbGQoJytwb3MrJyknKS5jc3MoJ2Rpc3BsYXknLCd0YWJsZS1jZWxsJyk7XHJcbiAgICAkKFwiI2diX3ZzMiBhcnRpY2xlOm50aC1vZi10eXBlKDIpIHRyXCIpLmZpbmQoJ3RoOm5vdCg6ZXEoMCkpJykuaGlkZSgpO1xyXG4gICAgJCgnI2diX3ZzMiBhcnRpY2xlOm50aC1vZi10eXBlKDIpIGxpJykucmVtb3ZlQ2xhc3MoJ2FjdGl2ZScpO1xyXG4gICAgJCh0aGlzKS5hZGRDbGFzcygnYWN0aXZlJyk7XHJcbiAgfSk7XHJcblxyXG4gICAgJCggXCIjdWx0LWNvbWZvcnQgYXJ0aWNsZSB1bFwiICkub24oIFwiY2xpY2tcIiwgXCJsaVwiLCBmdW5jdGlvbigpIHtcclxuICAgIHZhciBwb3MgPSAkKHRoaXMpLmluZGV4KCkrMjtcclxuICAgICQoXCIjdWx0LWNvbWZvcnQgYXJ0aWNsZSB0clwiKS5maW5kKCd0ZDpub3QoOmVxKDApKScpLmhpZGUoKTtcclxuICAgICQoJyN1bHQtY29tZm9ydCBhcnRpY2xlIHRkOm50aC1jaGlsZCgnK3BvcysnKScpLmNzcygnZGlzcGxheScsJ3RhYmxlLWNlbGwnKTtcclxuICAgICQoXCIjdWx0LWNvbWZvcnQgYXJ0aWNsZSB0clwiKS5maW5kKCd0aDpub3QoOmVxKDApKScpLmhpZGUoKTtcclxuICAgICQoJyN1bHQtY29tZm9ydCBhcnRpY2xlIGxpJykucmVtb3ZlQ2xhc3MoJ2FjdGl2ZScpO1xyXG4gICAgJCh0aGlzKS5hZGRDbGFzcygnYWN0aXZlJyk7XHJcbiAgfSk7XHJcblxyXG4gIC8vIEluaXRpYWxpemUgdGhlIG1lZGlhIHF1ZXJ5XHJcbiAgICB2YXIgbWVkaWFRdWVyeSA9IHdpbmRvdy5tYXRjaE1lZGlhKCcobWluLXdpZHRoOiA2NDBweCknKTtcclxuICAgIFxyXG4gICAgLy8gQWRkIGEgbGlzdGVuIGV2ZW50XHJcbiAgICBtZWRpYVF1ZXJ5LmFkZExpc3RlbmVyKGRvU29tZXRoaW5nKTtcclxuICAgIFxyXG4gICAgLy8gRnVuY3Rpb24gdG8gZG8gc29tZXRoaW5nIHdpdGggdGhlIG1lZGlhIHF1ZXJ5XHJcbiAgICBmdW5jdGlvbiBkb1NvbWV0aGluZyhtZWRpYVF1ZXJ5KVxyXG4gICAgeyAgICBcclxuICAgICAgaWYgKG1lZGlhUXVlcnkubWF0Y2hlcylcclxuICAgICAge1xyXG4gICAgICAgICQoJy5zZXAnKS5hdHRyKCdjb2xzcGFuJyw1KTtcclxuICAgICAgfSBcclxuICAgICAgZWxzZSBcclxuICAgICAge1xyXG4gICAgICAgICQoJy5zZXAnKS5hdHRyKCdjb2xzcGFuJywyKTtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gICBcclxuICAgIC8vIE9uIGxvYWRcclxuICAgIGRvU29tZXRoaW5nKG1lZGlhUXVlcnkpO1xyXG5cclxuXHJcblxyXG4gICAgXHJcbiAgICAkKCdbZGF0YS10b2dnbGU9XCJ0b29sdGlwXCJdJykudG9vbHRpcCgpOyAgIFxyXG5cclxuICAgICQoJyNvcHRpb25zJykuZWFjaChmdW5jdGlvbigpIHtcclxuICAgICAgICB2YXIgc3Bpbm5lciA9IGpRdWVyeSh0aGlzKSxcclxuICAgICAgICBpbnB1dCA9IHNwaW5uZXIuZmluZCgnaW5wdXRbdHlwZT1cIm51bWJlclwiXScpLFxyXG4gICAgICAgIGJ0blVwID0gc3Bpbm5lci5maW5kKCcjaW5jcmVhc2UnKSxcclxuICAgICAgICBidG5Eb3duID0gc3Bpbm5lci5maW5kKCcjZGVjcmVhc2UnKSxcclxuICAgICAgICBtaW4gPSBpbnB1dC5hdHRyKCdtaW4nKSxcclxuICAgICAgICBtYXggPSBpbnB1dC5hdHRyKCdtYXgnKTtcclxuXHJcbiAgICAgIGJ0blVwLmNsaWNrKGZ1bmN0aW9uKCkge1xyXG4gICAgICAgIHZhciBvbGRWYWx1ZSA9IHBhcnNlRmxvYXQoaW5wdXQudmFsKCkpO1xyXG4gICAgICAgIGlmIChvbGRWYWx1ZSA+PSBtYXgpIHtcclxuICAgICAgICAgIHZhciBuZXdWYWwgPSBvbGRWYWx1ZTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgdmFyIG5ld1ZhbCA9IG9sZFZhbHVlICsgMTtcclxuICAgICAgICB9XHJcbiAgICAgICAgc3Bpbm5lci5maW5kKFwiaW5wdXRcIikudmFsKG5ld1ZhbCk7XHJcbiAgICAgICAgc3Bpbm5lci5maW5kKFwiaW5wdXRcIikudHJpZ2dlcihcImNoYW5nZVwiKTtcclxuICAgICAgfSk7XHJcblxyXG4gICAgICBidG5Eb3duLmNsaWNrKGZ1bmN0aW9uKCkge1xyXG4gICAgICAgIHZhciBvbGRWYWx1ZSA9IHBhcnNlRmxvYXQoaW5wdXQudmFsKCkpO1xyXG4gICAgICAgIGlmIChvbGRWYWx1ZSA8PSBtaW4pIHtcclxuICAgICAgICAgIHZhciBuZXdWYWwgPSBvbGRWYWx1ZTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgdmFyIG5ld1ZhbCA9IG9sZFZhbHVlIC0gMTtcclxuICAgICAgICB9XHJcbiAgICAgICAgc3Bpbm5lci5maW5kKFwiaW5wdXRcIikudmFsKG5ld1ZhbCk7XHJcbiAgICAgICAgc3Bpbm5lci5maW5kKFwiaW5wdXRcIikudHJpZ2dlcihcImNoYW5nZVwiKTtcclxuICAgICAgfSk7XHJcblxyXG4gICAgfSk7XHJcbn0pOyJdLCJzb3VyY2VSb290IjoiIn0=