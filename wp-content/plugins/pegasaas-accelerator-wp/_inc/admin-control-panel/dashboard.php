<div class='pegasaas-dashboard <?php if ($pegasaas->settings['settings']['white_label']['status'] == 1) { print "pa-wl"; } ?> <?php if ($pegasaas->settings['settings']['display_level']['status'] == 0) { print "interface-novice"; } ?> <?php if ($pegasaas->settings['settings']['display_level']['status'] == 1) { print "interface-intermediate"; } ?>'>
<?php 

/***** do requirement checks ******/
	

$active_conflicting_plugins = $pegasaas->get_active_conflicting_plugins();
if ($pegasaas->cache->endurance_active()) {
	include "prompts/endurance-active.php";
	
} else if (!$pegasaas->utils->permalinks_active()) {
	include "prompts/permalinks-not-active.php";

} else if (false && $pegasaas->cache->mod_pagespeed_exists(get_option("pegasaas_mod_pagespeed_last_exists_query_result", false))) { 
	include "prompts/mod-pagespeed-exists.php";

} else if (false && $pegasaas->cache->cloudflare_exists() && !$pegasaas->cache->cloudflare_credentials_valid()) { 
	include "prompts/cloudflare-exists.php";

} else if (strstr($pegasaas->utils->get_http_host(), "localhost")) {
	include "prompts/localhost.php";

} else if (get_option("pegasaas_accelerator_ignore_ssl_warning", 0) == 0 && $pegasaas->utils->has_bad_certificate()) {
	include "prompts/has-bad-certificate.php";
	
} else if ($pegasaas->utils->wordfence_active_and_blocking()) {
	include "prompts/wordfence-active-and-blocking.php";
	
} else if ($pegasaas->utils->http_auth_active_and_blocking()) {
	include "prompts/http-auth-active-and-blocking.php";
	
} else if (sizeof($active_conflicting_plugins) > 0) { 
	include "prompts/conflicting-plugins.php";
	
} else if ($pegasaas->settings['status'] == -1 || !$pegasaas->settings  || $pegasaas->settings['api_key'] == "") {
	if ($pegasaas->are_write_permissions_insufficient()) {
		include "prompts/write-permissions-required.php";
	} else {
		include "install-wizard/install-wizard.php";
	}
} else { 
	
	
	 
	
	if (!$skip_to_support) {
		
		include "prompts/dashboard-interface-2.php";
	}

	if (!$prepping) { 
	
		include "prompts/main-interface.php";
	}
	
} 
?>
</div>