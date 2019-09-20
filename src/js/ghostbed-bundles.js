//luxe + adjustable
var totalPrice1 = '';
var totalPrice2 = '';
var totalPrice3 = '';
var totalPrice4 = '';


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


    coupon = "LTLATWINXL"; // coupon code
    $("#luxe-or-flexs").attr("srcset", "/dist/images/The_luxe_adjustable_base_combo_v2.webp");
    $("#luxe-or-flex").attr("src", "/dist/images/The_luxe_adjustable_base_combo_v2.jpg");

  } else if ($('.mattress-size-la').val() == 'qnnmat') {
    original_price = 2774; // original price
    mattress_size = "queen size";
    included_items = "GhostBed Luxe Queen Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$600";
    discount = 600;
    bundle_id = 251; // bundle product


    coupon = "LTLAQUEEN"; // coupon code
    $("#luxe-or-flexs").attr("srcset", "/dist/images/The_luxe_adjustable_base_combo_v2.webp");
    $("#luxe-or-flex").attr("src", "/dist/images/The_luxe_adjustable_base_combo_v2.jpg");

  } else if ($('.mattress-size-la').val() == 'kngmat') {
    original_price = 3883;
    mattress_size = "king size";
    included_items = "GhostBed Luxe King Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$999";
    discount = 999;
    bundle_id = 253; // bundle product


    coupon = "LTLAKING"; // coupon code
    $("#luxe-or-flexs").attr("srcset", "/dist/images/The_luxe_adjustable_base_combo_v2.webp");
    $("#luxe-or-flex").attr("src", "/dist/images/The_luxe_adjustable_base_combo_v2.jpg");

  } else if ($('.mattress-size-la').val() == 'spltking') {
    original_price = 4698;
    mattress_size = "split king size";
    included_items = "2 GhostBed Luxe Twin XL Mattresses";
    included_items_2 = "2 Twin XL matching fully adjustable, wireless remote-controlled bed base";
    discount_amount = "$999";
    discount = 999;
    bundle_id = 254; // bundle product


    coupon = "LTLASPLITKING"; // coupon code
    $("#luxe-or-flexs").attr("srcset", "/dist/images/The_luxe_adjustable_base_combo_v2.webp");
    $("#luxe-or-flex").attr("src", "/dist/images/The_luxe_adjustable_base_combo_v2.jpg");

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
    $("#luxe-or-flexs").attr("srcset", "/dist/images/Flex-Hero-Images-v3.webp");
    $("#luxe-or-flex").attr("src", "/dist/images/Flex-Hero-Images-v3.jpg");

  } else if ($('.mattress-size-la').val() == 'qnnmat-flex') {
    original_price = 2684; // original price
    mattress_size = "queen size";
    included_items = "GhostBed Flex Queen Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$600";
    discount = 600;
    bundle_id = 257; // bundle product


    coupon = "LTFAQUEEN"; // coupon code
    $("#luxe-or-flexs").attr("srcset", "/dist/images/Flex-Hero-Images-v3.webp");
    $("#luxe-or-flex").attr("src", "/dist/images/Flex-Hero-Images-v3.jpg");

  } else if ($('.mattress-size-la').val() == 'kngmat-flex') {
    original_price = 3483;
    mattress_size = "king size";
    included_items = "GhostBed Flex King Mattress";
    included_items_2 = "A matching fully adjustable, wireless remote-controlled Bed Base ";
    discount_amount = "$999";
    discount = 999;
    bundle_id = 258; // bundle product


    coupon = "LTFAKING"; // coupon code
    $("#luxe-or-flexs").attr("srcset", "/dist/images/Flex-Hero-Images-v3.webp");
    $("#luxe-or-flex").attr("src", "/dist/images/Flex-Hero-Images-v3.jpg");

  } else if ($('.mattress-size-la').val() == 'spltking-flex') {
    original_price = 4498;
    mattress_size = "split king size";
    included_items = "2 GhostBed Flex Twin XL Mattresses";
    included_items_2 = "2 Twin XL matching fully adjustable, wireless remote-controlled bed base";
    discount_amount = "$999";
    discount = 999;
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
    $("#luxe-or-flex2s").attr("srcset", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.webp");
    $("#luxe-or-flex2").attr("src", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.jpg");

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
    $("#luxe-or-flex2s").attr("srcset", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.webp");
    $("#luxe-or-flex2").attr("src", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.jpg");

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
    $("#luxe-or-flex2s").attr("srcset", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.webp");
    $("#luxe-or-flex2").attr("src", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.jpg");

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
    $("#luxe-or-flex2s").attr("srcset", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.webp");
    $("#luxe-or-flex2").attr("src", "/dist/images/luxe-head-to-toe-ghostbed-bundle-1.jpg");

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
    $("#luxe-or-flex2s").attr("srcset", "/dist/images/luxe-head-to-toe-ghostbed-bundle.webp");
    $("#luxe-or-flex2").attr("src", "/dist/images/luxe-head-to-toe-ghostbed-bundle.jpg");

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
    $("#luxe-or-flex2s").attr("srcset", "/dist/images/luxe-head-to-toe-ghostbed-bundle.webp");
    $("#luxe-or-flex2").attr("src", "/dist/images/luxe-head-to-toe-ghostbed-bundle.jpg");

  } else if ($('.mattress-size-httb').val() == 'kngmat-flex') {
    original_price = 4903;
    mattress_size = "king size";
    included_items = "GhostBed Flex King Mattress";
    included_items_2 = "A fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount = 880;

    bundle_id = 247; // bundle product
    //

    coupon = "flexbundlekg"; // coupon code
    $("#luxe-or-flex2s").attr("srcset", "/dist/images/luxe-head-to-toe-ghostbed-bundle.webp");
    $("#luxe-or-flex2").attr("src", "/dist/images/luxe-head-to-toe-ghostbed-bundle.jpg");

  } else if ($('.mattress-size-httb').val() == 'spltking-flex') {
    discount = 930;
    original_price = 4948;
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
  linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + bundle_id + "&apply_coupon=" + coupon + "\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Buy Now</span></a>";
  affirmUpdate2();
});
//# sourceURL=pen.js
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
    original_price = 3938;
    mattress_size = "split king size";
    included_items = "2 GhostBed Twin XL Mattresses";
    included_items_2 = "2 Twin XL fully adjustable, wireless remote-controlled bed base";
    included_items_3 = "2 Cooling GhostPillows";
    discount_amount = "$855";
    discount = 855;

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
  linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + bundle_id + "&apply_coupon=" + coupon + "\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Buy Now</span></a>";
  affirmUpdate3();
});
//# sourceURL=pen.js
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
    original_price = 1180;
    mattress_size = "twin xl size";
    included_items = "GhostBed Luxe Twin Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 73241;
    discount = 245;


    coupon = "LXBundle1";
  } else if ($('.mattress-size-gbb').val() == 'xlmat-luxe') {
    original_price = 1180;
    mattress_size = "twin xl size";
    included_items = "GhostBed Luxe Twin XL Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 73242;
    discount = 245;


    coupon = "LXBundle2";
  } else if ($('.mattress-size-gbb').val() == 'fllmat-luxe') {
    original_price = 1395;
    mattress_size = "full size";
    included_items = "GhostBed Luxe Full Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 73243;

    discount = 280;
    coupon = "LXBundle3";
  } else if ($('.mattress-size-gbb').val() == 'qnnmat-luxe') {
    original_price = 1600;
    mattress_size = "queen size";
    included_items = "GhostBed Luxe Queen Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 73244;

    discount = 315;
    coupon = "LXBundle4";
  } else if ($('.mattress-size-gbb').val() == 'kngmat-luxe') {
    original_price = 1875;
    mattress_size = "king size";
    included_items = "GhostBed Luxe King Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 73245;

    discount = 330;
    coupon = "LXBundle5";
  } else if ($('.mattress-size-gbb').val() == 'ckgmat-luxe') {
    original_price = 1895;
    mattress_size = "cal king size";
    included_items = "GhostBed Luxe Cal King Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 73246;

    discount = 330;
    coupon = "LXBundle6";


    //Flex Bundle starts bellow
  } else if ($('.mattress-size-gbb').val() == 'twnmat-flex') {
    original_price = 1180;
    mattress_size = "twin xl size";
    included_items = "GhostBed Flex Twin Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 73247;
    discount = 245;


    coupon = "FXBundle1";
  } else if ($('.mattress-size-gbb').val() == 'xlmat-flex') {
    original_price = 1180;
    mattress_size = "twin xl size";
    included_items = "GhostBed Flex Twin XL Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 73248;
    discount = 245;


    coupon = "FXBundle2";
  } else if ($('.mattress-size-gbb').val() == 'fllmat-flex') {
    original_price = 1395;
    mattress_size = "full size";
    included_items = "GhostBed Flex Full Mattress";
    included_items_2 = "1 Cooling GhostPillows";
    bundle_id = 73249;

    discount = 280;
    coupon = "FXBundle3";
  } else if ($('.mattress-size-gbb').val() == 'qnnmat-flex') {
    original_price = 1600;
    mattress_size = "queen size";
    included_items = "GhostBed Flex Queen Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 73250;

    discount = 315;
    coupon = "FXBundle4";
  } else if ($('.mattress-size-gbb').val() == 'kngmat-flex') {
    original_price = 1875;
    mattress_size = "king size";
    included_items = "GhostBed Flex King Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 73252;

    discount = 330;
    coupon = "FXBundle5";
  } else if ($('.mattress-size-gbb').val() == 'ckgmat-flex') {
    original_price = 1895;
    mattress_size = "cal king size";
    included_items = "GhostBed Flex Cal King Mattress";
    included_items_2 = "2 Cooling GhostPillows";
    bundle_id = 73253;

    discount = 330;
    coupon = "FXBundle6";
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
