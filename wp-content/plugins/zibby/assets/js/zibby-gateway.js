(function(){
    jQuery(document).on('updated_checkout', function() {
        jQuery('.wc_payment_method').on('click', function(e) {

            var el = jQuery(e.target);
            var isGateway = typeof el.attr('for') !== 'undefined' && el.attr('for').indexOf('payment_method_') !== -1 ||
                            typeof el.attr('id')  !== 'undefined' && el.attr('id').indexOf('payment_method_') !== -1

            if (isGateway) {
                jQuery('body').trigger('update_checkout');
            }
        })
    })
})();
