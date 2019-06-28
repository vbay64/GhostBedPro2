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
    var optaddon = '';


    //choose bundle sizes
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
        $("#luxe-or-flex").attr("src", "https://www.ghostbed.com/wp-content/uploads/2019/01/The_luxe_adjustable_base_combo_v2.jpg");

            //here starts the flex options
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
}
//# sourceURL=pen.js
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
}

//The Head-to-Toe Luxe Bundle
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
    var discount ='';


    //choose bundle sizes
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

    }
     //flex options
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
}
//# sourceURL=pen.js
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
}



//The GhostBed Comfort Bundles
function ghosbed_comfort_bundle(obj) {


    var new_price = 2898;
    var ogdiff = "";
    var mattress_size = "";
    var discount_amount = "$350";
    var included_items = "";
    var bundle_id = "";
    var coupon = '';
    var optaddon = '';

    //choose bundle sizes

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
    ogchange.innerHTML = "($" + (original_price - new_price) + " OFF)";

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
}
//# sourceURL=pen.js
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
}


//GhostBed Bundles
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
    var included_items = "";


    //choose bundle sizes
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
    includegroup_2.innerHTML = included_items_2;

    // var dsize = document.getElementById('dsize3');
    //  dsize.innerHTML = mattress_size;

    // var discrate = document.getElementById('discrate3');
    // discrate.innerHTML = discount_amount ;


    var linksContainer = document.getElementById("linksContainer_4");
    linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + bundle_id + "&apply_coupon=" + coupon + "\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Buy Now</span></a>";
}
//# sourceURL=pen.js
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