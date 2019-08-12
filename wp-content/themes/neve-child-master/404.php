<?php

/**
 * The template for displaying 404 pages (Not Found).
 *
 * @package zerif
 */

get_header(); ?>
<div class="clear"></div>
</header> <!-- / END HOME SECTION  -->

<div class="error404">
    <div class="container">
        <div class="row row-modify">
            <div class="col-md-12 align-items-center">
                <h1 class="title">Gh<img class="fade" src="/wp-content/uploads/2018/09/gb-logo.png">stbed BOO! BOO!</h1>
                <p class="message">We're embarrassed.. sorry, the page you're looking for is unavailable.</p>
                <p class="sub-message">Please visit our homepage.</p>
                <a href="https://www.ghostbed.com/" class="btn btn-primary btn-lg" role="button" aria-pressed="true">Back to Home</a><br/><br/>
                
            </div>
        </div>
    </div>
</div>



<style>
    /* Global CSS */
    .error404 {
        padding: 18% 0 12% 0;
    }

    @keyframes fadeInOut {
        0% {
            opacity: 0;
        }

        45% {
            opacity: 1;
        }

        100% {
            opacity: 0;
        }

    }

    .fade {
        opacity: 0;
        animation-name: fadeInOut;
        animation-duration: 5s;
        animation-iteration-count: infinite;
    vertical-align: bottom;
    }
    .col-md-12.align-items-center {
        margin-top: 7.5%;
        text-align: center;
        margin-bottom: 5%;
    }

    .message,
    .sub-message {
        margin-bottom: 0;

    }

    .title {
        text-transform: uppercase;
        font-size: 4.1em;
        line-height: 1;
        margin-bottom: 2px;
    }

    a.btn.btn-primary.btn-lg {
        text-transform: uppercase;
        padding: 10px 20px;
        font-size: 1.4em;
    }
a.btn.btn-primary.btn-lg:visited {
    color: #fff !important;
}
</style>

<?php get_footer(); ?>