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
/******/ 	return __webpack_require__(__webpack_require__.s = 8);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/js/ghostbed-bundles.js":
/*!************************************!*\
  !*** ./src/js/ghostbed-bundles.js ***!
  \************************************/
/*! no static exports found */
/***/ (function(module, exports) {

//luxe + adjustable
var totalPrice1 = '';
var totalPrice2 = '';
var totalPrice3 = '';
var totalPrice4 = '';
$('#adjustable_base_combo').on("click change", function () {
  var new_price = 0;
  var mattress_size = "";
  var discount_amount = "";
  var included_items = "";
  var included_items_2 = "";
  var bundle_id = "";
  var coupon = '';
  var original_price = 0;
  var discount = 0; //choose bundle sizes

  if ($('.mattress-size-la').val() == 'xlmat') {
    original_price = 2149; // original price

    mattress_size = "twin xl size";
    included_items = "GhostBed Luxe Twin XL Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$399.50";
    discount = 399;
    bundle_id = 249; // bundle product

    coupon = "LTLATWINXL"; // coupon code

    $("#luxe-or-flexs").attr("srcset", "/dist/images/The_luxe_adjustable_base_combo_v2.webp");
    $("#luxe-or-flex").attr("src", "/dist/images/The_luxe_adjustable_base_combo_v2.jpg");
  } else if ($('.mattress-size-la').val() == 'qnnmat') {
    original_price = 2574; // original price

    mattress_size = "queen size";
    included_items = "GhostBed Luxe Queen Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$499.50";
    discount = 499;
    bundle_id = 251; // bundle product

    coupon = "LTLAQUEEN"; // coupon code

    $("#luxe-or-flexs").attr("srcset", "/dist/images/The_luxe_adjustable_base_combo_v2.webp");
    $("#luxe-or-flex").attr("src", "/dist/images/The_luxe_adjustable_base_combo_v2.jpg");
  } else if ($('.mattress-size-la').val() == 'kngmat') {
    original_price = 3483;
    mattress_size = "king size";
    included_items = "GhostBed Luxe King Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$799";
    discount = 799;
    bundle_id = 253; // bundle product

    coupon = "LTLAKING"; // coupon code

    $("#luxe-or-flexs").attr("srcset", "/dist/images/The_luxe_adjustable_base_combo_v2.webp");
    $("#luxe-or-flex").attr("src", "/dist/images/The_luxe_adjustable_base_combo_v2.jpg");
  } else if ($('.mattress-size-la').val() == 'spltking') {
    original_price = 4298;
    mattress_size = "split king size";
    included_items = "2 GhostBed Luxe Twin XL Mattresses";
    included_items_2 = "2 Twin XL matching fully adjustable, wireless remote-controlled bed base";
    discount_amount = "$799";
    discount = 799;
    bundle_id = 254; // bundle product

    coupon = "LTLASPLITKING"; // coupon code

    $("#luxe-or-flexs").attr("srcset", "/dist/images/The_luxe_adjustable_base_combo_v2.webp");
    $("#luxe-or-flex").attr("src", "/dist/images/The_luxe_adjustable_base_combo_v2.jpg"); //here starts the flex options
  } else if ($('.mattress-size-la').val() == 'xlmat-flex') {
    original_price = 2049; // original price

    mattress_size = "twin xl size";
    included_items = "GhostBed Flex Twin XL Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$399.50";
    discount = 399;
    bundle_id = 255; // bundle product

    coupon = "LTFATWINXL"; // coupon code

    $("#luxe-or-flexs").attr("srcset", "/dist/images/Flex-Hero-Images-v3.webp");
    $("#luxe-or-flex").attr("src", "/dist/images/Flex-Hero-Images-v3.jpg");
  } else if ($('.mattress-size-la').val() == 'qnnmat-flex') {
    original_price = 2484; // original price

    mattress_size = "queen size";
    included_items = "GhostBed Flex Queen Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$499.50";
    discount = 499;
    bundle_id = 257; // bundle product

    coupon = "LTFAQUEEN"; // coupon code

    $("#luxe-or-flexs").attr("srcset", "/dist/images/Flex-Hero-Images-v3.webp");
    $("#luxe-or-flex").attr("src", "/dist/images/Flex-Hero-Images-v3.jpg");
  } else if ($('.mattress-size-la').val() == 'kngmat-flex') {
    original_price = 3383;
    mattress_size = "king size";
    included_items = "GhostBed Flex King Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$799";
    discount = 799;
    bundle_id = 258; // bundle product

    coupon = "LTFAKING"; // coupon code

    $("#luxe-or-flexs").attr("srcset", "/dist/images/Flex-Hero-Images-v3.webp");
    $("#luxe-or-flex").attr("src", "/dist/images/Flex-Hero-Images-v3.jpg");
  } else if ($('.mattress-size-la').val() == 'spltking-flex') {
    original_price = 4098;
    mattress_size = "split king size";
    included_items = "2 GhostBed Flex Twin XL Mattresses";
    included_items_2 = "2 Twin XL matching fully adjustable, wireless remote-controlled bed base";
    discount_amount = "$799";
    discount = 799;
    bundle_id = 259; // bundle product

    coupon = "LTFASPLITKING"; // coupon code

    $("#luxe-or-flexs").attr("srcset", "/dist/images/Flex-Hero-Images-v3.webp");
    $("#luxe-or-flex").attr("src", "/dist/images/Flex-Hero-Images-v3.jpg");
  }

  new_price = original_price - discount;
  totalPrice1 = new_price;
  discount_amount = "$" + discount;
  var dprice = document.getElementById('dprice_1');
  dprice.innerHTML = "$" + new_price;
  var ogprice = document.getElementById('ogprice_1');
  var ogchange = document.getElementById('ogchange_1');
  ogprice.innerHTML = "$" + original_price;
  ogchange.innerHTML = "($" + (original_price - new_price) + " OFF)"; //var dsize = document.getElementById('dsize1');
  // dsize.innerHTML = mattress_size;

  var includegroup = document.getElementById('top-line-p-la');
  includegroup.innerHTML = included_items;
  var includegroup_2 = document.getElementById('top-line-p-la_2');
  includegroup_2.innerHTML = included_items_2; // var discrate = document.getElementById('discrate1');
  // discrate.innerHTML = discount_amount;

  var linksContainer = document.getElementById("linksContainer_1");
  linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + bundle_id + "&apply_coupon=" + coupon + "\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Buy Now</span></a>";
  affirmUpdate1();
});

function affirmUpdate1() {
  $("#affirm-as-low-as-1").attr("data-amount", totalPrice1 + "00");

  if (totalPrice1 <= '1000') {
    $("#affirm-as-low-as-1").attr("data-promo-id", "promo_set_pq_1");
  } else if (totalPrice1 <= '1500') {
    $("#affirm-as-low-as-1").attr("data-promo-id", "promo_set_pq_2");
  } else if (totalPrice1 <= '2450') {
    $("#affirm-as-low-as-1").attr("data-promo-id", "promo_set_pq_3");
  } else if (totalPrice1 > '2451') {
    $("#affirm-as-low-as-1").attr("data-promo-id", "promo_set_pq_4");
  }

  affirm.ui.refresh();
} //The Head-to-Toe Luxe Bundle


$('#head_to_toe_bundle').on("click change", function () {
  var new_price = 2898;
  var ogdiff = "";
  var mattress_size = "";
  var discount_amount = "$350";
  var included_items = "";
  var included_items_2 = "";
  var bundle_id = "";
  var coupon = '';
  var optaddon = '';
  var discount = ''; //choose bundle sizes

  if ($('.mattress-size-httb').val() == 'xlmat') {
    original_price = 2459; // original price

    mattress_size = "twin xl size";
    included_items = "GhostBed Luxe Twin XL Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "1 Cooling GhostPillows";
    discount = 240;
    bundle_id = 239; // bundle product
    //

    coupon = "luxebundlexl"; // coupon code

    $("#luxe-or-flex2s").attr("srcset", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.webp");
    $("#luxe-or-flex2").attr("src", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.jpg");
  } else if ($('.mattress-size-httb').val() == 'qnnmat') {
    original_price = 2929; // original price

    mattress_size = "queen size";
    included_items = "GhostBed Luxe Queen Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount = 425;
    bundle_id = 241; // bundle product
    //

    coupon = "luxebundleqn"; // coupon code

    $("#luxe-or-flex2s").attr("srcset", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.webp");
    $("#luxe-or-flex2").attr("src", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.jpg");
  } else if ($('.mattress-size-httb').val() == 'kngmat') {
    original_price = 3888;
    mattress_size = "king size";
    included_items = "GhostBed Luxe King Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount = 480;
    bundle_id = 242; // bundle product
    //

    coupon = "luxebundlekg"; // coupon code

    $("#luxe-or-flex2s").attr("srcset", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.webp");
    $("#luxe-or-flex2").attr("src", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.jpg");
  } else if ($('.mattress-size-httb').val() == 'spltking') {
    original_price = 4703;
    mattress_size = "split king size";
    included_items = "2 GhostBed Luxe Twin XL Mattresses";
    included_items_2 = "2 Twin XL fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount = 530;
    bundle_id = 243; // bundle product
    //

    coupon = "luxebundlesk"; // coupon code

    $("#luxe-or-flex2s").attr("srcset", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.webp");
    $("#luxe-or-flex2").attr("src", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.jpg");
  } //flex options
  else if ($('.mattress-size-httb').val() == 'xlmat-flex') {
      discount = 240;
      original_price = 2359; // original price

      mattress_size = "twin xl size";
      included_items = "GhostBed Flex Twin XL Mattress";
      included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
      included_items_3 = "1 Cooling GhostPillows";
      bundle_id = 244; // bundle product
      //

      coupon = "flexbundlexl"; // coupon code

      $("#luxe-or-flex2s").attr("srcset", "/dist/images/luxe-head-to-toe-ghostbed-bundle.webp");
      $("#luxe-or-flex2").attr("src", "/dist/images/luxe-head-to-toe-ghostbed-bundle.jpg");
    } else if ($('.mattress-size-httb').val() == 'qnnmat-flex') {
      original_price = 2839; // original price

      discount = 425;
      mattress_size = "queen size";
      included_items = "GhostBed Flex Queen Mattress";
      included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
      included_items_3 = "2 Cooling GhostPillows";
      bundle_id = 246; // bundle product
      //

      coupon = "flexbundleqn"; // coupon code

      $("#luxe-or-flex2s").attr("srcset", "/dist/images/luxe-head-to-toe-ghostbed-bundle.webp");
      $("#luxe-or-flex2").attr("src", "/dist/images/luxe-head-to-toe-ghostbed-bundle.jpg");
    } else if ($('.mattress-size-httb').val() == 'kngmat-flex') {
      original_price = 3788;
      mattress_size = "king size";
      included_items = "GhostBed Flex King Mattress";
      included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
      included_items_3 = "2 Cooling GhostPillows";
      discount = 480;
      bundle_id = 247; // bundle product
      //

      coupon = "flexbundlekg"; // coupon code

      $("#luxe-or-flex2s").attr("srcset", "/dist/images/luxe-head-to-toe-ghostbed-bundle.webp");
      $("#luxe-or-flex2").attr("src", "/dist/images/luxe-head-to-toe-ghostbed-bundle.jpg");
    } else if ($('.mattress-size-httb').val() == 'spltking-flex') {
      discount = 530;
      original_price = 4503;
      mattress_size = "split king size";
      included_items = "2 GhostBed Flex Twin XL Mattresses";
      included_items_2 = "2 Twin XL fully adjustable, wireless remote-controlled bed base";
      included_items_3 = "2 Cooling GhostPillows";
      bundle_id = 248; // bundle product
      //

      coupon = "flexbundlesk"; // coupon code

      $("#luxe-or-flex2s").attr("srcset", "/dist/images/luxe-head-to-toe-ghostbed-bundle.webp");
      $("#luxe-or-flex2").attr("src", "/dist/images/luxe-head-to-toe-ghostbed-bundle.jpg");
    }

  new_price = original_price - discount;
  totalPrice2 = new_price;
  discount_amount = "$" + discount;
  var dprice = document.getElementById('dprice_2');
  dprice.innerHTML = "$" + new_price;
  var ogprice = document.getElementById('ogprice_2');
  var ogchange = document.getElementById('ogchange_2');
  ogprice.innerHTML = "$" + original_price;
  ogchange.innerHTML = "($" + (original_price - new_price) + " OFF)"; //var dsize = document.getElementById('dsize1');
  // dsize.innerHTML = mattress_size;

  var includegroup = document.getElementById('top-line-httb');
  includegroup.innerHTML = included_items;
  var includegroup_2 = document.getElementById('top-line-httb_2');
  includegroup_2.innerHTML = included_items_2;
  var includegroup_3 = document.getElementById('top-line-httb_3');
  includegroup_3.innerHTML = included_items_3; // var discrate = document.getElementById('discrate1');
  // discrate.innerHTML = discount_amount;

  var linksContainer = document.getElementById("linksContainer_2");
  linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + bundle_id + "&apply_coupon=" + coupon + "\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Buy Now</span></a>";
  affirmUpdate2();
}); //# sourceURL=pen.js

function affirmUpdate2() {
  $("#affirm-as-low-as-2").attr("data-amount", totalPrice2 + "00");

  if (totalPrice2 <= '1000') {
    $("#affirm-as-low-as-2").attr("data-promo-id", "promo_set_pq_1");
  } else if (totalPrice2 <= '1500') {
    $("#affirm-as-low-as-2").attr("data-promo-id", "promo_set_pq_2");
  } else if (totalPrice2 <= '2450') {
    $("#affirm-as-low-as-2").attr("data-promo-id", "promo_set_pq_3");
  } else if (totalPrice2 > '2451') {
    $("#affirm-as-low-as-2").attr("data-promo-id", "promo_set_pq_4");
  }

  affirm.ui.refresh();
} //The GhostBed Comfort Bundles


$('#ghostbed_comfort_bundle').on("click change", function () {
  var new_price = 2898;
  var ogdiff = "";
  var mattress_size = "";
  var discount_amount = "$350";
  var included_items = "";
  var bundle_id = "";
  var coupon = '';
  var optaddon = '';
  var discount = 0; //choose bundle sizes

  if ($('.mattress-size-gbc').val() == 'xlmat') {
    original_price = 1854;
    mattress_size = "twin xl size";
    included_items = "GhostBed Twin XL Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "1 Cooling GhostPillows";
    discount = 215;
    bundle_id = 234;
    coupon = "bundle2xl";
  } else if ($('.mattress-size-gbc').val() == 'qnnmat') {
    original_price = 2349;
    mattress_size = "queen size";
    included_items = "GhostBed Queen Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount_amount = "$400";
    discount = 400;
    bundle_id = 236;
    coupon = "bundle2qn";
  } else if ($('.mattress-size-gbc').val() == 'kngmat') {
    original_price = 3178;
    mattress_size = "king size";
    included_items = "GhostBed King Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount_amount = "$430";
    discount = 430;
    bundle_id = 237;
    coupon = "bundle2kg";
  } else if ($('.mattress-size-gbc').val() == 'spltking') {
    original_price = 3493;
    mattress_size = "split king size";
    included_items = "2 GhostBed Twin XL Mattresses";
    included_items_2 = "2 Twin XL fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount_amount = "$455";
    discount = 455;
    bundle_id = 238;
    coupon = "bundle2sk";
  }

  new_price = original_price - discount;
  totalPrice3 = new_price;
  discount_amount = "$" + discount;
  var dprice = document.getElementById('dprice_3');
  dprice.innerHTML = "$" + new_price;
  var ogprice = document.getElementById('ogprice_3');
  var ogchange = document.getElementById('ogchange_3');
  ogprice.innerHTML = "$" + original_price;
  ogchange.innerHTML = "(" + discount_amount + " OFF)"; // var dsize = document.getElementById('dsize2');
  // dsize.innerHTML = mattress_size;

  var includegroup = document.getElementById('top-line-p-tgcb');
  includegroup.innerHTML = included_items;
  var includegroup_2 = document.getElementById('top-line-p-tgcb_2');
  includegroup_2.innerHTML = included_items_2;
  var includegroup_3 = document.getElementById('top-line-p-tgcb_3');
  includegroup_3.innerHTML = included_items_3; // var discrate = document.getElementById('discrate2');
  // discrate.innerHTML = discount_amount;

  var linksContainer = document.getElementById("linksContainer_3");
  linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + bundle_id + "&apply_coupon=" + coupon + "\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Buy Now</span></a>";
  affirmUpdate3();
}); //# sourceURL=pen.js

function affirmUpdate3() {
  $("#affirm-as-low-as-3").attr("data-amount", totalPrice3 + "00");

  if (totalPrice3 <= '1000') {
    $("#affirm-as-low-as-3").attr("data-promo-id", "promo_set_pq_1");
  } else if (totalPrice3 <= '1500') {
    $("#affirm-as-low-as-3").attr("data-promo-id", "promo_set_pq_2");
  } else if (totalPrice3 <= '2450') {
    $("#affirm-as-low-as-3").attr("data-promo-id", "promo_set_pq_3");
  } else if (totalPrice3 > '2451') {
    $("#affirm-as-low-as-3").attr("data-promo-id", "promo_set_pq_4");
  }

  affirm.ui.refresh();
} //GhostBed Bundles


$('#ghostbed_bundle').on("click change", function () {
  var new_price = 875;
  var mattress_size = "";
  var discount_amount = "$100";
  var freepillows = "3 FREE PILLOWS";
  var deal1value = "$170 Value";
  var bundle_id = "";
  var pprice = 0;
  var coupon = '';
  var included_items = "";
  var discount = 0; //choose bundle sizes

  if ($('.mattress-size-gbb').val() == 'twnmat') {
    original_price = 950;
    mattress_size = "twin size";
    included_items = "The GhostBed Twin Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 227;
    discount = 230;
    coupon = "GBHARVEY1";
  } else if ($('.mattress-size-gbb').val() == 'xlmat') {
    original_price = 1180;
    mattress_size = "twin xl size";
    included_items = "The GhostBed Twin XL Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 229;
    discount = 245;
    coupon = "GBHARVEY2";
  } else if ($('.mattress-size-gbb').val() == 'fllmat') {
    original_price = 1395;
    mattress_size = "full size";
    included_items = "The GhostBed Full Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 230;
    discount = 280;
    coupon = "GBHARVEY3";
  } else if ($('.mattress-size-gbb').val() == 'qnnmat') {
    original_price = 1600;
    mattress_size = "queen size";
    included_items = "The GhostBed Queen Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 231;
    discount = 315;
    coupon = "GBHARVEY4";
  } else if ($('.mattress-size-gbb').val() == 'kngmat') {
    original_price = 1875;
    mattress_size = "king size";
    included_items = "The GhostBed King Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 232;
    discount = 330;
    coupon = "GBHARVEY5";
  } else if ($('.mattress-size-gbb').val() == 'ckgmat') {
    original_price = 1895;
    mattress_size = "cal king size";
    included_items = "The GhostBed Cal King Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 233;
    discount = 330;
    coupon = "GBHARVEY6";
  }

  new_price = original_price - discount;
  totalPrice4 = new_price;
  discount_amount = "$" + discount;
  var dprice = document.getElementById('dprice_4');
  dprice.innerHTML = "$" + new_price;
  var ogprice = document.getElementById('ogprice_4');
  var ogchange = document.getElementById('ogchange_4');
  ogprice.innerHTML = "$" + original_price;
  ogchange.innerHTML = "(" + discount_amount + " OFF)";
  var includegroup = document.getElementById('top-line-p-tgb');
  includegroup.innerHTML = included_items;
  var includegroup_2 = document.getElementById('top-line-p-tgb_2');
  includegroup_2.innerHTML = included_items_2;
  var linksContainer = document.getElementById("linksContainer_4");
  linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + bundle_id + "&apply_coupon=" + coupon + "\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Buy Now</span></a>";
  affirmUpdate4();
}); //# sourceURL=pen.js

function affirmUpdate4() {
  $("#affirm-as-low-as-4").attr("data-amount", totalPrice4 + "00");

  if (totalPrice4 <= '1000') {
    $("#affirm-as-low-as-4").attr("data-promo-id", "promo_set_pq_1");
  } else if (totalPrice4 <= '1500') {
    $("#affirm-as-low-as-4").attr("data-promo-id", "promo_set_pq_2");
  } else if (totalPrice4 <= '2450') {
    $("#affirm-as-low-as-4").attr("data-promo-id", "promo_set_pq_3");
  } else if (totalPrice4 > '2451') {
    $("#affirm-as-low-as-4").attr("data-promo-id", "promo_set_pq_4");
  }

  affirm.ui.refresh();
}

/***/ }),

/***/ 8:
/*!******************************************!*\
  !*** multi ./src/js/ghostbed-bundles.js ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\ghostbed-bundles.js */"./src/js/ghostbed-bundles.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2dob3N0YmVkLWJ1bmRsZXMuanMiXSwibmFtZXMiOlsidG90YWxQcmljZTEiLCJ0b3RhbFByaWNlMiIsInRvdGFsUHJpY2UzIiwidG90YWxQcmljZTQiLCIkIiwib24iLCJuZXdfcHJpY2UiLCJtYXR0cmVzc19zaXplIiwiZGlzY291bnRfYW1vdW50IiwiaW5jbHVkZWRfaXRlbXMiLCJpbmNsdWRlZF9pdGVtc18yIiwiYnVuZGxlX2lkIiwiY291cG9uIiwib3JpZ2luYWxfcHJpY2UiLCJkaXNjb3VudCIsInZhbCIsImF0dHIiLCJkcHJpY2UiLCJkb2N1bWVudCIsImdldEVsZW1lbnRCeUlkIiwiaW5uZXJIVE1MIiwib2dwcmljZSIsIm9nY2hhbmdlIiwiaW5jbHVkZWdyb3VwIiwiaW5jbHVkZWdyb3VwXzIiLCJsaW5rc0NvbnRhaW5lciIsImFmZmlybVVwZGF0ZTEiLCJhZmZpcm0iLCJ1aSIsInJlZnJlc2giLCJvZ2RpZmYiLCJvcHRhZGRvbiIsImluY2x1ZGVkX2l0ZW1zXzMiLCJpbmNsdWRlZ3JvdXBfMyIsImFmZmlybVVwZGF0ZTIiLCJhZmZpcm1VcGRhdGUzIiwiZnJlZXBpbGxvd3MiLCJkZWFsMXZhbHVlIiwicHByaWNlIiwiYWZmaXJtVXBkYXRlNCJdLCJtYXBwaW5ncyI6IjtBQUFBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOzs7QUFHQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0Esa0RBQTBDLGdDQUFnQztBQUMxRTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGdFQUF3RCxrQkFBa0I7QUFDMUU7QUFDQSx5REFBaUQsY0FBYztBQUMvRDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FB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QUVPLElBQUliLFdBQVcsSUFBSSxNQUFuQixFQUEyQjtBQUM5QkMsS0FBQyxDQUFDLHFCQUFELENBQUQsQ0FBeUJZLElBQXpCLENBQThCLGVBQTlCLEVBQStDLGdCQUEvQztBQUNILEdBRk0sTUFFQSxJQUFJYixXQUFXLElBQUksTUFBbkIsRUFBMkI7QUFDOUJDLEtBQUMsQ0FBQyxxQkFBRCxDQUFELENBQXlCWSxJQUF6QixDQUE4QixlQUE5QixFQUErQyxnQkFBL0M7QUFDSCxHQUZNLE1BRUEsSUFBSWIsV0FBVyxHQUFHLE1BQWxCLEVBQTBCO0FBQzdCQyxLQUFDLENBQUMscUJBQUQsQ0FBRCxDQUF5QlksSUFBekIsQ0FBOEIsZUFBOUIsRUFBK0MsZ0JBQS9DO0FBQ0g7O0FBQ0RXLFFBQU0sQ0FBQ0MsRUFBUCxDQUFVQyxPQUFWO0FBQ0gsQyIsImZpbGUiOiJnaG9zdGJlZC1idW5kbGVzLmpzIiwic291cmNlc0NvbnRlbnQiOlsiIFx0Ly8gVGhlIG1vZHVsZSBjYWNoZVxuIFx0dmFyIGluc3RhbGxlZE1vZHVsZXMgPSB7fTtcblxuIFx0Ly8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbiBcdGZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblxuIFx0XHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcbiBcdFx0aWYoaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0pIHtcbiBcdFx0XHRyZXR1cm4gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0uZXhwb3J0cztcbiBcdFx0fVxuIFx0XHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuIFx0XHR2YXIgbW9kdWxlID0gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0gPSB7XG4gXHRcdFx0aTogbW9kdWxlSWQsXG4gXHRcdFx0bDogZmFsc2UsXG4gXHRcdFx0ZXhwb3J0czoge31cbiBcdFx0fTtcblxuIFx0XHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cbiBcdFx0bW9kdWxlc1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cbiBcdFx0Ly8gRmxhZyB0aGUgbW9kdWxlIGFzIGxvYWRlZFxuIFx0XHRtb2R1bGUubCA9IHRydWU7XG5cbiBcdFx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcbiBcdFx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xuIFx0fVxuXG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBtb2R1bGVzO1xuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZSBjYWNoZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5jID0gaW5zdGFsbGVkTW9kdWxlcztcblxuIFx0Ly8gZGVmaW5lIGdldHRlciBmdW5jdGlvbiBmb3IgaGFybW9ueSBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSBmdW5jdGlvbihleHBvcnRzLCBuYW1lLCBnZXR0ZXIpIHtcbiBcdFx0aWYoIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBuYW1lKSkge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBuYW1lLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZ2V0dGVyIH0pO1xuIFx0XHR9XG4gXHR9O1xuXG4gXHQvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSBmdW5jdGlvbihleHBvcnRzKSB7XG4gXHRcdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuIFx0XHR9XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG4gXHR9O1xuXG4gXHQvLyBjcmVhdGUgYSBmYWtlIG5hbWVzcGFjZSBvYmplY3RcbiBcdC8vIG1vZGUgJiAxOiB2YWx1ZSBpcyBhIG1vZHVsZSBpZCwgcmVxdWlyZSBpdFxuIFx0Ly8gbW9kZSAmIDI6IG1lcmdlIGFsbCBwcm9wZXJ0aWVzIG9mIHZhbHVlIGludG8gdGhlIG5zXG4gXHQvLyBtb2RlICYgNDogcmV0dXJuIHZhbHVlIHdoZW4gYWxyZWFkeSBucyBvYmplY3RcbiBcdC8vIG1vZGUgJiA4fDE6IGJlaGF2ZSBsaWtlIHJlcXVpcmVcbiBcdF9fd2VicGFja19yZXF1aXJlX18udCA9IGZ1bmN0aW9uKHZhbHVlLCBtb2RlKSB7XG4gXHRcdGlmKG1vZGUgJiAxKSB2YWx1ZSA9IF9fd2VicGFja19yZXF1aXJlX18odmFsdWUpO1xuIFx0XHRpZihtb2RlICYgOCkgcmV0dXJuIHZhbHVlO1xuIFx0XHRpZigobW9kZSAmIDQpICYmIHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgdmFsdWUgJiYgdmFsdWUuX19lc01vZHVsZSkgcmV0dXJuIHZhbHVlO1xuIFx0XHR2YXIgbnMgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIobnMpO1xuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkobnMsICdkZWZhdWx0JywgeyBlbnVtZXJhYmxlOiB0cnVlLCB2YWx1ZTogdmFsdWUgfSk7XG4gXHRcdGlmKG1vZGUgJiAyICYmIHR5cGVvZiB2YWx1ZSAhPSAnc3RyaW5nJykgZm9yKHZhciBrZXkgaW4gdmFsdWUpIF9fd2VicGFja19yZXF1aXJlX18uZChucywga2V5LCBmdW5jdGlvbihrZXkpIHsgcmV0dXJuIHZhbHVlW2tleV07IH0uYmluZChudWxsLCBrZXkpKTtcbiBcdFx0cmV0dXJuIG5zO1xuIFx0fTtcblxuIFx0Ly8gZ2V0RGVmYXVsdEV4cG9ydCBmdW5jdGlvbiBmb3IgY29tcGF0aWJpbGl0eSB3aXRoIG5vbi1oYXJtb255IG1vZHVsZXNcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubiA9IGZ1bmN0aW9uKG1vZHVsZSkge1xuIFx0XHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cbiBcdFx0XHRmdW5jdGlvbiBnZXREZWZhdWx0KCkgeyByZXR1cm4gbW9kdWxlWydkZWZhdWx0J107IH0gOlxuIFx0XHRcdGZ1bmN0aW9uIGdldE1vZHVsZUV4cG9ydHMoKSB7IHJldHVybiBtb2R1bGU7IH07XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18uZChnZXR0ZXIsICdhJywgZ2V0dGVyKTtcbiBcdFx0cmV0dXJuIGdldHRlcjtcbiBcdH07XG5cbiBcdC8vIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbFxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5vID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0eSkgeyByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iamVjdCwgcHJvcGVydHkpOyB9O1xuXG4gXHQvLyBfX3dlYnBhY2tfcHVibGljX3BhdGhfX1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjtcblxuXG4gXHQvLyBMb2FkIGVudHJ5IG1vZHVsZSBhbmQgcmV0dXJuIGV4cG9ydHNcbiBcdHJldHVybiBfX3dlYnBhY2tfcmVxdWlyZV9fKF9fd2VicGFja19yZXF1aXJlX18ucyA9IDgpO1xuIiwiLy9sdXhlICsgYWRqdXN0YWJsZVxyXG52YXIgdG90YWxQcmljZTEgPSAnJztcclxudmFyIHRvdGFsUHJpY2UyID0gJyc7XHJcbnZhciB0b3RhbFByaWNlMyA9ICcnO1xyXG52YXIgdG90YWxQcmljZTQgPSAnJztcclxuXHJcblxyXG4kKCcjYWRqdXN0YWJsZV9iYXNlX2NvbWJvJykub24oXCJjbGljayBjaGFuZ2VcIiwgZnVuY3Rpb24oKXtcclxuXHJcbiAgICB2YXIgbmV3X3ByaWNlID0gMDtcclxuICAgIHZhciBtYXR0cmVzc19zaXplID0gXCJcIjtcclxuICAgIHZhciBkaXNjb3VudF9hbW91bnQgPSBcIlwiO1xyXG4gICAgdmFyIGluY2x1ZGVkX2l0ZW1zID0gXCJcIjtcclxuICAgIHZhciBpbmNsdWRlZF9pdGVtc18yID0gXCJcIjtcclxuICAgIHZhciBidW5kbGVfaWQgPSBcIlwiO1xyXG4gICAgdmFyIGNvdXBvbiA9ICcnO1xyXG4gICAgdmFyIG9yaWdpbmFsX3ByaWNlID0gMCA7XHJcbiAgICB2YXIgZGlzY291bnQgPSAwIDtcclxuXHJcblxyXG4gICAgLy9jaG9vc2UgYnVuZGxlIHNpemVzXHJcbiAgICBpZiAoJCgnLm1hdHRyZXNzLXNpemUtbGEnKS52YWwoKSA9PSAneGxtYXQnKSB7XHJcbiAgICAgICAgb3JpZ2luYWxfcHJpY2UgPSAyMTQ5OyAvLyBvcmlnaW5hbCBwcmljZVxyXG4gICAgICAgIG1hdHRyZXNzX3NpemUgPSBcInR3aW4geGwgc2l6ZVwiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zID0gXCJHaG9zdEJlZCBMdXhlIFR3aW4gWEwgTWF0dHJlc3NcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtc18yID0gXCJBIG1hdGNoaW5nwqBmdWxseSBhZGp1c3RhYmxlLCB3aXJlbGVzcyByZW1vdGUtY29udHJvbGxlZCBCZWQgQmFzZSBcIjtcclxuICAgICAgICBkaXNjb3VudF9hbW91bnQgPSBcIiQzOTkuNTBcIjtcclxuICAgICAgICBkaXNjb3VudCA9IDM5OTtcclxuICAgICAgICBidW5kbGVfaWQgPSAyNDk7IC8vIGJ1bmRsZSBwcm9kdWN0XHJcblxyXG5cclxuICAgICAgICBjb3Vwb24gPSBcIkxUTEFUV0lOWExcIjsgLy8gY291cG9uIGNvZGVcclxuICAgICAgICAkKFwiI2x1eGUtb3ItZmxleHNcIikuYXR0cihcInNyY3NldFwiLCBcIi9kaXN0L2ltYWdlcy9UaGVfbHV4ZV9hZGp1c3RhYmxlX2Jhc2VfY29tYm9fdjIud2VicFwiKTtcclxuICAgICAgICAkKFwiI2x1eGUtb3ItZmxleFwiKS5hdHRyKFwic3JjXCIsIFwiL2Rpc3QvaW1hZ2VzL1RoZV9sdXhlX2FkanVzdGFibGVfYmFzZV9jb21ib192Mi5qcGdcIik7XHJcblxyXG4gICAgfSBlbHNlIGlmICgkKCcubWF0dHJlc3Mtc2l6ZS1sYScpLnZhbCgpID09ICdxbm5tYXQnKSB7XHJcbiAgICAgICAgb3JpZ2luYWxfcHJpY2UgPSAyNTc0OyAvLyBvcmlnaW5hbCBwcmljZVxyXG4gICAgICAgIG1hdHRyZXNzX3NpemUgPSBcInF1ZWVuIHNpemVcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtcyA9IFwiR2hvc3RCZWQgTHV4ZSBRdWVlbiBNYXR0cmVzc1wiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIkEgbWF0Y2hpbmfCoGZ1bGx5IGFkanVzdGFibGUsIHdpcmVsZXNzIHJlbW90ZS1jb250cm9sbGVkIEJlZCBCYXNlIFwiO1xyXG4gICAgICAgIGRpc2NvdW50X2Ftb3VudCA9IFwiJDQ5OS41MFwiO1xyXG4gICAgICAgIGRpc2NvdW50ID0gNDk5O1xyXG4gICAgICAgIGJ1bmRsZV9pZCA9IDI1MTsgLy8gYnVuZGxlIHByb2R1Y3RcclxuXHJcblxyXG4gICAgICAgIGNvdXBvbiA9IFwiTFRMQVFVRUVOXCI7IC8vIGNvdXBvbiBjb2RlXHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXhzXCIpLmF0dHIoXCJzcmNzZXRcIiwgXCIvZGlzdC9pbWFnZXMvVGhlX2x1eGVfYWRqdXN0YWJsZV9iYXNlX2NvbWJvX3YyLndlYnBcIik7XHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXhcIikuYXR0cihcInNyY1wiLCBcIi9kaXN0L2ltYWdlcy9UaGVfbHV4ZV9hZGp1c3RhYmxlX2Jhc2VfY29tYm9fdjIuanBnXCIpO1xyXG5cclxuICAgIH0gZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtbGEnKS52YWwoKSA9PSAna25nbWF0Jykge1xyXG4gICAgICAgIG9yaWdpbmFsX3ByaWNlID0gMzQ4MztcclxuICAgICAgICBtYXR0cmVzc19zaXplID0gXCJraW5nIHNpemVcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtcyA9IFwiR2hvc3RCZWQgTHV4ZSBLaW5nIE1hdHRyZXNzXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXNfMiA9IFwiQSBtYXRjaGluZ8KgZnVsbHkgYWRqdXN0YWJsZSwgd2lyZWxlc3MgcmVtb3RlLWNvbnRyb2xsZWQgQmVkIEJhc2UgXCI7XHJcbiAgICAgICAgZGlzY291bnRfYW1vdW50ID0gXCIkNzk5XCI7XHJcbiAgICAgICAgZGlzY291bnQgPSA3OTk7XHJcbiAgICAgICAgYnVuZGxlX2lkID0gMjUzOyAvLyBidW5kbGUgcHJvZHVjdFxyXG5cclxuXHJcbiAgICAgICAgY291cG9uID0gXCJMVExBS0lOR1wiOyAvLyBjb3Vwb24gY29kZVxyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4c1wiKS5hdHRyKFwic3Jjc2V0XCIsIFwiL2Rpc3QvaW1hZ2VzL1RoZV9sdXhlX2FkanVzdGFibGVfYmFzZV9jb21ib192Mi53ZWJwXCIpO1xyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4XCIpLmF0dHIoXCJzcmNcIiwgXCIvZGlzdC9pbWFnZXMvVGhlX2x1eGVfYWRqdXN0YWJsZV9iYXNlX2NvbWJvX3YyLmpwZ1wiKTtcclxuXHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWxhJykudmFsKCkgPT0gJ3NwbHRraW5nJykge1xyXG4gICAgICAgIG9yaWdpbmFsX3ByaWNlID0gNDI5ODtcclxuICAgICAgICBtYXR0cmVzc19zaXplID0gXCJzcGxpdCBraW5nIHNpemVcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtcyA9IFwiMiBHaG9zdEJlZCBMdXhlIFR3aW4gWEwgTWF0dHJlc3Nlc1wiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIjIgVHdpbiBYTCBtYXRjaGluZ8KgZnVsbHkgYWRqdXN0YWJsZSwgd2lyZWxlc3MgcmVtb3RlLWNvbnRyb2xsZWQgYmVkIGJhc2VcIjtcclxuICAgICAgICBkaXNjb3VudF9hbW91bnQgPSBcIiQ3OTlcIjtcclxuICAgICAgICBkaXNjb3VudCA9IDc5OTtcclxuICAgICAgICBidW5kbGVfaWQgPSAyNTQ7IC8vIGJ1bmRsZSBwcm9kdWN0XHJcblxyXG5cclxuICAgICAgICBjb3Vwb24gPSBcIkxUTEFTUExJVEtJTkdcIjsgLy8gY291cG9uIGNvZGVcclxuICAgICAgICAkKFwiI2x1eGUtb3ItZmxleHNcIikuYXR0cihcInNyY3NldFwiLCBcIi9kaXN0L2ltYWdlcy9UaGVfbHV4ZV9hZGp1c3RhYmxlX2Jhc2VfY29tYm9fdjIud2VicFwiKTtcclxuICAgICAgICAkKFwiI2x1eGUtb3ItZmxleFwiKS5hdHRyKFwic3JjXCIsIFwiL2Rpc3QvaW1hZ2VzL1RoZV9sdXhlX2FkanVzdGFibGVfYmFzZV9jb21ib192Mi5qcGdcIik7XHJcblxyXG4gICAgICAgICAgICAvL2hlcmUgc3RhcnRzIHRoZSBmbGV4IG9wdGlvbnNcclxuICAgIH0gZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtbGEnKS52YWwoKSA9PSAneGxtYXQtZmxleCcpIHtcclxuICAgICAgICBvcmlnaW5hbF9wcmljZSA9IDIwNDk7IC8vIG9yaWdpbmFsIHByaWNlXHJcbiAgICAgICAgbWF0dHJlc3Nfc2l6ZSA9IFwidHdpbiB4bCBzaXplXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXMgPSBcIkdob3N0QmVkIEZsZXggVHdpbiBYTCBNYXR0cmVzc1wiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIkEgbWF0Y2hpbmfCoGZ1bGx5IGFkanVzdGFibGUsIHdpcmVsZXNzIHJlbW90ZS1jb250cm9sbGVkIEJlZCBCYXNlIFwiO1xyXG4gICAgICAgIGRpc2NvdW50X2Ftb3VudCA9IFwiJDM5OS41MFwiO1xyXG4gICAgICAgIGRpc2NvdW50ID0zOTk7XHJcbiAgICAgICAgYnVuZGxlX2lkID0gMjU1OyAvLyBidW5kbGUgcHJvZHVjdFxyXG5cclxuXHJcbiAgICAgICAgY291cG9uID0gXCJMVEZBVFdJTlhMXCI7IC8vIGNvdXBvbiBjb2RlXHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXhzXCIpLmF0dHIoXCJzcmNzZXRcIiwgXCIvZGlzdC9pbWFnZXMvRmxleC1IZXJvLUltYWdlcy12My53ZWJwXCIpO1xyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4XCIpLmF0dHIoXCJzcmNcIiwgXCIvZGlzdC9pbWFnZXMvRmxleC1IZXJvLUltYWdlcy12My5qcGdcIik7XHJcblxyXG4gICAgfSBlbHNlIGlmICgkKCcubWF0dHJlc3Mtc2l6ZS1sYScpLnZhbCgpID09ICdxbm5tYXQtZmxleCcpIHtcclxuICAgICAgICBvcmlnaW5hbF9wcmljZSA9IDI0ODQ7IC8vIG9yaWdpbmFsIHByaWNlXHJcbiAgICAgICAgbWF0dHJlc3Nfc2l6ZSA9IFwicXVlZW4gc2l6ZVwiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zID0gXCJHaG9zdEJlZCBGbGV4IFF1ZWVuIE1hdHRyZXNzXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXNfMiA9IFwiQSBtYXRjaGluZ8KgZnVsbHkgYWRqdXN0YWJsZSwgd2lyZWxlc3MgcmVtb3RlLWNvbnRyb2xsZWQgQmVkIEJhc2UgXCI7XHJcbiAgICAgICAgZGlzY291bnRfYW1vdW50ID0gXCIkNDk5LjUwXCI7XHJcbiAgICAgICAgZGlzY291bnQgPSA0OTk7XHJcbiAgICAgICAgYnVuZGxlX2lkID0gMjU3OyAvLyBidW5kbGUgcHJvZHVjdFxyXG5cclxuXHJcbiAgICAgICAgY291cG9uID0gXCJMVEZBUVVFRU5cIjsgLy8gY291cG9uIGNvZGVcclxuICAgICAgICAkKFwiI2x1eGUtb3ItZmxleHNcIikuYXR0cihcInNyY3NldFwiLCBcIi9kaXN0L2ltYWdlcy9GbGV4LUhlcm8tSW1hZ2VzLXYzLndlYnBcIik7XHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXhcIikuYXR0cihcInNyY1wiLCBcIi9kaXN0L2ltYWdlcy9GbGV4LUhlcm8tSW1hZ2VzLXYzLmpwZ1wiKTtcclxuXHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWxhJykudmFsKCkgPT0gJ2tuZ21hdC1mbGV4Jykge1xyXG4gICAgICAgIG9yaWdpbmFsX3ByaWNlID0gMzM4MztcclxuICAgICAgICBtYXR0cmVzc19zaXplID0gXCJraW5nIHNpemVcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtcyA9IFwiR2hvc3RCZWQgRmxleCBLaW5nIE1hdHRyZXNzXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXNfMiA9IFwiQSBtYXRjaGluZ8KgZnVsbHkgYWRqdXN0YWJsZSwgd2lyZWxlc3MgcmVtb3RlLWNvbnRyb2xsZWQgQmVkIEJhc2UgXCI7XHJcbiAgICAgICAgZGlzY291bnRfYW1vdW50ID0gXCIkNzk5XCI7XHJcbiAgICAgICAgZGlzY291bnQgPSA3OTk7XHJcbiAgICAgICAgYnVuZGxlX2lkID0gMjU4OyAvLyBidW5kbGUgcHJvZHVjdFxyXG5cclxuXHJcbiAgICAgICAgY291cG9uID0gXCJMVEZBS0lOR1wiOyAvLyBjb3Vwb24gY29kZVxyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4c1wiKS5hdHRyKFwic3Jjc2V0XCIsIFwiL2Rpc3QvaW1hZ2VzL0ZsZXgtSGVyby1JbWFnZXMtdjMud2VicFwiKTtcclxuICAgICAgICAkKFwiI2x1eGUtb3ItZmxleFwiKS5hdHRyKFwic3JjXCIsIFwiL2Rpc3QvaW1hZ2VzL0ZsZXgtSGVyby1JbWFnZXMtdjMuanBnXCIpO1xyXG5cclxuICAgIH0gZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtbGEnKS52YWwoKSA9PSAnc3BsdGtpbmctZmxleCcpIHtcclxuICAgICAgICBvcmlnaW5hbF9wcmljZSA9IDQwOTg7XHJcbiAgICAgICAgbWF0dHJlc3Nfc2l6ZSA9IFwic3BsaXQga2luZyBzaXplXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXMgPSBcIjIgR2hvc3RCZWQgRmxleCBUd2luIFhMIE1hdHRyZXNzZXNcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtc18yID0gXCIyIFR3aW4gWEwgbWF0Y2hpbmfCoGZ1bGx5IGFkanVzdGFibGUsIHdpcmVsZXNzIHJlbW90ZS1jb250cm9sbGVkIGJlZCBiYXNlXCI7XHJcbiAgICAgICAgZGlzY291bnRfYW1vdW50ID0gXCIkNzk5XCI7XHJcbiAgICAgICAgZGlzY291bnQgPSA3OTk7XHJcbiAgICAgICAgYnVuZGxlX2lkID0gMjU5OyAvLyBidW5kbGUgcHJvZHVjdFxyXG5cclxuXHJcbiAgICAgICAgY291cG9uID0gXCJMVEZBU1BMSVRLSU5HXCI7IC8vIGNvdXBvbiBjb2RlXHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXhzXCIpLmF0dHIoXCJzcmNzZXRcIiwgXCIvZGlzdC9pbWFnZXMvRmxleC1IZXJvLUltYWdlcy12My53ZWJwXCIpO1xyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4XCIpLmF0dHIoXCJzcmNcIiwgXCIvZGlzdC9pbWFnZXMvRmxleC1IZXJvLUltYWdlcy12My5qcGdcIik7XHJcbiAgICB9XHJcblxyXG4gICAgbmV3X3ByaWNlID0gb3JpZ2luYWxfcHJpY2UgLSBkaXNjb3VudDtcclxuICAgIHRvdGFsUHJpY2UxID0gbmV3X3ByaWNlO1xyXG5cclxuICAgIGRpc2NvdW50X2Ftb3VudCA9IFwiJFwiICsgZGlzY291bnQgO1xyXG5cclxuICAgIHZhciBkcHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHByaWNlXzEnKTtcclxuICAgIGRwcmljZS5pbm5lckhUTUwgPSBcIiRcIiArIG5ld19wcmljZTtcclxuXHJcbiAgICB2YXIgb2dwcmljZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvZ3ByaWNlXzEnKTtcclxuICAgIHZhciBvZ2NoYW5nZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvZ2NoYW5nZV8xJyk7XHJcbiAgICBvZ3ByaWNlLmlubmVySFRNTCA9IFwiJFwiICsgb3JpZ2luYWxfcHJpY2U7XHJcbiAgICBvZ2NoYW5nZS5pbm5lckhUTUwgPSBcIigkXCIgKyAob3JpZ2luYWxfcHJpY2UgLSBuZXdfcHJpY2UpICsgXCIgT0ZGKVwiO1xyXG5cclxuICAgIC8vdmFyIGRzaXplID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RzaXplMScpO1xyXG4gICAgLy8gZHNpemUuaW5uZXJIVE1MID0gbWF0dHJlc3Nfc2l6ZTtcclxuXHJcbiAgICB2YXIgaW5jbHVkZWdyb3VwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1saW5lLXAtbGEnKTtcclxuICAgIGluY2x1ZGVncm91cC5pbm5lckhUTUwgPSBpbmNsdWRlZF9pdGVtcztcclxuXHJcbiAgICB2YXIgaW5jbHVkZWdyb3VwXzIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWxpbmUtcC1sYV8yJyk7XHJcbiAgICBpbmNsdWRlZ3JvdXBfMi5pbm5lckhUTUwgPSBpbmNsdWRlZF9pdGVtc18yO1xyXG5cclxuICAgIC8vIHZhciBkaXNjcmF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNjcmF0ZTEnKTtcclxuICAgIC8vIGRpc2NyYXRlLmlubmVySFRNTCA9IGRpc2NvdW50X2Ftb3VudDtcclxuXHJcbiAgICB2YXIgbGlua3NDb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImxpbmtzQ29udGFpbmVyXzFcIik7XHJcbiAgICBsaW5rc0NvbnRhaW5lci5pbm5lckhUTUwgPSBcIjxhIGhyZWY9XFxcIi9jaGVja291dC8/ZmlsbF9jYXJ0PVwiICsgYnVuZGxlX2lkICsgXCImYXBwbHlfY291cG9uPVwiICsgY291cG9uICsgXCJcXFwiIHN0eWxlPVxcXCJ0ZXh0LWRlY29yYXRpb246bm9uZTtcXFwiPjxzcGFuIGNsYXNzPVxcXCJjdXN0b20tY2FydC1zaG9wXFxcIj5CdXkgTm93PC9zcGFuPjwvYT5cIjtcclxuICAgIGFmZmlybVVwZGF0ZTEoKTtcclxufSk7XHJcblxyXG5cclxuZnVuY3Rpb24gYWZmaXJtVXBkYXRlMSgpIHtcclxuXHJcbiAgICAkKFwiI2FmZmlybS1hcy1sb3ctYXMtMVwiKS5hdHRyKFwiZGF0YS1hbW91bnRcIiwgdG90YWxQcmljZTEgKyBcIjAwXCIpO1xyXG5cclxuICAgIGlmICh0b3RhbFByaWNlMSA8PSAnMTAwMCcpIHtcclxuICAgICAgICAkKFwiI2FmZmlybS1hcy1sb3ctYXMtMVwiKS5hdHRyKFwiZGF0YS1wcm9tby1pZFwiLCBcInByb21vX3NldF9wcV8xXCIpO1xyXG4gICAgfSBlbHNlIGlmICh0b3RhbFByaWNlMSA8PSAnMTUwMCcpIHtcclxuICAgICAgICAkKFwiI2FmZmlybS1hcy1sb3ctYXMtMVwiKS5hdHRyKFwiZGF0YS1wcm9tby1pZFwiLCBcInByb21vX3NldF9wcV8yXCIpO1xyXG4gICAgfSBlbHNlIGlmICh0b3RhbFByaWNlMSA8PSAnMjQ1MCcpIHtcclxuICAgICAgICAkKFwiI2FmZmlybS1hcy1sb3ctYXMtMVwiKS5hdHRyKFwiZGF0YS1wcm9tby1pZFwiLCBcInByb21vX3NldF9wcV8zXCIpO1xyXG4gICAgfSBlbHNlIGlmICh0b3RhbFByaWNlMSA+ICcyNDUxJykge1xyXG4gICAgICAgICQoXCIjYWZmaXJtLWFzLWxvdy1hcy0xXCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsIFwicHJvbW9fc2V0X3BxXzRcIik7XHJcbiAgICB9XHJcbiAgICBhZmZpcm0udWkucmVmcmVzaCgpO1xyXG59XHJcblxyXG4vL1RoZSBIZWFkLXRvLVRvZSBMdXhlIEJ1bmRsZVxyXG4kKCcjaGVhZF90b190b2VfYnVuZGxlJykub24oXCJjbGljayBjaGFuZ2VcIiwgZnVuY3Rpb24oKXtcclxuXHJcbiAgICB2YXIgbmV3X3ByaWNlID0gMjg5ODtcclxuICAgIHZhciBvZ2RpZmYgPSBcIlwiO1xyXG4gICAgdmFyIG1hdHRyZXNzX3NpemUgPSBcIlwiO1xyXG4gICAgdmFyIGRpc2NvdW50X2Ftb3VudCA9IFwiJDM1MFwiO1xyXG4gICAgdmFyIGluY2x1ZGVkX2l0ZW1zID0gXCJcIjtcclxuICAgIHZhciBpbmNsdWRlZF9pdGVtc18yID0gXCJcIjtcclxuICAgIHZhciBidW5kbGVfaWQgPSBcIlwiO1xyXG4gICAgdmFyIGNvdXBvbiA9ICcnO1xyXG4gICAgdmFyIG9wdGFkZG9uID0gJyc7XHJcbiAgICB2YXIgZGlzY291bnQgPScnO1xyXG5cclxuXHJcbiAgICAvL2Nob29zZSBidW5kbGUgc2l6ZXNcclxuICAgIGlmICgkKCcubWF0dHJlc3Mtc2l6ZS1odHRiJykudmFsKCkgPT0gJ3hsbWF0Jykge1xyXG4gICAgICAgIG9yaWdpbmFsX3ByaWNlID0gMjQ1OTsgLy8gb3JpZ2luYWwgcHJpY2VcclxuICAgICAgICBtYXR0cmVzc19zaXplID0gXCJ0d2luIHhsIHNpemVcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtcyA9IFwiR2hvc3RCZWQgTHV4ZSBUd2luIFhMIE1hdHRyZXNzXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXNfMiA9IFwiQSBmdWxseSBhZGp1c3RhYmxlLCB3aXJlbGVzcyByZW1vdGUtY29udHJvbGxlZCBiZWQgYmFzZVwiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zXzMgPSBcIjEgQ29vbGluZyBHaG9zdFBpbGxvd3NcIjtcclxuICAgICAgICBkaXNjb3VudCA9IDI0MDtcclxuXHJcbiAgICAgICAgYnVuZGxlX2lkID0gMjM5OyAvLyBidW5kbGUgcHJvZHVjdFxyXG4gICAgICAvL1xyXG5cclxuICAgICAgICBjb3Vwb24gPSBcImx1eGVidW5kbGV4bFwiOyAvLyBjb3Vwb24gY29kZVxyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4MnNcIikuYXR0cihcInNyY3NldFwiLCBcIi9kaXN0L2ltYWdlcy9sdXhlLWhlYWQtdG8tdG9lLWdob3N0YmVkLWJ1bmRsZS0xLndlYnBcIik7XHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXgyXCIpLmF0dHIoXCJzcmNcIiwgXCIvZGlzdC9pbWFnZXMvbHV4ZS1oZWFkLXRvLXRvZS1naG9zdGJlZC1idW5kbGUtMS5qcGdcIik7XHJcblxyXG4gICAgfSBlbHNlIGlmICgkKCcubWF0dHJlc3Mtc2l6ZS1odHRiJykudmFsKCkgPT0gJ3Fubm1hdCcpIHtcclxuICAgICAgICBvcmlnaW5hbF9wcmljZSA9IDI5Mjk7IC8vIG9yaWdpbmFsIHByaWNlXHJcbiAgICAgICAgbWF0dHJlc3Nfc2l6ZSA9IFwicXVlZW4gc2l6ZVwiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zID0gXCJHaG9zdEJlZCBMdXhlIFF1ZWVuIE1hdHRyZXNzXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXNfMiA9IFwiQSBmdWxseSBhZGp1c3RhYmxlLCB3aXJlbGVzcyByZW1vdGUtY29udHJvbGxlZCBiZWQgYmFzZVwiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zXzMgPSBcIjIgQ29vbGluZyBHaG9zdFBpbGxvd3NcIjtcclxuICAgICAgICBkaXNjb3VudCA9IDQyNTtcclxuXHJcbiAgICAgICAgYnVuZGxlX2lkID0gMjQxOyAvLyBidW5kbGUgcHJvZHVjdFxyXG4gICAgICAvL1xyXG5cclxuICAgICAgICBjb3Vwb24gPSBcImx1eGVidW5kbGVxblwiOyAvLyBjb3Vwb24gY29kZVxyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4MnNcIikuYXR0cihcInNyY3NldFwiLCBcIi9kaXN0L2ltYWdlcy9sdXhlLWhlYWQtdG8tdG9lLWdob3N0YmVkLWJ1bmRsZS0xLndlYnBcIik7XHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXgyXCIpLmF0dHIoXCJzcmNcIiwgXCIvZGlzdC9pbWFnZXMvbHV4ZS1oZWFkLXRvLXRvZS1naG9zdGJlZC1idW5kbGUtMS5qcGdcIik7XHJcblxyXG4gICAgfSBlbHNlIGlmICgkKCcubWF0dHJlc3Mtc2l6ZS1odHRiJykudmFsKCkgPT0gJ2tuZ21hdCcpIHtcclxuICAgICAgICBvcmlnaW5hbF9wcmljZSA9IDM4ODg7XHJcbiAgICAgICAgbWF0dHJlc3Nfc2l6ZSA9IFwia2luZyBzaXplXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXMgPSBcIkdob3N0QmVkIEx1eGUgS2luZyBNYXR0cmVzc1wiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIkEgZnVsbHkgYWRqdXN0YWJsZSwgd2lyZWxlc3MgcmVtb3RlLWNvbnRyb2xsZWQgYmVkIGJhc2VcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtc18zID0gXCIyIENvb2xpbmcgR2hvc3RQaWxsb3dzXCI7XHJcbiAgICAgICAgZGlzY291bnQgPSA0ODA7XHJcblxyXG4gICAgICAgIGJ1bmRsZV9pZCA9IDI0MjsgLy8gYnVuZGxlIHByb2R1Y3RcclxuICAgICAgLy9cclxuXHJcbiAgICAgICAgY291cG9uID0gXCJsdXhlYnVuZGxla2dcIjsgLy8gY291cG9uIGNvZGVcclxuICAgICAgICAkKFwiI2x1eGUtb3ItZmxleDJzXCIpLmF0dHIoXCJzcmNzZXRcIiwgXCIvZGlzdC9pbWFnZXMvbHV4ZS1oZWFkLXRvLXRvZS1naG9zdGJlZC1idW5kbGUtMS53ZWJwXCIpO1xyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4MlwiKS5hdHRyKFwic3JjXCIsIFwiL2Rpc3QvaW1hZ2VzL2x1eGUtaGVhZC10by10b2UtZ2hvc3RiZWQtYnVuZGxlLTEuanBnXCIpO1xyXG5cclxuICAgIH0gZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtaHR0YicpLnZhbCgpID09ICdzcGx0a2luZycpIHtcclxuICAgICAgICBvcmlnaW5hbF9wcmljZSA9IDQ3MDM7XHJcbiAgICAgICAgbWF0dHJlc3Nfc2l6ZSA9IFwic3BsaXQga2luZyBzaXplXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXMgPSBcIjIgR2hvc3RCZWQgTHV4ZSBUd2luIFhMIE1hdHRyZXNzZXNcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtc18yID0gXCIyIFR3aW4gWEwgZnVsbHkgYWRqdXN0YWJsZSwgd2lyZWxlc3MgcmVtb3RlLWNvbnRyb2xsZWQgYmVkIGJhc2VcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtc18zID0gXCIyIENvb2xpbmcgR2hvc3RQaWxsb3dzXCI7XHJcbiAgICAgICAgZGlzY291bnQgPSA1MzA7XHJcblxyXG4gICAgICAgIGJ1bmRsZV9pZCA9IDI0MzsgLy8gYnVuZGxlIHByb2R1Y3RcclxuICAgICAgLy9cclxuXHJcbiAgICAgICAgY291cG9uID0gXCJsdXhlYnVuZGxlc2tcIjsgLy8gY291cG9uIGNvZGVcclxuICAgICAgICAkKFwiI2x1eGUtb3ItZmxleDJzXCIpLmF0dHIoXCJzcmNzZXRcIiwgXCIvZGlzdC9pbWFnZXMvbHV4ZS1oZWFkLXRvLXRvZS1naG9zdGJlZC1idW5kbGUtMS53ZWJwXCIpO1xyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4MlwiKS5hdHRyKFwic3JjXCIsIFwiL2Rpc3QvaW1hZ2VzL2x1eGUtaGVhZC10by10b2UtZ2hvc3RiZWQtYnVuZGxlLTEuanBnXCIpO1xyXG5cclxuICAgIH1cclxuICAgICAvL2ZsZXggb3B0aW9uc1xyXG4gICAgZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtaHR0YicpLnZhbCgpID09ICd4bG1hdC1mbGV4Jykge1xyXG4gICAgICAgIGRpc2NvdW50ID0gMjQwO1xyXG4gICAgICAgIG9yaWdpbmFsX3ByaWNlID0gMjM1OTsgLy8gb3JpZ2luYWwgcHJpY2VcclxuICAgICAgICBtYXR0cmVzc19zaXplID0gXCJ0d2luIHhsIHNpemVcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtcyA9IFwiR2hvc3RCZWQgRmxleCBUd2luIFhMIE1hdHRyZXNzXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXNfMiA9IFwiQSBmdWxseSBhZGp1c3RhYmxlLCB3aXJlbGVzcyByZW1vdGUtY29udHJvbGxlZCBiZWQgYmFzZVwiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zXzMgPSBcIjEgQ29vbGluZyBHaG9zdFBpbGxvd3NcIjtcclxuXHJcbiAgICAgICAgYnVuZGxlX2lkID0gMjQ0OyAvLyBidW5kbGUgcHJvZHVjdFxyXG4gICAgICAgLy9cclxuXHJcbiAgICAgICAgY291cG9uID0gXCJmbGV4YnVuZGxleGxcIjsgLy8gY291cG9uIGNvZGVcclxuICAgICAgICAkKFwiI2x1eGUtb3ItZmxleDJzXCIpLmF0dHIoXCJzcmNzZXRcIiwgXCIvZGlzdC9pbWFnZXMvbHV4ZS1oZWFkLXRvLXRvZS1naG9zdGJlZC1idW5kbGUud2VicFwiKTtcclxuICAgICAgICAkKFwiI2x1eGUtb3ItZmxleDJcIikuYXR0cihcInNyY1wiLCBcIi9kaXN0L2ltYWdlcy9sdXhlLWhlYWQtdG8tdG9lLWdob3N0YmVkLWJ1bmRsZS5qcGdcIik7XHJcblxyXG4gICAgfSBlbHNlIGlmICgkKCcubWF0dHJlc3Mtc2l6ZS1odHRiJykudmFsKCkgPT0gJ3Fubm1hdC1mbGV4Jykge1xyXG4gICAgICAgIG9yaWdpbmFsX3ByaWNlID0gMjgzOTsgLy8gb3JpZ2luYWwgcHJpY2VcclxuICAgICAgICBkaXNjb3VudCA9IDQyNTtcclxuICAgICAgICBtYXR0cmVzc19zaXplID0gXCJxdWVlbiBzaXplXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXMgPSBcIkdob3N0QmVkIEZsZXggUXVlZW4gTWF0dHJlc3NcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtc18yID0gXCJBIGZ1bGx5IGFkanVzdGFibGUsIHdpcmVsZXNzIHJlbW90ZS1jb250cm9sbGVkIGJlZCBiYXNlXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXNfMyA9IFwiMiBDb29saW5nIEdob3N0UGlsbG93c1wiO1xyXG5cclxuICAgICAgICBidW5kbGVfaWQgPSAyNDY7IC8vIGJ1bmRsZSBwcm9kdWN0XHJcbiAgICAgICAvL1xyXG5cclxuICAgICAgICBjb3Vwb24gPSBcImZsZXhidW5kbGVxblwiOyAvLyBjb3Vwb24gY29kZVxyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4MnNcIikuYXR0cihcInNyY3NldFwiLCBcIi9kaXN0L2ltYWdlcy9sdXhlLWhlYWQtdG8tdG9lLWdob3N0YmVkLWJ1bmRsZS53ZWJwXCIpO1xyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4MlwiKS5hdHRyKFwic3JjXCIsIFwiL2Rpc3QvaW1hZ2VzL2x1eGUtaGVhZC10by10b2UtZ2hvc3RiZWQtYnVuZGxlLmpwZ1wiKTtcclxuXHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWh0dGInKS52YWwoKSA9PSAna25nbWF0LWZsZXgnKSB7XHJcbiAgICAgICAgb3JpZ2luYWxfcHJpY2UgPSAzNzg4O1xyXG4gICAgICAgIG1hdHRyZXNzX3NpemUgPSBcImtpbmcgc2l6ZVwiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zID0gXCJHaG9zdEJlZCBGbGV4IEtpbmcgTWF0dHJlc3NcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtc18yID0gXCJBIGZ1bGx5IGFkanVzdGFibGUsIHdpcmVsZXNzIHJlbW90ZS1jb250cm9sbGVkIGJlZCBiYXNlXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXNfMyA9IFwiMiBDb29saW5nIEdob3N0UGlsbG93c1wiO1xyXG4gICAgICAgIGRpc2NvdW50ID0gNDgwO1xyXG5cclxuICAgICAgICBidW5kbGVfaWQgPSAyNDc7IC8vIGJ1bmRsZSBwcm9kdWN0XHJcbiAgICAgICAvL1xyXG5cclxuICAgICAgICBjb3Vwb24gPSBcImZsZXhidW5kbGVrZ1wiOyAvLyBjb3Vwb24gY29kZVxyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4MnNcIikuYXR0cihcInNyY3NldFwiLCBcIi9kaXN0L2ltYWdlcy9sdXhlLWhlYWQtdG8tdG9lLWdob3N0YmVkLWJ1bmRsZS53ZWJwXCIpO1xyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4MlwiKS5hdHRyKFwic3JjXCIsIFwiL2Rpc3QvaW1hZ2VzL2x1eGUtaGVhZC10by10b2UtZ2hvc3RiZWQtYnVuZGxlLmpwZ1wiKTtcclxuXHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWh0dGInKS52YWwoKSA9PSAnc3BsdGtpbmctZmxleCcpIHtcclxuICAgICAgICBkaXNjb3VudCA9IDUzMDtcclxuICAgICAgICBvcmlnaW5hbF9wcmljZSA9IDQ1MDM7XHJcbiAgICAgICAgbWF0dHJlc3Nfc2l6ZSA9IFwic3BsaXQga2luZyBzaXplXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXMgPSBcIjIgR2hvc3RCZWQgRmxleCBUd2luIFhMIE1hdHRyZXNzZXNcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtc18yID0gXCIyIFR3aW4gWEwgZnVsbHkgYWRqdXN0YWJsZSwgd2lyZWxlc3MgcmVtb3RlLWNvbnRyb2xsZWQgYmVkIGJhc2VcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtc18zID0gXCIyIENvb2xpbmcgR2hvc3RQaWxsb3dzXCI7XHJcblxyXG4gICAgICAgIGJ1bmRsZV9pZCA9IDI0ODsgLy8gYnVuZGxlIHByb2R1Y3RcclxuICAgICAgIC8vXHJcblxyXG4gICAgICAgIGNvdXBvbiA9IFwiZmxleGJ1bmRsZXNrXCI7IC8vIGNvdXBvbiBjb2RlXHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXgyc1wiKS5hdHRyKFwic3Jjc2V0XCIsIFwiL2Rpc3QvaW1hZ2VzL2x1eGUtaGVhZC10by10b2UtZ2hvc3RiZWQtYnVuZGxlLndlYnBcIik7XHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXgyXCIpLmF0dHIoXCJzcmNcIiwgXCIvZGlzdC9pbWFnZXMvbHV4ZS1oZWFkLXRvLXRvZS1naG9zdGJlZC1idW5kbGUuanBnXCIpO1xyXG5cclxuICAgIH1cclxuXHJcbiAgICBuZXdfcHJpY2UgPSBvcmlnaW5hbF9wcmljZSAtIGRpc2NvdW50O1xyXG4gICAgdG90YWxQcmljZTIgPSBuZXdfcHJpY2U7XHJcblxyXG4gICAgZGlzY291bnRfYW1vdW50ID0gXCIkXCIgKyBkaXNjb3VudCA7XHJcblxyXG5cclxuICAgIHZhciBkcHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHByaWNlXzInKTtcclxuICAgIGRwcmljZS5pbm5lckhUTUwgPSBcIiRcIiArIG5ld19wcmljZTtcclxuXHJcbiAgICB2YXIgb2dwcmljZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvZ3ByaWNlXzInKTtcclxuICAgIHZhciBvZ2NoYW5nZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvZ2NoYW5nZV8yJyk7XHJcbiAgICBvZ3ByaWNlLmlubmVySFRNTCA9IFwiJFwiICsgb3JpZ2luYWxfcHJpY2U7XHJcbiAgICBvZ2NoYW5nZS5pbm5lckhUTUwgPSBcIigkXCIgKyAob3JpZ2luYWxfcHJpY2UgLSBuZXdfcHJpY2UpICsgXCIgT0ZGKVwiO1xyXG5cclxuICAgIC8vdmFyIGRzaXplID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RzaXplMScpO1xyXG4gICAgLy8gZHNpemUuaW5uZXJIVE1MID0gbWF0dHJlc3Nfc2l6ZTtcclxuXHJcbiAgICB2YXIgaW5jbHVkZWdyb3VwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1saW5lLWh0dGInKTtcclxuICAgIGluY2x1ZGVncm91cC5pbm5lckhUTUwgPSBpbmNsdWRlZF9pdGVtcztcclxuXHJcbiAgICB2YXIgaW5jbHVkZWdyb3VwXzIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWxpbmUtaHR0Yl8yJyk7XHJcbiAgICBpbmNsdWRlZ3JvdXBfMi5pbm5lckhUTUwgPSBpbmNsdWRlZF9pdGVtc18yO1xyXG5cclxuICAgIHZhciBpbmNsdWRlZ3JvdXBfMyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtbGluZS1odHRiXzMnKTtcclxuICAgIGluY2x1ZGVncm91cF8zLmlubmVySFRNTCA9IGluY2x1ZGVkX2l0ZW1zXzM7XHJcblxyXG4gICAgLy8gdmFyIGRpc2NyYXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc2NyYXRlMScpO1xyXG4gICAgLy8gZGlzY3JhdGUuaW5uZXJIVE1MID0gZGlzY291bnRfYW1vdW50O1xyXG5cclxuICAgIHZhciBsaW5rc0NvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwibGlua3NDb250YWluZXJfMlwiKTtcclxuICAgIGxpbmtzQ29udGFpbmVyLmlubmVySFRNTCA9IFwiPGEgaHJlZj1cXFwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9XCIgKyBidW5kbGVfaWQgKyBcIiZhcHBseV9jb3Vwb249XCIgKyBjb3Vwb24gKyBcIlxcXCIgc3R5bGU9XFxcInRleHQtZGVjb3JhdGlvbjpub25lO1xcXCI+PHNwYW4gY2xhc3M9XFxcImN1c3RvbS1jYXJ0LXNob3BcXFwiPkJ1eSBOb3c8L3NwYW4+PC9hPlwiO1xyXG4gICAgYWZmaXJtVXBkYXRlMigpIDtcclxufSk7XHJcbi8vIyBzb3VyY2VVUkw9cGVuLmpzXHJcbmZ1bmN0aW9uIGFmZmlybVVwZGF0ZTIoKSB7XHJcblxyXG4gICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTJcIikuYXR0cihcImRhdGEtYW1vdW50XCIsIHRvdGFsUHJpY2UyICsgXCIwMFwiKTtcclxuXHJcbiAgICBpZiAodG90YWxQcmljZTIgPD0gJzEwMDAnKSB7XHJcbiAgICAgICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTJcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIiwgXCJwcm9tb19zZXRfcHFfMVwiKTtcclxuICAgIH0gZWxzZSBpZiAodG90YWxQcmljZTIgPD0gJzE1MDAnKSB7XHJcbiAgICAgICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTJcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIiwgXCJwcm9tb19zZXRfcHFfMlwiKTtcclxuICAgIH0gZWxzZSBpZiAodG90YWxQcmljZTIgPD0gJzI0NTAnKSB7XHJcbiAgICAgICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTJcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIiwgXCJwcm9tb19zZXRfcHFfM1wiKTtcclxuICAgIH0gZWxzZSBpZiAodG90YWxQcmljZTIgPiAnMjQ1MScpIHtcclxuICAgICAgICAkKFwiI2FmZmlybS1hcy1sb3ctYXMtMlwiKS5hdHRyKFwiZGF0YS1wcm9tby1pZFwiLCBcInByb21vX3NldF9wcV80XCIpO1xyXG4gICAgfVxyXG4gICAgYWZmaXJtLnVpLnJlZnJlc2goKTtcclxufVxyXG5cclxuXHJcblxyXG4vL1RoZSBHaG9zdEJlZCBDb21mb3J0IEJ1bmRsZXNcclxuJCgnI2dob3N0YmVkX2NvbWZvcnRfYnVuZGxlJykub24oXCJjbGljayBjaGFuZ2VcIiwgZnVuY3Rpb24oKXtcclxuXHJcbiAgICB2YXIgbmV3X3ByaWNlID0gMjg5ODtcclxuICAgIHZhciBvZ2RpZmYgPSBcIlwiO1xyXG4gICAgdmFyIG1hdHRyZXNzX3NpemUgPSBcIlwiO1xyXG4gICAgdmFyIGRpc2NvdW50X2Ftb3VudCA9IFwiJDM1MFwiO1xyXG4gICAgdmFyIGluY2x1ZGVkX2l0ZW1zID0gXCJcIjtcclxuICAgIHZhciBidW5kbGVfaWQgPSBcIlwiO1xyXG4gICAgdmFyIGNvdXBvbiA9ICcnO1xyXG4gICAgdmFyIG9wdGFkZG9uID0gJyc7XHJcblxyXG4gICAgdmFyIGRpc2NvdW50ID0gMCA7XHJcblxyXG4gICAgLy9jaG9vc2UgYnVuZGxlIHNpemVzXHJcblxyXG4gICAgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWdiYycpLnZhbCgpID09ICd4bG1hdCcpIHtcclxuICAgICAgICBvcmlnaW5hbF9wcmljZSA9IDE4NTQ7XHJcbiAgICAgICAgbWF0dHJlc3Nfc2l6ZSA9IFwidHdpbiB4bCBzaXplXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXMgPSBcIkdob3N0QmVkIFR3aW4gWEwgTWF0dHJlc3NcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtc18yID0gXCJBIGZ1bGx5IGFkanVzdGFibGUsIHdpcmVsZXNzIHJlbW90ZS1jb250cm9sbGVkIGJlZCBiYXNlXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXNfMyA9IFwiMSBDb29saW5nIEdob3N0UGlsbG93c1wiO1xyXG4gICAgICAgIGRpc2NvdW50ID0gMjE1IDtcclxuICAgICAgICBidW5kbGVfaWQgPSAyMzQ7XHJcblxyXG4gICAgICAgIGNvdXBvbiA9IFwiYnVuZGxlMnhsXCI7XHJcblxyXG4gICAgfSBlbHNlIGlmICgkKCcubWF0dHJlc3Mtc2l6ZS1nYmMnKS52YWwoKSA9PSAncW5ubWF0Jykge1xyXG4gICAgICAgIG9yaWdpbmFsX3ByaWNlID0gMjM0OTtcclxuICAgICAgICBtYXR0cmVzc19zaXplID0gXCJxdWVlbiBzaXplXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXMgPSBcIkdob3N0QmVkIFF1ZWVuIE1hdHRyZXNzXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXNfMiA9IFwiQSBmdWxseSBhZGp1c3RhYmxlLCB3aXJlbGVzcyByZW1vdGUtY29udHJvbGxlZCBiZWQgYmFzZVwiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zXzMgPSBcIjIgQ29vbGluZyBHaG9zdFBpbGxvd3NcIjtcclxuICAgICAgICBkaXNjb3VudF9hbW91bnQgPSBcIiQ0MDBcIjtcclxuICAgICAgICBkaXNjb3VudCA9IDQwMCA7XHJcbiAgICAgICAgYnVuZGxlX2lkID0gMjM2O1xyXG5cclxuXHJcbiAgICAgICAgY291cG9uID0gXCJidW5kbGUycW5cIjtcclxuICAgIH0gZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtZ2JjJykudmFsKCkgPT0gJ2tuZ21hdCcpIHtcclxuICAgICAgICBvcmlnaW5hbF9wcmljZSA9IDMxNzg7XHJcbiAgICAgICAgbWF0dHJlc3Nfc2l6ZSA9IFwia2luZyBzaXplXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXMgPSBcIkdob3N0QmVkIEtpbmcgTWF0dHJlc3NcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtc18yID0gXCJBIGZ1bGx5IGFkanVzdGFibGUsIHdpcmVsZXNzIHJlbW90ZS1jb250cm9sbGVkIGJlZCBiYXNlXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXNfMyA9IFwiMiBDb29saW5nIEdob3N0UGlsbG93c1wiO1xyXG4gICAgICAgIGRpc2NvdW50X2Ftb3VudCA9IFwiJDQzMFwiO1xyXG4gICAgICAgIGRpc2NvdW50ID0gNDMwO1xyXG4gICAgICAgIGJ1bmRsZV9pZCA9IDIzNztcclxuXHJcblxyXG4gICAgICAgIGNvdXBvbiA9IFwiYnVuZGxlMmtnXCI7XHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWdiYycpLnZhbCgpID09ICdzcGx0a2luZycpIHtcclxuICAgICAgICBvcmlnaW5hbF9wcmljZSA9IDM0OTM7XHJcbiAgICAgICAgbWF0dHJlc3Nfc2l6ZSA9IFwic3BsaXQga2luZyBzaXplXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXMgPSBcIjIgR2hvc3RCZWQgVHdpbiBYTCBNYXR0cmVzc2VzXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXNfMiA9IFwiMiBUd2luIFhMIGZ1bGx5IGFkanVzdGFibGUsIHdpcmVsZXNzIHJlbW90ZS1jb250cm9sbGVkIGJlZCBiYXNlXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXNfMyA9IFwiMiBDb29saW5nIEdob3N0UGlsbG93c1wiO1xyXG4gICAgICAgIGRpc2NvdW50X2Ftb3VudCA9IFwiJDQ1NVwiO1xyXG4gICAgICAgIGRpc2NvdW50ID0gNDU1O1xyXG5cclxuICAgICAgICBidW5kbGVfaWQgPSAyMzg7XHJcblxyXG4gICAgICAgIGNvdXBvbiA9IFwiYnVuZGxlMnNrXCI7XHJcbiAgICB9XHJcblxyXG5cclxuICAgIG5ld19wcmljZSA9IG9yaWdpbmFsX3ByaWNlIC0gZGlzY291bnQ7XHJcbiAgICB0b3RhbFByaWNlMyA9IG5ld19wcmljZTtcclxuXHJcbiAgICBkaXNjb3VudF9hbW91bnQgPSBcIiRcIiArIGRpc2NvdW50IDtcclxuXHJcbiAgICB2YXIgZHByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RwcmljZV8zJyk7XHJcbiAgICBkcHJpY2UuaW5uZXJIVE1MID0gXCIkXCIgKyBuZXdfcHJpY2U7XHJcblxyXG4gICAgdmFyIG9ncHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb2dwcmljZV8zJyk7XHJcbiAgICB2YXIgb2djaGFuZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb2djaGFuZ2VfMycpO1xyXG4gICAgb2dwcmljZS5pbm5lckhUTUwgPSBcIiRcIiArIG9yaWdpbmFsX3ByaWNlO1xyXG4gICAgb2djaGFuZ2UuaW5uZXJIVE1MID0gXCIoXCIgKyBkaXNjb3VudF9hbW91bnQgKyBcIiBPRkYpXCI7XHJcblxyXG4gICAgLy8gdmFyIGRzaXplID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RzaXplMicpO1xyXG4gICAgLy8gZHNpemUuaW5uZXJIVE1MID0gbWF0dHJlc3Nfc2l6ZTtcclxuXHJcbiAgICB2YXIgaW5jbHVkZWdyb3VwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1saW5lLXAtdGdjYicpO1xyXG4gICAgaW5jbHVkZWdyb3VwLmlubmVySFRNTCA9IGluY2x1ZGVkX2l0ZW1zO1xyXG5cclxuICAgIHZhciBpbmNsdWRlZ3JvdXBfMiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtbGluZS1wLXRnY2JfMicpO1xyXG4gICAgaW5jbHVkZWdyb3VwXzIuaW5uZXJIVE1MID0gaW5jbHVkZWRfaXRlbXNfMjtcclxuXHJcbiAgICB2YXIgaW5jbHVkZWdyb3VwXzMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWxpbmUtcC10Z2NiXzMnKTtcclxuICAgIGluY2x1ZGVncm91cF8zLmlubmVySFRNTCA9IGluY2x1ZGVkX2l0ZW1zXzM7XHJcblxyXG5cclxuICAgIC8vIHZhciBkaXNjcmF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNjcmF0ZTInKTtcclxuICAgIC8vIGRpc2NyYXRlLmlubmVySFRNTCA9IGRpc2NvdW50X2Ftb3VudDtcclxuXHJcbiAgICB2YXIgbGlua3NDb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImxpbmtzQ29udGFpbmVyXzNcIik7XHJcbiAgICBsaW5rc0NvbnRhaW5lci5pbm5lckhUTUwgPSBcIjxhIGhyZWY9XFxcIi9jaGVja291dC8/ZmlsbF9jYXJ0PVwiICsgYnVuZGxlX2lkICsgXCImYXBwbHlfY291cG9uPVwiICsgY291cG9uICsgXCJcXFwiIHN0eWxlPVxcXCJ0ZXh0LWRlY29yYXRpb246bm9uZTtcXFwiPjxzcGFuIGNsYXNzPVxcXCJjdXN0b20tY2FydC1zaG9wXFxcIj5CdXkgTm93PC9zcGFuPjwvYT5cIjtcclxuICAgIGFmZmlybVVwZGF0ZTMoKSA7XHJcbn0pO1xyXG4vLyMgc291cmNlVVJMPXBlbi5qc1xyXG5mdW5jdGlvbiBhZmZpcm1VcGRhdGUzKCkge1xyXG4gICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTNcIikuYXR0cihcImRhdGEtYW1vdW50XCIsIHRvdGFsUHJpY2UzICsgXCIwMFwiKTtcclxuXHJcbiAgICBpZiAodG90YWxQcmljZTMgPD0gJzEwMDAnKSB7XHJcbiAgICAgICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTNcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIiwgXCJwcm9tb19zZXRfcHFfMVwiKTtcclxuICAgIH0gZWxzZSBpZiAodG90YWxQcmljZTMgPD0gJzE1MDAnKSB7XHJcbiAgICAgICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTNcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIiwgXCJwcm9tb19zZXRfcHFfMlwiKTtcclxuICAgIH0gZWxzZSBpZiAodG90YWxQcmljZTMgPD0gJzI0NTAnKSB7XHJcbiAgICAgICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTNcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIiwgXCJwcm9tb19zZXRfcHFfM1wiKTtcclxuICAgIH0gZWxzZSBpZiAodG90YWxQcmljZTMgPiAnMjQ1MScpIHtcclxuICAgICAgICAkKFwiI2FmZmlybS1hcy1sb3ctYXMtM1wiKS5hdHRyKFwiZGF0YS1wcm9tby1pZFwiLCBcInByb21vX3NldF9wcV80XCIpO1xyXG4gICAgfVxyXG4gICAgYWZmaXJtLnVpLnJlZnJlc2goKTtcclxufVxyXG5cclxuXHJcbi8vR2hvc3RCZWQgQnVuZGxlc1xyXG4kKCcjZ2hvc3RiZWRfYnVuZGxlJykub24oXCJjbGljayBjaGFuZ2VcIiwgZnVuY3Rpb24oKXtcclxuXHJcbiAgICB2YXIgbmV3X3ByaWNlID0gODc1O1xyXG4gICAgdmFyIG1hdHRyZXNzX3NpemUgPSBcIlwiO1xyXG4gICAgdmFyIGRpc2NvdW50X2Ftb3VudCA9IFwiJDEwMFwiO1xyXG4gICAgdmFyIGZyZWVwaWxsb3dzID0gXCIzIEZSRUUgUElMTE9XU1wiO1xyXG4gICAgdmFyIGRlYWwxdmFsdWUgPSBcIiQxNzAgVmFsdWVcIjtcclxuICAgIHZhciBidW5kbGVfaWQgPSBcIlwiO1xyXG4gICAgdmFyIHBwcmljZSA9IDA7XHJcbiAgICB2YXIgY291cG9uID0gJyc7XHJcbiAgICB2YXIgaW5jbHVkZWRfaXRlbXMgPSBcIlwiO1xyXG5cclxuICAgIHZhciBkaXNjb3VudCA9IDAgO1xyXG5cclxuXHJcbiAgICAvL2Nob29zZSBidW5kbGUgc2l6ZXNcclxuICAgIGlmICgkKCcubWF0dHJlc3Mtc2l6ZS1nYmInKS52YWwoKSA9PSAndHdubWF0Jykge1xyXG4gICAgICAgIG9yaWdpbmFsX3ByaWNlID0gOTUwO1xyXG4gICAgICAgIG1hdHRyZXNzX3NpemUgPSBcInR3aW4gc2l6ZVwiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zID0gXCJUaGUgR2hvc3RCZWQgVHdpbiBNYXR0cmVzc1wiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIjEgQ29vbGluZyBHaG9zdFBpbGxvd3NcIjtcclxuICAgICAgICBidW5kbGVfaWQgPSAyMjc7XHJcbiAgICAgICAgZGlzY291bnQgPSAyMzAgO1xyXG5cclxuXHJcblxyXG5cclxuICAgICAgICBjb3Vwb24gPSBcIkdCSEFSVkVZMVwiO1xyXG4gICAgfSBlbHNlIGlmICgkKCcubWF0dHJlc3Mtc2l6ZS1nYmInKS52YWwoKSA9PSAneGxtYXQnKSB7XHJcbiAgICAgICAgb3JpZ2luYWxfcHJpY2UgPSAxMTgwO1xyXG4gICAgICAgIG1hdHRyZXNzX3NpemUgPSBcInR3aW4geGwgc2l6ZVwiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zID0gXCJUaGUgR2hvc3RCZWQgVHdpbiBYTCBNYXR0cmVzc1wiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIjEgQ29vbGluZyBHaG9zdFBpbGxvd3NcIjtcclxuICAgICAgICBidW5kbGVfaWQgPSAyMjk7XHJcbiAgICAgICAgZGlzY291bnQgPSAyNDU7XHJcblxyXG5cclxuICAgICAgICBjb3Vwb24gPSBcIkdCSEFSVkVZMlwiO1xyXG4gICAgfSBlbHNlIGlmICgkKCcubWF0dHJlc3Mtc2l6ZS1nYmInKS52YWwoKSA9PSAnZmxsbWF0Jykge1xyXG4gICAgICAgIG9yaWdpbmFsX3ByaWNlID0gMTM5NTtcclxuICAgICAgICBtYXR0cmVzc19zaXplID0gXCJmdWxsIHNpemVcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtcyA9IFwiVGhlIEdob3N0QmVkIEZ1bGwgTWF0dHJlc3NcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtc18yID0gXCIxIENvb2xpbmcgR2hvc3RQaWxsb3dzXCI7XHJcbiAgICAgICAgYnVuZGxlX2lkID0gMjMwO1xyXG5cclxuICAgICAgICBkaXNjb3VudCA9IDI4MDtcclxuICAgICAgICBjb3Vwb24gPSBcIkdCSEFSVkVZM1wiO1xyXG4gICAgfSBlbHNlIGlmICgkKCcubWF0dHJlc3Mtc2l6ZS1nYmInKS52YWwoKSA9PSAncW5ubWF0Jykge1xyXG4gICAgICAgIG9yaWdpbmFsX3ByaWNlID0gMTYwMDtcclxuICAgICAgICBtYXR0cmVzc19zaXplID0gXCJxdWVlbiBzaXplXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXMgPSBcIlRoZSBHaG9zdEJlZCBRdWVlbiBNYXR0cmVzc1wiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIjIgQ29vbGluZyBHaG9zdFBpbGxvd3NcIjtcclxuICAgICAgICBidW5kbGVfaWQgPSAyMzE7XHJcblxyXG4gICAgICAgIGRpc2NvdW50ID0gMzE1O1xyXG4gICAgICAgIGNvdXBvbiA9IFwiR0JIQVJWRVk0XCI7XHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWdiYicpLnZhbCgpID09ICdrbmdtYXQnKSB7XHJcbiAgICAgICAgb3JpZ2luYWxfcHJpY2UgPSAxODc1O1xyXG4gICAgICAgIG1hdHRyZXNzX3NpemUgPSBcImtpbmcgc2l6ZVwiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zID0gXCJUaGUgR2hvc3RCZWQgS2luZyBNYXR0cmVzc1wiO1xyXG4gICAgICAgIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIjIgQ29vbGluZyBHaG9zdFBpbGxvd3NcIjtcclxuICAgICAgICBidW5kbGVfaWQgPSAyMzI7XHJcblxyXG4gICAgICAgIGRpc2NvdW50ID0gMzMwO1xyXG4gICAgICAgIGNvdXBvbiA9IFwiR0JIQVJWRVk1XCI7XHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWdiYicpLnZhbCgpID09ICdja2dtYXQnKSB7XHJcbiAgICAgICAgb3JpZ2luYWxfcHJpY2UgPSAxODk1O1xyXG4gICAgICAgIG1hdHRyZXNzX3NpemUgPSBcImNhbCBraW5nIHNpemVcIjtcclxuICAgICAgICBpbmNsdWRlZF9pdGVtcyA9IFwiVGhlIEdob3N0QmVkIENhbCBLaW5nIE1hdHRyZXNzXCI7XHJcbiAgICAgICAgaW5jbHVkZWRfaXRlbXNfMiA9IFwiMiBDb29saW5nIEdob3N0UGlsbG93c1wiO1xyXG4gICAgICAgIGJ1bmRsZV9pZCA9IDIzMztcclxuXHJcbiAgICAgICAgZGlzY291bnQgPSAzMzA7XHJcbiAgICAgICAgY291cG9uID0gXCJHQkhBUlZFWTZcIjtcclxuICAgIH1cclxuXHJcbiAgICBuZXdfcHJpY2UgPSBvcmlnaW5hbF9wcmljZSAtIGRpc2NvdW50O1xyXG4gICAgdG90YWxQcmljZTQgPSBuZXdfcHJpY2U7XHJcblxyXG4gICAgZGlzY291bnRfYW1vdW50ID0gXCIkXCIgKyBkaXNjb3VudCA7XHJcblxyXG4gICAgdmFyIGRwcmljZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcHJpY2VfNCcpO1xyXG4gICAgZHByaWNlLmlubmVySFRNTCA9IFwiJFwiICsgbmV3X3ByaWNlO1xyXG5cclxuICAgIHZhciBvZ3ByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29ncHJpY2VfNCcpO1xyXG4gICAgdmFyIG9nY2hhbmdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29nY2hhbmdlXzQnKTtcclxuICAgIG9ncHJpY2UuaW5uZXJIVE1MID0gXCIkXCIgKyBvcmlnaW5hbF9wcmljZTtcclxuICAgIG9nY2hhbmdlLmlubmVySFRNTCA9IFwiKFwiICsgZGlzY291bnRfYW1vdW50ICsgXCIgT0ZGKVwiO1xyXG5cclxuICAgIHZhciBpbmNsdWRlZ3JvdXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWxpbmUtcC10Z2InKTtcclxuICAgIGluY2x1ZGVncm91cC5pbm5lckhUTUwgPSBpbmNsdWRlZF9pdGVtcztcclxuXHJcbiAgICB2YXIgaW5jbHVkZWdyb3VwXzIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWxpbmUtcC10Z2JfMicpO1xyXG4gICAgaW5jbHVkZWdyb3VwXzIuaW5uZXJIVE1MID0gaW5jbHVkZWRfaXRlbXNfMjtcclxuXHJcbiAgICB2YXIgbGlua3NDb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImxpbmtzQ29udGFpbmVyXzRcIik7XHJcbiAgICBsaW5rc0NvbnRhaW5lci5pbm5lckhUTUwgPSBcIjxhIGhyZWY9XFxcIi9jaGVja291dC8/ZmlsbF9jYXJ0PVwiICsgYnVuZGxlX2lkICsgXCImYXBwbHlfY291cG9uPVwiICsgY291cG9uICsgXCJcXFwiIHN0eWxlPVxcXCJ0ZXh0LWRlY29yYXRpb246bm9uZTtcXFwiPjxzcGFuIGNsYXNzPVxcXCJjdXN0b20tY2FydC1zaG9wXFxcIj5CdXkgTm93PC9zcGFuPjwvYT5cIjtcclxuICAgIGFmZmlybVVwZGF0ZTQoKSA7XHJcbn0pO1xyXG4vLyMgc291cmNlVVJMPXBlbi5qc1xyXG5mdW5jdGlvbiBhZmZpcm1VcGRhdGU0KCkge1xyXG5cclxuICAgICQoXCIjYWZmaXJtLWFzLWxvdy1hcy00XCIpLmF0dHIoXCJkYXRhLWFtb3VudFwiLCB0b3RhbFByaWNlNCArIFwiMDBcIik7XHJcblxyXG4gICAgaWYgKHRvdGFsUHJpY2U0IDw9ICcxMDAwJykge1xyXG4gICAgICAgICQoXCIjYWZmaXJtLWFzLWxvdy1hcy00XCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsIFwicHJvbW9fc2V0X3BxXzFcIik7XHJcbiAgICB9IGVsc2UgaWYgKHRvdGFsUHJpY2U0IDw9ICcxNTAwJykge1xyXG4gICAgICAgICQoXCIjYWZmaXJtLWFzLWxvdy1hcy00XCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsIFwicHJvbW9fc2V0X3BxXzJcIik7XHJcbiAgICB9IGVsc2UgaWYgKHRvdGFsUHJpY2U0IDw9ICcyNDUwJykge1xyXG4gICAgICAgICQoXCIjYWZmaXJtLWFzLWxvdy1hcy00XCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsIFwicHJvbW9fc2V0X3BxXzNcIik7XHJcbiAgICB9IGVsc2UgaWYgKHRvdGFsUHJpY2U0ID4gJzI0NTEnKSB7XHJcbiAgICAgICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTRcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIiwgXCJwcm9tb19zZXRfcHFfNFwiKTtcclxuICAgIH1cclxuICAgIGFmZmlybS51aS5yZWZyZXNoKCk7XHJcbn1cclxuIl0sInNvdXJjZVJvb3QiOiIifQ==