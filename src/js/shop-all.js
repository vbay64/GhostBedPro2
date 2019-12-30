$(document).ready(function(){
  $("#reset-filter").on("click", function(){
    $("#mattress").css("display","block");
    $("#bed-base").css("display","block");
    $("#pillows").css("display","block");
    $("#linens").css("display","block");
  });
  $("#filter-area").on("click", function(){

    $("#reset-filter").on("click", function(){
      $("#mattress").css("display","block");
      $("#bed-base").css("display","block");
      $("#pillows").css("display","block");
      $("#linens").css("display","block");
    });
    swal({
      title: "<small>Filter Products</small>",
      html: "<ul id='product-filter'><input type='checkbox' name='product' class='product' value='mattress'>Mattresses<br><input type='checkbox' name='product' class='product' value='bed-base'>Bed Bases<br><input type='checkbox' name='product' class='product' value='pillows'>Pillows<br><input type='checkbox' name='product' class='product' value='linens'>Linens<br></ul><br><br><br><p id='reset-filter' onclick='resetFilter()'>Reset?</p>",
      showCancelButton: true,
      confirmButtonColor: "#DD6B55",
      confirmButtonText: "Apply Filter",
      cancelButtonText: "Cancel"
    }).then(function(result) {
      if (result.value){
        var lengthOfChecked = 0 ;
        $('.product[type=checkbox]:checked').each(function() {
          lengthOfChecked++;
        });
        console.log("length of checked:"+lengthOfChecked);
        if (lengthOfChecked > 0) {
          $(".product:checkbox:not(:checked)").each(function(index){
            //part where the magic happens
            var theValue = $(this).val();
            console.log(index+' checkbox has value' +$(this).val());
            $("#"+theValue).css("display","none");
          });
          $(".product[type=checkbox]:checked").each(function(index){
            //part where the magic happens
            var theValue2 = $(this).val();
            console.log(index+' checkbox has value' +$(this).val());
            $("#"+theValue2).css("display","block");
          });
        }
        else {console.log('modal was dismissed by ${result.dismiss}');}
      }
    })
});
$("#reset-filter").on("click", function(){
  $("#mattress").css("display","block");
  $("#bed-base").css("display","block");
  $("#pillows").css("display","block");
  $("#linens").css("display","block");
});
});
