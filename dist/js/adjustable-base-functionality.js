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
        html: '<p style="font-weight:400;">Every GhostBed Adjustable Power Base comes standard with full one year service repair coverage through its limited warranty (Parts, Labor & Freight).<br><br>For added protection, “<b>add an extended warranty</b>”, which provides <b><u>an additional 3 years of service</u></b> for your GhostBed Adjustable Power Base, fully covering repairing parts, labor and freight expenses.</p>',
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
          html: '<p style="font-weight:400;">Every GhostBed Adjustable Power Base comes standard with full one year service repair coverage through its limited warranty (Parts, Labor & Freight).<br><br>For added protection, “<b>add an extended warranty</b>”, which provides <b><u>an additional 3 years of service</u></b> for your GhostBed Adjustable Power Base, fully covering repairing parts, labor and freight expenses.</p>',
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

    if (id == "175") {
      price = Number($("#twn-price").text());
      dimensions = "Twin Size " + $("#twn-d").text();

      if ($('#warranty').is(':checked')) {
        warranty = 184;
        price += 279;
      }
    } else if (id == "177") {
      price = Number($("#qnn-price").text());
      dimensions = "Queen Size " + $("#qnn-d").text();

      if ($('#warranty').is(':checked')) {
        warranty = 178;
        price += 379;
      }
    } else if (id == "2x175") {
      price = Number($("#kng-price").text());
      dimensions = "Split King Size " + $("#kng-d").text();

      if ($('#warranty').is(':checked')) {
        warranty = 178;
        price += 379;
      }
    }

    $('#dprice').html('$' + price);
    $('#size-dimensions').text(dimensions);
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

module.exports = __webpack_require__(/*! C:\ghostbedpro2\src\js\adjustable-base-functionality.js */"./src/js/adjustable-base-functionality.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2FkanVzdGFibGUtYmFzZS1mdW5jdGlvbmFsaXR5LmpzIl0sIm5hbWVzIjpbIiQiLCJkb2N1bWVudCIsInJlYWR5IiwiY2xpY2siLCJwcm9wIiwic3dhbCIsInRpdGxlIiwic2hvd0Nsb3NlQnV0dG9uIiwiaHRtbCIsImlucHV0UGxhY2Vob2xkZXIiLCJjb25maXJtQnV0dG9uVGV4dCIsInRoZW4iLCJyZXN1bHQiLCJ2YWx1ZSIsImlzIiwidHlwZSIsInRleHQiLCJjb25zb2xlIiwibG9nIiwib24iLCJjc3MiLCJhdHRyIiwiZmFkZUluIiwiZmFkZU91dCIsImV2IiwiY29uY2F0IiwicHJldmVudERlZmF1bHQiLCJyZW1vdmVDbGFzcyIsImZpbmQiLCJhZGRDbGFzcyIsInNlY3Rpb24iLCJpZCIsInZhbCIsInByaWNlIiwiZGltZW5zaW9ucyIsIndhcnJhbnR5IiwiTnVtYmVyIiwiYWZmaXJtIiwidWkiLCJyZWZyZXNoIl0sIm1hcHBpbmdzIjoiO0FBQUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7OztBQUdBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxrREFBMEMsZ0NBQWdDO0FBQzFFO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsZ0VBQXdELGtCQUFrQjtBQUMxRTtBQUNBLHlEQUFpRCxjQUFjO0FBQy9EOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxpREFBeUMsaUNBQWlDO0FBQzFFLHdIQUFnSCxtQkFBbUIsRUFBRTtBQUNySTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLG1DQUEyQiwwQkFBMEIsRUFBRTtBQUN2RCx5Q0FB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LENBQXNCZ0IsSUFBdEIsQ0FBMkJrQixVQUEzQjtBQUNBbEMsS0FBQyxDQUFDLHVCQUFELENBQUQsQ0FBMkJxQixJQUEzQixDQUFnQyxNQUFoQyxFQUF3QywwQkFBd0JVLEVBQXhCLEdBQTJCLEdBQTNCLEdBQStCSSxRQUF2RTtBQUVBbkMsS0FBQyxDQUFDLG1CQUFELENBQUQsQ0FBdUJxQixJQUF2QixDQUE0QixhQUE1QixFQUEyQ1ksS0FBSyxHQUFDLElBQWpEOztBQUVHLFFBQUlBLEtBQUssSUFBSSxNQUFiLEVBQXFCO0FBQ2pCakMsT0FBQyxDQUFDLG1CQUFELENBQUQsQ0FBdUJxQixJQUF2QixDQUE0QixlQUE1QixFQUE0QyxnQkFBNUM7QUFDSCxLQUZELE1BR0ssSUFBSVksS0FBSyxJQUFJLE1BQWIsRUFBcUI7QUFDdEJqQyxPQUFDLENBQUMsbUJBQUQsQ0FBRCxDQUF1QnFCLElBQXZCLENBQTRCLGVBQTVCLEVBQTRDLGdCQUE1QztBQUNILEtBRkksTUFHQSxJQUFJWSxLQUFLLElBQUksTUFBYixFQUFxQjtBQUN0QmpDLE9BQUMsQ0FBQyxtQkFBRCxDQUFELENBQXVCcUIsSUFBdkIsQ0FBNEIsZUFBNUIsRUFBNEMsZ0JBQTVDO0FBQ0gsS0FGSSxNQUdBLElBQUlZLEtBQUssR0FBRyxNQUFaLEVBQW9CO0FBQ3JCakMsT0FBQyxDQUFDLG1CQUFELENBQUQsQ0FBdUJxQixJQUF2QixDQUE0QixlQUE1QixFQUE0QyxnQkFBNUM7QUFDSCxLQXBEaUQsQ0FzRGhEOzs7QUFDQWdCLFVBQU0sQ0FBQ0MsRUFBUCxDQUFVQyxPQUFWO0FBRUwsR0F6REQ7QUEyREEsQ0F2S0QsRSIsImZpbGUiOiJhZGp1c3RhYmxlLWJhc2UtZnVuY3Rpb25hbGl0eS5qcyIsInNvdXJjZXNDb250ZW50IjpbIiBcdC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSAwKTtcbiIsIiQoZG9jdW1lbnQpLnJlYWR5KGZ1bmN0aW9uKCl7XHJcblxyXG4gICAgICAgICQoXCIjd2FycmFudHktbGFiZWwgYVwiKS5jbGljayhmdW5jdGlvbigpIHtcclxuICAgICAgICBpZiAoICQoJyN3YXJyYW50eScpLnByb3AoJ2NoZWNrZWQnKSApIHtcclxuICAgICAgICAgICAgICAgIHN3YWwoe1xyXG4gICAgICAgICAgICAgICAgICB0aXRsZTogXCJBZGQgYSBGdWxsIDMtWWVhciBFeHRlbmRlZCBXYXJyYW50eVwiLFxyXG4gICAgICAgICAgICAgICAgICBzaG93Q2xvc2VCdXR0b246IHRydWUsXHJcbiAgICAgICAgICAgICAgICAgLy8gaW5wdXQ6ICdjaGVja2JveCcsXHJcbiAgICAgICAgICAgICAgICAgIGh0bWw6JzxwIHN0eWxlPVwiZm9udC13ZWlnaHQ6NDAwO1wiPkV2ZXJ5IEdob3N0QmVkIEFkanVzdGFibGUgUG93ZXIgQmFzZSBjb21lcyBzdGFuZGFyZCB3aXRoIGZ1bGwgb25lIHllYXIgc2VydmljZSByZXBhaXIgY292ZXJhZ2UgdGhyb3VnaCBpdHMgbGltaXRlZCB3YXJyYW50eSAoUGFydHMsIExhYm9yICYgRnJlaWdodCkuPGJyPjxicj5Gb3IgYWRkZWQgcHJvdGVjdGlvbiwg4oCcPGI+YWRkIGFuIGV4dGVuZGVkIHdhcnJhbnR5PC9iPuKAnSwgd2hpY2ggcHJvdmlkZXMgPGI+PHU+YW4gYWRkaXRpb25hbCAzIHllYXJzIG9mIHNlcnZpY2U8L3U+PC9iPiBmb3IgeW91ciBHaG9zdEJlZCBBZGp1c3RhYmxlIFBvd2VyIEJhc2UsIGZ1bGx5IGNvdmVyaW5nIHJlcGFpcmluZyBwYXJ0cywgbGFib3IgYW5kIGZyZWlnaHQgZXhwZW5zZXMuPC9wPicsXHJcbiAgICAgICAgICAgICAgICAgIGlucHV0UGxhY2Vob2xkZXI6ICdBZGQgYSBGdWxsIDMtWWVhciBFeHRlbmRlZCBXYXJyYW50eScsXHJcbiAgICAgICAgICAgICAgICAgIC8vaW1hZ2VVcmw6ICdodHRwczovL3d3dy5naG9zdGJlZC5jb20vd3AtY29udGVudC91cGxvYWRzLzIwMTcvMTAvcGlsbG93LWZlYXR1cmUtaG9tZS5wbmcnLFxyXG4gICAgICAgICAgICAgICAgIC8vIGltYWdlV2lkdGg6IDQwMCxcclxuICAgICAgICAgICAgICAgICAgLy9pbWFnZUhlaWdodDogMjAwLFxyXG4gICAgICAgICAgICAgICAgICAvL2FsbG93T3V0c2lkZUNsaWNrOiB0cnVlLFxyXG4gICAgICAgICAgICAgICAgICBjb25maXJtQnV0dG9uVGV4dDogXCJSZW1vdmUgZnJvbSBPcmRlclwiLFxyXG4gICAgICAgICAgICAgICAgIC8vIGltYWdlQWx0OiAnQ3VzdG9tIGltYWdlJ1xyXG4gICAgICAgICAgICAgICAgfSkudGhlbihmdW5jdGlvbihyZXN1bHQpIHtcclxuICAgICAgICAgICAgICAgICAgICBpZiAocmVzdWx0LnZhbHVlKXtcclxuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCQoJyN3YXJyYW50eScpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICQoJyN3YXJyYW50eScpLmNsaWNrKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICQoJyN3YXJyYW50eScpLnByb3AoJ2NoZWNrZWQnLCBmYWxzZSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN3YWwoe3R5cGU6ICdzdWNjZXNzJywgdGV4dDogJ0l0ZW0gUmVtb3ZlZCEnfSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB7Y29uc29sZS5sb2coJ21vZGFsIHdhcyBkaXNtaXNzZWQgYnkgJHtyZXN1bHQuZGlzbWlzc30nKTt9XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgfSlcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAvL2lmIGhhcyBub3QgYWxyZWFkeSBiZWVuIGNoZWNrZWRcclxuICAgICAgICAgICAgZWxzZSB7XHJcbiAgICAgICAgICAgICAgICBzd2FsKHtcclxuICAgICAgICAgICAgICAgICAgICB0aXRsZTogXCJBZGQgYSBGdWxsIDMtWWVhciBFeHRlbmRlZCBXYXJyYW50eVwiLFxyXG4gICAgICAgICAgICAgICAgICBzaG93Q2xvc2VCdXR0b246IHRydWUsXHJcbiAgICAgICAgICAgICAgICAgLy8gaW5wdXQ6ICdjaGVja2JveCcsXHJcbiAgICAgICAgICAgICAgICAgIGh0bWw6JzxwIHN0eWxlPVwiZm9udC13ZWlnaHQ6NDAwO1wiPkV2ZXJ5IEdob3N0QmVkIEFkanVzdGFibGUgUG93ZXIgQmFzZSBjb21lcyBzdGFuZGFyZCB3aXRoIGZ1bGwgb25lIHllYXIgc2VydmljZSByZXBhaXIgY292ZXJhZ2UgdGhyb3VnaCBpdHMgbGltaXRlZCB3YXJyYW50eSAoUGFydHMsIExhYm9yICYgRnJlaWdodCkuPGJyPjxicj5Gb3IgYWRkZWQgcHJvdGVjdGlvbiwg4oCcPGI+YWRkIGFuIGV4dGVuZGVkIHdhcnJhbnR5PC9iPuKAnSwgd2hpY2ggcHJvdmlkZXMgPGI+PHU+YW4gYWRkaXRpb25hbCAzIHllYXJzIG9mIHNlcnZpY2U8L3U+PC9iPiBmb3IgeW91ciBHaG9zdEJlZCBBZGp1c3RhYmxlIFBvd2VyIEJhc2UsIGZ1bGx5IGNvdmVyaW5nIHJlcGFpcmluZyBwYXJ0cywgbGFib3IgYW5kIGZyZWlnaHQgZXhwZW5zZXMuPC9wPicsXHJcbiAgICAgICAgICAgICAgICAgIGlucHV0UGxhY2Vob2xkZXI6ICdBZGQgYSBGdWxsIDMtWWVhciBFeHRlbmRlZCBXYXJyYW50eScsXHJcbiAgICAgICAgICAgICAgICAgIC8vaW1hZ2VVcmw6ICdodHRwczovL3d3dy5naG9zdGJlZC5jb20vd3AtY29udGVudC91cGxvYWRzLzIwMTcvMTAvcGlsbG93LWZlYXR1cmUtaG9tZS5wbmcnLFxyXG4gICAgICAgICAgICAgICAgIC8vIGltYWdlV2lkdGg6IDQwMCxcclxuICAgICAgICAgICAgICAgICAgLy9pbWFnZUhlaWdodDogMjAwLFxyXG4gICAgICAgICAgICAgICAgICAvL2FsbG93T3V0c2lkZUNsaWNrOiB0cnVlLFxyXG4gICAgICAgICAgICAgICAgICBjb25maXJtQnV0dG9uVGV4dDogXCJBZGQgdG8gT3JkZXJcIixcclxuICAgICAgICAgICAgICAgICAvLyBpbWFnZUFsdDogJ0N1c3RvbSBpbWFnZSdcclxuICAgICAgICAgICAgICAgIH0pLnRoZW4oZnVuY3Rpb24ocmVzdWx0KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKHJlc3VsdC52YWx1ZSl7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCEkKCcjd2FycmFudHknKS5pcygnOmNoZWNrZWQnKSkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAkKCcjd2FycmFudHknKS5jbGljaygpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAkKCcjd2FycmFudHknKS5wcm9wKCdjaGVja2VkJywgdHJ1ZSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN3YWwoe3R5cGU6ICdzdWNjZXNzJywgdGV4dDogJ0FkZGVkIFN1Y2Nlc3NmdWxseSEnfSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICBlbHNlIHtjb25zb2xlLmxvZygnbW9kYWwgd2FzIGRpc21pc3NlZCBieSAke3Jlc3VsdC5kaXNtaXNzfScpO31cclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICB9KTtcclxuXHJcblxyXG5cdCQoXCIuZmxpY2tpdHktdmlld3BvcnQsIC5jYXJvdXNlbC1pbm5lciwgI215Q2Fyb3VzZWwsIC5mbGlja2l0eS1pbm5lclwiKS5vbihcImNsaWNrXCIsIGZ1bmN0aW9uKCl7XHJcblx0aWYoJChcIi5pZnJhbWUtZGVzaWduXCIpLmNzcyhcImRpc3BsYXlcIikgIT0gXCJub25lXCIpXHJcblx0e1xyXG5cdFx0aWYoJChcIiN2aWRlby1kaXZcIikuYXR0cihcImFyaWEtc2VsZWN0ZWRcIikgPT0gXCJmYWxzZVwiKVxyXG5cdFx0e1xyXG5cdFx0XHQkKFwiI2NhbGwtb3V0XCIpLmZhZGVJbigpO1xyXG5cdFx0fVxyXG5cdFx0ZWxzZSB7JChcIiNjYWxsLW91dFwiKS5mYWRlT3V0KCk7IH1cclxuXHR9XHJcblx0ZWxzZSBpZigkKFwiLmlmcmFtZS1kZXNpZ25cIikuY3NzKFwiZGlzcGxheVwiKSA9PSBcIm5vbmVcIil7JChcIiNjYWxsLW91dFwiKS5mYWRlSW4oKTsgfVxyXG5cdGVsc2UgIHskKFwiI2NhbGwtb3V0XCIpLmZhZGVJbigpOyB9XHJcbn0pO1xyXG5cclxuJChcIiN2aWRlby1jbG9zZVwiKS5vbihcImNsaWNrXCIsIGZ1bmN0aW9uKCl7XHJcblxyXG5cdC8qJChcIiN0aGUtaWZyYW1lXCIpLmxvYWQod2luZG93LmxvY2F0aW9uLmhyZWYgKyBcIiAjdGhlLWlmcmFtZVwiLCBmdW5jdGlvbigpIHtcclxuXHRcdCQoJyN0aGUtaWZyYW1lJykuY2hpbGRyZW4oJzpmaXJzdCcpLnVud3JhcCgpO1xyXG5cdH0pOyovXHJcblx0JCh0aGlzKS5mYWRlT3V0KCk7XHJcbiAgICAgICAgJChcIiN0aGUtaWZyYW1lXCIpLmF0dHIoIFwic3JjXCIsIFwiaHR0cHM6Ly9wbGF5ZXIudmltZW8uY29tL3ZpZGVvLzMzNDY4NzEzMlwiICk7XHJcbiAgICAgICAgJChcIi5pZnJhbWUtZGVzaWduXCIpLmZhZGVPdXQoKTtcclxuXHQkKFwiI3BsYXktYnV0dG9uLWx1eGVcIikuZmFkZUluKCk7XHJcblx0JCgnI3dhdGNoLXZpZGVvLWljb24nKS5jc3MoJ3BvaW50ZXItZXZlbnRzJywgJ2F1dG8nKTtcclxuXHQkKCcjd2F0Y2gtdmlkZW8taWNvbicpLmNzcygnY3Vyc29yJywgJ3BvaW50ZXInKTtcclxuXHQkKFwiI2NhbGwtb3V0XCIpLmZhZGVJbigpO1xyXG59KTtcclxuXHJcbiQoXCIjcGxheS1idXR0b24tbHV4ZSwgI3dhdGNoLXZpZGVvLWljb25cIikub24oXCJjbGlja1wiLCBmdW5jdGlvbihldil7XHJcblx0JCgnI3dhdGNoLXZpZGVvLWljb24nKS5jc3MoJ3BvaW50ZXItZXZlbnRzJywgJ25vbmUnKTtcclxuXHQkKCcjd2F0Y2gtdmlkZW8taWNvbicpLmNzcygnY3Vyc29yJywgJ2F1dG8nKTtcclxuXHQkKFwiI3BsYXktYnV0dG9uLWx1eGVcIikuZmFkZU91dCgpO1xyXG5cdCQoXCIjdmlkZW8tY2xvc2VcIikuZmFkZUluKCk7XHJcbiAgICAgICAgJChcIiN0aGUtaWZyYW1lXCIpLmF0dHIoIFwic3JjXCIsICQoXCIjdGhlLWlmcmFtZVwiKS5hdHRyKFwic3JjXCIpLmNvbmNhdChcIj9hdXRvcGxheT0xXCIpICk7XHJcblx0JChcIiNjYWxsLW91dFwiKS5mYWRlT3V0KCk7XHJcblx0JChcIi5pZnJhbWUtZGVzaWduXCIpLmZhZGVJbigpO1xyXG5cdGV2LnByZXZlbnREZWZhdWx0KCk7XHJcblxyXG59KTtcclxuXHJcblxyXG4gICQoXCIjaW5mby13cmFwIC5jb2wtbWQtNFwiKS5vbihcImNsaWNrXCIsIGZ1bmN0aW9uKCl7XHJcbiAgXHQkKFwiI2luZm8td3JhcCAuY29sLW1kLTQgcFwiKS5yZW1vdmVDbGFzcyhcInNlbGVjdGVkXCIpO1xyXG4gIFx0JCh0aGlzKS5maW5kKFwicFwiKS5hZGRDbGFzcyhcInNlbGVjdGVkXCIpO1xyXG4gICAgdmFyIHNlY3Rpb24gPSAkKHRoaXMpLmF0dHIoXCJmb3JcIik7XHJcbiAgICAvL2hpZGUgYWxsIG9mIHRoZW0gZmlyc3RcclxuICAgICQoXCIjc3BlY3MtY29udGVudCwgI3ByaWNpbmctY29udGVudCwgI3JlbW90ZS1jb250ZW50XCIpLmNzcyhcImRpc3BsYXlcIiwgXCJub25lXCIpO1xyXG4gICAgLy9kaXNwbGF5IHRoZSBvbmUgdGhhdCB3YXMgY2xpY2tlZFxyXG4gICAgJChcIiNcIitzZWN0aW9uKS5mYWRlSW4oKTtcclxuICB9KTtcclxuXHJcblx0Ly9BREQgVE8gQ0FSVCBDQUxDVUxBVElPTlNcclxuXHQkKFwiLm1hdHRyZXNzLXNpemUsICN3YXJyYW50eVwiKS5vbihcImNoYW5nZVwiLCBmdW5jdGlvbigpe1xyXG5cclxuXHRcdHZhciBpZCA9ICQoXCIubWF0dHJlc3Mtc2l6ZVwiKS52YWwoKTtcclxuXHRcdHZhciBwcmljZSA7XHJcblx0XHR2YXIgZGltZW5zaW9ucyA7XHJcblx0XHR2YXIgd2FycmFudHkgPSBcIlwiO1xyXG5cclxuXHRcdGlmIChpZCA9PSBcIjE3NVwiKXtcclxuXHRcdFx0cHJpY2UgPSBOdW1iZXIoICQoXCIjdHduLXByaWNlXCIpLnRleHQoKSApIDtcclxuXHRcdFx0ZGltZW5zaW9ucyA9IFwiVHdpbiBTaXplIFwiICsgJChcIiN0d24tZFwiKS50ZXh0KCkgO1xyXG5cclxuXHRcdFx0aWYgKCQoJyN3YXJyYW50eScpLmlzKCc6Y2hlY2tlZCcpKXtcclxuXHRcdFx0XHR3YXJyYW50eSA9IDE4NCA7XHJcblx0XHRcdFx0cHJpY2UgKz0gMjc5IDtcclxuXHRcdFx0fVxyXG5cdFx0fVxyXG5cdFx0ZWxzZSBpZiAoaWQgPT0gXCIxNzdcIil7XHJcblx0XHRcdHByaWNlID0gTnVtYmVyKCAkKFwiI3Fubi1wcmljZVwiKS50ZXh0KCkgKSA7XHJcblx0XHRcdGRpbWVuc2lvbnMgPSBcIlF1ZWVuIFNpemUgXCIgKyAkKFwiI3Fubi1kXCIpLnRleHQoKSA7XHJcblxyXG5cdFx0XHRpZiAoJCgnI3dhcnJhbnR5JykuaXMoJzpjaGVja2VkJykpe1xyXG5cdFx0XHRcdHdhcnJhbnR5ID0gMTc4IDtcclxuXHRcdFx0XHRwcmljZSArPSAzNzkgO1xyXG5cdFx0XHR9XHJcblx0XHR9XHJcblx0XHRlbHNlIGlmIChpZCA9PSBcIjJ4MTc1XCIpe1xyXG5cdFx0XHRwcmljZSA9IE51bWJlciggJChcIiNrbmctcHJpY2VcIikudGV4dCgpICkgO1xyXG5cdFx0XHRkaW1lbnNpb25zID0gXCJTcGxpdCBLaW5nIFNpemUgXCIgKyAkKFwiI2tuZy1kXCIpLnRleHQoKSA7XHJcblxyXG5cdFx0XHRpZiAoJCgnI3dhcnJhbnR5JykuaXMoJzpjaGVja2VkJykpe1xyXG5cdFx0XHRcdHdhcnJhbnR5ID0gMTc4IDtcclxuXHRcdFx0XHRwcmljZSArPSAzNzkgO1xyXG5cdFx0XHR9XHJcblx0XHR9XHJcblxyXG5cdFx0JCgnI2RwcmljZScpLmh0bWwoJyQnICsgcHJpY2UpO1xyXG5cdFx0JCgnI3NpemUtZGltZW5zaW9ucycpLnRleHQoZGltZW5zaW9ucyk7XHJcblx0XHQkKFwiI21haW5fYWRkX3RvX2NhcnRfYWRqXCIpLmF0dHIoXCJocmVmXCIsIFwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9XCIraWQrXCIsXCIrd2FycmFudHkpO1xyXG5cclxuXHRcdCQoXCIuYWZmaXJtLWFzLWxvdy1hc1wiKS5hdHRyKFwiZGF0YS1hbW91bnRcIiwgcHJpY2UrXCIwMFwiKTtcclxuXHJcbiAgICBcdGlmIChwcmljZSA8PSAnMTAwMCcpIHtcclxuICAgIFx0ICAgICQoXCIuYWZmaXJtLWFzLWxvdy1hc1wiKS5hdHRyKFwiZGF0YS1wcm9tby1pZFwiLFwicHJvbW9fc2V0X3BxXzFcIik7XHJcbiAgICBcdH1cclxuICAgIFx0ZWxzZSBpZiAocHJpY2UgPD0gJzE1MDAnKSB7XHJcbiAgICBcdCAgICAkKFwiLmFmZmlybS1hcy1sb3ctYXNcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIixcInByb21vX3NldF9wcV8yXCIpO1xyXG4gICAgXHR9XHJcbiAgICBcdGVsc2UgaWYgKHByaWNlIDw9ICcyNDUwJykge1xyXG4gICAgXHQgICAgJChcIi5hZmZpcm0tYXMtbG93LWFzXCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsXCJwcm9tb19zZXRfcHFfM1wiKTtcclxuICAgIFx0fVxyXG4gICAgXHRlbHNlIGlmIChwcmljZSA+ICcyNDUxJykge1xyXG4gICAgXHQgICAgJChcIi5hZmZpcm0tYXMtbG93LWFzXCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsXCJwcm9tb19zZXRfcHFfNFwiKTtcclxuICAgIFx0fVxyXG5cclxuXHQgICAgICAvL3JlZnJlc2ggdGhlIFVJXHJcblx0ICAgICAgYWZmaXJtLnVpLnJlZnJlc2goKTtcclxuXHJcblx0fSk7XHJcblxyXG59KTtcclxuIl0sInNvdXJjZVJvb3QiOiIifQ==