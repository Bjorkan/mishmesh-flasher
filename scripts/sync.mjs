import {writeFile} from 'node:fs/promises';
import {normalize} from './releases.mjs';
const headers={Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'mishmesh-flasher'};
if(process.env.GITHUB_TOKEN) headers.Authorization='Bearer '+process.env.GITHUB_TOKEN;
const releases=[];
for(let page=1;page<=10;page++){
  const res=await fetch('https://api.github.com/repos/burakcan/MeshCore-mishmesh/releases?per_page=100&page='+page,{headers});
  if(!res.ok) throw Error('GitHub API: '+res.status);
  const batch=await res.json(); if(!Array.isArray(batch)) throw Error('Invalid release response');
  releases.push(...batch); if(batch.length<100) break;
}
const catalog=normalize(releases);
if(!catalog.length||!catalog[0].files.some(f=>f.type==='flash')) throw Error('No valid stable releases');
await writeFile('releases.json',JSON.stringify(catalog,null,2)+'\n');
const proxy=(process.env.FIRMWARE_PROXY_URL||'').trim();
if(proxy){const u=new URL(proxy);if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash)throw Error('Proxy must be a clean HTTPS URL');}
await writeFile('runtime.json',JSON.stringify({proxyUrl:proxy},null,2)+'\n');
console.log('Catalog:',catalog.map(r=>r.version+': '+r.files.length).join(', '));
