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
/******/ 	return __webpack_require__(__webpack_require__.s = 7);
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

function luxe_adjustable_discount(obj) {
  var pillow_one_id = "";
  var adjustable_id = "";
  var new_price = 2898;
  var ogdiff = "";
  var mattress_size = "";
  var discount_amount = "";
  var included_items = "";
  var included_items_2 = "";
  var bundle_id = "";
  var coupon = '';
  var optaddon = ''; //choose bundle sizes

  if ($('.mattress-size-la').val() == 'xlmat') {
    var new_price = Math.round(1749.50); // new price

    var original_price = 2149; // original price

    var mattress_size = "twin xl size";
    var included_items = "GhostBed Luxe Twin XL Mattress";
    var included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    var discount_amount = "$399.50";
    var bundle_id = 465973; // bundle product 

    totalPrice = new_price;
    coupon = "LTLATWINXL"; // coupon code

    $("#luxe-or-flex").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/01/The_luxe_adjustable_base_combo_v2.jpg");
  } else if ($('.mattress-size-la').val() == 'qnnmat') {
    var new_price = Math.round(2074.50); // new price

    var original_price = 2574; // original price

    var mattress_size = "queen size";
    var included_items = "GhostBed Luxe Queen Mattress";
    var included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    var discount_amount = "$499.50";
    var bundle_id = 465974; // bundle product 

    totalPrice = new_price;
    coupon = "LTLAQUEEN"; // coupon code

    $("#luxe-or-flex").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/01/The_luxe_adjustable_base_combo_v2.jpg");
  } else if ($('.mattress-size-la').val() == 'kngmat') {
    var new_price = 2684;
    var original_price = 3483;
    var mattress_size = "king size";
    var included_items = "GhostBed Luxe King Mattress";
    var included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    var discount_amount = "$799";
    var bundle_id = 465975; // bundle product 

    totalPrice = new_price;
    coupon = "LTLAKING"; // coupon code

    $("#luxe-or-flex").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/01/The_luxe_adjustable_base_combo_v2.jpg");
  } else if ($('.mattress-size-la').val() == 'spltking') {
    var new_price = 3499;
    var original_price = 4298;
    var mattress_size = "split king size";
    var included_items = "2 GhostBed Luxe Twin XL Mattresses";
    var included_items_2 = "2 Twin XL matching fully adjustable, wireless remote-controlled bed base";
    var discount_amount = "$799";
    var bundle_id = 465976; // bundle product 

    totalPrice = new_price;
    coupon = "LTLASPLITKING"; // coupon code

    $("#luxe-or-flex").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/01/The_luxe_adjustable_base_combo_v2.jpg"); //here starts the flex options
  } else if ($('.mattress-size-la').val() == 'xlmat-flex') {
    var new_price = Math.round(1649.50); // new price

    var original_price = 2049; // original price

    var mattress_size = "twin xl size";
    var included_items = "GhostBed Flex Twin XL Mattress";
    var included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    var discount_amount = "$399.50";
    var bundle_id = 465977; // bundle product 

    totalPrice = new_price;
    coupon = "LTFATWINXL"; // coupon code

    $("#luxe-or-flex").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/01/Flex-Hero-Images-v3.jpg");
  } else if ($('.mattress-size-la').val() == 'qnnmat-flex') {
    var new_price = Math.round(1984.50); // new price

    var original_price = 2484; // original price

    var mattress_size = "queen size";
    var included_items = "GhostBed Flex Queen Mattress";
    var included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    var discount_amount = "$499.50";
    var bundle_id = 465978; // bundle product 

    totalPrice = new_price;
    coupon = "LTFAQUEEN"; // coupon code

    $("#luxe-or-flex").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/01/Flex-Hero-Images-v3.jpg");
  } else if ($('.mattress-size-la').val() == 'kngmat-flex') {
    var new_price = 2584;
    var original_price = 3383;
    var mattress_size = "king size";
    var included_items = "GhostBed Flex King Mattress";
    var included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    var discount_amount = "$799";
    var bundle_id = 465979; // bundle product 

    totalPrice = new_price;
    coupon = "LTFAKING"; // coupon code

    $("#luxe-or-flex").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/01/Flex-Hero-Images-v3.jpg");
  } else if ($('.mattress-size-la').val() == 'spltking-flex') {
    var new_price = 3299;
    var original_price = 4098;
    var mattress_size = "split king size";
    var included_items = "2 GhostBed Flex Twin XL Mattresses";
    var included_items_2 = "2 Twin XL matching fully adjustable, wireless remote-controlled bed base";
    var discount_amount = "$799";
    var bundle_id = 465980; // bundle product 

    totalPrice = new_price;
    coupon = "LTFASPLITKING"; // coupon code

    $("#luxe-or-flex").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/01/Flex-Hero-Images-v3.jpg");
  }

  totalPrice1 = new_price;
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
} //# sourceURL=pen.js


function affirmUpdate1(obj) {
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


function head_to_toe_bundle_discount(obj) {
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
    var new_price = 2219; // new price

    var original_price = 2459; // original price

    var mattress_size = "twin xl size";
    var included_items = "GhostBed Luxe Twin XL Mattress";
    var included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    var included_items_3 = "1 Cooling GhostPillows";
    var discount_amount = "$240";
    discount = 240;
    var bundle_id = 465947; // bundle product 
    //  totalPrice = new_price;

    coupon = "luxebundlexl"; // coupon code

    $("#luxe-or-flex2").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/03/luxe-head-to-toe-ghostbed-bundle-1.jpg");
  } else if ($('.mattress-size-httb').val() == 'qnnmat') {
    var new_price = 2504; // new price

    var original_price = 2929; // original price

    var mattress_size = "queen size";
    var included_items = "GhostBed Luxe Queen Mattress";
    var included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    var included_items_3 = "2 Cooling GhostPillows";
    var discount_amount = "$425";
    discount = 425;
    var bundle_id = 465948; // bundle product 
    //  totalPrice = new_price;

    coupon = "luxebundleqn"; // coupon code

    $("#luxe-or-flex2").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/03/luxe-head-to-toe-ghostbed-bundle-1.jpg");
  } else if ($('.mattress-size-httb').val() == 'kngmat') {
    var new_price = 3408;
    var original_price = 3888;
    var mattress_size = "king size";
    var included_items = "GhostBed Luxe King Mattress";
    var included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    var included_items_3 = "2 Cooling GhostPillows";
    var discount_amount = "$480";
    discount = 480;
    var bundle_id = 465949; // bundle product 
    //  totalPrice = new_price;

    coupon = "luxebundlekg"; // coupon code

    $("#luxe-or-flex2").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/03/luxe-head-to-toe-ghostbed-bundle-1.jpg");
  } else if ($('.mattress-size-httb').val() == 'spltking') {
    var new_price = 4173;
    var original_price = 4703;
    var mattress_size = "split king size";
    var included_items = "2 GhostBed Luxe Twin XL Mattresses";
    var included_items_2 = "2 Twin XL fully adjustable, wireless remote-controlled bed base";
    var included_items_3 = "2 Cooling GhostPillows";
    var discount_amount = "$530";
    discount = 530;
    var bundle_id = 465950; // bundle product 
    //  totalPrice = new_price;

    coupon = "luxebundlesk"; // coupon code

    $("#luxe-or-flex2").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/03/luxe-head-to-toe-ghostbed-bundle-1.jpg");
  } //flex options
  else if ($('.mattress-size-httb').val() == 'xlmat-flex') {
      discount = 240;
      var original_price = 2359; // original price

      var mattress_size = "twin xl size";
      var included_items = "GhostBed Flex Twin XL Mattress";
      var included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
      var included_items_3 = "1 Cooling GhostPillows";
      var discount_amount = "$240";
      var bundle_id = 465951; // bundle product 
      // totalPrice = new_price;

      coupon = "flexbundlexl"; // coupon code

      $("#luxe-or-flex2").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/03/luxe-head-to-toe-ghostbed-bundle.jpg");
    } else if ($('.mattress-size-httb').val() == 'qnnmat-flex') {
      var original_price = 2839; // original price

      discount = 425;
      var mattress_size = "queen size";
      var included_items = "GhostBed Flex Queen Mattress";
      var included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
      var included_items_3 = "2 Cooling GhostPillows";
      var discount_amount = "$425";
      var bundle_id = 465952; // bundle product 
      // totalPrice = new_price;

      coupon = "flexbundleqn"; // coupon code

      $("#luxe-or-flex2").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/03/luxe-head-to-toe-ghostbed-bundle.jpg");
    } else if ($('.mattress-size-httb').val() == 'kngmat-flex') {
      var original_price = 3788;
      var mattress_size = "king size";
      var included_items = "GhostBed Flex King Mattress";
      var included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
      var included_items_3 = "2 Cooling GhostPillows";
      var discount_amount = "$480";
      discount = 480;
      var bundle_id = 465953; // bundle product 
      // totalPrice = new_price;

      coupon = "flexbundlekg"; // coupon code

      $("#luxe-or-flex2").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/03/luxe-head-to-toe-ghostbed-bundle.jpg");
    } else if ($('.mattress-size-httb').val() == 'spltking-flex') {
      discount = 530;
      var original_price = 4503;
      var mattress_size = "split king size";
      var included_items = "2 GhostBed Flex Twin XL Mattresses";
      var included_items_2 = "2 Twin XL fully adjustable, wireless remote-controlled bed base";
      var included_items_3 = "2 Cooling GhostPillows";
      var discount_amount = "$500";
      var bundle_id = 465954; // bundle product 
      // totalPrice = new_price;

      coupon = "flexbundlesk"; // coupon code

      $("#luxe-or-flex2").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/03/luxe-head-to-toe-ghostbed-bundle.jpg");
    }

  totalPrice2 = new_price;
  new_price = original_price - discount;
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
} //# sourceURL=pen.js


function affirmUpdate2(obj) {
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


function ghosbed_comfort_bundle(obj) {
  var new_price = 2898;
  var ogdiff = "";
  var mattress_size = "";
  var discount_amount = "$350";
  var included_items = "";
  var bundle_id = "";
  var coupon = '';
  var optaddon = ''; //choose bundle sizes

  if ($('.mattress-size-gbc').val() == 'xlmat') {
    var new_price = 1639;
    var original_price = 1854;
    var mattress_size = "twin xl size";
    var included_items = "GhostBed Twin XL Mattress";
    var included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    var included_items_3 = "1 Cooling GhostPillows";
    var discount_amount = "$215";
    var bundle_id = 465931;
    totalPrice = new_price;
    coupon = "bundle2xl";
  } else if ($('.mattress-size-gbc').val() == 'qnnmat') {
    var new_price = 1949;
    var original_price = 2349;
    var mattress_size = "queen size";
    var included_items = "GhostBed Queen Mattress";
    var included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    var included_items_3 = "2 Cooling GhostPillows";
    var discount_amount = "$400";
    bundle_id = 465932;
    totalPrice = new_price;
    coupon = "bundle2qn";
  } else if ($('.mattress-size-gbc').val() == 'kngmat') {
    var new_price = 2748;
    var original_price = 3178;
    var mattress_size = "king size";
    var included_items = "GhostBed King Mattress";
    var included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    var included_items_3 = "2 Cooling GhostPillows";
    var discount_amount = "$430";
    bundle_id = 465945;
    totalPrice = new_price;
    coupon = "bundle2kg";
  } else if ($('.mattress-size-gbc').val() == 'spltking') {
    var new_price = 3038;
    var original_price = 3493;
    var mattress_size = "split king size";
    var included_items = "2 GhostBed Twin XL Mattresses";
    var included_items_2 = "2 Twin XL fully adjustable, wireless remote-controlled bed base";
    var included_items_3 = "2 Cooling GhostPillows";
    var discount_amount = "$455";
    bundle_id = 465946;
    totalPrice = new_price;
    coupon = "bundle2sk";
  }

  totalPrice3 = new_price;
  var dprice = document.getElementById('dprice_3');
  dprice.innerHTML = "$" + new_price;
  var ogprice = document.getElementById('ogprice_3');
  var ogchange = document.getElementById('ogchange_3');
  ogprice.innerHTML = "$" + original_price;
  ogchange.innerHTML = "($" + (original_price - new_price) + " OFF)"; // var dsize = document.getElementById('dsize2');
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
} //# sourceURL=pen.js


function affirmUpdate3(obj) {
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


function ghostbed_bundle(obj) {
  var new_price = 875;
  var ogdiff = "";
  var mattress_size = "";
  var discount_amount = "$100";
  var freepillows = "3 FREE PILLOWS";
  var deal1value = "$170 Value";
  var bundle_id = "";
  var pprice = 0;
  var coupon = '';
  var optaddon = '';
  var included_items = ""; //choose bundle sizes

  if ($('.mattress-size-gbb').val() == 'twnmat') {
    var new_price = 805;
    var original_price = 1035;
    var mattress_size = "twin size";
    var discount_amount = "$230";
    var included_items = "The GhostBed Twin Mattress";
    var included_items_2 = "1 Cooling GhostPillows";
    var bundle_id = 465894;
    totalPrice = new_price;
    coupon = "GBHARVEY1";
  } else if ($('.mattress-size-gbb').val() == 'xlmat') {
    var new_price = 1020;
    var original_price = 1265;
    var mattress_size = "twin xl size";
    var discount_amount = "$245";
    var included_items = "The GhostBed Twin XL Mattress";
    var included_items_2 = "1 Cooling GhostPillows";
    var bundle_id = 465919;
    totalPrice = new_price;
    coupon = "GBHARVEY2";
  } else if ($('.mattress-size-gbb').val() == 'fllmat') {
    var new_price = 1200;
    var original_price = 1480;
    var mattress_size = "full size";
    var discount_amount = "$280";
    var included_items = "The GhostBed Full Mattress";
    var included_items_2 = "1 Cooling GhostPillows";
    var bundle_id = 465920;
    totalPrice = new_price;
    coupon = "GBHARVEY3";
  } else if ($('.mattress-size-gbb').val() == 'qnnmat') {
    var new_price = 1285;
    var original_price = 1600;
    var mattress_size = "queen size";
    var discount_amount = "$315";
    var included_items = "The GhostBed Queen Mattress";
    var included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 465921;
    totalPrice = new_price;
    coupon = "GBHARVEY4";
  } else if ($('.mattress-size-gbb').val() == 'kngmat') {
    var new_price = 1545;
    var original_price = 1875;
    var mattress_size = "king size";
    var discount_amount = "$330";
    var included_items = "The GhostBed King Mattress";
    var included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 465922;
    totalPrice = new_price;
    coupon = "GBHARVEY5";
  } else if ($('.mattress-size-gbb').val() == 'ckgmat') {
    var new_price = 1565;
    var original_price = 1895;
    var mattress_size = "cal king size";
    var discount_amount = "$330";
    var included_items = "The GhostBed Cal King Mattress";
    var included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 465928;
    totalPrice = new_price;
    coupon = "GBHARVEY6";
  }

  totalPrice4 = new_price;
  var dprice = document.getElementById('dprice_4');
  dprice.innerHTML = "$" + new_price;
  var ogprice = document.getElementById('ogprice_4');
  var ogchange = document.getElementById('ogchange_4');
  ogprice.innerHTML = "$" + original_price;
  ogchange.innerHTML = "($" + (original_price - new_price) + " OFF)";
  var includegroup = document.getElementById('top-line-p-tgb');
  includegroup.innerHTML = included_items;
  var includegroup_2 = document.getElementById('top-line-p-tgb_2');
  includegroup_2.innerHTML = included_items_2; // var dsize = document.getElementById('dsize3');
  //  dsize.innerHTML = mattress_size;
  // var discrate = document.getElementById('discrate3');
  // discrate.innerHTML = discount_amount ;

  var linksContainer = document.getElementById("linksContainer_4");
  linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + bundle_id + "&apply_coupon=" + coupon + "\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Buy Now</span></a>";
} //# sourceURL=pen.js


function affirmUpdate4(obj) {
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

/***/ 7:
/*!******************************************!*\
  !*** multi ./src/js/ghostbed-bundles.js ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\ghostbedpro2\src\js\ghostbed-bundles.js */"./src/js/ghostbed-bundles.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2dob3N0YmVkLWJ1bmRsZXMuanMiXSwibmFtZXMiOlsidG90YWxQcmljZTEiLCJ0b3RhbFByaWNlMiIsInRvdGFsUHJpY2UzIiwidG90YWxQcmljZTQiLCJsdXhlX2FkanVzdGFibGVfZGlzY291bnQiLCJvYmoiLCJwaWxsb3dfb25lX2lkIiwiYWRqdXN0YWJsZV9pZCIsIm5ld19wcmljZSIsIm9nZGlmZiIsIm1hdHRyZXNzX3NpemUiLCJkaXNjb3VudF9hbW91bnQiLCJpbmNsdWRlZF9pdGVtcyIsImluY2x1ZGVkX2l0ZW1zXzIiLCJidW5kbGVfaWQiLCJjb3Vwb24iLCJvcHRhZGRvbiIsIiQiLCJ2YWwiLCJNYXRoIiwicm91bmQiLCJvcmlnaW5hbF9wcmljZSIsInRvdGFsUHJpY2UiLCJhdHRyIiwiZHByaWNlIiwiZG9jdW1lbnQiLCJnZXRFbGVtZW50QnlJZCIsImlubmVySFRNTCIsIm9ncHJpY2UiLCJvZ2NoYW5nZSIsImluY2x1ZGVncm91cCIsImluY2x1ZGVncm91cF8yIiwibGlua3NDb250YWluZXIiLCJhZmZpcm1VcGRhdGUxIiwiYWZmaXJtIiwidWkiLCJyZWZyZXNoIiwiaGVhZF90b190b2VfYnVuZGxlX2Rpc2NvdW50IiwiZGlzY291bnQiLCJpbmNsdWRlZF9pdGVtc18zIiwiaW5jbHVkZWdyb3VwXzMiLCJhZmZpcm1VcGRhdGUyIiwiZ2hvc2JlZF9jb21mb3J0X2J1bmRsZSIsImFmZmlybVVwZGF0ZTMiLCJnaG9zdGJlZF9idW5kbGUiLCJmcmVlcGlsbG93cyIsImRlYWwxdmFsdWUiLCJwcHJpY2UiLCJhZmZpcm1VcGRhdGU0Il0sIm1hcHBpbmdzIjoiO0FBQUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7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QUE5QixFQUErQyxnQkFBL0M7QUFDSCxHQUZNLE1BRUEsSUFBSXBCLFdBQVcsSUFBSSxNQUFuQixFQUEyQjtBQUM5QmMsS0FBQyxDQUFDLHFCQUFELENBQUQsQ0FBeUJNLElBQXpCLENBQThCLGVBQTlCLEVBQStDLGdCQUEvQztBQUNILEdBRk0sTUFFQSxJQUFJcEIsV0FBVyxHQUFHLE1BQWxCLEVBQTBCO0FBQzdCYyxLQUFDLENBQUMscUJBQUQsQ0FBRCxDQUF5Qk0sSUFBekIsQ0FBOEIsZUFBOUIsRUFBK0MsZ0JBQS9DO0FBQ0g7O0FBQ0RXLFFBQU0sQ0FBQ0MsRUFBUCxDQUFVQyxPQUFWO0FBQ0gsQyIsImZpbGUiOiJnaG9zdGJlZC1idW5kbGVzLmpzIiwic291cmNlc0NvbnRlbnQiOlsiIFx0Ly8gVGhlIG1vZHVsZSBjYWNoZVxuIFx0dmFyIGluc3RhbGxlZE1vZHVsZXMgPSB7fTtcblxuIFx0Ly8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbiBcdGZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblxuIFx0XHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcbiBcdFx0aWYoaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0pIHtcbiBcdFx0XHRyZXR1cm4gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0uZXhwb3J0cztcbiBcdFx0fVxuIFx0XHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuIFx0XHR2YXIgbW9kdWxlID0gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0gPSB7XG4gXHRcdFx0aTogbW9kdWxlSWQsXG4gXHRcdFx0bDogZmFsc2UsXG4gXHRcdFx0ZXhwb3J0czoge31cbiBcdFx0fTtcblxuIFx0XHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cbiBcdFx0bW9kdWxlc1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cbiBcdFx0Ly8gRmxhZyB0aGUgbW9kdWxlIGFzIGxvYWRlZFxuIFx0XHRtb2R1bGUubCA9IHRydWU7XG5cbiBcdFx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcbiBcdFx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xuIFx0fVxuXG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBtb2R1bGVzO1xuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZSBjYWNoZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5jID0gaW5zdGFsbGVkTW9kdWxlcztcblxuIFx0Ly8gZGVmaW5lIGdldHRlciBmdW5jdGlvbiBmb3IgaGFybW9ueSBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSBmdW5jdGlvbihleHBvcnRzLCBuYW1lLCBnZXR0ZXIpIHtcbiBcdFx0aWYoIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBuYW1lKSkge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBuYW1lLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZ2V0dGVyIH0pO1xuIFx0XHR9XG4gXHR9O1xuXG4gXHQvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSBmdW5jdGlvbihleHBvcnRzKSB7XG4gXHRcdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuIFx0XHR9XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG4gXHR9O1xuXG4gXHQvLyBjcmVhdGUgYSBmYWtlIG5hbWVzcGFjZSBvYmplY3RcbiBcdC8vIG1vZGUgJiAxOiB2YWx1ZSBpcyBhIG1vZHVsZSBpZCwgcmVxdWlyZSBpdFxuIFx0Ly8gbW9kZSAmIDI6IG1lcmdlIGFsbCBwcm9wZXJ0aWVzIG9mIHZhbHVlIGludG8gdGhlIG5zXG4gXHQvLyBtb2RlICYgNDogcmV0dXJuIHZhbHVlIHdoZW4gYWxyZWFkeSBucyBvYmplY3RcbiBcdC8vIG1vZGUgJiA4fDE6IGJlaGF2ZSBsaWtlIHJlcXVpcmVcbiBcdF9fd2VicGFja19yZXF1aXJlX18udCA9IGZ1bmN0aW9uKHZhbHVlLCBtb2RlKSB7XG4gXHRcdGlmKG1vZGUgJiAxKSB2YWx1ZSA9IF9fd2VicGFja19yZXF1aXJlX18odmFsdWUpO1xuIFx0XHRpZihtb2RlICYgOCkgcmV0dXJuIHZhbHVlO1xuIFx0XHRpZigobW9kZSAmIDQpICYmIHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgdmFsdWUgJiYgdmFsdWUuX19lc01vZHVsZSkgcmV0dXJuIHZhbHVlO1xuIFx0XHR2YXIgbnMgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIobnMpO1xuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkobnMsICdkZWZhdWx0JywgeyBlbnVtZXJhYmxlOiB0cnVlLCB2YWx1ZTogdmFsdWUgfSk7XG4gXHRcdGlmKG1vZGUgJiAyICYmIHR5cGVvZiB2YWx1ZSAhPSAnc3RyaW5nJykgZm9yKHZhciBrZXkgaW4gdmFsdWUpIF9fd2VicGFja19yZXF1aXJlX18uZChucywga2V5LCBmdW5jdGlvbihrZXkpIHsgcmV0dXJuIHZhbHVlW2tleV07IH0uYmluZChudWxsLCBrZXkpKTtcbiBcdFx0cmV0dXJuIG5zO1xuIFx0fTtcblxuIFx0Ly8gZ2V0RGVmYXVsdEV4cG9ydCBmdW5jdGlvbiBmb3IgY29tcGF0aWJpbGl0eSB3aXRoIG5vbi1oYXJtb255IG1vZHVsZXNcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubiA9IGZ1bmN0aW9uKG1vZHVsZSkge1xuIFx0XHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cbiBcdFx0XHRmdW5jdGlvbiBnZXREZWZhdWx0KCkgeyByZXR1cm4gbW9kdWxlWydkZWZhdWx0J107IH0gOlxuIFx0XHRcdGZ1bmN0aW9uIGdldE1vZHVsZUV4cG9ydHMoKSB7IHJldHVybiBtb2R1bGU7IH07XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18uZChnZXR0ZXIsICdhJywgZ2V0dGVyKTtcbiBcdFx0cmV0dXJuIGdldHRlcjtcbiBcdH07XG5cbiBcdC8vIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbFxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5vID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0eSkgeyByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iamVjdCwgcHJvcGVydHkpOyB9O1xuXG4gXHQvLyBfX3dlYnBhY2tfcHVibGljX3BhdGhfX1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjtcblxuXG4gXHQvLyBMb2FkIGVudHJ5IG1vZHVsZSBhbmQgcmV0dXJuIGV4cG9ydHNcbiBcdHJldHVybiBfX3dlYnBhY2tfcmVxdWlyZV9fKF9fd2VicGFja19yZXF1aXJlX18ucyA9IDcpO1xuIiwiLy9sdXhlICsgYWRqdXN0YWJsZVxyXG52YXIgdG90YWxQcmljZTEgPSAnJztcclxudmFyIHRvdGFsUHJpY2UyID0gJyc7XHJcbnZhciB0b3RhbFByaWNlMyA9ICcnO1xyXG52YXIgdG90YWxQcmljZTQgPSAnJztcclxuXHJcblxyXG5mdW5jdGlvbiBsdXhlX2FkanVzdGFibGVfZGlzY291bnQob2JqKSB7XHJcblxyXG4gICAgdmFyIHBpbGxvd19vbmVfaWQgPSBcIlwiO1xyXG4gICAgdmFyIGFkanVzdGFibGVfaWQgPSBcIlwiO1xyXG4gICAgdmFyIG5ld19wcmljZSA9IDI4OTg7XHJcbiAgICB2YXIgb2dkaWZmID0gXCJcIjtcclxuICAgIHZhciBtYXR0cmVzc19zaXplID0gXCJcIjtcclxuICAgIHZhciBkaXNjb3VudF9hbW91bnQgPSBcIlwiO1xyXG4gICAgdmFyIGluY2x1ZGVkX2l0ZW1zID0gXCJcIjtcclxuICAgIHZhciBpbmNsdWRlZF9pdGVtc18yID0gXCJcIjtcclxuICAgIHZhciBidW5kbGVfaWQgPSBcIlwiO1xyXG4gICAgdmFyIGNvdXBvbiA9ICcnO1xyXG4gICAgdmFyIG9wdGFkZG9uID0gJyc7XHJcblxyXG5cclxuICAgIC8vY2hvb3NlIGJ1bmRsZSBzaXplc1xyXG4gICAgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWxhJykudmFsKCkgPT0gJ3hsbWF0Jykge1xyXG4gICAgICAgIHZhciBuZXdfcHJpY2UgPSBNYXRoLnJvdW5kKDE3NDkuNTApOyAvLyBuZXcgcHJpY2VcclxuICAgICAgICB2YXIgb3JpZ2luYWxfcHJpY2UgPSAyMTQ5OyAvLyBvcmlnaW5hbCBwcmljZVxyXG4gICAgICAgIHZhciBtYXR0cmVzc19zaXplID0gXCJ0d2luIHhsIHNpemVcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXMgPSBcIkdob3N0QmVkIEx1eGUgVHdpbiBYTCBNYXR0cmVzc1wiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtc18yID0gXCJBIG1hdGNoaW5nwqBmdWxseSBhZGp1c3RhYmxlLCB3aXJlbGVzcyByZW1vdGUtY29udHJvbGxlZCBCZWQgQmFzZSBcIjtcclxuICAgICAgICB2YXIgZGlzY291bnRfYW1vdW50ID0gXCIkMzk5LjUwXCI7XHJcblxyXG4gICAgICAgIHZhciBidW5kbGVfaWQgPSA0NjU5NzM7IC8vIGJ1bmRsZSBwcm9kdWN0IFxyXG4gICAgICAgIHRvdGFsUHJpY2UgPSBuZXdfcHJpY2U7XHJcblxyXG4gICAgICAgIGNvdXBvbiA9IFwiTFRMQVRXSU5YTFwiOyAvLyBjb3Vwb24gY29kZVxyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4XCIpLmF0dHIoXCJzcmNcIiwgXCJodHRwczovL3d3dy5naG9zdGJlZC5jb20vd3AtY29udGVudC91cGxvYWRzLzIwMTkvMDEvVGhlX2x1eGVfYWRqdXN0YWJsZV9iYXNlX2NvbWJvX3YyLmpwZ1wiKTtcclxuXHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWxhJykudmFsKCkgPT0gJ3Fubm1hdCcpIHtcclxuICAgICAgICB2YXIgbmV3X3ByaWNlID0gTWF0aC5yb3VuZCgyMDc0LjUwKTsgLy8gbmV3IHByaWNlXHJcbiAgICAgICAgdmFyIG9yaWdpbmFsX3ByaWNlID0gMjU3NDsgLy8gb3JpZ2luYWwgcHJpY2VcclxuICAgICAgICB2YXIgbWF0dHJlc3Nfc2l6ZSA9IFwicXVlZW4gc2l6ZVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtcyA9IFwiR2hvc3RCZWQgTHV4ZSBRdWVlbiBNYXR0cmVzc1wiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtc18yID0gXCJBIG1hdGNoaW5nwqBmdWxseSBhZGp1c3RhYmxlLCB3aXJlbGVzcyByZW1vdGUtY29udHJvbGxlZCBCZWQgQmFzZSBcIjtcclxuICAgICAgICB2YXIgZGlzY291bnRfYW1vdW50ID0gXCIkNDk5LjUwXCI7XHJcblxyXG4gICAgICAgIHZhciBidW5kbGVfaWQgPSA0NjU5NzQ7IC8vIGJ1bmRsZSBwcm9kdWN0IFxyXG4gICAgICAgIHRvdGFsUHJpY2UgPSBuZXdfcHJpY2U7XHJcblxyXG4gICAgICAgIGNvdXBvbiA9IFwiTFRMQVFVRUVOXCI7IC8vIGNvdXBvbiBjb2RlXHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXhcIikuYXR0cihcInNyY1wiLCBcImh0dHBzOi8vd3d3Lmdob3N0YmVkLmNvbS93cC1jb250ZW50L3VwbG9hZHMvMjAxOS8wMS9UaGVfbHV4ZV9hZGp1c3RhYmxlX2Jhc2VfY29tYm9fdjIuanBnXCIpO1xyXG5cclxuICAgIH0gZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtbGEnKS52YWwoKSA9PSAna25nbWF0Jykge1xyXG4gICAgICAgIHZhciBuZXdfcHJpY2UgPSAyNjg0O1xyXG4gICAgICAgIHZhciBvcmlnaW5hbF9wcmljZSA9IDM0ODM7XHJcbiAgICAgICAgdmFyIG1hdHRyZXNzX3NpemUgPSBcImtpbmcgc2l6ZVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtcyA9IFwiR2hvc3RCZWQgTHV4ZSBLaW5nIE1hdHRyZXNzXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIkEgbWF0Y2hpbmfCoGZ1bGx5IGFkanVzdGFibGUsIHdpcmVsZXNzIHJlbW90ZS1jb250cm9sbGVkIEJlZCBCYXNlIFwiO1xyXG4gICAgICAgIHZhciBkaXNjb3VudF9hbW91bnQgPSBcIiQ3OTlcIjtcclxuXHJcbiAgICAgICAgdmFyIGJ1bmRsZV9pZCA9IDQ2NTk3NTsgLy8gYnVuZGxlIHByb2R1Y3QgXHJcbiAgICAgICAgdG90YWxQcmljZSA9IG5ld19wcmljZTtcclxuXHJcbiAgICAgICAgY291cG9uID0gXCJMVExBS0lOR1wiOyAvLyBjb3Vwb24gY29kZVxyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4XCIpLmF0dHIoXCJzcmNcIiwgXCJodHRwczovL3d3dy5naG9zdGJlZC5jb20vd3AtY29udGVudC91cGxvYWRzLzIwMTkvMDEvVGhlX2x1eGVfYWRqdXN0YWJsZV9iYXNlX2NvbWJvX3YyLmpwZ1wiKTtcclxuXHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWxhJykudmFsKCkgPT0gJ3NwbHRraW5nJykge1xyXG4gICAgICAgIHZhciBuZXdfcHJpY2UgPSAzNDk5O1xyXG4gICAgICAgIHZhciBvcmlnaW5hbF9wcmljZSA9IDQyOTg7XHJcbiAgICAgICAgdmFyIG1hdHRyZXNzX3NpemUgPSBcInNwbGl0IGtpbmcgc2l6ZVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtcyA9IFwiMiBHaG9zdEJlZCBMdXhlIFR3aW4gWEwgTWF0dHJlc3Nlc1wiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtc18yID0gXCIyIFR3aW4gWEwgbWF0Y2hpbmfCoGZ1bGx5IGFkanVzdGFibGUsIHdpcmVsZXNzIHJlbW90ZS1jb250cm9sbGVkIGJlZCBiYXNlXCI7XHJcbiAgICAgICAgdmFyIGRpc2NvdW50X2Ftb3VudCA9IFwiJDc5OVwiO1xyXG5cclxuICAgICAgICB2YXIgYnVuZGxlX2lkID0gNDY1OTc2OyAvLyBidW5kbGUgcHJvZHVjdCBcclxuICAgICAgICB0b3RhbFByaWNlID0gbmV3X3ByaWNlO1xyXG5cclxuICAgICAgICBjb3Vwb24gPSBcIkxUTEFTUExJVEtJTkdcIjsgLy8gY291cG9uIGNvZGVcclxuICAgICAgICAkKFwiI2x1eGUtb3ItZmxleFwiKS5hdHRyKFwic3JjXCIsIFwiaHR0cHM6Ly93d3cuZ2hvc3RiZWQuY29tL3dwLWNvbnRlbnQvdXBsb2Fkcy8yMDE5LzAxL1RoZV9sdXhlX2FkanVzdGFibGVfYmFzZV9jb21ib192Mi5qcGdcIik7XHJcblxyXG4gICAgICAgICAgICAvL2hlcmUgc3RhcnRzIHRoZSBmbGV4IG9wdGlvbnNcclxuICAgIH0gZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtbGEnKS52YWwoKSA9PSAneGxtYXQtZmxleCcpIHtcclxuICAgICAgICB2YXIgbmV3X3ByaWNlID0gTWF0aC5yb3VuZCgxNjQ5LjUwKTsgLy8gbmV3IHByaWNlXHJcbiAgICAgICAgdmFyIG9yaWdpbmFsX3ByaWNlID0gMjA0OTsgLy8gb3JpZ2luYWwgcHJpY2VcclxuICAgICAgICB2YXIgbWF0dHJlc3Nfc2l6ZSA9IFwidHdpbiB4bCBzaXplXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zID0gXCJHaG9zdEJlZCBGbGV4IFR3aW4gWEwgTWF0dHJlc3NcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXNfMiA9IFwiQSBtYXRjaGluZ8KgZnVsbHkgYWRqdXN0YWJsZSwgd2lyZWxlc3MgcmVtb3RlLWNvbnRyb2xsZWQgQmVkIEJhc2UgXCI7XHJcbiAgICAgICAgdmFyIGRpc2NvdW50X2Ftb3VudCA9IFwiJDM5OS41MFwiO1xyXG5cclxuICAgICAgICB2YXIgYnVuZGxlX2lkID0gNDY1OTc3OyAvLyBidW5kbGUgcHJvZHVjdCBcclxuICAgICAgICB0b3RhbFByaWNlID0gbmV3X3ByaWNlO1xyXG5cclxuICAgICAgICBjb3Vwb24gPSBcIkxURkFUV0lOWExcIjsgLy8gY291cG9uIGNvZGVcclxuXHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXhcIikuYXR0cihcInNyY1wiLCBcImh0dHBzOi8vd3d3Lmdob3N0YmVkLmNvbS93cC1jb250ZW50L3VwbG9hZHMvMjAxOS8wMS9GbGV4LUhlcm8tSW1hZ2VzLXYzLmpwZ1wiKTtcclxuXHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWxhJykudmFsKCkgPT0gJ3Fubm1hdC1mbGV4Jykge1xyXG4gICAgICAgIHZhciBuZXdfcHJpY2UgPSBNYXRoLnJvdW5kKDE5ODQuNTApOyAvLyBuZXcgcHJpY2VcclxuICAgICAgICB2YXIgb3JpZ2luYWxfcHJpY2UgPSAyNDg0OyAvLyBvcmlnaW5hbCBwcmljZVxyXG4gICAgICAgIHZhciBtYXR0cmVzc19zaXplID0gXCJxdWVlbiBzaXplXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zID0gXCJHaG9zdEJlZCBGbGV4IFF1ZWVuIE1hdHRyZXNzXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIkEgbWF0Y2hpbmfCoGZ1bGx5IGFkanVzdGFibGUsIHdpcmVsZXNzIHJlbW90ZS1jb250cm9sbGVkIEJlZCBCYXNlIFwiO1xyXG4gICAgICAgIHZhciBkaXNjb3VudF9hbW91bnQgPSBcIiQ0OTkuNTBcIjtcclxuXHJcbiAgICAgICAgdmFyIGJ1bmRsZV9pZCA9IDQ2NTk3ODsgLy8gYnVuZGxlIHByb2R1Y3QgXHJcbiAgICAgICAgdG90YWxQcmljZSA9IG5ld19wcmljZTtcclxuXHJcbiAgICAgICAgY291cG9uID0gXCJMVEZBUVVFRU5cIjsgLy8gY291cG9uIGNvZGVcclxuICAgICAgICAkKFwiI2x1eGUtb3ItZmxleFwiKS5hdHRyKFwic3JjXCIsIFwiaHR0cHM6Ly93d3cuZ2hvc3RiZWQuY29tL3dwLWNvbnRlbnQvdXBsb2Fkcy8yMDE5LzAxL0ZsZXgtSGVyby1JbWFnZXMtdjMuanBnXCIpO1xyXG5cclxuICAgIH0gZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtbGEnKS52YWwoKSA9PSAna25nbWF0LWZsZXgnKSB7XHJcbiAgICAgICAgdmFyIG5ld19wcmljZSA9IDI1ODQ7XHJcbiAgICAgICAgdmFyIG9yaWdpbmFsX3ByaWNlID0gMzM4MztcclxuICAgICAgICB2YXIgbWF0dHJlc3Nfc2l6ZSA9IFwia2luZyBzaXplXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zID0gXCJHaG9zdEJlZCBGbGV4IEtpbmcgTWF0dHJlc3NcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXNfMiA9IFwiQSBtYXRjaGluZ8KgZnVsbHkgYWRqdXN0YWJsZSwgd2lyZWxlc3MgcmVtb3RlLWNvbnRyb2xsZWQgQmVkIEJhc2UgXCI7XHJcbiAgICAgICAgdmFyIGRpc2NvdW50X2Ftb3VudCA9IFwiJDc5OVwiO1xyXG5cclxuICAgICAgICB2YXIgYnVuZGxlX2lkID0gNDY1OTc5OyAvLyBidW5kbGUgcHJvZHVjdCBcclxuICAgICAgICB0b3RhbFByaWNlID0gbmV3X3ByaWNlO1xyXG5cclxuICAgICAgICBjb3Vwb24gPSBcIkxURkFLSU5HXCI7IC8vIGNvdXBvbiBjb2RlXHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXhcIikuYXR0cihcInNyY1wiLCBcImh0dHBzOi8vd3d3Lmdob3N0YmVkLmNvbS93cC1jb250ZW50L3VwbG9hZHMvMjAxOS8wMS9GbGV4LUhlcm8tSW1hZ2VzLXYzLmpwZ1wiKTtcclxuXHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWxhJykudmFsKCkgPT0gJ3NwbHRraW5nLWZsZXgnKSB7XHJcbiAgICAgICAgdmFyIG5ld19wcmljZSA9IDMyOTk7XHJcbiAgICAgICAgdmFyIG9yaWdpbmFsX3ByaWNlID0gNDA5ODtcclxuICAgICAgICB2YXIgbWF0dHJlc3Nfc2l6ZSA9IFwic3BsaXQga2luZyBzaXplXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zID0gXCIyIEdob3N0QmVkIEZsZXggVHdpbiBYTCBNYXR0cmVzc2VzXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIjIgVHdpbiBYTCBtYXRjaGluZ8KgZnVsbHkgYWRqdXN0YWJsZSwgd2lyZWxlc3MgcmVtb3RlLWNvbnRyb2xsZWQgYmVkIGJhc2VcIjtcclxuICAgICAgICB2YXIgZGlzY291bnRfYW1vdW50ID0gXCIkNzk5XCI7XHJcblxyXG4gICAgICAgIHZhciBidW5kbGVfaWQgPSA0NjU5ODA7IC8vIGJ1bmRsZSBwcm9kdWN0IFxyXG4gICAgICAgIHRvdGFsUHJpY2UgPSBuZXdfcHJpY2U7XHJcblxyXG4gICAgICAgIGNvdXBvbiA9IFwiTFRGQVNQTElUS0lOR1wiOyAvLyBjb3Vwb24gY29kZVxyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4XCIpLmF0dHIoXCJzcmNcIiwgXCJodHRwczovL3d3dy5naG9zdGJlZC5jb20vd3AtY29udGVudC91cGxvYWRzLzIwMTkvMDEvRmxleC1IZXJvLUltYWdlcy12My5qcGdcIik7XHJcbiAgICB9XHJcblxyXG4gICAgdG90YWxQcmljZTEgPSBuZXdfcHJpY2U7XHJcblxyXG4gICAgdmFyIGRwcmljZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcHJpY2VfMScpO1xyXG4gICAgZHByaWNlLmlubmVySFRNTCA9IFwiJFwiICsgbmV3X3ByaWNlO1xyXG5cclxuICAgIHZhciBvZ3ByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29ncHJpY2VfMScpO1xyXG4gICAgdmFyIG9nY2hhbmdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29nY2hhbmdlXzEnKTtcclxuICAgIG9ncHJpY2UuaW5uZXJIVE1MID0gXCIkXCIgKyBvcmlnaW5hbF9wcmljZTtcclxuICAgIG9nY2hhbmdlLmlubmVySFRNTCA9IFwiKCRcIiArIChvcmlnaW5hbF9wcmljZSAtIG5ld19wcmljZSkgKyBcIiBPRkYpXCI7XHJcblxyXG4gICAgLy92YXIgZHNpemUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHNpemUxJyk7XHJcbiAgICAvLyBkc2l6ZS5pbm5lckhUTUwgPSBtYXR0cmVzc19zaXplO1xyXG5cclxuICAgIHZhciBpbmNsdWRlZ3JvdXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWxpbmUtcC1sYScpO1xyXG4gICAgaW5jbHVkZWdyb3VwLmlubmVySFRNTCA9IGluY2x1ZGVkX2l0ZW1zO1xyXG5cclxuICAgIHZhciBpbmNsdWRlZ3JvdXBfMiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtbGluZS1wLWxhXzInKTtcclxuICAgIGluY2x1ZGVncm91cF8yLmlubmVySFRNTCA9IGluY2x1ZGVkX2l0ZW1zXzI7XHJcblxyXG4gICAgLy8gdmFyIGRpc2NyYXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc2NyYXRlMScpO1xyXG4gICAgLy8gZGlzY3JhdGUuaW5uZXJIVE1MID0gZGlzY291bnRfYW1vdW50O1xyXG5cclxuICAgIHZhciBsaW5rc0NvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwibGlua3NDb250YWluZXJfMVwiKTtcclxuICAgIGxpbmtzQ29udGFpbmVyLmlubmVySFRNTCA9IFwiPGEgaHJlZj1cXFwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9XCIgKyBidW5kbGVfaWQgKyBcIiZhcHBseV9jb3Vwb249XCIgKyBjb3Vwb24gKyBcIlxcXCIgc3R5bGU9XFxcInRleHQtZGVjb3JhdGlvbjpub25lO1xcXCI+PHNwYW4gY2xhc3M9XFxcImN1c3RvbS1jYXJ0LXNob3BcXFwiPkJ1eSBOb3c8L3NwYW4+PC9hPlwiO1xyXG59XHJcbi8vIyBzb3VyY2VVUkw9cGVuLmpzXHJcbmZ1bmN0aW9uIGFmZmlybVVwZGF0ZTEob2JqKSB7XHJcblxyXG4gICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTFcIikuYXR0cihcImRhdGEtYW1vdW50XCIsIHRvdGFsUHJpY2UxICsgXCIwMFwiKTtcclxuXHJcbiAgICBpZiAodG90YWxQcmljZTEgPD0gJzEwMDAnKSB7XHJcbiAgICAgICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTFcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIiwgXCJwcm9tb19zZXRfcHFfMVwiKTtcclxuICAgIH0gZWxzZSBpZiAodG90YWxQcmljZTEgPD0gJzE1MDAnKSB7XHJcbiAgICAgICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTFcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIiwgXCJwcm9tb19zZXRfcHFfMlwiKTtcclxuICAgIH0gZWxzZSBpZiAodG90YWxQcmljZTEgPD0gJzI0NTAnKSB7XHJcbiAgICAgICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTFcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIiwgXCJwcm9tb19zZXRfcHFfM1wiKTtcclxuICAgIH0gZWxzZSBpZiAodG90YWxQcmljZTEgPiAnMjQ1MScpIHtcclxuICAgICAgICAkKFwiI2FmZmlybS1hcy1sb3ctYXMtMVwiKS5hdHRyKFwiZGF0YS1wcm9tby1pZFwiLCBcInByb21vX3NldF9wcV80XCIpO1xyXG4gICAgfVxyXG4gICAgYWZmaXJtLnVpLnJlZnJlc2goKTtcclxufVxyXG5cclxuLy9UaGUgSGVhZC10by1Ub2UgTHV4ZSBCdW5kbGVcclxuZnVuY3Rpb24gaGVhZF90b190b2VfYnVuZGxlX2Rpc2NvdW50KG9iaikge1xyXG5cclxuICAgIHZhciBuZXdfcHJpY2UgPSAyODk4O1xyXG4gICAgdmFyIG9nZGlmZiA9IFwiXCI7XHJcbiAgICB2YXIgbWF0dHJlc3Nfc2l6ZSA9IFwiXCI7XHJcbiAgICB2YXIgZGlzY291bnRfYW1vdW50ID0gXCIkMzUwXCI7XHJcbiAgICB2YXIgaW5jbHVkZWRfaXRlbXMgPSBcIlwiO1xyXG4gICAgdmFyIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIlwiO1xyXG4gICAgdmFyIGJ1bmRsZV9pZCA9IFwiXCI7XHJcbiAgICB2YXIgY291cG9uID0gJyc7XHJcbiAgICB2YXIgb3B0YWRkb24gPSAnJztcclxuICAgIHZhciBkaXNjb3VudCA9Jyc7XHJcblxyXG5cclxuICAgIC8vY2hvb3NlIGJ1bmRsZSBzaXplc1xyXG4gICAgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWh0dGInKS52YWwoKSA9PSAneGxtYXQnKSB7XHJcbiAgICAgICAgdmFyIG5ld19wcmljZSA9IDIyMTk7IC8vIG5ldyBwcmljZVxyXG4gICAgICAgIHZhciBvcmlnaW5hbF9wcmljZSA9IDI0NTk7IC8vIG9yaWdpbmFsIHByaWNlXHJcbiAgICAgICAgdmFyIG1hdHRyZXNzX3NpemUgPSBcInR3aW4geGwgc2l6ZVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtcyA9IFwiR2hvc3RCZWQgTHV4ZSBUd2luIFhMIE1hdHRyZXNzXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIkEgZnVsbHkgYWRqdXN0YWJsZSwgd2lyZWxlc3MgcmVtb3RlLWNvbnRyb2xsZWQgYmVkIGJhc2VcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXNfMyA9IFwiMSBDb29saW5nIEdob3N0UGlsbG93c1wiO1xyXG4gICAgICAgIHZhciBkaXNjb3VudF9hbW91bnQgPSBcIiQyNDBcIjtcclxuICAgICAgICBkaXNjb3VudCA9IDI0MDtcclxuXHJcbiAgICAgICAgdmFyIGJ1bmRsZV9pZCA9IDQ2NTk0NzsgLy8gYnVuZGxlIHByb2R1Y3QgXHJcbiAgICAgIC8vICB0b3RhbFByaWNlID0gbmV3X3ByaWNlO1xyXG5cclxuICAgICAgICBjb3Vwb24gPSBcImx1eGVidW5kbGV4bFwiOyAvLyBjb3Vwb24gY29kZVxyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4MlwiKS5hdHRyKFwic3JjXCIsIFwiaHR0cHM6Ly93d3cuZ2hvc3RiZWQuY29tL3dwLWNvbnRlbnQvdXBsb2Fkcy8yMDE5LzAzL2x1eGUtaGVhZC10by10b2UtZ2hvc3RiZWQtYnVuZGxlLTEuanBnXCIpO1xyXG5cclxuICAgIH0gZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtaHR0YicpLnZhbCgpID09ICdxbm5tYXQnKSB7XHJcbiAgICAgICAgdmFyIG5ld19wcmljZSA9IDI1MDQ7IC8vIG5ldyBwcmljZVxyXG4gICAgICAgIHZhciBvcmlnaW5hbF9wcmljZSA9IDI5Mjk7IC8vIG9yaWdpbmFsIHByaWNlXHJcbiAgICAgICAgdmFyIG1hdHRyZXNzX3NpemUgPSBcInF1ZWVuIHNpemVcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXMgPSBcIkdob3N0QmVkIEx1eGUgUXVlZW4gTWF0dHJlc3NcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXNfMiA9IFwiQSBmdWxseSBhZGp1c3RhYmxlLCB3aXJlbGVzcyByZW1vdGUtY29udHJvbGxlZCBiZWQgYmFzZVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtc18zID0gXCIyIENvb2xpbmcgR2hvc3RQaWxsb3dzXCI7XHJcbiAgICAgICAgdmFyIGRpc2NvdW50X2Ftb3VudCA9IFwiJDQyNVwiO1xyXG4gICAgICAgIGRpc2NvdW50ID0gNDI1O1xyXG5cclxuICAgICAgICB2YXIgYnVuZGxlX2lkID0gNDY1OTQ4OyAvLyBidW5kbGUgcHJvZHVjdCBcclxuICAgICAgLy8gIHRvdGFsUHJpY2UgPSBuZXdfcHJpY2U7XHJcblxyXG4gICAgICAgIGNvdXBvbiA9IFwibHV4ZWJ1bmRsZXFuXCI7IC8vIGNvdXBvbiBjb2RlXHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXgyXCIpLmF0dHIoXCJzcmNcIiwgXCJodHRwczovL3d3dy5naG9zdGJlZC5jb20vd3AtY29udGVudC91cGxvYWRzLzIwMTkvMDMvbHV4ZS1oZWFkLXRvLXRvZS1naG9zdGJlZC1idW5kbGUtMS5qcGdcIik7XHJcblxyXG4gICAgfSBlbHNlIGlmICgkKCcubWF0dHJlc3Mtc2l6ZS1odHRiJykudmFsKCkgPT0gJ2tuZ21hdCcpIHtcclxuICAgICAgICB2YXIgbmV3X3ByaWNlID0gMzQwODtcclxuICAgICAgICB2YXIgb3JpZ2luYWxfcHJpY2UgPSAzODg4O1xyXG4gICAgICAgIHZhciBtYXR0cmVzc19zaXplID0gXCJraW5nIHNpemVcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXMgPSBcIkdob3N0QmVkIEx1eGUgS2luZyBNYXR0cmVzc1wiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtc18yID0gXCJBIGZ1bGx5IGFkanVzdGFibGUsIHdpcmVsZXNzIHJlbW90ZS1jb250cm9sbGVkIGJlZCBiYXNlXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zXzMgPSBcIjIgQ29vbGluZyBHaG9zdFBpbGxvd3NcIjtcclxuICAgICAgICB2YXIgZGlzY291bnRfYW1vdW50ID0gXCIkNDgwXCI7XHJcbiAgICAgICAgZGlzY291bnQgPSA0ODA7XHJcblxyXG4gICAgICAgIHZhciBidW5kbGVfaWQgPSA0NjU5NDk7IC8vIGJ1bmRsZSBwcm9kdWN0IFxyXG4gICAgICAvLyAgdG90YWxQcmljZSA9IG5ld19wcmljZTtcclxuXHJcbiAgICAgICAgY291cG9uID0gXCJsdXhlYnVuZGxla2dcIjsgLy8gY291cG9uIGNvZGVcclxuICAgICAgICAkKFwiI2x1eGUtb3ItZmxleDJcIikuYXR0cihcInNyY1wiLCBcImh0dHBzOi8vd3d3Lmdob3N0YmVkLmNvbS93cC1jb250ZW50L3VwbG9hZHMvMjAxOS8wMy9sdXhlLWhlYWQtdG8tdG9lLWdob3N0YmVkLWJ1bmRsZS0xLmpwZ1wiKTtcclxuXHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWh0dGInKS52YWwoKSA9PSAnc3BsdGtpbmcnKSB7XHJcbiAgICAgICAgdmFyIG5ld19wcmljZSA9IDQxNzM7XHJcbiAgICAgICAgdmFyIG9yaWdpbmFsX3ByaWNlID0gNDcwMztcclxuICAgICAgICB2YXIgbWF0dHJlc3Nfc2l6ZSA9IFwic3BsaXQga2luZyBzaXplXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zID0gXCIyIEdob3N0QmVkIEx1eGUgVHdpbiBYTCBNYXR0cmVzc2VzXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIjIgVHdpbiBYTCBmdWxseSBhZGp1c3RhYmxlLCB3aXJlbGVzcyByZW1vdGUtY29udHJvbGxlZCBiZWQgYmFzZVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtc18zID0gXCIyIENvb2xpbmcgR2hvc3RQaWxsb3dzXCI7XHJcbiAgICAgICAgdmFyIGRpc2NvdW50X2Ftb3VudCA9IFwiJDUzMFwiO1xyXG4gICAgICAgIGRpc2NvdW50ID0gNTMwO1xyXG5cclxuICAgICAgICB2YXIgYnVuZGxlX2lkID0gNDY1OTUwOyAvLyBidW5kbGUgcHJvZHVjdCBcclxuICAgICAgLy8gIHRvdGFsUHJpY2UgPSBuZXdfcHJpY2U7XHJcblxyXG4gICAgICAgIGNvdXBvbiA9IFwibHV4ZWJ1bmRsZXNrXCI7IC8vIGNvdXBvbiBjb2RlXHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXgyXCIpLmF0dHIoXCJzcmNcIiwgXCJodHRwczovL3d3dy5naG9zdGJlZC5jb20vd3AtY29udGVudC91cGxvYWRzLzIwMTkvMDMvbHV4ZS1oZWFkLXRvLXRvZS1naG9zdGJlZC1idW5kbGUtMS5qcGdcIik7XHJcblxyXG4gICAgfVxyXG4gICAgIC8vZmxleCBvcHRpb25zXHJcbiAgICBlbHNlIGlmICgkKCcubWF0dHJlc3Mtc2l6ZS1odHRiJykudmFsKCkgPT0gJ3hsbWF0LWZsZXgnKSB7XHJcbiAgICAgICAgZGlzY291bnQgPSAyNDA7XHJcbiAgICAgICAgdmFyIG9yaWdpbmFsX3ByaWNlID0gMjM1OTsgLy8gb3JpZ2luYWwgcHJpY2VcclxuICAgICAgICB2YXIgbWF0dHJlc3Nfc2l6ZSA9IFwidHdpbiB4bCBzaXplXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zID0gXCJHaG9zdEJlZCBGbGV4IFR3aW4gWEwgTWF0dHJlc3NcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXNfMiA9IFwiQSBmdWxseSBhZGp1c3RhYmxlLCB3aXJlbGVzcyByZW1vdGUtY29udHJvbGxlZCBiZWQgYmFzZVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtc18zID0gXCIxIENvb2xpbmcgR2hvc3RQaWxsb3dzXCI7XHJcbiAgICAgICAgdmFyIGRpc2NvdW50X2Ftb3VudCA9IFwiJDI0MFwiO1xyXG5cclxuICAgICAgICB2YXIgYnVuZGxlX2lkID0gNDY1OTUxOyAvLyBidW5kbGUgcHJvZHVjdCBcclxuICAgICAgIC8vIHRvdGFsUHJpY2UgPSBuZXdfcHJpY2U7XHJcblxyXG4gICAgICAgIGNvdXBvbiA9IFwiZmxleGJ1bmRsZXhsXCI7IC8vIGNvdXBvbiBjb2RlXHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXgyXCIpLmF0dHIoXCJzcmNcIiwgXCJodHRwczovL3d3dy5naG9zdGJlZC5jb20vd3AtY29udGVudC91cGxvYWRzLzIwMTkvMDMvbHV4ZS1oZWFkLXRvLXRvZS1naG9zdGJlZC1idW5kbGUuanBnXCIpO1xyXG5cclxuICAgIH0gZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtaHR0YicpLnZhbCgpID09ICdxbm5tYXQtZmxleCcpIHtcclxuICAgICAgICB2YXIgb3JpZ2luYWxfcHJpY2UgPSAyODM5OyAvLyBvcmlnaW5hbCBwcmljZVxyXG4gICAgICAgIGRpc2NvdW50ID0gNDI1O1xyXG4gICAgICAgIHZhciBtYXR0cmVzc19zaXplID0gXCJxdWVlbiBzaXplXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zID0gXCJHaG9zdEJlZCBGbGV4IFF1ZWVuIE1hdHRyZXNzXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIkEgZnVsbHkgYWRqdXN0YWJsZSwgd2lyZWxlc3MgcmVtb3RlLWNvbnRyb2xsZWQgYmVkIGJhc2VcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXNfMyA9IFwiMiBDb29saW5nIEdob3N0UGlsbG93c1wiO1xyXG4gICAgICAgIHZhciBkaXNjb3VudF9hbW91bnQgPSBcIiQ0MjVcIjtcclxuXHJcbiAgICAgICAgdmFyIGJ1bmRsZV9pZCA9IDQ2NTk1MjsgLy8gYnVuZGxlIHByb2R1Y3QgXHJcbiAgICAgICAvLyB0b3RhbFByaWNlID0gbmV3X3ByaWNlO1xyXG5cclxuICAgICAgICBjb3Vwb24gPSBcImZsZXhidW5kbGVxblwiOyAvLyBjb3Vwb24gY29kZVxyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4MlwiKS5hdHRyKFwic3JjXCIsIFwiaHR0cHM6Ly93d3cuZ2hvc3RiZWQuY29tL3dwLWNvbnRlbnQvdXBsb2Fkcy8yMDE5LzAzL2x1eGUtaGVhZC10by10b2UtZ2hvc3RiZWQtYnVuZGxlLmpwZ1wiKTtcclxuXHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWh0dGInKS52YWwoKSA9PSAna25nbWF0LWZsZXgnKSB7XHJcbiAgICAgICAgdmFyIG9yaWdpbmFsX3ByaWNlID0gMzc4ODtcclxuICAgICAgICB2YXIgbWF0dHJlc3Nfc2l6ZSA9IFwia2luZyBzaXplXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zID0gXCJHaG9zdEJlZCBGbGV4IEtpbmcgTWF0dHJlc3NcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXNfMiA9IFwiQSBmdWxseSBhZGp1c3RhYmxlLCB3aXJlbGVzcyByZW1vdGUtY29udHJvbGxlZCBiZWQgYmFzZVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtc18zID0gXCIyIENvb2xpbmcgR2hvc3RQaWxsb3dzXCI7XHJcbiAgICAgICAgdmFyIGRpc2NvdW50X2Ftb3VudCA9IFwiJDQ4MFwiO1xyXG4gICAgICAgIGRpc2NvdW50ID0gNDgwO1xyXG5cclxuICAgICAgICB2YXIgYnVuZGxlX2lkID0gNDY1OTUzOyAvLyBidW5kbGUgcHJvZHVjdCBcclxuICAgICAgIC8vIHRvdGFsUHJpY2UgPSBuZXdfcHJpY2U7XHJcblxyXG4gICAgICAgIGNvdXBvbiA9IFwiZmxleGJ1bmRsZWtnXCI7IC8vIGNvdXBvbiBjb2RlXHJcbiAgICAgICAgJChcIiNsdXhlLW9yLWZsZXgyXCIpLmF0dHIoXCJzcmNcIiwgXCJodHRwczovL3d3dy5naG9zdGJlZC5jb20vd3AtY29udGVudC91cGxvYWRzLzIwMTkvMDMvbHV4ZS1oZWFkLXRvLXRvZS1naG9zdGJlZC1idW5kbGUuanBnXCIpO1xyXG5cclxuICAgIH0gZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtaHR0YicpLnZhbCgpID09ICdzcGx0a2luZy1mbGV4Jykge1xyXG4gICAgICAgIGRpc2NvdW50ID0gNTMwO1xyXG4gICAgICAgIHZhciBvcmlnaW5hbF9wcmljZSA9IDQ1MDM7XHJcbiAgICAgICAgdmFyIG1hdHRyZXNzX3NpemUgPSBcInNwbGl0IGtpbmcgc2l6ZVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtcyA9IFwiMiBHaG9zdEJlZCBGbGV4IFR3aW4gWEwgTWF0dHJlc3Nlc1wiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtc18yID0gXCIyIFR3aW4gWEwgZnVsbHkgYWRqdXN0YWJsZSwgd2lyZWxlc3MgcmVtb3RlLWNvbnRyb2xsZWQgYmVkIGJhc2VcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXNfMyA9IFwiMiBDb29saW5nIEdob3N0UGlsbG93c1wiO1xyXG4gICAgICAgIHZhciBkaXNjb3VudF9hbW91bnQgPSBcIiQ1MDBcIjtcclxuXHJcbiAgICAgICAgdmFyIGJ1bmRsZV9pZCA9IDQ2NTk1NDsgLy8gYnVuZGxlIHByb2R1Y3QgXHJcbiAgICAgICAvLyB0b3RhbFByaWNlID0gbmV3X3ByaWNlO1xyXG5cclxuICAgICAgICBjb3Vwb24gPSBcImZsZXhidW5kbGVza1wiOyAvLyBjb3Vwb24gY29kZVxyXG4gICAgICAgICQoXCIjbHV4ZS1vci1mbGV4MlwiKS5hdHRyKFwic3JjXCIsIFwiaHR0cHM6Ly93d3cuZ2hvc3RiZWQuY29tL3dwLWNvbnRlbnQvdXBsb2Fkcy8yMDE5LzAzL2x1eGUtaGVhZC10by10b2UtZ2hvc3RiZWQtYnVuZGxlLmpwZ1wiKTtcclxuXHJcbiAgICB9XHJcblxyXG5cclxuICAgIHRvdGFsUHJpY2UyID0gbmV3X3ByaWNlO1xyXG4gICAgbmV3X3ByaWNlID0gb3JpZ2luYWxfcHJpY2UgLSBkaXNjb3VudDtcclxuXHJcbiAgICB2YXIgZHByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RwcmljZV8yJyk7XHJcbiAgICBkcHJpY2UuaW5uZXJIVE1MID0gXCIkXCIgKyBuZXdfcHJpY2U7XHJcblxyXG4gICAgdmFyIG9ncHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb2dwcmljZV8yJyk7XHJcbiAgICB2YXIgb2djaGFuZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb2djaGFuZ2VfMicpO1xyXG4gICAgb2dwcmljZS5pbm5lckhUTUwgPSBcIiRcIiArIG9yaWdpbmFsX3ByaWNlO1xyXG4gICAgb2djaGFuZ2UuaW5uZXJIVE1MID0gXCIoJFwiICsgKG9yaWdpbmFsX3ByaWNlIC0gbmV3X3ByaWNlKSArIFwiIE9GRilcIjtcclxuXHJcbiAgICAvL3ZhciBkc2l6ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkc2l6ZTEnKTtcclxuICAgIC8vIGRzaXplLmlubmVySFRNTCA9IG1hdHRyZXNzX3NpemU7XHJcblxyXG4gICAgdmFyIGluY2x1ZGVncm91cCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtbGluZS1odHRiJyk7XHJcbiAgICBpbmNsdWRlZ3JvdXAuaW5uZXJIVE1MID0gaW5jbHVkZWRfaXRlbXM7XHJcblxyXG4gICAgdmFyIGluY2x1ZGVncm91cF8yID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1saW5lLWh0dGJfMicpO1xyXG4gICAgaW5jbHVkZWdyb3VwXzIuaW5uZXJIVE1MID0gaW5jbHVkZWRfaXRlbXNfMjtcclxuXHJcbiAgICB2YXIgaW5jbHVkZWdyb3VwXzMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWxpbmUtaHR0Yl8zJyk7XHJcbiAgICBpbmNsdWRlZ3JvdXBfMy5pbm5lckhUTUwgPSBpbmNsdWRlZF9pdGVtc18zO1xyXG5cclxuICAgIC8vIHZhciBkaXNjcmF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNjcmF0ZTEnKTtcclxuICAgIC8vIGRpc2NyYXRlLmlubmVySFRNTCA9IGRpc2NvdW50X2Ftb3VudDtcclxuXHJcbiAgICB2YXIgbGlua3NDb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImxpbmtzQ29udGFpbmVyXzJcIik7XHJcbiAgICBsaW5rc0NvbnRhaW5lci5pbm5lckhUTUwgPSBcIjxhIGhyZWY9XFxcIi9jaGVja291dC8/ZmlsbF9jYXJ0PVwiICsgYnVuZGxlX2lkICsgXCImYXBwbHlfY291cG9uPVwiICsgY291cG9uICsgXCJcXFwiIHN0eWxlPVxcXCJ0ZXh0LWRlY29yYXRpb246bm9uZTtcXFwiPjxzcGFuIGNsYXNzPVxcXCJjdXN0b20tY2FydC1zaG9wXFxcIj5CdXkgTm93PC9zcGFuPjwvYT5cIjtcclxufVxyXG4vLyMgc291cmNlVVJMPXBlbi5qc1xyXG5mdW5jdGlvbiBhZmZpcm1VcGRhdGUyKG9iaikge1xyXG5cclxuICAgICQoXCIjYWZmaXJtLWFzLWxvdy1hcy0yXCIpLmF0dHIoXCJkYXRhLWFtb3VudFwiLCB0b3RhbFByaWNlMiArIFwiMDBcIik7XHJcblxyXG4gICAgaWYgKHRvdGFsUHJpY2UyIDw9ICcxMDAwJykge1xyXG4gICAgICAgICQoXCIjYWZmaXJtLWFzLWxvdy1hcy0yXCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsIFwicHJvbW9fc2V0X3BxXzFcIik7XHJcbiAgICB9IGVsc2UgaWYgKHRvdGFsUHJpY2UyIDw9ICcxNTAwJykge1xyXG4gICAgICAgICQoXCIjYWZmaXJtLWFzLWxvdy1hcy0yXCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsIFwicHJvbW9fc2V0X3BxXzJcIik7XHJcbiAgICB9IGVsc2UgaWYgKHRvdGFsUHJpY2UyIDw9ICcyNDUwJykge1xyXG4gICAgICAgICQoXCIjYWZmaXJtLWFzLWxvdy1hcy0yXCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsIFwicHJvbW9fc2V0X3BxXzNcIik7XHJcbiAgICB9IGVsc2UgaWYgKHRvdGFsUHJpY2UyID4gJzI0NTEnKSB7XHJcbiAgICAgICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTJcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIiwgXCJwcm9tb19zZXRfcHFfNFwiKTtcclxuICAgIH1cclxuICAgIGFmZmlybS51aS5yZWZyZXNoKCk7XHJcbn1cclxuXHJcblxyXG5cclxuLy9UaGUgR2hvc3RCZWQgQ29tZm9ydCBCdW5kbGVzXHJcbmZ1bmN0aW9uIGdob3NiZWRfY29tZm9ydF9idW5kbGUob2JqKSB7XHJcblxyXG5cclxuICAgIHZhciBuZXdfcHJpY2UgPSAyODk4O1xyXG4gICAgdmFyIG9nZGlmZiA9IFwiXCI7XHJcbiAgICB2YXIgbWF0dHJlc3Nfc2l6ZSA9IFwiXCI7XHJcbiAgICB2YXIgZGlzY291bnRfYW1vdW50ID0gXCIkMzUwXCI7XHJcbiAgICB2YXIgaW5jbHVkZWRfaXRlbXMgPSBcIlwiO1xyXG4gICAgdmFyIGJ1bmRsZV9pZCA9IFwiXCI7XHJcbiAgICB2YXIgY291cG9uID0gJyc7XHJcbiAgICB2YXIgb3B0YWRkb24gPSAnJztcclxuXHJcbiAgICAvL2Nob29zZSBidW5kbGUgc2l6ZXNcclxuXHJcbiAgICBpZiAoJCgnLm1hdHRyZXNzLXNpemUtZ2JjJykudmFsKCkgPT0gJ3hsbWF0Jykge1xyXG4gICAgICAgIHZhciBuZXdfcHJpY2UgPSAxNjM5O1xyXG4gICAgICAgIHZhciBvcmlnaW5hbF9wcmljZSA9IDE4NTQ7XHJcbiAgICAgICAgdmFyIG1hdHRyZXNzX3NpemUgPSBcInR3aW4geGwgc2l6ZVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtcyA9IFwiR2hvc3RCZWQgVHdpbiBYTCBNYXR0cmVzc1wiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtc18yID0gXCJBIGZ1bGx5IGFkanVzdGFibGUsIHdpcmVsZXNzIHJlbW90ZS1jb250cm9sbGVkIGJlZCBiYXNlXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zXzMgPSBcIjEgQ29vbGluZyBHaG9zdFBpbGxvd3NcIjtcclxuICAgICAgICB2YXIgZGlzY291bnRfYW1vdW50ID0gXCIkMjE1XCI7XHJcblxyXG4gICAgICAgIHZhciBidW5kbGVfaWQgPSA0NjU5MzE7XHJcbiAgICAgICAgdG90YWxQcmljZSA9IG5ld19wcmljZTtcclxuXHJcbiAgICAgICAgY291cG9uID0gXCJidW5kbGUyeGxcIjtcclxuXHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWdiYycpLnZhbCgpID09ICdxbm5tYXQnKSB7XHJcbiAgICAgICAgdmFyIG5ld19wcmljZSA9IDE5NDk7XHJcbiAgICAgICAgdmFyIG9yaWdpbmFsX3ByaWNlID0gMjM0OTtcclxuICAgICAgICB2YXIgbWF0dHJlc3Nfc2l6ZSA9IFwicXVlZW4gc2l6ZVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtcyA9IFwiR2hvc3RCZWQgUXVlZW4gTWF0dHJlc3NcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXNfMiA9IFwiQSBmdWxseSBhZGp1c3RhYmxlLCB3aXJlbGVzcyByZW1vdGUtY29udHJvbGxlZCBiZWQgYmFzZVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtc18zID0gXCIyIENvb2xpbmcgR2hvc3RQaWxsb3dzXCI7XHJcbiAgICAgICAgdmFyIGRpc2NvdW50X2Ftb3VudCA9IFwiJDQwMFwiO1xyXG5cclxuICAgICAgICBidW5kbGVfaWQgPSA0NjU5MzI7XHJcbiAgICAgICAgdG90YWxQcmljZSA9IG5ld19wcmljZTtcclxuXHJcbiAgICAgICAgY291cG9uID0gXCJidW5kbGUycW5cIjtcclxuICAgIH0gZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtZ2JjJykudmFsKCkgPT0gJ2tuZ21hdCcpIHtcclxuICAgICAgICB2YXIgbmV3X3ByaWNlID0gMjc0ODtcclxuICAgICAgICB2YXIgb3JpZ2luYWxfcHJpY2UgPSAzMTc4O1xyXG4gICAgICAgIHZhciBtYXR0cmVzc19zaXplID0gXCJraW5nIHNpemVcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXMgPSBcIkdob3N0QmVkIEtpbmcgTWF0dHJlc3NcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXNfMiA9IFwiQSBmdWxseSBhZGp1c3RhYmxlLCB3aXJlbGVzcyByZW1vdGUtY29udHJvbGxlZCBiZWQgYmFzZVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtc18zID0gXCIyIENvb2xpbmcgR2hvc3RQaWxsb3dzXCI7XHJcbiAgICAgICAgdmFyIGRpc2NvdW50X2Ftb3VudCA9IFwiJDQzMFwiO1xyXG5cclxuICAgICAgICBidW5kbGVfaWQgPSA0NjU5NDU7XHJcbiAgICAgICAgdG90YWxQcmljZSA9IG5ld19wcmljZTtcclxuXHJcbiAgICAgICAgY291cG9uID0gXCJidW5kbGUya2dcIjtcclxuICAgIH0gZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtZ2JjJykudmFsKCkgPT0gJ3NwbHRraW5nJykge1xyXG4gICAgICAgIHZhciBuZXdfcHJpY2UgPSAzMDM4O1xyXG4gICAgICAgIHZhciBvcmlnaW5hbF9wcmljZSA9IDM0OTM7XHJcbiAgICAgICAgdmFyIG1hdHRyZXNzX3NpemUgPSBcInNwbGl0IGtpbmcgc2l6ZVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtcyA9IFwiMiBHaG9zdEJlZCBUd2luIFhMIE1hdHRyZXNzZXNcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXNfMiA9IFwiMiBUd2luIFhMIGZ1bGx5IGFkanVzdGFibGUsIHdpcmVsZXNzIHJlbW90ZS1jb250cm9sbGVkIGJlZCBiYXNlXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zXzMgPSBcIjIgQ29vbGluZyBHaG9zdFBpbGxvd3NcIjtcclxuICAgICAgICB2YXIgZGlzY291bnRfYW1vdW50ID0gXCIkNDU1XCI7XHJcblxyXG4gICAgICAgIGJ1bmRsZV9pZCA9IDQ2NTk0NjtcclxuICAgICAgICB0b3RhbFByaWNlID0gbmV3X3ByaWNlO1xyXG5cclxuICAgICAgICBjb3Vwb24gPSBcImJ1bmRsZTJza1wiO1xyXG4gICAgfVxyXG5cclxuXHJcbiAgICB0b3RhbFByaWNlMyA9IG5ld19wcmljZTtcclxuXHJcbiAgICB2YXIgZHByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RwcmljZV8zJyk7XHJcbiAgICBkcHJpY2UuaW5uZXJIVE1MID0gXCIkXCIgKyBuZXdfcHJpY2U7XHJcblxyXG4gICAgdmFyIG9ncHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb2dwcmljZV8zJyk7XHJcbiAgICB2YXIgb2djaGFuZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb2djaGFuZ2VfMycpO1xyXG4gICAgb2dwcmljZS5pbm5lckhUTUwgPSBcIiRcIiArIG9yaWdpbmFsX3ByaWNlO1xyXG4gICAgb2djaGFuZ2UuaW5uZXJIVE1MID0gXCIoJFwiICsgKG9yaWdpbmFsX3ByaWNlIC0gbmV3X3ByaWNlKSArIFwiIE9GRilcIjtcclxuXHJcbiAgICAvLyB2YXIgZHNpemUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHNpemUyJyk7XHJcbiAgICAvLyBkc2l6ZS5pbm5lckhUTUwgPSBtYXR0cmVzc19zaXplO1xyXG5cclxuICAgIHZhciBpbmNsdWRlZ3JvdXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWxpbmUtcC10Z2NiJyk7XHJcbiAgICBpbmNsdWRlZ3JvdXAuaW5uZXJIVE1MID0gaW5jbHVkZWRfaXRlbXM7XHJcblxyXG4gICAgdmFyIGluY2x1ZGVncm91cF8yID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1saW5lLXAtdGdjYl8yJyk7XHJcbiAgICBpbmNsdWRlZ3JvdXBfMi5pbm5lckhUTUwgPSBpbmNsdWRlZF9pdGVtc18yO1xyXG5cclxuICAgIHZhciBpbmNsdWRlZ3JvdXBfMyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtbGluZS1wLXRnY2JfMycpO1xyXG4gICAgaW5jbHVkZWdyb3VwXzMuaW5uZXJIVE1MID0gaW5jbHVkZWRfaXRlbXNfMztcclxuXHJcbiAgICBcclxuICAgIC8vIHZhciBkaXNjcmF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNjcmF0ZTInKTtcclxuICAgIC8vIGRpc2NyYXRlLmlubmVySFRNTCA9IGRpc2NvdW50X2Ftb3VudDtcclxuXHJcbiAgICB2YXIgbGlua3NDb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImxpbmtzQ29udGFpbmVyXzNcIik7XHJcbiAgICBsaW5rc0NvbnRhaW5lci5pbm5lckhUTUwgPSBcIjxhIGhyZWY9XFxcIi9jaGVja291dC8/ZmlsbF9jYXJ0PVwiICsgYnVuZGxlX2lkICsgXCImYXBwbHlfY291cG9uPVwiICsgY291cG9uICsgXCJcXFwiIHN0eWxlPVxcXCJ0ZXh0LWRlY29yYXRpb246bm9uZTtcXFwiPjxzcGFuIGNsYXNzPVxcXCJjdXN0b20tY2FydC1zaG9wXFxcIj5CdXkgTm93PC9zcGFuPjwvYT5cIjtcclxufVxyXG4vLyMgc291cmNlVVJMPXBlbi5qc1xyXG5mdW5jdGlvbiBhZmZpcm1VcGRhdGUzKG9iaikge1xyXG5cclxuICAgICQoXCIjYWZmaXJtLWFzLWxvdy1hcy0zXCIpLmF0dHIoXCJkYXRhLWFtb3VudFwiLCB0b3RhbFByaWNlMyArIFwiMDBcIik7XHJcblxyXG4gICAgaWYgKHRvdGFsUHJpY2UzIDw9ICcxMDAwJykge1xyXG4gICAgICAgICQoXCIjYWZmaXJtLWFzLWxvdy1hcy0zXCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsIFwicHJvbW9fc2V0X3BxXzFcIik7XHJcbiAgICB9IGVsc2UgaWYgKHRvdGFsUHJpY2UzIDw9ICcxNTAwJykge1xyXG4gICAgICAgICQoXCIjYWZmaXJtLWFzLWxvdy1hcy0zXCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsIFwicHJvbW9fc2V0X3BxXzJcIik7XHJcbiAgICB9IGVsc2UgaWYgKHRvdGFsUHJpY2UzIDw9ICcyNDUwJykge1xyXG4gICAgICAgICQoXCIjYWZmaXJtLWFzLWxvdy1hcy0zXCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsIFwicHJvbW9fc2V0X3BxXzNcIik7XHJcbiAgICB9IGVsc2UgaWYgKHRvdGFsUHJpY2UzID4gJzI0NTEnKSB7XHJcbiAgICAgICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTNcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIiwgXCJwcm9tb19zZXRfcHFfNFwiKTtcclxuICAgIH1cclxuICAgIGFmZmlybS51aS5yZWZyZXNoKCk7XHJcbn1cclxuXHJcblxyXG4vL0dob3N0QmVkIEJ1bmRsZXNcclxuZnVuY3Rpb24gZ2hvc3RiZWRfYnVuZGxlKG9iaikge1xyXG5cclxuXHJcbiAgICB2YXIgbmV3X3ByaWNlID0gODc1O1xyXG4gICAgdmFyIG9nZGlmZiA9IFwiXCI7XHJcbiAgICB2YXIgbWF0dHJlc3Nfc2l6ZSA9IFwiXCI7XHJcbiAgICB2YXIgZGlzY291bnRfYW1vdW50ID0gXCIkMTAwXCI7XHJcbiAgICB2YXIgZnJlZXBpbGxvd3MgPSBcIjMgRlJFRSBQSUxMT1dTXCI7XHJcbiAgICB2YXIgZGVhbDF2YWx1ZSA9IFwiJDE3MCBWYWx1ZVwiO1xyXG4gICAgdmFyIGJ1bmRsZV9pZCA9IFwiXCI7XHJcbiAgICB2YXIgcHByaWNlID0gMDtcclxuICAgIHZhciBjb3Vwb24gPSAnJztcclxuICAgIHZhciBvcHRhZGRvbiA9ICcnO1xyXG4gICAgdmFyIGluY2x1ZGVkX2l0ZW1zID0gXCJcIjtcclxuXHJcblxyXG4gICAgLy9jaG9vc2UgYnVuZGxlIHNpemVzXHJcbiAgICBpZiAoJCgnLm1hdHRyZXNzLXNpemUtZ2JiJykudmFsKCkgPT0gJ3R3bm1hdCcpIHtcclxuICAgICAgICB2YXIgbmV3X3ByaWNlID0gODA1O1xyXG4gICAgICAgIHZhciBvcmlnaW5hbF9wcmljZSA9IDEwMzU7XHJcbiAgICAgICAgdmFyIG1hdHRyZXNzX3NpemUgPSBcInR3aW4gc2l6ZVwiO1xyXG4gICAgICAgIHZhciBkaXNjb3VudF9hbW91bnQgPSBcIiQyMzBcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXMgPSBcIlRoZSBHaG9zdEJlZCBUd2luIE1hdHRyZXNzXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIjEgQ29vbGluZyBHaG9zdFBpbGxvd3NcIjtcclxuICAgICAgICB2YXIgYnVuZGxlX2lkID0gNDY1ODk0O1xyXG5cclxuICAgICAgICB0b3RhbFByaWNlID0gbmV3X3ByaWNlO1xyXG5cclxuICAgICAgICBjb3Vwb24gPSBcIkdCSEFSVkVZMVwiO1xyXG4gICAgfSBlbHNlIGlmICgkKCcubWF0dHJlc3Mtc2l6ZS1nYmInKS52YWwoKSA9PSAneGxtYXQnKSB7XHJcbiAgICAgICAgdmFyIG5ld19wcmljZSA9IDEwMjA7XHJcbiAgICAgICAgdmFyIG9yaWdpbmFsX3ByaWNlID0gMTI2NTtcclxuICAgICAgICB2YXIgbWF0dHJlc3Nfc2l6ZSA9IFwidHdpbiB4bCBzaXplXCI7XHJcbiAgICAgICAgdmFyIGRpc2NvdW50X2Ftb3VudCA9IFwiJDI0NVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtcyA9IFwiVGhlIEdob3N0QmVkIFR3aW4gWEwgTWF0dHJlc3NcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXNfMiA9IFwiMSBDb29saW5nIEdob3N0UGlsbG93c1wiO1xyXG4gICAgICAgIHZhciBidW5kbGVfaWQgPSA0NjU5MTk7XHJcblxyXG4gICAgICAgIHRvdGFsUHJpY2UgPSBuZXdfcHJpY2U7XHJcblxyXG4gICAgICAgIGNvdXBvbiA9IFwiR0JIQVJWRVkyXCI7XHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWdiYicpLnZhbCgpID09ICdmbGxtYXQnKSB7XHJcbiAgICAgICAgdmFyIG5ld19wcmljZSA9IDEyMDA7XHJcbiAgICAgICAgdmFyIG9yaWdpbmFsX3ByaWNlID0gMTQ4MDtcclxuICAgICAgICB2YXIgbWF0dHJlc3Nfc2l6ZSA9IFwiZnVsbCBzaXplXCI7XHJcbiAgICAgICAgdmFyIGRpc2NvdW50X2Ftb3VudCA9IFwiJDI4MFwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtcyA9IFwiVGhlIEdob3N0QmVkIEZ1bGwgTWF0dHJlc3NcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXNfMiA9IFwiMSBDb29saW5nIEdob3N0UGlsbG93c1wiO1xyXG4gICAgICAgIHZhciBidW5kbGVfaWQgPSA0NjU5MjA7XHJcbiAgICAgICAgdG90YWxQcmljZSA9IG5ld19wcmljZTtcclxuXHJcbiAgICAgICAgY291cG9uID0gXCJHQkhBUlZFWTNcIjtcclxuICAgIH0gZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtZ2JiJykudmFsKCkgPT0gJ3Fubm1hdCcpIHtcclxuICAgICAgICB2YXIgbmV3X3ByaWNlID0gMTI4NTtcclxuICAgICAgICB2YXIgb3JpZ2luYWxfcHJpY2UgPSAxNjAwO1xyXG4gICAgICAgIHZhciBtYXR0cmVzc19zaXplID0gXCJxdWVlbiBzaXplXCI7XHJcbiAgICAgICAgdmFyIGRpc2NvdW50X2Ftb3VudCA9IFwiJDMxNVwiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtcyA9IFwiVGhlIEdob3N0QmVkIFF1ZWVuIE1hdHRyZXNzXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zXzIgPSBcIjIgQ29vbGluZyBHaG9zdFBpbGxvd3NcIjtcclxuICAgICAgICBidW5kbGVfaWQgPSA0NjU5MjE7XHJcbiAgICAgICAgdG90YWxQcmljZSA9IG5ld19wcmljZTtcclxuXHJcbiAgICAgICAgY291cG9uID0gXCJHQkhBUlZFWTRcIjtcclxuICAgIH0gZWxzZSBpZiAoJCgnLm1hdHRyZXNzLXNpemUtZ2JiJykudmFsKCkgPT0gJ2tuZ21hdCcpIHtcclxuICAgICAgICB2YXIgbmV3X3ByaWNlID0gMTU0NTtcclxuICAgICAgICB2YXIgb3JpZ2luYWxfcHJpY2UgPSAxODc1O1xyXG4gICAgICAgIHZhciBtYXR0cmVzc19zaXplID0gXCJraW5nIHNpemVcIjtcclxuICAgICAgICB2YXIgZGlzY291bnRfYW1vdW50ID0gXCIkMzMwXCI7XHJcbiAgICAgICAgdmFyIGluY2x1ZGVkX2l0ZW1zID0gXCJUaGUgR2hvc3RCZWQgS2luZyBNYXR0cmVzc1wiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtc18yID0gXCIyIENvb2xpbmcgR2hvc3RQaWxsb3dzXCI7XHJcbiAgICAgICAgYnVuZGxlX2lkID0gNDY1OTIyO1xyXG4gICAgICAgIHRvdGFsUHJpY2UgPSBuZXdfcHJpY2U7XHJcblxyXG4gICAgICAgIGNvdXBvbiA9IFwiR0JIQVJWRVk1XCI7XHJcbiAgICB9IGVsc2UgaWYgKCQoJy5tYXR0cmVzcy1zaXplLWdiYicpLnZhbCgpID09ICdja2dtYXQnKSB7XHJcbiAgICAgICAgdmFyIG5ld19wcmljZSA9IDE1NjU7XHJcbiAgICAgICAgdmFyIG9yaWdpbmFsX3ByaWNlID0gMTg5NTtcclxuICAgICAgICB2YXIgbWF0dHJlc3Nfc2l6ZSA9IFwiY2FsIGtpbmcgc2l6ZVwiO1xyXG4gICAgICAgIHZhciBkaXNjb3VudF9hbW91bnQgPSBcIiQzMzBcIjtcclxuICAgICAgICB2YXIgaW5jbHVkZWRfaXRlbXMgPSBcIlRoZSBHaG9zdEJlZCBDYWwgS2luZyBNYXR0cmVzc1wiO1xyXG4gICAgICAgIHZhciBpbmNsdWRlZF9pdGVtc18yID0gXCIyIENvb2xpbmcgR2hvc3RQaWxsb3dzXCI7XHJcbiAgICAgICAgYnVuZGxlX2lkID0gNDY1OTI4O1xyXG4gICAgICAgIHRvdGFsUHJpY2UgPSBuZXdfcHJpY2U7XHJcblxyXG4gICAgICAgIGNvdXBvbiA9IFwiR0JIQVJWRVk2XCI7XHJcbiAgICB9XHJcblxyXG4gICAgdG90YWxQcmljZTQgPSBuZXdfcHJpY2U7XHJcblxyXG4gICAgdmFyIGRwcmljZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcHJpY2VfNCcpO1xyXG4gICAgZHByaWNlLmlubmVySFRNTCA9IFwiJFwiICsgbmV3X3ByaWNlO1xyXG5cclxuICAgIHZhciBvZ3ByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29ncHJpY2VfNCcpO1xyXG4gICAgdmFyIG9nY2hhbmdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29nY2hhbmdlXzQnKTtcclxuICAgIG9ncHJpY2UuaW5uZXJIVE1MID0gXCIkXCIgKyBvcmlnaW5hbF9wcmljZTtcclxuICAgIG9nY2hhbmdlLmlubmVySFRNTCA9IFwiKCRcIiArIChvcmlnaW5hbF9wcmljZSAtIG5ld19wcmljZSkgKyBcIiBPRkYpXCI7XHJcblxyXG4gICAgdmFyIGluY2x1ZGVncm91cCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtbGluZS1wLXRnYicpO1xyXG4gICAgaW5jbHVkZWdyb3VwLmlubmVySFRNTCA9IGluY2x1ZGVkX2l0ZW1zO1xyXG5cclxuICAgIHZhciBpbmNsdWRlZ3JvdXBfMiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtbGluZS1wLXRnYl8yJyk7XHJcbiAgICBpbmNsdWRlZ3JvdXBfMi5pbm5lckhUTUwgPSBpbmNsdWRlZF9pdGVtc18yO1xyXG5cclxuICAgIC8vIHZhciBkc2l6ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkc2l6ZTMnKTtcclxuICAgIC8vICBkc2l6ZS5pbm5lckhUTUwgPSBtYXR0cmVzc19zaXplO1xyXG5cclxuICAgIC8vIHZhciBkaXNjcmF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNjcmF0ZTMnKTtcclxuICAgIC8vIGRpc2NyYXRlLmlubmVySFRNTCA9IGRpc2NvdW50X2Ftb3VudCA7XHJcblxyXG5cclxuICAgIHZhciBsaW5rc0NvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwibGlua3NDb250YWluZXJfNFwiKTtcclxuICAgIGxpbmtzQ29udGFpbmVyLmlubmVySFRNTCA9IFwiPGEgaHJlZj1cXFwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9XCIgKyBidW5kbGVfaWQgKyBcIiZhcHBseV9jb3Vwb249XCIgKyBjb3Vwb24gKyBcIlxcXCIgc3R5bGU9XFxcInRleHQtZGVjb3JhdGlvbjpub25lO1xcXCI+PHNwYW4gY2xhc3M9XFxcImN1c3RvbS1jYXJ0LXNob3BcXFwiPkJ1eSBOb3c8L3NwYW4+PC9hPlwiO1xyXG59XHJcbi8vIyBzb3VyY2VVUkw9cGVuLmpzXHJcbmZ1bmN0aW9uIGFmZmlybVVwZGF0ZTQob2JqKSB7XHJcblxyXG4gICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTRcIikuYXR0cihcImRhdGEtYW1vdW50XCIsIHRvdGFsUHJpY2U0ICsgXCIwMFwiKTtcclxuXHJcbiAgICBpZiAodG90YWxQcmljZTQgPD0gJzEwMDAnKSB7XHJcbiAgICAgICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTRcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIiwgXCJwcm9tb19zZXRfcHFfMVwiKTtcclxuICAgIH0gZWxzZSBpZiAodG90YWxQcmljZTQgPD0gJzE1MDAnKSB7XHJcbiAgICAgICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTRcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIiwgXCJwcm9tb19zZXRfcHFfMlwiKTtcclxuICAgIH0gZWxzZSBpZiAodG90YWxQcmljZTQgPD0gJzI0NTAnKSB7XHJcbiAgICAgICAgJChcIiNhZmZpcm0tYXMtbG93LWFzLTRcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIiwgXCJwcm9tb19zZXRfcHFfM1wiKTtcclxuICAgIH0gZWxzZSBpZiAodG90YWxQcmljZTQgPiAnMjQ1MScpIHtcclxuICAgICAgICAkKFwiI2FmZmlybS1hcy1sb3ctYXMtNFwiKS5hdHRyKFwiZGF0YS1wcm9tby1pZFwiLCBcInByb21vX3NldF9wcV80XCIpO1xyXG4gICAgfVxyXG4gICAgYWZmaXJtLnVpLnJlZnJlc2goKTtcclxufSJdLCJzb3VyY2VSb290IjoiIn0=