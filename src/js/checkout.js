$(document).ready(function(){
	$("label[for='billing_city']").text("City");
	$("[name='billing_postcode'], [name='shipping_postcode']").attr("type", "tel");

	/*updated_checkout event*/
	$(document.body).on('updated_checkout', function()
	{
		if( $('.cart-discount').length ){
			$("#show-coupon-form").css("display", "none");
		}
		else {$("#show-coupon-form").css("display", "block");}
  });
});
