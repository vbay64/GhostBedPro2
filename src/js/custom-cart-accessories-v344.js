$('.custom-cart-crv').click(function() {
    $(this).siblings('input:checkbox').prop('checked', false);
});

var m = new Bed(1) ;

var currentID = '';
var totalPrice = 0 ;

function updateCart (){
    $(".cartcontents").load(window.location.href + " .cartcontents", function() {
       $(this).children(':first').unwrap();
    });
}

// ADD TO CART BUTTON AJAX EVENT
$(document).on('click', '.add_to_cart_button', function(e){
    e.preventDefault();
    var id = "#" + $(this).attr('id');
    var url = $(id).attr("href");
    $(this).find('.loader-custom').show();

    //ajax add on click and reload the button
    $.ajax({
        type: 'GET',
        url:  url,
        complete: function(text) {
          //show success message
          $(id).find('.loader-custom').hide();
          $(id).parent().find('.view-cart').fadeIn(1000);
          $(id).parent().find('.success-message').css('visibility','visible').hide().show("slide", { direction: "left" }, 900);

          //reloads the div from the page back into the div, then removes the parent, which is the old div
           $(id).load(window.location.href + " " + id, function() {
                $(id).children(':first').attr( "data-product_id", currentID ) ;
                $(id).children(':first').attr( "href", "/?add-to-cart="+currentID ) ;
                $(id).children(':first').unwrap();
                console.log("current id::  " + currentID) ;
            });
            updateCart();
        }
    });
    return false;
});


//not selling the remote right now
/*
function generateLinksRemote(obj){

	var price = "";
	var quantity = "";

        if($('.remote-size').val() == 'one' ){
            price = 99.99;
            quantity = 1;
        }
        else if($('.remote-size').val() == 'two' ){
            price = 199.98;
            quantity = 2;
        }
        else if($('.remote-size').val() == 'three' ){
            price = 299.97;
            quantity = 3;
        }
        else if($('.remote-size').val() == 'four' ){
            price = 399.96;
            quantity = 4;
        }


     //update for mattress add to cart
    $("#main_add_to_cart_remote").attr( "data-quantity", quantity ) ;

    var discounted__price = document.getElementById('dpriceremote');
    discounted__price.innerHTML = "$"+price;

}*/

//for the shirts
$("form#shirts-section, form#shirts-section .custom-radios").on("click ready", function(){
    var shirtType = '' ;
    var shirtSize = '';
    var nprice = '';

  	// shirt color - white
    if ($('#whiteshirt').is(':checked')) {
       	//change image to white shirt
       	$('.wht-shirt').attr("style", "display:block;");
       	$('.blk-shirt').attr("style", "display:none;");
  		  $("#shirt-size option[value='xsmall']").hide();
        $("#shirt-size option[value='xlarge']").hide();
    		var ncolor = "White";
    		var newtag = "";
    		var ndescription = "Comfortable-fitting unisex shirt, available in small, medium, large, and extra-large.";
        shirtType = 1 ;
  	}
  	// shirt color - black
    if ($('#blackshirt').is(':checked')) {
       	//change image to black shirt
       	$('.blk-shirt').attr("style", "display:block;");
       	$('.wht-shirt').attr("style", "display:none;");
    		$("#shirt-size option[value='xsmall']").show();
    		$("select option[value*='xsmall']").prop('disabled',false);
        $("#shirt-size option[value='xlarge']").show();
        $("select option[value*='xlarge']").prop('disabled',false);
    		var ncolor = "Black";
    		var newtag = "NEW";
    		var ndescription = "<strong style='font-size: inherit;'>Premium soft cotton</strong> and comfortable-fitting unisex shirt, available in extra-small, small, medium, large, and extra-large.";
        shirtType = 2 ;
  	}

  	if (($('#whiteshirt').is(':checked')) && ($('.shirt-size').val() == 'xsmall')){$('#shirt-size option[value="small"]').prop('selected', true);}

    if($('.shirt-size').val() == 'xsmall' ){shirtSize = 1 ;}
    else if($('.shirt-size').val() == 'small' ){shirtSize = 2 ;}
    else if($('.shirt-size').val() == 'medium' ){shirtSize = 3 ;}
    else if($('.shirt-size').val() == 'large' ){shirtSize = 4 ;}
    else if($('.shirt-size').val() == 'xlarge' ){shirtSize = 5 ;}

    console.log(shirtSize);

    nprice = m.getAccessoryPrice_shirt(shirtType, shirtSize);
    nurl = m.getAccessoryID_shirt(shirtType, shirtSize);


    var dprice = document.getElementById('dpriceshirt');
    dprice.innerHTML = "$"+nprice;
    var dcolor = document.getElementById('dcolorshirt');
    dcolor.innerHTML = ncolor;
    var dnewtag = document.getElementById('dnewtag');
    dnewtag.innerHTML = newtag;
    var ddescription = document.getElementById('shirt-description');
    ddescription.innerHTML = ndescription;

    currentID = nurl ;
    //update for mattress add to cart
    $("#main_add_to_cart_shirt").attr( "data-product_id", nurl ) ;
    $("#main_add_to_cart_shirt").attr("href", "/?add-to-cart="+nurl);
});

//for extended warranty
$("form#extendedwarranty-section, form#extendedwarranty-section .custom-radios").on("click ready", function(){
    var shirtType = '' ;
    var shirtSize = '';
    var nprice = '';

  	// shirt color - white
    if ($('#whiteshirt').is(':checked')) {
       	//change image to white shirt

    		var ncolor = "White";
    		var newtag = "";
    		var ndescription = "Comfortable-fitting unisex shirt, available in small, medium, large, and extra-large.";
        shirtType = 1 ;
  	}
  	// shirt color - black
    if ($('#blackshirt').is(':checked')) {
       	//change image to black shirt
       	$('.blk-shirt').attr("style", "display:block;");
       	$('.wht-shirt').attr("style", "display:none;");
    		$("#shirt-size option[value='xsmall']").show();
    		$("select option[value*='xsmall']").prop('disabled',false);
        $("#shirt-size option[value='xlarge']").show();
        $("select option[value*='xlarge']").prop('disabled',false);
    		var ncolor = "Black";
    		var newtag = "NEW";
    		var ndescription = "<strong style='font-size: inherit;'>Premium soft cotton</strong> and comfortable-fitting unisex shirt, available in extra-small, small, medium, large, and extra-large.";
        shirtType = 2 ;
  	}

    nprice = m.getAccessoryPrice_shirt(shirtType, shirtSize);
    nurl = m.getAccessoryID_shirt(shirtType, shirtSize);

    var dprice = document.getElementById('dpriceshirt');
    dprice.innerHTML = "$"+nprice;
    var dcolor = document.getElementById('dcolorshirt');
    dcolor.innerHTML = ncolor;
    var dnewtag = document.getElementById('dnewtag');
    dnewtag.innerHTML = newtag;
    var ddescription = document.getElementById('shirt-description');
    ddescription.innerHTML = ndescription;

    currentID = nurl ;
    //update for mattress add to cart
    $("#main_add_to_cart_ex").attr( "data-product_id", nurl ) ;
    $("#main_add_to_cart_ex").attr("href", "/?add-to-cart="+nurl);
});

$("form#protector-section").on("click", function(){
    var nprice = "";
    var nurl = "";
    var size = $('.p-size').val() == 'twin' ? 1
    : $('.p-size').val() == 'twinxl' ? 2
    : $('.p-size').val() == 'full' ? 3
    : $('.p-size').val() == 'queen' ? 4
    : $('.p-size').val() == 'king' ? 5
    : $('.p-size').val() == 'calking' ? 6 : 4 ;

    nprice = m.getAccessoryPrice(4, size)
    nurl = m.getAccessoryID(4, size);

    totalPrice = nprice;

    var dprice = document.getElementById('dpriceprotector');
    dprice.innerHTML = "$"+nprice;

    currentID = nurl ;
     //update for mattress add to cart
    $("#main_add_to_cart_protector").attr( "data-product_id", nurl ) ;
    $("#main_add_to_cart_protector").attr("href", "/?add-to-cart="+nurl);

    window.dataLayer = window.dataLayer || []
    dataLayer.push({
      'name': 'GhostBed Mattress Protector Cover',
      'id': nurl,
      'price': nprice,
      'brand': 'GhostBed'
    });
}) ;
