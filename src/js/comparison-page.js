var m ;

$(window).on('load',function(){
	main($("#main-bed"));
	main($("#main-bed2"));
	main($("#main-bed3"));

	luxe($("#luxe-bed"));
	luxe($("#luxe-bed2"));
	luxe($("#luxe-bed3"));

	flex($("#flex-bed"));
	flex($("#flex-bed2"));
	flex($("#flex-bed3"));

	$("#main-bed, #main-bed2, #main-bed3").on("change", function(event) {
		main(this);
	});
	$("#luxe-bed, #luxe-bed2, #luxe-bed3").on("change", function(event) {
		luxe(this);
	});
	$("#flex-bed, #flex-bed2, #flex-bed3").on("change", function(event) {
		flex(this);
	});
	//the ghostbed
	//id: mprice
	function main(object){
		m = new Bed(1) ;
		setInfo(m, object);
	}

	//the luxe
	//id: lprice
	function luxe(object){
		m = new Bed(2) ;
		setInfo(m, object);
	}

	//the flex
	//id: fprice
	function flex(object){
		m = new Bed(3);
		setInfo(m, object);
	}

	function setInfo(m, object){
		setCoupon(m, object, setPrices(m, object)) ;
	}

	function setCoupon(m, object, sizeNum){
		var coupon = m.getCouponCode(sizeNum);
		$(object).parent().find(".add-to-cart-c").find("a").attr("href","/checkout/?fill_cart=" + m.getProductID(sizeNum) + "&apply_coupon="+coupon);
	}

	function setPrices(m, object){
		var price = "";
		var discount = "";
		var finalPrice = "";
		var sizeNum = "";
		if ($(object).find("select").val() == 'twnmat' ){price = m.getTwinPrice(); discount = m.getCouponDiscount(1); sizeNum = 1;}
		else if ($(object).find("select").val() == 'xlmat' ){price = m.getTwinXLPrice(); discount = m.getCouponDiscount(2); sizeNum = 2;}
		else if ($(object).find("select").val() == 'fllmat' ){price = m.getFullPrice(); discount = m.getCouponDiscount(3); sizeNum = 3;}
		else if ($(object).find("select").val() == 'qnnmat' ){price = m.getQueenPrice(); discount = m.getCouponDiscount(4); sizeNum = 4;}
		else if ($(object).find("select").val() == 'kngmat' ){price = m.getKingPrice(); discount = m.getCouponDiscount(5); sizeNum = 5;}
		else if ($(object).find("select").val() == 'ckgmat' ){price = m.getCalKingPrice(); discount = m.getCouponDiscount(6); sizeNum = 6;}
		finalPrice = price - discount;
		//set the price
		$(object).find(".bed-price").html("$" + price);
		$(object).find("#discount").html("($" + discount + " OFF)");
		//set the discount price
		$(object).find(".bed-price-discount").html("$" + finalPrice);
		$(object).find(".freesheets").html(" + " + m.getCouponFreeItemAmount(sizeNum)  + " Free Pillow(s) " + " ($" + m.getCouponFreeItemAmountValue(sizeNum) + " value!)") ;
		affirmUpdate(	$(object).find(".affirm-as-low-as") , finalPrice );
		//getCouponFreeItemAmountValue();
		return sizeNum ;
	}

	//# sourceURL=pen.js
	function affirmUpdate (object, discountedPrice) {

		$(object).attr("data-amount", discountedPrice+"00");

		if (discountedPrice <= '1000') {
				$(object).attr("data-promo-id", "promo_set_pq_1");
		}
		else if (discountedPrice <= '1500') {
				$(object).attr("data-promo-id", "promo_set_pq_2");
		}
		else if (discountedPrice <= '2450') {
				$(object).attr("data-promo-id", "promo_set_pq_3");
		}
		else if (discountedPrice > '2451') {
				$(object).attr("data-promo-id", "promo_set_pq_4");
		}

		//refresh the UI
		affirm.ui.refresh();
	}
});
