'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {classify,lookupRows,visibleName,matchesSearch}=require('./player-name-lookup');
const base=(id,rawName,aliases=[],renameHistory=[])=>({id,rawName,aliases,renameHistory});

test('detects blank-looking, one visible grapheme, and multi-symbol names',()=>{
 assert.deepEqual(classify(''),['Empty roster name']);
 assert.deepEqual(classify('\u2800\u3164\u200b '),['Invisible / blank-looking']);
 assert.deepEqual(classify('👩‍🚀'),['Single symbol / punctuation / emoji']);
 assert.deepEqual(classify('☆!!'),['Symbols / punctuation / emoji only']);
 assert.deepEqual(classify('\u0301'),['Combining marks only']);
 assert.deepEqual(classify('界'),['One non-ASCII visible character']);
 assert.equal(visibleName('\u2800\u3164'),'[Blank-looking name]');
});

test('flags hidden, compatibility and mixed-script names without treating scripts as inherently hard to type',()=>{
 assert.ok(classify('Saspickelus\u2800I').includes('Hidden characters in visible name'));
 assert.ok(classify('Mаp').includes('Mixed Latin and Greek/Cyrillic'));
 assert.ok(classify('𝕸olly').includes('Stylized / compatibility characters'));
 for(const name of ['Molly 9','Élodie','東京','안녕하세요','M','7'])assert.deepEqual(classify(name),[]);
});

test('one row per valid player in a roster, with deduplicated past names and blank names first',()=>{
 const rows=lookupRows([
  base('137160654970','Ordinary Name',['☆','☆'],[{old_name:'☆',new_name:'Ordinary Name'}]),
  base('139000000001','👩‍🚀'),base('137591152765','\u2800\u3164'),
  base('bad','☆'),base('139000000003','Ordinary'),base('140000000005','Ordinary 2',[],[{old_name:'',new_name:'Ordinary 2'}])
 ]);
 assert.deepEqual(rows.map(r=>r.player.id),['137591152765','139000000001','137160654970','140000000005']);
 assert.deepEqual(rows[2].matches.map(m=>[m.name,m.current]),[['☆',false]]);
 assert.deepEqual(rows[3].matches.map(m=>[m.name,m.current]),[['',false]]);
 assert.equal(matchesSearch(rows[2],' 654970 '),true);
 assert.equal(matchesSearch(rows[2],'ordinary name'),true);
 assert.equal(matchesSearch(rows[2],'137591152765'),false);
});

test('new roster data is classified on each load with no frozen ID list',()=>{
 const id='139123456789';
 assert.deepEqual(lookupRows([base(id,'Example')]),[]);
 assert.equal(lookupRows([base(id,'🎈')])[0].player.id,id);
 assert.equal(lookupRows([base(id,'Example',['🎈'])])[0].matches[0].current,false);
});

test('shows all recorded names and other guilds for qualifying IDs on the selected server only',()=>{
 const p={...base('137591152765','\u2800',['ftht72'],[
  {server:'125',player_id:'137591152765',old_name:'Before',new_name:'ftht72'},
  {server:'124',player_id:'137591152765',old_name:'OtherServer',new_name:'☆'},
  {server:'125',player_id:'8',old_name:'OtherPlayer',new_name:'★'}
 ]),server:'125',guild:'D3AD',history:[
  {username:'FirstName',alliance_tag:'FirstGuild'},
  {username:'ftht72',alliance_tag:'FirstGuild'},
  {username:'ftht72',alliance_tag:'MiddleGuild'},
  {username:'\u2800',alliance_tag:'d3ad'},
  {username:'',alliance_tag:''},
  {server:'124',username:'Foreign',alliance_tag:'Away'}
 ]};
 const rows=lookupRows([p,{...p,server:'124'}, {...base('7','EasyName'),server:'125',guild:'FirstGuild'}],'125');
 assert.equal(rows.length,1);
 assert.deepEqual(rows[0].names.map(n=>n.name),['\u2800','Before','ftht72','FirstName']);
 assert.deepEqual(rows[0].guilds,{current:'D3AD',past:['MiddleGuild','FirstGuild']});
 assert.ok(matchesSearch(rows[0],'FirstName'));
 assert.ok(matchesSearch(rows[0],'FirstGuild'));
 assert.ok(!matchesSearch(rows[0],'OtherServer'));
 assert.ok(!matchesSearch(rows[0],'Away'));
});

test('history snapshots can identify a past hard-to-type name even without an alias or rename entry',()=>{
 const rows=lookupRows([{...base('1','EasyName'),guild:'Unknown',history:[{username:'☆',alliance_tag:'Old'}]}]);
 assert.deepEqual(rows[0].matches.map(m=>[m.name,m.current]),[['☆',false]]);
 assert.deepEqual(rows[0].guilds,{current:'Unknown',past:['Old']});
});
