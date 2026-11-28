/**
 * Where webpack fetches the on-demand controls' files from (lazy-components.js):
 * the plugin's build/ folder, as PHP prints it (View\Frontend). Without it
 * webpack works the folder out from this bundle's own address, which is wrong
 * once a script optimizer has combined or moved the bundle.
 */
if (typeof window !== 'undefined' && typeof window.websacComponentsBuildUrl === 'string' && window.websacComponentsBuildUrl) {
	// eslint-disable-next-line no-undef, camelcase
	__webpack_public_path__ = window.websacComponentsBuildUrl;
}
