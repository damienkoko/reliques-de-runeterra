import {createFileRoute,Link} from '@tanstack/react-router';
import {regions} from '@/lib/adventure';
import {Header,useAdventure,Win,markWin} from '@/components/adventure/state';
import {Landscape,Symbol} from '@/components/adventure/art';
import {Memory,Pipes,Runes,Lantern,Help} from '@/components/adventure/games';
export const Route=createFileRoute('/r/$region')({component:Trial});
const hints={aurore:'Retourne d’abord une carte inconnue, puis une carte déjà vue. Si deux cartes brillent, elles viennent de s’échanger.',engrenage:'Recule chaque nombre de 3, puis lis l’alphabet. Pour les conduits, pars du cristal et remonte vers la source.',lotus:'La Flamme et la Vague sont collées, dans cet ordre. Demande-toi si ce duo peut commencer.',lanterne:'Balaye lentement, sans oublier les coins. Attends que l’âme revienne plutôt que de la poursuivre.'};
function Trial(){const {region}=Route.useParams();const r=regions.find(x=>x.id===region);if(!r)return <><Header back/><main className="game-page"><h1>Cette région est inconnue.</h1><Link to="/">Retour à l’accueil</Link></main></>;return <TrialGame key={region} region={r}/>;}
function TrialGame({region:r}:{region:typeof regions[number]}){const a=useAdventure();const won=a.progress.wins[r.id];
function win(){a.setProgress(markWin(r.id,r.digit,a.progress));a.sound(true);}
return <><Header back/><main className={`game-page ${r.theme}`}><section className="game-banner"><Landscape kind={r.theme}/><div className="card-shade"/><div><span className="eyebrow">ÉPREUVE {regions.indexOf(r)+1} · {r.name.toUpperCase()}</span><Symbol name={r.symbol}/><h1>{r.title}</h1></div></section><section className="game-body">{won?<Win digit={won} clue={r.clue} last={r.id==='lanterne'}/>:<>{r.id==='aurore'?<Memory win={win}/>:r.id==='engrenage'?<Pipes win={win}/>:r.id==='lotus'?<Runes win={win}/>:<Lantern win={win}/>}<Help hint={hints[r.id]} skip={win}/></>}</section></main></>;}
