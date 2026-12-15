import './process-shim';
import Mirador from 'mirador';
import { miradorImageToolsPlugin } from 'mirador-image-tools';
import miradorDownloadPlugins from 'mirador-dl-plugin';
import textOverlayPlugin from 'mirador-textoverlay';
import imageCropperPlugin from 'mirador-imagecropper';
import miradorSharePlugins from 'mirador-share-plugin';

window.Mirador = Mirador;

window.miradorPlugins = [
  ...miradorImageToolsPlugin,
  ...textOverlayPlugin,
  ...miradorDownloadPlugins,
  ...imageCropperPlugin,
  ...miradorSharePlugins,
];
