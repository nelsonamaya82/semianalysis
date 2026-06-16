document.addEventListener( 'DOMContentLoaded', function () {
	var nav = document.querySelector( 'nav' );
	if ( ! nav ) {
		return;
	}

	var scrollThreshold = 10;

	function onScroll() {
		if ( window.scrollY > scrollThreshold ) {
			nav.classList.add( 'nav-scrolled' );
		} else {
			nav.classList.remove( 'nav-scrolled' );
		}
	}

	window.addEventListener( 'scroll', onScroll, { passive: true } );
	onScroll();
} );
