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

function generateLinks(obj) {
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
}

function generateLinksProtector(obj) {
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
}

/***/ }),

/***/ 3:
/*!******************************************************!*\
  !*** multi ./src/js/custom-cart-accessories-v344.js ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\ghostbedpro2\src\js\custom-cart-accessories-v344.js */"./src/js/custom-cart-accessories-v344.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2N1c3RvbS1jYXJ0LWFjY2Vzc29yaWVzLXYzNDQuanMiXSwibmFtZXMiOlsiJCIsImNsaWNrIiwic2libGluZ3MiLCJwcm9wIiwibSIsIkJlZCIsImN1cnJlbnRJRCIsInRvdGFsUHJpY2UiLCJ1cGRhdGVDYXJ0IiwibG9hZCIsIndpbmRvdyIsImxvY2F0aW9uIiwiaHJlZiIsImNoaWxkcmVuIiwidW53cmFwIiwiZG9jdW1lbnQiLCJvbiIsImUiLCJwcmV2ZW50RGVmYXVsdCIsImlkIiwiYXR0ciIsInVybCIsImZpbmQiLCJzaG93IiwiYWpheCIsInR5cGUiLCJjb21wbGV0ZSIsInRleHQiLCJoaWRlIiwicGFyZW50IiwiZmFkZUluIiwiY3NzIiwiZGlyZWN0aW9uIiwiY29uc29sZSIsImxvZyIsImdlbmVyYXRlTGlua3MiLCJvYmoiLCJzaGlydFR5cGUiLCJzaGlydFNpemUiLCJucHJpY2UiLCJpcyIsIm5jb2xvciIsIm5ld3RhZyIsIm5kZXNjcmlwdGlvbiIsInZhbCIsImdldEFjY2Vzc29yeVByaWNlX3NoaXJ0IiwibnVybCIsImdldEFjY2Vzc29yeUlEX3NoaXJ0IiwiZHByaWNlIiwiZ2V0RWxlbWVudEJ5SWQiLCJpbm5lckhUTUwiLCJkY29sb3IiLCJkbmV3dGFnIiwiZGRlc2NyaXB0aW9uIiwiZ2VuZXJhdGVMaW5rc1Byb3RlY3RvciIsInNpemUiLCJnZXRBY2Nlc3NvcnlQcmljZSIsImdldEFjY2Vzc29yeUlEIiwiZGF0YUxheWVyIiwicHVzaCJdLCJtYXBwaW5ncyI6IjtBQUFBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOzs7QUFHQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0Esa0RBQTBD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QVAsSUFBb0IsRUFBdkM7QUFDQUEsV0FBUyxDQUFDQyxJQUFWLENBQWU7QUFDYixZQUFRLG1DQURLO0FBRWIsVUFBTWIsSUFGTztBQUdiLGFBQVNQLE1BSEk7QUFJYixhQUFTO0FBSkksR0FBZjtBQU1ILEMiLCJmaWxlIjoiY3VzdG9tLWNhcnQtYWNjZXNzb3JpZXMtdjM0NC5qcyIsInNvdXJjZXNDb250ZW50IjpbIiBcdC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSAzKTtcbiIsIiQoJy5jdXN0b20tY2FydC1jcnYnKS5jbGljayhmdW5jdGlvbigpIHtcclxuICAgICQodGhpcykuc2libGluZ3MoJ2lucHV0OmNoZWNrYm94JykucHJvcCgnY2hlY2tlZCcsIGZhbHNlKTtcclxufSk7XHJcblxyXG52YXIgbSA9IG5ldyBCZWQoMSkgO1xyXG5cclxudmFyIGN1cnJlbnRJRCA9ICcnO1xyXG52YXIgdG90YWxQcmljZSA9IDAgO1xyXG5cclxuXHJcbmZ1bmN0aW9uIHVwZGF0ZUNhcnQgKCl7XHJcbiAgICAkKFwiLmNhcnRjb250ZW50c1wiKS5sb2FkKHdpbmRvdy5sb2NhdGlvbi5ocmVmICsgXCIgLmNhcnRjb250ZW50c1wiLCBmdW5jdGlvbigpIHtcclxuICAgICAgICQodGhpcykuY2hpbGRyZW4oJzpmaXJzdCcpLnVud3JhcCgpO1xyXG4gICAgfSk7XHJcbn1cclxuXHJcbi8vIEFERCBUTyBDQVJUIEJVVFRPTiBBSkFYIEVWRU5UXHJcbiQoZG9jdW1lbnQpLm9uKCdjbGljaycsICcuYWRkX3RvX2NhcnRfYnV0dG9uJywgZnVuY3Rpb24oZSl7XHJcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICB2YXIgaWQgPSBcIiNcIiArICQodGhpcykuYXR0cignaWQnKTtcclxuICAgIHZhciB1cmwgPSAkKGlkKS5hdHRyKFwiaHJlZlwiKTtcclxuICAgICQodGhpcykuZmluZCgnLmxvYWRlci1jdXN0b20nKS5zaG93KCk7XHJcblxyXG4gICAgLy9hamF4IGFkZCBvbiBjbGljayBhbmQgcmVsb2FkIHRoZSBidXR0b25cclxuICAgICQuYWpheCh7XHJcbiAgICAgICAgdHlwZTogJ0dFVCcsXHJcbiAgICAgICAgdXJsOiAgdXJsLFxyXG4gICAgICAgIGNvbXBsZXRlOiBmdW5jdGlvbih0ZXh0KSB7XHJcbiAgICAgICAgICAvL3Nob3cgc3VjY2VzcyBtZXNzYWdlXHJcbiAgICAgICAgICAkKGlkKS5maW5kKCcubG9hZGVyLWN1c3RvbScpLmhpZGUoKTtcclxuICAgICAgICAgICQoaWQpLnBhcmVudCgpLmZpbmQoJy52aWV3LWNhcnQnKS5mYWRlSW4oMTAwMCk7XHJcbiAgICAgICAgICAkKGlkKS5wYXJlbnQoKS5maW5kKCcuc3VjY2Vzcy1tZXNzYWdlJykuY3NzKCd2aXNpYmlsaXR5JywndmlzaWJsZScpLmhpZGUoKS5zaG93KFwic2xpZGVcIiwgeyBkaXJlY3Rpb246IFwibGVmdFwiIH0sIDkwMCk7XHJcblxyXG4gICAgICAgICAgLy9yZWxvYWRzIHRoZSBkaXYgZnJvbSB0aGUgcGFnZSBiYWNrIGludG8gdGhlIGRpdiwgdGhlbiByZW1vdmVzIHRoZSBwYXJlbnQsIHdoaWNoIGlzIHRoZSBvbGQgZGl2XHJcbiAgICAgICAgICAgJChpZCkubG9hZCh3aW5kb3cubG9jYXRpb24uaHJlZiArIFwiIFwiICsgaWQsIGZ1bmN0aW9uKCkge1xyXG4gICAgICAgICAgICAgICAgJChpZCkuY2hpbGRyZW4oJzpmaXJzdCcpLmF0dHIoIFwiZGF0YS1wcm9kdWN0X2lkXCIsIGN1cnJlbnRJRCApIDtcclxuICAgICAgICAgICAgICAgICQoaWQpLmNoaWxkcmVuKCc6Zmlyc3QnKS5hdHRyKCBcImhyZWZcIiwgXCIvP2FkZC10by1jYXJ0PVwiK2N1cnJlbnRJRCApIDtcclxuICAgICAgICAgICAgICAgICQoaWQpLmNoaWxkcmVuKCc6Zmlyc3QnKS51bndyYXAoKTtcclxuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiY3VycmVudCBpZDo6ICBcIiArIGN1cnJlbnRJRCkgO1xyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgdXBkYXRlQ2FydCgpO1xyXG4gICAgICAgIH1cclxuICAgIH0pO1xyXG4gICAgcmV0dXJuIGZhbHNlO1xyXG59KTtcclxuXHJcblxyXG4vL25vdCBzZWxsaW5nIHRoZSByZW1vdGUgcmlnaHQgbm93XHJcbi8qXHJcbmZ1bmN0aW9uIGdlbmVyYXRlTGlua3NSZW1vdGUob2JqKXtcclxuXHJcblx0dmFyIHByaWNlID0gXCJcIjtcclxuXHR2YXIgcXVhbnRpdHkgPSBcIlwiO1xyXG5cclxuICAgICAgICBpZigkKCcucmVtb3RlLXNpemUnKS52YWwoKSA9PSAnb25lJyApe1xyXG4gICAgICAgICAgICBwcmljZSA9IDk5Ljk5O1xyXG4gICAgICAgICAgICBxdWFudGl0eSA9IDE7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYoJCgnLnJlbW90ZS1zaXplJykudmFsKCkgPT0gJ3R3bycgKXtcclxuICAgICAgICAgICAgcHJpY2UgPSAxOTkuOTg7XHJcbiAgICAgICAgICAgIHF1YW50aXR5ID0gMjtcclxuICAgICAgICB9XHJcbiAgICAgICAgZWxzZSBpZigkKCcucmVtb3RlLXNpemUnKS52YWwoKSA9PSAndGhyZWUnICl7XHJcbiAgICAgICAgICAgIHByaWNlID0gMjk5Ljk3O1xyXG4gICAgICAgICAgICBxdWFudGl0eSA9IDM7ICAgICAgICBcclxuICAgICAgICB9XHJcbiAgICAgICAgZWxzZSBpZigkKCcucmVtb3RlLXNpemUnKS52YWwoKSA9PSAnZm91cicgKXtcclxuICAgICAgICAgICAgcHJpY2UgPSAzOTkuOTY7XHJcbiAgICAgICAgICAgIHF1YW50aXR5ID0gNDtcclxuICAgICAgICB9XHJcblxyXG5cclxuICAgICAvL3VwZGF0ZSBmb3IgbWF0dHJlc3MgYWRkIHRvIGNhcnRcclxuICAgICQoXCIjbWFpbl9hZGRfdG9fY2FydF9yZW1vdGVcIikuYXR0ciggXCJkYXRhLXF1YW50aXR5XCIsIHF1YW50aXR5ICkgO1xyXG5cclxuICAgIHZhciBkaXNjb3VudGVkX19wcmljZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcHJpY2VyZW1vdGUnKTtcclxuICAgIGRpc2NvdW50ZWRfX3ByaWNlLmlubmVySFRNTCA9IFwiJFwiK3ByaWNlO1xyXG5cclxufSovXHJcblxyXG4vL2ZvciB0aGUgc2hpcnRzXHJcbmZ1bmN0aW9uIGdlbmVyYXRlTGlua3Mob2JqKXtcclxuXHRcclxuICAgIHZhciBzaGlydFR5cGUgPSAnJyA7XHJcbiAgICB2YXIgc2hpcnRTaXplID0gJyc7XHJcbiAgICB2YXIgbnByaWNlID0gJyc7XHJcblxyXG4gIFx0Ly8gc2hpcnQgY29sb3IgLSB3aGl0ZVxyXG4gICAgaWYgKCQoJyN3aGl0ZXNoaXJ0JykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgICAgIFx0Ly9jaGFuZ2UgaW1hZ2UgdG8gd2hpdGUgc2hpcnRcclxuICAgICAgIFx0JCgnLndodC1zaGlydCcpLmF0dHIoXCJzdHlsZVwiLCBcImRpc3BsYXk6YmxvY2s7XCIpO1xyXG4gICAgICAgXHQkKCcuYmxrLXNoaXJ0JykuYXR0cihcInN0eWxlXCIsIFwiZGlzcGxheTpub25lO1wiKTtcclxuICBcdFx0ICAkKFwiI3NoaXJ0LXNpemUgb3B0aW9uW3ZhbHVlPSd4c21hbGwnXVwiKS5oaWRlKCk7XHJcbiAgICBcdFx0dmFyIG5jb2xvciA9IFwiV2hpdGVcIjtcclxuICAgIFx0XHR2YXIgbmV3dGFnID0gXCJcIjtcclxuICAgIFx0XHR2YXIgbmRlc2NyaXB0aW9uID0gXCJDb21mb3J0YWJsZS1maXR0aW5nIHVuaXNleCBzaGlydCwgYXZhaWxhYmxlIGluIHNtYWxsLCBtZWRpdW0sIGxhcmdlLCBhbmQgZXh0cmEtbGFyZ2UuXCI7XHJcbiAgICAgICAgc2hpcnRUeXBlID0gMSA7XHJcbiAgXHR9XHJcbiAgXHQvLyBzaGlydCBjb2xvciAtIGJsYWNrXHJcbiAgICBpZiAoJCgnI2JsYWNrc2hpcnQnKS5pcygnOmNoZWNrZWQnKSkge1xyXG4gICAgICAgXHQvL2NoYW5nZSBpbWFnZSB0byBibGFjayBzaGlydFxyXG4gICAgICAgXHQkKCcuYmxrLXNoaXJ0JykuYXR0cihcInN0eWxlXCIsIFwiZGlzcGxheTpibG9jaztcIik7XHJcbiAgICAgICBcdCQoJy53aHQtc2hpcnQnKS5hdHRyKFwic3R5bGVcIiwgXCJkaXNwbGF5Om5vbmU7XCIpO1xyXG4gICAgXHRcdCQoXCIjc2hpcnQtc2l6ZSBvcHRpb25bdmFsdWU9J3hzbWFsbCddXCIpLnNob3coKTtcclxuICAgIFx0XHQkKFwic2VsZWN0IG9wdGlvblt2YWx1ZSo9J3hzbWFsbCddXCIpLnByb3AoJ2Rpc2FibGVkJyxmYWxzZSk7XHJcbiAgICBcdFx0dmFyIG5jb2xvciA9IFwiQmxhY2tcIjtcclxuICAgIFx0XHR2YXIgbmV3dGFnID0gXCJORVdcIjtcclxuICAgIFx0XHR2YXIgbmRlc2NyaXB0aW9uID0gXCI8c3Ryb25nIHN0eWxlPSdmb250LXNpemU6IGluaGVyaXQ7Jz5QcmVtaXVtIHNvZnQgY290dG9uPC9zdHJvbmc+IGFuZCBjb21mb3J0YWJsZS1maXR0aW5nIHVuaXNleCBzaGlydCwgYXZhaWxhYmxlIGluIGV4dHJhLXNtYWxsLCBzbWFsbCwgbWVkaXVtLCBsYXJnZSwgYW5kIGV4dHJhLWxhcmdlLlwiO1xyXG4gICAgICAgIHNoaXJ0VHlwZSA9IDIgO1xyXG4gIFx0fVxyXG5cclxuICBcdGlmICgoJCgnI3doaXRlc2hpcnQnKS5pcygnOmNoZWNrZWQnKSkgJiYgKCQoJy5zaGlydC1zaXplJykudmFsKCkgPT0gJ3hzbWFsbCcpKXskKCcjc2hpcnQtc2l6ZSBvcHRpb25bdmFsdWU9XCJzbWFsbFwiXScpLnByb3AoJ3NlbGVjdGVkJywgdHJ1ZSk7fVxyXG5cclxuICAgIGlmKCQoJy5zaGlydC1zaXplJykudmFsKCkgPT0gJ3hzbWFsbCcgKXtzaGlydFNpemUgPSAxIDt9XHJcbiAgICBlbHNlIGlmKCQoJy5zaGlydC1zaXplJykudmFsKCkgPT0gJ3NtYWxsJyApe3NoaXJ0U2l6ZSA9IDIgO31cclxuICAgIGVsc2UgaWYoJCgnLnNoaXJ0LXNpemUnKS52YWwoKSA9PSAnbWVkaXVtJyApe3NoaXJ0U2l6ZSA9IDMgO31cclxuICAgIGVsc2UgaWYoJCgnLnNoaXJ0LXNpemUnKS52YWwoKSA9PSAnbGFyZ2UnICl7c2hpcnRTaXplID0gNCA7fVxyXG4gICAgZWxzZSBpZigkKCcuc2hpcnQtc2l6ZScpLnZhbCgpID09ICd4bGFyZ2UnICl7c2hpcnRTaXplID0gNSA7fVxyXG5cclxuICAgIGNvbnNvbGUubG9nKHNoaXJ0U2l6ZSk7XHJcblxyXG4gICAgbnByaWNlID0gbS5nZXRBY2Nlc3NvcnlQcmljZV9zaGlydChzaGlydFR5cGUsIHNoaXJ0U2l6ZSk7XHJcbiAgICBudXJsID0gbS5nZXRBY2Nlc3NvcnlJRF9zaGlydChzaGlydFR5cGUsIHNoaXJ0U2l6ZSk7XHJcblxyXG4gICBcclxuICAgIHZhciBkcHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHByaWNlc2hpcnQnKTtcclxuICAgIGRwcmljZS5pbm5lckhUTUwgPSBcIiRcIitucHJpY2U7XHJcbiAgICB2YXIgZGNvbG9yID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rjb2xvcnNoaXJ0Jyk7XHJcbiAgICBkY29sb3IuaW5uZXJIVE1MID0gbmNvbG9yO1xyXG4gICAgdmFyIGRuZXd0YWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG5ld3RhZycpO1xyXG4gICAgZG5ld3RhZy5pbm5lckhUTUwgPSBuZXd0YWc7XHJcbiAgICB2YXIgZGRlc2NyaXB0aW9uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NoaXJ0LWRlc2NyaXB0aW9uJyk7XHJcbiAgICBkZGVzY3JpcHRpb24uaW5uZXJIVE1MID0gbmRlc2NyaXB0aW9uO1xyXG5cclxuICAgIGN1cnJlbnRJRCA9IG51cmwgO1xyXG4gICAgLy91cGRhdGUgZm9yIG1hdHRyZXNzIGFkZCB0byBjYXJ0XHJcbiAgICAkKFwiI21haW5fYWRkX3RvX2NhcnRfc2hpcnRcIikuYXR0ciggXCJkYXRhLXByb2R1Y3RfaWRcIiwgbnVybCApIDtcclxuICAgICQoXCIjbWFpbl9hZGRfdG9fY2FydF9zaGlydFwiKS5hdHRyKFwiaHJlZlwiLCBcIi8/YWRkLXRvLWNhcnQ9XCIrbnVybCk7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIGdlbmVyYXRlTGlua3NQcm90ZWN0b3Iob2JqKXtcclxuICAgIHZhciBucHJpY2UgPSBcIlwiO1xyXG4gICAgdmFyIG51cmwgPSBcIlwiO1xyXG4gICAgdmFyIHNpemUgPSAkKCcucC1zaXplJykudmFsKCkgPT0gJ3R3aW4nID8gMVxyXG4gICAgOiAkKCcucC1zaXplJykudmFsKCkgPT0gJ3R3aW54bCcgPyAyXHJcbiAgICA6ICQoJy5wLXNpemUnKS52YWwoKSA9PSAnZnVsbCcgPyAzXHJcbiAgICA6ICQoJy5wLXNpemUnKS52YWwoKSA9PSAncXVlZW4nID8gNFxyXG4gICAgOiAkKCcucC1zaXplJykudmFsKCkgPT0gJ2tpbmcnID8gNVxyXG4gICAgOiAkKCcucC1zaXplJykudmFsKCkgPT0gJ2NhbGtpbmcnID8gNiA6IDQgO1xyXG5cclxuICAgIG5wcmljZSA9IG0uZ2V0QWNjZXNzb3J5UHJpY2UoNCwgc2l6ZSlcclxuICAgIG51cmwgPSBtLmdldEFjY2Vzc29yeUlEKDQsIHNpemUpO1xyXG5cclxuICAgIHRvdGFsUHJpY2UgPSBucHJpY2U7XHJcblxyXG4gICAgdmFyIGRwcmljZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcHJpY2Vwcm90ZWN0b3InKTtcclxuICAgIGRwcmljZS5pbm5lckhUTUwgPSBcIiRcIitucHJpY2U7XHJcblx0XHJcbiAgICBjdXJyZW50SUQgPSBudXJsIDtcclxuICAgICAvL3VwZGF0ZSBmb3IgbWF0dHJlc3MgYWRkIHRvIGNhcnRcclxuICAgICQoXCIjbWFpbl9hZGRfdG9fY2FydF9wcm90ZWN0b3JcIikuYXR0ciggXCJkYXRhLXByb2R1Y3RfaWRcIiwgbnVybCApIDtcclxuICAgICQoXCIjbWFpbl9hZGRfdG9fY2FydF9wcm90ZWN0b3JcIikuYXR0cihcImhyZWZcIiwgXCIvP2FkZC10by1jYXJ0PVwiK251cmwpO1xyXG5cclxuICAgIHdpbmRvdy5kYXRhTGF5ZXIgPSB3aW5kb3cuZGF0YUxheWVyIHx8IFtdXHJcbiAgICBkYXRhTGF5ZXIucHVzaCh7XHJcbiAgICAgICduYW1lJzogJ0dob3N0QmVkIE1hdHRyZXNzIFByb3RlY3RvciBDb3ZlcicsXHJcbiAgICAgICdpZCc6IG51cmwsXHJcbiAgICAgICdwcmljZSc6IG5wcmljZSxcclxuICAgICAgJ2JyYW5kJzogJ0dob3N0QmVkJ1xyXG4gICAgfSk7XHJcbn1cclxuIl0sInNvdXJjZVJvb3QiOiIifQ==