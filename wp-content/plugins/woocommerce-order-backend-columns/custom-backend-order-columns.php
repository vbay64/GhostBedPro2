<?php
/**
* Plugin Name: Custom Order Backend Columns
* Plugin URI: https://www.ghostbed.com
* Description: A custom plugin to add additional columns to the WooCommerce Orders Dashboard Screen.
* Version: 1.1
* Author: David Constantine
* Author URI: https://www.ghostbed.com
**/

// Adding the Columns to the Page
add_filter( 'manage_edit-shop_order_columns', 'MY_COLUMNS_FUNCTION' );
function MY_COLUMNS_FUNCTION( $columns ) {
	$new_columns = ( is_array( $columns ) ) ? $columns : array();
  	unset( $new_columns[ 'wc_actions' ] );
	
  	//edit this for your column(s)
  	//all of your columns will be added before the actions column
  	$new_columns['payment_method_custcolumn'] = 'Payment Method';
  	$new_columns['email_address_cust_column'] = 'Email Address';
	
  	//stop editing
  	$new_columns[ 'wc_actions' ] = $columns[ 'wc_actions' ];
  	return $new_columns;
}


// Sorting Feature ASCending or DESCending
add_filter( "manage_edit-shop_order_sortable_columns", 'MY_COLUMNS_SORT_FUNCTION' );
function MY_COLUMNS_SORT_FUNCTION( $columns ) 
{
	$custom = array(
			'payment_method_custcolumn'    => '_payment_method_title', 
			'email_address_cust_column'    => '_billing_email'
			);
	return wp_parse_args( $custom, $columns );
}


add_action( 'manage_shop_order_posts_custom_column', 'MY_COLUMNS_VALUES_FUNCTION', 2 );
function MY_COLUMNS_VALUES_FUNCTION( $column ) {
	global $post;
	$data = get_post_meta( $post->ID );
	
	//start editing, I was saving my fields for the orders as custom post meta
	//if you did the same, follow this code
	
	if ( $column == 'payment_method_custcolumn' ) {
		echo ( isset( $data[ '_payment_method_title' ][ 0 ] ) ? $data[ '_payment_method_title' ][ 0 ] : '' );
	}
	
	if ( $column == 'email_address_cust_column' ) {
		echo ( isset( $data[ '_billing_email' ][ 0 ] ) ? $data[ '_billing_email' ][ 0 ] : '' );
	}
}
