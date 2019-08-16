<?php
/*
Plugin Name: Pegasaas Accelerator WP
Plugin URI: http://pegasaas.com/
Description: The Pegasaas Accelerator WP plugin interfaces with the Pegasaas API to optimize a website for Web Performance and Google PageSpeed.
Version: 2.8.6
Author: pegasaas.com
Author URI: https://pegasaas.com/
*/
//print "Huh";
//exit;
// do not load directly
if (!function_exists('is_admin')) {
    header('Status: 403 Forbidden');
    header('HTTP/1.1 403 Forbidden');
    exit();
}

if (!defined('PEGASAAS_ACCELERATOR_VERSION')) {

	define('PEGASAAS_ACCELERATOR_TYPE', 'standard');
	require_once("_inc/functions.php");
	require_once("constants.php");
	
	require_once("_inc/plugin-pre-setup.php");
	$GLOBALS["pegasaas"] = new PegasaasAccelerator();	 
} 	

function pegasaas_activation_redirect( $plugin ) {
    if( $plugin == plugin_basename( __FILE__ ) ) {
        exit( wp_redirect( admin_url( 'admin.php?page=pegasaas-accelerator' ) ) );
    }
}

add_action( 'activated_plugin', 'pegasaas_activation_redirect' );

?>