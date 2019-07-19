<?php
/**
 * The template for displaying the header
 *
 * Displays all of the head element and everything up until the page header div.
 *
 * @package Neve
 * @since   1.0.0
 */

$header_classes = apply_filters( 'nv_header_classes', 'header' );
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>

<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1">
	<link rel="profile" href="http://gmpg.org/xfn/11">
	<?php if ( is_singular() && pings_open( get_queried_object() ) ) : ?>
		<link rel="pingback" href="<?php bloginfo( 'pingback_url' ); ?>">
	<?php endif; ?>
	<?php wp_head(); ?>
</head>

<body <?php body_class(); ?> <?php echo wp_kses( apply_filters( 'neve_body_data_attrs', '' ), array( '[class]' => true ) ); ?>>
<?php wp_body_open(); ?>
<div class="wrapper">
	<header class="<?php echo esc_attr( $header_classes ); ?>" role="banner">
		<a class="neve-skip-link show-on-focus" href="#content" tabindex="0">
			<?php echo __( 'Skip to content', 'neve' ); // WPCS: XSS ok. ?>
		</a>
		<?php
		neve_before_header_trigger();
		if ( apply_filters( 'neve_filter_toggle_content_parts', true, 'header' ) === true ) {
			do_action( 'neve_do_header' );
		}
		neve_after_header_trigger();
		?>
	</header>
	<?php do_action( 'neve_before_primary' ); ?>

	<main id="content" class="neve-main" role="main">
	<style>
	#desktop-pop {display:block;}
	#mobile-pop {display:none;}
	@media (max-width:667px){
		.popup2 input[data-name="email"] {width:100% !important;}
		.popup2 ._button-wrapper {
			text-align: center !important;
			float: none !important;
			margin: 0 auto !important;
		}
		#desktop-pop {display:none;}
		#mobile-pop {
			    display: block;
	    width: 400px;
	    margin: 0 auto;
	    height: auto !important;
	    text-align: center;
		}
	}
	</style>
		<!-- Modal for top promo bar-->
		<div class="modal fade" id="LaborDayBundlePopover18" tabindex="-1" role="dialog" aria-labelledby="BlackFridayPopover18Title" aria-hidden="true">
		  <div class="modal-dialog modal-dialog-centered" role="document">
		    <div class="modal-content" style="">
		      <div class="modal-header">
		        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
		          <span aria-hidden="true" style="font-size:30px;">&times;</span>
		        </button>
		      </div>
		      <div class="modal-body">
		        <img id="desktop-pop" src="https://www.ghostbed.com/wp-content/uploads/2019/05/POPOVER-Double-Offer.jpg">
				<img id="mobile-pop" src="https://www.ghostbed.com/wp-content/uploads/2019/05/POPOVER-Double-Offer.jpg">
		      </div>
		      <div class="modal-footer">
		        <a href="/mattress/the-ghostbed/" title="Shop and Save up to $200 Off + Up to 2 Free Pillows"><button type="button" class="popovercta btn btn-primary">Shop Now</button></a>
		      </div>
		    </div>
		  </div>
		</div>
		<!-- End Modal -->

<?php
do_action( 'neve_after_primary_start' );
