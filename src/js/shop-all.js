$(document).ready(function(){
  $("#filter-area").on("click", function(){
    swal({
      title: "<small>Filter Products</small>",
      html: "<ul id='product-filter'><input type='checkbox' name='product' class='product' value='mattress'>Mattresses<br><input type='checkbox' name='product' class='product' value='bedbase'>Bed Bases<br><input type='checkbox' name='product' class='product' value='pillows'>Pillows<br><input type='checkbox' name='linens' class='product' value='linens'>Linens<br></ul>",
      showCancelButton: true,
      confirmButtonColor: "#DD6B55",
      confirmButtonText: "Apply Filter",
      cancelButtonText: "Cancel"
    }).then((result) => {
  if (result.value) {
    Swal.fire(
      'Deleted!',
      'Your file has been deleted.',
      'success'
    )
  }
})
});
});
