/**
 * The full build's heavier controls, published as stand-ins (lazy-component.js)
 * that fetch their antd component the first time one renders, each from its own
 * file in build/components/. They used to be most of this bundle, which every
 * plugin screen and every front-end page a member of staff opens downloaded.
 *
 * Where the free screens render them: Table in PostTable (the Presets list, and
 * add-on lists through wapAdmin.PostTable), Dropdown in its bulk actions, Select
 * on the Dashboard (statistics range) and in the preset editor, Radio and
 * Progress in the preset editor and on the Dashboard. Modal, Upload, Steps,
 * InputNumber, List, Badge, Avatar and Spin are published for add-ons.
 *
 * The statics callers read straight away stay synchronous: WapSelect.Option is
 * a placeholder like rc-select's own (Select only reads an option's props),
 * WapUpload.LIST_IGNORE is a value of ours (see upload-list-ignore.js), and the
 * sub-components (WapRadio.Group, WapList.Item, …) load with their control.
 */
import { lazyComponent, renderChildren } from './lazy-component';
import WapPageSkeleton from './wap-page-skeleton';
import { UPLOAD_LIST_IGNORE } from './upload-list-ignore';
import './styles/lazy-components.scss';

const loadTable = () => import(/* webpackChunkName: "components/table" */ './wap-table');
const loadSelect = () => import(/* webpackChunkName: "components/select" */ './wap-select');
const loadDropdown = () => import(/* webpackChunkName: "components/dropdown" */ './wap-dropdown');
const loadRadio = () => import(/* webpackChunkName: "components/radio" */ './wap-radio');
const loadProgress = () => import(/* webpackChunkName: "components/progress" */ './wap-progress');
const loadModal = () => import(/* webpackChunkName: "components/modal" */ './wap-modal');
const loadUpload = () => import(/* webpackChunkName: "components/upload" */ './wap-upload');
const loadSteps = () => import(/* webpackChunkName: "components/steps" */ './wap-steps');
const loadInputNumber = () => import(/* webpackChunkName: "components/input-number" */ './wap-input-number');
const loadList = () => import(/* webpackChunkName: "components/list" */ './wap-list');
const loadBadge = () => import(/* webpackChunkName: "components/badge" */ './wap-badge');
const loadAvatar = () => import(/* webpackChunkName: "components/avatar" */ './wap-avatar');
const loadSpin = () => import(/* webpackChunkName: "components/spin" */ './wap-spin');

/**
 * An empty box the size of an input-like control, so nothing moves when it arrives.
 *
 * @param {string} kind Modifier class: which control it stands for.
 * @return {Function} The fallback, rendered from the control's props.
 */
const inputBox =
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

/**
 * The table's rows as skeleton bars (PostTable draws its own toolbar above them).
 *
 * @param {Object} props            WapTable's props.
 * @param {Array}  props.columns    Column definitions.
 * @param {Array}  props.dataSource Rows.
 * @param {Object} props.pagination Pagination settings (page size).
 * @return {Element} The skeleton.
 */
const tableSkeleton = ({ columns, dataSource, pagination }) => {
	const pageSize = (pagination && pagination.pageSize) || 10;
	const rowCount = Array.isArray(dataSource) && dataSource.length ? dataSource.length : 5;
	const columnCount = Array.isArray(columns) && columns.length ? columns.length : 4;
	return (
		<WapPageSkeleton
			variant="table"
			header={false}
			toolbar={false}
			rows={Math.min(rowCount, pageSize)}
			columns={Math.min(columnCount, 8)}
			className="wap-page-skeleton--bare"
		/>
	);
};

export const WapTable = lazyComponent(loadTable, { name: 'WapTable', fallback: tableSkeleton });

export const WapSelect = lazyComponent(loadSelect, { name: 'WapSelect', fallback: inputBox('select') });
const SelectOption = () => null;
SelectOption.isSelectOption = true;
WapSelect.Option = SelectOption;

export const WapDropdown = lazyComponent(loadDropdown, { name: 'WapDropdown', fallback: renderChildren });

export const WapRadio = lazyComponent(loadRadio, { name: 'WapRadio' });
WapRadio.Group = lazyComponent(loadRadio, { name: 'WapRadio.Group', pick: (module) => module.default.Group });
WapRadio.Button = lazyComponent(loadRadio, { name: 'WapRadio.Button', pick: (module) => module.default.Button });

export const WapProgress = lazyComponent(loadProgress, { name: 'WapProgress' });

export const WapModal = lazyComponent(loadModal, { name: 'WapModal' });

export const WapUpload = lazyComponent(loadUpload, { name: 'WapUpload', fallback: renderChildren });
WapUpload.Dragger = lazyComponent(loadUpload, {
	name: 'WapUpload.Dragger',
	pick: (module) => module.default.Dragger,
	fallback: renderChildren,
});
WapUpload.LIST_IGNORE = UPLOAD_LIST_IGNORE;

export const WapSteps = lazyComponent(loadSteps, { name: 'WapSteps' });

export const WapInputNumber = lazyComponent(loadInputNumber, {
	name: 'WapInputNumber',
	fallback: inputBox('input-number'),
});

export const WapList = lazyComponent(loadList, { name: 'WapList' });
WapList.Item = lazyComponent(loadList, { name: 'WapList.Item', pick: (module) => module.default.Item });
WapList.Item.Meta = lazyComponent(loadList, { name: 'WapList.Item.Meta', pick: (module) => module.default.Item.Meta });

export const WapBadge = lazyComponent(loadBadge, { name: 'WapBadge', fallback: renderChildren });

export const WapAvatar = lazyComponent(loadAvatar, { name: 'WapAvatar' });

export const WapSpin = lazyComponent(loadSpin, { name: 'WapSpin', fallback: renderChildren });
