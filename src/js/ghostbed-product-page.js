var m ;
var sizeNumber = 4;

  //variables local within all of the document ready function
  var sheetsID = "";
  var foundationID = "";
  var pillowID = 56401;
  var protectorID = "";
  var adjustableID = "";

  var sheetsAmount = -1;
  var pillowAmount = -1;
  var foundationAmount = -1;
  var protectorAmount = -1;
  var adjustableAmount = -1;

  var sheetsPrice = 0;
  var foundationPrice = 0;
  var pillowPrice = 0;
  var protectorPrice = 0;
  var adjustablePrice = 0 ;

  var totalPrice = "";
  var discountedPrice = "";

  var discount = "";
  var coupon = "";
  var couponDetails;

  var mattressPrice = "";
  var mattressID = "";

  var saletext = "";

  var sizeDimensions = "Queen Size Dimensions - 60” x 80” 89 lbs"; //default value

$(document).ready(function(){
	  //get price label DOM objects
    var pillow_price = document.getElementById('pillow-price');
    var foundation_price = document.getElementById('foundation-price');
    var protector_price = document.getElementById('protector-price');
    var sheets_price = document.getElementById('sheets-price');
    var adjustable_price = document.getElementById('adjustable-price');
    var linksContainer = document.getElementById("linksContainer");
	 //global object
    //set a default so that the accessory-modal.js file works with the individual size pages as well

  //global object for the individual mattress pages ONLY
  var x ;

  // determines the size from 1 - 6
  //initialize to queen size first upon page load


	 //set the default links url so we dont have to worry about changing that anymore
    //upon page finish loading, add to cart link will always be dyanmically set to add the queen size for current mattress page, as well as apply latest coupon (coupon is defined in main template file)
    //this line sets the add to cart link one more time just in case if master file fails
    /*for the ghostbed page */
    if ($(location).attr('href').indexOf('/mattress/the-ghostbed/') > 1) {
    	m = new Bed(1); //linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(4) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
    	//REMOVED ONCHANGE FROM HTML, DEFINING IT HERE INSTEAD
	    $(".desktop-form, .add-ons form").on("change", function(event) {
	         generateLinks(this);
	         affirmUpdate(this);
	    });
		//prep the page on load with data from master file
		generateLinks($(".desktop-form, .add-ons form"));
		affirmUpdate($(".desktop-form, .add-ons form"));
    }
    else if ($(location).attr('href').indexOf('/mattress/main-mattress-copy-test/') > 1) {
      m = new Bed(1); //linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(4) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
      //REMOVED ONCHANGE FROM HTML, DEFINING IT HERE INSTEAD
      $(".desktop-form, .add-ons form").on("change", function(event) {
         generateLinks(this);
         affirmUpdate(this);
      });
      //prep the page on load with data from master file
      generateLinks($(".desktop-form, .add-ons form"));
      affirmUpdate($(".desktop-form, .add-ons form"));
    }
    /*for the ghostbed luxe page */
    else if ($(location).attr('href').indexOf('/mattress/ghostbed-luxe/') > 1) {
    	m = new Bed(2); //linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(4) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
    	//REMOVED ONCHANGE FROM HTML, DEFINING IT HERE INSTEAD
	    $(".desktop-form, .add-ons form").on("change", function(event) {
	         generateLinks(this);
	         affirmUpdate(this);
	    });
		//prep the page on load with data from master file
		generateLinks($(".desktop-form, .add-ons form"));
		affirmUpdate($(".desktop-form, .add-ons form"));
    }
    /*for the ghostbed luxe page */
    else if ($(location).attr('href').indexOf('/mattress/luxe-mattress-copy-test/') > 1) {
      m = new Bed(2); //linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(4) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
      //REMOVED ONCHANGE FROM HTML, DEFINING IT HERE INSTEAD
      $(".desktop-form, .add-ons form").on("change", function(event) {
           generateLinks(this);
           affirmUpdate(this);
      });
    //prep the page on load with data from master file
    generateLinks($(".desktop-form, .add-ons form"));
    affirmUpdate($(".desktop-form, .add-ons form"));
    }
    /*for the ghostbed flex page */
    else if ($(location).attr('href').indexOf('/mattress/ghostbed-flex/') > 1) {
    	m = new Bed(3); //linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(4) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
    	//REMOVED ONCHANGE FROM HTML, DEFINING IT HERE INSTEAD
	    $(".desktop-form, .add-ons form").on("change", function(event) {
	         generateLinks(this);
	         affirmUpdate(this);
	    });
		//prep the page on load with data from master file
		generateLinks($(".desktop-form, .add-ons form"));
		affirmUpdate($(".desktop-form, .add-ons form"));
    }
    else if ($(location).attr('href').indexOf('/mattress/flex-mattress-copy-test/') > 1) {
      m = new Bed(3); //linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(4) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
      //REMOVED ONCHANGE FROM HTML, DEFINING IT HERE INSTEAD
      $(".desktop-form, .add-ons form").on("change", function(event) {
           generateLinks(this);
           affirmUpdate(this);
      });
    //prep the page on load with data from master file
    generateLinks($(".desktop-form, .add-ons form"));
    affirmUpdate($(".desktop-form, .add-ons form"));
    }
    /*for the ghostbed MATRIX page */
    else if ($(location).attr('href').indexOf('/mattress/ghostbed-3d-matrix/') > 1) {
      m = new Bed(4); //linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(4) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
      //REMOVED ONCHANGE FROM HTML, DEFINING IT HERE INSTEAD
      $(".desktop-form, .add-ons form").on("change", function(event) {
           generateLinks(this);
           affirmUpdate(this);
      });
    //prep the page on load with data from master file
    generateLinks($(".desktop-form, .add-ons form"));
    affirmUpdate($(".desktop-form, .add-ons form"));
    }
    //for individual product pages
    else {
    	m = new Bed(1);
    	//linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + m.getProductID(checkPage()) + "," + "&apply_coupon=" + m.getCouponCode(3) +"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
    	//REMOVED ONCHANGE FROM HTML, DEFINING IT HERE INSTEAD
	    $(".desktop-form, .add-ons form").on("change", function(event) {
	         generateLinks_mini(this);
	         affirmUpdate(this);
	    });
	    //prep the page on load with data from master file
	   	generateLinks_mini($(".desktop-form, .add-ons form"));
	    //generateLinks($(".desktop-form, .add-ons form"));
	    affirmUpdate($(".desktop-form, .add-ons form"));
    }

    $('.custom-cart-crv').click(function() {
        $(this).siblings('input:checkbox').prop('checked', false);
    });

    //remove the spinning loader animation once the page has finished loading and setting all the prices


    //for showing/hiding the pillow and sheets extra options
    $(":checkbox").change(function(e) {
        if (this.id === 'addpillow' || this.id === 'addprotector' || this.id === 'addsheets'){
        	if($(this).is(':checked')) {
           		$(this).parent().children(".quantity").slideDown();

           		if(this.id === 'addsheets'){
           			$(this).parent().children("#button-holder").slideDown();
           		}
           }
           else {
           		$(this).parent().children(".quantity").slideUp();

           		if(this.id === 'addsheets'){
           			$(this).parent().children("#button-holder").slideUp();
           		}
           }
        }
    });

    //function to set all accessories depending on user selection and bed size
    function setAccessories(sizeIndex){
        //adding the pillow
        if($('#addpillow').is(':checked')) {
          pillowID = m.getAccessoryID(1, 0);
          pillowPrice = m.getAccessoryPrice(1, 0);
          //update the price on the UI
          pillowAmount = document.getElementById("pillow-quantity").value ;
        }

        //adding the sheets
        if($('#addsheets').is(':checked')){

          $('#addsheets ul').css("display", "block");
          //if white sheets
          if($('#white').is(':checked')){
            sheetsID = m.getAccessoryID(2, sizeIndex);
            sheetsPrice = m.getAccessoryPrice(2, sizeIndex);
          }
          //if grey sheets
          else if($('#grey').is(':checked')){
            sheetsID = m.getAccessoryID(3, sizeIndex);
            sheetsPrice = m.getAccessoryPrice(3, sizeIndex);
          }
          sheetsAmount = document.getElementById("sheets-quantity").value ;
        }

        //adding the mattress protector
        if($('#addprotector').is(':checked')){
            protectorID = m.getAccessoryID(4, sizeIndex);
            protectorPrice = m.getAccessoryPrice(4, sizeIndex);
            protectorAmount = document.getElementById("protector-quantity").value ;
        }
        //adding the adjustable base
        if($('#addadjustable').is(':checked')){
          adjustableID = m.getAccessoryID(5, sizeIndex);
          adjustablePrice = m.getAccessoryPrice(5, sizeIndex);
          adjustableAmount = 1;
        }
        //adding the foundation
        if($('#addfoundation').is(':checked')){
          foundationID = m.getAccessoryID(6, sizeIndex);
          foundationPrice = m.getAccessoryPrice(6, sizeIndex);
          foundationAmount = 1 ;
        }
    }


		 function updateUI (){
		      saletext = "$"+discount+" Off";
		      //dynamically set the sale text
		      //$("#twofree b").text(salenum);
		      //update the rest of the prices on the ui based on the
		      pillow_price.innerHTML = "$"+m.getAccessoryPrice(1, 0);
		      sheets_price.innerHTML = "$"+m.getAccessoryPrice(3, sizeNumber);
		      protector_price.innerHTML = "$"+m.getAccessoryPrice(4, sizeNumber);
		      adjustable_price.innerHTML = "$"+m.getAccessoryPrice(5, sizeNumber);
		      foundation_price.innerHTML = "$"+m.getAccessoryPrice(6, sizeNumber);

		      //set price dynamically on page
		      var dprice = document.getElementById('dprice-linethru');
		      dprice.innerHTML = "$"+totalPrice;

		      //reflect price with discount amount
		      var discounted__price = document.getElementById('dprice');
		      discounted__price.innerHTML = "$"+discountedPrice;

		      //change value for discount amount on page
		      var total_discount = document.getElementById('discount');
		      total_discount.innerHTML = "($"+discount+" OFF)";

		      //set the size dimensions for the selected sized
		      var sizeline = document.getElementById('size-dimensions');
		      sizeline.innerHTML = sizeDimensions;


		      linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + mattressID + "," + pillowAmount + "x" + pillowID + "," + foundationID + "," + adjustableID + "," + sheetsAmount + "x" + sheetsID + "," + protectorAmount + "x" + protectorID + "," + "&apply_coupon="+coupon+"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
		    }
		//called to negate amounts for accessories that were unchecked
		function negateAmounts(){
		  // make sure to negate amount for item that has been unchecked
		  if($('#addpillow').is(':checked') == false) {
		    pillowPrice = 0 ;
		    pillowAmount = -1 ;
		    //$('#twofree').css("display","inline-block");
		  }
		 // else{$('#twofree').css("display","none");}

		  if($('#addfoundation').is(':checked') == false) {foundationPrice = 0 ;foundationAmount = -1 ; foundationID = "";}
		  if($('#addprotector').is(':checked') == false) {protectorPrice = 0 ;protectorAmount = -1 ;protectorID="";}
		  if($('#addsheets').is(':checked') == false) {sheetsPrice = 0 ;sheetsAmount = -1 ;sheetsID = ""; $('#addsheets ul').css("display", "none");}
		  if($('#addadjustable').is(':checked') == false) {adjustablePrice = 0 ;adjustableAmount = -1 ;adjustableID ="";}
		}

		function calculateTotal (){
		  totalPrice = mattressPrice + (pillowPrice * pillowAmount) + foundationPrice + (sheetsPrice * sheetsAmount) + (protectorPrice * protectorAmount) + (adjustablePrice * adjustableAmount);

      discountedPrice = totalPrice - discount ;
		}

    function setAccessories_mini(sizeIndex){
        //adding the pillow
        if($('#addpillow').is(':checked')) {
          pillowID = m.getAccessoryID(1, 0);
          pillowPrice = m.getAccessoryPrice(1, 0);
          //update the price on the UI
          pillowAmount = document.getElementById("pillow-quantity").value ;
        }

        //adding the sheets
        if($('#addsheets').is(':checked')){
          //if white sheets
          if($('#white').is(':checked')){
            sheetsID = m.getAccessoryID(2, sizeIndex);
            sheetsPrice = m.getAccessoryPrice(2, sizeIndex);
          }
          //if grey sheets
          else if($('#grey').is(':checked')){
            sheetsID = m.getAccessoryID(3, sizeIndex);
            sheetsPrice = m.getAccessoryPrice(3, sizeIndex);
          }
          sheetsAmount = document.getElementById("sheets-quantity").value ;
        }

        //adding the mattress protector
        if($('#addprotector').is(':checked')){
            protectorID = m.getAccessoryID(4, sizeIndex);
            protectorPrice = m.getAccessoryPrice(4, sizeIndex);
            protectorAmount = document.getElementById("protector-quantity").value ;
        }
        //adding the adjustable base
        if($('#addadjustable').is(':checked')){
          adjustableID = m.getAccessoryID(5, sizeIndex);
          adjustablePrice = m.getAccessoryPrice(5, sizeIndex);
          adjustableAmount = 1;
        }
        //adding the foundation
        if($('#addfoundation').is(':checked')){
          foundationID = m.getAccessoryID(6, sizeIndex);
          foundationPrice = m.getAccessoryPrice(6, sizeIndex);
          foundationAmount = 1 ;
        }
    }

    //last function called in generateLinks(), updates the UI with all the correct prices and add to cart link

    //called to show/hide the adjustable row, only visible if user selected the
    function adjustAdjustableRow (show){
      var style = show == true ? 'block' : 'none' ;

      if ($('#addadjustable').is(':checked')){
        //$('#addadjustable').click();
        $('#addadjustable').prop('checked', show);
      }
      $('#adjustable-row').css('display', style);
    }

   /* function checkBedType(){
    	if($('.mattress-size').val() == 'gb_main' ){
    	}
    	else if($('.mattress-size').val() == 'gb_luxe' ){
    	}
    	else if($('.mattress-size').val() == 'gb_flex' ){
    	}
    }*/

    function generateLinks(obj){
        var salenum = "";

        if($('.mattress-size').val() == 'twnmat' ){
          sizeNumber = 1;
      	  nsize = m.getNSize(sizeNumber) ;
          mattressPrice = m.getTwinPrice();
          mattressID = m.getProductID(sizeNumber);
          salenum = 1;

          adjustAdjustableRow(false);
          if (m.bedType == 1){sizeDimensions = "Twin Size Dimensions - 39” x 75” 58 lbs";}
          else if (m.bedType == 2){sizeDimensions = "Twin Size Dimensions - 38” x 75” 76 lbs";}
          else if (m.bedType == 3){sizeDimensions = "Twin Size Dimensions - 38” x 75” 76 lbs";}
          else if (m.bedType == 4){sizeDimensions = "Twin Size Dimensions - 38” x 75” 81 lbs";}
          else{sizeDimensions = "Twin Size Dimensions - 38” x 75” 58 lbs";}
          setAccessories(1);
        }
        else if($('.mattress-size').val() == 'xlmat' ){
          sizeNumber = 2;
          nsize = m.getNSize(sizeNumber) ;
          mattressPrice = m.getTwinXLPrice();
          mattressID = m.getProductID(2);

          salenum = 1;
          adjustAdjustableRow(true);
          if (m.bedType == 1){sizeDimensions = "Twin XL Size Dimensions - 38” x 80” 62 lbs";}
          else if (m.bedType == 2){sizeDimensions = "Twin XL Size Dimensions - 38” x 80” 81 lbs";}
          else if (m.bedType == 3){sizeDimensions = "Twin XL Size Dimensions - 38” x 80” 81 lbs";}
          else if (m.bedType == 4){sizeDimensions = "Twin XL Size Dimensions - 38” x 80” 81 lbs";}
          else{sizeDimensions = "Twin XL Size Dimensions - 38” x 80” 58 lbs";}
          setAccessories(2);
        }
        else if($('.mattress-size').val() == 'fllmat' ){
          sizeNumber = 3;
          nsize = m.getNSize(sizeNumber) ;
          mattressPrice = m.getFullPrice();
          mattressID = m.getProductID(3);

          salenum = 1;
          adjustAdjustableRow(false);
          if (m.bedType == 1){sizeDimensions = "Full Size Dimensions - 54” x 75” 78 lbs";}
          else if (m.bedType == 2){sizeDimensions = "Full Size Dimensions - 54” x 75” 100 lbs";}
          else if (m.bedType == 3){sizeDimensions = "Full Size Dimensions - 54” x 75” 100 lbs";}
          else {sizeDimensions = "Full Size Dimensions - 54” x 75” 58 lbs";}
          setAccessories(3);
        }
        else if($('.mattress-size').val() == 'qnnmat' ){
          sizeNumber = 4;
          nsize = m.getNSize(sizeNumber) ;
          mattressPrice = m.getQueenPrice();
          mattressID = m.getProductID(4);//will always return integer


          salenum = 2;
          adjustAdjustableRow(true);
          if (m.bedType == 1){sizeDimensions = "Queen Size Dimensions - 60” x 80” 89 lbs";}
          else if (m.bedType == 2){sizeDimensions = "Queen Size Dimensions - 60” x 80” 122 lbs";}
          else if (m.bedType == 3){sizeDimensions = "Queen Size Dimensions - 60” x 80” 122 lbs";}
          else if (m.bedType == 4){sizeDimensions = "Queen Size Dimensions - 60” x 80” 122 lbs";}
          else{sizeDimensions = "Queen Size Dimensions - 60” x 80” 89 lbs";}
          setAccessories(4);
        }
        else if($('.mattress-size').val() == 'kngmat' ){
          sizeNumber = 5;
          nsize = m.getNSize(sizeNumber) ;
          mattressPrice = m.getKingPrice();
          mattressID = m.getProductID(5);


          salenum = 2;
          adjustAdjustableRow(true);
          if (m.bedType == 1){sizeDimensions = "King Size Dimensions - 76” x 80” 112 lbs";}
          else if (m.bedType == 2){sizeDimensions = "King Size Dimensions - 76” x 80” 150 lbs";}
          else if (m.bedType == 3){sizeDimensions = "King Size Dimensions - 76” x 80” 150 lbs";}
          else if (m.bedType == 4){sizeDimensions = "King Size Dimensions - 76” x 80” 150 lbs";}
          else{sizeDimensions = "King Size Dimensions - 76” x 80” 112 lbs";}
          setAccessories(5);
        }
        else if($('.mattress-size').val() == 'ckgmat' ){
          sizeNumber = 6;
          nsize = m.getNSize(sizeNumber) ;
          mattressPrice = m.getCalKingPrice();
          mattressID = m.getProductID(6);

          salenum = 2;
          if (m.bedType == 1){sizeDimensions = "Cal King Size Dimensions - 72” x 84” 112 lbs";}
          else if (m.bedType == 2){sizeDimensions = "Cal King Size Dimensions - 72” x 84” 149 lbs";}
          else if (m.bedType == 3){sizeDimensions = "Cal King Size Dimensions - 72” x 84” 141 lbs";}
          else if (m.bedType == 4){sizeDimensions = "Cal King Size Dimensions - 72” x 84” 149 lbs";}
          else{sizeDimensions = "Cal King Size Dimensions - 72” x 84” 112 lbs";}
          setAccessories(6);
          adjustAdjustableRow(false);
        }
        else if($('.mattress-size').val() == 'spltkng' ){
          sizeNumber = 7;
          nsize = m.getNSize(sizeNumber) ;
          mattressPrice = 2*m.getTwinXLPrice();
          //2 twinxl ids
          mattressID = "2x"+m.getProductID(2);

          salenum = 2;
          if (m.bedType == 1){sizeDimensions = "Split King Size Dimensions - 76” x 80” 162 lbs";}
          else if (m.bedType == 2){sizeDimensions = "Split King Size Dimensions - 76” x 80” 162 lbs";}
          else if (m.bedType == 3){sizeDimensions = "Split King Size Dimensions - 76” x 80” 162 lbs";}
          else {sizeDimensions = "Split King Size Dimensions - 76” x 80” 162 lbs";}
          setAccessories(7);
          adjustAdjustableRow(true);
        }

        //AJAX CALL, GET ALL THE DETAILS FOR THIS COUPON BASED ON THE ID THAT IS PASSED IN
        //THIS WILL ALSO SET THE PROMO MESSAGE
        coupon = m.getCouponCode(sizeNumber) ;
        discount = m.getCouponDiscount(sizeNumber);

        negateAmounts();
        calculateTotal();
        updateUI();


		    $("#sale-sign").html( m.getPromoMessage(sizeNumber, discount, m.getCouponFreeItemAmount(sizeNumber), m.getCouponFreeItemAmountValue(sizeNumber)) );
    }

    //# sourceURL=pen.js
    function affirmUpdate (obj) {
    	$(".affirm-as-low-as").attr("data-amount", discountedPrice+"00");
      //refresh the UI
      affirm.ui.refresh();
    }

    //use this for mini add to cart sections throughout pages where the user only adds the mattress to cart
    function generateLinks_mini(obj){
          var path = window.location.pathname.toLowerCase();
          var bedID = '';
          var couponNum = 0;

          if($('.mattress-type').val() == 'gb_main' ){m = new Bed(1); $(".gpillow-title2 b").html("The GhostBed");}
          else if($('.mattress-type').val() == 'gb_luxe' ){m = new Bed(2); $(".gpillow-title2 b").html("GhostBed Luxe");}
          else if($('.mattress-type').val() == 'gb_flex' ){m = new Bed(3); $(".gpillow-title2 b").html("GhostBed Flex");}


          ///mattress/twin page
          if(path == "/mattress/twin/"){
          sizeNumber = 1;
          nsize = m.getNSize(sizeNumber) ;
          mattressPrice = m.getTwinPrice();
          mattressID = m.getProductID(sizeNumber);
          discount = m.getCouponDiscount(1) ;

          //twin will always be the first coupon
          coupon = m.getCouponCode(1);
          salenum = 1;

          			sizeDimensions = "Twin XL Size Dimensions - 38” x 75” 58 lbs";

          setAccessories_mini(1);
          mattressID = m.getProductID(sizeNumber);
          }
          ///mattress/twin-xl page
          else if(path == "/mattress/twin-xl/"){
          sizeNumber = 2;
          nsize = m.getNSize(sizeNumber) ;
          mattressPrice = m.getTwinXLPrice();


          salenum = 1;
          //adjustAdjustableRow(true);
          sizeDimensions = "Twin XL Size Dimensions - 38” x 80” 58 lbs";
          setAccessories_mini(2);
          mattressID = m.getProductID(sizeNumber);
          }
          ///mattress/full page
          else if(path == "/mattress/full/"){
          sizeNumber = 3;
          nsize = m.getNSize(sizeNumber) ;
          mattressPrice = m.getFullPrice();

          salenum = 1;
          //adjustAdjustableRow(false);
          sizeDimensions = "Full Size Dimensions - 54” x 75” 58 lbs";
          setAccessories_mini(3);
          mattressID = m.getProductID(sizeNumber);
          }
          ///mattress/queen page
          else if(path == "/mattress/queen/"){
          sizeNumber = 4;
          nsize = m.getNSize(sizeNumber) ;
          mattressPrice = m.getQueenPrice();


          salenum = 1;
          //adjustAdjustableRow(true);
          sizeDimensions = "Queen Size Dimensions - 60” x 80” 58 lbs";
          setAccessories_mini(4);
          mattressID = m.getProductID(sizeNumber);
          }
          ///mattress/king page
          else if(path == "/mattress/king/"){
          sizeNumber = 5;
          nsize = m.getNSize(sizeNumber) ;
          mattressPrice = m.getKingPrice();

          salenum = 1;
          //adjustAdjustableRow(true);
          sizeDimensions = "King Size Dimensions - 76” x 80” 112 lbs";
          setAccessories_mini(5);
          mattressID = m.getProductID(sizeNumber);
          }
          ///mattress/cal-king
          else if(path == "/mattress/california-king/"){
          sizeNumber = 6;
          nsize = m.getNSize(sizeNumber) ;
          mattressPrice = m.getCalKingPrice();

          salenum = 1;
          sizeDimensions = "Cal King Size Dimensions - 72” x 84” 112 lbs";
          setAccessories_mini(6);
          mattressID = m.getProductID(sizeNumber);
          //adjustAdjustableRow(false);

          }
          negateAmounts();
          ///mattress/cal-king
          if(path == "/mattress/split-king/"){
            sizeNumber = 7;
            nsize = m.getNSize(sizeNumber) ;
            mattressPrice = 2*m.getTwinXLPrice();
            //2 twinxl ids
            mattressID = "2x"+m.getProductID(2);

            salenum = 2;
            if (m.bedType == 1){sizeDimensions = "Split King Size Dimensions - 76” x 80” 162 lbs";}
            else if (m.bedType == 2){sizeDimensions = "Split King Size Dimensions - 76” x 80” 162 lbs";}
            else if (m.bedType == 3){sizeDimensions = "Split King Size Dimensions - 76” x 80” 162 lbs";}
            else {sizeDimensions = "Split King Size Dimensions - 76” x 80” 162 lbs";}
            //adding the adjustable base
            if($('#addadjustable').is(':checked')){
              adjustableID = m.getAccessoryID(5, sizeIndex);
              adjustablePrice = m.getAccessoryPrice(5, sizeIndex);
              adjustableAmount = 1;
            }
            else {
              adjustableID = "";
              adjustablePrice = 0;
              adjustableAmount = -1;
            }
            adjustAdjustableRow(true);
          }

          coupon = m.getCouponCode(sizeNumber) ;
          discount = m.getCouponDiscount(sizeNumber);


          calculateTotal();
          updateUI();

            $("#sale-sign").html( m.getPromoMessage(sizeNumber, discount, m.getCouponFreeItemAmount(sizeNumber), m.getCouponFreeItemAmountValue(sizeNumber)) );

          //saletext = "$"+discount+" Off";
          //dynamically set the sale text
          //$("#twofree b").text(salenum);
          //update the rest of the prices on the ui based on the
        //  pillow_price.innerHTML = "$"+m.getAccessoryPrice(1, 0);
        //  sheets_price.innerHTML = "$"+m.getAccessoryPrice(3, sizeNumber);
        //  protector_price.innerHTML = "$"+m.getAccessoryPrice(4, sizeNumber);
          adjustable_price.innerHTML = "$"+m.getAccessoryPrice(5, sizeNumber);
        //  foundation_price.innerHTML = "$"+m.getAccessoryPrice(6, sizeNumber);

          //set price dynamically on page
          var dprice = document.getElementById('dprice-linethru');
          dprice.innerHTML = "$"+totalPrice;

          //reflect price with discount amount
          var discounted__price = document.getElementById('dprice');
          discounted__price.innerHTML = "$"+discountedPrice;

          //change value for discount amount on page
          var total_discount = document.getElementById('discount');
          total_discount.innerHTML = "$"+discount+" OFF";

          //set the size dimensions for the selected sized
          var sizeline = document.getElementById('size-dimensions');
          sizeline.innerHTML = sizeDimensions;


          linksContainer.innerHTML = "<a href=\"/checkout/?fill_cart=" + mattressID + "," + pillowAmount + "x" + pillowID + "," + foundationID + "," + adjustableID + "," + sheetsAmount + "x" + sheetsID + "," + protectorAmount + "x" + protectorID + "," + "&apply_coupon="+coupon+"\" style=\"text-decoration:none;\"><span class=\"custom-cart-shop\">Add to Cart</span></a>";
    }

    $('#button-holder li a').click(function() {

      var tagID = this.attributes["id"].value;
        console.log ("it worked") ;
      //flip between 1 and 0 for the checkboxes on modals
      function changeValue (value){
        if (value == 1){return 0;}
        else {return 1;}
      }

      if (tagID=="pillow"){
        //if the pillow has already been checked
        if ( $('#addpillow').prop('checked') ) {
          swal({
            title: "GhostPillow",
            showCloseButton: true,
           // input: 'checkbox',
            html:'<p>GhostPillow’s patent-pending, heat-sensitive Phase Change material adjusts to your body heat to keep your sleep environment cool as a cucumber no matter what time it is.</p><p class="popup-pillow-price">$'+m.getAccessoryPrice(1, 0)+'</p>',
            inputPlaceholder: 'Add GhostPillow',
            imageUrl: '/dist/images/pillow-feature-home.png',
              imageWidth: 400,
              imageHeight: 200,
              allowOutsideClick: true,
              confirmButtonText: "Remove from Order",
              imageAlt: 'Custom image'
          }).then(function(result) {
            if (result.value){
              if ($('#addpillow').is(':checked')) {
                  $('#addpillow').click();
                  $('#addpillow').prop('checked', false);
                  swal({type: 'success', text: 'Item Removed!'});
              }
                else {console.log('modal was dismissed by ${result.dismiss}');}
            }
          })
        }
        //if the pillow has not already been checked
        else {
          swal({
            title: "GhostPillow",
            showCloseButton: true,
           // input: 'checkbox',
            html:'<p>GhostPillow’s patent-pending, heat-sensitive Phase Change material adjusts to your body heat to keep your sleep environment cool as a cucumber no matter what time it is.</p><p class="popup-pillow-price">$'+m.getAccessoryPrice(1, 0)+'</p>',
            inputPlaceholder: 'Add GhostPillow',
            imageUrl: '/dist/images/pillow-feature-home.png',
              imageWidth: 400,
              imageHeight: 200,
              confirmButtonText: "Add to Order",
              allowOutsideClick: true,
              imageAlt: 'Custom image'
          }).then(function(result) {
            if (result.value){
                if (!$('#addpillow').is(':checked')) {
                  $('#addpillow').click();
                  $('#addpillow').prop('checked', true);
                  swal({type: 'success', text: 'Added Successfully!'});
                }

              else {console.log('modal was dismissed by ${result.dismiss}');}
          }
          })
        }
      }

      else if (tagID=="foundation"){
        //if the pillow has already been checked
        if ( $('#addfoundation').prop('checked') ) {
          swal({
            title: "GhostBed Foundation",
            showCloseButton: true,
           // input: 'checkbox',
            html:'<p>The GhostBed Foundation is 9” high, made with 100% Canadian Spruce Wood and very supportive to help increase your mattress’s longevity and prevent sagging. The foundation can easily be assembled within minutes. </p><p class="popup-pillow-price">$'+m.getAccessoryPrice(6, sizeNumber)+'</p><p class="popup-size">Size: '+m.getNSize(sizeNumber)+'</p>',
            inputPlaceholder: 'Add Foundation',
            imageUrl: '/dist/images/Foundation_Image3.webp',
              imageWidth: 400,
              imageHeight: 200,
              confirmButtonText: "Remove from Order",
              imageAlt: 'Custom image'
          }).then(function(result) {
          if (result.value){
            if ($('#addfoundation').is(':checked')) {
              $('#addfoundation').click();
              $('#addfoundation').prop('checked', false);
              swal({type: 'success', text: 'Item Removed!'});
            }
            else {console.log('modal was dismissed by ${result.dismiss}');}

          }
          })
        }
        //if the pillow has not already been checked
        else {
          swal({
            title: "GhostBed Foundation",
            showCloseButton: true,
           // input: 'checkbox',
            html:'<p>The GhostBed Foundation is 9” high, made with 100% Canadian Spruce Wood and very supportive to help increase your mattress’s longevity and prevent sagging. The foundation can easily be assembled within minutes. </p><p class="popup-pillow-price">$'+m.getAccessoryPrice(6, sizeNumber)+'</p><p class="popup-size">Size: '+m.getNSize(sizeNumber)+'</p>',
            inputPlaceholder: 'Add GhostPillow',
            imageUrl: '/dist/images/Foundation_Image3.webp',
              imageWidth: 400,
              imageHeight: 200,
              confirmButtonText: "Add to Order",
              imageAlt: 'Custom image'
          }).then(function(result) {
            if (result.value){
                if (!$('#addfoundation').is(':checked')) {
                  $('#addfoundation').click();
                  $('#addfoundation').prop('checked', true);
                  swal({type: 'success', text: 'Added Successfully!'});
                }
                else {console.log('modal was dismissed by ${result.dismiss}');}

            }
          })
        }
      }

      else if (tagID=="sheets"){
        //if the pillow has already been checked
        if ( $('#addsheets').prop('checked') ) {
          swal({
            title: "GhostBed Sheets",
            showCloseButton: true,
           // input: 'checkbox',
            html:'<p>The GhostBed Luxury Sheet Set comes with pillow cases, top & fitted sheet - made from premium Supima Cotton and revolutionary Tencel Fiber, with 50% more absorbance than regular cotton, complete with a silky smooth feel.</p><p class="popup-pillow-price">$'+m.getAccessoryPrice(2, sizeNumber)+'</p><p class="popup-size">Size: '+m.getNSize(sizeNumber)+'</p>',
            inputPlaceholder: 'Add Sheets',
            imageUrl: '/dist/images/transparent-sheets.png',
              imageWidth: 400,
              imageHeight: 200,
              confirmButtonText: "Remove from Order",
              imageAlt: 'Custom image'
          }).then(function(result) {
          if (result.value){
            if ($('#addsheets').is(':checked')) {
              $('#addsheets').click();
              $('#addsheets').prop('checked', false);
              swal({type: 'success', text: 'Item Removed!'});
            }
            else {console.log('modal was dismissed by ${result.dismiss}');}

          }
          })
        }
        //if the pillow has not already been checked
        else {
          swal({
            title: "GhostBed Sheets",
            showCloseButton: true,
           // input: 'checkbox',
            html:'<p>The GhostBed Luxury Sheet Set comes with pillow cases, top & fitted sheet - made from premium Supima Cotton and revolutionary Tencel Fiber, with 50% more absorbance than regular cotton, complete with a silky smooth feel.</p><p class="popup-pillow-price">$'+m.getAccessoryPrice(2, sizeNumber)+'</p><p class="popup-size">Size: '+m.getNSize(sizeNumber)+'</p>',
            inputPlaceholder: 'Add Sheets',
            imageUrl: '/dist/images/transparent-sheets.png',
              imageWidth: 400,
              imageHeight: 200,
              confirmButtonText: "Add to Order",
              imageAlt: 'Custom image'
          }).then(function(result) {
          if (result.value){
            if (!$('#addsheets').is(':checked')) {
              $('#addsheets').click();
              $('#addsheets').prop('checked', true);
              swal({type: 'success', text: 'Added Successfully!'});
            }
            else {console.log('modal was dismissed by ${result.dismiss}');}
           }
          })
        }
      }

      else if (tagID=="adjustable"){
        //if the pillow has already been checked
        if ( $('#addadjustable').prop('checked') ) {
          swal({
            title: "GhostBed Adjustable Base",
            showCloseButton: true,
           // input: 'checkbox',
            html:'<p>Complete with full head and foot adjustability, the GhostBed Adjustable Power Base Bed Frame provides infinite ergonomic positions, whisper-like quiet massage technology, under bed LED lighting, USB ports, wireless remote control and more. </p><p class="popup-pillow-price">$'+m.getAccessoryPrice(5, sizeNumber)+'</p><p class="popup-size">Size: '+m.getNSize(sizeNumber)+'</p>',
            inputPlaceholder: 'Add Adjustable Base',
            imageUrl: '/dist/images/main_adjustable.png',
              imageWidth: 400,
              imageHeight: 200,
              confirmButtonText: "Remove from Order",
              imageAlt: 'Custom image'
          }).then(function(result) {
            var value =  $("#swal-adjustable").attr('value');
            if (!$('#swal-adjustable').is(':checked')){value = changeValue(value);}

          if (result.value){
            if ($('#addadjustable').is(':checked')) {
              $('#addadjustable').click();
              $('#addadjustable').prop('checked', false);
              swal({type: 'success', text: 'Item Removed!'});
            }
            else {console.log('modal was dismissed by ${result.dismiss}');}
          }
          })
        }
        //if the pillow has not already been checked
        else {
          swal({
            title: "GhostBed Adjustable Base",
            showCloseButton: true,
           // input: 'checkbox',
            html:'<p>Complete with full head and foot adjustability, the GhostBed Adjustable Power Base Bed Frame provides infinite ergonomic positions, whisper-like quiet massage technology, under bed LED lighting, USB ports, wireless remote control and more. </p><p class="popup-pillow-price">$'+m.getAccessoryPrice(5, sizeNumber)+'</p><p class="popup-size">Size: '+m.getNSize(sizeNumber)+'</p>',
            inputPlaceholder: 'Add Adjustable Base',
            imageUrl: '/dist/images/main_adjustable.png',
              imageWidth: 400,
              imageHeight: 200,
              confirmButtonText: "Add to Order",
              imageAlt: 'Custom image'
          }).then(function(result) {
          if (result.value){
            if (!$('#addadjustable').is(':checked')) {
              $('#addadjustable').click();
              $('#addadjustable').prop('checked', true);
              swal({type: 'success', text: 'Added Successfully!'});
            }
            else {console.log('modal was dismissed by ${result.dismiss}');}
          }
          })
        }
      }

      else if (tagID=="protector"){
        //if the pillow has already been checked
        if ( $('#addprotector').prop('checked') ) {
          swal({
            title: "GhostBed Protector",
            showCloseButton: true,
           // input: 'checkbox',
            html:'<p>The GhostBed Mattress Protector is 100% waterproof with cooling features to keep you comfortable throughout the night. The protector offers premium protection, helping your mattress stay clean and dry.</p><p class="popup-pillow-price">$'+m.getAccessoryPrice(4, sizeNumber)+'</p><p class="popup-size">Size: '+m.getNSize(sizeNumber)+'</p>',
            inputPlaceholder: 'Add Protector',
            imageUrl: '/dist/images/transparent-protector-set.png',
              imageWidth: 400,
              imageHeight: 200,
              confirmButtonText: "Remove from Order",
              imageAlt: 'Custom image'
          }).then(function(result) {
          if (result.value){
            if ($('#addprotector').is(':checked')) {
              $('#addprotector').click();
              $('#addprotector').prop('checked', false);
              swal({type: 'success', text: 'Item Removed!'});
            }
            else {console.log('modal was dismissed by ${result.dismiss}');}
          }
          })
        }
        //if the pillow has not already been checked
        else {
          swal({
            title: "GhostBed Protector",
            showCloseButton: true,
           // input: 'checkbox',
            html:'<p>The GhostBed Mattress Protector is 100% waterproof with cooling features to keep you comfortable throughout the night. The protector offers premium protection, helping your mattress stay clean and dry.</p><p class="popup-pillow-price">$'+m.getAccessoryPrice(4, sizeNumber)+'</p><p class="popup-size">Size: '+m.getNSize(sizeNumber)+'</p>',
            inputPlaceholder: 'Add Protector',
            imageUrl: '/dist/images/transparent-protector-set.png',
              imageWidth: 400,
              imageHeight: 200,
              confirmButtonText: "Add to Order",
              imageAlt: 'Custom image'
          }).then(function(result) {
          if (result.value){
            if (!$('#addprotector').is(':checked')) {
              $('#addprotector').click();
              $('#addprotector').prop('checked', true);
              swal({type: 'success', text: 'Added Successfully!'});
            }
            else {console.log('modal was dismissed by ${result.dismiss}');}
          }
          })
        }
      }
    });



    $('.options').click(function(){
        if(!$(this).is(':checked')) {
             if (this.id=="addpillow")
             {
             	$('#swal-pillow').prop('checked', false);
             }
             else if (this.id=="addfoundation")
             {
             	$('#swal-foundation').prop('checked', false);
             }
             else if (this.id=="addsheets")
             {
             	$('#swal-sheets').prop('checked', false);
             }
             else if (this.id=="addprotector")
             {
             	$('#swal-protector').prop('checked', false);
             }
        }
        else if($(this).is(':checked')) {
             if (this.id=="addpillow")
             {
    			        $('#swal-pillow').prop('checked', true);
             }
             else if (this.id=="addfoundation")
             {
             	 $('#swal-foundation').prop('checked', true);
             }
             else if (this.id=="addsheets")
             {
             	  $('#swal-sheets').prop('checked', true);
             }
             else if (this.id=="addprotector")
             {
             	    $('#swal-protector').prop('checked', true);
             }
        }
    });


            $('.swal2-input').change(function() {
              if (!$(this).is(':checked') && $('.swal2-confirm').html() == 'Added to Order'){
                $('.swal2-confirm').innerHTML('Remove from Order');
              }
              else if ($(this).is(':checked') && $('.swal2-confirm').html() == 'Remove from Order'){
                $('.swal2-confirm').innerHTML('Added to Order');
              }

            });
            //on click of the underlined link to show the popup
            //will either load witht he checkbox checked or unchecked depending if the itme has already been added or not

});
