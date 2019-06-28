<?php
/**
 * Template used for component rendering wrapper.
 *
 * Name:    Header Footer Grid
 *
 * @version 1.0.0
 * @package HFG
 */

namespace Neve_Pro\Modules\Header_Footer_Grid\Templates;

use function HFG\component_setting;
use Neve_Pro\Modules\Header_Footer_Grid\Components\Yoast_Breadcrumbs as Breadcrumbs;

$html_tag = component_setting( Breadcrumbs::HTML_TAG );

if ( ! function_exists( 'yoast_breadcrumb' ) ) {
	return;
}
?>
<div class="component-wrap">
	<?php yoast_breadcrumb( '<' . esc_html( $html_tag ) . ' class="nv--yoast-breadcrumb">', '</' . esc_html( $html_tag ) . '>' ); ?>
</div>
