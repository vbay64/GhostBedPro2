$(document).ready(function(){
  $('.custom-cart-crv').click(function() {
      $(this).siblings('input:checkbox').prop('checked', false);
  });

$('[data-toggle="tooltip"]').tooltip();

  $("#layers_tab").click(function () {
  $('.toggle').hide();
  $('#b').show();

  $(this).parent().addClass("border-highlight");
  $(this).parent().removeClass("not-selected");

  if ($("#pricing_tab").parent().hasClass("border-highlight")) {
    $("#pricing_tab").parent().removeClass("border-highlight");
    $("#pricing_tab").parent().addClass("not-selected");
  }
  if ($("#specs_tab").parent().hasClass("border-highlight")) {
    $("#specs_tab").parent().removeClass("border-highlight");
    $("#specs_tab").parent().addClass("not-selected");
  }

});

$(".video").click(function () {
  $.fancybox({
    'padding': 0,
    'autoScale': false,
    'transitionIn': 'none',
    'transitionOut': 'none',
    'title': this.title,
    'width': 640,
    'height': 385,
    'href': this.href.replace(new RegExp("watch\\?v=", "i"), 'v/'),
    'type': 'swf',
    'swf': {
      'wmode': 'transparent',
      'allowfullscreen': 'true'
    }
  });

  return false;
});
$(".thumbnail-box").hover(function () {
  $(this).css("box-shadow", "#78bc33 0px 0px 6px 3px, inset #45ad00 -7px 5px 0px");
}, function () {
  $(this).css("box-shadow", "none");
});

  $("#pricing_tab").click(function () {
    $('.toggle').hide();
    $('#a').show();

    $(this).parent().addClass("border-highlight");
    $(this).parent().removeClass("not-selected");

    if ($("#layers_tab").parent().hasClass("border-highlight")) {
      $("#layers_tab").parent().removeClass("border-highlight");
      $("#layers_tab").parent().addClass("not-selected");
    }
    if ($("#specs_tab").parent().hasClass("border-highlight")) {
      $("#specs_tab").parent().removeClass("border-highlight");
      $("#specs_tab").parent().addClass("not-selected");
    }
  });

  $("#specs_tab").click(function () {
    $('.toggle').hide();
    $('#c').show();

    $(this).parent().addClass("border-highlight");
    $(this).parent().removeClass("not-selected");

    if ($("#pricing_tab").parent().hasClass("border-highlight")) {
      $("#pricing_tab").parent().removeClass("border-highlight");
      $("#pricing_tab").parent().addClass("not-selected");
    }
    if ($("#layers_tab").parent().hasClass("border-highlight")) {
      $("#layers_tab").parent().removeClass("border-highlight");
      $("#layers_tab").parent().addClass("not-selected");
    }
  });

  var totalPrice ;
  var m = new Bed();

  $("#main-form, #main-form2").on("click", function(){

      //default prices
    	//desktop price
        var nprice = "";
        var nsize = "";
        var sheetsType = "";
        //desktop url
        var nurl = "";
        //desktop coupon
        var coupon = '';

        if($('.mattress-size').val() == 'twnmat' ){
          nsize = 1 ;
        }
        else if($('.mattress-size').val() == 'xlmat' ){
          nsize = 2 ;
        }
        else if($('.mattress-size').val() == 'fllmat' ){
          nsize = 3 ;
        }
        else if($('.mattress-size').val() == 'qnnmat' ){
          nsize = 4 ;
        }
        else if($('.mattress-size').val() == 'kngmat' ){
          nsize = 5 ;
        }
        else if($('.mattress-size').val() == 'ckgmat' ){
          nsize = 6 ;
        }
        else if($('.mattress-size').val() == 'splitkmat' ){
          nsize = 7 ;
        }

        //check if grey or white sheets is selected
       if ($('#white').is(':checked')) {
         sheetsType = 2;
         $("#main-carousel").addClass("white-sheets");
         $("#main-carousel").removeClass("grey-sheets");
       }
       else {
         sheetsType = 3;
         $("#main-carousel").addClass("grey-sheets");
         $("#main-carousel").removeClass("white-sheets");
       }

    //end mattress size selection
      nprice = m.getAccessoryPrice(sheetsType, nsize);
      nurl = m.getAccessoryID(sheetsType, nsize);

      totalPrice = nprice;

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

      affirmUpdate();

      window.dataLayer = window.dataLayer || []
      dataLayer.push({
      'name': 'GhostBed Luxe Mattress',
      'id': nurl,
      'price': totalPrice,
      'brand': 'GhostBed'
    });
});

  //# sourceURL=pen.js
  function affirmUpdate (obj) {
  		 $(".affirm-as-low-as").attr("data-amount",totalPrice+"00");
  		 $('.affirm-as-low-as').data('amount', totalPrice+'00');
  		 affirm.ui.refresh();
  }
});
