const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/dot-screen-register/";
const known=new Set(fs.readdirSync(root,{recursive:true})
  .filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});

async function run(browser,url,width,motion){
  const c=await browser.newContext({viewport:{width,height:900},
    hasTouch:width<=390,reducedMotion:motion});
  const p=await c.newPage(),errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  assert.equal((await p.goto(url)).status(),200);
  const read=id=>p.locator("#"+id).textContent();
  const value=id=>p.locator("#"+id).inputValue();
  const click=async id=>{
    if(width<=390)await p.locator("#"+id).tap();
    else await p.locator("#"+id).click();
  };
  await p.waitForFunction(()=>document.getElementById("screen").children.length===256);
  const fills=id=>p.locator("#"+id+" rect").evaluateAll(rs=>rs.map(r=>r.getAttribute("fill")));
  const count=a=>a.filter(x=>x==="rgb(255,255,255)").length;
  const initial=await fills("screen");
  assert.equal(initial.length,256);assert.equal(count(initial),136);
  assert.deepEqual((await fills("source")).slice(0,4),
    ["rgb(0,0,0)","rgb(17,17,17)","rgb(34,34,34)","rgb(51,51,51)"]);
  assert.equal(await p.locator("#ranks tr").count(),4);
  assert.equal(await p.locator("#ranks tr").first().locator("td").first().textContent(),"0");
  assert.match(await read("applied-receipt"),/136\/256 white \(53.13%\)/);
  await click("preset-1");
  assert.equal(count(await fills("draft-screen")),60);
  assert.deepEqual(await fills("screen"),initial);
  await click("apply");
  assert.equal(count(await fills("screen")),60);assert.equal(await read("history"),"1");
  assert.equal(await p.locator("#ranks tr").count(),8);
  await click("undo");assert.deepEqual(await fills("screen"),initial);
  await p.locator("#offset").focus();await p.keyboard.press("Home");
  assert.equal(await value("offset"),"-128");assert.equal(count(await fills("draft-screen")),40);
  await p.keyboard.press("End");
  assert.equal(await value("offset"),"128");assert.equal(count(await fills("draft-screen")),224);
  assert.deepEqual(await fills("screen"),initial);
  await click("preset-3");await click("apply");assert.equal(count(await fills("screen")),0);
  await click("preset-4");await click("apply");assert.equal(count(await fills("screen")),256);
  assert.equal((await fills("source")).filter(x=>x==="rgb(255,255,255)").length,256);
  await click("reset");assert.equal(await read("history"),"0");
  assert.deepEqual(await fills("screen"),initial);
  const layout=await p.evaluate(()=>({viewport:innerWidth,
    width:document.documentElement.scrollWidth,table:document.querySelector(".tablewrap").clientWidth,
    tableScroll:document.querySelector(".tablewrap").scrollWidth}));
  assert.ok(layout.width<=layout.viewport,JSON.stringify({width,motion,layout}));
  if(width===320)assert.ok(layout.tableScroll>layout.table);
  assert.equal((await p.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await c.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try{
    for(const width of [1280,768,390,320]){
      for(const motion of ["reduce","no-preference"]){
        await run(browser,"http://127.0.0.1:"+server.address().port+prefix,width,motion);
      }
    }
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
