$('.custom-cart-crv').click(function() {
    $(this).siblings('input:checkbox').prop('checked', false);
});


//old ajax code, KEEP FOR LATER
//main button on click
//after this will
/*$(document).on('click', '#main_add_to_cart_pillow', function(e){
         e.preventDefault();
    var url = $("#main_add_to_cart_pillow").attr("href");
    $('#loader_protector').show();

    //ajax add on click and reload the button
    $.ajax({
        type: 'GET',
        url:  url,
        complete: function(text) {
          //show success message
          $("#success-message").css('visibility','visible').hide().show("slide", { direction: "left" }, 1500);
          //reloads the div from the page back into the div, then removes the parent, which is the old div
          $("#1pillow").prop("checked", true);

           $("#main_add_to_cart").load(window.location.href + " #main_add_to_cart", function() {
                $(this).children(':first').unwrap();
            });
           $(".cartcontents").load(window.location.href + " .cartcontents", function() {
               $(this).children(':first').unwrap();
            });
        }
    });

        return false;
});*/

var totalPrice ;
var mainId = 92059 ;


$('#pillow-amount').on('change click', function(){
var basePrice = 170;
  var dprice = document.getElementById('dprice');
  var dpriceL = document.getElementById('dprice-linethru');

  //get value from input number field
  //var qty = $("#pillow-input").val();
  //set price
  dpriceL.innerHTML = "$" + (qty * basePrice);
  basePrice = Math.round(m.getAccessoryPrice(12, 0)-( m.getAccessoryPrice(12 , 0)*(m.getCouponDiscount(4)/100))) ;
  var nprice = qty * basePrice ;
  //set price in UI
  dprice.innerHTML = "$" + nprice;

  $("#discount").html("($"+( (qty * 170) - (qty * basePrice) )+" OFF)");
  setAffirm(nprice + "00");
    //set all the attributes for ajax just in case
   // $("#main_add_to_cart_pillow").attr( "data-product_id", mainId ) ;
   // $("#main_add_to_cart_pillow").attr( "data-quantity", selval1 ) ;
   // $("#main_add_to_cart_pillow").attr("href", "/?add-to-cart="+mainId+"&quantity="+selval1);

    //change the shop link dynamically
    var linksContainer = document.getElementById('linksContainer');
    linksContainer.innerHTML = '<a class="cta-btn" rel="nofollow" style="display: block !important;" id="main_add_to_cart_pillow" href="/checkout/?fill_cart='+qty+'x'+mainId+'" style="text-decoration: none !important;">Add to Cart</a>';
});

function setAffirm( d_ ) {
    $(".affirm-as-low-as").attr("data-amount", d_);
    $('.affirm-as-low-as').data('amount', d_);
    //update ui
    affirm.ui.refresh();
}

//changing quantity buttons
$(document).ready(function(){
     $( "#gb_vs2 article ul" ).on( "click", "li", function() {
    var pos = $(this).index()+2;
    $("#gb_vs2 article tr").find('td:not(:eq(0))').hide();
    $('#gb_vs2 article td:nth-child('+pos+')').css('display','table-cell');
    $("#gb_vs2 article tr").find('th:not(:eq(0))').hide();
    $('#gb_vs2 article li').removeClass('active');
    $(this).addClass('active');
  });

    $( "#gb_vs2 article:nth-of-type(2) ul" ).on( "click", "li", function() {
    var pos = $(this).index()+2;
    $("#gb_vs2 article:nth-of-type(2) tr").find('td:not(:eq(0))').hide();
    $('#gb_vs2 article:nth-of-type(2) td:nth-child('+pos+')').css('display','table-cell');
    $("#gb_vs2 article:nth-of-type(2) tr").find('th:not(:eq(0))').hide();
    $('#gb_vs2 article:nth-of-type(2) li').removeClass('active');
    $(this).addClass('active');
  });

    $( "#ult-comfort article ul" ).on( "click", "li", function() {
    var pos = $(this).index()+2;
    $("#ult-comfort article tr").find('td:not(:eq(0))').hide();
    $('#ult-comfort article td:nth-child('+pos+')').css('display','table-cell');
    $("#ult-comfort article tr").find('th:not(:eq(0))').hide();
    $('#ult-comfort article li').removeClass('active');
    $(this).addClass('active');
  });

  // Initialize the media query
    var mediaQuery = window.matchMedia('(min-width: 640px)');

    // Add a listen event
    mediaQuery.addListener(doSomething);

    // Function to do something with the media query
    function doSomething(mediaQuery)
    {
      if (mediaQuery.matches)
      {
        $('.sep').attr('colspan',5);
      }
      else
      {
        $('.sep').attr('colspan',2);
      }
    }

    // On load
    doSomething(mediaQuery);




    $('[data-toggle="tooltip"]').tooltip();

    $('#options').each(function() {
        var spinner = jQuery(this),
        input = spinner.find('input[type="number"]'),
        btnUp = spinner.find('#increase'),
        btnDown = spinner.find('#decrease'),
        min = input.attr('min'),
        max = input.attr('max');

      btnUp.click(function() {
        var oldValue = parseFloat(input.val());
        if (oldValue >= max) {
          var newVal = oldValue;
        } else {
          var newVal = oldValue + 1;
        }
        spinner.find("input").val(newVal);
        spinner.find("input").trigger("change");
      });

      btnDown.click(function() {
        var oldValue = parseFloat(input.val());
        if (oldValue <= min) {
          var newVal = oldValue;
        } else {
          var newVal = oldValue - 1;
        }
        spinner.find("input").val(newVal);
        spinner.find("input").trigger("change");
      });

    });
});
