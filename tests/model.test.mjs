import test from "node:test";
import assert from "node:assert/strict";
import {sizes,fields,initial,matrix,binary,render,commit,undo} from "../site/model.mjs";
function rank(x,y,n){
 let r=0;
 for(let bit=1;bit<n;bit*=2){
  const X=Boolean(x&bit),Y=Boolean(y&bit);
  r=r*4+(Y?X?1:3:X?2:0);
 }
 return r;
}
function cutoff(r,n){return Math.floor((r+0.5)*255/(n*n))+1;}
test("Every rank and 8-bit level against independent cutoff",()=>{
 let cases=0;
 for(const n of sizes){
  const m=matrix(n);
  assert.equal(new Set(m.flat()).size,n*n);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const r=rank(x,y,n);
   assert.equal(m[y][x],r);
   for(let v=0;v<256;v++){
    assert.equal(binary(v,r,n),v>=cutoff(r,n)?255:0);cases++;
   }
  }
 }
 assert.equal(cases,21504);
});
function intensity(field,x,y){
 switch(field){
  case "gradient":return x*255/15;
  case "radial":return Math.max(0,255-32*(Math.abs(x-7.5)+Math.abs(y-7.5)));
  case "stripes":return 38+64*(x>>2);
  case "checker":return ((x>>2)^(y>>2))&1?208:48;
  case "black":return 0;
  case "white":return 255;
 }
}
test("Independent full raster oracle across every field, matrix and offset",()=>{
 let count=0;
 for(const field of fields)for(const size of sizes)for(let offset=-128;offset<=128;offset++){
  const model=render({field,size,offset});
  let sourceTotal=0,screenTotal=0;
  for(let i=0;i<256;i++){
   const x=i%16,y=i>>4;
   const v=Math.max(0,Math.min(255,intensity(field,x,y)+offset));
   const white=v>=cutoff(rank(x%size,y%size,size),size)?255:0;
   assert.equal(model.source[i],v);assert.equal(model.screen[i],white);
   sourceTotal+=v;screenTotal+=white;count++;
  }
  assert.deepEqual([model.count,model.sourceAverage,model.screenAverage,model.error],
   [screenTotal/255,sourceTotal/256,screenTotal/256,(screenTotal-sourceTotal)/256]);
 }
 assert.equal(count,1184256);
});
test("Edge fields and transaction isolation",()=>{
 assert.equal(render(initial).count,136);
 assert.equal(render({field:"black",size:4,offset:0}).count,0);
 assert.equal(render({field:"white",size:4,offset:0}).count,256);
 assert.throws(()=>render({...initial,offset:129}),RangeError);
 assert.throws(()=>render({...initial,size:3}),RangeError);
 let applied={...initial},history=[],draft={...initial,offset:8};
 ({applied,history}=commit(applied,draft,history));assert.equal(history.length,1);
 ({applied,history}=commit(applied,draft,history));assert.equal(history.length,1);
 ({applied,history}=undo(applied,history));assert.deepEqual(applied,initial);
});
