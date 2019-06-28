<?php
/**
 * Rest Endpoints Handler.
 *
 * @package Neve_Pro\Modules\Woocommerce_Booster\Rest
 */

namespace Neve_Pro\Modules\Woocommerce_Booster\Rest;

use Neve_Pro\Modules\Woocommerce_Booster\Views\Quick_View;
use Neve_Pro\Modules\Woocommerce_Booster\Views\Single_Product;
use Neve_Pro\Modules\Woocommerce_Booster\Views\Wish_List;

/**
 * Class Server
 *
 * @package Neve_Pro\Modules\Woocommerce_Booster\Rest
 */
class Server {

	/**
	 * Server constructor.
	 */
	public function __construct() {
		if ( ! is_user_logged_in() ) {
			$ses = session_id();

			if ( empty( $ses ) ) {
				session_start();
			}
		}
	}

	/**
	 * Wish list meta key.
	 *
	 * @var string
	 */
	private $wishlist_meta_key = 'wish_list_products';

	/**
	 * Initialize the rest functionality.
	 */
	public function register_hooks() {
		add_action( 'rest_api_init', array( $this, 'register_endpoints' ) );
	}

	/**
	 * Register endpoints.
	 */
	public function register_endpoints() {
		register_rest_route(
			'products/v1',
			'/page/(?P<page_number>\d+)/',
			array(
				'methods'  => \WP_REST_Server::CREATABLE,
				'callback' => array( $this, 'get_items' ),
			)
		);

		/**
		 * Quick View endpoint
		 */
		register_rest_route(
			'products/v1',
			'/post/(?P<product_id>\d+)/',
			array(
				'methods'  => \WP_REST_Server::READABLE,
				'callback' => array( $this, 'get_product' ),
				'args'     => array(
					'product_id' => array(
						'validate_callback' => 'absint',
					),
				),
			)
		);

		register_rest_route(
			'neve_pro/v1',
			'/wishlist/',
			array(
				'methods'  => \WP_REST_Server::CREATABLE,
				'callback' => array( $this, 'toggle_wishlist_product' ),
				'args'     => array(
					'product_id' => array(
						'validate_callback' => 'absint',
					),
				),
			)
		);
	}

	/**
	 * Get quick view content.
	 *
	 * @param \WP_REST_Request $request the request.
	 *
	 * @return \WP_REST_Response
	 */
	public function get_product( \WP_REST_Request $request ) {
		if ( empty( $request['product_id'] ) ) {
			return new \WP_REST_Response(
				array(
					'status'  => 'error',
					'message' => '<p>' . __( 'You need to specify the product id.', 'neve' ) . '</p>',
					'markup'  => '<p>' . __( 'Something went wrong while displaying the product.' ) . '</p>',
				)
			);
		}

		$product_id = intval( $request['product_id'] );

		$args = array(
			'post_type'      => 'product',
			'posts_per_page' => 1,
			'post__in'       => array( $product_id ),
		);

		$query = new \WP_Query( $args );

		if ( $query->have_posts() ) {
			ob_start();
			while ( $query->have_posts() ) {
				$query->the_post();
				$this->run_markup_changes( $product_id );
				echo '<div class="product">';
				echo '<div id="product-' . esc_attr( $product_id ) . '" class="' . join( ' ', get_post_class( 'product', $product_id ) ) . '">';
				woocommerce_show_product_sale_flash();
				echo '<div class="nv-qv-gallery-wrap">';
				$this->render_gallery( $product_id );
				echo '</div>';
				echo '<div class="summary entry-summary">';
				echo '<div class="summary-content">';
				do_action( 'woocommerce_single_product_summary' );
				echo '</div>';
				echo '</div>';
				echo '</div>';
				echo '</div>';
			}
			$markup = ob_get_clean();
			$markup = str_replace( 'href="#reviews"', 'href="' . esc_url( get_permalink( $product_id ) ) . '#reviews"', $markup );

			return new \WP_REST_Response(
				array(
					'status' => 'success',
					'markup' => neve_kses_svg( $markup ),
				)
			);
		}

		return new \WP_REST_Response(
			array(
				'status' => 'error',
				'markup' => '<p>' . __( 'Something went wrong while displaying the product.' ) . '</p>',
			)
		);
	}

	/**
	 * Toggle the wishlist status of a product.
	 *
	 * @param \WP_REST_Request $request the rest request.
	 *
	 * @return \WP_REST_Response
	 */
	public function toggle_wishlist_product( \WP_REST_Request $request ) {
		$request_body = $request->get_json_params();
		if ( ! isset( $request_body['product_id'] ) ) {
			return new \WP_REST_Response(
				array(
					'status'  => 'error',
					'message' => __(
						'No Product ID',
						'neve'
					),
				)
			);
		}
		$product = $request_body['product_id'];

		if ( ! is_user_logged_in() ) {
			if ( ! isset( $_SESSION['nv-wishlist'] ) ) {
				$_SESSION['nv-wishlist'] = array();
			}

			if ( array_key_exists( $product, $_SESSION['nv-wishlist'] ) ) {
				unset( $_SESSION['nv-wishlist'][ $product ] );
			} else {
				$_SESSION['nv-wishlist'][ $product ] = true;
			}

			return new \WP_REST_Response(
				array(
					'status'  => 'success',
					'message' => esc_html__( 'Product Toggled', 'neve' ),
				)
			);
		}

		$user_id       = get_current_user_id();
		$current_value = json_decode( get_user_meta( $user_id, $this->wishlist_meta_key, true ), true );

		if ( isset( $current_value[ $product ] ) ) {
			unset( $current_value[ $product ] );
		} else {
			$current_value[ $product ] = true;
		}

		update_user_meta( $user_id, $this->wishlist_meta_key, json_encode( $current_value ) );

		return new \WP_REST_Response(
			array(
				'status'  => 'success',
				'message' => esc_html__( 'Product Toggled', 'neve' ),
			)
		);
	}

	/**
	 * Infinite scroll REST Api callback.
	 *
	 * @param \WP_Rest_Request $request Rest request.
	 *
	 * @return string.
	 */
	public function get_items( \WP_Rest_Request $request ) {

		if ( empty( $request['page_number'] ) ) {
			return new \WP_Error( 'rest_no_products_page_number', __( 'You need to specify the page number', 'neve' ) );
		}

		$output            = '';
		$query_args        = $request->get_body();
		$args              = json_decode( $query_args, true );
		$rows              = get_theme_mod( 'woocommerce_catalog_rows' );
		$cols              = get_theme_mod( 'woocommerce_catalog_columns' );
		$default           = ( $rows * $cols ) > 0 ? $rows * $cols : 12;
		$products_per_page = get_theme_mod( 'neve_products_per_page', $default );

		$args['posts_per_page'] = $products_per_page;
		$args['post_type']      = 'product';
		$args['paged']          = $request['page_number'];
		$args                   = array_merge( $args, wc()->query->get_catalog_ordering_args() );

		$wish_list = new Wish_List();
		$wish_list->run();

		$quick_view = new Quick_View();
		$quick_view->run();

		$query = new \WP_Query( $args );

		if ( $query->have_posts() ) {
			ob_start();
			while ( $query->have_posts() ) {
				$query->the_post();
				wc_get_template_part( 'content', 'product' );
			}
			wp_reset_postdata();
			$output = ob_get_contents();
			ob_end_clean();
		}

		return $output;
	}

	/**
	 * Run markup changes needed.
	 *
	 * @param int $product_id the product id.
	 */
	private function run_markup_changes( $product_id ) {
		// Run single product changes.
		$single = new Single_Product();
		$single->run();

		// Hook in the add to cart button as it's not always available.
		// [depends on hook priority which is not foreseeable]
		$product = wc_get_product( $product_id );
		add_action( 'woocommerce_' . $product->get_type() . '_add_to_cart', 'woocommerce_' . $product->get_type() . '_add_to_cart', 30 );
		add_action( 'woocommerce_product_thumbnails', 'woocommerce_show_product_thumbnails', 20 );

		// Wrap buttons.
		add_action(
			'woocommerce_' . $product->get_type() . '_add_to_cart',
			function () {
				echo '<div class="qv-actions">';
			},
			29
		);
		// Add more details and close wrap.
		add_action(
			'woocommerce_' . $product->get_type() . '_add_to_cart',
			function () use ( $product ) {
				echo '<a class="button button-secondary more-details" href="' . esc_url( $product->get_permalink() ) . '">' . esc_html__( 'More Details', 'neve' ) . '</a></div>';
			},
			31
		);

		// Remove quantity
		add_filter( 'woocommerce_is_sold_individually', '__return_true', 10, 2 );
	}

	/**
	 * Render the product gallery.
	 *
	 * @param int $product_id the product id.
	 */
	private function render_gallery( $product_id ) {
		$product        = wc_get_product( $product_id );
		$attachment_ids = array();

		$attachment_ids[] = get_post_thumbnail_id( $product_id );
		$attachment_ids   = array_merge( $attachment_ids, $product->get_gallery_image_ids() );

		$thumbnails  = [];
		$full_images = [];

		foreach ( $attachment_ids as $attachment_id ) {
			$thumbnails[]  = wp_get_attachment_image_url( $attachment_id, 'thumbnail', true );
			$full_images[] = wp_get_attachment_image_url( $attachment_id, 'full' );
		}

		echo '<div class="nv-slider-gallery">';
		foreach ( $full_images as $index => $url ) {
			echo '<img data-slide="' . esc_attr( $index ) . '" src="' . esc_url( $url ) . '"/>';
		}
		echo '</div>';

		echo '<div class="nv-slider-controls">';
		echo '<span class="prev"><svg width="25px" height="30px" viewBox="0 0 50 80"><polyline fill="none" stroke="#333" stroke-width="7" points="25,76 10,38 25,0"/></svg></span>';
		echo '<span class="next"><svg width="25px" height="30px" viewBox="0 0 50 80"><polyline fill="none" stroke="#333" stroke-width="7" points="25,0 40,38 25,75"/></svg></span>';
		echo '</div>';
	}
}
