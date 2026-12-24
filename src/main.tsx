import {createRoot} from 'react-dom/client';
import {RouterProvider,createMemoryHistory,createRouter} from '@tanstack/react-router';
import {routeTree} from './routeTree.gen';
import {regions} from './lib/adventure';
import './styles.css';
const target=()=>{const h=location.hash.slice(1).toLowerCase();return regions.some(r=>r.id===h)?`/r/${h}`:h==='coffre'?'/coffre':'/';};
const router=createRouter({routeTree,history:createMemoryHistory({initialEntries:[target()]}),scrollRestoration:true});
addEventListener('hashchange',()=>{void router.history.push(target());});
createRoot(document.getElementById('root')!).render(<RouterProvider router={router}/>);
