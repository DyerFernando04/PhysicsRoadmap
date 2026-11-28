import {Link} from 'react-router-dom';
import { DataSettings } from './DataSettings';
import { GoalSettings } from './GoalSettings';
import { Sun, Moon, Monitor } from 'lucide-react';
import { PageIntro } from '../../components/ui/PageIntro';
import { useLearningStore } from '../../stores/learningStore';
import type { Theme } from '../../services/storageService';
export function SettingsPage(){const dataRevision=useLearningStore(s=>s.dataRevision);const theme=useLearningStore(s=>s.theme);const setTheme=useLearningStore(s=>s.setTheme);const options=[{v:'light',label:'Light',Icon:Sun},{v:'dark',label:'Dark',Icon:Moon},{v:'system',label:'System',Icon:Monitor}] as const;return <><PageIntro title="Settings" description="Make the workspace your own."/><GoalSettings key={dataRevision}/><section className="panel"><h2>Appearance</h2><p className="muted">Choose how Physics Roadmap looks on this device.</p><div className="theme-options">{options.map(({v,label,Icon})=><button key={v} aria-pressed={theme===v} className={theme===v?'selected':''} onClick={()=>setTheme(v as Theme)}><Icon size={22}/>{label}</button>)}</div></section><DataSettings/><section className="panel"><h2>Getting started</h2><Link to="/welcome" className="text-link">Open learning setup</Link><Link to="/about" className="text-link">About & feedback</Link><p className="muted">Physics Roadmap · v1.0.0-rc.2 · English interface.</p></section></>;}
