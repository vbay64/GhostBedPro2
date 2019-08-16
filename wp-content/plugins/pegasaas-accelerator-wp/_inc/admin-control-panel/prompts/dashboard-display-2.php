<?php 

if ($pegasaas->settings['status'] > 0 ) { ?>

	

<div  class='col-xs-12 col-sm-6 col-sm-offset-3 col-lg-6 col-lg-offset-3' > 

		<div class='primary-gauge'>
			<div id="pegasaas-site-speed-chart">
			<div id="speed-chart-bg-1" class='circular-progress-bar' data-percent="<?php echo $score_data['mobile_score']; ?>" data-duration="1000" data-color="#232c30,#4B5F67"></div>
			<div id="speed-chart-bg-2" class='circular-progress-bar' data-percent="<?php echo $score_data['mobile_score']; ?>" data-duration="1000" data-color="#232c30,#4B5F67"></div>
			
				<canvas width="150" height="150" id="mobile-chart" class='mobile-only'></canvas>
				<canvas width="150" height="150" id="desktop-chart" class='desktop-only'></canvas>
				<?php if (sizeof($score_data['analytics_detected']) > 0) { ?>
				<span class='analytics-detected-container fade'><i class="material-icons analytics-detected"
				     data-toggle='popover' 
										  data-html='true' 
										  data-placement='bottom'
						   				  data-trigger='click'
										  title='Slow Loading Analytics Scripts Detected' 
										  data-content='It appears that you have analytics <?php if (in_array("Google Tag Manager", $score_data['analytics_detected'])) { print "and tag manager"; } ?> scripts that are included in your page, which could be causing your pages to load slowly and give you a poor PageSpeed score..<br/><br/>You should consider use of these services carefuly and remove any that are not considered critical to the operation of your business.<br><br>To learn more, please read our <a href="https://pegasaas.com/analytics-and-tag-managers-and-their-impact-on-web-performance/" target="_blank">article about "Analytics and Tag Managers and Their Impact on Web Performance"</a>.<br/><br/>Services Detected:<br/><br/><?php foreach ($score_data['analytics_detected'] as $platform) { echo $platform."<br>"; } ?>'
				  >notification_important</i>
				</span>	
				<script>jQuery(document).ready(function() { jQuery(".analytics-detected-container").addClass("in") });</script>
				<?php } ?>
				<?php if ($pegasaas->interface->get_interface_load_time('dashboard') > 3.5) { ?>
				<span class='slow-server-resources-detected-container fade'><i class="material-icons slow-server-resources-detected"
				     data-toggle='popover' 
										  data-html='true' 
										  data-placement='bottom'
						   				  data-trigger='click'
										  title='Slow Server Detected' 
										  data-content='Your WordPress dashboard recently took <?php 
											echo number_format($pegasaas->interface->get_interface_load_time('dashboard'), 1, '.', ''); 
					?> seconds to load.  This may impact the ability for the plugin to optimize your website.<br><br>If you continue to see this warning, consider taking the following possible solutions:<br/><br/><ul><li>Reduce the number of installed and active plugins</li><li>Install and run WP-Optimize plugin</li><li>Move to faster web hosting</li></ul>'
									  >timelapse</i>
				</span>	
				<script>jQuery(document).ready(function() { jQuery(".slow-server-resources-detected-container").addClass("in") });</script>
				<?php } ?>				
				<div id="pegasaas-site-speed-display">
					<span class='mobile-only'><?php echo $score_data['mobile_score'];  ?></span>
					<span class='desktop-only'><?php echo $score_data['desktop_score'];  ?></span>
						
				</div>
						<div class='primary-gauge-title'>Average <span class='mobile-only'>Mobile</span><span class='desktop-only'>Desktop</span> PageSpeed Score
				<span class='mobile-only'>
				<i class=' fa fa-question-circle' 
										  data-toggle='popover' 
										  data-html='true' 
										  data-placement='bottom'
										  data-trigger='click hover'
										  title='Average Mobile PageSpeed Score' 
										  data-content='This score represents the average mobile PageSpeed score for all pages in your site that have been scanned. <br><br>It is more difficult to achieve a fast Mobile PageSpeed score because mobile devices are slower.  Mobile PageSpeed scores are scored based upon a device connecting at 3G speeds.'></i>
							</span>
							<span>
				
								<i class='desktop-only fa fa-question-circle' 
										  data-toggle='popover' 
										  data-html='true' 
										  data-placement='bottom'
						   				  data-trigger='click hover'
										  title='Average Desktop PageSpeed Score' 
										  data-content='This score represents the average desktop PageSpeed score for all pages in your site that have been scanned. <br><br>It is easer to achieve a higher Desktop PageSpeed score as desktop computers a faster and have a faster Internet connection.'></i>
					</span>
				</div>

		<?php
				
							
				$benchmark_data['mobile_score_change'] = $benchmark_data['mobile_score'] - $score_data['mobile_score'];
				$benchmark_data['desktop_score_change'] = $benchmark_data['desktop_score'] - $score_data['desktop_score'];
				if ($benchmark_data['mobile_score_change'] > 0) {
					$primary_change_icon_mobile = 'fa-long-arrow-down';
					$primary_change_icon_mobile = 'fa-minus';
				} else {
					$primary_change_icon_mobile = 'fa-long-arrow-up'; 
					$primary_change_icon_mobile = 'fa-plus'; 

					$benchmark_data['mobile_score_change'] = number_format($benchmark_data['mobile_score_change'] * -1, 1, '.', '');
				}
				
				if ($benchmark_data['desktop_score_change'] > 0) {
					$primary_change_icon_desktop = 'fa-long-arrow-down';
					$primary_change_icon_desktop = 'fa-minus';
				} else {
					$primary_change_icon_desktop = 'fa-long-arrow-up'; 
					$primary_change_icon_desktop = 'fa-plus'; 
					$benchmark_data['desktop_score_change'] = number_format($benchmark_data['desktop_score_change'] * -1, 1, '.', '');
				}				
				?>
				
  				<div class='primary-gauge-reference mobile-only'>
					<div class='pgr-l'><span class='pgrlscore'><?php echo $benchmark_data['mobile_score']; ?></span></div>
					<!--
					<div class='pgr-c'><i class='fa fa-question' 
										  data-toggle='popover' 
										  data-html='true' 
										  data-placement='bottom'
										  data-trigger='click hover'
										  title='Average Mobile PageSpeed Score' 
										  data-content='This score represents the average mobile PageSpeed score for all pages in your site that have been scanned. <br><br>Mobile PageSpeed score is more important than Desktop PageSpeed score.<br/><br/>  The number to the <b>left</b> of the (?) is the average Mobile PageSpeed score <b>prior</b> to optimization.<br/><br> The number to the <b>right</b> is the change in mobile PageSpeed score.<br><br>A positive change (good) will be shown with a green up arrow.  A negative change (bad) will be shown with a red down arrow.'></i></div>
					-->
						<div class='pgr-r'><i class='fa <?php echo $primary_change_icon_mobile; ?>'></i> <?php echo number_format($benchmark_data['mobile_score_change'], 0, '.', ','); ?></div>
				</div>


  				<div class='primary-gauge-reference desktop-only'>
					<div class='pgr-l'><span class='pgrlscore'><?php echo $benchmark_data['desktop_score']; ?></span></div>
					<!--
					<div class='pgr-c'>
						<i class='fa fa-question' 
										  data-toggle='popover' 
										  data-html='true' 
										  data-placement='bottom'
						   				  data-trigger='click hover'
										  title='Average Desktop PageSpeed Score' 
										  data-content='This score represents the average desktop PageSpeed score for all pages in your site that have been scanned. <br><br>Desktop PageSpeed score is not as important as the Mobile PageSpeed score.<br/><br/>  The number to the <b>left</b> of the (?) is the average Desktop PageSpeed score <b>prior</b> to optimization.<br/><br> The number to the <b>right</b> is the change in desktop PageSpeed score.<br><br>A positive change (good) will be shown with a green up arrow.  A negative change (bad) will be shown with a red down arrow.'></i>
					</div>
-->					
<div class='pgr-r'><i class='fa <?php echo $primary_change_icon_desktop; ?>'></i> <?php echo number_format($benchmark_data['desktop_score_change'], 0, '.', ','); ?></div>
				</div>
				
		<div class="mode-switcher">
			
		  <p class="fieldset">
				<input type="radio" name="mode" value="mobile" id="mobile" <?php if ($view_mode == "mobile-mode") { print "checked"; } ?>>
				<label for="mobile"><i class='<?php echo PEGASAAS_MOBILE_ICON_CLASS; ?>'></i> Mobile</label>
			  
				<input type="radio" name="mode" value="desktop" id="desktop" <?php if ($view_mode == "desktop-mode") { print "checked"; } ?>>
			    <label for="desktop"><i class='<?php echo PEGASAAS_DESKTOP_ICON_CLASS; ?>'></i> Desktop</label>
			  <!--
				<input type="radio" name="mode" value="both" id="both" <?php if ($view_mode == "multi-mode") { print "checked"; } ?>>
				<label for="both">Both</label>
			  -->
				<span class="mode-switch"></span>
			</p>
		</div> 

				
		
		</div>
	
				<div id="pegasaas-accelerator-pages-accelerated-container" class='small-gauge'> 
					<div class='circular-progress-bar-container'>
						<div class='circular-progress-bar' data-percent="100" data-duration="2000" data-color="#232c30,#4B5F67" data-content=''></div>
						<div class='circular-progress-bar circular-progress-inner' data-percent="55" data-duration="1000" data-color="transparent,#101516" data-content=''></div>
					</div>
					<div class='small-gauge-value'>
					<?php echo ($pages_accelerated['accelerated']+$pages_accelerated['pending']); ?>
					</div>
					<div class='small-gauge-reference'>
					  <div class='sgr-l'><?php echo ($pages_accelerated['accelerated'] + $pages_accelerated['pending'] + $pages_accelerated['not_accelerated']);  ?></div>
						<div class='sgr-c'>
							<i class='fa fa-question' 
										  data-toggle='popover' 
										  data-html='true' 
										  data-placement='bottom' 
							   			  data-trigger='click hover'
										  title='<?php if ($pegasaas->is_standard()) { _e("Acceleration Enabled", 'pegasaas-accelerator'); } else { _e("Pages Accelerated", 'pegasaas-accelerator'); } ?>' 
										  data-content='This number indicates the total number of pages that have acceleration enabled.<br><br>The number to the left is the total number of pages in your site.<br/><br/>The percentage shown on the right represents the total amount of your site that is has coverage.'></i>
						
							
							</div>
						<div class='sgr-r'><?php echo number_format( 100 *(($pages_accelerated['accelerated']+ $pages_accelerated['pending']) / ($pages_accelerated['accelerated']+ $pages_accelerated['not_accelerated'] + $pages_accelerated['pending'])), 0, '.', ''); ?>%</div>
					</div>
					<div class='small-gauge-title'>
						
							<?php _e("Acceleration Enabled", 'pegasaas-accelerator'); ?>
						
					</div>
  				</div>						
			
			
 				<div id="pegasaas-accelerator-pages-cached-container" class='small-gauge'> 
					<div class='circular-progress-bar-container'>
						<div class='circular-progress-bar' data-percent="100" data-duration="2000" data-color="#232c30,#4B5F67" data-content=''></div>
						<div class='circular-progress-bar circular-progress-inner' data-percent="55" data-duration="1000" data-color="transparent,#101516" data-content=''></div>
					</div>
					<div class='small-gauge-value'>
					<?php echo ($pages_accelerated['accelerated']); ?>
					</div>
					<div class='small-gauge-reference'>
					  <div class='sgr-l'><?php echo ($pages_accelerated['accelerated'] + $pages_accelerated['pending']);  ?></div>
						<div class='sgr-c'>
							<i class='fa fa-question' 
										  data-toggle='popover' 
										  data-html='true' 
										  data-placement='bottom' 
							   			data-trigger='click hover'
										  title='<?php if ($pegasaas->is_standard()) { _e("Pages Optimized", 'pegasaas-accelerator'); } else { _e("Pages Cached", 'pegasaas-accelerator'); } ?>' 
										  data-content='This number indicates the total number of pages that have been optimized and cached for maximum performance.<br><br>The number to the left is the total number of pages in your site that have acceleration enabled.<br/><br/>The percentage shown on the right represents the total amount of your site that is fully optimized.'></i>
</div>
						<div class='sgr-r'><?php echo number_format( 100 *($pages_accelerated['accelerated'] / ($pages_accelerated['accelerated'] + $pages_accelerated['pending'])), 0, '.', ''); ?>%</div>
					</div>
					<div class='small-gauge-title'><?php if ($pegasaas->is_standard()) { _e("Pages Optimized", 'pegasaas-accelerator'); } else { _e("Pages Cached", 'pegasaas-accelerator'); } ?></div>
  				</div>			
			
	
		
		</div>
	</div>

<?php 
									
										 if (isset($pegasaas->settings['limits']['monthly_optimizations']) || isset($pegasaas->settings['settings']['basic_image_optimization'])) {  ?>
<div class='col-xs-12 col-lg-1 col-lg-offset-2'>
	<?php if (isset($pegasaas->settings['limits']['monthly_optimizations'])) {
	
					$percent_used = (($pegasaas->settings['limits']['monthly_optimizations'] - $pegasaas->settings['limits']['monthly_optimizations_remaining']) / $pegasaas->settings['limits']['monthly_optimizations']) * 100;
					$days_left_in_month = date("t") - date("j") + 1;
					$guage_color = "#101516";
					if ($percent_used > 90) {
						$guage_color = "#c00";
					} else if ($percent_used > 75) {
						$guage_color = "#f0ad4e";
					}
				
	?>	
	<div class='row'>
			
			<div class='col-xs-12'>
				<div class='small-gauge'> 
					<div class='circular-progress-bar-container'>
						<div class='circular-progress-bar' data-percent="100" data-duration="2000" data-color="#232c30,#4B5F67" data-content=''></div>
						<div class='circular-progress-bar circular-progress-inner' data-percent="55" data-duration="1000" data-color="transparent,<?php print $guage_color; ?>" data-content=''></div>
					</div>
					<div class='small-gauge-value'>
					<span id='credits-remaining'><?php echo $pegasaas->settings['limits']['monthly_optimizations_remaining']; ?></span><span class='of-total-credits'>/<?php echo $pegasaas->settings['limits']['monthly_optimizations']; ?></span>
					</div>
					<div class='small-gauge-reference'>
						<a rel="opopener noreferrer" target="_blank" class="btn btn-xs btn-success" href='https://pegasaas.com/upgrade/?utm_source=pegasaas-accelerator-lite-dashboard-optimization-stat&upgrade_key=<?php echo $pegasaas->settings['api_key']; ?>-<?php echo $pegasaas->settings['installation_id']; ?>&site=<?php echo $pegasaas->utils->get_http_host(); ?>&current=<?php echo $pegasaas->settings['subscription']; ?>'><?php echo __("Upgrade", "pegasaas-accelerator"); ?></a>					
					</div>
					<div class='small-gauge-title'><?php echo __("Page Optimizations Remaining", "pegasaas-accelerator"); ?></div>
  				</div>
			</div>
		
	  </div>
	<?php } ?>
	<?php if (isset($pegasaas->settings['settings']['basic_image_optimization']) && $pegasaas->settings['settings']['basic_image_optimization']['images_per_month'] != 9999) {
					
					$stats = $pegasaas->cache->get_basic_image_cache_stats();	
					$image_optimizations_remaining = $pegasaas->settings['settings']['basic_image_optimization']['images_per_month'] - $stats['optimizations_so_far_this_month']	;
					
					$days_left_in_month = date("t") - date("j") + 1;
					$guage_color = "#101516";
					if ($stats['percentage_of_use'] > 90) {
						$guage_color = "#c00";
					} else if ($stats['percentage_of_use'] > 75) {
						$guage_color = "#f0ad4e";
					}
	?>	
	<div class='row' >
			
			<div class='col-xs-12'>
				<div class='small-gauge'> 
					<div class='circular-progress-bar-container'>
						<div class='circular-progress-bar' data-percent="100" data-duration="2000" data-color="#232c30,#4B5F67" data-content=''></div>
						<div class='circular-progress-bar circular-progress-inner' data-percent="55" data-duration="1000" data-color="transparent,<?php print $guage_color; ?>" data-content=''></div>
					</div>
					<div class='small-gauge-value'>

					<?php echo $image_optimizations_remaining; ?><span>/<?php echo $pegasaas->settings['settings']['basic_image_optimization']['images_per_month']; ?></span>
					</div>
					<div class='small-gauge-reference'>
						<a rel="opopener noreferrer" target="_blank" class="btn btn-xs btn-success" href='https://pegasaas.com/upgrade/?utm_source=pegasaas-accelerator-lite-dashboard-image-stat&upgrade_key=<?php echo $pegasaas->settings['api_key']; ?>-<?php echo $pegasaas->settings['installation_id']; ?>&site=<?php echo $pegasaas->utils->get_http_host(); ?>&current=<?php echo $pegasaas->settings['subscription']; ?>'><?php echo __("Upgrade", "pegasaas-accelerator"); ?></a>					
					</div>
					<div class='small-gauge-title'><?php echo __("Image Optimizations Remaining", "pegasaas-accelerator"); ?></div>
  				</div>
			</div>
		
	  </div>
	<?php } ?>	
	</div>

<?php } ?>
<!--
<?php
  $timing_gauges[] = array("title" => "Load Time Reduction");
  $timing_gauges[] = array("title" => "Lifetime Saved This Month");
  $timing_gauges[] = array("title" => "Total LIfetime saved");
?>
	<div class='col-xs-12 col-lg-2 col-lg-offset-2'>
		<div class='row'>
		<?php foreach ($timing_gauges as $gauge) { ?>
			<div class='col-xs-4 col-lg-12'>
		 		<div class='small-gauge'>
		   			<?php echo $gauge['title']; ?>
		 		</div>
			</div>
		<?php } ?>
	  </div>
	</div>
-->
</div> <!-- close row that was opened in parent -->
<?php
										 
		 				   								 
  $performance_gauges = $pegasaas->scanner->get_site_performance_metrics();
  $rating_color["fast"] = "#5cb85c";
  $rating_color["average"] = "#101516";
  $rating_color["slow"] = "#c00";
?>
<div class='row' id="web-performance-metrics">
	<div class='col-lg-2 col-md-hidden'></div>
	<div class='col-xs-12 col-lg-8'>
		<div class='row'>
		<?php foreach ($performance_gauges['mobile'] as $index => $gauge) {
	 
	 
	  		if ($gauge['value'] == 'nan') {
				continue;
			}
			if ($index == "time-to-first-byte") { 
				$precision = 0;
			} else {
				$precision = 1;
			}
			if ($gauge['change'] > 0) {
				$gauge['icon'] = 'fa-long-arrow-up';
			} else {
				$gauge['icon'] = 'fa-long-arrow-down'; 
				$gauge['change'] = number_format($gauge['change'] * -1, $precision, '.', '');
			}
			$desktop_gauge = $performance_gauges['desktop']["$index"];
			if ($desktop_gauge['change'] > 0) {
				$desktop_gauge['icon'] = 'fa-long-arrow-up';
			} else {
				$desktop_gauge['icon'] = 'fa-long-arrow-down'; 
				$desktop_gauge['change'] = number_format($desktop_gauge['change'] * -1, $precision, '.', '');
			}			
			?>
			<div class='col-xs-4 col-sm-4 col-md-2 '>
 				<div class='small-gauge mobile-only'> 
					<div class='circular-progress-bar-container'>
						<div class='circular-progress-bar' data-percent="100" data-duration="2000" data-color="#232c30,#4B5F67" data-content=''></div>
						<div class='circular-progress-bar circular-progress-inner' data-percent="55" data-duration="1000" data-color="transparent,<?php $rating = $gauge['rating']; print $rating_color["{$rating}"]; ?>" data-content=''></div>
					</div>
					<div class='small-gauge-value'>
					<?php echo $gauge['value']; ?><span><?php echo $gauge['unit']; ?></span>
					</div>
					<div class='small-gauge-reference'>
					  <div class='sgr-l'><?php echo $gauge['before']; ?></div>
						<div class='sgr-c'>
														<i class='fa fa-question' 
										  data-toggle='popover' 
										  data-html='true' 
										  data-placement='bottom' 
										  data-trigger='click hover'
										  title='<?php _e($gauge['title']); ?>' 
										  data-content="<?php echo htmlentities($gauge['description']); ?><br/><br/>To get a FAST <?php _e($gauge['title']); ?> score, keep this metric to under <?php echo $performance_gauges['metrics']["$index"]['fast'].$gauge['unit']; ?>.<br><br>The number to the left shows the average <?php _e($gauge['title']); ?> prior to optimization.<br/><br/>The number to the right shows the average change in time."></i>

							
							</div>
						<div class='sgr-r'><i class='fa <?php echo $gauge['icon']; ?>'></i> <?php echo $gauge['change']; ?></div>
					</div>
					<div class='small-gauge-title'><?php echo $gauge['title']; ?></div>
  				</div>
				<div class='small-gauge desktop-only'> 
					<div class='circular-progress-bar-container'>
						<div class='circular-progress-bar' data-percent="100" data-duration="2000" data-color="#232c30,#4B5F67" data-content=''></div>
						<div class='circular-progress-bar circular-progress-inner' data-percent="55" data-duration="1000" data-color="transparent,<?php $rating = $desktop_gauge['rating']; print $rating_color["{$rating}"]; ?>" data-content=''></div>
					</div>
					<div class='small-gauge-value'>
					<?php echo $desktop_gauge['value']; ?><span><?php echo $desktop_gauge['unit']; ?></span>
					</div>
					<div class='small-gauge-reference'>
					  <div class='sgr-l'><?php echo $desktop_gauge['before']; ?></div>
						<div class='sgr-c'>
																				<i class='fa fa-question' 
										  data-toggle='popover' 
										  data-html='true' 
										  data-placement='bottom' 
										  data-trigger='click hover'
										  title='<?php _e($gauge['title']); ?>' 
										  data-content="<?php echo htmlentities($gauge['description']); ?><br/><br/>To get a FAST <?php _e($gauge['title']); ?> score, keep this metric to under <?php echo $performance_gauges['metrics']["$index"]['fast'].$gauge['unit']; ?>.<br><br>The number to the left shows the average <?php _e($gauge['title']); ?> prior to optimization.<br/><br/>The number to the right shows the average change in time."></i>

							
							</div>
						<div class='sgr-r'><i class='fa <?php echo $desktop_gauge['icon']; ?>'></i> <?php echo $desktop_gauge['change']; ?></div>
					</div>
					<div class='small-gauge-title'><?php echo $desktop_gauge['title']; ?></div>
  				</div>				
  			</div>
			
		<?php } ?>
		</div>
	</div>
	<div class='col-sm-2 col-xs-hidden'></div>
</div>

<script>

	jQuery(".circular-progress-bar").loading();
</script>

<?php }  else { ?>
<div class='text-center diagnostic-mode-container'>
<h3>Diagnostic Mode</h3>
<p>Pegasaas is currently 'disabled' and is in 'diagnostic mode'.  This means that your pages will not be accelerated if requested by a visitor.</p>
<p>Diagnostic mode may be requested during troubleshooting by Pegasaas support.</p>
	</div>
<?php } 

		
?>
