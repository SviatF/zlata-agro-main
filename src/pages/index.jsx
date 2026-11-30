import Home from '@/views/Home';import Seo from '@/components/Seo';import {catalogProps} from '@/lib/catalog-server';
export default function Page(){return <><Seo/><Home/></>;}export function getStaticProps(){return {props:catalogProps('home')};}
