<?php
/**
 * Thankyou page
 *
 * This template can be overridden by copying it to yourtheme/woocommerce/checkout/thankyou.php.
 *
 * HOWEVER, on occasion WooCommerce will need to update template files and you
 * (the theme developer) will need to copy the new files to your theme to
 * maintain compatibility. We try to do this as little as possible, but it does
 * happen. When this occurs the version of the template file will be bumped and
 * the readme will list any important changes.
 *
 * @see 	    https://docs.woocommerce.com/document/template-structure/
 * @package 	WooCommerce/Templates
 * @version     3.2.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>

<div class="woocommerce-order">

	<?php if ( $order ) : ?>

		<?php if ( $order->has_status( 'failed' ) ) : ?>

			<p class="woocommerce-notice woocommerce-notice--error woocommerce-thankyou-order-failed"><?php _e( 'Unfortunately your order cannot be processed as the originating bank/merchant has declined your transaction. Please attempt your purchase again.', 'woocommerce' ); ?></p>

			<p class="woocommerce-notice woocommerce-notice--error woocommerce-thankyou-order-failed-actions">
				<a href="<?php echo esc_url( $order->get_checkout_payment_url() ); ?>" class="button pay"><?php _e( 'Pay', 'woocommerce' ) ?></a>
				<?php if ( is_user_logged_in() ) : ?>
					<a href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>" class="button pay"><?php _e( 'My account', 'woocommerce' ); ?></a>
				<?php endif; ?>
			</p>

		<?php else : ?>

<!--TOP GREEN HERO MAST WIHT TITLE AND ORDER NUMBER-->
			<div class="thank-you--mast">
				<!-- THANK YOU MESSAGE, TOP-->
				<p class="woocommerce-notice woocommerce-notice--success woocommerce-thankyou-order-received"><?php echo apply_filters( 'woocommerce_thankyou_order_received_text', __( 'Thank you for your order!', 'woocommerce' ), $order ); ?></p>
				<!--ORDER NUMBER-->
				<li class="woocommerce-order-overview__order order">
					<?php _e( 'Order #', 'woocommerce' ); ?>
					<strong><?php echo $order->get_order_number(); ?></strong>
				</li>

				<p>Your order has been recieved, and you should recieve confirmation <b>within 24 hours.</b></p>

				<li class="woocommerce-order-overview__date date">
					<?php _e( 'Order placed:', 'woocommerce' ); ?>
					<strong><?php echo wc_format_datetime( $order->get_date_created() ); ?></strong>
				</li>

			</div>
<!--END TOP GREEN HERO MAST-->

			<div class="share-the-love">
				<!--add the share the love code snippet here-->
			</div>

			<!--CUSTOMER DETAILS-->
			<h3>Customer Details</h3>
			<table>
			  <tr>
			    <td>Email:</td>
			    <td><?php echo $order->get_billing_email(); ?></td>
			  </tr>
				<tr>
					<td>Phone:</td>
					<td><?php echo $order->get_billing_phone(); ?></td>
				</tr>
			</table>

			<div class="row">
				<div class="col-md-6">
					<h4>Shipping</h4>
					<span><?php echo $order->get_billing_first_name() . ' ' . $order->get_billing_last_name(); ?></span><br>
					<span><?php echo $order->get_shipping_address_1() . ', ' . $order->get_shipping_address_2(); ?></span><br>
					<span><?php echo $order->get_shipping_city() . ', ' .$order->get_shipping_state() . ' ' .$order->get_shipping_postcode();?></span>
				</div>
				<div class="col-md-6">
					<h4>Billing</h4>
					<span><?php echo $order->get_billing_first_name() . ' ' . $order->get_billing_last_name(); ?></span><br>
					<span><?php echo $order->get_billing_address_1() . ', ' . $order->get_billing_address_2(); ?></span><br>
					<span><?php echo $order->get_billing_city() . ', ' .$order->get_billing_state() . ' ' .$order->get_billing_postcode();?></span>
				</div>
			</div>


			<!--ORDER DETAILS-->
			<h3>Order Details</h3>
			<table>
			  <tr>
			    <td>Email:</td>
			    <td><?php echo $order->get_billing_email(); ?></td>
			  </tr>
				<tr>
					<td>Phone:</td>
					<td><?php echo $order->get_billing_phone(); ?></td>
				</tr>
			</table>

			<ul class="woocommerce-order-overview woocommerce-thankyou-order-details order_details">


				<?php if ( is_user_logged_in() && $order->get_user_id() === get_current_user_id() && $order->get_billing_email() ) : ?>
					<li class="woocommerce-order-overview__email email">
						<?php _e( 'Email:', 'woocommerce' ); ?>
						<strong><?php echo $order->get_billing_email(); ?></strong>
					</li>
				<?php endif; ?>

				<li class="woocommerce-order-overview__total total">
					<?php _e( 'Total:', 'woocommerce' ); ?>
					<strong><?php echo $order->get_formatted_order_total(); ?></strong>
				</li>

				<?php if ( $order->get_payment_method_title() ) : ?>
					<li class="woocommerce-order-overview__payment-method method">
						<?php _e( 'Payment method:', 'woocommerce' ); ?>
						<strong><?php echo wp_kses_post( $order->get_payment_method_title() ); ?></strong>
					</li>
				<?php endif; ?>

			</ul>

		<?php endif; ?>

		<?php do_action( 'woocommerce_thankyou_' . $order->get_payment_method(), $order->get_id() ); ?>
		<?php do_action( 'woocommerce_thankyou', $order->get_id() ); ?>

	<?php else : ?>

		<p class="woocommerce-notice woocommerce-notice--success woocommerce-thankyou-order-received"><?php echo apply_filters( 'woocommerce_thankyou_order_received_text', __( 'Thank you. Your order has been received.', 'woocommerce' ), null ); ?></p>

	<?php endif; ?>

</div>
