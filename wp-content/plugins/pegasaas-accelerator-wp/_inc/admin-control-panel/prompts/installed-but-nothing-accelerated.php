
	<?php 


if ($pages_accelerated['accelerated'] == 0 && $pages_accelerated['pending'] == 0) { ?>
<style>
	#system-mode { display: none; }
	#pegasaas-scores-wrapper { display: none; }
	
</style>
	<div class='no-pages-accelerated-welcome'>
	<h2>Welcome</h2>
	<p>It looks like you're all set up!  All you need to do is turn on acceleration for your pages.</p>
	<p>Use the options below, or watch our tutorial
	that shows to manually turn on acceleration for indidvidual posts.</p>
	<h3>Auto Acceleration Options</h3>
<?php 
													 $site_composition = $pegasaas->utils->get_site_composition();
													 $total_columns = 1;
			if ($site_composition['post_types']['post']['count'] > 0) { $total_columns++; }
			if ($site_composition['post_types']['page']['count'] > 0) { $total_columns++; }
			
			?>
		  <form role="form" action="" method="post" style="position: relative">
			  <input type='hidden' value='re-init-accelerated-pages' name='c' />
			  <ul class='auto-acceleration-options'>
			  		<li>
									  			<div class='accelerate-type-options pull-right'><button class="btn btn-success btn-lg pull-right" type="submit">Accelerate!</button></div>

			
					<input id='acceleration-type-home-page'  type="radio"  autocomplete="off" name='acceleration-type' value='home-page' />
						<label class='ptoi-type' for="acceleration-type-home-page">Home Page
												<small>Just your Home page.  You can always accelerate other pages later.</small>

						</label>

			</li>	
				  
				  
				  <li class='selected-option'>
						<div class='accelerate-type-options pull-right'><button class="btn btn-success btn-lg pull-right" type="submit">Accelerate!</button></div>

						<input id='acceleration-type-everything'  type="radio" checked autocomplete="off" name='acceleration-type' value='all' />
						
						<label class='ptoi-type' for="acceleration-type-everything">Everything
					  					<small>Enable acceleration on all of your pages.  You can always disable acceleration on any page or post afterwards.</small>

					  </label>
						
				
			  </li>
<li>
				  	<div class='accelerate-type-options pull-right'><button class="btn btn-success btn-lg pull-right" type="submit">Accelerate!</button></div>

					<input id='acceleration-type-advanced'  type="radio"  autocomplete="off" name='acceleration-type' value='advanced' />
						<label class='ptoi-type' for="acceleration-type-advanced">Custom
						<small>Choose only the pages or posts you want to accelerate at this time.  Click the post type to expand the list of posts.</small>
			
						</label>
			
	<div class='row'>
	  <div class='accelerate-type-options'>
		<div class='col-sm-12'>
			
			
		<div class="panel-group accordion" id="post-type-options-accordion" role="tablist" aria-multiselectable="true">
<?php
	$post_type_increment = 0;
	$post_type_item_increment=0;
	foreach ($site_composition['post_types'] as $pt_id => $post_type) {  
		$post_type_increment++; 
		if ($post_type['count'] > 0) { ?>
  <div class="panel panel-default">
    <div class="panel-heading" role="tab" id="headingOne">
      <h4 class="panel-title">
        <input type='checkbox' rel='<?php echo $pt_id; ?>' class='post-type-option' value='1'>
		  <a role="button" data-toggle="collapse" data-parent="#post-type-options-accordion" href="#collapse_pto_<?php echo $post_type_increment; ?>" aria-expanded="true" aria-controls="collapseOne">
           <?php echo $post_type['name']; ?>
		  </a>  
			<span class='badge badge-default pull-right'>0 of <?php echo $post_type['count']; ?></span>
        
      </h4>
    </div>
    <div id="collapse_pto_<?php echo $post_type_increment; ?>" class="panel-collapse collapse" role="tabpanel" aria-labelledby="headingOne">
      <div class="panel-body">
		  
          <ul class='ptoi-items'>
		    <?php 
				$posts = $pegasaas->utils->get_posts(array("post_type" => $pt_id, "post_status" => "publish",  "orderby" => "post_title", "order" => "asc"));
				foreach ($posts as $post) { 
					$post_type_item_increment++;
//var_dump($post);?>
			  <li class='ptoi-item'><input id='ptoi-<?php echo $post_type_item_increment; ?>' type='checkbox' rel='item_<?php echo $pt_id; ?>' class='pto-checkbox' name='enable_acceleration_on[]' value="<?php echo $post->slug;?>" /><label class='ptoi-label' for='ptoi-<?php echo $post_type_item_increment; ?>'><?php echo $post->post_title; ?></label></li>
			  <?php } ?>
		  </ul>
		  
      </div>
    </div>
  </div>
			<?php } ?>
				<?php } ?>
  
</div>	

			<script>

				
				jQuery('.pto-checkbox').click(function() {
					var selectable_options = jQuery("input.pto-checkbox[rel='" + jQuery(this).attr("rel") + "']");
					
					var selected_count = 0;
					
					selectable_options.each(function() {
						var checkbox = jQuery(this);
						if (checkbox.prop("checked")) {
						  selected_count++;
						}
					});
					
					var master_checkbox = jQuery("input.post-type-option[rel='"+  jQuery(this).attr("rel").replace("item_", "") + "']")
					var master_badge = master_checkbox.siblings(".badge");
					if (selected_count == 0) {
						
						master_checkbox.prop("checked", false);
						master_checkbox.attr("data-state", 0);
						master_checkbox.prop('indeterminate', false);
						
						master_badge.removeClass("badge-success");
						master_badge.removeClass("badge-indeterminate");
						master_badge.addClass("badge-default");
						master_badge.html("0 of " + selectable_options.length);						
						
					} else if (selected_count == selectable_options.length) {
						master_checkbox.prop("checked", true);
						master_checkbox.attr("data-state", 1);
						master_checkbox.prop('indeterminate', false);	
						
						master_badge.removeClass("badge-default");
						master_badge.removeClass("badge-indeterminate");
						master_badge.addClass("badge-success");
						master_badge.html("All " + selectable_options.length);					
						
						
					} else {
						master_checkbox.prop("checked", true);
						master_checkbox.attr("data-state", 2);
						master_checkbox.prop('indeterminate', true);
						master_badge.removeClass("badge-success");
						master_badge.removeClass("badge-default");
						master_badge.addClass("badge-indeterminate");
						master_badge.html(selected_count + " of " + selectable_options.length);
					}
					
				});
	
				jQuery('.post-type-option').click(function(e) {
					var checkbox = jQuery(this);
					var master_badge = checkbox.siblings(".badge");
					var selectable_options = jQuery("input.pto-checkbox[rel='item_" + jQuery(this).attr("rel") + "']");

					
					if (checkbox.prop("checked")) {
					 	jQuery("input.pto-checkbox[rel='item_" + checkbox.attr("rel") + "']").prop("checked", true);
						checkbox.attr("data-state", 1);
						checkbox.prop('indeterminate', false);
						master_badge.removeClass("badge-default");
						master_badge.removeClass("badge-indeterminate");
						master_badge.addClass("badge-success");
						master_badge.html("All " + selectable_options.length);							
					} else {
						jQuery("input.pto-checkbox[rel='item_" + checkbox.attr("rel") + "']").prop("checked", false);
						checkbox.attr("data-state", 0);
						checkbox.prop('indeterminate', false);
						
						master_badge.removeClass("badge-success");
						master_badge.removeClass("badge-indeterminate");
						master_badge.addClass("badge-default");
						master_badge.html("0 of " + selectable_options.length);							
					}
				});
			</script>
				
						</div>
		</div>
	</div>
			</li>		
		
		
				  
		
						  
		</ul>
 

	

		
	<h3>Manually Accelerate Your Pages</h3>
<ul class='auto-acceleration-options'>
			  		<li>
						<div class='row'>
						<div class='col-sm-4'>
						<input id='acceleration-type-manual'  type="radio" autocomplete="off" name='acceleration-type' value='manual' />
						
						<label class='ptoi-type' for="acceleration-type-manual">Individual Pages</label>
						</div>
						<div class='accelerate-type-options'>
						<div class='col-sm-8'>
			  				<iframe width="100%" height="315" src="https://www.youtube.com/embed/Yia285nDKKI" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>

							</div>
							
						</div>
						</div>
	
			  </li>
		</ul>
			  	</form>
		<script>
			  	jQuery(".auto-acceleration-options input[type=radio]").on("change", function() {
				  jQuery(this).parents("form").find("li").removeClass("selected-option");
				  jQuery(this).parents("li").addClass("selected-option");
			  	});
				</script>
	<br/ ><Br/>
		<style>#wpbody-content { padding-bottom: 0px; } </style>
	</div>
	<?php } else { 
		$pegasaas->set_init_notification(1);
?>
	<style>
		#system-mode { display: none; }
		#pegasaas-scores-wrapper { min-height: calc(100vh - 225px); }
		.pegasaas-dashboard { min-height: auto; }
		#wpbody-content { padding-bottom: 0px; }
</style>
	<div class='initialization-sequence text-center'>
		<?php if ($pegasaas->settings['limits']['monthly_optimizations'] > 0  && $pegasaas->settings['limits']['monthly_optimizations_remaining'] == 0) { ?>
			<div class='stay-or-go-container no-border'><h3>Pegasaas Is Hungry!</h3>
			<p>It looks like you've run out of credits.  In order to optimize further pages, you will need to upgrade your account.</p>
			<a rel="noopener noreferrer" target="_blank" class="btn btn-success" href='https://pegasaas.com/upgrade/?utm_source=pegasaas-accelerator-lite-installation-no-credits&upgrade_key=<?php echo $pegasaas->settings['api_key']; ?>-<?php echo $pegasaas->settings['installation_id']; ?>&site=<?php echo $pegasaas->utils->get_http_host(); ?>&current=<?php echo $pegasaas->settings['subscription']; ?>'><?php echo __("Upgrade Now", "pegasaas-accelerator"); ?></a>	
		</div>			

		
		<?php } else { ?>
		<div class='stay-or-go-container'><h3>Do I Stay or Do I Go?</h3>
			<p>You can sit here waiting for the initial optimizations and scans to complete, or you can go about your business and let the 
				initializtion sequence  
			complete in the background.  If you decide to continue with other work, we will alert you via a dashboard notification that the initial optimization and scans
			have been completed.</p>
			<a href='./' class='btn btn-primary'>Let Pegasaas Fly In The Background</a>
		</div>
		
		
		<h3 id="initialization-title"><span class="js-rotating">Initializing,Initializing</span></h3>
		<h4  id="initialization-percent">0%</h4>
		
		<div class='row'>
			<div class='col-sm-2 hidden-xs'></div>
		  <div class='col-sm-4 text-right'> 
			  <div class='vertical-progress'><div class='progress'></div></div>

			  <ul class='text-left' id="initialization-sequence-items"> 
				  
				  <li rel="init-1" class='pending' data-pegasaas-time='15'><i class='fa fa-fw'></i> Waking Up Pegasaas</li>
				  <li rel="init-2" class='pending-next' data-pegasaas-time='15'><i class='fa fa-fw'></i> Asserting GZIP</li>
				  <li rel="init-3" class='queued' data-pegasaas-time='10'><i class='fa fa-fw'></i> Turning On Browser Caching</li>
				  <li rel="init-4" class='queued' data-pegasaas-time='10'><i class='fa fa-fw'></i> Setting Up Page Caching</li>
				  <li rel="init-5" class='queued' data-pegasaas-time='20'><i class='fa fa-fw'></i> Submitting Optimzation Requests</li>
				  <li rel="init-6" class='queued' data-pegasaas-time='15'><i class='fa fa-fw'></i> Optimizing Images</li>
				  <li rel="init-7" class='queued' data-pegasaas-time='15'><i class='fa fa-fw'></i> Fetching Completed Optimizations</li>
				  <li rel="init-8" class='queued' data-pegasaas-time='15'><i class='fa fa-fw'></i> Initiating Performance Scans</li>
				  <li rel="init-9" class='queued' data-pegasaas-time='15' data-pegasaas-skippable='1'><i class='fa fa-fw'></i> Initiating Baseline Scans</li>
				  <li rel="init-10" class='queued' data-pegasaas-time='10'><i class='fa fa-fw'></i> Waiting For Initial Scores</li>
				  <li rel="init-11" class='queued' data-pegasaas-time='10'><i class='fa fa-fw'></i> Preparing to Launch!</li>				  
			  				  
				  
			</ul>
		  </div>

		  
		  <div class='col-sm-4 text-left'>
			<ul class='text-left' id="initialization-sequence-item-descriptions"> 
				
				<li id="init-1" class='visible-description' style="opacity: 1;">
				  	<h3>Waking Up Pegasaas</h3>
					<p>We're sending word to Olympus that we need the help of a winged horse!</p>
					<p>That, and we're validating your API key.</p>
				</li>
				<li id="init-2">
					<h3>Asserting GZIP</h3>
					<p>GZIP is a compression method that allows your web pages, images, and resources, to be transferred faster.</p>
					<p>It is supported by all modern web browsers, and can reduce the file sizes (and subsequently load time) by up to 75%!</p>
				</li>
				  <li id="init-3">
					<h3>Browser Caching</h3>
					<p>By leveraging browser caching, secondary loads of CSS, and JS, and images can be made almost instantly.</p>
				</li>
				<li id="init-4">
					<h3>Page Caching</h3>
					<p>We use the very fastest technique to server a cached copy of your HTML, by adding special instructions to your web server's control file.</p>
				</li>
				<li id="init-5">
					<h3>Web Performance Optimization Requests</h3>
					<p>To achieve the fastest possible document load time, we apply over 20 different web performance methods and mechanisms to your web pages.</p>
					<p>The Pegasaas API auto-detects and injects the Critical CSS for your web pages, applies optimizations based upon the needs of your site, and then submits the optimized HTML back to your website to be cached.  The entire process takes less than 15 seconds per page.</p>
				</li>
								  
				<li id="init-6">
					<h3>Basic Image Optimization</h3>
					<p>Images account for the largest part of your web pages, and often the images are far too large for their intended use.</p>
					<p>With Pegasaas Accelerator WP, you get <?php if ($pegasaas->settings['settings']['basic_image_optimization'] && $pegasaas->settings['settings']['basic_image_optimization']['images_per_month'] != 9999) { print $pegasaas->settings['settings']['basic_image_optimization']['images_per_month']; ?> image optimizations per month<?php } else { ?> image optimization credits<?php } ?>.  If you need more, you can always upgrade to Pegsaas Accelerator WP PRO.</p>
			  	</li>
						
				<li id="init-7">
			  		<h3>Fetching Initial Page Optimizations</h3>
					<p>It's time to grab the first page optimizations and save them into cache.  If you make a change to your page, or any of the global site settings, the optimizations will automatically be cleared.</p>
					<p>When you're ready to re-optimize your page, just click the "optimize" option on the WordPress Pages or Posts panel.</p>
			  	</li>


				<li id="init-8">
			    	<h3>PageSpeed Scans</h3>
			  		<p>This is where we analyze (up to 10 of your pages) how well your pages are now doing.  This scan can take about a minute/page, but it happens in the background.</p>
					<p>We'll get the interface loaded for you once we have our first set of scans complete.</p>	
			  	</li>
				<li id="init-9">
			    	<h3>Benchmark PageSpeed Scans</h3>
			  		<p>It's good to know where you've come from, which is why we also take a scan of your un-optimized version of your page.</p>
					<p>These 'benchmark' scans, as we call them, take a little longer to produce, because they happen on un-cached pages.</p>
					<p>In order to not overload your web server, we "dial back" the rate at which these Benchmark Scans are requested.</p>
			  	</li>
				<li id="init-10">
					<span id="waiting-to-complete">
			     	<h3>Coffee Time!</h3>
			  		<p>This is where we wait for the first couple of scans to finish completing.</p>
				 	<p>This could take a few minutes, or it may be done very quickly -- it all depends on how busy our API is at the moment.</p>
					<p>If this step takes longer than 15 minutes, please  <a href='?page=pegasaas-accelerator&skip=to-support'>initiate a support ticket</a> so that we may investigate.</p>
			  		</span>
					<span id="installation-hung" class="hidden">
			     	<h3>Initialization Problem</h3>
			  		<p>Our apologies, it looks like we had a problem with the initialization.</p>
				 	<p>Olympus has already been notified, and will be investigating the issue shortly.</p>
					<p>To launch an official investigation and get notified when a resolution is in place, please <a href='?page=pegasaas-accelerator&skip=to-support'>initiate a support ticket</a> so that we may investigate.</p>
					
					</span>
				</li>
				<li id="init-11">
			     	<h3>Time to grab the reigns!</h3>
			  		<p>Here we go!  Just initializing the interface now...!</p>
			  	</li>			 
			  
			</ul>	  
			
		  </div>

		</div>
<script>

		var total_of_percent = 0;
		var prepping_done = false;
	    var installation_hung = false;
	    var optimizations_queued = false;
	    var optimizations_complete = false;
		var time_since_last_nudge = 60;
		var time_since_last_prepping_check = 30;
		var api_key_valid = true;
		var installation_status = true;
	function update_initialization_sequence() {
		
		if (!prepping_done) { 
			is_prepping_done();
		}
		
		if (total_of_percent == 0) {
			jQuery("#initialization-sequence-items li").each(function() { total_of_percent = total_of_percent + parseInt(jQuery(this).attr("data-pegasaas-time")); });
		} 
		
		var total_of_percent_remaining = 0;
		jQuery("#initialization-sequence-items li.queued").each(function() { total_of_percent_remaining = total_of_percent_remaining + parseInt(jQuery(this).attr("data-pegasaas-time")); });

		var percent_remaining = Math.round(100*(total_of_percent - total_of_percent_remaining)/total_of_percent) ;
		var queued_items_remaining = jQuery("#initialization-sequence-items li.queued").length;
				

		if (queued_items_remaining > 0 || prepping_done) { 
		
			jQuery(".vertical-progress .progress").height(percent_remaining + "%");

			jQuery("#initialization-sequence-items li.done-done").css("display", "none");
			jQuery(".initialization-sequence h4").html(percent_remaining + "%");
			jQuery("#initialization-sequence-items li.done").removeClass("done").addClass("done-done");


			jQuery("#initialization-sequence-items li.pending").removeClass("pending").addClass("done");

			jQuery("#initialization-sequence-items li.pending-next").first().addClass("pending").removeClass("pending-next");
			jQuery("#initialization-sequence-items li.queued").first().addClass("pending-next").removeClass("queued");






			jQuery("#initialization-sequence-items li.done-done").animate({opacity: 0, height: 0}, delay * .5 );
			jQuery("#initialization-sequence-items li.done").animate({opacity: 0.5}, delay  );

		}
		
		var items_remaining = jQuery("#initialization-sequence-items li.pending-next").length;
		var delay = jQuery("#initialization-sequence-items li.pending").first().attr("data-pegasaas-time") * 1000;
		var can_skip = jQuery("#initialization-sequence-items li.pending").first().attr("data-pegasaas-skippable")  == 1;		
		
		
		time_since_last_nudge = time_since_last_nudge + (delay / 1000);
		time_since_last_prepping_check = time_since_last_prepping_check + (delay / 1000);
		
		if (prepping_done) {
			
			console.log("Pegasaas: Prepping Complete");
			if (can_skip) {
				delay = 1000;
			}
		} else if (installation_hung) {
			console.log("Pegasaas: Installation Possibly Hung");
		} else {
			console.log("Pegasaas: Prepping Still In Progress");

		}
		
		if (items_remaining > 0) {
		
			
			jQuery("#initialization-sequence-item-descriptions li").animate({opacity: 0}, 500  );
			jQuery("#initialization-sequence-item-descriptions li").removeClass("visible-description");
			
			var item_description_id = jQuery("#initialization-sequence-items li.pending").attr("rel");
			jQuery("#" + item_description_id).addClass("visible-description");
			jQuery("#" + item_description_id).animate({opacity: 1}, 500  );
			
			
			
			
			if (installation_hung && items_remaining == 1 && queued_items_remaining == 0) {
				jQuery.post(ajaxurl, 
						{ 'action': 'pegasaas_notify_hung_initialization', 
						  'api_key': '<?php echo $pegasaas->settings['api_key']; ?>'
						}, function() { console.log("Pegasaas: Notified Olympus Of Hung Initialization");});
	
				jQuery("#initialization-sequence-item-descriptions li").last().prev().animate({opacity: 1}, 0  ).addClass("visible-description");
				jQuery("#waiting-to-complete").addClass("hidden");
				jQuery("#installation-hung").removeClass("hidden");
				jQuery("#initialization-percent").html("ERROR").addClass("hidden");
				jQuery(".js-rotating").unbind().removeData();
				jQuery(".js-rotating").removeClass("morphext");
				jQuery("#initialization-title").html("INITIALIZATION").addClass("hidden");
				jQuery(".initialization-sequence .col-sm-4.text-right").addClass("hidden");
				jQuery(".initialization-sequence .col-sm-2").addClass("col-sm-4").removeClass("col-sm-2");
				jQuery("#initialization-sequence-item-descriptions").removeClass("text-left").addClass("text-center");
				jQuery(".stay-or-go-container").addClass("hidden");
				
				
			} else {
				setTimeout("update_initialization_sequence()", delay);
			}
		} else {
			if (!prepping_done) {
				//setTimeout("update_initialization_sequence()", delay);
			} else {
				document.location.href=document.location.href + "";
			}
		}
	}
		
		
		function is_prepping_done() {
			if (time_since_last_prepping_check >= 30) {
				time_since_last_prepping_check = 0;
				jQuery.post(ajaxurl, 
						{ 'action': 'pegasaas_is_prepping_done', 
						  'api_key': '<?php echo $pegasaas->settings['api_key']; ?>'
						}, 
						function(data) {
							installation_status = data;
							api_key_valid = true;
							if (data == 3) {
								prepping_done = true;
							installation_hung = false;
							} else if (data == -1) {
								prepping_done = false;
								installation_hung = true;
							} else if (data == -2) {
								prepping_done = false;
								api_key_valid = false;
							} else {
								if (data == 2) {
									installation_hung = false;
									optimizations_complete = true;
								} else if (data == 1) {
									installation_hung = false;
									optimizations_queued = true;
								}
								prepping_done = false;
					 			if (time_since_last_nudge >= 60) {
					 				nudge_server();
								} 
					
					
							}
						});
			}
		}
		function nudge_server() {
			jQuery.post("admin.php?page=pegasaas-accelerator", 
						{ 'output': 'raw'}, 
						function(data) { console.log("Pegasaas: Nudged Server"); });
			
			time_since_last_nudge = 0;
		}
		nudge_server();
	
		setTimeout("update_initialization_sequence()", 10000);

		
		
	</script>
		<?php } ?>
	</div>
<?php } ?>