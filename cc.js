/* Einwilligungs-Banner: speichert nur die Auswahl (technisch notwendig). Externe Inhalte erst nach Zustimmung. */
{
const KEY='dc-consent-v1';
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}};
const write=v=>{try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}};
const box=document.getElementById('cc');
const maps=document.getElementById('ccMaps');
function apply(c){document.dispatchEvent(new CustomEvent('consent',{detail:c||{maps:false}}))}
function open(){const c=read();if(maps)maps.checked=!!(c&&c.maps);box.hidden=false}
function save(c){write({...c,at:new Date().toISOString()});box.hidden=true;apply(c)}
if(box){
document.getElementById('ccAll').onclick=()=>save({maps:true});
document.getElementById('ccNone').onclick=()=>save({maps:false});
document.getElementById('ccSave').onclick=()=>save({maps:!!maps.checked});
document.querySelectorAll('[data-cc-open]').forEach(b=>b.addEventListener('click',open));
const c=read();if(!c)box.hidden=false;else apply(c);
}
window.dcConsent={read,open,save};
}
