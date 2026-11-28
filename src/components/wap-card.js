import { Children, forwardRef, useContext, useMemo } from '@wordpress/element';
import clsx from 'clsx';
import { ConfigContext } from 'antd/es/config-provider';
import useSize from 'antd/es/config-provider/hooks/useSize';
import useVariant from 'antd/es/form/hooks/useVariants';
import Skeleton from 'antd/es/skeleton';
import Grid from 'antd/es/card/Grid';
import Meta from 'antd/es/card/Meta';
import useStyle from 'antd/es/card/style';
import { lazyComponent } from './lazy-component';

/**
 * antd's Card (antd/es/card/Card.js, 5.29) as it renders, minus one import.
 *
 * antd's Card imports Tabs for its `tabList` prop, and Tabs brings rc-tabs,
 * rc-menu, rc-overflow and rc-dropdown (its overflow menu): about 65 KB of
 * the toolbar's bundle that every visitor downloaded, for a prop nothing in
 * the toolbar uses. This copy renders the same markup and classes and uses
 * antd's own card styles. A card given `tabList` renders WapTabs where the
 * build publishes it (the full build, where it is fetched on first render, see
 * lazy-components.js) and otherwise fetches the tabs itself the first time
 * (build/frontend-components/card-tabs.js); the rest of the card shows
 * meanwhile. Skeleton (for `loading`) stays: Drawer needs it anyway.
 */
const CardTabs = lazyComponent(
	() => import(/* webpackChunkName: "frontend-components/card-tabs" */ './wap-tabs'),
	{ name: 'WapCard tabs' }
);

const ActionNode = ({ actionClasses, actions = [], actionStyle }) => (
	<ul className={actionClasses} style={actionStyle}>
		{actions.map((action, index) => (
			// antd keys them by position too.
			<li style={{ width: `${100 / actions.length}%` }} key={`action-${index}`}>
				<span>{action}</span>
			</li>
		))}
	</ul>
);

const Card = forwardRef((props, ref) => {
	const {
		prefixCls: customizePrefixCls,
		className,
		rootClassName,
		style,
		extra,
		headStyle = {},
		bodyStyle = {},
		title,
		loading,
		bordered,
		variant: customVariant,
		size: customizeSize,
		type,
		cover,
		actions,
		tabList,
		children,
		activeTabKey,
		defaultActiveTabKey,
		tabBarExtraContent,
		hoverable,
		tabProps = {},
		classNames: customClassNames,
		styles: customStyles,
		onTabChange: onTabChangeProp,
		...divProps
	} = props;

	const { getPrefixCls, direction, card } = useContext(ConfigContext);
	const [variant] = useVariant('card', customVariant, bordered);

	const onTabChange = (key) => onTabChangeProp?.(key);
	const moduleClass = (moduleName) => clsx(card?.classNames?.[moduleName], customClassNames?.[moduleName]);
	const moduleStyle = (moduleName) => ({ ...card?.styles?.[moduleName], ...customStyles?.[moduleName] });

	const isContainGrid = useMemo(() => {
		let containGrid = false;
		Children.forEach(children, (element) => {
			if (element?.type === Grid) {
				containGrid = true;
			}
		});
		return containGrid;
	}, [children]);

	const prefixCls = getPrefixCls('card', customizePrefixCls);
	const [wrapCSSVar, hashId, cssVarCls] = useStyle(prefixCls);

	const loadingBlock = (
		<Skeleton loading active paragraph={{ rows: 4 }} title={false}>
			{children}
		</Skeleton>
	);

	const hasActiveTabKey = activeTabKey !== undefined;
	const extraProps = {
		...tabProps,
		[hasActiveTabKey ? 'activeKey' : 'defaultActiveKey']: hasActiveTabKey ? activeTabKey : defaultActiveTabKey,
		tabBarExtraContent,
	};

	let head;
	const mergedSize = useSize(customizeSize);
	const tabSize = !mergedSize || mergedSize === 'default' ? 'large' : mergedSize;
	const Tabs = window.wapComponents?.WapTabs || CardTabs;
	const tabs = tabList ? (
		<Tabs
			size={tabSize}
			{...extraProps}
			className={`${prefixCls}-head-tabs`}
			onChange={onTabChange}
			items={tabList.map(({ tab, ...item }) => ({ label: tab, ...item }))}
		/>
	) : null;

	if (title || extra || tabs) {
		head = (
			<div className={clsx(`${prefixCls}-head`, moduleClass('header'))} style={{ ...headStyle, ...moduleStyle('header') }}>
				<div className={`${prefixCls}-head-wrapper`}>
					{title && (
						<div className={clsx(`${prefixCls}-head-title`, moduleClass('title'))} style={moduleStyle('title')}>
							{title}
						</div>
					)}
					{extra && (
						<div className={clsx(`${prefixCls}-extra`, moduleClass('extra'))} style={moduleStyle('extra')}>
							{extra}
						</div>
					)}
				</div>
				{tabs}
			</div>
		);
	}

	const coverDom = cover ? (
		<div className={clsx(`${prefixCls}-cover`, moduleClass('cover'))} style={moduleStyle('cover')}>
			{cover}
		</div>
	) : null;

	const body = (
		<div className={clsx(`${prefixCls}-body`, moduleClass('body'))} style={{ ...bodyStyle, ...moduleStyle('body') }}>
			{loading ? loadingBlock : children}
		</div>
	);

	const actionDom = actions?.length ? (
		<ActionNode
			actionClasses={clsx(`${prefixCls}-actions`, moduleClass('actions'))}
			actionStyle={moduleStyle('actions')}
			actions={actions}
		/>
	) : null;

	const classString = clsx(
		prefixCls,
		card?.className,
		{
			[`${prefixCls}-loading`]: loading,
			[`${prefixCls}-bordered`]: variant !== 'borderless',
			[`${prefixCls}-hoverable`]: hoverable,
			[`${prefixCls}-contain-grid`]: isContainGrid,
			[`${prefixCls}-contain-tabs`]: tabList?.length,
			[`${prefixCls}-${mergedSize}`]: mergedSize,
			[`${prefixCls}-type-${type}`]: !!type,
			[`${prefixCls}-rtl`]: direction === 'rtl',
		},
		className,
		rootClassName,
		hashId,
		cssVarCls
	);

	return wrapCSSVar(
		<div ref={ref} {...divProps} className={classString} style={{ ...card?.style, ...style }}>
			{head}
			{coverDom}
			{body}
			{actionDom}
		</div>
	);
});

Card.displayName = 'Card';

const WapCard = (props) => {
	return <Card {...props}>{props.children}</Card>;
};

// expose AntD Card.Meta so callers can use `WapCard.Meta`
WapCard.Meta = Meta;

export default WapCard;
