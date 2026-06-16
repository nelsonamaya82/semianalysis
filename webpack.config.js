const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const path = require( 'path' );

const blocks = [
	'content-grid',
	'faq',
	'latest-research',
	'model-meta',
	'model-video',
	'nav',
];

module.exports = blocks.map( ( name ) => ( {
	...defaultConfig,
	entry: { index: path.resolve( __dirname, `blocks/${ name }/src/index.js` ) },
	output: {
		...defaultConfig.output,
		path: path.resolve( __dirname, `blocks/${ name }/build` ),
		filename: '[name].js',
	},
	module: {
		...defaultConfig.module,
		rules: defaultConfig.module.rules.map( ( rule ) => {
			if ( rule.test && rule.test.toString().includes( 'scss' ) ) {
				return { ...rule, exclude: /node_modules/ };
			}
			return rule;
		} ),
	},
} ) );
