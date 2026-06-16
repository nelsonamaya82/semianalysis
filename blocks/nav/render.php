<?php
/**
 * Server-side render for semianalysis/nav.
 *
 * Available: $attributes (array), $content (string), $block (WP_Block).
 *
 * @package semianalysis
 */

$models_menu  = $attributes['modelsMenu'] ?? array();
$tools_menu   = $attributes['toolsMenu'] ?? array();
$simple_links = $attributes['simpleLinks'] ?? array();

$wrapper_attributes = get_block_wrapper_attributes( array( 'class' => 'nav-center' ) );
?>
<ul <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<li>
		Models <span class="nav-caret">▾</span>
		<div class="nav-dropdown">
			<div class="nav-dropdown-cols">
				<?php foreach ( $models_menu as $col ) : ?>
				<div class="nav-dropdown-col">
					<span class="nav-dropdown-label"><?php echo esc_html( $col['heading'] ); ?></span>
					<?php foreach ( $col['links'] as $nav_link ) : ?>
					<a href="<?php echo esc_url( $nav_link['url'] ); ?>"><?php echo esc_html( $nav_link['text'] ); ?></a>
					<?php endforeach; ?>
				</div>
				<?php endforeach; ?>
			</div>
		</div>
	</li>
	<?php if ( ! empty( $simple_links[0] ) ) : ?>
	<li>
		<a href="<?php echo esc_url( $simple_links[0]['url'] ); ?>" style="color:inherit;"
			<?php
			if ( ! empty( $simple_links[0]['newTab'] ) ) :
				?>
				target="_blank" rel="noopener noreferrer"<?php endif; ?>>
			<?php echo esc_html( $simple_links[0]['label'] ); ?>
		</a>
	</li>
	<?php endif; ?>
	<li>
		Tools <span class="nav-caret">▾</span>
		<div class="nav-dropdown">
			<div class="nav-dropdown-cols">
				<?php foreach ( $tools_menu as $col ) : ?>
				<div class="nav-dropdown-col">
					<span class="nav-dropdown-label"><?php echo esc_html( $col['heading'] ); ?></span>
					<?php foreach ( $col['links'] as $nav_link ) : ?>
					<a href="<?php echo esc_url( $nav_link['url'] ); ?>"><?php echo esc_html( $nav_link['text'] ); ?></a>
					<?php endforeach; ?>
				</div>
				<?php endforeach; ?>
			</div>
		</div>
	</li>
	<?php foreach ( array_slice( $simple_links, 1 ) as $nav_link ) : ?>
	<li>
		<a href="<?php echo esc_url( $nav_link['url'] ); ?>" style="color:inherit;"
			<?php
			if ( ! empty( $nav_link['newTab'] ) ) :
				?>
				target="_blank" rel="noopener noreferrer"<?php endif; ?>>
			<?php echo esc_html( $nav_link['label'] ); ?>
		</a>
	</li>
	<?php endforeach; ?>
</ul>
