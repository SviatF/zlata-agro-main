import Catalog from '@/views/Catalog';import Seo from '@/components/Seo';import {catalogProps} from '@/lib/catalog-server';
export default function Page(){return <><Seo title="Каталог техніки — Zlata Agro" path="/catalog"/><Catalog/></>;}export function getStaticProps(){return {props:catalogProps('catalog')};}
