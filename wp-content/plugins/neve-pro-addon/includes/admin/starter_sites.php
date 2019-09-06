<?php
/**
 * Author:          Andrei Baicus <andrei@themeisle.com>
 * Created on:      2019-06-04
 *
 * @package starter_sites.php
 */

namespace Neve_Pro\Admin;


use Neve_Pro\Traits\Core;

/**
 * Class Starter_Sites
 *
 * @package Neve_Pro\Admin
 */
class Starter_Sites {
	use Core;

	/**
	 * Initialize the starter sites class.
	 */
	public function init() {
		add_filter( 'neve_filter_onboarding_data', array( $this, 'add_starter_sites' ) );
	}

	/**
	 * Add the starter sites.
	 *
	 * @param array $starter_sites starter sites array.
	 *
	 * @return mixed
	 */
	public function add_starter_sites( $starter_sites ) {
		if ( $this->get_license_type() < 2 ) {
			return $starter_sites;
		}

		unset( $starter_sites['upsell'] );

		if ( ! isset( $starter_sites['remote'] ) ) {
			$starter_sites['remote'] = array();
		}

		$remote_starter_sites = array(
			'elementor' => array(
				'neve-cafe'          => array(
					'url'        => 'https://demo.themeisle.com/neve-cafe/',
					'screenshot' => 'https://demo.themeisle.com/hestia-pro-demo-content/wp-content/uploads/sites/105/2019/06/neve-caffe-new-ss.jpg',
					'title'      => 'Coffe Shop',
				),
				'neve-constructions' => array(
					'url'              => 'https://demo.themeisle.com/neve-constructions/',
					'screenshot'       => 'https://demo.themeisle.com/hestia-pro-demo-content/wp-content/uploads/sites/105/2019/06/neve-construction-new-screenshot.jpg',
					'title'            => 'Constructions Company',
					'unsplash_gallery' => 'https://unsplash.com/collections/4847783/construction',
				),
				'neve-fashion'       => array(
					'url'        => 'https://demo.themeisle.com/neve-fashion/',
					'screenshot' => 'https://demo.themeisle.com/hestia-pro-demo-content/wp-content/uploads/sites/105/2019/07/neve-fashion-demo-screenshot.png',
					'title'      => 'Fashion',
				),
				'neve-showcase'      => array(
					'url'        => 'https://demo.themeisle.com/neve-showcase/',
					'screenshot' => 'https://demo.themeisle.com/hestia-pro-demo-content/wp-content/uploads/sites/105/2019/06/neve-showcase-demo-screenshot-big.png',
					'title'      => 'Showcase',
				),
				'neve-consultants'   => array(
					'url'        => 'https://demo.themeisle.com/neve-consultants/',
					'screenshot' => 'https://demo.themeisle.com/hestia-pro-demo-content/wp-content/uploads/sites/105/2019/06/neve-consulting-demo-screenshot-big.png',
					'title'      => 'Business Consulting',
				),
				'neve-real-estate'   => array(
					'url'        => 'https://demo.themeisle.com/neve-real-estate/',
					'screenshot' => 'https://demo.themeisle.com/hestia-pro-demo-content/wp-content/uploads/sites/105/2019/08/neve-real-estate-demo.jpg',
					'title'      => 'Real Estate',
				),
				'neve-events'        => array(
					'url'        => 'https://demo.themeisle.com/neve-events/',
					'screenshot' => 'https://demo.themeisle.com/hestia-pro-demo-content/wp-content/uploads/sites/105/2019/08/neve-events-demo.jpg',
					'title'      => 'Events',
				),
			),
			'brizy'     => array(
				'neve-brizy-cafe'    => array(
					'url'        => 'https://demo.themeisle.com/neve-cafe-brizy/',
					'screenshot' => 'https://demo.themeisle.com/hestia-pro-demo-content/wp-content/uploads/sites/105/2019/06/neve-caffe-new-ss.jpg',
					'title'      => 'Coffee Shop',
				),
				'neve-constructions' => array(
					'url'        => 'https://demo.themeisle.com/neve-constructions-brizy/',
					'screenshot' => 'https://demo.themeisle.com/hestia-pro-demo-content/wp-content/uploads/sites/105/2019/06/neve-construction-new-screenshot.jpg',
					'title'      => 'Constructions Company',
				),
				'neve-fashion'       => array(
					'url'        => 'https://demo.themeisle.com/neve-fashion-brizy/',
					'screenshot' => 'https://demo.themeisle.com/hestia-pro-demo-content/wp-content/uploads/sites/105/2019/07/neve-fashion-demo-screenshot.png',
					'title'      => 'Fashion',
				),
			),
		);

		$addon_starter_sites     = array_merge( $remote_starter_sites, $starter_sites['remote'] );
		$starter_sites['remote'] = $addon_starter_sites;

		return $starter_sites;
	}
}
