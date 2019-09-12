<?php
/**
 * Review order table
 *
 * This template can be overridden by copying it to yourtheme/woocommerce/checkout/review-order.php.
 *
 * HOWEVER, on occasion WooCommerce will need to update template files and you
 * (the theme developer) will need to copy the new files to your theme to
 * maintain compatibility. We try to do this as little as possible, but it does
 * happen. When this occurs the version of the template file will be bumped and
 * the readme will list any important changes.
 *
 * @see 	    https://docs.woocommerce.com/document/template-structure/
 * @package 	WooCommerce/Templates
 * @version     3.3.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<table class="shop_table woocommerce-checkout-review-order-table">
	<thead>
		<tr>
			<th class="product-name"><?php _e( 'Product', 'woocommerce' ); ?></th>
			<!--add empty th to fill thead tag compeltely, and remove empty space from the top header -->
			<th></th>
			<th class="product-total"><?php _e( 'Total', 'woocommerce' ); ?></th>
		</tr>
	</thead>
	<tbody>
		<?php
			do_action( 'woocommerce_review_order_before_cart_contents' );

			foreach ( WC()->cart->get_cart() as $cart_item_key => $cart_item ) {
				$_product     = apply_filters( 'woocommerce_cart_item_product', $cart_item['data'], $cart_item, $cart_item_key );

				if ( $_product && $_product->exists() && $cart_item['quantity'] > 0 && apply_filters( 'woocommerce_checkout_cart_item_visible', true, $cart_item, $cart_item_key ) ) {
					?>
					<tr class="<?php echo esc_attr( apply_filters( 'woocommerce_cart_item_class', 'cart_item', $cart_item, $cart_item_key ) ); ?>">
						<td class="product-thumbnail">
							<?php
								$thumbnail = apply_filters( 'woocommerce_cart_item_thumbnail', $_product->get_image(), $cart_item, $cart_item_key );

								if ( ! $product_permalink ) {
									echo $thumbnail; // PHPCS: XSS ok.
								} else {
									printf( '<a href="%s">%s</a>', esc_url( $product_permalink ), $thumbnail ); // PHPCS: XSS ok.
								}
							?>
						</td>
						<td colspan="2" class="product-name">
							<?php echo apply_filters( 'woocommerce_cart_item_name', $_product->get_name(), $cart_item, $cart_item_key ) . '&nbsp;'; ?>
							<?php echo apply_filters( 'woocommerce_checkout_cart_item_quantity', ' <strong class="product-quantity">' . sprintf( '&times; %s', $cart_item['quantity'] ) . '</strong>', $cart_item, $cart_item_key ); ?>
							<?php echo wc_get_formatted_cart_item_data( $cart_item ); ?>
							<?php echo apply_filters( 'woocommerce_cart_item_subtotal', WC()->cart->get_product_subtotal( $_product, $cart_item['quantity'] ), $cart_item, $cart_item_key ); ?>

						</td>
						<!--<td class="product-total">
						</td>-->
					</tr>
					<?php
				}
			}

			do_action( 'woocommerce_review_order_after_cart_contents' );
		?>
	</tbody>
	<tfoot>

		<tr class="cart-subtotal">
			<th colspan="2"><?php _e( 'Subtotal', 'woocommerce' ); ?></th>
			<td><?php wc_cart_totals_subtotal_html(); ?></td>
		</tr>

		<?php foreach ( WC()->cart->get_coupons() as $code => $coupon ) : ?>
			<tr class="cart-discount coupon-<?php echo esc_attr( sanitize_title( $code ) ); ?>">
				<th colspan="2"><?php wc_cart_totals_coupon_label( $coupon ); ?></th>
				<td><?php wc_cart_totals_coupon_html( $coupon ); ?></td>
			</tr>
		<?php endforeach; ?>

		<?php if ( WC()->cart->needs_shipping() && WC()->cart->show_shipping() ) : ?>

			<?php do_action( 'woocommerce_review_order_before_shipping' ); ?>

			<?php wc_cart_totals_shipping_html(); ?>

			<?php do_action( 'woocommerce_review_order_after_shipping' ); ?>

		<?php endif; ?>

		<?php foreach ( WC()->cart->get_fees() as $fee ) : ?>
			<tr class="fee">
				<th colspan="2"><?php echo esc_html( $fee->name ); ?></th>
				<td><?php wc_cart_totals_fee_html( $fee ); ?></td>
			</tr>
		<?php endforeach; ?>

		<?php if ( wc_tax_enabled() && ! WC()->cart->display_prices_including_tax() ) : ?>
			<?php if ( 'itemized' === get_option( 'woocommerce_tax_total_display' ) ) : ?>
				<?php foreach ( WC()->cart->get_tax_totals() as $code => $tax ) : ?>
					<tr class="tax-rate tax-rate-<?php echo sanitize_title( $code ); ?>">
						<th colspan="2"><?php echo esc_html( $tax->label ); ?></th>
						<td><?php echo wp_kses_post( $tax->formatted_amount ); ?></td>
					</tr>
				<?php endforeach; ?>
			<?php else : ?>
				<tr class="tax-total">
					<th colspan="2"><?php echo esc_html( WC()->countries->tax_or_vat() ); ?></th>
					<td><?php wc_cart_totals_taxes_total_html(); ?></td>
				</tr>
			<?php endif; ?>
		<?php endif; ?>

		<?php do_action( 'woocommerce_review_order_before_order_total' ); ?>

		<tr class="order-total">
			<th colspan="2"><?php _e( 'Total', 'woocommerce' ); ?></th>
			<td><?php wc_cart_totals_order_total_html(); ?></td>
		</tr>

		<?php do_action( 'woocommerce_review_order_after_order_total' ); ?>

	</tfoot>


</table>


<script>

$(function(){
	$('.woocommerce-remove-coupon').click(function () {
		var url = this.href;
		var message = $('.woocommerce-message');
		var coupon_name = $('.woocommerce-remove-coupon').attr("data-coupon");
		var confirmText = "The " + coupon_name + " is the BEST coupon available for this purchase. Are you sure you want to remove?\n";
		if(confirm(confirmText)) {
		    $.ajax({
		        type:"POST",
		        url:url,
		        success:function () {
				jQuery(document.body).trigger("update_checkout");
				message.html("Coupon code removed successfully.");
		        // Here goes something...
		        },
		    });
		}
		return false;
	});
});

	$(document).ready(function(){

		$(".quantity").append('<div class="inc buttonx">+</div><div class="dec buttonx">-</div>');
		$(".buttonx").on("click", function() {
			var $button = $(this);
			var oldValue = $button.parent().find("input").val();

			if ($button.text() == "+") {
				var newVal = parseFloat(oldValue) + 1;
			} else {
				// Don't allow decrementing below zero
				if (oldValue > 0) {
					var newVal = parseFloat(oldValue) - 1;
				} else {
					newVal = 0;
				}
			}

			$button.parent().find("input").val(newVal);
		});

		//free item removal ajax, calls the function in functions.php
		$('.free_item_from_coupon').parent().parent().find( ".remove" ).on( 'click', function(e){
			e.preventDefault();
			if (confirm("You are getting a FREE ITEM with this purchase. Are you sure you want to remove it?")) {
				//$.blockUI();
				$.ajax({
					type: "POST",
					url: 'https://www.ghostbed.com/wp-admin/admin-ajax.php',
					data: {action : 'add_substitute_coupon'},
					complete: function (res)
					{
						if (res)
						{
							//alert(res);
							//$.unblockUI();
							jQuery('body').trigger('update_checkout');
							//alert('Removed Successfully, added new coupon');
						}
					}
				});
			}
		});
	});
</script>

<style>
	/*moves the item remove x at checkout page*/
	#content table.shop_table a.remove {
		float: right !important;
	}
	.cqoc_product_name {
		margin-bottom: 14px;
		display: block;
	}
	.buttonx {
		cursor: pointer;
		font-size: 15px;
		position: absolute;
		font-weight: 900;
		top: 3px;
		width: 25px;
		color: white;
		height: 25px;
		background: rgba(118, 189, 29, 0.68);
		border-radius: 37px;
		padding: 0px 7px 1px 7px;
		border: 1px solid #fff;
		float: right;
		text-align: center;
		-webkit-transition-timing-function: linear;
		transition-timing-function: linear;
	}
	.buttonx:hover {
		background-color:rgb(118, 189, 29);

	}
	.cqoc_product_name {font-weight:600;}
	span.woocommerce-Price-amount.amount {margin-top:0 !important}
	.cqoc_product_name {
		margin-bottom: 9px;
		display: block;
		font-size: 15px;
		line-height: 14px;
	}
	.woocommerce table.shop_table td {
		padding: 10px 0px 0px 10px;
	}
	.dec {left:10px;}
	.inc {right:48px;}
	.product-name .quantity {
		position: relative !important;
		width: 170px;
		top: 19px !important;
	}
	.cart_item td:first-child {padding: 30px 15px 0 0 !important; vertical-align:top !important;}
	/* Hide HTML5 Up and Down arrows. */
	.woocommerce .quantity input[type="number"]::-webkit-outer-spin-button, input[type="number"]::-webkit-inner-spin-button {
		-webkit-appearance: none;
		margin: 0;
	}

	.woocommerce .quantity input[type="number"] {
		-moz-appearance: textfield;
	}
	.attribute-value {
		margin-top:22px;
		display: block;
		font-size: 15px !important;
	}
	.woocommerce-page .woocommerce .quantity input.input-text {width:50px !important; margin:0 40px; position: initial;}
	span.woocommerce-Price-amount.amount {
		text-align: right;
		float: right;
		display: block;
		margin-top: 26px;
	}
	.attribute-value {    margin-top: 0 !important;
		position: relative;
		top: -41px;
		font-size: 14px !important;
		left: 0;}
	.badge {font-size: 16px !important;}
	#delayed-shipping {
		display:block;
		color:red;
		font-size: 13px;
		position: absolute;
		bottom: 26px;
		line-height: 1.1;
	}
	@media (max-width:480px){
		#delayed-shipping {
			font-size: 12px;
			text-align: left;
			position: absolute;
			bottom: 6px;
			left: -93px;
			line-height: 1.1;
			width: 100px;
		}
	}
	@media (max-width: 768px){
		.page-id-14 .nv-content-wrap.entry-content {
		    margin-top: 0 !important;;
		}
	}
</style>
