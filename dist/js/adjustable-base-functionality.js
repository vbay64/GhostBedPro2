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
/******/ 	return __webpack_require__(__webpack_require__.s = 0);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/adjustable-base-functionality.js":
/*!*************************************************!*\
  !*** ./src/js/adjustable-base-functionality.js ***!
  \*************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

$(document).ready(function () {
  $("#warranty-label a").click(function () {
    if ($('#warranty').prop('checked')) {
      swal({
        title: "Add a Full 3-Year Extended Warranty",
        showCloseButton: true,
        // input: 'checkbox',
        html: '<p style="font-weight:400;">Every GhostBed Adjustable Power Base comes standard with full one year service repair coverage through its limited warranty (Parts, Labor & Freight).<br><br>For added protection, “<b>add an extended warranty</b>”, which provides <b><u>an additional 3 years of service</u></b> for your GhostBed Adjustable Power Base, fully covering repairing parts, labor and freight expenses.<br><br>Extended warranty <b><u>can only be added</u></b> at the time of purchase.<br><br><span id="w-price">$379</span> <span id="w-price-disc">$149</span></p>',
        inputPlaceholder: 'Add a Full 3-Year Extended Warranty',
        //imageUrl: 'https://www.ghostbed.com/wp-content/uploads/2017/10/pillow-feature-home.png',
        // imageWidth: 400,
        //imageHeight: 200,
        //allowOutsideClick: true,
        confirmButtonText: "Remove from Order" // imageAlt: 'Custom image'

      }).then(function (result) {
        if (result.value) {
          if ($('#warranty').is(':checked')) {
            $('#warranty').click();
            $('#warranty').prop('checked', false);
            swal({
              type: 'success',
              text: 'Item Removed!'
            });
          } else {
            console.log('modal was dismissed by ${result.dismiss}');
          }
        }
      });
    } //if has not already been checked
    else {
        swal({
          title: "Add a Full 3-Year Extended Warranty",
          showCloseButton: true,
          // input: 'checkbox',
          html: '<p style="font-weight:400;">Every GhostBed Adjustable Power Base comes standard with full one year service repair coverage through its limited warranty (Parts, Labor & Freight).<br><br>For added protection, “<b>add an extended warranty</b>”, which provides <b><u>an additional 3 years of service</u></b> for your GhostBed Adjustable Power Base, fully covering repairing parts, labor and freight expenses.<br><br>Extended warranty <b><u>can only be added</u></b> at the time of purchase.<br><br><span id="w-price">$379</span> <span id="w-price-disc">$149</span></p>',
          inputPlaceholder: 'Add a Full 3-Year Extended Warranty',
          //imageUrl: 'https://www.ghostbed.com/wp-content/uploads/2017/10/pillow-feature-home.png',
          // imageWidth: 400,
          //imageHeight: 200,
          //allowOutsideClick: true,
          confirmButtonText: "Add to Order" // imageAlt: 'Custom image'

        }).then(function (result) {
          if (result.value) {
            if (!$('#warranty').is(':checked')) {
              $('#warranty').click();
              $('#warranty').prop('checked', true);
              swal({
                type: 'success',
                text: 'Added Successfully!'
              });
            } else {
              console.log('modal was dismissed by ${result.dismiss}');
            }
          }
        });
      }
  });
  $(".flickity-viewport, .carousel-inner, #myCarousel, .flickity-inner").on("click", function () {
    if ($(".iframe-design").css("display") != "none") {
      if ($("#video-div").attr("aria-selected") == "false") {
        $("#call-out").fadeIn();
      } else {
        $("#call-out").fadeOut();
      }
    } else if ($(".iframe-design").css("display") == "none") {
      $("#call-out").fadeIn();
    } else {
      $("#call-out").fadeIn();
    }
  });
  $("#video-close").on("click", function () {
    /*$("#the-iframe").load(window.location.href + " #the-iframe", function() {
    	$('#the-iframe').children(':first').unwrap();
    });*/
    $(this).fadeOut();
    $("#the-iframe").attr("src", "https://player.vimeo.com/video/334687132");
    $(".iframe-design").fadeOut();
    $("#play-button-luxe").fadeIn();
    $('#watch-video-icon').css('pointer-events', 'auto');
    $('#watch-video-icon').css('cursor', 'pointer');
    $("#call-out").fadeIn();
  });
  $("#play-button-luxe, #watch-video-icon").on("click", function (ev) {
    $('#watch-video-icon').css('pointer-events', 'none');
    $('#watch-video-icon').css('cursor', 'auto');
    $("#play-button-luxe").fadeOut();
    $("#video-close").fadeIn();
    $("#the-iframe").attr("src", $("#the-iframe").attr("src").concat("?autoplay=1"));
    $("#call-out").fadeOut();
    $(".iframe-design").fadeIn();
    ev.preventDefault();
  });
  $("#info-wrap .col-md-4").on("click", function () {
    $("#info-wrap .col-md-4 p").removeClass("selected");
    $(this).find("p").addClass("selected");
    var section = $(this).attr("for"); //hide all of them first

    $("#specs-content, #pricing-content, #remote-content").css("display", "none"); //display the one that was clicked

    $("#" + section).fadeIn();
  }); //ADD TO CART CALCULATIONS

  $(".mattress-size, #warranty").on("change", function () {
    var id = $(".mattress-size").val();
    var price;
    var dimensions;
    var warranty = "";
    var strike = 0;
    var discount = 200;

    if (id == "175") {
      price = Number($("#twn-price").text());
      dimensions = "Twin Size " + $("#twn-d").text();
      strike = 999;

      if ($('#warranty').is(':checked')) {
        warranty = 184;
        price += 149;
      }
    } else if (id == "177") {
      price = Number($("#qnn-price").text());
      dimensions = "Queen Size " + $("#qnn-d").text();
      strike = 1199;

      if ($('#warranty').is(':checked')) {
        warranty = 178;
        price += 149;
      }
    } else if (id == "2x175") {
      price = Number($("#kng-price").text());
      dimensions = "Split King Size " + $("#kng-d").text();
      strike = 1998;
      discount = 400;

      if ($('#warranty').is(':checked')) {
        warranty = 178;
        price += 149;
      }
    }

    $('#dprice').html('$' + price);
    $('#dprice-linethru').html('$' + strike);
    $('#size-dimensions').text(dimensions);
    $("#discount").html('($' + discount + ' OFF)');
    $("#main_add_to_cart_adj").attr("href", "/checkout/?fill_cart=" + id + "," + warranty);
    $(".affirm-as-low-as").attr("data-amount", price + "00");

    if (price <= '1000') {
      $(".affirm-as-low-as").attr("data-promo-id", "promo_set_pq_1");
    } else if (price <= '1500') {
      $(".affirm-as-low-as").attr("data-promo-id", "promo_set_pq_2");
    } else if (price <= '2450') {
      $(".affirm-as-low-as").attr("data-promo-id", "promo_set_pq_3");
    } else if (price > '2451') {
      $(".affirm-as-low-as").attr("data-promo-id", "promo_set_pq_4");
    } //refresh the UI


    affirm.ui.refresh();
  });
});

/***/ }),

/***/ 0:
/*!*******************************************************!*\
  !*** multi ./src/js/adjustable-base-functionality.js ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\adjustable-base-functionality.js */"./src/js/adjustable-base-functionality.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2FkanVzdGFibGUtYmFzZS1mdW5jdGlvbmFsaXR5LmpzIl0sIm5hbWVzIjpbIiQiLCJkb2N1bWVudCIsInJlYWR5IiwiY2xpY2siLCJwcm9wIiwic3dhbCIsInRpdGxlIiwic2hvd0Nsb3NlQnV0dG9uIiwiaHRtbCIsImlucHV0UGxhY2Vob2xkZXIiLCJjb25maXJtQnV0dG9uVGV4dCIsInRoZW4iLCJyZXN1bHQiLCJ2YWx1ZSIsImlzIiwidHlwZSIsInRleHQiLCJjb25zb2xlIiwibG9nIiwib24iLCJjc3MiLCJhdHRyIiwiZmFkZUluIiwiZmFkZU91dCIsImV2IiwiY29uY2F0IiwicHJldmVudERlZmF1bHQiLCJyZW1vdmVDbGFzcyIsImZpbmQiLCJhZGRDbGFzcyIsInNlY3Rpb24iLCJpZCIsInZhbCIsInByaWNlIiwiZGltZW5zaW9ucyIsIndhcnJhbnR5Iiwic3RyaWtlIiwiZGlzY291bnQiLCJOdW1iZXIiLCJhZmZpcm0iLCJ1aSIsInJlZnJlc2giXSwibWFwcGluZ3MiOiI7QUFBQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7O0FBR0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGtEQUEwQyxnQ0FBZ0M7QUFDMUU7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxnRUFBd0Qsa0JBQWtCO0FBQzFFO0FBQ0EseURBQWlELGNBQWM7QUFDL0Q7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGlEQUF5QyxpQ0FBaUM7QUFDMUUsd0hBQWdILG1CQUFtQixFQUFFO0FBQ3JJO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsbUNBQTJCLDBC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Q0FBNEIsZUFBNUIsRUFBNEMsZ0JBQTVDO0FBQ0gsS0E1RGlELENBOERoRDs7O0FBQ0FrQixVQUFNLENBQUNDLEVBQVAsQ0FBVUMsT0FBVjtBQUVMLEdBakVEO0FBbUVBLENBL0tELEUiLCJmaWxlIjoiYWRqdXN0YWJsZS1iYXNlLWZ1bmN0aW9uYWxpdHkuanMiLCJzb3VyY2VzQ29udGVudCI6WyIgXHQvLyBUaGUgbW9kdWxlIGNhY2hlXG4gXHR2YXIgaW5zdGFsbGVkTW9kdWxlcyA9IHt9O1xuXG4gXHQvLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuIFx0ZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXG4gXHRcdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuIFx0XHRpZihpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSkge1xuIFx0XHRcdHJldHVybiBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXS5leHBvcnRzO1xuIFx0XHR9XG4gXHRcdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG4gXHRcdHZhciBtb2R1bGUgPSBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSA9IHtcbiBcdFx0XHRpOiBtb2R1bGVJZCxcbiBcdFx0XHRsOiBmYWxzZSxcbiBcdFx0XHRleHBvcnRzOiB7fVxuIFx0XHR9O1xuXG4gXHRcdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuIFx0XHRtb2R1bGVzW21vZHVsZUlkXS5jYWxsKG1vZHVsZS5leHBvcnRzLCBtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuIFx0XHQvLyBGbGFnIHRoZSBtb2R1bGUgYXMgbG9hZGVkXG4gXHRcdG1vZHVsZS5sID0gdHJ1ZTtcblxuIFx0XHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuIFx0XHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG4gXHR9XG5cblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGVzIG9iamVjdCAoX193ZWJwYWNrX21vZHVsZXNfXylcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubSA9IG1vZHVsZXM7XG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlIGNhY2hlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmMgPSBpbnN0YWxsZWRNb2R1bGVzO1xuXG4gXHQvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9uIGZvciBoYXJtb255IGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uZCA9IGZ1bmN0aW9uKGV4cG9ydHMsIG5hbWUsIGdldHRlcikge1xuIFx0XHRpZighX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIG5hbWUpKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIG5hbWUsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBnZXR0ZXIgfSk7XG4gXHRcdH1cbiBcdH07XG5cbiBcdC8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uciA9IGZ1bmN0aW9uKGV4cG9ydHMpIHtcbiBcdFx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG4gXHRcdH1cbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbiBcdH07XG5cbiBcdC8vIGNyZWF0ZSBhIGZha2UgbmFtZXNwYWNlIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDE6IHZhbHVlIGlzIGEgbW9kdWxlIGlkLCByZXF1aXJlIGl0XG4gXHQvLyBtb2RlICYgMjogbWVyZ2UgYWxsIHByb3BlcnRpZXMgb2YgdmFsdWUgaW50byB0aGUgbnNcbiBcdC8vIG1vZGUgJiA0OiByZXR1cm4gdmFsdWUgd2hlbiBhbHJlYWR5IG5zIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDh8MTogYmVoYXZlIGxpa2UgcmVxdWlyZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy50ID0gZnVuY3Rpb24odmFsdWUsIG1vZGUpIHtcbiBcdFx0aWYobW9kZSAmIDEpIHZhbHVlID0gX193ZWJwYWNrX3JlcXVpcmVfXyh2YWx1ZSk7XG4gXHRcdGlmKG1vZGUgJiA4KSByZXR1cm4gdmFsdWU7XG4gXHRcdGlmKChtb2RlICYgNCkgJiYgdHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyAmJiB2YWx1ZSAmJiB2YWx1ZS5fX2VzTW9kdWxlKSByZXR1cm4gdmFsdWU7XG4gXHRcdHZhciBucyA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18ucihucyk7XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShucywgJ2RlZmF1bHQnLCB7IGVudW1lcmFibGU6IHRydWUsIHZhbHVlOiB2YWx1ZSB9KTtcbiBcdFx0aWYobW9kZSAmIDIgJiYgdHlwZW9mIHZhbHVlICE9ICdzdHJpbmcnKSBmb3IodmFyIGtleSBpbiB2YWx1ZSkgX193ZWJwYWNrX3JlcXVpcmVfXy5kKG5zLCBrZXksIGZ1bmN0aW9uKGtleSkgeyByZXR1cm4gdmFsdWVba2V5XTsgfS5iaW5kKG51bGwsIGtleSkpO1xuIFx0XHRyZXR1cm4gbnM7XG4gXHR9O1xuXG4gXHQvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5uID0gZnVuY3Rpb24obW9kdWxlKSB7XG4gXHRcdHZhciBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuIFx0XHRcdGZ1bmN0aW9uIGdldERlZmF1bHQoKSB7IHJldHVybiBtb2R1bGVbJ2RlZmF1bHQnXTsgfSA6XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0TW9kdWxlRXhwb3J0cygpIHsgcmV0dXJuIG1vZHVsZTsgfTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kKGdldHRlciwgJ2EnLCBnZXR0ZXIpO1xuIFx0XHRyZXR1cm4gZ2V0dGVyO1xuIFx0fTtcblxuIFx0Ly8gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSBmdW5jdGlvbihvYmplY3QsIHByb3BlcnR5KSB7IHJldHVybiBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqZWN0LCBwcm9wZXJ0eSk7IH07XG5cbiBcdC8vIF9fd2VicGFja19wdWJsaWNfcGF0aF9fXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiO1xuXG5cbiBcdC8vIExvYWQgZW50cnkgbW9kdWxlIGFuZCByZXR1cm4gZXhwb3J0c1xuIFx0cmV0dXJuIF9fd2VicGFja19yZXF1aXJlX18oX193ZWJwYWNrX3JlcXVpcmVfXy5zID0gMCk7XG4iLCIkKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbigpe1xyXG5cclxuICAgICAgICAkKFwiI3dhcnJhbnR5LWxhYmVsIGFcIikuY2xpY2soZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgaWYgKCAkKCcjd2FycmFudHknKS5wcm9wKCdjaGVja2VkJykgKSB7XHJcbiAgICAgICAgICAgICAgICBzd2FsKHtcclxuICAgICAgICAgICAgICAgICAgdGl0bGU6IFwiQWRkIGEgRnVsbCAzLVllYXIgRXh0ZW5kZWQgV2FycmFudHlcIixcclxuICAgICAgICAgICAgICAgICAgc2hvd0Nsb3NlQnV0dG9uOiB0cnVlLFxyXG4gICAgICAgICAgICAgICAgIC8vIGlucHV0OiAnY2hlY2tib3gnLFxyXG4gICAgICAgICAgICAgICAgICBodG1sOic8cCBzdHlsZT1cImZvbnQtd2VpZ2h0OjQwMDtcIj5FdmVyeSBHaG9zdEJlZCBBZGp1c3RhYmxlIFBvd2VyIEJhc2UgY29tZXMgc3RhbmRhcmQgd2l0aCBmdWxsIG9uZSB5ZWFyIHNlcnZpY2UgcmVwYWlyIGNvdmVyYWdlIHRocm91Z2ggaXRzIGxpbWl0ZWQgd2FycmFudHkgKFBhcnRzLCBMYWJvciAmIEZyZWlnaHQpLjxicj48YnI+Rm9yIGFkZGVkIHByb3RlY3Rpb24sIOKAnDxiPmFkZCBhbiBleHRlbmRlZCB3YXJyYW50eTwvYj7igJ0sIHdoaWNoIHByb3ZpZGVzIDxiPjx1PmFuIGFkZGl0aW9uYWwgMyB5ZWFycyBvZiBzZXJ2aWNlPC91PjwvYj4gZm9yIHlvdXIgR2hvc3RCZWQgQWRqdXN0YWJsZSBQb3dlciBCYXNlLCBmdWxseSBjb3ZlcmluZyByZXBhaXJpbmcgcGFydHMsIGxhYm9yIGFuZCBmcmVpZ2h0IGV4cGVuc2VzLjxicj48YnI+RXh0ZW5kZWQgd2FycmFudHkgPGI+PHU+Y2FuIG9ubHkgYmUgYWRkZWQ8L3U+PC9iPiBhdCB0aGUgdGltZSBvZiBwdXJjaGFzZS48YnI+PGJyPjxzcGFuIGlkPVwidy1wcmljZVwiPiQzNzk8L3NwYW4+IDxzcGFuIGlkPVwidy1wcmljZS1kaXNjXCI+JDE0OTwvc3Bhbj48L3A+JyxcclxuICAgICAgICAgICAgICAgICAgaW5wdXRQbGFjZWhvbGRlcjogJ0FkZCBhIEZ1bGwgMy1ZZWFyIEV4dGVuZGVkIFdhcnJhbnR5JyxcclxuICAgICAgICAgICAgICAgICAgLy9pbWFnZVVybDogJ2h0dHBzOi8vd3d3Lmdob3N0YmVkLmNvbS93cC1jb250ZW50L3VwbG9hZHMvMjAxNy8xMC9waWxsb3ctZmVhdHVyZS1ob21lLnBuZycsXHJcbiAgICAgICAgICAgICAgICAgLy8gaW1hZ2VXaWR0aDogNDAwLFxyXG4gICAgICAgICAgICAgICAgICAvL2ltYWdlSGVpZ2h0OiAyMDAsXHJcbiAgICAgICAgICAgICAgICAgIC8vYWxsb3dPdXRzaWRlQ2xpY2s6IHRydWUsXHJcbiAgICAgICAgICAgICAgICAgIGNvbmZpcm1CdXR0b25UZXh0OiBcIlJlbW92ZSBmcm9tIE9yZGVyXCIsXHJcbiAgICAgICAgICAgICAgICAgLy8gaW1hZ2VBbHQ6ICdDdXN0b20gaW1hZ2UnXHJcbiAgICAgICAgICAgICAgICB9KS50aGVuKGZ1bmN0aW9uKHJlc3VsdCkge1xyXG4gICAgICAgICAgICAgICAgICAgIGlmIChyZXN1bHQudmFsdWUpe1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoJCgnI3dhcnJhbnR5JykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJCgnI3dhcnJhbnR5JykuY2xpY2soKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJCgnI3dhcnJhbnR5JykucHJvcCgnY2hlY2tlZCcsIGZhbHNlKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3dhbCh7dHlwZTogJ3N1Y2Nlc3MnLCB0ZXh0OiAnSXRlbSBSZW1vdmVkISd9KTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBlbHNlIHtjb25zb2xlLmxvZygnbW9kYWwgd2FzIGRpc21pc3NlZCBieSAke3Jlc3VsdC5kaXNtaXNzfScpO31cclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9KVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIC8vaWYgaGFzIG5vdCBhbHJlYWR5IGJlZW4gY2hlY2tlZFxyXG4gICAgICAgICAgICBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHN3YWwoe1xyXG4gICAgICAgICAgICAgICAgICAgIHRpdGxlOiBcIkFkZCBhIEZ1bGwgMy1ZZWFyIEV4dGVuZGVkIFdhcnJhbnR5XCIsXHJcbiAgICAgICAgICAgICAgICAgIHNob3dDbG9zZUJ1dHRvbjogdHJ1ZSxcclxuICAgICAgICAgICAgICAgICAvLyBpbnB1dDogJ2NoZWNrYm94JyxcclxuICAgICAgICAgICAgICAgICAgaHRtbDonPHAgc3R5bGU9XCJmb250LXdlaWdodDo0MDA7XCI+RXZlcnkgR2hvc3RCZWQgQWRqdXN0YWJsZSBQb3dlciBCYXNlIGNvbWVzIHN0YW5kYXJkIHdpdGggZnVsbCBvbmUgeWVhciBzZXJ2aWNlIHJlcGFpciBjb3ZlcmFnZSB0aHJvdWdoIGl0cyBsaW1pdGVkIHdhcnJhbnR5IChQYXJ0cywgTGFib3IgJiBGcmVpZ2h0KS48YnI+PGJyPkZvciBhZGRlZCBwcm90ZWN0aW9uLCDigJw8Yj5hZGQgYW4gZXh0ZW5kZWQgd2FycmFudHk8L2I+4oCdLCB3aGljaCBwcm92aWRlcyA8Yj48dT5hbiBhZGRpdGlvbmFsIDMgeWVhcnMgb2Ygc2VydmljZTwvdT48L2I+IGZvciB5b3VyIEdob3N0QmVkIEFkanVzdGFibGUgUG93ZXIgQmFzZSwgZnVsbHkgY292ZXJpbmcgcmVwYWlyaW5nIHBhcnRzLCBsYWJvciBhbmQgZnJlaWdodCBleHBlbnNlcy48YnI+PGJyPkV4dGVuZGVkIHdhcnJhbnR5IDxiPjx1PmNhbiBvbmx5IGJlIGFkZGVkPC91PjwvYj4gYXQgdGhlIHRpbWUgb2YgcHVyY2hhc2UuPGJyPjxicj48c3BhbiBpZD1cInctcHJpY2VcIj4kMzc5PC9zcGFuPiA8c3BhbiBpZD1cInctcHJpY2UtZGlzY1wiPiQxNDk8L3NwYW4+PC9wPicsXHJcbiAgICAgICAgICAgICAgICAgIGlucHV0UGxhY2Vob2xkZXI6ICdBZGQgYSBGdWxsIDMtWWVhciBFeHRlbmRlZCBXYXJyYW50eScsXHJcbiAgICAgICAgICAgICAgICAgIC8vaW1hZ2VVcmw6ICdodHRwczovL3d3dy5naG9zdGJlZC5jb20vd3AtY29udGVudC91cGxvYWRzLzIwMTcvMTAvcGlsbG93LWZlYXR1cmUtaG9tZS5wbmcnLFxyXG4gICAgICAgICAgICAgICAgIC8vIGltYWdlV2lkdGg6IDQwMCxcclxuICAgICAgICAgICAgICAgICAgLy9pbWFnZUhlaWdodDogMjAwLFxyXG4gICAgICAgICAgICAgICAgICAvL2FsbG93T3V0c2lkZUNsaWNrOiB0cnVlLFxyXG4gICAgICAgICAgICAgICAgICBjb25maXJtQnV0dG9uVGV4dDogXCJBZGQgdG8gT3JkZXJcIixcclxuICAgICAgICAgICAgICAgICAvLyBpbWFnZUFsdDogJ0N1c3RvbSBpbWFnZSdcclxuICAgICAgICAgICAgICAgIH0pLnRoZW4oZnVuY3Rpb24ocmVzdWx0KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKHJlc3VsdC52YWx1ZSl7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCEkKCcjd2FycmFudHknKS5pcygnOmNoZWNrZWQnKSkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAkKCcjd2FycmFudHknKS5jbGljaygpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAkKCcjd2FycmFudHknKS5wcm9wKCdjaGVja2VkJywgdHJ1ZSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN3YWwoe3R5cGU6ICdzdWNjZXNzJywgdGV4dDogJ0FkZGVkIFN1Y2Nlc3NmdWxseSEnfSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICBlbHNlIHtjb25zb2xlLmxvZygnbW9kYWwgd2FzIGRpc21pc3NlZCBieSAke3Jlc3VsdC5kaXNtaXNzfScpO31cclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICB9KTtcclxuXHJcblxyXG5cdCQoXCIuZmxpY2tpdHktdmlld3BvcnQsIC5jYXJvdXNlbC1pbm5lciwgI215Q2Fyb3VzZWwsIC5mbGlja2l0eS1pbm5lclwiKS5vbihcImNsaWNrXCIsIGZ1bmN0aW9uKCl7XHJcblx0aWYoJChcIi5pZnJhbWUtZGVzaWduXCIpLmNzcyhcImRpc3BsYXlcIikgIT0gXCJub25lXCIpXHJcblx0e1xyXG5cdFx0aWYoJChcIiN2aWRlby1kaXZcIikuYXR0cihcImFyaWEtc2VsZWN0ZWRcIikgPT0gXCJmYWxzZVwiKVxyXG5cdFx0e1xyXG5cdFx0XHQkKFwiI2NhbGwtb3V0XCIpLmZhZGVJbigpO1xyXG5cdFx0fVxyXG5cdFx0ZWxzZSB7JChcIiNjYWxsLW91dFwiKS5mYWRlT3V0KCk7IH1cclxuXHR9XHJcblx0ZWxzZSBpZigkKFwiLmlmcmFtZS1kZXNpZ25cIikuY3NzKFwiZGlzcGxheVwiKSA9PSBcIm5vbmVcIil7JChcIiNjYWxsLW91dFwiKS5mYWRlSW4oKTsgfVxyXG5cdGVsc2UgIHskKFwiI2NhbGwtb3V0XCIpLmZhZGVJbigpOyB9XHJcbn0pO1xyXG5cclxuJChcIiN2aWRlby1jbG9zZVwiKS5vbihcImNsaWNrXCIsIGZ1bmN0aW9uKCl7XHJcblxyXG5cdC8qJChcIiN0aGUtaWZyYW1lXCIpLmxvYWQod2luZG93LmxvY2F0aW9uLmhyZWYgKyBcIiAjdGhlLWlmcmFtZVwiLCBmdW5jdGlvbigpIHtcclxuXHRcdCQoJyN0aGUtaWZyYW1lJykuY2hpbGRyZW4oJzpmaXJzdCcpLnVud3JhcCgpO1xyXG5cdH0pOyovXHJcblx0JCh0aGlzKS5mYWRlT3V0KCk7XHJcbiAgICAgICAgJChcIiN0aGUtaWZyYW1lXCIpLmF0dHIoIFwic3JjXCIsIFwiaHR0cHM6Ly9wbGF5ZXIudmltZW8uY29tL3ZpZGVvLzMzNDY4NzEzMlwiICk7XHJcbiAgICAgICAgJChcIi5pZnJhbWUtZGVzaWduXCIpLmZhZGVPdXQoKTtcclxuXHQkKFwiI3BsYXktYnV0dG9uLWx1eGVcIikuZmFkZUluKCk7XHJcblx0JCgnI3dhdGNoLXZpZGVvLWljb24nKS5jc3MoJ3BvaW50ZXItZXZlbnRzJywgJ2F1dG8nKTtcclxuXHQkKCcjd2F0Y2gtdmlkZW8taWNvbicpLmNzcygnY3Vyc29yJywgJ3BvaW50ZXInKTtcclxuXHQkKFwiI2NhbGwtb3V0XCIpLmZhZGVJbigpO1xyXG59KTtcclxuXHJcbiQoXCIjcGxheS1idXR0b24tbHV4ZSwgI3dhdGNoLXZpZGVvLWljb25cIikub24oXCJjbGlja1wiLCBmdW5jdGlvbihldil7XHJcblx0JCgnI3dhdGNoLXZpZGVvLWljb24nKS5jc3MoJ3BvaW50ZXItZXZlbnRzJywgJ25vbmUnKTtcclxuXHQkKCcjd2F0Y2gtdmlkZW8taWNvbicpLmNzcygnY3Vyc29yJywgJ2F1dG8nKTtcclxuXHQkKFwiI3BsYXktYnV0dG9uLWx1eGVcIikuZmFkZU91dCgpO1xyXG5cdCQoXCIjdmlkZW8tY2xvc2VcIikuZmFkZUluKCk7XHJcbiAgICAgICAgJChcIiN0aGUtaWZyYW1lXCIpLmF0dHIoIFwic3JjXCIsICQoXCIjdGhlLWlmcmFtZVwiKS5hdHRyKFwic3JjXCIpLmNvbmNhdChcIj9hdXRvcGxheT0xXCIpICk7XHJcblx0JChcIiNjYWxsLW91dFwiKS5mYWRlT3V0KCk7XHJcblx0JChcIi5pZnJhbWUtZGVzaWduXCIpLmZhZGVJbigpO1xyXG5cdGV2LnByZXZlbnREZWZhdWx0KCk7XHJcblxyXG59KTtcclxuXHJcblxyXG4gICQoXCIjaW5mby13cmFwIC5jb2wtbWQtNFwiKS5vbihcImNsaWNrXCIsIGZ1bmN0aW9uKCl7XHJcbiAgXHQkKFwiI2luZm8td3JhcCAuY29sLW1kLTQgcFwiKS5yZW1vdmVDbGFzcyhcInNlbGVjdGVkXCIpO1xyXG4gIFx0JCh0aGlzKS5maW5kKFwicFwiKS5hZGRDbGFzcyhcInNlbGVjdGVkXCIpO1xyXG4gICAgdmFyIHNlY3Rpb24gPSAkKHRoaXMpLmF0dHIoXCJmb3JcIik7XHJcbiAgICAvL2hpZGUgYWxsIG9mIHRoZW0gZmlyc3RcclxuICAgICQoXCIjc3BlY3MtY29udGVudCwgI3ByaWNpbmctY29udGVudCwgI3JlbW90ZS1jb250ZW50XCIpLmNzcyhcImRpc3BsYXlcIiwgXCJub25lXCIpO1xyXG4gICAgLy9kaXNwbGF5IHRoZSBvbmUgdGhhdCB3YXMgY2xpY2tlZFxyXG4gICAgJChcIiNcIitzZWN0aW9uKS5mYWRlSW4oKTtcclxuICB9KTtcclxuXHJcblx0Ly9BREQgVE8gQ0FSVCBDQUxDVUxBVElPTlNcclxuXHQkKFwiLm1hdHRyZXNzLXNpemUsICN3YXJyYW50eVwiKS5vbihcImNoYW5nZVwiLCBmdW5jdGlvbigpe1xyXG5cclxuXHRcdHZhciBpZCA9ICQoXCIubWF0dHJlc3Mtc2l6ZVwiKS52YWwoKTtcclxuXHRcdHZhciBwcmljZSA7XHJcblx0XHR2YXIgZGltZW5zaW9ucyA7XHJcblx0XHR2YXIgd2FycmFudHkgPSBcIlwiO1xyXG4gICAgdmFyIHN0cmlrZSA9IDAgO1xyXG4gICAgdmFyIGRpc2NvdW50ID0gMjAwIDtcclxuXHJcblx0XHRpZiAoaWQgPT0gXCIxNzVcIil7XHJcblx0XHRcdHByaWNlID0gTnVtYmVyKCAkKFwiI3R3bi1wcmljZVwiKS50ZXh0KCkgKSA7XHJcblx0XHRcdGRpbWVuc2lvbnMgPSBcIlR3aW4gU2l6ZSBcIiArICQoXCIjdHduLWRcIikudGV4dCgpIDtcclxuICAgICAgc3RyaWtlID0gOTk5IDtcclxuXHJcblx0XHRcdGlmICgkKCcjd2FycmFudHknKS5pcygnOmNoZWNrZWQnKSl7XHJcblx0XHRcdFx0d2FycmFudHkgPSAxODQgO1xyXG5cdFx0XHRcdHByaWNlICs9IDE0OSA7XHJcblx0XHRcdH1cclxuXHRcdH1cclxuXHRcdGVsc2UgaWYgKGlkID09IFwiMTc3XCIpe1xyXG5cdFx0XHRwcmljZSA9IE51bWJlciggJChcIiNxbm4tcHJpY2VcIikudGV4dCgpICkgO1xyXG5cdFx0XHRkaW1lbnNpb25zID0gXCJRdWVlbiBTaXplIFwiICsgJChcIiNxbm4tZFwiKS50ZXh0KCkgO1xyXG4gICAgICBzdHJpa2UgPSAxMTk5IDtcclxuXHJcblx0XHRcdGlmICgkKCcjd2FycmFudHknKS5pcygnOmNoZWNrZWQnKSl7XHJcblx0XHRcdFx0d2FycmFudHkgPSAxNzggO1xyXG5cdFx0XHRcdHByaWNlICs9IDE0OSA7XHJcblx0XHRcdH1cclxuXHRcdH1cclxuXHRcdGVsc2UgaWYgKGlkID09IFwiMngxNzVcIil7XHJcblx0XHRcdHByaWNlID0gTnVtYmVyKCAkKFwiI2tuZy1wcmljZVwiKS50ZXh0KCkgKSA7XHJcblx0XHRcdGRpbWVuc2lvbnMgPSBcIlNwbGl0IEtpbmcgU2l6ZSBcIiArICQoXCIja25nLWRcIikudGV4dCgpIDtcclxuICAgICAgc3RyaWtlID0gMTk5OCA7XHJcbiAgICAgIGRpc2NvdW50ID0gNDAwIDtcclxuXHJcblx0XHRcdGlmICgkKCcjd2FycmFudHknKS5pcygnOmNoZWNrZWQnKSl7XHJcblx0XHRcdFx0d2FycmFudHkgPSAxNzggO1xyXG5cdFx0XHRcdHByaWNlICs9IDE0OSA7XHJcblx0XHRcdH1cclxuXHRcdH1cclxuXHJcblx0XHQkKCcjZHByaWNlJykuaHRtbCgnJCcgKyBwcmljZSk7XHJcbiAgICAkKCcjZHByaWNlLWxpbmV0aHJ1JykuaHRtbCgnJCcgKyBzdHJpa2UpO1xyXG5cdFx0JCgnI3NpemUtZGltZW5zaW9ucycpLnRleHQoZGltZW5zaW9ucyk7XHJcbiAgICAkKFwiI2Rpc2NvdW50XCIpLmh0bWwoJygkJyArIGRpc2NvdW50ICsgJyBPRkYpJyk7XHJcblx0XHQkKFwiI21haW5fYWRkX3RvX2NhcnRfYWRqXCIpLmF0dHIoXCJocmVmXCIsIFwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9XCIraWQrXCIsXCIrd2FycmFudHkpO1xyXG5cclxuXHRcdCQoXCIuYWZmaXJtLWFzLWxvdy1hc1wiKS5hdHRyKFwiZGF0YS1hbW91bnRcIiwgcHJpY2UrXCIwMFwiKTtcclxuXHJcbiAgICBcdGlmIChwcmljZSA8PSAnMTAwMCcpIHtcclxuICAgIFx0ICAgICQoXCIuYWZmaXJtLWFzLWxvdy1hc1wiKS5hdHRyKFwiZGF0YS1wcm9tby1pZFwiLFwicHJvbW9fc2V0X3BxXzFcIik7XHJcbiAgICBcdH1cclxuICAgIFx0ZWxzZSBpZiAocHJpY2UgPD0gJzE1MDAnKSB7XHJcbiAgICBcdCAgICAkKFwiLmFmZmlybS1hcy1sb3ctYXNcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIixcInByb21vX3NldF9wcV8yXCIpO1xyXG4gICAgXHR9XHJcbiAgICBcdGVsc2UgaWYgKHByaWNlIDw9ICcyNDUwJykge1xyXG4gICAgXHQgICAgJChcIi5hZmZpcm0tYXMtbG93LWFzXCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsXCJwcm9tb19zZXRfcHFfM1wiKTtcclxuICAgIFx0fVxyXG4gICAgXHRlbHNlIGlmIChwcmljZSA+ICcyNDUxJykge1xyXG4gICAgXHQgICAgJChcIi5hZmZpcm0tYXMtbG93LWFzXCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsXCJwcm9tb19zZXRfcHFfNFwiKTtcclxuICAgIFx0fVxyXG5cclxuXHQgICAgICAvL3JlZnJlc2ggdGhlIFVJXHJcblx0ICAgICAgYWZmaXJtLnVpLnJlZnJlc2goKTtcclxuXHJcblx0fSk7XHJcblxyXG59KTtcclxuIl0sInNvdXJjZVJvb3QiOiIifQ==