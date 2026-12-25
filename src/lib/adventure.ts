export const story = 'Les reliques de Runeterra ont disparu. Un ancien pouvoir a dispersé les indices dans cette maison. Seul celui qui saura résoudre les énigmes des différentes régions pourra retrouver le coffre et découvrir son contenu.';
export const regions = [
 {id:'aurore', name:'Demacia', title:'Le rempart de pétricite', seal:'AURORE', symbol:'shield', digit:'7', clue:"Je ronronne sans être un chat. Personne n'a jamais vu ma lumière s'éteindre, et chez moi l'hiver dure toute l'année.", theme:'dawn'},
 {id:'engrenage', name:'Piltover', title:'Le code Hextech', seal:'ENGRENAGE', symbol:'gear', digit:'3', clue:"Quatre éclats sont perdus : là où des bergers veillent sans jamais dormir, là où ton double te regarde, là où dorment tes pas, et là où des inconnus te parlent sans jamais t'entendre.", theme:'brass'},
 {id:'lotus', name:'Ionia', title:"L’harmonie des runes", seal:'LOTUS', symbol:'lotus', digit:'9', clue:"Je connais mille mondes sans avoir voyagé. On me tourne sans me donner le vertige, et je te parle sans voix.", theme:'jade'},
 {id:'lanterne', name:'Îles obscures', title:'La lanterne des âmes perdues', seal:'LANTERNE', symbol:'lantern', digit:'4', clue:"Tes chiffres sont réunis, mais l'ordre de ton voyage est un piège. D'abord la brume, puis la lumière, ensuite l'harmonie, enfin la machine.", theme:'spectral'},
] as const;
export type RegionId = typeof regions[number]['id'];
export const finalClue = "Je porte une fenêtre sur le monde, mais personne ne me regarde jamais. Tous les yeux se posent juste au-dessus de moi. Ouvre-moi : ton trésor était sous ton nez depuis le début.";
export interface Settings {name:string; digits:string[]; clues:string[]; final:string; origin:string; checks:boolean[]}
export const defaults: Settings = {name:'',digits:regions.map(r=>r.digit),clues:regions.map(r=>r.clue),final:finalClue,origin:'',checks:Array(7).fill(false)};
export interface Progress {wins:Partial<Record<RegionId,string>>; final:string; code:string; opened:boolean}
export const emptyProgress:Progress = {wins:{},final:finalClue,code:'4793',opened:false};
export function readStore<T>(key:string,fallback:T):T {try { const raw=localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch {return fallback;}}
export function saveStore(key:string,value:unknown) {try {localStorage.setItem(key,JSON.stringify(value)); return true;} catch {return false;}}
export function encode(value:string) {return btoa(Array.from(new TextEncoder().encode(value),b=>String.fromCharCode(b)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
export function decode(raw:unknown,fallback:string) {try {if(typeof raw!=='string'||!raw||raw.length>4000||!/^[\w-]+$/.test(raw)) return fallback; const text=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(raw.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))); return text.trim() ? text : fallback;}catch{return fallback;}}
export function qrUrl(origin:string,index:number,s:Settings) {const r=regions[index]; if(!r) throw new Error('Épreuve inconnue'); const u=new URL(`/r/${r.id}`,origin);u.searchParams.set('i',encode(s.clues[index]??r.clue));u.searchParams.set('n',encode(s.digits[index]??r.digit));if(index===3){u.searchParams.set('c',encode(s.digits.join('')));u.searchParams.set('f',encode(s.final));}return u.toString();}
export function normalizeWord(s:string){return s.replace(/\s/g,'').toUpperCase();}
export const runeNames=['Vague','Lune','Feuille','Flamme'];
export const runeOrder=[2,3,0,1];
export const SIZE=5,LAST=SIZE*SIZE-1;
export const pipePath=[0,1,2,7,6,5,10,15,16,11,12,13,8,9,14,19,18,23,24];
const side=(from:number,to:number)=>to===from-SIZE?1:to===from+1?2:to===from+SIZE?4:8;
export function solvedPipes(random=Math.random){
  const g=Array.from({length:SIZE*SIZE},()=>random()<.6?3:5);
  pipePath.forEach((at,k)=>{const prev=pipePath[k-1],next=pipePath[k+1];g[at]=(prev===undefined?1:side(at,prev))|(next===undefined?4:side(at,next));});
  return g;
}
export function rotate(mask:number){return ((mask<<1)&15)|((mask>>3)&1);}
export function powered(grid:number[]){
  const found=new Set<number>();if(!((grid[0]??0)&1))return found;const todo=[0];
  while(todo.length){const at=todo.pop()!;if(found.has(at))continue;found.add(at);
    for(const [bit,back,delta,ok] of [[1,4,-SIZE,at>=SIZE],[2,8,1,at%SIZE<SIZE-1],[4,1,SIZE,at<SIZE*(SIZE-1)],[8,2,-1,at%SIZE>0]] as const){const next=at+delta;if(ok&&((grid[at]??0)&bit)&&((grid[next]??0)&back)&&!found.has(next))todo.push(next);}}
  return found;
}
export function pipeWon(grid:number[]){return powered(grid).has(LAST)&&!!((grid[LAST]??0)&4);}
export function shuffledPipes(random=Math.random){const g=solvedPipes(random).map(m=>{for(let k=Math.floor(random()*4);k>0;k--)m=rotate(m);return m;});while(pipeWon(g))g[0]=rotate(g[0]!);return g;}
export function shuffled<T>(values:T[]){const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j]!,a[i]!];}return a;}

export const ADMIN_CODE='0000';
export const runeClues=['La Flamme brûle juste avant la Vague.','La Vague n’a jamais le dernier mot.','La Lune ne se lève qu’après la Feuille.','La Feuille et la Vague ne se touchent jamais.'];
export const cipher=[6,18,9,9,21,8];
export const letterRiddle='J’ai deux mains mais je n’applaudis jamais. Je cours sans quitter mon mur, et plus je tourne, plus tu vieillis.';
export const mirrorLines=['J’AI DES BRAS ET UN DOS.','ON M’ÉCRASE À PLUSIEURS.','CHERCHE SOUS MOI.'];
export const soulsText='Coins et bords surtout : 3 en haut, 2 au milieu, 3 en bas. Les rouges sont des pièges.';
