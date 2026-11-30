import '@/index.css';
import { useState } from 'react';
import {ShoppingProvider} from '@/components/shopping/ShoppingTools';
import TimedCallback from '@/components/landing/TimedCallback';
import { QueryClient, QueryClientProvider, HydrationBoundary } from '@tanstack/react-query';
export default function App({Component,pageProps}){const [client]=useState(()=>new QueryClient({defaultOptions:{queries:{staleTime:60000,retry:1}}}));return <QueryClientProvider client={client}><HydrationBoundary state={pageProps.dehydratedState}><ShoppingProvider><Component {...pageProps}/><TimedCallback/></ShoppingProvider></HydrationBoundary></QueryClientProvider>;}
