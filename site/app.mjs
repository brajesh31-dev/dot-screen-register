import {fields,initial,presets,render,commit,undo,equal} from "./model.mjs";
const $=id=>document.getElementById(id);
let applied={...initial},draft={...initial},history=[];
const text=(id,s)=>{$(id).textContent=s};
for(const field of fields){
 const o=document.createElement("option");o.value=field;o.textContent=field;
 $("field").append(o);
}
const ns="http://www.w3.org/2000/svg";
for(const id of ["source","screen","draft-screen"]){
 for(let i=0;i<256;i++){
  const rect=document.createElementNS(ns,"rect");
  for(const [k,v] of Object.entries({x:(i%16)*10,y:Math.floor(i/16)*10,width:10,height:10}))
   rect.setAttribute(k,v);
  $(id).append(rect);
 }
}
function draw(id,values){
 [...$(id).children].forEach((r,i)=>{
  const v=values[i];r.setAttribute("fill","rgb("+v+","+v+","+v+")");
 });
}
function receipt(r,state){
 return state.field+" · "+state.size+"×"+state.size+" · offset "+state.offset+
  " · "+r.count+"/256 white ("+(r.count/256*100).toFixed(2)+"%)"+
  " · source "+r.sourceAverage.toFixed(2)+" · screen "+r.screenAverage.toFixed(2)+
  " · signed error "+r.error.toFixed(2);
}
function sync(){
 for(const key of ["field","size","offset"])$(key).value=String(draft[key]);
}
function table(ranks){
 $("ranks").replaceChildren();
 for(const row of ranks){
  const tr=document.createElement("tr");
  for(const rank of row){
   const td=document.createElement("td");td.textContent=rank;tr.append(td);
  }
  $("ranks").append(tr);
 }
}
function refresh(message){
 const a=render(applied),d=render(draft);
 draw("source",a.source);draw("screen",a.screen);draw("draft-screen",d.screen);
 table(a.ranks);text("applied-receipt",receipt(a,applied));
 text("draft-receipt",receipt(d,draft));text("offset-value",draft.offset);
 text("status",message);text("history",history.length);
 $("apply").disabled=equal(applied,draft);$("undo").disabled=history.length===0;
}
for(const key of ["field","size","offset"]){
 $(key).addEventListener("input",()=>{
  draft[key]=key==="field"?$(key).value:Number($(key).value);refresh("Draft changed");
 });
}
for(const [i,p] of presets.entries()){
 const b=document.createElement("button");b.id="preset-"+i;b.textContent=p.field+" "+p.size+"×"+p.size;
 b.addEventListener("click",()=>{draft={...p};sync();refresh("Preset drafted");});
 $("presets").append(b);
}
$("apply").addEventListener("click",()=>{
 ({applied,history}=commit(applied,draft,history));refresh("Applied");
});
$("undo").addEventListener("click",()=>{
 ({applied,history}=undo(applied,history));draft={...applied};sync();refresh("Undone");
});
$("reset").addEventListener("click",()=>{
 applied={...initial};draft={...initial};history=[];sync();refresh("Reset");
});
sync();refresh("Ready");
