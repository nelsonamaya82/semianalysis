<?php
/**
 * Server-side render for semianalysis/model-meta.
 *
 * Reads ACF fields from the current sa-model post and outputs styled meta pills.
 * Available: $attributes (array), $content (string), $block (WP_Block).
 *
 * @package semianalysis
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$sa_post_id = isset( $block->context['postId'] )
	? (int) $block->context['postId']
	: get_the_ID();

if ( ! $sa_post_id ) {
	return;
}

$fields = array(
	array(
		'label' => 'Update cadence',
		'key'   => 'update_cadence',
		'live'  => true,
	),
	array(
		'label' => 'Data range',
		'key'   => 'data_range',
		'live'  => false,
	),
	array(
		'label' => 'Customers tracked',
		'key'   => 'customers_tracked',
		'live'  => false,
	),
	array(
		'label' => 'License',
		'key'   => 'license_type',
		'live'  => false,
	),
);

$pills = '';
foreach ( $fields as $field ) {
	$value = function_exists( 'get_field' ) ? get_field( $field['key'], $sa_post_id ) : get_post_meta( $sa_post_id, $field['key'], true );
	if ( ! $value ) {
		continue;
	}
	$dot_class = $field['live'] ? 'meta-dot live' : 'meta-dot';
	$pills    .= '<div class="model-meta-pill">';
	$pills    .= '<span class="' . esc_attr( $dot_class ) . '"></span>';
	$pills    .= esc_html( $field['label'] ) . ': ' . esc_html( $value );
	$pills    .= '</div>';
}

if ( ! $pills ) {
	return;
}

echo '<div ' . get_block_wrapper_attributes( array( 'class' => 'model-meta' ) ) . '>'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
echo $pills; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
echo '</div>';
