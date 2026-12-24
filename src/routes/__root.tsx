import {Outlet,createRootRoute} from '@tanstack/react-router';
import {AdventureProvider} from '../components/adventure/state';
export const Route=createRootRoute({component:()=><AdventureProvider><Outlet/></AdventureProvider>});
