import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {normalize} from '../scripts/releases.mjs';
import {mergeCatalog} from '../js/catalog.js';
import {upstreamAsset} from '../proxy/worker.mjs';
import {verifyFirmware} from '../js/firmware.js';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
test('five stable versions; board and mode pairs never cross',async()=>{
  const releases=await read('releases.json'), config=mergeCatalog(await read('config.json'),releases);
  assert.ok(releases.length<=5);assert.equal(config.device.length,3);
  for(const d of config.device)for(const fw of d.firmware)for(const v of Object.values(fw.version)){
    assert.equal(v.files.length,2);
    assert.ok(v.files.every(f=>f.board===d.prefix&&f.mode===fw.mode));
    assert.deepEqual(new Set(v.files.map(f=>f.type)),new Set(['flash','download']));
  }
});
test('normalize rejects drafts, prereleases, wrong tags and foreign assets',async()=>{
  const entry=(await read('releases.json'))[0],file=entry.files[0];
  const r={tag_name:entry.tag,assets:[{name:file.name,browser_download_url:file.url,digest:file.digest,size:file.size},{name:file.name,browser_download_url:'https://example.com',digest:file.digest,size:file.size}]};
  const items=normalize([r,{...r,draft:true},{...r,prerelease:true},{...r,tag_name:'other'}]);
  assert.equal(items.length,1);assert.equal(items[0].files.length,1);
});
test('proxy confined to exact upstream release and filename',async()=>{
  const r=(await read('releases.json'))[0], f=r.files[0];
  assert.equal(upstreamAsset('/asset/'+r.tag+'/'+f.name),f.url);
  for(const path of ['/https://example.com','/asset/mishmesh-v0.0.0/'+f.name,'/asset/'+r.tag+'/../'+f.name])assert.equal(upstreamAsset(path),null);
});
test('firmware digest and size are enforced',async()=>{
  const blob=new Blob(['abc']);
  const file={size:3,digest:'sha256:ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'};
  assert.equal(await verifyFirmware(blob,file),blob);
  await assert.rejects(verifyFirmware(blob,{...file,size:4}));
  await assert.rejects(verifyFirmware(blob,{...file,digest:'sha256:bad'}));
});
