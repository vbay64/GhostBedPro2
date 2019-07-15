
    $('.gb_vl_all').click(function() {
        $('#gb_vl_how_to_video').slideDown();
        $('#gb_vl_review').slideDown();
        $('#gb_vl_unboxing_video').slideDown();
        $('#gb_vl_product_video').slideDown();
        $('#gb_vl_founder_video').slideDown();
        $('#gb_vl_customer_experience_video').slideDown()

    });
    $('.gb_vl_htv').click(function() {
        $('#gb_vl_how_to_video').slideDown();
        $('#gb_vl_review').slideUp();
        $('#gb_vl_unboxing_video').slideUp();
        $('#gb_vl_product_video').slideUp();
        $('#gb_vl_founder_video').slideUp();
        $('#gb_vl_customer_experience_video').slideUp();

    });
    $('.gb_vl_rv').click(function() {
        $('#gb_vl_review').slideDown();
        $('#gb_vl_how_to_video').slideUp();
        $('#gb_vl_unboxing_video').slideUp();
        $('#gb_vl_product_video').slideUp();
        $('#gb_vl_founder_video').slideUp();
        $('#gb_vl_customer_experience_video').slideUp();

    });
    $('.gb_vl_unbox').click(function() {
        $('#gb_vl_unboxing_video').slideDown();
        $('#gb_vl_review').slideUp();
        $('#gb_vl_how_to_video').slideUp();
        $('#gb_vl_product_video').slideUp();
        $('#gb_vl_founder_video').slideUp();
        $('#gb_vl_customer_experience_video').slideUp();

    });
    $('.gb_vl_product').click(function() {
        $('#gb_vl_product_video').slideDown()
        $('#gb_vl_review').slideUp();
        $('#gb_vl_unboxing_video').slideUp();
        $('#gb_vl_how_to_video').slideUp();
        $('#gb_vl_founder_video').slideUp();
        $('#gb_vl_customer_experience_video').slideUp();

    });
    $('.gb_vl_founder').click(function() {
        $('#gb_vl_founder_video').slideDown()
        $('#gb_vl_review').slideUp();
        $('#gb_vl_unboxing_video').slideUp();
        $('#gb_vl_how_to_video').slideUp();
        $('#gb_vl_product_video').slideUp();
        $('#gb_vl_customer_experience_video').slideUp();

    });
    $('.gb_vl_gce').click(function() {
        $('#gb_vl_customer_experience_video').slideDown()
        $('#gb_vl_review').slideUp();
        $('#gb_vl_unboxing_video').slideUp();
        $('#gb_vl_how_to_video').slideUp();
        $('#gb_vl_product_video').slideUp();
        $('#gb_vl_founder_video').slideUp()

    });
    $(".nav-tabs a").click(function() {
        $(this).tab('show');
    });

    $('.gb_vl_htv, .gb_vl_rv, .gb_vl_unbox, .gb_vl_product, .gb_vl_founder, .gb_vl_gce ').click(function() {
        $("html, body").animate({
            scrollTop: 400
        }, 600);
        return false;
    });

$(document).ready(function() {
    var pathFull = window.location.href.toLowerCase();
    if (pathFull.includes('video-library/#video_')) {
      var slug = pathFull.split('#').pop();
      slug = slug.replace(/\//g, "");
          $.fancybox.open($('#'+slug), {
              touch: false
          });
    }
    if ($(window).width() > 991) {
        $('#dLabel').removeAttr("data-toggle");
        // $('#dLabel span').removeClass('fa-bars')
        $("#change-tab").addClass("col-md-9");

    }
});
$(window).resize(function() {
    if ($(window).width() > 991) {
        $('#dLabel').removeAttr("data-toggle");
        //$('#dLabel span').removeClass('fa-bars')
        $("#change-tab").addClass("col-md-9");

    } else {
        $('#dLabel').attr("data-toggle", "dropdown");
        $("#change-tab").removeClass("col-md-9");
        // $('#dLabel span').addClass('fa-bars')



    }
});


  //replacement
      $('h3.video').on('click', function() {
          var num = $(this).attr("data") + "1";
          $.fancybox.open($('#video_'+num), {
              touch: false
          });
      });
