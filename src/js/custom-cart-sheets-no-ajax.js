$('.custom-cart-crv').click(function() {
    $(this).siblings('input:checkbox').prop('checked', false);
});
var m = new Bed(1) ;
var totalPrice ;


// main button on click
// after this will
/*$(document).on('click', '#main_add_to_cart', function(e){
        e.preventDefault();

    //ajax add on click and reload the button
    $.ajax({
        complete: function(text) {
          //show success message
          $("#success-message").css('visibility','visible').hide().show("slide", { direction: "left" }, 1500);
          //reloads the div from the page back into the div, then removes the parent, which is the old div
          $("#white").prop("checked", true);
          $("#mattress-size").val("qnnmat");
          
           $("#main_add_to_cart").load(window.location.href + " #main_add_to_cart", function() {
                $(this).children(':first').unwrap();
            });       
        }
    });

        return false;

});
*/



function generateLinks(obj){

//default prices
	//desktop price
    var nprice = "";


  //dont need these right now
    var nsize = "";
	//

    //desktop url
    var nurl = "";
    //mobile url
    var nurl_two = "";

    //desktop coupon
    var coupon = '';
    //mobile coupon
    var coupon2 = '';

    //dont need these right now
    var optaddon = '';
    var bedPrice = 0;

    //change this later to reflect discount off full and smaller sizes
    var smalldisc = -50 ;

    //change this later to reflect discount off queen and larger sizes
    var largedisc = -100 ;

    var accessoryCategory = '';
    var size = '';

    
    //mattress sizes, white sheets
     if ($('#white').is(':checked')) {
        accessoryCategory = 2 ;
     	//first set the proper carousel images for these sheets
     	$('#white-sheets').attr("style", "display:block;");
     	$('#grey-sheets').attr("style", "display:none;");

        if($('.mattress-size').val() == 'twnmat' ){
            size = 1 ;
        }
        else if($('.mattress-size').val() == 'xlmat' ){
            size = 2 ;
        }
        else if($('.mattress-size').val() == 'fllmat' ){
           size = 3;
        }
        else if($('.mattress-size').val() == 'qnnmat' ){
           size = 4 ;
        }
        else if($('.mattress-size').val() == 'kngmat' ){
            size = 5 ;
        }
        else if($('.mattress-size').val() == 'ckgmat' ){
             size = 6 ;
        }
        else if($('.mattress-size').val() == 'splitkmat' ){
             size = 7 ;
        }
      }

  //mattress sizes, grey sheets
if ($('#grey').is(':checked')) {
        accessoryCategory = 3 ;
     	//first set the proper carousel images for these sheets
     	$('#grey-sheets').attr("style", "display:block;");
     	$('#white-sheets').attr("style", "display:none;");

        if($('.mattress-size').val() == 'twnmat' ){
            size = 1;
        }
        else if($('.mattress-size').val() == 'xlmat' ){
            size = 2 ;
            
        }
        else if($('.mattress-size').val() == 'fllmat' ){
           size = 3 ;
           
        }
        else if($('.mattress-size').val() == 'qnnmat' ){
           size = 4 ;
            
        }
        else if($('.mattress-size').val() == 'kngmat' ){
            size = 5 ;
             
        }
        else if($('.mattress-size').val() == 'ckgmat' ){
             size = 6 ;
             
        }
        else if($('.mattress-size').val() == 'splitkmat' ){
             size = 7 ;
        }
      }
    
     
    //end mattress size selection
    nurl = m.getAccessoryID(accessoryCategory, size) ;
    totalPrice = m.getAccessoryPrice(accessoryCategory, size) ;

    $("#main_add_to_cart").attr( "data-product_id", nurl ) ;
    $("#main_add_to_cart").attr("href", "/cart/?fill_cart="+nurl);




    //set price dynamically on page
    var dprice = document.getElementById('dprice');

    var description = document.getElementById('set-description');

    dprice.innerHTML = "$"+nprice;


    if($('.mattress-size').val() == 'twnmat' ){
        description.innerHTML = "Includes: 1 Pillow Case, 1 Top Sheet, 1 Fitted Sheet";
    }
        else if($('.mattress-size').val() == 'xlmat' ){
           description.innerHTML = "Includes: 1 Pillow Case, 1 Top Sheet, 1 Fitted Sheet";
        }
        else if($('.mattress-size').val() == 'fllmat' ){
          description.innerHTML = "Includes: 2 Pillow Cases, 1 Top Sheet, 1 Fitted Sheet";
        }
        else if($('.mattress-size').val() == 'qnnmat' ){
           description.innerHTML = "Includes: 2 Queen Pillow Cases, 1 Top Sheet, 1 Fitted Sheet";
        }
        else if($('.mattress-size').val() == 'kngmat' ){
           description.innerHTML = "Includes: 2 Queen Pillow Cases, 2 FREE King Pillow Cases, 1 Top Sheet, 1 Fitted Sheet";
        }
        else if($('.mattress-size').val() == 'ckgmat' ){
             description.innerHTML = "Includes: 2 Queen Pillow Cases, 2 FREE King Pillow Cases, 1 Top Sheet, 1 Fitted Sheet";
        }
        else if($('.mattress-size').val() == 'splitkmat' ){
             description.innerHTML = "Includes: 2 Queen Pillow Cases, 2 FREE King Pillow Cases, 1 Top Sheet, 2 Fitted Sheets";
        }


    
    var linksContainer = document.getElementById("linksContainer");
    //linksContainer.innerHTML="<a href=\"/checkout/?fill_cart="+nurl+","+selval1+","+selval2+","+selval3+"&apply_coupon="+coupon+"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";

    var linksContainer_two = document.getElementById("linksContainer2");
    //linksContainer_two.innerHTML="<a href=\"/checkout/?fill_cart="+nurl_two+","+selval12+","+selval22+","+selval32+","+"&apply_coupon="+coupon2+"\" style=\"text-decoration:none;\"><span style=\"width: 60%;margin: 0 auto;\" class=\"custom-cart-shop\">Add to Cart</span></a>";



    window.dataLayer = window.dataLayer || []
    dataLayer.push({
    'name': 'GhostBed Luxe Mattress',
    'id': nurl,
    'price': bedPrice,
    'brand': 'GhostBed'
  });


}

//# sourceURL=pen.js
function affirmUpdate (obj) {

 $(".klarna-upstream").attr("data-amount",totalPrice+"00");    
     $('.klarna-upstream').data('amount', totalPrice+'00');  
		 $(".affirm-as-low-as").attr("data-amount",totalPrice+"00");    
		 $('.affirm-as-low-as').data('amount', totalPrice+'00');  
		 affirm.ui.refresh(); 
		 
KlarnaUpstream.load('.klarna-upstream', $('.klarna-upstream').attr('data-amount'));


console.log( $('.klarna-upstream').attr('data-amount') );

console.log( $('.klarna-upstream').data('amount') );

}