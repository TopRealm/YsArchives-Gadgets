import {autoEdit} from './modules/autoedit';
import {doSelectionPopup} from './modules/selpop';
import {loadAPIPreview} from './modules/querypreview';
import {loadDiff} from './modules/diffpreview';
import {prepPreviewmaker} from './modules/previewmaker';
import {setupLivePreview} from './modules/livepreview';

setupLivePreview();

export {autoEdit, doSelectionPopup, loadAPIPreview, loadDiff, prepPreviewmaker};
