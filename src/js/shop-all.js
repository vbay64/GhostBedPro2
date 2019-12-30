$(document).ready(function(){
  $("#filter-area").on("click", function(){
    swal({
      title: "<small>Filter Products</small>",
      html: "<ul id='product-filter'><input type='checkbox' name='product' class='product' value='mattress'>Mattresses<br><input type='checkbox' name='product' class='product' value='bedbase'>Bed Bases<br><input type='checkbox' name='product' class='product' value='pillows'>Pillows<br><input type='checkbox' name='product' class='product' value='linens'>Linens<br></ul>",
      showCancelButton: true,
      confirmButtonColor: "#DD6B55",
      confirmButtonText: "Apply Filter",
      cancelButtonText: "Cancel"
    }).then(function(result) {
      if (result.value){
        if (true) {
          $(".product:checkbox:not(:checked)").each(function(index){
            //part where the magic happens
            var theValue = $(this).val();
            console.log(index+' checkbox has value' +$(this).val());
            $("#"+theValue).css("display","none");
          });
        }
        else {console.log('modal was dismissed by ${result.dismiss}');}
      }
    })
});
});
