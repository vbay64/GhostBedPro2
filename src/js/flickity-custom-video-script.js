  $(".flickity-viewport, .carousel-inner, #myCarousel, .flickity-inner").on("click", function() {
    if ($(".iframe-design").css("display") != "none") {
      if ($("#video-div").attr("aria-selected") == "false") {
        $("#call-out").fadeIn();
      } else {
        $("#call-out").fadeOut();
      }
    } else if ($(".iframe-design").css("display") == "none") {
      $("#call-out").fadeIn();
    } else {
      $("#call-out").fadeIn();
    }
  });

  $("#video-close").on("click", function() {

    /*$("#the-iframe").load(window.location.href + " #the-iframe", function() {
      $('#the-iframe').children(':first').unwrap();
    });*/
    $(this).fadeOut();
    $("#the-iframe").attr("src", "https://player.vimeo.com/video/336892310");
    $(".iframe-design").fadeOut();
    $("#play-button-luxe").fadeIn();
    $("#call-out").fadeIn();
  });

  $("#play-button-luxe").on("click", function(ev) {
    $("#play-button-luxe").fadeOut();
    $("#video-close").fadeIn();
    $("#the-iframe").attr("src", $("#the-iframe").attr("data-src").concat("?autoplay=1"));
    $("#call-out").fadeOut();
    $(".iframe-design").fadeIn();
    ev.preventDefault();

  });
