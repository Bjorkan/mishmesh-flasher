import {fetchJson} from './util.js';
export const firmwareClasses={mishmesh:{title:'mishmesh Firmware',tooltip:'Standalone open-source companion firmware'}};
export const hasVersions=firmware=>Object.values(firmware.version??{}).some(v=>v.files.length>0);
export function mergeCatalog(config,releases){
  for(const d of config.device) for(const fw of d.firmware){
    fw.version={};
    for(const release of releases){
      const files=release.files.filter(f=>f.board===d.prefix&&f.mode===fw.mode);
      if(!files.some(f=>f.type==='flash')||!files.some(f=>f.type==='download'))continue;
      fw.version[release.version]={notes:release.notes,files:files.map(f=>({...f,title:f.name,tag:release.tag}))};
    }
  }
  config.device=config.device.filter(d=>d.firmware.some(hasVersions));
  return config;
}
export async function loadCatalog(){
  const [config,releases,runtime]=await Promise.all(['config.json','releases.json','runtime.json'].map(p=>fetchJson(new URL('../'+p,import.meta.url))));
  return Object.assign(mergeCatalog(config,releases),runtime);
}
export const roleValue=(config,firmware,key)=>firmware[key]??config.role[firmware.role]?.[key]??'';
export const renderNotice=()=>'';
export const formatChangeLog=notes=>String(notes??'');
export const firmwareUrl=(_config,file)=>file.url;
