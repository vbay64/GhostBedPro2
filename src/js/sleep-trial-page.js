var m ;

$(document).ready(function(){
	main($("#main-bed"));
	luxe($("#luxe-bed"));
	flex($("#flex-bed"));

	$("#main-bed").on("change", function(event) {
		main(this);
	});
	$("#luxe-bed").on("change", function(event) {
		luxe(this);
	});
	$("#flex-bed").on("change", function(event) {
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
		$(object).parent().parent().find(".cta-btn").attr("href","/checkout/?fill_cart=" + m.getProductID(sizeNum) + "&apply_coupon="+coupon);
	}

	function setPrices(m, object){
		var price = "";
		var discount = "";
		var finalPrice = "";

		var sizeNum = "";

		if ($(object).val() == 'twn' ){price = m.getTwinPrice(); discount = m.getCouponDiscount(1); sizeNum = 1;}
		else if ($(object).val() == 'txl' ){price = m.getTwinXLPrice(); discount = m.getCouponDiscount(2); sizeNum = 2;}
		else if ($(object).val() == 'fll' ){price = m.getFullPrice(); discount = m.getCouponDiscount(3); sizeNum = 3;}
		else if ($(object).val() == 'qnn' ){price = m.getQueenPrice(); discount = m.getCouponDiscount(4); sizeNum = 4;}
		else if ($(object).val() == 'kng' ){price = m.getKingPrice(); discount = m.getCouponDiscount(5); sizeNum = 5;}
		else if ($(object).val() == 'ckg' ){price = m.getCalKingPrice(); discount = m.getCouponDiscount(6); sizeNum = 6;}

		finalPrice = price - discount;
		//set the price
		$(object).parent().parent().find(".bed-price").html("$" + price);
		//set the discount price
		$(object).parent().parent().find(".bed-price-discount").html("- $" + finalPrice);

		return sizeNum ;
	}
});
