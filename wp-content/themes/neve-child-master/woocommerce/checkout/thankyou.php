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
				<?php if ($order->payment_method_title == 'Pay Over Time') { echo '<img height="1" width="1" border="0" alt="" src="https://s.amazon-adsystem.com/iui3?d=forester-did&ex-fargs=%3Fid%3Dcc5bc431-86c7-13c2-821f-b69a3326b4c6%26type%3D48%26m%3D1&ex-fch=416613&ex-src=https://www.ghostbed.com/&ex-hargs=v%3D1.0%3Bc%3D2706589544130%3Bp%3DCC5BC431-86C7-13C2-821F-B69A3326B4C6" />'; }



					 else if ($order->payment_method_title == 'Zibby') { echo '<img height="1" width="1" border="0" alt="" src="https://s.amazon-adsystem.com/iui3?d=forester-did&ex-fargs=%3Fid%3D5b2adb08-2b49-321c-5171-36bfae26214f%26type%3D47%26m%3D1&ex-fch=416613&ex-src=https://www.ghostbed.com/&ex-hargs=v%3D1.0%3Bc%3D2706589544130%3Bp%3D5B2ADB08-2B49-321C-5171-36BFAE26214F" />'; }
					 else { echo ''; }?>
				<!--ORDER NUMBER-->
				<li class="woocommerce-order-overview__order order">
					<?php _e( 'Order #', 'woocommerce' ); ?>
					<strong><?php echo $order->get_order_number(); ?></strong>
				</li>

				<p>Your order has been received, and you should receive confirmation <b>within 24 hours.</b></p>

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
			    <td class="head-txt">Email:</td>
			    <td style="width: 13%;"><?php echo $order->get_billing_email(); ?></td>
			  </tr>
				<tr>
					<td class="head-txt">Phone:</td>
					<td style="width: 13%;"><?php echo $order->get_billing_phone(); ?></td>
				</tr>
			</table>

			<div style="margin: 35px auto !important;" class="row">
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
					<th class="head-txt">Item</th>
					<th class="head-txt">Quantity</th>
					<th class="head-txt">Cost</th>
				</tr>
			  <?php
				// Iterating through each "line" items in the order
				foreach ($order->get_items() as $item_id => $item_data) {
				    $product = $item_data->get_product();  // Get an instance of corresponding the WC_Product object
				    $product_name = $product->get_name(); // Get the product name
						$product_img = $product->get_image() ;
				    $item_quantity = $item_data->get_quantity(); // Get the item quantity
				    $item_total = $item_data->get_subtotal(); // Get the item line total
						echo '<tr>' ;
						echo '<td>'. $product_img . ' ' . $product_name . '</td>' ;
						echo '<td><i style="margin-right:7px;" class="fas fa-times"></i>' . $item_quantity . '</td>' ;
						echo '<td>$' . $item_total . '</td>' ;
						echo '</tr>';
				}
				?>
			</table>

			<!--PURCHASE SUMMARY-->
			<h3>Purchase Summary</h3>
			<table>
				<?php
						echo '<tr>' ;
						echo '<td class="head-txt">Subtotal</td>' ;
						echo '<td style="width: 13%;">$'.$order->get_subtotal().'</td>' ;
						echo '</tr>';

						echo '<tr>' ;
						echo '<td class="head-txt">Discount</td>' ;
						echo '<td>- $'.$order->get_discount_total().'</td>' ;
						echo '</tr>';

						echo '<tr>' ;
						echo '<td class="head-txt">Shipping</td>' ;
						echo '<td>'.$order->get_shipping_method().'</td>' ;
						echo '</tr>';

						echo '<tr>' ;
						echo '<td class="head-txt">Tax</td>' ;
						echo '<td>$'.$order->get_total_tax().'</td>' ;
						echo '</tr>';

						echo '<tr>' ;
						echo '<td class="head-txt">Payment Method</td>' ;
						echo '<td>$'.$order->get_payment_method_title().'</td>' ;
						echo '</tr>';

						echo '<tr id="total">' ;
						echo '<td class="head-txt">Total</td>' ;
						echo '<td>$'.$order->get_total().'</td>' ;
						echo '</tr>';
				?>
			</table>

			<div class="ship-free">
				<h2>All orders ship free <b>within 24 hours</b></h2>
				<div class="row">
					<div class="col-md-4">
						<img src="/dist/images/moon.png">
						<span>101 Night Sleep Trial</span>
					</div>
					<div class="col-md-4">
						<img src="/dist/images/truck.png">
						<span>Free Shipping</span>
					</div>
					<div class="col-md-4">
						<img src="/dist/images/star.png">
						<span>25 Year Warranty</span>
					</div>
				</div>
			</div>

			<style>
			.yotpo-reviews-carousel {
				max-width:1500px !important;
				margin-top:50px !important;
			}
			</style>

			<div style="margin:0 auto;max-width:1500px !important;" class="yotpo yotpo-reviews-carousel"
			 data-background-color="transparent"
			 data-mode="top_rated"
			 data-type="site"
			 data-count="9"
			 data-show-bottomline="1"
			 data-autoplay-enabled="1"
			 data-autoplay-speed="3000"
			 data-show-navigation="1">&nbsp;</div>

		<?php endif; ?>


	<?php else : ?>

		<p class="woocommerce-notice woocommerce-notice--success woocommerce-thankyou-order-received"><?php echo apply_filters( 'woocommerce_thankyou_order_received_text', __( 'Thank you. Your order has been received.', 'woocommerce' ), null ); ?></p>

	<?php endif; ?>

</div>
