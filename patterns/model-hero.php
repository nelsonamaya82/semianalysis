<?php
/**
 * Title: SA Model Hero
 * Slug: semianalysis/model-hero
 * Categories: semianalysis
 * Post Types: sa-model
 * Description: Hero section for a model detail page. Auto-populates the category tag, title, description, featured image, and ACF meta fields (update cadence, data range, customers tracked, license). Edit the two CTA button URLs in the sidebar after inserting.
 *
 * @package semianalysis
 */

?>
<!-- wp:group {"className":"model-hero","style":{"spacing":{"blockGap":"0"}},"layout":{"type":"default"}} -->
<div class="wp-block-group model-hero">

<!-- wp:group {"className":"model-hero-inner","style":{"spacing":{"blockGap":"0"}},"layout":{"type":"default"}} -->
<div class="wp-block-group model-hero-inner">

<!-- wp:group {"className":"model-hero-left","style":{"spacing":{"blockGap":"0"}},"layout":{"type":"default"}} -->
<div class="wp-block-group model-hero-left">

<!-- wp:post-terms {"term":"sa-model-category","className":"model-tag","separator":""} /-->

<!-- wp:post-title {"level":1,"isLink":false} /-->

<!-- wp:post-excerpt {"moreText":""} /-->

<!-- wp:buttons {"style":{"spacing":{"blockGap":"10px"}},"layout":{"type":"flex","justifyContent":"left","flexWrap":"nowrap"}} -->
<div class="wp-block-buttons">
<!-- wp:button {"className":"is-style-sa-primary"} -->
<div class="wp-block-button is-style-sa-primary"><a class="wp-block-button__link wp-element-button" href="#">Request access</a></div>
<!-- /wp:button -->
<!-- wp:button {"className":"is-style-sa-outline"} -->
<div class="wp-block-button is-style-sa-outline"><a class="wp-block-button__link wp-element-button" href="#">Schedule a demo</a></div>
<!-- /wp:button -->
</div>
<!-- /wp:buttons -->

<!-- wp:semianalysis/model-meta /-->

</div>
<!-- /wp:group -->

<!-- wp:group {"className":"model-hero-preview","style":{"spacing":{"blockGap":"0"}},"layout":{"type":"default"}} -->
<div class="wp-block-group model-hero-preview">

<!-- wp:post-featured-image {"isLink":false,"sizeSlug":"full"} /-->

</div>
<!-- /wp:group -->

</div>
<!-- /wp:group -->

</div>
<!-- /wp:group -->
