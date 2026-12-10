// Stateless, repository-scoped CORS relay; no persistent firmware storage.
const asset=/^(WioTrackerL1|WioTrackerL1Eink|GAT562_30S_Mesh_Kit)_companion_radio_(ble|usb)_mishmesh_mm-(v\d+\.\d+\.\d+)_mc-v\d+\.\d+\.\d+-[a-f0-9]{7,40}\.(zip|uf2)$/;
const cors={'Access-Control-Allow-Origin':'*','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
export function upstreamAsset(path){
  const m=/^\/asset\/(mishmesh-v\d+\.\d+\.\d+)\/([^/]+)$/.exec(path);
  const a=m&&asset.exec(m[2]); if(!a||m[1]!=='mishmesh-'+a[3])return null;
  return 'https://github.com/burakcan/MeshCore-mishmesh/releases/download/'+m[1]+'/'+m[2];
}
export default {async fetch(request){
  const url=upstreamAsset(new URL(request.url).pathname);
  if(!url)return new Response('Not found',{status:404,headers:cors});
  if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405,headers:cors});
  try{
    const response=await fetch(url,{method:request.method,redirect:'follow',cache:'no-store'});
    if(!response.ok)return new Response('Upstream unavailable',{status:response.status,headers:cors});
    return new Response(response.body,{headers:{...cors,'Content-Type':'application/octet-stream'}});
  }catch{return new Response('Upstream unavailable',{status:502,headers:cors});}
}};
