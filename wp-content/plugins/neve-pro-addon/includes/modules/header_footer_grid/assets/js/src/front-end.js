function initHeader () {

  let
      headerTag = document.querySelector('header.header'),
      header = document.querySelector('.site-header'),
      transparentHeader = document.querySelector('.hfg_header.neve-transparent-header')

  if (header === null) {
    return
  }

  let
      headerHeight = header.getBoundingClientRect().height,
      main = document.querySelector('.neve-main')

  if (transparentHeader === null) {
    main.style.marginTop = headerHeight + 'px'
  } else {
    main.style.marginTop = -headerHeight + 'px'
  }

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].intersectionRatio > 0) {
      if (transparentHeader !== null) {
        transparentHeader.classList.add('neve-transparent-header')
      }
      headerTag.classList.remove('sticky-on');
    } else {
      if (transparentHeader !== null) {
        transparentHeader.classList.remove('neve-transparent-header')
      }

      headerTag.classList.add('sticky-on');
    }
  }, { rootMargin: '0px 0px 250px 0px' } )
  observer.observe(headerTag);
}

window.addEventListener(
    'DOMContentLoaded',
    function () {
      initHeader()
    }
)
window.addEventListener(
    'selective-refresh-content-rendered',
    function () {
      initHeader()
    }
)

/**
 * Do resize events debounced.
 */
let neveResizeTimeout
window.addEventListener('resize', function () {
  clearTimeout(neveResizeTimeout)
  neveResizeTimeout = setTimeout(initHeader, 500)
})
