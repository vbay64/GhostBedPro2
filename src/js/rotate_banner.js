$(document).ready(function() {
    $('#laborblue').attr('href', '#');
    $('#laborblue').attr('data-toggle', 'modal');
    $('#laborblue').attr('data-target', '#LaborDayBundlePopover18');

    var myVar = setInterval(function(e) {
        if ($('#msg2').css('display') == 'none') {
            $("#msg1").slideToggle("fast", function() {
                $("#msg2").slideToggle("fast");
            });
        } else if ($('#msg1').css('display') == 'none') {
            $("#msg2").slideToggle("fast", function() {
                $("#msg1").slideToggle("fast");
            });
        }
    }, 6000);

    $('.banner-promo-scroll').on('click', function() {
        var desktop_src;
        var mobile_src;
        var link;
        var title;

        $('#msg2').css('display') == 'none' ?
            (desktop_src = "https://ghostbed.imgix.net/ghostbed/popover-Black-Friday-2019_up_to.jpg", mobile_src = "https://ghostbed.imgix.net/ghostbed/popover-Black-Friday-2019_up_to.jpg", link = "/mattress/the-ghostbed/", title = "Shop and Save up to $540 Off + Up to 4 Free Pillows!") :
            (desktop_src = "https://ghostbed.imgix.net/ghostbed/popover-BlackFriday-2019-999v2.jpg", mobile_src = "https://ghostbed.imgix.net/ghostbed/popover-BlackFriday-2019-999v2.jpg", link = "/bundles/", title = "Save up to $999 on a GhostBed Bundle!");


        changeSrc(desktop_src, mobile_src, link, title);
        //pass in 2 strings, one for the mobile, one for the deskop
        function changeSrc(d_src, m_src, link, title) {
            $('#LaborDayBundlePopover18').find('#desktop-pop').attr('src', d_src);
            $('#LaborDayBundlePopover18').find('#mobile-pop').attr('src', m_src);
            $("#LaborDayBundlePopover18 .modal-footer a").attr("href", link);
            $("#LaborDayBundlePopover18 .modal-footer a").attr("title", title);
        }
    });
});
