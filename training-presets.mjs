import {modeTemplate,validateModes} from './routines.mjs?v=6.21.0';
export const LIFESTYLE_PRESETS=[
 ['desk','Работа за компьютером','Спина, плечи и шея: единый комплекс движений для перерыва в сидячей работе.','work','work'],
 ['neck','Шея и плечи','Мягкая разминка шеи и плеч. Можно выбрать движения и время.','work','work'],
 ['walking','Ходьба','Короткие прогулки и смена положения в течение дня.','custom','work'],
 ['water','Вода','Напоминания о воде в удобные промежутки дня.','refresh','day'],
 ['medicine','Лекарства','Только назначенное вами время приёма. AI не меняет назначения.','medicine','day']
];
export function lifestyleMode(state,key){const p=LIFESTYLE_PRESETS.find(p=>p[0]===key);if(!p)throw Error('Неизвестная разминка');const [id,name,about,kind,scope]=p;const old=state.routineModes?.find(m=>m.trainingPreset===id||id==='desk'&&m.officeRoutine);const mode={...modeTemplate(kind,'lifestyle-'+id),...old,name:old?.name||name,about:old?.about||about,scope:old?.scope||scope,trainingPreset:id,enabled:old?.enabled??false,configured:true,days:old?.days||[...(state.workDays||[1,2,3,4,5])]};
 if(id==='neck')Object.assign(mode,{officeRoutine:true,exerciseIds:['neck','circles'],durationSeconds:120});
 if(id==='walking')Object.assign(mode,{dailyCount:3,durationSeconds:300});
 if(id==='medicine'&&!old)Object.assign(mode,{configured:false,time:'',placement:'fixed'});
 validateModes([mode]);return mode;
}
export function mountLifestylePresets(api,box,openMode,selection){box.replaceChildren();const list=document.createElement('div');list.className='training-template-list';
 for(const [key,name,about]of LIFESTYLE_PRESETS){const card=document.createElement('article');card.className='training-template';const title=document.createElement('h2'),text=document.createElement('p'),configure=document.createElement('button');title.textContent=name;text.textContent=about;configure.textContent='Настроить';configure.onclick=()=>{try{const state=api.get(),mode=lifestyleMode(state,key),modes=[...(state.routineModes||[]).filter(m=>m.id!==mode.id),mode];validateModes(modes);if(api.put({...state,routineModes:modes}))openMode(mode.id)}catch(e){text.textContent=e.message}};card.append(title,text,configure);if(key==='desk'){const details=document.createElement('details'),summary=document.createElement('summary');summary.textContent='Движения комплекса';details.append(summary,selection);card.append(details)}list.append(card)}
 const own=document.createElement('button');own.className='add-mode-inline';own.textContent='＋ Своя разминка';own.onclick=()=>{const state=api.get(),mode={...modeTemplate('custom','custom-'+crypto.randomUUID()),enabled:false,configured:false,scope:'free',days:[...(state.workDays||[1,2,3,4,5])]};if(api.put({...state,routineModes:[...(state.routineModes||[]),mode]}))openMode(mode.id)};box.append(list,own)}
export function progressiveSessions(state,mode){if(!mode.sessions?.length||!mode.progression?.increment)return mode.sessions;const p=mode.progression,byDay=new Map();for(const e of state.history||[]){if(!e.completed||e.modeId!==mode.id||e.end<p.startedAt)continue;const key=new Date(e.end).toLocaleDateString('en-CA');if(!byDay.has(key))byDay.set(key,new Set());byDay.get(key).add(e.routineKey||e.start)}const days=[...byDay.values()].filter(v=>v.size>=mode.sessions.length).length,base=mode.targetReps||mode.sessions.reduce((n,s)=>n+s.reps,0),total=Math.min(p.ceiling,base+Math.floor(days/p.afterDays)*p.increment);return mode.sessions.map((s,i)=>({...s,reps:Math.floor(total/mode.sessions.length)+(i<total%mode.sessions.length?1:0)}))}
