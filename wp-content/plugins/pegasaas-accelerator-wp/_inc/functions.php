<?php

function pa_web_perf($args) {
	pegasaas_accelerator_settings($args);
}

function pegasaas_accelerator_settings($args) { 
	global $pegasaas;
	
	if (isset($_GET['phpinfo']) && $_GET['phpinfo'] == 1) {
		ob_clean();
		phpinfo();
		exit;
	} 
	
	$pegasaas->pre_condition_admin_page();
	include "admin-control-panel.php";
}


function debug_out($output) {
	if ($_GET['pegasaas_debug'] != "") {
		print "<pre class='admin'>";
		var_dump($output);
		print "</pre>";
	}
}
function pegasaas_get_home_path() {
 $home    = set_url_scheme( get_option( 'home' ), 'http' );
		
        $siteurl = set_url_scheme( get_option( 'siteurl' ), 'http' );
		

        if ( ! empty( $home ) && 0 !== strcasecmp( $home, $siteurl ) ) {
			
				$home_path_info = parse_url($home);
				$site_path_info = parse_url($siteurl);
		
				$wp_path_rel_to_home = str_ireplace(@$home_path_info['path'], '', @$site_path_info['path']);
		
				$pos = strripos( str_replace( '\\', '/', $_SERVER['SCRIPT_FILENAME'] ), trailingslashit( $wp_path_rel_to_home ) );
				
				// if we are not in the folder that contains the wordpress files (wp-admin, wp-includes)
				// then we should assume the current folder is the home folder
				if (!$pos) {
					$pos = strripos( str_replace( '\\', '/', $_SERVER['SCRIPT_FILENAME'] ), "/" );
				} 
			
				$home_path = substr( $_SERVER['SCRIPT_FILENAME'], 0, $pos );
				$home_path = str_replace("/wp-admin", "/", $home_path);
				$home_path = trailingslashit( $home_path );
	        } else {
			
		
	              $home_path = ABSPATH;
			}
		
		
	        return str_replace( '\\', '/', $home_path );	
			
	}

function pegasaas_get_content_folder() {
	$content_url_data = parse_url( content_url() );
	$home_url_data = parse_url( home_url() );
	
	
	$content_folder = str_replace(@$home_url_data['path'], "", @$content_url_data['path']);
	
	return $content_folder;

	
}

if (!function_exists('getallheaders')) { 
    function getallheaders() 
    { 
        $headers = []; 
       foreach ($_SERVER as $name => $value) 
       { 
           if (substr($name, 0, 5) == 'HTTP_') 
           { 
               $headers[str_replace(' ', '-', ucwords(strtolower(str_replace('_', ' ', substr($name, 5)))))] = $value; 
           } 
       } 
       return $headers; 
    } 
} 


?>