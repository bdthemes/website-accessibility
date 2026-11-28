/**
 * The value of WapUpload.LIST_IGNORE.
 *
 * antd creates its own when its Upload loads, and WapUpload loads the first
 * time one renders, after callers may have read the constant. So they get this
 * one, and WapUpload hands antd its own wherever `beforeUpload` returns it.
 */
export const UPLOAD_LIST_IGNORE = '__WAP_UPLOAD_LIST_IGNORE__';
