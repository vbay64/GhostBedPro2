<?php
/**
 * Customizer Class for Header Footer Grid.
 *
 * Name:    Header Footer Grid Addon
 * Author:  Bogdan Preda <bogdan.preda@themeisle.com>
 *
 * @version 1.0.0
 * @package Neve Pro Addon
 */

namespace Neve_Pro\Modules\Header_Footer_Grid\Customizer;

use Neve\Customizer\Base_Customizer;
use HFG\Core\Settings\Manager as SettingsManager;
use WP_Customize_Manager;

/**
 * Class Row_Colors
 *
 * @package Neve_Pro\Customizer\Options
 */
class Row_Colors extends Base_Customizer {

	/**
	 * Default colors for rows.
	 *
	 * Holds the default values for row colors.
	 *
	 * @since   1.0.0
	 * @access  protected
	 * @var array
	 */
	protected $default_colors = array(
		'header'      => array(
			'top'     => '#f0f0f0',
			'main'    => '#ffffff',
			'bottom'  => '#ffffff',
			'sidebar' => '#ffffff',
		),
		'footer'      => array(
			'top'    => '#ffffff',
			'bottom' => '#ffffff',
		),
		'page_header' => array(
			'top'    => '#ffffff',
			'bottom' => '#ffffff',
		),
	);

	/**
	 * Function that should be extended to add customizer controls.
	 *
	 * @return void
	 */
	public function init() {
		add_action( 'hfg_add_settings_to_rows', array( $this, 'hook_into_hfg_row_settings' ), 10, 4 );
	}
	/**
	 * Append to settings for row.
	 *
	 * @since   1.0.0
	 * @access  public
	 * @param SettingsManager $settings_manager An instance of the settings manager.
	 * @param string          $row_setting_id The row setting id.
	 * @param string          $row_id The row id.
	 */
	public function hook_into_hfg_row_settings( SettingsManager $settings_manager, $row_setting_id = '', $row_id = '', $builder_id = '' ) {
		$default_color = '#ffffff';
		if ( isset( $this->default_colors[ $builder_id ][ $row_id ] ) && ! empty( $this->default_colors[ $builder_id ][ $row_id ] ) ) {
			$default_color = $this->default_colors[ $builder_id ][ $row_id ];
		}
		$settings_manager->add(
			[
				'id'                => 'color',
				'group'             => $row_setting_id,
				'tab'               => $settings_manager::TAB_STYLE,
				'section'           => $row_setting_id,
				'label'             => __( 'Row color', 'neve' ),
				'type'              => 'WP_Customize_Color_Control',
				'options'           => [
					'priority' => 100,
				],
				'transport'         => 'post' . $row_setting_id,
				'sanitize_callback' => 'neve_sanitize_colors',
				'default'           => $default_color,
			]
		);
	}

	/**
	 * Filter row styles.
	 *
	 * Add background color for each rows. if needed.
	 *
	 * @since   1.0.0
	 * @access  public
	 * @param array  $css_array The css array.
	 * @param string $control_id The control ID.
	 * @param string $builder_id The builder ID.
	 * @param string $row_id The row ID.
	 * @param string $selector The css selector.
	 *
	 * @return mixed
	 */
	public function filter_row_styles( $css_array, $control_id, $builder_id, $row_id, $selector ) {
		if ( $row_id == 'sidebar' ) {
			$selector = '.header-menu-sidebar.dark-mode .header-menu-sidebar-bg:before, .header-menu-sidebar.light-mode .header-menu-sidebar-bg:before';
		}
		$default_color = '#ffffff';
		if ( isset( $this->default_colors[ $builder_id ][ $row_id ] ) && ! empty( $this->default_colors[ $builder_id ][ $row_id ] ) ) {
			$default_color = $this->default_colors[ $builder_id ][ $row_id ];
		}
		$color = get_theme_mod( $control_id . '_' . $row_id . '_color', $default_color );

		if ( $color !== $default_color ) {
			$css_array[ $selector ]                 = array(
				'background-color' => $color,
			);
			$css_array[ $selector . '.dark-mode' ]  = array(
				'background-color' => $color,
			);
			$css_array[ $selector . '.light-mode' ] = array(
				'background-color' => $color,
			);
		}

		return $css_array;
	}
	/**
	 * Function that should be extended to add customizer controls.
	 *
	 * @return void
	 */
	public function add_controls() {}
}
