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
/******/ 	return __webpack_require__(__webpack_require__.s = 6);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/faux-down.js":
/*!*****************************!*\
  !*** ./src/js/faux-down.js ***!
  \*****************************/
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
var mainId = 63191;
var basePrice = 85;
$('#pillow-amount').on('change click', function () {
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

/***/ 6:
/*!***********************************!*\
  !*** multi ./src/js/faux-down.js ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\faux-down.js */"./src/js/faux-down.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2ZhdXgtZG93bi5qcyJdLCJuYW1lcyI6WyIkIiwiY2xpY2siLCJzaWJsaW5ncyIsInByb3AiLCJ0b3RhbFByaWNlIiwibWFpbklkIiwiYmFzZVByaWNlIiwib24iLCJkcHJpY2UiLCJkb2N1bWVudCIsImdldEVsZW1lbnRCeUlkIiwicXR5IiwidmFsIiwibnByaWNlIiwiaW5uZXJIVE1MIiwic2V0QWZmaXJtIiwibGlua3NDb250YWluZXIiLCJkXyIsImF0dHIiLCJkYXRhIiwiYWZmaXJtIiwidWkiLCJyZWZyZXNoIiwicmVhZHkiLCJwb3MiLCJpbmRleCIsImZpbmQiLCJoaWRlIiwiY3NzIiwicmVtb3ZlQ2xhc3MiLCJhZGRDbGFzcyIsIm1lZGlhUXVlcnkiLCJ3aW5kb3ciLCJtYXRjaE1lZGlhIiwiYWRkTGlzdGVuZXIiLCJkb1NvbWV0aGluZyIsIm1hdGNoZXMiLCJ0b29sdGlwIiwiZWFjaCIsInNwaW5uZXIiLCJqUXVlcnkiLCJpbnB1dCIsImJ0blVwIiwiYnRuRG93biIsIm1pbiIsIm1heCIsIm9sZFZhbHVlIiwicGFyc2VGbG9hdCIsIm5ld1ZhbCIsInRyaWdnZXIiXSwibWFwcGluZ3MiOiI7QUFBQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7O0FBR0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGtEQUEwQyxnQ0FBZ0M7QUFDMUU7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxnRUFBd0Qsa0JBQWtCO0FBQzFFO0FBQ0EseURBQWlELGNBQWM7QUFDL0Q7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGlEQUF5QyxpQ0FBaUM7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LElBQUlELEdBQWhCLEVBQXFCO0FBQ25CLFlBQUlHLE1BQU0sR0FBR0YsUUFBYjtBQUNELE9BRkQsTUFFTztBQUNMLFlBQUlFLE1BQU0sR0FBR0YsUUFBUSxHQUFHLENBQXhCO0FBQ0Q7O0FBQ0RQLGFBQU8sQ0FBQ2IsSUFBUixDQUFhLE9BQWIsRUFBc0JkLEdBQXRCLENBQTBCb0MsTUFBMUI7QUFDQVQsYUFBTyxDQUFDYixJQUFSLENBQWEsT0FBYixFQUFzQnVCLE9BQXRCLENBQThCLFFBQTlCO0FBQ0QsS0FURDtBQVdBTixXQUFPLENBQUMxQyxLQUFSLENBQWMsWUFBVztBQUN2QixVQUFJNkMsUUFBUSxHQUFHQyxVQUFVLENBQUNOLEtBQUssQ0FBQzdCLEdBQU4sRUFBRCxDQUF6Qjs7QUFDQSxVQUFJa0MsUUFBUSxJQUFJRixHQUFoQixFQUFxQjtBQUNuQixZQUFJSSxNQUFNLEdBQUdGLFFBQWI7QUFDRCxPQUZELE1BRU87QUFDTCxZQUFJRSxNQUFNLEdBQUdGLFFBQVEsR0FBRyxDQUF4QjtBQUNEOztBQUNEUCxhQUFPLENBQUNiLElBQVIsQ0FBYSxPQUFiLEVBQXNCZCxHQUF0QixDQUEwQm9DLE1BQTFCO0FBQ0FULGFBQU8sQ0FBQ2IsSUFBUixDQUFhLE9BQWIsRUFBc0J1QixPQUF0QixDQUE4QixRQUE5QjtBQUNELEtBVEQ7QUFXRCxHQTlCRDtBQStCSCxDQXRGRCxFIiwiZmlsZSI6ImZhdXgtZG93bi5qcyIsInNvdXJjZXNDb250ZW50IjpbIiBcdC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSA2KTtcbiIsIiQoJy5jdXN0b20tY2FydC1jcnYnKS5jbGljayhmdW5jdGlvbigpIHtcclxuICAgICQodGhpcykuc2libGluZ3MoJ2lucHV0OmNoZWNrYm94JykucHJvcCgnY2hlY2tlZCcsIGZhbHNlKTtcclxufSk7XHJcblxyXG5cclxuLy9vbGQgYWpheCBjb2RlLCBLRUVQIEZPUiBMQVRFUlxyXG4vL21haW4gYnV0dG9uIG9uIGNsaWNrXHJcbi8vYWZ0ZXIgdGhpcyB3aWxsXHJcbi8qJChkb2N1bWVudCkub24oJ2NsaWNrJywgJyNtYWluX2FkZF90b19jYXJ0X3BpbGxvdycsIGZ1bmN0aW9uKGUpe1xyXG4gICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICB2YXIgdXJsID0gJChcIiNtYWluX2FkZF90b19jYXJ0X3BpbGxvd1wiKS5hdHRyKFwiaHJlZlwiKTtcclxuICAgICQoJyNsb2FkZXJfcHJvdGVjdG9yJykuc2hvdygpO1xyXG5cclxuICAgIC8vYWpheCBhZGQgb24gY2xpY2sgYW5kIHJlbG9hZCB0aGUgYnV0dG9uXHJcbiAgICAkLmFqYXgoe1xyXG4gICAgICAgIHR5cGU6ICdHRVQnLFxyXG4gICAgICAgIHVybDogIHVybCxcclxuICAgICAgICBjb21wbGV0ZTogZnVuY3Rpb24odGV4dCkge1xyXG4gICAgICAgICAgLy9zaG93IHN1Y2Nlc3MgbWVzc2FnZVxyXG4gICAgICAgICAgJChcIiNzdWNjZXNzLW1lc3NhZ2VcIikuY3NzKCd2aXNpYmlsaXR5JywndmlzaWJsZScpLmhpZGUoKS5zaG93KFwic2xpZGVcIiwgeyBkaXJlY3Rpb246IFwibGVmdFwiIH0sIDE1MDApO1xyXG4gICAgICAgICAgLy9yZWxvYWRzIHRoZSBkaXYgZnJvbSB0aGUgcGFnZSBiYWNrIGludG8gdGhlIGRpdiwgdGhlbiByZW1vdmVzIHRoZSBwYXJlbnQsIHdoaWNoIGlzIHRoZSBvbGQgZGl2XHJcbiAgICAgICAgICAkKFwiIzFwaWxsb3dcIikucHJvcChcImNoZWNrZWRcIiwgdHJ1ZSk7XHJcblxyXG4gICAgICAgICAgICQoXCIjbWFpbl9hZGRfdG9fY2FydFwiKS5sb2FkKHdpbmRvdy5sb2NhdGlvbi5ocmVmICsgXCIgI21haW5fYWRkX3RvX2NhcnRcIiwgZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgICAgICAgICAkKHRoaXMpLmNoaWxkcmVuKCc6Zmlyc3QnKS51bndyYXAoKTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgJChcIi5jYXJ0Y29udGVudHNcIikubG9hZCh3aW5kb3cubG9jYXRpb24uaHJlZiArIFwiIC5jYXJ0Y29udGVudHNcIiwgZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgICAgICAgICQodGhpcykuY2hpbGRyZW4oJzpmaXJzdCcpLnVud3JhcCgpO1xyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG59KTsqL1xyXG5cclxudmFyIHRvdGFsUHJpY2UgO1xyXG52YXIgbWFpbklkID0gNjMxOTEgO1xyXG52YXIgYmFzZVByaWNlID0gODU7XHJcblxyXG4kKCcjcGlsbG93LWFtb3VudCcpLm9uKCdjaGFuZ2UgY2xpY2snLCBmdW5jdGlvbigpe1xyXG5cclxuICAgIHZhciBkcHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHByaWNlJyk7XHJcbiAgICAvL2dldCB2YWx1ZSBmcm9tIGlucHV0IG51bWJlciBmaWVsZFxyXG4gICAgdmFyIHF0eSA9ICQoXCIjcGlsbG93LWlucHV0XCIpLnZhbCgpO1xyXG4gICAgLy9zZXQgcHJpY2VcclxuICAgIHZhciBucHJpY2UgPSBxdHkgKiBiYXNlUHJpY2UgO1xyXG4gICAgLy9zZXQgcHJpY2UgaW4gVUlcclxuICAgIGRwcmljZS5pbm5lckhUTUwgPSBcIiRcIiArIG5wcmljZTtcclxuICAgIHNldEFmZmlybShucHJpY2UgKyBcIjAwXCIpO1xyXG4gICAgLy9zZXQgYWxsIHRoZSBhdHRyaWJ1dGVzIGZvciBhamF4IGp1c3QgaW4gY2FzZVxyXG4gICAvLyAkKFwiI21haW5fYWRkX3RvX2NhcnRfcGlsbG93XCIpLmF0dHIoIFwiZGF0YS1wcm9kdWN0X2lkXCIsIG1haW5JZCApIDtcclxuICAgLy8gJChcIiNtYWluX2FkZF90b19jYXJ0X3BpbGxvd1wiKS5hdHRyKCBcImRhdGEtcXVhbnRpdHlcIiwgc2VsdmFsMSApIDtcclxuICAgLy8gJChcIiNtYWluX2FkZF90b19jYXJ0X3BpbGxvd1wiKS5hdHRyKFwiaHJlZlwiLCBcIi8/YWRkLXRvLWNhcnQ9XCIrbWFpbklkK1wiJnF1YW50aXR5PVwiK3NlbHZhbDEpO1xyXG5cclxuICAgIC8vY2hhbmdlIHRoZSBzaG9wIGxpbmsgZHluYW1pY2FsbHlcclxuICAgIHZhciBsaW5rc0NvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsaW5rc0NvbnRhaW5lcicpO1xyXG4gICAgbGlua3NDb250YWluZXIuaW5uZXJIVE1MID0gJzxhIGNsYXNzPVwiY3RhLWJ0blwiIHJlbD1cIm5vZm9sbG93XCIgc3R5bGU9XCJkaXNwbGF5OiBibG9jayAhaW1wb3J0YW50O1wiIGlkPVwibWFpbl9hZGRfdG9fY2FydF9waWxsb3dcIiBocmVmPVwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9JytxdHkrJ3gnK21haW5JZCsnXCIgc3R5bGU9XCJ0ZXh0LWRlY29yYXRpb246IG5vbmUgIWltcG9ydGFudDtcIj5BZGQgdG8gQ2FydDwvYT4nO1xyXG59KTtcclxuXHJcbmZ1bmN0aW9uIHNldEFmZmlybSggZF8gKSB7XHJcbiAgICAkKFwiLmFmZmlybS1hcy1sb3ctYXNcIikuYXR0cihcImRhdGEtYW1vdW50XCIsIGRfKTtcclxuICAgICQoJy5hZmZpcm0tYXMtbG93LWFzJykuZGF0YSgnYW1vdW50JywgZF8pO1xyXG4gICAgLy91cGRhdGUgdWlcclxuICAgIGFmZmlybS51aS5yZWZyZXNoKCk7XHJcbn1cclxuXHJcbi8vY2hhbmdpbmcgcXVhbnRpdHkgYnV0dG9uc1xyXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbigpe1xyXG4gICAgICQoIFwiI2diX3ZzMiBhcnRpY2xlIHVsXCIgKS5vbiggXCJjbGlja1wiLCBcImxpXCIsIGZ1bmN0aW9uKCkge1xyXG4gICAgdmFyIHBvcyA9ICQodGhpcykuaW5kZXgoKSsyO1xyXG4gICAgJChcIiNnYl92czIgYXJ0aWNsZSB0clwiKS5maW5kKCd0ZDpub3QoOmVxKDApKScpLmhpZGUoKTtcclxuICAgICQoJyNnYl92czIgYXJ0aWNsZSB0ZDpudGgtY2hpbGQoJytwb3MrJyknKS5jc3MoJ2Rpc3BsYXknLCd0YWJsZS1jZWxsJyk7XHJcbiAgICAkKFwiI2diX3ZzMiBhcnRpY2xlIHRyXCIpLmZpbmQoJ3RoOm5vdCg6ZXEoMCkpJykuaGlkZSgpO1xyXG4gICAgJCgnI2diX3ZzMiBhcnRpY2xlIGxpJykucmVtb3ZlQ2xhc3MoJ2FjdGl2ZScpO1xyXG4gICAgJCh0aGlzKS5hZGRDbGFzcygnYWN0aXZlJyk7XHJcbiAgfSk7XHJcblxyXG4gICAgJCggXCIjZ2JfdnMyIGFydGljbGU6bnRoLW9mLXR5cGUoMikgdWxcIiApLm9uKCBcImNsaWNrXCIsIFwibGlcIiwgZnVuY3Rpb24oKSB7XHJcbiAgICB2YXIgcG9zID0gJCh0aGlzKS5pbmRleCgpKzI7XHJcbiAgICAkKFwiI2diX3ZzMiBhcnRpY2xlOm50aC1vZi10eXBlKDIpIHRyXCIpLmZpbmQoJ3RkOm5vdCg6ZXEoMCkpJykuaGlkZSgpO1xyXG4gICAgJCgnI2diX3ZzMiBhcnRpY2xlOm50aC1vZi10eXBlKDIpIHRkOm50aC1jaGlsZCgnK3BvcysnKScpLmNzcygnZGlzcGxheScsJ3RhYmxlLWNlbGwnKTtcclxuICAgICQoXCIjZ2JfdnMyIGFydGljbGU6bnRoLW9mLXR5cGUoMikgdHJcIikuZmluZCgndGg6bm90KDplcSgwKSknKS5oaWRlKCk7XHJcbiAgICAkKCcjZ2JfdnMyIGFydGljbGU6bnRoLW9mLXR5cGUoMikgbGknKS5yZW1vdmVDbGFzcygnYWN0aXZlJyk7XHJcbiAgICAkKHRoaXMpLmFkZENsYXNzKCdhY3RpdmUnKTtcclxuICB9KTtcclxuXHJcbiAgICAkKCBcIiN1bHQtY29tZm9ydCBhcnRpY2xlIHVsXCIgKS5vbiggXCJjbGlja1wiLCBcImxpXCIsIGZ1bmN0aW9uKCkge1xyXG4gICAgdmFyIHBvcyA9ICQodGhpcykuaW5kZXgoKSsyO1xyXG4gICAgJChcIiN1bHQtY29tZm9ydCBhcnRpY2xlIHRyXCIpLmZpbmQoJ3RkOm5vdCg6ZXEoMCkpJykuaGlkZSgpO1xyXG4gICAgJCgnI3VsdC1jb21mb3J0IGFydGljbGUgdGQ6bnRoLWNoaWxkKCcrcG9zKycpJykuY3NzKCdkaXNwbGF5JywndGFibGUtY2VsbCcpO1xyXG4gICAgJChcIiN1bHQtY29tZm9ydCBhcnRpY2xlIHRyXCIpLmZpbmQoJ3RoOm5vdCg6ZXEoMCkpJykuaGlkZSgpO1xyXG4gICAgJCgnI3VsdC1jb21mb3J0IGFydGljbGUgbGknKS5yZW1vdmVDbGFzcygnYWN0aXZlJyk7XHJcbiAgICAkKHRoaXMpLmFkZENsYXNzKCdhY3RpdmUnKTtcclxuICB9KTtcclxuXHJcbiAgLy8gSW5pdGlhbGl6ZSB0aGUgbWVkaWEgcXVlcnlcclxuICAgIHZhciBtZWRpYVF1ZXJ5ID0gd2luZG93Lm1hdGNoTWVkaWEoJyhtaW4td2lkdGg6IDY0MHB4KScpO1xyXG5cclxuICAgIC8vIEFkZCBhIGxpc3RlbiBldmVudFxyXG4gICAgbWVkaWFRdWVyeS5hZGRMaXN0ZW5lcihkb1NvbWV0aGluZyk7XHJcblxyXG4gICAgLy8gRnVuY3Rpb24gdG8gZG8gc29tZXRoaW5nIHdpdGggdGhlIG1lZGlhIHF1ZXJ5XHJcbiAgICBmdW5jdGlvbiBkb1NvbWV0aGluZyhtZWRpYVF1ZXJ5KVxyXG4gICAge1xyXG4gICAgICBpZiAobWVkaWFRdWVyeS5tYXRjaGVzKVxyXG4gICAgICB7XHJcbiAgICAgICAgJCgnLnNlcCcpLmF0dHIoJ2NvbHNwYW4nLDUpO1xyXG4gICAgICB9XHJcbiAgICAgIGVsc2VcclxuICAgICAge1xyXG4gICAgICAgICQoJy5zZXAnKS5hdHRyKCdjb2xzcGFuJywyKTtcclxuICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC8vIE9uIGxvYWRcclxuICAgIGRvU29tZXRoaW5nKG1lZGlhUXVlcnkpO1xyXG5cclxuXHJcblxyXG5cclxuICAgICQoJ1tkYXRhLXRvZ2dsZT1cInRvb2x0aXBcIl0nKS50b29sdGlwKCk7XHJcblxyXG4gICAgJCgnI29wdGlvbnMnKS5lYWNoKGZ1bmN0aW9uKCkge1xyXG4gICAgICAgIHZhciBzcGlubmVyID0galF1ZXJ5KHRoaXMpLFxyXG4gICAgICAgIGlucHV0ID0gc3Bpbm5lci5maW5kKCdpbnB1dFt0eXBlPVwibnVtYmVyXCJdJyksXHJcbiAgICAgICAgYnRuVXAgPSBzcGlubmVyLmZpbmQoJyNpbmNyZWFzZScpLFxyXG4gICAgICAgIGJ0bkRvd24gPSBzcGlubmVyLmZpbmQoJyNkZWNyZWFzZScpLFxyXG4gICAgICAgIG1pbiA9IGlucHV0LmF0dHIoJ21pbicpLFxyXG4gICAgICAgIG1heCA9IGlucHV0LmF0dHIoJ21heCcpO1xyXG5cclxuICAgICAgYnRuVXAuY2xpY2soZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgdmFyIG9sZFZhbHVlID0gcGFyc2VGbG9hdChpbnB1dC52YWwoKSk7XHJcbiAgICAgICAgaWYgKG9sZFZhbHVlID49IG1heCkge1xyXG4gICAgICAgICAgdmFyIG5ld1ZhbCA9IG9sZFZhbHVlO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICB2YXIgbmV3VmFsID0gb2xkVmFsdWUgKyAxO1xyXG4gICAgICAgIH1cclxuICAgICAgICBzcGlubmVyLmZpbmQoXCJpbnB1dFwiKS52YWwobmV3VmFsKTtcclxuICAgICAgICBzcGlubmVyLmZpbmQoXCJpbnB1dFwiKS50cmlnZ2VyKFwiY2hhbmdlXCIpO1xyXG4gICAgICB9KTtcclxuXHJcbiAgICAgIGJ0bkRvd24uY2xpY2soZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgdmFyIG9sZFZhbHVlID0gcGFyc2VGbG9hdChpbnB1dC52YWwoKSk7XHJcbiAgICAgICAgaWYgKG9sZFZhbHVlIDw9IG1pbikge1xyXG4gICAgICAgICAgdmFyIG5ld1ZhbCA9IG9sZFZhbHVlO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICB2YXIgbmV3VmFsID0gb2xkVmFsdWUgLSAxO1xyXG4gICAgICAgIH1cclxuICAgICAgICBzcGlubmVyLmZpbmQoXCJpbnB1dFwiKS52YWwobmV3VmFsKTtcclxuICAgICAgICBzcGlubmVyLmZpbmQoXCJpbnB1dFwiKS50cmlnZ2VyKFwiY2hhbmdlXCIpO1xyXG4gICAgICB9KTtcclxuXHJcbiAgICB9KTtcclxufSk7XHJcbiJdLCJzb3VyY2VSb290IjoiIn0=