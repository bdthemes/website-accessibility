/**
 * WapInput and WapTypography in the visitors' build.
 *
 * Nothing in the toolbar renders them; they are published for add-ons'
 * front-end parts. With antd's input, text area and typography they were about
 * an eighth of the bundle every visitor downloads, so here they are stand-ins
 * (../components/lazy-component.js) that fetch the real ones the first time one
 * renders, from build/frontend-components/add-on-controls.js. Callers use them
 * as before, statics included (WapInput.TextArea, WapTypography.Text, …).
 *
 * When an add-on's script runs on the page, PHP says so
 * (View\Frontend::flag_add_on_controls()) and the file is fetched at once, so
 * the add-on's parts render straight away like the rest of the toolbar. The full
 * build (admin, site staff) has them as they are.
 */
import { createElement } from '@wordpress/element';
import { lazyComponent, inputBox } from '../components/lazy-component';
import '../components/styles/lazy-components.scss';

const loadControls = () =>
	import(/* webpackChunkName: "frontend-components/add-on-controls" */ './add-on-controls-chunk');

/**
 * Fallback for text: its words in the element antd renders them in, without
 * antd's styling until that arrives.
 *
 * @param {string|Function} tag Element name, or a function of the props that returns one.
 * @return {Function} The fallback, rendered from the control's props.
 */
const textIn =
	(tag) =>
	({ children, className, style, href, target, rel, ...props }) =>
		createElement(
			typeof tag === 'function' ? tag(props) : tag,
			{ className, style, ...(href ? { href, target, rel } : {}) },
			children
		);

const titleTag = ({ level }) => `h${[1, 2, 3, 4, 5].includes(level) ? level : 1}`;

export const WapInput = lazyComponent(loadControls, {
	name: 'WapInput',
	pick: (module) => module.WapInput,
	fallback: inputBox('input'),
});
WapInput.TextArea = lazyComponent(loadControls, {
	name: 'WapInput.TextArea',
	pick: (module) => module.WapInput.TextArea,
	fallback: inputBox('textarea'),
});

export const WapTypography = lazyComponent(loadControls, {
	name: 'WapTypography',
	pick: (module) => module.WapTypography,
	fallback: textIn('article'),
});
WapTypography.Text = lazyComponent(loadControls, {
	name: 'WapTypography.Text',
	pick: (module) => module.WapTypography.Text,
	fallback: textIn('span'),
});
WapTypography.Title = lazyComponent(loadControls, {
	name: 'WapTypography.Title',
	pick: (module) => module.WapTypography.Title,
	fallback: textIn(titleTag),
});
WapTypography.Paragraph = lazyComponent(loadControls, {
	name: 'WapTypography.Paragraph',
	pick: (module) => module.WapTypography.Paragraph,
	fallback: textIn('div'),
});
WapTypography.Link = lazyComponent(loadControls, {
	name: 'WapTypography.Link',
	pick: (module) => module.WapTypography.Link,
	fallback: textIn('a'),
});

/** Fetch them now, ahead of their first render. */
export const preloadAddOnControls = () => WapInput.preload();
