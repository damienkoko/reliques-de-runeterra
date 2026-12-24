import react from '@vitejs/plugin-react';import tw from '@tailwindcss/vite';import {tanstackRouter} from '@tanstack/router-plugin/vite';import path from 'path';
export default {base:'./',plugins:[tanstackRouter({target:'react'}),react(),tw()],resolve:{alias:{'@':path.resolve('src')}}}
