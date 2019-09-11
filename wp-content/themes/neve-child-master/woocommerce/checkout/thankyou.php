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
 * @author 		WooThemes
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

			<p class="woocommerce-notice woocommerce-notice--success woocommerce-thankyou-order-received"><?php echo apply_filters( 'woocommerce_thankyou_order_received_text', __( 'Thank you. Your order has been received.', 'woocommerce' ), $order ); ?></p>

			<p class="woocommerce-thankyou-order-received">
			<b><i>Your items will be shipped and you will receive confirmation within 24 business hours.</i></b>
		    </p>

	<!-- Use of this pixel is subject to the Amazon ad specs and policies at http://www.amazon.com/b/?&node=7253015011 --><script type='text/javascript'>var _pix = document.getElementById('_pix_id_245f7138-4825-69f5-4d2d-43cd3d36da27');if (!_pix) { var protocol = '//'; var a = Math.random() * 1000000000000000000; _pix = document.createElement('iframe'); _pix.style.display = 'none'; _pix.setAttribute('src', protocol + 's.amazon-adsystem.com/iu3?d=generic&ex-fargs=%3Fid%3D245f7138-4825-69f5-4d2d-43cd3d36da27%26type%3D30%26m%3D1&ex-fch=416613&ex-src=https://www.ghostbed.com/checkout/order-received/&ex-hargs=v%3D1.0%3Bc%3D2706589544130%3Bp%3D245F7138-4825-69F5-4D2D-43CD3D36DA27' + '&cb=' + a); _pix.setAttribute('id','_pix_id_245f7138-4825-69f5-4d2d-43cd3d36da27'); document.body.appendChild(_pix);}</script><noscript> <img height='1' width='1' border='0' alt='' src='https://s.amazon-adsystem.com/iui3?d=forester-did&ex-fargs=%3Fid%3D245f7138-4825-69f5-4d2d-43cd3d36da27%26type%3D30%26m%3D1&ex-fch=416613&ex-src=https://www.ghostbed.com/checkout/order-received/&ex-hargs=v%3D1.0%3Bc%3D2706589544130%3Bp%3D245F7138-4825-69F5-4D2D-43CD3D36DA27' /></noscript>

	<script>(function(w,d,t,r,u){var f,n,i;w[u]=w[u]||[],f=function(){var o={ti:"5129748"};o.q=w[u],w[u]=new UET(o),w[u].push("pageLoad")},n=d.createElement(t),n.src=r,n.async=1,n.onload=n.onreadystatechange=function(){var s=this.readyState;s&&s!=="loaded"&&s!=="complete"||(f(),n.onload=n.onreadystatechange=null)},i=d.getElementsByTagName(t)[0],i.parentNode.insertBefore(n,i)})(window,document,"script","//bat.bing.com/bat.js","uetq");</script><noscript><img src="//bat.bing.com/action/0?ti=5129748&Ver=2" height="0" width="0" style="display:none; visibility: hidden;" /></noscript>

		<script type="text/javascript">
        var _vis_opt_revenue = "REPLACE_THIS_WITH_ACTUAL_REVENUE";
        window._vis_opt_queue = window._vis_opt_queue || [];
        window._vis_opt_queue.push(function() {_vis_opt_revenue_conversion(_vis_opt_revenue);});
		</script>

		<script>(function(t,e,s,o){var n,c,l;t.SMCX=t.SMCX||[],e.getElementById(o)||(n=e.getElementsByTagName(s),c=n[n.length-1],l=e.createElement(s),l.type="text/javascript",l.async=!0,l.id=o,l.src=["https:"===location.protocol?"https://":"http://","widget.surveymonkey.com/collect/website/js/HU5OO4n0hbVdCJ5yCFIlpacfkVhr2VDTeElZELe_2Fndm_2F4dYuILq3xLfm6JHDvGIo.js"].join(""),c.parentNode.insertBefore(l,c))})(window,document,"script","smcx-sdk");</script>

			<ul class="woocommerce-order-overview woocommerce-thankyou-order-details order_details">

				<li class="woocommerce-order-overview__order order">
					<?php _e( 'Order number:', 'woocommerce' ); ?>
					<strong><?php echo $order->get_order_number(); ?></strong>
				</li>

				<li class="woocommerce-order-overview__date date">
					<?php _e( 'Date:', 'woocommerce' ); ?>
					<strong><?php echo wc_format_datetime( $order->get_date_created() ); ?></strong>
				</li>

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
			<div class="clear"></div>

	<!--<p id="delay-message"></p>-->
<script>
  window.dataLayer = window.dataLayer || []
  dataLayer.push({
    'transactionId': '<?php echo $order->get_order_number(); ?>',
    'transactionDate': '<?php echo date('Y-m-d', strtotime($order->order_date)); ?>',
    'transactionTotal': <?php echo $order->get_total(); ?>,
    'transactionTaxTotal': <?php echo $order->get_total_tax(); ?>,
    'transactionShipTotal': <?php echo $order->get_shipping_total(); ?>,
    'transactionFlatTotal': <?php $useclctotal = $order->get_total();
		$useclctax = $order->get_total_tax();
		$flattotal = $useclctotal - $useclctax;
			echo round( $flattotal); ?>,
    'transactionEmail': '<?php echo esc_html( $order->billing_email ); ?>',
    'transactionPhone': '<?php echo esc_html( $order->billing_phone ); ?>',
    'transactionCoupon': '<?php if( $order->get_used_coupons() ) {

			$coupons_count = count( $order->get_used_coupons() );
		    $i = 1;
		    $coupons_list = '';

		    foreach( $order->get_used_coupons() as $coupon) {
		        $coupons_list .=  $coupon;
		        if( $i < $coupons_count )
		        	$coupons_list .= ', ';
		        $i++;
		    }

		    echo '' . $coupons_list . '';

		}
  ?>',
    'transactionDiscount': '<?php echo $order->get_total_discount(); ?>',
    'paymentmethod': '<?php echo $order->payment_method_title; ?>',
    'billingfirstname': '<?php echo $order->billing_first_name; ?>',
    'billinglastname': '<?php echo $order->billing_last_name; ?>',
    'billingaddress1': '<?php echo $order->billing_address_1; ?>',
    'billingaddress2': '<?php echo $order->billing_address_2; ?>',
    'billingcity': '<?php echo $order->billing_city; ?>',
    'billingstate': '<?php echo $order->billing_state; ?>',
    'billingzip': '<?php echo $order->billing_postcode; ?>',
    'shippingfirstname': '<?php echo $order->shipping_first_name; ?>',
    'shippinglastname': '<?php echo $order->shipping_last_name; ?>',
    'shippingaddress1': '<?php echo $order->shipping_address_1; ?>',
    'shippingaddress2': '<?php echo $order->shipping_address_2; ?>',
    'shippingcity': '<?php echo $order->shipping_city; ?>',
    'shippingstate': '<?php echo $order->shipping_state; ?>',
    'shippingzip': '<?php echo $order->shipping_postcode; ?>',
    'transactionBXitems': [<?php
	$is_visible = $product && $product->is_visible();
	$skuid = 1;

	foreach( $order->get_items() as $item_id => $item ) {
		$product = $item->get_product();

		$terms = get_the_terms( $post->ID, 'product_cat' );
		echo "{";

		echo " \"sku\": \"{$product->get_sku()}\", ";
		echo " \"product_id\": \"{$product->get_id()}\", ";
		echo " \"price\": \"{$order->get_line_total( $item )}\", ";
		echo apply_filters( "woocommerce_order_item_quantity_html", "\"quantity\": " . sprintf( "\"%s\"", $item['qty'] ) . ' }, ', $item );
		$skuid++;
	}
	do_action( 'woocommerce_order_item_meta_start', $item_id, $item, $order );
?>],
	'transactionProducts' : [ <?php
	$is_visible = $product && $product->is_visible();
	$skuid = 1;


	foreach( $order->get_items() as $item_id => $item ) {

	echo "{ 'id': '{$item['product_id']}', ";
	echo " 'sku': '{$item['product_sku']}', ";
	echo " 'price': '{$order->get_line_subtotal( $item )}', ";
	echo apply_filters( "woocommerce_order_item_quantity_html", "'quantity': " . sprintf( "'%s'", $item['qty'] ) . ' }, ', $item );
	$skuid++;
	}
	do_action( 'woocommerce_order_item_meta_start', $item_id, $item, $order );
?>],
  });
</script>
<script>
  var flattotal;
  flattotal = <?php echo round($order->get_total() - $order->get_total_tax()); ?>;
  var bfirstambassador = "<?php echo $order->billing_first_name; ?>";
  var blastambassador = "<?php echo $order->billing_last_name; ?>";
</script>

<?php echo '<script src="https://js.b1js.com/tagcontainer.js?id=88a6448d5e32442ea01d38dbf2815bdf&type=0&order_id=', $order->get_order_number(), '&value=', $order->get_total(), '"></script>';  ?>

		<?php if ($order->payment_method_title == 'Pay Over Time') { echo '<img height="1" width="1" border="0" alt="" src="https://s.amazon-adsystem.com/iui3?d=forester-did&ex-fargs=%3Fid%3Dcc5bc431-86c7-13c2-821f-b69a3326b4c6%26type%3D48%26m%3D1&ex-fch=416613&ex-src=https://www.ghostbed.com/&ex-hargs=v%3D1.0%3Bc%3D2706589544130%3Bp%3DCC5BC431-86C7-13C2-821F-B69A3326B4C6" />'; }

			else if ($order->payment_method_title == 'Zibby') { echo '<img height="1" width="1" border="0" alt="" src="https://s.amazon-adsystem.com/iui3?d=forester-did&ex-fargs=%3Fid%3D5b2adb08-2b49-321c-5171-36bfae26214f%26type%3D47%26m%3D1&ex-fch=416613&ex-src=https://www.ghostbed.com/&ex-hargs=v%3D1.0%3Bc%3D2706589544130%3Bp%3D5B2ADB08-2B49-321C-5171-36BFAE26214F" />'; }
			else { echo ''; }?>

<!-- BEGIN: NSG GUARANTEE -->
<script type="text/javascript" src="//nsg.symantec.com/Web/Seal/gjs.aspx?SN=964884959"></script>
<script type="text/javascript">
if(window._GUARANTEE && _GUARANTEE.Loaded) {
  _GUARANTEE.Guarantee.order    = "<?php echo $order->get_order_number(); ?>";
  _GUARANTEE.Guarantee.subtotal = "<?php echo $order->get_total(); ?>";
  _GUARANTEE.Guarantee.currency = "USD";
  _GUARANTEE.Guarantee.email    = "<?php echo $order->billing_email; ?>";
  _GUARANTEE.WriteGuarantee();
}
</script>
<!-- END: NSG GUARANTEE -->

<!-- Impact -->
<script type="text/javascript">
ire('trackConversion', 17052, {
	orderId: "<?php echo $order->get_order_number(); ?>",
	clickid: "<?php echo $_COOKIE["clickid"]; ?>",
	customerId: "<?php echo $order->get_order_number(); ?>",
	customerEmail: "<?php echo esc_html( $order->billing_email ); ?>",
    customerStatus: "New",
    currencyCode: "USD",
    orderPromoCode: "<?php if( $order->get_used_coupons() ) {

			$coupons_count = count( $order->get_used_coupons() );
		    $i = 1;
		    $coupons_list = '';

		    foreach( $order->get_used_coupons() as $coupon) {
		        $coupons_list .=  $coupon;
		        if( $i < $coupons_count )
		        	$coupons_list .= ', ';
		        $i++;
		    }

		    echo '' . $coupons_list . '';

		}
  ?>",
	orderDiscount: <?php echo $order->get_total_discount(); ?>,
	items: [<?php
	$is_visible = $product && $product->is_visible();
	$skuid = 1;

	foreach( $order->get_items() as $item_id => $item ) {
		$product = $item->get_product();

		$terms = get_the_terms( $post->ID, 'product_cat' );
		echo "{";
		echo " subTotal: {$order->get_line_total( $item )}, ";

		$catoutput = strip_tags(apply_filters( sprintf( "'%s'", $product->get_categories() ) . ' , ', $product->get_categories() ));
		echo " category: \"$catoutput\", ";

		echo " sku: \"{$product->get_sku()}\", ";
		echo apply_filters( "woocommerce_order_item_quantity_html", "quantity: " . sprintf( "%s", $item['qty'] ) . ' }, ', $item );
		$skuid++;
	}
	do_action( 'woocommerce_order_item_meta_start', $item_id, $item, $order );
?>]

}, {verifySiteDefinitionMatch:true});
</script>
<!-- End Impact -->

<style>
.woocommerce-order-received p.woocommerce-notice { color: #000 !important; }

.woocommerce-order-received .woocommerce-order-overview__date.date { color: #000 !important; }

.woocommerce-order-received .woocommerce-order-overview__order.order { font-weight: normal; font-size: 12px !important; color: #000; padding: 3px 10px; margin: 0; }

.woocommerce-order-received .woocommerce-order-overview__date.date { color: #000 !important; padding: 3px 10px; margin-top: 0; }

.woocommerce-order-received p { color: #000; margin-bottom: 20px; }
</style>
<!-- Do Not Place Pixels or Scripts Below This Line -->

		<?php endif; ?>

		<?php do_action( 'woocommerce_thankyou_' . $order->get_payment_method(), $order->get_id() ); ?>
		<?php do_action( 'woocommerce_thankyou', $order->get_id() ); ?>

	<?php else : ?>

		<p class="woocommerce-notice woocommerce-notice--success woocommerce-thankyou-order-received"><?php echo apply_filters( 'woocommerce_thankyou_order_received_text', __( 'Thank you. Your order has been received.', 'woocommerce' ), null ); ?></p>

	<?php endif; ?>

</div>
<!-- Do Not Place Pixels or Scripts Down Here -->
