/**
 * The shared components as visitors get them: only what the toolbar and
 * add-ons' front-end parts use (see src/components/toolbar-components.js).
 * Loaded under the same `websac-components` handle as the full set.
 *
 * WapInput and WapTypography, which only add-ons render, are fetched on first
 * use, or at once when PHP says an add-on runs on the page (add-on-controls.js).
 * A WapCard with `tabList` fetches its tabs the same way (wap-card.js).
 */
import '../components/public-path';
import { toolbarComponents, publishComponents } from '../components/toolbar-components';
import { WapInput, WapTypography, preloadAddOnControls } from './add-on-controls';

publishComponents({
	...toolbarComponents,
	WapInput,
	WapTypography,
});

if (window.websacPreloadAddOnControls) {
	preloadAddOnControls();
}
