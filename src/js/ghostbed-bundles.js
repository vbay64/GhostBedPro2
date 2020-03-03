/* $(".select-bed-wrap #warranty-label a").click(function() {
  var parent = $(this).parent(".select-bed");
  var parentName = $(parent).attr("class") ;
if ( $('.'+parent+' #warranty').prop('checked') ) {
        swal({
          title: "Add a Full 3-Year Extended Warranty",
          showCloseButton: true,
          html:'<p style="font-weight:400;">Every GhostBed Adjustable Power Base comes standard with full one year service repair coverage through its limited warranty (Parts, Labor & Freight).<br><br>For added protection, “<b>add an extended warranty</b>”, which provides <b><u>an additional 3 years of service</u></b> for your GhostBed Adjustable Power Base, fully covering repairing parts, labor and freight expenses.<br><br><span id="w-price">$379</span> <span id="w-price-disc">$149</span></p>',
          inputPlaceholder: 'Add a Full 3-Year Extended Warranty',
          confirmButtonText: "Remove from Order",
         // imageAlt: 'Custom image'
        }).then(function(result) {
            if (result.value){
                if ($('.'+parent+' #warranty').is(':checked')) {
                      $('.'+parent+' #warranty').click();
                      $('.'+parent+' #warranty').prop('checked', false);
                      swal({type: 'success', text: 'Item Removed!'});
                }
                else {console.log('modal was dismissed by ${result.dismiss}');}
            }
        })
    }
    //if has not already been checked
    else {
        swal({
            title: "Add a Full 3-Year Extended Warranty",
          showCloseButton: true,
         // input: 'checkbox',
          html:'<p style="font-weight:400;">Every GhostBed Adjustable Power Base comes standard with full one year service repair coverage through its limited warranty (Parts, Labor & Freight).<br><br>For added protection, “<b>add an extended warranty</b>”, which provides <b><u>an additional 3 years of service</u></b> for your GhostBed Adjustable Power Base, fully covering repairing parts, labor and freight expenses.<br><br><span id="w-price">$379</span> <span id="w-price-disc">$149</span></p>',
          inputPlaceholder: 'Add a Full 3-Year Extended Warranty',
          confirmButtonText: "Add to Order",
         // imageAlt: 'Custom image'
        }).then(function(result) {
            if (result.value){
                  if (!$('.'+parent+' #warranty').is(':checked')) {
                      $('.'+parent+' #warranty').click();
                      $('.'+parent+' #warranty').prop('checked', true);
                      swal({type: 'success', text: 'Added Successfully!'});
                  }

            else {console.log('modal was dismissed by ${result.dismiss}');}
        }
        })
    }

}); */


//luxe + adjustable
var totalPrice1 = '';
var totalPrice2 = '';
var totalPrice3 = '';
var totalPrice4 = '';

var warrantyID_twin = 184;
var warrantyID_queen = 178;

var warrantyPrice = 149 ;

//public variable
var exWarranty = '';

var exWarranty1 = '';
var exWarranty2 = '';
var exWarranty3 = '';



$(".extended-warranty").on("click", function(){
  //get parent
  var parentObj = $(this).closest('form[class="desktop-form"]');
  var parentObjID = $(this).closest('form[class="desktop-form"]').attr("id");

  //the prices, just numbers, to update
  var dprice = $(parentObj).closest(".block_").find(".dprice_").html().match(/\d/g);
  var dpriceOld = $(parentObj).closest(".block_").find(".dprice-line-thru").html().match(/\d/g);
  var change = $(parentObj).closest(".block_").find(".change").html().match(/\d/g);

  //check if this clicked warranty box is now checked or unchecked
  //if this IS checked, then:
    if ( $(this).is(':checked') )
    {
      //get bundle size that is currently selected thru the parent object
      var size = $(parentObj).find(".mattress-size-selection").val() ;
      if (size.indexOf("spltmat") != -1 || size.indexOf("kngmat") != -1 || size.indexOf("qnnmat") != -1 ){
        exWarranty = warrantyID_queen ;
        console.log("QUEEN") ;
      }
      else if (size.indexOf("xlmat") != -1){
        exWarranty = warrantyID_twin ;
        console.log("TWIN") ;
      }

      console.log("this is the warranty id:   " + exWarranty) ;

      console.log("this is the selected size of this block:   " + size) ;
      //check which bundle it is
      if (parentObjID == "adjustable_base_combo"){exWarranty1 = exWarranty ; }
      else if (parentObjID == "head_to_toe_bundle"){exWarranty2 = exWarranty ; }
      else if (parentObjID == "ghostbed_comfort_bundle"){exWarranty3 = exWarranty ; }

console.log("this is the warranty price:   " + warrantyPrice) ;

    }
    //if it is NOT CHECKED then:
    else
    {

    }
});

function updateCheckbox (obj){
  $(obj).trigger('click'); //uncheck
  $(obj).trigger('click'); //recheck again
}


$('#adjustable_base_combo').on("click change", function() {

  var new_price = 0;
  var mattress_size = "";
  var discount_amount = "";
  var included_items = "";
  var included_items_2 = "";
  var bundle_id = "";
  var coupon = '';
  var original_price = 0;
  var discount = 0;


  //choose bundle sizes
  if ($('.mattress-size-la').val() == 'xlmat') {
    original_price = 2349; // original price
    mattress_size = "twin xl size";
    included_items = "GhostBed Luxe Twin XL Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "499.50";
    discount = 499;
    bundle_id = 249; // bundle product


    coupon = ""; // coupon code
    $("#luxe-or-flexs").attr("srcset", "https://ghostbed.imgix.net/ghostbed/The_luxe_adjustable_base_combo_v2.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex").attr("src", "https://ghostbed.imgix.net/ghostbed/The_luxe_adjustable_base_combo_v2.jpg?w=1000&auto=format%2Ccompress");

  } else if ($('.mattress-size-la').val() == 'qnnmat') {
    original_price = 2774; // original price
    mattress_size = "queen size";
    included_items = "GhostBed Luxe Queen Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$600";
    discount = 600;
    bundle_id = 251; // bundle product


    coupon = "LTLAQUEEN"; // coupon code
    $("#luxe-or-flexs").attr("srcset", "https://ghostbed.imgix.net/ghostbed/The_luxe_adjustable_base_combo_v2.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex").attr("src", "https://ghostbed.imgix.net/ghostbed/The_luxe_adjustable_base_combo_v2.jpg?w=1000&auto=format%2Ccompress");

  } else if ($('.mattress-size-la').val() == 'kngmat') {
    original_price = 3883;
    mattress_size = "king size";
    included_items = "GhostBed Luxe King Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$999";
    discount = 999;
    bundle_id = 253; // bundle product


    coupon = "LTLAKING"; // coupon code
    $("#luxe-or-flexs").attr("srcset", "https://ghostbed.imgix.net/ghostbed/The_luxe_adjustable_base_combo_v2.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex").attr("src", "https://ghostbed.imgix.net/ghostbed/The_luxe_adjustable_base_combo_v2.jpg?w=1000&auto=format%2Ccompress");

  } else if ($('.mattress-size-la').val() == 'spltking') {
    original_price = 4698;
    mattress_size = "split king size";
    included_items = "2 GhostBed Luxe Twin XL Mattresses";
    included_items_2 = "2 Twin XL matching fully adjustable, wireless remote-controlled bed base";
    discount_amount = "$999";
    discount = 999;
    bundle_id = 254; // bundle product


    coupon = "LTLASPLITKING"; // coupon code
    $("#luxe-or-flexs").attr("srcset", "https://ghostbed.imgix.net/ghostbed/The_luxe_adjustable_base_combo_v2.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex").attr("src", "https://ghostbed.imgix.net/ghostbed/The_luxe_adjustable_base_combo_v2.jpg?w=1000&auto=format%2Ccompress");

    //here starts the flex options
  } else if ($('.mattress-size-la').val() == 'xlmat-flex') {
    original_price = 2249; // original price
    mattress_size = "twin xl size";
    included_items = "GhostBed Flex Twin XL Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$499.50";
    discount = 499;
    bundle_id = 255; // bundle product


    coupon = "LTFATWINXL"; // coupon code
    $("#luxe-or-flexs").attr("srcset", "https://ghostbed.imgix.net/ghostbed/Flex-Hero-Images-v3.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex").attr("src", "https://ghostbed.imgix.net/ghostbed/Flex-Hero-Images-v3.jpg?w=1000&auto=format%2Ccompress");

  } else if ($('.mattress-size-la').val() == 'qnnmat-flex') {
    original_price = 2684; // original price
    mattress_size = "queen size";
    included_items = "GhostBed Flex Queen Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$600";
    discount = 600;
    bundle_id = 257; // bundle product


    coupon = "LTFAQUEEN"; // coupon code
    $("#luxe-or-flexs").attr("srcset", "https://ghostbed.imgix.net/ghostbed/Flex-Hero-Images-v3.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex").attr("src", "https://ghostbed.imgix.net/ghostbed/Flex-Hero-Images-v3.jpg?w=1000&auto=format%2Ccompress");

  } else if ($('.mattress-size-la').val() == 'kngmat-flex') {
    original_price = 3783;
    mattress_size = "king size";
    included_items = "GhostBed Flex King Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$999";
    discount = 999;
    bundle_id = 258; // bundle product


    coupon = "LTFAKING"; // coupon code
    $("#luxe-or-flexs").attr("srcset", "https://ghostbed.imgix.net/ghostbed/Flex-Hero-Images-v3.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex").attr("src", "https://ghostbed.imgix.net/ghostbed/Flex-Hero-Images-v3.jpg?w=1000&auto=format%2Ccompress");

  } else if ($('.mattress-size-la').val() == 'spltking-flex') {
    original_price = 4498;
    mattress_size = "split king size";
    included_items = "2 GhostBed Flex Twin XL Mattresses";
    included_items_2 = "2 Twin XL matching fully adjustable, wireless remote-controlled bed base";
    discount_amount = "$999";
    discount = 999;
    bundle_id = 259; // bundle product


    coupon = "LTFASPLITKING"; // coupon code
    $("#luxe-or-flexs").attr("srcset", "https://ghostbed.imgix.net/ghostbed/Flex-Hero-Images-v3.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex").attr("src", "https://ghostbed.imgix.net/ghostbed/Flex-Hero-Images-v3.jpg?w=1000&auto=format%2Ccompress");

    //here starts the Matrix options
  } else if ($('.mattress-size-la').val() == 'xlmat-matrix') {
    original_price = 2749; // original price
    mattress_size = "twin xl size";
    included_items = "GhostBed 3D Matrix Twin XL Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$499";
    discount = 499;
    bundle_id = 96409; // bundle product
    coupon = "LTMATWINXL"; // coupon code
    $("#luxe-or-flex").attr("src", "https://ghostbed.imgix.net/ghostbed/3d-matrix-on-adjustable__with-blue-bg.jpg?fm=pjpg&ixlib=php-1.2.1");

  } else if ($('.mattress-size-la').val() == 'qnnmat-matrix') {
    original_price = 3694; // original price
    mattress_size = "queen size";
    included_items = "GhostBed 3D Matrix Queen Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$600";
    discount = 600;
    bundle_id = 96413; // bundle product
    coupon = "LTMAQUEEN"; // coupon code
    $("#luxe-or-flex").attr("src", "https://ghostbed.imgix.net/ghostbed/3d-matrix-on-adjustable__with-blue-bg.jpg?fm=pjpg&ixlib=php-1.2.1");
  } else if ($('.mattress-size-la').val() == 'kngmat-matrix') {
    original_price = 4993;
    mattress_size = "king size";
    included_items = "GhostBed 3D Matrix King Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$999";
    discount = 999;
    bundle_id = 96414; // bundle product
    coupon = "LTMAKING"; // coupon code
    $("#luxe-or-flex").attr("src", "https://ghostbed.imgix.net/ghostbed/3d-matrix-on-adjustable__with-blue-bg.jpg?fm=pjpg&ixlib=php-1.2.1");

  } else if ($('.mattress-size-la').val() == 'spltking-matrix') {
    original_price = 5498;
    mattress_size = "split king size";
    included_items = "2 GhostBed 3D Matrix Twin XL Mattresses";
    included_items_2 = "2 Twin XL matching fully adjustable, wireless remote-controlled bed base";
    discount_amount = "$999";
    discount = 999;
    bundle_id = 96415; // bundle product
    coupon = "LTMASPLITKING"; // coupon code

    $("#luxe-or-flex").attr("src", "https://ghostbed.imgix.net/ghostbed/3d-matrix-on-adjustable__with-blue-bg.jpg?fm=pjpg&ixlib=php-1.2.1");
  }

  //var id = $(this).attr('id') ;
/*  if ( $(this).find(".extended-warranty").is(':checked') ){
    //check through all the sizes
    var size = $(this).find(".mattress-size-selection").val() ;
    if (size.indexOf("splt") || size.indexOf("kng") || size.indexOf("qnn") ){

    }
    else if size.indexOf("splt"){

    }
    original_price += 149 ;
  }*/

  if ( $(this).find(".extended-warranty").is(':checked') ){
    updateCheckbox ($(this).find(".extended-warranty")) ;
    original_price += 149 ;
  }

  new_price = original_price - discount;
  totalPrice1 = new_price;

  discount_amount = "$" + discount;

  var dprice = document.getElementById('dprice_1');
  dprice.innerHTML = "$" + new_price;

  var ogprice = document.getElementById('ogprice_1');
  var ogchange = document.getElementById('ogchange_1');
  ogprice.innerHTML = "$" + original_price;
  ogchange.innerHTML = "($" + (original_price - new_price) + " OFF)";

  //var dsize = document.getElementById('dsize1');
  // dsize.innerHTML = mattress_size;

  var includegroup = document.getElementById('top-line-p-la');
  includegroup.innerHTML = included_items;

  var includegroup_2 = document.getElementById('top-line-p-la_2');
  includegroup_2.innerHTML = included_items_2;

  // var discrate = document.getElementById('discrate1');
  // discrate.innerHTML = discount_amount;

  var linksContainer = document.getElementById("linksContainer_1");
  linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + bundle_id + "," + exWarranty1 + "&apply_coupon=" + coupon + "\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Buy Now</span></a>";
  affirmUpdate1();
});


function affirmUpdate1() {
  $("#affirm-as-low-as-1").attr("data-amount", totalPrice1 + "00");
  affirm.ui.refresh();
}

//The Head-to-Toe Luxe Bundle
$('#head_to_toe_bundle').on("click change", function() {
  var new_price = 2898;
  var ogdiff = "";
  var mattress_size = "";
  var discount_amount = "$350";
  var included_items = "";
  var included_items_2 = "";
  var bundle_id = "";
  var coupon = '';
  var optaddon = '';
  var discount = '';


  //choose bundle sizes
  if ($('.mattress-size-httb').val() == 'xlmat') {
    original_price = 2574; // original price
    mattress_size = "twin xl size";
    included_items = "GhostBed Luxe Twin XL Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "1 Cooling GhostPillows";
    discount = 440;

    bundle_id = 239; // bundle product
    //

    coupon = "luxebundlexl"; // coupon code
    $("#luxe-or-flex2s").attr("srcset", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle-1.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex2").attr("src", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle-1.jpg?w=1000&auto=format%2Ccompress");

  } else if ($('.mattress-size-httb').val() == 'qnnmat') {
    original_price = 3129; // original price
    mattress_size = "queen size";
    included_items = "GhostBed Luxe Queen Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount = 625;

    bundle_id = 241; // bundle product
    //

    coupon = "luxebundleqn"; // coupon code
    $("#luxe-or-flex2s").attr("srcset", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle-1.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex2").attr("src", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle-1.jpg?w=1000&auto=format%2Ccompress");

  } else if ($('.mattress-size-httb').val() == 'kngmat') {
    original_price = 4288;
    mattress_size = "king size";
    included_items = "GhostBed Luxe King Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount = 880;

    bundle_id = 242; // bundle product
    //

    coupon = "luxebundlekg"; // coupon code
    $("#luxe-or-flex2s").attr("srcset", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle-1.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex2").attr("src", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle-1.jpg?w=1000&auto=format%2Ccompress");

  } else if ($('.mattress-size-httb').val() == 'spltking') {
    original_price = 5103;
    mattress_size = "split king size";
    included_items = "2 GhostBed Luxe Twin XL Mattresses";
    included_items_2 = "2 Twin XL fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount = 930;

    bundle_id = 243; // bundle product
    //
    coupon = "luxebundlesk"; // coupon code
    $("#luxe-or-flex2s").attr("srcset", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle-1.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex2").attr("src", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle-1.jpg?w=1000&auto=format%2Ccompress");

  }
  //flex options
  else if ($('.mattress-size-httb').val() == 'xlmat-flex') {
    original_price = 2474; // original price
    mattress_size = "twin xl size";
    included_items = "GhostBed Flex Twin XL Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "1 Cooling GhostPillows";
    discount = 440;

    bundle_id = 244; // bundle product
    //

    coupon = "flexbundlexl"; // coupon code
    $("#luxe-or-flex2s").attr("srcset", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex2").attr("src", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle.jpg?w=1000&auto=format%2Ccompress");

  } else if ($('.mattress-size-httb').val() == 'qnnmat-flex') {
    original_price = 3039; // original price
    discount = 625;
    mattress_size = "queen size";
    included_items = "GhostBed Flex Queen Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";

    bundle_id = 246; // bundle product
    //

    coupon = "flexbundleqn"; // coupon code
    $("#luxe-or-flex2s").attr("srcset", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex2").attr("src", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle.jpg?w=1000&auto=format%2Ccompress");

  } else if ($('.mattress-size-httb').val() == 'kngmat-flex') {
    original_price = 4188;
    mattress_size = "king size";
    included_items = "GhostBed Flex King Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount = 880;

    bundle_id = 247; // bundle product
    //

    coupon = "flexbundlekg"; // coupon code
    $("#luxe-or-flex2s").attr("srcset", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex2").attr("src", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle.jpg?w=1000&auto=format%2Ccompress");

  } else if ($('.mattress-size-httb').val() == 'spltking-flex') {
    discount = 930;
    original_price = 4903;
    mattress_size = "split king size";
    included_items = "2 GhostBed Flex Twin XL Mattresses";
    included_items_2 = "2 Twin XL fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";

    bundle_id = 248; // bundle product
    //

    coupon = "flexbundlesk"; // coupon code
    $("#luxe-or-flex2s").attr("srcset", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle.jpg?w=1000&auto=format%2Ccompress");
    $("#luxe-or-flex2").attr("src", "https://ghostbed.imgix.net/ghostbed/luxe-head-to-toe-ghostbed-bundle.jpg?w=1000&auto=format%2Ccompress");

  }
  //Matrix options
  else if ($('.mattress-size-httb').val() == 'xlmat-matrix') {
    original_price = 2974; // original price
    mattress_size = "twin xl size";
    included_items = "GhostBed 3D Matrix Twin XL Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "1 Cooling GhostPillows";
    discount = 440;

    bundle_id = 96425; // bundle product
    //

    coupon = "MATRIXBUNDLEXL"; // coupon code
    $("#luxe-or-flex2").attr("src", "https://ghostbed.imgix.net/ghostbed/3d-matrix-on-adjustable__with-blue-bg.jpg?fm=pjpg&ixlib=php-1.2.1");

  } else if ($('.mattress-size-httb').val() == 'qnnmat-matrix') {
    original_price = 4049; // original price
    discount = 625;
    mattress_size = "queen size";
    included_items = "GhostBed 3D Matrix Queen Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";

    bundle_id = 96430; // bundle product
    //

    coupon = "MATRIXBUNDLEQN"; // coupon code
    $("#luxe-or-flex2").attr("src", "https://ghostbed.imgix.net/ghostbed/3d-matrix-on-adjustable__with-blue-bg.jpg?fm=pjpg&ixlib=php-1.2.1");

  } else if ($('.mattress-size-httb').val() == 'kngmat-matrix') {
    original_price = 5398;
    mattress_size = "king size";
    included_items = "GhostBed 3D Matrix King Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount = 880;

    bundle_id = 96435; // bundle product
    //

    coupon = "MATRIXBUNDLEKG"; // coupon code
    $("#luxe-or-flex2").attr("src", "https://ghostbed.imgix.net/ghostbed/3d-matrix-on-adjustable__with-blue-bg.jpg?fm=pjpg&ixlib=php-1.2.1");

  } else if ($('.mattress-size-httb').val() == 'spltking-matrix') {
    discount = 930;
    original_price = 5903;
    mattress_size = "split king size";
    included_items = "2 GhostBed 3D Matrix Twin XL Mattresses";
    included_items_2 = "2 Twin XL fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";

    bundle_id = 96439; // bundle product
    //

    coupon = "MATRIXBUNDLESK"; // coupon code
    $("#luxe-or-flex2").attr("src", "https://ghostbed.imgix.net/ghostbed/3d-matrix-on-adjustable__with-blue-bg.jpg?fm=pjpg&ixlib=php-1.2.1");

  }

  if ( $(this).find(".extended-warranty").is(':checked') ){
    updateCheckbox ($(this).find(".extended-warranty")) ;
    original_price += 149 ;
  }

  new_price = original_price - discount;
  totalPrice2 = new_price;

  discount_amount = "$" + discount;


  var dprice = document.getElementById('dprice_2');
  dprice.innerHTML = "$" + new_price;

  var ogprice = document.getElementById('ogprice_2');
  var ogchange = document.getElementById('ogchange_2');
  ogprice.innerHTML = "$" + original_price;
  ogchange.innerHTML = "($" + (original_price - new_price) + " OFF)";

  //var dsize = document.getElementById('dsize1');
  // dsize.innerHTML = mattress_size;

  var includegroup = document.getElementById('top-line-httb');
  includegroup.innerHTML = included_items;

  var includegroup_2 = document.getElementById('top-line-httb_2');
  includegroup_2.innerHTML = included_items_2;

  var includegroup_3 = document.getElementById('top-line-httb_3');
  includegroup_3.innerHTML = included_items_3;

  // var discrate = document.getElementById('discrate1');
  // discrate.innerHTML = discount_amount;

  var linksContainer = document.getElementById("linksContainer_2");
  linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart="+ bundle_id + "," + exWarranty2 + "&apply_coupon=" + coupon + "\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Buy Now</span></a>";
  affirmUpdate2();
});
//# sourceURL=pen.js
function affirmUpdate2() {
  $("#affirm-as-low-as-2").attr("data-amount", totalPrice2 + "00");
  affirm.ui.refresh();
}



//The GhostBed Comfort Bundles
$('#ghostbed_comfort_bundle').on("click change", function() {

  var new_price = 2898;
  var ogdiff = "";
  var mattress_size = "";
  var discount_amount = "$350";
  var included_items = "";
  var bundle_id = "";
  var coupon = '';
  var optaddon = '';

  var discount = 0;

  //choose bundle sizes

  if ($('.mattress-size-gbc').val() == 'xlmat') {
    original_price = 1969;
    mattress_size = "twin xl size";
    included_items = "GhostBed Twin XL Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "1 Cooling GhostPillows";
    discount_amount = "$415";
    discount = 415;
    bundle_id = 234;

    coupon = "bundle2xl";

  } else if ($('.mattress-size-gbc').val() == 'qnnmat') {
    original_price = 2549;
    mattress_size = "queen size";
    included_items = "GhostBed Queen Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount_amount = "$600";
    discount = 600;
    bundle_id = 236;


    coupon = "bundle2qn";
  } else if ($('.mattress-size-gbc').val() == 'kngmat') {
    original_price = 3578;
    mattress_size = "king size";
    included_items = "GhostBed King Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount_amount = "$830";
    discount = 830;
    bundle_id = 237;


    coupon = "bundle2kg";
  } else if ($('.mattress-size-gbc').val() == 'spltking') {
    original_price = 3893;
    mattress_size = "split king size";
    included_items = "2 GhostBed Twin XL Mattresses";
    included_items_2 = "2 Twin XL fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount_amount = "$855";
    discount = 855;

    bundle_id = 238;

    coupon = "bundle2sk";
  }

  if ( $(this).find(".extended-warranty").is(':checked') ){
    updateCheckbox ($(this).find(".extended-warranty")) ;
    original_price += 149 ;
  }

  new_price = original_price - discount;
  totalPrice3 = new_price;

  discount_amount = "$" + discount;

  var dprice = document.getElementById('dprice_3');
  dprice.innerHTML = "$" + new_price;

  var ogprice = document.getElementById('ogprice_3');
  var ogchange = document.getElementById('ogchange_3');
  ogprice.innerHTML = "$" + original_price;
  ogchange.innerHTML = "(" + discount_amount + " OFF)";

  // var dsize = document.getElementById('dsize2');
  // dsize.innerHTML = mattress_size;

  var includegroup = document.getElementById('top-line-p-tgcb');
  includegroup.innerHTML = included_items;

  var includegroup_2 = document.getElementById('top-line-p-tgcb_2');
  includegroup_2.innerHTML = included_items_2;

  var includegroup_3 = document.getElementById('top-line-p-tgcb_3');
  includegroup_3.innerHTML = included_items_3;


  // var discrate = document.getElementById('discrate2');
  // discrate.innerHTML = discount_amount;

  var linksContainer = document.getElementById("linksContainer_3");
  linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + bundle_id + "," + exWarranty3 + "&apply_coupon=" + coupon + "\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Buy Now</span></a>";
  affirmUpdate3();
});
//# sourceURL=pen.js
function affirmUpdate3() {
  $("#affirm-as-low-as-3").attr("data-amount", totalPrice3 + "00");

  affirm.ui.refresh();
}


//GhostBed Bundles
$('#ghostbed_bundle').on("click change", function() {

  var new_price = 875;
  var mattress_size = "";
  var discount_amount = "$100";
  var freepillows = "3 FREE PILLOWS";
  var deal1value = "$170 Value";
  var bundle_id = "";
  var pprice = 0;
  var coupon = '';
  var included_items = "";

  var discount = 0;


  //choose bundle sizes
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

    //Luxe Bundle starts bellow
  } else if ($('.mattress-size-gbb').val() == 'twnmat-luxe') {
    original_price = 1550;
    mattress_size = "twin xl size";
    included_items = "GhostBed Luxe Twin Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 73241;
    discount = 350;


    coupon = "LXMATSET1";
  } else if ($('.mattress-size-gbb').val() == 'xlmat-luxe') {
    original_price = 1785;
    mattress_size = "twin xl size";
    included_items = "GhostBed Luxe Twin XL Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 73242;
    discount = 375;


    coupon = "LXMATSET2";
  } else if ($('.mattress-size-gbb').val() == 'fllmat-luxe') {
    original_price = 1945;
    mattress_size = "full size";
    included_items = "GhostBed Luxe Full Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 73243;

    discount = 385;
    coupon = "LXMATSET3";
  } else if ($('.mattress-size-gbb').val() == 'qnnmat-luxe') {
    original_price = 2180;
    mattress_size = "queen size";
    included_items = "GhostBed Luxe Queen Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 73244;

    discount = 450;
    coupon = "LXMATSET4";
  } else if ($('.mattress-size-gbb').val() == 'kngmat-luxe') {
    original_price = 2585;
    mattress_size = "king size";
    included_items = "GhostBed Luxe King Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 73245;

    discount = 485;
    coupon = "LXMATSET5";
  } else if ($('.mattress-size-gbb').val() == 'ckgmat-luxe') {
    original_price = 2625;
    mattress_size = "cal king size";
    included_items = "GhostBed Luxe Cal King Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 73246;

    discount = 485;
    coupon = "LXMATSET6";


    //Flex Bundle starts bellow
  } else if ($('.mattress-size-gbb').val() == 'twnmat-flex') {
    original_price = 1450;
    mattress_size = "twin xl size";
    included_items = "GhostBed Flex Twin Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 73247;
    discount = 350;


    coupon = "FXMATSET1";
  } else if ($('.mattress-size-gbb').val() == 'xlmat-flex') {
    original_price = 1685;
    mattress_size = "twin xl size";
    included_items = "GhostBed Flex Twin XL Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 73248;
    discount = 375;


    coupon = "FXMATSET2";
  } else if ($('.mattress-size-gbb').val() == 'fllmat-flex') {
    original_price = 1850;
    mattress_size = "full size";
    included_items = "GhostBed Flex Full Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 73249;

    discount = 385;
    coupon = "FXMATSET3";
  } else if ($('.mattress-size-gbb').val() == 'qnnmat-flex') {
    original_price = 2090;
    mattress_size = "queen size";
    included_items = "GhostBed Flex Queen Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 73250;

    discount = 450;
    coupon = "FXMATSET4";
  } else if ($('.mattress-size-gbb').val() == 'kngmat-flex') {
    original_price = 2485;
    mattress_size = "king size";
    included_items = "GhostBed Flex King Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 73252;

    discount = 485;
    coupon = "FXMATSET5";
  } else if ($('.mattress-size-gbb').val() == 'ckgmat-flex') {
    original_price = 2525;
    mattress_size = "cal king size";
    included_items = "GhostBed Flex Cal King Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 73253;

    discount = 485;
    coupon = "FXMATSET6";
    //Matrix Bundle starts bellow
  } else if ($('.mattress-size-gbb').val() == 'xlmat-matrix') {
    original_price = 2185;
    mattress_size = "twin xl size";
    included_items = "GhostBed 3D Matrix Twin XL Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 96446;
    discount = 375;


    coupon = "MXMATSET2";
  }  else if ($('.mattress-size-gbb').val() == 'qnnmat-matrix') {
    original_price = 3100;
    mattress_size = "queen size";
    included_items = "GhostBed 3D Matrix Queen Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 96450;

    discount = 450;
    coupon = "MXMATSET4";
  } else if ($('.mattress-size-gbb').val() == 'kngmat-matrix') {
    original_price = 3695;
    mattress_size = "king size";
    included_items = "GhostBed 3D Matrix King Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 96453;

    discount = 485;
    coupon = "MXMATSET5";
  } else if ($('.mattress-size-gbb').val() == 'ckgmat-matrix') {
    original_price = 3695;
    mattress_size = "cal king size";
    included_items = "GhostBed 3D Matrix Cal King Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 96454;

    discount = 485;
    coupon = "MXMATSET6";
  }

  if ( $(this).find(".extended-warranty").is(':checked') ){
    updateCheckbox ($(this).find(".extended-warranty")) ;
    original_price += 149 ;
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
});
//# sourceURL=pen.js
function affirmUpdate4() {

  $("#affirm-as-low-as-4").attr("data-amount", totalPrice4 + "00");

  affirm.ui.refresh();
}
