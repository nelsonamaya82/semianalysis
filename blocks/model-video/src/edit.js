import {
	useBlockProps,
	RichText,
	InspectorControls,
} from '@wordpress/block-editor';
import { PanelBody, TextControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const PlayIcon = () => (
	<svg
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
		width="22"
		height="22"
	>
		<path d="M8 5.14v14l11-7-11-7z" fill="currentColor" />
	</svg>
);

export default function Edit( { attributes, setAttributes } ) {
	const { videoUrl, heading, subtext } = attributes;

	const blockProps = useBlockProps( { className: 'video-section' } );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Video', 'semianalysis' ) }>
					<TextControl
						label={ __( 'Video URL', 'semianalysis' ) }
						value={ videoUrl }
						onChange={ ( val ) =>
							setAttributes( { videoUrl: val } )
						}
						placeholder="https://…"
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="video-inner">
					<div className="video-eyebrow">See it in action</div>
					<RichText
						tagName="div"
						className="video-heading"
						value={ heading }
						onChange={ ( val ) =>
							setAttributes( { heading: val } )
						}
						placeholder={ __( 'Heading…', 'semianalysis' ) }
					/>
					<RichText
						tagName="div"
						className="video-sub"
						value={ subtext }
						onChange={ ( val ) =>
							setAttributes( { subtext: val } )
						}
						placeholder={ __( 'Subtext…', 'semianalysis' ) }
					/>
					<div className="video-placeholder">
						<div className="video-play-btn">
							<PlayIcon />
						</div>
						<div className="video-placeholder-label">
							{ videoUrl
								? __(
										'Video linked — will open on click',
										'semianalysis'
								  )
								: __(
										'Model walkthrough video',
										'semianalysis'
								  ) }
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
