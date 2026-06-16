import {
	useBlockProps,
	useInnerBlocksProps,
	InnerBlocks,
} from '@wordpress/block-editor';

const ALLOWED_BLOCKS = [ 'semianalysis/faq-item' ];

const TEMPLATE = [
	[
		'semianalysis/faq-item',
		{ question: 'Question?', answer: 'Answer.', defaultOpen: true },
	],
	[
		'semianalysis/faq-item',
		{ question: 'Question?', answer: 'Answer.', defaultOpen: false },
	],
];

export default function Edit() {
	const blockProps = useBlockProps( {
		className: 'section-wrap bg-subtle sa-block-faq',
	} );

	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'faq-list' },
		{
			allowedBlocks: ALLOWED_BLOCKS,
			template: TEMPLATE,
			renderAppender: InnerBlocks.ButtonBlockAppender,
		}
	);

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
