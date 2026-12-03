import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const th=t=>{throw{e:t}},k=(c,r)=>r<<5|c,A=61,B=2958465;
const C=t=>t[0]==="'"?t.slice(1):t==='TRUE'?true:t==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(t)?+t:t;
const H=t=>{const o=[];for(const n of t.split('\n'))if(n){const i=n.indexOf('\t');o.push({f:n.slice(0,i),c:n.charCodeAt(0)&31,r:+n.slice(1,i),v:n.slice(i+1)})}return o};
const R=/(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),])/y;
const T=s=>{const o=[];let a=0;while(a<s.length){while(s[a]===' ')a++;if(a>=s.length)break;R.lastIndex=a;const m=R.exec(s);if(!m)throw 0;a=R.lastIndex;if(m[1])o.push(['n',+m[1]]);else if(m[2])o.push(['s',m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3])o.push(['r',m[3].replaceAll('$','')]);else if(m[4])o.push(['w',m[4].toUpperCase()]);else o.push(['o',m[5]])}return o};
const U=s=>[s.charCodeAt(0)&31,+s.slice(1)];
const P=s=>{const t=T(s);let i=0;const q=v=>{const a=t[i];return a&&a[0]==='o'&&a[1]===v},x=v=>{if(!q(v))throw 0;i++},Y={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},E=m=>{let a=G();for(;;){const b=t[i],p=b?.[0]==='o'?Y[b[1]]:0;if(!p||p<m)break;i++;a=['b',b[1],a,E(p+1)]}return a},G=()=>{if(q('-')||q('+')){const a=t[i++][1];return['u',a,G()]}let a=V();while(q('%')){i++;a=['u','%',a]}return a},V=()=>{const a=t[i++];if(!a)throw 0;if(a[0]==='n'||a[0]==='s')return['l',a[1]];if(a[0]==='r'){const z=a[1].split(':'),[c1,r1]=U(z[0]),[c2,r2]=U(z[1]||z[0]);return z[1]?['g',Math.min(c1,c2),Math.min(r1,r2),Math.max(c1,c2),Math.max(r1,r2)]:['r',c1,r1]}if(a[0]==='w'){if(q('(')){i++;const b=[];if(!q(')')){b.push(E(0));while(q(',')){i++;b.push(E(0))}}x(')');return['f',a[1],b]}if(a[1]==='TRUE'||a[1]==='FALSE')return['l',a[1]==='TRUE'];return['x',a[1]]}if(a[1]==='('){const b=E(0);x(')');return b}throw 0};const a=E(0);if(i<t.length)throw 0;return a};
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(typeof v==='boolean')return+v;const m=N.exec(v);if(!m)th('#VALUE!');return m[2]?+m[1]/100:+m[1]};
const s=x=>x.toPrecision(15)*1+'',t=v=>v===null?'':typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='number'?s(v):v;
const b=v=>typeof v==='boolean'?v:v===null?false:typeof v==='number'?!!v:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:th('#VALUE!');
const R2=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const c=(a,d)=>typeof a==='number'&&typeof d==='number'?a<d?-1:a>d?1:0:typeof a==='string'&&typeof d==='string'?(a=a.toLowerCase(),d=d.toLowerCase(),a<d?-1:a>d?1:0):R2(a)-R2(d);
const y=(a,d)=>a===null?d===null||typeof d!=='string':d===null?a===null||typeof a!=='string':typeof a===typeof d;
const u=(a,d,m)=>{let z=-1;for(let i=0;i<d.length;i++){const x=d[i];if(y(x,a)){const o=c(x,a);if(m===0){if(o===0)return i}else if(m===1?o<=0:o>=0)z=i;else break}}return z};
const g=t=>{if(!isFinite(t))th('#NUM!');return t};
let MM,FF,VS;
const v=(c,r)=>{const x=k(c,r);const o=FF.get(x);if(o===undefined)return MM.get(x)??null;if(o===null)th('#NAME?');if(o.v!==undefined)return o.v;if(VS.has(x))th('#CIRC!');VS.add(x);try{o.v=Ev(o);if(o.v===null)o.v=0}finally{VS.delete(x)}return o.v};
const L=(g2,s2)=>{const o=[];for(let r=g2[2];r<=g2[4];r++)for(let c=g2[1];c<=g2[3];c++)if(s2){try{o.push(v(c,r))}catch{}}else o.push(v(c,r));return o};
const Rr=a=>a[0]==='g'?a:a[0]==='r'?['g',a[1],a[2],a[1],a[2]]:null;
const W=(a,i)=>Math.trunc(n(Ev(a[i])));
const Q=a=>{const o=[];for(const x of a){const g=Rr(x);if(g)o.push(...L(g).filter(w=>w===+w));else o.push(n(Ev(x)))}return o};
const G=(a,z)=>{const x=Q(a),s=x.reduce((p,w)=>p+w,0);if(z===1&&!x.length)th('#DIV/0!');return z===0?g(s):z===1?g(s/x.length):z===2?(x.length?Math.min(...x):0):x.length?Math.max(...x):0};
const Ev=q=>{const t=q[0];if(t==='l')return q[1];if(t==='r')return v(q[1],q[2]);if(t==='g')th('#VALUE!');if(t==='x')th('#NAME?');if(t==='u'){const x=Ev(q[2]);if(q[1]==='+')return x;const z=n(x);return q[1]==='%'?z/100:-z}if(t==='f')return Fn(q[1],q[2]);return Op(q[1],Ev(q[2]),Ev(q[3]))};
const Op=(op,x,y)=>{if(op==='&')return t(x)+t(y);if('<=>'.includes(op[0])){const z=c(x,y);return op==='='?z===0:op==='<>'?z!==0:op==='<'?z<0:op==='>'?z>0:op==='<='?z<=0:z>=0}const z=n(x),w=n(y);if(op==='+')return g(z+w);if(op==='-')return g(z-w);if(op==='*')return g(z*w);if(op==='/'){if(w===0)th('#DIV/0!');return g(z/w)}if(op==='^'){if(z===0&&w===0)th('#NUM!');if(z===0&&w<0)th('#DIV/0!');const r=Math.pow(z,w);if(r!==r)th('#NUM!');return g(r)}th('#VALUE!')};
const Hh=(a,l)=>{if(a.length<1||a.length>2)th('#VALUE!');const z=t(Ev(a[0]));const c2=a.length===2?W(a,1):1;if(c2<0)th('#VALUE!');return l?z.slice(0,c2):z.slice(z.length-c2)};
const Jj=(a,z)=>{if(a.length!==1)th('#VALUE!');const d=Math.trunc(n(Ev(a[0])));if(d<A||d>B)th('#NUM!');const y2=new Date((d-25569)*864e5);return z===0?y2.getUTCFullYear():z===1?y2.getUTCMonth()+1:y2.getUTCDate()};
const FD={
SUM:a=>G(a,0),AVERAGE:a=>G(a,1),MIN:a=>G(a,2),MAX:a=>G(a,3),
COUNT:a=>{let z=0;for(const x of a){const g=Rr(x);if(g){for(const w of L(g,1))if(w===+w)z++}else{try{const w=Ev(x);if(typeof w==='number'||typeof w==='boolean')z++;else if(typeof w==='string'){n(w);z++}}catch{}}}return z},
IF:a=>{if(a.length<2||a.length>3)th('#VALUE!');return b(Ev(a[0]))?Ev(a[1]):a.length===3?Ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)th('#VALUE!');const z=Ev(a[0]);if(z===null)th('#N/A');const y=Rr(a[1]);if(!y)th('#VALUE!');const c2=W(a,2);let q=true;if(a.length===4)q=b(Ev(a[3]));if(c2<1)th('#VALUE!');const m=y[3]-y[1]+1;if(c2>m)th('#REF!');const j=u(z,L(['g',y[1],y[2],y[1],y[4]],1),q?1:0);if(j<0)th('#N/A');const v2=v(y[1]+c2-1,y[2]+j);return v2===null?0:v2},
INDEX:a=>{if(a.length<2||a.length>3)th('#VALUE!');const y=Rr(a[0]);if(!y)th('#VALUE!');const h=y[4]-y[2]+1,m=y[3]-y[1]+1;let row,col;if(a.length===2){const w=W(a,1);if(h===1){row=1;col=w}else if(m===1){row=w;col=1}else th('#VALUE!')}else{row=W(a,1);col=W(a,2)}if(row<1||row>h||col<1||col>m)th('#REF!');const v2=v(y[1]+col-1,y[2]+row-1);return v2===null?0:v2},
MATCH:a=>{if(a.length<2||a.length>3)th('#VALUE!');const z=Ev(a[0]);if(z===null)th('#N/A');const y=Rr(a[1]);if(!y)th('#VALUE!');let ty=1;if(a.length===3)ty=Math.sign(W(a,2));const h=y[4]-y[2]+1,m=y[3]-y[1]+1;if(h>1&&m>1)th('#N/A');const j=u(z,L(y,1),ty);if(j<0)th('#N/A');return j+1},
CONCAT:a=>{let s='';for(const x of a){const g=Rr(x);if(g){for(const w of L(g))s+=t(w)}else s+=t(Ev(x))}return s},
LEFT:a=>Hh(a,1),RIGHT:a=>Hh(a,0),
LEN:a=>{if(a.length!==1)th('#VALUE!');return t(Ev(a[0])).length},
DATE:a=>{if(a.length!==3)th('#VALUE!');const Y=W(a,0),Mo=W(a,1),Da=W(a,2);if(Y<1900||Y>9999)th('#NUM!');const s2=Date.UTC(Y,Mo-1,Da)/864e5+25569;if(s2<A||s2>B)th('#NUM!');return s2},
YEAR:a=>Jj(a,0),MONTH:a=>Jj(a,1),DAY:a=>Jj(a,2)};
const Fn=(name,a)=>{const fn=FD[name];return fn?fn(a):th('#NAME?')};
const Sh=cs=>{MM=new Map();FF=new Map();VS=new Set();for(const x of cs){const z=k(x.c,x.r);if(x.v[0]==='='){let n=null;try{n=P(x.v.slice(1))}catch{}FF.set(z,n)}else MM.set(z,C(x.v))}};
const q=v=>v?.e?v.e:v===null?'':typeof v==='number'?s(v):typeof v==='boolean'?v?'TRUE':'FALSE':JSON.stringify(v);
for(const id of readdirSync(I)){const cs=H(readFileSync(I+'/'+id+'/workbook.txt','utf8'));Sh(cs);const o=[];for(const c of cs)if(c.v[0]==='='){let w;try{w=v(c.c,c.r)}catch(e){w=e}o.push(c.f+'\t'+q(w)+'\n')}const p=O+'/'+id;mkdirSync(p,{recursive:true});writeFileSync(p+'/values.txt',o.join(''))}
