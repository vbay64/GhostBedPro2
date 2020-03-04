var m = new Bed(1) ;

$(".mattress-size").trigger("change");


$(document).ready(function(){

  $(".mattress-size").trigger("change");

//$(".mattress-size, #warranty").click();

        $("#warranty-label a").click(function() {
        if ( $('#warranty').prop('checked') ) {
                swal({
                  title: "Add a Full 3-Year Extended Warranty",
                  showCloseButton: true,
                 // input: 'checkbox',
                  html:'<p style="font-weight:400;">Every GhostBed Adjustable Power Base comes standard with full one year service repair coverage through its limited warranty (Parts, Labor & Freight).<br><br>For added protection, “<b>add an extended warranty</b>”, which provides <b><u>an additional 3 years of service</u></b> for your GhostBed Adjustable Power Base, fully covering repairing parts, labor and freight expenses.<br><br><span id="w-price">$379</span> <span id="w-price-disc">$149</span></p>',
                  inputPlaceholder: 'Add a Full 3-Year Extended Warranty',
                  //imageUrl: 'https://www.ghostbed.com/wp-content/uploads/2017/10/pillow-feature-home.png',
                 // imageWidth: 400,
                  //imageHeight: 200,
                  //allowOutsideClick: true,
                  confirmButtonText: "Remove from Order",
                 // imageAlt: 'Custom image'
                }).then(function(result) {
                    if (result.value){
                        if ($('#warranty').is(':checked')) {
                              $('#warranty').click();
                              $('#warranty').prop('checked', false);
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
                  //imageUrl: 'https://www.ghostbed.com/wp-content/uploads/2017/10/pillow-feature-home.png',
                 // imageWidth: 400,
                  //imageHeight: 200,
                  //allowOutsideClick: true,
                  confirmButtonText: "Add to Order",
                 // imageAlt: 'Custom image'
                }).then(function(result) {
                    if (result.value){
                          if (!$('#warranty').is(':checked')) {
                              $('#warranty').click();
                              $('#warranty').prop('checked', true);
                              swal({type: 'success', text: 'Added Successfully!'});
                          }
                    else {console.log('modal was dismissed by ${result.dismiss}');}
                }
                })
            }

    });


	$(".flickity-viewport, .carousel-inner, #myCarousel, .flickity-inner").on("click", function(){
	if($(".iframe-design").css("display") != "none")
	{
		if($("#video-div").attr("aria-selected") == "false")
		{
			$("#call-out").fadeIn();
		}
		else {$("#call-out").fadeOut(); }
	}
	else if($(".iframe-design").css("display") == "none"){$("#call-out").fadeIn(); }
	else  {$("#call-out").fadeIn(); }
});

$("#video-close").on("click", function(){
	$(this).fadeOut();
  $("#the-iframe").attr( "src", "https://player.vimeo.com/video/334687132" );
  $(".iframe-design").fadeOut();
	$("#play-button-luxe").fadeIn();
	$('#watch-video-icon').css('pointer-events', 'auto');
	$('#watch-video-icon').css('cursor', 'pointer');
	$("#call-out").fadeIn();
});

$("#play-button-luxe, #watch-video-icon").on("click", function(ev){
	$('#watch-video-icon').css('pointer-events', 'none');
	$('#watch-video-icon').css('cursor', 'auto');
	$("#play-button-luxe").fadeOut();
	$("#video-close").fadeIn();
        $("#the-iframe").attr( "src", $("#the-iframe").attr("data-src").concat("?autoplay=1") );
	$("#call-out").fadeOut();
	$(".iframe-design").fadeIn();
	ev.preventDefault();
});


  $("#info-wrap .col-md-4").on("click", function(){
  	$("#info-wrap .col-md-4 p").removeClass("selected");
  	$(this).find("p").addClass("selected");
    var section = $(this).attr("for");
    //hide all of them first
    $("#specs-content, #pricing-content, #remote-content").css("display", "none");
    //display the one that was clicked
    $("#"+section).fadeIn();
  });


  var twinPrice = 999;//m.getAccessoryPrice(5, 2);
  var queenPrice = 1199;//m.getAccessoryPrice(5, 4);
  var kingPrice = 1998;//m.getAccessoryPrice(5, 5);

	//ADD TO CART CALCULATIONS
	$(".mattress-size, #warranty").on("change", function(){
    console.log("twin::  "+twinPrice);
    console.log("queen::  "+queenPrice);
    console.log("king::  "+kingPrice);

		var id = $(".mattress-size").val();
		var price ;
		var dimensions ;
		var warranty = "";
    var strike = 0 ;

    //change this later to make discount dynamic with whatever is being pulled from the master file after checking the coupon type
    var discount = 0.20 ;
    var discount = m.getCouponDiscount(4) * 0.01;

		if (id == "73078"){ // original is 175
		  //price = Number( $("#twn-price").text() ) ;
  		price = twinPrice ;
			dimensions = "Twin Size " + $("#twn-d").text() ;
    //  strike = price + discount ;

			if ($('#warranty').is(':checked')){
				warranty = 184 ;
				price += 149 ;
			}
		}
		else if (id == "73079"){ // original is 177
			//price = Number( $("#qnn-price").text() ) ;
  	  price = queenPrice ;
			dimensions = "Queen Size " + $("#qnn-d").text() ;
    //  strike = price + discount ;

			if ($('#warranty').is(':checked')){
				warranty = 178 ;
				price += 149 ;
			}
		}
		else if (id == "2x73078") { // original is 2x175
			//price = Number( $("#kng-price").text() ) ;
      //discount *= 2 ;
  		price = kingPrice ;
			dimensions = "Split King Size " + $("#kng-d").text() ;
    //  strike = price + discount ;
			if ($('#warranty').is(':checked')){
				warranty = 178 ;
				price += 149 ;
			}
		}

    strike = price ;
    //use this for when we do percentage sales
    price -= (price*discount) ;

    price = Math.round(price) ;

    //to turn this into whole number to display for the sign percentage off
    discount *= 100 ;

		$('#dprice').html('$' + price);
    $('#dprice-linethru').html('$' + strike);
		$('#size-dimensions').text(dimensions);
    $("#discount").html('($' + (strike - price) + ' OFF)');
		$("#main_add_to_cart_adj").attr("href", "/checkout/?fill_cart="+id+","+warranty);

		$(".affirm-as-low-as").attr("data-amount", price+"00");
	      //refresh the UI
	      affirm.ui.refresh();

	});

});
