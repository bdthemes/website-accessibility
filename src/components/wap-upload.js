import { forwardRef } from '@wordpress/element';
import { Upload } from 'antd';
import { UPLOAD_LIST_IGNORE } from './upload-list-ignore';

/**
 * The props, with WapUpload.LIST_IGNORE from `beforeUpload` turned into antd's.
 *
 * @param {Object} props Upload props.
 * @return {Object} The props to hand antd.
 */
const withListIgnore = (props) => {
	const { beforeUpload } = props;
	if (typeof beforeUpload !== 'function') {
		return props;
	}
	const toAntd = (result) => (result === UPLOAD_LIST_IGNORE ? Upload.LIST_IGNORE : result);
	return {
		...props,
		beforeUpload: (...args) => {
			const result = beforeUpload(...args);
			return result && typeof result.then === 'function' ? result.then(toAntd) : toAntd(result);
		},
	};
};

const WapUpload = ({ children, ...rest }) => {
	return (
		<Upload {...withListIgnore(rest)}>
			{children}
		</Upload>
	);
};

WapUpload.Dragger = forwardRef((props, ref) => <Upload.Dragger ref={ref} {...withListIgnore(props)} />);
WapUpload.Dragger.displayName = 'WapUpload.Dragger';
WapUpload.LIST_IGNORE = UPLOAD_LIST_IGNORE;

export default WapUpload;
