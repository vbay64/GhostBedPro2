<?php
class PegasaasScanner {
	var $data_cache;
	
	function __construct() {
		$this->data_cache = array();	
	}
	
	
	/*********************************************************************
	 * BENCHMARK SCANS 
	 *********************************************************************/
	
	function clear_last_benchmark_scan($resource_id) {
		global $pegasaas;
		
		$pegasaas->db->delete_last("pegasaas_performance_scan", array("resource_id" => $resource_id), 'scan_id');
	}

	
	function submit_benchmark_requests() {

		global $pegasaas;
		if ($pegasaas->settings['status'] != 1) {
			return;
		}
		$debug = false; 
	
		
		if ($pegasaas->utils->semaphore("submit_benchmark_requests")) {
			if (strstr($_GET['pegasaas_debug'], "submit_benchmark_requests") !== false) {
				$debug = true;
			}
			
			$debug_show_existing_benchmark_requests = true;
			$debug_show_benchmark_pagepeed_history 	= false;
			
			// it is okay to submit as many benchmark requests as we like as it will not
			// impact the server, as they will be throttled by the API based upon the 
			// specified response rate
			$maximum_submits_per_invocation 		= 250; 
		
			$posts_array = $pegasaas->utils->get_all_pages_and_posts();
		
			$pages_to_submit = array();
		
			// strip the http:// or https:// from the site and home urls to condition the urls
			// as some users may inadvertantly not set the protocols to the same, which will cause the callback url for the 
			// benchmark requests to end up looking like https://yourwebsite.com/https://yourwebsite.com/wp-admin/...
		
			$find_protocols 	= array("http://", "https://");
			$replace_protocols 	= array("", "");
			$home_url = str_replace($find_protocols, $replace_protocols, $pegasaas->get_home_url());
			$site_url = str_replace($find_protocols, $replace_protocols, get_site_url());
			
			$location = $pegasaas->utils->get_wp_location();
		
			if ($debug) {
				print "<pre class='admin'>home_url: ".$pegasaas->get_home_url()."\n";
				print "site url: ".get_site_url()."\n";
				print "</pre>";		
			}
		
			//$existing_benchmark_requests = get_option("pegasaas_accelerator_pagespeed_benchmark_score_requests", array());
			$existing_benchmark_request_records = $pegasaas->db->get_results("pegasaas_api_request", array("request_type" => "pagespeed-benchmark"));
			foreach ($existing_benchmark_request_records as $record) {
				$resource_id = $record->resource_id;
				$existing_benchmark_requests["$resource_id"] = $record;
			}
			
			$total_existing_scans = @sizeof($existing_benchmark_requests) + $pegasaas->scanner->get_pagespeed_benchmark_scores_count();
			
			if ($debug && $debug_show_existing_benchmark_requests) {
				print "<pre class='admin'>Existing Benchmark Requests\n";
				var_dump($existing_benchmark_requests);
				print "</pre>";
			}
		
			// get all posts that have acceleration enabled -- these are the only pages that we will request GPSI B for.
			$enabled_posts = array();
			foreach ($posts_array as $post) {
				if ($pegasaas->utils->has_acceleration_enabled($post->slug, $post->is_category)) {
					$enabled_posts[] = $post;
				}
			}

			$enabled_posts = array_slice($enabled_posts,0,$pegasaas->settings['limits']['pagespeed_scanned_pages']);
	

			// iterate through list and checked to see if there are any that do not have a recent scan date
			foreach ($enabled_posts as $post) {		
				$resource_id = $post->ID;
				$resource_id = $post->slug;
				$request_this_resource = false;

				//$post_pagespeed_history = $pegasaas->utils->get_object_meta($resource_id, "accelerator_pagespeed_benchmark_history");
				$post_pagespeed_history = $this->get_pages_with_scores("pagespeed-benchmark", $resource_id);
				/*
				$post_pagespeed_history = $pegasaas->db->get_results("pegasaas_performance_scan", 
																	 array("scan_type" => "pagespeed-benchmark",
																		  "resource_id" => $resource_id), 
																	 "time DESC",
																	 "resource_id",
																	1);
																	*/
			/*
			print "<pre>";
				var_dump($post_pagespeed_history);
				print "</pre>";
				print "is array: ".is_array($post_pagespeed_history)."<br>";
				print "sizeof: ".sizeof($post_pagespeed_history)."<br>";
				*/
			if ($post_pagespeed_history != "") {
				if ($debug) {
					print "<pre class='admin'>";
					print "have some post_pagespeed history\n";
					var_dump($post_pagespeed_history);
					print "</pre>";
				}
				
				//$post_data = array_pop($post_pagespeed_history);
				$post_data = json_decode($post_pagespeed_history->data, true);
				
				if (strtotime($post_pagespeed_history->time) < mktime(0,0,0, date("m"),date("d") - 730) && !$existing_benchmark_requests["$resource_id"]) {
				//if ($post_data['when'] < mktime(0,0,0, date("m"),date("d") - 730) && !$existing_benchmark_requests["$resource_id"]) {
					$request_this_resource = true;
				} else if ($post_data['version'] < 5 && !$existing_benchmark_requests["$resource_id"]) {
					$request_this_resource = true;	
				} else if ($post_data['score'] == '' && $post_data['score'] != '0') {
					$request_this_resource = true;
					
				} else {
					continue;
				}
			} else {
				// do not request benchmark score if the acceleration status is disabled
				$page_level_settings = $pegasaas->utils->get_object_meta($resource_id, "accelerator_overrides");
				if ($debug) {
					print "<pre class='admin'>";
					print "Page level settings for $resource_id is {$page_level_settings['accelerated']}";
					print "</pre>";
				}
				if (isset($page_level_settings['accelerated']) && ($page_level_settings['accelerated'] == true || $page_level_settings['accelerated'] == 1)) {
				
					$request_this_resource = true;
				} else {
				
					$request_this_resource = false;
				}
				if ($debug) {
					print "<pre class='admin'>";
					print "Request This Resource $resource_id : $request_this_resource";
					print "</pre>";
				}				
			
			}
			if (@array_key_exists($resource_id, $existing_benchmark_requests )){
				$request_this_resource = false;
				if ($debug && false) {
					print "<pre class='admin'>We have one already! {$resource_id}\n";
					var_dump($post_pagespeed_history);
					print "</pre>";
				}	
			} else {
				if ($debug) {
					print "<pre class='admin'>We DO NOT have one already! {$resource_id}\n";
					var_dump($post_pagespeed_history);
					print "</pre>";
				}
			}
			if ($request_this_resource) {
				$the_url = $pegasaas->get_home_url().$post->slug;
				
				if ($the_url == "") {
					$the_url = $pegasaas->get_home_url()."/";
				}
				if (strstr($the_url, "?") === false) {
					$the_url .= "?";
				} else {
					$the_url .= "&";
				}
				$the_url .= "accelerate=off";
				
				$nonce = $resource_id."-".$pegasaas->utils->microtime_float();
				if ($resource_id == "/") {
					$priority = true;
				} else {
					$priority = false;
				}
				if ($pegasaas->settings['limits']['pagespeed_scanned_pages'] > $total_existing_scans) {
				
					$pages_to_submit[] = array(		
						"url" => $the_url,
						"nonce" => $nonce,
						"resource_id" => $resource_id,
						"priority" => $priority,
						"callback_url" => ($_SERVER['HTTPS'] == "on" ? "https://" : "http://").$_SERVER['HTTP_HOST'].$location."/wp-admin/admin-ajax.php?wp_rid=".$resource_id."&wp_n=".$nonce."&v=2"
					);
					$total_existing_scans++;
				}
				
				if ($debug && false) {
					print "<pre class='admin'>location\n";
					print $location;
					print "</pre>";
				}
			}
		}
			
		$pages_to_submit = array_slice($pages_to_submit,0,$maximum_submits_per_invocation);
		
		if ($debug) {
			print "<pre class='admin'>Submits Per Invocation: ".$maximum_submits_per_invocation."</pre>";
			print "<pre class='admin'>Total Existing Scans Limit: ".$pegasaas->settings['limits']['pagespeed_scanned_pages']."</pre>";
			print "<pre class='admin'>Total Existing Scans: {$total_existing_scans}</pre>";
			print "<pre class='admin'>Pages To Submit\n";
			var_dump($pages_to_submit); 
			print "</pre>";
		} 
			
		// assemble and bundle the payload and submit it to pegasaas
		if( sizeof($pages_to_submit) > 0) { 
		
			$post_fields = array();
			$post_fields['api_key'] = $pegasaas->settings['api_key'];
			$post_fields['domain'] 	= $_SERVER["HTTP_HOST"];
			$post_fields['version']	= 5;
			$post_fields['status']	= 1;
			$post_fields['command']	= "submit-pagespeed-benchmark-queries";
			$post_fields['queries'] = json_encode($pages_to_submit);
			if ($debug) {
				print "<pre class='admin'>";
				var_dump($post_fields);
				print "</pre>";
			}
			
			
		
			$response = $pegasaas->api->post($post_fields, array("timeout" => PEGASAAS_ACCELERATOR_API_TIMEOUT, "blocking" => false));
			
			$data = json_decode($response, true);
			
			if ($data['api_error'] != "") {
				 
				return json_encode(array("status" => 0, "message" => 'Error: Problem communicating with pegasaas.io'));
			} else {	

					
				foreach ($pages_to_submit as $request) { 
					$pegasaas->db->add_record("pegasaas_api_request", array("time" => date("Y-m-d H:i:s", time()), "request_type" => "pagespeed-benchmark", "resource_id" => $request['resource_id'], "nonce" => $request['nonce']));
				}

				}
				
			}
		}
		$pegasaas->utils->release_semaphore("submit_benchmark_requests");
	}
	
	function fetch_page_scripts() {
		global $pegasaas; 
		
		// fetch resources as detected by lighthouse
		/*
		$home_page_scan = $this->pegasaas_fetch_pagespeed_benchmark_last_scan("/");
		$site_resources = array();
		$scanned_resources = $home_page_scan['meta']['mobile']['opportunities']['network-requests']['details']['items'];
		
		
		foreach ($scanned_resources as $i => $item) {
			if ($item['resourceType'] == "Script") {
				$item['url'] = str_replace($pegasaas->get_cache_server(false, "js"), "", $item['url']);
				$item['url'] = str_replace($pegasaas->get_cache_server(false, "css"), "", $item['url']);
				$item['url'] = str_replace($pegasaas->get_cache_server(false, "img"), "", $item['url']);
				$item['url'] = str_replace($pegasaas->get_cache_server(false), "", $item['url']);
				$item['url'] = str_replace($pegasaas->get_home_url(), "", $item['url']);
				$item['url'] = $pegasaas->utils->strip_query_string($item['url']);
				$url = $item['url'];	
			
				$site_resources["$url"] = $item; 
			}
		}
		*/
		//delete_option("pegasaas_in_page_scripts");
		$site_resources = get_option("pegasaas_in_page_scripts", array());
	//	var_dump($site_resources);
		if ($site_resources == "" || sizeof($site_resources) == 0) {
			//print "<pre class='admin'>";
			//print "Home page url: ".$pegasaas->get_home_url()."/?accelerate=off<br>";
			$home_page_html = $pegasaas->utils->fetch_page_html($pegasaas->get_home_url()."/?accelerate=off");
			//print strlen($home_page_html);
			//print "</pre>";
			$site_resources = $pegasaas->capture_in_page_scripts($home_page_html);
			
		}
		//print "<pre>";
		//var_dump($site_resources);
		//print "</pre>";
		if (is_array($pegasaas->settings['settings']['lazy_load_scripts']['custom_scripts'])) {
			foreach ($pegasaas->settings['settings']['lazy_load_scripts']['custom_scripts'] as $url => $item) {
			
				
				$site_resources["$url"] = $item;
				$site_resources["$url"]['url'] = $url;
				//$site_resources["$url"]["startTime"] = 999;
			}
		}
		//print sizeof($site_resources);
		/*
		$home_page_html = $pegasaas->utils->fetch_page_html($pegasaas->get_home_url()."?accelerate=off");
		
		// exclude IE specific comment conditionals from the deferal process
		$matches = array();
		$pattern = '/\<'.'!--\[if(.*?)\<'.'!\[endif/s';
		preg_match_all($pattern, $home_page_html, $matches);
	
		foreach ($matches[0] as $match_data) {
		  $find 		= $match_data;
		  $replace 		= str_replace("<script", "<iescript", $find);
		  $home_page_html = str_replace($find, $replace, $home_page_html);  
		}
		$matches 		= array();
		$pattern 		= "/<script(.*?)>(.*?)<\/script>/si";
    	preg_match_all($pattern, $home_page_html, $matches);
	
		$src_pattern 	= "/\ssrc=['\"](.*?)['\"]/si";	
		//var_dump($site_resources);
		
		foreach ($matches[0] as $index => $find) {
			$match_src = array();
	  		preg_match($src_pattern, $matches[1]["$index"], $match_src);
	  		$src 	= $pegasaas->utils->strip_query_string($match_src[1]);
			
			
			if ($src != "" && !array_key_exists($src, $site_resources)) {
			//	print "<Pre>";
			//	var_dump($src);
			//	print "</pre>";
				$site_resources["$src"] = array("url" => $src, 'startTime' => 999);
			}
		}
		*/
		return $site_resources;
	}
	
	function get_lazy_loadable_scripts() {
		global $pegasaas;
		
		
		$resources = $this->fetch_page_scripts();
		foreach ($resources as $i => $item) {
			//if ($item['resourceType'] == "Script") {
				$item['url'] = str_replace($pegasaas->get_cache_server(false, "js"), "", $item['url']);
				$item['url'] = str_replace($pegasaas->get_cache_server(false, "css"), "", $item['url']);
				$item['url'] = str_replace($pegasaas->get_cache_server(false, "img"), "", $item['url']);
				$item['url'] = str_replace($pegasaas->get_cache_server(false), "", $item['url']);
				$item['url'] = str_replace($pegasaas->get_home_url(), "", $item['url']);
				$item['url'] = $pegasaas->utils->strip_query_string($item['url']);
				$item['default'] = 0; // by default, if no settings, then lazy loading of this script is off
				$item['default_mobile'] = 0;
				$item['default_desktop'] = 0;
			
				if (strstr($item['url'], "googletagmanager.com")) {
					$item['alias'] = "[Google] Tag Manager";
				} else if (strstr($item['url'], "recaptcha/api.js")) {
					$item['alias'] = "[Google] reCAPTCHA";
					$item['default'] = 1;
					$item['default_mobile'] 	= 1;
					$item['default_desktop'] 	= 1;
				} else if (strstr($item['url'], "jquery.js") || strstr($item['url'], "jquery.min.js" )) {
					// removing jQuery from the list of lazy loadable scripts -- there are no scenarios where 
					// jquery can be reliably lazy loaded as nearly all JS aspects of a modern WP website require jQuery
					$item['alias'] = "[Shared] jQuery";
					unset($resources[$i]);	
					continue;
				} else if (strstr($item['url'], "jquery-migrate.min.js")) {
					// removing jQuery from the list of lazy loadable scripts -- there are no scenarios where 
					// jquery can be reliably lazy loaded as nearly all JS aspects of a modern WP website require jQuery
					
					$item['alias'] = "[Shared] jQuery Migrate";
					unset($resources[$i]);	
					continue;
				} else if (strstr($item['url'], "google-analytics.com/analytics.js")) {
					$item['alias'] = "[Google] Analytics";
				} else if (strstr($item['url'], "wp-embed.min.js")) {
					$item['alias'] = "[WP Core] Embeds";
				} else if (strstr($item['url'], "comment-reply.min.js")) {
					$item['alias'] = "[WP Core] Comment Replies";
				} else if (strstr($item['url'], "emoji-release.min.js")) {
					$item['alias'] = "[WP Core] Emoji";
				} else if (strstr($item['url'], "bootstrap.min.js") && !strstr($item['url'], "wp-content")) {
					$item['alias'] = "[Common] Bootstrap Framework JS";
				} else if (strstr($item['url'], "www.gstatic.com/recaptcha/api2")) {
					unset($resources[$i]);	
					continue;
				} else if (strstr($item['url'], "/wp-content/plugins/instagram-feed/js/sb-instagram.min.js")) {
					$item['alias'] = "[Plugin] Instagram Feed";
					$item['default']			= 1;
					$item['default_mobile'] 	= 1;
					$item['default_desktop'] 	= 1;
				} else if (strstr($item['url'], "/wp-content/plugins/thirstyaffiliates/js/app/ta.js")) {
					$item['alias'] = "[Plugin] Thirsty Affiliates";
					$item['default']			= 1;
					$item['default_mobile'] 	= 1;
					$item['default_desktop'] 	= 1;	
				} else if (strstr($item['url'], "/wp-content/plugins/jetpack/_inc/build/twitter-timeline.min.js")) {
					$item['alias'] = "[Plugin] Jetpack Twitter Timeline";
					$item['default']			= 1;
					$item['default_mobile'] 	= 1;
					$item['default_desktop'] 	= 1;			
				} else if (strstr($item['url'], "/wp-content/plugins/jetpack/_inc/build/facebook-embed.min.js")) {
					$item['alias'] = "[Plugin] Jetpack Facebook Embed";
					$item['default']			= 1;
					$item['default_mobile'] 	= 1;
					$item['default_desktop'] 	= 1;	 							
	
		
				} else { 
					if (strstr($item['url'], "wp-content/plugins")) {
						
						$path = str_replace("/wp-content/plugins/", "", $item['url']);
					
						$path_data = explode("/", $path);
						
						$plugin_name = array_shift($path_data);
						$plugin_name = ucwords($plugin_name);
						$stripped_path = array_pop($path_data);
						$item['alias'] = "[Plugin] {$plugin_name}: {$stripped_path}";
					} else if (strstr($item['url'], "wp-content/themes")) {
						$path = str_replace("/wp-content/themes/", "", $item['url']);
						$path_data = explode("/", $path);
						$theme_name = ucwords(array_shift($path_data));
						
						$stripped_path = array_pop($path_data);
						$item['alias'] = "[Theme] {$theme_name}: {$stripped_path}";
					} else {
						$item['alias'] = "";
					}
				}
				$resources["$i"] = $item;
		//	} else {
			
			//	unset($resources[$i]);
			//}
		} 
		
		//usort($resources, array($this, "sort_resources_by_load_order"));
		
		
		
		$found = array();
		$found = $resources;
		
	
		
		return $found;
	
		
	}
	
	function sort_resources_by_load_order($a, $b) {
		if ($a['startTime'] == $b['startTime']) {
			return 0;
		}
		return ($a['startTime'] < $b['startTime']) ? -1 : 1;
	}
	
	
	function get_page_benchmark_speed_opportunities($resource_id, $context = "desktop") {
		global $pegasaas;
	
		$opportunities = array();

		$post_data = $this->pegasaas_fetch_pagespeed_benchmark_last_scan($resource_id);
	
		if (is_array($post_data)) {		
		

			
			if (is_array($post_data['meta']) && isset($post_data['meta']['formattedResults']) && is_array($post_data['meta']['formattedResults']) && is_array($post_data['meta']['formattedResults']['ruleResults']) ) { 
				$metaArrayToLoopThrough=$post_data['meta']['formattedResults']['ruleResults'];
				$metaMode='';	
			} else if ($context == "desktop" && is_array($post_data['meta']['desktop']) && is_array($post_data['meta']['desktop']['formattedResults']) && is_array($post_data['meta']['desktop']['formattedResults']['ruleResults']) ) {
				$metaArrayToLoopThrough=$post_data['meta']['desktop']['formattedResults']['ruleResults'];
				$metaMode='desktop';	
			} else if ($context == "mobile" && is_array($post_data['meta']['mobile']) && is_array($post_data['meta']['mobile']['formattedResults']) && is_array($post_data['meta']['mobile']['formattedResults']['ruleResults']) ) {
				$metaArrayToLoopThrough=$post_data['meta']['mobile']['formattedResults']['ruleResults'];
				$metaMode='mobile';	
			}				

			if(isset($metaArrayToLoopThrough ) ){
				foreach ($metaArrayToLoopThrough as $rule => $data) {
					if ($data['ruleImpact'] > 0) {
						if ($data['ruleImpact'] < 2) {
							$rule_label = "";
						} else if ($data['ruleImpact'] < 6) {
							$rule_label = "<span class='label label-warning label-small pull-right'>Needs Attention</span>";
						} else {
							$rule_label = "<span class='label label-danger label-small pull-right'>Critical Issue</span>";
						}
						$opportunities[] = array(
							"rule" => $rule, 
							"rule_name"				=> $this->get_rule_name($rule), 
							"rule_description"		=> $data['localizedRuleName'], 
							"rule_icon"				=> $this->get_rule_icon($rule), 
							"rule_impact" 			=> $data['ruleImpact'],
							"rule_long_description" => "<div class='score-worth'>Worth ".number_format($data['ruleImpact'], 2, '.', '')." points</div>{$rule_label}<br/><br/>".$this->get_rule_description($rule, "benchmarked", $data)
						);	
					}
				}
			}
		}
		uasort($opportunities, array($this, "sort_page_speed_opportunities"));
		return $opportunities;
	}	
	
	function clear_pagespeed_benchmark_scores() {
		global $pegasaas;
		

		
		if ($debug) {
				$debug_backtrace = debug_backtrace();
			$calling_file = explode("/", $debug_backtrace[0]['file']);
			$calling_file = array_pop($calling_file);
			$calling_function = $debug_backtrace[1]['function'];
			$calling_class = $debug_backtrace[1]['class'];
			$calling_line = $debug_backtrace[0]['line'];
			
			$debug_backtrace_string = "{$calling_file} ".($calling_class != "" ? $calling_class."->" : "")."{$calling_function}() line #{$calling_line}";
		
	print "<pre class='admin'>";
		print $debug_backtrace_string;
		print "</pre>";
			
		}
		
		$pages_with_scores = get_option("pegasaas_accelerator_pagespeed_benchmark_scores", array());
		
		$all = $pegasaas->utils->get_all_pages_and_posts();
		
		foreach ($all as $post) {
			$pegasaas->utils->delete_object_meta($post->slug, "accelerator_pagespeed_benchmark_history");
		}			
		foreach ($pages_with_scores as $resource_id => $value) {
			$pegasaas->utils->delete_object_meta($resource_id, "accelerator_pagespeed_benchmark_history");
		}
		delete_option("pegasaas_accelerator_pagespeed_benchmark_scores");
		delete_option("pegasaas_accelerator_pagespeed_benchmark_score_request_tokens");
		delete_option("pegasaas_accelerator_pagespeed_benchmark_score_requests");
		$pegasaas->db->delete("pegasaas_performance_scan", array("scan_type" => "pagespeed-benchmark"));
		$pegasaas->db->delete("pegasaas_api_request", array("request_type" => "pagespeed-benchmark"));

	}
	
	/******************************************************************
	 * ACCELERATED PAGE SCANS
	 *****************************************************************/

	function clear_pagespeed_scores() {
		global $pegasaas;
		
		$pages_with_scores = get_option("pegasaas_accelerator_pagespeed_scores", array());
		
		$all = $pegasaas->utils->get_all_pages_and_posts();
		
		foreach ($all as $post) {
			$pegasaas->utils->delete_object_meta($post->slug, "accelerator_pagespeed_history");
		}		
		
		foreach ($pages_with_scores as $resource_id => $value) {
			$pegasaas->utils->delete_object_meta($resource_id, "accelerator_pagespeed_history");
			//delete_post_meta($resource_id, "pegasaas_accelerator_pagespeed_history");
		}
		//delete_option("pegasaas_accelerator_pagespeed_history_0"); // for the blog front page
		delete_option("pegasaas_accelerator_pagespeed_scores");
		delete_option("pegasaas_accelerator_pagespeed_score_request_tokens");
		delete_option("pegasaas_accelerator_pagespeed_score_requests");		
		$pegasaas->db->delete("pegasaas_performance_scan", array("scan_type" => "pagespeed"));
		$pegasaas->db->delete("pegasaas_api_request", array("request_type" => "pagespeed"));

	}

	function pegasaas_fetch_pagespeed_opportunities_html() {
		global $pegasaas;
		
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			$completed_request = array();
			$completed_request['resource_id'] = $_POST['resource_id'];
			
			$page_score_data = $pegasaas->utils->get_object_meta($_POST['resource_id'], "accelerator_pagespeed_history");

			if (is_array($page_score_data)) {
				$page_score_data_record = array_pop($page_score_data);
				$last_scan = date_i18n( get_option( 'date_format' ), $page_score_data_record['when'] ) . " (".date_i18n( get_option( 'time_format' ), $page_score_data_record['when'] ).")"; 
			} else {
				$last_scan = "Unknown";
			}
			
			$page_score_details = $this->get_page_speed_opportunities($_POST['resource_id']);
			ob_start();
			$pegasaas->interface->render_page_overview($_POST['resource_id']); 
			
			$completed_request['html'] = ob_get_clean();

			print json_encode($completed_request);

		} else {
			print json_encode(array("status" => -1));
		}		
		wp_die();
	}

	function pegasaas_check_queued_pagespeed_score_requests() {
		global $pegasaas;
		
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			$pagespeed_score_requests_results = $pegasaas->db->get_results("pegasaas_api_request", array("request_type" => "pagespeed"));
			$pagespeed_score_requests = array();
			foreach ($pagespeed_score_requests_results as $request_record) {
				$resource_id = $request_record->resource_id;
				$pagespeed_score_requests["$resource_id"] = json_decode($request_record->data, true);
			}
			//$pagespeed_score_requests = get_option("pegasaas_accelerator_pagespeed_score_requests", array());
			$pending_requests = $_POST['pending_requests'];
			//var_dump($pending_requests);
			$completed_requests = array();
			if (is_array($pending_requests)) {
				foreach ($pending_requests as $resource_id) {
					if (!array_key_exists($resource_id, $pagespeed_score_requests)) {
						$post_pagespeed = $this->pegasaas_fetch_pagespeed_last_scan($resource_id);
						
						$completed_requests["$resource_id"]['mobile_score']		= $post_pagespeed['mobile_score'];
						$completed_requests["$resource_id"]['mobile_ttfb']		= $post_pagespeed['meta']['mobile']['lab_data']['time-to-first-byte']['value'];
						$completed_requests["$resource_id"]['mobile_fcp']		= $post_pagespeed['meta']['mobile']['lab_data']['first-contentful-paint']['value'];
						$completed_requests["$resource_id"]['mobile_fmp']		= $post_pagespeed['meta']['mobile']['lab_data']['first-meaningful-paint']['value'];
						$completed_requests["$resource_id"]['mobile_si']		= $post_pagespeed['meta']['mobile']['lab_data']['speed-index']['value'];
						$completed_requests["$resource_id"]['mobile_fci']		= $post_pagespeed['meta']['mobile']['lab_data']['first-cpu-idle']['value'];
						$completed_requests["$resource_id"]['mobile_tti']		= $post_pagespeed['meta']['mobile']['lab_data']['interactive']['value'];
						
						$completed_requests["$resource_id"]['desktop_score']	= $post_pagespeed['score'];
						$completed_requests["$resource_id"]['desktop_ttfb']		= $post_pagespeed['meta']['desktop']['lab_data']['time-to-first-byte']['value'];
						$completed_requests["$resource_id"]['desktop_fcp']		= $post_pagespeed['meta']['desktop']['lab_data']['first-contentful-paint']['value'];
						$completed_requests["$resource_id"]['desktop_fmp']		= $post_pagespeed['meta']['desktop']['lab_data']['first-meaningful-paint']['value'];
						$completed_requests["$resource_id"]['desktop_si']		= $post_pagespeed['meta']['desktop']['lab_data']['speed-index']['value'];
						$completed_requests["$resource_id"]['desktop_fci']		= $post_pagespeed['meta']['desktop']['lab_data']['first-cpu-idle']['value'];
						$completed_requests["$resource_id"]['desktop_tti']		= $post_pagespeed['meta']['desktop']['lab_data']['interactive']['value'];						
					}
				}
			}
			$completed_requests["#summary#"]["total_pending_requests"] = sizeof($pagespeed_score_requests);
			print json_encode($completed_requests);
		} else {
			print json_encode(array("status" => -1));
		}		
	 	wp_die();		
	}

	
	function pegasaas_request_image_data($die = true) { 
		global $pegasaas;

		
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			if ($_POST['resource_id'] == "") {
				print json_encode(array("status" => 0, "message" => 'Error: Blank Resource ID'));
			} else {
				$resource_id = $_POST['resource_id'];

				$nonce 		 = $resource_id."-".$pegasaas->utils->microtime_float();
				$location 	 = $pegasaas->utils->get_wp_location();
				$post_fields = array();
		
				$post_fields['url']		= $pegasaas->home_url().$_POST['resource_id'];
				$post_fields['version']	= 5;
				$post_fields['status']	= 1;
				$post_fields['command']	= "submit-image-data-request";
				$post_fields['callback_url'] = ($_SERVER['HTTPS'] == "on" ? "https://" : "http://").$_SERVER['HTTP_HOST'].$location."/wp-admin/admin-ajax.php?wp_rid=".$_POST['resource_id']."&wp_n=".$nonce."&v=2";

				
				
				$response = $this->api->post($post_fields, array("timeout" => PEGASAAS_ACCELERATOR_API_TIMEOUT));
				
				$data = json_decode($response, true);

				if ($data['api_error'] != "") {
					if ($die) { 
						print json_encode(array("status" => 0, "message" => 'Error: Problem communicating with pegasaas.io'));
					}
				} else {		
			
					
					// request failed for some reason
					 if ($data['image_data_request_status'] == 0) {
						print json_encode(array("status" => 0, "message" => $data['message']));	
					 } else if ($data['image_data_request_status'] == 1) {
						if ($pegasaas->utils->semaphore("pegasaas_accelerator_image_data_requests")) { 
							if ($die) { print json_encode(array("status" => 1, "message" => 'Request Submitted'));	}

							$image_data_requests_tokens = get_option("pegasaas_accelerator_image_data_request_tokens", array());
							$image_data_requests_tokens["$nonce"] = $_POST['resource_id'];
							update_option("pegasaas_accelerator_image_data_request_tokens", $image_data_requests_tokens);

							$image_data_requests = get_option("pegasaas_accelerator_image_data_requests", array());
							$image_data_requests["{$_POST['resource_id']}"]["$nonce"] = array("when_submitted" => time(), "nonce" => $nonce);
							update_option("pegasaas_accelerator_image_data_requests", $image_data_requests);
							$pegasaas->utils->release_semaphore("pegasaas_accelerator_image_data_requests");
						} 
					
					// recent request already exists, no score
					} else if ($data['image_data_request_status'] == 2) {
						if ($die) {	print json_encode(array("status" => 2, "message" => $data['image_data_status_message'])); }
					
					// recent request already exists, with a score	
					} else if ($data['image_data_request_status'] == 3) {
						$image_data_requests_tokens = get_option("pegasaas_accelerator_image_data_request_tokens", array());
						$image_data_requests = get_option("pegasaas_accelerator_image_data_requests", array());
						
						if ($image_data_requests_tokens["{$data['nonce']}"] == $_POST['resource_id']) {
							// remove the request token from the pending requests list
							unset($image_data_requests_tokens["{$data['nonce']}"]);
							set_option("pegasaas_accelerator_image_data_request_tokens", $image_data_requests_tokens);
							
							// remove the page/post from the pending requests list
							unset($image_data_requests["{$_POST['resource_id']}"]);
							set_option("pegasaas_accelerator_image_data_requests", $image_data_requests);
							
							// store data
							$time = time();
	
							
							//$post_pagespeed_history["{$time}"] = array("when" => $time, "score" => $data['score'], "meta" => $data['meta']);
							$pegasaas->utils->update_object_meta($_POST['resource_id'], "image_data", $data['meta']);

							if ($die) {
								print json_encode(array("status" => 3, "message" => $data['image_data_status_message']));
							}

						// invalid nonce returned
						} else {
							if ($die) { 
								print json_encode(array("status" => 0, "message" => $data['image_data_status_message']));
							}
						}
					// invalid payload
					} else {
						 if ($die) {
							print json_encode(array("status" => 0, "message" => "Unknown error. Trace: #3491"));
						 }
					}
				}
			}
		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		if ($die) {
			wp_die(); // required in order to not have a trailing 0 in the json response
		}	
	}
	
	
	function request_pagespeed_score($resource_id, $is_rescan = false, $die = false) {
		global $pegasaas;

		
		
				$nonce = $resource_id."-".$pegasaas->utils->microtime_float();
				
				$location = $pegasaas->utils->get_wp_location();
				
			
				$post_fields = array();

						
				$post_fields['url']		= $pegasaas->get_home_url().$resource_id;
				$allows_gpsi_calls = $this->caching_allows_gpsi_calls();
				if ($allows_gpsi_calls) {
					if (strstr($post_fields['url'], "?")) {
						$post_fields['url'] .= "&";
					} else {
						$post_fields['url']	 .= "?";
					}
					
					$post_fields['url']	 .= "gpsi-call-".$pegasaas->utils->microtime_float();

				}				
				
				$post_fields['version']	= 5;
				$post_fields['status']	= 1;
				$post_fields['command']	= "submit-pagespeed-query";
				$post_fields['callback_url'] = ($_SERVER['HTTPS'] == "on" ? "https://" : "http://").$_SERVER['HTTP_HOST'].$location."/wp-admin/admin-ajax.php?wp_rid=".$resource_id."&wp_n=".$nonce."&v=2";

				
		
				// send request and save response to variable
				$response = $pegasaas->api->post($post_fields, array("timeout" => PEGASAAS_ACCELERATOR_API_TIMEOUT, "blocking" => false));
				
				$data = json_decode($response, true);

				if ($data['api_error'] != "") {
					if ($die) { 
						print json_encode(array("status" => 0, "message" => 'Error: Problem communicating with pegasaas.io'));
					}
				} else {		
				
					$fields = array("time" 			=> date("Y-m-d H:i:s", time()), 
									"request_type"	=> "pagespeed", 
									"resource_id"	=> $resource_id, 
									"nonce" 		=> $nonce);
					
					if ($is_rescan) {
						$fields['advisory'] = "is_rescan";
					}
					
					$pegasaas->db->add_record("pegasaas_api_request", $fields);
					
				}
			
		
	}
	
	
	function pegasaas_request_pagespeed_score($die = true, $is_rescan = false) {
		global $pegasaas;

		
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			if ($_POST['resource_id'] == "") {
				print json_encode(array("status" => 0, "message" => 'Error: Blank Resource ID'));
			} else {
				$resource_id = $_POST['resource_id'];
				$this->request_pagespeed_score($resource_id, $is_rescan, $die);
			}
		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		if ($die) {
			wp_die(); // required in order to not have a trailing 0 in the json response
		}
	}

	
	
	function pegasaas_request_pagespeed_benchmark_score($die = true) {
		global $pegasaas;
		
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			if ($_POST['resource_id'] == "") {
				print json_encode(array("status" => 0, "message" => 'Error: Blank Resource ID'));
			} else {
				$resource_id = $_POST['resource_id'];

				$nonce = $resource_id."-".$pegasaas->utils->microtime_float();
				
				$location = $pegasaas->utils->get_wp_location();
				
		
				$post_fields = array();
				$post_fields['api_key'] = $_POST['api_key'];
				$post_fields['domain'] 	= $_SERVER["HTTP_HOST"];
						
				$post_fields['url']		= $pegasaas->get_home_url().$_POST['resource_id']."?accelerate=off";			
				
				$post_fields['version']	= 5;
				$post_fields['status']	= 1;
				$post_fields['command']	= "submit-pagespeed-benchmark-query";
				$post_fields['callback_url'] = ($_SERVER['HTTPS'] == "on" ? "https://" : "http://").$_SERVER['HTTP_HOST'].$location."/wp-admin/admin-ajax.php?wp_rid=".$_POST['resource_id']."&wp_n=".$nonce."&v=2";


		
				// send request and save response to variable
				$response = $pegasaas->api->post($post_fields, array("timeout" => PEGASAAS_ACCELERATOR_API_TIMEOUT));
				
				$data = json_decode($response, true);

				if ($data['api_error'] != "") {
					if ($die) { 
						print json_encode(array("status" => 0, "message" => 'Error: Problem communicating with pegasaas.io'));
					}
				} else {		
					$data = json_decode($response, true);
					
					
											$pegasaas->db->add_record("pegasaas_api_request", array("time" => date("Y-m-d H:i:s", time()), 
																				"request_type" => "pagespeed-benchmark", 
																				"resource_id" => $_POST['resource_id'], 
																				"nonce" => $nonce));
				
				}
			}
		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		if ($die) {
			wp_die(); // required in order to not have a trailing 0 in the json response
		}
	}	 
	
	function clear_pagespeed_requests() {
		global $pegasaas;
		
		if ($pegasaas->utils->semaphore("pegasaas_accelerator_pagespeed_score_requests")) {
			$pegasaas->utils->log("About to instruct API to dump all pagespeed-requests");
			$response = $pegasaas->api->post(array("command" => "cancel-all-pagespeed-requests"));
			
			delete_option("pegasaas_accelerator_pagespeed_score_request_tokens");
			delete_option("pegasaas_accelerator_pagespeed_score_requests");	
			$pegasaas->utils->release_semaphore("pegasaas_accelerator_pagespeed_score_requests");
			$pegasaas->utils->log("PageSpeed requests cleared");
			$pegasaas->db->delete("pegasaas_api_request", array("request_type" => "pagespeed"));
		}
		/*
		if ($pegasaas->utils->semaphore("pegasaas_accelerator_pagespeed_benchmark_score_requests")) {
			$pegasaas->api->post(array("command" => "cancel-all-benchmark-pagespeed-requests"));
			
			delete_option("pegasaas_accelerator_pagespeed_benchmark_score_request_tokens");
			delete_option("pegasaas_accelerator_pagespeed_benchmark_score_requests");	
			$pegasaas->utils->release_semaphore("pegasaas_accelerator_pagespeed_benchmark_score_requests");
		}
		*/
		//print "done clearing";
	}
	
	function clear_pagespeed_benchmark_requests() {
		global $pegasaas;
		/*
		if ($pegasaas->utils->semaphore("pegasaas_accelerator_pagespeed_score_requests")) {
			$response = $pegasaas->api->post(array("command" => "cancel-all-pagespeed-requests"));
			
			delete_option("pegasaas_accelerator_pagespeed_score_request_tokens");
			delete_option("pegasaas_accelerator_pagespeed_score_requests");	
			$pegasaas->utils->release_semaphore("pegasaas_accelerator_pagespeed_score_requests");
		}
		*/
		if ($pegasaas->utils->semaphore("pegasaas_accelerator_pagespeed_benchmark_score_requests")) {
			$pegasaas->utils->log("About to instruct API to dump all benchmark pagespeed-requests");
			$pegasaas->api->post(array("command" => "cancel-all-benchmark-pagespeed-requests"));
			
			delete_option("pegasaas_accelerator_pagespeed_benchmark_score_request_tokens");
			delete_option("pegasaas_accelerator_pagespeed_benchmark_score_requests");	
			$pegasaas->utils->release_semaphore("pegasaas_accelerator_pagespeed_benchmark_score_requests");
			$pegasaas->utils->log("Benchmark PageSpeed requests cleared");
			$pegasaas->db->delete("pegasaas_api_request", array("request_type" => "pagespeed-benchmark"));

		}
		
		//print "done clearing";
	}	

	/*********************************************************************************
	 * HELPER
	 *********************************************************************************/

	function get_analytics_loaded($resources) {
		$known_analytics = array("Google Tag Manager" 	=> "www.googletagmanager.com", 
								 "Google Analytics" 	=> "www.google-analytics.com",
								 "Hotjar" 				=> "script.hotjar.com",
								 "Facebook" 			=> "connect.facebook.net",
								 "Kissmetrics" 			=> "kissmetrics.com",
								 "Outbrain" 			=> "outbrain.com",
								 "Quora" 				=> "quora.com",
								 "Bing Analytics" 		=> "bat.bing.com");
		
		$found = array();
		
		foreach ($resources as $loaded_resource) {
			
			foreach ($known_analytics as $provider => $signature) {
				
				if (strstr($loaded_resource['url'], $signature)) {
					$found["$provider"] = $provider;
				
				}
			}
		}
	
		
		return $found;
	}
	
	function get_adnetwork_loaded($resources) {
		$known_adnetwork = array("Google AdSense" => "googleads.g.doubleclick.net");
		$found = array();
		
		foreach ($resources as $loaded_resource) {
			foreach ($known_adnetwork as $provider => $signature) {
				if (strstr($loaded_resource['url'], $signature)) {
					$found[] = $provider;
				}
			}
		}
		
		return $found;		
	}
	
	
	
	function get_scanned_object_post_data($post, $resource_id, $object_type = "") {
		
		global $pegasaas;
		
	if ($post->is_category) {
			$permalink = get_category_link($post->cat_ID);
		} else {
			$permalink = $post->slug;
			if ($permalink == "") {
				$permalink = $resource_id;
			}
		}
		
		
		$post_pagespeed_history = $this->pegasaas_fetch_pagespeed_last_scan($resource_id, true);
		/*
		$post_pagespeed_history = $pegasaas->db->get_results("pegasaas_performance_scan", array("resource_id" => $resource_id,
																								 "scan_type" => "pagespeed"
																				  ), "time DESC", "resource_id", 1);
*/
		$post_pagespeed_benchmark_history = $this->pegasaas_fetch_pagespeed_benchmark_last_scan($resource_id, true);
/*
		$post_pagespeed_benchmark_history = $pegasaas->db->get_results("pegasaas_performance_scan", array("resource_id" => $resource_id,
																								 "scan_type" => "pagespeed-benchmark"
																				  
																				  ), "time DESC", "resource_id", 1);
																				  */
		$accelerated_pages = get_option("pegasaas_accelerated_pages", array());

	
		if ($post_pagespeed_history) {
			//$post_data = json_decode($post_pagespeed_history[0]->data, true);
			$post_data = $post_pagespeed_history;
			$post_data['analytics_detected']  = $this->get_analytics_loaded($post_data['meta']['mobile']['opportunities']['total-byte-weight']['details']['items']);
			$post_data['adnetworks_detected'] = $this->get_adnetwork_loaded($post_data['meta']['mobile']['opportunities']['total-byte-weight']['details']['items']);
		
			
		} else {
			// check to see if there is a requested queued
			$has_existing_request = $pegasaas->db->has_record("pegasaas_api_request", array("request_type" => "pagespeed", "resource_id" => $resource_id));
			//$existing_requests 		= get_option("pegasaas_accelerator_pagespeed_score_requests", array());
			
			//if (array_key_exists($resource_id, $existing_requests)) {
			if ($has_existing_request) {
				$post_data['score'] = -1;
				$post_data['mobile_score'] = -1;
			} else {
				$post_data['score'] = -2;
				$post_data['mobile_score'] = -2;
			}
			
		}
	//print "<pre class='admin'>";
	//	var_dump($post_pagespeed_benchmark_history);
	//	print "</pre>";
		//if (sizeof($post_pagespeed_benchmark_history) > 0) {
		if ($post_pagespeed_benchmark_history) {
			//var_dump($post_pagespeed_benchmark_history);
			//	$post_pagespeed_benchmark_history = array_pop($post_pagespeed_benchmark_history);
			//$post_pagespeed_benchmark_history = json_decode($post_pagespeed_benchmark_history[0]->data, true);
			//$post_pagespeed_benchmark_history = json_decode($post_pagespeed_benchmark_history[0]->data, true);
			
			$post_data['benchmark_score'] = $post_pagespeed_benchmark_history['score'];
			$post_data['benchmark_mobile_score'] = $post_pagespeed_benchmark_history['mobile_score'];
			$post_data['benchmark_desktop_load_time'] = $post_pagespeed_benchmark_history['meta']['load_times']['desktop'];
		} else {
		
			$has_existing_request = $pegasaas->db->has_record("pegasaas_api_request", array("request_type" => "pagespeed-benchmark", "resource_id" => $resource_id));

			// check to see if there is a requested queued
			//$existing_benchmark_requests 		= get_option("pegasaas_accelerator_pagespeed_benchmark_score_requests", array());
			if ($has_existing_request) {

			//if (array_key_exists($resource_id, $existing_benchmark_requests)) {

				$post_data['benchmark_score'] = -1;
				$post_data['benchmark_mobile_score'] = -1;
			} else {

				$post_data['benchmark_score'] = -2;
				$post_data['benchmark_mobile_score'] = -2;
			
			}
			
		}
		
		
		$permalink = str_replace($pegasaas->get_home_url('', 'http'), "", $permalink);
		$permalink = str_replace($pegasaas->get_home_url('', 'https'), "", $permalink);
		
		if ($permalink == "") {
			$permalink = "/";
		}	
		$accelerated = 1;

		$pid = $permalink;
		
		if (!array_key_exists($pid, $accelerated_pages) && $accelerated_pages["{$pid}"] != 1){
			$accelerated = 0;	
		}
																						
		if(!isset($post_data['when']) ){						$post_data['when']								=NULL;}
		if(!isset($post_data['score']) ){						$post_data['score']								=NULL;}
		if(!isset($post_data['mobile_score']) ){				$post_data['mobile_score']						=NULL;}
		if(!isset($post_data['benchmark_score']) ){				$post_data['benchmark_score']					=NULL;}
		if(!isset($post_data['benchmark_mobile_score']) ){		$post_data['benchmark_mobile_score']			=NULL;}
		if(!isset($post_data['benchmark_desktop_load_time']) ){	$post_data['benchmark_desktop_load_time']		=NULL;}
		if(!isset($post_data['meta']) ){						$post_data['meta']['load_times']['desktop']		=NULL;}
		if(!isset($post_data['meta']) ){						$post_data['meta']['desktop_load_time']			=NULL;}
		
		
		$object = array(
			"id"						=> $post->ID,
			//"pid"						Set Below //
			"name"						=> $post->post_title, 
			"slug"						=> $permalink, 
			"type"						=> ucwords($post->post_type),
			"post_type"					=> $post->post_type,
			"is_category"				=> $post->is_category,
			"category_post_type"		=> $post->category_post_type,
			"last_scan" 				=> $post_data['when'], 
			"score"						=> $post_data['score'], 
			"version"					=> $post_data['version'], 
			"mobile_score"				=> $post_data['mobile_score'], 
			//"load_time"				Set Below //
			"benchmark_score"			=> $post_data['benchmark_score'],
			"benchmark_mobile_score"	=> $post_data['benchmark_mobile_score'],
			"benchmark_load_time"		=> $post_data['benchmark_desktop_load_time'],
			/* "needs"						=> $this->get_page_speed_opportunities($resource_id, "desktop"), 
			"mobile_needs"				=> $this->get_page_speed_opportunities($resource_id, "mobile"), 
			*/
			"needs" => array(),
			"mobile_needs" => array(),
			"last_scanned"				=> $post_data['when'],
			"accelerated"				=> $accelerated,
		/*	"benchmark_needs" 			=> $this->get_page_benchmark_speed_opportunities($resource_id), "last_scanned" => $post_data['when']*/
			"benchmark_needs" 			=> array()
		);			
	
		if (($post->post_type == "page" && $object_type == "pages") || $object_type == "") {
			$object["pid"]				=$permalink;
			$object["load_time"]		=$post_data['meta']['load_times']['desktop'];
		} else if (($post->post_type == "post" && $object_type == "posts") || $object_type == "") {
			$object["pid"]				=$resource_id;
			$object["load_time"]		=$post_data['desktop_load_time'];
		} else if ($object_type == "") {
			$object["pid"]				=$resource_id;
			$object["load_time"]		=$post_data['desktop_load_time'];
		}
		
		
		
		return $object;
	}
	
	function get_scanned_objects($order_by = "score_desc", $object_type = "") {
		global $pegasaas;
		$maximum_scanned_objects_to_display = 1000;
		
		$objects			= array();
		
		
		if ($pegasaas->interface->results_post_type == "") {
			$posts_array		= $pegasaas->utils->get_all_pages_and_posts();
		} else {
			$posts_array		= $pegasaas->utils->get_all_posts($pegasaas->interface->results_post_type);
	
		}
		
		
		
		$count				= 0;
		$accelerated_pages	= get_option("pegasaas_accelerated_pages", array());
		
		
		
	
		
		foreach ($posts_array as $post) {
			if ($count >= $maximum_scanned_objects_to_display) {
				continue;
			}
		
			$post_data	= array();
			$resource_id= $post->slug;
			

			
			if ($post->accelerated) {
				
				$post_data	= $this->get_scanned_object_post_data($post, $resource_id);
				
			
				if ($pegasaas->settings['limits']['pagespeed_scanned_pages'] > sizeof($objects)) {
					if ($post_data['score'] == -2) {
						$post_data['score'] = NULL;
					}
					if ($post_data['mobile_score'] == -2) {
						$post_data['mobile_score'] = NULL;
					}
					
					if ($post_data['benchmark_score'] == -2) {
						$post_data['benchmark_score'] = NULL;
					}
					if ($post_data['benchmark_mobile_score'] == -2) {
						$post_data['benchmark_mobile_score'] = NULL;
					}					
				}
				if ($pegasaas->interface->results_issue_filter != "") {
					if ($this->has_need($pegasaas->interface->results_issue_filter, $post_data['needs'])) {
						$objects[]	= $post_data;
					}
			
				} else {
					$objects[]	= $post_data;
				}
				
				
				
				$count++;
			} else {
				
			//	print "<Pre clas='admin'>post not accelerated {$resource_id}</pre>";
			}
		}	
		
		if ($order_by == "score_desc") {
			uasort($objects, array($this, 'sort_scan_items_by_score_desc'));
		}
		
		$count = 0;
		// $pegasaas->utils->console_log("GET SCANNED OBJECTS 2");

		foreach ($objects as $key => $value) {
			if ($count++ >= $pegasaas->settings['limits']['pagespeed_scanned_pages'] ) {
				$objects["$key"]["benchmark_score"] = -1;	
				
			} 
			$pid = $value['slug'];
			
		
			if (!array_key_exists($pid, $accelerated_pages) && $accelerated_pages["{$pid}"] != 1){

				$objects["$key"]["score"] = -1;	
				
			}
		  
		}
		if ($order_by == "score_desc") {
			 uasort($objects, array($this, 'sort_scan_items_by_score_desc'));			
		}
		
		$results_per_page = $pegasaas->interface->results_per_page;
		$offset 		  = ($pegasaas->interface->current_results_page - 1) * $results_per_page;

			//	 $pegasaas->utils->console_log("GET SCANNED OBJECTS 3");

		$pegasaas->interface->max_results_page = ceil(sizeof($objects) / $results_per_page);
		
		
		
		
		if ($results_per_page != "") {
			$objects = array_slice($objects, $offset, $results_per_page);
		}
			//	 $pegasaas->utils->console_log("GET SCANNED OBJECTS 4");

		return $objects;
	}
	
	function has_need($need, $opportunities) {
		foreach ($opportunities as $opportunity) {
			if ($need == "minification" && $opportunity['rule'] == "Minification") {
				return true;
			} else if ($need == "browser-caching" && $opportunity['rule'] == "LeverageBrowserCaching") {
				return true;
			} else if ($need == "image-optimization" && $opportunity['rule'] == "OptimizeImages") {
				return true;
			} else if ($need == "server-response-time" && $opportunity['rule'] == "ServerResponseTime") {
				return true;
			} else if ($need == "defer-render-blocking-resources" && $opportunity['rule'] == "MinimizeRenderBlockingResources") {
				return true;
			} else if ($need == "visible-content-prioritization" && $opportunity['rule'] == "PrioritizeVisibleContent") {
				return true;
			}
		}
	
		return false;

		
	}

	function get_page_speed_opportunities($resource_id, $context = "desktop") {
		global $pegasaas;
		
		$opportunities 			= array();
		
		//$post_pagespeed_history = $pegasaas->utils->get_object_meta($resource_id, "accelerator_pagespeed_history");
		
		$post_data = $this->pegasaas_fetch_pagespeed_last_scan($resource_id, true);
		
	//	if ($post_pagespeed_history != "") {
		if (is_array($post_data)) {
		//	$post_data = array_pop($post_pagespeed_history);
			
			//Adam: Simplified all the logic.  Original comment below.
			//The only difference wass in the "rule_long_description" and foreach loop

			$metaArrayToLoopThrough = array();
			if ($post_data['version'] == 5) {
			
				if ($context == "desktop" && is_array($post_data['meta']['desktop']) && is_array($post_data['meta']['desktop']['opportunities'])) {
					$metaArrayToLoopThrough=$post_data['meta']['desktop']['opportunities'];
					$metaMode='desktop';	
				} else if ($context == "mobile" && is_array($post_data['meta']['mobile']) && is_array($post_data['meta']['mobile']['opportunities'])) {
					$metaArrayToLoopThrough=$post_data['meta']['mobile']['opportunities'];
					$metaMode='mobile';	
				}						
			} else {
				if (is_array($post_data['meta']) && isset($post_data['meta']['formattedResults']) && is_array($post_data['meta']['formattedResults']) && is_array($post_data['meta']['formattedResults']['ruleResults']) ) { 
					$metaArrayToLoopThrough=$post_data['meta']['formattedResults']['ruleResults'];
					$metaMode='';	
				} else if ($context == "desktop" && is_array($post_data['meta']['desktop']) && is_array($post_data['meta']['desktop']['formattedResults']) && is_array($post_data['meta']['desktop']['formattedResults']['ruleResults']) ) {
					$metaArrayToLoopThrough=$post_data['meta']['desktop']['formattedResults']['ruleResults'];
					$metaMode='desktop';	
				} else if ($context == "mobile" && is_array($post_data['meta']['mobile']) && is_array($post_data['meta']['mobile']['formattedResults']) && is_array($post_data['meta']['mobile']['formattedResults']['ruleResults']) ) {
					$metaArrayToLoopThrough=$post_data['meta']['mobile']['formattedResults']['ruleResults'];
					$metaMode='mobile';	
				}		
			}

			if(isset($metaArrayToLoopThrough ) ){
			foreach ($metaArrayToLoopThrough as $rule => $data) {
				if ($post_data['version'] == 5) {
					if ($data['score'] < 1 && $data['score'] != NULL) {
						$opportunityToAdd = array(
							"rule" 					=> $rule, 
							"rule_name" 			=> $this->get_rule_name($rule), 
							"rule_description" 		=> $this->get_rule_description($rule, "accelerated", $data), 
							"rule_icon" 			=> $this->get_rule_icon($rule), 
							"rule_score" 			=> $data['score'],
							"rule_raw_data" 		=> $data,  
						);
						switch($metaMode){
							case 'desktop': $opportunityToAdd["rule_long_description"]=$this->get_rule_description($rule, "accelerated", $data);break;
							case 'mobile':	$opportunityToAdd["rule_long_description"]=$this->get_rule_description($rule, "accelerated", $data);break;
						}	
						$opportunities[]=$opportunityToAdd; 
					}
				} else {
					if ($data['ruleImpact'] > 0) {
						$opportunityToAdd= array(
							"rule" 					=> $rule, 
							"rule_name" 			=> $this->get_rule_name($rule), 
							"rule_description" 		=> $data['localizedRuleName'], 
							"rule_icon" 			=> $this->get_rule_icon($rule), 
							"rule_impact" 			=> $data['ruleImpact'],
							"rule_raw_data" 		=> $data,
						);
						switch($metaMode){
							case '':		$opportunityToAdd["rule_long_description"]="<div class='score-worth'>Worth ".number_format($data['ruleImpact'], 2, '.', '')." points</div>{$rule_label}<br/><br/>".$this->get_rule_description($rule, "accelerated", $data);break;
							case 'desktop': $opportunityToAdd["rule_long_description"]=$this->get_rule_description($rule, "accelerated", $data);break;
							case 'mobile':	$opportunityToAdd["rule_long_description"]=$this->get_rule_description($rule, "accelerated", $data);break;
						}	
						$opportunities[]=$opportunityToAdd;
					}	
				}
			}
			}
		
		}
		if ($post_data['version'] == 5) {
			uasort($opportunities, array($this, "sort_page_speed_opportunities_v5"));
		} else {
			uasort($opportunities, array($this, "sort_page_speed_opportunities"));
		}
		return $opportunities;
	}
	
	function get_rule_description($id, $condition, $raw_data) {
		//Adam:  Why do some of these have new lines in their return messages, when others do not?
		global $pegasaas;

		if ($id == "LeverageBrowserCaching") {
			if ($condition == "benchmarked") {
				return "
				
				Load time can be dramatically reduced on secondary calls to your website resources (CSS, JavaScript, &amp; images) by instructing your web browser to 'cache' those resources for a particular length of time.<br/><br/>Accelerator automatically enables this for you.
				";
			} else {
				$return = "It looks like there are some resources that need to have browser caching enabled.";
				$return .= "<ul>";
				foreach ($raw_data['urlBlocks'][0]['urls'] as $url) {
					if(isset($url['results']) ){
						$return .= "<li>".$url['results']['args'][0]['value']."<li>";
					}
				}
				$return .= "</ul>";
				if ($raw_data['ruleImpact'] < 3) {
					$non_cachable_resources = $this->number_of_non_cachable_resources($raw_data['urlBlocks'][0]['urls']);
					if ($non_cachable_resources > 0) {
						$return = "It looks like there are {$non_cachable_resources} non-cachable resources that are triggering a warning by Google PageSpeed Insights.  Because we can't cache them (because doing so would break their functionality), <b>you can ignore this issue.</b>";
					} else {
					}
				}
				return $return;
			}
		} else if ($id == "MainResourceServerResponseTime") {
			if ($condition == "benchmarked") {
				$return = "If your server is overloaded, or your page is very large, this can cause your server to respond slowly.<br/><br/>Accelerator has built in <b>page caching</b> which helps to reduce the server response time.";
			} else {
				$return = "If your server is overloaded, or your page is very large, this can cause your server to respond slowly.<br/><br/>";
				if ($pegasaas->settings['settings']['page_caching']['status'] == 1) {
					$return = "Accelerator already attempts to speed up the server response time with page caching.  It may be that this score was the result of a page not yet being fully cached in which case you can just re-scan this page for a fresh score.  It may be also be that this page is a non-cachable page (such as a dynamic ecommerce page).   If neither of these situations are the case, then you should look at investing in faster web hosting. <br/><br/> <button class='btn btn-default btn-rescan-page'>Try Re-scanning Page<span></span></button> <button class='btn btn-default btn-rescan-all-pages'>Re-scan ALL Pages<span></span></button>";
				} else {
					$return = "The Page Caching feature of Pegasaas Accelerator is not currently enabled.  We recommend you enable this feature to speed up the response time of your web server.  Once enabled, you can initiate a re-scan of this page.<br/><br/><button class='btn btn-default btn-enable-caching'>Enable Page Caching<span></span></button> <button class='btn btn-default btn-rescan-page'>Re-scan Page<span></span></button> <button class='btn btn-default btn-rescan-all-pages'>Re-scan ALL Pages<span></span></button>";
				}
			}
			return $return;
		} else if ($id == "MinimizeRenderBlockingResources") {
			if ($condition == "benchmarked") {
				$return = "Render blocking resources are JavasScript and CSS files that must be loaded <b>before</b> your HTML can be rendered.<br/><br/>  For best possible render times, those resources should be 'deferred' to the end of the page.<br/><br/>  Accelerator does this for you. ";
			} else {
				if ($pegasaas->settings['settings']['cdn']['status'] == 1) {
					$return = "The 'Deferral of Render Blocking Resources' feature of Pegasaas Accelerator is enabled, however the scan reports that some resources are not deferred.  We recommend you first try rescanning this page.  If that does not remvoe the error, please initiate a ticket.<br><br><button class='btn btn-default btn-rescan-page'>Re-scan Page<span></span></button> <button class='btn btn-default btn-rescan-all-pages'>Re-scan ALL Pages<span></span></button>";
				} else {
					$return = "The 'Deferral of Render Blocking Resources' feature of Pegasaas Accelerator is not currently enabled.  We recommend you enable this feature to speed up the render time of your web page.  Once enabled, you can initiate a re-scan of this page.<br><br><button class='btn btn-default btn-enable-deferral-rbr'>Enable this Feature<span></span></button> <button class='btn btn-default btn-rescan-page'>Re-scan Page<span></span></button> <button class='btn btn-default btn-rescan-all-pages'>Re-scan ALL Pages<span></span></button>";
				}
			}
			return $return;
		} else if ($id == "OptimizeImages") {
			if ($condition == "benchmarked") {
				$return = "Images are often uploaded in their raw form.  Even if pre-optimized before uploading them to WordPress, WordPress often (unintentionally) add bloats to images.  In addition, many images are not sized appropriately for the region they are to be displayed in.<br/><br/>  Accelerator auto-optimzes your images for you.";
			} else {
			if ($pegasaas->settings['settings']['image_optimization']['status'] == 0) {
				$return = "It looks like you have the Image Optimization feature of Pegasaas disabled.  Enable this feature to auto-accelerate your images.";
			} else {
					$return_data		= "";
					$url_data			= "<ul>";
					$just_original_urls	= "";
					foreach ($raw_data['urlBlocks'][0]['urls'] as $url) {
						// var_dump($url);
						$just_original_urls .= $url['result']['args'][0]['value'];
						$theurl = $url['result']['args'][0]['value'];
						$theurl = str_replace("http://", "", $theurl);
						$theurl = str_replace("https://", "", $theurl);
						$theurl = str_replace($_SERVER['HTTP_HOST'], "", $theurl);
						$url_data .= "<li>".$theurl."</li>";
					}
					$url_data .= "</ul>";
					if ($pegasaas->settings['settings']['cdn']['status'] == 1 && strstr($just_original_urls, $_SERVER['HTTP_HOST'])) {
						$return .= "First, try <a href='javascript:purge_and_scan_page()'>purging your HTML page cache and then re-scanning the page</a>.  If that does not work, then";
						$return .= " try watching our video on setting widths and heights for your website images for the following images:";
						$return .= $url_data;
					} else {
						$return = "It looks like possibly the following images could have the width and height attributes set more accurately.";
						$return .= $url_data;
					}
				}
			}
			return $return;
		} else if ($id == "EnableGzipCompression") {
			return "
			Enabling server-side compression is usually the first step that should be taken to optimize the load time for your web pages.  Enabling compression allows the server to reduce the size of your web page (much like 'zipping' or 'compressing' a file) on-the-fly.  Your web browser automatically will 'uncompress' the web page, and then display it to you.<br/><br/>Using server-side compression can reduce the file-size (and transfer time) by up to 75%.<br/><br/>Accelerator automatically enables this for you.
			
			";
		} else if ($id == "LeverageBrowserCaching") {
			return "chrome";
		} else if ($id == "MinifyCss") {
			return "
			Minifying CSS can reduce the file size (and transfer time) by up to 50% for your cascasing style sheets, by stripping out comments and unnecessary white space.<br/><br/>Accelerator automatically does this for you.
			";
		} else if ($id == "MinifyJavaScript") {
			return "
			
			Minifying JavaScript can reduce the file size (and transfer time) by up to 50% for your JavaScript files, by stripping out comments and unnecessary white space.<br/><br/>Accelerator automatically does this for you.
			";
		} else if ($id == "PrioritizeVisibleContent") {
			if ($condition == "benchmarked") {
				$return = "When deferring render blocking resources, your page may display a 'Flash of Unstyled Content' (aka FOUC).  By pre-loading the 'critical path CSS' into the beginning of your HTML page, this can be avoided.<br/><br/>Accelerator automatically detects and pre-loads the critical CSS for you.";
			} else {
				if ($pegasaas->settings['settings']['inject_critical_css']['status'] == 1) {
					$return = "When deferring render blocking resources, your page may display a 'Flash of Unstyled Content' (aka FOUC).  By pre-loading the 'critical path CSS' into the beginning of your HTML page, this can be avoided.  This feature is already enabled, however.  We recommend first rebuilding the critical path CSS for this page, and then rescanning.  If that does not solve the error, please initiate a ticket.<br><br><button class='btn btn-default btn-rebuild-cpcss'>Re-Build Critical Path CSS<span></span></button>  <button class='btn btn-default btn-rescan-page'>Re-scan Page<span></span></button> ";
				} else {
					$return = "When deferring render blocking resources, your page may display a 'Flash of Unstyled Content' (aka FOUC).  By pre-loading the 'critical path CSS' into the beginning of your HTML page, this can be avoided.  You should first enablet this feature, and then re-scan the page.   If that does not solve the error, please initiate a ticket.<br><br><button class='btn btn-default btn-enable-cpcss'>Enable this Feature<span></span></button> <button class='btn btn-default btn-rescan-page'>Re-scan Page<span></span></button> ";
				}
			}
			return $return;
			//Adam: Overriden return param ???
			return "
			
			";
		} else if ($id == "metrics") {
			return "Colects all available metrics.";
		} else if ($id == "dom-size") {
			return "Browser engineers recommend pages contain fewer than ~1,500 DOM nodes. The sweet spot is a tree depth < 32 elements and fewer than 60 children/parent element. A large DOM can increase memory usage, cause longer <a href='https://developers.google.com/web/fundamentals/performance/rendering/reduce-the-scope-and-complexity-of-style-calculations' target='_blank'>style calculations</a>, and produce costly <a target='_blank' href='https://developers.google.com/speed/articles/reflow'>layout reflows</a>. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/dom-size'>Learn more</a>";

		} else if ($id == "uses-rel-preload") {
			if ($condition == "benchmarked") {
				$return = "It is recommend that you prioritize fetching resources that are currently requested later in page load. <a class='btn btn-info' href='https://developers.google.com/web/tools/lighthouse/audits/preload' target='_blank'>Learn more</a>";
			} else {
				$return = "It is recommend that you prioritize fetching resources that are currently requested later in page load. <a class='btn btn-info' href='https://developers.google.com/web/tools/lighthouse/audits/preload' target='_blank'>Learn more</a>";

			}
		} else if ($id == "unminified-javascript") {
			return "Minifying JavaScript files can reduce payload sizes and script parse time. <a class='btn btn-info' href='https://developers.google.com/speed/docs/insights/MinifyResources' target='_blank'>Learn more</a>";
		} else if ($id == "redirects") {
			return "Redirects introduce additional delays before the page can be loaded. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/redirects'>Learn more</a>";

		} else if ($id == "user-timings") {
			return "Consider instrumenting your app with the User Timing API to measure your app's real-world performance during key user experiences. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/user-timing'>Learn more</a>";

		} else if ($id == "first-meaningful-paint") {
			return "First Meaningful Paint measures when the primary content of a page is visible. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/first-meaningful-paint'>Learn more</a>";

			
		} else if ($id == "efficient-animated-content") {
			return "Large GIFs are inefficient for delivering animated content. Consider using MPEG4/WebM videos for animations and PNG/WebP for static images instead of GIF to save network bytes. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/fundamentals/performance/optimizing-content-efficiency/replace-animated-gifs-with-video/'>Learn more</a>";

		} else if ($id == "time-to-first-byte") {
			return "Time To First Byte identifies the time at which your server sends a response. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/ttfb'>Learn more</a>";

		} else if ($id == "render-blocking-resources") {
			return "Resources are blocking the first paint of your page. Consider delivering critical JS/CSS inline and deferring all non-critical JS/styles. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/blocking-resources'>Learn more</a>";

		} else if ($id == "uses-optimized-images") {
			return "Optimized images load faster and consume less cellular data. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/optimize-images'>Learn more</a>";

		} else if ($id == "uses-text-compression") {
			return "Text-based resources should be served with compression (gzip, deflate or brotli) to minimize total network bytes. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/text-compression'>Learn more</a>";

		} else if ($id == "uses-long-cache-ttl") {
			return "A long cache lifetime can speed up repeat visits to your page. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/cache-policy'>Learn more</a>";

		} else if ($id == "interactive") {
			return "Interactive marks the time at which the page is fully interactive. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/consistently-interactive'>Learn more</a>";

		} else if ($id == "font-display") {
			return "Leverage the font-display CSS feature to ensure text is user-visible while webfonts are loading. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/updates/2016/02/font-display'>Learn more</a>";

		} else if ($id == "estimated-input-latency") {
			return "The score above is an estimate of how long your app takes to respond to user input, in milliseconds, during the busiest 5s window of page load. If your latency is higher than 50 ms, users may perceive your app as laggy. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/estimated-input-latency'>Learn more</a>";

		} else if ($id == "uses-rel-preconnect") {
			return "Consider adding preconnect or dns-prefetch resource hints to establish early connections to important third-party origins. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/fundamentals/performance/resource-prioritization#preconnect'>Learn more</a>";

		} else if ($id == "bootup-time") {
			return "Consider reducing the time spent parsing, compiling, and executing JS. You may find delivering smaller JS payloads helps with this. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/bootup'>Learn more</a>";

		} else if ($id == "unminified-css") {
			return "Minifying CSS files can reduce network payload sizes. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/minify-css'>Learn more</a>";

		} else if ($id == "offscreen-images") {
			return "Consider lazy-loading offscreen and hidden images after all critical resources have finished loading to lower time to interactive. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/offscreen-images'>Learn more</a>";

		} else if ($id == "uses-responsive-images") {
			return "Serve images that are appropriately-sized to save cellular data and improve load time. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/oversized-images'>Learn more</a>";

		} else if ($id == "unused-css-rules") {
			return "Remove unused rules from stylesheets to reduce unnecessary bytes consumed by network activity. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/unused-css'>Learn more</a>";

		} else if ($id == "speed-index") {
			return "Speed Index shows how quickly the contents of a page are visibly populated. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/speed-index'>Learn more</a>";

		} else if ($id == "first-cpu-idle") {
			return "First CPU Idle marks the first time at which the page's main thread is quiet enough to handle input. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/first-interactive'>Learn more</a>";

		} else if ($id == "total-byte-weight") {
			return "Large network payloads cost users real money and are highly correlated with long load times. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/network-payloads'>Learn more</a>";

		} else if ($id == "mainthread-work-breakdown") {
			return "Consider reducing the time spent parsing, compiling and executing JS. You may find delivering smaller JS payloads helps with this.";

		} else if ($id == "first-contentful-paint") {
			return "First Contentful Paint marks the time at which the first text or image is painted. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/first-contentful-paint'>Learn more</a>";

		} else if ($id == "uses-webp-images") {
			return "Image formats like JPEG 2000, JPEG XR, and WebP often provide better compression than PNG or JPEG, which means faster downloads and less data consumption. <a class='btn btn-info' target='_blank' href='https://developers.google.com/web/tools/lighthouse/audits/webp'>Learn more</a>";

		} else if ($id == "critical-request-chains") {
			return "The Critical Request Chains below show you what resources are loaded with a high priority. Consider reducing the length of chains, reducing the download size of resources, or deferring the download of unnecessary resources to improve page load. <a class='btn btn-info' href='https://developers.google.com/web/tools/lighthouse/audits/critical-request-chains' target='_blank'>Learn more</a>";

		}

	
		
	}	

	function number_of_non_cachable_resources($urls) {
		$number_of_non_cachable_resources = 0;
		$non_cachable = array("googletagmanager", "google-analytics", "maps.google.com");
		
		//var_dump($urls);
		foreach ($urls as $url) {
		//	var_dump($url);
			if ($url['result']['args'][0]['type'] == "URL") {
				//print "yes!!"; 
				foreach ($non_cachable as $find) {
					if (strstr($url['result']['args'][0]['value'], $find)) {
						$number_of_non_cachable_resources++;
					}
				}
			}
		}
		return $number_of_non_cachable_resources;
	}	
	
	function get_rule_icon($id) {
		//Adam cleanup up logic:
		switch($id){
			case "LeverageBrowserCaching";			return "chrome";	break;
			case "MainResourceServerResponseTime";	return "database";	break;
			case "MinimizeRenderBlockingResources";	return "clock-o";	break;
			case "OptimizeImages";					return "image";		break;
			case "EnableGzipCompression";			return "compress";	break;
			case "LeverageBrowserCaching";			return "chrome";	break;
			case "MinifyCss";						return "css3";		break;
			case "MinifyJavaScript";				return "terminal";	break;
			case "PrioritizeVisibleContent";		return "eye";		break;
		}
		return $id;
	}		

	/*******************************************************************************
	 * SORTING
	 *******************************************************************************/
	function sort_page_speed_opportunities($a, $b) {
		if ($a['rule_impact'] == $b['rule_impact']) {
			return 0;
		}
		return ($a['rule_impact'] > $b['rule_impact']) ? -1 : 1;
	}
	function sort_page_speed_opportunities_v5($a, $b) {
		if ($a['rule_score'] == $b['rule_score']) {
			return 0;
		}
		return ($a['rule_score'] < $b['rule_score']) ? -1 : 1;
	}	

	function sort_site_speed_opportunities($a, $b) {
		if ($a['impact'] == $b['impact']) {
			return 0;
		}
		return ($a['impact'] > $b['impact']) ? -1 : 1;
	}	

	
	
	
	
	function sort_page_items_by_accelerated_status($a, $b) {
		if ($a->accelerated == $b->accelerated) {
			return 0;
			
		}
		
		return ($a->accelerated > $b->accelerated) ? -1 : 1;
		
	}		
	
	
	
	function get_scanned_pages() {
		return $this->get_scanned_objects("pages"); 	
	}
	
	function get_scanned_posts() {
		return $this->get_scanned_objects("posts"); 	
	}
	
	function pegasaas_fetch_pagespeed_last_scan($resource_id, $use_cache = false) {
		global $pegasaas;
	
		$post_data 					= array();
		

		$post_pagespeed_history = $this->get_pages_with_scores("pagespeed", $resource_id);

		$pagespeed_scan_record = $post_pagespeed_history->data;
			

	
		
		
		if ($pagespeed_scan_record) {
		
			$post_data = json_decode($pagespeed_scan_record, true);
			
			// condition speed-index
			$speed_index_mobile = number_format($post_data['meta']['mobile']['lab_data']['speed-index']['displayValue'], 1, '.', '');
			$speed_index_desktop = number_format($post_data['meta']['desktop']['lab_data']['speed-index']['displayValue'], 1, '.', '');
			if ($speed_index_mobile != 0.0 && $speed_index_mobile != "") {
				$post_data['meta']['mobile']['lab_data']['speed-index']['value'] = $speed_index_mobile;
				$post_data['meta']['desktop']['lab_data']['speed-index']['value'] = $speed_index_desktop;
			}

			// condition interactive
			$interactive_mobile = number_format($post_data['meta']['mobile']['lab_data']['interactive']['displayValue'], 1, '.', '');
			$interactive_desktop = number_format($post_data['meta']['desktop']['lab_data']['interactive']['displayValue'], 1, '.', '');
			if ($interactive_mobile != 0.0 && $interactive_mobile != "") {
				$post_data['meta']['mobile']['lab_data']['interactive']['value'] = $interactive_mobile;
				$post_data['meta']['desktop']['lab_data']['interactive']['value'] = $interactive_desktop;
			}
				
			// condition fmp
			$fmp_mobile = number_format($post_data['meta']['mobile']['lab_data']['first-meaningful-paint']['displayValue'], 1, '.', '');
			$fmp_desktop = number_format($post_data['meta']['desktop']['lab_data']['first-meaningful-paint']['displayValue'], 1, '.', '');
			if ($fmp_mobile != 0.0 && $fmp_mobile != "") {
				$post_data['meta']['mobile']['lab_data']['first-meaningful-paint']['value'] = $fmp_mobile;
				$post_data['meta']['desktop']['lab_data']['first-meaningful-paint']['value'] = $fmp_desktop;
			}
			
			// condition fcp
			$fcp_mobile = number_format($post_data['meta']['mobile']['lab_data']['first-contentful-paint']['displayValue'], 1, '.', '');
			$fcp_desktop = number_format($post_data['meta']['desktop']['lab_data']['first-contentful-paint']['displayValue'], 1, '.', '');
			if ($fcp_mobile != 0.0 && $fcp_mobile != "") {
				$post_data['meta']['mobile']['lab_data']['first-contentful-paint']['value'] = $fcp_mobile;
				$post_data['meta']['desktop']['lab_data']['first-contentful-paint']['value'] = $fcp_desktop;
			}			

			// condition fci
			$fci_mobile = number_format($post_data['meta']['mobile']['lab_data']['first-cpu-idle']['displayValue'], 1, '.', '');
			$fci_desktop = number_format($post_data['meta']['desktop']['lab_data']['first-cpu-idle']['displayValue'], 1, '.', '');
			if ($fci_mobile != 0.0 && $fci_mobile != "") {
				$post_data['meta']['mobile']['lab_data']['first-cpu-idle']['value'] = $fci_mobile;
				$post_data['meta']['desktop']['lab_data']['first-cpu-idle']['value'] = $fci_desktop;
			}			
			
			// condition ttfb
			$ttfb_mobile = str_replace("Root document took ", "", $post_data['meta']['mobile']['opportunities']['time-to-first-byte']['displayValue']);
			$ttfb_mobile = str_replace("ms", "", $ttfb_mobile);
			
			$ttfb_mobile = str_replace(",", "", $ttfb_mobile);
			$ttfb_mobile = number_format($ttfb_mobile, 0);
			
			$ttfb_desktop = str_replace("Root document took ", "", $post_data['meta']['desktop']['opportunities']['time-to-first-byte']['displayValue']);
			$ttfb_desktop = str_replace("ms", "", $ttfb_desktop);
			$ttfb_desktop = str_replace(",", "", $ttfb_desktop);
			$ttfb_desktop = number_format($ttfb_mobile, 0);
						if ($ttfb_mobile != 0.0 && $ttfb_mobile != "") {
				$post_data['meta']['mobile']['lab_data']['time-to-first-byte']['value'] = $ttfb_mobile;
				$post_data['meta']['desktop']['lab_data']['time-to-first-byte']['value'] = $ttfb_desktop;
			}			
			
		}
		//if ($use_cache) {
		//	$this->data_cache["pagespeed_last_scan"]["{$resource_id}"] = $post_data;
		//}
		return $post_data;

	}
	
	function pegasaas_fetch_pagespeed_benchmark_last_scan($resource_id, $use_cache = false) {
		global $pegasaas;
		
		$post_data 					= array();
		

			$pagespeed_score_requests = $this->get_pages_with_scores("pagespeed-benchmark", $resource_id);
		
			//$pagespeed_score_requests 	= $pegasaas->db->get_results("pegasaas_performance_scan", array("resource_id" => $resource_id, "scan_type" => "pagespeed-benchmark"), "time DESC", "resource_id", 1);
			//$post_pagespeed_history = $pagespeed_score_requests[0];
			$pagespeed_scan_record = $pagespeed_score_requests->data;

		
		
	

	
		
		
		if ($pagespeed_scan_record) {
		
			$post_data = json_decode($pagespeed_scan_record, true);
			
			// condition speed-index
			$speed_index_mobile = number_format($post_data['meta']['mobile']['lab_data']['speed-index']['displayValue'], 1, '.', '');
			$speed_index_desktop = number_format($post_data['meta']['desktop']['lab_data']['speed-index']['displayValue'], 1, '.', '');
			if ($speed_index_mobile != 0.0 && $speed_index_mobile != "") {
				$post_data['meta']['mobile']['lab_data']['speed-index']['value'] = $speed_index_mobile;
				$post_data['meta']['desktop']['lab_data']['speed-index']['value'] = $speed_index_desktop;
			}

			// condition interactive
			$interactive_mobile = number_format($post_data['meta']['mobile']['lab_data']['interactive']['displayValue'], 1, '.', '');
			$interactive_desktop = number_format($post_data['meta']['desktop']['lab_data']['interactive']['displayValue'], 1, '.', '');
			if ($interactive_mobile != 0.0 && $interactive_mobile != "") {
				$post_data['meta']['mobile']['lab_data']['interactive']['value'] = $interactive_mobile;
				$post_data['meta']['desktop']['lab_data']['interactive']['value'] = $interactive_desktop;
			}
				
			// condition fmp
			$fmp_mobile = number_format($post_data['meta']['mobile']['lab_data']['first-meaningful-paint']['displayValue'], 1, '.', '');
			$fmp_desktop = number_format($post_data['meta']['desktop']['lab_data']['first-meaningful-paint']['displayValue'], 1, '.', '');
			if ($fmp_mobile != 0.0 && $fmp_mobile != "") {
				$post_data['meta']['mobile']['lab_data']['first-meaningful-paint']['value'] = $fmp_mobile;
				$post_data['meta']['desktop']['lab_data']['first-meaningful-paint']['value'] = $fmp_desktop;
			}
			
			// condition fcp
			$fcp_mobile = number_format($post_data['meta']['mobile']['lab_data']['first-contentful-paint']['displayValue'], 1, '.', '');
			$fcp_desktop = number_format($post_data['meta']['desktop']['lab_data']['first-contentful-paint']['displayValue'], 1, '.', '');
			if ($fcp_mobile != 0.0 && $fcp_mobile != "") {
				$post_data['meta']['mobile']['lab_data']['first-contentful-paint']['value'] = $fcp_mobile;
				$post_data['meta']['desktop']['lab_data']['first-contentful-paint']['value'] = $fcp_desktop;
			}			

			// condition fci
			$fci_mobile = number_format($post_data['meta']['mobile']['lab_data']['first-cpu-idle']['displayValue'], 1, '.', '');
			$fci_desktop = number_format($post_data['meta']['desktop']['lab_data']['first-cpu-idle']['displayValue'], 1, '.', '');
			if ($fci_mobile != 0.0 && $fci_mobile != "") {
				$post_data['meta']['mobile']['lab_data']['first-cpu-idle']['value'] = $fci_mobile;
				$post_data['meta']['desktop']['lab_data']['first-cpu-idle']['value'] = $fci_desktop;
			}
			
			// condition ttfb
			$ttfb_mobile = str_replace("Root document took ", "", $post_data['meta']['mobile']['opportunities']['time-to-first-byte']['displayValue']);
			$ttfb_mobile = str_replace("ms", "", $ttfb_mobile);
			
			$ttfb_mobile = str_replace(",", "", $ttfb_mobile);
			$ttfb_mobile = number_format($ttfb_mobile, 0);
			
			$ttfb_desktop = str_replace("Root document took ", "", $post_data['meta']['desktop']['opportunities']['time-to-first-byte']['displayValue']);
			$ttfb_desktop = str_replace("ms", "", $ttfb_desktop);
			$ttfb_desktop = str_replace(",", "", $ttfb_desktop);
			$ttfb_desktop = number_format($ttfb_mobile, 0);

			
		//	$ttfb_desktop = number_format($post_data['meta']['desktop']['opportunities']['time-to-first-byte']['displayValue'], 1, '.', '');
			if ($ttfb_mobile != 0.0 && $ttfb_mobile != "") {
				$post_data['meta']['mobile']['lab_data']['time-to-first-byte']['value'] = $ttfb_mobile;
				$post_data['meta']['desktop']['lab_data']['time-to-first-byte']['value'] = $ttfb_desktop;
			}			
		}
		
		

		
		return $post_data;

	}	
	

	function pegasaas_check_queued_pagespeed_benchmark_score_requests() {
		global $pegasaas;
		
		
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			$pagespeed_score_requests_results = $pegasaas->db->get_results("pegasaas_api_request", array("request_type" => "pagespeed-benchmark"));
			$pagespeed_score_requests = array();
			foreach ($pagespeed_score_requests_results as $request_record) {
				$resource_id = $request_record->resource_id;
				$pagespeed_score_requests["$resource_id"] = json_decode($request_record->data, true);
			}

			$pending_requests = $_POST['pending_requests'];

			$completed_requests = array();
			if (is_array($pending_requests)) {
				foreach ($pending_requests as $resource_id) {
					if (!array_key_exists($resource_id, $pagespeed_score_requests)) {
						$post_pagespeed = $this->pegasaas_fetch_pagespeed_benchmark_last_scan($resource_id);

						
						$completed_requests["$resource_id"]['mobile_score']		= $post_pagespeed['mobile_score'];
						$completed_requests["$resource_id"]['mobile_ttfb']		= $post_pagespeed['meta']['mobile']['lab_data']['time-to-first-byte']['value'];
						$completed_requests["$resource_id"]['mobile_fcp']		= $post_pagespeed['meta']['mobile']['lab_data']['first-contentful-paint']['value'];
						$completed_requests["$resource_id"]['mobile_fmp']		= $post_pagespeed['meta']['mobile']['lab_data']['first-meaningful-paint']['value'];
						$completed_requests["$resource_id"]['mobile_si']		= $post_pagespeed['meta']['mobile']['lab_data']['speed-index']['value'];
						$completed_requests["$resource_id"]['mobile_fci']		= $post_pagespeed['meta']['mobile']['lab_data']['first-cpu-idle']['value'];
						$completed_requests["$resource_id"]['mobile_tti']		= $post_pagespeed['meta']['mobile']['lab_data']['interactive']['value'];
						
						$completed_requests["$resource_id"]['desktop_score']	= $post_pagespeed['score'];
						$completed_requests["$resource_id"]['desktop_ttfb']		= $post_pagespeed['meta']['desktop']['lab_data']['time-to-first-byte']['value'];
						$completed_requests["$resource_id"]['desktop_fcp']		= $post_pagespeed['meta']['desktop']['lab_data']['first-contentful-paint']['value'];
						$completed_requests["$resource_id"]['desktop_fmp']		= $post_pagespeed['meta']['desktop']['lab_data']['first-meaningful-paint']['value'];
						$completed_requests["$resource_id"]['desktop_si']		= $post_pagespeed['meta']['desktop']['lab_data']['speed-index']['value'];
						$completed_requests["$resource_id"]['desktop_fci']		= $post_pagespeed['meta']['desktop']['lab_data']['first-cpu-idle']['value'];
						$completed_requests["$resource_id"]['desktop_tti']		= $post_pagespeed['meta']['desktop']['lab_data']['interactive']['value'];						
					}
				}
			}
			$completed_requests["#summary#"]["total_pending_requests"] = sizeof($pagespeed_score_requests);
			print json_encode($completed_requests);
		} else {
			print json_encode(array("status" => -1));
		}		
	 	wp_die();			
		
	 	wp_die();		
	}
	
	function process_pagespeed_score_request($resource_id, $nonce, $data) {
		global $pegasaas; 
		$debug = false;
		
		
		$valid_request = $pegasaas->db->has_record("pegasaas_api_request", array("resource_id" => $resource_id, "nonce" => $nonce, "request_type" => "pagespeed"));

		if ($valid_request) { 
			
			$request_record  = $pegasaas->db->get_single_record("pegasaas_api_request", array("resource_id" => $resource_id, "nonce" => $nonce, "request_type" => "pagespeed"));
			
			$pegasaas->utils->log("Processing PageSpeed Scores for $resource_id with Nonce $nonce", "process_pagespeed_scans");
			$pegasaas->db->delete("pegasaas_api_request", array("resource_id" => $resource_id, "request_type" => "pagespeed"));

			
							
			// does the data contain a bad score due to deferral of render blocking resources or prioritization of visible content?
			// if yes, then do not store data, and instead queue cpcss for this page
			// by not storing, but deleting the request and queing cpcss for this page, the request for further gpsi data will not happen until the cpcss
			// has been completed
			$store_data = true;
			
			// if this is not a rescan, then we should check the score against a benchmark
			if ($request_record->advisory != "is_rescan") {
			
				$benchmark_data = $this->pegasaas_fetch_pagespeed_benchmark_last_scan($resource_id);
		
				if (is_array($benchmark_data)) {
					
					
					$score 			= $data['desktop']['performance']['score'] * 100;
					$mobile_score 	= $data['mobile']['performance']['score'] * 100;
	
					
					if ($benchmark_data['score'] > $score || $benchmark_data['mobile_score'] > $mobile_score) {
						$store_data = false;
						
						//  re-request the score and tag on "is_rescan"
						$this->request_pagespeed_score($resource_id, $is_rescan = true, $die = false);
					}
				}
				
			}
			//print "done: {$store_data}";
			//exit;
			if (false) {

				
				if ($pegasaas->settings['settings']['inject_critical_css']['status'] > 0 && $pegasaas->settings['settings']['defer_render_blocking_css']['status'] > 0) {
				   	$pegasaas->utils->log("Possible cpcss issue for {$resource_id}, SCORE NOT STORED and critical path css about to be requested", "process_pagespeed_scans");
					$url 		= $resource_id;
					$post_id 	= url_to_postid($url);
					if ($debug) {
						print "<pre class='admin'>post_id = $post_id for url $url</pre>";
					}
					$post 		= $pegasaas->utils->get_post_object($url);;
					
					if ($post->slug == "") {
						$post->slug = $resource_id;
					}
					if ($post->ID != "") {
						// first check to make sure that the post type critical path css exists, if not, then build it
						// this should rarely be the case, as the cpcss should be asserted prior to the scan being requested, however there could be
						// a situation where the request is queued, and then the cpcss is cleared
						if ($post->ID == get_option("page_on_front")) {
							$post_type = "home_page"; 
							$post_type_url = $pegasaas->get_home_url();
						
						} else {
							
							$post_type = get_post_type($post->ID);
							$post_type_obj = $pegasaas->utils->get_post_type_object($post_type);
				
							$post_type_url = get_permalink( $post_type_obj->ID );
						}
			
						$critical_css 	= $pegasaas->utils->get_object_meta("post_type__".$post_type, "critical_css");
	
						if (is_array($critical_css) && array_key_exists("css", $critical_css) && strlen($critical_css['css']) > 0) {
							$post_type_css_exists = true;
						}

						if ($post->is_category) {
							$pegasaas->request_critical_css("", $post, $resource_id, "", "request_gpsi_score");

						} else if (!$post_type_css_exists) {
							$store_data = false;
							$pegasaas->utils->log("Post Type CPCSS for $post_type about to be requested", "process_pagespeed_scans");

							$pegasaas->request_critical_css("", "", $post_type_url, $post_type);
						} else {
						
							// otherwise, build the page level cpcss
							$critical_css = $pegasaas->utils->get_object_meta($resource_id, 'critical_css');
		
							if (is_array($critical_css) && array_key_exists("css", $critical_css) && strlen($critical_css['css']) > 0) {
								$page_level_css_exists = true;
							}
		
							if (is_array($critical_css) && array_key_exists("built", $critical_css)) {
								$page_level_build_date = $critical_css['built']; 
							}
		
							if (!$page_level_css_exists) {		
								$pegasaas->utils->log("Page level CPCSS for $url about to be requested");
								$pegasaas->request_critical_css("", $post, $resource_id, "", "request_gpsi_score");
								$store_data = false;
							} else {
								$pegasaas->utils->log("Page level CPCSS existing -- will store score as the CPCSS may be inadequate.", "process_pagespeed_scans");
							}
						}
					} else {
						$pegasaas->utils->log("Could not identify post id for $url -- page level CPCSS not requested", "process_pagespeed_scans");
					}
				
					
				} else {
					$pegasaas->utils->log("Some visual content issues, but inject_css or defer_render_blocking_css are disabled.", "process_pagespeed_scans");

					
				}
			} else if (false) { 
				/*
			} else if ($data['desktop']["formattedResults"]["ruleResults"]["OptimizeImages"]['ruleImpact'] > 0 || 
			   $data['mobile']["formattedResults"]["ruleResults"]["OptimizeImages"]['ruleImpact'] > 0) {
			   */
				
					if ($pegasaas->settings['settings']['auto_size_images']['status'] > 0) {
				   	$pegasaas->utils->log("Possible image data issue for {$resource_id}, SCORE NOT STORED and image data about to be requested", "process_pagespeed_scans");
					$url 		= $resource_id;
					$post_id 	= url_to_postid($url);
					if ($debug) {
						print "<pre class='admin'>post_id = $post_id for url $url</pre>";
					}
					$post 		= $pegasaas->utils->get_post_object($url);;
					
					if ($post->slug == "") {
						$post->slug = $resource_id;
					}
					if ($post->ID != "") {
						// first check to make sure that the post type critical path css exists, if not, then build it
						// this should rarely be the case, as the cpcss should be asserted prior to the scan being requested, however there could be
						// a situation where the request is queued, and then the cpcss is cleared
						if ($post->ID == get_option("page_on_front")) {
							$post_type = "home_page"; 
							$post_type_url = $pegasaas->get_home_url();
						
						} else {
							
							$post_type = get_post_type($post->ID);
							$post_type_obj = $pegasaas->utils->get_post_type_object($post_type);
				
							$post_type_url = get_permalink( $post_type_obj->ID );
						}
			
						$critical_css 	= $pegasaas->utils->get_object_meta("post_type__".$post_type, "image_data");
	
						if (is_array($critical_css) && array_key_exists("image_data", $critical_css) && strlen($critical_css['image_data']) > 0) {
							$post_type_css_exists = true;
						}

						if ($post->is_category) {
							$pegasaas->request_image_data("", $post, $resource_id, "", "request_gpsi_score");

						} else if (!$post_type_css_exists) {
							$store_data = false;
							$pegasaas->utils->log("Post Type Image Data for $post_type about to be requested");

							$pegasaas->request_image_data("", "", $post_type_url, $post_type);
						} else {
						
							// otherwise, build the page level cpcss
							$critical_css = $pegasaas->utils->get_object_meta($resource_id, 'image_data');
		
							if (is_array($critical_css) && array_key_exists("image_data", $critical_css) && strlen($critical_css['image_data']) > 0) {
								$page_level_css_exists = true;
							}
		
							if (is_array($critical_css) && array_key_exists("built", $critical_css)) {
								$page_level_build_date = $critical_css['built']; 
							}
		
							if (!$page_level_css_exists) {		
								$pegasaas->utils->log("Page level Image Data for $url about to be requested");
								$pegasaas->request_image_data("", $post, $resource_id, "", "request_gpsi_score");
								$store_data = false;
							} else {
								$pegasaas->utils->log("Page level Image Data existing -- will store score as the Image Data may be inadequate.", "process_pagespeed_scans");
							}
						}
					} else {
						$pegasaas->utils->log("Could not identify post id for $url -- page level Image Data not requested", "process_pagespeed_scans");
					}
				
					
				} else {
					$pegasaas->utils->log("Some visual image optimization issues, but auto_size_images is disabled.", "process_pagespeed_scans");

					
				}
				
				
				
				
			}  else {
				$pegasaas->utils->log("No cpcss issues for {$resource_id}", "process_pagespeed_scans");
	
				
			}

			
			// store data
			if ($store_data) {
				$time = time();
				//$post_pagespeed_history = $pegasaas->utils->get_object_meta($resource_id, "accelerator_pagespeed_history");
				$post_pagespeed_history = array(); // no longer retain the speed data
				if ($data['version'] == 5) {
					$score 			= $data['desktop']['performance']['score'] * 100;
					$mobile_score 	= $data['mobile']['performance']['score'] * 100;
					
	
				} else {
					$score 			= $data['desktop']['ruleGroups']['SPEED']['score'];
					$mobile_score 	= $data['mobile']['ruleGroups']['SPEED']['score'];
	
				}
				
				
					$record_data = array( "when" => $time, 
										"score" => $score, 
										"mobile_score" => $mobile_score, 
										"version" => $data['version'],
										"meta" => $data);
					//var_dump($record_data);
					//var_dump($resource_id);
					$pegasaas->db->delete("pegasaas_performance_scan", array("scan_type" => "pagespeed", 
																			 "resource_id" => $resource_id));				
					$insert_id = $pegasaas->db->add_record("pegasaas_performance_scan", array("time" => date("Y-m-d H:i:s", time()), 
																				 "scan_type" => "pagespeed", 
																				 "resource_id" => $resource_id, 
																				 "data" => json_encode($record_data)));
				
				// update global index (so that we can easily iterate through scores for a summary, as well as quickly wipe out all scores)
				$pages_with_scores = get_option("pegasaas_accelerator_pagespeed_scores", array());
				$pages_with_scores["$resource_id"] = array("mobile" => $mobile_score, "desktop" => $score);
				update_option("pegasaas_accelerator_pagespeed_scores", $pages_with_scores);				
			} 
			
			
				
			$success = true;
				
		// invalid nonce returned
		} else {
			$success = false; 
			$pegasaas->utils->log("No -- have PageSpeed Scores for $resource_id with Nonce $nonce");

			$pegasaas->utils->log("Existing Keys: ".implode(",", array_keys($pagespeed_score_requests)));
			if (is_array($pagespeed_score_requests[$resource_id])) {
				$pegasaas->utils->log("Existing Keys[{$resource_id}]: ".implode(",", array_keys($pagespeed_score_requests[$resource_id])));
			} else {
								$pegasaas->utils->log("Existing Keys[{$resource_id}]: none");

			}
			
		
		}	
		
		$pegasaas->utils->release_semaphore("pegasaas_process_pagespeed_score_request");
		
		return $success;
	}
	
	
		
		
		
	function pegasaas_process_pagespeed_score_request() {
		global $pegasaas;
		
		$pegasaas->utils->log("----- pegasaas_process_pagespeed_score_request: BEGIN -----", "process_pagespeed_scans");

		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			
			
			$data = json_decode(stripslashes($_POST['data']), true);
		
			$resource_id 	= $_GET['wp_rid'];		
			if ($resource_id == "" && $_POST['wp_rid'] != "") {
				$resource_id = urldecode($_POST['wp_rid']);
			}	
			
			$nonce 			= $_GET['wp_n'];	
			if ($nonce == "" && $_POST['wp_n'] != "") {
				$nonce = urldecode($_POST['wp_n']);
			}	
			$pegasaas->utils->log("About To Process with $resource_id / $nonce", "process_pagespeed_scans");

			$success = $this->process_pagespeed_score_request($resource_id, $nonce, $data);
			
			print $success ? 1 : 0; // either a 1 or 0
			
		} else {
			print -1;
		}		
		$pegasaas->utils->log("----- pegasaas_process_pagespeed_score_request: END-----", "process_pagespeed_scans");
	 	wp_die();		
	}

	function pegasaas_process_pagespeed_benchmark_score_request() {
		global $pegasaas;
		
	
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			//if ($pegasaas->utils->semaphore("pegasaas_process_pagespeed_benchmark_score_request")) {
				$data = json_decode(stripslashes($_POST['data']), true);

				$resource_id 	= $_GET['wp_rid'];		
				if ($resource_id == "" && $_POST['wp_rid'] != "") {
					$resource_id = urldecode($_POST['wp_rid']);
				}	
				
				$nonce 			= $_GET['wp_n'];	
				if ($nonce == "" && $_POST['wp_n'] != "") {
					$nonce = urldecode($_POST['wp_n']);
				}	
				
				$success = $this->process_pagespeed_benchmark_score_request($resource_id, $nonce, $data);
				
				
				print $success ? 1 : 0;
				
				
		//	} else {
			//	print -2;
			//}
		} else {
			print -1;
		}		
	 	wp_die();		
	}	


	function process_pagespeed_benchmark_score_request($resource_id, $nonce, $data) {
		global $pegasaas;
		

				$pegasaas->utils->log("Processing Benchmark GPSI score for {$resource_id} / {$nonce}");
 
				$valid_request = $pegasaas->db->has_record("pegasaas_api_request", array("resource_id" => $resource_id, "nonce" => $nonce, "request_type" => "pagespeed-benchmark"));
				
				if ($valid_request) { 
					$pegasaas->utils->log("Processing Benchmark GPSI score {$resource_id} / {$nonce} / YES");
					$pegasaas->db->delete("pegasaas_api_request", array("resource_id" => $resource_id, "request_type" => "pagespeed-benchmark"));
								
					// store data
					$time = time();
					 
					if ($data['version'] == 5) {
						$score 			= $data['desktop']['performance']['score'] * 100;
						$mobile_score 	= $data['mobile']['performance']['score'] * 100;
					
					} else {
						$score 			= $data['desktop']['ruleGroups']['SPEED']['score'];
						$mobile_score 	= $data['mobile']['ruleGroups']['SPEED']['score'];
					}
					
					
					$record_data = array( "when" => $time, 
										"score" => $score, 
										"mobile_score" => $mobile_score, 
										"version" => $data['version'],
										"meta" => $data);

					$pegasaas->db->delete("pegasaas_performance_scan", array("scan_type" => "pagespeed-benchmark", 
																			 "resource_id" => $resource_id));		
					$insert_id = $pegasaas->db->add_record("pegasaas_performance_scan", array("time" => date("Y-m-d H:i:s", time()), 
																				 "scan_type" => "pagespeed-benchmark", 
																				 "resource_id" => $resource_id, 
																				 "data" => json_encode($record_data)));
					 			
					$success = true;
					
				// invalid nonce returned
				} else {
					$pegasaas->utils->log("Processing Benchmark GPSI score {$resource_id} / {$nonce} / NO MATCHING RECORD");

				
					// make sure to clear any pagespeed request that may have been accidentally de-coupled
					//unset($pagespeed_score_requests["{$resource_id}"]);<br>
					$success = false;

					
				}

		
		return $success;
	}


/*Where adam left off*/



	function get_site_pages_accelerated_data() {
		global $pegasaas;
				
		$pages_accelerated = array(
			"accelerated" => 0,
			"pages_in_site" => 0,
			"pending" => 0,
			"not_accelerated" => 0,
		);
		
		
		
		$pages_and_posts = $pegasaas->utils->get_all_pages_and_posts();
		
		$pages_accelerated['pages_in_site'] = count($pages_and_posts);
		
		foreach ($pages_and_posts as $post) {
			//var_dump($post);
			//$resource_id = $pegasaas->utils->get_object_id($post->ID);
			$resource_id = $post->slug;

			
			$page_level_settings = $pegasaas->utils->get_object_meta($resource_id, "accelerator_overrides", true);
		//	print "resource id: $resource_id <br>";

    				
			
			if ($page_level_settings['accelerated'] == "1") {
				//print "yup accelerated: ".$resource_id;
				if ($pegasaas->settings['settings']['page_caching']['status'] > 0) {
					$cache_exists = PegasaasAccelerator::$cache_map["{$post->slug}"] != "" && PegasaasAccelerator::$cache_map["{$post->slug}"] != NULL;
					
					if ($cache_exists) {
						$pages_accelerated['accelerated']++;
					} else {
						$pages_accelerated['pending']++;
					}
				} else {
					$pages_accelerated['accelerated']++;
				}
				
				
			} else {
				$pages_accelerated["not_accelerated"] ++;
			}
		}
				
		return $pages_accelerated;
		
	}
	
	function get_pages_with_scores($type, $resource_id = "") { 
		global $pegasaas;
 
		
		
		if ($this->data_cache["pegasaas_performance_scan_{$type}"]) {
			
			$pages_with_scores = $this->data_cache["pegasaas_performance_scan_{$type}"];	
		} else { 
			if (sizeof($this->data_cache) == 0) {
				$memory_limit = $pegasaas->utils->get_memory_limit();
				
				
				$memory_usage = memory_get_usage();
				
				$memory_remaining = $memory_limit - $memory_usage;
			
				$safe_memory = $memory_remaining * .75; // 75%
				$size_of_typical_scan = 55000 * 2; // scan + benchmark
				if ($this->maximum_scans_to_store == "") {
					$this->maximum_scans_to_store = floor($safe_memory / $size_of_typical_scan);
				}
			}
			if ($this->maximum_scans_to_store < 1) {
				$maximum_scans_to_store = 1;
			}
			

			$pages_with_scores = array();
			$pages = $pegasaas->db->get_results("pegasaas_performance_scan", array("scan_type" => $type), "time DESC", "", $this->maximum_scans_to_store);
			foreach ($pages as $page) {
				$r_id = $page->resource_id;
				if (!array_key_exists($r_id, $pages_with_scores)) {
					$pages_with_scores["$r_id"] = $page;
				}
			}
			
			
			$this->data_cache["pegasaas_performance_scan_{$type}"] = $pages_with_scores;
			
			
			
		}

		
		if ($resource_id != "") {

			return $pages_with_scores["{$resource_id}"];
		}
		
		
		return $pages_with_scores;
	}
	
	function get_site_performance_metrics() {
		global $pegasaas;
		
		// first attempt to see if there is an object in the class
		if (isset($this->performance_data)) {
			if ($debug) { $pegasaas->utils->console_log("Have Existing CLASS Score Data"); }
			return $this->performance_data;
		
		}		
		$performance_data_temp = array(
			"time-to-first-byte"		=> array("title" => "Time To First Byte", 		"unit" => "ms", "abbr" => "TTFB", 	"value" => 0, "before" => 0, "change" => 0, "description" => "TTFB measures the duration from the user or client making an HTTP request to the first byte of the page being received by the client's browser."),
			"first-contentful-paint"   	=> array("title" => "First Contentful Paint", 	"unit" => "s",	"abbr" => "FCP", 	"value" => 0, "before" => 0, "change" => 0, "description" => "FCP is triggered when any content is painted -- this could be text, an image, or canvas render.  The time of the FCP is reduced by injecting critical CSS into the page, and deferring render blocking resources."),
			"first-meaningful-paint"	=> array("title" => "First Meaningful Paint", 	"unit" => "s",	"abbr" => "FMP", 	"value" => 0, "before" => 0, "change" => 0, "description" => "First Meaningful Paint is the paint after which the largest above-the-fold layout change has happened.  FMP is reduced by injecting critical CSS into the page, and deferring render blocking resources."),
			"first-cpu-idle" 			=> array("title" => "First CPU Idle", 			"unit" => "s",	"abbr" => "FCI", 	"value" => 0, "before" => 0, "change" => 0, "description" => "First CPU Idle is a metrict that measures when a page is minimally interactive.  The FCI time is shortened by reducing the number of resources loaded, Javascript executed, and styles rendered."),
			"speed-index"				=> array("title" => "Speed Index", 				"unit" => "s",	"abbr" => "SI", 	"value" => 0, "before" => 0, "change" => 0, "description" => "Speed Index is a metric that shows you how quickly the contents of the page are visibly populated.  Speed Index can be impacted by the size of the DOM and how much of the page is rendered with JavaScript."),
			"interactive"				=> array("title" => "Time To Interactive", 		"unit" => "s",	"abbr" => "TTI", 	"value" => 0, "before" => 0, "change" => 0, "description" => "TTI is a metric that measures how long it takes a page to become interactive, where interactive is identified as the point where the page has displayed useful content and the page responds to user interactions within 50 milliseconds.  This is impacted negatively by heavy work done by JavaScript."),
			);

		$performance_data['mobile'] 	= $performance_data_temp;
		$performance_data['desktop'] 	= $performance_data_temp;
		
			
		
		
		//$pages_with_scores				= get_option("pegasaas_accelerator_pagespeed_scores", array());
		$pages_with_scores 	= $this->get_pages_with_scores("pagespeed");

		
		foreach ($pages_with_scores as $scan_record) {
			
			
			$resource_id = $scan_record->resource_id;
			
			$page_score_details = json_decode($scan_record->data, true);
			

			$benchmark_score_details = $this->pegasaas_fetch_pagespeed_benchmark_last_scan($resource_id, true);

			if ($page_score_details == NULL || $benchmark_score_details == NULL ) {
				continue;
			}

			if (!array_key_exists('lab_data', $page_score_details['meta']['mobile']) || !array_key_exists('lab_data', $benchmark_score_details['meta']['mobile'])) {
				continue;

			}
			$count++;
			
			foreach ($performance_data['mobile'] as $index => $obj) {
				
				
				if ($index == "time-to-first-byte") {
					$data = $page_score_details['meta']['mobile']['opportunities']['time-to-first-byte']['displayValue'];
					$data = str_replace("Root document took ", "", $data);
					$data = str_replace(" ms", "", $data);
					$data = str_replace(",", "", $data);
					if ($data == "") { $data = 0; } 
					$performance_data['mobile']["{$index}"]["value"] += $data;

					$data = $page_score_details['meta']['desktop']['opportunities']['time-to-first-byte']['displayValue'];
					$data = str_replace("Root document took ", "", $data);
					$data = str_replace(" ms", "", $data);
					$data = str_replace(",", "", $data);
					if ($data == "") { $data = 0; } 
					$performance_data['desktop']["{$index}"]["value"] += $data;

					$data = $benchmark_score_details['meta']['mobile']['opportunities']['time-to-first-byte']['displayValue'];
					$data = str_replace("Root document took ", "", $data);
					$data = str_replace(" ms", "", $data);
					$data = str_replace(",", "", $data);
					if ($data == "") { $data = 0; } 
					$performance_data['mobile']["{$index}"]["before"] += $data;

					$data = $benchmark_score_details['meta']['desktop']['opportunities']['time-to-first-byte']['displayValue'];
					$data = str_replace("Root document took ", "", $data);
					$data = str_replace(" ms", "", $data);
					$data = str_replace(",", "", $data);
					if ($data == "") { $data = 0; } 
					$performance_data['desktop']["{$index}"]["before"] += $data;
					
				} else {
					// current value mobile
					$data = $page_score_details['meta']['mobile']['lab_data']["{$index}"]['displayValue'];
					$data = str_replace(" s", "", $data);
					if ($data == "") { $data = 0; } 
					$performance_data['mobile']["{$index}"]["value"] += $data;

					// current value desktop
					$data = $page_score_details['meta']['desktop']['lab_data']["{$index}"]['displayValue'];
					$data = str_replace(" s", "", $data);
					if ($data == "") { $data = 0; } 
					$performance_data['desktop']["{$index}"]["value"] += $data;

					// benchmark value mobile
					$data = $benchmark_score_details['meta']['mobile']['lab_data']["{$index}"]['displayValue'];
					$data = str_replace(" s", "", $data);
					if ($data == "") { $data = 0; } 
					$performance_data['mobile']["{$index}"]["before"] += $data;
					
					// benchmark value desktop
					$data = $benchmark_score_details['meta']['desktop']['lab_data']["{$index}"]['displayValue'];
					$data = str_replace(" s", "", $data);
					if ($data == "") { $data = 0; } 
					$performance_data['desktop']["{$index}"]["before"] += $data;
				
				}
			}
			
		}	
		
		
	
		$performance_metrics['time-to-first-byte'] 		= array("fast" => 200, "slow" => 350);
		$performance_metrics['first-contentful-paint'] 	= array("fast" => 2.35, "slow" => 4.0);
		$performance_metrics['first-meaningful-paint'] 	= array("fast" => 2.35, "slow" => 4.0);
		$performance_metrics['speed-index'] 			= array("fast" => 3.6, "slow" => 6.5);
		$performance_metrics['interactive'] 			= array("fast" => 3.8, "slow" => 7.3);
		$performance_metrics['first-cpu-idle'] 			= array("fast" => 3.4, "slow" => 5.8);
		
		
		foreach ($performance_data['mobile'] as $index => $obj) {
			$precision = 1;
			if ($index == "time-to-first-byte") {
				$precision = 0;
			} 
			$performance_data['metrics']["{$index}"] = $performance_metrics["$index"];
			// settle the averages current values
			$performance_data['mobile']["{$index}"]["value"] = number_format($performance_data['mobile']["{$index}"]["value"]/$count, $precision, '.', '');
			$performance_data['desktop']["{$index}"]["value"] = number_format($performance_data['desktop']["{$index}"]["value"]/$count, $precision, '.', '');

			// settle the averages unaccelerated values
			$performance_data['mobile']["{$index}"]["before"] = number_format($performance_data['mobile']["{$index}"]["before"]/$count, $precision, '.', '');
			$performance_data['desktop']["{$index}"]["before"] = number_format($performance_data['desktop']["{$index}"]["before"]/$count, $precision, '.', '');

			// set the change values
			$performance_data['mobile']["{$index}"]['change'] = number_format($performance_data['mobile']["{$index}"]["value"] - $performance_data['mobile']["{$index}"]["before"], $precision, '.', '');
			$performance_data['desktop']["{$index}"]['change'] = number_format($performance_data['desktop']["{$index}"]["value"] - $performance_data['desktop']["{$index}"]["before"], $precision, '.', '');
			
			// evaluate rating mobile
			if ($performance_data['mobile']["{$index}"]["value"] <= $performance_metrics["{$index}"]["fast"]) {
				$performance_data['mobile']["{$index}"]["rating"] = "fast";
			} else if ($performance_data['mobile']["{$index}"]["value"] <= $performance_metrics["{$index}"]["slow"]) {
				$performance_data['mobile']["{$index}"]["rating"] = "average";
			} else {
				$performance_data['mobile']["{$index}"]["rating"] = "slow";
			}

			// evaluate rating desktop
			if ($performance_data['desktop']["{$index}"]["value"] <= $performance_metrics["{$index}"]["fast"]) {
				$performance_data['desktop']["{$index}"]["rating"] = "fast";
			} else if ($performance_data['desktop']["{$index}"]["value"] <= $performance_metrics["{$index}"]["slow"]) {
				$performance_data['desktop']["{$index}"]["rating"] = "average";
			} else {
				$performance_data['desktop']["{$index}"]["rating"] = "slow";
			}			
		}
	

		
		$this->performance_data = $performance_data;
			
		
		return $performance_data;
	}

	

	function get_site_score() {
		global $pegasaas;
		$debug = false;
		$debug_rebuild = true;
		
			
		$five_minutes = 60 * 5;
		
		// first attempt to see if there is an object in the class
		if (isset($this->score_data)) {
			if ($debug) { $pegasaas->utils->console_log("Have Existing CLASS Score Data"); }
			return $this->score_data;
		
		} else if ($debug && $debug_rebuild) {
			// skip the next elseif
		} else if (false && isset($_COOKIE['pegasaas_score_data'])) {
			$pegasaas_score_data = json_decode(stripslashes($_COOKIE['pegasaas_score_data']), true);
			
			
			if ($debug) { $pegasaas->utils->console_log("Maybe Have Existing COOKIE Score Data"); }
			
			// check to see if score data date is fresh, and if so, apply it to the class data and return
			$last_updated = (isset($pegasaas_score_data['last_updated']) ? $pegasaas_score_data['last_updated'] : 0);
			if ($last_updated > time() - $five_minutes) {
				if ($debug) { $pegasaas->utils->console_log("YES Have Existing COOKIE Score Data"); }

				$this->score_data = $pegasaas_score_data['data'];
				return $this->score_data;
			}
		} else {
		
			if ($debug) { $pegasaas->utils->console_log("Score Data Does Not Yet Exist"); }

		}
		
		
		$score_data = array(
			"score"			=> 0,
			"desktop_score" => 0,
			"mobile_score"	=> 0,
			"scanned_urls"	=> 0,
			"total_urls"	=> 0,
			"opportunities" => array()
		);
		
		
		
		$pages_with_scores = $this->get_pages_with_scores("pagespeed");
		
		
		 
		//$pages_with_scores 	= $pegasaas->db->get_results("pegasaas_performance_scan", array("scan_type" => "pagespeed"), "time DESC", "resource_id", "50");
		
		
		$total_scores		= 0;
		$mobile_scores		= 0;
		if ($debug) {
			print "<pre class='admin'>";
		}
		$count = 0;
		$modified_pages_with_scores = false;
		//foreach ($pages_with_scores as $resource_id => $score) {
		foreach ($pages_with_scores as $scan_record) {
		//	var_dump($scan_record);
			$resource_id = $scan_record->resource_id;
			$count++;
			
			//$page_score_details = $this->pegasaas_fetch_pagespeed_last_scan($resource_id, true);
			$page_score_details = json_decode($scan_record->data, true);
			//print "yes $resource_id {$page_score_details['score']}<br>";
			//$this->data_cache["pagespeed_last_scan"]["{$resource_id}"] = $page_score_details;
			
			
			//var_dump($page_score_details['meta']['mobile']['opportunities']['total-byte-weight']['details']['items']);
			//print "</pre>";
			if (!isset($score_data['analytics_detected'])) {
				$score_data['analytics_detected'] = array();
				$score_data['adnetworks_detected'] = array();
			}
			$score_data['analytics_detected']  = array_merge($score_data['analytics_detected'], $this->get_analytics_loaded($page_score_details['meta']['mobile']['opportunities']['total-byte-weight']['details']['items']));
			$score_data['adnetworks_detected'] = array_merge($score_data['adnetworks_detected'], $this->get_adnetwork_loaded($page_score_details['meta']['mobile']['opportunities']['total-byte-weight']['details']['items']));

		
			if ($page_score_details['score'] == 0 && isset($page_score_details['meta']['desktop']['error'])) {
				
			} else {
				$score_data['score'] 			+= $page_score_details['score'];
				$score_data['desktop_score'] 	+= $page_score_details['score'];
				$total_scores++;
				$desktop_scores++;
			}
			
			
			
			
			
			if ($page_score_details['score'] == 0 && isset($page_score_details['meta']['desktop']['error'])) {
				
			} else {
				$score_data['score']		+= $page_score_details['mobile_score'];
				$score_data['mobile_score'] += $page_score_details['mobile_score'];
				$total_scores++;

				$mobile_scores++;
			}
			
			$score_data['scanned_urls']++;		

			/*
			$page_opportunitites = $this->get_page_speed_opportunities($resource_id);
			
				foreach ($page_opportunitites as $rule) {
					
						$rule_id 			= (isset($rule['rule'])				?$rule['rule']				:"unknown");
						$rule_name 			= (isset($rule['rule_name'])		?$rule['rule_name']			:"unknown");
						$rule_description 	= (isset($rule['rule_description'])	?$rule['rule_description']	:"");
						$rule_impact 		= (isset($rule['rule_impact'])		?$rule['rule_impact']		:0);

						$score_data['opportunities']["{$rule_id}"] = array(
							"description" 	=> $rule_description, 
							"name" 			=> $rule_name, 
							"icon" 			=> (isset($rule['rule_icon'])		?$rule['rule_icon']		:""),
							"impact" 		=> (isset($score_data["opportunities"]["{$rule_id}"]["impact"])?$score_data["opportunities"]["{$rule_id}"]["impact"]:0) + $rule_impact
						);
				}
			*/
			
			
			
		}
		
		//if ($modified_pages_with_scores) {
		//	update_option("pegasaas_accelerator_pagespeed_scores", $pages_with_scores);
		//}
		
		if ($debug) {
			print "</pre>";
		}
		
		$all_pages_and_posts = $pegasaas->utils->get_all_pages_and_posts();
		
		$score_data['total_urls'] = count($all_pages_and_posts);
		
		if ($score_data['score'] > 0 && $total_scores>0) {		//Adam: To Prevent a divide by zero error
			$average_score 	= $score_data['score']/$total_scores;
			$decimal_places = 0;
			
			if ($average_score > 95 && $average_score < 100) {
				$decimal_places = 1;
			}
			
			$score_data['score'] = number_format($average_score, $decimal_places, '.', ',');
			
			$average_score 	= $score_data['desktop_score']/$desktop_scores;
			$decimal_places = 0;
			
			if ($average_score > 95 && $average_score < 100) {
				$decimal_places = 1;
			}
			
			$score_data['desktop_score'] = number_format($average_score, $decimal_places, '.', ',');

			if ($score_data['mobile_score'] > 0) {
				$average_score 	= $score_data['mobile_score']/$mobile_scores;
				$decimal_places = 0;
				if ($average_score > 95 && $average_score < 100) {
					$decimal_places = 1;
				}
				
				$score_data['mobile_score'] = number_format($average_score, $decimal_places, '.', ',');
			}
		}
		
		
		$total_impact = 0;
		
		foreach ($score_data['opportunities'] as $rule_name => $rule) {
			$score_data['opportunities']["$rule_name"]["impact"] = $score_data['opportunities']["$rule_name"]["impact"]/$score_data['scanned_urls']; 
			$total_impact += $score_data['opportunities']["$rule_name"]["impact"];
		}
		
		$total_possible_score = 100 - $score_data['score'];
		
		if ($total_impact > 0) {
			foreach ($score_data['opportunities'] as $rule_name => $rule) {
				$impact_ratio = $score_data['opportunities']["$rule_name"]["impact"] / $total_impact;
				$score_data['opportunities']["$rule_name"]["impact"] = number_format($impact_ratio * $total_possible_score, 1, '.', ','); 
			}
		}
		
		uasort($score_data['opportunities'], array($this, "sort_site_speed_opportunities"));
		
		$psd['data'] = $score_data;
		$psd['last_updated'] = time();
		
		// do not store this data -- too big
		//@setcookie("pegasaas_score_data", json_encode($psd), 0);
		
		
		$this->score_data = $score_data;
		
		
		return $score_data;
	}

	
	function get_site_benchmark_score() {
		global $pegasaas;

		$score_data = array(
			"score" => 0,
			"desktop_score" => 0,
			"mobile_score" => 0,							
			"scanned_urls" => 0,
			"total_urls" => 0,
			"scanning_urls" => 0,
			"opportunities" => array()
		);
		
		$pages_with_scores = $this->get_pages_with_scores("pagespeed-benchmark");

		//$pages_with_scores 	= $pegasaas->db->get_results("pegasaas_performance_scan", array("scan_type" => "pagespeed-benchmark"), "time DESC", "resource_id");
		
		
		
			
		
			
		//$pages_with_scores 			 = get_option("pegasaas_accelerator_pagespeed_benchmark_scores", array());
		//$pagespeed_score_requests 	 = get_option("pegasaas_accelerator_pagespeed_benchmark_score_requests", array());
		$pagespeed_score_requests 	= $pegasaas->db->get_results("pegasaas_api_request", array("request_type" => "pagespeed-benchmark"), "", "resource_id");

		$score_data['scanning_urls'] = sizeof($pagespeed_score_requests);
		
		$total_scores  = 0;
		$mobile_scores = 0;
	
		foreach ($pages_with_scores as $scan_record) {
			$resource_id = $scan_record->resource_id;

			$page_score_details = json_decode($scan_record->data, true);
		
			$score_data['scanned_urls']++;
			
			if ($page_score_details['score'] == 0 && isset($page_score_details['meta']['desktop']['error'])) {
				
			} else {
				$score_data['score'] 			+= $page_score_details['score'];
				$score_data['desktop_score'] 	+= $page_score_details['score'];
				$total_scores++;
				$desktop_scores++;
			}
			
			
			
			
			
			if ($page_score_details['score'] == 0 && isset($page_score_details['meta']['desktop']['error'])) {
				
			} else {
				$score_data['score']		+= $page_score_details['mobile_score'];
				$score_data['mobile_score'] += $page_score_details['mobile_score'];
				$total_scores++;

				$mobile_scores++;
			}
						
	
			/*
			$page_score_details = $this->get_page_benchmark_speed_opportunities($resource_id);
			
			foreach ($page_score_details as $rule) {
				$rule_id 			= $rule['rule'];
				$rule_name 			= $rule['rule_name'];
				$rule_description	= $rule['rule_description'];
				$rule_impact 		= $rule['rule_impact'];
				
				$score_data['opportunities']["{$rule_id}"] = array(
					"description" => $rule_description, 
					"name" => $rule_name, 
					"icon" => $rule['rule_icon'],
					"impact" => $score_data["opportunities"]["{$rule_id}"]["impact"] + $rule_impact
				);
			}
			*/
		}
		
		if ($score_data['scanned_urls'] == 0) {
			//return $score_data;
		} 
		$all_pages_and_posts = $pegasaas->utils->get_all_pages_and_posts();
		
		$score_data['total_urls'] = count($all_pages_and_posts);

		if ($score_data['score'] > 0 && $total_scores>0) {				//Adam: To Prevent a divide by zero error
			$score_data['score'] = number_format($score_data['score']/$total_scores, 0, '.', ',');
			$score_data['desktop_score'] = number_format($score_data['desktop_score']/$desktop_scores, 0, '.', ',');

			if ($score_data['mobile_score'] > 0  && $mobile_scores>0) {//Adam: To Prevent a divide by zero error		
				$score_data['mobile_score'] = number_format($score_data['mobile_score']/$mobile_scores, 0, '.', ',');
			}
		}
		$total_impact = 0;
		foreach ($score_data['opportunities'] as $rule_name => $rule) {
			$score_data['opportunities']["$rule_name"]["impact"] = $score_data['opportunities']["$rule_name"]["impact"]/$score_data['scanned_urls']; 
			$total_impact += $score_data['opportunities']["$rule_name"]["impact"];
		}
		$total_possible_score = 100 - $score_data['score'];
		
		foreach ($score_data['opportunities'] as $rule_name => $rule) {
			$impact_ratio = $score_data['opportunities']["$rule_name"]["impact"] / $total_impact;
			$score_data['opportunities']["$rule_name"]["impact"] = number_format($impact_ratio * $total_possible_score, 1, '.', ','); 
		}
		//print "alpha<br>";
		//var_dump($score_data);
		//print "beta<br>";
		
		uasort($score_data['opportunities'], array($this, "sort_site_speed_opportunities"));
		//var_dump($score_data);
		return $score_data;
	}	
	
	function get_pagespeed_scores_count() {
		global $pegasaas;
		//$count = 0;
				$results = $this->get_pages_with_scores("pagespeed");

		//$results = $pegasaas->db->get_results("pegasaas_performance_scan", array("scan_type" => "pagespeed"), $order_by = "resource_id",  $group_by = "resource_id");
		return sizeof($results);
		
	}
	
	function get_pagespeed_benchmark_scores_count() {
		global $pegasaas;
	//	$count = 0;
				$results = $this->get_pages_with_scores("pagespeed-benchmark");

		//$results = $pegasaas->db->get_results("pegasaas_performance_scan", array("scan_type" => "pagespeed-benchmark"), $order_by = "resource_id",  $group_by = "resource_id");
		return sizeof($results);
		/*
		$pages_with_scores = get_option("pegasaas_accelerator_pagespeed_benchmark_scores", array());
		foreach ($pages_with_scores as $resource_id => $score) {
			$pagespeed_history = $pegasaas->utils->get_object_meta($resource_id, "accelerator_pagespeed_benchmark_history");

			
			$count += count($pagespeed_history);
			
		}
		
		
		return $count;
		*/
	}

	function get_page_score_history($resource_id) {
		global $pegasaas;
		// determine the average
		$cut_off = mktime(0,0,0,date("m") - 3);
		$score_history = array();
		
		$pagespeed_history = $pegasaas->utils->get_object_meta($resource_id, "accelerator_pagespeed_history");
		$scan_records = $pegasaas->db->get_results("pegasaas_performance_scans", array("resource_id" => $resource_id, 
																				  "time" => array("comparison" => "<",
																								  "value" => $cut_off)
																				  ), "time ASC");
		
		/*
		if ($resource_id == 0) {
			$post_pagespeed_history = (array)get_option("pegasaas_accelerator_pagespeed_history");
		} else {
			$post_pagespeed_history = (array)get_post_meta($resource_id, "pegasaas_accelerator_pagespeed_history", true);
		}
		*/
		
		// initialize date array
		for ($i = 3; $i >= 0; $i--) {
		    $year_month = date("Y-m", mktime(0,0,0,date("m") - $i));
			$score_history["{$year_month}"]['score'] = 0;
			$score_history["{$year_month}"]['scans'] = 0;																	
			$score_history["{$year_month}"]['display_date'] = date("M", mktime(0,0,0,date("m") - $i));																	
		}
		
		
		// interate through scores
		
		// determine which month they were for
		
		// get the sum
		
		
		/*
		foreach ($post_pagespeed_history as $time => $data) {
		
			if ($cut_off <= $time) {
				$year_month = date("Y-m", $time);
				$score_history["{$year_month}"]['score'] += $data['score'];
				$score_history["{$year_month}"]['scans']++;
			}
		}		
		*/
		foreach ($scan_records as $record) {
			$data = json_decode($record['data'], true);
			$year_month = date("Y-m", strtotime($data['time']));
			$score_history["{$year_month}"]["score"] += $data['score'];
		}

		foreach ($score_history as $year_month => $data) {
		  if ($data['scans'] > 0) {
		  	$score_history["{$year_month}"]['score'] = number_format($score_history["{$year_month}"]['score']/$score_history["{$year_month}"]['scans'], 1, '.', ',');	
		  }
		}
		
		return $score_history;
	}	

	/*********************************************************
	 * SORTING FUNCTIONS
	 *********************************************************/
	
	function sort_scan_items_by_score_desc($a, $b) {
		$ascore = $a['score'];
		$bscore = $b['score'];
		
		if ($ascore == "") {
			$ascore = 0;
			
		}
		if ($bscore == "") {
			$bscore = 0;
		}
		
		if ($a['benchmark_score'] == -2 && $b['benchmark_score'] >=0) {
			return 1;
		} else if ($b['benchmark_score'] == -2 && $a['benchmark_score'] >0) {
			return -1;
		}
		if ($ascore == $bscore) {
			return 0;
		}
		return ($ascore > $bscore) ? -1 : 1;
		
	}
	
	

	
	function caching_allows_gpsi_calls() {
		global $pegasaas;
		
		if ($pegasaas->is_apache() || $pegasaas->is_litespeed()) {
		
	  		$htaccess_location = $pegasaas->get_home_path().".htaccess";
		
			$htaccess_file = file($htaccess_location);
			$htaccess_file = implode("", $htaccess_file);
			if (strstr($htaccess_file, "RewriteCond %{QUERY_STRING} gpsi-call")) {
				return true;
			}	
		}
		
		return false;
	}
	
	function submit_scan_request() {
		global $pegasaas;
		$debug = false;
		if ($pegasaas->in_debug_mode("submit_scan_request")) {
			$debug = true;
		}
		
		if ($pegasaas->utils->semaphore("submit_scan_requests")) {
			$allows_gpsi_calls = $this->caching_allows_gpsi_calls();
			
			/* DETERMINE THE MAXIMUM NUMBER OF CACHE BUILDS (HITS) TO INVOKE */
			$throttle_rate = $pegasaas->settings['settings']['response_rate']['status'];
			
			if ($throttle_rate == "maximum" || $throttle_rate == "aggressive") {
				$maximum_submits_per_invocation = 5;
			
			} else if ( $throttle_rate == "normal") {
				$maximum_submits_per_invocation = 2;
			
			} else {
				$maximum_submits_per_invocation = 1;
			}
			
			$css_request_count 				= 0;
			$page_cache_request_count 		= 0;
		
		
			if ($debug) { print "<pre class='admin'>"; }
			$pegasaas->utils->console_log("before get-alll-pages-posts");
			$posts_array 	 = $pegasaas->utils->get_all_pages_and_posts();
			

			
			// should sort based on accelerated status
			uasort($posts_array, array($this, 'sort_page_items_by_accelerated_status'));			

			if ($debug) { print "Size of Posts/Pages Array: ".sizeof($posts_array)."\n"; }
			
			foreach ($posts_array as $index => $post) {
				if (!$post->accelerated) {
					unset($posts_array["$index"]);
					if ($debug) { print "Post NOT ACCELERATED: {$post->slug}\n"; }

				} else {
					if ($debug) { print "Post ACCELERATED: {$post->slug}\n"; }
				}  
			}			
			
			$posts_array 	 	= array_slice($posts_array, 0, $pegasaas->settings['limits']['maximum_page_accelerations_available']);
			
			uasort($posts_array, array($pegasaas->utils, 'sort_pages_home_page_first'));
			if ($debug) { var_dump($posts_array); } 
			$pages_to_submit 	= array();
		
			$location 		 		= $pegasaas->utils->get_wp_location();
			
			$existing_requests = array();
			$existing_request_records = $pegasaas->db->get_results("pegasaas_api_request", array("request_type" => "pagespeed"));
			
			foreach ($existing_request_records as $record) {
				$resource_id = $record->resource_id;
				$existing_requests["$resource_id"] = $record;
			}
			
			$total_existing_scans 	= sizeof($existing_requests) + $pegasaas->scanner->get_pagespeed_scores_count();
			
			if ($debug) {
				print "Existing PagesSpeed Score Requests\n";
				var_dump($existing_requests);
			
			}
			
			if ($debug) { print "Ajusted Size of Posts/Pages Array: ".sizeof($posts_array)."\n"; }

			// get all posts that have acceleration enabled -- these are the only pages that we will request GPSI B for.
			$enabled_posts = array();
			foreach ($posts_array as $post) {
				$resource_id = $pegasaas->utils->get_object_id($post->ID);
				if ($pegasaas->utils->has_acceleration_enabled($resource_id, $post->is_category)) {
					if ($debug) { print "Post Has Acceleration Enabled: {$resource_id}\n"; }

					$enabled_posts[] = $post;
				} else { 
					if ($debug) { print "Post Has Acceleration Disabled: {$resource_id}\n"; }
					
				}
			}

			$enabled_posts = array_slice($enabled_posts,0,$pegasaas->settings['limits']['pagespeed_scanned_pages']);
				
		
			
			// iterate through list and checked to see if there are any that do not have a recent scan date
			foreach ($enabled_posts as $post) {	
				

				$request_this_resource	= false;	
				$resource_id = $pegasaas->utils->get_object_id($post->ID);
				
				$page_level_settings 	= $pegasaas->utils->get_object_meta($resource_id, "accelerator_overrides");
				
				$post_pagespeed_history = $this->get_pages_with_scores("pagespeed", $resource_id);
				/*
				$post_pagespeed_history = $pegasaas->db->get_results("pegasaas_performance_scan", 
																	 array("scan_type" => "pagespeed",
																		  "resource_id" => $resource_id), 
																	 "time DESC",
																	 "resource_id",
																	1);
				*/
				

							
				
				
				if ($post_pagespeed_history != "" && sizeof($post_pagespeed_history) > 0) {
					if ($debug) { echo "Existing Record found in History\n"; }  

					$request_this_resource = true;
					
					$post_data = json_decode($post_pagespeed_history->data, true);	
			
					// if the score that we have is stale (6 months) then re-request
					if ($post_data['when'] < mktime(0,0,0,date("m"),date("d")-180) && !$existing_requests["$resource_id"]) {
						$request_this_resource = true;
						if ($debug) { echo "Existing Record is stale ({$post_data['when']}), and no existing request in queue\n"; }
					
					// upgrade from GPSIv4 to GPSIv5 scores
					} else if ($post_data['version'] < 5 && !$existing_requests["$resource_id"]) {
						$request_this_resource = true;
					
					// if the scan returned a bad score or is blank then request a new score
					} else if ($post_data['score'] == '' && $post_data['score'] != '0') {
						if ($debug) {
							print "Existing score is blank or zero\n";
						}

						$request_this_resource = true; 
		
					} else {
					  continue;	
					}
				} else {
					if (!$existing_requests["$resource_id"] ) {	
						if ($debug) { 
						  print "Apparently Request Does Not Exist for {$resource_id}\n";
						}
						$request_this_resource = true;
					} else {
						if ($debug) {
							 print "Request Already Exists for {$resource_id}\n";
						}
					}
				}

			
				
			
				// if we have a stale or non-existing scan of this page, then check first to see that we have a cached page available
				if ($request_this_resource) {
					
					
					if ($debug) { print "Status ({$resource_id}): should maybe build\n"; }
				
					$this_page_caching_status = 0;
				
			 		if (($pegasaas->settings['settings']['page_caching']['status'] == 1 && $page_level_settings['page_caching'] != "0") ||
						($pegasaas->settings['settings']['page_caching']['status'] == "0" && $page_level_settings['page_caching'] == "1")){
				 		$this_page_caching_status = 1;
			 		}
		 		
				
					if ($this_page_caching_status) {
						if ($debug) { print "Status ({$resource_id}): Page Caching Enabled\n"; }
						// check page cache
						$cache_data_map 			= get_option("pegasaas_cache_map", array());
						$url = $post->slug;
						$url						= str_replace($pegasaas->get_home_url('', 'http'), "", $url);
						$url						= str_replace($pegasaas->get_home_url('', 'https'), "", $url);
						if ($url == "") {
							$url = "/";
						}
		 
						//var_dump($cache_data_map); 
						if (!$cache_data_map["{$url}"]) {
							if ($debug) { print "Status ({$resource_id}): Page Cache Not Yet Built ({$url})\n"; }
							
							
														

							// check to see if we maybe have a situation where there is html cache, but not in the data map, then clear it out
							$html_cache = $pegasaas->utils->get_object_meta($resource_id, "cached_html");
							$pegasaas->utils->delete_object_meta($resource_id, "cached_html");
							
							

							$request_this_resource = false;
							if ($page_cache_request_count < $maximum_submits_per_invocation) {
								if ($pegasaas->settings['limits']['monthly_optimizations'] > 0 && $pegasaas->settings['limits']['monthly_optimizations_remaining'] == 0) {
									
									if ($debug) { print "Status ({$resource_id}): No credits -- cache not requested ({$url})\n"; }	

								} else {
									$page_cache_request_count++;
								
									$response = $pegasaas->utils->touch_url($url);
				
									if ($debug) { print "Status ({$resource_id}): Page Cache Not Yet Built - Touch ({$url})\n"; }	
								}
								
							} else {
								if ($debug) { print "Status ({$resource_id}): Page Cache Not Yet Built - Exceeded Max Submits Per Invocation ({$url})\n"; }
							}
						} else {
						
							// check to see if page cache is a temp url
							if ($cache_data_map["$url"]["is_temp"]) {
								// if there is no optimization request in the queue and there are optimizations credits remaining
								if (!$pegasaas->db->has_record("pegasaas_api_request", array("resource_id" => $resource_id, "request_type" => "optimization-request")) &&
								   $pegasaas->settings['limits']['monthly_optimizations_remaining'] > 0) {
									
									// re-touch this url -- this will clear the cache and request a new optimization
									$response = $pegasaas->utils->touch_url($url);
									
									// decrement the optimizations remaining here as the optimization just invoked decrements it in another process 
									$pegasaas->settings['limits']['monthly_optimizations_remaining']--; // this is only used locally
									
									// ensure that we do not request too many pages in one hit
									$page_cache_request_count++;
								}
								// we will not request this resource while there is a temp cache available
								$request_this_resource = false;
							}
							
							
							
							
							
							
						}
					}	else {
						// we should check to make sure that CPCSS / image data exists
						// NEEDS IMPLEMENTATION
						if ($debug) {
							if ($debug) { print "Status ({$resource_id}): NOT BUILDING PAGE CACHE ({$url})\n"; }
						}
					}			
				}
 
				if ($request_this_resource) {	
					if ($debug) { print "Status ({$resource_id}): YES \n"; }

					$the_url = $pegasaas->get_home_url().$resource_id;
					$nonce = $resource_id."-".$pegasaas->utils->microtime_float();
					if ($allows_gpsi_calls) {
						if (strstr($the_url, "?")) {
							$the_url .= "&";
						} else {
							$the_url .= "?";
						}
					
						
						
						
						$the_url .= "gpsi-call-".$pegasaas->utils->microtime_float();
					}
					if ($resource_id == "/") {
						$priority = true;
					} else {
						$priority = false;
					}
					if ($pegasaas->settings['limits']['pagespeed_scanned_pages'] > $total_existing_scans) {
						$pages_to_submit[] = array(
							"url" => $the_url,
							"nonce" => $nonce,
							"resource_id" => $resource_id,
							"priority" => $priority,
							"callback_url" => ($_SERVER['HTTPS'] == "on" ? "https://" : "http://").$_SERVER['HTTP_HOST'].$location."/wp-admin/admin-ajax.php?wp_rid=".$resource_id."&wp_n=".$nonce."&v=2"
						);	
						$total_existing_scans++;
					}
				} else { 
					if ($debug) { print "Status ({$resource_id}): NO \n"; }
				}
			}

			//if ($pegasaas->is_standard()) {
			//	$pages_to_submit = array_slice($pages_to_submit,0,$pegasaas->settings['limits']['monthly_optimizations_remaining']);
			//}
			
			if ($debug) {		
				var_dump($pages_to_submit);
			}	
			if ($debug) { $pegasaas->utils->console_log("before submitting to api"); }

			if (sizeof($pages_to_submit) > 0) {
				
				$post_fields = array();
				$post_fields['version']	= 5;
				$post_fields['status']	= 1;
				$post_fields['command']	= "submit-pagespeed-queries";
				$post_fields['queries'] = json_encode($pages_to_submit);
				
				$response = $pegasaas->api->post($post_fields, array("timeout" => PEGASAAS_ACCELERATOR_API_TIMEOUT, "blocking" => false));

				$data = json_decode($response, true);
			
			if ($data['api_error'] != "") {
				 
				return json_encode(array("status" => 0, "message" => 'Error: Problem communicating with pegasaas.io'));
			} else {	
	
					if ($debug) {
						var_dump($data);
					}
				
					foreach ($pages_to_submit as $request) { 
						$pegasaas->db->add_record("pegasaas_api_request", array("time" => date("Y-m-d H:i:s", time()), "request_type" => "pagespeed", "resource_id" => $request['resource_id'], "nonce" => $request['nonce']));
					}
				
					$pegasaas->utils->log("----- submit_scan_request end -----", "submit_scan_request" );
				}
			}
			if ($debug) { $pegasaas->utils->console_log("after submitting to api"); }
			if ($debug) { print "</pre>"; } 
		}
		$pegasaas->utils->release_semaphore("submit_scan_requests");
	}
	



	function get_rule_name($id) {
		if ($id == "LeverageBrowserCaching") {
			return "Leverage Browser Caching";
		} else if ($id == "MainResourceServerResponseTime") {
			return "Reduce Server Response Time";
		} else if ($id == "MinimizeRenderBlockingResources") {
			return "Minimize Render Blocking Resources";
		} else if ($id == "OptimizeImages") {
			return "Optimize Images";
		} else if ($id == "EnableGzipCompression") {
			return "Enable Server-Side GZIP Compression";
		} else if ($id == "MinifyCss") {
			return "Minify CSS";
		} else if ($id == "MinifyJavaScript") {
			return "Minify JavaScript";
		} else if ($id == "dom-size") {
			return "Avoid an Excessive DOM Size";
		} else if ($id == "uses-rel-preload") {
			return "Preload Key Requests";
		} else if ($id == "unminified-javascript") {
			return "Minify JavasScript";
		} else if ($id == "redirects") {
			return "Avoid Multiple Page Redirects";
		} else if ($id == "first-meaningful-paint") {
			return "First Meaningful Paint";
		} else if ($id == "efficient-animated-content") {
			return "Use Video Frmats for Animated Content";
		} else if ($id == "time-to-first-byte") {
			return "Keep Server Response Times Low (TTFB)";
		} else if ($id == "render-blocking-resources") {
			return "Eliminate Render-Blocking Resources";
		} else if ($id == "uses-optimized-images") {
			return "Efficiently Encode Images";
		} else if ($id == "uses-text-compression") {
			return "Enable Text Compression";
		} else if ($id == "uses-long-cache-ttl") {
			return "Uses Efficient Cache Policy on Static Assets";
		} else if ($id == "interactive") {
			return "Time to Interactive";
		} else if ($id == "font-display") {
			return "Ensure Text Remains Visible While Webfonts Load";
		} else if ($id == "estimated-input-latency") {
			return "Estimated Input Latency";
		} else if ($id == "uses-rel-preconnect") {
			return "Preconnect to Required Origins";
		} else if ($id == "bootup-time") {
			return "JavaScript Execution Time";
		} else if ($id == "unminified-css") {
			return "Minify CSS";
		} else if ($id == "offscreen-images") {
			return "Defer (Lazy Load) Offscreen Images";
		} else if ($id == "uses-responsive-images") {
			return "Properly Size Images";
		} else if ($id == "unused-css-rules") {
			return "Defer Unused CSS";
		} else if ($id == "speed-index") {
			return "Speed Index";
		} else if ($id == "first-cpu-idle") {
			return "First CPU Idle";
		} else if ($id == "total-byte-weight") {
			return "Avoid Enormous Network Payloads";
		} else if ($id == "mainthread-work-breakdown") {
			return "Minimize Main-Thread Work";
		} else if ($id == "first-contentful-paint") {
			return "First Contentful Paint";
		} else if ($id == "uses-webp-images") {
			return "Serve Images in Next-Generation Formats";
		} else if ($id == "critical-request-chains") {
			return "Minimize Critical Requests Depth";
		}
		
		return $id;
	}	
	
	
	
	function pegasaas_prerequest_pagespeed_score() {
		global $pegasaas;
	
		$pre_request_status = 1;
		
		if ($_POST['api_key'] == $pegasaas->settings['api_key']) {
			if ($_POST['resource_id'] == "") {
				print json_encode(array("status" => 0, "message" => 'Error: Blank Resource ID'));
			} else {
				$resource_id = $_POST['resource_id'];
				
				if ($pegasaas->settings['settings']['defer_render_blocking_css']['status'] == 1) {
					//print "yes";
					$url 		= $resource_id;
					$post_id 	= url_to_postid($url);
					//$post 		= get_post($post_id);
					$post 		= $pegasaas->utils->get_post_object($resource_id);
					if ($post->is_category) {
						$post->post_type = $post->category_post_type;
					}					
					
					if ($post->slug == "") {
		  				$post->slug = $resource_id;
					}
					if ($pegasaas->is_pro_edition()) {
						$critical_css = $pegasaas->get_critical_css($post, $resource_id);
					}
					if ($critical_css['skip']) {
						$pre_request_status = 0;
					}

				}				
				
				
				if ($pre_request_status == 0) {		
					// if it doesn't, or is queued, then return false
					print json_encode(array("status" => 0, "message" => "Critical CSS Queued"));

				} else { 	
					// if it exists, 
					// then if there is not a cached version of the page then touch it
					if ($pegasaas->settings['settings']['page_caching']['status'] == 1) {
						// check page cache
						$cache_data_map 			= get_option("pegasaas_cache_map", array());

						$pattern = '/\<'.'!-- pegasaas:\/\/accelerator - cached copy saved to filesystem @\s(.*?\s.*?)\s(.*?)--\>/';
						$matches = array();

						if (!$cache_data_map["{$resource_id}"]) {
						
							$response = $pegasaas->utils->touch_url($resource_id);

	

							preg_match($pattern, $response, $matches);
	
							$time_date = $matches[1];
							
							$time_date_stamp 	= strtotime($time_date);
							$current_time 		= time();
							$buffer_seconds 	= 60;
							// if time date stamp was recent, then we assume this is a fresh copy, and we're good to go
							if ($time_date_stamp + $buffer_seconds > $current_time) {
								$status = 1;
								$message = "OK To Scan";
								// otherwise, if thirdparty cache exists, clear it for this resource and return 0
							} else if ($pegasaas->cache->godaddy_exists()) {
								$post_id = url_to_postid($resource_id);
								
								$status = 0;
								$message = "Likely Third Party Cache Existing ($time_date).  Purging Third Party Cache of Resource {$resource_id} / {$post_id}";
								$pegasaas->utils->log($message);
								
								$pegasaas->cache->clear_third_party_cache($post_id);
							} else {
								$status = 0;
								$message = "Stale Cache ($time_date) for Non-Existant Resource ({$resource_id}).";
								$pegasaas->utils->log($message);
							}
							
							
							
						// if page caching is disabled, we should probably check for stale third party cache here
						} else {
							$status = "1";
							$message = "OK To Scan";
						}
						
					}	else {
						$status = "1";
						$message = "Page Caching Disabled";
						//print "page caching off";
					}		
				//print "status: $status";
				print json_encode(array("status" => $status, "message" => $message));
			}
				
			
			
		
			

			}

		} else {
			print json_encode(array("status" => 0, "message" => 'Error: Invalid API Key'));
		}
		wp_die(); // required in order to not have a trailing 0 in the json response

	}	
	
	function pegasaas_cancel_request_pagespeed_score() {
		
		
	}
	
	
}
?>