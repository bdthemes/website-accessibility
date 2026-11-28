/**
 * The file the visitors' build fetches for its add-on controls
 * (add-on-controls.js): WapInput and WapTypography together, since they share
 * antd's text area (Typography's editing uses it) and an add-on that renders
 * one tends to render both.
 */
export { default as WapInput } from '../components/wap-input';
export { default as WapTypography } from '../components/wap-typography';
