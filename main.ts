import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const X=v=>v instanceof String,[d0,d1,d2,d3,d4,d5,d6]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>new String(c));
const T=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|([A-Z][1-9]\d?\d?(?::[A-Z][1-9]\d?\d?)?)(?![\w.(])|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)],EP=Date.UTC(1899,11,30);
function parse(s){s=s.replaceAll('$','');const q=[];let m,i=0;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))q.push(m);
const op=v=>q[i]?.[5]===v,bin=(n,o)=>()=>{let a=n();while(o.includes(q[i]?.[5]))a=['b',q[i++][5],a,n()];return a};
const prim=()=>{const t=q[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1)];
if(t[3]){const[p,r=p]=t[3].split(':').map(at);return['g',[p[0],p[1],r[0],r[1]],p===r]}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m',w];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const e=cmp();return i++,e};
const un=()=>{let a;if(op('-')||op('+')){const s=q[i++][5];a=un();return s==='+'?a:['n',s,a]}a=prim();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cmp()}
function wb(t){const C=new Map(),o=[];
const sr=(n,c,r)=>n[0]==='g'?c>=n[1][0]&&c<=n[1][2]&&r>=n[1][1]&&r<=n[1][3]:n.some(z=>Array.isArray(z)&&sr(z,c,r));
for(const l of t.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),[c,r]=at(f),x={c,r,f};
if(s[0]==='='){x.a=parse(s.slice(1));x.s=sr(x.a,c,r);o.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:+s===+s?+s:s;C.set(r*32+c,x)}
const A=[...C.values()].filter(x=>x.a),K=[];
const g=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.s)return d6;if(x.v!==undefined)return x.v;if(K.includes(x))return d6;K.push(x);const v=ev(x.a);K.pop();x.v=v===null?0:v;return x.v};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v==='number'?v:v==null?0:X(v)?v:typeof v==='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:d1)(NR.exec(v));
const S=v=>typeof v==='string'?v:v==null?'':X(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const B=v=>typeof v==='boolean'?v:X(v)?v:v==null?false:typeof v==='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??d1;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const nz=(v,w)=>v??(rk(w)===1?'':rk(w)?false:0);
const od=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const rc=n=>n[0]==='g'?n[1]:null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of co(q)){if(X(v))return v;if(typeof v==='number')o.push(v)}}else{const v=N(ev(n));if(X(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||rk(x)!==rk(v))continue;const z=od(x,v);if(t===0){if(z===0)return k}else if(t===1?z<=0:z>=0)f=k;else break}return f};
const ni=a=>(v=>X(v)?v:Math.trunc(v))(N(ev(a))),fn=x=>Number.isFinite(x)?x:d5;
const sm=a=>{const x=ns(a);if(X(x))return x;return[x.reduce((s,v)=>s+v,0),x.length]};
const ex=(a,h)=>{const x=ns(a);if(X(x))return x;return x.reduce((m,v)=>h?v>m?v:m:v<m?v:m,x.length?x[0]:0)};
const U={
SUM:a=>{const y=sm(a);return X(y)?y:fn(y[0])},AVERAGE:a=>{const y=sm(a);return X(y)?y:y[1]?fn(y[0]/y[1]):d0},MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(typeof v==='number')n++;continue}const v=ev(x);if(typeof v==='number')n++;else if(typeof v!=='object'&&!X(N(v)))n++}return n},
IF:a=>{const c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{const v=ev(a[0]);if(X(v))return v;if(v==null)return d4;const q=rc(a[1]),c=ni(a[2]);if(X(c))return c;const p=a.length===4?B(ev(a[3])):true;if(X(p))return p;if(c<1||c>q[2]-q[0]+1)return c<1?d1:d2;const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return d4;return g(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=rc(a[0]);let r=ni(a[1]);if(X(r))return r;let c=1;if(a.length===3){c=ni(a[2]);if(X(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return r<1||c<1?d1:d2;return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(X(v))return v;if(v==null)return d4;const q=rc(a[1]);let t=1;if(a.length===3){t=ni(a[2]);if(X(t))return t;t=Math.sign(t)}const k=lk(v,co(q),t);return k<0?d4:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=S(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{const t=S(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{const p=a.map(ni),e=p.find(X);if(e)return e;if(p[0]<1900||p[0]>9999)return d5;const mo=p[0]*12+p[1]-1,yy=Math.floor(mo/12),s=(Date.UTC(yy,mo-yy*12,1)+(p[2]-1)*864e5-EP)/864e5;return s<61||s>2958465?d5:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){const t=S(ev(a[0]));if(X(t))return t;const n=a.length===2?ni(a[1]):1;if(X(n))return n;if(n<0)return d1;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){let n=N(ev(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return d5;const D=new Date(EP+n*864e5);return[D.getUTCFullYear(),D.getUTCMonth()+1,D.getUTCDate()][k]}
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g')return n[2]?g(n[1][0],n[1][1]):d1;if(k==='m')return d3;
if(k==='n'){const v=ev(n[2]),x=N(v);return n[1]==='+'?v:X(x)?x:-x||0}
if(k==='p'){const x=N(ev(n[1]));return X(x)?x:x/100}
if(k==='f'){const f=U[n[1]];return f===undefined?d3:f(n[2])}
return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){if(o==='&'){const s=S(a);if(X(s))return s;const t=S(b);return X(t)?t:s+t}
if('<>='.includes(o[0])){if(X(a))return a;if(X(b))return b;const r=od(a,b);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0}
const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
if(o==='/')return y===0?d0:fn(x/y);if(o==='^')return x===0?(y===0?d5:y<0?d0:0):fn(Math.pow(x,y));return fn(o==='+'?x+y:o==='-'?x-y:x*y)}
const fm=v=>X(v)?''+v:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v||0);
return o.map(x=>x.f+'\t'+fm(g(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I)){const d=O+'/'+id;mkdirSync(d,{recursive:true});writeFileSync(d+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
