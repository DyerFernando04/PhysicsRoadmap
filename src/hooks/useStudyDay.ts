import {useEffect,useState} from 'react';
import {dayKey} from '../domain/activity/habits';
import {useLearningStore} from '../stores/learningStore';
export function useStudyDay(){const zone=useLearningStore(s=>s.habits.timeZone);const [day,setDay]=useState(()=>dayKey(new Date(),zone));useEffect(()=>{const refresh=()=>setDay(dayKey(new Date(),zone));refresh();const timer=window.setInterval(refresh,15000);window.addEventListener('focus',refresh);return()=>{window.clearInterval(timer);window.removeEventListener('focus',refresh);};},[zone]);return day;}
