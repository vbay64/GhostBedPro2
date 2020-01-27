$(document).ready(function(){
  $(".mattress-size").on("change", function(){
    if($('.mattress-size').val() == 'kngmat' || $('.mattress-size').val() == 'ckgmat' ){
      $(".estimate-delivery").html("<b>Ships FREE in 24 Hours:</b> Delivered in 5-10 Business Days via Pilot");
      $(".estimate-delivery").addClass("delivery-alert-warning");
    }
    else {
      $(".estimate-delivery").html("<b>Ships FREE in 24 Hours:</b> Delivered in 2-5 Business Days via FedEx");
      $(".estimate-delivery").removeClass("delivery-alert-warning");
    }
  });
});
