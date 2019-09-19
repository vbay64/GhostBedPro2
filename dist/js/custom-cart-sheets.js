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
/******/ 	return __webpack_require__(__webpack_require__.s = 5);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/custom-cart-sheets.js":
/*!**************************************!*\
  !*** ./src/js/custom-cart-sheets.js ***!
  \**************************************/
/*! no static exports found */
/***/ (function(module, exports) {

$(document).ready(function () {
  $('.custom-cart-crv').click(function () {
    $(this).siblings('input:checkbox').prop('checked', false);
  });
  $('[data-toggle="tooltip"]').tooltip();
  $("#layers_tab").click(function () {
    $('.toggle').hide();
    $('#b').show();
    $(this).parent().addClass("border-highlight");
    $(this).parent().removeClass("not-selected");

    if ($("#pricing_tab").parent().hasClass("border-highlight")) {
      $("#pricing_tab").parent().removeClass("border-highlight");
      $("#pricing_tab").parent().addClass("not-selected");
    }

    if ($("#specs_tab").parent().hasClass("border-highlight")) {
      $("#specs_tab").parent().removeClass("border-highlight");
      $("#specs_tab").parent().addClass("not-selected");
    }
  });
  $(".video").click(function () {
    $.fancybox({
      'padding': 0,
      'autoScale': false,
      'transitionIn': 'none',
      'transitionOut': 'none',
      'title': this.title,
      'width': 640,
      'height': 385,
      'href': this.href.replace(new RegExp("watch\\?v=", "i"), 'v/'),
      'type': 'swf',
      'swf': {
        'wmode': 'transparent',
        'allowfullscreen': 'true'
      }
    });
    return false;
  });
  $(".thumbnail-box").hover(function () {
    $(this).css("box-shadow", "#78bc33 0px 0px 6px 3px, inset #45ad00 -7px 5px 0px");
  }, function () {
    $(this).css("box-shadow", "none");
  });
  $("#pricing_tab").click(function () {
    $('.toggle').hide();
    $('#a').show();
    $(this).parent().addClass("border-highlight");
    $(this).parent().removeClass("not-selected");

    if ($("#layers_tab").parent().hasClass("border-highlight")) {
      $("#layers_tab").parent().removeClass("border-highlight");
      $("#layers_tab").parent().addClass("not-selected");
    }

    if ($("#specs_tab").parent().hasClass("border-highlight")) {
      $("#specs_tab").parent().removeClass("border-highlight");
      $("#specs_tab").parent().addClass("not-selected");
    }
  });
  $("#specs_tab").click(function () {
    $('.toggle').hide();
    $('#c').show();
    $(this).parent().addClass("border-highlight");
    $(this).parent().removeClass("not-selected");

    if ($("#pricing_tab").parent().hasClass("border-highlight")) {
      $("#pricing_tab").parent().removeClass("border-highlight");
      $("#pricing_tab").parent().addClass("not-selected");
    }

    if ($("#layers_tab").parent().hasClass("border-highlight")) {
      $("#layers_tab").parent().removeClass("border-highlight");
      $("#layers_tab").parent().addClass("not-selected");
    }
  });
  var totalPrice;
  var m = new Bed();
  $("#main-form, #main-form2").on("click", function () {
    //default prices
    //desktop price
    var nprice = "";
    var nsize = "";
    var sheetsType = ""; //desktop url

    var nurl = ""; //desktop coupon

    var coupon = '';

    if ($('.mattress-size').val() == 'twnmat') {
      nsize = 1;
    } else if ($('.mattress-size').val() == 'xlmat') {
      nsize = 2;
    } else if ($('.mattress-size').val() == 'fllmat') {
      nsize = 3;
    } else if ($('.mattress-size').val() == 'qnnmat') {
      nsize = 4;
    } else if ($('.mattress-size').val() == 'kngmat') {
      nsize = 5;
    } else if ($('.mattress-size').val() == 'ckgmat') {
      nsize = 6;
    } else if ($('.mattress-size').val() == 'splitkmat') {
      nsize = 7;
    } //check if grey or white sheets is selected


    if ($('#white').is(':checked')) {
      sheetsType = 2;
      $("#main-carousel").addClass("white-sheets");
      $("#main-carousel").removeClass("grey-sheets");
    } else {
      sheetsType = 3;
      $("#main-carousel").addClass("grey-sheets");
      $("#main-carousel").removeClass("white-sheets");
    } //end mattress size selection


    nprice = m.getAccessoryPrice(sheetsType, nsize);
    nurl = m.getAccessoryID(sheetsType, nsize);
    totalPrice = nprice;
    $("#main_add_to_cart").attr("data-product_id", nurl);
    $("#main_add_to_cart").attr("href", "/cart/?fill_cart=" + nurl); //set price dynamically on page

    var dprice = document.getElementById('dprice');
    var description = document.getElementById('set-description');
    dprice.innerHTML = "$" + nprice;

    if ($('.mattress-size').val() == 'twnmat') {
      description.innerHTML = "Includes: 1 Pillow Case, 1 Top Sheet, 1 Fitted Sheet";
    } else if ($('.mattress-size').val() == 'xlmat') {
      description.innerHTML = "Includes: 1 Pillow Case, 1 Top Sheet, 1 Fitted Sheet";
    } else if ($('.mattress-size').val() == 'fllmat') {
      description.innerHTML = "Includes: 2 Pillow Cases, 1 Top Sheet, 1 Fitted Sheet";
    } else if ($('.mattress-size').val() == 'qnnmat') {
      description.innerHTML = "Includes: 2 Queen Pillow Cases, 1 Top Sheet, 1 Fitted Sheet";
    } else if ($('.mattress-size').val() == 'kngmat') {
      description.innerHTML = "Includes: 2 Queen Pillow Cases, 2 FREE King Pillow Cases, 1 Top Sheet, 1 Fitted Sheet";
    } else if ($('.mattress-size').val() == 'ckgmat') {
      description.innerHTML = "Includes: 2 Queen Pillow Cases, 2 FREE King Pillow Cases, 1 Top Sheet, 1 Fitted Sheet";
    } else if ($('.mattress-size').val() == 'splitkmat') {
      description.innerHTML = "Includes: 2 Queen Pillow Cases, 2 FREE King Pillow Cases, 1 Top Sheet, 2 Fitted Sheets";
    }

    var linksContainer = document.getElementById("linksContainer"); //linksContainer.innerHTML="<a href=\"/checkout/?fill_cart="+nurl+","+selval1+","+selval2+","+selval3+"&apply_coupon="+coupon+"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";

    affirmUpdate();
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      'name': 'GhostBed Luxe Mattress',
      'id': nurl,
      'price': totalPrice,
      'brand': 'GhostBed'
    });
  }); //# sourceURL=pen.js

  function affirmUpdate(obj) {
    $(".affirm-as-low-as").attr("data-amount", totalPrice + "00");
    $('.affirm-as-low-as').data('amount', totalPrice + '00');
    affirm.ui.refresh();
  }
});

/***/ }),

/***/ 5:
/*!********************************************!*\
  !*** multi ./src/js/custom-cart-sheets.js ***!
  \********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\custom-cart-sheets.js */"./src/js/custom-cart-sheets.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2N1c3RvbS1jYXJ0LXNoZWV0cy5qcyJdLCJuYW1lcyI6WyIkIiwiZG9jdW1lbnQiLCJyZWFkeSIsImNsaWNrIiwic2libGluZ3MiLCJwcm9wIiwidG9vbHRpcCIsImhpZGUiLCJzaG93IiwicGFyZW50IiwiYWRkQ2xhc3MiLCJyZW1vdmVDbGFzcyIsImhhc0NsYXNzIiwiZmFuY3lib3giLCJ0aXRsZSIsImhyZWYiLCJyZXBsYWNlIiwiUmVnRXhwIiwiaG92ZXIiLCJjc3MiLCJ0b3RhbFByaWNlIiwibSIsIkJlZCIsIm9uIiwibnByaWNlIiwibnNpemUiLCJzaGVldHNUeXBlIiwibnVybCIsImNvdXBvbiIsInZhbCIsImlzIiwiZ2V0QWNjZXNzb3J5UHJpY2UiLCJnZXRBY2Nlc3NvcnlJRCIsImF0dHIiLCJkcHJpY2UiLCJnZXRFbGVtZW50QnlJZCIsImRlc2NyaXB0aW9uIiwiaW5uZXJIVE1MIiwibGlua3NDb250YWluZXIiLCJhZmZpcm1VcGRhdGUiLCJ3aW5kb3ciLCJkYXRhTGF5ZXIiLCJwdXNoIiwib2JqIiwiZGF0YSIsImFmZmlybSIsInVpIiwicmVmcmVzaCJdLCJtYXBwaW5ncyI6IjtBQUFBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOzs7QUFHQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0Esa0RBQTBDLGdDQUFnQztBQUMxRTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGdFQUF3RCxrQkFBa0I7QUFDMUU7QUFDQSx5REFBaUQsY0FBYztBQUMvRDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsaURBQXlDLGlDQUFpQztBQUMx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TyxpQkFBVyxDQUFDQyxTQUFaLEdBQXdCLHVGQUF4QjtBQUNELEtBRkksTUFHQSxJQUFHckMsQ0FBQyxDQUFDLGdCQUFELENBQUQsQ0FBb0I2QixHQUFwQixNQUE2QixRQUFoQyxFQUEwQztBQUM3Q08saUJBQVcsQ0FBQ0MsU0FBWixHQUF3Qix1RkFBeEI7QUFDRCxLQUZJLE1BR0EsSUFBR3JDLENBQUMsQ0FBQyxnQkFBRCxDQUFELENBQW9CNkIsR0FBcEIsTUFBNkIsV0FBaEMsRUFBNkM7QUFDaERPLGlCQUFXLENBQUNDLFNBQVosR0FBd0Isd0ZBQXhCO0FBQ0Q7O0FBRUQsUUFBSUMsY0FBYyxHQUFHckMsUUFBUSxDQUFDa0MsY0FBVCxDQUF3QixnQkFBeEIsQ0FBckIsQ0FuRitDLENBb0YvQzs7QUFFQUksZ0JBQVk7QUFFWkMsVUFBTSxDQUFDQyxTQUFQLEdBQW1CRCxNQUFNLENBQUNDLFNBQVAsSUFBb0IsRUFBdkM7QUFDQUEsYUFBUyxDQUFDQyxJQUFWLENBQWU7QUFDZixjQUFRLHdCQURPO0FBRWYsWUFBTWYsSUFGUztBQUdmLGVBQVNQLFVBSE07QUFJZixlQUFTO0FBSk0sS0FBZjtBQU1MLEdBL0ZDLEVBdkYwQixDQXdMMUI7O0FBQ0EsV0FBU21CLFlBQVQsQ0FBdUJJLEdBQXZCLEVBQTRCO0FBQ3pCM0MsS0FBQyxDQUFDLG1CQUFELENBQUQsQ0FBdUJpQyxJQUF2QixDQUE0QixhQUE1QixFQUEwQ2IsVUFBVSxHQUFDLElBQXJEO0FBQ0FwQixLQUFDLENBQUMsbUJBQUQsQ0FBRCxDQUF1QjRDLElBQXZCLENBQTRCLFFBQTVCLEVBQXNDeEIsVUFBVSxHQUFDLElBQWpEO0FBQ0F5QixVQUFNLENBQUNDLEVBQVAsQ0FBVUMsT0FBVjtBQUNGO0FBQ0YsQ0E5TEQsRSIsImZpbGUiOiJjdXN0b20tY2FydC1zaGVldHMuanMiLCJzb3VyY2VzQ29udGVudCI6WyIgXHQvLyBUaGUgbW9kdWxlIGNhY2hlXG4gXHR2YXIgaW5zdGFsbGVkTW9kdWxlcyA9IHt9O1xuXG4gXHQvLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuIFx0ZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXG4gXHRcdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuIFx0XHRpZihpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSkge1xuIFx0XHRcdHJldHVybiBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXS5leHBvcnRzO1xuIFx0XHR9XG4gXHRcdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG4gXHRcdHZhciBtb2R1bGUgPSBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSA9IHtcbiBcdFx0XHRpOiBtb2R1bGVJZCxcbiBcdFx0XHRsOiBmYWxzZSxcbiBcdFx0XHRleHBvcnRzOiB7fVxuIFx0XHR9O1xuXG4gXHRcdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuIFx0XHRtb2R1bGVzW21vZHVsZUlkXS5jYWxsKG1vZHVsZS5leHBvcnRzLCBtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuIFx0XHQvLyBGbGFnIHRoZSBtb2R1bGUgYXMgbG9hZGVkXG4gXHRcdG1vZHVsZS5sID0gdHJ1ZTtcblxuIFx0XHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuIFx0XHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG4gXHR9XG5cblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGVzIG9iamVjdCAoX193ZWJwYWNrX21vZHVsZXNfXylcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubSA9IG1vZHVsZXM7XG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlIGNhY2hlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmMgPSBpbnN0YWxsZWRNb2R1bGVzO1xuXG4gXHQvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9uIGZvciBoYXJtb255IGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uZCA9IGZ1bmN0aW9uKGV4cG9ydHMsIG5hbWUsIGdldHRlcikge1xuIFx0XHRpZighX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIG5hbWUpKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIG5hbWUsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBnZXR0ZXIgfSk7XG4gXHRcdH1cbiBcdH07XG5cbiBcdC8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uciA9IGZ1bmN0aW9uKGV4cG9ydHMpIHtcbiBcdFx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG4gXHRcdH1cbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbiBcdH07XG5cbiBcdC8vIGNyZWF0ZSBhIGZha2UgbmFtZXNwYWNlIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDE6IHZhbHVlIGlzIGEgbW9kdWxlIGlkLCByZXF1aXJlIGl0XG4gXHQvLyBtb2RlICYgMjogbWVyZ2UgYWxsIHByb3BlcnRpZXMgb2YgdmFsdWUgaW50byB0aGUgbnNcbiBcdC8vIG1vZGUgJiA0OiByZXR1cm4gdmFsdWUgd2hlbiBhbHJlYWR5IG5zIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDh8MTogYmVoYXZlIGxpa2UgcmVxdWlyZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy50ID0gZnVuY3Rpb24odmFsdWUsIG1vZGUpIHtcbiBcdFx0aWYobW9kZSAmIDEpIHZhbHVlID0gX193ZWJwYWNrX3JlcXVpcmVfXyh2YWx1ZSk7XG4gXHRcdGlmKG1vZGUgJiA4KSByZXR1cm4gdmFsdWU7XG4gXHRcdGlmKChtb2RlICYgNCkgJiYgdHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyAmJiB2YWx1ZSAmJiB2YWx1ZS5fX2VzTW9kdWxlKSByZXR1cm4gdmFsdWU7XG4gXHRcdHZhciBucyA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18ucihucyk7XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShucywgJ2RlZmF1bHQnLCB7IGVudW1lcmFibGU6IHRydWUsIHZhbHVlOiB2YWx1ZSB9KTtcbiBcdFx0aWYobW9kZSAmIDIgJiYgdHlwZW9mIHZhbHVlICE9ICdzdHJpbmcnKSBmb3IodmFyIGtleSBpbiB2YWx1ZSkgX193ZWJwYWNrX3JlcXVpcmVfXy5kKG5zLCBrZXksIGZ1bmN0aW9uKGtleSkgeyByZXR1cm4gdmFsdWVba2V5XTsgfS5iaW5kKG51bGwsIGtleSkpO1xuIFx0XHRyZXR1cm4gbnM7XG4gXHR9O1xuXG4gXHQvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5uID0gZnVuY3Rpb24obW9kdWxlKSB7XG4gXHRcdHZhciBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuIFx0XHRcdGZ1bmN0aW9uIGdldERlZmF1bHQoKSB7IHJldHVybiBtb2R1bGVbJ2RlZmF1bHQnXTsgfSA6XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0TW9kdWxlRXhwb3J0cygpIHsgcmV0dXJuIG1vZHVsZTsgfTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kKGdldHRlciwgJ2EnLCBnZXR0ZXIpO1xuIFx0XHRyZXR1cm4gZ2V0dGVyO1xuIFx0fTtcblxuIFx0Ly8gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSBmdW5jdGlvbihvYmplY3QsIHByb3BlcnR5KSB7IHJldHVybiBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqZWN0LCBwcm9wZXJ0eSk7IH07XG5cbiBcdC8vIF9fd2VicGFja19wdWJsaWNfcGF0aF9fXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiO1xuXG5cbiBcdC8vIExvYWQgZW50cnkgbW9kdWxlIGFuZCByZXR1cm4gZXhwb3J0c1xuIFx0cmV0dXJuIF9fd2VicGFja19yZXF1aXJlX18oX193ZWJwYWNrX3JlcXVpcmVfXy5zID0gNSk7XG4iLCIkKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbigpe1xyXG4gICQoJy5jdXN0b20tY2FydC1jcnYnKS5jbGljayhmdW5jdGlvbigpIHtcclxuICAgICAgJCh0aGlzKS5zaWJsaW5ncygnaW5wdXQ6Y2hlY2tib3gnKS5wcm9wKCdjaGVja2VkJywgZmFsc2UpO1xyXG4gIH0pO1xyXG5cclxuJCgnW2RhdGEtdG9nZ2xlPVwidG9vbHRpcFwiXScpLnRvb2x0aXAoKTtcclxuXHJcbiAgJChcIiNsYXllcnNfdGFiXCIpLmNsaWNrKGZ1bmN0aW9uICgpIHtcclxuICAkKCcudG9nZ2xlJykuaGlkZSgpO1xyXG4gICQoJyNiJykuc2hvdygpO1xyXG5cclxuICAkKHRoaXMpLnBhcmVudCgpLmFkZENsYXNzKFwiYm9yZGVyLWhpZ2hsaWdodFwiKTtcclxuICAkKHRoaXMpLnBhcmVudCgpLnJlbW92ZUNsYXNzKFwibm90LXNlbGVjdGVkXCIpO1xyXG5cclxuICBpZiAoJChcIiNwcmljaW5nX3RhYlwiKS5wYXJlbnQoKS5oYXNDbGFzcyhcImJvcmRlci1oaWdobGlnaHRcIikpIHtcclxuICAgICQoXCIjcHJpY2luZ190YWJcIikucGFyZW50KCkucmVtb3ZlQ2xhc3MoXCJib3JkZXItaGlnaGxpZ2h0XCIpO1xyXG4gICAgJChcIiNwcmljaW5nX3RhYlwiKS5wYXJlbnQoKS5hZGRDbGFzcyhcIm5vdC1zZWxlY3RlZFwiKTtcclxuICB9XHJcbiAgaWYgKCQoXCIjc3BlY3NfdGFiXCIpLnBhcmVudCgpLmhhc0NsYXNzKFwiYm9yZGVyLWhpZ2hsaWdodFwiKSkge1xyXG4gICAgJChcIiNzcGVjc190YWJcIikucGFyZW50KCkucmVtb3ZlQ2xhc3MoXCJib3JkZXItaGlnaGxpZ2h0XCIpO1xyXG4gICAgJChcIiNzcGVjc190YWJcIikucGFyZW50KCkuYWRkQ2xhc3MoXCJub3Qtc2VsZWN0ZWRcIik7XHJcbiAgfVxyXG5cclxufSk7XHJcblxyXG4kKFwiLnZpZGVvXCIpLmNsaWNrKGZ1bmN0aW9uICgpIHtcclxuICAkLmZhbmN5Ym94KHtcclxuICAgICdwYWRkaW5nJzogMCxcclxuICAgICdhdXRvU2NhbGUnOiBmYWxzZSxcclxuICAgICd0cmFuc2l0aW9uSW4nOiAnbm9uZScsXHJcbiAgICAndHJhbnNpdGlvbk91dCc6ICdub25lJyxcclxuICAgICd0aXRsZSc6IHRoaXMudGl0bGUsXHJcbiAgICAnd2lkdGgnOiA2NDAsXHJcbiAgICAnaGVpZ2h0JzogMzg1LFxyXG4gICAgJ2hyZWYnOiB0aGlzLmhyZWYucmVwbGFjZShuZXcgUmVnRXhwKFwid2F0Y2hcXFxcP3Y9XCIsIFwiaVwiKSwgJ3YvJyksXHJcbiAgICAndHlwZSc6ICdzd2YnLFxyXG4gICAgJ3N3Zic6IHtcclxuICAgICAgJ3dtb2RlJzogJ3RyYW5zcGFyZW50JyxcclxuICAgICAgJ2FsbG93ZnVsbHNjcmVlbic6ICd0cnVlJ1xyXG4gICAgfVxyXG4gIH0pO1xyXG5cclxuICByZXR1cm4gZmFsc2U7XHJcbn0pO1xyXG4kKFwiLnRodW1ibmFpbC1ib3hcIikuaG92ZXIoZnVuY3Rpb24gKCkge1xyXG4gICQodGhpcykuY3NzKFwiYm94LXNoYWRvd1wiLCBcIiM3OGJjMzMgMHB4IDBweCA2cHggM3B4LCBpbnNldCAjNDVhZDAwIC03cHggNXB4IDBweFwiKTtcclxufSwgZnVuY3Rpb24gKCkge1xyXG4gICQodGhpcykuY3NzKFwiYm94LXNoYWRvd1wiLCBcIm5vbmVcIik7XHJcbn0pO1xyXG5cclxuICAkKFwiI3ByaWNpbmdfdGFiXCIpLmNsaWNrKGZ1bmN0aW9uICgpIHtcclxuICAgICQoJy50b2dnbGUnKS5oaWRlKCk7XHJcbiAgICAkKCcjYScpLnNob3coKTtcclxuXHJcbiAgICAkKHRoaXMpLnBhcmVudCgpLmFkZENsYXNzKFwiYm9yZGVyLWhpZ2hsaWdodFwiKTtcclxuICAgICQodGhpcykucGFyZW50KCkucmVtb3ZlQ2xhc3MoXCJub3Qtc2VsZWN0ZWRcIik7XHJcblxyXG4gICAgaWYgKCQoXCIjbGF5ZXJzX3RhYlwiKS5wYXJlbnQoKS5oYXNDbGFzcyhcImJvcmRlci1oaWdobGlnaHRcIikpIHtcclxuICAgICAgJChcIiNsYXllcnNfdGFiXCIpLnBhcmVudCgpLnJlbW92ZUNsYXNzKFwiYm9yZGVyLWhpZ2hsaWdodFwiKTtcclxuICAgICAgJChcIiNsYXllcnNfdGFiXCIpLnBhcmVudCgpLmFkZENsYXNzKFwibm90LXNlbGVjdGVkXCIpO1xyXG4gICAgfVxyXG4gICAgaWYgKCQoXCIjc3BlY3NfdGFiXCIpLnBhcmVudCgpLmhhc0NsYXNzKFwiYm9yZGVyLWhpZ2hsaWdodFwiKSkge1xyXG4gICAgICAkKFwiI3NwZWNzX3RhYlwiKS5wYXJlbnQoKS5yZW1vdmVDbGFzcyhcImJvcmRlci1oaWdobGlnaHRcIik7XHJcbiAgICAgICQoXCIjc3BlY3NfdGFiXCIpLnBhcmVudCgpLmFkZENsYXNzKFwibm90LXNlbGVjdGVkXCIpO1xyXG4gICAgfVxyXG4gIH0pO1xyXG5cclxuICAkKFwiI3NwZWNzX3RhYlwiKS5jbGljayhmdW5jdGlvbiAoKSB7XHJcbiAgICAkKCcudG9nZ2xlJykuaGlkZSgpO1xyXG4gICAgJCgnI2MnKS5zaG93KCk7XHJcblxyXG4gICAgJCh0aGlzKS5wYXJlbnQoKS5hZGRDbGFzcyhcImJvcmRlci1oaWdobGlnaHRcIik7XHJcbiAgICAkKHRoaXMpLnBhcmVudCgpLnJlbW92ZUNsYXNzKFwibm90LXNlbGVjdGVkXCIpO1xyXG5cclxuICAgIGlmICgkKFwiI3ByaWNpbmdfdGFiXCIpLnBhcmVudCgpLmhhc0NsYXNzKFwiYm9yZGVyLWhpZ2hsaWdodFwiKSkge1xyXG4gICAgICAkKFwiI3ByaWNpbmdfdGFiXCIpLnBhcmVudCgpLnJlbW92ZUNsYXNzKFwiYm9yZGVyLWhpZ2hsaWdodFwiKTtcclxuICAgICAgJChcIiNwcmljaW5nX3RhYlwiKS5wYXJlbnQoKS5hZGRDbGFzcyhcIm5vdC1zZWxlY3RlZFwiKTtcclxuICAgIH1cclxuICAgIGlmICgkKFwiI2xheWVyc190YWJcIikucGFyZW50KCkuaGFzQ2xhc3MoXCJib3JkZXItaGlnaGxpZ2h0XCIpKSB7XHJcbiAgICAgICQoXCIjbGF5ZXJzX3RhYlwiKS5wYXJlbnQoKS5yZW1vdmVDbGFzcyhcImJvcmRlci1oaWdobGlnaHRcIik7XHJcbiAgICAgICQoXCIjbGF5ZXJzX3RhYlwiKS5wYXJlbnQoKS5hZGRDbGFzcyhcIm5vdC1zZWxlY3RlZFwiKTtcclxuICAgIH1cclxuICB9KTtcclxuXHJcbiAgdmFyIHRvdGFsUHJpY2UgO1xyXG4gIHZhciBtID0gbmV3IEJlZCgpO1xyXG5cclxuICAkKFwiI21haW4tZm9ybSwgI21haW4tZm9ybTJcIikub24oXCJjbGlja1wiLCBmdW5jdGlvbigpe1xyXG5cclxuICAgICAgLy9kZWZhdWx0IHByaWNlc1xyXG4gICAgXHQvL2Rlc2t0b3AgcHJpY2VcclxuICAgICAgICB2YXIgbnByaWNlID0gXCJcIjtcclxuICAgICAgICB2YXIgbnNpemUgPSBcIlwiO1xyXG4gICAgICAgIHZhciBzaGVldHNUeXBlID0gXCJcIjtcclxuICAgICAgICAvL2Rlc2t0b3AgdXJsXHJcbiAgICAgICAgdmFyIG51cmwgPSBcIlwiO1xyXG4gICAgICAgIC8vZGVza3RvcCBjb3Vwb25cclxuICAgICAgICB2YXIgY291cG9uID0gJyc7XHJcblxyXG4gICAgICAgIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ3R3bm1hdCcgKXtcclxuICAgICAgICAgIG5zaXplID0gMSA7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAneGxtYXQnICl7XHJcbiAgICAgICAgICBuc2l6ZSA9IDIgO1xyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ2ZsbG1hdCcgKXtcclxuICAgICAgICAgIG5zaXplID0gMyA7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAncW5ubWF0JyApe1xyXG4gICAgICAgICAgbnNpemUgPSA0IDtcclxuICAgICAgICB9XHJcbiAgICAgICAgZWxzZSBpZigkKCcubWF0dHJlc3Mtc2l6ZScpLnZhbCgpID09ICdrbmdtYXQnICl7XHJcbiAgICAgICAgICBuc2l6ZSA9IDUgO1xyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ2NrZ21hdCcgKXtcclxuICAgICAgICAgIG5zaXplID0gNiA7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAnc3BsaXRrbWF0JyApe1xyXG4gICAgICAgICAgbnNpemUgPSA3IDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vY2hlY2sgaWYgZ3JleSBvciB3aGl0ZSBzaGVldHMgaXMgc2VsZWN0ZWRcclxuICAgICAgIGlmICgkKCcjd2hpdGUnKS5pcygnOmNoZWNrZWQnKSkge1xyXG4gICAgICAgICBzaGVldHNUeXBlID0gMjtcclxuICAgICAgICAgJChcIiNtYWluLWNhcm91c2VsXCIpLmFkZENsYXNzKFwid2hpdGUtc2hlZXRzXCIpO1xyXG4gICAgICAgICAkKFwiI21haW4tY2Fyb3VzZWxcIikucmVtb3ZlQ2xhc3MoXCJncmV5LXNoZWV0c1wiKTtcclxuICAgICAgIH1cclxuICAgICAgIGVsc2Uge1xyXG4gICAgICAgICBzaGVldHNUeXBlID0gMztcclxuICAgICAgICAgJChcIiNtYWluLWNhcm91c2VsXCIpLmFkZENsYXNzKFwiZ3JleS1zaGVldHNcIik7XHJcbiAgICAgICAgICQoXCIjbWFpbi1jYXJvdXNlbFwiKS5yZW1vdmVDbGFzcyhcIndoaXRlLXNoZWV0c1wiKTtcclxuICAgICAgIH1cclxuXHJcbiAgICAvL2VuZCBtYXR0cmVzcyBzaXplIHNlbGVjdGlvblxyXG4gICAgICBucHJpY2UgPSBtLmdldEFjY2Vzc29yeVByaWNlKHNoZWV0c1R5cGUsIG5zaXplKTtcclxuICAgICAgbnVybCA9IG0uZ2V0QWNjZXNzb3J5SUQoc2hlZXRzVHlwZSwgbnNpemUpO1xyXG5cclxuICAgICAgdG90YWxQcmljZSA9IG5wcmljZTtcclxuXHJcbiAgICAgICQoXCIjbWFpbl9hZGRfdG9fY2FydFwiKS5hdHRyKCBcImRhdGEtcHJvZHVjdF9pZFwiLCBudXJsICkgO1xyXG4gICAgICAkKFwiI21haW5fYWRkX3RvX2NhcnRcIikuYXR0cihcImhyZWZcIiwgXCIvY2FydC8/ZmlsbF9jYXJ0PVwiK251cmwpO1xyXG5cclxuICAgICAgLy9zZXQgcHJpY2UgZHluYW1pY2FsbHkgb24gcGFnZVxyXG4gICAgICB2YXIgZHByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RwcmljZScpO1xyXG4gICAgICB2YXIgZGVzY3JpcHRpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2V0LWRlc2NyaXB0aW9uJyk7XHJcbiAgICAgIGRwcmljZS5pbm5lckhUTUwgPSBcIiRcIitucHJpY2U7XHJcblxyXG5cclxuICAgICAgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAndHdubWF0JyApe1xyXG4gICAgICAgIGRlc2NyaXB0aW9uLmlubmVySFRNTCA9IFwiSW5jbHVkZXM6IDEgUGlsbG93IENhc2UsIDEgVG9wIFNoZWV0LCAxIEZpdHRlZCBTaGVldFwiO1xyXG4gICAgICB9XHJcbiAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAneGxtYXQnICl7XHJcbiAgICAgICAgZGVzY3JpcHRpb24uaW5uZXJIVE1MID0gXCJJbmNsdWRlczogMSBQaWxsb3cgQ2FzZSwgMSBUb3AgU2hlZXQsIDEgRml0dGVkIFNoZWV0XCI7XHJcbiAgICAgIH1cclxuICAgICAgZWxzZSBpZigkKCcubWF0dHJlc3Mtc2l6ZScpLnZhbCgpID09ICdmbGxtYXQnICl7XHJcbiAgICAgICAgZGVzY3JpcHRpb24uaW5uZXJIVE1MID0gXCJJbmNsdWRlczogMiBQaWxsb3cgQ2FzZXMsIDEgVG9wIFNoZWV0LCAxIEZpdHRlZCBTaGVldFwiO1xyXG4gICAgICB9XHJcbiAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAncW5ubWF0JyApe1xyXG4gICAgICAgIGRlc2NyaXB0aW9uLmlubmVySFRNTCA9IFwiSW5jbHVkZXM6IDIgUXVlZW4gUGlsbG93IENhc2VzLCAxIFRvcCBTaGVldCwgMSBGaXR0ZWQgU2hlZXRcIjtcclxuICAgICAgfVxyXG4gICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ2tuZ21hdCcgKXtcclxuICAgICAgICBkZXNjcmlwdGlvbi5pbm5lckhUTUwgPSBcIkluY2x1ZGVzOiAyIFF1ZWVuIFBpbGxvdyBDYXNlcywgMiBGUkVFIEtpbmcgUGlsbG93IENhc2VzLCAxIFRvcCBTaGVldCwgMSBGaXR0ZWQgU2hlZXRcIjtcclxuICAgICAgfVxyXG4gICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ2NrZ21hdCcgKXtcclxuICAgICAgICBkZXNjcmlwdGlvbi5pbm5lckhUTUwgPSBcIkluY2x1ZGVzOiAyIFF1ZWVuIFBpbGxvdyBDYXNlcywgMiBGUkVFIEtpbmcgUGlsbG93IENhc2VzLCAxIFRvcCBTaGVldCwgMSBGaXR0ZWQgU2hlZXRcIjtcclxuICAgICAgfVxyXG4gICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ3NwbGl0a21hdCcgKXtcclxuICAgICAgICBkZXNjcmlwdGlvbi5pbm5lckhUTUwgPSBcIkluY2x1ZGVzOiAyIFF1ZWVuIFBpbGxvdyBDYXNlcywgMiBGUkVFIEtpbmcgUGlsbG93IENhc2VzLCAxIFRvcCBTaGVldCwgMiBGaXR0ZWQgU2hlZXRzXCI7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIHZhciBsaW5rc0NvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwibGlua3NDb250YWluZXJcIik7XHJcbiAgICAgIC8vbGlua3NDb250YWluZXIuaW5uZXJIVE1MPVwiPGEgaHJlZj1cXFwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9XCIrbnVybCtcIixcIitzZWx2YWwxK1wiLFwiK3NlbHZhbDIrXCIsXCIrc2VsdmFsMytcIiZhcHBseV9jb3Vwb249XCIrY291cG9uK1wiXFxcIiBzdHlsZT1cXFwidGV4dC1kZWNvcmF0aW9uOm5vbmU7XFxcIj48c3BhbiBjbGFzcz1cXFwiY3VzdG9tLWNhcnQtc2hvcFxcXCI+QWRkIHRvIENhcnQ8L3NwYW4+PC9hPlwiO1xyXG5cclxuICAgICAgYWZmaXJtVXBkYXRlKCk7XHJcblxyXG4gICAgICB3aW5kb3cuZGF0YUxheWVyID0gd2luZG93LmRhdGFMYXllciB8fCBbXVxyXG4gICAgICBkYXRhTGF5ZXIucHVzaCh7XHJcbiAgICAgICduYW1lJzogJ0dob3N0QmVkIEx1eGUgTWF0dHJlc3MnLFxyXG4gICAgICAnaWQnOiBudXJsLFxyXG4gICAgICAncHJpY2UnOiB0b3RhbFByaWNlLFxyXG4gICAgICAnYnJhbmQnOiAnR2hvc3RCZWQnXHJcbiAgICB9KTtcclxufSk7XHJcblxyXG4gIC8vIyBzb3VyY2VVUkw9cGVuLmpzXHJcbiAgZnVuY3Rpb24gYWZmaXJtVXBkYXRlIChvYmopIHtcclxuICBcdFx0ICQoXCIuYWZmaXJtLWFzLWxvdy1hc1wiKS5hdHRyKFwiZGF0YS1hbW91bnRcIix0b3RhbFByaWNlK1wiMDBcIik7XHJcbiAgXHRcdCAkKCcuYWZmaXJtLWFzLWxvdy1hcycpLmRhdGEoJ2Ftb3VudCcsIHRvdGFsUHJpY2UrJzAwJyk7XHJcbiAgXHRcdCBhZmZpcm0udWkucmVmcmVzaCgpO1xyXG4gIH1cclxufSk7XHJcbiJdLCJzb3VyY2VSb290IjoiIn0=