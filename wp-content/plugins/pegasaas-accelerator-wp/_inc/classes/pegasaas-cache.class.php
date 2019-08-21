<?php

class PegasaasCache {
	var $settings;
	private $supported_caching_plugins;
	
	function __construct() {
		add_action( 'edit_post', array($this, 'handle_edit_post') );

		if ($this->cloudflare_exists()) {
			$this->supported_caching_plugins = 
			array('clear-cache-for-widgets',
					'sg-cachepress',
				 	'pantheon-advanced-page-cache',
				 	'redis-cache',
				    'wpe-advanced-cache-options',
				    'clear-w3tc-cache',
				    'ecwid-clear-cache-w3tc-k8s');			
		} else {
			$this->supported_caching_plugins = 
			array('clear-cache-for-widgets',
					 'w3-total-cache',
					 'wp-super-cache',
					 'wp-rocket',
					 'wp-fastest-cache',
					 'litespeed-cache',
					 'hyper-cache',
					 'sg-cachepress',
				 	'pantheon-advanced-page-cache',
				 	'redis-cache',
				    'wpe-advanced-cache-options',
				    'clear-w3tc-cache',
				    'ecwid-clear-cache-w3tc-k8s');		
		}
		
	}

	
	function clear_pegasaas_file_cache() {
		
		$this->rm_dir_tree();	
		delete_option("pegasaas_cache_map");

	}
	
	private function rm_dir_tree($path = "") {
		if (strstr($path, "../") !== false) {
			return false;
		} 
		$path 	= ltrim($path, "/");
		$dir  	= PEGASAAS_CACHE_FOLDER_PATH."/{$path}";
		$folder_files = @scandir($dir);
		
		if (is_array($folder_files)) {
			$files = array_diff($folder_files, array('.','..')); 
			foreach ($files as $file) { 
				(is_dir("$dir/$file")) ? $this->rm_dir_tree("$path/$file") : unlink("$dir/$file"); 
			} 
		}
		
    	return @rmdir($dir); 
	}	
	
	
	function check_cache() {
		global $pegasaas;
		
		
		
	
		$pegasaas->utils->log("Check Cache Start", "caching");
		
		$debug 		= false;
		
		if ($_GET['rebuild_js'] == 1) {
			return;
			
		}
		
		// if this is a post submission, we do not want to show a cached page
		if ($_SERVER['REQUEST_METHOD'] === 'POST') {
			$pegasaas->utils->log("Check Cache POST request method detected", "caching");

			return;
		}
		
	
		if (!$pegasaas->settings) { 
			$pegasaas->settings = get_option("pegasaas_settings");
		}
		
		$settings 	= $pegasaas->settings;
	    
		if ($settings['status'] == 0) {
			if ($debug) { print "<!-- pegasaas accelerator://global status disabled -->\n"; }
			return false;
		} else {
			if ($settings['settings']['gzip_compression']['status'] == '1') {
				if (method_exists($pegasaas, "is_wordlift_api") && !$pegasaas->is_wordlift_api()) {
					ob_start("ob_gzhandler");
				}
			}
			if ($debug) { print "<!-- pegasaas accelerator://global status enabled ({$settings['status']}) -->\n"; }	
		}

		$pegasaas->utils->require_wp_include("pluggable");

		
		// if there is no function "is_user_logged_in" then likely it is a file that it outside of the full 
		// scope of WordPress, just using a WPDB object, such as is used in some on-the-fly data files in some themes
		if (!function_exists("is_user_logged_in")) {
			return;
			
		// if the user is logged in, we do not want to cache any pages as the content may be dynamic for them
		} else if (is_user_logged_in()) {
			return;
			
		// if WooCommerce is installed, and the user has a WooCommerce cookie (meaning they have something in their cart)
		// then we should not show cached pages
		} else if (function_exists("is_woocommerce") && $this->has_woocommerce_cookie()) {
			return;
		
		} else if (class_exists("WP_eCommerce") && $this->has_wpecommerce_cookie()) {
			return;
		
		} else if ($pegasaas->settings['settings']['accelerated_mobile_pages']['status'] == 1 && $pegasaas->utils->is_mobile_user_agent()) {
			return;
		}
		//print "maybe";
		//exit;
		
		if (method_exists($pegasaas, "is_wordlift_api") && $pegasaas->is_wordlift_api()) {
	
			$pegasaas->utils->log("Check Cache: WordLift Request Detected", "caching");
			if ($debug) { print "<!-- pegasaas accelerator://is wordlift -->\n"; }	

			$cache_this_page = true;	
		} else {
			
			$object_id 			= $pegasaas->utils->get_object_id();
			$cached_resource 	= $pegasaas->utils->get_object_meta($object_id, "cached_html");
			
			$request_args 		= $pegasaas->utils->get_uri_args();
			$object_id_args 	= $pegasaas->utils->get_uri_args($object_id);
			$request_args		= $pegasaas->utils->strip_ignored_query_arguments($request_args);
			$object_id_args 	= $pegasaas->utils->strip_ignored_query_arguments($object_id_args);
			$args 				= trim(str_replace($object_id_args, "", $request_args), "&");
			
			//print "request args: $request_args\n";
			//print "object_id args: $object_id_args\n";

					

			
			if ($args == "") {
				$args = "NULL";
			}			
			 
		
			$cached_page 		= @$cached_resource["{$args}"];
			$pegasaas->utils->log("Check Cache args: {$args}", "caching");
			$pegasaas->utils->log("Check Cache object id: {$object_id}", "caching");

			if (@$cached_page['when_cached'] == "") {
				$adjusted_time = 0;
				$pegasaas->utils->log("Check Cache Cached Page When Cached: Is Blank", "caching");

			} else {
				$pegasaas->utils->log("Check Cache Cached Page When Cached: {$cached_page['when_cached']}", "caching");
				$pegasaas->utils->log("Check Cache Date Format: ".get_option( 'date_format' ), "caching");
				$pegasaas->utils->log("Check Cache Time Format: ".get_option( 'time_format' ), "caching");
				$date_reg = date('Y-m-d H:i:s', $cached_page['when_cached']);
				$date_from_gmt = get_date_from_gmt($date_reg,get_option( 'date_format' )." ".get_option('time_format') );
				$pegasaas->utils->log("Check Cache Regular Date: {$date_reg}", "caching");
				$pegasaas->utils->log("Check Cache GMT Date: {$date_from_gmt}", "caching");
				$adjusted_time = strtotime(get_date_from_gmt($date_reg ));
				//$adjusted_time = strtotime(get_date_from_gmt(date('Y-m-d H:i:s', $cached_page['when_cached']),get_option( 'date_format' )." ".get_option('time_format') ));	
				$pegasaas->utils->log("Check Cache Adjusted Time: {$adjusted_time}", "caching");
				
			//	$pegasaas->utils->log("Check Cache Adjusted Time: {$adjusted_time_alt}", "caching");
 
			}
		


			$page_level_settings = $pegasaas->utils->get_object_meta($object_id, "accelerator_overrides");

		

			$cache_this_page = false;
		}
		
		
		if ($settings['status'] == 1 && $_GET['accelerate'] != "off" && !$pegasaas->is_on_excluded_page()) {
			 if (($page_level_settings['accelerated'] == "1" &&
							  (($settings['settings']['page_caching']['status'] >= 1 && $page_level_settings['page_caching'] != "0") 
							  ||
							 ($settings['settings']['page_caching']['status'] == "0" && $page_level_settings['page_caching'] >= 1))
							 )
				 ){
				 
				 add_filter( 'do_rocket_generate_caching_files', '__return_false', 999 ); // Disable WP rocket caching.
				 define('DONOTCACHEPAGE', true); // disable W3 Total Cache from caching
				 $cache_this_page = true;
			 } else {
				 
			 }
		 }

		if ($cache_this_page) {
	
			$pegasaas->utils->log("Check Cache -- cache this page true", "caching");

			 // if a cached page doesn't exist, or the cached_page is stale, provided the user is not logged in
			 // then save a copy at the end of the page call
		if (method_exists($pegasaas, "is_wordlift_api") && $pegasaas->is_wordlift_api()) {
				
			} else if ($object_id == "/") {
				$post_obj = get_page_by_path("", 'OBJECT', array("page","post"));
			} else {
				$post_obj = get_page_by_path($object_id, 'OBJECT', array("page","post"));
			}
			
			 if ($debug) {
				 print "\n<!--";
				 print "post_obj->ID: {$post_obj->ID} / {$object_id} \n";
				 print "cached_page['when_cached']: {$cached_page['when_cached']} / ".date("Y-m-d H:i:s", $cached_page['when_cached'])."\n";
				 print "post_modified: ".strtotime($post_obj->post_modified)." / ".date("Y-m-d H:i:s", strtotime($post_obj->post_modified))."\n";
				 print "cached_page['when_cached'] adjusted: {$adjusted_time} / ".date("Y-m-d H:i:s", $adjusted_time)."\n";
				 print "-->\n";
				// exit;

			 }
			
			 $file_based_caching_global = $settings['settings']['page_caching']['status'] == 1 || $settings['settings']['page_caching']['status'] == 2;
			 $db_based_caching_global   = $settings['settings']['page_caching']['status'] == 3;
			 
			 if ($page_level_settings['page_caching'] == "") {
				 $page_level_settings['page_caching'] = 1;
			 }
			
			 if ($page_level_settings['page_caching'] == 1) {
				 if ($file_based_caching_global) {
					 $caching_type = "file";
				 } else {
					 $caching_type = "db";
				 }
			 } else if ($page_level_settings['page_caching'] == 2) {
				 $caching_type = "file";
			 } else if ($page_level_settings['page_caching'] == 3) {
				 $caching_type = "db";
			 } else {
				 $caching_type = "none";
			 }
			if ($debug) {
				print "<!-- caching type $caching_type -->\n";
			}
			 $pegasaas->utils->log("Check Cache -- caching type {$caching_type}", "caching");

			 if ($caching_type == "file") {

				 
				 if ((@$cached_page['file'] == "" || !@file_exists($cached_page['file'])) && !is_user_logged_in()) {
			 	// no longer check save time
				// if ((@$cached_page['file'] == "" || !@file_exists($cached_page['file']) || $adjusted_time < strtotime($post_obj->post_modified)) && !is_user_logged_in()) {
					$pegasaas->utils->log("Check Cache -- cache this page -- file doesn't exist or is stale and user is not logged in", "caching");
					$pegasaas->utils->log("Check Cache A {$cached_page['file']}", "caching");
					$pegasaas->utils->log("Check Cache B ".@file_exists($cached_page['file']), "caching");
					$pegasaas->utils->log("Check Cache C {$adjusted_time}", "caching");
					$pegasaas->utils->log("Check Cache D ".strtotime($post_obj->post_modified), "caching");
					$pegasaas->utils->log("Check Cache E ".is_user_logged_in(), "caching");
					 
                    $pegasaas->utils->log("Check Cache -- Should save cached copy as: file ", "caching");
					 $this->save_cached_copy = true;

					 // do not display cached copy of page if the user is logged in
				   } else if (!is_user_logged_in()) {
					 $pegasaas->utils->log("Check Cache -- user is not logged in, display cached file: {$cached_page['file']}", "caching");
					 	
					 if (!file_exists($cached_page['file'])) {
						$pegasaas->utils->log("Check Cache -- cache this page -- file doesn't exist: {$cached_page['file']}", "caching");

					 } else {
						$pegasaas->utils->log("Check Cache -- cache this page -- file does exist: {$cached_page['file']}", "caching");

					 }
							
					 $when_created 			= date("Y-m-d H:i:s (T)", $cached_page['when_cached']);
					 $cached_page['html'] 	= $pegasaas->apply_powered_by_message($cached_page['html']);
					 readfile($cached_page['file']);
						
					 $request_date_time = date("Y-m-d H:i:s (T)");
						
					 if (!method_exists($pegasaas, "is_wordlift_api") && !$pegasaas->is_wordlift_api()) {
					 } else {
							
						$pegasaas->utils->get_total_page_build_time(true);
						header("X-Pegasaas-Cache-Message: displaying cached file resource ({$object_id}) // built {$when_created} // requested at {$request_date_time}");
								
					 }
					 die(); 
				 }					 
				 
			 } else if ($caching_type == "db") {
			 		if ((@$cached_page['html'] == "" || $adjusted_time < strtotime($post_obj->post_modified)) && !is_user_logged_in()) {
						$this->save_cached_copy = true;

					 // do not display cached copy of page if the user is logged in
					 } else if (!is_user_logged_in()) {
							$when_created = date("Y-m-d H:i:s (T)", $cached_page['when_cached']);
							$cached_page['html'] = $pegasaas->apply_powered_by_message($cached_page['html']);
							print $cached_page['html'];
		if (method_exists($pegasaas, "is_wordlift_api") &&!$pegasaas->is_wordlift_api()) {
								//print "\n<!-- pegasaas://accelerator - displaying cached resource ({$object_id}) // built {$when_created} -->";
								header("X-Pegasaas-Cache-Message: displaying cached resource ({$object_id}) // built {$when_created}");

								$pegasaas->utils->get_total_page_build_time(true);
							}
							die();
					 }			 
			 }
		 }
	}	
	
	function cloudflare_exists() {
		global $pegasaas;
				
		$last_exists_query_result	= get_option("pegasaas_cloudflare_last_exists_query_result", false);
		$last_exists_query_time 	= get_option("pegasaas_cloudflare_last_exists_query_time", 0);
		$ten_minutes 	= 60 * 10; 
		$thirty_minutes = 60 * 30; 
		$one_day		= 60 * 60 * 24;   

		if (isset($_GET['check-cloudflare'])) {
			$ten_minutes = 0;
			$one_day = 0;
			$thirty_minutes = 0;
		}   
	
	
		if ($this->cloudflare_already_checked_this_instance) {
			return $last_exists_query_result;
		} else if ($last_exists_query_time > time() - $thirty_minutes) {
			return $last_exists_query_result;
		} else if ($last_exists_query_result && $last_exists_query_time > time() - $one_day) {
			return $last_exists_query_result;
		}
		
		$headers['X-Auth-Key'] 	 = $api_key;
		$headers['X-Auth-Email'] = $account_email;
		$headers['Content-Type'] = "application/json";	
		$url 	= "https://api.cloudflare.com/client/v4/user";

		$pegasaas->utils->log("Check Cloudflare via ".PEGASAAS_CLOUDFLARE_TEST_ENDPOINT, "cloudflare");
		$pegasaas->utils->log("Current Time: ".time(), "cloudflare");
		$pegasaas->utils->log("Last Exists Query Time: ".$last_exists_query_time, "cloudflare");
		$pegasaas->utils->log("Force Cloudflare Check: ".(isset($_GET['check-cloudflare']) ? "YES" : "no"), "cloudflare");
		
		$args 	= array(
					  "method" => "POST",
					   'sslverify' => 'false',
						"body" => array("url" => PEGASAAS_ACCELERATOR_URL."assets/css/admin.css",
									  "api_key" => $pegasaas->settings['api_key']));
		
		// query the headers of a static file, rather than a page, as a page load may incur server resources
		$response = wp_remote_request(PEGASAAS_CLOUDFLARE_TEST_ENDPOINT, $args);
		$this->cloudflare_already_checked_this_instance = true;
	
		if (is_a($response, "WP_Error")) {
			$detected_cloudflare = false;
		
			$pegasaas->utils->log("Error Getting Results", "cloudflare");

		} else {
			
			$detected_cloudflare = $response['body'] == "1";
		}
		
		$pegasaas->utils->log("Cloudflare Exists ? ".($detected_cloudflare ? "YES" : "NO"), "cloudflare");
	
		
		
		update_option("pegasaas_cloudflare_last_exists_query_result", $detected_cloudflare);
		update_option("pegasaas_cloudflare_last_exists_query_time", time());
		
		return $detected_cloudflare;

	}
	
	function mod_pagespeed_exists($force = false) {
		global $pegasaas;
		$debug = false;
		
		$last_exists_query_result	= get_option("pegasaas_mod_pagespeed_last_exists_query_result", false);
		$last_exists_query_time 	= get_option("pegasaas_mod_pagespeed_last_exists_query_time", 0);
		
		if ($debug) { 
		   print "last query time: ".$last_exists_query_time;
		   print "<br>force: $force<br>";
		}
		$ten_minutes 	= 60 * 10; 
		$thirty_minutes = 60 * 30; 
		$one_day		= 60 * 60 * 24;   

		if (isset($_GET['check-mod-pagespeed']) || $force) {
			$ten_minutes = 0;
			$one_day = 0;
			$thirty_minutes = 0;
			$last_exists_query_time = 0;
		}   
	
	
		if ($this->mod_pagespeed_already_checked_this_instance) {
			return $last_exists_query_result;
		} else if ($last_exists_query_time > 0) {
			return $last_exists_query_result;
		}
		
		

		
		
		// query the headers of a static file, rather than a page, as a page load may incur server resources
		$response = wp_remote_request($pegasaas->get_home_url());
		
		$this->mod_pagespeed_already_checked_this_instance = true;
	
		if (is_a($response, "WP_Error")) {
			$detected_varnish = false;

			$pegasaas->utils->log("Error Getting Results", "varnish");

		} else {
			$http_response = $response['http_response'];
			if ($debug) {
				print "<pre>";
				var_dump($response['headers']);
				print "</pre>";
			}
			
			//$response = $http_response->get_response_object();
	
			// this can result in a false positive
		//	if ($response->status_code == 200 || $response->status_code == 201) {
				
				
			
				if (isset($response['headers']['x-mod-pagespeed'])) {
					$detected_mod_pagespeed = true;
				}
		//	}
		}
		
		$pegasaas->utils->log("Mod_Pagespeed Exists ? ".($detected_mod_pagespeed ? "YES" : "NO"), "mod_pagespeed");
	
		
		
		update_option("pegasaas_mod_pagespeed_last_exists_query_result", $detected_mod_pagespeed);
		update_option("pegasaas_mod_pagespeed_last_exists_query_time", time());
		
		
		
		return $detected_mod_pagespeed;

		
		
		
	//	X-Mod-Pagespeed: 1.13.35.2-0
	}

	
	function varnish_exists($force = false) {
		global $pegasaas;
				
		$last_exists_query_result	= get_option("pegasaas_varnish_last_exists_query_result", false);
		$last_exists_query_time 	= get_option("pegasaas_varnish_last_exists_query_time", 0);
		$ten_minutes 	= 60 * 10; 
		$thirty_minutes = 60 * 30; 
		$one_day		= 60 * 60 * 24;   

		if (isset($_GET['check-varnish']) || $force) {
			$ten_minutes = 0;
			$one_day = 0;
			$thirty_minutes = 0;
			$last_exists_query_time = 0;
		}   
	
	
		if ($this->varnish_already_checked_this_instance) {
			return $last_exists_query_result;
		} else if ($last_exists_query_time > 0) {
			return $last_exists_query_result;
		}
		
		

		$args 	= array("method" => "PURGE",
					     "sslverify" => "false"); 
		
		// query the headers of a static file, rather than a page, as a page load may incur server resources
		$response = wp_remote_request($pegasaas->get_home_url(), $args);
		
		$this->varnish_already_checked_this_instance = true;
	
		if (is_a($response, "WP_Error")) {
			$detected_varnish = false;

			$pegasaas->utils->log("Error Getting Results", "varnish");

		} else {
			$http_response = $response['http_response'];
			$response = $http_response->get_response_object();
	
			// this can result in a false positive
			if ($response->status_code == 200 || $response->status_code == 201) {
				
				// so we should check for the x-varnish header
				// works for openresty server DreamHost DreamPress
				$response = wp_remote_request($pegasaas->get_home_url());
			
				if (isset($response['headers']['x-varnish'])) {
					$detected_varnish = true;
				}
			}
		}
		
		$pegasaas->utils->log("Varnish Exists ? ".($detected_varnish ? "YES" : "NO"), "varnish");
	
		
		
		update_option("pegasaas_varnish_last_exists_query_result", $detected_varnish);
		update_option("pegasaas_varnish_last_exists_query_time", time());
		
		return $detected_varnish;

	}	
	
	function purge_unoptimized_cached_images() {
		global $pegasaas;
		
		$cached_images = get_option("pegasaas_image_cache");
		foreach ($cached_images as $filename => $image) {
			if ($image['optimized'] === false) {
				$file_path = PEGASAAS_CACHE_FOLDER_PATH."/".$filename;
				@unlink($file_path);
				unset($cached_images["$filename"]);
			}
		}
		update_option("pegasaas_image_cache", $cached_images);
		
	}

	
	function purge_optimized_cached_images() {
		global $pegasaas;
		
		$cached_images = get_option("pegasaas_image_cache");
		foreach ($cached_images as $filename => $image) {
			if ($image['optimized'] === true) {
				$file_path = PEGASAAS_CACHE_FOLDER_PATH."/".$filename;
				@unlink($file_path);
				unset($cached_images["$filename"]);
			}
		}
		update_option("pegasaas_image_cache", $cached_images);
		
	}	
	
	function purge_all_local_cached_images() {
		$this->purge_optimized_cached_images();
		$this->purge_unoptimized_cached_images();
		
		
	}	
	
	
	function cloudflare_zone_id_valid($force_check = false) {
		global $pegasaas;
		$domain 		= $_SERVER['HTTP_HOST'];
		$account_email 	= get_option("pegasaas_cloudflare_account_email", "");
		$api_key 		= get_option("pegasaas_cloudflare_api_key", "");
		$zone_id 		= get_option("pegasaas_cloudflare_zone_id", "");
		$last_auth_query_result	= get_option("pegasaas_cloudflare_last_zone_id_query_result", false);
		
		$one_day = 86400; // seconds		
		$authorization_type = get_option("pegasaas_cloudflare_authorization_type", 0);
	
		
		// if we are using a global api key, then we can query the zones, and go with the first one, although not necessarily recommended
		if ($zone_id == "" && $authorization_type == 0) {
			return true;
		}

			
		$last_cloudflare_auth_query = get_option("pegasaas_cloudflare_last_zone_id_query_time", 0);
			
		if (!$force_check && $last_cloudflare_auth_query > time() - $one_day) {
			return $last_auth_query_result;
		} 		
		
		if ($authorization_type == 1) {
			$headers['Authorization'] = "Bearer {$api_key}";
		} else {
			$headers['X-Auth-Key'] = $api_key;
			$headers['X-Auth-Email'] = $account_email;
		}
		
		$headers['Content-Type'] = "application/json";
		
		
		// get zones
		$url = "https://api.cloudflare.com/client/v4/zones/{$zone_id}/";
		$args = array("headers" => $headers, 
					  "method" => "GET");
		
	
		$response = wp_remote_request($url, $args);
		$cf_response = json_decode($response['body'], "true");
	//	$pegasaas->utils->log("Confirm Cloudflare for {$domain}: {$response['body']}", "caching");

		if ($cf_response['success']) {
			$pegasaas->utils->log("Cloudflare zone id valid", "cloudflare");
			
			update_option("pegasaas_cloudflare_last_zone_id_query_result", $cf_response['success']);
			update_option("pegasaas_cloudflare_last_zone_id_query_time", time());
			
			return true;
			
		} else {
			$pegasaas->utils->log("Cloudflare zone id invalid", "cloudflare");

			return false;
		}		
	}
	
	
	function cloudflare_credentials_valid($force_check = false) {
		
		$account_email 	= get_option("pegasaas_cloudflare_account_email", "");
		$api_key 		= get_option("pegasaas_cloudflare_api_key", "");
		$last_auth_query_result	= get_option("pegasaas_cloudflare_last_auth_query_result", false);
		
		$ten_minutes = 600; // seconds
		
		$authorization_type = get_option("pegasaas_cloudflare_authorization_type", 0);
		
		//	print "checking credentials\n";
		
		if ($authorization_type == 1 && $api_key == "") {
		  	return false;	
		} else if ($authorization_type == 0 && ($account_email == "" || $api_key == "")) {
			return false;
		} else {
			
			$last_cloudflare_auth_query = get_option("pegasaas_cloudflare_last_auth_query_time", 0);
			//print "force check: ".$force_check;
			
			if (!$force_check && $last_cloudflare_auth_query > time() - $ten_minutes) {
				return $last_auth_query_result;
			} 
			//print "authorization type {$authorization_type}\n";
				
			if ($authorization_type == 1) {
				$headers['Authorization'] = "Bearer {$api_key}";
				$url 	= "https://api.cloudflare.com/client/v4/user/tokens/verify";
			} else {
				$headers['X-Auth-Key'] = $api_key;
				$headers['X-Auth-Email'] = $account_email;
				$url 	= "https://api.cloudflare.com/client/v4/user";
			}
			$headers['Content-Type'] = "application/json";	
			
			$args 	= array("headers" => $headers, 
					  "method" => "GET");			
			$response 	 = wp_remote_request($url, $args);
			$cf_response = json_decode($response['body'], "true");

			update_option("pegasaas_cloudflare_last_auth_query_result", $cf_response['success']);
			update_option("pegasaas_cloudflare_last_auth_query_time", time());
			
			if ($cf_response['success']) {
			  return true;	
			} else {
			  return false;
			}
		}
		
	}
	
	function purge_cloudflare($file = "") {
		global $pegasaas;
		$domain 		= $_SERVER['HTTP_HOST'];
		$account_email 	= get_option("pegasaas_cloudflare_account_email", "");
		$api_key 		= get_option("pegasaas_cloudflare_api_key", "");
		$zone_id 		= get_option("pegasaas_cloudflare_zone_id", "");

		$authorization_type = get_option("pegasaas_cloudflare_authorization_type", 0);
		
		if ($authorization_type == 1) {
			$headers['Authorization'] = "Bearer {$api_key}";
		} else {
			$headers['X-Auth-Key'] = $api_key;
			$headers['X-Auth-Email'] = $account_email;
		}
		
		$headers['Content-Type'] = "application/json";
		
		if ($zone_id == "" && $authorization_type == 0) { 
			$url = "https://api.cloudflare.com/client/v4/zones?name={$domain}&status=active&page=1&per_page=20&order=status&direction=desc&match=all";
			$args = array("headers" => $headers, 
					  "method" => "GET");
		
	
			$response = wp_remote_request($url, $args);
			$cf_response = json_decode($response['body'], "true");

			if ($cf_response['success']) {
				$zone_id 	= $cf_response['result'][0]['id'];
			} else {
				$error = $cf_response['errors']['0']['message'];
				$pegasaas->utils->log("Cloudflare not purged -- Could Not Get Zone ID -- {$error}", "cloudflare");
				return false;
			}
		} 
		
	
			


		$url 		= "https://api.cloudflare.com/client/v4/zones/{$zone_id}/purge_cache";
		//print $url;
		$args 		= array("headers" => $headers, "method" => "POST");

		if ($file == "") {
			$args['body'] ='{"purge_everything":true}';
		} else {
			$args['body'] = json_encode(array("files" => array("https://{$domain}{$file}", "http://{$domain}{$file}")));
		}
		
	//	$argsbody = $args['body'] ;
	

		$response 		= wp_remote_request($url, $args);
		//var_dump($response);
		$cf_response 	= json_decode($response['body'], "true");
		//var_dump($cf_response);
		if ($cf_response['success']) {
			if ($file == "") { 
							$pegasaas->utils->log("Purged ALL Cloudflare cache", "cloudflare");

			} else {
								$pegasaas->utils->log("Purged Cloudflare for {$file}", "cloudflare");

			}
			return true;
		} else {
			$error = $cf_response['errors']['0']['message'];
			$pegasaas->utils->log("Cloudflare not purged for {$file} -- {$error}", "cloudflare");
			return false;
		}
			
	
	}
	
	function get_supported_caching_plugins() {
		return $this->supported_caching_plugins;
	}
	
	function is_third_party_cache_active(){
		global $pegasaas;
		
		$supported_cache_plugins = $this->get_supported_caching_plugins();
		
		foreach($supported_cache_plugins as $plugin_name){
			if($pegasaas->utils->does_plugin_exists_and_active($plugin_name) ){
				print '<!-- pegasaas://accelerator - existing caching plugin "'.$plugin_name.'" detected -->'."\n";
				return true;
			}
		}
		return false;
	}	
	
	
	
	function has_woocommerce_cookie() { 
		if (is_array($_COOKIE)) {
			foreach ($_COOKIE as $key => $value) {
				if (strstr($key, "wp_woocommerce_session") !== false) {
					return true;
				}
			}
		}
		return false;
	}
	
	
	function has_wpecommerce_cookie() { 
		if (is_array($_COOKIE)) {
			foreach ($_COOKIE as $key => $value) {
				if (strstr($key, "wpsc_customer_cookie") !== false) {
					return true;
				}
			}
		}
		return false;
	}	
	
	public static function del_tree($dir, $file_mask = "") {
		if ($dir == "" || $dir == "/") { 
			return;
		}
		$files = @scandir($dir);
		if (is_array($files)) {
   			$files = array_diff($files, array('.','..'));
    		if (is_array($files)) {
			
				foreach ($files as $file) {
					if (is_dir("$dir/$file")) {
						self::del_tree("$dir/$file", $file_mask);
					} else {
						if ($file_mask != "") {
							$file_pattern = str_replace("*", "(.*)", str_replace(".", '\.', $file_mask));

							// if this does not match, then skip file
							if (!preg_match($file_pattern1, $file) && !preg_match($file_pattern2, $file)) {
								continue;
							}

							print "match ($file_mask): $file\n";
						}

						$file_path = $dir."/".$file;

						unlink($file_path);
					}
				}
			}
		}
    	return @rmdir($dir);
  	} 			
	
	function clear_categories_cache() {
		global $pegasaas;
		$categories 		= $pegasaas->utils->get_all_categories();
		foreach ($categories as $category) {
			$this->clear_html_cache($category->slug);
		}
	}
	
	
	
	function clear_woocommerce_product_categories_cache() {
		global $pegasaas;
		
		
		$categories 		= $pegasaas->utils->get_all_woocommerce_product_categories();
		foreach ($categories as $category) {
			$this->clear_html_cache($category->slug);
		}
	}	

	function clear_woocommerce_product_tags_cache() {
		global $pegasaas;
		
		$tags 		= $pegasaas->utils->get_all_woocommerce_product_tags();
		foreach ($tags as $tag) {
			$this->clear_html_cache($tag->slug);
		}
	}		
	
	function clear_cache($object_id = "") {
	  	global $pegasaas;
		$debug = false;
		
		if ($debug) {
			$pegasaas->utils->console_log("before clear deferred js");
		}
		
		$this->clear_deferred_js_cache($object_id);
		$this->clear_combine_css_cache($object_id);
		
		if ($debug) { $pegasaas->utils->console_log("after clear deferred js"); }
	  	$pegasaas->utils->log("About to CLEAR HTML CACHE", "caching");
		$this->clear_html_cache($object_id);
		
		if ($debug) {
			$pegasaas->utils->console_log("after clear clear_html_cache");
		}
	  
	  if ($this->is_themify()) {
		  $this->clear_themify_generated_css($object_id);
	  }

	  if ($object_id != "" && $this->has_beaver_builder()) {
		  //print "b {$object_id}";
		  //exit;
		  $this->clear_beaver_builder_generated_css($object_id);

		  
	  }

	 //	if ($object_id == "") {
			//$this->del_tree( PEGASAAS_CACHE_FOLDER_PATH."/", "index.html");
	 //}
	
		if ($object_id != "" && $this->cloudflare_exists()) {
			$url = $pegasaas->utils->get_object_id($object_id);
			$this->purge_cloudflare($url);
		}

	}	

	
	function is_themify() {
		$theme_info = wp_get_theme();
		$theme_name = $theme_info->get("Name");
		$is_themify =  (strstr(strtolower($theme_name), "themify")); 
		return $is_themify;
	}

	function has_beaver_builder() {
		global $pegasaas;

		$has_beaver_builder = $pegasaas->utils->does_plugin_exists_and_active("beaver-builder") ||  $pegasaas->utils->does_plugin_exists_and_active("beaver-builder-lite"); 
		
		return $has_beaver_builder;
	}	
	
	function clear_themify_generated_css($object_id) {
		global $pegasaas;
		
		$cdn = $pegasaas->settings['settings']['cdn']['status'] == 1;
		
		$cache_server = $pegasaas->get_cache_server(false, "css");

		$post_id = url_to_postid($object_id);
		
		$content_url = str_replace(home_url("", "https"), "", content_url());
		$content_url = str_replace(home_url("", "http"), "",$content_url);

		$css_file 	= $content_url."/uploads/themify-css/themify-builder-{$post_id}-generated.css";

		$this->clear_remote_cache_file($css_file);
	}	
	
	
	function clear_beaver_builder_generated_css($object_id) {
		global $pegasaas;
		
		$cache_server = $pegasaas->get_cache_server(false, "css");

		$post_id = url_to_postid($object_id);
		 
		$content_url = str_replace(home_url("", "https"), "", content_url());
		$content_url = str_replace(home_url("", "http"), "", $content_url);

		$beaver_builder_cache_folder 	= $content_url."/uploads/bb-plugin/cache/";
		$beaver_builder_cache_items = array();

		$the_post					= get_post($post_id);
		
		if ($the_post->post_type == "fl-builder-template") {
			$item = $beaver_builder_cache_folder.$post_id."-layout.css";
			$beaver_builder_cache_items["$item"] = $item;

			$item = $beaver_builder_cache_folder.$post_id."-layout.js";
			$beaver_builder_cache_items["$item"] = $item;

		} else {		
		
			$url = get_permalink($post_id);
			$content	= $pegasaas->utils->fetch_page_html($url);
			$script_matches = array();
			$script_tag_pattern = "/<script(.*?)>(.*?)<\/script>/si";
			$src_pattern 		= "/\ssrc=['\"](.*?)['\"]/si";
			preg_match_all($script_tag_pattern, $content, $script_matches);

			// iterate through scripts to see if there are any that match the beaver builder cache folder
			foreach ($script_matches[0] as $index => $find) {
				$match_src = array();

				preg_match($src_pattern, $script_matches[1]["$index"], $match_src);
				$src = $match_src[1];

				if (strstr($src, $beaver_builder_cache_folder)) {
					$cleaned_url = $pegasaas->utils->strip_query_string($src);
					$beaver_builder_cache_items["{$cleaned_url}"] = $cleaned_url;
				}
			}

			$stylesheet_matches = array();
			$stylesheet_tag_pattern = "/<link(.*?)>/si";
			$href_pattern 			= "/\shref=['\"](.*?)['\"]/si";
			preg_match_all($stylesheet_tag_pattern, $content, $stylesheet_matches);

			// iterate through scripts to see if there are any that match the beaver builder cache folder
			foreach ($stylesheet_matches[0] as $index => $find) {
				$match_href = array();

				preg_match($href_pattern, $stylesheet_matches[1]["$index"], $match_href);
				$href = $match_href[1];

				if (strstr($href, $beaver_builder_cache_folder)) {
					$cleaned_url = $pegasaas->utils->strip_query_string($href);
					$beaver_builder_cache_items["{$cleaned_url}"] = $cleaned_url;
				}
			}		
		}
	 		
		foreach ($beaver_builder_cache_items as $url) {
			$url = str_replace($pegasaas->get_cache_server(false, "css"), $pegasaas->get_home_url()."/", $url);
			$url = str_replace(home_url("", "https"), "", $url);
			$css_file = str_replace(home_url("", "http"), "", $url);
			$this->clear_remote_cache_file($css_file);
			
		}
		// we should really clear the specific layout, but beaver builder has partial layouts, layouts in layouts, that 
		// are difficult to detect
		// we could get the post content, and search for the ####-layout-partial.css and ####-layout.css files and clear them each 

	}		
	
	
	
	function clear_deferred_js_cache($object_id = "") {
		global $pegasaas;
		$debug = false;
		
		if ($object_id == "") {
			$deferred_js_records = get_option('pegasaas_deferred_js', array());

			$all = $pegasaas->utils->get_all_pages_and_posts();

			foreach ($all as $post) {
				//$deferred_js = $this->get_object_meta($post->slug, "deferred_js");
				$path =  PEGASAAS_CACHE_FOLDER_PATH."{$post->slug}djs-1.js";
				$this->clear_cache_file($path);	
				
				$path =  PEGASAAS_CACHE_FOLDER_PATH."{$post->slug}deferred-*.js";
				//print $path."<br>";
				$this->clear_cache_file($path);					
				$pegasaas->utils->delete_object_meta($post->slug, "deferred_js");
			}			

			foreach ($deferred_js_records as $resource_id => $active) {
				$path =  PEGASAAS_CACHE_FOLDER_PATH."{$resource_id}djs-1.js";
				$this->clear_cache_file($path);

				$path =  PEGASAAS_CACHE_FOLDER_PATH."{$resource_id}deferred-*.js";
				$this->clear_cache_file($path);
				$deferred_js = $pegasaas->utils->get_object_meta($resource_id, "deferred_js");
				if(isset($deferred_js['deferred_js_post_id']) ) {
					$pegasaas->utils->log("Deferred JS has a postID of {$deferred_js['deferred_js_post_id']}", "caching");
				}else{
					$pegasaas->utils->log("Deferred JS has a postID of NOT DEFINED", "caching");							
			  	}
					
				if (isset($deferred_js['deferred_js_post_id']) && $deferred_js['deferred_js_post_id'] != "") {
					$pegasaas->utils->log("Deleting Deferred JS Post ID {$deferred_js['deferred_js_post_id']}");
					wp_delete_post($deferred_js['deferred_js_post_id'], $force_delete = true);
				}	
				
				$pegasaas->utils->delete_object_meta($resource_id, "deferred_js");
				
				
			}
	
			delete_option('pegasaas_deferred_js', array());
		} else {
			if ($debug) { $pegasaas->utils->console_log("Deleting Deferred JS for $object_id"); }

			$path =  PEGASAAS_CACHE_FOLDER_PATH."{$object_id}deferred-*.js";
			$this->clear_cache_file($path);
	
			if (!function_exists("get_home_path")) {
				$root_path = ABSPATH."wp-admin";
				//str_replace("/wp-content", "/wp-admin", WP_CONTENT_DIR);
				$pegasaas->utils->log("Requiring ".$root_path."/includes/file.php");
				require_once($root_path."/includes/file.php");
			}		
			
		//	$just_content_dir_folder_path = str_replace(get_home_path(), "/", WP_CONTENT_DIR);
				if ($debug) { $pegasaas->utils->console_log("Before Clear Remote Cache File"); }
		
				$this->clear_remote_cache_file(PEGASAAS_CACHE_FOLDER."{$object_id}deferred-*.js");
						if ($debug) { $pegasaas->utils->console_log("After Clear Remote Cache File"); }
	
			$deferred_js = $pegasaas->utils->get_object_meta($object_id, "deferred_js");
			$pegasaas->utils->log("Deferred JS has a postID of {$deferred_js['deferred_js_post_id']}", "caching");
					
					
					if ($deferred_js['deferred_js_post_id'] != "") {
						$pegasaas->utils->log("Deleting Deferred JS Post ID {$deferred_js['deferred_js_post_id']}");
						wp_delete_post($deferred_js['deferred_js_post_id'], $force_delete = true);
					}
			
			$pegasaas->utils->delete_object_meta($object_id, "deferred_js");
			$deferred_js_records = get_option('pegasaas_deferred_js', array());
			
			unset($deferred_js_records["$object_id"]);
			update_option('pegasaas_deferred_js', $deferred_js_records);

		}
		// $pegasaas->utils->optimize_database(false); // removed in 2.2.5

	}

	function clear_combine_css_cache($object_id = "") {
		global $pegasaas;
		$debug = false;
		
		if ($object_id == "") {
			$all = $pegasaas->utils->get_all_pages_and_posts();

			foreach ($all as $post) {
				$path =  PEGASAAS_CACHE_FOLDER_PATH."{$post->slug}combined-*.css";
				$this->clear_cache_file($path);						
			}			
		} else {
			$path =  PEGASAAS_CACHE_FOLDER_PATH."{$object_id}combined-*.css";
			$this->clear_cache_file($path);
			

			if (!function_exists("get_home_path")) {
				//$root_path = str_replace("/wp-content", "/wp-admin", WP_CONTENT_DIR);
								$root_path = ABSPATH."wp-admin";

				$pegasaas->utils->log("Requiring ".$root_path."/includes/file.php");
				require_once($root_path."/includes/file.php");
			}		
			
			//$just_content_dir_folder_path = str_replace(get_home_path(), "/", WP_CONTENT_DIR);
				if ($debug) { $pegasaas->utils->console_log("Before Clear Remote Cache File"); }
		
			$this->clear_remote_cache_file(PEGASAAS_CACHE_FOLDER."{$object_id}combined*.css");
			if ($debug) { $pegasaas->utils->console_log("After Clear Remote Cache File"); }
	
					
					
			

		}
	

	}	
	
	function get_list_of_all_files_in_folder($file_type, $folder_path) { 
		global $pegasaas;
		
		$list_of_files = array();
		
		
		$folder_files = @scandir($folder_path);
		
		if (is_array($folder_files)) {
			$files = array_diff($folder_files, array('.','..')); 
			foreach ($files as $file) { 
				if (is_dir("{$folder_path}/{$file}")) {
					$list_of_files = array_merge($list_of_files, $this->get_list_of_all_files_in_folder($file_type, $folder_path."/".$file));
					
				} else {
					$file_extension = $pegasaas->get_file_extension($file);
					if ($file_extension == "css" && ($file_type == "css" || $file_type == "")) {
						if ($file != "combined.css") { 
							$list_of_files[] = $folder_path."/".$file;
						}
						
					
					} else if ($file_extension == "js" && ($file_type == "js" || $file_type == "")) {
						if ($file != "deferred-js.js") { 
							$list_of_files[] = $folder_path."/".$file;
						}
					} else if ($file_extension == "jpg" && ($file_type == "jpg" || $file_type == "")) {
						
							$list_of_files[] = $folder_path."/".$file;
					
					} else if ($file_extension == "jpeg" && ($file_type == "png" || $file_type == "")) {
						
							$list_of_files[] = $folder_path."/".$file;

					} else if ($file_extension == "html" && ($file_type == "html")) {
						
							$list_of_files[] = $folder_path."/".$file;

						
					} else if ($file == "combined.css" && ($file_type == "combined.css")) {
						
							$list_of_files[] = $folder_path."/".$file;

					} else if ($file == "deferred-js.js" && ($file_type == "deferred-js.js")) {
						
							$list_of_files[] = $folder_path."/".$file;
						
					} else if ($file_extension == "png" && ($file_type == "png" || $file_type == "")) {
						
							$list_of_files[] = $folder_path."/".$file;
					
					}
				}
				
			} 
			
		}
		return $list_of_files;
		
	}
	
	function get_list_of_all_local_files($file_type) {
		$files = array();
		$files = array_merge($files, $this->get_list_of_all_files_in_folder($file_type, PEGASAAS_CACHE_FOLDER_PATH.""));
		return $files;

	}
	
	
	function clear_local_resource_cache($file_type = "") {
		global $pegasaas;
		
		$all_files = $this->get_list_of_all_local_files($file_type);	
		//var_dump($all_files);
		if (sizeof($all_files) > 0) {
			foreach ($all_files as $file_name) {
				
				$this->clear_cache_file($file_name);
			}	
		}
	}	
	
	function clear_html_cache($object_id = "") {
		global $pegasaas;
		//print "object_id {$object_id}\n";
		//print "clear html cache for $object_id <br>";
		$pegasaas->utils->log("clearing  html cache of [{$object_id}]", "caching");
		if ($object_id === "") {
			$pegasaas->utils->log("clearing all html cache", "caching");
			$pegasaas_cache_map = get_option('pegasaas_cache_map', array());
			$objects 			= $pegasaas->utils->get_all_pages_and_posts();
	//	print "yeah okay";
			foreach ($objects as $post) {
				$resource_id = $post->slug;
				$pegasaas->utils->log("about ty try to clear for {$resource_id}", "caching");
		
				$cached_htmls = $pegasaas->utils->get_object_meta($resource_id, "cached_html");
				
				foreach ($cached_htmls as $args => $cached_html) {								
					if ($cached_html['file'] != "" && 
						strstr($cached_html['file'], "../") === false && 
						strstr($cached_html['file'], PEGASAAS_CACHE_FOLDER_PATH."/") !== false) {
										//$pegasaas->utils->log("got something for {$resource_id}", "caching");

						$this->clear_cache_file($cached_html['file']);	
						if ($cached_html['temp_file']) {
							$this->clear_cache_file($cached_html['file']);	
						}
						//print $cached_html['file']."\n";
						
						if ($pegasaas->settings['settings']['varnish']['status'] == 1) {
							$this->purge_varnish($pegasaas->get_home_url().$resource_id);
						}
					}	
				}	
				 
				$this->clear_cache_file(PEGASAAS_CACHE_FOLDER_PATH."{$resource_id}index.html");
				$this->clear_cache_file(PEGASAAS_CACHE_FOLDER_PATH."{$resource_id}index-temp.html");
				
				$pegasaas->utils->delete_object_meta($resource_id, "cached_html");
			}
			
			// also go through the cache map and clear any pages from the map
			foreach ($pegasaas_cache_map as $resource_id => $active) {
				$pegasaas->utils->delete_object_meta($resource_id, "cached_html");
			}
			
			delete_option('pegasaas_cache_map', array());
			
			$this->clear_third_party_cache();
			if ($pegasaas->settings['settings']['varnish_compatibility']['status'] == 1) {
				
			}
			if ($this->cloudflare_exists()) {
				//print "yes, should purge cloudflare";
				$success = $this->purge_cloudflare();
				//if ($success) { print "success"; } else { print "failed"; }
			}
		} else {
			
			$cached_htmls = $pegasaas->utils->get_object_meta($object_id, "cached_html");
			if (sizeof($cached_htmls) == 0) {
				// attempt to delete a file anyway
				$file_name = PEGASAAS_CACHE_FOLDER_PATH."{$object_id}index.html";
				$this->clear_cache_file($file_name);
			}
			
			foreach ($cached_htmls as $args => $cached_html) {
				if ($cached_html['file'] != "" && 
					strstr($cached_html['file'], "../") === false && 
					strstr($cached_html['file'], PEGASAAS_CACHE_FOLDER_PATH."/") !== false) {
					$this->clear_cache_file($cached_html['file']);
								
				}
							
			}			
			if ($pegasaas->settings['settings']['varnish']['status'] == 1) {
				$this->purge_varnish($pegasaas->get_home_url().$object_id);
			}
			$pegasaas->utils->delete_object_meta($object_id, "cached_html");
			
			$pegasaas_cache_map = get_option('pegasaas_cache_map', array());
			unset($pegasaas_cache_map["{$object_id}"]);
			
			update_option('pegasaas_cache_map', $pegasaas_cache_map);
			

			$post_id = url_to_postid($object_id);
				
			if ($post_id == '0') {
				$this->clear_third_party_cache($post_id);
				//$this->clear_third_party_cache(get_option("page_on_front"));
			} else {
				$this->clear_third_party_cache($post_id);
			}
			
			if ($object_id != "" && $this->cloudflare_exists()) {
				$url = $object_id;
		//	mail("bdevnich@gmail.com", "url to purge from cloudflare", $url, "From: admin@devnich.com");
				$this->purge_cloudflare($url);
			}			
		}
		
		// $pegasaas->utils->optimize_database(false); // removed in 2.2.5
	}
	
	
	
	
	function clear_pantheon_cache($post_id = "") {
		if ($post_id === "") {
			Pantheon_Cache()->flush_site();
		} else {
			Pantheon_Cache()->clean_post_cache( $post_id );
		}
	}
	
	
	function clear_kinsta_cache($post_id = "") {
		global $KinstaCache;
		global $kinsta_cache;
		global $pegasaas;
		if ($post_id === "") {
			$pegasaas->utils->log("Third Party Cache (Kinsta) purge_complete_caches()", "caching");

			@$kinsta_cache->kinsta_cache_purge->purge_complete_caches();
		} else { 
			$pegasaas->utils->log("Third Party Cache (Kinsta) initiate_puge($post_id)", "caching");

			@$kinsta_cache->kinsta_cache_purge->initiate_purge($post_id, "");		
		}
	}		

	function clear_pagely_cache($post_id = "") {
		global $pegasaas;
		if ($post_id === "") {
			$pegasaas->utils->log("Third Party Cache (Pagely) purgeAll()", "caching");
			if ( class_exists( 'PagelyCachePurge' ) ) {
        		$purger = new PagelyCachePurge();
				$purger->purgeAll();
			}
			
		} else { 
			$pegasaas->utils->log("Third Party Cache (Kinsta) initiate_puge($post_id)", "caching");

			if ( class_exists( 'PagelyCachePurge' ) ) {
				$resource_id = $pegasaas->utils->get_object_id($post_id);
        		$purger 	 = new PagelyCachePurge();
				$purger->purgePath($resource_id);
			}	
		}
	}		
	
	function clear_cache_file($filename) {
		global $pegasaas;
		
		if (@file_exists($filename)) {
			if (@unlink($filename)) {
				$pegasaas->utils->log("CLEAR CACHE FILE: {$filename} SUCCESS", "caching");
			} else {
				$pegasaas->utils->log("CLEAR CACHE FILE: {$filename} FAIL", "caching");
			}
		} else if (strstr($filename, "*")) {
			array_map('unlink', glob($filename));
			$pegasaas->utils->log("CLEAR CACHE FILE: {$filename} trying to clear bulk ", "caching");

		} else {
			$pegasaas->utils->log("CLEAR CACHE FILE: {$filename} does not exist", "caching");
		}
		
		 $pieces = explode("/", rtrim($filename, "/"));
		 array_pop($pieces);
		 $sub_path = implode("/", $pieces);
		//print $sub_path."\n";
		 @rmdir($sub_path);
	}

	
	function clear_remote_cache_file($file) {
		global $pegasaas;
		
		$pegasaas->utils->log("Attempting to clear remote cache for {$file}", "caching");
		 
		$post = array("command" => "clear-cache-file", "file" => $file);
		
		$output = $pegasaas->api->post($post, array("blocking" => false));
		//var_dump( $output);
	}		

	function handle_save_post($post_id) {
		global $pegasaas;
			$pegasaas->utils->log("Begin Handle Save Post ($post_id), About To Clear Cache for $object_id");
	

		$object_id = $pegasaas->utils->get_object_id($post_id);
		
		
		$this->clear_html_cache($object_id);
		$pegasaas->utils->log("End of Handle Save Post ($post_id), About To Clear Cache for $object_id");
	}	

	function handle_edit_post($post_id) {
		global $pegasaas;
	
		
		$object_id = $pegasaas->utils->get_object_id($post_id);
		

		$pegasaas->utils->log("Edit Post ($post_id), About To Clear Cache for $object_id");
		
		$this->clear_cache($object_id);
		if ($pegasaas->settings['settings']['wordlift']['status'] == 1) {
			if ($pegasaas->do_wordlift()) {
				$this->clear_wordlift_schema($post_id);
			} 
		}
	
	}	
	
	function get_basic_image_cache_stats() {
		global $pegasaas;
		$stats = array();
		
		$image_cache = get_option("pegasaas_image_cache", array());
		$stats['unoptimized_images'] 	= 0;
		$stats['optimized_images'] 		= 0;	
		$stats['savings'] 				= 0;
		$stats['images_over_quota'] 	= 0;	
		$stats['total_filesize'] 		= 0;
		$stats['cache_filesize'] 		= 0;
		$stats['optimized_filesize'] 	= 0;											
		$stats['optimizations_so_far_this_month'] = 0;											
		$stats['percentage_of_use'] 	= 0;											
			
		foreach ($image_cache as $filename => $data) {
				if ($data['optimized'] === true) {
					$stats['optimized_images']++;
					$stats['savings'] += $data['original_size'] - $data['optimized_size'];
					$stats['total_filesize'] += $data['original_size'];
					$stats['optimized_filesize'] += $data['optimized_size'];
					$stats['cache_filesize'] += $data['optimized_size'];
				} else {
					$stats['unoptimized_images']++;
					$stats['cache_filesize'] += $data['original_size'];
					if ($data['original_filesize'] > $pegasaas->settings['settings']['basic_image_optimization']['max_image_size']) {
						$stats['images_over_quota']++;
					}
				}
			}
		
		$this_month = date("Y-m");											
		$optimizations = get_option('pegasaas_image_optimizations', array());
																
		$stats['optimizations_so_far_this_month'] = count($optimizations["{$this_month}"]);
											
			
		$stats['percentage_of_use'] = 100 * ($stats['optimizations_so_far_this_month'] / $pegasaas->settings['settings']['basic_image_optimization']['images_per_month']);
					
		return $stats;
		
	}
	
	function pegasaas_remote_clear_image_stats() {
		global $pegasaas;
		
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			$this_month = date("Y-m");
			$pegasaas->utils->semaphore("pegasaas_image_optimization");
			$optimizations = get_option('pegasaas_image_optimizations', array());
			
			unset($optimizations["$this_month"]); 
			update_option('pegasaas_image_optimizations', $optimizations);
			$pegasaas->utils->release_semaphore("pegasaas_image_optimization");	

			print json_encode(array("status" => 1));
			
		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response
		
	}
	
	function get_local_cache_stats($extension) {
		$files = $this->get_list_of_all_local_files($extension);
		
		$stats = array();
		$stats['count'] = count($files);
		$stats['size']  = 0;
		
		foreach ($files as $filename) {
			$stats['size'] = @filesize($filename);
		}
		
		return $stats;
	}
	
	function clear_wordlift_schema($post_id) {
		global $pegasaas;
		$object_id 	= $pegasaas->utils->get_object_id($post_id);
		
		
	
		if (get_option("show_on_front") == "page" && $post_id == get_option("page_on_front")) {
		
				$filename = "{$post_id}-homepage.schema";
	
		} else if ($post_id == 0 || get_option("page_for_posts") == $post_id) {
				$filename = "homepage.schema";
			
		} else {
			$filename = "{$post_id}.schema";
		}
		
		$path 		=  PEGASAAS_CACHE_FOLDER_PATH."/wl-api/{$filename}";			
					
		$this->clear_cache_file($path);
		
		if (!function_exists("get_home_path")) {
			//$root_path = str_replace("/wp-content", "/wp-admin", WP_CONTENT_DIR);
			$root_path = ABSPATH."wp-admin";

			require_once($root_path."/includes/file.php");
		}		
			
		//$just_content_dir_folder_path = str_replace(get_home_path(), "/", WP_CONTENT_DIR);
		
		$this->clear_remote_cache_file(PEGASAAS_CACHE_FOLDER."/wl-api/{$filename}");
		
	}
	
	function save_page_cache($buffer, $object_id = "", $url = "", $temp_cache = false) {
		global $pegasaas;
		$pegasaas->utils->log("Save Cache Start", "caching");
		
		$wl_api = method_exists($pegasaas, "is_wordlift_api") && $pegasaas->is_wordlift_api();

		if ($object_id == "") {
			$object_id 			= $pegasaas->utils->get_object_id();
		}
		
		
		
		if ($pegasaas->utils->semaphore("pegasaas_cache_map")) {
			$cached_resource 	= $pegasaas->utils->get_object_meta($object_id, "cached_html");
			

			$request_args = $pegasaas->utils->get_uri_args($url);
			$object_id_args = $pegasaas->utils->get_uri_args($object_id);
			$args = trim(str_replace($object_id_args, "", $request_args), "&");
			if ($args == "") {
				$args = "NULL";
			}
			
			if ($args != "NULL" && !$wl_api) {


				$pegasaas->utils->log("Found ARGS ($args) so Page ($object_id) not cached.", "caching");
				$pegasaas->utils->release_semaphore("pegasaas_cache_map");
				return $buffer;
			}

			$file_based_caching = $pegasaas->settings['settings']['page_caching']['status'] == 2 || 
								  $pegasaas->settings['settings']['page_caching']['status'] == 1 || $pegasaas->is_standard();
			if ($wl_api) {

			
								$pegasaas->utils->log("Save Cache WordLift API", "caching");

				
				$wl_homepage = $_GET['homepage'] == "true";
				$wl_id 		 = $_GET['id'];
				
				if ($wl_id != "" && $wl_homepage) {
					$filename = "{$wl_id}-homepage.schema";
				} else if ($wl_id != "") {
					$filename = "{$wl_id}.schema";
				} else if ($homepage) {
					$filename = "homepage.schema";
				} else {
					$pegasaas->utils->release_semaphore("pegasaas_cache_map");
					return $buffer;
				}
			} else	if ($args == "NULL") {
				// temp caching is when the page may not be optimized, however it makes sense to 
				// store the page locally to speed up delivery of pages in the event that optimizations 
				// may not be immediately performed
				if ($temp_cache) {
						$filename = "index-temp.html";
						$temp_filename = ""; // we may need to clear the index.html, although by doing so we may create an inescapble loop
						
				} else {
						$temp_filename = "index-temp.html";
						$filename = "index.html";
					}
					
				} else {
					$filename = $pegasaas->instance.".html";
				}	
				if (!$wl_api) {

					$buffer .= "\n<!-- pegasaas://accelerator - cached copy saved ";

					if ($file_based_caching) {
						$buffer .= "to filesystem ";
					} else {
						$buffer .= "to db ";
					}

					$buffer .= "@ ".date("Y-m-d H:i:s")." ";

					$buffer .= "[{$object_id}] [".$pegasaas->utils->get_permalink()."] -->";
				}
			$pegasaas->utils->release_semaphore("pegasaas_cache_map");
			if ($file_based_caching) {
				
				$cache_data['cache_type'] 	= "file";
				if ($wl_api) {
					$file_folder_name = "/wl-api";
				} else if ($object_id == "/") {
					$file_folder_name = "/";
				} else {
					$file_folder_name = "/".trim($pegasaas->utils->strip_query_string($object_id), "/");
				}
				
				
		
				$cache_folder_path = PEGASAAS_CACHE_FOLDER_PATH;
				
				$cache_data['file'] 		= "{$cache_folder_path}{$file_folder_name}/{$filename}";
				if ($temp_filename) {
					$cache_data['temp_file']  =	"{$cache_folder_path}{$file_folder_name}/{$temp_filename}";
				}
				
	
				
				
				if ($temp_cache) {
					$cache_data['is_temp'] = true;
				}
				$cache_data['html'] 		= "";
				$this->asset_folder_path($cache_data['file']);
				if ($pegasaas->utils->semaphore("html_write_cache_{$file_folder_name}")) {
					// remove possible previous copies
					
					@unlink($cache_data['file']);
					if ($temp_filename) {
					
							@unlink($cache_data['temp_file']);
			

					}
					
					// clear third party cache
					$post_id = url_to_postid($object_id);
					$this->clear_third_party_cache($post_id);
					if ($object_id != "" && $this->cloudflare_exists()) {
						$url = $pegasaas->utils->get_object_id($object_id);
						$this->purge_cloudflare($url);
					}										
					// save original

					$fp = @fopen($cache_data['file'] , "w");

					if ($fp) {
						@fwrite($fp, $buffer);
						@fclose($fp);
					}

					if (!$wl_api && file_exists($cache_data['file']) && filesize($cache_data['file']) < 1000) {
						$pegasaas->utils->log("File length of {$cache_data['file']} less than 1KB");
						if (@unlink($cache_data['file'])) {
							$pegasaas->utils->log("File {$cache_data['file']} was removed");
						} else {
							$pegasaas->utils->log("File {$cache_data['file']} could not be removed");
						}
					} 
					

					
					$pegasaas->utils->release_semaphore("html_write_cache_{$file_folder_name}"); 
				}
			} else {
				$cache_data['cache_type'] 	= "db";
				$cache_data['html'] 		= $buffer;
				$cache_data['file'] 		= "";


			}
		
			$cache_data['hit'] 	= $pegasaas->utils->get_permalink();
			$cache_data['hit-time'] 	= time();
			$cache_data['hit-time2'] 	= mktime(date("H"));
			$cache_data['hit-time3'] 	= get_option('gmt_offset');
			$cache_data['hit-time4'] 	= mktime(date("H")+get_option('gmt_offset'));
			$cache_data['when_cached'] 	= mktime(date("H")+get_option('gmt_offset'));
			$cache_data_map 			= get_option("pegasaas_cache_map", array());

			$cache_data_map["$object_id"] 	= array("id" => $object_id, "built" => time());
			if ($temp_cache) {
				$cache_data_map["$object_id"]['is_temp'] = true;
			}
			update_option("pegasaas_cache_map", $cache_data_map);

			$cached_resource["{$args}"] = $cache_data;
			$pegasaas->utils->update_object_meta($object_id, "cached_html", $cached_resource);



		} else {
			$pegasaas->utils->log("Save Cache Semaphore Locked", "caching");

			if ($wl_api) {
			 
			} else {
				$buffer .= "\n<!-- pegasaas://accelerator - cached copy not saved due to semaphore lock [{$object_id}] [".$pegasaas->utils->get_permalink()."] -->";
		
			}
		}
		
		return $buffer;
	}
	
	
	

	
	function pegasaas_purge_image_resource_cache() {
		global $pegasaas;
		
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
				$this->clear_remote_cache("image");	
				
				print json_encode(array("status" => 1));
		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response		
	}	
	
	function pegasaas_purge_js_resource_cache() {
		global $pegasaas;
		
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
				$this->clear_remote_cache("js");	
				
				print json_encode(array("status" => 1));
		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response		
	}	
	
	function pegasaas_purge_css_resource_cache() {
		global $pegasaas;
		
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
				$this->clear_remote_cache("css");	
				
				print json_encode(array("status" => 1));
		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response		
	}	
	
	function clear_remote_cache($resource_type = "") {
		global $pegasaas;
		
		$post_fields = array("command" => "clear-all-cache",
							 "resource_type" => $resource_type);
		
		$pegasaas->api->post($post_fields);

	}

	function clear_godaddy_cache($post_id = "") {
		global $pegasaas;
		
		//From mu-plugins/gd-system-plugin.php
		//Call mu-plugins/gd-system-plugin/includes/class-cache.php
		$pegasaas->utils->log("GoDaddy Exists.  Attempting to clear $post_id");
		if ($post_id !== "") { 
			//$post_id = url_to_postid($resource_id);
			if ($post_id == '0') {
				$page_for_posts 	= get_option( 'page_for_posts' );
				$post 				= get_post($page_for_posts);
				
				do_action( 'clean_post_cache',           [ $page_for_posts, $post ] );
				$pegasaas->utils->log("Godaddy clearing $page_for_posts");
				//$this->gd_request("BAN")
			}
			
			$url = $pegasaas->utils->get_object_id($post_id);
			$this->purge_varnish($url);
		} else {
			$post_id = "";
		}
		
		$post = get_post($post_id);
		do_action( 'clean_post_cache',           [ $post_id, $post ] );
		$pegasaas->utils->log("Godaddy clearing $post_id");
		$pegasaas->utils->log("Godaddy clearing $post->post_title");
	}
	
	private static function purge_varnish($url = "") {
		global $pegasaas;
	
		
		$args 	= array("method" => "PURGE",
					   "sslverify" => "false");
		
		// query the headers of a static file, rather than a page, as a page load may incur server resources
		$response = wp_remote_request($url, $args);
		
		
	
		if (is_a($response, "WP_Error")) {
			$detected_varnish = false;
			$pegasaas->utils->log("Error purging Varnish for: $url", "varnish");
			return 0;
		} else {
			
			$http_response = $response['http_response'];
			$response = $http_response->get_response_object();

			$pegasaas->utils->log("Purged Varnish: $url", "varnish");
			return $response->status_code == 200;
		}		
		
		
		
		
		
		
	}

	private static function gd_request( $method, $url = null ) {

		$url  = empty( $url ) ? $pegasaas->get_home_url() : $url;
		$host = parse_url( $url, PHP_URL_HOST );
		$url  = set_url_scheme( str_replace( $host, Plugin::vip(), $url ), 'http' );

		wp_cache_flush();

		// This forces the APC cache to flush across the server
		update_option( 'gd_system_last_cache_flush', time() );

		wp_remote_request(
			esc_url_raw( $url ),
			[
				'method'   => $method,
				'blocking' => false,
				'headers'  => [
					'Host' => $host,
				],
			]
		);

	}
	function clear_wpengine_cache($post_id = "") {
		global $pegasaas;

		WpeCommon::purge_memcached();
		WpeCommon::clear_maxcdn_cache();
			
		if ($post_id !== "") {
			$resource_id = $pegasaas->utils->get_object_id($post_id);
			//print "resource_id: $resource"
			/*$post_id= url_to_postid($resource_id);
			if ($post_id == 0) {
			}*/
			//WpeCommon::purge_varnish_cache($post_id, true);
			$url = parse_url( $resource_id, PHP_URL_PATH );
			$this->path_to_purge = $url;
			add_filter( 'wpe_purge_varnish_cache_paths', array( $this, 'set_wpengine_cache_resource_path' ) );
			WpeCommon::purge_varnish_cache(1);
			remove_filter( 'wpe_purge_varnish_cache_paths', array( $this, 'set_wpengine_cache_resource_path' ) );
			$pegasaas->utils->log("Purged WP Engine Cache: Post ID ".$post_id. " for ".$url." resource id ".$resource_id);

		} else {
			$post_id = "";
			WpeCommon::purge_varnish_cache(); 
			$pegasaas->utils->log("Purged WP Engine Cache: ALL");

		}
		

	}
	
	function set_wpengine_cache_resource_path() {
		$url = array( $this->path_to_purge );
		return $url;
	}

	
	/*
	in plugin.php
		$wpe_common = WpeCommon::instance();
		add_action( $hook, array( $wpe_common, 'purge_varnish_cache_all' ) ); 
		  
	In Admin-ui.php:
		global $pegasaas;
		$pegasaas->pegasaas_purge_all_resource_cache();
		$pegasaas->utils->log('Deleted the Pegassaas-cache folder');

	
	*/
	
	
	function godaddy_exists() {
		global $pegasaas;
		
		if (!function_exists("get_mu_plugins")) {
			include(ABSPATH."wp-admin/includes/plugin.php");
		}		
		
		if (function_exists("get_mu_plugins")){ 
			$plugins = get_mu_plugins();
			return array_key_exists("gd-system-plugin.php", $plugins);
		} else {
			$pegasaas->utils->log("Function gd-system-plugin.php() not found for request {$_SERVER['REQUEST_URI']}");
			return false;
		}
	}
	function wpengine_exists() {
		global $pegasaas;
		
		if (!function_exists("get_mu_plugins")) {
			include(ABSPATH."wp-admin/includes/plugin.php");
		}
		
		if (function_exists("get_mu_plugins")){ 
			$plugins = get_mu_plugins();
			if(isset($plugins['mu-plugin.php'])&&isset($plugins['mu-plugin.php']['Name'])&&$plugins['mu-plugin.php']['Name']=='WP Engine System' ){
				//$pegasaas->utils->log("WP Engine exists: " );
				return true;
			}else{
				//$pegasaas->utils->log("WP Engine DOES NOT exist: ");
			}
			return false;
		} else {
			$pegasaas->utils->log("Function gd-system-plugin.php() not found for request {$_SERVER['REQUEST_URI']}");
			return false;
		}
	}
	
	function kinsta_exists() {
		global $pegasaas;
		
		if (!function_exists("get_mu_plugins")) {
			include(ABSPATH."wp-admin/includes/plugin.php");
		}	
		
		if (function_exists("get_mu_plugins")){ 
			$plugins = get_mu_plugins();
			return array_key_exists("kinsta-mu-plugins.php", $plugins);
		} else {
			$pegasaas->utils->log("Function get_mu_plugins() not found for request {$_SERVER['REQUEST_URI']}");
			return false;
		}
	}
	
	
	function pagely_exists() {
		global $pegasaas;
		return class_exists( 'PagelyCachePurge' );
	}
	
	// bluehost
	function endurance_exists() {
		global $pegasaas;
		
		if (!function_exists("get_mu_plugins")) {
			include(ABSPATH."wp-admin/includes/plugin.php");
		}	
		
		if (function_exists("get_mu_plugins")){ 
			$plugins = get_mu_plugins();
			return array_key_exists("endurance-page-cache.php", $plugins);
		} else {
			$pegasaas->utils->log("Function get_mu_plugins() not found for request {$_SERVER['REQUEST_URI']}");
			return false;
		}
	}
	
	function endurance_active() {
		if ($this->endurance_exists()) {	
			global $epc;
			if (isset($epc) && $epc->cache_level > 0) { 
				return true;
			}
		}
		
		return false;
		
	}	
	
	function disable_endurance() {
		update_option( 'endurance_cache_level', 0 );
	}
	

	function pantheon_exists() {
		if (!function_exists("get_mu_plugins")) {
			include(ABSPATH."wp-admin/includes/plugin.php");
		}	
		
			return false;
		if (function_exists("get_mu_plugins")){ 
			$plugins = get_mu_plugins();
			return array_key_exists("kinsta-mu-plugins.php", $plugins);
		} else {
			$pegasaas->utils->log("Function get_mu_plugins() not found for request {$_SERVER['REQUEST_URI']}");
			return false;
		}
	}

	
	function pegasaas_purge_all_cloudflare_cache() {
		global $pegasaas;
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
				$success = $this->purge_cloudflare();	
				
				print json_encode(array("status" => $success));
		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response		
	}		
	
	function pegasaas_purge_all_resource_cache() {
		global $pegasaas;
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
				$this->clear_remote_cache();	
				
				print json_encode(array("status" => 1));
		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response		
	}	

	function pegasaas_purge_all_html_cache() {
		global $pegasaas;
	
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			$this->clear_cache();
			print json_encode(array("status" => 1));
						
			
				
		

		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response		
		
	
		
		
		
	}

	function pegasaas_reoptimize_local_static_asset() {
		global $pegasaas;
	
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			$asset_id = $_POST['asset_id'];
			$asset = $pegasaas->db->get_single_record("pegasaas_static_asset", array("asset_id" => $asset_id));

			$file_name 	= str_replace("../", "", $asset->original_file_name);
			$path =  PEGASAAS_CACHE_FOLDER_PATH."{$file_name}";
			$url = PEGASAAS_CACHE_FOLDER_URL.$file_name;
			$this->clear_cache_file($path);	
			//print json_encode(array("status" => 2));
			//wp_die();
			$args 	= array(
					   "method" => "GET",
					   'sslverify' => 'false',
						'timeout' => 15,
						'blocking' => true);
		
		
			$response = wp_remote_request($url, $args);
			
			$data = $pegasaas->db->get_single_record("pegasaas_static_asset", array("original_file_name" => $file_name));
			
			$return = array("status" => 1,
							"asset_id" => $data->asset_id, 
							"asset_status" => $data->status, 
							"optimized_file_size" => $data->optimized_file_size,
						   "original_file_size" => $data->original_file_size );

			print json_encode($return);

		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response		

		
	}
	


	function pegasaas_remotely_delete_local_static_asset() {
		global $pegasaas;
	
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			//$asset_id = $_POST['asset_id'];
			//$asset = $pegasaas->db->get_single_record("pegasaas_static_asset", array("asset_id" => $asset_id));

			$file_name 	= str_replace("../", "", $_POST['file_name']);
			$path 		=  PEGASAAS_CACHE_FOLDER_PATH."{$file_name}";
			
			$this->clear_cache_file($path);	
			
			//$pegasaas->db->delete("pegasaas_static_asset", array("asset_id" => $asset_id));
			$return = array("status" => 1, "file_name" => $path);

			print json_encode($return);

		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response		

		
	}		
	

	function pegasaas_delete_local_static_asset() {
		global $pegasaas;
	
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			$asset_id = $_POST['asset_id'];
			$asset = $pegasaas->db->get_single_record("pegasaas_static_asset", array("asset_id" => $asset_id));

			$file_name 	= str_replace("../", "", $asset->original_file_name);
			$path 		=  PEGASAAS_CACHE_FOLDER_PATH."{$file_name}";
			
			$this->clear_cache_file($path);	
			
			$pegasaas->db->delete("pegasaas_static_asset", array("asset_id" => $asset_id));
			$return = array("status" => 1, "asset_id" => $asset_id);

			print json_encode($return);

		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response		

		
	}	
	
	
	function pegasaas_purge_all_local_image_cache() {
		global $pegasaas;
	
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
				
			
			$this->clear_local_resource_cache("jpeg");
			$this->clear_local_resource_cache("jpg");
			$this->clear_local_resource_cache("png");
			$this->clear_remote_cache("image");	
			$pegasaas->db->delete("pegasaas_static_asset", array("asset_type" => "image"));
			update_option("pegasaas_image_cache", array());
			print json_encode(array("status" => 1));

		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response		

	}		
	
	function pegasaas_purge_all_local_css_cache() {
		global $pegasaas;
	
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			$this->clear_local_resource_cache("css");
			print json_encode(array("status" => 1));

		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response		

	}	

	function pegasaas_purge_all_local_js_cache() {
		global $pegasaas;
	
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			$this->clear_local_resource_cache("js");
			print json_encode(array("status" => 1));

		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response		

	}		
	
	function clear_third_party_cache($id = "") {
		global $pegasaas;
		
		
		$pegasaas->utils->log("Clearing Third Party Cache of $id", "caching");

		$debug = false;
	
		if ($id === "") {
			$pegasaas->utils->log("Clearing ALL Third Party Cache");
			// HANDLE THIRD PARTY MU-PLUGINS
			if ($this->kinsta_exists()) {
				$pegasaas->utils->log("Third Party Caching Plugin Detected: Kinsta", "caching");

				$this->clear_kinsta_cache();
			}
			
			if ($this->pagely_exists()) {
				$pegasaas->utils->log("Third Party Caching Plugin Detected: Pagely", "caching");
				$this->clear_pagely_cache();
			}

			if ($this->godaddy_exists()) {
				$pegasaas->utils->log("Third Party Caching Plugin Detected: GoDaddy", "caching");
				$this->clear_godaddy_cache();
			}				
			if ($this->wpengine_exists()) {
				$pegasaas->utils->log("WP Engine exists. Clearing All.", "caching" );
				$this->clear_wpengine_cache();
			}
			if ($this->pantheon_exists()) {
				$pegasaas->utils->log("Third Party Caching Plugin Detected: Pantheon", "caching");
				$this->clear_pantheon_cache();
			}	
			
			// HANDLE THIRD PARTY PLUGINS
			if ($pegasaas->utils->does_plugin_exists_and_active("w3-total-cache")) {
				//in plugins/w3-total-cache/wp-content/object-cache.php
				//global $wp_object_cache;
				
				//$wp_object_cache->delete( $id );
				if (function_exists('w3tc_flush_all')){
					w3tc_flush_all();
				}
				$pegasaas->utils->debug($debug, '1. Clearing W3 Total Cache.'."\n");
				
			
			} else {
				if ($debug) { print '1. W3 Total Cache Inactive or Not Installed.'."\n";}
			}
			
			if ($pegasaas->utils->does_plugin_exists_and_active("wp-super-cache")) {
				// In plugins/wp-super-cache/wp-cache.php
				// Lists all cached Files: wp_cache_files();
				wp_cache_clean_cache('wp-cache-', $all = true);
				if ($debug) { print '2. Clearing WP Super Cache.'."\n"; }
			}else{
				if ($debug) { print '2. WP Super Cache Inactive or Not Installed.'."\n";}
			}
			if ($pegasaas->utils->does_plugin_exists_and_active("wp-rocket")) {
				//in plugins/wp-rocket/inc/common/purge.php
				//rocket_clean_post( $post_id );
				//rocket_clean_post( 77777 );						//Must itterate through all the posts!!!!!!!!!!!!!!!!
				if (function_exists('rocket_clean_domain')) {
					rocket_clean_domain();
				}
				if ($debug) {print '3. Clearing WP Rocket Cache.'."\n"; }
			}else{
				if ($debug) {print '3. WP Rocket Cache Inactive or Not Installed.'."\n";}
			}
			if ($pegasaas->utils->does_plugin_exists_and_active("wp-fastest-cache")) {
				//in plugins/wp-fastest-cache/wpFastestCache.php
				$wpfc = new WpFastestCache();
				$wpfc->deleteCache();
				if ($debug) {print '4. Clearing WP Fastest Cache.'."\n";}
			}else{
				if ($debug) {print '4. Fastest Cache Inactive or Not Installed.'."\n";}
			}
			if ($pegasaas->utils->does_plugin_exists_and_active("litespeed-cache")) {
				//in plugins/litespeed-cache/includes/litespeed-cache-purge.class.php
				//ID Method purge_post($value=$id)
				$purgeClass=new LiteSpeed_Cache_Purge();
				$purgeClass->purge_all();
				if ($debug) {print '5. Clearing LiteSpeed Cache.'."\n";}
			}else{
				if ($debug) {print '5. LiteSpeed Cache Inactive or Not Installed.'."\n";}
			}
			if ($pegasaas->utils->does_plugin_exists_and_active("hyper-cache")) {
				//in plugins/hyper-cache/plugin.php
				//ID Method clean_post($post_id, $clean_archives = true, $clean_home = true)
				$hyperCache=new HyperCache();
				$hyperCache->clean();
				if ($debug) {print '6. Clearing Hyper Cache.'."\n";}
			}else{
				if ($debug) {print '6. Hyper Cache Inactive or Not Installed.'."\n";}
			}
			if ($pegasaas->utils->does_plugin_exists_and_active("comet-cache")) {
				//in plugins/comet-cache/src/includes/classes/Actions.php
				//$myActions=new CometCache();
				//$counter = $this->wipeCache(true);
				//BROKEN.  Cannot Create Object!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
				if ($debug) {print '7. NOT WORKING. Clearing Comet Cache. Wiped: '.$counter.' Items.'."\n";}
			} else{
				if ($debug) {print '7. Comet Cache Inactive or Not Installed'."\n";}
			}

			if ($pegasaas->utils->does_plugin_exists_and_active("sg-cachepress")) {
				//in /sg-cachepress/class-sg-cachepress-supercacher.php


				////$SGOptions=new SG_CachePress_Options();
    			//global $sg_cachepress_environment;
				//$SGSuperCache=new SG_CachePress_Supercacher($SGOptions,$environment=null);
				//$SGSuperCache->purge_cache();
				

				if ($debug) {print '9. Site Ground Optimizer. Wiped.'."\n";}
			}else{
				if ($debug) {print '9. Site Ground Optimizer Inactive or Not Installed'."\n";}
			}			
			
			
		} else {
			if ($id !== "" && !is_numeric($id)) {
				// if it is non-numeric, then this id is actually a resource id, and we need to change it to the post id
				$id = url_to_postid($id);
			}
			
			if ($debug) {print 'Purging INDIVIDUAL Object by POST_ID'."\n"; }
			if ($this->kinsta_exists()) {
				$pegasaas->utils->log("Third Party Caching Plugin Detected: Kinsta", "caching");
				
				if ($id == 0) {
					$this->clear_kinsta_cache($id);
					$page_on_front = get_option("page_on_front");
					if ($page_on_front != "") {
						$this->clear_kinsta_cache($page_on_front);
					}
				} else {
					$this->clear_kinsta_cache($id);
				}
			}
			
			if ($this->pagely_exists()) {
				$pegasaas->utils->log("Third Party Caching Plugin Detected: Pagely", "caching");
				
				if ($id == 0) {
					$this->clear_pagely_cache($id);
					$page_on_front = get_option("page_on_front");
					if ($page_on_front != "") {
						$this->clear_pagely_cache($page_on_front);
					}
				} else {
					$this->clear_pagely_cache($id);
				}
			}	
			
			if ($this->wpengine_exists()) {
				$pegasaas->utils->log("WP Engine exists. Clearing Post: $id", "caching" );
				$this->clear_wpengine_cache($id);
			}
			
			if ($this->godaddy_exists()) {
				$pegasaas->utils->log("Third Party Caching Plugin Detected: GoDaddy", "caching");
				
				if ($id == '0') {
					$this->clear_godaddy_cache($id);
					$page_on_front = get_option("page_on_front");
					if ($page_on_front != "") {
						$this->clear_godaddy_cache($page_on_front);
					}
				} else {
					$this->clear_godaddy_cache($id);
				}				
			}			

			
			if ($this->pantheon_exists()) {
				$pegasaas->utils->log("Third Party Caching Plugin Detected: Pantheon", "caching");

				if ($id == 0) {
					$this->clear_pantheon_cache($id);
					$this->clear_pantheon_cache(get_option("page_on_front"));
				} else {
					$this->clear_pantheon_cache($id);
				}				
				
			}					
			
			if ($pegasaas->utils->does_plugin_exists_and_active("w3-total-cache")) {
				$pegasaas->utils->log("Third Party Caching Plugin Detected: W3 Total Cache.  Deleting post id: {$id}", "caching");

				//in plugins/w3-total-cache/wp-content/object-cache.php
				//wp_cache_delete($id); 
				//apply_filters( 'w3tc_preflush_post', true, $extras );
				//do_action( 'w3tc_flush_post', $id, array('ui_action' => true) );
				//global $wp_object_cache;
				//$wp_object_cache->delete( $id );
				
				if (function_exists('w3tc_flush_post')){
					//print "flushing";
					w3tc_flush_post($id);
				}
				if ($debug) {print '1. Clearing Total Cache'."\n"; }
			}else{
				if ($debug) {print '1. Total Cache Inactive or Not Installed'."\n"; }
			}
			
			if ($pegasaas->utils->does_plugin_exists_and_active("wp-super-cache")) {
				//in plugins/wp-super-cache/wp-cache.php
				//Lists all cached Files: wp_cache_files();
				wp_cache_clean_cache('wp-cache-'.$id, $all = true);
				if ($debug) {print '2. Clearing WP Super Cache.'."\n";  }
			}else{
				if ($debug) {print '2. WP Super Cache Inactive or Not Installed.'."\n"; }
			}
			if ($pegasaas->utils->does_plugin_exists_and_active("wp-rocket")) {
				//in plugins/wp-rocket/inc/common/purge.php
				//rocket_clean_post( $post_id );
				rocket_clean_post( $id );
				if ($debug) {print '3. Clearing WP Rocket Cache.'."\n";  }
			}else{
				if ($debug) {print '3. WP Rocket Cache Inactive or Not Installed.'."\n"; }
			}
			if ($pegasaas->utils->does_plugin_exists_and_active("wp-fastest-cache")) {
				//in plugins/wp-fastest-cache/wpFastestCache.php
				$wpfc = new WpFastestCache();
				$wpfc->singleDeleteCache(false, $id);
				if ($debug) {print '4. Clearing Fastest Cache'."\n"; }
			}else{
				if ($debug) {print '4. Fastest Cache Inactive or Not Installed'."\n"; }
			}
			if ($pegasaas->utils->does_plugin_exists_and_active("litespeed-cache")) {
				//in plugins/litespeed-cache/includes/litespeed-cache-purge.class.php
				$purgeClass=new LiteSpeed_Cache_Purge();
				$purgeClass->purge_post($value=$id);
				if ($debug) {print '5. Clearing LiteSpeed Cache.'."\n"; }
			}else{
				if ($debug) {print '5. LiteSpeed Cache Inactive or Not Installed.'."\n"; }
			}
			if ($pegasaas->utils->does_plugin_exists_and_active("hyper-cache")) {
				//in plugins/hyper-cache/plugin.php
				$hyperCache=new HyperCache();
				$hyperCache->clean_post($id, $clean_archives = true, $clean_home = true );
				if ($debug) {print '6. Clearing Hyper Cache.'."\n"; }
			}else{
				if ($debug) {print '6. Hyper Cache Inactive or Not Installed.'."\n"; }
			}
			
			
			if ($pegasaas->utils->does_plugin_exists_and_active("sg-cachepress")) {
				//in /sg-cachepress/class-sg-cachepress-supercacher.php
				//$SGOptions = new SG_CachePress_Options();
    			//global $sg_cachepress_environment;
				//$SGSuperCache=new SG_CachePress_Supercacher($SGOptions,$sg_cachepress_environment);
				//$SGSuperCache->hook_add_post( $id );
				
				//die('Clearing77 Site Ground Optimizer');

				if ($debug) {print '9. Site Ground Optimizer. Wiped.'."\n";}
			}else{
				if ($debug) {print '9. Site Ground Optimizer Inactive or Not Installed'."\n";}
			}	
			

			
		}


	}	

	function clear_blog_page_cache($post_id) {
		global $pegasaas;
		
		$post = get_post($post_id);
		$object_id = $pegasaas->utils->get_object_id($post_id);
		$this->clear_cache($object_id);
		
		
		
		if (get_post_type($post_id) == "post") {
			$page_for_posts 	= get_option( 'page_for_posts' );
			$page_on_front 		= get_option( "page_on_front" );
		
			
			
			// if the blog is set up as the home page, set the object id as /
			if ($page_for_posts == 0 || ($page_for_posts == "" && $page_on_front == "")) {
				$object_id = "/";

			// otherwise grab the page for posts and use that as the object id, to be cleared
			} else {
			  $object_id = $pegasaas->utils->get_object_id($page_for_posts);
			}
			$this->clear_cache($object_id);
			

			// clear all category pages for the post
			$categories = wp_get_post_categories($post_id);
			$categories_cleared = array();
			foreach ($categories as $category_id) {
				$category_obj = get_category($category_id);
				
				
				$category_object_id = str_replace($pegasaas->get_home_url('', 'https'), "", get_category_link($category_id));
				$category_object_id = str_replace($pegasaas->get_home_url('', 'http'), "", $category_object_id);
				$this->clear_cache($category_object_id);
				$categories_cleared["$category_id"] = true;
			}
			
			if (is_array($_POST['post_category'])) {
				foreach ($_POST['post_category'] as $category_id) {
					if ($category_id == 0) {
						continue;
					}
					if (array_key_exists($category_id, $categories_cleared)) {
						continue;
						
					}
				
					$category_object_id = str_replace($pegasaas->get_home_url('','https'), "", get_category_link($category_id));
					$category_object_id = str_replace($pegasaas->get_home_url('','http'), "", $category_object_id);
				
				
				
					$this->clear_cache($category_object_id);

					$categories_cleared["$category_id"] = true;
				}
			}
			
		}
		
	}
		
	
	function asset_folder_path($file_name) {
		$local_path = explode("/",$file_name);
		array_pop($local_path);
		$local_path = implode("/", $local_path);
		if (!is_dir($local_path)) {
		  self::mkdirtree($local_path, 0755, true);	
		}
	}
	

	
	

	
	public static function mkdirtree($path, $permission, $recurse) {
		   $success = @mkdir($path, $permission);
		   if (!$success) {
			   $pieces = explode("/", rtrim($path, "/"));
			   array_pop($pieces);
			   $sub_path = implode("/", $pieces);
			   self::mkdirtree($sub_path, $permission, $recurse);
			   @mkdir($path, $permission);
				//chmod($path, 0777);   

		   } else {
			 // chmod($path, 0777);   
		   }
	}	
	

	
	
	/***************************************************
	 * REMOTE AJAX FUNCTIONS
	 **************************************************/
	function pegasaas_remote_clear_page_cache() {
		global $pegasaas;
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			
				$this->clear_cache();
				print json_encode(array("status" => 1));
			
		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response
	
	}
	
	function clear_page_cache($resource_id, $output_json = false) {
		global $pegasaas;
		
		if ($pegasaas->utils->semaphore("pegasaas_cache_map")) {
			if ($pegasaas->utils->semaphore("pegasaas_deferred_js")) {
			
				$cache_data_map 			= get_option("pegasaas_cache_map", array());
				unset($cache_data_map["{$resource_id}"]);

				update_option("pegasaas_cache_map", $cache_data_map);

				$cached_htmls = $pegasaas->utils->get_object_meta($resource_id, "cached_html");

				foreach ($cached_htmls as $args => $cached_html) {
					if ($cached_html['file'] != "" && strstr($cached_html['file'], "../") === false && strstr($cached_html['file'], PEGASAAS_CACHE_FOLDER_PATH."/") !== false) {
						$this->clear_cache_file($cached_html['file']);
					}
				}


				unset($cached_html);

				$pegasaas->utils->delete_object_meta($resource_id, "cached_html");


				// clear the combined css
				$this->clear_combine_css_cache($resource_id);

				// also clear the deferred JS
				$this->clear_deferred_js_cache($resource_id);

				if ($output_json) {		
					print json_encode(array("status" => 1));
				}

				$pegasaas->utils->release_semaphore("pegasaas_deferred_js");				
				$this->clear_third_party_cache($resource_id);
			} else {
				if ($output_json) {
					print json_encode(array("status" => 0, "message" => 'Error: Semaphore Lock On pegasaas_deferred_js'));
				}
			}
			$pegasaas->utils->release_semaphore("pegasaas_cache_map");
		} else {
			if ($output_json) {
				print json_encode(array("status" => 0, "message" => 'Error: Semaphore Lock ON pegasaas_cache_map'));
			}
		}				
	}
	
	function pegasaas_clear_page_cache() {
		global $pegasaas;
		
		
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			if ($_POST['resource_id'] == "") {
				print json_encode(array("status" => 0, "message" => 'Error: Blank Resource ID'));
			} else {
				$this->clear_page_cache($_POST['resource_id'], true);
			}

		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response
	}
	

	function pegasaas_build_page_cache() {
		global $pegasaas;
		
		
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			if ($_POST['resource_id'] == "") {
				print json_encode(array("status" => 0, "message" => 'Error: Blank Resource ID'));
			} else {
				$resource_id = $_POST['resource_id'];
				
				$pegasaas->utils->touch_url($resource_id);
				print json_encode(array("status" => 1));
			}

		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response
	}	
	

	
	
	function pegasaas_clear_js_cache() {
		global $pegasaas;
		
		// need to get the post id, and clear the cache
		
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			if ($_POST['resource_id'] == "") {
				print json_encode(array("status" => 0, "message" => 'Error: Blank Resource ID'));
			} else {
				if ($pegasaas->utils->semaphore("pegasaas_deferred_js")) {				
					$resource_id = $_POST['resource_id'];
					$deferred_js_records 	= get_option('pegasaas_deferred_js', array());
					unset($deferred_js_records[$resource_id]);
				
					update_option("pegasaas_deferred_js", $deferred_js_records);
				
					$pegasaas->utils->delete_object_meta($resource_id, "deferred_js");	
	
					print json_encode(array("status" => 1));
					$pegasaas->utils->release_semaphore("pegasaas_deferred_js");
				} else {
					print json_encode(array("status" => 0, "message" => 'Error: Semaphore Lock - pegasaas_deferred_js'));
				}
			}

		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response
	}
	
	

	function pegasaas_clear_css_cache() {
		global $pegasaas;
		

			
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			if ($_POST['resource_id'] == "") {
				print json_encode(array("status" => 0, "message" => 'Error: Blank Resource ID'));
			} else {
				if ($pegasaas->utils->semaphore("pegasaas_critical_css")) {
					if ($pegasaas->utils->semaphore("pegasaas_pending_critical_css_request")) {
						$critical_css = get_option('pegasaas_critical_css', array());
						unset($critical_css["{$_POST['resource_id']}"]);
						update_option("pegasaas_critical_css", $critical_css);

						$existing_requests = get_option("pegasaas_pending_critical_css_request", array());
						unset($existing_requests["{$_POST['resource_id']}"]);
						update_option("pegasaas_pending_critical_css_request", $existing_requests);				

						$pegasaas->utils->delete_object_meta($_POST['resource_id'], "critical_css");

						print json_encode(array("status" => 1));
						$pegasaas->utils->release_semaphore("pegasaas_pending_critical_css_request");
					} else {
						print json_encode(array("status" => 0, "message" => 'Error: Semaphore Lock - pegasaas_pending_critical_css_request'));
					}
					$pegasaas->utils->release_semaphore("pegasaas_critical_css");
				} else {
					print json_encode(array("status" => 0, "message" => 'Error: Semaphore Lock - pegasaas_critical_css'));
				}
			}

		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response
	}	
	
	
}
?>