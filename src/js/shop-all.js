$(document).ready(function(){
  $("#filter-area").on("click", function(){
    swal({
      title: "<small>Filter Products</small>",
      text: "<ul id='size-filter'><input type='checkbox' name='vehicle1' value='Bike'> I have a bike<br><input type='checkbox' name='vehicle2' value='Car'> I have a car<br><input type='checkbox' name='vehicle3' value='Boat' checked> I have a boat<br></ul><ul id='product-filter-filter'><input type='checkbox' name='vehicle1' value='Bike'> I have a bike<br><input type='checkbox' name='vehicle2' value='Car'> I have a car<br><input type='checkbox' name='vehicle3' value='Boat' checked> I have a boat<br></ul>",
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
