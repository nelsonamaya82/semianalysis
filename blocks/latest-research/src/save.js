import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const {
		sectionEyebrow,
		sectionHeading,
		exploreUrl,
		featuredArticle,
		articleList,
	} = attributes;

	const blockProps = useBlockProps.save( {
		className: 'section-wrap bg-subtle sa-block-research',
	} );

	return (
		<div { ...blockProps }>
			<div className="section-inner">
				<div className="sh-row">
					<div>
						<RichText.Content
							tagName="div"
							className="section-eyebrow"
							value={ sectionEyebrow }
						/>
						<RichText.Content
							tagName="div"
							className="section-heading"
							value={ sectionHeading }
						/>
					</div>
					<a className="sec-link" href={ exploreUrl }>
						Explore all articles →
					</a>
				</div>

				<div className="research-grid">
					<div className="feat-article">
						{ featuredArticle.imageUrl && (
							<a
								href={ featuredArticle.titleUrl }
								className="feat-img-wrap"
								style={ { display: 'block' } }
								target="_blank"
								rel="noopener noreferrer"
							>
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
							</a>
						) }
						<div className="feat-tag">{ featuredArticle.tag }</div>
						<a
							href={ featuredArticle.titleUrl }
							className="feat-title"
							style={ {
								display: 'block',
								textDecoration: 'none',
								color: 'inherit',
							} }
							target="_blank"
							rel="noopener noreferrer"
						>
							{ featuredArticle.title }
						</a>
						<RichText.Content
							tagName="div"
							className="feat-excerpt"
							value={ featuredArticle.excerpt }
						/>
						<a
							className="btn-read-more-inline"
							href={ featuredArticle.titleUrl }
							target="_blank"
							rel="noopener noreferrer"
						>
							Read more →
						</a>
					</div>

					<div className="art-list">
						{ articleList.map( ( article, index ) => (
							<div key={ index } className="art-item">
								<a
									href={ article.titleUrl }
									className="art-thumb"
									target="_blank"
									rel="noopener noreferrer"
								>
									{ article.thumbUrl && (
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
									) }
								</a>
								<div>
									<div className="art-tag">
										{ article.date }
									</div>
									<a
										href={ article.titleUrl }
										className="art-title"
										style={ {
											display: 'block',
											textDecoration: 'none',
											color: 'inherit',
										} }
										target="_blank"
										rel="noopener noreferrer"
									>
										{ article.title }
									</a>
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
	);
}
