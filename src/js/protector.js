$('.custom-cart-crv').click(function() {
    $(this).siblings('input:checkbox').prop('checked', false);
});
var m = new Bed(1);
var totalPrice ;
//desktop url
var nurl = "";

$("form.custom-cart-variations").on("change click", function(){
    var nprice = "";
    var nsize = "";
    var nurl = "";
    var sizeCategory = "";

    var accessoryCategory = 4 ;

    if ($('#twnmat').is(':checked')) {
        var nsize = "twin size";
        sizeCategory = 1 ;
    }
    else if ($('#xlmat').is(':checked')) {
        var nsize = "twin xl size";
        sizeCategory = 2 ;
    }
    else if ($('#fllmat').is(':checked')) {
        var nsize = "full size";
        sizeCategory = 3 ;
    }
    if ($('#qnnmat').is(':checked')) {
        var nsize = "queen size";
        sizeCategory = 4 ;
    }
    else if ($('#kngmat').is(':checked')) {
        var nsize = "king size";
        sizeCategory = 5 ;
    }
    else if ($('#ckgmat').is(':checked')) {
        var nsize = "cal king size";
        sizeCategory = 6 ;
    }

    nprice = m.getAccessoryPrice(accessoryCategory, sizeCategory );
    nurl = m.getAccessoryID(accessoryCategory, sizeCategory );
    nprice = (m.getAccessoryPrice(accessoryCategory , sizeCategory)-( m.getAccessoryPrice(accessoryCategory , sizeCategory)*(m.getCouponDiscount(accessoryCategory)/100)));
    totalPrice = nprice;

    var dprice = document.getElementById('dprice');
    dprice.innerHTML = "$"+nprice;

    var dsize = document.getElementById('dsize');
    dsize.innerHTML = nsize;

    $("#dprice").html("$"+(m.getAccessoryPrice(accessoryCategory , sizeCategory)-( m.getAccessoryPrice(accessoryCategory , sizeCategory)*(m.getCouponDiscount(accessoryCategory)/100))));

    $("#discount").html("$"+((m.getAccessoryPrice(accessoryCategory , sizeCategory)) - ((m.getAccessoryPrice(accessoryCategory , sizeCategory)-( m.getAccessoryPrice(accessoryCategory , sizeCategory)*(m.getCouponDiscount(accessoryCategory)/100)))))+" OFF");
    $("#dprice-linethru").html("$"+m.getAccessoryPrice(accessoryCategory , sizeCategory));

     //update for mattress add to cart
    $("#main_add_to_cart_protector").attr( "data-product_id", nurl ) ;
    $("#main_add_to_cart_protector").attr("href", "/?add-to-cart="+nurl);

    $(".affirm-as-low-as").attr("data-amount", totalPrice+"00");
    //refresh the UI
    affirm.ui.refresh();

      window.dataLayer = window.dataLayer || []
  dataLayer.push({
    'name': 'GhostBed Mattress Protector Cover',
    'id': nurl,
    'price': nprice,
    'brand': 'GhostBed'
  });

});

function updateCart (){
    $(".cartcontents").load(window.location.href + " .cartcontents", function() {
       $(this).children(':first').unwrap();
    });
}

//protector button on click
$(document).on('click', '#main_add_to_cart_protector', function(e){
    e.preventDefault();
    var url = $("#main_add_to_cart_protector").attr("href");
    $('#loader_protector').show();

    //ajax add on click and reload the button
    $.ajax({
        type: 'GET',
        url:  url,
        complete: function(text) {
          //show success message
          $('#loader_protector').hide();
          $("#view_cart_protector").fadeIn(1000);
          $("#success-message-protector").css('visibility','visible').hide().show("slide", { direction: "left" }, 900);

          //reloads the div from the page back into the div, then removes the parent, which is the old div
           $("#main_add_to_cart_protector").load(window.location.href + " #main_add_to_cart_protector", function() {
                $(this).children(':first').attr( "data-product_id", nurl ) ;
                $(this).children(':first').unwrap();
            });
            updateCart();
        }
    });
});
