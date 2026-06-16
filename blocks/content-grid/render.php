<?php
/**
 * Server-side render for semianalysis/content-grid.
 *
 * Available: $attributes (array), $content (string), $block (WP_Block).
 *
 * @package semianalysis
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$sa_post_type    = isset( $attributes['postType'] ) ? sanitize_key( $attributes['postType'] ) : 'sa-model';
$card_count      = isset( $attributes['cardCount'] ) ? (int) $attributes['cardCount'] : 4;
$show_overflow   = isset( $attributes['showOverflowCard'] ) ? (bool) $attributes['showOverflowCard'] : true;
$overflow_text   = isset( $attributes['overflowText'] ) ? $attributes['overflowText'] : "including Memory, Energy, Foundry,\nTokenomics and more";
$section_eyebrow = isset( $attributes['sectionEyebrow'] ) ? $attributes['sectionEyebrow'] : 'Institutional suite';
$section_heading = isset( $attributes['sectionHeading'] ) ? $attributes['sectionHeading'] : 'Industry models';
$section_sub     = isset( $attributes['sectionSub'] ) ? $attributes['sectionSub'] : 'Quantitative data models covering every layer of the AI and semiconductor stack — updated monthly and built for institutional decision-making.';
$see_all_url     = isset( $attributes['seeAllUrl'] ) ? $attributes['seeAllUrl'] : '#';

$pto    = get_post_type_object( $sa_post_type );
$plural = $pto ? mb_strtolower( $pto->labels->name ) : 'items';

$builtin_taxes = array( 'category', 'post_tag', 'nav_menu', 'link_category', 'post_format' );
$cpt_taxes     = array_diff( get_object_taxonomies( $sa_post_type ), $builtin_taxes );
$sa_taxonomy   = $cpt_taxes ? reset( $cpt_taxes ) : '';

$category_classes = array(
	'Accelerators'    => 'tool-tag--accelerators',
	'Cloud economics' => 'tool-tag--cloud-economics',
	'Infrastructure'  => 'tool-tag--infrastructure',
	'Semiconductors'  => 'tool-tag--semiconductors',
	'Networking'      => 'tool-tag--networking',
	'Free'            => 'tool-tag--free',
);

$query = new WP_Query(
	array(
		'post_type'      => $sa_post_type,
		'post_status'    => 'publish',
		'posts_per_page' => -1,
		'orderby'        => 'menu_order date',
		'order'          => 'ASC',
		'no_found_rows'  => true,
	)
);

$all_posts  = $query->posts;
$total      = count( $all_posts );
$card_posts = array_slice( $all_posts, 0, $card_count );
$overflow_n = max( 0, $total - $card_count );
?>
<div class="section-wrap bg-raised sa-block-models">
	<div class="section-inner">
		<div class="sh-row">
			<div>
				<div class="section-eyebrow"><?php echo esc_html( $section_eyebrow ); ?></div>
				<div class="section-heading"><?php echo esc_html( $section_heading ); ?></div>
				<div class="section-sub" style="margin-top:8px;"><?php echo esc_html( $section_sub ); ?></div>
			</div>
			<a class="sec-link" href="<?php echo esc_url( $see_all_url ); ?>">
				<?php
				/* translators: 1: total count, 2: CPT plural label */
				printf( esc_html__( 'See all %1$d %2$s →', 'semianalysis' ), (int) $total, esc_html( $plural ) );
				?>
			</a>
		</div>

		<div class="model-grid">
			<?php foreach ( $card_posts as $sa_post ) : ?>
				<?php
				$permalink = get_permalink( $sa_post );
				$sa_title  = get_the_title( $sa_post );
				$excerpt   = wp_trim_words(
					! empty( $sa_post->post_excerpt ) ? $sa_post->post_excerpt : wp_strip_all_tags( $sa_post->post_content ),
					20,
					'…'
				);

				$terms      = $sa_taxonomy ? get_the_terms( $sa_post->ID, $sa_taxonomy ) : false;
				$sa_term    = ( $terms && ! is_wp_error( $terms ) ) ? $terms[0] : null;
				$term_name  = $sa_term ? $sa_term->name : '';
				$tag_class  = isset( $category_classes[ $term_name ] ) ? ' ' . $category_classes[ $term_name ] : '';
				?>
				<a class="model-card" href="<?php echo esc_url( $permalink ); ?>">
					<div class="mc-img">
						<?php if ( has_post_thumbnail( $sa_post ) ) : ?>
							<?php echo get_the_post_thumbnail( $sa_post, 'full', array( 'loading' => 'lazy' ) ); ?>
						<?php else : ?>
							<div class="mc-img-placeholder"></div>
						<?php endif; ?>
					</div>
					<div class="mc-body">
						<?php if ( $term_name ) : ?>
							<span class="tool-tag<?php echo esc_attr( $tag_class ); ?>">
								<?php echo esc_html( $term_name ); ?>
							</span>
						<?php endif; ?>
						<div class="mc-title"><?php echo esc_html( $sa_title ); ?></div>
						<div class="mc-desc"><?php echo esc_html( $excerpt ); ?></div>
						<div class="mc-foot">
							<button class="btn-read-more"><?php esc_html_e( 'Read more →', 'semianalysis' ); ?></button>
						</div>
					</div>
				</a>
			<?php endforeach; ?>

			<?php if ( $show_overflow && $overflow_n > 0 ) : ?>
				<a class="model-more" href="<?php echo esc_url( $see_all_url ); ?>">
					<div class="model-more-n">+<?php echo (int) $overflow_n; ?></div>
					<div class="model-more-label">
						<?php
						/* translators: %s: CPT plural label, e.g. "models" */
						echo esc_html( sprintf( __( 'more %s', 'semianalysis' ), $plural ) );
						?>
					</div>
					<div class="model-more-names"><?php echo nl2br( esc_html( $overflow_text ) ); ?></div>
					<div class="model-more-cta"><?php esc_html_e( 'View all →', 'semianalysis' ); ?></div>
				</a>
			<?php endif; ?>
		</div>
	</div>
</div>
