$(document).ready(function(){
  $("#filter-area").on("click", function(){
    swal({
      title: "<small>Filter Products</small>",
      html: "<ul id='product-filter'><input type='checkbox' name='product' value='mattress'>Mattresses<br><input type='checkbox' name='product' value='bedbase'>Bed Bases<br><input type='checkbox' name='product' value='pillows'>Pillows<br><input type='checkbox' name='linens' value='linens'>Linens<br></ul>",
      showCancelButton: true,
      confirmButtonColor: "#DD6B55",
      confirmButtonText: "Apply Filter",
      cancelButtonText: "Cancel",
      closeOnConfirm: false,
      closeOnCancel: false
    },
    function(isConfirm){
      if (isConfirm) {
        //show only the products that were selected
        var checkAgainst = ["mattress","bedbase","pillows","linens"];
        var idNames = [];
        var counter = 0 ;
        $("input[name='product']").each( function () {
          idNames[counter] = $(this).val() ;
          counter++;
        });

        var removeThese = checkAgainst.filter(function(obj) { return idNames.indexOf(obj) == -1; });

        if (removeThese !== undefined || removeThese.length !== 0) {
          var anotherCounter = 0 ;
          for (const product of removeThese) {
            $("#"+product).css("display","none");
            $("#"+idNames[anotherCounter]).css("display","block");
            anotherCounter++;
          }
        }
        //swal("Deleted!", "Your imaginary file has been deleted.", "success");
      } else {
        // do nothing
      }
    });
  });
});
