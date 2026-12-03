export const EXERCISE_SOURCE={url:'https://www.youtube.com/watch?v=1RdC41eR5hU',author:'Ivan Krasavin'};
export const OFFICE_DESCRIPTION='Работа за компьютером: каждый час пять минут для спины, плеч и шеи.';
export const VIDEO_EXERCISES=[
{id:'rotate',title:'Разведение предплечий',at:48,seconds:60,instruction:'Локти согнуты рядом с корпусом, ладони вверх. Разведите предплечья наружу и верните обратно.'},
{id:'open',title:'Раскрытие согнутых рук',at:95,seconds:60,instruction:'Поднимите согнутые руки перед собой, предплечья вертикально. Разведите локти в стороны и верните руки перед лицом.'},
{id:'reach',title:'Раскрытие рук в стороны',at:134,seconds:60,instruction:'Из положения рук перед лицом разведите руки в стороны и разверните ладони вверх. Движение головы сверяйте с демонстрацией.'},
{id:'twist',title:'Развороты ладоней и головы',at:181,seconds:60,instruction:'Руки в стороны. Поочерёдно разворачивайте ладони вверх и вниз, сопровождая движение поворотом головы, как в видео.'},
{id:'neck',title:'Наклоны головы с руками за спиной',at:232,seconds:60,instruction:'Заведите руки за спину, удерживайте предплечье другой рукой. Плавно наклоните голову к плечу, затем смените сторону.'},
{id:'circles',title:'Круги локтями',at:319,seconds:0,bonus:true,instruction:'Пальцы возле плеч. Выполните круговое движение локтями, как показано в демонстрации.'},
{id:'raise',title:'Подъём и опускание рук',at:347,seconds:0,bonus:true,instruction:'Поднимите руки над головой. Опускайте их через положение согнутых локтей по сторонам, затем верните вверх.'}
];
export const OFFICE_STEPS=VIDEO_EXERCISES.filter(step=>!step.bonus);
export const OFFICE_SECONDS=OFFICE_STEPS.reduce((sum,step)=>sum+step.seconds,0);
export function officeIds(ids){const valid=new Set(VIDEO_EXERCISES.map(e=>e.id));const selected=Array.isArray(ids)?[...new Set(ids)].filter(id=>valid.has(id)):[];return selected.length?selected:OFFICE_STEPS.map(e=>e.id)}
export function officeSteps(ids){return officeIds(ids).map(id=>({...VIDEO_EXERCISES.find(e=>e.id===id),seconds:60}))}
export const officeDuration=ids=>officeSteps(ids).reduce((n,e)=>n+e.seconds,0);
export function officeStep(elapsedSeconds,ids){const steps=officeSteps(ids);let offset=0;for(let i=0;i<steps.length;i++){const step=steps[i];if(elapsedSeconds<offset+step.seconds)return {...step,index:i,remaining:Math.max(0,Math.ceil(offset+step.seconds-elapsedSeconds))};offset+=step.seconds}return {...steps.at(-1),index:steps.length-1,remaining:0}}
const poses={
rotate:[{arms:'M83 78L80 110L105 110M117 78L120 110L95 110',hands:'M100 106l6 4-6 4'},{arms:'M83 78L80 110L48 110M117 78L120 110L152 110',hands:'M46 106l-3 4 8 2M154 106l3 4-8 2'}],
open:[{arms:'M83 78L90 103L90 32M117 78L110 103L110 32',hands:'M86 32h8M106 32h8'},{arms:'M83 78L57 88L57 48M117 78L143 88L143 48',hands:'M53 48h8M139 48h8'}],
reach:[{arms:'M83 78L77 101L90 51M117 78L123 101L110 51'},{arms:'M83 78L39 78L19 78M117 78L161 78L181 78',hands:'M16 74l-4 4 10 3M184 74l4 4-10 3',head: -8}],
twist:[{arms:'M83 78L39 78L19 78M117 78L161 78L181 78',hands:'M16 74l-4 4 10 3M177 81l8-4-4-3',head:-18,nose:-1},{arms:'M83 78L39 78L19 78M117 78L161 78L181 78',hands:'M15 81l8-4-4-3M184 74l4 4-10 3',head:18,nose:1}],
neck:[{arms:'M83 78L75 119L111 139M117 78L125 119L92 139',behind:true,head:-20},{arms:'M83 78L75 119L111 139M117 78L125 119L92 139',behind:true,head:20}],
circles:[{arms:'M83 78L53 91L80 67M117 78L147 91L120 67'},{arms:'M83 78L70 40L92 67M117 78L130 40L108 67'}],
raise:[{arms:'M83 78L67 43L58 13M117 78L133 43L142 13'},{arms:'M83 78L52 91L52 51M117 78L148 91L148 51'}]
};
function figure(p,x){const body='<path d="M100 65v78M83 78h34M100 143l-17 62M100 143l17 62M76 207h14M110 207h14"/>';const arms='<path class="exercise-limbs" d="'+p.arms+'"/>'+(p.hands?'<path d="'+p.hands+'"/>':'');return '<g transform="translate('+x+' 0)">'+(p.behind?'<g opacity=".55" stroke-dasharray="4 3">'+arms+'</g>':'')+body+'<g transform="rotate('+(p.head||0)+' 100 65)"><ellipse cx="100" cy="43" rx="14" ry="18"/><path d="M94 40h1M105 40h1M100 44v5"/><path d="M100 60v5"/>'+(p.nose?'<path d="M'+(100+p.nose*12)+' 40l'+(p.nose*8)+' 4 '+(-p.nose*8)+' 3"/>':'')+'</g>'+(!p.behind?arms:'')+'</g>'}
export function exerciseSvg(id){const key=poses[id]?id:({chest:'open',back:'reach',walk:'raise'}[id]||'rotate'),step=VIDEO_EXERCISES.find(s=>s.id===key);return '<svg class="exercise-picture video-exercise-picture" viewBox="0 0 440 235" role="img" aria-label="'+step.title+'"><title>'+step.title+'</title><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+figure(poses[key][0],8)+figure(poses[key][1],232)+'<path class="exercise-arrow" d="M203 110h30m-8-6 8 6-8 6"/></g><g fill="currentColor" font-family="system-ui" font-size="12"><text x="108" y="230" text-anchor="middle">1</text><text x="332" y="230" text-anchor="middle">2</text></g></svg>'}
