var m1 = new Bed(1);
var m2 = new Bed(2);

var sizeCategory = 7 ; //corresponding size number for split king

$(document).ready(function(){
  //get the coupon codes
  var coupon1 = m1.getCouponCode(sizeCategory);
  var coupon2 = m2.getCouponCode(sizeCategory);

  //set the coupon codes
  $("#main_add_to_cart_classic").attr("href", "https://www.ghostbed.com/checkout/?fill_cart=2x83,-1x56401,,2x175,-1x,-1x,&apply_coupon="+coupon1);
  $("#main_add_to_cart_luxe").attr("href", "https://www.ghostbed.com/checkout/?fill_cart=2x170,2x175,&apply_coupon="+coupon2);

});
