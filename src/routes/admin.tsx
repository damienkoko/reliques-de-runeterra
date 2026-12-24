import {createFileRoute,Link} from '@tanstack/react-router';
import {useState} from 'react';
import {ADMIN_CODE,cipher,emptyProgress,finalClue,letterRiddle,mirrorLines,pipePath,regions,runeClues,runeNames,runeOrder,soulsText,solvedPipes,SIZE} from '@/lib/adventure';
import {Header,useAdventure} from '@/components/adventure/state';
export const Route=createFileRoute('/admin')({component:Admin});
const answer=(q:string,r:string)=><div className="answer" key={q}><p>{q}</p><strong>{r}</strong></div>;
function Admin(){
  const a=useAdventure();const [pin,setPin]=useState('');const [open,setOpen]=useState(false);const [bad,setBad]=useState(false);const [done,setDone]=useState(false);
  const grid=solvedPipes(()=>0);
  if(!open)return <><Header back/><main className="master-page"><h1>Accès administrateur</h1><p>Cette page contient toutes les réponses.</p><form className="word-form pin-form" onSubmit={e=>{e.preventDefault();if(pin===ADMIN_CODE)setOpen(true);else{setBad(true);setPin('');}}}><label htmlFor="pin">Code à 4 chiffres</label><input id="pin" type="password" inputMode="numeric" maxLength={4} autoComplete="off" value={pin} onChange={e=>{setPin(e.target.value);setBad(false);}}/><button className="button primary">Afficher les réponses</button>{bad&&<p role="alert">Code incorrect.</p>}</form></main></>;
  return <><Header back/><main className="master-page"><h1>Toutes les réponses</h1><p>Dans l’ordre de l’aventure.</p>
  <section className="master-section"><h2>Code du coffre : {emptyProgress.code}</h2>{answer('Ordre donné par les Îles obscures : la brume, la lumière, l’harmonie, la machine.','Îles obscures 4, Demacia 7, Ionia 9, Piltover 3')}{answer(finalClue,'Le cadeau est dans la machine à laver (débranchée)')}</section>
  <section className="master-section"><h2>Lettre</h2>{answer(letterRiddle,'L’horloge : QR Demacia')}</section>
  <section className="master-section"><h2>Demacia · chiffre 7</h2>{answer('Memory de 8 paires','Les cartes sont mélangées à chaque partie. Pour passer : code 0000')}{answer(regions[0].clue,'Le réfrigérateur : enveloppe Hextech')}</section>
  <section className="master-section"><h2>Piltover · chiffre 3</h2>{answer(cipher.join(' - '),'Enlever 3 à chaque nombre : 3 - 15 - 6 - 6 - 18 - 5 = COFFRE')}{answer('Conduits : tourne les tuiles éclairées comme ci-dessous. Les autres ne servent à rien.','')}
  <div className="pipes-grid five solution">{grid.map((m,i)=><div key={i} className={`pipe-tile ${pipePath.includes(i)?'powered':'unused'}`}><svg viewBox="0 0 80 80" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round">{pipePath.includes(i)&&[[1,40,0],[2,80,40],[4,40,80],[8,0,40]].map(([b,x,y])=>(m&b!)!==0&&<path key={b} d={`M40 40L${x} ${y}`}/>)}</g></svg></div>)}</div>
  {answer(regions[1].clue,'Le manteau (dans une poche ou sous le porte-manteau), le miroir de la salle de bain, les chaussures, la télé : les 4 morceaux')}</section>
  <section className="master-section"><h2>Ionia · chiffre 9</h2>{answer(runeClues.join(' '),runeOrder.map(i=>runeNames[i]).join(', '))}{answer('Séquences de 4, 5 et 6 runes','Elles changent à chaque partie. Pour passer : code 0000')}{answer(regions[2].clue,'Un livre : message miroir')}</section>
  <section className="master-section"><h2>Îles obscures · chiffre 4</h2>{answer(mirrorLines.join(' '),'Le canapé : QR Îles obscures dessous')}{answer('8 âmes vertes, 75 secondes',soulsText)}</section>
  <section className="master-section"><h2>Mots du sceau</h2><p>À taper sur l’accueil si un QR ne marche pas. Touche un mot pour essayer l’épreuve.</p><div className="test-links">{regions.map(r=><Link className="button" key={r.id} to="/r/$region" params={{region:r.id}}>{r.name} : {r.seal}</Link>)}</div></section>
  <section className="master-section"><h2>Avant de jouer</h2><p>Si tu as fait des essais sur le téléphone du joueur, efface-les.</p><button className="button primary" onClick={()=>{a.setProgress(emptyProgress);setDone(true);}}>Effacer la progression</button>{done&&<p role="status">Progression effacée sur ce téléphone.</p>}</section></main></>;
}
