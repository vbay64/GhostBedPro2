<?php
/**
 * Index template.
 *
 * @package Neve
 */

$container_class = apply_filters( 'neve_container_class_filter', 'container', 'blog-archive' );

get_header();

?>

	<div class="<?php echo esc_attr( $container_class ); ?> archive-container">
		<script>
		    $(function () {
		        $('[data-toggle="tooltip"]').tooltip()

		    })
		</script>
		<script src="/dist/js/homepage_scripts.js"></script>

		<style>
.card {height:100%;    border: 1px solid rgba(253, 253, 253, 0.32) !important;}
.card-body img {
    max-width: 500px;
    width: 100%;
}
.flash-top {
  color: #333;
}
.card-body {
background-color: rgba(255, 255, 255, 0.87);
}
.flash-top h1 {
  font-size:3rem;
  font-weight: bold;
}
.flash-bottom {
background-image: url(https://ghostbed.imgix.net/ghostbed/presidents-day-hero_1a.jpg?fm=pjpg&ixlib=php-1.2.1);
background-size: cover;
background-position: 23%;
background-repeat: no-repeat;
font-weight: 300;
}
.flash-bottom .before {
color: #636363;
    text-decoration: line-through;
    font-size: 27px;
}
.flash-bottom h2 {
  font-size: 2.5rem;
  font-weight: bold;
}

.flash-bottom h3 {
font-size: 1.7rem;
font-weight: 300;
}
.flash-bottom h4 {
  font-size: 2rem;
}
.flash-bottom a {
  text-decoration: none;
  color: #000;
}
.flash-bottom .after {
    color: #af1010;
    font-weight: 900;
}
a:visited.cta-btn {
    color: #fff !important;
}
.btn-warning {
  color: #fff;
  font-size: 1.4rem;
  font-weight: bold;
}
.card .cta-btn {
	font-weight: 700;
	display: inline-block !important;
	padding: 9px 1px;
	width: auto;
	position: relative;
	margin-top: 28px;
	bottom: -20px;
	text-transform: uppercase;
	width: 100%;
}
@media only screen and (max-width: 809px) and (min-width: 767px) {
.flash-bottom h3 {
    font-size: 1.3rem;
}
}
@media (max-width:767px){
.card {height:auto;    margin: 11px 50px;}
.card-body {background-color: rgba(255, 255, 255, 0.89);}
#btm-notice {
    position: relative;
    bottom: -64px;
    color: #4c4c4c;
    background-color: rgba(255, 255, 255, 0.76);
    padding: 4px !important;
}
.flash-bottom {
    background-image: url(https://ghostbed.imgix.net/ghostbed/presidents-day-hero_1a.jpg?fm=pjpg&ixlib=php-1.2.1);
    background-size: cover;
    background-position: 20% 17%;
    background-repeat: no-repeat;
}
#flash-sale_tagline {
	font-size: 20px;
padding: 6px 11px;
font-weight: 400;
line-height: 1.2;
}
}

@media (max-width:600px){
.card {
    margin: 11px 3px;
}
}
@media (max-width: 480px){
h1#flash-sale_title {
    font-size: 33px!important;
}
}
</style>

		<div class="flash-bottom pt-5 pb-5">
		<div class="flash-top text-center pt-4 pb-4">
		  <h1 id="flash-sale_title">Presidents' Day Sale: 25% Off <i><u>Everything!</u></i></h1>
			<p id="flash-sale_tagline" style="font-size: 25px;padding: 6px 0;font-weight: 400;">Premium quality mattresses <i style="font-weight: 600;">priced lower</i> than any major competitor</p>
		</div>
		  <div class="container">
		    <div style="max-width:1200px" class="row text-center">
		      <div class="col-12 col-md-4">
		        <a href="https://www.ghostbed.com/mattress/ghostbed-luxe/">
		        </a><div class="card"><a href="https://www.ghostbed.com/mattress/ghostbed-luxe/">
		          </a><div class="card-body"><a href="https://www.ghostbed.com/mattress/ghostbed-luxe/">
																	<img src="https://ghostbed.imgix.net/ghostbed/luxe-logo.png?fm=png&ixlib=php-1.2.1">
																	<span>Advanced Cooling</span>
		              <img src="https://ghostbed.imgix.net/ghostbed/luxe.png?fm=png&amp;ixlib=php-1.2.1" data-src="https://ghostbed.imgix.net/ghostbed/luxe.png?fm=png&amp;ixlib=php-1.2.1" class="img-fluid pt-3 pb-3 lazyloaded">


		              </a>
<div id="second-block" style="text-align:center;vertical-align:top;flex: 0;display: block;width: 100% !important;max-width: unset;" class="col-md-6">
                                    <span class="pay-text">Pay Now:</span><br>
                                    <p id="dprice" class="bed-price-discount">$1181</p><br>
                                    <span class="small-price bed-price" id="dprice-linethru" style="font-size:inherit !important;">$1575</span>
                                    <span style="margin-left:4px;color:red;">
                                      <span style="color:red !important;" class="small-price" id="discount">($394 OFF)</span>
                                  </span>
                                </div><a href="https://www.ghostbed.com/mattress/ghostbed-luxe/" class="cta-btn" style="color: #000;">Shop The Luxe</a>
		          </div><!-- /card-body -->
		        </div><!-- /card -->

		      </div><!-- /col-4 -->
		      <div class="col-12 col-md-4">
		        <a href="https://www.ghostbed.com/mattress/ghostbed-flex/">
		        </a><div class="card"><a href="https://www.ghostbed.com/mattress/ghostbed-flex/">
						</a><div class="card-body"><a href="https://www.ghostbed.com/mattress/ghostbed-flex/">
																<img src="https://ghostbed.imgix.net/ghostbed/flex-logo.png?fm=png&ixlib=php-1.2.1">
																																	<span>Top Hybrid</span>
		              <img src="https://ghostbed.imgix.net/ghostbed/flex.png?fm=png&ixlib=php-1.2.1" data-src="https://ghostbed.imgix.net/ghostbed/luxe.png?fm=png&amp;ixlib=php-1.2.1" class="img-fluid pt-3 pb-3 lazyloaded">

		              </a>
<div id="second-block" style="text-align:center;vertical-align:top;flex: 0;display: block;width: 100% !important;max-width: unset;" class="col-md-6">
                                    <span class="pay-text">Pay Now:</span><br>
                                    <p id="dprice" class="bed-price-discount">$1114</p><br>
                                    <span class="small-price bed-price" id="dprice-linethru" style="font-size:inherit !important;">$1485</span>
                                    <span style="margin-left:4px;color:red;">
                                      <span style="color:red !important;" class="small-price" id="discount">($371 OFF)</span>
                                  </span>
                                </div><a href="https://www.ghostbed.com/mattress/ghostbed-flex/" class="cta-btn" style="color: #000;">Shop The Flex</a>
		          </div><!-- /card-body -->
		        </div><!-- /card -->

		      </div><!-- /col-4 -->
		      <div class="col-12 col-md-4">
		        <a href="https://www.ghostbed.com/mattress/the-ghostbed/">
		        </a><div class="card"><a href="https://www.ghostbed.com/mattress/the-ghostbed/">
						</a><div class="card-body"><a href="https://www.ghostbed.com/mattress/the-ghostbed/">
							<img style="max-width: 155px !important;" src="https://ghostbed.imgix.net/ghostbed/GhostBed_Solo_Logo_Black.png?fm=png&ixlib=php-1.2.1">
																								<span style="padding-bottom: 13px;">Memory Foam & Latex</span>
			              <img src="https://ghostbed.imgix.net/ghostbed/classic.png?fm=png&ixlib=php-1.2.1" data-src="https://ghostbed.imgix.net/ghostbed/luxe.png?fm=png&amp;ixlib=php-1.2.1" class="img-fluid pt-3 pb-3 lazyloaded">

			              </a>
	<div id="second-block" style="text-align:center;vertical-align:top;flex: 0;display: block;width: 100% !important;max-width: unset;" class="col-md-6">
	                                    <span class="pay-text">Pay Now:</span><br>
	                                    <p id="dprice" class="bed-price-discount">$746</p><br>
	                                    <span class="small-price bed-price" id="dprice-linethru" style="font-size:inherit !important;">$995</span>
	                                    <span style="margin-left:4px;color:red;">
	                                      <span style="color:red !important;" class="small-price" id="discount">($249 OFF)</span>
	                                  </span>
	                                </div><a href="https://www.ghostbed.com/mattress/the-ghostbed/" class="cta-btn" style="color: #000;">Shop The GhostBed</a>
			          </div><!-- /card-body --><!-- /card-body -->
		        </div><!-- /card -->

		      </div><!-- /col-4 -->
		    </div><!-- /row -->
		    <p id="btm-notice" class="text-center pt-3 pb-2">Prices shown for Queen Size</p>
		  </div><!-- /container -->
		</div>

		    <style>
				#dprice {
					font-size: 2.3em !important;
				}
					.card-body > a > img:first-of-type {
					    max-width: 240px !important;
					}
					.card-body > a > span {
						display: inline-block;
						padding-top: 8px;
						font-weight: 500;
					}
						span#discount {
						  font-weight: 900 !important;
							font-size:1.3em !important;
						}
		        #call-out {
		            width: auto !important;
		            filter: drop-shadow(0 0 25px #ffffff) brightness(97%) contrast(106%);
		        }
						#bubbles img {width:auto !important;}
						#homepage-hero {background-position: 10% 36%;}
						.test-container img {top: 35px; float:right;}
						#positive-reviews .item {height:auto !important;}
						/* #compare-mattresses .col-md-4:first-child, #compare-mattresses .col-md-4:nth-child(2) {border:none !important;} */
		    </style>

				<div class="section homepage" id="compare-mattresses">
		        <h2>18 Years of Sleep Technology = <b>4 Amazing Mattresses</b></h2>

		    <div class="row" style="
	    max-width: 1500px;
	">

		            <div class="col-md-6 col-12 sprite-comp sprite-classic" style="
	    background-image: url(https://ghostbed.imgix.net/ghostbed/GhostBed8-2.jpg?auto=compress%2C%20format&h=600)!important;
	">
		                <div>
		                    <h3>Discover The GhostBed</h3>
		                    <p>Our Original Latex + Gel Memory Foam Mattress</p>
		                </div>
		                <a class="cta-btn" href="/mattress/the-ghostbed/">SHOP NOW</a>
		            </div>

		            <div class="col-md-6 col-12 sprite-comp sprite-luxe" style="
	    background-image: url(https://ghostbed.imgix.net/ghostbed/GhostBedLuxeMain-2.jpg?auto=compress%2C%20format&h=600) !important;
	">
		                <div>
		                    <h3>Discover GhostBed Luxe</h3>
		                    <p>The Coolest Bed in the World<b style="font-weight: 400; color:#606060;">™️</b></p>
		                </div>
		                <a class="cta-btn" href="/mattress/ghostbed-luxe/">SHOP NOW</a>
		            </div>

		        </div><div class="row" style="
	    max-width: 1500px;
	">

		            <div class="col-md-6 col-12 sprite-comp sprite-classic" style="
	    background-image: url(https://ghostbed.imgix.net/ghostbed/main-flex-image-4.jpg?auto=compress%2C%20format&h=600)!important;
	">
		                <div>
		                    <h3>Discover The GhostBed Flex</h3>
		                    <p>Enjoy Springy Support & Cooling Comfort</p>
		                </div>
		                <a class="cta-btn" href="/mattress/ghostbed-flex/">SHOP NOW</a>
		            </div>

		            <div class="col-md-6 col-12 sprite-comp sprite-luxe" style="
	    background-image: url(https://ghostbed.imgix.net/ghostbed/rDjQDmp1-top-image.jpg?auto=compress%2C%20format&h=600) !important;
	">
		                <div>
		                    <h3>Discover GhostBed 3D Matrix</h3>
		                    <p>Experience 3 dimensions of comfort<b style="font-weight: 400; color:#606060;">™️</b></p>
		                </div>
		                <a class="cta-btn" href="/mattress/ghostbed-3d-matrix/">SHOP NOW</a>
		            </div>

		        </div>

		        <a style="background-color: #7bc30b;" class="cta-btn" href="/mattress/">COMPARE OUR MATTRESSES</a>

		    </div>

	<style>
	#compare-mattresses .col-md-6 {
	    height: 600px;
	    border: 25px solid #fff !important;
	    border-right: 25px solid #fff !important;
	    position: relative;
	    min-height: 400px !important;
	    background-size: cover !important;
	    background-position: 45% 10%;
	}

	#compare-mattresses .col-md-6:first-child {
	    border-right: 25px solid #fff !important;
	}
	#compare-mattresses .col-md-6>div {
	    position: absolute;
	    margin: 0 auto;
	    right: 0;
	    left: 0;
	    top: 0;
	    background: -webkit-gradient(linear,left top,left bottom,from(#fff),to(rgba(255,255,255,0)));
	    background: linear-gradient(#fff,rgba(255,255,255,0));
	    height: 200px;
	}
	#compare-mattresses .col-md-6 a {
	    position: absolute;
	    bottom: 16px;
	    left: 0;
	    right: 0;
	    margin: 0 auto;
	    width: auto;
	    display: inline-block;
	    width: auto;
	    padding: 10px;
	    max-width: 200px;
	    padding: 10px;
	    font-size: 15px;
	    font-weight: 600;
	}
	</style>



		    <div class="section" id="bundles">

		        <div id="ribbon">
		            <h2>Save up to $999</h2>
		        </div>

		        <h3>When you snag a GhostBed Bundle!</h3>

		        <p>Save now and bundle up with a GhostBed + Foundation or Adjustable Base + GhostSheet Set + 2 GhostPillows</p>

		           		            <img style="margin:0 auto; display:block;" src="https://ghostbed.imgix.net/ghostbed/bundle.png?auto=compress%2Cformat&w=600">

		        <a class="cta-btn" href="/bundles/">shop bundles</a>
		    </div>

		    <div class="section" id="rated-one">
		        <h2>Our customers love us so much, <b>it’s spooky</b></h2>
		        <h3>With all the great features and wonderful service,<br>it is no wonder why GhostBed rates #1</h3>

		        <div style="padding-top: 50px; margin-bottom:0;" class="row">
		            <div class="col-md-4 col-sm-12">
		                    <span class="sprite sprite-cal-logo"></span>
		                <p>101-Night Sleep Trial</p>
		                <p>Sleep on it! Take 101 nights to test your GhostBed. If you don’t believe in GhostBed after your
		                    trial, you can get your money back.</p>
		            </div>

		            <div class="col-md-4 col-sm-12">
									<span class="sprite sprite-box-logo"></span>
		                <p>Blazingly Fast, Free Shipping & Hassle-Free Returns</p>
		                <p>Your new mattress ships fast (within 24-hours) and free (since it’s made in the US!).
		                    <br>
		                    <br>
		                    Order it today and it will ship tomorrow.
		                    <br>
		                    Returning a mattress? That’s free, too.</p>
		            </div>

		            <div class="col-md-4 col-sm-12">
									<span class="sprite sprite-25years"></span>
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


									<img src="https://ghostbed.imgix.net/ghostbed/Mc-Jouney-2.png?auto=compress%2Cformat&w=300">

							</a><p class="cap-tion-mc">Marc Werner's Journey to Starting GhostBed</p></div>
						<div class="col-md-4 col-sm-4"><a data-fancybox="gallery" href="https://vimeo.com/339148047">


									<img src="https://ghostbed.imgix.net/ghostbed/Mc-Jouney-3.png?auto=compress%2Cformat&w=300">

							</a><p class="cap-tion-mc"> Why is GhostBed Different than the Competition</p></div>
						<div class="col-md-4 col-sm-4"><a data-fancybox="gallery" href="https://vimeo.com/339147278">


									<img src="https://ghostbed.imgix.net/ghostbed/Mc-Jouney-1.png?auto=compress%2Cformat&w=300">

							</a><p class="cap-tion-mc">Marc Werner walks you through The GhostBed</p></div>
						</div>
					</div>
				</div>

			</div>
		<style>
			#marc-journey{
				background-image: url(https://ghostbed.imgix.net/ghostbed/Marc-journey-bg-l.jpg?auto=compress%2Cformat&w=1200);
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


		                            <img src="https://ghostbed.imgix.net/ghostbed/playbutton.png?auto=compress%2Cformat&w=59">

		                    </a>
		                    <div>


		                            <img src="https://ghostbed.imgix.net/ghostbed/the_sleep_judge_icon.png?auto=compress%2Cformat&w=69">

		                        <p>GhostBed made it their goal to provide a quality mattress at a reasonable cost, and I think
		                            they did a good job in succeeding in that goal.</p>
		                    </div>
												<div class="critic-stars">


															<img class="critic-star-image" src="https://ghostbed.imgix.net/ghostbed/critic-stars.jpg?auto=compress%2Cformat&w=125">

													</div>
		                </div>
		            </div>

		            <!-- sleepopalis -->
		            <div class="col-md-4 col-sm-12">
		                <div class="box">
		                    <a data-fancybox="gallery" class="reviewpreview1"
		                        href="https://www.youtube.com/embed/05bL2zC7Dzs">

		                            <img src="https://ghostbed.imgix.net/ghostbed/playbutton.png?auto=compress%2Cformat&w=59">

		                    </a>
		                    <div>

		                          		                            <img src="https://ghostbed.imgix.net/ghostbed/reviewlogo3.png?auto=compress%2Cformat&w=69">

		                        <p>The GhostBed mattress has proved to be quite impressive. By offering a level of firmness that
		                            softens up during sleep, the... GhostBed is able to meet the needs of a large number of
		                            sleepers.</p>
		                    </div>
												<div class="critic-stars">

														<img class="critic-star-image" src="https://ghostbed.imgix.net/ghostbed/critic-stars.jpg?auto=compress%2Cformat&w=125">
												</div>
		                </div>
		            </div>

		            <!-- rizknows -->
		            <div class="col-md-4 col-sm-12">
		                <div class="box">
		                    <a data-fancybox="gallery" class="reviewpreview2"
		                        href="https://www.youtube.com/embed/QRxLtZZUelw">


		                            <img src="https://ghostbed.imgix.net/ghostbed/playbutton.png?auto=compress%2Cformat&w=59">

		                    </a>
		                    <div>


		                            <img src="https://ghostbed.imgix.net/ghostbed/reviewlogo1.png?auto=compress%2Cformat&w=69">

		                        <p>Bottom line, if you are a hot sleeper the GhostBed Luxe is one of the best options
		                            available. </p>
		                    </div>
												<div class="critic-stars">

														<img class="critic-star-image" src="https://ghostbed.imgix.net/ghostbed/critic-stars.jpg?auto=compress%2Cformat&w=125">
												</div>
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


				                            <img class="social_ig_icon" src="https://ghostbed.imgix.net/ghostbed/instagram-icon.png?auto=compress%2Cformat&w=25">

		                            <p>Yes Boy.
		                                I Love You So Much.
		                                <b>#daddy #dadsofinstagram #baby #babiesofinstagram #picoftheday</b></p>
		                            <div>


		                                    <img  src="https://ghostbed.imgix.net/ghostbed/igpic1.png?auto=compress%2Cformat&w=58">

		                                <p>Justin Thomas Servais<br><b>@justinservais</b></p>
		                            </div>
		                        </div>


		                    </div>

		                    <!-- 2 -->
		                    <div class="item">

		                        <div>
		                            <span class="socialpic2"></span>


																		<img class="social_ig_icon" src="https://ghostbed.imgix.net/ghostbed/instagram-icon.png?auto=compress%2Cformat&w=25">

																 <p>If you have bad insomnia like me, you will definitely love this product! It’s literally
		                                the softest pillow I’ve ever laid on. And I went to sleep maybe 5 min after laying on
		                                it.</p>
		                            <div>


		                                    <img src="https://ghostbed.imgix.net/ghostbed/igpic2.png?auto=compress%2Cformat&w=58">

		                                <p>Paris Chanel<br><b>@therebirthofparisc</b></p>
		                            </div>
		                        </div>

		                    </div>

		                    <!-- 3 -->
		                    <div class="item">

		                        <div>
		                            <span class="socialpic3"></span>


																		<img class="social_ig_icon" src="https://ghostbed.imgix.net/ghostbed/instagram-icon.png?auto=compress%2Cformat&w=25">

																<p>We got the GhostBed mattress and adjustable base and couldn’t love it more</p>
		                            <div>


		                                    <img src="https://ghostbed.imgix.net/ghostbed/igpic3.png?auto=compress%2Cformat&w=58">

		                                <p>Lauren<br><b>@theentirelp</b></p>
		                            </div>
		                        </div>

		                    </div>

		                    <!-- 4 -->
		                    <div class="item">

		                        <div>
		                                <span class="socialpic4"></span>


																				<img class="social_ig_icon" src="https://ghostbed.imgix.net/ghostbed/instagram-icon.png?auto=compress%2Cformat&w=25">

																		 <p>Someone is loving her new bed! &#x2764;&#xfe0f;<b>#ghostbed</b></p>
		                            <div>


		                                    <img src="https://ghostbed.imgix.net/ghostbed/igpic4.png?auto=compress%2Cformat&w=58">

		                                <p>Danielle Vasquez<br><b>@donellax3</b></p>
		                            </div>
		                        </div>

		                    </div>

		                    <!-- 5 -->
		                    <div class="item">

		                        <div>
		                                <span class="socialpic5"></span>


																				<img src="https://ghostbed.imgix.net/ghostbed/instagram-icon.png?auto=compress%2Cformat&w=25">

																		<p>Speaking of naps our new <b>#ghostbed</b> is on fleek. Highly recommended @ghostbed
		                                thanks for the good z"s <b>#bernesepuppy #bernerlife</b></p>
		                            <div>


		                                    <img src="https://ghostbed.imgix.net/ghostbed/igpic5.png?auto=compress%2Cformat&w=58">

		                                <p>Dave<br><b>@bernese_mountain_dave</b></p>
		                            </div>
		                        </div>

		                    </div>

		                    <!-- 6 -->
		                    <div class="item">

		                        <div>
		                            <span class="socialpic6"></span>


																		<img class="social_ig_icon" src="https://ghostbed.imgix.net/ghostbed/instagram-icon.png?auto=compress%2Cformat&w=25">

																<p>When you find one of the most comfortable beds and don't want to move!! <b>#Tourlife
		                                    #roadie #Slay #ghostbed</b></p>
		                            <div>


		                                    <img src="https://ghostbed.imgix.net/ghostbed/igpic6.png?auto=compress%2Cformat&w=58">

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


		                        <img style="border-radius: 17px;" src="https://ghostbed.imgix.net/ghostbed/gb_team_update-768x350.jpg?auto=compress%2Cformat&w=720">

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

		                <source srcset="/dist/images/STARS-copy.webp" type="image/webp">
		                <source srcset="/dist/images/STARS-copy.png?auto=compress%2Cformat&w=" type="image/png">
		                <img style="position: relative;vertical-align: bottom; width: 140px;"
		                    src="https://ghostbed.imgix.net/ghostbed/STARS-copy.png?auto=compress%2Cformat&w="></a>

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


				                    <img src="/src/images/testimonial_stars.png?auto=compress%2Cformat&w=100" title="GhostBed rated 5 Stars"
				                        alt="GhostBed rated 5 Stars">


				            </p>
				        </div>
				    </div>
				</div>
				<!-- Testimonial section  end-->
		    <div class="section" id="as-seen">
		        <h2>As Seen In</h2>

		        <div>

		            <span>
		                <a target="_blank" href="https://cbsaustin.com/features/we-are-austin/ghostbed-11-21-2016"
		                    rel="noopener noreferrer">


		                        <img src="https://ghostbed.imgix.net/ghostbed/cbs.png?auto=compress%2Cformat&w=90">

		                </a>
		                <p>This mattress company is thinking outside the box by fitting a bed into one. Michael Garfield is
		                    showing us how GhostBed is changing the mattress game, from cooling foam technology to easy, at-home
		                    delivery and more!</p>
		            </span>

		            <span>
		                <a target="_blank" href="https://www.inc.com/nina-ojeda/2-key-ways-to-stay-competitive-online.html"
		                    rel="noopener noreferrer">


		                        <img src="https://ghostbed.imgix.net/ghostbed/inc.png?auto=compress%2Cformat&w=75">

		                </a>
		                <p>After 15 years as owner and CEO of Nature's Sleep, an industry leader in manufacturing high quality
		                    mattresses…Marc and his team launched GhostBed…to simplify the mattress shopping process.</p>
		            </span>

		            <span>
		                <a target="_blank" href="https://www.entrepreneur.com/article/281629" rel="noopener noreferrer">


		                        <img src="https://ghostbed.imgix.net/ghostbed/entre.png?auto=compress%2Cformat&w=165">

		                </a>
		                <p>The GhostMattress and GhostPillow is one of the first sleeping solutions that keeps the sleeping
		                    environment at the right temperature. This is due to the aerated foam underneath the phase change
		                    material. It absorbs heat and ensures you’ll never wake up hot and sweaty again.”</p>
		            </span>

		            <span>
		                <a target="_blank"
		                    href="https://www.forbes.com/sites/steveolenski/2016/11/16/why-brands-must-never-lose-sight-of-quality/#37970fd66147"
		                    rel="noopener noreferrer">


		                        <img src="https://ghostbed.imgix.net/ghostbed/forbes.png?auto=compress%2Cformat&w=100">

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
		                    <span class="sprite sprite-truck-Copy"></span>
		                <p>Spooky-Fast Shipping</p>
		                <p>GhostBed has 8 warehouses across the USA. That means we've got the fastest shipping time in the
		                    industry!</p>
		            </div>
		            <div class="col-md-6">
										<span class="sprite sprite-shipping-box-Copy"></span>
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


		                               		                                                    <img src="https://ghostbed.imgix.net/ghostbed/stars.png?auto=compress%2Cformat&w=60">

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



		                                                    <img src="https://ghostbed.imgix.net/ghostbed/stars.png?auto=compress%2Cformat&w=60">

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


		                                                    <img src="https://ghostbed.imgix.net/ghostbed/stars.png?auto=compress%2Cformat&w=60">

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



		                                                    <img src="https://ghostbed.imgix.net/ghostbed/stars.png?auto=compress%2Cformat&w=60">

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



		                                                    <img src="https://ghostbed.imgix.net/ghostbed/stars.png?auto=compress%2Cformat&w=60">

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


		            <img class="affirm-site-modal essbis_reset" data-promo-id="promo_set_pq_2" href="#"
		                style="cursor: pointer;margin:0 auto;max-width: 235px;display:block;margin-bottom: 20px;"
		                src="https://ghostbed.imgix.net/ghostbed/Affirm_Logo_Full_medium.png?auto=compress%2Cformat&w=200">

		        <p>Also Available:</p>

		        <div id="payments-container">


		                <img data-toggle="tooltip" data-placement="top" data-container="body" title="Amazon PaymentsYou can easily pay with Amazon Payments when placing an order on our website.
		We offer the ability for Amazon Users to pay at checkout with their Amazon Account Information."
		                    src="https://ghostbed.imgix.net/ghostbed/1-2.png?auto=compress%2Cformat&w=90">



		                <img data-toggle="tooltip" data-placement="top" data-container="body"
		                    title="You can easily pay with Paypal at checkout when placing an order on our website. At checkout, select “Paypal” as the payment method, which will then redirect you to PayPal to make payment. You can pay with your credit card if you don’t have a Paypal account."
		                    src="https://ghostbed.imgix.net/ghostbed/1-36.png?auto=compress%2Cformat&w=90">



		                <img style="background: white;padding: 17px 17px !important;width: 75px;border-radius: 3px;"
		                    data-toggle="tooltip" data-placement="top" data-container="body"
		                    title="You can easily pay with Apple Pay at checkout when placing an order on our website. Apple Pay offers an easy, secure, and private way to pay on iPhone, iPad, Apple Watch, and Mac."
		                    src="https://ghostbed.imgix.net/ghostbed/applepaylogo.png?auto=compress%2Cformat&w=56">



		                <img style="background: white;padding:9px 0 !important;width: 75px;border-radius: 3px;"
		                    data-toggle="tooltip" data-placement="top" data-container="body"
		                    title="You can easily pay with Google/Chrome Pay at checkout when placing an order on our website."
		                    src="https://ghostbed.imgix.net/ghostbed/googlepaylogo.png?auto=compress%2Cformat&w=90">



		                <img src="https://ghostbed.imgix.net/ghostbed/1-50.png?auto=compress%2Cformat&w=90">



		                <img src="https://ghostbed.imgix.net/ghostbed/1-30.png?auto=compress%2Cformat&w=90">



		                <img src="https://ghostbed.imgix.net/ghostbed/1-4.png?auto=compress%2Cformat&w=90">



		                <img src="https://ghostbed.imgix.net/ghostbed/1-19.png?auto=compress%2Cformat&w=90">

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
