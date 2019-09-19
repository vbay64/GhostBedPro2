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
/******/ 	return __webpack_require__(__webpack_require__.s = 9);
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
        }
        /*for the ghostbed MATRIX page */
        else if ($(location).attr('href').indexOf('/mattress/ghostbed-3d-matrix/') > 1) {
            m = new Bed(4); //linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(4) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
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
      $('#addsheets ul').css("display", "block"); //if white sheets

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
      $('#addsheets ul').css("display", "none");
    }

    if ($('#addadjustable').is(':checked') == false) {
      adjustablePrice = 0;
      adjustableAmount = -1;
      adjustableID = "";
    }
  }

  function calculateTotal() {
    totalPrice = mattressPrice + pillowPrice * pillowAmount + foundationPrice + sheetsPrice * sheetsAmount + protectorPrice * protectorAmount + adjustablePrice * adjustableAmount;

    if (m.bedType == 4) {
      discount = 0;
    }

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

  $('#button-holder li a').click(function () {
    var tagID = this.attributes["id"].value;
    console.log("it worked"); //flip between 1 and 0 for the checkboxes on modals

    function changeValue(value) {
      if (value == 1) {
        return 0;
      } else {
        return 1;
      }
    }

    if (tagID == "pillow") {
      //if the pillow has already been checked
      if ($('#addpillow').prop('checked')) {
        swal({
          title: "GhostPillow",
          showCloseButton: true,
          // input: 'checkbox',
          html: '<p>GhostPillow’s patent-pending, heat-sensitive Phase Change material adjusts to your body heat to keep your sleep environment cool as a cucumber no matter what time it is.</p><p class="popup-pillow-price">$' + m.getAccessoryPrice(1, 0) + '</p>',
          inputPlaceholder: 'Add GhostPillow',
          imageUrl: '/dist/images/pillow-feature-home.png',
          imageWidth: 400,
          imageHeight: 200,
          allowOutsideClick: true,
          confirmButtonText: "Remove from Order",
          imageAlt: 'Custom image'
        }).then(function (result) {
          if (result.value) {
            if ($('#addpillow').is(':checked')) {
              $('#addpillow').click();
              $('#addpillow').prop('checked', false);
              swal({
                type: 'success',
                text: 'Item Removed!'
              });
            } else {
              console.log('modal was dismissed by ${result.dismiss}');
            }
          }
        });
      } //if the pillow has not already been checked
      else {
          swal({
            title: "GhostPillow",
            showCloseButton: true,
            // input: 'checkbox',
            html: '<p>GhostPillow’s patent-pending, heat-sensitive Phase Change material adjusts to your body heat to keep your sleep environment cool as a cucumber no matter what time it is.</p><p class="popup-pillow-price">$' + m.getAccessoryPrice(1, 0) + '</p>',
            inputPlaceholder: 'Add GhostPillow',
            imageUrl: '/dist/images/pillow-feature-home.png',
            imageWidth: 400,
            imageHeight: 200,
            confirmButtonText: "Add to Order",
            allowOutsideClick: true,
            imageAlt: 'Custom image'
          }).then(function (result) {
            if (result.value) {
              if (!$('#addpillow').is(':checked')) {
                $('#addpillow').click();
                $('#addpillow').prop('checked', true);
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
    } else if (tagID == "foundation") {
      //if the pillow has already been checked
      if ($('#addfoundation').prop('checked')) {
        swal({
          title: "GhostBed Foundation",
          showCloseButton: true,
          // input: 'checkbox',
          html: '<p>The GhostBed Foundation is 9” high, made with 100% Canadian Spruce Wood and very supportive to help increase your mattress’s longevity and prevent sagging. The foundation can easily be assembled within minutes. </p><p class="popup-pillow-price">$' + m.getAccessoryPrice(6, sizeNumber) + '</p><p class="popup-size">Size: ' + m.getNSize(sizeNumber) + '</p>',
          inputPlaceholder: 'Add Foundation',
          imageUrl: '/dist/images/Foundation_Image3.webp',
          imageWidth: 400,
          imageHeight: 200,
          confirmButtonText: "Remove from Order",
          imageAlt: 'Custom image'
        }).then(function (result) {
          if (result.value) {
            if ($('#addfoundation').is(':checked')) {
              $('#addfoundation').click();
              $('#addfoundation').prop('checked', false);
              swal({
                type: 'success',
                text: 'Item Removed!'
              });
            } else {
              console.log('modal was dismissed by ${result.dismiss}');
            }
          }
        });
      } //if the pillow has not already been checked
      else {
          swal({
            title: "GhostBed Foundation",
            showCloseButton: true,
            // input: 'checkbox',
            html: '<p>The GhostBed Foundation is 9” high, made with 100% Canadian Spruce Wood and very supportive to help increase your mattress’s longevity and prevent sagging. The foundation can easily be assembled within minutes. </p><p class="popup-pillow-price">$' + m.getAccessoryPrice(6, sizeNumber) + '</p><p class="popup-size">Size: ' + m.getNSize(sizeNumber) + '</p>',
            inputPlaceholder: 'Add GhostPillow',
            imageUrl: '/dist/images/Foundation_Image3.webp',
            imageWidth: 400,
            imageHeight: 200,
            confirmButtonText: "Add to Order",
            imageAlt: 'Custom image'
          }).then(function (result) {
            if (result.value) {
              if (!$('#addfoundation').is(':checked')) {
                $('#addfoundation').click();
                $('#addfoundation').prop('checked', true);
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
    } else if (tagID == "sheets") {
      //if the pillow has already been checked
      if ($('#addsheets').prop('checked')) {
        swal({
          title: "GhostBed Sheets",
          showCloseButton: true,
          // input: 'checkbox',
          html: '<p>The GhostBed Luxury Sheet Set comes with pillow cases, top & fitted sheet - made from premium Supima Cotton and revolutionary Tencel Fiber, with 50% more absorbance than regular cotton, complete with a silky smooth feel.</p><p class="popup-pillow-price">$' + m.getAccessoryPrice(2, sizeNumber) + '</p><p class="popup-size">Size: ' + m.getNSize(sizeNumber) + '</p>',
          inputPlaceholder: 'Add Sheets',
          imageUrl: '/dist/images/transparent-sheets.png',
          imageWidth: 400,
          imageHeight: 200,
          confirmButtonText: "Remove from Order",
          imageAlt: 'Custom image'
        }).then(function (result) {
          if (result.value) {
            if ($('#addsheets').is(':checked')) {
              $('#addsheets').click();
              $('#addsheets').prop('checked', false);
              swal({
                type: 'success',
                text: 'Item Removed!'
              });
            } else {
              console.log('modal was dismissed by ${result.dismiss}');
            }
          }
        });
      } //if the pillow has not already been checked
      else {
          swal({
            title: "GhostBed Sheets",
            showCloseButton: true,
            // input: 'checkbox',
            html: '<p>The GhostBed Luxury Sheet Set comes with pillow cases, top & fitted sheet - made from premium Supima Cotton and revolutionary Tencel Fiber, with 50% more absorbance than regular cotton, complete with a silky smooth feel.</p><p class="popup-pillow-price">$' + m.getAccessoryPrice(2, sizeNumber) + '</p><p class="popup-size">Size: ' + m.getNSize(sizeNumber) + '</p>',
            inputPlaceholder: 'Add Sheets',
            imageUrl: '/dist/images/transparent-sheets.png',
            imageWidth: 400,
            imageHeight: 200,
            confirmButtonText: "Add to Order",
            imageAlt: 'Custom image'
          }).then(function (result) {
            if (result.value) {
              if (!$('#addsheets').is(':checked')) {
                $('#addsheets').click();
                $('#addsheets').prop('checked', true);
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
    } else if (tagID == "adjustable") {
      //if the pillow has already been checked
      if ($('#addadjustable').prop('checked')) {
        swal({
          title: "GhostBed Adjustable Base",
          showCloseButton: true,
          // input: 'checkbox',
          html: '<p>Complete with full head and foot adjustability, the GhostBed Adjustable Power Base Bed Frame provides infinite ergonomic positions, whisper-like quiet massage technology, under bed LED lighting, USB ports, wireless remote control and more. </p><p class="popup-pillow-price">$' + m.getAccessoryPrice(5, sizeNumber) + '</p><p class="popup-size">Size: ' + m.getNSize(sizeNumber) + '</p>',
          inputPlaceholder: 'Add Adjustable Base',
          imageUrl: '/dist/images/main_adjustable.png',
          imageWidth: 400,
          imageHeight: 200,
          confirmButtonText: "Remove from Order",
          imageAlt: 'Custom image'
        }).then(function (result) {
          var value = $("#swal-adjustable").attr('value');

          if (!$('#swal-adjustable').is(':checked')) {
            value = changeValue(value);
          }

          if (result.value) {
            if ($('#addadjustable').is(':checked')) {
              $('#addadjustable').click();
              $('#addadjustable').prop('checked', false);
              swal({
                type: 'success',
                text: 'Item Removed!'
              });
            } else {
              console.log('modal was dismissed by ${result.dismiss}');
            }
          }
        });
      } //if the pillow has not already been checked
      else {
          swal({
            title: "GhostBed Adjustable Base",
            showCloseButton: true,
            // input: 'checkbox',
            html: '<p>Complete with full head and foot adjustability, the GhostBed Adjustable Power Base Bed Frame provides infinite ergonomic positions, whisper-like quiet massage technology, under bed LED lighting, USB ports, wireless remote control and more. </p><p class="popup-pillow-price">$' + m.getAccessoryPrice(5, sizeNumber) + '</p><p class="popup-size">Size: ' + m.getNSize(sizeNumber) + '</p>',
            inputPlaceholder: 'Add Adjustable Base',
            imageUrl: '/dist/images/main_adjustable.png',
            imageWidth: 400,
            imageHeight: 200,
            confirmButtonText: "Add to Order",
            imageAlt: 'Custom image'
          }).then(function (result) {
            if (result.value) {
              if (!$('#addadjustable').is(':checked')) {
                $('#addadjustable').click();
                $('#addadjustable').prop('checked', true);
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
    } else if (tagID == "protector") {
      //if the pillow has already been checked
      if ($('#addprotector').prop('checked')) {
        swal({
          title: "GhostBed Protector",
          showCloseButton: true,
          // input: 'checkbox',
          html: '<p>The GhostBed Mattress Protector is 100% waterproof with cooling features to keep you comfortable throughout the night. The protector offers premium protection, helping your mattress stay clean and dry.</p><p class="popup-pillow-price">$' + m.getAccessoryPrice(4, sizeNumber) + '</p><p class="popup-size">Size: ' + m.getNSize(sizeNumber) + '</p>',
          inputPlaceholder: 'Add Protector',
          imageUrl: '/dist/images/transparent-protector-set.png',
          imageWidth: 400,
          imageHeight: 200,
          confirmButtonText: "Remove from Order",
          imageAlt: 'Custom image'
        }).then(function (result) {
          if (result.value) {
            if ($('#addprotector').is(':checked')) {
              $('#addprotector').click();
              $('#addprotector').prop('checked', false);
              swal({
                type: 'success',
                text: 'Item Removed!'
              });
            } else {
              console.log('modal was dismissed by ${result.dismiss}');
            }
          }
        });
      } //if the pillow has not already been checked
      else {
          swal({
            title: "GhostBed Protector",
            showCloseButton: true,
            // input: 'checkbox',
            html: '<p>The GhostBed Mattress Protector is 100% waterproof with cooling features to keep you comfortable throughout the night. The protector offers premium protection, helping your mattress stay clean and dry.</p><p class="popup-pillow-price">$' + m.getAccessoryPrice(4, sizeNumber) + '</p><p class="popup-size">Size: ' + m.getNSize(sizeNumber) + '</p>',
            inputPlaceholder: 'Add Protector',
            imageUrl: '/dist/images/transparent-protector-set.png',
            imageWidth: 400,
            imageHeight: 200,
            confirmButtonText: "Add to Order",
            imageAlt: 'Custom image'
          }).then(function (result) {
            if (result.value) {
              if (!$('#addprotector').is(':checked')) {
                $('#addprotector').click();
                $('#addprotector').prop('checked', true);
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
    }
  });
  $('.options').click(function () {
    if (!$(this).is(':checked')) {
      if (this.id == "addpillow") {
        $('#swal-pillow').prop('checked', false);
      } else if (this.id == "addfoundation") {
        $('#swal-foundation').prop('checked', false);
      } else if (this.id == "addsheets") {
        $('#swal-sheets').prop('checked', false);
      } else if (this.id == "addprotector") {
        $('#swal-protector').prop('checked', false);
      }
    } else if ($(this).is(':checked')) {
      if (this.id == "addpillow") {
        $('#swal-pillow').prop('checked', true);
      } else if (this.id == "addfoundation") {
        $('#swal-foundation').prop('checked', true);
      } else if (this.id == "addsheets") {
        $('#swal-sheets').prop('checked', true);
      } else if (this.id == "addprotector") {
        $('#swal-protector').prop('checked', true);
      }
    }
  });
  $('.swal2-input').change(function () {
    if (!$(this).is(':checked') && $('.swal2-confirm').html() == 'Added to Order') {
      $('.swal2-confirm').innerHTML('Remove from Order');
    } else if ($(this).is(':checked') && $('.swal2-confirm').html() == 'Remove from Order') {
      $('.swal2-confirm').innerHTML('Added to Order');
    }
  }); //on click of the underlined link to show the popup
  //will either load witht he checkbox checked or unchecked depending if the itme has already been added or not
});

/***/ }),

/***/ 9:
/*!***********************************************!*\
  !*** multi ./src/js/ghostbed-product-page.js ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\wamp64\www\wordpress\GhostBedPro2\src\js\ghostbed-product-page.js */"./src/js/ghostbed-product-page.js");


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2dob3N0YmVkLXByb2R1Y3QtcGFnZS5qcyJdLCJuYW1lcyI6WyJtIiwic2l6ZU51bWJlciIsInNoZWV0c0lEIiwiZm91bmRhdGlvbklEIiwicGlsbG93SUQiLCJwcm90ZWN0b3JJRCIsImFkanVzdGFibGVJRCIsInNoZWV0c0Ftb3VudCIsInBpbGxvd0Ftb3VudCIsImZvdW5kYXRpb25BbW91bnQiLCJwcm90ZWN0b3JBbW91bnQiLCJhZGp1c3RhYmxlQW1vdW50Iiwic2hlZXRzUHJpY2UiLCJmb3VuZGF0aW9uUHJpY2UiLCJwaWxsb3dQcmljZSIsInByb3RlY3RvclByaWNlIiwiYWRqdXN0YWJsZVByaWNlIiwidG90YWxQcmljZSIsImRpc2NvdW50ZWRQcmljZSIsImRpc2NvdW50IiwiY291cG9uIiwiY291cG9uRGV0YWlscyIsIm1hdHRyZXNzUHJpY2UiLCJtYXR0cmVzc0lEIiwic2FsZXRleHQiLCJzaXplRGltZW5zaW9ucyIsIiQiLCJkb2N1bWVudCIsInJlYWR5IiwicGlsbG93X3ByaWNlIiwiZ2V0RWxlbWVudEJ5SWQiLCJmb3VuZGF0aW9uX3ByaWNlIiwicHJvdGVjdG9yX3ByaWNlIiwic2hlZXRzX3ByaWNlIiwiYWRqdXN0YWJsZV9wcmljZSIsImxpbmtzQ29udGFpbmVyIiwieCIsImxvY2F0aW9uIiwiYXR0ciIsImluZGV4T2YiLCJCZWQiLCJvbiIsImV2ZW50IiwiZ2VuZXJhdGVMaW5rcyIsImFmZmlybVVwZGF0ZSIsImdlbmVyYXRlTGlua3NfbWluaSIsImNsaWNrIiwic2libGluZ3MiLCJwcm9wIiwiY2hhbmdlIiwiZSIsImlkIiwiaXMiLCJwYXJlbnQiLCJjaGlsZHJlbiIsInNsaWRlRG93biIsInNsaWRlVXAiLCJzZXRBY2Nlc3NvcmllcyIsInNpemVJbmRleCIsImdldEFjY2Vzc29yeUlEIiwiZ2V0QWNjZXNzb3J5UHJpY2UiLCJ2YWx1ZSIsImNzcyIsInVwZGF0ZVVJIiwiaW5uZXJIVE1MIiwiZHByaWNlIiwiZGlzY291bnRlZF9fcHJpY2UiLCJ0b3RhbF9kaXNjb3VudCIsInNpemVsaW5lIiwibmVnYXRlQW1vdW50cyIsImNhbGN1bGF0ZVRvdGFsIiwiYmVkVHlwZSIsInNldEFjY2Vzc29yaWVzX21pbmkiLCJhZGp1c3RBZGp1c3RhYmxlUm93Iiwic2hvdyIsInN0eWxlIiwib2JqIiwic2FsZW51bSIsInZhbCIsIm5zaXplIiwiZ2V0TlNpemUiLCJnZXRUd2luUHJpY2UiLCJnZXRQcm9kdWN0SUQiLCJnZXRUd2luWExQcmljZSIsImdldEZ1bGxQcmljZSIsImdldFF1ZWVuUHJpY2UiLCJnZXRLaW5nUHJpY2UiLCJnZXRDYWxLaW5nUHJpY2UiLCJnZXRDb3Vwb25Db2RlIiwiZ2V0Q291cG9uRGlzY291bnQiLCJodG1sIiwiZ2V0UHJvbW9NZXNzYWdlIiwiZ2V0Q291cG9uRnJlZUl0ZW1BbW91bnQiLCJnZXRDb3Vwb25GcmVlSXRlbUFtb3VudFZhbHVlIiwiYWZmaXJtIiwidWkiLCJyZWZyZXNoIiwicGF0aCIsIndpbmRvdyIsInBhdGhuYW1lIiwidG9Mb3dlckNhc2UiLCJiZWRJRCIsImNvdXBvbk51bSIsInRhZ0lEIiwiYXR0cmlidXRlcyIsImNvbnNvbGUiLCJsb2ciLCJjaGFuZ2VWYWx1ZSIsInN3YWwiLCJ0aXRsZSIsInNob3dDbG9zZUJ1dHRvbiIsImlucHV0UGxhY2Vob2xkZXIiLCJpbWFnZVVybCIsImltYWdlV2lkdGgiLCJpbWFnZUhlaWdodCIsImFsbG93T3V0c2lkZUNsaWNrIiwiY29uZmlybUJ1dHRvblRleHQiLCJpbWFnZUFsdCIsInRoZW4iLCJyZXN1bHQiLCJ0eXBlIiwidGV4dCJdLCJtYXBwaW5ncyI6IjtBQUFBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOzs7QUFHQTtBQUNBOztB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QUFELENBQW9CZ0UsSUFBcEIsTUFBOEIsZ0JBQTdELEVBQThFO0FBQzVFaEUsT0FBQyxDQUFDLGdCQUFELENBQUQsQ0FBb0JzQyxTQUFwQixDQUE4QixtQkFBOUI7QUFDRCxLQUZELE1BR0ssSUFBSXRDLENBQUMsQ0FBQyxJQUFELENBQUQsQ0FBUTBCLEVBQVIsQ0FBVyxVQUFYLEtBQTBCMUIsQ0FBQyxDQUFDLGdCQUFELENBQUQsQ0FBb0JnRSxJQUFwQixNQUE4QixtQkFBNUQsRUFBZ0Y7QUFDbkZoRSxPQUFDLENBQUMsZ0JBQUQsQ0FBRCxDQUFvQnNDLFNBQXBCLENBQThCLGdCQUE5QjtBQUNEO0FBRUYsR0FSRCxFQXIzQmdCLENBODNCaEI7QUFDQTtBQUVYLENBajRCRCxFIiwiZmlsZSI6Imdob3N0YmVkLXByb2R1Y3QtcGFnZS5qcyIsInNvdXJjZXNDb250ZW50IjpbIiBcdC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSA5KTtcbiIsInZhciBtIDtcclxudmFyIHNpemVOdW1iZXIgPSA0O1xyXG5cclxuICAvL3ZhcmlhYmxlcyBsb2NhbCB3aXRoaW4gYWxsIG9mIHRoZSBkb2N1bWVudCByZWFkeSBmdW5jdGlvblxyXG4gIHZhciBzaGVldHNJRCA9IFwiXCI7XHJcbiAgdmFyIGZvdW5kYXRpb25JRCA9IFwiXCI7XHJcbiAgdmFyIHBpbGxvd0lEID0gNTY0MDE7XHJcbiAgdmFyIHByb3RlY3RvcklEID0gXCJcIjtcclxuICB2YXIgYWRqdXN0YWJsZUlEID0gXCJcIjtcclxuXHJcbiAgdmFyIHNoZWV0c0Ftb3VudCA9IC0xO1xyXG4gIHZhciBwaWxsb3dBbW91bnQgPSAtMTtcclxuICB2YXIgZm91bmRhdGlvbkFtb3VudCA9IC0xO1xyXG4gIHZhciBwcm90ZWN0b3JBbW91bnQgPSAtMTtcclxuICB2YXIgYWRqdXN0YWJsZUFtb3VudCA9IC0xO1xyXG5cclxuICB2YXIgc2hlZXRzUHJpY2UgPSAwO1xyXG4gIHZhciBmb3VuZGF0aW9uUHJpY2UgPSAwO1xyXG4gIHZhciBwaWxsb3dQcmljZSA9IDA7XHJcbiAgdmFyIHByb3RlY3RvclByaWNlID0gMDtcclxuICB2YXIgYWRqdXN0YWJsZVByaWNlID0gMCA7XHJcblxyXG4gIHZhciB0b3RhbFByaWNlID0gXCJcIjtcclxuICB2YXIgZGlzY291bnRlZFByaWNlID0gXCJcIjtcclxuXHJcbiAgdmFyIGRpc2NvdW50ID0gXCJcIjtcclxuICB2YXIgY291cG9uID0gXCJcIjtcclxuICB2YXIgY291cG9uRGV0YWlscztcclxuXHJcbiAgdmFyIG1hdHRyZXNzUHJpY2UgPSBcIlwiO1xyXG4gIHZhciBtYXR0cmVzc0lEID0gXCJcIjtcclxuXHJcbiAgdmFyIHNhbGV0ZXh0ID0gXCJcIjtcclxuXHJcbiAgdmFyIHNpemVEaW1lbnNpb25zID0gXCJRdWVlbiBTaXplIERpbWVuc2lvbnMgLSA2MOKAnSB4IDgw4oCdIDg5IGxic1wiOyAvL2RlZmF1bHQgdmFsdWVcclxuXHJcbiQoZG9jdW1lbnQpLnJlYWR5KGZ1bmN0aW9uKCl7XHJcblx0ICAvL2dldCBwcmljZSBsYWJlbCBET00gb2JqZWN0c1xyXG4gICAgdmFyIHBpbGxvd19wcmljZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwaWxsb3ctcHJpY2UnKTtcclxuICAgIHZhciBmb3VuZGF0aW9uX3ByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZvdW5kYXRpb24tcHJpY2UnKTtcclxuICAgIHZhciBwcm90ZWN0b3JfcHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJvdGVjdG9yLXByaWNlJyk7XHJcbiAgICB2YXIgc2hlZXRzX3ByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NoZWV0cy1wcmljZScpO1xyXG4gICAgdmFyIGFkanVzdGFibGVfcHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWRqdXN0YWJsZS1wcmljZScpO1xyXG4gICAgdmFyIGxpbmtzQ29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJsaW5rc0NvbnRhaW5lclwiKTtcclxuXHQgLy9nbG9iYWwgb2JqZWN0XHJcbiAgICAvL3NldCBhIGRlZmF1bHQgc28gdGhhdCB0aGUgYWNjZXNzb3J5LW1vZGFsLmpzIGZpbGUgd29ya3Mgd2l0aCB0aGUgaW5kaXZpZHVhbCBzaXplIHBhZ2VzIGFzIHdlbGxcclxuXHJcbiAgLy9nbG9iYWwgb2JqZWN0IGZvciB0aGUgaW5kaXZpZHVhbCBtYXR0cmVzcyBwYWdlcyBPTkxZXHJcbiAgdmFyIHggO1xyXG5cclxuICAvLyBkZXRlcm1pbmVzIHRoZSBzaXplIGZyb20gMSAtIDZcclxuICAvL2luaXRpYWxpemUgdG8gcXVlZW4gc2l6ZSBmaXJzdCB1cG9uIHBhZ2UgbG9hZFxyXG5cclxuXHJcblx0IC8vc2V0IHRoZSBkZWZhdWx0IGxpbmtzIHVybCBzbyB3ZSBkb250IGhhdmUgdG8gd29ycnkgYWJvdXQgY2hhbmdpbmcgdGhhdCBhbnltb3JlXHJcbiAgICAvL3Vwb24gcGFnZSBmaW5pc2ggbG9hZGluZywgYWRkIHRvIGNhcnQgbGluayB3aWxsIGFsd2F5cyBiZSBkeWFubWljYWxseSBzZXQgdG8gYWRkIHRoZSBxdWVlbiBzaXplIGZvciBjdXJyZW50IG1hdHRyZXNzIHBhZ2UsIGFzIHdlbGwgYXMgYXBwbHkgbGF0ZXN0IGNvdXBvbiAoY291cG9uIGlzIGRlZmluZWQgaW4gbWFpbiB0ZW1wbGF0ZSBmaWxlKVxyXG4gICAgLy90aGlzIGxpbmUgc2V0cyB0aGUgYWRkIHRvIGNhcnQgbGluayBvbmUgbW9yZSB0aW1lIGp1c3QgaW4gY2FzZSBpZiBtYXN0ZXIgZmlsZSBmYWlsc1xyXG4gICAgLypmb3IgdGhlIGdob3N0YmVkIHBhZ2UgKi9cclxuICAgIGlmICgkKGxvY2F0aW9uKS5hdHRyKCdocmVmJykuaW5kZXhPZignL21hdHRyZXNzL3RoZS1naG9zdGJlZC8nKSA+IDEpIHtcclxuICAgIFx0bSA9IG5ldyBCZWQoMSk7IC8vbGlua3NDb250YWluZXIuaW5uZXJIVE1MID0gXCI8YSBocmVmPVxcXCIvY2hlY2tvdXQvP2ZpbGxfY2FydD1cIiArIG0uZ2V0UHJvZHVjdElEKDQpICsgXCIsXCIgKyBcIiZhcHBseV9jb3Vwb249XCIgKyBtLmdldENvdXBvbkNvZGUoMykgK1wiXFxcIiBzdHlsZT1cXFwidGV4dC1kZWNvcmF0aW9uOm5vbmU7XFxcIj48c3BhbiBjbGFzcz1cXFwiY3VzdG9tLWNhcnQtc2hvcFxcXCI+QWRkIHRvIENhcnQ8L3NwYW4+PC9hPlwiO1xyXG4gICAgXHQvL1JFTU9WRUQgT05DSEFOR0UgRlJPTSBIVE1MLCBERUZJTklORyBJVCBIRVJFIElOU1RFQURcclxuXHQgICAgJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHtcclxuXHQgICAgICAgICBnZW5lcmF0ZUxpbmtzKHRoaXMpO1xyXG5cdCAgICAgICAgIGFmZmlybVVwZGF0ZSh0aGlzKTtcclxuXHQgICAgfSk7XHJcblx0XHQvL3ByZXAgdGhlIHBhZ2Ugb24gbG9hZCB3aXRoIGRhdGEgZnJvbSBtYXN0ZXIgZmlsZVxyXG5cdFx0Z2VuZXJhdGVMaW5rcygkKFwiLmRlc2t0b3AtZm9ybSwgLmFkZC1vbnMgZm9ybVwiKSk7XHJcblx0XHRhZmZpcm1VcGRhdGUoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG4gICAgfVxyXG4gICAgZWxzZSBpZiAoJChsb2NhdGlvbikuYXR0cignaHJlZicpLmluZGV4T2YoJy9tYXR0cmVzcy9tYWluLW1hdHRyZXNzLWNvcHktdGVzdC8nKSA+IDEpIHtcclxuICAgICAgbSA9IG5ldyBCZWQoMSk7IC8vbGlua3NDb250YWluZXIuaW5uZXJIVE1MID0gXCI8YSBocmVmPVxcXCIvY2hlY2tvdXQvP2ZpbGxfY2FydD1cIiArIG0uZ2V0UHJvZHVjdElEKDQpICsgXCIsXCIgKyBcIiZhcHBseV9jb3Vwb249XCIgKyBtLmdldENvdXBvbkNvZGUoMykgK1wiXFxcIiBzdHlsZT1cXFwidGV4dC1kZWNvcmF0aW9uOm5vbmU7XFxcIj48c3BhbiBjbGFzcz1cXFwiY3VzdG9tLWNhcnQtc2hvcFxcXCI+QWRkIHRvIENhcnQ8L3NwYW4+PC9hPlwiO1xyXG4gICAgICAvL1JFTU9WRUQgT05DSEFOR0UgRlJPTSBIVE1MLCBERUZJTklORyBJVCBIRVJFIElOU1RFQURcclxuICAgICAgJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHtcclxuICAgICAgICAgZ2VuZXJhdGVMaW5rcyh0aGlzKTtcclxuICAgICAgICAgYWZmaXJtVXBkYXRlKHRoaXMpO1xyXG4gICAgICB9KTtcclxuICAgICAgLy9wcmVwIHRoZSBwYWdlIG9uIGxvYWQgd2l0aCBkYXRhIGZyb20gbWFzdGVyIGZpbGVcclxuICAgICAgZ2VuZXJhdGVMaW5rcygkKFwiLmRlc2t0b3AtZm9ybSwgLmFkZC1vbnMgZm9ybVwiKSk7XHJcbiAgICAgIGFmZmlybVVwZGF0ZSgkKFwiLmRlc2t0b3AtZm9ybSwgLmFkZC1vbnMgZm9ybVwiKSk7XHJcbiAgICB9XHJcbiAgICAvKmZvciB0aGUgZ2hvc3RiZWQgbHV4ZSBwYWdlICovXHJcbiAgICBlbHNlIGlmICgkKGxvY2F0aW9uKS5hdHRyKCdocmVmJykuaW5kZXhPZignL21hdHRyZXNzL2dob3N0YmVkLWx1eGUvJykgPiAxKSB7XHJcbiAgICBcdG0gPSBuZXcgQmVkKDIpOyAvL2xpbmtzQ29udGFpbmVyLmlubmVySFRNTCA9IFwiPGEgaHJlZj1cXFwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9XCIgKyBtLmdldFByb2R1Y3RJRCg0KSArIFwiLFwiICsgXCImYXBwbHlfY291cG9uPVwiICsgbS5nZXRDb3Vwb25Db2RlKDMpICtcIlxcXCIgc3R5bGU9XFxcInRleHQtZGVjb3JhdGlvbjpub25lO1xcXCI+PHNwYW4gY2xhc3M9XFxcImN1c3RvbS1jYXJ0LXNob3BcXFwiPkFkZCB0byBDYXJ0PC9zcGFuPjwvYT5cIjtcclxuICAgIFx0Ly9SRU1PVkVEIE9OQ0hBTkdFIEZST00gSFRNTCwgREVGSU5JTkcgSVQgSEVSRSBJTlNURUFEXHJcblx0ICAgICQoXCIuZGVza3RvcC1mb3JtLCAuYWRkLW9ucyBmb3JtXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7XHJcblx0ICAgICAgICAgZ2VuZXJhdGVMaW5rcyh0aGlzKTtcclxuXHQgICAgICAgICBhZmZpcm1VcGRhdGUodGhpcyk7XHJcblx0ICAgIH0pO1xyXG5cdFx0Ly9wcmVwIHRoZSBwYWdlIG9uIGxvYWQgd2l0aCBkYXRhIGZyb20gbWFzdGVyIGZpbGVcclxuXHRcdGdlbmVyYXRlTGlua3MoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG5cdFx0YWZmaXJtVXBkYXRlKCQoXCIuZGVza3RvcC1mb3JtLCAuYWRkLW9ucyBmb3JtXCIpKTtcclxuICAgIH1cclxuICAgIC8qZm9yIHRoZSBnaG9zdGJlZCBsdXhlIHBhZ2UgKi9cclxuICAgIGVsc2UgaWYgKCQobG9jYXRpb24pLmF0dHIoJ2hyZWYnKS5pbmRleE9mKCcvbWF0dHJlc3MvbHV4ZS1tYXR0cmVzcy1jb3B5LXRlc3QvJykgPiAxKSB7XHJcbiAgICAgIG0gPSBuZXcgQmVkKDIpOyAvL2xpbmtzQ29udGFpbmVyLmlubmVySFRNTCA9IFwiPGEgaHJlZj1cXFwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9XCIgKyBtLmdldFByb2R1Y3RJRCg0KSArIFwiLFwiICsgXCImYXBwbHlfY291cG9uPVwiICsgbS5nZXRDb3Vwb25Db2RlKDMpICtcIlxcXCIgc3R5bGU9XFxcInRleHQtZGVjb3JhdGlvbjpub25lO1xcXCI+PHNwYW4gY2xhc3M9XFxcImN1c3RvbS1jYXJ0LXNob3BcXFwiPkFkZCB0byBDYXJ0PC9zcGFuPjwvYT5cIjtcclxuICAgICAgLy9SRU1PVkVEIE9OQ0hBTkdFIEZST00gSFRNTCwgREVGSU5JTkcgSVQgSEVSRSBJTlNURUFEXHJcbiAgICAgICQoXCIuZGVza3RvcC1mb3JtLCAuYWRkLW9ucyBmb3JtXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7XHJcbiAgICAgICAgICAgZ2VuZXJhdGVMaW5rcyh0aGlzKTtcclxuICAgICAgICAgICBhZmZpcm1VcGRhdGUodGhpcyk7XHJcbiAgICAgIH0pO1xyXG4gICAgLy9wcmVwIHRoZSBwYWdlIG9uIGxvYWQgd2l0aCBkYXRhIGZyb20gbWFzdGVyIGZpbGVcclxuICAgIGdlbmVyYXRlTGlua3MoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG4gICAgYWZmaXJtVXBkYXRlKCQoXCIuZGVza3RvcC1mb3JtLCAuYWRkLW9ucyBmb3JtXCIpKTtcclxuICAgIH1cclxuICAgIC8qZm9yIHRoZSBnaG9zdGJlZCBmbGV4IHBhZ2UgKi9cclxuICAgIGVsc2UgaWYgKCQobG9jYXRpb24pLmF0dHIoJ2hyZWYnKS5pbmRleE9mKCcvbWF0dHJlc3MvZ2hvc3RiZWQtZmxleC8nKSA+IDEpIHtcclxuICAgIFx0bSA9IG5ldyBCZWQoMyk7IC8vbGlua3NDb250YWluZXIuaW5uZXJIVE1MID0gXCI8YSBocmVmPVxcXCIvY2hlY2tvdXQvP2ZpbGxfY2FydD1cIiArIG0uZ2V0UHJvZHVjdElEKDQpICsgXCIsXCIgKyBcIiZhcHBseV9jb3Vwb249XCIgKyBtLmdldENvdXBvbkNvZGUoMykgK1wiXFxcIiBzdHlsZT1cXFwidGV4dC1kZWNvcmF0aW9uOm5vbmU7XFxcIj48c3BhbiBjbGFzcz1cXFwiY3VzdG9tLWNhcnQtc2hvcFxcXCI+QWRkIHRvIENhcnQ8L3NwYW4+PC9hPlwiO1xyXG4gICAgXHQvL1JFTU9WRUQgT05DSEFOR0UgRlJPTSBIVE1MLCBERUZJTklORyBJVCBIRVJFIElOU1RFQURcclxuXHQgICAgJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHtcclxuXHQgICAgICAgICBnZW5lcmF0ZUxpbmtzKHRoaXMpO1xyXG5cdCAgICAgICAgIGFmZmlybVVwZGF0ZSh0aGlzKTtcclxuXHQgICAgfSk7XHJcblx0XHQvL3ByZXAgdGhlIHBhZ2Ugb24gbG9hZCB3aXRoIGRhdGEgZnJvbSBtYXN0ZXIgZmlsZVxyXG5cdFx0Z2VuZXJhdGVMaW5rcygkKFwiLmRlc2t0b3AtZm9ybSwgLmFkZC1vbnMgZm9ybVwiKSk7XHJcblx0XHRhZmZpcm1VcGRhdGUoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG4gICAgfVxyXG4gICAgZWxzZSBpZiAoJChsb2NhdGlvbikuYXR0cignaHJlZicpLmluZGV4T2YoJy9tYXR0cmVzcy9mbGV4LW1hdHRyZXNzLWNvcHktdGVzdC8nKSA+IDEpIHtcclxuICAgICAgbSA9IG5ldyBCZWQoMyk7IC8vbGlua3NDb250YWluZXIuaW5uZXJIVE1MID0gXCI8YSBocmVmPVxcXCIvY2hlY2tvdXQvP2ZpbGxfY2FydD1cIiArIG0uZ2V0UHJvZHVjdElEKDQpICsgXCIsXCIgKyBcIiZhcHBseV9jb3Vwb249XCIgKyBtLmdldENvdXBvbkNvZGUoMykgK1wiXFxcIiBzdHlsZT1cXFwidGV4dC1kZWNvcmF0aW9uOm5vbmU7XFxcIj48c3BhbiBjbGFzcz1cXFwiY3VzdG9tLWNhcnQtc2hvcFxcXCI+QWRkIHRvIENhcnQ8L3NwYW4+PC9hPlwiO1xyXG4gICAgICAvL1JFTU9WRUQgT05DSEFOR0UgRlJPTSBIVE1MLCBERUZJTklORyBJVCBIRVJFIElOU1RFQURcclxuICAgICAgJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHtcclxuICAgICAgICAgICBnZW5lcmF0ZUxpbmtzKHRoaXMpO1xyXG4gICAgICAgICAgIGFmZmlybVVwZGF0ZSh0aGlzKTtcclxuICAgICAgfSk7XHJcbiAgICAvL3ByZXAgdGhlIHBhZ2Ugb24gbG9hZCB3aXRoIGRhdGEgZnJvbSBtYXN0ZXIgZmlsZVxyXG4gICAgZ2VuZXJhdGVMaW5rcygkKFwiLmRlc2t0b3AtZm9ybSwgLmFkZC1vbnMgZm9ybVwiKSk7XHJcbiAgICBhZmZpcm1VcGRhdGUoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG4gICAgfVxyXG4gICAgLypmb3IgdGhlIGdob3N0YmVkIE1BVFJJWCBwYWdlICovXHJcbiAgICBlbHNlIGlmICgkKGxvY2F0aW9uKS5hdHRyKCdocmVmJykuaW5kZXhPZignL21hdHRyZXNzL2dob3N0YmVkLTNkLW1hdHJpeC8nKSA+IDEpIHtcclxuICAgICAgbSA9IG5ldyBCZWQoNCk7IC8vbGlua3NDb250YWluZXIuaW5uZXJIVE1MID0gXCI8YSBocmVmPVxcXCIvY2hlY2tvdXQvP2ZpbGxfY2FydD1cIiArIG0uZ2V0UHJvZHVjdElEKDQpICsgXCIsXCIgKyBcIiZhcHBseV9jb3Vwb249XCIgKyBtLmdldENvdXBvbkNvZGUoMykgK1wiXFxcIiBzdHlsZT1cXFwidGV4dC1kZWNvcmF0aW9uOm5vbmU7XFxcIj48c3BhbiBjbGFzcz1cXFwiY3VzdG9tLWNhcnQtc2hvcFxcXCI+QWRkIHRvIENhcnQ8L3NwYW4+PC9hPlwiO1xyXG4gICAgICAvL1JFTU9WRUQgT05DSEFOR0UgRlJPTSBIVE1MLCBERUZJTklORyBJVCBIRVJFIElOU1RFQURcclxuICAgICAgJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZXZlbnQpIHtcclxuICAgICAgICAgICBnZW5lcmF0ZUxpbmtzKHRoaXMpO1xyXG4gICAgICAgICAgIGFmZmlybVVwZGF0ZSh0aGlzKTtcclxuICAgICAgfSk7XHJcbiAgICAvL3ByZXAgdGhlIHBhZ2Ugb24gbG9hZCB3aXRoIGRhdGEgZnJvbSBtYXN0ZXIgZmlsZVxyXG4gICAgZ2VuZXJhdGVMaW5rcygkKFwiLmRlc2t0b3AtZm9ybSwgLmFkZC1vbnMgZm9ybVwiKSk7XHJcbiAgICBhZmZpcm1VcGRhdGUoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG4gICAgfVxyXG4gICAgLy9mb3IgaW5kaXZpZHVhbCBwcm9kdWN0IHBhZ2VzXHJcbiAgICBlbHNlIHtcclxuICAgIFx0bSA9IG5ldyBCZWQoMSk7XHJcbiAgICBcdC8vbGlua3NDb250YWluZXIuaW5uZXJIVE1MID0gXCI8YSBocmVmPVxcXCIvY2hlY2tvdXQvP2ZpbGxfY2FydD1cIiArIG0uZ2V0UHJvZHVjdElEKGNoZWNrUGFnZSgpKSArIFwiLFwiICsgXCImYXBwbHlfY291cG9uPVwiICsgbS5nZXRDb3Vwb25Db2RlKDMpICtcIlxcXCIgc3R5bGU9XFxcInRleHQtZGVjb3JhdGlvbjpub25lO1xcXCI+PHNwYW4gY2xhc3M9XFxcImN1c3RvbS1jYXJ0LXNob3BcXFwiPkFkZCB0byBDYXJ0PC9zcGFuPjwvYT5cIjtcclxuICAgIFx0Ly9SRU1PVkVEIE9OQ0hBTkdFIEZST00gSFRNTCwgREVGSU5JTkcgSVQgSEVSRSBJTlNURUFEXHJcblx0ICAgICQoXCIuZGVza3RvcC1mb3JtLCAuYWRkLW9ucyBmb3JtXCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uKGV2ZW50KSB7XHJcblx0ICAgICAgICAgZ2VuZXJhdGVMaW5rc19taW5pKHRoaXMpO1xyXG5cdCAgICAgICAgIGFmZmlybVVwZGF0ZSh0aGlzKTtcclxuXHQgICAgfSk7XHJcblx0ICAgIC8vcHJlcCB0aGUgcGFnZSBvbiBsb2FkIHdpdGggZGF0YSBmcm9tIG1hc3RlciBmaWxlXHJcblx0ICAgXHRnZW5lcmF0ZUxpbmtzX21pbmkoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG5cdCAgICAvL2dlbmVyYXRlTGlua3MoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG5cdCAgICBhZmZpcm1VcGRhdGUoJChcIi5kZXNrdG9wLWZvcm0sIC5hZGQtb25zIGZvcm1cIikpO1xyXG4gICAgfVxyXG5cclxuICAgICQoJy5jdXN0b20tY2FydC1jcnYnKS5jbGljayhmdW5jdGlvbigpIHtcclxuICAgICAgICAkKHRoaXMpLnNpYmxpbmdzKCdpbnB1dDpjaGVja2JveCcpLnByb3AoJ2NoZWNrZWQnLCBmYWxzZSk7XHJcbiAgICB9KTtcclxuXHJcbiAgICAvL3JlbW92ZSB0aGUgc3Bpbm5pbmcgbG9hZGVyIGFuaW1hdGlvbiBvbmNlIHRoZSBwYWdlIGhhcyBmaW5pc2hlZCBsb2FkaW5nIGFuZCBzZXR0aW5nIGFsbCB0aGUgcHJpY2VzXHJcblxyXG5cclxuICAgIC8vZm9yIHNob3dpbmcvaGlkaW5nIHRoZSBwaWxsb3cgYW5kIHNoZWV0cyBleHRyYSBvcHRpb25zXHJcbiAgICAkKFwiOmNoZWNrYm94XCIpLmNoYW5nZShmdW5jdGlvbihlKSB7XHJcbiAgICAgICAgaWYgKHRoaXMuaWQgPT09ICdhZGRwaWxsb3cnIHx8IHRoaXMuaWQgPT09ICdhZGRwcm90ZWN0b3InIHx8IHRoaXMuaWQgPT09ICdhZGRzaGVldHMnKXtcclxuICAgICAgICBcdGlmKCQodGhpcykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgICAgICAgICBcdFx0JCh0aGlzKS5wYXJlbnQoKS5jaGlsZHJlbihcIi5xdWFudGl0eVwiKS5zbGlkZURvd24oKTtcclxuXHJcbiAgICAgICAgICAgXHRcdGlmKHRoaXMuaWQgPT09ICdhZGRzaGVldHMnKXtcclxuICAgICAgICAgICBcdFx0XHQkKHRoaXMpLnBhcmVudCgpLmNoaWxkcmVuKFwiI2J1dHRvbi1ob2xkZXJcIikuc2xpZGVEb3duKCk7XHJcbiAgICAgICAgICAgXHRcdH1cclxuICAgICAgICAgICB9XHJcbiAgICAgICAgICAgZWxzZSB7XHJcbiAgICAgICAgICAgXHRcdCQodGhpcykucGFyZW50KCkuY2hpbGRyZW4oXCIucXVhbnRpdHlcIikuc2xpZGVVcCgpO1xyXG5cclxuICAgICAgICAgICBcdFx0aWYodGhpcy5pZCA9PT0gJ2FkZHNoZWV0cycpe1xyXG4gICAgICAgICAgIFx0XHRcdCQodGhpcykucGFyZW50KCkuY2hpbGRyZW4oXCIjYnV0dG9uLWhvbGRlclwiKS5zbGlkZVVwKCk7XHJcbiAgICAgICAgICAgXHRcdH1cclxuICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfSk7XHJcblxyXG4gICAgLy9mdW5jdGlvbiB0byBzZXQgYWxsIGFjY2Vzc29yaWVzIGRlcGVuZGluZyBvbiB1c2VyIHNlbGVjdGlvbiBhbmQgYmVkIHNpemVcclxuICAgIGZ1bmN0aW9uIHNldEFjY2Vzc29yaWVzKHNpemVJbmRleCl7XHJcbiAgICAgICAgLy9hZGRpbmcgdGhlIHBpbGxvd1xyXG4gICAgICAgIGlmKCQoJyNhZGRwaWxsb3cnKS5pcygnOmNoZWNrZWQnKSkge1xyXG4gICAgICAgICAgcGlsbG93SUQgPSBtLmdldEFjY2Vzc29yeUlEKDEsIDApO1xyXG4gICAgICAgICAgcGlsbG93UHJpY2UgPSBtLmdldEFjY2Vzc29yeVByaWNlKDEsIDApO1xyXG4gICAgICAgICAgLy91cGRhdGUgdGhlIHByaWNlIG9uIHRoZSBVSVxyXG4gICAgICAgICAgcGlsbG93QW1vdW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJwaWxsb3ctcXVhbnRpdHlcIikudmFsdWUgO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy9hZGRpbmcgdGhlIHNoZWV0c1xyXG4gICAgICAgIGlmKCQoJyNhZGRzaGVldHMnKS5pcygnOmNoZWNrZWQnKSl7XHJcblxyXG4gICAgICAgICAgJCgnI2FkZHNoZWV0cyB1bCcpLmNzcyhcImRpc3BsYXlcIiwgXCJibG9ja1wiKTtcclxuICAgICAgICAgIC8vaWYgd2hpdGUgc2hlZXRzXHJcbiAgICAgICAgICBpZigkKCcjd2hpdGUnKS5pcygnOmNoZWNrZWQnKSl7XHJcbiAgICAgICAgICAgIHNoZWV0c0lEID0gbS5nZXRBY2Nlc3NvcnlJRCgyLCBzaXplSW5kZXgpO1xyXG4gICAgICAgICAgICBzaGVldHNQcmljZSA9IG0uZ2V0QWNjZXNzb3J5UHJpY2UoMiwgc2l6ZUluZGV4KTtcclxuICAgICAgICAgIH1cclxuICAgICAgICAgIC8vaWYgZ3JleSBzaGVldHNcclxuICAgICAgICAgIGVsc2UgaWYoJCgnI2dyZXknKS5pcygnOmNoZWNrZWQnKSl7XHJcbiAgICAgICAgICAgIHNoZWV0c0lEID0gbS5nZXRBY2Nlc3NvcnlJRCgzLCBzaXplSW5kZXgpO1xyXG4gICAgICAgICAgICBzaGVldHNQcmljZSA9IG0uZ2V0QWNjZXNzb3J5UHJpY2UoMywgc2l6ZUluZGV4KTtcclxuICAgICAgICAgIH1cclxuICAgICAgICAgIHNoZWV0c0Ftb3VudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwic2hlZXRzLXF1YW50aXR5XCIpLnZhbHVlIDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vYWRkaW5nIHRoZSBtYXR0cmVzcyBwcm90ZWN0b3JcclxuICAgICAgICBpZigkKCcjYWRkcHJvdGVjdG9yJykuaXMoJzpjaGVja2VkJykpe1xyXG4gICAgICAgICAgICBwcm90ZWN0b3JJRCA9IG0uZ2V0QWNjZXNzb3J5SUQoNCwgc2l6ZUluZGV4KTtcclxuICAgICAgICAgICAgcHJvdGVjdG9yUHJpY2UgPSBtLmdldEFjY2Vzc29yeVByaWNlKDQsIHNpemVJbmRleCk7XHJcbiAgICAgICAgICAgIHByb3RlY3RvckFtb3VudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicHJvdGVjdG9yLXF1YW50aXR5XCIpLnZhbHVlIDtcclxuICAgICAgICB9XHJcbiAgICAgICAgLy9hZGRpbmcgdGhlIGFkanVzdGFibGUgYmFzZVxyXG4gICAgICAgIGlmKCQoJyNhZGRhZGp1c3RhYmxlJykuaXMoJzpjaGVja2VkJykpe1xyXG4gICAgICAgICAgYWRqdXN0YWJsZUlEID0gbS5nZXRBY2Nlc3NvcnlJRCg1LCBzaXplSW5kZXgpO1xyXG4gICAgICAgICAgYWRqdXN0YWJsZVByaWNlID0gbS5nZXRBY2Nlc3NvcnlQcmljZSg1LCBzaXplSW5kZXgpO1xyXG4gICAgICAgICAgYWRqdXN0YWJsZUFtb3VudCA9IDE7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vYWRkaW5nIHRoZSBmb3VuZGF0aW9uXHJcbiAgICAgICAgaWYoJCgnI2FkZGZvdW5kYXRpb24nKS5pcygnOmNoZWNrZWQnKSl7XHJcbiAgICAgICAgICBmb3VuZGF0aW9uSUQgPSBtLmdldEFjY2Vzc29yeUlEKDYsIHNpemVJbmRleCk7XHJcbiAgICAgICAgICBmb3VuZGF0aW9uUHJpY2UgPSBtLmdldEFjY2Vzc29yeVByaWNlKDYsIHNpemVJbmRleCk7XHJcbiAgICAgICAgICBmb3VuZGF0aW9uQW1vdW50ID0gMSA7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuXHJcblx0XHQgZnVuY3Rpb24gdXBkYXRlVUkgKCl7XHJcblx0XHQgICAgICBzYWxldGV4dCA9IFwiJFwiK2Rpc2NvdW50K1wiIE9mZlwiO1xyXG5cdFx0ICAgICAgLy9keW5hbWljYWxseSBzZXQgdGhlIHNhbGUgdGV4dFxyXG5cdFx0ICAgICAgLy8kKFwiI3R3b2ZyZWUgYlwiKS50ZXh0KHNhbGVudW0pO1xyXG5cdFx0ICAgICAgLy91cGRhdGUgdGhlIHJlc3Qgb2YgdGhlIHByaWNlcyBvbiB0aGUgdWkgYmFzZWQgb24gdGhlXHJcblx0XHQgICAgICBwaWxsb3dfcHJpY2UuaW5uZXJIVE1MID0gXCIkXCIrbS5nZXRBY2Nlc3NvcnlQcmljZSgxLCAwKTtcclxuXHRcdCAgICAgIHNoZWV0c19wcmljZS5pbm5lckhUTUwgPSBcIiRcIittLmdldEFjY2Vzc29yeVByaWNlKDMsIHNpemVOdW1iZXIpO1xyXG5cdFx0ICAgICAgcHJvdGVjdG9yX3ByaWNlLmlubmVySFRNTCA9IFwiJFwiK20uZ2V0QWNjZXNzb3J5UHJpY2UoNCwgc2l6ZU51bWJlcik7XHJcblx0XHQgICAgICBhZGp1c3RhYmxlX3ByaWNlLmlubmVySFRNTCA9IFwiJFwiK20uZ2V0QWNjZXNzb3J5UHJpY2UoNSwgc2l6ZU51bWJlcik7XHJcblx0XHQgICAgICBmb3VuZGF0aW9uX3ByaWNlLmlubmVySFRNTCA9IFwiJFwiK20uZ2V0QWNjZXNzb3J5UHJpY2UoNiwgc2l6ZU51bWJlcik7XHJcblxyXG5cdFx0ICAgICAgLy9zZXQgcHJpY2UgZHluYW1pY2FsbHkgb24gcGFnZVxyXG5cdFx0ICAgICAgdmFyIGRwcmljZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcHJpY2UtbGluZXRocnUnKTtcclxuXHRcdCAgICAgIGRwcmljZS5pbm5lckhUTUwgPSBcIiRcIit0b3RhbFByaWNlO1xyXG5cclxuXHRcdCAgICAgIC8vcmVmbGVjdCBwcmljZSB3aXRoIGRpc2NvdW50IGFtb3VudFxyXG5cdFx0ICAgICAgdmFyIGRpc2NvdW50ZWRfX3ByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RwcmljZScpO1xyXG5cdFx0ICAgICAgZGlzY291bnRlZF9fcHJpY2UuaW5uZXJIVE1MID0gXCIkXCIrZGlzY291bnRlZFByaWNlO1xyXG5cclxuXHRcdCAgICAgIC8vY2hhbmdlIHZhbHVlIGZvciBkaXNjb3VudCBhbW91bnQgb24gcGFnZVxyXG5cdFx0ICAgICAgdmFyIHRvdGFsX2Rpc2NvdW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc2NvdW50Jyk7XHJcblx0XHQgICAgICB0b3RhbF9kaXNjb3VudC5pbm5lckhUTUwgPSBcIigkXCIrZGlzY291bnQrXCIgT0ZGKVwiO1xyXG5cclxuXHRcdCAgICAgIC8vc2V0IHRoZSBzaXplIGRpbWVuc2lvbnMgZm9yIHRoZSBzZWxlY3RlZCBzaXplZFxyXG5cdFx0ICAgICAgdmFyIHNpemVsaW5lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NpemUtZGltZW5zaW9ucycpO1xyXG5cdFx0ICAgICAgc2l6ZWxpbmUuaW5uZXJIVE1MID0gc2l6ZURpbWVuc2lvbnM7XHJcblxyXG5cclxuXHRcdCAgICAgIGxpbmtzQ29udGFpbmVyLmlubmVySFRNTCA9IFwiPGEgaHJlZj1cXFwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9XCIgKyBtYXR0cmVzc0lEICsgXCIsXCIgKyBwaWxsb3dBbW91bnQgKyBcInhcIiArIHBpbGxvd0lEICsgXCIsXCIgKyBmb3VuZGF0aW9uSUQgKyBcIixcIiArIGFkanVzdGFibGVJRCArIFwiLFwiICsgc2hlZXRzQW1vdW50ICsgXCJ4XCIgKyBzaGVldHNJRCArIFwiLFwiICsgcHJvdGVjdG9yQW1vdW50ICsgXCJ4XCIgKyBwcm90ZWN0b3JJRCArIFwiLFwiICsgXCImYXBwbHlfY291cG9uPVwiK2NvdXBvbitcIlxcXCIgc3R5bGU9XFxcInRleHQtZGVjb3JhdGlvbjpub25lO1xcXCI+PHNwYW4gY2xhc3M9XFxcImN1c3RvbS1jYXJ0LXNob3BcXFwiPkFkZCB0byBDYXJ0PC9zcGFuPjwvYT5cIjtcclxuXHRcdCAgICB9XHJcblx0XHQvL2NhbGxlZCB0byBuZWdhdGUgYW1vdW50cyBmb3IgYWNjZXNzb3JpZXMgdGhhdCB3ZXJlIHVuY2hlY2tlZFxyXG5cdFx0ZnVuY3Rpb24gbmVnYXRlQW1vdW50cygpe1xyXG5cdFx0ICAvLyBtYWtlIHN1cmUgdG8gbmVnYXRlIGFtb3VudCBmb3IgaXRlbSB0aGF0IGhhcyBiZWVuIHVuY2hlY2tlZFxyXG5cdFx0ICBpZigkKCcjYWRkcGlsbG93JykuaXMoJzpjaGVja2VkJykgPT0gZmFsc2UpIHtcclxuXHRcdCAgICBwaWxsb3dQcmljZSA9IDAgO1xyXG5cdFx0ICAgIHBpbGxvd0Ftb3VudCA9IC0xIDtcclxuXHRcdCAgICAvLyQoJyN0d29mcmVlJykuY3NzKFwiZGlzcGxheVwiLFwiaW5saW5lLWJsb2NrXCIpO1xyXG5cdFx0ICB9XHJcblx0XHQgLy8gZWxzZXskKCcjdHdvZnJlZScpLmNzcyhcImRpc3BsYXlcIixcIm5vbmVcIik7fVxyXG5cclxuXHRcdCAgaWYoJCgnI2FkZGZvdW5kYXRpb24nKS5pcygnOmNoZWNrZWQnKSA9PSBmYWxzZSkge2ZvdW5kYXRpb25QcmljZSA9IDAgO2ZvdW5kYXRpb25BbW91bnQgPSAtMSA7IGZvdW5kYXRpb25JRCA9IFwiXCI7fVxyXG5cdFx0ICBpZigkKCcjYWRkcHJvdGVjdG9yJykuaXMoJzpjaGVja2VkJykgPT0gZmFsc2UpIHtwcm90ZWN0b3JQcmljZSA9IDAgO3Byb3RlY3RvckFtb3VudCA9IC0xIDtwcm90ZWN0b3JJRD1cIlwiO31cclxuXHRcdCAgaWYoJCgnI2FkZHNoZWV0cycpLmlzKCc6Y2hlY2tlZCcpID09IGZhbHNlKSB7c2hlZXRzUHJpY2UgPSAwIDtzaGVldHNBbW91bnQgPSAtMSA7c2hlZXRzSUQgPSBcIlwiOyAkKCcjYWRkc2hlZXRzIHVsJykuY3NzKFwiZGlzcGxheVwiLCBcIm5vbmVcIik7fVxyXG5cdFx0ICBpZigkKCcjYWRkYWRqdXN0YWJsZScpLmlzKCc6Y2hlY2tlZCcpID09IGZhbHNlKSB7YWRqdXN0YWJsZVByaWNlID0gMCA7YWRqdXN0YWJsZUFtb3VudCA9IC0xIDthZGp1c3RhYmxlSUQgPVwiXCI7fVxyXG5cdFx0fVxyXG5cclxuXHRcdGZ1bmN0aW9uIGNhbGN1bGF0ZVRvdGFsICgpe1xyXG5cdFx0ICB0b3RhbFByaWNlID0gbWF0dHJlc3NQcmljZSArIChwaWxsb3dQcmljZSAqIHBpbGxvd0Ftb3VudCkgKyBmb3VuZGF0aW9uUHJpY2UgKyAoc2hlZXRzUHJpY2UgKiBzaGVldHNBbW91bnQpICsgKHByb3RlY3RvclByaWNlICogcHJvdGVjdG9yQW1vdW50KSArIChhZGp1c3RhYmxlUHJpY2UgKiBhZGp1c3RhYmxlQW1vdW50KTtcclxuICAgICAgaWYgKG0uYmVkVHlwZSA9PSA0KXtkaXNjb3VudCA9IDA7fVxyXG4gICAgICBkaXNjb3VudGVkUHJpY2UgPSB0b3RhbFByaWNlIC0gZGlzY291bnQgO1xyXG5cdFx0fVxyXG5cclxuICAgIGZ1bmN0aW9uIHNldEFjY2Vzc29yaWVzX21pbmkoc2l6ZUluZGV4KXtcclxuICAgICAgICAvL2FkZGluZyB0aGUgcGlsbG93XHJcbiAgICAgICAgaWYoJCgnI2FkZHBpbGxvdycpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICAgICBwaWxsb3dJRCA9IG0uZ2V0QWNjZXNzb3J5SUQoMSwgMCk7XHJcbiAgICAgICAgICBwaWxsb3dQcmljZSA9IG0uZ2V0QWNjZXNzb3J5UHJpY2UoMSwgMCk7XHJcbiAgICAgICAgICAvL3VwZGF0ZSB0aGUgcHJpY2Ugb24gdGhlIFVJXHJcbiAgICAgICAgICBwaWxsb3dBbW91bnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInBpbGxvdy1xdWFudGl0eVwiKS52YWx1ZSA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvL2FkZGluZyB0aGUgc2hlZXRzXHJcbiAgICAgICAgaWYoJCgnI2FkZHNoZWV0cycpLmlzKCc6Y2hlY2tlZCcpKXtcclxuICAgICAgICAgIC8vaWYgd2hpdGUgc2hlZXRzXHJcbiAgICAgICAgICBpZigkKCcjd2hpdGUnKS5pcygnOmNoZWNrZWQnKSl7XHJcbiAgICAgICAgICAgIHNoZWV0c0lEID0gbS5nZXRBY2Nlc3NvcnlJRCgyLCBzaXplSW5kZXgpO1xyXG4gICAgICAgICAgICBzaGVldHNQcmljZSA9IG0uZ2V0QWNjZXNzb3J5UHJpY2UoMiwgc2l6ZUluZGV4KTtcclxuICAgICAgICAgIH1cclxuICAgICAgICAgIC8vaWYgZ3JleSBzaGVldHNcclxuICAgICAgICAgIGVsc2UgaWYoJCgnI2dyZXknKS5pcygnOmNoZWNrZWQnKSl7XHJcbiAgICAgICAgICAgIHNoZWV0c0lEID0gbS5nZXRBY2Nlc3NvcnlJRCgzLCBzaXplSW5kZXgpO1xyXG4gICAgICAgICAgICBzaGVldHNQcmljZSA9IG0uZ2V0QWNjZXNzb3J5UHJpY2UoMywgc2l6ZUluZGV4KTtcclxuICAgICAgICAgIH1cclxuICAgICAgICAgIHNoZWV0c0Ftb3VudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwic2hlZXRzLXF1YW50aXR5XCIpLnZhbHVlIDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vYWRkaW5nIHRoZSBtYXR0cmVzcyBwcm90ZWN0b3JcclxuICAgICAgICBpZigkKCcjYWRkcHJvdGVjdG9yJykuaXMoJzpjaGVja2VkJykpe1xyXG4gICAgICAgICAgICBwcm90ZWN0b3JJRCA9IG0uZ2V0QWNjZXNzb3J5SUQoNCwgc2l6ZUluZGV4KTtcclxuICAgICAgICAgICAgcHJvdGVjdG9yUHJpY2UgPSBtLmdldEFjY2Vzc29yeVByaWNlKDQsIHNpemVJbmRleCk7XHJcbiAgICAgICAgICAgIHByb3RlY3RvckFtb3VudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicHJvdGVjdG9yLXF1YW50aXR5XCIpLnZhbHVlIDtcclxuICAgICAgICB9XHJcbiAgICAgICAgLy9hZGRpbmcgdGhlIGFkanVzdGFibGUgYmFzZVxyXG4gICAgICAgIGlmKCQoJyNhZGRhZGp1c3RhYmxlJykuaXMoJzpjaGVja2VkJykpe1xyXG4gICAgICAgICAgYWRqdXN0YWJsZUlEID0gbS5nZXRBY2Nlc3NvcnlJRCg1LCBzaXplSW5kZXgpO1xyXG4gICAgICAgICAgYWRqdXN0YWJsZVByaWNlID0gbS5nZXRBY2Nlc3NvcnlQcmljZSg1LCBzaXplSW5kZXgpO1xyXG4gICAgICAgICAgYWRqdXN0YWJsZUFtb3VudCA9IDE7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vYWRkaW5nIHRoZSBmb3VuZGF0aW9uXHJcbiAgICAgICAgaWYoJCgnI2FkZGZvdW5kYXRpb24nKS5pcygnOmNoZWNrZWQnKSl7XHJcbiAgICAgICAgICBmb3VuZGF0aW9uSUQgPSBtLmdldEFjY2Vzc29yeUlEKDYsIHNpemVJbmRleCk7XHJcbiAgICAgICAgICBmb3VuZGF0aW9uUHJpY2UgPSBtLmdldEFjY2Vzc29yeVByaWNlKDYsIHNpemVJbmRleCk7XHJcbiAgICAgICAgICBmb3VuZGF0aW9uQW1vdW50ID0gMSA7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC8vbGFzdCBmdW5jdGlvbiBjYWxsZWQgaW4gZ2VuZXJhdGVMaW5rcygpLCB1cGRhdGVzIHRoZSBVSSB3aXRoIGFsbCB0aGUgY29ycmVjdCBwcmljZXMgYW5kIGFkZCB0byBjYXJ0IGxpbmtcclxuXHJcbiAgICAvL2NhbGxlZCB0byBzaG93L2hpZGUgdGhlIGFkanVzdGFibGUgcm93LCBvbmx5IHZpc2libGUgaWYgdXNlciBzZWxlY3RlZCB0aGVcclxuICAgIGZ1bmN0aW9uIGFkanVzdEFkanVzdGFibGVSb3cgKHNob3cpe1xyXG4gICAgICB2YXIgc3R5bGUgPSBzaG93ID09IHRydWUgPyAnYmxvY2snIDogJ25vbmUnIDtcclxuXHJcbiAgICAgIGlmICgkKCcjYWRkYWRqdXN0YWJsZScpLmlzKCc6Y2hlY2tlZCcpKXtcclxuICAgICAgICAvLyQoJyNhZGRhZGp1c3RhYmxlJykuY2xpY2soKTtcclxuICAgICAgICAkKCcjYWRkYWRqdXN0YWJsZScpLnByb3AoJ2NoZWNrZWQnLCBzaG93KTtcclxuICAgICAgfVxyXG4gICAgICAkKCcjYWRqdXN0YWJsZS1yb3cnKS5jc3MoJ2Rpc3BsYXknLCBzdHlsZSk7XHJcbiAgICB9XHJcblxyXG4gICAvKiBmdW5jdGlvbiBjaGVja0JlZFR5cGUoKXtcclxuICAgIFx0aWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAnZ2JfbWFpbicgKXtcclxuICAgIFx0fVxyXG4gICAgXHRlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ2diX2x1eGUnICl7XHJcbiAgICBcdH1cclxuICAgIFx0ZWxzZSBpZigkKCcubWF0dHJlc3Mtc2l6ZScpLnZhbCgpID09ICdnYl9mbGV4JyApe1xyXG4gICAgXHR9XHJcbiAgICB9Ki9cclxuXHJcbiAgICBmdW5jdGlvbiBnZW5lcmF0ZUxpbmtzKG9iail7XHJcbiAgICAgICAgdmFyIHNhbGVudW0gPSBcIlwiO1xyXG5cclxuICAgICAgICBpZigkKCcubWF0dHJlc3Mtc2l6ZScpLnZhbCgpID09ICd0d25tYXQnICl7XHJcbiAgICAgICAgICBzaXplTnVtYmVyID0gMTtcclxuICAgICAgXHQgIG5zaXplID0gbS5nZXROU2l6ZShzaXplTnVtYmVyKSA7XHJcbiAgICAgICAgICBtYXR0cmVzc1ByaWNlID0gbS5nZXRUd2luUHJpY2UoKTtcclxuICAgICAgICAgIG1hdHRyZXNzSUQgPSBtLmdldFByb2R1Y3RJRChzaXplTnVtYmVyKTtcclxuICAgICAgICAgIHNhbGVudW0gPSAxO1xyXG5cclxuICAgICAgICAgIGFkanVzdEFkanVzdGFibGVSb3coZmFsc2UpO1xyXG4gICAgICAgICAgc2l6ZURpbWVuc2lvbnMgPSBcIlR3aW4gU2l6ZSBEaW1lbnNpb25zIC0gMzjigJ0geCA3NeKAnSA1OCBsYnNcIjtcclxuICAgICAgICAgIHNldEFjY2Vzc29yaWVzKDEpO1xyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ3hsbWF0JyApe1xyXG4gICAgICAgICAgc2l6ZU51bWJlciA9IDI7XHJcbiAgICAgICAgICBuc2l6ZSA9IG0uZ2V0TlNpemUoc2l6ZU51bWJlcikgO1xyXG4gICAgICAgICAgbWF0dHJlc3NQcmljZSA9IG0uZ2V0VHdpblhMUHJpY2UoKTtcclxuICAgICAgICAgIG1hdHRyZXNzSUQgPSBtLmdldFByb2R1Y3RJRCgyKTtcclxuXHJcbiAgICAgICAgICBzYWxlbnVtID0gMTtcclxuICAgICAgICAgIGFkanVzdEFkanVzdGFibGVSb3codHJ1ZSk7XHJcbiAgICAgICAgICBzaXplRGltZW5zaW9ucyA9IFwiVHdpbiBYTCBTaXplIERpbWVuc2lvbnMgLSAzOOKAnSB4IDgw4oCdIDU4IGxic1wiO1xyXG4gICAgICAgICAgc2V0QWNjZXNzb3JpZXMoMik7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYoJCgnLm1hdHRyZXNzLXNpemUnKS52YWwoKSA9PSAnZmxsbWF0JyApe1xyXG4gICAgICAgICAgc2l6ZU51bWJlciA9IDM7XHJcbiAgICAgICAgICBuc2l6ZSA9IG0uZ2V0TlNpemUoc2l6ZU51bWJlcikgO1xyXG4gICAgICAgICAgbWF0dHJlc3NQcmljZSA9IG0uZ2V0RnVsbFByaWNlKCk7XHJcbiAgICAgICAgICBtYXR0cmVzc0lEID0gbS5nZXRQcm9kdWN0SUQoMyk7XHJcblxyXG4gICAgICAgICAgc2FsZW51bSA9IDE7XHJcbiAgICAgICAgICBhZGp1c3RBZGp1c3RhYmxlUm93KGZhbHNlKTtcclxuICAgICAgICAgIHNpemVEaW1lbnNpb25zID0gXCJGdWxsIFNpemUgRGltZW5zaW9ucyAtIDU04oCdIHggNzXigJ0gNTggbGJzXCI7XHJcbiAgICAgICAgICBzZXRBY2Nlc3NvcmllcygzKTtcclxuICAgICAgICB9XHJcbiAgICAgICAgZWxzZSBpZigkKCcubWF0dHJlc3Mtc2l6ZScpLnZhbCgpID09ICdxbm5tYXQnICl7XHJcbiAgICAgICAgICBzaXplTnVtYmVyID0gNDtcclxuICAgICAgICAgIG5zaXplID0gbS5nZXROU2l6ZShzaXplTnVtYmVyKSA7XHJcbiAgICAgICAgICBtYXR0cmVzc1ByaWNlID0gbS5nZXRRdWVlblByaWNlKCk7XHJcbiAgICAgICAgICBtYXR0cmVzc0lEID0gbS5nZXRQcm9kdWN0SUQoNCk7Ly93aWxsIGFsd2F5cyByZXR1cm4gaW50ZWdlclxyXG5cclxuXHJcbiAgICAgICAgICBzYWxlbnVtID0gMjtcclxuICAgICAgICAgIGFkanVzdEFkanVzdGFibGVSb3codHJ1ZSk7XHJcbiAgICAgICAgICBzaXplRGltZW5zaW9ucyA9IFwiUXVlZW4gU2l6ZSBEaW1lbnNpb25zIC0gNjDigJ0geCA4MOKAnSA1OCBsYnNcIjtcclxuICAgICAgICAgIHNldEFjY2Vzc29yaWVzKDQpO1xyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ2tuZ21hdCcgKXtcclxuICAgICAgICAgIHNpemVOdW1iZXIgPSA1O1xyXG4gICAgICAgICAgbnNpemUgPSBtLmdldE5TaXplKHNpemVOdW1iZXIpIDtcclxuICAgICAgICAgIG1hdHRyZXNzUHJpY2UgPSBtLmdldEtpbmdQcmljZSgpO1xyXG4gICAgICAgICAgbWF0dHJlc3NJRCA9IG0uZ2V0UHJvZHVjdElEKDUpO1xyXG5cclxuXHJcbiAgICAgICAgICBzYWxlbnVtID0gMjtcclxuICAgICAgICAgIGFkanVzdEFkanVzdGFibGVSb3codHJ1ZSk7XHJcbiAgICAgICAgICBzaXplRGltZW5zaW9ucyA9IFwiS2luZyBTaXplIERpbWVuc2lvbnMgLSA3NuKAnSB4IDgw4oCdIDExMiBsYnNcIjtcclxuICAgICAgICAgIHNldEFjY2Vzc29yaWVzKDUpO1xyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy1zaXplJykudmFsKCkgPT0gJ2NrZ21hdCcgKXtcclxuICAgICAgICAgIHNpemVOdW1iZXIgPSA2O1xyXG4gICAgICAgICAgbnNpemUgPSBtLmdldE5TaXplKHNpemVOdW1iZXIpIDtcclxuICAgICAgICAgIG1hdHRyZXNzUHJpY2UgPSBtLmdldENhbEtpbmdQcmljZSgpO1xyXG4gICAgICAgICAgbWF0dHJlc3NJRCA9IG0uZ2V0UHJvZHVjdElEKDYpO1xyXG5cclxuICAgICAgICAgIHNhbGVudW0gPSAyO1xyXG4gICAgICAgICAgc2l6ZURpbWVuc2lvbnMgPSBcIkNhbCBLaW5nIFNpemUgRGltZW5zaW9ucyAtIDcy4oCdIHggODTigJ0gMTEyIGxic1wiO1xyXG4gICAgICAgICAgc2V0QWNjZXNzb3JpZXMoNik7XHJcbiAgICAgICAgICBhZGp1c3RBZGp1c3RhYmxlUm93KGZhbHNlKTtcclxuICAgICAgICB9XHJcbiAgICAgICAgZWxzZSBpZigkKCcubWF0dHJlc3Mtc2l6ZScpLnZhbCgpID09ICdzcGx0a25nJyApe1xyXG4gICAgICAgICAgc2l6ZU51bWJlciA9IDc7XHJcbiAgICAgICAgICBuc2l6ZSA9IG0uZ2V0TlNpemUoc2l6ZU51bWJlcikgO1xyXG4gICAgICAgICAgbWF0dHJlc3NQcmljZSA9IDIqbS5nZXRUd2luWExQcmljZSgpO1xyXG4gICAgICAgICAgLy8yIHR3aW54bCBpZHNcclxuICAgICAgICAgIG1hdHRyZXNzSUQgPSBcIjJ4XCIrbS5nZXRQcm9kdWN0SUQoMik7XHJcblxyXG4gICAgICAgICAgc2FsZW51bSA9IDI7XHJcbiAgICAgICAgICBzaXplRGltZW5zaW9ucyA9IFwiU3BsaXQgS2luZyBTaXplIERpbWVuc2lvbnMgLSA3MuKAnSB4IDg04oCdIDExMiBsYnNcIjtcclxuICAgICAgICAgIHNldEFjY2Vzc29yaWVzKDcpO1xyXG4gICAgICAgICAgYWRqdXN0QWRqdXN0YWJsZVJvdyh0cnVlKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vQUpBWCBDQUxMLCBHRVQgQUxMIFRIRSBERVRBSUxTIEZPUiBUSElTIENPVVBPTiBCQVNFRCBPTiBUSEUgSUQgVEhBVCBJUyBQQVNTRUQgSU5cclxuICAgICAgICAvL1RISVMgV0lMTCBBTFNPIFNFVCBUSEUgUFJPTU8gTUVTU0FHRVxyXG4gICAgICAgIGNvdXBvbiA9IG0uZ2V0Q291cG9uQ29kZShzaXplTnVtYmVyKSA7XHJcbiAgICAgICAgZGlzY291bnQgPSBtLmdldENvdXBvbkRpc2NvdW50KHNpemVOdW1iZXIpO1xyXG5cclxuICAgICAgICBuZWdhdGVBbW91bnRzKCk7XHJcbiAgICAgICAgY2FsY3VsYXRlVG90YWwoKTtcclxuICAgICAgICB1cGRhdGVVSSgpO1xyXG5cclxuXHJcblx0XHQgICAgJChcIiNzYWxlLXNpZ25cIikuaHRtbCggbS5nZXRQcm9tb01lc3NhZ2Uoc2l6ZU51bWJlciwgZGlzY291bnQsIG0uZ2V0Q291cG9uRnJlZUl0ZW1BbW91bnQoc2l6ZU51bWJlciksIG0uZ2V0Q291cG9uRnJlZUl0ZW1BbW91bnRWYWx1ZShzaXplTnVtYmVyKSkgKTtcclxuXHJcblx0XHQvL3Rlc3Rpbmcgb25seTogc2hvdyB3aGljaCBjb3Vwb24gaXMgYmVpbmcgYXBwbGllZFxyXG5cdC8vXHRjb25zb2xlLmxvZyhcInByb2R1Y3QgaWQgaXMgdGhpczogXCIrbWF0dHJlc3NJRCkgO1xyXG5cdC8vXHRjb25zb2xlLmxvZyhcInNlbGVjdGVkIGNvdXBvbiB0ZXN0Ojo6OiAgIFwiK2NvdXBvbik7XHJcblx0Ly9cdGNvbnNvbGUubG9nKFwic2VsZWN0ZWQgY291cG9uIGRpc2NvdW50IHRlc3Q6Ojo6ICAgXCIrZGlzY291bnQpO1xyXG5cclxuICAgIH1cclxuXHJcbiAgICAvLyMgc291cmNlVVJMPXBlbi5qc1xyXG4gICAgZnVuY3Rpb24gYWZmaXJtVXBkYXRlIChvYmopIHtcclxuXHJcbiAgICBcdCQoXCIuYWZmaXJtLWFzLWxvdy1hc1wiKS5hdHRyKFwiZGF0YS1hbW91bnRcIiwgZGlzY291bnRlZFByaWNlK1wiMDBcIik7XHJcblxyXG4gICAgXHRpZiAoZGlzY291bnRlZFByaWNlIDw9ICcxMDAwJykge1xyXG4gICAgXHQgICAgJChcIi5hZmZpcm0tYXMtbG93LWFzXCIpLmF0dHIoXCJkYXRhLXByb21vLWlkXCIsXCJwcm9tb19zZXRfcHFfMVwiKTtcclxuICAgIFx0fVxyXG4gICAgXHRlbHNlIGlmIChkaXNjb3VudGVkUHJpY2UgPD0gJzE1MDAnKSB7XHJcbiAgICBcdCAgICAkKFwiLmFmZmlybS1hcy1sb3ctYXNcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIixcInByb21vX3NldF9wcV8yXCIpO1xyXG4gICAgXHR9XHJcbiAgICBcdGVsc2UgaWYgKGRpc2NvdW50ZWRQcmljZSA8PSAnMjQ1MCcpIHtcclxuICAgIFx0ICAgICQoXCIuYWZmaXJtLWFzLWxvdy1hc1wiKS5hdHRyKFwiZGF0YS1wcm9tby1pZFwiLFwicHJvbW9fc2V0X3BxXzNcIik7XHJcbiAgICBcdH1cclxuICAgIFx0ZWxzZSBpZiAoZGlzY291bnRlZFByaWNlID4gJzI0NTEnKSB7XHJcbiAgICBcdCAgICAkKFwiLmFmZmlybS1hcy1sb3ctYXNcIikuYXR0cihcImRhdGEtcHJvbW8taWRcIixcInByb21vX3NldF9wcV80XCIpO1xyXG4gICAgXHR9XHJcblxyXG4gICAgICAvL3JlZnJlc2ggdGhlIFVJXHJcbiAgICAgIGFmZmlybS51aS5yZWZyZXNoKCk7XHJcbiAgICB9XHJcblxyXG4gICAgLy91c2UgdGhpcyBmb3IgbWluaSBhZGQgdG8gY2FydCBzZWN0aW9ucyB0aHJvdWdob3V0IHBhZ2VzIHdoZXJlIHRoZSB1c2VyIG9ubHkgYWRkcyB0aGUgbWF0dHJlc3MgdG8gY2FydFxyXG4gICAgZnVuY3Rpb24gZ2VuZXJhdGVMaW5rc19taW5pKG9iail7XHJcbiAgICAgICAgICB2YXIgcGF0aCA9IHdpbmRvdy5sb2NhdGlvbi5wYXRobmFtZS50b0xvd2VyQ2FzZSgpO1xyXG4gICAgICAgICAgdmFyIGJlZElEID0gJyc7XHJcbiAgICAgICAgICB2YXIgY291cG9uTnVtID0gMDtcclxuXHJcbiAgICAgICAgICBpZigkKCcubWF0dHJlc3MtdHlwZScpLnZhbCgpID09ICdnYl9tYWluJyApe20gPSBuZXcgQmVkKDEpOyAkKFwiLmdwaWxsb3ctdGl0bGUyIGJcIikuaHRtbChcIlRoZSBHaG9zdEJlZFwiKTt9XHJcbiAgICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy10eXBlJykudmFsKCkgPT0gJ2diX2x1eGUnICl7bSA9IG5ldyBCZWQoMik7ICQoXCIuZ3BpbGxvdy10aXRsZTIgYlwiKS5odG1sKFwiR2hvc3RCZWQgTHV4ZVwiKTt9XHJcbiAgICAgICAgICBlbHNlIGlmKCQoJy5tYXR0cmVzcy10eXBlJykudmFsKCkgPT0gJ2diX2ZsZXgnICl7bSA9IG5ldyBCZWQoMyk7ICQoXCIuZ3BpbGxvdy10aXRsZTIgYlwiKS5odG1sKFwiR2hvc3RCZWQgRmxleFwiKTt9XHJcblxyXG5cclxuICAgICAgICAgIC8vL21hdHRyZXNzL3R3aW4gcGFnZVxyXG4gICAgICAgICAgaWYocGF0aCA9PSBcIi9tYXR0cmVzcy90d2luL1wiKXtcclxuICAgICAgICAgIHNpemVOdW1iZXIgPSAxO1xyXG4gICAgICAgICAgbnNpemUgPSBtLmdldE5TaXplKHNpemVOdW1iZXIpIDtcclxuICAgICAgICAgIG1hdHRyZXNzUHJpY2UgPSBtLmdldFR3aW5QcmljZSgpO1xyXG4gICAgICAgICAgbWF0dHJlc3NJRCA9IG0uZ2V0UHJvZHVjdElEKHNpemVOdW1iZXIpO1xyXG4gICAgICAgICAgZGlzY291bnQgPSBtLmdldENvdXBvbkRpc2NvdW50KDEpIDtcclxuXHJcbiAgICAgICAgICAvL3R3aW4gd2lsbCBhbHdheXMgYmUgdGhlIGZpcnN0IGNvdXBvblxyXG4gICAgICAgICAgY291cG9uID0gbS5nZXRDb3Vwb25Db2RlKDEpO1xyXG4gICAgICAgICAgc2FsZW51bSA9IDE7XHJcblxyXG4gICAgICAgICAgXHRcdFx0c2l6ZURpbWVuc2lvbnMgPSBcIlR3aW4gWEwgU2l6ZSBEaW1lbnNpb25zIC0gMzjigJ0geCA3NeKAnSA1OCBsYnNcIjtcclxuXHJcbiAgICAgICAgICBzZXRBY2Nlc3Nvcmllc19taW5pKDEpO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgLy8vbWF0dHJlc3MvdHdpbi14bCBwYWdlXHJcbiAgICAgICAgICBlbHNlIGlmKHBhdGggPT0gXCIvbWF0dHJlc3MvdHdpbi14bC9cIil7XHJcbiAgICAgICAgICBzaXplTnVtYmVyID0gMjtcclxuICAgICAgICAgIG5zaXplID0gbS5nZXROU2l6ZShzaXplTnVtYmVyKSA7XHJcbiAgICAgICAgICBtYXR0cmVzc1ByaWNlID0gbS5nZXRUd2luWExQcmljZSgpO1xyXG5cclxuXHJcbiAgICAgICAgICBzYWxlbnVtID0gMTtcclxuICAgICAgICAgIC8vYWRqdXN0QWRqdXN0YWJsZVJvdyh0cnVlKTtcclxuICAgICAgICAgIHNpemVEaW1lbnNpb25zID0gXCJUd2luIFhMIFNpemUgRGltZW5zaW9ucyAtIDM44oCdIHggODDigJ0gNTggbGJzXCI7XHJcbiAgICAgICAgICBzZXRBY2Nlc3Nvcmllc19taW5pKDIpO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgLy8vbWF0dHJlc3MvZnVsbCBwYWdlXHJcbiAgICAgICAgICBlbHNlIGlmKHBhdGggPT0gXCIvbWF0dHJlc3MvZnVsbC9cIil7XHJcbiAgICAgICAgICBzaXplTnVtYmVyID0gMztcclxuICAgICAgICAgIG5zaXplID0gbS5nZXROU2l6ZShzaXplTnVtYmVyKSA7XHJcbiAgICAgICAgICBtYXR0cmVzc1ByaWNlID0gbS5nZXRGdWxsUHJpY2UoKTtcclxuXHJcbiAgICAgICAgICBzYWxlbnVtID0gMTtcclxuICAgICAgICAgIC8vYWRqdXN0QWRqdXN0YWJsZVJvdyhmYWxzZSk7XHJcbiAgICAgICAgICBzaXplRGltZW5zaW9ucyA9IFwiRnVsbCBTaXplIERpbWVuc2lvbnMgLSA1NOKAnSB4IDc14oCdIDU4IGxic1wiO1xyXG4gICAgICAgICAgc2V0QWNjZXNzb3JpZXNfbWluaSgzKTtcclxuICAgICAgICAgIH1cclxuICAgICAgICAgIC8vL21hdHRyZXNzL3F1ZWVuIHBhZ2VcclxuICAgICAgICAgIGVsc2UgaWYocGF0aCA9PSBcIi9tYXR0cmVzcy9xdWVlbi9cIil7XHJcbiAgICAgICAgICBzaXplTnVtYmVyID0gNDtcclxuICAgICAgICAgIG5zaXplID0gbS5nZXROU2l6ZShzaXplTnVtYmVyKSA7XHJcbiAgICAgICAgICBtYXR0cmVzc1ByaWNlID0gbS5nZXRRdWVlblByaWNlKCk7XHJcblxyXG5cclxuICAgICAgICAgIHNhbGVudW0gPSAxO1xyXG4gICAgICAgICAgLy9hZGp1c3RBZGp1c3RhYmxlUm93KHRydWUpO1xyXG4gICAgICAgICAgc2l6ZURpbWVuc2lvbnMgPSBcIlF1ZWVuIFNpemUgRGltZW5zaW9ucyAtIDYw4oCdIHggODDigJ0gNTggbGJzXCI7XHJcbiAgICAgICAgICBzZXRBY2Nlc3Nvcmllc19taW5pKDQpO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgLy8vbWF0dHJlc3Mva2luZyBwYWdlXHJcbiAgICAgICAgICBlbHNlIGlmKHBhdGggPT0gXCIvbWF0dHJlc3Mva2luZy9cIil7XHJcbiAgICAgICAgICBzaXplTnVtYmVyID0gNTtcclxuICAgICAgICAgIG5zaXplID0gbS5nZXROU2l6ZShzaXplTnVtYmVyKSA7XHJcbiAgICAgICAgICBtYXR0cmVzc1ByaWNlID0gbS5nZXRLaW5nUHJpY2UoKTtcclxuXHJcbiAgICAgICAgICBzYWxlbnVtID0gMTtcclxuICAgICAgICAgIC8vYWRqdXN0QWRqdXN0YWJsZVJvdyh0cnVlKTtcclxuICAgICAgICAgIHNpemVEaW1lbnNpb25zID0gXCJLaW5nIFNpemUgRGltZW5zaW9ucyAtIDc24oCdIHggODDigJ0gMTEyIGxic1wiO1xyXG4gICAgICAgICAgc2V0QWNjZXNzb3JpZXNfbWluaSg1KTtcclxuICAgICAgICAgIH1cclxuICAgICAgICAgIC8vL21hdHRyZXNzL2NhbC1raW5nXHJcbiAgICAgICAgICBlbHNlIGlmKHBhdGggPT0gXCIvbWF0dHJlc3MvY2FsaWZvcm5pYS1raW5nL1wiKXtcclxuICAgICAgICAgIHNpemVOdW1iZXIgPSA2O1xyXG4gICAgICAgICAgbnNpemUgPSBtLmdldE5TaXplKHNpemVOdW1iZXIpIDtcclxuICAgICAgICAgIG1hdHRyZXNzUHJpY2UgPSBtLmdldENhbEtpbmdQcmljZSgpO1xyXG5cclxuICAgICAgICAgIHNhbGVudW0gPSAxO1xyXG4gICAgICAgICAgc2l6ZURpbWVuc2lvbnMgPSBcIkNhbCBLaW5nIFNpemUgRGltZW5zaW9ucyAtIDcy4oCdIHggODTigJ0gMTEyIGxic1wiO1xyXG4gICAgICAgICAgc2V0QWNjZXNzb3JpZXNfbWluaSg2KTtcclxuICAgICAgICAgIC8vYWRqdXN0QWRqdXN0YWJsZVJvdyhmYWxzZSk7XHJcbiAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgbWF0dHJlc3NJRCA9IG0uZ2V0UHJvZHVjdElEKHNpemVOdW1iZXIpO1xyXG4gICAgICAgICAgY291cG9uID0gbS5nZXRDb3Vwb25Db2RlKHNpemVOdW1iZXIpIDtcclxuICAgICAgICAgIGRpc2NvdW50ID0gbS5nZXRDb3Vwb25EaXNjb3VudChzaXplTnVtYmVyKTtcclxuXHJcbiAgICAgICAgICBuZWdhdGVBbW91bnRzKCk7XHJcbiAgICAgICAgICBjYWxjdWxhdGVUb3RhbCgpO1xyXG4gICAgICAgICAgdXBkYXRlVUkoKTtcclxuXHJcbiAgICAgICAgICAgICQoXCIjc2FsZS1zaWduXCIpLmh0bWwoIG0uZ2V0UHJvbW9NZXNzYWdlKHNpemVOdW1iZXIsIGRpc2NvdW50LCBtLmdldENvdXBvbkZyZWVJdGVtQW1vdW50KHNpemVOdW1iZXIpLCBtLmdldENvdXBvbkZyZWVJdGVtQW1vdW50VmFsdWUoc2l6ZU51bWJlcikpICk7XHJcbiAgICAgICAgICAgLy8gY2hlY2tCZWRUeXBlKCk7XHJcbiAgICAgICAgICAgICAvL3NldCB1bmNoZWNrZWQgaXRlbXMgdG8gLTFcclxuICAgICAgICAgICAgbmVnYXRlQW1vdW50cygpO1xyXG4gICAgICAgICAgICAvL2NhbGN1bGF0ZSBwcmljZSB0b3RhbHMgdG8gZGlzcGxheSBvbiBVSVxyXG4gICAgICAgICAgICBjYWxjdWxhdGVUb3RhbCgpO1xyXG4gICAgICAgICAgICAvL3VwZGF0ZSBVSSB3aXRoIHVwZGF0ZWQgcHJpY2VzXHJcbiAgICAgICAgICAgIC8vdXBkYXRlVUkoKTtcclxuXHJcbiAgICAgICAgICAvL3NhbGV0ZXh0ID0gXCIkXCIrZGlzY291bnQrXCIgT2ZmXCI7XHJcbiAgICAgICAgICAvL2R5bmFtaWNhbGx5IHNldCB0aGUgc2FsZSB0ZXh0XHJcbiAgICAgICAgICAvLyQoXCIjdHdvZnJlZSBiXCIpLnRleHQoc2FsZW51bSk7XHJcbiAgICAgICAgICAvL3VwZGF0ZSB0aGUgcmVzdCBvZiB0aGUgcHJpY2VzIG9uIHRoZSB1aSBiYXNlZCBvbiB0aGVcclxuICAgICAgICAgIHBpbGxvd19wcmljZS5pbm5lckhUTUwgPSBcIiRcIittLmdldEFjY2Vzc29yeVByaWNlKDEsIDApO1xyXG4gICAgICAgICAgc2hlZXRzX3ByaWNlLmlubmVySFRNTCA9IFwiJFwiK20uZ2V0QWNjZXNzb3J5UHJpY2UoMywgc2l6ZU51bWJlcik7XHJcbiAgICAgICAgICBwcm90ZWN0b3JfcHJpY2UuaW5uZXJIVE1MID0gXCIkXCIrbS5nZXRBY2Nlc3NvcnlQcmljZSg0LCBzaXplTnVtYmVyKTtcclxuICAgICAgICAgIGFkanVzdGFibGVfcHJpY2UuaW5uZXJIVE1MID0gXCIkXCIrbS5nZXRBY2Nlc3NvcnlQcmljZSg1LCBzaXplTnVtYmVyKTtcclxuICAgICAgICAgIGZvdW5kYXRpb25fcHJpY2UuaW5uZXJIVE1MID0gXCIkXCIrbS5nZXRBY2Nlc3NvcnlQcmljZSg2LCBzaXplTnVtYmVyKTtcclxuXHJcbiAgICAgICAgICAvL3NldCBwcmljZSBkeW5hbWljYWxseSBvbiBwYWdlXHJcbiAgICAgICAgICB2YXIgZHByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RwcmljZS1saW5ldGhydScpO1xyXG4gICAgICAgICAgZHByaWNlLmlubmVySFRNTCA9IFwiJFwiK3RvdGFsUHJpY2U7XHJcblxyXG4gICAgICAgICAgLy9yZWZsZWN0IHByaWNlIHdpdGggZGlzY291bnQgYW1vdW50XHJcbiAgICAgICAgICB2YXIgZGlzY291bnRlZF9fcHJpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHByaWNlJyk7XHJcbiAgICAgICAgICBkaXNjb3VudGVkX19wcmljZS5pbm5lckhUTUwgPSBcIiRcIitkaXNjb3VudGVkUHJpY2U7XHJcblxyXG4gICAgICAgICAgLy9jaGFuZ2UgdmFsdWUgZm9yIGRpc2NvdW50IGFtb3VudCBvbiBwYWdlXHJcbiAgICAgICAgICB2YXIgdG90YWxfZGlzY291bnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlzY291bnQnKTtcclxuICAgICAgICAgIHRvdGFsX2Rpc2NvdW50LmlubmVySFRNTCA9IFwiJFwiK2Rpc2NvdW50K1wiIE9GRlwiO1xyXG5cclxuICAgICAgICAgIC8vc2V0IHRoZSBzaXplIGRpbWVuc2lvbnMgZm9yIHRoZSBzZWxlY3RlZCBzaXplZFxyXG4gICAgICAgICAgdmFyIHNpemVsaW5lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NpemUtZGltZW5zaW9ucycpO1xyXG4gICAgICAgICAgc2l6ZWxpbmUuaW5uZXJIVE1MID0gc2l6ZURpbWVuc2lvbnM7XHJcblxyXG5cclxuICAgICAgICAgIGxpbmtzQ29udGFpbmVyLmlubmVySFRNTCA9IFwiPGEgaHJlZj1cXFwiL2NoZWNrb3V0Lz9maWxsX2NhcnQ9XCIgKyBtYXR0cmVzc0lEICsgXCIsXCIgKyBwaWxsb3dBbW91bnQgKyBcInhcIiArIHBpbGxvd0lEICsgXCIsXCIgKyBmb3VuZGF0aW9uSUQgKyBcIixcIiArIGFkanVzdGFibGVJRCArIFwiLFwiICsgc2hlZXRzQW1vdW50ICsgXCJ4XCIgKyBzaGVldHNJRCArIFwiLFwiICsgcHJvdGVjdG9yQW1vdW50ICsgXCJ4XCIgKyBwcm90ZWN0b3JJRCArIFwiLFwiICsgXCImYXBwbHlfY291cG9uPVwiK2NvdXBvbitcIlxcXCIgc3R5bGU9XFxcInRleHQtZGVjb3JhdGlvbjpub25lO1xcXCI+PHNwYW4gY2xhc3M9XFxcImN1c3RvbS1jYXJ0LXNob3BcXFwiPkFkZCB0byBDYXJ0PC9zcGFuPjwvYT5cIjtcclxuICAgIH1cclxuXHJcbiAgICAkKCcjYnV0dG9uLWhvbGRlciBsaSBhJykuY2xpY2soZnVuY3Rpb24oKSB7XHJcblxyXG4gICAgICB2YXIgdGFnSUQgPSB0aGlzLmF0dHJpYnV0ZXNbXCJpZFwiXS52YWx1ZTtcclxuICAgICAgICBjb25zb2xlLmxvZyAoXCJpdCB3b3JrZWRcIikgO1xyXG4gICAgICAvL2ZsaXAgYmV0d2VlbiAxIGFuZCAwIGZvciB0aGUgY2hlY2tib3hlcyBvbiBtb2RhbHNcclxuICAgICAgZnVuY3Rpb24gY2hhbmdlVmFsdWUgKHZhbHVlKXtcclxuICAgICAgICBpZiAodmFsdWUgPT0gMSl7cmV0dXJuIDA7fVxyXG4gICAgICAgIGVsc2Uge3JldHVybiAxO31cclxuICAgICAgfVxyXG5cclxuICAgICAgaWYgKHRhZ0lEPT1cInBpbGxvd1wiKXtcclxuICAgICAgICAvL2lmIHRoZSBwaWxsb3cgaGFzIGFscmVhZHkgYmVlbiBjaGVja2VkXHJcbiAgICAgICAgaWYgKCAkKCcjYWRkcGlsbG93JykucHJvcCgnY2hlY2tlZCcpICkge1xyXG4gICAgICAgICAgc3dhbCh7XHJcbiAgICAgICAgICAgIHRpdGxlOiBcIkdob3N0UGlsbG93XCIsXHJcbiAgICAgICAgICAgIHNob3dDbG9zZUJ1dHRvbjogdHJ1ZSxcclxuICAgICAgICAgICAvLyBpbnB1dDogJ2NoZWNrYm94JyxcclxuICAgICAgICAgICAgaHRtbDonPHA+R2hvc3RQaWxsb3figJlzIHBhdGVudC1wZW5kaW5nLCBoZWF0LXNlbnNpdGl2ZSBQaGFzZSBDaGFuZ2UgbWF0ZXJpYWwgYWRqdXN0cyB0byB5b3VyIGJvZHkgaGVhdCB0byBrZWVwIHlvdXIgc2xlZXAgZW52aXJvbm1lbnQgY29vbCBhcyBhIGN1Y3VtYmVyIG5vIG1hdHRlciB3aGF0IHRpbWUgaXQgaXMuPC9wPjxwIGNsYXNzPVwicG9wdXAtcGlsbG93LXByaWNlXCI+JCcrbS5nZXRBY2Nlc3NvcnlQcmljZSgxLCAwKSsnPC9wPicsXHJcbiAgICAgICAgICAgIGlucHV0UGxhY2Vob2xkZXI6ICdBZGQgR2hvc3RQaWxsb3cnLFxyXG4gICAgICAgICAgICBpbWFnZVVybDogJy9kaXN0L2ltYWdlcy9waWxsb3ctZmVhdHVyZS1ob21lLnBuZycsXHJcbiAgICAgICAgICAgICAgaW1hZ2VXaWR0aDogNDAwLFxyXG4gICAgICAgICAgICAgIGltYWdlSGVpZ2h0OiAyMDAsXHJcbiAgICAgICAgICAgICAgYWxsb3dPdXRzaWRlQ2xpY2s6IHRydWUsXHJcbiAgICAgICAgICAgICAgY29uZmlybUJ1dHRvblRleHQ6IFwiUmVtb3ZlIGZyb20gT3JkZXJcIixcclxuICAgICAgICAgICAgICBpbWFnZUFsdDogJ0N1c3RvbSBpbWFnZSdcclxuICAgICAgICAgIH0pLnRoZW4oZnVuY3Rpb24ocmVzdWx0KSB7XHJcbiAgICAgICAgICAgIGlmIChyZXN1bHQudmFsdWUpe1xyXG4gICAgICAgICAgICAgIGlmICgkKCcjYWRkcGlsbG93JykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgICAgICAgICAgICAgICAgJCgnI2FkZHBpbGxvdycpLmNsaWNrKCk7XHJcbiAgICAgICAgICAgICAgICAgICQoJyNhZGRwaWxsb3cnKS5wcm9wKCdjaGVja2VkJywgZmFsc2UpO1xyXG4gICAgICAgICAgICAgICAgICBzd2FsKHt0eXBlOiAnc3VjY2VzcycsIHRleHQ6ICdJdGVtIFJlbW92ZWQhJ30pO1xyXG4gICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIGVsc2Uge2NvbnNvbGUubG9nKCdtb2RhbCB3YXMgZGlzbWlzc2VkIGJ5ICR7cmVzdWx0LmRpc21pc3N9Jyk7fVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9KVxyXG4gICAgICAgIH1cclxuICAgICAgICAvL2lmIHRoZSBwaWxsb3cgaGFzIG5vdCBhbHJlYWR5IGJlZW4gY2hlY2tlZFxyXG4gICAgICAgIGVsc2Uge1xyXG4gICAgICAgICAgc3dhbCh7XHJcbiAgICAgICAgICAgIHRpdGxlOiBcIkdob3N0UGlsbG93XCIsXHJcbiAgICAgICAgICAgIHNob3dDbG9zZUJ1dHRvbjogdHJ1ZSxcclxuICAgICAgICAgICAvLyBpbnB1dDogJ2NoZWNrYm94JyxcclxuICAgICAgICAgICAgaHRtbDonPHA+R2hvc3RQaWxsb3figJlzIHBhdGVudC1wZW5kaW5nLCBoZWF0LXNlbnNpdGl2ZSBQaGFzZSBDaGFuZ2UgbWF0ZXJpYWwgYWRqdXN0cyB0byB5b3VyIGJvZHkgaGVhdCB0byBrZWVwIHlvdXIgc2xlZXAgZW52aXJvbm1lbnQgY29vbCBhcyBhIGN1Y3VtYmVyIG5vIG1hdHRlciB3aGF0IHRpbWUgaXQgaXMuPC9wPjxwIGNsYXNzPVwicG9wdXAtcGlsbG93LXByaWNlXCI+JCcrbS5nZXRBY2Nlc3NvcnlQcmljZSgxLCAwKSsnPC9wPicsXHJcbiAgICAgICAgICAgIGlucHV0UGxhY2Vob2xkZXI6ICdBZGQgR2hvc3RQaWxsb3cnLFxyXG4gICAgICAgICAgICBpbWFnZVVybDogJy9kaXN0L2ltYWdlcy9waWxsb3ctZmVhdHVyZS1ob21lLnBuZycsXHJcbiAgICAgICAgICAgICAgaW1hZ2VXaWR0aDogNDAwLFxyXG4gICAgICAgICAgICAgIGltYWdlSGVpZ2h0OiAyMDAsXHJcbiAgICAgICAgICAgICAgY29uZmlybUJ1dHRvblRleHQ6IFwiQWRkIHRvIE9yZGVyXCIsXHJcbiAgICAgICAgICAgICAgYWxsb3dPdXRzaWRlQ2xpY2s6IHRydWUsXHJcbiAgICAgICAgICAgICAgaW1hZ2VBbHQ6ICdDdXN0b20gaW1hZ2UnXHJcbiAgICAgICAgICB9KS50aGVuKGZ1bmN0aW9uKHJlc3VsdCkge1xyXG4gICAgICAgICAgICBpZiAocmVzdWx0LnZhbHVlKXtcclxuICAgICAgICAgICAgICAgIGlmICghJCgnI2FkZHBpbGxvdycpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICAgICAgICAgICAgICQoJyNhZGRwaWxsb3cnKS5jbGljaygpO1xyXG4gICAgICAgICAgICAgICAgICAkKCcjYWRkcGlsbG93JykucHJvcCgnY2hlY2tlZCcsIHRydWUpO1xyXG4gICAgICAgICAgICAgICAgICBzd2FsKHt0eXBlOiAnc3VjY2VzcycsIHRleHQ6ICdBZGRlZCBTdWNjZXNzZnVsbHkhJ30pO1xyXG4gICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICBlbHNlIHtjb25zb2xlLmxvZygnbW9kYWwgd2FzIGRpc21pc3NlZCBieSAke3Jlc3VsdC5kaXNtaXNzfScpO31cclxuICAgICAgICAgIH1cclxuICAgICAgICAgIH0pXHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcblxyXG4gICAgICBlbHNlIGlmICh0YWdJRD09XCJmb3VuZGF0aW9uXCIpe1xyXG4gICAgICAgIC8vaWYgdGhlIHBpbGxvdyBoYXMgYWxyZWFkeSBiZWVuIGNoZWNrZWRcclxuICAgICAgICBpZiAoICQoJyNhZGRmb3VuZGF0aW9uJykucHJvcCgnY2hlY2tlZCcpICkge1xyXG4gICAgICAgICAgc3dhbCh7XHJcbiAgICAgICAgICAgIHRpdGxlOiBcIkdob3N0QmVkIEZvdW5kYXRpb25cIixcclxuICAgICAgICAgICAgc2hvd0Nsb3NlQnV0dG9uOiB0cnVlLFxyXG4gICAgICAgICAgIC8vIGlucHV0OiAnY2hlY2tib3gnLFxyXG4gICAgICAgICAgICBodG1sOic8cD5UaGUgR2hvc3RCZWQgRm91bmRhdGlvbiBpcyA54oCdIGhpZ2gsIG1hZGUgd2l0aCAxMDAlIENhbmFkaWFuIFNwcnVjZSBXb29kIGFuZCB2ZXJ5IHN1cHBvcnRpdmUgdG8gaGVscCBpbmNyZWFzZSB5b3VyIG1hdHRyZXNz4oCZcyBsb25nZXZpdHkgYW5kIHByZXZlbnQgc2FnZ2luZy4gVGhlIGZvdW5kYXRpb24gY2FuIGVhc2lseSBiZSBhc3NlbWJsZWQgd2l0aGluIG1pbnV0ZXMuIDwvcD48cCBjbGFzcz1cInBvcHVwLXBpbGxvdy1wcmljZVwiPiQnK20uZ2V0QWNjZXNzb3J5UHJpY2UoNiwgc2l6ZU51bWJlcikrJzwvcD48cCBjbGFzcz1cInBvcHVwLXNpemVcIj5TaXplOiAnK20uZ2V0TlNpemUoc2l6ZU51bWJlcikrJzwvcD4nLFxyXG4gICAgICAgICAgICBpbnB1dFBsYWNlaG9sZGVyOiAnQWRkIEZvdW5kYXRpb24nLFxyXG4gICAgICAgICAgICBpbWFnZVVybDogJy9kaXN0L2ltYWdlcy9Gb3VuZGF0aW9uX0ltYWdlMy53ZWJwJyxcclxuICAgICAgICAgICAgICBpbWFnZVdpZHRoOiA0MDAsXHJcbiAgICAgICAgICAgICAgaW1hZ2VIZWlnaHQ6IDIwMCxcclxuICAgICAgICAgICAgICBjb25maXJtQnV0dG9uVGV4dDogXCJSZW1vdmUgZnJvbSBPcmRlclwiLFxyXG4gICAgICAgICAgICAgIGltYWdlQWx0OiAnQ3VzdG9tIGltYWdlJ1xyXG4gICAgICAgICAgfSkudGhlbihmdW5jdGlvbihyZXN1bHQpIHtcclxuICAgICAgICAgIGlmIChyZXN1bHQudmFsdWUpe1xyXG4gICAgICAgICAgICBpZiAoJCgnI2FkZGZvdW5kYXRpb24nKS5pcygnOmNoZWNrZWQnKSkge1xyXG4gICAgICAgICAgICAgICQoJyNhZGRmb3VuZGF0aW9uJykuY2xpY2soKTtcclxuICAgICAgICAgICAgICAkKCcjYWRkZm91bmRhdGlvbicpLnByb3AoJ2NoZWNrZWQnLCBmYWxzZSk7XHJcbiAgICAgICAgICAgICAgc3dhbCh7dHlwZTogJ3N1Y2Nlc3MnLCB0ZXh0OiAnSXRlbSBSZW1vdmVkISd9KTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBlbHNlIHtjb25zb2xlLmxvZygnbW9kYWwgd2FzIGRpc21pc3NlZCBieSAke3Jlc3VsdC5kaXNtaXNzfScpO31cclxuXHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICB9KVxyXG4gICAgICAgIH1cclxuICAgICAgICAvL2lmIHRoZSBwaWxsb3cgaGFzIG5vdCBhbHJlYWR5IGJlZW4gY2hlY2tlZFxyXG4gICAgICAgIGVsc2Uge1xyXG4gICAgICAgICAgc3dhbCh7XHJcbiAgICAgICAgICAgIHRpdGxlOiBcIkdob3N0QmVkIEZvdW5kYXRpb25cIixcclxuICAgICAgICAgICAgc2hvd0Nsb3NlQnV0dG9uOiB0cnVlLFxyXG4gICAgICAgICAgIC8vIGlucHV0OiAnY2hlY2tib3gnLFxyXG4gICAgICAgICAgICBodG1sOic8cD5UaGUgR2hvc3RCZWQgRm91bmRhdGlvbiBpcyA54oCdIGhpZ2gsIG1hZGUgd2l0aCAxMDAlIENhbmFkaWFuIFNwcnVjZSBXb29kIGFuZCB2ZXJ5IHN1cHBvcnRpdmUgdG8gaGVscCBpbmNyZWFzZSB5b3VyIG1hdHRyZXNz4oCZcyBsb25nZXZpdHkgYW5kIHByZXZlbnQgc2FnZ2luZy4gVGhlIGZvdW5kYXRpb24gY2FuIGVhc2lseSBiZSBhc3NlbWJsZWQgd2l0aGluIG1pbnV0ZXMuIDwvcD48cCBjbGFzcz1cInBvcHVwLXBpbGxvdy1wcmljZVwiPiQnK20uZ2V0QWNjZXNzb3J5UHJpY2UoNiwgc2l6ZU51bWJlcikrJzwvcD48cCBjbGFzcz1cInBvcHVwLXNpemVcIj5TaXplOiAnK20uZ2V0TlNpemUoc2l6ZU51bWJlcikrJzwvcD4nLFxyXG4gICAgICAgICAgICBpbnB1dFBsYWNlaG9sZGVyOiAnQWRkIEdob3N0UGlsbG93JyxcclxuICAgICAgICAgICAgaW1hZ2VVcmw6ICcvZGlzdC9pbWFnZXMvRm91bmRhdGlvbl9JbWFnZTMud2VicCcsXHJcbiAgICAgICAgICAgICAgaW1hZ2VXaWR0aDogNDAwLFxyXG4gICAgICAgICAgICAgIGltYWdlSGVpZ2h0OiAyMDAsXHJcbiAgICAgICAgICAgICAgY29uZmlybUJ1dHRvblRleHQ6IFwiQWRkIHRvIE9yZGVyXCIsXHJcbiAgICAgICAgICAgICAgaW1hZ2VBbHQ6ICdDdXN0b20gaW1hZ2UnXHJcbiAgICAgICAgICB9KS50aGVuKGZ1bmN0aW9uKHJlc3VsdCkge1xyXG4gICAgICAgICAgICBpZiAocmVzdWx0LnZhbHVlKXtcclxuICAgICAgICAgICAgICAgIGlmICghJCgnI2FkZGZvdW5kYXRpb24nKS5pcygnOmNoZWNrZWQnKSkge1xyXG4gICAgICAgICAgICAgICAgICAkKCcjYWRkZm91bmRhdGlvbicpLmNsaWNrKCk7XHJcbiAgICAgICAgICAgICAgICAgICQoJyNhZGRmb3VuZGF0aW9uJykucHJvcCgnY2hlY2tlZCcsIHRydWUpO1xyXG4gICAgICAgICAgICAgICAgICBzd2FsKHt0eXBlOiAnc3VjY2VzcycsIHRleHQ6ICdBZGRlZCBTdWNjZXNzZnVsbHkhJ30pO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgZWxzZSB7Y29uc29sZS5sb2coJ21vZGFsIHdhcyBkaXNtaXNzZWQgYnkgJHtyZXN1bHQuZGlzbWlzc30nKTt9XHJcblxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9KVxyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG5cclxuICAgICAgZWxzZSBpZiAodGFnSUQ9PVwic2hlZXRzXCIpe1xyXG4gICAgICAgIC8vaWYgdGhlIHBpbGxvdyBoYXMgYWxyZWFkeSBiZWVuIGNoZWNrZWRcclxuICAgICAgICBpZiAoICQoJyNhZGRzaGVldHMnKS5wcm9wKCdjaGVja2VkJykgKSB7XHJcbiAgICAgICAgICBzd2FsKHtcclxuICAgICAgICAgICAgdGl0bGU6IFwiR2hvc3RCZWQgU2hlZXRzXCIsXHJcbiAgICAgICAgICAgIHNob3dDbG9zZUJ1dHRvbjogdHJ1ZSxcclxuICAgICAgICAgICAvLyBpbnB1dDogJ2NoZWNrYm94JyxcclxuICAgICAgICAgICAgaHRtbDonPHA+VGhlIEdob3N0QmVkIEx1eHVyeSBTaGVldCBTZXQgY29tZXMgd2l0aCBwaWxsb3cgY2FzZXMsIHRvcCAmIGZpdHRlZCBzaGVldCAtIG1hZGUgZnJvbSBwcmVtaXVtIFN1cGltYSBDb3R0b24gYW5kIHJldm9sdXRpb25hcnkgVGVuY2VsIEZpYmVyLCB3aXRoIDUwJSBtb3JlIGFic29yYmFuY2UgdGhhbiByZWd1bGFyIGNvdHRvbiwgY29tcGxldGUgd2l0aCBhIHNpbGt5IHNtb290aCBmZWVsLjwvcD48cCBjbGFzcz1cInBvcHVwLXBpbGxvdy1wcmljZVwiPiQnK20uZ2V0QWNjZXNzb3J5UHJpY2UoMiwgc2l6ZU51bWJlcikrJzwvcD48cCBjbGFzcz1cInBvcHVwLXNpemVcIj5TaXplOiAnK20uZ2V0TlNpemUoc2l6ZU51bWJlcikrJzwvcD4nLFxyXG4gICAgICAgICAgICBpbnB1dFBsYWNlaG9sZGVyOiAnQWRkIFNoZWV0cycsXHJcbiAgICAgICAgICAgIGltYWdlVXJsOiAnL2Rpc3QvaW1hZ2VzL3RyYW5zcGFyZW50LXNoZWV0cy5wbmcnLFxyXG4gICAgICAgICAgICAgIGltYWdlV2lkdGg6IDQwMCxcclxuICAgICAgICAgICAgICBpbWFnZUhlaWdodDogMjAwLFxyXG4gICAgICAgICAgICAgIGNvbmZpcm1CdXR0b25UZXh0OiBcIlJlbW92ZSBmcm9tIE9yZGVyXCIsXHJcbiAgICAgICAgICAgICAgaW1hZ2VBbHQ6ICdDdXN0b20gaW1hZ2UnXHJcbiAgICAgICAgICB9KS50aGVuKGZ1bmN0aW9uKHJlc3VsdCkge1xyXG4gICAgICAgICAgaWYgKHJlc3VsdC52YWx1ZSl7XHJcbiAgICAgICAgICAgIGlmICgkKCcjYWRkc2hlZXRzJykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgICAgICAgICAgICAkKCcjYWRkc2hlZXRzJykuY2xpY2soKTtcclxuICAgICAgICAgICAgICAkKCcjYWRkc2hlZXRzJykucHJvcCgnY2hlY2tlZCcsIGZhbHNlKTtcclxuICAgICAgICAgICAgICBzd2FsKHt0eXBlOiAnc3VjY2VzcycsIHRleHQ6ICdJdGVtIFJlbW92ZWQhJ30pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGVsc2Uge2NvbnNvbGUubG9nKCdtb2RhbCB3YXMgZGlzbWlzc2VkIGJ5ICR7cmVzdWx0LmRpc21pc3N9Jyk7fVxyXG5cclxuICAgICAgICAgIH1cclxuICAgICAgICAgIH0pXHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vaWYgdGhlIHBpbGxvdyBoYXMgbm90IGFscmVhZHkgYmVlbiBjaGVja2VkXHJcbiAgICAgICAgZWxzZSB7XHJcbiAgICAgICAgICBzd2FsKHtcclxuICAgICAgICAgICAgdGl0bGU6IFwiR2hvc3RCZWQgU2hlZXRzXCIsXHJcbiAgICAgICAgICAgIHNob3dDbG9zZUJ1dHRvbjogdHJ1ZSxcclxuICAgICAgICAgICAvLyBpbnB1dDogJ2NoZWNrYm94JyxcclxuICAgICAgICAgICAgaHRtbDonPHA+VGhlIEdob3N0QmVkIEx1eHVyeSBTaGVldCBTZXQgY29tZXMgd2l0aCBwaWxsb3cgY2FzZXMsIHRvcCAmIGZpdHRlZCBzaGVldCAtIG1hZGUgZnJvbSBwcmVtaXVtIFN1cGltYSBDb3R0b24gYW5kIHJldm9sdXRpb25hcnkgVGVuY2VsIEZpYmVyLCB3aXRoIDUwJSBtb3JlIGFic29yYmFuY2UgdGhhbiByZWd1bGFyIGNvdHRvbiwgY29tcGxldGUgd2l0aCBhIHNpbGt5IHNtb290aCBmZWVsLjwvcD48cCBjbGFzcz1cInBvcHVwLXBpbGxvdy1wcmljZVwiPiQnK20uZ2V0QWNjZXNzb3J5UHJpY2UoMiwgc2l6ZU51bWJlcikrJzwvcD48cCBjbGFzcz1cInBvcHVwLXNpemVcIj5TaXplOiAnK20uZ2V0TlNpemUoc2l6ZU51bWJlcikrJzwvcD4nLFxyXG4gICAgICAgICAgICBpbnB1dFBsYWNlaG9sZGVyOiAnQWRkIFNoZWV0cycsXHJcbiAgICAgICAgICAgIGltYWdlVXJsOiAnL2Rpc3QvaW1hZ2VzL3RyYW5zcGFyZW50LXNoZWV0cy5wbmcnLFxyXG4gICAgICAgICAgICAgIGltYWdlV2lkdGg6IDQwMCxcclxuICAgICAgICAgICAgICBpbWFnZUhlaWdodDogMjAwLFxyXG4gICAgICAgICAgICAgIGNvbmZpcm1CdXR0b25UZXh0OiBcIkFkZCB0byBPcmRlclwiLFxyXG4gICAgICAgICAgICAgIGltYWdlQWx0OiAnQ3VzdG9tIGltYWdlJ1xyXG4gICAgICAgICAgfSkudGhlbihmdW5jdGlvbihyZXN1bHQpIHtcclxuICAgICAgICAgIGlmIChyZXN1bHQudmFsdWUpe1xyXG4gICAgICAgICAgICBpZiAoISQoJyNhZGRzaGVldHMnKS5pcygnOmNoZWNrZWQnKSkge1xyXG4gICAgICAgICAgICAgICQoJyNhZGRzaGVldHMnKS5jbGljaygpO1xyXG4gICAgICAgICAgICAgICQoJyNhZGRzaGVldHMnKS5wcm9wKCdjaGVja2VkJywgdHJ1ZSk7XHJcbiAgICAgICAgICAgICAgc3dhbCh7dHlwZTogJ3N1Y2Nlc3MnLCB0ZXh0OiAnQWRkZWQgU3VjY2Vzc2Z1bGx5ISd9KTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBlbHNlIHtjb25zb2xlLmxvZygnbW9kYWwgd2FzIGRpc21pc3NlZCBieSAke3Jlc3VsdC5kaXNtaXNzfScpO31cclxuICAgICAgICAgICB9XHJcbiAgICAgICAgICB9KVxyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG5cclxuICAgICAgZWxzZSBpZiAodGFnSUQ9PVwiYWRqdXN0YWJsZVwiKXtcclxuICAgICAgICAvL2lmIHRoZSBwaWxsb3cgaGFzIGFscmVhZHkgYmVlbiBjaGVja2VkXHJcbiAgICAgICAgaWYgKCAkKCcjYWRkYWRqdXN0YWJsZScpLnByb3AoJ2NoZWNrZWQnKSApIHtcclxuICAgICAgICAgIHN3YWwoe1xyXG4gICAgICAgICAgICB0aXRsZTogXCJHaG9zdEJlZCBBZGp1c3RhYmxlIEJhc2VcIixcclxuICAgICAgICAgICAgc2hvd0Nsb3NlQnV0dG9uOiB0cnVlLFxyXG4gICAgICAgICAgIC8vIGlucHV0OiAnY2hlY2tib3gnLFxyXG4gICAgICAgICAgICBodG1sOic8cD5Db21wbGV0ZSB3aXRoIGZ1bGwgaGVhZCBhbmQgZm9vdCBhZGp1c3RhYmlsaXR5LCB0aGUgR2hvc3RCZWQgQWRqdXN0YWJsZSBQb3dlciBCYXNlIEJlZCBGcmFtZSBwcm92aWRlcyBpbmZpbml0ZSBlcmdvbm9taWMgcG9zaXRpb25zLCB3aGlzcGVyLWxpa2UgcXVpZXQgbWFzc2FnZSB0ZWNobm9sb2d5LCB1bmRlciBiZWQgTEVEIGxpZ2h0aW5nLCBVU0IgcG9ydHMsIHdpcmVsZXNzIHJlbW90ZSBjb250cm9sIGFuZCBtb3JlLiA8L3A+PHAgY2xhc3M9XCJwb3B1cC1waWxsb3ctcHJpY2VcIj4kJyttLmdldEFjY2Vzc29yeVByaWNlKDUsIHNpemVOdW1iZXIpKyc8L3A+PHAgY2xhc3M9XCJwb3B1cC1zaXplXCI+U2l6ZTogJyttLmdldE5TaXplKHNpemVOdW1iZXIpKyc8L3A+JyxcclxuICAgICAgICAgICAgaW5wdXRQbGFjZWhvbGRlcjogJ0FkZCBBZGp1c3RhYmxlIEJhc2UnLFxyXG4gICAgICAgICAgICBpbWFnZVVybDogJy9kaXN0L2ltYWdlcy9tYWluX2FkanVzdGFibGUucG5nJyxcclxuICAgICAgICAgICAgICBpbWFnZVdpZHRoOiA0MDAsXHJcbiAgICAgICAgICAgICAgaW1hZ2VIZWlnaHQ6IDIwMCxcclxuICAgICAgICAgICAgICBjb25maXJtQnV0dG9uVGV4dDogXCJSZW1vdmUgZnJvbSBPcmRlclwiLFxyXG4gICAgICAgICAgICAgIGltYWdlQWx0OiAnQ3VzdG9tIGltYWdlJ1xyXG4gICAgICAgICAgfSkudGhlbihmdW5jdGlvbihyZXN1bHQpIHtcclxuICAgICAgICAgICAgdmFyIHZhbHVlID0gICQoXCIjc3dhbC1hZGp1c3RhYmxlXCIpLmF0dHIoJ3ZhbHVlJyk7XHJcbiAgICAgICAgICAgIGlmICghJCgnI3N3YWwtYWRqdXN0YWJsZScpLmlzKCc6Y2hlY2tlZCcpKXt2YWx1ZSA9IGNoYW5nZVZhbHVlKHZhbHVlKTt9XHJcblxyXG4gICAgICAgICAgaWYgKHJlc3VsdC52YWx1ZSl7XHJcbiAgICAgICAgICAgIGlmICgkKCcjYWRkYWRqdXN0YWJsZScpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICAgICAgICAgJCgnI2FkZGFkanVzdGFibGUnKS5jbGljaygpO1xyXG4gICAgICAgICAgICAgICQoJyNhZGRhZGp1c3RhYmxlJykucHJvcCgnY2hlY2tlZCcsIGZhbHNlKTtcclxuICAgICAgICAgICAgICBzd2FsKHt0eXBlOiAnc3VjY2VzcycsIHRleHQ6ICdJdGVtIFJlbW92ZWQhJ30pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGVsc2Uge2NvbnNvbGUubG9nKCdtb2RhbCB3YXMgZGlzbWlzc2VkIGJ5ICR7cmVzdWx0LmRpc21pc3N9Jyk7fVxyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgfSlcclxuICAgICAgICB9XHJcbiAgICAgICAgLy9pZiB0aGUgcGlsbG93IGhhcyBub3QgYWxyZWFkeSBiZWVuIGNoZWNrZWRcclxuICAgICAgICBlbHNlIHtcclxuICAgICAgICAgIHN3YWwoe1xyXG4gICAgICAgICAgICB0aXRsZTogXCJHaG9zdEJlZCBBZGp1c3RhYmxlIEJhc2VcIixcclxuICAgICAgICAgICAgc2hvd0Nsb3NlQnV0dG9uOiB0cnVlLFxyXG4gICAgICAgICAgIC8vIGlucHV0OiAnY2hlY2tib3gnLFxyXG4gICAgICAgICAgICBodG1sOic8cD5Db21wbGV0ZSB3aXRoIGZ1bGwgaGVhZCBhbmQgZm9vdCBhZGp1c3RhYmlsaXR5LCB0aGUgR2hvc3RCZWQgQWRqdXN0YWJsZSBQb3dlciBCYXNlIEJlZCBGcmFtZSBwcm92aWRlcyBpbmZpbml0ZSBlcmdvbm9taWMgcG9zaXRpb25zLCB3aGlzcGVyLWxpa2UgcXVpZXQgbWFzc2FnZSB0ZWNobm9sb2d5LCB1bmRlciBiZWQgTEVEIGxpZ2h0aW5nLCBVU0IgcG9ydHMsIHdpcmVsZXNzIHJlbW90ZSBjb250cm9sIGFuZCBtb3JlLiA8L3A+PHAgY2xhc3M9XCJwb3B1cC1waWxsb3ctcHJpY2VcIj4kJyttLmdldEFjY2Vzc29yeVByaWNlKDUsIHNpemVOdW1iZXIpKyc8L3A+PHAgY2xhc3M9XCJwb3B1cC1zaXplXCI+U2l6ZTogJyttLmdldE5TaXplKHNpemVOdW1iZXIpKyc8L3A+JyxcclxuICAgICAgICAgICAgaW5wdXRQbGFjZWhvbGRlcjogJ0FkZCBBZGp1c3RhYmxlIEJhc2UnLFxyXG4gICAgICAgICAgICBpbWFnZVVybDogJy9kaXN0L2ltYWdlcy9tYWluX2FkanVzdGFibGUucG5nJyxcclxuICAgICAgICAgICAgICBpbWFnZVdpZHRoOiA0MDAsXHJcbiAgICAgICAgICAgICAgaW1hZ2VIZWlnaHQ6IDIwMCxcclxuICAgICAgICAgICAgICBjb25maXJtQnV0dG9uVGV4dDogXCJBZGQgdG8gT3JkZXJcIixcclxuICAgICAgICAgICAgICBpbWFnZUFsdDogJ0N1c3RvbSBpbWFnZSdcclxuICAgICAgICAgIH0pLnRoZW4oZnVuY3Rpb24ocmVzdWx0KSB7XHJcbiAgICAgICAgICBpZiAocmVzdWx0LnZhbHVlKXtcclxuICAgICAgICAgICAgaWYgKCEkKCcjYWRkYWRqdXN0YWJsZScpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICAgICAgICAgJCgnI2FkZGFkanVzdGFibGUnKS5jbGljaygpO1xyXG4gICAgICAgICAgICAgICQoJyNhZGRhZGp1c3RhYmxlJykucHJvcCgnY2hlY2tlZCcsIHRydWUpO1xyXG4gICAgICAgICAgICAgIHN3YWwoe3R5cGU6ICdzdWNjZXNzJywgdGV4dDogJ0FkZGVkIFN1Y2Nlc3NmdWxseSEnfSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgZWxzZSB7Y29uc29sZS5sb2coJ21vZGFsIHdhcyBkaXNtaXNzZWQgYnkgJHtyZXN1bHQuZGlzbWlzc30nKTt9XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICB9KVxyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG5cclxuICAgICAgZWxzZSBpZiAodGFnSUQ9PVwicHJvdGVjdG9yXCIpe1xyXG4gICAgICAgIC8vaWYgdGhlIHBpbGxvdyBoYXMgYWxyZWFkeSBiZWVuIGNoZWNrZWRcclxuICAgICAgICBpZiAoICQoJyNhZGRwcm90ZWN0b3InKS5wcm9wKCdjaGVja2VkJykgKSB7XHJcbiAgICAgICAgICBzd2FsKHtcclxuICAgICAgICAgICAgdGl0bGU6IFwiR2hvc3RCZWQgUHJvdGVjdG9yXCIsXHJcbiAgICAgICAgICAgIHNob3dDbG9zZUJ1dHRvbjogdHJ1ZSxcclxuICAgICAgICAgICAvLyBpbnB1dDogJ2NoZWNrYm94JyxcclxuICAgICAgICAgICAgaHRtbDonPHA+VGhlIEdob3N0QmVkIE1hdHRyZXNzIFByb3RlY3RvciBpcyAxMDAlIHdhdGVycHJvb2Ygd2l0aCBjb29saW5nIGZlYXR1cmVzIHRvIGtlZXAgeW91IGNvbWZvcnRhYmxlIHRocm91Z2hvdXQgdGhlIG5pZ2h0LiBUaGUgcHJvdGVjdG9yIG9mZmVycyBwcmVtaXVtIHByb3RlY3Rpb24sIGhlbHBpbmcgeW91ciBtYXR0cmVzcyBzdGF5IGNsZWFuIGFuZCBkcnkuPC9wPjxwIGNsYXNzPVwicG9wdXAtcGlsbG93LXByaWNlXCI+JCcrbS5nZXRBY2Nlc3NvcnlQcmljZSg0LCBzaXplTnVtYmVyKSsnPC9wPjxwIGNsYXNzPVwicG9wdXAtc2l6ZVwiPlNpemU6ICcrbS5nZXROU2l6ZShzaXplTnVtYmVyKSsnPC9wPicsXHJcbiAgICAgICAgICAgIGlucHV0UGxhY2Vob2xkZXI6ICdBZGQgUHJvdGVjdG9yJyxcclxuICAgICAgICAgICAgaW1hZ2VVcmw6ICcvZGlzdC9pbWFnZXMvdHJhbnNwYXJlbnQtcHJvdGVjdG9yLXNldC5wbmcnLFxyXG4gICAgICAgICAgICAgIGltYWdlV2lkdGg6IDQwMCxcclxuICAgICAgICAgICAgICBpbWFnZUhlaWdodDogMjAwLFxyXG4gICAgICAgICAgICAgIGNvbmZpcm1CdXR0b25UZXh0OiBcIlJlbW92ZSBmcm9tIE9yZGVyXCIsXHJcbiAgICAgICAgICAgICAgaW1hZ2VBbHQ6ICdDdXN0b20gaW1hZ2UnXHJcbiAgICAgICAgICB9KS50aGVuKGZ1bmN0aW9uKHJlc3VsdCkge1xyXG4gICAgICAgICAgaWYgKHJlc3VsdC52YWx1ZSl7XHJcbiAgICAgICAgICAgIGlmICgkKCcjYWRkcHJvdGVjdG9yJykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgICAgICAgICAgICAkKCcjYWRkcHJvdGVjdG9yJykuY2xpY2soKTtcclxuICAgICAgICAgICAgICAkKCcjYWRkcHJvdGVjdG9yJykucHJvcCgnY2hlY2tlZCcsIGZhbHNlKTtcclxuICAgICAgICAgICAgICBzd2FsKHt0eXBlOiAnc3VjY2VzcycsIHRleHQ6ICdJdGVtIFJlbW92ZWQhJ30pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGVsc2Uge2NvbnNvbGUubG9nKCdtb2RhbCB3YXMgZGlzbWlzc2VkIGJ5ICR7cmVzdWx0LmRpc21pc3N9Jyk7fVxyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgfSlcclxuICAgICAgICB9XHJcbiAgICAgICAgLy9pZiB0aGUgcGlsbG93IGhhcyBub3QgYWxyZWFkeSBiZWVuIGNoZWNrZWRcclxuICAgICAgICBlbHNlIHtcclxuICAgICAgICAgIHN3YWwoe1xyXG4gICAgICAgICAgICB0aXRsZTogXCJHaG9zdEJlZCBQcm90ZWN0b3JcIixcclxuICAgICAgICAgICAgc2hvd0Nsb3NlQnV0dG9uOiB0cnVlLFxyXG4gICAgICAgICAgIC8vIGlucHV0OiAnY2hlY2tib3gnLFxyXG4gICAgICAgICAgICBodG1sOic8cD5UaGUgR2hvc3RCZWQgTWF0dHJlc3MgUHJvdGVjdG9yIGlzIDEwMCUgd2F0ZXJwcm9vZiB3aXRoIGNvb2xpbmcgZmVhdHVyZXMgdG8ga2VlcCB5b3UgY29tZm9ydGFibGUgdGhyb3VnaG91dCB0aGUgbmlnaHQuIFRoZSBwcm90ZWN0b3Igb2ZmZXJzIHByZW1pdW0gcHJvdGVjdGlvbiwgaGVscGluZyB5b3VyIG1hdHRyZXNzIHN0YXkgY2xlYW4gYW5kIGRyeS48L3A+PHAgY2xhc3M9XCJwb3B1cC1waWxsb3ctcHJpY2VcIj4kJyttLmdldEFjY2Vzc29yeVByaWNlKDQsIHNpemVOdW1iZXIpKyc8L3A+PHAgY2xhc3M9XCJwb3B1cC1zaXplXCI+U2l6ZTogJyttLmdldE5TaXplKHNpemVOdW1iZXIpKyc8L3A+JyxcclxuICAgICAgICAgICAgaW5wdXRQbGFjZWhvbGRlcjogJ0FkZCBQcm90ZWN0b3InLFxyXG4gICAgICAgICAgICBpbWFnZVVybDogJy9kaXN0L2ltYWdlcy90cmFuc3BhcmVudC1wcm90ZWN0b3Itc2V0LnBuZycsXHJcbiAgICAgICAgICAgICAgaW1hZ2VXaWR0aDogNDAwLFxyXG4gICAgICAgICAgICAgIGltYWdlSGVpZ2h0OiAyMDAsXHJcbiAgICAgICAgICAgICAgY29uZmlybUJ1dHRvblRleHQ6IFwiQWRkIHRvIE9yZGVyXCIsXHJcbiAgICAgICAgICAgICAgaW1hZ2VBbHQ6ICdDdXN0b20gaW1hZ2UnXHJcbiAgICAgICAgICB9KS50aGVuKGZ1bmN0aW9uKHJlc3VsdCkge1xyXG4gICAgICAgICAgaWYgKHJlc3VsdC52YWx1ZSl7XHJcbiAgICAgICAgICAgIGlmICghJCgnI2FkZHByb3RlY3RvcicpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICAgICAgICAgJCgnI2FkZHByb3RlY3RvcicpLmNsaWNrKCk7XHJcbiAgICAgICAgICAgICAgJCgnI2FkZHByb3RlY3RvcicpLnByb3AoJ2NoZWNrZWQnLCB0cnVlKTtcclxuICAgICAgICAgICAgICBzd2FsKHt0eXBlOiAnc3VjY2VzcycsIHRleHQ6ICdBZGRlZCBTdWNjZXNzZnVsbHkhJ30pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGVsc2Uge2NvbnNvbGUubG9nKCdtb2RhbCB3YXMgZGlzbWlzc2VkIGJ5ICR7cmVzdWx0LmRpc21pc3N9Jyk7fVxyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgfSlcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuICAgIH0pO1xyXG5cclxuXHJcblxyXG4gICAgJCgnLm9wdGlvbnMnKS5jbGljayhmdW5jdGlvbigpe1xyXG4gICAgICAgIGlmKCEkKHRoaXMpLmlzKCc6Y2hlY2tlZCcpKSB7XHJcbiAgICAgICAgICAgICBpZiAodGhpcy5pZD09XCJhZGRwaWxsb3dcIilcclxuICAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgIFx0JCgnI3N3YWwtcGlsbG93JykucHJvcCgnY2hlY2tlZCcsIGZhbHNlKTtcclxuICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgIGVsc2UgaWYgKHRoaXMuaWQ9PVwiYWRkZm91bmRhdGlvblwiKVxyXG4gICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgXHQkKCcjc3dhbC1mb3VuZGF0aW9uJykucHJvcCgnY2hlY2tlZCcsIGZhbHNlKTtcclxuICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgIGVsc2UgaWYgKHRoaXMuaWQ9PVwiYWRkc2hlZXRzXCIpXHJcbiAgICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICBcdCQoJyNzd2FsLXNoZWV0cycpLnByb3AoJ2NoZWNrZWQnLCBmYWxzZSk7XHJcbiAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICBlbHNlIGlmICh0aGlzLmlkPT1cImFkZHByb3RlY3RvclwiKVxyXG4gICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgXHQkKCcjc3dhbC1wcm90ZWN0b3InKS5wcm9wKCdjaGVja2VkJywgZmFsc2UpO1xyXG4gICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIGlmKCQodGhpcykuaXMoJzpjaGVja2VkJykpIHtcclxuICAgICAgICAgICAgIGlmICh0aGlzLmlkPT1cImFkZHBpbGxvd1wiKVxyXG4gICAgICAgICAgICAge1xyXG4gICAgXHRcdFx0ICAgICAgICAkKCcjc3dhbC1waWxsb3cnKS5wcm9wKCdjaGVja2VkJywgdHJ1ZSk7XHJcbiAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICBlbHNlIGlmICh0aGlzLmlkPT1cImFkZGZvdW5kYXRpb25cIilcclxuICAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgIFx0ICQoJyNzd2FsLWZvdW5kYXRpb24nKS5wcm9wKCdjaGVja2VkJywgdHJ1ZSk7XHJcbiAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICBlbHNlIGlmICh0aGlzLmlkPT1cImFkZHNoZWV0c1wiKVxyXG4gICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgXHQgICQoJyNzd2FsLXNoZWV0cycpLnByb3AoJ2NoZWNrZWQnLCB0cnVlKTtcclxuICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgIGVsc2UgaWYgKHRoaXMuaWQ9PVwiYWRkcHJvdGVjdG9yXCIpXHJcbiAgICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICBcdCAgICAkKCcjc3dhbC1wcm90ZWN0b3InKS5wcm9wKCdjaGVja2VkJywgdHJ1ZSk7XHJcbiAgICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfSk7XHJcblxyXG5cclxuICAgICAgICAgICAgJCgnLnN3YWwyLWlucHV0JykuY2hhbmdlKGZ1bmN0aW9uKCkge1xyXG4gICAgICAgICAgICAgIGlmICghJCh0aGlzKS5pcygnOmNoZWNrZWQnKSAmJiAkKCcuc3dhbDItY29uZmlybScpLmh0bWwoKSA9PSAnQWRkZWQgdG8gT3JkZXInKXtcclxuICAgICAgICAgICAgICAgICQoJy5zd2FsMi1jb25maXJtJykuaW5uZXJIVE1MKCdSZW1vdmUgZnJvbSBPcmRlcicpO1xyXG4gICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICBlbHNlIGlmICgkKHRoaXMpLmlzKCc6Y2hlY2tlZCcpICYmICQoJy5zd2FsMi1jb25maXJtJykuaHRtbCgpID09ICdSZW1vdmUgZnJvbSBPcmRlcicpe1xyXG4gICAgICAgICAgICAgICAgJCgnLnN3YWwyLWNvbmZpcm0nKS5pbm5lckhUTUwoJ0FkZGVkIHRvIE9yZGVyJyk7XHJcbiAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgIC8vb24gY2xpY2sgb2YgdGhlIHVuZGVybGluZWQgbGluayB0byBzaG93IHRoZSBwb3B1cFxyXG4gICAgICAgICAgICAvL3dpbGwgZWl0aGVyIGxvYWQgd2l0aHQgaGUgY2hlY2tib3ggY2hlY2tlZCBvciB1bmNoZWNrZWQgZGVwZW5kaW5nIGlmIHRoZSBpdG1lIGhhcyBhbHJlYWR5IGJlZW4gYWRkZWQgb3Igbm90XHJcblxyXG59KTtcclxuIl0sInNvdXJjZVJvb3QiOiIifQ==