<?php
if (!class_exists("PegasaasAccelerator")) :
class PegasaasAccelerator {
	static $cache_map = array();
	static $post_type_cpcss = array();
	static $page_level_cpcss = array();
	
	var $font_awesome_version;
	var $updater;
	var $instance;
	var $interface;
	var $api;
	var $utils;
	var $settings;	
	var $start_time;
	var $buffer;
	var $ob_buffer;
	var $max_execution_time;

	function __construct() {	
		
		
			if (isset($_GET['accelerate']) && $_GET['accelerate'] == "on") {
				add_filter('user_has_cap', '__return_false'); // disable query monitor on the front end if 'acceleration' is explicitly enabled
				
			}
		
		// gracefully quit, for plugin that use a lot of memory
		if (is_admin() && isset($_GET['page']) && $_GET['page'] == "amp_options") {	
			$this->utils 		= new PegasaasUtils();
			$this->interface 	= new PegasaasInterface();
			$this->instance 	= $this->utils->generate_random_string();
			add_action('admin_init', 	array($this,'admin_init'));
		}		
		
		global $pegasaas;
		$pegasaas = $this;
		$this->ob_buffer = "";	
		$this->output_buffer_mode = "functionless";
		$this->max_execution_time = 5; // seconds

		//$this->output_buffer_mode = ""; 

		
		set_error_handler(array($this, 'pegasaas_error_handler'));

		$time = $this->microtime();
		$this->start_time = $time;
		$this->start_memory =  memory_get_peak_usage();
		
		$debug 				= false;
		
		$this->font_awesome_version = 4;
		$this->utils 		= new PegasaasUtils();
	
		$this->interface 	= new PegasaasInterface();
		$this->cache 		= new PegasaasCache();
		$this->api 			= new PegasaasAPI();
		$this->scanner 		= new PegasaasScanner();
		$this->deferment	= new PegasaasDeferment();

		$this->db			= new PegasaasDB();
		$this->hermes		= new PegasaasHermes();
		$this->instance 	= $this->utils->generate_random_string();

		// set static data that can be globally accessed
		self::$cache_map 		= get_option("pegasaas_cache_map", array());
		
		
		$this->init_settings();

		if (isset($_GET['accelerate']) && $_GET['accelerate'] == "off") { 
		  	$this->disable = true;
		}
		
		if (defined('WP_CLI') && WP_CLI === true) {
			$this->disable = true;
		}
		
	
		
		if ($this->is_on_excluded_page()) {
			header("X-Pegasaas-Message: On Excluded Page");
			$this->disable = true;
		}
		
		if (!is_admin() && !$this->is_login() && !$this->disable) {
			
			$this->cache->check_cache();
		} else {
			
			if (is_admin()) {
				$this->utils->log("Do not Check Cache because is_admin", "caching");
			}			
			if ($this->is_login()) {
				$this->utils->log("Do not Check Cache because is_login", "caching");
				
			}
			if (isset( $this->disable) && $this->disable) {
				$this->utils->log("Do not Check Cache because ->disable == true", "caching");			
			}
		}
	
		
		add_action( 'pegasaas_pickup_data', array($this->api, "pickup_queued_requests"));
		add_action(	'pegasaas_auto_crawl', array($this, "auto_crawl"));

		add_action( 'pegasaas_auto_clear_page_cache_weekly', array($this, "auto_clear_page_cache_weekly"));
		add_action( 'pegasaas_auto_clear_page_cache_monthly', array($this, "auto_clear_page_cache_monthly"));
		
		add_action('pegasaas_purge_unoptimized_cached_images', array($this->cache, "purge_unoptimized_cached_images"));
		
		add_filter('cron_schedules', array($this->utils, 'add_custom_cron_intervals'), 10, 1);

		add_action('init', 	array($this,'init'), 9999);
		
		add_action('admin_init', 	array($this,'admin_init')); 
		
		add_action('shutdown', array($this, 'shutdown'), -99999); 
		
		add_action('the_post', array($this, 'set_post'));
		add_action('template_redirect', array($this, 'handle_404'));
		
		
		//add_action('pre_handle_404', array($this, 'handle_404'));
		//add_action('pre_handle_404', array($this, 'pre_handle_404'));
		
		add_action('current_screen', array($this->interface, 'add_bulk_pagepost_functions') );
		add_action("plugins_loaded", array($this, "load_textdomain"));
		
		add_action( 'upgrader_process_complete', array($this, 'upgrade_completed'));
		
		$this->utils->log("Pegasaas Invoked for {$_SERVER['REQUEST_URI']} (".($this->execution_time()).")", "script_execution_benchmarks");

	}

	function load_textdomain() {

		if ( function_exists( 'get_user_locale' ) && is_admin() ) {
			$locale = get_user_locale();
		} else {
			$locale = get_locale();
		}

		$locale = apply_filters( 'plugin_locale', $locale, 'pegasaas-accelerator-wp' );

		load_textdomain( 'pegasaas-accelerator-wp', WP_LANG_DIR . "/plugins/pegasaas-accelerator-wp/pegasaas-accelerator-wp-$locale.mo" );
		load_plugin_textdomain( 'pegasaas-accelerator-wp' );
	}


	function init_settings() {

		$this->settings = get_option("pegasaas_settings");

		$this->settings['settings']['logging']['log_submit_scans'] 				= get_option("pegasaas_logging_log_submit_scans");
		$this->settings['settings']['logging']['log_server_info'] 				= get_option("pegasaas_logging_log_server_info");
		$this->settings['settings']['logging']['log_submit_benchmark_scans'] 	= get_option("pegasaas_logging_log_submit_benchmark_scans");
		$this->settings['settings']['logging']['log_process_pagespeed_scans'] 	= get_option("pegasaas_logging_log_process_pagespeed_scans");
		$this->settings['settings']['logging']['log_process_benchmark_scans'] 	= get_option("pegasaas_logging_log_process_benchmark_scans");
		$this->settings['settings']['logging']['log_semaphores'] 				= get_option("pegasaas_logging_log_semaphores");
		$this->settings['settings']['logging']['log_html_conditioning'] 		= get_option("pegasaas_logging_log_html_conditioning");
		$this->settings['settings']['logging']['log_cpcss'] 					= get_option("pegasaas_logging_log_cpcss");
		$this->settings['settings']['logging']['log_image_data'] 				= get_option("pegasaas_logging_log_image_data");
		$this->settings['settings']['logging']['log_api'] 						= get_option("pegasaas_logging_log_api");
		$this->settings['settings']['logging']['log_pickup_queued_requests'] 	= get_option("pegasaas_logging_log_pickup_queued_requests");
		$this->settings['settings']['logging']['log_auto_crawl'] 				= get_option("pegasaas_logging_log_auto_crawl");
		$this->settings['settings']['logging']['log_auto_clear_page_cache'] 	= get_option("pegasaas_logging_log_auto_clear_page_cache");
		$this->settings['settings']['logging']['log_script_execution_benchmarks'] = get_option("pegasaas_logging_log_script_execution_benchmarks");
		$this->settings['settings']['logging']['log_caching'] 					= get_option("pegasaas_logging_log_caching");
		$this->settings['settings']['logging']['log_file_permissions'] 			= get_option("pegasaas_logging_log_file_permissions");
		$this->settings['settings']['logging']['log_cloudflare'] 				= get_option("pegasaas_logging_log_cloudflare");
		$this->settings['settings']['logging']['log_varnish'] 				= get_option("pegasaas_logging_log_varnish");

		$this->settings['settings']['cloudflare']['api_key'] 		= get_option("pegasaas_cloudflare_api_key");
		$this->settings['settings']['cloudflare']['account_email'] 	= get_option("pegasaas_cloudflare_account_email");
		$this->settings['settings']['cloudflare']['authorization_type'] 	= get_option("pegasaas_cloudflare_authorization_type");
		$this->settings['settings']['cloudflare']['zone_id'] 	= get_option("pegasaas_cloudflare_zone_id");

		
		
		$this->settings['settings']['blog']['status'] = 1;
		$this->settings['settings']['blog']['name'] = "Blog Settings";
		$this->settings['settings']['blog']['home_page_accelerated'] 	= get_option("pegasaas_blog_home_page_accelerated", 1);
		$this->settings['settings']['blog']['categories_accelerated'] 	= get_option("pegasaas_blog_categories_accelerated", 1);

		$this->settings['settings']['ssl_warning_override']['status'] = 1;
		$this->settings['settings']['ssl_warning_override']['name'] = "Ignore SSL Warning";
		
		
		$this->settings['settings']['dynamic_urls']['utm_source'] 		= get_option("pegasaas_dynamic_urls_utm_source", 1);
		$this->settings['settings']['dynamic_urls']['utm_medium'] 		= get_option("pegasaas_dynamic_urls_utm_medium", 1);
		$this->settings['settings']['dynamic_urls']['utm_campaign'] 	= get_option("pegasaas_dynamic_urls_utm_campaign", 1);
		$this->settings['settings']['dynamic_urls']['utm_term'] 		= get_option("pegasaas_dynamic_urls_utm_term", 1);
		$this->settings['settings']['dynamic_urls']['utm_content'] 		= get_option("pegasaas_dynamic_urls_utm_content", 1);
		$this->settings['settings']['dynamic_urls']['gclid'] 			= get_option("pegasaas_dynamic_urls_gclid", 1);
		$this->settings['settings']['dynamic_urls']['keyword'] 			= get_option("pegasaas_dynamic_urls_keyword", 1);
		$this->settings['settings']['dynamic_urls']['additional_args'] 	= get_option("pegasaas_dynamic_urls_additional_args");
	
		
		$this->settings['settings']['exclude_urls']['urls'] = get_option("pegasaas_exclude_urls_urls");
			
		$this->settings['settings']['defer_render_blocking_js']['exclude_scripts']	= get_option("pegasaas_defer_render_blocking_js_exclude_scripts");
	
		$this->settings['settings']['defer_render_blocking_css']['exclude_stylesheets'] = get_option("pegasaas_defer_render_blocking_css_exclude_stylesheets");
		$this->settings['settings']['defer_unused_css']['exclude_stylesheets'] 		= get_option("pegasaas_defer_unused_css_exclude_stylesheets");
		$this->settings['settings']['dns_prefetch']['additional_domains'] 			= get_option("pegasaas_dns_prefetch_additional_domains");
		$this->settings['settings']['lazy_load_scripts']['additional_scripts'] 		= get_option("pegasaas_lazy_load_scripts_additional_scripts");
		$this->settings['settings']['lazy_load_scripts']['custom_scripts'] 			= get_option("pegasaas_lazy_load_scripts_custom_scripts");
	//	var_dump($this->settings['settings']['lazy_load_scripts']['custom_scripts']);
		$this->settings['settings']['lazy_load_images']['exclude_images'] 			= get_option("pegasaas_lazy_load_images_exclude_images");
		$this->settings['settings']['lazy_load_background_images']['exclude_images'] = get_option("pegasaas_lazy_load_background_images_exclude_images");
		if (isset($this->settings['settings']['image_optimization'])) {
			$this->settings['settings']['image_optimization']['exclude_images'] 		= get_option("pegasaas_image_optimization_exclude_images");
		}
		$this->settings['settings']['preload_user_files']['resources'] 		= get_option("pegasaas_preload_user_files_resources");
		$this->settings['settings']['essential_css']['css'] 		= get_option("pegasaas_essential_css_css");
		
		
		if ($this->utils->does_plugin_exists_and_active("instagram-feed")) {
			$this->settings['settings']['lazy_load_scripts']['instagram_feed'] = get_option("pegasaas_lazy_load_scripts_instagram_feed", 1);
			
			if (!isset($this->settings['settings']['lazy_load_scripts']['custom_scripts']['/plugins/instagram-feed/js/sb-instagram.min.js'])) {
				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["/plugins/instagram-feed/js/sb-instagram.min.js"] = array(
					"status" => 1,
					"mobile_status" => 1,
					"desktop_status" => 1,
					"is_globally_available" => true);
			} else {
				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["/plugins/instagram-feed/js/sb-instagram.min.js"]['is_globally_available'] = 1;
			}

			$this->settings['settings']['lazy_load_scripts']['have_third_party_plugin'] = true;
		}

		if ($this->utils->does_plugin_exists_and_active("thirstyaffiliates")) {
			$this->settings['settings']['lazy_load_scripts']['thirstyaffiliates'] = get_option("pegasaas_lazy_load_scripts_thirstyaffiliates", 1);
			$this->settings['settings']['lazy_load_scripts']['have_third_party_plugin'] = true;
			
			if (!isset($this->settings['settings']['lazy_load_scripts']['custom_scripts']['/plugins/thirstyaffiliates/js/app/ta.js'])) {

				$this->settings['settings']['lazy_load_scripts']['custom_scripts'][ "/plugins/thirstyaffiliates/js/app/ta.js"] = array(
					"status" => 1,
					"mobile_status" => 1,
					"desktop_status" => 1,
				"is_globally_available" => true);			
			}else {
				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["/plugins/thirstyaffiliates/js/app/ta.js"]['is_globally_available'] = 1;
			}
		}
		
		
		
	
		if ($this->utils->does_plugin_exists_and_active("jetpack")) {
			$this->settings['settings']['lazy_load_scripts']['jetpack_twitter'] = get_option("pegasaas_lazy_load_scripts_jetpack_twitter", 1);
			$this->settings['settings']['lazy_load_scripts']['have_third_party_plugin'] = true;
			
			if (!isset($this->settings['settings']['lazy_load_scripts']['custom_scripts']['/plugins/jetpack/_inc/build/twitter-timeline.min.js'])) {
		
				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["/plugins/jetpack/_inc/build/twitter-timeline.min.js"] = array(
						"status" => 1,
						"mobile_status" => 1,
						"desktop_status" => 1,
						"is_globally_available" => true);	
			} else {
				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["/plugins/jetpack/_inc/build/twitter-timeline.min.js"]['is_globally_available'] = 1;
			}

			$this->settings['settings']['lazy_load_scripts']['jetpack_facebook'] = get_option("pegasaas_lazy_load_scripts_jetpack_facebook", 1);
			$this->settings['settings']['lazy_load_scripts']['have_third_party_plugin'] = true;
			
			if (!isset($this->settings['settings']['lazy_load_scripts']['custom_scripts']['/plugins/jetpack/_inc/build/facebook-embed.min.js'])) {

				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["/plugins/jetpack/_inc/build/facebook-embed.min.js"] = array(
						"status" => 1,
						"mobile_status" => 1,
						"desktop_status" => 1,
						"is_globally_available" => 1);	
			}else {
				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["/plugins/jetpack/_inc/build/facebook-embed.min.js"]['is_globally_available'] = 1;
			}
		}
		
		/* developer-edition begin component */
		if ($this->utils->does_plugin_exists_and_active("woocommerce")) {
			$this->settings['settings']['woocommerce']['product_tags_accelerated'] 			= get_option("pegasaas_woocommerce_product_tags_accelerated", 1);
			$this->settings['settings']['woocommerce']['product_categories_accelerated'] 	= get_option("pegasaas_woocommerce_product_categories_accelerated", 1);
		} else {
			unset($this->settings['settings']['woocommerce']);
		}

		//$this->settings['settings']['lazy_load_scripts']['wordpress'] 		 = get_option("pegasaas_lazy_load_scripts_wordpress", 1);
		//$this->settings['settings']['lazy_load_scripts']['google_recaptcha'] = get_option("pegasaas_lazy_load_scripts_google_recaptcha", 1);
		if (!isset($this->settings['settings']['lazy_load_scripts']['custom_scripts']['https://www.google.com/recaptcha/api.js'])) {
				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["https://www.google.com/recaptcha/api.js"] = array(
					"status" => 1,
					"mobile_status" => 1,
					"desktop_status" => 1,
					"is_globally_available" => true);
			} else {
				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["https://www.google.com/recaptcha/api.js"]['is_globally_available'] = 1;
			}
		
		// default wordpress scripts that are lazy-loadable
		if (!isset($this->settings['settings']['lazy_load_scripts']['custom_scripts']['/wp-includes/js/comment-reply.min.js'])) {
				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["/wp-includes/js/comment-reply.min.js"] = array(
					"status" => 1,
					"mobile_status" => 1,
					"desktop_status" => 1,
					"is_globally_available" => true);
			} else {
				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["/wp-includes/js/comment-reply.min.js"]['is_globally_available'] = 1;
			}		

		if (!isset($this->settings['settings']['lazy_load_scripts']['custom_scripts']['/wp-includes/js/wp-embed.min.js'])) {
				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["/wp-includes/js/wp-embed.min.js"] = array(
					"status" => 1,
					"mobile_status" => 1,
					"desktop_status" => 1,
					"is_globally_available" => true);
			} else {
				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["/wp-includes/js/wp-embed.min.js"]['is_globally_available'] = 1;
			}

		if (!isset($this->settings['settings']['lazy_load_scripts']['custom_scripts']['/wp-includes/js/wp-emoji-release.min.js'])) {
				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["/wp-includes/js/wp-emoji-release.min.js"] = array(
					"status" => 1,
					"mobile_status" => 1,
					"desktop_status" => 1,
					"is_globally_available" => true);
		} else {
				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["/wp-includes/js/wp-emoji-release.min.js"]['is_globally_available'] = 1;
		}		
		
		$this->settings['settings']['lazy_load_scripts']['have_third_party_plugin'] = true;
		
		
		
		if (!$this->utils->does_plugin_exists_and_active("accelerated-mobile-pages") && !$this->utils->does_plugin_exists_and_active("accelerated-moblie-pages")) {
			unset($this->settings['settings']['accelerated_mobile_pages']);
		}
		/* developer-edition end component */
		
		if (!$this->utils->is_themify_theme()) {
			unset($this->settings['settings']['themify']);
		}
		
		if (!$this->utils->is_thrive_theme()) {
			unset($this->settings['settings']['thrive']);
		}		
		
		if (!$this->utils->is_avada_theme()) {
			unset($this->settings['settings']['avada']);
		}								
		
		if (!$this->utils->does_plugin_exists_and_active("wordlift")) {
			unset($this->settings['settings']['wordlift']);
		}
					
	}
	function init_get() {
		
		/* initialize _GET variables to avoid notices */
		if (!isset($_GET['accelerate'])) 				{	$_GET['accelerate']					= "";}


		if (!isset($_GET['build-cpcss'])) 				{	$_GET['build-cpcss']				= "";}
		if (!isset($_GET['debug'])) 					{	$_GET['debug'] 						= "";}
		if (!isset($_GET['c'])) 						{	$_GET['c'] 							= "";}
		if (!isset($_GET['pegasaas_debug'])) 			{	$_GET['pegasaas_debug'] 			= "";}
		if (!isset($_GET['tab'])) 						{	$_GET['tab'] 						= "";}
		if (!isset($_GET['retest_interface_load_time'])) {	$_GET['retest_interface_load_time'] = "";}


		
	}
	
	/* handle deconstruction */
	function __destruct() {
		$this->utils->log("Pegasaas End for {$_SERVER['REQUEST_URI']} (".$this->execution_time().")", "script_execution_benchmarks");
	}	 
	
	/* handles logging of errors */
	function pegasaas_shutdown_handler() {
		global $pegasaas;

		$error = error_get_last();

		if($error['type'] != ""){
			$this->pegasaas_error_handler($error['type'], $error['message'], $error['file'], $error['line']);
		}

	}
	function auto_crawl() {
		$debug = true;
		
		if ($this->settings['settings']['auto_crawl']['status'] == 0) {
			$this->utils->log("Auto Crawl Disabled", "auto_crawl");
		} else {
			if ($debug) {
				print "<pre class='admin'>";
			}
			$this->utils->log("Starting Auto Crawl", "auto_crawl");
			/* DETERMINE THE NUMBER OF CACHE BUILDS (HITS) TO INVOKE */
			$throttle_rate = $this->settings['settings']['response_rate']['status'];

			if ($throttle_rate == "maximum" || $throttle_rate == "aggressive") {
				$maximum_submits_per_invocation = 10;
			} else if ($throttle_rate == "normal") {
				$maximum_submits_per_invocation = 5;
			} else if ($throttle_rate == "kinsta-normal") {
				$maximum_submits_per_invocation = 5;
			} else {
				$maximum_submits_per_invocation = 3;
			}


			$max_interval = 1; // seconds between requests

			// check if is page caching on
			if ($this->settings['settings']['page_caching']['status'] != 0) { 
				// get all pages and posts
				$posts = $this->utils->get_all_pages_and_posts();

				// iterate through all pages and posts
				foreach ($posts as $post) {

					$resource_id 			= $post->slug;
					$page_level_settings 	= $this->utils->get_object_meta($resource_id, "accelerator_overrides");

					if (!$post->accelerated) {
						continue;
					}									

					$this_page_caching_status = 0;

						if (($this->settings['settings']['page_caching']['status'] == 1 && $page_level_settings['page_caching'] != "0") ||
							($this->settings['settings']['page_caching']['status'] == "0" && $page_level_settings['page_caching'] == "1")){
							$this_page_caching_status = 1;
						}


						if ($this_page_caching_status) {


							if ($debug) { print "Status ({$resource_id}): Page Caching Enabled\n"; }
							// check page cache
							$cache_data_map 			= get_option("pegasaas_cache_map", array());
							$url = $resource_id;
							$url						= str_replace($this->get_home_url(), "", $url);
							if ($url == "") {
								$url = "/";
							}


							if (!$cache_data_map["{$url}"]) {							
								$this->cache->clear_third_party_cache($post->ID); 

								$request_this_resource = false;
								if ($page_cache_request_count < $maximum_submits_per_invocation) {
									//if ($page_cache_request_count > 0) {
										//sleep($max_interval);
									//}
									$page_cache_request_count++;
									$this->utils->touch_url($url);
									$this->utils->log("Cache for {$url} created" , "auto_crawl");

									if ($debug) {
										print "--Cache CREATED\n\n";
									}

								} else {
									// $this->utils->log("Cache Limit Per Invocation Reached.  Did not Cache {$url}", "auto_crawl");

									if ($debug) {
										print "--Cache Limit Per Invocation Reached\n\n";
									}

									// exit out of function because we've created cache for maximum number of pages
									break;
								}
							} else {
								// $this->utils->log("Cache Already Exists for {$url}", "auto_crawl");
								if ($debug) { 

								  print "--Cache Already Exists\n\n";
								}
							}
						}		
				}
			}
			$this->utils->log("Ending Auto Crawl", "auto_crawl");

			if ($debug) { print "</pre>"; }
		}
	}	
	function pegasaas_error_handler($errno, $errstr, $errfile, $errline ) {
		switch ($errno){

			case E_ERROR: // 1 //
				$typestr = 'E_ERROR'; break;
			case E_WARNING: // 2 //
				$typestr = 'E_WARNING'; break;
			case E_PARSE: // 4 //
				$typestr = 'E_PARSE'; break;
			case E_NOTICE: // 8 //
				$typestr = 'E_NOTICE'; break;
			case E_CORE_ERROR: // 16 //
				$typestr = 'E_CORE_ERROR'; break;
			case E_CORE_WARNING: // 32 //
				$typestr = 'E_CORE_WARNING'; break;
			case E_COMPILE_ERROR: // 64 //
				$typestr = 'E_COMPILE_ERROR'; break;
			case E_CORE_WARNING: // 128 //
				$typestr = 'E_COMPILE_WARNING'; break;
			case E_USER_ERROR: // 256 //
				$typestr = 'E_USER_ERROR'; break;
			case E_USER_WARNING: // 512 //
				$typestr = 'E_USER_WARNING'; break;
			case E_USER_NOTICE: // 1024 //
				$typestr = 'E_USER_NOTICE'; break;
			case E_STRICT: // 2048 //
				$typestr = 'E_STRICT'; break;
			case E_RECOVERABLE_ERROR: // 4096 //
				$typestr = 'E_RECOVERABLE_ERROR'; break;
			case E_DEPRECATED: // 8192 //
				$typestr = 'E_DEPRECATED'; break;
			case E_USER_DEPRECATED: // 16384 //
				$typestr = 'E_USER_DEPRECATED'; break;

		}

		$message = $typestr.': '.$errstr.' in '.$errfile.' on line #'.$errline;

		global $pegasaas;
		if ($errno != E_NOTICE && $errno != E_WARNING && $errno != "") {
			$pegasaas->utils->log($message, "error");
		}
	}

	
	function get_image_data($post = "", $resource_id = "") {
		
		
		if ($resource_id == "") {
			$resource_id = $this->utils->get_object_id();
		}
		if ($post == "") {
			$post = $this->post;
		}
		
		
		$post_id = $post->ID;
		if (isset($_GET['pegasaas_debug']) && $_GET['pegasaas_debug'] == "1") {
			print "post_id={$post_id}\n";
			print "resource_id={$resource_id}\n";
		}
		
		if ($post->ID == "" && $resource_id != "") {
			$post = $this->utils->get_post_object($resource_id);
			if ($post->is_category) {
				if (isset($_GET['pegasaas_debug']) && $_GET['pegasaas_debug'] == "1") {
					print "YES is category of type {$post->category_post_type}\n";
				}
				$post->post_type = $post->category_post_type;
			}
			
			if ($post->ID == "") {
				@$post->ID = url_to_postid($resource_id);
			}
				//print sizeof($all_pages_and_posts);
			
		
				
			//need to add in handling here to check to see if it is a category
			
		} else if ($post->ID == "" && $resource_id == "") {
			return array("image_data" => "");
		}
	//	var_dump($post);
		//print "In get_critical_css with {$post} / {$resource_id}";

		$this->utils->log("get_image_data resource_id {$resource_id}", "image_data");
		$this->utils->log("get_image_data post->slug {$post->slug}  -- id {$post->ID}", "image_data");
		
			$debug_backtrace = debug_backtrace();
			$calling_file = explode("/", $debug_backtrace[0]['file']);
			$calling_file = array_pop($calling_file);
			$calling_function = $debug_backtrace[1]['function'];
			$calling_class = $debug_backtrace[1]['class'];
			$calling_line = $debug_backtrace[1]['line'];
			
			$debug_backtrace_string = "{$calling_file} ".($calling_class != "" ? $calling_class."->" : "")."{$calling_function}() line #{$calling_line}";

		$this->utils->log("image_data calling function {$debug_backtrace_string}", "image_data");
		
		
		// check to see if page level critical path CSS exists and i
		// if it does, if it is not stale, then use it
		$critical_css 			= $this->utils->get_object_meta($resource_id, 'image_data');
		
		if (is_array($critical_css) && array_key_exists("image_data", $critical_css) && strlen($critical_css['image_data']) > 0) {
			$page_level_css_exists = true;
			$critical_css['type'] = "page_level";
		}
		
		if (is_array($critical_css) && array_key_exists("built", $critical_css)) {
			$page_level_build_date = $critical_css['built']; 
		}
		
		if ($page_level_css_exists) {
			
			// if it is stale, request fresh cpcss for this page
			if ($page_level_build_date < strtotime($post->post_date)) {
				$existing_requests 		= get_option("pegasaas_pending_image_data_request", array());
				$existing_page_requests = array();
			
				// check to see if there is an existing queued request
				if (array_key_exists($resource_id, $existing_requests)) {
					$critical_css['queued'] = true;
				
				// if there is no existing queued request, then execute a request for critical path css
				} else {
					$critical_css['queued'] = $this->request_image_data("", $post, $resource_id);
				}			
				
				// rebuild
				$critical_css['status'] = 'Page Level Image Data Being Rebuilt';
				$critical_css['skip'] 	= true;
			} else {
				$critical_css['skip'] 	= false;
			}
		
			
		// if it does not exist, does the post type cpcss exist
		} else {
		//	var_dump($post);
			if ($post->ID === 0 || $post->ID == get_option("page_on_front")) {
				$post_type = "home_page"; 
				$post_type_url = $this->get_home_url();
				//print "x".$post->ID."/".get_option("page_on_front");
			} else {
				if ($post->post_type == "") {
					$post_type = get_post_type($post->ID);
				} else {
					$post_type = $post->post_type;
				}
				
				$post_type_obj = $this->utils->get_post_type_object($post_type);
				
				$post_type_url = get_permalink( $post_type_obj->ID );
				if (!strstr($post_type_url, $this->get_home_url())) {
					$post_type_url = $this->get_home_url()."/".$post_type_obj->post_name."/";
				}				
				//print "y".$post_type_url;
			}
			

		
			$critical_css 	= $this->utils->get_object_meta("post_type__".$post_type, "image_data");

			if (is_array($critical_css) && array_key_exists("image_data", $critical_css) && strlen($critical_css['image_data']) > 0) {
				$post_type_css_exists = true;
				
				$critical_css['type'] = "post_type";
				$critical_css['post_type'] = $post_type;
				//print "yes, it is good";
			}

			if (is_array($critical_css) && array_key_exists("built", $critical_css)) {
				$post_type_build_date = $critical_css['built']; 
			}			
			if ($post_type_css_exists) {
				
				$critical_css['skip'] = false;
			} else {
				$existing_requests 		= get_option("pegasaas_pending_image_data_request", array());
				$existing_page_requests = array();
			
				// check to see if there is an existing queued request
				if (array_key_exists("post_type__".$post_type, $existing_requests)) {
					$critical_css['queued'] = true;
				
				// if there is no existing queued request, then execute a request for critical path css
				} else {
					$post_type_url = str_replace($this->get_home_url(), "", $post_type_url);
					$critical_css['queued'] = $this->request_image_data("", "", $post_type_url,  $post_type);
				}						
				
				
				$critical_css['skip'] = true;
				$critical_css['status'] = 'Post Type Image Data Being Built';
				// request post type critical css
			}
		}
		
		
	// if we are not skipping, then condition the CPCSS
		if (!$critical_css['skip']) {
			
			$critical_css['image_data'] = json_decode(stripslashes($critical_css['image_data']), true);
			//$critical_css['css'] = str_replace('\"', '"', $critical_css['css']);
		//	$critical_css['css'] = str_replace("content:'\\\\f", "content:'\\f", $critical_css['css']);
		//	$critical_css['css'] = str_replace("content:'\\\\e", "content:'\\e", $critical_css['css']);
			
		}
			
		
		
		return $critical_css;

	}		
	
	
	function get_image_data_records($type) {	
		$all = get_option('pegasaas_image_data', array());
		$return = array();

		foreach ($all as $id => $item) {
			if (($type == "post_type" || $type == "all") && strstr($id, "post_type__")) {
			  $return["$id"] = $item;	
			
			}
			if (($type == "custom" || $type == "all") && !strstr($id, "post_type__")) {
			  $return["$id"] = $item;	
			
			}
			
		}
		return $return;
		
	}	
	
	
	function can_optimize() {
		return ($pegasaas->settings['limits']['monthly_optimizations_remaining'] > 0);
	}
	
	function is_standard() {
		return PEGASAAS_ACCELERATOR_TYPE == "standard";
	}

	function is_free() {
		return $this->settings['subscription'] != "" && $this->settings['settings']['cdn'] == "";
	}		

	function is_pro_edition() {
		return PEGASAAS_ACCELERATOR_TYPE == "pro";
	}	

	
	function is_pro() {
		return $this->settings['subscription'] != "" && $this->settings['settings']['cdn'] != "";
	}	
	
	function pre_handle_404() {
		//print "NO";
		//exit;
		
	}
	
	function handle_404() {
//print "404a";
			//wp_die();
		
		if (is_404()) {
			

			
			$requested_url = $_SERVER['REQUEST_URI'];
			$requested_url = $this->utils->strip_query_string($requested_url);
			
			$file_extension = $this->get_file_extension($requested_url);
			if (strstr($file_extension, "-optimized")) {
				$ngnix_file_mapping = true;
				
				$file_extension = str_replace("-optimized", "", $file_extension);
				$requested_url_ngnix_original = $requested_url;
				$requested_url = str_replace(".".$file_extension."-optimized", ".".$file_extension, $requested_url);
				
			} else if (strstr($file_extension, "optimized-")) {
				$ngnix_file_mapping = true;
				
				$file_extension = str_replace("optimized-", "", $file_extension);
				$requested_url_ngnix_original = $requested_url;
				$requested_url = str_replace(".optimized-".$file_extension, ".".$file_extension, $requested_url);				
			
			} else {
				$ngnix_file_mapping = false;
			}
			/*
			if (is_multisite() && !SUBDOMAIN_INSTALL) {
				
				$sub_directory_multi_site = true;
				
				
			
				// strip out the site location
				$requested_url = substr($requested_url, strpos($requested_url, PEGASAAS_CACHE_FOLDER));
				//print $this->utils->get_wp_location();
				//print PEGASAAS_CACHE_FOLDER;
			}
			*/
					//		$requested_url = substr($requested_url, strpos($requested_url, PEGASAAS_CACHE_FOLDER));
			$debug = true;
			//print $requested_url."<br>x";
			//exit;
			
			if (strstr($_SERVER['REQUEST_URI'], "/!/external-css,") !== false) {
				ob_end_clean();
				
		  		print $this->fetch_external_css();
					exit();									
				
			} else if ($file_extension == "css" || $file_extension == "js" ) {
				
				$headers = getallheaders();
				// if this is a request via the Pegasaas Fetch system then this truly is a file not found
				if (isset($_GET['test_404']) && $_GET['test_404'] == 1 || isset($headers["X-Pegasaas-Fetch-Request"])) {
					return;
				}
				
				// build path
				$href = $requested_url;
				
				
				$cache_folder = $this->utils->get_home_location().PEGASAAS_CACHE_FOLDER;
				//print "cache folder: $cache_folder<br>";
				//exit;
				
				// return a typical 404 if the file is not within the cache folder
				if (!strstr($href, $cache_folder)) {
					return;
				}
				$sanitized_href = str_replace($cache_folder, "", $href);
	
				$resource_built = $this->assert_local_minified_resource($this->get_home_url().$sanitized_href);

				if (!$resource_built) { 
					header("HTTP/1.1 404 Not Found", true);
					exit; // send 404 response
				} else {
					$file =  PEGASAAS_CACHE_FOLDER_PATH."{$sanitized_href}";
					
					sleep(1);
					if (@file_exists($file)) {
						header("Location: {$requested_url}");
					}					
				}
			

				
			} else if ($file_extension == "ttf" || $file_extension == "eot"  || $file_extension == "woff"  || $file_extension == "woff2"   || $file_extension == "svg" ) {
				
				$headers = getallheaders();
				// if this is a request via the Pegasaas Fetch system then this truly is a file not found
				if (isset($_GET['test_404']) && $_GET['test_404'] == 1 || isset($headers["X-Pegasaas-Fetch-Request"])) {
					return;
				}
				
				// build path
				$href = $requested_url;

				
				$cache_folder = $this->utils->get_home_location().PEGASAAS_CACHE_FOLDER;

				// return a typical 404 if the file is not within the cache folder
				if (!strstr($href, $cache_folder)) {
					return;
				}
				
				$sanitized_href = str_replace($cache_folder, "", $href);
				
				$resource_built = $this->assert_local_cache_resource($this->get_home_url().$sanitized_href);
				
				if (!$resource_built) { 
					//print "resource not built: $sanitized_href";
					
					return; // send 404 response
				} else {
				
				
					$file =  PEGASAAS_CACHE_FOLDER_PATH."{$sanitized_href}";
					
					sleep(1);
					if (@file_exists($file)) {
						header("Location: {$requested_url}");
					}					
				}
			

				
								
			} else if ($file_extension == "png" || $file_extension == "jpg" || $file_extension == "jpeg" || $file_extension == "gif" || $file_extension == "ico") {
			
				$headers = getallheaders();
				
				
			
				
				
				// if this is a request via the Pegasaas Fetch system then this truly is a file not found
				if (isset($_GET['test_404']) && $_GET['test_404'] == 1 || isset($headers["X-Pegasaas-Fetch-Request"])) {
					return;
				}
				
				$basic_image_optimization = $this->settings['settings']['basic_image_optimization'];
				if ($basic_image_optimization) {
					
					$optimizations = get_option('pegasaas_image_optimizations', array());
					$this_month = date("Y-m");
					$this_months_optimizations = $optimizations["$this_month"];
					
					if ($basic_image_optimization['status'] == 1 && (count($this_months_optimizations) < $basic_image_optimization['images_per_month'] || $basic_image_optimization['images_per_month'] == 9999) ) {
						$optimizations_available = true;
						$max_image_size = $basic_image_optimization['max_image_size'];
						
					}
				} else {
					
					
					$optimizations_available = true;
					$max_image_size = $this->settings['settings']['image_optimization']['max_image_size'];

				}				
			
				
				// build path
				$href = $requested_url;
				if ($debug) { echo "Requested URL: {$href}<br>"; }
				//$content_path = str_replace($this->get_home_url(), "", content_url());
				$cache_folder = $this->utils->get_home_location().PEGASAAS_CACHE_FOLDER;
				if ($debug) { echo "Content Path: {$content_path}<br>"; }
				if ($debug) { echo "Cache Folder: {$cache_folder}<br>"; }
				if ($debug) { echo "PEGASAAS_CACHE_FOLDER: ".PEGASAAS_CACHE_FOLDER."<br>"; }
				if ($debug) { echo "PEGASAAS_CACHE_FOLDER_PATH: ".PEGASAAS_CACHE_FOLDER_PATH."<br>"; }
				if ($debug) { echo "PEGASAAS_CACHE_FOLDER_URL: ".PEGASAAS_CACHE_FOLDER_URL."<br>"; }
				if ($debug) { echo "home_path: ".$this->get_home_path()."<br>"; }
				if ($debug) { echo "home_location: ".$this->utils->get_home_location()."<br>"; }

				$sanitized_href = str_replace($cache_folder, "", $href);
				
				
			    if ($debug) { echo "Sanitized HREF: {$sanitized_href}<br>"; }
				
				$home_path = $this->get_home_path();
				$root_path = substr($home_path, 0, strrpos($home_path, $this->utils->get_home_location()));
				if ($debug) { echo "home location strrpos: ".(strrpos($home_path, $this->utils->get_home_location()))."<br>"; }
				if ($debug) { echo "root path: ".$root_path."<br>"; }

				//$original_filename 	= rtrim($root_path ,"/").$sanitized_href;
				$original_filename 	= rtrim($this->get_home_path() ,"/").$sanitized_href;
				

				$original_size 	= filesize($original_filename);
				
				$file_exists = file_exists($original_filename);

				if ($debug) { echo "Original Filename: {$original_filename}<br>"; }
				// attempt to strip out user folders (/~username/) , if the file does not exist
				if (!$file_exists && strstr($original_filename, "/~")) {
					$original_filename = preg_replace('/\/~(.*?)\//', '/', $original_filename);

					$file_exists = file_exists($original_filename);
				}				
				
				
				// test for original file name stripping out width/height/args
				$cleaned_original_filename = $this->strip_image_dimensions_from_filename($original_filename);
				
				if ($cleaned_original_filename != $original_filename) {
					$file_exists = file_exists($cleaned_original_filename);
					
					if ($file_exists) {
						$original_size 	= filesize($cleaned_original_filename);
					}					
				}	
				
				if (!$file_exists) {
					if ($debug) { echo "File Not Found Locally"; exit; }
					return;
				} else {
					if ($debug) {
						echo "File Found<br>";
					}
					
				}	
				
				if ($max_image_size <= $original_size) {
					$optimizations_available = false;
					$exceeds_maximum_image_size = true;
				}
				
				
				
				if ($ngnix_file_mapping) {
					
					
				}		
				
				// just store locally 
				if ($optimizations_available) {
					$resource_built = $this->assert_local_optimized_image($this->get_home_url().$sanitized_href);

					$this_month = date("Y-m");
					
					$original_filename 	= rtrim($this->get_home_path() ,"/").$sanitized_href;
					if (false && $ngnix_file_mapping) {
						$optimized_filename = rtrim($this->get_home_path() ,"/").$requested_url_ngnix_original;
						$optimized_filename_not_renamed = rtrim($this->get_home_path() ,"/").$requested_url;
						rename($optimized_filename_not_renamed, $optimized_filename); 
						
					} else {
						$optimized_filename = rtrim($this->get_home_path() ,"/").$requested_url;
					}
					
					
					$original_size 	= filesize($original_filename);
					$optimized_size = filesize($optimized_filename);
					
					// record image optimization
					$this->utils->semaphore("pegasaas_image_optimization");
					$optimizations = get_option('pegasaas_image_optimizations', array());
					$optimizations["$this_month"][] = array("file" => $sanitized_href, "original_size" => $original_size, "optimized_size" => $optimized_size); 
					update_option('pegasaas_image_optimizations', $optimizations);
					$this->utils->release_semaphore("pegasaas_image_optimization");
					
					// record cached image
					$this->utils->semaphore("pegasas_image_cache");
					$cached_images = get_option('pegasaas_image_cache', array());
					$cached_images["{$sanitized_href}"] = array("optimized" => true, "when_cached" => time(), "original_size" => $original_size, "optimized_size" => $optimized_size);
					update_option("pegasaas_image_cache", $cached_images);
					$this->utils->release_semaphore("pegasas_image_cache");
					
					
					
					
				} else {
					$resource_built = $this->assert_local_optimized_image($this->get_home_url().$sanitized_href, false, $exceeds_maximum_image_size);
					
					if (false && $ngnix_file_mapping) {
						$stored_filename = rtrim($this->get_home_path() ,"/").$requested_url_ngnix_original;
						$stored_filename_not_renamed = rtrim($this->get_home_path() ,"/").$requested_url;
						rename($stored_filename_not_renamed, $stored_filename); 
						
					} 
					
					// record cached image
					$this->utils->semaphore("pegasas_image_cache");
					$cached_images = get_option('pegasaas_image_cache', array());
					$cached_images["{$sanitized_href}"] = array("optimized" => false, "when_cached" => time(), "original_size" => $original_size, "optimized_size" => $optimized_size);
					update_option("pegasaas_image_cache", $cached_images);
					$this->utils->release_semaphore("pegasas_image_cache");				
					
				}
				
				if ($this->cache->cloudflare_exists()) {
					$this->cache->purge_cloudflare($requested_url);
				}
					
			

				if (!$resource_built) { 
					header("Location: ".$this->get_home_url().$sanitized_href);
					
					
					return; // send 404 response
				} else {
					if (false && $ngnix_file_mapping) {
						$sanitized_href = str_replace(".{$file_extension}", ".{$file_extension}-optimized", $sanitized_href);
					}
					$file =  PEGASAAS_CACHE_FOLDER_PATH."{$sanitized_href}";
					sleep(1);
					if (@file_exists($file)) {
						
						if (false && $ngnix_file_mapping) {
							header("Location: {$requested_url_ngnix_original}");
						} else {
						
							header("Location: {$requested_url}");
						}
					
						
					}					
				}
			

				
				
			} 
	
		}
	}

	function strip_image_dimensions_from_filename($filename) {
	
				if (strstr($filename, "---")) { 

					$pattern = '/\-\-\-([\d]*?)x([\d]*?)([^\d])/';
					$matches = array();
					preg_match($pattern, $filename, $matches);
					$width = $matches[1];
					$height = $matches[2];
					$last_char = $matches[3];
			
					if ($width != "" && $height != "") {

					
						$filename = str_replace($matches[0], $matches[3], $filename);
						$have_dimensions = true;

						$pattern = '/\-\-\-(.*?)\-\-(.*?)\./'; 

						//print $source_file;
						$matches = array();
						preg_match($pattern, $filename, $matches);
						$command = $matches[1];
						$command_arg = $matches[2];

						if ($command != "" && $command_arg != "") {
							$filename = str_replace($matches[0], ".", $filename);

						}
					}

				}	
		
		return $filename;
	}
	
	function assert_local_optimized_image($requested_url, $optimize = true, $exceeds_maximum_image_size = false) {
		global $pegasaas;
		$debug = false || (isset($_GET['api-key']) && isset($_GET['pegasaas-debug']) && $_GET['pegasaas-debug'] == "local-optimized" && $pegasaas->settings['api_key'] == $_GET['api-key']);
		if ($debug) { echo "Requested URL: {$requested_url}<br>";  }
		$requested_url = $this->utils->strip_query_string($requested_url);
		
		// build path
		$href = $requested_url;
		$source_path = str_replace($this->get_home_url(), "", $href);
		$stripped_filename   = $this->strip_image_dimensions_from_filename($requested_url);
				
		$optimization_server = "https://".$this->settings['installation_id'].".".PEGASAAS_ACCELERATOR_CACHE_SERVER;
		//$optimized_url 		 = $optimization_server.rtrim($this->utils->get_wp_location(), '/').$source_path;
		$url_parts = parse_url($this->get_home_url());
		//unset($url_parts['port']);
		
		
		$optimized_url 		 = $optimization_server.rtrim(@$url_parts['path'], '/').$source_path;
		
	
		if ($debug) { echo "Requesting: {$optimized_url}<br>"; }

		// get the original source file
		if ($optimize) {
			$file_contents = $this->utils->get_file($optimized_url, $status_code);
			$asset_status = $status_code;
		} else {
			$file_contents = $this->utils->get_file($stripped_filename, $status_code);
			if ($exceeds_maximum_image_size) {
				$asset_status = 310;
			} else {
				$asset_status = 311;
			}
		}
		$original_file = trailingslashit($this->get_home_path()).ltrim($this->strip_image_dimensions_from_filename($source_path), '/');
		if ($debug) { echo "Original File: ".$original_file."<br>";  }
		if ($debug) { echo "Size Of File: ".strlen($file_contents)."<br>";  }
		if ($debug) { echo "Size Of Original: ".filesize($original_file)."<br>";  }
		if ($debug && false) { echo "Contents: $file_contents <br>"; }
		if ($debug) { echo "Status: $asset_status <br>"; }

		$is_larger_than_original = strlen($file_contents) >= filesize($original_file);
	
		if ($debug) { echo "Optimized is larger: {$is_larger_than_original} <br>"; }

		if ($status_code == -1 || $is_larger_than_original) {

			// attempt to fetch local and store that as the cached file instead
			if (file_get_contents(__FILE__)) {
				if ($asset_status == 310 || $asset_status == 311) {
				} else if ($is_larger_than_original) {
					$asset_status = 309; 
				} else {
					$asset_status = 304;
				}
				$remapped_filename = $stripped_filename;
				$remapped_filename = str_replace($this->get_home_url("", "https")."/", $this->get_home_path(), $remapped_filename);
				$remapped_filename = str_replace($this->get_home_url("", "http")."/", $this->get_home_path(), $remapped_filename);
				
				$file_contents = file_get_contents($remapped_filename);

			
			} 
			
			// if we cannot fetch that file, then instead attempt to use one of the placeholder images
			if ($file_contents == "") {
				$asset_status = 404;
			   
				$file_contents = " ";
				$file_extension = $this->get_file_extension($requested_url);
				$file_extension = str_replace("-optimized", "", $file_extension);
				$file_extension = str_replace("optimized-", "", $file_extension);
				if ($file_extension == "jpg") {
					$file_contents = file_get_contents(PEGASAAS_ACCELERATOR_DIR."assets/images/placeholders/404.jpg");
				} else if ($file_extension == "png") {
					$file_contents = file_get_contents(PEGASAAS_ACCELERATOR_DIR."assets/images/placeholders/404.png");
				} else if ($file_extension == "gif") {
					$file_contents = file_get_contents(PEGASAAS_ACCELERATOR_DIR."assets/images/placeholders/404.gif");
		
				}
				
			}
			
		}

		
		if ($file_contents != "") {
			
			$file_extension = $this->get_file_extension($requested_url);	
			$file =  PEGASAAS_CACHE_FOLDER_PATH."{$source_path}";
			
			$path = substr($file, 0,strrpos($file, '/'));
			
			if (!is_dir($path)) {
				$this->cache->mkdirtree($path, 0755, true);
			}
			
			$destination_file_name 	=  PEGASAAS_CACHE_FOLDER_PATH."{$source_path}";	
			if ($debug) { echo "Storing to: {$destination_file_name}<br>"; exit; }
			$fp	= @fopen($destination_file_name, "w");
					
		  	if ($fp) { 
				fwrite($fp, $file_contents);
				
				fclose($fp);
				$optimized_path = PEGASAAS_CACHE_FOLDER_URL."/{$source_path}";
				$pegasaas->utils->log_local_asset($requested_url, $optimized_path, $asset_status);

				return true;
			} else {
				return false;
			}
		} else if (false) {
			// no longer store a blank file, because already pre-detect existing file
			
			
			// store a blank file
			$file_extension = $this->get_file_extension($requested_url);
			
			
			$file =  PEGASAAS_CACHE_FOLDER_PATH."{$source_path}";
			
			$path = substr($file, 0,strrpos($file, '/'));
			
			if (!is_dir($path)) {
				$this->cache->mkdirtree($path, 0755, true);
			}
			
			$destination_file_name 	=  PEGASAAS_CACHE_FOLDER_PATH."/{$source_path}";		
			$fp	= @fopen($destination_file_name, "w");
					
		  	if ($fp) { 
				fwrite($fp, $file_contents);
				fclose($fp);
				return false;
			} else {
				return false;
			}		
			
			return false;
		} else {
			return false;
		}
	}

	function assert_local_cache_resource($requested_url) {
		global $pegasaas;
		$requested_url = $this->utils->strip_query_string($requested_url);
	
		// build path
		$href = $requested_url;
		$source_path = str_replace($this->get_home_url(), "", $href);
		
		$file_extension = $this->get_file_extension($requested_url);
		if (strstr($file_extension, "-optimized")) {
			$ngnix_file_mapping = true;
			$file_extension = str_replace("-optimized", "", $file_extension);
			$href = str_replace(".".$file_extension."-optimized", ".".$file_extension, $href);
		} else if (strstr($file_extension, "optimized-")) {
			$ngnix_file_mapping = true;
			$file_extension = str_replace("optimized-", "", $file_extension);
			$href = str_replace(".optimized-".$file_extension, ".".$file_extension, $href);

		} else {
			$ngnix_file_mapping = false;
		}

		// get the original source file
		
		$file_contents = $this->utils->get_file($href);
	//	print "href: $href";
	//	return;
		var_dump($file_contents);
		exit; 
		if ($file_contents != "") {
			
			
			
			global $four_oh_four_source;
			// pass along via globa, the original source path,
			// in order to map the relative
			// location of any referenced resources
			$four_oh_four_source = $source_path;		
			
			$file =  PEGASAAS_CACHE_FOLDER_PATH."{$source_path}";
			
			//print "okay? $file\n";
			//return;
			$path = substr($file, 0,strrpos($file, '/'));
			
			if (!is_dir($path)) {
				$this->cache->mkdirtree($path, 0755, true);
			}
			
			$destination_file_name 	=  PEGASAAS_CACHE_FOLDER_PATH."{$source_path}";		
			$fp	= @fopen($destination_file_name, "w");
					
		  	if ($fp) { 
	
				fwrite($fp, $file_contents);
				fclose($fp);
				
				$optimized_path = PEGASAAS_CACHE_FOLDER_URL."{$source_path}";
				$asset_status = 200;
				$pegasaas->utils->log_local_asset($requested_url, $optimized_path, $asset_status);
				
				return true;
			} else {
				return false;
			}
		} else {
			return false;
		}
	}	
	
	
	function assert_local_minified_resource($requested_url) {
		global $pegasaas;
		$debug = false || (isset($_GET['api-key']) && isset($_GET['pegasaas-debug']) && $_GET['pegasaas-debug'] == "local-minified" && $pegasaas->settings['api_key'] == $_GET['api-key']);

		$requested_url = $this->utils->strip_query_string($requested_url);
		if ($debug) { echo "Requested URL: {$requested_url}<br>";  }

		// build path
		$href = $requested_url;
		$source_path = str_replace($this->get_home_url(), "", $href);
		
		if ($debug) { echo "Requesting: {$href}<br>"; }

		// get the original source file
		
		$file_contents = $this->utils->get_file($href, $asset_status);
		
		if ($asset_status == 404) { 
		   $file_contents = "/* the original source file ({$requested_url}) was not found */";
		} 
		if ($file_contents == "") {
			$file_contents = "/* empty */";
		}
		
		if ($debug && false) { echo "File Contents: {$file_contents}<br>"; }
		if ($debug) { echo "File Contents size: ".strlen($file_contents)."<br>"; }
		if ($file_contents != "") {
			
			$file_extension = $this->get_file_extension($requested_url);
			
			global $four_oh_four_source;
			// pass along via global, the original source path,
			// in order to map the relative
			// location of any referenced resources
			$four_oh_four_source = $source_path;
			if ($file_extension == "css") {
				$file_contents = $this->minify_css($file_contents);
			} else if ($file_extension == "js") {
				
				$file_contents = $this->minify_js($file_contents);
				
				if ($this->settings['settings']['avada']['status'] == 1) {
					$file_contents = str_replace("jQuery(document).ready(", "jQuery(window).load(", $file_contents);
				} 
			}
					
			
			$file =  PEGASAAS_CACHE_FOLDER_PATH."{$source_path}";
			
			//print "okay? $file\n";
			//return;
			$path = substr($file, 0,strrpos($file, '/'));
			
			if (!is_dir($path)) {
				$this->cache->mkdirtree($path, 0755, true);
			}
			
			$destination_file_name 	=  PEGASAAS_CACHE_FOLDER_PATH."{$source_path}";		
			$fp	= @fopen($destination_file_name, "w");
			if ($debug) { echo "Storing to: {$destination_file_name}<br>";}
		
		  	if ($fp) { 
				fwrite($fp, $file_contents);
				fclose($fp);

				$optimized_path = PEGASAAS_CACHE_FOLDER_URL."{$source_path}";
				
				$pegasaas->utils->log_local_asset($requested_url, $optimized_path, $asset_status);
				if ($debug) { 
				  exit;
				}
				return true;
			} else {
				return false;
			}
		} else {
			return false;
		}
	}
		
	
	
	function minify_css($css) {
		// hard code background urls appropriately
		$pattern = "/url\((.*?)\)/";
	
		$css = preg_replace_callback($pattern, 'PegasaasAccelerator::fix_url_pattern', $css);		 
		if ($this->settings['settings']['remove_query_strings']['status'] != 0) {
			$css = $this->strip_query_strings_from_css($css);
		}
		
		//$css = "NOPE".$css;
		$css = preg_replace('!/\*.*?\*/!s','', $css);
		$css = preg_replace('/\n\s*\n/',"\n", $css);
		
		// space
		$css = preg_replace('/[\n\r \t]/',' ', $css);
		$css = preg_replace('/ +/',' ', $css);
		$css = preg_replace('/ ?([,:;{}]) ?/','$1',$css);
		
		// trailing;
		$css = preg_replace('/;}/','}',$css);
		
		// fix unescaped slash
		$css = str_replace('content:"\\"}','content:"\\\\"}',$css);

		return $css;
		
	}	
	/* this is an expensive function call */
	/* during testing, given previous page excution being about 100ms, the call to JSMin::minify takes an additional 80ms */
	function minify_js($js, $buffer = "") {
		$debug = $buffer != "";

		if ($debug) { $buffer .= "\n".$this->condition_comment_codes($this->utils->get_total_page_build_time(false, "minify_js:1")); }

		require_once PEGASAAS_ACCELERATOR_DIR."assets/jsmin/jsmin.php";
		if ($debug) { $buffer .= "\n".$this->condition_comment_codes($this->utils->get_total_page_build_time(false, "minify_js:2")); }

		
				$js = str_replace("- ++", "-PEGASAASREQUIREDSPACE++", $js);
				$js = str_replace("- --", "-PEGASAASREQUIREDSPACE--", $js);
				$js = str_replace("+ --", "+PEGASAASREQUIREDSPACE--", $js);
				$js = str_replace("+ ++", "+PEGASAASREQUIREDSPACE++", $js);
				$js = str_replace("+ +", "+PEGASAASREQUIREDSPACE+", $js);
				$js = str_replace("+ -", "+PEGASAASREQUIREDSPACE-", $js);
				$js = str_replace("- -", "-PEGASAASREQUIREDSPACE-", $js);
				$js = str_replace("- +", "-PEGASAASREQUIREDSPACE+", $js);

		
	
		if ($debug) { $buffer .= "\n".$this->condition_comment_codes($this->utils->get_total_page_build_time(false, "minify_js:3")); }
		try {
			$minified_js = JSMin_X::minify($js);
		} catch (JSMinException $e) {
			$minified_js = $js;
		}
		
		$minified_js = str_replace("PEGASAASREQUIREDSPACE", " ", $minified_js);
		
		if ($debug) { $buffer .= "\n".$this->condition_comment_codes($this->utils->get_total_page_build_time(false, "minify_js:4")); }

		if ($debug) {
			return array("minified_js" => $minified_js, "buffer" => $buffer);
		} else {
			return $minified_js;
		}
	}	
	function deactivate() {
		// remove cron variables
		$this->clear_cron_events();

		// clear local cache
		$this->cache->clear_pegasaas_file_cache();
		
		// communicate to the api that we are disabling
		$this->disable();
		
		// clear local variables
		$this->clear_pegasaas_variables();
		
	}

	function clear_cron_events() {
		wp_clear_scheduled_hook("pegasaas_auto_crawl");
		wp_clear_scheduled_hook("pegasaas_pickup_data");
		wp_clear_scheduled_hook("pegasaas_purge_unoptimized_cached_images");
		wp_clear_scheduled_hook("pegasaas_auto_clear_page_cache_weekly");
		wp_clear_scheduled_hook("pegasaas_auto_clear_page_cache_monthly");
	}
	
	function clear_pegasaas_variables() {
		
		
		// clear all page-level settings 
		$all_pages = $this->utils->get_all_pages_and_posts();
		foreach ($all_pages as $page) {
			$this->utils->delete_object_meta($page->slug, "accelerator_overrides");
		}
		
		$this->utils->clear_all_semaphores();
		$this->clear_all_data();
		$this->cache->clear_remote_cache();
		
		delete_option("pegasaas_settings");
		delete_option("pegasaas_when_db_last_optimzed");
		delete_option("pegasaas_limits_check_time");
		delete_option("pegasaas_cache_map");
		delete_option("pegasaas_accelerated_pages");
		delete_option("pegasaas_accelerator_curl_ssl_verify");
		delete_option("pegasaas_accelerator_ignore_ssl_warning");
		delete_option("pegasaas_accelerator_last_curl_error");
		delete_option("pegasaas_accelerated_pages");
		delete_option("pegasaas_accelerator_update_version");
		delete_option("pegasaas_accelerator_when_last_checked_for_update");
		delete_option("pegasaas_image_cache");
		delete_option("pegasaas_image_optimizations");
		delete_option("pegasaas_accelerator_dismiss_upgrade_box");
		delete_option("pegasaas_blog_home_page_accelerated");
		delete_option("pegasaas_blog_categories_accelerated");
		delete_option("pegasaas_woocommerce_product_tags_accelerated");
		delete_option("pegasaas_woocommerce_product_categories_accelerated");

		
		
		delete_option("pegasaas_logging_log_submit_scans");
		delete_option("pegasaas_logging_log_server_info");
		delete_option("pegasaas_logging_log_submit_benchmark_scans");
		delete_option("pegasaas_logging_log_process_pagespeed_scans");
		delete_option("pegasaas_logging_log_process_benchmark_scans");
		delete_option("pegasaas_logging_log_semaphores");
		delete_option("pegasaas_logging_log_html_conditioning");
		delete_option("pegasaas_logging_log_cpcss");
		delete_option("pegasaas_logging_log_image_data");
		delete_option("pegasaas_logging_log_api");
		delete_option("pegasaas_logging_log_pickup_queued_requests");
		delete_option("pegasaas_logging_log_auto_crawl");
		delete_option("pegasaas_logging_log_auto_clear_page_cache");
		delete_option("pegasaas_logging_log_script_execution_benchmarks");
		delete_option("pegasaas_logging_log_caching");
		delete_option("pegasaas_logging_log_file_permissions");
		delete_option("pegasaas_logging_log_cloudflare");
		delete_option("pegasaas_logging_log_varnish");

		delete_option("pegasaas_cloudflare_api_key");
		delete_option("pegasaas_cloudflare_account_email");
		delete_option("pegasaas_cloudflare_authorization_type");
		delete_option("pegasaas_cloudflare_zone_id");
		
		delete_option("pegasaas_when_http_auth_last_checked");
		delete_option("pegasaas_http_auth_status");
		delete_option("pegasaas_server_ip_via_remote_endpoint");
		
		delete_option("pegasaas_when_ips_last_checked");
		delete_option("pegasaas_api_ips");
	
		$this->db->delete("pegasaas_performance_scan", array());
		$this->db->delete("pegasaas_api_request", array());
		$this->db->delete("pegasaas_page_config", array());
		$this->db->delete("pegasaas_static_asset", array());
		$this->db->delete("pegasaas_page_cache", array()); 

		
	}
	
	
	

	
	function get_current_version() {
		if (!function_exists("get_plugin_data")) {
			include("includes/plugin.php");
		}		
		$plugin = get_plugin_data(PEGASAAS_ACCELERATOR_DIR."pegasaas-accelerator-wp.php");
		return $plugin['Version'];
	}
	
	function is_development_mode_request() {
		return isset($_GET['inspect-web-perf']);
	}
	
	function in_development_mode() {
		$development_mode_expiry = get_option("pegasaas_development_mode", 0); // will be a time-date stamp, or -1
		
		if ($this->settings['status'] == 1) {
			// if -1, then this is the "indefinitely in development mode" setting
			if ($development_mode_expiry == -1) {
				return true;

			} else {
				// return whether if the time is currently earlier than the expiry time-date stamp
				return time() < $development_mode_expiry;
			}
		} else {
			return false;
		}
		
	}
	
	function in_live_mode() {
		$development_mode_expiry = get_option("pegasaas_development_mode", 0); // will be a time-date stamp, or -1
		
		if ($this->settings['status'] == 1) {
			// if -1, then this is the "indefinitely in development mode" setting
			if ($development_mode_expiry == -1) {
				return false;

			} else {
				// return whether if the time is currently earlier than the expiry time-date stamp
				return time() > $development_mode_expiry;
			}
		} else {
			return false;
		}
		
	}
	
	function in_diagnostic_mode() {

		if ($this->settings['status'] == 2 || $this->settings['status'] == 0) {
			return true;
			
		} 
		
		return false;
		
	}	

	function shutdown() { 
		
		if (!is_admin() && $this->output_buffer_mode == "functionless") {

			if ($this->disabled) {
				return;
			}
			
			$handlers = ob_list_handlers();
			
			$buffer = "";  
		
			$output_levels = ob_get_level(); 
			
			for ($i = 0; $i < $output_levels; $i++) { 
				
				
				if ($handlers[$i] === 'N2WordpressAssetInjector::output_callback') {
					$buffer = N2WordpressAssetInjector::platformRenderEnd($buffer);
				  
				} else if ($handlers[$i] == "C_Photocrati_Resource_Manager::output_buffer_handler") {
					 C_Photocrati_Resource_Manager::$instance->buffer = $buffer;
					 $buffer = C_Photocrati_Resource_Manager::$instance->output_buffer();
				
				} else if ($handlers[$i] == "hefo_callback") {
					$buffer = hefo_callback($buffer);
				
				} else {
					$buffer = ob_get_clean().$buffer; 
				}
				
				
	
			}
			

			
			
			$this->output_buffer = $buffer;
			
			if ($this->is_on_excluded_page()) {
				
				header("X-Pegasaas-Message: No Acceleration Performed");
				header("X-Pegasaas-Reason: On Excluded Page");
				
				print $buffer;
				
			} else if (($this->settings['status'] == 0 || $this->settings['status'] == 2) && $_GET['accelerate'] != "on") {
				header("X-Pegasaas-Message: No Acceleration Performed");
				header("X-Pegasaas-Reason: In Diagnostic Mode");
				print $buffer;
			
			} else if ($this->in_development_mode() && $_GET['accelerate'] != "on") {
				header("X-Pegasaas-Message: No Acceleration Performed");
				header("X-Pegasaas-Reason: In Development Mode");
				print $buffer;
			
			} else {
				
				ob_start(array($this,'fatal_error_handler'));

				try {
				
					if (sizeof($handlers) > 1) {
						ob_start();
					}

					
					print $this->sanitize_output($buffer);

				// try/catch of (Error $error) only supported in PHP 7+
				// The fallback method is to wrap the sanitize output with a "fatal_error_handler" output buffer trap function
				} catch (Error $error) {

					$this->pegasaas_error_handler(E_ERROR, $error->getMessage(), $error->getFile(), $error->getLine());
					print $buffer;
					print "<!-- pegasaas://accelerator -- fatal error detected, sanitize output aborted -->";
				}
			}
			
		} 
	}
	
	function fatal_error_handler($buffer) {
		$error = error_get_last();
    	if ($error['type'] == 1){
			$message = 'E_ERROR: '.$error['message'].' in '.$error['file'].' on line #'.$error['line'];
			$this->utils->log($message, "error");
			$buffer = $this->output_buffer;
			$buffer .= "<!-- pegasaas://accelerator -- fatal error detected, sanitize output aborted -->";
			return $buffer;
		} else {
			return $buffer;
		}
	}
	
	function set_post(){     
		global $post;
		global $wp_query;

		if (!isset($post) || $post == NULL) {
			// save the current post to this object
			$this->post = $wp_query->get_queried_object();
			
			if ($this->post->ID == '0') {
				if (get_option("show_on_front") == "posts") {
				} else if (get_option("show_on_front") == "page") {
					$this->post = get_post(get_option("page_on_front"));
				}					
			}
			if ($this->post != NULL) {
				$slug = "/";
				if ($this->post->post_name != "/") {
					$permalink = get_permalink($this->post->ID);
					$permalink = str_replace($this->get_home_url(), "", $permalink);
					$slug = $permalink;
				} 
				$this->post->slug = $slug;
			}
		}		
	}
	
	function admin_init() {
		parse_str($_SERVER['QUERY_STRING'], $params);
		if (array_key_exists("page", $params) && ($params["page"] == "rlrsssl_really_simple_ssl")) {
            $this->resolve_conflict("rlrsssl_really_simple_ssl");
        }
		
	}
	
	function init() {

		global $pagenow;
		global $post;
	

		
		if ('plugins.php' === $pagenow) {
			add_action('admin_footer', array($this, 'pegasaas_deactivation_exit_survey'));
		}		
		
		load_plugin_textdomain( 'pegasaas-accelerator', PEGASAAS_ACCELERATOR_DIR . 'lang', 
							   basename( PEGASAAS_ACCELERATOR_DIR ) . '/lang' );
		
		

		// set up cron for pickup
		$this->register_cron_events();
		$this->db->assert_structure();
				
		add_action( 'admin_init', array( $this->interface, 'setup_page_post_hooks' ) );
	
		// we do not want to execute anything else if we are doing a cron job
		if ( defined( 'DOING_CRON' ) ) {
    		return;
		}
		
		if (is_admin()) {
			
			if ( (isset($_POST['output']) && $_POST['output'] == "raw") || (isset($_GET['output']) && $_GET['output'] == "raw") ) {
				
				
				ob_start();
			}
			if (isset($_POST['c']) && $_POST['c'] == 'view-diagnostics') { 
				setcookie("view_diagnostics", true);
				$this->view_diagnostics = true;

			} else if(isset($_COOKIE['view_diagnostics']) ){
				$this->view_diagnostics = $_COOKIE['view_diagnostics'];
			}

			add_action('admin_enqueue_scripts', array($this->interface, 'admin_enqueue'));
			add_action('admin_footer', 			array($this->interface, 'pegasaas_admin_footer'));
			
		} else {
			add_action('wp_enqueue_scripts', 	array($this->interface, 'frontend_enqueue'));
		}
		
	

		// set up admin menus
		add_action( 'admin_menu', 				array($this->interface, 'update_administrative_menu'));
		add_action( 'admin_bar_menu', 			array($this, 'admin_post_commands'), 99);
		add_action( 'admin_bar_menu', 			array($this->interface, 'add_toolbar_items'), 100);

		// add links under plugin name on plugin page
		add_filter('plugin_action_links', 					array($this->interface,'pegasaas_plugin_action_links'), 10, 2);

		// deactivation exit survey
		add_action( 'wp_ajax_pegasaas_send_exit_survey', 	array($this, 'pegasaas_send_exit_survey'));
		
		// core enable/disable/feature ajax calls
		add_action( 'wp_ajax_pegasaas_api_key_check',  					array($this->api, 'pegasaas_api_key_check') );
		add_action( 'wp_ajax_pegasaas_enable_feature',  				array($this, 'pegasaas_enable_feature') );
		add_action( 'wp_ajax_nopriv_pegasaas_sync_settings',  			array($this->api, 'pegasaas_sync_settings') );
		add_action( 'wp_ajax_pegasaas_change_system_mode',  					array($this, 'pegasaas_change_system_mode') );

		add_action( 'wp_ajax_pegasaas_disable_accelerator_for_page',  	array($this, 'pegasaas_disable_accelerator_for_page') );
		add_action( 'wp_ajax_pegasaas_enable_accelerator_for_page',  	array($this, 'pegasaas_enable_accelerator_for_page') );
		add_action( 'wp_ajax_nopriv_pegasaas_fetch_accelerated_pages_list',  	 array($this, 'pegasaas_fetch_accelerated_pages_list') );
		add_action( 'wp_ajax_pegasaas_get_ob_environment',  	 array($this->api, 'pegasaas_get_ob_environment') );

		
		// caching 
		add_action( 'wp_ajax_pegasaas_clear_page_cache',  				array($this->cache, 'pegasaas_clear_page_cache') );
		add_action( 'wp_ajax_pegasaas_build_page_cache',  				array($this->cache, 'pegasaas_build_page_cache') );
		add_action( 'wp_ajax_pegasaas_clear_js_cache',  				array($this->cache, 'pegasaas_clear_js_cache') );
		add_action( 'wp_ajax_pegasaas_clear_css_cache',  				array($this->cache, 'pegasaas_clear_css_cache') );
		add_action( 'wp_ajax_nopriv_pegasaas_remote_clear_page_cache', 	array($this->cache, 'pegasaas_remote_clear_page_cache'));
		add_action( 'wp_ajax_nopriv_pegasaas_remote_clear_cloudflare_cache', 	array($this->cache, 'pegasaas_purge_all_cloudflare_cache'));
		add_action ('wp_ajax_pegasaas_purge_all_html_cache', 				array($this->cache, 'pegasaas_purge_all_html_cache'));
		add_action ('wp_ajax_pegasaas_purge_all_local_image_cache', 		array($this->cache, 'pegasaas_purge_all_local_image_cache'));
		add_action ('wp_ajax_pegasaas_purge_all_local_css_cache', 			array($this->cache, 'pegasaas_purge_all_local_css_cache'));
		add_action ('wp_ajax_pegasaas_purge_all_local_js_cache', 			array($this->cache, 'pegasaas_purge_all_local_js_cache'));
		add_action ('wp_ajax_pegasaas_purge_all_resource_cache', 			array($this->cache, 'pegasaas_purge_all_resource_cache'));
		add_action ('wp_ajax_pegasaas_purge_all_cloudflare_cache', 			array($this->cache, 'pegasaas_purge_all_cloudflare_cache'));
		add_action ('wp_ajax_pegasaas_purge_image_resource_cache', 			array($this->cache, 'pegasaas_purge_image_resource_cache'));
		add_action ('wp_ajax_pegasaas_purge_js_resource_cache', 			array($this->cache, 'pegasaas_purge_js_resource_cache'));
		add_action ('wp_ajax_pegasaas_purge_css_resource_cache', 			array($this->cache, 'pegasaas_purge_css_resource_cache'));	
		add_action ('wp_ajax_pegasaas_reoptimize_local_static_asset', 		array($this->cache, 'pegasaas_reoptimize_local_static_asset'));
		add_action ('wp_ajax_pegasaas_delete_local_static_asset', 		array($this->cache, 'pegasaas_delete_local_static_asset'));
		add_action ('wp_ajax_nopriv_pegasaas_remotely_delete_local_static_asset', 		array($this->cache, 'pegasaas_remotely_delete_local_static_asset'));
		add_action ('wp_ajax_nopriv_pegasaas_remote_clear_image_stats', array($this->cache, 'pegasaas_remote_clear_image_stats'));
		
					
		// gpsi score scans
		add_action( 'wp_ajax_pegasaas_request_pagespeed_score',  			array($this->scanner, 'pegasaas_request_pagespeed_score') );
		add_action( 'wp_ajax_pegasaas_request_pagespeed_benchmark_score',  	array($this->scanner, 'pegasaas_request_pagespeed_benchmark_score') );
		add_action( 'wp_ajax_pegasaas_request_image_data',  				array($this->scanner, 'pegasaas_request_image_data') );
		add_action( 'wp_ajax_pegasaas_prerequest_pagespeed_score',  		array($this->scanner, 'pegasaas_prerequest_pagespeed_score') );
		add_action( 'wp_ajax_pegasaas_cancel_pagespeed_score_request',  	array($this->scanner, 'pegasaas_cancel_pagespeed_score_request') );
		add_action( 'wp_ajax_pegasaas_check_queued_pagespeed_score_requests',  			array($this->scanner, 'pegasaas_check_queued_pagespeed_score_requests') );
		add_action( 'wp_ajax_pegasaas_check_queued_pagespeed_benchmark_score_requests', array($this->scanner, 'pegasaas_check_queued_pagespeed_benchmark_score_requests') );
		add_action( 'wp_ajax_pegasaas_fetch_pagespeed_opportunities_html',  			array($this->scanner, 'pegasaas_fetch_pagespeed_opportunities_html') );
		add_action( 'wp_ajax_nopriv_pegasaas_process_pagespeed_score_request',  			array($this->scanner, 'pegasaas_process_pagespeed_score_request') );
		add_action( 'wp_ajax_nopriv_pegasaas_process_pagespeed_benchmark_score_request',  	array($this->scanner, 'pegasaas_process_pagespeed_benchmark_score_request') );
		
		// critical path css
		add_action( 'wp_ajax_nopriv_pegasaas_process_critical_css_request', array($this, 'pegasaas_process_critical_css_request') );
		add_action ('wp_ajax_pegasaas_rebuild_all_critical_css', 			array($this, 'pegasaas_rebuild_all_critical_css'));
		add_action ('wp_ajax_pegasaas_recalculate_cpcss', 					array($this, 'pegasaas_recalculate_cpcss'));
		add_action ('wp_ajax_pegasaas_purge_cpcss', 						array($this, 'pegasaas_purge_cpcss'));
		
		// optimization requests
		add_action( 'wp_ajax_pegasaas_clear_optimization_request',  				array($this, 'pegasaas_clear_optimization_request') );

		
		// image data request
		add_action( 'wp_ajax_nopriv_pegasaas_process_image_data_request',  array($this, 'pegasaas_process_image_data_request') );

		// image data request
		add_action( 'wp_ajax_nopriv_pegasaas_process_optimization_request',  array($this, 'pegasaas_process_optimization_request') );
		
		// interface requests
		add_action('wp_ajax_pegasaas_get_desktop_score_report', array($this->interface, 'pegasaas_get_desktop_score_report'));
		add_action('wp_ajax_pegasaas_is_prepping_done', 		array($this->interface, 'pegasaas_is_prepping_done'));
		add_action('wp_ajax_pegasaas_is_prepping_done', 		array($this->interface, 'pegasaas_notify_hung_initialization'));
		add_action('wp_ajax_nopriv_pegasaas_is_prepping_done',  array($this->interface, 'pegasaas_is_prepping_done')); // allow API to query state of initialization
		add_action('wp_ajax_pegasaas_dismiss_upgrade_box', 		array($this->interface, 'pegasaas_dismiss_upgrade_box'));
		
		
		// clear cache upon post update
		add_action( 'pre_post_update', array($this->cache, 'clear_blog_page_cache'));
		
		// clear all data when the theme is changed
		add_action( 'after_switch_theme', array($this, 'clear_all_data'));
		
	
		add_filter( 'post_row_actions', array( $this->interface, 'add_clear_cache_link' ), 10, 2 );
		add_filter( 'page_row_actions', array( $this->interface, 'add_clear_cache_link' ), 10, 2 );
		add_filter( 'category_row_actions', array( $this->interface, 'add_clear_cache_link' ), 15, 2 );
		
		add_filter( 'post_row_actions', array( $this->interface, 'add_build_cache_link' ), 10, 2 );
		add_filter( 'page_row_actions', array( $this->interface, 'add_build_cache_link' ), 10, 2 );
		add_filter( 'category_row_actions', array( $this->interface, 'add_build_cache_link' ), 10, 2 );

		
		
		$page_level_settings = $this->utils->get_object_meta($this->utils->get_object_id(), "accelerator_overrides");
		
		add_action( 'admin_menu',  		array( $this->interface, 'add_page_post_meta_boxes'));
		add_action("wp_ajax_pegasaas_save_page_configurations", array( $this->interface, 'pegasaas_save_page_configurations'));
	
		
		
		
		if ($_GET['accelerate'] == "on") {
			
			add_filter('show_admin_bar', '__return_false');
		}
		/* pro-edition component begin */
		if ($this->is_pro_edition() && $this->is_development_mode_request() && current_user_can("edit_posts")) {
			
			add_action('wp_loaded', 			array($this, 'render_developer_inspect_interface'));
			
			
		} else
		/* pro-edition component end */
		// do not do anything to this page if this is a wordfence scan
		if (isset( $_GET['wordfence_lh']) && $_GET['wordfence_lh'] != "") { 
		
		} else if ($_GET['accelerate'] == "off") {
		
			$this->disabled = true;
			header("X-Pegasaas-Message: Accelerator Disabled");
			header("X-Pegasaas-Reason: Page Acceleration Explicitly Disabled via ?accelerate=off");
			add_action('wp_print_scripts', array($this, "add_analytics_opt_out"));
			
			// this is so that the plugin can evaluate if there are non-typical output buffer handlers in operation
			if (isset($_POST['get_ob_environment']) && $_POST['get_ob_environment'] == "json" && 
			    isset($_POST['api_key']) == $this->settings['api_key']) {
				$handlers = ob_list_handlers();
				print json_encode($handlers);
				exit;
			}
		
		} else if (!$page_level_settings['accelerated']) {
		
		
			$this->disabled = true;
			header("X-Pegasaas-Message: Accelerator Disabled");
			header("X-Pegasaas-Reason: Page Acceleration Not Enabled");
		
		} else 	if (!is_admin() && $_GET['pegasaas_debug'] == "1") {
			
			$this->utils->log("Calling \$this->sanitize_output() no buffer", "html_conditioning");
			$this->sanitize_output();
			
		} else if (!is_admin() && !$this->is_on_excluded_page() && ($this->settings['status'] == 1 || $_GET['accelerate'] != "on")) {
	

			// If the output buffer mode is the legacy, then handle it via a function call.
			// - this was deprecated because we could not trap errors effectively with it,
			//   nor output testing data using functions that modify output buffer such as var_dump
			if ($this->output_buffer_mode == "") { 
				

				$this->utils->log("Output Buffer function set", "html_conditioning");
				ob_start(array($this, "sanitize_output"));
				

			// If the output buffer mode is the new "functionless" mode
			// - this mode allows us to trap fatal errors as well as output testing data via
			//   var_dump()
			} else if ($this->output_buffer_mode == "functionless") {
				

				// declare this shutdown handler IFF we are going to be handling the output buffer
				register_shutdown_function(array($this, 'pegasaas_shutdown_handler'));
				ini_set("display_errors", 1);

				ob_start();
			}
	
			
			if ($this->settings['settings']['gzip_compression']['status'] == '1') {
				$handlers = ob_list_handlers();
				if (!in_array("ob_gzhandler", $handlers)) {
					ob_start("ob_gzhandler"); 
				}	
			}		
		} 
	
			
		$this->utils->check_curl_ssl();
		
		if (is_admin() && $this->settings['status'] == 1 && $this->settings['last_api_check'] < time() - PEGASAAS_API_KEY_VALIDITY) {
			$this->api->pegasaas_api_key_check($this->settings['api_key'], false);
		}
		
		

		
		if (is_admin()) {
			// do not apttempt to push scan if we're just requesting an accelerated chart.
			if (isset($_POST['c']) &&$_POST['c'] == "render-accelerated-chart") {
				return;
			}
			
			if ($this->init_in_progress()) {
				$score_data 		= $this->scanner->get_site_score();
				$benchmark_data 	= $this->scanner->get_site_benchmark_score(); 
	

				if ($score_data['scanned_urls'] == 0 || $benchmark_data['scanned_urls'] == 0) {
					add_action( 'admin_notices', array($this->interface,'admin_notice__init_in_progress') );
				} else {
					$this->set_init_notification(2);
					$this->hermes->send_init_complete_notification();
					add_action( 'admin_notices', array($this->interface,'admin_notice__init_completed') );
				}
				
				
			} else if ($this->init_completed()) {
				add_action( 'admin_notices', array($this->interface,'admin_notice__init_completed') );
			}
			$active_conflicting_plugins = $this->get_active_conflicting_plugins();
			if (sizeof($active_conflicting_plugins) > 0) {
				add_action( 'admin_notices', array($this->interface,'admin_notice__conflicting_plugin') );
			}
		}	
		
		
		if ($this->font_awesome_version == "4") {
			// side bar and side menu
			define("PEGASAAS_DASHBOARD_ICON_CLASS", "fa fa-fw fa-dashboard");
			//define("PEGASAAS_CACHE_ICON_CLASS", "fa fa-fw fa-bolt");
			define("PEGASAAS_MEMORY_WARNING_ICON_CLASS", "fa fa-lg fa-hand-stop-o");
			define("PEGASAAS_CLOUDFLARE_ICON_CLASS", "fa fa-lg fa-cloud");
			
			
			define("PEGASAAS_SETTINGS_ICON_CLASS", "fa fa-fw fa-cog");
			define("PEGASAAS_USER_ACCOUNT_ICON_CLASS", "fa fa-fw fa-user-circle");
			define("PEGASAAS_FAQS_ICON_CLASS", "fa fa-fw fa-question-circle");
			define("PEGASAAS_SUPPORT_ICON_CLASS", "fa fa-fw fa-universal-access");
			define("PEGASAAS_CACHE_ICON_CLASS", "fa fa-fw fa-shield");
			define("PEGASAAS_REBUILD_CSS_ICON_CLASS", "fa fa-fw fa-bolt");

			// top dashboard
			define("PEGASAAS_MOBILE_ICON_CLASS", "fa fa-mobile");
			define("PEGASAAS_DESKTOP_ICON_CLASS", "fa fa-desktop");

			// each page
			define("PEGASAAS_GOOGLE_ICON_CLASS", "fa fa-fw fa-google");
			define("PEGASAAS_GTMETRIX_ICON_CLASS", "fa fa-fw fa-line-chart");
			define("PEGASAAS_EXTERNAL_LINK_ICON_CLASS", "fa fa-fw fa-external-link");
			define("PEGASAAS_RESCAN_ICON_CLASS", "fa fa-fw fa-refresh");
			
			// cache panel
			define("PEGASAAS_CSS_ICON_CLASS", "fa fa-pa-css");
			define("PEGASAAS_IMAGE_DATA_ICON_CLASS", "fa fa-pa-image-data");
			define("PEGASAAS_JS_ICON_CLASS", "fa fa-pa-js");
			define("PEGASAAS_CODE_ICON_CLASS", "fa fa-code");
			define("PEGASAAS_HTML_ICON_CLASS", "fa fa-html5");
			define("PEGASAAS_RESOURCE_CACHE_ICON_CLASS", "fa fa-file-image-o");
			define("PEGASAAS_CHART_AREA_ICON_CLASS", "fa fa-area-chart");
			define("PEGASAAS_CHART_LINE_ICON_CLASS", "fa fa-line-chart");
			define("PEGASAAS_PENDING_REQUEST_ICON_CLASS", "fa fa-question-circle");
			define("PEGASAAS_PICKUP_PENDING_REQUEST_ICON_CLASS", "fa fa-cloud-download");

			define("PEGASAAS_PURGE_ALL_ICON_CLASS", "fa fa-bomb");
			define("PEGASAAS_AUTO_ACCELERATE_ICON_CLASS", "fa fa-eraser");
			define("PEGASAAS_HIDE_DIAGNOSTICS_ICON_CLASS", "fa fa-eye-slash");
			define("PEGASAAS_SHOW_DIAGNOSTICS_ICON_CLASS", "fa fa-eye");

			// settings panel
			define("PEGASAAS_SETTING_PAGE_CACHING", "fa fa-fw fa-archive");
			define("PEGASAAS_SETTING_AUTO_CLEAR_PAGE_CACHE", "fa fa-fw fa-clock-o");
			define("PEGASAAS_SETTING_PAGE_CLOUDFLARE", "fa fa-fw fa-cloud");
			define("PEGASAAS_SETTING_GZIP_COMPRESSION", "fa fa-fw fa-file-archive-o");
			define("PEGASAAS_SETTING_BROWSER_CACHING", "fa fa-fw fa-chrome");
			define("PEGASAAS_SETTING_DNS_PREFETCH", "fa fa-fw fa-spinner");
			define("PEGASAAS_SETTING_MINIFY_HTML", "fa fa-fw fa-compress");
			define("PEGASAAS_SETTING_MINIFY_CSS", "fa fa-fw fa-compress");
			define("PEGASAAS_SETTING_MINIFY_JAVASCRIPT", "fa fa-fw fa-compress");
			define("PEGASAAS_SETTING_IMAGE_OPTIMIZATION", "fa fa-fw fa-image");
			define("PEGASAAS_SETTING_EXTERNAL_IMAGE_OPTIMIZATION", "fa fa-fw fa-image");
			define("PEGASAAS_SETTING_DEFER_RENDER_BLOCKING_JS", "fa fa-fw fa-hourglass-2");
			define("PEGASAAS_SETTING_DEFER_RENDER_BLOCKING_CSS", "fa fa-fw fa-hourglass-2");
			define("PEGASAAS_SETTING_INJECT_CRITICAL_CSS", "fa fa-fw fa-asterisk");
			define("PEGASAAS_SETTING_PROXY_EXTERNAL_JS", "fa fa-fw fa-exchange");
			define("PEGASAAS_SETTING_PROXY_EXTERNAL_CSS", "fa fa-fw fa-exchange");
			define("PEGASAAS_SETTING_CDN", "fa fa-fw fa-shield");
			define("PEGASAAS_SETTING_DISABLE_WP_EMOJI", "fa fa-fw fa-smile-o");
			define("PEGASAAS_SETTING_LAZY_LOAD", "fa fa-fw fa-spinner");
			define("PEGASAAS_SETTING_LAZY_IMAGES", "fa fa-fw fa-spinner");
			define("PEGASAAS_SETTING_LAZY_LOAD_TWITTER", "fa fa-fw fa-spinner");
			define("PEGASAAS_SETTING_LAZY_LOAD_YOUTUBE", "fa fa-fw fa-spinner");
			define("PEGASAAS_SETTING_PROMOTE", "fa fa-fw fa-bullhorn");
			define("PEGASAAS_SETTING_GOOGLE_FONTS", "fa fa-fw fa-google");
			define("PEGASAAS_SETTING_LOGGING", "fa fa-fw fa-file-text-o");
			define("PEGASAAS_SETTING_AUTO_CRAWL", "fa fa-fw fa-android");
			define("PEGASAAS_SETTING_EXCLUDE_URLS", "fa fa-fw fa-ban");
			define("PEGASAAS_SETTING_BLOG", "fa fa-fw fa-rss");
			define("PEGASAAS_SETTING_VARNISH", "fa fa-fw fa-shield");
			define("PEGASAAS_SETTING_FAV_ICONS", "fa fa-fw fa-paw");
			
			if ($this->settings['settings']['display_mode']['status'] == 1) {
				define("PEGASAAS_SETTING_DISPLAY_MODE", "fa fa-fw fa-sun-o");
			} else if ($this->settings['settings']['display_mode']['status'] == 2) {
				define("PEGASAAS_SETTING_DISPLAY_MODE", "fa fa-fw fa-circle-thin");

			} else {
				define("PEGASAAS_SETTING_DISPLAY_MODE", "fa fa-fw fa-moon-o");

			}
		} else {
			define("PEGASAAS_DASHBOARD_ICON_CLASS", "fas fa-fw fa-tachometer-alt");
			define("PEGASAAS_CACHE_ICON_CLASS", "fas fa-fw fa-bolt");
			define("PEGASAAS_MEMORY_WARNING_ICON_CLASS", "fa fa-lg fa-hand-stop-o");
			define("PEGASAAS_SETTINGS_ICON_CLASS", "fa fa-fw fa-cog");
			define("PEGASAAS_USER_ACCOUNT_ICON_CLASS", "fas fa-fw fa-user-circle");
			define("PEGASAAS_FAQS_ICON_CLASS", "far fa-fw fa-question-circle");
			define("PEGASAAS_SUPPORT_ICON_CLASS", "fa fa-fw fa-universal-access");
			define("PEGASAAS_MOBILE_ICON_CLASS", "fas fa-mobile-alt");
			define("PEGASAAS_DESKTOP_ICON_CLASS", "fas fa-desktop");
			define("PEGASAAS_GOOGLE_ICON_CLASS", "fab fa-google");
			define("PEGASAAS_EXTERNAL_LINK_ICON_CLASS", "fas fa-external-link-alt");
			define("PEGASAAS_CSS_ICON_CLASS", "fab fa-css3");
			define("PEGASAAS_CODE_ICON_CLASS", "fas fa-code");
			define("PEGASAAS_HTML_ICON_CLASS", "fab fa-html5");
			define("PEGASAAS_RESOURCE_CACHE_ICON_CLASS", "far fa-file-image");
			define("PEGASAAS_CHART_AREA_ICON_CLASS", "fas fa-chart-area");
			define("PEGASAAS_CHART_LINE_ICON_CLASS", "fas fa-chart-line");
			define("PEGASAAS_PENDING_REQUEST_ICON_CLASS", "far fa-question-circle");
			define("PEGASAAS_PICKUP_PENDING_REQUEST_ICON_CLASS", "far fa-cloud-download");
			define("PEGASAAS_PURGE_ALL_ICON_CLASS", "fa fa-bomb");

			define("PEGASAAS_AUTO_ACCELERATE_ICON_CLASS", "fa fa-erase");
			define("PEGASAAS_HIDE_DIAGNOSTICS_ICON_CLASS", "far fa-eye-slash");

			// settings panel
			define("PEGASAAS_SETTING_PAGE_CACHING", "fas fa-fw fa-archive");
			define("PEGASAAS_SETTING_GZIP_COMPRESSION", "fas fa-fw fa-file-archive");
			define("PEGASAAS_SETTING_BROWSER_CACHING", "fab fa-fw fa-chrome");
			define("PEGASAAS_SETTING_DNS_PREFETCH", "fas fa-fw fa-spinner");
			define("PEGASAAS_SETTING_MINIFY_HTML", "fas fa-fw fa-compress");
			define("PEGASAAS_SETTING_MINIFY_CSS", "fas fa-fw fa-compress");
			define("PEGASAAS_SETTING_MINIFY_JAVASCRIPT", "fas fa-fw fa-compress");
			define("PEGASAAS_SETTING_IMAGE_OPTIMIZATION", "far fa-fw fa-images");
			define("PEGASAAS_SETTING_EXTERNAL_IMAGE_OPTIMIZATION", "far fa-fw fa-images");
			define("PEGASAAS_SETTING_DEFER_RENDER_BLOCKING_JS", "fas fa-fw fa-stopwatch");
			define("PEGASAAS_SETTING_DEFER_RENDER_BLOCKING_CSS", "fas fa-fw fa-stopwatch");
			define("PEGASAAS_SETTING_INJECT_CRITICAL_CSS", "fas fa-fw fa-asterisk");
			define("PEGASAAS_SETTING_PROXY_EXTERNAL_JS", "fas fa-fw fa-exchange-alt");
			define("PEGASAAS_SETTING_PROXY_EXTERNAL_CSS", "fas fa-fw fa-exchange-alt");
			define("PEGASAAS_SETTING_CDN", "fab fa-fw fa-keycdn");
			define("PEGASAAS_SETTING_LAZY_LOAD", "fas fa-fw fa-spinner");
			define("PEGASAAS_SETTING_LAZY_LOAD_TWITTER", "fas fa-fw fa-spinner");
			define("PEGASAAS_SETTING_LAZY_LOAD_YOUTUBE", "fas fa-fw fa-spinner");
			define("PEGASAAS_SETTING_PROMOTE", "fas fa-fw fa-bullhorn");
			define("PEGASAAS_SETTING_GOOGLE_FONTS", "fa fa-fw fa-google");
			define("func", "fa fa-fw fa-file-text-o");

		}
	
	}



	function init_in_progress() {
		return get_option("pegasaas_init_notification", 0) == 1;
	}

	function init_completed() {
		return get_option("pegasaas_init_notification", 0) == 2;
	}	

	
	
	
	function auto_clear_page_cache_weekly() {
		
		if ($this->settings['settings']['auto_clear_page_cache']['status'] == 2) {
			$this->utils->log("CRON: Auto Clear Cache WEEKLY", "auto_clear_page_cache");
			$this->cache->clear_cache();
			
		}
	}
	
	function auto_clear_page_cache_monthly() {
		
		if ($this->settings['settings']['auto_clear_page_cache']['status'] == 1) {
			$this->utils->log("CRON: Auto Clear Cache MONTHLY", "auto_clear_page_cache");
			$this->cache->clear_cache();
		}
	}
	
	function is_recent_version($version, $scope = "recent") {
			$new_minor_gap = 1;
			$recent_minor_gap = 2;
		$version_data = explode(".", $version);
		$major = $version_data[0];
		$minor = $version_data[1];
		$patch = $version_data[2];
		
		$current_version = $this->get_current_version();
		if ($this->is_pro_edition()) {
			$current_version = $this->get_update_version();
			$new_minor_gap = 0;
			$recent_minor_gap = 1;
		}
		$current_version_data = explode(".", $current_version);
		$current_major = $current_version_data[0];
		$current_minor = $current_version_data[1];
		$current_patch = $current_version_data[2];
		

		if ($scope == "new") {
			if (($current_major == $major && $current_minor - $new_minor_gap <= $minor)) {
				return true;
			} else {
				return false;
			}
		} else {
			if (($current_major == $major && $current_minor - $recent_minor_gap <= $minor)) {
			
				return true;
			} else {
				return false;
			}
		}
	}
	
	function ob_capture($buffer = "") {
		return $buffer;
		global $pegasaas;
		$pegasaas->ob_buffer = "UU3".$buffer."AAA3";
		return "Y5".$buffer."Z5";
	}
	
	function admin_post_commands() {
		if (is_admin()) {

			if (isset($_GET['c']) && $_GET['c'] == "rebuild-page-cache") {
				$this->cache->clear_cache($_GET['p']);
			}
			if (isset($_GET['c']) && $_GET['c'] == "purge-cpcc") {
				$this->clear_critical_css_cache($_GET['p']);
			}			
			if (isset($_GET['c']) && $_GET['c'] == "recalc-cpcc") {
				$this->clear_critical_css_cache($_GET['p']);
				$this->request_critical_css("", "", $_GET['p'], "", "request_gpsi_score", true);

			}
			if (isset($_GET['c']) && $_GET['c'] == "build-cpcc") {
				$this->request_critical_css("", "", $_GET['p'], "", "request_gpsi_score", true);
			}
			
			if ( (isset($_POST['c']) && $_POST['c'] == "clear-critical-css") 			|| (isset($_POST['c']) && $_POST['c'] == "clear-all-data" ) ||( isset($_GET['c']) &&$_GET['c'] == "rebuild-critical-css") ) {
				if ($this->is_pro_edition()) {
					$this->clear_critical_css_cache("custom");	
				}
			} 
			if ( (isset($_POST['c']) &&$_POST['c'] == "clear-post-type-critical-css")	|| (isset($_POST['c']) && $_POST['c'] == "clear-all-data" )  || (isset($_GET['c']) &&$_GET['c'] == "rebuild-critical-css") ) {
				if ($this->is_pro_edition()) {
					$this->clear_critical_css_cache("post_type");	
				}
			} 
			
			
			
			
			if ( (isset($_POST['c']) &&$_POST['c'] == "clear-deferred-js") 				|| (isset($_POST['c']) && $_POST['c'] == "clear-all-data" )  || (isset($_GET['c']) &&$_GET['c'] == "purge-html-cache") ) {
				$this->deferment->clear_deferred_js();	
			} 
			
			if ( (isset($_POST['c']) &&$_POST['c'] == "clear-queued-requests") 			|| (isset($_POST['c']) && $_POST['c'] == "clear-all-data" ) ) {
				$this->clear_queued_requests();	
			} 
			if ( (isset($_POST['c']) &&$_POST['c'] == "clear-queued-optimization-requests") 			|| (isset($_POST['c']) && $_POST['c'] == "clear-all-data" ) ) {
				$this->clear_queued_optimization_requests();	
			} 			

			
			if ( (isset($_POST['c']) &&$_POST['c'] == "clear-cache") 					|| (isset($_POST['c']) && $_POST['c'] == "clear-all-data" ) || (isset($_GET['c']) &&$_GET['c'] == "purge-html-cache") ) {
				$this->cache->clear_cache();	
			} 

		
			
			if (isset($_GET['c']) &&$_GET['c'] == "purge-local-css-cache") {
				$this->cache->clear_local_resource_cache("css");	
			}

			if ( (isset($_POST['c']) &&$_POST['c'] == "clear-pagespeed-requests")			|| (isset($_POST['c']) && $_POST['c'] == "clear-all-data" ) ) {
				$this->scanner->clear_pagespeed_requests();	
			} 
			
			
			if ( (isset($_POST['c']) && $_POST['c'] == "clear-pagespeed-benchmark-requests") || (isset($_POST['c']) && $_POST['c'] == "clear-all-data" ) ) {
				
				$this->scanner->clear_pagespeed_benchmark_requests();	
			} 
			if ( (isset($_POST['c']) &&$_POST['c'] == "clear-pagespeed-scores") 			|| (isset($_POST['c']) && $_POST['c'] == "clear-all-data") ) {
				$this->scanner->clear_pagespeed_requests();
				$this->scanner->clear_pagespeed_scores();	
			} 
			if ( (isset($_POST['c']) &&$_POST['c'] == "clear-pagespeed-benchmark-scores") 	|| (isset($_POST['c']) && $_POST['c'] == "clear-all-data") ) {
				$this->scanner->clear_pagespeed_benchmark_requests();
				$this->scanner->clear_pagespeed_benchmark_scores();	
			}
			if ( (isset($_POST['c']) &&$_POST['c'] == "clear-all-data") 					|| (isset($_POST['c']) && $_POST['c'] == "clear-all-semaphore-locks") ) {
				$this->utils->clear_all_semaphores();
			}
			// do not apttempt to push scan if we're just requesting an accelerated chart.
			if (isset($_POST['c']) &&$_POST['c'] == "render-accelerated-chart") {
				return;
			}
			if (isset($_POST['c']) &&$_POST['c'] == "reset-log-file") {
				$this->utils->reset_log_file();
			}		
			$this->utils->log_load_milestone("Init 423");
			
		}
		
	}

	function pegasaas_clear_optimization_request() {
		//print "a";
		if ($_POST['api_key'] == $this->settings['api_key']) {
			//print "b";
			
			$resource_id = $_POST['resource_id'];
			$this->db->delete("pegasaas_api_request", array("resource_id" => $resource_id, 
															"request_type" => "optimization-request"));
				
			$url = $this->get_home_url().str_replace("?accelerate=off", "", $resource_id);
		
			
			$response = $this->api->post(array("command" => "cancel-optimization-request", 
											   "url" => $url), 
										 array('timeout' => PEGASAAS_ACCELERATOR_API_TIMEOUT, 
											   'blocking' => false)); 

		} else {
			print -1;
		}		
		
		
	 	wp_die();

	}
	
	
	function pegasaas_process_optimization_request() {
		global $pegasaas;
		var_dump($_POST);
		if ($_POST['api_key'] == $this->settings['api_key']) {
			$this->utils->log("Pegasaas Process Optimization Request Invoked (".($this->execution_time()).")", "script_execution_benchmarks");
			
			
	
			$api_key 		= $this->settings['api_key'];
			$url			= "https://".PEGASAAS_ACCELERATOR_CACHE_SERVER."/!/fetch-critical-css";
			$request_id 	= $_POST['request_id'];
			$requested_url 	= $_POST['requested_url'];
			
			if (array_key_exists("method", $_POST) && $_POST['method'] == "fetch") { 
				

				
				$response = $this->api->fetch_finished_optimization($_POST['optimization_id']);
				$html = $response['optimization_request']['data'];
				$secondary_files = $response['optimization_request']['secondary'];
				$method = "pull";
				
				
			} else {
	
				$secondary_files 	= json_decode(stripslashes($_POST['secondary']), true);
				$html 	= stripslashes($_POST['data']);
				$method = "push";

			}
			
			
			

			
			$resource_id 	= $_GET['wp_rid'];	
		

			if ($resource_id == "" && $_POST['wp_rid'] != "") {
				
				$resource_id = urldecode($_POST['wp_rid']); // changed Jan 29, 2018 as the post resource id is not url encoded
				//$resource_id = str_replace("%2F", "/", $_POST['wp_rid']);
			}
			print "resource_id: $resource_id<br>";
			if ($resource_id != "") { 
				//print "sizeof secondary files: ".sizeof($secondary_files)."<br>";
				if (sizeof($secondary_files) > 0) {
					foreach ($secondary_files as $secondary_file) {
						$filename = $secondary_file['filename'];
						print "filename: $filename<br>";
						$data = $secondary_file['data'];
						$resource_path = $this->utils->strip_query_string($resource_id);

						// added Jan 29, 2018 to handle non latin characters
						$resource_path = urlencode($this->utils->strip_query_string($resource_id));
						$resource_path = str_replace("%2F", "/", $resource_path);
						

						$path =  PEGASAAS_CACHE_FOLDER_PATH."{$resource_path}";
						//$pegasaas->utils->log("Process Optimization Request, creating {$path}", "caching");

						if (!is_dir($path)) { 
							$this->cache->mkdirtree($path, 0755, true);
						}
						$fp = @fopen(PEGASAAS_CACHE_FOLDER_PATH."".$filename, "w");


						@fwrite($fp, $data);


						@fclose($fp);				
					}
				}
		
			
				$this->process_optimization($html, $resource_id, $request_id, $requested_url, $method); 
			}


			print "1-".$resource_id;
			$this->utils->log("Pegasaas Process Optimization Request Finished (".($this->execution_time()).")", "script_execution_benchmarks");

		} else {
			print -1;
		}		
		
	
	 	wp_die();

	}

	
	function process_optimization($html, $resource_id, $request_id, $url, $method = "push") { 
			if ($this->db->has_record("pegasaas_api_request", array("request_id" => $request_id, "resource_id" => $resource_id, "request_type" => "optimization-request")) || $method == "pull") {
				$request_id = $this->db->delete("pegasaas_api_request", array("request_id" => $request_id));
				//print "about to save cache";
				
				$this->cache->save_page_cache($html, $resource_id, $url);
				
				
			} else {
				//print "no existingg record {$request_id}<br>\n";
			}
		
		
		
	}	
	
	function resolve_conflict($plugin) {
		if ($plugin == "rlrsssl_really_simple_ssl") {
			
			$htaccess_location = $this->get_home_path().".htaccess";
			if (file_exists($htaccess_location)) {
				$htaccess_file = file($htaccess_location);
				$htaccess_file = implode("", $htaccess_file);
				$htaccess_original = $htaccess_file;
			
			
				$matches = array();
				preg_match("/# BEGIN rlrssslReallySimpleSSL(.*)# END rlrssslReallySimpleSSL\n/si", $htaccess_file, $matches);
				$rlrsssl_really_simple_ssl_code = $matches[0];
				if ($rlrsssl_really_simple_ssl_code != "") {
					
				    $htaccess_file = str_replace($rlrsssl_really_simple_ssl_code, "", $htaccess_file);
					$htaccess_file = $rlrsssl_really_simple_ssl_code.$htaccess_file;

					if ($htaccess_file != $htaccess_original) {
						$state = "moving";
						
						if ($this->utils->is_htaccess_safe($htaccess_file, "THIRD PARTY CONFLICT RESOLUTION ({$state})")) {
							$this->utils->write_file($htaccess_location.'--backup', $htaccess_original);
							$this->utils->write_file($htaccess_location, $htaccess_file);
						}						
						
						//$this->utils->write_file($htaccess_location, $htaccess_file);
					}
				}
			}
		}
	}
	
	function register_cron_events() {
		if (!wp_next_scheduled('pegasaas_auto_crawl')) {
			wp_schedule_event(time() + 120, 'five_minutes', "pegasaas_auto_crawl");
		}	
		
		
		if (!wp_next_scheduled('pegasaas_pickup_data')) {
			wp_schedule_event(time(), 'ten_minutes', "pegasaas_pickup_data");
		}
		
		if (!wp_next_scheduled('pegasaas_purge_unoptimized_cached_images')) {
			wp_schedule_event(mktime(0,0,0,date("m"), 1), 'monthly', "pegasaas_purge_unoptimized_cached_images");
		}	
		
		if (!wp_next_scheduled('pegasaas_auto_clear_page_cache_monthly')) {
			wp_schedule_event(mktime(0,0,0,date("m"), 1), 'monthly', "pegasaas_auto_clear_page_cache_monthly");
		}
		if (!wp_next_scheduled('pegasaas_auto_clear_page_cache_weekly')) {
			$time = mktime(0,0,0,date("m"), 1);
			$dow_first_of_month = date("w", $time);
			$dow_offset = 7 - $dow_first_of_month;
			if ($dow_offset == 7 ) {
				$dow_offset = 0;
			}
			wp_schedule_event(mktime(0,0,0,date("m"), 1 + $dow_offset), 'weekly',  "pegasaas_auto_clear_page_cache_weekly");
		}
	}
	
	

	
	
	function pegasaas_send_exit_survey() {  
		
		if (!isset($_POST['reason_id'])) {
			exit;
		}
		
		// if this is a temporary installation, and the user indicates that they want to
		// retain the settings and data, then do nothing
		if ($_POST['reason_id'] == "reason-1" && $_POST['reason_details'] == "1") {
			$this->disable();
		
		// otherwise, nuke it all
		} else {

			$this->deactivate();

		}

		
		$post_fields = array();
		$post_fields["command"] 			= "submit-exit-survey";
		$post_fields["reason_id"] 	= intval(str_replace("reason-", "", $_POST['reason_id']));
		$post_fields["reason"] 		= sanitize_text_field($_POST['reason']);
		$post_fields["reason_details"] = sanitize_text_field($_POST['reason_details']);
		$post_fields["installation_id"] = $this->settings['installation_id'];
		
		$args = array(
			'body' => $post_fields,
			'sslverify' => false,
			'timeout' => 15,
		);
		
		$resp = wp_remote_post(PEGASAAS_API_KEY_SERVER, $args);
		
		echo 1;
		exit;		
	}

	
	
	
	function pegasaas_deactivation_exit_survey() {
		wp_enqueue_style("pegasaas-plugin-modal", PEGASAAS_ACCELERATOR_URL . 'assets/css/plugin-exit-survey.css');
		wp_enqueue_script('pegasaas-plugin-exit-survey', PEGASAAS_ACCELERATOR_URL . 'assets/js/plugin-exit-survey.js');
	}
	


	
	
	
	function pre_condition_admin_page() {
		$debug = true;
		if ($debug) {
					$this->utils->console_log('beginning of pre_condition_admin_page');
		}	
		if ( $_GET['page'] == "pegasaas-accelerator" || $_GET['page'] == "pa-web-perf") {	

			
			// submit list to be scanned
			if ($this->utils->memory_within_limits()) {
				
			
	
				
				$this->clear_stale_requests();
				

				
				$this->auto_accelerate_pages();
				$global_cpcss_requests = 0;
				
				

			
				$this->scanner->submit_scan_request();
				
					
				if (($this->utils->is_kinsta_server() || $this->utils->is_siteground_server()) && $global_cpcss_requests > 0) {
					
				} else {

					$this->scanner->submit_benchmark_requests();
					

				}
				
				
			} 
			
			$force_pickup = $_POST['c'] == "pickup-pending-requests";
		
			 if ($force_pickup || (!$this->utils->is_kinsta_server() && !$this->utils->is_siteground_server())) {
				if ($debug) { $this->utils->console_log('Before Pickup Queued Requests'); }	

				$this->api->pickup_queued_requests($force_pickup); 
				 
				if ($debug) { $this->utils->console_log('After Pickup Queued Requests'); }	
			 }
			
			
		}		
	}
	
	
	
	
	function pegasaas_recalculate_cpcss() {
		if ($_POST['api_key'] == $this->settings['api_key']) {
			$this->clear_critical_css_cache($_POST['resource_id']);
			$this->request_critical_css("", "", $_POST['resource_id'], "", "", false);
			print json_encode(array("status" => 1));
		
		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));	
		}
		
		wp_die(); // required in order to not have a trailing 0 in the json response		
	}
	
	function pegasaas_purge_cpcss() {
		if ($_POST['api_key'] == $this->settings['api_key']) {
			$this->clear_critical_css_cache($_POST['resource_id']);
			print json_encode(array("status" => 1));
		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));	
		}
		
		wp_die(); // required in order to not have a trailing 0 in the json response			
	}
	
	
	function pegasaas_rebuild_all_critical_css() {
		if ($_POST['api_key'] == $this->settings['api_key']) {
			$this->clear_critical_css_cache();
			print json_encode(array("status" => 1));
		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response		
	}	
	
	function clear_all_data() {
		
	
		$this->deferment->clear_deferred_js();	
		$this->clear_queued_requests();	
		$this->clear_queued_optimization_requests();	
		$this->cache->clear_cache();	
		$this->scanner->clear_pagespeed_requests();	
		$this->scanner->clear_pagespeed_benchmark_requests();	
		$this->scanner->clear_pagespeed_scores();	
		$this->scanner->clear_pagespeed_benchmark_scores();	
		$this->clear_stale_requests();
		$this->auto_accelerate_pages();
		
	}


	
	function set_accelerated_pages() {
		$accelerated_pages = get_option("pegasaas_accelerated_pages", array());
		$acceleration_data = $this->scanner->get_site_pages_accelerated_data();

		$post_fields = array();
		$post_fields['version']	= 2;
		$post_fields['status']	= 1;
		$post_fields['command']	= "set-accelerated-pages";
		$post_fields['accelerated_pages'] = $acceleration_data['accelerated'] + $acceleration_data['pending'];	

		$this->api->post($post_fields);
	}
	
	
	
	
	function enable_all_for_post_type($post_type) {
		$debug = false;
		//$acceleration_data = $this->scanner->get_site_pages_accelerated_data();
				
		$accelerated_pages = get_option("pegasaas_accelerated_pages", array());
		$start_size 	   = sizeof($accelerated_pages);

		$total_accelerated = 0;
		foreach ($accelerated_pages as $post_id => $page_info) {
			$page_level_settings = $this->utils->get_object_meta($post_id, "accelerator_overrides");
			if ($page_level_settings['accelerated'] == 1) {
				$total_accelerated++;
			}
		}
		
		$this->utils->debug($debug, "Status: # of accelerated pages $total_accelerated\n");
		
			
		if ($total_accelerated < $this->settings['limits']['maximum_page_accelerations_available']) {
			$this->utils->debug($debug, "Fewer Accelerator Pages than Limit \n");
			$this->utils->debug($debug, "POST['acceleration-type'] == {$_POST['acceleration-type']} \n");

			
			
			$posts_array = $this->utils->get_all_pages_and_posts();
			$accelerate_limit = $_POST['page-count'];
			$disable_acceleration_on_remaining = true;
			$accelerate_limit = $this->settings['limits']['maximum_page_accelerations_available'];
				
			foreach ($posts_array as $pid => $post) {
				
				$post_id = $post->slug;
				$post_acceleration_status = true;
				

				if ($disable_acceleration_on_remaining) {
					if ($post->post_type != $post_type) {
								$post_acceleration_status = false;
						continue;
					} 
					
						
					// if we have exceeded the allowable accelerations for this subscription, set the acceleration status to 0
					if ($total_accelerated >= $accelerate_limit && $disable_acceleration_on_remaining) {
						$post_acceleration_status = false;
					}

					if ($this->is_excluded_url($post->slug)) {
						$post_acceleration_status = false;
					}

					if (array_key_exists($post_id, $accelerated_pages)) {
						$page_settings = $this->utils->get_object_meta($post_id, "accelerator_overrides");
						if ($page_settings['accelerated'] == true) {
							$this->utils->debug($debug, "Status ({$post_id}): Page Already Accelerated {$post_id}\n");
							continue; 
						}
						

					} 
					
					
					
						if ($post_acceleration_status == true) {
								$total_accelerated++;
								$accelerated_pages["{$post_id}"] = 1;
								$this->utils->all_pages_and_posts["$pid"]->accelerated = true;
								
						} else if ($disable_acceleration_on_remaining) {
								$accelerated_pages["{$post_id}"] = 0;
								$this->utils->all_pages_and_posts["$pid"]->accelerated = true;
						}
							
						if (!$post_acceleration_status) {
								unset($this->utils->all_pages_and_posts["$pid"]);
							
						}


						$page_level_settings = $this->utils->get_object_meta($post_id, "accelerator_overrides");
						
						if (!$post_acceleration_status) { 
							$post_acceleration_status = 0;
						}
						if (!array_key_exists("accelerated", $page_level_settings) || $page_level_settings['accelerated'] == false) {
								$page_level_settings['accelerated'] = $post_acceleration_status;
								$this->utils->update_object_meta($post_id, "accelerator_overrides", $page_level_settings);
								$this->utils->debug($debug, "Status: Setting Acceler Status {$post_id} -- {$post_acceleration_status}\n");
						} else {
							$this->utils->debug($debug, "Status: post may already be accelerated {$post_id} \n");

						}

					

					if ($total_accelerated >= $accelerate_limit && !$disable_acceleration_on_remaining ) {
						$this->utils->debug($debug, "Status: LIMIT of Accelerated pages ({$this->settings['limits']['maximum_page_accelerations_available']}) < ".sizeof($accelerated_pages)."\n");
						break;
					}
					
				}
			}
				
			$end_size = sizeof($accelerated_pages);
				
			update_option("pegasaas_accelerated_pages", $accelerated_pages);
				
			if ($start_size != $end_size) { 
				$this->set_accelerated_pages();
			}
		}
	}
	
	
	
	
	function disable_all_for_post_type($post_type) {
		$debug = false;
		
		$accelerated_pages = get_option("pegasaas_accelerated_pages", array());
		$start_size 	   = sizeof($accelerated_pages);

		$total_accelerated = 0;
		foreach ($accelerated_pages as $post_id => $page_info) {
			$page_level_settings = $this->utils->get_object_meta($post_id, "accelerator_overrides");
			if ($page_level_settings['accelerated'] == 1) {
				$total_accelerated++;
			}
		}
		
		$this->utils->debug($debug, "Status: # of accelerated pages $total_accelerated\n");
		
			
		//if ($total_accelerated < $this->settings['limits']['maximum_page_accelerations_available']) {
			//$this->utils->debug($debug, "Fewer Accelerator Pages than Limit \n");
		//	$this->utils->debug($debug, "POST['acceleration-type'] == {$_POST['acceleration-type']} \n");

			
			
			$posts_array = $this->utils->get_all_pages_and_posts();
		//	$accelerate_limit = $_POST['page-count'];
			$disable_acceleration_on_remaining = true;
		//	$accelerate_limit = $this->settings['limits']['maximum_page_accelerations_available'];
				
			foreach ($posts_array as $pid => $post) {
				
				$post_id = $post->slug;
				$post_acceleration_status = false;
				

				if ($disable_acceleration_on_remaining) {
					if ($post->post_type != $post_type) {
								
						continue;
					} 
					
					

					
					
					
					    if ($disable_acceleration_on_remaining) {
								$accelerated_pages["{$post_id}"] = 0;
								$this->utils->all_pages_and_posts["$pid"]->accelerated = true;
						}
							
						if (!$post_acceleration_status) {
								unset($this->utils->all_pages_and_posts["$pid"]);
							
						}


						$page_level_settings = $this->utils->get_object_meta($post_id, "accelerator_overrides");
						
						if (!$post_acceleration_status) { 
							$post_acceleration_status = 0;
						}
					
						if (array_key_exists("accelerated", $page_level_settings) && $page_level_settings['accelerated'] == true) {
							$this->cache->clear_html_cache($post->ID);
						}
						//if (!array_key_exists("accelerated", $page_level_settings) || $page_level_settings['accelerated'] == false) {
								$page_level_settings['accelerated'] = $post_acceleration_status;
								$this->utils->update_object_meta($post_id, "accelerator_overrides", $page_level_settings);
								$this->utils->debug($debug, "Status: Setting Acceler Status {$post_id} -- {$post_acceleration_status}\n");
						//} 

					

					
					
				
			}
				
			$end_size = sizeof($accelerated_pages);
				
			update_option("pegasaas_accelerated_pages", $accelerated_pages);
				
			if ($start_size != $end_size) { 
				$this->set_accelerated_pages();
			}
		}
	}	
	
	function auto_accelerate_pages($reset = false) {
		$debug = false;
		if ($this->settings['status'] != 1) {
			if ($debug) {
				print "<pre>Not Enabled Yet</pre>";
			}
			return;
		}
		

		if (isset($_GET['pegasaas_debug']) && strstr($_GET['pegasaas_debug'],"auto_accelerate_pages")) {
			$debug = true;
		}
		
		if ($this->utils->semaphore("auto_accelerate_pages")) {
			$this->utils->debug($debug, "<pre class='admin'>");
			$this->api->pegasaas_limits_check();

			$accelerated_pages = get_option("pegasaas_accelerated_pages", array());
		
		
			
			// this is where we unaccelerate all pages
			if (sizeof($accelerated_pages) > $this->settings['limits']['maximum_page_accelerations_available'] || (isset( $_GET['reset'])&&$_GET['reset'] == 1) || $_POST['c'] == "re-init-accelerated-pages" || $reset) {
				foreach ($accelerated_pages as $post_id => $page_info) {
					unset($accelerated_pages["$post_id"]);
					$this->utils->debug($debug, "Removing $post_id\n");
				
					$page_level_settings = $this->utils->get_object_meta($post_id, "accelerator_overrides");
					unset($page_level_settings['accelerated']); // we unset it, so that it can be auto accelerated in the next foreach block
					$this->utils->update_object_meta($post_id, "accelerator_overrides", $page_level_settings);
				}
				delete_option("pegasaas_accelerated_pages");
			}
			
			$accelerated_pages = get_option("pegasaas_accelerated_pages", array());
			$start_size 	   = sizeof($accelerated_pages);

			$total_accelerated = 0;
			foreach ($accelerated_pages as $post_id => $page_info) {
				$page_level_settings = $this->utils->get_object_meta($post_id, "accelerator_overrides");
				if ($page_level_settings['accelerated'] == 1) {
					$total_accelerated++;
				}
			}
			$this->utils->debug($debug, "Status: # of accelerated pages $total_accelerated\n");
		
			
			if ($total_accelerated < $this->settings['limits']['maximum_page_accelerations_available']) {
				$this->utils->debug($debug, "Fewer Accelerator Pages than Limit \n");
				$this->utils->debug($debug, "POST['acceleration-type'] == {$_POST['acceleration-type']} \n");

				// get list of pages and/or posts
				// $_POST['acceleration-type'] is specified within the setup wizard
				
				if ($_POST['acceleration-type'] == "page") {
					unset($this->utils->all_pages_and_posts);
					$this->set_home_page_accelerated(1, true);
					
					// ensure categories are disabled
					$this->set_categories_accelerated(0, true);
				
					$posts_array = $this->utils->get_all_pages_and_posts();
					$accelerate_limit = $_POST['page-count'];
								$accelerate_limit = $this->settings['limits']['maximum_page_accelerations_available'];
					$disable_acceleration_on_remaining = true;
				
				} else if ($_POST['acceleration-type'] == "post") {
					$this->set_home_page_accelerated(1, true);
					
					// ensure categories are disabled
					$this->set_categories_accelerated(0, true);
					unset($this->utils->all_pages_and_posts);
					
					$posts_array = $this->utils->get_all_pages_and_posts();
					$accelerate_limit = $_POST['post-count'];
								$accelerate_limit = $this->settings['limits']['maximum_page_accelerations_available'];
					$disable_acceleration_on_remaining = true;
					
				} else if ($_POST['acceleration-type'] == "advanced") {

					
//var_dump($_POST['enable_acceleration_on']);
					//foreach
					
					
					
					$this->set_home_page_accelerated(1, true);
					
					// ensure categories are disabled
					$this->set_categories_accelerated(0, true);
					unset($this->utils->all_pages_and_posts);
					
					$posts_array = $this->utils->get_all_pages_and_posts();
					$accelerate_limit = $this->settings['limits']['maximum_page_accelerations_available'];
					$disable_acceleration_on_remaining = true;		
//die('Adam: Stopping Acceleration #2');
					
					
				} else if ($_POST['acceleration-type'] == "all") {
					unset($this->utils->all_pages_and_posts);
					$this->set_home_page_accelerated(1, true);
					$this->set_categories_accelerated(1, true);
					$posts_array 		= $this->utils->get_all_pages_and_posts();
					$accelerate_limit 	= $_POST['all-count'];
					$accelerate_limit = $this->settings['limits']['maximum_page_accelerations_available'];

					
					// if the submitted accelerated # is the number of pages in the site, then allow auto acceleration
					// on any new pages
					if ($accelerate_limit >= sizeof($posts_array)) {
						$disable_acceleration_on_remaining = false;
					} else {
						$disable_acceleration_on_remaining = true;
					}
					
				} else if ($_POST['acceleration-type'] == "home-page") {
					$this->set_home_page_accelerated(1, true);
					$this->set_categories_accelerated(0, true);
					
					
					$posts_array 		= $this->utils->get_all_pages_and_posts();
					$accelerate_limit 	= 1;
					$disable_acceleration_on_remaining = true;

					
				} else if ($_POST['acceleration-type'] == "manual") {
					$this->set_home_page_accelerated(0, true);
					// ensure categories are disabled
					$this->set_categories_accelerated(0, true);
					unset($this->utils->all_pages_and_posts);
					
					$posts_array 		= $this->utils->get_all_pages_and_posts();
					$accelerate_limit 	= 0;
					$disable_acceleration_on_remaining = true;

				} else {
					$accelerate_limit = $this->settings['limits']['maximum_page_accelerations_available'];
					$posts_array = $this->utils->get_all_pages_and_posts();
					$disable_acceleration_on_remaining = false;
				}
				
				
				
				$this->utils->debug($debug, "Size of posts array: ".(sizeof($posts_array))."\n");
				$this->utils->debug($debug, "disable_acceleration_on_remaining == {$disable_acceleration_on_remaining} \n");
				$this->utils->debug($debug, "accelerate_limit == {$accelerate_limit} \n");

				if ($debug) {
					var_dump($_POST['enable_acceleration_on']);
				}
				// while the size of accelerated_pages < the limit, and there are more pages yet unaccelerated
				foreach ($posts_array as $pid => $post) {

						$post_id = $post->slug; 
						$post_acceleration_status = true;

						if ($disable_acceleration_on_remaining) {
							if ($_POST['acceleration-type'] == "home-page" && $post->slug != "/") {
								
								$post_acceleration_status = false;
							} else if ($_POST['acceleration-type'] == "page" && $post->post_type != "page") {
								$post_acceleration_status = false;
							} else if ($_POST['acceleration-type'] == "post" && $post->post_type != "post") {
								$post_acceleration_status = false;
							} else if ($_POST['acceleration-type'] == "advanced") {
								// test if master checkbox is checked
								
								if (!$this->utils->is_in_list($post->slug, $_POST['enable_acceleration_on'], true)){
								 	$post_acceleration_status = false;
									
									//print $post->slug." is NOT in list<br>\n";
								} else {
									
									//print $post->slug." IS in list<br>\n";

								}
								// otherwise if not checked then check to see if this PAGE exists in the array of corresponding
								// elements submitted
								
							} 
						}
						//print "$post_acceleration_status should be accelerating $pid<br>\n";
						// if we have exceeded the allowable accelerations for this subscription, set the acceleration status to 0
						if ($total_accelerated >= $accelerate_limit && $disable_acceleration_on_remaining) {
							$post_acceleration_status = false;
							
						}

						if ($this->is_excluded_url($post->slug)) {
							$post_acceleration_status = false;
							
						}


						if (array_key_exists($post_id, $accelerated_pages)) {
							
							$this->utils->debug($debug, "Status ({$post_id}): Page Already Accelerated {$post_id}\n");
							continue; 

						} else {
					
							if ($post_acceleration_status == true) {
						
								$total_accelerated++;
								$accelerated_pages["{$post_id}"] = 1;
								$this->utils->all_pages_and_posts["$pid"]->accelerated = true;
							
								
							} else if ($disable_acceleration_on_remaining) {

								$accelerated_pages["{$post_id}"] = 0;
								$this->utils->all_pages_and_posts["$pid"]->accelerated = true;
							}
							
							if (!$post_acceleration_status) {
								//$reset_all_pages_and_posts = true;
								
								unset($this->utils->all_pages_and_posts["$pid"]);
							
							}


							$page_level_settings 			 = $this->utils->get_object_meta($post_id, "accelerator_overrides");
							if (!$post_acceleration_status) { 
								$post_acceleration_status = 0;
							}
							if (!array_key_exists("accelerated", $page_level_settings)) {
								//print "accelerating $post_acceleration_status\n";
								$page_level_settings['accelerated'] = $post_acceleration_status;
								$this->utils->update_object_meta($post_id, "accelerator_overrides", $page_level_settings);
								$this->utils->debug($debug, "Status: Setting Acceler Status {$post_id} -- {$post_acceleration_status}\n");
							}

						}

						if ($total_accelerated >= $accelerate_limit && !$disable_acceleration_on_remaining ) {
							$this->utils->debug($debug, "Status: LIMIT of Accelerated pages ({$this->settings['limits']['maximum_page_accelerations_available']}) < ".sizeof($accelerated_pages)."\n");
							break;
						}
					
				}
			//	var_dump($this->utils->all_pages_and_posts);
			//	print "</pre>";
				
				$end_size = sizeof($accelerated_pages);
				
				update_option("pegasaas_accelerated_pages", $accelerated_pages);
				$this->utils->debug($debug, "Status: Start Size {$start_size} and end size {$end_size}");

				if ($start_size != $end_size) { 
					$this->set_accelerated_pages();
				}
			} else {
				$this->utils->debug($debug, "Status: LIMIT of Accelerated pages ({$this->settings['limits']['maximum_page_accelerations_available']}) < ".sizeof($accelerated_pages)."\n");
			}
			
			$this->utils->debug($debug, "Status: # of accelerated pages ".sizeof($accelerated_pages)."\n");
			$this->utils->debug($debug, "</pre>");
			
		 	$this->utils->release_semaphore("auto_accelerate_pages");
		}
		
	} 
	
	
	
	
	
	
	function in_debug_mode($mode) {
		if (isset($_GET['pegasaas_debug']) && strstr($_GET['pegasaas_debug'], $mode) !== false) {
			return true;
		}
		return false;
	}
	



	
	function clear_stale_requests() {
		global $pegasaas;
		$debug = false;
		if ($debug) {
				print "<pre class='admin'>";
				print "Clear Stale Requests\n";
		}
		
		$stale_time = mktime(date("H") - 1);
		
		$all_pagespeed_benchmark_requests = $pegasaas->db->get_results("pegasaas_api_request", array("request_type" => "pagespeed-benchmark"));
		$stale_time = $stale_time - sizeof($all_pagespeed_bechmark_requests); // an hour less one request/minute
		$possible_stale_time_date = date("Y-m-d H:i:s", $stale_time);
		$pegasaas->db->delete_comparison("pegasaas_api_request", array("request_type" => "pagespeed-benchmark", "time" => array("value" => $possible_stale_time_date, "comparison" => "<")));

		$stale_time = mktime(date("H") - 1);
		$all_pagespeed_requests = $pegasaas->db->get_results("pegasaas_api_request", array("request_type" => "pagespeed"));
		$stale_time = $stale_time - sizeof($all_pagespeed_requests); // an hour less one request/minute
		$possible_stale_time_date = date("Y-m-d H:i:s", $stale_time);
		$pegasaas->db->delete_comparison("pegasaas_api_request", array("request_type" => "pagespeed", "time" => array("value" => $possible_stale_time_date, "comparison" => "<")));

		$stale_time = mktime(date("H") - 1);
		$all_optimization_requests = $pegasaas->db->get_results("pegasaas_api_request", array("request_type" => "optimization-request"));
		$stale_time = $stale_time - sizeof($all_optimization_requests); // an hour less one request/minute
		$possible_stale_time_date = date("Y-m-d H:i:s", $stale_time);
		$pegasaas->db->delete_comparison("pegasaas_api_request", array("request_type" => "optimization-request", "time" => array("value" => $possible_stale_time_date, "comparison" => "<")));
		
		
		
		
		if ($debug) {
			print "</pre>";
		}
	}

	
	function get_home_path() {
		
		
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

	function get_home_url($path = '', $scheme = null, $protocol = false) {
        $home    = set_url_scheme( get_option( 'home' ), $scheme );
		list( $home ) = explode( '?', $home );
		
		$home = rtrim($home, "/");
		
	    return $home;	
			
	}
	
	function get_content_url($path = '', $scheme = null, $protocol = false) {
		$home = trim($this->get_home_url($path, $scheme, $protocol), '/');
		//$home_path = $this->get_home_path();

	//	$content_folder = str_replace($home_path, '', WP_CONTENT_DIR);
		$content_folder = pegasaas_get_content_folder();
		$content_folder = trim($content_folder, '/');
	
		return trailingslashit($home).$content_folder;
	}
	
	
	function disable() {

	  	if ($this->settings['api_key'] != "") {
			$response = $this->api->post(array('change_status' => 0));
			$api_key = $this->settings['api_key'];
			$data = json_decode($response, true);

			if ($data['api_error'] != "") {
				$this->settings['last_api_check'] = time();
				$this->settings['error'] = "Unable to connect to pegasaas API Key Server";
				$response = json_encode(array("status" => -2, "reason" => "Unable to connect to API Key Server"));
			} else {

				if ($data['status'] == 1) {
					
					$this->settings = $data;
					$this->settings['api_key'] = $api_key;
					$this->settings['last_api_check'] = time();
								
				} else if ($data['status'] == 0) {
					$this->settings = $data;
				  $this->settings['status'] = 0;	
				  $this->settings['api_key'] = $api_key;
				  $this->settings['last_api_check'] = time();
			 
					
				} else {
					$this->settings['status'] = -1;
					$this->settings['api_key'] = "";
		
				}
			} 
	//var_dump($this->settings);
			/*
			$this->set_gzip($this->settings['settings']['gzip_compression']['status']);
			$this->set_browser_caching($this->settings['settings']['browser_caching']['status']);
			$this->set_benchmarker($this->settings['status']);
			$this->set_caching($this->settings['settings']['page_caching']['status']);
			$this->set_mod_pagespeed($this->settings['status']);
			*/
			
			$this->set_gzip(false);
			$this->set_browser_caching(false);
			$this->set_benchmarker(false);
			$this->set_caching(false);
			$this->set_mod_pagespeed(false);			
			
			update_option("pegasaas_settings", $this->settings);
			delete_option("pegasaas_development_mode");				
		

		}
	}
	

	function upgrade_completed($upgrader_object, $options = array()) {

		
		$upgraded_plugin = $upgrader_object->result['destination_name']; // the plugin being updated
		
		$current_plugin_path_name = plugin_basename($this->get_plugin_file()); // our plugin name
		if ($upgrader_plugin != "" && strstr($current_plugin_path_name, $upgrader_plugin)) { 

			// assert caching instructions
			$this->set_caching($this->settings['settings']['page_caching']['status'], $force_write = true);
			
			$plugin_version = $this->get_current_version();
			// record when updated
			$update_history = get_option("pegasaas_plugin_update_history", array());
			$update_history[] = array('when_updated' => time(),
									  'version' => $plugin_version);
		} 
	
	}
	
	
	function submit_optimization_request($resource_id, $buffer = "") {
		global $pegasaas;
		
		
		$debug = false || ($_GET['pegasaas-debug'] == "submit-optimization-request" && $pegasaas->settings['api_key'] == $_GET['api-key']);

		
		if ($url == "") {
			$wordpress_location = $this->utils->get_wp_location();
			
			$url = $_SERVER['REQUEST_URI'];
			$url = preg_replace('/'.preg_quote($wordpress_location, "/").'/', "", $url, 1);
		}
		
		if ($url == $this->get_home_url()) {
			$url = "/";
		} 
		//print $url;
		
		// required in order to properly map URL for non-latin characters so that
		// caching read/write can occur - January 29, 2019
		// $url = urlencode($url);
		
		if (strstr($url, "wp-admin")) { 

			$this->utils->log("Request optimize html url wp-admin detected -- existing");
			return false;
		}		
		
		
  		if ($this->settings['api_key'] != ""){
			
			$api_key = $this->settings['api_key'];
			
			$url = str_replace("?accelerator=off", "", $url);
			
			// strip wp rocket critical css 
			$buffer = $this->utils->strip_wprocket_critical_css($buffer);
			
		 
			//return false;
			$location = $this->utils->get_wp_location();

			
		
			if (!$this->db->has_record("pegasaas_api_request", array("resource_id" => $resource_id, "request_type" => "optimization-request"))) {
				
				
				$page_settings = $this->utils->get_object_meta($resource_id, "accelerator_overrides");
				$content_url = $this->get_content_url();
				$content_url_alt = content_url(); // in multi-site, this can be the non aliased url
				$home_url = home_url();
				$home_url_conditioned = $this->get_home_url();
				$theme_info = wp_get_theme();
				$plugin_uri = plugin_dir_url($this->get_plugin_file());
				$nginx_404_handling = $this->utils->nginx_404_handling();
				
				if (defined("SUBDOMAIN_INSTALL")) {
					$multisite_variation = "subdomain";
				} else {
					$multisite_variation = "subdirectory";
				}
				 

				$site_configurations = array("content_url" => $content_url, 
											 "content_url_alt" => $content_url_alt, 
											 "content_dir" => WP_CONTENT_DIR,
											 "cache_folder" => PEGASAAS_CACHE_FOLDER,
											 "home_url" => $home_url, 
											 "theme_name" => $theme_info->get("Name"),
											 "home_url_conditioned" => $home_url_conditioned,
											 "http_host" 		=> $this->utils->get_http_host(), 
											 "http_host_alt" 	=> $this->utils->get_http_host_alt(),
											 "https" => $_SERVER['HTTPS'],
											 "request_uri" => $_SERVER['REQUEST_URI'],
											 "document_root" => $_SERVER['DOCUMENT_ROOT'],
											 "home_path" => $this->get_home_path(),
											 "abspath" => ABSPATH,
											 "plugin_uri" => $plugin_uri,
											 "is_multisite" => is_multisite(),
											 "multisite_variation" => $multisite_variation,
											 "nginx_404_handling" => ($nginx_404_handling ? 2 : 0),
											 "preload_user_files" => array("resources" => $this->settings['settings']['preload_user_files']['resources']),
											 "dns_prefetch" => array("additional_domains" => $this->settings['settings']['dns_prefetch']['additional_domains']),
											 "essential_css" => array("css" => $this->settings['settings']['essential_css']['css']),
											 "lazy_load_scripts" => array("additional_scripts" => $this->settings['settings']['lazy_load_scripts']['additional_scripts'],
																		  "custom_scripts" => $this->settings['settings']['lazy_load_scripts']['custom_scripts']
																		  ),
											 "defer_unused_css" => array("exclude_stylesheets" => $this->settings['settings']['defer_unused_css']['exclude_stylesheets']),
											 "defer_render_blocking_js" => array("exclude_scripts" => $this->settings['settings']['defer_render_blocking_js']['exclude_scripts']),
											 "defer_render_blocking_css" => array("exclude_stylesheets" => $this->settings['settings']['defer_render_blocking_css']['exclude_stylesheets']),
											 "image_optimization" => array("exclude_images" => $this->settings['settings']['image_optimization']['exclude_images']),
											 "lazy_load_images" => array("exclude_images" => $this->settings['settings']['lazy_load_images']['exclude_images']),
											 "lazy_load_background_images" => array("exclude_images" => $this->settings['settings']['lazy_load_background_images']['exclude_images'])
				
											);
				if ($debug) {
					print "<pre>";
					var_dump($site_configurations);
					print "</pre>";
				}
//var_dump($site_configurations);
		
			
				$request_id = $this->record_optimization_request($resource_id);
				$post_fields = array();
				$post_fields['api_key'] = $api_key;
				$post_fields['domain'] 	= $_SERVER["HTTP_HOST"];
				$post_fields['url']		= $this->get_home_url().$url;
				$post_fields['version']	= 1;
				$post_fields['command']	= "submit-optimization-request";
				$post_fields['buffer']	= $buffer; 
				$post_fields['page_settings'] = json_encode($page_settings);
				$post_fields['site_configurations'] = json_encode($site_configurations);
				$post_fields['priority'] = true;
				$post_fields['callback_url'] = ($_SERVER['HTTPS'] == "on" ? "https://" : "http://").$this->utils->get_http_host().$location."/wp-admin/admin-ajax.php?wp_rid=".$resource_id."&request_id={$request_id}"; 

				if ($debug) {
					$response = $this->api->post($post_fields, array('timeout' => PEGASAAS_ACCELERATOR_API_TIMEOUT, 'blocking' => true));
					print "<pre>";
					var_dump($response);
					print "</pre>";
				} else {
					$this->api->post($post_fields, array('timeout' => PEGASAAS_ACCELERATOR_API_TIMEOUT, 'blocking' => false));
				}
			
				
			}
			
			return true;
		} 
				
		
	}


	function optimize_html($buffer = "") {		
		$debug = false;
		
		if (!$this->utils->memory_within_limits()) {
			return false;
		}
		
		$resource_id = $this->utils->get_object_id();

		return $this->submit_optimization_request($resource_id, $buffer);
		
	}	
	
	function record_optimization_request($resource_id) {
		global $pegasaas;
		
		$pegasaas->settings["limits"]['monthly_optimizations_remaining']--;
		update_option("pegasaas_settings", $pegasaas->settings);
		
		if ($pegasaas->hermes->should_send_limit_notification()) {
			$pegasaas->hermes->send_approaching_limit_notification();
		}
		
		$request_id = $pegasaas->db->add_record("pegasaas_api_request", array("resource_id" => $resource_id, "request_type" => "optimization-request", "time" => date("Y-m-d H:i:s")));
		return $request_id;
	}
	

	
	function set_init_notification($stage) {
		update_option("pegasaas_init_notification", $stage);
	}
	
	function enable() {
	  	if ($this->settings['api_key'] != "") {
			$api_key = $this->settings['api_key'];
			$post_fields = array("change_status" => 1);
			$response = $this->api->post($post_fields);
			
			if ($response == "") {
				$this->settings['last_api_check'] = time();
				$this->settings['error'] = "Unable to connect to pegasaas API Key Server";
				$response = json_encode(array("status" => -2, "reason" => "Unable to connect to API Key Server"));
			} else {
				$data = json_decode($response, true);

				if ($data['status'] == 1) {
					$this->settings = $data;
					$this->settings['api_key'] = $api_key;
					$this->settings['last_api_check'] = time();
								
				} else if ($data['status'] == 0) {
				  $this->settings = $data;
				  $this->settings['status'] = 0;	
				  $this->settings['api_key'] = $api_key;
				  $this->settings['last_api_check'] = time();
			  
				} else {
					$this->settings = $data;
					$this->settings['status'] = -1;
					$this->settings['api_key'] = "";		
				}
			}

			$this->set_gzip($this->settings['settings']['gzip_compression']['status']);
			$this->set_browser_caching($this->settings['settings']['browser_caching']['status']);
			$this->set_benchmarker($this->settings['status']);
			$this->set_caching($this->settings['settings']['page_caching']['status']);
			$this->set_mod_pagespeed($this->settings['status']);
			
			update_option("pegasaas_settings", $this->settings);		
			delete_option("pegasaas_development_mode");				

		}
	}
	
	function enable_development_mode($duration = 'one-hour') {
		
	  	if ($this->settings['api_key'] != "") {
			$this->enable();
			$expiration = "";
			if ($duration == '') {
				$duration = 'one-hour';
			}
			
			if ($duration == 'indefinitely') {
				$expiration = -1; // 5 years
				
			} else if ($duration == 'one-hour') {
				$expiration = time() + 3600;
			} else if ($duration == 'two-hours') {
				$expiration = time() + 7200;
			} else if ($duration == 'four-hours') {
				$expiration = time() + 14400;
			} else if ($duration == 'eight-hours') {
				$expiration = time() + 28800;
			} else if ($duration == 'one-day') {
				$expiration = time() + 86400;
			} else if ($duration == 'one-week') {
				$expiration = time() + 604800;
			} else if ($duration == 'one-month') {
				$expiration = time() + 2592000;
			}
			
			if ($expiration != "") {
				update_option('pegasaas_development_mode', $expiration);
			}			
		}
	}
	

	function enable_diagnostic_mode() {
	  	if ($this->settings['api_key'] != "") {
			$api_key = $this->settings['api_key'];
			$post_fields = array("change_status" => 2);
			$response = $this->api->post($post_fields);
			
			if ($response == "") {
				$this->settings['last_api_check'] = time();
				$this->settings['error'] = "Unable to connect to pegasaas API Key Server";
				$response = json_encode(array("status" => -2, "reason" => "Unable to connect to API Key Server"));
			} else {
				$data = json_decode($response, true);

				if ($data['status'] == 1 || $data['status'] == 0 || $data['status'] == 2) {
					$this->settings = $data;
					$this->settings['api_key'] = $api_key;
					$this->settings['last_api_check'] = time();
								
				} else {
					$this->settings = $data;
					$this->settings['status'] = -1;
					$this->settings['api_key'] = "";		
				}
			}

			$this->set_gzip($this->settings['settings']['gzip_compression']['status']);
			$this->set_browser_caching($this->settings['settings']['browser_caching']['status']);
			$this->set_benchmarker($this->settings['status']);
			$this->set_caching($this->settings['settings']['page_caching']['status']);
			$this->set_mod_pagespeed($this->settings['status']);
			
			update_option("pegasaas_settings", $this->settings);		
			delete_option("pegasaas_development_mode");				

		}
	}	
	
	
	
	/*
		Functions that edit the .htaccess: 
			set_caching				get_caching
			set_gzip				get_mod_gzip
			set_benchmarker			get_benchmarker
									get_mod_deflate
									get_mod_expires
			set_browser_caching
	*/
	
	function get_caching() {
		// this will provide a relative path from the root to the content folder (without trailing slash)
		$content_folder = $this->utils->get_content_folder_path();
		$redirect_to_primary_domain = "";
		
		$home_domain = str_replace("https://", "", $this->utils->strip_url_port($this->get_home_url()));
		$home_domain = str_replace("http://", "", $home_domain);
		$home_domain = trim($home_domain, '/');
		$home_domain_data = explode("/", $home_domain);
		$home_domain = $home_domain_data[0];
		
		$https_site = false;
		$wp_location = $this->utils->get_wp_location();
		$rewrite_base = rtrim($wp_location)."/";
		
		// do not push to HTTPS if the home url is not https
		// also do not assert to the home domain if this is multi-site, as it may not correspond to other installations
		if (strstr($this->get_home_url(), "https://") && !is_multisite()) {
			$https_site = true;
			// handle servers that use %{HTTP:X-Forwarded-Proto} instead of %{HTTPS}
			if ($_SERVER['HTTP_X_FORWARDED_PROTO'] != "") {
				$redirect_to_primary_domain .= "  RewriteCond %{HTTP:X-Forwarded-Proto} !https\n".
					"  RewriteRule (.*) https://{$home_domain}{$rewrite_base}\$1 [L,R=301]\n";		
			
			// handle servers that use PAGELY hosting
			} else if ($_SERVER['HTTP_X_PAGELY_SSL'] != "") {
				$redirect_to_primary_domain .= "  RewriteCond %{HTTP:X-Pagely-SSL} \"off\"\n".
					"  RewriteRule (.*) https://{$home_domain}{$rewrite_base}\$1 [L,R=301]\n";		
			} else {
				$redirect_to_primary_domain .= "  RewriteCond %{HTTPS} !on\n".
					"  RewriteRule (.*) https://{$home_domain}{$rewrite_base}\$1 [L,R=301]\n";				
			}
		
		}
		
		// do not assert to the home domain if this is multi-site, as it may not correspond to other installations
		if (!is_multisite()) {
			$redirect_to_primary_domain .= "  RewriteCond %{HTTP_HOST} !^{$home_domain}$\n".
			"  RewriteRule (.*) ".($https_site ? "https" : "http")."://{$home_domain}/\$1 [L,R=301]\n\n";
		}
		
		$version = $this->get_current_version();

		$code_block =  "# PEGASAAS ACCELERATOR PAGE CACHING START\n".
			"<IfModule mod_rewrite.c>\n".
			"  RewriteEngine On\n". 
			"  RewriteBase {$rewrite_base}\n".
			"{$redirect_to_primary_domain}".
			
			"  # temp cache handling\n".
			"  RewriteCond %{HTTP:Cookie} !wordpress_logged_in_\n".
			"  RewriteCond %{REQUEST_METHOD} !POST\n".
			"  RewriteCond %{QUERY_STRING} !.+ [OR]\n".
			"  RewriteCond %{QUERY_STRING} gpsi-call\n".
			"  RewriteCond %{HTTP:Cookie} !comment_author_\n".
			"  RewriteCond %{HTTP:Cookie} !wp-postpass\n".
			"  RewriteCond %{HTTP:Cookie} !wp_woocommerce_session\n";
		
		/* developer-edition begin component */
		if ($this->settings['settings']['accelerated_mobile_pages']['status'] === 1) {
			$code_block .= "  RewriteCond %{HTTP_USER_AGENT} '!(android|blackberry|googlebot-mobile|iemobile|ipad|iphone|ipod|opera mobile|palmos|webos)' [NC]\n".
				"  RewriteCond %{REQUEST_URI} !amp/$\n";
		}
		/* developer-edition end component */
		
		$code_block .=	"  RewriteCond %{DOCUMENT_ROOT}{$content_folder}/pegasaas-cache/\$1/index-temp.html -f [or]\n".
			"  RewriteCond \"".PEGASAAS_CACHE_FOLDER_PATH."/\$1/index-temp.html\" -f\n".
			"  RewriteRule ^(.*?)/?$ \"{$content_folder}/pegasaas-cache/\$1/index-temp.html\" [L]\n\n".
			
			"  # optimized cache handling\n".
			"  RewriteCond %{HTTP:Cookie} !wordpress_logged_in_\n".
			"  RewriteCond %{REQUEST_METHOD} !POST\n".
			"  RewriteCond %{QUERY_STRING} !.+ [OR]\n".
			"  RewriteCond %{QUERY_STRING} gpsi-call\n".
			"  RewriteCond %{HTTP:Cookie} !comment_author_\n".
			"  RewriteCond %{HTTP:Cookie} !wp-postpass\n".
			"  RewriteCond %{HTTP:Cookie} !wp_woocommerce_session\n";
		
		/* developer-edition begin component */
		if ($this->settings['settings']['accelerated_mobile_pages']['status'] === 1) {
			$code_block .= "  RewriteCond %{HTTP_USER_AGENT} '!(android|blackberry|googlebot-mobile|iemobile|ipad|iphone|ipod|opera mobile|palmos|webos)' [NC]\n".
				"  RewriteCond %{REQUEST_URI} !amp/$\n";
		}
		/* developer-edition end component */
		
		$code_block .= "  RewriteCond %{DOCUMENT_ROOT}{$content_folder}/pegasaas-cache/\$1/index.html -f [or]\n".
			"  RewriteCond \"".PEGASAAS_CACHE_FOLDER_PATH."/\$1/index.html\" -f\n".
			"  RewriteRule ^(.*?)/?$ \"{$content_folder}/pegasaas-cache/\$1/index.html\" [L]\n\n".
			
			"  <IfModule mod_setenvif.c>\n".
			"    # set an environment variable that says this is a cache hit\n".
			"    SetEnvIf Request_URI pegasaas-cache PEGASAAS_CACHE_HIT=true\n".
			"    SetEnvIf Request_URI \"index\\.html\$\" CONTENT_TYPE_HTML=true\n".
			"    SetEnvIf Request_URI \"index-temp\\.html\$\" PEGASAAS_TEMP_CACHE_HIT=true\n".
			"    SetEnvIf PEGASAAS_CACHE_HIT false CONTENT_TYPE_HTML=false\n".		
			
			"    <IfModule mod_headers.c>\n".
			"      # set the header to indicate whether this is a cache hit\n".
			"      Header set \"X-Pegasaas-Cache\" \"MISS\" env=!PEGASAAS_CACHE_HIT&&!PEGASAAS_TEMP_CACHE_HIT\n".
			"      Header set \"X-Pegasaas-Cache\" \"HIT\" env=PEGASAAS_CACHE_HIT\n".
			"      Header set \"X-Pegasaas-Cache\" \"TEMPORARY\" env=PEGASAAS_TEMP_CACHE_HIT\n".
			"    </IfModule>\n".
			"  </IfModule>\n\n".
			"  <IfModule mod_headers.c>\n".
			"    # set the powered-by header\n".
			"    Header set \"X-Powered-By\" \"Pegasaas Accelerator WP {$version}\"\n\n".
			
			"    # set the header to indicate whether this is a cache hit\n".
			"    Header set \"Content-Type\" \"text/html; charset=UTF-8\" env=CONTENT_TYPE_HTML\n".
			"  </IfModule>\n\n".
			
			"  # instructions to redirect from viewing the HTMLcache file directly\n".
			"  RewriteCond %{THE_REQUEST} pegasaas-cache\n".
			"  RewriteCond %{THE_REQUEST} index.html\n".
			"  RewriteCond %{QUERY_STRING} !.+\n".
			"  RewriteCond %{HTTPS} on\n".
			"  RewriteRule (.*?)wp-content/pegasaas-cache/(.*?)index.html https://%{HTTP_HOST}/$1$2 [L,R=301]\n\n".
			"  RewriteCond %{THE_REQUEST} pegasaas-cache\n".
			"  RewriteCond %{THE_REQUEST} index.html\n".
			"  RewriteCond %{QUERY_STRING} !.+\n".
			"  RewriteCond %{HTTPS} !on\n".
			"  RewriteRule (.*?)wp-content/pegasaas-cache/(.*?)index.html http://%{HTTP_HOST}/$1$2 [L,R=301]\n".
			"</IfModule>\n".
			"# PEGASAAS ACCELERATOR PAGE CACHING END\n\n";
		
		return $code_block;
	}

	function get_wp_content_caching() {		
		$rewrite_base = rtrim($this->utils->get_wp_location())."/";
		$code_block =  "# PEGASAAS ACCELERATOR CACHE FOLDER INSTRUCTIONS START\n".
			"# This .htaccess is required for installations that have 404 handling disabled\n".
			"<IfModule mod_rewrite.c>\n".
			"RewriteEngine On\n". 
			"RewriteBase {$rewrite_base}\n".
			"RewriteRule ^index\\.php\$ - [L]\n".
			"RewriteCond %{REQUEST_FILENAME} !-f\n".
			"RewriteCond %{REQUEST_FILENAME} !-d\n".
			"RewriteRule . {$rewrite_base}index.php [L]\n".
			"</IfModule>\n".
			"# PEGASAAS ACCELERATOR CACHE FOLDER INSTRUCTIONS END\n\n";
		
		return $code_block;
	}	
	
	function get_mod_gzip() {
		return "# PEGASAAS ACCELERATOR GZIP START\n".
			"<IfModule mod_gzip.c>\n".
				"  mod_gzip_on Yes\n".
				"  mod_gzip_dechunk Yes\n".
				"  mod_gzip_item_include file .(html?|txt|css|js|php|pl)$\n".
				"  mod_gzip_item_include handler ^cgi-script$\n".
				"  mod_gzip_item_include mime ^text/.*\n".
				"  mod_gzip_item_include mime ^application/x-javascript.*\n".
				"  mod_gzip_item_include mime ^application/ld+json\n".
				"  mod_gzip_item_exclude mime ^image/.*\n".
				"  mod_gzip_item_exclude rspheader ^Content-Encoding:.*gzip.*\n".
			"</IfModule>\n".
			"# PEGASAAS ACCELERATOR GZIP END\n\n";	
	}
	
	function get_mod_pagespeed() {
		return "# PEGASAAS ACCELERATOR MOD_PAGESPEED START\n".
			"<IfModule pagespeed_module>\n".
				"  ModPagespeed off\n".
			"</IfModule>\n".
			"# PEGASAAS ACCELERATOR MOD_PAGESPEED END\n\n";	
	}	
	
	function get_mod_deflate() {
		return "# PEGASAAS ACCELERATOR DEFLATE START\n".
			"<IfModule mod_deflate.c>\n".
  "  AddOutputFilterByType DEFLATE text/html\n".
  "  AddOutputFilterByType DEFLATE text/css\n".
  "  AddOutputFilterByType DEFLATE text/javascript\n".
  "  AddOutputFilterByType DEFLATE text/xml\n".
  "  AddOutputFilterByType DEFLATE text/plain\n".
  "  AddOutputFilterByType DEFLATE image/x-icon\n".
  "  AddOutputFilterByType DEFLATE image/svg+xml\n".
  "  AddOutputFilterByType DEFLATE application/ld+json\n".			
  "  AddOutputFilterByType DEFLATE application/rss+xml\n".
  "  AddOutputFilterByType DEFLATE application/javascript\n".
  "  AddOutputFilterByType DEFLATE application/x-javascript\n".
  "  AddOutputFilterByType DEFLATE application/xml\n".
  "  AddOutputFilterByType DEFLATE application/xhtml+xml\n".
  "  AddOutputFilterByType DEFLATE application/x-font\n".
  "  AddOutputFilterByType DEFLATE application/x-font-truetype\n".
  "  AddOutputFilterByType DEFLATE application/x-font-ttf\n".
  "  AddOutputFilterByType DEFLATE application/x-font-otf\n".
  "  AddOutputFilterByType DEFLATE application/x-font-opentype\n".
  "  AddOutputFilterByType DEFLATE application/vnd.ms-fontobject\n".
  "  AddOutputFilterByType DEFLATE font/ttf\n".
  "  AddOutputFilterByType DEFLATE font/otf\n".
  "  AddOutputFilterByType DEFLATE font/opentype\n\n".
				
  "  # For Olders Browsers Which Can't Handle Compression\n".
  "  BrowserMatch ^Mozilla/4 gzip-only-text/html\n".
  "  BrowserMatch ^Mozilla/4\.0[678] no-gzip\n".
  "  BrowserMatch \bMSIE !no-gzip !gzip-only-text/html\n".
			"</IfModule>\n".
			"# PEGASAAS ACCELERATOR DEFLATE END\n\n";
	}
	function get_benchmarker() {
		$rewrite_base = rtrim($this->utils->get_wp_location())."/";
		return  "# PEGASAAS ACCELERATOR BENCHMARKER START\n".
			"<IfModule mod_rewrite.c>\n".
				"  RewriteEngine On\n".
				"  RewriteBase {$rewrite_base}\n".
				"  RewriteCond %{QUERY_STRING} accelerator=off\n".
				"  RewriteRule ^(.*)$ $1?accelerate=off&%{QUERY_STRING} [NS,E=no-gzip:1,E=dont-vary:1,E=no-cache]\n".
			"</IfModule>\n".
		"# PEGASAAS ACCELERATOR BENCHMARKER END\n\n";
	}
	function get_mod_expires() {
		return  "# PEGASAAS ACCELERATOR EXPIRES START\n".
			"<IfModule mod_expires.c>\n".
				"  ExpiresActive On\n".
				"  ExpiresDefault \"access 14 days\"\n".
				"  ExpiresByType text/css \"access 1 year\"\n".
				"  ExpiresByType text/html \"access 2 days\"\n".
				"  ExpiresByType image/png \"access 1 year\"\n".
				"  ExpiresByType image/gif \"access 1 year\"\n".
				"  ExpiresByType image/jpg \"access 1 year\"\n".
				"  ExpiresByType image/jpeg \"access 1 year\"\n".
				"  ExpiresByType text/x-javascript \"access 1 year\"\n".
				"  ExpiresByType application/pdf \"access 1 year\"\n".
				"  ExpiresByType image/x-icon \"access 1 year\"\n".
				"  ExpiresByType application/x-shockwave-flash \"access 7 months\"\n".
			"</IfModule>\n".
			"# PEGASAAS ACCELERATOR EXPIRES END\n\n";
	}
	

	function get_htaccess_contents($folder = "") {
		if ($this->is_apache() || $this->is_litespeed()) {
			$htaccess_location = $this->get_home_path()."{$folder}.htaccess";
			$htaccess_file = file($htaccess_location);
			return implode("", $htaccess_file);
		} else {
			return "";
		}
	}
	
	function set_caching($enable, $force_write = false) {
		$debug = false;
		
		// if plugin is remotely disabled or is in diagnostic mode, then disable caching
		if ($this->settings['status'] == 0 || $this->settings['status'] == 2) {
			$enable = false;
		}
		if ($debug) { print "<pre class='admin'>"; }

		if ($this->is_apache() || $this->is_litespeed()) {
			

	  		$htaccess_location = $this->get_home_path().".htaccess";
			$htaccess_file = file($htaccess_location);
			$htaccess_file = implode("", $htaccess_file);
			$htaccess_original = $htaccess_file;
			
			if ($enable) {
				if (!is_multisite()) {
					$state = "adding";
					// if we are using file based caching served via .htaccess, then add it
					if ($this->settings['settings']['page_caching']['status'] == 1 || $this->settings['settings']['page_caching']['status'] == 2 ) {
						if (strpos($htaccess_file, "ACCELERATOR PAGE CACHING START") === false || $force_write) {
							$htaccess_file = $this->get_caching().$htaccess_file;
						} 

					// if we are not using file based caching via .htaccess, then make sure the instructions are not in the .htaccess control file
					} else {					
						if (strpos($htaccess_file, "ACCELERATOR PAGE CACHING START") !== false || $force_write) {
							$htaccess_file = str_replace($this->get_caching(), "", $htaccess_file);

							// use fallback method
							if (strpos($htaccess_file, "ACCELERATOR PAGE CACHING START") !== false) {
								$htaccess_file = preg_replace("/(# (PEGASAAS )?ACCELERATOR PAGE CACHING START)(.*)# (PEGASAAS )?ACCELERATOR PAGE CACHING END\n\n/si", "", $htaccess_file);
							}
						}
					}
				}
				
				// apply new .htaccess file to pegasas-caching folder
				$this->cache->asset_folder_path(PEGASAAS_CACHE_FOLDER_PATH."/");
				//print "trying to write file : ".PEGASAAS_CACHE_FOLDER_PATH."/.htaccess";
				$this->utils->write_file(PEGASAAS_CACHE_FOLDER_PATH."/.htaccess", $this->get_wp_content_caching());
				
				
			} else {
				$state = "removing";
	
				$htaccess_file = preg_replace("/(# (PEGASAAS )?ACCELERATOR PAGE CACHING START)(.*)# (PEGASAAS )?ACCELERATOR PAGE CACHING END\r\n\r\n/si", "", $htaccess_file);
				$htaccess_file = preg_replace("/(# (PEGASAAS )?ACCELERATOR PAGE CACHING START)(.*)# (PEGASAAS )?ACCELERATOR PAGE CACHING END\r\n/si", "", $htaccess_file);

				$htaccess_file = preg_replace("/(# (PEGASAAS )?ACCELERATOR PAGE CACHING START)(.*)# (PEGASAAS )?ACCELERATOR PAGE CACHING END\n\n/si", "", $htaccess_file);
				$htaccess_file = preg_replace("/(# (PEGASAAS )?ACCELERATOR PAGE CACHING START)(.*)# (PEGASAAS )?ACCELERATOR PAGE CACHING END\n/si", "", $htaccess_file);
				$htaccess_file = preg_replace("/(# (PEGASAAS )?ACCELERATOR PAGE CACHING START)(.*)# (PEGASAAS )?ACCELERATOR PAGE CACHING END/si", "", $htaccess_file);
			
			}
				
			if ($htaccess_file != $htaccess_original) {
				// copy to a test folder
				if ($this->utils->is_htaccess_safe($htaccess_file, "PAGE CACHING ({$state})")) {
					$this->utils->write_file($htaccess_location.'--backup', $htaccess_original);
					$this->utils->write_file($htaccess_location, $htaccess_file);
				}
				
	
				
				
			
				
			} else {
					$this->utils->log("Unable to write CACHING instructions to {$htaccess_location}", "file_permissions");

			}
	  } else {
	  }
			if ($debug) { print "</pre>"; }
	}
	
	
	function set_gzip($enable) {
		if ($this->settings['status'] == 0) {
			$enable = false;
		}
		
		if ($this->is_apache() || $this->is_litespeed()) {
	  		$htaccess_location = $this->get_home_path().".htaccess";
		
			$htaccess_file 		= file($htaccess_location);
			$htaccess_file 		= implode("", $htaccess_file);
			$htaccess_original 	= $htaccess_file;
			
			if ($enable) {
				$state = "adding";
				if (strpos($htaccess_file, "mod_deflate") === false) {
					
					$htaccess_file = $this->get_mod_deflate().$htaccess_file;
				}
				
				if (strpos($htaccess_file, "mod_gzip") === false) {
					$htaccess_file = $this->get_mod_gzip().$htaccess_file;
				}
			} else {
				$state = "removing";
				if (strpos($htaccess_file, "mod_deflate") !== false) {
					$htaccess_file = preg_replace("/(# (PEGASAAS )?ACCELERATOR DEFLATE START)(.*)# (PEGASAAS )?ACCELERATOR DEFLATE END\n\n/si", "", $htaccess_file);
				}
				
				if (strpos($htaccess_file, "mod_gzip") !== false) {
					$htaccess_file = preg_replace("/(# (PEGASAAS )?ACCELERATOR GZIP START)(.*)# (PEGASAAS )?ACCELERATOR GZIP END\n\n/si", "", $htaccess_file);

				}
			}

			if ($htaccess_file != $htaccess_original) {
					if ($this->utils->is_htaccess_safe($htaccess_file, "MOD_GZIP ({$state})")) {
					$this->utils->write_file($htaccess_location.'--backup', $htaccess_original);
					$this->utils->write_file($htaccess_location, $htaccess_file);
				}
				//$this->utils->write_file($htaccess_location, $htaccess_file);
				
			}
	  } else {
	  }
	}	
	
	
	function set_benchmarker($enable) {
		if ($this->settings['status'] == 0) {
			$enable = false;
		}

		if ($this->is_apache() || $this->is_litespeed()) {

	  		$htaccess_location = $this->get_home_path().".htaccess";
			$htaccess_file = file($htaccess_location);
			$htaccess_file = implode("", $htaccess_file);
			$htaccess_original = $htaccess_file;
			
			if ($enable) {
				$state = "adding";
				if (strpos($htaccess_file, "ACCELERATOR BENCHMARKER START") === false) {
					$htaccess_file = $this->get_benchmarker().$htaccess_file;
				}
			} else {
				$state = "removing";
				if (strpos($htaccess_file, "ACCELERATOR BENCHMARKER START") !== false) {
					$htaccess_file = preg_replace("/(# (PEGASAAS )?ACCELERATOR BENCHMARKER START)(.*)# (PEGASAAS )?ACCELERATOR BENCHMARKER END\n\n/si", "", $htaccess_file);
				}			
			}
			if ($htaccess_file != $htaccess_original) {
				if ($this->utils->is_htaccess_safe($htaccess_file, "BENCHMARKER ({$state})")) {
					$this->utils->write_file($htaccess_location.'--backup', $htaccess_original);
					$this->utils->write_file($htaccess_location, $htaccess_file);
				}				
				
			}	  
	  	} else {
	  	}
	}
	
	function set_mod_pagespeed($enable) {
		if ($this->settings['status'] == 0) {
			$enable = false;
		}

		if ($this->is_apache() || $this->is_litespeed()) {

	  		$htaccess_location = $this->get_home_path().".htaccess";
			$htaccess_file = file($htaccess_location);
			$htaccess_file = implode("", $htaccess_file);
			$htaccess_original = $htaccess_file;
			
			if ($enable) {
				$state = "adding";
				if (strpos($htaccess_file, "PEGASAAS ACCELERATOR MOD_PAGESPEED START") === false) {
					$htaccess_file = $this->get_mod_pagespeed().$htaccess_file;
				}
			} else {
				$state = "removing";
				if (strpos($htaccess_file, "PEGASAAS ACCELERATOR MOD_PAGESPEED START") !== false) {
					$htaccess_file = preg_replace("/(# PEGASAAS ACCELERATOR MOD_PAGESPEED START)(.*)# PEGASAAS ACCELERATOR MOD_PAGESPEED END\n\n/si", "", $htaccess_file);
				}			
			}
			if ($htaccess_file != $htaccess_original) {
				if ($this->utils->is_htaccess_safe($htaccess_file, "MOD_PAGESPEED ({$state})")) {
					$this->utils->write_file($htaccess_location.'--backup', $htaccess_original);
					$this->utils->write_file($htaccess_location, $htaccess_file);
				}				
				
			}	  
	  	} else {
	  	}
	}	
	
	function set_browser_caching($enable) {
		
		if ($this->settings['status'] == 0) {
			$enable = false;
		}
		
		
		if ($this->is_apache() || $this->is_litespeed()) {
	  		$htaccess_location = $this->get_home_path().".htaccess";
		
			$htaccess_file = file($htaccess_location);
			$htaccess_file = implode("", $htaccess_file);
			$htaccess_original = $htaccess_file;
			
			if ($enable) {
				$state = "adding";
				if (strpos($htaccess_file, "mod_expires") === false) {
					$htaccess_file = $this->get_mod_expires().$htaccess_file;
				}
				
			} else {
				$state = "removing";
				if (strpos($htaccess_file, "mod_expires") !== false) {
					$htaccess_file = preg_replace("/(# (PEGASAAS )?ACCELERATOR CACHING START)(.*)# (PEGASAAS )?ACCELERATOR CACHING END\n\n/si", "", $htaccess_file);
					$htaccess_file = preg_replace("/(# (PEGASAAS )?ACCELERATOR EXPIRES START)(.*)# (PEGASAAS )?ACCELERATOR EXPIRES END\n\n/si", "", $htaccess_file);
				}			
				
			}

			if ($htaccess_file != $htaccess_original) {
				if ($this->utils->is_htaccess_safe($htaccess_file, "BROWSER CACHING ({$state})")) {
					$this->utils->write_file($htaccess_location.'--backup', $htaccess_original);
					$this->utils->write_file($htaccess_location, $htaccess_file);
				}				
				
				//$this->utils->write_file($htaccess_location, $htaccess_file);
			}
	  	
		  
	  } else {
		
		
	  }
		
	}	
	
	function pegasaas_enable_feature() {
		$feature = $_POST['feature'];
		$this->enable_feature($feature);
	}
	
	function enable_feature($feature) {
		$this->set_feature($feature, 1);
		
			
			
	}
	
	
	function disable_feature($feature) {
		$this->set_feature($feature, 0);
	}
	
	function save_local_setting($setting, $setting_data) {
		$setting_name = "pegasaas_{$setting}";
		$setting_data = stripslashes($setting_data);
		//var_dump($_POST);
		//print $setting;
		update_option($setting_name, $setting_data);
		
		if ($setting == "cloudflare_api_key" || $setting=="cloudflare_account_email"  || $setting == "cloudflare_authorization_type") {
			update_option("pegasaas_cloudflare_last_auth_query_time", 0);
			update_option("pegasaas_cloudflare_last_exists_query_time", 0);
			
		}
		
		if ($setting == "cloudflare_zone_id") {
			update_option("pegasaas_cloudflare_last_zone_id_query_time", 0);
			$this->settings['settings']['cloudflare']['zone_id'] = $setting_data;
		}
		
		if ($setting == "cloudflare_api_key") {
			$this->settings['settings']['cloudflare']['api_key'] = $setting_data;
		}
		if ($setting == "cloudflare_account_email") {
			$this->settings['settings']['cloudflare']['account_email'] = $setting_data;
		}
		if ($setting == "cloudflare_zone_id") {
			$this->settings['settings']['cloudflare']['zone_id'] = $setting_data;
		}		
		
		if ($setting == "cloudflare_authorization_type") {
			$this->settings['settings']['cloudflare']['authorization_type'] = $setting_data;
		}		
		
		if ($setting == "dynamic_urls_additional_args") {
			$this->settings['settings']['dynamic_urls']['additional_args'] = $setting_data;
		}		
		
		if ($setting == "exclude_urls_urls") {
			
			$this->settings['settings']['exclude_urls']['urls'] = $setting_data;
		}		
		
		if ($setting == "defer_render_blocking_js_exclude_scripts") {
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {	
				$this->cache->clear_html_cache();	
			}

			$this->settings['settings']['defer_render_blocking_js']['exclude_scripts'] = $setting_data;
		}
		
		if ($setting == "lazy_load_scripts_additional_scripts") {
			//print "okay";
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {	
				$this->cache->clear_html_cache();	
			}
			$setting_data = get_option("pegasaas_lazy_load_scripts_custom_scripts", array());
			
			$urls_to_add = explode("\n", $_POST['s']);
			foreach ($urls_to_add as $url) {
				//print "should add $url<br>";
				$setting_data["{$url}"] = array("status" => 1,
											"mobile_status" => 1,
											"desktop_status" => 1);
				
				// update it in the settings (that may be visible during this page load)
				$this->settings['settings']['lazy_load_scripts']['custom_scripts']["{$url}"] = $setting_data["{$url}"];
			}

			// store the updated custom scripts
			update_option("pegasaas_lazy_load_scripts_custom_scripts", $setting_data);
			
			// we no longer store this data in this setting
			delete_option($setting_name);
		}


		
		
		
		
		if ($setting == "lazy_load_images_exclude_images") {
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {	
				$this->cache->clear_html_cache();	
			}

			$this->settings['settings']['lazy_load_images']['exclude_images'] = $setting_data;
		}
		
		if ($setting == "image_optimization_exclude_images") {
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {	
				$this->cache->clear_html_cache();	
			}

			$this->settings['settings']['image_optimization']['exclude_images'] = $setting_data;
		}		
		
		if ($setting == "lazy_load_background_images_exclude_images") {
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {	
				$this->cache->clear_html_cache();	
			}

			$this->settings['settings']['lazy_load_background_images']['exclude_images'] = $setting_data;
		}

		if ($setting == "defer_unused_css_exclude_stylesheets") {
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {	
				$this->cache->clear_html_cache();	
			}

			$this->settings['settings']['defer_unused_css']['exclude_stylesheets'] = $setting_data;
		}
		
		if ($setting == "defer_render_blocking_css_exclude_stylesheets") {
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {	
				$this->cache->clear_html_cache();
			}

			$this->settings['settings']['defer_render_blocking_css']['exclude_stylesheets'] = $setting_data;
		}	
		
		if ($setting == "dns_prefetch_additional_domains") {
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {	
				$this->cache->clear_html_cache();	
			}

			$this->settings['settings']['dns_prefetch']['additional_domains'] = $setting_data;
		}
		
		if ($setting == "preload_user_files_resources") {
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {	
				$this->cache->clear_html_cache();	
			}

			$this->settings['settings']['preload_user_files']['resources'] = $setting_data;
		}
		if ($setting == "essential_css_css") {
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {	
				$this->cache->clear_html_cache();	
			}

			$this->settings['settings']['essential_css']['css'] = $setting_data;
		}		
		
		

		

		
	}

	
	function set_woocommerce_product_categories_accelerated($enabled, $save_setting = false) {
		if ($save_setting) {
			update_option("pegasaas_woocommerce_product_categories_accelerated", $enabled);
		}
		
		$categories = $this->utils->get_all_woocommerce_product_categories();
			
			foreach ($categories as $category) {
				$resource_id = $category->slug;
				$page_level_settings = $this->utils->get_object_meta($resource_id, "accelerator_overrides");
			
				$page_level_settings['accelerated'] = $enabled;
				$this->utils->update_object_meta($resource_id, "accelerator_overrides", $page_level_settings);
			}
		
	}	

	function set_woocommerce_product_tags_accelerated($enabled, $save_setting = false) {
		if ($save_setting) {
			update_option("pegasaas_woocommerce_product_tags_accelerated", $enabled);
		}
		
		$categories = $this->utils->get_all_woocommerce_product_tags();
			
			foreach ($categories as $category) {
				$resource_id = $category->slug;
				$page_level_settings = $this->utils->get_object_meta($resource_id, "accelerator_overrides");
			
				$page_level_settings['accelerated'] = $enabled;
				$this->utils->update_object_meta($resource_id, "accelerator_overrides", $page_level_settings);
			}
		
	}		
	
	function set_categories_accelerated($enabled, $save_setting = false) {
		if ($save_setting) {
			update_option("pegasaas_blog_categories_accelerated", $enabled);
		}
		
		$categories = $this->utils->get_all_categories();
			
			foreach ($categories as $category) {
				$resource_id = $category->slug;
				$page_level_settings = $this->utils->get_object_meta($resource_id, "accelerator_overrides");
				
				$page_level_settings['accelerated'] = $enabled;
				$this->utils->update_object_meta($resource_id, "accelerator_overrides", $page_level_settings);
			}
		
	}
	
	function set_home_page_accelerated($enabled, $save_setting = false) {
		if ($save_setting) {
			update_option("pegasaas_blog_home_page_accelerated", $enabled);
		}		
		
		$resource_id = "/";
			
		$page_level_settings = $this->utils->get_object_meta($resource_id, "accelerator_overrides");
		$page_level_settings['accelerated'] = $enabled;
		$this->utils->update_object_meta($resource_id, "accelerator_overrides", $page_level_settings);
		
	}
	
	function toggle_local_setting($setting) {
		$setting_name = "pegasaas_{$setting}";
		$default_setting = 0;
		if ($setting == "lazy_load_scripts_instagram_feed") {
			$default_setting = 1;
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {
				$this->cache->clear_html_cache();	
			}

		}
		if ($setting == "lazy_load_scripts_thirstyaffiliates") {
			$default_setting = 1;
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {
				$this->cache->clear_html_cache();	
			}
		}
		if ($setting == "lazy_load_scripts_jetpack_twitter") {
			$default_setting = 1;
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {
				$this->cache->clear_html_cache();
			}
		}	
		
		if ($setting == "lazy_load_scripts_google_recaptcha") {
			$default_setting = 1;
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {
				$this->cache->clear_html_cache();
			}
		}	
		
		if ($setting == "lazy_load_scripts_wordpress") {
			$default_setting = 1;
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {
				$this->cache->clear_html_cache();	
			}
		}			
		
		if ($setting == "blog_home_page_accelerated") {
			
			$this->cache->clear_html_cache("/");
			$default_setting = 1;
		}
		if ($setting == "blog_categories_accelerated") {		
			$default_setting = 1;
			$this->cache->clear_categories_cache();
		}	

		if ($setting == "woocommerce_product_categories_accelerated") {		
			$default_setting = 1;
			$this->cache->clear_woocommerce_product_categories_cache();
		}	
		if ($setting == "woocommerce_product_tags_accelerated") {		
			$default_setting = 1;
			$this->cache->clear_woocommerce_product_tags_cache();
		}		
		
		if ($setting == "dynamic_urls_utm_source" ||
		   $setting == "dynamic_urls_utm_campaign" ||
		   $setting == "dynamic_urls_utm_medium" ||
		   $setting == "dynamic_urls_utm_term" ||
		   $setting == "dynamic_urls_utm_content" ||
		   $setting == "dynamic_urls_gclid" ||
		   $setting == "dynamic_urls_keyword" ) {
			
			$default_setting = 1;
		}	
		$setting_data = get_option($setting_name, $default_setting);
		if ($setting_data == 0) {
			$setting_data = 1;
		} else {
			$setting_data = 0;
		}
		if ($setting == "blog_home_page_accelerated") {
			$this->set_home_page_accelerated($setting_data);
		}	
		if ($setting == "blog_categories_accelerated") {
			$this->set_categories_accelerated($setting_data);
		}	
		if ($setting == "woocommerce_product_categories_accelerated") {
			$this->set_woocommerce_product_categories_accelerated($setting_data);
		}			
		if ($setting == "woocommerce_product_tags_accelerated") {
			$this->set_woocommerce_product_tags_accelerated($setting_data);
		}		
		
		//print "savign $setting_name as $setting_data";
		
		
		update_option($setting_name, $setting_data);
		
	
	}

	
	function toggle_local_complex_setting($settings) {

		$setting = $_POST['f'];
		$setting_name = "pegasaas_{$setting}"; 
		$default_setting = 0;

		$setting_data = get_option($setting_name, array());

		if ($setting == "lazy_load_scripts_custom_scripts") {
			$url = $_POST['url'];
			$mobile_setting = $_POST['mobile_setting'];
			$desktop_setting = $_POST['desktop_setting'];
			$detected_lazy_loadable_scripts = $this->scanner->get_lazy_loadable_scripts();
			
			
			if ($setting_data["{$url}"]['status'] === "") {
			   $current_setting = $detected_lazy_loadable_scripts["$url"]["default"];	
				
			} else {
				$current_setting = $setting_data["{$url}"]['status'];
			}
			if ($_POST['c'] == "toggle-local-complex-setting") {
				if ($current_setting == 0) {
					$status = 1;
				} else {
					$status = 0;
				}
			} else {
				$status = $current_setting;
			}
			
			
			
			
			$is_globally_available_script = $this->settings['settings']['lazy_load_scripts']['custom_scripts']["{$url}"]["is_globally_available"];
				
			$setting_data["{$url}"] = array("status" => $status,
												"mobile_status" => $mobile_setting,
												"desktop_status" => $desktop_setting);
			
			$site_resources = get_option("pegasaas_in_page_scripts", array());

			$is_in_page_script = isset($site_resources["$url"]);
			
			
			
			// remove this setting entirely if the script is a manually added script
			// or one that may be left over from an uninstalled theme or plugin
			if ($status == 0 && (!$is_in_page_script && !$is_globally_available_script)) {
				unset($setting_data["{$url}"]);
			}
			//var_dump($setting_data);
			if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
			} else {
				$this->cache->clear_html_cache();	
			}
			
			
			
		}
		
	//	var_dump($setting_data);
		
		
		
	
		
		
		update_option($setting_name, $setting_data);
		
	
	}	
	
	function set_feature($feature, $status) {
		$debug = false;
		
	  	if ($this->settings['api_key'] != "") {
			$api_key = $this->settings['api_key'];
			if ($debug) { 
				print "<pre class='admin'>";
				print $feature."=".$status;
				print "</pre>";
			}
			
			$post_fields = array();
			$post_fields['change_feature_status'] 	= $status;
			$post_fields['feature'] 				= $feature;
			
			$response = $this->api->post($post_fields);
			if ($debug) {
				print "<pre class='admin'>";
				var_dump($response);
				print "</pre>";
			}
			
			if ($response == "") {
				$this->settings['last_api_check'] = time();
				$this->settings['error'] = "Unable to connect to pegasaas API Key Server";
				$response = json_encode(array("status" => -2, "reason" => "Unable to connect to API Key Server"));
			
			} else {
			
				$data = json_decode($response, true);
				if ($debug) {
					print "<pre class='admin'>";
					var_dump($data);
					print "</pre>";
				}
				
				if ($data['status'] == 1) {
					$this->settings = $data;
					$this->settings['last_api_check'] = time();
								
				} else if ($data['status'] == 0) {
				  	$this->settings = $data;
				  $this->settings['api_key'] = $api_key;
				  $this->settings['last_api_check'] = time();
			  
				} else {
					$this->settings['status'] = -1;
					$this->settings['api_key'] = "";
		
				}
			}
			
			
			update_option("pegasaas_settings", $this->settings);			
		
			if ($feature == "gzip_compression") {
				$this->set_gzip($status);
			} else if ($feature == "browser_caching") {
				$this->set_browser_caching($status);
			} else if ($feature == "wordlift") {
				$this->set_wordlift($status);
				
			} else if ($feature == "dns_prefetch") {
				if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
				//print "should not clear";
				} else {
				//	print "should clear";
					$this->cache->clear_html_cache();
				}
			} else if ($feature == "minify_html") {
				if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
				//print "should not clear";
				} else {
					//print "should clear";
					//var_dump($_POST);
					$this->cache->clear_html_cache();
				}				
			} else if ($feature == "lazy_load_scripts") {
				if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
				} else {
					$this->cache->clear_html_cache();
				}
			} else if ($feature == "lazy_load") {
				if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
				
				} else {
					$this->cache->clear_html_cache();
				}
			} else if ($feature == "lazy_load_images") {
				if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
				
				} else {
					$this->cache->clear_html_cache();
				}			
			} else if ($feature == "lazy_load_background_images") {
				if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
				
				} else {
					$this->cache->clear_html_cache();
				}
			} else if ($feature == "lazy_load_youtube") {
				if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
				
				} else {
					$this->cache->clear_html_cache();
				}				
			} else if ($feature == "minify_css") {

			} else if ($feature == "combine_css") {
				if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
				
				} else {
					$this->cache->clear_html_cache();
				}				
				
			} else if ($feature == "disable_wp_emoji") {
				if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
				
				} else {
					$this->cache->clear_html_cache();
				}
				
			} else if ($feature == "defer_render_blocking_js") {
				if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
				
				} else {
					$this->cache->clear_html_cache();
				}				
			} else if ($feature == "defer_render_blocking_css") {
				if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
				
				} else {
					$this->cache->clear_html_cache();
				}				
			} else if ($feature == "defer_unused_css") {
				if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
				
				} else {
					$this->cache->clear_html_cache();
				}				
			} else if ($feature == "inject_critical_css") {
				if (array_key_exists('cache', $_POST) && $_POST['cache'] == "do-not-clear") {
				
				} else {
					$this->cache->clear_html_cache();
				}				
			} else if ($feature == "page_caching") {
				$this->set_caching($status);
				

				
			}
		}
		
	}


	function is_apache() {
		$this->utils->log("Server Software: {$_SERVER['SERVER_SOFTWARE']}", "server_info");

		return (strpos( $_SERVER['SERVER_SOFTWARE'], 'Apache') !== false) ;
	}

	
	function is_litespeed() {
		return (strpos( $_SERVER['SERVER_SOFTWARE'], 'LiteSpeed') !== false) ;
	}	
	
	

	
	
	

	
		
	
	function is_login() {
		return false;
		return in_array( $GLOBALS['pagenow'], array( 'wp-login.php', 'wp-register.php' ) );
	}

	


	


	
	
	function get_file_extension($file_name) {
		if (strpos($file_name, "?") !== false) {
			$file_name = substr($file_name, 0, strpos($file_name, "?"));
		}
		
		
		return substr(strrchr($file_name,'.'),1);
	}
	
	public static function fix_url_pattern2($matches) {
		global $source_file;
		
	//	$referer_base = "//".$_SERVER['HTTP_HOST']."/";
		
		$path 	= str_replace("'", "", $matches[1]);
		$path   = str_replace('"', "", $path);
		
		//print "<br>path is $path<br/>";
		// if the path to the CSS url() is an absolute URL, return it
		if (substr($path, 0, 7) == "http://" || substr($path, 0, 8) == "https://" || substr($path, 0, 2) == "//") {
			//print "path: $path \n";
		  return "".$matches[0];
		//} else 	if (\pegasaas\Accelerator::get_file_extension($path) == "eot" || \pegasaas\Accelerator::get_file_extension($path) == "ttf") {
		//} else 	if (strstr($path, "data:application/font-wof") !== false || \pegasaas\Accelerator::get_file_extension($path) == "eot" || \pegasaas\Accelerator::get_file_extension($path) == "ttf") {
			
		// if the format is woff
		 } else if (substr($path, 0, 26) == "data:application/font-woff") {
			return "".$matches[0];
			} else if (substr($path, 0, 29) == "data:application/octet-stream") {
			return "".$matches[0]; 
		} else if (substr($path, 0, 18) == "data:image/svg+xml") {
			return "".$matches[0];
		} else if (substr($path, 0, 21) == "data:image/gif;base64") {
			return "".$matches[0];
		

		// the format is an open type font
		// } else if (substr($path, -4) == ".otf") {
		//	return $matches[0];
			
		// if the path contains a relative path somewhere above the CSS folder path, then map that (relative 2 test)
		} else if (strstr($path, "../")) {
		//	//print "dotdot";
			$count 	= substr_count($path, "../");
						
			for ($i = 0; $i < $count; $i++) {
				$find_string .= "../";
			}
			
			if (substr($source_file, 0, 2) == "//") {
				$file_name_path = explode("/", "https:".$source_file);
			} else { 
				$file_name_path = explode("/", $source_file);
			}
			
			
			// pop the script name out of the array
			array_pop($file_name_path);
	
			// get the number of folders
			$full_path_count = count($file_name_path);
			
			for ($i = $full_path_count - $count; $i < $full_path_count; $i++) {
			  array_pop($file_name_path);	
			}
			
			$file_name_path = implode("/", $file_name_path);
			
			$full_path = ltrim($file_name_path, "/")."/";
			$path = str_replace($find_string, $full_path, $path);
			
		// if the path is an relative based on the root folder, then just append the root
		} else if (substr($path, 0, 1) == "/") {
			//print "Just root\n";
		  $path  =ltrim( $path, "/");
		  
		// if the path is a relative somewhere below the CSS folder path, then map that (relative test)
		} else {

			$file_name_path = explode("/", $source_file);
			
			// pop the script name out of the array
			array_pop($file_name_path);
			$file_name_path = implode("/", $file_name_path);
			//$path = $referer_base.ltrim($file_name_path, "/")."/".$path;
			$path = ltrim($file_name_path, "/")."/".$path;
			
		}
	
		return " url('{$path}')";
	}
	
	
	
	
	function fix_url_pattern($matches) {
		global $four_oh_four_source;
		
		//return "okay";
		$referer_base = "//".$_SERVER['HTTP_HOST']."/";
		
		$path 	= str_replace("'", "", $matches[1]);
		$path 	= str_replace('"', "", $path);
		
		if ($path == "") {
			return $matches[0];
			
		// if the URL has a + in it, it likely is javascript, so we should ignore as doing so could break the javascript
		} else if (strstr($path, "+") !== false) {
			return $matches[0];
			
		} else if (strstr($path, "data:image") !== false) {
		    return $matches[0];	
		}
		
		
		// added to remove preceeding space on some urls.  Should note that this may cause issue
		// with urls that contain encoded image data 
		$original_path = $path;
		$path = trim($path);
		 
		if (substr($matches[0], 0,1) == " ") {
			$first_character = " ";
		} else {
			$first_character = "";
		}
		//print "path is [$path]\n";
		//print "matches is [{$matches[0]}]\n";
		// if the path to the CSS url() is an absolute URL, return it
		if (substr($path, 0, 7) == "http://" || substr($path, 0, 8) == "https://" || substr($path, 0, 2) == "//") {
			if ($original_path != $path) {
				$matches[0] = str_replace($original_path, $path, $matches[0]);
			}
		  return $first_character.trim($matches[0]);
	 	} else if (substr($path, 0, 26) == "data:application/font-woff") {
			return "".$matches[0];
	 	} else if (substr($path, 0, 29) == "data:application/octet-stream") {
			return "".$matches[0]; 
	 
		// if the path contains a relative path somewhere above the CSS folder path, then map that (relative 2 test)
		} else if (strstr($path, "../")) {
			$count 	= substr_count($path, "../");
						
			for ($i = 0; $i < $count; $i++) {
				$find_string .= "../";
			}
			
			if ($four_oh_four_source != "") {
				$file_name_path = explode("/", $four_oh_four_source);
			} else {
				$file_name_path = explode("/", $_SERVER['REQUEST_URI']);
			}
			
			// pop the script name out of the array
			array_pop($file_name_path);
	
			// get the number of folders
			$full_path_count = count($file_name_path);
			
			for ($i = $full_path_count - $count; $i < $full_path_count; $i++) {
			  array_pop($file_name_path);	
			}
			
			$file_name_path = implode("/", $file_name_path);
			if ($four_oh_four_source == "") {
				$full_path = $referer_base.ltrim($file_name_path, "/");
			} else {
				$full_path = $file_name_path."/";
			}
			$path = str_replace($find_string, $full_path, $path);
			
		// if the path is an relative based on the root folder, then just append the root
		} else if (substr($path, 0, 1) == "/") {
		  $path  = $referer_base.ltrim( $path, "/");
		  
		// if the path is a relative somewhere below the CSS folder path, then map that (relative test)
		} else {
			if ($four_oh_four_source != "") {
				$file_name_path = explode("/", $four_oh_four_source);
			} else {
				$file_name_path = explode("/", $_SERVER['REQUEST_URI']);
			}
			
			
			// pop the script name out of the array
			array_pop($file_name_path);
			$file_name_path = implode("/", $file_name_path);
			if ($four_oh_four_source == "") {
				$path = $referer_base.ltrim($file_name_path, "/")."/".$path;
			}
			
		}
		

		
		
		return " url('{$path}')";
	}


	function apply_js_minify_urls($page_html) {
 		$pattern = "/<script(.*?)>/si";
		$matches = array();
    	preg_match_all($pattern, $page_html, $matches);
		$src_pattern = "/src=['\"](.*?)['\"]/si";
		$cdn = $this->settings['settings']['cdn']['status'] == 1;

		$cache_server = $this->get_cache_server(false, "js");

		
		foreach ($matches[0] as $find) {  
		
	  		$match_src = array();
	  		preg_match($src_pattern, $find, $match_src);
			$src = $match_src[1];
			$replace = $find;
			if (strstr($src, "/!/deferred-js") !== false && strstr($src, "/!djs")) {
				continue;
			}
		
			if (strstr($src, $_SERVER['HTTP_HOST'])) {
				$domain_pattern = "/(http:\/\/|https:\/\/|\/\/)(.*?)\//";
				preg_match($domain_pattern, $src, $domain_match);

				
				//$replace = str_replace($domain_match[0], $cache_server, $replace);
			
				if ($cdn) {
					$src_replace = $this->utils->strip_query_string($src);
					$replace = str_replace($src, $src_replace, $replace);
					$replace 		= str_replace($domain_match[0], $cache_server, $replace);
				
					
					$page_html = str_replace($find, $replace, $page_html);
				} else {
					if (strstr($src, ".min.js")) {
						
					// only minify those resources which are not already previously minified 
					} else {
					
						$content_path 	= trim(str_replace($this->get_home_url(), "", content_url()), '/');

						$cache_folder 	= PEGASAAS_CACHE_FOLDER;
						
						if (!strstr($src, $cache_folder)) {
							$replace 		= str_replace($domain_match[0], $domain_match[0].$cache_folder, $replace);

							$this->assert_local_minified_resource($src);
							$page_html = str_replace($find, $replace, $page_html);
						}
						
					}
				}	
				
				
				
			}

		}
		return $page_html;
	}	

	function fetch_external_css() {
		header_remove("Set-Cookie");
		$external_css_data = explode("/!/external-css,", $_SERVER['REQUEST_URI']);
		
		$external_css = $external_css_data[1];
		
		if (substr($external_css,0,2) == "//") {
			if ($_SERVER['HTTPS'] == "on") {
					$external_css = "https:".$external_css;
				} else {
					$external_css = "http:".$external_css;
					
				}
		} else if (substr($external_css,0,1) == "/") {
			if ($_SERVER['HTTPS'] == "on") {
					$external_css = "https:/".$external_css;
				} else {
					$external_css = "http:/".$external_css;
					
				}
		} else {
			$external_css = str_replace("https:/", "https://", $external_css);
			$external_css = str_replace("http:/", "http://", $external_css);
		}
			
		$sapi_type = php_sapi_name();
		header("HTTP/1.1 200 OK");
		if (substr($sapi_type, 0, 3) == 'cgi' || substr($sapi_type, 0, 3) == 'fpm') {
			header("Status: 200 OK");
		} else {
			
		}
		if (strstr($external_css, ".ttf")) {
						header("Content-Type: application/font-sfnt", true);

			
		} else if (strstr($external_css, ".woff2")) {
						header("Content-Type:font/woff2", true);

			
		} else if (strstr($external_css, ".woff")) {
						header("Content-Type: application/font-woff", true);

		} else if (strstr($external_css, ".eot")) {
			header("Content-Type: application/vnd.ms-fontobject", true);
		
		} else if (strstr($external_css, ".svg")) {
			header("Content-Type: image/svg+xml", true);
		} else if (strstr($external_css, ".otf")) {
			header("Content-Type: application/font-sfnt", true);

		} else {
			header("Content-Type: text/css", true);
		}
		
		
			$file_data = file($external_css);
		
			$file_data = implode("", $file_data);
		
		
		
		if ($this->settings['settings']['minify_css']['status'] == 1) {
					$file_data = preg_replace('!/\*.*?\*/!s','', $file_data);
			$file_data = preg_replace('/\n\s*\n/',"\n", $file_data);

			// space
			$file_data = preg_replace('/[\n\r \t]/',' ', $file_data);
			$file_data = preg_replace('/ +/',' ', $file_data);
			$file_data = preg_replace('/ ?([,:;{}]) ?/','$1',$file_data);

			// trailing;
			$file_data = preg_replace('/;}/','}',$file_data);
			//$file_data = "/*minified*/".$file_data;
		} else {
			$file_data = "/*nope*/".$file_data;
		}
	
		if ($file_data == "") {
			return "/* source is blank */";
		}
				// if this is a request to font awesome, then we should attempt to map the paths to the fonts
			if (strstr($external_js, "font-awesome") !== false) {
			
				$fontPathPieces = explode("/", $external_css);
				array_pop($fontPathPieces);
				array_pop($fontPathPieces);
				$fontPath = implode("/", $fontPathPieces)."/fonts/";
				$file_data = str_replace("../fonts/", $fontPath, $file_data);
			}		
			return $file_data;
			
		
	}
	
	
	
	
	
	function is_on_ecommerce_page($buffer) {
		/*
		global $pagenow;
		
		$woo_commerce_installed = function_exists("is_woocommerce");
		if ($woo_commerce_installed) {
			if (strstr($buffer, "woocommerce-page")) {
				return true;
			} 
		}
		*/
		
		
		return false;
		
	}
	
	
	
	
	function is_on_excluded_page() {
		global $pegasaas;
		global $pagenow;
		$is_excluded_url = $this->is_excluded_url($_SERVER['REQUEST_URI']);
	
		
		 // AMP pages are excluded from being cached
		 if (strstr($_SERVER['REQUEST_URI'], "/amp/") || $_GET['amp'] == 1) {
			 return true;
			 
		 // cornerstone builder
		 } else if (strstr($_SERVER['REQUEST_URI'], "/x/#/") || strstr($_SERVER['REQUEST_URI'], "/x/") || strstr($_SERVER['HTTP_REFERER'], "/x/")) {
			 return true;

		 // on an admin page, or a user defined excluded url
		 } else if ($is_excluded_url) {
			 return true;

		 } else if (isset( $wp_query ) && is_404()) {
			return true;
		 } 

		return false;
	}
	
	
	function post_is_password_protected() {
		global $post;
		return !empty($post->post_password);
		
	}
	
	function is_excluded_url($url) {
		global $pegasaas;
	
		
		 $excluded_pages = array();
		 $excluded_pages[] = "pagely/status/";
		
		 $excluded_pages[] = "wp-cron.php";
		 $excluded_pages[] = "wp-login.php";
		 $excluded_pages[] = "wp-register.php";
		 $excluded_pages[] = "admin-ajax.php";
		 $excluded_pages[] = "?fl_builder";
		 $excluded_pages[] = "?kinsta-monitor";
		 $excluded_pages[] = "&et_fb=1"; // divi
		 $excluded_pages[] = "&et_bfb=1"; // divi
		 $excluded_pages[] = "?tve=true"; // thrive visual editor
		 $excluded_pages[] = "&PageSpeed=off"; // divi?		
		 $excluded_pages[] = "robots.txt";
		 $excluded_pages[] = "?wc-ajax";
		 $excluded_pages[] = ".xml";
		 $excluded_pages[] = ".kml";
		 $excluded_pages[] = ".zip";
		 $excluded_pages[] = ".js";
		 $excluded_pages[] = ".css";
		 $excluded_pages[] = ".php";
		 $excluded_pages[] = ".png";
		 $excluded_pages[] = ".jpg";
		 $excluded_pages[] = "_ubhc/";
		 $excluded_pages[] = "wp-content/";
		 $excluded_pages[] = "?wp_service_worker";
		 $excluded_pages[] = "?sucurianticache";
		 $excluded_pages[] = "wc-auth/";
		 $excluded_pages[] = "wp-admin/";
		 $excluded_pages[] = "wp-json/";
		
		
		 if ($this->settings['settings']['exclude_urls']['status'] == 1) {
		
		 	$user_defined_excluded_paths = explode("\n", trim(str_replace("\r", "",$this->settings['settings']['exclude_urls']['urls'])));
			$excluded_pages = array_merge($excluded_pages, $user_defined_excluded_paths);
		 }

		
		if ($pegasaas->utils->does_plugin_exists_and_active('buddypress') ){
			$excluded_pages[] = buddypress()->Members->root_slug;
			$excluded_pages[] = buddypress()->activity->root_slug;
		}
		
		
		 
		foreach ($excluded_pages as $excluded_page) {
			if ($excluded_page != "" && strstr($url, $excluded_page) !== false) {
			//	$pegasaas->utils->log("Excluded because is excluded url.  found '$url' in '$excluded_page'", "caching");

				return true;
			} 
			
		}	
	
		
		return false;
	}
	

	

	
	function fetch_external_js() {
		 header_remove("Set-Cookie");
		$external_js_data = explode("/!/external-js,", $_SERVER['REQUEST_URI']);
		
		
		$external_js = $external_js_data[1];
		
		if (substr($external_js,0,2) == "//") {
			if ($_SERVER['HTTPS'] == "on") {
					$external_js = "https:".$external_js;
				} else {
					$external_js = "http:".$external_js;
					
				}
		} else if (substr($external_js,0,1) == "/") {
			if ($_SERVER['HTTPS'] == "on") {
					$external_js = "https:/".$external_js;
				} else {
					$external_js = "http:/".$external_js;
					
				}
		} else {
			$external_js = str_replace("https:/", "https://", $external_js);
			$external_js = str_replace("http:/", "http://", $external_js);
		}
			
		$sapi_type = php_sapi_name();
		header("HTTP/1.1 200 OK");
		if (substr($sapi_type, 0, 3) == 'cgi' || substr($sapi_type, 0, 3) == 'fpm') {
			header("Status: 200 OK");
		} else {
			
		}
	
			header("Content-type: text/javascript", true);
		
			$file_data = file($external_js);
			$file_data = implode("", $file_data);
		//return "x".$file_data;
		//return $external_css;
		if ($file_data == "") {
			return "/* source is blank */";
		}
	
		return $file_data;
			
		
	}	

	
	


	function add_analytics_opt_out() {
		?><script id='pegasaas-analytics-opt-out'>window['_gaUserPrefs'] = { ioo : function() { return true; } };</script>
<?php
	}
	
	
    /**
     * Parse the output buffer.  Is responsible for 
     * organization and optimization of the requested document.
     *
     * @param string $buffer
     *
     * @return string Updated output buffer
     */
	function sanitize_output($buffer = "") {
		$debug = false;
	
		$resource_id = $this->utils->get_object_id();
		if ($_GET['pegasaas_debug'] == "test_error") {
			// This function does not exist, and will throw a fatal error.
			// The purpose of this call is to test the error handling capabilities
			$this->test_error_handling();
		}
	
		
		if (function_exists("is_amp_endpoint") && is_amp_endpoint()) {
			$is_amp = true;
			return $buffer;
		}
		
		if ($_GET['build-cpcss'] == "yes") {
			return $buffer;
		}
		
		if ( defined( 'DOING_CRON' )) {
			$this->utils->log("Sanitize Output: Cron Detected, Exiting Early", "html_conditioning");
    		return $buffer;
		} else {
			$this->utils->log("Start Sanitizing Output:: {$_SERVER['REQUEST_URI']}", "html_conditioning");
			$this->utils->log("Size of Buffer ".strlen($buffer), "html_conditioning");
			$this->utils->log("Remote Address {$_SERVER['REMOTE_ADDR']}", "html_conditioning");
			$this->utils->log("User Agent {$_SERVER['HTTP_USER_AGENT']}", "html_conditioning");
			$this->utils->log("Script Filename {$_SERVER['SCRIPT_FILENAME']}", "html_conditioning");
		}
		
		if (strlen($buffer) == 0 && $_GET['pegasaas_debug'] == "") {
			$this->utils->log("Sanitize Output: Detected Zero Length Buffer, Exiting Early", "html_conditioning");
			return $buffer;
		}
		
		if (!function_exists("is_user_logged_in")) {
			$this->utils->log("WordPress Core Function Does Not Exist: is_user_logged_in", "critical");
			
		}
		
		$page_level_settings = $this->utils->get_object_meta($resource_id, "accelerator_overrides");
		
		if (strstr($_SERVER['REQUEST_URI'], "/!/external-css,") !== false) {
		  	return  $this->fetch_external_css();	
			
		} else if (strstr($_SERVER['REQUEST_URI'], "/!/external-js,") !== false) {
		  	return  $this->fetch_external_js();			
		
		} else if (strstr($resource_id, "/wp-json/") !== false ||
				   strstr($resource_id, "/wp-admin/") !== false ||

				   strstr($resource_id, "/wc-auth/") !== false ||
			      strstr($resource_id, "/xmlrpc.php") !== false ||
				 strstr($resource_id, "/feed/") !== false ||
				 strstr($resource_id, "/jm-ajax/") !== false
			   ) {
			return $buffer;	
			
		} else if ($this->is_on_excluded_page()) { 
			header("X-Pegasaas-Message: Caching Disabled");
			header("X-Pegasaas-Reason: On Excluded Page");
			header("HTTP/1.0 201 On Excluded Page"); // required for Kinsta Cache
			return $buffer;

		} else if ($this->query_args_exists() && !isset($_GET['pegasaas-debug'])) { 
			
			header("X-Pegasaas-Message: Caching Disabled");
			header("X-Pegasaas-Reason: Query Args Exist");
			header("HTTP/1.0 201 Query Args Exist"); // required for Kinsta Cache
			
			return $buffer;
			
		} else if ($this->post_is_password_protected()) {
			header("X-Pegasaas-Message: Caching Disabled");
			header("X-Pegasaas-Reason: User On Password Protected Page");	
			header("HTTP/1.0 201 User On Password Protected Page"); // required for Kinsta Cache
			
			return $buffer;
	
		} else if ($this->is_on_ecommerce_page($buffer)) {
			header("X-Pegasaas-Message: Caching Disabled");
			header("X-Pegasaas-Reason: On E-commerce Page");
			header("HTTP/1.0 201 On E-commerce Page"); // required for Kinsta Cache
			
			return $buffer;
		
		} else if (class_exists("WP_eCommerce") && $this->cache->has_wpecommerce_cookie()) {
			header("X-Pegasaas-Message: Caching Disabled");
			header("X-Pegasaas-Reason: WP E-Commerce Session Exists");
			header("HTTP/1.0 201 WP E-Commerce Session Exists"); // required for Kinsta Cache
			
			return $buffer;
		
		} else if (function_exists("is_woocommerce") && $this->cache->has_woocommerce_cookie()) {
			header("X-Pegasaas-Message: Caching Disabled");
			header("X-Pegasaas-Reason: WooCommerce Session Exists");
			header("HTTP/1.0 201 WooCommerce Session Exists"); // required for Kinsta Cache
			
			return $buffer;
		
		} else if (function_exists("is_user_logged_in") && is_user_logged_in() && $_GET['debug'] != 1) { 
			header("X-Pegasaas-Message: Caching Disabled");
			header("X-Pegasaas-Reason: User Logged In");
			
			return $buffer;
			
		// if the page is the result of a POST, then it could be dynamically generated and should not be cached	
		} else if ($_SERVER['REQUEST_METHOD'] == "POST" && sizeof($_POST) > 0) {
			header("X-Pegasaas-Message: Caching Disabled");
			header("X-Pegasaas-Reason: POST Submission");
			
			return $buffer;
			
		
		}
		
		
		$save_cache = true;
		$temp_cache = true;
		
		// if this is the home page
		if ($resource_id == "/") {
			$this->capture_in_page_scripts($buffer);
		}
		
		
		if (isset($this->settings['limits']['monthly_optimizations_remaining']) && $this->settings['limits']['monthly_optimizations_remaining'] > 0 && !$this->disable) {
			
			$html['queued'] = $this->optimize_html($buffer);
			
			if ($html['queued']) { 
				header("X-Pegasaas-Message: Caching Disabled");
				header("X-Pegasaas-Reason: Pending Optimization");
				header("HTTP/1.0 201 Pending Optimization"); // required for Kinsta Cache

				$buffer .= "<!-- pegasaas: page optimizations queued -->";
			} else if ($html['ready']) {
				$buffer = $html['optimized_html'];
				$temp_cache = false;
			} else {
				header("X-Pegasaas-Message: Caching Disabled");
				header("X-Pegasaas-Reason: Pending Optimization");
				header("HTTP/1.0 201 Pending Optimization"); // required for Kinsta Cache
				$buffer .= "<!-- pegasaas: page optimizations Queued  -->";
				$save_cache = false;

			}
			
		} 
		


		
		if (!$save_cache) {

		} else if ($this->cache->save_cached_copy) {
				
			$buffer = $this->cache->save_page_cache($buffer, "", "", $temp_cache);
			
		
		} else {
			if ($this->in_diagnostic_mode()) { 
				header("X-Pegasaas-Message: Caching Disabled");
				header("X-Pegasaas-Reason: In Diagnostic Mode");	
			} else if ($this->in_development_mode() || $this->is_development_mode_request()) { 
				header("X-Pegasaas-Message: Caching Disabled");
				header("X-Pegasaas-Reason: In Development Mode");	
			} else {
				header("X-Pegasaas-Message: Caching Disabled");
				header("X-Pegasaas-Reason: None");	
			} 
			
			
			

		}
		
		if ($_GET['accelerate'] == "off") {
			// apply ?accelerator=off to all CSS/JS to disable GZIP 
			$buffer = $this->apply_benchmark_mode($buffer);
			header("X-Pegasaas-Message: Benchmark Mode");	
		}

		return $buffer;
	}
	
	
	/* this functionality not included in the LITE version */
	function is_wordlift_api() {
		return false;
	}
	

	function capture_in_page_scripts($buffer) {
		global $pegasaas;
		
		$matches = array();
		$pattern = '/\<'.'!--\[if(.*?)\<'.'!\[endif/s';
		preg_match_all($pattern, $buffer, $matches);
	
		foreach ($matches[0] as $match_data) {
		  $find 		= $match_data;
		  $replace 		= str_replace("<script", "<iescript", $find);
		  $buffer = str_replace($find, $replace, $buffer);  
		}
		$matches 		= array();
		$pattern 		= "/<script(.*?)>(.*?)<\/script>/si";
    	preg_match_all($pattern, $buffer, $matches);
	
		$src_pattern 	= "/\ssrc=['\"](.*?)['\"]/si";	
		//var_dump($site_resources);
		
		foreach ($matches[0] as $index => $find) {
			$match_src = array();
	  		preg_match($src_pattern, $matches[1]["$index"], $match_src);
	  		$src 	= $pegasaas->utils->strip_query_string($match_src[1]);
			$src = str_replace($pegasaas->get_cache_server(false, "js"), "", $src);
				$src = str_replace($pegasaas->get_cache_server(false, "css"), "", $src);
				$src = str_replace($pegasaas->get_cache_server(false, "img"), "", $src);
				$src = str_replace($pegasaas->get_cache_server(false), "", $src);
				$src = str_replace($pegasaas->get_home_url(), "", $src);
				$src = $pegasaas->utils->strip_query_string($src);
					
			
			if ($src != "" && !array_key_exists($src, $site_resources)) {
				$site_resources["$src"] = array("url" => $src);
			}
		}	
		update_option("pegasaas_in_page_scripts", $site_resources);
		return $site_resources;
	}
	
	function condition_comment_codes($html) {
		$html = str_replace("<!--", "[PEGASAASCOMMENT!--", $html);
		$html = str_replace("-->", "--PEGASAASCOMMENT]", $html);
		return $html;
		
	}
	
	function re_condition_comment_codes($buffer) {
		$buffer = str_replace("[PEGASAASCOMMENT!--", "<!--", $buffer);
		$buffer = str_replace("--PEGASAASCOMMENT]", "-->", $buffer);
		return $buffer;
	}
	
	
	
	function apply_powered_by_message($buffer) {
		if ($this->settings['settings']['promote']['status'] != "0") {
			$messages = array();
			$messages[] = "Website Supercharged by <a href='https://pegasaas.com/[affid]'>Pegasaas</a>";
			$messages[] = "<a href='https://pegasaas.com/[affid]'>PageSpeed Optimization</a> by <a href='https://pegasaas.com/[affid]'>Pegasaas</a>";
			$messages[] = "Website Supercharged by <a href='https://pegasaas.com/[affid]'>Pegasaas</a>";
			$messages[] = "<a href='https://pegasaas.com/[affid]'>PageSpeed Optimization</a> by <a href='https://pegasaas.com/[affid]'>Pegasaas</a>";
			$messages[] = "Website Supercharged by <a href='https://pegasaas.com/[affid]'>Pegasaas</a>";
			$messages[] = "<a href='https://pegasaas.com/[affid]'>PageSpeed Optimization</a> by <a href='https://pegasaas.com/[affid]'>Pegasaas</a>";
			$messages[] = "Website Supercharged by <a href='https://pegasaas.com/[affid]'>Pegasaas</a>";
			$messages[] = "<a href='https://pegasaas.com/[affid]'>PageSpeed Optimization</a> by <a href='https://pegasaas.com/[affid]'>Pegasaas</a>";
			$messages[] = "Website Supercharged by <a href='https://pegasaas.com/[affid]'>Pegasaas</a>";
			$messages[] = "<a href='https://pegasaas.com/[affid]'>PageSpeed Optimization</a> by <a href='https://pegasaas.com/[affid]'>Pegasaas</a>";

			
			$index = substr(hexdec($this->settings['installation_id']), -1);

			$message = $messages["{$index}"];
			$message = "<div style='text-align: center; font-size: 10pt;'>{$message}</div>";
			$affid = "";
			
			if ($this->settings['settings']['promote']['status'] == 2 && $this->settings['account']['affiliate_id'] != "") {
				$affid = "?aid={$this->settings['account']['affiliate_id']}";
			} else if ($this->settings['settings']['promote']['status'] == 3 && $this->settings['account']['affiliate_id'] != "") {
				$affid = "?aid={$this->settings['account']['affiliate_id']}";
			}
			$message = str_replace("[affid]", $affid, $message);
			$buffer = str_replace("</body>", "{$message}</body>", $buffer);
		}
		return $buffer;
	}
	
	
	
	

	function query_args_exists() {
		global $pegasaas;
		
		$object_id 			= $pegasaas->utils->get_object_id();
		$request_args = $pegasaas->utils->get_uri_args();
		$object_id_args = $pegasaas->utils->get_uri_args($object_id);
		$args = trim(str_replace($object_id_args, "", $request_args), "&");
		
		if ($args == "") {
			return false;
		}
		
		return true;
	}
	
	
	
	
	function apply_benchmark_mode($buffer) {
		$stylesheet_count = 0;
		

		// fetch all link references
		$matches = array();
		$pattern = "/<link(.*?)>/si";
    	preg_match_all($pattern, $buffer, $matches);
	    
		$href_pattern = "/href=['\"](.*?)['\"]/si";
		$media_pattern = "/media=['\"](.*?)['\"]/si";
		$rel_pattern = "/rel=['\"](.*?)['\"]/si";
	
		
		foreach ($matches[0] as $css_link) {
			$match_href 	= array();
			$match_media 	= array();
			$match_rel 		= array();

			preg_match($href_pattern, $css_link, $match_href);
			preg_match($media_pattern, $css_link, $match_media);
			preg_match($rel_pattern, $css_link, $match_rel);
		
			$href 	= $match_href[1];
			$media 	= $match_media[1];
			$rel 	= $match_rel[1];
			if ($rel == "stylesheet") {
				$new_href = $href;
				$new_css_link = $css_link;

				if (strstr($new_href, "?") !== false) {
					$new_href .= "&accelerator=off";

				} else {
					$new_href .= "?accelerator=off";
				}

				$new_css_link   = str_replace($href, $new_href, $css_link);
				$buffer 		= str_replace($css_link, $new_css_link, $buffer);	
			}
			
		

		}
	
		
	  
		return $buffer;
		
	}
	
	
	 
	/* this functionality not available in the lite version */
	function proxy_external_url($buffer) {
	
		

		
		return $buffer;
		
		
	}	

	
	


	
	
	
	
	function clear_queued_requests() {
		$response = $this->api->post(array("command" => "cancel-all-cpcss-requests")); 
		delete_option('pegasaas_pending_critical_css_request');
	}

	function clear_queued_optimization_requests() {
		$response = $this->api->post(array("command" => "cancel-all-optimization-requests"), array("timeout" => PEGASAAS_ACCELERATOR_API_TIMEOUT, "blocking" => false)); 
		//delete_option('pegasaas_pending_critical_css_request');
		$this->db->delete("pegasaas_api_request", array("request_type" => "optimization-request"));
	}



	
	function get_global_cpcss_types() {
		$post_types = get_post_types(array("public" => true ));
		//print "<pre class='admin'>"; var_dump($post_types); print "</pre>";
		unset($post_types['attachment']);
		unset($post_types['pegasaas-deferred-js']);
		unset($post_types['elementor_library']);
		
		// thrive post types
		unset($post_types['tcb_symbol']);
		unset($post_types['tcb_lightbox']); 
		
		if (class_exists("Tribe__Main")) {
			$post_types["tribe_events"] = "tribe_events";
		}
		
		if ($this->settings['settings']['woocommerce']) {
			//$post_types['woocommerce_product_categories'] = "woocommerce_product_categories";
			//$post_types['woocommerce_product_categories'] = "woocommerce_product_categories";
		}
		$post_types['home_page'] = "home_page";
		$post_types['page'] 	 = "page";
		
		return $post_types;
	}
	
	
	


	
	
	
	function get_cache_server($webp_alternate = false, $file_type = "") {
		$cdn = $this->settings['settings']['cdn']['status'] == 1;
		 
		if ($cdn == true) {
			if ($file_type != "") {
				$cache_server = "https://cdn1.".PEGASAAS_ACCELERATOR_CACHE_SERVER."/{$this->settings['installation_id']}/{$file_type}/";

			} else if ($webp_alternate) { 
				// in the future, we should change this to [installation-id].img-cdn.pegasaas.io/[installation-id]/img/ 
				$cache_server = "https://img-cdn.".PEGASAAS_ACCELERATOR_CACHE_SERVER."/{$this->settings['installation_id']}/img/";
 
			} else {
				$cache_server = "https://".$this->settings['installation_id'].".cdn.".PEGASAAS_ACCELERATOR_CACHE_SERVER."/";

			}
			//$cache_server = "http://".$this->settings['installation_id'].".cdn2.".PEGASAAS_ACCELERATOR_CACHE_SERVER."/{$this->settings['installation_id']}/";
		} else {
			
		
			
			//$cache_server = "https://".$this->settings['installation_id'].".".PEGASAAS_ACCELERATOR_CACHE_SERVER."/";
			$cache_server = PEGASAAS_CACHE_FOLDER_URL; 
		}		
		
		return $cache_server;
	}
	

	
  
	function fix_external_url_pattern($matches) {
		global $pegasaas;
		
		$cache_server = $this->get_cache_server($this->settings['settings']['webp_images']['status'] == 1, "img");
		
		$space = $matches[1];
		$quote = $matches[2];
		$url = $matches[3];
		$file_extension = strtolower($pegasaas->get_file_extension($url));
		if (!strstr($url, "pegasaas.io") && ($file_extension == "jpg" || $file_extension == "png" || $file_extension == "webp")) {
			$url = $cache_server."/external-image,".$url;
		}
		
		$quote2 = $matches[3];
		return "{$space}url({$quote}{$url}{$quote2})";
		
	}


	function execution_time() {
		return $this->microtime() - $this->start_time;
	}
	
	function microtime() {
		list($usec, $sec) = explode(" ", microtime());
		$time = time() + $usec;
		return $time;
	}


	
		

	
	
	function disable_accelerator_for_page($resource_id, $set_accelerated_pages = true) {
	
	
		$page_level_settings = $this->utils->get_object_meta($resource_id, "accelerator_overrides");
		$page_level_settings['accelerated'] = 0;

		$accelerated_pages = get_option("pegasaas_accelerated_pages");
		unset($accelerated_pages["{$resource_id}"]);

		update_option("pegasaas_accelerated_pages", $accelerated_pages);				

		$this->utils->update_object_meta($resource_id, 'accelerator_overrides', $page_level_settings);
		
		$this->cache->clear_page_cache($resource_id);
		
		if ($set_accelerated_pages) {
			$this->set_accelerated_pages();
		}
	}

	function pegasaas_change_system_mode() {
		
		if ($_POST['api_key'] == $this->settings['api_key']) {
			if ($_POST['mode'] == 'live') {
				$this->enable();
				print json_encode(array("status" => 1));
			} else if ($_POST['mode'] == 'diagnostic') {
				$this->enable_diagnostic_mode();
				print json_encode(array("status" => 1));
			} else if ($_POST['mode'] == 'development') {
				$this->enable_development_mode($_POST['duration']);
				$expiry = get_option("pegasaas_development_mode", 0);
				print json_encode(array("status" => 1, 'enabled-until' => $expiry));
			} else {
				print json_encode(array("status" => 0, 'message' => "Error: Invalid Mode: {$_POST['mode']}"));
			}
		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response
	}



	function pegasaas_disable_accelerator_for_page() {
		// need to get the post id, and clear the cache
		
		if ($_POST['api_key'] == $this->settings['api_key']) {
			if ($_POST['resource_id'] == "") {
				print json_encode(array("status" => 0, "message" => 'Error: Blank Resource ID'));
			} else {
				$this->disable_accelerator_for_page($_POST['resource_id']);
				
				print json_encode(array("status" => 1));
				
			}

		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response
	}
	
	
	

	function pegasaas_enable_accelerator_for_page() {


		if ($_POST['api_key'] == $this->settings['api_key']) {
			if ($_POST['resource_id'] == "") {
				print json_encode(array("status" => 0, "message" => 'Error: Blank Resource ID'));
			} else {
				$acceleration_data = $this->scanner->get_site_pages_accelerated_data();
				$accelerated_pages = get_option("pegasaas_accelerated_pages");
				
				//if (sizeof($accelerated_pages)>= $this->settings['limits']['maximum_page_accelerations_available']) {
				if ($acceleration_data['accelerated'] >= $this->settings['limits']['maximum_page_accelerations_available']) {
					print json_encode(array("status" => 0, "message" => "You have already accelerated the maximum number of pages available in your plan ({$this->settings['limits']['accelerated_pages']}).\n\nEither turn off acceleration for an already accelerated page/post or upgrade your plan via the Accelerator dashboard to accelerate more pages."));
				} else {
					$page_level_settings = $this->utils->get_object_meta($_POST['resource_id'], "accelerator_overrides", true);
					$page_level_settings['accelerated'] = true;
					$this->utils->update_object_meta($_POST['resource_id'], "accelerator_overrides", $page_level_settings);
					$this->cache->clear_page_cache($_POST['resource_id']);

					$accelerated_pages["{$_POST['resource_id']}"] = true;
					update_option("pegasaas_accelerated_pages", $accelerated_pages);

					//var_dump(get_option("pegasaas_accelerated_pages"));
					print json_encode(array("status" => 1, "pages_accelerated" => $acceleration_data['accelerated']+1));
					$this->set_accelerated_pages();
				}
			}
			
		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response
	}
	
	
	
	
	
	function get_active_conflicting_plugins() {
		
		$all_plugins = get_plugins();
		$known_conflicting_plugins 	= array("async-javascript/async-javascript.php", 				/* redundant functionality */
										    "piio-image-optimization/piio-image-optimization.php", 	/* redundant/conflicting functionality */
										    "autoptimize/autoptimize.php", 							/* redundant/conflicting functionality */
										    "wp-fastest-cache/wpFastestCache.php", 					/* redundant/conflicting functionality */
											"wp-super-cache/wp-cache.php",							/* redundant/conflicting functionality */
										   "wp-rocket/wp-rocket.php", 								/* redundant/conflicting functionality */
										   "wp-speed-of-light/wp-speed-of-light.php", 				/* redundant/conflicting functionality */
										   "a3-lazy-load/a3-lazy-load.php", 						/* redundant/conflicting functionality */
										   "w3-total-cache/w3-total-cache.php", 					/* redundant/conflicting functionality */
										   "hyper-cache/plugin.php", 								/* redundant/conflicting functionality */
									  	 	"hummingbird-performance/wp-hummingbird.php", 			/* redundant/conflicting functionality */
										   "comet-cache/comet-cache.php", 							/* redundant/conflicting functionality */
										   "psn-pagespeed-ninja/pagespeedninja.php", 				/* redundant/conflicting functionality */
										   "fast-velocity-minify/fvm.php", 							/* redundant functionality */
										   "speed-booster-pack/speed-booster-pack.php", 				/* redundant functionality */
										   "litespeed-cache/litespeed-cache.php", 				/* redundant/conflicting functionality */
											"wp-fastest-cache-premium/wpFastestCachePremium.php", /* redundant/conflicting functionality */

										   );
		$supported_caching_plugins 	= $this->cache->get_supported_caching_plugins();

		$active_conflicting_plugins = array();
		foreach ($all_plugins as $plugin_file => $plugin_info) {
			if (is_plugin_active($plugin_file)) {
				
				if (strstr($plugin_file, "cache") ||
					in_array($plugin_file, $known_conflicting_plugins)
				   ) {
					
					$supported = false;
					foreach ($supported_caching_plugins as $supported_plugin) {
						if (strstr($plugin_file, $supported_plugin)) {
							$supported = true;
							break;
						}
					}
					if (!$supported) {
						$active_conflicting_plugins["$plugin_file"] = $plugin_info;
					}
				} 
			}
		}	
		 
		foreach ($active_conflicting_plugins as $plugin_file => $plugin_info) {
			
		}
		return $active_conflicting_plugins;
		
	}
	
	
	
	function are_write_permissions_insufficient() {
		if (!$this->is_htaccess_writable() || !$this->is_cache_writable() || !$this->is_log_writable()) {
			return true;
		} else {
			return false;
		}
	}
	
	function is_htaccess_writable() {
	
		if ($this->is_apache() || $this->is_litespeed()) {
			
			$htaccess_file_location = $this->get_home_path().".htaccess";

			$writable = is_writable($htaccess_file_location);
	
			// if the file is not initially writable then attempt to change the permissions
			if (!$writable) {
				chmod($htaccess_file_location, 0644);
				$writable = is_writable($htaccess_file_location);
				chmod($htaccess_file_location, 0444); 
			}
			return $writable;
		} else {

			return true;
		}
	
	}
	
	function is_cache_writable() {
		$cache_folder =  PEGASAAS_CACHE_FOLDER_PATH."/";
		if (is_dir($cache_folder) && is_writable($cache_folder)) {
			return true;
		} else if (is_writable(WP_CONTENT_DIR)) {
			if (!is_dir($cache_folder)) {
				$this->cache->mkdirtree($cache_folder, 0755, true);
			}
			return is_dir($cache_folder) && is_writable($cache_folder);
			
		} else {
			return false;
		}
	}
	
	function do_wordlift() {
		return false;
	}
	
	function pegasaas_fetch_accelerated_pages_list() {
	
		if ($_POST['api_key'] == $this->settings['api_key']) {
			$accelerated_pages = get_option("pegasaas_accelerated_pages", array());

			print json_encode($accelerated_pages);

		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response			
		
	}
	
	function is_log_writable() {
		$log_file_location 	= PEGASAAS_ACCELERATOR_DIR."/log.txt";
		if (!file_exists($log_file_location) && is_writable(PEGASAAS_ACCELERATOR_DIR)) {
			$fp 		= fopen($log_file_location, "a+");
			fwrite($fp, $message);
			fclose($fp);
			
		}
		return is_writable($log_file_location);
	}
	
	function get_plugin_file() {
		return (PEGASAAS_ACCELERATOR_DIR."pegasaas-accelerator-wp.php");
	}
} // end class
endif;

?>