const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {spawn} = require('node:child_process');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname,'..');
const profile = path.join(root,`.browser-check-profile-${Date.now()}`);
const delay = ms => new Promise(resolve=>setTimeout(resolve,ms));
const server = http.createServer((req,res)=> {
  const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const file = path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
  if (!file.startsWith(root+path.sep)) {res.writeHead(403).end();return;}
  fs.readFile(file,(error,body)=> {
    if(error){res.writeHead(404).end();return;}
    const mime={'.js':'text/javascript','.html':'text/html','.css':'text/css'};
    res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(body);
  });
});
async function main() {
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin=`http://127.0.0.1:${server.address().port}`;
  const edge=spawn(process.env.MAP_TEST_BROWSER || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',[
    '--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--remote-debugging-port=0',`--user-data-dir=${profile}`,'about:blank'
  ],{windowsHide:true,stdio:'ignore'});
  let ws;
  try {
    let port;
    for(let i=0;i<100;i++) {
      try {port=fs.readFileSync(path.join(profile,'DevToolsActivePort'),'utf8').split('\n')[0];break;}catch{}
      await delay(100);
    }
    if(!port)throw new Error('Edge debugging endpoint unavailable');
    console.log('Edge debugger: '+port);
    const targets=await (await fetch(`http://127.0.0.1:${port}/json/list`,{signal:AbortSignal.timeout(5000)})).json();
    const target=targets.find(t=>t.type==='page');
    if(!target)throw new Error('No browser page target');
    console.log('Connecting to browser page');
    ws=new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('WebSocket connection timed out')),5000);ws.addEventListener('open',()=>{clearTimeout(timer);resolve();},{once:true});ws.addEventListener('error',reject,{once:true});});
    let seq=0;const pending=new Map(),errors=[];
    ws.addEventListener('message',event=>{
      if (process.env.MAP_TEST_DEBUG) console.log('CDP received',String(event.data).slice(0,160));
      const msg=JSON.parse(event.data);
      if(msg.id&&pending.has(msg.id)){const p=pending.get(msg.id);pending.delete(msg.id);msg.error?p.reject(msg.error):p.resolve(msg.result);}
      if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails.text+' '+(msg.params.exceptionDetails.exception?.description||''));
    });
    const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;const timer=setTimeout(()=>{pending.delete(id);reject(new Error('CDP timeout: '+method));},15000);pending.set(id,{resolve:value=>{clearTimeout(timer);resolve(value);},reject:error=>{clearTimeout(timer);reject(error);}});ws.send(JSON.stringify({id,method,params}));});
    const evaluate=async expression=> {
      const result=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
      if(result.exceptionDetails)throw new Error(JSON.stringify(result.exceptionDetails));
      return result.result.value;
    };
    const go=async url=>{
      console.log('Browser: '+url);
      await send('Page.navigate',{url:origin+url});
      for(let i=0;i<100;i++){
        await delay(80);
        if(await evaluate("document.readyState==='complete' && !!document.querySelector('#tool-content form, #dir-grid .company-card, #fund-content .fund-section')"))return;
      }
      throw new Error('Page did not initialize: '+url);
    };
    await send('Runtime.enable');await send('Page.enable');
    await go('/tools.html?view=path&from=synspective&to=rocket-lab');
    assert.equal(await evaluate("document.querySelectorAll('.connection-path > li').length"),2);
    await evaluate("document.querySelector('#path-from').value='synspective';document.querySelector('#path-to').value='aip-precision-machining';document.querySelector('#path-type').value='acquisition';document.querySelector('#path-form').requestSubmit()");
    assert.match(await evaluate("document.querySelector('#path-result').textContent"),/見つかりません/);
    await go('/tools.html?view=compare&ids=synspective,stoke-space,missing,synspective');
    assert.equal(await evaluate("document.querySelectorAll('thead th').length"),3);
    await evaluate("document.querySelector('#compare-add').value='iceye';document.querySelector('#compare-form').requestSubmit()");
    assert.equal(await evaluate("document.querySelectorAll('thead th').length"),4);
    await evaluate("document.querySelector('#compare-add').value='pixxel';document.querySelector('#compare-form').requestSubmit();document.querySelector('#compare-add').value='nokia';document.querySelector('#compare-form').requestSubmit()");
    assert.match(await evaluate("document.querySelector('#compare-status').textContent"),/最大4件/);
    await evaluate("document.querySelector('.remove-compare').click()");
    assert.equal(await evaluate("document.querySelectorAll('thead th').length"),4);
    await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
    assert.equal(await evaluate("document.documentElement.scrollWidth <= window.innerWidth"),true);
    await send('Page.captureScreenshot',{format:'png'}).then(result=>fs.writeFileSync(path.join(root,'comparison-mobile.png'),Buffer.from(result.data,'base64')));
    await go('/tools.html?view=history');
    const historyCount = await evaluate("window.UPDATE_HISTORY.length");
    assert.ok(historyCount > 0);
    assert.equal(await evaluate("document.querySelectorAll('.update-list > li').length"),historyCount);
    await evaluate("document.querySelector('#history-query').value='Synspective';document.querySelector('#history-query').dispatchEvent(new Event('input'))");
    const matches = await evaluate("Array.from(document.querySelectorAll('.update-list > li'), row => row.textContent)");
    assert.ok(matches.length > 0 && matches.length < historyCount);
    assert.ok(matches.some(text => text.includes('Firefly Aerospace')));
    await evaluate("document.querySelector('#history-query').value='<img src=x onerror=alert(1)>';document.querySelector('#history-query').dispatchEvent(new Event('input'))");
    assert.equal(await evaluate("document.querySelectorAll('#history-results img').length"),0);
    await go('/companies.html');
    await evaluate("document.querySelector('#dir-freshness').value='recent';document.querySelector('#dir-freshness').dispatchEvent(new Event('change'))");
    const recentCount = await evaluate("window.GRAPH_DATA.nodes.filter(n => window.GraphQueries.freshness(n.verifiedAt) === 'recent').length");
    assert.equal(await evaluate("document.querySelectorAll('.company-card').length"),recentCount);
    await go('/fund.html');
    assert.match(await evaluate("document.querySelector('#fund-content').textContent"),/LEO拠点ニーズに基づく協調運用型リブースト技術開発/);
    await evaluate("localStorage.setItem('simap-lang','en')");
    await go('/tools.html?view=compare&ids=stoke-space,synspective');
    assert.equal(await evaluate('document.documentElement.lang'),'en');
    assert.match(await evaluate("document.querySelector('#tools-title').textContent"),/Explore/);
    assert.match(await evaluate("document.querySelector('[data-i18n=\"nav.tools\"]').textContent"),/Research tools/);
    assert.deepEqual(errors,[]);
    console.log('Browser checks passed: paths, no-path state, URL hydration, comparison add/remove/limits, mobile overflow, history search, safe text rendering, freshness filters, fund award, English UI.');
  } finally {ws?.close();edge.kill();server.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
