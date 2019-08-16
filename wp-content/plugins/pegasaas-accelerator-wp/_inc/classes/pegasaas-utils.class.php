<?php
class PegasaasUtils {
	var $data_cache = array();
	var $http_auth_blocking = array();
	
	function __construct() {
	
	}
	
    /**
     * Generate a random string that is typically used to define a name for
     * the instance, which is used when logging information.
     *
     * @param integer $length -- length of the return variable
     *
     * @return string Alpha-numeric string, with the length of the $length variable
     */	
	function generate_random_string($length = 16) {
		$characters = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
		$charactersLength = strlen($characters);
		$randomString = '';
		for ($i = 0; $i < $length; $i++) {
			$randomString .= $characters[rand(0, $charactersLength - 1)];
		}
		return $randomString;
	}
	
	function strip_wprocket_critical_css($buffer) {
		$pattern = '/<style id="rocket-critical-css">.*?<\/style>/s';
		$buffer = preg_replace($pattern, "<!-- wp rocket critical css stripped -->\n", $buffer);
		
		return $buffer;
	}

	
	function strip_url_port($url) { 
		$url_parts = parse_url($url);
		unset($url_parts['port']);

		
		$portless = $url_parts['scheme']."://".$url_parts['host'].@$url_parts['path'];

		if (isset($url_parts['query'])) {
			$portless .= "?".$url_parts['query'];
		}
		
		return $portless;
	}

	function get_server_address_via_api() {
		$ip_via_remote_endpoint = get_option("pegasaas_server_ip_via_remote_endpoint");
		
		if ($ip_via_remote_endpoint != NULL) {
			return $ip_via_remote_endpoint;
		} else {
			$response = wp_remote_request(PEGASAAS_REMOTE_IP_TEST_ENDPOINT);
		
			if (is_a($response, "WP_Error")) {
					$ip_via_remote_endpoint = $_SERVER["REMOTE_ADDR"]; 
			} else {
					$http_response = $response['http_response'];
					if ($http_response) { 
						$ip_via_remote_endpoint =  $http_response->get_data();
					}
			}
			
			if (!filter_var($ip_via_remote_endpoint, FILTER_VALIDATE_IP)) {
    			$ip_via_remote_endpoint = $_SERVER["REMOTE_ADDR"];
			} 
			update_option("pegasaas_server_ip_via_remote_endpoint", $ip_via_remote_endpoint);
			return $ip_via_remote_endpoint;
		}
		
	}
	
	function get_http_auth_special_instructions() {
		global $pegasaas; 
		
		$instructions = "# PEGASAAS ACCELERATOR WP: ALLOW API ACCESS START\n";
		$instructions.= "Order allow,deny\n";
		
		foreach ($pegasaas->api->get_api_ips() as $ip) { 
			$instructions .= "Allow from {$ip}\n"; 
		}
		// add server IP address
		$instructions .= "# allow the server to access the website\n";
		$server_address = $_SERVER['SERVER_ADDR'];
		$server_address_2 = $this->get_server_address_via_api();
		
		if ($server_address != "") {
			$instructions .= "Allow from {$server_address}\n";
		}
		if ($server_address != $server_address_2 && $server_address_2 != "") {
			$instructions .= "Allow from {$server_address_2}\n";
		}
		

		$instructions .= "Satisfy any\n";
		$instructions .= "# PEGASAAS ACCELERATOR WP: ALLOW API ACCESS END\n\n";
		
		return $instructions;
		
	}
	
	function add_http_auth_instructions() {
		global $pegasaas;
		
		if ($this->http_auth_active_and_blocking($force_check = true)) { 
			
			if ($this->http_auth_blocking['global'] == 1) {
				$htaccess_file_location = $pegasaas->get_home_path().".htaccess";

				// get the file contents
				$htaccess_file = file($htaccess_file_location);
				$htaccess_file = implode("", $htaccess_file);
				$htaccess_original = $htaccess_file;

				// strip out any of our existing instructions
				$htaccess_file = preg_replace("/(# PEGASAAS ACCELERATOR WP: SPECIAL INSTRUCTIONS START)(.*)# PEGASAAS ACCELERATOR WP: SPECIAL INSTRUCTIONS END\n\n/si", "", $htaccess_file);
				$htaccess_file = preg_replace("/(# PEGASAAS ACCELERATOR WP: ALLOW API ACCESS START)(.*)# PEGASAAS ACCELERATOR WP: ALLOW API ACCESS END\n\n/si", "", $htaccess_file);

				if (stristr($htaccess_file, "require valid-user")) {
					// attempt to add just after the "require valid user" line
					$htaccess_file = trim(preg_replace("/(require valid-user)/i", "$1\n".$this->get_http_auth_special_instructions(), $htaccess_file));
				} else {
					// otherwise prepend them to the htaccess file
					$htaccess_file = $this->get_http_auth_special_instructions().$htaccess_file;
				}
				//print "attempting to write $htaccess_file";
				// copy to a test folder
				if ($this->is_htaccess_safe($htaccess_file, "API ACCESS for / (adding)")) {
					$this->write_file($htaccess_file_location.'--backup', $htaccess_original);
					$this->write_file($htaccess_file_location, $htaccess_file);
				}

				
			} else {
				$wp_admin_htaccess_file_location = $pegasaas->get_home_path()."wp-admin/.htaccess";

				// get the file contents
				$htaccess_file = file($wp_admin_htaccess_file_location);
				$htaccess_file = implode("", $htaccess_file);
				$htaccess_original = $htaccess_file;

				// strip out any of our existing instructions
				$htaccess_file = preg_replace("/(# PEGASAAS ACCELERATOR WP: SPECIAL INSTRUCTIONS START)(.*)# PEGASAAS ACCELERATOR WP: SPECIAL INSTRUCTIONS END\n/si", "", $htaccess_file);
				$htaccess_file = preg_replace("/(# PEGASAAS ACCELERATOR WP: ALLOW API ACCESS START)(.*)# PEGASAAS ACCELERATOR WP: ALLOW API ACCESS END\n/si", "", $htaccess_file);

				if (stristr($htaccess_file, "require valid-user")) {
					// attempt to add just after the "require valid user" line
					$htaccess_file = trim(preg_replace("/(require valid-user)/i", "$1\n".$this->get_http_auth_special_instructions(), $htaccess_file));
				} else {
					// otherwise prepend them to the htaccess file
					$htaccess_file = $this->get_http_auth_special_instructions().$htaccess_file;
				}

				// copy to a test folder
				if ($this->is_htaccess_safe($htaccess_file, "API ACCESS for /wp-admin/ (adding)")) {
					$this->write_file($wp_admin_htaccess_file_location.'--backup', $htaccess_original);
					$this->write_file($wp_admin_htaccess_file_location, $htaccess_file);
				} 

			}
			// re-check the status
			$this->http_auth_active_and_blocking($force_check = true);
			
		} 
		
	}
	
	function http_auth_active_and_blocking($force_check = false) {
		global $pegasaas;
		if (sizeof($this->http_auth_blocking) > 0 && !$force_check) {
			$blocking = $this->http_auth_blocking;
		} else {
			$blocking = array("global" => 0, "admin" => 0);
			

			$blocking['global'] = $pegasaas->api->test_http_auth($pegasaas->get_home_url()."/license.txt", $force_check);
			if ($blocking['global'] == 0) {
				$blocking['admin'] = $pegasaas->api->test_http_auth(PEGASAAS_ACCELERATOR_URL."assets/css/admin.css", $force_check);
			}
			$this->http_auth_blocking = $blocking;
		}
		
		return ($blocking['admin'] == 1 || $blocking['global'] == 1);
		

	}
	function wordfence_active_and_blocking() {
		global $pegasaas;
	
		if (class_exists('wfConfig')) {
			$ip_list = $pegasaas->api->get_api_ips();
			
			foreach ($ip_list as $ip) {
				
				if (!strstr(wfConfig::get('whitelisted'), $ip)) {
					
					return true;
				}
			
			}
			
		}
		
		return false;
		
	}
	function is_valid_url($url) {
		
		return filter_var($url, FILTER_VALIDATE_URL);
		
	}	
	
	function get_content_folder_path() {
		// old < 1.12.9 
		//$content_folder = str_replace(home_url("", "https"), "", content_url());
		//$content_folder = str_replace(home_url("", "http"), "", $content_folder);
		
		// old < 2.3.4
		//$content_folder = str_replace("https://".$_SERVER['HTTP_HOST'], "", content_url());
		//$content_folder = str_replace("http://".$_SERVER['HTTP_HOST'], "", $content_folder);

		// new
		$url_parts = parse_url(content_url());
		$content_folder = @$url_parts['path'];
	
		
		return $content_folder;
	}
	
   /**
     * Return true/false if it is determined that this script
     * is running on a SiteGround web hosting evironment.
     *
     * @return boolean
     */		
	function is_siteground_server() {
		// this function may be disabled on some systems, which is why we suppress errors with the @
		if (function_exists('posix_uname')) {
			$server_information = @posix_uname();

			if (is_array($server_information)) {
				if (strstr($server_information['nodename'], "siteground")) {
					return true;
				}
			}
		}
		return false;
	}
	
	function is_kinsta_server() {
		return (isset($_SERVER['HTTP_X_KINSTA_EDGE_INCOMINGIP']) && $_SERVER['HTTP_X_KINSTA_EDGE_INCOMINGIP'] != "");

	}	
	
	function is_windows_iis() {
		return (strpos( $_SERVER['SERVER_SOFTWARE'], 'Microsoft-IIS') !== false);
	}
	
	function nginx_404_handling() {
		$nginx_404_handling = get_option("pegasaas_nginx_404_handling", -1);

		if ($nginx_404_handling == -1) {
			$verify_peer = get_option("pegasaas_accelerator_curl_ssl_verify", 0) == 1;
			$args['ssl_verify'] = $verify_peer;
			$args['method'] = "GET";
			$args['timeout'] = 10;
			$args['blocking'] = true;


			$response = wp_remote_request(get_home_url()."/wp-content/test-for-nginx-404.css", $args);

			if (is_a($response, "WP_Error")) {
				$error = $response->get_error_message();


			} else {
				$http_response = $response['http_response'];
				$response =  $http_response->get_data();
				$response_obj = $http_response->get_response_object();
				$httpcode = $response_obj->status_code;
			}


			if ($httpcode == 404 && (strstr($response, "nginx") || strstr($_SERVER['SERVER_SOFTWARE'], "nginx"))) {
				update_option("pegasaas_nginx_404_handling", true);
				return true;
			} else {
				update_option("pegasaas_nginx_404_handling", false);
				return false;
			}
		} else {
			return $nginx_404_handling;
		}
	}
	
	
	function get_object_meta($object_path, $meta_type, $cache = false) {
		global $pegasaas;
		
		
		if ($meta_type == "accelerator_overrides") {
			if ($cache && $this->data_cache["accelerator_overrides"]["{$object_path}"]) {
				return $this->data_cache["accelerator_overrides"]["{$object_path}"];
			}			
			
			// attempt to fetch a record from the new database table
			$record = $pegasaas->db->get_single_record("pegasaas_page_config", array("resource_id" => $object_path));
			$value = $record->settings;
			
			// if we got a record, then return the value
			if ($value != "") {
				if ($cache) {
					$this->data_cache["accelerator_overrides"]["{$object_path}"] = json_decode($value, true);
				}
				return json_decode($value, true);
			}
			// otherwise, attempt to see if there is data in the wp_options table
		} else if ($meta_type == "cached_html") {
			
			// attempt to fetch a record from the new database table
			$record = $pegasaas->db->get_single_record("pegasaas_page_cache", array("resource_id" => $object_path));
			$value = $record->data;
			
			// if we got a record, then return the value
			if ($value != "") {
				return json_decode($value, true);
			}
			
			// otherwise, attempt to see if there is data in the wp_options table
		} 
		
		$field_name = "pegasaas_{$meta_type}_{$object_path}";
		//print "field name: {$field_name}\n";
		return get_option($field_name, array());
	}
	
	function update_object_meta($object_path, $meta_type, $meta_data) {
		global $pegasaas;
		$field_name = "pegasaas_{$meta_type}_{$object_path}";
		
		
		if ($meta_type == "accelerator_overrides") {
			$data = json_encode($meta_data);
			$pegasaas->db->update_record("pegasaas_page_config", array("resource_id" => $object_path, "settings" => $data));
			delete_option($field_name); // remove the old native option
		} else if ($meta_type == "cached_html") {
			$data = json_encode($meta_data);
			$pegasaas->db->update_record("pegasaas_page_cache", array("resource_id" => $object_path, "data" => $data));
			delete_option($field_name); // remove the old native option
			
		} else {
			$field_name = "pegasaas_{$meta_type}_{$object_path}";
			// set autoload to 'no' (false) Feb 7, 2019, to reduce memory overhead
			// may cause execution time, although nothing significant found when benchmarking
			update_option($field_name, $meta_data, false);
		}
	}

	
	function get_accelerated_posts_count($post_type = "") {
		global $pegasaas;
		$count = 0;
		$all_pages_and_posts = $this->get_all_pages_and_posts();
		foreach ($all_pages_and_posts as $post) {
			if ($post->post_type == $post_type && $post->accelerated) {
				$count++;
			}
		}
		return $count;
	}
	
	function get_post_type_object($post_type) {
		global $wpdb;
		$sql = "SELECT MAX(ID) as ID, post_type, post_name FROM {$wpdb->posts} WHERE post_type='$post_type' AND post_status = 'publish' ORDER BY post_date DESC LIMIT 1";
		$row = $wpdb->get_results($sql);	
	
		return $row[0];
	}
	
	function get_wp_location() {
		$url_parts = parse_url(get_site_url());
		//unset($url_parts['port']);
		return @$url_parts['path'];

		/*
		$portless = $url_parts['scheme']."://".$url_parts['host'].$url_parts['path'];

		$location = str_replace(array("https://", "http://"), array("",""), get_site_url());
		$location = str_replace($_SERVER['HTTP_HOST'], "", $location);
		list( $location ) = explode( '?', $location );
		return $location;  
		*/
	}
	
	
    /**
     * Gets the folder/directory that the website is loaded in, relative to
     * the domain name
     *
     * @return string A string containing the path to the home folder, relative to the root, without any trailing slash
     */	
	function get_home_location() {
		global $pegasaas;
		$url_parts = parse_url($pegasaas->get_home_url());
		//unset($url_parts['port']);
		return @$url_parts['path'];
		
		
		$location = str_replace(array("https://", "http://"), array("",""), $pegasaas->get_home_url());
		list( $location ) = explode( '?', $location );
		
		$location = rtrim($location, "/");
		
		$location = str_replace($_SERVER['HTTP_HOST'], "", $location);

		return $location;  		
		
	}
	
	
	function is_htaccess_safe($htaccess_instructions, $section = "") {
		global $pegasaas;
		$passed = false;

	
		$test_location = PEGASAAS_ACCELERATOR_DIR."htaccess-test/";
		if (!is_dir($test_location)) {
			$pegasaas->cache->mkdirtree($test_location, 0755, true);
		}
	
		//$htaccess_instructions = "f\n".$htaccess_instructions;
		// write a test file
		$this->write_file($test_location."index.html", "PASSED");

		// write the .htaccess
		
		$this->write_file($test_location.".htaccess", $htaccess_instructions);

		$response = wp_remote_request(PEGASAAS_ACCELERATOR_URL."htaccess-test/");
		
		// test for error
		if (is_a($response, "WP_Error")) {
			
			$passed = false;
			$pegasaas->utils->log("htaccess Test ({$section}): have a WP_Error -- ".$response->get_error_message() , "critical");
			$pegasaas->api->notify_of_bad_htaccess($htaccess_instructions);
		
		} else {
			$http_response = $response['http_response'];
			$response_obj = $http_response->get_response_object();
			$httpcode = $response_obj->status_code;
			$pegasaas->utils->log("htaccess Test ({$section}): $httpcode", "critical");
			
			if ($httpcode == 200 || $httpcode == 201  || $httpcode == 401) {
				$passed = true;
			} else {
				$pegasaas->api->notify_of_bad_htaccess($htaccess_instructions);

			}
		
		
		}	
	
		
		return $passed;

		
	}
	
	function permalinks_active() { 
		global $pegasaas;
		
		global $wp_rewrite;
		
		
		if ( get_option('permalink_structure') ) {
			$permalink_structure = get_option('permalink_structure');
			
			// bypass the .htaccess check if the server is informing us that it is nginx.
			// note: this may be an nginx server which proxies requests to an Apache server, in which case
			// we may need to test for the existance of an .htaccess file, in the future, however for now this test should resolve
			// the majority of issues with ngnix systems failing this step.
			if (strstr($_SERVER['SERVER_SOFTWARE'], "nginx")) {
				return true;
			}
			
			if ($pegasaas->utils->is_kinsta_server()) {
				return true;
			}
			if ($pegasaas->utils->is_windows_iis()) {
				return true;
			}
			
			$htaccess_file_location = $pegasaas->get_home_path().".htaccess";
		
			
			
			$exists = file_exists($htaccess_file_location);
			
			// attempt to create it
			if (!$exists) {
			
				
				//$wp_rewrite->set_permalink_structure( $permalink_structure );
				flush_rewrite_rules();
				
				if ($pegasaas->settings['status'] == 1) {
					$pegasaas->set_gzip($pegasaas->settings['settings']['gzip_compression']['status']);
					$pegasaas->set_browser_caching($pegasaas->settings['settings']['browser_caching']['status']);
					$pegasaas->set_benchmarker($pegasaas->settings['status']);
					$pegasaas->set_caching($pegasaas->settings['settings']['page_caching']['status']);					
				}
				
			}
			$exists = file_exists($htaccess_file_location);
			
			
			return $exists;
		} else {
			return false;
		}
	}
	
	function get_http_host() {
		$host = explode(":", $_SERVER['HTTP_HOST']);
		return $host[0];
	}
	function get_http_host_alt() {
		$home = content_url();
		$home_data = parse_url($home);
		
		return $home_data['host'];
	}
	
	function get_permalink() {		
		
		
		$request_uri = $_SERVER['REQUEST_URI'];
		
		// convert to hex otherwise the parse_url will result in null
		$request_uri = str_replace(":", "%3A", $request_uri); 
		
		// parse the url so we can grab the path portion only
		$request_data = parse_url($request_uri);
		
		// convert url_encoded characters to native characters
		// this is required in order to have a resource_id that can be mapped
		// on the file system
		$req_uri = urldecode(@$request_data['path']);
		
		if ($req_uri == "") {
			$req_uri = "/";
		}
	
		return $req_uri;
	}

	
	function get_site_path() {
		$home 		= set_url_scheme( get_option( 'home' ), 'http' );
	    $siteurl 	= set_url_scheme( get_option( 'siteurl' ), 'http' );

		return str_replace($home, "", $siteurl);
	}	

	function strip_domain($url) {
		$path = str_replace( set_url_scheme( get_option( 'home' ), 'http' ), "", $url);
		$path = str_replace( set_url_scheme( get_option( 'home' ), 'https' ), "", $path);
		return $path;
		
	}
	
	function log_local_asset($original_file_name, $optimized_file_name, $status = 0) {
		global $pegasaas;
		
		$original_file_name = $this->strip_domain($original_file_name);
		$optimized_file_name = $this->strip_domain($optimized_file_name);
		
		$original_file_size = filesize($pegasaas->get_home_path().ltrim($original_file_name, '/'));
	
		$optimized_file_size = filesize($pegasaas->get_home_path().ltrim($optimized_file_name, '/'));
		
		
		$asset_type_image = array("jpg", "jpeg", "png", "tiff", "svg", "ico", "gif");
		$asset_type_stylesheet   = array("css");
		$asset_type_font  = array("woff", "woff2", "eot", "ttf");
		$asset_type_script = array("js");
		
		$existing_record = $pegasaas->db->get_single_record("pegasaas_static_asset", array("original_file_name" => $original_file_name));
	
		$file_extension = $pegasaas->get_file_extension($original_file_name);
		
		if (in_array($file_extension, $asset_type_image)) {
			$asset_type = "image";
		} else if (in_array($file_extension, $asset_type_stylesheet)) {
			$asset_type = "stylesheet";
		} else if (in_array($file_extension, $asset_type_font)) {
			$asset_type = "font";
		} else if (in_array($file_extension, $asset_type_script)) {
			$asset_type = "script";
		} else {
			$asset_type = "misc";
		}
		
		
		$fields = array("original_file_name" => $original_file_name, 
						
						"optimized_file_name" => $optimized_file_name, 
						"asset_type" => $asset_type, 
						"when_created" => date("Y-m-d H:i:s"), 
						"original_file_size" => $original_file_size, 
						"optimized_file_size" => $optimized_file_size, 
						"status" => $status );
		//var_dump($existing_record);
		if ($existing_record->asset_id != "") {
			$fields['asset_id'] = $existing_record->asset_id;
		} 
		$pegasaas->db->update_record("pegasaas_static_asset", $fields);
		
	}
	
	function get_file($file, &$response_code = "") {
		if (strpos($file, "//") === 0) {
			if ($_SERVER['HTTPS'] == "on") {
				$file = "https:".$file;
			} else {
				$file = "http:".$file;	
			}	
		} else if (strpos($file, "/") === 0) {
			$file 	= $_SERVER['DOCUMENT_ROOT'].$file;
			$is_local_file = true;
		} else if (strpos($file, "http://") === false && strpos($file, "https://") === false) {
			// first condition the url to map back any ../ references
			$filePath = ltrim($file, "/");
			$filePath = explode("?", $filePath);
			$filePath = $filePath[0];
			$filePathPieces = explode("/", $filePath);
			$fPathBreak = false;
			$fPathCount = 0;
			foreach ($filePathPieces as $fPath) {
				if ($fPathBreak) {
					break;
				}
				if ($fPath == "..") {
					$fPathCount++;
				  
				} else {
					$fPathBreak = true;
				}
			}
			$file = str_replace("../", "", $file);
			
			// determine path to file
			$folderPath = explode("/", $_SERVER['REQUEST_URI']);
			array_pop($folderPath);
			$folderPath = implode("/", $folderPath);
			$folderPath = explode("?", $folderPath);
			$folderPath = ltrim($folderPath[0], "/");
			$folderPathPieces = explode("/", $folderPath);
			$folderDepth = count($folderPathPieces);
			$folderPrepend = $_SERVER['DOCUMENT_ROOT']."/";
			for ($depth = 0; $depth + $fPathCount < $folderDepth; $depth++) {
				if ($folderPathPieces["$depth"] != "") { 
					$folderPrepend .= $folderPathPieces["$depth"]."/";
				}
			}		
			$file = $folderPrepend.$file;  
			$is_local_file = true;
		}

		if ($is_local_file && file_get_contents(__FILE__)) {

			$output = @file_get_contents($file);
			
		} else if (file_get_contents(__FILE__) && ini_get('allow_url_fopen') && false) {


			$output = @file_get_contents($file);
			
		} else {
	
			$args = array();
			$verify_peer = get_option("pegasaas_accelerator_curl_ssl_verify", 0) == 1;
			$args['ssl_verify'] = $verify_peer;
			$args['method'] = "GET";
	
			
			if (isset($_GET['test-args']) && $_GET['test-args'] == 1) {
				print "<pre>";
				var_dump($args);
				print "</pre>";
				exit;
			}
			$response = wp_remote_request($file, $args);
		
			if (is_a($response, "WP_Error")) {
				$error = $response->get_error_message();
				print "got an error: {$error}";
				
				$response_code = -1;
				return "";
			} else {
				$http_response 	= $response['http_response'];

				$response 		=  $http_response->get_data();
				
				$response_obj 	= $http_response->get_response_object();
				$httpcode 		= $response_obj->status_code;
				$headers 		= $response_obj->headers;
				if ($headers['x-pegasaas-error-code'] != "") {
					$response_code = $headers['x-pegasaas-error-code'];
				} else {
					$response_code = $httpcode;
				}
			}
			$output = $response;
	
			if ($httpcode == 404 || $httpcode == 403 || $httpcode == 500) {
			  //	$output = "";  // disabled this April 1, 2019 
			}

		}
		
		return $output;
	}
	
	
	
	// method to get a file contents if the server does not allow_url_fopen by using curl instead
	function get_file_contents($file) {
		global $pegasaas;
		

		if (strpos($file, "//") === 0) {
			if ($_SERVER[HTTPS] == "on") {
				$file = "https:".$file;
			} else {
				$file = "http:".$file;	
			}	
		} else if (strpos($file, "/") === 0) {
			$file 	= $_SERVER['DOCUMENT_ROOT'].$file;
			$is_local_file = true;
		} else if (strpos($file, "http://") === false && strpos($file, "https://") === false) {
			// first condition the url to map back any ../ references
			$filePath = ltrim($file, "/");
			$filePath = explode("?", $filePath);
			$filePath = $filePath[0];
			$filePathPieces = explode("/", $filePath);
			$fPathBreak = false;
			$fPathCount = 0;
			foreach ($filePathPieces as $fPath) {
				if ($fPathBreak) {
					break;
				}
				if ($fPath == "..") {
					$fPathCount++;
				  
				} else {
					$fPathBreak = true;
				}
			}
			$file = str_replace("../", "", $file);
			
			// determine path to file
			$folderPath = explode("/", $_SERVER['REQUEST_URI']);
			array_pop($folderPath);
			$folderPath = implode("/", $folderPath);
			$folderPath = explode("?", $folderPath);
			$folderPath = ltrim($folderPath[0], "/");
			$folderPathPieces = explode("/", $folderPath);
			$folderDepth = count($folderPathPieces);
			$folderPrepend = $_SERVER['DOCUMENT_ROOT']."/";
			for ($depth = 0; $depth + $fPathCount < $folderDepth; $depth++) {
				if ($folderPathPieces["$depth"] != "") { 
					$folderPrepend .= $folderPathPieces["$depth"]."/";
				}
			}		
			$file = $folderPrepend.$file;  
			$is_local_file = true;
		}

		if ($is_local_file && file_get_contents(__FILE__)) {
			$output = @file_get_contents($file);
			if ($output == "") {
				$output = "/* '$file' Not Found */";
			}
		} else if (file_get_contents(__FILE__) && ini_get('allow_url_fopen') && false) {


			$output = @file_get_contents($file);
			
			if ($output == "") {
				$output = "/* '$file' Not Found */";
			} else {
				$output = "/* via fopen */ ".$output;

			}
		} else {
			$args = array();
			$verify_peer = get_option("pegasaas_accelerator_curl_ssl_verify", 0) == 1;
			$args['ssl_verify'] = $verify_peer;
			$args['method'] = "GET";
			$args['timeout'] = 10;
	

			$response = wp_remote_request($file, $args);
		
			if (is_a($response, "WP_Error")) {
				$error = $response->get_error_message();
				$output = "";
			} else {
				$http_response = $response['http_response'];
				$output =  $http_response->get_data();
				$response_obj = $http_response->get_response_object();
				$httpcode = $response->status_code;
			}
			
		
			
			if ($httpcode == 404 || $httpcode == 403 || $httpcode == 500) {
				$output = "";
			}
			
			$output =	"/* file: $file */\n"."/* via wp_remote_request */ ".$output;

		}

		if (strstr($output, 'var ThriveApp={}')) {
		
			$output .= "function pegasaas_all_styles_loaded() {
			var stylesheets_loaded = true;
				jQuery('link[rel=stylesheet][title=pegasaas-deferred-css]').each(function (i, ele) {
 					if (jQuery(this).attr('data-loaded') != 'loaded') {
						stylesheets_loaded = false;
					}
 				});
				return stylesheets_loaded;
			}
			
			ThriveApp.grid_layout_original=ThriveApp.grid_layout;
			ThriveApp.grid_layout=function(a,b){
				if (pegasaas_all_styles_loaded()) {  
					setTimeout('ThriveApp.grid_layout_original(\"'+a+'\",\"'+b+'\")', 1000 );
				} else {
					setTimeout('ThriveApp.grid_layout(\"'+a+'\",\"'+b+'\")', 1000 );

				}
			
			};\n";
		}		
		
		
		$output = "try {\n {$output} \n} catch (err) { console.log('Caught error: ' + err); }";
	
		return $output;		
	}	
	
	
	function strip_query_string($url) {
		if (strstr($url, "?")) {
			$url = substr($url, 0, strrpos($url, "?"));
		}
		return $url;
	}
	
	function map_resource_path($file, $web_root = false) {
		// first condition the url to map back any ../ references
		$filePath = ltrim($file, "/");
		$filePath = explode("?", $filePath);
		$filePath = $filePath[0];
		$filePathPieces = explode("/", $filePath);
		$fPathBreak = false;
		$fPathCount = 0;
		foreach ($filePathPieces as $fPath) {
			if ($fPathBreak) {
				break;
			}
			if ($fPath == "..") {
				$fPathCount++;
		  
			} else {
				$fPathBreak = true;
			}
		}
		
		$file = str_replace("../", "", $file);
		
		// determine path to file
		$folderPath = explode("/", $_SERVER['REQUEST_URI']);
		array_pop($folderPath);
			 
		$folderPath 		= implode("/", $folderPath);
		$folderPath 		= explode("?", $folderPath);
		$folderPath 		= ltrim($folderPath[0], "/");
		$folderPathPieces 	= explode("/", $folderPath);
		$folderDepth 		= count($folderPathPieces);  	
		$folderPrepend 		= $_SERVER['DOCUMENT_ROOT']."/";
		
		for ($depth = 0 ; $depth + $fPathCount < $folderDepth; $depth++) {
			if ($folderPathPieces["$depth"] != "") { 
				$folderPrepend .= $folderPathPieces["$depth"]."/";
			}
		}		
		
		$file = $folderPrepend.$file;  
		if ($web_root) {
			$file = str_replace($_SERVER['DOCUMENT_ROOT'], "", $file);
		}
		
		return $file;
	}
	
	function has_acceleration_enabled($resource_id, $is_cat = false) {
		global $pegasaas;
		
		if ($resource_id == "/" && (get_option("show_on_front") == "posts" || get_option("show_on_front") == "layout")) {
			return $pegasaas->settings['settings']['blog']['home_page_accelerated'] == 1;
		} else if ($is_cat) {
			return $pegasaas->settings['settings']['blog']['categories_accelerated'] == 1;
		}  else {
			$page_level_settings = $pegasaas->utils->get_object_meta($resource_id, "accelerator_overrides");
	
			if (isset($page_level_settings['accelerated']) && ($page_level_settings['accelerated'] === true || $page_level_settings['accelerated'] == 1)) {
				return true;	
			} else {
				return false;
			}
		}
		
	}
	
	function write_file($file_name, $contents) { 
		// obtain the write state, so that we can return it back if it was set to not writable
		$writable = is_writable($file_name);

		// if the file is not initially writable then attempt to change the permissions
		if (!$writable) {
			chmod($file_name, 0644);
		}
		
		$fp = fopen($file_name, "w+");
		if ($fp) {
			fwrite($fp, $contents);
			fclose($fp);
		}

		// if the file was not initially writable, then change the permissions back to not-writable
		if (!$writable) {
			chmod($file_name, 0444);
		}		
	}
	
	function get_object_id($id = NULL) {
		global $pegasaas;
		$pegasaas->utils->log("get object id id ({$id})", "caching");
		if ($id == NULL && $id != '0') {
			
			$location = $this->get_home_location();

			// get the permalink from the WP system
			$object_id = $this->get_permalink();
			$pegasaas->utils->log("object id is permalink ({$object_id})", "caching");

		
			// strip the protocol and domain so that all we are left with is the path to the file
			$object_id = str_replace($location, "", $object_id);

			return $object_id;
		} else if (strpos($id, "woocommerce_product_category__") !== false) {
			
			$id = str_replace("woocommerce_product_category__", "", $id);
			
			$category_link = get_category_link($id);
			$slug = str_replace($pegasaas->get_home_url('', 'https'), "", $category_link);
			$slug = str_replace($pegasaas->get_home_url('', 'http'), "", $slug);
			
			
			$object_id = urldecode($slug);
			
			return $object_id;		
		} else if (strpos($id, "category__") !== false) {
		
			$id = str_replace("category__", "", $id);
			
			$category_link = get_category_link($id);
			$slug = str_replace($pegasaas->get_home_url('', 'https'), "", $category_link);
			$slug = str_replace($pegasaas->get_home_url('', 'http'), "", $slug);
			
			
			$object_id = urldecode($slug);
			
			return $object_id;
			
		
		} else if (strpos($id, "woocommerce_product_tag__") !== false) {
			$id = str_replace("woocommerce_product_tag__", "", $id);
			
			$category_link = get_category_link($id);
			$slug = str_replace($pegasaas->get_home_url('', 'https'), "", $category_link);
			$slug = str_replace($pegasaas->get_home_url('', 'http'), "", $slug);
			
			
			$object_id = urldecode($slug);
			
			return $object_id;			
		} else {

			$permalink = get_permalink($id);
			$pegasaas->utils->log("object id is wp permalink ({$permalink})", "caching");

			$slug = str_replace($pegasaas->get_home_url('', 'https'), "", $permalink);
			$slug = str_replace($pegasaas->get_home_url('', 'http'), "", $slug);
			
			if ($slug == "") {
				$slug = "/";
			}
			$object_id = urldecode($slug);

			return $object_id;
		}
		
		return $this->get_permalink();
	}
	
	
	function delete_object_meta($object_path, $meta_type) {
		global $pegasaas;
		
		$field_name = "pegasaas_{$meta_type}_{$object_path}";
		
		if ($meta_type == "accelerator_overrides") {
			
			$pegasaas->db->delete("pegasaas_page_config", array("resource_id" => $object_path));
			delete_option($field_name); // remove the old native option
		
		} else if ($meta_type == "cached_html") {
			
			$pegasaas->db->delete("pegasaas_page_cache", array("resource_id" => $object_path));
			delete_option($field_name); // remove the old native option
			
		} else {		
		
			delete_option($field_name);		
		}
	}	
	
	function get_semaphore($var) {
		return get_option("pegasaas_semaphore_lock__{$var}", false);
	}
	
	
	function require_wp_include($include) {
	
		$site_path	= ltrim($this->get_site_path(), '/');
		if ($include == "" || $include == "pluggable") {
			// load the functions found in "pluggable.php" --- required for "is_user_logged_in()"
			if (file_exists($site_path."/wp-includes/pluggable.php")) {
				require_once($site_path."/wp-includes/pluggable.php");
			} else	if (file_exists("wp-includes/pluggable.php")) {
				require_once("wp-includes/pluggable.php");
			}
		} else if ($include == "rewrite") {
			if (file_exists($site_path."/wp-includes/rewrite.php")) {
				require_once($site_path."/wp-includes/rewrite.php");
			} else	if (file_exists("wp-includes/rewrite.php")) {
				require_once("wp-includes/rewrite.php");
			}	
		}
	}	
	
	function log($message, $subsystem = "") {
		global $pegasaas;
		
		
		$log_this = false; 
		if ($subsystem == "") {
			$log_this = true;
			$subsystem = "GLOBAL";
		} else if ($subsystem == "error") {
			$log_this = true;
			$subsystem = "ERROR";

		} else if ($subsystem == "critical") {
			$log_this = true;
			$subsystem = "CRITICAL";
			
		
		} else if (is_array($pegasaas->settings['settings']['logging']) && array_key_exists("log_{$subsystem}", $pegasaas->settings['settings']['logging']) && $pegasaas->settings['settings']['logging']["log_{$subsystem}"] == 1) {
			$log_this = true;
		} else {
			//$log_this = true;
			//$subsystem = $subsystem."-".$pegasaas->settings['settings']['logging']["log_{$subsystem}"];
		}
		
		if ($subsystem == "ERROR" || $subsystem == "CRITICAL" || (isset($pegasaas->settings['settings']['logging']['status']) && $pegasaas->settings['settings']['logging']['status'] == 1 && $log_this)) {
			$logfile 	= PEGASAAS_ACCELERATOR_DIR."/log.txt";
			$fp 		= fopen($logfile, "a+");
			$time 		= date("D M d Y H:i:");
			$seconds =  date("s");
			
			list($usec, $sec) = explode(" ", microtime());
			if ($seconds < 10) {
				$time .= "0";
			}
			$time .= number_format($seconds + $usec, 4, '.', '');

			$message 	= "[{$time} / {$pegasaas->instance} / {$_SERVER['REMOTE_ADDR']}] **{$subsystem}** {$message}\n";
			fwrite($fp, $message);
			fclose($fp);
		}
	}
	
	function reset_log_file() {
		$logfile = PEGASAAS_ACCELERATOR_DIR."/log.txt";
		@unlink($logfile);

		
	}
	
	function get_microtime() {
					list($usec, $sec) = explode(" ", microtime());
			$time = time() + $usec;
		return $time;
	}
	
	
	
	function semaphore($var, $ms = 5000) {
		if ($var == "testing_semaphore") {
			$debug = true;
			$start_time = time();
		}
		// do not allow sempahores locks to exist for longer than 10 seconds
		$semaphores = get_option("pegasaas_semaphores", array());
		if (array_key_exists($var, $semaphores)) {
			if (time() - $semaphores["$var"] > 10) {

				$this->release_semaphore($var);
			}
		}

			$debug_backtrace = debug_backtrace();
			$calling_file = explode("/", $debug_backtrace[0]['file']);
			$calling_file = array_pop($calling_file);
			$calling_function = $debug_backtrace[1]['function'];
			$calling_class = $debug_backtrace[1]['class'];
			$calling_line = $debug_backtrace[0]['line'];
			
			$debug_backtrace_string = "{$calling_file} ".($calling_class != "" ? $calling_class."->" : "")."{$calling_function}() line #{$calling_line}";
	
		
		
		$ms_interval 			= 500;
		$max_intervals 			= $ms / $ms_interval;
		
		$interval 				= 0;
		
		while($semaphore = get_option("pegasaas_semaphore_lock__{$var}", false) && $interval++ < $max_intervals) {
			usleep(5000); 
			if ($debug) {
				print "<pre class='admin'>encountered lock? for {$var}  -- ".$this->get_microtime()."</pre>";
			}
		}
		
		// if we reach the limit that of time requested to wait, then return a failure status
		if ($interval >= $max_intervals) {
			// quick fetch and set of existing semaphores, so we can release them if need be in the future
			$semaphores = get_option("pegasaas_semaphores", array());
			if (!array_key_exists($var, $semaphores)) {
				$semaphores["$var"] = time();
				update_option("pegasaas_semaphores", $semaphores, false);
			}
						if ($debug) {
				print "<pre class='admin'>encountered lock! for {$var} -- ".$this->get_microtime()."</pre>";
			}
			$this->log("Semaphore ($var) LOCK ENCOUNTERED by {$debug_backtrace_string}", "semaphores");
			return false;
		}
		
		// quick fetch and set of existing semaphores, so we can release them if need be in the future
		$semaphores = get_option("pegasaas_semaphores", array());
		$semaphores["$var"] = time();
		update_option("pegasaas_semaphores", $semaphores, false);
		
		$this->log("Semaphore ($var) LOCKED by {$debug_backtrace_string}", "semaphores");
					if ($debug) {
				print "<pre class='admin'>semaphore locked for {$var}</pre>";
			}
		// otherwise, we can will lock this sempahore
		update_option("pegasaas_semaphore_lock__{$var}", time(), false);
		return true;
	}
	
	
	function log_load_milestone($milestone) {
		if (isset($_GET['debug']) && $_GET['debug'] == "load") {
			$current_usage = (memory_get_peak_usage() / 1024 / 1024);
			$this->log("$milestone using ".$current_usage);
		}
		
	}
	
	function release_semaphore($var) {
		$debug_backtrace = debug_backtrace();
			$calling_file = explode("/", $debug_backtrace[0]['file']);
			$calling_file = array_pop($calling_file);
			$calling_function = $debug_backtrace[1]['function'];
			$calling_class = $debug_backtrace[1]['class'];
			$calling_line = $debug_backtrace[0]['line'];
			
			$debug_backtrace_string = "{$calling_file} ".($calling_class != "" ? $calling_class."->" : "")."{$calling_function}() line #{$calling_line}";
	
		$semaphores = get_option("pegasaas_semaphores", array());
		unset($semaphores["$var"]);
		if (array_key_exists($var, $semaphores)) {
			$this->log("Unsetting Semphore $var -- still existing in array", "semaphores");
		} else {
			$this->log("Unsetting Semphore $var -- cleared from array ".sizeof($semaphores), "semaphores");
		}
		
		update_option("pegasaas_semaphores", $semaphores, false);
		
		delete_option("pegasaas_semaphore_lock__{$var}");
		$this->log("Semaphore ($var) RELEASED by {$debug_backtrace_string}", "semaphores");
		return true;
	}
	
	
	function add_custom_cron_intervals($schedules) {
		// $schedules stores all recurrence schedules within WordPress
		$schedules['ten_minutes'] = array(
			'interval'	=> 600,	// Number of seconds, 600 in 10 minutes
			'display'	=> __('Once Every 10 Minutes', 'pegasaas-accelerator')
		);

		$schedules['five_minutes'] = array(
			'interval'	=> 300,	// Number of seconds, 300 in 5 minutes
			'display'	=> __('Once Every 5 Minutes', 'pegasaas-accelerator')
		);		
		$schedules['one_minute'] = array(
			'interval'	=> 60,	// Number of seconds, 60 in 1 minute
			'display'	=> __('Once Every Minutes', 'pegasaas-accelerator')
		);
		
		$schedules['weekly'] = array(
			'interval'	=> 604800,	
			'display'	=> __('Once Weekly', 'pegasaas-accelerator')
		);	
		
		$schedules['monthly'] = array(
			'interval'	=> 2635200,	
			'display'	=> __('Once per Month', 'pegasaas-accelerator')
		);			
		// Return our newly added schedule to be merged into the others
		return (array)$schedules; 		
		
	}
	function fetch_page_html($url) {
		$headers = array("user-agent" => 'Mozilla/5.0 (Windows; U; Windows NT 5.1; en-US; rv:1.8.1.13) Gecko/20080311 Firefox/2.0.0.13'); 

		// keep the timeout low -- if the system isn't responding until after, then we definitely should not be pushing the server to respond
		if ($url != "") {
			$args = array("headers" => $headers); // short timeout -- this allows this non-blocking request to quit early
			
			$output = wp_remote_request($url, $args);
			if (is_a($output, "WP_Error")) {

				$this->log("Fetch Page HTML Failed: {$url}", "caching");
				return "";
			} else {
				return $output['body'];
			}
		} else {
			return "";
		}
		
	}
	
	function https_http_inconsistency_exists() {
		return is_ssl() && strstr(get_option("home"), "http://") || is_ssl() && strstr(get_option("siteurl"), "http://") ;
	}
	
	function touch_url($url, $args = array(), $proxy_this_request = false) {
		global $pegasaas;
		$original_url 	= $url;
		$debug		 	= false;
		if ($debug) { $pegasaas->utils->console_log("In Touch_URL, before clear cache {$url}"); }
		
		if (!$this->execution_time_ok()) {
			//print "execution time not ok {$url}<br>";
			if ($debug) { $pegasaas->utils->console_log("In Touch_URL, Execution Time Too High -- Exiting Early"); }
			return false;
		}
		
		$pegasaas->cache->clear_cache($url);
		
		$post_fields = array();
		
		$location = $pegasaas->utils->get_wp_location();

		// force https (by using this method) even if site is using http.
		// the only way that this request could be https, is if a valid certificate exists.
		// we should then assume that the rest of the site can be viewed as ssl
		$url = $pegasaas->get_home_url().$url;
		
		
		if ($debug) { 
			list($usec, $sec) = explode(" ", microtime());
			$time = time() + $usec;

			$total_time = $time - $pegasaas->start_time;

			print "<script>console.log('{$pegasaas->instance} Pegasas Before touch of ($url): Server Build Time {$total_time}');</script>";
		}	

		$this->log("Attempting to touch (via non blocking): {$url}", "caching");

		if (!isset($args['headers'])) {
			$args['headers'] = array("user-agent" => 'Mozilla/5.0 (Windows; U; Windows NT 5.1; en-US; rv:1.8.1.13) Gecko/20080311 Firefox/2.0.0.13'); 
		}

		if (!isset($args['blocking'])) {
			$args['blocking'] = true;
		}
		
		if (!isset($args['method'])) {
			$args['method'] = "GET";
		}		

		if (!isset($args['sslverify'])) {
			$args['sslverify'] = false;
		}			
		
		if (!isset($args['timeout'])) {
			$args['timeout'] = 5;
		}	
		
		if ($proxy_this_request) {
			$args["method"] = "POST";
			$args["body"] = array("url" => $url);

			$url = "https://".PEGASAAS_ACCELERATOR_CACHE_SERVER."/proxy-hit/";

			$this->log("Attempting to touch via proxy: {$url}");
		}
		//$output = wp_remote_post($url, $args);
		if (!strstr($url, "?")) {
			$url .= "";
		}
		
		$output = wp_remote_request($url, $args);

		if (is_a($output, "WP_Error")) {

			$this->log("Touch Failed: {$url}", "caching");
		} else {

			$http_response = $output['http_response'];
			if ($http_response) { 
				$response = $http_response->get_response_object();
				if ($_GET['pegasaas_debug'] == "submit_scan_request") {
					var_dump($response->headers);
				}
				$response_url_data = parse_url($response->url);
				$requested_url_data = parse_url($url);
				
				$response_url_path = @$response_url_data['path'];
				$requested_url_path = @$requested_url_data['path'];
				
				//if ($response->redirects > 0 && $response->url != $url) {
				if ($response->redirects > 0 && $response_url_path != $requested_url_path) {
					$this->log("Detecting Redirect of $url to {$response->url}", "caching");
					// disable acceleration for this page

					//$this->log("Home Location: ".$this->get_home_location(), "caching");
					//$resource_id = str_replace($this->get_home_location(), "", $url);
					$this->log("Disabling Accelerator for {$original_url}", "caching");
					$pegasaas->disable_accelerator_for_page($original_url);
				}
			} else {
				$response = NULL;
			}
		}
			
		$this->log("Finished touch: {$url}", "caching");

		if ($debug) { 
			list($usec, $sec) = explode(" ", microtime());
			$time = time() + $usec;

			$total_time = $time - $pegasaas->start_time;

			print "<script>console.log('{$pegasaas->instance} Pegasas After touch of ($url): Server Build Time {$total_time}');</script>";
		}
					
		return $response;
	}

	function get_all_semaphore_locks() {
		$semaphores = array("accelerator_overrides",
							"auto_accelerate_pages",
							"pegasaas_accelerator_pagespeed_benchmark_score_requests",
							"pegasaas_accelerator_pagespeed_score_requests",
							"pegasaas_accelerator_pagespeed_score_request_tokens",
							"pegasaas_cache_map",
							"pegasaas_critical_css",
							"pegasaas_deferred_js",
							"pegasaas_process_pagespeed_benchmark_score_request",
							"pegasaas_process_pagespeed_score_request",
							"pegasaas_pending_critical_css_request",
							"submit_benchmark_requests",
							"submit_scan_requests"); 
		
		
		
		$locked_semaphores = get_option("pegasaas_semaphores", array());
		$semaphores = array_merge($semaphores, $locked_semaphores);
		
		foreach ($semaphores as $semaphore_name) {
			$locked = get_option("pegasaas_semaphore_lock__{$semaphore_name}", false);
			if ($locked) {
				$locked_semaphores[] = $semaphore_name;
			}
		}
		
		return $locked_semaphores;
	}

	
	function debug($debug, $output) {
		if ($debug) {
			print $output;
		}
	}
	
	
	
	function microtime_float() {
		list($usec, $sec) = explode(" ", microtime());
		return ((float)$usec + (float)$sec);
	}
	
	function check_curl_ssl($force_retest = false) {
		global $pegasaas;
		
		$curl_test = get_option("pegasaas_accelerator_curl_ssl_verify", -1);
		
		if ($curl_test == -1 || (isset($_GET['retest_curl_ssl']) && $_GET['retest_curl_ssl'] == 1) || $force_retest) {
			$error = 0;
			$ch = curl_init();
			curl_setopt($ch, CURLOPT_URL, PEGASAAS_API_KEY_SERVER); //setup request to website to check license key
			curl_setopt($ch, CURLOPT_URL, PEGASAAS_ACCELERATOR_URL."assets/css/admin.css");
			curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);			// return the response
			curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 2); 
			curl_setopt($ch, CURLOPT_TIMEOUT, 5);					//timeout in seconds
			$response = @curl_exec($ch);

			if ($_GET['pegasaas-curl-error-test']) {
				$error = $_GET['pegasaas-curl-error-test'];
				if (in_array($error, array(77,83,82,66,64,60,59,53,54,5,35,51)) ) {
					update_option("pegasaas_accelerator_curl_ssl_verify", 0);
				} else {
					update_option("pegasaas_accelerator_curl_ssl_verify", 1);
				}
				update_option("pegasaas_accelerator_last_curl_error", $error );
				
			} else	if (curl_error($ch)) {
				
				$error = curl_errno($ch);
				if (in_array($error, array(77,83,82,66,64,60,59,53,54,5,35,51)) ) {
					update_option("pegasaas_accelerator_curl_ssl_verify", 0);
				} else {
					update_option("pegasaas_accelerator_curl_ssl_verify", 1);
				}
				update_option("pegasaas_accelerator_last_curl_error", $error );
			} else {
				
				update_option("pegasaas_accelerator_curl_ssl_verify", 1);
				update_option("pegasaas_accelerator_last_curl_error", $error );
			}
			update_option("pegasaas_accelerator_last_curl_ssl_test", time() );

			
		} 
	
	
	}
	

	

		
	function has_bad_certificate() {
		$ssl_errors = array(77,83,82,66,64,60,59,53,54,5,35);
		if ($_SERVER['HTTPS'] == "on") {
			

			
			$last_cert_check = get_option("pegasaas_accelerator_last_curl_ssl_test", -1);
			if ($last_cert_check == -1 || time() - $last_cert_check > 86400 || isset($_GET['recheck-ssl']) ) {
				
				$this->check_curl_ssl(true);
			}
			
			$verify_peer 	 = get_option("pegasaas_accelerator_curl_ssl_verify");
			
			if (!$verify_peer && time() - $last_cert_check > 60) {
				$this->check_curl_ssl(true);
			}
			
			$has_good_certificate = get_option("pegasaas_accelerator_curl_ssl_verify");
			
			
			
			return !$has_good_certificate;
			
			
		} 
		return false;
	}	
	
	function check_curl_load_time() {
		global $pegasaas;
		
		$curl_test = get_option("pegasaas_accelerator_interface_load_time", -1);
		
		if ($curl_test == -1 || $_GET['retest_interface_load_time'] == 1) {
			
			$url = get_admin_url();
			print $url;
 
			$args = array();
			$verify_peer = get_option("pegasaas_accelerator_curl_ssl_verify", 0) == 1;
			$args['ssl_verify'] = $verify_peer;
			$args['method'] 	= "GET";
			$args['timeout'] 	= "15";
	
			$start = $pegasaas->microtime();
			$response = wp_remote_request($url, $args);
			$load_time = $pegasaas->microtime() - $start;
		
			if (is_a($response, "WP_Error")) {
				$error = $response->get_error_message();
				update_option("pegasaas_accelerator_interface_load_time", 15);
			} else {
				update_option("pegasaas_accelerator_interface_load_time", $load_time);

			}
			return $load_time;
		} else {
			return $curl_test;
		}
	
	}
	
	function strip_ignored_query_arguments($query_string) {
		global $pegasaas;
		if ($query_string == "NULL") {
			return $query_string;
		}
		$args = array();
		$default_args = array("utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "keyword");

		$ignored_query_arguments_str = $pegasaas->settings['settings']['dynamic_urls']['additional_args'];
		$ignored_query_arguments 	 = explode("\n", $ignored_query_arguments_str); 
		foreach ($ignored_query_arguments as $i => $value) {
			$value = trim($value);
			$ignored_query_arguments["$i"] = $value; 
		}
		
		foreach ($default_args as $arg) { 
			if ($pegasaas->settings['settings']['dynamic_urls']["{$arg}"] == 1) {
				$ignored_query_arguments[] = $arg;
			}
		}
			
		parse_str($query_string, $args);
		
		foreach ($args as $name => $value) {
			if (in_array($name, $ignored_query_arguments)) {
				unset($args["$name"]);
			}
		}
			
		return http_build_query($args);
		
		
	}
	
	
	
	function get_uri_args($request_uri = ""){
		if ($request_uri == "") {
			$request_uri = $_SERVER['REQUEST_URI'];
		}
		
		$data = explode("?", $request_uri);
		
		if (strlen($data[1]) == 0) {
			return "NULL";
		} else {
			return $data[1];
		}
		
		
	}

	
	function sort_page_types($a, $b) {
		if ($a == $b) { return 0; }
		
		if ($a == "page") { return -1; }
		if ($b == "page") { return 1; }
		
		if ($a == "post") { return -1; }
		if ($b == "post") { return 1; }
		
		return strcmp($a, $b);
	}	

	function sort_pages_home_page_first($a, $b) {
				
		if ($a->slug == "/") { return -1; }
		if ($b->slug == "/") { return 1;  }
		
		if ($a->post_type == $b->post_type) {
			return strcmp($a->slug, $b->slug);
		}
		if ($a->post_type == "page") { return -1; }
		if ($b->post_type == "page") { return 1; }
		
		if ($a->post_type == "post") { return -1; }
		if ($b->post_type == "post") { return 1; }	
		
		return strcmp($a->post_type, $b->post_type);
	}	
	
	function get_all_pages() {
		return $this->get_all_posts("page");
		
	}
	
	
	function get_all_posts($post_type = "post") {
		global $pegasaas;

		if ($post_type == "page") {
			$order = "ASC";
		} else {
			$order = "DESC"; 
		}	

		// get list of pages and posts
		$posts_array = get_posts(array(
			'posts_per_page'	=> 10000,
			'offset'			=> 0,
			'category'			=> '',
			'category_name'		=> '',
			'orderby'			=> 'date',
			'order'				=> $order,
			'include'			=> '',
			'exclude'			=> '',
			'meta_key'			=> '',
			'meta_value'		=> '',
			'post_type'			=> $post_type,
			'post_mime_type'	=> '',
			'post_parent'		=> '',
			'author'			=> '',
			'author_name'		=> '',
			'post_status'		=> 'publish',
			'suppress_filters'	=> true 
		));
		
		$accelerated_pages 	= get_option("pegasaas_accelerated_pages", array());

		foreach ($posts_array as $index => $object) {
			$object->post_content = "";
			
			if ($object->post_name != "/") {
				$permalink = get_permalink($object->ID);
				if (!strstr($permalink, $pegasaas->get_home_url())) {
					$permalink = $object->post_name;
				}
				$permalink = str_replace($pegasaas->get_home_url('', 'http'), "", $permalink);
				$permalink = str_replace($pegasaas->get_home_url('', 'https'), "", $permalink);
				
				$posts_array["$index"]->slug = $permalink;
			}
			
			$accelerated = 1;

			if ($object->post_type == "tribe_events") {
				$pid = $posts_array["$index"]->slug;
			
			} else {
				$pid = $posts_array["$index"]->slug;
			}
			
			
			
			if (!array_key_exists($pid, $accelerated_pages) && $accelerated_pages["{$pid}"] != 1){
				$accelerated = 0;	
	
			}
			$posts_array["$index"]->accelerated = $accelerated;
		}		
		return $posts_array;
		
	}
	
	function get_post_id_from_url($resource_id) {
		
	}
	
	function get_post_types($include_pegasaas_deferred_js = false) {
		$post_types = get_post_types(array("public" => true ));
		
		$debug = false;
		if ($debug) { 
		  print "<pre class='admin'>";
			var_dump($post_types);
			print "</pre>";
		}
		
		unset($post_types['attachment']);
		unset($post_types['elementor_library']);
		unset($post_types['tcb_symbol']);
		unset($post_types['tcb_lightbox']);
		unset($post_types['cms_block']);
		unset($post_types['woodmart_sidebar']);
		unset($post_types['woodmart_slide']);

		if (!$include_pegasaas_deferred_js) {
			unset($post_types['pegasaas-deferred-js']);
		}
	
		
		if (class_exists("Tribe__Main")) {
			$post_types["tribe_events"] = "tribe_events";
		}

		// sort post types
		uasort($post_types, array($this, 'sort_page_types'));
		
		return $post_types;
		
	}
	
	function get_site_composition() {
		
		$composition = array(						//Brandon Confirm
			'time_per_page'		=> 0,
			'summary'			=> array(
				'count'				=>0,
				'time_to_complete'	=>-1,
			),
		);
		$composition['post_types'] = array();
	
		$post_types = $this->get_post_types();
		$speed_factor = 2;
		
		$all_posts_array = array();
		$composition['time_per_page'] += $speed_factor ;
		
		foreach ($post_types as $post_type) {
			$count_posts = wp_count_posts($post_type, 'readable');
			$post_type_object = get_post_type_object($post_type); 
			$composition['post_types']["$post_type"]["name"] = $post_type_object->labels->name;
			$composition['post_types']["$post_type"]["count"] = $count_posts->publish;
			$composition['post_types']["$post_type"]["time_to_complete"] = ($speed_factor * $composition['post_types']["$post_type"]["count"]);
		
			$composition['summary']['count'] += $composition['post_types']["$post_type"]["count"];
			$composition['summary']['time_to_complete'] += $composition['post_types']["$post_type"]["time_to_complete"];
			
		}
		
	/*
		$post_types 		= $this->get_post_types();
		$category_objects 	= get_categories();
		
		$composition['post_types']["post_categories"]["name"] = "Post Category";
		$composition['post_types']["post_categories"]["count"] = sizeof($category_objects);
		$composition['post_types']["post_categories"]["time_to_complete"] = ($speed_factor * $composition['post_types']["post_category"]["count"]);
		
		

		foreach ($post_types as $post_type_id => $post_type) {
			$post_type = get_post_type_object($post_type_id);
			$post_type_name = $post_type_id."_category";
			
			if (sizeof($post_type->taxonomies) > 0) {
				$composition['post_types']["{$post_type_name}"]["name"] = $post_type_object->labels->name." Category";
				$composition['post_types']["{$post_type_name}"]["count"] = sizeof($post_type->taxonomies);
				$composition['post_types']["{$post_type_name}"]["time_to_complete"] = ($speed_factor * $composition['post_types']["post_categories"]["count"]);
			}
			
			
		}		

		$categories = $this->get_all_categories();
		
		$composition['summary']['count'] += sizeof($categories);
		$composition['summary']['time_to_complete'] += sizeof($categories);
*/
		
		
		return $composition;
		
	}
	function get_posts($args = array()) {
		global $wpdb;
		global $pegasaas;
		$debug = false;
		
		if ($debug) { 
			list($usec, $sec) = explode(" ", microtime());
			$time = time() + $usec;

			$total_time = $time - $pegasaas->start_time;

			print "<script>console.log('{$pegasaas->instance} Pegasas Before get all {$args['post_type']}: Server Build Time {$total_time}');</script>";
		}
			
		$post_table = $wpdb->prefix."posts";
		
		
		$query = "SELECT ID, post_title, post_name, post_type FROM {$post_table} WHERE post_type='{$args['post_type']}' AND post_status='{$args['post_status']}' ORDER BY `{$args['orderby']}` {$args['order']}";
		if ($args['limit'] != "") {
			$query .= " LIMIT {$args['limit']}";
		}
		//print $query; 
		$results = $wpdb->get_results($query);
		foreach ($results as $r => $result) {
			$permalink = get_permalink($result->ID);
			$permalink = str_replace($pegasaas->get_home_url('', 'http'), "", $permalink);
			$permalink = str_replace($pegasaas->get_home_url('', 'https'), "", $permalink);
			
			$results["{$r}"]->slug = $permalink;
		}
		
		if ($debug) {
			list($usec, $sec) = explode(" ", microtime());
			$time = time() + $usec;

			$total_time = $time - $pegasaas->start_time;

			print "<script>console.log('{$pegasaas->instance} Pegasas After get all {$args['post_type']}: Server Build Time {$total_time}');</script>";
		}

		return $results;
		
	}
	
	function execution_time_ok() {
		global $pegasaas;
		
		list($usec, $sec) = explode(" ", microtime());
		$time = time() + $usec;

		$total_time = $time - $pegasaas->start_time;

		return ($total_time < $pegasaas->max_execution_time);
		
	}
	
	function console_log($output) {
		global $pegasaas;
	
		
		list($usec, $sec) = explode(" ", microtime());
		$time = time() + $usec;

		$total_time = $time - $pegasaas->start_time;

		print "<script>console.log('{$pegasaas->instance} {$output}: {$total_time}');</script>";
		
	}
	
	function get_all_categories() {
		global $pegasaas;
		
		// add in the categories
		$post_types 		= $pegasaas->utils->get_post_types();
		$category_objects 	= get_categories();
		$categories 		= array();
		foreach ($category_objects as $category_obj) {
			$category_id = $category_obj->category_nicename;
			$category_obj->category_post_type = "post";
			$categories["$category_id"] = $category_obj;
		}

		foreach ($post_types as $post_type) {
			$ptobj = get_post_type_object($post_type);
			
			foreach ($ptobj->taxonomies as $taxonomy) {
				if ($taxonomy == "post_tag") {
					continue;
				}

				$post_type_category_objects = get_categories(array("taxonomy" => $taxonomy));
				foreach ($post_type_category_objects as $post_type_category_obj) {
					$category_id = $post_type_category_obj->category_nicename;
					$post_type_category_obj->category_post_type = $post_type;
					

					$categories["$category_id"] = $post_type_category_obj;		

				}
			}
		}
		
		foreach ($categories as $category_id => $category) {
			$category->ID = "category__".$category->cat_ID;
			$category->is_category = true;
			$category->is_woocommerce_product_tag = false;
			$category->is_woocommerce_product_category = false;
			
			
			$permalink = get_category_link($category->cat_ID);
			

			$permalink = str_replace($pegasaas->get_home_url('', 'https'), "", $permalink);
			$permalink = str_replace($pegasaas->get_home_url('', 'http'), "", $permalink);
			$category->slug = $permalink;
			
			$category->post_type = "category";
			if ($category->cat_nicename != "") {
				$category->post_name = $category->cat_nicename;
			} else {
				$category->post_name = $category->category_nicename;
			}
			
			$categories["$category_id"] = $category;
			//print "<Pre>";
			//var_dump($category);
			//print "</pre>";
		}		

		
		return $categories;
		
	}

	
	function get_all_woocommerce_product_tags() {
		global $pegasaas;
		
		// add in the categories
		$post_types 		= $pegasaas->utils->get_post_types();
		$args = array(
				 'taxonomy'     => 'product_tag',
				 'orderby'      => 'name',
				 'show_count'   => 0,
				 'pad_counts'   => 0,
				 'hierarchical' => 0,
				 'title_li'     => '',
				 'hide_empty'   => 0
		  );		
		
		$category_objects 	= get_categories($args);
		$categories 		= array();
		foreach ($category_objects as $category_obj) {
			$category_id = $category_obj->category_nicename;
			$category_obj->category_post_type = "product";
			$categories["$category_id"] = $category_obj;
		}

		
		foreach ($categories as $category_id => $category) {
			$category->ID = "woocommerce_product_tag__".$category->cat_ID;
			$category->is_woocommerce_product_tag = true;
			
			$permalink = get_category_link($category->cat_ID);

			$permalink = str_replace($pegasaas->get_home_url('', 'https'), "", $permalink);
			$permalink = str_replace($pegasaas->get_home_url('', 'http'), "", $permalink);
			$category->slug = $permalink;
			
			$category->post_type = "woocommerce_product_tag";
			$category->post_name = $category->cat_niceame;
			$categories["$category_id"] = $category;
			
		}		

		
		return $categories;
		
	}		
	
	function get_all_woocommerce_product_categories() {
		global $pegasaas;
		
		// add in the categories
		$post_types 		= $pegasaas->utils->get_post_types();
		$args = array(
				 'taxonomy'     => 'product_cat',
				 'orderby'      => 'name',
				 'show_count'   => 0,
				 'pad_counts'   => 0,
				 'hierarchical' => 0,
				 'title_li'     => '',
				 'hide_empty'   => 0
		  );		
		
		$category_objects 	= get_categories($args);
		$categories 		= array();
		foreach ($category_objects as $category_obj) {
			$category_id = $category_obj->category_nicename;
			$category_obj->category_post_type = "product";
			$categories["$category_id"] = $category_obj;
		}


		
		foreach ($categories as $category_id => $category) {
			$category->ID = "woocommerce_product_category__".$category->cat_ID;
			$category->is_woocommerce_product_category = true;
			
			$permalink = get_category_link($category->cat_ID);

			$permalink = str_replace($pegasaas->get_home_url('', 'https'), "", $permalink);
			$permalink = str_replace($pegasaas->get_home_url('', 'http'), "", $permalink);
			$category->slug = $permalink;
			
			$category->post_type = "woocommerce_product_category";
			$category->post_name = $category->cat_niceame;
			$categories["$category_id"] = $category;
			
		}		

		
		return $categories;
		
	}	
	
	function get_all_pages_and_posts($include_pegasaas_deferred_js = false) {
		global $pegasaas;  
		
		$debug 	= false;
		if ($_GET['pegasaas_debug'] == "get_all_pages_and_posts") {
			$debug = true;
		}
		
		// attempt to grab this data from the object if it already exists
		if (isset($this->all_pages_and_posts) && $this->all_pages_and_posts) {
			return $this->all_pages_and_posts;
		}

		$post_types = $this->get_post_types();
		
		if ($debug) {
			print "<pre class='admin'>";
			var_dump($post_types);
			print "</pre>";		
		}
		
		$all_posts_array = array();
		
		foreach ($post_types as $post_type) {
			if ($post_type == "page") {
				$order = "ASC";
			} else {
				$order = "DESC";
			}
			
			// get list of pages and posts
			$posts_array = $this->get_posts(array(
				'posts_per_page'	=> 10000,
				'offset'			=> 0,
				'category'			=> '',
				'category_name'		=> '',
				'orderby'			=> 'post_date',
				'order'				=> $order,
				'include'			=> '',
				'exclude'			=> '',
				'meta_key'			=> '',
				'meta_value'		=> '',
				'post_type'			=> $post_type,
				'post_mime_type'	=> '',
				'post_parent'		=> '',
				'author'			=> '',
				'author_name'		=> '',
				'post_status'		=> 'publish',
				'suppress_filters'	=> true 
			));
			

			if ($post_type == "post") {
				$last_post_date = $posts_array[0]->post_modified;
			}
			if ($debug) {
				print "<pre class='admin'>";
				print "this {$post_type} pages\n";
				var_dump($posts_array);
				print "</pre>";
			}
			
			$all_posts_array = array_merge($all_posts_array, $posts_array);
			
			if ($post_type == "page") {
				$pages_array = $posts_array;
			}
		}

		$home = array();
		
		if ($debug) {
			print "<pre class='admin'>";
			var_dump(get_option("show_on_front"));
			print "</pre>";
		}
		
		if (get_option("show_on_front") == "posts" || get_option("show_on_front") == "layout") {
			$blog_info = get_bloginfo();
			
			$home[0] = new stdClass();
			$home[0]->ID 		= 0;
			$home[0]->post_date = $last_post_date;
			$home[0]->post_title = $blog_info->name;
			$home[0]->post_name = "/";
			$home[0]->permalink = "/";
			$home[0]->slug 		= "/";
			$home[0]->is_category = false;
			if ($home[0]->post_type == "") {
			  $home[0]->post_type = "post";	
			}

			$all_posts_array 	= array_merge($home, $all_posts_array);
		} else if (get_option("show_on_front") == "page") {
			
			foreach ($pages_array as $x => $page) {
				if ($page->ID == get_option("page_on_front")) {
					$pages_array["$x"]->post_name 	= "/";
					$pages_array["$x"]->permalink 	= "/";
					$pages_array["$x"]->slug 		= "/";
					$pages_array["$x"]->is_category = false;
					if ($pages_array["$x"]->post_type == "") {
						$pages_array["$x"]->post_type = "page";	
					}
					break;
					
				} 
			} 
			
		} else {
			
		}
		
		
		// get categories
		$categories 		= $this->get_all_categories();
	
		// merge the categories into the list of pages/posts
		$all_posts_array	 = array_merge($all_posts_array, $categories);		
 	
		 
		
		foreach ($all_posts_array as $index => $object) {
			unset($object->post_content);
			

			$object->post_name = urldecode($object->post_name);
			
			if ($object->post_name != "/") {
				
				if (@$object->is_category || @$object->is_woocommerce_product_category || @$object->is_woocommerce_product_tag) {
				//	print "yeah is category ({$object->post_name})";
				//	print "<pre class='admin'>";
				//	var_dump($object);
				//	print "</pre>";
				} else {
					$permalink = get_permalink($object->ID);
				
					// in the event that the permalink cannot be mapped, use the post name
					if (!strstr($permalink, $pegasaas->get_home_url('', 'http')) && !strstr($permalink, $pegasaas->get_home_url('', 'https'))) {
						$permalink = '/'.$object->post_name.'/';
					}
					

					$permalink = str_replace($pegasaas->get_home_url('', 'http'), "", $permalink);
					$permalink = str_replace($pegasaas->get_home_url('', 'https'), "", $permalink);
					
					// needed so that we can store the resource_id is in such a form that 
					// the cache can be both written and read in order to serve the cached page.
					// if this is not done, the .htaccess instructions cannot find the path to the cache
					$permalink = urldecode($permalink); 
					
					$all_posts_array["$index"]->slug = $permalink;
					$all_posts_array["$index"]->is_category = false;
					$all_posts_array["$index"]->is_woocommerce_product_category = false;
					$all_posts_array["$index"]->is_woocommerce_product_tag = false;
				}
			}
			
			$accelerated = 1;

			if ($object->post_type == "tribe_events") {
				$pid = $all_posts_array["$index"]->slug;
			
			} else {
				$pid = $all_posts_array["$index"]->slug;
			}
			

			$resource_id = $this->get_object_id($object->ID);
			$page_level_settings = $this->get_object_meta($resource_id, "accelerator_overrides");
	
			// if the object is the default landing page when as a blog (/ == object->ID is zero) then we assume it is accelerated, as
			// there is no way to override the page level settings, so we must go with global settings for that page
			
			if ($pegasaas->is_excluded_url($resource_id)) {
			  	$accelerated = false;
			} else	if (!isset($page_level_settings['accelerated']) || $page_level_settings['accelerated'] == false) {
				
				if ($object->post_name == "/" && $object->ID == 0) {
				

					if ($pegasaas->settings['settings']['blog']['home_page_accelerated'] == 1) {
						$accelerated = true;
					} else {
						$accelerated = false;
					}
				} else if ($object->is_category) {
					
					if ($pegasaas->settings['settings']['blog']['categories_accelerated'] == 1) {
						$accelerated = true;
					//	print "y acc {$object->ID}<br>";
					
					} else {
					//	print "n acc {$object->ID}<br>";
						$accelerated = false;
					}
				} else if ($object->is_woocommerce_product_category) {
					
					if ($pegasaas->settings['settings']['woocommerce']['status'] == 1 && $pegasaas->settings['settings']['woocommerce']['product_categories_accelerated'] == 1) {	
						$accelerated = true;
					} else {
						$accelerated = false;
					}	
				} else if ($object->is_woocommerce_product_tag) {
					if ($pegasaas->settings['settings']['woocommerce']['status'] == 1 && $pegasaas->settings['settings']['woocommerce']['product_tags_accelerated'] == 1) {
						$accelerated = true;
					} else {
						$accelerated = false;
					}				
				} else {
					$accelerated = false;
				}
			} else {
			
				
			}
		
			
			
			
			$all_posts_array["$index"]->accelerated = $accelerated;
		}

	
		// sort the pages so that home page is first listed item
		if ($debug) {
			print "<pre class='admin'>";
			print "all posts array1\n";
			foreach ($all_posts_array as $x => $y) {
				print $y->slug." -- ".$y->ID." -- {$y->accelerated}<br>";
			}
			print "</pre>";
		}
		// sort post types
		uasort($all_posts_array, array($this, 'sort_pages_home_page_first'));
		
		$this->all_pages_and_posts = $all_posts_array;
		if ($debug) {
			print "<pre class='admin'>";
			print "all posts array2\n";
			foreach ($all_posts_array as $x => $y) {
				print $y->slug." -- ".$y->ID."<br>";
			}
			print "</pre>";
		}
		
		
				
		return $all_posts_array;
	}	

	
	function get_post_object($resource_id) {
		$all_pages_and_posts = $this->get_all_pages_and_posts();
		
		foreach ($all_pages_and_posts as $object) {
			if ($object->slug == $resource_id) {
				return $object;
			}
		}
		
	}
	
	function get_feature_status($feature) {
		global $pegasaas;
		
		$page_level_settings = $this->get_object_meta($this->get_object_id(), "accelerator_overrides");
		
		$global_setting 	= $pegasaas->settings['settings']["{$feature}"]['status'];
		$page_level_setting = $page_level_settings["{$feature}"];
		$override = $this->settings['settings']["{$feature}"]['override'];
		
		if ($override != "") {
			return $override;
		} else 	if ($page_level_setting == "") {
			return $global_setting;
		} else {
			return $page_level_setting;
		}
	}
	
	
	function optimize_database($force_optimize = false) {
		$one_day 					= 86400;
		$when_db_last_optimzed 		= get_option("pegasaas_when_db_last_optimzed", 0);
		$time_since_last_optimized 	= time() - $when_db_last_optimzed;
		
		if ($_POST['c'] == 'optimze_db' || $time_since_last_optimized > $one_day || $force_optimize) {
			global $wpdb;
			update_option("pegasaas_when_db_last_optimzed", time());
			
			$wpdb->query("OPTIMIZE TABLE `{$wpdb->prefix}options`");
			$wpdb->query("OPTIMIZE TABLE `{$wpdb->prefix}postmeta`");

			$wpdb->query("REPAIR TABLE `{$wpdb->prefix}options`");
			$wpdb->query("REPAIR TABLE `{$wpdb->prefix}postmeta`");
	
			
		} 
	}

	
	function is_avada_theme() {
		$theme_info = wp_get_theme();
	
		return strstr($theme_info->get("Name"), "Avada");
	}	
	
	function is_themify_theme() {
		$theme_info = wp_get_theme();
	
		return $theme_info->get("Name") == "Themify Ultra";
	}

	function is_thrive_theme() {
		$theme_info = wp_get_theme();
		// thrive-visual-editor
		// thrive-clever-widgets
		// thrive-ovation
		// thrive-leads
		return $this->does_plugin_exists_and_active("thrive-visual-editor");
	}

	function does_plugin_exists_and_active($pluginName='') {
		if (!function_exists("get_plugin_data")) {
			include(ABSPATH."wp-admin/includes/plugin.php");
		}			
		
		$debug=false;
		$plugins= get_plugins();
		switch($pluginName){
			case 'pegasaas-accelerator':	$pluginPath='pegasaas-accelerator/pegasaas-accelerator.php';		break;
			case 'buddypress': 				$pluginPath='buddypress/class-buddypress.php'; 						break;
			case 'wp-jobs-manager': 		$pluginPath='wp-job-manager/wp-job-manager.php'; 					break;
			case 'clear-cache-for-widgets': $pluginPath='clear-cache-for-widgets/clear-cache-for-widgets.php'; 	break;
			case 'w3-total-cache': 			$pluginPath='w3-total-cache/w3-total-cache.php'; 					break;
			case 'wp-super-cache': 			$pluginPath='wp-super-cache/wp-cache.php'; 							break;
			case 'wp-rocket': 				$pluginPath='wp-rocket/wp-rocket.php'; 								break;
			case 'wp-fastest-cache': 		$pluginPath='wp-fastest-cache/wpFastestCache.php'; 					break;
			case 'lightspeed-cache': 		$pluginPath='litespeed-cache/litespeed-cache.php'; 					break;
			case 'hyper-cache': 			$pluginPath='hyper-cache/plugin.php'; 								break;
			case 'comet-cache': 			$pluginPath='comet-cache/comet-cache.php'; 							break;
			case 'sg-cachepress': 			$pluginPath='sg-cachepress/sg-cachepress.php'; 						break;
			case 'beaver-builder': 			$pluginPath='bb-plugin/fl-builder.php'; 							break;
			case 'beaver-builder-lite': 	$pluginPath='beaver-builder-lite-version/fl-builder.php'; 			break;
			case 'pantheon-advanced-page-cache' : $pluginPath = 'pantheon-advanced-page-cache/pantheon-advanced-page-cache.php'; break;
			case 'wordlift' : 				$pluginPath = 'wordlift/wordlift.php'; break;
			case 'instagram-feed' : 		$pluginPath = 'instagram-feed/instagram-feed.php'; break;
			case 'thirstyaffiliates' : 		$pluginPath = 'thirstyaffiliates/thirstyaffiliates.php'; break;
			case 'jetpack' : 				$pluginPath = 'jetpack/jetpack.php'; break;
			case 'thrive-visual-editor' : 	$pluginPath = 'thrive-visual-editor/thrive-visual-editor.php'; break;
			case 'thrive-clever-widgets' : 	$pluginPath = 'thrive-clever-widgets/thrive-clever-widgets.php'; break;
			case 'async-javascript' : 		$pluginPath = 'async-javascript/async-javascript.php'; break;
			case 'piio-image-optimization' : 		$pluginPath = 'piio-image-optimization/piio-image-optimization.php'; break;
			case 'accelerated-moblie-pages' : 		$pluginPath = 'accelerated-mobile-pages/accelerated-moblie-pages.php'; break;
			case 'accelerated-mobile-pages' : 		$pluginPath = 'accelerated-mobile-pages/accelerated-mobile-pages.php'; break;
			case 'woocommerce' : 		$pluginPath = 'woocommerce/woocommerce.php'; break;
			case 'wpe-advanced-cache-options' : 		$pluginPath = 'wpe-advanced-cache-options/wpe-advanced-cache.php'; break;
			case 'clear-w3tc-cache' : 			$pluginPath = 'clear_w3tc_cache/clear_w3tc_cache.php'; break;
			case 'ecwid-clear-cache-w3tc-k8s' : 		$pluginPath = 'ecwid-clear-cache-w3tc-k8s/index.php'; break;


			default: 'Error: Plugin: '.		$pluginName.' Not Found'.var_export(get_plugins(),true ); 			return false;
		}
		if( array_key_exists($pluginPath, $plugins) ){
			return is_plugin_active($pluginPath);
		} else {
			if($debug){print 'Plugin: '.$pluginName.' is not Installed'."\n";}
			//var_export(get_plugins() );
		}
	}	
		
	function is_mobile_user_agent() {
		$user_agent = $_SERVER['HTTP_USER_AGENT'];

		if (preg_match('/(android|blackberry|googlebot-mobile|iemobile|ipad|iphone|ipod|opera mobile|palmos|webos)/i',$user_agent)) {
			return true;
		}
		return false;
		
	}
	
	
	function clear_all_semaphores() {
		$this->release_semaphore("accelerator_overrides");
		$this->release_semaphore("auto_accelerate_pages");
		$this->release_semaphore("pegasaas_accelerator_pagespeed_benchmark_score_requests");
		$this->release_semaphore("pegasaas_accelerator_pagespeed_score_requests");
		$this->release_semaphore("pegasaas_accelerator_pagespeed_score_request_tokens");
		$this->release_semaphore("pegasaas_cache_map");
		$this->release_semaphore("pegasaas_critical_css");
		$this->release_semaphore("pegasaas_deferred_js");
		$this->release_semaphore("pegasaas_process_pagespeed_benchmark_score_request");
		$this->release_semaphore("pegasaas_process_pagespeed_score_request");
		$this->release_semaphore("pegasaas_pending_critical_css_request");
		$this->release_semaphore("submit_benchmark_requests");
		$this->release_semaphore("submit_scan_requests");
		
		
		$locked_semaphores = get_option("pegasaas_semaphores", array());
		foreach ($locked_semaphores as $semaphore_name => $when) {
			$this->release_semaphore($semaphore_name);
		}
		
		
		$locked_semaphores = get_option("pegasaas_semaphores", array());
		foreach ($locked_semaphores as $semaphore_name => $when) {
			$this->log("Exising Semphore after clear: $semaphore_name");
		}
	}
	
	function memory_within_limits() {
	 	$debug = false;
		$memory_limit 			= $this->get_memory_limit();
		$memory_peak_usage 		= memory_get_peak_usage();
		$memory_usage 			= memory_get_usage();
		$difference 			= $memory_limit - $memory_peak_usage;
		$maximum_usage			= $memory_limit * .90; // set the maximum to 90% of full
		
		$memory_within_limits	= $maximum_usage > $memory_peak_usage;
		
		return $memory_limit == -1 || $memory_within_limits;	
	}
	
	function get_next_memory_limit() {
		$memory_limit = $this->get_memory_limit();
		$memory_limit = $memory_limit * 2;
		
		$memory_limit = $memory_limit / 1024 / 1024;
		
		$memory_limit = $memory_limit."M";
		
		return $memory_limit;
		
	} 
	
	function get_memory_limit() {
		$memory_limit = ini_get('memory_limit');
		if ($memory_limit == -1) {
			$memory_limit = "128M"; // set a safe limit as "unlimited" can crash a server
		}
		
		if (preg_match('/^(\d+)(.)$/', $memory_limit, $matches)) {
			if ($matches[2] == 'T') {
				$memory_limit = $matches[1] * 1024 * 1024 * 1024 * 1024;
			} else if ($matches[2] == 'G') {
				$memory_limit = $matches[1] * 1024 * 1024 * 1024;
			} else if ($matches[2] == 'M') {
				$memory_limit = $matches[1] * 1024 * 1024;
			} else if ($matches[2] == 'K') {
				$memory_limit = $matches[1] * 1024; 
			}
		}
		
		return $memory_limit;
		
	}

	function is_in_list($subject, $list_items, $exact = false) {
		$is_in_list = false;
		foreach ($list_items as $item) {
			if ($exact) { 
				if ($item != "" && $subject == $item) {
					$is_in_list = true;
					return $is_in_list;
				}		
			} else {
				if ($item != "" && strstr($subject, $item)) {
					$is_in_list = true;
					return $is_in_list;
				}	
			}

		}
		return $is_in_list;
		
	}	
	
	function newer_version($version1, $version2) {
		$version1Data = explode(".", $version1);
		$version2Data = explode(".", $version2);
	  
		if (!isset($version1Data[1])) {
			$version1Data[1] = 0;
		}
		if (!isset($version2Data[1])) {
			$version2Data[1] = 0;
		}
		if (!isset($version1Data[2])) {
			$version1Data[2] = 0;
		}
		if (!isset($version2Data[2])) {
			$version2Data[2] = 0;
		}

		if (!isset($version1Data[3])) {
			$version1Data[3] = 0;
		}
		if (!isset($version2Data[3])) {
			$version2Data[3] = 0;
		}
	  
		if ($version1Data[0] < $version2Data[0]) {
			return false;
		} else if ($version1Data[0] > $version2Data[0]) {
			return true;
		} else {
			if ($version1Data[1] < $version2Data[1]) {
				return false;
			} else if ($version1Data[1] > $version2Data[1]) {
				return true;
			} else {
				if ($version1Data[2] < $version2Data[2]) {
					return false;
				} else if ($version1Data[2] > $version2Data[2]) {
			 
					return true;
				} else {
					if ($version1Data[3] > $version2Data[3]) {
				
					return true;  
			  
					}
				}
			}
		}
		return false;
	}		
	
	
	function get_total_page_build_time($output = false, $marker = "total build") {
		$total_build_time = array_sum(explode(' ', microtime()))-$GLOBALS['pegasaas_page_start_time'];
		
		$total_build_time = number_format($total_build_time, 3);
		
		if ($total_build_time < 1) {
			$total_build_time = $total_build_time * 1000;
			$total_build_time .= "ms"; 
		} else {
			$total_build_time .= "s";
		}
		
		$comment = "\n<!-- pegasaas://accelerator - {$marker} time {$total_build_time} -->";			
		if ($output) { 
			header("X-Pegasaas-Build-Time: {$marker}, {$total_build_time}");
		} else {
			return $comment;
		}
	
	}	
	function get_memory_use_percentage() {
		$memory_limit 		= $this->get_memory_limit();
		$memory_peak_usage 	= memory_get_peak_usage();
		
		return $memory_peak_usage / $memory_limit * 100;
	}	
}