$(document).ready(function(){
  $("#filter-area").on("click", function(){
    swal({
      title: "<small>Filter Products</small>",
      html: "<ul id='product-filter'><input type='checkbox' name='mattress' value='mattress'>Mattresses<br><input type='checkbox' name='bedbase' value='bedbase'>Bed Bases<br><input type='checkbox' name='pillows' value='pillows'>Pillows<br><input type='checkbox' name='linens' value='linens>Linens<br></ul>",
      showCancelButton: true,
      confirmButtonColor: "#DD6B55",
      confirmButtonText: "Apply Filter",
      cancelButtonText: "Cancel",
      closeOnConfirm: false,
      closeOnCancel: false
    },
    function(isConfirm){
      if (isConfirm) {
        swal("Deleted!", "Your imaginary file has been deleted.", "success");
      } else {
        swal("Cancelled", "Your imaginary file is safe :)", "error");
      }
    });
  });
});
