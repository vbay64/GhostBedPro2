$(document).ready(function(){
  $("#filter-area").on("click", function(){
    swal({
      title: "<small>Filter Products</small>",
      text: "A custom <span style='color:#F8BB86'>html<span> message.<br><ul><li>Mattresses</li><li>Bed Bases</li><li>Pillows</li><li>Linens</li></ul>",
      html: "A custom <span style='color:#F8BB86'>html<span> message.<br><ul><li>Mattresses</li><li>Bed Bases</li><li>Pillows</li><li>Linens</li></ul>",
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
