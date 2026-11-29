/**
 * wp-scripts' webpack config, with two settings that keep code nobody runs out
 * of the shared components builds (src/components, src/frontend-components),
 * which every visitor who opens the toolbar downloads.
 */
const path = require( 'path' );
const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );

const withSmallerComponents = ( config ) => ( {
	...config,
	resolve: {
		...config.resolve,
		alias: {
			...( config.resolve && config.resolve.alias ),
			// Hands back the browser's own ResizeObserver, as the polyfill
			// itself does in every browser WordPress supports.
			'resize-observer-polyfill$': path.resolve(
				__dirname,
				'src/shims/resize-observer.js'
			),
		},
	},
	module: {
		...config.module,
		rules: [
			...config.module.rules,
			{
				// antd's inputs, Drawer and Space read their contexts from
				// antd/es/form/context, which imports rc-field-form (and through it
				// the async validator) for a FormProvider nothing here renders.
				// These packages have no side effects but do not say so, so
				// webpack kept all of them; with this it leaves out what is unused.
				test: /[\\/]node_modules[\\/](?:rc-field-form|@rc-component[\\/]async-validator)[\\/]/,
				sideEffects: false,
			},
		],
	},
} );

module.exports = Array.isArray( defaultConfig )
	? defaultConfig.map( withSmallerComponents )
	: withSmallerComponents( defaultConfig );
