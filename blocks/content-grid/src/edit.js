import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import {
	PanelBody,
	TextControl,
	TextareaControl,
	ToggleControl,
	RangeControl,
	Notice,
	SelectControl,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';

const EXCLUDED_TYPES = new Set( [
	'post',
	'page',
	'attachment',
	'revision',
	'nav_menu_item',
	'wp_block',
	'wp_template',
	'wp_template_part',
	'wp_navigation',
	'wp_global_styles',
	'wp_font_family',
	'wp_font_face',
] );

export default function Edit( { attributes, setAttributes } ) {
	const {
		postType,
		cardCount,
		showOverflowCard,
		overflowText,
		sectionEyebrow,
		sectionHeading,
		sectionSub,
		seeAllUrl,
	} = attributes;

	const { postTypeOptions, pluralLabel } = useSelect(
		( select ) => {
			const types =
				select( coreStore ).getPostTypes( { per_page: -1 } ) || [];
			const filtered = types.filter(
				( t ) => ! EXCLUDED_TYPES.has( t.slug )
			);
			const selected = filtered.find( ( t ) => t.slug === postType );
			return {
				postTypeOptions: filtered.map( ( t ) => ( {
					label: t.name,
					value: t.slug,
				} ) ),
				pluralLabel: selected ? selected.name.toLowerCase() : postType,
			};
		},
		[ postType ]
	);

	const blockProps = useBlockProps( {
		className: 'section-wrap bg-raised sa-block-models',
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Data Source', 'semianalysis' ) }>
					<SelectControl
						label={ __( 'Post type', 'semianalysis' ) }
						value={ postType }
						options={ postTypeOptions }
						onChange={ ( val ) =>
							setAttributes( { postType: val } )
						}
					/>
				</PanelBody>
				<PanelBody title={ __( 'Section Header', 'semianalysis' ) }>
					<TextControl
						label={ __( 'Eyebrow', 'semianalysis' ) }
						value={ sectionEyebrow }
						onChange={ ( val ) =>
							setAttributes( { sectionEyebrow: val } )
						}
					/>
					<TextControl
						label={ __( 'Heading', 'semianalysis' ) }
						value={ sectionHeading }
						onChange={ ( val ) =>
							setAttributes( { sectionHeading: val } )
						}
					/>
					<TextareaControl
						label={ __( 'Subheading', 'semianalysis' ) }
						value={ sectionSub }
						onChange={ ( val ) =>
							setAttributes( { sectionSub: val } )
						}
					/>
					<TextControl
						label={ __( 'See All URL', 'semianalysis' ) }
						value={ seeAllUrl }
						onChange={ ( val ) =>
							setAttributes( { seeAllUrl: val } )
						}
					/>
				</PanelBody>
				<PanelBody title={ __( 'Grid Options', 'semianalysis' ) }>
					<RangeControl
						label={ __( 'Cards to show', 'semianalysis' ) }
						value={ cardCount }
						onChange={ ( val ) =>
							setAttributes( { cardCount: val } )
						}
						min={ 1 }
						max={ 12 }
					/>
					<ToggleControl
						label={ __( 'Show overflow card', 'semianalysis' ) }
						checked={ showOverflowCard }
						onChange={ ( val ) =>
							setAttributes( { showOverflowCard: val } )
						}
					/>
					{ showOverflowCard && (
						<TextareaControl
							label={ __( 'Overflow card text', 'semianalysis' ) }
							value={ overflowText }
							onChange={ ( val ) =>
								setAttributes( { overflowText: val } )
							}
						/>
					) }
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="section-inner">
					<Notice status="info" isDismissible={ false }>
						{ `Content grid renders live from the '${ postType }' post type. Configure options in the sidebar.` }
					</Notice>

					<div className="sh-row sa-editor-preview-header">
						<div>
							<div className="section-eyebrow">
								{ sectionEyebrow }
							</div>
							<div className="section-heading">
								{ sectionHeading }
							</div>
							<div
								className="section-sub"
								style={ { marginTop: '8px' } }
							>
								{ sectionSub }
							</div>
						</div>
						<span className="sec-link">
							{ `See all ${ pluralLabel } →` }
						</span>
					</div>

					<div className="model-grid" style={ { marginTop: '32px' } }>
						<a
							className="model-card sa-editor-placeholder-card"
							href="#"
							style={ { pointerEvents: 'none' } }
						>
							<div className="mc-img">
								<div className="sa-editor-placeholder">
									{ __( 'Featured image', 'semianalysis' ) }
								</div>
							</div>
							<div className="mc-body">
								<span
									className="tool-tag"
									style={ {
										color: 'var(--accent)',
										background: 'rgba(247,176,65,0.1)',
										borderColor: 'rgba(247,176,65,0.2)',
									} }
								>
									{ __( 'Category', 'semianalysis' ) }
								</span>
								<div className="mc-title">
									{ __( 'Post title', 'semianalysis' ) }
								</div>
								<div className="mc-desc">
									{ __(
										'Post excerpt will appear here…',
										'semianalysis'
									) }
								</div>
								<div className="mc-foot">
									<button className="btn-read-more">
										{ __( 'Read more →', 'semianalysis' ) }
									</button>
								</div>
							</div>
						</a>
					</div>
				</div>
			</div>
		</>
	);
}
