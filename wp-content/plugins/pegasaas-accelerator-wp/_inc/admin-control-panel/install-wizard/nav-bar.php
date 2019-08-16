
<div class="stepwizard">
    		<div class="stepwizard-row setup-panel <?php if ($pegasaas->cache->cloudflare_exists() && !$pegasaas->cache->cloudflare_credentials_valid()) { ?>stepwizard-row-7<?php } ?>">
      			<div class="stepwizard-step">
        			<a href="#step-start" type="button" class="btn <?php if ($api_connection_error) { ?>btn-default<?php } else { ?>btn-primary<?php } ?> btn-circle" <?php if ($api_connection_error) { ?>disabled='disabled']<?php } ?>>1</a>
        			<p><?php _e("Start", "pegasaas-accelerator"); ?></p>
      			</div>	
      			<div class="stepwizard-step">
        			<a href="#step-ui" type="button" class="btn btn-default btn-circle"  disabled="disabled">2</a>
        			<p><?php _e("Interface", "pegasaas-accelerator"); ?></p>
      			</div>	
      			<div class="stepwizard-step">
        			<a href="#step-ux" type="button" class="btn btn-default btn-circle"  disabled="disabled">3</a>
        			<p><?php _e("Experience", "pegasaas-accelerator"); ?></p>
      			</div>					
      			<div class="stepwizard-step">
        			<a href="#step-api" type="button" class="btn btn-default btn-circle"  disabled="disabled">4</a>
        			<p><?php _e("API Key", "pegasaas-accelerator"); ?></p>
      			</div>
      			<div class="stepwizard-step">
					<a href="#step-terms" type="button" class="btn btn-default btn-circle"  disabled="disabled">5</a>
        			<p><?php _e("Terms of Service", "pegasaas-accelerator"); ?></p>
      			</div>
				<?php if ($pegasaas->cache->cloudflare_exists() && !$pegasaas->cache->cloudflare_credentials_valid()) { ?>
      			<div class="stepwizard-step">
					<a href="#step-cloudflare" type="button" class="btn btn-default btn-circle"  disabled="disabled">6</a>
        			<p><?php _e("Cloudflare", "pegasaas-accelerator"); ?></p>
      			</div>	
				<div class="stepwizard-step">
					<a href="#step-config" type="button" class="btn btn-default btn-circle" disabled="disabled">7</a>
        			<p><?php _e("Configuration", "pegasaas-accelerator"); ?></p>
      			</div>
				<?php } else { ?>
				<div class="stepwizard-step">
					<a href="#step-config" type="button" class="btn <?php if (!$api_connection_error) { ?>btn-default<?php } else { ?>btn-primary<?php } ?> btn-circle"  <?php if (!$api_connection_error) { ?>disabled="disabled"<?php } ?>>6</a>
        			<p><?php _e("Configuration", "pegasaas-accelerator"); ?></p>
      			</div>
				<?php } ?>
      		</div>
    	</div>