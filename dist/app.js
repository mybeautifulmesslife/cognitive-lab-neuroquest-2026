const $=id=>document.getElementById(id);
const zoneMeta={
 A:{label:"Lateral prefrontal region",positions:[[38.9,34],[61.1,34]],size:[9,17],color:"#e99a12"},
 B:{label:"Broad frontal attention region",positions:[[30.2,26.5],[69.8,26.5]],size:[6,12],color:"#00aee8"},
 C:{label:"Broad superior parietal region",positions:[[15.3,26],[84.7,26]],size:[10,13],color:"#00aee8"},
 D:{label:"Right temporoparietal junction (TPJ), approximate",positions:[[19,42]],size:[8,15],color:"#e92d78"},
 E:{label:"Right ventral frontal cortex (VFC), approximate",positions:[[36.1,46.3]],size:[8,14],color:"#e92d78"}
};
const zones=[];
for(const [id,z] of Object.entries(zoneMeta)){
 for(const [left,top] of z.positions){
  const el=document.createElement("div");el.className="zone";const marker=document.createElement("span");marker.className="zone-letter";marker.textContent=id;el.append(marker);el.style.cssText="left:"+left+"%;top:"+top+"%;width:"+z.size[0]+"%;height:"+z.size[1]+"%;--glow:"+z.color; $("zones").append(el);zones.push({id,el});
 }
}
const short=["Goal formation","Goal maintenance","Sustained attention","Interruption detection","Attentional reorientation","Goal suspension & cue","Task switching","Disengagement & refocus","Context reconstruction","Task resumption"];
const buttons=stages.map((stage,i)=>{
 const b=document.createElement("button");b.type="button";b.className="step";b.setAttribute("aria-pressed","false");const n=document.createElement("span");n.className="n";n.textContent=String(i+1).padStart(2,"0");const title=document.createElement("span");title.textContent=short[i];b.append(n,title);b.addEventListener("click",()=>select(i));$(i<5?"first":"second").append(b);return b;
});
let current=0;
function select(i){
 if(i<0||i>=stages.length)return;
 current=i;const s=stages[i];buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
 zones.forEach(z=>z.el.classList.toggle("on",s.zones.includes(z.id)));
 $("legend").replaceChildren();
 for(const id of s.zones){const li=document.createElement("li");const d=document.createElement("span");d.className="dot";d.style.setProperty("--color",zoneMeta[id].color);d.textContent=id;li.append(d," · "+zoneMeta[id].label);$("legend").append(li);}
 if(!s.zones.length){const li=document.createElement("li");li.textContent="External cue · no specific brain region highlighted";$("legend").append(li);}
 if(i===3||i===4){const li=document.createElement("li");li.textContent="Right-sided predominance, not exclusive function";$("legend").append(li);}
 $("phase").textContent=(i<3?"Before interruption":i<7?"During interruption":"Returning to the task")+" · Stage "+(i+1);
 $("stage-title").textContent=s.title[0].toUpperCase()+s.title.slice(1);
 for(const [id,value] of Object.entries({process:s.process,evidence:s.evidence,systems:s.systems,example:s.scenario,limit:s.limit,hidden:s.hidden}))$(id).textContent=value;
 $("refs").replaceChildren();for(const id of s.refs){const source=sources.find(x=>x.id===id);if(source){const a=document.createElement("a");a.href=source.url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=id;a.title=source.text;$("refs").append(a);}}
 $("position").textContent="Stage "+(i+1)+" of "+stages.length;$("prev").disabled=i===0;$("next").disabled=i===stages.length-1;
}
$("prev").addEventListener("click",()=>select(current-1));$("next").addEventListener("click",()=>select(current+1));
$("motion").checked=matchMedia("(prefers-reduced-motion: reduce)").matches;document.body.classList.toggle("reduce",$("motion").checked);$("motion").addEventListener("change",()=>document.body.classList.toggle("reduce",$("motion").checked));

let demo=0,withCue=false;
function renderDemo(){
 $("demo-choice").hidden=demo!==1;$("cue-card").hidden=!(withCue&&demo>=2);$("demo-next").hidden=demo===1||demo===4;$("demo-reset").hidden=demo!==4;
 const rows=[
 ["Before the interruption","Psychology paper","The introduction is open. The thesis is drafted, but the source summary is incomplete.","Introduce interruption"],
 ["The interruption","A message arrives","The student decides the message needs a response.",""],
 ["Switching tasks","Reply to the message","The student reads the message and responds. The paper is still open.","Return to paper"],
 ["Returning","Reconstruct the context",withCue?"The reminder is visible. The student checks it against the document to confirm the next action.":"The student rereads the assignment and the current paragraph to reconstruct the next action.","Resume"],
 ["Resumption","One next action","In this fictional example, the student rereads the source abstract and writes a sentence. Either path can involve uncertainty, extra steps or a mistaken cue.",""]
 ];const r=rows[demo];$("demo-status").textContent=r[0];$("demo-title").textContent=r[1];$("demo-body").textContent=r[2];$("demo-next").textContent=r[3];
}
$("demo-next").addEventListener("click",()=>{if(demo<4)demo++;renderDemo()});$("with-cue").addEventListener("click",()=>{withCue=true;demo=2;renderDemo()});$("without-cue").addEventListener("click",()=>{withCue=false;demo=2;renderDemo()});$("demo-reset").addEventListener("click",()=>{withCue=false;demo=0;renderDemo()});
select(0);renderDemo();
