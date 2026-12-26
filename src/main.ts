import 'bootstrap/dist/css/bootstrap-grid.min.css';
import 'mdui/mdui.css';
import 'mdui/components/button.js';
import './styles/portfolio.css';
import './styles/global.css';
import './components/site-shell';
if (document.querySelector('moxie-gallery')) void import('./components/gallery');
if (document.querySelector('moxie-journal')) void import('./components/journal');
if (document.querySelector('moxie-docs')) void import('./components/docs');
