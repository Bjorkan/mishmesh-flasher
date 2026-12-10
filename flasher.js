import "./lib/beer.min.js";
import { createApp } from "./lib/vue.min.js";
import ReadMore from './lib/overflow.vue.js';
import { createSetup } from './js/app.js';
import { loadCatalog } from './js/catalog.js';

let config;
try { config=await loadCatalog(); } catch(e) { document.querySelector('#app').removeAttribute('v-cloak'); document.querySelector('#app').textContent='Could not load the firmware catalog. Reload the page or visit the official mishmesh releases.'; throw e; }

createApp({
  setup: createSetup(config),
  components: { ReadMore },
}).mount('#app');
