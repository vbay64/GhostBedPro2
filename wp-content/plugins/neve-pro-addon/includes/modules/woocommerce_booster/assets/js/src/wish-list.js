/* global neveWooBooster */

import axios from 'axios';

let wishListTimeout;

function initializeWishList() {
    toggleAddToWishList();
    removeFromWishList();
}

/**
 * Add or remove current item to wish list on shop page.
 */
function toggleAddToWishList() {
    let wlTrigger = document.getElementsByClassName('add-to-wl');
    for (let i = 0; i < wlTrigger.length; i++) {
        wlTrigger[i].addEventListener(
            'click', function (e) {
                e.preventDefault();

                let pid = this.getAttribute('data-pid');
                pid = parseInt(pid);
                let svg = wlTrigger[i].querySelector('svg'),
                    inWishlist = false,
                    wlNotification = document.querySelector('.nv-wl-notification'),
                    wlNotificationContent = wlNotification.querySelector(
                        '.wl-notification-content'),
                    notificationHeart = wlNotification.querySelector(
                        '.wl-notification-icon');

                wlNotification.classList.add('in-view');
                notificationHeart.classList.add('hidden');
                wlNotificationContent.innerHTML = '<span class="nv-loader"></span>';
                if (typeof wishListTimeout !== 'undefined' &&
                    wishListTimeout !== '') {
                    clearTimeout(wishListTimeout);
                }
                if (wlTrigger[i].classList.contains('item-added')) {
                    inWishlist = true;
                    wlTrigger[i].classList.remove('item-added');
                    svg.classList.remove('heart-pop');
                } else {
                    wlTrigger[i].classList.add('item-added');
                    svg.classList.add('heart-pop');
                }
                animateHeart(wlTrigger[i]);

                postRequest(pid).then(
                    function (response) {
                        notificationHeart.classList.remove('hidden');
                        if (response.data.code === 'success') {
                            if (inWishlist === true) {
                                wlNotificationContent.innerHTML = neveWooBooster.i18n.wishListNoticeTextRemove;
                                wlNotification.classList.remove('added');
                                wlNotification.classList.add('removed');
                            } else {
                                wlNotificationContent.innerHTML = neveWooBooster.i18n.wishListNoticeTextAdd;
                                wlNotification.classList.add('added');
                                wlNotification.classList.remove('removed');
                            }
                        }
                    }
                ).catch(
                    function (err) {
                        wlTrigger[i].classList.toggle('item-added');
                        svg.classList.toggle('heart-pop');
                        wlNotification.classList.add('removed');
                        wlNotificationContent.innerHTML = neveWooBooster.i18n.wishlistError;
                        console.error(err.message);
                    }
                );
                wishListTimeout = setTimeout(
                    function () {
                        wlNotification.classList.remove('in-view');
                        wlNotification.classList.remove('added');
                        wlNotification.classList.remove('removed');
                    },
                    2000
                );
            }
        );
    }
}

/**
 * Remove item form wish list on My Account page.
 */
function removeFromWishList() {
    let wlItems = document.querySelectorAll('.nv-wl-product');
    if (wlItems === null) {
        return false;
    }

    for (let i = 0; i < wlItems.length; i++) {
        let removeBtn = wlItems[i].querySelector('.remove-wl-item');

        removeBtn.addEventListener('click', function () {
            wlItems[i].classList.add('is-loading');
            let pid = this.getAttribute('data-pid');
            pid = parseInt(pid);
            postRequest(pid).then(
                function (response) {
                    let container = document.querySelector('.nv-wishlist-wrap'),
                        remainingChildren = container.children.length;
                    if (remainingChildren === 0) {
                        container.innerHTML = neveWooBooster.i18n.emptyWishList;
                    } else {
                        removeFadeOut(wlItems[i], 200);
                    }
                }
            ).catch(
                function (err) {
                    wlItems[i].classList.remove('is-loading');
                    console.error(err.message);
                }
            );
        });
    }
}

/**
 * Request function
 * @param pid Product id.
 */
function postRequest(pid) {
    return new Promise(function (resolve, reject) {
        let requestUrl = neveWooBooster.wishListEndpoint + pid + '/';
        let config = {
            headers: {
                'X-WP-Nonce': neveWooBooster.nonce,
                'Content-Type': 'application/json; charset=UTF-8',
            }
        };

        axios.get(requestUrl, config).then(response => {
            resolve(response);
        }).catch((error) => {
            let response = error.response.data;
            let responseText = response.message;
            reject(
                {
                    code: response.code,
                    message: responseText
                }
            );
        });
    });
}

/**
 * Animate hearts to spread and disappear.
 * @param heart
 */
function animateHeart(heart) {
    let clones = randomInt(2, 4);
    for (let it = 1; it <= clones; it++) {
        let clone = heart.querySelector('svg').cloneNode(true),
            size = randomInt(5, 16);
        heart.appendChild(clone);
        clone.classList.remove('heart-pop');
        clone.setAttribute('width', size);
        clone.setAttribute('height', size);
        clone.style.position = 'absolute';
        clone.style.transition = 'transform 0.5s cubic-bezier(0.12, 0.74, 0.58, 0.99) 0.3s, opacity 1s ease-out .5s';
        let animTimeout = setTimeout(function () {
            clone.style.transform = 'translate3d(' +
                (plusOrMinus() * randomInt(10, 20)) + 'px,' +
                (plusOrMinus() * randomInt(10, 20)) + 'px,0)';
            clone.style.opacity = 0;
            clearTimeout(animTimeout);
        }, 1);
        let removeNodeTimeout = setTimeout(function () {
            clone.parentNode.removeChild(clone);
            clearTimeout(removeNodeTimeout);
        }, 2500);
    }
}

/**
 * Returns +/- 1.
 * @returns {number}
 */
function plusOrMinus() {
    return Math.random() < 0.5 ? -1 : 1;
}

/**
 * Random int between min and max.
 *
 * @param min
 * @param max
 * @returns {number}
 */
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

/**
 * Fade out the element and then remove it.
 * @param el
 * @param speed
 */
function removeFadeOut(el, speed) {
    let seconds = speed / 1000;
    el.style.transition = 'opacity ' + seconds + 's ease';
    el.style.opacity = 0;
    setTimeout(
        function () {
            el.parentNode.removeChild(el);
        },
        speed
    );
}

export {
    initializeWishList
};
