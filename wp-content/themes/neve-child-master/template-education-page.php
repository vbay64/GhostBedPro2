<?php
/*
Template Name: Education Article
 * The template for displaying all pages.
 *
 * @package Neve
 * @since   1.0.0
*/

$container_class = apply_filters( 'neve_container_class_filter', 'container', 'blog-archive' );

get_header();
?>
<style>
.container-fluid {
  max-width: 1170px;
  margin-top: 2%;
}
.nv-page-title-wrap.nv-big-title .nv-page-title {display:block !important;}
  @media (max-width:660px)
  {
    .container-fluid{margin-top:0;}
  }
</style>

<div class="<?php echo esc_attr( $container_class ); ?> single-page-container">

  <div class="row">
<div class="content-left-wrap col-md-8">
<div id="top-ad" style="display:none; color:#FFF;">

      	<div class="panel-body text-center row" style="margin-bottom:0; padding:4px; display:none;">
      	<div class="col-md-6" style="width: 64%; float: left; padding: 0; padding-left: 0; line-height: 18px;">
	        <span style="font-size:16px;">0% APR* Up To 36 Months</span>
	        <span style="font-size:16px; line-height:15px; display:block;">+</span>
	        <span style="font-size:16px;"><span style="color:#5db9da; font-weight:bold;font-size:16px;">Save $370 Immediately -</span><br />
	        </span>
        </div>
        <a href="/mattress/shop/" class="btn btn-primary btn-lg col-md-6" style="margin-top: 10px; background: #5db9da; color: #fff; width: 86px; font-size: 11px; font-weight: bold; border: 1px solid #5db9da; padding: 6px 6px;">GET THE DEAL!</a>
      </div>
</div>
<!-- MAIN PAGE CONTENT FROM POST BODY GOES HERE -->
    <div class="nv-single-page-wrap col">
      <?php
      do_action( 'neve_page_header', 'single-page' );
      echo "<p class='education_author_name'>by <a href='/author/marc-werner/'> Marc Werner, Founder - Ghostbed</a> </p>";
	  echo "<p class='education_date_title'> Last Updated on ";
	  echo the_time('F jS, Y');
	  echo "</p>";
      do_action( 'neve_before_content', 'single-page' );
      if ( have_posts() ) {
        while ( have_posts() ) {
          the_post();
          get_template_part( 'template-parts/content', 'page' );
        }
      } else {
        get_template_part( 'template-parts/content', 'none' );
      }
      do_action( 'neve_after_content', 'single-page' );
      ?>
    </div><!-- #primary -->
    <div id="marc-footer">
		<div class="marc-bio-box">
			<div class="marc-bio-box-info">
				<a class="marc-bio-box-image" href="/author/marc-werner/" ><figure class="marc-img-box"><img class="marc-img" alt="Marc Wener" src="/dist/images/ceo-marc-headshot.jpg" height="170" width="170"></figure></a>
				<div class="marc-bio-box-profile">
					<span class="marc-bio-box-name"><a href="/author/marc-werner/">Marc Werner</a></span>
					<div class="marc-bio-box-subline">Founder - Ghostbed</div>
				</div>
			</div>
			<p class="social-media-marc">
					<a href="https://twitter.com/mlwerner1"><i class="fab fa-twitter"></i></a>
                    <a href=" https://www.linkedin.com/in/marclwerner/ "><i class="fab fa-linkedin-in"></i></a>
					</p>
			<div class="marc-bio-box-dek">
				<p>After undergoing three neck surgeries, Marc knew what it was like to live and sleep in constant pain. In 2001, after searching fruitlessly for a comfortable pillow and mattress that supported his neck and back...<a href="/author/marc-werner/" target="_blank" rel="nofollow" >Read More</a></p>
			</div>
		</div>

	</div>
<style>
.entry-meta {
    display: block !important;
	padding: 0;
    margin: 0;
}
.single .byline, .group-blog .byline {
    display: none;
}
.entry-meta .posted-on {
    display: block;
}
#marc-footer {
    margin-bottom: 100px;
}
span.tag-name {
    font-size: 16px;
    font-style: italic;
    font-weight: 500;
    margin: -20px 0 0 0px;
    padding: 25px 0 0px 0px;
    display: block;
}
figure.marc-img-box {
    float: left;
    margin-right: 20px;
}
img.marc-img {
    border-radius: 100px;
	width:60px;
}
.marc-bio-box-profile {
    float: left;
}
.marc-bio-box-dek p {
    margin: 40px 0 0 80px;
}
p.social-media-marc {
    text-align: right;
	margin-right: 35px;
}
span.marc-bio-box-name {
    font-size: 25px;
    line-height: 1;
    font-weight: 600;
}
.marc-bio-box-subline {
    font-size: 14px;
}
.marc-bio-box {
    padding: 10px;
    background: #f7f8fa;
    border-radius: 15px;
}
</style>
</div>
<div class="sidebar-wrap col-md-4 content-left-wrap">
	<div id="secondary" class="widget-area" role="complementary" style="text-align:left;">
	<div style="text-align:center; background-color: #f7f8fa; background-image: url(https://ghostbed.com/dist/images/bg-ghostspice.jpg); background-size: cover;" class="textwidget">
    <div id="hide-this" style="margin-top:50px; color:#FFF;">
        <h3 style="padding-top: 20px;" class="panel-title">EXCLUSIVE OFFER</h3>
      <div class="panel-body text-center">
        <span style="color:#5db9da; font-size:26px;">BUY A MATTRESS<br> <b>GET UP TO $200 OFF</b></span><br />
        <span style="font-size:32px;color:#fff; line-height:40px; display:block;">+</span>
        <span style="font-size:22px;color:#fff;">0% APR* Up To 36 Months Payment Plans Available</span>
        <a href="/luxe/" class="btn btn-primary btn-lg" style="margin-top:20px;margin-bottom: 20px;background:#5db9da;color:#fff;font-size:18px;font-weight:bold;border:1px solid #5db9da;padding:15px 25px;">
          GET THE DEAL!</a>
        </span>
      </div>
	</div>

	<div id="top-ad" style="display:none; color:#FFF;">

      	<div class="panel-body text-center row" style="margin-bottom:0; padding:4px;">
      	<div class="col-md-6" style="width: 64%; float: left; padding: 0; padding-left: 0; line-height: 18px;">
	        <span style="font-size:16px;color:#fff;">0% APR* Up To 36 Months</span>
	        <span style="font-size:16px; line-height:15px;color:#fff; display:block;">+</span>
	        <span style="font-size:16px;"><span style="color:#5db9da; font-weight:bold;font-size:16px;">BUY A MATTRESS, GET UP TO $200 OFF</span></span>
        </div>
        <a href="/luxe/" class="btn btn-primary btn-lg col-md-6" style="margin-top: 37px; background: #5db9da; color: #fff; width: 86px; font-size: 11px; font-weight: bold; border: 1px solid #5db9da; padding: 6px 6px;">GET THE DEAL!</a>
      </div>
</div>

	<span class="essbis-share-box" style="top:0px;left:0px;"></span><span class="essbis-share-box" style="top:0px;left:0px;"></span><span class="essbis-share-box" style="top:0px;left:0px;"></span></div>

		<h3>CATEGORIES</h3>
		<div style="background-color:#f7f8fa; padding: 10px 10px 20px 10px; margin-bottom:20px; font-size:8px;">
			<h4>BUYING</h4>
			<ul style="margin: 0 0 1.5em 1em !important;">
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/how-to-choose-the-best-mattress/" title="How to Choose the Best Mattress">How to Choose the Best Mattress for You</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="https://www.ghostbed.com/education/mattress-size-chart/" title="Mattress Size Chart">Mattress Size Chart</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/do-i-need-a-boxspring-mattress/" title="Do I need a Boxspring?">Do I need a Boxspring with my Mattress</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/how-you-can-finance-a-mattress/">How Can I Finance a Mattress</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/when-should-i-replace-my-mattress/">When Should I Replace My Mattress</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/buying-a-mattress-online/">What is the Process in Buying a Mattress Online</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/what-is-the-best-memory-foam-mattress-to-purchase/">What is the Best Memory Foam Mattress To Purchase</a>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/shipping-a-mattress/">Shipping a Mattress: Top Questions Answered</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/memory-foam-mattress-in-a-box/" title="Memory Foam Mattress in a Box">Memory Foam Mattress in a Box</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/how-much-does-a-good-mattress-cost/" title="How Much Does a Good Mattress Cost">How Much Does a Good Mattress Cost</a></li>
			</ul>
		</div>

		<div style="background-color:#f7f8fa; padding: 10px 10px 20px 10px; margin-bottom:20px; font-size:8px;">
			<h4>CARE</h4>
			<ul style="margin: 0 0 1.5em 1em !important;">
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/how-to-clean-your-mattress/" title="How to Clean Your Mattress">How to Clean Your Mattress</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/how-to-remove-blood-stains-from-your-mattress/" title="How to Remove Blood Stains From Your Mattress">How to Remove Blood Stains From Your Mattress</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/how-to-remove-urine-from-your-mattress/" title="How to Remove Urine Stains From Your Mattress">How To Remove Urine Stains From Your Mattress</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/how-to-disinfect-and-sanitize-your-mattress/" title="How to Disinfect and Sanitize Your Memory Foam Mattress">How to Disinfect and Sanitize Your Mattress</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/the-benefits-and-steps-to-rotating-your-mattress/" title="The Benefits and Steps to Rotating Your Mattress">The Benefits and Steps to Rotating Your Mattress</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/top-10-reasons-for-eco-friendly-mattress-cleaning/" title="Top 10 Reasons for Eco Friendly Mattress Cleaning">Top 10 Reasons for Eco Friendly Mattress Cleaning</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/how-to-save-water-damaged-mattress-during-hurricane-or-flood/" title="How to Save a Water Damaged Mattress During a Hurricane or Flood">How to Save a Water Damaged Mattress During a Hurricane or Flood</a></li>
			</ul>
		</div>


<div style="background-color:#f7f8fa; padding: 10px 10px 20px 10px; margin-bottom:20px; font-size:8px;">
			<h4>BENEFITS OF AN IDEAL PILLOW</h4>
			<ul style="margin: 0 0 1.5em 1em !important;">
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/pillow-cooling-technology-and-benefits/" title="Guide: Pillow Cooling Technology and Benefits">Guide: Pillow Cooling Technology and Benefits</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostpillow-vs-mypillow/" title="GhostPillow vs MyPillow">GhostPillow vs MyPillow</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/how-to-wash-pillows/" title="Guide: How to Wash Any Pillow">Guide: How to Wash Any Pillow</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-pillow-side-sleepers/" title="Guide: Best Pillow for Side Sleepers">Guide: Best Pillow for Side Sleepers</a></li>
			</ul>
		</div>


<div style="background-color:#f7f8fa; padding: 10px 10px 20px 10px; margin-bottom:20px; font-size:8px;">
			<h4>ADJUSTABLE BASE</h4>
			<ul style="margin: 0 0 1.5em 1em !important;">
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/10-health-benefits-of-an-adjustable-bed-base/" title="10 Health Benefits of an Adjustable Bed Base">10 Health Benefits of an Adjustable Bed Base</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostbed-vs-amerisleep-adjustable-base-review/" title="GhostBed Adjustable Base vs Amerisleep Adjustable Base Review">GhostBed Adjustable Base vs Amerisleep Adjustable Base Review</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostbed-adjustable-base-vs-lucid-adjustable-base-review/" title="GhostBed Adjustable Base vs Lucid Adjustable Base Review">GhostBed Adjustable Base vs Lucid Adjustable Base Review</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/6-benefits-sleeping-with-your-legs-elevated/" title="GhostBed Adjustable Base vs Tempur-Ergo Plus Review">GhostBed Adjustable Base vs Tempur-Ergo Plus Review</a></li>


<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/6-benefits-sleeping-with-your-legs-elevated/" title="6 Benefits of Sleeping with Your Legs Elevated">6 Benefits of Sleeping with Your Legs Elevated</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/9-benefits-of-sleeping-elevated/" title="9 Benefits of Sleeping Elevated">9 Benefits of Sleeping Elevated</a></li>

<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/10-quality-of-life-benefits-of-an-adjustable-base-bed/" title="10 Quality of Life Benefits of an Adjustable Base Bed">10 Quality of Life Benefits of an Adjustable Base Bed</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/benefits-of-zero-gravity-adjustable-bed-base/" title="Benefits of a Zero Gravity Adjustable Bed Base">Benefits of a Zero Gravity Adjustable Bed Base</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/how-to-sleep-better-with-acid-reflux/" title="How to Sleep Better with Acid Reflux">How to Sleep Better with Acid Reflux</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/sleeping-elevated-helps-with-spinal-alignment-and-health/" title="Sleeping Elevated Helps with Spinal Alignment & Spinal Health">Sleeping Elevated Helps with Spinal Alignment & Spinal Health</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/timeline-and-history-of-adjustable-base-bed/" title="Timeline & History of Adjustable Base Bed">Timeline & History of Adjustable Base Bed</a></li>
			</ul>
		</div>



<div style="background-color:#f7f8fa; padding: 10px 10px 20px 10px; margin-bottom:20px; font-size:8px;">
			<h4>PERSONAL SLEEP TIPS</h4>
			<ul style="margin: 0 0 1.5em 1em !important;">
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-mattress-for-hip-pain/" title="Guide: Best Tips & Mattress for Side SleepersGuide: Best Tips & Mattress for Hip Pain for 2019">Guide: Best Tips & Mattress for Hip Pain for 2019</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-sleeping-positions-for-back-pain/" title="Best Sleeping Positions for Back Pain ">Best Sleeping Positions for Back Pain </a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-mattress-for-arthritis/" title="Guide: Best Tips & Mattress for Arthritis for 2019">Guide: Best Tips & Mattress for Arthritis for 2019</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-firm-mattress/" title="Guide: Best Firm Mattress for 2019">Guide: Best Firm Mattress for 2019</a></li>

			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-mattress-for-side-sleepers/" title="Guide: Best Tips & Mattress for Side Sleepers">Guide: Best Tips & Mattress for Side Sleepers</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-mattress-for-stomach-sleepers/" title="Guide: Best Tips & Mattress for Stomach Sleepers">Guide: Best Tips & Mattress for Stomach Sleepers</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-mattress-for-back-pain/" title="Guide: Best Tips & Mattress for Back Pain">Guide: Best Tips & Mattress for Back Pain</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-mattress-for-kids/" title="Guide: Best Tips & Mattress for Kids">Guide: Best Tips & Mattress for Kids</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-mattress-for-the-money/" title="Guide: Best Tips & Mattress for the Money">Guide: Best Tips & Mattress for the Money</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-mattress-for-heavy-people/" title="Guide: Best Tips & Mattress for Heavy People">Guide: Best Tips & Mattress for Heavy People</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-mattress-for-athletes/" title="Guide: Best Tips & Mattress for Athletes">Guide: Best Tips & Mattress for Athletes</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-mattress-for-couples/" title="Guide: Best Tips & Mattress for Couples">Guide: Best Tips & Mattress for Couples</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-mattress-for-snoring/" title="Guide: Best Tips & Mattress for Snoring">Guide: Best Tips & Mattress for Snoring</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-mattress-for-fibromyalgia/" title="Guide: Best Tips & Mattress for Fibromyalgia">Guide: Best Tips & Mattress for Fibromyalgia</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-mattress-for-sex/" title="Guide: Best Tips & Mattress for Sex">Guide: Best Tips & Mattress for Sex</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/what-is-the-best-side-to-sleep-on/" title="What is the Best Side to Sleep on: Left or Right?">What is the Best Side to Sleep on: Left or Right?</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/how-to-best-sleep-while-being-pregnant/" title="Best Sleep Positions During Pregnancy">Best Sleep Positions During Pregnancy</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/guide-to-determining-how-much-sleep/" title="Easy Guide to Determining How Much Sleep You Need">Guide: Determine How Much Sleep You Need</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/16-tips-to-fall-asleep-quickly/" title="16 Tips on How to Fall Asleep Quickly">16 Tips on How to Fall Asleep Quickly</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/4-tips-when-you-cant-sleep/" title="4 Tips to Do When You Can’t Sleep">4 Tips to Do When You Can’t Sleep</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/9-faqs-benefits-of-sleeping-cool/" title="9 FAQs: Benefits of Sleeping Cool">9 FAQs: Benefits of Sleeping Cool</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/sleep-cooling-tips-for-better-sleep/" title="Tips for Cooler Sleep">Tips for Cooler Sleep</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/best-cooling-mattress-for-hot-sleepers/" title="Guide: Best Cooling Mattress for Hot Sleepers">Guide: Best Cooling Mattress for Hot Sleepers</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/science-and-benefits-of-sleeping-cool/" title="Guide: Science and Benefits of Sleeping Cool">Guide: Science and Benefits of Sleeping Cool</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/9-sleep-tips-when-feeling-sick/" title="9 Sleep Tips When Feeling Sick & How to Recover Fast">9 Sleep Tips When Feeling Sick &amp; How to Recover Fast</a></li>
<li style="font-size:14px; margin-bottom: 3px;"><a href=" /education/sleep-memes/" title="Ghostbed Memes">Best SLEEP MEMES</a></li>

</ul>
		</div>

<div style="background-color:#f7f8fa; padding: 10px 10px 20px 10px; margin-bottom:20px; font-size:8px;">
			<h4>COMPARISON</h4>
			<ul style="margin: 0 0 1.5em 1em !important;">
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/memory-foam-vs-spring-mattress/">Which is Best: Memory Foam vs Spring Mattress</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/foundation-vs-boxspring/">Which is Best: Foundation vs Boxspring</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostbed-vs-casper-review/" title="GhostBed vs Casper Review">GhostBed vs. Casper Mattress Review</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostbed-vs-purple-review/" title="GhostBed vs Purple Mattress Review">GhostBed vs. Purple Mattress</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostbed-vs-leesa-review/" title="GhostBed vs Leesa">GhostBed vs. Leesa Mattress Review</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostbed-vs-tuft-and-needle-review/" title="GhostBed vs Tuft & Needle">GhostBed vs. Tuft & Needle Mattress Review</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostbed-vs-nectar-review/" title="GhostBed vs Nectar">GhostBed vs. Nectar Mattress Review</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostbed-vs-lull-review/" title="GhostBed vs Lull">GhostBed vs. Lull Mattress Review</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostbed-vs-loom-leaf-review/" title="GhostBed vs Loom & Leaf">GhostBed vs. Loom & Leaf Mattress Review</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostbed-vs-saatva-review/" title="GhostBed vs Saatva">GhostBed vs. Saatva Mattress Review</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostbed-vs-brooklyn-bedding-review/" title="GhostBed vs Brooklyn Bedding">GhostBed vs. Brooklyn Bedding Mattress Review</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostbed-vs-helix-mattress-review/" title="GhostBed vs Helix">GhostBed vs. Helix Mattress Review</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostbed-vs-novosbed-mattress-review/" title="GhostBed vs Novosbed">GhostBed vs. Novosbed Review</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostbed-vs-yogabed-mattress-review/" title="GhostBed vs Yogabed">GhostBed vs. Yogabed Review</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/ghostbed-luxe-vs-purple-4-casper-wave-leesa-sapira-tempur-pedic/" title="GhostBed Luxe vs Purple 4, Casper Wave, Leesa Sapira & Tempur-Pedic">GhostBed Luxe vs Purple 4, Casper Wave, Leesa Sapira & Tempur-Pedic</a></li>
			</ul>
		</div>

		<div style="background-color:#f7f8fa; padding: 10px 10px 20px 10px; margin-bottom:20px; font-size:8px;">
			<h4>SIZE COMPARISON</h4>
			<ul style="margin: 0 0 1.5em 1em !important;">
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/twin-vs-twin-xl-comparison/">Size Comparison Guide: Twin vs Twin XL Mattress</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/size-comparison-guide-queen-vs-full-mattress/">Size Comparison Guide: Queen vs Full Mattress</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/king-vs-queen-comparison/" title="Size Comparison Guide: King vs Queen Mattress">Size Comparison Guide: King vs Queen Mattress</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/size-comparison-guide-california-king-vs-king-mattress/" title="Size Comparison Guide: California King vs King Mattress">Size Comparison Guide: California King vs King Mattress</a></li>
			</ul>
		</div>

		<div style="background-color:#f7f8fa; padding: 10px 10px 20px 10px; margin-bottom:20px; font-size:8px;">
			<h4>BED SHEETS</h4>
			<ul style="margin: 0 0 1.5em 1em !important;">
		<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/how-often-to-replace-your-bed-sheets/" title="How Often To Replace Your Bed Sheets">How Often To Replace Your Bed Sheets</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/guide-buying-the-right-bed-sheets-for-me/" title="How To Buy The Right Bed Sheets">How To Buy The Right Bed Sheets</a></li>
                        <li style="font-size:14px; margin-bottom: 3px;"><a href="/education/guide-how-to-wash-bed-sheets/" title="How To Wash Bed Sheets">How To Wash Bed Sheets</a></li>
			<li style="font-size:14px; margin-bottom: 3px;"><a href="/education/guide-supima-cotton-sheets-whats/" title="Guide: Why Supima Cotton Sheets and What’s It All About?">Guide: Why Supima Cotton Sheets and What’s It All About?</a></li>
                        <li style="font-size:14px; margin-bottom: 3px;"><a href="/education/egyptian-pima-supima-cotton-bed-sheets-best-great-sleep/" title="Egyptian, Pima or Supima Cotton Bed Sheets: Which is Best for a Great Sleep?">Egyptian, Pima or Supima Cotton Bed Sheets: Which is Best for a Great Sleep?</a></li>
                        <li style="font-size:14px; margin-bottom: 3px;"><a href="/education/why-thread-count-does-not-matter-when-buying-sheets/" title="Guide: Why Thread Count Does Not Matter When Buying Sheets">Guide: Why Thread Count Does Not Matter When Buying Sheets</a></li>

 <li style="font-size:14px; margin-bottom: 3px;"><a href="/education/guide-why-buy-cooling-bed-sheets/" title="Guide: Why Buy Cooling Bed Sheets">Guide: Why Buy Cooling Bed Sheets</a></li>
                        <li style="font-size:14px; margin-bottom: 3px;"><a href="/education/guide-how-to-choose-the-best-bedsheets/" title="Guide: How To Choose the Best Bed Sheets">Guide: How To Choose the Best Bed Sheets</a></li>
			</ul>
		</div>


	</div>
</div><!-- .sidebar-wrap -->
</div> <!-- row wrap -->
</div>

<div style="background: #f7f8fa; margin:0 auto; padding-bottom:20px; border-top:1px solid #d0d7ca; text-align:center;">
<div style="margin:20px 0;"><span style="font-weight:400;" class="bottomlinetext">TRY THE GHOSTBED AND EXPERIENCE SUPERNATURAL COMFORT</span></div>

<div style="max-width:1200px;" class="mec-fullrow row">

<div style="font-weight:600;margin-bottom: 90px;" class="mec-subcol col-md-6">
<img src="//www.ghostbed.com/dist/images/question2.jpg" style="padding:13px; border:1px solid #434244; border-radius:30px;" />
<h2 style="font-weight:400;" class="education-intro">Flex Payments</h2>
36 Month Flex Pay Option <br />
Order ships within 24 Hours <br />
 &nbsp;<br />
<a href="/flex-pay"><span class="luxury_button" title="Shop Now for your GhostBed Mattress">SHOP NOW</span></a>
</div>

<div style="font-weight:600;" class="mec-subcol mec-right col-md-6">
<img src="//www.ghostbed.com/dist/images/education/question1.jpg" style="padding:13px; border:1px solid #434244; border-radius:30px;" />
<h2 style="font-weight:400;" class="education-intro">One Time Payment</h2>
Pay All At Once <br />
Order ships within 24 hours<br />

 &nbsp;<br />
<a href="/mattress/shop"><span class="luxury_button" title="Shop Now for your GhostBed Mattress">SHOP NOW</span></a>
</div>

</div>
</div>

<style>
@media (max-width:992px){
	#top-ad {
		display:inline-block !important;
		width:100%;
		background-color: #f7f8fa;
    background-image: url(https://2wzy7w43us223kywo2jtmttl-wpengine.netdna-ssl.com/images/bg-ghostspice.jpg);
    background-size: cover;
	}
	#hide-this {display:none !important;}
}
.education-intro {padding: 10px 0;}
</style>
<!-- Start Code to Display Tags on Education Pages for Klaviyo -->
<?php
$posttags = get_the_tags();
if ($posttags) {
		  foreach($posttags as $tag) {

	        echo '<span style="display: none;" class="edu-tag">';
			echo $tag->name;
		    echo '</span>';
		  }
}
?>
<script>
var gb_title = $('.nv-page-title h1').html();
var gb_author = $('.education_author_name a').html();
var gb_url = $("meta[property='og:url']").attr("content");
var gb_description = $("meta[property='og:description']").attr("content");
var gb_image_url = $("meta[property='og:image']").attr("content");
var gb_content_tag = $('.edu-tag').map(function() {
                 return $(this).text();
              }).get();

  var _learnq = _learnq || [];

  // Track View Content
  _learnq.push(['track', 'Viewed Content', {
    'title' : gb_title,
    'image_url' : gb_image_url,
    'url' : gb_url,
    'author' : gb_author,
    'description' : gb_description,
    'category' : "Education",
    'tags' : gb_content_tag
  }]);

</script>
<!-- End Code to Display Tags on Education Pages for Klaviyo -->
<?php get_footer(); ?>
