<?php
/**
 * SemiAnalysis theme functions and definitions.
 *
 * @package semianalysis
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Enqueue theme styles and scripts.
 */
function semianalysis_enqueue_assets(): void {
	$theme_uri = get_template_directory_uri();
	$theme_dir = get_template_directory();

	// Compiled SCSS to main.css.
	wp_enqueue_style(
		'semianalysis-styles',
		$theme_uri . '/assets/css/main.css',
		array(),
		file_exists( $theme_dir . '/assets/css/main.css' )
			? (string) filemtime( $theme_dir . '/assets/css/main.css' )
			: null
	);

	// Google Fonts — preconnect hints (null version intentional for external resources).
	wp_enqueue_style(
		'semianalysis-fonts-preconnect',
		'https://fonts.googleapis.com',
		array(),
		null // phpcs:ignore WordPress.WP.EnqueuedResourceParameters.MissingVersion
	);
	wp_enqueue_style(
		'semianalysis-fonts-preconnect-gstatic',
		'https://fonts.gstatic.com',
		array(),
		null // phpcs:ignore WordPress.WP.EnqueuedResourceParameters.MissingVersion
	);

	// Outfit font.
	wp_enqueue_style(
		'semianalysis-fonts',
		'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap',
		array( 'semianalysis-fonts-preconnect', 'semianalysis-fonts-preconnect-gstatic' ),
		null // phpcs:ignore WordPress.WP.EnqueuedResourceParameters.MissingVersion
	);

	// Nav JS (deferred via filter below).
	wp_enqueue_script(
		'semianalysis-nav',
		$theme_uri . '/assets/js/nav.js',
		array(),
		file_exists( $theme_dir . '/assets/js/nav.js' )
			? (string) filemtime( $theme_dir . '/assets/js/nav.js' )
			: null,
		true
	);
}
add_action( 'wp_enqueue_scripts', 'semianalysis_enqueue_assets' );

/**
 * Add crossorigin attribute to font preconnect links.
 *
 * @param string $tag    The full HTML link tag.
 * @param string $handle The style handle.
 * @return string
 */
function semianalysis_font_preconnect_crossorigin( string $tag, string $handle ): string {
	if ( 'semianalysis-fonts-preconnect-gstatic' === $handle ) {
		return str_replace( "rel='stylesheet'", "rel='preconnect' crossorigin", $tag );
	}
	if ( 'semianalysis-fonts-preconnect' === $handle ) {
		return str_replace( "rel='stylesheet'", "rel='preconnect'", $tag );
	}
	return $tag;
}
add_filter( 'style_loader_tag', 'semianalysis_font_preconnect_crossorigin', 10, 2 );

/**
 * Add defer attribute to nav script.
 *
 * @param string $tag    The full HTML script tag.
 * @param string $handle The script handle.
 * @return string
 */
function semianalysis_defer_scripts( string $tag, string $handle ): string {
	if ( 'semianalysis-nav' === $handle ) {
		return str_replace( '<script ', '<script defer ', $tag );
	}
	return $tag;
}
add_filter( 'script_loader_tag', 'semianalysis_defer_scripts', 10, 2 );

/**
 * Theme supports and editor styles.
 */
function semianalysis_setup(): void {
	add_theme_support( 'block-templates' );
	add_theme_support( 'editor-styles' );
	add_theme_support( 'wide-alignment' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'custom-logo' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );

	add_editor_style( 'assets/css/main.css' );
	add_editor_style( 'assets/css/editor-style.css' );
}
add_action( 'after_setup_theme', 'semianalysis_setup' );

/**
 * Register the "semianalysis" pattern category.
 */
function semianalysis_register_pattern_categories(): void {
	register_block_pattern_category(
		'semianalysis',
		array( 'label' => __( 'SemiAnalysis', 'semianalysis' ) )
	);
}
add_action( 'init', 'semianalysis_register_pattern_categories' );

/**
 * Register the "semianalysis" block category.
 *
 * @param array $categories Existing block categories.
 * @return array
 */
function semianalysis_block_categories( array $categories ): array {
	return array_merge(
		array(
			array(
				'slug'  => 'semianalysis',
				'title' => __( 'SemiAnalysis', 'semianalysis' ),
				'icon'  => null,
			),
		),
		$categories
	);
}
add_filter( 'block_categories_all', 'semianalysis_block_categories' );

/**
 * Register Button block style variations.
 */
function semianalysis_register_block_styles(): void {
	register_block_style(
		'core/button',
		array(
			'name'  => 'sa-primary',
			'label' => __( 'SA Primary', 'semianalysis' ),
		)
	);
	register_block_style(
		'core/button',
		array(
			'name'  => 'sa-outline',
			'label' => __( 'SA Outline', 'semianalysis' ),
		)
	);
	register_block_style(
		'core/button',
		array(
			'name'  => 'sa-nav-ghost',
			'label' => __( 'Nav Ghost', 'semianalysis' ),
		)
	);
	register_block_style(
		'core/button',
		array(
			'name'  => 'sa-nav-solid',
			'label' => __( 'Nav Solid', 'semianalysis' ),
		)
	);
}
add_action( 'init', 'semianalysis_register_block_styles' );

/**
 * Register custom blocks.
 */
function semianalysis_register_blocks(): void {
	register_block_type( get_template_directory() . '/blocks/nav' );
	register_block_type( get_template_directory() . '/blocks/content-grid' );
	register_block_type( get_template_directory() . '/blocks/latest-research' );
	register_block_type( get_template_directory() . '/blocks/faq' );
	register_block_type( get_template_directory() . '/blocks/model-meta' );
	register_block_type( get_template_directory() . '/blocks/model-video' );
}
add_action( 'init', 'semianalysis_register_blocks' );

/**
 * Register CPT: sa-model.
 */
function semianalysis_register_cpt_model(): void {
	$labels = array(
		'name'               => _x( 'Models', 'post type general name', 'semianalysis' ),
		'singular_name'      => _x( 'Model', 'post type singular name', 'semianalysis' ),
		'add_new'            => __( 'Add New', 'semianalysis' ),
		'add_new_item'       => __( 'Add New Model', 'semianalysis' ),
		'edit_item'          => __( 'Edit Model', 'semianalysis' ),
		'new_item'           => __( 'New Model', 'semianalysis' ),
		'view_item'          => __( 'View Model', 'semianalysis' ),
		'view_items'         => __( 'View Models', 'semianalysis' ),
		'search_items'       => __( 'Search Models', 'semianalysis' ),
		'not_found'          => __( 'No models found.', 'semianalysis' ),
		'not_found_in_trash' => __( 'No models found in Trash.', 'semianalysis' ),
		'all_items'          => __( 'All Models', 'semianalysis' ),
		'menu_name'          => __( 'Models', 'semianalysis' ),
		'name_admin_bar'     => __( 'Model', 'semianalysis' ),
	);

	register_post_type(
		'sa-model',
		array(
			'labels'       => $labels,
			'public'       => true,
			'has_archive'  => true,
			'show_in_rest' => true,
			'rewrite'      => array( 'slug' => 'models' ),
			'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ),
			'menu_icon'    => 'dashicons-chart-bar',
		)
	);
}
add_action( 'init', 'semianalysis_register_cpt_model' );

/**
 * Register taxonomy: sa-model-category.
 */
function semianalysis_register_taxonomy_model_category(): void {
	$labels = array(
		'name'          => _x( 'Model Categories', 'taxonomy general name', 'semianalysis' ),
		'singular_name' => _x( 'Model Category', 'taxonomy singular name', 'semianalysis' ),
		'search_items'  => __( 'Search Model Categories', 'semianalysis' ),
		'all_items'     => __( 'All Model Categories', 'semianalysis' ),
		'edit_item'     => __( 'Edit Model Category', 'semianalysis' ),
		'update_item'   => __( 'Update Model Category', 'semianalysis' ),
		'add_new_item'  => __( 'Add New Model Category', 'semianalysis' ),
		'new_item_name' => __( 'New Model Category Name', 'semianalysis' ),
		'menu_name'     => __( 'Model Categories', 'semianalysis' ),
	);

	register_taxonomy(
		'sa-model-category',
		array( 'sa-model' ),
		array(
			'labels'       => $labels,
			'hierarchical' => false,
			'show_in_rest' => true,
			'rewrite'      => array( 'slug' => 'model-category' ),
		)
	);
}
add_action( 'init', 'semianalysis_register_taxonomy_model_category' );

/**
 * Register CPT: sa-tool.
 */
function semianalysis_register_cpt_tool(): void {
	$labels = array(
		'name'               => _x( 'Tools', 'post type general name', 'semianalysis' ),
		'singular_name'      => _x( 'Tool', 'post type singular name', 'semianalysis' ),
		'add_new'            => __( 'Add New', 'semianalysis' ),
		'add_new_item'       => __( 'Add New Tool', 'semianalysis' ),
		'edit_item'          => __( 'Edit Tool', 'semianalysis' ),
		'new_item'           => __( 'New Tool', 'semianalysis' ),
		'view_item'          => __( 'View Tool', 'semianalysis' ),
		'view_items'         => __( 'View Tools', 'semianalysis' ),
		'search_items'       => __( 'Search Tools', 'semianalysis' ),
		'not_found'          => __( 'No tools found.', 'semianalysis' ),
		'not_found_in_trash' => __( 'No tools found in Trash.', 'semianalysis' ),
		'all_items'          => __( 'All Tools', 'semianalysis' ),
		'menu_name'          => __( 'Tools', 'semianalysis' ),
		'name_admin_bar'     => __( 'Tool', 'semianalysis' ),
	);

	register_post_type(
		'sa-tool',
		array(
			'labels'       => $labels,
			'public'       => true,
			'has_archive'  => true,
			'show_in_rest' => true,
			'rewrite'      => array( 'slug' => 'tools' ),
			'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ),
			'menu_icon'    => 'dashicons-calculator',
		)
	);
}
add_action( 'init', 'semianalysis_register_cpt_tool' );

/**
 * Register taxonomy: sa-tool-category.
 */
function semianalysis_register_taxonomy_tool_category(): void {
	$labels = array(
		'name'          => _x( 'Tool Categories', 'taxonomy general name', 'semianalysis' ),
		'singular_name' => _x( 'Tool Category', 'taxonomy singular name', 'semianalysis' ),
		'search_items'  => __( 'Search Tool Categories', 'semianalysis' ),
		'all_items'     => __( 'All Tool Categories', 'semianalysis' ),
		'edit_item'     => __( 'Edit Tool Category', 'semianalysis' ),
		'update_item'   => __( 'Update Tool Category', 'semianalysis' ),
		'add_new_item'  => __( 'Add New Tool Category', 'semianalysis' ),
		'new_item_name' => __( 'New Tool Category Name', 'semianalysis' ),
		'menu_name'     => __( 'Tool Categories', 'semianalysis' ),
	);

	register_taxonomy(
		'sa-tool-category',
		array( 'sa-tool' ),
		array(
			'labels'       => $labels,
			'hierarchical' => false,
			'show_in_rest' => true,
			'rewrite'      => array( 'slug' => 'tool-category' ),
		)
	);
}
add_action( 'init', 'semianalysis_register_taxonomy_tool_category' );

/**
 * Register ACF field group for sa-model posts (programmatic, no UI dependency).
 */
if ( function_exists( 'acf_add_local_field_group' ) ) {
	acf_add_local_field_group(
		array(
			'key'      => 'group_samodel_details',
			'title'    => 'Model Details',
			'fields'   => array(
				array(
					'key'   => 'field_samodel_update_cadence',
					'label' => 'Update Cadence',
					'name'  => 'update_cadence',
					'type'  => 'text',
				),
				array(
					'key'   => 'field_samodel_data_range',
					'label' => 'Data Range',
					'name'  => 'data_range',
					'type'  => 'text',
				),
				array(
					'key'   => 'field_samodel_customers_tracked',
					'label' => 'Customers Tracked',
					'name'  => 'customers_tracked',
					'type'  => 'text',
				),
				array(
					'key'   => 'field_samodel_license_type',
					'label' => 'License Type',
					'name'  => 'license_type',
					'type'  => 'text',
				),
				array(
					'key'   => 'field_samodel_substack_url',
					'label' => 'Substack URL',
					'name'  => 'substack_url',
					'type'  => 'url',
				),
				array(
					'key'   => 'field_samodel_demo_url',
					'label' => 'Demo URL',
					'name'  => 'demo_url',
					'type'  => 'url',
				),
				array(
					'key'           => 'field_samodel_model_screenshot',
					'label'         => 'Model Screenshot',
					'name'          => 'model_screenshot',
					'type'          => 'image',
					'return_format' => 'array',
					'preview_size'  => 'medium',
				),
			),
			'position' => 'side',
			'location' => array(
				array(
					array(
						'param'    => 'post_type',
						'operator' => '==',
						'value'    => 'sa-model',
					),
				),
			),
		)
	);
}

/**
 * Security hardening — remove version leakage and unused discovery links.
 */
remove_action( 'wp_head', 'wp_generator' );
remove_action( 'wp_head', 'wlwmanifest_link' );
remove_action( 'wp_head', 'rsd_link' );
add_filter( 'the_generator', '__return_empty_string' );

/**
 * Allow SVG uploads in the media library.
 *
 * @param array $mimes Existing allowed MIME types.
 * @return array
 */
function semianalysis_allow_svg_uploads( array $mimes ): array {
	$mimes['svg']  = 'image/svg+xml';
	$mimes['svgz'] = 'image/svg+xml';
	return $mimes;
}
add_filter( 'upload_mimes', 'semianalysis_allow_svg_uploads' );

/**
 * Strip potentially dangerous content from SVG uploads.
 *
 * Removes <script> elements, on* event attributes, and javascript: hrefs
 * before the file is written to the uploads directory.
 *
 * @param array $file Upload file data array.
 * @return array
 */
function semianalysis_sanitize_svg_upload( array $file ): array {
	if ( 'image/svg+xml' !== $file['type'] ) {
		return $file;
	}

	$content = file_get_contents( $file['tmp_name'] ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
	if ( false === $content ) {
		$file['error'] = __( 'Could not read SVG file for sanitization.', 'semianalysis' );
		return $file;
	}

	// Remove script elements.
	$content = preg_replace( '/<script[\s\S]*?<\/script>/i', '', $content );
	// Remove on* event attributes.
	$content = preg_replace( '/\son\w+\s*=\s*(?:"[^"]*"|\'[^\']*\')/i', '', $content );
	// Neutralize javascript: href/xlink:href values.
	$content = preg_replace( '/(?:xlink:)?href\s*=\s*["\']javascript:[^"\']*["\']/i', 'href="#"', $content );

	file_put_contents( $file['tmp_name'], $content ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_file_put_contents

	return $file;
}
add_filter( 'wp_handle_upload_prefilter', 'semianalysis_sanitize_svg_upload' );

/**
 * Fix MIME type detection for SVG uploads.
 *
 * @param array  $data     File validation data.
 * @param string $file     Full path to the uploaded file.
 * @param string $filename The original filename.
 * @return array
 */
function semianalysis_fix_svg_mime_check( array $data, string $file, string $filename ): array {
	$ext = strtolower( pathinfo( $filename, PATHINFO_EXTENSION ) );
	if ( 'svg' === $ext || 'svgz' === $ext ) {
		$data['type'] = 'image/svg+xml';
		$data['ext']  = $ext;
	}
	return $data;
}
add_filter( 'wp_check_filetype_and_ext', 'semianalysis_fix_svg_mime_check', 10, 3 );

/**
 * Replace {CURRENT_YEAR} placeholder in any block's rendered output.
 *
 * @param string $block_content Rendered block HTML.
 * @return string
 */
function semianalysis_replace_year_placeholder( string $block_content ): string {
	if ( str_contains( $block_content, '{CURRENT_YEAR}' ) ) {
		$block_content = str_replace( '{CURRENT_YEAR}', current_time( 'Y' ), $block_content );
	}
	return $block_content;
}
add_filter( 'render_block', 'semianalysis_replace_year_placeholder' );

/**
 * Clean up document title — remove "Powered by WordPress" suffix.
 *
 * @param array $title Document title parts.
 * @return array
 */
function semianalysis_document_title( array $title ): array {
	unset( $title['tagline'] );
	return $title;
}
add_filter( 'document_title_parts', 'semianalysis_document_title' );
