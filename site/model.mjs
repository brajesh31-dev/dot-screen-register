export const side=16;
export const sizes=[2,4,8];
export const fields=["gradient","radial","stripes","checker","black","white"];
export const initial={field:"gradient",size:4,offset:0};
export const presets=[initial,{field:"radial",size:8,offset:20},
 {field:"stripes",size:2,offset:-30},{field:"black",size:4,offset:0},
 {field:"white",size:4,offset:0}];
export function matrix(size){
 if(!sizes.includes(size))throw new RangeError("Invalid rank size");
 let a=[[0]];
 while(a.length<size){
  const n=a.length;
  a=Array.from({length:n*2},(_,y)=>Array.from({length:n*2},(_,x)=>
   4*a[y%n][x%n]+(y<n?(x<n?0:2):(x<n?3:1))));
 }
 return a;
}
export function pixel(field,x,y){
 switch(field){
  case "gradient":return 17*x;
  case "radial":return Math.max(0,255-16*(Math.abs(2*x-15)+Math.abs(2*y-15)));
  case "stripes":return [38,102,166,230][Math.floor(x/4)];
  case "checker":return (Math.floor(x/4)+Math.floor(y/4))%2?208:48;
  case "black":return 0;
  case "white":return 255;
  default:throw new RangeError("Invalid field");
 }
}
export const binary=(v,rank,size)=>2*size*size*v>(2*rank+1)*255?255:0;
export function render(state){
 if(!fields.includes(state.field)||!sizes.includes(state.size)||
  !Number.isInteger(state.offset)||state.offset< -128||state.offset>128)
  throw new RangeError("Invalid screen state");
 const ranks=matrix(state.size),source=[],screen=[];
 for(let y=0;y<side;y++)for(let x=0;x<side;x++){
  const v=Math.min(255,Math.max(0,pixel(state.field,x,y)+state.offset));
  source.push(v);screen.push(binary(v,ranks[y%state.size][x%state.size],state.size));
 }
 const sum=a=>a.reduce((s,v)=>s+v,0);
 const count=screen.filter(v=>v===255).length;
 return {source,screen,ranks,count,sourceAverage:sum(source)/256,
  screenAverage:sum(screen)/256,error:(sum(screen)-sum(source))/256};
}
export const equal=(a,b)=>a.field===b.field&&a.size===b.size&&a.offset===b.offset;
export function commit(applied,draft,history){
 render(draft);
 return equal(applied,draft)?{applied,history}:
  {applied:{...draft},history:[...history,applied].slice(-32)};
}
export function undo(applied,history){
 return history.length?{applied:history.at(-1),history:history.slice(0,-1)}:
  {applied,history};
}
