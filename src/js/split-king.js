var m1 = new Bed(1);
var m2 = new Bed(2);

var sizeCategory = 7 ; //corresponding size number for split king

$(document).ready(function(){
  //get the coupon codes
  var coupon1 = 'SPLIT25';//m1.getCouponCode(sizeCategory);
  var coupon2 = 'SPLIT25';//m2.getCouponCode(sizeCategory);

//get the prices for just the mattresses
  var mattressPrice1 = 2*m1.getTwinXLPrice();
  var mattressPrice2 = 2*m2.getTwinXLPrice();

  var adjustablePrice = m1.getAccessoryPrice(5, 7);

  var totalPrice1 = mattressPrice1 + adjustablePrice;
  var totalPrice2 = mattressPrice2 + adjustablePrice;

  discountDigit = 0.25 ; //yields 0.25

  var discountedPrice1 = totalPrice1 - (totalPrice1*discountDigit) ;
  var discountedPrice2 = totalPrice2 - (totalPrice2*discountDigit) ;
  var discountedPrice1 = Math.round(discountedPrice1) ;
  var discountedPrice2 = Math.round(discountedPrice2) ;

  $(".bed-discount-1-linethru").html("$"+totalPrice1);
  $(".bed-discount-1").html("$"+discountedPrice1);
  $(".bed-discount-1-diff").html("($"+(totalPrice1-discountedPrice1)+" OFF)");
  $(".bed-discount-2-linethru").html("$"+totalPrice2);
  $(".bed-discount-2").html("$"+discountedPrice2);
  $(".bed-discount-2-diff").html("($"+(totalPrice2-discountedPrice2)+" OFF)");
  //set the coupon codes
  $("#main_add_to_cart_classic").attr("href", "https://www.ghostbed.com/checkout/?fill_cart=2x83,-1x56401,,2x175,-1x,-1x,&apply_coupon="+coupon1);
  $("#main_add_to_cart_luxe").attr("href", "https://www.ghostbed.com/checkout/?fill_cart=2x170,2x175,&apply_coupon="+coupon2);

});
