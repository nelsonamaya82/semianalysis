import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function faqItemSave( { attributes } ) {
	const { question, answer, defaultOpen } = attributes;

	const blockProps = useBlockProps.save( { className: 'faq-item' } );

	return (
		<div { ...blockProps }>
			<div className="faq-q">
				<RichText.Content tagName="span" value={ question } />
				<span className="faq-toggle">{ defaultOpen ? '−' : '+' }</span>
			</div>
			<div className={ 'faq-a' + ( defaultOpen ? '' : ' faq-a-hidden' ) }>
				<RichText.Content tagName="span" value={ answer } />
			</div>
		</div>
	);
}
