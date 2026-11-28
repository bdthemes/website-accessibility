import { Component, Suspense, forwardRef, lazy } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

/**
 * A control whose antd component is fetched the first time one renders.
 *
 * The full components build publishes every Wap* control, while a screen shows
 * a handful and the front end (where staff get this build) usually none. Such a
 * control is published as this stand-in: it renders the real one from a file of
 * its own (build/components/<name>.js, fetched by webpack from the folder this
 * bundle was loaded from) inside a Suspense boundary of its own, so callers keep
 * rendering it synchronously, as before, without a boundary of theirs. Until the
 * file has run it renders `fallback(props)`; if the file cannot be loaded, a
 * short notice takes the control's place instead of the screen going blank.
 *
 * `Control.preload()` starts the download ahead of the first render.
 */

/** Errors from loading a control's file (not from rendering it). */
const loadErrors = new WeakSet();

class LoadErrorBoundary extends Component {
	constructor(props) {
		super(props);
		this.state = { error: null };
	}

	static getDerivedStateFromError(error) {
		return { error };
	}

	componentDidCatch(error) {
		if (loadErrors.has(error)) {
			// eslint-disable-next-line no-console
			console.error(`One Accessibility: could not load ${this.props.name}.`, error);
		}
	}

	render() {
		const { error } = this.state;
		if (!error) {
			return this.props.children;
		}
		// Only a failed download stops here: whatever the control itself throws
		// goes on to the caller's error boundaries, as it did before.
		if (!loadErrors.has(error)) {
			throw error;
		}
		return (
			<span className="wap-lazy-error" role="alert">
				{__('This control could not be loaded. Reload the page to try again.', 'website-accessibility')}
			</span>
		);
	}
}

const renderNothing = () => null;

/** Modules whose file has run, by the function that loads them. */
const loadedModules = new Map();

/**
 * The stand-in for a control that is fetched the first time one renders.
 *
 * @param {Function} load             Returns `import('./wap-…')`.
 * @param {Object}   options
 * @param {string}   options.name     Name for React DevTools and the console.
 * @param {Function} options.pick     Picks the component out of the loaded module (its default export).
 * @param {Function} options.fallback Renders, from the control's props, while its file loads.
 * @return {Function} The stand-in component.
 */
export const lazyComponent = (load, { name, pick = (module) => module.default, fallback = renderNothing } = {}) => {
	const loadModule = () =>
		load().then(
			(module) => {
				loadedModules.set(load, module);
				return module;
			},
			(error) => {
				const failure = error instanceof Error ? error : new Error(String(error));
				loadErrors.add(failure);
				throw failure;
			}
		);

	// Once the file has run (preloaded, or a control from the same file rendered
	// before), the first render gets the control at once instead of showing the
	// fallback for a frame: React's lazy() takes a thenable that resolves on the spot.
	// Rendered by Control below (the rule does not count a use in JSX).
	// eslint-disable-next-line @wordpress/no-unused-vars-before-return
	const LazyControl = lazy(() =>
		loadedModules.has(load)
			? { then: (resolve) => resolve({ default: pick(loadedModules.get(load)) }) }
			: loadModule().then((module) => ({ default: pick(module) }))
	);

	// A ref goes on to the real control, which treats it as it always did.
	const Control = forwardRef((props, ref) => (
		<LoadErrorBoundary name={name}>
			<Suspense fallback={fallback(props)}>
				<LazyControl ref={ref} {...props} />
			</Suspense>
		</LoadErrorBoundary>
	));

	Control.displayName = name;
	// A hint: a failure shows (and is reported) where the control renders.
	Control.preload = () => loadModule().then(renderNothing, renderNothing);

	return Control;
};

/**
 * Fallback for controls that wrap their trigger or content (Dropdown, Badge, Spin, Upload).
 *
 * @param {Object} props          The control's props.
 * @param {*}      props.children What it wraps, shown as it is until the control arrives.
 * @return {*} The children.
 */
export const renderChildren = ({ children }) => children ?? null;

/**
 * Fallback for input-like controls: an empty box the size of one, so nothing
 * moves when the control arrives (styles/lazy-components.scss).
 *
 * @param {string} kind Modifier class: which control it stands for.
 * @return {Function} The fallback, rendered from the control's props.
 */
export const inputBox =
	(kind) =>
	({ className, style, size }) => (
		<span
			className={[
				'wap-lazy-placeholder',
				`wap-lazy-placeholder--${kind}`,
				size === 'small' || size === 'large' ? `wap-lazy-placeholder--${size}` : '',
				className || '',
			]
				.filter(Boolean)
				.join(' ')}
			style={style}
			aria-hidden="true"
		/>
	);
