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

function lookupRows(players){
 const rows=[];
 for(const p of players){
  if(!/^\d+$/.test(p.id))continue;
  const names=new Set([p.rawName,...p.aliases,...p.renameHistory.flatMap(e=>[e.old_name,e.new_name])]);
  const matches=[...names].filter(n=>typeof n==='string').flatMap(n=>{
   const reasons=classify(n);
   return reasons.length?[{name:n,current:n===p.rawName,reasons}]:[];
  });
  if(matches.length)rows.push({player:p,matches});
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
 return !q||row.player.id.includes(q)||[row.player.rawName,...row.matches.map(m=>m.name)].some(n=>n.toLowerCase().includes(q));
}
return {classify,lookupRows,visibleName,matchesSearch};
});
