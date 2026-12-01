import{mkdirSync as m,readdirSync as r,readFileSync as f,writeFileSync as w}from'node:fs';
const p=process.env,I=p.MAKEFUN_INPUT_DIR??'/input',O=p.MAKEFUN_OUTPUT_DIR??'/output';
const EC=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],E=i=>({e:EC[i]}),e=v=>v?.e;
const $n=v=>typeof v=='number',$s=v=>typeof v=='string',$b=v=>typeof v=='boolean',th=v=>{throw v};
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function P(s){s=s.trim();const X=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;let i=0;
const nx=()=>{if(i>=s.length)return 0;X.lastIndex=i;const m=X.exec(s);if(!m)throw 0;i=X.lastIndex;return m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]};
let c=nx();
const is=v=>c&&c[0]=='o'&&c[1]==v,ex=v=>{if(!is(v))throw 0;c=nx()};
const B=(n,o)=>()=>{let a=n();while(c&&c[0]=='o'&&o.includes(c[1])){const q=c[1];c=nx();a=['b',q,a,n()]}return a};
const q=()=>{const x=c;c=nx();if(!x)throw 0;
if(x[0]=='o'){if(x[1]=='('){const a=C();ex(')');return a}throw 0}
if('ns'.includes(x[0]))return['l',x[1]];
if(x[0]=='r'){const z=x[1].split(':'),[a,b]=cc(z[0]);if(!z[1])return['r',a,b];const[d,g]=cc(z[1]);return['R',Math.min(a,d),Math.min(b,g),Math.max(a,d),Math.max(b,g)]}
if(x[0]=='w'){if(is('(')){c=nx();const a=[];while(!is(')')){a.push(C());if(!is(','))break;c=nx()}ex(')');return['F',x[1],a]}const w=x[1];return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['N',w]}
throw 0};
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const U=()=>{if(is('-')||is('+')){const o=c[1];c=nx();return['u',o,U()]}return q()};
const Y=()=>{let a=U();while(is('%')){c=nx();a=['%',0,a]}return a};
const C=['^','*/','+-','&','=<> <= >='].reduce((n,o)=>B(n,o),Y);
const z=C();if(c)throw 0;return z}
const k=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function runBook(x){const cs=[];
for(const l of x.split('\n')){if(!l)continue;const b=l.indexOf('\t'),c=l.charCodeAt(0)-64,r=+l.slice(1,b),s=l.slice(b+1);cs.push({f:s[0]=='=',c,r,s,ref:l.slice(0,b)})}
const at={};for(const y of cs){if(y.f)try{y.a=P(y.s.slice(1))}catch{y.a=['N','']}else y.v=k(y.s);at[y.r*32+y.c]=y}
const fs=cs.filter(y=>y.f);
const nm=(n,f)=>{if(n[0]=='r'){const g=at[n[2]*32+n[1]];if(g&&g.f)f(g)}else if(n[0]=='R'){for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])f(g)}else if(n[0]=='b'){nm(n[2],f);nm(n[3],f)}else if('u%'.includes(n[0]))nm(n[2],f);else if(n[0]=='F')for(const a of n[2])nm(a,f)};
for(const y of fs){const s=[y],q=[];let h=0;nm(y.a,g=>q.push(g));while(q.length){const z=q.pop();if(z===y){h=1;break}if(s.includes(z))continue;s.push(z);nm(z.a,g=>q.push(g))}if(h)y.v=E(6)}
const fi=x=>isFinite(x)?x:E(5);
const N=v=>$n(v)?v:v===null?0:e(v)?th(v):$b(v)?v?1:0:(m=>m?m[2]=='%'?+m[1]/100:+m[1]:th(E(1)))(R.exec(v));
const T=v=>$s(v)?v:v===null?'':e(v)?th(v):$b(v)?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15);
const Bo=v=>$b(v)?v:e(v)?th(v):v===null?false:$n(v)?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:th(E(1)))(v.toUpperCase());
const rk=v=>$n(v)?0:$s(v)?1:2;
const O=(a,b)=>{if(a===null)a=$n(b)?0:$s(b)?'':false;if(b===null)b=$n(a)?0:$s(a)?'':false;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const Q=n=>n[0]=='R'?[n[1],n[2],n[3],n[4]]:n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const C=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
const M=a=>{const o=[];for(const g of a){const q=Q(g);if(q){for(const v of C(q)){if(e(v))return v;if($n(v))o.push(v)}}else{const v=N(ev(g));o.push(v)}}return o};
const U=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||rk(x)!=rk(v))continue;const o=O(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wn=a=>Math.trunc(N(ev(a)));
const mm=(a,f)=>{const x=M(a);return e(x)?x:x.reduce(f,x.length?x[0]:0)};
const al=(a,l,h)=>a.length<l||a.length>h;
const j=(a,l)=>{if(al(a,1,2))return E(1);const s=T(ev(a[0]));const n=a.length==2?wn(a[1]):1;return n<0?E(1):l?s.slice(0,n):n==0?'':s.slice(-n)};
const p=(a,g)=>{if(al(a,1,1))return E(1);const n=N(ev(a[0]));const s=Math.floor(n);if(s<61||s>2958465)return E(5);const d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][g]};
const F={
SUM:a=>{const x=M(a);return e(x)?x:fi(x.reduce((s,n)=>s+n,0))},
AVERAGE:a=>{const x=M(a);return e(x)?x:x.length?fi(x.reduce((s,n)=>s+n,0)/x.length):E(0)},
MIN:a=>mm(a,(m,n)=>n<m?n:m),
MAX:a=>mm(a,(m,n)=>n>m?n:m),
COUNT:a=>{let n=0;for(const g of a){const q=Q(g);if(q){for(const v of C(q))if($n(v))n++;continue}let v;try{v=ev(g)}catch{continue}if($n(v)||$b(v)||$s(v)&&R.test(v))n++}return n},
IF:a=>{if(al(a,2,3))return E(1);const c=Bo(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(al(a,3,4))return E(1);const v=ev(a[0]);if(e(v))return v;if(v===null)return E(4);const q=Q(a[1]);if(!q)return E(1);const c=wn(a[2]);const y=a.length==4?Bo(ev(a[3])):true;if(c<1||c>q[2]-q[0]+1)return E(c<1?1:2);const n=U(v,C([q[0],q[1],q[0],q[3]]),y?1:0);return n<0?E(4):V(q[0]+c-1,q[1]+n)},
INDEX:a=>{if(al(a,2,3))return E(1);const q=Q(a[0]);if(!q)return E(1);let r=wn(a[1]);let c=1;if(a.length==3){c=wn(a[2])}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(r<1||c<1?1:2);return V(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(al(a,2,3))return E(1);const v=ev(a[0]);if(e(v))return v;if(v===null)return E(4);const q=Q(a[1]);if(!q)return E(1);let t=1;if(a.length==3){t=wn(a[2]);t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E(4);const n=U(v,C(q),t);return n<0?E(4):n+1},
CONCAT:a=>{let s='';for(const g of a){const q=Q(g);for(const v of q?C(q):[ev(g)])s+=T(v)}return s},
LEFT:a=>j(a,1),RIGHT:a=>j(a,0),
LEN:a=>{if(al(a,1,1))return E(1);return T(ev(a[0])).length},
DATE:a=>{if(al(a,3,3))return E(1);const y=a.map(g=>wn(g));if(y[0]<1900||y[0]>9999)return E(5);const s=Date.UTC(y[0],y[1]-1,y[2])/864e5+25569;return s<61||s>2958465||s!==s?E(5):s},
YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2)};
function ev(n){switch(n[0]){case'l':return n[1];case'r':return V(n[1],n[2]);case'R':return E(1);case'N':return E(3);case'u':{const v=ev(n[2]);return n[1]=='+'?v:-N(v)||0}case'%':return N(ev(n[2]))/100;case'F':return(F[n[1]]||(_=>E(3)))(n[2]);case'b':{const o=n[1],a=ev(n[2]);if(e(a))return a;const b=ev(n[3]);if(e(b))return b;if(o=='&')return T(a)+T(b);if(o[0]=='='||o[0]=='<'||o[0]=='>'){const r=O(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}const x=N(a),y=N(b);return o=='+'?fi(x+y):o=='-'?fi(x-y):o=='*'?fi(x*y):o=='/'?y==0?E(0):fi(x/y):x==0&&y==0?E(5):x==0&&y<0?E(0):isNaN(x**y)?E(5):fi(x**y)}}return E(1)}
const V=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(x.f&&x.v===undefined){try{const v=ev(x.a);x.v=v===null?0:v}catch(er){x.v=er}}return x.v};
const fm=v=>e(v)?v.e:$b(v)?v?'TRUE':'FALSE':$s(v)?JSON.stringify(v):v===null?'0':''+(v||0);
return fs.map(y=>y.ref+'\t'+fm(V(y.c,y.r)))}
for(const d of r(I)){const o=runBook(f(I+'/'+d+'/workbook.txt')+'');m(O+'/'+d,{recursive:true});w(O+'/'+d+'/values.txt',o.map(l=>l+'\n').join(''))}
