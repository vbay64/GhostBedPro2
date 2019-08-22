<?php
/**
 * Empty cart page
 *
 * This template can be overridden by copying it to yourtheme/woocommerce/cart/cart-empty.php.
 *
 * HOWEVER, on occasion WooCommerce will need to update template files and you
 * (the theme developer) will need to copy the new files to your theme to
 * maintain compatibility. We try to do this as little as possible, but it does
 * happen. When this occurs the version of the template file will be bumped and
 * the readme will list any important changes.
 *
 * @see     https://docs.woocommerce.com/document/template-structure/
 * @package WooCommerce/Templates
 * @version 3.5.0
 */

defined( 'ABSPATH' ) || exit;

/*
 * @hooked wc_empty_cart_message - 10
 */
 if ( wc_get_page_id( 'cart' ) > 0 ) : ?>
 <div id="cart-head" class="row header-rwo">
	 <div class="col-12">
<?php do_action( 'woocommerce_cart_is_empty' ); ?>
	 </div>
 <div class="col-12">
	 <h2>18 years of sleep technology = 3 amazing mattresses</h2>
   	<p class="return-to-shop">
   		<a class="button wc-backward" href="<?php echo esc_url( apply_filters( 'woocommerce_return_to_shop_redirect', wc_get_page_permalink( 'home' ) ) ); ?>">
   			<?php esc_html_e( 'Shop Products', 'woocommerce' ); ?>
   		</a>
   	</p>
   	<h3>Free shipping & hassle-free returns on every order</h3>
 </div>
 </div>

 <?php endif; ?>
 <style>
 #cart-head{background: #F5F5F5;margin-top: -32px; padding:50px 0; text-align:center; margin-bottom: 9.2%;}
 p.cart-empty {
     margin-bottom: 10px;
		 background: #F5F5F5 !important;
 }
 .cart-empty::before{
	 content: none !important;
 }
 .woocommerce-page .woocommerce a.button {
     font-size: 24px;
     margin-left: 0;
 }
 .return-to-shop {
     margin-bottom: 5px;
 }
 #cart-head h2{font-weight: 600 !important; margin-bottom: 0!important;line-height: 1!important;}
 #cart-head h3 {
     font-size: 14px;
 }
 #footend {
     padding: 0;
     position: fixed;
     bottom: 0px;
     left: 0;
     right: 0;
 }
 </style>
