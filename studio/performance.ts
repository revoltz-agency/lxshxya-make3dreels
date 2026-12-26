import {drawObject} from './objects'
import library from './library.json'
import {SAILOR,KEEPER} from '../references/source/src/chars'
const {sin,cos,PI}=Math
export function costume(name){
 if(name==='Sailor')return SAILOR
 if(name==='Keeper')return KEEPER
 const [hat,outfit,hex]=library.costumes[name],coat='#'+hex
 const id=Object.keys(library.costumes).indexOf(name)
 return {...SAILOR,hat,outfit,coat,hatCol:hat==='chef'?'#fff3db':coat,accent:id%2?'#ffc757':'#293259',
   headShape:['squircle','egg','round','bean'][id%4],bodyShape:['barrel','bean','bell'][id%3],
   beard:undefined,beardStyle:undefined,mustache:['Mayor','Detective','Baker'].includes(name),
   specs:['Scientist','Inventor','Scholar','Professor'].includes(name),
   scarf:['Explorer','Climber','Traveler','Courier'].includes(name)?'#ffbf38':undefined,
   bowtie:name==='Waiter'?'#e24142':undefined,boots:true}
}
export function pose(s,u,q,talk,ph,word){
 const beat=sin(PI*q)**2,pulse=sin(2*PI*q),wind=sin(3*u),bob=sin(6*u)
 const held=s.prop&&s.prop!=='none'
 const a:any={armR:.6+.35*wind,armL:.28+.09*wind,bendR:32,headRot:.069*sin(2.3*u+.4),
   headDY:2*wind+1.5*bob,eyes:'dot',mouth:'smile',look:.36*sin(u*1.8),lean:.022*wind}
 const set=o=>Object.assign(a,o)
 switch(s.action){
 case 'Wave':set({armR:2.35+.34*sin(8*u),bendR:45});break
 case 'Wonder':set({armR:1.85,bendR:95,headRot:.22+.06*wind,mouth:'o',brow:-.5});break
 case 'Cheer':set({armR:2.35+.16*bob,armL:2.35+.16*bob,eyes:'arc',mouth:'grin'});break
 case 'Nod':set({headDY:10*bob*beat,headRot:.09*bob,eyes:'arc'});break
 case 'Shake':set({headDX:9*sin(10*u)*beat,headRot:.19*sin(10*u),mouth:'line'});break
 case 'Point':set({armR:.4+1.62*Math.min(1,q*6),bendR:4,look:.85,lean:.09,mouth:'grin',eyes:'sparkle',brow:-.35,headRot:.1*sin(4*u)});break
 case 'Bow':set({lean:.35*beat,headDY:12*beat,eyes:beat>.44?'shut':'dot',armR:.18});break
 case 'Shrug':set({armL:.4+.96*beat,armR:.4+.96*beat,bendL:70,bendR:70,headRot:-.23*beat,mouth:'squiggle'});break
 case 'Laugh':set({eyes:'arc',mouth:'laughHold',headDY:6*sin(14*u),lean:-.11+.04*bob,armR:1});break
 case 'Gasp':set({mouth:'o',eyes:'ring',armR:1.45+beat,armL:1.5+beat,lean:-.16*beat});break
 case 'Listen':set({armR:2.28,bendR:85,headRot:.24,mouth:'line',look:.8,lean:.12});break
 case 'Salute':set({armR:.45+2.2*Math.min(1,q*5),bendR:105,mouth:'line'});break
 case 'Reach':set({armR:1.55+.55*beat,bendR:5,bodyX:13*beat,lean:.16*beat,look:1});break
 case 'Dance':set({armR:1.7+.7*bob,armL:1.7-.7*bob,lean:.18*bob,bodyY:6*cos(12*u),eyes:'arc'});break
 case 'Sway':set({lean:.13*wind,headRot:-.1*wind,bodyX:7*wind,eyes:'shut'});break
 case 'Think':set({eyes:'half',mouth:'line',headRot:-.21,armR:1.95,bendR:102,look:.72});break
 case 'Shiver':set({headDX:3*sin(32*u),bodyX:3*sin(32*u),mouth:'teeth',armR:.15,armL:.15});break
 case 'Sleep':set({eyes:'shut',mouth:'line',headRot:.32,headDY:9+4*wind,armR:.19});break
 case 'Yawn':set({eyes:'shut',mouth:'yawn',headRot:-.2*beat,armR:2.1+beat*.31});break
 case 'Jump':set({armR:.3+2.3*beat,armL:.3+2.3*beat,eyes:'arc',mouth:'grin',legBend:12*beat});break
 case 'Duck':set({bodyY:27*beat,legBend:28*beat,headDY:10*beat,eyes:'half',mouth:'line'});break
 case 'Peek':set({lean:.22*pulse,bodyX:16*pulse,look:pulse,mouth:'o'});break
 case 'Clap':set({armR:-.3-.25*bob,armL:-.3-.25*bob,eyes:'arc',mouth:'grin',headDY:3*bob});break
 case 'Celebrate':set({armR:2.4+.4*bob,armL:2.5-.4*bob,lean:.1*wind,eyes:'sparkle',mouth:'grin'});break
 }
 if(held){a.armL=1.03+.05*wind;if(library.prop.indexOf(s.prop)>=library.prop.indexOf('cherry')) a.paintLeftProp=(g,x,y)=>drawObject(g,s.prop,x,y);else a.propL=s.prop}
 if((u+1.05)%3.15<.11)a.eyes='shut'
 if(talk&&word&&ph)a.mouth=/[ouɔʊʌ]/.test(ph)?'o':/[aeiɑæɪɛəɚɜ]/.test(ph)?'open':/[mfvpbt]/.test(ph)?'line':'smile'
 return a
}
export function altitude(action,q){
 if(action!=='Jump')return 0
 const f=Math.max(0,Math.min(1,(q-.21)/.58))
 return 1.46*f*(1-f)
}
