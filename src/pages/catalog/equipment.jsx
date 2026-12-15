import Catalog from '@/views/Catalog';import Seo from '@/components/Seo';import {catalogProps} from '@/lib/catalog-server';
export default function Page(){return <><Seo title="Навісне обладнання до мінітракторів | Zlata Agro" path="/catalog/equipment" description="Плуги, ґрунтофрези, культиватори, сівалки та інше навісне обладнання до мінітракторів. Параметри, підбір сумісності, ціни за запитом."/><Catalog initialTab="equipment"/></>;}
export function getStaticProps(){return {props:catalogProps('catalog')};}
