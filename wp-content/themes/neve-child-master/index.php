<?php
/**
 * Index template.
 *
 * @package Neve
 */

$container_class = apply_filters( 'neve_container_class_filter', 'container', 'blog-archive' );

get_header();

?>
<script>
$( window ).resize(function() {
	if($(window).innerWidth() <= 727) {
		$(".menu-item-278 .sub-menu").addClass("dropdown-open");
		$(".caret-wrap.1").addClass("dropdown-open");
	}
});
$(document).ready(function(){
	$( window ).resize(function() {
		if($(window).innerWidth() <= 727) {
			$(".menu-item-278 .sub-menu").addClass("dropdown-open");
			$(".caret-wrap.1").addClass("dropdown-open");
		}
	});
});
</script>

	<div class="<?php echo esc_attr( $container_class ); ?> archive-container">
		<script>
		    $(function () {
		        $('[data-toggle="tooltip"]').tooltip()

		    })
		</script>
		<script src="/dist/js/homepage_scripts.js"></script>
		    <div id="homepage-hero" class="test-container">
		        <div class="title-holder">
		            <h1>Amazing Price, Quality & Cooling Comfort<br><b>Shop <b style="font-weight: 400; font-size:inherit;">Labor Day Deals</b> Now!</b></h1><br>
		            <p>Award Winning Mattress with<br>25,000+ Positive Reviews</p><br>

		            <div style="display: block;">

		                <div class="buttonTest">
		                    <a href="/mattress/the-ghostbed/">Shop Now</a>
		                </div>
		                <div class="buttonTest"
		                    style="margin-left: 17px !important;background: rgb(255, 255, 255);box-sizing: border-box; border: 3px solid #FF9800;">
		                    <a data-fancybox="gallery" href="https://vimeo.com/334680709"
		                        style="padding: 9px 12px;color: #ffa200;"><i style="
								font-size: 13px;
								margin-right: 6px;
								margin-bottom: 2px;
								font-weight: 100;
								position: relative;
								top: -3px;
								" class="fas fa-play"></i>
		                        Watch Video</a>
		                </div>
		            </div>
		        </div>
		        <picture>
		            <source srcset="/dist/images/Awards2019.webp" type="image/webp">
		            <source srcset="/dist/images/Awards2019.png" type="image/png">
		            <img src="/dist/images/Awards2019.png">
		        </picture>
		    </div>

		    <style>
		        #call-out {
		            width: auto !important;
		            filter: drop-shadow(0 0 25px #ffffff) brightness(97%) contrast(106%);
		        }
						#bubbles img {width:auto !important;}
						#homepage-hero {background-position: 10% 36%;}
						.title-holder {
							    top: 17%;
						}
						.test-container img {top: 35px;}
						#positive-reviews .item {height:auto !important;}
						/* #compare-mattresses .col-md-4:first-child, #compare-mattresses .col-md-4:nth-child(2) {border:none !important;} */
		    </style>



		    <div class="section homepage" id="compare-mattresses">
		        <h2>18 Years of Sleep Technology = <b>3 Amazing Mattresses</b></h2>

		        <div class="row">

		            <div class="col-md-4 col-sm-12 the_ghostbed_bg">
		                <div>
		                    <h3>Discover The GhostBed</h3>
		                    <p>Our Original Latex + Gel Memory Foam Mattress</p>
		                </div>
		                <a class="cta-btn" href="/mattress/the-ghostbed/">SHOP THE GHOSTBED</a>
		            </div>

		            <div class="col-md-4 col-sm-12 luxe_bg">
		                <div>
		                    <h3>Discover GhostBed Luxe</h3>
		                    <p>The Coolest Bed in the World<b style="font-weight: 400; color:#606060;">&#x2122;&#xfe0f;</b></p>
		                </div>
		                <a class="cta-btn" href="/mattress/ghostbed-luxe/">SHOP GHOSTBED LUXE</a>
		            </div>

		            <div class="col-md-4 col-sm-12 flex_bg">
		                <div>
		                    <h3>Discover GhostBed Flex</h3>
		                    <p>Enjoy Springy Support & Cooling Comfort</p>
		                </div>
		                <a class="cta-btn" href="/mattress/ghostbed-flex/">SHOP GHOSTBED FLEX</a>
		                <picture>
		                    <source srcset="/dist/images/badge-mattress-advisor_1a.webp" type="image/webp">
		                    <source srcset="/dist/images/badge-mattress-advisor_1a.png" type="image/png">
		                    <img id="call-out-homepage" alt="Brand New GhostBed Flex Mattress"
		                        src="/dist/images/badge-mattress-advisor_1a.png">
		                </picture>
		            </div>

		        </div>

		        <a style="background-color: #7bc30b;" class="cta-btn" href="/mattress/">COMPARE OUR MATTRESSES</a>

		    </div>



		    <div class="section" id="bundles">

		        <div id="ribbon">
		            <picture>
		                <source srcset="/dist/images/banner_bg.webp" type="image/webp">
		                <source srcset="/dist/images/banner_bg.png" type="image/png">
		                <img src="/dist/images/banner_bg.png">
		            </picture>
		            <h2>Save up to $799</h2>
		        </div>

		        <h3>When you snag a GhostBed Bundle!</h3>

		        <p>Save now and bundle up with a GhostBed + Foundation or Adjustable Base + GhostSheet Set + 2 GhostPillows</p>

		        <picture>
		            <source srcset="/dist/images/bundle.webp" type="image/webp">
		            <source srcset="/dist/images/bundle.png" type="image/png">
		            <img style="margin:0 auto; display:block;" src="/dist/images/bundle.png">
		        </picture>

		        <a class="cta-btn" href="/bundles/">shop bundles</a>
		    </div>

		    <div class="section" id="rated-one">
		        <h2>Our customers love us so much, <b>it’s spooky</b></h2>
		        <h3>With all the great features and wonderful service,<br>it is no wonder why GhostBed rates #1</h3>

		        <div style="padding-top: 50px; margin-bottom:0;" class="row">
		            <div class="col-md-4 col-sm-12">
		                <picture>
		                    <source srcset="/dist/images/cal-logo.webp" type="image/webp">
		                    <source srcset="/dist/images/cal-logo.png" type="image/png">
		                    <img src="/dist/images/cal-logo.png">
		                </picture>
		                <p>101-Night Sleep Trial</p>
		                <p>Sleep on it! Take 101 nights to test your GhostBed. If you don’t believe in GhostBed after your
		                    trial, you can get your money back.</p>
		            </div>

		            <div class="col-md-4 col-sm-12">
		                <picture>
		                    <source srcset="/dist/images/box-logo.webp" type="image/webp">
		                    <source srcset="/dist/images/box-logo.png" type="image/png">
		                    <img src="/dist/images/box-logo.png">
		                </picture>
		                <p>Blazingly Fast, Free Shipping & Hassle-Free Returns</p>
		                <p>Your new mattress ships fast (within 24-hours) and free (since it’s made in the US!).
		                    <br>
		                    <br>
		                    Order it today and it will ship tomorrow.
		                    <br>
		                    Returning a mattress? That’s free, too.</p>
		            </div>

		            <div class="col-md-4 col-sm-12">
		                <picture>
		                    <source srcset="/dist/images/25years.webp" type="image/webp">
		                    <source srcset="/dist/images/bundle.png" type="image/png">
		                    <img src="/dist/images/25years.png">
		                </picture>
		                <p>Buy with confidence, you're covered!</p>
		                <p>
		                    Every GhostBed mattress is made with the highest-quality materials, and detail-oriented workmanship.
		                    <br>
		                    <br>
		                    Your mattress is backed by an industry-leading 25-year warranty.</p>
		            </div>

		        </div>
		    </div>

			<div class="section" id="marc-journey">
				<div class="row">
					<div class="col-lg-7 offset-lg-5">
						<div class="row">
						<div class="col-12">
							<h2 class="mc-j-title">Get to Know GhostBed's Founder, Marc Werner</h2>
							<p class="mc-j-subtitle">"We just make a much better product than most of our competitors"</p>
						</div>
					</div>
						<div class="row">
						<div class="col-md-4 col-sm-4"><a data-fancybox="gallery" href="https://vimeo.com/339146291">
							<picture>
									<source srcset="/dist/images/Mc-Jouney-2.webp" type="image/webp">
									<source srcset="/dist/images/Mc-Jouney-2.png" type="image/png">
									<img src="/dist/images/Mc-Jouney-2.png">
							</picture>
							</a><p class="cap-tion-mc">Marc Werner's Journey to Starting GhostBed</p></div>
						<div class="col-md-4 col-sm-4"><a data-fancybox="gallery" href="https://vimeo.com/339148047">
							<picture>
									<source srcset="/dist/images/Mc-Jouney-3.webp" type="image/webp">
									<source srcset="/dist/images/Mc-Jouney-3.png" type="image/png">
									<img src="/dist/images/Mc-Jouney-3.png">
							</picture>
							</a><p class="cap-tion-mc"> Why is GhostBed Different than the Competition</p></div>
						<div class="col-md-4 col-sm-4"><a data-fancybox="gallery" href="https://vimeo.com/339147278">
							<picture>
									<source srcset="/dist/images/Mc-Jouney-1.webp" type="image/webp">
									<source srcset="/dist/images/Mc-Jouney-1.png" type="image/png">
									<img src="/dist/images/Mc-Jouney-1.png">
							</picture>
							</a><p class="cap-tion-mc">Marc Werner walks you through The GhostBed</p></div>
						</div>
					</div>
				</div>

			</div>
		<style>
		.webp #marc-journey {
		    background-image: url(/dist/images/Marc-journey-bg-l.webp);
		}

		.no-webp #marc-journey {
		    background-image: url(/dist/images/Marc-journey-bg-l.jpg);
		}
			#marc-journey{
		    background-repeat: no-repeat;
		    background-size: cover;
		    background-position: center;
			color: #fff;
			padding:140px 0;
		}
		#marc-journey .mc-j-title {
		    text-align: left !important;
			font-weight: 300;
			font-size: 40px;
		    line-height: 1;
		    padding: 0;
			margin-bottom: 10px;
			color:#fff;
		}
		.mc-j-subtitle {
		    text-align: left;
		    font-size: 26px;
		    font-weight: 100;
		    font-style: italic;
				color:#fff;
		}
		.cap-tion-mc{
			padding:10px 0;
			font-size: 20px;
			color:#fff !important;
			    font-weight: 200!important;

		}
		@media (max-width: 991px){
			#marc-journey{
			padding:60px 0;
		}}
	#industry-critics.homepage .col-md-4>div.box {height:435px;}
	.social_ig_icon{    position: absolute;
    top: 9px;
    left: 10px;}
		</style>

		    <div class="section homepage" id="industry-critics">
		        <h2>Hear What the Industry Critics Say <b style="font-color:#76bd1e;">About GhostBed®</b></h2>

		        <div class="row">

		            <!-- goodbed -->
		            <div class="col-md-4 col-sm-12">
		                <div class="box">
		                    <a data-fancybox="gallery" class="reviewpreview"
		                        href="https://www.youtube.com/embed/sK-bEK_hk64">
		                        <picture>
		                            <source srcset="/dist/images/playbutton.webp" type="image/webp">
		                            <source srcset="/dist/images/playbutton.png" type="image/png">
		                            <img src="/dist/images/playbutton.png">
		                        </picture>
		                    </a>
		                    <div>
		                        <picture>
		                            <source srcset="/dist/images/the_sleep_judge_icon.webp" type="image/webp">
		                            <source srcset="/dist/images/the_sleep_judge_icon.png" type="image/png">
		                            <img src="/dist/images/the_sleep_judge_icon.png">
		                        </picture>
		                        <p>GhostBed made it their goal to provide a quality mattress at a reasonable cost, and I think
		                            they did a good job in succeeding in that goal.</p>
		                    </div>
												<div class="critic-stars">
													<picture>
															<source srcset="/dist/images/critic-stars.webp" type="image/webp">
															<source srcset="/dist/images/critic-stars.jpg" type="image/jpg">
															<img class="critic-star-image" src="/dist/images/critic-stars.jpg">
													</picture>
													</div>
		                </div>
		            </div>

		            <!-- sleepopalis -->
		            <div class="col-md-4 col-sm-12">
		                <div class="box">
		                    <a data-fancybox="gallery" class="reviewpreview1"
		                        href="https://www.youtube.com/embed/05bL2zC7Dzs">
		                        <picture>
		                            <source srcset="/dist/images/playbutton.webp" type="image/webp">
		                            <source srcset="/dist/images/playbutton.png" type="image/png">
		                            <img src="/dist/images/playbutton.png">
		                        </picture>
		                    </a>
		                    <div>
		                        <picture>
		                            <source srcset="/dist/images/reviewlogo3.webp" type="image/webp">
		                            <source srcset="/dist/images/reviewlogo3.png" type="image/png">
		                            <img src="/dist/images/reviewlogo3.png">
		                        </picture>
		                        <p>The GhostBed mattress has proved to be quite impressive. By offering a level of firmness that
		                            softens up during sleep, the... GhostBed is able to meet the needs of a large number of
		                            sleepers.</p>
		                    </div>
												<div class="critic-stars"><picture>
														<source srcset="/dist/images/critic-stars.webp" type="image/webp">
														<source srcset="/dist/images/critic-stars.jpg" type="image/jpg">
														<img class="critic-star-image" src="/dist/images/critic-stars.jpg">
												</picture></div>
		                </div>
		            </div>

		            <!-- rizknows -->
		            <div class="col-md-4 col-sm-12">
		                <div class="box">
		                    <a data-fancybox="gallery" class="reviewpreview2"
		                        href="https://www.youtube.com/embed/QRxLtZZUelw">
		                        <picture>
		                            <source srcset="/dist/images/playbutton.webp" type="image/webp">
		                            <source srcset="/dist/images/playbutton.png" type="image/png">
		                            <img src="/dist/images/playbutton.png">
		                        </picture>
		                    </a>
		                    <div>
		                        <picture>
		                            <source srcset="/dist/images/reviewlogo1.webp" type="image/webp">
		                            <source srcset="/dist/images/reviewlogo1.png" type="image/png">
		                            <img src="/dist/images/reviewlogo1.png">
		                        </picture>
		                        <p>Bottom line, if you are a hot sleeper the GhostBed Luxe is one of the best options
		                            available. </p>
		                    </div>
												<div class="critic-stars"><picture>
														<source srcset="/dist/images/critic-stars.webp" type="image/webp">
														<source srcset="/dist/images/critic-stars.jpg" type="image/jpg">
														<img class="critic-star-image" src="/dist/images/critic-stars.jpg">
												</picture></div>
		                </div>
		            </div>

		        </div>
		    </div>

		    <div class="section" id="accessories">
		        <h2><b>Shop All</b> Ghost Sleep Products</h2>
		        <p>Perfect your sleep experience with GhostBed's industry leading sleep necessities.</p>
		        <div class="grid">
		                <div class="span-row-5 sleep-rest01ig">
		                        <span>ADJUSTABLE BASE</span>
		                <a class="cta-btn" href="/frame/adjustable-base/">shop now</a>
		            </div>
					<div  class="span-row-3 smaller-pilloig">
		                    <span>GHOSTPILLOW</span>
		                <a class="cta-btn" href="/bedding/ghostpillow/">shop now</a>
		            </div>
		            <div class="span-row-4 protector-setig">

		                <span>GHOSTPROTECTOR</span>
		                <a class="cta-btn" href="/bedding/protector/">shop now</a>
		            </div>
		            <div class="span-row-5 foundationtake3ig">

		                <span>BOXSPRING FOUNDATION</span>
		                <a class="cta-btn" href="/frame/boxspring/">shop now</a>
		            </div>
		            <div class="span-row-3 sheetsig">

		                <span>GHOSTSHEET SET</span>
		                <a class="cta-btn" href="/bedding/sheets/">shop now</a>
		            </div>
		        </div>
		    </div>

		    <div class="section" id="social-reviews">
		        <h2>What People are Saying <b>About GhostBed</b></h2>
		        <div class="container">


		            <div class="carousel slide multi-item-carousel" id="theCarousel">
		                <div class="carousel-inner carousel-inner">

		                    <!-- 1 -->
		                    <div class="item active">

		                        <div>
		                            <span class="socialpic1"></span>
																<picture>
				                            <source srcset="/dist/images/instagram-icon.webp" type="image/webp">
				                            <source srcset="/dist/images/instagram-icon.png" type="image/png">
				                            <img class="social_ig_icon" src="/dist/images/instagram-icon.png">
				                        </picture>
		                            <p>Yes Boy.
		                                I Love You So Much.
		                                <b>#daddy #dadsofinstagram #baby #babiesofinstagram #picoftheday</b></p>
		                            <div>
		                                <picture>
		                                    <source srcset="/dist/images/igpic1.webp" type="image/webp">
		                                    <source srcset="/dist/images/igpic1.png"
		                                        type="image/png">
		                                    <img  src="/dist/images/igpic1.png">
		                                </picture>
		                                <p>Justin Thomas Servais<br><b>@justinservais</b></p>
		                            </div>
		                        </div>


		                    </div>

		                    <!-- 2 -->
		                    <div class="item">

		                        <div>
		                            <span class="socialpic2"></span>
																<picture>
																		<source srcset="/dist/images/instagram-icon.webp" type="image/webp">
																		<source srcset="/dist/images/instagram-icon.png" type="image/png">
																		<img class="social_ig_icon" src="/dist/images/instagram-icon.png">
																</picture>
																 <p>If you have bad insomnia like me, you will definitely love this product! It’s literally
		                                the softest pillow I’ve ever laid on. And I went to sleep maybe 5 min after laying on
		                                it.</p>
		                            <div>
		                                <picture>
		                                    <source srcset="/dist/images/igpic2.webp" type="image/webp">
		                                    <source srcset="/dist/images/igpic2.png"
		                                        type="image/png">
		                                    <img src="/dist/images/igpic2.png">
		                                </picture>
		                                <p>Paris Chanel<br><b>@therebirthofparisc</b></p>
		                            </div>
		                        </div>

		                    </div>

		                    <!-- 3 -->
		                    <div class="item">

		                        <div>
		                            <span class="socialpic3"></span>
																<picture>
																		<source srcset="/dist/images/instagram-icon.webp" type="image/webp">
																		<source srcset="/dist/images/instagram-icon.png" type="image/png">
																		<img class="social_ig_icon" src="/dist/images/instagram-icon.png">
																</picture>
																<p>We got the GhostBed mattress and adjustable base and couldn’t love it more</p>
		                            <div>
		                                <picture>
		                                    <source srcset="/dist/images/igpic3.webp" type="image/webp">
		                                    <source srcset="/dist/images/igpic3.png"
		                                        type="image/png">
		                                    <img src="/dist/images/igpic3.png">
		                                </picture>
		                                <p>Lauren<br><b>@theentirelp</b></p>
		                            </div>
		                        </div>

		                    </div>

		                    <!-- 4 -->
		                    <div class="item">

		                        <div>
		                                <span class="socialpic4"></span>
																		<picture>
																				<source srcset="/dist/images/instagram-icon.webp" type="image/webp">
																				<source srcset="/dist/images/instagram-icon.png" type="image/png">
																				<img class="social_ig_icon" src="/dist/images/instagram-icon.png">
																		</picture>
																		 <p>Someone is loving her new bed! &#x2764;&#xfe0f;<b>#ghostbed</b></p>
		                            <div>
		                                <picture>
		                                    <source srcset="/dist/images/igpic4.webp" type="image/webp">
		                                    <source srcset="/dist/images/igpic4.png"
		                                        type="image/png">
		                                    <img src="/dist/images/igpic4.png">
		                                </picture>
		                                <p>Danielle Vasquez<br><b>@donellax3</b></p>
		                            </div>
		                        </div>

		                    </div>

		                    <!-- 5 -->
		                    <div class="item">

		                        <div>
		                                <span class="socialpic5"></span>
																		<picture>
																				<source srcset="/dist/images/instagram-icon.webp" type="image/webp">
																				<source srcset="/dist/images/instagram-icon.png" type="image/png">
																				<img src="/dist/images/instagram-icon.png">
																		</picture>
																		<p>Speaking of naps our new <b>#ghostbed</b> is on fleek. Highly recommended @ghostbed
		                                thanks for the good z"s <b>#bernesepuppy #bernerlife</b></p>
		                            <div>
		                                <picture>
		                                    <source srcset="/dist/images/igpic5.webp" type="image/webp">
		                                    <source srcset="/dist/images/igpic5.png"
		                                        type="image/png">
		                                    <img src="/dist/images/igpic5.png">
		                                </picture>
		                                <p>Dave<br><b>@bernese_mountain_dave</b></p>
		                            </div>
		                        </div>

		                    </div>

		                    <!-- 6 -->
		                    <div class="item">

		                        <div>
		                            <span class="socialpic6"></span>
																<picture>
																		<source srcset="/dist/images/instagram-icon.webp" type="image/webp">
																		<source srcset="/dist/images/instagram-icon.png" type="image/png">
																		<img class="social_ig_icon" src="/dist/images/instagram-icon.png">
																</picture>
																<p>When you find one of the most comfortable beds and don't want to move!! <b>#Tourlife
		                                    #roadie #Slay #ghostbed</b></p>
		                            <div>
		                                <picture>
		                                    <source srcset="/dist/images/igpic6.webp" type="image/webp">
		                                    <source srcset="/dist/images/igpic6.png"
		                                        type="image/png">
		                                    <img src="/dist/images/igpic6.png">
		                                </picture>
		                                <p>Rico Acosta<br><b>@realricoacosta</b></p>
		                            </div>
		                        </div>

		                    </div>


		                </div>
		            </div>
		        </div>

		    </div>


		    <div class="section" id="customer-service">

		        <div class="row">
		            <div class="col-md-6 col-sm-12">
		                <figure>
		                    <picture>
		                        <source srcset="/dist/images/gb_team_update-768x350.webp" type="image/webp">
		                        <source srcset="/dist/images/gb_team_update-768x350.jpg" type="image/jpg">
		                        <img style="border-radius: 17px;" src="/dist/images/gb_team_update-768x350.jpg">
		                    </picture>
		                    <figcaption style="color:#333;font-size:22px;padding-top:10px;" class="figure-caption">GhostBed Team
		                    </figcaption>
		                </figure>
		            </div>
		            <div class="col-md-6 col-sm-12">
		                <h2>Our customer service is so good, <b>it’s haunting</b></h2>
		                <p>We’ve helped more than 500,000 customers find the perfect mattress and get the best night's sleep.
		                    <br><br>
		                    When you buy from GhostBed, our dedicated customer service team is always available to assist you.
		                    Whether you’re just looking or are a long-time customer, we have your back - it’s as simple as that.
		                </p>
		            </div>

		        </div>
		    </div>

		    <!-- <div class="banner">
		        <p>This bed has been life changing!</p>
		        <p>"When my wife and I purchased our GhostBed and pillows, we had been sleeping on a 5 year old spring mattress
		            and were at the point where we literally couldn't sleep on it anymore. We researched every 'in the box'
		            mattress and decided GhostBed was what we wanted to try. GhostBed has great customer service, ordering was
		            super easy and we received the pillows and bed in a few days."</p>
		        <span>GhostBed Owner – Joshua E., 5-star review
		            <picture>
		                <source srcset="/dist/images/STARS-copy.webp" type="image/webp">
		                <source srcset="/dist/images/STARS-copy.png" type="image/png">
		                <img style="position: relative;vertical-align: bottom; width: 140px;"
		                    src="/dist/images/STARS-copy.png"></a>
		            </picture>
		        </span>
		    </div> -->
				<!-- Testimonial section  -->
				<div id="gb_testimonial">
				    <div class="row max-w">
				        <div class="offset-md-1 col-md-10 col-sm-11 col-12">
				            <h4 class="gb_testimonial_title">This bed has been life changing!</h4>
				            <p class="gb_testimonial_content">When my wife and I purchased our GhostBed and pillows, we had been sleeping on a 5 year old spring mattress
						            and were at the point where we literally couldn't sleep on it anymore. We researched every 'in the box'
						            mattress and decided GhostBed was what we wanted to try. GhostBed has great customer service, ordering was
						            super easy and we received the pillows and bed in a few days.</p>
				            <p class="gb_testimonial_name">GhostBed Owner – Joshua E., 5-star review
				                <picture>
				                    <source srcset="/src/images/testimonial_stars.webp" type="image/webp">
				                    <source srcset="/src/images/testimonial_stars.png" type="image/png">
				                    <img src="/src/images/testimonial_stars.png" title="GhostBed rated 5 Stars"
				                        alt="GhostBed rated 5 Stars">
				                </picture>

				            </p>
				        </div>
				    </div>
				</div>
				<!-- Testimonial section  end-->
		    <div class="section" id="as-seen">
		        <h2>As Seen In</h2>

		        <div>

		            <span>
		                <a target="_blank"
		                    href="https://www.menshealth.com/technology-gear/a23335798/ghostbed-luxe-mattress-review/"
		                    rel="noopener noreferrer">
		                    <picture>
		                        <source srcset="/dist/images/menshealth.webp" type="image/webp">
		                        <source srcset="/dist/images/menshealth.png" type="image/png">
		                        <img src="/dist/images/menshealth.png">
		                    </picture>
		                </a>
		                <p>“After some coaxing, out went the Serta and in came the GhostBed.Thanks to the GhostBed, the ice
		                    woman and I have both enjoyed great sleep since its arrival.”</p>
		            </span>

		            <span>
		                <a target="_blank" href="https://cbsaustin.com/features/we-are-austin/ghostbed-11-21-2016"
		                    rel="noopener noreferrer">
		                    <picture>
		                        <source srcset="/dist/images/cbs.webp" type="image/webp">
		                        <source srcset="/dist/images/cbs.png" type="image/png">
		                        <img src="/dist/images/cbs.png">
		                    </picture>
		                </a>
		                <p>This mattress company is thinking outside the box by fitting a bed into one. Michael Garfield is
		                    showing us how GhostBed is changing the mattress game, from cooling foam technology to easy, at-home
		                    delivery and more!</p>
		            </span>

		            <span>
		                <a target="_blank" href="https://www.inc.com/nina-ojeda/2-key-ways-to-stay-competitive-online.html"
		                    rel="noopener noreferrer">
		                    <picture>
		                        <source srcset="/dist/images/inc.webp" type="image/webp">
		                        <source srcset="/dist/images/inc.png" type="image/png">
		                        <img src="/dist/images/inc.png">
		                    </picture>
		                </a>
		                <p>After 15 years as owner and CEO of Nature's Sleep, an industry leader in manufacturing high quality
		                    mattresses…Marc and his team launched GhostBed…to simplify the mattress shopping process.</p>
		            </span>

		            <span>
		                <a target="_blank" href="https://www.entrepreneur.com/article/281629" rel="noopener noreferrer">
		                    <picture>
		                        <source srcset="/dist/images/entre.webp" type="image/webp">
		                        <source srcset="/dist/images/entre.png" type="image/png">
		                        <img src="/dist/images/entre.png">
		                    </picture>
		                </a>
		                <p>The GhostMattress and GhostPillow is one of the first sleeping solutions that keeps the sleeping
		                    environment at the right temperature. This is due to the aerated foam underneath the phase change
		                    material. It absorbs heat and ensures you’ll never wake up hot and sweaty again.”</p>
		            </span>

		            <span>
		                <a target="_blank"
		                    href="https://www.forbes.com/sites/steveolenski/2016/11/16/why-brands-must-never-lose-sight-of-quality/#37970fd66147"
		                    rel="noopener noreferrer">
		                    <picture>
		                        <source srcset="/dist/images/forbes.webp" type="image/webp">
		                        <source srcset="/dist/images/forbes.png" type="image/png">
		                        <img src="/dist/images/forbes.png">
		                    </picture>
		                </a>
		                <p>For Marc L. Werner, CEO & Founder of Nature’s Sleep (parent company to GhostBed) - Quality now is a
		                    combination of old and new expectations. “With every venture and every product, I ask myself, is it
		                    timeless, is it durable, and does it transcend? While the first two are part of the original
		                    definition of quality, transcending customer expectations is the new norm.”</p>
		            </span>

		        </div>

		    </div>

		    <div class="section" id="sleep-trial">

		        <h2>Try GhostBed for <b>101 Nights</b></h2>
		        <h3>More than enough time to discover what you’ve been missing</h3>

		        <div>
		            <a class="cta-btn" href="/mattress/the-ghostbed/">start trial</a>
		            <span>100% money back guarantee.<br>Free shipping. Hassle-Free Returns.</span>
		        </div>

		    </div>

		    <div class="section" id="bubbles">
		        <div class="row">
		            <div class="col-md-6">
		                <picture>
		                    <source srcset="/dist/images/truck-Copy.webp" type="image/webp">
		                    <source srcset="/dist/images/truck-Copy.png" type="image/png">
		                    <img src="/dist/images/truck-Copy.png">
		                </picture>
		                <p>Spooky-Fast Shipping</p>
		                <p>GhostBed has 8 warehouses across the USA. That means we've got the fastest shipping time in the
		                    industry!</p>
		            </div>
		            <div class="col-md-6">
		                <picture>
		                    <source srcset="/dist/images/shipping-box-Copy.webp" type="image/webp">
		                    <source srcset="/dist/images/shipping-box-Copy.png" type="image/png">
		                    <img src="/dist/images/shipping-box-Copy.png">
		                </picture>
		                <p>Your brand new GhostBed</p>
		                <p>will be vacuum-compressed and rolled, saving you money on shipping and makes your mattress WAY easier
		                    to get into your bedroom.</p>
		            </div>
		        </div>
		    </div>

		    <div class="section" id="positive-reviews">
		        <div class="container">
		            <h2><b>25,000+</b>​​​​​​​ Positive Reviews Can't Be Wrong.</h2>

		            <div class="row">
		                <div class="col-md-12">
		                    <div>
		                        <div class="carousel slide multi-item-carousel" id="theCarousel">
		                            <div class="carousel-inner">

		                                <div class="item active">
		                                    <div class="col">

		                                        <a href="#1">
		                                            <div>
		                                                    <span class="reviewheader1" ></span>

		                                                <picture>
		                                                    <source srcset="/dist/images/stars.webp"
		                                                        type="image/webp">
		                                                    <source srcset="/dist/images/stars.png"
		                                                        type="image/png">
		                                                    <img src="/dist/images/stars.png">
		                                                </picture>
		                                                <p><b>Jessie R.</b> Verified Buyer</p>
		                                                <p><b>Awesome bed!</b><br>
		                                                    This bed is awesome when you are pregnant. All my other pregnancy I
		                                                    would have to sleep on my back because my hips and legs would fall
		                                                    asleep within ten minutes. Now in this bed I can sleep on my side
		                                                    comfortably all night! Its amazing. My husband and I no longer wake
		                                                    up with neck or back pain either. Highly recommend this bed.</p>
		                                            </div>
		                                        </a>
		                                    </div>
		                                </div>

		                                <div class="item">
		                                    <div class="col"><a href="#1">
		                                            <div>
		                                                    <span class="reviewheader2" ></span>

		                                                <picture>
		                                                    <source srcset="/dist/images/stars.webp"
		                                                        type="image/webp">
		                                                    <source srcset="/dist/images/stars.png"
		                                                        type="image/png">
		                                                    <img src="/dist/images/stars.png">
		                                                </picture>
		                                                <p><b>Adam Z.</b> Verified Buyer</p>
		                                                <p><b>Best Mattress I've Ever Owned</b><br>
		                                                    As a big guy with a wife that wanted memory foam I slept on the thin
		                                                    mattress she picked out and woke up with back pain daily. After
		                                                    hearing the Drinkin Bros praise this product I took a chance. The
		                                                    mattress is amazing and the pillow is phenomenal. I would recommend
		                                                    both to anyone. </p>
		                                            </div>
		                                        </a></div>
		                                </div>

		                                <div class="item">
		                                    <div class="col"><a href="#1">
		                                            <div>
		                                                    <span class="reviewheader3" ></span>
		                                                <picture>
		                                                    <source srcset="/dist/images/stars.webp"
		                                                        type="image/webp">
		                                                    <source srcset="/dist/images/stars.png"
		                                                        type="image/png">
		                                                    <img src="/dist/images/stars.png">
		                                                </picture>
		                                                <p><b>Devetria R.</b> Verified Buyer</p>
		                                                <p><b>AMAZING</b><br>
		                                                    My husband and I love this bed. We've had it for a couple weeks.
		                                                    Honestly, it was one of the best decisions I've made in a long time!
		                                                    We used to have a California King. It was just a mattress on the
		                                                    floor, it had springs and would constantly stab me in the back. The
		                                                    first night we had this bed I slept great! We both sleep like
		                                                    babies. Sleep, sex, and just chilling on the bed is the best now!
		                                                    Thanks ghost bed.</p>
		                                            </div>
		                                        </a></div>
		                                </div>


		                                <div class="item">
		                                    <div class="col"><a href="#1">
		                                            <div>
		                                                    <span class="reviewheader1" ></span>

		                                                <picture>
		                                                    <source srcset="/dist/images/stars.webp"
		                                                        type="image/webp">
		                                                    <source srcset="/dist/images/stars.png"
		                                                        type="image/png">
		                                                    <img src="/dist/images/stars.png">
		                                                </picture>
		                                                <p><b>Logan W.</b> Verified Buyer</p>
		                                                <p><b>Bye bye pain!</b><br>
		                                                    We bought a king size ghost bed, 3 pillows and a mattress protector.
		                                                    We've had them for over a month now and my neck and back pain are
		                                                    gone.</p>
		                                            </div>
		                                        </a></div>
		                                </div>

		                                <!-- add  more items here -->

		                                <!-- Example item start:  -->
		                                <div class="item">
		                                    <div class="col"><a href="#1">
		                                            <div>
		                                                    <span class="reviewheader2" ></span>

		                                                <picture>
		                                                    <source srcset="/dist/images/stars.webp"
		                                                        type="image/webp">
		                                                    <source srcset="/dist/images/stars.png"
		                                                        type="image/png">
		                                                    <img src="/dist/images/stars.png">
		                                                </picture>
		                                                <p><b>William T.</b> Verified Buyer</p>
		                                                <p><b>Can't believe it helped this much</b><br>
		                                                    Wow, I'm really surprised that it made that much difference. I
		                                                    bought the Ghostbed mattress a few months ago and loved it but, my
		                                                    box spring sucked and was old. Went out and bought the Ghostbed
		                                                    Boxspring as well and holy moly did it change everything. I sleep so
		                                                    amazingly that I'm blown away. If you buy the mattress DEFINITELY
		                                                    get the box spring as well.</p>
		                                            </div>
		                                        </a></div>
		                                </div>
		                                <!--  Example item end -->

		                            </div>
		                        </div>
		                    </div>
		                </div>
		            </div>
		            <a href="/reviews/"><span>Read more customer reviews <i style="vertical-align:middle;"
		                        class="fas fa-angle-right"></i></span></a>
		        </div>

		    </div>

		    <div class="section" style="background:#f8f8f8;" id="payment-options">
		        <h2>Pay on Your Terms</h2>
		        <ul>
		            <li>0% APR* Financing Up to 36 Months</li>
		            <li>Quick and easy flexible financing</li>
		            <li>Pay over time, on your terms</li>
		        </ul>

		        <picture>
		            <source srcset="/dist/images/Affirm_Logo_Full_medium.webp" type="image/webp">
		            <source srcset="/dist/images/Affirm_Logo_Full_medium.png" type="image/png">
		            <img class="affirm-site-modal essbis_reset" data-promo-id="promo_set_pq_2" href="#"
		                style="cursor: pointer;margin:0 auto;max-width: 235px;display:block;margin-bottom: 20px;"
		                src="/dist/images/Affirm_Logo_Full_medium.png">
		        </picture>

		        <p>Also Available:</p>

		        <div id="payments-container">
		            <picture>
		                <source srcset="/dist/images/1-2.webp" type="image/webp">
		                <source srcset="/dist/images/1-2.png" type="image/png">
		                <img data-toggle="tooltip" data-placement="top" data-container="body" title="Amazon PaymentsYou can easily pay with Amazon Payments when placing an order on our website.
		We offer the ability for Amazon Users to pay at checkout with their Amazon Account Information."
		                    src="/dist/images/1-2.png">
		            </picture>
		            <picture>
		                <source srcset="/dist/images/1-36.webp" type="image/webp">
		                <source srcset="/dist/images/1-36.png" type="image/png">
		                <img data-toggle="tooltip" data-placement="top" data-container="body"
		                    title="You can easily pay with Paypal at checkout when placing an order on our website. At checkout, select “Paypal” as the payment method, which will then redirect you to PayPal to make payment. You can pay with your credit card if you don’t have a Paypal account."
		                    src="/dist/images/1-36.png">
		            </picture>
		            <picture>
		                <source srcset="/dist/images/applepaylogo.webp" type="image/webp">
		                <source srcset="/dist/images/applepaylogo.png" type="image/png">
		                <img style="background: white;padding: 17px 17px !important;width: 75px;border-radius: 3px;"
		                    data-toggle="tooltip" data-placement="top" data-container="body"
		                    title="You can easily pay with Apple Pay at checkout when placing an order on our website. Apple Pay offers an easy, secure, and private way to pay on iPhone, iPad, Apple Watch, and Mac."
		                    src="/dist/images/applepaylogo.png">
		            </picture>
		            <picture>
		                <source srcset="/dist/images/googlepaylogo.webp" type="image/webp">
		                <source srcset="/dist/images/googlepaylogo.png" type="image/png">
		                <img style="background: white;padding:9px 0 !important;width: 75px;border-radius: 3px;"
		                    data-toggle="tooltip" data-placement="top" data-container="body"
		                    title="You can easily pay with Google/Chrome Pay at checkout when placing an order on our website."
		                    src="/dist/images/googlepaylogo.png">
		            </picture>
		            <picture>
		                <source srcset="/dist/images/1-50.webp" type="image/webp">
		                <source srcset="/dist/images/1-50.png" type="image/png">
		                <img src="/dist/images/1-50.png">
		            </picture>
		            <picture>
		                <source srcset="/dist/images/1-30.webp" type="image/webp">
		                <source srcset="/dist/images/1-30.png" type="image/png">
		                <img src="/dist/images/1-30.png">
		            </picture>
		            <picture>
		                <source srcset="/dist/images/1-4.webp" type="image/webp">
		                <source srcset="/dist/images/1-4.png" type="image/png">
		                <img src="/dist/images/1-4.png">
		            </picture>
		            <picture>
		                <source srcset="/dist/images/1-19.webp" type="image/webp">
		                <source srcset="/dist/images/1-19.png" type="image/png">
		                <img src="/dist/images/1-19.png">
		            </picture>
		        </div>
		    </div>


		    <script>
				var $=jQuery.noConflict();

		        $(function () {
		            $('.carousel-inner, .carousel-inner2').slick({
		                centerMode: true,
		                centerPadding: '60px',
		                slidesToShow: 3,
		                focusOnSelect: true,
		                responsive: [{
		                        breakpoint: 1000,
		                        settings: {
		                            arrows: true,
		                            centerMode: true,
		                            centerPadding: '40px',
		                            slidesToShow: 2
		                        }
		                    },
		                    {
		                        breakpoint: 650,
		                        settings: {
		                            arrows: true,
		                            centerMode: true,
		                            centerPadding: '40px',
		                            slidesToShow: 1
		                        }
		                    }
		                ]
		            });
		        });
		    </script>

		    <script type="text/javascript">
		        var _affirm_config = {
		            public_api_key: "KYJ9E7CCRHSU6F28",
		            /* Affirm Public API Key */
		            script: "https://cdn1.affirm.com/js/v2/affirm.js"
		        };
		        (function (l, g, m, e, a, f, b) {
		            var d, c = l[m] || {},
		                h = document.createElement(f),
		                n = document.getElementsByTagName(f)[0],
		                k = function (a, b, c) {
		                    return function () {
		                        a[b]._.push([c, arguments])
		                    }
		                };
		            c[e] = k(c, e, "set");
		            d = c[e];
		            c[a] = {};
		            c[a]._ = [];
		            d._ = [];
		            c[a][b] = k(c, a, b);
		            a = 0;
		            for (b = "set add save post open empty reset on off trigger ready setProduct".split(" "); a < b
		                .length; a++) d[b[a]] = k(c, e, b[a]);
		            a = 0;
		            for (b = ["get", "token", "url", "items"]; a < b.length; a++) d[b[a]] = function () {};
		            h.async = !0;
		            h.src = g[f];
		            n.parentNode.insertBefore(h, n);
		            delete g[f];
		            d(g);
		            l[m] = c
		        })(window, _affirm_config, "affirm", "checkout", "ui", "script", "ready");

		        // END AFFIRM.JS EMBED CODE
		    </script>


	</div>
<?php
get_footer();
