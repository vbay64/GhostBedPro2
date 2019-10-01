<?php

/***********************************************************************************************
enqueues Section
************************************************************************************************/

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
if ( ! function_exists( 'neve_child_load_css' ) ):
/**
	 * Load CSS file.
	 */
	 // include custom jQuery
 function include_custom_jquery() {

	//wp_deregister_script('jquery');
	wp_enqueue_script('jquery-custom', '//ajax.googleapis.com/ajax/libs/jquery/3.1.1/jquery.min.js', array(), '', false);
		//wp_deregister_script('jquery');
    //wp_enqueue_script('jquery', '//ajax.googleapis.com/ajax/libs/jquery/3.1.1/jquery.min.js', array(), '', false);
	  //wp_enqueue_script('jquery');

 }
 add_action('wp_enqueue_scripts', 'include_custom_jquery');


function _themename_assets() {
	wp_enqueue_style( 'neve-child-master', get_template_directory_uri() . '/style.css', array(), NEVE_VERSION );
	wp_enqueue_style( 'neve-child-master', '/wp-content/themes/neve-child-master/style.css', array(), NEVE_VERSION );
	wp_enqueue_style( 'neve-child-master-min', '/wp-content/themes/neve-child-master/style.min.css', array() );
	wp_enqueue_style( 'compiled-main-file', '/dist/main.min.css', array() );

	//enqueue slick for the review carousels
	wp_enqueue_style( 'slick-css', '//cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css', array() );
	wp_enqueue_style( 'slick-theme-css', '//cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick-theme.css', array() );
	wp_enqueue_script( 'slick-js','//cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.min.js', array(),'', true );

	//enqueue slick for the bootstrap4
	wp_enqueue_style('bootstrap4', '//stackpath.bootstrapcdn.com/bootstrap/4.1.1/css/bootstrap.min.css');
	wp_enqueue_script( 'boot2','//cdnjs.cloudflare.com/ajax/libs/popper.js/1.14.3/umd/popper.min.js', array( 'jquery' ),'',true );
	wp_enqueue_script( 'boot3','//stackpath.bootstrapcdn.com/bootstrap/4.1.1/js/bootstrap.min.js', array(),'' ,true );

	//enqueue slick for the fancybox
	wp_enqueue_style('fancybox', '//cdnjs.cloudflare.com/ajax/libs/fancybox/3.2.5/jquery.fancybox.min.css');
	wp_enqueue_script( 'fancybox-js','//cdnjs.cloudflare.com/ajax/libs/fancybox/3.2.5/jquery.fancybox.min.js', array(),'', true );

	//enqueue slick for the Lightbox
	wp_enqueue_style('lightbox', '/dist/css/flickity.min.css');
	wp_enqueue_script( 'lightbox-js','/dist/js/lightbox.js', array(),'', true );

	//enqueue slick for the modal / sweet alert
	wp_enqueue_script( 'fsweetalert-1','//unpkg.com/sweetalert2@7.11.0/dist/sweetalert2.all.js', array(),'', true );
//	wp_enqueue_script( 'fsweetalert-2','//ajax.googleapis.com/ajax/libs/jquery/2.1.1/jquery.min.js', array(),'', true );

	//enqueue slick for flickcity
	wp_enqueue_style('flickity-css', 'https://unpkg.com/flickity@2/dist/flickity.min.css');
	wp_enqueue_script( 'flickity-js','https://unpkg.com/flickity@2.2.1/dist/flickity.pkgd.min.js', array(),'', true );

}
add_action('wp_enqueue_scripts', '_themename_assets', 10);
add_action('wp_enqueue_styles', '_themename_assets', 10);


function neve_child_load_css() {
	wp_enqueue_style( 'neve-child-master', get_template_directory_uri() . '/style.css', array(), NEVE_VERSION );
	wp_enqueue_style( 'neve-child-master-min', get_template_directory_uri() . '/style.min.css', array(), NEVE_VERSION );
}
endif;
add_action( 'wp_enqueue_scripts', 'neve_child_load_css', 10 );


function enqueue_load_fa()
{
	wp_enqueue_style( 'load-fa', 'https://use.fontawesome.com/releases/v5.0.13/css/all.css' );
}
//enqueues our external font awesome stylesheet
add_action( 'wp_enqueue_scripts', 'enqueue_load_fa' );

//enqueues js for webp
add_action( 'wp_enqueue_scripts', 'enqueue_load_modeniz' );
function enqueue_load_modeniz() {	wp_enqueue_script( 'mod','/src/js/modernizr-custom.js', array(),'',false );}
/* **********************************************************************************************
End for above
************************************************************************************************/

/***********************************************************************************************
Dequeu Section
************************************************************************************************/
add_action( 'wp_enqueue_scripts', 'wpdocs_dequeue_script', 100 );
function wpdocs_dequeue_script() {
    if( !is_page( array( '42140', '42155', '42276', '43035') )){
        wp_dequeue_script( 'contact-form-7' );
        wp_dequeue_style( 'contact-form-7' );
       }
	   if ( is_front_page() ) {
         wp_dequeue_style( 'angelleye-express-checkout-css' );
				 wp_dequeue_style( 'wp-block-library' );
				 wp_dequeue_style( 'wc-block-style' );
				 wp_dequeue_style( 'woocommerce-layout' );
				 wp_dequeue_style( 'woocommerce-smallscreen' );
				 wp_dequeue_style( 'woocommerce-general' );
				 wp_dequeue_style( 'woocommerce-inline' );
				 wp_dequeue_style( 'angelleye-express-checkout-css' );
				 wp_dequeue_style( 'angelleye-express-checkout-css' );
				 wp_dequeue_style( 'heateor_sss_frontend_css' );
         wp_dequeue_style( 'heateor_sss_sharing_default_svg' );
				 wp_dequeue_style( 'wc-bundle-style' );


				 wp_dequeue_script( 'zibby_config' );
				 wp_dequeue_script( 'zibby_js' );
				 wp_dequeue_script( 'heateor_sss_sharing_js' );
				 wp_dequeue_script( 'woocommerce' );
				 wp_dequeue_script( 'angelleye_frontend' );
				 wp_dequeue_script( 'yquery' );
				 wp_dequeue_script( 'google-recaptcha' );
				 wp_dequeue_script( 'wc-authorize-net-aim' );
				 wp_dequeue_script( 'wc-authorize-net-aim-accept-js' );



    }
}




/* **********************************************************************************************
End for above
************************************************************************************************/

//remove auto adding p tags
remove_filter( 'the_content', 'wpautop' );





/***********************************************************************************************
 AJAX function called when attempting to remove a free item the order
************************************************************************************************/
add_action('wp_ajax_add_substitute_coupon', 'add_substitute_coupon' );
add_action('wp_ajax_nopriv_add_substitute_coupon', 'add_substitute_coupon' );
function add_substitute_coupon()
{
	$cart = WC()->instance()->cart;

	$coupons_count = count( $cart->get_applied_coupons() );

	$i = 1;
	$coupons_list = '';

	//gets the currently applied coupon that we're about to remove
	foreach( $cart->get_applied_coupons() as $coupon)
	{
		$coupons_list .=  $coupon;
		if( $i < $coupons_count )
			$coupons_list .= ', ';
		$i++;
	}

	//removes the current coupon first, thus removing the free item
	$cart->remove_coupons();

	//lastly, adds the copy of the coupon with only the monetary discount
	//all copy coupons are named the same as the original coupon, in this case i just added "_test" at the end of the copy coupons
	//we'll probably change the naming mechanism later
	//
	//code of the new coupon we're gonna apply
	//do stands for 'Discount Only'
	$code = $coupons_list."DO" ;

	//coupon object we're gonna apply
	$coupon = new WC_Coupon($code);

	//old coupon we're gonna remove
	$oldcoupon = new WC_Coupon($coupons_list);

	$coupon_post = get_post($coupon->get_id());

	if ($coupon_post)
	{
		$cart->add_discount( $code );
	}
	//else create the coupon dynamically, should now exist in the database
	else
	{
		$discount_type = 'fixed_product'; // Type: fixed_cart, percent, fixed_product, percent_product

		$coupon = array(
			'post_title' => $code,
			'post_content' => '',
			'post_status' => 'publish',
			'post_author' => 1,
			'post_type'		=> 'shop_coupon',
			'post_excerpt' => __('COPY OF THE FOLLOWING, WITH NO FREE ITEM:  '.$oldcoupon->get_description())
		);

		$new_coupon_id = wp_insert_post( $coupon );

		$individual_usage = $oldcoupon->get_individual_use() ? 'yes' : 'no' ;

		// Add meta
		update_post_meta( $new_coupon_id, 'discount_type', $oldcoupon->get_discount_type() );
		update_post_meta( $new_coupon_id, 'coupon_amount', $oldcoupon->get_amount() );
		update_post_meta( $new_coupon_id, 'individual_use', $individual_usage );
		update_post_meta( $new_coupon_id, 'product_ids', get_post_meta( $oldcoupon->get_id() , 'product_ids', true ) );
		update_post_meta( $new_coupon_id, 'usage_limit_per_user', '1' );
		update_post_meta( $new_coupon_id, 'expiry_date', $oldcoupon->get_date_expires() );
		update_post_meta( $new_coupon_id, 'apply_before_tax', $oldcoupon-> apply_before_tax() );
		update_post_meta( $new_coupon_id, 'free_shipping', $oldcoupon->get_free_shipping() );

		//finally, apply the coupon to the cart
		$cart->add_discount( $code );
	}
	return true;
}


/* **********************************************************************************************
Free product increase by two instead of one
************************************************************************************************/


add_filter( 'wjecf_free_product_amount_for_coupon', function ( $amount, $coupon ) {
   /* if ( $coupon->get_code() == 'presfxfull' || $coupon->get_code() == 'presfxsale' || $coupon->get_code() == 'presclfull' || $coupon->get_code() == 'presclsale' || $coupon->get_code() == 'preslxfull' || $coupon->get_code() == 'preslxsale' || $coupon->get_code() == 'springclsale' || $coupon->get_code() == 'springlxsale' || $coupon->get_code() == 'springfxsale' || $coupon->get_code() == 'springclsale-bx50' || $coupon->get_code() == 'springlxsale-bx50' || $coupon->get_code() == 'springfxsale-bx50' || $coupon->get_code() == 'newyearlxsale' ) {
      $amount *= 2;
    }*/

	//no longer checking by manually added coupon codes, dynamically check by meta data for double free products instead
	if ( WJECF_Wrap( $coupon )->get_meta( '_wjecf_double_free_products' ) === 'yes' ){return $amount*2;}

    return $amount;
  }, 10, 2 );


/************************************************************************************************
End for above
*********************************************************************************************** */

/* **********************************************************************************************
End for above
************************************************************************************************/

/************************************************************************************************
End for above
*********************************************************************************************** */
/************************************************************************************************
FUNCTIONS TO UPDATE FOR NEW PROMOS
1.) get_coupon_value( $id );
	--- PARAMETERS: $id, non-integer string value passed in, represents mattress ID.
	--- RETURNS: integer value of stipulated coupon based on mattress ID passed in

2.) get_coupon_code( $id );
	--- PARAMETERS: $id, non-integer string value passed in, represents mattress ID.
	--- RETURNS: string value name of mattress coupon based on mattress ID passed in

3.) get_sale_name() ;
	--- PARAMETERS: none
	--- RETURNS: string value of current promo title
*********************************************************************************************** */

function get_coupon_value ( $id ){
	switch ($id) {
			//twin
		case "90":
			$coupon = new WC_Coupon( 'LABORCLSAVE' );
			return $coupon->get_amount();

			//twin xl
		case "83":
			$coupon = new WC_Coupon( 'LABORCLSAVE' );
			return $coupon->get_amount();

			//full
		case "118":
			$coupon = new WC_Coupon( 'LABORCLSAVE' );
			return $coupon->get_amount();

			//queen
		case "146":
			$coupon = new WC_Coupon( 'LABORCLSALE' );
			return $coupon->get_amount();

			//king
		case "132":
			$coupon = new WC_Coupon( 'LABORCLSALE' );
			return $coupon->get_amount();

			//california king
		case "104":
			$coupon = new WC_Coupon( 'LABORCLSALE' );
			return $coupon->get_amount();

			//split king
		case "2x83":
			$coupon = new WC_Coupon( 'LABORCLSPLIT' );
			return $coupon->get_amount();

			//twin LUXE
		case "168":
			$coupon = new WC_Coupon( 'LABORLXSAVE' );
			return $coupon->get_amount();

			//twin xl LUXE
		case "170":
			$coupon = new WC_Coupon( 'LABORLXSAVE' );
			return $coupon->get_amount();

			//full LUXE
		case "171":
			$coupon = new WC_Coupon( 'LABORLXSAVE' );
			return $coupon->get_amount();

			//queen LUXE
		case "172":
			$coupon = new WC_Coupon( 'LABORLXSALE' );
			return $coupon->get_amount();

			//king LUXE
		case "173":
			$coupon = new WC_Coupon( 'LABORLXSALE' );
			return $coupon->get_amount();

			//california king LUXE
		case "174":
			$coupon = new WC_Coupon( 'LABORLXSALE' );
			return $coupon->get_amount();

			//split king LUXE
		case "2x170":
			$coupon = new WC_Coupon( 'LABORLXSPLIT' );
			return $coupon->get_amount();

			//twin FLEX
		case "220":
			$coupon = new WC_Coupon( 'LABORFXSAVE' );
			return $coupon->get_amount();

			//twin xl FLEX
		case "222":
			$coupon = new WC_Coupon( 'LABORFXSAVE' );
			return $coupon->get_amount();

			//full FLEX
		case "223":
			$coupon = new WC_Coupon( 'LABORFXSAVE' );
			return $coupon->get_amount();

			//queen FLEX
		case "224":
			$coupon = new WC_Coupon( 'LABORFXSALE' );
			return $coupon->get_amount();

			//king FLEX
		case "225":
			$coupon = new WC_Coupon( 'LABORFXSALE' );
			return $coupon->get_amount();

			//california king FLEX
		case "226":
			$coupon = new WC_Coupon( 'LABORFXSALE' );
			return $coupon->get_amount();

			//split king FLEX
		case "2x222":
			$coupon = new WC_Coupon( 'LABORFXSPLIT' );
			return $coupon->get_amount();

			//twin MATRIX
		case "266":
			$coupon = new WC_Coupon( 'JULY4GBFSAVE' );
			return $coupon->get_amount();

			//twin xl MATRIX
		case "267":
			$coupon = new WC_Coupon( 'JULY4GBFSAVE' );
			return $coupon->get_amount();

			//full MATRIX
		case "268":
			$coupon = new WC_Coupon( 'JULY4GBFSAVE' );
			return $coupon->get_amount();

			//queen MATRIX
		case "269":
			$coupon = new WC_Coupon( 'JULY4GBFSALE' );
			return $coupon->get_amount();

			//king MATRIX
		case "270":
			$coupon = new WC_Coupon( 'JULY4GBFSALE' );
			return $coupon->get_amount();

			//california king MATRIX
		case "271":
			$coupon = new WC_Coupon( 'JULY4GBFSALE' );
			return $coupon->get_amount();

			//split king MATRIX
		case "2x267":
			$coupon = new WC_Coupon( 'JULY4GBFSPLIT' );
			return $coupon->get_amount();

		default:
			return 0 ;
	}
	return 0 ;
}

function get_coupon_code ( $id ){
	switch ($id) {
			//twin
		case "90":
			return 'LABORCLSAVE' ;

			//twin xl
		case "83":
			return 'LABORCLSAVE' ;

			//full
		case "118":
			return 'LABORCLSAVE' ;

			//queen
		case "146":
			return 'LABORCLSALE';

			//king
		case "132":
			return 'LABORCLSALE';

			//california king
		case "104":
			return 'LABORCLSALE';

			//split king
		case "2x83":
			return 'LABORCLSPLIT';

			//twin LUXE
		case "168":
			return 'LABORLXSAVE';

			//twin xl LUXE
		case "170":
			return 'LABORLXSAVE';

			//full LUXE
		case "171":
			return 'LABORLXSAVE';

			//queen LUXE
		case "172":
			return 'LABORLXSALE';

			//king LUXE
		case "173":
			return 'LABORLXSALE';

			//california king LUXE
		case "174":
			return 'LABORLXSALE';

			//split king LUXE
		case "2x170":
			return 'LABORLXSPLIT';

			//twin FLEX
		case "220":
			return 'LABORFXSAVE';

			//twin xl FLEX
		case "222":
			return 'LABORFXSAVE';

			//full FLEX
		case "223":
			return 'LABORFXSAVE';

			//queen FLEX
		case "224":
			return 'LABORFXSALE';

			//king FLEX
		case "225":
			return 'LABORFXSALE';

			//california king FLEX
		case "226":
			return 'LABORFXSALE';

			//split king FLEX
		case "2x222":
			return 'LABORFXSPLIT';

			//twin MATRIX
		case "266":
			return 'JULY4GBFSAVE';

			//twin xl MATRIX
		case "267":
			return 'JULY4GBFSAVE';

			//full MATRIX
		case "268":
			return 'JULY4GBFSAVE';

			//queen MATRIX
		case "269":
			return 'JULY4GBFSALE';

			//king MATRIX
		case "270":
			return 'JULY4GBFSALE';

			//california king MATRIX
		case "271":
			return 'JULY4GBFSALE';

			//split king MATRIX
		case "2x267":
			return 'JULY4GBFSPLIT';


		default:
			return 0 ;
	}
	return 0 ;
}

function get_free_item_type ( $code ){
	$free_product_ids = WJECF_API()->get_coupon_free_product_ids( $code ) ;
	$check = array();

	//return array of categories for which this free product falls under
	$categories = array();
	$i = 1 ;
	foreach( wp_get_post_terms( $free_product_ids[0], 'product_cat' ) as $term ){
        if( $term ){
            $categories[0] = $term->name ; // product category name
			break;
			//return json_encode($term->name);
        }
		$i++;
    }

	//only need to check the first one since each product only has 1 category
	//Switch statment checking item type by category
	switch ($categories[0]) {
		case  "Pillow":
			return json_encode('GhostPillow(s)');
		case  "Protector":
			return json_encode('Protector(s)');
		case  "Fauxpillow":
			return json_encode('Faux-Down Pillow(s)');
		case  "Sheet Set":
			return json_encode('Ghost Sheet Set(s)');
		case  null:
			return json_encode('returning null');
		default: return json_encode('Product(s)');
	}
	//this return statement only runs if no return from the case statements, error message only
	return json_encode('Error: No Item Type Found');
}


function get_sale_name (){
	//edit this every time we change the sale, this gets passed to the master file when updating the promo title line on the product pages
	return json_encode('FALL SALE!');
}

//get the numerical amount of the free products that are offered with the given coupon
function get_coupon_free_item_amount ( $code ){
	$free_product_ids = WJECF_API()->get_coupon_free_product_ids( $code ) ;

	$c = new WC_Coupon($code);
	if ( WJECF_Wrap( $c )->get_meta( '_wjecf_double_free_products' ) === 'yes' ){return 2;}

	return count($free_product_ids);
}

//get the numerical price value total of the free products that are offered with the given coupon
function get_coupon_free_item_amount_value ( $code ){
	$free_product_ids = WJECF_API()->get_coupon_free_product_ids( $code ) ;
	$free_product_price_amount = 0 ;

	foreach ($free_product_ids as $id) {
		$free_product_price_amount += wc_get_product( $id )->get_regular_price();
	}

	$c = new WC_Coupon($code);
	if ( count($free_product_ids) == 1 && WJECF_Wrap( $c )->get_meta( '_wjecf_double_free_products' ) === 'yes' ){$free_product_price_amount = 2*$free_product_price_amount;}

	return $free_product_price_amount;
}

/***********************************************************************************************
Custom shortcode functionality:
[get_gb_price id="__PRODUCT_ID__" coupon="__TRUE OR FALSE___"]
Pass in product ID alone to return regular, non-discounted price of that product.
Pass in product ID and coupon="true" to return already discounted price of that product with its corresponding coupon
Pass in 'times' to determine how many times to multiple that price by. Used for split king sizes. Defaults to 1 if not used.

Helper functions::
Coupon value is returned from get_coupon_value(id) function
Coupon code is returned from get_coupon_code(id) function
************************************************************************************************/
function get_gb_price( $atts ) {
	$a = shortcode_atts( array(
		'id' => '',
		'coupon' => '',
		'times' => 1,
	), $atts );
	//check that id is not null
	if($a['id'] == null || $a['id'] == ''){return 0;}

	if ($a['coupon'] !== '' && $a['coupon'] == 'true'){return $a['times']*(wc_get_product( $a['id'] )->get_regular_price() - get_coupon_value($a['id']));}

	else {return $a['times']*(wc_get_product( $a['id'] )->get_regular_price());}
}
add_shortcode( 'get_gb_price', 'get_gb_price' );

/************************************************************************************************
End for above
*********************************************************************************************** */



/***********************************************************************************************
 Stripe apple checkout
 added 7/18/2019 by Jean
 Modify:
************************************************************************************************/

add_filter( 'wc_stripe_show_payment_request_on_checkout', '__return_true' );
remove_action( 'woocommerce_proceed_to_checkout', array( WC_Stripe_Payment_Request::instance(), 'display_payment_request_button_html' ), 1 );
remove_action( 'woocommerce_proceed_to_checkout', array( WC_Stripe_Payment_Request::instance(), 'display_payment_request_button_separator_html' ), 2 );
/************************************************************************************************
End for above
************************************************************************************************/

/***********************************************************************************************
 Reorder checkout page
 added at 4:14pm on 7/18/2019 by Jean
 Modify:
************************************************************************************************/
function gb_move_checkout_field( $fields  ) {
    $fields['billing_email']['priority'] = 25;
    $fields['billing_phone']['priority'] = 26;
    return $fields;
}

add_filter( 'woocommerce_billing_fields', 'gb_move_checkout_field', 10, 1 );

// Hook in
add_filter( 'woocommerce_checkout_fields' , 'gb_label_side_by_side_checkout_fields' );

// Our hooked in function - $fields is passed via the filter!
function gb_label_side_by_side_checkout_fields( $fields ) {
    $fields['billing']['billing_email']['class'] = array('form-row-first');
    $fields['billing']['billing_phone']['class'] = array('form-row-last');
    $fields['billing']['billing_state']['class'] = array('form-row-first');
    $fields['billing']['billing_postcode']['class'] = array('form-row-last');
    return $fields;
}

// Hook in
add_filter( 'woocommerce_checkout_fields' , 'gb_label_side_by_side_shipping_fields' );

// Our hooked in function - $fields is passed via the filter!
function gb_label_side_by_side_shipping_fields( $fields ) {
    $fields['shipping']['shipping_state']['class'] = array('form-row-first');
    $fields['shipping']['shipping_postcode']['class'] = array('form-row-last');
    return $fields;
}


/************************************************************************************************
End for above
************************************************************************************************/

/* ***********************************************************************************************
Woocommerce checkout Page remove the order note and more field athe bottom
added at 4:14pm on 7/18/2019 by Jean
Modify:
************************************************************************************************/

// Hook in
add_filter( 'woocommerce_checkout_fields' , 'custom_override_checkout_fields' );

// Our hooked in function - $fields is passed via the filter!
function custom_override_checkout_fields( $fields ) {
     unset($fields['order']['order_comments']);
		 unset($fields['billing']['billing_country']);
		 unset($fields['shipping']['shipping_country']);
		 unset($fields['billing']['billing_company']);

     return $fields;
}
/************************************************************************************************
End for above
*********************************************************************************************** */


/* **********************************************************************************************
Woocommerce cart and ceckout Page to auto update the quantity
added at 4:46pm on 7/18/2019 by Jean
Modify:
************************************************************************************************/
add_action( 'wp_footer', 'bbloomer_cart_refresh_update_qty' );

function bbloomer_cart_refresh_update_qty() {
    if (is_checkout() || is_cart()) {
        ?>
        <script type="text/javascript">
            jQuery('div.woocommerce').on('change', 'input.qty', function(){
                jQuery("[name='update_cart']").trigger("click");
            });
        </script>
        <?php
    }
}

/************************************************************************************************
End for above
*********************************************************************************************** */

/* **********************************************************************************************
Woocomerce coupon
added at 4:59pm on 7/18/2019 by Jean
Modify: 9/13/2019 at 3:34 by  jean -- Comment out remove and add action
************************************************************************************************/
//remove_action( 'woocommerce_before_checkout_form', 'woocommerce_checkout_coupon_form');
//add_action( 'woocommerce_after_checkout_form', 'woocommerce_checkout_coupon_form' );
/**
 * Need the jQuery UI library for dialogs.
 **/
 function gb_scripts() {
 	if(is_page('14')){
 				wp_enqueue_script('jquery-ui-dialog');
 	}
}
 add_action('wp_enqueue_scripts', 'gb_scripts');
/**
 * Processing before the checkout form to:
 * 1. Hide the existing Click here link at the top of the page.
 * 2. Instantiate the jQuery dialog with contents of
 *    form.checkout_coupon which is in checkout/form-coupon.php.
 * 3. Bind the Click here link to toggle the dialog.
 **/
function gb_wc_show_coupon_js() {
    /* Hide the Have a coupon? Click here to enter your code section
     * Note that this flashes when the page loads and then disappears.
     * Alternatively, you can add a filter on
     * woocommerce_checkout_coupon_message to remove the html. */
    wc_enqueue_js('$("a.showcoupon").parent().hide();');

    /* Use jQuery UI's dialog feature to load the coupon html code
     * into the anchor div. The width controls the width of the
     * modal dialog window. Check here for all the dialog options:
     * http://api.jqueryui.com/dialog/ */
    wc_enqueue_js('dialog = $("form.checkout_coupon").dialog({
                       autoOpen: false,
                       width: 500,
                       minHeight: 0,
                       modal: false,
                       appendTo: "#coupon-anchor",
                       position: { my: "left", at: "left", of: "#coupon-anchor"},
                       draggable: false,
                       resizable: false,
                       dialogClass: "coupon-special",
                       closeText: "Close",
                       buttons: {}});');

    /* Bind the Click here to enter coupon link to load the
     * jQuery dialog with the coupon code. Note that this
     * implementation is a toggle. Click on the link again
     * and the coupon field will be hidden. This works in
     * conjunction with the hidden close button in the
     * optional CSS in style.css shown below. */
    wc_enqueue_js('$("#show-coupon-form").click( function() {
                       if (dialog.dialog("isOpen")) {
                           $(".checkout_coupon").hide();
                           dialog.dialog( "close" );
                       } else {
                           $(".checkout_coupon").show();
                           dialog.dialog( "open" );
                       }
                       return false;});');
}
add_action('woocommerce_after_checkout_form', 'gb_wc_show_coupon_js', 10);


/**
 * Show a coupon link above the order details section.
 * This is the 'coupon-anchor' div which the modal dialog
 * window will attach to.
 **/
function gb_wc_show_coupon() {
    global $woocommerce;

    if ($woocommerce->cart->needs_payment()) {
        echo '<p id="show-coupon-form" style="padding-bottom: 5px; margin-top:10px; margin-bottom:20px;"> Have a coupon? <a href="#" id="show-coupon-form">Click here to enter your code</a>.</p><div id="coupon-anchor"></div>';
    }
}
add_action('woocommerce_review_order_before_payment', 'gb_wc_show_coupon', 10);

/************************************************************************************************
End for above
*********************************************************************************************** */

/************************************************************************************************
Express checkout section
added 7/24/2019 at 10:26am by Jean
Modify:
************************************************************************************************/
  function output_opening_div() {
    //echo'<div class="log-out-az" style="display:none;"><a href="/checkout/?amazon_payments_advanced=true&amp;amazon_logout=true" id="amazon-logout">Log out »</a></div>';
    echo '<div class="ec col"> <p>Express Checkout</p>';
}
function ouput_closing_div() {
    echo '
    </div>
    <!-- /.express-section -->';
}
function new_billing_details(){
	echo '<h3>Billing Details</h3>';
}
add_action( 'woocommerce_before_checkout_billing_form', 'output_opening_div', 2 );
add_action( 'woocommerce_before_checkout_billing_form', 'ouput_closing_div', 25 );
add_action( 'woocommerce_before_checkout_billing_form', 'new_billing_details', 32 );

remove_action( 'woocommerce_checkout_before_customer_details', array( WC_Stripe_Payment_Request::instance(), 'display_payment_request_button_html' ), 1 );
remove_action( 'woocommerce_checkout_before_customer_details', array( WC_Stripe_Payment_Request::instance(), 'display_payment_request_button_separator_html' ), 2 );

add_action( 'woocommerce_before_checkout_billing_form', array( WC_Stripe_Payment_Request::instance(), 'display_payment_request_button_html' ), 1 );
add_action( 'woocommerce_before_checkout_billing_form', array( WC_Stripe_Payment_Request::instance(), 'display_payment_request_button_separator_html' ), 30 );

function move_amazon_pay() {
    remove_action( 'woocommerce_before_checkout_billing_form', array( wc_apa(), 'checkout_button' ), 5 );
    add_action( 'woocommerce_before_checkout_billing_form', array( wc_apa(), 'checkout_button' ), 4 );

}
add_action( 'woocommerce_checkout_init', 'move_amazon_pay', 10 );

/************************************************************************************************
End for above
************************************************************************************************/


/* **********************************************************************************************
Icon after order placements button
added 7/25/2019 at 10:45am by Jean
Modify:
************************************************************************************************/

		add_action( 'woocommerce_review_order_after_submit', 'gb_icon_after_order_button', 10 );
		function gb_icon_after_order_button(){
			echo '<div id="checkout-iconz" class="row" style="text-align:center;">
			<br/>
			<p class="col-12" style="text-align:center;" ><span style="font-weight: bold;">Ships FREE in 24 Hours:</span> Delivered in 2-5 Business Days via FedEx</p>
			<div class="row">
			<span class="col-4" >
				<img alt="101 Night Sleep Trial" src="/dist/images/Vector-Smart-Object.png"><br/>
				101 Night Sleep Trial
			</span>

			<span class="col-4">
				<img alt="20-25 Year Warranty" src="/dist/images/Vector-Smart-Object2.png"><br/>
				20-25 Year Warranty
			</span>

			<span class="col-4">
				<img style="height: 33px;" alt="Free Shipping" src="/dist/images/Vector-Smart-Object3.png"><br/>
				Free Shipping
			</span>
			</div>
		</div>';
		}

/* **********************************************************************************************
End for above
************************************************************************************************/


/************************************************************************************************
Show subtotal for cart page and change it to red.
added 8/22/2019 at 10:23am by Jean
Modify:
*********************************************************************************************** */

add_filter( 'woocommerce_cart_item_subtotal', 'show_coupon_item_subtotal_discount', 100, 3 );
    function show_coupon_item_subtotal_discount( $subtotal, $cart_item, $cart_item_key ){
        if( $cart_item['line_subtotal'] !== $cart_item['line_total'] && !is_checkout() ) {
            $subtotal = sprintf( '<del style="font-size:inherit;color:#F44336;">%s</del> <ins style="background:none;">%s<ins>',  wc_price($cart_item['line_subtotal']), wc_price($cart_item['line_total']) );
        }/* //if we want the discounted price to show on the checkout page instead of the original / starting price.
         else if( $cart_item['line_subtotal'] !== $cart_item['line_total'] && is_checkout() ) {
            //$subtotal = sprintf( '<del>%s</del> <ins>%s<ins>',  wc_price($cart_item['line_subtotal']), wc_price($cart_item['line_total']) );
            $subtotal = sprintf( '<ins>%s<ins>', wc_price($cart_item['line_total']) );

        } */
        return $subtotal;
    }


    add_filter( 'woocommerce_cart_subtotal', 'show_cart_subtotal_if_discount', 100, 3 );

    function show_cart_subtotal_if_discount( $cart_subtotal, $compound, $obj ){
    global $woocommerce;

    if ( $woocommerce->cart->get_cart_discount_total() <> 0 && !is_checkout() ) {
    $new_cart_subtotal = wc_price( WC()->cart->subtotal - $woocommerce->cart->get_total_tax() - $woocommerce->cart->get_cart_discount_tax_total() -$woocommerce->cart->get_cart_discount_total() );
    $cart_subtotal = sprintf( '<del style="font-size:inherit;color:#F44336;">%s</del> <b>%s</b>', $cart_subtotal , $new_cart_subtotal );
    }elseif($woocommerce->cart->get_cart_discount_total() <> 0 && is_checkout()){
        $cart_subtotal = sprintf( '<b>%s</b>', $cart_subtotal);

    }

    return $cart_subtotal;



    }

/************************************************************************************************
End for above
************************************************************************************************/

/************************************************************************************************
ajaxify the new header for cart page
added by Jean 9/4/2019 at 9:44am
Modify:
*********************************************************************************************** */

add_filter( 'woocommerce_add_to_cart_fragments', 'iconic_cart_count_fragments', 10, 1 );

function iconic_cart_count_fragments( $fragments ) {

    $fragments['span.header-cart-count'] = '<span class="header-cart-count">' . WC()->cart->get_cart_contents_count() . '</span>';
    $fragments['span.header-cart-money-count'] = '<span class="header-cart-money-count">' . WC()->cart->get_cart_subtotal() . '</span>';

    return $fragments;

}


/************************************************************************************************
End for above
*********************************************************************************************** */

/************************************************************************************************
Cart Product value
added by Jean 9/4/19 at 5:00
************************************************************************************************/

add_filter( 'woocommerce_get_item_data', 'cart_product_value', 10, 2 );


function cart_product_value( $other_data, $cart_item )
{
    global $woocommerce;
    $discount = $woocommerce->cart->get_cart_discount_total();
    $product = new WC_Product( $cart_item['product_id'] );
    $price = $product->get_price();
    if($cart_item['line_subtotal']=='Free!'){
         $other_data[] = array(
            'value' => '$'.($cart_item['quantity'] * $price). ' value!'
        );}

    return $other_data;
}

/************************************************************************************************
End for above
************************************************************************************************/

/************************************************************************************************
removing query strings
added by Jean 9/25/19 at 3:14pm
************************************************************************************************/

function _remove_script_version( $src ) {
    $parts = explode( '?ver', $src );
    return $parts[0];
}

add_filter( 'script_loader_src', '_remove_script_version', 15, 1 );
add_filter( 'style_loader_src', '_remove_script_version', 15, 1 );

/************************************************************************************************
End for above
************************************************************************************************/

/* **********************************************************************************************
Prepend Facebook, Twitter and Pinterest social share buttons to the education page
added at 12:15pm on 9/19/2019 by Jean
Modify:
************************************************************************************************/

function add_share_buttons_before_content( $content ) {

    global $post;
if (is_page_template('template-education-page.php')){
    // Get the post's URL that will be shared
    $post_url   = urlencode( esc_url( get_permalink($post->ID) ) );

    // Get the post's title
    $post_title = urlencode( $post->post_title );
    // Get Post Thumbnail for pinterest
    $post_thumb = wp_get_attachment_image_src( get_post_thumbnail_id($post->ID), 'post');

	 if(!empty($post_thumb)) {
            $pinterest_link = 'https://pinterest.com/pin/create/button/?url='.$post_url.'&amp;media='.$post_thumb[0].'&amp;description='.$post_title;
        }
        else {
            $pinterest_link = 'https://pinterest.com/pin/create/button/?url='.$post_url.'&amp;description='.$post_title;
        }


    // Compose the share links for Facebook, Twitter and Pinterest
    $facebook_link    = sprintf( 'https://www.facebook.com/sharer/sharer.php?u=%1$s', $post_url );
    $twitter_link     = sprintf( 'https://twitter.com/intent/tweet?text=%2$s&url=%1$s', $post_url, $post_title );
    $pinterest_link = sprintf( 'https://pinterest.com/pin/create/button/?url=%1$s&amp;media=%2$s&amp;description=%3$s', $post_url, $post_thumb[0], $post_title );

    // Wrap the buttons
    $output = '<div id="share-buttons">';

        // Add the links inside the wrapper
        $output .= '<a target="_blank" href="' . $facebook_link . '" class="share-button facebook"><i title="Facebook" alt="Share on Facebook" class="fab fa-facebook-square"></i></a>';
        $output .= '<a target="_blank" href="' . $twitter_link . '" class="share-button twitter"><i title="Twitter" alt="Tweet about this on Twitter" class="fab fa-twitter-square"></i></a>';
        $output .= '<a target="_blank" href="' . $pinterest_link . '" class="share-button pinterest"><i title="Pinterest" alt="Pin on Pinterest" class="fab fa-pinterest-square"></i></a>';

    $output .= '</div>';
}
    // Return the buttons and the original content
    return $output . $content;

}
add_filter( 'the_content', 'add_share_buttons_before_content' );


/************************************************************************************************
End for above
************************************************************************************************/

		add_action( 'woocommerce_order_status_pending_to_processing_notification', 'wc_cheque_payment_method_email_notification', 10, 1 );
		add_action( 'woocommerce_order_status_failed_to_processing_notification', 'wc_cheque_payment_method_email_notification', 10, 1 );

function wc_cheque_payment_method_email_notification( $order_id ) {
    if ( ! $order_id ) return;

    $order = wc_get_order( $order_id );

$order->template_html  = 'emails/admin-new-order.php';
		    $order->template_plain = 'emails/plain/admin-new-order.php';

    $user_complete_name_and_email = $order->get_billing_first_name() . ' ' . $order->get_billing_last_name() . ' <' . $order->get_billing_email() . '>';
    $to = $user_complete_name_and_email;

    // ==> Complete here with the Shop name and email <==
    $headers = 'From: GhostBed <customerservice@ghostbed.com>' . "\r\n";
    $shipping_address = getShipping ($order) ;
    $billing_address = getBilling ($order) ;

global $woocommerce;
$amount2 = preg_replace( "/[^0-9,.]/", "", $woocommerce->cart->total );

//code from here on down is used to send email for billing shipping mismatch DONT TOUCH
add_filter('wp_mail_content_type', function( $content_type ) {
            return 'text/html';
});
    // Sending a custom email when both addresses match CHANGE LATER TESTING FOR NOW
if ( get_post_meta($order->get_id(), '_payment_method', true) == 'authorize_net_aim' )
{
if ($shipping_address !== NULL && $billing_address !== NULL && $billing_address !== "")
{
    	if ( $shipping_address !== $billing_address )
    	{
        		$subject = 'Your GhostBed Order #'.$order->get_order_number(). ': Proof of ID Required For Processing';
        		$message = <<<HTML

						<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd"><html xmlns="http://www.w3.org/1999/xhtml">
						<head>
						<meta content="text/html; charset=utf-8" http-equiv="Content-Type">
						<meta name="viewport" content="width=device-width, initial-scale=1">
						<title></title>

						<style type="text/css">
						@media only screen and (max-width:480px) {
									body,
									table,
									td,
									p,
									a,
									li,
									blockquote {
										-webkit-text-size-adjust: none !important
									}
									body {
										width: 100% !important;
										min-width: 100% !important
									}
									#bodyCell {
										padding: 5px !important
									}
									table.kmMobileHide {
										display: none !important
									}
									table.kmDesktopOnly,
									td.kmDesktopOnly,
									th.kmDesktopOnly,
									tr.kmDesktopOnly,
									td.kmDesktopWrapHeaderMobileNone {
										display: none !important
									}
									table.kmMobileOnly {
										display: table !important
									}
									tr.kmMobileOnly {
										display: table-row !important
									}
									td.kmMobileOnly,
									td.kmDesktopWrapHeader,
									th.kmMobileOnly {
										display: table-cell !important
									}
									tr.kmMobileNoAlign,
									table.kmMobileNoAlign {
										float: none !important;
										text-align: initial !important;
										vertical-align: middle !important;
										table-layout: fixed !important
									}
									tr.kmMobileCenterAlign {
										float: none !important;
										text-align: center !important;
										vertical-align: middle !important;
										table-layout: fixed !important
									}
									td.kmButtonCollection {
										padding-left: 9px !important;
										padding-right: 9px !important;
										padding-top: 9px !important;
										padding-bottom: 9px !important
									}
									td.kmMobileHeaderStackDesktopNone,
									img.kmMobileHeaderStackDesktopNone,
									td.kmMobileHeaderStack {
										display: block !important;
										margin-left: auto !important;
										margin-right: auto !important;
										padding-bottom: 9px !important;
										padding-right: 0 !important;
										padding-left: 0 !important
									}
									td.kmMobileWrapHeader,
									td.kmMobileWrapHeaderDesktopNone {
										display: inline-block !important
									}
									td.kmMobileHeaderSpacing {
										padding-right: 10px !important
									}
									td.kmMobileHeaderNoSpacing {
										padding-right: 0 !important
									}
									table.kmDesktopAutoWidth {
										width: inherit !important
									}
									table.kmMobileAutoWidth {
										width: 100% !important
									}
									table.kmTextContentContainer {
										width: 100% !important
									}
									table.kmBoxedTextContentContainer {
										width: 100% !important
									}
									td.kmImageContent {
										padding-left: 0 !important;
										padding-right: 0 !important
									}
									img.kmImage {
										width: 100% !important
									}
									td.kmMobileStretch {
										padding-left: 0 !important;
										padding-right: 0 !important
									}
									table.kmSplitContentLeftContentContainer,
									table.kmSplitContentRightContentContainer,
									table.kmColumnContainer,
									td.kmVerticalButtonBarContentOuter table.kmButtonBarContent,
									td.kmVerticalButtonCollectionContentOuter table.kmButtonCollectionContent,
									table.kmVerticalButton,
									table.kmVerticalButtonContent {
										width: 100% !important
									}
									td.kmButtonCollectionInner {
										padding-left: 9px !important;
										padding-right: 9px !important;
										padding-top: 9px !important;
										padding-bottom: 9px !important
									}
									td.kmVerticalButtonIconContent,
									td.kmVerticalButtonTextContent,
									td.kmVerticalButtonContentOuter {
										padding-left: 0 !important;
										padding-right: 0 !important;
										padding-bottom: 9px !important
									}
									table.kmSplitContentLeftContentContainer td.kmTextContent,
									table.kmSplitContentRightContentContainer td.kmTextContent,
									table.kmColumnContainer td.kmTextContent,
									table.kmSplitContentLeftContentContainer td.kmImageContent,
									table.kmSplitContentRightContentContainer td.kmImageContent {
										padding-top: 9px !important
									}
									td.rowContainer.kmFloatLeft,
									td.rowContainer.kmFloatLeft,
									td.rowContainer.kmFloatLeft.firstColumn,
									td.rowContainer.kmFloatLeft.firstColumn,
									td.rowContainer.kmFloatLeft.lastColumn,
									td.rowContainer.kmFloatLeft.lastColumn {
										float: left;
										clear: both;
										width: 100% !important
									}
									table.templateContainer,
									table.templateContainer.brandingContainer,
									div.templateContainer,
									div.templateContainer.brandingContainer,
									table.templateRow {
										max-width: 600px !important;
										width: 100% !important
									}
									h1 {
										font-size: 26px !important;
										line-height: 1.3 !important
									}
									h2 {
										font-size: 20px !important;
										line-height: 1.1 !important
									}
									h3 {
										font-size: 24px !important;
										line-height: 1.1 !important
									}
									h4 {
										font-size: 18px !important;
										line-height: 1.1 !important
									}
									td.kmTextContent {
										font-size: 14px !important;
										line-height: 1.3 !important
									}
									td.kmTextBlockInner td.kmTextContent {
										padding-right: 18px !important;
										padding-left: 18px !important
									}
									table.kmTableBlock.kmTableMobile td.kmTableBlockInner {
										padding-left: 9px !important;
										padding-right: 9px !important
									}
									table.kmTableBlock.kmTableMobile td.kmTableBlockInner .kmTextContent {
										font-size: 14px !important;
										line-height: 1.3 !important;
										padding-left: 4px !important;
										padding-right: 4px !important
									}
								}
						</style>

						</head>
						<body style="margin:0;padding:0;background-color:#E6E6E6">

						<div style="display:none !important;visibility:hidden;mso-hide:all;font-size:1px;color:#ffffff;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;">get it? bundle up????</div>
						<div style="display:none !important;visibility:hidden;mso-hide:all;font-size:1px;color:#ffffff;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;"> ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌</div>
						<center>
						<table align="center" border="0" cellpadding="0" cellspacing="0" id="bodyTable" width="100%" data-upload-file-url="/ajax/email-editor/file/upload" data-upload-files-url="/ajax/email-editor/files/upload" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:auto;padding:0;background-color:#E6E6E6;height:100%;margin:0;width:100%">
						<tbody>
						<tr>
						<td align="center" id="bodyCell" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:auto;padding-top:50px;padding-left:20px;padding-bottom:20px;padding-right:20px;border-top:0;height:100%;margin:0;width:100%">
						<!--[if !mso]><!-->
						<div class="templateContainer" style="border:0 none #aaa;background-color:#fff;border-radius:0;display: table; width:600px">
						<div class="templateContainerInner" style="padding:0">
						<!--<![endif]-->
						<!--[if mso]>
						              <table border="0" cellpadding="0" cellspacing="0" class="templateContainer"  width="600" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;">
						              <tbody>
						                <tr>
						                  <td class="templateContainerInner" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;">
						            <![endif]-->
						<table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tr>
						<td align="center" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<table border="0" cellpadding="0" cellspacing="0" class="templateRow" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody>
						<tr>
						<td class="rowContainer kmFloatLeft" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<table border="0" cellpadding="0" cellspacing="0" class="kmImageBlock" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;min-width:100%">
						<tbody class="kmImageBlockOuter">
						<tr>
						<td class="kmImageBlockInner" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding:0px;padding-top:25px;padding-right:9;background-color:#5D5D5D;padding-left:9;padding-bottom:25px;" valign="top">
						<table align="left" border="0" cellpadding="0" cellspacing="0" class="kmImageContentContainer" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;min-width:100%">
						<tbody>
						<tr>
						<td class="kmImageContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding:0;font-size:0;padding:0;text-align: center;">
						<img align="center" alt="" class="kmImage" src="https://d3k81ch9hvuctc.cloudfront.net/company/K8eYQ2/images/c6d23812-feaf-49c8-b661-2d2d48bb9bcd.png" width=" 200 " style="border:0;height:auto;line-height:100%;outline:none;text-decoration:none;max-width:100%;padding-bottom:0;display:inline;vertical-align:top;font-size:12px;width:100%;max-width:200px;padding:0;border-width:0;">
						</td>
						</tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>

						<table border="0" cellpadding="0" cellspacing="0" class="kmTextBlock" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody class="kmTextBlockOuter">
						<tr>
						<td class="kmTextBlockInner" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding-top:15px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" class="kmTextContentContainer" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody>
						<tr>
						<td class="kmTextContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;padding-top:9px;padding-bottom:9px;padding-left:18px;padding-right:18px;">
						  <h1 style='color: #333; font-size: 25px; font-weight: 300; line-height: 150%; margin: 0; text-align: center;  -webkit-font-smoothing: antialiased;'>

						  Billing / Shipping Address Mismatch
						  </h1>

						  <br><br>

						  <p style='margin: 0 0 16px;'>Hello, <br><br>



						     We apologize for this delay in processing your order. Internet fraud has been rising at an alarming rate and we are committed to doing what we can to protect our customers. Due to the shipping address on your order being different from the billing address for your credit card, we feel it necessary to request further proof of identity before shipping your order. <br> <br>

						     We need a picture of your Driver’s License or State ID, credit card used for this purchase and the customer service phone number from the back of the card. Please ensure the last 4 digits of the credit card are visible. Some will need to show the back of the card for this.  Please cover the rest of the card number with your ID.<br><br>

						     <strong>See Example:<br><br>

						     <img src="http://www.ghostbed.com/src/images/SampleProof.jpg" /><br><br>

						<span style='background-color: #f00; color: #FFF; padding: 3px 6px;text-align:center;display:block;width:100%'>URGENT</span><br>
						     <span style='font-weight:600;color:red;'>Thank you for your purchase.  Your order is currently on hold and will not ship until we can validate your billing information.  We will hold your order up to 7-days and if your billing ID is not received and if we are unable to clear your order for shipping, your order will be canceled and your account refunded.</span><br><br>

						     Simply reply to this e-mail with your proof attached or <br>
						     Text to <b>954-371-2004</b> (please include your order#) or <br>
						     E-mail to <b>Customerservice@Ghostbed.com</b><br><br>

						     Thank you for your immediate attention to this issue.
						 </p>

						</td>
						</tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>

						<table border="0" cellpadding="0" cellspacing="0" width="100%" class="kmDividerBlock" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody class="kmDividerBlockOuter">
						<tr>
						<td class="kmDividerBlockInner" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding-top:18px;padding-bottom:18px;padding-left:18px;padding-right:18px;">
						<table class="kmDividerContent" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;border-top-width:1px;border-top-style:solid;border-top-color:#ccc;">
						<tbody>
						<tr><td style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed"><span></span></td></tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>

						<table border="0" cellpadding="0" cellspacing="0" class="kmTextBlock" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody class="kmTextBlockOuter">
						<tr>
						<td class="kmTextBlockInner" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" class="kmTextContentContainer" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody>
						<tr>
						<td class="kmTextContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;padding-top:9px;padding-bottom:9px;padding-left:18px;padding-right:18px;">
						<h3 style="color:#101010;display:block;font-family:Arial;font-size:20px;font-style:normal;font-weight:normal;line-height:1.1;letter-spacing:0;margin:0;margin-bottom:12px;text-align:left;text-align: center;"><span style="font-family:helvetica,sans-serifhelvetica neue;"><span style="font-size:24px;">All GhostBed mattresses are shipped within 24 hours<span style="font-size:14px;"> </span>blazingly fast and <strong>free</strong> from our 8 warehouses across the USA</span></span></h3>
						</td>
						</tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						<table border="0" cellpadding="0" cellspacing="0" width="100%" class="kmDividerBlock" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody class="kmDividerBlockOuter">
						<tr>
						<td class="kmDividerBlockInner" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding-top:18px;padding-bottom:18px;padding-left:18px;padding-right:18px;">
						<table class="kmDividerContent" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;border-top-width:1px;border-top-style:solid;border-top-color:#ccc;">
						<tbody>
						<tr><td style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed"><span></span></td></tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						<table border="0" cellpadding="0" cellspacing="0" class="kmTextBlock" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody class="kmTextBlockOuter">
						<tr>
						<td class="kmTextBlockInner" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" class="kmTextContentContainer" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody>
						<tr>
						<td class="kmTextContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;padding-top:9px;padding-bottom:9px;padding-left:18px;padding-right:18px;">
						<h1 style="color:#101010;display:block;font-family:Arial;font-size:32px;font-style:normal;font-weight:lighter;line-height:1.3;letter-spacing:1px;margin:0;margin-bottom:15px;text-align:center;text-align: center;"><span style="font-family:helvetica,sans-serifhelvetica neue;">Let's be friends</span></h1>
						<p style="margin:0;padding-bottom:0;text-align: center;"><span style="font-family:helvetica,sans-serifhelvetica neue;"><span style="font-size:20px;">Follow @<a href="http://www.instagram.com/ghostbed" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none">ghostbed</a> on Instagram </span></span></p>
						</td>
						</tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						<table border="0" cellpadding="0" cellspacing="0" width="100%" class="kmDividerBlock" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody class="kmDividerBlockOuter">
						<tr>
						<td class="kmDividerBlockInner" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding-top:20px;">
						<table class="kmDividerContent" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody>
						<tr><td style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed"><span></span></td></tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						</td>
						</tr>
						<tr>
						<td align="center" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<table border="0" cellpadding="0" cellspacing="0" class="templateRow" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody>
						<tr>
						<td class="rowContainer kmFloatLeft" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<table border="0" cellpadding="0" cellspacing="0" width="100%" class="kmDividerBlock" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;background-color:#565656">
						<tbody class="kmDividerBlockOuter">
						<tr>
						<td class="kmDividerBlockInner" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding-top:3px;">
						<table class="kmDividerContent" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody>
						<tr><td style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed"><span></span></td></tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						<table border="0" cellpadding="0" cellspacing="0" class="kmTableBlock kmTableMobile" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody class="kmTableBlockOuter">
						<tr>
						<td class="kmTableBlockInner" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding-top:8px;padding-bottom:10px;background-color:#FFFFFF;padding-left:50px;padding-right:50px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" class="kmTable" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;">
						<thead>
						<tr>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-right:0px;padding-left:0px;padding-bottom:4px;">
						</th>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-right:0px;padding-left:0px;padding-bottom:4px;">
						</th>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-right:0px;padding-left:0px;padding-bottom:4px;">
						</th>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-right:0px;padding-left:0px;padding-bottom:4px;">
						</th>
						</tr>
						</thead>
						<tbody>
						<tr class="kmTableRow">
						<td valign="middle" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-bottom:none;text-align:center;;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-width:0px;">
						<p style="margin:0;padding-bottom:0"><a href="https://www.ghostbed.com/mattress" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none;color: #101010;"><strong>Mattress</strong></a></p>
						</td>
						<td valign="middle" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-bottom:none;text-align:center;;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-width:0px;">
						<p style="margin:0;padding-bottom:0"><a href="https://www.ghostbed.com/frame/adjustable-base/" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none;color: #101010;"><strong>Bedframes</strong></a></p>
						</td>
						<td valign="middle" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-bottom:none;text-align:center;;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-width:0px;">
						<p style="margin:0;padding-bottom:0"><a href="https://www.ghostbed.com/bedding" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none;color: #101010;"><strong>Bedding</strong></a></p>
						</td>
						<td valign="middle" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-right:none;border-bottom:none;text-align:center;;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-width:0px;">
						<p style="margin:0;padding-bottom:0"><a href="https://www.ghostbed.com/bundles" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none;color: #101010;"><strong>Bundles</strong></a></p>
						</td>
						</tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						<table border="0" cellpadding="0" cellspacing="0" width="100%" class="kmDividerBlock" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;background-color:#565656">
						<tbody class="kmDividerBlockOuter">
						<tr>
						<td class="kmDividerBlockInner" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding-top:3px;">
						<table class="kmDividerContent" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody>
						<tr><td style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed"><span></span></td></tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						<table border="0" cellpadding="0" cellspacing="0" class="kmTableBlock kmTableMobile" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody class="kmTableBlockOuter">
						<tr>
						<td class="kmTableBlockInner" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding-top:20px;padding-bottom:20px;background-color:#FFFFFF;padding-left:50px;padding-right:50px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" class="kmTable" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;">
						<thead>
						<tr>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-bottom:4px;padding-left:0px;padding-right:0px;">
						</th>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-bottom:4px;padding-left:0px;padding-right:0px;">
						</th>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-bottom:4px;padding-left:0px;padding-right:0px;">
						</th>
						</tr>
						</thead>
						<tbody>
						<tr class="kmTableRow">
						<td valign="top" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-bottom:none;text-align:center;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-width:0px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tr>
						<td class="kmImageContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding:0;font-size:0;padding-top:0px;padding-bottom:0;padding-left:9px;padding-right:9px;">
						<a href="www.ghostbed.com/101-night-sleep-trial/?bxid=" target="_self" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none">
						<img align="left" alt="101 Night Sleep Trial" class="kmImage" src="https://d3k81ch9hvuctc.cloudfront.net/company/K8eYQ2/images/8944b495-abeb-44d6-aef2-a11250d50987.png" width="316" style="border:0;height:auto;line-height:100%;outline:none;text-decoration:none;max-width:100%;padding-bottom:0;display:inline;vertical-align:top;font-size:12px;width:100%;margin-right:0;max-width:316px;">
						</a>
						</td>
						</tr>
						</table>
						</td>
						<td valign="top" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-bottom:none;text-align:center;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-width:0px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tr>
						<td class="kmImageContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding:0;font-size:0;padding-top:0px;padding-bottom:0;padding-left:9px;padding-right:9px;">
						<a href="www.ghostbed.com/warranty?bxid=" target="_self" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none">
						<img align="left" alt="25 - Year Warranty" class="kmImage" src="https://d3k81ch9hvuctc.cloudfront.net/company/K8eYQ2/images/d4ccc393-390e-4a2c-a874-d9f71aa3f322.png" width="315" style="border:0;height:auto;line-height:100%;outline:none;text-decoration:none;max-width:100%;padding-bottom:0;display:inline;vertical-align:top;font-size:12px;width:100%;margin-right:0;max-width:315px;">
						</a>
						</td>
						</tr>
						</table>
						</td>
						<td valign="top" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-right:none;border-bottom:none;text-align:center;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-width:0px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tr>
						<td class="kmImageContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding:0;font-size:0;padding-top:0px;padding-bottom:0;padding-left:9px;padding-right:9px;">
						<a href="www.ghostbed.com/shipping-and-returns/?bxid=" target="_self" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none">
						<img align="left" alt="Free Shipping" class="kmImage" src="https://d3k81ch9hvuctc.cloudfront.net/company/K8eYQ2/images/3b68116b-6fe2-4164-93ef-a2a27a30c4fc.png" width="315" style="border:0;height:auto;line-height:100%;outline:none;text-decoration:none;max-width:100%;padding-bottom:0;display:inline;vertical-align:top;font-size:12px;width:100%;margin-right:0;max-width:315px;">
						</a>
						</td>
						</tr>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						<table border="0" cellpadding="0" cellspacing="0" width="100%" class="kmDividerBlock" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;background-color:#78C83C">
						<tbody class="kmDividerBlockOuter">
						<tr>
						<td class="kmDividerBlockInner" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding-top:5px;">
						<table class="kmDividerContent" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody>
						<tr><td style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed"><span></span></td></tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						<table border="0" cellpadding="0" cellspacing="0" class="kmTextBlock" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody class="kmTextBlockOuter">
						<tr>
						<td class="kmTextBlockInner" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;background-color:#5D5D5D;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" class="kmTextContentContainer" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody>
						<tr>
						<td class="kmTextContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;color:#FFFFFF;padding-bottom:0px;text-align:center;padding-right:18px;padding-left:18px;padding-top:15px;">
						<p style="margin:0;padding-bottom:0;text-align: center;"><span style="color:#ffffff;">Contact us</span></p>
						</td>
						</tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						<table border="0" cellpadding="0" cellspacing="0" class="kmTableBlock kmTableMobile" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody class="kmTableBlockOuter">
						<tr>
						<td class="kmTableBlockInner" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding-top:0px;padding-bottom:10px;background-color:#5D5D5D;padding-left:65px;padding-right:65px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" class="kmTable" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;">
						<thead>
						<tr>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-right:0px;padding-left:0px;padding-bottom:4px;">
						</th>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-right:0px;padding-left:0px;padding-bottom:4px;">
						</th>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-right:0px;padding-left:0px;padding-bottom:4px;">
						</th>
						</tr>
						</thead>
						<tbody>
						<tr class="kmTableRow">
						<td valign="top" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-bottom:none;text-align:center;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-width:0px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tr>
						<td class="kmImageContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding:0;font-size:0;padding-top:0px;padding-bottom:0;padding-left:9px;padding-right:9px;text-align: center;">
						<a href="www.ghostbed.com/contact-us/?bxid=" target="_self" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none">
						<img align="center" alt="CHAT WITH US" class="kmImage" src="https://d3k81ch9hvuctc.cloudfront.net/company/K8eYQ2/images/2fcdc52d-0809-4f38-8a9b-13ef9b0acb8b.png" width="288" style="border:0;height:auto;line-height:100%;outline:none;text-decoration:none;max-width:100%;padding-bottom:0;display:inline;vertical-align:top;font-size:12px;width:100%;max-width:288px;">
						</a>
						</td>
						</tr>
						</table>
						</td>
						<td valign="top" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-bottom:none;text-align:center;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-width:0px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tr>
						<td class="kmImageContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding:0;font-size:0;padding-top:0px;padding-bottom:0;padding-left:9px;padding-right:9px;text-align: center;">
						<a href="tel:1-855-855-4499" target="_self" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none">
						<img align="center" alt="" class="kmImage" src="https://d3k81ch9hvuctc.cloudfront.net/company/K8eYQ2/images/a2b9ebba-6c18-4132-bcce-7ba41b334fcf.png" width="286" style="border:0;height:auto;line-height:100%;outline:none;text-decoration:none;max-width:100%;padding-bottom:0;display:inline;vertical-align:top;font-size:12px;width:100%;max-width:286px;">
						</a>
						</td>
						</tr>
						</table>
						</td>
						<td valign="top" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-right:none;border-bottom:none;text-align:center;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-width:0px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tr>
						<td class="kmImageContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding:0;font-size:0;padding-top:0px;padding-bottom:0;padding-left:9px;padding-right:9px;text-align: center;">
						<a href="mailto:%20sleep@ghostbed.com" target="_self" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none">
						<img align="center" alt="" class="kmImage" src="https://d3k81ch9hvuctc.cloudfront.net/company/K8eYQ2/images/04168848-1460-4aea-9e21-4223714d0b57.png" width="288" style="border:0;height:auto;line-height:100%;outline:none;text-decoration:none;max-width:100%;padding-bottom:0;display:inline;vertical-align:top;font-size:12px;width:100%;max-width:288px;">
						</a>
						</td>
						</tr>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						<table border="0" cellpadding="0" cellspacing="0" class="kmTableBlock kmTableMobile" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody class="kmTableBlockOuter">
						<tr>
						<td class="kmTableBlockInner" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding-top:0px;padding-bottom:5px;background-color:#5D5D5D;padding-left:190px;padding-right:190px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" class="kmTable" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#FFFFFF;">
						<thead>
						<tr>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:left;width:25%;padding-top:4px;font-weight:bold;padding-right:0px;padding-left:0px;padding-bottom:4px;">
						</th>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-right:0px;padding-left:0px;padding-bottom:4px;">
						</th>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-right:0px;padding-left:0px;padding-bottom:4px;">
						</th>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:left;padding-top:4px;font-weight:bold;padding-right:0px;padding-left:0px;padding-bottom:4px;">
						</th>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-right:0px;padding-left:0px;padding-bottom:4px;">
						</th>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-right:0px;padding-left:0px;padding-bottom:4px;">
						</th>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:left;width:25%;padding-top:4px;font-weight:bold;padding-right:0px;padding-left:0px;padding-bottom:4px;">
						</th>
						</tr>
						</thead>
						<tbody>
						<tr class="kmTableRow">
						<td valign="middle" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-bottom:none;text-align:left;width:25%;color:#FFFFFF;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-color:#d9d9d9;border-top-width:0px;">
						</td>
						<td valign="middle" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-bottom:none;text-align:center;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-color:#d9d9d9;border-top-width:0px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tr>
						<td class="kmImageContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding:0;font-size:0;padding:0;text-align: center;">
						<a href="https://www.facebook.com/ghostbed" target="_self" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none">
						<img align="center" alt="Facebook" class="kmImage" src="https://d3k81ch9hvuctc.cloudfront.net/company/K8eYQ2/images/3a0c68a5-b289-4a09-a569-d3043b0d2668.png" width=" 20 " style="border:0;height:auto;line-height:100%;outline:none;text-decoration:none;max-width:100%;padding-bottom:0;display:inline;vertical-align:top;font-size:12px;width:100%;max-width:20px;">
						</a>
						</td>
						</tr>
						</table>
						</td>
						<td valign="middle" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-bottom:none;text-align:center;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-color:#d9d9d9;border-top-width:0px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tr>
						<td class="kmImageContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding:0;font-size:0;padding:0;text-align: center;">
						<a href="https://twitter.com/theghostbed" target="_self" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none">
						<img align="center" alt="Twitter" class="kmImage" src="https://d3k81ch9hvuctc.cloudfront.net/company/K8eYQ2/images/b5112562-81c0-4ec1-b3d2-12e45a30bce8.png" width=" 20 " style="border:0;height:auto;line-height:100%;outline:none;text-decoration:none;max-width:100%;padding-bottom:0;display:inline;vertical-align:top;font-size:12px;width:100%;max-width:20px;">
						</a>
						</td>
						</tr>
						</table>
						</td>
						<td valign="middle" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-bottom:none;text-align:left;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-color:#d9d9d9;border-top-width:0px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tr>
						<td class="kmImageContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding:0;font-size:0;padding:0;text-align: center;">
						<a href="https://www.youtube.com/channel/UC7on-v_n2tVXCyj3dgpehxA" target="_self" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none">
						<img align="center" alt="YouTube" class="kmImage" src="https://d3k81ch9hvuctc.cloudfront.net/company/K8eYQ2/images/2468a3fe-13c5-4a03-9217-8b3719bcf5c4.png" width=" 20 " style="border:0;height:auto;line-height:100%;outline:none;text-decoration:none;max-width:100%;padding-bottom:0;display:inline;vertical-align:top;font-size:12px;width:100%;max-width:20px;">
						</a>
						</td>
						</tr>
						</table>
						</td>
						<td valign="middle" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-bottom:none;text-align:center;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-color:#d9d9d9;border-top-width:0px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tr>
						<td class="kmImageContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding:0;font-size:0;padding:0;text-align: center;">
						<a href="https://www.instagram.com/ghostbed/" target="_self" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none">
						<img align="center" alt="Instagram" class="kmImage" src="https://d3k81ch9hvuctc.cloudfront.net/company/K8eYQ2/images/993b2268-c6d8-4538-b2e2-b087be2ff4cf.png" width=" 20 " style="border:0;height:auto;line-height:100%;outline:none;text-decoration:none;max-width:100%;padding-bottom:0;display:inline;vertical-align:top;font-size:12px;width:100%;max-width:20px;">
						</a>
						</td>
						</tr>
						</table>
						</td>
						<td valign="middle" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-bottom:none;text-align:center;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-color:#d9d9d9;border-top-width:0px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tr>
						<td class="kmImageContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding:0;font-size:0;padding:0;text-align: center;">
						<a href="https://www.pinterest.com/ghostbed/" target="_self" style="word-wrap:break-word;max-width:100%;color:#34D1DC;font-weight:normal;text-decoration:none">
						<img align="center" alt="Pinterest" class="kmImage" src="https://d3k81ch9hvuctc.cloudfront.net/company/K8eYQ2/images/8747b814-a09d-41b4-96cf-e05630975cec.png" width=" 20 " style="border:0;height:auto;line-height:100%;outline:none;text-decoration:none;max-width:100%;padding-bottom:0;display:inline;vertical-align:top;font-size:12px;width:100%;max-width:20px;">
						</a>
						</td>
						</tr>
						</table>
						</td>
						<td valign="middle" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-right:none;border-bottom:none;text-align:left;width:25%;color:#FFFFFF;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-color:#d9d9d9;border-top-width:0px;">
						</td>
						</tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						<table border="0" cellpadding="0" cellspacing="0" class="kmTableBlock kmTableMobile" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody class="kmTableBlockOuter">
						<tr>
						<td class="kmTableBlockInner" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;padding-top:0px;padding-bottom:5px;background-color:#5D5D5D;padding-left:190px;padding-right:190px;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" class="kmTable" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#FFFFFF;">
						<thead>
						<tr>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-bottom:4px;padding-left:0px;padding-right:0px;">
						</th>
						<th valign="top" class="kmTextContent" style="color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;text-align:center;padding-top:4px;font-weight:bold;padding-bottom:4px;padding-left:0px;padding-right:0px;">
						</th>
						</tr>
						</thead>
						<tbody>
						<tr class="kmTableRow">
						<td valign="middle" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-bottom:none;text-align:center;color:#FFFFFF;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-color:#d9d9d9;border-top-width:0px;">
						<span style="color:#E0E0E0;"><span style="font-size:9px;"><u><a class="unsubscribe-link" style="color:#34D1DC;font-weight:normal;text-decoration:none;" href="http://manage.kmail-lists.com/subscriptions/placeholder">View in Your Browser</a></u></span></span>
						</td>
						<td valign="middle" class="kmTextContent" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;border-right:none;border-bottom:none;text-align:center;color:#FFFFFF;border-top-style:none;padding-bottom:4px;padding-right:0px;padding-left:0px;padding-top:4px;border-top-color:#d9d9d9;border-top-width:0px;">
						<span style="color:#E0E0E0;"><span style="font-size:9px;"><u><a class="unsubscribe-link" style="color:#34D1DC;font-weight:normal;text-decoration:none;" href="http://manage.kmail-lists.com/subscriptions/placeholder">Unsubscribe</a></u></span></span>
						</td>
						</tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						<table border="0" cellpadding="0" cellspacing="0" class="kmTextBlock" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody class="kmTextBlockOuter">
						<tr>
						<td class="kmTextBlockInner" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;background-color:#5D5D5D;">
						<table align="left" border="0" cellpadding="0" cellspacing="0" class="kmTextContentContainer" width="100%" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed">
						<tbody>
						<tr>
						<td class="kmTextContent" valign="top" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;table-layout:fixed;color:#101010;font-family:Arial;font-size:16px;line-height:1.3;letter-spacing:0;text-align:left;max-width:100%;word-wrap:break-word;padding-top:15px;padding-bottom:9px;padding-left:18px;padding-right:18px;">
						<p style="margin:0;padding-bottom:0;text-align: center;"><span style="color:#E0E0E0;"><span style="font-size:9px;">GhostBed, 7143 West Broward Blvd, Plantation, FL 33317, United States</span></span></p>
						</td>
						</tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						</td>
						</tr>
						</tbody>
						</table>
						</td>
						</tr>
						</table>
						</div>
						</div>

						</td>
						</tr>
						</tbody>
						</table>
						</center>
						</body>
						</html>
HTML;
			wp_mail($to, $subject, $message, $headers);
			$order->add_order_note( "Fraud email has been sent to customer." );
    	}

}
}

}

function getShipping ($order) {

     return
        $order->get_shipping_address_1() . ', ' .
        $order->get_shipping_address_2() . ' ' .
        $order->get_shipping_city()      . ', ' .
        $order->get_shipping_state()     . ' ' .
        $order->get_shipping_postcode();
}

function getBilling ($order) {

   return
        $order->get_billing_address_1() . ', ' .
        $order->get_billing_address_2() . ' ' .
        $order->get_billing_city()      . ', ' .
        $order->get_billing_state()     . ' ' .
        $order->get_billing_postcode();
}


/**
		 * WooCommerce Extra Feature
		 * --------------------------
		 *
		 * Add custom fee to cart automatically
		 * Based on the state, apply the appropriate recycling state fee
		 *
		 *
		 */
		function woo_add_cart_fee($order_id) {
			global $woocommerce;
			// Add additional states in the future
			//connecticut and virginia
			//
			//
			//
			//
			//
			//
			$hasmat = FALSE ;
			$qty = 0 ;
			$chosen_payment_method = WC()->session->get('chosen_payment_method');
			foreach( $woocommerce->cart->get_cart() as $cart_item )
			{
    			//$product_id = $cart_item['product_id'];
				if($cart_item['product_id'] == 90 || $cart_item['product_id'] == 83 || $cart_item['product_id'] == 118 || $cart_item['product_id'] == 146 ||
				   $cart_item['product_id'] == 132 || $cart_item['product_id'] == 104 || $cart_item['product_id'] == 168 || $cart_item['product_id'] == 170 ||
				   $cart_item['product_id'] == 171 || $cart_item['product_id'] == 172 || $cart_item['product_id'] == 173 || $cart_item['product_id'] == 174 ||
				   $cart_item['product_id'] == 220 || $cart_item['product_id'] == 222 || $cart_item['product_id'] == 223 || $cart_item['product_id'] == 224 ||
				   $cart_item['product_id'] == 225 || $cart_item['product_id'] == 226 || $cart_item['product_id'] == 266 || $cart_item['product_id'] == 267 ||
				   $cart_item['product_id'] == 268 || $cart_item['product_id'] == 269 || $cart_item['product_id'] == 270 || $cart_item['product_id'] == 271 ||
				   $cart_item['product_id'] == 97 || $cart_item['product_id'] == 76 || $cart_item['product_id'] == 125 || $cart_item['product_id'] == 153 ||
					 $cart_item['product_id'] == 139 || $cart_item['product_id'] == 111 || $cart_item['product_id'] == 175 || $cart_item['product_id'] == 177)
				{
					$hasmat = TRUE ;
					$qty = $qty + $cart_item['quantity'];
					//break;
				}
			}

			$state = $woocommerce->customer->get_shipping_state();

			$html = htmlspecialchars('?');

			if ($hasmat == TRUE && $qty > 0 && $chosen_payment_method!='zibby')
			{
				if ($state == 'CA') {
					$woocommerce->cart->add_fee( __($state . ' Recycle Fee', 'woocommerce'), ($qty)*10.50 );
				}
				else if ($state == 'CT') {
					$woocommerce->cart->add_fee( __($state . ' Recycle Fee', 'woocommerce'), ($qty)*9.00 );
				}
				else if ($state == 'RI') {
					$woocommerce->cart->add_fee( __($state . ' Recycle Fee', 'woocommerce'), ($qty)*16.00 );
				}
			}

		}
		add_action( 'woocommerce_cart_calculate_fees', 'woo_add_cart_fee' );


		/************************************************************************************************
		Checkout order button name change base on payment gateways
		*********************************************************************************************** */

		add_filter( 'woocommerce_available_payment_gateways', 'woocommerce_available_payment_gateways' );
		function woocommerce_available_payment_gateways( $available_gateways ) {
		    if (! is_checkout() ) return $available_gateways;  // stop doing anything if we're not on checkout page.
				if (array_key_exists('authorize_net_aim',$available_gateways)) {
						// Gateway ID for affirm is 'affirm'.
						 $available_gateways['authorize_net_aim']->order_button_text = __( 'Place Order', 'woocommerce' );
				}
		    if (array_key_exists('zibby',$available_gateways) && !is_admin()) {
		        // Gateway ID for zibby is 'zibby'.
		         $available_gateways['zibby']->order_button_text = __( 'Continue to Zibby', 'woocommerce' );
		    }
		    if (array_key_exists('affirm',$available_gateways)) {
		        // Gateway ID for affirm is 'affirm'.
		         $available_gateways['affirm']->order_button_text = __( 'Continue to Affirm', 'woocommerce' );
		    }

		    return $available_gateways;
		}

		/************************************************************************************************
		End for above
		*********************************************************************************************** */

		/* start zibby waterfall version 1 */

function payment_gateway_waterfall_manager( $available_gateways ) {

	if ( is_admin() ) return $available_gateways;

	global $woocommerce;

	$url = 'http://' . $_SERVER['SERVER_NAME'] . $_SERVER['REQUEST_URI'];
	if ( is_checkout() && !is_admin() )
	{
		if ( (strpos($url,'&zibby') !== false) && $woocommerce->customer ) {
			$default_payment_gateway_id = 'zibby'; // select credit card as preselected option
			WC()->session->set('chosen_payment_method', $default_payment_gateway_id);
		}
		else if (strpos($url,'?cancel_order=true') !== false) {
			$default_payment_gateway_id = 'authorize_net_aim'; // select credit card as preselected option
			WC()->session->set('chosen_payment_method', $default_payment_gateway_id);
		}
		else {
			$default_payment_gateway_id = 'authorize_net_aim'; // select credit card as preselected option
			WC()->session->set('chosen_payment_method', $default_payment_gateway_id);
		}
	}

	return $available_gateways;
}

add_filter( 'woocommerce_available_payment_gateways', 'payment_gateway_waterfall_manager' );



/* end zibby waterfall version 1 */


/************************************************************************************************
Make certain billing address fields required at checkout
*********************************************************************************************** */

add_filter( 'woocommerce_billing_fields', 'require_billing_fields');
function require_billing_fields( $fields ) {
	$fields['billing_phone']['required'] = true;
	$fields['billing_city']['required'] = true;
	$fields['billing_postcode']['required'] = true;
	return $fields;
}

/************************************************************************************************
End for above
*********************************************************************************************** */


/************************************************************************************************
Make certain shipping address fields required at checkout
*********************************************************************************************** */
/*
add_filter( 'woocommerce_shipping_fields', 'require_shipping_fields');
function require_shipping_fields( $fields ) {
	$fields['shipping_phone']['required'] = true;
	$fields['shipping_city']['required'] = true;
	$fields['shipping_postcode']['required'] = true;
	return $fields;
}*/

/************************************************************************************************
End for above
*********************************************************************************************** */
