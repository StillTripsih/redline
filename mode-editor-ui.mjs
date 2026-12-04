import {refIcon} from './reference-home.mjs?v=6.21.1';
export function polishModeEditor(detail){
 detail.classList.add('minimal-mode-editor');const fields=[...detail.querySelectorAll('.connection-field')];
 const title=fields.find(f=>f.querySelector('input[type=text]')),about=fields.find(f=>f.querySelector('textarea'));
 if(title){title.classList.add('mode-name-field');title.querySelector('span').hidden=true;title.querySelector('input').setAttribute('aria-label','Название режима')}
 if(about){about.classList.add('mode-about-field');about.querySelector('span').hidden=true;const voice=detail.querySelector('.voice-description');if(voice){voice.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M6 10v2a6 6 0 0 0 12 0v-2M12 18v4M8 22h8"/></svg>';about.append(voice)}}
 const check=fields.find(f=>f.querySelector('input[type=checkbox]'));if(check)check.hidden=true;
 const header=document.querySelector('#mode-detail-page>header');const save=detail.querySelector('.primary-action');if(save){save.classList.add('mode-header-save');header.querySelector('.mode-header-save')?.remove();header.append(save)}
 const remove=[...detail.querySelectorAll('.danger-action')].at(-1);if(remove){remove.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/></svg>';remove.setAttribute('aria-label','Удалить режим');remove.classList.add('mode-delete')}
}
