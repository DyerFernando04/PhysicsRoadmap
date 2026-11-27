import { Construction } from 'lucide-react';
import { PageIntro } from './PageIntro';
export function ComingSoon({title,description,detail}:{title:string;description:string;detail:string}) {return <><PageIntro title={title} description={description}/><section className="panel empty"><div className="icon-tile"><Construction size={25}/></div><h2>Under construction</h2><p>{detail}</p><span className="status">Planned feature</span></section></>;}
