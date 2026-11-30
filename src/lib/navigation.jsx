import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
export function Link({to,...props}) { return <NextLink href={to} {...props}/>; }
export function useNavigate() { const router=useRouter(); return (to)=>typeof to==='number'?router.back():router.push(to); }
export function useParams() { const router=useRouter(); const [runtimeId,setRuntimeId]=useState(null); useEffect(()=>{if(location.pathname.startsWith('/product/')) setRuntimeId(decodeURIComponent(location.pathname.split('/')[2]||''));},[]); return {...router.query,productId:router.query.productId||runtimeId}; }
