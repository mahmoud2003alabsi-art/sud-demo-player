const gc = '(function(){"use strict";class O{bytes;view;offset;constructor(s,t=0){this.bytes=s,this.view=new DataView(s.buffer,s.byteOffset,s.byteLength),this.offset=t}get length(){return this.bytes.length}get remaining(){return this.bytes.length-this.offset}get eof(){return this.offset>=this.bytes.length}seek(s){return this.offset=s,this}skip(s){return this.offset+=s,this}u8(){return this.view.getUint8(this.offset++)}i8(){return this.view.getInt8(this.offset++)}u16(){const s=this.view.getUint16(this.offset,!0);return this.offset+=2,s}i16(){const s=this.view.getInt16(this.offset,!0);return this.offset+=2,s}u32(){const s=this.view.getUint32(this.offset,!0);return this.offset+=4,s}i32(){const s=this.view.getInt32(this.offset,!0);return this.offset+=4,s}f32(){const s=this.view.getFloat32(this.offset,!0);return this.offset+=4,s}vec3(){return[this.f32(),this.f32(),this.f32()]}str(){let s="";for(;this.offset<this.bytes.length;){const t=this.bytes[this.offset++];if(t===0)break;s+=String.fromCharCode(t)}return s}strFixed(s){const t=this.offset;let n="";for(let o=0;o<s;o++){const i=this.bytes[t+o];if(i===0)break;n+=String.fromCharCode(i)}return this.offset=t+s,n}slice(s){const t=this.bytes.subarray(this.offset,this.offset+s);return this.offset+=s,t}}const p={NetMsgStart:0,NetMsg:1,DemoStart:2,ConsoleCommand:3,ClientData:4,NextSection:5,Event:6,WeaponAnim:7,Sound:8,DemoBuffer:9},b=464;function Z(e){const s=new O(e),t=s.strFixed(8);if(t!=="HLDEMO")throw new Error(`Not a GoldSrc demo: magic is "${t}", expected "HLDEMO"`);const n={magic:t,demoProtocol:s.i32(),netProtocol:s.i32(),mapName:s.strFixed(260),gameDir:s.strFixed(260),mapCrc:s.i32(),directoryOffset:s.i32()};if(n.demoProtocol!==5)throw new Error(`Unsupported demo protocol ${n.demoProtocol} (only 5 is supported)`);return n}function Q(e,s){const t=new O(e,s.directoryOffset),n=t.i32();if(n<0||n>1024)throw new Error(`Demo directory is corrupt (claims ${n} entries)`);const o=[];for(let i=0;i<n;i++)o.push({type:t.i32(),description:t.strFixed(64),flags:t.i32(),cdTrack:t.i32(),trackTime:t.f32(),frameCount:t.i32(),offset:t.i32(),length:t.i32()});return o}function j(e,s){e.seek(s);const t=e.u8(),n=e.f32(),o=e.i32();return{type:t,time:n,frame:o,bodyOffset:e.offset}}function q(e,s){const t=s.bodyOffset;switch(s.type){case p.NetMsgStart:case p.NetMsg:{const n=e.seek(t+b).i32();return t+b+4+n}case p.DemoStart:return t;case p.ConsoleCommand:return t+64;case p.ClientData:return t+32;case p.NextSection:return-1;case p.Event:return t+84;case p.WeaponAnim:return t+8;case p.Sound:{const n=e.seek(t+4).i32();return t+8+n+16}case p.DemoBuffer:{const n=e.seek(t).i32();return t+4+n}default:throw new Error(`Unknown demo frame type ${s.type} at offset ${s.bodyOffset-9}`)}}function J(e,s){const t=s.bodyOffset+b,n=e.seek(t).i32();return e.slice(n)}const A={FLOAT:4,INTEGER:8,ANGLE:16,STRING:128,SIGNED:1<<31},ee=[{name:"flags",bits:32,divisor:1,flags:A.INTEGER},{name:"name",bits:8,divisor:1,flags:A.STRING},{name:"offset",bits:16,divisor:1,flags:A.INTEGER},{name:"size",bits:8,divisor:1,flags:A.INTEGER},{name:"bits",bits:8,divisor:1,flags:A.INTEGER},{name:"divisor",bits:32,divisor:4e3,flags:A.FLOAT},{name:"preMultiplier",bits:32,divisor:4e3,flags:A.FLOAT}];function te(){return{delta_description_t:ee.slice()}}function y(e,s){const t={},n=e.read(3),o=[];for(let i=0;i<n;i++)o.push(e.read(8));for(let i=0;i<n;i++)for(let f=0;f<8;f++){const l=i*8+f;if(l>=s.length)return t;if((o[i]&1<<f)===0)continue;const h=s[l];t[h.name]=se(e,h)}return t}function se(e,s){const{flags:t,bits:n,divisor:o}=s;if(t&A.STRING)return e.readString();if(t&A.ANGLE)return e.read(n)*(360/(1<<n));if(t&A.SIGNED){const i=e.read(1),f=e.read(n-1);return(i?-f:f)/o}return e.read(n)/o}function ne(e,s,t,n){const o=[];for(let i=0;i<n;i++){const f=y(e,s.delta_description_t);o.push({name:String(f.name??""),bits:Number(f.bits??0),divisor:Number(f.divisor)||1,flags:Number(f.flags??0)})}return s[t]=o,o}class w{bytes;index;constructor(s,t=0){this.bytes=s,this.index=t*8}get bitsLeft(){return this.bytes.length*8-this.index}read(s){if(s===0)return 0;if(s>this.bitsLeft)throw new RangeError(`BitReader overrun: wanted ${s} bits, ${this.bitsLeft} left`);let t=0,n=0,o=this.index;for(;n<s;){const i=o&7,f=Math.min(s-n,8-i),l=this.bytes[o>>3]>>i&(1<<f)-1;t|=l<<n,o+=f,n+=f}return this.index=o,t>>>0}readSigned(s){const t=this.read(s);return s!==32&&t&1<<s-1?t|-1^(1<<s)-1:t|0}peek(s){const t=this.index,n=this.read(s);return this.index=t,n}skip(s){this.index+=s}readString(){let s="";for(;!(this.bitsLeft<8);){const t=this.read(8);if(t===0)break;s+=String.fromCharCode(t)}return s}readCoord(){const s=this.read(1),t=this.read(1);if(!s&&!t)return 0;const n=this.read(1),o=s?this.read(12):0,i=t?this.read(3):0,f=o+i/32;return n?-f:f}byteAlignedEnd(){return Math.ceil(this.index/8)}}const c={BAD:0,NOP:1,DISCONNECT:2,EVENT:3,VERSION:4,SETVIEW:5,SOUND:6,TIME:7,PRINT:8,STUFFTEXT:9,SETANGLE:10,SERVERINFO:11,LIGHTSTYLE:12,UPDATEUSERINFO:13,DELTADESCRIPTION:14,CLIENTDATA:15,STOPSOUND:16,PINGS:17,PARTICLE:18,DAMAGE:19,SPAWNSTATIC:20,EVENT_RELIABLE:21,SPAWNBASELINE:22,TEMPENTITY:23,SETPAUSE:24,SIGNONNUM:25,CENTERPRINT:26,KILLEDMONSTER:27,FOUNDSECRET:28,SPAWNSTATICSOUND:29,INTERMISSION:30,FINALE:31,CDTRACK:32,RESTORE:33,CUTSCENE:34,WEAPONANIM:35,DECALNAME:36,ROOMTYPE:37,ADDANGLE:38,NEWUSERMSG:39,PACKETENTITIES:40,DELTAPACKETENTITIES:41,CHOKE:42,RESOURCELIST:43,NEWMOVEVARS:44,RESOURCEREQUEST:45,CUSTOMIZATION:46,CROSSHAIRANGLE:47,SOUNDFADE:48,FILETXFERFAILED:49,HLTV:50,DIRECTOR:51,VOICEINIT:52,VOICEDATA:53,SENDEXTRAINFO:54,TIMESCALE:55,RESOURCELOCATION:56,SENDCVARVALUE:57,SENDCVARVALUE2:58},ie=0,oe=2,ae=5,re=1,ce=2,fe=4,ue=8,de=16,le=32;function Ee(e,s,t){const n=new O(e);for(;n.remaining>0;){const o=n.offset,i=n.u8();i>c.SENDCVARVALUE2?me(n,i,s,t):he(n,i,s,t),t.onMessage?.(i,o,n.offset)}}function me(e,s,t,n){const o=t.userMessages.get(s),i=o&&o.size>-1?o.size:e.u8(),f=e.slice(i);o&&n.onUserMessage?.(o,f)}function he(e,s,t,n){switch(s){case c.BAD:throw new Error("svc_bad encountered — network stream is desynchronised");case c.NOP:return;case c.DISCONNECT:e.str();return;case c.EVENT:Te(e,t,n);return;case c.VERSION:e.u32();return;case c.SETVIEW:e.i16();return;case c.SOUND:ge(e,n);return;case c.TIME:{const o=e.f32();n.onTime?.(o);return}case c.PRINT:{const o=e.str();n.onPrint?.(o);return}case c.STUFFTEXT:e.str();return;case c.SETANGLE:e.skip(6);return;case c.SERVERINFO:pe(e,t,n);return;case c.LIGHTSTYLE:e.u8(),e.str();return;case c.UPDATEUSERINFO:{const o=e.u8();e.u32();const i=e.str();e.skip(16),n.onUserInfo?.(o,i);return}case c.DELTADESCRIPTION:{const o=e.str(),i=e.u16(),f=new w(e.bytes,e.offset);ne(f,t.deltas,o,i),e.seek(f.byteAlignedEnd());return}case c.CLIENTDATA:t.hltv||Ne(e,t);return;case c.STOPSOUND:e.skip(2);return;case c.PINGS:Ie(e);return;case c.PARTICLE:e.skip(11);return;case c.DAMAGE:return;case c.SPAWNSTATIC:Ae(e);return;case c.EVENT_RELIABLE:Se(e,t);return;case c.SPAWNBASELINE:ve(e,t,n);return;case c.TEMPENTITY:Oe(e);return;case c.SETPAUSE:e.skip(1);return;case c.SIGNONNUM:e.skip(1);return;case c.CENTERPRINT:e.str();return;case c.KILLEDMONSTER:case c.FOUNDSECRET:case c.INTERMISSION:return;case c.SPAWNSTATICSOUND:e.skip(14);return;case c.FINALE:case c.CUTSCENE:e.str();return;case c.CDTRACK:e.skip(2);return;case c.RESTORE:{e.str();const o=e.u8();for(let i=0;i<o;i++)e.str();return}case c.WEAPONANIM:e.skip(2);return;case c.DECALNAME:e.u8(),e.str();return;case c.ROOMTYPE:e.skip(2);return;case c.ADDANGLE:e.skip(2);return;case c.NEWUSERMSG:{const o={index:e.u8(),size:e.i8(),name:e.strFixed(16)};t.userMessages.set(o.index,o);return}case c.PACKETENTITIES:{const o=V(e,t,!1);n.onPacketEntities?.(o,!1);return}case c.DELTAPACKETENTITIES:{const o=V(e,t,!0);n.onPacketEntities?.(o,!0);return}case c.CHOKE:return;case c.RESOURCELIST:we(e,n);return;case c.NEWMOVEVARS:e.skip(97),e.str();return;case c.RESOURCEREQUEST:e.skip(8);return;case c.CUSTOMIZATION:{e.skip(2),e.str(),e.skip(6),e.u8()&4&&e.skip(16);return}case c.CROSSHAIRANGLE:e.skip(2);return;case c.SOUNDFADE:e.skip(4);return;case c.FILETXFERFAILED:e.str();return;case c.HLTV:t.hltv=!0,e.skip(1);return;case c.DIRECTOR:{const o=e.u8(),i=e.slice(o);n.onDirector?.(i);return}case c.VOICEINIT:e.str(),e.skip(1);return;case c.VOICEDATA:{e.u8();const o=e.u16();e.skip(o);return}case c.SENDEXTRAINFO:e.str(),e.skip(1);return;case c.TIMESCALE:e.skip(4);return;case c.RESOURCELOCATION:e.str();return;case c.SENDCVARVALUE:e.str();return;case c.SENDCVARVALUE2:e.skip(4),e.str();return;default:throw new Error(`Unhandled svc message ${s}`)}}function pe(e,s,t){e.i32(),e.i32(),e.i32(),e.skip(16);const n=e.u8();e.u8(),e.u8(),e.str();const o=e.str(),i=e.str();e.str(),e.skip(1),s.maxPlayers=n,t.onServerInfo?.({maxPlayers:n,mapFileName:i,hostName:o})}function ge(e,s){const t=new w(e.bytes,e.offset),n=t.read(9),o=n&re?t.read(8)/255:1;n&ce&&t.skip(8),t.skip(3);const i=t.read(11),f=t.read(n&fe?16:8),l=[t.read(1),t.read(1),t.read(1)],h=l.map(k=>k?t.readCoord():0),N=l.some(Boolean)?[h[0],h[1],h[2]]:null,I=n&ue?t.read(8):100;e.seek(t.byteAlignedEnd()),n&le||s.onSound?.({index:f,sentence:(n&de)!==0,entity:i,origin:N,volume:o,pitch:I})}function Te(e,s,t){const n=new w(e.bytes,e.offset),o=n.read(5);for(let i=0;i<o;i++){const f=n.read(10);let l=null,h=-1;n.read(1)&&(h=n.read(11),n.read(1)&&(l=y(n,s.deltas.event_t)));const N=n.read(1)?n.read(16)/100:0,I=R=>typeof l?.[R]=="number"?l[R]:0,k=l!==null&&("origin[0]"in l||"origin[1]"in l||"origin[2]"in l);t.onEvent?.({index:f,entity:I("entindex"),packetIndex:h,origin:k?[I("origin[0]"),I("origin[1]"),I("origin[2]")]:null,delay:N})}e.seek(n.byteAlignedEnd())}function Se(e,s){const t=new w(e.bytes,e.offset);t.skip(10),y(t,s.deltas.event_t),t.read(1)&&t.skip(16),e.seek(t.byteAlignedEnd())}function Ne(e,s){const t=new w(e.bytes,e.offset);for(t.read(1)&&t.skip(8),y(t,s.deltas.clientdata_t);t.read(1);)t.skip(6),y(t,s.deltas.weapon_data_t);e.seek(t.byteAlignedEnd())}function Ie(e){const s=new w(e.bytes,e.offset);for(;s.read(1);)s.skip(24);e.seek(s.byteAlignedEnd())}function Ae(e){e.skip(7),e.skip(9),e.i8()&&e.skip(5)}function we(e,s){const t=new w(e.bytes,e.offset),n=t.read(12);for(let o=0;o<n;o++){const i=t.read(4),f=t.readString(),l=t.read(12);t.skip(24),t.read(3)&4&&t.skip(128),t.read(1)&&t.skip(256),s.onResource?.(i,l,f)}if(t.read(1))for(;t.read(1);)t.skip(t.read(1)?5:10);e.seek(t.byteAlignedEnd())}function G(e,s,t){return s>0&&s<=e.maxPlayers?"entity_state_player_t":t?"custom_entity_state_t":"entity_state_t"}function ve(e,s,t){const n=new w(e.bytes,e.offset),o=[];for(;;){const l=n.read(11);if(l===2047)break;const N=n.read(2)&1?G(s,l,!1):"custom_entity_state_t";o.push({entityIndex:l,removed:!1,values:y(n,s.deltas[N])})}if(n.read(5)!==31)throw new Error("Corrupt svc_spawnbaseline footer");const f=n.read(6);for(let l=0;l<f;l++)y(n,s.deltas.entity_state_t);e.seek(n.byteAlignedEnd()),t.onBaseline?.(o)}function V(e,s,t){const n=new w(e.bytes,e.offset);n.skip(16),t&&n.skip(8);const o=[];let i=0;for(;;){if(n.bitsLeft<16||n.peek(16)===0){n.skip(16);break}let f=!1;if(t?(f=n.read(1)!==0,n.read(1)?i=n.read(11):i+=n.read(6)):n.read(1)?i++:n.read(1)?i=n.read(11):i+=n.read(6),f){o.push({entityIndex:i,removed:!0,values:{}});continue}const l=n.read(1)!==0;!t&&n.read(1)&&n.skip(6);const h=G(s,i,l);o.push({entityIndex:i,removed:!1,values:y(n,s.deltas[h])})}return e.seek(n.byteAlignedEnd()),o}const ye={0:24,1:20,2:6,3:11,4:6,5:10,6:12,7:17,8:16,9:6,10:6,11:6,12:8,14:9,15:19,17:10,18:16,19:24,20:24,21:24,22:10,23:11,24:16,25:19,27:12,28:16,30:17,31:17,99:2,100:10,101:14,102:12,103:14,104:9,105:5,106:17,107:13,108:24,109:9,110:17,111:7,112:10,113:19,114:19,115:12,116:7,117:7,118:9,119:16,120:18,121:5,122:10,123:9,124:7,125:1,126:18,127:15},ke=13,Re=29;function Oe(e){const s=e.u8();if(s===ke){e.skip(8),e.i16()&&e.skip(2);return}if(s===Re){e.skip(5);const n=e.i8();e.skip(8),e.skip(6),n&&e.skip(2),e.str();return}const t=ye[s];if(t===void 0)throw new Error(`Unknown temp entity type ${s}`);e.skip(t)}const Ce={ak47:["ak47-1.wav","ak47-2.wav"],aug:["aug-1.wav"],awp:["awp1.wav"],deagle:["deagle-1.wav","deagle-2.wav"],elite_left:["elite_fire.wav"],elite_right:["elite_fire.wav"],famas:["famas-1.wav","famas-2.wav"],fiveseven:["fiveseven-1.wav"],g3sg1:["g3sg1-1.wav"],galil:["galil-1.wav","galil-2.wav"],glock18:["glock18-1.wav","glock18-2.wav"],m249:["m249-1.wav","m249-2.wav"],m3:["m3-1.wav"],m4a1:["m4a1_unsil-1.wav","m4a1_unsil-2.wav"],mac10:["mac10-1.wav"],mp5n:["mp5-1.wav","mp5-2.wav"],p228:["p228-1.wav"],p90:["p90-1.wav"],scout:["scout_fire-1.wav"],sg550:["sg550-1.wav"],sg552:["sg552-1.wav","sg552-2.wav"],tmp:["tmp-1.wav","tmp-2.wav"],ump45:["ump45-1.wav"],usp:["usp1.wav"],xm1014:["xm1014-1.wav"]},De=new Set(["createsmoke"]);function _e(e,s){const t=e.replace(/^events\\//,"").replace(/\\.sc$/,"");if(De.has(t))return null;const n=Ce[t];return n?`weapons/${n[n.length===1?0:Math.abs(Math.trunc(s))%n.length]}`:null}class be{stride;times;data;count=0;constructor(s,t=256){this.stride=s,this.times=new Float32Array(t),this.data=new Float32Array(t*s)}push(s,t){this.count===this.times.length&&this.grow(),this.times[this.count]=s,this.data.set(t,this.count*this.stride),this.count++}grow(){const s=new Float32Array(this.times.length*2);s.set(this.times),this.times=s;const t=new Float32Array(this.data.length*2);t.set(this.data),this.data=t}compact(){this.times=this.times.slice(0,this.count),this.data=this.data.slice(0,this.count*this.stride)}indexAt(s){let t=0,n=this.count-1,o=-1;for(;t<=n;){const i=t+n>>1;this.times[i]<=s?(o=i,t=i+1):n=i-1}return o}valueAt(s,t){return this.data[s*this.stride+t]}}function Me(e){return e.compact(),{stride:e.stride,count:e.count,times:e.times,data:e.data}}const M=11,Pe=0,Le=1,Ue=2,xe=3,Fe=4,Ge=5,Ve=6,Be=7,We=8,He=9,$e=10,D=0,B=1,W=2,S=(e,s=0)=>typeof e=="number"?e:s;function Ye(e){return-3*(e>180?e-360:e)}function Ke(e){const s={},t=e.split("\\\\");for(let n=t[0]===""?1:0;n+1<t.length;n+=2)s[t[n]]=t[n+1];return s}const Xe={TERRORIST:B,CT:W},ze={"#Game_Commencing":"Game commencing","#Game_will_restart_in":"Restarting","#Round_Draw":"Round draw","#Terrorists_Win":"Terrorists win","#CTs_Win":"Counter-Terrorists win","#Target_Bombed":"Target bombed","#Bomb_Defused":"Bomb defused","#All_Hostages_Rescued":"Hostages rescued","#Hostages_Not_Rescued":"Hostages not rescued","#Target_Saved":"Target saved","#Terrorists_Escaped":"Terrorists escaped","#CTs_PreventEscape":"Escape prevented","#VIP_Assassinated":"VIP assassinated","#VIP_Escaped":"VIP escaped"};function Ze(e,s){const t=Z(e),n=Q(e,t),o={hltv:!1,deltas:te(),userMessages:new Map,maxPlayers:32},i=new Map,f=new Map,l=new Map,h=[],N=new Map,I=[],k=new Map,R=new Map,C=new Map,L=new Map,H=(r,u)=>{if(C.get(r)===u)return;C.set(r,u);let a=L.get(r);a||L.set(r,a=[]),a.push({time:g,team:u})},$=[],Y=[],_=[];let K="",g=0,U=0;const T=new Float32Array(M),X=r=>R.get(r)?.name??`Player ${r}`,z=(r,u)=>{u||N.clear();for(const a of r){if(a.removed){N.delete(a.entityIndex);continue}let d=N.get(a.entityIndex);d||(d={values:{},lastSeen:g,hasOrigin:!1},N.set(a.entityIndex,d));for(const[E,m]of Object.entries(a.values))typeof m=="number"&&(d.values[E]=m,(E==="origin[0]"||E==="origin[1]")&&(d.hasOrigin=!0));d.lastSeen=g,d.hasOrigin&&Qe(a.entityIndex,d)}I.length=0;for(const a of N.keys())I.push(a);I.sort((a,d)=>a-d)},Qe=(r,u)=>{const a=u.values;if(r>0&&r<=o.maxPlayers){let d=k.get(r);d||(d=new be(M,4096),k.set(r,d)),T[Pe]=S(a["origin[0]"]),T[Le]=S(a["origin[1]"]),T[Ue]=S(a["origin[2]"]),T[xe]=Ye(S(a["angles[0]"])),T[Fe]=S(a["angles[1]"]),T[Ge]=S(a.sequence),T[Ve]=S(a.gaitsequence),T[Be]=S(a.frame),T[We]=S(a["blending[0]"]),T[He]=S(a.weaponmodel),T[$e]=S(a.modelindex),d.push(g,T.subarray(0,M))}},je={onServerInfo:r=>{K=r.hostName},onResource:(r,u,a)=>{r===oe?i.set(u,a):r===ie?f.set(u,a):r===ae&&l.set(u,a)},onSound:r=>{if(r.sentence)return;const u=f.get(r.index);u&&h.push({time:g,path:u,entity:r.entity,origin:r.origin,volume:r.volume,pitch:r.pitch/100})},onEvent:r=>{const u=l.get(r.index),a=u?_e(u,g*1e3+r.packetIndex):null;a&&h.push({time:g+r.delay,path:a,entity:r.entity||I[r.packetIndex]||0,origin:r.origin,volume:1,pitch:1})},onUserInfo:(r,u)=>{if(!u){R.delete(r);return}const a=Ke(u);R.set(r,{name:a.name??`Player ${r}`,steamId:a["*sid"]??"",model:a.model??"terror",hltv:a["*hltv"]==="1"})},onBaseline:r=>z(r,!1),onPacketEntities:(r,u)=>z(r,u),onUserMessage:(r,u)=>{const a=new O(u);try{switch(r.name){case"TeamInfo":{const d=a.u8();H(d,Xe[a.str()]??D);return}case"DeathMsg":{const d=a.u8(),E=a.u8(),m=a.u8()!==0,v=a.str();$.push({time:g,attacker:d===0?"World":X(d),victim:X(E),weapon:v,headshot:m,attackerTeam:C.get(d)??D,victimTeam:C.get(E)??D});return}case"SayText":{a.u8();const d=[];for(;a.remaining>0;){const v=a.str().replace(/[\\x00-\\x1f]/g,"").trim();v&&d.push(v)}const E=d.filter(v=>!v.startsWith("#")),m=(E.length?E:d).join(": ");m&&Y.push({time:g,text:m});return}case"TextMsg":{a.u8();const d=a.str(),E=ze[d],m=_[_.length-1];E&&!(m?.label===E&&g-m.time<5)&&_.push({time:g,label:E});return}case"ScoreInfo":{const d=a.u8();a.i16(),a.i16(),a.i16();const E=a.i16();(E===B||E===W)&&H(d,E);return}default:return}}catch{}}},x=new O(e),qe=n.find(r=>r.type===1)??n[n.length-1];for(const r of n){let u=r.offset;const a=r.offset+r.length,d=r===qe;let E=0;for(;u<a;){const m=j(x,u);d&&(g=m.time,m.time>U&&(U=m.time)),(m.type===p.NetMsg||m.type===p.NetMsgStart)&&Ee(J(x,m),o,je),d&&s&&++E>=4096&&(E=0,s({fraction:(u-r.offset)/r.length,stage:"Decoding demo"}));const v=q(x,m);if(v<0)break;u=v}}const F=[];for(const[r,u]of k){const a=R.get(r);!a||a.hltv||u.count===0||(u.compact(),F.push({slot:r,name:a.name,steamId:a.steamId,model:a.model,team:C.get(r)??D,teamChanges:L.get(r)??[],isHltvProxy:!1,track:u}))}return F.sort((r,u)=>r.slot-u.slot),s?.({fraction:1,stage:"Ready"}),{mapName:t.mapName,hostName:K,duration:U,players:F,models:i,kills:$,chat:Y,rounds:_,sounds:h.sort((r,u)=>r.time-u.time)}}self.onmessage=e=>{try{let s=0;const t=Ze(new Uint8Array(e.data.bytes),i=>{const f=performance.now();f-s<80&&i.fraction<1||(s=f,P({type:"progress",fraction:i.fraction,stage:i.stage}))}),n=t.players.map(i=>({slot:i.slot,name:i.name,steamId:i.steamId,model:i.model,team:i.team,teamChanges:i.teamChanges,track:Me(i.track)})),o=[];for(const i of n)o.push(i.track.times.buffer,i.track.data.buffer);P({type:"done",mapName:t.mapName,hostName:t.hostName,duration:t.duration,players:n,models:[...t.models],kills:t.kills,chat:t.chat,rounds:t.rounds,sounds:t.sounds},o)}catch(s){P({type:"error",message:s instanceof Error?s.message:String(s)})}};function P(e,s=[]){self.postMessage(e,s)}})();\n', $o = typeof self < "u" && self.Blob && new Blob([gc], { type: "text/javascript;charset=utf-8" });
function gl(i) {
  let t;
  try {
    if (t = $o && (self.URL || self.webkitURL).createObjectURL($o), !t) throw "";
    const e = new Worker(t, {
      name: i?.name
    });
    return e.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(t);
    }), e;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent(gc),
      {
        name: i?.name
      }
    );
  } finally {
    t && (self.URL || self.webkitURL).revokeObjectURL(t);
  }
}
class _l {
  stride;
  times;
  data;
  count = 0;
  constructor(t, e = 256) {
    this.stride = t, this.times = new Float32Array(e), this.data = new Float32Array(e * t);
  }
  push(t, e) {
    this.count === this.times.length && this.grow(), this.times[this.count] = t, this.data.set(e, this.count * this.stride), this.count++;
  }
  grow() {
    const t = new Float32Array(this.times.length * 2);
    t.set(this.times), this.times = t;
    const e = new Float32Array(this.data.length * 2);
    e.set(this.data), this.data = e;
  }
  /** Trims the backing arrays to exactly `count` samples. */
  compact() {
    this.times = this.times.slice(0, this.count), this.data = this.data.slice(0, this.count * this.stride);
  }
  /** Index of the last sample at or before `time`, or -1 if `time` precedes the track. */
  indexAt(t) {
    let e = 0, n = this.count - 1, s = -1;
    for (; e <= n; ) {
      const r = e + n >> 1;
      this.times[r] <= t ? (s = r, e = r + 1) : n = r - 1;
    }
    return s;
  }
  valueAt(t, e) {
    return this.data[t * this.stride + e];
  }
}
function vl(i) {
  const t = new _l(i.stride, 1);
  return t.times = i.times, t.data = i.data, t.count = i.count, t;
}
class le {
  bytes;
  view;
  offset;
  constructor(t, e = 0) {
    this.bytes = t, this.view = new DataView(t.buffer, t.byteOffset, t.byteLength), this.offset = e;
  }
  get length() {
    return this.bytes.length;
  }
  get remaining() {
    return this.bytes.length - this.offset;
  }
  get eof() {
    return this.offset >= this.bytes.length;
  }
  seek(t) {
    return this.offset = t, this;
  }
  skip(t) {
    return this.offset += t, this;
  }
  u8() {
    return this.view.getUint8(this.offset++);
  }
  i8() {
    return this.view.getInt8(this.offset++);
  }
  u16() {
    const t = this.view.getUint16(this.offset, !0);
    return this.offset += 2, t;
  }
  i16() {
    const t = this.view.getInt16(this.offset, !0);
    return this.offset += 2, t;
  }
  u32() {
    const t = this.view.getUint32(this.offset, !0);
    return this.offset += 4, t;
  }
  i32() {
    const t = this.view.getInt32(this.offset, !0);
    return this.offset += 4, t;
  }
  f32() {
    const t = this.view.getFloat32(this.offset, !0);
    return this.offset += 4, t;
  }
  vec3() {
    return [this.f32(), this.f32(), this.f32()];
  }
  /** NUL-terminated string. */
  str() {
    let t = "";
    for (; this.offset < this.bytes.length; ) {
      const e = this.bytes[this.offset++];
      if (e === 0) break;
      t += String.fromCharCode(e);
    }
    return t;
  }
  /** Fixed-width, NUL-padded string field of exactly `size` bytes. */
  strFixed(t) {
    const e = this.offset;
    let n = "";
    for (let s = 0; s < t; s++) {
      const r = this.bytes[e + s];
      if (r === 0) break;
      n += String.fromCharCode(r);
    }
    return this.offset = e + t, n;
  }
  slice(t) {
    const e = this.bytes.subarray(this.offset, this.offset + t);
    return this.offset += t, e;
  }
}
const Ko = 11, zs = 0, ks = 1, xl = 2, Vs = 3, Hs = 4, Gs = 5, Ml = 6, $i = 7, Sl = 9, yl = 10, El = 0, Cs = 1, Ps = 2;
function Tl(i, t) {
  const e = i.teamChanges;
  let n = El;
  for (let s = 0; s < e.length && e[s].time <= t; s++) n = e[s].team;
  return n;
}
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const So = "172", bl = 0, Zo = 1, wl = 2, _c = 1, Al = 2, ln = 3, bn = 0, Ae = 1, Xe = 2, En = 0, Bn = 1, Lr = 2, Jo = 3, jo = 4, Rl = 5, Fn = 100, Cl = 101, Pl = 102, Ll = 103, Il = 104, Dl = 200, Ul = 201, Nl = 202, Fl = 203, Ir = 204, Dr = 205, Ol = 206, Bl = 207, zl = 208, kl = 209, Vl = 210, Hl = 211, Gl = 212, Wl = 213, Xl = 214, Ur = 0, Nr = 1, Fr = 2, mi = 3, Or = 4, Br = 5, zr = 6, kr = 7, yo = 0, Yl = 1, ql = 2, Tn = 0, $l = 1, Kl = 2, Zl = 3, Jl = 4, jl = 5, Ql = 6, th = 7, Qo = "attached", eh = "detached", vc = 300, gi = 301, _i = 302, Vr = 303, Hr = 304, Ns = 306, zn = 1e3, hn = 1001, Gr = 1002, Ue = 1003, nh = 1004, Ki = 1005, pe = 1006, Ws = 1007, Je = 1008, pn = 1009, xc = 1010, Mc = 1011, zi = 1012, Eo = 1013, kn = 1014, je = 1015, Hi = 1016, To = 1017, bo = 1018, vi = 1020, Sc = 35902, yc = 1021, Ec = 1022, Se = 1023, Tc = 1024, bc = 1025, fi = 1026, xi = 1027, wc = 1028, wo = 1029, Ac = 1030, Ao = 1031, Ro = 1033, Es = 33776, Ts = 33777, bs = 33778, ws = 33779, Wr = 35840, Xr = 35841, Yr = 35842, qr = 35843, $r = 36196, Kr = 37492, Zr = 37496, Jr = 37808, jr = 37809, Qr = 37810, to = 37811, eo = 37812, no = 37813, io = 37814, so = 37815, ro = 37816, oo = 37817, ao = 37818, co = 37819, lo = 37820, ho = 37821, As = 36492, uo = 36494, fo = 36495, Rc = 36283, po = 36284, mo = 36285, go = 36286, ih = 3200, sh = 3201, Cc = 0, rh = 1, yn = "", he = "srgb", Mi = "srgb-linear", Ls = "linear", jt = "srgb", Wn = 7680, ta = 519, oh = 512, ah = 513, ch = 514, Pc = 515, lh = 516, hh = 517, uh = 518, dh = 519, _o = 35044, ea = "300 es", un = 2e3, Is = 2001;
class yi {
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    const n = this._listeners;
    n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e);
  }
  hasEventListener(t, e) {
    if (this._listeners === void 0) return !1;
    const n = this._listeners;
    return n[t] !== void 0 && n[t].indexOf(e) !== -1;
  }
  removeEventListener(t, e) {
    if (this._listeners === void 0) return;
    const s = this._listeners[t];
    if (s !== void 0) {
      const r = s.indexOf(e);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(t) {
    if (this._listeners === void 0) return;
    const n = this._listeners[t.type];
    if (n !== void 0) {
      t.target = this;
      const s = n.slice(0);
      for (let r = 0, o = s.length; r < o; r++)
        s[r].call(this, t);
      t.target = null;
    }
  }
}
const xe = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
let na = 1234567;
const Ni = Math.PI / 180, ki = 180 / Math.PI;
function Qe() {
  const i = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (xe[i & 255] + xe[i >> 8 & 255] + xe[i >> 16 & 255] + xe[i >> 24 & 255] + "-" + xe[t & 255] + xe[t >> 8 & 255] + "-" + xe[t >> 16 & 15 | 64] + xe[t >> 24 & 255] + "-" + xe[e & 63 | 128] + xe[e >> 8 & 255] + "-" + xe[e >> 16 & 255] + xe[e >> 24 & 255] + xe[n & 255] + xe[n >> 8 & 255] + xe[n >> 16 & 255] + xe[n >> 24 & 255]).toLowerCase();
}
function Nt(i, t, e) {
  return Math.max(t, Math.min(e, i));
}
function Co(i, t) {
  return (i % t + t) % t;
}
function fh(i, t, e, n, s) {
  return n + (i - t) * (s - n) / (e - t);
}
function ph(i, t, e) {
  return i !== t ? (e - i) / (t - i) : 0;
}
function Fi(i, t, e) {
  return (1 - e) * i + e * t;
}
function mh(i, t, e, n) {
  return Fi(i, t, 1 - Math.exp(-e * n));
}
function gh(i, t = 1) {
  return t - Math.abs(Co(i, t * 2) - t);
}
function _h(i, t, e) {
  return i <= t ? 0 : i >= e ? 1 : (i = (i - t) / (e - t), i * i * (3 - 2 * i));
}
function vh(i, t, e) {
  return i <= t ? 0 : i >= e ? 1 : (i = (i - t) / (e - t), i * i * i * (i * (i * 6 - 15) + 10));
}
function xh(i, t) {
  return i + Math.floor(Math.random() * (t - i + 1));
}
function Mh(i, t) {
  return i + Math.random() * (t - i);
}
function Sh(i) {
  return i * (0.5 - Math.random());
}
function yh(i) {
  i !== void 0 && (na = i);
  let t = na += 1831565813;
  return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function Eh(i) {
  return i * Ni;
}
function Th(i) {
  return i * ki;
}
function bh(i) {
  return (i & i - 1) === 0 && i !== 0;
}
function wh(i) {
  return Math.pow(2, Math.ceil(Math.log(i) / Math.LN2));
}
function Ah(i) {
  return Math.pow(2, Math.floor(Math.log(i) / Math.LN2));
}
function Rh(i, t, e, n, s) {
  const r = Math.cos, o = Math.sin, a = r(e / 2), c = o(e / 2), l = r((t + n) / 2), h = o((t + n) / 2), u = r((t - n) / 2), f = o((t - n) / 2), p = r((n - t) / 2), g = o((n - t) / 2);
  switch (s) {
    case "XYX":
      i.set(a * h, c * u, c * f, a * l);
      break;
    case "YZY":
      i.set(c * f, a * h, c * u, a * l);
      break;
    case "ZXZ":
      i.set(c * u, c * f, a * h, a * l);
      break;
    case "XZX":
      i.set(a * h, c * g, c * p, a * l);
      break;
    case "YXY":
      i.set(c * p, a * h, c * g, a * l);
      break;
    case "ZYZ":
      i.set(c * g, c * p, a * h, a * l);
      break;
    default:
      console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + s);
  }
}
function Ye(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function Jt(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
const We = {
  DEG2RAD: Ni,
  RAD2DEG: ki,
  generateUUID: Qe,
  clamp: Nt,
  euclideanModulo: Co,
  mapLinear: fh,
  inverseLerp: ph,
  lerp: Fi,
  damp: mh,
  pingpong: gh,
  smoothstep: _h,
  smootherstep: vh,
  randInt: xh,
  randFloat: Mh,
  randFloatSpread: Sh,
  seededRandom: yh,
  degToRad: Eh,
  radToDeg: Th,
  isPowerOfTwo: bh,
  ceilPowerOfTwo: wh,
  floorPowerOfTwo: Ah,
  setQuaternionFromProperEuler: Rh,
  normalize: Jt,
  denormalize: Ye
};
class ut {
  constructor(t = 0, e = 0) {
    ut.prototype.isVector2 = !0, this.x = t, this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, s = t.elements;
    return this.x = s[0] * e + s[3] * n + s[6], this.y = s[1] * e + s[4] * n + s[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, e) {
    return this.x = Nt(this.x, t.x, e.x), this.y = Nt(this.y, t.y, e.y), this;
  }
  clampScalar(t, e) {
    return this.x = Nt(this.x, t, e), this.y = Nt(this.y, t, e), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Nt(n, t, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(Nt(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y;
    return e * e + n * n;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this;
  }
  rotateAround(t, e) {
    const n = Math.cos(e), s = Math.sin(e), r = this.x - t.x, o = this.y - t.y;
    return this.x = r * n - o * s + t.x, this.y = r * s + o * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class Lt {
  constructor(t, e, n, s, r, o, a, c, l) {
    Lt.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, s, r, o, a, c, l);
  }
  set(t, e, n, s, r, o, a, c, l) {
    const h = this.elements;
    return h[0] = t, h[1] = s, h[2] = a, h[3] = e, h[4] = r, h[5] = c, h[6] = n, h[7] = o, h[8] = l, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[4],
      e[8],
      e[1],
      e[5],
      e[9],
      e[2],
      e[6],
      e[10]
    ), this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, s = e.elements, r = this.elements, o = n[0], a = n[3], c = n[6], l = n[1], h = n[4], u = n[7], f = n[2], p = n[5], g = n[8], x = s[0], m = s[3], d = s[6], T = s[1], E = s[4], y = s[7], R = s[2], w = s[5], A = s[8];
    return r[0] = o * x + a * T + c * R, r[3] = o * m + a * E + c * w, r[6] = o * d + a * y + c * A, r[1] = l * x + h * T + u * R, r[4] = l * m + h * E + u * w, r[7] = l * d + h * y + u * A, r[2] = f * x + p * T + g * R, r[5] = f * m + p * E + g * w, r[8] = f * d + p * y + g * A, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], c = t[6], l = t[7], h = t[8];
    return e * o * h - e * a * l - n * r * h + n * a * c + s * r * l - s * o * c;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], c = t[6], l = t[7], h = t[8], u = h * o - a * l, f = a * c - h * r, p = l * r - o * c, g = e * u + n * f + s * p;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const x = 1 / g;
    return t[0] = u * x, t[1] = (s * l - h * n) * x, t[2] = (a * n - s * o) * x, t[3] = f * x, t[4] = (h * e - s * c) * x, t[5] = (s * r - a * e) * x, t[6] = p * x, t[7] = (n * c - l * e) * x, t[8] = (o * e - n * r) * x, this;
  }
  transpose() {
    let t;
    const e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    const e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  setUvTransform(t, e, n, s, r, o, a) {
    const c = Math.cos(r), l = Math.sin(r);
    return this.set(
      n * c,
      n * l,
      -n * (c * o + l * a) + o + t,
      -s * l,
      s * c,
      -s * (-l * o + c * a) + a + e,
      0,
      0,
      1
    ), this;
  }
  //
  scale(t, e) {
    return this.premultiply(Xs.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(Xs.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(Xs.makeTranslation(t, e)), this;
  }
  // for 2D Transforms
  makeTranslation(t, e) {
    return t.isVector2 ? this.set(
      1,
      0,
      t.x,
      0,
      1,
      t.y,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      t,
      0,
      1,
      e,
      0,
      0,
      1
    ), this;
  }
  makeRotation(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      -n,
      0,
      n,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(t, e) {
    return this.set(
      t,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  //
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let s = 0; s < 9; s++)
      if (e[s] !== n[s]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 9; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const Xs = /* @__PURE__ */ new Lt();
function Lc(i) {
  for (let t = i.length - 1; t >= 0; --t)
    if (i[t] >= 65535) return !0;
  return !1;
}
function Ds(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function Ch() {
  const i = Ds("canvas");
  return i.style.display = "block", i;
}
const ia = {};
function hi(i) {
  i in ia || (ia[i] = !0, console.warn(i));
}
function Ph(i, t, e) {
  return new Promise(function(n, s) {
    function r() {
      switch (i.clientWaitSync(t, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          s();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
function Lh(i) {
  const t = i.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function Ih(i) {
  const t = i.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const sa = /* @__PURE__ */ new Lt().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), ra = /* @__PURE__ */ new Lt().set(
  3.2409699,
  -1.5373832,
  -0.4986108,
  -0.9692436,
  1.8759675,
  0.0415551,
  0.0556301,
  -0.203977,
  1.0569715
);
function Dh() {
  const i = {
    enabled: !0,
    workingColorSpace: Mi,
    /**
     * Implementations of supported color spaces.
     *
     * Required:
     *	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
     *	- whitePoint: reference white [ x y ]
     *	- transfer: transfer function (pre-defined)
     *	- toXYZ: Matrix3 RGB to XYZ transform
     *	- fromXYZ: Matrix3 XYZ to RGB transform
     *	- luminanceCoefficients: RGB luminance coefficients
     *
     * Optional:
     *  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace }
     *  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
     *
     * Reference:
     * - https://www.russellcottrell.com/photo/matrixCalculator.htm
     */
    spaces: {},
    convert: function(s, r, o) {
      return this.enabled === !1 || r === o || !r || !o || (this.spaces[r].transfer === jt && (s.r = fn(s.r), s.g = fn(s.g), s.b = fn(s.b)), this.spaces[r].primaries !== this.spaces[o].primaries && (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[o].fromXYZ)), this.spaces[o].transfer === jt && (s.r = pi(s.r), s.g = pi(s.g), s.b = pi(s.b))), s;
    },
    fromWorkingColorSpace: function(s, r) {
      return this.convert(s, this.workingColorSpace, r);
    },
    toWorkingColorSpace: function(s, r) {
      return this.convert(s, r, this.workingColorSpace);
    },
    getPrimaries: function(s) {
      return this.spaces[s].primaries;
    },
    getTransfer: function(s) {
      return s === yn ? Ls : this.spaces[s].transfer;
    },
    getLuminanceCoefficients: function(s, r = this.workingColorSpace) {
      return s.fromArray(this.spaces[r].luminanceCoefficients);
    },
    define: function(s) {
      Object.assign(this.spaces, s);
    },
    // Internal APIs
    _getMatrix: function(s, r, o) {
      return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ);
    },
    _getDrawingBufferColorSpace: function(s) {
      return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
    },
    _getUnpackColorSpace: function(s = this.workingColorSpace) {
      return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
    }
  }, t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], e = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return i.define({
    [Mi]: {
      primaries: t,
      whitePoint: n,
      transfer: Ls,
      toXYZ: sa,
      fromXYZ: ra,
      luminanceCoefficients: e,
      workingColorSpaceConfig: { unpackColorSpace: he },
      outputColorSpaceConfig: { drawingBufferColorSpace: he }
    },
    [he]: {
      primaries: t,
      whitePoint: n,
      transfer: jt,
      toXYZ: sa,
      fromXYZ: ra,
      luminanceCoefficients: e,
      outputColorSpaceConfig: { drawingBufferColorSpace: he }
    }
  }), i;
}
const qt = /* @__PURE__ */ Dh();
function fn(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function pi(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
let Xn;
class Uh {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      Xn === void 0 && (Xn = Ds("canvas")), Xn.width = t.width, Xn.height = t.height;
      const n = Xn.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = Xn;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = Ds("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const s = n.getImageData(0, 0, t.width, t.height), r = s.data;
      for (let o = 0; o < r.length; o++)
        r[o] = fn(r[o] / 255) * 255;
      return n.putImageData(s, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(fn(e[n] / 255) * 255) : e[n] = fn(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let Nh = 0;
class Ic {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: Nh++ }), this.uuid = Qe(), this.data = t, this.dataReady = !0, this.version = 0;
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0)
      return t.images[this.uuid];
    const n = {
      uuid: this.uuid,
      url: ""
    }, s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let o = 0, a = s.length; o < a; o++)
          s[o].isDataTexture ? r.push(Ys(s[o].image)) : r.push(Ys(s[o]));
      } else
        r = Ys(s);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function Ys(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? Uh.getDataURL(i) : i.data ? {
    data: Array.from(i.data),
    width: i.width,
    height: i.height,
    type: i.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let Fh = 0;
class Ee extends yi {
  constructor(t = Ee.DEFAULT_IMAGE, e = Ee.DEFAULT_MAPPING, n = hn, s = hn, r = pe, o = Je, a = Se, c = pn, l = Ee.DEFAULT_ANISOTROPY, h = yn) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Fh++ }), this.uuid = Qe(), this.name = "", this.source = new Ic(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = o, this.anisotropy = l, this.format = a, this.internalFormat = null, this.type = c, this.offset = new ut(0, 0), this.repeat = new ut(1, 1), this.center = new ut(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Lt(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
  }
  get image() {
    return this.source.data;
  }
  set image(t = null) {
    this.source.data = t;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.renderTarget = t.renderTarget, this.isRenderTargetTexture = t.isRenderTargetTexture, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0)
      return t.textures[this.uuid];
    const n = {
      metadata: {
        version: 4.6,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(t).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(t) {
    if (this.mapping !== vc) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1)
      switch (this.wrapS) {
        case zn:
          t.x = t.x - Math.floor(t.x);
          break;
        case hn:
          t.x = t.x < 0 ? 0 : 1;
          break;
        case Gr:
          Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
          break;
      }
    if (t.y < 0 || t.y > 1)
      switch (this.wrapT) {
        case zn:
          t.y = t.y - Math.floor(t.y);
          break;
        case hn:
          t.y = t.y < 0 ? 0 : 1;
          break;
        case Gr:
          Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
          break;
      }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  set needsUpdate(t) {
    t === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  set needsPMREMUpdate(t) {
    t === !0 && this.pmremVersion++;
  }
}
Ee.DEFAULT_IMAGE = null;
Ee.DEFAULT_MAPPING = vc;
Ee.DEFAULT_ANISOTROPY = 1;
class ee {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    ee.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = s;
  }
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  set(t, e, n, s) {
    return this.x = t, this.y = e, this.z = n, this.w = s, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setW(t) {
    return this.w = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, s = this.z, r = this.w, o = t.elements;
    return this.x = o[0] * e + o[4] * n + o[8] * s + o[12] * r, this.y = o[1] * e + o[5] * n + o[9] * s + o[13] * r, this.z = o[2] * e + o[6] * n + o[10] * s + o[14] * r, this.w = o[3] * e + o[7] * n + o[11] * s + o[15] * r, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    const e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this;
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, n, s, r;
    const c = t.elements, l = c[0], h = c[4], u = c[8], f = c[1], p = c[5], g = c[9], x = c[2], m = c[6], d = c[10];
    if (Math.abs(h - f) < 0.01 && Math.abs(u - x) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(h + f) < 0.1 && Math.abs(u + x) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(l + p + d - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const E = (l + 1) / 2, y = (p + 1) / 2, R = (d + 1) / 2, w = (h + f) / 4, A = (u + x) / 4, C = (g + m) / 4;
      return E > y && E > R ? E < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(E), s = w / n, r = A / n) : y > R ? y < 0.01 ? (n = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(y), n = w / s, r = C / s) : R < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(R), n = A / r, s = C / r), this.set(n, s, r, e), this;
    }
    let T = Math.sqrt((m - g) * (m - g) + (u - x) * (u - x) + (f - h) * (f - h));
    return Math.abs(T) < 1e-3 && (T = 1), this.x = (m - g) / T, this.y = (u - x) / T, this.z = (f - h) / T, this.w = Math.acos((l + p + d - 1) / 2), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  clamp(t, e) {
    return this.x = Nt(this.x, t.x, e.x), this.y = Nt(this.y, t.y, e.y), this.z = Nt(this.z, t.z, e.z), this.w = Nt(this.w, t.w, e.w), this;
  }
  clampScalar(t, e) {
    return this.x = Nt(this.x, t, e), this.y = Nt(this.y, t, e), this.z = Nt(this.z, t, e), this.w = Nt(this.w, t, e), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Nt(n, t, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this.w = t.w + (e.w - t.w) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class Oh extends yi {
  constructor(t = 1, e = 1, n = {}) {
    super(), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = 1, this.scissor = new ee(0, 0, t, e), this.scissorTest = !1, this.viewport = new ee(0, 0, t, e);
    const s = { width: t, height: e, depth: 1 };
    n = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: pe,
      depthBuffer: !0,
      stencilBuffer: !1,
      resolveDepthBuffer: !0,
      resolveStencilBuffer: !0,
      depthTexture: null,
      samples: 0,
      count: 1
    }, n);
    const r = new Ee(s, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
    r.flipY = !1, r.generateMipmaps = n.generateMipmaps, r.internalFormat = n.internalFormat, this.textures = [];
    const o = n.count;
    for (let a = 0; a < o; a++)
      this.textures[a] = r.clone(), this.textures[a].isRenderTargetTexture = !0, this.textures[a].renderTarget = this;
    this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples;
  }
  get texture() {
    return this.textures[0];
  }
  set texture(t) {
    this.textures[0] = t;
  }
  set depthTexture(t) {
    this._depthTexture !== null && (this._depthTexture.renderTarget = null), t !== null && (t.renderTarget = this), this._depthTexture = t;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(t, e, n = 1) {
    if (this.width !== t || this.height !== e || this.depth !== n) {
      this.width = t, this.height = e, this.depth = n;
      for (let s = 0, r = this.textures.length; s < r; s++)
        this.textures[s].image.width = t, this.textures[s].image.height = e, this.textures[s].image.depth = n;
      this.dispose();
    }
    this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
    for (let n = 0, s = t.textures.length; n < s; n++)
      this.textures[n] = t.textures[n].clone(), this.textures[n].isRenderTargetTexture = !0, this.textures[n].renderTarget = this;
    const e = Object.assign({}, t.texture.image);
    return this.texture.source = new Ic(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Vn extends Oh {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class Dc extends Ee {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = Ue, this.minFilter = Ue, this.wrapR = hn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class Bh extends Ee {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = Ue, this.minFilter = Ue, this.wrapR = hn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class tn {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = s;
  }
  static slerpFlat(t, e, n, s, r, o, a) {
    let c = n[s + 0], l = n[s + 1], h = n[s + 2], u = n[s + 3];
    const f = r[o + 0], p = r[o + 1], g = r[o + 2], x = r[o + 3];
    if (a === 0) {
      t[e + 0] = c, t[e + 1] = l, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (a === 1) {
      t[e + 0] = f, t[e + 1] = p, t[e + 2] = g, t[e + 3] = x;
      return;
    }
    if (u !== x || c !== f || l !== p || h !== g) {
      let m = 1 - a;
      const d = c * f + l * p + h * g + u * x, T = d >= 0 ? 1 : -1, E = 1 - d * d;
      if (E > Number.EPSILON) {
        const R = Math.sqrt(E), w = Math.atan2(R, d * T);
        m = Math.sin(m * w) / R, a = Math.sin(a * w) / R;
      }
      const y = a * T;
      if (c = c * m + f * y, l = l * m + p * y, h = h * m + g * y, u = u * m + x * y, m === 1 - a) {
        const R = 1 / Math.sqrt(c * c + l * l + h * h + u * u);
        c *= R, l *= R, h *= R, u *= R;
      }
    }
    t[e] = c, t[e + 1] = l, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, s, r, o) {
    const a = n[s], c = n[s + 1], l = n[s + 2], h = n[s + 3], u = r[o], f = r[o + 1], p = r[o + 2], g = r[o + 3];
    return t[e] = a * g + h * u + c * p - l * f, t[e + 1] = c * g + h * f + l * u - a * p, t[e + 2] = l * g + h * p + a * f - c * u, t[e + 3] = h * g - a * u - c * f - l * p, t;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  set(t, e, n, s) {
    return this._x = t, this._y = e, this._z = n, this._w = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e = !0) {
    const n = t._x, s = t._y, r = t._z, o = t._order, a = Math.cos, c = Math.sin, l = a(n / 2), h = a(s / 2), u = a(r / 2), f = c(n / 2), p = c(s / 2), g = c(r / 2);
    switch (o) {
      case "XYZ":
        this._x = f * h * u + l * p * g, this._y = l * p * u - f * h * g, this._z = l * h * g + f * p * u, this._w = l * h * u - f * p * g;
        break;
      case "YXZ":
        this._x = f * h * u + l * p * g, this._y = l * p * u - f * h * g, this._z = l * h * g - f * p * u, this._w = l * h * u + f * p * g;
        break;
      case "ZXY":
        this._x = f * h * u - l * p * g, this._y = l * p * u + f * h * g, this._z = l * h * g + f * p * u, this._w = l * h * u - f * p * g;
        break;
      case "ZYX":
        this._x = f * h * u - l * p * g, this._y = l * p * u + f * h * g, this._z = l * h * g - f * p * u, this._w = l * h * u + f * p * g;
        break;
      case "YZX":
        this._x = f * h * u + l * p * g, this._y = l * p * u + f * h * g, this._z = l * h * g - f * p * u, this._w = l * h * u - f * p * g;
        break;
      case "XZY":
        this._x = f * h * u - l * p * g, this._y = l * p * u - f * h * g, this._z = l * h * g + f * p * u, this._w = l * h * u + f * p * g;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return e === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    const n = e / 2, s = Math.sin(n);
    return this._x = t.x * s, this._y = t.y * s, this._z = t.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    const e = t.elements, n = e[0], s = e[4], r = e[8], o = e[1], a = e[5], c = e[9], l = e[2], h = e[6], u = e[10], f = n + a + u;
    if (f > 0) {
      const p = 0.5 / Math.sqrt(f + 1);
      this._w = 0.25 / p, this._x = (h - c) * p, this._y = (r - l) * p, this._z = (o - s) * p;
    } else if (n > a && n > u) {
      const p = 2 * Math.sqrt(1 + n - a - u);
      this._w = (h - c) / p, this._x = 0.25 * p, this._y = (s + o) / p, this._z = (r + l) / p;
    } else if (a > u) {
      const p = 2 * Math.sqrt(1 + a - n - u);
      this._w = (r - l) / p, this._x = (s + o) / p, this._y = 0.25 * p, this._z = (c + h) / p;
    } else {
      const p = 2 * Math.sqrt(1 + u - n - a);
      this._w = (o - s) / p, this._x = (r + l) / p, this._y = (c + h) / p, this._z = 0.25 * p;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(Nt(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    const n = this.angleTo(t);
    if (n === 0) return this;
    const s = Math.min(1, e / n);
    return this.slerp(t, s), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, e) {
    const n = t._x, s = t._y, r = t._z, o = t._w, a = e._x, c = e._y, l = e._z, h = e._w;
    return this._x = n * h + o * a + s * l - r * c, this._y = s * h + o * c + r * a - n * l, this._z = r * h + o * l + n * c - s * a, this._w = o * h - n * a - s * c - r * l, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const n = this._x, s = this._y, r = this._z, o = this._w;
    let a = o * t._w + n * t._x + s * t._y + r * t._z;
    if (a < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, a = -a) : this.copy(t), a >= 1)
      return this._w = o, this._x = n, this._y = s, this._z = r, this;
    const c = 1 - a * a;
    if (c <= Number.EPSILON) {
      const p = 1 - e;
      return this._w = p * o + e * this._w, this._x = p * n + e * this._x, this._y = p * s + e * this._y, this._z = p * r + e * this._z, this.normalize(), this;
    }
    const l = Math.sqrt(c), h = Math.atan2(l, a), u = Math.sin((1 - e) * h) / l, f = Math.sin(e * h) / l;
    return this._w = o * u + this._w * f, this._x = n * u + this._x * f, this._y = s * u + this._y * f, this._z = r * u + this._z * f, this._onChangeCallback(), this;
  }
  slerpQuaternions(t, e, n) {
    return this.copy(t).slerp(e, n);
  }
  random() {
    const t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), n = Math.random(), s = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(
      s * Math.sin(t),
      s * Math.cos(t),
      r * Math.sin(e),
      r * Math.cos(e)
    );
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class I {
  constructor(t = 0, e = 0, n = 0) {
    I.prototype.isVector3 = !0, this.x = t, this.y = e, this.z = n;
  }
  set(t, e, n) {
    return n === void 0 && (n = this.z), this.x = t, this.y = e, this.z = n, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  applyEuler(t) {
    return this.applyQuaternion(oa.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(oa.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6] * s, this.y = r[1] * e + r[4] * n + r[7] * s, this.z = r[2] * e + r[5] * n + r[8] * s, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements, o = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
    return this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * o, this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * o, this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * o, this;
  }
  applyQuaternion(t) {
    const e = this.x, n = this.y, s = this.z, r = t.x, o = t.y, a = t.z, c = t.w, l = 2 * (o * s - a * n), h = 2 * (a * e - r * s), u = 2 * (r * n - o * e);
    return this.x = e + c * l + o * u - a * h, this.y = n + c * h + a * l - r * u, this.z = s + c * u + r * h - o * l, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[4] * n + r[8] * s, this.y = r[1] * e + r[5] * n + r[9] * s, this.z = r[2] * e + r[6] * n + r[10] * s, this.normalize();
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  clamp(t, e) {
    return this.x = Nt(this.x, t.x, e.x), this.y = Nt(this.y, t.y, e.y), this.z = Nt(this.z, t.z, e.z), this;
  }
  clampScalar(t, e) {
    return this.x = Nt(this.x, t, e), this.y = Nt(this.y, t, e), this.z = Nt(this.z, t, e), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Nt(n, t, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  // TODO lengthSquared?
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this;
  }
  cross(t) {
    return this.crossVectors(this, t);
  }
  crossVectors(t, e) {
    const n = t.x, s = t.y, r = t.z, o = e.x, a = e.y, c = e.z;
    return this.x = s * c - r * a, this.y = r * o - n * c, this.z = n * a - s * o, this;
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return qs.copy(this).projectOnVector(t), this.sub(qs);
  }
  reflect(t) {
    return this.sub(qs.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(Nt(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y, s = this.z - t.z;
    return e * e + n * n + s * s;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, n) {
    const s = Math.sin(e) * t;
    return this.x = s * Math.sin(n), this.y = Math.cos(e) * t, this.z = s * Math.cos(n), this;
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, e, n) {
    return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  setFromMatrixScale(t) {
    const e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), s = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = n, this.z = s, this;
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, n = Math.sqrt(1 - e * e);
    return this.x = n * Math.cos(t), this.y = e, this.z = n * Math.sin(t), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const qs = /* @__PURE__ */ new I(), oa = /* @__PURE__ */ new tn();
class Hn {
  constructor(t = new I(1 / 0, 1 / 0, 1 / 0), e = new I(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(Ve.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(Ve.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = Ve.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
  }
  setFromObject(t, e = !1) {
    return this.makeEmpty(), this.expandByObject(t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  expandByObject(t, e = !1) {
    t.updateWorldMatrix(!1, !1);
    const n = t.geometry;
    if (n !== void 0) {
      const r = n.getAttribute("position");
      if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0)
        for (let o = 0, a = r.count; o < a; o++)
          t.isMesh === !0 ? t.getVertexPosition(o, Ve) : Ve.fromBufferAttribute(r, o), Ve.applyMatrix4(t.matrixWorld), this.expandByPoint(Ve);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), Zi.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), Zi.copy(n.boundingBox)), Zi.applyMatrix4(t.matrixWorld), this.union(Zi);
    }
    const s = t.children;
    for (let r = 0, o = s.length; r < o; r++)
      this.expandByObject(s[r], e);
    return this;
  }
  containsPoint(t) {
    return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  getParameter(t, e) {
    return e.set(
      (t.x - this.min.x) / (this.max.x - this.min.x),
      (t.y - this.min.y) / (this.max.y - this.min.y),
      (t.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  intersectsBox(t) {
    return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
  }
  intersectsSphere(t) {
    return this.clampPoint(t.center, Ve), Ve.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(Ai), Ji.subVectors(this.max, Ai), Yn.subVectors(t.a, Ai), qn.subVectors(t.b, Ai), $n.subVectors(t.c, Ai), gn.subVectors(qn, Yn), _n.subVectors($n, qn), Rn.subVectors(Yn, $n);
    let e = [
      0,
      -gn.z,
      gn.y,
      0,
      -_n.z,
      _n.y,
      0,
      -Rn.z,
      Rn.y,
      gn.z,
      0,
      -gn.x,
      _n.z,
      0,
      -_n.x,
      Rn.z,
      0,
      -Rn.x,
      -gn.y,
      gn.x,
      0,
      -_n.y,
      _n.x,
      0,
      -Rn.y,
      Rn.x,
      0
    ];
    return !$s(e, Yn, qn, $n, Ji) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !$s(e, Yn, qn, $n, Ji)) ? !1 : (ji.crossVectors(gn, _n), e = [ji.x, ji.y, ji.z], $s(e, Yn, qn, $n, Ji));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, Ve).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(Ve).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (sn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), sn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), sn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), sn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), sn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), sn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), sn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), sn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(sn), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const sn = [
  /* @__PURE__ */ new I(),
  /* @__PURE__ */ new I(),
  /* @__PURE__ */ new I(),
  /* @__PURE__ */ new I(),
  /* @__PURE__ */ new I(),
  /* @__PURE__ */ new I(),
  /* @__PURE__ */ new I(),
  /* @__PURE__ */ new I()
], Ve = /* @__PURE__ */ new I(), Zi = /* @__PURE__ */ new Hn(), Yn = /* @__PURE__ */ new I(), qn = /* @__PURE__ */ new I(), $n = /* @__PURE__ */ new I(), gn = /* @__PURE__ */ new I(), _n = /* @__PURE__ */ new I(), Rn = /* @__PURE__ */ new I(), Ai = /* @__PURE__ */ new I(), Ji = /* @__PURE__ */ new I(), ji = /* @__PURE__ */ new I(), Cn = /* @__PURE__ */ new I();
function $s(i, t, e, n, s) {
  for (let r = 0, o = i.length - 3; r <= o; r += 3) {
    Cn.fromArray(i, r);
    const a = s.x * Math.abs(Cn.x) + s.y * Math.abs(Cn.y) + s.z * Math.abs(Cn.z), c = t.dot(Cn), l = e.dot(Cn), h = n.dot(Cn);
    if (Math.max(-Math.max(c, l, h), Math.min(c, l, h)) > a)
      return !1;
  }
  return !0;
}
const zh = /* @__PURE__ */ new Hn(), Ri = /* @__PURE__ */ new I(), Ks = /* @__PURE__ */ new I();
class Gi {
  constructor(t = new I(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : zh.setFromPoints(t).getCenter(n);
    let s = 0;
    for (let r = 0, o = t.length; r < o; r++)
      s = Math.max(s, n.distanceToSquared(t[r]));
    return this.radius = Math.sqrt(s), this;
  }
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    const e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, e) {
    const n = this.center.distanceToSquared(t);
    return e.copy(t), n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  translate(t) {
    return this.center.add(t), this;
  }
  expandByPoint(t) {
    if (this.isEmpty())
      return this.center.copy(t), this.radius = 0, this;
    Ri.subVectors(t, this.center);
    const e = Ri.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), s = (n - this.radius) * 0.5;
      this.center.addScaledVector(Ri, s / n), this.radius += s;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (Ks.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Ri.copy(t.center).add(Ks)), this.expandByPoint(Ri.copy(t.center).sub(Ks))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const rn = /* @__PURE__ */ new I(), Zs = /* @__PURE__ */ new I(), Qi = /* @__PURE__ */ new I(), vn = /* @__PURE__ */ new I(), Js = /* @__PURE__ */ new I(), ts = /* @__PURE__ */ new I(), js = /* @__PURE__ */ new I();
class Po {
  constructor(t = new I(), e = new I(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  recast(t) {
    return this.origin.copy(this.at(t, rn)), this;
  }
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    const n = e.dot(this.direction);
    return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  distanceSqToPoint(t) {
    const e = rn.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (rn.copy(this.origin).addScaledVector(this.direction, e), rn.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, s) {
    Zs.copy(t).add(e).multiplyScalar(0.5), Qi.copy(e).sub(t).normalize(), vn.copy(this.origin).sub(Zs);
    const r = t.distanceTo(e) * 0.5, o = -this.direction.dot(Qi), a = vn.dot(this.direction), c = -vn.dot(Qi), l = vn.lengthSq(), h = Math.abs(1 - o * o);
    let u, f, p, g;
    if (h > 0)
      if (u = o * c - a, f = o * a - c, g = r * h, u >= 0)
        if (f >= -g)
          if (f <= g) {
            const x = 1 / h;
            u *= x, f *= x, p = u * (u + o * f + 2 * a) + f * (o * u + f + 2 * c) + l;
          } else
            f = r, u = Math.max(0, -(o * f + a)), p = -u * u + f * (f + 2 * c) + l;
        else
          f = -r, u = Math.max(0, -(o * f + a)), p = -u * u + f * (f + 2 * c) + l;
      else
        f <= -g ? (u = Math.max(0, -(-o * r + a)), f = u > 0 ? -r : Math.min(Math.max(-r, -c), r), p = -u * u + f * (f + 2 * c) + l) : f <= g ? (u = 0, f = Math.min(Math.max(-r, -c), r), p = f * (f + 2 * c) + l) : (u = Math.max(0, -(o * r + a)), f = u > 0 ? r : Math.min(Math.max(-r, -c), r), p = -u * u + f * (f + 2 * c) + l);
    else
      f = o > 0 ? -r : r, u = Math.max(0, -(o * f + a)), p = -u * u + f * (f + 2 * c) + l;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), s && s.copy(Zs).addScaledVector(Qi, f), p;
  }
  intersectSphere(t, e) {
    rn.subVectors(t.center, this.origin);
    const n = rn.dot(this.direction), s = rn.dot(rn) - n * n, r = t.radius * t.radius;
    if (s > r) return null;
    const o = Math.sqrt(r - s), a = n - o, c = n + o;
    return c < 0 ? null : a < 0 ? this.at(c, e) : this.at(a, e);
  }
  intersectsSphere(t) {
    return this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  distanceToPlane(t) {
    const e = t.normal.dot(this.direction);
    if (e === 0)
      return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    const n = -(this.origin.dot(t.normal) + t.constant) / e;
    return n >= 0 ? n : null;
  }
  intersectPlane(t, e) {
    const n = this.distanceToPlane(t);
    return n === null ? null : this.at(n, e);
  }
  intersectsPlane(t) {
    const e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  intersectBox(t, e) {
    let n, s, r, o, a, c;
    const l = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, f = this.origin;
    return l >= 0 ? (n = (t.min.x - f.x) * l, s = (t.max.x - f.x) * l) : (n = (t.max.x - f.x) * l, s = (t.min.x - f.x) * l), h >= 0 ? (r = (t.min.y - f.y) * h, o = (t.max.y - f.y) * h) : (r = (t.max.y - f.y) * h, o = (t.min.y - f.y) * h), n > o || r > s || ((r > n || isNaN(n)) && (n = r), (o < s || isNaN(s)) && (s = o), u >= 0 ? (a = (t.min.z - f.z) * u, c = (t.max.z - f.z) * u) : (a = (t.max.z - f.z) * u, c = (t.min.z - f.z) * u), n > c || a > s) || ((a > n || n !== n) && (n = a), (c < s || s !== s) && (s = c), s < 0) ? null : this.at(n >= 0 ? n : s, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, rn) !== null;
  }
  intersectTriangle(t, e, n, s, r) {
    Js.subVectors(e, t), ts.subVectors(n, t), js.crossVectors(Js, ts);
    let o = this.direction.dot(js), a;
    if (o > 0) {
      if (s) return null;
      a = 1;
    } else if (o < 0)
      a = -1, o = -o;
    else
      return null;
    vn.subVectors(this.origin, t);
    const c = a * this.direction.dot(ts.crossVectors(vn, ts));
    if (c < 0)
      return null;
    const l = a * this.direction.dot(Js.cross(vn));
    if (l < 0 || c + l > o)
      return null;
    const h = -a * vn.dot(js);
    return h < 0 ? null : this.at(h / o, r);
  }
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class Ft {
  constructor(t, e, n, s, r, o, a, c, l, h, u, f, p, g, x, m) {
    Ft.prototype.isMatrix4 = !0, this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, s, r, o, a, c, l, h, u, f, p, g, x, m);
  }
  set(t, e, n, s, r, o, a, c, l, h, u, f, p, g, x, m) {
    const d = this.elements;
    return d[0] = t, d[4] = e, d[8] = n, d[12] = s, d[1] = r, d[5] = o, d[9] = a, d[13] = c, d[2] = l, d[6] = h, d[10] = u, d[14] = f, d[3] = p, d[7] = g, d[11] = x, d[15] = m, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  clone() {
    return new Ft().fromArray(this.elements);
  }
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9], e[10] = n[10], e[11] = n[11], e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this;
  }
  copyPosition(t) {
    const e = this.elements, n = t.elements;
    return e[12] = n[12], e[13] = n[13], e[14] = n[14], this;
  }
  setFromMatrix3(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[3],
      e[6],
      0,
      e[1],
      e[4],
      e[7],
      0,
      e[2],
      e[5],
      e[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(t, e, n) {
    return this.set(
      t.x,
      e.x,
      n.x,
      0,
      t.y,
      e.y,
      n.y,
      0,
      t.z,
      e.z,
      n.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractRotation(t) {
    const e = this.elements, n = t.elements, s = 1 / Kn.setFromMatrixColumn(t, 0).length(), r = 1 / Kn.setFromMatrixColumn(t, 1).length(), o = 1 / Kn.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * s, e[1] = n[1] * s, e[2] = n[2] * s, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * o, e[9] = n[9] * o, e[10] = n[10] * o, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, s = t.y, r = t.z, o = Math.cos(n), a = Math.sin(n), c = Math.cos(s), l = Math.sin(s), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      const f = o * h, p = o * u, g = a * h, x = a * u;
      e[0] = c * h, e[4] = -c * u, e[8] = l, e[1] = p + g * l, e[5] = f - x * l, e[9] = -a * c, e[2] = x - f * l, e[6] = g + p * l, e[10] = o * c;
    } else if (t.order === "YXZ") {
      const f = c * h, p = c * u, g = l * h, x = l * u;
      e[0] = f + x * a, e[4] = g * a - p, e[8] = o * l, e[1] = o * u, e[5] = o * h, e[9] = -a, e[2] = p * a - g, e[6] = x + f * a, e[10] = o * c;
    } else if (t.order === "ZXY") {
      const f = c * h, p = c * u, g = l * h, x = l * u;
      e[0] = f - x * a, e[4] = -o * u, e[8] = g + p * a, e[1] = p + g * a, e[5] = o * h, e[9] = x - f * a, e[2] = -o * l, e[6] = a, e[10] = o * c;
    } else if (t.order === "ZYX") {
      const f = o * h, p = o * u, g = a * h, x = a * u;
      e[0] = c * h, e[4] = g * l - p, e[8] = f * l + x, e[1] = c * u, e[5] = x * l + f, e[9] = p * l - g, e[2] = -l, e[6] = a * c, e[10] = o * c;
    } else if (t.order === "YZX") {
      const f = o * c, p = o * l, g = a * c, x = a * l;
      e[0] = c * h, e[4] = x - f * u, e[8] = g * u + p, e[1] = u, e[5] = o * h, e[9] = -a * h, e[2] = -l * h, e[6] = p * u + g, e[10] = f - x * u;
    } else if (t.order === "XZY") {
      const f = o * c, p = o * l, g = a * c, x = a * l;
      e[0] = c * h, e[4] = -u, e[8] = l * h, e[1] = f * u + x, e[5] = o * h, e[9] = p * u - g, e[2] = g * u - p, e[6] = a * h, e[10] = x * u + f;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(kh, t, Vh);
  }
  lookAt(t, e, n) {
    const s = this.elements;
    return Pe.subVectors(t, e), Pe.lengthSq() === 0 && (Pe.z = 1), Pe.normalize(), xn.crossVectors(n, Pe), xn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Pe.x += 1e-4 : Pe.z += 1e-4, Pe.normalize(), xn.crossVectors(n, Pe)), xn.normalize(), es.crossVectors(Pe, xn), s[0] = xn.x, s[4] = es.x, s[8] = Pe.x, s[1] = xn.y, s[5] = es.y, s[9] = Pe.y, s[2] = xn.z, s[6] = es.z, s[10] = Pe.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, s = e.elements, r = this.elements, o = n[0], a = n[4], c = n[8], l = n[12], h = n[1], u = n[5], f = n[9], p = n[13], g = n[2], x = n[6], m = n[10], d = n[14], T = n[3], E = n[7], y = n[11], R = n[15], w = s[0], A = s[4], C = s[8], _ = s[12], M = s[1], P = s[5], F = s[9], O = s[13], G = s[2], q = s[6], V = s[10], Z = s[14], k = s[3], nt = s[7], j = s[11], _t = s[15];
    return r[0] = o * w + a * M + c * G + l * k, r[4] = o * A + a * P + c * q + l * nt, r[8] = o * C + a * F + c * V + l * j, r[12] = o * _ + a * O + c * Z + l * _t, r[1] = h * w + u * M + f * G + p * k, r[5] = h * A + u * P + f * q + p * nt, r[9] = h * C + u * F + f * V + p * j, r[13] = h * _ + u * O + f * Z + p * _t, r[2] = g * w + x * M + m * G + d * k, r[6] = g * A + x * P + m * q + d * nt, r[10] = g * C + x * F + m * V + d * j, r[14] = g * _ + x * O + m * Z + d * _t, r[3] = T * w + E * M + y * G + R * k, r[7] = T * A + E * P + y * q + R * nt, r[11] = T * C + E * F + y * V + R * j, r[15] = T * _ + E * O + y * Z + R * _t, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], s = t[8], r = t[12], o = t[1], a = t[5], c = t[9], l = t[13], h = t[2], u = t[6], f = t[10], p = t[14], g = t[3], x = t[7], m = t[11], d = t[15];
    return g * (+r * c * u - s * l * u - r * a * f + n * l * f + s * a * p - n * c * p) + x * (+e * c * p - e * l * f + r * o * f - s * o * p + s * l * h - r * c * h) + m * (+e * l * u - e * a * p - r * o * u + n * o * p + r * a * h - n * l * h) + d * (-s * a * h - e * c * u + e * a * f + s * o * u - n * o * f + n * c * h);
  }
  transpose() {
    const t = this.elements;
    let e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(t, e, n) {
    const s = this.elements;
    return t.isVector3 ? (s[12] = t.x, s[13] = t.y, s[14] = t.z) : (s[12] = t, s[13] = e, s[14] = n), this;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], c = t[6], l = t[7], h = t[8], u = t[9], f = t[10], p = t[11], g = t[12], x = t[13], m = t[14], d = t[15], T = u * m * l - x * f * l + x * c * p - a * m * p - u * c * d + a * f * d, E = g * f * l - h * m * l - g * c * p + o * m * p + h * c * d - o * f * d, y = h * x * l - g * u * l + g * a * p - o * x * p - h * a * d + o * u * d, R = g * u * c - h * x * c - g * a * f + o * x * f + h * a * m - o * u * m, w = e * T + n * E + s * y + r * R;
    if (w === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const A = 1 / w;
    return t[0] = T * A, t[1] = (x * f * r - u * m * r - x * s * p + n * m * p + u * s * d - n * f * d) * A, t[2] = (a * m * r - x * c * r + x * s * l - n * m * l - a * s * d + n * c * d) * A, t[3] = (u * c * r - a * f * r - u * s * l + n * f * l + a * s * p - n * c * p) * A, t[4] = E * A, t[5] = (h * m * r - g * f * r + g * s * p - e * m * p - h * s * d + e * f * d) * A, t[6] = (g * c * r - o * m * r - g * s * l + e * m * l + o * s * d - e * c * d) * A, t[7] = (o * f * r - h * c * r + h * s * l - e * f * l - o * s * p + e * c * p) * A, t[8] = y * A, t[9] = (g * u * r - h * x * r - g * n * p + e * x * p + h * n * d - e * u * d) * A, t[10] = (o * x * r - g * a * r + g * n * l - e * x * l - o * n * d + e * a * d) * A, t[11] = (h * a * r - o * u * r - h * n * l + e * u * l + o * n * p - e * a * p) * A, t[12] = R * A, t[13] = (h * x * s - g * u * s + g * n * f - e * x * f - h * n * m + e * u * m) * A, t[14] = (g * a * s - o * x * s - g * n * c + e * x * c + o * n * m - e * a * m) * A, t[15] = (o * u * s - h * a * s + h * n * c - e * u * c - o * n * f + e * a * f) * A, this;
  }
  scale(t) {
    const e = this.elements, n = t.x, s = t.y, r = t.z;
    return e[0] *= n, e[4] *= s, e[8] *= r, e[1] *= n, e[5] *= s, e[9] *= r, e[2] *= n, e[6] *= s, e[10] *= r, e[3] *= n, e[7] *= s, e[11] *= r, this;
  }
  getMaxScaleOnAxis() {
    const t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, n, s));
  }
  makeTranslation(t, e, n) {
    return t.isVector3 ? this.set(
      1,
      0,
      0,
      t.x,
      0,
      1,
      0,
      t.y,
      0,
      0,
      1,
      t.z,
      0,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      0,
      t,
      0,
      1,
      0,
      e,
      0,
      0,
      1,
      n,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationX(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationY(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      0,
      n,
      0,
      0,
      1,
      0,
      0,
      -n,
      0,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationZ(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationAxis(t, e) {
    const n = Math.cos(e), s = Math.sin(e), r = 1 - n, o = t.x, a = t.y, c = t.z, l = r * o, h = r * a;
    return this.set(
      l * o + n,
      l * a - s * c,
      l * c + s * a,
      0,
      l * a + s * c,
      h * a + n,
      h * c - s * o,
      0,
      l * c - s * a,
      h * c + s * o,
      r * c * c + n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(t, e, n) {
    return this.set(
      t,
      0,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      0,
      n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeShear(t, e, n, s, r, o) {
    return this.set(
      1,
      n,
      r,
      0,
      t,
      1,
      o,
      0,
      e,
      s,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  compose(t, e, n) {
    const s = this.elements, r = e._x, o = e._y, a = e._z, c = e._w, l = r + r, h = o + o, u = a + a, f = r * l, p = r * h, g = r * u, x = o * h, m = o * u, d = a * u, T = c * l, E = c * h, y = c * u, R = n.x, w = n.y, A = n.z;
    return s[0] = (1 - (x + d)) * R, s[1] = (p + y) * R, s[2] = (g - E) * R, s[3] = 0, s[4] = (p - y) * w, s[5] = (1 - (f + d)) * w, s[6] = (m + T) * w, s[7] = 0, s[8] = (g + E) * A, s[9] = (m - T) * A, s[10] = (1 - (f + x)) * A, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this;
  }
  decompose(t, e, n) {
    const s = this.elements;
    let r = Kn.set(s[0], s[1], s[2]).length();
    const o = Kn.set(s[4], s[5], s[6]).length(), a = Kn.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (r = -r), t.x = s[12], t.y = s[13], t.z = s[14], He.copy(this);
    const l = 1 / r, h = 1 / o, u = 1 / a;
    return He.elements[0] *= l, He.elements[1] *= l, He.elements[2] *= l, He.elements[4] *= h, He.elements[5] *= h, He.elements[6] *= h, He.elements[8] *= u, He.elements[9] *= u, He.elements[10] *= u, e.setFromRotationMatrix(He), n.x = r, n.y = o, n.z = a, this;
  }
  makePerspective(t, e, n, s, r, o, a = un) {
    const c = this.elements, l = 2 * r / (e - t), h = 2 * r / (n - s), u = (e + t) / (e - t), f = (n + s) / (n - s);
    let p, g;
    if (a === un)
      p = -(o + r) / (o - r), g = -2 * o * r / (o - r);
    else if (a === Is)
      p = -o / (o - r), g = -o * r / (o - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return c[0] = l, c[4] = 0, c[8] = u, c[12] = 0, c[1] = 0, c[5] = h, c[9] = f, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = p, c[14] = g, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
  }
  makeOrthographic(t, e, n, s, r, o, a = un) {
    const c = this.elements, l = 1 / (e - t), h = 1 / (n - s), u = 1 / (o - r), f = (e + t) * l, p = (n + s) * h;
    let g, x;
    if (a === un)
      g = (o + r) * u, x = -2 * u;
    else if (a === Is)
      g = r * u, x = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return c[0] = 2 * l, c[4] = 0, c[8] = 0, c[12] = -f, c[1] = 0, c[5] = 2 * h, c[9] = 0, c[13] = -p, c[2] = 0, c[6] = 0, c[10] = x, c[14] = -g, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
  }
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let s = 0; s < 16; s++)
      if (e[s] !== n[s]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 16; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t[e + 9] = n[9], t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], t[e + 15] = n[15], t;
  }
}
const Kn = /* @__PURE__ */ new I(), He = /* @__PURE__ */ new Ft(), kh = /* @__PURE__ */ new I(0, 0, 0), Vh = /* @__PURE__ */ new I(1, 1, 1), xn = /* @__PURE__ */ new I(), es = /* @__PURE__ */ new I(), Pe = /* @__PURE__ */ new I(), aa = /* @__PURE__ */ new Ft(), ca = /* @__PURE__ */ new tn();
class $e {
  constructor(t = 0, e = 0, n = 0, s = $e.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = t, this._y = e, this._z = n, this._order = s;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  set(t, e, n, s = this._order) {
    return this._x = t, this._y = e, this._z = n, this._order = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, e = this._order, n = !0) {
    const s = t.elements, r = s[0], o = s[4], a = s[8], c = s[1], l = s[5], h = s[9], u = s[2], f = s[6], p = s[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(Nt(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-h, p), this._z = Math.atan2(-o, r)) : (this._x = Math.atan2(f, l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Nt(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(a, p), this._z = Math.atan2(c, l)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Nt(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._y = Math.atan2(-u, p), this._z = Math.atan2(-o, l)) : (this._y = 0, this._z = Math.atan2(c, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Nt(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(f, p), this._z = Math.atan2(c, r)) : (this._x = 0, this._z = Math.atan2(-o, l));
        break;
      case "YZX":
        this._z = Math.asin(Nt(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-h, l), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(a, p));
        break;
      case "XZY":
        this._z = Math.asin(-Nt(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(f, l), this._y = Math.atan2(a, r)) : (this._x = Math.atan2(-h, p), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return aa.makeRotationFromQuaternion(t), this.setFromRotationMatrix(aa, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return ca.setFromEuler(this), this.setFromQuaternion(ca, t);
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
$e.DEFAULT_ORDER = "XYZ";
class Lo {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
}
let Hh = 0;
const la = /* @__PURE__ */ new I(), Zn = /* @__PURE__ */ new tn(), on = /* @__PURE__ */ new Ft(), ns = /* @__PURE__ */ new I(), Ci = /* @__PURE__ */ new I(), Gh = /* @__PURE__ */ new I(), Wh = /* @__PURE__ */ new tn(), ha = /* @__PURE__ */ new I(1, 0, 0), ua = /* @__PURE__ */ new I(0, 1, 0), da = /* @__PURE__ */ new I(0, 0, 1), fa = { type: "added" }, Xh = { type: "removed" }, Jn = { type: "childadded", child: null }, Qs = { type: "childremoved", child: null };
class me extends yi {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: Hh++ }), this.uuid = Qe(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = me.DEFAULT_UP.clone();
    const t = new I(), e = new $e(), n = new tn(), s = new I(1, 1, 1);
    function r() {
      n.setFromEuler(e, !1);
    }
    function o() {
      e.setFromQuaternion(n, void 0, !1);
    }
    e._onChange(r), n._onChange(o), Object.defineProperties(this, {
      position: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: n
      },
      scale: {
        configurable: !0,
        enumerable: !0,
        value: s
      },
      modelViewMatrix: {
        value: new Ft()
      },
      normalMatrix: {
        value: new Lt()
      }
    }), this.matrix = new Ft(), this.matrixWorld = new Ft(), this.matrixAutoUpdate = me.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Lo(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, !0);
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  rotateOnAxis(t, e) {
    return Zn.setFromAxisAngle(t, e), this.quaternion.multiply(Zn), this;
  }
  rotateOnWorldAxis(t, e) {
    return Zn.setFromAxisAngle(t, e), this.quaternion.premultiply(Zn), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(ha, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(ua, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(da, t);
  }
  translateOnAxis(t, e) {
    return la.copy(t).applyQuaternion(this.quaternion), this.position.add(la.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(ha, t);
  }
  translateY(t) {
    return this.translateOnAxis(ua, t);
  }
  translateZ(t) {
    return this.translateOnAxis(da, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(on.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? ns.copy(t) : ns.set(t, e, n);
    const s = this.parent;
    this.updateWorldMatrix(!0, !1), Ci.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? on.lookAt(Ci, ns, this.up) : on.lookAt(ns, Ci, this.up), this.quaternion.setFromRotationMatrix(on), s && (on.extractRotation(s.matrixWorld), Zn.setFromRotationMatrix(on), this.quaternion.premultiply(Zn.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(fa), Jn.child = t, this.dispatchEvent(Jn), Jn.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(Xh), Qs.child = t, this.dispatchEvent(Qs), Qs.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), on.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), on.multiply(t.parent.matrixWorld)), t.applyMatrix4(on), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(fa), Jn.child = t, this.dispatchEvent(Jn), Jn.child = null, this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let n = 0, s = this.children.length; n < s; n++) {
      const o = this.children[n].getObjectByProperty(t, e);
      if (o !== void 0)
        return o;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    const s = this.children;
    for (let r = 0, o = s.length; r < o; r++)
      s[r].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ci, t, Gh), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ci, Wh, t), t;
  }
  getWorldDirection(t) {
    this.updateWorldMatrix(!0, !1);
    const e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {
  }
  traverse(t) {
    t(this);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++)
      e[n].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === !1) return;
    t(this);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++)
      e[n].traverseVisible(t);
  }
  traverseAncestors(t) {
    const e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++)
      e[n].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, e) {
    const n = this.parent;
    if (t === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), e === !0) {
      const s = this.children;
      for (let r = 0, o = s.length; r < o; r++)
        s[r].updateWorldMatrix(!1, !0);
    }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string", n = {};
    e && (t = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, n.metadata = {
      version: 4.6,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const s = {};
    s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.castShadow === !0 && (s.castShadow = !0), this.receiveShadow === !0 && (s.receiveShadow = !0), this.visible === !1 && (s.visible = !1), this.frustumCulled === !1 && (s.frustumCulled = !1), this.renderOrder !== 0 && (s.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.visibility = this._visibility, s.active = this._active, s.bounds = this._bounds.map((a) => ({
      boxInitialized: a.boxInitialized,
      boxMin: a.box.min.toArray(),
      boxMax: a.box.max.toArray(),
      sphereInitialized: a.sphereInitialized,
      sphereRadius: a.sphere.radius,
      sphereCenter: a.sphere.center.toArray()
    })), s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.geometryCount = this._geometryCount, s.matricesTexture = this._matricesTexture.toJSON(t), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (s.boundingSphere = {
      center: s.boundingSphere.center.toArray(),
      radius: s.boundingSphere.radius
    }), this.boundingBox !== null && (s.boundingBox = {
      min: s.boundingBox.min.toArray(),
      max: s.boundingBox.max.toArray()
    }));
    function r(a, c) {
      return a[c.uuid] === void 0 && (a[c.uuid] = c.toJSON(t)), c.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (s.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(t.geometries, this.geometry);
      const a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        const c = a.shapes;
        if (Array.isArray(c))
          for (let l = 0, h = c.length; l < h; l++) {
            const u = c[l];
            r(t.shapes, u);
          }
        else
          r(t.shapes, c);
      }
    }
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const a = [];
        for (let c = 0, l = this.material.length; c < l; c++)
          a.push(r(t.materials, this.material[c]));
        s.material = a;
      } else
        s.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let a = 0; a < this.children.length; a++)
        s.children.push(this.children[a].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const c = this.animations[a];
        s.animations.push(r(t.animations, c));
      }
    }
    if (e) {
      const a = o(t.geometries), c = o(t.materials), l = o(t.textures), h = o(t.images), u = o(t.shapes), f = o(t.skeletons), p = o(t.animations), g = o(t.nodes);
      a.length > 0 && (n.geometries = a), c.length > 0 && (n.materials = c), l.length > 0 && (n.textures = l), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), f.length > 0 && (n.skeletons = f), p.length > 0 && (n.animations = p), g.length > 0 && (n.nodes = g);
    }
    return n.object = s, n;
    function o(a) {
      const c = [];
      for (const l in a) {
        const h = a[l];
        delete h.metadata, c.push(h);
      }
      return c;
    }
  }
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  copy(t, e = !0) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === !0)
      for (let n = 0; n < t.children.length; n++) {
        const s = t.children[n];
        this.add(s.clone());
      }
    return this;
  }
}
me.DEFAULT_UP = /* @__PURE__ */ new I(0, 1, 0);
me.DEFAULT_MATRIX_AUTO_UPDATE = !0;
me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const Ge = /* @__PURE__ */ new I(), an = /* @__PURE__ */ new I(), tr = /* @__PURE__ */ new I(), cn = /* @__PURE__ */ new I(), jn = /* @__PURE__ */ new I(), Qn = /* @__PURE__ */ new I(), pa = /* @__PURE__ */ new I(), er = /* @__PURE__ */ new I(), nr = /* @__PURE__ */ new I(), ir = /* @__PURE__ */ new I(), sr = /* @__PURE__ */ new ee(), rr = /* @__PURE__ */ new ee(), or = /* @__PURE__ */ new ee();
class De {
  constructor(t = new I(), e = new I(), n = new I()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, s) {
    s.subVectors(n, e), Ge.subVectors(t, e), s.cross(Ge);
    const r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(t, e, n, s, r) {
    Ge.subVectors(s, e), an.subVectors(n, e), tr.subVectors(t, e);
    const o = Ge.dot(Ge), a = Ge.dot(an), c = Ge.dot(tr), l = an.dot(an), h = an.dot(tr), u = o * l - a * a;
    if (u === 0)
      return r.set(0, 0, 0), null;
    const f = 1 / u, p = (l * c - a * h) * f, g = (o * h - a * c) * f;
    return r.set(1 - p - g, g, p);
  }
  static containsPoint(t, e, n, s) {
    return this.getBarycoord(t, e, n, s, cn) === null ? !1 : cn.x >= 0 && cn.y >= 0 && cn.x + cn.y <= 1;
  }
  static getInterpolation(t, e, n, s, r, o, a, c) {
    return this.getBarycoord(t, e, n, s, cn) === null ? (c.x = 0, c.y = 0, "z" in c && (c.z = 0), "w" in c && (c.w = 0), null) : (c.setScalar(0), c.addScaledVector(r, cn.x), c.addScaledVector(o, cn.y), c.addScaledVector(a, cn.z), c);
  }
  static getInterpolatedAttribute(t, e, n, s, r, o) {
    return sr.setScalar(0), rr.setScalar(0), or.setScalar(0), sr.fromBufferAttribute(t, e), rr.fromBufferAttribute(t, n), or.fromBufferAttribute(t, s), o.setScalar(0), o.addScaledVector(sr, r.x), o.addScaledVector(rr, r.y), o.addScaledVector(or, r.z), o;
  }
  static isFrontFacing(t, e, n, s) {
    return Ge.subVectors(n, e), an.subVectors(t, e), Ge.cross(an).dot(s) < 0;
  }
  set(t, e, n) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
  }
  setFromPointsAndIndices(t, e, n, s) {
    return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this;
  }
  setFromAttributeAndIndices(t, e, n, s) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, s), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  getArea() {
    return Ge.subVectors(this.c, this.b), an.subVectors(this.a, this.b), Ge.cross(an).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return De.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return De.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, s, r) {
    return De.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
  }
  containsPoint(t) {
    return De.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return De.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a, s = this.b, r = this.c;
    let o, a;
    jn.subVectors(s, n), Qn.subVectors(r, n), er.subVectors(t, n);
    const c = jn.dot(er), l = Qn.dot(er);
    if (c <= 0 && l <= 0)
      return e.copy(n);
    nr.subVectors(t, s);
    const h = jn.dot(nr), u = Qn.dot(nr);
    if (h >= 0 && u <= h)
      return e.copy(s);
    const f = c * u - h * l;
    if (f <= 0 && c >= 0 && h <= 0)
      return o = c / (c - h), e.copy(n).addScaledVector(jn, o);
    ir.subVectors(t, r);
    const p = jn.dot(ir), g = Qn.dot(ir);
    if (g >= 0 && p <= g)
      return e.copy(r);
    const x = p * l - c * g;
    if (x <= 0 && l >= 0 && g <= 0)
      return a = l / (l - g), e.copy(n).addScaledVector(Qn, a);
    const m = h * g - p * u;
    if (m <= 0 && u - h >= 0 && p - g >= 0)
      return pa.subVectors(r, s), a = (u - h) / (u - h + (p - g)), e.copy(s).addScaledVector(pa, a);
    const d = 1 / (m + x + f);
    return o = x * d, a = f * d, e.copy(n).addScaledVector(jn, o).addScaledVector(Qn, a);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const Uc = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, Mn = { h: 0, s: 0, l: 0 }, is = { h: 0, s: 0, l: 0 };
function ar(i, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? i + (t - i) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i + (t - i) * 6 * (2 / 3 - e) : i;
}
class Bt {
  constructor(t, e, n) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n);
  }
  set(t, e, n) {
    if (e === void 0 && n === void 0) {
      const s = t;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else
      this.setRGB(t, e, n);
    return this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t, e = he) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, qt.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, s = qt.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, qt.toWorkingColorSpace(this, s), this;
  }
  setHSL(t, e, n, s = qt.workingColorSpace) {
    if (t = Co(t, 1), e = Nt(e, 0, 1), n = Nt(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e, o = 2 * n - r;
      this.r = ar(o, r, t + 1 / 3), this.g = ar(o, r, t), this.b = ar(o, r, t - 1 / 3);
    }
    return qt.toWorkingColorSpace(this, s), this;
  }
  setStyle(t, e = he) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r;
      const o = s[1], a = s[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(r[4]), this.setRGB(
              Math.min(255, parseInt(r[1], 10)) / 255,
              Math.min(255, parseInt(r[2], 10)) / 255,
              Math.min(255, parseInt(r[3], 10)) / 255,
              e
            );
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(r[4]), this.setRGB(
              Math.min(100, parseInt(r[1], 10)) / 100,
              Math.min(100, parseInt(r[2], 10)) / 100,
              Math.min(100, parseInt(r[3], 10)) / 100,
              e
            );
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(r[4]), this.setHSL(
              parseFloat(r[1]) / 360,
              parseFloat(r[2]) / 100,
              parseFloat(r[3]) / 100,
              e
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + t);
      }
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      const r = s[1], o = r.length;
      if (o === 3)
        return this.setRGB(
          parseInt(r.charAt(0), 16) / 15,
          parseInt(r.charAt(1), 16) / 15,
          parseInt(r.charAt(2), 16) / 15,
          e
        );
      if (o === 6)
        return this.setHex(parseInt(r, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0)
      return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = he) {
    const n = Uc[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = fn(t.r), this.g = fn(t.g), this.b = fn(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = pi(t.r), this.g = pi(t.g), this.b = pi(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = he) {
    return qt.fromWorkingColorSpace(Me.copy(this), t), Math.round(Nt(Me.r * 255, 0, 255)) * 65536 + Math.round(Nt(Me.g * 255, 0, 255)) * 256 + Math.round(Nt(Me.b * 255, 0, 255));
  }
  getHexString(t = he) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = qt.workingColorSpace) {
    qt.fromWorkingColorSpace(Me.copy(this), e);
    const n = Me.r, s = Me.g, r = Me.b, o = Math.max(n, s, r), a = Math.min(n, s, r);
    let c, l;
    const h = (a + o) / 2;
    if (a === o)
      c = 0, l = 0;
    else {
      const u = o - a;
      switch (l = h <= 0.5 ? u / (o + a) : u / (2 - o - a), o) {
        case n:
          c = (s - r) / u + (s < r ? 6 : 0);
          break;
        case s:
          c = (r - n) / u + 2;
          break;
        case r:
          c = (n - s) / u + 4;
          break;
      }
      c /= 6;
    }
    return t.h = c, t.s = l, t.l = h, t;
  }
  getRGB(t, e = qt.workingColorSpace) {
    return qt.fromWorkingColorSpace(Me.copy(this), e), t.r = Me.r, t.g = Me.g, t.b = Me.b, t;
  }
  getStyle(t = he) {
    qt.fromWorkingColorSpace(Me.copy(this), t);
    const e = Me.r, n = Me.g, s = Me.b;
    return t !== he ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(Mn), this.setHSL(Mn.h + t, Mn.s + e, Mn.l + n);
  }
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  lerpColors(t, e, n) {
    return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, this;
  }
  lerpHSL(t, e) {
    this.getHSL(Mn), t.getHSL(is);
    const n = Fi(Mn.h, is.h, e), s = Fi(Mn.s, is.s, e), r = Fi(Mn.l, is.l, e);
    return this.setHSL(n, s, r), this;
  }
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  applyMatrix3(t) {
    const e = this.r, n = this.g, s = this.b, r = t.elements;
    return this.r = r[0] * e + r[3] * n + r[6] * s, this.g = r[1] * e + r[4] * n + r[7] * s, this.b = r[2] * e + r[5] * n + r[8] * s, this;
  }
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const Me = /* @__PURE__ */ new Bt();
Bt.NAMES = Uc;
let Yh = 0;
class Ei extends yi {
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: Yh++ }), this.uuid = Qe(), this.name = "", this.type = "Material", this.blending = Bn, this.side = bn, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = Ir, this.blendDst = Dr, this.blendEquation = Fn, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Bt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = mi, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = ta, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Wn, this.stencilZFail = Wn, this.stencilZPass = Wn, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
  }
  // onBeforeRender and onBeforeCompile only supported in WebGLRenderer
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(t) {
    if (t !== void 0)
      for (const e in t) {
        const n = t[e];
        if (n === void 0) {
          console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
          continue;
        }
        const s = this[e];
        if (s === void 0) {
          console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
          continue;
        }
        s && s.isColor ? s.set(n) : s && s.isVector3 && n && n.isVector3 ? s.copy(n) : this[e] = n;
      }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    e && (t = {
      textures: {},
      images: {}
    });
    const n = {
      metadata: {
        version: 4.6,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(t).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(t).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(t).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(t).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(t).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== Bn && (n.blending = this.blending), this.side !== bn && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), this.blendSrc !== Ir && (n.blendSrc = this.blendSrc), this.blendDst !== Dr && (n.blendDst = this.blendDst), this.blendEquation !== Fn && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== mi && (n.depthFunc = this.depthFunc), this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== ta && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== Wn && (n.stencilFail = this.stencilFail), this.stencilZFail !== Wn && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== Wn && (n.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.wireframe === !0 && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function s(r) {
      const o = [];
      for (const a in r) {
        const c = r[a];
        delete c.metadata, o.push(c);
      }
      return o;
    }
    if (e) {
      const r = s(t.textures), o = s(t.images);
      r.length > 0 && (n.textures = r), o.length > 0 && (n.images = o);
    }
    return n;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
    const e = t.clippingPlanes;
    let n = null;
    if (e !== null) {
      const s = e.length;
      n = new Array(s);
      for (let r = 0; r !== s; ++r)
        n[r] = e[r].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  onBuild() {
    console.warn("Material: onBuild() has been removed.");
  }
}
class Wi extends Ei {
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new Bt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new $e(), this.combine = yo, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const ce = /* @__PURE__ */ new I(), ss = /* @__PURE__ */ new ut();
class qe {
  constructor(t, e, n = !1) {
    if (Array.isArray(t))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = n, this.usage = _o, this.updateRanges = [], this.gpuType = je, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this;
  }
  copyAt(t, e, n) {
    t *= this.itemSize, n *= e.itemSize;
    for (let s = 0, r = this.itemSize; s < r; s++)
      this.array[t + s] = e.array[n + s];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2)
      for (let e = 0, n = this.count; e < n; e++)
        ss.fromBufferAttribute(this, e), ss.applyMatrix3(t), this.setXY(e, ss.x, ss.y);
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        ce.fromBufferAttribute(this, e), ce.applyMatrix3(t), this.setXYZ(e, ce.x, ce.y, ce.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      ce.fromBufferAttribute(this, e), ce.applyMatrix4(t), this.setXYZ(e, ce.x, ce.y, ce.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      ce.fromBufferAttribute(this, e), ce.applyNormalMatrix(t), this.setXYZ(e, ce.x, ce.y, ce.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      ce.fromBufferAttribute(this, e), ce.transformDirection(t), this.setXYZ(e, ce.x, ce.y, ce.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = Ye(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = Jt(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = Ye(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = Jt(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = Ye(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = Jt(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = Ye(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = Jt(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = Ye(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = Jt(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = Jt(e, this.array), n = Jt(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, s) {
    return t *= this.itemSize, this.normalized && (e = Jt(e, this.array), n = Jt(n, this.array), s = Jt(s, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t *= this.itemSize, this.normalized && (e = Jt(e, this.array), n = Jt(n, this.array), s = Jt(s, this.array), r = Jt(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this.array[t + 3] = r, this;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const t = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (t.name = this.name), this.usage !== _o && (t.usage = this.usage), t;
  }
}
class Io extends qe {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class Nc extends qe {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class _e extends qe {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let qh = 0;
const Be = /* @__PURE__ */ new Ft(), cr = /* @__PURE__ */ new me(), ti = /* @__PURE__ */ new I(), Le = /* @__PURE__ */ new Hn(), Pi = /* @__PURE__ */ new Hn(), fe = /* @__PURE__ */ new I();
class Ke extends yi {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: qh++ }), this.uuid = Qe(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (Lc(t) ? Nc : Io)(t, 1) : this.index = t, this;
  }
  setIndirect(t) {
    return this.indirect = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(t) {
    return this.attributes[t];
  }
  setAttribute(t, e) {
    return this.attributes[t] = e, this;
  }
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  addGroup(t, e, n = 0) {
    this.groups.push({
      start: t,
      count: e,
      materialIndex: n
    });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(t, e) {
    this.drawRange.start = t, this.drawRange.count = e;
  }
  applyMatrix4(t) {
    const e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = !0);
    const n = this.attributes.normal;
    if (n !== void 0) {
      const r = new Lt().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = !0;
    }
    const s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(t), s.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return Be.makeRotationFromQuaternion(t), this.applyMatrix4(Be), this;
  }
  rotateX(t) {
    return Be.makeRotationX(t), this.applyMatrix4(Be), this;
  }
  rotateY(t) {
    return Be.makeRotationY(t), this.applyMatrix4(Be), this;
  }
  rotateZ(t) {
    return Be.makeRotationZ(t), this.applyMatrix4(Be), this;
  }
  translate(t, e, n) {
    return Be.makeTranslation(t, e, n), this.applyMatrix4(Be), this;
  }
  scale(t, e, n) {
    return Be.makeScale(t, e, n), this.applyMatrix4(Be), this;
  }
  lookAt(t) {
    return cr.lookAt(t), cr.updateMatrix(), this.applyMatrix4(cr.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(ti).negate(), this.translate(ti.x, ti.y, ti.z), this;
  }
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const n = [];
      for (let s = 0, r = t.length; s < r; s++) {
        const o = t[s];
        n.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new _e(n, 3));
    } else {
      const n = Math.min(t.length, e.count);
      for (let s = 0; s < n; s++) {
        const r = t[s];
        e.setXYZ(s, r.x, r.y, r.z || 0);
      }
      t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Hn());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new I(-1 / 0, -1 / 0, -1 / 0),
        new I(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e)
        for (let n = 0, s = e.length; n < s; n++) {
          const r = e[n];
          Le.setFromBufferAttribute(r), this.morphTargetsRelative ? (fe.addVectors(this.boundingBox.min, Le.min), this.boundingBox.expandByPoint(fe), fe.addVectors(this.boundingBox.max, Le.max), this.boundingBox.expandByPoint(fe)) : (this.boundingBox.expandByPoint(Le.min), this.boundingBox.expandByPoint(Le.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Gi());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new I(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if (Le.setFromBufferAttribute(t), e)
        for (let r = 0, o = e.length; r < o; r++) {
          const a = e[r];
          Pi.setFromBufferAttribute(a), this.morphTargetsRelative ? (fe.addVectors(Le.min, Pi.min), Le.expandByPoint(fe), fe.addVectors(Le.max, Pi.max), Le.expandByPoint(fe)) : (Le.expandByPoint(Pi.min), Le.expandByPoint(Pi.max));
        }
      Le.getCenter(n);
      let s = 0;
      for (let r = 0, o = t.count; r < o; r++)
        fe.fromBufferAttribute(t, r), s = Math.max(s, n.distanceToSquared(fe));
      if (e)
        for (let r = 0, o = e.length; r < o; r++) {
          const a = e[r], c = this.morphTargetsRelative;
          for (let l = 0, h = a.count; l < h; l++)
            fe.fromBufferAttribute(a, l), c && (ti.fromBufferAttribute(t, l), fe.add(ti)), s = Math.max(s, n.distanceToSquared(fe));
        }
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = e.position, s = e.normal, r = e.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new qe(new Float32Array(4 * n.count), 4));
    const o = this.getAttribute("tangent"), a = [], c = [];
    for (let C = 0; C < n.count; C++)
      a[C] = new I(), c[C] = new I();
    const l = new I(), h = new I(), u = new I(), f = new ut(), p = new ut(), g = new ut(), x = new I(), m = new I();
    function d(C, _, M) {
      l.fromBufferAttribute(n, C), h.fromBufferAttribute(n, _), u.fromBufferAttribute(n, M), f.fromBufferAttribute(r, C), p.fromBufferAttribute(r, _), g.fromBufferAttribute(r, M), h.sub(l), u.sub(l), p.sub(f), g.sub(f);
      const P = 1 / (p.x * g.y - g.x * p.y);
      isFinite(P) && (x.copy(h).multiplyScalar(g.y).addScaledVector(u, -p.y).multiplyScalar(P), m.copy(u).multiplyScalar(p.x).addScaledVector(h, -g.x).multiplyScalar(P), a[C].add(x), a[_].add(x), a[M].add(x), c[C].add(m), c[_].add(m), c[M].add(m));
    }
    let T = this.groups;
    T.length === 0 && (T = [{
      start: 0,
      count: t.count
    }]);
    for (let C = 0, _ = T.length; C < _; ++C) {
      const M = T[C], P = M.start, F = M.count;
      for (let O = P, G = P + F; O < G; O += 3)
        d(
          t.getX(O + 0),
          t.getX(O + 1),
          t.getX(O + 2)
        );
    }
    const E = new I(), y = new I(), R = new I(), w = new I();
    function A(C) {
      R.fromBufferAttribute(s, C), w.copy(R);
      const _ = a[C];
      E.copy(_), E.sub(R.multiplyScalar(R.dot(_))).normalize(), y.crossVectors(w, _);
      const P = y.dot(c[C]) < 0 ? -1 : 1;
      o.setXYZW(C, E.x, E.y, E.z, P);
    }
    for (let C = 0, _ = T.length; C < _; ++C) {
      const M = T[C], P = M.start, F = M.count;
      for (let O = P, G = P + F; O < G; O += 3)
        A(t.getX(O + 0)), A(t.getX(O + 1)), A(t.getX(O + 2));
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new qe(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let f = 0, p = n.count; f < p; f++)
          n.setXYZ(f, 0, 0, 0);
      const s = new I(), r = new I(), o = new I(), a = new I(), c = new I(), l = new I(), h = new I(), u = new I();
      if (t)
        for (let f = 0, p = t.count; f < p; f += 3) {
          const g = t.getX(f + 0), x = t.getX(f + 1), m = t.getX(f + 2);
          s.fromBufferAttribute(e, g), r.fromBufferAttribute(e, x), o.fromBufferAttribute(e, m), h.subVectors(o, r), u.subVectors(s, r), h.cross(u), a.fromBufferAttribute(n, g), c.fromBufferAttribute(n, x), l.fromBufferAttribute(n, m), a.add(h), c.add(h), l.add(h), n.setXYZ(g, a.x, a.y, a.z), n.setXYZ(x, c.x, c.y, c.z), n.setXYZ(m, l.x, l.y, l.z);
        }
      else
        for (let f = 0, p = e.count; f < p; f += 3)
          s.fromBufferAttribute(e, f + 0), r.fromBufferAttribute(e, f + 1), o.fromBufferAttribute(e, f + 2), h.subVectors(o, r), u.subVectors(s, r), h.cross(u), n.setXYZ(f + 0, h.x, h.y, h.z), n.setXYZ(f + 1, h.x, h.y, h.z), n.setXYZ(f + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++)
      fe.fromBufferAttribute(t, e), fe.normalize(), t.setXYZ(e, fe.x, fe.y, fe.z);
  }
  toNonIndexed() {
    function t(a, c) {
      const l = a.array, h = a.itemSize, u = a.normalized, f = new l.constructor(c.length * h);
      let p = 0, g = 0;
      for (let x = 0, m = c.length; x < m; x++) {
        a.isInterleavedBufferAttribute ? p = c[x] * a.data.stride + a.offset : p = c[x] * h;
        for (let d = 0; d < h; d++)
          f[g++] = l[p++];
      }
      return new qe(f, h, u);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new Ke(), n = this.index.array, s = this.attributes;
    for (const a in s) {
      const c = s[a], l = t(c, n);
      e.setAttribute(a, l);
    }
    const r = this.morphAttributes;
    for (const a in r) {
      const c = [], l = r[a];
      for (let h = 0, u = l.length; h < u; h++) {
        const f = l[h], p = t(f, n);
        c.push(p);
      }
      e.morphAttributes[a] = c;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    const o = this.groups;
    for (let a = 0, c = o.length; a < c; a++) {
      const l = o[a];
      e.addGroup(l.start, l.count, l.materialIndex);
    }
    return e;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) {
      const c = this.parameters;
      for (const l in c)
        c[l] !== void 0 && (t[l] = c[l]);
      return t;
    }
    t.data = { attributes: {} };
    const e = this.index;
    e !== null && (t.data.index = {
      type: e.array.constructor.name,
      array: Array.prototype.slice.call(e.array)
    });
    const n = this.attributes;
    for (const c in n) {
      const l = n[c];
      t.data.attributes[c] = l.toJSON(t.data);
    }
    const s = {};
    let r = !1;
    for (const c in this.morphAttributes) {
      const l = this.morphAttributes[c], h = [];
      for (let u = 0, f = l.length; u < f; u++) {
        const p = l[u];
        h.push(p.toJSON(t.data));
      }
      h.length > 0 && (s[c] = h, r = !0);
    }
    r && (t.data.morphAttributes = s, t.data.morphTargetsRelative = this.morphTargetsRelative);
    const o = this.groups;
    o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o)));
    const a = this.boundingSphere;
    return a !== null && (t.data.boundingSphere = {
      center: a.center.toArray(),
      radius: a.radius
    }), t;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const e = {};
    this.name = t.name;
    const n = t.index;
    n !== null && this.setIndex(n.clone(e));
    const s = t.attributes;
    for (const l in s) {
      const h = s[l];
      this.setAttribute(l, h.clone(e));
    }
    const r = t.morphAttributes;
    for (const l in r) {
      const h = [], u = r[l];
      for (let f = 0, p = u.length; f < p; f++)
        h.push(u[f].clone(e));
      this.morphAttributes[l] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    const o = t.groups;
    for (let l = 0, h = o.length; l < h; l++) {
      const u = o[l];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    const a = t.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    const c = t.boundingSphere;
    return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const ma = /* @__PURE__ */ new Ft(), Pn = /* @__PURE__ */ new Po(), rs = /* @__PURE__ */ new Gi(), ga = /* @__PURE__ */ new I(), os = /* @__PURE__ */ new I(), as = /* @__PURE__ */ new I(), cs = /* @__PURE__ */ new I(), lr = /* @__PURE__ */ new I(), ls = /* @__PURE__ */ new I(), _a = /* @__PURE__ */ new I(), hs = /* @__PURE__ */ new I();
class ye extends me {
  constructor(t = new Ke(), e = new Wi()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = s.length; r < o; r++) {
          const a = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    const n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, o = n.morphTargetsRelative;
    e.fromBufferAttribute(s, t);
    const a = this.morphTargetInfluences;
    if (r && a) {
      ls.set(0, 0, 0);
      for (let c = 0, l = r.length; c < l; c++) {
        const h = a[c], u = r[c];
        h !== 0 && (lr.fromBufferAttribute(u, t), o ? ls.addScaledVector(lr, h) : ls.addScaledVector(lr.sub(e), h));
      }
      e.add(ls);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), rs.copy(n.boundingSphere), rs.applyMatrix4(r), Pn.copy(t.ray).recast(t.near), !(rs.containsPoint(Pn.origin) === !1 && (Pn.intersectSphere(rs, ga) === null || Pn.origin.distanceToSquared(ga) > (t.far - t.near) ** 2)) && (ma.copy(r).invert(), Pn.copy(t.ray).applyMatrix4(ma), !(n.boundingBox !== null && Pn.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, Pn)));
  }
  _computeIntersections(t, e, n) {
    let s;
    const r = this.geometry, o = this.material, a = r.index, c = r.attributes.position, l = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, f = r.groups, p = r.drawRange;
    if (a !== null)
      if (Array.isArray(o))
        for (let g = 0, x = f.length; g < x; g++) {
          const m = f[g], d = o[m.materialIndex], T = Math.max(m.start, p.start), E = Math.min(a.count, Math.min(m.start + m.count, p.start + p.count));
          for (let y = T, R = E; y < R; y += 3) {
            const w = a.getX(y), A = a.getX(y + 1), C = a.getX(y + 2);
            s = us(this, d, t, n, l, h, u, w, A, C), s && (s.faceIndex = Math.floor(y / 3), s.face.materialIndex = m.materialIndex, e.push(s));
          }
        }
      else {
        const g = Math.max(0, p.start), x = Math.min(a.count, p.start + p.count);
        for (let m = g, d = x; m < d; m += 3) {
          const T = a.getX(m), E = a.getX(m + 1), y = a.getX(m + 2);
          s = us(this, o, t, n, l, h, u, T, E, y), s && (s.faceIndex = Math.floor(m / 3), e.push(s));
        }
      }
    else if (c !== void 0)
      if (Array.isArray(o))
        for (let g = 0, x = f.length; g < x; g++) {
          const m = f[g], d = o[m.materialIndex], T = Math.max(m.start, p.start), E = Math.min(c.count, Math.min(m.start + m.count, p.start + p.count));
          for (let y = T, R = E; y < R; y += 3) {
            const w = y, A = y + 1, C = y + 2;
            s = us(this, d, t, n, l, h, u, w, A, C), s && (s.faceIndex = Math.floor(y / 3), s.face.materialIndex = m.materialIndex, e.push(s));
          }
        }
      else {
        const g = Math.max(0, p.start), x = Math.min(c.count, p.start + p.count);
        for (let m = g, d = x; m < d; m += 3) {
          const T = m, E = m + 1, y = m + 2;
          s = us(this, o, t, n, l, h, u, T, E, y), s && (s.faceIndex = Math.floor(m / 3), e.push(s));
        }
      }
  }
}
function $h(i, t, e, n, s, r, o, a) {
  let c;
  if (t.side === Ae ? c = n.intersectTriangle(o, r, s, !0, a) : c = n.intersectTriangle(s, r, o, t.side === bn, a), c === null) return null;
  hs.copy(a), hs.applyMatrix4(i.matrixWorld);
  const l = e.ray.origin.distanceTo(hs);
  return l < e.near || l > e.far ? null : {
    distance: l,
    point: hs.clone(),
    object: i
  };
}
function us(i, t, e, n, s, r, o, a, c, l) {
  i.getVertexPosition(a, os), i.getVertexPosition(c, as), i.getVertexPosition(l, cs);
  const h = $h(i, t, e, n, os, as, cs, _a);
  if (h) {
    const u = new I();
    De.getBarycoord(_a, os, as, cs, u), s && (h.uv = De.getInterpolatedAttribute(s, a, c, l, u, new ut())), r && (h.uv1 = De.getInterpolatedAttribute(r, a, c, l, u, new ut())), o && (h.normal = De.getInterpolatedAttribute(o, a, c, l, u, new I()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const f = {
      a,
      b: c,
      c: l,
      normal: new I(),
      materialIndex: 0
    };
    De.getNormal(os, as, cs, f.normal), h.face = f, h.barycoord = u;
  }
  return h;
}
class Ti extends Ke {
  constructor(t = 1, e = 1, n = 1, s = 1, r = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: t,
      height: e,
      depth: n,
      widthSegments: s,
      heightSegments: r,
      depthSegments: o
    };
    const a = this;
    s = Math.floor(s), r = Math.floor(r), o = Math.floor(o);
    const c = [], l = [], h = [], u = [];
    let f = 0, p = 0;
    g("z", "y", "x", -1, -1, n, e, t, o, r, 0), g("z", "y", "x", 1, -1, n, e, -t, o, r, 1), g("x", "z", "y", 1, 1, t, n, e, s, o, 2), g("x", "z", "y", 1, -1, t, n, -e, s, o, 3), g("x", "y", "z", 1, -1, t, e, n, s, r, 4), g("x", "y", "z", -1, -1, t, e, -n, s, r, 5), this.setIndex(c), this.setAttribute("position", new _e(l, 3)), this.setAttribute("normal", new _e(h, 3)), this.setAttribute("uv", new _e(u, 2));
    function g(x, m, d, T, E, y, R, w, A, C, _) {
      const M = y / A, P = R / C, F = y / 2, O = R / 2, G = w / 2, q = A + 1, V = C + 1;
      let Z = 0, k = 0;
      const nt = new I();
      for (let j = 0; j < V; j++) {
        const _t = j * P - O;
        for (let Rt = 0; Rt < q; Rt++) {
          const Xt = Rt * M - F;
          nt[x] = Xt * T, nt[m] = _t * E, nt[d] = G, l.push(nt.x, nt.y, nt.z), nt[x] = 0, nt[m] = 0, nt[d] = w > 0 ? 1 : -1, h.push(nt.x, nt.y, nt.z), u.push(Rt / A), u.push(1 - j / C), Z += 1;
        }
      }
      for (let j = 0; j < C; j++)
        for (let _t = 0; _t < A; _t++) {
          const Rt = f + _t + q * j, Xt = f + _t + q * (j + 1), X = f + (_t + 1) + q * (j + 1), et = f + (_t + 1) + q * j;
          c.push(Rt, Xt, et), c.push(Xt, X, et), k += 6;
        }
      a.addGroup(p, k, _), p += k, f += Z;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Ti(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function Si(i) {
  const t = {};
  for (const e in i) {
    t[e] = {};
    for (const n in i[e]) {
      const s = i[e][n];
      s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion) ? s.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[e][n] = null) : t[e][n] = s.clone() : Array.isArray(s) ? t[e][n] = s.slice() : t[e][n] = s;
    }
  }
  return t;
}
function we(i) {
  const t = {};
  for (let e = 0; e < i.length; e++) {
    const n = Si(i[e]);
    for (const s in n)
      t[s] = n[s];
  }
  return t;
}
function Kh(i) {
  const t = [];
  for (let e = 0; e < i.length; e++)
    t.push(i[e].clone());
  return t;
}
function Fc(i) {
  const t = i.getRenderTarget();
  return t === null ? i.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : qt.workingColorSpace;
}
const Zh = { clone: Si, merge: we };
var Jh = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, jh = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class mn extends Ei {
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Jh, this.fragmentShader = jh, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
      clipCullDistance: !1,
      // set to use vertex shader clipping
      multiDraw: !1
      // set to use vertex shader multi_draw / enable gl_DrawID
    }, this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv1: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, t !== void 0 && this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = Si(t.uniforms), this.uniformsGroups = Kh(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (const s in this.uniforms) {
      const o = this.uniforms[s].value;
      o && o.isTexture ? e.uniforms[s] = {
        type: "t",
        value: o.toJSON(t).uuid
      } : o && o.isColor ? e.uniforms[s] = {
        type: "c",
        value: o.getHex()
      } : o && o.isVector2 ? e.uniforms[s] = {
        type: "v2",
        value: o.toArray()
      } : o && o.isVector3 ? e.uniforms[s] = {
        type: "v3",
        value: o.toArray()
      } : o && o.isVector4 ? e.uniforms[s] = {
        type: "v4",
        value: o.toArray()
      } : o && o.isMatrix3 ? e.uniforms[s] = {
        type: "m3",
        value: o.toArray()
      } : o && o.isMatrix4 ? e.uniforms[s] = {
        type: "m4",
        value: o.toArray()
      } : e.uniforms[s] = {
        value: o
      };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    const n = {};
    for (const s in this.extensions)
      this.extensions[s] === !0 && (n[s] = !0);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
}
class Oc extends me {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new Ft(), this.projectionMatrix = new Ft(), this.projectionMatrixInverse = new Ft(), this.coordinateSystem = un;
  }
  copy(t, e) {
    return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this;
  }
  getWorldDirection(t) {
    return super.getWorldDirection(t).negate();
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(t, e) {
    super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Sn = /* @__PURE__ */ new I(), va = /* @__PURE__ */ new ut(), xa = /* @__PURE__ */ new ut();
class Ie extends Oc {
  constructor(t = 50, e = 1, n = 0.1, s = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = s, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
  }
  /**
   * Sets the FOV by focal length in respect to the current .filmGauge.
   *
   * The default film gauge is 35, so that the focal length can be specified for
   * a 35mm (full frame) camera.
   *
   * @param {number} focalLength - Values for focal length and film gauge must have the same unit.
   */
  setFocalLength(t) {
    const e = 0.5 * this.getFilmHeight() / t;
    this.fov = ki * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   *
   * @returns {number}
   */
  getFocalLength() {
    const t = Math.tan(Ni * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return ki * 2 * Math.atan(
      Math.tan(Ni * 0.5 * this.fov) / this.zoom
    );
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  /**
   * Computes the 2D bounds of the camera's viewable rectangle at a given distance along the viewing direction.
   * Sets minTarget and maxTarget to the coordinates of the lower-left and upper-right corners of the view rectangle.
   *
   * @param {number} distance
   * @param {Vector2} minTarget
   * @param {Vector2} maxTarget
   */
  getViewBounds(t, e, n) {
    Sn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(Sn.x, Sn.y).multiplyScalar(-t / Sn.z), Sn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(Sn.x, Sn.y).multiplyScalar(-t / Sn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   *
   * @param {number} distance
   * @param {Vector2} target - Vector2 target used to store result where x is width and y is height.
   * @returns {Vector2}
   */
  getViewSize(t, e) {
    return this.getViewBounds(t, va, xa), e.subVectors(xa, va);
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * For example, if you have 3x2 monitors and each monitor is 1920x1080 and
   * the monitors are in grid like this
   *
   *   +---+---+---+
   *   | A | B | C |
   *   +---+---+---+
   *   | D | E | F |
   *   +---+---+---+
   *
   * then for each monitor you would call it like this
   *
   *   const w = 1920;
   *   const h = 1080;
   *   const fullWidth = w * 3;
   *   const fullHeight = h * 2;
   *
   *   --A--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 0, w, h );
   *   --B--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 0, w, h );
   *   --C--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 0, w, h );
   *   --D--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 1, w, h );
   *   --E--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 1, w, h );
   *   --F--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 1, w, h );
   *
   *   Note there is no reason monitors have to be the same size or in a grid.
   *
   * @param {number} fullWidth
   * @param {number} fullHeight
   * @param {number} x
   * @param {number} y
   * @param {number} width
   * @param {number} height
   */
  setViewOffset(t, e, n, s, r, o) {
    this.aspect = t / e, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = this.near;
    let e = t * Math.tan(Ni * 0.5 * this.fov) / this.zoom, n = 2 * e, s = this.aspect * n, r = -0.5 * s;
    const o = this.view;
    if (this.view !== null && this.view.enabled) {
      const c = o.fullWidth, l = o.fullHeight;
      r += o.offsetX * s / c, e -= o.offsetY * n / l, s *= o.width / c, n *= o.height / l;
    }
    const a = this.filmOffset;
    a !== 0 && (r += t * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, e, e - n, t, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}
const ei = -90, ni = 1;
class Qh extends me {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const s = new Ie(ei, ni, t, e);
    s.layers = this.layers, this.add(s);
    const r = new Ie(ei, ni, t, e);
    r.layers = this.layers, this.add(r);
    const o = new Ie(ei, ni, t, e);
    o.layers = this.layers, this.add(o);
    const a = new Ie(ei, ni, t, e);
    a.layers = this.layers, this.add(a);
    const c = new Ie(ei, ni, t, e);
    c.layers = this.layers, this.add(c);
    const l = new Ie(ei, ni, t, e);
    l.layers = this.layers, this.add(l);
  }
  updateCoordinateSystem() {
    const t = this.coordinateSystem, e = this.children.concat(), [n, s, r, o, a, c] = e;
    for (const l of e) this.remove(l);
    if (t === un)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), c.up.set(0, 1, 0), c.lookAt(0, 0, -1);
    else if (t === Is)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), c.up.set(0, -1, 0), c.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (const l of e)
      this.add(l), l.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: s } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    const [r, o, a, c, l, h] = this.children, u = t.getRenderTarget(), f = t.getActiveCubeFace(), p = t.getActiveMipmapLevel(), g = t.xr.enabled;
    t.xr.enabled = !1;
    const x = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, s), t.render(e, r), t.setRenderTarget(n, 1, s), t.render(e, o), t.setRenderTarget(n, 2, s), t.render(e, a), t.setRenderTarget(n, 3, s), t.render(e, c), t.setRenderTarget(n, 4, s), t.render(e, l), n.texture.generateMipmaps = x, t.setRenderTarget(n, 5, s), t.render(e, h), t.setRenderTarget(u, f, p), t.xr.enabled = g, n.texture.needsPMREMUpdate = !0;
  }
}
class Bc extends Ee {
  constructor(t, e, n, s, r, o, a, c, l, h) {
    t = t !== void 0 ? t : [], e = e !== void 0 ? e : gi, super(t, e, n, s, r, o, a, c, l, h), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}
class tu extends Vn {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, s = [n, n, n, n, n, n];
    this.texture = new Bc(s, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : pe;
  }
  fromEquirectangularTexture(t, e) {
    this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter;
    const n = {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: (
        /* glsl */
        `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      )
    }, s = new Ti(5, 5, 5), r = new mn({
      name: "CubemapFromEquirect",
      uniforms: Si(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: Ae,
      blending: En
    });
    r.uniforms.tEquirect.value = e;
    const o = new ye(s, r), a = e.minFilter;
    return e.minFilter === Je && (e.minFilter = pe), new Qh(1, 10, this).update(t, o), e.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
  }
  clear(t, e, n, s) {
    const r = t.getRenderTarget();
    for (let o = 0; o < 6; o++)
      t.setRenderTarget(this, o), t.clear(e, n, s);
    t.setRenderTarget(r);
  }
}
class Do {
  constructor(t, e = 1, n = 1e3) {
    this.isFog = !0, this.name = "", this.color = new Bt(t), this.near = e, this.far = n;
  }
  clone() {
    return new Do(this.color, this.near, this.far);
  }
  toJSON() {
    return {
      type: "Fog",
      name: this.name,
      color: this.color.getHex(),
      near: this.near,
      far: this.far
    };
  }
}
class zc extends me {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new $e(), this.environmentIntensity = 1, this.environmentRotation = new $e(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}
class eu {
  constructor(t, e) {
    this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = _o, this.updateRanges = [], this.version = 0, this.uuid = Qe();
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.array = new t.array.constructor(t.array), this.count = t.count, this.stride = t.stride, this.usage = t.usage, this;
  }
  copyAt(t, e, n) {
    t *= this.stride, n *= e.stride;
    for (let s = 0, r = this.stride; s < r; s++)
      this.array[t + s] = e.array[n + s];
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  clone(t) {
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Qe()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Qe()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride
    };
  }
}
const be = /* @__PURE__ */ new I();
class Us {
  constructor(t, e, n, s = !1) {
    this.isInterleavedBufferAttribute = !0, this.name = "", this.data = t, this.itemSize = e, this.offset = n, this.normalized = s;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(t) {
    this.data.needsUpdate = t;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.data.count; e < n; e++)
      be.fromBufferAttribute(this, e), be.applyMatrix4(t), this.setXYZ(e, be.x, be.y, be.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      be.fromBufferAttribute(this, e), be.applyNormalMatrix(t), this.setXYZ(e, be.x, be.y, be.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      be.fromBufferAttribute(this, e), be.transformDirection(t), this.setXYZ(e, be.x, be.y, be.z);
    return this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.data.stride + this.offset + e];
    return this.normalized && (n = Ye(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = Jt(n, this.array)), this.data.array[t * this.data.stride + this.offset + e] = n, this;
  }
  setX(t, e) {
    return this.normalized && (e = Jt(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = Jt(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = Jt(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = Jt(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    let e = this.data.array[t * this.data.stride + this.offset];
    return this.normalized && (e = Ye(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = Ye(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = Ye(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = Ye(e, this.array)), e;
  }
  setXY(t, e, n) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = Jt(e, this.array), n = Jt(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, s) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = Jt(e, this.array), n = Jt(n, this.array), s = Jt(s, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = Jt(e, this.array), n = Jt(n, this.array), s = Jt(s, this.array), r = Jt(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = s, this.data.array[t + 3] = r, this;
  }
  clone(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++)
          e.push(this.data.array[s + r]);
      }
      return new qe(new this.array.constructor(e), this.itemSize, this.normalized);
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new Us(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++)
          e.push(this.data.array[s + r]);
      }
      return {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: e,
        normalized: this.normalized
      };
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)), {
        isInterleavedBufferAttribute: !0,
        itemSize: this.itemSize,
        data: this.data.uuid,
        offset: this.offset,
        normalized: this.normalized
      };
  }
}
class kc extends Ei {
  constructor(t) {
    super(), this.isSpriteMaterial = !0, this.type = "SpriteMaterial", this.color = new Bt(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
let ii;
const Li = /* @__PURE__ */ new I(), si = /* @__PURE__ */ new I(), ri = /* @__PURE__ */ new I(), oi = /* @__PURE__ */ new ut(), Ii = /* @__PURE__ */ new ut(), Vc = /* @__PURE__ */ new Ft(), ds = /* @__PURE__ */ new I(), Di = /* @__PURE__ */ new I(), fs = /* @__PURE__ */ new I(), Ma = /* @__PURE__ */ new ut(), hr = /* @__PURE__ */ new ut(), Sa = /* @__PURE__ */ new ut();
class nu extends me {
  constructor(t = new kc()) {
    if (super(), this.isSprite = !0, this.type = "Sprite", ii === void 0) {
      ii = new Ke();
      const e = new Float32Array([
        -0.5,
        -0.5,
        0,
        0,
        0,
        0.5,
        -0.5,
        0,
        1,
        0,
        0.5,
        0.5,
        0,
        1,
        1,
        -0.5,
        0.5,
        0,
        0,
        1
      ]), n = new eu(e, 5);
      ii.setIndex([0, 1, 2, 0, 2, 3]), ii.setAttribute("position", new Us(n, 3, 0, !1)), ii.setAttribute("uv", new Us(n, 2, 3, !1));
    }
    this.geometry = ii, this.material = t, this.center = new ut(0.5, 0.5);
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), si.setFromMatrixScale(this.matrixWorld), Vc.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), ri.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && si.multiplyScalar(-ri.z);
    const n = this.material.rotation;
    let s, r;
    n !== 0 && (r = Math.cos(n), s = Math.sin(n));
    const o = this.center;
    ps(ds.set(-0.5, -0.5, 0), ri, o, si, s, r), ps(Di.set(0.5, -0.5, 0), ri, o, si, s, r), ps(fs.set(0.5, 0.5, 0), ri, o, si, s, r), Ma.set(0, 0), hr.set(1, 0), Sa.set(1, 1);
    let a = t.ray.intersectTriangle(ds, Di, fs, !1, Li);
    if (a === null && (ps(Di.set(-0.5, 0.5, 0), ri, o, si, s, r), hr.set(0, 1), a = t.ray.intersectTriangle(ds, fs, Di, !1, Li), a === null))
      return;
    const c = t.ray.origin.distanceTo(Li);
    c < t.near || c > t.far || e.push({
      distance: c,
      point: Li.clone(),
      uv: De.getInterpolation(Li, ds, Di, fs, Ma, hr, Sa, new ut()),
      face: null,
      object: this
    });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
}
function ps(i, t, e, n, s, r) {
  oi.subVectors(i, e).addScalar(0.5).multiply(n), s !== void 0 ? (Ii.x = r * oi.x - s * oi.y, Ii.y = s * oi.x + r * oi.y) : Ii.copy(oi), i.copy(t), i.x += Ii.x, i.y += Ii.y, i.applyMatrix4(Vc);
}
const ya = /* @__PURE__ */ new I(), Ea = /* @__PURE__ */ new ee(), Ta = /* @__PURE__ */ new ee(), iu = /* @__PURE__ */ new I(), ba = /* @__PURE__ */ new Ft(), ms = /* @__PURE__ */ new I(), ur = /* @__PURE__ */ new Gi(), wa = /* @__PURE__ */ new Ft(), dr = /* @__PURE__ */ new Po();
class su extends ye {
  constructor(t, e) {
    super(t, e), this.isSkinnedMesh = !0, this.type = "SkinnedMesh", this.bindMode = Qo, this.bindMatrix = new Ft(), this.bindMatrixInverse = new Ft(), this.boundingBox = null, this.boundingSphere = null;
  }
  computeBoundingBox() {
    const t = this.geometry;
    this.boundingBox === null && (this.boundingBox = new Hn()), this.boundingBox.makeEmpty();
    const e = t.getAttribute("position");
    for (let n = 0; n < e.count; n++)
      this.getVertexPosition(n, ms), this.boundingBox.expandByPoint(ms);
  }
  computeBoundingSphere() {
    const t = this.geometry;
    this.boundingSphere === null && (this.boundingSphere = new Gi()), this.boundingSphere.makeEmpty();
    const e = t.getAttribute("position");
    for (let n = 0; n < e.count; n++)
      this.getVertexPosition(n, ms), this.boundingSphere.expandByPoint(ms);
  }
  copy(t, e) {
    return super.copy(t, e), this.bindMode = t.bindMode, this.bindMatrix.copy(t.bindMatrix), this.bindMatrixInverse.copy(t.bindMatrixInverse), this.skeleton = t.skeleton, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
  }
  raycast(t, e) {
    const n = this.material, s = this.matrixWorld;
    n !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), ur.copy(this.boundingSphere), ur.applyMatrix4(s), t.ray.intersectsSphere(ur) !== !1 && (wa.copy(s).invert(), dr.copy(t.ray).applyMatrix4(wa), !(this.boundingBox !== null && dr.intersectsBox(this.boundingBox) === !1) && this._computeIntersections(t, e, dr)));
  }
  getVertexPosition(t, e) {
    return super.getVertexPosition(t, e), this.applyBoneTransform(t, e), e;
  }
  bind(t, e) {
    this.skeleton = t, e === void 0 && (this.updateMatrixWorld(!0), this.skeleton.calculateInverses(), e = this.matrixWorld), this.bindMatrix.copy(e), this.bindMatrixInverse.copy(e).invert();
  }
  pose() {
    this.skeleton.pose();
  }
  normalizeSkinWeights() {
    const t = new ee(), e = this.geometry.attributes.skinWeight;
    for (let n = 0, s = e.count; n < s; n++) {
      t.fromBufferAttribute(e, n);
      const r = 1 / t.manhattanLength();
      r !== 1 / 0 ? t.multiplyScalar(r) : t.set(1, 0, 0, 0), e.setXYZW(n, t.x, t.y, t.z, t.w);
    }
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.bindMode === Qo ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === eh ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode);
  }
  applyBoneTransform(t, e) {
    const n = this.skeleton, s = this.geometry;
    Ea.fromBufferAttribute(s.attributes.skinIndex, t), Ta.fromBufferAttribute(s.attributes.skinWeight, t), ya.copy(e).applyMatrix4(this.bindMatrix), e.set(0, 0, 0);
    for (let r = 0; r < 4; r++) {
      const o = Ta.getComponent(r);
      if (o !== 0) {
        const a = Ea.getComponent(r);
        ba.multiplyMatrices(n.bones[a].matrixWorld, n.boneInverses[a]), e.addScaledVector(iu.copy(ya).applyMatrix4(ba), o);
      }
    }
    return e.applyMatrix4(this.bindMatrixInverse);
  }
}
class Hc extends me {
  constructor() {
    super(), this.isBone = !0, this.type = "Bone";
  }
}
class Vi extends Ee {
  constructor(t = null, e = 1, n = 1, s, r, o, a, c, l = Ue, h = Ue, u, f) {
    super(null, o, a, c, l, h, s, r, u, f), this.isDataTexture = !0, this.image = { data: t, width: e, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
const Aa = /* @__PURE__ */ new Ft(), ru = /* @__PURE__ */ new Ft();
class Uo {
  constructor(t = [], e = []) {
    this.uuid = Qe(), this.bones = t.slice(0), this.boneInverses = e, this.boneMatrices = null, this.boneTexture = null, this.init();
  }
  init() {
    const t = this.bones, e = this.boneInverses;
    if (this.boneMatrices = new Float32Array(t.length * 16), e.length === 0)
      this.calculateInverses();
    else if (t.length !== e.length) {
      console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."), this.boneInverses = [];
      for (let n = 0, s = this.bones.length; n < s; n++)
        this.boneInverses.push(new Ft());
    }
  }
  calculateInverses() {
    this.boneInverses.length = 0;
    for (let t = 0, e = this.bones.length; t < e; t++) {
      const n = new Ft();
      this.bones[t] && n.copy(this.bones[t].matrixWorld).invert(), this.boneInverses.push(n);
    }
  }
  pose() {
    for (let t = 0, e = this.bones.length; t < e; t++) {
      const n = this.bones[t];
      n && n.matrixWorld.copy(this.boneInverses[t]).invert();
    }
    for (let t = 0, e = this.bones.length; t < e; t++) {
      const n = this.bones[t];
      n && (n.parent && n.parent.isBone ? (n.matrix.copy(n.parent.matrixWorld).invert(), n.matrix.multiply(n.matrixWorld)) : n.matrix.copy(n.matrixWorld), n.matrix.decompose(n.position, n.quaternion, n.scale));
    }
  }
  update() {
    const t = this.bones, e = this.boneInverses, n = this.boneMatrices, s = this.boneTexture;
    for (let r = 0, o = t.length; r < o; r++) {
      const a = t[r] ? t[r].matrixWorld : ru;
      Aa.multiplyMatrices(a, e[r]), Aa.toArray(n, r * 16);
    }
    s !== null && (s.needsUpdate = !0);
  }
  clone() {
    return new Uo(this.bones, this.boneInverses);
  }
  computeBoneTexture() {
    let t = Math.sqrt(this.bones.length * 4);
    t = Math.ceil(t / 4) * 4, t = Math.max(t, 4);
    const e = new Float32Array(t * t * 4);
    e.set(this.boneMatrices);
    const n = new Vi(e, t, t, Se, je);
    return n.needsUpdate = !0, this.boneMatrices = e, this.boneTexture = n, this;
  }
  getBoneByName(t) {
    for (let e = 0, n = this.bones.length; e < n; e++) {
      const s = this.bones[e];
      if (s.name === t)
        return s;
    }
  }
  dispose() {
    this.boneTexture !== null && (this.boneTexture.dispose(), this.boneTexture = null);
  }
  fromJSON(t, e) {
    this.uuid = t.uuid;
    for (let n = 0, s = t.bones.length; n < s; n++) {
      const r = t.bones[n];
      let o = e[r];
      o === void 0 && (console.warn("THREE.Skeleton: No bone found with UUID:", r), o = new Hc()), this.bones.push(o), this.boneInverses.push(new Ft().fromArray(t.boneInverses[n]));
    }
    return this.init(), this;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "Skeleton",
        generator: "Skeleton.toJSON"
      },
      bones: [],
      boneInverses: []
    };
    t.uuid = this.uuid;
    const e = this.bones, n = this.boneInverses;
    for (let s = 0, r = e.length; s < r; s++) {
      const o = e[s];
      t.bones.push(o.uuid);
      const a = n[s];
      t.boneInverses.push(a.toArray());
    }
    return t;
  }
}
const fr = /* @__PURE__ */ new I(), ou = /* @__PURE__ */ new I(), au = /* @__PURE__ */ new Lt();
class Un {
  constructor(t = new I(1, 0, 0), e = 0) {
    this.isPlane = !0, this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, n, s) {
    return this.normal.set(t, e, n), this.constant = s, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, n) {
    const s = fr.subVectors(n, e).cross(ou.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(s, t), this;
  }
  copy(t) {
    return this.normal.copy(t.normal), this.constant = t.constant, this;
  }
  normalize() {
    const t = 1 / this.normal.length();
    return this.normal.multiplyScalar(t), this.constant *= t, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  projectPoint(t, e) {
    return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
  }
  intersectLine(t, e) {
    const n = t.delta(fr), s = this.normal.dot(n);
    if (s === 0)
      return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    const r = -(t.start.dot(this.normal) + this.constant) / s;
    return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r);
  }
  intersectsLine(t) {
    const e = this.distanceToPoint(t.start), n = this.distanceToPoint(t.end);
    return e < 0 && n > 0 || n < 0 && e > 0;
  }
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  coplanarPoint(t) {
    return t.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(t, e) {
    const n = e || au.getNormalMatrix(t), s = this.coplanarPoint(fr).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -s.dot(r), this;
  }
  translate(t) {
    return this.constant -= t.dot(this.normal), this;
  }
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Ln = /* @__PURE__ */ new Gi(), gs = /* @__PURE__ */ new I();
class No {
  constructor(t = new Un(), e = new Un(), n = new Un(), s = new Un(), r = new Un(), o = new Un()) {
    this.planes = [t, e, n, s, r, o];
  }
  set(t, e, n, s, r, o) {
    const a = this.planes;
    return a[0].copy(t), a[1].copy(e), a[2].copy(n), a[3].copy(s), a[4].copy(r), a[5].copy(o), this;
  }
  copy(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = un) {
    const n = this.planes, s = t.elements, r = s[0], o = s[1], a = s[2], c = s[3], l = s[4], h = s[5], u = s[6], f = s[7], p = s[8], g = s[9], x = s[10], m = s[11], d = s[12], T = s[13], E = s[14], y = s[15];
    if (n[0].setComponents(c - r, f - l, m - p, y - d).normalize(), n[1].setComponents(c + r, f + l, m + p, y + d).normalize(), n[2].setComponents(c + o, f + h, m + g, y + T).normalize(), n[3].setComponents(c - o, f - h, m - g, y - T).normalize(), n[4].setComponents(c - a, f - u, m - x, y - E).normalize(), e === un)
      n[5].setComponents(c + a, f + u, m + x, y + E).normalize();
    else if (e === Is)
      n[5].setComponents(a, u, x, E).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), Ln.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), Ln.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(Ln);
  }
  intersectsSprite(t) {
    return Ln.center.set(0, 0, 0), Ln.radius = 0.7071067811865476, Ln.applyMatrix4(t.matrixWorld), this.intersectsSphere(Ln);
  }
  intersectsSphere(t) {
    const e = this.planes, n = t.center, s = -t.radius;
    for (let r = 0; r < 6; r++)
      if (e[r].distanceToPoint(n) < s)
        return !1;
    return !0;
  }
  intersectsBox(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++) {
      const s = e[n];
      if (gs.x = s.normal.x > 0 ? t.max.x : t.min.x, gs.y = s.normal.y > 0 ? t.max.y : t.min.y, gs.z = s.normal.z > 0 ? t.max.z : t.min.z, s.distanceToPoint(gs) < 0)
        return !1;
    }
    return !0;
  }
  containsPoint(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      if (e[n].distanceToPoint(t) < 0)
        return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class dn extends me {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
class Gc extends Ee {
  constructor(t, e, n, s, r, o, a, c, l) {
    super(t, e, n, s, r, o, a, c, l), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}
class Wc extends Ee {
  constructor(t, e, n, s, r, o, a, c, l, h = fi) {
    if (h !== fi && h !== xi)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    n === void 0 && h === fi && (n = kn), n === void 0 && h === xi && (n = vi), super(null, s, r, o, a, c, h, n, l), this.isDepthTexture = !0, this.image = { width: t, height: e }, this.magFilter = a !== void 0 ? a : Ue, this.minFilter = c !== void 0 ? c : Ue, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}
class en {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200;
  }
  // Virtual base class method to overwrite and implement in subclasses
  //	- t [0 .. 1]
  getPoint() {
    return console.warn("THREE.Curve: .getPoint() not implemented."), null;
  }
  // Get point at relative position in curve according to arc length
  // - u [0 .. 1]
  getPointAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getPoint(n, e);
  }
  // Get sequence of points using getPoint( t )
  getPoints(t = 5) {
    const e = [];
    for (let n = 0; n <= t; n++)
      e.push(this.getPoint(n / t));
    return e;
  }
  // Get sequence of points using getPointAt( u )
  getSpacedPoints(t = 5) {
    const e = [];
    for (let n = 0; n <= t; n++)
      e.push(this.getPointAt(n / t));
    return e;
  }
  // Get total curve arc length
  getLength() {
    const t = this.getLengths();
    return t[t.length - 1];
  }
  // Get list of cumulative segment lengths
  getLengths(t = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate)
      return this.cacheArcLengths;
    this.needsUpdate = !1;
    const e = [];
    let n, s = this.getPoint(0), r = 0;
    e.push(0);
    for (let o = 1; o <= t; o++)
      n = this.getPoint(o / t), r += n.distanceTo(s), e.push(r), s = n;
    return this.cacheArcLengths = e, e;
  }
  updateArcLengths() {
    this.needsUpdate = !0, this.getLengths();
  }
  // Given u ( 0 .. 1 ), get a t to find p. This gives you points which are equidistant
  getUtoTmapping(t, e) {
    const n = this.getLengths();
    let s = 0;
    const r = n.length;
    let o;
    e ? o = e : o = t * n[r - 1];
    let a = 0, c = r - 1, l;
    for (; a <= c; )
      if (s = Math.floor(a + (c - a) / 2), l = n[s] - o, l < 0)
        a = s + 1;
      else if (l > 0)
        c = s - 1;
      else {
        c = s;
        break;
      }
    if (s = c, n[s] === o)
      return s / (r - 1);
    const h = n[s], f = n[s + 1] - h, p = (o - h) / f;
    return (s + p) / (r - 1);
  }
  // Returns a unit vector tangent at t
  // In case any sub curve does not implement its tangent derivation,
  // 2 points a small delta apart will be used to find its gradient
  // which seems to give a reasonable approximation
  getTangent(t, e) {
    let s = t - 1e-4, r = t + 1e-4;
    s < 0 && (s = 0), r > 1 && (r = 1);
    const o = this.getPoint(s), a = this.getPoint(r), c = e || (o.isVector2 ? new ut() : new I());
    return c.copy(a).sub(o).normalize(), c;
  }
  getTangentAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    const n = new I(), s = [], r = [], o = [], a = new I(), c = new Ft();
    for (let p = 0; p <= t; p++) {
      const g = p / t;
      s[p] = this.getTangentAt(g, new I());
    }
    r[0] = new I(), o[0] = new I();
    let l = Number.MAX_VALUE;
    const h = Math.abs(s[0].x), u = Math.abs(s[0].y), f = Math.abs(s[0].z);
    h <= l && (l = h, n.set(1, 0, 0)), u <= l && (l = u, n.set(0, 1, 0)), f <= l && n.set(0, 0, 1), a.crossVectors(s[0], n).normalize(), r[0].crossVectors(s[0], a), o[0].crossVectors(s[0], r[0]);
    for (let p = 1; p <= t; p++) {
      if (r[p] = r[p - 1].clone(), o[p] = o[p - 1].clone(), a.crossVectors(s[p - 1], s[p]), a.length() > Number.EPSILON) {
        a.normalize();
        const g = Math.acos(Nt(s[p - 1].dot(s[p]), -1, 1));
        r[p].applyMatrix4(c.makeRotationAxis(a, g));
      }
      o[p].crossVectors(s[p], r[p]);
    }
    if (e === !0) {
      let p = Math.acos(Nt(r[0].dot(r[t]), -1, 1));
      p /= t, s[0].dot(a.crossVectors(r[0], r[t])) > 0 && (p = -p);
      for (let g = 1; g <= t; g++)
        r[g].applyMatrix4(c.makeRotationAxis(s[g], p * g)), o[g].crossVectors(s[g], r[g]);
    }
    return {
      tangents: s,
      normals: r,
      binormals: o
    };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "Curve",
        generator: "Curve.toJSON"
      }
    };
    return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t;
  }
  fromJSON(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
}
class Fo extends en {
  constructor(t = 0, e = 0, n = 1, s = 1, r = 0, o = Math.PI * 2, a = !1, c = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = s, this.aStartAngle = r, this.aEndAngle = o, this.aClockwise = a, this.aRotation = c;
  }
  getPoint(t, e = new ut()) {
    const n = e, s = Math.PI * 2;
    let r = this.aEndAngle - this.aStartAngle;
    const o = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += s;
    for (; r > s; ) r -= s;
    r < Number.EPSILON && (o ? r = 0 : r = s), this.aClockwise === !0 && !o && (r === s ? r = -s : r = r - s);
    const a = this.aStartAngle + t * r;
    let c = this.aX + this.xRadius * Math.cos(a), l = this.aY + this.yRadius * Math.sin(a);
    if (this.aRotation !== 0) {
      const h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), f = c - this.aX, p = l - this.aY;
      c = f * h - p * u + this.aX, l = f * u + p * h + this.aY;
    }
    return n.set(c, l);
  }
  copy(t) {
    return super.copy(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.aX = this.aX, t.aY = this.aY, t.xRadius = this.xRadius, t.yRadius = this.yRadius, t.aStartAngle = this.aStartAngle, t.aEndAngle = this.aEndAngle, t.aClockwise = this.aClockwise, t.aRotation = this.aRotation, t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
}
class cu extends Fo {
  constructor(t, e, n, s, r, o) {
    super(t, e, n, n, s, r, o), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function Oo() {
  let i = 0, t = 0, e = 0, n = 0;
  function s(r, o, a, c) {
    i = r, t = a, e = -3 * r + 3 * o - 2 * a - c, n = 2 * r - 2 * o + a + c;
  }
  return {
    initCatmullRom: function(r, o, a, c, l) {
      s(o, a, l * (a - r), l * (c - o));
    },
    initNonuniformCatmullRom: function(r, o, a, c, l, h, u) {
      let f = (o - r) / l - (a - r) / (l + h) + (a - o) / h, p = (a - o) / h - (c - o) / (h + u) + (c - a) / u;
      f *= h, p *= h, s(o, a, f, p);
    },
    calc: function(r) {
      const o = r * r, a = o * r;
      return i + t * r + e * o + n * a;
    }
  };
}
const _s = /* @__PURE__ */ new I(), pr = /* @__PURE__ */ new Oo(), mr = /* @__PURE__ */ new Oo(), gr = /* @__PURE__ */ new Oo();
class lu extends en {
  constructor(t = [], e = !1, n = "centripetal", s = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = s;
  }
  getPoint(t, e = new I()) {
    const n = e, s = this.points, r = s.length, o = (r - (this.closed ? 0 : 1)) * t;
    let a = Math.floor(o), c = o - a;
    this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / r) + 1) * r : c === 0 && a === r - 1 && (a = r - 2, c = 1);
    let l, h;
    this.closed || a > 0 ? l = s[(a - 1) % r] : (_s.subVectors(s[0], s[1]).add(s[0]), l = _s);
    const u = s[a % r], f = s[(a + 1) % r];
    if (this.closed || a + 2 < r ? h = s[(a + 2) % r] : (_s.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), h = _s), this.curveType === "centripetal" || this.curveType === "chordal") {
      const p = this.curveType === "chordal" ? 0.5 : 0.25;
      let g = Math.pow(l.distanceToSquared(u), p), x = Math.pow(u.distanceToSquared(f), p), m = Math.pow(f.distanceToSquared(h), p);
      x < 1e-4 && (x = 1), g < 1e-4 && (g = x), m < 1e-4 && (m = x), pr.initNonuniformCatmullRom(l.x, u.x, f.x, h.x, g, x, m), mr.initNonuniformCatmullRom(l.y, u.y, f.y, h.y, g, x, m), gr.initNonuniformCatmullRom(l.z, u.z, f.z, h.z, g, x, m);
    } else this.curveType === "catmullrom" && (pr.initCatmullRom(l.x, u.x, f.x, h.x, this.tension), mr.initCatmullRom(l.y, u.y, f.y, h.y, this.tension), gr.initCatmullRom(l.z, u.z, f.z, h.z, this.tension));
    return n.set(
      pr.calc(c),
      mr.calc(c),
      gr.calc(c)
    ), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(s.clone());
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const s = this.points[e];
      t.points.push(s.toArray());
    }
    return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(new I().fromArray(s));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
}
function Ra(i, t, e, n, s) {
  const r = (n - t) * 0.5, o = (s - e) * 0.5, a = i * i, c = i * a;
  return (2 * e - 2 * n + r + o) * c + (-3 * e + 3 * n - 2 * r - o) * a + r * i + e;
}
function hu(i, t) {
  const e = 1 - i;
  return e * e * t;
}
function uu(i, t) {
  return 2 * (1 - i) * i * t;
}
function du(i, t) {
  return i * i * t;
}
function Oi(i, t, e, n) {
  return hu(i, t) + uu(i, e) + du(i, n);
}
function fu(i, t) {
  const e = 1 - i;
  return e * e * e * t;
}
function pu(i, t) {
  const e = 1 - i;
  return 3 * e * e * i * t;
}
function mu(i, t) {
  return 3 * (1 - i) * i * i * t;
}
function gu(i, t) {
  return i * i * i * t;
}
function Bi(i, t, e, n, s) {
  return fu(i, t) + pu(i, e) + mu(i, n) + gu(i, s);
}
class Xc extends en {
  constructor(t = new ut(), e = new ut(), n = new ut(), s = new ut()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new ut()) {
    const n = e, s = this.v0, r = this.v1, o = this.v2, a = this.v3;
    return n.set(
      Bi(t, s.x, r.x, o.x, a.x),
      Bi(t, s.y, r.y, o.y, a.y)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}
class _u extends en {
  constructor(t = new I(), e = new I(), n = new I(), s = new I()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new I()) {
    const n = e, s = this.v0, r = this.v1, o = this.v2, a = this.v3;
    return n.set(
      Bi(t, s.x, r.x, o.x, a.x),
      Bi(t, s.y, r.y, o.y, a.y),
      Bi(t, s.z, r.z, o.z, a.z)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}
class Yc extends en {
  constructor(t = new ut(), e = new ut()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new ut()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new ut()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class vu extends en {
  constructor(t = new I(), e = new I()) {
    super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new I()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new I()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class qc extends en {
  constructor(t = new ut(), e = new ut(), n = new ut()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new ut()) {
    const n = e, s = this.v0, r = this.v1, o = this.v2;
    return n.set(
      Oi(t, s.x, r.x, o.x),
      Oi(t, s.y, r.y, o.y)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class xu extends en {
  constructor(t = new I(), e = new I(), n = new I()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new I()) {
    const n = e, s = this.v0, r = this.v1, o = this.v2;
    return n.set(
      Oi(t, s.x, r.x, o.x),
      Oi(t, s.y, r.y, o.y),
      Oi(t, s.z, r.z, o.z)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class $c extends en {
  constructor(t = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new ut()) {
    const n = e, s = this.points, r = (s.length - 1) * t, o = Math.floor(r), a = r - o, c = s[o === 0 ? o : o - 1], l = s[o], h = s[o > s.length - 2 ? s.length - 1 : o + 1], u = s[o > s.length - 3 ? s.length - 1 : o + 2];
    return n.set(
      Ra(a, c.x, l.x, h.x, u.x),
      Ra(a, c.y, l.y, h.y, u.y)
    ), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(s.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const s = this.points[e];
      t.points.push(s.toArray());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(new ut().fromArray(s));
    }
    return this;
  }
}
var Ca = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: cu,
  CatmullRomCurve3: lu,
  CubicBezierCurve: Xc,
  CubicBezierCurve3: _u,
  EllipseCurve: Fo,
  LineCurve: Yc,
  LineCurve3: vu,
  QuadraticBezierCurve: qc,
  QuadraticBezierCurve3: xu,
  SplineCurve: $c
});
class Mu extends en {
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = !1;
  }
  add(t) {
    this.curves.push(t);
  }
  closePath() {
    const t = this.curves[0].getPoint(0), e = this.curves[this.curves.length - 1].getPoint(1);
    if (!t.equals(e)) {
      const n = t.isVector2 === !0 ? "LineCurve" : "LineCurve3";
      this.curves.push(new Ca[n](e, t));
    }
    return this;
  }
  // To get accurate point with reference to
  // entire path distance at time t,
  // following has to be done:
  // 1. Length of each sub path have to be known
  // 2. Locate and identify type of curve
  // 3. Get t for the curve
  // 4. Return curve.getPointAt(t')
  getPoint(t, e) {
    const n = t * this.getLength(), s = this.getCurveLengths();
    let r = 0;
    for (; r < s.length; ) {
      if (s[r] >= n) {
        const o = s[r] - n, a = this.curves[r], c = a.getLength(), l = c === 0 ? 0 : 1 - o / c;
        return a.getPointAt(l, e);
      }
      r++;
    }
    return null;
  }
  // We cannot use the default THREE.Curve getPoint() with getLength() because in
  // THREE.Curve, getLength() depends on getPoint() but in THREE.CurvePath
  // getPoint() depends on getLength
  getLength() {
    const t = this.getCurveLengths();
    return t[t.length - 1];
  }
  // cacheLengths must be recalculated.
  updateArcLengths() {
    this.needsUpdate = !0, this.cacheLengths = null, this.getCurveLengths();
  }
  // Compute lengths and cache them
  // We cannot overwrite getLengths() because UtoT mapping uses it.
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length)
      return this.cacheLengths;
    const t = [];
    let e = 0;
    for (let n = 0, s = this.curves.length; n < s; n++)
      e += this.curves[n].getLength(), t.push(e);
    return this.cacheLengths = t, t;
  }
  getSpacedPoints(t = 40) {
    const e = [];
    for (let n = 0; n <= t; n++)
      e.push(this.getPoint(n / t));
    return this.autoClose && e.push(e[0]), e;
  }
  getPoints(t = 12) {
    const e = [];
    let n;
    for (let s = 0, r = this.curves; s < r.length; s++) {
      const o = r[s], a = o.isEllipseCurve ? t * 2 : o.isLineCurve || o.isLineCurve3 ? 1 : o.isSplineCurve ? t * o.points.length : t, c = o.getPoints(a);
      for (let l = 0; l < c.length; l++) {
        const h = c[l];
        n && n.equals(h) || (e.push(h), n = h);
      }
    }
    return this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]), e;
  }
  copy(t) {
    super.copy(t), this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      const s = t.curves[e];
      this.curves.push(s.clone());
    }
    return this.autoClose = t.autoClose, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.autoClose = this.autoClose, t.curves = [];
    for (let e = 0, n = this.curves.length; e < n; e++) {
      const s = this.curves[e];
      t.curves.push(s.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      const s = t.curves[e];
      this.curves.push(new Ca[s.type]().fromJSON(s));
    }
    return this;
  }
}
class Su extends Mu {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new ut(), t && this.setFromPoints(t);
  }
  setFromPoints(t) {
    this.moveTo(t[0].x, t[0].y);
    for (let e = 1, n = t.length; e < n; e++)
      this.lineTo(t[e].x, t[e].y);
    return this;
  }
  moveTo(t, e) {
    return this.currentPoint.set(t, e), this;
  }
  lineTo(t, e) {
    const n = new Yc(this.currentPoint.clone(), new ut(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, s) {
    const r = new qc(
      this.currentPoint.clone(),
      new ut(t, e),
      new ut(n, s)
    );
    return this.curves.push(r), this.currentPoint.set(n, s), this;
  }
  bezierCurveTo(t, e, n, s, r, o) {
    const a = new Xc(
      this.currentPoint.clone(),
      new ut(t, e),
      new ut(n, s),
      new ut(r, o)
    );
    return this.curves.push(a), this.currentPoint.set(r, o), this;
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), n = new $c(e);
    return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
  }
  arc(t, e, n, s, r, o) {
    const a = this.currentPoint.x, c = this.currentPoint.y;
    return this.absarc(
      t + a,
      e + c,
      n,
      s,
      r,
      o
    ), this;
  }
  absarc(t, e, n, s, r, o) {
    return this.absellipse(t, e, n, n, s, r, o), this;
  }
  ellipse(t, e, n, s, r, o, a, c) {
    const l = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(t + l, e + h, n, s, r, o, a, c), this;
  }
  absellipse(t, e, n, s, r, o, a, c) {
    const l = new Fo(t, e, n, s, r, o, a, c);
    if (this.curves.length > 0) {
      const u = l.getPoint(0);
      u.equals(this.currentPoint) || this.lineTo(u.x, u.y);
    }
    this.curves.push(l);
    const h = l.getPoint(1);
    return this.currentPoint.copy(h), this;
  }
  copy(t) {
    return super.copy(t), this.currentPoint.copy(t.currentPoint), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.currentPoint = this.currentPoint.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this;
  }
}
class Bo extends Ke {
  constructor(t = [new ut(0, -0.5), new ut(0.5, 0), new ut(0, 0.5)], e = 12, n = 0, s = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = {
      points: t,
      segments: e,
      phiStart: n,
      phiLength: s
    }, e = Math.floor(e), s = Nt(s, 0, Math.PI * 2);
    const r = [], o = [], a = [], c = [], l = [], h = 1 / e, u = new I(), f = new ut(), p = new I(), g = new I(), x = new I();
    let m = 0, d = 0;
    for (let T = 0; T <= t.length - 1; T++)
      switch (T) {
        case 0:
          m = t[T + 1].x - t[T].x, d = t[T + 1].y - t[T].y, p.x = d * 1, p.y = -m, p.z = d * 0, x.copy(p), p.normalize(), c.push(p.x, p.y, p.z);
          break;
        case t.length - 1:
          c.push(x.x, x.y, x.z);
          break;
        default:
          m = t[T + 1].x - t[T].x, d = t[T + 1].y - t[T].y, p.x = d * 1, p.y = -m, p.z = d * 0, g.copy(p), p.x += x.x, p.y += x.y, p.z += x.z, p.normalize(), c.push(p.x, p.y, p.z), x.copy(g);
      }
    for (let T = 0; T <= e; T++) {
      const E = n + T * h * s, y = Math.sin(E), R = Math.cos(E);
      for (let w = 0; w <= t.length - 1; w++) {
        u.x = t[w].x * y, u.y = t[w].y, u.z = t[w].x * R, o.push(u.x, u.y, u.z), f.x = T / e, f.y = w / (t.length - 1), a.push(f.x, f.y);
        const A = c[3 * w + 0] * y, C = c[3 * w + 1], _ = c[3 * w + 0] * R;
        l.push(A, C, _);
      }
    }
    for (let T = 0; T < e; T++)
      for (let E = 0; E < t.length - 1; E++) {
        const y = E + T * t.length, R = y, w = y + t.length, A = y + t.length + 1, C = y + 1;
        r.push(R, w, C), r.push(A, C, w);
      }
    this.setIndex(r), this.setAttribute("position", new _e(o, 3)), this.setAttribute("uv", new _e(a, 2)), this.setAttribute("normal", new _e(l, 3));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Bo(t.points, t.segments, t.phiStart, t.phiLength);
  }
}
class zo extends Bo {
  constructor(t = 1, e = 1, n = 4, s = 8) {
    const r = new Su();
    r.absarc(0, -e / 2, t, Math.PI * 1.5, 0), r.absarc(0, e / 2, t, 0, Math.PI * 0.5), super(r.getPoints(n), s), this.type = "CapsuleGeometry", this.parameters = {
      radius: t,
      length: e,
      capSegments: n,
      radialSegments: s
    };
  }
  static fromJSON(t) {
    return new zo(t.radius, t.length, t.capSegments, t.radialSegments);
  }
}
class Xi extends Ke {
  constructor(t = 1, e = 1, n = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: s
    };
    const r = t / 2, o = e / 2, a = Math.floor(n), c = Math.floor(s), l = a + 1, h = c + 1, u = t / a, f = e / c, p = [], g = [], x = [], m = [];
    for (let d = 0; d < h; d++) {
      const T = d * f - o;
      for (let E = 0; E < l; E++) {
        const y = E * u - r;
        g.push(y, -T, 0), x.push(0, 0, 1), m.push(E / a), m.push(1 - d / c);
      }
    }
    for (let d = 0; d < c; d++)
      for (let T = 0; T < a; T++) {
        const E = T + l * d, y = T + l * (d + 1), R = T + 1 + l * (d + 1), w = T + 1 + l * d;
        p.push(E, y, w), p.push(y, R, w);
      }
    this.setIndex(p), this.setAttribute("position", new _e(g, 3)), this.setAttribute("normal", new _e(x, 3)), this.setAttribute("uv", new _e(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Xi(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
class Kc extends Ei {
  constructor(t) {
    super(), this.isMeshLambertMaterial = !0, this.type = "MeshLambertMaterial", this.color = new Bt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Bt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Cc, this.normalScale = new ut(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new $e(), this.combine = yo, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
class yu extends Ei {
  constructor(t) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = ih, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
  }
}
class Eu extends Ei {
  constructor(t) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
  }
}
class Zc extends me {
  constructor(t, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new Bt(t), this.intensity = e;
  }
  dispose() {
  }
  copy(t, e) {
    return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay), this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (e.object.target = this.target.uuid), e;
  }
}
const _r = /* @__PURE__ */ new Ft(), Pa = /* @__PURE__ */ new I(), La = /* @__PURE__ */ new I();
class Tu {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new ut(512, 512), this.map = null, this.mapPass = null, this.matrix = new Ft(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new No(), this._frameExtents = new ut(1, 1), this._viewportCount = 1, this._viewports = [
      new ee(0, 0, 1, 1)
    ];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(t) {
    const e = this.camera, n = this.matrix;
    Pa.setFromMatrixPosition(t.matrixWorld), e.position.copy(Pa), La.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(La), e.updateMatrixWorld(), _r.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(_r), n.set(
      0.5,
      0,
      0,
      0.5,
      0,
      0.5,
      0,
      0.5,
      0,
      0,
      0.5,
      0.5,
      0,
      0,
      0,
      1
    ), n.multiply(_r);
  }
  getViewport(t) {
    return this._viewports[t];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(t) {
    return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.mapSize.copy(t.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const t = {};
    return this.intensity !== 1 && (t.intensity = this.intensity), this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(!1).object, delete t.camera.matrix, t;
  }
}
class Jc extends Oc {
  constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = s, this.near = r, this.far = o, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, s, r, o) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2;
    let r = n - t, o = n + t, a = s + e, c = s - e;
    if (this.view !== null && this.view.enabled) {
      const l = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += l * this.view.offsetX, o = r + l * this.view.width, a -= h * this.view.offsetY, c = a - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, o, a, c, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}
class bu extends Tu {
  constructor() {
    super(new Jc(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class jc extends Zc {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(me.DEFAULT_UP), this.updateMatrix(), this.target = new me(), this.shadow = new bu();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class Qc extends Zc {
  constructor(t, e) {
    super(t, e), this.isAmbientLight = !0, this.type = "AmbientLight";
  }
}
class wu extends Ie {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}
const Ia = /* @__PURE__ */ new Ft();
class Au {
  constructor(t, e, n = 0, s = 1 / 0) {
    this.ray = new Po(t, e), this.near = n, this.far = s, this.camera = null, this.layers = new Lo(), this.params = {
      Mesh: {},
      Line: { threshold: 1 },
      LOD: {},
      Points: { threshold: 1 },
      Sprite: {}
    };
  }
  set(t, e) {
    this.ray.set(t, e);
  }
  setFromCamera(t, e) {
    e.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(t.x, t.y, 0.5).unproject(e).sub(this.ray.origin).normalize(), this.camera = e) : e.isOrthographicCamera ? (this.ray.origin.set(t.x, t.y, (e.near + e.far) / (e.near - e.far)).unproject(e), this.ray.direction.set(0, 0, -1).transformDirection(e.matrixWorld), this.camera = e) : console.error("THREE.Raycaster: Unsupported camera type: " + e.type);
  }
  setFromXRController(t) {
    return Ia.identity().extractRotation(t.matrixWorld), this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(Ia), this;
  }
  intersectObject(t, e = !0, n = []) {
    return vo(t, this, n, e), n.sort(Da), n;
  }
  intersectObjects(t, e = !0, n = []) {
    for (let s = 0, r = t.length; s < r; s++)
      vo(t[s], this, n, e);
    return n.sort(Da), n;
  }
}
function Da(i, t) {
  return i.distance - t.distance;
}
function vo(i, t, e, n) {
  let s = !0;
  if (i.layers.test(t.layers) && i.raycast(t, e) === !1 && (s = !1), s === !0 && n === !0) {
    const r = i.children;
    for (let o = 0, a = r.length; o < a; o++)
      vo(r[o], t, e, !0);
  }
}
function Ua(i, t, e, n) {
  const s = Ru(n);
  switch (e) {
    // https://registry.khronos.org/OpenGL-Refpages/es3.0/html/glTexImage2D.xhtml
    case yc:
      return i * t;
    case Tc:
      return i * t;
    case bc:
      return i * t * 2;
    case wc:
      return i * t / s.components * s.byteLength;
    case wo:
      return i * t / s.components * s.byteLength;
    case Ac:
      return i * t * 2 / s.components * s.byteLength;
    case Ao:
      return i * t * 2 / s.components * s.byteLength;
    case Ec:
      return i * t * 3 / s.components * s.byteLength;
    case Se:
      return i * t * 4 / s.components * s.byteLength;
    case Ro:
      return i * t * 4 / s.components * s.byteLength;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_s3tc_srgb/
    case Es:
    case Ts:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case bs:
    case ws:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_pvrtc/
    case Xr:
    case qr:
      return Math.max(i, 16) * Math.max(t, 8) / 4;
    case Wr:
    case Yr:
      return Math.max(i, 8) * Math.max(t, 8) / 2;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_etc/
    case $r:
    case Kr:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case Zr:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_astc/
    case Jr:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case jr:
      return Math.floor((i + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case Qr:
      return Math.floor((i + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case to:
      return Math.floor((i + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case eo:
      return Math.floor((i + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case no:
      return Math.floor((i + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case io:
      return Math.floor((i + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case so:
      return Math.floor((i + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case ro:
      return Math.floor((i + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case oo:
      return Math.floor((i + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case ao:
      return Math.floor((i + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case co:
      return Math.floor((i + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case lo:
      return Math.floor((i + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case ho:
      return Math.floor((i + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_bptc/
    case As:
    case uo:
    case fo:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_rgtc/
    case Rc:
    case po:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 8;
    case mo:
    case go:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(
    `Unable to determine texture byte length for ${e} format.`
  );
}
function Ru(i) {
  switch (i) {
    case pn:
    case xc:
      return { byteLength: 1, components: 1 };
    case zi:
    case Mc:
    case Hi:
      return { byteLength: 2, components: 1 };
    case To:
    case bo:
      return { byteLength: 2, components: 4 };
    case kn:
    case Eo:
    case je:
      return { byteLength: 4, components: 1 };
    case Sc:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: So
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = So);
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
function tl() {
  let i = null, t = !1, e = null, n = null;
  function s(r, o) {
    e(r, o), n = i.requestAnimationFrame(s);
  }
  return {
    start: function() {
      t !== !0 && e !== null && (n = i.requestAnimationFrame(s), t = !0);
    },
    stop: function() {
      i.cancelAnimationFrame(n), t = !1;
    },
    setAnimationLoop: function(r) {
      e = r;
    },
    setContext: function(r) {
      i = r;
    }
  };
}
function Cu(i) {
  const t = /* @__PURE__ */ new WeakMap();
  function e(a, c) {
    const l = a.array, h = a.usage, u = l.byteLength, f = i.createBuffer();
    i.bindBuffer(c, f), i.bufferData(c, l, h), a.onUploadCallback();
    let p;
    if (l instanceof Float32Array)
      p = i.FLOAT;
    else if (l instanceof Uint16Array)
      a.isFloat16BufferAttribute ? p = i.HALF_FLOAT : p = i.UNSIGNED_SHORT;
    else if (l instanceof Int16Array)
      p = i.SHORT;
    else if (l instanceof Uint32Array)
      p = i.UNSIGNED_INT;
    else if (l instanceof Int32Array)
      p = i.INT;
    else if (l instanceof Int8Array)
      p = i.BYTE;
    else if (l instanceof Uint8Array)
      p = i.UNSIGNED_BYTE;
    else if (l instanceof Uint8ClampedArray)
      p = i.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + l);
    return {
      buffer: f,
      type: p,
      bytesPerElement: l.BYTES_PER_ELEMENT,
      version: a.version,
      size: u
    };
  }
  function n(a, c, l) {
    const h = c.array, u = c.updateRanges;
    if (i.bindBuffer(l, a), u.length === 0)
      i.bufferSubData(l, 0, h);
    else {
      u.sort((p, g) => p.start - g.start);
      let f = 0;
      for (let p = 1; p < u.length; p++) {
        const g = u[f], x = u[p];
        x.start <= g.start + g.count + 1 ? g.count = Math.max(
          g.count,
          x.start + x.count - g.start
        ) : (++f, u[f] = x);
      }
      u.length = f + 1;
      for (let p = 0, g = u.length; p < g; p++) {
        const x = u[p];
        i.bufferSubData(
          l,
          x.start * h.BYTES_PER_ELEMENT,
          h,
          x.start,
          x.count
        );
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function s(a) {
    return a.isInterleavedBufferAttribute && (a = a.data), t.get(a);
  }
  function r(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    const c = t.get(a);
    c && (i.deleteBuffer(c.buffer), t.delete(a));
  }
  function o(a, c) {
    if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
      const h = t.get(a);
      (!h || h.version < a.version) && t.set(a, {
        buffer: a.buffer,
        type: a.type,
        bytesPerElement: a.elementSize,
        version: a.version
      });
      return;
    }
    const l = t.get(a);
    if (l === void 0)
      t.set(a, e(a, c));
    else if (l.version < a.version) {
      if (l.size !== a.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(l.buffer, a, c), l.version = a.version;
    }
  }
  return {
    get: s,
    remove: r,
    update: o
  };
}
var Pu = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Lu = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, Iu = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Du = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Uu = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Nu = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Fu = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, Ou = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Bu = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, zu = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, ku = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Vu = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Hu = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, Gu = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Wu = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, Xu = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, Yu = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, qu = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, $u = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Ku = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Zu = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Ju = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, ju = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, Qu = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, td = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, ed = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, nd = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, id = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, sd = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, rd = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, od = "gl_FragColor = linearToOutputTexel( gl_FragColor );", ad = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, cd = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, ld = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, hd = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, ud = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, dd = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, fd = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, pd = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, md = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, gd = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, _d = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, vd = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, xd = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Md = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Sd = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, yd = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, Ed = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Td = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, bd = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, wd = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Ad = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, Rd = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, Cd = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, Pd = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, Ld = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Id = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Dd = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Ud = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Nd = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, Fd = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Od = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Bd = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, zd = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, kd = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Vd = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Hd = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Gd = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Wd = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Xd = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, Yd = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, qd = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, $d = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, Kd = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Zd = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Jd = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, jd = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, Qd = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, tf = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, ef = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, nf = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, sf = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, rf = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, of = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, af = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, cf = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, lf = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, hf = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, uf = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, df = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, ff = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, pf = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, mf = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, gf = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, _f = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, vf = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, xf = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, Mf = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Sf = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, yf = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Ef = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, Tf = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, bf = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, wf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Af = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Rf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, Cf = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Pf = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Lf = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, If = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Df = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Uf = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Nf = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Ff = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, Of = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, Bf = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, zf = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, kf = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Vf = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Hf = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Gf = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Wf = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, Xf = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Yf = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, qf = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, $f = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Kf = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Zf = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, Jf = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, jf = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Qf = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, tp = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, ep = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, np = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, ip = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, sp = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, rp = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, op = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, ap = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, cp = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, lp = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Dt = {
  alphahash_fragment: Pu,
  alphahash_pars_fragment: Lu,
  alphamap_fragment: Iu,
  alphamap_pars_fragment: Du,
  alphatest_fragment: Uu,
  alphatest_pars_fragment: Nu,
  aomap_fragment: Fu,
  aomap_pars_fragment: Ou,
  batching_pars_vertex: Bu,
  batching_vertex: zu,
  begin_vertex: ku,
  beginnormal_vertex: Vu,
  bsdfs: Hu,
  iridescence_fragment: Gu,
  bumpmap_pars_fragment: Wu,
  clipping_planes_fragment: Xu,
  clipping_planes_pars_fragment: Yu,
  clipping_planes_pars_vertex: qu,
  clipping_planes_vertex: $u,
  color_fragment: Ku,
  color_pars_fragment: Zu,
  color_pars_vertex: Ju,
  color_vertex: ju,
  common: Qu,
  cube_uv_reflection_fragment: td,
  defaultnormal_vertex: ed,
  displacementmap_pars_vertex: nd,
  displacementmap_vertex: id,
  emissivemap_fragment: sd,
  emissivemap_pars_fragment: rd,
  colorspace_fragment: od,
  colorspace_pars_fragment: ad,
  envmap_fragment: cd,
  envmap_common_pars_fragment: ld,
  envmap_pars_fragment: hd,
  envmap_pars_vertex: ud,
  envmap_physical_pars_fragment: yd,
  envmap_vertex: dd,
  fog_vertex: fd,
  fog_pars_vertex: pd,
  fog_fragment: md,
  fog_pars_fragment: gd,
  gradientmap_pars_fragment: _d,
  lightmap_pars_fragment: vd,
  lights_lambert_fragment: xd,
  lights_lambert_pars_fragment: Md,
  lights_pars_begin: Sd,
  lights_toon_fragment: Ed,
  lights_toon_pars_fragment: Td,
  lights_phong_fragment: bd,
  lights_phong_pars_fragment: wd,
  lights_physical_fragment: Ad,
  lights_physical_pars_fragment: Rd,
  lights_fragment_begin: Cd,
  lights_fragment_maps: Pd,
  lights_fragment_end: Ld,
  logdepthbuf_fragment: Id,
  logdepthbuf_pars_fragment: Dd,
  logdepthbuf_pars_vertex: Ud,
  logdepthbuf_vertex: Nd,
  map_fragment: Fd,
  map_pars_fragment: Od,
  map_particle_fragment: Bd,
  map_particle_pars_fragment: zd,
  metalnessmap_fragment: kd,
  metalnessmap_pars_fragment: Vd,
  morphinstance_vertex: Hd,
  morphcolor_vertex: Gd,
  morphnormal_vertex: Wd,
  morphtarget_pars_vertex: Xd,
  morphtarget_vertex: Yd,
  normal_fragment_begin: qd,
  normal_fragment_maps: $d,
  normal_pars_fragment: Kd,
  normal_pars_vertex: Zd,
  normal_vertex: Jd,
  normalmap_pars_fragment: jd,
  clearcoat_normal_fragment_begin: Qd,
  clearcoat_normal_fragment_maps: tf,
  clearcoat_pars_fragment: ef,
  iridescence_pars_fragment: nf,
  opaque_fragment: sf,
  packing: rf,
  premultiplied_alpha_fragment: of,
  project_vertex: af,
  dithering_fragment: cf,
  dithering_pars_fragment: lf,
  roughnessmap_fragment: hf,
  roughnessmap_pars_fragment: uf,
  shadowmap_pars_fragment: df,
  shadowmap_pars_vertex: ff,
  shadowmap_vertex: pf,
  shadowmask_pars_fragment: mf,
  skinbase_vertex: gf,
  skinning_pars_vertex: _f,
  skinning_vertex: vf,
  skinnormal_vertex: xf,
  specularmap_fragment: Mf,
  specularmap_pars_fragment: Sf,
  tonemapping_fragment: yf,
  tonemapping_pars_fragment: Ef,
  transmission_fragment: Tf,
  transmission_pars_fragment: bf,
  uv_pars_fragment: wf,
  uv_pars_vertex: Af,
  uv_vertex: Rf,
  worldpos_vertex: Cf,
  background_vert: Pf,
  background_frag: Lf,
  backgroundCube_vert: If,
  backgroundCube_frag: Df,
  cube_vert: Uf,
  cube_frag: Nf,
  depth_vert: Ff,
  depth_frag: Of,
  distanceRGBA_vert: Bf,
  distanceRGBA_frag: zf,
  equirect_vert: kf,
  equirect_frag: Vf,
  linedashed_vert: Hf,
  linedashed_frag: Gf,
  meshbasic_vert: Wf,
  meshbasic_frag: Xf,
  meshlambert_vert: Yf,
  meshlambert_frag: qf,
  meshmatcap_vert: $f,
  meshmatcap_frag: Kf,
  meshnormal_vert: Zf,
  meshnormal_frag: Jf,
  meshphong_vert: jf,
  meshphong_frag: Qf,
  meshphysical_vert: tp,
  meshphysical_frag: ep,
  meshtoon_vert: np,
  meshtoon_frag: ip,
  points_vert: sp,
  points_frag: rp,
  shadow_vert: op,
  shadow_frag: ap,
  sprite_vert: cp,
  sprite_frag: lp
}, st = {
  common: {
    diffuse: { value: /* @__PURE__ */ new Bt(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Lt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Lt() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new Lt() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new Lt() },
    flipEnvMap: { value: -1 },
    reflectivity: { value: 1 },
    // basic, lambert, phong
    ior: { value: 1.5 },
    // physical
    refractionRatio: { value: 0.98 }
    // basic, lambert, phong
  },
  aomap: {
    aoMap: { value: null },
    aoMapIntensity: { value: 1 },
    aoMapTransform: { value: /* @__PURE__ */ new Lt() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new Lt() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new Lt() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new Lt() },
    normalScale: { value: /* @__PURE__ */ new ut(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new Lt() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new Lt() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new Lt() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new Lt() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new Bt(16777215) }
  },
  lights: {
    ambientLightColor: { value: [] },
    lightProbe: { value: [] },
    directionalLights: { value: [], properties: {
      direction: {},
      color: {}
    } },
    directionalLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    directionalShadowMap: { value: [] },
    directionalShadowMatrix: { value: [] },
    spotLights: { value: [], properties: {
      color: {},
      position: {},
      direction: {},
      distance: {},
      coneCos: {},
      penumbraCos: {},
      decay: {}
    } },
    spotLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    spotLightMap: { value: [] },
    spotShadowMap: { value: [] },
    spotLightMatrix: { value: [] },
    pointLights: { value: [], properties: {
      color: {},
      position: {},
      decay: {},
      distance: {}
    } },
    pointLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {},
      shadowCameraNear: {},
      shadowCameraFar: {}
    } },
    pointShadowMap: { value: [] },
    pointShadowMatrix: { value: [] },
    hemisphereLights: { value: [], properties: {
      direction: {},
      skyColor: {},
      groundColor: {}
    } },
    // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
    rectAreaLights: { value: [], properties: {
      color: {},
      position: {},
      width: {},
      height: {}
    } },
    ltc_1: { value: null },
    ltc_2: { value: null }
  },
  points: {
    diffuse: { value: /* @__PURE__ */ new Bt(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Lt() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new Lt() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new Bt(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new ut(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Lt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Lt() },
    alphaTest: { value: 0 }
  }
}, Ze = {
  basic: {
    uniforms: /* @__PURE__ */ we([
      st.common,
      st.specularmap,
      st.envmap,
      st.aomap,
      st.lightmap,
      st.fog
    ]),
    vertexShader: Dt.meshbasic_vert,
    fragmentShader: Dt.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ we([
      st.common,
      st.specularmap,
      st.envmap,
      st.aomap,
      st.lightmap,
      st.emissivemap,
      st.bumpmap,
      st.normalmap,
      st.displacementmap,
      st.fog,
      st.lights,
      {
        emissive: { value: /* @__PURE__ */ new Bt(0) }
      }
    ]),
    vertexShader: Dt.meshlambert_vert,
    fragmentShader: Dt.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ we([
      st.common,
      st.specularmap,
      st.envmap,
      st.aomap,
      st.lightmap,
      st.emissivemap,
      st.bumpmap,
      st.normalmap,
      st.displacementmap,
      st.fog,
      st.lights,
      {
        emissive: { value: /* @__PURE__ */ new Bt(0) },
        specular: { value: /* @__PURE__ */ new Bt(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: Dt.meshphong_vert,
    fragmentShader: Dt.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ we([
      st.common,
      st.envmap,
      st.aomap,
      st.lightmap,
      st.emissivemap,
      st.bumpmap,
      st.normalmap,
      st.displacementmap,
      st.roughnessmap,
      st.metalnessmap,
      st.fog,
      st.lights,
      {
        emissive: { value: /* @__PURE__ */ new Bt(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Dt.meshphysical_vert,
    fragmentShader: Dt.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ we([
      st.common,
      st.aomap,
      st.lightmap,
      st.emissivemap,
      st.bumpmap,
      st.normalmap,
      st.displacementmap,
      st.gradientmap,
      st.fog,
      st.lights,
      {
        emissive: { value: /* @__PURE__ */ new Bt(0) }
      }
    ]),
    vertexShader: Dt.meshtoon_vert,
    fragmentShader: Dt.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ we([
      st.common,
      st.bumpmap,
      st.normalmap,
      st.displacementmap,
      st.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: Dt.meshmatcap_vert,
    fragmentShader: Dt.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ we([
      st.points,
      st.fog
    ]),
    vertexShader: Dt.points_vert,
    fragmentShader: Dt.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ we([
      st.common,
      st.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: Dt.linedashed_vert,
    fragmentShader: Dt.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ we([
      st.common,
      st.displacementmap
    ]),
    vertexShader: Dt.depth_vert,
    fragmentShader: Dt.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ we([
      st.common,
      st.bumpmap,
      st.normalmap,
      st.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Dt.meshnormal_vert,
    fragmentShader: Dt.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ we([
      st.sprite,
      st.fog
    ]),
    vertexShader: Dt.sprite_vert,
    fragmentShader: Dt.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new Lt() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: Dt.background_vert,
    fragmentShader: Dt.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new Lt() }
    },
    vertexShader: Dt.backgroundCube_vert,
    fragmentShader: Dt.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: Dt.cube_vert,
    fragmentShader: Dt.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: Dt.equirect_vert,
    fragmentShader: Dt.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ we([
      st.common,
      st.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new I() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: Dt.distanceRGBA_vert,
    fragmentShader: Dt.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ we([
      st.lights,
      st.fog,
      {
        color: { value: /* @__PURE__ */ new Bt(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Dt.shadow_vert,
    fragmentShader: Dt.shadow_frag
  }
};
Ze.physical = {
  uniforms: /* @__PURE__ */ we([
    Ze.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new Lt() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Lt() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new ut(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Lt() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new Lt() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Lt() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new Bt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new Lt() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Lt() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new Lt() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new ut() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new Lt() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new Bt(0) },
      specularColor: { value: /* @__PURE__ */ new Bt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new Lt() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new Lt() },
      anisotropyVector: { value: /* @__PURE__ */ new ut() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new Lt() }
    }
  ]),
  vertexShader: Dt.meshphysical_vert,
  fragmentShader: Dt.meshphysical_frag
};
const vs = { r: 0, b: 0, g: 0 }, In = /* @__PURE__ */ new $e(), hp = /* @__PURE__ */ new Ft();
function up(i, t, e, n, s, r, o) {
  const a = new Bt(0);
  let c = r === !0 ? 0 : 1, l, h, u = null, f = 0, p = null;
  function g(E) {
    let y = E.isScene === !0 ? E.background : null;
    return y && y.isTexture && (y = (E.backgroundBlurriness > 0 ? e : t).get(y)), y;
  }
  function x(E) {
    let y = !1;
    const R = g(E);
    R === null ? d(a, c) : R && R.isColor && (d(R, 1), y = !0);
    const w = i.xr.getEnvironmentBlendMode();
    w === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, o) : w === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o), (i.autoClear || y) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function m(E, y) {
    const R = g(y);
    R && (R.isCubeTexture || R.mapping === Ns) ? (h === void 0 && (h = new ye(
      new Ti(1, 1, 1),
      new mn({
        name: "BackgroundCubeMaterial",
        uniforms: Si(Ze.backgroundCube.uniforms),
        vertexShader: Ze.backgroundCube.vertexShader,
        fragmentShader: Ze.backgroundCube.fragmentShader,
        side: Ae,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(w, A, C) {
      this.matrixWorld.copyPosition(C.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), s.update(h)), In.copy(y.backgroundRotation), In.x *= -1, In.y *= -1, In.z *= -1, R.isCubeTexture && R.isRenderTargetTexture === !1 && (In.y *= -1, In.z *= -1), h.material.uniforms.envMap.value = R, h.material.uniforms.flipEnvMap.value = R.isCubeTexture && R.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = y.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(hp.makeRotationFromEuler(In)), h.material.toneMapped = qt.getTransfer(R.colorSpace) !== jt, (u !== R || f !== R.version || p !== i.toneMapping) && (h.material.needsUpdate = !0, u = R, f = R.version, p = i.toneMapping), h.layers.enableAll(), E.unshift(h, h.geometry, h.material, 0, 0, null)) : R && R.isTexture && (l === void 0 && (l = new ye(
      new Xi(2, 2),
      new mn({
        name: "BackgroundMaterial",
        uniforms: Si(Ze.background.uniforms),
        vertexShader: Ze.background.vertexShader,
        fragmentShader: Ze.background.fragmentShader,
        side: bn,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), s.update(l)), l.material.uniforms.t2D.value = R, l.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, l.material.toneMapped = qt.getTransfer(R.colorSpace) !== jt, R.matrixAutoUpdate === !0 && R.updateMatrix(), l.material.uniforms.uvTransform.value.copy(R.matrix), (u !== R || f !== R.version || p !== i.toneMapping) && (l.material.needsUpdate = !0, u = R, f = R.version, p = i.toneMapping), l.layers.enableAll(), E.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function d(E, y) {
    E.getRGB(vs, Fc(i)), n.buffers.color.setClear(vs.r, vs.g, vs.b, y, o);
  }
  function T() {
    h !== void 0 && (h.geometry.dispose(), h.material.dispose()), l !== void 0 && (l.geometry.dispose(), l.material.dispose());
  }
  return {
    getClearColor: function() {
      return a;
    },
    setClearColor: function(E, y = 1) {
      a.set(E), c = y, d(a, c);
    },
    getClearAlpha: function() {
      return c;
    },
    setClearAlpha: function(E) {
      c = E, d(a, c);
    },
    render: x,
    addToRenderList: m,
    dispose: T
  };
}
function dp(i, t) {
  const e = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, s = f(null);
  let r = s, o = !1;
  function a(M, P, F, O, G) {
    let q = !1;
    const V = u(O, F, P);
    r !== V && (r = V, l(r.object)), q = p(M, O, F, G), q && g(M, O, F, G), G !== null && t.update(G, i.ELEMENT_ARRAY_BUFFER), (q || o) && (o = !1, y(M, P, F, O), G !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(G).buffer));
  }
  function c() {
    return i.createVertexArray();
  }
  function l(M) {
    return i.bindVertexArray(M);
  }
  function h(M) {
    return i.deleteVertexArray(M);
  }
  function u(M, P, F) {
    const O = F.wireframe === !0;
    let G = n[M.id];
    G === void 0 && (G = {}, n[M.id] = G);
    let q = G[P.id];
    q === void 0 && (q = {}, G[P.id] = q);
    let V = q[O];
    return V === void 0 && (V = f(c()), q[O] = V), V;
  }
  function f(M) {
    const P = [], F = [], O = [];
    for (let G = 0; G < e; G++)
      P[G] = 0, F[G] = 0, O[G] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: P,
      enabledAttributes: F,
      attributeDivisors: O,
      object: M,
      attributes: {},
      index: null
    };
  }
  function p(M, P, F, O) {
    const G = r.attributes, q = P.attributes;
    let V = 0;
    const Z = F.getAttributes();
    for (const k in Z)
      if (Z[k].location >= 0) {
        const j = G[k];
        let _t = q[k];
        if (_t === void 0 && (k === "instanceMatrix" && M.instanceMatrix && (_t = M.instanceMatrix), k === "instanceColor" && M.instanceColor && (_t = M.instanceColor)), j === void 0 || j.attribute !== _t || _t && j.data !== _t.data) return !0;
        V++;
      }
    return r.attributesNum !== V || r.index !== O;
  }
  function g(M, P, F, O) {
    const G = {}, q = P.attributes;
    let V = 0;
    const Z = F.getAttributes();
    for (const k in Z)
      if (Z[k].location >= 0) {
        let j = q[k];
        j === void 0 && (k === "instanceMatrix" && M.instanceMatrix && (j = M.instanceMatrix), k === "instanceColor" && M.instanceColor && (j = M.instanceColor));
        const _t = {};
        _t.attribute = j, j && j.data && (_t.data = j.data), G[k] = _t, V++;
      }
    r.attributes = G, r.attributesNum = V, r.index = O;
  }
  function x() {
    const M = r.newAttributes;
    for (let P = 0, F = M.length; P < F; P++)
      M[P] = 0;
  }
  function m(M) {
    d(M, 0);
  }
  function d(M, P) {
    const F = r.newAttributes, O = r.enabledAttributes, G = r.attributeDivisors;
    F[M] = 1, O[M] === 0 && (i.enableVertexAttribArray(M), O[M] = 1), G[M] !== P && (i.vertexAttribDivisor(M, P), G[M] = P);
  }
  function T() {
    const M = r.newAttributes, P = r.enabledAttributes;
    for (let F = 0, O = P.length; F < O; F++)
      P[F] !== M[F] && (i.disableVertexAttribArray(F), P[F] = 0);
  }
  function E(M, P, F, O, G, q, V) {
    V === !0 ? i.vertexAttribIPointer(M, P, F, G, q) : i.vertexAttribPointer(M, P, F, O, G, q);
  }
  function y(M, P, F, O) {
    x();
    const G = O.attributes, q = F.getAttributes(), V = P.defaultAttributeValues;
    for (const Z in q) {
      const k = q[Z];
      if (k.location >= 0) {
        let nt = G[Z];
        if (nt === void 0 && (Z === "instanceMatrix" && M.instanceMatrix && (nt = M.instanceMatrix), Z === "instanceColor" && M.instanceColor && (nt = M.instanceColor)), nt !== void 0) {
          const j = nt.normalized, _t = nt.itemSize, Rt = t.get(nt);
          if (Rt === void 0) continue;
          const Xt = Rt.buffer, X = Rt.type, et = Rt.bytesPerElement, gt = X === i.INT || X === i.UNSIGNED_INT || nt.gpuType === Eo;
          if (nt.isInterleavedBufferAttribute) {
            const it = nt.data, St = it.stride, bt = nt.offset;
            if (it.isInstancedInterleavedBuffer) {
              for (let Ut = 0; Ut < k.locationSize; Ut++)
                d(k.location + Ut, it.meshPerAttribute);
              M.isInstancedMesh !== !0 && O._maxInstanceCount === void 0 && (O._maxInstanceCount = it.meshPerAttribute * it.count);
            } else
              for (let Ut = 0; Ut < k.locationSize; Ut++)
                m(k.location + Ut);
            i.bindBuffer(i.ARRAY_BUFFER, Xt);
            for (let Ut = 0; Ut < k.locationSize; Ut++)
              E(
                k.location + Ut,
                _t / k.locationSize,
                X,
                j,
                St * et,
                (bt + _t / k.locationSize * Ut) * et,
                gt
              );
          } else {
            if (nt.isInstancedBufferAttribute) {
              for (let it = 0; it < k.locationSize; it++)
                d(k.location + it, nt.meshPerAttribute);
              M.isInstancedMesh !== !0 && O._maxInstanceCount === void 0 && (O._maxInstanceCount = nt.meshPerAttribute * nt.count);
            } else
              for (let it = 0; it < k.locationSize; it++)
                m(k.location + it);
            i.bindBuffer(i.ARRAY_BUFFER, Xt);
            for (let it = 0; it < k.locationSize; it++)
              E(
                k.location + it,
                _t / k.locationSize,
                X,
                j,
                _t * et,
                _t / k.locationSize * it * et,
                gt
              );
          }
        } else if (V !== void 0) {
          const j = V[Z];
          if (j !== void 0)
            switch (j.length) {
              case 2:
                i.vertexAttrib2fv(k.location, j);
                break;
              case 3:
                i.vertexAttrib3fv(k.location, j);
                break;
              case 4:
                i.vertexAttrib4fv(k.location, j);
                break;
              default:
                i.vertexAttrib1fv(k.location, j);
            }
        }
      }
    }
    T();
  }
  function R() {
    C();
    for (const M in n) {
      const P = n[M];
      for (const F in P) {
        const O = P[F];
        for (const G in O)
          h(O[G].object), delete O[G];
        delete P[F];
      }
      delete n[M];
    }
  }
  function w(M) {
    if (n[M.id] === void 0) return;
    const P = n[M.id];
    for (const F in P) {
      const O = P[F];
      for (const G in O)
        h(O[G].object), delete O[G];
      delete P[F];
    }
    delete n[M.id];
  }
  function A(M) {
    for (const P in n) {
      const F = n[P];
      if (F[M.id] === void 0) continue;
      const O = F[M.id];
      for (const G in O)
        h(O[G].object), delete O[G];
      delete F[M.id];
    }
  }
  function C() {
    _(), o = !0, r !== s && (r = s, l(r.object));
  }
  function _() {
    s.geometry = null, s.program = null, s.wireframe = !1;
  }
  return {
    setup: a,
    reset: C,
    resetDefaultState: _,
    dispose: R,
    releaseStatesOfGeometry: w,
    releaseStatesOfProgram: A,
    initAttributes: x,
    enableAttribute: m,
    disableUnusedAttributes: T
  };
}
function fp(i, t, e) {
  let n;
  function s(l) {
    n = l;
  }
  function r(l, h) {
    i.drawArrays(n, l, h), e.update(h, n, 1);
  }
  function o(l, h, u) {
    u !== 0 && (i.drawArraysInstanced(n, l, h, u), e.update(h, n, u));
  }
  function a(l, h, u) {
    if (u === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, l, 0, h, 0, u);
    let p = 0;
    for (let g = 0; g < u; g++)
      p += h[g];
    e.update(p, n, 1);
  }
  function c(l, h, u, f) {
    if (u === 0) return;
    const p = t.get("WEBGL_multi_draw");
    if (p === null)
      for (let g = 0; g < l.length; g++)
        o(l[g], h[g], f[g]);
    else {
      p.multiDrawArraysInstancedWEBGL(n, l, 0, h, 0, f, 0, u);
      let g = 0;
      for (let x = 0; x < u; x++)
        g += h[x] * f[x];
      e.update(g, n, 1);
    }
  }
  this.setMode = s, this.render = r, this.renderInstances = o, this.renderMultiDraw = a, this.renderMultiDrawInstances = c;
}
function pp(i, t, e, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const A = t.get("EXT_texture_filter_anisotropic");
      s = i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      s = 0;
    return s;
  }
  function o(A) {
    return !(A !== Se && n.convert(A) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(A) {
    const C = A === Hi && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(A !== pn && n.convert(A) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    A !== je && !C);
  }
  function c(A) {
    if (A === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0)
        return "highp";
      A = "mediump";
    }
    return A === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let l = e.precision !== void 0 ? e.precision : "highp";
  const h = c(l);
  h !== l && (console.warn("THREE.WebGLRenderer:", l, "not supported, using", h, "instead."), l = h);
  const u = e.logarithmicDepthBuffer === !0, f = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), p = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), g = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), x = i.getParameter(i.MAX_TEXTURE_SIZE), m = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), d = i.getParameter(i.MAX_VERTEX_ATTRIBS), T = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), E = i.getParameter(i.MAX_VARYING_VECTORS), y = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), R = g > 0, w = i.getParameter(i.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: r,
    getMaxPrecision: c,
    textureFormatReadable: o,
    textureTypeReadable: a,
    precision: l,
    logarithmicDepthBuffer: u,
    reverseDepthBuffer: f,
    maxTextures: p,
    maxVertexTextures: g,
    maxTextureSize: x,
    maxCubemapSize: m,
    maxAttributes: d,
    maxVertexUniforms: T,
    maxVaryings: E,
    maxFragmentUniforms: y,
    vertexTextures: R,
    maxSamples: w
  };
}
function mp(i) {
  const t = this;
  let e = null, n = 0, s = !1, r = !1;
  const o = new Un(), a = new Lt(), c = { value: null, needsUpdate: !1 };
  this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, f) {
    const p = u.length !== 0 || f || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || s;
    return s = f, n = u.length, p;
  }, this.beginShadows = function() {
    r = !0, h(null);
  }, this.endShadows = function() {
    r = !1;
  }, this.setGlobalState = function(u, f) {
    e = h(u, f, 0);
  }, this.setState = function(u, f, p) {
    const g = u.clippingPlanes, x = u.clipIntersection, m = u.clipShadows, d = i.get(u);
    if (!s || g === null || g.length === 0 || r && !m)
      r ? h(null) : l();
    else {
      const T = r ? 0 : n, E = T * 4;
      let y = d.clippingState || null;
      c.value = y, y = h(g, f, E, p);
      for (let R = 0; R !== E; ++R)
        y[R] = e[R];
      d.clippingState = y, this.numIntersection = x ? this.numPlanes : 0, this.numPlanes += T;
    }
  };
  function l() {
    c.value !== e && (c.value = e, c.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, f, p, g) {
    const x = u !== null ? u.length : 0;
    let m = null;
    if (x !== 0) {
      if (m = c.value, g !== !0 || m === null) {
        const d = p + x * 4, T = f.matrixWorldInverse;
        a.getNormalMatrix(T), (m === null || m.length < d) && (m = new Float32Array(d));
        for (let E = 0, y = p; E !== x; ++E, y += 4)
          o.copy(u[E]).applyMatrix4(T, a), o.normal.toArray(m, y), m[y + 3] = o.constant;
      }
      c.value = m, c.needsUpdate = !0;
    }
    return t.numPlanes = x, t.numIntersection = 0, m;
  }
}
function gp(i) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(o, a) {
    return a === Vr ? o.mapping = gi : a === Hr && (o.mapping = _i), o;
  }
  function n(o) {
    if (o && o.isTexture) {
      const a = o.mapping;
      if (a === Vr || a === Hr)
        if (t.has(o)) {
          const c = t.get(o).texture;
          return e(c, o.mapping);
        } else {
          const c = o.image;
          if (c && c.height > 0) {
            const l = new tu(c.height);
            return l.fromEquirectangularTexture(i, o), t.set(o, l), o.addEventListener("dispose", s), e(l.texture, o.mapping);
          } else
            return null;
        }
    }
    return o;
  }
  function s(o) {
    const a = o.target;
    a.removeEventListener("dispose", s);
    const c = t.get(a);
    c !== void 0 && (t.delete(a), c.dispose());
  }
  function r() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: r
  };
}
const ui = 4, Na = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], On = 20, vr = /* @__PURE__ */ new Jc(), Fa = /* @__PURE__ */ new Bt();
let xr = null, Mr = 0, Sr = 0, yr = !1;
const Nn = (1 + Math.sqrt(5)) / 2, ai = 1 / Nn, Oa = [
  /* @__PURE__ */ new I(-Nn, ai, 0),
  /* @__PURE__ */ new I(Nn, ai, 0),
  /* @__PURE__ */ new I(-ai, 0, Nn),
  /* @__PURE__ */ new I(ai, 0, Nn),
  /* @__PURE__ */ new I(0, Nn, -ai),
  /* @__PURE__ */ new I(0, Nn, ai),
  /* @__PURE__ */ new I(-1, 1, -1),
  /* @__PURE__ */ new I(1, 1, -1),
  /* @__PURE__ */ new I(-1, 1, 1),
  /* @__PURE__ */ new I(1, 1, 1)
];
class Ba {
  constructor(t) {
    this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  /**
   * Generates a PMREM from a supplied Scene, which can be faster than using an
   * image if networking bandwidth is low. Optional sigma specifies a blur radius
   * in radians to be applied to the scene before PMREM generation. Optional near
   * and far planes ensure the scene is rendered in its entirety (the cubeCamera
   * is placed at the origin).
   *
   * @param {Scene} scene
   * @param {number} sigma
   * @param {number} near
   * @param {number} far
   * @return {WebGLRenderTarget}
   */
  fromScene(t, e = 0, n = 0.1, s = 100) {
    xr = this._renderer.getRenderTarget(), Mr = this._renderer.getActiveCubeFace(), Sr = this._renderer.getActiveMipmapLevel(), yr = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
    const r = this._allocateTargets();
    return r.depthBuffer = !0, this._sceneToCubeUV(t, n, s, r), e > 0 && this._blur(r, 0, 0, e), this._applyPMREM(r), this._cleanup(r), r;
  }
  /**
   * Generates a PMREM from an equirectangular texture, which can be either LDR
   * or HDR. The ideal input image size is 1k (1024 x 512),
   * as this matches best with the 256 x 256 cubemap output.
   * The smallest supported equirectangular image size is 64 x 32.
   *
   * @param {Texture} equirectangular
   * @param {WebGLRenderTarget} [renderTarget=null] - Optional render target.
   * @return {WebGLRenderTarget}
   */
  fromEquirectangular(t, e = null) {
    return this._fromTexture(t, e);
  }
  /**
   * Generates a PMREM from an cubemap texture, which can be either LDR
   * or HDR. The ideal input cube size is 256 x 256,
   * as this matches best with the 256 x 256 cubemap output.
   * The smallest supported cube size is 16 x 16.
   *
   * @param {Texture} cubemap
   * @param {null} [renderTarget=null] - Optional render target.
   * @return {WebGLRenderTarget}
   */
  fromCubemap(t, e = null) {
    return this._fromTexture(t, e);
  }
  /**
   * Pre-compiles the cubemap shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Va(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = ka(), this._compileMaterial(this._equirectMaterial));
  }
  /**
   * Disposes of the PMREMGenerator's internal memory. Note that PMREMGenerator is a static class,
   * so you should not need more than one PMREMGenerator object. If you do, calling dispose() on
   * one of them will cause any others to also become unusable.
   */
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  // private interface
  _setSize(t) {
    this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let t = 0; t < this._lodPlanes.length; t++)
      this._lodPlanes[t].dispose();
  }
  _cleanup(t) {
    this._renderer.setRenderTarget(xr, Mr, Sr), this._renderer.xr.enabled = yr, t.scissorTest = !1, xs(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === gi || t.mapping === _i ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), xr = this._renderer.getRenderTarget(), Mr = this._renderer.getActiveCubeFace(), Sr = this._renderer.getActiveMipmapLevel(), yr = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
    const n = e || this._allocateTargets();
    return this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    const t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, n = {
      magFilter: pe,
      minFilter: pe,
      generateMipmaps: !1,
      type: Hi,
      format: Se,
      colorSpace: Mi,
      depthBuffer: !1
    }, s = za(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = za(t, e, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = _p(r)), this._blurMaterial = vp(r, t, e);
    }
    return s;
  }
  _compileMaterial(t) {
    const e = new ye(this._lodPlanes[0], t);
    this._renderer.compile(e, vr);
  }
  _sceneToCubeUV(t, e, n, s) {
    const a = new Ie(90, 1, e, n), c = [1, -1, 1, 1, 1, 1], l = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, f = h.toneMapping;
    h.getClearColor(Fa), h.toneMapping = Tn, h.autoClear = !1;
    const p = new Wi({
      name: "PMREM.Background",
      side: Ae,
      depthWrite: !1,
      depthTest: !1
    }), g = new ye(new Ti(), p);
    let x = !1;
    const m = t.background;
    m ? m.isColor && (p.color.copy(m), t.background = null, x = !0) : (p.color.copy(Fa), x = !0);
    for (let d = 0; d < 6; d++) {
      const T = d % 3;
      T === 0 ? (a.up.set(0, c[d], 0), a.lookAt(l[d], 0, 0)) : T === 1 ? (a.up.set(0, 0, c[d]), a.lookAt(0, l[d], 0)) : (a.up.set(0, c[d], 0), a.lookAt(0, 0, l[d]));
      const E = this._cubeSize;
      xs(s, T * E, d > 2 ? E : 0, E, E), h.setRenderTarget(s), x && h.render(g, a), h.render(t, a);
    }
    g.geometry.dispose(), g.material.dispose(), h.toneMapping = f, h.autoClear = u, t.background = m;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, s = t.mapping === gi || t.mapping === _i;
    s ? (this._cubemapMaterial === null && (this._cubemapMaterial = Va()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = ka());
    const r = s ? this._cubemapMaterial : this._equirectMaterial, o = new ye(this._lodPlanes[0], r), a = r.uniforms;
    a.envMap.value = t;
    const c = this._cubeSize;
    xs(e, 0, 0, 3 * c, 2 * c), n.setRenderTarget(e), n.render(o, vr);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    const s = this._lodPlanes.length;
    for (let r = 1; r < s; r++) {
      const o = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), a = Oa[(s - r - 1) % Oa.length];
      this._blur(t, r - 1, r, o, a);
    }
    e.autoClear = n;
  }
  /**
   * This is a two-pass Gaussian blur for a cubemap. Normally this is done
   * vertically and horizontally, but this breaks down on a cube. Here we apply
   * the blur latitudinally (around the poles), and then longitudinally (towards
   * the poles) to approximate the orthogonally-separable blur. It is least
   * accurate at the poles, but still does a decent job.
   *
   * @param {WebGLRenderTarget} cubeUVRenderTarget
   * @param {number} lodIn
   * @param {number} lodOut
   * @param {number} sigma
   * @param {Vector3} [poleAxis]
   */
  _blur(t, e, n, s, r) {
    const o = this._pingPongRenderTarget;
    this._halfBlur(
      t,
      o,
      e,
      n,
      s,
      "latitudinal",
      r
    ), this._halfBlur(
      o,
      t,
      n,
      n,
      s,
      "longitudinal",
      r
    );
  }
  _halfBlur(t, e, n, s, r, o, a) {
    const c = this._renderer, l = this._blurMaterial;
    o !== "latitudinal" && o !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const h = 3, u = new ye(this._lodPlanes[s], l), f = l.uniforms, p = this._sizeLods[n] - 1, g = isFinite(r) ? Math.PI / (2 * p) : 2 * Math.PI / (2 * On - 1), x = r / g, m = isFinite(r) ? 1 + Math.floor(h * x) : On;
    m > On && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${On}`);
    const d = [];
    let T = 0;
    for (let A = 0; A < On; ++A) {
      const C = A / x, _ = Math.exp(-C * C / 2);
      d.push(_), A === 0 ? T += _ : A < m && (T += 2 * _);
    }
    for (let A = 0; A < d.length; A++)
      d[A] = d[A] / T;
    f.envMap.value = t.texture, f.samples.value = m, f.weights.value = d, f.latitudinal.value = o === "latitudinal", a && (f.poleAxis.value = a);
    const { _lodMax: E } = this;
    f.dTheta.value = g, f.mipInt.value = E - n;
    const y = this._sizeLods[s], R = 3 * y * (s > E - ui ? s - E + ui : 0), w = 4 * (this._cubeSize - y);
    xs(e, R, w, 3 * y, 2 * y), c.setRenderTarget(e), c.render(u, vr);
  }
}
function _p(i) {
  const t = [], e = [], n = [];
  let s = i;
  const r = i - ui + 1 + Na.length;
  for (let o = 0; o < r; o++) {
    const a = Math.pow(2, s);
    e.push(a);
    let c = 1 / a;
    o > i - ui ? c = Na[o - i + ui - 1] : o === 0 && (c = 0), n.push(c);
    const l = 1 / (a - 2), h = -l, u = 1 + l, f = [h, h, u, h, u, u, h, h, u, u, h, u], p = 6, g = 6, x = 3, m = 2, d = 1, T = new Float32Array(x * g * p), E = new Float32Array(m * g * p), y = new Float32Array(d * g * p);
    for (let w = 0; w < p; w++) {
      const A = w % 3 * 2 / 3 - 1, C = w > 2 ? 0 : -1, _ = [
        A,
        C,
        0,
        A + 2 / 3,
        C,
        0,
        A + 2 / 3,
        C + 1,
        0,
        A,
        C,
        0,
        A + 2 / 3,
        C + 1,
        0,
        A,
        C + 1,
        0
      ];
      T.set(_, x * g * w), E.set(f, m * g * w);
      const M = [w, w, w, w, w, w];
      y.set(M, d * g * w);
    }
    const R = new Ke();
    R.setAttribute("position", new qe(T, x)), R.setAttribute("uv", new qe(E, m)), R.setAttribute("faceIndex", new qe(y, d)), t.push(R), s > ui && s--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function za(i, t, e) {
  const n = new Vn(i, t, e);
  return n.texture.mapping = Ns, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function xs(i, t, e, n, s) {
  i.viewport.set(t, e, n, s), i.scissor.set(t, e, n, s);
}
function vp(i, t, e) {
  const n = new Float32Array(On), s = new I(0, 1, 0);
  return new mn({
    name: "SphericalGaussianBlur",
    defines: {
      n: On,
      CUBEUV_TEXEL_WIDTH: 1 / t,
      CUBEUV_TEXEL_HEIGHT: 1 / e,
      CUBEUV_MAX_MIP: `${i}.0`
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: s }
    },
    vertexShader: ko(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`
    ),
    blending: En,
    depthTest: !1,
    depthWrite: !1
  });
}
function ka() {
  return new mn({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: ko(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`
    ),
    blending: En,
    depthTest: !1,
    depthWrite: !1
  });
}
function Va() {
  return new mn({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: ko(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`
    ),
    blending: En,
    depthTest: !1,
    depthWrite: !1
  });
}
function ko() {
  return (
    /* glsl */
    `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`
  );
}
function xp(i) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(a) {
    if (a && a.isTexture) {
      const c = a.mapping, l = c === Vr || c === Hr, h = c === gi || c === _i;
      if (l || h) {
        let u = t.get(a);
        const f = u !== void 0 ? u.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== f)
          return e === null && (e = new Ba(i)), u = l ? e.fromEquirectangular(a, u) : e.fromCubemap(a, u), u.texture.pmremVersion = a.pmremVersion, t.set(a, u), u.texture;
        if (u !== void 0)
          return u.texture;
        {
          const p = a.image;
          return l && p && p.height > 0 || h && p && s(p) ? (e === null && (e = new Ba(i)), u = l ? e.fromEquirectangular(a) : e.fromCubemap(a), u.texture.pmremVersion = a.pmremVersion, t.set(a, u), a.addEventListener("dispose", r), u.texture) : null;
        }
      }
    }
    return a;
  }
  function s(a) {
    let c = 0;
    const l = 6;
    for (let h = 0; h < l; h++)
      a[h] !== void 0 && c++;
    return c === l;
  }
  function r(a) {
    const c = a.target;
    c.removeEventListener("dispose", r);
    const l = t.get(c);
    l !== void 0 && (t.delete(c), l.dispose());
  }
  function o() {
    t = /* @__PURE__ */ new WeakMap(), e !== null && (e.dispose(), e = null);
  }
  return {
    get: n,
    dispose: o
  };
}
function Mp(i) {
  const t = {};
  function e(n) {
    if (t[n] !== void 0)
      return t[n];
    let s;
    switch (n) {
      case "WEBGL_depth_texture":
        s = i.getExtension("WEBGL_depth_texture") || i.getExtension("MOZ_WEBGL_depth_texture") || i.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s = i.getExtension("EXT_texture_filter_anisotropic") || i.getExtension("MOZ_EXT_texture_filter_anisotropic") || i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s = i.getExtension("WEBGL_compressed_texture_s3tc") || i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s = i.getExtension("WEBGL_compressed_texture_pvrtc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = i.getExtension(n);
    }
    return t[n] = s, s;
  }
  return {
    has: function(n) {
      return e(n) !== null;
    },
    init: function() {
      e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"), e("WEBGL_render_shared_exponent");
    },
    get: function(n) {
      const s = e(n);
      return s === null && hi("THREE.WebGLRenderer: " + n + " extension not supported."), s;
    }
  };
}
function Sp(i, t, e, n) {
  const s = {}, r = /* @__PURE__ */ new WeakMap();
  function o(u) {
    const f = u.target;
    f.index !== null && t.remove(f.index);
    for (const g in f.attributes)
      t.remove(f.attributes[g]);
    f.removeEventListener("dispose", o), delete s[f.id];
    const p = r.get(f);
    p && (t.remove(p), r.delete(f)), n.releaseStatesOfGeometry(f), f.isInstancedBufferGeometry === !0 && delete f._maxInstanceCount, e.memory.geometries--;
  }
  function a(u, f) {
    return s[f.id] === !0 || (f.addEventListener("dispose", o), s[f.id] = !0, e.memory.geometries++), f;
  }
  function c(u) {
    const f = u.attributes;
    for (const p in f)
      t.update(f[p], i.ARRAY_BUFFER);
  }
  function l(u) {
    const f = [], p = u.index, g = u.attributes.position;
    let x = 0;
    if (p !== null) {
      const T = p.array;
      x = p.version;
      for (let E = 0, y = T.length; E < y; E += 3) {
        const R = T[E + 0], w = T[E + 1], A = T[E + 2];
        f.push(R, w, w, A, A, R);
      }
    } else if (g !== void 0) {
      const T = g.array;
      x = g.version;
      for (let E = 0, y = T.length / 3 - 1; E < y; E += 3) {
        const R = E + 0, w = E + 1, A = E + 2;
        f.push(R, w, w, A, A, R);
      }
    } else
      return;
    const m = new (Lc(f) ? Nc : Io)(f, 1);
    m.version = x;
    const d = r.get(u);
    d && t.remove(d), r.set(u, m);
  }
  function h(u) {
    const f = r.get(u);
    if (f) {
      const p = u.index;
      p !== null && f.version < p.version && l(u);
    } else
      l(u);
    return r.get(u);
  }
  return {
    get: a,
    update: c,
    getWireframeAttribute: h
  };
}
function yp(i, t, e) {
  let n;
  function s(f) {
    n = f;
  }
  let r, o;
  function a(f) {
    r = f.type, o = f.bytesPerElement;
  }
  function c(f, p) {
    i.drawElements(n, p, r, f * o), e.update(p, n, 1);
  }
  function l(f, p, g) {
    g !== 0 && (i.drawElementsInstanced(n, p, r, f * o, g), e.update(p, n, g));
  }
  function h(f, p, g) {
    if (g === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, p, 0, r, f, 0, g);
    let m = 0;
    for (let d = 0; d < g; d++)
      m += p[d];
    e.update(m, n, 1);
  }
  function u(f, p, g, x) {
    if (g === 0) return;
    const m = t.get("WEBGL_multi_draw");
    if (m === null)
      for (let d = 0; d < f.length; d++)
        l(f[d] / o, p[d], x[d]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, p, 0, r, f, 0, x, 0, g);
      let d = 0;
      for (let T = 0; T < g; T++)
        d += p[T] * x[T];
      e.update(d, n, 1);
    }
  }
  this.setMode = s, this.setIndex = a, this.render = c, this.renderInstances = l, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function Ep(i) {
  const t = {
    geometries: 0,
    textures: 0
  }, e = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  function n(r, o, a) {
    switch (e.calls++, o) {
      case i.TRIANGLES:
        e.triangles += a * (r / 3);
        break;
      case i.LINES:
        e.lines += a * (r / 2);
        break;
      case i.LINE_STRIP:
        e.lines += a * (r - 1);
        break;
      case i.LINE_LOOP:
        e.lines += a * r;
        break;
      case i.POINTS:
        e.points += a * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function s() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return {
    memory: t,
    render: e,
    programs: null,
    autoReset: !0,
    reset: s,
    update: n
  };
}
function Tp(i, t, e) {
  const n = /* @__PURE__ */ new WeakMap(), s = new ee();
  function r(o, a, c) {
    const l = o.morphTargetInfluences, h = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, u = h !== void 0 ? h.length : 0;
    let f = n.get(a);
    if (f === void 0 || f.count !== u) {
      let _ = function() {
        A.dispose(), n.delete(a), a.removeEventListener("dispose", _);
      };
      f !== void 0 && f.texture.dispose();
      const p = a.morphAttributes.position !== void 0, g = a.morphAttributes.normal !== void 0, x = a.morphAttributes.color !== void 0, m = a.morphAttributes.position || [], d = a.morphAttributes.normal || [], T = a.morphAttributes.color || [];
      let E = 0;
      p === !0 && (E = 1), g === !0 && (E = 2), x === !0 && (E = 3);
      let y = a.attributes.position.count * E, R = 1;
      y > t.maxTextureSize && (R = Math.ceil(y / t.maxTextureSize), y = t.maxTextureSize);
      const w = new Float32Array(y * R * 4 * u), A = new Dc(w, y, R, u);
      A.type = je, A.needsUpdate = !0;
      const C = E * 4;
      for (let M = 0; M < u; M++) {
        const P = m[M], F = d[M], O = T[M], G = y * R * 4 * M;
        for (let q = 0; q < P.count; q++) {
          const V = q * C;
          p === !0 && (s.fromBufferAttribute(P, q), w[G + V + 0] = s.x, w[G + V + 1] = s.y, w[G + V + 2] = s.z, w[G + V + 3] = 0), g === !0 && (s.fromBufferAttribute(F, q), w[G + V + 4] = s.x, w[G + V + 5] = s.y, w[G + V + 6] = s.z, w[G + V + 7] = 0), x === !0 && (s.fromBufferAttribute(O, q), w[G + V + 8] = s.x, w[G + V + 9] = s.y, w[G + V + 10] = s.z, w[G + V + 11] = O.itemSize === 4 ? s.w : 1);
        }
      }
      f = {
        count: u,
        texture: A,
        size: new ut(y, R)
      }, n.set(a, f), a.addEventListener("dispose", _);
    }
    if (o.isInstancedMesh === !0 && o.morphTexture !== null)
      c.getUniforms().setValue(i, "morphTexture", o.morphTexture, e);
    else {
      let p = 0;
      for (let x = 0; x < l.length; x++)
        p += l[x];
      const g = a.morphTargetsRelative ? 1 : 1 - p;
      c.getUniforms().setValue(i, "morphTargetBaseInfluence", g), c.getUniforms().setValue(i, "morphTargetInfluences", l);
    }
    c.getUniforms().setValue(i, "morphTargetsTexture", f.texture, e), c.getUniforms().setValue(i, "morphTargetsTextureSize", f.size);
  }
  return {
    update: r
  };
}
function bp(i, t, e, n) {
  let s = /* @__PURE__ */ new WeakMap();
  function r(c) {
    const l = n.render.frame, h = c.geometry, u = t.get(c, h);
    if (s.get(u) !== l && (t.update(u), s.set(u, l)), c.isInstancedMesh && (c.hasEventListener("dispose", a) === !1 && c.addEventListener("dispose", a), s.get(c) !== l && (e.update(c.instanceMatrix, i.ARRAY_BUFFER), c.instanceColor !== null && e.update(c.instanceColor, i.ARRAY_BUFFER), s.set(c, l))), c.isSkinnedMesh) {
      const f = c.skeleton;
      s.get(f) !== l && (f.update(), s.set(f, l));
    }
    return u;
  }
  function o() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function a(c) {
    const l = c.target;
    l.removeEventListener("dispose", a), e.remove(l.instanceMatrix), l.instanceColor !== null && e.remove(l.instanceColor);
  }
  return {
    update: r,
    dispose: o
  };
}
const el = /* @__PURE__ */ new Ee(), Ha = /* @__PURE__ */ new Wc(1, 1), nl = /* @__PURE__ */ new Dc(), il = /* @__PURE__ */ new Bh(), sl = /* @__PURE__ */ new Bc(), Ga = [], Wa = [], Xa = new Float32Array(16), Ya = new Float32Array(9), qa = new Float32Array(4);
function bi(i, t, e) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const s = t * e;
  let r = Ga[s];
  if (r === void 0 && (r = new Float32Array(s), Ga[s] = r), t !== 0) {
    n.toArray(r, 0);
    for (let o = 1, a = 0; o !== t; ++o)
      a += e, i[o].toArray(r, a);
  }
  return r;
}
function ue(i, t) {
  if (i.length !== t.length) return !1;
  for (let e = 0, n = i.length; e < n; e++)
    if (i[e] !== t[e]) return !1;
  return !0;
}
function de(i, t) {
  for (let e = 0, n = t.length; e < n; e++)
    i[e] = t[e];
}
function Fs(i, t) {
  let e = Wa[t];
  e === void 0 && (e = new Int32Array(t), Wa[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = i.allocateTextureUnit();
  return e;
}
function wp(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1f(this.addr, t), e[0] = t);
}
function Ap(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ue(e, t)) return;
    i.uniform2fv(this.addr, t), de(e, t);
  }
}
function Rp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (i.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (ue(e, t)) return;
    i.uniform3fv(this.addr, t), de(e, t);
  }
}
function Cp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ue(e, t)) return;
    i.uniform4fv(this.addr, t), de(e, t);
  }
}
function Pp(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ue(e, t)) return;
    i.uniformMatrix2fv(this.addr, !1, t), de(e, t);
  } else {
    if (ue(e, n)) return;
    qa.set(n), i.uniformMatrix2fv(this.addr, !1, qa), de(e, n);
  }
}
function Lp(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ue(e, t)) return;
    i.uniformMatrix3fv(this.addr, !1, t), de(e, t);
  } else {
    if (ue(e, n)) return;
    Ya.set(n), i.uniformMatrix3fv(this.addr, !1, Ya), de(e, n);
  }
}
function Ip(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ue(e, t)) return;
    i.uniformMatrix4fv(this.addr, !1, t), de(e, t);
  } else {
    if (ue(e, n)) return;
    Xa.set(n), i.uniformMatrix4fv(this.addr, !1, Xa), de(e, n);
  }
}
function Dp(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1i(this.addr, t), e[0] = t);
}
function Up(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ue(e, t)) return;
    i.uniform2iv(this.addr, t), de(e, t);
  }
}
function Np(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (ue(e, t)) return;
    i.uniform3iv(this.addr, t), de(e, t);
  }
}
function Fp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ue(e, t)) return;
    i.uniform4iv(this.addr, t), de(e, t);
  }
}
function Op(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1ui(this.addr, t), e[0] = t);
}
function Bp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ue(e, t)) return;
    i.uniform2uiv(this.addr, t), de(e, t);
  }
}
function zp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (ue(e, t)) return;
    i.uniform3uiv(this.addr, t), de(e, t);
  }
}
function kp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ue(e, t)) return;
    i.uniform4uiv(this.addr, t), de(e, t);
  }
}
function Vp(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s);
  let r;
  this.type === i.SAMPLER_2D_SHADOW ? (Ha.compareFunction = Pc, r = Ha) : r = el, e.setTexture2D(t || r, s);
}
function Hp(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture3D(t || il, s);
}
function Gp(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTextureCube(t || sl, s);
}
function Wp(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture2DArray(t || nl, s);
}
function Xp(i) {
  switch (i) {
    case 5126:
      return wp;
    // FLOAT
    case 35664:
      return Ap;
    // _VEC2
    case 35665:
      return Rp;
    // _VEC3
    case 35666:
      return Cp;
    // _VEC4
    case 35674:
      return Pp;
    // _MAT2
    case 35675:
      return Lp;
    // _MAT3
    case 35676:
      return Ip;
    // _MAT4
    case 5124:
    case 35670:
      return Dp;
    // INT, BOOL
    case 35667:
    case 35671:
      return Up;
    // _VEC2
    case 35668:
    case 35672:
      return Np;
    // _VEC3
    case 35669:
    case 35673:
      return Fp;
    // _VEC4
    case 5125:
      return Op;
    // UINT
    case 36294:
      return Bp;
    // _VEC2
    case 36295:
      return zp;
    // _VEC3
    case 36296:
      return kp;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return Vp;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Hp;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Gp;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Wp;
  }
}
function Yp(i, t) {
  i.uniform1fv(this.addr, t);
}
function qp(i, t) {
  const e = bi(t, this.size, 2);
  i.uniform2fv(this.addr, e);
}
function $p(i, t) {
  const e = bi(t, this.size, 3);
  i.uniform3fv(this.addr, e);
}
function Kp(i, t) {
  const e = bi(t, this.size, 4);
  i.uniform4fv(this.addr, e);
}
function Zp(i, t) {
  const e = bi(t, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, e);
}
function Jp(i, t) {
  const e = bi(t, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, e);
}
function jp(i, t) {
  const e = bi(t, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, e);
}
function Qp(i, t) {
  i.uniform1iv(this.addr, t);
}
function tm(i, t) {
  i.uniform2iv(this.addr, t);
}
function em(i, t) {
  i.uniform3iv(this.addr, t);
}
function nm(i, t) {
  i.uniform4iv(this.addr, t);
}
function im(i, t) {
  i.uniform1uiv(this.addr, t);
}
function sm(i, t) {
  i.uniform2uiv(this.addr, t);
}
function rm(i, t) {
  i.uniform3uiv(this.addr, t);
}
function om(i, t) {
  i.uniform4uiv(this.addr, t);
}
function am(i, t, e) {
  const n = this.cache, s = t.length, r = Fs(e, s);
  ue(n, r) || (i.uniform1iv(this.addr, r), de(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTexture2D(t[o] || el, r[o]);
}
function cm(i, t, e) {
  const n = this.cache, s = t.length, r = Fs(e, s);
  ue(n, r) || (i.uniform1iv(this.addr, r), de(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTexture3D(t[o] || il, r[o]);
}
function lm(i, t, e) {
  const n = this.cache, s = t.length, r = Fs(e, s);
  ue(n, r) || (i.uniform1iv(this.addr, r), de(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTextureCube(t[o] || sl, r[o]);
}
function hm(i, t, e) {
  const n = this.cache, s = t.length, r = Fs(e, s);
  ue(n, r) || (i.uniform1iv(this.addr, r), de(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTexture2DArray(t[o] || nl, r[o]);
}
function um(i) {
  switch (i) {
    case 5126:
      return Yp;
    // FLOAT
    case 35664:
      return qp;
    // _VEC2
    case 35665:
      return $p;
    // _VEC3
    case 35666:
      return Kp;
    // _VEC4
    case 35674:
      return Zp;
    // _MAT2
    case 35675:
      return Jp;
    // _MAT3
    case 35676:
      return jp;
    // _MAT4
    case 5124:
    case 35670:
      return Qp;
    // INT, BOOL
    case 35667:
    case 35671:
      return tm;
    // _VEC2
    case 35668:
    case 35672:
      return em;
    // _VEC3
    case 35669:
    case 35673:
      return nm;
    // _VEC4
    case 5125:
      return im;
    // UINT
    case 36294:
      return sm;
    // _VEC2
    case 36295:
      return rm;
    // _VEC3
    case 36296:
      return om;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return am;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return cm;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return lm;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return hm;
  }
}
class dm {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = Xp(e.type);
  }
}
class fm {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = um(e.type);
  }
}
class pm {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    const s = this.seq;
    for (let r = 0, o = s.length; r !== o; ++r) {
      const a = s[r];
      a.setValue(t, e[a.id], n);
    }
  }
}
const Er = /(\w+)(\])?(\[|\.)?/g;
function $a(i, t) {
  i.seq.push(t), i.map[t.id] = t;
}
function mm(i, t, e) {
  const n = i.name, s = n.length;
  for (Er.lastIndex = 0; ; ) {
    const r = Er.exec(n), o = Er.lastIndex;
    let a = r[1];
    const c = r[2] === "]", l = r[3];
    if (c && (a = a | 0), l === void 0 || l === "[" && o + 2 === s) {
      $a(e, l === void 0 ? new dm(a, i, t) : new fm(a, i, t));
      break;
    } else {
      let u = e.map[a];
      u === void 0 && (u = new pm(a), $a(e, u)), e = u;
    }
  }
}
class Rs {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      const r = t.getActiveUniform(e, s), o = t.getUniformLocation(e, r.name);
      mm(r, o, this);
    }
  }
  setValue(t, e, n, s) {
    const r = this.map[e];
    r !== void 0 && r.setValue(t, n, s);
  }
  setOptional(t, e, n) {
    const s = e[n];
    s !== void 0 && this.setValue(t, n, s);
  }
  static upload(t, e, n, s) {
    for (let r = 0, o = e.length; r !== o; ++r) {
      const a = e[r], c = n[a.id];
      c.needsUpdate !== !1 && a.setValue(t, c.value, s);
    }
  }
  static seqWithValue(t, e) {
    const n = [];
    for (let s = 0, r = t.length; s !== r; ++s) {
      const o = t[s];
      o.id in e && n.push(o);
    }
    return n;
  }
}
function Ka(i, t, e) {
  const n = i.createShader(t);
  return i.shaderSource(n, e), i.compileShader(n), n;
}
const gm = 37297;
let _m = 0;
function vm(i, t) {
  const e = i.split(`
`), n = [], s = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let o = s; o < r; o++) {
    const a = o + 1;
    n.push(`${a === t ? ">" : " "} ${a}: ${e[o]}`);
  }
  return n.join(`
`);
}
const Za = /* @__PURE__ */ new Lt();
function xm(i) {
  qt._getMatrix(Za, qt.workingColorSpace, i);
  const t = `mat3( ${Za.elements.map((e) => e.toFixed(4))} )`;
  switch (qt.getTransfer(i)) {
    case Ls:
      return [t, "LinearTransferOETF"];
    case jt:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i), [t, "LinearTransferOETF"];
  }
}
function Ja(i, t, e) {
  const n = i.getShaderParameter(t, i.COMPILE_STATUS), s = i.getShaderInfoLog(t).trim();
  if (n && s === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(s);
  if (r) {
    const o = parseInt(r[1]);
    return e.toUpperCase() + `

` + s + `

` + vm(i.getShaderSource(t), o);
  } else
    return s;
}
function Mm(i, t) {
  const e = xm(t);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function Sm(i, t) {
  let e;
  switch (t) {
    case $l:
      e = "Linear";
      break;
    case Kl:
      e = "Reinhard";
      break;
    case Zl:
      e = "Cineon";
      break;
    case Jl:
      e = "ACESFilmic";
      break;
    case Ql:
      e = "AgX";
      break;
    case th:
      e = "Neutral";
      break;
    case jl:
      e = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear";
  }
  return "vec3 " + i + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
const Ms = /* @__PURE__ */ new I();
function ym() {
  qt.getLuminanceCoefficients(Ms);
  const i = Ms.x.toFixed(4), t = Ms.y.toFixed(4), e = Ms.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function Em(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(Ui).join(`
`);
}
function Tm(i) {
  const t = [];
  for (const e in i) {
    const n = i[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function bm(i, t) {
  const e = {}, n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    const r = i.getActiveAttrib(t, s), o = r.name;
    let a = 1;
    r.type === i.FLOAT_MAT2 && (a = 2), r.type === i.FLOAT_MAT3 && (a = 3), r.type === i.FLOAT_MAT4 && (a = 4), e[o] = {
      type: r.type,
      location: i.getAttribLocation(t, o),
      locationSize: a
    };
  }
  return e;
}
function Ui(i) {
  return i !== "";
}
function ja(i, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function Qa(i, t) {
  return i.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const wm = /^[ \t]*#include +<([\w\d./]+)>/gm;
function xo(i) {
  return i.replace(wm, Rm);
}
const Am = /* @__PURE__ */ new Map();
function Rm(i, t) {
  let e = Dt[t];
  if (e === void 0) {
    const n = Am.get(t);
    if (n !== void 0)
      e = Dt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return xo(e);
}
const Cm = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function tc(i) {
  return i.replace(Cm, Pm);
}
function Pm(i, t, e, n) {
  let s = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function ec(i) {
  let t = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return i.precision === "highp" ? t += `
#define HIGH_PRECISION` : i.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function Lm(i) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return i.shadowMapType === _c ? t = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === Al ? t = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === ln && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function Im(i) {
  let t = "ENVMAP_TYPE_CUBE";
  if (i.envMap)
    switch (i.envMapMode) {
      case gi:
      case _i:
        t = "ENVMAP_TYPE_CUBE";
        break;
      case Ns:
        t = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return t;
}
function Dm(i) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (i.envMap)
    switch (i.envMapMode) {
      case _i:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function Um(i) {
  let t = "ENVMAP_BLENDING_NONE";
  if (i.envMap)
    switch (i.combine) {
      case yo:
        t = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case Yl:
        t = "ENVMAP_BLENDING_MIX";
        break;
      case ql:
        t = "ENVMAP_BLENDING_ADD";
        break;
    }
  return t;
}
function Nm(i) {
  const t = i.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function Fm(i, t, e, n) {
  const s = i.getContext(), r = e.defines;
  let o = e.vertexShader, a = e.fragmentShader;
  const c = Lm(e), l = Im(e), h = Dm(e), u = Um(e), f = Nm(e), p = Em(e), g = Tm(r), x = s.createProgram();
  let m, d, T = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (m = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g
  ].filter(Ui).join(`
`), m.length > 0 && (m += `
`), d = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g
  ].filter(Ui).join(`
`), d.length > 0 && (d += `
`)) : (m = [
    ec(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g,
    e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
    e.batching ? "#define USE_BATCHING" : "",
    e.batchingColor ? "#define USE_BATCHING_COLOR" : "",
    e.instancing ? "#define USE_INSTANCING" : "",
    e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
    e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.map ? "#define USE_MAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + h : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.anisotropy ? "#define USE_ANISOTROPY" : "",
    e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.alphaHash ? "#define USE_ALPHAHASH" : "",
    e.transmission ? "#define USE_TRANSMISSION" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    //
    e.mapUv ? "#define MAP_UV " + e.mapUv : "",
    e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
    e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "",
    e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "",
    e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
    e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "",
    e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "",
    e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "",
    e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "",
    e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
    e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "",
    e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
    e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "",
    e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "",
    e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "",
    e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "",
    e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "",
    e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "",
    e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "",
    e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "",
    e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "",
    e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "",
    e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "",
    //
    e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
    e.vertexColors ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUv1s ? "#define USE_UV1" : "",
    e.vertexUv2s ? "#define USE_UV2" : "",
    e.vertexUv3s ? "#define USE_UV3" : "",
    e.pointsUvs ? "#define USE_POINTS_UV" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.skinning ? "#define USE_SKINNING" : "",
    e.morphTargets ? "#define USE_MORPHTARGETS" : "",
    e.morphNormals && e.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
    e.morphColors ? "#define USE_MORPHCOLORS" : "",
    e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "",
    e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + c : "",
    e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
    e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 modelMatrix;",
    "uniform mat4 modelViewMatrix;",
    "uniform mat4 projectionMatrix;",
    "uniform mat4 viewMatrix;",
    "uniform mat3 normalMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#ifdef USE_INSTANCING",
    "	attribute mat4 instanceMatrix;",
    "#endif",
    "#ifdef USE_INSTANCING_COLOR",
    "	attribute vec3 instanceColor;",
    "#endif",
    "#ifdef USE_INSTANCING_MORPH",
    "	uniform sampler2D morphTexture;",
    "#endif",
    "attribute vec3 position;",
    "attribute vec3 normal;",
    "attribute vec2 uv;",
    "#ifdef USE_UV1",
    "	attribute vec2 uv1;",
    "#endif",
    "#ifdef USE_UV2",
    "	attribute vec2 uv2;",
    "#endif",
    "#ifdef USE_UV3",
    "	attribute vec2 uv3;",
    "#endif",
    "#ifdef USE_TANGENT",
    "	attribute vec4 tangent;",
    "#endif",
    "#if defined( USE_COLOR_ALPHA )",
    "	attribute vec4 color;",
    "#elif defined( USE_COLOR )",
    "	attribute vec3 color;",
    "#endif",
    "#ifdef USE_SKINNING",
    "	attribute vec4 skinIndex;",
    "	attribute vec4 skinWeight;",
    "#endif",
    `
`
  ].filter(Ui).join(`
`), d = [
    ec(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    g,
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
    e.map ? "#define USE_MAP" : "",
    e.matcap ? "#define USE_MATCAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + l : "",
    e.envMap ? "#define " + h : "",
    e.envMap ? "#define " + u : "",
    f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "",
    f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "",
    f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.anisotropy ? "#define USE_ANISOTROPY" : "",
    e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    e.clearcoat ? "#define USE_CLEARCOAT" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.dispersion ? "#define USE_DISPERSION" : "",
    e.iridescence ? "#define USE_IRIDESCENCE" : "",
    e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.alphaTest ? "#define USE_ALPHATEST" : "",
    e.alphaHash ? "#define USE_ALPHAHASH" : "",
    e.sheen ? "#define USE_SHEEN" : "",
    e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    e.transmission ? "#define USE_TRANSMISSION" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
    e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUv1s ? "#define USE_UV1" : "",
    e.vertexUv2s ? "#define USE_UV2" : "",
    e.vertexUv3s ? "#define USE_UV3" : "",
    e.pointsUvs ? "#define USE_POINTS_UV" : "",
    e.gradientMap ? "#define USE_GRADIENTMAP" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + c : "",
    e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
    e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
    e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    e.toneMapping !== Tn ? "#define TONE_MAPPING" : "",
    e.toneMapping !== Tn ? Dt.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== Tn ? Sm("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    Dt.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    Mm("linearToOutputTexel", e.outputColorSpace),
    ym(),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(Ui).join(`
`)), o = xo(o), o = ja(o, e), o = Qa(o, e), a = xo(a), a = ja(a, e), a = Qa(a, e), o = tc(o), a = tc(a), e.isRawShaderMaterial !== !0 && (T = `#version 300 es
`, m = [
    p,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + m, d = [
    "#define varying in",
    e.glslVersion === ea ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === ea ? "" : "#define gl_FragColor pc_fragColor",
    "#define gl_FragDepthEXT gl_FragDepth",
    "#define texture2D texture",
    "#define textureCube texture",
    "#define texture2DProj textureProj",
    "#define texture2DLodEXT textureLod",
    "#define texture2DProjLodEXT textureProjLod",
    "#define textureCubeLodEXT textureLod",
    "#define texture2DGradEXT textureGrad",
    "#define texture2DProjGradEXT textureProjGrad",
    "#define textureCubeGradEXT textureGrad"
  ].join(`
`) + `
` + d);
  const E = T + m + o, y = T + d + a, R = Ka(s, s.VERTEX_SHADER, E), w = Ka(s, s.FRAGMENT_SHADER, y);
  s.attachShader(x, R), s.attachShader(x, w), e.index0AttributeName !== void 0 ? s.bindAttribLocation(x, 0, e.index0AttributeName) : e.morphTargets === !0 && s.bindAttribLocation(x, 0, "position"), s.linkProgram(x);
  function A(P) {
    if (i.debug.checkShaderErrors) {
      const F = s.getProgramInfoLog(x).trim(), O = s.getShaderInfoLog(R).trim(), G = s.getShaderInfoLog(w).trim();
      let q = !0, V = !0;
      if (s.getProgramParameter(x, s.LINK_STATUS) === !1)
        if (q = !1, typeof i.debug.onShaderError == "function")
          i.debug.onShaderError(s, x, R, w);
        else {
          const Z = Ja(s, R, "vertex"), k = Ja(s, w, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(x, s.VALIDATE_STATUS) + `

Material Name: ` + P.name + `
Material Type: ` + P.type + `

Program Info Log: ` + F + `
` + Z + `
` + k
          );
        }
      else F !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", F) : (O === "" || G === "") && (V = !1);
      V && (P.diagnostics = {
        runnable: q,
        programLog: F,
        vertexShader: {
          log: O,
          prefix: m
        },
        fragmentShader: {
          log: G,
          prefix: d
        }
      });
    }
    s.deleteShader(R), s.deleteShader(w), C = new Rs(s, x), _ = bm(s, x);
  }
  let C;
  this.getUniforms = function() {
    return C === void 0 && A(this), C;
  };
  let _;
  this.getAttributes = function() {
    return _ === void 0 && A(this), _;
  };
  let M = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return M === !1 && (M = s.getProgramParameter(x, gm)), M;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), s.deleteProgram(x), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = _m++, this.cacheKey = t, this.usedTimes = 1, this.program = x, this.vertexShader = R, this.fragmentShader = w, this;
}
let Om = 0;
class Bm {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    const e = t.vertexShader, n = t.fragmentShader, s = this._getShaderStage(e), r = this._getShaderStage(n), o = this._getShaderCacheForMaterial(t);
    return o.has(s) === !1 && (o.add(s), s.usedTimes++), o.has(r) === !1 && (o.add(r), r.usedTimes++), this;
  }
  remove(t) {
    const e = this.materialCache.get(t);
    for (const n of e)
      n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(t), this;
  }
  getVertexShaderID(t) {
    return this._getShaderStage(t.vertexShader).id;
  }
  getFragmentShaderID(t) {
    return this._getShaderStage(t.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(t) {
    const e = this.materialCache;
    let n = e.get(t);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), e.set(t, n)), n;
  }
  _getShaderStage(t) {
    const e = this.shaderCache;
    let n = e.get(t);
    return n === void 0 && (n = new zm(t), e.set(t, n)), n;
  }
}
class zm {
  constructor(t) {
    this.id = Om++, this.code = t, this.usedTimes = 0;
  }
}
function km(i, t, e, n, s, r, o) {
  const a = new Lo(), c = new Bm(), l = /* @__PURE__ */ new Set(), h = [], u = s.logarithmicDepthBuffer, f = s.vertexTextures;
  let p = s.precision;
  const g = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite"
  };
  function x(_) {
    return l.add(_), _ === 0 ? "uv" : `uv${_}`;
  }
  function m(_, M, P, F, O) {
    const G = F.fog, q = O.geometry, V = _.isMeshStandardMaterial ? F.environment : null, Z = (_.isMeshStandardMaterial ? e : t).get(_.envMap || V), k = Z && Z.mapping === Ns ? Z.image.height : null, nt = g[_.type];
    _.precision !== null && (p = s.getMaxPrecision(_.precision), p !== _.precision && console.warn("THREE.WebGLProgram.getParameters:", _.precision, "not supported, using", p, "instead."));
    const j = q.morphAttributes.position || q.morphAttributes.normal || q.morphAttributes.color, _t = j !== void 0 ? j.length : 0;
    let Rt = 0;
    q.morphAttributes.position !== void 0 && (Rt = 1), q.morphAttributes.normal !== void 0 && (Rt = 2), q.morphAttributes.color !== void 0 && (Rt = 3);
    let Xt, X, et, gt;
    if (nt) {
      const Zt = Ze[nt];
      Xt = Zt.vertexShader, X = Zt.fragmentShader;
    } else
      Xt = _.vertexShader, X = _.fragmentShader, c.update(_), et = c.getVertexShaderID(_), gt = c.getFragmentShaderID(_);
    const it = i.getRenderTarget(), St = i.state.buffers.depth.getReversed(), bt = O.isInstancedMesh === !0, Ut = O.isBatchedMesh === !0, ie = !!_.map, Ht = !!_.matcap, oe = !!Z, L = !!_.aoMap, Ne = !!_.lightMap, zt = !!_.bumpMap, kt = !!_.normalMap, Mt = !!_.displacementMap, te = !!_.emissiveMap, xt = !!_.metalnessMap, b = !!_.roughnessMap, v = _.anisotropy > 0, B = _.clearcoat > 0, $ = _.dispersion > 0, J = _.iridescence > 0, Y = _.sheen > 0, vt = _.transmission > 0, at = v && !!_.anisotropyMap, dt = B && !!_.clearcoatMap, Gt = B && !!_.clearcoatNormalMap, tt = B && !!_.clearcoatRoughnessMap, ft = J && !!_.iridescenceMap, Tt = J && !!_.iridescenceThicknessMap, wt = Y && !!_.sheenColorMap, pt = Y && !!_.sheenRoughnessMap, Vt = !!_.specularMap, It = !!_.specularColorMap, Qt = !!_.specularIntensityMap, D = vt && !!_.transmissionMap, rt = vt && !!_.thicknessMap, W = !!_.gradientMap, K = !!_.alphaMap, lt = _.alphaTest > 0, ct = !!_.alphaHash, Pt = !!_.extensions;
    let se = Tn;
    _.toneMapped && (it === null || it.isXRRenderTarget === !0) && (se = i.toneMapping);
    const ve = {
      shaderID: nt,
      shaderType: _.type,
      shaderName: _.name,
      vertexShader: Xt,
      fragmentShader: X,
      defines: _.defines,
      customVertexShaderID: et,
      customFragmentShaderID: gt,
      isRawShaderMaterial: _.isRawShaderMaterial === !0,
      glslVersion: _.glslVersion,
      precision: p,
      batching: Ut,
      batchingColor: Ut && O._colorsTexture !== null,
      instancing: bt,
      instancingColor: bt && O.instanceColor !== null,
      instancingMorph: bt && O.morphTexture !== null,
      supportsVertexTextures: f,
      outputColorSpace: it === null ? i.outputColorSpace : it.isXRRenderTarget === !0 ? it.texture.colorSpace : Mi,
      alphaToCoverage: !!_.alphaToCoverage,
      map: ie,
      matcap: Ht,
      envMap: oe,
      envMapMode: oe && Z.mapping,
      envMapCubeUVHeight: k,
      aoMap: L,
      lightMap: Ne,
      bumpMap: zt,
      normalMap: kt,
      displacementMap: f && Mt,
      emissiveMap: te,
      normalMapObjectSpace: kt && _.normalMapType === rh,
      normalMapTangentSpace: kt && _.normalMapType === Cc,
      metalnessMap: xt,
      roughnessMap: b,
      anisotropy: v,
      anisotropyMap: at,
      clearcoat: B,
      clearcoatMap: dt,
      clearcoatNormalMap: Gt,
      clearcoatRoughnessMap: tt,
      dispersion: $,
      iridescence: J,
      iridescenceMap: ft,
      iridescenceThicknessMap: Tt,
      sheen: Y,
      sheenColorMap: wt,
      sheenRoughnessMap: pt,
      specularMap: Vt,
      specularColorMap: It,
      specularIntensityMap: Qt,
      transmission: vt,
      transmissionMap: D,
      thicknessMap: rt,
      gradientMap: W,
      opaque: _.transparent === !1 && _.blending === Bn && _.alphaToCoverage === !1,
      alphaMap: K,
      alphaTest: lt,
      alphaHash: ct,
      combine: _.combine,
      //
      mapUv: ie && x(_.map.channel),
      aoMapUv: L && x(_.aoMap.channel),
      lightMapUv: Ne && x(_.lightMap.channel),
      bumpMapUv: zt && x(_.bumpMap.channel),
      normalMapUv: kt && x(_.normalMap.channel),
      displacementMapUv: Mt && x(_.displacementMap.channel),
      emissiveMapUv: te && x(_.emissiveMap.channel),
      metalnessMapUv: xt && x(_.metalnessMap.channel),
      roughnessMapUv: b && x(_.roughnessMap.channel),
      anisotropyMapUv: at && x(_.anisotropyMap.channel),
      clearcoatMapUv: dt && x(_.clearcoatMap.channel),
      clearcoatNormalMapUv: Gt && x(_.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: tt && x(_.clearcoatRoughnessMap.channel),
      iridescenceMapUv: ft && x(_.iridescenceMap.channel),
      iridescenceThicknessMapUv: Tt && x(_.iridescenceThicknessMap.channel),
      sheenColorMapUv: wt && x(_.sheenColorMap.channel),
      sheenRoughnessMapUv: pt && x(_.sheenRoughnessMap.channel),
      specularMapUv: Vt && x(_.specularMap.channel),
      specularColorMapUv: It && x(_.specularColorMap.channel),
      specularIntensityMapUv: Qt && x(_.specularIntensityMap.channel),
      transmissionMapUv: D && x(_.transmissionMap.channel),
      thicknessMapUv: rt && x(_.thicknessMap.channel),
      alphaMapUv: K && x(_.alphaMap.channel),
      //
      vertexTangents: !!q.attributes.tangent && (kt || v),
      vertexColors: _.vertexColors,
      vertexAlphas: _.vertexColors === !0 && !!q.attributes.color && q.attributes.color.itemSize === 4,
      pointsUvs: O.isPoints === !0 && !!q.attributes.uv && (ie || K),
      fog: !!G,
      useFog: _.fog === !0,
      fogExp2: !!G && G.isFogExp2,
      flatShading: _.flatShading === !0,
      sizeAttenuation: _.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: St,
      skinning: O.isSkinnedMesh === !0,
      morphTargets: q.morphAttributes.position !== void 0,
      morphNormals: q.morphAttributes.normal !== void 0,
      morphColors: q.morphAttributes.color !== void 0,
      morphTargetsCount: _t,
      morphTextureStride: Rt,
      numDirLights: M.directional.length,
      numPointLights: M.point.length,
      numSpotLights: M.spot.length,
      numSpotLightMaps: M.spotLightMap.length,
      numRectAreaLights: M.rectArea.length,
      numHemiLights: M.hemi.length,
      numDirLightShadows: M.directionalShadowMap.length,
      numPointLightShadows: M.pointShadowMap.length,
      numSpotLightShadows: M.spotShadowMap.length,
      numSpotLightShadowsWithMaps: M.numSpotLightShadowsWithMaps,
      numLightProbes: M.numLightProbes,
      numClippingPlanes: o.numPlanes,
      numClipIntersection: o.numIntersection,
      dithering: _.dithering,
      shadowMapEnabled: i.shadowMap.enabled && P.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: se,
      decodeVideoTexture: ie && _.map.isVideoTexture === !0 && qt.getTransfer(_.map.colorSpace) === jt,
      decodeVideoTextureEmissive: te && _.emissiveMap.isVideoTexture === !0 && qt.getTransfer(_.emissiveMap.colorSpace) === jt,
      premultipliedAlpha: _.premultipliedAlpha,
      doubleSided: _.side === Xe,
      flipSided: _.side === Ae,
      useDepthPacking: _.depthPacking >= 0,
      depthPacking: _.depthPacking || 0,
      index0AttributeName: _.index0AttributeName,
      extensionClipCullDistance: Pt && _.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (Pt && _.extensions.multiDraw === !0 || Ut) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: _.customProgramCacheKey()
    };
    return ve.vertexUv1s = l.has(1), ve.vertexUv2s = l.has(2), ve.vertexUv3s = l.has(3), l.clear(), ve;
  }
  function d(_) {
    const M = [];
    if (_.shaderID ? M.push(_.shaderID) : (M.push(_.customVertexShaderID), M.push(_.customFragmentShaderID)), _.defines !== void 0)
      for (const P in _.defines)
        M.push(P), M.push(_.defines[P]);
    return _.isRawShaderMaterial === !1 && (T(M, _), E(M, _), M.push(i.outputColorSpace)), M.push(_.customProgramCacheKey), M.join();
  }
  function T(_, M) {
    _.push(M.precision), _.push(M.outputColorSpace), _.push(M.envMapMode), _.push(M.envMapCubeUVHeight), _.push(M.mapUv), _.push(M.alphaMapUv), _.push(M.lightMapUv), _.push(M.aoMapUv), _.push(M.bumpMapUv), _.push(M.normalMapUv), _.push(M.displacementMapUv), _.push(M.emissiveMapUv), _.push(M.metalnessMapUv), _.push(M.roughnessMapUv), _.push(M.anisotropyMapUv), _.push(M.clearcoatMapUv), _.push(M.clearcoatNormalMapUv), _.push(M.clearcoatRoughnessMapUv), _.push(M.iridescenceMapUv), _.push(M.iridescenceThicknessMapUv), _.push(M.sheenColorMapUv), _.push(M.sheenRoughnessMapUv), _.push(M.specularMapUv), _.push(M.specularColorMapUv), _.push(M.specularIntensityMapUv), _.push(M.transmissionMapUv), _.push(M.thicknessMapUv), _.push(M.combine), _.push(M.fogExp2), _.push(M.sizeAttenuation), _.push(M.morphTargetsCount), _.push(M.morphAttributeCount), _.push(M.numDirLights), _.push(M.numPointLights), _.push(M.numSpotLights), _.push(M.numSpotLightMaps), _.push(M.numHemiLights), _.push(M.numRectAreaLights), _.push(M.numDirLightShadows), _.push(M.numPointLightShadows), _.push(M.numSpotLightShadows), _.push(M.numSpotLightShadowsWithMaps), _.push(M.numLightProbes), _.push(M.shadowMapType), _.push(M.toneMapping), _.push(M.numClippingPlanes), _.push(M.numClipIntersection), _.push(M.depthPacking);
  }
  function E(_, M) {
    a.disableAll(), M.supportsVertexTextures && a.enable(0), M.instancing && a.enable(1), M.instancingColor && a.enable(2), M.instancingMorph && a.enable(3), M.matcap && a.enable(4), M.envMap && a.enable(5), M.normalMapObjectSpace && a.enable(6), M.normalMapTangentSpace && a.enable(7), M.clearcoat && a.enable(8), M.iridescence && a.enable(9), M.alphaTest && a.enable(10), M.vertexColors && a.enable(11), M.vertexAlphas && a.enable(12), M.vertexUv1s && a.enable(13), M.vertexUv2s && a.enable(14), M.vertexUv3s && a.enable(15), M.vertexTangents && a.enable(16), M.anisotropy && a.enable(17), M.alphaHash && a.enable(18), M.batching && a.enable(19), M.dispersion && a.enable(20), M.batchingColor && a.enable(21), _.push(a.mask), a.disableAll(), M.fog && a.enable(0), M.useFog && a.enable(1), M.flatShading && a.enable(2), M.logarithmicDepthBuffer && a.enable(3), M.reverseDepthBuffer && a.enable(4), M.skinning && a.enable(5), M.morphTargets && a.enable(6), M.morphNormals && a.enable(7), M.morphColors && a.enable(8), M.premultipliedAlpha && a.enable(9), M.shadowMapEnabled && a.enable(10), M.doubleSided && a.enable(11), M.flipSided && a.enable(12), M.useDepthPacking && a.enable(13), M.dithering && a.enable(14), M.transmission && a.enable(15), M.sheen && a.enable(16), M.opaque && a.enable(17), M.pointsUvs && a.enable(18), M.decodeVideoTexture && a.enable(19), M.decodeVideoTextureEmissive && a.enable(20), M.alphaToCoverage && a.enable(21), _.push(a.mask);
  }
  function y(_) {
    const M = g[_.type];
    let P;
    if (M) {
      const F = Ze[M];
      P = Zh.clone(F.uniforms);
    } else
      P = _.uniforms;
    return P;
  }
  function R(_, M) {
    let P;
    for (let F = 0, O = h.length; F < O; F++) {
      const G = h[F];
      if (G.cacheKey === M) {
        P = G, ++P.usedTimes;
        break;
      }
    }
    return P === void 0 && (P = new Fm(i, M, _, r), h.push(P)), P;
  }
  function w(_) {
    if (--_.usedTimes === 0) {
      const M = h.indexOf(_);
      h[M] = h[h.length - 1], h.pop(), _.destroy();
    }
  }
  function A(_) {
    c.remove(_);
  }
  function C() {
    c.dispose();
  }
  return {
    getParameters: m,
    getProgramCacheKey: d,
    getUniforms: y,
    acquireProgram: R,
    releaseProgram: w,
    releaseShaderCache: A,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: h,
    dispose: C
  };
}
function Vm() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(o) {
    return i.has(o);
  }
  function e(o) {
    let a = i.get(o);
    return a === void 0 && (a = {}, i.set(o, a)), a;
  }
  function n(o) {
    i.delete(o);
  }
  function s(o, a, c) {
    i.get(o)[a] = c;
  }
  function r() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    has: t,
    get: e,
    remove: n,
    update: s,
    dispose: r
  };
}
function Hm(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.material.id !== t.material.id ? i.material.id - t.material.id : i.z !== t.z ? i.z - t.z : i.id - t.id;
}
function nc(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.z !== t.z ? t.z - i.z : i.id - t.id;
}
function ic() {
  const i = [];
  let t = 0;
  const e = [], n = [], s = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, s.length = 0;
  }
  function o(u, f, p, g, x, m) {
    let d = i[t];
    return d === void 0 ? (d = {
      id: u.id,
      object: u,
      geometry: f,
      material: p,
      groupOrder: g,
      renderOrder: u.renderOrder,
      z: x,
      group: m
    }, i[t] = d) : (d.id = u.id, d.object = u, d.geometry = f, d.material = p, d.groupOrder = g, d.renderOrder = u.renderOrder, d.z = x, d.group = m), t++, d;
  }
  function a(u, f, p, g, x, m) {
    const d = o(u, f, p, g, x, m);
    p.transmission > 0 ? n.push(d) : p.transparent === !0 ? s.push(d) : e.push(d);
  }
  function c(u, f, p, g, x, m) {
    const d = o(u, f, p, g, x, m);
    p.transmission > 0 ? n.unshift(d) : p.transparent === !0 ? s.unshift(d) : e.unshift(d);
  }
  function l(u, f) {
    e.length > 1 && e.sort(u || Hm), n.length > 1 && n.sort(f || nc), s.length > 1 && s.sort(f || nc);
  }
  function h() {
    for (let u = t, f = i.length; u < f; u++) {
      const p = i[u];
      if (p.id === null) break;
      p.id = null, p.object = null, p.geometry = null, p.material = null, p.group = null;
    }
  }
  return {
    opaque: e,
    transmissive: n,
    transparent: s,
    init: r,
    push: a,
    unshift: c,
    finish: h,
    sort: l
  };
}
function Gm() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(n, s) {
    const r = i.get(n);
    let o;
    return r === void 0 ? (o = new ic(), i.set(n, [o])) : s >= r.length ? (o = new ic(), r.push(o)) : o = r[s], o;
  }
  function e() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function Wm() {
  const i = {};
  return {
    get: function(t) {
      if (i[t.id] !== void 0)
        return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            direction: new I(),
            color: new Bt()
          };
          break;
        case "SpotLight":
          e = {
            position: new I(),
            direction: new I(),
            color: new Bt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new I(),
            color: new Bt(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new I(),
            skyColor: new Bt(),
            groundColor: new Bt()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new Bt(),
            position: new I(),
            halfWidth: new I(),
            halfHeight: new I()
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
function Xm() {
  const i = {};
  return {
    get: function(t) {
      if (i[t.id] !== void 0)
        return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ut()
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ut()
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ut(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
let Ym = 0;
function qm(i, t) {
  return (t.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i.map ? 1 : 0);
}
function $m(i) {
  const t = new Wm(), e = Xm(), n = {
    version: 0,
    hash: {
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1,
      numSpotMaps: -1,
      numLightProbes: -1
    },
    ambient: [0, 0, 0],
    probe: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotLightMap: [],
    spotShadow: [],
    spotShadowMap: [],
    spotLightMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: [],
    numSpotLightShadowsWithMaps: 0,
    numLightProbes: 0
  };
  for (let l = 0; l < 9; l++) n.probe.push(new I());
  const s = new I(), r = new Ft(), o = new Ft();
  function a(l) {
    let h = 0, u = 0, f = 0;
    for (let _ = 0; _ < 9; _++) n.probe[_].set(0, 0, 0);
    let p = 0, g = 0, x = 0, m = 0, d = 0, T = 0, E = 0, y = 0, R = 0, w = 0, A = 0;
    l.sort(qm);
    for (let _ = 0, M = l.length; _ < M; _++) {
      const P = l[_], F = P.color, O = P.intensity, G = P.distance, q = P.shadow && P.shadow.map ? P.shadow.map.texture : null;
      if (P.isAmbientLight)
        h += F.r * O, u += F.g * O, f += F.b * O;
      else if (P.isLightProbe) {
        for (let V = 0; V < 9; V++)
          n.probe[V].addScaledVector(P.sh.coefficients[V], O);
        A++;
      } else if (P.isDirectionalLight) {
        const V = t.get(P);
        if (V.color.copy(P.color).multiplyScalar(P.intensity), P.castShadow) {
          const Z = P.shadow, k = e.get(P);
          k.shadowIntensity = Z.intensity, k.shadowBias = Z.bias, k.shadowNormalBias = Z.normalBias, k.shadowRadius = Z.radius, k.shadowMapSize = Z.mapSize, n.directionalShadow[p] = k, n.directionalShadowMap[p] = q, n.directionalShadowMatrix[p] = P.shadow.matrix, T++;
        }
        n.directional[p] = V, p++;
      } else if (P.isSpotLight) {
        const V = t.get(P);
        V.position.setFromMatrixPosition(P.matrixWorld), V.color.copy(F).multiplyScalar(O), V.distance = G, V.coneCos = Math.cos(P.angle), V.penumbraCos = Math.cos(P.angle * (1 - P.penumbra)), V.decay = P.decay, n.spot[x] = V;
        const Z = P.shadow;
        if (P.map && (n.spotLightMap[R] = P.map, R++, Z.updateMatrices(P), P.castShadow && w++), n.spotLightMatrix[x] = Z.matrix, P.castShadow) {
          const k = e.get(P);
          k.shadowIntensity = Z.intensity, k.shadowBias = Z.bias, k.shadowNormalBias = Z.normalBias, k.shadowRadius = Z.radius, k.shadowMapSize = Z.mapSize, n.spotShadow[x] = k, n.spotShadowMap[x] = q, y++;
        }
        x++;
      } else if (P.isRectAreaLight) {
        const V = t.get(P);
        V.color.copy(F).multiplyScalar(O), V.halfWidth.set(P.width * 0.5, 0, 0), V.halfHeight.set(0, P.height * 0.5, 0), n.rectArea[m] = V, m++;
      } else if (P.isPointLight) {
        const V = t.get(P);
        if (V.color.copy(P.color).multiplyScalar(P.intensity), V.distance = P.distance, V.decay = P.decay, P.castShadow) {
          const Z = P.shadow, k = e.get(P);
          k.shadowIntensity = Z.intensity, k.shadowBias = Z.bias, k.shadowNormalBias = Z.normalBias, k.shadowRadius = Z.radius, k.shadowMapSize = Z.mapSize, k.shadowCameraNear = Z.camera.near, k.shadowCameraFar = Z.camera.far, n.pointShadow[g] = k, n.pointShadowMap[g] = q, n.pointShadowMatrix[g] = P.shadow.matrix, E++;
        }
        n.point[g] = V, g++;
      } else if (P.isHemisphereLight) {
        const V = t.get(P);
        V.skyColor.copy(P.color).multiplyScalar(O), V.groundColor.copy(P.groundColor).multiplyScalar(O), n.hemi[d] = V, d++;
      }
    }
    m > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = st.LTC_FLOAT_1, n.rectAreaLTC2 = st.LTC_FLOAT_2) : (n.rectAreaLTC1 = st.LTC_HALF_1, n.rectAreaLTC2 = st.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = f;
    const C = n.hash;
    (C.directionalLength !== p || C.pointLength !== g || C.spotLength !== x || C.rectAreaLength !== m || C.hemiLength !== d || C.numDirectionalShadows !== T || C.numPointShadows !== E || C.numSpotShadows !== y || C.numSpotMaps !== R || C.numLightProbes !== A) && (n.directional.length = p, n.spot.length = x, n.rectArea.length = m, n.point.length = g, n.hemi.length = d, n.directionalShadow.length = T, n.directionalShadowMap.length = T, n.pointShadow.length = E, n.pointShadowMap.length = E, n.spotShadow.length = y, n.spotShadowMap.length = y, n.directionalShadowMatrix.length = T, n.pointShadowMatrix.length = E, n.spotLightMatrix.length = y + R - w, n.spotLightMap.length = R, n.numSpotLightShadowsWithMaps = w, n.numLightProbes = A, C.directionalLength = p, C.pointLength = g, C.spotLength = x, C.rectAreaLength = m, C.hemiLength = d, C.numDirectionalShadows = T, C.numPointShadows = E, C.numSpotShadows = y, C.numSpotMaps = R, C.numLightProbes = A, n.version = Ym++);
  }
  function c(l, h) {
    let u = 0, f = 0, p = 0, g = 0, x = 0;
    const m = h.matrixWorldInverse;
    for (let d = 0, T = l.length; d < T; d++) {
      const E = l[d];
      if (E.isDirectionalLight) {
        const y = n.directional[u];
        y.direction.setFromMatrixPosition(E.matrixWorld), s.setFromMatrixPosition(E.target.matrixWorld), y.direction.sub(s), y.direction.transformDirection(m), u++;
      } else if (E.isSpotLight) {
        const y = n.spot[p];
        y.position.setFromMatrixPosition(E.matrixWorld), y.position.applyMatrix4(m), y.direction.setFromMatrixPosition(E.matrixWorld), s.setFromMatrixPosition(E.target.matrixWorld), y.direction.sub(s), y.direction.transformDirection(m), p++;
      } else if (E.isRectAreaLight) {
        const y = n.rectArea[g];
        y.position.setFromMatrixPosition(E.matrixWorld), y.position.applyMatrix4(m), o.identity(), r.copy(E.matrixWorld), r.premultiply(m), o.extractRotation(r), y.halfWidth.set(E.width * 0.5, 0, 0), y.halfHeight.set(0, E.height * 0.5, 0), y.halfWidth.applyMatrix4(o), y.halfHeight.applyMatrix4(o), g++;
      } else if (E.isPointLight) {
        const y = n.point[f];
        y.position.setFromMatrixPosition(E.matrixWorld), y.position.applyMatrix4(m), f++;
      } else if (E.isHemisphereLight) {
        const y = n.hemi[x];
        y.direction.setFromMatrixPosition(E.matrixWorld), y.direction.transformDirection(m), x++;
      }
    }
  }
  return {
    setup: a,
    setupView: c,
    state: n
  };
}
function sc(i) {
  const t = new $m(i), e = [], n = [];
  function s(h) {
    l.camera = h, e.length = 0, n.length = 0;
  }
  function r(h) {
    e.push(h);
  }
  function o(h) {
    n.push(h);
  }
  function a() {
    t.setup(e);
  }
  function c(h) {
    t.setupView(e, h);
  }
  const l = {
    lightsArray: e,
    shadowsArray: n,
    camera: null,
    lights: t,
    transmissionRenderTarget: {}
  };
  return {
    init: s,
    state: l,
    setupLights: a,
    setupLightsView: c,
    pushLight: r,
    pushShadow: o
  };
}
function Km(i) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(s, r = 0) {
    const o = t.get(s);
    let a;
    return o === void 0 ? (a = new sc(i), t.set(s, [a])) : r >= o.length ? (a = new sc(i), o.push(a)) : a = o[r], a;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
const Zm = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Jm = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function jm(i, t, e) {
  let n = new No();
  const s = new ut(), r = new ut(), o = new ee(), a = new yu({ depthPacking: sh }), c = new Eu(), l = {}, h = e.maxTextureSize, u = { [bn]: Ae, [Ae]: bn, [Xe]: Xe }, f = new mn({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new ut() },
      radius: { value: 4 }
    },
    vertexShader: Zm,
    fragmentShader: Jm
  }), p = f.clone();
  p.defines.HORIZONTAL_PASS = 1;
  const g = new Ke();
  g.setAttribute(
    "position",
    new qe(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const x = new ye(g, f), m = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = _c;
  let d = this.type;
  this.render = function(w, A, C) {
    if (m.enabled === !1 || m.autoUpdate === !1 && m.needsUpdate === !1 || w.length === 0) return;
    const _ = i.getRenderTarget(), M = i.getActiveCubeFace(), P = i.getActiveMipmapLevel(), F = i.state;
    F.setBlending(En), F.buffers.color.setClear(1, 1, 1, 1), F.buffers.depth.setTest(!0), F.setScissorTest(!1);
    const O = d !== ln && this.type === ln, G = d === ln && this.type !== ln;
    for (let q = 0, V = w.length; q < V; q++) {
      const Z = w[q], k = Z.shadow;
      if (k === void 0) {
        console.warn("THREE.WebGLShadowMap:", Z, "has no shadow.");
        continue;
      }
      if (k.autoUpdate === !1 && k.needsUpdate === !1) continue;
      s.copy(k.mapSize);
      const nt = k.getFrameExtents();
      if (s.multiply(nt), r.copy(k.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / nt.x), s.x = r.x * nt.x, k.mapSize.x = r.x), s.y > h && (r.y = Math.floor(h / nt.y), s.y = r.y * nt.y, k.mapSize.y = r.y)), k.map === null || O === !0 || G === !0) {
        const _t = this.type !== ln ? { minFilter: Ue, magFilter: Ue } : {};
        k.map !== null && k.map.dispose(), k.map = new Vn(s.x, s.y, _t), k.map.texture.name = Z.name + ".shadowMap", k.camera.updateProjectionMatrix();
      }
      i.setRenderTarget(k.map), i.clear();
      const j = k.getViewportCount();
      for (let _t = 0; _t < j; _t++) {
        const Rt = k.getViewport(_t);
        o.set(
          r.x * Rt.x,
          r.y * Rt.y,
          r.x * Rt.z,
          r.y * Rt.w
        ), F.viewport(o), k.updateMatrices(Z, _t), n = k.getFrustum(), y(A, C, k.camera, Z, this.type);
      }
      k.isPointLightShadow !== !0 && this.type === ln && T(k, C), k.needsUpdate = !1;
    }
    d = this.type, m.needsUpdate = !1, i.setRenderTarget(_, M, P);
  };
  function T(w, A) {
    const C = t.update(x);
    f.defines.VSM_SAMPLES !== w.blurSamples && (f.defines.VSM_SAMPLES = w.blurSamples, p.defines.VSM_SAMPLES = w.blurSamples, f.needsUpdate = !0, p.needsUpdate = !0), w.mapPass === null && (w.mapPass = new Vn(s.x, s.y)), f.uniforms.shadow_pass.value = w.map.texture, f.uniforms.resolution.value = w.mapSize, f.uniforms.radius.value = w.radius, i.setRenderTarget(w.mapPass), i.clear(), i.renderBufferDirect(A, null, C, f, x, null), p.uniforms.shadow_pass.value = w.mapPass.texture, p.uniforms.resolution.value = w.mapSize, p.uniforms.radius.value = w.radius, i.setRenderTarget(w.map), i.clear(), i.renderBufferDirect(A, null, C, p, x, null);
  }
  function E(w, A, C, _) {
    let M = null;
    const P = C.isPointLight === !0 ? w.customDistanceMaterial : w.customDepthMaterial;
    if (P !== void 0)
      M = P;
    else if (M = C.isPointLight === !0 ? c : a, i.localClippingEnabled && A.clipShadows === !0 && Array.isArray(A.clippingPlanes) && A.clippingPlanes.length !== 0 || A.displacementMap && A.displacementScale !== 0 || A.alphaMap && A.alphaTest > 0 || A.map && A.alphaTest > 0) {
      const F = M.uuid, O = A.uuid;
      let G = l[F];
      G === void 0 && (G = {}, l[F] = G);
      let q = G[O];
      q === void 0 && (q = M.clone(), G[O] = q, A.addEventListener("dispose", R)), M = q;
    }
    if (M.visible = A.visible, M.wireframe = A.wireframe, _ === ln ? M.side = A.shadowSide !== null ? A.shadowSide : A.side : M.side = A.shadowSide !== null ? A.shadowSide : u[A.side], M.alphaMap = A.alphaMap, M.alphaTest = A.alphaTest, M.map = A.map, M.clipShadows = A.clipShadows, M.clippingPlanes = A.clippingPlanes, M.clipIntersection = A.clipIntersection, M.displacementMap = A.displacementMap, M.displacementScale = A.displacementScale, M.displacementBias = A.displacementBias, M.wireframeLinewidth = A.wireframeLinewidth, M.linewidth = A.linewidth, C.isPointLight === !0 && M.isMeshDistanceMaterial === !0) {
      const F = i.properties.get(M);
      F.light = C;
    }
    return M;
  }
  function y(w, A, C, _, M) {
    if (w.visible === !1) return;
    if (w.layers.test(A.layers) && (w.isMesh || w.isLine || w.isPoints) && (w.castShadow || w.receiveShadow && M === ln) && (!w.frustumCulled || n.intersectsObject(w))) {
      w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse, w.matrixWorld);
      const O = t.update(w), G = w.material;
      if (Array.isArray(G)) {
        const q = O.groups;
        for (let V = 0, Z = q.length; V < Z; V++) {
          const k = q[V], nt = G[k.materialIndex];
          if (nt && nt.visible) {
            const j = E(w, nt, _, M);
            w.onBeforeShadow(i, w, A, C, O, j, k), i.renderBufferDirect(C, null, O, j, w, k), w.onAfterShadow(i, w, A, C, O, j, k);
          }
        }
      } else if (G.visible) {
        const q = E(w, G, _, M);
        w.onBeforeShadow(i, w, A, C, O, q, null), i.renderBufferDirect(C, null, O, q, w, null), w.onAfterShadow(i, w, A, C, O, q, null);
      }
    }
    const F = w.children;
    for (let O = 0, G = F.length; O < G; O++)
      y(F[O], A, C, _, M);
  }
  function R(w) {
    w.target.removeEventListener("dispose", R);
    for (const C in l) {
      const _ = l[C], M = w.target.uuid;
      M in _ && (_[M].dispose(), delete _[M]);
    }
  }
}
const Qm = {
  [Ur]: Nr,
  [Fr]: zr,
  [Or]: kr,
  [mi]: Br,
  [Nr]: Ur,
  [zr]: Fr,
  [kr]: Or,
  [Br]: mi
};
function tg(i, t) {
  function e() {
    let D = !1;
    const rt = new ee();
    let W = null;
    const K = new ee(0, 0, 0, 0);
    return {
      setMask: function(lt) {
        W !== lt && !D && (i.colorMask(lt, lt, lt, lt), W = lt);
      },
      setLocked: function(lt) {
        D = lt;
      },
      setClear: function(lt, ct, Pt, se, ve) {
        ve === !0 && (lt *= se, ct *= se, Pt *= se), rt.set(lt, ct, Pt, se), K.equals(rt) === !1 && (i.clearColor(lt, ct, Pt, se), K.copy(rt));
      },
      reset: function() {
        D = !1, W = null, K.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let D = !1, rt = !1, W = null, K = null, lt = null;
    return {
      setReversed: function(ct) {
        if (rt !== ct) {
          const Pt = t.get("EXT_clip_control");
          rt ? Pt.clipControlEXT(Pt.LOWER_LEFT_EXT, Pt.ZERO_TO_ONE_EXT) : Pt.clipControlEXT(Pt.LOWER_LEFT_EXT, Pt.NEGATIVE_ONE_TO_ONE_EXT);
          const se = lt;
          lt = null, this.setClear(se);
        }
        rt = ct;
      },
      getReversed: function() {
        return rt;
      },
      setTest: function(ct) {
        ct ? it(i.DEPTH_TEST) : St(i.DEPTH_TEST);
      },
      setMask: function(ct) {
        W !== ct && !D && (i.depthMask(ct), W = ct);
      },
      setFunc: function(ct) {
        if (rt && (ct = Qm[ct]), K !== ct) {
          switch (ct) {
            case Ur:
              i.depthFunc(i.NEVER);
              break;
            case Nr:
              i.depthFunc(i.ALWAYS);
              break;
            case Fr:
              i.depthFunc(i.LESS);
              break;
            case mi:
              i.depthFunc(i.LEQUAL);
              break;
            case Or:
              i.depthFunc(i.EQUAL);
              break;
            case Br:
              i.depthFunc(i.GEQUAL);
              break;
            case zr:
              i.depthFunc(i.GREATER);
              break;
            case kr:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          K = ct;
        }
      },
      setLocked: function(ct) {
        D = ct;
      },
      setClear: function(ct) {
        lt !== ct && (rt && (ct = 1 - ct), i.clearDepth(ct), lt = ct);
      },
      reset: function() {
        D = !1, W = null, K = null, lt = null, rt = !1;
      }
    };
  }
  function s() {
    let D = !1, rt = null, W = null, K = null, lt = null, ct = null, Pt = null, se = null, ve = null;
    return {
      setTest: function(Zt) {
        D || (Zt ? it(i.STENCIL_TEST) : St(i.STENCIL_TEST));
      },
      setMask: function(Zt) {
        rt !== Zt && !D && (i.stencilMask(Zt), rt = Zt);
      },
      setFunc: function(Zt, ze, nn) {
        (W !== Zt || K !== ze || lt !== nn) && (i.stencilFunc(Zt, ze, nn), W = Zt, K = ze, lt = nn);
      },
      setOp: function(Zt, ze, nn) {
        (ct !== Zt || Pt !== ze || se !== nn) && (i.stencilOp(Zt, ze, nn), ct = Zt, Pt = ze, se = nn);
      },
      setLocked: function(Zt) {
        D = Zt;
      },
      setClear: function(Zt) {
        ve !== Zt && (i.clearStencil(Zt), ve = Zt);
      },
      reset: function() {
        D = !1, rt = null, W = null, K = null, lt = null, ct = null, Pt = null, se = null, ve = null;
      }
    };
  }
  const r = new e(), o = new n(), a = new s(), c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap();
  let h = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), p = [], g = null, x = !1, m = null, d = null, T = null, E = null, y = null, R = null, w = null, A = new Bt(0, 0, 0), C = 0, _ = !1, M = null, P = null, F = null, O = null, G = null;
  const q = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let V = !1, Z = 0;
  const k = i.getParameter(i.VERSION);
  k.indexOf("WebGL") !== -1 ? (Z = parseFloat(/^WebGL (\d)/.exec(k)[1]), V = Z >= 1) : k.indexOf("OpenGL ES") !== -1 && (Z = parseFloat(/^OpenGL ES (\d)/.exec(k)[1]), V = Z >= 2);
  let nt = null, j = {};
  const _t = i.getParameter(i.SCISSOR_BOX), Rt = i.getParameter(i.VIEWPORT), Xt = new ee().fromArray(_t), X = new ee().fromArray(Rt);
  function et(D, rt, W, K) {
    const lt = new Uint8Array(4), ct = i.createTexture();
    i.bindTexture(D, ct), i.texParameteri(D, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(D, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let Pt = 0; Pt < W; Pt++)
      D === i.TEXTURE_3D || D === i.TEXTURE_2D_ARRAY ? i.texImage3D(rt, 0, i.RGBA, 1, 1, K, 0, i.RGBA, i.UNSIGNED_BYTE, lt) : i.texImage2D(rt + Pt, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, lt);
    return ct;
  }
  const gt = {};
  gt[i.TEXTURE_2D] = et(i.TEXTURE_2D, i.TEXTURE_2D, 1), gt[i.TEXTURE_CUBE_MAP] = et(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), gt[i.TEXTURE_2D_ARRAY] = et(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), gt[i.TEXTURE_3D] = et(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), it(i.DEPTH_TEST), o.setFunc(mi), zt(!1), kt(Zo), it(i.CULL_FACE), L(En);
  function it(D) {
    h[D] !== !0 && (i.enable(D), h[D] = !0);
  }
  function St(D) {
    h[D] !== !1 && (i.disable(D), h[D] = !1);
  }
  function bt(D, rt) {
    return u[D] !== rt ? (i.bindFramebuffer(D, rt), u[D] = rt, D === i.DRAW_FRAMEBUFFER && (u[i.FRAMEBUFFER] = rt), D === i.FRAMEBUFFER && (u[i.DRAW_FRAMEBUFFER] = rt), !0) : !1;
  }
  function Ut(D, rt) {
    let W = p, K = !1;
    if (D) {
      W = f.get(rt), W === void 0 && (W = [], f.set(rt, W));
      const lt = D.textures;
      if (W.length !== lt.length || W[0] !== i.COLOR_ATTACHMENT0) {
        for (let ct = 0, Pt = lt.length; ct < Pt; ct++)
          W[ct] = i.COLOR_ATTACHMENT0 + ct;
        W.length = lt.length, K = !0;
      }
    } else
      W[0] !== i.BACK && (W[0] = i.BACK, K = !0);
    K && i.drawBuffers(W);
  }
  function ie(D) {
    return g !== D ? (i.useProgram(D), g = D, !0) : !1;
  }
  const Ht = {
    [Fn]: i.FUNC_ADD,
    [Cl]: i.FUNC_SUBTRACT,
    [Pl]: i.FUNC_REVERSE_SUBTRACT
  };
  Ht[Ll] = i.MIN, Ht[Il] = i.MAX;
  const oe = {
    [Dl]: i.ZERO,
    [Ul]: i.ONE,
    [Nl]: i.SRC_COLOR,
    [Ir]: i.SRC_ALPHA,
    [Vl]: i.SRC_ALPHA_SATURATE,
    [zl]: i.DST_COLOR,
    [Ol]: i.DST_ALPHA,
    [Fl]: i.ONE_MINUS_SRC_COLOR,
    [Dr]: i.ONE_MINUS_SRC_ALPHA,
    [kl]: i.ONE_MINUS_DST_COLOR,
    [Bl]: i.ONE_MINUS_DST_ALPHA,
    [Hl]: i.CONSTANT_COLOR,
    [Gl]: i.ONE_MINUS_CONSTANT_COLOR,
    [Wl]: i.CONSTANT_ALPHA,
    [Xl]: i.ONE_MINUS_CONSTANT_ALPHA
  };
  function L(D, rt, W, K, lt, ct, Pt, se, ve, Zt) {
    if (D === En) {
      x === !0 && (St(i.BLEND), x = !1);
      return;
    }
    if (x === !1 && (it(i.BLEND), x = !0), D !== Rl) {
      if (D !== m || Zt !== _) {
        if ((d !== Fn || y !== Fn) && (i.blendEquation(i.FUNC_ADD), d = Fn, y = Fn), Zt)
          switch (D) {
            case Bn:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case Lr:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case Jo:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case jo:
              i.blendFuncSeparate(i.ZERO, i.SRC_COLOR, i.ZERO, i.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", D);
              break;
          }
        else
          switch (D) {
            case Bn:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case Lr:
              i.blendFunc(i.SRC_ALPHA, i.ONE);
              break;
            case Jo:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case jo:
              i.blendFunc(i.ZERO, i.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", D);
              break;
          }
        T = null, E = null, R = null, w = null, A.set(0, 0, 0), C = 0, m = D, _ = Zt;
      }
      return;
    }
    lt = lt || rt, ct = ct || W, Pt = Pt || K, (rt !== d || lt !== y) && (i.blendEquationSeparate(Ht[rt], Ht[lt]), d = rt, y = lt), (W !== T || K !== E || ct !== R || Pt !== w) && (i.blendFuncSeparate(oe[W], oe[K], oe[ct], oe[Pt]), T = W, E = K, R = ct, w = Pt), (se.equals(A) === !1 || ve !== C) && (i.blendColor(se.r, se.g, se.b, ve), A.copy(se), C = ve), m = D, _ = !1;
  }
  function Ne(D, rt) {
    D.side === Xe ? St(i.CULL_FACE) : it(i.CULL_FACE);
    let W = D.side === Ae;
    rt && (W = !W), zt(W), D.blending === Bn && D.transparent === !1 ? L(En) : L(D.blending, D.blendEquation, D.blendSrc, D.blendDst, D.blendEquationAlpha, D.blendSrcAlpha, D.blendDstAlpha, D.blendColor, D.blendAlpha, D.premultipliedAlpha), o.setFunc(D.depthFunc), o.setTest(D.depthTest), o.setMask(D.depthWrite), r.setMask(D.colorWrite);
    const K = D.stencilWrite;
    a.setTest(K), K && (a.setMask(D.stencilWriteMask), a.setFunc(D.stencilFunc, D.stencilRef, D.stencilFuncMask), a.setOp(D.stencilFail, D.stencilZFail, D.stencilZPass)), te(D.polygonOffset, D.polygonOffsetFactor, D.polygonOffsetUnits), D.alphaToCoverage === !0 ? it(i.SAMPLE_ALPHA_TO_COVERAGE) : St(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function zt(D) {
    M !== D && (D ? i.frontFace(i.CW) : i.frontFace(i.CCW), M = D);
  }
  function kt(D) {
    D !== bl ? (it(i.CULL_FACE), D !== P && (D === Zo ? i.cullFace(i.BACK) : D === wl ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : St(i.CULL_FACE), P = D;
  }
  function Mt(D) {
    D !== F && (V && i.lineWidth(D), F = D);
  }
  function te(D, rt, W) {
    D ? (it(i.POLYGON_OFFSET_FILL), (O !== rt || G !== W) && (i.polygonOffset(rt, W), O = rt, G = W)) : St(i.POLYGON_OFFSET_FILL);
  }
  function xt(D) {
    D ? it(i.SCISSOR_TEST) : St(i.SCISSOR_TEST);
  }
  function b(D) {
    D === void 0 && (D = i.TEXTURE0 + q - 1), nt !== D && (i.activeTexture(D), nt = D);
  }
  function v(D, rt, W) {
    W === void 0 && (nt === null ? W = i.TEXTURE0 + q - 1 : W = nt);
    let K = j[W];
    K === void 0 && (K = { type: void 0, texture: void 0 }, j[W] = K), (K.type !== D || K.texture !== rt) && (nt !== W && (i.activeTexture(W), nt = W), i.bindTexture(D, rt || gt[D]), K.type = D, K.texture = rt);
  }
  function B() {
    const D = j[nt];
    D !== void 0 && D.type !== void 0 && (i.bindTexture(D.type, null), D.type = void 0, D.texture = void 0);
  }
  function $() {
    try {
      i.compressedTexImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function J() {
    try {
      i.compressedTexImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Y() {
    try {
      i.texSubImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function vt() {
    try {
      i.texSubImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function at() {
    try {
      i.compressedTexSubImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function dt() {
    try {
      i.compressedTexSubImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Gt() {
    try {
      i.texStorage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function tt() {
    try {
      i.texStorage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function ft() {
    try {
      i.texImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Tt() {
    try {
      i.texImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function wt(D) {
    Xt.equals(D) === !1 && (i.scissor(D.x, D.y, D.z, D.w), Xt.copy(D));
  }
  function pt(D) {
    X.equals(D) === !1 && (i.viewport(D.x, D.y, D.z, D.w), X.copy(D));
  }
  function Vt(D, rt) {
    let W = l.get(rt);
    W === void 0 && (W = /* @__PURE__ */ new WeakMap(), l.set(rt, W));
    let K = W.get(D);
    K === void 0 && (K = i.getUniformBlockIndex(rt, D.name), W.set(D, K));
  }
  function It(D, rt) {
    const K = l.get(rt).get(D);
    c.get(rt) !== K && (i.uniformBlockBinding(rt, K, D.__bindingPointIndex), c.set(rt, K));
  }
  function Qt() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), o.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), h = {}, nt = null, j = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), p = [], g = null, x = !1, m = null, d = null, T = null, E = null, y = null, R = null, w = null, A = new Bt(0, 0, 0), C = 0, _ = !1, M = null, P = null, F = null, O = null, G = null, Xt.set(0, 0, i.canvas.width, i.canvas.height), X.set(0, 0, i.canvas.width, i.canvas.height), r.reset(), o.reset(), a.reset();
  }
  return {
    buffers: {
      color: r,
      depth: o,
      stencil: a
    },
    enable: it,
    disable: St,
    bindFramebuffer: bt,
    drawBuffers: Ut,
    useProgram: ie,
    setBlending: L,
    setMaterial: Ne,
    setFlipSided: zt,
    setCullFace: kt,
    setLineWidth: Mt,
    setPolygonOffset: te,
    setScissorTest: xt,
    activeTexture: b,
    bindTexture: v,
    unbindTexture: B,
    compressedTexImage2D: $,
    compressedTexImage3D: J,
    texImage2D: ft,
    texImage3D: Tt,
    updateUBOMapping: Vt,
    uniformBlockBinding: It,
    texStorage2D: Gt,
    texStorage3D: tt,
    texSubImage2D: Y,
    texSubImage3D: vt,
    compressedTexSubImage2D: at,
    compressedTexSubImage3D: dt,
    scissor: wt,
    viewport: pt,
    reset: Qt
  };
}
function eg(i, t, e, n, s, r, o) {
  const a = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), l = new ut(), h = /* @__PURE__ */ new WeakMap();
  let u;
  const f = /* @__PURE__ */ new WeakMap();
  let p = !1;
  try {
    p = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(b, v) {
    return p ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(b, v)
    ) : Ds("canvas");
  }
  function x(b, v, B) {
    let $ = 1;
    const J = xt(b);
    if ((J.width > B || J.height > B) && ($ = B / Math.max(J.width, J.height)), $ < 1)
      if (typeof HTMLImageElement < "u" && b instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && b instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && b instanceof ImageBitmap || typeof VideoFrame < "u" && b instanceof VideoFrame) {
        const Y = Math.floor($ * J.width), vt = Math.floor($ * J.height);
        u === void 0 && (u = g(Y, vt));
        const at = v ? g(Y, vt) : u;
        return at.width = Y, at.height = vt, at.getContext("2d").drawImage(b, 0, 0, Y, vt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + J.width + "x" + J.height + ") to (" + Y + "x" + vt + ")."), at;
      } else
        return "data" in b && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + J.width + "x" + J.height + ")."), b;
    return b;
  }
  function m(b) {
    return b.generateMipmaps;
  }
  function d(b) {
    i.generateMipmap(b);
  }
  function T(b) {
    return b.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : b.isWebGL3DRenderTarget ? i.TEXTURE_3D : b.isWebGLArrayRenderTarget || b.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function E(b, v, B, $, J = !1) {
    if (b !== null) {
      if (i[b] !== void 0) return i[b];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + b + "'");
    }
    let Y = v;
    if (v === i.RED && (B === i.FLOAT && (Y = i.R32F), B === i.HALF_FLOAT && (Y = i.R16F), B === i.UNSIGNED_BYTE && (Y = i.R8)), v === i.RED_INTEGER && (B === i.UNSIGNED_BYTE && (Y = i.R8UI), B === i.UNSIGNED_SHORT && (Y = i.R16UI), B === i.UNSIGNED_INT && (Y = i.R32UI), B === i.BYTE && (Y = i.R8I), B === i.SHORT && (Y = i.R16I), B === i.INT && (Y = i.R32I)), v === i.RG && (B === i.FLOAT && (Y = i.RG32F), B === i.HALF_FLOAT && (Y = i.RG16F), B === i.UNSIGNED_BYTE && (Y = i.RG8)), v === i.RG_INTEGER && (B === i.UNSIGNED_BYTE && (Y = i.RG8UI), B === i.UNSIGNED_SHORT && (Y = i.RG16UI), B === i.UNSIGNED_INT && (Y = i.RG32UI), B === i.BYTE && (Y = i.RG8I), B === i.SHORT && (Y = i.RG16I), B === i.INT && (Y = i.RG32I)), v === i.RGB_INTEGER && (B === i.UNSIGNED_BYTE && (Y = i.RGB8UI), B === i.UNSIGNED_SHORT && (Y = i.RGB16UI), B === i.UNSIGNED_INT && (Y = i.RGB32UI), B === i.BYTE && (Y = i.RGB8I), B === i.SHORT && (Y = i.RGB16I), B === i.INT && (Y = i.RGB32I)), v === i.RGBA_INTEGER && (B === i.UNSIGNED_BYTE && (Y = i.RGBA8UI), B === i.UNSIGNED_SHORT && (Y = i.RGBA16UI), B === i.UNSIGNED_INT && (Y = i.RGBA32UI), B === i.BYTE && (Y = i.RGBA8I), B === i.SHORT && (Y = i.RGBA16I), B === i.INT && (Y = i.RGBA32I)), v === i.RGB && B === i.UNSIGNED_INT_5_9_9_9_REV && (Y = i.RGB9_E5), v === i.RGBA) {
      const vt = J ? Ls : qt.getTransfer($);
      B === i.FLOAT && (Y = i.RGBA32F), B === i.HALF_FLOAT && (Y = i.RGBA16F), B === i.UNSIGNED_BYTE && (Y = vt === jt ? i.SRGB8_ALPHA8 : i.RGBA8), B === i.UNSIGNED_SHORT_4_4_4_4 && (Y = i.RGBA4), B === i.UNSIGNED_SHORT_5_5_5_1 && (Y = i.RGB5_A1);
    }
    return (Y === i.R16F || Y === i.R32F || Y === i.RG16F || Y === i.RG32F || Y === i.RGBA16F || Y === i.RGBA32F) && t.get("EXT_color_buffer_float"), Y;
  }
  function y(b, v) {
    let B;
    return b ? v === null || v === kn || v === vi ? B = i.DEPTH24_STENCIL8 : v === je ? B = i.DEPTH32F_STENCIL8 : v === zi && (B = i.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : v === null || v === kn || v === vi ? B = i.DEPTH_COMPONENT24 : v === je ? B = i.DEPTH_COMPONENT32F : v === zi && (B = i.DEPTH_COMPONENT16), B;
  }
  function R(b, v) {
    return m(b) === !0 || b.isFramebufferTexture && b.minFilter !== Ue && b.minFilter !== pe ? Math.log2(Math.max(v.width, v.height)) + 1 : b.mipmaps !== void 0 && b.mipmaps.length > 0 ? b.mipmaps.length : b.isCompressedTexture && Array.isArray(b.image) ? v.mipmaps.length : 1;
  }
  function w(b) {
    const v = b.target;
    v.removeEventListener("dispose", w), C(v), v.isVideoTexture && h.delete(v);
  }
  function A(b) {
    const v = b.target;
    v.removeEventListener("dispose", A), M(v);
  }
  function C(b) {
    const v = n.get(b);
    if (v.__webglInit === void 0) return;
    const B = b.source, $ = f.get(B);
    if ($) {
      const J = $[v.__cacheKey];
      J.usedTimes--, J.usedTimes === 0 && _(b), Object.keys($).length === 0 && f.delete(B);
    }
    n.remove(b);
  }
  function _(b) {
    const v = n.get(b);
    i.deleteTexture(v.__webglTexture);
    const B = b.source, $ = f.get(B);
    delete $[v.__cacheKey], o.memory.textures--;
  }
  function M(b) {
    const v = n.get(b);
    if (b.depthTexture && (b.depthTexture.dispose(), n.remove(b.depthTexture)), b.isWebGLCubeRenderTarget)
      for (let $ = 0; $ < 6; $++) {
        if (Array.isArray(v.__webglFramebuffer[$]))
          for (let J = 0; J < v.__webglFramebuffer[$].length; J++) i.deleteFramebuffer(v.__webglFramebuffer[$][J]);
        else
          i.deleteFramebuffer(v.__webglFramebuffer[$]);
        v.__webglDepthbuffer && i.deleteRenderbuffer(v.__webglDepthbuffer[$]);
      }
    else {
      if (Array.isArray(v.__webglFramebuffer))
        for (let $ = 0; $ < v.__webglFramebuffer.length; $++) i.deleteFramebuffer(v.__webglFramebuffer[$]);
      else
        i.deleteFramebuffer(v.__webglFramebuffer);
      if (v.__webglDepthbuffer && i.deleteRenderbuffer(v.__webglDepthbuffer), v.__webglMultisampledFramebuffer && i.deleteFramebuffer(v.__webglMultisampledFramebuffer), v.__webglColorRenderbuffer)
        for (let $ = 0; $ < v.__webglColorRenderbuffer.length; $++)
          v.__webglColorRenderbuffer[$] && i.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);
      v.__webglDepthRenderbuffer && i.deleteRenderbuffer(v.__webglDepthRenderbuffer);
    }
    const B = b.textures;
    for (let $ = 0, J = B.length; $ < J; $++) {
      const Y = n.get(B[$]);
      Y.__webglTexture && (i.deleteTexture(Y.__webglTexture), o.memory.textures--), n.remove(B[$]);
    }
    n.remove(b);
  }
  let P = 0;
  function F() {
    P = 0;
  }
  function O() {
    const b = P;
    return b >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + b + " texture units while this GPU supports only " + s.maxTextures), P += 1, b;
  }
  function G(b) {
    const v = [];
    return v.push(b.wrapS), v.push(b.wrapT), v.push(b.wrapR || 0), v.push(b.magFilter), v.push(b.minFilter), v.push(b.anisotropy), v.push(b.internalFormat), v.push(b.format), v.push(b.type), v.push(b.generateMipmaps), v.push(b.premultiplyAlpha), v.push(b.flipY), v.push(b.unpackAlignment), v.push(b.colorSpace), v.join();
  }
  function q(b, v) {
    const B = n.get(b);
    if (b.isVideoTexture && Mt(b), b.isRenderTargetTexture === !1 && b.version > 0 && B.__version !== b.version) {
      const $ = b.image;
      if ($ === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if ($.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        X(B, b, v);
        return;
      }
    }
    e.bindTexture(i.TEXTURE_2D, B.__webglTexture, i.TEXTURE0 + v);
  }
  function V(b, v) {
    const B = n.get(b);
    if (b.version > 0 && B.__version !== b.version) {
      X(B, b, v);
      return;
    }
    e.bindTexture(i.TEXTURE_2D_ARRAY, B.__webglTexture, i.TEXTURE0 + v);
  }
  function Z(b, v) {
    const B = n.get(b);
    if (b.version > 0 && B.__version !== b.version) {
      X(B, b, v);
      return;
    }
    e.bindTexture(i.TEXTURE_3D, B.__webglTexture, i.TEXTURE0 + v);
  }
  function k(b, v) {
    const B = n.get(b);
    if (b.version > 0 && B.__version !== b.version) {
      et(B, b, v);
      return;
    }
    e.bindTexture(i.TEXTURE_CUBE_MAP, B.__webglTexture, i.TEXTURE0 + v);
  }
  const nt = {
    [zn]: i.REPEAT,
    [hn]: i.CLAMP_TO_EDGE,
    [Gr]: i.MIRRORED_REPEAT
  }, j = {
    [Ue]: i.NEAREST,
    [nh]: i.NEAREST_MIPMAP_NEAREST,
    [Ki]: i.NEAREST_MIPMAP_LINEAR,
    [pe]: i.LINEAR,
    [Ws]: i.LINEAR_MIPMAP_NEAREST,
    [Je]: i.LINEAR_MIPMAP_LINEAR
  }, _t = {
    [oh]: i.NEVER,
    [dh]: i.ALWAYS,
    [ah]: i.LESS,
    [Pc]: i.LEQUAL,
    [ch]: i.EQUAL,
    [uh]: i.GEQUAL,
    [lh]: i.GREATER,
    [hh]: i.NOTEQUAL
  };
  function Rt(b, v) {
    if (v.type === je && t.has("OES_texture_float_linear") === !1 && (v.magFilter === pe || v.magFilter === Ws || v.magFilter === Ki || v.magFilter === Je || v.minFilter === pe || v.minFilter === Ws || v.minFilter === Ki || v.minFilter === Je) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(b, i.TEXTURE_WRAP_S, nt[v.wrapS]), i.texParameteri(b, i.TEXTURE_WRAP_T, nt[v.wrapT]), (b === i.TEXTURE_3D || b === i.TEXTURE_2D_ARRAY) && i.texParameteri(b, i.TEXTURE_WRAP_R, nt[v.wrapR]), i.texParameteri(b, i.TEXTURE_MAG_FILTER, j[v.magFilter]), i.texParameteri(b, i.TEXTURE_MIN_FILTER, j[v.minFilter]), v.compareFunction && (i.texParameteri(b, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(b, i.TEXTURE_COMPARE_FUNC, _t[v.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (v.magFilter === Ue || v.minFilter !== Ki && v.minFilter !== Je || v.type === je && t.has("OES_texture_float_linear") === !1) return;
      if (v.anisotropy > 1 || n.get(v).__currentAnisotropy) {
        const B = t.get("EXT_texture_filter_anisotropic");
        i.texParameterf(b, B.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(v.anisotropy, s.getMaxAnisotropy())), n.get(v).__currentAnisotropy = v.anisotropy;
      }
    }
  }
  function Xt(b, v) {
    let B = !1;
    b.__webglInit === void 0 && (b.__webglInit = !0, v.addEventListener("dispose", w));
    const $ = v.source;
    let J = f.get($);
    J === void 0 && (J = {}, f.set($, J));
    const Y = G(v);
    if (Y !== b.__cacheKey) {
      J[Y] === void 0 && (J[Y] = {
        texture: i.createTexture(),
        usedTimes: 0
      }, o.memory.textures++, B = !0), J[Y].usedTimes++;
      const vt = J[b.__cacheKey];
      vt !== void 0 && (J[b.__cacheKey].usedTimes--, vt.usedTimes === 0 && _(v)), b.__cacheKey = Y, b.__webglTexture = J[Y].texture;
    }
    return B;
  }
  function X(b, v, B) {
    let $ = i.TEXTURE_2D;
    (v.isDataArrayTexture || v.isCompressedArrayTexture) && ($ = i.TEXTURE_2D_ARRAY), v.isData3DTexture && ($ = i.TEXTURE_3D);
    const J = Xt(b, v), Y = v.source;
    e.bindTexture($, b.__webglTexture, i.TEXTURE0 + B);
    const vt = n.get(Y);
    if (Y.version !== vt.__version || J === !0) {
      e.activeTexture(i.TEXTURE0 + B);
      const at = qt.getPrimaries(qt.workingColorSpace), dt = v.colorSpace === yn ? null : qt.getPrimaries(v.colorSpace), Gt = v.colorSpace === yn || at === dt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, v.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, v.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Gt);
      let tt = x(v.image, !1, s.maxTextureSize);
      tt = te(v, tt);
      const ft = r.convert(v.format, v.colorSpace), Tt = r.convert(v.type);
      let wt = E(v.internalFormat, ft, Tt, v.colorSpace, v.isVideoTexture);
      Rt($, v);
      let pt;
      const Vt = v.mipmaps, It = v.isVideoTexture !== !0, Qt = vt.__version === void 0 || J === !0, D = Y.dataReady, rt = R(v, tt);
      if (v.isDepthTexture)
        wt = y(v.format === xi, v.type), Qt && (It ? e.texStorage2D(i.TEXTURE_2D, 1, wt, tt.width, tt.height) : e.texImage2D(i.TEXTURE_2D, 0, wt, tt.width, tt.height, 0, ft, Tt, null));
      else if (v.isDataTexture)
        if (Vt.length > 0) {
          It && Qt && e.texStorage2D(i.TEXTURE_2D, rt, wt, Vt[0].width, Vt[0].height);
          for (let W = 0, K = Vt.length; W < K; W++)
            pt = Vt[W], It ? D && e.texSubImage2D(i.TEXTURE_2D, W, 0, 0, pt.width, pt.height, ft, Tt, pt.data) : e.texImage2D(i.TEXTURE_2D, W, wt, pt.width, pt.height, 0, ft, Tt, pt.data);
          v.generateMipmaps = !1;
        } else
          It ? (Qt && e.texStorage2D(i.TEXTURE_2D, rt, wt, tt.width, tt.height), D && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, tt.width, tt.height, ft, Tt, tt.data)) : e.texImage2D(i.TEXTURE_2D, 0, wt, tt.width, tt.height, 0, ft, Tt, tt.data);
      else if (v.isCompressedTexture)
        if (v.isCompressedArrayTexture) {
          It && Qt && e.texStorage3D(i.TEXTURE_2D_ARRAY, rt, wt, Vt[0].width, Vt[0].height, tt.depth);
          for (let W = 0, K = Vt.length; W < K; W++)
            if (pt = Vt[W], v.format !== Se)
              if (ft !== null)
                if (It) {
                  if (D)
                    if (v.layerUpdates.size > 0) {
                      const lt = Ua(pt.width, pt.height, v.format, v.type);
                      for (const ct of v.layerUpdates) {
                        const Pt = pt.data.subarray(
                          ct * lt / pt.data.BYTES_PER_ELEMENT,
                          (ct + 1) * lt / pt.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, W, 0, 0, ct, pt.width, pt.height, 1, ft, Pt);
                      }
                      v.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, W, 0, 0, 0, pt.width, pt.height, tt.depth, ft, pt.data);
                } else
                  e.compressedTexImage3D(i.TEXTURE_2D_ARRAY, W, wt, pt.width, pt.height, tt.depth, 0, pt.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              It ? D && e.texSubImage3D(i.TEXTURE_2D_ARRAY, W, 0, 0, 0, pt.width, pt.height, tt.depth, ft, Tt, pt.data) : e.texImage3D(i.TEXTURE_2D_ARRAY, W, wt, pt.width, pt.height, tt.depth, 0, ft, Tt, pt.data);
        } else {
          It && Qt && e.texStorage2D(i.TEXTURE_2D, rt, wt, Vt[0].width, Vt[0].height);
          for (let W = 0, K = Vt.length; W < K; W++)
            pt = Vt[W], v.format !== Se ? ft !== null ? It ? D && e.compressedTexSubImage2D(i.TEXTURE_2D, W, 0, 0, pt.width, pt.height, ft, pt.data) : e.compressedTexImage2D(i.TEXTURE_2D, W, wt, pt.width, pt.height, 0, pt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : It ? D && e.texSubImage2D(i.TEXTURE_2D, W, 0, 0, pt.width, pt.height, ft, Tt, pt.data) : e.texImage2D(i.TEXTURE_2D, W, wt, pt.width, pt.height, 0, ft, Tt, pt.data);
        }
      else if (v.isDataArrayTexture)
        if (It) {
          if (Qt && e.texStorage3D(i.TEXTURE_2D_ARRAY, rt, wt, tt.width, tt.height, tt.depth), D)
            if (v.layerUpdates.size > 0) {
              const W = Ua(tt.width, tt.height, v.format, v.type);
              for (const K of v.layerUpdates) {
                const lt = tt.data.subarray(
                  K * W / tt.data.BYTES_PER_ELEMENT,
                  (K + 1) * W / tt.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, K, tt.width, tt.height, 1, ft, Tt, lt);
              }
              v.clearLayerUpdates();
            } else
              e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, tt.width, tt.height, tt.depth, ft, Tt, tt.data);
        } else
          e.texImage3D(i.TEXTURE_2D_ARRAY, 0, wt, tt.width, tt.height, tt.depth, 0, ft, Tt, tt.data);
      else if (v.isData3DTexture)
        It ? (Qt && e.texStorage3D(i.TEXTURE_3D, rt, wt, tt.width, tt.height, tt.depth), D && e.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, tt.width, tt.height, tt.depth, ft, Tt, tt.data)) : e.texImage3D(i.TEXTURE_3D, 0, wt, tt.width, tt.height, tt.depth, 0, ft, Tt, tt.data);
      else if (v.isFramebufferTexture) {
        if (Qt)
          if (It)
            e.texStorage2D(i.TEXTURE_2D, rt, wt, tt.width, tt.height);
          else {
            let W = tt.width, K = tt.height;
            for (let lt = 0; lt < rt; lt++)
              e.texImage2D(i.TEXTURE_2D, lt, wt, W, K, 0, ft, Tt, null), W >>= 1, K >>= 1;
          }
      } else if (Vt.length > 0) {
        if (It && Qt) {
          const W = xt(Vt[0]);
          e.texStorage2D(i.TEXTURE_2D, rt, wt, W.width, W.height);
        }
        for (let W = 0, K = Vt.length; W < K; W++)
          pt = Vt[W], It ? D && e.texSubImage2D(i.TEXTURE_2D, W, 0, 0, ft, Tt, pt) : e.texImage2D(i.TEXTURE_2D, W, wt, ft, Tt, pt);
        v.generateMipmaps = !1;
      } else if (It) {
        if (Qt) {
          const W = xt(tt);
          e.texStorage2D(i.TEXTURE_2D, rt, wt, W.width, W.height);
        }
        D && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, ft, Tt, tt);
      } else
        e.texImage2D(i.TEXTURE_2D, 0, wt, ft, Tt, tt);
      m(v) && d($), vt.__version = Y.version, v.onUpdate && v.onUpdate(v);
    }
    b.__version = v.version;
  }
  function et(b, v, B) {
    if (v.image.length !== 6) return;
    const $ = Xt(b, v), J = v.source;
    e.bindTexture(i.TEXTURE_CUBE_MAP, b.__webglTexture, i.TEXTURE0 + B);
    const Y = n.get(J);
    if (J.version !== Y.__version || $ === !0) {
      e.activeTexture(i.TEXTURE0 + B);
      const vt = qt.getPrimaries(qt.workingColorSpace), at = v.colorSpace === yn ? null : qt.getPrimaries(v.colorSpace), dt = v.colorSpace === yn || vt === at ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, v.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, v.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, dt);
      const Gt = v.isCompressedTexture || v.image[0].isCompressedTexture, tt = v.image[0] && v.image[0].isDataTexture, ft = [];
      for (let K = 0; K < 6; K++)
        !Gt && !tt ? ft[K] = x(v.image[K], !0, s.maxCubemapSize) : ft[K] = tt ? v.image[K].image : v.image[K], ft[K] = te(v, ft[K]);
      const Tt = ft[0], wt = r.convert(v.format, v.colorSpace), pt = r.convert(v.type), Vt = E(v.internalFormat, wt, pt, v.colorSpace), It = v.isVideoTexture !== !0, Qt = Y.__version === void 0 || $ === !0, D = J.dataReady;
      let rt = R(v, Tt);
      Rt(i.TEXTURE_CUBE_MAP, v);
      let W;
      if (Gt) {
        It && Qt && e.texStorage2D(i.TEXTURE_CUBE_MAP, rt, Vt, Tt.width, Tt.height);
        for (let K = 0; K < 6; K++) {
          W = ft[K].mipmaps;
          for (let lt = 0; lt < W.length; lt++) {
            const ct = W[lt];
            v.format !== Se ? wt !== null ? It ? D && e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, lt, 0, 0, ct.width, ct.height, wt, ct.data) : e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, lt, Vt, ct.width, ct.height, 0, ct.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : It ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, lt, 0, 0, ct.width, ct.height, wt, pt, ct.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, lt, Vt, ct.width, ct.height, 0, wt, pt, ct.data);
          }
        }
      } else {
        if (W = v.mipmaps, It && Qt) {
          W.length > 0 && rt++;
          const K = xt(ft[0]);
          e.texStorage2D(i.TEXTURE_CUBE_MAP, rt, Vt, K.width, K.height);
        }
        for (let K = 0; K < 6; K++)
          if (tt) {
            It ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, 0, 0, ft[K].width, ft[K].height, wt, pt, ft[K].data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, Vt, ft[K].width, ft[K].height, 0, wt, pt, ft[K].data);
            for (let lt = 0; lt < W.length; lt++) {
              const Pt = W[lt].image[K].image;
              It ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, lt + 1, 0, 0, Pt.width, Pt.height, wt, pt, Pt.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, lt + 1, Vt, Pt.width, Pt.height, 0, wt, pt, Pt.data);
            }
          } else {
            It ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, 0, 0, wt, pt, ft[K]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, Vt, wt, pt, ft[K]);
            for (let lt = 0; lt < W.length; lt++) {
              const ct = W[lt];
              It ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, lt + 1, 0, 0, wt, pt, ct.image[K]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, lt + 1, Vt, wt, pt, ct.image[K]);
            }
          }
      }
      m(v) && d(i.TEXTURE_CUBE_MAP), Y.__version = J.version, v.onUpdate && v.onUpdate(v);
    }
    b.__version = v.version;
  }
  function gt(b, v, B, $, J, Y) {
    const vt = r.convert(B.format, B.colorSpace), at = r.convert(B.type), dt = E(B.internalFormat, vt, at, B.colorSpace), Gt = n.get(v), tt = n.get(B);
    if (tt.__renderTarget = v, !Gt.__hasExternalTextures) {
      const ft = Math.max(1, v.width >> Y), Tt = Math.max(1, v.height >> Y);
      J === i.TEXTURE_3D || J === i.TEXTURE_2D_ARRAY ? e.texImage3D(J, Y, dt, ft, Tt, v.depth, 0, vt, at, null) : e.texImage2D(J, Y, dt, ft, Tt, 0, vt, at, null);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, b), kt(v) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, $, J, tt.__webglTexture, 0, zt(v)) : (J === i.TEXTURE_2D || J >= i.TEXTURE_CUBE_MAP_POSITIVE_X && J <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, $, J, tt.__webglTexture, Y), e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function it(b, v, B) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, b), v.depthBuffer) {
      const $ = v.depthTexture, J = $ && $.isDepthTexture ? $.type : null, Y = y(v.stencilBuffer, J), vt = v.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, at = zt(v);
      kt(v) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, at, Y, v.width, v.height) : B ? i.renderbufferStorageMultisample(i.RENDERBUFFER, at, Y, v.width, v.height) : i.renderbufferStorage(i.RENDERBUFFER, Y, v.width, v.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, vt, i.RENDERBUFFER, b);
    } else {
      const $ = v.textures;
      for (let J = 0; J < $.length; J++) {
        const Y = $[J], vt = r.convert(Y.format, Y.colorSpace), at = r.convert(Y.type), dt = E(Y.internalFormat, vt, at, Y.colorSpace), Gt = zt(v);
        B && kt(v) === !1 ? i.renderbufferStorageMultisample(i.RENDERBUFFER, Gt, dt, v.width, v.height) : kt(v) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, Gt, dt, v.width, v.height) : i.renderbufferStorage(i.RENDERBUFFER, dt, v.width, v.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function St(b, v) {
    if (v && v.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(i.FRAMEBUFFER, b), !(v.depthTexture && v.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const $ = n.get(v.depthTexture);
    $.__renderTarget = v, (!$.__webglTexture || v.depthTexture.image.width !== v.width || v.depthTexture.image.height !== v.height) && (v.depthTexture.image.width = v.width, v.depthTexture.image.height = v.height, v.depthTexture.needsUpdate = !0), q(v.depthTexture, 0);
    const J = $.__webglTexture, Y = zt(v);
    if (v.depthTexture.format === fi)
      kt(v) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, J, 0, Y) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, J, 0);
    else if (v.depthTexture.format === xi)
      kt(v) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, J, 0, Y) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, J, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function bt(b) {
    const v = n.get(b), B = b.isWebGLCubeRenderTarget === !0;
    if (v.__boundDepthTexture !== b.depthTexture) {
      const $ = b.depthTexture;
      if (v.__depthDisposeCallback && v.__depthDisposeCallback(), $) {
        const J = () => {
          delete v.__boundDepthTexture, delete v.__depthDisposeCallback, $.removeEventListener("dispose", J);
        };
        $.addEventListener("dispose", J), v.__depthDisposeCallback = J;
      }
      v.__boundDepthTexture = $;
    }
    if (b.depthTexture && !v.__autoAllocateDepthBuffer) {
      if (B) throw new Error("target.depthTexture not supported in Cube render targets");
      St(v.__webglFramebuffer, b);
    } else if (B) {
      v.__webglDepthbuffer = [];
      for (let $ = 0; $ < 6; $++)
        if (e.bindFramebuffer(i.FRAMEBUFFER, v.__webglFramebuffer[$]), v.__webglDepthbuffer[$] === void 0)
          v.__webglDepthbuffer[$] = i.createRenderbuffer(), it(v.__webglDepthbuffer[$], b, !1);
        else {
          const J = b.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Y = v.__webglDepthbuffer[$];
          i.bindRenderbuffer(i.RENDERBUFFER, Y), i.framebufferRenderbuffer(i.FRAMEBUFFER, J, i.RENDERBUFFER, Y);
        }
    } else if (e.bindFramebuffer(i.FRAMEBUFFER, v.__webglFramebuffer), v.__webglDepthbuffer === void 0)
      v.__webglDepthbuffer = i.createRenderbuffer(), it(v.__webglDepthbuffer, b, !1);
    else {
      const $ = b.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, J = v.__webglDepthbuffer;
      i.bindRenderbuffer(i.RENDERBUFFER, J), i.framebufferRenderbuffer(i.FRAMEBUFFER, $, i.RENDERBUFFER, J);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Ut(b, v, B) {
    const $ = n.get(b);
    v !== void 0 && gt($.__webglFramebuffer, b, b.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), B !== void 0 && bt(b);
  }
  function ie(b) {
    const v = b.texture, B = n.get(b), $ = n.get(v);
    b.addEventListener("dispose", A);
    const J = b.textures, Y = b.isWebGLCubeRenderTarget === !0, vt = J.length > 1;
    if (vt || ($.__webglTexture === void 0 && ($.__webglTexture = i.createTexture()), $.__version = v.version, o.memory.textures++), Y) {
      B.__webglFramebuffer = [];
      for (let at = 0; at < 6; at++)
        if (v.mipmaps && v.mipmaps.length > 0) {
          B.__webglFramebuffer[at] = [];
          for (let dt = 0; dt < v.mipmaps.length; dt++)
            B.__webglFramebuffer[at][dt] = i.createFramebuffer();
        } else
          B.__webglFramebuffer[at] = i.createFramebuffer();
    } else {
      if (v.mipmaps && v.mipmaps.length > 0) {
        B.__webglFramebuffer = [];
        for (let at = 0; at < v.mipmaps.length; at++)
          B.__webglFramebuffer[at] = i.createFramebuffer();
      } else
        B.__webglFramebuffer = i.createFramebuffer();
      if (vt)
        for (let at = 0, dt = J.length; at < dt; at++) {
          const Gt = n.get(J[at]);
          Gt.__webglTexture === void 0 && (Gt.__webglTexture = i.createTexture(), o.memory.textures++);
        }
      if (b.samples > 0 && kt(b) === !1) {
        B.__webglMultisampledFramebuffer = i.createFramebuffer(), B.__webglColorRenderbuffer = [], e.bindFramebuffer(i.FRAMEBUFFER, B.__webglMultisampledFramebuffer);
        for (let at = 0; at < J.length; at++) {
          const dt = J[at];
          B.__webglColorRenderbuffer[at] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, B.__webglColorRenderbuffer[at]);
          const Gt = r.convert(dt.format, dt.colorSpace), tt = r.convert(dt.type), ft = E(dt.internalFormat, Gt, tt, dt.colorSpace, b.isXRRenderTarget === !0), Tt = zt(b);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, Tt, ft, b.width, b.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + at, i.RENDERBUFFER, B.__webglColorRenderbuffer[at]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), b.depthBuffer && (B.__webglDepthRenderbuffer = i.createRenderbuffer(), it(B.__webglDepthRenderbuffer, b, !0)), e.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (Y) {
      e.bindTexture(i.TEXTURE_CUBE_MAP, $.__webglTexture), Rt(i.TEXTURE_CUBE_MAP, v);
      for (let at = 0; at < 6; at++)
        if (v.mipmaps && v.mipmaps.length > 0)
          for (let dt = 0; dt < v.mipmaps.length; dt++)
            gt(B.__webglFramebuffer[at][dt], b, v, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + at, dt);
        else
          gt(B.__webglFramebuffer[at], b, v, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + at, 0);
      m(v) && d(i.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (vt) {
      for (let at = 0, dt = J.length; at < dt; at++) {
        const Gt = J[at], tt = n.get(Gt);
        e.bindTexture(i.TEXTURE_2D, tt.__webglTexture), Rt(i.TEXTURE_2D, Gt), gt(B.__webglFramebuffer, b, Gt, i.COLOR_ATTACHMENT0 + at, i.TEXTURE_2D, 0), m(Gt) && d(i.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let at = i.TEXTURE_2D;
      if ((b.isWebGL3DRenderTarget || b.isWebGLArrayRenderTarget) && (at = b.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), e.bindTexture(at, $.__webglTexture), Rt(at, v), v.mipmaps && v.mipmaps.length > 0)
        for (let dt = 0; dt < v.mipmaps.length; dt++)
          gt(B.__webglFramebuffer[dt], b, v, i.COLOR_ATTACHMENT0, at, dt);
      else
        gt(B.__webglFramebuffer, b, v, i.COLOR_ATTACHMENT0, at, 0);
      m(v) && d(at), e.unbindTexture();
    }
    b.depthBuffer && bt(b);
  }
  function Ht(b) {
    const v = b.textures;
    for (let B = 0, $ = v.length; B < $; B++) {
      const J = v[B];
      if (m(J)) {
        const Y = T(b), vt = n.get(J).__webglTexture;
        e.bindTexture(Y, vt), d(Y), e.unbindTexture();
      }
    }
  }
  const oe = [], L = [];
  function Ne(b) {
    if (b.samples > 0) {
      if (kt(b) === !1) {
        const v = b.textures, B = b.width, $ = b.height;
        let J = i.COLOR_BUFFER_BIT;
        const Y = b.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, vt = n.get(b), at = v.length > 1;
        if (at)
          for (let dt = 0; dt < v.length; dt++)
            e.bindFramebuffer(i.FRAMEBUFFER, vt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + dt, i.RENDERBUFFER, null), e.bindFramebuffer(i.FRAMEBUFFER, vt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + dt, i.TEXTURE_2D, null, 0);
        e.bindFramebuffer(i.READ_FRAMEBUFFER, vt.__webglMultisampledFramebuffer), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, vt.__webglFramebuffer);
        for (let dt = 0; dt < v.length; dt++) {
          if (b.resolveDepthBuffer && (b.depthBuffer && (J |= i.DEPTH_BUFFER_BIT), b.stencilBuffer && b.resolveStencilBuffer && (J |= i.STENCIL_BUFFER_BIT)), at) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, vt.__webglColorRenderbuffer[dt]);
            const Gt = n.get(v[dt]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, Gt, 0);
          }
          i.blitFramebuffer(0, 0, B, $, 0, 0, B, $, J, i.NEAREST), c === !0 && (oe.length = 0, L.length = 0, oe.push(i.COLOR_ATTACHMENT0 + dt), b.depthBuffer && b.resolveDepthBuffer === !1 && (oe.push(Y), L.push(Y), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, L)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, oe));
        }
        if (e.bindFramebuffer(i.READ_FRAMEBUFFER, null), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), at)
          for (let dt = 0; dt < v.length; dt++) {
            e.bindFramebuffer(i.FRAMEBUFFER, vt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + dt, i.RENDERBUFFER, vt.__webglColorRenderbuffer[dt]);
            const Gt = n.get(v[dt]).__webglTexture;
            e.bindFramebuffer(i.FRAMEBUFFER, vt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + dt, i.TEXTURE_2D, Gt, 0);
          }
        e.bindFramebuffer(i.DRAW_FRAMEBUFFER, vt.__webglMultisampledFramebuffer);
      } else if (b.depthBuffer && b.resolveDepthBuffer === !1 && c) {
        const v = b.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [v]);
      }
    }
  }
  function zt(b) {
    return Math.min(s.maxSamples, b.samples);
  }
  function kt(b) {
    const v = n.get(b);
    return b.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && v.__useRenderToTexture !== !1;
  }
  function Mt(b) {
    const v = o.render.frame;
    h.get(b) !== v && (h.set(b, v), b.update());
  }
  function te(b, v) {
    const B = b.colorSpace, $ = b.format, J = b.type;
    return b.isCompressedTexture === !0 || b.isVideoTexture === !0 || B !== Mi && B !== yn && (qt.getTransfer(B) === jt ? ($ !== Se || J !== pn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", B)), v;
  }
  function xt(b) {
    return typeof HTMLImageElement < "u" && b instanceof HTMLImageElement ? (l.width = b.naturalWidth || b.width, l.height = b.naturalHeight || b.height) : typeof VideoFrame < "u" && b instanceof VideoFrame ? (l.width = b.displayWidth, l.height = b.displayHeight) : (l.width = b.width, l.height = b.height), l;
  }
  this.allocateTextureUnit = O, this.resetTextureUnits = F, this.setTexture2D = q, this.setTexture2DArray = V, this.setTexture3D = Z, this.setTextureCube = k, this.rebindTextures = Ut, this.setupRenderTarget = ie, this.updateRenderTargetMipmap = Ht, this.updateMultisampleRenderTarget = Ne, this.setupDepthRenderbuffer = bt, this.setupFrameBufferTexture = gt, this.useMultisampledRTT = kt;
}
function ng(i, t) {
  function e(n, s = yn) {
    let r;
    const o = qt.getTransfer(s);
    if (n === pn) return i.UNSIGNED_BYTE;
    if (n === To) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === bo) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === Sc) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === xc) return i.BYTE;
    if (n === Mc) return i.SHORT;
    if (n === zi) return i.UNSIGNED_SHORT;
    if (n === Eo) return i.INT;
    if (n === kn) return i.UNSIGNED_INT;
    if (n === je) return i.FLOAT;
    if (n === Hi) return i.HALF_FLOAT;
    if (n === yc) return i.ALPHA;
    if (n === Ec) return i.RGB;
    if (n === Se) return i.RGBA;
    if (n === Tc) return i.LUMINANCE;
    if (n === bc) return i.LUMINANCE_ALPHA;
    if (n === fi) return i.DEPTH_COMPONENT;
    if (n === xi) return i.DEPTH_STENCIL;
    if (n === wc) return i.RED;
    if (n === wo) return i.RED_INTEGER;
    if (n === Ac) return i.RG;
    if (n === Ao) return i.RG_INTEGER;
    if (n === Ro) return i.RGBA_INTEGER;
    if (n === Es || n === Ts || n === bs || n === ws)
      if (o === jt)
        if (r = t.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
          if (n === Es) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === Ts) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === bs) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === ws) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (r = t.get("WEBGL_compressed_texture_s3tc"), r !== null) {
        if (n === Es) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === Ts) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === bs) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === ws) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (n === Wr || n === Xr || n === Yr || n === qr)
      if (r = t.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
        if (n === Wr) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === Xr) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === Yr) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === qr) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (n === $r || n === Kr || n === Zr)
      if (r = t.get("WEBGL_compressed_texture_etc"), r !== null) {
        if (n === $r || n === Kr) return o === jt ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === Zr) return o === jt ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (n === Jr || n === jr || n === Qr || n === to || n === eo || n === no || n === io || n === so || n === ro || n === oo || n === ao || n === co || n === lo || n === ho)
      if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (n === Jr) return o === jt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === jr) return o === jt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === Qr) return o === jt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === to) return o === jt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === eo) return o === jt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === no) return o === jt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === io) return o === jt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === so) return o === jt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === ro) return o === jt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === oo) return o === jt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === ao) return o === jt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === co) return o === jt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === lo) return o === jt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === ho) return o === jt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === As || n === uo || n === fo)
      if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
        if (n === As) return o === jt ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === uo) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === fo) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (n === Rc || n === po || n === mo || n === go)
      if (r = t.get("EXT_texture_compression_rgtc"), r !== null) {
        if (n === As) return r.COMPRESSED_RED_RGTC1_EXT;
        if (n === po) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === mo) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === go) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return n === vi ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: e };
}
const ig = { type: "move" };
class Tr {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new dn(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new dn(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new I(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new I()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new dn(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new I(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new I()), this._grip;
  }
  dispatchEvent(t) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this;
  }
  connect(t) {
    if (t && t.hand) {
      const e = this._hand;
      if (e)
        for (const n of t.hand.values())
          this._getHandJoint(e, n);
    }
    return this.dispatchEvent({ type: "connected", data: t }), this;
  }
  disconnect(t) {
    return this.dispatchEvent({ type: "disconnected", data: t }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  update(t, e, n) {
    let s = null, r = null, o = null;
    const a = this._targetRay, c = this._grip, l = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (l && t.hand) {
        o = !0;
        for (const x of t.hand.values()) {
          const m = e.getJointPose(x, n), d = this._getHandJoint(l, x);
          m !== null && (d.matrix.fromArray(m.transform.matrix), d.matrix.decompose(d.position, d.rotation, d.scale), d.matrixWorldNeedsUpdate = !0, d.jointRadius = m.radius), d.visible = m !== null;
        }
        const h = l.joints["index-finger-tip"], u = l.joints["thumb-tip"], f = h.position.distanceTo(u.position), p = 0.02, g = 5e-3;
        l.inputState.pinching && f > p + g ? (l.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !l.inputState.pinching && f <= p - g && (l.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        c !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (c.matrix.fromArray(r.transform.matrix), c.matrix.decompose(c.position, c.rotation, c.scale), c.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (c.hasLinearVelocity = !0, c.linearVelocity.copy(r.linearVelocity)) : c.hasLinearVelocity = !1, r.angularVelocity ? (c.hasAngularVelocity = !0, c.angularVelocity.copy(r.angularVelocity)) : c.hasAngularVelocity = !1));
      a !== null && (s = e.getPose(t.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (a.matrix.fromArray(s.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(s.linearVelocity)) : a.hasLinearVelocity = !1, s.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(s.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(ig)));
    }
    return a !== null && (a.visible = s !== null), c !== null && (c.visible = r !== null), l !== null && (l.visible = o !== null), this;
  }
  // private method
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const n = new dn();
      n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}
const sg = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, rg = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class og {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, n) {
    if (this.texture === null) {
      const s = new Ee(), r = t.properties.get(s);
      r.__webglTexture = e.texture, (e.depthNear !== n.depthNear || e.depthFar !== n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = s;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport, n = new mn({
        vertexShader: sg,
        fragmentShader: rg,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: e.z },
          depthHeight: { value: e.w }
        }
      });
      this.mesh = new ye(new Xi(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}
class ag extends yi {
  constructor(t, e) {
    super();
    const n = this;
    let s = null, r = 1, o = null, a = "local-floor", c = 1, l = null, h = null, u = null, f = null, p = null, g = null;
    const x = new og(), m = e.getContextAttributes();
    let d = null, T = null;
    const E = [], y = [], R = new ut();
    let w = null;
    const A = new Ie();
    A.viewport = new ee();
    const C = new Ie();
    C.viewport = new ee();
    const _ = [A, C], M = new wu();
    let P = null, F = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(X) {
      let et = E[X];
      return et === void 0 && (et = new Tr(), E[X] = et), et.getTargetRaySpace();
    }, this.getControllerGrip = function(X) {
      let et = E[X];
      return et === void 0 && (et = new Tr(), E[X] = et), et.getGripSpace();
    }, this.getHand = function(X) {
      let et = E[X];
      return et === void 0 && (et = new Tr(), E[X] = et), et.getHandSpace();
    };
    function O(X) {
      const et = y.indexOf(X.inputSource);
      if (et === -1)
        return;
      const gt = E[et];
      gt !== void 0 && (gt.update(X.inputSource, X.frame, l || o), gt.dispatchEvent({ type: X.type, data: X.inputSource }));
    }
    function G() {
      s.removeEventListener("select", O), s.removeEventListener("selectstart", O), s.removeEventListener("selectend", O), s.removeEventListener("squeeze", O), s.removeEventListener("squeezestart", O), s.removeEventListener("squeezeend", O), s.removeEventListener("end", G), s.removeEventListener("inputsourceschange", q);
      for (let X = 0; X < E.length; X++) {
        const et = y[X];
        et !== null && (y[X] = null, E[X].disconnect(et));
      }
      P = null, F = null, x.reset(), t.setRenderTarget(d), p = null, f = null, u = null, s = null, T = null, Xt.stop(), n.isPresenting = !1, t.setPixelRatio(w), t.setSize(R.width, R.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(X) {
      r = X, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(X) {
      a = X, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return l || o;
    }, this.setReferenceSpace = function(X) {
      l = X;
    }, this.getBaseLayer = function() {
      return f !== null ? f : p;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(X) {
      if (s = X, s !== null) {
        if (d = t.getRenderTarget(), s.addEventListener("select", O), s.addEventListener("selectstart", O), s.addEventListener("selectend", O), s.addEventListener("squeeze", O), s.addEventListener("squeezestart", O), s.addEventListener("squeezeend", O), s.addEventListener("end", G), s.addEventListener("inputsourceschange", q), m.xrCompatible !== !0 && await e.makeXRCompatible(), w = t.getPixelRatio(), t.getSize(R), s.enabledFeatures !== void 0 && s.enabledFeatures.includes("layers")) {
          let gt = null, it = null, St = null;
          m.depth && (St = m.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, gt = m.stencil ? xi : fi, it = m.stencil ? vi : kn);
          const bt = {
            colorFormat: e.RGBA8,
            depthFormat: St,
            scaleFactor: r
          };
          u = new XRWebGLBinding(s, e), f = u.createProjectionLayer(bt), s.updateRenderState({ layers: [f] }), t.setPixelRatio(1), t.setSize(f.textureWidth, f.textureHeight, !1), T = new Vn(
            f.textureWidth,
            f.textureHeight,
            {
              format: Se,
              type: pn,
              depthTexture: new Wc(f.textureWidth, f.textureHeight, it, void 0, void 0, void 0, void 0, void 0, void 0, gt),
              stencilBuffer: m.stencil,
              colorSpace: t.outputColorSpace,
              samples: m.antialias ? 4 : 0,
              resolveDepthBuffer: f.ignoreDepthValues === !1
            }
          );
        } else {
          const gt = {
            antialias: m.antialias,
            alpha: !0,
            depth: m.depth,
            stencil: m.stencil,
            framebufferScaleFactor: r
          };
          p = new XRWebGLLayer(s, e, gt), s.updateRenderState({ baseLayer: p }), t.setPixelRatio(1), t.setSize(p.framebufferWidth, p.framebufferHeight, !1), T = new Vn(
            p.framebufferWidth,
            p.framebufferHeight,
            {
              format: Se,
              type: pn,
              colorSpace: t.outputColorSpace,
              stencilBuffer: m.stencil
            }
          );
        }
        T.isXRRenderTarget = !0, this.setFoveation(c), l = null, o = await s.requestReferenceSpace(a), Xt.setContext(s), Xt.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null)
        return s.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return x.getDepthTexture();
    };
    function q(X) {
      for (let et = 0; et < X.removed.length; et++) {
        const gt = X.removed[et], it = y.indexOf(gt);
        it >= 0 && (y[it] = null, E[it].disconnect(gt));
      }
      for (let et = 0; et < X.added.length; et++) {
        const gt = X.added[et];
        let it = y.indexOf(gt);
        if (it === -1) {
          for (let bt = 0; bt < E.length; bt++)
            if (bt >= y.length) {
              y.push(gt), it = bt;
              break;
            } else if (y[bt] === null) {
              y[bt] = gt, it = bt;
              break;
            }
          if (it === -1) break;
        }
        const St = E[it];
        St && St.connect(gt);
      }
    }
    const V = new I(), Z = new I();
    function k(X, et, gt) {
      V.setFromMatrixPosition(et.matrixWorld), Z.setFromMatrixPosition(gt.matrixWorld);
      const it = V.distanceTo(Z), St = et.projectionMatrix.elements, bt = gt.projectionMatrix.elements, Ut = St[14] / (St[10] - 1), ie = St[14] / (St[10] + 1), Ht = (St[9] + 1) / St[5], oe = (St[9] - 1) / St[5], L = (St[8] - 1) / St[0], Ne = (bt[8] + 1) / bt[0], zt = Ut * L, kt = Ut * Ne, Mt = it / (-L + Ne), te = Mt * -L;
      if (et.matrixWorld.decompose(X.position, X.quaternion, X.scale), X.translateX(te), X.translateZ(Mt), X.matrixWorld.compose(X.position, X.quaternion, X.scale), X.matrixWorldInverse.copy(X.matrixWorld).invert(), St[10] === -1)
        X.projectionMatrix.copy(et.projectionMatrix), X.projectionMatrixInverse.copy(et.projectionMatrixInverse);
      else {
        const xt = Ut + Mt, b = ie + Mt, v = zt - te, B = kt + (it - te), $ = Ht * ie / b * xt, J = oe * ie / b * xt;
        X.projectionMatrix.makePerspective(v, B, $, J, xt, b), X.projectionMatrixInverse.copy(X.projectionMatrix).invert();
      }
    }
    function nt(X, et) {
      et === null ? X.matrixWorld.copy(X.matrix) : X.matrixWorld.multiplyMatrices(et.matrixWorld, X.matrix), X.matrixWorldInverse.copy(X.matrixWorld).invert();
    }
    this.updateCamera = function(X) {
      if (s === null) return;
      let et = X.near, gt = X.far;
      x.texture !== null && (x.depthNear > 0 && (et = x.depthNear), x.depthFar > 0 && (gt = x.depthFar)), M.near = C.near = A.near = et, M.far = C.far = A.far = gt, (P !== M.near || F !== M.far) && (s.updateRenderState({
        depthNear: M.near,
        depthFar: M.far
      }), P = M.near, F = M.far), A.layers.mask = X.layers.mask | 2, C.layers.mask = X.layers.mask | 4, M.layers.mask = A.layers.mask | C.layers.mask;
      const it = X.parent, St = M.cameras;
      nt(M, it);
      for (let bt = 0; bt < St.length; bt++)
        nt(St[bt], it);
      St.length === 2 ? k(M, A, C) : M.projectionMatrix.copy(A.projectionMatrix), j(X, M, it);
    };
    function j(X, et, gt) {
      gt === null ? X.matrix.copy(et.matrixWorld) : (X.matrix.copy(gt.matrixWorld), X.matrix.invert(), X.matrix.multiply(et.matrixWorld)), X.matrix.decompose(X.position, X.quaternion, X.scale), X.updateMatrixWorld(!0), X.projectionMatrix.copy(et.projectionMatrix), X.projectionMatrixInverse.copy(et.projectionMatrixInverse), X.isPerspectiveCamera && (X.fov = ki * 2 * Math.atan(1 / X.projectionMatrix.elements[5]), X.zoom = 1);
    }
    this.getCamera = function() {
      return M;
    }, this.getFoveation = function() {
      if (!(f === null && p === null))
        return c;
    }, this.setFoveation = function(X) {
      c = X, f !== null && (f.fixedFoveation = X), p !== null && p.fixedFoveation !== void 0 && (p.fixedFoveation = X);
    }, this.hasDepthSensing = function() {
      return x.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return x.getMesh(M);
    };
    let _t = null;
    function Rt(X, et) {
      if (h = et.getViewerPose(l || o), g = et, h !== null) {
        const gt = h.views;
        p !== null && (t.setRenderTargetFramebuffer(T, p.framebuffer), t.setRenderTarget(T));
        let it = !1;
        gt.length !== M.cameras.length && (M.cameras.length = 0, it = !0);
        for (let bt = 0; bt < gt.length; bt++) {
          const Ut = gt[bt];
          let ie = null;
          if (p !== null)
            ie = p.getViewport(Ut);
          else {
            const oe = u.getViewSubImage(f, Ut);
            ie = oe.viewport, bt === 0 && (t.setRenderTargetTextures(
              T,
              oe.colorTexture,
              f.ignoreDepthValues ? void 0 : oe.depthStencilTexture
            ), t.setRenderTarget(T));
          }
          let Ht = _[bt];
          Ht === void 0 && (Ht = new Ie(), Ht.layers.enable(bt), Ht.viewport = new ee(), _[bt] = Ht), Ht.matrix.fromArray(Ut.transform.matrix), Ht.matrix.decompose(Ht.position, Ht.quaternion, Ht.scale), Ht.projectionMatrix.fromArray(Ut.projectionMatrix), Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(), Ht.viewport.set(ie.x, ie.y, ie.width, ie.height), bt === 0 && (M.matrix.copy(Ht.matrix), M.matrix.decompose(M.position, M.quaternion, M.scale)), it === !0 && M.cameras.push(Ht);
        }
        const St = s.enabledFeatures;
        if (St && St.includes("depth-sensing")) {
          const bt = u.getDepthInformation(gt[0]);
          bt && bt.isValid && bt.texture && x.init(t, bt, s.renderState);
        }
      }
      for (let gt = 0; gt < E.length; gt++) {
        const it = y[gt], St = E[gt];
        it !== null && St !== void 0 && St.update(it, et, l || o);
      }
      _t && _t(X, et), et.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: et }), g = null;
    }
    const Xt = new tl();
    Xt.setAnimationLoop(Rt), this.setAnimationLoop = function(X) {
      _t = X;
    }, this.dispose = function() {
    };
  }
}
const Dn = /* @__PURE__ */ new $e(), cg = /* @__PURE__ */ new Ft();
function lg(i, t) {
  function e(m, d) {
    m.matrixAutoUpdate === !0 && m.updateMatrix(), d.value.copy(m.matrix);
  }
  function n(m, d) {
    d.color.getRGB(m.fogColor.value, Fc(i)), d.isFog ? (m.fogNear.value = d.near, m.fogFar.value = d.far) : d.isFogExp2 && (m.fogDensity.value = d.density);
  }
  function s(m, d, T, E, y) {
    d.isMeshBasicMaterial || d.isMeshLambertMaterial ? r(m, d) : d.isMeshToonMaterial ? (r(m, d), u(m, d)) : d.isMeshPhongMaterial ? (r(m, d), h(m, d)) : d.isMeshStandardMaterial ? (r(m, d), f(m, d), d.isMeshPhysicalMaterial && p(m, d, y)) : d.isMeshMatcapMaterial ? (r(m, d), g(m, d)) : d.isMeshDepthMaterial ? r(m, d) : d.isMeshDistanceMaterial ? (r(m, d), x(m, d)) : d.isMeshNormalMaterial ? r(m, d) : d.isLineBasicMaterial ? (o(m, d), d.isLineDashedMaterial && a(m, d)) : d.isPointsMaterial ? c(m, d, T, E) : d.isSpriteMaterial ? l(m, d) : d.isShadowMaterial ? (m.color.value.copy(d.color), m.opacity.value = d.opacity) : d.isShaderMaterial && (d.uniformsNeedUpdate = !1);
  }
  function r(m, d) {
    m.opacity.value = d.opacity, d.color && m.diffuse.value.copy(d.color), d.emissive && m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity), d.map && (m.map.value = d.map, e(d.map, m.mapTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.bumpMap && (m.bumpMap.value = d.bumpMap, e(d.bumpMap, m.bumpMapTransform), m.bumpScale.value = d.bumpScale, d.side === Ae && (m.bumpScale.value *= -1)), d.normalMap && (m.normalMap.value = d.normalMap, e(d.normalMap, m.normalMapTransform), m.normalScale.value.copy(d.normalScale), d.side === Ae && m.normalScale.value.negate()), d.displacementMap && (m.displacementMap.value = d.displacementMap, e(d.displacementMap, m.displacementMapTransform), m.displacementScale.value = d.displacementScale, m.displacementBias.value = d.displacementBias), d.emissiveMap && (m.emissiveMap.value = d.emissiveMap, e(d.emissiveMap, m.emissiveMapTransform)), d.specularMap && (m.specularMap.value = d.specularMap, e(d.specularMap, m.specularMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
    const T = t.get(d), E = T.envMap, y = T.envMapRotation;
    E && (m.envMap.value = E, Dn.copy(y), Dn.x *= -1, Dn.y *= -1, Dn.z *= -1, E.isCubeTexture && E.isRenderTargetTexture === !1 && (Dn.y *= -1, Dn.z *= -1), m.envMapRotation.value.setFromMatrix4(cg.makeRotationFromEuler(Dn)), m.flipEnvMap.value = E.isCubeTexture && E.isRenderTargetTexture === !1 ? -1 : 1, m.reflectivity.value = d.reflectivity, m.ior.value = d.ior, m.refractionRatio.value = d.refractionRatio), d.lightMap && (m.lightMap.value = d.lightMap, m.lightMapIntensity.value = d.lightMapIntensity, e(d.lightMap, m.lightMapTransform)), d.aoMap && (m.aoMap.value = d.aoMap, m.aoMapIntensity.value = d.aoMapIntensity, e(d.aoMap, m.aoMapTransform));
  }
  function o(m, d) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, d.map && (m.map.value = d.map, e(d.map, m.mapTransform));
  }
  function a(m, d) {
    m.dashSize.value = d.dashSize, m.totalSize.value = d.dashSize + d.gapSize, m.scale.value = d.scale;
  }
  function c(m, d, T, E) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.size.value = d.size * T, m.scale.value = E * 0.5, d.map && (m.map.value = d.map, e(d.map, m.uvTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
  }
  function l(m, d) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.rotation.value = d.rotation, d.map && (m.map.value = d.map, e(d.map, m.mapTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
  }
  function h(m, d) {
    m.specular.value.copy(d.specular), m.shininess.value = Math.max(d.shininess, 1e-4);
  }
  function u(m, d) {
    d.gradientMap && (m.gradientMap.value = d.gradientMap);
  }
  function f(m, d) {
    m.metalness.value = d.metalness, d.metalnessMap && (m.metalnessMap.value = d.metalnessMap, e(d.metalnessMap, m.metalnessMapTransform)), m.roughness.value = d.roughness, d.roughnessMap && (m.roughnessMap.value = d.roughnessMap, e(d.roughnessMap, m.roughnessMapTransform)), d.envMap && (m.envMapIntensity.value = d.envMapIntensity);
  }
  function p(m, d, T) {
    m.ior.value = d.ior, d.sheen > 0 && (m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen), m.sheenRoughness.value = d.sheenRoughness, d.sheenColorMap && (m.sheenColorMap.value = d.sheenColorMap, e(d.sheenColorMap, m.sheenColorMapTransform)), d.sheenRoughnessMap && (m.sheenRoughnessMap.value = d.sheenRoughnessMap, e(d.sheenRoughnessMap, m.sheenRoughnessMapTransform))), d.clearcoat > 0 && (m.clearcoat.value = d.clearcoat, m.clearcoatRoughness.value = d.clearcoatRoughness, d.clearcoatMap && (m.clearcoatMap.value = d.clearcoatMap, e(d.clearcoatMap, m.clearcoatMapTransform)), d.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = d.clearcoatRoughnessMap, e(d.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), d.clearcoatNormalMap && (m.clearcoatNormalMap.value = d.clearcoatNormalMap, e(d.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale), d.side === Ae && m.clearcoatNormalScale.value.negate())), d.dispersion > 0 && (m.dispersion.value = d.dispersion), d.iridescence > 0 && (m.iridescence.value = d.iridescence, m.iridescenceIOR.value = d.iridescenceIOR, m.iridescenceThicknessMinimum.value = d.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = d.iridescenceThicknessRange[1], d.iridescenceMap && (m.iridescenceMap.value = d.iridescenceMap, e(d.iridescenceMap, m.iridescenceMapTransform)), d.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = d.iridescenceThicknessMap, e(d.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), d.transmission > 0 && (m.transmission.value = d.transmission, m.transmissionSamplerMap.value = T.texture, m.transmissionSamplerSize.value.set(T.width, T.height), d.transmissionMap && (m.transmissionMap.value = d.transmissionMap, e(d.transmissionMap, m.transmissionMapTransform)), m.thickness.value = d.thickness, d.thicknessMap && (m.thicknessMap.value = d.thicknessMap, e(d.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = d.attenuationDistance, m.attenuationColor.value.copy(d.attenuationColor)), d.anisotropy > 0 && (m.anisotropyVector.value.set(d.anisotropy * Math.cos(d.anisotropyRotation), d.anisotropy * Math.sin(d.anisotropyRotation)), d.anisotropyMap && (m.anisotropyMap.value = d.anisotropyMap, e(d.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = d.specularIntensity, m.specularColor.value.copy(d.specularColor), d.specularColorMap && (m.specularColorMap.value = d.specularColorMap, e(d.specularColorMap, m.specularColorMapTransform)), d.specularIntensityMap && (m.specularIntensityMap.value = d.specularIntensityMap, e(d.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function g(m, d) {
    d.matcap && (m.matcap.value = d.matcap);
  }
  function x(m, d) {
    const T = t.get(d).light;
    m.referencePosition.value.setFromMatrixPosition(T.matrixWorld), m.nearDistance.value = T.shadow.camera.near, m.farDistance.value = T.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: s
  };
}
function hg(i, t, e, n) {
  let s = {}, r = {}, o = [];
  const a = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function c(T, E) {
    const y = E.program;
    n.uniformBlockBinding(T, y);
  }
  function l(T, E) {
    let y = s[T.id];
    y === void 0 && (g(T), y = h(T), s[T.id] = y, T.addEventListener("dispose", m));
    const R = E.program;
    n.updateUBOMapping(T, R);
    const w = t.render.frame;
    r[T.id] !== w && (f(T), r[T.id] = w);
  }
  function h(T) {
    const E = u();
    T.__bindingPointIndex = E;
    const y = i.createBuffer(), R = T.__size, w = T.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, y), i.bufferData(i.UNIFORM_BUFFER, R, w), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, E, y), y;
  }
  function u() {
    for (let T = 0; T < a; T++)
      if (o.indexOf(T) === -1)
        return o.push(T), T;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function f(T) {
    const E = s[T.id], y = T.uniforms, R = T.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, E);
    for (let w = 0, A = y.length; w < A; w++) {
      const C = Array.isArray(y[w]) ? y[w] : [y[w]];
      for (let _ = 0, M = C.length; _ < M; _++) {
        const P = C[_];
        if (p(P, w, _, R) === !0) {
          const F = P.__offset, O = Array.isArray(P.value) ? P.value : [P.value];
          let G = 0;
          for (let q = 0; q < O.length; q++) {
            const V = O[q], Z = x(V);
            typeof V == "number" || typeof V == "boolean" ? (P.__data[0] = V, i.bufferSubData(i.UNIFORM_BUFFER, F + G, P.__data)) : V.isMatrix3 ? (P.__data[0] = V.elements[0], P.__data[1] = V.elements[1], P.__data[2] = V.elements[2], P.__data[3] = 0, P.__data[4] = V.elements[3], P.__data[5] = V.elements[4], P.__data[6] = V.elements[5], P.__data[7] = 0, P.__data[8] = V.elements[6], P.__data[9] = V.elements[7], P.__data[10] = V.elements[8], P.__data[11] = 0) : (V.toArray(P.__data, G), G += Z.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i.bufferSubData(i.UNIFORM_BUFFER, F, P.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function p(T, E, y, R) {
    const w = T.value, A = E + "_" + y;
    if (R[A] === void 0)
      return typeof w == "number" || typeof w == "boolean" ? R[A] = w : R[A] = w.clone(), !0;
    {
      const C = R[A];
      if (typeof w == "number" || typeof w == "boolean") {
        if (C !== w)
          return R[A] = w, !0;
      } else if (C.equals(w) === !1)
        return C.copy(w), !0;
    }
    return !1;
  }
  function g(T) {
    const E = T.uniforms;
    let y = 0;
    const R = 16;
    for (let A = 0, C = E.length; A < C; A++) {
      const _ = Array.isArray(E[A]) ? E[A] : [E[A]];
      for (let M = 0, P = _.length; M < P; M++) {
        const F = _[M], O = Array.isArray(F.value) ? F.value : [F.value];
        for (let G = 0, q = O.length; G < q; G++) {
          const V = O[G], Z = x(V), k = y % R, nt = k % Z.boundary, j = k + nt;
          y += nt, j !== 0 && R - j < Z.storage && (y += R - j), F.__data = new Float32Array(Z.storage / Float32Array.BYTES_PER_ELEMENT), F.__offset = y, y += Z.storage;
        }
      }
    }
    const w = y % R;
    return w > 0 && (y += R - w), T.__size = y, T.__cache = {}, this;
  }
  function x(T) {
    const E = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof T == "number" || typeof T == "boolean" ? (E.boundary = 4, E.storage = 4) : T.isVector2 ? (E.boundary = 8, E.storage = 8) : T.isVector3 || T.isColor ? (E.boundary = 16, E.storage = 12) : T.isVector4 ? (E.boundary = 16, E.storage = 16) : T.isMatrix3 ? (E.boundary = 48, E.storage = 48) : T.isMatrix4 ? (E.boundary = 64, E.storage = 64) : T.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", T), E;
  }
  function m(T) {
    const E = T.target;
    E.removeEventListener("dispose", m);
    const y = o.indexOf(E.__bindingPointIndex);
    o.splice(y, 1), i.deleteBuffer(s[E.id]), delete s[E.id], delete r[E.id];
  }
  function d() {
    for (const T in s)
      i.deleteBuffer(s[T]);
    o = [], s = {}, r = {};
  }
  return {
    bind: c,
    update: l,
    dispose: d
  };
}
class ug {
  constructor(t = {}) {
    const {
      canvas: e = Ch(),
      context: n = null,
      depth: s = !0,
      stencil: r = !1,
      alpha: o = !1,
      antialias: a = !1,
      premultipliedAlpha: c = !0,
      preserveDrawingBuffer: l = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: u = !1,
      reverseDepthBuffer: f = !1
    } = t;
    this.isWebGLRenderer = !0;
    let p;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      p = n.getContextAttributes().alpha;
    } else
      p = o;
    const g = new Uint32Array(4), x = new Int32Array(4);
    let m = null, d = null;
    const T = [], E = [];
    this.domElement = e, this.debug = {
      /**
       * Enables error checking and reporting when shader programs are being compiled
       * @type {boolean}
       */
      checkShaderErrors: !0,
      /**
       * Callback for custom error reporting.
       * @type {?Function}
       */
      onShaderError: null
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = he, this.toneMapping = Tn, this.toneMappingExposure = 1;
    const y = this;
    let R = !1, w = 0, A = 0, C = null, _ = -1, M = null;
    const P = new ee(), F = new ee();
    let O = null;
    const G = new Bt(0);
    let q = 0, V = e.width, Z = e.height, k = 1, nt = null, j = null;
    const _t = new ee(0, 0, V, Z), Rt = new ee(0, 0, V, Z);
    let Xt = !1;
    const X = new No();
    let et = !1, gt = !1;
    this.transmissionResolutionScale = 1;
    const it = new Ft(), St = new Ft(), bt = new I(), Ut = new ee(), ie = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let Ht = !1;
    function oe() {
      return C === null ? k : 1;
    }
    let L = n;
    function Ne(S, U) {
      return e.getContext(S, U);
    }
    try {
      const S = {
        alpha: !0,
        depth: s,
        stencil: r,
        antialias: a,
        premultipliedAlpha: c,
        preserveDrawingBuffer: l,
        powerPreference: h,
        failIfMajorPerformanceCaveat: u
      };
      if ("setAttribute" in e && e.setAttribute("data-engine", `three.js r${So}`), e.addEventListener("webglcontextlost", K, !1), e.addEventListener("webglcontextrestored", lt, !1), e.addEventListener("webglcontextcreationerror", ct, !1), L === null) {
        const U = "webgl2";
        if (L = Ne(U, S), L === null)
          throw Ne(U) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (S) {
      throw console.error("THREE.WebGLRenderer: " + S.message), S;
    }
    let zt, kt, Mt, te, xt, b, v, B, $, J, Y, vt, at, dt, Gt, tt, ft, Tt, wt, pt, Vt, It, Qt, D;
    function rt() {
      zt = new Mp(L), zt.init(), It = new ng(L, zt), kt = new pp(L, zt, t, It), Mt = new tg(L, zt), kt.reverseDepthBuffer && f && Mt.buffers.depth.setReversed(!0), te = new Ep(L), xt = new Vm(), b = new eg(L, zt, Mt, xt, kt, It, te), v = new gp(y), B = new xp(y), $ = new Cu(L), Qt = new dp(L, $), J = new Sp(L, $, te, Qt), Y = new bp(L, J, $, te), wt = new Tp(L, kt, b), tt = new mp(xt), vt = new km(y, v, B, zt, kt, Qt, tt), at = new lg(y, xt), dt = new Gm(), Gt = new Km(zt), Tt = new up(y, v, B, Mt, Y, p, c), ft = new jm(y, Y, kt), D = new hg(L, te, kt, Mt), pt = new fp(L, zt, te), Vt = new yp(L, zt, te), te.programs = vt.programs, y.capabilities = kt, y.extensions = zt, y.properties = xt, y.renderLists = dt, y.shadowMap = ft, y.state = Mt, y.info = te;
    }
    rt();
    const W = new ag(y, L);
    this.xr = W, this.getContext = function() {
      return L;
    }, this.getContextAttributes = function() {
      return L.getContextAttributes();
    }, this.forceContextLoss = function() {
      const S = zt.get("WEBGL_lose_context");
      S && S.loseContext();
    }, this.forceContextRestore = function() {
      const S = zt.get("WEBGL_lose_context");
      S && S.restoreContext();
    }, this.getPixelRatio = function() {
      return k;
    }, this.setPixelRatio = function(S) {
      S !== void 0 && (k = S, this.setSize(V, Z, !1));
    }, this.getSize = function(S) {
      return S.set(V, Z);
    }, this.setSize = function(S, U, z = !0) {
      if (W.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      V = S, Z = U, e.width = Math.floor(S * k), e.height = Math.floor(U * k), z === !0 && (e.style.width = S + "px", e.style.height = U + "px"), this.setViewport(0, 0, S, U);
    }, this.getDrawingBufferSize = function(S) {
      return S.set(V * k, Z * k).floor();
    }, this.setDrawingBufferSize = function(S, U, z) {
      V = S, Z = U, k = z, e.width = Math.floor(S * z), e.height = Math.floor(U * z), this.setViewport(0, 0, S, U);
    }, this.getCurrentViewport = function(S) {
      return S.copy(P);
    }, this.getViewport = function(S) {
      return S.copy(_t);
    }, this.setViewport = function(S, U, z, H) {
      S.isVector4 ? _t.set(S.x, S.y, S.z, S.w) : _t.set(S, U, z, H), Mt.viewport(P.copy(_t).multiplyScalar(k).round());
    }, this.getScissor = function(S) {
      return S.copy(Rt);
    }, this.setScissor = function(S, U, z, H) {
      S.isVector4 ? Rt.set(S.x, S.y, S.z, S.w) : Rt.set(S, U, z, H), Mt.scissor(F.copy(Rt).multiplyScalar(k).round());
    }, this.getScissorTest = function() {
      return Xt;
    }, this.setScissorTest = function(S) {
      Mt.setScissorTest(Xt = S);
    }, this.setOpaqueSort = function(S) {
      nt = S;
    }, this.setTransparentSort = function(S) {
      j = S;
    }, this.getClearColor = function(S) {
      return S.copy(Tt.getClearColor());
    }, this.setClearColor = function() {
      Tt.setClearColor.apply(Tt, arguments);
    }, this.getClearAlpha = function() {
      return Tt.getClearAlpha();
    }, this.setClearAlpha = function() {
      Tt.setClearAlpha.apply(Tt, arguments);
    }, this.clear = function(S = !0, U = !0, z = !0) {
      let H = 0;
      if (S) {
        let N = !1;
        if (C !== null) {
          const Q = C.texture.format;
          N = Q === Ro || Q === Ao || Q === wo;
        }
        if (N) {
          const Q = C.texture.type, ot = Q === pn || Q === kn || Q === zi || Q === vi || Q === To || Q === bo, ht = Tt.getClearColor(), mt = Tt.getClearAlpha(), At = ht.r, Ct = ht.g, yt = ht.b;
          ot ? (g[0] = At, g[1] = Ct, g[2] = yt, g[3] = mt, L.clearBufferuiv(L.COLOR, 0, g)) : (x[0] = At, x[1] = Ct, x[2] = yt, x[3] = mt, L.clearBufferiv(L.COLOR, 0, x));
        } else
          H |= L.COLOR_BUFFER_BIT;
      }
      U && (H |= L.DEPTH_BUFFER_BIT), z && (H |= L.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), L.clear(H);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", K, !1), e.removeEventListener("webglcontextrestored", lt, !1), e.removeEventListener("webglcontextcreationerror", ct, !1), Tt.dispose(), dt.dispose(), Gt.dispose(), xt.dispose(), v.dispose(), B.dispose(), Y.dispose(), Qt.dispose(), D.dispose(), vt.dispose(), W.dispose(), W.removeEventListener("sessionstart", Vo), W.removeEventListener("sessionend", Ho), wn.stop();
    };
    function K(S) {
      S.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), R = !0;
    }
    function lt() {
      console.log("THREE.WebGLRenderer: Context Restored."), R = !1;
      const S = te.autoReset, U = ft.enabled, z = ft.autoUpdate, H = ft.needsUpdate, N = ft.type;
      rt(), te.autoReset = S, ft.enabled = U, ft.autoUpdate = z, ft.needsUpdate = H, ft.type = N;
    }
    function ct(S) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", S.statusMessage);
    }
    function Pt(S) {
      const U = S.target;
      U.removeEventListener("dispose", Pt), se(U);
    }
    function se(S) {
      ve(S), xt.remove(S);
    }
    function ve(S) {
      const U = xt.get(S).programs;
      U !== void 0 && (U.forEach(function(z) {
        vt.releaseProgram(z);
      }), S.isShaderMaterial && vt.releaseShaderCache(S));
    }
    this.renderBufferDirect = function(S, U, z, H, N, Q) {
      U === null && (U = ie);
      const ot = N.isMesh && N.matrixWorld.determinant() < 0, ht = hl(S, U, z, H, N);
      Mt.setMaterial(H, ot);
      let mt = z.index, At = 1;
      if (H.wireframe === !0) {
        if (mt = J.getWireframeAttribute(z), mt === void 0) return;
        At = 2;
      }
      const Ct = z.drawRange, yt = z.attributes.position;
      let Wt = Ct.start * At, $t = (Ct.start + Ct.count) * At;
      Q !== null && (Wt = Math.max(Wt, Q.start * At), $t = Math.min($t, (Q.start + Q.count) * At)), mt !== null ? (Wt = Math.max(Wt, 0), $t = Math.min($t, mt.count)) : yt != null && (Wt = Math.max(Wt, 0), $t = Math.min($t, yt.count));
      const ae = $t - Wt;
      if (ae < 0 || ae === 1 / 0) return;
      Qt.setup(N, H, ht, z, mt);
      let re, Yt = pt;
      if (mt !== null && (re = $.get(mt), Yt = Vt, Yt.setIndex(re)), N.isMesh)
        H.wireframe === !0 ? (Mt.setLineWidth(H.wireframeLinewidth * oe()), Yt.setMode(L.LINES)) : Yt.setMode(L.TRIANGLES);
      else if (N.isLine) {
        let Et = H.linewidth;
        Et === void 0 && (Et = 1), Mt.setLineWidth(Et * oe()), N.isLineSegments ? Yt.setMode(L.LINES) : N.isLineLoop ? Yt.setMode(L.LINE_LOOP) : Yt.setMode(L.LINE_STRIP);
      } else N.isPoints ? Yt.setMode(L.POINTS) : N.isSprite && Yt.setMode(L.TRIANGLES);
      if (N.isBatchedMesh)
        if (N._multiDrawInstances !== null)
          Yt.renderMultiDrawInstances(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount, N._multiDrawInstances);
        else if (zt.get("WEBGL_multi_draw"))
          Yt.renderMultiDraw(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount);
        else {
          const Et = N._multiDrawStarts, ge = N._multiDrawCounts, Kt = N._multiDrawCount, ke = mt ? $.get(mt).bytesPerElement : 1, Gn = xt.get(H).currentProgram.getUniforms();
          for (let Ce = 0; Ce < Kt; Ce++)
            Gn.setValue(L, "_gl_DrawID", Ce), Yt.render(Et[Ce] / ke, ge[Ce]);
        }
      else if (N.isInstancedMesh)
        Yt.renderInstances(Wt, ae, N.count);
      else if (z.isInstancedBufferGeometry) {
        const Et = z._maxInstanceCount !== void 0 ? z._maxInstanceCount : 1 / 0, ge = Math.min(z.instanceCount, Et);
        Yt.renderInstances(Wt, ae, ge);
      } else
        Yt.render(Wt, ae);
    };
    function Zt(S, U, z) {
      S.transparent === !0 && S.side === Xe && S.forceSinglePass === !1 ? (S.side = Ae, S.needsUpdate = !0, qi(S, U, z), S.side = bn, S.needsUpdate = !0, qi(S, U, z), S.side = Xe) : qi(S, U, z);
    }
    this.compile = function(S, U, z = null) {
      z === null && (z = S), d = Gt.get(z), d.init(U), E.push(d), z.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (d.pushLight(N), N.castShadow && d.pushShadow(N));
      }), S !== z && S.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (d.pushLight(N), N.castShadow && d.pushShadow(N));
      }), d.setupLights();
      const H = /* @__PURE__ */ new Set();
      return S.traverse(function(N) {
        if (!(N.isMesh || N.isPoints || N.isLine || N.isSprite))
          return;
        const Q = N.material;
        if (Q)
          if (Array.isArray(Q))
            for (let ot = 0; ot < Q.length; ot++) {
              const ht = Q[ot];
              Zt(ht, z, N), H.add(ht);
            }
          else
            Zt(Q, z, N), H.add(Q);
      }), E.pop(), d = null, H;
    }, this.compileAsync = function(S, U, z = null) {
      const H = this.compile(S, U, z);
      return new Promise((N) => {
        function Q() {
          if (H.forEach(function(ot) {
            xt.get(ot).currentProgram.isReady() && H.delete(ot);
          }), H.size === 0) {
            N(S);
            return;
          }
          setTimeout(Q, 10);
        }
        zt.get("KHR_parallel_shader_compile") !== null ? Q() : setTimeout(Q, 10);
      });
    };
    let ze = null;
    function nn(S) {
      ze && ze(S);
    }
    function Vo() {
      wn.stop();
    }
    function Ho() {
      wn.start();
    }
    const wn = new tl();
    wn.setAnimationLoop(nn), typeof self < "u" && wn.setContext(self), this.setAnimationLoop = function(S) {
      ze = S, W.setAnimationLoop(S), S === null ? wn.stop() : wn.start();
    }, W.addEventListener("sessionstart", Vo), W.addEventListener("sessionend", Ho), this.render = function(S, U) {
      if (U !== void 0 && U.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (R === !0) return;
      if (S.matrixWorldAutoUpdate === !0 && S.updateMatrixWorld(), U.parent === null && U.matrixWorldAutoUpdate === !0 && U.updateMatrixWorld(), W.enabled === !0 && W.isPresenting === !0 && (W.cameraAutoUpdate === !0 && W.updateCamera(U), U = W.getCamera()), S.isScene === !0 && S.onBeforeRender(y, S, U, C), d = Gt.get(S, E.length), d.init(U), E.push(d), St.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), X.setFromProjectionMatrix(St), gt = this.localClippingEnabled, et = tt.init(this.clippingPlanes, gt), m = dt.get(S, T.length), m.init(), T.push(m), W.enabled === !0 && W.isPresenting === !0) {
        const Q = y.xr.getDepthSensingMesh();
        Q !== null && Os(Q, U, -1 / 0, y.sortObjects);
      }
      Os(S, U, 0, y.sortObjects), m.finish(), y.sortObjects === !0 && m.sort(nt, j), Ht = W.enabled === !1 || W.isPresenting === !1 || W.hasDepthSensing() === !1, Ht && Tt.addToRenderList(m, S), this.info.render.frame++, et === !0 && tt.beginShadows();
      const z = d.state.shadowsArray;
      ft.render(z, S, U), et === !0 && tt.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const H = m.opaque, N = m.transmissive;
      if (d.setupLights(), U.isArrayCamera) {
        const Q = U.cameras;
        if (N.length > 0)
          for (let ot = 0, ht = Q.length; ot < ht; ot++) {
            const mt = Q[ot];
            Wo(H, N, S, mt);
          }
        Ht && Tt.render(S);
        for (let ot = 0, ht = Q.length; ot < ht; ot++) {
          const mt = Q[ot];
          Go(m, S, mt, mt.viewport);
        }
      } else
        N.length > 0 && Wo(H, N, S, U), Ht && Tt.render(S), Go(m, S, U);
      C !== null && A === 0 && (b.updateMultisampleRenderTarget(C), b.updateRenderTargetMipmap(C)), S.isScene === !0 && S.onAfterRender(y, S, U), Qt.resetDefaultState(), _ = -1, M = null, E.pop(), E.length > 0 ? (d = E[E.length - 1], et === !0 && tt.setGlobalState(y.clippingPlanes, d.state.camera)) : d = null, T.pop(), T.length > 0 ? m = T[T.length - 1] : m = null;
    };
    function Os(S, U, z, H) {
      if (S.visible === !1) return;
      if (S.layers.test(U.layers)) {
        if (S.isGroup)
          z = S.renderOrder;
        else if (S.isLOD)
          S.autoUpdate === !0 && S.update(U);
        else if (S.isLight)
          d.pushLight(S), S.castShadow && d.pushShadow(S);
        else if (S.isSprite) {
          if (!S.frustumCulled || X.intersectsSprite(S)) {
            H && Ut.setFromMatrixPosition(S.matrixWorld).applyMatrix4(St);
            const ot = Y.update(S), ht = S.material;
            ht.visible && m.push(S, ot, ht, z, Ut.z, null);
          }
        } else if ((S.isMesh || S.isLine || S.isPoints) && (!S.frustumCulled || X.intersectsObject(S))) {
          const ot = Y.update(S), ht = S.material;
          if (H && (S.boundingSphere !== void 0 ? (S.boundingSphere === null && S.computeBoundingSphere(), Ut.copy(S.boundingSphere.center)) : (ot.boundingSphere === null && ot.computeBoundingSphere(), Ut.copy(ot.boundingSphere.center)), Ut.applyMatrix4(S.matrixWorld).applyMatrix4(St)), Array.isArray(ht)) {
            const mt = ot.groups;
            for (let At = 0, Ct = mt.length; At < Ct; At++) {
              const yt = mt[At], Wt = ht[yt.materialIndex];
              Wt && Wt.visible && m.push(S, ot, Wt, z, Ut.z, yt);
            }
          } else ht.visible && m.push(S, ot, ht, z, Ut.z, null);
        }
      }
      const Q = S.children;
      for (let ot = 0, ht = Q.length; ot < ht; ot++)
        Os(Q[ot], U, z, H);
    }
    function Go(S, U, z, H) {
      const N = S.opaque, Q = S.transmissive, ot = S.transparent;
      d.setupLightsView(z), et === !0 && tt.setGlobalState(y.clippingPlanes, z), H && Mt.viewport(P.copy(H)), N.length > 0 && Yi(N, U, z), Q.length > 0 && Yi(Q, U, z), ot.length > 0 && Yi(ot, U, z), Mt.buffers.depth.setTest(!0), Mt.buffers.depth.setMask(!0), Mt.buffers.color.setMask(!0), Mt.setPolygonOffset(!1);
    }
    function Wo(S, U, z, H) {
      if ((z.isScene === !0 ? z.overrideMaterial : null) !== null)
        return;
      d.state.transmissionRenderTarget[H.id] === void 0 && (d.state.transmissionRenderTarget[H.id] = new Vn(1, 1, {
        generateMipmaps: !0,
        type: zt.has("EXT_color_buffer_half_float") || zt.has("EXT_color_buffer_float") ? Hi : pn,
        minFilter: Je,
        samples: 4,
        stencilBuffer: r,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: qt.workingColorSpace
      }));
      const Q = d.state.transmissionRenderTarget[H.id], ot = H.viewport || P;
      Q.setSize(ot.z * y.transmissionResolutionScale, ot.w * y.transmissionResolutionScale);
      const ht = y.getRenderTarget();
      y.setRenderTarget(Q), y.getClearColor(G), q = y.getClearAlpha(), q < 1 && y.setClearColor(16777215, 0.5), y.clear(), Ht && Tt.render(z);
      const mt = y.toneMapping;
      y.toneMapping = Tn;
      const At = H.viewport;
      if (H.viewport !== void 0 && (H.viewport = void 0), d.setupLightsView(H), et === !0 && tt.setGlobalState(y.clippingPlanes, H), Yi(S, z, H), b.updateMultisampleRenderTarget(Q), b.updateRenderTargetMipmap(Q), zt.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Ct = !1;
        for (let yt = 0, Wt = U.length; yt < Wt; yt++) {
          const $t = U[yt], ae = $t.object, re = $t.geometry, Yt = $t.material, Et = $t.group;
          if (Yt.side === Xe && ae.layers.test(H.layers)) {
            const ge = Yt.side;
            Yt.side = Ae, Yt.needsUpdate = !0, Xo(ae, z, H, re, Yt, Et), Yt.side = ge, Yt.needsUpdate = !0, Ct = !0;
          }
        }
        Ct === !0 && (b.updateMultisampleRenderTarget(Q), b.updateRenderTargetMipmap(Q));
      }
      y.setRenderTarget(ht), y.setClearColor(G, q), At !== void 0 && (H.viewport = At), y.toneMapping = mt;
    }
    function Yi(S, U, z) {
      const H = U.isScene === !0 ? U.overrideMaterial : null;
      for (let N = 0, Q = S.length; N < Q; N++) {
        const ot = S[N], ht = ot.object, mt = ot.geometry, At = H === null ? ot.material : H, Ct = ot.group;
        ht.layers.test(z.layers) && Xo(ht, U, z, mt, At, Ct);
      }
    }
    function Xo(S, U, z, H, N, Q) {
      S.onBeforeRender(y, U, z, H, N, Q), S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse, S.matrixWorld), S.normalMatrix.getNormalMatrix(S.modelViewMatrix), N.onBeforeRender(y, U, z, H, S, Q), N.transparent === !0 && N.side === Xe && N.forceSinglePass === !1 ? (N.side = Ae, N.needsUpdate = !0, y.renderBufferDirect(z, U, H, N, S, Q), N.side = bn, N.needsUpdate = !0, y.renderBufferDirect(z, U, H, N, S, Q), N.side = Xe) : y.renderBufferDirect(z, U, H, N, S, Q), S.onAfterRender(y, U, z, H, N, Q);
    }
    function qi(S, U, z) {
      U.isScene !== !0 && (U = ie);
      const H = xt.get(S), N = d.state.lights, Q = d.state.shadowsArray, ot = N.state.version, ht = vt.getParameters(S, N.state, Q, U, z), mt = vt.getProgramCacheKey(ht);
      let At = H.programs;
      H.environment = S.isMeshStandardMaterial ? U.environment : null, H.fog = U.fog, H.envMap = (S.isMeshStandardMaterial ? B : v).get(S.envMap || H.environment), H.envMapRotation = H.environment !== null && S.envMap === null ? U.environmentRotation : S.envMapRotation, At === void 0 && (S.addEventListener("dispose", Pt), At = /* @__PURE__ */ new Map(), H.programs = At);
      let Ct = At.get(mt);
      if (Ct !== void 0) {
        if (H.currentProgram === Ct && H.lightsStateVersion === ot)
          return qo(S, ht), Ct;
      } else
        ht.uniforms = vt.getUniforms(S), S.onBeforeCompile(ht, y), Ct = vt.acquireProgram(ht, mt), At.set(mt, Ct), H.uniforms = ht.uniforms;
      const yt = H.uniforms;
      return (!S.isShaderMaterial && !S.isRawShaderMaterial || S.clipping === !0) && (yt.clippingPlanes = tt.uniform), qo(S, ht), H.needsLights = dl(S), H.lightsStateVersion = ot, H.needsLights && (yt.ambientLightColor.value = N.state.ambient, yt.lightProbe.value = N.state.probe, yt.directionalLights.value = N.state.directional, yt.directionalLightShadows.value = N.state.directionalShadow, yt.spotLights.value = N.state.spot, yt.spotLightShadows.value = N.state.spotShadow, yt.rectAreaLights.value = N.state.rectArea, yt.ltc_1.value = N.state.rectAreaLTC1, yt.ltc_2.value = N.state.rectAreaLTC2, yt.pointLights.value = N.state.point, yt.pointLightShadows.value = N.state.pointShadow, yt.hemisphereLights.value = N.state.hemi, yt.directionalShadowMap.value = N.state.directionalShadowMap, yt.directionalShadowMatrix.value = N.state.directionalShadowMatrix, yt.spotShadowMap.value = N.state.spotShadowMap, yt.spotLightMatrix.value = N.state.spotLightMatrix, yt.spotLightMap.value = N.state.spotLightMap, yt.pointShadowMap.value = N.state.pointShadowMap, yt.pointShadowMatrix.value = N.state.pointShadowMatrix), H.currentProgram = Ct, H.uniformsList = null, Ct;
    }
    function Yo(S) {
      if (S.uniformsList === null) {
        const U = S.currentProgram.getUniforms();
        S.uniformsList = Rs.seqWithValue(U.seq, S.uniforms);
      }
      return S.uniformsList;
    }
    function qo(S, U) {
      const z = xt.get(S);
      z.outputColorSpace = U.outputColorSpace, z.batching = U.batching, z.batchingColor = U.batchingColor, z.instancing = U.instancing, z.instancingColor = U.instancingColor, z.instancingMorph = U.instancingMorph, z.skinning = U.skinning, z.morphTargets = U.morphTargets, z.morphNormals = U.morphNormals, z.morphColors = U.morphColors, z.morphTargetsCount = U.morphTargetsCount, z.numClippingPlanes = U.numClippingPlanes, z.numIntersection = U.numClipIntersection, z.vertexAlphas = U.vertexAlphas, z.vertexTangents = U.vertexTangents, z.toneMapping = U.toneMapping;
    }
    function hl(S, U, z, H, N) {
      U.isScene !== !0 && (U = ie), b.resetTextureUnits();
      const Q = U.fog, ot = H.isMeshStandardMaterial ? U.environment : null, ht = C === null ? y.outputColorSpace : C.isXRRenderTarget === !0 ? C.texture.colorSpace : Mi, mt = (H.isMeshStandardMaterial ? B : v).get(H.envMap || ot), At = H.vertexColors === !0 && !!z.attributes.color && z.attributes.color.itemSize === 4, Ct = !!z.attributes.tangent && (!!H.normalMap || H.anisotropy > 0), yt = !!z.morphAttributes.position, Wt = !!z.morphAttributes.normal, $t = !!z.morphAttributes.color;
      let ae = Tn;
      H.toneMapped && (C === null || C.isXRRenderTarget === !0) && (ae = y.toneMapping);
      const re = z.morphAttributes.position || z.morphAttributes.normal || z.morphAttributes.color, Yt = re !== void 0 ? re.length : 0, Et = xt.get(H), ge = d.state.lights;
      if (et === !0 && (gt === !0 || S !== M)) {
        const Te = S === M && H.id === _;
        tt.setState(H, S, Te);
      }
      let Kt = !1;
      H.version === Et.__version ? (Et.needsLights && Et.lightsStateVersion !== ge.state.version || Et.outputColorSpace !== ht || N.isBatchedMesh && Et.batching === !1 || !N.isBatchedMesh && Et.batching === !0 || N.isBatchedMesh && Et.batchingColor === !0 && N.colorTexture === null || N.isBatchedMesh && Et.batchingColor === !1 && N.colorTexture !== null || N.isInstancedMesh && Et.instancing === !1 || !N.isInstancedMesh && Et.instancing === !0 || N.isSkinnedMesh && Et.skinning === !1 || !N.isSkinnedMesh && Et.skinning === !0 || N.isInstancedMesh && Et.instancingColor === !0 && N.instanceColor === null || N.isInstancedMesh && Et.instancingColor === !1 && N.instanceColor !== null || N.isInstancedMesh && Et.instancingMorph === !0 && N.morphTexture === null || N.isInstancedMesh && Et.instancingMorph === !1 && N.morphTexture !== null || Et.envMap !== mt || H.fog === !0 && Et.fog !== Q || Et.numClippingPlanes !== void 0 && (Et.numClippingPlanes !== tt.numPlanes || Et.numIntersection !== tt.numIntersection) || Et.vertexAlphas !== At || Et.vertexTangents !== Ct || Et.morphTargets !== yt || Et.morphNormals !== Wt || Et.morphColors !== $t || Et.toneMapping !== ae || Et.morphTargetsCount !== Yt) && (Kt = !0) : (Kt = !0, Et.__version = H.version);
      let ke = Et.currentProgram;
      Kt === !0 && (ke = qi(H, U, N));
      let Gn = !1, Ce = !1, wi = !1;
      const ne = ke.getUniforms(), Fe = Et.uniforms;
      if (Mt.useProgram(ke.program) && (Gn = !0, Ce = !0, wi = !0), H.id !== _ && (_ = H.id, Ce = !0), Gn || M !== S) {
        Mt.buffers.depth.getReversed() ? (it.copy(S.projectionMatrix), Lh(it), Ih(it), ne.setValue(L, "projectionMatrix", it)) : ne.setValue(L, "projectionMatrix", S.projectionMatrix), ne.setValue(L, "viewMatrix", S.matrixWorldInverse);
        const Re = ne.map.cameraPosition;
        Re !== void 0 && Re.setValue(L, bt.setFromMatrixPosition(S.matrixWorld)), kt.logarithmicDepthBuffer && ne.setValue(
          L,
          "logDepthBufFC",
          2 / (Math.log(S.far + 1) / Math.LN2)
        ), (H.isMeshPhongMaterial || H.isMeshToonMaterial || H.isMeshLambertMaterial || H.isMeshBasicMaterial || H.isMeshStandardMaterial || H.isShaderMaterial) && ne.setValue(L, "isOrthographic", S.isOrthographicCamera === !0), M !== S && (M = S, Ce = !0, wi = !0);
      }
      if (N.isSkinnedMesh) {
        ne.setOptional(L, N, "bindMatrix"), ne.setOptional(L, N, "bindMatrixInverse");
        const Te = N.skeleton;
        Te && (Te.boneTexture === null && Te.computeBoneTexture(), ne.setValue(L, "boneTexture", Te.boneTexture, b));
      }
      N.isBatchedMesh && (ne.setOptional(L, N, "batchingTexture"), ne.setValue(L, "batchingTexture", N._matricesTexture, b), ne.setOptional(L, N, "batchingIdTexture"), ne.setValue(L, "batchingIdTexture", N._indirectTexture, b), ne.setOptional(L, N, "batchingColorTexture"), N._colorsTexture !== null && ne.setValue(L, "batchingColorTexture", N._colorsTexture, b));
      const Oe = z.morphAttributes;
      if ((Oe.position !== void 0 || Oe.normal !== void 0 || Oe.color !== void 0) && wt.update(N, z, ke), (Ce || Et.receiveShadow !== N.receiveShadow) && (Et.receiveShadow = N.receiveShadow, ne.setValue(L, "receiveShadow", N.receiveShadow)), H.isMeshGouraudMaterial && H.envMap !== null && (Fe.envMap.value = mt, Fe.flipEnvMap.value = mt.isCubeTexture && mt.isRenderTargetTexture === !1 ? -1 : 1), H.isMeshStandardMaterial && H.envMap === null && U.environment !== null && (Fe.envMapIntensity.value = U.environmentIntensity), Ce && (ne.setValue(L, "toneMappingExposure", y.toneMappingExposure), Et.needsLights && ul(Fe, wi), Q && H.fog === !0 && at.refreshFogUniforms(Fe, Q), at.refreshMaterialUniforms(Fe, H, k, Z, d.state.transmissionRenderTarget[S.id]), Rs.upload(L, Yo(Et), Fe, b)), H.isShaderMaterial && H.uniformsNeedUpdate === !0 && (Rs.upload(L, Yo(Et), Fe, b), H.uniformsNeedUpdate = !1), H.isSpriteMaterial && ne.setValue(L, "center", N.center), ne.setValue(L, "modelViewMatrix", N.modelViewMatrix), ne.setValue(L, "normalMatrix", N.normalMatrix), ne.setValue(L, "modelMatrix", N.matrixWorld), H.isShaderMaterial || H.isRawShaderMaterial) {
        const Te = H.uniformsGroups;
        for (let Re = 0, Bs = Te.length; Re < Bs; Re++) {
          const An = Te[Re];
          D.update(An, ke), D.bind(An, ke);
        }
      }
      return ke;
    }
    function ul(S, U) {
      S.ambientLightColor.needsUpdate = U, S.lightProbe.needsUpdate = U, S.directionalLights.needsUpdate = U, S.directionalLightShadows.needsUpdate = U, S.pointLights.needsUpdate = U, S.pointLightShadows.needsUpdate = U, S.spotLights.needsUpdate = U, S.spotLightShadows.needsUpdate = U, S.rectAreaLights.needsUpdate = U, S.hemisphereLights.needsUpdate = U;
    }
    function dl(S) {
      return S.isMeshLambertMaterial || S.isMeshToonMaterial || S.isMeshPhongMaterial || S.isMeshStandardMaterial || S.isShadowMaterial || S.isShaderMaterial && S.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return w;
    }, this.getActiveMipmapLevel = function() {
      return A;
    }, this.getRenderTarget = function() {
      return C;
    }, this.setRenderTargetTextures = function(S, U, z) {
      xt.get(S.texture).__webglTexture = U, xt.get(S.depthTexture).__webglTexture = z;
      const H = xt.get(S);
      H.__hasExternalTextures = !0, H.__autoAllocateDepthBuffer = z === void 0, H.__autoAllocateDepthBuffer || zt.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), H.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(S, U) {
      const z = xt.get(S);
      z.__webglFramebuffer = U, z.__useDefaultFramebuffer = U === void 0;
    };
    const fl = L.createFramebuffer();
    this.setRenderTarget = function(S, U = 0, z = 0) {
      C = S, w = U, A = z;
      let H = !0, N = null, Q = !1, ot = !1;
      if (S) {
        const mt = xt.get(S);
        if (mt.__useDefaultFramebuffer !== void 0)
          Mt.bindFramebuffer(L.FRAMEBUFFER, null), H = !1;
        else if (mt.__webglFramebuffer === void 0)
          b.setupRenderTarget(S);
        else if (mt.__hasExternalTextures)
          b.rebindTextures(S, xt.get(S.texture).__webglTexture, xt.get(S.depthTexture).__webglTexture);
        else if (S.depthBuffer) {
          const yt = S.depthTexture;
          if (mt.__boundDepthTexture !== yt) {
            if (yt !== null && xt.has(yt) && (S.width !== yt.image.width || S.height !== yt.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            b.setupDepthRenderbuffer(S);
          }
        }
        const At = S.texture;
        (At.isData3DTexture || At.isDataArrayTexture || At.isCompressedArrayTexture) && (ot = !0);
        const Ct = xt.get(S).__webglFramebuffer;
        S.isWebGLCubeRenderTarget ? (Array.isArray(Ct[U]) ? N = Ct[U][z] : N = Ct[U], Q = !0) : S.samples > 0 && b.useMultisampledRTT(S) === !1 ? N = xt.get(S).__webglMultisampledFramebuffer : Array.isArray(Ct) ? N = Ct[z] : N = Ct, P.copy(S.viewport), F.copy(S.scissor), O = S.scissorTest;
      } else
        P.copy(_t).multiplyScalar(k).floor(), F.copy(Rt).multiplyScalar(k).floor(), O = Xt;
      if (z !== 0 && (N = fl), Mt.bindFramebuffer(L.FRAMEBUFFER, N) && H && Mt.drawBuffers(S, N), Mt.viewport(P), Mt.scissor(F), Mt.setScissorTest(O), Q) {
        const mt = xt.get(S.texture);
        L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_CUBE_MAP_POSITIVE_X + U, mt.__webglTexture, z);
      } else if (ot) {
        const mt = xt.get(S.texture), At = U;
        L.framebufferTextureLayer(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, mt.__webglTexture, z, At);
      } else if (S !== null && z !== 0) {
        const mt = xt.get(S.texture);
        L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, mt.__webglTexture, z);
      }
      _ = -1;
    }, this.readRenderTargetPixels = function(S, U, z, H, N, Q, ot) {
      if (!(S && S.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let ht = xt.get(S).__webglFramebuffer;
      if (S.isWebGLCubeRenderTarget && ot !== void 0 && (ht = ht[ot]), ht) {
        Mt.bindFramebuffer(L.FRAMEBUFFER, ht);
        try {
          const mt = S.texture, At = mt.format, Ct = mt.type;
          if (!kt.textureFormatReadable(At)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!kt.textureTypeReadable(Ct)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          U >= 0 && U <= S.width - H && z >= 0 && z <= S.height - N && L.readPixels(U, z, H, N, It.convert(At), It.convert(Ct), Q);
        } finally {
          const mt = C !== null ? xt.get(C).__webglFramebuffer : null;
          Mt.bindFramebuffer(L.FRAMEBUFFER, mt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(S, U, z, H, N, Q, ot) {
      if (!(S && S.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let ht = xt.get(S).__webglFramebuffer;
      if (S.isWebGLCubeRenderTarget && ot !== void 0 && (ht = ht[ot]), ht) {
        const mt = S.texture, At = mt.format, Ct = mt.type;
        if (!kt.textureFormatReadable(At))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!kt.textureTypeReadable(Ct))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (U >= 0 && U <= S.width - H && z >= 0 && z <= S.height - N) {
          Mt.bindFramebuffer(L.FRAMEBUFFER, ht);
          const yt = L.createBuffer();
          L.bindBuffer(L.PIXEL_PACK_BUFFER, yt), L.bufferData(L.PIXEL_PACK_BUFFER, Q.byteLength, L.STREAM_READ), L.readPixels(U, z, H, N, It.convert(At), It.convert(Ct), 0);
          const Wt = C !== null ? xt.get(C).__webglFramebuffer : null;
          Mt.bindFramebuffer(L.FRAMEBUFFER, Wt);
          const $t = L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return L.flush(), await Ph(L, $t, 4), L.bindBuffer(L.PIXEL_PACK_BUFFER, yt), L.getBufferSubData(L.PIXEL_PACK_BUFFER, 0, Q), L.deleteBuffer(yt), L.deleteSync($t), Q;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(S, U = null, z = 0) {
      S.isTexture !== !0 && (hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."), U = arguments[0] || null, S = arguments[1]);
      const H = Math.pow(2, -z), N = Math.floor(S.image.width * H), Q = Math.floor(S.image.height * H), ot = U !== null ? U.x : 0, ht = U !== null ? U.y : 0;
      b.setTexture2D(S, 0), L.copyTexSubImage2D(L.TEXTURE_2D, z, 0, 0, ot, ht, N, Q), Mt.unbindTexture();
    };
    const pl = L.createFramebuffer(), ml = L.createFramebuffer();
    this.copyTextureToTexture = function(S, U, z = null, H = null, N = 0, Q = null) {
      S.isTexture !== !0 && (hi("WebGLRenderer: copyTextureToTexture function signature has changed."), H = arguments[0] || null, S = arguments[1], U = arguments[2], Q = arguments[3] || 0, z = null), Q === null && (N !== 0 ? (hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), Q = N, N = 0) : Q = 0);
      let ot, ht, mt, At, Ct, yt, Wt, $t, ae;
      const re = S.isCompressedTexture ? S.mipmaps[Q] : S.image;
      if (z !== null)
        ot = z.max.x - z.min.x, ht = z.max.y - z.min.y, mt = z.isBox3 ? z.max.z - z.min.z : 1, At = z.min.x, Ct = z.min.y, yt = z.isBox3 ? z.min.z : 0;
      else {
        const Oe = Math.pow(2, -N);
        ot = Math.floor(re.width * Oe), ht = Math.floor(re.height * Oe), S.isDataArrayTexture ? mt = re.depth : S.isData3DTexture ? mt = Math.floor(re.depth * Oe) : mt = 1, At = 0, Ct = 0, yt = 0;
      }
      H !== null ? (Wt = H.x, $t = H.y, ae = H.z) : (Wt = 0, $t = 0, ae = 0);
      const Yt = It.convert(U.format), Et = It.convert(U.type);
      let ge;
      U.isData3DTexture ? (b.setTexture3D(U, 0), ge = L.TEXTURE_3D) : U.isDataArrayTexture || U.isCompressedArrayTexture ? (b.setTexture2DArray(U, 0), ge = L.TEXTURE_2D_ARRAY) : (b.setTexture2D(U, 0), ge = L.TEXTURE_2D), L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL, U.flipY), L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha), L.pixelStorei(L.UNPACK_ALIGNMENT, U.unpackAlignment);
      const Kt = L.getParameter(L.UNPACK_ROW_LENGTH), ke = L.getParameter(L.UNPACK_IMAGE_HEIGHT), Gn = L.getParameter(L.UNPACK_SKIP_PIXELS), Ce = L.getParameter(L.UNPACK_SKIP_ROWS), wi = L.getParameter(L.UNPACK_SKIP_IMAGES);
      L.pixelStorei(L.UNPACK_ROW_LENGTH, re.width), L.pixelStorei(L.UNPACK_IMAGE_HEIGHT, re.height), L.pixelStorei(L.UNPACK_SKIP_PIXELS, At), L.pixelStorei(L.UNPACK_SKIP_ROWS, Ct), L.pixelStorei(L.UNPACK_SKIP_IMAGES, yt);
      const ne = S.isDataArrayTexture || S.isData3DTexture, Fe = U.isDataArrayTexture || U.isData3DTexture;
      if (S.isDepthTexture) {
        const Oe = xt.get(S), Te = xt.get(U), Re = xt.get(Oe.__renderTarget), Bs = xt.get(Te.__renderTarget);
        Mt.bindFramebuffer(L.READ_FRAMEBUFFER, Re.__webglFramebuffer), Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER, Bs.__webglFramebuffer);
        for (let An = 0; An < mt; An++)
          ne && (L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, xt.get(S).__webglTexture, N, yt + An), L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, xt.get(U).__webglTexture, Q, ae + An)), L.blitFramebuffer(At, Ct, ot, ht, Wt, $t, ot, ht, L.DEPTH_BUFFER_BIT, L.NEAREST);
        Mt.bindFramebuffer(L.READ_FRAMEBUFFER, null), Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
      } else if (N !== 0 || S.isRenderTargetTexture || xt.has(S)) {
        const Oe = xt.get(S), Te = xt.get(U);
        Mt.bindFramebuffer(L.READ_FRAMEBUFFER, pl), Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER, ml);
        for (let Re = 0; Re < mt; Re++)
          ne ? L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, Oe.__webglTexture, N, yt + Re) : L.framebufferTexture2D(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, Oe.__webglTexture, N), Fe ? L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, Te.__webglTexture, Q, ae + Re) : L.framebufferTexture2D(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, Te.__webglTexture, Q), N !== 0 ? L.blitFramebuffer(At, Ct, ot, ht, Wt, $t, ot, ht, L.COLOR_BUFFER_BIT, L.NEAREST) : Fe ? L.copyTexSubImage3D(ge, Q, Wt, $t, ae + Re, At, Ct, ot, ht) : L.copyTexSubImage2D(ge, Q, Wt, $t, At, Ct, ot, ht);
        Mt.bindFramebuffer(L.READ_FRAMEBUFFER, null), Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
      } else
        Fe ? S.isDataTexture || S.isData3DTexture ? L.texSubImage3D(ge, Q, Wt, $t, ae, ot, ht, mt, Yt, Et, re.data) : U.isCompressedArrayTexture ? L.compressedTexSubImage3D(ge, Q, Wt, $t, ae, ot, ht, mt, Yt, re.data) : L.texSubImage3D(ge, Q, Wt, $t, ae, ot, ht, mt, Yt, Et, re) : S.isDataTexture ? L.texSubImage2D(L.TEXTURE_2D, Q, Wt, $t, ot, ht, Yt, Et, re.data) : S.isCompressedTexture ? L.compressedTexSubImage2D(L.TEXTURE_2D, Q, Wt, $t, re.width, re.height, Yt, re.data) : L.texSubImage2D(L.TEXTURE_2D, Q, Wt, $t, ot, ht, Yt, Et, re);
      L.pixelStorei(L.UNPACK_ROW_LENGTH, Kt), L.pixelStorei(L.UNPACK_IMAGE_HEIGHT, ke), L.pixelStorei(L.UNPACK_SKIP_PIXELS, Gn), L.pixelStorei(L.UNPACK_SKIP_ROWS, Ce), L.pixelStorei(L.UNPACK_SKIP_IMAGES, wi), Q === 0 && U.generateMipmaps && L.generateMipmap(ge), Mt.unbindTexture();
    }, this.copyTextureToTexture3D = function(S, U, z = null, H = null, N = 0) {
      return S.isTexture !== !0 && (hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."), z = arguments[0] || null, H = arguments[1] || null, S = arguments[2], U = arguments[3], N = arguments[4] || 0), hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(S, U, z, H, N);
    }, this.initRenderTarget = function(S) {
      xt.get(S).__webglFramebuffer === void 0 && b.setupRenderTarget(S);
    }, this.initTexture = function(S) {
      S.isCubeTexture ? b.setTextureCube(S, 0) : S.isData3DTexture ? b.setTexture3D(S, 0) : S.isDataArrayTexture || S.isCompressedArrayTexture ? b.setTexture2DArray(S, 0) : b.setTexture2D(S, 0), Mt.unbindTexture();
    }, this.resetState = function() {
      w = 0, A = 0, C = null, Mt.reset(), Qt.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return un;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    const e = this.getContext();
    e.drawingBufferColorspace = qt._getDrawingBufferColorSpace(t), e.unpackColorSpace = qt._getUnpackColorSpace();
  }
}
class dg {
  size;
  pixels;
  shelfY = 0;
  shelfHeight = 0;
  cursorX = 0;
  /** Padding around each block so bilinear filtering cannot sample a neighbour. */
  padding = 1;
  constructor(t = 2048) {
    this.size = t, this.pixels = new Uint8Array(t * t * 4);
  }
  /**
   * Reserves a `width` x `height` block. Returns its top-left corner, or null
   * when the atlas is full.
   */
  allocate(t, e) {
    const n = t + this.padding * 2, s = e + this.padding * 2;
    if (n > this.size || (this.cursorX + n > this.size && (this.shelfY += this.shelfHeight, this.shelfHeight = 0, this.cursorX = 0), this.shelfY + s > this.size)) return null;
    const r = this.cursorX + this.padding, o = this.shelfY + this.padding;
    return this.cursorX += n, s > this.shelfHeight && (this.shelfHeight = s), { x: r, y: o };
  }
  /**
   * Writes a block of RGB light samples, and bleeds the border outwards into
   * the padding so filtering at the edges stays clean.
   */
  write(t, e, n, s, r, o) {
    for (let a = -1; a <= s; a++) {
      const c = Math.min(Math.max(a, 0), s - 1);
      for (let l = -1; l <= n; l++) {
        const h = Math.min(Math.max(l, 0), n - 1), u = o + (c * n + h) * 3, f = ((e + a) * this.size + (t + l)) * 4;
        f < 0 || f + 3 >= this.pixels.length || (this.pixels[f] = r[u] ?? 255, this.pixels[f + 1] = r[u + 1] ?? 255, this.pixels[f + 2] = r[u + 2] ?? 255, this.pixels[f + 3] = 255);
      }
    }
  }
  /** Fills a block with flat white, for faces the compiler left unlit. */
  writeWhite(t, e, n, s) {
    for (let r = -1; r <= s; r++)
      for (let o = -1; o <= n; o++) {
        const a = ((e + r) * this.size + (t + o)) * 4;
        a < 0 || a + 3 >= this.pixels.length || (this.pixels[a] = 255, this.pixels[a + 1] = 255, this.pixels[a + 2] = 255, this.pixels[a + 3] = 255);
      }
  }
}
function fg(i, t, e) {
  return [i, e, -t];
}
function rc(i, t, e) {
  return [i, -e, t];
}
function rl(i, t, e, n = new I()) {
  return n.set(i, e, -t);
}
const pg = 28, ci = 16, mg = /* @__PURE__ */ new Set([
  "aaatrigger",
  "clip",
  "clipbevel",
  "origin",
  "skip",
  "hint",
  "null",
  "bevel",
  "nodraw",
  "trigger",
  "contentwater",
  "contentempty",
  "black_hidden"
]), gg = (i) => i.toLowerCase().startsWith("sky"), _g = 215, vg = 0.45, xg = 1.15, br = (i) => Math.min(Math.max(i / _g, vg), xg), Mg = (
  /* glsl */
  `
  attribute vec2 lightmapUv;
  varying vec2 vUv;
  varying vec2 vLightmapUv;
  void main() {
    vUv = uv;
    vLightmapUv = lightmapUv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
), Sg = (
  /* glsl */
  `
  uniform sampler2D diffuseMap;
  uniform sampler2D lightmap;
  uniform float overbright;
  uniform float brightness;
  uniform bool masked;
  varying vec2 vUv;
  varying vec2 vLightmapUv;
  void main() {
    vec4 albedo = texture2D(diffuseMap, vUv);
    if (masked && albedo.a < 0.5) discard;
    // A small ambient floor so fully black lightmap shadows stay readable
    // instead of going pitch black (the baked darks in most CS maps).
    vec3 light = texture2D(lightmap, vLightmapUv).rgb * overbright + 0.11;
    gl_FragColor = vec4(albedo.rgb * light * brightness, 1.0);
  }
`
);
function yg(i) {
  const t = new dg(2048), e = new Vi(t.pixels, t.size, t.size, Se);
  e.minFilter = pe, e.magFilter = pe, e.generateMipmaps = !1, e.colorSpace = he;
  const n = /* @__PURE__ */ new Map(), s = [], r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const m of i.entities) {
    const d = m.model;
    if (!d || !d.startsWith("*")) continue;
    const T = Number.parseInt(d.slice(1), 10);
    if (!Number.isFinite(T)) continue;
    const E = m.origin?.split(/\s+/).map(Number);
    E && E.length === 3 && E.every(Number.isFinite) && o.set(T, E);
  }
  let a = 0;
  for (let m = 0; m < i.models.length; m++) {
    const d = i.models[m], T = o.get(m) ?? [0, 0, 0];
    for (let E = 0; E < d.faceCount; E++) {
      const y = i.faces[d.firstFace + E];
      if (!y) continue;
      const R = i.texInfo[y.texInfo];
      if (!R) continue;
      const w = i.textures[R.textureIndex];
      if (!w) continue;
      const A = w.name.toLowerCase();
      if (mg.has(A) || gg(A) || !w.pixels || w.width === 0) continue;
      const C = [];
      for (let j = 0; j < y.edgeCount; j++) {
        const _t = i.surfEdges[y.firstEdge + j], Rt = Math.abs(_t) * 2, X = (_t >= 0 ? i.edges[Rt] : i.edges[Rt + 1]) * 3;
        C.push([
          i.vertices[X] + T[0],
          i.vertices[X + 1] + T[1],
          i.vertices[X + 2] + T[2]
        ]);
      }
      if (C.length < 3) continue;
      const _ = [], M = [];
      for (const j of C)
        _.push(j[0] * R.s[0] + j[1] * R.s[1] + j[2] * R.s[2] + R.sShift), M.push(j[0] * R.t[0] + j[1] * R.t[1] + j[2] * R.t[2] + R.tShift);
      const P = Math.floor(Math.min(..._) / ci), F = Math.ceil(Math.max(..._) / ci), O = Math.floor(Math.min(...M) / ci), G = Math.ceil(Math.max(...M) / ci), q = F - P + 1, V = G - O + 1;
      let Z = null;
      q > 0 && V > 0 && q <= 64 && V <= 64 && (Z = t.allocate(q, V)), Z ? y.lightmapOffset >= 0 && y.styles[0] !== 255 && y.lightmapOffset + q * V * 3 <= i.lighting.length ? t.write(Z.x, Z.y, q, V, i.lighting, y.lightmapOffset) : t.writeWhite(Z.x, Z.y, q, V) : a++;
      let k = r.get(R.textureIndex);
      k || (k = { positions: [], uvs: [], lightmapUvs: [], indices: [] }, r.set(R.textureIndex, k));
      const nt = k.positions.length / 3;
      for (let j = 0; j < C.length; j++) {
        const [_t, Rt, Xt] = fg(C[j][0], C[j][1], C[j][2]);
        if (k.positions.push(_t, Rt, Xt), k.uvs.push(_[j] / w.width, M[j] / w.height), Z) {
          const X = _[j] / ci - P + 0.5, et = M[j] / ci - O + 0.5;
          k.lightmapUvs.push((Z.x + X) / t.size, (Z.y + et) / t.size);
        } else
          k.lightmapUvs.push(0.5 / t.size, 0.5 / t.size);
      }
      for (let j = 1; j < C.length - 1; j++)
        k.indices.push(nt, nt + j, nt + j + 1);
    }
  }
  e.needsUpdate = !0;
  const c = new dn();
  c.name = "map";
  const l = new Hn();
  for (const [m, d] of r) {
    if (d.indices.length === 0) continue;
    const T = i.textures[m];
    let E = n.get(m);
    E || (E = new Vi(T.pixels, T.width, T.height, Se), E.wrapS = zn, E.wrapT = zn, E.minFilter = Je, E.magFilter = pe, E.generateMipmaps = !0, E.anisotropy = 4, E.colorSpace = he, E.needsUpdate = !0, n.set(m, E));
    const y = new Ke();
    y.setAttribute("position", new _e(d.positions, 3)), y.setAttribute("uv", new _e(d.uvs, 2)), y.setAttribute("lightmapUv", new _e(d.lightmapUvs, 2)), y.setIndex(d.indices), y.computeBoundingSphere(), y.computeBoundingBox(), y.boundingBox && l.union(y.boundingBox);
    const R = new mn({
      uniforms: {
        diffuseMap: { value: E },
        lightmap: { value: e },
        overbright: { value: 2.35 },
        brightness: { value: 1 },
        masked: { value: T.name.startsWith("{") }
      },
      vertexShader: Mg,
      fragmentShader: Sg,
      // Quake winds a front face clockwise; OpenGL calls that a back face.
      // Measured on de_inferno, 9342 of 9347 faces are wound opposite their
      // outward normal, so single-sided rendering makes it a coin-flip whether
      // a surface you are looking at survives culling — and any that loses is
      // a hole in the map. Drawing both sides costs some overdraw on a mesh of
      // barely 13k triangles and guarantees the map matches the game.
      side: Xe
    });
    s.push(R);
    const w = new ye(y, R);
    w.name = T.name, w.frustumCulled = !0, c.add(w);
  }
  a > 0 && console.warn(`${a} faces exceeded the lightmap atlas and fell back to flat lighting`);
  const h = new Au();
  h.far = 512;
  const u = new I(0, -1, 0), f = new I(), p = new I(), g = new De();
  return {
    root: c,
    bounds: l,
    sampleLight: (m, d) => {
      f.copy(m).y += 24, h.set(f, u);
      const T = h.intersectObject(c, !0)[0];
      if (!T || !T.face || !(T.object instanceof ye)) return null;
      const E = T.object.geometry.getAttribute("lightmapUv"), y = T.object.geometry.getAttribute("position");
      if (!E || !y) return null;
      const { a: R, b: w, c: A } = T.face;
      if (g.set(
        new I().fromBufferAttribute(y, R),
        new I().fromBufferAttribute(y, w),
        new I().fromBufferAttribute(y, A)
      ), !g.getBarycoord(T.object.worldToLocal(T.point.clone()), p)) return null;
      const C = E.getX(R) * p.x + E.getX(w) * p.y + E.getX(A) * p.z, _ = E.getY(R) * p.x + E.getY(w) * p.y + E.getY(A) * p.z, M = Math.min(Math.max(Math.round(C * t.size), 0), t.size - 1), F = (Math.min(Math.max(Math.round(_ * t.size), 0), t.size - 1) * t.size + M) * 4;
      return d.setRGB(
        br(t.pixels[F]),
        br(t.pixels[F + 1]),
        br(t.pixels[F + 2])
      ), d;
    },
    setBrightness(m) {
      for (const d of s) d.uniforms.brightness.value = m;
    },
    dispose() {
      c.traverse((m) => {
        m instanceof ye && m.geometry.dispose();
      });
      for (const m of s) m.dispose();
      for (const m of n.values()) m.dispose();
      e.dispose();
    }
  };
}
const Eg = "{";
function Tg(i, t) {
  const e = new le(i, t), n = e.strFixed(16), s = e.u32(), r = e.u32(), o = [e.u32(), e.u32(), e.u32(), e.u32()];
  if (o[0] === 0 || s === 0 || r === 0)
    return { name: n, width: s, height: r, pixels: null };
  const a = t + o[0], c = s * r * 85 >> 6, l = t + o[0] + c + 2, h = n.startsWith(Eg), u = new Uint8Array(s * r * 4);
  for (let f = 0; f < s * r; f++) {
    const p = i[a + f], g = l + p * 3, x = f * 4;
    if (h && p === 255) {
      u[x] = 0, u[x + 1] = 0, u[x + 2] = 0, u[x + 3] = 0;
      continue;
    }
    u[x] = i[g], u[x + 1] = i[g + 1], u[x + 2] = i[g + 2], u[x + 3] = 255;
  }
  return { name: n, width: s, height: r, pixels: u };
}
const bg = 0, wg = 2, Ag = 3, Rg = 6, Cg = 7, Pg = 8, Lg = 12, Ig = 13, Dg = 14, Ug = 15;
function Ng(i) {
  const t = new le(i), e = t.i32();
  if (e !== 30)
    throw new Error(`Unsupported BSP version ${e} (expected 30, GoldSrc)`);
  const n = [];
  for (let E = 0; E < Ug; E++)
    n.push({ offset: t.i32(), length: t.i32() });
  const s = (E) => {
    const { offset: y, length: R } = n[E];
    return i.subarray(y, y + R);
  }, r = s(Ag), o = new Float32Array(r.length / 4);
  new Uint8Array(o.buffer).set(r);
  const a = s(Lg), c = new Uint16Array(a.length / 2);
  new Uint8Array(c.buffer).set(a);
  const l = s(Ig), h = new Int32Array(l.length / 4);
  new Uint8Array(h.buffer).set(l);
  const u = [], f = new le(s(Cg));
  for (; f.remaining >= 20; ) {
    f.skip(4);
    const E = f.i32(), y = f.u16(), R = f.u16(), w = [
      f.u8(),
      f.u8(),
      f.u8(),
      f.u8()
    ];
    u.push({ firstEdge: E, edgeCount: y, texInfo: R, styles: w, lightmapOffset: f.i32() });
  }
  const p = [], g = new le(s(Rg));
  for (; g.remaining >= 40; ) {
    const E = g.vec3(), y = g.f32(), R = g.vec3(), w = g.f32();
    p.push({
      s: E,
      sShift: y,
      t: R,
      tShift: w,
      textureIndex: g.u32(),
      flags: g.u32()
    });
  }
  const x = [], m = new le(s(Dg));
  for (; m.remaining >= 64; ) {
    m.skip(24);
    const E = m.vec3();
    m.skip(16), m.skip(4), x.push({ origin: E, firstFace: m.i32(), faceCount: m.i32() });
  }
  const d = s(wg), T = [];
  if (d.length >= 4) {
    const E = new le(d), y = E.u32();
    for (let R = 0; R < y; R++) {
      const w = E.i32();
      T.push(
        w < 0 ? { name: "", width: 0, height: 0, pixels: null } : Tg(d, w)
      );
    }
  }
  return {
    vertices: o,
    edges: c,
    surfEdges: h,
    faces: u,
    texInfo: p,
    textures: T,
    models: x,
    lighting: s(Pg),
    entities: Fg(s(bg))
  };
}
function Fg(i) {
  let t = "";
  for (let s = 0; s < i.length; s++) {
    const r = i[s];
    if (r === 0) break;
    t += String.fromCharCode(r);
  }
  const e = [], n = /"([^"]*)"\s*"([^"]*)"/g;
  for (const s of t.split("}")) {
    const r = s.indexOf("{");
    if (r < 0) continue;
    const o = {};
    n.lastIndex = 0;
    let a;
    for (; (a = n.exec(s.slice(r))) !== null; )
      o[a[1]] = a[2];
    Object.keys(o).length && e.push(o);
  }
  return e;
}
const Og = 1, Bg = 9, zg = 14, wr = -2, oc = 0.03125;
function kg(i, t = 3) {
  const e = new le(i, 4), n = [];
  for (let E = 0; E < 15; E++) n.push({ offset: e.i32(), length: e.i32() });
  const s = n[Og], r = n[Bg], o = n[zg];
  if (!s.length || !r.length || !o.length) return null;
  const a = Math.floor(s.length / 20), c = new Float32Array(a * 3), l = new Float32Array(a), h = new Uint8Array(a), u = new le(i, s.offset);
  for (let E = 0; E < a; E++)
    c[E * 3] = u.f32(), c[E * 3 + 1] = u.f32(), c[E * 3 + 2] = u.f32(), l[E] = u.f32(), h[E] = u.i32();
  const f = Math.floor(r.length / 8), p = new Int32Array(f), g = new Int32Array(f * 2), x = new le(i, r.offset);
  for (let E = 0; E < f; E++)
    p[E] = x.i32(), g[E * 2] = x.i16(), g[E * 2 + 1] = x.i16();
  const m = new le(i, o.offset);
  m.skip(36);
  const d = [m.i32(), m.i32(), m.i32(), m.i32()], T = d[t] ?? d[1];
  return T < 0 || T >= f ? null : { planeNormals: c, planeDistances: l, planeTypes: h, children: g, planeNumbers: p, rootNode: T };
}
function ac(i, t, e, n, s) {
  let r = t;
  for (; r >= 0; ) {
    const o = i.planeNumbers[r], a = i.planeTypes[o], c = a < 3 ? (a === 0 ? e : a === 1 ? n : s) - i.planeDistances[o] : i.planeNormals[o * 3] * e + i.planeNormals[o * 3 + 1] * n + i.planeNormals[o * 3 + 2] * s - i.planeDistances[o];
    r = i.children[r * 2 + (c < 0 ? 1 : 0)];
  }
  return r;
}
function Vg(i, t, e) {
  const n = { fraction: 1, startSolid: !1 }, s = (r, o, a, c, l) => {
    if (r < 0)
      return r === wr && (n.startSolid = !0), !0;
    const h = i.planeNumbers[r], u = i.planeTypes[h], f = i.planeDistances[h];
    let p, g;
    if (u < 3)
      p = c[u] - f, g = l[u] - f;
    else {
      const A = i.planeNormals[h * 3], C = i.planeNormals[h * 3 + 1], _ = i.planeNormals[h * 3 + 2];
      p = A * c[0] + C * c[1] + _ * c[2] - f, g = A * l[0] + C * l[1] + _ * l[2] - f;
    }
    if (p >= 0 && g >= 0) return s(i.children[r * 2], o, a, c, l);
    if (p < 0 && g < 0) return s(i.children[r * 2 + 1], o, a, c, l);
    const x = p - g;
    let m = x === 0 ? 0 : (p < 0 ? p + oc : p - oc) / x;
    m = Math.min(Math.max(m, 0), 1);
    const d = o + (a - o) * m, T = [
      c[0] + m * (l[0] - c[0]),
      c[1] + m * (l[1] - c[1]),
      c[2] + m * (l[2] - c[2])
    ], E = p < 0 ? 1 : 0;
    if (!s(i.children[r * 2 + E], o, d, c, T)) return !1;
    if (ac(i, i.children[r * 2 + (E ^ 1)], T[0], T[1], T[2]) !== wr)
      return s(i.children[r * 2 + (E ^ 1)], d, a, T, l);
    let y = m, R = d;
    const w = [T[0], T[1], T[2]];
    for (; ac(i, i.rootNode, w[0], w[1], w[2]) === wr; ) {
      if (y -= 0.1, y < 0)
        return n.fraction = R, !1;
      R = o + (a - o) * y;
      for (let A = 0; A < 3; A++) w[A] = c[A] + y * (l[A] - c[A]);
    }
    return n.fraction = R, !1;
  };
  return s(i.rootNode, 0, 1, t, e), n;
}
const cc = 2, Hg = 10;
function Gg(i) {
  const t = new DataView(i.buffer, i.byteOffset, i.byteLength), e = i[0], n = i[2], s = t.getUint16(12, !0), r = t.getUint16(14, !0), o = i[16], a = i[17];
  if (n !== cc && n !== Hg)
    throw new Error(`Unsupported TGA image type ${n}`);
  if (o !== 24 && o !== 32)
    throw new Error(`Unsupported TGA depth ${o}`);
  const c = o / 8, l = new Uint8Array(s * r * 4), h = (a & 32) === 0;
  let u = 18 + e, f = 0;
  const p = s * r, g = (x, m, d, T, E) => {
    const y = x % s, R = Math.floor(x / s), A = ((h ? r - 1 - R : R) * s + y) * 4;
    l[A] = T, l[A + 1] = d, l[A + 2] = m, l[A + 3] = E;
  };
  if (n === cc) {
    for (; f < p; )
      g(f, i[u], i[u + 1], i[u + 2], c === 4 ? i[u + 3] : 255), u += c, f++;
    return { width: s, height: r, pixels: l };
  }
  for (; f < p && u < i.length; ) {
    const x = i[u++], m = (x & 127) + 1;
    if (x & 128) {
      const d = i[u], T = i[u + 1], E = i[u + 2], y = c === 4 ? i[u + 3] : 255;
      u += c;
      for (let R = 0; R < m && f < p; R++) g(f++, d, T, E, y);
    } else
      for (let d = 0; d < m && f < p; d++)
        g(f++, i[u], i[u + 1], i[u + 2], c === 4 ? i[u + 3] : 255), u += c;
  }
  return { width: s, height: r, pixels: l };
}
function Wg(i, t, e) {
  return new Vi(Xg(i, t, e), t, e, Se);
}
function Xg(i, t, e) {
  const n = t * 4, s = new Uint8Array(i.length);
  for (let r = 0; r < e; r++)
    s.set(i.subarray(r * n, r * n + n), (e - 1 - r) * n);
  return s;
}
const li = {
  "+x": "ft",
  "-x": "bk",
  "+y": "lf",
  "-y": "rt",
  "+z": "up",
  "-z": "dn"
}, Yg = [
  li["+x"],
  li["-x"],
  li["+z"],
  li["-z"],
  li["-y"],
  li["+y"]
], Ar = 8e3;
async function qg(i, t) {
  const e = {};
  return await Promise.all(
    ["rt", "lf", "ft", "bk", "up", "dn"].map(async (n) => {
      for (const s of ["tga", "bmp"])
        try {
          const r = await fetch(`${i}/env/${t}${n}.${s}`);
          if (!r.ok) continue;
          e[n] = new Uint8Array(await r.arrayBuffer());
          return;
        } catch {
        }
    })
  ), Object.keys(e).length === 6 ? e : null;
}
function $g(i) {
  const t = [], e = [];
  for (const s of Yg) {
    const r = i[s];
    if (!r) return null;
    let o;
    try {
      o = Gg(r);
    } catch {
      return null;
    }
    const a = Wg(o.pixels, o.width, o.height);
    a.colorSpace = he, a.minFilter = pe, a.magFilter = pe, a.wrapS = hn, a.wrapT = hn, a.needsUpdate = !0, e.push(a), t.push(
      new Wi({
        map: a,
        side: Ae,
        depthWrite: !1,
        fog: !1
      })
    );
  }
  const n = new ye(new Ti(Ar, Ar, Ar), t);
  return n.name = "skybox", n.renderOrder = -1, n.frustumCulled = !1, {
    mesh: n,
    dispose() {
      n.geometry.dispose();
      for (const s of t) s.dispose();
      for (const s of e) s.dispose();
    }
  };
}
const Kg = 12, Zg = 28, Jg = -0.5, jg = 1;
class Qg {
  camera;
  mode = "third-person";
  /** Chase distance in world units. */
  distance = 110;
  /** Height above the player's origin that the chase camera looks at. */
  shoulderHeight = 50;
  /** Extra orbit applied on top of the player's own yaw, in radians. */
  orbitYaw = 0;
  orbitPitch = 0.28;
  /** Smoothing factor for chase motion; 1 disables smoothing. */
  smoothing = 0.18;
  /** Free-camera state. */
  freePosition = new I();
  freeYaw = 0;
  freePitch = 0;
  freeSpeed = 600;
  /** Keeps the chase camera out of walls; set by the viewer once a map loads. */
  lineOfSight = null;
  smoothedTarget = new I();
  desired = new I();
  lookAt = new I();
  pivot = new I();
  initialised = !1;
  hasFramed = !1;
  /** Whether the rig has ever framed a player, and so has a pose worth keeping. */
  get framed() {
    return this.hasFramed;
  }
  constructor(t) {
    this.camera = new Ie(75, t, 4, 12e3);
  }
  resize(t) {
    this.camera.aspect = t, this.camera.updateProjectionMatrix();
  }
  /**
   * Drops the smoothing history so the next update snaps to its subject.
   * Used when the camera changes player: interpolating across the map would
   * fly the view through every wall in between.
   */
  reframe() {
    this.initialised = !1;
  }
  /** Places the free camera where the chase camera currently is. */
  detach() {
    this.freePosition.copy(this.camera.position);
    const t = new I();
    this.camera.getWorldDirection(t), this.freeYaw = Math.atan2(-t.x, -t.z), this.freePitch = Math.asin(We.clamp(t.y, -1, 1));
  }
  /** Moves the free camera along its own axes. `delta` is in seconds. */
  moveFree(t, e, n, s, r) {
    const o = this.freeSpeed * s * (r ? 3 : 1), a = Math.sin(this.freeYaw), c = Math.cos(this.freeYaw), l = Math.cos(this.freePitch);
    this.freePosition.x += (-a * l * t + c * e) * o, this.freePosition.z += (-c * l * t - a * e) * o, this.freePosition.y += (Math.sin(this.freePitch) * t + n) * o;
  }
  lookFree(t, e) {
    this.freeYaw -= t, this.freePitch = We.clamp(this.freePitch - e, -Math.PI / 2 + 0.01, Math.PI / 2 - 0.01);
  }
  orbit(t, e) {
    this.orbitYaw -= t, this.orbitPitch = We.clamp(this.orbitPitch - e, Jg, jg);
  }
  zoom(t) {
    this.distance = We.clamp(this.distance * (1 + t), 30, 900);
  }
  update(t, e = !1) {
    if (this.mode === "free") {
      this.camera.position.copy(this.freePosition), this.camera.rotation.set(0, 0, 0, "YXZ"), this.camera.rotateY(this.freeYaw), this.camera.rotateX(this.freePitch);
      return;
    }
    if (!t) {
      if (this.hasFramed) return;
      this.camera.position.copy(this.freePosition), this.camera.rotation.set(0, 0, 0, "YXZ"), this.camera.rotateY(this.freeYaw), this.camera.rotateX(this.freePitch);
      return;
    }
    if (this.hasFramed = !0, this.mode === "eye") {
      this.camera.position.copy(t.position), this.camera.position.y += pg, this.camera.rotation.set(0, 0, 0, "YXZ"), this.camera.rotateY(We.degToRad(t.yaw) - Math.PI / 2), this.camera.rotateX(We.degToRad(-t.pitch));
      return;
    }
    !this.initialised || e ? (this.smoothedTarget.copy(t.position), this.initialised = !0) : this.smoothedTarget.lerp(t.position, this.smoothing);
    const n = We.degToRad(t.yaw) - Math.PI / 2 + this.orbitYaw, s = Math.cos(this.orbitPitch) * this.distance;
    if (this.desired.set(
      this.smoothedTarget.x + Math.sin(n) * s,
      this.smoothedTarget.y + this.shoulderHeight + Math.sin(this.orbitPitch) * this.distance,
      this.smoothedTarget.z + Math.cos(n) * s
    ), this.pivot.copy(this.smoothedTarget), this.pivot.y += this.shoulderHeight * 0.6, this.lineOfSight) {
      const r = this.lineOfSight(this.smoothedTarget, this.desired);
      if (r < 1) {
        const o = this.smoothedTarget.distanceTo(this.desired), a = Math.max(o * r - Kg, Zg);
        this.desired.lerpVectors(this.smoothedTarget, this.desired, Math.min(a / o, 1));
      }
    }
    this.camera.position.copy(this.desired), this.lookAt.copy(this.pivot), this.camera.lookAt(this.lookAt);
  }
}
const t_ = {
  1: 0,
  // X
  2: 1,
  // Y
  4: 2,
  // Z
  8: 3,
  // XR
  16: 4,
  // YR
  32: 5
  // ZR
}, e_ = 32, ol = 64;
function n_(i) {
  const t = new le(i), e = t.strFixed(4);
  if (e !== "IDST")
    throw new Error(`Not a studio model (magic "${e}")`);
  const n = t.i32();
  if (n !== 10)
    throw new Error(`Unsupported studio model version ${n} (expected 10)`);
  const s = t.strFixed(64);
  t.skip(4), t.skip(60), t.skip(4);
  const r = t.i32(), o = t.i32(), a = t.i32(), c = t.i32();
  t.skip(8);
  const l = t.i32(), h = t.i32();
  t.skip(8);
  const u = t.i32(), f = t.i32();
  t.skip(4);
  const p = t.i32(), g = t.i32(), x = t.i32(), m = t.i32(), d = t.i32(), T = [];
  for (let C = 0; C < a; C++) {
    const _ = new le(i, c + C * 24), M = _.i32(), P = _.i32(), F = _.f32(), O = _.f32();
    _.skip(4);
    const G = _.i32();
    T.push({ bone: M, type: P, start: F, end: O, index: G });
  }
  const E = [];
  for (let C = 0; C < r; C++) {
    const _ = new le(i, o + C * 112), M = _.strFixed(32), P = _.i32();
    _.skip(4), _.skip(24);
    const F = [_.f32(), _.f32(), _.f32(), _.f32(), _.f32(), _.f32()], O = [_.f32(), _.f32(), _.f32(), _.f32(), _.f32(), _.f32()];
    E.push({ name: M, parent: P, value: F, scale: O });
  }
  const y = [];
  for (let C = 0; C < l; C++) {
    const _ = new le(i, h + C * 176), M = _.strFixed(32), P = _.f32(), F = _.i32();
    _.skip(8), _.skip(8);
    const O = _.i32();
    _.skip(8), _.skip(8);
    const G = _.vec3();
    _.skip(8), _.skip(24);
    const q = _.i32(), V = _.i32();
    _.skip(8);
    const Z = _.f32();
    _.skip(4);
    const k = _.f32();
    y.push({
      label: M,
      fps: P,
      flags: F,
      frameCount: O,
      animOffset: V,
      blendCount: q,
      blendStart: Z,
      blendEnd: k,
      linearMovement: G
    });
  }
  const R = [];
  for (let C = 0; C < m; C++) {
    const _ = new le(i, d + C * 76), M = _.strFixed(64), P = _.i32(), F = _.i32(), O = _.i32(), G = [];
    for (let q = 0; q < P; q++) {
      const V = new le(i, O + q * 112), Z = V.strFixed(64);
      V.skip(4), V.skip(4);
      const k = V.i32(), nt = V.i32(), j = V.i32(), _t = V.i32(), Rt = V.i32(), Xt = V.i32(), X = V.i32(), et = V.i32(), gt = [];
      for (let it = 0; it < k; it++) {
        const St = new le(i, nt + it * 20);
        St.skip(4);
        const bt = St.i32(), Ut = St.i32();
        gt.push({ triangleCommandOffset: bt, skinRef: Ut });
      }
      G.push({
        name: Z,
        vertexCount: j,
        vertexOffset: Rt,
        vertexBoneOffset: _t,
        normalCount: Xt,
        normalOffset: et,
        normalBoneOffset: X,
        meshes: gt
      });
    }
    R.push({ name: M, base: F, models: G });
  }
  const w = [];
  for (let C = 0; C < u; C++) {
    const _ = new le(i, f + C * 80), M = _.strFixed(64), P = _.i32(), F = _.i32(), O = _.i32(), G = _.i32();
    w.push({
      name: M,
      flags: P,
      width: F,
      height: O,
      pixels: i_(i, G, F, O, (P & ol) !== 0)
    });
  }
  const A = [];
  for (let C = 0; C < g; C++) {
    const _ = [], M = new le(i, x + C * p * 2);
    for (let P = 0; P < p; P++) _.push(M.u16());
    A.push(_);
  }
  return A.length === 0 && A.push(w.map((C, _) => _)), { name: s, bones: E, sequences: y, bodyParts: R, boneControllers: T, textures: w, skinFamilies: A, bytes: i };
}
function i_(i, t, e, n, s) {
  const r = new Uint8Array(e * n * 4), o = t + e * n;
  for (let a = 0; a < e * n; a++) {
    const c = i[t + a], l = o + c * 3, h = a * 4;
    if (s && c === 255) {
      r[h] = r[h + 1] = r[h + 2] = r[h + 3] = 0;
      continue;
    }
    r[h] = i[l], r[h + 1] = i[l + 1], r[h + 2] = i[l + 2], r[h + 3] = 255;
  }
  return r;
}
function lc(i, t, e, n, s) {
  const r = new DataView(i.buffer, i.byteOffset, i.byteLength), o = t + e * 12, a = r.getUint16(o + n * 2, !0);
  if (a === 0) return null;
  let c = o + a, l = s;
  for (let h = 0; h < 1e3; h++) {
    const u = i[c], f = i[c + 1];
    if (f === 0) return null;
    if (f > l) {
      const p = Math.min(l, u - 1);
      return r.getInt16(c + 2 + p * 2, !0);
    }
    l -= f, c += 2 + u * 2;
  }
  return null;
}
const al = "ZYX", s_ = new $e(0, 0, 0, al), r_ = (i, t, e, n) => n.setFromEuler(s_.set(i, t, e, al));
function o_(i) {
  const t = n_(i), e = new DataView(t.bytes.buffer, t.bytes.byteOffset, t.bytes.byteLength), n = [], s = [], r = [], o = [], a = [], c = [];
  let l = 0;
  const h = t.skinFamilies[0];
  for (const g of t.bodyParts) {
    const x = g.models[0];
    if (x)
      for (const m of x.meshes) {
        const d = h[m.skinRef] ?? 0, T = t.textures[d], E = T?.width || 1, y = T?.height || 1, R = l;
        let w = m.triangleCommandOffset;
        for (; ; ) {
          const A = e.getInt16(w, !0);
          if (w += 2, A === 0) break;
          const C = A < 0, _ = Math.abs(A), M = [];
          for (let F = 0; F < _; F++)
            M.push({
              position: e.getUint16(w, !0),
              normal: e.getUint16(w + 2, !0),
              s: e.getInt16(w + 4, !0),
              t: e.getInt16(w + 6, !0)
            }), w += 8;
          const P = (F, O, G) => {
            for (const q of [F, G, O]) {
              const V = M[q], Z = x.vertexOffset + V.position * 12, k = x.normalOffset + V.normal * 12;
              n.push(
                e.getFloat32(Z, !0),
                e.getFloat32(Z + 4, !0),
                e.getFloat32(Z + 8, !0)
              ), s.push(
                e.getFloat32(k, !0),
                e.getFloat32(k + 4, !0),
                e.getFloat32(k + 8, !0)
              ), r.push(V.s / E, V.t / y);
              const nt = t.bytes[x.vertexBoneOffset + V.position];
              o.push(nt, 0, 0, 0), a.push(1, 0, 0, 0), l++;
            }
          };
          for (let F = 0; F + 2 < _; F++)
            C ? P(0, F + 1, F + 2) : F % 2 === 0 ? P(F, F + 1, F + 2) : P(F + 1, F, F + 2);
        }
        l > R && c.push({ start: R, count: l - R, textureIndex: d });
      }
  }
  const u = new Ke();
  u.setAttribute("position", new _e(n, 3)), u.setAttribute("normal", new _e(s, 3)), u.setAttribute("uv", new _e(r, 2)), u.setAttribute("skinIndex", new Io(o, 4)), u.setAttribute("skinWeight", new _e(a, 4));
  const f = /* @__PURE__ */ new Map(), p = [];
  for (const g of c) {
    let x = f.get(g.textureIndex);
    x === void 0 && (x = p.length, f.set(g.textureIndex, x), p.push(a_(t, g.textureIndex))), u.addGroup(g.start, g.count, x);
  }
  return u.computeBoundingSphere(), {
    mdl: t,
    geometry: u,
    materials: p,
    boneNames: t.bones.map((g, x) => `${g.name || "bone"}_${x}`),
    boneParents: t.bones.map((g) => g.parent)
  };
}
function a_(i, t) {
  const e = i.textures[t];
  if (!e) return new Wi({ color: 8947848 });
  const n = new Vi(e.pixels, e.width, e.height, Se);
  n.wrapS = zn, n.wrapT = zn, n.minFilter = Je, n.magFilter = pe, n.generateMipmaps = !0, n.anisotropy = 4, n.colorSpace = he, n.needsUpdate = !0;
  const s = (e.flags & e_) !== 0;
  return new Kc({
    map: n,
    transparent: s,
    blending: s ? Lr : Bn,
    alphaTest: (e.flags & ol) !== 0 ? 0.5 : 0,
    // Both sides, always. Reversing the winding above fixes the bulk of these
    // models, but roughly 30% of a player's triangles still disagree with
    // their own smoothed normals — straps, fingers and other thin geometry —
    // and any of those that culls is a hole in the figure.
    side: Xe
  });
}
const c_ = "Bip01 Spine", hc = [];
class Mo {
  root;
  mesh;
  /**
   * Bones by their raw studio name, so a weapon can ride the player's arm.
   * Deliberately not keyed on `data.boneNames`, which suffixes the index to
   * keep three.js names unique — those indices differ between a 53-bone player
   * and a 13-bone weapon, and matching on them works only by coincidence.
   */
  boneByName = /* @__PURE__ */ new Map();
  bones;
  materials;
  data;
  /** True for bones the upper-body sequence drives. */
  isTorso;
  position = new I();
  quaternion = new tn();
  /** Sequence metadata, so callers can map engine frame numbers onto clips. */
  get sequenceInfo() {
    return this.data.mdl.sequences;
  }
  constructor(t) {
    this.data = t;
    const { mdl: e } = t;
    this.bones = e.bones.map(() => new Hc()), e.bones.forEach((r, o) => {
      this.bones[o].name = t.boneNames[o], r.name && this.boneByName.set(r.name, this.bones[o]), r.parent >= 0 && this.bones[r.parent].add(this.bones[o]);
    }), this.isTorso = e.bones.map(() => !1), e.bones.forEach((r, o) => {
      r.name === c_ ? this.isTorso[o] = !0 : r.parent >= 0 && this.isTorso[r.parent] && (this.isTorso[o] = !0);
    }), this.materials = t.materials.map((r) => r.clone()), this.mesh = new su(t.geometry, this.materials), this.mesh.frustumCulled = !1;
    const n = this.bones.filter((r, o) => e.bones[o].parent < 0);
    this.root = new dn();
    for (const r of n) this.root.add(r);
    this.root.add(this.mesh), this.applyPose(0, 0, 0, 0);
    const s = this.bones.map(() => new Ft());
    this.mesh.bind(new Uo(this.bones, s), new Ft());
  }
  /**
   * Poses the skeleton.
   *
   * @param sequence      upper-body sequence index (aiming, shooting, reloading)
   * @param frame         frame within that sequence
   * @param gaitSequence  lower-body sequence index (idle, walk, run)
   * @param gaitFrame     frame within the gait sequence
   * @param blend         0..1 along the sequence's blend axis; for a player's
   *                      aim sequences this is where they are looking, from
   *                      fully down to fully up
   */
  applyPose(t, e, n, s, r = 0.5, o = hc) {
    const { mdl: a } = this.data, c = a.sequences[t] ?? a.sequences[0], l = a.sequences[n] ?? c;
    for (let h = 0; h < a.bones.length; h++) {
      const u = !this.isTorso[h] && l !== void 0 && n > 0, f = u ? l : c, p = u ? s : e;
      this.poseBone(h, f, p, u ? 0.5 : r, o);
    }
  }
  /**
   * Poses this model by borrowing `host`'s skeleton wherever the bone names
   * agree, which is how GoldSrc draws a weapon in a player's hands.
   *
   * A `p_*.mdl` carries no animation worth the name — one two-frame `idle` —
   * because it is not animated independently. Its bones are a copy of the
   * player's arm chain (`Bip01` → `Pelvis` → `Spine…` → `R Hand`) under the
   * same names, and the engine renders it with the player's bone transforms so
   * the gun tracks the hand through every reload and stumble. Bones the player
   * does not have — a muzzle `flash` locator, say — keep the weapon's own pose.
   *
   * Local transforms are copied rather than world matrices: the shared chain
   * has the same parents in the same order, so the world result is identical
   * and there is nothing to decompose.
   */
  followSkeleton(t) {
    const { mdl: e } = this.data, n = e.sequences[0];
    for (let s = 0; s < e.bones.length; s++) {
      const r = t.boneByName.get(e.bones[s].name);
      r ? (this.bones[s].position.copy(r.position), this.bones[s].quaternion.copy(r.quaternion)) : this.poseBone(s, n, 0, 0.5, hc);
    }
  }
  poseBone(t, e, n, s, r) {
    const o = this.data.mdl.bones[t], a = this.bones[t], c = this.data.mdl.bytes, l = this.data.mdl.bones.length, h = e ? e.frameCount - 1 : 0, u = Math.min(Math.max(Math.floor(n), 0), h), f = Math.min(u + 1, h), p = Math.min(Math.max(n - u, 0), 1), g = e ? Math.max(e.blendCount, 1) : 1, x = Math.min(Math.max(s, 0), 1) * (g - 1), m = Math.floor(x), d = Math.min(m + 1, g - 1), T = x - m, E = (R, w) => {
      const A = lc(c, R, t, w, u);
      if (A === null) return null;
      if (f === u) return A;
      const C = lc(c, R, t, w, f) ?? A;
      return A + (C - A) * p;
    }, y = [0, 0, 0, 0, 0, 0];
    for (let R = 0; R < 6; R++) {
      let w = o.value[R];
      if (e && e.frameCount > 0) {
        const A = e.animOffset + m * l * 12, C = E(A, R);
        if (C !== null) {
          let _ = C;
          if (d !== m) {
            const M = e.animOffset + d * l * 12, P = E(M, R) ?? C;
            _ = C + (P - C) * T;
          }
          w += _ * o.scale[R];
        }
      }
      y[R] = w;
    }
    for (const R of this.data.mdl.boneControllers) {
      if (R.bone !== t) continue;
      const w = t_[R.type];
      if (w === void 0) continue;
      const A = r[R.index];
      if (A === void 0) continue;
      const C = R.start + (R.end - R.start) * Math.min(Math.max(A, 0), 1);
      y[w] += w >= 3 ? We.degToRad(C) : C;
    }
    this.position.set(y[0], y[1], y[2]), r_(y[3], y[4], y[5], this.quaternion), a.position.copy(this.position), a.quaternion.copy(this.quaternion);
  }
  /** Sets the light this model sits in; GoldSrc lights studio models by point. */
  setLight(t) {
    for (const e of this.materials) {
      const n = e;
      n.color && n.color.copy(t);
    }
  }
  dispose() {
    this.mesh.skeleton?.dispose();
    for (const t of this.materials) t.dispose();
  }
}
const l_ = 0.6, di = {
  [Cs]: 15099964,
  [Ps]: 5216982,
  0: 11184810
}, h_ = new tn().setFromAxisAngle(new I(1, 0, 0), -Math.PI / 2), u_ = new I(0, 0, 1), uc = new tn(), d_ = /* @__PURE__ */ new Set(["terror", "leet", "arctic", "guerilla"]), f_ = 82, p_ = 0.022, m_ = 2600, dc = 12, g_ = 8;
function Ss(i, t, e) {
  const n = i.track, s = n.indexAt(t);
  if (e.present = !1, s < 0 || n.count === 0) return e;
  const r = n.times[s];
  if (t - r > l_) return e;
  const o = s * Ko, a = s + 1 < n.count, l = (a ? n.times[s + 1] : r) - r, h = a && l > 1e-6 ? Math.min((t - r) / l, 1) : 0, u = (s + 1) * Ko, f = (d) => {
    const T = n.data[o + d];
    return a ? T + (n.data[u + d] - T) * h : T;
  }, p = f(zs), g = f(ks), x = f(xl);
  if (rl(p, g, x, e.position), e.pitch = Rr(
    n.data[o + Vs],
    a ? n.data[u + Vs] : n.data[o + Vs],
    h,
    360
  ), e.yaw = Rr(
    n.data[o + Hs],
    a ? n.data[u + Hs] : n.data[o + Hs],
    h,
    360
  ), a && l > 1e-6) {
    const d = n.data[u + zs] - n.data[o + zs], T = n.data[u + ks] - n.data[o + ks];
    e.speed = Math.hypot(d, T) / l, e.moveYaw = e.speed > 1e-3 ? We.radToDeg(Math.atan2(T, d)) : e.yaw;
  } else
    e.speed = 0, e.moveYaw = e.yaw;
  e.sequence = n.data[o + Gs];
  const m = !a || n.data[u + Gs] === n.data[o + Gs];
  return e.frame = m ? Rr(n.data[o + $i], a ? n.data[u + $i] : n.data[o + $i], h, 256) : n.data[o + $i], e.gaitSequence = n.data[o + Ml], e.modelIndex = n.data[o + yl], e.weaponModelIndex = n.data[o + Sl], e.present = !0, e;
}
function fc(i, t) {
  return (t - i + 540) % 360 - 180;
}
function Rr(i, t, e, n) {
  const s = n / 2, r = (t - i + s + n) % n - s;
  return i + r * e;
}
function Cr() {
  return {
    present: !1,
    position: new I(),
    pitch: 0,
    yaw: 0,
    speed: 0,
    moveYaw: 0,
    sequence: 0,
    frame: 0,
    gaitSequence: 0,
    modelIndex: 0,
    weaponModelIndex: 0
  };
}
class cl {
  cache = /* @__PURE__ */ new Map();
  baseUrl;
  constructor(t) {
    this.baseUrl = t;
  }
  load(t) {
    let e = this.cache.get(t);
    return e || (e = fetch(`${this.baseUrl}/${t}`).then((n) => n.ok ? n.arrayBuffer() : Promise.reject(new Error(String(n.status)))).then((n) => o_(new Uint8Array(n))).catch((n) => (console.warn(`Could not load model ${t}:`, n.message), null)), this.cache.set(t, e)), e;
  }
}
class __ {
  /** Positioned, never rotated — so the name tag stays overhead. */
  root = new dn();
  /** Carries the Quake-to-scene rotation and the player's yaw. */
  body = new dn();
  instance = null;
  currentModelPath = "";
  weapon = null;
  currentWeaponPath = "";
  label;
  /** Canvas size of the tag, in pixels, for the constant-size maths. */
  labelPixels;
  /** Accumulated walk-cycle phase, advanced by the ground the player covers. */
  gaitPhase = 0;
  /** Direction the body faces, which lags the view while moving. */
  gaitYaw = 0;
  /** Bone-controller dials, slots 0..3 being the torso twist. */
  controllers = [0.5, 0.5, 0.5, 0.5];
  fallback;
  player;
  library;
  replay;
  constructor(t, e, n) {
    this.player = t, this.library = e, this.replay = n, this.root.add(this.body), this.label = v_(t.name, di[t.team] ?? di[0]), this.labelPixels = { width: this.label.scale.x, height: this.label.scale.y }, this.label.position.set(0, f_, 0), this.root.add(this.label), this.fallback = new ye(
      new zo(14, 34, 4, 8),
      new Kc({ color: di[t.team] ?? di[0] })
    ), this.root.add(this.fallback), this.root.visible = !1;
  }
  /**
   * The model named in the player's connect-time userinfo.
   *
   * Used when the entity's `modelindex` has not arrived yet, which happens for
   * anyone still unassigned at the start of a round. Without it they spend
   * that time as a coloured capsule.
   */
  userinfoModel() {
    const t = this.player.model;
    return t ? `models/player/${t}/${t}.mdl` : null;
  }
  /** Team at `time`, preferring the model actually worn in that frame. */
  teamAtTime(t, e) {
    const n = this.replay.models.get(e);
    if (n) {
      const s = n.split("/").slice(-2, -1)[0];
      if (s) return d_.has(s) ? Cs : Ps;
    }
    return Tl(this.player, t);
  }
  update(t, e) {
    if (this.root.visible = t.present, !t.present) return;
    this.root.position.copy(t.position);
    const n = this.updateGaitYaw(t, e);
    uc.setFromAxisAngle(u_, We.degToRad(n)), this.body.quaternion.copy(h_).multiply(uc), this.ensureModel(t.modelIndex);
    const s = this.instance;
    if (!s) return;
    const r = this.studioFrames(s, t);
    this.advanceGait(s, r.gaitSequence, t.speed, e), s.applyPose(
      r.sequence,
      r.frame,
      r.gaitSequence,
      r.gaitFrame,
      r.blend,
      this.controllers
    ), this.ensureWeapon(t.weaponModelIndex), this.weapon?.followSkeleton(s);
  }
  /**
   * Puts the currently-held weapon in the player's hands. The demo's
   * `weaponmodel` field indexes the precache table and points at a `p_*.mdl`,
   * the third-person model — `w_*.mdl` is the one lying on the ground.
   */
  ensureWeapon(t) {
    const e = this.replay.models.get(t);
    if (!e || !e.includes("/p_")) {
      this.weapon && (this.body.remove(this.weapon.root), this.weapon.dispose(), this.weapon = null), this.currentWeaponPath = "";
      return;
    }
    e !== this.currentWeaponPath && (this.currentWeaponPath = e, this.library.load(e).then((n) => {
      !n || this.currentWeaponPath !== e || (this.weapon && (this.body.remove(this.weapon.root), this.weapon.dispose()), this.weapon = new Mo(n), this.body.add(this.weapon.root));
    }));
  }
  /**
   * Tracks which way the body faces, the way the engine's `StudioProcessGait`
   * does: standing still it snaps to where the player is looking, and once
   * they move it eases round to the direction they are travelling.
   *
   * Also fills the torso controllers with the difference between the two, so
   * models that carry Half-Life's spine dials twist to keep facing the aim.
   */
  updateGaitYaw(t, e) {
    if (t.speed < dc)
      this.gaitYaw = t.yaw;
    else {
      const r = fc(this.gaitYaw, t.moveYaw);
      this.gaitYaw += r * Math.min(e * g_, 1);
    }
    let n = fc(this.gaitYaw, t.yaw);
    n > 120 ? (this.gaitYaw += 180, n -= 180) : n < -120 && (this.gaitYaw -= 180, n += 180);
    const s = Math.min(Math.max(n / 4 + 30, 0), 60) / 60;
    return this.controllers[0] = s, this.controllers[1] = s, this.controllers[2] = s, this.controllers[3] = s, this.gaitYaw;
  }
  /**
   * Advances the walk cycle by the ground actually covered.
   *
   * A gait sequence records how far it carries the model in `linearMovement`,
   * so dividing the distance travelled by it steps the animation exactly in
   * time with the player — walking, running and standing still each read as
   * themselves, and the feet stop sliding over the floor.
   */
  advanceGait(t, e, n, s) {
    const r = t.sequenceInfo[e];
    if (!r || r.frameCount < 2) {
      this.gaitPhase = 0;
      return;
    }
    const o = r.linearMovement?.[0] ?? 0;
    o > 1 ? this.gaitPhase += n * s / o * r.frameCount : n > dc && (this.gaitPhase += s * r.fps);
  }
  studioFrames(t, e) {
    const n = t.sequenceInfo, s = Math.max(0, Math.min(Math.round(e.sequence), n.length - 1)), r = Math.max(0, Math.min(Math.round(e.gaitSequence), n.length - 1)), o = n[s]?.frameCount ?? 1, a = e.frame / 256 * Math.max(o - 1, 0), c = n[r]?.frameCount ?? 1, l = c > 1 ? (this.gaitPhase % c + c) % c : 0, h = n[s], u = h ? h.blendEnd - h.blendStart : 0, f = u > 0.1 ? Math.min(Math.max((e.pitch - h.blendStart) / u, 0), 1) : 0.5;
    return { sequence: s, frame: a, gaitSequence: r, gaitFrame: l, blend: f };
  }
  ensureModel(t) {
    const e = this.replay.models.get(t) ?? this.userinfoModel();
    !e || e === this.currentModelPath || (this.currentModelPath = e, this.library.load(e).then((n) => {
      !n || this.currentModelPath !== e || (this.instance && (this.body.remove(this.instance.root), this.instance.dispose()), this.instance = new Mo(n), this.body.add(this.instance.root), this.fallback.visible = !1);
    }));
  }
  /**
   * Shows the tag, holding it at a fixed size on screen.
   *
   * A sprite is measured in world units, so its apparent size falls off with
   * distance like everything else. Scaling by the height the view spans at the
   * player's distance cancels that out exactly.
   */
  updateLabel(t, e) {
    const n = t.position.distanceTo(this.root.position);
    if (!e || n > m_) {
      this.label.visible = !1;
      return;
    }
    this.label.visible = !0;
    const s = 2 * n * Math.tan(We.degToRad(t.fov / 2)), r = p_ * s / this.labelPixels.height;
    this.label.scale.set(this.labelPixels.width * r, this.labelPixels.height * r, 1);
  }
  /** Tints the model by the light where the player is standing. */
  setLight(t) {
    this.instance?.setLight(t), this.weapon?.setLight(t), this.fallback.material.color.copy(t).multiplyScalar(0.9);
  }
  dispose() {
    this.instance?.dispose(), this.weapon?.dispose(), this.fallback.geometry.dispose(), this.fallback.material.dispose(), this.label.material.map?.dispose(), this.label.material.dispose();
  }
}
function v_(i, t) {
  const n = '600 56px system-ui, -apple-system, "Segoe UI", sans-serif', s = document.createElement("canvas").getContext("2d");
  s.font = n;
  const r = Math.ceil(s.measureText(i).width) + 56, o = 88, a = document.createElement("canvas");
  a.width = r, a.height = o;
  const c = a.getContext("2d");
  c.font = n, c.textBaseline = "middle";
  const l = 24;
  c.fillStyle = "rgba(8, 11, 16, 0.62)", c.beginPath(), c.roundRect(0, 0, r, o, l), c.fill(), c.fillStyle = `#${t.toString(16).padStart(6, "0")}`, c.fillText(i, 28, o / 2);
  const h = new Gc(a);
  h.colorSpace = he, h.minFilter = Je, h.generateMipmaps = !0, h.anisotropy = 4;
  const u = new nu(new kc({ map: h, transparent: !0 }));
  return u.scale.set(r, o, 1), u.renderOrder = 10, u;
}
const x_ = 180, M_ = 4e3, Pr = 0.05, S_ = 12, y_ = 1;
class E_ {
  context;
  master;
  baseUrl;
  /** Decoded samples, and `null` for ones the server named but we cannot serve. */
  buffers = /* @__PURE__ */ new Map();
  pending = /* @__PURE__ */ new Set();
  cues = [];
  /** Index of the next cue to consider; playback is a walk over `cues`. */
  cursor = 0;
  lastTime = 0;
  /** Last emission of each `sample|entity` pair, to collapse retriggers. */
  lastPlayed = /* @__PURE__ */ new Map();
  /** Start of the window the voice cap is counting over, and its tally. */
  voiceWindowAt = 0;
  voices = 0;
  scratch = new I();
  constructor(t) {
    this.baseUrl = t.baseUrl, this.context = new AudioContext(), this.master = this.context.createGain(), this.master.gain.value = t.volume, this.master.connect(this.context.destination);
  }
  get volume() {
    return this.master.gain.value;
  }
  setVolume(t) {
    this.master.gain.value = Math.max(0, Math.min(t, 1));
  }
  /**
   * Browsers start an `AudioContext` suspended until a gesture, so this has to
   * be called from a real click — the widget's play button.
   */
  resume() {
    this.context.state === "suspended" && this.context.resume();
  }
  suspend() {
    this.context.state === "running" && this.context.suspend();
  }
  setReplay(t, e) {
    this.cues = t, this.seek(e);
  }
  /** Re-points the cursor after a jump, without playing the skipped cues. */
  seek(t) {
    this.lastTime = t, this.lastPlayed.clear();
    let e = 0, n = this.cues.length;
    for (; e < n; ) {
      const s = e + n >> 1;
      this.cues[s].time < t ? e = s + 1 : n = s;
    }
    this.cursor = e;
  }
  /**
   * Plays everything between the previous frame and `time`.
   *
   * `positionOf` resolves an entity to where it is right now, since cues
   * attached to a player carry no coordinates of their own.
   */
  update(t, e, n) {
    if (this.context.state !== "running") {
      this.lastTime = t;
      return;
    }
    if (t < this.lastTime || t - this.lastTime > y_) {
      this.seek(t);
      return;
    }
    for (this.updateListener(e); this.cursor < this.cues.length && this.cues[this.cursor].time <= t; ) {
      const s = this.cues[this.cursor++], r = `${s.path}|${s.entity}`, o = this.lastPlayed.get(r);
      o !== void 0 && s.time - o < Pr || (this.lastPlayed.set(r, s.time), s.time - this.voiceWindowAt >= Pr && (this.voiceWindowAt = s.time, this.voices = 0), !(++this.voices > S_) && this.play(s, n));
    }
    if (this.lastPlayed.size > 512)
      for (const [s, r] of this.lastPlayed)
        t - r > Pr && this.lastPlayed.delete(s);
    this.lastTime = t;
  }
  updateListener(t) {
    const e = this.context.listener;
    t.getWorldPosition(this.scratch);
    const { x: n, y: s, z: r } = this.scratch, o = t.getWorldDirection(new I()), a = new I(0, 1, 0).applyQuaternion(t.quaternion);
    e.positionX ? (e.positionX.value = n, e.positionY.value = s, e.positionZ.value = r, e.forwardX.value = o.x, e.forwardY.value = o.y, e.forwardZ.value = o.z, e.upX.value = a.x, e.upY.value = a.y, e.upZ.value = a.z) : (e.setPosition(n, s, r), e.setOrientation(o.x, o.y, o.z, a.x, a.y, a.z));
  }
  play(t, e) {
    const n = this.buffers.get(t.path);
    if (n === void 0) {
      this.load(t.path);
      return;
    }
    if (n === null) return;
    const s = t.origin ? rl(t.origin[0], t.origin[1], t.origin[2], new I()) : e(t.entity), r = this.context.createBufferSource();
    r.buffer = n, r.playbackRate.value = t.pitch;
    const o = this.context.createGain();
    if (o.gain.value = t.volume, s) {
      const a = this.context.createPanner();
      a.panningModel = "equalpower", a.distanceModel = "inverse", a.refDistance = x_, a.maxDistance = M_, a.positionX ? (a.positionX.value = s.x, a.positionY.value = s.y, a.positionZ.value = s.z) : a.setPosition(s.x, s.y, s.z), r.connect(o).connect(a).connect(this.master);
    } else
      r.connect(o).connect(this.master);
    r.start();
  }
  async load(t) {
    if (!this.pending.has(t)) {
      this.pending.add(t);
      try {
        const e = await fetch(`${this.baseUrl}/sound/${t}`);
        if (!e.ok) throw new Error(String(e.status));
        this.buffers.set(t, await this.context.decodeAudioData(await e.arrayBuffer()));
      } catch {
        this.buffers.set(t, null);
      } finally {
        this.pending.delete(t);
      }
    }
  }
  dispose() {
    this.context.close();
  }
}
const T_ = new tn().setFromAxisAngle(new I(1, 0, 0), -Math.PI / 2), b_ = new tn().setFromAxisAngle(new I(0, 1, 0), Math.PI / 2), w_ = 60, A_ = 2.6, R_ = 1.6, C_ = 0.055;
function P_() {
  const t = document.createElement("canvas");
  t.width = 96, t.height = 96;
  const e = t.getContext("2d"), n = 96 / 2;
  e.clearRect(0, 0, 96, 96), e.strokeStyle = "#00ff41", e.fillStyle = "#00ff41", e.shadowColor = "rgba(0,0,0,0.9)", e.shadowBlur = 2, e.beginPath(), e.arc(n, n, 3.6, 0, Math.PI * 2), e.fill(), e.lineWidth = 3.8;
  const s = 9, r = 22;
  for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]])
    e.beginPath(), e.moveTo(n + a * s, n + c * s), e.lineTo(n + a * r, n + c * r), e.stroke();
  const o = new Gc(t);
  return o.colorSpace = he, o.minFilter = pe, o.magFilter = pe, o;
}
class L_ {
  scene = new zc();
  camera = new Ie(w_, 1, 1, 500);
  holder = new dn();
  library;
  instance = null;
  currentPath = "";
  bobPhase = 0;
  crosshair;
  constructor(t) {
    this.library = new cl(t), this.scene.add(new Qc(16777215, 1.05));
    const e = new jc(16777215, 0.9);
    e.position.set(0.5, 1.2, 0.7), this.scene.add(e), this.holder.quaternion.copy(b_).multiply(T_), this.scene.add(this.holder);
    const n = P_();
    this.crosshair = new ye(
      new Xi(2.1, 2.1),
      new Wi({ map: n, transparent: !0, depthTest: !1, depthWrite: !1 })
    ), this.crosshair.position.set(0, 0, -30), this.crosshair.renderOrder = 999, this.scene.add(this.crosshair);
  }
  /** Currently visible weapon model path (`models/v_ak47.mdl`) or null. */
  get path() {
    return this.currentPath;
  }
  /**
   * Point the viewmodel at whatever third-person path the player is holding
   * (`models/p_ak47.mdl`); `null` clears it. The view twin swaps `/p_` for
   * `/v_`, which is every CS 1.6 viewmodel's name.
   */
  setWeapon(t) {
    const e = t && t.includes("/p_") ? t.replace("/p_", "/v_") : null;
    if (e !== this.currentPath) {
      if (this.currentPath = e ?? "", !e) {
        this.disposeInstance();
        return;
      }
      this.library.load(e).then((n) => {
        this.currentPath === e && (this.disposeInstance(), n && (this.instance = new Mo(n), this.instance.applyPose(0, 0, 0, 0, 0.5), this.holder.add(this.instance.root)));
      });
    }
  }
  disposeInstance() {
    this.instance && (this.holder.remove(this.instance.root), this.instance.dispose(), this.instance = null);
  }
  /** Advances the walk bob; `speed` is the followed player's horizontal speed. */
  update(t, e) {
    this.bobPhase += t * e * C_;
    const n = Math.min(e / 240, 1);
    this.holder.position.set(
      Math.sin(this.bobPhase) * A_ * n,
      Math.abs(Math.cos(this.bobPhase)) * R_ * n,
      0
    );
  }
  /** Draws after the main pass: no clear, depth reset, crosshair on top. */
  renderAfter(t, e) {
    this.camera.aspect = e, this.camera.updateProjectionMatrix();
    const n = t.autoClear;
    t.autoClear = !1, t.clearDepth(), t.render(this.scene, this.camera), t.autoClear = n;
  }
  dispose() {
    this.disposeInstance(), this.crosshair.geometry.dispose();
    const t = this.crosshair.material;
    t.map?.dispose(), t.dispose();
  }
}
const I_ = 1.5;
class D_ {
  scene = new zc();
  rig;
  renderer;
  library;
  actors = /* @__PURE__ */ new Map();
  pose = Cr();
  map = null;
  sky = null;
  hull = null;
  replay = null;
  audio;
  viewmodel;
  /** Slot of the player the camera follows, or null for a free look. */
  followSlot = null;
  showNameTags = !0;
  /** Called when the viewer picks a different player on its own. */
  onFollowChange = null;
  /** Replay time at which the followed player went missing, if they have. */
  followAbsentSince = null;
  /** Round-robin position for per-player relighting. */
  relightCursor = 0;
  lightScratch = new Bt();
  lastFrameAt = performance.now();
  running = !1;
  options;
  constructor(t) {
    this.options = t, this.renderer = new ug({
      canvas: t.canvas,
      antialias: !0,
      powerPreference: "high-performance"
    }), this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)), this.renderer.outputColorSpace = he, this.scene.background = new Bt(724499), this.scene.fog = new Do(724499, 3e3, 9e3), this.scene.add(new Qc(16777215, 0.95));
    const e = new jc(16777215, 0.75);
    e.position.set(0.4, 1, 0.25), this.scene.add(e), this.library = new cl(t.assetBaseUrl), this.audio = new E_({ baseUrl: t.assetBaseUrl, volume: t.volume }), this.viewmodel = new L_(t.assetBaseUrl), this.rig = new Qg(this.aspect), this.resize();
  }
  get aspect() {
    const { clientWidth: t, clientHeight: e } = this.options.canvas;
    return e > 0 ? t / e : 1;
  }
  resize() {
    const t = this.options.canvas, e = t.clientWidth, n = t.clientHeight;
    e === 0 || n === 0 || (this.renderer.setSize(e, n, !1), this.rig.resize(e / n));
  }
  async loadMap(t) {
    const e = await fetch(`${this.options.assetBaseUrl}/maps/${t}.bsp`);
    if (!e.ok)
      throw new Error(
        `Map "${t}" is not in public/assets/maps. Run: npm run assets -- --map ${t}`
      );
    const n = new Uint8Array(await e.arrayBuffer()), s = Ng(n);
    this.map?.dispose(), this.map = yg(s), this.scene.add(this.map.root), this.sky?.dispose(), this.sky = null;
    const r = s.entities.find((a) => a.skyname)?.skyname;
    if (r) {
      const a = await qg(this.options.assetBaseUrl, r);
      a ? (this.sky = $g(a), this.sky ? this.scene.add(this.sky.mesh) : console.warn(`Skybox "${r}" could not be decoded`)) : console.warn(`Skybox "${r}" is not in the extracted assets; run npm run assets`);
    }
    this.hull = kg(n), this.rig.lineOfSight = this.hull ? (a, c) => {
      const l = rc(a.x, a.y, a.z), h = rc(c.x, c.y, c.z), u = Vg(this.hull, l, h);
      return u.startSolid ? 1 : u.fraction;
    } : null;
    const o = this.map.bounds.getCenter(new I());
    this.rig.freePosition.copy(o).add(new I(0, 400, 0));
  }
  setReplay(t) {
    for (const e of this.actors.values())
      this.scene.remove(e.root), e.dispose();
    this.actors.clear(), this.replay = t;
    for (const e of t.players) {
      const n = new __(e, this.library, t);
      this.actors.set(e.slot, n), this.scene.add(n.root);
    }
    this.followSlot ??= t.players[0]?.slot ?? null, this.audio.setReplay(t.sounds, 0);
  }
  /** Points the camera at a player, cutting rather than sweeping to them. */
  setFollow(t) {
    t !== this.followSlot && (this.followSlot = t, this.followAbsentSince = null, this.rig.reframe());
  }
  setMode(t) {
    t === "free" && this.rig.mode !== "free" && this.rig.detach(), this.rig.mode = t;
  }
  setBrightness(t) {
    this.map?.setBrightness(t);
  }
  /**
   * Relights one player per frame, round-robin.
   *
   * Each sample is a raycast against the whole map, so doing all fourteen every
   * frame would cost more than drawing them. Spread out, a full team refreshes
   * several times a second — far quicker than anyone crosses a shadow.
   */
  relightOnePlayer(t) {
    if (!this.map || t.length === 0) return;
    this.relightCursor = (this.relightCursor + 1) % t.length;
    const e = this.actors.get(t[this.relightCursor]);
    if (!e) return;
    const n = this.map.sampleLight(e.root.position, this.lightScratch);
    n && e.setLight(n);
  }
  /**
   * Chooses who to watch when the followed player is gone. Staying on their
   * team keeps the thread of the round; failing that, anyone still alive.
   */
  pickSubstitute(t, e) {
    if (t.length === 0) return null;
    const n = this.followSlot !== null ? this.actors.get(this.followSlot) : void 0, s = n ? n.teamAtTime(e, -1) : 0;
    let r = null;
    const o = Cr();
    for (const a of t) {
      const c = this.actors.get(a);
      if (!c) continue;
      r ??= a;
      const l = Ss(c.player, e, o);
      if (c.teamAtTime(e, l.modelIndex) === s) return a;
    }
    return r;
  }
  /** Players present in the world at `time`, for the scoreboard. */
  presentPlayers(t) {
    if (!this.replay) return [];
    const e = [];
    for (const n of this.actors.values()) {
      const s = Ss(n.player, t, Cr());
      s.present && e.push({ player: n.player, team: n.teamAtTime(t, s.modelIndex) });
    }
    return e;
  }
  /** Draws one frame at replay time `time`. */
  render(t) {
    const e = performance.now(), n = Math.min((e - this.lastFrameAt) / 1e3, 0.1);
    this.lastFrameAt = e;
    let s = null, r = null, o = 0;
    const a = [];
    for (const [l, h] of this.actors) {
      const u = Ss(h.player, t, this.pose);
      h.update(u, n), h.updateLabel(this.rig.camera, this.showNameTags && l !== this.followSlot), u.present && a.push(l), l === this.followSlot && u.present && (s = {
        position: u.position.clone(),
        pitch: u.pitch,
        yaw: u.yaw
      }, r = this.replay?.models.get(u.weaponModelIndex) ?? null, o = u.speed);
    }
    if (s)
      this.followAbsentSince = null;
    else if (this.followSlot !== null && a.length > 0 && (this.followAbsentSince ??= t, Math.abs(t - this.followAbsentSince) > I_ || !this.rig.framed)) {
      const h = this.pickSubstitute(a, t), u = h === null ? void 0 : this.actors.get(h);
      if (u && h !== null && h !== this.followSlot) {
        this.followSlot = h, this.followAbsentSince = null;
        const f = Ss(u.player, t, this.pose);
        s = { position: f.position.clone(), pitch: f.pitch, yaw: f.yaw }, this.rig.reframe(), this.onFollowChange?.(h);
      }
    }
    this.relightOnePlayer(a);
    const c = this.followSlot !== null ? this.actors.get(this.followSlot) : void 0;
    c && (c.root.visible = c.root.visible && this.rig.mode !== "eye"), this.rig.update(s), this.sky && this.sky.mesh.position.copy(this.rig.camera.position), this.renderer.render(this.scene, this.rig.camera), this.rig.mode === "eye" && (this.viewmodel.setWeapon(s ? r : null), this.viewmodel.update(n, o), this.viewmodel.renderAfter(this.renderer, this.aspect)), this.audio.update(t, this.rig.camera, (l) => {
      const h = this.actors.get(l);
      return h && h.root.visible ? h.root.position : null;
    });
  }
  start(t) {
    if (this.running) return;
    this.running = !0;
    const e = () => {
      this.running && (this.render(t()), requestAnimationFrame(e));
    };
    requestAnimationFrame(e);
  }
  stop() {
    this.running = !1;
  }
  dispose() {
    this.stop(), this.map?.dispose(), this.sky?.dispose();
    for (const t of this.actors.values()) t.dispose();
    this.audio.dispose(), this.viewmodel.dispose(), this.renderer.dispose();
  }
}
const U_ = (
  /* css */
  `
:host {
  --csv-bg: #0b0e13;
  --csv-panel: rgba(18, 22, 30, 0.92);
  --csv-border: rgba(255, 255, 255, 0.1);
  --csv-text: #e8ecf2;
  --csv-muted: #96a0b0;
  --csv-accent: #f0a63c;
  --csv-team-t: #e6683c;
  --csv-team-ct: #4f9ad6;

  display: block;
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 240px;
  overflow: hidden;
  background: var(--csv-bg);
  color: var(--csv-text);
  font: 14px/1.5 system-ui, -apple-system, "Segoe UI", sans-serif;
  contain: layout paint;
}

*, *::before, *::after { box-sizing: border-box; }

canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  touch-action: none;
}

[hidden] { display: none !important; }

/* --- overlays --- */

.overlay {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 16px;
  background: rgba(6, 8, 12, 0.82);
  backdrop-filter: blur(6px);
  z-index: 40;
}

.panel {
  width: min(420px, 100%);
  padding: 24px 26px;
  border: 1px solid var(--csv-border);
  border-radius: 14px;
  background: var(--csv-panel);
  text-align: center;
}

.panel h2 { margin: 0 0 14px; font-size: 17px; font-weight: 600; }
.hint { margin: 12px 0 0; color: var(--csv-muted); font-size: 12.5px; }
.error-text {
  margin: 0 0 4px;
  color: #ff9b8a;
  font-size: 13px;
  text-align: left;
  white-space: pre-wrap;
  word-break: break-word;
}

.progress { height: 6px; border-radius: 3px; background: rgba(255, 255, 255, 0.1); overflow: hidden; }
.progress > div { height: 100%; width: 0; background: var(--csv-accent); transition: width 0.15s ease-out; }

/* --- sidebar --- */

.sidebar {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 232px;
  max-height: calc(100% - 96px);
  padding: 12px;
  border: 1px solid var(--csv-border);
  border-radius: 12px;
  background: var(--csv-panel);
  overflow-y: auto;
  z-index: 20;
}

.match-map { font-weight: 600; font-size: 14px; }
.match-server { color: var(--csv-muted); font-size: 12px; margin-bottom: 10px; }

.section-title {
  margin: 12px 0 5px;
  font-size: 10.5px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--csv-muted);
}

.team-group { margin-bottom: 8px; }
.team-label { font-size: 10.5px; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 3px; }
.team-label.t { color: var(--csv-team-t); }
.team-label.ct { color: var(--csv-team-ct); }

.roster-row {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 3px 6px;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--csv-text);
  font: inherit;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
}
.roster-row:hover { background: rgba(255, 255, 255, 0.07); }
.roster-row.active { background: rgba(240, 166, 60, 0.18); box-shadow: inset 2px 0 0 var(--csv-accent); }
.roster-row .dot { width: 7px; height: 7px; border-radius: 50%; flex: none; }
.roster-row .name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.kill-row { font-size: 12px; padding: 1px 0; color: var(--csv-muted); }
.kill-row .who { color: var(--csv-text); }
.kill-row .hs { color: var(--csv-accent); }

/* --- hud --- */

.hud {
  position: absolute;
  top: 14px;
  left: 0;
  right: 0;
  display: grid;
  place-items: center;
  pointer-events: none;
  z-index: 15;
}

.banner {
  padding: 5px 15px;
  border-radius: 999px;
  background: rgba(10, 13, 18, 0.75);
  border: 1px solid var(--csv-border);
  font-size: 13px;
  opacity: 0;
  transition: opacity 0.3s;
}
.banner.show { opacity: 1; }

/* --- transport --- */

.controls {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border: 1px solid var(--csv-border);
  border-radius: 12px;
  background: var(--csv-panel);
  z-index: 25;
}

.icon-button {
  width: 32px;
  height: 32px;
  flex: none;
  border: 1px solid var(--csv-border);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
  color: var(--csv-text);
  font-size: 13px;
  cursor: pointer;
}
.icon-button:hover { background: rgba(255, 255, 255, 0.11); }

.time { font-variant-numeric: tabular-nums; color: var(--csv-muted); font-size: 12.5px; flex: none; }

.scrubber { flex: 1; min-width: 60px; accent-color: var(--csv-accent); }
.brightness { width: 72px; accent-color: var(--csv-accent); }

.control { display: flex; align-items: center; gap: 5px; flex: none; font-size: 12px; color: var(--csv-muted); }

.control select,
.control input[type="range"] {
  background: rgba(255, 255, 255, 0.06);
  color: var(--csv-text);
  border: 1px solid var(--csv-border);
  border-radius: 6px;
  padding: 3px 5px;
  font: inherit;
  max-width: 120px;
  accent-color: var(--csv-accent);
}

/* Narrow embeds drop the sidebar and the secondary controls rather than
   letting the transport bar wrap into a wall of widgets. */
@container (max-width: 720px) {
  .sidebar { display: none; }
  .control.optional { display: none; }
}

@media (max-width: 720px) {
  .sidebar { display: none; }
  .control.optional { display: none; }
}
`
), N_ = {
  assets: "/assets",
  autoplay: !0,
  mode: "third-person",
  startTime: 0,
  speed: 1,
  brightness: 1.1,
  volume: 0.7,
  controls: !0,
  roster: !0,
  nameTags: !0,
  keyboard: !0
};
class ll {
  element;
  shadow;
  options;
  viewer;
  listeners = /* @__PURE__ */ new Map();
  ui;
  replay = null;
  playing = !1;
  time = 0;
  rate = 1;
  lastTick = performance.now();
  lastSidebarSync = -1;
  destroyed = !1;
  held = /* @__PURE__ */ new Set();
  lastFreeTick = performance.now();
  /** Volume to come back to when unmuting. */
  mutedFrom = 0.7;
  resizeObserver = null;
  constructor(t, e = {}) {
    this.element = t, this.options = { ...N_, ...e }, this.rate = this.options.speed, this.shadow = t.shadowRoot ?? t.attachShadow({ mode: "open" }), this.shadow.replaceChildren();
    const n = document.createElement("style");
    n.textContent = U_, this.shadow.append(n), this.ui = this.buildDom(), this.viewer = new D_({
      canvas: this.ui.canvas,
      assetBaseUrl: this.options.assets,
      volume: this.options.volume
    }), this.viewer.showNameTags = this.options.nameTags, this.viewer.setMode(this.options.mode), this.viewer.onFollowChange = (s) => {
      this.ui.follow.value = String(s), this.renderRoster(), this.emit("followchange", s);
    }, this.bindInput(), this.observeSize(), e.demo !== void 0 && this.load(e.demo).catch(() => {
    });
  }
  // --- public API ---------------------------------------------------------
  /** Loads a demo, replacing whatever is playing. Resolves once it is ready. */
  async load(t) {
    const e = await this.fetchDemo(t);
    this.showError(null), this.setProgress(0, "Decoding demo");
    const n = await this.decode(e);
    this.replay = {
      mapName: n.mapName,
      hostName: n.hostName,
      duration: n.duration,
      players: n.players.map((r) => ({
        ...r,
        isHltvProxy: !1,
        track: vl(r.track)
      })),
      models: new Map(n.models),
      kills: n.kills,
      chat: n.chat,
      rounds: n.rounds,
      sounds: n.sounds
    }, this.setProgress(0.75, `Loading ${this.replay.mapName}`), await this.viewer.loadMap(this.replay.mapName), this.setProgress(0.95, "Preparing players"), this.options.follow !== void 0 && (this.viewer.followSlot = this.options.follow), this.viewer.setReplay(this.replay), this.viewer.setBrightness(this.options.brightness), this.ui.matchMap.textContent = `${this.replay.mapName} · ${this.replay.players.length} players`, this.ui.matchServer.textContent = this.replay.hostName, this.ui.duration.textContent = mc(this.replay.duration), this.fillFollowSelect(), this.ui.loading.hidden = !0, this.ui.sidebar.hidden = !this.options.roster, this.ui.controls.hidden = !this.options.controls, this.time = Math.min(Math.max(this.options.startTime, 0), this.replay.duration), this.lastTick = performance.now(), this.syncTransport(!0), this.viewer.start(() => this.tick()), this.options.autoplay ? this.play() : this.pause();
    const s = this.summary();
    return this.emit("ready", s), s;
  }
  play() {
    !this.replay || this.playing || (this.playing = !0, this.lastTick = performance.now(), this.ui.play.textContent = "❚❚", this.viewer.audio.resume(), this.emit("play", void 0));
  }
  pause() {
    this.playing && (this.playing = !1, this.ui.play.textContent = "▶", this.viewer.audio.suspend(), this.emit("pause", void 0));
  }
  toggle() {
    this.playing ? this.pause() : this.play();
  }
  seek(t) {
    this.replay && (this.time = Math.min(Math.max(t, 0), this.replay.duration), this.viewer.rig.reframe(), this.syncTransport(!0));
  }
  setSpeed(t) {
    this.rate = t, this.ui.speed.value = String(t);
  }
  setMode(t) {
    this.viewer.setMode(t), this.ui.mode.value = t;
  }
  setBrightness(t) {
    this.viewer.setBrightness(t), this.ui.brightness.value = String(t);
  }
  /** Sound volume, 0 to 1. */
  setVolume(t) {
    this.viewer.audio.setVolume(t), this.ui.volume.value = String(t), this.ui.mute.textContent = t > 0 ? "🔊" : "🔇";
  }
  follow(t) {
    this.viewer.setFollow(t), this.ui.follow.value = String(t), this.renderRoster(), this.emit("followchange", t);
  }
  players() {
    return this.summary().players;
  }
  get currentTime() {
    return this.time;
  }
  get duration() {
    return this.replay?.duration ?? 0;
  }
  get isPlaying() {
    return this.playing;
  }
  on(t, e) {
    let n = this.listeners.get(t);
    return n || this.listeners.set(t, n = /* @__PURE__ */ new Set()), n.add(e), () => n.delete(e);
  }
  destroy() {
    this.destroyed || (this.destroyed = !0, this.pause(), this.viewer.dispose(), this.resizeObserver?.disconnect(), window.removeEventListener("keydown", this.onKeyDown), window.removeEventListener("keyup", this.onKeyUp), this.listeners.clear(), this.shadow.replaceChildren());
  }
  // --- internals ----------------------------------------------------------
  summary() {
    const t = this.replay;
    return t ? {
      mapName: t.mapName,
      hostName: t.hostName,
      duration: t.duration,
      players: t.players.map((e) => ({ slot: e.slot, name: e.name, team: e.team })),
      kills: t.kills.length,
      rounds: t.rounds.length
    } : { mapName: "", hostName: "", duration: 0, players: [], kills: 0, rounds: 0 };
  }
  async fetchDemo(t) {
    if (typeof t == "string") {
      this.setProgress(0, "Downloading demo");
      const e = await fetch(t);
      if (!e.ok) {
        const n = new Error(`Could not download ${t} (HTTP ${e.status})`);
        throw this.showError(n.message), this.emit("error", n), n;
      }
      return e.arrayBuffer();
    }
    return t instanceof Blob ? t.arrayBuffer() : t instanceof Uint8Array ? t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength) : t;
  }
  decode(t) {
    const e = new gl();
    return new Promise((n, s) => {
      e.onmessage = (r) => {
        const o = r.data;
        o.type === "progress" ? (this.setProgress(o.fraction * 0.7, o.stage), this.emit("progress", { fraction: o.fraction * 0.7, stage: o.stage })) : o.type === "done" ? n(o) : s(new Error(o.message));
      }, e.onerror = (r) => s(new Error(r.message || "Demo worker failed")), e.postMessage({ bytes: t }, [t]);
    }).catch((n) => {
      throw this.showError(n.message), this.emit("error", n), n;
    }).finally(() => e.terminate());
  }
  tick() {
    const t = performance.now(), e = (t - this.lastTick) / 1e3;
    return this.lastTick = t, this.playing && this.replay && (this.time += e * this.rate, this.time >= this.replay.duration && (this.time = this.replay.duration, this.pause()), this.syncTransport(!1)), this.stepFreeCamera(t), this.time;
  }
  stepFreeCamera(t) {
    const e = Math.min((t - this.lastFreeTick) / 1e3, 0.1);
    if (this.lastFreeTick = t, this.viewer.rig.mode !== "free") return;
    const n = (this.held.has("KeyW") ? 1 : 0) - (this.held.has("KeyS") ? 1 : 0), s = (this.held.has("KeyD") ? 1 : 0) - (this.held.has("KeyA") ? 1 : 0), r = (this.held.has("KeyE") ? 1 : 0) - (this.held.has("KeyQ") ? 1 : 0);
    (n || s || r) && this.viewer.rig.moveFree(n, s, r, e, this.held.has("ShiftLeft") || this.held.has("ShiftRight"));
  }
  syncTransport(t) {
    this.replay && (this.ui.time.textContent = mc(this.time), this.ui.scrubber.value = String(Math.round(this.time / this.replay.duration * 1e3)), this.emit("timeupdate", this.time), (t || Math.abs(this.time - this.lastSidebarSync) > 0.4) && (this.lastSidebarSync = this.time, this.renderRoster(), this.renderFeed(), this.renderBanner()));
  }
  renderRoster() {
    if (!this.replay || !this.options.roster) return;
    const t = this.viewer.presentPlayers(this.time), e = /* @__PURE__ */ new Map([
      [Cs, []],
      [Ps, []],
      [0, []]
    ]);
    for (const n of t) (e.get(n.team) ?? e.get(0)).push(n);
    this.ui.roster.replaceChildren();
    for (const [n, s, r] of [
      [Cs, "Terrorists", "t"],
      [Ps, "Counter-Terrorists", "ct"],
      [0, "Unassigned", ""]
    ]) {
      const o = e.get(n);
      if (!o?.length) continue;
      const a = Ot("div", "team-group"), c = Ot("div", `team-label ${r}`);
      c.textContent = `${s} (${o.length})`, a.append(c);
      for (const { player: l } of o) {
        const h = Ot("button", "roster-row" + (l.slot === this.viewer.followSlot ? " active" : ""));
        h.type = "button";
        const u = Ot("span", "dot");
        u.style.background = `#${(di[n] ?? di[0]).toString(16).padStart(6, "0")}`;
        const f = Ot("span", "name");
        f.textContent = l.name, h.append(u, f), h.addEventListener("click", () => this.follow(l.slot)), a.append(h);
      }
      this.ui.roster.append(a);
    }
  }
  renderFeed() {
    if (!this.replay || !this.options.roster) return;
    const t = this.replay.kills.filter((e) => e.time <= this.time && e.time > this.time - 12).slice(-6);
    this.ui.feedTitle.hidden = t.length === 0, this.ui.feed.replaceChildren();
    for (const e of t) {
      const n = Ot("div", "kill-row"), s = Ot("span", "who");
      s.textContent = e.attacker;
      const r = Ot("span", "who");
      if (r.textContent = e.victim, n.append(s, ` ${e.weapon} → `, r), e.headshot) {
        const o = Ot("span", "hs");
        o.textContent = " HS", n.append(o);
      }
      this.ui.feed.append(n);
    }
  }
  renderBanner() {
    if (!this.replay) return;
    const t = [...this.replay.rounds].reverse().find((e) => e.time <= this.time && e.time > this.time - 6);
    this.ui.banner.textContent = t?.label ?? "", this.ui.banner.classList.toggle("show", !!t);
  }
  fillFollowSelect() {
    if (this.replay) {
      this.ui.follow.replaceChildren();
      for (const t of this.replay.players) {
        const e = document.createElement("option");
        e.value = String(t.slot), e.textContent = t.name, this.ui.follow.append(e);
      }
      this.viewer.followSlot !== null && (this.ui.follow.value = String(this.viewer.followSlot));
    }
  }
  setProgress(t, e) {
    this.ui.loading.hidden = !1, this.ui.loadingBar.style.width = `${Math.round(t * 100)}%`, this.ui.loadingStage.textContent = e;
  }
  showError(t) {
    if (t === null) {
      this.ui.error.hidden = !0;
      return;
    }
    this.ui.loading.hidden = !0, this.ui.errorText.textContent = t, this.ui.error.hidden = !1;
  }
  emit(t, e) {
    for (const n of this.listeners.get(t) ?? []) n(e);
  }
  observeSize() {
    this.resizeObserver = new ResizeObserver(() => this.viewer.resize()), this.resizeObserver.observe(this.element);
  }
  onKeyDown = (t) => {
    if (!(!this.options.keyboard || !this.replay) && this.element.matches(":hover"))
      switch (this.held.add(t.code), t.code) {
        case "Space":
          t.preventDefault(), this.toggle();
          break;
        case "ArrowLeft":
          this.seek(this.time - 5);
          break;
        case "ArrowRight":
          this.seek(this.time + 5);
          break;
        case "Comma":
          this.cyclePlayer(-1);
          break;
        case "Period":
          this.cyclePlayer(1);
          break;
        case "Digit1":
          this.setMode("third-person");
          break;
        case "Digit2":
          this.setMode("eye");
          break;
        case "Digit3":
          this.setMode("free");
          break;
      }
  };
  onKeyUp = (t) => {
    this.held.delete(t.code);
  };
  cyclePlayer(t) {
    if (!this.replay?.players.length) return;
    const e = this.replay.players.map((s) => s.slot), n = e.indexOf(this.viewer.followSlot ?? e[0]);
    this.follow(e[(n + t + e.length) % e.length]);
  }
  bindInput() {
    const t = this.ui.canvas;
    let e = !1;
    const n = () => this.viewer.audio.resume();
    this.shadow.addEventListener("pointerdown", n), this.shadow.addEventListener("keydown", n), t.addEventListener("pointerdown", (r) => {
      e = !0, t.setPointerCapture(r.pointerId);
    });
    const s = (r) => {
      e = !1, t.hasPointerCapture(r.pointerId) && t.releasePointerCapture(r.pointerId);
    };
    t.addEventListener("pointerup", s), t.addEventListener("pointercancel", s), t.addEventListener("pointermove", (r) => {
      if (!e) return;
      const o = r.movementX * 5e-3, a = r.movementY * 5e-3;
      this.viewer.rig.mode === "free" ? this.viewer.rig.lookFree(o, a) : this.viewer.rig.orbit(o, a);
    }), t.addEventListener(
      "wheel",
      (r) => {
        r.preventDefault(), this.viewer.rig.zoom(r.deltaY * 12e-4);
      },
      { passive: !1 }
    ), this.ui.play.addEventListener("click", () => this.toggle()), this.ui.scrubber.addEventListener("input", () => {
      this.replay && this.seek(Number(this.ui.scrubber.value) / 1e3 * this.replay.duration);
    }), this.ui.speed.addEventListener("change", () => this.setSpeed(Number(this.ui.speed.value))), this.ui.brightness.addEventListener(
      "input",
      () => this.viewer.setBrightness(Number(this.ui.brightness.value))
    ), this.ui.volume.addEventListener("input", () => this.setVolume(Number(this.ui.volume.value))), this.ui.mute.addEventListener("click", () => {
      this.viewer.audio.volume > 0 ? (this.mutedFrom = this.viewer.audio.volume, this.setVolume(0)) : this.setVolume(this.mutedFrom);
    }), this.ui.mode.addEventListener("change", () => this.setMode(this.ui.mode.value)), this.ui.follow.addEventListener("change", () => this.follow(Number(this.ui.follow.value))), window.addEventListener("keydown", this.onKeyDown), window.addEventListener("keyup", this.onKeyUp);
  }
  buildDom() {
    const t = document.createElement("canvas"), e = Ot("div"), n = Ot("div", "progress");
    n.append(e);
    const s = Ot("h2");
    s.textContent = "Loading";
    const r = Ot("div", "panel");
    r.append(s, n);
    const o = Ot("div", "overlay");
    o.hidden = !0, o.append(r);
    const a = Ot("p", "error-text"), c = Ot("h2");
    c.textContent = "Could not play this demo";
    const l = Ot("div", "panel");
    l.append(c, a);
    const h = Ot("div", "overlay");
    h.hidden = !0, h.append(l);
    const u = Ot("div", "match-map");
    u.textContent = "—";
    const f = Ot("div", "match-server"), p = Ot("div"), g = Ot("div", "section-title");
    g.textContent = "Recent kills", g.hidden = !0;
    const x = Ot("div"), m = Ot("aside", "sidebar");
    m.hidden = !0, m.append(u, f, p, g, x);
    const d = Ot("div", "banner"), T = Ot("div", "hud");
    T.append(d);
    const E = Ot("button", "icon-button");
    E.type = "button", E.textContent = "▶", E.title = "Play / pause";
    const y = Ot("span", "time");
    y.textContent = "0:00";
    const R = Ot("span", "time");
    R.textContent = "0:00";
    const w = Ot("input", "scrubber");
    w.type = "range", w.min = "0", w.max = "1000", w.value = "0";
    const A = pc(["0.25", "0.5", "1", "2", "4", "8"], String(this.options.speed), (G) => `${G}×`), C = pc(
      ["third-person", "eye", "free"],
      this.options.mode,
      (G) => G === "third-person" ? "Third person" : G === "eye" ? "Player eyes" : "Free camera"
    ), _ = document.createElement("select"), M = Ot("input", "brightness");
    M.type = "range", M.min = "0.5", M.max = "3", M.step = "0.1", M.value = String(this.options.brightness), M.title = "Brightness";
    const P = Ot("button", "icon-button");
    P.type = "button", P.textContent = this.options.volume > 0 ? "🔊" : "🔇", P.title = "Mute / unmute";
    const F = Ot("input", "brightness");
    F.type = "range", F.min = "0", F.max = "1", F.step = "0.05", F.value = String(this.options.volume), F.title = "Volume";
    const O = Ot("footer", "controls");
    return O.hidden = !0, O.append(
      E,
      y,
      w,
      R,
      P,
      F,
      ys("Speed", A, !0),
      ys("Light", M, !0),
      ys("View", C, !1),
      ys("Follow", _, !0)
    ), this.shadow.append(t, m, T, O, o, h), {
      canvas: t,
      loading: o,
      loadingBar: e,
      loadingStage: s,
      error: h,
      errorText: a,
      sidebar: m,
      matchMap: u,
      matchServer: f,
      roster: p,
      feedTitle: g,
      feed: x,
      banner: d,
      controls: O,
      play: E,
      time: y,
      duration: R,
      scrubber: w,
      speed: A,
      brightness: M,
      mute: P,
      volume: F,
      mode: C,
      follow: _
    };
  }
}
function Ot(i, t = "") {
  const e = document.createElement(i);
  return t && (e.className = t), e;
}
function pc(i, t, e) {
  const n = document.createElement("select");
  for (const s of i) {
    const r = document.createElement("option");
    r.value = s, r.textContent = e(s), s === t && (r.selected = !0), n.append(r);
  }
  return n;
}
function ys(i, t, e) {
  const n = Ot("label", "control" + (e ? " optional" : ""));
  return n.append(i, t), n;
}
function mc(i) {
  const t = Math.max(0, Math.floor(i));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
function F_(i, t = {}) {
  const e = typeof i == "string" ? document.querySelector(i) : i;
  if (!e)
    throw new Error(`createCsViewer: no element matches ${JSON.stringify(i)}`);
  return new ll(e, t);
}
function O_(i = document) {
  const t = [];
  for (const e of i.querySelectorAll("[data-cs-viewer]")) {
    if (e.shadowRoot) continue;
    const n = e.dataset;
    t.push(
      new ll(e, {
        demo: n.demo,
        assets: n.assets,
        autoplay: n.autoplay !== "false",
        mode: n.mode,
        follow: n.follow ? Number(n.follow) : void 0,
        startTime: n.startTime ? Number(n.startTime) : void 0,
        speed: n.speed ? Number(n.speed) : void 0,
        brightness: n.brightness ? Number(n.brightness) : void 0,
        controls: n.controls !== "false",
        roster: n.roster !== "false",
        nameTags: n.nameTags !== "false",
        keyboard: n.keyboard !== "false"
      })
    );
  }
  return t;
}
export {
  ll as CsViewer,
  O_ as autoMount,
  F_ as createCsViewer
};
