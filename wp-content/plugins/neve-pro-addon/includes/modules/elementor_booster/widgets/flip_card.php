<?php
/**
 * Elementor Flip Card Widget.
 *
 * @example https://developers.elementor.com/creating-a-new-widget/
 * @package Neve_Pro\Modules\Elementor_Booster\Widgets
 */

namespace Neve_Pro\Modules\Elementor_Booster\Widgets;

/**
 * Class Flipcard
 *
 * @package ThemeIsle\ElementorExtraWidgets
 */
class Flip_Card extends \Elementor\Widget_Base {

	/**
	 * Widget slug.
	 *
	 * @return string
	 */
	public function get_name() {
		return 'neve_flipcard';
	}

	/**
	 * Widget Label.
	 *
	 * @return string
	 */
	public function get_title() {
		return 'Flip Card';
	}

	/**
	 * Widget icon.
	 *
	 * @return string
	 */
	public function get_icon() {
		return 'fa fa-share-square';
	}

	/**
	 * Set the category of the widget.
	 *
	 * @return array
	 */
	public function get_categories() {
		return array( 'neve-elementor-widgets' );
	}

	/**
	 * Render function.
	 */
	public function render() {
		$settings = $this->get_settings();
		if ( \Elementor\Plugin::$instance->editor->is_edit_mode() !== true ) {
			wp_enqueue_style( 'neve-elementor-widgets-styles' );
		} ?>
		<div class="eaw-flipcard-container">
			<div class="eaw-flipcard">
				<div class="eaw-flipcard-front">
					<div class="eaw-flipcard-content-wrap">
						<?php echo $settings['frontside_content']; ?>
					</div>
				</div>

				<div class="eaw-flipcard-back">
					<div class="eaw-flipcard-content-wrap">
						<?php
						echo $settings['backside_content'];
						?>
						<div class="eaw-flipcard-buttons">
							<?php
							foreach ( $settings['buttons'] as $button ) {
								if ( ! empty( $button['link']['url'] ) ) {
									$link_props = ' href="' . esc_url( $button['link']['url'] ) . '" ';
									if ( $button['link']['is_external'] === 'on' ) {
										$link_props .= ' target="_blank" ';
									}
									if ( $button['link']['nofollow'] === 'on' ) {
										$link_props .= ' rel="nofollow" ';
									}
									echo '<a class="eaw-flipcard-button" ' . $link_props . '>' . wp_kses_post( $button['text'] ) . '</a>';
								}
							}
							?>
						</div><!-- /.eaw-flipcard-buttons -->
					</div>
				</div>
			</div>
		</div>
		<?php
	}

	/**
	 * Register Elementor Controls.
	 *
	 * Because this is just a placeholder widget, we need to output this to the Lite users.
	 */
	protected function _register_controls() {

		$this->start_controls_section(
			'eaw_front_side_section',
			[
				'label' => esc_html__( 'Front Side', 'neve' ),
			]
		);

		$this->start_controls_tabs( 'front_side_control_tabs' );
		$this->start_controls_tab( 'front_side_content_tab', [ 'label' => __( 'Content', 'neve' ) ] );
		// Content
		$this->add_control(
			'frontside_content',
			[
				'label'       => __( 'Front Side Content', 'neve' ),
				'type'        => \Elementor\Controls_Manager::WYSIWYG,
				'placeholder' => __( 'The content of the first side', 'neve' ),
				'show_label'  => true,
				'default'     => '<p style="text-align: center;"><i class="fa fa-dribbble"></i> <strong>Dribbble</strong></p><h6 style="text-align: center; font-weight: 600;">"Dribbble just acquired Crew, a very interesting startup..."</h6><p style="text-align: center;">Don\'t be scared of the truth because we need to restart the human foundation in truth And I love you like Kanye loves Kanye I love Rick Owens’ bed design but the back is...</p>',
			]
		);

		$this->add_control(
			'front_side_color',
			[
				'label'     => __( 'Text Color', 'neve' ),
				'type'      => \Elementor\Controls_Manager::COLOR,
				'selectors' => [
					'{{WRAPPER}} .eaw-flipcard-front, {{WRAPPER}} .eaw-flipcard-front h1, {{WRAPPER}} .eaw-flipcard-front h2, {{WRAPPER}} .eaw-flipcard-front h3, {{WRAPPER}} .eaw-flipcard-front h4, {{WRAPPER}} .eaw-flipcard-front h5, {{WRAPPER}} .eaw-flipcard-front h6' => 'color: {{VALUE}};',
				],
				'default'   => '#ffffff',
			]
		);
		$this->end_controls_tab();
		// Background
		$this->start_controls_tab( 'front_side_background_tab', [ 'label' => __( 'Background', 'neve' ) ] );
		$this->add_group_control(
			\Elementor\Group_Control_Background::get_type(),
			[
				'name'           => 'frontside_backround_color',
				'types'          => [ 'classic', 'gradient' ],
				'fields_options' => [
					'color' => [
						'label'     => _x( 'Color', 'Background Control', 'neve' ),
						'type'      => \Elementor\Controls_Manager::COLOR,
						'title'     => _x( 'Background Color', 'Background Control', 'neve' ),
						'selectors' => [
							'{{WRAPPER}} .eaw-flipcard > .eaw-flipcard-front' => 'background: {{VALUE}};',
						],
					],
				],
				'selector'       => '{{WRAPPER}} .eaw-flipcard > .eaw-flipcard-front',
			]
		);
		$this->end_controls_tab();
		$this->end_controls_tabs();
		$this->end_controls_section(); // end front side

		$this->start_controls_section(
			'eaw_backside_section',
			[
				'label' => esc_html__( 'Back Side', 'neve' ),
			]
		);

		$this->start_controls_tabs( 'back_side_control_tabs' );
		$this->start_controls_tab( 'back_side_content_tab', [ 'label' => __( 'Content', 'neve' ) ] );
		// Content
		$this->add_control(
			'backside_content',
			[
				'label'       => __( 'Back Side Content', 'neve' ),
				'type'        => \Elementor\Controls_Manager::WYSIWYG,
				'placeholder' => __( 'The content of the second side', 'neve' ),
				'show_label'  => true,
				'default'     => '<p style="text-align: center;"><i class="fa fa-dribbble"></i> <strong>Dribbble</strong></p><h6 style="text-align: center; font-weight: 600;">"Dribbble just acquired Crew, a very interesting startup..."</h6>',
			]
		);
		$this->add_control(
			'back_side_color',
			[
				'label'     => __( 'Text Color', 'neve' ),
				'type'      => \Elementor\Controls_Manager::COLOR,
				'selectors' => [
					'{{WRAPPER}} .eaw-flipcard-back, {{WRAPPER}} .eaw-flipcard-back h1, {{WRAPPER}} .eaw-flipcard-back h2, {{WRAPPER}} .eaw-flipcard-back h3, {{WRAPPER}} .eaw-flipcard-back h4, {{WRAPPER}} .eaw-flipcard-back h5, {{WRAPPER}} .eaw-flipcard-back h6, {{WRAPPER}} .eaw-flipcard-back .eaw-flipcard-button' => 'color: {{VALUE}};',
					'{{WRAPPER}} .eaw-flipcard-back .eaw-flipcard-button'                                                                                                                                                                                                                                                   => 'border-color: {{VALUE}}; color: {{VALUE}}',
				],
				'default'   => '#ffffff',
			]
		);
		$this->add_control(
			'buttons',
			[
				'label'       => __( 'Buttons', 'neve' ),
				'type'        => \Elementor\Controls_Manager::REPEATER,
				'default'     => [
					[
						'text' => '<i class="fa fa-align-left"></i> ' . __( 'Read', 'neve' ),
						'link' => [ 'url' => '#' ],
					],
					[
						'text' => '<i class="fa fa-bookmark"></i> ' . __( 'Bookmark', 'neve' ),
						'link' => [ 'url' => '#' ],
					],
				],
				'fields'      => [
					[
						'type'        => \Elementor\Controls_Manager::TEXT,
						'name'        => 'text',
						'label_block' => true,
						'label'       => __( 'Text', 'neve' ),
						'default'     => __( 'Click Me', 'neve' ),
					],
					[
						'type'        => \Elementor\Controls_Manager::URL,
						'name'        => 'link',
						'label'       => __( 'Link to', 'neve' ),
						'separator'   => 'before',
						'placeholder' => __( 'https://example.com', 'neve' ),
						'default'     => [ 'url' => '#' ],
					],
				],
				'title_field' => '{{text}}',
			]
		);

		$this->end_controls_tab();
		// Background.
		$this->start_controls_tab( 'back_side_background_tab', [ 'label' => __( 'Background', 'neve' ) ] );
		$this->add_group_control(
			\Elementor\Group_Control_Background::get_type(),
			[
				'name'           => 'backside_background_color',
				'types'          => [ 'classic', 'gradient' ],
				'fields_options' => [
					'color' => [
						'label'     => _x( 'Color', 'Background Control', 'neve' ),
						'type'      => \Elementor\Controls_Manager::COLOR,
						'title'     => _x( 'Background Color', 'Background Control', 'neve' ),
						'selectors' => [
							'{{WRAPPER}} .eaw-flipcard > .eaw-flipcard-back' => 'background: {{VALUE}};',
						],
					],
				],
				'selector'       => '{{WRAPPER}} .eaw-flipcard > .eaw-flipcard-back',
			]
		);
		$this->end_controls_tab();
		$this->end_controls_tabs();
		$this->end_controls_section(); // end back side

		$this->start_controls_section(
			'options',
			[
				'label' => __( 'Options', 'neve' ),
			]
		);

		$this->add_responsive_control(
			'height',
			[
				'label'     => __( 'Height', 'neve' ),
				'type'      => \Elementor\Controls_Manager::SLIDER,
				'range'     => [
					'px' => [
						'min' => 100,
						'max' => 1000,
					],
				],
				'default'   => [
					'size' => 300,
				],
				'selectors' => [
					'{{WRAPPER}} .eaw-flipcard, {{WRAPPER}} .eaw-flipcard-front,  {{WRAPPER}} .eaw-flipcard-back' => 'height: {{SIZE}}{{UNIT}};',
				],
			]
		);

		$this->end_controls_section(); // end options

		$this->add_style_controls();
	}

	/**
	 * Register style controls.
	 */
	public function add_style_controls() {
		$this->start_controls_section(
			'eaw_flipcard_style',
			[
				'label' => esc_html__( 'Content', 'neve' ),
				'tab'   => \Elementor\Controls_Manager::TAB_STYLE,
			]
		);
		// Items internal padding.
		$this->add_control(
			'front_side_padding',
			[
				'label'      => __( 'Padding', 'neve' ),
				'type'       => \Elementor\Controls_Manager::DIMENSIONS,
				'size_units' => [ 'px', '%' ],
				'selectors'  => [
					'{{WRAPPER}} .eaw-flipcard .eaw-flipcard-front, {{WRAPPER}} .eaw-flipcard .eaw-flipcard-back' => 'padding: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
				],
			]
		);
		$this->add_control(
			'front_side_font_family',
			[
				'label'     => __( 'Font Family', 'neve' ),
				'type'      => \Elementor\Controls_Manager::FONT,
				'default'   => "'Open Sans', sans-serif",
				'selectors' => [
					'{{WRAPPER}} .eaw-flipcard .eaw-flipcard-front, {{WRAPPER}} .eaw-flipcard .eaw-flipcard-back' => 'font-family: {{VALUE}}',
				],
			]
		);

		$this->add_control(
			'border_radius',
			[
				'label'     => __( 'Border Radius', 'neve' ),
				'type'      => \Elementor\Controls_Manager::SLIDER,
				'range'     => [
					'px' => [
						'min' => 0,
						'max' => 200,
					],
				],
				'default'   => [
					'size' => 6,
				],
				'selectors' => [
					'{{WRAPPER}} .eaw-flipcard, {{WRAPPER}} .eaw-flipcard-front, {{WRAPPER}} .eaw-flipcard-back' => 'border-radius: {{SIZE}}{{UNIT}}',
				],
			]
		);

		$this->add_group_control(
			\Elementor\Group_Control_Box_Shadow::get_type(),
			[
				'name'     => 'box_shadow',
				'selector' => '{{WRAPPER}} .eaw-flipcard-front, {{WRAPPER}} .eaw-flipcard-back',
			]
		);
		$this->end_controls_section();
	}
}
