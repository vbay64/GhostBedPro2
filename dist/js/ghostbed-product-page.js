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

/***/ "./src/js/ghostbed-product-page.js":
/*!*****************************************!*\
  !*** ./src/js/ghostbed-product-page.js ***!
  \*****************************************/
/*! no static exports found */
/***/ (function(module, exports) {

var m;
var sizeNumber = 4; //variables local within all of the document ready function

var sheetsID = "";
var foundationID = "";
var pillowID = 56401;
var protectorID = "";
var adjustableID = "";
var sheetsAmount = -1;
var pillowAmount = -1;
var foundationAmount = -1;
var protectorAmount = -1;
var adjustableAmount = -1;
var sheetsPrice = 0;
var foundationPrice = 0;
var pillowPrice = 0;
var protectorPrice = 0;
var adjustablePrice = 0;
var totalPrice = "";
var discountedPrice = "";
var discount = "";
var coupon = "";
var couponDetails;
var mattressPrice = "";
var mattressID = "";
var saletext = "";
var sizeDimensions = "Queen Size Dimensions - 60” x 80” 89 lbs"; //default value

$(document).ready(function () {
  //get price label DOM objects
  var pillow_price = document.getElementById('pillow-price');
  var foundation_price = document.getElementById('foundation-price');
  var protector_price = document.getElementById('protector-price');
  var sheets_price = document.getElementById('sheets-price');
  var adjustable_price = document.getElementById('adjustable-price');
  var linksContainer = document.getElementById("linksContainer"); //global object
  //set a default so that the accessory-modal.js file works with the individual size pages as well
  //global object for the individual mattress pages ONLY

  var x; // determines the size from 1 - 6
  //initialize to queen size first upon page load
  //set the default links url so we dont have to worry about changing that anymore
  //upon page finish loading, add to cart link will always be dyanmically set to add the queen size for current mattress page, as well as apply latest coupon (coupon is defined in main template file)
  //this line sets the add to cart link one more time just in case if master file fails

  /*for the ghostbed page */

  if ($(location).attr('href').indexOf('/mattress/the-ghostbed/') > 1) {
    m = new Bed(1); //linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(4) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
    //REMOVED ONCHANGE FROM HTML, DEFINING IT HERE INSTEAD

    $(".desktop-form, .add-ons form").on("change", function (event) {
      generateLinks(this);
      affirmUpdate(this);
    }); //prep the page on load with data from master file

    generateLinks($(".desktop-form, .add-ons form"));
    affirmUpdate($(".desktop-form, .add-ons form"));
  } else if ($(location).attr('href').indexOf('/mattress/main-mattress-copy-test/') > 1) {
    m = new Bed(1); //linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(4) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
    //REMOVED ONCHANGE FROM HTML, DEFINING IT HERE INSTEAD

    $(".desktop-form, .add-ons form").on("change", function (event) {
      generateLinks(this);
      affirmUpdate(this);
    }); //prep the page on load with data from master file

    generateLinks($(".desktop-form, .add-ons form"));
    affirmUpdate($(".desktop-form, .add-ons form"));
  }
  /*for the ghostbed luxe page */
  else if ($(location).attr('href').indexOf('/mattress/ghostbed-luxe/') > 1) {
      m = new Bed(2); //linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(4) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
      //REMOVED ONCHANGE FROM HTML, DEFINING IT HERE INSTEAD

      $(".desktop-form, .add-ons form").on("change", function (event) {
        generateLinks(this);
        affirmUpdate(this);
      }); //prep the page on load with data from master file

      generateLinks($(".desktop-form, .add-ons form"));
      affirmUpdate($(".desktop-form, .add-ons form"));
    }
    /*for the ghostbed luxe page */
    else if ($(location).attr('href').indexOf('/mattress/luxe-mattress-copy-test/') > 1) {
        m = new Bed(2); //linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(4) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
        //REMOVED ONCHANGE FROM HTML, DEFINING IT HERE INSTEAD

        $(".desktop-form, .add-ons form").on("change", function (event) {
          generateLinks(this);
          affirmUpdate(this);
        }); //prep the page on load with data from master file

        generateLinks($(".desktop-form, .add-ons form"));
        affirmUpdate($(".desktop-form, .add-ons form"));
      }
      /*for the ghostbed flex page */
      else if ($(location).attr('href').indexOf('/mattress/ghostbed-flex/') > 1) {
          m = new Bed(3); //linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(4) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
          //REMOVED ONCHANGE FROM HTML, DEFINING IT HERE INSTEAD

          $(".desktop-form, .add-ons form").on("change", function (event) {
            generateLinks(this);
            affirmUpdate(this);
          }); //prep the page on load with data from master file

          generateLinks($(".desktop-form, .add-ons form"));
          affirmUpdate($(".desktop-form, .add-ons form"));
        } else if ($(location).attr('href').indexOf('/mattress/flex-mattress-copy-test/') > 1) {
          m = new Bed(3); //linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(4) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
          //REMOVED ONCHANGE FROM HTML, DEFINING IT HERE INSTEAD

          $(".desktop-form, .add-ons form").on("change", function (event) {
            generateLinks(this);
            affirmUpdate(this);
          }); //prep the page on load with data from master file

          generateLinks($(".desktop-form, .add-ons form"));
          affirmUpdate($(".desktop-form, .add-ons form"));
        } //for individual product pages
        else {
            m = new Bed(1); //linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(checkPage()) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
            //REMOVED ONCHANGE FROM HTML, DEFINING IT HERE INSTEAD

            $(".desktop-form, .add-ons form").on("change", function (event) {
              generateLinks_mini(this);
              affirmUpdate(this);
            }); //prep the page on load with data from master file

            generateLinks_mini($(".desktop-form, .add-ons form")); //generateLinks($(".desktop-form, .add-ons form"));

            affirmUpdate($(".desktop-form, .add-ons form"));
          }

  $('.custom-cart-crv').click(function () {
    $(this).siblings('input:checkbox').prop('checked', false);
  }); //remove the spinning loader animation once the page has finished loading and setting all the prices
  //for showing/hiding the pillow and sheets extra options

  $(":checkbox").change(function (e) {
    if (this.id === 'addpillow' || this.id === 'addprotector' || this.id === 'addsheets') {
      if ($(this).is(':checked')) {
        $(this).parent().children(".quantity").slideDown();

        if (this.id === 'addsheets') {
          $(this).parent().children("#button-holder").slideDown();
        }
      } else {
        $(this).parent().children(".quantity").slideUp();

        if (this.id === 'addsheets') {
          $(this).parent().children("#button-holder").slideUp();
        }
      }
    }
  }); //function to set all accessories depending on user selection and bed size

  function setAccessories(sizeIndex) {
    //adding the pillow
    if ($('#addpillow').is(':checked')) {
      pillowID = m.getAccessoryID(1, 0);
      pillowPrice = m.getAccessoryPrice(1, 0); //update the price on the UI

      pillowAmount = document.getElementById("pillow-quantity").value;
    } //adding the sheets


    if ($('#addsheets').is(':checked')) {
      //if white sheets
      if ($('#white').is(':checked')) {
        sheetsID = m.getAccessoryID(2, sizeIndex);
        sheetsPrice = m.getAccessoryPrice(2, sizeIndex);
      } //if grey sheets
      else if ($('#grey').is(':checked')) {
          sheetsID = m.getAccessoryID(3, sizeIndex);
          sheetsPrice = m.getAccessoryPrice(3, sizeIndex);
        }

      sheetsAmount = document.getElementById("sheets-quantity").value;
    } //adding the mattress protector


    if ($('#addprotector').is(':checked')) {
      protectorID = m.getAccessoryID(4, sizeIndex);
      protectorPrice = m.getAccessoryPrice(4, sizeIndex);
      protectorAmount = document.getElementById("protector-quantity").value;
    } //adding the adjustable base


    if ($('#addadjustable').is(':checked')) {
      adjustableID = m.getAccessoryID(5, sizeIndex);
      adjustablePrice = m.getAccessoryPrice(5, sizeIndex);
      adjustableAmount = 1;
    } //adding the foundation


    if ($('#addfoundation').is(':checked')) {
      foundationID = m.getAccessoryID(6, sizeIndex);
      foundationPrice = m.getAccessoryPrice(6, sizeIndex);
      foundationAmount = 1;
    }
  }

  function updateUI() {
    saletext = "$" + discount + " Off"; //dynamically set the sale text
    //$("#twofree b").text(salenum);
    //update the rest of the prices on the ui based on the 

    pillow_price.innerHTML = "$" + m.getAccessoryPrice(1, 0);
    sheets_price.innerHTML = "$" + m.getAccessoryPrice(3, sizeNumber);
    protector_price.innerHTML = "$" + m.getAccessoryPrice(4, sizeNumber);
    adjustable_price.innerHTML = "$" + m.getAccessoryPrice(5, sizeNumber);
    foundation_price.innerHTML = "$" + m.getAccessoryPrice(6, sizeNumber); //set price dynamically on page

    var dprice = document.getElementById('dprice-linethru');
    dprice.innerHTML = "$" + totalPrice; //reflect price with discount amount

    var discounted__price = document.getElementById('dprice');
    discounted__price.innerHTML = "$" + discountedPrice; //change value for discount amount on page

    var total_discount = document.getElementById('discount');
    total_discount.innerHTML = "($" + discount + " OFF)"; //set the size dimensions for the selected sized

    var sizeline = document.getElementById('size-dimensions');
    sizeline.innerHTML = sizeDimensions;
    linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + mattressID + "," + pillowAmount + "x" + pillowID + "," + foundationID + "," + adjustableID + "," + sheetsAmount + "x" + sheetsID + "," + protectorAmount + "x" + protectorID + "," + "&apply_coupon=" + coupon + "\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
  } //called to negate amounts for accessories that were unchecked


  function negateAmounts() {
    // make sure to negate amount for item that has been unchecked
    if ($('#addpillow').is(':checked') == false) {
      pillowPrice = 0;
      pillowAmount = -1; //$('#twofree').css("display","inline-block");
    } // else{$('#twofree').css("display","none");}


    if ($('#addfoundation').is(':checked') == false) {
      foundationPrice = 0;
      foundationAmount = -1;
      foundationID = "";
    }

    if ($('#addprotector').is(':checked') == false) {
      protectorPrice = 0;
      protectorAmount = -1;
      protectorID = "";
    }

    if ($('#addsheets').is(':checked') == false) {
      sheetsPrice = 0;
      sheetsAmount = -1;
      sheetsID = "";
    }

    if ($('#addadjustable').is(':checked') == false) {
      adjustablePrice = 0;
      adjustableAmount = -1;
      adjustableID = "";
    }
  }

  function calculateTotal() {
    totalPrice = mattressPrice + pillowPrice * pillowAmount + foundationPrice + sheetsPrice * sheetsAmount + protectorPrice * protectorAmount + adjustablePrice * adjustableAmount;
    discountedPrice = totalPrice - discount;
  }

  function setAccessories_mini(sizeIndex) {
    //adding the pillow
    if ($('#addpillow').is(':checked')) {
      pillowID = m.getAccessoryID(1, 0);
      pillowPrice = m.getAccessoryPrice(1, 0); //update the price on the UI

      pillowAmount = document.getElementById("pillow-quantity").value;
    } //adding the sheets


    if ($('#addsheets').is(':checked')) {
      //if white sheets
      if ($('#white').is(':checked')) {
        sheetsID = m.getAccessoryID(2, sizeIndex);
        sheetsPrice = m.getAccessoryPrice(2, sizeIndex);
      } //if grey sheets
      else if ($('#grey').is(':checked')) {
          sheetsID = m.getAccessoryID(3, sizeIndex);
          sheetsPrice = m.getAccessoryPrice(3, sizeIndex);
        }

      sheetsAmount = document.getElementById("sheets-quantity").value;
    } //adding the mattress protector


    if ($('#addprotector').is(':checked')) {
      protectorID = m.getAccessoryID(4, sizeIndex);
      protectorPrice = m.getAccessoryPrice(4, sizeIndex);
      protectorAmount = document.getElementById("protector-quantity").value;
    } //adding the adjustable base


    if ($('#addadjustable').is(':checked')) {
      adjustableID = m.getAccessoryID(5, sizeIndex);
      adjustablePrice = m.getAccessoryPrice(5, sizeIndex);
      adjustableAmount = 1;
    } //adding the foundation


    if ($('#addfoundation').is(':checked')) {
      foundationID = m.getAccessoryID(6, sizeIndex);
      foundationPrice = m.getAccessoryPrice(6, sizeIndex);
      foundationAmount = 1;
    }
  } //last function called in generateLinks(), updates the UI with all the correct prices and add to cart link
  //called to show/hide the adjustable row, only visible if user selected the 


  function adjustAdjustableRow(show) {
    var style = show == true ? 'block' : 'none';

    if ($('#addadjustable').is(':checked')) {
      //$('#addadjustable').click();
      $('#addadjustable').prop('checked', show);
    }

    $('#adjustable-row').css('display', style);
  }
  /* function checkBedType(){
   	if($('.mattress-size').val() == 'gb_main' ){
   	}
   	else if($('.mattress-size').val() == 'gb_luxe' ){
   	}
   	else if($('.mattress-size').val() == 'gb_flex' ){
   	}
   }*/


  function generateLinks(obj) {
    var salenum = "";

    if ($('.mattress-size').val() == 'twnmat') {
      sizeNumber = 1;
      nsize = m.getNSize(sizeNumber);
      mattressPrice = m.getTwinPrice();
      mattressID = m.getProductID(sizeNumber);
      salenum = 1;
      adjustAdjustableRow(false);
      sizeDimensions = "Twin Size Dimensions - 38” x 75” 58 lbs";
      setAccessories(1);
    } else if ($('.mattress-size').val() == 'xlmat') {
      sizeNumber = 2;
      nsize = m.getNSize(sizeNumber);
      mattressPrice = m.getTwinXLPrice();
      mattressID = m.getProductID(2);
      salenum = 1;
      adjustAdjustableRow(true);
      sizeDimensions = "Twin XL Size Dimensions - 38” x 80” 58 lbs";
      setAccessories(2);
    } else if ($('.mattress-size').val() == 'fllmat') {
      sizeNumber = 3;
      nsize = m.getNSize(sizeNumber);
      mattressPrice = m.getFullPrice();
      mattressID = m.getProductID(3);
      salenum = 1;
      adjustAdjustableRow(false);
      sizeDimensions = "Full Size Dimensions - 54” x 75” 58 lbs";
      setAccessories(3);
    } else if ($('.mattress-size').val() == 'qnnmat') {
      sizeNumber = 4;
      nsize = m.getNSize(sizeNumber);
      mattressPrice = m.getQueenPrice();
      mattressID = m.getProductID(4); //will always return integer

      salenum = 2;
      adjustAdjustableRow(true);
      sizeDimensions = "Queen Size Dimensions - 60” x 80” 58 lbs";
      setAccessories(4);
    } else if ($('.mattress-size').val() == 'kngmat') {
      sizeNumber = 5;
      nsize = m.getNSize(sizeNumber);
      mattressPrice = m.getKingPrice();
      mattressID = m.getProductID(5);
      salenum = 2;
      adjustAdjustableRow(true);
      sizeDimensions = "King Size Dimensions - 76” x 80” 112 lbs";
      setAccessories(5);
    } else if ($('.mattress-size').val() == 'ckgmat') {
      sizeNumber = 6;
      nsize = m.getNSize(sizeNumber);
      mattressPrice = m.getCalKingPrice();
      mattressID = m.getProductID(6);
      salenum = 2;
      sizeDimensions = "Cal King Size Dimensions - 72” x 84” 112 lbs";
      setAccessories(6);
      adjustAdjustableRow(false);
    } else if ($('.mattress-size').val() == 'spltkng') {
      sizeNumber = 7;
      nsize = m.getNSize(sizeNumber);
      mattressPrice = 2 * m.getTwinXLPrice(); //2 twinxl ids

      mattressID = "2x" + m.getProductID(2);
      salenum = 2;
      sizeDimensions = "Split King Size Dimensions - 72” x 84” 112 lbs";
      setAccessories(7);
      adjustAdjustableRow(true);
    } //AJAX CALL, GET ALL THE DETAILS FOR THIS COUPON BASED ON THE ID THAT IS PASSED IN
    //THIS WILL ALSO SET THE PROMO MESSAGE


    coupon = m.getCouponCode(sizeNumber);
    discount = m.getCouponDiscount(sizeNumber);
    negateAmounts();
    calculateTotal();
    updateUI();
    $("#sale-sign").html(m.getPromoMessage(sizeNumber, discount, m.getCouponFreeItemAmount(sizeNumber), m.getCouponFreeItemAmountValue(sizeNumber))); //testing only: show which coupon is being applied
    //	console.log("product id is this: "+mattressID) ;
    //	console.log("selected coupon test::::   "+coupon);
    //	console.log("selected coupon discount test::::   "+discount);
  } //# sourceURL=pen.js


  function affirmUpdate(obj) {
    $(".affirm-as-low-as").attr("data-amount", discountedPrice + "00");

    if (discountedPrice <= '1000') {
      $(".affirm-as-low-as").attr("data-promo-id", "promo_set_pq_1");
    } else if (discountedPrice <= '1500') {
      $(".affirm-as-low-as").attr("data-promo-id", "promo_set_pq_2");
    } else if (discountedPrice <= '2450') {
      $(".affirm-as-low-as").attr("data-promo-id", "promo_set_pq_3");
    } else if (discountedPrice > '2451') {
      $(".affirm-as-low-as").attr("data-promo-id", "promo_set_pq_4");
    } //refresh the UI


    affirm.ui.refresh();
  } //use this for mini add to cart sections throughout pages where the user only adds the mattress to cart


  function generateLinks_mini(obj) {
    var path = window.location.pathname.toLowerCase();
    var bedID = '';
    var couponNum = 0;

    if ($('.mattress-type').val() == 'gb_main') {
      m = new Bed(1);
      $(".gpillow-title2 b").html("The GhostBed");
    } else if ($('.mattress-type').val() == 'gb_luxe') {
      m = new Bed(2);
      $(".gpillow-title2 b").html("GhostBed Luxe");
    } else if ($('.mattress-type').val() == 'gb_flex') {
      m = new Bed(3);
      $(".gpillow-title2 b").html("GhostBed Flex");
    } ///mattress/twin page


    if (path == "/mattress/twin/") {
      sizeNumber = 1;
      nsize = m.getNSize(sizeNumber);
      mattressPrice = m.getTwinPrice();
      mattressID = m.getProductID(sizeNumber);
      discount = m.getCouponDiscount(1); //twin will always be the first coupon

      coupon = m.getCouponCode(1);
      salenum = 1;
      sizeDimensions = "Twin XL Size Dimensions - 38” x 75” 58 lbs";
      setAccessories_mini(1);
    } ///mattress/twin-xl page
    else if (path == "/mattress/twin-xl/") {
        sizeNumber = 2;
        nsize = m.getNSize(sizeNumber);
        mattressPrice = m.getTwinXLPrice();
        salenum = 1; //adjustAdjustableRow(true);

        sizeDimensions = "Twin XL Size Dimensions - 38” x 80” 58 lbs";
        setAccessories_mini(2);
      } ///mattress/full page
      else if (path == "/mattress/full/") {
          sizeNumber = 3;
          nsize = m.getNSize(sizeNumber);
          mattressPrice = m.getFullPrice();
          salenum = 1; //adjustAdjustableRow(false);

          sizeDimensions = "Full Size Dimensions - 54” x 75” 58 lbs";
          setAccessories_mini(3);
        } ///mattress/queen page
        else if (path == "/mattress/queen/") {
            sizeNumber = 4;
            nsize = m.getNSize(sizeNumber);
            mattressPrice = m.getQueenPrice();
            salenum = 1; //adjustAdjustableRow(true);

            sizeDimensions = "Queen Size Dimensions - 60” x 80” 58 lbs";
            setAccessories_mini(4);
          } ///mattress/king page
          else if (path == "/mattress/king/") {
              sizeNumber = 5;
              nsize = m.getNSize(sizeNumber);
              mattressPrice = m.getKingPrice();
              salenum = 1; //adjustAdjustableRow(true);

              sizeDimensions = "King Size Dimensions - 76” x 80” 112 lbs";
              setAccessories_mini(5);
            } ///mattress/cal-king
            else if (path == "/mattress/california-king/") {
                sizeNumber = 6;
                nsize = m.getNSize(sizeNumber);
                mattressPrice = m.getCalKingPrice();
                salenum = 1;
                sizeDimensions = "Cal King Size Dimensions - 72” x 84” 112 lbs";
                setAccessories_mini(6); //adjustAdjustableRow(false);
              }

    mattressID = m.getProductID(sizeNumber);
    coupon = m.getCouponCode(sizeNumber);
    discount = m.getCouponDiscount(sizeNumber);
    negateAmounts();
    calculateTotal();
    updateUI();
    $("#sale-sign").html(m.getPromoMessage(sizeNumber, discount, m.getCouponFreeItemAmount(sizeNumber), m.getCouponFreeItemAmountValue(sizeNumber))); // checkBedType();
    //set unchecked items to -1

    negateAmounts(); //calculate price totals to display on UI

    calculateTotal(); //update UI with updated prices
    //updateUI();
    //saletext = "$"+discount+" Off";
    //dynamically set the sale text
    //$("#twofree b").text(salenum);
    //update the rest of the prices on the ui based on the 

    pillow_price.innerHTML = "$" + m.getAccessoryPrice(1, 0);
    sheets_price.innerHTML = "$" + m.getAccessoryPrice(3, sizeNumber);
    protector_price.innerHTML = "$" + m.getAccessoryPrice(4, sizeNumber);
    adjustable_price.innerHTML = "$" + m.getAccessoryPrice(5, sizeNumber);
    foundation_price.innerHTML = "$" + m.getAccessoryPrice(6, sizeNumber); //set price dynamically on page

    var dprice = document.getElementById('dprice-linethru');
    dprice.innerHTML = "$" + totalPrice; //reflect price with discount amount

    var discounted__price = document.getElementById('dprice');
    discounted__price.innerHTML = "$" + discountedPrice; //change value for discount amount on page

    var total_discount = document.getElementById('discount');
    total_discount.innerHTML = "$" + discount + " OFF"; //set the size dimensions for the selected sized

    var sizeline = document.getElementById('size-dimensions');
    sizeline.innerHTML = sizeDimensions;
    linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + mattressID + "," + pillowAmount + "x" + pillowID + "," + foundationID + "," + adjustableID + "," + sheetsAmount + "x" + sheetsID + "," + protectorAmount + "x" + protectorID + "," + "&apply_coupon=" + coupon + "\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
  }
});

/***/ }),

/***/ 8:
/*!***********************************************!*\
  !*** multi ./src/js/ghostbed-product-page.js ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\ghostbedpro2\src\js\ghostbed-product-page.js */"./src/js/ghostbed-product-page.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2dob3N0YmVkLXByb2R1Y3QtcGFnZS5qcyJdLCJuYW1lcyI6WyJtIiwic2l6ZU51bWJlciIsInNoZWV0c0lEIiwiZm91bmRhdGlvbklEIiwicGlsbG93SUQiLCJwcm90ZWN0b3JJRCIsImFkanVzdGFibGVJRCIsInNoZWV0c0Ftb3VudCIsInBpbGxvd0Ftb3VudCIsImZvdW5kYXRpb25BbW91bnQiLCJwcm90ZWN0b3JBbW91bnQiLCJhZGp1c3RhYmxlQW1vdW50Iiwic2hlZXRzUHJpY2UiLCJmb3VuZGF0aW9uUHJpY2UiLCJwaWxsb3dQcmljZSIsInByb3RlY3RvclByaWNlIiwiYWRqdXN0YWJsZVByaWNlIiwidG90YWxQcmljZSIsImRpc2NvdW50ZWRQcmljZSIsImRpc2NvdW50IiwiY291cG9uIiwiY291cG9uRGV0YWlscyIsIm1hdHRyZXNzUHJpY2UiLCJtYXR0cmVzc0lEIiwic2FsZXRleHQiLCJzaXplRGltZW5zaW9ucyIsIiQiLCJkb2N1bWVudCIsInJlYWR5IiwicGlsbG93X3ByaWNlIiwiZ2V0RWxlbWVudEJ5SWQiLCJmb3VuZGF0aW9uX3ByaWNlIiwicHJvdGVjdG9yX3ByaWNlIiwic2hlZXRzX3ByaWNlIiwiYWRqdXN0YWJsZV9wcmljZSIsImxpbmtzQ29udGFpbmVyIiwieCIsImxvY2F0aW9uIiwiYXR0ciIsImluZGV4T2YiLCJCZWQiLCJvbiIsImV2ZW50IiwiZ2VuZXJhdGVMaW5rcyIsImFmZmlybVVwZGF0ZSIsImdlbmVyYXRlTGlua3NfbWluaSIsImNsaWNrIiwic2libGluZ3MiLCJwcm9wIiwiY2hhbmdlIiwiZSIsImlkIiwiaXMiLCJwYXJlbnQiLCJjaGlsZHJlbiIsInNsaWRlRG93biIsInNsaWRlVXAiLCJzZXRBY2Nlc3NvcmllcyIsInNpemVJbmRleCIsImdldEFjY2Vzc29yeUlEIiwiZ2V0QWNjZXNzb3J5UHJpY2UiLCJ2YWx1ZSIsInVwZGF0ZVVJIiwiaW5uZXJIVE1MIiwiZHByaWNlIiwiZGlzY291bnRlZF9fcHJpY2UiLCJ0b3RhbF9kaXNjb3VudCIsInNpemVsaW5lIiwibmVnYXRlQW1vdW50cyIsImNhbGN1bGF0ZVRvdGFsIiwic2V0QWNjZXNzb3JpZXNfbWluaSIsImFkanVzdEFkanVzdGFibGVSb3ciLCJzaG93Iiwic3R5bGUiLCJjc3MiLCJvYmoiLCJzYWxlbnVtIiwidmFsIiwibnNpemUiLCJnZXROU2l6ZSIsImdldFR3aW5QcmljZSIsImdldFByb2R1Y3RJRCIsImdldFR3aW5YTFByaWNlIiwiZ2V0RnVsbFByaWNlIiwiZ2V0UXVlZW5QcmljZSIsImdldEtpbmdQcmljZSIsImdldENhbEtpbmdQcmljZSIsImdldENvdXBvbkNvZGUiLCJnZXRDb3Vwb25EaXNjb3VudCIsImh0bWwiLCJnZXRQcm9tb01lc3NhZ2UiLCJnZXRDb3Vwb25GcmVlSXRlbUFtb3VudCIsImdldENvdXBvbkZyZWVJdGVtQW1vdW50VmFsdWUiLCJhZmZpcm0iLCJ1aSIsInJlZnJlc2giLCJwYXRoIiwid2luZG93IiwicGF0aG5hbWUiLCJ0b0xvd2VyQ2FzZSIsImJlZElEIiwiY291cG9uTnVtIl0sIm1hcHBpbmdzIjoiO0FBQUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7OztBQUdBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxrREFBMEMsZ0NBQWdDO0FBQzFFO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsZ0VBQXdELGtCQUFrQjtBQUMxRTtBQUNBLHlEQUFpRCxjQUFjO0FBQy9EOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxpREFBeUMsaUNBQWlDO0FBQzFFLHdIQUFnSCxtQkFBbUIsRUFBRTtBQUNySTtBQUNBOztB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dC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSA4KTtcbiIsInZhciBtIDtcclxudmFyIHNpemVOdW1iZXIgPSA0O1xyXG5cclxuICAvL3ZhcmlhYmxlcyBsb2NhbCB3aXRoaW4gYWxsIG9mIHRoZSBkb2N1bWVudCByZWFkeSBmdW5jdGlvblxyXG4gIHZhciBzaGVldHNJRCA9IFwiXCI7XHJcbiAgdmFyIGZvdW5kYXRpb25JRCA9IFwiXCI7XHJcbiAgdmFyIHBpbGxvd0lEID0gNTY0MDE7XHJcbiAgdmFyIHByb3RlY3RvcklEID0gXCJcIjtcclxuICB2YXIgYWRqdXN0YWJsZUlEID0gXCJcIjtcclxuXHJcbiAgdmFyIHNoZWV0c0Ftb3VudCA9IC0xO1xyXG4gIHZhciBwaWxsb3dBbW91bnQgPSAtMTtcclxuICB2YXIgZm91bmRhdGlvbkFtb3VudCA9IC0xO1xyXG4gIHZhciBwcm90ZWN0b3JBbW91bnQgPSAtMTtcclxuICB2YXIgYWRqdXN0YWJsZUFtb3VudCA9IC0xO1xyXG5cclxuICB2YXIgc2hlZXRzUHJpY2UgPSAwO1xyXG4gIHZhciBmb3VuZGF0aW9uUHJpY2UgPSAwO1xyXG4gIHZhciBwaWxsb3dQcmljZSA9IDA7XHJcbiAgdmFyIHByb3RlY3RvclByaWNlID0gMDtcclxuICB2YXIgYWRqdXN0YWJsZVByaWNlID0gMCA7XHJcblxyXG4gIHZhciB0b3RhbFByaWNlID0gXCJcIjtcclxuICB2YXIgZGlzY291bnRlZFByaWNlID0gXCJcIjtcclxuXHJcbiAgdmFyIGRpc2NvdW50ID0gXCJcIjtcclxuICB2YXIgY291cG9uID0gXCJcIjtcclxuICB2YXIgY291cG9uRGV0YWlscztcclxuXHJcbiAgdmFyIG1hdHRyZXNzUHJpY2UgPSBcIlwiO1xyXG4gIHZhciBtYXR0cmVzc0lEID0gXCJcIjtcclxuXHJcbiAgdmFyIHNhbGV0ZXh0ID0gXCJcIjtcclxuXHJcbiAgdmFyIHNpemVEaW1lbnNpb25zID0gXCJRdWVlbiBTaXplIERpbWVuc2lvbnMgLSA2MOKAnSB4IDgw4oCdIDg5IGxic1wiOyAvL2RlZmF1bHQgdmFsdWVcclxuXHJcbiQoZG9jdW1lbnQpLnJlYWR5KGZ1bmN0aW9uKCl7XHJcblx0ICAvL2dldCBwcmljZSBsYWJlbCBET00gb2JqZWN0c1xyXG4gICAgdmFyIHBpbGxvd19wcmljZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwaWxsb3ctcHJpY2UnKTtcclxuICAgIHZhciBmb3VuZGF0aW9uX3ByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZvdW5kYXRpb24tcHJpY2UnKTtcclxuICAgIHZhciBwcm90ZWN0b3JfcHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJvdGVjdG9yLXByaWNlJyk7XHJcbiAgICB2YXIgc2hlZXRzX3ByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NoZWV0cy1wcmljZScpO1xyXG4gICAgdmFyIGFkanVzdGFibGVfcHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWRqdXN0YWJsZS1wcmljZScpO1xyXG4gICAgdmFyIGxpbmtzQ29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJsaW5rc0NvbnRhaW5lclwiKTtcclxuXHQgLy9nbG9iYWwgb2JqZWN0XHJcbiAgICAvL3NldCBhIGRlZmF1bHQgc28gdGhhdCB0aGUgYWNjZXNzb3J5LW1vZGFsLmpzIGZpbGUgd29ya3Mgd2l0aCB0aGUgaW5kaXZpZHVhbCBzaXplIHBhZ2VzIGFzIHdlbGxcclxuXHJcbiAgLy9nbG9iYWwgb2JqZWN0IGZvciB0aGUgaW5kaXZpZHVhbCBtYXR0cmVzcyBwYWdlcyBPTkxZXHJcbiAgdmFyIHggO1xyXG5cclxuICAvLyBkZXRlcm1pbmVzIHRoZSBzaXplIGZyb20gMSAtIDZcclxuICAvL2luaXRpYWxpemUgdG8gcXVlZW4gc2l6ZSBmaXJzdCB1cG9uIHBhZ2UgbG9hZFxyXG5cclxuXHJcblx0IC8vc2V0IHRoZSBkZWZhdWx0IGxpbmtzIHVybCBzbyB3ZSBkb250IGhhdmUgdG8gd29ycnkgYWJvdXQgY2hhbmdpbmcgdGhhdCBhbnltb3JlXHJcbiAgICAvL3Vwb24gcGFnZSBmaW5pc2ggbG9hZGluZywgYWRkIHRvIGNhcnQgbGluayB3aWxsIGFsd2F5cyBiZSBkeWFubWljYWxseSBzZXQgdG8gYWRkIHRoZSBxdWVlbiBzaXplIGZvciBjdXJyZW50IG1hdHRyZXNzIHBhZ2UsIGFzIHdlbGwgYXMgYXBwbHkgbGF0ZXN0IGNvdXBvbiAoY291cG9uIGlzIGRlZmluZWQgaW4gbWFpbiB0ZW1wbGF0ZSBmaWxlKVxyXG4gICAgLy90aGlzIGxpbmUgc2V0cyB0aGUgYWRkIHRvIGNhcnQgbGluayBvbmUgbW9yZSB0aW1lIGp1c3QgaW4gY2FzZSBpZiBtYXN0ZXIgZmlsZSBmYWlsc1xyXG4gICAgLypmb3IgdGhlIGdob3N0YmVkIHBhZ2UgKi9cclxuICAgIGlmICgkKGxvY2F0aW9uKS5hdHRyKCdocmVmJykuaW5kZXhPZignL21hdHRyZXNzL3RoZS1naG9zdGJlZC8nKSA+IDEpIHsgXHJcbiAgICBcdG0gPSBuZXcgQmVkKDEpOyAvL2xpbmtzQ29udGFpbmVyLmlubmVySFRNTCA9IFwiPGEgaHJlZj1cXFwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9XCIgKyBtLmdldFByb2R1Y3RJRCg0KSArIFwiLFwiICsgXCImYXBwbHlfY291cG9uPVwiICsgbS5nZXRDb3Vwb25Db2RlKDMpICtcIlxcXCIgc3R5bGU9XFxcInRleHQtZGVjb3JhdGlvbjpub25lO1xcXCI+PHNwYW4gY2xhc3M9XFxcImN1c3RvbS1jYXJ0LXNob3BcXFwiPkFkZCB0byBDYXJ0PC9zcGFuPjwvYT5cIjtcclxuICAgIFx0Ly9SRU1PVkVEIE9OQ0hBTkdFIEZST00gSFRNTCwgREVGSU5JTkcgSVQgSEVSRSBJTlNURUFEXHJcblx0ICAgICQoXCIuZGVza3RvcC1mb3JtLCAuYWRkLW9ucyBmb3JtXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7IFxyXG5cdCAgICAgICAgIGdlbmVyYXRlTGlua3ModGhpcyk7XHJcblx0ICAgICAgICAgYWZmaXJtVXBkYXRlKHRoaXMpO1xyXG5cdCAgICB9KTtcclxuXHRcdC8vcHJlcCB0aGUgcGFnZSBvbiBsb2FkIHdpdGggZGF0YSBmcm9tIG1hc3RlciBmaWxlXHJcblx0XHRnZW5lcmF0ZUxpbmtzKCQoXCIuZGVza3RvcC1mb3JtLCAuYWRkLW9ucyBmb3JtXCIpKTtcclxuXHRcdGFmZmlybVVwZGF0ZSgkKFwiLmRlc2t0b3AtZm9ybSwgLmFkZC1vbnMgZm9ybVwiKSk7XHJcbiAgICB9XHJcbiAgICBlbHNlIGlmICgkKGxvY2F0aW9uKS5hdHRyKCdocmVmJykuaW5kZXhPZignL21hdHRyZXNzL21haW4tbWF0dHJlc3MtY29weS10ZXN0LycpID4gMSkgeyBcclxuICAgICAgbSA9IG5ldyBCZWQoMSk7IC8vbGlua3NDb250YWluZXIuaW5uZXJIVE1MID0gXCI8YSBocmVmPVxcXCIvY2hlY2tvdXQvP2ZpbGxfY2FydD1cIiArIG0uZ2V0UHJvZHVjdElEKDQpICsgXCIsXCIgKyBcIiZhcHBseV9jb3Vwb249XCIgKyBtLmdldENvdXBvbkNvZGUoMykgK1wiXFxcIiBzdHlsZT1cXFwidGV4dC1kZWNvcmF0aW9uOm5vbmU7XFxcIj48c3BhbiBjbGFzcz1cXFwiY3VzdG9tLWNhcnQtc2hvcFxcXCI+QWRkIHRvIENhcnQ8L3NwYW4+PC9hPlwiO1xyXG4gICAgICAvL1JFTU9WRUQgT05DSEFOR0UgRlJPTSBIVE1MLCBERUZJTklORyBJVCBIRVJFIElOU1RFQURcclxuICAgICAgJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHsgXHJcbiAgICAgICAgIGdlbmVyYXRlTGlua3ModGhpcyk7XHJcbiAgICAgICAgIGFmZmlybVVwZGF0ZSh0aGlzKTtcclxuICAgICAgfSk7XHJcbiAgICAgIC8vcHJlcCB0aGUgcGFnZSBvbiBsb2FkIHdpdGggZGF0YSBmcm9tIG1hc3RlciBmaWxlXHJcbiAgICAgIGdlbmVyYXRlTGlua3MoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG4gICAgICBhZmZpcm1VcGRhdGUoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG4gICAgfVxyXG4gICAgLypmb3IgdGhlIGdob3N0YmVkIGx1eGUgcGFnZSAqL1xyXG4gICAgZWxzZSBpZiAoJChsb2NhdGlvbikuYXR0cignaHJlZicpLmluZGV4T2YoJy9tYXR0cmVzcy9naG9zdGJlZC1sdXhlLycpID4gMSkge1xyXG4gICAgXHRtID0gbmV3IEJlZCgyKTsgLy9saW5rc0NvbnRhaW5lci5pbm5lckhUTUwgPSBcIjxhIGhyZWY9XFxcIi9jaGVja291dC8/ZmlsbF9jYXJ0PVwiICsgbS5nZXRQcm9kdWN0SUQoNCkgKyBcIixcIiArIFwiJmFwcGx5X2NvdXBvbj1cIiArIG0uZ2V0Q291cG9uQ29kZSgzKSArXCJcXFwiIHN0eWxlPVxcXCJ0ZXh0LWRlY29yYXRpb246bm9uZTtcXFwiPjxzcGFuIGNsYXNzPVxcXCJjdXN0b20tY2FydC1zaG9wXFxcIj5BZGQgdG8gQ2FydDwvc3Bhbj48L2E+XCI7XHJcbiAgICBcdC8vUkVNT1ZFRCBPTkNIQU5HRSBGUk9NIEhUTUwsIERFRklOSU5HIElUIEhFUkUgSU5TVEVBRFxyXG5cdCAgICAkKFwiLmRlc2t0b3AtZm9ybSwgLmFkZC1vbnMgZm9ybVwiKS5vbihcImNoYW5nZVwiLCBmdW5jdGlvbihldmVudCkgeyBcclxuXHQgICAgICAgICBnZW5lcmF0ZUxpbmtzKHRoaXMpO1xyXG5cdCAgICAgICAgIGFmZmlybVVwZGF0ZSh0aGlzKTtcclxuXHQgICAgfSk7XHJcblx0XHQvL3ByZXAgdGhlIHBhZ2Ugb24gbG9hZCB3aXRoIGRhdGEgZnJvbSBtYXN0ZXIgZmlsZVxyXG5cdFx0Z2VuZXJhdGVMaW5rcygkKFwiLmRlc2t0b3AtZm9ybSwgLmFkZC1vbnMgZm9ybVwiKSk7XHJcblx0XHRhZmZpcm1VcGRhdGUoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG4gICAgfVxyXG4gICAgLypmb3IgdGhlIGdob3N0YmVkIGx1eGUgcGFnZSAqL1xyXG4gICAgZWxzZSBpZiAoJChsb2NhdGlvbikuYXR0cignaHJlZicpLmluZGV4T2YoJy9tYXR0cmVzcy9sdXhlLW1hdHRyZXNzLWNvcHktdGVzdC8nKSA+IDEpIHtcclxuICAgICAgbSA9IG5ldyBCZWQoMik7IC8vbGlua3NDb250YWluZXIuaW5uZXJIVE1MID0gXCI8YSBocmVmPVxcXCIvY2hlY2tvdXQvP2ZpbGxfY2FydD1cIiArIG0uZ2V0UHJvZHVjdElEKDQpICsgXCIsXCIgKyBcIiZhcHBseV9jb3Vwb249XCIgKyBtLmdldENvdXBvbkNvZGUoMykgK1wiXFxcIiBzdHlsZT1cXFwidGV4dC1kZWNvcmF0aW9uOm5vbmU7XFxcIj48c3BhbiBjbGFzcz1cXFwiY3VzdG9tLWNhcnQtc2hvcFxcXCI+QWRkIHRvIENhcnQ8L3NwYW4+PC9hPlwiO1xyXG4gICAgICAvL1JFTU9WRUQgT05DSEFOR0UgRlJPTSBIVE1MLCBERUZJTklORyBJVCBIRVJFIElOU1RFQURcclxuICAgICAgJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHsgXHJcbiAgICAgICAgICAgZ2VuZXJhdGVMaW5rcyh0aGlzKTtcclxuICAgICAgICAgICBhZmZpcm1VcGRhdGUodGhpcyk7XHJcbiAgICAgIH0pO1xyXG4gICAgLy9wcmVwIHRoZSBwYWdlIG9uIGxvYWQgd2l0aCBkYXRhIGZyb20gbWFzdGVyIGZpbGVcclxuICAgIGdlbmVyYXRlTGlua3MoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG4gICAgYWZmaXJtVXBkYXRlKCQoXCIuZGVza3RvcC1mb3JtLCAuYWRkLW9ucyBmb3JtXCIpKTtcclxuICAgIH1cclxuICAgIC8qZm9yIHRoZSBnaG9zdGJlZCBmbGV4IHBhZ2UgKi9cclxuICAgIGVsc2UgaWYgKCQobG9jYXRpb24pLmF0dHIoJ2hyZWYnKS5pbmRleE9mKCcvbWF0dHJlc3MvZ2hvc3RiZWQtZmxleC8nKSA+IDEpIHtcclxuICAgIFx0bSA9IG5ldyBCZWQoMyk7IC8vbGlua3NDb250YWluZXIuaW5uZXJIVE1MID0gXCI8YSBocmVmPVxcXCIvY2hlY2tvdXQvP2ZpbGxfY2FydD1cIiArIG0uZ2V0UHJvZHVjdElEKDQpICsgXCIsXCIgKyBcIiZhcHBseV9jb3Vwb249XCIgKyBtLmdldENvdXBvbkNvZGUoMykgK1wiXFxcIiBzdHlsZT1cXFwidGV4dC1kZWNvcmF0aW9uOm5vbmU7XFxcIj48c3BhbiBjbGFzcz1cXFwiY3VzdG9tLWNhcnQtc2hvcFxcXCI+QWRkIHRvIENhcnQ8L3NwYW4+PC9hPlwiO1xyXG4gICAgXHQvL1JFTU9WRUQgT05DSEFOR0UgRlJPTSBIVE1MLCBERUZJTklORyBJVCBIRVJFIElOU1RFQURcclxuXHQgICAgJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHsgXHJcblx0ICAgICAgICAgZ2VuZXJhdGVMaW5rcyh0aGlzKTtcclxuXHQgICAgICAgICBhZmZpcm1VcGRhdGUodGhpcyk7XHJcblx0ICAgIH0pO1xyXG5cdFx0Ly9wcmVwIHRoZSBwYWdlIG9uIGxvYWQgd2l0aCBkYXRhIGZyb20gbWFzdGVyIGZpbGVcclxuXHRcdGdlbmVyYXRlTGlua3MoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG5cdFx0YWZmaXJtVXBkYXRlKCQoXCIuZGVza3RvcC1mb3JtLCAuYWRkLW9ucyBmb3JtXCIpKTtcclxuICAgIH1cclxuICAgIGVsc2UgaWYgKCQobG9jYXRpb24pLmF0dHIoJ2hyZWYnKS5pbmRleE9mKCcvbWF0dHJlc3MvZmxleC1tYXR0cmVzcy1jb3B5LXRlc3QvJykgPiAxKSB7XHJcbiAgICAgIG0gPSBuZXcgQmVkKDMpOyAvL2xpbmtzQ29udGFpbmVyLmlubmVySFRNTCA9IFwiPGEgaHJlZj1cXFwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9XCIgKyBtLmdldFByb2R1Y3RJRCg0KSArIFwiLFwiICsgXCImYXBwbHlfY291cG9uPVwiICsgbS5nZXRDb3Vwb25Db2RlKDMpICtcIlxcXCIgc3R5bGU9XFxcInRleHQtZGVjb3JhdGlvbjpub25lO1xcXCI+PHNwYW4gY2xhc3M9XFxcImN1c3RvbS1jYXJ0LXNob3BcXFwiPkFkZCB0byBDYXJ0PC9zcGFuPjwvYT5cIjtcclxuICAgICAgLy9SRU1PVkVEIE9OQ0hBTkdFIEZST00gSFRNTCwgREVGSU5JTkcgSVQgSEVSRSBJTlNURUFEXHJcbiAgICAgICQoXCIuZGVza3RvcC1mb3JtLCAuYWRkLW9ucyBmb3JtXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7IFxyXG4gICAgICAgICAgIGdlbmVyYXRlTGlua3ModGhpcyk7XHJcbiAgICAgICAgICAgYWZmaXJtVXBkYXRlKHRoaXMpO1xyXG4gICAgICB9KTtcclxuICAgIC8vcHJlcCB0aGUgcGFnZSBvbiBsb2FkIHdpdGggZGF0YSBmcm9tIG1hc3RlciBmaWxlXHJcbiAgICBnZW5lcmF0ZUxpbmtzKCQoXCIuZGVza3RvcC1mb3JtLCAuYWRkLW9ucyBmb3JtXCIpKTtcclxuICAgIGFmZmlybVVwZGF0ZSgkKFwiLmRlc2t0b3AtZm9ybSwgLmFkZC1vbnMgZm9ybVwiKSk7XHJcbiAgICB9XHJcbiAgICAvL2ZvciBpbmRpdmlkdWFsIHByb2R1Y3QgcGFnZXNcclxuICAgIGVsc2Uge1xyXG4gICAgXHRtID0gbmV3IEJlZCgxKTtcclxuICAgIFx0Ly9saW5rc0NvbnRhaW5lci5pbm5lckhUTUwgPSBcIjxhIGhyZWY9XFxcIi9jaGVja291dC8/ZmlsbF9jYXJ0PVwiICsgbS5nZXRQcm9kdWN0SUQoY2hlY2tQYWdlKCkpICsgXCIsXCIgKyBcIiZhcHBseV9jb3Vwb249XCIgKyBtLmdldENvdXBvbkNvZGUoMykgK1wiXFxcIiBzdHlsZT1cXFwidGV4dC1kZWNvcmF0aW9uOm5vbmU7XFxcIj48c3BhbiBjbGFzcz1cXFwiY3VzdG9tLWNhcnQtc2hvcFxcXCI+QWRkIHRvIENhcnQ8L3NwYW4+PC9hPlwiO1xyXG4gICAgXHQvL1JFTU9WRUQgT05DSEFOR0UgRlJPTSBIVE1MLCBERUZJTklORyBJVCBIRVJFIElOU1RFQURcclxuXHQgICAgJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHsgXHJcblx0ICAgICAgICAgZ2VuZXJhdGVMaW5rc19taW5pKHRoaXMpO1xyXG5cdCAgICAgICAgIGFmZmlybVVwZGF0ZSh0aGlzKTtcclxuXHQgICAgfSk7XHJcblx0ICAgIC8vcHJlcCB0aGUgcGFnZSBvbiBsb2FkIHdpdGggZGF0YSBmcm9tIG1hc3RlciBmaWxlXHJcblx0ICAgXHRnZW5lcmF0ZUxpbmtzX21pbmkoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG5cdCAgICAvL2dlbmVyYXRlTGlua3MoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG5cdCAgICBhZmZpcm1VcGRhdGUoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG4gICAgfVxyXG5cclxuICAgICQoJy5jdXN0b20tY2FydC1jcnYnKS5jbGljayhmdW5jdGlvbigpIHtcclxuICAgICAgICAkKHRoaXMpLnNpYmxpbmdzKCdpbnB1dDpjaGVja2JveCcpLnByb3AoJ2NoZWNrZWQnLCBmYWxzZSk7XHJcbiAgICB9KTtcclxuXHJcbiAgICAvL3JlbW92ZSB0aGUgc3Bpbm5pbmcgbG9hZGVyIGFuaW1hdGlvbiBvbmNlIHRoZSBwYWdlIGhhcyBmaW5pc2hlZCBsb2FkaW5nIGFuZCBzZXR0aW5nIGFsbCB0aGUgcHJpY2VzXHJcblxyXG5cclxuICAgIC8vZm9yIHNob3dpbmcvaGlkaW5nIHRoZSBwaWxsb3cgYW5kIHNoZWV0cyBleHRyYSBvcHRpb25zXHJcbiAgICAkKFwiOmNoZWNrYm94XCIpLmNoYW5nZShmdW5jdGlvbihlKSB7XHJcbiAgICAgICAgaWYgKHRoaXMuaWQgPT09ICdhZGRwaWxsb3cnIHx8IHRoaXMuaWQgPT09ICdhZGRwcm90ZWN0b3InIHx8IHRoaXMuaWQgPT09ICdhZGRzaGVldHMnKXtcclxuICAgICAgICBcdGlmKCQodGhpcykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgICAgICAgICBcdFx0JCh0aGlzKS5wYXJlbnQoKS5jaGlsZHJlbihcIi5xdWFudGl0eVwiKS5zbGlkZURvd24oKTtcclxuXHJcbiAgICAgICAgICAgXHRcdGlmKHRoaXMuaWQgPT09ICdhZGRzaGVldHMnKXtcclxuICAgICAgICAgICBcdFx0XHQkKHRoaXMpLnBhcmVudCgpLmNoaWxkcmVuKFwiI2J1dHRvbi1ob2xkZXJcIikuc2xpZGVEb3duKCk7XHJcbiAgICAgICAgICAgXHRcdH1cclxuICAgICAgICAgICB9XHJcbiAgICAgICAgICAgZWxzZSB7XHJcbiAgICAgICAgICAgXHRcdCQodGhpcykucGFyZW50KCkuY2hpbGRyZW4oXCIucXVhbnRpdHlcIikuc2xpZGVVcCgpO1xyXG5cclxuICAgICAgICAgICBcdFx0aWYodGhpcy5pZCA9PT0gJ2FkZHNoZWV0cycpe1xyXG4gICAgICAgICAgIFx0XHRcdCQodGhpcykucGFyZW50KCkuY2hpbGRyZW4oXCIjYnV0dG9uLWhvbGRlclwiKS5zbGlkZVVwKCk7XHJcbiAgICAgICAgICAgXHRcdH1cclxuICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfSk7XHJcblxyXG4gICAgLy9mdW5jdGlvbiB0byBzZXQgYWxsIGFjY2Vzc29yaWVzIGRlcGVuZGluZyBvbiB1c2VyIHNlbGVjdGlvbiBhbmQgYmVkIHNpemVcclxuICAgIGZ1bmN0aW9uIHNldEFjY2Vzc29yaWVzKHNpemVJbmRleCl7XHJcbiAgICAgICAgLy9hZGRpbmcgdGhlIHBpbGxvd1xyXG4gICAgICAgIGlmKCQoJyNhZGRwaWxsb3cnKS5pcygnOmNoZWNrZWQnKSkge1xyXG4gICAgICAgICAgcGlsbG93SUQgPSBtLmdldEFjY2Vzc29yeUlEKDEsIDApO1xyXG4gICAgICAgICAgcGlsbG93UHJpY2UgPSBtLmdldEFjY2Vzc29yeVByaWNlKDEsIDApO1xyXG4gICAgICAgICAgLy91cGRhdGUgdGhlIHByaWNlIG9uIHRoZSBVSVxyXG4gICAgICAgICAgcGlsbG93QW1vdW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJwaWxsb3ctcXVhbnRpdHlcIikudmFsdWUgO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy9hZGRpbmcgdGhlIHNoZWV0c1xyXG4gICAgICAgIGlmKCQoJyNhZGRzaGVldHMnKS5pcygnOmNoZWNrZWQnKSl7XHJcbiAgICAgICAgICAvL2lmIHdoaXRlIHNoZWV0c1xyXG4gICAgICAgICAgaWYoJCgnI3doaXRlJykuaXMoJzpjaGVja2VkJykpe1xyXG4gICAgICAgICAgICBzaGVldHNJRCA9IG0uZ2V0QWNjZXNzb3J5SUQoMiwgc2l6ZUluZGV4KTtcclxuICAgICAgICAgICAgc2hlZXRzUHJpY2UgPSBtLmdldEFjY2Vzc29yeVByaWNlKDIsIHNpemVJbmRleCk7IFxyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgLy9pZiBncmV5IHNoZWV0c1xyXG4gICAgICAgICAgZWxzZSBpZigkKCcjZ3JleScpLmlzKCc6Y2hlY2tlZCcpKXtcclxuICAgICAgICAgICAgc2hlZXRzSUQgPSBtLmdldEFjY2Vzc29yeUlEKDMsIHNpemVJbmRleCk7XHJcbiAgICAgICAgICAgIHNoZWV0c1ByaWNlID0gbS5nZXRBY2Nlc3NvcnlQcmljZSgzLCBzaXplSW5kZXgpOyBcclxuICAgICAgICAgIH1cclxuICAgICAgICAgIHNoZWV0c0Ftb3VudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwic2hlZXRzLXF1YW50aXR5XCIpLnZhbHVlIDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vYWRkaW5nIHRoZSBtYXR0cmVzcyBwcm90ZWN0b3JcclxuICAgICAgICBpZigkKCcjYWRkcHJvdGVjdG9yJykuaXMoJzpjaGVja2VkJykpe1xyXG4gICAgICAgICAgICBwcm90ZWN0b3JJRCA9IG0uZ2V0QWNjZXNzb3J5SUQoNCwgc2l6ZUluZGV4KTtcclxuICAgICAgICAgICAgcHJvdGVjdG9yUHJpY2UgPSBtLmdldEFjY2Vzc29yeVByaWNlKDQsIHNpemVJbmRleCk7XHJcbiAgICAgICAgICAgIHByb3RlY3RvckFtb3VudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicHJvdGVjdG9yLXF1YW50aXR5XCIpLnZhbHVlIDtcclxuICAgICAgICB9XHJcbiAgICAgICAgLy9hZGRpbmcgdGhlIGFkanVzdGFibGUgYmFzZVxyXG4gICAgICAgIGlmKCQoJyNhZGRhZGp1c3RhYmxlJykuaXMoJzpjaGVja2VkJykpe1xyXG4gICAgICAgICAgYWRqdXN0YWJsZUlEID0gbS5nZXRBY2Nlc3NvcnlJRCg1LCBzaXplSW5kZXgpO1xyXG4gICAgICAgICAgYWRqdXN0YWJsZVByaWNlID0gbS5nZXRBY2Nlc3NvcnlQcmljZSg1LCBzaXplSW5kZXgpO1xyXG4gICAgICAgICAgYWRqdXN0YWJsZUFtb3VudCA9IDE7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vYWRkaW5nIHRoZSBmb3VuZGF0aW9uXHJcbiAgICAgICAgaWYoJCgnI2FkZGZvdW5kYXRpb24nKS5pcygnOmNoZWNrZWQnKSl7XHJcbiAgICAgICAgICBmb3VuZGF0aW9uSUQgPSBtLmdldEFjY2Vzc29yeUlEKDYsIHNpemVJbmRleCk7XHJcbiAgICAgICAgICBmb3VuZGF0aW9uUHJpY2UgPSBtLmdldEFjY2Vzc29yeVByaWNlKDYsIHNpemVJbmRleCk7XHJcbiAgICAgICAgICBmb3VuZGF0aW9uQW1vdW50ID0gMSA7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuXHJcblx0XHQgZnVuY3Rpb24gdXBkYXRlVUkgKCl7XHJcblx0XHQgICAgICBzYWxldGV4dCA9IFwiJFwiK2Rpc2NvdW50K1wiIE9mZlwiO1xyXG5cdFx0ICAgICAgLy9keW5hbWljYWxseSBzZXQgdGhlIHNhbGUgdGV4dFxyXG5cdFx0ICAgICAgLy8kKFwiI3R3b2ZyZWUgYlwiKS50ZXh0KHNhbGVudW0pO1xyXG5cdFx0ICAgICAgLy91cGRhdGUgdGhlIHJlc3Qgb2YgdGhlIHByaWNlcyBvbiB0aGUgdWkgYmFzZWQgb24gdGhlIFxyXG5cdFx0ICAgICAgcGlsbG93X3ByaWNlLmlubmVySFRNTCA9IFwiJFwiK20uZ2V0QWNjZXNzb3J5UHJpY2UoMSwgMCk7XHJcblx0XHQgICAgICBzaGVldHNfcHJpY2UuaW5uZXJIVE1MID0gXCIkXCIrbS5nZXRBY2Nlc3NvcnlQcmljZSgzLCBzaXplTnVtYmVyKTtcclxuXHRcdCAgICAgIHByb3RlY3Rvcl9wcmljZS5pbm5lckhUTUwgPSBcIiRcIittLmdldEFjY2Vzc29yeVByaWNlKDQsIHNpemVOdW1iZXIpO1xyXG5cdFx0ICAgICAgYWRqdXN0YWJsZV9wcmljZS5pbm5lckhUTUwgPSBcIiRcIittLmdldEFjY2Vzc29yeVByaWNlKDUsIHNpemVOdW1iZXIpO1xyXG5cdFx0ICAgICAgZm91bmRhdGlvbl9wcmljZS5pbm5lckhUTUwgPSBcIiRcIittLmdldEFjY2Vzc29yeVByaWNlKDYsIHNpemVOdW1iZXIpO1xyXG5cclxuXHRcdCAgICAgIC8vc2V0IHByaWNlIGR5bmFtaWNhbGx5IG9uIHBhZ2VcclxuXHRcdCAgICAgIHZhciBkcHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHByaWNlLWxpbmV0aHJ1Jyk7XHJcblx0XHQgICAgICBkcHJpY2UuaW5uZXJIVE1MID0gXCIkXCIrdG90YWxQcmljZTtcclxuXHJcblx0XHQgICAgICAvL3JlZmxlY3QgcHJpY2Ugd2l0aCBkaXNjb3VudCBhbW91bnRcclxuXHRcdCAgICAgIHZhciBkaXNjb3VudGVkX19wcmljZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcHJpY2UnKTtcclxuXHRcdCAgICAgIGRpc2NvdW50ZWRfX3ByaWNlLmlubmVySFRNTCA9IFwiJFwiK2Rpc2NvdW50ZWRQcmljZTtcclxuXHJcblx0XHQgICAgICAvL2NoYW5nZSB2YWx1ZSBmb3IgZGlzY291bnQgYW1vdW50IG9uIHBhZ2VcclxuXHRcdCAgICAgIHZhciB0b3RhbF9kaXNjb3VudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNjb3VudCcpO1xyXG5cdFx0ICAgICAgdG90YWxfZGlzY291bnQuaW5uZXJIVE1MID0gXCIoJFwiK2Rpc2NvdW50K1wiIE9GRilcIjtcclxuXHJcblx0XHQgICAgICAvL3NldCB0aGUgc2l6ZSBkaW1lbnNpb25zIGZvciB0aGUgc2VsZWN0ZWQgc2l6ZWRcclxuXHRcdCAgICAgIHZhciBzaXplbGluZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaXplLWRpbWVuc2lvbnMnKTtcclxuXHRcdCAgICAgIHNpemVsaW5lLmlubmVySFRNTCA9IHNpemVEaW1lbnNpb25zO1xyXG5cclxuXHJcblx0XHQgICAgICBsaW5rc0NvbnRhaW5lci5pbm5lckhUTUwgPSBcIjxhIGhyZWY9XFxcIi9jaGVja291dC8/ZmlsbF9jYXJ0PVwiICsgbWF0dHJlc3NJRCArIFwiLFwiICsgcGlsbG93QW1vdW50ICsgXCJ4XCIgKyBwaWxsb3dJRCArIFwiLFwiICsgZm91bmRhdGlvbklEICsgXCIsXCIgKyBhZGp1c3RhYmxlSUQgKyBcIixcIiArIHNoZWV0c0Ftb3VudCArIFwieFwiICsgc2hlZXRzSUQgKyBcIixcIiArIHByb3RlY3RvckFtb3VudCArIFwieFwiICsgcHJvdGVjdG9ySUQgKyBcIixcIiArIFwiJmFwcGx5X2NvdXBvbj1cIitjb3Vwb24rXCJcXFwiIHN0eWxlPVxcXCJ0ZXh0LWRlY29yYXRpb246bm9uZTtcXFwiPjxzcGFuIGNsYXNzPVxcXCJjdXN0b20tY2FydC1zaG9wXFxcIj5BZGQgdG8gQ2FydDwvc3Bhbj48L2E+XCI7XHJcblx0XHQgICAgfVxyXG5cdFx0Ly9jYWxsZWQgdG8gbmVnYXRlIGFtb3VudHMgZm9yIGFjY2Vzc29yaWVzIHRoYXQgd2VyZSB1bmNoZWNrZWRcclxuXHRcdGZ1bmN0aW9uIG5lZ2F0ZUFtb3VudHMoKXtcclxuXHRcdCAgLy8gbWFrZSBzdXJlIHRvIG5lZ2F0ZSBhbW91bnQgZm9yIGl0ZW0gdGhhdCBoYXMgYmVlbiB1bmNoZWNrZWRcclxuXHRcdCAgaWYoJCgnI2FkZHBpbGxvdycpLmlzKCc6Y2hlY2tlZCcpID09IGZhbHNlKSB7XHJcblx0XHQgICAgcGlsbG93UHJpY2UgPSAwIDtcclxuXHRcdCAgICBwaWxsb3dBbW91bnQgPSAtMSA7XHJcblx0XHQgICAgLy8kKCcjdHdvZnJlZScpLmNzcyhcImRpc3BsYXlcIixcImlubGluZS1ibG9ja1wiKTtcclxuXHRcdCAgfVxyXG5cdFx0IC8vIGVsc2V7JCgnI3R3b2ZyZWUnKS5jc3MoXCJkaXNwbGF5XCIsXCJub25lXCIpO31cclxuXHJcblx0XHQgIGlmKCQoJyNhZGRmb3VuZGF0aW9uJykuaXMoJzpjaGVja2VkJykgPT0gZmFsc2UpIHtmb3VuZGF0aW9uUHJpY2UgPSAwIDtmb3VuZGF0aW9uQW1vdW50ID0gLTEgOyBmb3VuZGF0aW9uSUQgPSBcIlwiO31cclxuXHRcdCAgaWYoJCgnI2FkZHByb3RlY3RvcicpLmlzKCc6Y2hlY2tlZCcpID09IGZhbHNlKSB7cHJvdGVjdG9yUHJpY2UgPSAwIDtwcm90ZWN0b3JBbW91bnQgPSAtMSA7cHJvdGVjdG9ySUQ9XCJcIjt9IFxyXG5cdFx0ICBpZigkKCcjYWRkc2hlZXRzJykuaXMoJzpjaGVja2VkJykgPT0gZmFsc2UpIHtzaGVldHNQcmljZSA9IDAgO3NoZWV0c0Ftb3VudCA9IC0xIDtzaGVldHNJRCA9IFwiXCI7fVxyXG5cdFx0ICBpZigkKCcjYWRkYWRqdXN0YWJsZScpLmlzKCc6Y2hlY2tlZCcpID09IGZhbHNlKSB7YWRqdXN0YWJsZVByaWNlID0gMCA7YWRqdXN0YWJsZUFtb3VudCA9IC0xIDthZGp1c3RhYmxlSUQgPVwiXCI7fSBcclxuXHRcdH1cclxuXHJcblx0XHRmdW5jdGlvbiBjYWxjdWxhdGVUb3RhbCAoKXtcclxuXHRcdCAgdG90YWxQcmljZSA9IG1hdHRyZXNzUHJpY2UgKyAocGlsbG93UHJpY2UgKiBwaWxsb3dBbW91bnQpICsgZm91bmRhdGlvblByaWNlICsgKHNoZWV0c1ByaWNlICogc2hlZXRzQW1vdW50KSArIChwcm90ZWN0b3JQcmljZSAqIHByb3RlY3RvckFtb3VudCkgKyAoYWRqdXN0YWJsZVByaWNlICogYWRqdXN0YWJsZUFtb3VudCk7XHJcblx0XHQgIGRpc2NvdW50ZWRQcmljZSA9IHRvdGFsUHJpY2UgLSBkaXNjb3VudCA7XHJcblx0XHR9XHJcblxyXG4gICAgZnVuY3Rpb24gc2V0QWNjZXNzb3JpZXNfbWluaShzaXplSW5kZXgpe1xyXG4gICAgICAgIC8vYWRkaW5nIHRoZSBwaWxsb3dcclxuICAgICAgICBpZigkKCcjYWRkcGlsbG93JykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgICAgICAgIHBpbGxvd0lEID0gbS5nZXRBY2Nlc3NvcnlJRCgxLCAwKTtcclxuICAgICAgICAgIHBpbGxvd1ByaWNlID0gbS5nZXRBY2Nlc3NvcnlQcmljZSgxLCAwKTtcclxuICAgICAgICAgIC8vdXBkYXRlIHRoZSBwcmljZSBvbiB0aGUgVUlcclxuICAgICAgICAgIHBpbGxvd0Ftb3VudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicGlsbG93LXF1YW50aXR5XCIpLnZhbHVlIDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vYWRkaW5nIHRoZSBzaGVldHNcclxuICAgICAgICBpZigkKCcjYWRkc2hlZXRzJykuaXMoJzpjaGVja2VkJykpe1xyXG4gICAgICAgICAgLy9pZiB3aGl0ZSBzaGVldHNcclxuICAgICAgICAgIGlmKCQoJyN3aGl0ZScpLmlzKCc6Y2hlY2tlZCcpKXtcclxuICAgICAgICAgICAgc2hlZXRzSUQgPSBtLmdldEFjY2Vzc29yeUlEKDIsIHNpemVJbmRleCk7XHJcbiAgICAgICAgICAgIHNoZWV0c1ByaWNlID0gbS5nZXRBY2Nlc3NvcnlQcmljZSgyLCBzaXplSW5kZXgpOyBcclxuICAgICAgICAgIH1cclxuICAgICAgICAgIC8vaWYgZ3JleSBzaGVldHNcclxuICAgICAgICAgIGVsc2UgaWYoJCgnI2dyZXknKS5pcygnOmNoZWNrZWQnKSl7XHJcbiAgICAgICAgICAgIHNoZWV0c0lEID0gbS5nZXRBY2Nlc3NvcnlJRCgzLCBzaXplSW5kZXgpO1xyXG4gICAgICAgICAgICBzaGVldHNQcmljZSA9IG0uZ2V0QWNjZXNzb3J5UHJpY2UoMywgc2l6ZUluZGV4KTsgXHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICBzaGVldHNBbW91bnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInNoZWV0cy1xdWFudGl0eVwiKS52YWx1ZSA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvL2FkZGluZyB0aGUgbWF0dHJlc3MgcHJvdGVjdG9yXHJcbiAgICAgICAgaWYoJCgnI2FkZHByb3RlY3RvcicpLmlzKCc6Y2hlY2tlZCcpKXtcclxuICAgICAgICAgICAgcHJvdGVjdG9ySUQgPSBtLmdldEFjY2Vzc29yeUlEKDQsIHNpemVJbmRleCk7XHJcbiAgICAgICAgICAgIHByb3RlY3RvclByaWNlID0gbS5nZXRBY2Nlc3NvcnlQcmljZSg0LCBzaXplSW5kZXgpO1xyXG4gICAgICAgICAgICBwcm90ZWN0b3JBbW91bnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInByb3RlY3Rvci1xdWFudGl0eVwiKS52YWx1ZSA7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vYWRkaW5nIHRoZSBhZGp1c3RhYmxlIGJhc2VcclxuICAgICAgICBpZigkKCcjYWRkYWRqdXN0YWJsZScpLmlzKCc6Y2hlY2tlZCcpKXtcclxuICAgICAgICAgIGFkanVzdGFibGVJRCA9IG0uZ2V0QWNjZXNzb3J5SUQoNSwgc2l6ZUluZGV4KTtcclxuICAgICAgICAgIGFkanVzdGFibGVQcmljZSA9IG0uZ2V0QWNjZXNzb3J5UHJpY2UoNSwgc2l6ZUluZGV4KTtcclxuICAgICAgICAgIGFkanVzdGFibGVBbW91bnQgPSAxO1xyXG4gICAgICAgIH1cclxuICAgICAgICAvL2FkZGluZyB0aGUgZm91bmRhdGlvblxyXG4gICAgICAgIGlmKCQoJyNhZGRmb3VuZGF0aW9uJykuaXMoJzpjaGVja2VkJykpe1xyXG4gICAgICAgICAgZm91bmRhdGlvbklEID0gbS5nZXRBY2Nlc3NvcnlJRCg2LCBzaXplSW5kZXgpO1xyXG4gICAgICAgICAgZm91bmRhdGlvblByaWNlID0gbS5nZXRBY2Nlc3NvcnlQcmljZSg2LCBzaXplSW5kZXgpO1xyXG4gICAgICAgICAgZm91bmRhdGlvbkFtb3VudCA9IDEgO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvL2xhc3QgZnVuY3Rpb24gY2FsbGVkIGluIGdlbmVyYXRlTGlua3MoKSwgdXBkYXRlcyB0aGUgVUkgd2l0aCBhbGwgdGhlIGNvcnJlY3QgcHJpY2VzIGFuZCBhZGQgdG8gY2FydCBsaW5rXHJcblxyXG4gICAgLy9jYWxsZWQgdG8gc2hvdy9oaWRlIHRoZSBhZGp1c3RhYmxlIHJvdywgb25seSB2aXNpYmxlIGlmIHVzZXIgc2VsZWN0ZWQgdGhlIFxyXG4gICAgZnVuY3Rpb24gYWRqdXN0QWRqdXN0YWJsZVJvdyAoc2hvdyl7XHJcbiAgICAgIHZhciBzdHlsZSA9IHNob3cgPT0gdHJ1ZSA/ICdibG9jaycgOiAnbm9uZScgO1xyXG5cclxuICAgICAgaWYgKCQoJyNhZGRhZGp1c3RhYmxlJykuaXMoJzpjaGVja2VkJykpe1xyXG4gICAgICAgIC8vJCgnI2FkZGFkanVzdGFibGUnKS5jbGljaygpO1xyXG4gICAgICAgICQoJyNhZGRhZGp1c3RhYmxlJykucHJvcCgnY2hlY2tlZCcsIHNob3cpO1xyXG4gICAgICB9XHJcbiAgICAgICQoJyNhZGp1c3RhYmxlLXJvdycpLmNzcygnZGlzcGxheScsIHN0eWxlKTtcclxuICAgIH1cclxuXHJcbiAgIC8qIGZ1bmN0aW9uIGNoZWNrQmVkVHlwZSgpe1xyXG4gICAgXHRpZigkKCcubWF0dHJlc3Mtc2l6ZScpLnZhbCgpID09ICdnYl9tYWluJyApe1xyXG4gICAgXHR9XHJcbiAgICBcdGVsc2UgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAnZ2JfbHV4ZScgKXtcclxuICAgIFx0fVxyXG4gICAgXHRlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ2diX2ZsZXgnICl7XHJcbiAgICBcdH1cclxuICAgIH0qL1xyXG5cclxuICAgIGZ1bmN0aW9uIGdlbmVyYXRlTGlua3Mob2JqKXtcclxuICAgICAgICB2YXIgc2FsZW51bSA9IFwiXCI7XHJcblxyXG4gICAgICAgIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ3R3bm1hdCcgKXtcclxuICAgICAgICAgIHNpemVOdW1iZXIgPSAxO1xyXG4gICAgICBcdCAgbnNpemUgPSBtLmdldE5TaXplKHNpemVOdW1iZXIpIDtcclxuICAgICAgICAgIG1hdHRyZXNzUHJpY2UgPSBtLmdldFR3aW5QcmljZSgpO1xyXG4gICAgICAgICAgbWF0dHJlc3NJRCA9IG0uZ2V0UHJvZHVjdElEKHNpemVOdW1iZXIpO1xyXG4gICAgICAgICAgc2FsZW51bSA9IDE7XHJcblxyXG4gICAgICAgICAgYWRqdXN0QWRqdXN0YWJsZVJvdyhmYWxzZSk7XHJcbiAgICAgICAgICBzaXplRGltZW5zaW9ucyA9IFwiVHdpbiBTaXplIERpbWVuc2lvbnMgLSAzOOKAnSB4IDc14oCdIDU4IGxic1wiO1xyXG4gICAgICAgICAgc2V0QWNjZXNzb3JpZXMoMSk7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAneGxtYXQnICl7XHJcbiAgICAgICAgICBzaXplTnVtYmVyID0gMjtcclxuICAgICAgICAgIG5zaXplID0gbS5nZXROU2l6ZShzaXplTnVtYmVyKSA7XHJcbiAgICAgICAgICBtYXR0cmVzc1ByaWNlID0gbS5nZXRUd2luWExQcmljZSgpO1xyXG4gICAgICAgICAgbWF0dHJlc3NJRCA9IG0uZ2V0UHJvZHVjdElEKDIpO1xyXG5cclxuICAgICAgICAgIHNhbGVudW0gPSAxO1xyXG4gICAgICAgICAgYWRqdXN0QWRqdXN0YWJsZVJvdyh0cnVlKTtcclxuICAgICAgICAgIHNpemVEaW1lbnNpb25zID0gXCJUd2luIFhMIFNpemUgRGltZW5zaW9ucyAtIDM44oCdIHggODDigJ0gNTggbGJzXCI7XHJcbiAgICAgICAgICBzZXRBY2Nlc3NvcmllcygyKTtcclxuICAgICAgICB9XHJcbiAgICAgICAgZWxzZSBpZigkKCcubWF0dHJlc3Mtc2l6ZScpLnZhbCgpID09ICdmbGxtYXQnICl7XHJcbiAgICAgICAgICBzaXplTnVtYmVyID0gMztcclxuICAgICAgICAgIG5zaXplID0gbS5nZXROU2l6ZShzaXplTnVtYmVyKSA7XHJcbiAgICAgICAgICBtYXR0cmVzc1ByaWNlID0gbS5nZXRGdWxsUHJpY2UoKTtcclxuICAgICAgICAgIG1hdHRyZXNzSUQgPSBtLmdldFByb2R1Y3RJRCgzKTtcclxuXHJcbiAgICAgICAgICBzYWxlbnVtID0gMTtcclxuICAgICAgICAgIGFkanVzdEFkanVzdGFibGVSb3coZmFsc2UpO1xyXG4gICAgICAgICAgc2l6ZURpbWVuc2lvbnMgPSBcIkZ1bGwgU2l6ZSBEaW1lbnNpb25zIC0gNTTigJ0geCA3NeKAnSA1OCBsYnNcIjtcclxuICAgICAgICAgIHNldEFjY2Vzc29yaWVzKDMpO1xyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ3Fubm1hdCcgKXtcclxuICAgICAgICAgIHNpemVOdW1iZXIgPSA0O1xyXG4gICAgICAgICAgbnNpemUgPSBtLmdldE5TaXplKHNpemVOdW1iZXIpIDtcclxuICAgICAgICAgIG1hdHRyZXNzUHJpY2UgPSBtLmdldFF1ZWVuUHJpY2UoKTtcclxuICAgICAgICAgIG1hdHRyZXNzSUQgPSBtLmdldFByb2R1Y3RJRCg0KTsvL3dpbGwgYWx3YXlzIHJldHVybiBpbnRlZ2VyXHJcblxyXG5cclxuICAgICAgICAgIHNhbGVudW0gPSAyO1xyXG4gICAgICAgICAgYWRqdXN0QWRqdXN0YWJsZVJvdyh0cnVlKTtcclxuICAgICAgICAgIHNpemVEaW1lbnNpb25zID0gXCJRdWVlbiBTaXplIERpbWVuc2lvbnMgLSA2MOKAnSB4IDgw4oCdIDU4IGxic1wiO1xyXG4gICAgICAgICAgc2V0QWNjZXNzb3JpZXMoNCk7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAna25nbWF0JyApe1xyXG4gICAgICAgICAgc2l6ZU51bWJlciA9IDU7XHJcbiAgICAgICAgICBuc2l6ZSA9IG0uZ2V0TlNpemUoc2l6ZU51bWJlcikgO1xyXG4gICAgICAgICAgbWF0dHJlc3NQcmljZSA9IG0uZ2V0S2luZ1ByaWNlKCk7XHJcbiAgICAgICAgICBtYXR0cmVzc0lEID0gbS5nZXRQcm9kdWN0SUQoNSk7XHJcblxyXG5cclxuICAgICAgICAgIHNhbGVudW0gPSAyO1xyXG4gICAgICAgICAgYWRqdXN0QWRqdXN0YWJsZVJvdyh0cnVlKTtcclxuICAgICAgICAgIHNpemVEaW1lbnNpb25zID0gXCJLaW5nIFNpemUgRGltZW5zaW9ucyAtIDc24oCdIHggODDigJ0gMTEyIGxic1wiO1xyXG4gICAgICAgICAgc2V0QWNjZXNzb3JpZXMoNSk7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAnY2tnbWF0JyApe1xyXG4gICAgICAgICAgc2l6ZU51bWJlciA9IDY7XHJcbiAgICAgICAgICBuc2l6ZSA9IG0uZ2V0TlNpemUoc2l6ZU51bWJlcikgO1xyXG4gICAgICAgICAgbWF0dHJlc3NQcmljZSA9IG0uZ2V0Q2FsS2luZ1ByaWNlKCk7XHJcbiAgICAgICAgICBtYXR0cmVzc0lEID0gbS5nZXRQcm9kdWN0SUQoNik7XHJcblxyXG4gICAgICAgICAgc2FsZW51bSA9IDI7XHJcbiAgICAgICAgICBzaXplRGltZW5zaW9ucyA9IFwiQ2FsIEtpbmcgU2l6ZSBEaW1lbnNpb25zIC0gNzLigJ0geCA4NOKAnSAxMTIgbGJzXCI7XHJcbiAgICAgICAgICBzZXRBY2Nlc3Nvcmllcyg2KTtcclxuICAgICAgICAgIGFkanVzdEFkanVzdGFibGVSb3coZmFsc2UpO1xyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ3NwbHRrbmcnICl7XHJcbiAgICAgICAgICBzaXplTnVtYmVyID0gNztcclxuICAgICAgICAgIG5zaXplID0gbS5nZXROU2l6ZShzaXplTnVtYmVyKSA7XHJcbiAgICAgICAgICBtYXR0cmVzc1ByaWNlID0gMiptLmdldFR3aW5YTFByaWNlKCk7XHJcbiAgICAgICAgICAvLzIgdHdpbnhsIGlkc1xyXG4gICAgICAgICAgbWF0dHJlc3NJRCA9IFwiMnhcIittLmdldFByb2R1Y3RJRCgyKTtcclxuXHJcbiAgICAgICAgICBzYWxlbnVtID0gMjtcclxuICAgICAgICAgIHNpemVEaW1lbnNpb25zID0gXCJTcGxpdCBLaW5nIFNpemUgRGltZW5zaW9ucyAtIDcy4oCdIHggODTigJ0gMTEyIGxic1wiO1xyXG4gICAgICAgICAgc2V0QWNjZXNzb3JpZXMoNyk7XHJcbiAgICAgICAgICBhZGp1c3RBZGp1c3RhYmxlUm93KHRydWUpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy9BSkFYIENBTEwsIEdFVCBBTEwgVEhFIERFVEFJTFMgRk9SIFRISVMgQ09VUE9OIEJBU0VEIE9OIFRIRSBJRCBUSEFUIElTIFBBU1NFRCBJTlxyXG4gICAgICAgIC8vVEhJUyBXSUxMIEFMU08gU0VUIFRIRSBQUk9NTyBNRVNTQUdFXHJcbiAgICAgICAgY291cG9uID0gbS5nZXRDb3Vwb25Db2RlKHNpemVOdW1iZXIpIDtcclxuICAgICAgICBkaXNjb3VudCA9IG0uZ2V0Q291cG9uRGlzY291bnQoc2l6ZU51bWJlcik7XHJcblxyXG4gICAgICAgIG5lZ2F0ZUFtb3VudHMoKTtcclxuICAgICAgICBjYWxjdWxhdGVUb3RhbCgpO1xyXG4gICAgICAgIHVwZGF0ZVVJKCk7XHJcblxyXG5cclxuXHRcdCAgICAkKFwiI3NhbGUtc2lnblwiKS5odG1sKCBtLmdldFByb21vTWVzc2FnZShzaXplTnVtYmVyLCBkaXNjb3VudCwgbS5nZXRDb3Vwb25GcmVlSXRlbUFtb3VudChzaXplTnVtYmVyKSwgbS5nZXRDb3Vwb25GcmVlSXRlbUFtb3VudFZhbHVlKHNpemVOdW1iZXIpKSApO1xyXG5cclxuXHRcdC8vdGVzdGluZyBvbmx5OiBzaG93IHdoaWNoIGNvdXBvbiBpcyBiZWluZyBhcHBsaWVkXHJcblx0Ly9cdGNvbnNvbGUubG9nKFwicHJvZHVjdCBpZCBpcyB0aGlzOiBcIittYXR0cmVzc0lEKSA7XHJcblx0Ly9cdGNvbnNvbGUubG9nKFwic2VsZWN0ZWQgY291cG9uIHRlc3Q6Ojo6ICAgXCIrY291cG9uKTtcclxuXHQvL1x0Y29uc29sZS5sb2coXCJzZWxlY3RlZCBjb3Vwb24gZGlzY291bnQgdGVzdDo6OjogICBcIitkaXNjb3VudCk7XHJcbiAgICAgICBcclxuICAgIH1cclxuXHJcbiAgICAvLyMgc291cmNlVVJMPXBlbi5qc1xyXG4gICAgZnVuY3Rpb24gYWZmaXJtVXBkYXRlIChvYmopIHtcclxuICAgIFx0XHJcbiAgICBcdCQoXCIuYWZmaXJtLWFzLWxvdy1hc1wiKS5hdHRyKFwiZGF0YS1hbW91bnRcIiwgZGlzY291bnRlZFByaWNlK1wiMDBcIik7ICBcclxuXHJcbiAgICBcdGlmIChkaXNjb3VudGVkUHJpY2UgPD0gJzEwMDAnKSB7XHJcbiAgICBcdCAgICAkKFwiLmFmZmlybS1hcy1sb3ctYXNcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIixcInByb21vX3NldF9wcV8xXCIpOyAgXHJcbiAgICBcdH1cclxuICAgIFx0ZWxzZSBpZiAoZGlzY291bnRlZFByaWNlIDw9ICcxNTAwJykge1xyXG4gICAgXHQgICAgJChcIi5hZmZpcm0tYXMtbG93LWFzXCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsXCJwcm9tb19zZXRfcHFfMlwiKTsgIFxyXG4gICAgXHR9XHJcbiAgICBcdGVsc2UgaWYgKGRpc2NvdW50ZWRQcmljZSA8PSAnMjQ1MCcpIHtcclxuICAgIFx0ICAgICQoXCIuYWZmaXJtLWFzLWxvdy1hc1wiKS5hdHRyKFwiZGF0YS1wcm9tby1pZFwiLFwicHJvbW9fc2V0X3BxXzNcIik7ICBcclxuICAgIFx0fSAgIFxyXG4gICAgXHRlbHNlIGlmIChkaXNjb3VudGVkUHJpY2UgPiAnMjQ1MScpIHtcclxuICAgIFx0ICAgICQoXCIuYWZmaXJtLWFzLWxvdy1hc1wiKS5hdHRyKFwiZGF0YS1wcm9tby1pZFwiLFwicHJvbW9fc2V0X3BxXzRcIik7ICBcclxuICAgIFx0fSAgICAgICAgICAgIFxyXG5cclxuICAgICAgLy9yZWZyZXNoIHRoZSBVSVxyXG4gICAgICBhZmZpcm0udWkucmVmcmVzaCgpOyBcclxuICAgIH1cclxuXHJcbiAgICAvL3VzZSB0aGlzIGZvciBtaW5pIGFkZCB0byBjYXJ0IHNlY3Rpb25zIHRocm91Z2hvdXQgcGFnZXMgd2hlcmUgdGhlIHVzZXIgb25seSBhZGRzIHRoZSBtYXR0cmVzcyB0byBjYXJ0XHJcbiAgICBmdW5jdGlvbiBnZW5lcmF0ZUxpbmtzX21pbmkob2JqKXtcclxuICAgICAgICAgIHZhciBwYXRoID0gd2luZG93LmxvY2F0aW9uLnBhdGhuYW1lLnRvTG93ZXJDYXNlKCk7XHJcbiAgICAgICAgICB2YXIgYmVkSUQgPSAnJztcclxuICAgICAgICAgIHZhciBjb3Vwb25OdW0gPSAwO1xyXG5cclxuICAgICAgICAgIGlmKCQoJy5tYXR0cmVzcy10eXBlJykudmFsKCkgPT0gJ2diX21haW4nICl7bSA9IG5ldyBCZWQoMSk7ICQoXCIuZ3BpbGxvdy10aXRsZTIgYlwiKS5odG1sKFwiVGhlIEdob3N0QmVkXCIpO31cclxuICAgICAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXR5cGUnKS52YWwoKSA9PSAnZ2JfbHV4ZScgKXttID0gbmV3IEJlZCgyKTsgJChcIi5ncGlsbG93LXRpdGxlMiBiXCIpLmh0bWwoXCJHaG9zdEJlZCBMdXhlXCIpO31cclxuICAgICAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXR5cGUnKS52YWwoKSA9PSAnZ2JfZmxleCcgKXttID0gbmV3IEJlZCgzKTsgJChcIi5ncGlsbG93LXRpdGxlMiBiXCIpLmh0bWwoXCJHaG9zdEJlZCBGbGV4XCIpO31cclxuXHJcblxyXG4gICAgICAgICAgLy8vbWF0dHJlc3MvdHdpbiBwYWdlXHJcbiAgICAgICAgICBpZihwYXRoID09IFwiL21hdHRyZXNzL3R3aW4vXCIpe1xyXG4gICAgICAgICAgc2l6ZU51bWJlciA9IDE7XHJcbiAgICAgICAgICBuc2l6ZSA9IG0uZ2V0TlNpemUoc2l6ZU51bWJlcikgO1xyXG4gICAgICAgICAgbWF0dHJlc3NQcmljZSA9IG0uZ2V0VHdpblByaWNlKCk7XHJcbiAgICAgICAgICBtYXR0cmVzc0lEID0gbS5nZXRQcm9kdWN0SUQoc2l6ZU51bWJlcik7XHJcbiAgICAgICAgICBkaXNjb3VudCA9IG0uZ2V0Q291cG9uRGlzY291bnQoMSkgO1xyXG5cclxuICAgICAgICAgIC8vdHdpbiB3aWxsIGFsd2F5cyBiZSB0aGUgZmlyc3QgY291cG9uXHJcbiAgICAgICAgICBjb3Vwb24gPSBtLmdldENvdXBvbkNvZGUoMSk7XHJcbiAgICAgICAgICBzYWxlbnVtID0gMTtcclxuXHJcbiAgICAgICAgICBcdFx0XHRzaXplRGltZW5zaW9ucyA9IFwiVHdpbiBYTCBTaXplIERpbWVuc2lvbnMgLSAzOOKAnSB4IDc14oCdIDU4IGxic1wiO1xyXG5cclxuICAgICAgICAgIHNldEFjY2Vzc29yaWVzX21pbmkoMSk7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICAvLy9tYXR0cmVzcy90d2luLXhsIHBhZ2VcclxuICAgICAgICAgIGVsc2UgaWYocGF0aCA9PSBcIi9tYXR0cmVzcy90d2luLXhsL1wiKXtcclxuICAgICAgICAgIHNpemVOdW1iZXIgPSAyO1xyXG4gICAgICAgICAgbnNpemUgPSBtLmdldE5TaXplKHNpemVOdW1iZXIpIDtcclxuICAgICAgICAgIG1hdHRyZXNzUHJpY2UgPSBtLmdldFR3aW5YTFByaWNlKCk7XHJcblxyXG5cclxuICAgICAgICAgIHNhbGVudW0gPSAxO1xyXG4gICAgICAgICAgLy9hZGp1c3RBZGp1c3RhYmxlUm93KHRydWUpO1xyXG4gICAgICAgICAgc2l6ZURpbWVuc2lvbnMgPSBcIlR3aW4gWEwgU2l6ZSBEaW1lbnNpb25zIC0gMzjigJ0geCA4MOKAnSA1OCBsYnNcIjtcclxuICAgICAgICAgIHNldEFjY2Vzc29yaWVzX21pbmkoMik7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICAvLy9tYXR0cmVzcy9mdWxsIHBhZ2VcclxuICAgICAgICAgIGVsc2UgaWYocGF0aCA9PSBcIi9tYXR0cmVzcy9mdWxsL1wiKXtcclxuICAgICAgICAgIHNpemVOdW1iZXIgPSAzO1xyXG4gICAgICAgICAgbnNpemUgPSBtLmdldE5TaXplKHNpemVOdW1iZXIpIDtcclxuICAgICAgICAgIG1hdHRyZXNzUHJpY2UgPSBtLmdldEZ1bGxQcmljZSgpO1xyXG5cclxuICAgICAgICAgIHNhbGVudW0gPSAxO1xyXG4gICAgICAgICAgLy9hZGp1c3RBZGp1c3RhYmxlUm93KGZhbHNlKTtcclxuICAgICAgICAgIHNpemVEaW1lbnNpb25zID0gXCJGdWxsIFNpemUgRGltZW5zaW9ucyAtIDU04oCdIHggNzXigJ0gNTggbGJzXCI7XHJcbiAgICAgICAgICBzZXRBY2Nlc3Nvcmllc19taW5pKDMpO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgLy8vbWF0dHJlc3MvcXVlZW4gcGFnZVxyXG4gICAgICAgICAgZWxzZSBpZihwYXRoID09IFwiL21hdHRyZXNzL3F1ZWVuL1wiKXtcclxuICAgICAgICAgIHNpemVOdW1iZXIgPSA0O1xyXG4gICAgICAgICAgbnNpemUgPSBtLmdldE5TaXplKHNpemVOdW1iZXIpIDtcclxuICAgICAgICAgIG1hdHRyZXNzUHJpY2UgPSBtLmdldFF1ZWVuUHJpY2UoKTtcclxuXHJcblxyXG4gICAgICAgICAgc2FsZW51bSA9IDE7XHJcbiAgICAgICAgICAvL2FkanVzdEFkanVzdGFibGVSb3codHJ1ZSk7XHJcbiAgICAgICAgICBzaXplRGltZW5zaW9ucyA9IFwiUXVlZW4gU2l6ZSBEaW1lbnNpb25zIC0gNjDigJ0geCA4MOKAnSA1OCBsYnNcIjtcclxuICAgICAgICAgIHNldEFjY2Vzc29yaWVzX21pbmkoNCk7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICAvLy9tYXR0cmVzcy9raW5nIHBhZ2VcclxuICAgICAgICAgIGVsc2UgaWYocGF0aCA9PSBcIi9tYXR0cmVzcy9raW5nL1wiKXtcclxuICAgICAgICAgIHNpemVOdW1iZXIgPSA1O1xyXG4gICAgICAgICAgbnNpemUgPSBtLmdldE5TaXplKHNpemVOdW1iZXIpIDtcclxuICAgICAgICAgIG1hdHRyZXNzUHJpY2UgPSBtLmdldEtpbmdQcmljZSgpO1xyXG5cclxuICAgICAgICAgIHNhbGVudW0gPSAxO1xyXG4gICAgICAgICAgLy9hZGp1c3RBZGp1c3RhYmxlUm93KHRydWUpO1xyXG4gICAgICAgICAgc2l6ZURpbWVuc2lvbnMgPSBcIktpbmcgU2l6ZSBEaW1lbnNpb25zIC0gNzbigJ0geCA4MOKAnSAxMTIgbGJzXCI7XHJcbiAgICAgICAgICBzZXRBY2Nlc3Nvcmllc19taW5pKDUpO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgLy8vbWF0dHJlc3MvY2FsLWtpbmdcclxuICAgICAgICAgIGVsc2UgaWYocGF0aCA9PSBcIi9tYXR0cmVzcy9jYWxpZm9ybmlhLWtpbmcvXCIpe1xyXG4gICAgICAgICAgc2l6ZU51bWJlciA9IDY7XHJcbiAgICAgICAgICBuc2l6ZSA9IG0uZ2V0TlNpemUoc2l6ZU51bWJlcikgO1xyXG4gICAgICAgICAgbWF0dHJlc3NQcmljZSA9IG0uZ2V0Q2FsS2luZ1ByaWNlKCk7XHJcblxyXG4gICAgICAgICAgc2FsZW51bSA9IDE7XHJcbiAgICAgICAgICBzaXplRGltZW5zaW9ucyA9IFwiQ2FsIEtpbmcgU2l6ZSBEaW1lbnNpb25zIC0gNzLigJ0geCA4NOKAnSAxMTIgbGJzXCI7XHJcbiAgICAgICAgICBzZXRBY2Nlc3Nvcmllc19taW5pKDYpO1xyXG4gICAgICAgICAgLy9hZGp1c3RBZGp1c3RhYmxlUm93KGZhbHNlKTtcclxuICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICBtYXR0cmVzc0lEID0gbS5nZXRQcm9kdWN0SUQoc2l6ZU51bWJlcik7XHJcbiAgICAgICAgICBjb3Vwb24gPSBtLmdldENvdXBvbkNvZGUoc2l6ZU51bWJlcikgO1xyXG4gICAgICAgICAgZGlzY291bnQgPSBtLmdldENvdXBvbkRpc2NvdW50KHNpemVOdW1iZXIpO1xyXG5cclxuICAgICAgICAgIG5lZ2F0ZUFtb3VudHMoKTtcclxuICAgICAgICAgIGNhbGN1bGF0ZVRvdGFsKCk7XHJcbiAgICAgICAgICB1cGRhdGVVSSgpO1xyXG5cclxuICAgICAgICAgICAgJChcIiNzYWxlLXNpZ25cIikuaHRtbCggbS5nZXRQcm9tb01lc3NhZ2Uoc2l6ZU51bWJlciwgZGlzY291bnQsIG0uZ2V0Q291cG9uRnJlZUl0ZW1BbW91bnQoc2l6ZU51bWJlciksIG0uZ2V0Q291cG9uRnJlZUl0ZW1BbW91bnRWYWx1ZShzaXplTnVtYmVyKSkgKTtcclxuICAgICAgICAgICAvLyBjaGVja0JlZFR5cGUoKTtcclxuICAgICAgICAgICAgIC8vc2V0IHVuY2hlY2tlZCBpdGVtcyB0byAtMVxyXG4gICAgICAgICAgICBuZWdhdGVBbW91bnRzKCk7XHJcbiAgICAgICAgICAgIC8vY2FsY3VsYXRlIHByaWNlIHRvdGFscyB0byBkaXNwbGF5IG9uIFVJXHJcbiAgICAgICAgICAgIGNhbGN1bGF0ZVRvdGFsKCk7XHJcbiAgICAgICAgICAgIC8vdXBkYXRlIFVJIHdpdGggdXBkYXRlZCBwcmljZXNcclxuICAgICAgICAgICAgLy91cGRhdGVVSSgpO1xyXG5cclxuICAgICAgICAgIC8vc2FsZXRleHQgPSBcIiRcIitkaXNjb3VudCtcIiBPZmZcIjtcclxuICAgICAgICAgIC8vZHluYW1pY2FsbHkgc2V0IHRoZSBzYWxlIHRleHRcclxuICAgICAgICAgIC8vJChcIiN0d29mcmVlIGJcIikudGV4dChzYWxlbnVtKTtcclxuICAgICAgICAgIC8vdXBkYXRlIHRoZSByZXN0IG9mIHRoZSBwcmljZXMgb24gdGhlIHVpIGJhc2VkIG9uIHRoZSBcclxuICAgICAgICAgIHBpbGxvd19wcmljZS5pbm5lckhUTUwgPSBcIiRcIittLmdldEFjY2Vzc29yeVByaWNlKDEsIDApO1xyXG4gICAgICAgICAgc2hlZXRzX3ByaWNlLmlubmVySFRNTCA9IFwiJFwiK20uZ2V0QWNjZXNzb3J5UHJpY2UoMywgc2l6ZU51bWJlcik7XHJcbiAgICAgICAgICBwcm90ZWN0b3JfcHJpY2UuaW5uZXJIVE1MID0gXCIkXCIrbS5nZXRBY2Nlc3NvcnlQcmljZSg0LCBzaXplTnVtYmVyKTtcclxuICAgICAgICAgIGFkanVzdGFibGVfcHJpY2UuaW5uZXJIVE1MID0gXCIkXCIrbS5nZXRBY2Nlc3NvcnlQcmljZSg1LCBzaXplTnVtYmVyKTtcclxuICAgICAgICAgIGZvdW5kYXRpb25fcHJpY2UuaW5uZXJIVE1MID0gXCIkXCIrbS5nZXRBY2Nlc3NvcnlQcmljZSg2LCBzaXplTnVtYmVyKTtcclxuXHJcbiAgICAgICAgICAvL3NldCBwcmljZSBkeW5hbWljYWxseSBvbiBwYWdlXHJcbiAgICAgICAgICB2YXIgZHByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RwcmljZS1saW5ldGhydScpO1xyXG4gICAgICAgICAgZHByaWNlLmlubmVySFRNTCA9IFwiJFwiK3RvdGFsUHJpY2U7XHJcblxyXG4gICAgICAgICAgLy9yZWZsZWN0IHByaWNlIHdpdGggZGlzY291bnQgYW1vdW50XHJcbiAgICAgICAgICB2YXIgZGlzY291bnRlZF9fcHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHByaWNlJyk7XHJcbiAgICAgICAgICBkaXNjb3VudGVkX19wcmljZS5pbm5lckhUTUwgPSBcIiRcIitkaXNjb3VudGVkUHJpY2U7XHJcblxyXG4gICAgICAgICAgLy9jaGFuZ2UgdmFsdWUgZm9yIGRpc2NvdW50IGFtb3VudCBvbiBwYWdlXHJcbiAgICAgICAgICB2YXIgdG90YWxfZGlzY291bnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlzY291bnQnKTtcclxuICAgICAgICAgIHRvdGFsX2Rpc2NvdW50LmlubmVySFRNTCA9IFwiJFwiK2Rpc2NvdW50K1wiIE9GRlwiO1xyXG5cclxuICAgICAgICAgIC8vc2V0IHRoZSBzaXplIGRpbWVuc2lvbnMgZm9yIHRoZSBzZWxlY3RlZCBzaXplZFxyXG4gICAgICAgICAgdmFyIHNpemVsaW5lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NpemUtZGltZW5zaW9ucycpO1xyXG4gICAgICAgICAgc2l6ZWxpbmUuaW5uZXJIVE1MID0gc2l6ZURpbWVuc2lvbnM7XHJcblxyXG5cclxuICAgICAgICAgIGxpbmtzQ29udGFpbmVyLmlubmVySFRNTCA9IFwiPGEgaHJlZj1cXFwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9XCIgKyBtYXR0cmVzc0lEICsgXCIsXCIgKyBwaWxsb3dBbW91bnQgKyBcInhcIiArIHBpbGxvd0lEICsgXCIsXCIgKyBmb3VuZGF0aW9uSUQgKyBcIixcIiArIGFkanVzdGFibGVJRCArIFwiLFwiICsgc2hlZXRzQW1vdW50ICsgXCJ4XCIgKyBzaGVldHNJRCArIFwiLFwiICsgcHJvdGVjdG9yQW1vdW50ICsgXCJ4XCIgKyBwcm90ZWN0b3JJRCArIFwiLFwiICsgXCImYXBwbHlfY291cG9uPVwiK2NvdXBvbitcIlxcXCIgc3R5bGU9XFxcInRleHQtZGVjb3JhdGlvbjpub25lO1xcXCI+PHNwYW4gY2xhc3M9XFxcImN1c3RvbS1jYXJ0LXNob3BcXFwiPkFkZCB0byBDYXJ0PC9zcGFuPjwvYT5cIjtcclxuICAgIH1cclxuXHJcbn0pO1xyXG4iXSwic291cmNlUm9vdCI6IiJ9