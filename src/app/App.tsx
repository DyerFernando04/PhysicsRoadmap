import { WelcomePage } from '../features/welcome/WelcomePage';
import { AboutPage } from '../features/about/AboutPage';
import { useEffect } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from '../layouts/AppLayout';
import { OverviewPage } from '../features/overview/OverviewPage';
import { CurriculumPage, CoursePage } from '../features/curriculum/CurriculumPage';
import { PathsPage } from '../features/learning-paths/PathsPage';
import { ActivityPage } from '../features/activity/ActivityPage';
import { StatisticsPage } from '../features/statistics/StatisticsPage';
import { AchievementsPage } from '../features/achievements/AchievementsPage';
import { SettingsPage } from '../features/settings/SettingsPage';
import { useLearningStore } from '../stores/learningStore';
import { ComingSoon } from '../components/ui/ComingSoon';
export default function App(){const theme=useLearningStore(s=>s.theme);useEffect(()=>{const m=window.matchMedia('(prefers-color-scheme: dark)');const apply=()=>{const resolved=theme==='system'?(m.matches?'dark':'light'):theme;document.documentElement.dataset.theme=resolved;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',resolved==='dark'?'#161021':'#F8F5FF');};apply();m.addEventListener('change',apply);return()=>m.removeEventListener('change',apply);},[theme]);return <HashRouter><Routes><Route element={<AppLayout/>}><Route index element={<OverviewPage/>}/><Route path="curriculum" element={<CurriculumPage/>}/><Route path="curriculum/course/:courseId" element={<CoursePage/>}/><Route path="paths" element={<PathsPage/>}/><Route path="activity" element={<ActivityPage/>}/><Route path="statistics" element={<StatisticsPage/>}/><Route path="achievements" element={<AchievementsPage/>}/><Route path="welcome" element={<WelcomePage/>}/><Route path="about" element={<AboutPage/>}/><Route path="settings" element={<SettingsPage/>}/><Route path="*" element={<ComingSoon title="Page not found" description="This address is not part of the roadmap." detail="Use the navigation to return to the curriculum."/>}/></Route></Routes></HashRouter>;}
