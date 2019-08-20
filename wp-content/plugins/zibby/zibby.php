<?php
/*
Plugin Name: WooCommerce Zibby
Description: Enable Zibby Checkout for WooCommerce 3.X
Version:     3.0
Author:      Cognical
License:     GPL2
License URI: https://www.gnu.org/licenses/gpl-2.0.html
Text Domain: wporg
Domain Path: /languages
*/

if (!class_exists('WC_Payment_Gateway')) {
    return;
}

class WC_Payment_Gateway_Zibby extends WC_Payment_Gateway {


    private static $instance;
    private function __clone() {}
    private function __wakeup() {}

     public static function getInstance() {
        if ( null === self::$instance ) {
            self::$instance = new self();
        }

        return self::$instance;
    }

    /**
     * Constructor for the gateway.
     */
    public function __construct() {
        $this->id = 'zibby';
        $this->has_fields = false;
        $this->method_title = 'Zibby';
        $this->icon = plugins_url( 'assets/images/icon.png', __FILE__ );
        $this->title = 'Zibby';
        $this->method_description = 'Buy now. Pay over time with Zibby';
        $this->dev_mode = false;

        // Load the settings
        $this->init_form_fields();
        $this->init_settings();

        // Get settings
        $this->enable_for_virtual = true;

    }


    public function init() {
        add_action( 'woocommerce_update_options_payment_gateways_' . $this->id, array( $this, 'process_admin_options' ) );
        add_action( 'woocommerce_api_' . strtolower( get_class( $this ) ), array( $this, 'callback_handler' ) );
        add_action( 'woocommerce_before_checkout_form', array( $this, 'add_jscript' ) );
        add_action( 'woocommerce_checkout_update_order_review', array($this, 'taxexempt_checkout_update_order_review' ));
        add_action( 'add_meta_boxes', array($this, 'add_meta_boxes' ) );
        add_action( 'wp_ajax_cancel_order', array($this, 'cancel_order_ajax' ) );
        add_action( 'admin_enqueue_scripts', array($this, 'admin_scripts' ) );


    }

    public function taxexempt_checkout_update_order_review() {
        if ($_POST['payment_method'] == 'zibby') {
            WC()->customer->set_is_vat_exempt(true);
        } else {
            WC()->customer->set_is_vat_exempt(false);
        }
    }

    /**
     * Build the entire cart object in a way that the Zibby plugin
     * can understand.
     *
     * @return array
     */
    public function get_zibby_checkout_object() {
        $order_id = $_GET['order'];
        $order = new WC_Order( $order_id );

        $zibby_checkout_object = array(
            'customer' => array(
                'billing' => array(
                    'first_name'  => $order->billing_first_name,
                    'middle_name' => $order->billing_middle_name,
                    'last_name'   => $order->billing_last_name,
                    'address'     => $order->billing_address_1,
                    'address2'    => $order->billing_address_2,
                    'country'     => $order->billing_country,
                    'city'        => $order->billing_city,
                    'state'       => $order->billing_state,
                    'zip'         => $order->billing_postcode,
                    'phone'       => $order->billing_phone,
                    'email'       => $order->billing_email
                ),
                'shipping' => array(
                    'first_name'  => $order->shipping_first_name,
                    'middle_name' => $order->shipping_middle_name,
                    'last_name'   => $order->shipping_last_name,
                    'address'     => $order->shipping_address_1,
                    'address2'    => $order->shipping_address_2,
                    'country'     => $order->shipping_country,
                    'city'        => $order->shipping_city,
                    'state'       => $order->shipping_state,
                    'zip'         => $order->shipping_postcode,
                    'phone'       => $order->shipping_phone,
                    'email'       => $order->shipping_email
                )
            ),
            'items' => $this->get_formatted_items_for_zibby(),
            'checkout' => array(
                'customer_id' => $order_id,
                'shipping_amount' => $order->get_total_shipping(),
                'discounts' => $this->get_formatted_discounts_for_zibby( $order )
            ),
            'urls' => array(
                'return' => get_site_url() . '/wc-api/WC_Payment_Gateway_Zibby?order=' . $order_id,
                'cancel' => ''
            )
        );

        return $zibby_checkout_object;
    }

    /**
     * Iterates over the WooCommerce cart items and formats them in a way
     * that the Zibby plugin can understand.
     *
     * @return array
     */
    function get_formatted_items_for_zibby() {
        $processed_items = array();

        $items = WC()->cart->get_cart();

        foreach($items as $item => $values) {

            $product = $values['data']->post;
            $product_with_sku = new WC_Product($values['data']->id);

            $item = new stdClass();
            $item->sku = $product_with_sku->get_sku();
            $item->display_name = $product->post_title;
            $item->unit_price = $values['line_subtotal'] / $values['quantity'];
            $item->quantity = $values['quantity'];

            $processed_items[] = $item;

        }

        return $processed_items;
    }

    /**
     * Iterates over the WooCommerce cart discounts and formats them in a way
     * that the Zibby plugin can understand.
     *
     * @return array
     */
    public function get_formatted_discounts_for_zibby($order) {
        $items = WC()->cart->coupons;
        $processed_items = array();

        foreach($items as $item => $coupon) {
            $processed_items[] = array(
                'discount_name' => $coupon->code,
                'discount_amount' => intval($coupon->amount)
            );
        }

        return $processed_items;
    }

    /**
     * After WooCommerce validates the checkout form we have it redirect
     * to itself with the 'zibby' query param. This lets us know it's time
     * to bootstrap the Zibby plugin.
     *
     * The cart, config JSON and Zibby JS snippet get embedded into the
     * page here.
     */
    public function add_jscript() {
       wp_enqueue_script( 'woocommerce_zibby_gateway', plugins_url( 'assets/js/zibby-gateway.js', __FILE__));

       if ($_GET['zibby'] == 1) {
            $zibby_checkout_object = $this->get_zibby_checkout_object();
            wp_enqueue_script( 'woocommerce_zibby', plugins_url( 'assets/js/zibby-checkout.js', __FILE__));
            wp_localize_script( 'woocommerce_zibby', 'zibbyCart', $zibby_checkout_object);
        }
    }

    /**
     * Zibby only supports US customers and is not available in some states
     *
     * @return bool
     */
    function is_available() {
        $is_available = ( 'yes' === $this->enabled ) ? true : false;

        if ( WC()->customer && ( "US" !== WC()->customer->get_billing_country() ) ) {
            $is_available = false;
        } else if (WC()->customer){
            $zibby_unavailable_states = ['NJ', 'MN', 'WI', 'WY'];
            $state = WC()->customer->get_billing_state();

            if (in_array($state, $zibby_unavailable_states)) {
                $is_available = false;
            }
        }

        return $is_available;
    }

    /**
     * Initialise Gateway Settings Form Fields.
     */
    public function init_form_fields() {
        $this->form_fields = array(
            'enabled' => array(
                'title'       => __( 'Enable Zibby', 'woocommerce' ),
                'label'       => __( 'Enable Zibby Preapproval/Checkout', 'woocommerce' ),
                'type'        => 'checkbox',
                'description' => '',
                'default'     => 'no'
            ),
            'environment' => array(
                'title' => __( 'Environment', 'woocommerce' ),
                'type' => 'text',
                'description' => __( 'Which Zibby domain to use as environment', 'woocommerce' ),
                'default' => __( 'n/a', 'woocommerce' )
            ),
            'private_token' => array(
                'title' => __( 'Private API key', 'woocommerce' ),
                'type' => 'text',
                'description' => __( 'This is the retailer API key that was provided to you by Zibby', 'woocommerce' ),
                'default' => __( '', 'woocommerce' )
            ),
            'public_token' => array(
                'title' => __( 'Public API key', 'woocommerce' ),
                'type' => 'text',
                'description' => __( 'This is the retailer API key that was provided to you by Zibby', 'woocommerce' ),
                'default' => __( '', 'woocommerce' )
            )
        );
    }

    /**
     * Process the payment and return the result.
     *
     * @param int $order_id
     * @return array
     */
    public function process_payment( $order_id ) {
        $order = wc_get_order( $order_id );

        $redirect_url = add_query_arg(
            array(
                'zibby' => '1',
                'order' => $order_id,
                'nonce' => wp_create_nonce( 'zibby-checkout-order-' . $order_id )
            ), get_permalink( wc_get_page_id( 'checkout' ) )
        );

        return array(
            'result'   => 'success',
            'redirect' => $redirect_url
        );
    }

    /**
     * Called both when the Zibby plugin successfully originates a lease
     * as well as when the user completes the flow.
     *
     * If the request method is POST it means Zibby is attempting to update
     * the status of an order in Woo. Decode the response and update the
     * appropriate order.
     *
     * If the request method is GET, simply redirect to the Woo thank you
     * page.
     *
     * @param int $order_id
     * @return array
     */
    public function callback_handler() {
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $zibby_response = json_decode(file_get_contents('php://input'));
            $order = new WC_Order( $zibby_response->customer_id );

            $status = $this->get_status($zibby_response->uid);

            if ($status != 'pending' && $status != 'current') {
                return;
            }

            $order->payment_complete( $zibby_response->uid );

        } else {
            $order_id = $_GET['order'];
            $order = new WC_Order( $order_id );
            header('Location:' . $this->get_return_url( $order ));
        }
    }

    /**
     * If this is a Zibby order, initialize the Zibby status
     * metabox in the admin.
     */
    public function add_meta_boxes() {
        $meta = get_post_meta($_GET['post']);

        if (!array_key_exists('_cart_hash', $meta)) {
            return;
        }

        $order = new WC_Order( $_GET['post'] );
        $payment_method = wc_get_payment_gateway_by_order($order)->title;

        if ($payment_method != 'Zibby') return;

        $transaction_id = $order->get_transaction_id();
        $status = $this->get_status( $transaction_id );

        if (!$transaction_id || !$status) return;

        add_meta_box(
            'woocommerce-order-my-custom',
            __( 'Zibby Status' ),
            array($this, 'get_zibby_status_meta_box'),
            'shop_order',
            'side',
            'default',
            array($status)
        );
    }

    /**
     * Gets the current status of a Zibby order.
     */
    public function get_status($transaction_id) {
        $application = $this->make_authenticated_request('application/' .
            $transaction_id . '/', false, 'ng');

        return $application->status;
    }

    /**
     * Determine environment, API type etc and make authenticated
     * request to Zibby.
     */
    public function make_authenticated_request($resource, $is_private, $api) {
        $token = $is_private ? $this->get_option( 'private_token' ) : $this->get_option( 'public_token' );
        $host  = $this->dev_mode ? 'http://localhost:8000' : $this->get_option('environment');
        $host .= $api == 'ng' ? '/api/ng/zibbyjs/' : '/api/v3/';

        $options = array(
            'method' => 'GET',
            'headers' => array(
                'Authorization' => 'Bearer ' . $token,
                'Content-Type' => 'application/json'
            )
        );

        $url = $host . $resource;
        $response = wp_remote_get( $url, $options );
        return json_decode($response['body']);
    }

    /**
     *
     */
    public function cancel_order_ajax() {
        $post_id = $_POST['data'];
        $order = new WC_Order( $post_id );
        $transaction_id = $order->get_transaction_id();

        $application = $this->make_authenticated_request('application/' .
            $transaction_id . '/cancel_order/', true, 'v3');

        $transaction_id = $order->get_transaction_id();
        $status = $this->get_status( $transaction_id );

        if ($status == 'canceled') {
            $order->update_status( 'cancelled' );
        }
    }

    /**
     *
     */
    public function admin_scripts($hook) {
        if ( 'post.php' != $hook ) {
            return;
        }

        wp_enqueue_script( 'zibby-status', plugins_url( 'assets/js/zibby-status.js', __FILE__), 'jQuery');
    }

    public function get_icon() {
        $icon_html = '<img src="' . plugins_url( 'assets/images/icon.png', __FILE__ ) . '"><a  style="float: right; font-size: .83em;" onclick="javascript:window.open(\'https://s3.amazonaws.com/about-zibby/index.html\',\'WIZibby\',\'toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=yes, resizable=yes, width=1060, height=700\'); return false;" title="' . esc_attr__( 'What is Zibby?', 'woocommerce' ) . '">' . esc_attr__( 'What is Zibby?', 'woocommerce' ) . '</a>';
        return apply_filters( 'woocommerce_gateway_icon', $icon_html, $this->id );
    }

    /**
     * Build the HTML/CSS for the Zibby status metabox in the
     * edit order admin.
     */
    function get_zibby_status_meta_box($data, $box) {
        $status = $box['args']['0'];
        ?>
        <style>
            .zibby-status { color: #0085ba; display: inline-block; }
            .zibby-status.canceled { color: red; }
            .zibby-status-container .button { float: right; margin-top: 10px; }
            .zibby-status-container.canceled .button { display: none; }
        </style>

        <div class="zibby-status-container <?php echo $status ?>">
            <h1 class="zibby-status <?php echo $status ?>"><?php echo $status; ?></h1>
            <a class="cancel-order button save_order button-primary">Cancel order</a>
        </div>

    <?php }

}


class Loader {
    private static $instance = null;
    private $gateway = null;
    private function __clone() {}
    private function __wakeup() {}

    public static function getInstance() {
        if ( null === self::$instance ) {
            self::$instance = new self();
        }

        return self::$instance;
    }

    public function get_gateway() {
        if ($this->gateway == null) {
            $this->gateway = WC_Payment_Gateway_Zibby::getInstance();
            $this->gateway->init();
        }
        return $this->gateway;
    }

    public function __construct() {
        $this->get_gateway();
        add_filter( 'woocommerce_payment_gateways',  array($this, 'wc_payment_gateway_zibby' ) );
        add_action( 'wp', array($this, 'init') );
    }

    public function init() {
        $this->is_checkout = is_checkout();
        $zibby_config = array(
            'environment' => $this->get_gateway()->get_option( 'environment' ),
            'api_key' => $this->get_gateway()->get_option( 'public_token' )
        );

        wp_register_script('zibby_config', false);
        wp_localize_script('zibby_config', '_zibby_config', $zibby_config);
        wp_enqueue_script ('zibby_config');

        $dependencies = array();
        if ($this->is_checkout) {
            $dependencies[] = 'woocommerce_zibby';
        }

        wp_enqueue_script( 'zibby_js', plugins_url( 'assets/js/zibby.js', __FILE__), $dependencies, '', true);
   }

    public function wc_payment_gateway_zibby($methods) {
        $methods[] = 'WC_Payment_Gateway_Zibby';
        return $methods;
    }
}


$GLOBALS['loader'] = Loader::getInstance();
