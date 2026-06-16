import { useBlockProps } from '@wordpress/block-editor';
import { createBlock } from '@wordpress/blocks';

const v1 = {
	attributes: {
		items: {
			type: 'array',
			default: [],
		},
	},

	save( { attributes } ) {
		const { items } = attributes;
		const blockProps = useBlockProps.save( {
			className: 'section-wrap bg-subtle sa-block-faq',
		} );

		return (
			<div { ...blockProps }>
				<div className="section-inner">
					<div className="faq-inner">
						<div className="section-heading">
							Frequently asked questions
						</div>
						<div className="faq-list">
							{ items.map( ( item, i ) => (
								<div key={ i } className="faq-item">
									<div className="faq-q">
										{ item.question }
										<span className="faq-toggle">
											{ item.defaultOpen ? '−' : '+' }
										</span>
									</div>
									<div
										className={
											'faq-a' +
											( item.defaultOpen
												? ''
												: ' faq-a-hidden' )
										}
									>
										{ item.answer }
									</div>
								</div>
							) ) }
						</div>
					</div>
				</div>
			</div>
		);
	},

	migrate( attributes ) {
		const innerBlocks = ( attributes.items || [] ).map( ( item ) =>
			createBlock( 'semianalysis/faq-item', {
				question: item.question || '',
				answer: item.answer || '',
				defaultOpen: !! item.defaultOpen,
			} )
		);
		return [ {}, innerBlocks ];
	},
};

export default [ v1 ];
