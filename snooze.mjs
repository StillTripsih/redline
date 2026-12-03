export const SNOOZE_PRESETS=[2,3,5,10,15,20];
export function snoozeTotal(values){if(!Array.isArray(values)||!values.length||values.length>30||values.some(v=>!SNOOZE_PRESETS.includes(v)))throw Error('Выберите время переноса');const total=values.reduce((a,b)=>a+b,0);if(total>60)throw Error('Перенос — не больше 60 минут');return total}
