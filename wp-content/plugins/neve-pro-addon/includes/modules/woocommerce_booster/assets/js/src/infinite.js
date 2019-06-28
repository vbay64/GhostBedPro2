/* global neveWooBooster */
import inView from "in-view";
import { initializeModal } from "./modal.js";
import { initializeWishList } from "./wish-list.js";

let page = 2;
/**
 * Trigger request once the sentinel is in view.
 */
function initializeInfiniteScroll() {
	inView( '.load-more-products' ).on( 'enter', get_more_products );
}

/**
 * Request for more posts.
 */
function get_more_products() {
	document.querySelector( '.load-more-products .nv-loader' ).style.display = "block";
	if ( typeof parent.wp.customize === 'undefined' ) {
		request_more_products();
	} else {
		parent.wp.customize.requestChangesetUpdate().then(
			request_more_products
		);
	}
}

/**
 * Request for more products.
 */
function request_more_products(  ) {
	let request    = new XMLHttpRequest();
	let shop       = document.querySelector( '.nv-shop ul.products' );
	let elem       = document.querySelector( '.load-more-products' );
	let query      = neveWooBooster.infiniteScrollQuery;
	let requestUrl = neveWooBooster.infiniteProductsEndpoint + page + '/';

	if ( typeof wp.customize !== 'undefined' ) {
		requestUrl += '?customize_changeset_uuid=' + wp.customize.settings.changeset.uuid + '&customize_autosaved=on';
	}
	if ( typeof _wpCustomizeSettings !== 'undefined' ) {
		requestUrl += '&customize_preview_nonce=' + _wpCustomizeSettings.nonce.preview;
	}

	request.open( 'POST', requestUrl, true );
	request.setRequestHeader( 'X-WP-Nonce', neveWooBooster.nonce );
	request.setRequestHeader( 'Content-Type', 'application/json/x-www-form-urlencoded; charset=UTF-8' );

	request.onload  = function () {
		let response = JSON.parse( this.response );
		if (this.status >= 200 && this.status < 400) {
			if ( response === '' ) {
				elem.parentNode.removeChild( elem );
				return;
			}
			shop.innerHTML += response;
			initializeModal();
			initializeWishList();
			page++;
			if ( inView.is( document.querySelector( '.load-more-products' ) ) ) {
				request_more_products();
			}
		} else {
			console.log( response );
		}
	};
	request.onerror = function() {};
	request.send( query );
}

export {
	initializeInfiniteScroll
};