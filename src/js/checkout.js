$(".header-top, .header-main, #gb-footer").attr("style", "display:none !important;");
$(".header-bottom").attr("style", "display:block !important;visibility:visible !important;");

if($(".woocommerce-error").length > 0){
	$('.woocommerce-error li').each(function(i, obj) {
		var text = $(this).text();
		if (text.includes("Coupon code already applied!") || text.includes("has already been applied")){
			$(this).css("display","none") ;
			$('.woocommerce-error').css("display","none");
		}
	});
}
$(document).ready(function(){

	if($(".woocommerce-error").length > 0){
		$('.woocommerce-error li').each(function(i, obj) {
			var text = $(this).text();
			if (text.includes("Coupon code already applied!") || text.includes("has already been applied")){
				$(this).css("display","none") ;
				$('.woocommerce-error').css("display","none");
			}
		});
	}
	//$("#before_checkout_shipping_form_email").parent().append("<p class='small-info'>Used to send order & tracking confirmation</p>");
//$("#shipping_phone").parent().append("<p class='small-info'>Used to send you delivery info</p>");

$("#gb-footer").attr("style", "display:none !important;");
$("label[for='billing_city']").text("City");
$("[name='billing_postcode'], [name='shipping_postcode']").attr("type", "tel");
$("input.js-sv-wc-payment-gateway-credit-card-form-expiry").attr("type", "tel");

/* document.getElementById('billing_postcode').setAttribute('maxlength', 5);
                   document.getElementById('shipping_postcode').setAttribute('maxlength', 5);

                   stop amazon from loading when it place in here. so i move it out and place in it own function call.
                   */
				 if($('#billing_postcode').is(':visible')){ //if the container is visible on the page
					 $("#billing_postcode")[0].maxLength = 5;
					 // OR:
					 $("#billing_postcode").attr('maxlength', 5);
				  }

      $('#billing_phone, #shipping_phone').keyup(function() {
          var val = this.value.replace(/\D/g, '');
          if(val.length > 10) {
            this.value = this.value.slice(0,12);
          } else {
            this.value = (val.slice(0,3) + ' ' + val.slice(3,6) + ' ' + val.slice(6,10)).trim();
          }
      });

				//add numeric keyboard on mobile for zip code fields
				//add numeric keyboard on mobile for zip code fields
				$("#billing_postcode").attr("type","tel");
				$("#shipping_postcode").attr("type","tel");

				$("#shipping_phone").attr("type","tel");

				$("#billing_postcode, #billing_state, #billing_city, #shipping_postcode, #shipping_state, #shipping_city").on( "blur change", function(){
						$('body').trigger('update_checkout');
				});

				$('#shipping_postcode').change(function() {
					$('#shipping_postcode').val($('#shipping_postcode').val().substring(0, 5));
				});
				$( "#billing_postcode" ).change(function() {
					$('#billing_postcode').val($('#billing_postcode').val().substring(0, 5));
				});

				if ($('#billing_postcode').any() == true) {
					var zip = $('#billing_postcode').val();

					if (zip.length > 5) {
						$('#billing_postcode').val(zip.substring(0, 5));
						$('#shipping_postcode').val(zip.substring(0, 5));
						$('body').trigger('update_checkout');
					}
				}
});
/*updated_checkout event*/
$(document.body).on('updated_checkout', function()
{

	if($(".woocommerce-error").length > 0){
		$('.woocommerce-error li').each(function(i, obj) {
			var text = $(this).text();
			if (text.includes("Coupon code already applied!") || text.includes("has already been applied")){
				$(this).css("display","none") ;
				$('.woocommerce-error').css("display","none");
			}
		});
	}

	$(".fee:contains(CA Recycle Fee), .fee:contains(CT Recycle Fee), .fee:contains(RI Recycle Fee) ").children().first().css("position", "relative").append("<span id='tooltip'><i class='fa fa-question-circle' aria-hidden='true'></i><span id='tooltiptext'>New laws in your state require for mattress recycling fees to be collected and sent directly to the state government to help support their mattress recycling programs. Learn more at: <a target='_blank' href='http://www.mattressrecyclingcouncil.org/'>www.mattressrecyclingcouncil.org</a><br>Recycling fee is non-refundable.</span></span>");

$(".fee:contains(White Glove Service)").children().first().css("position", "relative").append("<span id='tooltip'><i class='fa fa-question-circle' aria-hidden='true'></i><span id='tooltiptext'><b>Cost of White Glove Delivery:</b><br> • $199.99 for 1-2 items (e.g. one mattress + one foundation)<br> • $299.99 for 3+ items (e.g. King mattress + 2 TXL adjustable bases) <br> <b>Please note:</b><br> White Glove Delivery is only available for our GhostBed line of Mattresses (The GhostBed, GhostBed Luxe, GhostBed Luxe, GhostBed 3D Matrix), &nbsp;Adjustable Base & Foundation. </span></span> <span class='remove-fee' style='text-align: center;position: relative;left: 11px;top: 0px;font-size: 12px;text-transform: none; color:red;'></span>");
	$("button[name='woocommerce_checkout_place_order']").prepend( "<i id='header-icon' class='fa fa-lock' style='color: #fff'></i> " );
	if( $('.cart-discount').length ){
		$("#show-coupon-form").css("display", "none");
	}
	else {$("#show-coupon-form").css("display", "block");}
});
