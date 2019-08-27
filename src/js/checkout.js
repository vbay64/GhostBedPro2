$(".header-top, .header-main, #gb-footer").attr("style", "display:none !important;");
$(".header-bottom").attr("style", "display:block !important;visibility:visible !important;");
$(document).ready(function(){
  $("#gb-footer").attr("style", "display:none !important;");
	$("label[for='billing_city']").text("City");
	$("[name='billing_postcode'], [name='shipping_postcode']").attr("type", "tel");
  $("input.js-sv-wc-payment-gateway-credit-card-form-expiry").attr("type", "tel");
	/*updated_checkout event*/
	$(document.body).on('updated_checkout', function()
	{
		if( $('.cart-discount').length ){
			$("#show-coupon-form").css("display", "none");
		}
		else {$("#show-coupon-form").css("display", "block");}
  });
});
