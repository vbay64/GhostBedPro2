/* global neveWooBooster */
/* jshint expr: true */

import { tns } from 'tiny-slider/src/tiny-slider';

/**
 * Initialize modal.
 */
function initializeModal() {
	openModal();
	handleClose();
}

/**
 * Open quick view modal
 */
function openModal() {
	/* Get trigger element */
	let modalTrigger = document.getElementsByClassName( 'nv-quick-view-product' );

	let clickEvent = function() {
		let target = this.getAttribute( 'href' ).substr( 1 ),
				pid = this.getAttribute( 'data-pid' ),
				modalWindow = document.getElementById( target );

		modalWindow.classList.add( 'open' );

		request_modal_content( pid );
	};

	/* Set click event handler for all trigger elements */
	for ( let i = 0; i < modalTrigger.length; i++ ) {
		modalTrigger[i].addEventListener(
				'click', clickEvent
		);
	}
}

/**
 * Handle modal close.
 */
function handleClose() {
	let closeButton = document.querySelectorAll( '.jsModalClose' ),
			closeOverlay = document.querySelectorAll( '.jsOverlay' );

	/* Set click event handler for close buttons */
	for ( let i = 0; i < closeButton.length; i++ ) {
		closeButton[i].addEventListener( 'click', closeModal );
	}
	/* Set click event handler for modal overlay */
	for ( let i = 0; i < closeOverlay.length; i++ ) {
		closeOverlay[i].addEventListener( 'click', closeModal );
	}
}

/**
 * Close quick view modal.
 */
function closeModal() {
	let modal = document.querySelector( '.nv-modal' );
	modal.classList.remove( 'open' );
	setTimeout( function() {
		document.querySelector( '.nv-modal-container' ).
				classList.
				add( 'is-loading' );
	}, 500 );

}

/**
 * Request modal content.
 * @param pid
 * @returns {Promise}
 */
function request_modal_content(pid) {
	return new Promise(
			function(resolve, reject) {
				let request = new XMLHttpRequest();
				let requestUrl = neveWooBooster.modalContentEndpoint + pid + '/';
				let modalContainer = document.querySelector(
						'.nv-modal-inner-content' );
				request.open( 'GET', requestUrl, true );
				request.setRequestHeader( 'Content-Type',
						'application/x-www-form-urlencoded; charset=UTF-8' );
				request.setRequestHeader( 'X-WP-Nonce', neveWooBooster.nonce );
				request.onload = function() {
					let response = JSON.parse( this.response );
					if ( response.status === 'success' && this.status === 200 ) {
						resolve( modalContainer.innerHTML = response.markup );
						let slider = tns( {
							container: '.nv-qv-gallery-wrap .nv-slider-gallery',
							slideBy: 1,
							arrowKeys: true,
							loop: true,
							autoplay: false,
							items: 1,
							edgePadding: 0,
							autoplayButtonOutput: false,
							autoplayHoverPause: true,
							speed: 1000,
							autoplayButton: false,
							controls: true,
							navPosition: 'bottom',
							nav: false,
							prevButton: '.nv-slider-controls .prev',
							nextButton: '.nv-slider-controls .next'
						} );
					} else {
						modalContainer.innerHTML = response.markup;
					}
					document.querySelector( '.nv-modal-container' ).
							classList.
							remove( 'is-loading' );
				};
				request.onerror = function() {};
				request.send();
			}
	).catch(function(err) {
		console.log(err);
	});
}

export {
	initializeModal
};
