<?php
/**
 * The template for displaying the footer
 *
 * Contains the closing of the "wrapper" div and all content after.
 *
 * @package Neve
 * @since   1.0.0
 */

do_action( 'neve_before_primary_end' );
?>
</main>


<?php
$url = 'http://' . $_SERVER['SERVER_NAME'] . $_SERVER['REQUEST_URI'];

if ((strpos($url,'zibby') !== false)) {
    echo '<style>
	li.payment_method_zibby { display: block; }
	li.payment_method_affirm { display: none; }
	</style>';
} else if ((strpos($url,'?cancel_order=true') !== false)) {
	echo'<style>
	li.payment_method_zibby { display: block; }
	</style>
	';
} else {
	echo'<style>
	li.payment_method_zibby { display: none; }
	</style>
	';
}
?>
<!--/.neve-main-->

<?php do_action( 'neve_after_primary' ); ?>
<!--/ Ghostbed original Footer-->

<footer class="container-fluid" id="gb-footer">
    <!--opener for everything-->
    <div class="row footer-top">
        <div class="col-md-6 col-sm-12 col-12">
            <span class="gb_ffl" style="">Follow Us :</span>
            <spaced class="gb-social-media">
                <a title="Like GhostBed on FaceBook" href="https://www.facebook.com/ghostbed"><i
                        class="fab fa-facebook-square gb-f-smedia" aria-hidden="true"></i></a>
                <a title="Follow GhostBed on Twitter" href="https://www.twitter.com/theghostbed"><i
                        class="fab fa-twitter-square gb-f-smedia" aria-hidden="true"></i></a>
                <a title="Follow GhostBed on Instagram" href="https://www.instagram.com/ghostbed/"><i
                        class="fab fa-instagram gb-f-smedia" aria-hidden="true"></i></a>
                <a title="View GhostBed on Pinterest" href="https://www.pinterest.com/ghostbed/"><i
                        class="fab fa-pinterest-square gb-f-smedia" aria-hidden="true"></i></a>
                <a title="Watch GhostBed on YouTube" href="https://www.youtube.com/channel/UC7on-v_n2tVXCyj3dgpehxA"><i
                        class="fab fa-youtube-square gb-f-smedia" aria-hidden="true"></i></a>

            </spaced>
        </div>
        <div class="col-md-6 col-sm-12 col-12">
            <div class="row">
                <div style="margin-top: auto;margin-bottom: auto;" class="col-lg-7 col-md-7 col-sm-12 col-12">
                    <span class="gb-f-j" style="display: block;">Join our email list for updates and promotions!</span>
                </div>
                <div class="col-lg-5 col-md-5 col-sm-12 col-12 ">
                  <div class="klaviyo-form-HEqkjT"></div>


                </div>
            </div>
        </div>
    </div>
    <div class="row footer-bot">
        <div class="col-md-4 col-sm-12">
            <div class="row" id="chat-section">
              <div class="col-md-12">
                <h3>STILL HAVE
                    QUESTIONS? </h3>
                <h4>We’re here to help!</h4>
              </div>
                <div class="col-md-6 col-sm-6 col-6">
                    <p>
                        <a class="info_btn" href="javascript:$zopim.livechat.window.show()">
                            <i class="far fa-comments incon"></i>
                            <br />
                            <span>(Instant Live Chat)
                            </span>
                        </a>
                    </p>
                </div>
                <div class="col-md-6 col-sm-6 col-6">
                    <p>
                        <a class="info_btn" href="tel:1-855-855-4499">
                            <i class="fas fa-phone incon"></i>
                            <br />
                            <span>(1-855-855-4499)</span>
                        </a>
                    </p>
                </div>
            </div>
        </div>

        <div class="col-md-8 col-sm-12">
            <div class="row">
                <div class="col-md-3 col-sm-3 gb-space">
                  <div class="row">
                    <div class="col-md-12 col-sm-12 col-6">
                        <a class="gb-f-top-links" href="/mattress/the-ghostbed/">SHOP</a>
                        <ul class="gb-footer-menu">
                            <li>
                                <a href="/mattress/the-ghostbed/" title="The GhostBed Mattress">The GhostBed</a>
                            </li>
                            <li>
                                <a href="/mattress/ghostbed-luxe/" title="GhostBed Luxe Mattress">GhostBed Luxe</a>
                            </li>
                            <li>
                                <a href="/mattress/ghostbed-flex/" title="GhostBed Flex Mattress">GhostBed Flex</a>
                            </li>
                            <li>
                                <a href="/mattress/ghostbed-3d-matrix/" title="GhostBed Flex Mattress">GhostBed 3D Matrix</a>
                                <span style="font-size: 12px;position: absolute;color: #76bd1d;font-weight: 700;line-height:1;">NEW</span>
                            </li>
                            <li>
                                <a href="/mattress/" title="Compare GhostBed Mattresses">Compare Our Mattresses</a>
                            </li>
                            <li>
                                <a href="/bundles/" title="GhostBed Bundles">Bundles</a>
                            </li>
                        </ul>
                    </div>
                    <div class="col-md-12 col-sm-12 col-6">
                        <ul class="gb-footer-menu gb-adjst">
                            <li>
                                <a href="/ghostpillow/gel-memory-foam/" title="GhostPillow">GhostPillow Gel</a>
                            </li>
                            <li>
                                <a href="/ghostpillow/faux-down/" title="GhostPillow">GhostPillow Faux Down</a>
                            </li>
                            <li>
                                <a href="/ghostpillow/shredded/" title="GhostPillow">GhostPillow Shredded</a>
                                <span style="font-size: 12px;position: absolute;color: #76bd1d;font-weight: 700;line-height:1;">NEW</span>
                            </li>
                            <li>
                                <a href="/frame/adjustable-base/" title="GhostBed Adjustable Base">Adjustable Base</a>
                            </li>
                            <li>
                                <a href="/mattress/split-king/" title="GhostBed Split King">Split King + Adjustable Base</a>
                            </li>
                            <li>
                                <a href="/frame/boxspring/" title="GhostBed Box Spring">Box Spring</a>
                            </li>
                            <li>
                                <a href="/bedding/sheets/" title="GhostBed Sheet Set">GhostSheet Set</a>
                            </li>
                            <li>
                                <a href="/bedding/protector/" title="GhostBed Mattress Protector">GhostProtector</a>
                            </li>
                            <li>
                                <a href="/shop-all/" title="View All GhostBed Products">View All Products</a>
                            </li>
                        </ul>
                    </div>
                  </div>
                </div>
                <div class="col-md-3 col-sm-3 gb-space">
                  <div class="row">
                    <div class="col-md-12 col-sm-12 col-6">
                        <a class="gb-f-top-links" href="/the-ghoststory/">ABOUT</a>
                        <ul class="gb-footer-menu">
                            <li>
                                <a href="/the-ghoststory/" title="Our Story">Our Story</a>
                            </li>
                            <li>
                                <a href="/why-ghostbed/" title="Why GhostBed">Why GhostBed?</a>
                            </li>
                            <li>
                                <a href="/design/" title="Design Perfection">Design</a>
                            </li>
                            <li>
                                <a href="/warranty/" title="20-25 Year Warranty">20-25 Year Warranty</a>
                            </li>
                        </ul>
                    </div>
                    <div class="col-md-12 col-sm-12 col-6">
                        <ul class="gb-footer-menu gb-adjst">
                            <li>
                                <a href="/101-night-sleep-trial/" title="101 Night Risk Free Sleep Trial">101-Night
                                    Sleep Trial</a>
                            </li>
                            <li>
                                <a href="/eco-commitment/" title="GhostBed Eco-Commitment">Eco-Commitment</a>
                            </li>
                            <li>
                                <a href="https://naturessleep.com" rel="noreferrer" target="_blank"
                                    title="Nature\'s Sleep">Nature's Sleep</a>
                            </li>
                            <li>
                                <a href="/press/" title="In the News">Press</a>
                            </li>
                        </ul>
                      </div>
                    </div>
                </div>
                <div class="col-md-3 col-sm-3 gb-space">
                  <div class="row">
                    <div class="col-md-12 col-sm-12 col-6">
                        <a class="gb-f-top-links" href="/faqs/">SUPPORT</a>
                        <ul class="gb-footer-menu">
                            <li>
                                <a href="/faqs/" title="Frequently Asked Questions">FAQs</a>
                            </li>
                            <li>
                                <a href="/finance/affirm/" title="GhostBed Affirm Financing">Affirm Financing</a>
                            </li>
                            <li>
                                <a href="/ghostbed-product-setup/" title="Product Setup Guide">Product Setup Guide</a>
                            </li>
                            <li>
                                <a href="/shipping-and-returns/" title="Shipping & Returns">Shipping & Returns</a>
                            </li>
                            <li>
                                <a href="/white-glove-mattress-delivery/ " title="White Glove Delivery">White Glove Delivery</a>
                            </li>
                            <li>
                                <a href="/contact-us/" title="Contact Us">Contact Us</a>
                            </li>
                            <li>
                                <a href="/latest-coupons/holiday-sale/" title="Holiday Sale">Holiday Sale</a>
                            </li>
                        </ul>
                    </div>
                    <div class="col-md-12 col-sm-12 col-6"></div>
                  </div>
                </div>
                <div class="col-md-3 col-sm-3 gb-space">
                   <div class="row">
                    <div class="col-md-12 col-sm-12 col-6">
                        <a class="gb-f-top-links" href="/education/">EDUCATION</a>
                        <ul class="gb-footer-menu">
                            <li>
                                <a href="/education/" title="Education Center">Education Center</a>
                            </li>
                            <li>
                                <a href="/education/#matt-comparison" title="Mattress Comparisons">Mattress
                                    Comparisons</a>
                            </li>
                            <li>
                                <a href="/education/mattress-size-chart/" title="Mattress Size Guide">Mattress Size
                                    Guide</a>
                            </li>
                            <li>
                                <a href="/mattress-disposal-and-donation-guide/"
                                    title="Mattress Disposal & Donation Guide "><span class="hide_md">Mattress</span> Disposal & Donation </a>
                            </li>
                            <li>
                                <a href="/video-library/" title="Video Library">Video Library</a>
                            </li>
                        </ul>
                    </div>
                    <div class="col-md-12 col-sm-12 col-6 adjst">
                        <a class="gb-f-top-links" href="/share-the-love/">REWARD PROGRAMS</a>
                        <ul class="gb-footer-menu">
                            <li>
                                <a href="/share-the-love/" title="Share the Love - Refer and Earn">Referral Program</a>
                            </li>
                            <li>
                                <a href="/military-discount/" title="Military & Veteran Discounts">Military Discount</a>
                            </li>
                            <li>
                                <a href="/student-and-teacher-discount/" title="Teacher & Student Discounts">Education
                                    Discount</a>
                            </li>
                            <li>
                                <a href="/government-employee-discount/" title="Government Discounts">Government
                                    Discount</a>
                            </li>
                            <li>
                                <a href="/first-responder-discount/" title="First Responder Discounts">First Responder
                                    Discount</a>
                            </li>
                        </ul>
                    </div>
                </div>
              </div>
            </div>
        </div>
    </div>
    <div class="footer-end">
      <div class="row">
          <div class="col-12">
            <p>
				<span> © 2020 GhostBed<sup>® </sup><span>&bull;</span>
    <a href="http://maps.google.com/maps?q=7143%20West%20Broward%20Blvd.%20Plantation%2C%20FL%2033317#">7143 West Broward Blvd. Plantation, FL 33317</a> </span><span>&bull;</span><a href="/privacy/">Privacy</a><span>&bull;</span><a href="/california-privacy-rights/">California Privacy Rights</a><span>&bull;</span><a href="/do-not-sell-my-personal-information/">Do Not Sell My Personal Information</a><span>&bull;</span>
    <a href="/terms/">Terms</a><span>&bull;</span><a href="/accessibility/">Accessibility</a>
			  </p>
          </div>
      </div>
    </div>
</footer>
<style>
.footer-end { background-color: #76bd1d;}
.footer-end p{ font-size: 14px;  margin: 20px 0;}
.footer-end p a { margin: 0 5px;}
.footer-end p a, .footer-end p span {  color: #ffffff;}
.footer-end a:hover { color: #fff !important;}
</style>
<!--/end of Ghostbed Original Footer-->

<?php
if ( apply_filters( 'neve_filter_toggle_content_parts', true, 'footer' ) === true ) {
	neve_before_footer_trigger();
	do_action( 'neve_do_footer' );
	neve_after_footer_trigger();
}
?>


<script src="/src/js/rotate_banner.js?v=20"></script>
<script src="/dist/js/global_js.js"></script>
<script type="text/javascript">
var clicky_site_ids = clicky_site_ids || [];
clicky_site_ids.push(100861744);
(function() {
  var s = document.createElement('script');
  s.type = 'text/javascript';
  s.async = true;
  s.src = '//static.getclicky.com/js';
  ( document.getElementsByTagName('head')[0] || document.getElementsByTagName('body')[0] ).appendChild( s );
})();
</script><noscript><p><img alt="Clicky" width="1" height="1" src="//in.getclicky.com/100861744ns.gif" class="nodisplay" /></p></noscript>

</div>
<!--/.wrapper-->
<?php wp_footer(); ?>

</body>
<script>
	if($(window).innerWidth() <= 1024) {
		$(".menu-item-278 .sub-menu").addClass("dropdown-open");
		$(".caret-wrap.1").addClass("dropdown-open");
	}
$(document).ready(function(){
	$( window ).resize(function() {
		if($(window).innerWidth() <= 1024) {
			$(".menu-item-278 .sub-menu").addClass("dropdown-open");
			$(".caret-wrap.1").addClass("dropdown-open");
		}
	});
});
</script>

</html>
<script>
var $buoop = {required:{e:-4,f:-3,o:-3,s:-1,c:-3},insecure:true,api:2020.02 };
function $buo_f(){
 var e = document.createElement("script");
 e.src = "//browser-update.org/update.min.js";
 document.body.appendChild(e);
};
try {document.addEventListener("DOMContentLoaded", $buo_f,false)}
catch(e){window.attachEvent("onload", $buo_f)}
</script>
