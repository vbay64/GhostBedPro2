<?php
/**
 * Handles rest api endpoints for the addon dashboard.
 *
 * Author:          Andrei Baicus <andrei@themeisle.com>
 * Created on:      2019-01-28
 *
 * @package Neve Pro Addon
 */

namespace Neve_Pro\Admin;

use Neve_Pro\Core\Settings;

/**
 * Class Rest_Server
 *
 * @package Neve Pro Addon
 */
class Rest_Server {

	/**
	 * Rest endpoint root.
	 *
	 * @var string
	 */
	private $endpoint_root;

	/**
	 * Settings handler
	 *
	 * @var array
	 */
	private $settings;

	/**
	 * Rest_Server constructor.
	 *
	 * @param string $endpoint_root rest api endpoint root.
	 */
	public function __construct( $endpoint_root ) {
		if ( empty( $endpoint_root ) ) {
			return;
		}
		$this->endpoint_root = $endpoint_root;
		$this->settings      = new Settings();
		add_action( 'rest_api_init', array( $this, 'register_endpoints' ) );
	}

	/**
	 * Register rest endpoints
	 */
	public function register_endpoints() {
		register_rest_route(
			$this->endpoint_root,
			'/save_options',
			array(
				'methods'             => \WP_REST_Server::CREATABLE,
				'callback'            => array( $this, 'save_options' ),
				'permission_callback' => function () {
					return current_user_can( 'manage_options' );
				},
				'args'                => array(
					'modules_status' => array(
						'type'              => 'array',
						'default'           => $this->settings->get_default_settings(),
						'sanitize_callback' => array( $this, 'sanitize_options' ),
						'validate_callback' => array( $this, 'validate_options' ),
					),
				),
			)
		);
	}

	/**
	 * Sanitize callback for Enable/Disable module request.
	 *
	 * @param array $value The value for the setting.
	 *
	 * @return array
	 */
	public function sanitize_options( $value ) {
		$defaults = $this->settings->get_default_settings();

		return wp_parse_args( $value, $defaults );
	}

	/**
	 * Validate a request argument based on details registered to the route.
	 *
	 * @param mixed            $value   Value of the 'filter' argument.
	 * @param \WP_REST_Request $request The current request object.
	 * @param string           $param   Key of the parameter. In this case it is 'filter'.
	 *
	 * @return \WP_Error|boolean
	 */
	public function validate_options( $value, $request, $param ) {
		if ( ! is_array( $value ) ) {
			return new \WP_Error( 'rest_invalid_param', esc_html__( 'The modules_status argument must be an array.', 'neve' ), array( 'status' => 400 ) );
		}

		$attributes = $request->get_attributes();
		$args       = $attributes['args'][ $param ];
		$default    = $args['default'];
		$value_keys = array_keys( $value );
		$key_values = array( 'enabled', 'disabled' );
		foreach ( $value_keys as $key ) {
			if ( ! array_key_exists( $key, $default ) || ! in_array( $value[ $key ], $key_values ) ) {
				/* translators: %s - module name */
				return new \WP_Error( 'rest_invalid_param', sprintf( __( '%s is not a valid module', 'neve' ), $key ), array( 'status' => 400 ) );
			}
		}

		return true;
	}

	/**
	 * Save plugin options
	 *
	 * @param \WP_REST_Request $request the request.
	 *
	 * @return \WP_REST_Response
	 */
	public function save_options( \WP_REST_Request $request ) {
		if ( ! current_user_can( 'manage_options' ) ) {
			return new \WP_REST_Response(
				array(
					'message' => __( 'You are not allowed to change options.', 'neve' ),
					'success' => false,
				)
			);
		}
		$body   = $request->get_body_params();
		$update = $this->settings->update( $body );

		if ( is_wp_error( $update ) ) {
			return rest_ensure_response( $update );
		}

		return new \WP_REST_Response(
			array(
				'message' => __( 'Options Saved', 'neve' ),
				'success' => true,
			)
		);
	}
}
