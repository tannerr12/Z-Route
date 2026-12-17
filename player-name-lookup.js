(function (root, factory) {
 if (typeof module === 'object' && module.exports) module.exports=factory();
 else root.ZRouteNameLookup=factory();
})(typeof globalThis==='object'?globalThis:this,function () {
'use strict';
const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('und',{granularity:'grapheme'}):null;
const invisible=/[\p{Default_Ignorable_Code_Point}\p{White_Space}\p{Cc}\u2800]/gu;
const isHidden=c=>/[\p{Default_Ignorable_Code_Point}\p{Cc}\u2800]/u.test(c);
const hasAN=s=>/[\p{L}\p{N}]/u.test(s);
function classify(n) {
 const visible=n.replace(invisible,'');
 if (!n) return ['Empty roster name'];
 if (!visible) return ['Invisible / blank-looking'];
 if (/^\p{M}+$/u.test(visible)) return ['Combining marks only'];
 const one=segmenter ? [...segmenter.segment(n)].filter(part=>part.segment.replace(invisible,'')).length===1 : [...visible].length===1;
 const tags=[];
 const normalized=visible.normalize('NFKC');
 if (!hasAN(normalized)) tags.push(one?'Single symbol / punctuation / emoji':'Symbols / punctuation / emoji only');
 else if (one && !/^[A-Za-z0-9]$/.test(visible)) tags.push('One non-ASCII visible character');
 if ([...n].some(c=>isHidden(c)&&!/^[\uFE0E\uFE0F]$/u.test(c)) && hasAN(visible)) tags.push('Hidden characters in visible name');
 if (/[\p{White_Space}]/u.test(n) && (n.trim()!==n || /[^\S\x20]/u.test(n) || / {2,}/.test(n))) tags.push('Unusual spacing');
 if (hasAN(normalized) && normalized!==visible.normalize('NFC') && !/^\p{Script=Hangul}+$/u.test(visible)) tags.push('Stylized / compatibility characters');
 if (hasAN(visible) && /(?=[^\x00-\x7f])[\p{S}\p{P}]/u.test(visible)) tags.push('Non-ASCII decorative symbols / punctuation');
 if (/\p{Script=Latin}/u.test(visible)&&/[\p{Script=Cyrillic}\p{Script=Greek}]/u.test(visible)) tags.push('Mixed Latin and Greek/Cyrillic');
 return tags;
}

function recordMatchesPlayer(event,p){
 return event&&(!event.server||String(event.server)===String(p.server))&&
  (!event.player_id||String(event.player_id)===p.id);
}
function recordedGuilds(p,history){
 const current=typeof p.guild==='string'?p.guild.trim():'';
 const key=s=>s.toLowerCase();
 const seen=new Set([key(current),'unknown']);
 const past=[];
 for(const e of [...history].reverse()){
  const tag=typeof e.alliance_tag==='string'?e.alliance_tag.trim():'';
  if(!tag||seen.has(key(tag)))continue;
  seen.add(key(tag));past.push(tag);
 }
 return {current:current||'Unknown',past};
}
function lookupRows(players,server){
 const rows=[];
 for(const p of players){
  if(!/^\d+$/.test(p.id)||(server!=null&&String(p.server)!==String(server)))continue;
  const history=(p.history||[]).filter(e=>recordMatchesPlayer(e,p));
  const renames=(p.renameHistory||[]).filter(e=>recordMatchesPlayer(e,p));
  const names=new Set([p.rawName,...renames.flatMap(e=>[e.old_name,e.new_name]),
   ...(p.knownNames||p.aliases||[]),...history.map(e=>e.username||undefined)]);
  const recordedNames=[...names].filter(n=>typeof n==='string').map(n=>({name:n,current:n===p.rawName,reasons:classify(n)}));
  const matches=recordedNames.filter(n=>n.reasons.length);
  if(matches.length)rows.push({player:p,matches,names:recordedNames,guilds:recordedGuilds(p,history)});
 }
 const rank=row=>{
  const match=row.matches[0];
  if(!match.current)return 3;
  const reason=match.reasons[0];
  if(reason==='Empty roster name'||reason==='Invisible / blank-looking')return 0;
  return /^(Single|Symbols|Combining|One non-ASCII)/.test(reason)?1:2;
 };
 return rows.sort((a,b)=>rank(a)-rank(b)||a.player.id.length-b.player.id.length||a.player.id.localeCompare(b.player.id));
}
function visibleName(name){
 return !name?'[Empty name]':!name.replace(invisible,'')?'[Blank-looking name]':name;
}
function matchesSearch(row,value){
 const q=value.trim().toLowerCase();
 return !q||row.player.id.includes(q)||[...row.names.map(n=>n.name),row.guilds.current,...row.guilds.past].some(n=>n.toLowerCase().includes(q));
}
return {classify,lookupRows,visibleName,matchesSearch};
});
