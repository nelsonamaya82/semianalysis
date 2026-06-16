import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import {
	PanelBody,
	TextControl,
	ToggleControl,
	Button,
} from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';

function MegamenuPanel( { menu, menuKey, title, setAttributes } ) {
	function updateColumn( colIdx, field, value ) {
		setAttributes( {
			[ menuKey ]: menu.map( ( col, i ) =>
				i === colIdx ? { ...col, [ field ]: value } : col
			),
		} );
	}

	function addColumn() {
		setAttributes( {
			[ menuKey ]: [ ...menu, { heading: '', links: [] } ],
		} );
	}

	function removeColumn( colIdx ) {
		setAttributes( {
			[ menuKey ]: menu.filter( ( _, i ) => i !== colIdx ),
		} );
	}

	function updateLink( colIdx, linkIdx, field, value ) {
		setAttributes( {
			[ menuKey ]: menu.map( ( col, i ) => {
				if ( i !== colIdx ) {
					return col;
				}
				return {
					...col,
					links: col.links.map( ( link, j ) =>
						j === linkIdx ? { ...link, [ field ]: value } : link
					),
				};
			} ),
		} );
	}

	function addLink( colIdx ) {
		setAttributes( {
			[ menuKey ]: menu.map( ( col, i ) => {
				if ( i !== colIdx ) {
					return col;
				}
				return {
					...col,
					links: [ ...col.links, { text: '', url: '#' } ],
				};
			} ),
		} );
	}

	function removeLink( colIdx, linkIdx ) {
		setAttributes( {
			[ menuKey ]: menu.map( ( col, i ) => {
				if ( i !== colIdx ) {
					return col;
				}
				return {
					...col,
					links: col.links.filter( ( _, j ) => j !== linkIdx ),
				};
			} ),
		} );
	}

	return (
		<PanelBody title={ title } initialOpen={ false }>
			{ menu.map( ( col, colIdx ) => (
				<PanelBody
					key={ colIdx }
					title={
						col.heading ||
						/* translators: %d: column number in the megamenu panel */
						sprintf( __( 'Column %d', 'semianalysis' ), colIdx + 1 )
					}
					initialOpen={ false }
				>
					<TextControl
						label={ __( 'Category label', 'semianalysis' ) }
						value={ col.heading }
						onChange={ ( val ) =>
							updateColumn( colIdx, 'heading', val )
						}
					/>
					{ col.links.map( ( link, linkIdx ) => (
						<div
							key={ linkIdx }
							style={ {
								borderTop: '1px solid #3c3c3c',
								paddingTop: '8px',
								marginTop: '8px',
							} }
						>
							<TextControl
								label={ __( 'Label', 'semianalysis' ) }
								value={ link.text }
								onChange={ ( val ) =>
									updateLink( colIdx, linkIdx, 'text', val )
								}
							/>
							<TextControl
								label={ __( 'URL', 'semianalysis' ) }
								value={ link.url }
								onChange={ ( val ) =>
									updateLink( colIdx, linkIdx, 'url', val )
								}
							/>
							<Button
								isDestructive
								variant="secondary"
								onClick={ () => removeLink( colIdx, linkIdx ) }
								style={ { marginBottom: '8px' } }
							>
								{ __( 'Remove link', 'semianalysis' ) }
							</Button>
						</div>
					) ) }
					<Button
						variant="secondary"
						onClick={ () => addLink( colIdx ) }
						style={ { marginTop: '8px', width: '100%' } }
					>
						{ __( '+ Add link', 'semianalysis' ) }
					</Button>
					<Button
						isDestructive
						variant="link"
						onClick={ () => removeColumn( colIdx ) }
						style={ { marginTop: '12px', display: 'block' } }
					>
						{ __( 'Remove column', 'semianalysis' ) }
					</Button>
				</PanelBody>
			) ) }
			<div style={ { padding: '8px 16px' } }>
				<Button
					variant="primary"
					onClick={ addColumn }
					style={ { width: '100%' } }
				>
					{ __( '+ Add column', 'semianalysis' ) }
				</Button>
			</div>
		</PanelBody>
	);
}

export default function Edit( { attributes, setAttributes } ) {
	const { modelsMenu, toolsMenu, simpleLinks } = attributes;

	const blockProps = useBlockProps( { className: 'nav-center' } );

	function updateSimpleLink( idx, field, value ) {
		setAttributes( {
			simpleLinks: simpleLinks.map( ( link, i ) =>
				i === idx ? { ...link, [ field ]: value } : link
			),
		} );
	}

	return (
		<>
			<InspectorControls>
				<MegamenuPanel
					menu={ modelsMenu }
					menuKey="modelsMenu"
					title={ __( 'Models menu', 'semianalysis' ) }
					setAttributes={ setAttributes }
				/>

				<PanelBody
					title={ __( 'Simple links', 'semianalysis' ) }
					initialOpen={ false }
				>
					{ simpleLinks.map( ( link, i ) => (
						<PanelBody
							key={ i }
							title={
								link.label ||
								sprintf(
									/* translators: %d: link number in the simple links panel */
									__( 'Link %d', 'semianalysis' ),
									i + 1
								)
							}
							initialOpen={ false }
						>
							<TextControl
								label={ __( 'Label', 'semianalysis' ) }
								value={ link.label }
								onChange={ ( val ) =>
									updateSimpleLink( i, 'label', val )
								}
							/>
							<TextControl
								label={ __( 'URL', 'semianalysis' ) }
								value={ link.url }
								onChange={ ( val ) =>
									updateSimpleLink( i, 'url', val )
								}
							/>
							<ToggleControl
								label={ __(
									'Open in new tab',
									'semianalysis'
								) }
								checked={ link.newTab }
								onChange={ ( val ) =>
									updateSimpleLink( i, 'newTab', val )
								}
							/>
						</PanelBody>
					) ) }
				</PanelBody>

				<MegamenuPanel
					menu={ toolsMenu }
					menuKey="toolsMenu"
					title={ __( 'Tools menu', 'semianalysis' ) }
					setAttributes={ setAttributes }
				/>
			</InspectorControls>

			<ul { ...blockProps }>
				<li>
					Models <span className="nav-caret">▾</span>
					<div className="nav-dropdown">
						<div className="nav-dropdown-cols">
							{ modelsMenu.map( ( col, i ) => (
								<div key={ i } className="nav-dropdown-col">
									<span className="nav-dropdown-label">
										{ col.heading }
									</span>
									{ col.links.map( ( link, j ) => (
										<a key={ j } href={ link.url }>
											{ link.text }
										</a>
									) ) }
								</div>
							) ) }
						</div>
					</div>
				</li>
				{ simpleLinks[ 0 ] && (
					<li>
						<a
							href={ simpleLinks[ 0 ].url }
							style={ { color: 'inherit' } }
						>
							{ simpleLinks[ 0 ].label }
						</a>
					</li>
				) }
				<li>
					Tools <span className="nav-caret">▾</span>
					<div className="nav-dropdown">
						<div className="nav-dropdown-cols">
							{ toolsMenu.map( ( col, i ) => (
								<div key={ i } className="nav-dropdown-col">
									<span className="nav-dropdown-label">
										{ col.heading }
									</span>
									{ col.links.map( ( link, j ) => (
										<a key={ j } href={ link.url }>
											{ link.text }
										</a>
									) ) }
								</div>
							) ) }
						</div>
					</div>
				</li>
				{ simpleLinks.slice( 1 ).map( ( link, i ) => (
					<li key={ i + 1 }>
						<a
							href={ link.url }
							style={ { color: 'inherit' } }
							{ ...( link.newTab
								? {
										target: '_blank',
										rel: 'noopener noreferrer',
								  }
								: {} ) }
						>
							{ link.label }
						</a>
					</li>
				) ) }
			</ul>
		</>
	);
}
