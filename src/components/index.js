/**
 * The full set of shared components, for the admin screens (and front-end
 * tools that ask for it, see the `websac_frontend_full_components` filter).
 * Visitors get the smaller set in build/frontend-components.
 *
 * The heavier controls (lazy-components.js) fetch their antd component the
 * first time one renders, from a file of their own next to this bundle, so a
 * screen downloads only the controls it shows. Callers use them as before.
 */
import './public-path';
import { toolbarComponents, publishComponents } from './toolbar-components';
import {
    WapTable,
    WapSelect,
    WapDropdown,
    WapRadio,
    WapProgress,
    WapModal,
    WapUpload,
    WapSteps,
    WapInputNumber,
    WapList,
    WapBadge,
    WapAvatar,
    WapSpin,
    WapTabs,
} from './lazy-components';
// Part of the toolbar set, which the visitors' build fetches on first use instead.
import WapInput from './wap-input';
import WapTypography from './wap-typography';
import WapCollapse from './wap-collapse';
import WapAlert from './wap-alert';
import WapSkeleton from './wap-skeleton';
import WapPageSkeleton from './wap-page-skeleton';
import WapTag from './wap-tag';
import WapEmpty from './wap-empty';
import WapSwitch from './wap-switch';
import WapLayout from './wap-layout';
import WapMenu from './wap-menu';

publishComponents({
    ...toolbarComponents,
    WapInput,
    WapTypography,
    WapCollapse,
    WapAlert,
    WapRadio,
    WapSelect,
    WapSkeleton,
    WapPageSkeleton,
    WapAvatar,
    WapSpin,
    WapBadge,
    WapTag,
    WapProgress,
    WapModal,
    WapDropdown,
    WapList,
    WapSteps,
    WapTable,
    WapEmpty,
    WapInputNumber,
    WapSwitch,
    WapTabs,
    WapUpload,
    // The admin layout's own antd parts (src/admin/components/admin-layout.js).
    WapLayout,
    WapMenu,
});
