/* global neveLifterBooster */
import inView from "in-view";

let page = 2;

/**
 * Trigger request once the sentinel is in view.
 */
function initializeInfiniteScroll() {
    inView('.lifter-load-more-posts').on('enter', get_more_courses);
}

/**
 * Request for more posts.
 */
function get_more_courses() {
    document.querySelector('.nv-loader').style.display = "block";
    if (typeof parent.wp.customize === 'undefined') {
        request_more_courses();
    } else {
        parent.wp.customize.requestChangesetUpdate().then(
            request_more_courses
        );
    }
}

/**
 * Request for more products.
 */
function request_more_courses() {
    let request = new XMLHttpRequest();
    let listing = document.querySelector('.llms-course-list');
    if (listing === null) {
        listing = document.querySelector('.llms-membership-list');
        if (listing === null) {
            return;
        }
    }
    let elem = document.querySelector('.load-more-courses');
    let requestUrl = neveLifterBooster.infiniteCoursesEndpoint + page + '/';
    let query      = neveLifterBooster.infiniteScrollQuery;
    if (elem === null) {
        elem = document.querySelector('.load-more-memberships');
        if (elem === null) {
            return;
        }
        requestUrl = neveLifterBooster.infiniteMembershipsEndpoint + page + '/';
    }

    if (typeof wp.customize !== 'undefined') {
        requestUrl += '?customize_changeset_uuid=' + wp.customize.settings.changeset.uuid + '&customize_autosaved=on';
    }
    if (typeof _wpCustomizeSettings !== 'undefined') {
        requestUrl += '&customize_preview_nonce=' + _wpCustomizeSettings.nonce.preview;
    }

    request.open('POST', requestUrl, true);
    request.setRequestHeader('X-WP-Nonce', neveLifterBooster.nonce);
    request.setRequestHeader('Content-Type', 'application/json/x-www-form-urlencoded; charset=UTF-8');

    request.onload = function () {
        let response = JSON.parse(this.response);
        if (this.status >= 200 && this.status < 400) {
            if (response === '') {
                elem.parentNode.removeChild(elem);
                return;
            }
            listing.innerHTML += response;
            page++;
            if (inView.is(elem)) {
                request_more_courses();
            }
        } else {
            console.log(response);
        }
    };
    request.onerror = function () {
    };
    request.send(query);
}

export {
    initializeInfiniteScroll
};
