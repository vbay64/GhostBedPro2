<?php

if ( isset($_GET['accelerate']) && $_GET['accelerate']=="off" ) {
	header_remove("Content-Encoding");
} 


$GLOBALS['pegasaas_page_start_time'] = array_sum(explode(' ', microtime()));


require_once(PEGASAAS_ACCELERATOR_DIR."_inc/classes/pegasaas-accelerator.class.php");
require_once(PEGASAAS_ACCELERATOR_DIR."_inc/classes/pegasaas-interface.class.php");
require_once(PEGASAAS_ACCELERATOR_DIR."_inc/classes/pegasaas-cache.class.php");
require_once(PEGASAAS_ACCELERATOR_DIR."_inc/classes/pegasaas-api.class.php");
require_once(PEGASAAS_ACCELERATOR_DIR."_inc/classes/pegasaas-utils.class.php");
require_once(PEGASAAS_ACCELERATOR_DIR."_inc/classes/pegasaas-scanner.class.php");
require_once(PEGASAAS_ACCELERATOR_DIR."_inc/classes/pegasaas-deferment.class.php");
require_once(PEGASAAS_ACCELERATOR_DIR."_inc/classes/pegasaas-db.class.php");
require_once(PEGASAAS_ACCELERATOR_DIR."_inc/classes/pegasaas-hermes.class.php");


?>