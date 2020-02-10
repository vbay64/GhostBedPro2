<?php
/**
 * Checkout Form
 *
 * This template can be overridden by copying it to yourtheme/woocommerce/checkout/form-checkout.php.
 *
 * HOWEVER, on occasion WooCommerce will need to update template files and you
 * (the theme developer) will need to copy the new files to your theme to
 * maintain compatibility. We try to do this as little as possible, but it does
 * happen. When this occurs the version of the template file will be bumped and
 * the readme will list any important changes.
 *
 * @see https://docs.woocommerce.com/document/template-structure/
 * @package WooCommerce/Templates
 * @version 3.5.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

do_action( 'woocommerce_before_checkout_form', $checkout );

// If checkout registration is disabled and not logged in, the user cannot checkout.
if ( ! $checkout->is_registration_enabled() && $checkout->is_registration_required() && ! is_user_logged_in() ) {
	echo esc_html( apply_filters( 'woocommerce_checkout_must_be_logged_in_message', __( 'You must be logged in to checkout.', 'woocommerce' ) ) );
	return;
}

?>

<form name="checkout" method="post" class="checkout woocommerce-checkout" action="<?php echo esc_url( wc_get_checkout_url() ); ?>" enctype="multipart/form-data">

	<?php if ( $checkout->get_checkout_fields() ) : ?>

		<?php do_action( 'woocommerce_checkout_before_customer_details' ); ?>

		<div class="col2-set" id="customer_details">
			<div class="col-1">
				<?php do_action( 'woocommerce_checkout_billing' ); ?>
			</div>

			<div class="col-2">
				<?php do_action( 'woocommerce_checkout_shipping' ); ?>
			</div>
		</div>

		<?php do_action( 'woocommerce_checkout_after_customer_details' ); ?>

	<?php endif; ?>

	<?php do_action( 'woocommerce_checkout_before_order_review_heading' ); ?>

	<h3 id="order_review_heading"><?php esc_html_e( 'Your order', 'woocommerce' ); ?></h3>

	<?php do_action( 'woocommerce_checkout_before_order_review' ); ?>

	<div id="order_review" class="woocommerce-checkout-review-order">
		<?php do_action( 'woocommerce_checkout_order_review' ); ?>
	</div>

	<?php do_action( 'woocommerce_checkout_after_order_review' ); ?>

</form>

<style>
.discount-line {
    position: absolute;
    color: #ffffff;
    margin: 0 auto;
    background-color: #a2d266;
    top: 0px;
    right: 0;
    text-align: center;
    font-size: 17px;
    left: 0;
    padding: 8px 0;
    z-index: 999999;
}
.yotpo-reviews-carousel {
	max-width: 1500px !important;
	margin-top: 50px !important;
}
.woocommerce {margin-top: 65px;}
</style>


<?php do_action( 'woocommerce_after_checkout_form', $checkout ); ?>
<div style="margin:0 auto;max-width:1300px !important;" class="yotpo yotpo-reviews-carousel"
 data-background-color="transparent"
 data-mode="top_rated"
 data-type="site"
 data-count="9"
 data-show-bottomline="1"
 data-autoplay-enabled="1"
 data-autoplay-speed="3000"
 data-show-navigation="1">&nbsp;</div>

<style>
.woocommerce form .form-row .required {visibility:hidden; display:none;}
tfoot {font-size: 16px !important;}
</style>

<script src="/dist/js/checkout.js?v=14"></script>
