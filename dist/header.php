<?php
/**
* The template for displaying the header
*
* Displays all of the head element and everything up until the page header div.
*
* @package Neve
* @since   1.0.0
*/

$header_classes = apply_filters( 'nv_header_classes', 'header' );
?>
<?php
//set headers to NOT cache a page
header("Cache-Control: no-cache, no-store, must-revalidate"); // HTTP 1.1.
header("Pragma: no-cache"); // HTTP 1.0.
header("Expires: 0"); // Proxies.
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>

    <!-- No Index (Demo Site) -->
    <meta name="robots" content="noindex">

    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="HandheldFriendly" content="true"/>

    <meta http-equiv="Cache-Control" content="no-cache" />
    <meta http-equiv="Pragma" content="no-cache" />

    <link rel="preconnect" href="//apis.google.com">
    <link rel="dns-prefetch" href="//apis.google.com">
    <link rel="preconnect" href="//cdnjs.cloudflare.com">
    <link rel="dns-prefetch" href="//cdnjs.cloudflare.com">
    <link rel="preconnect" href="//www.google.com">
    <link rel="dns-prefetch" href="//www.google.com">
    <link rel="preconnect" href="https://2wzy7w43us223kywo2jtmttl-wpengine.netdna-ssl.com">
    <link rel="dns-prefetch" href="https://2wzy7w43us223kywo2jtmttl-wpengine.netdna-ssl.com">

    <link rel="preconnect" href="//in.hotjar.com">
    <link rel="dns-prefetch" href="//in.hotjar.com">
    <link rel="preconnect" href="//www.zibby.com">
    <link rel="dns-prefetch" href="//www.zibby.com">
    <link rel="preconnect" href="//affirm.com">
    <link rel="dns-prefetch" href="//affirm.com">
    <link rel="preconnect" href="//zopim.com">
    <link rel="dns-prefetch" href="//zopim.com">
    <link rel="preconnect" href="//www.googletagmanager.com">
    <link rel="dns-prefetch" href="//www.googletagmanager.com">
    <link rel="preconnect" href="//trackcmp.net">
    <link rel="dns-prefetch" href="//trackcmp.net">
    <link rel="preconnect" href="//d3rxaij56vjege.cloudfront.net">
    <link rel="dns-prefetch" href="//d3rxaij56vjege.cloudfront.net">
    <link rel="preconnect" href="//googleads.g.doubleclick.net">
    <link rel="dns-prefetch" href="//googleads.g.doubleclick.net">
    <link rel="preconnect" href="//connect.facebook.net">
    <link rel="dns-prefetch" href="//connect.facebook.net">
    <link rel="preconnect" href="//vars.hotjar.com">
    <link rel="dns-prefetch" href="//vars.hotjar.com">
    <link rel="preconnect" href="//criteo.com">
    <link rel="dns-prefetch" href="//criteo.com">
    <link rel="preconnect" href="//events.attentivemobile.com">
    <link rel="dns-prefetch" href="//events.attentivemobile.com">
    <link rel="preconnect" href="//ghostbed.attn.tv">
    <link rel="dns-prefetch" href="//ghostbed.attn.tv">
    <link rel="preconnect" href="//gstatic.com">
    <link rel="dns-prefetch" href="//gstatic.com">
    <link rel="preconnect" href="//bouncex.net">
    <link rel="dns-prefetch" href="//bouncex.net">
    <link rel="preconnect" href="//zendesk.com">
    <link rel="dns-prefetch" href="//zendesk.com">
    <link rel="preconnect" href="//bounceexchange.com">
    <link rel="dns-prefetch" href="//bounceexchange.com">
    <link rel="preconnect" href="//googleapis.com">
    <link rel="dns-prefetch" href="//googleapis.com">

    <?php
    $clickid = " ";
    if (isset($_GET['irclickid'])) {
        $clickid = $_GET['irclickid'];
        setcookie('clickid', $clickid, time() + (86400 * 30), "/");
    }

    ?>

    <!-- Google Tag Manager -->
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-KVDNC3');</script>
    <!-- End Google Tag Manager -->

    <!-- Impact Universal Code -->
    <script type="text/javascript">
        (function(a,b,c,d,e,f,g){e['ire_o']=c;e[c]= e[c]||function(){(e[c].a=e[c].a||[]).push(arguments)};f=d.createElement(b);g=d.getElementsByTagName(b)[0];f.async=1;f.src=a;g.parentNode.insertBefore(f,g);})('//d.impactradius-event.com/A1382511-1280-490f-a16b-9b1bd5f29ea21.js','script','ire',document,window);
    </script>

    <!-- Analytics for Specific Browsers -->
    <script>
        if (navigator.userAgent.toLowerCase().indexOf('firefox') !== -1) {
            (function(i,s,o,g,r,a,m){i["GoogleAnalyticsObject"]=r;i[r]=i[r]||function(){
                (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
                m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
            })(window,document,"script","//www.google-analytics.com/analytics.js","ga");
            ga("create", "UA-27445192-6", "https://ghostbed.com");
            ga("send", "pageview");
        }
    </script>

    <meta charset="<?php bloginfo( 'charset' ); ?>">

    <link rel="profile" href="http://gmpg.org/xfn/11">
    <?php if ( is_singular() && pings_open( get_queried_object() ) ) : ?>
    <link rel="pingback" href="<?php bloginfo( 'pingback_url' ); ?>">
    <?php endif; ?>
    <?php wp_head(); ?>

    <meta name="p:domain_verify" content="f94c414e7a03721ab8855407ee86f4c3"/>
    <meta name="google-site-verification" content="-64cijlEwJmIpUNkDquaHIRDAGbMQcBg5KnGImvjynk" />

</head>

<body <?php body_class(); ?> <?php echo wp_kses( apply_filters( 'neve_body_data_attrs', '' ), array( '[class]' => true ) ); ?>>
    <?php wp_body_open(); ?>

    <!-- Google Tag Manager (noscript) -->
    <!-- <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KVDNC3"
        height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript> -->
        <!-- End Google Tag Manager (noscript) -->

        <!-- Impact Identity Function -->
        <script type="text/javascript">
            ire('identify', {customerId: '', customerEmail: '<?php echo esc_html( $order->billing_email ); ?>'});
        </script>
        <div class="wrapper">
            <header class="<?php echo esc_attr( $header_classes ); ?>" role="banner">
                <a class="neve-skip-link show-on-focus" href="#content" tabindex="0">
                    <?php echo __( 'Skip to content', 'neve' ); // WPCS: XSS ok. ?>
                </a>
                <?php
                neve_before_header_trigger();
                if ( apply_filters( 'neve_filter_toggle_content_parts', true, 'header' ) === true ) {
                    do_action( 'neve_do_header' );
                }
                neve_after_header_trigger();
                ?>
            </header>
            <?php do_action( 'neve_before_primary' ); ?>

            <main id="content" class="neve-main" role="main">
                <style>
                    @media (max-width:1024px){
                        .caret-wrap {
                            width: 100%;
                            border: 0 !important;
                        }
                        .caret {
                            float: right !important;
                            margin-top: 18px !important;;
                        }
                    }
                    #desktop-pop {display:block;}
                    #mobile-pop {display:none;}
                    @media (max-width:667px){
                        .popup2 input[data-name="email"] {width:100% !important;}
                        .popup2 ._button-wrapper {
                            text-align: center !important;
                            float: none !important;
                            margin: 0 auto !important;
                        }
                        #desktop-pop {display:none;}
                        #mobile-pop {
                            display: block;
                            width: 400px;
                            margin: 0 auto;
                            height: auto !important;
                            text-align: center;
                        }
                    }
                </style>
                <!-- Modal for top promo bar-->
                <div class="modal fade" id="LaborDayBundlePopover18" tabindex="-1" role="dialog" aria-labelledby="BlackFridayPopover18Title" aria-hidden="true">
                    <div class="modal-dialog modal-dialog-centered" role="document">
                        <div class="modal-content" style="">
                            <div class="modal-header">
                                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                    <span aria-hidden="true" style="font-size:30px;">&times;</span>
                                </button>
                            </div>
                            <div class="modal-body">
                                <img id="desktop-pop" src="https://ghostbed.imgix.net/ghostbed/December-Flash-Sale-1a.jpg">
                                <img id="mobile-pop" src="https://ghostbed.imgix.net/ghostbed/December-Flash-Sale-1a.jpg">
                            </div>
                            <div class="modal-footer">
                                <a href="/mattress/the-ghostbed/" title="Shop and Save up to $370 Off + Up to 2 Free Pillows"><button type="button" class="popovercta btn btn-primary">Shop Now</button></a>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- End Modal -->

            <!--    <script>
                    $(window).resize(function() {
                        if ($(window).width() <= 991) {
                            $('#gtm_img').css("display", "none");
                        }
                        else if ($(window).width() >= 991) {
                            $('#gtm_img').css("display", "inline-block");
                        }
                    });

                    function getTimeRemaining(endtime) {
                        var t = Date.parse(endtime) - Date.parse(new Date());
                        var seconds = Math.floor((t / 1000) % 60);
                        var minutes = Math.floor((t / 1000 / 60) % 60);
                        var hours = Math.floor((t / (1000 * 60 * 60)) % 24);

                        //do this to adjust for la timezone
                        hours += 3 ;

                        if (hours >= 23) {
                            hours = 0;
                            minutes = 0;
                            seconds = 0;
                        }
                        return {
                            'total': t,
                            'hours': hours,
                            'minutes': minutes,
                            'seconds': seconds
                        };
                    }

                    function initializeClock(id, endtime) {
                        var clock = document.getElementById(id);
                        var hoursSpan = clock.querySelector('.hours');
                        var minutesSpan = clock.querySelector('.minutes');
                        var secondsSpan = clock.querySelector('.seconds');

                        function updateClock() {
                            var t = getTimeRemaining(endtime);

                            hoursSpan.innerHTML = ('0' + t.hours).slice(-2);
                            minutesSpan.innerHTML = ('0' + t.minutes).slice(-2);
                            secondsSpan.innerHTML = ('0' + t.seconds).slice(-2);

                            if (t.total <= 0) {
                                clearInterval(timeinterval);
                            }
                        }

                        updateClock();
                        var timeinterval = setInterval(updateClock, 1000);
                    }

                    var deadline = new Date();
                    deadline.setHours(24,0,0,0);
                    initializeClock('clockdiv', deadline);

                </script>-->

                <style>
                    .smalltext, .minutes, .hours, .seconds {display:inline; color:#ffffff;}
                </style>

                <!--google trusted stores image pixel-->
                <a id="gtm_img" style="width: auto;position: fixed;bottom: 0;left: 0; z-index: 99999999999999999999999999999999999999; box-shadow: -4px 5px 6px 5px rgba(0, 0, 0, 0.23);" href=" https://www.google.com/shopping/ratings/account/metrics?q=ghostbed.com&c=US&v=4&hl=en_US">
                    <img src="https://www.ghostbed.com/src/images/google_trusted_reviews.jpg">
                </a>

                <?php
                do_action( 'neve_after_primary_start' );
