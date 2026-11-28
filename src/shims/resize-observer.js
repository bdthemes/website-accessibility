/**
 * Stands in for `resize-observer-polyfill` (see webpack.config.js).
 *
 * antd measures elements through rc-resize-observer, which imports that
 * polyfill. The polyfill hands back the browser's own ResizeObserver whenever
 * there is one, and every browser WordPress supports has it, so its 7 KB of
 * fallback code never ran. This module exports the browser's class directly;
 * without one, observing does nothing instead of throwing.
 */
class NoResizeObserver {
	observe() {}

	unobserve() {}

	disconnect() {}
}

const NativeResizeObserver =
	typeof window !== 'undefined' ? window.ResizeObserver : undefined;

export default NativeResizeObserver || NoResizeObserver;
