import {copySample} from './sample.js';
import {configured,connect} from './backend.js';
const $=id=>document.getElementById(id);
const render=(data)=>{
 const p=data.profile||{}, el=$('resumeContent');el.replaceChildren();
 const add=(parent,tag,value,cls)=>{if(!value)return;const n=document.createElement(tag);n.textContent=value;if(cls)n.className=cls;parent.append(n);return n};
 const section=title=>{const n=document.createElement('section');add(n,'h2',title);el.append(n);return n};
 document.title=(p.name||'Student')+' — Resume';
 add(el,'h1',p.name||'Student');add(el,'p',p.role,'subtitle');add(el,'p',[p.location,p.email,p.phone].filter(Boolean).join('  |  '),'contactline');
 if(p.about)add(section('Profile'),'p',p.about);
 const rows=(label,items,type)=>{if(!Array.isArray(items)||!items.length)return;const n=section(label);for(const item of items){const article=document.createElement('article');add(article,'h3',item.title);add(article,'p',type==='projects'?item.category:[item.organization||item.issuer,item.period||item.date].filter(Boolean).join(' | '),'meta');add(article,'p',item.description);if(item.stack)add(article,'p',item.stack,'meta');n.append(article)}};
 rows('Education',data.education,'education');rows('Hackathon projects',data.projects,'projects');rows('Internships & training',data.experience,'experience');rows('Certifications',data.certificates,'certificates');
 if(Array.isArray(data.skills)&&data.skills.length)add(section('Technical skills'),'p',data.skills.join(' • '));
 for(const [key,label] of [['learning','Currently learning'],['strengths','Strengths'],['activities','Extra-curricular activities'],['languages','Languages'],['interests','Interests']])if(p[key])add(section(label),'p',p[key]);
};
let initial;try{initial=JSON.parse(localStorage.getItem('skit-riyaskhan-v2'))}catch{}
render(configured?copySample():initial||copySample());
if(configured){try{const api=await connect();api.watch(data=>{if(data)render(data);$('resumeStatus').textContent=data?'':'Using initial student profile; no published document yet.'},()=>{$('resumeStatus').textContent='Live resume unavailable; showing initial student profile.'})}catch{$('resumeStatus').textContent='Live resume unavailable; showing initial student profile.'}}
else{$('resumeStatus').textContent='Local preview — print or save as PDF.'}
