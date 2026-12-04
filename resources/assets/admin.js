// admin.js of drago-ui with the scripts of all packages of the preset
import naja from 'naja';
import { Modal, Offcanvas } from 'bootstrap';
import { registerNajaExtensions } from './core/base.js';
import { Dialogs, Sidebar, SidebarMenu, ThemeSwitcher } from 'compostrap';
import { Charts } from 'compostrap/chart';
import { MenuEditor } from 'drago-ui/menu-editor';
import { Search } from 'drago-ui/search';
import {
	ErrorToastHandler,
	LinkDisableHandler,
	ModalHandler,
	OffcanvasHandler,
	SpinnerHandler,
	SubmitDisableHandler,
	ToastHandler,
	TomSelectHandler,
} from 'drago-ui/widget';
import 'bootstrap-icons/font/bootstrap-icons.css';

// the lists of the blog, the static pages and the permissions (drago-ex/datagrid): the checkboxes of the rows,
// the bar of the bulk actions and the calendar of the date filters, also of the date of an article
import DataGrid from 'drago-datagrid';
import { RowSelection } from 'compostrap/selection';
import { Datepicker } from 'compostrap/datepicker';

// the toolbar of the Texy fields of the blog and the static pages (drago-ex/texy-toolbar)
import TexyToolbar from 'drago-texy-toolbar';

// the area to drop images on, of the gallery and of the main image of an article
import { DropzoneInput } from 'compostrap/dropzone';

// the copy of an image of the gallery (project-gallery) and the switch of a privilege (project-permission)
import GalleryCopy from './naja/gallery.js';
import PermissionToggle from './naja/permission-toggle.js';

import './admin.scss';

// a click outside does not close a dialog, before the first one is opened
Dialogs.init({ Modal, Offcanvas });

document.addEventListener('DOMContentLoaded', () => {
	Sidebar.init();
	SidebarMenu.init();
	new ThemeSwitcher().initialize();
	Charts.init();
	MenuEditor.init(document, naja);
	Search.init(naja);
});

// a redrawn sidebar and editor are bound again
naja.snippetHandler.addEventListener('afterUpdate', (event) => {
	SidebarMenu.init();
	MenuEditor.init(event.detail.snippet, naja);
});

new DataGrid().initialize(naja);
RowSelection.init();
Datepicker.init();

// a dropzone is bound once, so the ones of a redrawn snippet (the form in an offcanvas) are bound after it
DropzoneInput.init();
naja.snippetHandler.addEventListener('afterUpdate', (event) => DropzoneInput.init(event.detail.snippet));

registerNajaExtensions(
	ErrorToastHandler,
	LinkDisableHandler,
	ModalHandler,
	OffcanvasHandler,
	SpinnerHandler,
	SubmitDisableHandler,
	ToastHandler,
	TomSelectHandler,
	TexyToolbar,
	GalleryCopy,
	PermissionToggle,
);
