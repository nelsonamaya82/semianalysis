import {
	useBlockProps,
	RichText,
	InspectorControls,
} from '@wordpress/block-editor';
import { PanelBody, ToggleControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

export default function FaqItemEdit( { attributes, setAttributes } ) {
	const { question, answer, defaultOpen } = attributes;

	const blockProps = useBlockProps( { className: 'faq-item' } );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'FAQ Item', 'semianalysis' ) }>
					<ToggleControl
						label={ __( 'Open by default', 'semianalysis' ) }
						checked={ defaultOpen }
						onChange={ ( val ) =>
							setAttributes( { defaultOpen: val } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="faq-q">
					<RichText
						tagName="span"
						value={ question }
						onChange={ ( val ) =>
							setAttributes( { question: val } )
						}
						placeholder={ __( 'Question…', 'semianalysis' ) }
						allowedFormats={ [] }
					/>
					<span className="faq-toggle">
						{ defaultOpen ? '−' : '+' }
					</span>
				</div>
				<div
					className={
						'faq-a' + ( defaultOpen ? '' : ' faq-a-hidden' )
					}
				>
					<RichText
						tagName="span"
						value={ answer }
						onChange={ ( val ) => setAttributes( { answer: val } ) }
						placeholder={ __( 'Answer…', 'semianalysis' ) }
						allowedFormats={ [
							'core/bold',
							'core/italic',
							'core/link',
						] }
					/>
				</div>
			</div>
		</>
	);
}
