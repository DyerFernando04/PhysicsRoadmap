export type AchievementCategory = 'Learning'|'Consistency'|'Study time';
export interface AchievementMetrics { newTopics:number; finishedCourses:number; longestStreak:number; activeDays:number; achievedDays:number; minutes:number; reviewSessions:number }
interface Definition { id:string; title:string; description:string; category:AchievementCategory; metric:keyof AchievementMetrics; target:number; unit:string }
export const definitions:readonly Definition[]=[
 {id:'first-step',title:'First Step',description:'Complete your first new topic.',category:'Learning',metric:'newTopics',target:1,unit:'topics'},
 {id:'ten-topics',title:'Building Foundations',description:'Complete 10 new topics.',category:'Learning',metric:'newTopics',target:10,unit:'topics'},
 {id:'hundred-topics',title:'First Hundred',description:'Complete 100 new topics.',category:'Learning',metric:'newTopics',target:100,unit:'topics'},
 {id:'first-course',title:'Course Completed',description:'Complete all topics in one course, including prior knowledge.',category:'Learning',metric:'finishedCourses',target:1,unit:'courses'},
 {id:'five-courses',title:'Five Courses',description:'Complete five courses.',category:'Learning',metric:'finishedCourses',target:5,unit:'courses'},
 {id:'first-goal',title:'Daily Victory',description:'Achieve your first scheduled daily goal.',category:'Consistency',metric:'achievedDays',target:1,unit:'days'},
 {id:'seven-streak',title:'Consistency I',description:'Reach a streak of seven scheduled study days.',category:'Consistency',metric:'longestStreak',target:7,unit:'days'},
 {id:'thirty-streak',title:'Consistency II',description:'Reach a streak of 30 scheduled study days.',category:'Consistency',metric:'longestStreak',target:30,unit:'days'},
 {id:'ten-active',title:'Keep Showing Up',description:'Record activity on ten distinct days.',category:'Consistency',metric:'activeDays',target:10,unit:'days'},
 {id:'first-hour',title:'First Hour',description:'Record one hour of study.',category:'Study time',metric:'minutes',target:60,unit:'min'},
 {id:'ten-hours',title:'Ten Hours',description:'Record ten hours of study.',category:'Study time',metric:'minutes',target:600,unit:'min'},
 {id:'hundred-hours',title:'The First 100 Hours',description:'Record 100 hours of study.',category:'Study time',metric:'minutes',target:6000,unit:'min'},
 {id:'review-ten',title:'Revisit and Reinforce',description:'Record ten review sessions.',category:'Study time',metric:'reviewSessions',target:10,unit:'sessions'},
];
export function evaluateAchievements(metrics:AchievementMetrics){return definitions.map(d=>{const value=Math.max(0,metrics[d.metric]);return {...d,value,unlocked:value>=d.target,progress:Math.min(100,value/d.target*100)};});}
