import {
	useBlockProps,
	RichText,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';
import { PanelBody, TextControl, Button } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const EMPTY_ARTICLE = {
	thumbUrl: '',
	thumbId: 0,
	thumbAlt: '',
	date: '',
	title: '',
	titleUrl: '#',
	category: '',
};

export default function Edit( { attributes, setAttributes } ) {
	const {
		sectionEyebrow,
		sectionHeading,
		exploreUrl,
		featuredArticle,
		articleList,
	} = attributes;

	const blockProps = useBlockProps( {
		className: 'section-wrap bg-subtle sa-block-research',
	} );

	function updateFeatured( patch ) {
		setAttributes( { featuredArticle: { ...featuredArticle, ...patch } } );
	}

	function addArticle() {
		if ( articleList.length >= 4 ) {
			return;
		}
		setAttributes( {
			articleList: [ ...articleList, { ...EMPTY_ARTICLE } ],
		} );
	}

	function removeArticle( index ) {
		setAttributes( {
			articleList: articleList.filter( ( _, i ) => i !== index ),
		} );
	}

	function updateArticle( index, patch ) {
		const next = articleList.map( ( art, i ) =>
			i === index ? { ...art, ...patch } : art
		);
		setAttributes( { articleList: next } );
	}

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Section', 'semianalysis' ) }>
					<TextControl
						label={ __( 'Explore All URL', 'semianalysis' ) }
						value={ exploreUrl }
						onChange={ ( val ) =>
							setAttributes( { exploreUrl: val } )
						}
					/>
				</PanelBody>

				<PanelBody
					title={ __( 'Featured Article', 'semianalysis' ) }
					initialOpen={ false }
				>
					<TextControl
						label={ __( 'Tag', 'semianalysis' ) }
						value={ featuredArticle.tag }
						onChange={ ( val ) => updateFeatured( { tag: val } ) }
					/>
					<TextControl
						label={ __( 'Title URL', 'semianalysis' ) }
						value={ featuredArticle.titleUrl }
						onChange={ ( val ) =>
							updateFeatured( { titleUrl: val } )
						}
					/>
					<MediaUploadCheck>
						<MediaUpload
							onSelect={ ( media ) =>
								updateFeatured( {
									imageUrl: media.url,
									imageId: media.id,
									imageAlt: media.alt ?? '',
								} )
							}
							allowedTypes={ [ 'image' ] }
							value={ featuredArticle.imageId }
							render={ ( { open } ) => (
								<Button
									variant="secondary"
									onClick={ open }
									style={ {
										marginBottom: '8px',
										width: '100%',
									} }
								>
									{ featuredArticle.imageUrl
										? __(
												'Replace Featured Image',
												'semianalysis'
										  )
										: __(
												'Select Featured Image',
												'semianalysis'
										  ) }
								</Button>
							) }
						/>
					</MediaUploadCheck>
					{ featuredArticle.imageUrl && (
						<>
							<TextControl
								label={ __( 'Image Alt Text', 'semianalysis' ) }
								value={ featuredArticle.imageAlt }
								onChange={ ( val ) =>
									updateFeatured( { imageAlt: val } )
								}
							/>
							<Button
								variant="link"
								isDestructive
								onClick={ () =>
									updateFeatured( {
										imageUrl: '',
										imageId: 0,
										imageAlt: '',
									} )
								}
								style={ {
									marginBottom: '8px',
									display: 'block',
								} }
							>
								{ __( 'Remove Image', 'semianalysis' ) }
							</Button>
						</>
					) }
				</PanelBody>

				<PanelBody
					title={ __( 'Article List', 'semianalysis' ) }
					initialOpen={ false }
				>
					<div className="sa-research-inspector">
						{ articleList.map( ( article, index ) => (
							<div key={ index } className="sa-article-row">
								<div className="sa-article-row-header">
									<span>
										{ __( 'Article', 'semianalysis' ) }{ ' ' }
										{ index + 1 }
									</span>
									<Button
										variant="link"
										isDestructive
										onClick={ () => removeArticle( index ) }
									>
										{ __( 'Remove', 'semianalysis' ) }
									</Button>
								</div>
								<TextControl
									label={ __( 'Title', 'semianalysis' ) }
									value={ article.title }
									onChange={ ( val ) =>
										updateArticle( index, { title: val } )
									}
								/>
								<TextControl
									label={ __( 'Title URL', 'semianalysis' ) }
									value={ article.titleUrl }
									onChange={ ( val ) =>
										updateArticle( index, {
											titleUrl: val,
										} )
									}
								/>
								<TextControl
									label={ __( 'Date', 'semianalysis' ) }
									value={ article.date }
									onChange={ ( val ) =>
										updateArticle( index, { date: val } )
									}
								/>
								<TextControl
									label={ __( 'Category', 'semianalysis' ) }
									value={ article.category }
									onChange={ ( val ) =>
										updateArticle( index, {
											category: val,
										} )
									}
								/>
								<MediaUploadCheck>
									<MediaUpload
										onSelect={ ( media ) =>
											updateArticle( index, {
												thumbUrl: media.url,
												thumbId: media.id,
												thumbAlt: media.alt ?? '',
											} )
										}
										allowedTypes={ [ 'image' ] }
										value={ article.thumbId }
										render={ ( { open } ) => (
											<Button
												variant="secondary"
												onClick={ open }
												style={ {
													marginBottom: '8px',
													width: '100%',
												} }
											>
												{ article.thumbUrl
													? __(
															'Replace Thumbnail',
															'semianalysis'
													  )
													: __(
															'Select Thumbnail',
															'semianalysis'
													  ) }
											</Button>
										) }
									/>
								</MediaUploadCheck>
								{ article.thumbUrl && (
									<Button
										variant="link"
										isDestructive
										onClick={ () =>
											updateArticle( index, {
												thumbUrl: '',
												thumbId: 0,
												thumbAlt: '',
											} )
										}
										style={ {
											display: 'block',
											marginBottom: '8px',
										} }
									>
										{ __(
											'Remove Thumbnail',
											'semianalysis'
										) }
									</Button>
								) }
							</div>
						) ) }
					</div>
					{ articleList.length < 4 && (
						<Button
							variant="secondary"
							onClick={ addArticle }
							style={ { width: '100%' } }
						>
							{ __( '+ Add Article', 'semianalysis' ) }
						</Button>
					) }
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="section-inner">
					<div className="sh-row">
						<div>
							<RichText
								tagName="div"
								className="section-eyebrow"
								value={ sectionEyebrow }
								onChange={ ( val ) =>
									setAttributes( { sectionEyebrow: val } )
								}
								placeholder={ __( 'Eyebrow…', 'semianalysis' ) }
								allowedFormats={ [] }
							/>
							<RichText
								tagName="div"
								className="section-heading"
								value={ sectionHeading }
								onChange={ ( val ) =>
									setAttributes( { sectionHeading: val } )
								}
								placeholder={ __(
									'Section heading…',
									'semianalysis'
								) }
								allowedFormats={ [] }
							/>
						</div>
						<span className="sec-link">Explore all articles →</span>
					</div>

					<div className="research-grid">
						<div className="feat-article">
							{ featuredArticle.imageUrl ? (
								<div className="feat-img-wrap">
									<img
										src={ featuredArticle.imageUrl }
										alt={ featuredArticle.imageAlt }
										style={ {
											width: '100%',
											height: '100%',
											objectFit: 'cover',
											display: 'block',
										} }
									/>
								</div>
							) : (
								<div className="feat-img-wrap">
									<div className="sa-feat-img-placeholder">
										{ __(
											'Select featured image in sidebar →',
											'semianalysis'
										) }
									</div>
								</div>
							) }
							<div className="feat-tag">
								{ featuredArticle.tag || (
									<em style={ { opacity: 0.4 } }>
										{ __(
											'Tag (set in sidebar)',
											'semianalysis'
										) }
									</em>
								) }
							</div>
							<RichText
								tagName="div"
								className="feat-title"
								value={ featuredArticle.title }
								onChange={ ( val ) =>
									updateFeatured( { title: val } )
								}
								placeholder={ __(
									'Featured article title…',
									'semianalysis'
								) }
								allowedFormats={ [] }
							/>
							<RichText
								tagName="div"
								className="feat-excerpt"
								value={ featuredArticle.excerpt }
								onChange={ ( val ) =>
									updateFeatured( { excerpt: val } )
								}
								placeholder={ __(
									'Article excerpt…',
									'semianalysis'
								) }
								allowedFormats={ [
									'core/bold',
									'core/italic',
								] }
							/>
							<span className="btn-read-more-inline">
								Read more →
							</span>
						</div>

						<div className="art-list">
							{ articleList.length === 0 && (
								<p
									style={ {
										color: 'rgba(255,255,255,0.25)',
										fontSize: '13px',
										fontStyle: 'italic',
									} }
								>
									{ __(
										'Add articles using the sidebar panel →',
										'semianalysis'
									) }
								</p>
							) }
							{ articleList.map( ( article, index ) => (
								<div key={ index } className="art-item">
									<div className="art-thumb">
										{ article.thumbUrl ? (
											<img
												src={ article.thumbUrl }
												alt={ article.thumbAlt }
												style={ {
													width: '100%',
													height: '100%',
													objectFit: 'cover',
													display: 'block',
												} }
											/>
										) : null }
									</div>
									<div>
										<div className="art-tag">
											{ article.date }
										</div>
										<div className="art-title">
											{ article.title }
										</div>
										<div className="art-meta">
											{ article.category }
										</div>
									</div>
								</div>
							) ) }
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
