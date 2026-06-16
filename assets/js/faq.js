document.addEventListener( 'DOMContentLoaded', function () {
	var questions = document.querySelectorAll( '.faq-q' );

	questions.forEach( function ( question ) {
		var item   = question.closest( '.faq-item' );
		var answer = item && item.querySelector( '.faq-a' );

		if ( ! answer ) {
			return;
		}

		// Ensure keyboard accessibility for the question heading.
		question.setAttribute( 'role', 'button' );
		question.setAttribute( 'tabindex', '0' );

		var isOpen = ! answer.classList.contains( 'faq-a-hidden' );
		question.setAttribute( 'aria-expanded', isOpen ? 'true' : 'false' );

		function toggle() {
			var open   = ! answer.classList.contains( 'faq-a-hidden' );
			var toggle = question.querySelector( '.faq-toggle' );

			if ( open ) {
				answer.classList.add( 'faq-a-hidden' );
				question.setAttribute( 'aria-expanded', 'false' );
				if ( toggle ) toggle.textContent = '+';
			} else {
				answer.classList.remove( 'faq-a-hidden' );
				question.setAttribute( 'aria-expanded', 'true' );
				if ( toggle ) toggle.textContent = '−';
			}
		}

		question.addEventListener( 'click', toggle );

		question.addEventListener( 'keydown', function ( e ) {
			if ( e.key === 'Enter' || e.key === ' ' ) {
				e.preventDefault();
				toggle();
			}
		} );
	} );
} );
