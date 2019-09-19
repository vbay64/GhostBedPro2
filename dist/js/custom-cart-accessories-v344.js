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
/******/ 	return __webpack_require__(__webpack_require__.s = 3);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/custom-cart-accessories-v344.js":
/*!************************************************!*\
  !*** ./src/js/custom-cart-accessories-v344.js ***!
  \************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

$('.custom-cart-crv').click(function () {
  $(this).siblings('input:checkbox').prop('checked', false);
});
var m = new Bed(1);
var currentID = '';
var totalPrice = 0;

function updateCart() {
  $(".cartcontents").load(window.location.href + " .cartcontents", function () {
    $(this).children(':first').unwrap();
  });
} // ADD TO CART BUTTON AJAX EVENT


$(document).on('click', '.add_to_cart_button', function (e) {
  e.preventDefault();
  var id = "#" + $(this).attr('id');
  var url = $(id).attr("href");
  $(this).find('.loader-custom').show(); //ajax add on click and reload the button

  $.ajax({
    type: 'GET',
    url: url,
    complete: function complete(text) {
      //show success message
      $(id).find('.loader-custom').hide();
      $(id).parent().find('.view-cart').fadeIn(1000);
      $(id).parent().find('.success-message').css('visibility', 'visible').hide().show("slide", {
        direction: "left"
      }, 900); //reloads the div from the page back into the div, then removes the parent, which is the old div

      $(id).load(window.location.href + " " + id, function () {
        $(id).children(':first').attr("data-product_id", currentID);
        $(id).children(':first').attr("href", "/?add-to-cart=" + currentID);
        $(id).children(':first').unwrap();
        console.log("current id::  " + currentID);
      });
      updateCart();
    }
  });
  return false;
}); //not selling the remote right now

/*
function generateLinksRemote(obj){

	var price = "";
	var quantity = "";

        if($('.remote-size').val() == 'one' ){
            price = 99.99;
            quantity = 1;
        }
        else if($('.remote-size').val() == 'two' ){
            price = 199.98;
            quantity = 2;
        }
        else if($('.remote-size').val() == 'three' ){
            price = 299.97;
            quantity = 3;
        }
        else if($('.remote-size').val() == 'four' ){
            price = 399.96;
            quantity = 4;
        }


     //update for mattress add to cart
    $("#main_add_to_cart_remote").attr( "data-quantity", quantity ) ;

    var discounted__price = document.getElementById('dpriceremote');
    discounted__price.innerHTML = "$"+price;

}*/
//for the shirts

$("form#shirts-section, form#shirts-section .custom-radios").on("click ready", function () {
  var shirtType = '';
  var shirtSize = '';
  var nprice = ''; // shirt color - white

  if ($('#whiteshirt').is(':checked')) {
    //change image to white shirt
    $('.wht-shirt').attr("style", "display:block;");
    $('.blk-shirt').attr("style", "display:none;");
    $("#shirt-size option[value='xsmall']").hide();
    var ncolor = "White";
    var newtag = "";
    var ndescription = "Comfortable-fitting unisex shirt, available in small, medium, large, and extra-large.";
    shirtType = 1;
  } // shirt color - black


  if ($('#blackshirt').is(':checked')) {
    //change image to black shirt
    $('.blk-shirt').attr("style", "display:block;");
    $('.wht-shirt').attr("style", "display:none;");
    $("#shirt-size option[value='xsmall']").show();
    $("select option[value*='xsmall']").prop('disabled', false);
    var ncolor = "Black";
    var newtag = "NEW";
    var ndescription = "<strong style='font-size: inherit;'>Premium soft cotton</strong> and comfortable-fitting unisex shirt, available in extra-small, small, medium, large, and extra-large.";
    shirtType = 2;
  }

  if ($('#whiteshirt').is(':checked') && $('.shirt-size').val() == 'xsmall') {
    $('#shirt-size option[value="small"]').prop('selected', true);
  }

  if ($('.shirt-size').val() == 'xsmall') {
    shirtSize = 1;
  } else if ($('.shirt-size').val() == 'small') {
    shirtSize = 2;
  } else if ($('.shirt-size').val() == 'medium') {
    shirtSize = 3;
  } else if ($('.shirt-size').val() == 'large') {
    shirtSize = 4;
  } else if ($('.shirt-size').val() == 'xlarge') {
    shirtSize = 5;
  }

  console.log(shirtSize);
  nprice = m.getAccessoryPrice_shirt(shirtType, shirtSize);
  nurl = m.getAccessoryID_shirt(shirtType, shirtSize);
  var dprice = document.getElementById('dpriceshirt');
  dprice.innerHTML = "$" + nprice;
  var dcolor = document.getElementById('dcolorshirt');
  dcolor.innerHTML = ncolor;
  var dnewtag = document.getElementById('dnewtag');
  dnewtag.innerHTML = newtag;
  var ddescription = document.getElementById('shirt-description');
  ddescription.innerHTML = ndescription;
  currentID = nurl; //update for mattress add to cart

  $("#main_add_to_cart_shirt").attr("data-product_id", nurl);
  $("#main_add_to_cart_shirt").attr("href", "/?add-to-cart=" + nurl);
});
$("form#protector-section").on("click", function () {
  var nprice = "";
  var nurl = "";
  var size = $('.p-size').val() == 'twin' ? 1 : $('.p-size').val() == 'twinxl' ? 2 : $('.p-size').val() == 'full' ? 3 : $('.p-size').val() == 'queen' ? 4 : $('.p-size').val() == 'king' ? 5 : $('.p-size').val() == 'calking' ? 6 : 4;
  nprice = m.getAccessoryPrice(4, size);
  nurl = m.getAccessoryID(4, size);
  totalPrice = nprice;
  var dprice = document.getElementById('dpriceprotector');
  dprice.innerHTML = "$" + nprice;
  currentID = nurl; //update for mattress add to cart

  $("#main_add_to_cart_protector").attr("data-product_id", nurl);
  $("#main_add_to_cart_protector").attr("href", "/?add-to-cart=" + nurl);
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    'name': 'GhostBed Mattress Protector Cover',
    'id': nurl,
    'price': nprice,
    'brand': 'GhostBed'
  });
});

/***/ }),

/***/ 3:
/*!******************************************************!*\
  !*** multi ./src/js/custom-cart-accessories-v344.js ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\custom-cart-accessories-v344.js */"./src/js/custom-cart-accessories-v344.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2N1c3RvbS1jYXJ0LWFjY2Vzc29yaWVzLXYzNDQuanMiXSwibmFtZXMiOlsiJCIsImNsaWNrIiwic2libGluZ3MiLCJwcm9wIiwibSIsIkJlZCIsImN1cnJlbnRJRCIsInRvdGFsUHJpY2UiLCJ1cGRhdGVDYXJ0IiwibG9hZCIsIndpbmRvdyIsImxvY2F0aW9uIiwiaHJlZiIsImNoaWxkcmVuIiwidW53cmFwIiwiZG9jdW1lbnQiLCJvbiIsImUiLCJwcmV2ZW50RGVmYXVsdCIsImlkIiwiYXR0ciIsInVybCIsImZpbmQiLCJzaG93IiwiYWpheCIsInR5cGUiLCJjb21wbGV0ZSIsInRleHQiLCJoaWRlIiwicGFyZW50IiwiZmFkZUluIiwiY3NzIiwiZGlyZWN0aW9uIiwiY29uc29sZSIsImxvZyIsInNoaXJ0VHlwZSIsInNoaXJ0U2l6ZSIsIm5wcmljZSIsImlzIiwibmNvbG9yIiwibmV3dGFnIiwibmRlc2NyaXB0aW9uIiwidmFsIiwiZ2V0QWNjZXNzb3J5UHJpY2Vfc2hpcnQiLCJudXJsIiwiZ2V0QWNjZXNzb3J5SURfc2hpcnQiLCJkcHJpY2UiLCJnZXRFbGVtZW50QnlJZCIsImlubmVySFRNTCIsImRjb2xvciIsImRuZXd0YWciLCJkZGVzY3JpcHRpb24iLCJzaXplIiwiZ2V0QWNjZXNzb3J5UHJpY2UiLCJnZXRBY2Nlc3NvcnlJRCIsImRhdGFMYXllciIsInB1c2giXSwibWFwcGluZ3MiOiI7QUFBQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7O0FBR0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGtEQUEwQyxnQ0FBZ0M7QUFDMUU7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxnRUFBd0Qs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QyxNQUFNLENBQUM2QyxTQUFQLElBQW9CLEVBQXZDO0FBQ0FBLFdBQVMsQ0FBQ0MsSUFBVixDQUFlO0FBQ2IsWUFBUSxtQ0FESztBQUViLFVBQU1aLElBRk87QUFHYixhQUFTUCxNQUhJO0FBSWIsYUFBUztBQUpJLEdBQWY7QUFNSCxDQTlCRCxFIiwiZmlsZSI6ImN1c3RvbS1jYXJ0LWFjY2Vzc29yaWVzLXYzNDQuanMiLCJzb3VyY2VzQ29udGVudCI6WyIgXHQvLyBUaGUgbW9kdWxlIGNhY2hlXG4gXHR2YXIgaW5zdGFsbGVkTW9kdWxlcyA9IHt9O1xuXG4gXHQvLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuIFx0ZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXG4gXHRcdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuIFx0XHRpZihpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSkge1xuIFx0XHRcdHJldHVybiBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXS5leHBvcnRzO1xuIFx0XHR9XG4gXHRcdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG4gXHRcdHZhciBtb2R1bGUgPSBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSA9IHtcbiBcdFx0XHRpOiBtb2R1bGVJZCxcbiBcdFx0XHRsOiBmYWxzZSxcbiBcdFx0XHRleHBvcnRzOiB7fVxuIFx0XHR9O1xuXG4gXHRcdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuIFx0XHRtb2R1bGVzW21vZHVsZUlkXS5jYWxsKG1vZHVsZS5leHBvcnRzLCBtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuIFx0XHQvLyBGbGFnIHRoZSBtb2R1bGUgYXMgbG9hZGVkXG4gXHRcdG1vZHVsZS5sID0gdHJ1ZTtcblxuIFx0XHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuIFx0XHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG4gXHR9XG5cblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGVzIG9iamVjdCAoX193ZWJwYWNrX21vZHVsZXNfXylcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubSA9IG1vZHVsZXM7XG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlIGNhY2hlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmMgPSBpbnN0YWxsZWRNb2R1bGVzO1xuXG4gXHQvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9uIGZvciBoYXJtb255IGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uZCA9IGZ1bmN0aW9uKGV4cG9ydHMsIG5hbWUsIGdldHRlcikge1xuIFx0XHRpZighX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIG5hbWUpKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIG5hbWUsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBnZXR0ZXIgfSk7XG4gXHRcdH1cbiBcdH07XG5cbiBcdC8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uciA9IGZ1bmN0aW9uKGV4cG9ydHMpIHtcbiBcdFx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG4gXHRcdH1cbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbiBcdH07XG5cbiBcdC8vIGNyZWF0ZSBhIGZha2UgbmFtZXNwYWNlIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDE6IHZhbHVlIGlzIGEgbW9kdWxlIGlkLCByZXF1aXJlIGl0XG4gXHQvLyBtb2RlICYgMjogbWVyZ2UgYWxsIHByb3BlcnRpZXMgb2YgdmFsdWUgaW50byB0aGUgbnNcbiBcdC8vIG1vZGUgJiA0OiByZXR1cm4gdmFsdWUgd2hlbiBhbHJlYWR5IG5zIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDh8MTogYmVoYXZlIGxpa2UgcmVxdWlyZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy50ID0gZnVuY3Rpb24odmFsdWUsIG1vZGUpIHtcbiBcdFx0aWYobW9kZSAmIDEpIHZhbHVlID0gX193ZWJwYWNrX3JlcXVpcmVfXyh2YWx1ZSk7XG4gXHRcdGlmKG1vZGUgJiA4KSByZXR1cm4gdmFsdWU7XG4gXHRcdGlmKChtb2RlICYgNCkgJiYgdHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyAmJiB2YWx1ZSAmJiB2YWx1ZS5fX2VzTW9kdWxlKSByZXR1cm4gdmFsdWU7XG4gXHRcdHZhciBucyA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18ucihucyk7XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShucywgJ2RlZmF1bHQnLCB7IGVudW1lcmFibGU6IHRydWUsIHZhbHVlOiB2YWx1ZSB9KTtcbiBcdFx0aWYobW9kZSAmIDIgJiYgdHlwZW9mIHZhbHVlICE9ICdzdHJpbmcnKSBmb3IodmFyIGtleSBpbiB2YWx1ZSkgX193ZWJwYWNrX3JlcXVpcmVfXy5kKG5zLCBrZXksIGZ1bmN0aW9uKGtleSkgeyByZXR1cm4gdmFsdWVba2V5XTsgfS5iaW5kKG51bGwsIGtleSkpO1xuIFx0XHRyZXR1cm4gbnM7XG4gXHR9O1xuXG4gXHQvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5uID0gZnVuY3Rpb24obW9kdWxlKSB7XG4gXHRcdHZhciBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuIFx0XHRcdGZ1bmN0aW9uIGdldERlZmF1bHQoKSB7IHJldHVybiBtb2R1bGVbJ2RlZmF1bHQnXTsgfSA6XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0TW9kdWxlRXhwb3J0cygpIHsgcmV0dXJuIG1vZHVsZTsgfTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kKGdldHRlciwgJ2EnLCBnZXR0ZXIpO1xuIFx0XHRyZXR1cm4gZ2V0dGVyO1xuIFx0fTtcblxuIFx0Ly8gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSBmdW5jdGlvbihvYmplY3QsIHByb3BlcnR5KSB7IHJldHVybiBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqZWN0LCBwcm9wZXJ0eSk7IH07XG5cbiBcdC8vIF9fd2VicGFja19wdWJsaWNfcGF0aF9fXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiO1xuXG5cbiBcdC8vIExvYWQgZW50cnkgbW9kdWxlIGFuZCByZXR1cm4gZXhwb3J0c1xuIFx0cmV0dXJuIF9fd2VicGFja19yZXF1aXJlX18oX193ZWJwYWNrX3JlcXVpcmVfXy5zID0gMyk7XG4iLCIkKCcuY3VzdG9tLWNhcnQtY3J2JykuY2xpY2soZnVuY3Rpb24oKSB7XHJcbiAgICAkKHRoaXMpLnNpYmxpbmdzKCdpbnB1dDpjaGVja2JveCcpLnByb3AoJ2NoZWNrZWQnLCBmYWxzZSk7XHJcbn0pO1xyXG5cclxudmFyIG0gPSBuZXcgQmVkKDEpIDtcclxuXHJcbnZhciBjdXJyZW50SUQgPSAnJztcclxudmFyIHRvdGFsUHJpY2UgPSAwIDtcclxuXHJcbmZ1bmN0aW9uIHVwZGF0ZUNhcnQgKCl7XHJcbiAgICAkKFwiLmNhcnRjb250ZW50c1wiKS5sb2FkKHdpbmRvdy5sb2NhdGlvbi5ocmVmICsgXCIgLmNhcnRjb250ZW50c1wiLCBmdW5jdGlvbigpIHtcclxuICAgICAgICQodGhpcykuY2hpbGRyZW4oJzpmaXJzdCcpLnVud3JhcCgpO1xyXG4gICAgfSk7XHJcbn1cclxuXHJcbi8vIEFERCBUTyBDQVJUIEJVVFRPTiBBSkFYIEVWRU5UXHJcbiQoZG9jdW1lbnQpLm9uKCdjbGljaycsICcuYWRkX3RvX2NhcnRfYnV0dG9uJywgZnVuY3Rpb24oZSl7XHJcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICB2YXIgaWQgPSBcIiNcIiArICQodGhpcykuYXR0cignaWQnKTtcclxuICAgIHZhciB1cmwgPSAkKGlkKS5hdHRyKFwiaHJlZlwiKTtcclxuICAgICQodGhpcykuZmluZCgnLmxvYWRlci1jdXN0b20nKS5zaG93KCk7XHJcblxyXG4gICAgLy9hamF4IGFkZCBvbiBjbGljayBhbmQgcmVsb2FkIHRoZSBidXR0b25cclxuICAgICQuYWpheCh7XHJcbiAgICAgICAgdHlwZTogJ0dFVCcsXHJcbiAgICAgICAgdXJsOiAgdXJsLFxyXG4gICAgICAgIGNvbXBsZXRlOiBmdW5jdGlvbih0ZXh0KSB7XHJcbiAgICAgICAgICAvL3Nob3cgc3VjY2VzcyBtZXNzYWdlXHJcbiAgICAgICAgICAkKGlkKS5maW5kKCcubG9hZGVyLWN1c3RvbScpLmhpZGUoKTtcclxuICAgICAgICAgICQoaWQpLnBhcmVudCgpLmZpbmQoJy52aWV3LWNhcnQnKS5mYWRlSW4oMTAwMCk7XHJcbiAgICAgICAgICAkKGlkKS5wYXJlbnQoKS5maW5kKCcuc3VjY2Vzcy1tZXNzYWdlJykuY3NzKCd2aXNpYmlsaXR5JywndmlzaWJsZScpLmhpZGUoKS5zaG93KFwic2xpZGVcIiwgeyBkaXJlY3Rpb246IFwibGVmdFwiIH0sIDkwMCk7XHJcblxyXG4gICAgICAgICAgLy9yZWxvYWRzIHRoZSBkaXYgZnJvbSB0aGUgcGFnZSBiYWNrIGludG8gdGhlIGRpdiwgdGhlbiByZW1vdmVzIHRoZSBwYXJlbnQsIHdoaWNoIGlzIHRoZSBvbGQgZGl2XHJcbiAgICAgICAgICAgJChpZCkubG9hZCh3aW5kb3cubG9jYXRpb24uaHJlZiArIFwiIFwiICsgaWQsIGZ1bmN0aW9uKCkge1xyXG4gICAgICAgICAgICAgICAgJChpZCkuY2hpbGRyZW4oJzpmaXJzdCcpLmF0dHIoIFwiZGF0YS1wcm9kdWN0X2lkXCIsIGN1cnJlbnRJRCApIDtcclxuICAgICAgICAgICAgICAgICQoaWQpLmNoaWxkcmVuKCc6Zmlyc3QnKS5hdHRyKCBcImhyZWZcIiwgXCIvP2FkZC10by1jYXJ0PVwiK2N1cnJlbnRJRCApIDtcclxuICAgICAgICAgICAgICAgICQoaWQpLmNoaWxkcmVuKCc6Zmlyc3QnKS51bndyYXAoKTtcclxuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiY3VycmVudCBpZDo6ICBcIiArIGN1cnJlbnRJRCkgO1xyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgdXBkYXRlQ2FydCgpO1xyXG4gICAgICAgIH1cclxuICAgIH0pO1xyXG4gICAgcmV0dXJuIGZhbHNlO1xyXG59KTtcclxuXHJcblxyXG4vL25vdCBzZWxsaW5nIHRoZSByZW1vdGUgcmlnaHQgbm93XHJcbi8qXHJcbmZ1bmN0aW9uIGdlbmVyYXRlTGlua3NSZW1vdGUob2JqKXtcclxuXHJcblx0dmFyIHByaWNlID0gXCJcIjtcclxuXHR2YXIgcXVhbnRpdHkgPSBcIlwiO1xyXG5cclxuICAgICAgICBpZigkKCcucmVtb3RlLXNpemUnKS52YWwoKSA9PSAnb25lJyApe1xyXG4gICAgICAgICAgICBwcmljZSA9IDk5Ljk5O1xyXG4gICAgICAgICAgICBxdWFudGl0eSA9IDE7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYoJCgnLnJlbW90ZS1zaXplJykudmFsKCkgPT0gJ3R3bycgKXtcclxuICAgICAgICAgICAgcHJpY2UgPSAxOTkuOTg7XHJcbiAgICAgICAgICAgIHF1YW50aXR5ID0gMjtcclxuICAgICAgICB9XHJcbiAgICAgICAgZWxzZSBpZigkKCcucmVtb3RlLXNpemUnKS52YWwoKSA9PSAndGhyZWUnICl7XHJcbiAgICAgICAgICAgIHByaWNlID0gMjk5Ljk3O1xyXG4gICAgICAgICAgICBxdWFudGl0eSA9IDM7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYoJCgnLnJlbW90ZS1zaXplJykudmFsKCkgPT0gJ2ZvdXInICl7XHJcbiAgICAgICAgICAgIHByaWNlID0gMzk5Ljk2O1xyXG4gICAgICAgICAgICBxdWFudGl0eSA9IDQ7XHJcbiAgICAgICAgfVxyXG5cclxuXHJcbiAgICAgLy91cGRhdGUgZm9yIG1hdHRyZXNzIGFkZCB0byBjYXJ0XHJcbiAgICAkKFwiI21haW5fYWRkX3RvX2NhcnRfcmVtb3RlXCIpLmF0dHIoIFwiZGF0YS1xdWFudGl0eVwiLCBxdWFudGl0eSApIDtcclxuXHJcbiAgICB2YXIgZGlzY291bnRlZF9fcHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHByaWNlcmVtb3RlJyk7XHJcbiAgICBkaXNjb3VudGVkX19wcmljZS5pbm5lckhUTUwgPSBcIiRcIitwcmljZTtcclxuXHJcbn0qL1xyXG5cclxuLy9mb3IgdGhlIHNoaXJ0c1xyXG4kKFwiZm9ybSNzaGlydHMtc2VjdGlvbiwgZm9ybSNzaGlydHMtc2VjdGlvbiAuY3VzdG9tLXJhZGlvc1wiKS5vbihcImNsaWNrIHJlYWR5XCIsIGZ1bmN0aW9uKCl7XHJcbiAgICB2YXIgc2hpcnRUeXBlID0gJycgO1xyXG4gICAgdmFyIHNoaXJ0U2l6ZSA9ICcnO1xyXG4gICAgdmFyIG5wcmljZSA9ICcnO1xyXG5cclxuICBcdC8vIHNoaXJ0IGNvbG9yIC0gd2hpdGVcclxuICAgIGlmICgkKCcjd2hpdGVzaGlydCcpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICBcdC8vY2hhbmdlIGltYWdlIHRvIHdoaXRlIHNoaXJ0XHJcbiAgICAgICBcdCQoJy53aHQtc2hpcnQnKS5hdHRyKFwic3R5bGVcIiwgXCJkaXNwbGF5OmJsb2NrO1wiKTtcclxuICAgICAgIFx0JCgnLmJsay1zaGlydCcpLmF0dHIoXCJzdHlsZVwiLCBcImRpc3BsYXk6bm9uZTtcIik7XHJcbiAgXHRcdCAgJChcIiNzaGlydC1zaXplIG9wdGlvblt2YWx1ZT0neHNtYWxsJ11cIikuaGlkZSgpO1xyXG4gICAgXHRcdHZhciBuY29sb3IgPSBcIldoaXRlXCI7XHJcbiAgICBcdFx0dmFyIG5ld3RhZyA9IFwiXCI7XHJcbiAgICBcdFx0dmFyIG5kZXNjcmlwdGlvbiA9IFwiQ29tZm9ydGFibGUtZml0dGluZyB1bmlzZXggc2hpcnQsIGF2YWlsYWJsZSBpbiBzbWFsbCwgbWVkaXVtLCBsYXJnZSwgYW5kIGV4dHJhLWxhcmdlLlwiO1xyXG4gICAgICAgIHNoaXJ0VHlwZSA9IDEgO1xyXG4gIFx0fVxyXG4gIFx0Ly8gc2hpcnQgY29sb3IgLSBibGFja1xyXG4gICAgaWYgKCQoJyNibGFja3NoaXJ0JykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgICAgIFx0Ly9jaGFuZ2UgaW1hZ2UgdG8gYmxhY2sgc2hpcnRcclxuICAgICAgIFx0JCgnLmJsay1zaGlydCcpLmF0dHIoXCJzdHlsZVwiLCBcImRpc3BsYXk6YmxvY2s7XCIpO1xyXG4gICAgICAgXHQkKCcud2h0LXNoaXJ0JykuYXR0cihcInN0eWxlXCIsIFwiZGlzcGxheTpub25lO1wiKTtcclxuICAgIFx0XHQkKFwiI3NoaXJ0LXNpemUgb3B0aW9uW3ZhbHVlPSd4c21hbGwnXVwiKS5zaG93KCk7XHJcbiAgICBcdFx0JChcInNlbGVjdCBvcHRpb25bdmFsdWUqPSd4c21hbGwnXVwiKS5wcm9wKCdkaXNhYmxlZCcsZmFsc2UpO1xyXG4gICAgXHRcdHZhciBuY29sb3IgPSBcIkJsYWNrXCI7XHJcbiAgICBcdFx0dmFyIG5ld3RhZyA9IFwiTkVXXCI7XHJcbiAgICBcdFx0dmFyIG5kZXNjcmlwdGlvbiA9IFwiPHN0cm9uZyBzdHlsZT0nZm9udC1zaXplOiBpbmhlcml0Oyc+UHJlbWl1bSBzb2Z0IGNvdHRvbjwvc3Ryb25nPiBhbmQgY29tZm9ydGFibGUtZml0dGluZyB1bmlzZXggc2hpcnQsIGF2YWlsYWJsZSBpbiBleHRyYS1zbWFsbCwgc21hbGwsIG1lZGl1bSwgbGFyZ2UsIGFuZCBleHRyYS1sYXJnZS5cIjtcclxuICAgICAgICBzaGlydFR5cGUgPSAyIDtcclxuICBcdH1cclxuXHJcbiAgXHRpZiAoKCQoJyN3aGl0ZXNoaXJ0JykuaXMoJzpjaGVja2VkJykpICYmICgkKCcuc2hpcnQtc2l6ZScpLnZhbCgpID09ICd4c21hbGwnKSl7JCgnI3NoaXJ0LXNpemUgb3B0aW9uW3ZhbHVlPVwic21hbGxcIl0nKS5wcm9wKCdzZWxlY3RlZCcsIHRydWUpO31cclxuXHJcbiAgICBpZigkKCcuc2hpcnQtc2l6ZScpLnZhbCgpID09ICd4c21hbGwnICl7c2hpcnRTaXplID0gMSA7fVxyXG4gICAgZWxzZSBpZigkKCcuc2hpcnQtc2l6ZScpLnZhbCgpID09ICdzbWFsbCcgKXtzaGlydFNpemUgPSAyIDt9XHJcbiAgICBlbHNlIGlmKCQoJy5zaGlydC1zaXplJykudmFsKCkgPT0gJ21lZGl1bScgKXtzaGlydFNpemUgPSAzIDt9XHJcbiAgICBlbHNlIGlmKCQoJy5zaGlydC1zaXplJykudmFsKCkgPT0gJ2xhcmdlJyApe3NoaXJ0U2l6ZSA9IDQgO31cclxuICAgIGVsc2UgaWYoJCgnLnNoaXJ0LXNpemUnKS52YWwoKSA9PSAneGxhcmdlJyApe3NoaXJ0U2l6ZSA9IDUgO31cclxuXHJcbiAgICBjb25zb2xlLmxvZyhzaGlydFNpemUpO1xyXG5cclxuICAgIG5wcmljZSA9IG0uZ2V0QWNjZXNzb3J5UHJpY2Vfc2hpcnQoc2hpcnRUeXBlLCBzaGlydFNpemUpO1xyXG4gICAgbnVybCA9IG0uZ2V0QWNjZXNzb3J5SURfc2hpcnQoc2hpcnRUeXBlLCBzaGlydFNpemUpO1xyXG5cclxuXHJcbiAgICB2YXIgZHByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RwcmljZXNoaXJ0Jyk7XHJcbiAgICBkcHJpY2UuaW5uZXJIVE1MID0gXCIkXCIrbnByaWNlO1xyXG4gICAgdmFyIGRjb2xvciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkY29sb3JzaGlydCcpO1xyXG4gICAgZGNvbG9yLmlubmVySFRNTCA9IG5jb2xvcjtcclxuICAgIHZhciBkbmV3dGFnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RuZXd0YWcnKTtcclxuICAgIGRuZXd0YWcuaW5uZXJIVE1MID0gbmV3dGFnO1xyXG4gICAgdmFyIGRkZXNjcmlwdGlvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaGlydC1kZXNjcmlwdGlvbicpO1xyXG4gICAgZGRlc2NyaXB0aW9uLmlubmVySFRNTCA9IG5kZXNjcmlwdGlvbjtcclxuXHJcbiAgICBjdXJyZW50SUQgPSBudXJsIDtcclxuICAgIC8vdXBkYXRlIGZvciBtYXR0cmVzcyBhZGQgdG8gY2FydFxyXG4gICAgJChcIiNtYWluX2FkZF90b19jYXJ0X3NoaXJ0XCIpLmF0dHIoIFwiZGF0YS1wcm9kdWN0X2lkXCIsIG51cmwgKSA7XHJcbiAgICAkKFwiI21haW5fYWRkX3RvX2NhcnRfc2hpcnRcIikuYXR0cihcImhyZWZcIiwgXCIvP2FkZC10by1jYXJ0PVwiK251cmwpO1xyXG59KTtcclxuXHJcbiQoXCJmb3JtI3Byb3RlY3Rvci1zZWN0aW9uXCIpLm9uKFwiY2xpY2tcIiwgZnVuY3Rpb24oKXtcclxuICAgIHZhciBucHJpY2UgPSBcIlwiO1xyXG4gICAgdmFyIG51cmwgPSBcIlwiO1xyXG4gICAgdmFyIHNpemUgPSAkKCcucC1zaXplJykudmFsKCkgPT0gJ3R3aW4nID8gMVxyXG4gICAgOiAkKCcucC1zaXplJykudmFsKCkgPT0gJ3R3aW54bCcgPyAyXHJcbiAgICA6ICQoJy5wLXNpemUnKS52YWwoKSA9PSAnZnVsbCcgPyAzXHJcbiAgICA6ICQoJy5wLXNpemUnKS52YWwoKSA9PSAncXVlZW4nID8gNFxyXG4gICAgOiAkKCcucC1zaXplJykudmFsKCkgPT0gJ2tpbmcnID8gNVxyXG4gICAgOiAkKCcucC1zaXplJykudmFsKCkgPT0gJ2NhbGtpbmcnID8gNiA6IDQgO1xyXG5cclxuICAgIG5wcmljZSA9IG0uZ2V0QWNjZXNzb3J5UHJpY2UoNCwgc2l6ZSlcclxuICAgIG51cmwgPSBtLmdldEFjY2Vzc29yeUlEKDQsIHNpemUpO1xyXG5cclxuICAgIHRvdGFsUHJpY2UgPSBucHJpY2U7XHJcblxyXG4gICAgdmFyIGRwcmljZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcHJpY2Vwcm90ZWN0b3InKTtcclxuICAgIGRwcmljZS5pbm5lckhUTUwgPSBcIiRcIitucHJpY2U7XHJcblxyXG4gICAgY3VycmVudElEID0gbnVybCA7XHJcbiAgICAgLy91cGRhdGUgZm9yIG1hdHRyZXNzIGFkZCB0byBjYXJ0XHJcbiAgICAkKFwiI21haW5fYWRkX3RvX2NhcnRfcHJvdGVjdG9yXCIpLmF0dHIoIFwiZGF0YS1wcm9kdWN0X2lkXCIsIG51cmwgKSA7XHJcbiAgICAkKFwiI21haW5fYWRkX3RvX2NhcnRfcHJvdGVjdG9yXCIpLmF0dHIoXCJocmVmXCIsIFwiLz9hZGQtdG8tY2FydD1cIitudXJsKTtcclxuXHJcbiAgICB3aW5kb3cuZGF0YUxheWVyID0gd2luZG93LmRhdGFMYXllciB8fCBbXVxyXG4gICAgZGF0YUxheWVyLnB1c2goe1xyXG4gICAgICAnbmFtZSc6ICdHaG9zdEJlZCBNYXR0cmVzcyBQcm90ZWN0b3IgQ292ZXInLFxyXG4gICAgICAnaWQnOiBudXJsLFxyXG4gICAgICAncHJpY2UnOiBucHJpY2UsXHJcbiAgICAgICdicmFuZCc6ICdHaG9zdEJlZCdcclxuICAgIH0pO1xyXG59KSA7XHJcbiJdLCJzb3VyY2VSb290IjoiIn0=