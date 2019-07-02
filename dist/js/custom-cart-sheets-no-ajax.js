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

/***/ "./src/js/custom-cart-sheets-no-ajax.js":
/*!**********************************************!*\
  !*** ./src/js/custom-cart-sheets-no-ajax.js ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

$('.custom-cart-crv').click(function () {
  $(this).siblings('input:checkbox').prop('checked', false);
});
var m = new Bed(1);
var totalPrice; // main button on click
// after this will

/*$(document).on('click', '#main_add_to_cart', function(e){
        e.preventDefault();

    //ajax add on click and reload the button
    $.ajax({
        complete: function(text) {
          //show success message
          $("#success-message").css('visibility','visible').hide().show("slide", { direction: "left" }, 1500);
          //reloads the div from the page back into the div, then removes the parent, which is the old div
          $("#white").prop("checked", true);
          $("#mattress-size").val("qnnmat");
          
           $("#main_add_to_cart").load(window.location.href + " #main_add_to_cart", function() {
                $(this).children(':first').unwrap();
            });       
        }
    });

        return false;

});
*/

function generateLinks(obj) {
  //default prices
  //desktop price
  var nprice = ""; //dont need these right now

  var nsize = ""; //
  //desktop url

  var nurl = ""; //mobile url

  var nurl_two = ""; //desktop coupon

  var coupon = ''; //mobile coupon

  var coupon2 = ''; //dont need these right now

  var optaddon = '';
  var bedPrice = 0; //change this later to reflect discount off full and smaller sizes

  var smalldisc = -50; //change this later to reflect discount off queen and larger sizes

  var largedisc = -100;
  var accessoryCategory = '';
  var size = ''; //mattress sizes, white sheets

  if ($('#white').is(':checked')) {
    accessoryCategory = 2; //first set the proper carousel images for these sheets

    $('#white-sheets').attr("style", "display:block;");
    $('#grey-sheets').attr("style", "display:none;");

    if ($('.mattress-size').val() == 'twnmat') {
      size = 1;
    } else if ($('.mattress-size').val() == 'xlmat') {
      size = 2;
    } else if ($('.mattress-size').val() == 'fllmat') {
      size = 3;
    } else if ($('.mattress-size').val() == 'qnnmat') {
      size = 4;
    } else if ($('.mattress-size').val() == 'kngmat') {
      size = 5;
    } else if ($('.mattress-size').val() == 'ckgmat') {
      size = 6;
    } else if ($('.mattress-size').val() == 'splitkmat') {
      size = 7;
    }
  } //mattress sizes, grey sheets


  if ($('#grey').is(':checked')) {
    accessoryCategory = 3; //first set the proper carousel images for these sheets

    $('#grey-sheets').attr("style", "display:block;");
    $('#white-sheets').attr("style", "display:none;");

    if ($('.mattress-size').val() == 'twnmat') {
      size = 1;
    } else if ($('.mattress-size').val() == 'xlmat') {
      size = 2;
    } else if ($('.mattress-size').val() == 'fllmat') {
      size = 3;
    } else if ($('.mattress-size').val() == 'qnnmat') {
      size = 4;
    } else if ($('.mattress-size').val() == 'kngmat') {
      size = 5;
    } else if ($('.mattress-size').val() == 'ckgmat') {
      size = 6;
    } else if ($('.mattress-size').val() == 'splitkmat') {
      size = 7;
    }
  } //end mattress size selection


  nurl = m.getAccessoryID(accessoryCategory, size);
  totalPrice = m.getAccessoryPrice(accessoryCategory, size);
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

  var linksContainer_two = document.getElementById("linksContainer2"); //linksContainer_two.innerHTML="<a href=\"/checkout/?fill_cart="+nurl_two+","+selval12+","+selval22+","+selval32+","+"&apply_coupon="+coupon2+"\" style=\"text-decoration:none;\"><span style=\"width: 60%;margin: 0 auto;\" class=\"custom-cart-shop\">Add to Cart</span></a>";

  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    'name': 'GhostBed Luxe Mattress',
    'id': nurl,
    'price': bedPrice,
    'brand': 'GhostBed'
  });
} //# sourceURL=pen.js


function affirmUpdate(obj) {
  $(".klarna-upstream").attr("data-amount", totalPrice + "00");
  $('.klarna-upstream').data('amount', totalPrice + '00');
  $(".affirm-as-low-as").attr("data-amount", totalPrice + "00");
  $('.affirm-as-low-as').data('amount', totalPrice + '00');
  affirm.ui.refresh();
  KlarnaUpstream.load('.klarna-upstream', $('.klarna-upstream').attr('data-amount'));
  console.log($('.klarna-upstream').attr('data-amount'));
  console.log($('.klarna-upstream').data('amount'));
}

/***/ }),

/***/ 5:
/*!****************************************************!*\
  !*** multi ./src/js/custom-cart-sheets-no-ajax.js ***!
  \****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\ghostbedpro2\src\js\custom-cart-sheets-no-ajax.js */"./src/js/custom-cart-sheets-no-ajax.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2N1c3RvbS1jYXJ0LXNoZWV0cy1uby1hamF4LmpzIl0sIm5hbWVzIjpbIiQiLCJjbGljayIsInNpYmxpbmdzIiwicHJvcCIsIm0iLCJCZWQiLCJ0b3RhbFByaWNlIiwiZ2VuZXJhdGVMaW5rcyIsIm9iaiIsIm5wcmljZSIsIm5zaXplIiwibnVybCIsIm51cmxfdHdvIiwiY291cG9uIiwiY291cG9uMiIsIm9wdGFkZG9uIiwiYmVkUHJpY2UiLCJzbWFsbGRpc2MiLCJsYXJnZWRpc2MiLCJhY2Nlc3NvcnlDYXRlZ29yeSIsInNpemUiLCJpcyIsImF0dHIiLCJ2YWwiLCJnZXRBY2Nlc3NvcnlJRCIsImdldEFjY2Vzc29yeVByaWNlIiwiZHByaWNlIiwiZG9jdW1lbnQiLCJnZXRFbGVtZW50QnlJZCIsImRlc2NyaXB0aW9uIiwiaW5uZXJIVE1MIiwibGlua3NDb250YWluZXIiLCJsaW5rc0NvbnRhaW5lcl90d28iLCJ3aW5kb3ciLCJkYXRhTGF5ZXIiLCJwdXNoIiwiYWZmaXJtVXBkYXRlIiwiZGF0YSIsImFmZmlybSIsInVpIiwicmVmcmVzaCIsIktsYXJuYVVwc3RyZWFtIiwibG9hZCIsImNvbnNvbGUiLCJsb2ciXSwibWFwcGluZ3MiOiI7QUFBQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7O0FBR0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGtEQUEwQyxnQ0FBZ0M7QUFDMUU7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxnRUFBd0Qsa0JBQWtCO0FBQzFFO0FBQ0EseURBQWlELGNBQWM7QUFDL0Q7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFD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LFFBQTNCLEVBQXFDL0IsVUFBVSxHQUFDLElBQWhEO0FBQ0ZOLEdBQUMsQ0FBQyxtQkFBRCxDQUFELENBQXVCc0IsSUFBdkIsQ0FBNEIsYUFBNUIsRUFBMENoQixVQUFVLEdBQUMsSUFBckQ7QUFDQU4sR0FBQyxDQUFDLG1CQUFELENBQUQsQ0FBdUJxQyxJQUF2QixDQUE0QixRQUE1QixFQUFzQy9CLFVBQVUsR0FBQyxJQUFqRDtBQUNBZ0MsUUFBTSxDQUFDQyxFQUFQLENBQVVDLE9BQVY7QUFFSEMsZ0JBQWMsQ0FBQ0MsSUFBZixDQUFvQixrQkFBcEIsRUFBd0MxQyxDQUFDLENBQUMsa0JBQUQsQ0FBRCxDQUFzQnNCLElBQXRCLENBQTJCLGFBQTNCLENBQXhDO0FBR0FxQixTQUFPLENBQUNDLEdBQVIsQ0FBYTVDLENBQUMsQ0FBQyxrQkFBRCxDQUFELENBQXNCc0IsSUFBdEIsQ0FBMkIsYUFBM0IsQ0FBYjtBQUVBcUIsU0FBTyxDQUFDQyxHQUFSLENBQWE1QyxDQUFDLENBQUMsa0JBQUQsQ0FBRCxDQUFzQnFDLElBQXRCLENBQTJCLFFBQTNCLENBQWI7QUFFQyxDIiwiZmlsZSI6ImN1c3RvbS1jYXJ0LXNoZWV0cy1uby1hamF4LmpzIiwic291cmNlc0NvbnRlbnQiOlsiIFx0Ly8gVGhlIG1vZHVsZSBjYWNoZVxuIFx0dmFyIGluc3RhbGxlZE1vZHVsZXMgPSB7fTtcblxuIFx0Ly8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbiBcdGZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblxuIFx0XHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcbiBcdFx0aWYoaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0pIHtcbiBcdFx0XHRyZXR1cm4gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0uZXhwb3J0cztcbiBcdFx0fVxuIFx0XHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuIFx0XHR2YXIgbW9kdWxlID0gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0gPSB7XG4gXHRcdFx0aTogbW9kdWxlSWQsXG4gXHRcdFx0bDogZmFsc2UsXG4gXHRcdFx0ZXhwb3J0czoge31cbiBcdFx0fTtcblxuIFx0XHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cbiBcdFx0bW9kdWxlc1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cbiBcdFx0Ly8gRmxhZyB0aGUgbW9kdWxlIGFzIGxvYWRlZFxuIFx0XHRtb2R1bGUubCA9IHRydWU7XG5cbiBcdFx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcbiBcdFx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xuIFx0fVxuXG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBtb2R1bGVzO1xuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZSBjYWNoZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5jID0gaW5zdGFsbGVkTW9kdWxlcztcblxuIFx0Ly8gZGVmaW5lIGdldHRlciBmdW5jdGlvbiBmb3IgaGFybW9ueSBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSBmdW5jdGlvbihleHBvcnRzLCBuYW1lLCBnZXR0ZXIpIHtcbiBcdFx0aWYoIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBuYW1lKSkge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBuYW1lLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZ2V0dGVyIH0pO1xuIFx0XHR9XG4gXHR9O1xuXG4gXHQvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSBmdW5jdGlvbihleHBvcnRzKSB7XG4gXHRcdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuIFx0XHR9XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG4gXHR9O1xuXG4gXHQvLyBjcmVhdGUgYSBmYWtlIG5hbWVzcGFjZSBvYmplY3RcbiBcdC8vIG1vZGUgJiAxOiB2YWx1ZSBpcyBhIG1vZHVsZSBpZCwgcmVxdWlyZSBpdFxuIFx0Ly8gbW9kZSAmIDI6IG1lcmdlIGFsbCBwcm9wZXJ0aWVzIG9mIHZhbHVlIGludG8gdGhlIG5zXG4gXHQvLyBtb2RlICYgNDogcmV0dXJuIHZhbHVlIHdoZW4gYWxyZWFkeSBucyBvYmplY3RcbiBcdC8vIG1vZGUgJiA4fDE6IGJlaGF2ZSBsaWtlIHJlcXVpcmVcbiBcdF9fd2VicGFja19yZXF1aXJlX18udCA9IGZ1bmN0aW9uKHZhbHVlLCBtb2RlKSB7XG4gXHRcdGlmKG1vZGUgJiAxKSB2YWx1ZSA9IF9fd2VicGFja19yZXF1aXJlX18odmFsdWUpO1xuIFx0XHRpZihtb2RlICYgOCkgcmV0dXJuIHZhbHVlO1xuIFx0XHRpZigobW9kZSAmIDQpICYmIHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgdmFsdWUgJiYgdmFsdWUuX19lc01vZHVsZSkgcmV0dXJuIHZhbHVlO1xuIFx0XHR2YXIgbnMgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIobnMpO1xuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkobnMsICdkZWZhdWx0JywgeyBlbnVtZXJhYmxlOiB0cnVlLCB2YWx1ZTogdmFsdWUgfSk7XG4gXHRcdGlmKG1vZGUgJiAyICYmIHR5cGVvZiB2YWx1ZSAhPSAnc3RyaW5nJykgZm9yKHZhciBrZXkgaW4gdmFsdWUpIF9fd2VicGFja19yZXF1aXJlX18uZChucywga2V5LCBmdW5jdGlvbihrZXkpIHsgcmV0dXJuIHZhbHVlW2tleV07IH0uYmluZChudWxsLCBrZXkpKTtcbiBcdFx0cmV0dXJuIG5zO1xuIFx0fTtcblxuIFx0Ly8gZ2V0RGVmYXVsdEV4cG9ydCBmdW5jdGlvbiBmb3IgY29tcGF0aWJpbGl0eSB3aXRoIG5vbi1oYXJtb255IG1vZHVsZXNcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubiA9IGZ1bmN0aW9uKG1vZHVsZSkge1xuIFx0XHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cbiBcdFx0XHRmdW5jdGlvbiBnZXREZWZhdWx0KCkgeyByZXR1cm4gbW9kdWxlWydkZWZhdWx0J107IH0gOlxuIFx0XHRcdGZ1bmN0aW9uIGdldE1vZHVsZUV4cG9ydHMoKSB7IHJldHVybiBtb2R1bGU7IH07XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18uZChnZXR0ZXIsICdhJywgZ2V0dGVyKTtcbiBcdFx0cmV0dXJuIGdldHRlcjtcbiBcdH07XG5cbiBcdC8vIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbFxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5vID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0eSkgeyByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iamVjdCwgcHJvcGVydHkpOyB9O1xuXG4gXHQvLyBfX3dlYnBhY2tfcHVibGljX3BhdGhfX1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjtcblxuXG4gXHQvLyBMb2FkIGVudHJ5IG1vZHVsZSBhbmQgcmV0dXJuIGV4cG9ydHNcbiBcdHJldHVybiBfX3dlYnBhY2tfcmVxdWlyZV9fKF9fd2VicGFja19yZXF1aXJlX18ucyA9IDUpO1xuIiwiJCgnLmN1c3RvbS1jYXJ0LWNydicpLmNsaWNrKGZ1bmN0aW9uKCkge1xyXG4gICAgJCh0aGlzKS5zaWJsaW5ncygnaW5wdXQ6Y2hlY2tib3gnKS5wcm9wKCdjaGVja2VkJywgZmFsc2UpO1xyXG59KTtcclxudmFyIG0gPSBuZXcgQmVkKDEpIDtcclxudmFyIHRvdGFsUHJpY2UgO1xyXG5cclxuXHJcbi8vIG1haW4gYnV0dG9uIG9uIGNsaWNrXHJcbi8vIGFmdGVyIHRoaXMgd2lsbFxyXG4vKiQoZG9jdW1lbnQpLm9uKCdjbGljaycsICcjbWFpbl9hZGRfdG9fY2FydCcsIGZ1bmN0aW9uKGUpe1xyXG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcclxuXHJcbiAgICAvL2FqYXggYWRkIG9uIGNsaWNrIGFuZCByZWxvYWQgdGhlIGJ1dHRvblxyXG4gICAgJC5hamF4KHtcclxuICAgICAgICBjb21wbGV0ZTogZnVuY3Rpb24odGV4dCkge1xyXG4gICAgICAgICAgLy9zaG93IHN1Y2Nlc3MgbWVzc2FnZVxyXG4gICAgICAgICAgJChcIiNzdWNjZXNzLW1lc3NhZ2VcIikuY3NzKCd2aXNpYmlsaXR5JywndmlzaWJsZScpLmhpZGUoKS5zaG93KFwic2xpZGVcIiwgeyBkaXJlY3Rpb246IFwibGVmdFwiIH0sIDE1MDApO1xyXG4gICAgICAgICAgLy9yZWxvYWRzIHRoZSBkaXYgZnJvbSB0aGUgcGFnZSBiYWNrIGludG8gdGhlIGRpdiwgdGhlbiByZW1vdmVzIHRoZSBwYXJlbnQsIHdoaWNoIGlzIHRoZSBvbGQgZGl2XHJcbiAgICAgICAgICAkKFwiI3doaXRlXCIpLnByb3AoXCJjaGVja2VkXCIsIHRydWUpO1xyXG4gICAgICAgICAgJChcIiNtYXR0cmVzcy1zaXplXCIpLnZhbChcInFubm1hdFwiKTtcclxuICAgICAgICAgIFxyXG4gICAgICAgICAgICQoXCIjbWFpbl9hZGRfdG9fY2FydFwiKS5sb2FkKHdpbmRvdy5sb2NhdGlvbi5ocmVmICsgXCIgI21haW5fYWRkX3RvX2NhcnRcIiwgZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgICAgICAgICAkKHRoaXMpLmNoaWxkcmVuKCc6Zmlyc3QnKS51bndyYXAoKTtcclxuICAgICAgICAgICAgfSk7ICAgICAgIFxyXG4gICAgICAgIH1cclxuICAgIH0pO1xyXG5cclxuICAgICAgICByZXR1cm4gZmFsc2U7XHJcblxyXG59KTtcclxuKi9cclxuXHJcblxyXG5cclxuZnVuY3Rpb24gZ2VuZXJhdGVMaW5rcyhvYmope1xyXG5cclxuLy9kZWZhdWx0IHByaWNlc1xyXG5cdC8vZGVza3RvcCBwcmljZVxyXG4gICAgdmFyIG5wcmljZSA9IFwiXCI7XHJcblxyXG5cclxuICAvL2RvbnQgbmVlZCB0aGVzZSByaWdodCBub3dcclxuICAgIHZhciBuc2l6ZSA9IFwiXCI7XHJcblx0Ly9cclxuXHJcbiAgICAvL2Rlc2t0b3AgdXJsXHJcbiAgICB2YXIgbnVybCA9IFwiXCI7XHJcbiAgICAvL21vYmlsZSB1cmxcclxuICAgIHZhciBudXJsX3R3byA9IFwiXCI7XHJcblxyXG4gICAgLy9kZXNrdG9wIGNvdXBvblxyXG4gICAgdmFyIGNvdXBvbiA9ICcnO1xyXG4gICAgLy9tb2JpbGUgY291cG9uXHJcbiAgICB2YXIgY291cG9uMiA9ICcnO1xyXG5cclxuICAgIC8vZG9udCBuZWVkIHRoZXNlIHJpZ2h0IG5vd1xyXG4gICAgdmFyIG9wdGFkZG9uID0gJyc7XHJcbiAgICB2YXIgYmVkUHJpY2UgPSAwO1xyXG5cclxuICAgIC8vY2hhbmdlIHRoaXMgbGF0ZXIgdG8gcmVmbGVjdCBkaXNjb3VudCBvZmYgZnVsbCBhbmQgc21hbGxlciBzaXplc1xyXG4gICAgdmFyIHNtYWxsZGlzYyA9IC01MCA7XHJcblxyXG4gICAgLy9jaGFuZ2UgdGhpcyBsYXRlciB0byByZWZsZWN0IGRpc2NvdW50IG9mZiBxdWVlbiBhbmQgbGFyZ2VyIHNpemVzXHJcbiAgICB2YXIgbGFyZ2VkaXNjID0gLTEwMCA7XHJcblxyXG4gICAgdmFyIGFjY2Vzc29yeUNhdGVnb3J5ID0gJyc7XHJcbiAgICB2YXIgc2l6ZSA9ICcnO1xyXG5cclxuICAgIFxyXG4gICAgLy9tYXR0cmVzcyBzaXplcywgd2hpdGUgc2hlZXRzXHJcbiAgICAgaWYgKCQoJyN3aGl0ZScpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICAgYWNjZXNzb3J5Q2F0ZWdvcnkgPSAyIDtcclxuICAgICBcdC8vZmlyc3Qgc2V0IHRoZSBwcm9wZXIgY2Fyb3VzZWwgaW1hZ2VzIGZvciB0aGVzZSBzaGVldHNcclxuICAgICBcdCQoJyN3aGl0ZS1zaGVldHMnKS5hdHRyKFwic3R5bGVcIiwgXCJkaXNwbGF5OmJsb2NrO1wiKTtcclxuICAgICBcdCQoJyNncmV5LXNoZWV0cycpLmF0dHIoXCJzdHlsZVwiLCBcImRpc3BsYXk6bm9uZTtcIik7XHJcblxyXG4gICAgICAgIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ3R3bm1hdCcgKXtcclxuICAgICAgICAgICAgc2l6ZSA9IDEgO1xyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ3hsbWF0JyApe1xyXG4gICAgICAgICAgICBzaXplID0gMiA7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAnZmxsbWF0JyApe1xyXG4gICAgICAgICAgIHNpemUgPSAzO1xyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ3Fubm1hdCcgKXtcclxuICAgICAgICAgICBzaXplID0gNCA7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAna25nbWF0JyApe1xyXG4gICAgICAgICAgICBzaXplID0gNSA7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAnY2tnbWF0JyApe1xyXG4gICAgICAgICAgICAgc2l6ZSA9IDYgO1xyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ3NwbGl0a21hdCcgKXtcclxuICAgICAgICAgICAgIHNpemUgPSA3IDtcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuXHJcbiAgLy9tYXR0cmVzcyBzaXplcywgZ3JleSBzaGVldHNcclxuaWYgKCQoJyNncmV5JykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgICAgICBhY2Nlc3NvcnlDYXRlZ29yeSA9IDMgO1xyXG4gICAgIFx0Ly9maXJzdCBzZXQgdGhlIHByb3BlciBjYXJvdXNlbCBpbWFnZXMgZm9yIHRoZXNlIHNoZWV0c1xyXG4gICAgIFx0JCgnI2dyZXktc2hlZXRzJykuYXR0cihcInN0eWxlXCIsIFwiZGlzcGxheTpibG9jaztcIik7XHJcbiAgICAgXHQkKCcjd2hpdGUtc2hlZXRzJykuYXR0cihcInN0eWxlXCIsIFwiZGlzcGxheTpub25lO1wiKTtcclxuXHJcbiAgICAgICAgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAndHdubWF0JyApe1xyXG4gICAgICAgICAgICBzaXplID0gMTtcclxuICAgICAgICB9XHJcbiAgICAgICAgZWxzZSBpZigkKCcubWF0dHJlc3Mtc2l6ZScpLnZhbCgpID09ICd4bG1hdCcgKXtcclxuICAgICAgICAgICAgc2l6ZSA9IDIgO1xyXG4gICAgICAgICAgICBcclxuICAgICAgICB9XHJcbiAgICAgICAgZWxzZSBpZigkKCcubWF0dHJlc3Mtc2l6ZScpLnZhbCgpID09ICdmbGxtYXQnICl7XHJcbiAgICAgICAgICAgc2l6ZSA9IDMgO1xyXG4gICAgICAgICAgIFxyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ3Fubm1hdCcgKXtcclxuICAgICAgICAgICBzaXplID0gNCA7XHJcbiAgICAgICAgICAgIFxyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ2tuZ21hdCcgKXtcclxuICAgICAgICAgICAgc2l6ZSA9IDUgO1xyXG4gICAgICAgICAgICAgXHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAnY2tnbWF0JyApe1xyXG4gICAgICAgICAgICAgc2l6ZSA9IDYgO1xyXG4gICAgICAgICAgICAgXHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAnc3BsaXRrbWF0JyApe1xyXG4gICAgICAgICAgICAgc2l6ZSA9IDcgO1xyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG4gICAgXHJcbiAgICAgXHJcbiAgICAvL2VuZCBtYXR0cmVzcyBzaXplIHNlbGVjdGlvblxyXG4gICAgbnVybCA9IG0uZ2V0QWNjZXNzb3J5SUQoYWNjZXNzb3J5Q2F0ZWdvcnksIHNpemUpIDtcclxuICAgIHRvdGFsUHJpY2UgPSBtLmdldEFjY2Vzc29yeVByaWNlKGFjY2Vzc29yeUNhdGVnb3J5LCBzaXplKSA7XHJcblxyXG4gICAgJChcIiNtYWluX2FkZF90b19jYXJ0XCIpLmF0dHIoIFwiZGF0YS1wcm9kdWN0X2lkXCIsIG51cmwgKSA7XHJcbiAgICAkKFwiI21haW5fYWRkX3RvX2NhcnRcIikuYXR0cihcImhyZWZcIiwgXCIvY2FydC8/ZmlsbF9jYXJ0PVwiK251cmwpO1xyXG5cclxuXHJcblxyXG5cclxuICAgIC8vc2V0IHByaWNlIGR5bmFtaWNhbGx5IG9uIHBhZ2VcclxuICAgIHZhciBkcHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHByaWNlJyk7XHJcblxyXG4gICAgdmFyIGRlc2NyaXB0aW9uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NldC1kZXNjcmlwdGlvbicpO1xyXG5cclxuICAgIGRwcmljZS5pbm5lckhUTUwgPSBcIiRcIitucHJpY2U7XHJcblxyXG5cclxuICAgIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ3R3bm1hdCcgKXtcclxuICAgICAgICBkZXNjcmlwdGlvbi5pbm5lckhUTUwgPSBcIkluY2x1ZGVzOiAxIFBpbGxvdyBDYXNlLCAxIFRvcCBTaGVldCwgMSBGaXR0ZWQgU2hlZXRcIjtcclxuICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ3hsbWF0JyApe1xyXG4gICAgICAgICAgIGRlc2NyaXB0aW9uLmlubmVySFRNTCA9IFwiSW5jbHVkZXM6IDEgUGlsbG93IENhc2UsIDEgVG9wIFNoZWV0LCAxIEZpdHRlZCBTaGVldFwiO1xyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ2ZsbG1hdCcgKXtcclxuICAgICAgICAgIGRlc2NyaXB0aW9uLmlubmVySFRNTCA9IFwiSW5jbHVkZXM6IDIgUGlsbG93IENhc2VzLCAxIFRvcCBTaGVldCwgMSBGaXR0ZWQgU2hlZXRcIjtcclxuICAgICAgICB9XHJcbiAgICAgICAgZWxzZSBpZigkKCcubWF0dHJlc3Mtc2l6ZScpLnZhbCgpID09ICdxbm5tYXQnICl7XHJcbiAgICAgICAgICAgZGVzY3JpcHRpb24uaW5uZXJIVE1MID0gXCJJbmNsdWRlczogMiBRdWVlbiBQaWxsb3cgQ2FzZXMsIDEgVG9wIFNoZWV0LCAxIEZpdHRlZCBTaGVldFwiO1xyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ2tuZ21hdCcgKXtcclxuICAgICAgICAgICBkZXNjcmlwdGlvbi5pbm5lckhUTUwgPSBcIkluY2x1ZGVzOiAyIFF1ZWVuIFBpbGxvdyBDYXNlcywgMiBGUkVFIEtpbmcgUGlsbG93IENhc2VzLCAxIFRvcCBTaGVldCwgMSBGaXR0ZWQgU2hlZXRcIjtcclxuICAgICAgICB9XHJcbiAgICAgICAgZWxzZSBpZigkKCcubWF0dHJlc3Mtc2l6ZScpLnZhbCgpID09ICdja2dtYXQnICl7XHJcbiAgICAgICAgICAgICBkZXNjcmlwdGlvbi5pbm5lckhUTUwgPSBcIkluY2x1ZGVzOiAyIFF1ZWVuIFBpbGxvdyBDYXNlcywgMiBGUkVFIEtpbmcgUGlsbG93IENhc2VzLCAxIFRvcCBTaGVldCwgMSBGaXR0ZWQgU2hlZXRcIjtcclxuICAgICAgICB9XHJcbiAgICAgICAgZWxzZSBpZigkKCcubWF0dHJlc3Mtc2l6ZScpLnZhbCgpID09ICdzcGxpdGttYXQnICl7XHJcbiAgICAgICAgICAgICBkZXNjcmlwdGlvbi5pbm5lckhUTUwgPSBcIkluY2x1ZGVzOiAyIFF1ZWVuIFBpbGxvdyBDYXNlcywgMiBGUkVFIEtpbmcgUGlsbG93IENhc2VzLCAxIFRvcCBTaGVldCwgMiBGaXR0ZWQgU2hlZXRzXCI7XHJcbiAgICAgICAgfVxyXG5cclxuXHJcbiAgICBcclxuICAgIHZhciBsaW5rc0NvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwibGlua3NDb250YWluZXJcIik7XHJcbiAgICAvL2xpbmtzQ29udGFpbmVyLmlubmVySFRNTD1cIjxhIGhyZWY9XFxcIi9jaGVja291dC8/ZmlsbF9jYXJ0PVwiK251cmwrXCIsXCIrc2VsdmFsMStcIixcIitzZWx2YWwyK1wiLFwiK3NlbHZhbDMrXCImYXBwbHlfY291cG9uPVwiK2NvdXBvbitcIlxcXCIgc3R5bGU9XFxcInRleHQtZGVjb3JhdGlvbjpub25lO1xcXCI+PHNwYW4gY2xhc3M9XFxcImN1c3RvbS1jYXJ0LXNob3BcXFwiPkFkZCB0byBDYXJ0PC9zcGFuPjwvYT5cIjtcclxuXHJcbiAgICB2YXIgbGlua3NDb250YWluZXJfdHdvID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJsaW5rc0NvbnRhaW5lcjJcIik7XHJcbiAgICAvL2xpbmtzQ29udGFpbmVyX3R3by5pbm5lckhUTUw9XCI8YSBocmVmPVxcXCIvY2hlY2tvdXQvP2ZpbGxfY2FydD1cIitudXJsX3R3bytcIixcIitzZWx2YWwxMitcIixcIitzZWx2YWwyMitcIixcIitzZWx2YWwzMitcIixcIitcIiZhcHBseV9jb3Vwb249XCIrY291cG9uMitcIlxcXCIgc3R5bGU9XFxcInRleHQtZGVjb3JhdGlvbjpub25lO1xcXCI+PHNwYW4gc3R5bGU9XFxcIndpZHRoOiA2MCU7bWFyZ2luOiAwIGF1dG87XFxcIiBjbGFzcz1cXFwiY3VzdG9tLWNhcnQtc2hvcFxcXCI+QWRkIHRvIENhcnQ8L3NwYW4+PC9hPlwiO1xyXG5cclxuXHJcblxyXG4gICAgd2luZG93LmRhdGFMYXllciA9IHdpbmRvdy5kYXRhTGF5ZXIgfHwgW11cclxuICAgIGRhdGFMYXllci5wdXNoKHtcclxuICAgICduYW1lJzogJ0dob3N0QmVkIEx1eGUgTWF0dHJlc3MnLFxyXG4gICAgJ2lkJzogbnVybCxcclxuICAgICdwcmljZSc6IGJlZFByaWNlLFxyXG4gICAgJ2JyYW5kJzogJ0dob3N0QmVkJ1xyXG4gIH0pO1xyXG5cclxuXHJcbn1cclxuXHJcbi8vIyBzb3VyY2VVUkw9cGVuLmpzXHJcbmZ1bmN0aW9uIGFmZmlybVVwZGF0ZSAob2JqKSB7XHJcblxyXG4gJChcIi5rbGFybmEtdXBzdHJlYW1cIikuYXR0cihcImRhdGEtYW1vdW50XCIsdG90YWxQcmljZStcIjAwXCIpOyAgICBcclxuICAgICAkKCcua2xhcm5hLXVwc3RyZWFtJykuZGF0YSgnYW1vdW50JywgdG90YWxQcmljZSsnMDAnKTsgIFxyXG5cdFx0ICQoXCIuYWZmaXJtLWFzLWxvdy1hc1wiKS5hdHRyKFwiZGF0YS1hbW91bnRcIix0b3RhbFByaWNlK1wiMDBcIik7ICAgIFxyXG5cdFx0ICQoJy5hZmZpcm0tYXMtbG93LWFzJykuZGF0YSgnYW1vdW50JywgdG90YWxQcmljZSsnMDAnKTsgIFxyXG5cdFx0IGFmZmlybS51aS5yZWZyZXNoKCk7IFxyXG5cdFx0IFxyXG5LbGFybmFVcHN0cmVhbS5sb2FkKCcua2xhcm5hLXVwc3RyZWFtJywgJCgnLmtsYXJuYS11cHN0cmVhbScpLmF0dHIoJ2RhdGEtYW1vdW50JykpO1xyXG5cclxuXHJcbmNvbnNvbGUubG9nKCAkKCcua2xhcm5hLXVwc3RyZWFtJykuYXR0cignZGF0YS1hbW91bnQnKSApO1xyXG5cclxuY29uc29sZS5sb2coICQoJy5rbGFybmEtdXBzdHJlYW0nKS5kYXRhKCdhbW91bnQnKSApO1xyXG5cclxufSJdLCJzb3VyY2VSb290IjoiIn0=