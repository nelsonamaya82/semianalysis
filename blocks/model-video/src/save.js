import { useBlockProps, RichText } from '@wordpress/block-editor';

const PlayIcon = () => (
	<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
		<path d="M8 5.14v14l11-7-11-7z" />
	</svg>
);

export default function save( { attributes } ) {
	const { videoUrl, heading, subtext } = attributes;

	const blockProps = useBlockProps.save( { className: 'video-section' } );

	const placeholder = (
		<>
			<div className="video-play-btn">
				<PlayIcon />
			</div>
			<div className="video-placeholder-label">
				Model walkthrough video
			</div>
		</>
	);

	return (
		<div { ...blockProps }>
			<div className="video-inner">
				<div className="video-eyebrow">See it in action</div>
				<RichText.Content
					tagName="div"
					className="video-heading"
					value={ heading }
				/>
				{ subtext && (
					<RichText.Content
						tagName="div"
						className="video-sub"
						value={ subtext }
					/>
				) }
				{ videoUrl ? (
					<a
						href={ videoUrl }
						target="_blank"
						rel="noreferrer noopener"
						className="video-placeholder"
					>
						{ placeholder }
					</a>
				) : (
					<div className="video-placeholder">{ placeholder }</div>
				) }
			</div>
		</div>
	);
}
