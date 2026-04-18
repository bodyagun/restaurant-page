import './style.css'
import { loadHome } from './home.js';
import { loadMenu } from './menu.js';
import { loadAbout } from './about.js';

loadHome();

document.getElementById('btn-home').addEventListener('click', loadHome);
document.getElementById('btn-menu').addEventListener('click', loadMenu);
document.getElementById('btn-about').addEventListener('click', loadAbout);