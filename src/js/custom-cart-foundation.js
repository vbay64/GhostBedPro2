//can be any number, doesnt matter for accessories
var m = new Bed(1);

$('.custom-cart-crv').click(function() {
    $(this).siblings('input:checkbox').prop('checked', false);
});


//main button on click
//after this will
$(document).on('click', '#main_add_to_cart', function(e){
      e.preventDefault();
      var url = $("#main_add_to_cart").attr("href");
      //$('#loader_protector').show();

    //ajax add on click and reload the button
    $.ajax({
        type: 'GET',
        url:  url,
        complete: function(text) {
          // $('#loader_protector').show();
          //show success message
          $("#success-message").css('visibility','visible').hide().show("slide", { direction: "left" }, 1500);
          //reloads the div from the page back into the div, then removes the parent, which is the old div
          $("#qnnkdf").prop("checked", true);

           $("#main_add_to_cart").load(window.location.href + " #main_add_to_cart", function() {
                $(this).children(':first').unwrap();
            });
            $(".cartcontents").load(window.location.href + " .cartcontents", function() {
               $(this).children(':first').unwrap();
            });
        }
    });
        return false;

});


$("#selectf").on("change click", function(){

    var selval1 = "";
    var selval2 = "";
    var nprice = 250;
    var nsize = "";
    var nurl = "";
    var pprice = 0;
    var accessoryCategory = 6 ;
    var size = 4;

  if ($('#twnkdf').is(':checked')) {
    size = 1;
    nsize = "twin size";
  }
  else if ($('#xlkdf').is(':checked')) {
    size = 2 ;
    nsize = "twin xl size";
  }
  else if ($('#fllkdf').is(':checked')) {
    size = 3 ;
    nsize = "full size";
  }
  else if ($('#qnnkdf').is(':checked')) {
    size = 4 ;
    nsize = "queen size";
  }
  else if ($('#kngkdf').is(':checked')) {
    size = 5 ;
    nsize = "king size";
  }
  else if ($('#ckgkdf').is(':checked')) {
    size = 6 ;
    nsize = "cal king size";
  }

    nurl = m.getAccessoryID(accessoryCategory, size);
    nprice = m. getAccessoryPrice(accessoryCategory, size);

  var discount = m.getCouponDiscount(4)/100 ;


  var dprice = document.getElementById('dprice');
  var dpriceL = document.getElementById('dprice-linethru');
  dprice.innerHTML = "$"+nprice;
  dpriceL.innerHTML = "$"+Math.round( nprice-(nprice*discount) );

  $("#discount").html("($"+( nprice - Math.round(nprice-(nprice*discount)) )+" OFF)");

  var dsize = document.getElementById('dsize');
  dsize.innerHTML = nsize;


    $("#main_add_to_cart").attr( "data-product_id", nurl ) ;
    $("#main_add_to_cart").attr( "data-quantity", 1 ) ;
    $("#main_add_to_cart").attr("href", "/?add-to-cart="+nurl);

    if ($('#twnkdf').is(':checked')) {
         $(".affirm-as-low-as").attr("data-amount","19500");
         $('.affirm-as-low-as').data('data-amount', '19500');
    }
    if ($('#xlkdf').is(':checked')) {
         $(".affirm-as-low-as").attr("data-amount","21000");
         $('.affirm-as-low-as').data('amount', '21000');
    }
    if ($('#fllkdf').is(':checked')) {
         $(".affirm-as-low-as").attr("data-amount","22500");
         $('.affirm-as-low-as').data('amount', '22500');
    }
    if ($('#qnnkdf').is(':checked')) {
         $(".affirm-as-low-as").attr("data-amount","25000");
         $('.affirm-as-low-as').data('amount', '25000');
    }
    if ($('#kngkdf').is(':checked')) {
         $(".affirm-as-low-as").attr("data-amount","29500");
         $('.affirm-as-low-as').data('amount', '29500');
    }
    if ($('#ckgkdf').is(':checked')) {
          $(".affirm-as-low-as").attr("data-amount","29500");
         $('.affirm-as-low-as').data('amount', '29500');
    }
    affirm.ui.refresh();

   /* var linksContainer=document.getElementById("linksContainer");
    linksContainer.innerHTML="<a href=\"/cart/?add-to-cart=85983&quantity["+nurl+"]=1"+"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";*/

      window.dataLayer = window.dataLayer || []
      dataLayer.push({
    'name': 'GhostBed Foundation',
    'id': nurl,
    'price': nprice,
    'brand': 'GhostBed'
  });

});
