import { useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';

export default function save() {
	const blockProps = useBlockProps.save( {
		className: 'section-wrap bg-subtle sa-block-faq',
	} );

	const innerBlocksProps = useInnerBlocksProps.save( {
		className: 'faq-list',
	} );

	return (
		<div { ...blockProps }>
			<div className="section-inner">
				<div className="faq-inner">
					<div className="section-heading">
						Frequently asked questions
					</div>
					<div { ...innerBlocksProps } />
				</div>
			</div>
		</div>
	);
}
